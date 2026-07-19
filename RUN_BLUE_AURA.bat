@echo off
chcp 65001 > nul
title Launching blue-aura
cd /d "%~dp0"
echo ====================================================
echo [SINGULARITY] Static App / Directory: blue-aura
echo Directory: %~dp0
echo ====================================================
echo [*] Opening folder in explorer...
explorer .
if %errorlevel% neq 0 (
    echo [ERROR] Application blue-aura failed with exit code %errorlevel%
    pause
)