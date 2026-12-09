@echo off
chcp 65001 >nul
title ai-infra-quest git bridge
cd /d "%~dp0"

where python >nul 2>nul
if errorlevel 1 (
  echo.
  echo [X] python not found in PATH.
  echo     Install Python 3 first, or run: py tools\git_bridge.py
  echo.
  pause
  exit /b 1
)

echo Starting git bridge for: %cd%
echo.
python tools\git_bridge.py %1

echo.
echo Bridge stopped. Press any key to close.
pause >nul
