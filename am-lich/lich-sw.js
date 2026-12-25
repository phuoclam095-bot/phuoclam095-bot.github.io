/* Âm Dương Lịch – Service Worker (lưu tài nguyên để chạy ngoại tuyến) */

const CACHE_NAME = 'am-duong-lich-v8';

const ASSETS = [
  './lich.html',
  './css/lich.css?v=5',
  './js/lunar.js?v=5',
  './js/lich.js?v=5',
  './lich.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-64.png'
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
        // Chỉ xóa bộ đệm cũ của riêng ứng dụng này, không đụng tới cache khác cùng tên miền
        keys
          .filter((key) => key.indexOf('am-duong-lich-') === 0 && key !== CACHE_NAME)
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

  // Không chặn / lưu đệm API CRM (lịch làm việc luôn lấy dữ liệu mới từ máy chủ)
  if (url.pathname.startsWith('/api/')) return;

  // Trang điều hướng: ưu tiên mạng để nhận bản mới, ngoại tuyến thì dùng bộ nhớ đệm
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('./lich.html')))
    );
    return;
  }

  // Tài nguyên tĩnh: lấy từ bộ nhớ đệm trước, chưa có thì tải rồi lưu lại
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
