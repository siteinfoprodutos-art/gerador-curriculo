// AL Studio Tech — Service Worker (PWA Offline First)
const CACHE_VERSION = 'al-studio-curriculo-v1.0.0';
const STATIC_CACHE = `al-static-${CACHE_VERSION}`;
const DYNAMIC_CACHE = `al-dynamic-${CACHE_VERSION}`;
const FONTS_CACHE = `al-fonts-${CACHE_VERSION}`;

// Core application shell resources to cache on install
const APP_SHELL = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/manifest.json',
  '/favicon.png',
  '/apple-touch-icon.png',
  '/icons/icon.svg',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  '/icons/icon-maskable-512x512.png',
  '/icons/apple-touch-icon.png',
  '/icons/favicon-32x32.png',
];

// Install Event: Pre-cache App Shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => {
        return cache.addAll(APP_SHELL).catch((err) => {
          console.warn('[SW] App Shell pre-cache partial failure:', err);
        });
      })
      .then(() => {
        // Prepare to take over immediately if instructed
        return self.skipWaiting();
      })
  );
});

// Activate Event: Clean up outdated caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((name) => {
            if (
              name !== STATIC_CACHE &&
              name !== DYNAMIC_CACHE &&
              name !== FONTS_CACHE
            ) {
              console.log('[SW] Deleting obsolete cache:', name);
              return caches.delete(name);
            }
          })
        );
      })
      .then(() => self.clients.claim())
  );
});

// Message Event: Handle skip waiting trigger on update
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Fetch Event: Smart offline caching strategy
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Ignore non-GET requests and browser-extension / chrome-extension schemes
  if (request.method !== 'GET' || !url.protocol.startsWith('http')) {
    return;
  }

  // 1. Google Fonts Cache (Cache First with Stale Revalidation)
  if (url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com') {
    event.respondWith(
      caches.open(FONTS_CACHE).then(async (cache) => {
        const cachedResponse = await cache.match(request);
        if (cachedResponse) {
          return cachedResponse;
        }
        try {
          const networkResponse = await fetch(request);
          if (networkResponse.status === 200) {
            cache.put(request, networkResponse.clone());
          }
          return networkResponse;
        } catch {
          return cachedResponse || new Response('', { status: 408 });
        }
      })
    );
    return;
  }

  // 2. Navigation / Page Requests (HTML): Stale-While-Revalidate with SPA Fallback
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(async (networkResponse) => {
          if (networkResponse.status === 200) {
            const cache = await caches.open(STATIC_CACHE);
            cache.put(request, networkResponse.clone());
          }
          return networkResponse;
        })
        .catch(async () => {
          // If offline, return cached page or fallback to cached index.html
          const cache = await caches.open(STATIC_CACHE);
          const cachedPage = await cache.match(request);
          if (cachedPage) return cachedPage;

          const cachedRoot = await cache.match('/');
          if (cachedRoot) return cachedRoot;

          const cachedIndex = await cache.match('/index.html');
          if (cachedIndex) return cachedIndex;

          return new Response('Offline - AL Studio Tech', {
            headers: { 'Content-Type': 'text/html; charset=utf-8' },
          });
        })
    );
    return;
  }

  // 3. Static Assets (JS, CSS, Images, Icons): Stale-While-Revalidate
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const fetchPromise = fetch(request)
        .then(async (networkResponse) => {
          if (
            networkResponse &&
            networkResponse.status === 200 &&
            (networkResponse.type === 'basic' || networkResponse.type === 'cors')
          ) {
            const cache = await caches.open(DYNAMIC_CACHE);
            cache.put(request, networkResponse.clone());
          }
          return networkResponse;
        })
        .catch(() => {
          // Network failed, we'll return cachedResponse below
          return null;
        });

      return cachedResponse || fetchPromise;
    })
  );
});
