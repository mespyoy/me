"""配置解析器。

将 ``key=value`` 逐行格式的字符串解析为字典，支持注释（以 ``#`` 开头）
和多行值（续行符 ``\\``）。
"""

from typing import Dict


class ConfigParseError(Exception):
    """配置解析失败时抛出。"""


def parse_config(text: str) -> Dict[str, str]:
    """解析简易 ``key=value`` 格式的配置文本。

    * 空行和以 ``#`` 开头的行会被忽略。
    * 单行必须包含且仅包含一个 ``=``，否则抛出。
    * 反斜杠作为行末字符时，下一行的内容会被合并（保留换行字符会被吃掉）。
    * 前导空白会在 ``key`` 和 ``value`` 上被去除。
    """
    if text is None:
        raise ConfigParseError("text must not be None")

    result: Dict[str, str] = {}
    lines = text.splitlines()
    i = 0
    while i < len(lines):
        line = lines[i].rstrip("\n")
        stripped = line.strip()
        if not stripped or stripped.startswith("#"):
            i += 1
            continue
        if "=" not in stripped:
            raise ConfigParseError(f"missing '=' in line: {line!r}")
        key, value = stripped.split("=", 1)
        key = key.strip()
        value = value.lstrip()
        while value.endswith("\\") and i + 1 < len(lines):
            value = value[:-1]
            i += 1
            value += lines[i].strip()
        if not key:
            raise ConfigParseError("empty key")
        if key in result:
            raise ConfigParseError(f"duplicate key: {key!r}")
        result[key] = value
        i += 1
    return result
