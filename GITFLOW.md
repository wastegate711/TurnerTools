# 🏗️ Руководство по GitFlow для проекта TurnerTools

## Что такое GitFlow?

**GitFlow** — это модель ветвления для Git, которая поддерживает параллельную разработку и управление релизами.

```
main (production)      ← Только стабильные релизы
  ↑
  └─ v1.0.0 (tag)

develop (integration)  ← Интеграция фич
  ↑
  └─ feature/* (фичи)
  └─ bugfix/* (ошибки)

release-X.Y.Z         ← Подготовка релиза
hotfix/*              ← Срочные исправления production
```

## Ветки проекта

### 1. **main** (Production)
- ✅ Только стабильные, протестированные версии
- 🔒Только мержи из `release-*` и `hotfix/*`
- 📌 Каждый мерж → новый `git tag vX.Y.Z`
- 👁️ Защищена от direct push (используйте PR)

### 2. **develop** (Integration)
- 🚀 Следующая версия в разработке
- ✅ Мержи из `feature/*` и `bugfix/*`
- 🔄 После release мержим обратно из `main`
- 📌 Это главная ветка для разработки

### 3. **feature/\*** (Фичи)
```bash
# Создать фичу для Issue #6
git checkout -b feature/6-cone-calculator develop

# Работаем, коммитим
git add .
git commit -m "feat(#6): добавлен калькулятор углов"

# Пушим фичу
git push -u origin feature/6-cone-calculator
```

📋 **Имена:** `feature/N-краткое-название`
- ✅ feature/6-cone-calculator
- ✅ feature/7-standard-tapers
- ❌ feature/feature1
- ❌ feature/new

**Мерж в develop:**
1. Создайте PR на GitHub
2. Code review
3. Мержим с `--no-ff` (сохраняет историю)

### 4. **bugfix/\*** (Исправления)
```bash
# Создать исправление
git checkout -b bugfix/calculator-precision develop
git commit -m "fix(#8): исправлена точность расчётов"
git push -u origin bugfix/calculator-precision
```

📋 **Имена:** `bugfix/краткое-название`

### 5. **release-X.Y.Z** (Подготовка релиза)
```bash
# Создать release из develop
git checkout -b release-1.1.0 develop

# Обновляем версию и CHANGELOG
# (редактируем файлы с версией)

# Коммитим
git commit -m "chore(release): подготовка v1.1.0"

# Пушим release ветку
git push -u origin release-1.1.0

# Создаём tag
git tag -a v1.1.0 -m "Release v1.1.0 - описание"
git push origin v1.1.0

# Мержим в main
git checkout main
git merge --no-ff release-1.1.0

# Мержим обратно в develop
git checkout develop
git merge --no-ff release-1.1.0
```

### 6. **hotfix/\*** (Срочные исправления)
```bash
# ТОЛЬКО из main для production bugs
git checkout -b hotfix/security-patch main

# Коммитим
git commit -m "fix: критическое исправление безопасности"

# Пушим hotfix
git push -u origin hotfix/security-patch

# Создаём новый tag (patch version)
git tag -a v1.0.1 -m "Hotfix v1.0.1"
git push origin v1.0.1

# Мержим в main и develop
git checkout main && git merge --no-ff hotfix/security-patch
git checkout develop && git merge --no-ff hotfix/security-patch
git push origin main develop
```

## Соглашение о коммитах

Используем **Conventional Commits** для читаемой истории:

```
<type>(<scope>): <subject>
<blank line>
<body>
<blank line>
<footer>
```

### Типы коммитов:
- **feat:** новая фичи
- **fix:** исправление ошибки
- **docs:** документация
- **style:** форматирование кода
- **refactor:** рефакторинг
- **test:** тесты
- **chore:** служебные задачи (build, release)
- **perf:** оптимизация производительности

### Примеры:
```bash
# Новая фича
git commit -m "feat(#6): добавлен калькулятор углов конусов

- Формула α = arctan((D-d)/(2L))
- Валидация входных данных
- Рекомендуемые конусности"

# Исправление
git commit -m "fix(#8): исправлена точность расчётов

Проблема: округление вызывало погрешность
Решение: используем toFixed(3)
Тест: calculator.test.html#line45"

# Документация
git commit -m "docs: обновлён README с примерами"

# Релиз
git commit -m "chore(release): подготовка v1.1.0 - добавлены новые резьбы"
```

