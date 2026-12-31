import asyncio
import logging
import re
from typing import Callable
from fastapi import Request, Response
from starlette.middleware.base import BaseHTTPMiddleware
from sqlalchemy.ext.asyncio import AsyncSession
from app.config import settings
from app.database import async_session_factory
from app.models.audit_log import AuditLog
from app.services.audit_service import create_audit_log, get_client_ip, get_user_agent

logger = logging.getLogger(__name__)

UUID_PATTERN = re.compile(
    r"^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$", re.IGNORECASE
)


def _extract_resource_info(path: str):
    parts = [p for p in path.strip("/").split("/") if p]
    if not parts:
        return "unknown", None
    if len(parts) >= 2 and UUID_PATTERN.match(parts[-1]):
        return parts[-2], parts[-1]
    if len(parts) >= 3 and UUID_PATTERN.match(parts[-1]):
        return parts[-2], parts[-1]
    return parts[-1], None


class AuditLogMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next: Callable) -> Response:
        response = await call_next(request)
        if request.method in ("POST", "PUT", "PATCH", "DELETE") and response.status_code < 400:
            resource_type, resource_id = _extract_resource_info(request.url.path)
            user_id = getattr(request.state, "user_id", None)
            ip_address = get_client_ip(request)
            user_agent = get_user_agent(request)
            action = f"{request.method.lower()}.{resource_type}"
            asyncio.create_task(
                self._write_audit_safe(
                    action=action,
                    resource_type=resource_type,
                    resource_id=resource_id,
                    user_id=user_id,
                    ip_address=ip_address,
                    user_agent=user_agent,
                )
            )
        return response

    async def _write_audit_safe(
        self,
        *,
        action: str,
        resource_type: str,
        resource_id: str | None,
        user_id,
        ip_address: str | None,
        user_agent: str | None,
    ):
        try:
            async with async_session_factory() as db:
                await create_audit_log(
                    db,
                    action=action,
                    resource_type=resource_type,
                    resource_id=resource_id,
                    user_id=user_id,
                    ip_address=ip_address,
                    user_agent=user_agent,
                    success=True,
                )
                await db.commit()
        except Exception as e:
            logger.warning(f"Lỗi ghi nhật ký kiểm tra: {e}")


class SecurityHeadersMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next: Callable) -> Response:
        response = await call_next(request)
        if request.url.scheme == "https":
            response.headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains"
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["X-Frame-Options"] = "DENY"
        response.headers["X-XSS-Protection"] = "1; mode=block"
        response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
        response.headers["Permissions-Policy"] = "geolocation=(), microphone=(), camera=(), payment=(), usb=()"

        if request.url.path.startswith("/api/v1/auth"):
            response.headers["Cache-Control"] = "no-store"
            response.headers["Pragma"] = "no-cache"

        if request.url.path.startswith("/uploads"):
            response.headers["Content-Security-Policy"] = "default-src 'none'; sandbox"
            return response

        is_dev = settings.ENVIRONMENT == "development"
        script_src = "script-src 'self' 'unsafe-inline' 'unsafe-eval'" if is_dev else "script-src 'self'"
        connect_src = (
            "connect-src 'self' http://localhost:3000 http://localhost:5173 http://localhost:5174 ws: wss:"
            if is_dev
            else f"connect-src 'self' {settings.FRONTEND_URL}"
        )
        csp_directives = [
            "default-src 'self'",
            script_src,
            "style-src 'self' 'unsafe-inline'",
            "img-src 'self' data: blob: https:",
            "font-src 'self' data: blob:",
            connect_src,
            "frame-ancestors 'none'",
            "base-uri 'self'",
            "form-action 'self'",
        ]
        response.headers["Content-Security-Policy"] = "; ".join(csp_directives)
        return response
