const CACHE_NAME = 'carnes-mm-v4-logo-oficial';
const CORE_ASSETS = [
  './',
  './index.html',
  './productos.html',
  './admin.html',
  './styles.css',
  './script.js',
  './assets/logo-carnes-mm.png',
  './assets/tienda/tienda-24.webp',
  './assets/products/res-premium.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
});
