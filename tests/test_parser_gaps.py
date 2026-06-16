import pytest
from core import parser as parser_module


class TestParseConfig:
    def test_parses_simple_key_value(self):
        assert parser_module.parse_config("host=localhost\nport=8080") == {
            "host": "localhost",
            "port": "8080",
        }

    def test_strips_whitespace_around_key_and_value(self):
        assert parser_module.parse_config("  host  =  localhost  ") == {
            "host": "localhost"
        }

    def test_ignores_empty_lines_and_comments(self):
        text = "# header\n\n# trailing\nkey=value\n\n"
        assert parser_module.parse_config(text) == {"key": "value"}

    def test_line_continuation_with_backslash(self):
        text = "key=line1\\\nline2"
        assert parser_module.parse_config(text) == {"key": "line1line2"}

    def test_trailing_backslash_without_next_line_is_literal(self):
        assert parser_module.parse_config("key=value\\") == {"key": "value\\"}

    def test_rejects_none_input(self):
        with pytest.raises(parser_module.ConfigParseError):
            parser_module.parse_config(None)  # type: ignore[arg-type]

    def test_rejects_missing_equals(self):
        with pytest.raises(parser_module.ConfigParseError):
            parser_module.parse_config("no-equals-sign")

    def test_rejects_empty_key(self):
        with pytest.raises(parser_module.ConfigParseError):
            parser_module.parse_config("=value")

    def test_rejects_duplicate_key(self):
        with pytest.raises(parser_module.ConfigParseError):
            parser_module.parse_config("a=1\na=2")

    def test_empty_input_yields_empty_dict(self):
        assert parser_module.parse_config("") == {}
        assert parser_module.parse_config("\n# comment\n") == {}

    def test_value_may_contain_equals_sign(self):
        assert parser_module.parse_config("dsn=host=localhost;port=5432") == {
            "dsn": "host=localhost;port=5432"
        }
