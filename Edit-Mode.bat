@echo off
title NIBL Website - edit mode (live reload, slower)
cd /d "%~dp0"
if not exist node_modules call npm install
echo.
echo EDIT MODE: changes you save appear instantly, but each page is slow the FIRST time you open it
echo (it is being prepared on the fly). Use Start-Website.bat to see real speed.
echo.
start "" cmd /c "timeout /t 8 >nul & start http://localhost:3000"
call npm run dev
pause
