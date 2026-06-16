"""权限校验模块。

提供基于角色的权限检查，用于业务关键流程的访问控制。
"""

from typing import Iterable


class PermissionDenied(Exception):
    """主体未被授权执行目标操作时抛出。"""


def has_permission(subject: dict, action: str, resource: dict | None = None) -> bool:
    """判断给定主体是否可以对资源执行指定动作。

    规则：
      * ``"admin"`` 角色可以执行任何动作。
      * ``"editor"`` 可以 ``read`` 或 ``write``，但不能 ``delete``。
      * ``"viewer"`` 仅能 ``read``。
      * 资源如果包含 ``owner_id``，与 ``subject["id"]`` 相同将获得 ``read``/``write``
        的隐式授权（即使角色为 ``viewer``），但仍不能 ``delete``。
      * 当 ``resource`` 为 ``None`` 时，仅依据角色判断。
      * 不认识的角色一律拒绝。
    """
    if not subject or not action:
        return False
    role = subject.get("role")
    if role == "admin":
        return True
    if role == "editor":
        return action in {"read", "write"}
    if role == "viewer":
        if action == "read":
            return True
        if action == "write" and resource and resource.get("owner_id") == subject.get("id"):
            return True
        return False
    if action == "write" and resource and resource.get("owner_id") == subject.get("id"):
        return True
    return False


def authorize(subject: dict, action: str, resource: dict | None = None) -> None:
    """如果主体无权执行该动作，抛出 :class:`PermissionDenied`。"""
    if not has_permission(subject, action, resource):
        raise PermissionDenied(
            f"subject={subject.get('id')!r} action={action!r} denied"
        )
