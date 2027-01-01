/* MATERI MATEMATIKA — mengikuti muatan TKA SD (Perkaban BSKAP 047/H/AN/2025):
   Bilangan (bilangan rasional), Geometri dan Pengukuran, Data.
   <div class="w" data-w="..."></div> = alat peraga interaktif (lihat js/widgets.js) */
window.MATERI = window.MATERI || [];
(function () {
  function ingat(x) { return '<div class="ingat"><b>💡 Ingat!</b><br>' + x + '</div>'; }
  function contoh(soal, jawab) { return '<div class="contoh"><div class="ct">✏️ Contoh</div>' + soal + '<details><summary>Lihat penyelesaian</summary>' + jawab + '</details></div>'; }
  function W(n) { return '<div class="w" data-w="' + n + '"></div>'; }

  MATERI.push(
  { id: 'm1', mapel: 'mtk', el: 'Bilangan', ikon: '🍕', judul: 'Pecahan Senilai, Membandingkan, dan Mengurutkan',
    isi:
    '<h3>Apa itu pecahan?</h3><p>Pecahan menyatakan <b>bagian dari keseluruhan</b>. Pada pecahan ' + F(3, 4) + ', angka atas (3) disebut <b>pembilang</b>, angka bawah (4) disebut <b>penyebut</b>.</p>' +
    fracBar(4, 3) + '<p class="cap">Gambar: ' + F(3, 4) + ' artinya 3 bagian diarsir dari 4 bagian sama besar.</p>' +
    '<h3>Pecahan senilai</h3><p>Pecahan senilai adalah pecahan yang <b>nilainya sama</b> walaupun angkanya berbeda. Caranya: kalikan atau bagi pembilang dan penyebut dengan bilangan yang <b>sama</b>.</p>' +
    '<div class="row-fig">' + fracBar(2, 1) + '<span class="eq">=</span>' + fracBar(4, 2) + '<span class="eq">=</span>' + fracBar(8, 4) + '</div>' +
    '<p class="cap">' + F(1, 2) + ' = ' + F(2, 4) + ' = ' + F(4, 8) + ' — luas bagian yang diarsir tetap sama!</p>' +
    W('pecahan') +
    '<h3>Membandingkan pecahan</h3><ol><li><b>Penyebut sama</b> → bandingkan pembilangnya. ' + F(5, 8) + ' &gt; ' + F(3, 8) + '.</li>' +
    '<li><b>Pembilang sama</b> → penyebut lebih kecil, nilainya lebih besar. ' + F(1, 3) + ' &gt; ' + F(1, 5) + '.</li>' +
    '<li><b>Berbeda semua</b> → samakan penyebut (pakai KPK) atau ubah ke desimal.</li></ol>' +
    W('banding') +
    contoh('Urutkan dari yang terkecil: ' + F(2, 3) + ', ' + F(1, 2) + ', ' + F(3, 4) + '.',
      'KPK dari 3, 2, 4 = 12.<br>' + F(2, 3) + ' = ' + F(8, 12) + ', ' + F(1, 2) + ' = ' + F(6, 12) + ', ' + F(3, 4) + ' = ' + F(9, 12) + '.<br>Urutan: <b>' + F(1, 2) + ', ' + F(2, 3) + ', ' + F(3, 4) + '</b>.') +
    ingat('Menyederhanakan pecahan = membagi pembilang dan penyebut dengan <b>FPB</b>-nya. Contoh: ' + F(12, 18) + ' → FPB 6 → ' + F(2, 3) + '.') },

  { id: 'm2', mapel: 'mtk', el: 'Bilangan', ikon: '💯', judul: 'Pecahan, Desimal, dan Persen',
    isi:
    '<h3>Tiga bentuk, satu nilai</h3><p>Nilai yang sama bisa ditulis dalam bentuk <b>pecahan</b>, <b>desimal</b>, atau <b>persen</b>.</p>' +
    tabel(['Pecahan', 'Desimal', 'Persen'], [[F(1, 2), '0,5', '50%'], [F(1, 4), '0,25', '25%'], [F(3, 4), '0,75', '75%'], [F(1, 5), '0,2', '20%'], [F(1, 10), '0,1', '10%'], [F(1, 8), '0,125', '12,5%']]) +
    '<h3>Cara mengubah</h3><ul><li><b>Pecahan → desimal</b>: bagi pembilang dengan penyebut, atau jadikan penyebut 10/100/1.000. ' + F(3, 5) + ' = ' + F(6, 10) + ' = 0,6.</li>' +
    '<li><b>Pecahan → persen</b>: jadikan penyebut 100, atau kalikan dengan 100%. ' + F(3, 5) + ' × 100% = 60%.</li>' +
    '<li><b>Persen → pecahan</b>: tulis per 100 lalu sederhanakan. 35% = ' + F(35, 100) + ' = ' + F(7, 20) + '.</li>' +
    '<li><b>Desimal → pecahan</b>: 0,45 = ' + F(45, 100) + ' = ' + F(9, 20) + '.</li></ul>' +
    W('persen') +
    '<h3>Persen dalam kehidupan sehari-hari</h3><p>Persen sering dipakai untuk <b>diskon</b>. Diskon 20% dari Rp50.000 = ' + F(20, 100) + ' × 50.000 = Rp10.000. Harga bayar = 50.000 − 10.000 = Rp40.000.</p>' +
    contoh('Mana yang lebih besar: 0,7 atau ' + F(3, 4) + '?', F(3, 4) + ' = 0,75. Karena 0,75 &gt; 0,7, maka <b>' + F(3, 4) + ' lebih besar</b>.') +
    ingat('Trik cepat persen: <b>10%</b> = bagi 10. <b>5%</b> = setengah dari 10%. <b>50%</b> = bagi 2. <b>25%</b> = bagi 4.') },

  { id: 'm3', mapel: 'mtk', el: 'Bilangan', ikon: '➕', judul: 'Operasi Hitung Bilangan Cacah',
    isi:
    '<h3>Urutan operasi hitung campuran</h3><div class="steps"><div>1️⃣ Kerjakan yang di dalam <b>kurung ( )</b></div><div>2️⃣ Kerjakan <b>× dan :</b> (dari kiri ke kanan)</div><div>3️⃣ Kerjakan <b>+ dan −</b> (dari kiri ke kanan)</div></div>' +
    contoh('Hitung 48 : 6 + 7 × 5 − 12', '48 : 6 = 8 dan 7 × 5 = 35.<br>8 + 35 − 12 = <b>31</b>.') +
    '<h3>Memodelkan soal cerita</h3><p>Tentukan apa yang diketahui dan apa yang ditanya. Cari hubungan antara keduanya, lalu tulis kalimat matematika yang sesuai.</p>' +
    contoh('Setiap kotak berisi 6 pensil. Ada 24 pensil. Berapa kotak yang terisi penuh?', 'Jumlah kotak × 6 = 24. Karena yang ditanya banyak kotak, hitung 24 : 6 = <b>4 kotak</b>.') +
    '<h3>Penaksiran (perkiraan)</h3><p>Bulatkan bilangan ke puluhan/ratusan/ribuan terdekat agar mudah dihitung. Angka 5 ke atas dibulatkan <b>ke atas</b>, di bawah 5 dibulatkan <b>ke bawah</b>.<br>Contoh: 68.500 + 39.800 ≈ 69.000 + 40.000 = 109.000.</p>' +
    W('taksir') +
    ingat('Dalam soal "paling sedikit berapa bus/kotak", jika pembagian bersisa, hasilnya <b>dibulatkan ke atas</b> karena sisa juga perlu tempat.') },

  { id: 'm4', mapel: 'mtk', el: 'Bilangan', ikon: '🧮', judul: 'Operasi Hitung Pecahan',
    isi:
    '<h3>Penjumlahan dan pengurangan</h3><p>Samakan dulu penyebutnya (pakai KPK), lalu jumlahkan/kurangkan pembilangnya saja.</p>' +
    '<div class="box">' + F(1, 2) + ' + ' + F(1, 3) + ' = ' + F(3, 6) + ' + ' + F(2, 6) + ' = ' + F(5, 6) + '</div>' +
    '<p>Untuk <b>pecahan campuran</b>, ubah dulu menjadi pecahan biasa: ' + M(2, 1, 4) + ' = ' + F('(2 × 4) + 1', 4) + ' = ' + F(9, 4) + '.</p>' +
    '<h3>Perkalian pecahan dengan bilangan asli</h3><p>Kalikan bilangan asli dengan <b>pembilang</b>, penyebut tetap.</p><div class="box">3 × ' + F(2, 5) + ' = ' + F(6, 5) + ' = ' + M(1, 1, 5) + '</div>' +
    '<div class="row-fig">' + fracBar(5, 2) + fracBar(5, 2) + fracBar(5, 2) + '</div><p class="cap">Tiga kali ' + F(2, 5) + ' = 6 bagian per-lima = ' + F(6, 5) + '.</p>' +
    '<h3>Pembagian pecahan dengan bilangan asli</h3><p>Kalikan <b>penyebut</b> dengan bilangan asli (sama dengan mengalikan dengan kebalikannya).</p><div class="box">' + F(3, 4) + ' : 3 = ' + F(3, 4) + ' × ' + F(1, 3) + ' = ' + F(3, 12) + ' = ' + F(1, 4) + '</div>' +
    W('opPecahan') +
    contoh('Ibu punya ' + M(2, 1, 2) + ' kg tepung. Dipakai ' + M(1, 3, 4) + ' kg. Sisa?', F(5, 2) + ' − ' + F(7, 4) + ' = ' + F(10, 4) + ' − ' + F(7, 4) + ' = <b>' + F(3, 4) + ' kg</b>.') +
    ingat('Soal "bagian sisanya" → hitung dulu <b>1 − bagian yang terpakai</b>, lalu cari nilai satu bagian.') },

  { id: 'm5', mapel: 'mtk', el: 'Bilangan', ikon: '🔢', judul: 'Kelipatan, Faktor, KPK, dan FPB',
    isi:
    '<h3>Kelipatan dan faktor</h3><ul><li><b>Kelipatan</b> 4: 4, 8, 12, 16, 20, ... (hasil perkalian 4 dengan 1, 2, 3, ...)</li><li><b>Faktor</b> 12: 1, 2, 3, 4, 6, 12 (bilangan yang membagi habis 12)</li></ul>' +
    '<h3>KPK dan FPB</h3><ul><li><b>KPK</b> = Kelipatan Persekutuan Terkecil → kelipatan bersama yang <b>paling kecil</b>.</li><li><b>FPB</b> = Faktor Persekutuan Terbesar → faktor bersama yang <b>paling besar</b>.</li></ul>' +
    W('kpk') +
    '<h3>Pohon faktor</h3>' + svg(220, 150,
      '<g font-size="15" text-anchor="middle" fill="var(--ink)"><circle cx="110" cy="20" r="16" fill="var(--soft)"/><text x="110" y="25">36</text>' +
      '<line x1="100" y1="34" x2="70" y2="62" stroke="var(--line)"/><line x1="120" y1="34" x2="150" y2="62" stroke="var(--line)"/>' +
      '<circle cx="62" cy="75" r="15" fill="var(--ok-soft)"/><text x="62" y="80">2</text><circle cx="155" cy="75" r="15" fill="var(--soft)"/><text x="155" y="80">18</text>' +
      '<line x1="146" y1="88" x2="125" y2="112" stroke="var(--line)"/><line x1="164" y1="88" x2="185" y2="112" stroke="var(--line)"/>' +
      '<circle cx="120" cy="125" r="15" fill="var(--ok-soft)"/><text x="120" y="130">2</text><circle cx="190" cy="125" r="15" fill="var(--soft)"/><text x="190" y="130">9</text></g>') +
    '<p class="cap">36 = 2 × 2 × 9 = 2² × 3². (9 masih bisa dipecah menjadi 3 × 3)</p>' +
    '<h3>Kapan pakai KPK atau FPB?</h3>' + tabel(['Ciri soal', 'Pakai'], [['"bersamaan lagi", "bertemu lagi", "menyala bersama"', '<b>KPK</b>'], ['"dibagi sama banyak", "paling banyak kantong/parsel"', '<b>FPB</b>']]) +
    ingat('KPK: ambil semua faktor prima dengan pangkat <b>terbesar</b>. FPB: ambil faktor prima yang <b>sama</b> dengan pangkat <b>terkecil</b>.') },

  { id: 'm6', mapel: 'mtk', el: 'Geometri dan Pengukuran', ikon: '🔷', judul: 'Bangun Datar',
    isi:
    '<p>Bangun datar yang diujikan: <b>segitiga, segiempat, dan segi banyak</b>.</p>' +
    '<div class="shapes">' +
      shp('Persegi', '<rect x="15" y="15" width="70" height="70"/>', '4 sisi sama, 4 sudut siku-siku') +
      shp('Persegi panjang', '<rect x="5" y="25" width="90" height="50"/>', 'Sisi berhadapan sama & sejajar, 4 sudut siku-siku') +
      shp('Jajargenjang', '<polygon points="25,75 95,75 75,25 5,25"/>', '2 pasang sisi sejajar, sudut berhadapan sama') +
      shp('Belah ketupat', '<polygon points="50,5 90,50 50,95 10,50"/>', '4 sisi sama, diagonal tegak lurus') +
      shp('Layang-layang', '<polygon points="50,5 85,40 50,95 15,40"/>', '2 pasang sisi berdekatan sama panjang') +
      shp('Trapesium', '<polygon points="5,80 95,80 70,25 30,25"/>', 'Tepat 1 pasang sisi sejajar') +
      shp('Segitiga', '<polygon points="50,10 92,85 8,85"/>', '3 sisi, jumlah sudut 180°') +
      shp('Segi enam', '<polygon points="30,10 70,10 92,50 70,90 30,90 8,50"/>', '6 sisi (beraturan: semua sama)') +
    '</div>' +
    '<h3>Jenis segitiga</h3><ul><li><b>Sama sisi</b>: 3 sisi sama, setiap sudut 60°.</li><li><b>Sama kaki</b>: 2 sisi sama.</li><li><b>Siku-siku</b>: punya sudut 90°.</li><li><b>Sembarang</b>: semua sisi berbeda.</li></ul>' +
    ingat('Segi banyak diberi nama sesuai banyak sisinya: segi lima (5), segi enam (6), segi delapan (8).') },

  { id: 'm7', mapel: 'mtk', el: 'Geometri dan Pengukuran', ikon: '🧊', judul: 'Bangun Ruang dan Visualisasi Spasial',
    isi:
    '<h3>Kubus dan balok</h3>' + tabel(['', 'Kubus', 'Balok'], [['Sisi (bidang)', '6 persegi sama besar', '6 persegi panjang (3 pasang sama)'], ['Rusuk', '12, sama panjang', '12 (3 kelompok × 4)'], ['Titik sudut', '8', '8']]) +
    '<h3>Tampak depan, atas, dan samping</h3><p>Bayangkan kamu melihat bangun dari satu arah saja. Setiap tumpukan kubus terlihat sebagai persegi.</p>' +
    '<ul><li><b>Tampak atas</b>: seperti melihat dari langit. Hitung banyak tumpukan.</li><li><b>Tampak depan</b>: lihat tinggi tumpukan tertinggi di setiap kolom dari depan.</li><li><b>Tampak samping</b>: lihat tinggi tumpukan tertinggi di setiap baris dari samping.</li></ul>' +
    '<p><b>Coba susun sendiri!</b> Ketuk petak untuk menambah tinggi tumpukan kubus.</p>' + W('kubus') +
    '<h3>Jaring-jaring kubus</h3><p>Jaring-jaring kubus = 6 persegi yang jika dilipat menjadi kubus tanpa bertumpuk.</p>' +
    '<div class="row-fig">' + grid(['0100', '1111', '0100']) + grid(['1000', '1111', '0001']) + grid(['1000', '1111', '0010']) + '</div><p class="cap">Contoh jaring-jaring kubus yang benar.</p>' +
    '<div class="row-fig">' + grid(['111', '111']) + grid(['11111', '00100']) + '</div><p class="cap">Bukan jaring-jaring kubus (ada persegi yang bertumpuk).</p>' +
    ingat('Jika ada susunan <b>2 × 2</b> persegi atau <b>5 persegi berderet</b>, pasti bukan jaring-jaring kubus.') },

  { id: 'm8', mapel: 'mtk', el: 'Geometri dan Pengukuran', ikon: '📏', judul: 'Satuan Panjang, Berat, dan Volume',
    isi:
    '<h3>Tangga satuan</h3><p><b>Turun 1 tangga → dikali 10.</b> <b>Naik 1 tangga → dibagi 10.</b></p>' +
    '<div class="tangga">' + ['km|kg|kl', 'hm|hg|hl', 'dam|dag|dal', 'm|g|l', 'dm|dg|dl', 'cm|cg|cl', 'mm|mg|ml'].map(function (s, i) {
      return '<div style="margin-left:' + (i * 7) + '%">' + s.split('|').join(' · ') + '</div>'; }).join('') + '</div>' +
    '<p class="cap">Panjang · Berat · Volume menggunakan tangga yang sama.</p>' +
    W('tangga') +
    '<h3>Satuan khusus yang sering dipakai</h3><ul><li>1 liter = 1 dm³ = <b>1.000 cm³</b> = 1.000 ml</li><li>1 kuintal = 100 kg, 1 ton = 1.000 kg</li><li>1 ons = 1 hg = 100 g</li></ul>' +
    contoh('2,5 km + 750 m = ... m', '2,5 km = 2.500 m (turun 3 tangga, × 1.000). 2.500 + 750 = <b>3.250 m</b>.') +
    ingat('Sebelum menjumlahkan, ubah semua ke <b>satuan yang sama</b>!') },

  { id: 'm9', mapel: 'mtk', el: 'Geometri dan Pengukuran', ikon: '⏰', judul: 'Waktu dan Kecepatan',
    isi:
    '<h3>Hubungan satuan waktu</h3>' + tabel(['Satuan', 'Sama dengan'], [['1 menit', '60 detik'], ['1 jam', '60 menit = 3.600 detik'], ['1 hari', '24 jam'], ['1 pekan (minggu)', '7 hari'], ['1 bulan', '± 30 hari (28–31)'], ['1 tahun', '12 bulan. Tahun biasa: 365 hari = 52 pekan + 1 hari. Tahun kabisat: 366 hari = 52 pekan + 2 hari.']]) +
    contoh('Mulai 08.45, lama 2 jam 35 menit. Selesai pukul?', '08.45 + 2 jam = 10.45. 10.45 + 35 menit = 11.20. Jawab: <b>11.20</b>.') +
    '<h3>Kecepatan</h3><p>Kecepatan = jarak yang ditempuh setiap satu satuan waktu.</p>' +
    '<div class="segitiga-rumus">' + svg(200, 130, '<polygon points="100,8 192,122 8,122" fill="var(--soft)" stroke="var(--line)" stroke-width="2"/><line x1="52" y1="70" x2="148" y2="70" stroke="var(--line)" stroke-width="2"/><line x1="100" y1="70" x2="100" y2="122" stroke="var(--line)" stroke-width="2"/>' +
      '<text x="100" y="55" text-anchor="middle" font-size="20" font-weight="700" fill="var(--ink)">J</text><text x="70" y="105" text-anchor="middle" font-size="20" font-weight="700" fill="var(--ink)">K</text><text x="130" y="105" text-anchor="middle" font-size="20" font-weight="700" fill="var(--ink)">W</text>') + '</div>' +
    '<ul><li><b>J = K × W</b> (jarak)</li><li><b>K = J : W</b> (kecepatan)</li><li><b>W = J : K</b> (waktu)</li></ul><p class="cap">Tutup huruf yang dicari pada segitiga, sisanya adalah rumusnya.</p>' +
    W('kecepatan') +
    ingat('Ubah menit ke jam dulu: 30 menit = ' + F(1, 2) + ' jam, 15 menit = ' + F(1, 4) + ' jam, 20 menit = ' + F(1, 3) + ' jam.') },

  { id: 'm10', mapel: 'mtk', el: 'Geometri dan Pengukuran', ikon: '📐', judul: 'Keliling dan Luas Bangun Datar',
    isi:
    '<p><b>Keliling</b> = panjang garis tepi bangun (satuan cm, m). <b>Luas</b> = besar daerah di dalam bangun (satuan cm², m²).</p>' + W('luas') +
    tabel(['Bangun', 'Keliling', 'Luas'], [['Persegi', '4 × s', 's × s'], ['Persegi panjang', '2 × (p + l)', 'p × l'], ['Segitiga', 'jumlah 3 sisi', F(1, 2) + ' × a × t'], ['Jajargenjang', 'jumlah 4 sisi', 'a × t'], ['Trapesium', 'jumlah 4 sisi', F('(a + b) × t', 2)], ['Layang-layang / belah ketupat', 'jumlah 4 sisi', F('d₁ × d₂', 2)]]) +
    '<h3>Bangun gabungan</h3><p>Potong bangun menjadi beberapa bangun sederhana, hitung luas masing-masing, lalu jumlahkan.</p>' +
    svg(250, 195, '<polygon points="30,20 105,20 105,110 30,110" fill="var(--soft)" stroke="var(--line)" stroke-width="2"/><polygon points="30,110 210,110 210,170 30,170" fill="var(--fill-shade)" stroke="var(--line)" stroke-width="2"/>' +
      '<text x="67" y="70" font-size="13" text-anchor="middle" fill="var(--ink)">5 × 6</text><text x="120" y="145" font-size="13" text-anchor="middle" fill="var(--ink)">12 × 4</text>' +
      '<text x="67" y="14" font-size="12" text-anchor="middle" fill="var(--ink-2)">5 cm</text><text x="120" y="188" font-size="12" text-anchor="middle" fill="var(--ink-2)">12 cm</text>', 260) +
    '<p class="cap">Luas = 30 + 48 = 78 cm²</p>' +
    ingat('Tinggi segitiga selalu <b>tegak lurus</b> dengan alasnya (membentuk sudut siku-siku).') },

  { id: 'm11', mapel: 'mtk', el: 'Geometri dan Pengukuran', ikon: '📦', judul: 'Volume Kubus dan Balok',
    isi:
    '<p><b>Volume</b> = banyak kubus satuan yang dapat mengisi bangun ruang.</p>' + W('volume') +
    tabel(['Bangun', 'Rumus volume'], [['Kubus', 's × s × s'], ['Balok', 'p × l × t']]) +
    '<h3>Bangun gabungan</h3><p>Volume gabungan = jumlah volume setiap bagian.</p>' + cubes([[0, 0, 0], [1, 0, 0], [0, 0, 1]], { noLabel: true }) +
    '<p class="cap">Balok 20 × 10 × 10 (2.000 cm³) + kubus rusuk 10 (1.000 cm³) = 3.000 cm³</p>' +
    contoh('Akuarium 60 cm × 40 cm × 50 cm. Berapa liter airnya jika penuh?', '60 × 40 × 50 = 120.000 cm³. Karena 1 liter = 1.000 cm³, maka 120.000 : 1.000 = <b>120 liter</b>.') +
    ingat('Jika air hanya terisi sebagian (misal ' + F(3, 4) + '), kalikan volume penuh dengan bagian tersebut.') },

  { id: 'm12', mapel: 'mtk', el: 'Geometri dan Pengukuran', ikon: '📐', judul: 'Sudut dan Penaksiran Ukuran',
    isi:
    '<h3>Jenis sudut</h3>' + tabel(['Jenis', 'Besar'], [['Lancip', 'lebih dari 0° dan kurang dari 90°'], ['Siku-siku', 'tepat 90°'], ['Tumpul', 'antara 90° dan 180°'], ['Lurus', 'tepat 180°']]) +
    W('sudut') +
    '<h3>Sudut pada jam</h3><p>Satu putaran = 360°. Ada 12 angka, jadi jarak antar-angka = <b>30°</b>.</p>' + W('jam') +
    '<h3>Penaksiran ukuran</h3><p>Gunakan benda yang kamu kenal sebagai patokan:</p>' +
    tabel(['Benda', 'Taksiran'], [['Panjang pensil baru', '± 18 cm'], ['Tinggi pintu', '± 2 m'], ['Berat 1 butir telur', '± 60 g'], ['Berat kucing', '± 4 kg'], ['Isi 1 gelas', '± 250 ml'], ['Isi galon air', '± 19 liter']]) +
    ingat('Busur derajat dipakai untuk mengukur sudut. Letakkan titik tengah busur tepat di titik sudut.') },

  { id: 'm13', mapel: 'mtk', el: 'Data', ikon: '📊', judul: 'Penyajian Data',
    isi:
    '<p>Data dapat disajikan dalam bentuk <b>gambar/piktogram, diagram batang, dan tabel frekuensi</b>.</p>' +
    '<h3>Piktogram</h3>' + pikto('Buah yang Terjual', [['Senin', 3], ['Selasa', 5], ['Rabu', 2]], '🍎', '10 buah') +
    '<p class="cap">Selasa: 5 gambar × 10 = 50 buah.</p>' +
    '<h3>Tabel frekuensi</h3>' + tabel(['Ukuran sepatu', '35', '36', '37', '38'], [['Banyak murid', '4', '9', '7', '5']]) +
    '<h3>Diagram batang</h3><p>Ubah data dengan tombol + dan −, lalu lihat diagram dan piktogramnya berubah!</p>' + W('diagram') +
    ingat('Selalu baca <b>judul</b>, <b>keterangan</b> (1 gambar = berapa), dan <b>skala</b> sumbu tegak sebelum menjawab.') },

  { id: 'm14', mapel: 'mtk', el: 'Data', ikon: '🔍', judul: 'Membaca dan Menggunakan Data',
    isi:
    '<p>Soal data biasanya meminta kita <b>mengambil informasi</b> lalu <b>menghitung</b> atau <b>menyimpulkan</b>.</p>' +
    barChart(['Sen', 'Sel', 'Rab', 'Kam', 'Jum'], [25, 40, 35, 20, 30], { max: 45, step: 5, ylabel: 'Pengunjung' }) +
    '<p class="cap">Pengunjung perpustakaan selama 5 hari.</p>' +
    tabel(['Pertanyaan', 'Cara menjawab'], [['Paling banyak / sedikit?', 'Cari batang tertinggi / terendah (Selasa / Kamis)'], ['Selisih?', 'Kurangkan: 40 − 20 = 20'], ['Jumlah seluruhnya?', '25 + 40 + 35 + 20 + 30 = 150'], ['Kenaikan terbesar?', 'Hitung perubahan antarbatang yang berurutan'], ['Data hilang?', 'Total dikurangi data yang diketahui']]) +
    '<h3>Membuat kesimpulan</h3><p>Kesimpulan harus <b>didukung data</b>. Cek setiap pernyataan dengan menghitung, jangan hanya menebak dari gambar.</p>' +
    ingat('Kata "lebih dari setengah" artinya lebih dari ' + F(1, 2) + ' × total. "Dua kali lipat" artinya × 2.') }
  );

  function shp(n, s, d) {
    return '<div class="shp"><svg viewBox="0 0 100 100"><g fill="var(--fill-shade)" stroke="var(--line)" stroke-width="3">' + s + '</g></svg><b>' + n + '</b><small>' + d + '</small></div>';
  }
})();
