// Network first, so everyone gets the latest version as soon as they are online; the cache is the offline fallback.
const CACHE = 'seder-limud-v24';
const SHELL = ['./', './index.html', './app.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './qr.png', './noa-shalev.woff2', './yechiel.webp', './sun-glass.webp', './fonts/bellefair-hebrew-400-normal.woff2', './fonts/bellefair-latin-ext-400-normal.woff2', './fonts/bellefair-latin-400-normal.woff2', './fonts/assistant-hebrew-400-normal.woff2', './fonts/assistant-latin-ext-400-normal.woff2', './fonts/assistant-latin-400-normal.woff2', './fonts/assistant-hebrew-600-normal.woff2', './fonts/assistant-latin-ext-600-normal.woff2', './fonts/assistant-latin-600-normal.woff2', './fonts/assistant-hebrew-700-normal.woff2', './fonts/assistant-latin-ext-700-normal.woff2', './fonts/assistant-latin-700-normal.woff2'];
self.addEventListener('install', (e) => {
  // cache file by file, so one missing file can't stop the app from installing
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const same = new URL(req.url).origin === location.origin;
  e.respondWith(
    fetch(req).then((res) => {
      if (res && res.ok && same) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
  );
});
