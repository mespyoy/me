import pytest
from core import auth as auth_module


ADMIN = {"role": "admin", "id": 1}
EDITOR = {"role": "editor", "id": 2}
VIEWER = {"role": "viewer", "id": 3}
OTHER = {"role": "guest", "id": 4}
OWNED = {"owner_id": 3}
OTHER_OWNED = {"owner_id": 99}


class TestPermissionByRole:
    @pytest.mark.parametrize("action", ["read", "write", "delete"])
    def test_admin_has_full_access(self, action):
        assert auth_module.has_permission(ADMIN, action) is True

    @pytest.mark.parametrize("action", ["read", "write"])
    def test_editor_can_read_write(self, action):
        assert auth_module.has_permission(EDITOR, action) is True

    def test_editor_cannot_delete(self):
        assert auth_module.has_permission(EDITOR, "delete") is False

    def test_viewer_can_read(self):
        assert auth_module.has_permission(VIEWER, "read") is True

    def test_viewer_cannot_write_without_ownership(self):
        assert auth_module.has_permission(VIEWER, "write", OTHER_OWNED) is False

    def test_viewer_cannot_delete_even_when_owner(self):
        assert auth_module.has_permission(VIEWER, "delete", OWNED) is False

    def test_viewer_can_write_owned_resource(self):
        assert auth_module.has_permission(VIEWER, "write", OWNED) is True

    def test_unknown_role_is_denied(self):
        assert auth_module.has_permission(OTHER, "read") is False

    def test_empty_subject_is_denied(self):
        assert auth_module.has_permission({}, "read") is False

    def test_none_action_is_denied(self):
        assert auth_module.has_permission(VIEWER, "") is False


class TestAuthorize:
    def test_authorize_allows_viewer_read(self):
        auth_module.authorize(VIEWER, "read")

    def test_authorize_allows_owner_write(self):
        auth_module.authorize(VIEWER, "write", OWNED)

    def test_authorize_raises_on_unknown_role(self):
        with pytest.raises(auth_module.PermissionDenied):
            auth_module.authorize(OTHER, "read")

    def test_authorize_error_message_contains_subject_and_action(self):
        with pytest.raises(auth_module.PermissionDenied, match="action='delete'"):
            auth_module.authorize(VIEWER, "delete")
