@echo off
chcp 65001 >nul
title Stickman Story Studio — 9:16 Video Creator
cd /d "%~dp0"

echo =====================================================
echo   Stickman Story Studio — Dang khoi dong...
echo =====================================================

where node >nul 2>nul
if %ERRORLEVEL%==0 (
  node "%~dp0launcher\server.mjs"
  goto :end
)

echo [Info] May chua cai Node.js -> Chuyen sang che do Windows Portable (khong can cai dat)...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0launcher\server.ps1"

:end
pause
