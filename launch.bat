@echo off
setlocal

cd /d "%~dp0"

if not exist "node_modules" (
  echo Installing dependencies...
  call npm install
  if errorlevel 1 exit /b %errorlevel%
)

echo Starting Punjab Cyber Studio at http://localhost:3000
call npm run dev -- --port 3000
