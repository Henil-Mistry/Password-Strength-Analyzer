@echo off
title Password Strength Analyzer

echo =====================================
echo     Password Strength Analyzer
echo =====================================
echo.

echo Starting server...
start http://localhost:3000

node server.js

pause