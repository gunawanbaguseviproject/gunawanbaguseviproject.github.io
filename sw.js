importScripts('./workbox-fb1c3bdd.js');

workbox.core.setCacheNameDetails({
  prefix: 'bagusevitrans',
  suffix: 'v2026-12'
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Precache core offline shell
workbox.precaching.precacheAndRoute([
  { url: '/', revision: '2026-12-13' },
  { url: '/harga/', revision: '2026-12-13' },
  { url: '/kontak-kami/', revision: '2026-12-13' },
  { url: '/tentang-kami/', revision: '2026-12-13' },
  { url: '/manifest.json', revision: '2026-12-13' },
  { url: '/favicon.ico', revision: '2026-12-13' }
], {
  ignoreURLParametersMatching: [/^utm_/, /^fbclid$/]
});

// NetworkFirst for HTML pages so prices, blog posts, and CMS updates appear immediately
workbox.routing.registerRoute(
  ({ request, url }) => request.mode === 'navigate' && !url.pathname.startsWith('/admin'),
  new workbox.strategies.NetworkFirst({
    cacheName: 'bagusevitrans-pages',
    networkTimeoutSeconds: 3,
    plugins: [
      new workbox.expiration.ExpirationPlugin({
        maxEntries: 50,
        maxAgeSeconds: 7 * 24 * 60 * 60
      })
    ]
  })
);

// StaleWhileRevalidate for images, fonts, and JSON APIs
workbox.routing.registerRoute(
  ({ url }) => url.pathname.startsWith('/images/') || url.pathname.startsWith('/assets/') || url.pathname.startsWith('/api/'),
  new workbox.strategies.StaleWhileRevalidate({
    cacheName: 'bagusevitrans-assets',
    plugins: [
      new workbox.expiration.ExpirationPlugin({
        maxEntries: 100,
        maxAgeSeconds: 30 * 24 * 60 * 60
      })
    ]
  })
);
