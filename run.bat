@echo off
title Shri Kavin D K - Portfolio Dev Server
cd /d "%~dp0"

echo =======================================================
echo   SHRI KAVIN D K - RETRO CREATIVE DEVELOPER PORTFOLIO
echo =======================================================
echo.
echo Starting local development server...
echo The portfolio will automatically open in your default browser.
echo.
echo Local Address:  http://localhost:5173/
echo.
echo Press Ctrl+C or close this window anytime to stop.
echo =======================================================
echo.

if not exist "node_modules\" (
    echo [!] Installing required dependencies first...
    call npm install
    echo.
)

call npm run dev -- --open
pause

