@echo off
title NIBL Website - set login
cd /d "%~dp0"
node scripts\set-login.mjs
echo.
pause
