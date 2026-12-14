/* ==========================================================================
   人生智慧行動卡 — 離線優先 Service Worker (Offline-First PWA)
   Scope: /apps/wisdom-card/
   ========================================================================== */

const APP_CACHE = 'wisdom-card-shell-v2';
const FONT_CACHE = 'wisdom-card-fonts-v1';

const PRECACHE_URLS = [
  './',
  './index.html',
  './styles.css',
  './cards.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

// 1. 安裝階段：完整預快取本地 App Shell 與 100 張牌庫資產
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(APP_CACHE).then((cache) => cache.addAll(PRECACHE_URLS))
  );
});

// 2. 啟用階段：清理舊版快取並立即接管
self.addEventListener('activate', (event) => {
  const validCaches = new Set([APP_CACHE, FONT_CACHE]);
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.map((key) => (validCaches.has(key) ? null : caches.delete(key)))
      ))
      .then(() => self.clients.claim())
  );
});

// 接收頁面指令，立即啟用新版 Service Worker
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// 3. 攔截請求：離線優先快取策略
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const scopeUrl = new URL(self.registration.scope);

  // A. Google Fonts：Cache-First + 背景儲存至獨立字體快取
  if (url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com') {
    event.respondWith(
      caches.open(FONT_CACHE).then((cache) =>
        cache.match(request).then((cached) => {
          if (cached) return cached;
          return fetch(request)
            .then((response) => {
              if (response && (response.ok || response.type === 'opaque')) {
                cache.put(request, response.clone());
              }
              return response;
            })
            .catch(() => new Response('', { status: 503, statusText: 'Offline' }));
        })
      )
    );
    return;
  }

  // 只處理本 App scope 內的同源請求，避免干擾主站與其他分頁
  if (url.origin !== scopeUrl.origin || !url.pathname.startsWith(scopeUrl.pathname)) {
    return;
  }

  // B. 頁面導覽請求（支援 ./、./index.html、./index.html?mode=daily）
  if (request.mode === 'navigate') {
    event.respondWith(
      caches.open(APP_CACHE).then((cache) =>
        cache.match('./index.html').then((cached) => {
          if (cached) return cached;
          return fetch(request)
            .then((response) => {
              if (response && response.ok) {
                cache.put('./index.html', response.clone());
              }
              return response;
            })
            .catch(() => cache.match('./index.html'));
        })
      )
    );
    return;
  }

  // C. 本地靜態資產（CSS / cards.js / Manifest / Icons）：Cache-First
  event.respondWith(
    caches.open(APP_CACHE).then((cache) =>
      cache.match(request, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(request)
          .then((response) => {
            if (response && response.ok) {
              cache.put(request, response.clone());
            }
            return response;
          })
          .catch(() => new Response('', { status: 503, statusText: 'Offline' }));
      })
    )
  );
});
