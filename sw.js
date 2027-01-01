const CACHE_VERSION = 'sm-dealer-v35';
const ASSETS = [
  'index.html',
  'manifest.webmanifest',
  'logo.jpg',
  'logo-wordmark.png',
  'logo-wordmark-dark.png',
  'icon-180.png',
  'icon-192.png',
  'icon-512.png',
  'setka-ba5e8a12.bin',
  'jaluzi-5313f30a.bin',
  'peregorodka-394a005d.bin',
  'mansarda-54e1cb3a.bin',
  'capture.html',
  'show.js',
  'show.css',
  '2ccc.jpg',
  '7c7d.jpg',
  '89b9.jpg',
  'c3c9.jpg',
  'roof-sky.jpg'
];
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE_VERSION).then(cache => cache.addAll(ASSETS)));
});
self.addEventListener('activate', event => {
  event.waitUntil(Promise.all([
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k)))),
    self.clients.claim()
  ]));
});
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('push', event => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = { title: 'СеткаМастер', body: event.data ? event.data.text() : '' };
  }
  const title = data.title || 'СеткаМастер';
  const options = {
    body: data.body || '',
    icon: data.icon || 'icon-192.png',
    badge: data.badge || 'icon-192.png',
    data: { url: data.url || './' },
    tag: data.tag || undefined,
    renotify: !!data.tag
  };
  event.waitUntil(self.registration.showNotification(title, options));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil((async () => {
    const all = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of all) {
      if ('focus' in client) {
        try { await client.focus(); return; } catch (e) { /* ignore */ }
      }
    }
    if (clients.openWindow) await clients.openWindow(target);
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate' || url.pathname.endsWith('/')) {
    event.respondWith(
      fetch(req).then(resp => {
        if (resp && resp.ok) {
          const copy = resp.clone();
          caches.open(CACHE_VERSION).then(cache => cache.put(req, copy));
        }
        return resp;
      }).catch(() => caches.match(req).then(r => r || caches.match('index.html')))
    );
    return;
  }
  event.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(resp => {
      if (resp && resp.ok && resp.type === 'basic') {
        const copy = resp.clone();
        caches.open(CACHE_VERSION).then(cache => cache.put(req, copy));
      }
      return resp;
    }).catch(() => caches.match('index.html')))
  );
});
