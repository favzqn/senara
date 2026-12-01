'use strict';

// Single cache for everything. No manual precache URL list: assets and pages
// populate on first use, background revalidation picks up new deploys, and
// bumping CACHE_NAME is only needed to force-evict old caches.
const CACHE_NAME = 'senara-v3';
const OFFLINE_URL = '/offline/';

self.addEventListener('install', event => {
  self.skipWaiting();
  // Only the offline fallback is guaranteed at install time.
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.add(OFFLINE_URL))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  if (url.origin !== location.origin) return;
  if (request.method !== 'GET') return;

  // HTML/navigation: network-first so a new deploy's HTML (and its fresh
  // hashed asset URLs) always wins. Cache-first here served stale HTML that
  // pointed at old JS bundles, resurfacing already-fixed bugs.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).then(response => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
        return response;
      }).catch(() => caches.match(request).then(cached => cached || caches.match('/offline/')))
    );
    return;
  }

  // Hashed assets, CSS, images: stale-while-revalidate. First visit offline
  // fetches and caches; later visits serve from cache and refresh in the
  // background, so a deploy propagates without bumping CACHE_NAME.
  event.respondWith(
    caches.match(request).then(cached => {
      const refresh = fetch(request).then(response => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
        }
        return response;
      }).catch(() => cached);

      if (cached) {
        event.waitUntil(refresh);
        return cached;
      }
      return refresh;
    })
  );
});
