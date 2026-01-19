@echo off
echo ========================================
echo   Starting Resume Analyzer
echo ========================================
echo.
echo Starting Backend Server...
start "Backend Server" cmd /k "cd backend && python -m uvicorn main:app --reload --port 8000"
timeout /t 3 /nobreak >nul
echo.
echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd frontend && npm run dev"
echo.
echo ========================================
echo   Both servers are starting!
echo ========================================
echo.
echo Backend will be at: http://localhost:8000
echo Frontend will be at: http://localhost:3000
echo.
echo Wait 10 seconds, then open: http://localhost:3000
echo.
echo Press any key to open the browser automatically...
pause >nul
start http://localhost:3000
