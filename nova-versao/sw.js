/* Piauí Analytics X7 — service worker escopado SOMENTE nesta subpasta.
   Cache versionado dos arquivos próprios; APIs públicas nunca são
   cacheadas como se fossem dado ao vivo. */
const CACHE = 'piaui-x7-nova-versao-v2-matrix';
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/styles.css',
  './assets/data.js',
  './assets/lab.js',
  './assets/live.js',
  './assets/app.js',
  './assets/icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  /* APIs externas: sempre rede, nunca cache. */
  if (url.origin !== self.location.origin) return;
  /* Snapshot e dados vivos da mesma origem: rede primeiro. */
  if (url.pathname.endsWith('piaui-live.json')) {
    event.respondWith(fetch(req).catch(() => caches.match(req)));
    return;
  }
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE).then((c) => c.put(req, clone));
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
  );
});
