import pytest
from core import auth as auth_module


class TestAuthBasic:
    def test_admin_can_delete(self):
        assert auth_module.has_permission({"role": "admin", "id": 1}, "delete") is True

    def test_editor_cannot_delete(self):
        assert auth_module.has_permission({"role": "editor", "id": 2}, "delete") is False

    def test_authorize_denies_when_missing(self):
        with pytest.raises(auth_module.PermissionDenied):
            auth_module.authorize({"role": "viewer", "id": 3}, "delete")
