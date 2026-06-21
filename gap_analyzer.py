#!/usr/bin/env python3
"""自动化测试缺口分析工具。

每次运行会基于近期 git diff 审查新增/修改的生产代码，按以下维度
识别高风险且缺少测试覆盖的逻辑路径，并生成最小测试骨架与报告：

  - 新增逻辑路径、缺少任何测试
  - 仅修改生产代码、未同步更新测试的 Bug 修复提交
  - 下游使用广泛的核心模块/共享工具函数
  - 涉及解析、并发、权限校验或数据验证的复杂逻辑
  - 业务关键流程中的边界条件和极端情况

跳过：纯快照式测试、外观/格式化改动、保持行为不变的重构。
"""
from __future__ import annotations

import argparse
import ast
import os
import re
import subprocess
import sys
from dataclasses import dataclass, field
from pathlib import Path
from typing import Dict, Iterable, List, Optional, Set, Tuple


# --------------------------------------------------------------------------- #
# 配置
# --------------------------------------------------------------------------- #

# 识别“核心/共享模块”的常见路径关键字
CORE_MODULE_HINTS = (
    "core", "common", "shared", "lib", "utils", "util",
    "helpers", "middleware", "auth", "security",
)

# 识别“复杂逻辑”的函数/变量关键字
COMPLEXITY_HINTS = (
    "parse", "validate", "permission", "authorize", "auth",
    "encrypt", "hash", "thread", "async", "lock", "mutex",
    "session", "rate_limit", "sanitize", "serialize", "deserialize",
)

# 生产代码中暗示“Bug 修复”的提交信息关键字
BUGFIX_HINTS = ("bug", "fix", "hotfix", "patch", "issue", "defect", "repair")

# 被视为“测试文件”的路径/命名模式
TEST_FILE_PATTERNS = (
    re.compile(r"^test[s]?[_.-]"),
    re.compile(r"[_.-]test[s]?\b"),
    re.compile(r"/test[s]?/"),
)

# 跳过：仅外观/格式化相关关键字（简单启发式）
COSMETIC_HINTS = ("format", "style", "lint", "typo", "whitespace", "docstring", "docs", "readme", "changelog")


@dataclass
class Change:
    path: str
    added_lines: List[int] = field(default_factory=list)
    removed_lines: List[int] = field(default_factory=list)

    @property
    def is_test_file(self) -> bool:
        return any(p.search(self.path) for p in TEST_FILE_PATTERNS)

    @property
    def is_python_source(self) -> bool:
        return self.path.endswith(".py")


@dataclass
class CoverageGap:
    path: str
    kind: str              # 缺口类型
    reason: str            # 为什么要补
    evidence: str          # 证据（函数名 / 行号）
    priority: int          # 数字越小越优先
    test_hints: List[str] = field(default_factory=list)  # 建议的测试要点


# --------------------------------------------------------------------------- #
# Git Diff 解析
# --------------------------------------------------------------------------- #

def run(cmd: List[str], cwd: Optional[Path] = None) -> str:
    out = subprocess.run(
        cmd, cwd=str(cwd) if cwd else None,
        stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, check=False,
    )
    if out.returncode != 0:
        raise RuntimeError(f"Command failed: {' '.join(cmd)}\n{out.stderr}")
    return out.stdout


def iter_recent_commits(cwd: Path, since: str) -> List[str]:
    """返回近期 commit 列表（hash）。"""
    out = run(["git", "log", f"--since={since}", "--pretty=%H"], cwd=cwd).strip()
    return [h for h in out.splitlines() if h]


def collect_changes_between(cwd: Path, rev_a: str, rev_b: str) -> Dict[str, Change]:
    """解析两个修订之间的 diff，得到每个文件的新增/删除行号。"""
    diff = run(["git", "diff", "--unified=0", rev_a, rev_b], cwd=cwd)
    return _parse_diff(diff)


