/* Weltblick · service worker. Estrategia: red primero, copia local si no hay conexión.
   Al cambiar archivos, subir el número de CACHE para que el teléfono no muestre la versión vieja. */
var CACHE = 'weltblick-m1-v1';
var ASSETS = ['./', './index.html', './styles.css', './content.js', './app.js', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(new Promise(function (resolve) {
    var done = false;
    var fallback = function () {
      caches.match(req, { ignoreSearch: true }).then(function (hit) {
        if (done) return;
        done = true;
        resolve(hit || caches.match('./index.html'));
      });
    };
    var timer = setTimeout(fallback, 3000);
    fetch(req).then(function (res) {
      clearTimeout(timer);
      if (res && res.status === 200) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      if (!done) { done = true; resolve(res); }
    }).catch(function () { clearTimeout(timer); fallback(); });
  }));
});
