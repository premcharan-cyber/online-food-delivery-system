@echo off
cd /d "%~dp0"
echo Starting FoodExpress setup...
where py >nul 2>nul
if %errorlevel%==0 (set PYTHON=py) else (set PYTHON=python)
if not exist .venv\Scripts\python.exe (
  %PYTHON% -m venv .venv
  if errorlevel 1 goto failed
)
.venv\Scripts\python.exe -m pip install --upgrade pip
if errorlevel 1 goto failed
.venv\Scripts\python.exe -m pip install -r requirements.txt
if errorlevel 1 goto failed
echo.
echo FoodExpress is starting. Keep this window open.
echo Open http://127.0.0.1:5000 in your browser.
.venv\Scripts\python.exe app.py
if errorlevel 1 goto failed
goto end
:failed
echo.
echo Setup failed. Check the error above and make sure Python is installed.
pause
:end