def _parse_diff(diff_text: str) -> Dict[str, Change]:
    changes: Dict[str, Change] = {}
    current: Optional[str] = None
    # @@ -a,b +c,d @@
    hunk_re = re.compile(r"^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@")
    for raw in diff_text.splitlines():
        if raw.startswith("+++ b/"):
            current = raw[6:]
            if current == "/dev/null":
                current = None
            else:
                changes.setdefault(current, Change(path=current))
            continue
        if raw.startswith("+++ /dev/null") or raw.startswith("--- "):
            continue
        m = hunk_re.match(raw)
        if m:
            start = int(m.group(1))
            length = int(m.group(2) or 1)
            if current and length > 0:
                changes[current].added_lines.extend(range(start, start + length))
            continue
    # 对已排序且去重
    for ch in changes.values():
        ch.added_lines = sorted(set(ch.added_lines))
        ch.removed_lines = sorted(set(ch.removed_lines))
    return changes


def commit_messages(cwd: Path, commits: List[str]) -> Dict[str, str]:
    msgs: Dict[str, str] = {}
    for h in commits:
        msgs[h] = run(["git", "log", "-1", "--pretty=%B", h], cwd=cwd).strip()
    return msgs


# --------------------------------------------------------------------------- #
# Python 静态分析：函数/类定义、复杂度
# --------------------------------------------------------------------------- #

class _Vistor(ast.NodeVisitor):
    def __init__(self, lines_in_diff: Set[int]):
        self.lines_in_diff = lines_in_diff
        self.functions_touched: List[Tuple[int, str, int]] = []  # (lineno, name, complexity)
        self.classes_touched: List[Tuple[int, str]] = []

    def _touched(self, node: ast.AST) -> bool:
        # 函数体所有行是否与改动行有交集
        for child in ast.walk(node):
            ln = getattr(child, "lineno", None)
            if ln and ln in self.lines_in_diff:
                return True
        return False

    @staticmethod
    def _cyclomatic(node: ast.AST) -> int:
        """非常粗的圈复杂度估计：分支 + 循环 + 异常。"""
        n = 1
        for child in ast.walk(node):
            if isinstance(child, (ast.If, ast.For, ast.While, ast.With,
                                  ast.Try, ast.ExceptHandler,
                                  ast.comprehension, ast.Lambda)):
                n += 1
            if isinstance(child, ast.BoolOp):
                n += len(child.values) - 1
        return n

    def visit_FunctionDef(self, node: ast.FunctionDef) -> None:  # noqa: N802
        if self._touched(node):
            self.functions_touched.append((node.lineno, node.name, self._cyclomatic(node)))

    def visit_AsyncFunctionDef(self, node: ast.AsyncFunctionDef) -> None:  # noqa: N802
        self.visit_FunctionDef(node)

    def visit_ClassDef(self, node: ast.ClassDef) -> None:  # noqa: N802
        if self._touched(node):
            self.classes_touched.append((node.lineno, node.name))


def analyze_python_file(path: Path, lines_in_diff: Set[int]) -> _Vistor:
    try:
        source = path.read_text(encoding="utf-8", errors="ignore")
        tree = ast.parse(source, filename=str(path))
    except SyntaxError:
        return _Vistor(lines_in_diff)
    v = _Vistor(lines_in_diff)
    v.visit(tree)
    return v


# --------------------------------------------------------------------------- #
# 缺口分析
# --------------------------------------------------------------------------- #

def _find_test_companion(src_file: Path) -> Optional[Path]:
    """为一个生产源码文件寻找相应测试文件（同一项目内）。"""
    stem = src_file.stem
    candidates = [
        src_file.parent / f"test_{stem}.py",
        src_file.parent / f"{stem}_test.py",
        src_file.parent / "tests" / f"test_{stem}.py",
        src_file.parents[1] / "tests" / f"test_{src_file.parent.name}" / f"test_{stem}.py",
    ]
    for c in candidates:
        if c.exists():
            return c
    return None


def _contains_keywords(text: str, hints: Iterable[str]) -> bool:
    low = text.lower()
    return any(h in low for h in hints)


def risk_score_for(change: Change, repo: Path) -> int:
    """给出一个风险分数（越小越优先）。"""
    p = change.path.lower()
    score = 100
    if _contains_keywords(change.path, CORE_MODULE_HINTS):
        score -= 40
    if _contains_keywords(change.path, COMPLEXITY_HINTS):
        score -= 20
    if "auth" in p or "permission" in p or "security" in p:
        score -= 30
    if change.is_python_source:
        src = repo / change.path
        if src.exists():
            v = analyze_python_file(src, set(change.added_lines))
            max_cx = max((f[2] for f in v.functions_touched), default=0)
            if max_cx >= 8:
                score -= 15
            if max_cx >= 12:
                score -= 10
    return score


