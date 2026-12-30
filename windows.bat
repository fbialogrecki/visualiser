@echo off
chcp 65001 >nul
cd /d "%~dp0"
set "PATH=%USERPROFILE%\.bun\bin;%PATH%"
rem winget puts Bun in its own folder, and windows opened before the install do not have it in PATH yet
for %%R in ("%LOCALAPPDATA%\Microsoft\WinGet" "%ProgramFiles%\WinGet") do for /d %%D in ("%%~R\Packages\Oven-sh.Bun*") do for /d %%E in ("%%~D\bun-windows-*") do if exist "%%~E\bun.exe" set "PATH=%%~E;%PATH%"
if "%~1"=="server" goto server

where bun >nul 2>nul
if errorlevel 1 (
  echo Brakuje programu Bun. Instrukcja jest w pliku IMPREZA.md, w części Windows.
  pause
  exit /b 1
)

start "Visualiser - serwer" /min cmd /c ""%~f0" server"
timeout /t 3 /nobreak >nul

set "FLAGS=--user-data-dir="%LOCALAPPDATA%\visualiser-browser" --no-first-run --hide-crash-restore-bubble --disable-domain-blocking-for-3d-apis --disable-gpu-process-crash-limit"
set "CHROME="
for %%P in ("%ProgramFiles%" "%ProgramFiles(x86)%" "%LOCALAPPDATA%") do if exist "%%~P\Google\Chrome\Application\chrome.exe" set "CHROME=%%~P\Google\Chrome\Application\chrome.exe"
if defined CHROME (
  start "" "%CHROME%" --kiosk %FLAGS% http://127.0.0.1:4600
) else (
  rem Edge forgets its settings in kiosk mode, so it gets a plain fullscreen window instead
  start "" msedge --start-fullscreen %FLAGS% --app=http://127.0.0.1:4600
)
exit /b

:server
bun serve.ts
timeout /t 1 /nobreak >nul
goto server
