/* ====================================
   SERVICE WORKER - ОФЛАЙН КЭШИРОВАНИЕ
   ==================================== */

const CACHE_VERSION = 'turner-v3';

// Используем URL относительно scope Service Worker.
// Это важно для GitHub Pages, где проект размещается в /TurnerTools/, а не в корне домена.
const ASSETS_TO_CACHE = [
  './',
  'index.html',
  'css/style.css',
  'js/db.js',
  'js/calculator.js',
  'js/ui.js',
  'js/app.js',
  'data/metric.json',
  'data/british.json',
  'data/american.json',
  'data/tapered.json',
  'manifest.json'
].map((path) => new URL(path, self.registration.scope).href);

// Установка Service Worker и кэширование ресурсов
self.addEventListener('install', (event) => {
  console.log('[SW] Установка Service Worker...');
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => {
      console.log('[SW] Кэширование ресурсов...');
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Активация Service Worker и очистка старых кэшей
self.addEventListener('activate', (event) => {
  console.log('[SW] Активация Service Worker...');
  event.waitUntil(
    caches.keys().then((cacheNames) => Promise.all(
      cacheNames
        .filter((cacheName) => cacheName.startsWith('turner-') && cacheName !== CACHE_VERSION)
        .map((cacheName) => caches.delete(cacheName))
    ))
  );
  self.clients.claim();
});

// Перехват GET-запросов и стратегия Cache First
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') {
    return;
  }

  const requestUrl = new URL(event.request.url);
  const appScope = new URL(self.registration.scope);

  // Не перехватываем запросы за пределы приложения.
  if (requestUrl.origin !== appScope.origin || !requestUrl.href.startsWith(appScope.href)) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(event.request).then((response) => {
        if (!response || response.status !== 200 || response.type === 'error') {
          return response;
        }

        const responseToCache = response.clone();
        caches.open(CACHE_VERSION).then((cache) => {
          cache.put(event.request, responseToCache);
        });

        return response;
      });
    }).catch(() => {
      console.log('[SW] Режим офлайн для:', event.request.url);
      return new Response(
        '<h1>Режим офлайн</h1><p>Данные недоступны. Используйте уже загруженные данные.</p>',
        { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
      );
    })
  );
});

// Прослушивание сообщений от приложения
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
