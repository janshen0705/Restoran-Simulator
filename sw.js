// Service worker: offline + pembaruan otomatis.
// Versi cache diisi otomatis oleh GitHub Actions (kode commit), tidak perlu diedit manual.
const VERSI = 'restoran-__VERSION__';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== VERSI).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const halaman = r.mode === 'navigate' || /\/(index\.html|sw\.js|manifest\.webmanifest)?$/.test(new URL(r.url).pathname);
  if (halaman) {
    // Jaringan dulu supaya versi terbaru langsung dipakai; kalau offline, pakai cache.
    e.respondWith(
      fetch(r, { cache: 'no-cache' }).then(res => {
        if (res && res.ok) { const salin = res.clone(); caches.open(VERSI).then(c => c.put(r, salin)); }
        return res;
      }).catch(() => caches.match(r).then(h => h || caches.match('./index.html')))
    );
  } else {
    e.respondWith(
      caches.match(r).then(h => h || fetch(r).then(res => {
        if (res && res.ok) { const salin = res.clone(); caches.open(VERSI).then(c => c.put(r, salin)); }
        return res;
      }))
    );
  }
});

// Ketuk notifikasi pembaruan: buka / fokuskan game.
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const c of list) { if ('focus' in c) return c.focus(); }
      return self.clients.openWindow('./');
    })
  );
});
