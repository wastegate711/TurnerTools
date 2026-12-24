/* ====================================
   SERVICE WORKER - ОФЛАЙН КЭШИРОВАНИЕ
   ==================================== */

const CACHE_VERSION = 'turner-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/css/style.css',
  '/js/db.js',
  '/js/calculator.js',
  '/js/ui.js',
  '/js/app.js',
  '/manifest.json'
];

// Установка Service Worker и кэширование ресурсов
self.addEventListener('install', (event) => {
  console.log('[SW] Установка Service Worker...');
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => {
      console.log('[SW] Кэширование ресурсов...');
      return cache.addAll(ASSETS_TO_CACHE);
    }).catch((error) => {
      console.error('[SW] Ошибка кэширования:', error);
    })
  );
  self.skipWaiting();
});

// Активация Service Worker и очистка старых кэшей
self.addEventListener('activate', (event) => {
  console.log('[SW] Активация Service Worker...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_VERSION) {
            console.log('[SW] Удаление старого кэша:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Перехват запросов и стратегия Cache First
self.addEventListener('fetch', (event) => {
  // Пропускаем запросы не-GET
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Если ресурс в кэше, возвращаем его
        if (response) {
          return response;
        }

        // Иначе пытаемся получить из сети
        return fetch(event.request).then((response) => {
          // Проверяем, валидный ли ответ
          if (!response || response.status !== 200 || response.type === 'error') {
            return response;
          }

          // Клонируем ответ для кэширования
          const responseToCache = response.clone();
          caches.open(CACHE_VERSION).then((cache) => {
            cache.put(event.request, responseToCache);
          });

          return response;
        });
      })
      .catch(() => {
        // Если нет сети и кэша, возвращаем оффлайн-страницу
        console.log('[SW] Режим офлайн для:', event.request.url);
        return new Response(
          '<h1>Режим офлайн</h1><p>Данные недоступны. Используйте уже загруженные данные.</p>',
          { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
        );
      })
  );
});

// Прослушивание сообщений от приложения (для очистки кэша по требованию)
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  if (event.data && event.data.type === 'CLEAR_CACHE') {
    caches.delete(CACHE_VERSION).then(() => {
      console.log('[SW] Кэш очищен');
    });
  }
});
