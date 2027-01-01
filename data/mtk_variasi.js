/* BANK SOAL MATEMATIKA — SOAL VARIASI
   Setiap "pola soal" di bawah menghasilkan beberapa soal dengan angka berbeda.
   Kunci jawaban dan pembahasan dihasilkan dari perhitungan pada setiap pola.
   Angka acak memakai "seed" tetap, jadi soalnya sama setiap kali aplikasi dibuka. */
window.BANK_MTK = window.BANK_MTK || [];
(function () {
  var VARIAN = 6; // banyak soal per pola
  var PP = 'Pengetahuan dan Pemahaman', AP = 'Aplikasi', PN = 'Penalaran';
  var B = 'Bilangan', G = 'Geometri dan Pengukuran', D = 'Data';

  /* ---------- alat bantu ---------- */
  function RNG(seed) { var s = (seed * 2654435761) >>> 0 || 7; return function () { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  function ri(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
  function pick(r, a) { return a[Math.floor(r() * a.length)]; }
  function shuf(r, a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function lcm(a, b) { return a * b / gcd(a, b); }
  function f(n) { return (Math.round(n * 1000) / 1000).toLocaleString('id-ID', { maximumFractionDigits: 3 }); }
  function rp(n) { return 'Rp' + f(n) + ',00'; }
  function simp(n, d) { var g = gcd(n, d); return [n / g, d / g]; }
  function fs(x) { var n = x[0], d = x[1]; if (d === 1) return String(n); if (n % d === 0) return String(n / d); if (n > d) return M(Math.floor(n / d), n % d, d); return F(n, d); }
  var FK = { show: fs, key: function (x) { return (x[0] / x[1]).toFixed(6); } };
  function jam(m) { m = ((m % 1440) + 1440) % 1440; var h = Math.floor(m / 60), mm = m % 60; return (h < 10 ? '0' : '') + h + '.' + (mm < 10 ? '0' : '') + mm; }
  function faktor(n) { var s = []; for (var i = 1; i <= n; i++) if (n % i === 0) s.push(i); return s; }
  function dan(arr) { return arr.length < 2 ? arr.join('') : arr.slice(0, -1).join(', ') + ', dan ' + arr[arr.length - 1]; }
  var MCMA = '<br><i>Jawaban benar lebih dari satu.</i>';
  var BS = 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!';

  // Susun 4 pilihan: jawaban + 3 pengecoh yang berbeda nilai
  function choose(r, ans, cands, o) {
    o = o || {};
    var show = o.show || function (x) { return typeof x === 'number' ? f(x) : String(x); };
    var key = o.key || show, seen = {}, ds = [];
    seen[key(ans)] = 1;
    shuf(r, cands).forEach(function (c) {
      if (c == null || ds.length >= 3) return;
      if (typeof c === 'number' && (!(c > 0) || !isFinite(c))) return;
      if (Array.isArray(c) && !(c[0] > 0 && c[1] > 0)) return;
      var k = key(c); if (seen[k]) return; seen[k] = 1; ds.push(c);
    });
    var i = 1;
    while (ds.length < 3 && typeof ans === 'number' && i < 60) {
      var c = ans + (o.unit || 1) * Math.ceil(i / 2) * (i % 2 ? 1 : -1); i++;
      if (c <= 0) continue; var k = key(c); if (seen[k]) continue; seen[k] = 1; ds.push(c);
    }
    var all = shuf(r, [ans].concat(ds));
    return { o: all.map(show), k: all.indexOf(ans) };
  }
  // Pernyataan Benar/Salah: items = [[teks, benar?, alasan], ...]
  function kat(items) {
    return { o: items.map(function (x) { return x[0]; }), k: items.map(function (x) { return x[1] ? 0 : 1; }),
      pp: items.map(function (x, i) { return (i + 1) + ') ' + x[2] + ' → <b>' + (x[1] ? 'Benar' : 'Salah') + '</b>'; }).join('<br>') };
  }
  // MCMA: items = [[teks, benar?, alasan]]
  function mcma(r, items) {
    var all = shuf(r, items);
    return { o: all.map(function (x) { return x[0]; }), k: all.map(function (x, i) { return x[1] ? i : -1; }).filter(function (i) { return i >= 0; }),
      pp: all.map(function (x) { return '• ' + x[2] + (x[1] ? ' ✔' : ' ✘'); }).join('<br>') };
  }

  var T = [];
  function add(tp, el, sub, lv, t, fn) { T.push({ tp: tp, el: el, sub: sub, lv: lv, t: t, fn: fn }); }

  /* =============== BILANGAN =============== */
  add('m1', B, 'Pecahan senilai', PP, 'pg', function (r) {
    var b = ri(r, 3, 9), a; do { a = ri(r, 1, b - 1); } while (gcd(a, b) !== 1);
    var m = ri(r, 2, 5), ans = [a * m, b * m];
    var c = choose(r, ans, [[a * m, b * m + 1], [a + m, b + m], [a * m, b * (m + 1)], [a * (m + 1), b * m], [a * m - 1, b * m]], FK);
    return { q: 'Pecahan yang senilai dengan ' + F(a, b) + ' adalah ....', o: c.o, k: c.k,
      p: 'Pecahan senilai didapat dengan mengalikan pembilang <b>dan</b> penyebut dengan bilangan yang sama.<br>' + F(a, b) + ' = ' + F(a + ' × ' + m, b + ' × ' + m) + ' = <b>' + F(a * m, b * m) + '</b>.<br><i>Hati-hati:</i> menambah pembilang dan penyebut dengan bilangan yang sama <b>tidak</b> menghasilkan pecahan senilai.' };
  });

  add('m1', B, 'Menyederhanakan pecahan', PP, 'pg', function (r) {
    var b = ri(r, 3, 11), a; do { a = ri(r, 1, b - 1); } while (gcd(a, b) !== 1);
    var g = ri(r, 2, 6), ans = [a, b];
    var c = choose(r, ans, [[a + 1, b], [a, b + 1], [g, b], [a, g + b], [b - a, b], [a * g, b]], FK);
    return { q: 'Bentuk paling sederhana dari ' + F(a * g, b * g) + ' adalah ....', o: c.o, k: c.k,
      p: 'Cari FPB dari ' + a * g + ' dan ' + b * g + ', yaitu <b>' + g + '</b>.<br>Bagi pembilang dan penyebut dengan ' + g + ': ' + F(a * g + ' : ' + g, b * g + ' : ' + g) + ' = <b>' + F(a, b) + '</b>.' };
  });

  add('m1', B, 'Pecahan senilai dengan gambar', PP, 'kat', function (r) {
    var n = pick(r, [6, 8, 10, 12]), k; do { k = ri(r, 1, n - 1); } while (gcd(k, n) === 1);
    var s = simp(k, n), sisa = simp(n - k, n), salah = pick(r, [[s[0] + 1, s[1]], [s[0], s[1] + 1], [n - k, k]]);
    var tf = r() < 0.5;
    var items = [
      ['Bagian yang diarsir adalah ' + F(k, n) + '.', true, 'Ada ' + k + ' bagian diarsir dari ' + n + ' bagian'],
      ['Bagian yang diarsir senilai dengan ' + fs(tf ? s : salah) + '.', tf || (salah[0] / salah[1] === k / n), F(k, n) + ' disederhanakan (dibagi ' + gcd(k, n) + ') menjadi ' + F(s[0], s[1])],
      ['Bagian yang tidak diarsir adalah ' + F(sisa[0], sisa[1]) + '.', true, 'Tidak diarsir = ' + n + ' − ' + k + ' = ' + (n - k) + ' bagian = ' + F(n - k, n) + ' = ' + fs(sisa)]];
    if (r() < 0.5) items[2] = ['Bagian yang tidak diarsir adalah ' + F(k, n) + '.', k === n - k, 'Tidak diarsir = ' + (n - k) + ' bagian dari ' + n + ', yaitu ' + F(n - k, n)];
    var c = kat(items);
    return { q: 'Perhatikan gambar berikut!' + fracBar(n, k, n > 8 ? n / 2 : n) + BS, o: c.o, k: c.k, p: 'Gambar terdiri atas <b>' + n + '</b> bagian sama besar, <b>' + k + '</b> bagian diarsir.<br>' + c.pp };
  });

  add('m1', B, 'Membandingkan pecahan', AP, 'pg', function (r) {
    var names = shuf(r, ['Ani', 'Budi', 'Citra', 'Dodi', 'Eka', 'Fajar', 'Gita', 'Hana', 'Indra', 'Joko']).slice(0, 4);
    var ctx = pick(r, [['minum susu', 'liter', 'paling banyak', 'paling sedikit'], ['berlari pagi', 'km', 'paling jauh', 'paling dekat'], ['membeli gula', 'kg', 'paling banyak', 'paling sedikit'], ['memakai pita', 'meter', 'paling panjang', 'paling pendek']]);
    var fr = [], vals = {};
    while (fr.length < 4) { var d = pick(r, [2, 3, 4, 5, 6, 8, 10, 12]), n = ri(r, 1, d - 1), v = (n / d).toFixed(5); if (!vals[v]) { vals[v] = 1; fr.push([n, d]); } }
    var L = fr.reduce(function (x, y) { return lcm(x, y[1]); }, 1), maxi = r() < 0.5, idx = 0;
    fr.forEach(function (x, i) { var v = x[0] / x[1], w = fr[idx][0] / fr[idx][1]; if (maxi ? v > w : v < w) idx = i; });
    var mode = maxi ? ctx[2] : ctx[3];
    return { q: 'Empat anak ' + ctx[0] + '. ' + dan(names.map(function (nm, i) { return nm + ' ' + F(fr[i][0], fr[i][1]) + ' ' + ctx[1]; })) + '.<br>Anak yang ' + mode + ' adalah ....',
      o: names.slice(), k: idx,
      p: 'Samakan penyebutnya. KPK dari semua penyebut adalah <b>' + L + '</b>.<br>' + fr.map(function (x, i) { return names[i] + ': ' + F(x[0], x[1]) + ' = ' + F(x[0] * L / x[1], L); }).join('<br>') +
        '<br>Bandingkan pembilangnya. Yang ' + mode + ' adalah <b>' + names[idx] + '</b>.' };
  });

  add('m1', B, 'Mengurutkan pecahan', PP, 'pg', function (r) {
    var fr = [], vals = {};
    while (fr.length < 3) { var d = pick(r, [2, 3, 4, 5, 6, 8, 9, 10, 12]), n = ri(r, 1, d - 1), v = (n / d).toFixed(5); if (!vals[v]) { vals[v] = 1; fr.push([n, d]); } }
    var asc = fr.slice().sort(function (x, y) { return x[0] / x[1] - y[0] / y[1]; });
    var L = fr.reduce(function (x, y) { return lcm(x, y[1]); }, 1);
    function s(a) { return a.map(function (x) { return F(x[0], x[1]); }).join(', '); }
    var ans = s(asc), c = choose(r, ans, [s(asc.slice().reverse()), s([asc[1], asc[0], asc[2]]), s([asc[0], asc[2], asc[1]]), s([asc[2], asc[0], asc[1]])]);
    return { q: 'Urutan pecahan ' + s(fr) + ' dari yang <b>terkecil</b> adalah ....', o: c.o, k: c.k,
      p: 'Samakan penyebut menjadi ' + L + ' (KPK penyebut).<br>' + fr.map(function (x) { return F(x[0], x[1]) + ' = ' + F(x[0] * L / x[1], L); }).join(', ') + '.<br>Urutkan pembilangnya dari yang terkecil → <b>' + ans + '</b>.' };
  });

  add('m2', B, 'Mengubah pecahan ke persen', PP, 'pg', function (r) {
    var b = pick(r, [2, 4, 5, 10, 20, 25, 50]), a; do { a = ri(r, 1, b - 1); } while (gcd(a, b) !== 1);
    var ans = a * 100 / b, k = 100 / b;
    var c = choose(r, ans, [a * 10, a + b, 100 - ans, ans / 2, ans + 10, b], { show: function (v) { return f(v) + '%'; }, unit: 5 });
    return { q: 'Bentuk persen dari ' + F(a, b) + ' adalah ....', o: c.o, k: c.k,
      p: 'Ubah penyebut menjadi 100. Karena ' + b + ' × ' + k + ' = 100, kalikan pembilang dan penyebut dengan ' + k + '.<br>' + F(a, b) + ' = ' + F(a + ' × ' + k, b + ' × ' + k) + ' = ' + F(ans, 100) + ' = <b>' + ans + '%</b>.' };
  });

  add('m2', B, 'Mengubah desimal ke pecahan', PP, 'pg', function (r) {
    var n = pick(r, [5, 15, 25, 35, 45, 55, 65, 75, 85, 95, 12, 24, 36, 48, 64, 84, 4, 16, 8]);
    var dec = '0,' + (n < 10 ? '0' + n : n), ans = simp(n, 100), g = gcd(n, 100);
    var c = choose(r, ans, [[n, 10], [ans[0] + 1, ans[1]], [ans[0], ans[1] * 2], [ans[0], ans[1] + 5], [n, 1000]], FK);
    return { q: 'Bentuk pecahan paling sederhana dari ' + dec + ' adalah ....', o: c.o, k: c.k,
      p: dec + ' artinya ' + n + ' perseratus = ' + F(n, 100) + '.<br>FPB dari ' + n + ' dan 100 adalah ' + g + '.<br>' + F(n + ' : ' + g, '100 : ' + g) + ' = <b>' + F(ans[0], ans[1]) + '</b>.' };
  });

  add('m2', B, 'Persen dalam kehidupan sehari-hari', AP, 'pg', function (r) {
    var p = pick(r, [10, 20, 25, 30, 40, 50, 60, 75]), N; do { N = pick(r, [20, 40, 60, 80, 120, 160, 200, 240, 300, 400]); } while (p * N % 100);
    var ans = p * N / 100;
    var ctx = pick(r, [['Di sebuah sekolah ada ' + N + ' murid. Sebanyak ' + p + '% murid ikut ekstrakurikuler pramuka.', 'murid yang ikut pramuka', 'murid'],
      ['Pak Udin memanen ' + N + ' buah mangga. Sebanyak ' + p + '% mangga dijual ke pasar.', 'mangga yang dijual', 'buah'],
      ['Perpustakaan sekolah memiliki ' + N + ' buku. Sebanyak ' + p + '% di antaranya buku cerita.', 'buku cerita', 'buku'],
      ['Dalam sebuah kotak ada ' + N + ' kelereng. Sebanyak ' + p + '% kelereng berwarna merah.', 'kelereng merah', 'butir']]);
    var c = choose(r, ans, [p, N - ans, ans + 5, ans * 2, N / 10], { show: function (v) { return f(v) + ' ' + ctx[2]; } });
    return { q: ctx[0] + '<br>Banyak ' + ctx[1] + ' adalah ....', o: c.o, k: c.k,
      p: p + '% dari ' + N + ' = ' + F(p, 100) + ' × ' + N + ' = ' + F(f(p * N), 100) + ' = <b>' + ans + ' ' + ctx[2] + '</b>.<br><i>Cara cepat:</i> 10% dari ' + N + ' = ' + f(N / 10) + ', lalu sesuaikan.' };
  });

  add('m2', B, 'Diskon (persen)', AP, 'pg', function (r) {
    var H = ri(r, 6, 40) * 5000, d = pick(r, [10, 20, 25, 30, 40, 50]), disc = H * d / 100, bayar = H - disc;
    var item = pick(r, ['tas sekolah', 'sepasang sepatu', 'buku cerita', 'kotak pensil', 'jaket', 'botol minum']);
    var c = choose(r, bayar, [disc, H, H - d * 1000, bayar + 5000, bayar - 5000], { show: rp, unit: 2500 });
    return { q: 'Sebuah toko memberikan diskon ' + d + '% untuk semua barang. Harga ' + item + ' sebelum diskon adalah ' + rp(H) + '.<br>Harga yang harus dibayar setelah diskon adalah ....', o: c.o, k: c.k,
      p: 'Besar diskon = ' + d + '% × ' + f(H) + ' = ' + F(d, 100) + ' × ' + f(H) + ' = ' + f(disc) + '.<br>Harga bayar = ' + f(H) + ' − ' + f(disc) + ' = <b>' + rp(bayar) + '</b>.<br><i>Ingat:</i> diskon adalah potongan harga, jadi harga bayar = harga awal − diskon.' };
  });

  add('m2', B, 'Membandingkan pecahan, desimal, dan persen', PN, 'kat', function (r) {
    var pool = [[[1, 2], '0,5', '50%'], [[1, 4], '0,25', '25%'], [[3, 4], '0,75', '75%'], [[1, 5], '0,2', '20%'], [[2, 5], '0,4', '40%'], [[3, 5], '0,6', '60%'], [[4, 5], '0,8', '80%'], [[1, 10], '0,1', '10%'], [[3, 10], '0,3', '30%'], [[7, 10], '0,7', '70%'], [[1, 8], '0,125', '12,5%'], [[3, 20], '0,15', '15%']];
    var sel = shuf(r, pool).slice(0, 3), items = sel.map(function (x, i) {
      var benar = r() < 0.55, other = pool[(pool.indexOf(x) + 1 + i) % pool.length];
      var kind = i % 3;
      if (kind === 0) return [F(x[0][0], x[0][1]) + ' = ' + (benar ? x[1] : other[1]), benar, F(x[0][0], x[0][1]) + ' = ' + x[1]];
      if (kind === 1) return [x[1] + ' = ' + (benar ? x[2] : other[2]), benar, x[1] + ' = ' + x[2]];
      return [x[2] + ' = ' + F((benar ? x : other)[0][0], (benar ? x : other)[0][1]), benar, x[2] + ' = ' + F(x[0][0], x[0][1])];
    });
    var c = kat(items);
    return { q: BS, o: c.o, k: c.k, p: 'Ubah ke bentuk yang sama lalu bandingkan.<br>' + c.pp };
  });

  add('m3', B, 'Operasi hitung campuran', PP, 'pg', function (r) {
    var e = ri(r, 2, 9), d = e * ri(r, 2, 9), b = ri(r, 2, 9), c0 = ri(r, 2, 9), a = ri(r, 10, 60);
    var ans = a + b * c0 - d / e;
    var c = choose(r, ans, [(a + b) * c0 - d / e, a + b * c0 - d, (a + b * c0 - d) / e, ans + e, ans - b]);
    return { q: 'Hasil dari ' + a + ' + ' + b + ' × ' + c0 + ' − ' + d + ' : ' + e + ' adalah ....', o: c.o, k: c.k,
      p: 'Kerjakan perkalian dan pembagian lebih dulu.<br>' + b + ' × ' + c0 + ' = ' + b * c0 + '<br>' + d + ' : ' + e + ' = ' + d / e + '<br>Lalu ' + a + ' + ' + b * c0 + ' − ' + d / e + ' = <b>' + ans + '</b>.' };
  });

  add('m3', B, 'Perkalian dan pembagian dalam soal cerita', AP, 'pg', function (r) {
    var it = pick(r, [['kotak', 'kue'], ['pak', 'pensil'], ['kantong', 'kelereng'], ['kardus', 'buku tulis'], ['ikat', 'tangkai bunga'], ['bungkus', 'permen']]);
    var x = ri(r, 3, 12), y = ri(r, 6, 24), tot = x * y, divs = [];
    for (var z = 2; z <= 12; z++) if (tot % z === 0 && z !== x && z !== y) divs.push(z);
    var zz = divs.length ? pick(r, divs) : x, ans = tot / zz;
    var c = choose(r, ans, [tot, x + y, ans + zz, ans * 2, Math.round(ans / 2)]);
    return { q: 'Bu Guru membeli ' + x + ' ' + it[0] + ' ' + it[1] + '. Setiap ' + it[0] + ' berisi ' + y + ' ' + it[1] + '. Semua ' + it[1] + ' dibagikan sama banyak kepada ' + zz + ' kelompok.<br>Banyak ' + it[1] + ' yang diterima setiap kelompok adalah ....', o: c.o, k: c.k,
      p: 'Langkah 1 – jumlah seluruhnya: ' + x + ' × ' + y + ' = ' + tot + ' ' + it[1] + '.<br>Langkah 2 – dibagi rata: ' + tot + ' : ' + zz + ' = <b>' + ans + ' ' + it[1] + '</b>.<br>Kalimat matematikanya: (' + x + ' × ' + y + ') : ' + zz + '.' };
  });

  add('m3', B, 'Memodelkan masalah', AP, 'pg', function (r) {
    var x = ri(r, 3, 9), y = ri(r, 12, 30), z = ri(r, 2, 15);
    var ctx = pick(r, [['Rina membeli ' + x + ' pak buku. Setiap pak berisi ' + y + ' buku. Kemudian ' + z + ' buku diberikan kepada adiknya.', 'sisa buku Rina'],
      ['Pak Tono memiliki ' + x + ' keranjang. Setiap keranjang berisi ' + y + ' jeruk. Ternyata ' + z + ' jeruk busuk dan dibuang.', 'jeruk yang masih baik'],
      ['Sekolah membeli ' + x + ' kardus air mineral. Setiap kardus berisi ' + y + ' botol. Sebanyak ' + z + ' botol diminum saat lomba.', 'botol yang tersisa']]);
    var ans = '(' + x + ' × ' + y + ') − ' + z;
    var c = choose(r, ans, ['(' + x + ' + ' + y + ') − ' + z, x + ' × (' + y + ' − ' + z + ')', '(' + x + ' × ' + y + ') + ' + z, '(' + x + ' − ' + z + ') × ' + y]);
    return { q: ctx[0] + '<br>Kalimat matematika untuk menghitung banyak ' + ctx[1] + ' adalah ....', o: c.o, k: c.k,
      p: 'Langkah 1: banyak seluruhnya = ' + x + ' × ' + y + '.<br>Langkah 2: dikurangi yang berkurang = − ' + z + '.<br>Kalimat matematikanya <b>' + ans + '</b> = ' + (x * y) + ' − ' + z + ' = ' + (x * y - z) + '.' };
  });

  add('m3', B, 'Pembagian bersisa dalam masalah sehari-hari', PN, 'pg', function (r) {
    var ctx = pick(r, [['bus', 'murid akan berwisata', 'Setiap bus dapat memuat', 'murid', 20, 48], ['perahu', 'wisatawan akan menyeberang', 'Setiap perahu dapat memuat', 'orang', 8, 20], ['kotak', 'telur akan dikemas', 'Setiap kotak dapat memuat', 'butir', 10, 30], ['meja', 'tamu akan hadir', 'Setiap meja dapat dipakai', 'orang', 6, 12]]);
    var cap = ri(r, ctx[4], ctx[5]), N; do { N = ri(r, cap * 4, cap * 12); } while (N % cap === 0);
    var ans = Math.ceil(N / cap), fl = Math.floor(N / cap), rem = N - fl * cap;
    var c = choose(r, ans, [fl, ans + 1, fl - 1, ans + 2]);
    return { q: 'Sebanyak ' + N + ' ' + ctx[1] + '. ' + ctx[2] + ' ' + cap + ' ' + ctx[3] + '.<br>Banyak ' + ctx[0] + ' <b>paling sedikit</b> yang diperlukan adalah ....', o: c.o, k: c.k,
      p: N + ' : ' + cap + ' = ' + fl + ' sisa ' + rem + ' (karena ' + fl + ' × ' + cap + ' = ' + fl * cap + ').<br>' + fl + ' ' + ctx[0] + ' belum cukup, masih ada ' + rem + ' ' + ctx[3] + '. Perlu 1 ' + ctx[0] + ' lagi.<br>Jadi paling sedikit <b>' + ans + ' ' + ctx[0] + '</b>.' };
  });

  add('m3', B, 'Pembulatan dan penaksiran', PP, 'pg', function (r) {
    var m = pick(r, [[10, 'puluhan', 'satuan'], [100, 'ratusan', 'puluhan'], [1000, 'ribuan', 'ratusan']]), n;
    do { n = ri(r, 1001, 99999); } while (n % m[0] === 0);
    var ans = Math.round(n / m[0]) * m[0], down = Math.floor(n / m[0]) * m[0], up = down + m[0], dig = Math.floor((n % m[0]) / (m[0] / 10));
    var c = choose(r, ans, [down, up, Math.round(n / (m[0] * 10)) * m[0] * 10, ans + m[0] * 2]);
    return { q: 'Hasil pembulatan ' + f(n) + ' ke <b>' + m[1] + '</b> terdekat adalah ....', o: c.o, k: c.k,
      p: 'Lihat angka pada tempat <b>' + m[2] + '</b>, yaitu ' + dig + '.<br>' + (dig >= 5 ? 'Karena ' + dig + ' ≥ 5, dibulatkan <b>ke atas</b>.' : 'Karena ' + dig + ' &lt; 5, dibulatkan <b>ke bawah</b>.') + '<br>Jadi ' + f(n) + ' ≈ <b>' + f(ans) + '</b>.' };
  });

  add('m3', B, 'Penjumlahan dan pengurangan bilangan cacah', AP, 'pg', function (r) {
    var S = ri(r, 12, 60) * 100 + ri(r, 1, 99), t1 = ri(r, 300, S - 300), t2 = ri(r, 100, 900);
    var ctx = pick(r, [['Sebuah toko buku memiliki', 'buku', 'terjual', 'toko mendapat kiriman'], ['Sebuah peternakan memiliki', 'ekor ayam', 'dijual', 'peternak membeli lagi'], ['Gudang beras menyimpan', 'karung beras', 'dikirim ke pasar', 'gudang menerima']]);
    var ans = S - t1 + t2;
    var c = choose(r, ans, [S + t1 - t2, S - t1 - t2, S + t1 + t2, ans + 100, ans - 10]);
    return { q: ctx[0] + ' ' + f(S) + ' ' + ctx[1] + '. Pada hari Senin, ' + f(t1) + ' ' + ctx[1] + ' ' + ctx[2] + '. Pada hari Selasa, ' + ctx[3] + ' ' + f(t2) + ' ' + ctx[1] + '.<br>Banyak ' + ctx[1] + ' sekarang adalah ....', o: c.o, k: c.k,
      p: 'Yang ' + ctx[2] + ' → dikurangi. Yang datang → ditambah.<br>' + f(S) + ' − ' + f(t1) + ' = ' + f(S - t1) + '<br>' + f(S - t1) + ' + ' + f(t2) + ' = <b>' + f(ans) + '</b>.' };
  });

  add('m4', B, 'Penjumlahan dan pengurangan pecahan', PP, 'pg', function (r) {
    var b, d, a, c0;
    do { b = ri(r, 2, 8); d = ri(r, 2, 10); a = ri(r, 1, b - 1); c0 = ri(r, 1, d - 1); } while (b === d || a * d === c0 * b);
    var tambah = r() < 0.5;
    if (!tambah && a / b < c0 / d) { var t = a; a = c0; c0 = t; t = b; b = d; d = t; }
    var L = lcm(b, d), n1 = a * L / b, n2 = c0 * L / d, num = tambah ? n1 + n2 : n1 - n2, ans = simp(num, L), op = tambah ? '+' : '−';
    var c = choose(r, ans, [[tambah ? a + c0 : Math.abs(a - c0) || 1, tambah ? b + d : Math.abs(b - d) || 1], [ans[0] + 1, ans[1]], [num, L * 2], [ans[0], ans[1] + 1], [a * c0, b * d]], FK);
    return { q: 'Hasil dari ' + F(a, b) + ' ' + op + ' ' + F(c0, d) + ' adalah ....', o: c.o, k: c.k,
      p: 'Samakan penyebut. KPK dari ' + b + ' dan ' + d + ' adalah ' + L + '.<br>' + F(a, b) + ' ' + op + ' ' + F(c0, d) + ' = ' + F(n1, L) + ' ' + op + ' ' + F(n2, L) + ' = ' + F(num, L) + (ans[1] !== L || num > L ? ' = <b>' + fs(ans) + '</b>' : '') + '.<br><i>Ingat:</i> yang dijumlahkan/dikurangkan hanya <b>pembilangnya</b>.' };
  });

  add('m4', B, 'Pecahan campuran dalam soal cerita', AP, 'pg', function (r) {
    var b, d, w1, w2, a, c0, n1, n2, L;
    do { b = pick(r, [2, 3, 4, 6, 8]); d = pick(r, [2, 3, 4, 6, 8]); w1 = ri(r, 2, 5); w2 = ri(r, 1, w1 - 1); a = ri(r, 1, b - 1); c0 = ri(r, 1, d - 1); L = lcm(b, d); n1 = (w1 * b + a) * L / b; n2 = (w2 * d + c0) * L / d; } while (n1 <= n2);
    var res = simp(n1 - n2, L);
    var ctx = pick(r, [['Ibu mempunyai {x} kg tepung. Sebanyak {y} kg dipakai untuk membuat kue.', 'Sisa tepung Ibu', 'kg'], ['Ayah membeli {x} meter kabel. Sebanyak {y} meter dipakai untuk memasang lampu.', 'Sisa kabel Ayah', 'meter'], ['Sebuah botol berisi {x} liter air. Sebanyak {y} liter diminum oleh adik-adik.', 'Sisa air dalam botol', 'liter'], ['Pak Tani memiliki {x} hektare sawah. Sebanyak {y} hektare sudah ditanami padi.', 'Luas sawah yang belum ditanami', 'hektare']]);
    var c = choose(r, res, [[n1 + n2, L], [res[0] + res[1], res[1]], [n1 - n2 + 1, L], [res[0] * 2, res[1]]], { show: function (x) { return fs(x) + ' ' + ctx[2]; }, key: FK.key });
    return { q: ctx[0].replace('{x}', M(w1, a, b)).replace('{y}', M(w2, c0, d)) + '<br>' + ctx[1] + ' adalah ....', o: c.o, k: c.k,
      p: 'Ubah ke pecahan biasa: ' + M(w1, a, b) + ' = ' + F(w1 * b + a, b) + ' dan ' + M(w2, c0, d) + ' = ' + F(w2 * d + c0, d) + '.<br>Samakan penyebut (' + L + '): ' + F(n1, L) + ' − ' + F(n2, L) + ' = ' + F(n1 - n2, L) + ' = <b>' + fs(res) + ' ' + ctx[2] + '</b>.' };
  });

  add('m4', B, 'Perkalian pecahan dengan bilangan asli', AP, 'pg', function (r) {
    var b = ri(r, 2, 8), a; do { a = ri(r, 1, b - 1); } while (gcd(a, b) !== 1);
    var n = ri(r, 2, 9), ans = simp(a * n, b);
    var ctx = pick(r, [['Setiap anak mendapat {f} liter susu. Ada {n} anak.', 'Banyak susu seluruhnya', 'liter'], ['Untuk membuat 1 kue diperlukan {f} kg tepung. Ibu akan membuat {n} kue.', 'Tepung yang diperlukan', 'kg'], ['Setiap hari Doni berjalan {f} km ke sekolah. Ia bersekolah {n} hari.', 'Jarak yang ditempuh seluruhnya', 'km'], ['Sebuah resep memerlukan {f} gelas gula. Kak Tia membuat {n} resep.', 'Gula yang diperlukan', 'gelas']]);
    var c = choose(r, ans, [[a, b * n], [a + n, b], [ans[0] + ans[1], ans[1]], [a * n, b * n]], { show: function (x) { return fs(x) + ' ' + ctx[2]; }, key: FK.key });
    return { q: ctx[0].replace('{f}', F(a, b)).replace('{n}', n) + '<br>' + ctx[1] + ' adalah ....', o: c.o, k: c.k,
      p: n + ' × ' + F(a, b) + ' = ' + F(n + ' × ' + a, b) + ' = ' + F(a * n, b) + ' = <b>' + fs(ans) + ' ' + ctx[2] + '</b>.<br>Kalikan bilangan asli dengan <b>pembilang</b>, penyebutnya tetap.' };
  });

  add('m4', B, 'Pembagian pecahan dengan bilangan asli', AP, 'pg', function (r) {
    var b = ri(r, 2, 6), a; do { a = ri(r, 1, b * 2); } while (gcd(a, b) !== 1 || a === b);
    var n = ri(r, 2, 6), ans = simp(a, b * n);
    var ctx = pick(r, [['Ibu mempunyai {f} kg gula. Gula itu dibagi sama banyak ke dalam {n} kantong.', 'Berat gula setiap kantong', 'kg'], ['Kak Nia mempunyai pita {f} meter. Pita itu dipotong menjadi {n} bagian sama panjang.', 'Panjang setiap potongan', 'meter'], ['Sebanyak {f} liter jus dituang sama banyak ke dalam {n} gelas.', 'Isi setiap gelas', 'liter']]);
    var c = choose(r, ans, [[a * n, b], [a, b + n], [a, n], [ans[0], ans[1] * 2]], { show: function (x) { return fs(x) + ' ' + ctx[2]; }, key: FK.key });
    return { q: ctx[0].replace('{f}', fs([a, b])).replace('{n}', n) + '<br>' + ctx[1] + ' adalah ....', o: c.o, k: c.k,
      p: (a > b ? fs([a, b]) + ' = ' + F(a, b) + '.<br>' : '') + F(a, b) + ' : ' + n + ' = ' + F(a, b) + ' × ' + F(1, n) + ' = ' + F(a, b * n) + (ans[1] !== b * n ? ' = ' + fs(ans) : '') + '.<br>Jadi ' + ctx[1].toLowerCase() + ' <b>' + fs(ans) + ' ' + ctx[2] + '</b>.' };
  });

  add('m4', B, 'Pecahan bagian dari keseluruhan', PN, 'pg', function (r) {
    var dens, L, used, rest, unit, total;
    do { dens = shuf(r, [2, 3, 4, 5, 6, 8]).slice(0, 2); var a1 = 1, a2; do { a2 = ri(r, 1, dens[1] - 1); } while (gcd(a2, dens[1]) !== 1); L = lcm(dens[0], dens[1]); used = a1 * L / dens[0] + a2 * L / dens[1]; rest = L - used; dens.push(a2); } while (rest <= 0);
    unit = ri(r, 2, 8); total = L * unit; var sisa = rest * unit;
    var ctx = pick(r, [['uang saku', 'Rp', 'ditabung', 'dipakai membeli buku', 'disimpan untuk jajan', 1000], ['kelereng', '', 'diberikan kepada adik', 'diberikan kepada teman', 'masih disimpan', 1], ['jagung hasil panen', '', 'dijual ke pasar', 'diberikan kepada tetangga', 'disimpan di gudang', 1]]);
    var scale = ctx[5], ans = total * scale, s0 = sisa * scale;
    function show(v) { return ctx[1] === 'Rp' ? rp(v) : f(v) + (ctx[0] === 'kelereng' ? ' butir' : ' kg'); }
    var c = choose(r, ans, [s0 * 2, ans + unit * scale * 2, sisa * L * scale / 2, ans - unit * scale], { show: show, unit: unit * scale });
    return { q: 'Dari seluruh ' + ctx[0] + ' Doni, ' + F(1, dens[0]) + ' bagian ' + ctx[2] + ' dan ' + F(dens[2], dens[1]) + ' bagian ' + ctx[3] + '. Sisanya sebanyak ' + show(s0) + ' ' + ctx[4] + '.<br>Banyak ' + ctx[0] + ' Doni mula-mula adalah ....', o: c.o, k: c.k,
      p: 'Bagian yang terpakai: ' + F(1, dens[0]) + ' + ' + F(dens[2], dens[1]) + ' = ' + F(used, L) + '.<br>Bagian sisa: 1 − ' + F(used, L) + ' = ' + F(rest, L) + '.<br>' + F(rest, L) + ' bagian = ' + show(s0) + ', jadi ' + F(1, L) + ' bagian = ' + show(unit * scale) + '.<br>Seluruhnya = ' + L + ' × ' + show(unit * scale) + ' = <b>' + show(ans) + '</b>.' };
  });

  add('m5', B, 'Faktor bilangan', PP, 'mcma', function (r) {
    var N = pick(r, [24, 30, 36, 40, 42, 48, 54, 56, 60, 72, 84, 90, 96]), fac = [], non = [];
    for (var i = 2; i < N; i++) { if (N % i === 0) fac.push(i); else if (i <= Math.min(N / 2, 30)) non.push(i); }
    var ok = shuf(r, fac).slice(0, 3), no = shuf(r, non).slice(0, 2);
    var c = mcma(r, ok.map(function (v) { return [String(v), true, N + ' : ' + v + ' = ' + N / v]; }).concat(no.map(function (v) { return [String(v), false, N + ' : ' + v + ' = ' + Math.floor(N / v) + ' sisa ' + N % v]; })));
    return { q: 'Pilih semua bilangan yang merupakan <b>faktor</b> dari ' + N + '!' + MCMA, o: c.o, k: c.k,
      p: 'Faktor adalah bilangan yang membagi habis (tanpa sisa).<br>Faktor ' + N + ': ' + faktor(N).join(', ') + '.<br>' + c.pp };
  });

  add('m5', B, 'Kelipatan bilangan', PP, 'mcma', function (r) {
    var n = ri(r, 3, 9), ks = shuf(r, [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 3), mult = ks.map(function (k) { return n * k; }), non = [];
    for (var v = n * 3; v <= n * 12; v++) if (v % n) non.push(v);
    var no = shuf(r, non).slice(0, 2);
    var c = mcma(r, mult.map(function (v) { return [String(v), true, v + ' = ' + n + ' × ' + v / n]; }).concat(no.map(function (v) { return [String(v), false, v + ' : ' + n + ' = ' + Math.floor(v / n) + ' sisa ' + v % n]; })));
    return { q: 'Pilih semua bilangan yang merupakan <b>kelipatan</b> ' + n + '!' + MCMA, o: c.o, k: c.k,
      p: 'Kelipatan ' + n + ' adalah hasil kali ' + n + ' dengan 1, 2, 3, ...: ' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (k) { return n * k; }).join(', ') + ', ...<br>' + c.pp };
  });

  add('m5', B, 'KPK dan FPB', PP, 'pg', function (r) {
    var a, b; do { a = ri(r, 4, 30); b = ri(r, 4, 30); } while (a === b || a % b === 0 || b % a === 0 || gcd(a, b) === 1);
    var mode = r() < 0.5, ans = mode ? lcm(a, b) : gcd(a, b);
    var c = choose(r, ans, mode ? [a * b, gcd(a, b), ans * 2, a + b] : [lcm(a, b), ans * 2, ans === 2 ? 1 : ans / 2, a - b > 0 ? a - b : b - a]);
    return { q: (mode ? 'KPK' : 'FPB') + ' dari ' + a + ' dan ' + b + ' adalah ....', o: c.o, k: c.k,
      p: mode ? 'Kelipatan ' + a + ': ' + [1, 2, 3, 4, 5, 6].map(function (k) { return a * k; }).join(', ') + ', ...<br>Kelipatan ' + b + ': ' + [1, 2, 3, 4, 5, 6].map(function (k) { return b * k; }).join(', ') + ', ...<br>Kelipatan bersama yang terkecil = <b>' + ans + '</b>.'
        : 'Faktor ' + a + ': ' + faktor(a).join(', ') + '<br>Faktor ' + b + ': ' + faktor(b).join(', ') + '<br>Faktor bersama yang terbesar = <b>' + ans + '</b>.' };
  });

  add('m5', B, 'KPK dalam masalah sehari-hari', PN, 'pg', function (r) {
    var p, q, l, t;
    do { p = ri(r, 2, 8); q = ri(r, 2, 8); l = lcm(p, q); } while (p === q || l > 24 || l === Math.max(p, q));
    t = ri(r, 1, 31 - l - 1); var ans = t + l;
    var ctx = pick(r, [['Rani les menari setiap ' + p + ' hari sekali', 'Sinta les menari setiap ' + q + ' hari sekali', 'berlatih bersama'], ['Pak Amir pergi ke pasar setiap ' + p + ' hari sekali', 'Pak Budi pergi ke pasar setiap ' + q + ' hari sekali', 'bertemu di pasar'], ['Kapal A berlabuh di pelabuhan setiap ' + p + ' hari sekali', 'Kapal B berlabuh setiap ' + q + ' hari sekali', 'berlabuh bersama'], ['Dika berenang setiap ' + p + ' hari sekali', 'Eko berenang setiap ' + q + ' hari sekali', 'berenang bersama']]);
    var c = choose(r, ans, [t + p * q <= 31 ? t + p * q : null, t + p + q <= 31 ? t + p + q : null, t + Math.max(p, q), t + l + Math.min(p, q) <= 31 ? t + l + Math.min(p, q) : null, t + l - 1], { show: function (v) { return 'tanggal ' + v + ' Juli'; } });
    return { q: ctx[0] + '. ' + ctx[1] + '. Pada tanggal ' + t + ' Juli mereka ' + ctx[2] + '.<br>Mereka akan ' + ctx[2] + ' lagi untuk pertama kalinya pada ....', o: c.o, k: c.k,
      p: 'Kejadian "bersamaan lagi" → gunakan <b>KPK</b>.<br>Kelipatan ' + p + ': ' + [1, 2, 3, 4, 5, 6].map(function (k) { return p * k; }).join(', ') + ', ...<br>Kelipatan ' + q + ': ' + [1, 2, 3, 4, 5, 6].map(function (k) { return q * k; }).join(', ') + ', ...<br>KPK = ' + l + '. Tanggal ' + t + ' + ' + l + ' hari = <b>tanggal ' + ans + ' Juli</b>.' };
  });

  add('m5', B, 'FPB dalam masalah sehari-hari', AP, 'pg', function (r) {
    var g = ri(r, 3, 12), x, y; do { x = ri(r, 2, 7); y = ri(r, 2, 7); } while (x === y || gcd(x, y) !== 1);
    var A = g * x, Bn = g * y, it = pick(r, [['buku tulis', 'pensil'], ['apel', 'jeruk'], ['permen cokelat', 'permen susu'], ['kue lapis', 'kue bolu'], ['bunga mawar', 'bunga melati']]);
    var c = choose(r, g, [x, y, g * 2, g % 2 ? null : g / 2, x + y]);
    return { q: 'Kak Rina mempunyai ' + A + ' ' + it[0] + ' dan ' + Bn + ' ' + it[1] + '. Semuanya akan dimasukkan ke dalam beberapa kantong. Banyak ' + it[0] + ' di setiap kantong harus sama. Banyak ' + it[1] + ' di setiap kantong juga harus sama. Semua barang habis dibagikan.<br>Banyak kantong <b>paling banyak</b> yang dapat dibuat adalah ....', o: c.o, k: c.k,
      p: '"Dibagi sama banyak" dan "paling banyak" → gunakan <b>FPB</b>.<br>Faktor ' + A + ': ' + faktor(A).join(', ') + '<br>Faktor ' + Bn + ': ' + faktor(Bn).join(', ') + '<br>FPB = <b>' + g + ' kantong</b>. Setiap kantong berisi ' + x + ' ' + it[0] + ' dan ' + y + ' ' + it[1] + '.' };
  });

  /* =============== GEOMETRI DAN PENGUKURAN =============== */
  var SIFAT = [
    ['Persegi mempunyai 4 sisi yang sama panjang.', true, 'Semua sisi persegi sama panjang'],
    ['Persegi panjang mempunyai 4 sudut siku-siku.', true, 'Setiap sudut persegi panjang 90°'],
    ['Setiap jajargenjang mempunyai 4 sudut siku-siku.', false, 'Sudut yang berhadapan pada jajargenjang sama besar. Sudut-sudutnya tidak harus 90°'],
    ['Belah ketupat mempunyai diagonal yang saling tegak lurus.', true, 'Kedua diagonal belah ketupat berpotongan tegak lurus'],
    ['Trapesium mempunyai tepat sepasang sisi sejajar.', true, 'Trapesium hanya punya sepasang sisi sejajar'],
    ['Layang-layang mempunyai dua pasang sisi sejajar.', false, 'Layang-layang punya dua pasang sisi berdekatan yang sama panjang, bukan sisi sejajar'],
    ['Segitiga sama kaki mempunyai dua sisi yang sama panjang.', true, 'Itulah ciri segitiga sama kaki'],
    ['Jumlah besar sudut dalam segitiga adalah 360°.', false, 'Jumlah sudut dalam segitiga adalah 180°'],
    ['Jumlah besar sudut dalam segiempat adalah 360°.', true, 'Segiempat dapat dibagi menjadi 2 segitiga: 2 × 180° = 360°'],
    ['Segitiga siku-siku mempunyai satu sudut 90°.', true, 'Sudut siku-siku besarnya 90°'],
    ['Segi lima mempunyai 6 titik sudut.', false, 'Segi lima mempunyai 5 sisi dan 5 titik sudut'],
    ['Segi enam mempunyai 6 sisi.', true, 'Sesuai namanya, segi enam punya 6 sisi'],
    ['Setiap sudut segitiga sama sisi besarnya 60°.', true, '180° : 3 = 60°'],
    ['Kedua diagonal persegi panjang sama panjang.', true, 'Diagonal persegi panjang sama panjang'],
    ['Segitiga sama sisi mempunyai 3 sumbu simetri.', true, 'Ada 3 garis lipat yang membagi segitiga sama sisi menjadi 2 bagian sama'],
    ['Persegi panjang yang panjang dan lebarnya berbeda mempunyai 4 sumbu simetri.', false, 'Jika panjang dan lebarnya berbeda, sumbu simetrinya hanya 2'],
    ['Jajargenjang mempunyai sisi berhadapan yang sama panjang.', true, 'Sisi-sisi yang berhadapan pada jajargenjang sama panjang dan sejajar'],
    ['Layang-layang mempunyai dua pasang sisi berdekatan yang sama panjang.', true, 'Itulah ciri layang-layang'],
    ['Persegi mempunyai 4 sumbu simetri.', true, '2 garis tengah dan 2 diagonal'],
    ['Segitiga sembarang mempunyai tiga sisi yang sama panjang.', false, 'Sisi-sisi segitiga sembarang berbeda panjang'],
    ['Segi delapan mempunyai 8 titik sudut.', true, 'Banyak titik sudut sama dengan banyak sisi'],
    ['Trapesium sama kaki mempunyai dua kaki yang sama panjang.', true, 'Sesuai namanya']];
  add('m6', G, 'Sifat-sifat bangun datar', PP, 'kat', function (r) {
    var sel; do { sel = shuf(r, SIFAT).slice(0, 4); } while (sel.every(function (x) { return x[1]; }) || sel.every(function (x) { return !x[1]; }));
    var c = kat(sel);
    return { q: BS, o: c.o, k: c.k, p: c.pp };
  });

  add('m6', G, 'Mengidentifikasi bangun datar', PP, 'pg', function (r) {
    var B2 = [['Persegi', ['mempunyai 4 sisi sama panjang', 'mempunyai 4 sudut siku-siku', 'mempunyai 4 sumbu simetri']],
      ['Persegi panjang', ['mempunyai 4 sudut siku-siku', 'sisi yang berhadapan sama panjang, tetapi sisi yang berdekatan tidak sama panjang', 'mempunyai 2 sumbu simetri']],
      ['Jajargenjang', ['mempunyai 2 pasang sisi sejajar', 'sisi yang berdekatan tidak sama panjang', 'tidak mempunyai sudut siku-siku']],
      ['Belah ketupat', ['keempat sisinya sama panjang', 'diagonalnya saling tegak lurus', 'tidak mempunyai sudut siku-siku']],
      ['Layang-layang', ['mempunyai 2 pasang sisi berdekatan yang sama panjang', 'diagonalnya saling tegak lurus', 'hanya mempunyai 1 sumbu simetri']],
      ['Trapesium', ['mempunyai 4 sisi', 'hanya mempunyai sepasang sisi sejajar', 'sisi yang sejajar tidak sama panjang']],
      ['Segitiga sama sisi', ['mempunyai 3 sisi sama panjang', 'setiap sudutnya 60°', 'mempunyai 3 sumbu simetri']],
      ['Segi enam beraturan', ['mempunyai 6 sisi sama panjang', 'mempunyai 6 titik sudut', 'semua sudutnya sama besar']]];
    var x = pick(r, B2), names = B2.map(function (b) { return b[0]; });
    var c = choose(r, x[0], names);
    return { q: 'Perhatikan ciri-ciri bangun datar berikut!<ul>' + x[1].map(function (s) { return '<li>' + s.charAt(0).toUpperCase() + s.slice(1) + '.</li>'; }).join('') + '</ul>Bangun datar tersebut adalah ....', o: c.o, k: c.k,
      p: 'Ciri-ciri tersebut dimiliki oleh <b>' + x[0] + '</b>.<br>' + x[0] + ': ' + x[1].join('; ') + '.' };
  });

  function tumpukan(r) {
    var back = [ri(r, 1, 3), ri(r, 1, 3), ri(r, 0, 3)], front = back.map(function (h) { return h ? ri(r, 0, Math.min(h, 2)) : 0; });
    var list = [];
    [back, front].forEach(function (row, y) { row.forEach(function (h, x) { for (var z = 0; z < h; z++) list.push([x, y, z]); }); });
    var atas = back.concat(front).filter(function (h) { return h; }).length;
    var depan = back.reduce(function (s, h, x) { return s + Math.max(h, front[x]); }, 0);
    var samping = Math.max.apply(null, back) + Math.max.apply(null, front);
    return { list: list, back: back, front: front, atas: atas, depan: depan, samping: samping, total: list.length };
  }
  add('m7', G, 'Konstruksi bangun ruang (banyak kubus)', PP, 'pg', function (r) {
    var s; do { s = tumpukan(r); } while (s.total < 5 || s.total > 12);
    var c = choose(r, s.total, [s.total + 1, s.total - 1, s.atas, s.total + 2]);
    var rinci = s.back.concat(s.front).filter(function (h) { return h; });
    return { q: 'Bangun berikut disusun dari kubus-kubus satuan yang sama besar. Setiap tumpukan berdiri di atas alas.' + cubes(s.list) + 'Banyak kubus satuan penyusun bangun tersebut adalah ....', o: c.o, k: c.k,
      p: 'Hitung tinggi setiap tumpukan, lalu jumlahkan.<br>Baris belakang: ' + s.back.filter(function (h) { return h; }).join(' + ') + (s.front.some(function (h) { return h; }) ? '<br>Baris depan: ' + s.front.filter(function (h) { return h; }).join(' + ') : '') + '<br>Jumlah = ' + rinci.join(' + ') + ' = <b>' + s.total + ' kubus</b>.', w: 'kubus' };
  });
  add('m7', G, 'Visualisasi spasial (tampak atas, depan, samping)', PN, 'kat', function (r) {
    var s; do { s = tumpukan(r); } while (s.total < 4);
    function v(n) { var t = r() < 0.5; return [t ? n : n + (r() < 0.5 ? 1 : -1), t]; }
    var a = v(s.atas), d = v(s.depan), m = v(s.samping);
    var c = kat([['Jika dilihat dari atas, tampak ' + a[0] + ' persegi.', a[1], 'Tampak atas = banyak tumpukan = ' + s.atas],
      ['Jika dilihat dari depan, tampak ' + d[0] + ' persegi.', d[1], 'Tampak depan = jumlah tinggi tertinggi tiap kolom = ' + s.back.map(function (h, x) { return Math.max(h, s.front[x]); }).join(' + ') + ' = ' + s.depan],
      ['Jika dilihat dari samping, tampak ' + m[0] + ' persegi.', m[1], 'Tampak samping = tinggi tertinggi baris belakang + baris depan = ' + Math.max.apply(null, s.back) + ' + ' + Math.max.apply(null, s.front) + ' = ' + s.samping]]);
    return { q: 'Bangun berikut disusun dari kubus-kubus satuan. Arah <b>depan</b> ditunjukkan tanda panah.' + cubes(s.list) + BS, o: c.o, k: c.k, p: c.pp, w: 'kubus' };
  });

  var U = { panjang: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], berat: ['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'], volume: ['kl', 'hl', 'dal', 'l', 'dl', 'cl', 'ml'] };
  add('m8', G, 'Hubungan antarsatuan baku', PP, 'pg', function (r) {
    var kind = pick(r, ['panjang', 'berat', 'volume']), L = U[kind], i, j;
    do { i = ri(r, 0, 6); j = ri(r, 0, 6); } while (i === j || Math.abs(i - j) > 3);
    var v = j > i ? pick(r, [2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 25, 1.5, 2.5, 0.5, 3.2]) : pick(r, [200, 300, 4000, 5000, 1500, 2500, 800, 600, 7000, 250, 12000]);
    var p = Math.pow(10, Math.abs(j - i)), ans = j > i ? v * p : v / p;
    var c = choose(r, ans, [ans * 10, ans / 10, j > i ? v / p : v * p, ans * 100]);
    return { q: f(v) + ' ' + L[i] + ' = .... ' + L[j], o: c.o.map(function (x) { return x + ' ' + L[j]; }), k: c.k,
      p: 'Dari ' + L[i] + ' ke ' + L[j] + ' ' + (j > i ? '<b>turun</b> ' : '<b>naik</b> ') + Math.abs(j - i) + ' anak tangga → ' + (j > i ? 'dikali ' : 'dibagi ') + f(p) + '.<br>' + f(v) + (j > i ? ' × ' : ' : ') + f(p) + ' = <b>' + f(ans) + ' ' + L[j] + '</b>.' };
  });

  add('m8', G, 'Operasi satuan pengukuran', AP, 'pg', function (r) {
    var mode = pick(r, ['berat', 'panjang', 'volume']), a = ri(r, 1, 5), b = ri(r, 1, 9), c0 = ri(r, 1, 19) * 5, ans, q, p, wrong;
    if (mode === 'berat') { ans = a * 1000 + b * 100 + c0; q = 'Ibu membeli ' + a + ' kg beras, ' + b + ' hg gula, dan ' + c0 + ' g garam. Berat seluruh belanjaan Ibu adalah .... g'; p = a + ' kg = ' + f(a * 1000) + ' g; ' + b + ' hg = ' + b * 100 + ' g.<br>' + f(a * 1000) + ' + ' + b * 100 + ' + ' + c0 + ' = <b>' + f(ans) + ' g</b>.'; wrong = [a * 1000 + b * 10 + c0, a * 100 + b * 10 + c0, a + b + c0]; }
    else if (mode === 'panjang') { ans = a * 100 + b * 10 + c0; q = 'Pita merah panjangnya ' + a + ' m, pita biru ' + b + ' dm, dan pita kuning ' + c0 + ' cm. Panjang ketiga pita jika disambung adalah .... cm'; p = a + ' m = ' + a * 100 + ' cm; ' + b + ' dm = ' + b * 10 + ' cm.<br>' + a * 100 + ' + ' + b * 10 + ' + ' + c0 + ' = <b>' + f(ans) + ' cm</b>.'; wrong = [a * 1000 + b * 10 + c0, a * 100 + b + c0, a + b + c0]; }
    else { ans = a * 1000 + b * 100 + c0; q = 'Dalam sebuah wadah ada ' + a + ' liter air. Kemudian ditambah ' + b + ' dl dan ' + c0 + ' ml. Banyak air sekarang adalah .... ml'; p = a + ' l = ' + f(a * 1000) + ' ml; ' + b + ' dl = ' + b * 100 + ' ml.<br>' + f(a * 1000) + ' + ' + b * 100 + ' + ' + c0 + ' = <b>' + f(ans) + ' ml</b>.'; wrong = [a * 1000 + b * 10 + c0, a * 100 + b * 10 + c0, a + b + c0]; }
    var c = choose(r, ans, wrong, { unit: 10 });
    return { q: q, o: c.o, k: c.k, p: 'Ubah semua ke satuan yang ditanyakan, lalu jumlahkan.<br>' + p };
  });

  add('m8', G, 'Hubungan antarsatuan (benar/salah)', PP, 'kat', function (r) {
    var items = [];
    for (var t = 0; t < 3; t++) {
      var kind = pick(r, ['panjang', 'berat', 'volume']), L = U[kind], i = ri(r, 0, 4), d = ri(r, 1, 2), v = ri(r, 2, 9), benar = r() < 0.5;
      var ans = v * Math.pow(10, d), shown = benar ? ans : ans * 10;
      items.push([v + ' ' + L[i] + ' = ' + f(shown) + ' ' + L[i + d], benar, v + ' ' + L[i] + ' turun ' + d + ' tangga = ' + v + ' × ' + f(Math.pow(10, d)) + ' = ' + f(ans) + ' ' + L[i + d]]);
    }
    var c = kat(items);
    return { q: BS, o: c.o, k: c.k, p: c.pp };
  });

  add('m9', G, 'Waktu (menentukan waktu selesai)', AP, 'pg', function (r) {
    var start = ri(r, 6, 14) * 60 + ri(r, 0, 11) * 5, dh = ri(r, 0, 3), dm = ri(r, 1, 11) * 5, end = start + dh * 60 + dm;
    var ctx = pick(r, ['Lomba gerak jalan', 'Kerja bakti', 'Perjalanan kereta api', 'Pertunjukan drama', 'Kegiatan perkemahan', 'Rapat orang tua murid']);
    var c = choose(r, jam(end), [jam(end + 10), jam(end - 10), jam(end + 60), jam(start + dh * 60), jam(end - 60)]);
    return { q: ctx + ' dimulai pukul ' + jam(start) + ' dan berlangsung selama ' + (dh ? dh + ' jam ' : '') + dm + ' menit.<br>Kegiatan tersebut selesai pukul ....', o: c.o, k: c.k,
      p: (dh ? jam(start) + ' + ' + dh + ' jam = ' + jam(start + dh * 60) + '.<br>' : '') + jam(start + dh * 60) + ' + ' + dm + ' menit = <b>' + jam(end) + '</b>.<br><i>Ingat:</i> 60 menit = 1 jam.' };
  });

  add('m9', G, 'Waktu (menentukan lama kegiatan)', AP, 'pg', function (r) {
    var start = ri(r, 6, 13) * 60 + ri(r, 0, 11) * 5, dur = ri(r, 3, 40) * 5, end = start + dur;
    function d(m) { var h = Math.floor(m / 60), mm = m % 60; return (h ? h + ' jam ' : '') + (mm ? mm + ' menit' : '').trim(); }
    var c = choose(r, d(dur), [d(dur + 10), d(Math.abs(dur - 10) || 70), d(dur + 60), d(dur + 40)]);
    return { q: 'Kak Dimas mulai belajar pukul ' + jam(start) + ' dan selesai pukul ' + jam(end) + '.<br>Lama Kak Dimas belajar adalah ....', o: c.o, k: c.k,
      p: 'Hitung dari ' + jam(start) + ' sampai ' + jam(end) + '.<br>Selisih = ' + dur + ' menit = <b>' + d(dur) + '</b>.' };
  });

  add('m9', G, 'Hubungan antarsatuan waktu', PP, 'pg', function (r) {
    var mode = ri(r, 0, 3), ans, q, p, w;
    if (mode === 0) { var h = ri(r, 1, 4), m = ri(r, 1, 11) * 5; ans = h * 60 + m; q = h + ' jam ' + m + ' menit = .... menit'; p = h + ' × 60 + ' + m + ' = <b>' + ans + ' menit</b>.'; w = [h * 100 + m, h + m, ans + 60]; }
    else if (mode === 1) { var dd = ri(r, 2, 5); ans = dd * 24; q = dd + ' hari = .... jam'; p = '1 hari = 24 jam. ' + dd + ' × 24 = <b>' + ans + ' jam</b>.'; w = [dd * 12, dd * 60, dd * 7]; }
    else if (mode === 2) { var wk = ri(r, 2, 6), dy = ri(r, 1, 6); ans = wk * 7 + dy; q = wk + ' pekan ' + dy + ' hari = .... hari'; p = '1 pekan = 7 hari. ' + wk + ' × 7 + ' + dy + ' = <b>' + ans + ' hari</b>.'; w = [wk * 5 + dy, wk + dy, ans + 7]; }
    else { var mn = ri(r, 2, 9), s = ri(r, 1, 5) * 10; ans = mn * 60 + s; q = mn + ' menit ' + s + ' detik = .... detik'; p = '1 menit = 60 detik. ' + mn + ' × 60 + ' + s + ' = <b>' + ans + ' detik</b>.'; w = [mn * 100 + s, mn + s, ans - 60]; }
    var c = choose(r, ans, w);
    return { q: q, o: c.o, k: c.k, p: p };
  });

  add('m9', G, 'Laju perubahan (kecepatan)', AP, 'pg', function (r) {
    var mode = ri(r, 0, 2), v, t;
    do { v = pick(r, [30, 40, 45, 50, 60, 72, 80]); t = pick(r, [30, 45, 60, 90, 120, 150, 180]); } while ((v * t) % 60);
    var J = v * t / 60, tj = (t >= 60 ? Math.floor(t / 60) + ' jam ' : '') + (t % 60 ? t % 60 + ' menit' : '');
    var who = pick(r, ['Ayah mengendarai mobil', 'Paman mengendarai sepeda motor', 'Sebuah bus melaju', 'Kak Rudi mengendarai sepeda motor']);
    if (mode === 0) {
      var c = choose(r, J, [v * Math.floor(t / 60) || v / 2, J + 10, J - 10, v + t], { show: function (x) { return f(x) + ' km'; }, unit: 5 });
      return { q: who + ' dengan kecepatan rata-rata ' + v + ' km/jam selama ' + tj.trim() + '.<br>Jarak yang ditempuh adalah ....', o: c.o, k: c.k, p: 'Jarak = Kecepatan × Waktu.<br>' + tj.trim() + ' = ' + f(t / 60) + ' jam.<br>Jarak = ' + v + ' × ' + f(t / 60) + ' = <b>' + f(J) + ' km</b>.' };
    }
    if (mode === 1) {
      var c2 = choose(r, v, [J / Math.ceil(t / 60), v + 10, v - 5, J * 2], { show: function (x) { return f(x) + ' km/jam'; }, unit: 5 });
      return { q: who + ' menempuh jarak ' + f(J) + ' km dalam waktu ' + tj.trim() + '.<br>Kecepatan rata-ratanya adalah ....', o: c2.o, k: c2.k, p: 'Kecepatan = Jarak : Waktu.<br>' + tj.trim() + ' = ' + f(t / 60) + ' jam.<br>Kecepatan = ' + f(J) + ' : ' + f(t / 60) + ' = <b>' + v + ' km/jam</b>.' };
    }
    var st = ri(r, 6, 10) * 60 + ri(r, 0, 5) * 10;
    var c3 = choose(r, jam(st + t), [jam(st + t + 15), jam(st + t - 15), jam(st + 60), jam(st + t + 30)]);
    return { q: who + ' berangkat pukul ' + jam(st) + ' menempuh jarak ' + f(J) + ' km dengan kecepatan rata-rata ' + v + ' km/jam.<br>Ia tiba di tujuan pukul ....', o: c3.o, k: c3.k,
      p: 'Waktu = Jarak : Kecepatan = ' + f(J) + ' : ' + v + ' = ' + f(t / 60) + ' jam = ' + tj.trim() + '.<br>' + jam(st) + ' + ' + tj.trim() + ' = <b>' + jam(st + t) + '</b>.' };
  });

  add('m10', G, 'Keliling dan luas dalam masalah sehari-hari', AP, 'pg', function (r) {
    var p = ri(r, 8, 40), l = ri(r, 5, p - 2), mode = r() < 0.5;
    if (mode) {
      var h = pick(r, [5000, 10000, 12000, 15000, 20000]), K = 2 * (p + l), ans = K * h;
      var c = choose(r, ans, [p * l * h, (p + l) * h, ans + h * 2, 4 * p * h], { show: rp, unit: h });
      return { q: 'Sebuah kebun berbentuk persegi panjang berukuran ' + p + ' m × ' + l + ' m. Di sekeliling kebun akan dipasang pagar dengan biaya ' + rp(h) + ' per meter.<br>Biaya pemasangan pagar adalah ....', o: c.o, k: c.k,
        p: 'Pagar dipasang di <b>sekeliling</b> kebun → hitung keliling.<br>Keliling = 2 × (' + p + ' + ' + l + ') = ' + K + ' m.<br>Biaya = ' + K + ' × ' + f(h) + ' = <b>' + rp(ans) + '</b>.' };
    }
    var h2 = pick(r, [8000, 10000, 15000, 20000, 25000]), Lu = p * l, ans2 = Lu * h2;
    var c2 = choose(r, ans2, [2 * (p + l) * h2, (p + l) * h2, ans2 + h2 * 10, (Lu / 2) * h2], { show: rp, unit: h2 * 5 });
    return { q: 'Halaman sekolah berbentuk persegi panjang berukuran ' + p + ' m × ' + l + ' m. Seluruh halaman akan ditanami rumput dengan biaya ' + rp(h2) + ' per m².<br>Biaya penanaman rumput adalah ....', o: c2.o, k: c2.k,
      p: 'Rumput menutupi <b>seluruh permukaan</b> → hitung luas.<br>Luas = ' + p + ' × ' + l + ' = ' + Lu + ' m².<br>Biaya = ' + Lu + ' × ' + f(h2) + ' = <b>' + rp(ans2) + '</b>.' };
  });

  add('m10', G, 'Luas segitiga', AP, 'pg', function (r) {
    var a = ri(r, 3, 10) * 2, t = ri(r, 4, 15), ans = a * t / 2, ax = 20 + ri(r, 20, 140);
    var fig = svg(210, 150, '<polygon points="20,125 190,125 ' + ax + ',25" fill="var(--fill-shade)" stroke="var(--line)" stroke-width="2"/>' +
      '<line x1="' + ax + '" y1="25" x2="' + ax + '" y2="125" stroke="var(--accent-ink)" stroke-width="2" stroke-dasharray="5 4"/><rect x="' + ax + '" y="113" width="12" height="12" fill="none" stroke="var(--accent-ink)"/>' +
      '<text x="105" y="143" font-size="13" text-anchor="middle" fill="var(--ink)">' + a + ' cm</text><text x="' + (ax - 6) + '" y="80" font-size="13" text-anchor="end" fill="var(--accent-ink)">' + t + ' cm</text>');
    var c = choose(r, ans, [a * t, a + t, 2 * (a + t), ans + a], { show: function (x) { return f(x) + ' cm²'; } });
    return { q: 'Perhatikan segitiga berikut!' + fig + 'Luas segitiga tersebut adalah ....', o: c.o, k: c.k,
      p: 'Luas segitiga = ' + F(1, 2) + ' × alas × tinggi.<br>= ' + F(1, 2) + ' × ' + a + ' × ' + t + ' = ' + F(1, 2) + ' × ' + a * t + ' = <b>' + ans + ' cm²</b>.<br><i>Ingat:</i> tinggi segitiga tegak lurus dengan alasnya (garis putus-putus).' };
  });

  add('m10', G, 'Luas dan keliling bangun gabungan', PN, 'pg', function (r) {
    var W = ri(r, 8, 14), H = ri(r, 7, 12), w1 = ri(r, 3, W - 3), h2 = ri(r, 2, H - 3), area = W * h2 + w1 * (H - h2), K = 2 * (W + H), mode = r() < 0.6;
    var s = Math.min(164 / W, 140 / H), x0 = 51, y0 = 22, X = function (v) { return (x0 + v * s).toFixed(1); }, Y = function (v) { return (y0 + v * s).toFixed(1); };
    var fig = svg(260, 200, '<polygon points="' + X(0) + ',' + Y(0) + ' ' + X(w1) + ',' + Y(0) + ' ' + X(w1) + ',' + Y(H - h2) + ' ' + X(W) + ',' + Y(H - h2) + ' ' + X(W) + ',' + Y(H) + ' ' + X(0) + ',' + Y(H) + '" fill="var(--fill-shade)" stroke="var(--line)" stroke-width="2"/>' +
      '<text x="' + X(w1 / 2) + '" y="' + (y0 - 6) + '" font-size="13" text-anchor="middle" fill="var(--ink)">' + w1 + ' cm</text>' +
      '<text x="' + (x0 - 6) + '" y="' + Y(H / 2) + '" font-size="13" text-anchor="end" fill="var(--ink)">' + H + ' cm</text>' +
      '<text x="' + X(W / 2) + '" y="' + (+Y(H) + 16) + '" font-size="13" text-anchor="middle" fill="var(--ink)">' + W + ' cm</text>' +
      '<text x="' + (+X(W) + 5) + '" y="' + Y(H - h2 / 2) + '" font-size="13" fill="var(--ink)">' + h2 + ' cm</text>', 270);
    if (mode) {
      var c = choose(r, area, [W * H, W * h2 + w1 * H, K, area + w1, W * h2], { show: function (x) { return f(x) + ' cm²'; } });
      return { q: 'Perhatikan bangun berikut!' + fig + 'Luas bangun tersebut adalah ....', o: c.o, k: c.k,
        p: 'Potong menjadi 2 persegi panjang:<br>• Bawah: ' + W + ' × ' + h2 + ' = ' + W * h2 + ' cm²<br>• Atas kiri: ' + w1 + ' × (' + H + ' − ' + h2 + ') = ' + w1 + ' × ' + (H - h2) + ' = ' + w1 * (H - h2) + ' cm²<br>Luas = ' + W * h2 + ' + ' + w1 * (H - h2) + ' = <b>' + area + ' cm²</b>.' };
    }
    var c2 = choose(r, K, [W + H + w1 + h2, area, K - (H - h2), K + w1], { show: function (x) { return f(x) + ' cm'; } });
    return { q: 'Perhatikan bangun berikut!' + fig + 'Keliling bangun tersebut adalah ....', o: c2.o, k: c2.k,
      p: 'Jumlahkan semua sisi luarnya:<br>' + w1 + ' + ' + (H - h2) + ' + ' + (W - w1) + ' + ' + h2 + ' + ' + W + ' + ' + H + ' = <b>' + K + ' cm</b>.<br><i>Cara cepat:</i> keliling bangun "L" ini sama dengan keliling persegi panjang ' + W + ' × ' + H + ' = 2 × (' + W + ' + ' + H + ') = ' + K + ' cm.' };
  });

  add('m10', G, 'Membandingkan keliling dan luas', PN, 'kat', function (r) {
    var s = ri(r, 4, 12), p, l; do { p = ri(r, 3, 15); l = ri(r, 2, p - 1); } while (p === l);
    var t1 = r() < 0.5, t2 = r() < 0.5, Ls = s * s, Lp = p * l, Kp = 2 * (p + l);
    var cmp = Ls === Lp ? ['Luas persegi sama dengan luas persegi panjang.', true] : r() < 0.5 ? ['Luas persegi lebih besar daripada luas persegi panjang.', Ls > Lp] : ['Luas persegi lebih kecil daripada luas persegi panjang.', Ls < Lp];
    var c = kat([['Luas persegi adalah ' + (t1 ? Ls : 4 * s) + ' cm².', t1 || Ls === 4 * s, 'Luas persegi = ' + s + ' × ' + s + ' = ' + Ls + ' cm²'],
      ['Keliling persegi panjang adalah ' + (t2 ? Kp : Lp) + ' cm.', t2 || Kp === Lp, 'Keliling = 2 × (' + p + ' + ' + l + ') = ' + Kp + ' cm'],
      [cmp[0], cmp[1], 'Luas persegi ' + Ls + ' cm², luas persegi panjang ' + p + ' × ' + l + ' = ' + Lp + ' cm²']]);
    return { q: 'Sebuah persegi mempunyai sisi ' + s + ' cm. Sebuah persegi panjang berukuran ' + p + ' cm × ' + l + ' cm.<br>' + BS, o: c.o, k: c.k, p: c.pp };
  });

  add('m10', G, 'Luas segiempat', AP, 'pg', function (r) {
    var mode = ri(r, 0, 2), ans, q, p, w;
    if (mode === 0) { var a = ri(r, 6, 20), t = ri(r, 4, 12); ans = a * t; q = 'Sebuah jajargenjang mempunyai alas ' + a + ' cm dan tinggi ' + t + ' cm. Luasnya adalah ....'; p = 'Luas jajargenjang = alas × tinggi = ' + a + ' × ' + t + ' = <b>' + ans + ' cm²</b>.'; w = [ans / 2, 2 * (a + t), a + t]; }
    else if (mode === 1) { var d1 = ri(r, 3, 12) * 2, d2 = ri(r, 4, 20); ans = d1 * d2 / 2; q = 'Sebuah belah ketupat mempunyai panjang diagonal ' + d1 + ' cm dan ' + d2 + ' cm. Luasnya adalah ....'; p = 'Luas belah ketupat = ' + F('d₁ × d₂', 2) + ' = ' + F(d1 + ' × ' + d2, 2) + ' = <b>' + ans + ' cm²</b>.'; w = [d1 * d2, d1 + d2, 2 * (d1 + d2)]; }
    else { var a1 = ri(r, 4, 12), b1 = a1 + ri(r, 2, 10), t1 = ri(r, 2, 10) * 2; ans = (a1 + b1) * t1 / 2; q = 'Sebuah trapesium mempunyai sisi sejajar ' + a1 + ' cm dan ' + b1 + ' cm, serta tinggi ' + t1 + ' cm. Luasnya adalah ....'; p = 'Luas trapesium = ' + F('(a + b) × t', 2) + ' = ' + F('(' + a1 + ' + ' + b1 + ') × ' + t1, 2) + ' = ' + F((a1 + b1) * t1, 2) + ' = <b>' + ans + ' cm²</b>.'; w = [(a1 + b1) * t1, a1 * b1, ans + t1]; }
    var c = choose(r, ans, w, { show: function (x) { return f(x) + ' cm²'; } });
    return { q: q, o: c.o, k: c.k, p: p };
  });

  add('m11', G, 'Volume balok', AP, 'pg', function (r) {
    var p = ri(r, 3, 10) * 10, l = ri(r, 2, 6) * 10, t = ri(r, 2, 8) * 10, vol = p * l * t, liter = vol / 1000;
    var fr = pick(r, [[1, 1], [1, 2], [3, 4], [2, 5], [4, 5]]); if ((liter * fr[0]) % fr[1]) fr = [1, 1];
    var ans = liter * fr[0] / fr[1], wadah = pick(r, ['akuarium', 'bak mandi', 'kolam ikan kecil', 'tangki air']);
    var c = choose(r, ans, [vol / 100, liter * 10, fr[1] > 1 ? liter : ans * 2, ans + 10], { show: function (x) { return f(x) + ' liter'; }, unit: 5 });
    return { q: 'Sebuah ' + wadah + ' berbentuk balok berukuran panjang ' + p + ' cm, lebar ' + l + ' cm, dan tinggi ' + t + ' cm. ' + (fr[1] > 1 ? wadah.charAt(0).toUpperCase() + wadah.slice(1) + ' itu terisi air ' + F(fr[0], fr[1]) + ' bagiannya.' : wadah.charAt(0).toUpperCase() + wadah.slice(1) + ' itu diisi air sampai penuh.') + '<br>Volume air di dalamnya adalah ....', o: c.o, k: c.k,
      p: 'Volume balok = p × l × t = ' + p + ' × ' + l + ' × ' + t + ' = ' + f(vol) + ' cm³.<br>1 liter = 1.000 cm³ → ' + f(vol) + ' : 1.000 = ' + f(liter) + ' liter.' + (fr[1] > 1 ? '<br>Air ' + F(fr[0], fr[1]) + ' bagian = ' + F(fr[0], fr[1]) + ' × ' + f(liter) + ' = <b>' + f(ans) + ' liter</b>.' : '<br>Jadi volume air <b>' + f(ans) + ' liter</b>.') };
  });

  add('m11', G, 'Volume kubus', AP, 'pg', function (r) {
    if (r() < 0.6) {
      var s = ri(r, 3, 15), ans = s * s * s;
      var c = choose(r, ans, [s * s * 6, s * 12, s * s, s * 3], { show: function (x) { return f(x) + ' cm³'; } });
      return { q: 'Sebuah kotak berbentuk kubus mempunyai panjang rusuk ' + s + ' cm. Volume kotak tersebut adalah ....', o: c.o, k: c.k, p: 'Volume kubus = s × s × s = ' + s + ' × ' + s + ' × ' + s + ' = <b>' + f(ans) + ' cm³</b>.' };
    }
    var s2 = ri(r, 2, 10), V = s2 * s2 * s2;
    var c2 = choose(r, s2, [s2 + 1, s2 - 1, s2 * s2, Math.round(V / 3)], { show: function (x) { return x + ' cm'; } });
    return { q: 'Sebuah kubus mempunyai volume ' + f(V) + ' cm³. Panjang rusuk kubus tersebut adalah ....', o: c2.o, k: c2.k, p: 'Cari bilangan yang jika dikalikan tiga kali dengan dirinya sendiri hasilnya ' + f(V) + '.<br>' + s2 + ' × ' + s2 + ' × ' + s2 + ' = ' + f(V) + '. Jadi rusuknya <b>' + s2 + ' cm</b>.' };
  });

  add('m11', G, 'Volume dengan kubus satuan', PP, 'pg', function (r) {
    var p = ri(r, 2, 5), l = ri(r, 1, 3), t = ri(r, 1, 3), list = [];
    for (var z = 0; z < t; z++) for (var y = 0; y < l; y++) for (var x = 0; x < p; x++) list.push([x, y, z]);
    var ans = p * l * t, c = choose(r, ans, [p + l + t, p * l, ans + p, 2 * (p * l + p * t + l * t)], { show: function (x) { return x + ' kubus satuan'; } });
    return { q: 'Sebuah balok disusun dari kubus-kubus satuan seperti gambar berikut.' + cubes(list, { noLabel: true }) + 'Volume balok tersebut adalah ....', o: c.o, k: c.k,
      p: 'Panjang = ' + p + ' kubus, lebar = ' + l + ' kubus, tinggi = ' + t + ' kubus.<br>Volume = ' + p + ' × ' + l + ' × ' + t + ' = <b>' + ans + ' kubus satuan</b>.' };
  });

  add('m12', G, 'Besar sudut pada jam', PP, 'pg', function (r) {
    var h = ri(r, 1, 11), ans = Math.min(30 * h, 360 - 30 * h);
    var c = choose(r, ans, [30 * h, 360 - ans, ans + 30, ans - 30, h * 15], { show: function (x) { return x + '°'; }, unit: 30 });
    return { q: 'Besar sudut terkecil yang dibentuk jarum pendek dan jarum panjang jam pada pukul ' + jam(h * 60) + ' adalah ....', o: c.o, k: c.k,
      p: 'Jarak antara dua angka berdekatan pada jam = 360° : 12 = 30°.<br>Pukul ' + jam(h * 60) + ': jarum panjang di angka 12, jarum pendek di angka ' + h + '. Jaraknya ' + Math.min(h, 12 - h) + ' angka.<br>' + Math.min(h, 12 - h) + ' × 30° = <b>' + ans + '°</b>.', w: 'jam' };
  });

  add('m12', G, 'Jenis sudut', PP, 'mcma', function (r) {
    var target = r() < 0.5 ? 'lancip' : 'tumpul', ok = [], no = [];
    while (ok.length < 3) { var v = target === 'lancip' ? ri(r, 2, 17) * 5 : ri(r, 19, 35) * 5; if (ok.indexOf(v) < 0) ok.push(v); }
    no = [90, target === 'lancip' ? ri(r, 19, 35) * 5 : ri(r, 2, 17) * 5, 180]; no = shuf(r, no).slice(0, 2);
    function jenis(v) { return v < 90 ? 'lancip' : v === 90 ? 'siku-siku' : v < 180 ? 'tumpul' : 'lurus'; }
    var c = mcma(r, ok.concat(no).map(function (v) { return [v + '°', jenis(v) === target, v + '° adalah sudut ' + jenis(v)]; }));
    return { q: 'Pilih semua sudut yang termasuk <b>sudut ' + target + '</b>!' + MCMA, o: c.o, k: c.k,
      p: 'Sudut lancip &lt; 90°; siku-siku = 90°; tumpul antara 90° dan 180°; lurus = 180°.<br>' + c.pp, w: 'sudut' };
  });

  var TAKSIR = [
    ['Tinggi pintu kelas sekitar 2 m.', true, 'Pintu sedikit lebih tinggi dari orang dewasa'],
    ['Berat seekor kucing dewasa sekitar 40 kg.', false, 'Kucing dewasa hanya sekitar 3–5 kg'],
    ['Isi satu gelas minum sekitar 250 ml.', true, 'Gelas minum biasa berisi 200–250 ml'],
    ['Panjang pensil baru sekitar 18 cm.', true, 'Pensil baru kira-kira sepanjang jengkal orang dewasa'],
    ['Berat sebutir telur ayam sekitar 60 g.', true, 'Telur ayam beratnya 50–65 g'],
    ['Panjang lapangan sepak bola sekitar 100 cm.', false, 'Lapangan sepak bola panjangnya sekitar 100 m'],
    ['Berat seorang murid kelas 6 sekitar 35 kg.', true, 'Murid kelas 6 umumnya 30–40 kg'],
    ['Isi sebuah galon air minum sekitar 19 liter.', true, 'Galon air minum isi ulang berisi ±19 liter'],
    ['Tinggi tiang bendera sekolah sekitar 70 cm.', false, 'Tiang bendera sekolah tingginya sekitar 7 m'],
    ['Panjang meja belajar sekitar 1 m.', true, 'Meja belajar umumnya 1–1,2 m'],
    ['Berat sebuah buku tulis sekitar 5 kg.', false, 'Buku tulis hanya sekitar 50–100 g'],
    ['Isi sebuah sendok makan sekitar 15 ml.', true, 'Satu sendok makan ±15 ml'],
    ['Jarak rumah ke sekolah dengan berjalan kaki 10 menit sekitar 800 m.', true, 'Orang berjalan kaki sekitar 80 m setiap menit'],
    ['Tinggi seekor gajah dewasa sekitar 30 cm.', false, 'Gajah dewasa tingginya sekitar 3 m'],
    ['Lama waktu tidur malam anak SD sekitar 9 jam.', true, 'Anak SD disarankan tidur 9–11 jam'],
    ['Panjang penghapus sekitar 5 m.', false, 'Penghapus hanya sekitar 5 cm']];
  add('m12', G, 'Penaksiran ukuran', PP, 'kat', function (r) {
    var sel; do { sel = shuf(r, TAKSIR).slice(0, 4); } while (sel.every(function (x) { return x[1]; }) || sel.every(function (x) { return !x[1]; }));
    var c = kat(sel);
    return { q: 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap taksiran ukuran berikut!', o: c.o, k: c.k, p: c.pp };
  });

  /* =============== DATA =============== */
  var KAT = [['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'], ['Kelas 2', 'Kelas 3', 'Kelas 4', 'Kelas 5', 'Kelas 6'], ['Januari', 'Februari', 'Maret', 'April', 'Mei'], ['Ani', 'Beni', 'Cita', 'Dedi', 'Euis']];
  var IKON = [['📘', 'Banyak Buku yang Dipinjam', 'buku'], ['🍎', 'Banyak Apel yang Terjual', 'buah'], ['🌳', 'Banyak Pohon yang Ditanam', 'pohon'], ['🥚', 'Banyak Telur yang Dikumpulkan', 'butir'], ['🚲', 'Banyak Sepeda yang Diparkir', 'sepeda']];
  add('m13', G === D ? D : D, 'Membaca piktogram', PP, 'pg', function (r) {
    var cat = pick(r, KAT).slice(0, 4), ic = pick(r, IKON), k = pick(r, [2, 4, 5, 10]), n = cat.map(function () { return ri(r, 1, 7); });
    var mode = ri(r, 0, 2), ans, q, p, w;
    var vals = n.map(function (x) { return x * k; });
    if (mode === 0) { var i = ri(r, 0, 3); ans = vals[i]; q = 'Banyak ' + ic[2] + ' pada ' + cat[i] + ' adalah ....'; p = cat[i] + ' ada ' + n[i] + ' gambar. ' + n[i] + ' × ' + k + ' = <b>' + ans + ' ' + ic[2] + '</b>.'; w = [n[i], ans + k, ans - k, n[i] + k]; }
    else if (mode === 1) { ans = vals.reduce(function (a, b) { return a + b; }, 0); var tg = n.reduce(function (a, b) { return a + b; }, 0); q = 'Jumlah seluruh ' + ic[2] + ' adalah ....'; p = 'Jumlah gambar = ' + n.join(' + ') + ' = ' + tg + '.<br>' + tg + ' × ' + k + ' = <b>' + ans + ' ' + ic[2] + '</b>.'; w = [tg, ans + k, ans - k, ans + 2 * k]; }
    else { var mx = Math.max.apply(null, n), mn = Math.min.apply(null, n); if (mx === mn) { n[0]++; vals[0] += k; mx = Math.max.apply(null, n); } ans = (mx - mn) * k; q = 'Selisih ' + ic[2] + ' yang paling banyak dan paling sedikit adalah ....'; p = 'Paling banyak ' + mx + ' gambar, paling sedikit ' + mn + ' gambar. Selisih ' + (mx - mn) + ' gambar.<br>' + (mx - mn) + ' × ' + k + ' = <b>' + ans + ' ' + ic[2] + '</b>.'; w = [mx - mn, ans + k, mx * k, ans - k]; }
    var c = choose(r, ans, w, { show: function (x) { return x + ' ' + ic[2]; }, unit: k });
    return { q: 'Perhatikan piktogram berikut!' + pikto(ic[1], cat.map(function (x, i) { return [x, n[i]]; }), ic[0], k + ' ' + ic[2]) + q, o: c.o, k: c.k, p: 'Setiap gambar ' + ic[0] + ' mewakili ' + k + ' ' + ic[2] + '.<br>' + p };
  });

  add('m13', D, 'Menyajikan data dalam piktogram', PP, 'pg', function (r) {
    var k = pick(r, [2, 3, 4, 5, 10]), n = ri(r, 3, 9), v = n * k, ic = pick(r, IKON);
    var c = choose(r, n, [v, n + 1, n - 1, v - k], { show: function (x) { return x + ' gambar'; } });
    return { q: 'Kelas 6 akan membuat piktogram. Setiap gambar ' + ic[0] + ' mewakili ' + k + ' ' + ic[2] + '. Jika ada ' + v + ' ' + ic[2] + ', banyak gambar yang harus dibuat adalah ....', o: c.o, k: c.k,
      p: 'Banyak gambar = ' + v + ' : ' + k + ' = <b>' + n + ' gambar</b>.' };
  });

  function batang(r) {
    var cat = pick(r, KAT), step = pick(r, [5, 10]), v;
    do { v = cat.map(function () { return ri(r, 1, 8) * step; }); } while (v.filter(function (x) { return x === Math.max.apply(null, v); }).length > 1 || v.filter(function (x) { return x === Math.min.apply(null, v); }).length > 1);
    var ic = pick(r, [['pengunjung perpustakaan', 'orang'], ['hasil panen tomat (kg)', 'kg'], ['murid yang membawa bekal', 'murid'], ['botol plastik yang dikumpulkan', 'botol'], ['tabungan (ribu rupiah)', 'ribu rupiah']]);
    return { cat: cat, v: v, step: step, ic: ic, fig: barChart(cat.map(function (x) { return /^Kelas/.test(x) ? x.replace('Kelas ', 'Kls ') : x.length > 6 ? x.slice(0, 3) : x; }), v, { max: step * 9, step: step, ylabel: ic[1] }) };
  }
  add('m14', D, 'Membaca diagram batang', PP, 'pg', function (r) {
    var b = batang(r), v = b.v, mode = ri(r, 0, 3), ans, q, p, w, show = function (x) { return f(x) + ' ' + b.ic[1]; };
    var mx = Math.max.apply(null, v), mn = Math.min.apply(null, v), tot = v.reduce(function (a, c) { return a + c; }, 0);
    if (mode === 0) { ans = mx - mn; q = 'Selisih data yang paling banyak dan paling sedikit adalah ....'; p = 'Paling banyak ' + b.cat[v.indexOf(mx)] + ' (' + mx + '), paling sedikit ' + b.cat[v.indexOf(mn)] + ' (' + mn + ').<br>Selisih = ' + mx + ' − ' + mn + ' = <b>' + show(ans) + '</b>.'; w = [mx, mn, mx + mn, ans + b.step]; }
    else if (mode === 1) { ans = tot; q = 'Jumlah seluruh data pada diagram adalah ....'; p = v.join(' + ') + ' = <b>' + show(tot) + '</b>.'; w = [tot - b.step, tot + b.step, mx * 5, tot - mn]; }
    else if (mode === 2) { var i = ri(r, 0, 4), j; do { j = ri(r, 0, 4); } while (j === i || v[j] === v[i]); ans = Math.abs(v[i] - v[j]); q = 'Selisih data ' + b.cat[i] + ' dan ' + b.cat[j] + ' adalah ....'; p = b.cat[i] + ' = ' + v[i] + ', ' + b.cat[j] + ' = ' + v[j] + '.<br>Selisih = <b>' + show(ans) + '</b>.'; w = [v[i] + v[j], ans + b.step, v[i], v[j]]; }
    else {
      var c0 = choose(r, b.cat[v.indexOf(mx)], b.cat);
      return { q: 'Diagram berikut menunjukkan ' + b.ic[0] + '.' + b.fig + 'Data yang <b>paling banyak</b> terdapat pada ....', o: c0.o, k: c0.k, p: 'Cari batang yang <b>paling tinggi</b>, yaitu ' + b.cat[v.indexOf(mx)] + ' (' + mx + ').' };
    }
    var c = choose(r, ans, w, { show: show, unit: b.step });
    return { q: 'Diagram berikut menunjukkan ' + b.ic[0] + '.' + b.fig + q, o: c.o, k: c.k, p: p };
  });

  add('m14', D, 'Menyimpulkan data diagram batang', PN, 'kat', function (r) {
    var b = batang(r), v = b.v, tot = v.reduce(function (a, c) { return a + c; }, 0), mn = Math.min.apply(null, v), i, j;
    do { i = ri(r, 0, 4); j = ri(r, 0, 4); } while (i === j || v[i] === v[j]);
    var d = Math.abs(v[i] - v[j]), big = v[i] > v[j] ? i : j, sml = big === i ? j : i;
    var t1 = r() < 0.5, t2 = r() < 0.5, t3 = r() < 0.5, other = (v.indexOf(mn) + 1 + ri(r, 0, 3)) % 5;
    var c = kat([[b.cat[big] + ' lebih banyak ' + (t1 ? d : d + b.step) + ' daripada ' + b.cat[sml] + '.', t1, b.cat[big] + ' = ' + v[big] + ', ' + b.cat[sml] + ' = ' + v[sml] + ', selisihnya ' + d],
      ['Jumlah seluruh data adalah ' + (t2 ? tot : tot + b.step) + '.', t2, v.join(' + ') + ' = ' + tot],
      ['Data paling sedikit terdapat pada ' + (t3 ? b.cat[v.indexOf(mn)] : b.cat[other]) + '.', t3 || other === v.indexOf(mn), 'Batang terpendek adalah ' + b.cat[v.indexOf(mn)] + ' (' + mn + ')']]);
    return { q: 'Diagram berikut menunjukkan ' + b.ic[0] + '.' + b.fig + BS, o: c.o, k: c.k, p: c.pp };
  });

  add('m13', D, 'Menyajikan data dalam diagram batang', AP, 'pg', function (r) {
    var names = shuf(r, ['Ani', 'Budi', 'Cici', 'Dedi', 'Eli', 'Fadil']).slice(0, 4), v;
    do { v = names.map(function () { return ri(r, 1, 5) * 10; }); } while (v[0] === v[1] || v[2] === v[3]);
    function sm(x) { return barChart(names, x, { small: true, max: 50, step: 10 }); }
    var ans = sm(v), c = choose(r, ans, [sm([v[1], v[0], v[2], v[3]]), sm([v[0], v[1], v[3], v[2]]), sm(v.map(function (x, i) { return i === 1 ? (x === 50 ? 40 : x + 10) : x; }))]);
    return { q: 'Data tabungan empat anak (dalam ribu rupiah):' + tabel(['Nama'].concat(names), [['Tabungan'].concat(v.map(String))]) + 'Diagram batang yang sesuai dengan data tersebut adalah ....', o: c.o, k: c.k,
      p: 'Cocokkan tinggi setiap batang dengan tabel: ' + names.map(function (n, i) { return n + ' ' + v[i]; }).join(', ') + '. Pilihan yang lain ada batang yang tertukar atau tingginya salah.' };
  });

  add('m14', D, 'Membaca tabel frekuensi', PP, 'pg', function (r) {
    var nilai = [60, 70, 80, 90, 100], n;
    do { n = nilai.map(function () { return ri(r, 1, 10); }); } while (n.filter(function (x) { return x === Math.max.apply(null, n); }).length > 1);
    var tbl = tabel(['Nilai'].concat(nilai.map(String)), [['Banyak murid'].concat(n.map(String))]), mode = ri(r, 0, 2), ans, q, p, w;
    var tot = n.reduce(function (a, b) { return a + b; }, 0);
    if (mode === 0) { var th = pick(r, [70, 80, 90]), idx = nilai.indexOf(th), s = n.slice(idx); ans = s.reduce(function (a, b) { return a + b; }, 0); q = 'Banyak murid yang mendapat nilai <b>' + th + ' atau lebih</b> adalah ....'; p = 'Nilai ' + th + ' atau lebih: ' + nilai.slice(idx).join(', ') + '.<br>' + s.join(' + ') + ' = <b>' + ans + ' murid</b>.'; w = [ans - n[idx], tot - ans, ans + 1, tot]; }
    else if (mode === 1) { ans = tot; q = 'Banyak murid seluruhnya adalah ....'; p = n.join(' + ') + ' = <b>' + tot + ' murid</b>.'; w = [tot - 1, tot + 2, 5, nilai.length + tot]; }
    else { var mi = n.indexOf(Math.max.apply(null, n)); var c0 = choose(r, nilai[mi], nilai); return { q: 'Tabel berikut menunjukkan nilai ulangan murid kelas 6.' + tbl + 'Nilai yang paling banyak diperoleh murid adalah ....', o: c0.o, k: c0.k, p: 'Cari banyak murid yang paling besar, yaitu ' + n[mi] + ' murid pada nilai <b>' + nilai[mi] + '</b>. Nilai ini disebut <b>modus</b>.' }; }
    var c = choose(r, ans, w, { show: function (x) { return x + ' murid'; } });
    return { q: 'Tabel berikut menunjukkan nilai ulangan murid kelas 6.' + tbl + q, o: c.o, k: c.k, p: p };
  });

  add('m14', D, 'Menggunakan data (data yang hilang)', PN, 'pg', function (r) {
    var ctx = pick(r, [['buah kesukaan', ['Apel', 'Mangga', 'Jeruk', 'Pisang']], ['olahraga kesukaan', ['Sepak bola', 'Bulu tangkis', 'Renang', 'Voli']], ['warna kesukaan', ['Merah', 'Biru', 'Hijau', 'Kuning']]]);
    var v = ctx[1].map(function () { return ri(r, 3, 15); }), miss = ri(r, 0, 3), N = v.reduce(function (a, b) { return a + b; }, 0);
    var known = v.filter(function (x, i) { return i !== miss; }), sk = known.reduce(function (a, b) { return a + b; }, 0);
    var c = choose(r, v[miss], [sk, N - known[0], v[miss] + 2, v[miss] - 2]);
    return { q: 'Sebanyak ' + N + ' murid ditanya tentang ' + ctx[0] + '-nya. Hasilnya sebagai berikut, tetapi satu data terhapus.' + tabel([ctx[0].charAt(0).toUpperCase() + ctx[0].slice(1), 'Banyak murid'], ctx[1].map(function (x, i) { return [x, i === miss ? '....' : String(v[i])]; })) + 'Banyak murid yang memilih ' + ctx[1][miss] + ' adalah ....', o: c.o, k: c.k,
      p: 'Jumlah data yang diketahui = ' + known.join(' + ') + ' = ' + sk + '.<br>' + ctx[1][miss] + ' = ' + N + ' − ' + sk + ' = <b>' + v[miss] + ' murid</b>.' };
  });

  add('m14', D, 'Menarik kesimpulan dari data', PN, 'mcma', function (r) {
    var names = ['Jalan kaki', 'Bersepeda', 'Diantar orang tua', 'Angkutan umum'], v;
    do { v = names.map(function () { return ri(r, 2, 15); }); } while (v.filter(function (x) { return x === Math.max.apply(null, v); }).length > 1);
    var tot = v.reduce(function (a, b) { return a + b; }, 0), mx = v.indexOf(Math.max.apply(null, v)), st = [];
    var i = ri(r, 0, 3), j = (i + 1 + ri(r, 0, 2)) % 4;
    st.push(['Murid yang ' + names[i].toLowerCase() + ' lebih banyak daripada yang ' + names[j].toLowerCase() + '.', v[i] > v[j], names[i] + ' ' + v[i] + ', ' + names[j] + ' ' + v[j]]);
    var t2 = r() < 0.5; st.push(['Banyak murid seluruhnya ' + (t2 ? tot : tot + 3) + ' orang.', t2, 'Jumlah = ' + v.join(' + ') + ' = ' + tot]);
    st.push(['Cara berangkat yang paling banyak dipilih adalah ' + names[mx].toLowerCase() + '.', true, names[mx] + ' paling banyak (' + v[mx] + ')']);
    var a = ri(r, 0, 3), b2 = (a + 2) % 4, t4 = r() < 0.5; st.push(['Murid yang ' + names[a].toLowerCase() + ' dan ' + names[b2].toLowerCase() + ' jumlahnya ' + (t4 ? v[a] + v[b2] : v[a] + v[b2] + 2) + ' orang.', t4, v[a] + ' + ' + v[b2] + ' = ' + (v[a] + v[b2])]);
    if (st.filter(function (x) { return x[1]; }).length < 2) { st[1] = ['Banyak murid seluruhnya ' + tot + ' orang.', true, 'Jumlah = ' + v.join(' + ') + ' = ' + tot]; }
    if (st.every(function (x) { return x[1]; })) { st[3] = ['Murid yang ' + names[a].toLowerCase() + ' dan ' + names[b2].toLowerCase() + ' jumlahnya ' + (v[a] + v[b2] + 2) + ' orang.', false, v[a] + ' + ' + v[b2] + ' = ' + (v[a] + v[b2])]; }
    var c = mcma(r, st);
    return { q: 'Data cara berangkat sekolah murid kelas 6:' + tabel(['Cara berangkat', 'Banyak murid'], names.map(function (x, k) { return [x, String(v[k])]; })) + 'Pilih semua kesimpulan yang <b>tepat</b>!' + MCMA, o: c.o, k: c.k, p: c.pp };
  });

  /* ---------- hasilkan soal ---------- */
  T.forEach(function (tm, ti) {
    var seen = {}, made = 0, seed = 1;
    while (made < VARIAN && seed < 200) {
      var r = RNG((ti + 1) * 7919 + seed * 104729); seed++;
      var o;
      try { o = tm.fn(r); } catch (e) { continue; }
      var key = o.q + '|' + o.o.join('|');
      if (seen[key] || o.k === -1 || (Array.isArray(o.k) && !o.k.length)) continue;
      seen[key] = 1; made++;
      BANK_MTK.push({ id: 'V' + (ti + 1) + '-' + made, tp: tm.tp, el: tm.el, sub: tm.sub, lv: o.lv || tm.lv, t: tm.t, q: o.q, o: o.o, k: o.k, p: o.p, w: o.w, lab: o.lab });
    }
  });
})();
