@echo off
echo Starting AgriSmart Backend API...
start cmd /k "py app.py"

echo Starting AgriSmart Frontend UI...
start cmd /k "npm run dev"

echo Both servers are booting up! You can close this window.
