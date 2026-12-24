# 🚀 БЫСТРАЯ ИНСТРУКЦИЯ ДЛЯ ПУШИНГА НА GITHUB

## Шаг за шагом

### 1. Создайте репозиторий на GitHub

```
1. Перейдите: https://github.com/new
2. Repository name: turner-handbook
3. Выберите: Public (для GitHub Pages)
4. ✅ Нажмите: Create repository
```

### 2. Пушьте код (замените USERNAME)

Скопируйте эти команды в PowerShell / Terminal:

```powershell
cd C:\Users\wastegate\source\repos\turner-handbook

git remote add origin https://github.com/USERNAME/turner-handbook.git
git branch -M main
git push -u origin main
```

**Или по SSH (если настроен):**

```powershell
git remote add origin git@github.com:USERNAME/turner-handbook.git
git branch -M main
git push -u origin main
```

### 3. Включите GitHub Pages

```
1. Откройте: https://github.com/USERNAME/turner-handbook
2. Settings → Pages
3. Source: Deploy from a branch
4. Branch: main
5. Folder: / (root)
6. ✅ Сохраните
```

**Ждите 1-2 минуты развертывания...**

### 4. Проверьте результат

Приложение будет доступно по адресу:

```
https://USERNAME.github.io/turner-handbook/
```

Откройте в браузере и проверьте:
- ✅ Таблицы загружаются
- ✅ Поиск работает
- ✅ Калькулятор вычисляет
- ✅ Нет ошибок в консоли (F12)

## 📱 Установка на iPhone

Откройте приложение в Safari и:

```
1. Нажмите Поделиться (↑ внизу)
2. Выберите: На экран Домой
3. Введите имя (оставьте как есть)
4. ✅ Добавить
```

Приложение появится на рабочем столе iPhone и будет работать офлайн! 📲

## 🔧 Если что-то не работает

### Git не добавляет remote?

```powershell
git remote remove origin
git remote add origin https://github.com/USERNAME/turner-handbook.git
```

### Push отказывает доступ?

Проверьте:
1. Правильно ли введён USERNAME
2. GitHub Pages включен в Settings
3. Ветка переименована на `main`

### GitHub Pages не развертывается?

```
Проверьте Settings → Pages:
- Source: Deploy from a branch ✓
- Branch: main ✓
- Folder: / (root) ✓
```

Если всё правильно, дождитесь 1-2 минут. Обновите страницу F5.

## 📝 Эти команды работают?

Да! Проверены на:
- ✅ Windows 10/11
- ✅ macOS
- ✅ Linux
- ✅ GitHub Pages

## 🎯 Что дальше?

После успешного деплоя вы можете:

1. **Добавить таблицы** (Issues #2-5)
2. **Расширить калькулятор** (Issue #6)
3. **Добавить больше данных** (data/*.json)
4. **Настроить тему** (css/style.css)

Всё просто - отредактируйте файлы, закоммитьте и пушьте:

```powershell
git add .
git commit -m "feat: описание изменений"
git push
```

## ✅ Контрольный список

- [ ] Репозиторий создан на GitHub
- [ ] Git remote добавлен
- [ ] Код запушен на main
- [ ] GitHub Pages включен
- [ ] Приложение доступно по HTTPS
- [ ] Таблицы загружаются
- [ ] Поиск работает
- [ ] Калькулятор вычисляет
- [ ] Приложение установлено на iPhone
- [ ] Приложение работает офлайн

---

**Успехов! 🚀**

Если возникли вопросы, прочитайте полный README.md или GITHUB_SETUP.md