def detect_gaps(repo: Path, changes: Dict[str, Change], commit_msgs: Dict[str, str]) -> List[CoverageGap]:
    gaps: List[CoverageGap] = []
    msg_bundle = "\n".join(commit_msgs.values()).lower()

    for change in changes.values():
        if change.is_test_file:
            continue
        src = repo / change.path
        if not src.exists():
            continue
        # 跳过：纯外观/格式化关键字（启发式）
        if _contains_keywords(change.path, COSMETIC_HINTS):
            continue

        test_companion = _find_test_companion(src)
        has_tests = test_companion is not None
        touched_funcs: List[str] = []
        max_cx = 0

        if change.is_python_source:
            v = analyze_python_file(src, set(change.added_lines))
            touched_funcs = [name for _, name, _ in v.functions_touched]
            max_cx = max((f[2] for f in v.functions_touched), default=0)

        priority = risk_score_for(change, repo)

        # 规则 1：新增逻辑路径、缺少测试
        if not has_tests:
            evidence = ", ".join(touched_funcs) or f"lines {min(change.added_lines)}-{max(change.added_lines)}"
            gaps.append(CoverageGap(
                path=change.path,
                kind="MISSING_TEST_FILE",
                reason="该生产文件没有对应的测试文件；新增逻辑未被任何回归测试覆盖。",
                evidence=evidence,
                priority=priority - 30,
                test_hints=_suggest_cases(change, touched_funcs, max_cx),
            ))
            continue

        # 规则 2：Bug 修复提交但测试未同步更新
        if _contains_keywords(msg_bundle, BUGFIX_HINTS):
            if test_companion is not None and not _any_diff_in(repo, test_companion.relative_to(repo).as_posix(), changes):
                gaps.append(CoverageGap(
                    path=change.path,
                    kind="BUGFIX_NO_TEST_UPDATE",
                    reason="提交信息包含 bug/fix 关键字，但未同步修改对应测试文件，缺少回归保护。",
                    evidence=", ".join(touched_funcs) or f"lines {change.added_lines[0]}-{change.added_lines[-1]}",
                    priority=priority - 15,
                    test_hints=["复现原 bug 的输入", "断言修复后的期望输出", "添加边界/极端输入"],
                ))

        # 规则 3：核心/共享模块 + 复杂度
        if _contains_keywords(change.path, CORE_MODULE_HINTS) and touched_funcs:
            gaps.append(CoverageGap(
                path=change.path,
                kind="CORE_MODULE_GAP",
                reason=f"核心/共享模块被修改；当前最高圈复杂度约 {max_cx}，下游调用链路长，易引发回归。",
                evidence=", ".join(touched_funcs),
                priority=priority,
                test_hints=_suggest_cases(change, touched_funcs, max_cx),
            ))

        # 规则 4：复杂逻辑关键字
        if _contains_keywords(change.path, COMPLEXITY_HINTS) and touched_funcs:
            gaps.append(CoverageGap(
                path=change.path,
                kind="COMPLEX_LOGIC_GAP",
                reason="涉及解析、权限、并发或数据验证逻辑，需补充确定性隔离测试。",
                evidence=", ".join(touched_funcs),
                priority=priority - 5,
                test_hints=["空/None 输入", "非法/越界输入", "并发/多线程（如适用）", "权限角色矩阵"],
            ))

    # 按 priority 升序（越小越优先）
    gaps.sort(key=lambda g: g.priority)
    return gaps


def _any_diff_in(repo: Path, path: str, changes: Dict[str, Change]) -> bool:
    return path in changes and bool(changes[path].added_lines or changes[path].removed_lines)


def _suggest_cases(change: Change, funcs: List[str], complexity: int) -> List[str]:
    base: List[str] = ["正常路径：一个典型输入并断言输出"]
    if complexity >= 6:
        base.append("分支覆盖：触发每个主要 if/except 分支")
    if _contains_keywords(change.path, ("parse", "validate", "sanitize", "serialize")):
        base += ["空字符串 / None", "非法格式 / 超长输入", "注入类攻击样例"]
    if _contains_keywords(change.path, ("auth", "permission", "security")):
        base += ["匿名用户", "未授权角色", "被授权角色"]
    if funcs:
        base.append(f"针对 {funcs[0]} 的独立单元测试（mock 外部依赖）")
    return base


