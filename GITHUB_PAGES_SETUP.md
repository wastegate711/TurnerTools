# 📱 GitHub Pages Setup для TurnerTools

## ✅ Правильная URL

**Используйте эту URL:**
```
https://wastegate711.github.io/TurnerTools/
```

**НЕ ЭТА:**
```
https://wastegate711.github.io/turner-handbook/  ❌ 404
```

Репозиторий называется **TurnerTools**, поэтому GitHub Pages использует это имя в URL.

---

## 🔧 Как включить GitHub Pages

### Вариант 1: Автоматическое включение (быстро)

1. Перейдите в Settings репозитория:
   https://github.com/wastegate711/TurnerTools/settings

2. Слева в меню найдите **"Pages"** (или нажмите на "Environments")

3. Под заголовком "Build and deployment":
   - **Source:** выберите "Deploy from a branch"
   - **Branch:** выберите "main" и папку "/ (root)"

4. Нажмите **Save**

5. Подождите 1-2 минуты

6. Вверху появится сообщение:
   ```
   ✅ Your site is live at https://wastegate711.github.io/TurnerTools/
   ```

### Вариант 2: Через Actions (рекомендуется)

GitHub Pages можно также настроить через GitHub Actions для автоматического деплоя при каждом push:

1. Settings → Pages

2. Source: Deploy from a branch → выберите "main"

3. Или создайте `.github/workflows/deploy.yml` для автоматизации

---

## 📱 Как установить на iPhone

### Через Safari (PWA установка)

1. Откройте в Safari:
   ```
   https://wastegate711.github.io/TurnerTools/
   ```

2. Нажмите **"Поделиться"** (Share button, значок стрелки вверх)

3. Пролистайте вниз и выберите **"На экран Домой"** (Add to Home Screen)

4. Введите имя (например "Справочник токаря")

5. Нажмите **"Добавить"** (Add)

6. Приложение появится на главном экране

7. Теперь может работать **оффлайн** благодаря Service Worker!

### Технические детали

| Параметр | Значение |
|----------|----------|
| **Иконка** | 192px + 512px (в manifest.json) |
| **Тема** | Dark (тёмная) по умолчанию |
| **Display** | standalone (как полноценное приложение) |
| **Offline** | ✅ Работает (Service Worker) |
| **Safe Area** | ✅ Поддерживается (env(safe-area-inset-*)) |

---

## 🔗 Прямые ссылки

| URL | Описание |
|-----|----------|
| https://wastegate711.github.io/TurnerTools/ | 📱 Основная ссылка |
| https://github.com/wastegate711/TurnerTools | 👨‍💻 Репозиторий GitHub |
| https://github.com/wastegate711/TurnerTools/settings/pages | ⚙️ Настройки Pages |

---

## ✅ Контрольный список

- [ ] Перейти по правильной URL: https://wastegate711.github.io/TurnerTools/
- [ ] Увидеть приложение (или подождать 1-2 минуты, если 404)
- [ ] Нажать "Поделиться" в Safari
- [ ] Выбрать "На экран Домой"
- [ ] Приложение установлено на домашний экран
- [ ] Проверить работу оффлайн (отключить сеть)
- [ ] Все таблицы загружаются
- [ ] Калькулятор работает
- [ ] Поиск функционирует

---

## 🐛 Если всё ещё 404

### Проверьте статус Pages

1. Перейдите: https://github.com/wastegate711/TurnerTools/settings/pages

2. Если **Source = None**, включите:
   - Выберите "Deploy from a branch"
   - Выберите branch "main"
   - Выберите "/" (root folder)
   - Нажмите Save

3. Подождите 1-2 минуты (может быть медленнее в первый раз)

4. Проверьте снова

### Проверьте URL

Убедитесь что:
- ✅ Пользователь: **wastegate711**
- ✅ Репозиторий: **TurnerTools** (не turner-handbook)
- ✅ Правильная URL: `https://wastegate711.github.io/TurnerTools/`

### Проверьте index.html

Убедитесь что `index.html` находится в root (не в папке):

```
TurnerTools/
├─ index.html          ✅ Должен быть здесь!
├─ manifest.json
├─ service-worker.js
├─ css/
├─ js/
└─ data/
```

---

## 📌 Итого

**Правильная ссылка:**
```
https://wastegate711.github.io/TurnerTools/
```

**На iPhone:**
1. Откройте Safari
2. Перейдите по ссылке выше
3. Поделиться → На экран Домой
4. Приложение установлено! 🎉

---

**Дата:** 24 декабря 2026  
**Версия:** v1.0.0  
**Репозиторий:** https://github.com/wastegate711/TurnerTools
