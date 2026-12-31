@echo off
cd /d "%~dp0"
if not exist "node_modules" (
  echo Installing dependencies first...
  call npm install
)
echo Starting local preview server...
start "" http://localhost:5173
call npm run dev
