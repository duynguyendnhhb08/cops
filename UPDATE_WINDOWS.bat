@echo off
chcp 65001 >nul
title Auto-Update Stickman Story Studio
cd /d "%~dp0"

echo =====================================================
echo   Dang cap nhat Stickman Story Studio tu GitHub...
echo   Repo: https://github.com/duynguyendnhhb08/cops.git
echo =====================================================

if exist ".git" (
  where git >nul 2>nul
  if %ERRORLEVEL%==0 (
    git pull --ff-only origin main
    echo.
    echo [OK] Cap nhat bang Git thanh cong!
    pause
    exit /b 0
  )
)

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$ErrorActionPreference='Stop';" ^
  "[Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12;" ^
  "$tmp=Join-Path $env:TEMP ('sss_upd_'+(Get-Random));" ^
  "New-Item -ItemType Directory -Force -Path $tmp | Out-Null;" ^
  "$zip=Join-Path $tmp 'main.zip';" ^
  "Write-Host 'Dang tai goi moi nhat tu GitHub...';" ^
  "Invoke-WebRequest -Uri 'https://github.com/duynguyendnhhb08/cops/archive/refs/heads/main.zip' -OutFile $zip -UseBasicParsing;" ^
  "Expand-Archive -Path $zip -DestinationPath $tmp -Force;" ^
  "$inner=Get-ChildItem -Path $tmp -Directory | Select-Object -First 1;" ^
  "foreach($f in @('dist','version.json','launcher','START_WINDOWS.bat','UPDATE_WINDOWS.bat','START_MAC_LINUX.sh','README.md')){" ^
  "  $s=Join-Path $inner.FullName $f; if(Test-Path $s){ Copy-Item $s -Destination '.' -Recurse -Force }" ^
  "};" ^
  "Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue;" ^
  "Write-Host '[OK] Da cap nhat len phien ban moi nhat thanh cong!' -ForegroundColor Green"

echo.
pause
