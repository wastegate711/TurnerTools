#!/usr/bin/env bash
# Скрипт для быстрого запуска локального сервера

echo "🚀 Справочник токаря — локальный сервер"
echo "========================================"
echo ""

# Определяем ОС
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    PORT=8000
    echo "🍎 Запуск на macOS..."
    echo "Откройте браузер: http://localhost:$PORT"
    python3 -m http.server $PORT
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    # Linux
    PORT=8000
    echo "🐧 Запуск на Linux..."
    echo "Откройте браузер: http://localhost:$PORT"
    python3 -m http.server $PORT
elif [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" ]]; then
    # Windows (Git Bash)
    PORT=8000
    echo "🪟 Запуск на Windows..."
    echo "Откройте браузер: http://localhost:$PORT"
    python -m http.server $PORT
else
    echo "❌ Неизвестная ОС: $OSTYPE"
    exit 1
fi
