const CACHE = 'pv-v3';
const ASSETS = [
  '/', '/index.html', '/styles.css', '/app.js', '/assets/logo.svg',
  '/assets/placeholder.svg', '/assets/placeholder-office.svg', '/assets/placeholder-ev.svg', '/assets/placeholder-solar.svg'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE && caches.delete(k)))));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  e.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(res => {
      const resClone = res.clone();
      caches.open(CACHE).then(c => c.put(req, resClone));
      return res;
    }).catch(() => cached))
  );
});