# --------------------------------------------------------------------------- #
# 最小测试骨架生成
# --------------------------------------------------------------------------- #

def generate_test_skeleton(gap: CoverageGap, repo: Path) -> Optional[Path]:
    """为没有测试文件的缺口生成一个最小测试文件骨架。"""
    if gap.kind != "MISSING_TEST_FILE":
        return None
    src = repo / gap.path
    target = src.parent / f"test_{src.stem}.py"
    if target.exists():
        return target
    module = src.stem
    lines: List[str] = []
    lines.append("# -*- coding: utf-8 -*-")
    lines.append(f'"""自动生成的最小测试骨架（覆盖 {gap.path} 回归风险）。"""')
    lines.append("import unittest")
    lines.append("")
    lines.append("")
    lines.append(f"class Test{module.title().replace('_','')}(unittest.TestCase):")
    seen: Set[str] = set()
    for idx, hint in enumerate(gap.test_hints[:3], 1):
        safe = re.sub(r"[^a-z0-9]+", "_", hint.lower()).strip("_") or "case"
        if safe in seen:
            safe = f"{safe}_{idx}"
        seen.add(safe)
        lines.append(f'    def test_{safe}(self):')
        lines.append(f'        """{hint}"""')
        lines.append("        # TODO: 用真实输入/断言替换下列占位")
        lines.append("        self.assertTrue(True)")
        lines.append("")
    lines.append("")
    lines.append("if __name__ == \"__main__\":")
    lines.append("    unittest.main()")
    lines.append("")
    target.write_text("\n".join(lines), encoding="utf-8")
    return target


# --------------------------------------------------------------------------- #
# 报告
# --------------------------------------------------------------------------- #

def print_report(gaps: List[CoverageGap], created_files: List[Path]) -> None:
    if not gaps:
        print("[OK] 未发现有意义的测试覆盖缺口。")
        return
    print("=" * 78)
    print(f"共识别 {len(gaps)} 个测试缺口（按风险从高到低）")
    print("=" * 78)
    for i, g in enumerate(gaps, 1):
        print(f"\n[{i}] {g.path}  —  {g.kind}  (priority={g.priority})")
        print(f"    证据：{g.evidence}")
        print(f"    原因：{g.reason}")
        if g.test_hints:
            print("    建议测试要点：")
            for h in g.test_hints:
                print(f"      - {h}")
    if created_files:
        print("\n--- 新增/修改的测试文件 ---")
        for p in created_files:
            print(f"  + {p}")
    print()


# --------------------------------------------------------------------------- #
# 入口
# --------------------------------------------------------------------------- #

def main(argv: Optional[List[str]] = None) -> int:
    ap = argparse.ArgumentParser(description="测试缺口分析与最小测试补充")
    ap.add_argument("--repo", default=".", help="待分析仓库根目录")
    ap.add_argument("--since", default="7.days", help="扫描范围，传递给 git log --since")
    ap.add_argument("--base", default=None, help="diff 起始修订；省略时用 --since 扫描")
    ap.add_argument("--head", default="HEAD", help="diff 结束修订")
    ap.add_argument("--write-tests", action="store_true", help="为没有测试文件的模块生成最小骨架")
    args = ap.parse_args(argv)

    repo = Path(args.repo).resolve()
    os.chdir(repo)

    try:
        run(["git", "rev-parse", "--git-dir"], cwd=repo)
    except RuntimeError:
        print("[ERROR] 目标目录不是 git 仓库，无法分析变更。", file=sys.stderr)
        return 2

    if args.base:
        changes = collect_changes_between(repo, args.base, args.head)
        commits = run(["git", "log", "--pretty=%H", f"{args.base}..{args.head}"], cwd=repo).strip().splitlines()
    else:
        commits = iter_recent_commits(repo, args.since)
        if not commits:
            print("[INFO] 指定时间范围内无提交，终止分析。")
            return 0
        changes = collect_changes_between(repo, commits[-1] + "^", commits[0])

    msgs = commit_messages(repo, commits)
    gaps = detect_gaps(repo, changes, msgs)

    created: List[Path] = []
    if args.write_tests:
        for g in gaps:
            t = generate_test_skeleton(g, repo)
            if t and t not in created:
                created.append(t)

    print_report(gaps, created)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
