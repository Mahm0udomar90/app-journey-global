// Lets the mushaf open without internet. It only answers with what the page itself has saved (src/lib/quranOffline.ts):
// the mushaf's files come from the device first, the page and its scripts only when the network fails.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

const saved = (request, options) => caches.match(request, options);

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const base = new URL(self.registration.scope).pathname;
  const path = url.origin === self.location.origin && url.pathname.startsWith(base) ? url.pathname.slice(base.length) : null;

  if (path !== null && /^quran\/.+\.(json|woff2|webp)$/.test(path)) {
    event.respondWith(saved(request).then(found => found || fetch(request)));
    return;
  }

  const opened = request.mode === 'navigate' && path !== null && path.match(/^(en\/)?quran\/?$/);
  if (opened) {
    const page = `${base}${opened[1] || ''}quran/`;
    event.respondWith(fetch(request).catch(async () => (await saved(page)) || Response.error()));
    return;
  }

  if ((path !== null && path.startsWith('assets/')) || /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    event.respondWith(fetch(request).catch(async () => (await saved(request, { ignoreVary: true })) || Response.error()));
  }
});
