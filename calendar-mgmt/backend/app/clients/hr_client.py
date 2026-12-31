import logging
import time
from typing import Optional
from uuid import UUID

import httpx
from app.config import settings

logger = logging.getLogger(__name__)


class HRClient:
    def __init__(self, base_url: str, timeout: int = 10):
        self.base_url = base_url.rstrip("/")
        self._fallback_urls = [
            self.base_url,
            "http://127.0.0.1:8001",
            "http://hr-backend:8000",
            "http://host.docker.internal:8001",
        ]
        self._client = httpx.AsyncClient(timeout=timeout)
        self._cache: dict = {}
        self._cache_ttl: int = 300  # 5 minutes
        self._cache_max_size: int = 2000

    async def _request(self, method: str, path: str, **kwargs) -> httpx.Response:
        candidates = [self.base_url] + [u for u in self._fallback_urls if u != self.base_url]
        last_exc: Exception | None = None
        for base in candidates:
            try:
                resp = await self._client.request(method, f"{base}{path}", **kwargs)
                if base != self.base_url:
                    logger.info(f"HRClient switched active base_url to {base}")
                    self.base_url = base
                return resp
            except httpx.RequestError as exc:
                last_exc = exc
                continue
        raise last_exc or httpx.ConnectError("All HR Core candidate URLs unreachable")

    def _cache_get(self, key: str) -> Optional[dict]:
        entry = self._cache.get(key)
        if entry and time.time() - entry["ts"] < self._cache_ttl:
            return entry["data"]
        if entry:
            del self._cache[key]
        return None

    def _cache_set(self, key: str, data: dict) -> None:
        now = time.time()
        if len(self._cache) >= self._cache_max_size:
            expired = [k for k, v in self._cache.items() if now - v["ts"] >= self._cache_ttl]
            for k in expired:
                del self._cache[k]
            if len(self._cache) >= self._cache_max_size:
                # Evict oldest 20% entries to keep cache bounded
                oldest = sorted(self._cache.items(), key=lambda item: item[1]["ts"])[: self._cache_max_size // 5]
                for k, _ in oldest:
                    del self._cache[k]
        self._cache[key] = {"data": data, "ts": now}

    def clear_cache(self, key: Optional[str] = None) -> None:
        if key:
            self._cache.pop(key, None)
            # If key is prefix e.g. emp:
            keys_to_del = [k for k in self._cache.keys() if k.startswith(key)]
            for k in keys_to_del:
                self._cache.pop(k, None)
        else:
            self._cache.clear()

    async def get_employee(self, employee_id: str, token: str = "") -> Optional[dict]:
        cache_key = f"emp:{employee_id}"
        cached = self._cache_get(cache_key)
        if cached:
            return cached
        try:
            if token:
                headers = {"Authorization": f"Bearer {token}"}
                resp = await self._request(
                    "GET",
                    f"/api/v1/employees/{employee_id}",
                    headers=headers,
                    timeout=5,
                )
                if resp.status_code == 200:
                    data = resp.json()
                    self._cache_set(cache_key, data)
                    return data
                elif resp.status_code == 404:
                    return None
            batch = await self.get_employees_batch([str(employee_id)], token=token)
            return batch.get(str(employee_id))
        except httpx.RequestError as e:
            logger.error(f"HR Core unavailable: {e}")
            return None

    async def get_employees(self, active_only: bool = True, token: str = "") -> list[dict]:
        try:
            headers = {"Authorization": f"Bearer {token}"} if token else {}
            params = {"active_only": "true" if active_only else "false"}
            resp = await self._request(
                "GET",
                "/api/v1/employees",
                headers=headers,
                params=params,
                timeout=10,
            )
            if resp.status_code == 200:
                return resp.json()
            logger.warning(f"HR employees list failed: {resp.status_code}")
            return []
        except httpx.RequestError as e:
            logger.error(f"HR Core unavailable: {e}")
            return []

    async def get_employees_batch(self, ids: list[str], token: str = "") -> dict[str, dict]:
        result = {}
        uncached = []
        for eid in ids:
            cached = self._cache_get(f"emp:{eid}")
            if cached:
                result[eid] = cached
            else:
                uncached.append(eid)
        if uncached:
            try:
                headers = {"Authorization": f"Bearer {token}"} if token else {}
                resp = await self._request(
                    "POST",
                    "/api/v1/employees/batch",
                    json={"ids": uncached},
                    headers=headers,
                    timeout=10,
                )
                if resp.status_code == 200:
                    for emp in resp.json():
                        eid = str(emp["id"])
                        self._cache_set(f"emp:{eid}", emp)
                        result[eid] = emp
            except httpx.RequestError as e:
                logger.error(f"HR batch fetch failed: {e}")
                for eid in uncached:
                    result.setdefault(eid, None)
        return result

    async def get_department(self, department_id: str, token: str = "") -> Optional[dict]:
        cache_key = f"dept:{department_id}"
        cached = self._cache_get(cache_key)
        if cached:
            return cached
        try:
            headers = {"Authorization": f"Bearer {token}"} if token else {}
            resp = await self._request(
                "GET",
                f"/api/v1/departments/{department_id}",
                headers=headers,
                timeout=5,
            )
            if resp.status_code == 200:
                data = resp.json()
                self._cache_set(cache_key, data)
                return data
            return None
        except httpx.RequestError as e:
            logger.error(f"HR Core unavailable: {e}")
            return None

    async def get_workplace(self, workplace_id: str, token: str = "") -> Optional[dict]:
        cache_key = f"wp:{workplace_id}"
        cached = self._cache_get(cache_key)
        if cached:
            return cached
        try:
            headers = {"Authorization": f"Bearer {token}"} if token else {}
            resp = await self._request(
                "GET",
                f"/api/v1/workplaces/{workplace_id}",
                headers=headers,
                timeout=5,
            )
            if resp.status_code == 200:
                data = resp.json()
                self._cache_set(cache_key, data)
                return data
            return None
        except httpx.RequestError as e:
            logger.error(f"HR Core unavailable: {e}")
            return None

    async def get_workplaces_batch(self, ids: list[str], token: str = "") -> dict[str, dict]:
        result = {}
        uncached = []
        for wp_id in ids:
            cached = self._cache_get(f"wp:{wp_id}")
            if cached:
                result[wp_id] = cached
            else:
                uncached.append(wp_id)
        if uncached:
            import asyncio
            wps = await asyncio.gather(*[self.get_workplace(wid, token=token) for wid in uncached])
            for wid, wp in zip(uncached, wps):
                if wp:
                    result[wid] = wp
        return result

    async def list_positions(self, token: str = "") -> list[dict]:
        try:
            headers = {"Authorization": f"Bearer {token}"} if token else {}
            resp = await self._request(
                "GET",
                "/api/v1/positions",
                headers=headers,
                timeout=10,
            )
            if resp.status_code == 200:
                return resp.json()
            logger.warning(f"HR positions list failed: {resp.status_code}")
            return []
        except httpx.RequestError as e:
            logger.error(f"HR Core unavailable: {e}")
            return []

    async def update_position(self, pos_id: str, data: dict, token: str = "") -> Optional[dict]:
        try:
            headers = {"Authorization": f"Bearer {token}"} if token else {}
            resp = await self._request(
                "PUT",
                f"/api/v1/positions/{pos_id}",
                json=data,
                headers=headers,
                timeout=10,
            )
            if resp.status_code == 200:
                return resp.json()
            logger.warning(f"HR position update failed: {resp.status_code}")
            return None
        except httpx.RequestError as e:
            logger.error(f"HR Core unavailable: {e}")
            return None

    async def get_current_user(self, token: str) -> Optional[dict]:
        cache_key = f"token:{token}"
        cached = self._cache_get(cache_key)
        if cached:
            return cached
        try:
            resp = await self._request(
                "GET",
                "/api/v1/auth/me",
                headers={"Authorization": f"Bearer {token}"},
                timeout=5,
            )
            if resp.status_code == 200:
                data = resp.json()
                self._cache_set(cache_key, data)
                return data
            logger.warning(f"HR auth/me failed: {resp.status_code}")
            return None
        except httpx.RequestError as e:
            logger.error(f"HR Core unavailable: {e}")
            return None

    async def get_active_salary_config(self, token: str = "") -> Optional[dict]:
        cache_key = "salary_config:active"
        cached = self._cache_get(cache_key)
        if cached:
            return cached
        try:
            headers = {"Authorization": f"Bearer {token}"} if token else {}
            resp = await self._request(
                "GET",
                "/api/v1/salary-config/public-sector-active",
                headers=headers,
                timeout=5,
            )
            if resp.status_code == 200:
                data = resp.json()
                self._cache_set(cache_key, data)
                return data
            logger.warning(f"HR active salary config fetch failed: {resp.status_code}")
            return None
        except httpx.RequestError as e:
            logger.error(f"HR Core unavailable: {e}")
            return None

    async def list_shift_rate_configs(self, token: str = "") -> list[dict]:
        try:
            headers = {"Authorization": f"Bearer {token}"} if token else {}
            resp = await self._request(
                "GET",
                "/api/v1/shift-rate-configs",
                headers=headers,
                timeout=5,
            )
            if resp.status_code == 200:
                return resp.json()
            logger.warning(f"HR shift rate configs fetch failed: {resp.status_code}")
            return []
        except httpx.RequestError as e:
            logger.error(f"HR Core unavailable: {e}")
            return []

    async def close(self):
        await self._client.aclose()


hr_client = HRClient(base_url=settings.HR_CORE_BASE_URL)

