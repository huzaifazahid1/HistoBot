@echo off
echo Starting HistoBot Development Environment...
echo.

echo Starting Flask Backend...
start cmd /k "cd server && python -m venv venv && venv\Scripts\activate && pip install -r requirements.txt && python app.py"

echo Starting Next.js Frontend...
start cmd /k "cd client && npm install && npm run dev"

echo.
echo HistoBot is starting up!
echo - Frontend: http://localhost:3000
echo - Backend: http://localhost:5000
echo.
echo Press any key to exit this window (the servers will continue running)
pause > nul 