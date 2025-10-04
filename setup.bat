@echo off
REM Idea Pulse AI Agent Setup Script for Windows

echo 💡 Setting up Idea Pulse AI Agent...

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python is not installed. Please install Python 3.8+ first.
    pause
    exit /b 1
)

REM Check if pip is installed
pip --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ pip is not installed. Please install pip first.
    pause
    exit /b 1
)

echo ✅ Python and pip are installed

REM Navigate to backend directory
cd backend

REM Install Python dependencies
echo 📦 Installing Python dependencies...
pip install -r requirements.txt

REM Create .env file if it doesn't exist
if not exist .env (
    echo 🔧 Creating .env file...
    copy env_example.txt .env
    echo ⚠️  Please edit backend\.env and add your OpenAI API key!
    echo    Get your API key from: https://platform.openai.com/api-keys
) else (
    echo ✅ .env file already exists
)

echo.
echo 🎉 Setup complete!
echo.
echo Next steps:
echo 1. Edit backend\.env and add your OpenAI API key
echo 2. Start the backend: cd backend ^&^& python app.py
echo 3. Open frontend\index.html in your browser
echo.
echo Happy learning! 🚀
pause
