@echo off
echo Starting Ngoc Tuyen Web House...
start "Backend" cmd /k "cd /d c:\MyProject\ngoc_tuyen_web_house\backend && npm run dev"
timeout /t 2
start "Frontend" cmd /k "cd /d c:\MyProject\ngoc_tuyen_web_house\frontend && npm run dev"
echo Both servers started!
