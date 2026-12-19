@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Generation des bases multilingues (lessons_fr.json, lessons_ar.json, lessons_en.json) ...
python build_lessons_db.py
echo.
pause
