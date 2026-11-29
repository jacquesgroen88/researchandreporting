// Sales HQ offline copy: the page and the encrypted library (both unreadable without the passcode).
// Network first, so a new build shows as soon as there is signal; the saved copy only when offline.
const C = 'saleshq-v1';
const SHELL = ['./', 'lib.enc', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // API calls and fonts go straight to the network
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(C).then(c => c.put(u.pathname.endsWith('lib.enc') ? 'lib.enc' : e.request, copy)); }
    return r;
  }).catch(() => caches.match(u.pathname.endsWith('lib.enc') ? 'lib.enc' : e.request, {ignoreSearch: true})
    .then(m => m || caches.match('./'))));
});
