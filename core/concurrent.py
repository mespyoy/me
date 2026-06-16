"""并发辅助工具。"""

import concurrent.futures
import threading
from typing import Callable, Iterable, List, TypeVar


class TaskError(Exception):
    """任务执行失败时抛出。"""


_T = TypeVar("_T")
_R = TypeVar("_R")


def run_with_timeout(fn: Callable[..., _R], timeout: float, *args, **kwargs) -> _R:
    """在独立线程中执行 ``fn``，并在 ``timeout`` 秒后放弃。

    若任务在超时前完成，返回其返回值；否则抛出 :class:`TaskError`。
    任务本身抛出的异常将被原样抛出。
    """
    if timeout <= 0:
        raise ValueError("timeout must be positive")

    result: List[_R] = []
    exc: List[BaseException] = []

    def _runner() -> None:
        try:
            result.append(fn(*args, **kwargs))
        except BaseException as e:  # noqa: BLE001
            exc.append(e)

    thread = threading.Thread(target=_runner, daemon=True)
    thread.start()
    thread.join(timeout)
    if thread.is_alive():
        raise TaskError(f"timed out after {timeout}s")
    if exc:
        raise exc[0]
    return result[0]


def concurrent_map(
    fn: Callable[[_T], _R],
    items: Iterable[_T],
    max_workers: int = 4,
) -> List[_R]:
    """并行将 ``fn`` 应用于 ``items``，保持输入顺序。

    任意任务失败都将抛出 :class:`TaskError` 并附带原始异常原因。
    """
    if max_workers <= 0:
        raise ValueError("max_workers must be positive")
    try:
        with concurrent.futures.ThreadPoolExecutor(max_workers=max_workers) as pool:
            return list(pool.map(fn, items))
    except Exception as e:
        raise TaskError(str(e)) from e
