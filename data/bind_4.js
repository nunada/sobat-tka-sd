/* BANK SOAL BAHASA INDONESIA — bagian 4 */
window.BANK_BIND = window.BANK_BIND || [];
(function () {
  var PT = 'Pemahaman Tekstual', PI = 'Pemahaman Inferensial', EA = 'Evaluasi dan Apresiasi';
  var S_TERSURAT = 'Mengidentifikasi informasi tersurat dalam teks',
      S_KOSA = 'Mengidentifikasi penggunaan kosakata umum dan khusus',
      S_OBJEK = 'Mengidentifikasi objek berdasarkan kosakata dalam teks',
      S_BAGAN = 'Menyusun kembali informasi dalam bentuk ikhtisar/bagan',
      S_SIMPUL = 'Menyimpulkan ide pokok, gagasan pendukung, amanat, tokoh, peristiwa, dan/atau nilai',
      S_UBAH = 'Menyimpulkan perubahan sederhana pada objek, karakter, dan/atau latar',
      S_UNGKAP = 'Menjelaskan makna ungkapan dalam teks',
      S_RELEVAN = 'Menilai relevansi peristiwa dalam teks dengan kehidupan sehari-hari',
      S_SESUAI = 'Menilai kesesuaian antarunsur dan/atau antarinformasi dalam teks',
      S_FAKTA = 'Menilai gagasan, fakta, atau opini dalam teks',
      S_EMOSI = 'Menyimpulkan respons emosional terhadap unsur teks fiksi';
  var SS = ['Sesuai', 'Tidak Sesuai'], BS = ['Benar', 'Salah'], FO = ['Fakta', 'Opini'];
  var MC = '<br><i>Jawaban benar lebih dari satu.</i>';
  var KS = 'Tentukan <b>Sesuai</b> atau <b>Tidak Sesuai</b> setiap pernyataan berikut dengan isi teks!';

  BANK_BIND.push(

  /* ======================= T19 ======================= */
  { id: 'T19', judul: 'Lomba Kebersihan Kelas', jenis: 'Teks Fiksi', ket: 'Cerita keseharian (sudut pandang orang pertama)',
    teks: '<p>Sekolahku mengadakan lomba kebersihan kelas. Lomba itu diadakan untuk menyambut Hari Kemerdekaan. Kelasku, kelas 6B, ikut bersemangat. Namun, ada satu masalah. Kelas kami terkenal paling kotor.</p>' +
      '<p>Bu Ratna, wali kelas kami, mengajak kami berdiskusi. "Kalau kita bekerja sama, kita pasti bisa," kata Bu Ratna. Kami lalu membagi tugas. Aku dan Sari menyapu lantai. Bima dan Doni mengelap jendela. Teman yang lain merapikan rak buku.</p>' +
      '<p>Awalnya, Bima malas bekerja. Ia hanya duduk sambil bermain. Kami tidak memarahinya. Sari mengajaknya dengan sabar. "Bima, jendela itu tinggi. Kami butuh bantuanmu," kata Sari. Bima tersenyum. Ia akhirnya ikut bekerja dengan rajin.</p>' +
      '<p>Kami juga membuat pojok baca dari kardus bekas. Kami menempel gambar pahlawan di dinding. Kelas kami berubah bersih dan rapi.</p>' +
      '<p>Pada hari pengumuman, jantungku berdebar. "Juara pertama lomba kebersihan adalah ... kelas 6B!" seru Kepala Sekolah. Kami bersorak dan saling berpelukan. Bu Ratna tersenyum bangga.</p>' +
      '<p>Aku belajar satu hal. Pekerjaan berat terasa ringan jika dikerjakan bersama.</p>',
    soal: [
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'kat', lab: BS,
        q: 'Tentukan <b>Benar</b> atau <b>Salah</b> pernyataan berikut berdasarkan teks!',
        o: ['Bima dan Doni bertugas mengelap jendela.', 'Pojok baca dibuat dari papan kayu baru.', 'Lomba diadakan untuk menyambut Hari Kemerdekaan.'], k: [0, 1, 0],
        p: '1) Paragraf kedua: <i>"Bima dan Doni mengelap jendela."</i> → Benar.<br>2) Pojok baca dibuat dari <b>kardus bekas</b> → <b>Salah</b>.<br>3) Paragraf pertama menyebut hal ini → Benar.' },
      { tp: 'b5', komp: PI, sub: S_UBAH, t: 'mcma',
        q: 'Perubahan apa saja yang terjadi dalam cerita tersebut?' + MC,
        o: ['Bima yang awalnya malas menjadi rajin bekerja.', 'Kelas 6B yang kotor menjadi bersih dan rapi.', 'Bu Ratna yang ramah menjadi pemarah.', 'Sari yang rajin menjadi malas.'], k: [0, 1],
        p: '• Bima awalnya duduk bermain, akhirnya <b>ikut bekerja dengan rajin</b> ✔<br>• Kelas terkenal paling kotor, lalu <b>berubah bersih dan rapi</b> ✔<br>• Bu Ratna dan Sari tidak berubah sikap ✘' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'pg',
        q: 'Cara Sari mengajak Bima bekerja menunjukkan bahwa Sari adalah anak yang ....',
        o: ['sabar dan bijak', 'pemarah dan galak', 'pemalu dan pendiam', 'sombong dan egois'], k: 0,
        p: 'Sari tidak memarahi Bima. Ia mengajak <b>dengan sabar</b> dan membuat Bima merasa dibutuhkan ("Kami butuh bantuanmu"). Ini menunjukkan Sari <b>sabar dan bijak</b>.' },
      { tp: 'b6', komp: PI, sub: S_UNGKAP, t: 'pg',
        q: '"Pekerjaan <b>berat terasa ringan</b> jika dikerjakan bersama."<br>Makna kalimat tersebut adalah ....',
        o: ['barang berat menjadi ringan jika diangkat sendiri', 'pekerjaan sulit menjadi lebih mudah jika dikerjakan bersama-sama', 'pekerjaan sebaiknya dikerjakan sendiri', 'semua pekerjaan itu mudah'], k: 1,
        p: 'Kalimat ini mirip peribahasa <i>"berat sama dipikul, ringan sama dijinjing"</i>. Maknanya: <b>pekerjaan sulit menjadi lebih mudah jika dikerjakan bersama</b>.' },
      { tp: 'b8', komp: EA, sub: S_RELEVAN, t: 'pg',
        q: 'Peristiwa dalam kehidupan sehari-hari yang paling sesuai dengan pesan cerita adalah ....',
        o: ['Rudi mengerjakan PR kelompok sendirian tanpa memberi tahu teman.', 'Warga bergotong royong memperbaiki jalan desa yang rusak.', 'Tia menolak membantu ibunya memasak.', 'Andi menunggu orang lain membersihkan kamarnya.'], k: 1,
        p: 'Pesan cerita adalah <b>kerja sama</b>. Gotong royong warga memperbaiki jalan adalah contoh kerja sama dalam kehidupan sehari-hari. Pilihan lain tidak menunjukkan kerja sama.' }
    ] },

  /* ======================= T20 ======================= */
  { id: 'T20', judul: 'Danau Toba', jenis: 'Teks Informasi', ket: 'Teks informasi tentang keindahan alam Indonesia',
    teks: '<p>Danau Toba terletak di Provinsi Sumatra Utara. Danau ini adalah danau terbesar di Indonesia. Panjangnya sekitar 100 kilometer. Lebarnya sekitar 30 kilometer. Kedalamannya mencapai sekitar 500 meter. Danau ini dikelilingi bukit-bukit hijau.</p>' +
      '<p>Danau Toba terbentuk dari letusan gunung api purba. Letusan itu terjadi sekitar 74.000 tahun yang lalu. Letusannya sangat dahsyat. Bekas letusan membentuk cekungan raksasa yang disebut kaldera. Kaldera itu lama-kelamaan terisi air hujan. Jadilah Danau Toba.</p>' +
      '<p>Di tengah danau terdapat sebuah pulau. Pulau itu bernama Pulau Samosir. Di pulau ini tinggal masyarakat suku Batak. Di sana, kita dapat melihat rumah adat Batak yang beratap runcing. Kita juga dapat menyaksikan tari Tortor.</p>' +
      '<p>Udara di sekitar Danau Toba sejuk. Airnya biru dan jernih. Danau Toba sangat cocok untuk tempat berlibur keluarga. Setiap tahun, banyak wisatawan datang untuk menikmati keindahannya. Mereka berkeliling danau dengan kapal. Mereka juga mencicipi ikan bakar khas daerah itu. Pemerintah terus menjaga kebersihan air Danau Toba.</p>',
    soal: [
      { tp: 'b2', komp: PT, sub: S_KOSA, t: 'pg',
        q: 'Menurut teks, <b>kaldera</b> adalah ....',
        o: ['pulau di tengah danau', 'rumah adat suku Batak', 'cekungan raksasa bekas letusan gunung api', 'air hujan yang jernih'], k: 2,
        p: 'Paragraf kedua: <i>"Bekas letusan membentuk <b>cekungan raksasa</b> yang disebut <b>kaldera</b>."</i>' },
      { tp: 'b3', komp: PT, sub: S_BAGAN, t: 'pg',
        q: 'Urutan proses terbentuknya Danau Toba yang benar adalah ....',
        o: ['Terisi air hujan → gunung meletus → terbentuk kaldera → menjadi danau', 'Gunung api purba meletus → terbentuk kaldera → kaldera terisi air hujan → menjadi danau', 'Terbentuk kaldera → gunung meletus → menjadi danau → terisi air hujan', 'Gunung meletus → terbentuk Pulau Samosir → menjadi danau'], k: 1,
        p: 'Paragraf kedua: gunung api purba <b>meletus</b> → bekas letusan membentuk <b>kaldera</b> → kaldera <b>terisi air hujan</b> → jadilah <b>Danau Toba</b>.' },
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'mcma',
        q: 'Apa saja yang dapat dilihat di Pulau Samosir menurut teks?' + MC,
        o: ['Rumah adat Batak yang beratap runcing', 'Candi Buddha terbesar', 'Tari Tortor', 'Hutan mangrove'], k: [0, 2],
        p: 'Paragraf ketiga: di Pulau Samosir kita dapat melihat <b>rumah adat Batak yang beratap runcing</b> dan menyaksikan <b>tari Tortor</b>.' },
      { tp: 'b7', w: 'faktaopini', komp: EA, sub: S_FAKTA, t: 'kat', lab: FO,
        q: 'Tentukan apakah kalimat berikut <b>Fakta</b> atau <b>Opini</b>!',
        o: ['Danau Toba terletak di Provinsi Sumatra Utara.', 'Danau Toba sangat cocok untuk tempat berlibur keluarga.', 'Di tengah danau terdapat Pulau Samosir.'], k: [0, 1, 0],
        p: 'Kalimat 1 dan 3 dapat dibuktikan → <b>Fakta</b>.<br>Kalimat 2 adalah penilaian ("sangat cocok") yang bisa berbeda bagi setiap orang → <b>Opini</b>.' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'pg',
        q: 'Gagasan pendukung yang terdapat pada paragraf pertama adalah ....',
        o: ['Danau Toba terbentuk dari letusan gunung api.', 'Kedalaman Danau Toba mencapai sekitar 500 meter.', 'Udara di sekitar Danau Toba sejuk.', 'Di Pulau Samosir tinggal suku Batak.'], k: 1,
        p: 'Ide pokok paragraf pertama: Danau Toba adalah danau terbesar di Indonesia. Gagasan pendukungnya menjelaskan ukurannya: panjang, lebar, dan <b>kedalaman sekitar 500 meter</b>. Pilihan lain berasal dari paragraf lain.' }
    ] },

  /* ======================= T21 ======================= */
  { id: 'T21', judul: 'Pagi di Tugu Pahlawan', jenis: 'Teks Fiksi', ket: 'Cerita faktual sejarah (sudut pandang orang pertama)',
    teks: '<p>Tanggal 10 November pagi, aku dan teman-teman sekelas pergi ke Tugu Pahlawan di Surabaya. Kami ingin memperingati Hari Pahlawan. Tugu itu berdiri tinggi dan putih. Bentuknya seperti paku terbalik.</p>' +
      '<p>Pak Hadi, guru kami, mengajak kami masuk ke Museum Sepuluh Nopember. Museum itu berada di bawah tanah. Di dalamnya, kami melihat foto-foto pertempuran. Ada juga senjata dan baju para pejuang.</p>' +
      '<p>Pak Hadi bercerita. Pada 10 November 1945, terjadi pertempuran besar di Surabaya. Arek-arek Suroboyo melawan tentara Sekutu dengan berani. Senjata mereka sederhana. Banyak pejuang gugur dalam pertempuran itu.</p>' +
      '<p>Lalu, kami mendengar rekaman suara Bung Tomo. Suaranya lantang dan berapi-api. Ia membakar semangat rakyat melalui radio. "Merdeka atau mati!" serunya. Bulu kudukku merinding mendengarnya.</p>' +
      '<p>Sebelum pulang, kami menundukkan kepala. Kami mengheningkan cipta untuk para pahlawan. Aku membayangkan perjuangan mereka. Aku merasa sangat berterima kasih.</p>' +
      '<p>Kini aku mengerti. Kemerdekaan tidak datang dengan mudah. Tugasku sekarang adalah belajar dengan rajin untuk mengisi kemerdekaan.</p>',
    soal: [
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'pg',
        q: 'Di mana letak Museum Sepuluh Nopember menurut teks?',
        o: ['Di puncak Tugu Pahlawan', 'Di samping sekolah', 'Di bawah tanah', 'Di dalam stasiun radio'], k: 2,
        p: 'Paragraf kedua: <i>"Museum itu berada <b>di bawah tanah</b>."</i>' },
      { tp: 'b6', komp: PI, sub: S_UNGKAP, t: 'pg',
        q: '"Ia <b>membakar semangat</b> rakyat melalui radio."<br>Makna ungkapan tersebut adalah ....',
        o: ['menyalakan api di depan rakyat', 'membuat rakyat menjadi takut', 'membuat rakyat marah kepada Bung Tomo', 'membangkitkan keberanian rakyat'], k: 3,
        p: '<b>Membakar semangat</b> adalah ungkapan yang artinya <b>membangkitkan keberanian dan semangat</b>. Bung Tomo menyemangati rakyat agar berani berjuang.' },
      { tp: 'b8', komp: EA, sub: S_EMOSI, t: 'mcma',
        q: 'Perasaan apa saja yang dialami tokoh "aku" dalam cerita?' + MC,
        o: ['Merinding mendengar suara Bung Tomo', 'Bosan berada di museum', 'Berterima kasih kepada para pahlawan', 'Kecewa karena tidak bisa naik tugu'], k: [0, 2],
        p: '• <i>"Bulu kudukku merinding mendengarnya."</i> ✔<br>• <i>"Aku merasa sangat berterima kasih."</i> ✔<br>• Tidak ada bagian yang menunjukkan rasa bosan atau kecewa ✘' },
      { tp: 'b7', komp: EA, sub: S_SESUAI, t: 'kat', lab: SS, q: KS,
        o: ['Pertempuran Surabaya terjadi pada 10 November 1945.', 'Arek-arek Suroboyo berjuang dengan senjata modern yang lengkap.', 'Murid-murid mengheningkan cipta sebelum pulang.'], k: [0, 1, 0],
        p: '1) Disebutkan di paragraf ketiga → Sesuai.<br>2) Teks menyebut <b>"senjata mereka sederhana"</b> → <b>Tidak Sesuai</b>.<br>3) Disebutkan di paragraf kelima → Sesuai.' },
      { tp: 'b8', komp: EA, sub: S_RELEVAN, t: 'pg',
        q: 'Cara murid SD mengisi kemerdekaan yang sesuai dengan isi cerita adalah ....',
        o: ['belajar dengan rajin', 'bermain gim sepanjang hari', 'berkelahi dengan teman', 'membolos sekolah'], k: 0,
        p: 'Paragraf terakhir: <i>"Tugasku sekarang adalah <b>belajar dengan rajin</b> untuk mengisi kemerdekaan."</i>' }
    ] },

  /* ======================= T22 ======================= */
  { id: 'T22', judul: 'Batik, Warisan Budaya Indonesia', jenis: 'Teks Informasi', ket: 'Teks informasi tentang budaya nasional',
    teks: '<p>Batik adalah kain bergambar yang dibuat dengan cara khusus. Gambar pada kain dibuat dengan malam. Malam adalah lilin panas yang dipakai untuk menutupi bagian kain. Bagian yang tertutup malam tidak terkena pewarna.</p>' +
      '<p>Ada dua jenis batik menurut cara membuatnya. Pertama, batik tulis. Batik tulis dibuat dengan canting. Canting adalah alat kecil berujung pipa untuk menorehkan malam. Pembuatannya bisa berminggu-minggu. Kedua, batik cap. Batik cap dibuat dengan cap tembaga. Pembuatannya lebih cepat.</p>' +
      '<p>Setiap daerah memiliki motif batik yang khas. Batik Pekalongan terkenal dengan warna cerah. Batik Solo dan Yogyakarta banyak memakai warna cokelat. Batik Madura memiliki warna merah yang berani. Motif batik sering menggambarkan alam, seperti bunga, burung, dan awan.</p>' +
      '<p>Pada 2 Oktober 2009, UNESCO mengakui batik sebagai warisan budaya dunia dari Indonesia. Sejak itu, tanggal 2 Oktober diperingati sebagai Hari Batik Nasional. Pada hari itu, banyak orang memakai batik. Murid-murid juga memakai seragam batik ke sekolah. Batik adalah pakaian yang paling indah untuk acara resmi.</p>',
    soal: [
      { tp: 'b2', komp: PT, sub: S_OBJEK, t: 'pg',
        q: 'Alat kecil berujung pipa yang dipakai untuk menorehkan malam disebut ....',
        o: ['cap', 'kuas', 'jarum', 'canting'], k: 3,
        p: 'Paragraf kedua: <i>"<b>Canting</b> adalah alat kecil berujung pipa untuk menorehkan malam."</i>' },
      { tp: 'b3', komp: PT, sub: S_BAGAN, t: 'pg',
        q: 'Tabel perbandingan yang sesuai dengan isi paragraf kedua adalah ....',
        o: [tabel(['', 'Batik tulis', 'Batik cap'], [['Alat', 'Canting', 'Cap tembaga'], ['Waktu', 'Lebih lama', 'Lebih cepat']]),
            tabel(['', 'Batik tulis', 'Batik cap'], [['Alat', 'Cap tembaga', 'Canting'], ['Waktu', 'Lebih lama', 'Lebih cepat']]),
            tabel(['', 'Batik tulis', 'Batik cap'], [['Alat', 'Canting', 'Cap tembaga'], ['Waktu', 'Lebih cepat', 'Lebih lama']]),
            tabel(['', 'Batik tulis', 'Batik cap'], [['Alat', 'Kuas', 'Cap kayu'], ['Waktu', 'Lebih lama', 'Lebih cepat']])], k: 0,
        p: 'Batik tulis dibuat dengan <b>canting</b> dan bisa <b>berminggu-minggu</b> (lebih lama). Batik cap dibuat dengan <b>cap tembaga</b> dan <b>lebih cepat</b>.' },
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'kat', lab: BS,
        q: 'Tentukan <b>Benar</b> atau <b>Salah</b> pernyataan berikut berdasarkan teks!',
        o: ['Batik Pekalongan terkenal dengan warna cerah.', 'Batik Madura banyak memakai warna cokelat.', 'Hari Batik Nasional diperingati setiap 2 Oktober.'], k: [0, 1, 0],
        p: '1) Disebutkan di paragraf ketiga → Benar.<br>2) Batik Madura berwarna <b>merah yang berani</b>. Warna cokelat adalah ciri batik Solo dan Yogyakarta → <b>Salah</b>.<br>3) Disebutkan di paragraf keempat → Benar.' },
      { tp: 'b7', w: 'faktaopini', komp: EA, sub: S_FAKTA, t: 'pg',
        q: 'Kalimat yang merupakan <b>opini</b> dalam teks adalah ....',
        o: ['Batik tulis dibuat dengan canting.', 'Batik adalah pakaian yang paling indah untuk acara resmi.', 'Pada 2 Oktober 2009, UNESCO mengakui batik sebagai warisan budaya dunia.', 'Batik cap dibuat dengan cap tembaga.'], k: 1,
        p: '"Paling indah" adalah penilaian pribadi. Orang lain bisa berpendapat berbeda → <b>opini</b>. Kalimat lainnya dapat dibuktikan (fakta).' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'pg',
        q: 'Ide pokok paragraf ketiga adalah ....',
        o: ['batik dibuat dengan malam', 'setiap daerah memiliki motif batik yang khas', 'UNESCO mengakui batik', 'batik cap lebih cepat dibuat'], k: 1,
        p: 'Kalimat utama paragraf ketiga ada di awal: <i>"<b>Setiap daerah memiliki motif batik yang khas.</b>"</i> Kalimat berikutnya memberi contoh batik Pekalongan, Solo, Yogyakarta, dan Madura.' }
    ] },

  /* ======================= T23 ======================= */
  { id: 'T23', judul: 'Guruku', jenis: 'Teks Fiksi', ket: 'Puisi',
    teks: '<div class="puisi"><b>Guruku</b><br><br>' +
      'Setiap pagi engkau datang<br>membawa senyum yang terang<br>sabar engkau mengajariku<br>membaca, menulis, dan berhitung selalu<br><br>' +
      'Saat aku salah menjawab<br>engkau tidak pernah membentak<br>engkau tuntun aku perlahan<br>hingga aku paham pelajaran<br><br>' +
      'Engkaulah pelita dalam gelap<br>menerangi jalan yang senyap<br>ilmumu bagai air jernih<br>mengalir tanpa pamrih<br><br>' +
      'Terima kasih, guruku<br>jasamu takkan kulupa selalu<br>akan kubalas dengan prestasi<br>dan budi pekerti yang terpuji</div>',
    soal: [
      { tp: 'b6', komp: PI, sub: S_UNGKAP, t: 'pg',
        q: '"Engkaulah <b>pelita dalam gelap</b>"<br>Makna larik tersebut adalah guru ....',
        o: ['selalu membawa lampu ke sekolah', 'mengajar pada malam hari', 'memberi petunjuk dan ilmu kepada murid', 'takut pada kegelapan'], k: 2,
        p: '<b>Pelita</b> adalah lampu yang menerangi kegelapan. Dalam puisi, guru diibaratkan pelita karena ia <b>memberi petunjuk dan ilmu</b> sehingga murid yang belum tahu menjadi tahu.' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'mcma',
        q: 'Sifat-sifat guru apa saja yang digambarkan dalam puisi?' + MC,
        o: ['Sabar', 'Pemarah', 'Ikhlas (tanpa pamrih)', 'Pemalas'], k: [0, 2],
        p: '• <i>"sabar engkau mengajariku"</i> → <b>sabar</b> ✔<br>• <i>"mengalir tanpa pamrih"</i> → <b>ikhlas</b> ✔<br>• <i>"engkau tidak pernah membentak"</i> → guru <b>tidak</b> pemarah ✘<br>• Guru datang setiap pagi → tidak pemalas ✘' },
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'pg',
        q: 'Menurut bait terakhir, dengan apa penyair akan membalas jasa gurunya?',
        o: ['Dengan hadiah dan bunga', 'Dengan prestasi dan budi pekerti yang terpuji', 'Dengan uang dan makanan', 'Dengan menjadi guru'], k: 1,
        p: 'Bait terakhir: <i>"akan kubalas dengan <b>prestasi</b> / dan <b>budi pekerti yang terpuji</b>"</i>.' },
      { tp: 'b8', komp: EA, sub: S_EMOSI, t: 'pg',
        q: 'Perasaan penyair terhadap gurunya adalah ....',
        o: ['takut dan gelisah', 'kecewa dan sedih', 'bosan dan jenuh', 'hormat dan berterima kasih'], k: 3,
        p: 'Penyair memuji kesabaran guru dan berkata <i>"Terima kasih, guruku / jasamu takkan kulupa selalu"</i>. Perasaannya adalah <b>hormat dan berterima kasih</b>.' },
      { tp: 'b8', komp: EA, sub: S_RELEVAN, t: 'kat', lab: SS,
        q: 'Tentukan apakah sikap berikut <b>Sesuai</b> atau <b>Tidak Sesuai</b> dengan cara membalas jasa guru dalam puisi!',
        o: ['Belajar sungguh-sungguh agar berprestasi.', 'Berbicara sopan kepada guru dan teman.', 'Mengobrol sendiri ketika guru menjelaskan.'], k: [0, 0, 1],
        p: 'Puisi menyebut balasan jasa guru berupa <b>prestasi</b> dan <b>budi pekerti yang terpuji</b>.<br>1) Belajar agar berprestasi → Sesuai.<br>2) Berbicara sopan → budi pekerti terpuji → Sesuai.<br>3) Mengobrol saat guru menjelaskan → <b>Tidak Sesuai</b>.' }
    ] },

  /* ======================= T24 ======================= */
  { id: 'T24', judul: 'Menabung di Bank Sampah', jenis: 'Teks Informasi', ket: 'Teks informasi tentang lingkungan dan kebiasaan baik',
    teks: '<p>Bank sampah adalah tempat menabung sampah yang masih bisa dimanfaatkan. Bank sampah mirip dengan bank biasa. Bedanya, yang ditabung bukan uang, melainkan sampah. Bank sampah sudah ada di banyak kampung dan sekolah di Indonesia.</p>' +
      '<p>Cara menabung di bank sampah cukup mudah. Pertama, pilah sampah di rumah. Pisahkan sampah plastik, kertas, dan kaleng. Kedua, bawa sampah yang sudah bersih ke bank sampah. Ketiga, petugas menimbang sampah tersebut. Keempat, petugas mencatat hasilnya di buku tabungan. Setiap jenis sampah memiliki harga yang berbeda.</p>' +
      '<p>Tabungan sampah dapat ditukar dengan uang. Ada juga bank sampah yang menukarnya dengan sembako atau alat tulis.</p>' +
      '<p>Bank sampah memiliki banyak manfaat. Lingkungan menjadi lebih bersih. Sampah yang dibuang ke tempat pembuangan akhir berkurang. Sampah juga dapat didaur ulang menjadi barang baru. Selain itu, warga mendapat penghasilan tambahan.</p>' +
      '<p>Bank sampah juga mengajarkan kebiasaan baik. Anak-anak belajar menghargai barang. Mereka juga belajar menabung sejak kecil. Ayo, mulai memilah sampah dari rumah kita!</p>',
    soal: [
      { tp: 'b3', komp: PT, sub: S_BAGAN, t: 'pg',
        q: 'Urutan cara menabung di bank sampah yang benar adalah ....',
        o: ['Menimbang → memilah → mencatat → membawa', 'Membawa → memilah → menimbang → mencatat', 'Memilah → membawa → menimbang → mencatat', 'Mencatat → menimbang → membawa → memilah'], k: 2,
        p: 'Paragraf kedua: <b>pertama</b> memilah sampah, <b>kedua</b> membawa ke bank sampah, <b>ketiga</b> petugas menimbang, <b>keempat</b> petugas mencatat di buku tabungan.' },
      { tp: 'b2', komp: PT, sub: S_KOSA, t: 'pg',
        q: '"Pertama, <b>pilah</b> sampah di rumah."<br>Kata <b>pilah</b> bermakna ....',
        o: ['bakar', 'pisahkan menurut jenisnya', 'buang', 'kubur'], k: 1,
        p: '<b>Memilah</b> artinya <b>memisahkan menurut jenisnya</b>. Kalimat berikutnya menjelaskannya: <i>"Pisahkan sampah plastik, kertas, dan kaleng."</i>' },
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'mcma',
        q: 'Tabungan sampah dapat ditukar dengan apa saja menurut teks?' + MC,
        o: ['Uang', 'Sembako', 'Mainan', 'Alat tulis'], k: [0, 1, 3],
        p: 'Paragraf ketiga: tabungan dapat ditukar dengan <b>uang</b>, <b>sembako</b>, atau <b>alat tulis</b>. Mainan tidak disebutkan.' },
      { tp: 'b7', komp: EA, sub: S_SESUAI, t: 'kat', lab: SS, q: KS,
        o: ['Setiap jenis sampah memiliki harga yang sama.', 'Bank sampah membuat sampah ke tempat pembuangan akhir berkurang.', 'Sampah yang dibawa ke bank sampah sebaiknya sudah bersih.'], k: [1, 0, 0],
        p: '1) Teks: <i>"Setiap jenis sampah memiliki harga yang <b>berbeda</b>."</i> → <b>Tidak Sesuai</b>.<br>2) Disebutkan di paragraf keempat → Sesuai.<br>3) <i>"bawa sampah yang sudah bersih"</i> → Sesuai.' },
      { tp: 'b8', komp: EA, sub: S_RELEVAN, t: 'pg',
        q: 'Kegiatan di rumah yang paling sesuai dengan isi teks adalah ....',
        o: ['mencampur semua sampah dalam satu kantong', 'membakar sampah plastik di halaman', 'menyimpan botol plastik bekas yang sudah dicuci untuk ditabung', 'membuang kertas bekas ke sungai'], k: 2,
        p: 'Teks mengajak kita memilah sampah dan membawa sampah bersih ke bank sampah. Menyimpan botol plastik yang sudah dicuci untuk ditabung adalah tindakan yang sesuai.' }
    ] },

  /* ======================= T25 ======================= */
  { id: 'T25', judul: 'Pohon Mangga Kakek', jenis: 'Teks Fiksi', ket: 'Cerita keseharian (sudut pandang orang pertama)',
    teks: '<p>Di halaman rumah Kakek ada sebuah pohon mangga. Pohon itu ditanam Kakek sebelum aku lahir. Setiap liburan, aku suka bermain di bawahnya. Daunnya rimbun dan udaranya sejuk. Kakek selalu merawat pohon itu dengan sabar.</p>' +
      '<p>Liburan kali ini, pohon mangga itu sedang berbuah lebat. Buahnya besar-besar dan harum. Aku ingin memetik semuanya. "Kek, kita jual saja semua mangganya. Pasti dapat banyak uang," usulku.</p>' +
      '<p>Kakek tersenyum. "Sebagian kita bagikan kepada tetangga, ya," kata Kakek. Aku cemberut. Aku tidak mengerti alasan Kakek.</p>' +
      '<p>Sore itu, kami mengantar mangga ke rumah-rumah tetangga. Bu Yati menerima mangga dengan mata berbinar. Pak Darto mengucapkan terima kasih berkali-kali. Anak-anak tetangga bersorak gembira. Melihat mereka senang, hatiku ikut senang.</p>' +
      '<p>Esok paginya, Bu Yati datang membawa kue lapis. Pak Darto membantu Kakek memperbaiki pagar yang rusak. "Kebaikan akan kembali kepada kita," kata Kakek.</p>' +
      '<p>Sekarang aku mengerti maksud Kakek. Berbagi membuat hati gembira dan persaudaraan menjadi erat. Aku tidak cemberut lagi.</p>',
    soal: [
      { tp: 'b5', komp: PI, sub: S_UBAH, t: 'pg',
        q: 'Perubahan perasaan tokoh "aku" dari awal hingga akhir cerita adalah ....',
        o: ['dari cemberut menjadi senang dan mengerti', 'dari gembira menjadi marah', 'dari takut menjadi berani', 'dari senang menjadi sedih'], k: 0,
        p: 'Awalnya "aku" <b>cemberut</b> karena tidak mengerti alasan Kakek. Setelah melihat tetangga senang, ia <b>ikut senang</b> dan <b>mengerti</b>. Akhir cerita: <i>"Aku tidak cemberut lagi."</i>' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'pg',
        q: 'Nilai kehidupan yang paling menonjol dalam cerita adalah ....',
        o: ['kerja keras', 'kejujuran', 'kepedulian dan berbagi', 'keberanian'], k: 2,
        p: 'Kakek mengajak membagikan mangga kepada tetangga. Tetangga pun membalas dengan kebaikan. Nilai yang menonjol adalah <b>kepedulian dan berbagi</b>.' },
      { tp: 'b6', komp: PI, sub: S_UNGKAP, t: 'pg',
        q: '"Bu Yati menerima mangga dengan <b>mata berbinar</b>."<br>Ungkapan tersebut menunjukkan Bu Yati merasa ....',
        o: ['mengantuk', 'senang', 'sakit mata', 'marah'], k: 1,
        p: '<b>Mata berbinar</b> artinya mata yang bercahaya karena rasa <b>senang</b> atau gembira.' },
      { tp: 'b7', komp: EA, sub: S_SESUAI, t: 'kat', lab: SS, q: KS,
        o: ['Pohon mangga ditanam Kakek sebelum tokoh "aku" lahir.', 'Pak Darto membawa kue lapis untuk Kakek.', 'Kakek ingin menjual semua mangganya.'], k: [0, 1, 1],
        p: '1) Disebutkan di paragraf pertama → Sesuai.<br>2) Yang membawa kue lapis adalah <b>Bu Yati</b>. Pak Darto membantu memperbaiki pagar → <b>Tidak Sesuai</b>.<br>3) Yang ingin menjual semua mangga adalah <b>tokoh "aku"</b>, bukan Kakek → <b>Tidak Sesuai</b>.' },
      { tp: 'b8', komp: EA, sub: S_EMOSI, t: 'mcma',
        q: 'Bagian cerita mana saja yang dapat membuat pembaca merasa senang atau hangat hatinya?' + MC,
        o: ['Anak-anak tetangga bersorak gembira menerima mangga.', 'Pak Darto membantu Kakek memperbaiki pagar.', 'Tokoh "aku" cemberut karena tidak mengerti alasan Kakek.', 'Pohon mangga ditanam sebelum tokoh "aku" lahir.'], k: [0, 1],
        p: '• Anak-anak bersorak gembira → membuat pembaca ikut <b>senang</b> ✔<br>• Pak Darto membalas kebaikan dengan menolong → membuat hati <b>hangat</b> ✔<br>• Tokoh cemberut menimbulkan rasa kurang senang ✘<br>• Informasi kapan pohon ditanam tidak menimbulkan perasaan khusus ✘' }
    ] },

  /* ======================= T26 ======================= */
  { id: 'T26', judul: 'Orangutan', jenis: 'Teks Informasi', ket: 'Teks informasi tentang satwa Indonesia',
    teks: '<p>Orangutan adalah kera besar yang hidup di hutan Kalimantan dan Sumatra. Namanya berasal dari bahasa Melayu, yaitu "orang hutan". Bulunya berwarna cokelat kemerahan. Lengannya panjang dan kuat.</p>' +
      '<p>Orangutan menghabiskan sebagian besar waktunya di atas pohon. Ia berpindah dari dahan ke dahan dengan lengannya. Setiap sore, orangutan membuat sarang baru dari ranting dan daun. Sarang itu dipakai untuk tidur.</p>' +
      '<p>Makanan utama orangutan adalah buah-buahan, misalnya durian dan buah ara. Orangutan juga makan daun, kulit kayu, dan serangga. Biji buah yang dimakan orangutan tersebar bersama kotorannya. Biji itu tumbuh menjadi pohon baru. Karena itu, orangutan disebut sebagai penanam hutan.</p>' +
      '<p>Anak orangutan tinggal bersama induknya sampai berumur sekitar tujuh tahun. Induk mengajari anaknya mencari makan dan membuat sarang.</p>' +
      '<p>Sayangnya, jumlah orangutan terus berkurang. Hutan tempat tinggalnya banyak ditebang dan dibakar. Orangutan juga sering diburu. Kini, orangutan termasuk satwa yang dilindungi. Ada pusat rehabilitasi yang merawat orangutan yatim. Setelah sehat, orangutan itu dilepas kembali ke hutan.</p>',
    soal: [
      { tp: 'b2', komp: PT, sub: S_OBJEK, t: 'pg',
        q: 'Ciri-ciri hewan yang dijelaskan dalam teks adalah ....',
        o: ['bersisik, hidup di air, bernapas dengan insang', 'berbulu cokelat kemerahan, berlengan panjang, tinggal di atas pohon', 'berbulu hitam putih, makan bambu', 'berkulit tebal, bercula satu'], k: 1,
        p: 'Teks menyebut orangutan memiliki <b>bulu cokelat kemerahan</b>, <b>lengan panjang dan kuat</b>, dan menghabiskan waktu <b>di atas pohon</b>.' },
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'kat', lab: BS,
        q: 'Tentukan <b>Benar</b> atau <b>Salah</b> pernyataan berikut berdasarkan teks!',
        o: ['Orangutan membuat sarang baru setiap sore.', 'Makanan utama orangutan adalah ikan.', 'Anak orangutan tinggal bersama induknya sampai sekitar tujuh tahun.'], k: [0, 1, 0],
        p: '1) Paragraf kedua → Benar.<br>2) Makanan utama orangutan adalah <b>buah-buahan</b> → <b>Salah</b>.<br>3) Paragraf keempat → Benar.' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'pg',
        q: 'Mengapa orangutan disebut sebagai penanam hutan?',
        o: ['Karena orangutan suka menanam bibit pohon dengan tangannya.', 'Karena orangutan tinggal di atas pohon.', 'Karena biji buah yang dimakannya tersebar dan tumbuh menjadi pohon baru.', 'Karena orangutan membuat sarang dari ranting.'], k: 2,
        p: 'Paragraf ketiga: biji buah yang dimakan orangutan <b>tersebar bersama kotorannya</b> dan <b>tumbuh menjadi pohon baru</b>. Karena itu, orangutan disebut penanam hutan.' },
      { tp: 'b3', komp: PT, sub: S_BAGAN, t: 'pg',
        q: 'Bagan yang sesuai dengan isi paragraf terakhir adalah ....',
        o: [bagan('Makanan orangutan', ['Buah-buahan', 'Daun', 'Serangga']),
            bagan('Penyebab orangutan berkurang', ['Kekurangan air minum', 'Diburu']),
            bagan('Kegiatan orangutan', ['Membuat sarang', 'Berpindah dari dahan ke dahan']),
            bagan('Penyebab orangutan berkurang', ['Hutan ditebang dan dibakar', 'Diburu'])], k: 3,
        p: 'Paragraf terakhir menyebut penyebab jumlah orangutan berkurang: <b>hutan ditebang dan dibakar</b> serta <b>diburu</b>.<br>Pilihan B memuat "kekurangan air minum" yang tidak ada dalam teks.' },
      { tp: 'b8', komp: EA, sub: S_RELEVAN, t: 'mcma',
        q: 'Tindakan apa saja yang dapat membantu melindungi orangutan?' + MC,
        o: ['Tidak membeli atau memelihara satwa yang dilindungi', 'Ikut menanam pohon', 'Membakar hutan untuk membuka lahan', 'Menangkap anak orangutan untuk dijadikan hewan peliharaan'], k: [0, 1],
        p: 'Orangutan berkurang karena hutan rusak dan perburuan.<br>• Tidak membeli/memelihara satwa dilindungi mengurangi perburuan ✔<br>• Menanam pohon membantu hutan ✔<br>• Membakar hutan dan menangkap orangutan justru merugikan ✘' }
    ] }
  );
})();
