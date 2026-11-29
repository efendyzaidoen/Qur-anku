const CACHE_NAME = 'quranku-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './quranku-icon.png',
  './quran-offline.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});
