/* Tambahan khusus versi web: mode offline, tombol pasang, dan pemberitahuan versi baru. */
(function () {
  'use strict';
  var bar = document.getElementById('webbar'), ask = null, waiting = null, tutup = false, muat = false;
  var standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  var ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  try { tutup = localStorage.getItem('tka_pasang_tutup') === '1'; } catch (e) {}

  function show(text, label, fn, close) {
    bar.innerHTML = '<div class="wb" role="status"><span>' + text + '</span>' + (label ? '<button class="btn">' + label + '</button>' : '') +
      (close ? '<button class="wb-x" aria-label="Tutup">✕</button>' : '') + '</div>';
    if (label) bar.querySelector('.btn').onclick = fn;
    if (close) bar.querySelector('.wb-x').onclick = function () { tutup = true; try { localStorage.setItem('tka_pasang_tutup', '1'); } catch (e) {} draw(); };
  }
  function draw() {
    var beranda = (location.hash || '#/') === '#/';
    bar.innerHTML = '';
    if (!beranda) return; // jangan mengganggu saat belajar atau try out
    if (waiting) show('✨ Ada versi baru Sobat TKA SD.', 'Perbarui', function () { muat = true; waiting.postMessage('aktifkan'); });
    else if (standalone || tutup) return;
    else if (ask) show('📲 Pasang Sobat TKA SD agar mudah dibuka, juga tanpa internet.', 'Pasang', function () { var a = ask; ask = null; a.prompt(); draw(); }, true);
    else if (ios) show('📲 Pasang di iPhone/iPad: di Safari, ketuk <b>Bagikan</b>, lalu <b>Tambah ke Layar Utama</b>.', null, null, true);
  }
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); ask = e; draw(); });
  addEventListener('appinstalled', function () { ask = null; draw(); });
  addEventListener('hashchange', draw);
  draw();

  /* Layar lebar: bacaan tetap terbuka di samping soal dan posisi gulirnya tidak hilang saat menjawab. */
  var app = document.getElementById('app'), lebar = matchMedia('(min-width: 900px)'), gulir = { judul: '', y: 0 };
  function judul(t) { var h = t.querySelector('h4'); return h ? h.textContent : ''; }
  app.addEventListener('scroll', function (e) {
    if (e.target.matches && e.target.matches('.teks')) gulir = { judul: judul(e.target), y: e.target.scrollTop };
  }, true);
  new MutationObserver(function () {
    var t = app.querySelector('.soal > .teks');
    if (!t || !lebar.matches) return;
    t.open = true;
    if (gulir.judul === judul(t)) t.scrollTop = gulir.y;
  }).observe(app, { childList: true });

  if (!('serviceWorker' in navigator) || !/^http/.test(location.protocol)) return;
  navigator.serviceWorker.addEventListener('controllerchange', function () { if (muat) location.reload(); });
  navigator.serviceWorker.register('sw.js').then(function (reg) {
    function siap() { if (reg.waiting && navigator.serviceWorker.controller) { waiting = reg.waiting; draw(); } }
    siap();
    reg.addEventListener('updatefound', function () { var w = reg.installing; if (w) w.addEventListener('statechange', siap); });
  }).catch(function () {});
})();
