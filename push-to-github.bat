@echo off
cd /d "%~dp0"
echo Connecting to GitHub: mohammadalmestrah/lv-projectForPerson
echo.

git init
git add .
git status
git commit -m "Initial commit: love story website" 2>nul
git remote remove origin 2>nul
git remote add origin https://github.com/mohammadalmestrah/lv-projectForPerson.git
git branch -M main
echo.
echo Pushing to GitHub...
git push -u origin main

echo.
pause
