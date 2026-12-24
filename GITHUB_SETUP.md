# Инструкции для пушинга на GitHub

## Шаг 1: Создайте репозиторий на GitHub

1. Перейдите на https://github.com/new
2. Введите имя репозитория: `turner-handbook`
3. Выберите "Public" (для GitHub Pages)
4. **НЕ** инициализируйте README, .gitignore или License (у нас они уже есть)
5. Нажмите "Create repository"

## Шаг 2: Добавьте remote и пушьте код

Скопируйте эти команды в PowerShell (замените `USERNAME` на ваш GitHub username):

```powershell
cd C:\Users\wastegate\source\repos\turner-handbook

# Добавьте remote репозиторий
git remote add origin https://github.com/USERNAME/turner-handbook.git

# Переименуйте ветку (если нужно, GitHub по умолчанию использует main)
git branch -M main

# Пушьте код
git push -u origin main
```

## Шаг 3: Включите GitHub Pages

1. Перейдите в Settings репозитория (вкладка Settings)
2. В левом меню найдите "Pages"
3. Выберите:
   - **Source**: Deploy from a branch
   - **Branch**: main
   - **Folder**: / (root)
4. Сохраните

Через 1-2 минуты приложение будет доступно по адресу:
```
https://USERNAME.github.io/turner-handbook/
```

## Шаг 4: Проверьте GitHub Actions (опционально)

GitHub автоматически скопирует файлы. Если вы видите зелёную галку ✅ рядом с коммитом — всё хорошо.

---

## Альтернатива: Если у вас уже есть SSH ключи

Вместо HTTPS можно использовать SSH:

```powershell
git remote add origin git@github.com:USERNAME/turner-handbook.git
git push -u origin main
```

Если у вас ещё нет SSH ключей, сгенерируйте их:

```powershell
ssh-keygen -t ed25519 -C "your_email@example.com"
# Добавьте публичный ключ в GitHub Settings → SSH and GPG keys
```

---

## Проверка после деплоя

1. Откройте в браузере: `https://USERNAME.github.io/turner-handbook/`
2. Проверьте, что:
   - ✅ Страница загружается
   - ✅ Таблицы видны
   - ✅ Поиск работает
   - ✅ Калькулятор работает
   - ✅ Нет ошибок в консоли (F12 → Console)

## Установка на iPhone через GitHub Pages

1. Откройте Safari на iPhone
2. Перейдите на: `https://USERNAME.github.io/turner-handbook/`
3. Нажмите Поделиться (↑ внизу) → На экран Домой
4. Нажмите Добавить
5. Приложение появится на рабочем столе!

---

**Вопросы?** Проверьте консоль браузера (F12) на наличие ошибок.
