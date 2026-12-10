@echo off
chcp 65001 >nul
cd /d "%~dp0"
title 发布 Math Helpler

echo.
echo   ============================================
echo     发布网站到 GitHub Pages
echo   ============================================
echo.

git add -A

git diff --cached --quiet
if errorlevel 1 goto publish
echo   没有检测到改动，无需发布。
echo.
pause
exit /b 0

:publish
echo   正在提交改动...
git commit -m "Update site"
if errorlevel 1 goto fail

echo.
echo   正在推送到 GitHub...
git push
if errorlevel 1 goto fail

echo.
echo   发布完成。等 1 分钟左右刷新：
echo   https://hinanawi-momoko.github.io/Math-Helpler/
echo.
pause
exit /b 0

:fail
echo.
echo   [!] 失败。常见原因：
echo       1. 第一次使用要登录 GitHub，会弹窗口
echo       2. 网络问题，稍后再双击一次
echo.
pause
exit /b 1
