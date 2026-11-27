@echo off
cd /d "%~dp0"
title Minh Portfolio - localhost:3000
if not exist node_modules\@react-three\fiber (
  echo Installing packages...
  call npm install
)
start "" http://localhost:3000
call npm run dev
pause
