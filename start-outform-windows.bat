@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is required. Install Node.js 20 LTS or newer. & pause & exit /b 1)
if not exist node_modules (
  echo Installing project dependencies...
  call npm install || (echo Dependency installation failed. Check your internet connection and try again. & pause & exit /b 1)
)
if not exist .env.local copy .env.example .env.local >nul
call npm run dev
pause
