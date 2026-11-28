@echo off
echo ==========================================
echo  Git Repository Setup - My Project
echo ==========================================
echo.

REM Check if git is installed
where git >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Git not found in PATH.
    echo Please install Git from https://git-scm.com/download/win
    echo Then restart PowerShell/CMD and run this script again.
    pause
    exit /b 1
)

REM Initialize git repo
echo [1/6] Initializing Git repository...
git init

REM Add all files
echo [2/6] Adding all files...
git add .

REM Commit all changes
echo [3/6] Creating initial commit...
git commit -m "feat: T01 project structure + T02 config + T05 error module"

REM Show status
echo [4/6] Git status...
git status

REM Create branches for each task
echo [5/6] Creating feature branches...
git branch feature/t01-project-structure
git branch feature/t02-config-environment
git branch feature/t05-error-module

REM Show all branches
echo [6/6] Listing all branches...
git branch -v

echo.
echo ==========================================
echo  Setup Complete!
echo ==========================================
echo.
echo Branches created:
echo   - feature/t01-project-structure  (for T01 PR)
echo   - feature/t02-config-environment  (for T02 PR)
echo   - feature/t05-error-module      (for T05 PR)
echo.
echo NEXT STEPS:
echo   1. Push branches to your remote repo (GitHub/GitLab/etc.)
echo   2. Create PR from each branch to main/master
echo   3. Send PR number/branch/link to Atlas for Sentinel review
echo.
pause