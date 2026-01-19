@echo off
echo ========================================
echo   Starting Resume Analyzer Backend
echo ========================================
echo.
cd backend
echo Starting FastAPI server on port 8000...
echo.
uvicorn main:app --reload --port 8000
