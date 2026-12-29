const CACHE_NAME = "trip-2026-christmas-utah-parks-582ab797";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./data.js?v=582ab797",
  "./manifest.webmanifest",
  "../../template/styles.css?v=582ab797",
  "../../template/engine.js?v=582ab797",
  "../../template/components/daily-route-map.css?v=582ab797",
  "../../template/components/daily-route-map.js?v=582ab797",
  "../../template/vendor/plot/plot.js",
  "../../template/vendor/icon.svg",
  "../../template/vendor/icon-192.png",
  "./assets/arches-winter.jpg",
  "./assets/bryce-route-poster.jpg",
  "./assets/bryce-snow-hoodoos.jpg",
  "./assets/canyonlands-winter.jpg",
  "./assets/coral-pink-dunes.jpg",
  "./assets/daily-route-map.json",
  "./assets/dead-horse-point.jpg",
  "./assets/goblin-valley.jpg",
  "./assets/horseshoe-bend.jpg",
  "./assets/ut128-colorado-river.jpg",
  "./assets/zion-route-poster.jpg",
  "./assets/zion-winter-canyon.jpg"
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME && k.startsWith('trip-2026-christmas-utah-parks-')).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) {
    // Let browser handle cross-origin map tiles natively (preserves Referer & HTTP cache)
    return;
  }
  if (url.pathname.endsWith('/version.json')) {
    // Always bypass SW so version checks hit the network directly
    return;
  }
  const isCodeOrDoc = req.mode === 'navigate' || /\.(html|js|css|json|webmanifest)$/i.test(url.pathname) || url.pathname.endsWith('/');
  if (isCodeOrDoc) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' }).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }))
    );
    return;
  }
  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      });
    })
  );
});
