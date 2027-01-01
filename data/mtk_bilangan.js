/* BANK SOAL MATEMATIKA — Elemen: BILANGAN (Sub-elemen: Bilangan Rasional)
   Format: t = 'pg' (pilihan ganda), 'mcma' (PGK pilih lebih dari satu), 'kat' (PGK kategori)
   k: pg = indeks jawaban, mcma = daftar indeks benar, kat = per pernyataan (0 = label pertama, 1 = label kedua) */
window.BANK_MTK = window.BANK_MTK || [];
(function () {
  var EL = 'Bilangan', PP = 'Pengetahuan dan Pemahaman', AP = 'Aplikasi', PN = 'Penalaran';
  BANK_MTK.push(

  /* ---------- Pecahan senilai, membandingkan, mengurutkan ---------- */
  { id: 'B01', tp: 'm1', el: EL, sub: 'Pecahan senilai', lv: PP, t: 'pg',
    q: 'Pecahan yang senilai dengan ' + F(3, 4) + ' adalah ....',
    o: [F(6, 12), F(9, 16), F(12, 16), F(8, 12)], k: 2,
    p: 'Pecahan senilai didapat dengan <b>mengalikan pembilang dan penyebut dengan bilangan yang sama</b>.<br>' +
       F(3, 4) + ' = ' + F('3 × 4', '4 × 4') + ' = ' + F(12, 16) + ' ✔<br>' +
       'Cek yang lain: ' + F(6, 12) + ' = ' + F(1, 2) + ', ' + F(8, 12) + ' = ' + F(2, 3) + ', dan ' + F(9, 16) + ' tidak bisa disederhanakan menjadi ' + F(3, 4) + '.<br>Jadi jawabannya <b>' + F(12, 16) + '</b>.' },

  { id: 'B02', tp: 'm1', el: EL, sub: 'Pecahan senilai dengan gambar', lv: PP, t: 'kat',
    q: 'Perhatikan gambar cokelat batangan berikut! Bagian yang berwarna adalah bagian yang sudah dimakan Lala.' +
       fracBar(12, 8, 6) + 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!',
    o: ['Bagian cokelat yang dimakan Lala adalah ' + F(8, 12) + '.',
        'Bagian yang dimakan Lala senilai dengan ' + F(2, 3) + '.',
        'Bagian cokelat yang masih tersisa senilai dengan ' + F(3, 4) + '.'],
    k: [0, 0, 1],
    p: 'Cokelat dibagi menjadi <b>12</b> kotak, yang berwarna <b>8</b> kotak.<br>' +
       '1) Bagian dimakan = ' + F(8, 12) + ' → <b>Benar</b>.<br>' +
       '2) ' + F(8, 12) + ' = ' + F('8 : 4', '12 : 4') + ' = ' + F(2, 3) + ' → <b>Benar</b>.<br>' +
       '3) Sisa = 12 − 8 = 4 kotak = ' + F(4, 12) + ' = ' + F(1, 3) + ', bukan ' + F(3, 4) + ' → <b>Salah</b>.' },

  { id: 'B03', tp: 'm1', el: EL, sub: 'Membandingkan pecahan', lv: AP, t: 'pg',
    q: 'Dina dan Rudi membeli pizza yang sama besar. Dina memakan ' + F(2, 8) + ' bagian pizzanya, sedangkan Rudi memakan ' + F(1, 4) + ' bagian pizzanya.<br>Pernyataan yang benar adalah ....',
    o: ['Dina makan lebih banyak daripada Rudi.', 'Rudi makan lebih banyak daripada Dina.', 'Dina dan Rudi makan sama banyak.', 'Banyak pizza yang dimakan tidak dapat dibandingkan.'],
    k: 2,
    p: 'Sederhanakan ' + F(2, 8) + ' dengan membagi pembilang dan penyebut dengan 2: ' + F(2, 8) + ' = ' + F(1, 4) + '.<br>' +
       'Ternyata Dina dan Rudi sama-sama makan ' + F(1, 4) + ' pizza. Jadi mereka makan <b>sama banyak</b>.' },

  { id: 'B04', tp: 'm1', el: EL, sub: 'Mengurutkan pecahan', lv: PP, t: 'pg',
    q: 'Urutan pecahan ' + F(1, 2) + ', ' + F(2, 3) + ', ' + F(3, 8) + ', ' + F(5, 6) + ' dari yang <b>terkecil</b> adalah ....',
    o: [F(1, 2) + ', ' + F(3, 8) + ', ' + F(2, 3) + ', ' + F(5, 6),
        F(3, 8) + ', ' + F(1, 2) + ', ' + F(2, 3) + ', ' + F(5, 6),
        F(3, 8) + ', ' + F(2, 3) + ', ' + F(1, 2) + ', ' + F(5, 6),
        F(5, 6) + ', ' + F(2, 3) + ', ' + F(1, 2) + ', ' + F(3, 8)],
    k: 1,
    p: 'Samakan penyebutnya. KPK dari 2, 3, 8, dan 6 adalah <b>24</b>.<br>' +
       F(1, 2) + ' = ' + F(12, 24) + ', ' + F(2, 3) + ' = ' + F(16, 24) + ', ' + F(3, 8) + ' = ' + F(9, 24) + ', ' + F(5, 6) + ' = ' + F(20, 24) + '.<br>' +
       'Urutkan pembilangnya: 9, 12, 16, 20.<br>Jadi urutannya: <b>' + F(3, 8) + ', ' + F(1, 2) + ', ' + F(2, 3) + ', ' + F(5, 6) + '</b>.' },

  /* ---------- Pecahan, desimal, persen ---------- */
  { id: 'B05', tp: 'm2', el: EL, sub: 'Relasi pecahan, desimal, persen', lv: AP, t: 'pg',
    q: 'Empat anak berlari pagi. Ani berlari sejauh 0,8 km, Budi ' + F(3, 4) + ' km, Citra 70% dari 1 km, dan Dodi ' + F(7, 8) + ' km.<br>Urutan anak dari jarak lari yang <b>paling dekat</b> adalah ....',
    o: ['Citra, Budi, Ani, Dodi', 'Budi, Citra, Ani, Dodi', 'Citra, Ani, Budi, Dodi', 'Dodi, Ani, Budi, Citra'],
    k: 0,
    p: 'Ubah semua ke bentuk desimal supaya mudah dibandingkan:<br>' +
       '• Ani = 0,8<br>• Budi = ' + F(3, 4) + ' = 0,75<br>• Citra = 70% = 0,7<br>• Dodi = ' + F(7, 8) + ' = 0,875<br>' +
       'Dari yang terkecil: 0,7 → 0,75 → 0,8 → 0,875.<br>Jadi urutannya <b>Citra, Budi, Ani, Dodi</b>.' },

  { id: 'B06', tp: 'm2', el: EL, sub: 'Relasi pecahan, desimal, persen', lv: PP, t: 'mcma',
    q: 'Pilih semua bilangan yang nilainya <b>sama dengan</b> ' + F(3, 5) + '!<br><i>Jawaban benar lebih dari satu.</i>',
    o: ['0,6', '35%', '60%', F(6, 10), '0,35'], k: [0, 2, 3],
    p: F(3, 5) + ' = ' + F('3 × 2', '5 × 2') + ' = ' + F(6, 10) + ' = 0,6.<br>' +
       'Dalam persen: ' + F(3, 5) + ' = ' + F(60, 100) + ' = 60%.<br>' +
       'Jadi yang sama nilainya adalah <b>0,6; 60%; dan ' + F(6, 10) + '</b>. Bilangan 35% dan 0,35 nilainya berbeda.' },

  { id: 'B07', tp: 'm2', el: EL, sub: 'Relasi pecahan, desimal, persen', lv: PP, t: 'pg',
    q: 'Bentuk pecahan paling sederhana dari 0,45 adalah ....',
    o: [F(9, 20), F(45, 10), F(4, 5), F(9, 2)], k: 0,
    p: '0,45 artinya 45 perseratus = ' + F(45, 100) + '.<br>FPB dari 45 dan 100 adalah 5, maka ' + F('45 : 5', '100 : 5') + ' = <b>' + F(9, 20) + '</b>.' },

  { id: 'B08', tp: 'm2', el: EL, sub: 'Persen dalam kehidupan sehari-hari', lv: PN, t: 'kat',
    q: 'Toko A menjual baju seharga Rp80.000,00 dengan diskon 25%. Toko B menjual baju yang sama seharga Rp75.000,00 dengan diskon 20%.<br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!',
    o: ['Harga baju di Toko A setelah diskon adalah Rp60.000,00.',
        'Potongan harga (diskon) di Toko B adalah Rp20.000,00.',
        'Harga baju setelah diskon di kedua toko sama.'],
    k: [0, 1, 0],
    p: '<b>Toko A:</b> diskon = 25% × 80.000 = ' + F(25, 100) + ' × 80.000 = 20.000. Harga = 80.000 − 20.000 = <b>60.000</b>.<br>' +
       '<b>Toko B:</b> diskon = 20% × 75.000 = ' + F(20, 100) + ' × 75.000 = <b>15.000</b> (bukan 20.000). Harga = 75.000 − 15.000 = 60.000.<br>' +
       'Jadi: 1) Benar, 2) Salah, 3) Benar (sama-sama Rp60.000,00).' },

  { id: 'B09', tp: 'm2', el: EL, sub: 'Persen dalam kehidupan sehari-hari', lv: AP, t: 'pg',
    q: 'Di kelas 6 ada 40 murid. Sebanyak 35% murid menyukai olahraga voli. Banyak murid yang menyukai voli adalah ....',
    o: ['12 murid', '14 murid', '16 murid', '35 murid'], k: 1,
    p: '35% dari 40 = ' + F(35, 100) + ' × 40 = ' + F(1400, 100) + ' = <b>14 murid</b>.<br>' +
       '<i>Cara cepat:</i> 10% dari 40 = 4, jadi 30% = 12, dan 5% = 2. Maka 35% = 12 + 2 = 14.' },

  /* ---------- Operasi bilangan cacah ---------- */
  { id: 'B10', tp: 'm3', el: EL, sub: 'Operasi bilangan cacah', lv: PP, t: 'pg',
    q: 'Hasil dari 1.250 + 3.475 − 986 adalah ....',
    o: ['3.739', '3.749', '3.839', '4.739'], k: 0,
    p: 'Kerjakan dari kiri ke kanan karena penjumlahan dan pengurangan setara.<br>1.250 + 3.475 = 4.725<br>4.725 − 986 = <b>3.739</b>' },

  { id: 'B11', tp: 'm3', el: EL, sub: 'Operasi hitung campuran', lv: PP, t: 'pg',
    q: 'Hasil dari 48 : 6 + 7 × 5 − 12 adalah ....',
    o: ['23', '31', '63', '69'], k: 1,
    p: 'Aturan operasi hitung campuran: <b>kali dan bagi dikerjakan lebih dulu</b>, baru tambah dan kurang.<br>' +
       '48 : 6 = 8<br>7 × 5 = 35<br>Lalu 8 + 35 − 12 = <b>31</b>.' },

  { id: 'B12', tp: 'm3', el: EL, sub: 'Memodelkan masalah', lv: AP, t: 'pg',
    q: 'Bu Rina membeli 6 kotak kue. Setiap kotak berisi 24 kue. Semua kue dibagikan sama rata kepada 8 kelas.<br>Kalimat matematika yang tepat untuk menghitung banyak kue yang diterima setiap kelas adalah ....',
    o: ['(6 + 24) : 8', '(6 × 24) : 8', '6 × 24 × 8', '(24 : 6) × 8'], k: 1,
    p: 'Langkah 1: banyak kue seluruhnya = 6 kotak × 24 kue = <b>6 × 24</b>.<br>' +
       'Langkah 2: kue dibagi rata ke 8 kelas = <b>: 8</b>.<br>Kalimat matematikanya <b>(6 × 24) : 8</b> = 144 : 8 = 18 kue tiap kelas.' },

  { id: 'B13', tp: 'm3', el: EL, sub: 'Pembagian dalam masalah sehari-hari', lv: AP, t: 'pg',
    q: 'Sebanyak 425 murid akan berwisata. Setiap bus hanya dapat memuat 48 murid. Banyak bus <b>paling sedikit</b> yang diperlukan agar semua murid terangkut adalah ....',
    o: ['8 bus', '9 bus', '10 bus', '11 bus'], k: 1,
    p: '425 : 48 = 8 sisa 41 (karena 8 × 48 = 384, dan 425 − 384 = 41).<br>' +
       '8 bus hanya memuat 384 murid, masih ada 41 murid yang belum terangkut. Maka perlu 1 bus lagi.<br>Jadi paling sedikit <b>9 bus</b>.' },

  { id: 'B14', tp: 'm3', el: EL, sub: 'Penaksiran hasil operasi', lv: PN, t: 'kat',
    q: 'Ayah berbelanja beras seharga Rp68.500,00, minyak goreng Rp39.800,00, dan telur Rp28.900,00. Ayah membawa uang Rp150.000,00.<br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!',
    o: ['Jika setiap harga dibulatkan ke ribuan terdekat sebelum dijumlahkan, taksiran total belanja adalah Rp138.000,00.',
        'Uang Ayah cukup untuk membayar semua belanjaan.',
        'Sisa uang Ayah lebih dari Rp15.000,00.'],
    k: [0, 0, 1],
    p: '1) Pembulatan: 68.500 → 69.000; 39.800 → 40.000; 28.900 → 29.000. Jumlah ≈ 138.000 → <b>Benar</b>.<br>' +
       '2) Total sebenarnya = 68.500 + 39.800 + 28.900 = 137.200. Karena 137.200 &lt; 150.000, uang cukup → <b>Benar</b>.<br>' +
       '3) Sisa = 150.000 − 137.200 = 12.800. Ini <b>kurang</b> dari 15.000 → <b>Salah</b>.' },

  { id: 'B15', tp: 'm3', el: EL, sub: 'Mengevaluasi strategi berhitung', lv: PN, t: 'pg',
    q: 'Rani menghitung 25 × 36 dengan cara berikut.<br><div class="box">25 × 36 = 25 × 4 × 9 = 100 × 9 = 900</div>Pernyataan yang tepat tentang cara Rani adalah ....',
    o: ['Cara Rani benar, karena 36 = 4 × 9 dan 25 × 4 = 100.',
        'Cara Rani salah, karena perkalian harus dikerjakan bersusun.',
        'Cara Rani benar, tetapi hasilnya seharusnya 990.',
        'Cara Rani salah, karena 25 × 4 hasilnya 90.'],
    k: 0,
    p: 'Rani memecah 36 menjadi 4 × 9. Lalu ia mengalikan 25 × 4 = 100 lebih dulu karena mudah.<br>' +
       '100 × 9 = 900. Cek: 25 × 36 = 900 ✔.<br>Jadi <b>cara Rani benar</b>. Cara ini memakai sifat pengelompokan (asosiatif) perkalian.' },

  /* ---------- Operasi pecahan ---------- */
  { id: 'B16', tp: 'm4', el: EL, sub: 'Penjumlahan dan pengurangan pecahan', lv: PP, t: 'pg',
    q: 'Hasil dari ' + M(2, 1, 2) + ' + ' + M(1, 3, 4) + ' − ' + M(1, 1, 3) + ' adalah ....',
    o: [M(2, 11, 12), M(2, 5, 12), M(3, 1, 12), M(2, 1, 12)], k: 0,
    p: 'Ubah ke pecahan biasa: ' + M(2, 1, 2) + ' = ' + F(5, 2) + ', ' + M(1, 3, 4) + ' = ' + F(7, 4) + ', ' + M(1, 1, 3) + ' = ' + F(4, 3) + '.<br>' +
       'Samakan penyebut (KPK 2, 4, 3 = 12): ' + F(30, 12) + ' + ' + F(21, 12) + ' − ' + F(16, 12) + ' = ' + F(35, 12) + '.<br>' +
       F(35, 12) + ' = <b>' + M(2, 11, 12) + '</b> (karena 35 : 12 = 2 sisa 11).' },

  { id: 'B17', tp: 'm4', el: EL, sub: 'Penjumlahan dan pengurangan pecahan', lv: AP, t: 'pg',
    q: 'Ibu mempunyai ' + M(3, 1, 4) + ' kg gula. Ibu membeli lagi ' + M(1, 1, 2) + ' kg gula. Kemudian, ' + M(2, 3, 8) + ' kg gula dipakai untuk membuat kue.<br>Sisa gula Ibu adalah ....',
    o: [M(2, 3, 8) + ' kg', M(2, 1, 8) + ' kg', M(1, 7, 8) + ' kg', M(2, 5, 8) + ' kg'], k: 0,
    p: 'Kalimat matematika: ' + M(3, 1, 4) + ' + ' + M(1, 1, 2) + ' − ' + M(2, 3, 8) + '.<br>' +
       'Penyebut disamakan menjadi 8: ' + F(26, 8) + ' + ' + F(12, 8) + ' − ' + F(19, 8) + ' = ' + F(19, 8) + '.<br>' +
       F(19, 8) + ' = <b>' + M(2, 3, 8) + ' kg</b>.' },

  { id: 'B18', tp: 'm4', el: EL, sub: 'Perkalian pecahan dengan bilangan asli', lv: AP, t: 'pg',
    q: 'Untuk membuat 1 adonan roti diperlukan ' + F(2, 3) + ' gelas tepung. Banyak tepung yang diperlukan untuk membuat 6 adonan roti adalah ....',
    o: ['3 gelas', '4 gelas', M(4, 2, 3) + ' gelas', '8 gelas'], k: 1,
    p: '6 × ' + F(2, 3) + ' = ' + F('6 × 2', 3) + ' = ' + F(12, 3) + ' = <b>4 gelas</b>.' },

  { id: 'B19', tp: 'm4', el: EL, sub: 'Pembagian pecahan dengan bilangan asli', lv: AP, t: 'pg',
    q: 'Kak Nia mempunyai pita sepanjang ' + F(3, 4) + ' meter. Pita itu dibagi sama panjang kepada 3 adiknya. Panjang pita yang diterima setiap adik adalah ....',
    o: [F(1, 4) + ' meter', F(1, 3) + ' meter', F(9, 4) + ' meter', F(1, 12) + ' meter'], k: 0,
    p: F(3, 4) + ' : 3 = ' + F(3, 4) + ' × ' + F(1, 3) + ' = ' + F(3, 12) + ' = <b>' + F(1, 4) + ' meter</b>.<br>' +
       '<i>Bayangkan:</i> ' + F(3, 4) + ' itu tiga potong ' + F(1, 4) + '-an. Dibagi 3 anak, masing-masing dapat satu potong ' + F(1, 4) + '.' },

  { id: 'B20', tp: 'm4', el: EL, sub: 'Masalah pecahan', lv: PN, t: 'pg',
    q: 'Pak Tani memanen jagung. Sebanyak ' + F(1, 3) + ' bagian dijual ke pasar dan ' + F(1, 4) + ' bagian diberikan kepada tetangga. Sisanya sebanyak 25 kg disimpan di gudang.<br>Berat seluruh jagung hasil panen Pak Tani adalah ....',
    o: ['50 kg', '60 kg', '75 kg', '100 kg'], k: 1,
    p: 'Bagian yang dijual dan diberikan: ' + F(1, 3) + ' + ' + F(1, 4) + ' = ' + F(4, 12) + ' + ' + F(3, 12) + ' = ' + F(7, 12) + '.<br>' +
       'Bagian yang disimpan: 1 − ' + F(7, 12) + ' = ' + F(5, 12) + '.<br>' +
       'Jadi ' + F(5, 12) + ' bagian = 25 kg → ' + F(1, 12) + ' bagian = 25 : 5 = 5 kg.<br>Seluruh jagung = 12 × 5 kg = <b>60 kg</b>.' },

  { id: 'B21', tp: 'm4', el: EL, sub: 'Membandingkan dan mengoperasikan pecahan', lv: PN, t: 'mcma',
    q: 'Pilih semua pernyataan yang <b>benar</b>!<br><i>Jawaban benar lebih dari satu.</i>',
    o: [F(2, 5) + ' &gt; ' + F(3, 8), '0,7 &lt; ' + F(2, 3), '125% = ' + M(1, 1, 4), F(4, 5) + ' : 2 = ' + F(2, 10) + ''], k: [0, 2],
    p: '1) ' + F(2, 5) + ' = 0,4 dan ' + F(3, 8) + ' = 0,375. Karena 0,4 &gt; 0,375 → <b>benar</b>.<br>' +
       '2) ' + F(2, 3) + ' ≈ 0,67. Karena 0,7 &gt; 0,67 → pernyataan <b>salah</b>.<br>' +
       '3) 125% = ' + F(125, 100) + ' = ' + F(5, 4) + ' = ' + M(1, 1, 4) + ' → <b>benar</b>.<br>' +
       '4) ' + F(4, 5) + ' : 2 = ' + F(4, 10) + ' = ' + F(2, 5) + ', bukan ' + F(2, 10) + ' → <b>salah</b>.' },

  /* ---------- Kelipatan, faktor, KPK, FPB ---------- */
  { id: 'B22', tp: 'm5', el: EL, sub: 'Faktor bilangan', lv: PP, t: 'mcma',
    q: 'Pilih semua bilangan yang merupakan <b>faktor</b> dari 48!<br><i>Jawaban benar lebih dari satu.</i>',
    o: ['6', '9', '12', '16', '18'], k: [0, 2, 3],
    p: 'Faktor adalah bilangan yang membagi habis. Faktor 48: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48.<br>' +
       '• 48 : 6 = 8 ✔ • 48 : 12 = 4 ✔ • 48 : 16 = 3 ✔<br>• 48 : 9 = 5 sisa 3 ✘ • 48 : 18 = 2 sisa 12 ✘<br>Jadi jawabannya <b>6, 12, dan 16</b>.' },

  { id: 'B23', tp: 'm5', el: EL, sub: 'KPK', lv: PP, t: 'pg',
    q: 'KPK dari 12 dan 18 adalah ....',
    o: ['6', '36', '72', '216'], k: 1,
    p: 'Kelipatan 12: 12, 24, <b>36</b>, 48, ...<br>Kelipatan 18: 18, <b>36</b>, 54, ...<br>Kelipatan persekutuan terkecil = <b>36</b>.<br>' +
       '<i>Dengan faktorisasi:</i> 12 = 2² × 3, 18 = 2 × 3². KPK = ambil pangkat terbesar = 2² × 3² = 36.' },

  { id: 'B24', tp: 'm5', el: EL, sub: 'FPB dalam masalah sehari-hari', lv: AP, t: 'pg',
    q: 'Bu Sari mempunyai 36 apel dan 48 jeruk. Buah-buahan itu akan dimasukkan ke dalam parsel. Banyak apel di setiap parsel harus sama. Banyak jeruk di setiap parsel juga harus sama. Semua buah habis dibagikan.<br>Banyak parsel <b>paling banyak</b> yang dapat dibuat adalah ....',
    o: ['6 parsel', '12 parsel', '18 parsel', '24 parsel'], k: 1,
    p: '"Dibagi sama banyak" dan "paling banyak" → gunakan <b>FPB</b>.<br>' +
       'Faktor 36: 1, 2, 3, 4, 6, 9, <b>12</b>, 18, 36<br>Faktor 48: 1, 2, 3, 4, 6, 8, <b>12</b>, 16, 24, 48<br>' +
       'FPB = <b>12 parsel</b>. Setiap parsel berisi 36 : 12 = 3 apel dan 48 : 12 = 4 jeruk.' },

  { id: 'B25', tp: 'm5', el: EL, sub: 'KPK dalam masalah sehari-hari', lv: PN, t: 'kat',
    q: 'Dika berenang setiap 4 hari sekali. Eko berenang setiap 6 hari sekali. Pada tanggal 2 Juni mereka berenang bersama.<br>Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!',
    o: ['Mereka akan berenang bersama lagi 12 hari kemudian.',
        'Mereka akan berenang bersama lagi pada tanggal 14 Juni.',
        'Pada tanggal 20 Juni mereka juga berenang bersama.'],
    k: [0, 0, 1],
    p: 'Kejadian "bersamaan lagi" → gunakan <b>KPK</b>. KPK dari 4 dan 6 = 12.<br>' +
       '1) Bersama lagi setiap 12 hari → <b>Benar</b>.<br>' +
       '2) 2 Juni + 12 hari = 14 Juni → <b>Benar</b>.<br>' +
       '3) Berikutnya 14 Juni + 12 hari = 26 Juni. Tanggal 20 Juni tidak termasuk → <b>Salah</b>.' },

  { id: 'B26', tp: 'm5', el: EL, sub: 'Kelipatan', lv: PN, t: 'pg',
    q: 'Lampu merah menyala setiap 8 detik dan lampu hijau menyala setiap 12 detik. Kedua lampu menyala bersamaan pertama kali pada pukul 19.00.<br>Dari pukul 19.00.00 sampai 19.02.00, berapa kali kedua lampu menyala bersamaan? Hitung juga kejadian tepat pada awal dan akhir selang waktu itu.',
    o: ['4 kali', '5 kali', '6 kali', '10 kali'], k: 2,
    p: 'KPK dari 8 dan 12 = 24. Jadi lampu menyala bersamaan setiap 24 detik.<br>' +
       '2 menit = 120 detik. Waktu menyala bersama: detik ke-0, 24, 48, 72, 96, 120.<br>Ada <b>6 kali</b>.' }
  );
})();
