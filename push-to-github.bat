@echo off
setlocal
title Push Portfolio to GitHub

cd /d "%~dp0"

echo ========================================
echo   Darshan Panchal Portfolio - Git Push
echo ========================================
echo.

git status --short
echo.

set HAS_CHANGES=
for /f "delims=" %%i in ('git status --porcelain') do set HAS_CHANGES=1

if not defined HAS_CHANGES (
  echo Koi naya change nahi mila. Push skip kiya ja raha hai.
  echo.
  pause
  exit /b 0
)

set /p MSG="Commit message likho (blank chhodoge to default use hoga): "
if "%MSG%"=="" set MSG=Update portfolio (%date% %time%)

echo.
echo [1/3] Files stage ho rahi hain...
git add -A
if errorlevel 1 (
  echo ERROR: git add fail ho gaya!
  pause
  exit /b 1
)

echo [2/3] Commit ban raha hai: "%MSG%"
git commit -m "%MSG%"
if errorlevel 1 (
  echo ERROR: git commit fail ho gaya!
  pause
  exit /b 1
)

echo [3/3] GitHub (origin/main) par push ho raha hai...
git push origin main
if errorlevel 1 (
  echo ERROR: git push fail ho gaya! Internet ya GitHub login check karein.
  pause
  exit /b 1
)

echo.
echo ========================================
echo   SUCCESS! GitHub par push ho gaya.
echo   Render auto-deploy shuru ho jayega.
echo ========================================
echo.
pause