## Пример разработки новой фичи

### Шаг 1: Создайте feature ветку
```bash
git checkout develop
git pull origin develop
git checkout -b feature/9-dark-theme develop
```

### Шаг 2: Разработка
```bash
# Редактируем файлы
nano css/style.css

# Коммитим
git add css/style.css
git commit -m "feat(#9): добавлена тёмная тема с переменными CSS

- Новые переменные --color-*
- Поддержка prefers-color-scheme
- Safe area для iPhone Notch"

# Еще коммиты по необходимости
git add js/app.js
git commit -m "feat(#9): добавлена переключалка темы в UI"
```

### Шаг 3: Пушим и создаём PR
```bash
git push -u origin feature/9-dark-theme

# На GitHub: создайте PR из feature/9-dark-theme в develop
# Описание PR:
# - Что сделано
# - Как тестировать
# - Скриншоты (если UI)
```

### Шаг 4: Code Review
- Оставьте комментарии в PR
- Выпросите изменения если нужны
- Одобрите изменения ✅

### Шаг 5: Мерж в develop
```bash
# GitHub: Нажмите "Squash and merge" или "Create a merge commit"
# Используйте --no-ff для сохранения истории

# Или локально:
git checkout develop
git pull origin develop
git merge --no-ff feature/9-dark-theme
git push origin develop

# Удалите feature ветку
git branch -d feature/9-dark-theme
git push origin --delete feature/9-dark-theme
```

## Статус проекта (v1.0.0)

```
📊 BRANCHES:

main
  └─ c7d67aa (Merge release-1.0.0)
  └─ Tag: v1.0.0 ✅

develop
  └─ a716f27 (Merge release-1.0.0)
  └─ 3d514b6 (Merge feature/2-metric-threads-data)

feature/2-metric-threads-data (archived)
  └─ 4 commits (метрические, британские, американские, конические)

release-1.0.0
  └─ 2c2f3dc (CHANGELOG.md)
```

## Как работать дальше

### Вариант A: Новая фича (для v1.1.0)
```bash
git checkout -b feature/10-british-threads-ui develop
# Разработка → Коммиты → Push → PR → Мерж
```

### Вариант B: Исправление в develop
```bash
git checkout -b bugfix/fix-search-russian develop
# Разработка → Коммиты → Push → PR → Мерж
```

### Вариант C: Срочный патч в production
```bash
git checkout -b hotfix/security-fix main
# Коммиты → Tag v1.0.1 → Мерж в main и develop
```

## Команды для быстрого старта

```bash
# Создать feature
git checkout -b feature/NAME develop

# Создать bugfix
git checkout -b bugfix/NAME develop

# Создать release
git checkout -b release-VERSION develop

# Создать hotfix
git checkout -b hotfix/NAME main

# Пушить feature
git push -u origin feature/NAME

# Вернуться на develop
git checkout develop
git pull origin develop

# Мержить локально (с историей)
git merge --no-ff feature/NAME

# Удалить локальную ветку
git branch -d feature/NAME

# Удалить remote ветку
git push origin --delete feature/NAME

# Создать tag
git tag -a vX.Y.Z -m "Description"
git push origin vX.Y.Z

# Просмотреть все ветки
git branch -a

# Просмотреть все теги
git tag -l
```

## Лучшие практики

✅ **ДЕЛАЙТЕ:**
- Создавайте feature ветки из `develop`
- Пушьте регулярно (не копите большие коммиты)
- Пишите понятные сообщения коммитов
- Используйте `--no-ff` при мерже
- Создавайте PR для code review
- Удаляйте ветки после мержа
- Мержьте release обратно в develop

❌ **НЕ ДЕЛАЙТЕ:**
- Прямое редактирование в `main`
- Забывать про `--no-ff` при мерже
- Коммитить в чужие ветки
- Пушить незаконченную работу в develop
- Удалять ветки `main` и `develop`
- Забывать мержить `release/*` обратно в `develop`

## Дополнительные ресурсы

- [GitFlow Cheatsheet](https://github.com/danielkummer/git-flow-cheatsheet)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [GitHub Flow vs GitFlow](https://www.geeksforgeeks.org/github-flow-vs-git-flow/)

---

**Репозиторий:** https://github.com/wastegate711/TurnerTools  
**Версия:** v1.0.0 (Release)  
**Дата:** 24 декабря 2026
