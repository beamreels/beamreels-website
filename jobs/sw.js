// Keeps the app opening on a weak or missing signal. Data still needs the network.
const CACHE = 'beamhire-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const scope = new URL(self.registration.scope).pathname;
  if (!url.pathname.startsWith(scope)) return;
  const fresh = fetch(e.request).then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request.mode === 'navigate' ? scope : e.request, copy)); } return res; });
  if (url.pathname.includes('/assets/'))        // file names change with content, so cached is safe
    e.respondWith(caches.match(e.request).then(hit => hit || fresh));
  else e.respondWith(fresh.catch(() => caches.match(e.request.mode === 'navigate' ? scope : e.request)));
});
