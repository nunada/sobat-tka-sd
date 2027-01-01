/* MATERI BAHASA INDONESIA — TKA SD difokuskan pada keterampilan MEMBACA
   teks informasi & teks fiksi; kompetensi: Pemahaman Tekstual, Pemahaman Inferensial, Evaluasi dan Apresiasi. */
window.MATERI = window.MATERI || [];
(function () {
  function ingat(x) { return '<div class="ingat"><b>💡 Ingat!</b><br>' + x + '</div>'; }
  function W(n) { return '<div class="w" data-w="' + n + '"></div>'; }
  function kutip(x) { return '<div class="kutip">' + x + '</div>'; }

  MATERI.push(
  { id: 'b0', mapel: 'bind', el: 'Pengenalan', ikon: '📖', judul: 'Mengenal Teks dalam TKA Bahasa Indonesia',
    isi:
    '<p>TKA Bahasa Indonesia SD menguji kemampuan <b>membaca</b>. Kamu akan membaca teks, lalu menjawab beberapa soal tentang teks itu (soal grup).</p>' +
    '<div class="two"><div class="card-mini"><b>📰 Teks Informasi</b><br>Berisi fakta sederhana dari berbagai bidang (lingkungan, kesehatan, budaya, hewan). Contoh: artikel, berita, teks penjelasan.</div>' +
    '<div class="card-mini"><b>📚 Teks Fiksi</b><br>Cerita rekaan: fabel, dongeng, cerita pengalaman, cerita sejarah/biografi, puisi. Biasanya alur maju dan memakai sudut pandang <b>orang pertama</b> (aku).</div></div>' +
    '<h3>Tiga kompetensi yang diuji</h3>' +
    tabel(['Kompetensi', 'Artinya', 'Contoh pertanyaan'], [
      ['<b>Pemahaman Tekstual</b>', 'Menemukan informasi yang <b>tertulis jelas</b> di teks', 'Siapa...? Di mana...? Apa arti kata...? Bagan yang sesuai...?'],
      ['<b>Pemahaman Inferensial</b>', 'Menyimpulkan informasi yang <b>tersirat</b> (tidak tertulis langsung)', 'Apa gagasan utama...? Bagaimana watak...? Apa makna ungkapan...?'],
      ['<b>Evaluasi dan Apresiasi</b>', 'Menilai isi teks dan menanggapinya', 'Mana yang sesuai dengan kehidupan sehari-hari? Fakta atau opini? Bagaimana perasaanmu...?']]) +
    '<h3>Langkah membaca cerdas</h3><div class="steps"><div>1️⃣ Baca <b>judul</b> dan tebak isi teks.</div><div>2️⃣ Baca <b>pertanyaan</b> lebih dulu agar tahu yang dicari.</div><div>3️⃣ Baca teks dengan teliti, tandai <b>kata kunci</b>.</div><div>4️⃣ Cari bukti jawaban di teks. Jangan hanya menebak!</div></div>' +
    ingat('Panjang teks di TKA SD sekitar <b>150–200 kata</b> (kecuali puisi), dengan kalimat pendek berpola SPOK.') },

  { id: 'b1', mapel: 'bind', el: 'Pemahaman Tekstual', ikon: '🔎', judul: 'Menemukan Informasi Tersurat',
    isi:
    '<p><b>Informasi tersurat</b> = informasi yang <b>tertulis langsung</b> di dalam teks. Jawabannya bisa ditunjuk dengan jari!</p>' +
    '<h3>Gunakan kata tanya 5W + 1H</h3>' + tabel(['Kata tanya', 'Yang dicari'], [['Apa', 'benda/peristiwa'], ['Siapa', 'tokoh/orang'], ['Kapan', 'waktu'], ['Di mana', 'tempat'], ['Mengapa', 'alasan/sebab'], ['Bagaimana', 'cara/keadaan']]) +
    '<p>Contoh: pertanyaan <i>"Kapan Taman Siswa didirikan?"</i> → cari kata kunci <b>"Taman Siswa"</b> di teks, lalu lihat keterangan waktu di dekatnya.</p>' +
    kutip('Pada tahun <mark>1922</mark>, beliau mendirikan sekolah bernama <mark>Taman Siswa</mark>.') +
    ingat('Hati-hati dengan pilihan jawaban yang <b>ada di teks tetapi menjawab pertanyaan lain</b>. Misalnya tahun lahir tokoh, padahal yang ditanya tahun berdirinya sekolah.') },

  { id: 'b2', mapel: 'bind', el: 'Pemahaman Tekstual', ikon: '🔤', judul: 'Kosakata Umum dan Khusus',
    isi:
    '<ul><li><b>Kata umum</b>: bermakna luas. Contoh: <i>bunga, hewan, kendaraan</i>.</li><li><b>Kata khusus</b>: bermakna sempit/lebih rinci. Contoh: <i>mawar, komodo, sepeda</i>.</li>' +
    '<li><b>Istilah bidang tertentu</b>: <i>habitat, abrasi</i> (IPA), <i>perantau</i> (sosial), <i>personifikasi</i> (sastra).</li></ul>' +
    '<h3>Menebak arti kata dari konteks</h3><p>Jika menemukan kata sulit, baca kalimat sebelum dan sesudahnya. Sering kali teks memberi <b>petunjuk</b>.</p>' +
    kutip('Pantai tidak mudah terkikis air laut. <mark>Peristiwa terkikisnya pantai disebut abrasi.</mark>') +
    '<p>Penanda petunjuk: <i>yaitu, adalah, disebut, artinya, atau</i>.</p>' + W('kosakata') +
    ingat('Uji jawabanmu: ganti kata sulit dengan pilihan jawaban. Jika kalimatnya tetap masuk akal, itulah jawabannya.') },

  { id: 'b3', mapel: 'bind', el: 'Pemahaman Tekstual', ikon: '🗂️', judul: 'Ikhtisar dan Bagan',
    isi:
    '<p><b>Ikhtisar</b> adalah ringkasan isi penting teks. <b>Bagan</b> menyajikan informasi dalam bentuk kotak dan garis.</p>' +
    bagan('Penyebab kerusakan hutan mangrove', ['Ditebang untuk tambak', 'Tercemar sampah plastik']) +
    '<h3>Langkah memilih bagan yang benar</h3><div class="steps"><div>1️⃣ Cek <b>judul/induk bagan</b>. Apakah sesuai topik paragraf?</div><div>2️⃣ Cek setiap <b>cabang</b>. Apakah ada di teks?</div><div>3️⃣ Cek <b>pengelompokan</b>. Apakah isinya tertukar?</div></div>' +
    '<h3>Mengurutkan langkah</h3><p>Perhatikan kata penanda urutan: <b>pertama, kedua, kemudian, setelah itu, selanjutnya, terakhir</b>.</p>' + W('urut') +
    ingat('Pilihan jawaban bagan sering hanya berbeda <b>satu kotak</b>. Periksa satu per satu dengan teliti!') },

  { id: 'b4', mapel: 'bind', el: 'Pemahaman Inferensial', ikon: '💡', judul: 'Ide Pokok, Amanat, Tokoh, dan Nilai',
    isi:
    '<h3>Ide pokok (gagasan utama)</h3><p>Ide pokok adalah inti sebuah paragraf. Biasanya terdapat di <b>kalimat utama</b> yang letaknya di <b>awal</b> atau <b>akhir</b> paragraf. Kalimat lainnya adalah <b>gagasan pendukung</b> yang menjelaskan.</p>' +
    '<p><b>Ayo coba!</b> Ketuk kalimat yang menjadi kalimat utama.</p>' + W('idepokok') +
    '<h3>Amanat</h3><p>Amanat adalah <b>pesan baik</b> dari pengarang. Biasanya terlihat dari akhir cerita, atau dari akibat perbuatan tokoh. Amanat sering diawali: "Kita harus...", "Jangan...", "Sebaiknya...".</p>' +
    '<h3>Watak tokoh</h3><p>Watak tidak selalu ditulis langsung. Simpulkan dari <b>perbuatan, ucapan, dan pikiran</b> tokoh.</p>' +
    tabel(['Bukti di teks', 'Watak'], [['Meminjamkan pensil kepada teman', 'suka menolong'], ['Tetap bekerja walau diejek', 'rajin, tekun'], ['Memaafkan teman yang mengejek', 'pemaaf, baik hati'], ['Peluh menetes tak dihiraukan', 'pekerja keras']]) +
    ingat('Jawaban inferensial harus tetap punya <b>bukti</b> di teks, walaupun tidak tertulis persis sama.') },

  { id: 'b5', mapel: 'bind', el: 'Pemahaman Inferensial', ikon: '🔄', judul: 'Unsur Cerita dan Perubahan',
    isi:
    '<h3>Unsur cerita</h3>' + tabel(['Unsur', 'Penjelasan'], [['Tokoh', 'pelaku cerita'], ['Latar', 'tempat, waktu, dan suasana'], ['Alur', 'urutan peristiwa (TKA SD: alur maju)'], ['Sudut pandang', 'orang pertama: memakai kata <i>aku</i>'], ['Konflik', 'masalah yang dialami tokoh']]) +
    '<h3>Perubahan dalam cerita</h3><p>Soal sering menanyakan perubahan <b>perasaan tokoh</b>, <b>keadaan benda</b>, atau <b>latar</b>. Bandingkan bagian <b>awal</b> dan <b>akhir</b>.</p>' +
    '<div class="ubah"><div class="u-box">😟<br><b>Awal</b><br>perut mulas, takut tidak punya teman</div><div class="u-arrow">➜</div><div class="u-box">😄<br><b>Akhir</b><br>tertawa lepas, ingin cepat berangkat</div></div>' +
    '<p class="cap">Perubahan perasaan Bagas: dari <b>cemas</b> menjadi <b>gembira</b>.</p>' +
    ingat('Tanda-tanda tubuh menunjukkan perasaan: <i>tangan dingin, jantung berdegup</i> = gugup; <i>mata berbinar</i> = senang/berharap; <i>tertunduk</i> = malu/sedih.') },

  { id: 'b6', mapel: 'bind', el: 'Pemahaman Inferensial', ikon: '🗨️', judul: 'Ungkapan dan Bahasa Kias',
    isi:
    '<p><b>Ungkapan</b> adalah gabungan kata yang maknanya <b>bukan arti sebenarnya</b>.</p>' +
    '<p><b>Ketuk kartu</b> untuk melihat maknanya!</p>' + W('ungkapan') +
    '<h3>Bahasa kias dalam puisi</h3><ul><li><b>Perbandingan</b> (memakai kata <i>bagai, seperti, laksana</i>): "Hamparan hijau <i>bagai</i> permadani".</li><li><b>Personifikasi</b> (benda seolah-olah manusia): "Angin <i>berbisik</i> di sela daun".</li></ul>' +
    ingat('Untuk menebak makna ungkapan, lihat <b>konteks</b> kalimat dan perasaan tokoh saat itu.') },

  { id: 'b7', mapel: 'bind', el: 'Evaluasi dan Apresiasi', ikon: '⚖️', judul: 'Fakta, Opini, dan Kesesuaian Informasi',
    isi:
    '<div class="two"><div class="card-mini"><b>✅ Fakta</b><br>Informasi yang kebenarannya <b>dapat diperiksa dengan bukti</b>.<br><i>Rendang berasal dari Sumatra Barat.</i></div>' +
    '<div class="card-mini"><b>💭 Opini</b><br><b>Pendapat</b> seseorang, bisa berbeda tiap orang. Ciri kata: <i>menurut saya, sebaiknya, paling, indah, enak, mungkin</i>.<br><i>Rendang adalah masakan paling lezat.</i></div></div>' +
    '<p><b>Ayo main!</b> Tentukan setiap kalimat fakta atau opini.</p>' + W('faktaopini') +
    '<h3>Menilai kesesuaian informasi</h3><p>Soal "Sesuai/Tidak Sesuai" atau "Benar/Salah" meminta kamu mencocokkan pernyataan dengan teks. Periksa <b>setiap kata</b>, karena perbedaannya bisa kecil sekali.</p>' +
    kutip('Teks: Hutan mangrove tumbuh di pantai yang <mark>berlumpur</mark>.<br>Pernyataan: Hutan mangrove tumbuh di pantai <mark>berpasir putih</mark>. → <b>Tidak Sesuai</b>') +
    ingat('Kadang kamu perlu <b>menghubungkan dua informasi</b>. Contoh: "beliau lahir 2 Mei" + "hari lahirnya menjadi Hari Pendidikan Nasional" → Hardiknas tanggal 2 Mei.') },

  { id: 'b8', mapel: 'bind', el: 'Evaluasi dan Apresiasi', ikon: '❤️', judul: 'Relevansi dan Respons Emosional',
    isi:
    '<h3>Relevansi dengan kehidupan sehari-hari</h3><p>Soal jenis ini menanyakan peristiwa nyata yang <b>mirip</b> dengan sikap atau kejadian dalam teks.</p>' +
    '<div class="steps"><div>1️⃣ Tentukan <b>sikap/nilai</b> tokoh dalam teks (misal: suka menolong).</div><div>2️⃣ Cek setiap contoh: apakah sikapnya <b>sama</b>?</div><div>3️⃣ Contoh yang sikapnya <b>berlawanan</b> → Tidak Sesuai.</div></div>' +
    '<h3>Respons emosional</h3><p>Kamu diminta menentukan <b>perasaan</b> yang tepat ketika membaca bagian cerita, atau perasaan penyair dalam puisi.</p>' +
    tabel(['Peristiwa dalam cerita', 'Respons yang tepat'], [['Tokoh tetap baik kepada teman yang mengejeknya', 'terharu, kagum'], ['Tokoh berhasil setelah berusaha keras', 'ikut senang, bangga'], ['Tokoh kehilangan sesuatu yang disayangi', 'sedih, iba'], ['Penyair berterima kasih kepada petani', 'menghargai, bersyukur']]) +
    ingat('Respons emosional harus <b>sesuai dengan suasana</b> bagian cerita yang ditanyakan, bukan perasaan pribadimu yang tidak berhubungan.') }
  );
})();
