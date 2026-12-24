/* ====================================
   ГЛАВНЫЙ МОДУЛЬ ПРИЛОЖЕНИЯ
   ==================================== */

/**
 * Главный класс приложения
 * Инициализирует все компоненты и регистрирует Service Worker
 */
class TurnerHandbook {
  constructor() {
    this.initialized = false;
  }

  /**
   * Инициализация приложения
   */
  async init() {
    try {
      console.log('[App] Инициализация приложения...');

      // 1. Инициализируем БД
      await db.initialize();

      // 2. Инициализируем UI
      ui.initialize();
      ui.renderAllTables();

      // 3. Регистрируем Service Worker для офлайн-работы
      await this.registerServiceWorker();

      // 4. Проверяем URL параметры для прямого перехода на вкладку
      this.checkUrlParams();

      this.initialized = true;
      console.log('[App] Приложение готово!');

      // Скрываем splash screen, если он есть
      this.hideSplashScreen();
    } catch (error) {
      console.error('[App] Ошибка инициализации:', error);
    }
  }

  /**
   * Регистрация Service Worker
   */
  async registerServiceWorker() {
    if (!navigator.serviceWorker) {
      console.warn('[App] Service Worker не поддерживается');
      return;
    }

    try {
      const registration = await navigator.serviceWorker.register('service-worker.js', {
        scope: './'
      });
      console.log('[App] Service Worker зарегистрирован:', registration);

      // Слушаем обновления
      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            console.log('[App] Доступно обновление приложения');
            this.showUpdateNotification();
          }
        });
      });
    } catch (error) {
      console.error('[App] Ошибка регистрации Service Worker:', error);
    }
  }

  /**
   * Проверка URL параметров
   */
  checkUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab');

    if (tab && this.isValidTab(tab)) {
      ui.switchTab(tab);
    }
  }

  /**
   * Валидация имени вкладки
   */
  isValidTab(tab) {
    const validTabs = ['metric', 'british', 'american', 'tapered', 'calculator'];
    return validTabs.includes(tab);
  }

  /**
   * Скрытие заставки (splash screen)
   */
  hideSplashScreen() {
    // Если есть splash screen, скрываем его
    const splash = document.getElementById('splashScreen');
    if (splash) {
      splash.style.display = 'none';
    }
  }

  /**
   * Уведомление об обновлении
   */
  showUpdateNotification() {
    const updateBanner = document.createElement('div');
    updateBanner.style.cssText = `
      position: fixed;
      bottom: 80px;
      left: 0;
      right: 0;
      background: #4ade80;
      color: #1a1a1a;
      padding: 1rem;
      text-align: center;
      font-weight: bold;
      z-index: 999;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    `;
    updateBanner.innerHTML = `
      <span>✨ Доступно обновление приложения</span>
      <button onclick="location.reload()" style="
        background: #1a1a1a;
        color: #4ade80;
        border: none;
        padding: 0.5rem 1rem;
        border-radius: 4px;
        cursor: pointer;
        font-weight: bold;
      ">Обновить</button>
    `;
    document.body.appendChild(updateBanner);
  }

  /**
   * Экспорт данных в JSON (для отладки)
   */
  exportData() {
    const dataStr = JSON.stringify(db.data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'turner-handbook-data.json';
    link.click();
    URL.revokeObjectURL(url);
  }
}

// Инициализируем приложение при загрузке DOM
document.addEventListener('DOMContentLoaded', async () => {
  const app = new TurnerHandbook();
  await app.init();
});

// Обработка видимости страницы
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    console.log('[App] Приложение вернулось в фокус');
  }
});

// Обработка ошибок
window.addEventListener('error', (event) => {
  console.error('[App] Необработанная ошибка:', event.error);
});

// Обработка необработанных обещаний
window.addEventListener('unhandledrejection', (event) => {
  console.error('[App] Необработанное обещание:', event.reason);
});
