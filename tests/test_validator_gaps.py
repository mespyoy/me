import pytest
from core import validator as validator_module


def _ok(**overrides):
    base = {"username": "alice", "email": "alice@example.com", "role": "viewer", "age": 30}
    base.update(overrides)
    return base


class TestValidatorHappyPath:
    def test_valid_user_has_no_errors(self):
        assert validator_module.validate_user(_ok()) == []

    @pytest.mark.parametrize("role", ["admin", "editor", "viewer"])
    def test_accepts_all_allowed_roles(self, role):
        assert validator_module.validate_user(_ok(role=role)) == []

    @pytest.mark.parametrize("age", [13, 42, 120])
    def test_accepts_boundary_ages(self, age):
        assert validator_module.validate_user(_ok(age=age)) == []


class TestValidatorUsername:
    def test_rejects_missing_username(self):
        errors = validator_module.validate_user(_ok(username=""))
        assert any("username" in e for e in errors)

    def test_rejects_too_short_username(self):
        assert validator_module.validate_user(_ok(username="ab")) != []

    def test_rejects_too_long_username(self):
        assert validator_module.validate_user(_ok(username="a" * 33)) != []

    def test_rejects_invalid_characters(self):
        assert validator_module.validate_user(_ok(username="al ice!")) != []

    def test_accepts_underscore_and_digits(self):
        assert validator_module.validate_user(_ok(username="a_1")) == []


class TestValidatorEmail:
    @pytest.mark.parametrize("bad", ["", "no-at-sign", "a@b", "@domain.com"])
    def test_rejects_invalid_email(self, bad):
        assert validator_module.validate_user(_ok(email=bad)) != []

    def test_accepts_common_email(self):
        assert validator_module.validate_user(_ok(email="user.name+tag@sub.domain.io")) == []


class TestValidatorRole:
    @pytest.mark.parametrize("role", ["root", "guest", "ADMIN", None])
    def test_rejects_unknown_role(self, role):
        errors = validator_module.validate_user(_ok(role=role))
        assert any("role" in e for e in errors)


class TestValidatorAge:
    @pytest.mark.parametrize("age", [12, 121, -1])
    def test_rejects_out_of_range_age(self, age):
        errors = validator_module.validate_user(_ok(age=age))
        assert any("age" in e for e in errors)

    def test_rejects_non_integer_age(self):
        errors = validator_module.validate_user(_ok(age="30"))
        assert any("age" in e for e in errors)

    def test_bool_is_not_integer_age(self):
        errors = validator_module.validate_user(_ok(age=True))
        assert any("age" in e for e in errors)

    def test_rejects_none_age(self):
        errors = validator_module.validate_user(_ok(age=None))
        assert any("age" in e for e in errors)


class TestValidatorInputType:
    def test_non_dict_user_returns_single_error(self):
        errors = validator_module.validate_user("not-a-dict")  # type: ignore[arg-type]
        assert errors == ["user must be a dict"]
