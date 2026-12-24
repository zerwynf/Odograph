/* Offline support. vite.config.ts fills in the two placeholders at build time
   and emits this file as dist/sw.js. */
const FILES = __FILES__;
const PREFIX = 'odograph-';
const CACHE = PREFIX + __VERSION__;
const FONT_CACHE = PREFIX + 'fonts';
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      // Skip the HTTP cache, so a new release never stores an old file.
      .then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      // The github.io origin is shared with other projects: only touch our own.
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith(PREFIX) && k !== CACHE && k !== FONT_CACHE)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  if (request.mode === 'navigate') event.respondWith(page(request));
  else if (url.origin === self.location.origin) event.respondWith(asset(request));
  else if (FONT_HOSTS.includes(url.hostname)) event.respondWith(font(request));
});

/** Network first, so a new release shows up on the next open. */
async function page(request) {
  try {
    const response = await fetch(request);
    if (response.ok) return response;
    return (await caches.match('./', { cacheName: CACHE })) ?? response;
  } catch {
    return (await caches.match('./', { cacheName: CACHE })) ?? Response.error();
  }
}

/** Built files have hashed names, so a cached copy is never stale. */
async function asset(request) {
  return (await caches.match(request, { cacheName: CACHE })) ?? fetch(request);
}

async function font(request) {
  const cache = await caches.open(FONT_CACHE);
  const hit = await cache.match(request.url);
  if (hit) return hit;
  const response = await fetch(request.url);
  if (response.ok) await cache.put(request.url, response.clone());
  return response;
}
