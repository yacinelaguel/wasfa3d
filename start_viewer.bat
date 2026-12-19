@echo off
cd /d "%~dp0"
echo Starting local server for Wasfa 3D Viewer...
echo Keep this window open while viewing models.
start "" "http://localhost:8765/view_models_local.html?v=wasfa3d"
python -m http.server 8765
if %ERRORLEVEL% NEQ 0 (
    py -3 -m http.server 8765
)
pause
