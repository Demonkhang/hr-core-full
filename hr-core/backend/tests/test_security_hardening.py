"""Unit tests for security hardening, lockout, and internal service auth in HR Core."""
import inspect
import os
import unittest
from unittest.mock import patch

import jwt

os.environ.setdefault("SECRET_KEY", "test-only-random-secret-key-at-least-32-chars!!")

from app.api.v1 import payroll
from app.config import Settings, settings
from app.core.constants import TokenType
from app.core.security import create_access_token, decode_token, hash_password, validate_password_strength, verify_password
from app.services.authentication_service import (
    _LOGIN_FAILURES,
    _MAX_FAILED_ATTEMPTS,
    _clear_failed_login,
    _is_account_locked,
    _record_failed_login,
)
from app.services.calendar_sync_service import _get_internal_service_token


class TestSecurityHardening(unittest.TestCase):
    def setUp(self):
        _LOGIN_FAILURES.clear()

    def test_decode_token_rejects_old_hardcoded_fallback_keys(self):
        for old_key in (
            "mbs-shared-secret-key-change-in-production-32chars!!",
            "dev-secret-key-at-least-32-characters-long!!",
        ):
            forged = jwt.encode(
                {
                    "sub": "user-1",
                    "type": TokenType.ACCESS,
                    "iss": settings.JWT_ISSUER,
                    "aud": settings.JWT_AUDIENCE,
                },
                old_key,
                algorithm="HS256",
            )
            with patch.object(settings, "SECRET_KEY", "different-production-secret-key-32-chars-minimum"):
                self.assertIsNone(decode_token(forged))

    def test_create_and_decode_token_roundtrip(self):
        token = create_access_token("user-123")
        payload = decode_token(token)
        self.assertIsNotNone(payload)
        self.assertEqual(payload["sub"], "user-123")
        self.assertEqual(payload["type"], TokenType.ACCESS)

    def test_production_rejects_sample_secret_key(self):
        with self.assertRaises(ValueError):
            Settings(
                ENVIRONMENT="production",
                SECRET_KEY="mbs-shared-secret-key-change-in-production-32chars!!",
            )

    def test_account_lockout_after_max_failures(self):
        username = "lock_test_user"
        for _ in range(_MAX_FAILED_ATTEMPTS - 1):
            _record_failed_login(username)
            self.assertFalse(_is_account_locked(username))

        _record_failed_login(username)
        self.assertTrue(_is_account_locked(username))

        _clear_failed_login(username)
        self.assertFalse(_is_account_locked(username))

    def test_payroll_endpoint_requires_current_user(self):
        sig = inspect.signature(payroll.receive_attendance_summary)
        self.assertIn("current_user", sig.parameters)

    def test_internal_service_token_is_sha256_hex(self):
        token = _get_internal_service_token()
        self.assertEqual(len(token), 64)
        self.assertEqual(token, _get_internal_service_token())

    def test_password_hashing_and_validation(self):
        hashed = hash_password("StrongPass1")
        self.assertTrue(verify_password("StrongPass1", hashed))
        self.assertFalse(verify_password("WrongPass1", hashed))
        validate_password_strength("StrongPass1")


if __name__ == "__main__":
    unittest.main()
