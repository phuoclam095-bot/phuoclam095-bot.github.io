/* Trợ lý Nhắc việc – Service Worker (PWA offline + OneSignal Web Push) */

// OneSignal Web Push SDK (tự host trong ./vendor/onesignal)
importScripts('./vendor/onesignal/OneSignalSDK.sw.js');

const CACHE_NAME = 'tb-app-v3';

const ASSETS = [
  './index.html',
  './css/tb.css?v=3',
  './js/tb-parser.js?v=3',
  './js/tb.js?v=3',
  './vendor/onesignal/OneSignalSDK.page.es6.js?v=160902',
  './tb.webmanifest',
  './icons/icon-192.png?v=3',
  './icons/icon-512.png?v=3',
  './icons/icon-maskable-192.png?v=3',
  './icons/icon-maskable-512.png?v=3',
  './icons/apple-touch-icon.png?v=3',
  './icons/favicon-64.png?v=3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.indexOf('tb-app-') === 0 && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Không chặn / lưu đệm API (đồng bộ n8n luôn đi mạng thật)
  if (url.pathname.startsWith('/api/')) return;

  // Trang điều hướng: ưu tiên mạng để nhận bản mới, ngoại tuyến thì dùng cache
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  // Tài nguyên tĩnh: cache trước, chưa có thì tải rồi lưu
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
