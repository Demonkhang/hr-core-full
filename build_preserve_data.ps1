$ErrorActionPreference = "Stop"
$rootDir = $PSScriptRoot
Set-Location $rootDir

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "  QUY TRINH BUILD DOCKER AN TOAN - GIU NGUYEN DU LIEU" -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Cyan

# Buoc 1: Kiem tra Docker Desktop
Write-Host "`n[1/4] Kiem tra Docker Desktop..." -ForegroundColor Yellow
docker info > $null 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "[LOI] Docker Desktop chua duoc bat. Vui long mo Docker Desktop truoc." -ForegroundColor Red
    exit 1
}

# Buoc 2: Sao luu du lieu DB hien tai (neu container DB dang chay)
Write-Host "[2/4] Kiem tra va sao luu du lieu PostgreSQL hien tai..." -ForegroundColor Yellow
$timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
$backupDir = Join-Path $rootDir "backups\$timestamp"

$runningContainers = docker ps --format "{{.Names}}" 2>$null
$backedUp = $false

if ($runningContainers -contains "hr-db") {
    New-Item -ItemType Directory -Path $backupDir -Force | Out-Null
    $hrBackup = Join-Path $backupDir "mbs_hr.sql"
    docker exec hr-db pg_dump -U postgres mbs_hr | Out-File -FilePath $hrBackup -Encoding utf8
    Write-Host "  - Da sao luu mbs_hr -> $hrBackup" -ForegroundColor Green
    $backedUp = $true
} else {
    Write-Host "  - hr-db chua chay, bo qua buoc dump (volume hr_db_data van duoc giu nguyen)." -ForegroundColor DarkGray
}

if ($runningContainers -contains "calendar-db") {
    New-Item -ItemType Directory -Path $backupDir -Force | Out-Null
    $calBackup = Join-Path $backupDir "mbs_calendar.sql"
    docker exec calendar-db pg_dump -U postgres mbs_calendar | Out-File -FilePath $calBackup -Encoding utf8
    Write-Host "  - Da sao luu mbs_calendar -> $calBackup" -ForegroundColor Green
    $backedUp = $true
} else {
    Write-Host "  - calendar-db chua chay, bo qua buoc dump (volume calendar_db_data van duoc giu nguyen)." -ForegroundColor DarkGray
}

# Buoc 3: Build lai image moi (KHONG xoa volume, KHONG dung down -v)
Write-Host "`n[3/4] Dang build lai Docker images tu ma nguon hien tai..." -ForegroundColor Yellow
$env:DOCKER_BUILDKIT = "1"
$env:COMPOSE_DOCKER_CLI_BUILD = "1"
docker compose build
if ($LASTEXITCODE -ne 0) {
    Write-Host "[LOI] Qua trinh docker compose build that bai!" -ForegroundColor Red
    exit 1
}

# Buoc 4: Khoi chay / cap nhat container giu nguyen volume du lieu
Write-Host "`n[4/4] Dang cap nhat va khoi chay container (giu nguyen volume DB)..." -ForegroundColor Yellow
docker compose up -d
if ($LASTEXITCODE -ne 0) {
    Write-Host "[LOI] Qua trinh docker compose up that bai!" -ForegroundColor Red
    exit 1
}

Write-Host "`nTrang thai cac container:" -ForegroundColor Cyan
docker compose ps

Write-Host "`n==========================================================" -ForegroundColor Green
Write-Host "  HOAN TAT! DU LIEU DA DUOC GIU NGUYEN." -ForegroundColor Green
if ($backedUp) {
    Write-Host "  Ban sao luu du phong: $backupDir"
}
Write-Host "  - HR Core:  http://localhost:5173 (API: http://localhost:8001)"
Write-Host "  - Calendar: http://localhost:5174 (API: http://localhost:8002)"
Write-Host "==========================================================" -ForegroundColor Green
