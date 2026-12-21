/* Apka Rachunki – praca offline. Ekran aplikacji jest w pamięci telefonu; dane idą przez zaplecze. */
var WERSJA = 'rachunki-v1.0.1';
var PLIKI = ['./', 'index.html', 'styles.css', 'logic.js', 'app.js', 'manifest.webmanifest',
  'ikony/ikona-192.png', 'ikony/ikona-512.png', 'ikony/ikona-maskable-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(WERSJA).then(function (c) { return c.addAll(PLIKI); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) {
    return Promise.all(k.filter(function (x) { return x !== WERSJA; }).map(function (x) { return caches.delete(x); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return; // zapytania do zaplecza zawsze przez sieć
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // najpierw sieć (świeża wersja), gdy brak sieci – kopia z telefonu
  e.respondWith(
    fetch(req).then(function (odp) {
      if (odp && odp.ok) { var kopia = odp.clone(); caches.open(WERSJA).then(function (c) { c.put(req, kopia); }); }
      return odp;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (r) { return r || caches.match('index.html'); });
    })
  );
});
