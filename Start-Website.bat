@echo off
title NIBL Website - fast preview
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo Node.js is not installed on this computer.
  echo Download the LTS version from https://nodejs.org, install it, then double-click this file again.
  echo.
  pause
  exit /b
)

if not exist node_modules (
  echo Installing website packages - first time only, takes a minute...
  call npm install
)

echo.
echo Building the website (about 30-60 seconds)...
echo This is the same fast version visitors will get on the live site.
echo.
call npm run build
if errorlevel 1 (
  echo.
  echo The build failed - see the messages above.
  pause
  exit /b
)

echo.
echo Starting... your browser will open at http://localhost:3000
echo Keep this window open while you look at the site. Close it to stop.
echo.
start "" cmd /c "timeout /t 2 >nul & start http://localhost:3000"
node serve.js
pause
