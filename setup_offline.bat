@echo off
cd /d "%~dp0"
echo Downloading Three.js + Draco decoder for 100%% offline viewing...
python make_viewer_offline.py
if %ERRORLEVEL% NEQ 0 (
    py -3 make_viewer_offline.py
)
echo.
pause
