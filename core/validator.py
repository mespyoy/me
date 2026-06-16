"""用户数据校验。"""

import re
from typing import Dict, List


class ValidationError(Exception):
    """数据校验失败时抛出。"""


_EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
_ALLOWED_ROLES = {"admin", "editor", "viewer"}
_MIN_AGE = 13
_MAX_AGE = 120


def validate_user(user: Dict[str, object]) -> List[str]:
    """校验用户字典，返回错误列表（空列表表示通过）。

    校验项：
      * ``username`` 非空、长度 3-32、仅字母数字下划线。
      * ``email`` 必须为合法电子邮件格式。
      * ``role`` 必须是预定义角色之一。
      * ``age`` 必须在合法区间内且为整数。
    """
    errors: List[str] = []
    if not isinstance(user, dict):
        return ["user must be a dict"]

    username = user.get("username")
    if not isinstance(username, str) or not username:
        errors.append("username required")
    elif len(username) < 3 or len(username) > 32:
        errors.append("username length must be 3-32")
    elif not re.fullmatch(r"[A-Za-z0-9_]+", username):
        errors.append("username contains invalid characters")

    email = user.get("email")
    if not isinstance(email, str) or not _EMAIL_RE.match(email):
        errors.append("invalid email")

    role = user.get("role")
    if role not in _ALLOWED_ROLES:
        errors.append(f"role must be one of {sorted(_ALLOWED_ROLES)}")

    age = user.get("age")
    if isinstance(age, bool):
        errors.append("age must be an integer")
    elif not isinstance(age, int):
        errors.append("age required and must be an integer")
    elif age < _MIN_AGE or age > _MAX_AGE:
        errors.append(f"age must be between {_MIN_AGE} and {_MAX_AGE}")

    return errors
