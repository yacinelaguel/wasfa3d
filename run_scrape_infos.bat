@echo off
cd /d "%~dp0"
echo Scraping Easy Anat anatomical info JSON datasets...
python scrape_easyanat_infos.py
if %ERRORLEVEL% NEQ 0 (
    py -3 scrape_easyanat_infos.py
)
echo.
pause
