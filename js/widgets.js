/* ALAT PERAGA INTERAKTIF untuk Materi dan Pembahasan.
   Pakai: <div class="w" data-w="nama"></div> lalu panggil mountWidgets(container). */
(function () {
  var W = {};
  window.WIDGET_TITLE = {
    pecahan: 'Pecahan & Pecahan Senilai', banding: 'Bandingkan Dua Pecahan', persen: 'Kotak Persen', taksir: 'Mesin Pembulatan',
    opPecahan: 'Kalkulator Pecahan', kpk: 'Pencari KPK & FPB', kubus: 'Susun Kubus & Lihat Tampaknya', tangga: 'Tangga Satuan',
    kecepatan: 'Simulasi Kecepatan', luas: 'Petak Luas & Keliling', volume: 'Balok Kubus Satuan', sudut: 'Busur Sudut', jam: 'Sudut Jarum Jam',
    diagram: 'Pembuat Diagram', kosakata: 'Tebak Arti Kata', urut: 'Urutkan Langkah', idepokok: 'Cari Kalimat Utama', ungkapan: 'Kartu Ungkapan', faktaopini: 'Fakta atau Opini?'
  };

  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function fmt(n) { return (Math.round(n * 1e6) / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 6 }); }
  function rng(k, label, min, max, val, step) {
    return '<label class="rng"><span>' + label + ': <b data-v="' + k + '">' + val + '</b></span><input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + (step || 1) + '" value="' + val + '"></label>';
  }
  function val(el, k) { return +el.querySelector('[data-k="' + k + '"]').value; }
  function bind(el, fn) {
    el.querySelectorAll('input,select').forEach(function (i) {
      i.addEventListener('input', function () {
        var b = el.querySelector('[data-v="' + i.dataset.k + '"]'); if (b) b.textContent = i.value; fn();
      });
    });
    fn();
  }
  function bar(n, k, color) {
    var w = 280, s = '';
    for (var i = 0; i < n; i++) s += '<rect x="' + (1 + i * w / n) + '" y="1" width="' + (w / n) + '" height="34" fill="' + (i < k ? color : 'var(--fill-empty)') + '" stroke="var(--line)" stroke-width="1.5"/>';
    return '<svg class="fig" viewBox="0 0 282 36" style="max-width:320px">' + s + '</svg>';
  }

  /* ---------- MATEMATIKA ---------- */
  W.pecahan = function (el) {
    el.innerHTML = rng('n', 'Penyebut (banyak bagian)', 2, 12, 8) + rng('k', 'Pembilang (bagian diarsir)', 0, 8, 6) + '<div class="out"></div>';
    var kIn = el.querySelector('[data-k="k"]');
    bind(el, function () {
      var n = val(el, 'n'); kIn.max = n; if (+kIn.value > n) { kIn.value = n; el.querySelector('[data-v="k"]').textContent = n; }
      var k = val(el, 'k'), g = gcd(k, n) || 1;
      el.querySelector('.out').innerHTML = bar(n, k, 'var(--fill-shade)') +
        '<p class="big">' + F(k, n) + (g > 1 ? ' = ' + F(k / g, n / g) + ' <small>(dibagi FPB ' + g + ')</small>' : '') + '</p>' +
        '<p>Pecahan senilai: ' + F(k * 2, n * 2) + ', ' + F(k * 3, n * 3) + ', ' + F(k * 4, n * 4) + '</p>' +
        '<p>Desimal: <b>' + fmt(k / n) + '</b> &nbsp; Persen: <b>' + fmt(k / n * 100) + '%</b></p>';
    });
  };

  W.banding = function (el) {
    el.innerHTML = '<div class="two">' + '<div>' + rng('a', 'Pembilang A', 1, 12, 2) + rng('b', 'Penyebut A', 2, 12, 3) + '</div>' +
      '<div>' + rng('c', 'Pembilang B', 1, 12, 3) + rng('d', 'Penyebut B', 2, 12, 5) + '</div></div><div class="out"></div>';
    bind(el, function () {
      var a = Math.min(val(el, 'a'), val(el, 'b')), b = val(el, 'b'), c = Math.min(val(el, 'c'), val(el, 'd')), d = val(el, 'd');
      var x = a * d, y = c * b, s = x > y ? '&gt;' : x < y ? '&lt;' : '=';
      el.querySelector('.out').innerHTML = '<p>A = ' + F(a, b) + '</p>' + bar(b, a, 'var(--bar)') + '<p>B = ' + F(c, d) + '</p>' + bar(d, c, 'var(--accent)') +
        '<p class="big">' + F(a, b) + ' ' + s + ' ' + F(c, d) + '</p><p class="cap">Samakan penyebut: ' + F(a, b) + ' = ' + F(a * d, b * d) + ' dan ' + F(c, d) + ' = ' + F(c * b, b * d) + '. Bandingkan pembilangnya: ' + x + ' ' + s + ' ' + y + '.</p>';
    });
  };

  W.persen = function (el) {
    el.innerHTML = rng('p', 'Persen', 0, 100, 35) + '<div class="out"></div>';
    bind(el, function () {
      var p = val(el, 'p'), g = gcd(p, 100) || 1, s = '';
      for (var i = 0; i < 100; i++) s += '<rect x="' + (1 + (i % 10) * 20) + '" y="' + (1 + Math.floor(i / 10) * 20) + '" width="18" height="18" rx="2" fill="' + (i < p ? 'var(--fill-shade)' : 'var(--fill-empty)') + '"/>';
      el.querySelector('.out').innerHTML = '<svg class="fig" viewBox="0 0 202 202" style="max-width:220px">' + s + '</svg>' +
        '<p class="big">' + p + '% = ' + F(p, 100) + (g > 1 && p ? ' = ' + F(p / g, 100 / g) : '') + ' = ' + fmt(p / 100) + '</p><p class="cap">Ada ' + p + ' kotak diarsir dari 100 kotak.</p>';
    });
  };

  W.taksir = function (el) {
    el.innerHTML = '<label class="rng"><span>Bilangan</span><input type="number" data-k="x" value="68500" inputmode="numeric"></label>' +
      '<div class="seg" data-k2="r"><button data-r="10">Puluhan</button><button data-r="100">Ratusan</button><button data-r="1000" class="on">Ribuan</button></div><div class="out"></div>';
    var r = 1000;
    function go() {
      var x = +el.querySelector('[data-k="x"]').value || 0, h = Math.round(x / r) * r, sisa = x % r;
      el.querySelector('.out').innerHTML = '<p class="big">' + fmt(x) + ' ≈ ' + fmt(h) + '</p><p class="cap">Lihat sisa setelah ' + fmt(r) + '-an: ' + fmt(sisa) + '. ' +
        (sisa >= r / 2 ? 'Karena ' + fmt(sisa) + ' ≥ ' + fmt(r / 2) + ', dibulatkan <b>ke atas</b>.' : 'Karena ' + fmt(sisa) + ' &lt; ' + fmt(r / 2) + ', dibulatkan <b>ke bawah</b>.') + '</p>';
    }
    el.querySelector('input').addEventListener('input', go);
    el.querySelectorAll('[data-r]').forEach(function (b) { b.onclick = function () { el.querySelectorAll('[data-r]').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); r = +b.dataset.r; go(); }; });
    go();
  };

  W.opPecahan = function (el) {
    el.innerHTML = rng('a', 'Pembilang', 1, 9, 2) + rng('b', 'Penyebut', 2, 10, 5) + rng('n', 'Bilangan asli', 1, 6, 3) +
      '<div class="seg"><button data-o="x" class="on">× (kali)</button><button data-o=":">: (bagi)</button></div><div class="out"></div>';
    var op = 'x';
    function go() {
      var a = val(el, 'a'), b = val(el, 'b'), n = val(el, 'n'), h = '';
      if (op === 'x') {
        var p = a * n, g = gcd(p, b), bars = '';
        for (var i = 0; i < n; i++) bars += bar(b, a, 'var(--fill-shade)');
        h = bars + '<p class="big">' + n + ' × ' + F(a, b) + ' = ' + F(n + ' × ' + a, b) + ' = ' + F(p, b) + (g > 1 ? ' = ' + F(p / g, b / g) : '') +
          (p / g > b / g && (p / g) % (b / g) !== 0 ? ' = ' + M(Math.floor(p / b), (p / g) % (b / g), b / g) : (p % b === 0 ? ' = ' + (p / b) : '')) + '</p><p class="cap">Kalikan <b>pembilang</b> dengan ' + n + '. Penyebut tetap.</p>';
      } else {
        var q = b * n, g2 = gcd(a, q);
        h = bar(b, a, 'var(--fill-shade)') + '<p>Bagian yang diarsir dibagi menjadi ' + n + ' bagian sama besar:</p>' + bar(q, a, 'var(--accent)') +
          '<p class="big">' + F(a, b) + ' : ' + n + ' = ' + F(a, b) + ' × ' + F(1, n) + ' = ' + F(a, q) + (g2 > 1 ? ' = ' + F(a / g2, q / g2) : '') + '</p><p class="cap">Kalikan <b>penyebut</b> dengan ' + n + '. Satu anak mendapat ' + a + ' kotak kecil dari ' + q + ' kotak.</p>';
      }
      el.querySelector('.out').innerHTML = h;
    }
    el.querySelectorAll('[data-o]').forEach(function (bt) { bt.onclick = function () { el.querySelectorAll('[data-o]').forEach(function (x) { x.classList.remove('on'); }); bt.classList.add('on'); op = bt.dataset.o; go(); }; });
    bind(el, go);
  };

  W.kpk = function (el) {
    el.innerHTML = rng('a', 'Bilangan A', 2, 30, 12) + rng('b', 'Bilangan B', 2, 30, 18) + '<div class="out"></div>';
    bind(el, function () {
      var a = val(el, 'a'), b = val(el, 'b'), g = gcd(a, b), l = a * b / g;
      function kel(x) { var s = []; for (var i = 1; i <= 10; i++) s.push(x * i); return s; }
      function fak(x) { var s = []; for (var i = 1; i <= x; i++) if (x % i === 0) s.push(i); return s; }
      function chips(arr, other, mark) { return arr.map(function (v) { var c = other.indexOf(v) >= 0; return '<span class="chip' + (c ? ' hit' : '') + (v === mark ? ' star' : '') + '">' + v + '</span>'; }).join(''); }
      var ka = kel(a), kb = kel(b), fa = fak(a), fb = fak(b);
      el.querySelector('.out').innerHTML = '<p><b>Kelipatan ' + a + ':</b><br>' + chips(ka, kb, l) + '</p><p><b>Kelipatan ' + b + ':</b><br>' + chips(kb, ka, l) + '</p>' +
        '<p class="big">KPK = ' + l + (l > a * 10 || l > b * 10 ? ' <small>(lebih jauh dari 10 kelipatan pertama)</small>' : '') + '</p>' +
        '<p><b>Faktor ' + a + ':</b><br>' + chips(fa, fb, g) + '</p><p><b>Faktor ' + b + ':</b><br>' + chips(fb, fa, g) + '</p><p class="big">FPB = ' + g + '</p>' +
        '<p class="cap">Warna hijau = sama-sama dimiliki kedua bilangan. ⭐ = KPK/FPB.</p>';
    });
  };

  W.kubus = function (el) {
    var h = [[1, 1, 1], [1, 2, 0], [3, 0, 0]]; // h[y][x], y = 0 belakang, y = 2 depan
    el.innerHTML = '<div class="two"><div><p class="cap">Ketuk petak (dilihat dari atas, <b>depan di bawah</b>). Angka = tinggi tumpukan.</p><div class="hgrid"></div><button class="btn-s" data-reset>Kosongkan</button></div><div class="pic"></div></div><div class="out"></div>';
    function draw() {
      var g = el.querySelector('.hgrid'), list = [], n = 0;
      g.innerHTML = '';
      for (var y = 0; y < 3; y++) for (var x = 0; x < 3; x++) {
        (function (x, y) {
          var b = document.createElement('button'); b.textContent = h[y][x] || ''; b.className = h[y][x] ? 'on' : '';
          b.onclick = function () { h[y][x] = (h[y][x] + 1) % 4; draw(); };
          g.appendChild(b);
        })(x, y);
        for (var z = 0; z < h[y][x]; z++) { list.push([x, y, z]); n++; }
      }
      el.querySelector('.pic').innerHTML = n ? cubes(list) : '<p class="cap">Belum ada kubus.</p>';
      var maxH = Math.max(1, Math.max.apply(null, h.map(function (r) { return Math.max.apply(null, r); })));
      var atas = h.map(function (r) { return r.map(function (v) { return v ? '1' : '0'; }).join(''); });
      var depan = [], samping = [];
      for (var zz = maxH - 1; zz >= 0; zz--) {
        var rowD = '', rowS = '';
        for (var xx = 0; xx < 3; xx++) rowD += Math.max(h[0][xx], h[1][xx], h[2][xx]) > zz ? '1' : '0';
        for (var yy = 2; yy >= 0; yy--) rowS += Math.max.apply(null, h[yy]) > zz ? '1' : '0';
        depan.push(rowD); samping.push(rowS);
      }
      function cnt(rows) { return rows.join('').split('1').length - 1; }
      el.querySelector('.out').innerHTML = '<p class="big">Banyak kubus: ' + n + '</p><div class="views">' +
        '<div>' + grid(atas, 18) + '<b>Tampak atas</b><small>' + cnt(atas) + ' persegi</small></div>' +
        '<div>' + grid(depan, 18) + '<b>Tampak depan</b><small>' + cnt(depan) + ' persegi</small></div>' +
        '<div>' + grid(samping, 18) + '<b>Tampak samping kanan</b><small>' + cnt(samping) + ' persegi</small></div></div>';
    }
    el.querySelector('[data-reset]').onclick = function () { h = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; draw(); };
    draw();
  };

  W.tangga = function (el) {
    var U = { Panjang: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], Berat: ['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'], Volume: ['kl', 'hl', 'dal', 'l', 'dl', 'cl', 'ml'] };
    el.innerHTML = '<div class="seg" data-jenis><button class="on">Panjang</button><button>Berat</button><button>Volume</button></div>' +
      '<div class="conv"><input type="number" data-k="x" value="2.5" step="any" inputmode="decimal"><select data-k="f"></select><span>→</span><select data-k="t"></select></div><div class="out"></div>';
    var jenis = 'Panjang';
    function fill() {
      ['f', 't'].forEach(function (k, i) {
        el.querySelector('[data-k="' + k + '"]').innerHTML = U[jenis].map(function (u, j) { return '<option value="' + j + '"' + ((i === 0 && j === 0) || (i === 1 && j === 3) ? ' selected' : '') + '>' + u + '</option>'; }).join('');
      });
    }
    function go() {
      var x = +el.querySelector('[data-k="x"]').value || 0, f = +el.querySelector('[data-k="f"]').value, t = +el.querySelector('[data-k="t"]').value, d = t - f, r = x * Math.pow(10, d);
      var st = U[jenis].map(function (u, i) {
        var cls = i === f ? ' from' : i === t ? ' to' : (i > Math.min(f, t) && i < Math.max(f, t)) ? ' pass' : '';
        return '<div class="st' + cls + '" style="margin-left:' + (i * 9) + '%">' + u + '</div>';
      }).join('');
      var how = d === 0 ? 'Satuannya sama.' : d > 0 ? 'Turun <b>' + d + '</b> tangga → dikali ' + fmt(Math.pow(10, d)) : 'Naik <b>' + (-d) + '</b> tangga → dibagi ' + fmt(Math.pow(10, -d));
      el.querySelector('.out').innerHTML = '<div class="tangga2">' + st + '</div><p>' + how + '</p><p class="big">' + fmt(x) + ' ' + U[jenis][f] + ' = ' + fmt(r) + ' ' + U[jenis][t] + '</p>';
    }
    el.querySelectorAll('[data-jenis] button').forEach(function (b) { b.onclick = function () { el.querySelectorAll('[data-jenis] button').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); jenis = b.textContent; fill(); go(); }; });
    fill();
    el.querySelectorAll('input,select').forEach(function (i) { i.addEventListener('input', go); i.addEventListener('change', go); });
    go();
  };

  W.kecepatan = function (el) {
    el.innerHTML = rng('k', 'Kecepatan (km/jam)', 10, 80, 60, 5) + rng('w', 'Waktu (menit)', 15, 180, 150, 15) +
      '<div class="road"><span class="car">🚗</span></div><button class="btn-s" data-go>▶ Jalankan</button><div class="out"></div>';
    var car = el.querySelector('.car');
    bind(el, function () {
      var k = val(el, 'k'), w = val(el, 'w'), j = k * w / 60;
      var jam = Math.floor(w / 60), mn = w % 60;
      el.querySelector('.out').innerHTML = '<p>Waktu = ' + (jam ? jam + ' jam ' : '') + (mn ? mn + ' menit' : '') + ' = ' + fmt(w / 60) + ' jam</p><p class="big">Jarak = ' + k + ' × ' + fmt(w / 60) + ' = ' + fmt(j) + ' km</p>';
      car.style.transition = 'none'; car.style.left = '0%';
    });
    el.querySelector('[data-go]').onclick = function () {
      car.style.transition = 'none'; car.style.left = '0%';
      setTimeout(function () { car.style.transition = 'left ' + (val(el, 'w') / 60 * 1.2) + 's linear'; car.style.left = 'calc(100% - 34px)'; }, 30);
    };
  };

  W.luas = function (el) {
    el.innerHTML = rng('p', 'Panjang (satuan)', 1, 10, 6) + rng('l', 'Lebar (satuan)', 1, 7, 4) + '<div class="out"></div>';
    bind(el, function () {
      var p = val(el, 'p'), l = val(el, 'l'), s = 26, r = '';
      for (var i = 0; i < p; i++) for (var j = 0; j < l; j++) r += '<rect x="' + (10 + i * s) + '" y="' + (10 + j * s) + '" width="' + s + '" height="' + s + '" fill="var(--fill-shade)" stroke="var(--grid)"/>';
      r += '<rect x="10" y="10" width="' + (p * s) + '" height="' + (l * s) + '" fill="none" stroke="var(--danger)" stroke-width="3"/>';
      el.querySelector('.out').innerHTML = '<svg class="fig" viewBox="0 0 ' + (p * s + 20) + ' ' + (l * s + 20) + '" style="max-width:' + (p * s + 20) + 'px">' + r + '</svg>' +
        '<p><b>Luas</b> = banyak petak = ' + p + ' × ' + l + ' = <b>' + p * l + ' satuan²</b></p><p><b style="color:var(--danger)">Keliling</b> = garis merah = 2 × (' + p + ' + ' + l + ') = <b>' + 2 * (p + l) + ' satuan</b></p>';
    });
  };

  W.volume = function (el) {
    el.innerHTML = rng('p', 'Panjang', 1, 5, 3) + rng('l', 'Lebar', 1, 4, 2) + rng('t', 'Tinggi', 1, 4, 2) + '<div class="out"></div>';
    bind(el, function () {
      var p = val(el, 'p'), l = val(el, 'l'), t = val(el, 't'), list = [];
      for (var z = 0; z < t; z++) for (var y = 0; y < l; y++) for (var x = 0; x < p; x++) list.push([x, y, z]);
      el.querySelector('.out').innerHTML = cubes(list, { noLabel: true }) + '<p>Satu lapisan = ' + p + ' × ' + l + ' = ' + p * l + ' kubus. Ada ' + t + ' lapisan.</p><p class="big">Volume = ' + p + ' × ' + l + ' × ' + t + ' = ' + p * l * t + ' kubus satuan</p>';
    });
  };

  W.sudut = function (el) {
    el.innerHTML = rng('a', 'Besar sudut (°)', 0, 180, 60, 5) + '<div class="out"></div>';
    bind(el, function () {
      var a = val(el, 'a'), r = 110, cx = 130, cy = 130, rad = a * Math.PI / 180, x = cx + r * Math.cos(rad), y = cy - r * Math.sin(rad);
      var jenis = a === 0 ? 'Sudut nol (kedua kaki berimpit)' : a < 90 ? 'Sudut lancip' : a === 90 ? 'Sudut siku-siku' : a < 180 ? 'Sudut tumpul' : 'Sudut lurus';
      var ax = cx + 40 * Math.cos(rad), ay = cy - 40 * Math.sin(rad);
      var arc = a === 90 ? '<rect x="' + cx + '" y="' + (cy - 22) + '" width="22" height="22" fill="none" stroke="var(--accent-ink)" stroke-width="2"/>' :
        '<path d="M' + (cx + 40) + ',' + cy + ' A40,40 0 0 0 ' + ax.toFixed(1) + ',' + ay.toFixed(1) + '" fill="none" stroke="var(--accent-ink)" stroke-width="3"/>';
      el.querySelector('.out').innerHTML = '<svg class="fig" viewBox="0 0 260 150" style="max-width:300px"><line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + r) + '" y2="' + cy + '" stroke="var(--ink)" stroke-width="3"/>' +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="var(--bar)" stroke-width="3"/>' + arc + '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="var(--ink)"/></svg>' +
        '<p class="big">' + a + '° → ' + jenis + '</p>';
    });
  };

  W.jam = function (el) {
    el.innerHTML = rng('h', 'Jam', 1, 12, 4) + rng('m', 'Menit', 0, 55, 0, 5) + '<div class="out"></div>';
    bind(el, function () {
      var h = val(el, 'h'), m = val(el, 'm'), ah = (h % 12) * 30 + m * 0.5, am = m * 6, d = Math.abs(ah - am); if (d > 180) d = 360 - d;
      var c = 90, s = '<circle cx="' + c + '" cy="' + c + '" r="80" fill="var(--soft)" stroke="var(--line)" stroke-width="3"/>';
      for (var i = 1; i <= 12; i++) { var t = i * 30 * Math.PI / 180; s += '<text x="' + (c + 64 * Math.sin(t)).toFixed(1) + '" y="' + (c - 64 * Math.cos(t) + 5).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">' + i + '</text>'; }
      function hand(deg, len, w, col) { var t = deg * Math.PI / 180; return '<line x1="' + c + '" y1="' + c + '" x2="' + (c + len * Math.sin(t)).toFixed(1) + '" y2="' + (c - len * Math.cos(t)).toFixed(1) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }
      s += hand(ah, 42, 6, 'var(--ink)') + hand(am, 62, 3, 'var(--danger)') + '<circle cx="' + c + '" cy="' + c + '" r="5" fill="var(--ink)"/>';
      var mm = m < 10 ? '0' + m : m, hh = h < 10 ? '0' + h : h;
      el.querySelector('.out').innerHTML = '<svg class="fig" viewBox="0 0 180 180" style="max-width:200px">' + s + '</svg><p class="big">Pukul ' + hh + '.' + mm + ' → sudut terkecil ' + fmt(d) + '°</p>' +
        (m === 0 ? '<p class="cap">Jarum pendek di angka ' + h + ', jarum panjang di angka 12. Jaraknya ' + Math.min(h % 12, 12 - h % 12) + ' angka × 30° = ' + fmt(d) + '°.</p>' : '<p class="cap">Saat menit tidak nol, jarum pendek ikut bergeser 0,5° setiap menit.</p>');
    });
  };

  W.diagram = function (el) {
    var nm = ['Apel', 'Jeruk', 'Mangga', 'Pisang'], v = [4, 7, 5, 3];
    el.innerHTML = '<div class="ctl"></div><div class="out"></div>';
    function draw() {
      el.querySelector('.ctl').innerHTML = nm.map(function (n, i) { return '<div class="pm"><span>' + n + '</span><button data-i="' + i + '" data-d="-1">−</button><b>' + v[i] + '</b><button data-i="' + i + '" data-d="1">+</button></div>'; }).join('');
      el.querySelectorAll('[data-i]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.i; v[i] = Math.max(0, Math.min(10, v[i] + +b.dataset.d)); draw(); }; });
      var tot = v.reduce(function (a, b) { return a + b; }, 0);
      el.querySelector('.out').innerHTML = barChart(nm, v, { max: 10, step: 2, ylabel: 'Banyak murid' }) +
        pikto('Buah Kesukaan', nm.map(function (n, i) { return [n, v[i]]; }), '🙂', '1 murid') + '<p>Jumlah seluruhnya = <b>' + tot + ' murid</b></p>';
    }
    draw();
  };

  /* ---------- BAHASA INDONESIA ---------- */
  function quizList(el, items, labels) {
    el.innerHTML = items.map(function (it, i) {
      return '<div class="qi"><p>' + it[0] + '</p><div class="seg">' + (labels || it[1]).map(function (l, j) { return '<button data-q="' + i + '" data-a="' + j + '">' + l + '</button>'; }).join('') + '</div><div class="fb"></div></div>';
    }).join('') + '<p class="skor"></p>';
    var ok = 0, done = 0;
    el.querySelectorAll('[data-q]').forEach(function (b) {
      b.onclick = function () {
        var i = +b.dataset.q, box = b.closest('.qi'); if (box.dataset.done) return; box.dataset.done = 1; done++;
        var right = +b.dataset.a === items[i][2]; if (right) ok++;
        b.classList.add(right ? 'good' : 'bad');
        box.querySelectorAll('button')[items[i][2]].classList.add('good');
        box.querySelector('.fb').innerHTML = (right ? '✅ Tepat! ' : '❌ Belum tepat. ') + (items[i][3] || '');
        if (done === items.length) el.querySelector('.skor').innerHTML = '🎉 Skor kamu: <b>' + ok + ' / ' + items.length + '</b>';
      };
    });
  }

  W.faktaopini = function (el) {
    quizList(el, [
      ['Komodo hidup di Pulau Komodo, Rinca, dan Flores.', 0, 0, 'Dapat dibuktikan → fakta.'],
      ['Komodo adalah hewan yang paling menakutkan.', 0, 1, 'Kata "paling menakutkan" adalah pendapat.'],
      ['Menurut saya, sarapan nasi lebih enak daripada roti.', 0, 1, 'Ada kata "menurut saya" → opini.'],
      ['Hari Pendidikan Nasional diperingati setiap 2 Mei.', 0, 0, 'Dapat dibuktikan → fakta.'],
      ['Pemandangan sawah di desa itu sangat indah.', 0, 1, '"Indah" adalah penilaian pribadi → opini.'],
      ['Satu pekan terdiri atas tujuh hari.', 0, 0, 'Kenyataan yang pasti → fakta.']
    ], ['Fakta', 'Opini']);
  };

  W.kosakata = function (el) {
    quizList(el, [
      ['"Para <b>nelayan</b> berangkat melaut sebelum subuh." Nelayan artinya ....', ['orang yang menangkap ikan', 'orang yang menanam padi', 'orang yang berjualan sayur'], 0, 'Petunjuk: "berangkat melaut".'],
      ['"Tanah itu menjadi <b>gembur</b> setelah diberi kompos." Gembur artinya ....', ['keras dan kering', 'lunak dan mudah diolah', 'basah dan berlumpur'], 1, 'Kompos membuat tanah subur dan mudah ditanami.'],
      ['"Rusa menjadi <b>mangsa</b> komodo." Mangsa artinya ....', ['teman bermain', 'hewan yang diburu untuk dimakan', 'tempat tinggal'], 1, 'Komodo pemakan daging yang memburu rusa.']
    ]);
  };

  W.ungkapan = function (el) {
    var U = [['ringan tangan', 'suka menolong'], ['besar kepala', 'sombong'], ['buah tangan', 'oleh-oleh'], ['diam seribu bahasa', 'diam sama sekali, tidak berbicara'], ['banting tulang', 'bekerja keras'], ['buah hati', 'anak yang disayangi'],
      ['kambing hitam', 'orang yang dipersalahkan'], ['panjang tangan', 'suka mencuri'], ['naik daun', 'sedang terkenal'], ['dengan tangan terbuka', 'dengan senang hati'], ['meja hijau', 'pengadilan'], ['rendah hati', 'tidak sombong']];
    el.innerHTML = '<div class="flips">' + U.map(function (u) { return '<button class="flip"><span class="f1">' + u[0] + '</span><span class="f2">' + u[1] + '</span></button>'; }).join('') + '</div>';
    el.querySelectorAll('.flip').forEach(function (b) { b.onclick = function () { b.classList.toggle('open'); }; });
  };

  W.idepokok = function (el) {
    var P = [
      { s: ['Hutan mangrove sangat bermanfaat bagi lingkungan.', 'Akar-akarnya menahan ombak besar.', 'Pantai pun tidak mudah terkikis.', 'Hutan mangrove juga menjadi rumah bagi banyak hewan.'], k: 0, e: 'Kalimat pertama berisi gagasan umum. Kalimat lain menjelaskan manfaat-manfaatnya.' },
      { s: ['Rina selalu bangun pukul lima pagi.', 'Ia merapikan tempat tidurnya sendiri.', 'Setelah itu, ia membantu ibu menyapu halaman.', 'Rina memang anak yang rajin.'], k: 3, e: 'Kalimat terakhir menyimpulkan contoh-contoh sebelumnya. Paragraf ini berpola induktif (kalimat utama di akhir).' }];
    el.innerHTML = P.map(function (p, i) { return '<div class="para" data-p="' + i + '">' + p.s.map(function (s, j) { return '<span class="sent" data-j="' + j + '">' + s + '</span> '; }).join('') + '<div class="fb"></div></div>'; }).join('');
    el.querySelectorAll('.sent').forEach(function (s) {
      s.onclick = function () {
        var box = s.closest('.para'), p = P[+box.dataset.p], ok = +s.dataset.j === p.k;
        box.querySelectorAll('.sent').forEach(function (x) { x.classList.remove('good', 'bad'); });
        s.classList.add(ok ? 'good' : 'bad');
        box.querySelector('.fb').innerHTML = ok ? '✅ Tepat! ' + p.e : '❌ Coba lagi. Cari kalimat yang paling umum dan dijelaskan oleh kalimat lain.';
      };
    });
  };

  W.urut = function (el) {
    var benar = ['Siapkan ember berlubang.', 'Potong sampah dapur kecil-kecil.', 'Masukkan sampah, tutup dengan tanah.', 'Siram sedikit air.', 'Aduk seminggu sekali.'];
    var cur = [2, 0, 4, 1, 3];
    function draw(msg) {
      el.innerHTML = '<p class="cap">Susun langkah membuat kompos dengan tombol ▲ ▼</p>' + cur.map(function (i, p) {
        return '<div class="urut-i"><span>' + (p + 1) + '. ' + benar[i] + '</span><button data-u="' + p + '">▲</button><button data-d="' + p + '">▼</button></div>';
      }).join('') + '<button class="btn-s" data-cek>Periksa</button><div class="fb">' + (msg || '') + '</div>';
      el.querySelectorAll('[data-u]').forEach(function (b) { b.onclick = function () { var p = +b.dataset.u; if (p > 0) { var t = cur[p]; cur[p] = cur[p - 1]; cur[p - 1] = t; } draw(); }; });
      el.querySelectorAll('[data-d]').forEach(function (b) { b.onclick = function () { var p = +b.dataset.d; if (p < cur.length - 1) { var t = cur[p]; cur[p] = cur[p + 1]; cur[p + 1] = t; } draw(); }; });
      el.querySelector('[data-cek]').onclick = function () {
        var ok = cur.every(function (v, i) { return v === i; });
        draw(ok ? '✅ Hebat! Urutannya sudah benar.' : '❌ Belum tepat. Perhatikan kata pertama, kedua, ketiga, keempat, terakhir.');
      };
    }
    draw();
  };

  window.mountWidgets = function (root) {
    root.querySelectorAll('.w[data-w]').forEach(function (el) {
      if (el.dataset.mounted) return; el.dataset.mounted = 1;
      var name = el.dataset.w, f = W[name]; if (!f) return;
      var body = document.createElement('div'); body.className = 'w-body';
      el.innerHTML = '<div class="w-head">🧩 Alat Peraga: ' + (WIDGET_TITLE[name] || name) + '</div>';
      el.appendChild(body); f(body);
    });
  };
})();
