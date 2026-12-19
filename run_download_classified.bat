@echo off
cd /d "%~dp0"
echo Running Classified Easy Anat 3D Model Downloader...
python download_classified_easyanat.py
if %ERRORLEVEL% NEQ 0 (
    echo Trying py launcher...
    py -3 download_classified_easyanat.py
)
echo.
pause
