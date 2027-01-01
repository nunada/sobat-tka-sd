/* Dibuat otomatis oleh build.py. Menyimpan seluruh aplikasi agar bisa dipakai tanpa internet. */
var CACHE = 'sobat-tka-29be40d8c992';
var FILES = ["./", "css/style.css", "css/web.css", "data/bind_1.js", "data/bind_2.js", "data/bind_3.js", "data/bind_4.js", "data/materi_bind.js", "data/materi_mtk.js", "data/mtk_bilangan.js", "data/mtk_data.js", "data/mtk_geometri.js", "data/mtk_variasi.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "index.html", "js/app.js", "js/helpers.js", "js/web.js", "js/widgets.js", "manifest.webmanifest"];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'reload' }); }));
  }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.map(function (k) { if (k.indexOf('sobat-tka-') === 0 && k !== CACHE) return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('message', function (e) { if (e.data === 'aktifkan') self.skipWaiting(); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(e.request, { ignoreSearch: true }).then(function (r) { return r || fetch(e.request); });
  }));
});
