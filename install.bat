@echo off
echo ========================================
echo DEMP Backend Installation Script
echo ========================================
echo.

echo [1/4] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo Dependencies installed successfully!
echo.

echo [2/4] Checking .env file...
if exist .env (
    echo .env file found!
) else (
    echo Creating .env file from template...
    copy .env.example .env
    echo.
    echo IMPORTANT: Please update .env file with your credentials:
    echo - MongoDB URI
    echo - Email credentials
    echo - JWT secret
    echo.
)

echo [3/4] Checking MongoDB connection...
echo Please make sure MongoDB is running!
echo.

echo [4/4] Installation complete!
echo.
echo ========================================
echo Next Steps:
echo ========================================
echo 1. Update .env file with your credentials
echo 2. Start MongoDB: mongod
echo 3. Seed database: npm run seed
echo 4. Start server: npm run dev
echo.
echo Documentation:
echo - Quick Start: QUICK_START.md
echo - Setup Guide: SETUP_GUIDE.md
echo - API Docs: API_DOCUMENTATION.md
echo ========================================
echo.
pause
