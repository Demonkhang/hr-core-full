@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ==========================================================
echo   QUY TRINH BUILD DOCKER AN TOAN - GIU NGUYEN DU LIEU
echo ==========================================================
echo.

echo [1/4] Kiem tra Docker Desktop...
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo [LOI] Docker Desktop chua duoc bat. Vui long mo Docker Desktop truoc.
    pause
    exit /b 1
)

echo [2/4] Kiem tra va sao luu du lieu PostgreSQL hien tai...
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyyMMdd_HHmmss"') do set "TS=%%i"
set "BACKUP_DIR=%~dp0backups\%TS%"

docker ps --format "{{.Names}}" | findstr /x "hr-db" >nul 2>&1
if %errorlevel% equ 0 (
    if not exist "%BACKUP_DIR%" mkdir "%BACKUP_DIR%"
    docker exec hr-db pg_dump -U postgres -c --if-exists mbs_hr > "%BACKUP_DIR%\mbs_hr.sql"
    echo   - Da sao luu mbs_hr -^> %BACKUP_DIR%\mbs_hr.sql
) else (
    echo   - hr-db chua chay, bo qua buoc dump ^(volume hr_db_data van duoc giu nguyen^).
)

docker ps --format "{{.Names}}" | findstr /x "calendar-db" >nul 2>&1
if %errorlevel% equ 0 (
    if not exist "%BACKUP_DIR%" mkdir "%BACKUP_DIR%"
    docker exec calendar-db pg_dump -U postgres -c --if-exists mbs_calendar > "%BACKUP_DIR%\mbs_calendar.sql"
    echo   - Da sao luu mbs_calendar -^> %BACKUP_DIR%\mbs_calendar.sql
) else (
    echo   - calendar-db chua chay, bo qua buoc dump ^(volume calendar_db_data van duoc giu nguyen^).
)

echo.
echo [3/4] Dang build lai Docker images tu ma nguon hien tai...
set DOCKER_BUILDKIT=1
set COMPOSE_DOCKER_CLI_BUILD=1
docker compose build
if %errorlevel% neq 0 (
    echo [LOI] Qua trinh docker compose build that bai!
    pause
    exit /b 1
)

echo.
echo [4/4] Dang cap nhat va khoi chay container ^(giu nguyen volume DB^)...
docker compose up -d
if %errorlevel% neq 0 (
    echo [LOI] Qua trinh docker compose up that bai!
    pause
    exit /b 1
)

echo.
echo Trang thai cac container:
docker compose ps

echo.
echo ==========================================================
echo   HOAN TAT! DU LIEU DA DUOC GIU NGUYEN.
echo   - HR Core:  http://localhost:5173 ^(API: http://localhost:8001^)
echo   - Calendar: http://localhost:5174 ^(API: http://localhost:8002^)
echo ==========================================================
pause
