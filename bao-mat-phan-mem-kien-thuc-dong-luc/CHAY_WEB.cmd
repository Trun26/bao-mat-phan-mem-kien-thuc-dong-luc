@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Can cai Node.js 24 tu https://nodejs.org
  pause
  exit /b 1
)
if not exist node_modules (
  call npm.cmd ci
  if errorlevel 1 exit /b 1
)
echo Mo http://127.0.0.1:3039/#corpus-review trong Chrome hoac Edge.
echo Giu cua so nay dang chay. Ctrl+C de dung.
call npm.cmd start
pause
