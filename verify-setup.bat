@echo off
REM Installation Verification Script for To-Do Application (Windows)

echo.
echo ╔════════════════════════════════════════════════╗
echo ║  To-Do Application - Setup Verification      ║
echo ╚════════════════════════════════════════════════╝
echo.

REM Check Node.js
echo ✓ Checking Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo   ✗ Node.js NOT installed
    echo   Download from: https://nodejs.org/
    exit /b 1
) else (
    for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
    echo   ✓ Node.js installed: %NODE_VERSION%
)

REM Check npm
echo ✓ Checking npm...
npm --version >nul 2>&1
if errorlevel 1 (
    echo   ✗ npm NOT installed
    exit /b 1
) else (
    for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
    echo   ✓ npm installed: %NPM_VERSION%
)

echo.
echo ╔════════════════════════════════════════════════╗
echo ║          Backend Setup Instructions           ║
echo ╚════════════════════════════════════════════════╝
echo.
echo 1. Navigate to backend:
echo    cd backend
echo.
echo 2. Install dependencies:
echo    npm install
echo.
echo 3. Review .env file and update MongoDB URI
echo.
echo 4. Start backend server:
echo    npm start
echo.
echo Backend will run on: http://localhost:5000
echo.

echo ╔════════════════════════════════════════════════╗
echo ║          Frontend Setup Instructions          ║
echo ╚════════════════════════════════════════════════╝
echo.
echo 1. Navigate to frontend (in new terminal):
echo    cd frontend
echo.
echo 2. Install dependencies:
echo    npm install
echo.
echo 3. Review .env file (should be already configured)
echo.
echo 4. Start frontend server:
echo    npm start
echo.
echo Frontend will run on: http://localhost:3000
echo.

echo ╔════════════════════════════════════════════════╗
echo ║            Verification Complete              ║
echo ╚════════════════════════════════════════════════╝
echo.
echo ✓ All prerequisites are installed!
echo ✓ Ready to install dependencies and run servers!
echo.
echo Next steps:
echo 1. Open backend\.env and configure MongoDB URI
echo 2. Run: cd backend ^&^& npm install ^&^& npm start
echo 3. In new terminal: cd frontend ^&^& npm install ^&^& npm start
echo.
