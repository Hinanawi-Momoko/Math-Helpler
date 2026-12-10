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
if errorlevel 1 goto commit
echo   No new changes.
goto push

:commit
echo   Committing changes...
git commit -m "Update site"
if errorlevel 1 goto fail

:push
echo.
echo   Uploading to GitHub...
git push origin main
if errorlevel 1 goto fail

echo.
echo   Done. Wait about 1 minute, then open:
echo   https://hinanawi-momoko.github.io/Math-Helpler/
echo.
pause
exit /b 0

:fail
echo.
echo   [!] Upload FAILED.
echo       Your changes are already saved in git, nothing is lost.
echo       Just double-click this file again in a minute.
echo       (It retries the upload even if nothing new changed.)
echo.
pause
exit /b 1
