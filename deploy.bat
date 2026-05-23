@echo off
title Muhilinian's Portfolio Deployer
echo ===================================================
echo   Muhilinian M's Portfolio Website Auto-Deployer
echo ===================================================
echo.
echo This script will help you push your portfolio to GitHub
echo and deploy it on GitHub Pages.
echo.

rem Check if git is initialized
if not exist .git (
    echo Git is not initialized. Initializing now...
    git init
    git add .
    git commit -m "Initial commit: Muhilinian M Portfolio Website"
)

rem Get Remote URL from user
echo Please enter your GitHub Repository URL.
echo (Example: https://github.com/Muhilinian2007/portfolio.git)
echo.
set /p repo_url="Repository URL: "

if "%repo_url%"=="" (
    echo.
    echo Error: Repository URL cannot be empty.
    pause
    exit /b
)

echo.
echo Setting remote repository origin to %repo_url%...
git remote remove origin >nul 2>&1
git remote add origin %repo_url%

echo.
echo Renaming active branch to 'main'...
git branch -M main

echo.
echo Pushing codebase to GitHub...
echo (You may be prompted by Windows to sign in to your GitHub account)
echo.
git push -u origin main

if %errorlevel% neq 0 (
    echo.
    echo Error: Push failed. Please check your credentials and repository URL.
    pause
    exit /b
)

echo.
echo ===================================================
echo   Success! Code pushed to GitHub!
echo ===================================================
echo.
echo To enable GitHub Pages (Free Hosting):
echo 1. Open your repository on GitHub.
echo 2. Go to 'Settings' (gear icon) > 'Pages' (sidebar).
echo 3. Under 'Build and deployment' > 'Source', select 'Deploy from a branch'.
echo 4. Under 'Branch', select 'main' and '/(root)', then click 'Save'.
echo 5. Within 1-2 minutes, your website will be live at:
echo    https://Muhilinian2007.github.io/[your-repo-name]/
echo.
pause
