/* BANK SOAL MATEMATIKA — Elemen: GEOMETRI DAN PENGUKURAN
   Sub-elemen: Objek Geometri & Pengukuran */
window.BANK_MTK = window.BANK_MTK || [];
(function () {
  var EL = 'Geometri dan Pengukuran', PP = 'Pengetahuan dan Pemahaman', AP = 'Aplikasi', PN = 'Penalaran';
  var BALOK3 = cubes([[0, 0, 0], [1, 0, 0], [0, 0, 1]], { noLabel: true });
  BANK_MTK.push(

  /* ---------- Bangun datar ---------- */
  { id: 'G01', tp: 'm6', el: EL, sub: 'Bentuk bangun datar', lv: PP, t: 'pg',
    q: 'Perhatikan ciri-ciri bangun datar berikut!<ul><li>Mempunyai dua pasang sisi sejajar.</li><li>Sisi yang berhadapan sama panjang, tetapi keempat sisinya tidak sama panjang.</li><li>Tidak mempunyai sudut siku-siku.</li></ul>Bangun datar tersebut adalah ....',
    o: ['Persegi', 'Belah ketupat', 'Jajargenjang', 'Trapesium'], k: 2,
    p: '• Persegi: punya 4 sudut siku-siku ✘<br>• Belah ketupat: keempat sisinya sama panjang ✘<br>• Trapesium: hanya punya <b>sepasang</b> sisi sejajar ✘<br>' +
       '• <b>Jajargenjang</b>: dua pasang sisi sejajar, sisi berhadapan sama panjang, dan tidak ada sudut siku-siku ✔' },

  { id: 'G02', tp: 'm6', el: EL, sub: 'Bentuk bangun datar', lv: PP, t: 'mcma',
    q: 'Pilih semua bangun datar yang termasuk <b>segiempat</b>!<br><i>Jawaban benar lebih dari satu.</i>',
    o: ['Trapesium', 'Segi lima', 'Layang-layang', 'Segitiga sama sisi', 'Belah ketupat'], k: [0, 2, 4],
    p: 'Segiempat adalah bangun datar yang mempunyai <b>4 sisi</b>.<br>Trapesium, layang-layang, dan belah ketupat masing-masing punya 4 sisi ✔.<br>Segi lima punya 5 sisi dan segitiga punya 3 sisi ✘.' },

  { id: 'G03', tp: 'm6', el: EL, sub: 'Sifat bangun datar', lv: PP, t: 'kat',
    q: 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!',
    o: ['Segitiga sama sisi mempunyai 3 sudut yang sama besar.',
        'Segi enam beraturan mempunyai 6 sisi yang sama panjang.',
        'Trapesium mempunyai dua pasang sisi sejajar.',
        'Belah ketupat mempunyai 4 sisi yang sama panjang.'],
    k: [0, 0, 1, 0],
    p: '1) Benar, setiap sudut segitiga sama sisi besarnya 60°.<br>2) Benar, "beraturan" artinya semua sisi dan sudutnya sama.<br>' +
       '3) <b>Salah</b>, trapesium hanya mempunyai <b>sepasang</b> sisi sejajar.<br>4) Benar.' },

  /* ---------- Bangun ruang & visualisasi spasial ---------- */
  { id: 'G04', tp: 'm7', el: EL, sub: 'Konstruksi bangun ruang', lv: PP, t: 'pg',
    q: 'Bangun berikut disusun dari kubus-kubus satuan yang sama besar.' + cubes([[0, 0, 0], [1, 0, 0], [2, 0, 0], [2, 1, 0], [0, 0, 1], [1, 0, 1]], { noLabel: true }) +
       'Banyak kubus satuan penyusun bangun tersebut adalah ....',
    o: ['5', '6', '7', '8'], k: 1,
    p: 'Hitung per lapisan.<br>• Lapisan bawah: 3 kubus berderet + 1 kubus di depan kubus paling kanan = 4 kubus.<br>• Lapisan atas: 2 kubus.<br>Jumlah = 4 + 2 = <b>6 kubus</b>.' },

  { id: 'G05', tp: 'm7', el: EL, sub: 'Visualisasi spasial (tampak depan, atas, samping)', lv: PN, t: 'kat',
    q: 'Bangun berikut disusun dari kubus-kubus satuan. Arah <b>depan</b> ditunjukkan tanda panah.' +
       cubes([[0, 0, 0], [0, 0, 1], [0, 0, 2], [1, 0, 0], [2, 0, 0], [1, 1, 0], [2, 1, 0]]) +
       'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!',
    o: ['Jika dilihat dari atas, tampak 5 persegi.', 'Jika dilihat dari depan, tampak 4 persegi.', 'Jika dilihat dari samping kanan, tampak 4 persegi.'],
    k: [0, 1, 0],
    p: 'Bangun ini punya 5 tumpukan: 3 di baris belakang (yang paling kiri setinggi 3 kubus) dan 2 di baris depan sebelah kanan. Jumlah kubus = 3 + 1 + 1 + 1 + 1 = 7.<br>' +
       '1) <b>Tampak atas</b>: setiap tumpukan terlihat sebagai 1 persegi. Ada 5 tumpukan → 5 persegi → <b>Benar</b>.<br>' +
       '2) <b>Tampak depan</b>: kolom kiri setinggi 3, kolom tengah 1, kolom kanan 1 → 3 + 1 + 1 = 5 persegi → <b>Salah</b>.<br>' +
       '3) <b>Tampak samping</b>: baris belakang paling tinggi 3 dan baris depan setinggi 1 → 3 + 1 = 4 persegi → <b>Benar</b>.' },

  { id: 'G06', tp: 'm7', el: EL, sub: 'Jaring-jaring kubus', lv: PP, t: 'pg',
    q: 'Gambar manakah yang merupakan <b>jaring-jaring kubus</b>?',
    o: [grid(['11111', '00100']), grid(['0100', '1111', '0100']), grid(['111', '111']), grid(['1111', '1100'])], k: 1,
    p: 'Jaring-jaring kubus terdiri atas 6 persegi yang jika dilipat menutup rapat tanpa ada sisi yang bertumpuk.<br>' +
       '• Pilihan A: ada 5 persegi berderet — persegi ke-5 akan menumpuk dengan persegi ke-1 ✘<br>' +
       '• Pilihan B: bentuk "salib" — 4 persegi berderet menjadi sisi samping, 1 di atas dan 1 di bawah menjadi tutup dan alas ✔<br>' +
       '• Pilihan C dan D: ada susunan 2 × 2 persegi, sehingga ada sisi yang bertumpuk ✘' },

  /* ---------- Satuan panjang, berat, volume ---------- */
  { id: 'G07', tp: 'm8', el: EL, sub: 'Hubungan antarsatuan panjang', lv: AP, t: 'pg',
    q: 'Hasil dari 2,5 km + 750 m + 1.500 cm adalah ....',
    o: ['2.765 m', '3.265 m', '3.415 m', '4.750 m'], k: 1,
    p: 'Ubah semua ke meter:<br>• 2,5 km = 2,5 × 1.000 = 2.500 m<br>• 750 m tetap<br>• 1.500 cm = 1.500 : 100 = 15 m<br>Jumlah = 2.500 + 750 + 15 = <b>3.265 m</b>.' },

  { id: 'G08', tp: 'm8', el: EL, sub: 'Hubungan antarsatuan panjang', lv: PP, t: 'pg',
    q: '3 hm = .... dm',
    o: ['30', '300', '3.000', '30.000'], k: 2,
    p: 'Pada tangga satuan, dari hm ke dm turun 3 anak tangga (hm → dam → m → dm).<br>Setiap turun 1 tangga dikali 10, jadi dikali 10 × 10 × 10 = 1.000.<br>3 hm = 3 × 1.000 = <b>3.000 dm</b>.' },

  { id: 'G09', tp: 'm8', el: EL, sub: 'Hubungan antarsatuan berat', lv: AP, t: 'pg',
    q: 'Ibu membeli 2 kg beras, 15 hg gula, dan 500 g tepung. Berat seluruh belanjaan Ibu adalah ....',
    o: ['3,5 kg', '4 kg', '4,5 kg', '18 kg'], k: 1,
    p: 'Ubah semua ke kg:<br>• 2 kg tetap<br>• 15 hg = 15 : 10 = 1,5 kg<br>• 500 g = 500 : 1.000 = 0,5 kg<br>Jumlah = 2 + 1,5 + 0,5 = <b>4 kg</b>.' },

  { id: 'G10', tp: 'm8', el: EL, sub: 'Hubungan antarsatuan berat dan volume', lv: PP, t: 'kat',
    q: 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!',
    o: ['1 kg = 1.000 g', '5 dag = 500 g', '2 l = 2.000 ml', '3 dal = 300 l'], k: [0, 1, 0, 1],
    p: '1) kg ke g turun 3 tangga → × 1.000 → Benar.<br>2) dag ke g turun 1 tangga → 5 × 10 = <b>50 g</b>, bukan 500 g → Salah.<br>' +
       '3) l ke ml turun 3 tangga → 2 × 1.000 = 2.000 ml → Benar.<br>4) dal ke l turun 1 tangga → 3 × 10 = <b>30 l</b>, bukan 300 l → Salah.' },

  { id: 'G11', tp: 'm8', el: EL, sub: 'Volume dengan satuan baku', lv: AP, t: 'pg',
    q: 'Sebuah botol berisi 1,5 liter jus jeruk. Jus itu dituang ke dalam gelas-gelas kecil. Setiap gelas berisi 250 ml.<br>Banyak gelas yang dapat diisi penuh adalah ....',
    o: ['4 gelas', '5 gelas', '6 gelas', '8 gelas'], k: 2,
    p: '1,5 liter = 1,5 × 1.000 = 1.500 ml.<br>1.500 : 250 = <b>6 gelas</b>.' },

  /* ---------- Waktu & kecepatan ---------- */
  { id: 'G12', tp: 'm9', el: EL, sub: 'Waktu', lv: AP, t: 'pg',
    q: 'Rapat dimulai pukul 08.45 dan berlangsung selama 2 jam 35 menit. Rapat selesai pukul ....',
    o: ['10.20', '11.10', '11.20', '11.30'], k: 2,
    p: '08.45 + 2 jam = 10.45.<br>10.45 + 35 menit: 10.45 + 15 menit = 11.00, lalu + 20 menit lagi = <b>11.20</b>.' },

  { id: 'G13', tp: 'm9', el: EL, sub: 'Hubungan antarsatuan waktu', lv: PP, t: 'kat',
    q: 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!',
    o: ['2 jam = 120 menit', '3 pekan = 21 hari', '1 tahun = 48 pekan', '180 detik = 3 menit'], k: [0, 0, 1, 0],
    p: '1) 2 × 60 = 120 menit → Benar.<br>2) 1 pekan = 7 hari, 3 × 7 = 21 hari → Benar.<br>3) 1 tahun = <b>52 pekan</b> (lebih kurang), bukan 48 → Salah.<br>4) 180 : 60 = 3 menit → Benar.' },

  { id: 'G14', tp: 'm9', el: EL, sub: 'Laju perubahan (kecepatan)', lv: AP, t: 'pg',
    q: 'Ayah mengendarai sepeda motor dengan kecepatan rata-rata 60 km/jam selama 2 jam 30 menit. Jarak yang ditempuh Ayah adalah ....',
    o: ['120 km', '140 km', '150 km', '180 km'], k: 2,
    p: 'Rumus: <b>Jarak = Kecepatan × Waktu</b>.<br>2 jam 30 menit = ' + M(2, 1, 2) + ' jam = 2,5 jam.<br>Jarak = 60 × 2,5 = <b>150 km</b>.' },

  { id: 'G15', tp: 'm9', el: EL, sub: 'Laju perubahan (kecepatan)', lv: PN, t: 'pg',
    q: 'Rina berangkat ke sekolah pukul 06.30 dengan bersepeda. Jarak rumah ke sekolah 3 km. Kecepatan rata-rata Rina 12 km/jam.<br>Rina tiba di sekolah pukul ....',
    o: ['06.42', '06.45', '06.54', '07.00'], k: 1,
    p: 'Rumus: <b>Waktu = Jarak : Kecepatan</b>.<br>Waktu = 3 : 12 = ' + F(1, 4) + ' jam = ' + F(1, 4) + ' × 60 menit = 15 menit.<br>06.30 + 15 menit = <b>06.45</b>.' },

  /* ---------- Keliling & luas ---------- */
  { id: 'G16', tp: 'm10', el: EL, sub: 'Keliling bangun datar', lv: AP, t: 'pg',
    q: 'Kebun Pak Rudi berbentuk persegi panjang dengan panjang 25 m dan lebar 12 m. Sekeliling kebun akan dipasang pagar dengan biaya Rp15.000,00 setiap meter.<br>Biaya yang diperlukan adalah ....',
    o: ['Rp555.000,00', 'Rp1.050.000,00', 'Rp1.110.000,00', 'Rp4.500.000,00'], k: 2,
    p: 'Pagar dipasang di <b>sekeliling</b> kebun, jadi yang dihitung adalah keliling.<br>Keliling = 2 × (p + l) = 2 × (25 + 12) = 2 × 37 = 74 m.<br>Biaya = 74 × 15.000 = <b>Rp1.110.000,00</b>.' },

  { id: 'G17', tp: 'm10', el: EL, sub: 'Luas segitiga', lv: AP, t: 'pg',
    q: 'Perhatikan segitiga berikut!' +
       svg(210, 150, '<polygon points="20,125 190,125 75,25" fill="var(--fill-shade)" stroke="var(--line)" stroke-width="2"/>' +
         '<line x1="75" y1="25" x2="75" y2="125" stroke="var(--accent-ink)" stroke-width="2" stroke-dasharray="5 4"/>' +
         '<rect x="75" y="113" width="12" height="12" fill="none" stroke="var(--accent-ink)"/>' +
         '<text x="105" y="143" font-size="13" text-anchor="middle" fill="var(--ink)">16 cm</text>' +
         '<text x="68" y="80" font-size="13" text-anchor="end" fill="var(--accent-ink)">9 cm</text>') +
       'Luas segitiga tersebut adalah ....',
    o: ['25 cm²', '50 cm²', '72 cm²', '144 cm²'], k: 2,
    p: 'Rumus luas segitiga = ' + F(1, 2) + ' × alas × tinggi.<br>Luas = ' + F(1, 2) + ' × 16 × 9 = ' + F(1, 2) + ' × 144 = <b>72 cm²</b>.' },

  { id: 'G18', tp: 'm10', el: EL, sub: 'Luas bangun gabungan', lv: PN, t: 'pg',
    q: 'Perhatikan bangun berikut!' +
       svg(250, 195, '<polygon points="30,20 105,20 105,110 210,110 210,170 30,170" fill="var(--fill-shade)" stroke="var(--line)" stroke-width="2"/>' +
         '<text x="67" y="14" font-size="13" text-anchor="middle" fill="var(--ink)">5 cm</text>' +
         '<text x="15" y="95" font-size="13" text-anchor="middle" transform="rotate(-90 15 95)" fill="var(--ink)">10 cm</text>' +
         '<text x="120" y="188" font-size="13" text-anchor="middle" fill="var(--ink)">12 cm</text>' +
         '<text x="216" y="145" font-size="13" fill="var(--ink)">4 cm</text>', 260) +
       'Luas bangun tersebut adalah ....',
    o: ['44 cm²', '60 cm²', '78 cm²', '120 cm²'], k: 2,
    p: 'Potong bangun menjadi 2 persegi panjang:<br>• Bagian bawah: 12 cm × 4 cm = 48 cm²<br>• Bagian atas kiri: lebar 5 cm, tinggi 10 − 4 = 6 cm → 5 × 6 = 30 cm²<br>Luas total = 48 + 30 = <b>78 cm²</b>.' },

  { id: 'G19', tp: 'm10', el: EL, sub: 'Keliling dan luas', lv: PN, t: 'kat',
    q: 'Sebuah persegi mempunyai panjang sisi 6 cm. Sebuah persegi panjang mempunyai panjang 9 cm dan lebar 4 cm.<br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!',
    o: ['Luas kedua bangun sama besar.', 'Keliling persegi lebih panjang daripada keliling persegi panjang.', 'Keliling persegi panjang adalah 26 cm.'],
    k: [0, 1, 0],
    p: 'Persegi: luas = 6 × 6 = 36 cm², keliling = 4 × 6 = 24 cm.<br>Persegi panjang: luas = 9 × 4 = 36 cm², keliling = 2 × (9 + 4) = 26 cm.<br>' +
       '1) 36 = 36 → <b>Benar</b>.<br>2) 24 cm &lt; 26 cm, jadi keliling persegi <b>lebih pendek</b> → <b>Salah</b>.<br>3) <b>Benar</b>.<br><i>Pelajaran: luas sama belum tentu kelilingnya sama!</i>' },

  { id: 'G20', tp: 'm10', el: EL, sub: 'Luas segiempat', lv: AP, t: 'pg',
    q: 'Dimas membuat layang-layang dengan panjang kerangka (diagonal) 12 cm dan 18 cm. Luas layang-layang tersebut adalah ....',
    o: ['30 cm²', '54 cm²', '108 cm²', '216 cm²'], k: 2,
    p: 'Rumus luas layang-layang = ' + F('d₁ × d₂', 2) + '.<br>Luas = ' + F('12 × 18', 2) + ' = ' + F(216, 2) + ' = <b>108 cm²</b>.' },

  /* ---------- Volume kubus & balok ---------- */
  { id: 'G21', tp: 'm11', el: EL, sub: 'Volume kubus', lv: AP, t: 'pg',
    q: 'Sebuah kotak mainan berbentuk kubus dengan panjang rusuk 8 cm. Volume kotak mainan tersebut adalah ....',
    o: ['24 cm³', '64 cm³', '384 cm³', '512 cm³'], k: 3,
    p: 'Volume kubus = rusuk × rusuk × rusuk = 8 × 8 × 8 = 64 × 8 = <b>512 cm³</b>.' },

  { id: 'G22', tp: 'm11', el: EL, sub: 'Volume balok', lv: AP, t: 'pg',
    q: 'Sebuah akuarium berbentuk balok berukuran panjang 60 cm, lebar 40 cm, dan tinggi 50 cm. Akuarium diisi air sampai penuh.<br>Banyak air dalam akuarium adalah ....',
    o: ['12 liter', '120 liter', '1.200 liter', '12.000 liter'], k: 1,
    p: 'Volume balok = p × l × t = 60 × 40 × 50 = 120.000 cm³.<br>Ingat: <b>1 liter = 1.000 cm³</b>.<br>120.000 : 1.000 = <b>120 liter</b>.' },

  { id: 'G23', tp: 'm11', el: EL, sub: 'Volume balok', lv: PN, t: 'pg',
    q: 'Bak mandi berbentuk balok berukuran panjang 80 cm, lebar 50 cm, dan tinggi 60 cm. Bak itu berisi air ' + F(3, 4) + ' bagiannya.<br>Volume air dalam bak adalah ....',
    o: ['60 liter', '120 liter', '180 liter', '240 liter'], k: 2,
    p: 'Volume bak penuh = 80 × 50 × 60 = 240.000 cm³ = 240 liter.<br>Air ' + F(3, 4) + ' bagian = ' + F(3, 4) + ' × 240 = <b>180 liter</b>.' },

  { id: 'G24', tp: 'm11', el: EL, sub: 'Volume gabungan kubus dan balok', lv: PN, t: 'pg',
    q: 'Bangun berikut tersusun dari sebuah balok berukuran 20 cm × 10 cm × 10 cm dan sebuah kubus dengan rusuk 10 cm yang diletakkan di atasnya.' + BALOK3 +
       'Volume bangun tersebut adalah ....',
    o: ['1.000 cm³', '2.000 cm³', '3.000 cm³', '4.000 cm³'], k: 2,
    p: 'Volume balok = 20 × 10 × 10 = 2.000 cm³.<br>Volume kubus = 10 × 10 × 10 = 1.000 cm³.<br>Volume gabungan = 2.000 + 1.000 = <b>3.000 cm³</b>.' },

  /* ---------- Sudut & penaksiran ---------- */
  { id: 'G25', tp: 'm12', w: 'jam', el: EL, sub: 'Besar sudut', lv: PP, t: 'pg',
    q: 'Besar sudut terkecil yang dibentuk oleh jarum pendek dan jarum panjang jam pada pukul 04.00 adalah ....',
    o: ['90°', '100°', '120°', '150°'], k: 2,
    p: 'Satu putaran jam = 360° dan dibagi 12 angka, jadi jarak antar-angka = 360° : 12 = 30°.<br>Pukul 04.00: jarum panjang di angka 12, jarum pendek di angka 4 → berjarak 4 angka.<br>4 × 30° = <b>120°</b>.' },

  { id: 'G26', tp: 'm12', el: EL, sub: 'Jenis sudut', lv: PP, t: 'mcma',
    q: 'Pilih semua sudut yang termasuk <b>sudut tumpul</b>!<br><i>Jawaban benar lebih dari satu.</i>',
    o: ['95°', '45°', '130°', '90°', '175°'], k: [0, 2, 4],
    p: '• Sudut lancip: kurang dari 90°<br>• Sudut siku-siku: tepat 90°<br>• <b>Sudut tumpul: lebih dari 90° tetapi kurang dari 180°</b><br>Jadi yang tumpul: <b>95°, 130°, dan 175°</b>.' },

  { id: 'G27', tp: 'm12', el: EL, sub: 'Penaksiran ukuran', lv: PP, t: 'kat',
    q: 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap taksiran ukuran berikut!',
    o: ['Tinggi pintu kelas sekitar 2 m.', 'Berat seekor kucing dewasa sekitar 40 kg.', 'Air dalam satu gelas minum sekitar 250 ml.', 'Panjang pensil baru sekitar 18 cm.'],
    k: [0, 1, 0, 0],
    p: '1) Pintu sedikit lebih tinggi dari orang dewasa, ±2 m → Benar.<br>2) Kucing dewasa beratnya hanya sekitar 3–5 kg. 40 kg itu seberat anak SD! → <b>Salah</b>.<br>' +
       '3) Satu gelas minum ±200–250 ml → Benar.<br>4) Pensil baru ±18 cm (sedikit lebih panjang dari jengkal) → Benar.' }
  );
})();
