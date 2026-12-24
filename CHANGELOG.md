# CHANGELOG

Все значимые изменения этого проекта документированы в этом файле.

Формат основан на [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
и этот проект придерживается [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-24

### Added (Добавлено)
- ✨ **Справочник токаря** — полнофункциональное PWA-приложение
- 📱 Поддержка PWA (работает офлайн с Service Worker)
- 🌐 HTML5/CSS3/JavaScript без фреймворков (~100 KB)

#### Справочные таблицы
- 📊 **Метрические резьбы (ISO 68-1)** — 30 размеров (M1–M68)
  - Крупный и мелкий шаг
  - Диаметр сердцевины, средний диаметр
  - Рекомендуемые сверла

- 🇬🇧 **Британские резьбы** — 32 стандарта
  - BSW (Whitworth) — 16 размеров
  - BSF (Whitworth Fine) — 10 размеров
  - BSP (Pipe) — 6 размеров
  - Данные на основе BS 84, BS 919

- 🇺🇸 **Американские резьбы** — 40 стандартов
  - UNC (Coarse) — 20 размеров
  - UNF (Fine) — 20 размеров
  - Диапазон: #0-80 до 1"-12
  - Данные на основе ASME B1.1

- 🔺 **Конические резьбы и конусы**
  - NPT (National Pipe Tapered) — 6 стандартов
  - NPS (National Pipe Straight) — 2 стандарта
  - BSPT (British Pipe Tapered) — 5 стандартов
  - Morse Tapers (MT0–MT6) — 7 стандартов
  - Metric Tapers (1:20, 1:50) — 2 стандарта

#### Функциональность
- 🔍 **Поиск** по таблицам в реальном времени (кириллица + цифры)
- 🧮 **Калькулятор углов конусов**
  - Формула: α = arctan((D−d)/(2L))
  - Расчёт конусности: 1:K = 2L/(D−d)
  - Таблица стандартных конусностей

- 📲 **Мобильная оптимизация**
  - Safe Area для iPhone X/12/14/15
  - Адаптивный дизайн (390px–1200px+)
  - Минимальные размеры кнопок 44×44px
  - Тёмная тема для цеха (#1a1a1a)

- 🌙 **Доступность (WCAG)**
  - Высокий контраст
  - Поддержка `prefers-reduced-motion`
  - Поддержка `prefers-contrast: more`
  - Семантический HTML5

#### Технические особенности
- 📡 **Service Worker** с Cache-First стратегией
- 📦 **PWA манифест** с иконками и метаданными
- 🧪 **Unit-тесты калькулятора** (15+ тестов)
- 📊 **JSON-данные** для всех таблиц
- 🏗️ **Модульная архитектура** (app.js, db.js, ui.js, calculator.js)
- 📖 **Полная документация** (README, QUICKSTART, GITHUB_SETUP)

### Technical Details (Технические детали)
- **Файлы:** 19 файлов, 102 KB
- **HTML:** ~200 строк (5 вкладок)
- **CSS:** ~450 строк (адаптивный, переменные)
- **JS:** ~1000 строк (4 модуля)
- **Данные:** 4 JSON файла (126+ резьб)
- **Тесты:** 15+ unit-тестов
- **Браузеры:** iOS Safari 13+, Chrome 90+, Firefox 92+, Edge 90+

### Browser Support (Поддерживаемые браузеры)
| Платформа | Версия | ✅ |
|-----------|--------|-----|
| iOS Safari | 13.2+ | ✅ |
| iOS Chrome | 95+ | ✅ |
| Android Chrome | 90+ | ✅ |
| Desktop Chrome | 90+ | ✅ |
| Desktop Firefox | 92+ | ✅ |
| Edge | 90+ | ✅ |

### Installation (Установка)
#### Локально:
```bash
# Windows
run.bat

# Linux/Mac
bash run.sh

# Или вручную
python -m http.server 8000
# Откройте http://localhost:8000
```

#### На GitHub Pages:
1. Создайте репозиторий `turner-handbook`
2. `git push -u origin main`
3. Settings → Pages → Deploy from branch
4. Доступно по: https://USERNAME.github.io/turner-handbook/

#### На iPhone:
Safari → Поделиться → На экран Домой → Добавить

---

## Версионирование

Используется [Semantic Versioning](https://semver.org/) (MAJOR.MINOR.PATCH)
- **MAJOR** (1.0.0) — несовместимые изменения
- **MINOR** (1.1.0) — новая функциональность, совместима вниз
- **PATCH** (1.0.1) — исправления ошибок

## Лицензия

MIT License — используйте свободно

---

## Команда разработки

- **GitHub:** [@wastegate711](https://github.com/wastegate711)
- **Дата создания:** 24 декабря 2026
- **Репозиторий:** https://github.com/wastegate711/TurnerTools

## Благодарности

Благодарим авторов стандартов:
- **ISO** — International Organization for Standardization
- **GOST** — ГОСТ 8724-2002
- **ASME** — American Society of Mechanical Engineers
- **DIN** — Deutsches Institut für Normung
- **BS** — British Standards Institution
