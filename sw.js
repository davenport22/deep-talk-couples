// Offline support. Only ever touches files from this folder.
// Online: always the current version. Offline or on a bad connection: the last one that loaded.
const CACHE = 'deep-talk-couples';
const FILES = ['./', 'manifest.webmanifest', 'assets/icon-180.png', 'assets/icon-192.png', 'assets/icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const { request } = e, url = new URL(request.url), scope = new URL('./', self.location);
  if (request.method !== 'GET' || url.origin !== scope.origin) return;
  const key = url.pathname === scope.pathname + 'index.html' ? scope.href : url.origin + url.pathname;
  if (!FILES.some(f => new URL(f, scope).href === key)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), cached = await cache.match(key);
    const fresh = fetch(request).then(r => { if (r.ok) cache.put(key, r.clone()); return r; });
    if (!cached) return fresh;
    fresh.catch(() => {});
    return Promise.race([fresh.catch(() => cached), new Promise(r => setTimeout(r, 2500, cached))]);
  })());
});
