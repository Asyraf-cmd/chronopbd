// Service worker tetap: tidak perlu diubah apabila index.html diganti.
// Strategi: ambil daripada rangkaian dahulu (versi terkini), simpan salinan, dan guna salinan jika luar talian.
const C = 'chrono-pbd';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => Promise.all(SHELL.map(u => fetch(new Request(u, { cache: 'reload' })).then(r => r.ok && c.put(u, r)).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const q = e.request;
  if (q.method !== 'GET' || !q.url.startsWith(self.location.origin)) return;
  e.respondWith(
    fetch(q, { cache: 'no-cache' }).then(r => {
      if (r && r.ok) { const copy = r.clone(); caches.open(C).then(c => c.put(q, copy)); }
      return r;
    }).catch(() => caches.match(q, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
