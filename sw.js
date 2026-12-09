const CACHE_NAME = 'bitunggercep-v2'; // Ubah versi ini (misal v2, v3) setiap ada perubahan web

const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/bagan.png',
  '/icon-192x192.png',
  '/icon-512x512.png'
];

// 1. Install Service Worker & Simpan Cache
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// 2. Aktivasi Service Worker & Hapus Cache Lama (PENTING agar HP pakai tampilan baru)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// 3. Ambil data dari Cache atau Jaringan
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});