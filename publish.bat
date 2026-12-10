@echo off
cd /d "%~dp0"
title Publish Math Helpler

echo.
echo   ==========================================
echo     Publish site to GitHub Pages
echo   ==========================================
echo.

git add -A

git diff --cached --quiet
if errorlevel 1 goto publish
echo   No changes to publish.
echo.
pause
exit /b 0

:publish
echo   Committing changes...
git commit -m "Update site"
if errorlevel 1 goto fail

echo.
echo   Pushing to GitHub...
git push
if errorlevel 1 goto fail

echo.
echo   Done. Wait about 1 minute, then open:
echo   https://hinanawi-momoko.github.io/Math-Helpler/
echo.
pause
exit /b 0

:fail
echo.
echo   [!] Failed. Usual reasons:
echo       1. First run needs a GitHub login - a window will pop up
echo       2. Network hiccup - just double-click this file again
echo.
pause
exit /b 1
