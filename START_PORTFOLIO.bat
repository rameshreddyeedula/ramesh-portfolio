@echo off
title Ramesh Reddy Portfolio
cd /d "%~dp0"
echo ==========================================
echo   RAMESH REDDY - PORTFOLIO
echo ==========================================
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found.
  echo Please install the LTS version from https://nodejs.org/ and run this file again.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installing project dependencies. This may take a few minutes...
  call npm install
  if errorlevel 1 (
    echo Dependency installation failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
)
echo Starting your portfolio at http://localhost:5173 ...
start "" cmd /c "timeout /t 2 /nobreak >nul && start http://localhost:5173"
call npm run dev -- --port 5173
pause
