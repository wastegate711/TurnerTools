@echo off
REM Скрипт для запуска локального сервера на Windows

echo 🚀 Справочник токаря — локальный сервер
echo ======================================
echo.

set PORT=8000
echo 🪟 Запуск на Windows...
echo Откройте браузер: http://localhost:%PORT%
echo.
echo Нажмите Ctrl+C для остановки сервера
echo.

cd /d "%~dp0"
python -m http.server %PORT%

if errorlevel 1 (
    echo.
    echo ❌ Ошибка: Python не найден или не установлен
    echo.
    echo Убедитесь, что Python установлен и доступен в PATH
    echo Скачать Python: https://www.python.org/downloads/
    pause
)
