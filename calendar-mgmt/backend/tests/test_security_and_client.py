"""Unit tests for security hardening and HRClient cache in Calendar Management."""
import hashlib
import hmac
import os
import unittest
from unittest.mock import patch

from jose import jwt

os.environ.setdefault("SECRET_KEY", "test-only-random-secret-key-at-least-32-chars!!")

from app.api.v1.proxy import _verify_internal_token
from app.clients.hr_client import HRClient
from app.config import Settings, settings
from app.core.constants import TokenType
from app.core.exceptions import UnauthorizedError
from app.core.security import create_access_token, decode_token


class TestCalendarSecurityAndClient(unittest.TestCase):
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
        token = create_access_token("user-456")
        payload = decode_token(token)
        self.assertIsNotNone(payload)
        self.assertEqual(payload["sub"], "user-456")

    def test_production_rejects_sample_secret_key(self):
        with self.assertRaises(ValueError):
            Settings(
                ENVIRONMENT="production",
                SECRET_KEY="mbs-shared-secret-key-change-in-production-32chars!!",
            )

    def test_internal_token_verification(self):
        with self.assertRaises(UnauthorizedError):
            _verify_internal_token(None)
        with self.assertRaises(UnauthorizedError):
            _verify_internal_token("wrong-token")

        valid_token = settings.INTERNAL_SERVICE_SECRET or hmac.new(
            settings.SECRET_KEY.encode("utf-8"),
            b"mbs-internal-service-v1",
            hashlib.sha256,
        ).hexdigest()
        self.assertIsNone(_verify_internal_token(valid_token))

    def test_hr_client_cache_is_bounded(self):
        client = HRClient("http://localhost:8001")
        client._cache_max_size = 10
        for i in range(15):
            client._cache_set(f"emp:{i}", {"id": i})
        self.assertLessEqual(len(client._cache), 10)


if __name__ == "__main__":
    unittest.main()
