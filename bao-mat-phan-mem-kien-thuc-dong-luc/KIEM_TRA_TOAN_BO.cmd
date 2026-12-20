@echo off
cd /d "%~dp0"
if not exist node_modules (
 call npm.cmd ci --ignore-scripts
 if errorlevel 1 exit /b 1
)
call npm.cmd run verify
if errorlevel 1 exit /b 1
echo Ket qua kiem tra phan chinh: results/submission_verification.json
pause
