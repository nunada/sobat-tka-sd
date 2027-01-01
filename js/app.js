/* Sobat TKA SD — logika aplikasi (offline, tanpa library). */
(function () {
  'use strict';

  /* ================= KONFIGURASI TRY OUT ================= */
  var TO = {
    mtk: { nama: 'Matematika', n: 30, menit: 75, kisi: [['Bilangan', 12], ['Geometri dan Pengukuran', 12], ['Data', 6]] },
    bind: { nama: 'Bahasa Indonesia', n: 30, menit: 75 }
  };
  var BIND_TEXTS_PER_TYPE = 3;
  var MAPEL = { mtk: 'Matematika', bind: 'Bahasa Indonesia' };
  var BENTUK = { pg: 'Pilihan Ganda', mcma: 'PG Kompleks (pilih lebih dari satu)', kat: 'PG Kompleks (kategori)' };
  var WIDGET_BY_TP = { m1: 'pecahan', m2: 'persen', m3: 'taksir', m4: 'opPecahan', m5: 'kpk', m7: 'kubus', m8: 'tangga', m9: 'kecepatan', m10: 'luas', m11: 'volume', m12: 'sudut', m13: 'diagram', m14: 'diagram', b6: 'ungkapan' };

  /* ================= DATA ================= */
  var QMAP = {}, MTK = [], BIND = [];
  BANK_MTK.forEach(function (q) { q.mapel = 'mtk'; QMAP[q.id] = q; MTK.push(q); });
  BANK_BIND.forEach(function (t) {
    t.soal.forEach(function (q, i) { q.id = t.id + '-' + (i + 1); q.mapel = 'bind'; q.teks = t; q.el = q.komp; QMAP[q.id] = q; BIND.push(q); });
  });
  var MAT = {}; MATERI.forEach(function (m) { MAT[m.id] = m; });

  var BIND_TO = BANK_BIND.filter(function (t) {
    if (t.soal.length !== TO.bind.n / (2 * BIND_TEXTS_PER_TYPE)) return false;
    // Puisi dikecualikan dari panjang 150–200 kata (Perkaban 047/H/AN/2025, hlm. 9).
    if (t.ket === 'Puisi') return true;
    var words = t.teks.replace(/<[^>]+>/g, ' ').match(/[A-Za-zÀ-ÖØ-öø-ÿ0-9]+(?:[-’'][A-Za-zÀ-ÖØ-öø-ÿ0-9]+)*/g) || [];
    return words.length >= 150 && words.length <= 200;
  });

  /* ================= PENYIMPANAN ================= */
  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ================= UTIL ================= */
  var $app = document.getElementById('app'), $title = document.getElementById('title'), $back = document.getElementById('back');
  var timerId = null;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function go(h) { location.hash = h; }
  function letter(i) { return 'ABCDE'[i]; }
  function page(title, html, backTo) {
    $title.textContent = title;
    $back.style.visibility = backTo === null ? 'hidden' : 'visible';
    $back.onclick = function () {
      var sheet = document.getElementById('ov');
      if (sheet && !sheet.hidden) sheet.hidden = true;
      else if (backTo) go(backTo);
      else history.back();
    };
    $app.innerHTML = html; window.scrollTo(0, 0);
    if (window.mountWidgets) mountWidgets($app);
  }
  function emptyAns(q) { return q.t === 'pg' ? null : q.t === 'mcma' ? [] : q.o.map(function () { return null; }); }
  function answered(q, a) {
    if (a == null) return false;
    if (q.t === 'pg') return true;
    if (q.t === 'mcma') return a.length > 0;
    return a.length === q.o.length && a.every(function (x) { return x != null; });
  }
  function correct(q, a) {
    if (!answered(q, a)) return false;
    if (q.t === 'pg') return a === q.k;
    if (q.t === 'mcma') return a.slice().sort().join() === q.k.slice().sort().join();
    return a.every(function (x, i) { return x === q.k[i]; });
  }
  function kunciText(q) {
    if (q.t === 'pg') return letter(q.k);
    if (q.t === 'mcma') return 'Pernyataan ' + q.k.map(function (i) { return i + 1; }).join(', ');
    var lab = q.lab || ['Benar', 'Salah'];
    return q.k.map(function (v, i) { return (i + 1) + ') ' + lab[v]; }).join(' &nbsp; ');
  }

  /* ================= RENDER SOAL ================= */
  // mode: 'jawab' (bisa diubah) | 'ulas' (tampilkan benar/salah)
  function renderSoal(q, a, mode) {
    var h = '<div class="meta">' +
      (q.mapel === 'mtk' ? '<span class="tag t1">' + q.el + '</span><span class="tag">' + q.lv + '</span>' : '<span class="tag t1">' + q.komp + '</span>') +
      '<span class="tag t2">' + BENTUK[q.t] + '</span></div>';
    if (q.teks) {
      h += '<details class="teks"' + (mode === 'jawab' ? ' open' : '') + '><summary>📄 ' + q.teks.jenis + ': <b>' + q.teks.judul + '</b></summary>' +
        '<div class="teks-in"><h4>' + q.teks.judul + '</h4>' + q.teks.teks + '</div></details>';
    }
    h += '<div class="q">' + q.q + '</div>';
    var ul = mode === 'ulas';
    if (q.t === 'pg' || q.t === 'mcma') {
      h += '<div class="opts ' + q.t + '">';
      q.o.forEach(function (o, i) {
        var sel = q.t === 'pg' ? a === i : (a || []).indexOf(i) >= 0;
        var key = q.t === 'pg' ? q.k === i : q.k.indexOf(i) >= 0, cls = sel ? ' sel' : '';
        if (ul) cls += key ? ' key' : sel ? ' wrong' : '';
        h += '<button class="opt' + cls + '" data-o="' + i + '" aria-pressed="' + sel + '"' + (ul ? ' disabled' : '') + '><span class="lt">' + (q.t === 'pg' ? letter(i) : (sel ? '☑' : '☐')) + '</span><span class="ot">' + o + '</span>' +
          (ul && key ? '<span class="mk">✔</span>' : ul && sel ? '<span class="mk">✘</span>' : '') + '</button>';
      });
      h += '</div>';
    } else {
      var lab = q.lab || ['Benar', 'Salah'];
      h += '<table class="kat"><tr><th>Pernyataan</th><th>' + lab[0] + '</th><th>' + lab[1] + '</th></tr>';
      q.o.forEach(function (o, i) {
        h += '<tr' + (ul && a && a[i] != null ? (a[i] === q.k[i] ? ' class="rok"' : ' class="rno"') : '') + '><td>' + o + '</td>';
        [0, 1].forEach(function (v) {
          var sel = a && a[i] === v, key = q.k[i] === v;
          h += '<td><button class="rad' + (sel ? ' sel' : '') + (ul && key ? ' key' : '') + '" data-r="' + i + '" data-v="' + v + '" aria-label="Pernyataan ' + (i + 1) + ': ' + lab[v] + '" aria-pressed="' + !!sel + '"' + (ul ? ' disabled' : '') + '>' + (sel ? '●' : '○') + '</button></td>';
        });
        h += '</tr>';
      });
      h += '</table>';
    }
    return h;
  }
  function bindSoal(root, q, getA, setA) {
    root.querySelectorAll('.opt[data-o]').forEach(function (b) {
      b.onclick = function () {
        var i = +b.dataset.o, a = getA();
        if (q.t === 'pg') a = i;
        else { a = (a || []).slice(); var p = a.indexOf(i); if (p >= 0) a.splice(p, 1); else a.push(i); }
        setA(a);
      };
    });
    root.querySelectorAll('.rad[data-r]').forEach(function (b) {
      b.onclick = function () { var a = (getA() || emptyAns(q)).slice(); a[+b.dataset.r] = +b.dataset.v; setA(a); };
    });
  }
  function pembahasan(q, a, showStatus) {
    var ok = correct(q, a), w = q.w || WIDGET_BY_TP[q.tp];
    return '<div class="pemb">' +
      (showStatus ? '<div class="status ' + (ok ? 'ok' : answered(q, a) ? 'no' : 'none') + '">' + (ok ? '🎉 Jawabanmu benar!' : answered(q, a) ? '😅 Jawabanmu belum tepat.' : '⚪ Jawaban soal ini belum lengkap.') + '</div>' : '') +
      '<p><b>Kunci jawaban:</b> ' + kunciText(q) + '</p><div class="pb-title">📝 Pembahasan</div><div class="pb">' + q.p + '</div>' +
      (w ? '<details class="wd"><summary>🧩 Coba dengan alat peraga interaktif</summary><div class="w" data-w="' + w + '"></div></details>' : '') +
      (q.sub ? '<p class="cap">' + (q.mapel === 'mtk' ? 'Sub-elemen' : 'Subkompetensi') + ': ' + q.sub + '</p>' : '') + '</div>';
  }
  function mountLazy(root) {
    root.querySelectorAll('details.wd').forEach(function (d) { d.addEventListener('toggle', function () { if (d.open) mountWidgets(d); }); });
  }

  /* ================= HALAMAN: BERANDA ================= */
  function home() {
    var act = load('tka_to_active', null), hist = load('tka_hist', []), done = load('tka_done', {});
    var nDone = Object.keys(done).length, nOk = Object.keys(done).filter(function (k) { return done[k]; }).length;
    var last = hist[hist.length - 1];
    page('Sobat TKA SD', '<div class="hero"><div class="hero-t">Halo, Sobat! 👋</div><div class="hero-s">Yuk, siapkan diri menghadapi <b>Tes Kemampuan Akademik</b> SD dengan belajar sedikit demi sedikit setiap hari.</div></div>' +
      (act ? '<button class="banner" data-go="#/tryout/run">⏱️ Try Out ' + MAPEL[act.mapel] + ' sedang berjalan. <b>Lanjutkan →</b></button>' : '') +
      '<div class="menu">' +
      '<button class="mcard c1" data-go="#/materi"><span class="mi">📘</span><span><b>Materi</b><small>Rangkuman, gambar, dan alat peraga interaktif</small></span></button>' +
      '<button class="mcard c2" data-go="#/tryout"><span class="mi">⏱️</span><span><b>Try Out</b><small>30 soal dalam 75 menit per mata uji</small></span></button>' +
      '<button class="mcard c3" data-go="#/bank"><span class="mi">📝</span><span><b>Bank Soal &amp; Pembahasan</b><small>' + (MTK.length + BIND.length) + ' soal lengkap dengan pembahasan</small></span></button>' +
      '</div>' +
      '<div class="stats"><div><b>' + nDone + '</b><small>soal dilatih</small></div><div><b>' + nOk + '</b><small>dijawab benar</small></div><div><b>' + (last ? last.nilai : '–') + '</b><small>nilai try out terakhir</small></div></div>' +
      '<div class="menu2"><button class="mini" data-go="#/info">ℹ️ Kenali TKA SD</button><button class="mini" data-go="#/riwayat">📊 Riwayat Nilai</button></div>' +
      '<p class="foot">Disusun mengacu pada Peraturan Kepala BSKAP Nomor 047/H/AN/2025 tentang Kerangka Asesmen TKA SD/MI dan SMP/MTs.</p>', null);
    bindGo();
  }
  function bindGo() { $app.querySelectorAll('[data-go]').forEach(function (b) { b.onclick = function () { go(b.dataset.go); }; }); }

  /* ================= HALAMAN: INFO TKA ================= */
  function info() {
    var demo = [QMAP['B03'], QMAP['B22'], QMAP['G19']];
    page('Kenali TKA SD', '<div class="card"><h3>Apa itu TKA?</h3><p><b>Tes Kemampuan Akademik (TKA)</b> adalah tes terstandar untuk mengukur capaian akademik murid. TKA <b>bukan</b> penentu kelulusan, tetapi hasilnya dapat dipakai, misalnya, untuk seleksi jenjang berikutnya.</p></div>' +
      '<div class="card"><h3>Mata uji TKA SD/MI</h3>' + tabel(['Mata uji', 'Yang diuji'], [
        ['<b>Bahasa Indonesia</b>', 'Keterampilan <b>membaca</b> teks informasi dan teks fiksi. Kompetensi: Pemahaman Tekstual, Pemahaman Inferensial, Evaluasi dan Apresiasi.'],
        ['<b>Matematika</b>', 'Elemen <b>Bilangan</b>, <b>Geometri dan Pengukuran</b>, serta <b>Data</b>. Level kognitif: Pengetahuan dan Pemahaman, Aplikasi, Penalaran.']]) + '</div>' +
      '<div class="card"><h3>Jenis dan bentuk soal</h3><p><b>Soal tunggal</b> berdiri sendiri. <b>Soal grup</b> adalah beberapa soal untuk satu stimulus (misalnya satu teks bacaan).</p>' +
      '<ol><li><b>Pilihan ganda sederhana</b> — pilih <b>satu</b> jawaban benar.</li><li><b>Pilihan ganda kompleks MCMA</b> — jawaban benar <b>lebih dari satu</b>, pilih semuanya.</li><li><b>Pilihan ganda kompleks kategori</b> — tentukan setiap pernyataan, misalnya <b>Benar/Salah</b> atau <b>Sesuai/Tidak Sesuai</b>.</li></ol>' +
      '<p><b>Coba langsung ketiga bentuk soal di bawah ini:</b></p>' +
      demo.map(function (q, i) { return '<div class="demo" data-i="' + i + '"></div>'; }).join('') + '</div>' +
      '<div class="card"><h3>Try Out di aplikasi ini</h3><ul><li>Setiap mata uji: <b>30 soal</b>, waktu <b>75 menit</b>.</li><li>Soal Matematika diambil acak dari bank soal dengan kisi-kisi: Bilangan 12, Geometri dan Pengukuran 12, Data 6 soal.</li><li>Soal Bahasa Indonesia diambil acak dari 3 teks informasi dan 3 teks fiksi, masing-masing 5 soal.</li><li>Soal PG kompleks dinilai benar jika <b>semua</b> pilihannya tepat.</li></ul></div>', '#/');
    demo.forEach(function (q, i) {
      var box = $app.querySelector('.demo[data-i="' + i + '"]'), a = emptyAns(q), shown = false;
      function draw() {
        box.innerHTML = '<div class="demo-n">Contoh ' + (i + 1) + ': ' + BENTUK[q.t] + '</div>' + renderSoal(q, a, shown ? 'ulas' : 'jawab') +
          (shown ? pembahasan(q, a, true) : '<button class="btn" data-cek' + (answered(q, a) ? '' : ' disabled') + '>Periksa Jawaban</button>');
        bindSoal(box, q, function () { return a; }, function (v) { a = v; draw(); });
        var c = box.querySelector('[data-cek]'); if (c) c.onclick = function () { shown = true; draw(); };
        mountLazy(box);
      }
      draw();
    });
  }

  /* ================= HALAMAN: MATERI ================= */
  function materiList(m) {
    m = m || load('tka_tab', 'mtk');
    save('tka_tab', m);
    var list = MATERI.filter(function (x) { return x.mapel === m; }), el = '';
    var h = tabs(m, '#/materi/') ;
    list.forEach(function (x) {
      if (x.el !== el) { el = x.el; h += '<div class="sec">' + el + '</div>'; }
      h += '<button class="li" data-go="#/m/' + x.id + '"><span class="li-i">' + x.ikon + '</span><span class="li-t">' + x.judul + '</span><span class="chev">›</span></button>';
    });
    page('Materi', h, '#/'); bindGo();
  }
  function tabs(m, base) {
    return '<div class="tabs"><button class="' + (m === 'mtk' ? 'on' : '') + '" data-go="' + base + 'mtk">🔢 Matematika</button><button class="' + (m === 'bind' ? 'on' : '') + '" data-go="' + base + 'bind">📚 Bahasa Indonesia</button></div>';
  }
  function materiDetail(id) {
    var m = MAT[id]; if (!m) return go('#/materi');
    var list = MATERI.filter(function (x) { return x.mapel === m.mapel; }), i = list.indexOf(m);
    var pool = (m.mapel === 'mtk' ? MTK : BIND).filter(function (q) { return q.tp === id; });
    page(m.judul, '<div class="mat-head"><span>' + m.ikon + '</span><div><small>' + MAPEL[m.mapel] + ' · ' + m.el + '</small><h2>' + m.judul + '</h2></div></div>' +
      '<div class="materi">' + m.isi + '</div>' +
      (pool.length ? '<button class="btn big" data-go="#/latih/t/' + m.mapel + '/' + id + '/0">✍️ Latihan soal topik ini (' + pool.length + ' soal)</button>' : '') +
      '<div class="navrow">' + (i > 0 ? '<button class="btn-o" data-go="#/m/' + list[i - 1].id + '">‹ Sebelumnya</button>' : '<span></span>') +
      (i < list.length - 1 ? '<button class="btn-o" data-go="#/m/' + list[i + 1].id + '">Berikutnya ›</button>' : '<span></span>') + '</div>', '#/materi/' + m.mapel);
    bindGo();
  }

  /* ================= HALAMAN: BANK SOAL ================= */
  function bankList(m) {
    m = m || load('tka_tab', 'mtk'); save('tka_tab', m);
    var done = load('tka_done', {}), h = tabs(m, '#/bank/');
    function prog(pool) {
      var d = pool.filter(function (q) { return q.id in done; }).length, ok = pool.filter(function (q) { return done[q.id]; }).length;
      return '<span class="prog"><i style="width:' + Math.round(d / pool.length * 100) + '%"></i></span><small>' + ok + ' benar · ' + d + '/' + pool.length + ' dikerjakan</small>';
    }
    if (m === 'mtk') {
      h += '<button class="btn" data-go="#/latih/acak/mtk/' + Date.now() + '/0">🎲 Latihan acak 10 soal</button>';
      var el = '';
      MATERI.filter(function (x) { return x.mapel === 'mtk'; }).forEach(function (x) {
        var pool = MTK.filter(function (q) { return q.tp === x.id; }); if (!pool.length) return;
        if (x.el !== el) { el = x.el; h += '<div class="sec">' + el + '</div>'; }
        h += '<button class="li" data-go="#/latih/t/mtk/' + x.id + '/0"><span class="li-i">' + x.ikon + '</span><span class="li-t">' + x.judul + prog(pool) + '</span><span class="chev">›</span></button>';
      });
    } else {
      h += '<div class="sec">Latihan per teks bacaan</div>';
      BANK_BIND.forEach(function (t) {
        var pool = BIND.filter(function (q) { return q.teks === t; });
        h += '<button class="li" data-go="#/latih/x/bind/' + t.id + '/0"><span class="li-i">' + (t.jenis === 'Teks Fiksi' ? '📚' : '📰') + '</span><span class="li-t">' + t.judul + '<small class="sm">' + t.ket + '</small>' + prog(pool) + '</span><span class="chev">›</span></button>';
      });
      h += '<div class="sec">Latihan per jenis kemampuan</div>';
      MATERI.filter(function (x) { return x.mapel === 'bind'; }).forEach(function (x) {
        var pool = BIND.filter(function (q) { return q.tp === x.id; }); if (!pool.length) return;
        h += '<button class="li" data-go="#/latih/t/bind/' + x.id + '/0"><span class="li-i">' + x.ikon + '</span><span class="li-t">' + x.judul + prog(pool) + '</span><span class="chev">›</span></button>';
      });
    }
    page('Bank Soal & Pembahasan', h, '#/'); bindGo();
  }

  var ACAK = null;
  function latih(kind, m, key, idx) {
    var pool, title, back = '#/bank/' + m;
    if (kind === 't') { pool = (m === 'mtk' ? MTK : BIND).filter(function (q) { return q.tp === key; }); title = (MAT[key] || {}).judul || 'Latihan'; }
    else if (kind === 'x') { pool = BIND.filter(function (q) { return q.teks.id === key; }); title = pool.length ? pool[0].teks.judul : 'Latihan'; }
    else { if (!ACAK || ACAK.key !== key) ACAK = { key: key, ids: shuffle(MTK).slice(0, 10).map(function (q) { return q.id; }) }; pool = ACAK.ids.map(function (id) { return QMAP[id]; }); title = 'Latihan Acak'; }
    if (!pool.length) return go(back);
    idx = Math.max(0, Math.min(pool.length - 1, +idx || 0));
    var q = pool[idx], a = emptyAns(q), shown = false, base = '#/latih/' + kind + '/' + m + '/' + key + '/';
    var done = load('tka_done', {});
    function draw() {
      var dots = pool.map(function (p, i) { var c = p.id in done ? (done[p.id] ? 'ok' : 'no') : ''; return '<button class="dot ' + c + (i === idx ? ' cur' : '') + '" data-go="' + base + i + '">' + (i + 1) + '</button>'; }).join('');
      page(title, '<div class="dots">' + dots + '</div><div class="card soal">' + '<div class="num">Soal ' + (idx + 1) + ' dari ' + pool.length + '</div>' +
        renderSoal(q, a, shown ? 'ulas' : 'jawab') +
        (shown ? pembahasan(q, a, true) : '<div class="row2"><button class="btn" data-cek' + (answered(q, a) ? '' : ' disabled') + '>Periksa Jawaban</button><button class="btn-o" data-lihat>Lihat pembahasan</button></div>') +
        '</div><div class="navrow">' + (idx > 0 ? '<button class="btn-o" data-go="' + base + (idx - 1) + '">‹ Sebelumnya</button>' : '<span></span>') +
        (idx < pool.length - 1 ? '<button class="btn" data-go="' + base + (idx + 1) + '">Berikutnya ›</button>' : '<button class="btn" data-go="' + back + '">Selesai ✔</button>') + '</div>', back);
      bindGo();
      bindSoal($app, q, function () { return a; }, function (v) { a = v; var y = window.scrollY; draw(); window.scrollTo(0, y); });
      var c = $app.querySelector('[data-cek]'); if (c) c.onclick = function () { shown = true; done[q.id] = correct(q, a); save('tka_done', done); var y = window.scrollY; draw(); window.scrollTo(0, y); };
      var l = $app.querySelector('[data-lihat]'); if (l) l.onclick = function () { shown = true; var y = window.scrollY; draw(); window.scrollTo(0, y); };
      mountLazy($app);
    }
    draw();
  }

  /* ================= HALAMAN: TRY OUT ================= */
  function tryoutHome() {
    var act = load('tka_to_active', null), hist = load('tka_hist', []);
    var h = '<div class="card"><h3>Simulasi Try Out TKA SD</h3><p>Soal diambil acak dari bank soal sesuai kerangka asesmen. Setiap mengulang, soalnya bisa berbeda!</p></div>';
    if (act) h += '<button class="banner" data-go="#/tryout/run">⏱️ Try Out ' + MAPEL[act.mapel] + ' sedang berjalan. <b>Lanjutkan →</b></button>';
    ['mtk', 'bind'].forEach(function (m) {
      var c = TO[m], best = hist.filter(function (x) { return x.mapel === m; }).reduce(function (b, x) { return Math.max(b, x.nilai); }, -1);
      h += '<div class="card to"><div class="to-h"><span class="mi">' + (m === 'mtk' ? '🔢' : '📚') + '</span><div><b>' + c.nama + '</b><small>' + c.n + ' soal · ' + c.menit + ' menit</small></div></div>' +
        (m === 'mtk' ? '<p class="cap">Bilangan 12 · Geometri dan Pengukuran 12 · Data 6</p>' : '<p class="cap">3 teks informasi dan 3 teks fiksi, masing-masing 5 soal</p>') +
        (best >= 0 ? '<p class="cap">Nilai terbaikmu: <b>' + best + '</b></p>' : '') +
        '<button class="btn big" data-start="' + m + '"' + (act ? ' disabled' : '') + '>Mulai Try Out ' + c.nama + '</button></div>';
    });
    h += '<div class="card"><h3>Petunjuk</h3><ul><li>Kerjakan dengan tenang. Waktu berjalan terus walaupun aplikasi ditutup.</li><li>Tandai <b>Ragu-ragu</b> pada soal yang ingin kamu periksa lagi.</li><li>Ketuk <b>Daftar Soal</b> untuk melompat ke nomor tertentu.</li><li>Setelah selesai, kamu bisa melihat nilai dan pembahasan setiap soal.</li></ul></div>';
    page('Try Out', h, '#/'); bindGo();
    $app.querySelectorAll('[data-start]').forEach(function (b) { b.onclick = function () { startTO(b.dataset.start); }; });
  }
  function startTO(m) {
    var ids = [];
    if (m === 'mtk') {
      TO.mtk.kisi.forEach(function (k) { ids = ids.concat(shuffle(MTK.filter(function (q) { return q.el === k[0]; })).slice(0, k[1]).map(function (q) { return q.id; })); });
    } else {
      var texts = [];
      ['Teks Informasi', 'Teks Fiksi'].forEach(function (jenis) {
        var pool = BIND_TO.filter(function (t) { return t.jenis === jenis; });
        texts = texts.concat(shuffle(pool).slice(0, BIND_TEXTS_PER_TYPE));
      });
      shuffle(texts).forEach(function (t) {
        ids = ids.concat(t.soal.map(function (q) { return q.id; }));
      });
    }
    if (ids.length !== TO[m].n) {
      alert('Paket Try Out belum lengkap. Kamu masih bisa berlatih di Bank Soal.');
      return;
    }
    var now = Date.now();
    save('tka_to_active', { mapel: m, ids: ids, ans: {}, ragu: {}, cur: 0, start: now, end: now + TO[m].menit * 60000 });
    go('#/tryout/run');
  }
  function tryoutRun() {
    var S = load('tka_to_active', null); if (!S) return go('#/tryout');
    var q = QMAP[S.ids[S.cur]], a = S.ans[q.id] != null ? S.ans[q.id] : emptyAns(q);
    var nAns = S.ids.filter(function (id) { return answered(QMAP[id], S.ans[id]); }).length;
    var prevTeks = S.cur > 0 && QMAP[S.ids[S.cur - 1]].teks === q.teks && q.teks;
    page('Try Out ' + MAPEL[S.mapel],
      '<div class="tobar"><span class="timer" id="timer">--:--</span><span>Terjawab ' + nAns + '/' + S.ids.length + '</span><button class="btn-s" data-list>☰ Daftar Soal</button></div>' +
      '<div class="card soal"><div class="num">Soal nomor ' + (S.cur + 1) + '</div>' + (prevTeks ? '<p class="cap">📌 Soal ini masih memakai teks yang sama dengan soal sebelumnya.</p>' : '') + renderSoal(q, a, 'jawab') + '</div>' +
      '<div class="tonav"><button class="btn-o" data-prev' + (S.cur === 0 ? ' disabled' : '') + '>‹ Sebelumnya</button>' +
      '<button class="btn-ragu' + (S.ragu[q.id] ? ' on' : '') + '" data-ragu>' + (S.ragu[q.id] ? '☑' : '☐') + ' Ragu-ragu</button>' +
      (S.cur < S.ids.length - 1 ? '<button class="btn" data-next>Berikutnya ›</button>' : '<button class="btn finish" data-fin>Selesai ✔</button>') + '</div>' +
      '<div class="overlay" id="ov" hidden><div class="sheet"><div class="sheet-h"><b>Daftar Soal</b><button class="btn-s" data-close>✕</button></div><div class="grid-no">' +
      S.ids.map(function (id, i) { var qq = QMAP[id]; return '<button class="no' + (answered(qq, S.ans[id]) ? ' ans' : '') + (S.ragu[id] ? ' ragu' : '') + (i === S.cur ? ' cur' : '') + '" data-jump="' + i + '">' + (i + 1) + '</button>'; }).join('') +
      '</div><p class="legend"><span class="no ans">1</span> dijawab <span class="no ragu">1</span> ragu-ragu <span class="no">1</span> belum</p><button class="btn finish" data-fin>Selesai &amp; Kumpulkan</button></div></div>', '#/tryout');
    function persist() {
      if (Date.now() >= S.end) {
        finishTO(true);
        return false;
      }
      save('tka_to_active', S);
      return true;
    }
    bindSoal($app, q, function () { return a; }, function (v) { a = v; S.ans[q.id] = v; if (!persist()) return; var y = window.scrollY; tryoutRun(); window.scrollTo(0, y); });
    function move(i) { S.cur = i; if (persist()) tryoutRun(); }
    var p = $app.querySelector('[data-prev]'); if (p) p.onclick = function () { move(S.cur - 1); };
    var n = $app.querySelector('[data-next]'); if (n) n.onclick = function () { move(S.cur + 1); };
    $app.querySelector('[data-ragu]').onclick = function () { S.ragu[q.id] = !S.ragu[q.id]; if (!persist()) return; var y = window.scrollY; tryoutRun(); window.scrollTo(0, y); };
    var ov = document.getElementById('ov');
    $app.querySelector('[data-list]').onclick = function () { ov.hidden = false; };
    $app.querySelector('[data-close]').onclick = function () { ov.hidden = true; };
    ov.onclick = function (e) { if (e.target === ov) ov.hidden = true; };
    $app.querySelectorAll('[data-jump]').forEach(function (b) { b.onclick = function () { move(+b.dataset.jump); }; });
    $app.querySelectorAll('[data-fin]').forEach(function (b) {
      b.onclick = function () {
        var kosong = S.ids.length - S.ids.filter(function (id) { return answered(QMAP[id], S.ans[id]); }).length;
        var ragu = S.ids.filter(function (id) { return S.ragu[id]; }).length;
        if (confirm((kosong ? 'Masih ada ' + kosong + ' soal yang belum dijawab lengkap. ' : '') + (ragu ? 'Ada ' + ragu + ' soal ragu-ragu. ' : '') + 'Yakin ingin mengumpulkan Try Out?')) finishTO(false);
      };
    });
    tick(S.end);
  }
  function tick(end) {
    clearInterval(timerId);
    function upd() {
      var t = document.getElementById('timer'); if (!t) return clearInterval(timerId);
      var s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      t.textContent = '⏱ ' + String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
      t.classList.toggle('low', s < 300);
      if (s === 0) finishTO(true);
    }
    timerId = setInterval(upd, 250);
    upd();
  }
  function finishTO(auto) {
    clearInterval(timerId);
    var S = load('tka_to_active', null); if (!S) return go('#/tryout');
    var now = Date.now();
    var benar = S.ids.filter(function (id) { return correct(QMAP[id], S.ans[id]); }).length;
    var res = { mapel: S.mapel, ids: S.ids, ans: S.ans, benar: benar, total: S.ids.length, nilai: Math.round(benar / S.ids.length * 100),
      tgl: Math.min(now, S.end), durasi: Math.min(now, S.end) - S.start, auto: auto || now >= S.end };
    var hist = load('tka_hist', []); hist.push(res); save('tka_hist', hist.slice(-30));
    save('tka_to_active', null);
    location.replace('#/hasil/' + (load('tka_hist', []).length - 1));
  }
  function hasil(i) {
    var hist = load('tka_hist', []), R = hist[+i]; if (!R) return go('#/tryout');
    var groups = {}, order = [];
    R.ids.forEach(function (id) { var q = QMAP[id], g = q.el; if (!groups[g]) { groups[g] = [0, 0]; order.push(g); } groups[g][1]++; if (correct(q, R.ans[id])) groups[g][0]++; });
    var kosong = R.ids.filter(function (id) { return !answered(QMAP[id], R.ans[id]); }).length;
    var emo = R.nilai >= 85 ? '🏆' : R.nilai >= 70 ? '🌟' : R.nilai >= 50 ? '👍' : '💪';
    var pesan = R.nilai >= 85 ? 'Luar biasa! Pertahankan!' : R.nilai >= 70 ? 'Bagus sekali! Sedikit lagi sempurna.' : R.nilai >= 50 ? 'Lumayan! Pelajari lagi pembahasannya, ya.' : 'Jangan menyerah! Ulangi materi dan coba lagi.';
    var mnt = Math.round(R.durasi / 60000);
    page('Hasil Try Out', '<div class="score"><div class="emo">' + emo + '</div><div class="nilai">' + R.nilai + '</div><div>' + MAPEL[R.mapel] + '</div><p>' + pesan + '</p>' +
      '<div class="stats"><div><b>' + R.benar + '</b><small>benar</small></div><div><b>' + (R.total - R.benar - kosong) + '</b><small>salah</small></div><div><b>' + kosong + '</b><small>belum lengkap</small></div><div><b>' + mnt + '</b><small>menit</small></div></div>' +
      (R.auto ? '<p class="cap">Dikumpulkan otomatis karena waktu habis.</p>' : '') + '</div>' +
      '<div class="card"><h3>Hasil per ' + (R.mapel === 'mtk' ? 'elemen' : 'kompetensi') + '</h3>' + order.map(function (g) {
        var v = groups[g], pc = Math.round(v[0] / v[1] * 100);
        return '<div class="gbar"><div class="gl"><span>' + g + '</span><b>' + v[0] + '/' + v[1] + '</b></div><span class="prog"><i style="width:' + pc + '%;background:' + (pc >= 70 ? 'var(--ok)' : pc >= 50 ? 'var(--warn)' : 'var(--danger)') + '"></i></span></div>';
      }).join('') + '</div>' +
      '<div class="card"><h3>Pembahasan</h3><p class="cap">Ketuk nomor soal untuk melihat jawaban dan pembahasan.</p><div class="grid-no">' +
      R.ids.map(function (id, k) { var q = QMAP[id], c = correct(q, R.ans[id]) ? 'okk' : answered(q, R.ans[id]) ? 'bad' : 'emp'; return '<button class="no ' + c + '" data-go="#/ulas/' + i + '/' + k + '">' + (k + 1) + '</button>'; }).join('') +
      '</div><p class="legend"><span class="no okk">1</span> benar <span class="no bad">1</span> salah <span class="no emp">1</span> belum lengkap</p></div>' +
      '<div class="row2"><button class="btn" data-go="#/tryout">Try Out Lagi</button><button class="btn-o" data-go="#/">Beranda</button></div>', '#/tryout');
    bindGo();
  }
  function ulas(i, k) {
    var R = load('tka_hist', [])[+i]; if (!R) return go('#/tryout');
    k = Math.max(0, Math.min(R.ids.length - 1, +k));
    var q = QMAP[R.ids[k]], a = R.ans[q.id];
    page('Pembahasan No. ' + (k + 1), '<div class="card soal"><div class="num">Soal nomor ' + (k + 1) + '</div>' + renderSoal(q, a, 'ulas') + pembahasan(q, a, true) + '</div>' +
      '<div class="navrow">' + (k > 0 ? '<button class="btn-o" data-go="#/ulas/' + i + '/' + (k - 1) + '">‹ No. ' + k + '</button>' : '<span></span>') +
      (k < R.ids.length - 1 ? '<button class="btn" data-go="#/ulas/' + i + '/' + (k + 1) + '">No. ' + (k + 2) + ' ›</button>' : '<button class="btn" data-go="#/hasil/' + i + '">Kembali ke Hasil</button>') + '</div>', '#/hasil/' + i);
    bindGo(); mountLazy($app);
  }

  /* ================= HALAMAN: RIWAYAT ================= */
  function riwayat() {
    var hist = load('tka_hist', []);
    var h = hist.length ? '' : '<div class="card"><p>Belum ada riwayat. Ayo kerjakan Try Out pertamamu!</p><button class="btn" data-go="#/tryout">Mulai Try Out</button></div>';
    ['mtk', 'bind'].forEach(function (m) {
      var L = hist.map(function (x, i) { return [x, i]; }).filter(function (x) { return x[0].mapel === m; });
      if (!L.length) return;
      h += '<div class="card"><h3>' + MAPEL[m] + '</h3>' + barChart(L.slice(-8).map(function (x, j) { return '#' + (j + 1); }), L.slice(-8).map(function (x) { return x[0].nilai; }), { max: 100, step: 20, ylabel: 'Nilai' }) +
        L.slice().reverse().map(function (x) {
          var d = new Date(x[0].tgl);
          return '<button class="li" data-go="#/hasil/' + x[1] + '"><span class="li-i">' + (x[0].nilai >= 70 ? '🌟' : '📄') + '</span><span class="li-t">Nilai <b>' + x[0].nilai + '</b> · ' + x[0].benar + '/' + x[0].total + ' benar<small class="sm">' + d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) + ' ' + d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + '</small></span><span class="chev">›</span></button>';
        }).join('') + '</div>';
    });
    if (hist.length || Object.keys(load('tka_done', {})).length) h += '<button class="btn-o danger" data-reset>Hapus semua riwayat dan progres latihan</button>';
    page('Riwayat Nilai', h, '#/'); bindGo();
    var r = $app.querySelector('[data-reset]'); if (r) r.onclick = function () { if (confirm('Hapus semua riwayat nilai dan progres latihan? Ini tidak bisa dibatalkan.')) { save('tka_hist', []); save('tka_done', {}); riwayat(); } };
  }

  /* ================= ROUTER ================= */
  function route() {
    clearInterval(timerId);
    var active = load('tka_to_active', null);
    if (active && Date.now() >= active.end) return finishTO(true);
    var p = (location.hash || '#/').slice(2).split('/');
    switch (p[0]) {
      case '': return home();
      case 'info': return info();
      case 'materi': return materiList(p[1]);
      case 'm': return materiDetail(p[1]);
      case 'bank': return bankList(p[1]);
      case 'latih': return latih(p[1], p[2], p[3], p[4]);
      case 'tryout': return p[1] === 'run' ? tryoutRun() : tryoutHome();
      case 'hasil': return hasil(p[1]);
      case 'ulas': return ulas(p[1], p[2]);
      case 'riwayat': return riwayat();
      default: return home();
    }
  }
  window.addEventListener('hashchange', route);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) return;
    var active = load('tka_to_active', null);
    if (active && Date.now() >= active.end) finishTO(true);
  });
  route();

  // dipanggil dari Android saat tombol kembali ditekan di beranda
  window.tkaCanGoBack = function () { return (location.hash || '#/') !== '#/'; };
})();
