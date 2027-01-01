/* BANK SOAL MATEMATIKA — Elemen: DATA (Sub-elemen: Penyajian dan Penggunaan Data) */
window.BANK_MTK = window.BANK_MTK || [];
(function () {
  var EL = 'Data', PP = 'Pengetahuan dan Pemahaman', AP = 'Aplikasi', PN = 'Penalaran';

  var PIKTO_BUKU = pikto('Banyak Buku yang Dibaca Kelas 6', [['Januari', 3], ['Februari', 5], ['Maret', 4], ['April', 6]], '📘', '4 buku');
  var BAR_PERPUS = barChart(['Sen', 'Sel', 'Rab', 'Kam', 'Jum'], [25, 40, 35, 20, 30], { max: 45, step: 5, ylabel: 'Pengunjung', xlabel: 'Hari' });
  var TBL_NILAI = tabel(['Nilai', '60', '70', '80', '90', '100'], [['Banyak murid', '3', '7', '10', '6', '4']]);
  var BAR_TOMAT = barChart(['Mg 1', 'Mg 2', 'Mg 3', 'Mg 4', 'Mg 5'], [12, 18, 15, 24, 21], { max: 27, step: 3, ylabel: 'Panen (kg)', xlabel: 'Minggu ke-' });
  var TBL_BUAH = tabel(['Buah kesukaan', 'Banyak murid'], [['Apel', '8'], ['Mangga', '12'], ['Jeruk', '....'], ['Pisang', '6']]);
  var TBL_BERANGKAT = tabel(['Cara berangkat sekolah', 'Banyak murid'], [['Jalan kaki', '12'], ['Bersepeda', '9'], ['Diantar orang tua', '15'], ['Angkutan umum', '4']]);

  var nama = ['Ani', 'Budi', 'Cici', 'Dedi'];
  function sm(v) { return barChart(nama, v, { small: true, max: 50, step: 5 }); }

  BANK_MTK.push(

  { id: 'D01', tp: 'm13', el: EL, sub: 'Membaca piktogram', lv: PP, t: 'pg',
    q: 'Perhatikan piktogram berikut!' + PIKTO_BUKU + 'Banyak buku yang dibaca pada bulan Maret adalah ....',
    o: ['4 buku', '12 buku', '16 buku', '20 buku'], k: 2,
    p: 'Pada bulan Maret ada 4 gambar 📘. Setiap gambar mewakili 4 buku.<br>4 × 4 = <b>16 buku</b>.' },

  { id: 'D02', tp: 'm13', el: EL, sub: 'Menggunakan data piktogram', lv: PN, t: 'kat',
    q: 'Perhatikan piktogram berikut!' + PIKTO_BUKU + 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!',
    o: ['Jumlah buku yang dibaca dari Januari sampai April adalah 72 buku.', 'Buku yang dibaca pada bulan Februari dua kali lipat bulan Januari.', 'Buku paling banyak dibaca pada bulan April.'],
    k: [0, 1, 0],
    p: 'Hitung dulu tiap bulan (1 gambar = 4 buku): Januari 3 × 4 = 12, Februari 5 × 4 = 20, Maret 4 × 4 = 16, April 6 × 4 = 24.<br>' +
       '1) 12 + 20 + 16 + 24 = 72 → <b>Benar</b>.<br>2) Dua kali lipat Januari = 24, padahal Februari 20 → <b>Salah</b>.<br>3) April 24 buku, paling banyak → <b>Benar</b>.' },

  { id: 'D03', tp: 'm13', el: EL, sub: 'Membuat piktogram', lv: PP, t: 'pg',
    q: 'Kelas 6A akan membuat piktogram banyak murid yang ikut pramuka. Setiap gambar 🙂 mewakili 5 murid. Jika ada 35 murid yang ikut pramuka, banyak gambar yang harus dibuat adalah ....',
    o: ['5 gambar', '7 gambar', '30 gambar', '40 gambar'], k: 1,
    p: 'Banyak gambar = banyak murid : nilai satu gambar = 35 : 5 = <b>7 gambar</b>.' },

  { id: 'D04', tp: 'm13', el: EL, sub: 'Menyajikan data dalam diagram batang', lv: AP, t: 'pg',
    q: 'Tabungan empat anak selama satu bulan adalah sebagai berikut (dalam ribu rupiah).' +
       tabel(['Nama', 'Ani', 'Budi', 'Cici', 'Dedi'], [['Tabungan', '30', '45', '20', '35']]) +
       'Diagram batang yang sesuai dengan data tersebut adalah ....',
    o: [sm([30, 45, 35, 20]), sm([45, 30, 20, 35]), sm([30, 45, 20, 35]), sm([30, 40, 20, 30])], k: 2,
    p: 'Cocokkan tinggi batang dengan data: Ani 30, Budi 45, Cici 20, Dedi 35.<br>' +
       '• A: Cici dan Dedi tertukar ✘<br>• B: Ani dan Budi tertukar ✘<br>• <b>C: semua sesuai</b> ✔<br>• D: Budi 40 dan Dedi 30, tidak sesuai ✘' },

  { id: 'D05', tp: 'm14', el: EL, sub: 'Membaca diagram batang', lv: PP, t: 'pg',
    q: 'Diagram berikut menunjukkan banyak pengunjung perpustakaan sekolah selama 5 hari.' + BAR_PERPUS +
       'Selisih pengunjung pada hari paling ramai dan hari paling sepi adalah ....',
    o: ['15 orang', '20 orang', '25 orang', '60 orang'], k: 1,
    p: 'Paling ramai: Selasa (40 orang). Paling sepi: Kamis (20 orang).<br>Selisih = 40 − 20 = <b>20 orang</b>.' },

  { id: 'D06', tp: 'm14', el: EL, sub: 'Menyimpulkan data diagram batang', lv: PN, t: 'mcma',
    q: 'Diagram berikut menunjukkan banyak pengunjung perpustakaan sekolah selama 5 hari.' + BAR_PERPUS +
       'Pilih semua pernyataan yang <b>benar</b>!<br><i>Jawaban benar lebih dari satu.</i>',
    o: ['Pengunjung hari Selasa 5 orang lebih banyak daripada hari Rabu.', 'Jumlah pengunjung selama 5 hari adalah 150 orang.', 'Pengunjung paling sedikit datang pada hari Senin.', 'Pengunjung hari Kamis setengah dari pengunjung hari Selasa.'],
    k: [0, 1, 3],
    p: 'Data: Senin 25, Selasa 40, Rabu 35, Kamis 20, Jumat 30.<br>' +
       '1) 40 − 35 = 5 → benar ✔<br>2) 25 + 40 + 35 + 20 + 30 = 150 → benar ✔<br>3) Paling sedikit Kamis (20), bukan Senin → salah ✘<br>4) Setengah dari 40 = 20 = pengunjung Kamis → benar ✔' },

  { id: 'D07', tp: 'm14', el: EL, sub: 'Membaca tabel frekuensi', lv: PP, t: 'pg',
    q: 'Tabel berikut menunjukkan nilai ulangan Matematika murid kelas 6.' + TBL_NILAI +
       'Banyak murid yang mendapat nilai <b>80 atau lebih</b> adalah ....',
    o: ['10 murid', '16 murid', '20 murid', '30 murid'], k: 2,
    p: 'Nilai 80 atau lebih adalah nilai 80, 90, dan 100.<br>10 + 6 + 4 = <b>20 murid</b>.' },

  { id: 'D08', tp: 'm14', el: EL, sub: 'Menggunakan tabel frekuensi', lv: PN, t: 'kat',
    q: 'Tabel berikut menunjukkan nilai ulangan Matematika murid kelas 6.' + TBL_NILAI +
       'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!',
    o: ['Banyak murid seluruhnya adalah 30 orang.', 'Nilai yang paling banyak diperoleh murid adalah 80.', 'Murid yang mendapat nilai kurang dari 70 ada 10 orang.'],
    k: [0, 0, 1],
    p: '1) 3 + 7 + 10 + 6 + 4 = 30 → <b>Benar</b>.<br>2) Nilai 80 diperoleh 10 murid, paling banyak → <b>Benar</b>.<br>3) Nilai kurang dari 70 hanya nilai 60, yaitu <b>3 murid</b> → <b>Salah</b>.' },

  { id: 'D09', tp: 'm14', el: EL, sub: 'Menggunakan data diagram batang', lv: AP, t: 'pg',
    q: 'Diagram berikut menunjukkan hasil panen tomat Pak Joko selama 5 minggu.' + BAR_TOMAT +
       'Jika tomat dijual Rp8.000,00 per kg, uang hasil penjualan tomat pada minggu ke-4 adalah ....',
    o: ['Rp96.000,00', 'Rp144.000,00', 'Rp168.000,00', 'Rp192.000,00'], k: 3,
    p: 'Panen minggu ke-4 = 24 kg.<br>Uang = 24 × Rp8.000,00 = <b>Rp192.000,00</b>.' },

  { id: 'D10', tp: 'm14', el: EL, sub: 'Menyimpulkan data diagram batang', lv: PN, t: 'pg',
    q: 'Diagram berikut menunjukkan hasil panen tomat Pak Joko selama 5 minggu.' + BAR_TOMAT +
       'Kenaikan hasil panen <b>paling besar</b> terjadi dari minggu ke- ....',
    o: ['1 ke minggu ke-2', '2 ke minggu ke-3', '3 ke minggu ke-4', '4 ke minggu ke-5'], k: 2,
    p: 'Hitung perubahan tiap minggu:<br>• Minggu 1 → 2: 12 → 18, naik 6<br>• Minggu 2 → 3: 18 → 15, turun 3<br>• Minggu 3 → 4: 15 → 24, <b>naik 9</b><br>• Minggu 4 → 5: 24 → 21, turun 3<br>Kenaikan terbesar dari <b>minggu ke-3 ke minggu ke-4</b>.' },

  { id: 'D11', tp: 'm14', el: EL, sub: 'Menggunakan data tabel', lv: PN, t: 'kat',
    q: 'Sebanyak 40 murid ditanya tentang buah kesukaannya. Hasilnya dicatat pada tabel berikut, tetapi data jeruk terhapus.' + TBL_BUAH +
       'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut!',
    o: ['Banyak murid yang menyukai jeruk adalah 14 orang.', 'Buah yang paling banyak disukai adalah mangga.', 'Banyak murid yang menyukai apel dan pisang adalah 14 orang.'],
    k: [0, 1, 0],
    p: 'Jeruk = 40 − (8 + 12 + 6) = 40 − 26 = 14 orang.<br>1) <b>Benar</b>.<br>2) Jeruk (14) lebih banyak dari mangga (12), jadi yang paling disukai adalah <b>jeruk</b> → <b>Salah</b>.<br>3) Apel + pisang = 8 + 6 = 14 → <b>Benar</b>.' },

  { id: 'D12', tp: 'm14', el: EL, sub: 'Menarik kesimpulan dari data', lv: PN, t: 'mcma',
    q: 'Data cara berangkat sekolah 40 murid kelas 6 disajikan pada tabel berikut.' + TBL_BERANGKAT +
       'Pilih semua kesimpulan yang <b>tepat</b>!<br><i>Jawaban benar lebih dari satu.</i>',
    o: ['Lebih dari setengah murid tidak diantar orang tua.', 'Murid yang bersepeda 3 kali lipat murid yang naik angkutan umum.', 'Cara berangkat yang paling banyak dipilih adalah diantar orang tua.', 'Murid yang jalan kaki dan bersepeda jumlahnya 21 orang.'],
    k: [0, 2, 3],
    p: '1) Tidak diantar = 40 − 15 = 25 murid. Setengah dari 40 = 20. Karena 25 &gt; 20 → tepat ✔<br>' +
       '2) 3 kali lipat dari 4 = 12, padahal yang bersepeda 9 → tidak tepat ✘<br>3) Diantar orang tua 15, paling banyak → tepat ✔<br>4) 12 + 9 = 21 → tepat ✔' }
  );
})();
