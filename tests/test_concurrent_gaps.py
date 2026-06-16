import time
import pytest
from core import concurrent as concurrent_module


class TestRunWithTimeout:
    def test_returns_value_when_fast(self):
        assert concurrent_module.run_with_timeout(lambda: 42, 1.0) == 42

    def test_passes_args_and_kwargs(self):
        def add(a, b, *, c):
            return a + b + c

        assert concurrent_module.run_with_timeout(add, 1.0, 1, 2, c=3) == 6

    def test_reraises_task_exception(self):
        def boom():
            raise ValueError("intentional")

        with pytest.raises(ValueError, match="intentional"):
            concurrent_module.run_with_timeout(boom, 1.0)

    def test_raises_on_zero_timeout(self):
        with pytest.raises(ValueError):
            concurrent_module.run_with_timeout(lambda: 1, 0)

    def test_raises_task_error_when_timeout(self):
        with pytest.raises(concurrent_module.TaskError):
            concurrent_module.run_with_timeout(lambda: time.sleep(5), 0.1)


class TestConcurrentMap:
    def test_returns_results_in_order(self):
        assert concurrent_module.concurrent_map(lambda x: x * 2, [1, 2, 3]) == [2, 4, 6]

    def test_empty_iterable_yields_empty_list(self):
        assert concurrent_module.concurrent_map(lambda x: x, []) == []

    def test_single_worker_still_works(self):
        assert concurrent_module.concurrent_map(
            lambda x: x + 1, [1, 2, 3], max_workers=1
        ) == [2, 3, 4]

    def test_rejects_non_positive_workers(self):
        with pytest.raises(ValueError):
            concurrent_module.concurrent_map(lambda x: x, [1], max_workers=0)

    def test_wraps_any_failure_in_task_error(self):
        def blow(x):
            if x == 2:
                raise RuntimeError("bad input")
            return x

        with pytest.raises(concurrent_module.TaskError):
            concurrent_module.concurrent_map(blow, [1, 2, 3])
