self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET') return;
  if (url.origin === location.origin) {
    event.respondWith(
      caches.open('fittrack-static-v1').then(async (cache) => {
        const cached = await cache.match(event.request);
        if (cached) return cached;
        try {
          const res = await fetch(event.request);
          if (res.status === 200 && (event.request.destination === 'document' || event.request.destination === 'style' || event.request.destination === 'script')) {
            cache.put(event.request, res.clone());
          }
          return res;
        } catch (e) {
          return cached || Response.error();
        }
      })
    );
  }
});
