/* BANK SOAL BAHASA INDONESIA — bagian 3 */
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

  /* ======================= T11 ======================= */
  { id: 'T11', judul: 'Kebun Sayur di Atap Rumah', jenis: 'Teks Fiksi', ket: 'Cerita keseharian (sudut pandang orang pertama)',
    teks: '<p>Namaku Dina. Rumahku di tengah kota yang padat. Halaman rumahku sangat sempit. Dulu aku ingin sekali punya kebun. Namun, tidak ada tanah kosong di rumahku.</p>' +
      '<p>Suatu sore, Ayah mengajakku naik ke atap rumah. Atap itu datar dan luas. "Bagaimana kalau kita berkebun di sini?" tanya Ayah. Aku langsung melompat kegirangan.</p>' +
      '<p>Kami mengumpulkan botol bekas dan ember bocor. Botol itu kami potong menjadi pot. Kami mengisinya dengan tanah dan pupuk. Lalu, kami menanam bibit cabai, tomat, dan sawi.</p>' +
      '<p>Setiap pagi, aku menyiram tanaman sebelum berangkat sekolah. Awalnya, beberapa bibit layu. Aku hampir putus asa. Ayah menyemangatiku. Ternyata tanamanku kurang terkena sinar matahari. Kami pun memindahkan pot ke bagian atap yang terang.</p>' +
      '<p>Dua bulan kemudian, atap rumahku berubah hijau. Cabai merah bergelantungan. Tomat mulai matang. Ibu memetik sawi untuk dimasak. "Sayur hasil kebun sendiri memang paling segar," kata Ibu sambil tersenyum.</p>' +
      '<p>Kini aku tahu, kebun tidak selalu memerlukan halaman luas. Yang penting, kita mau berusaha dan merawatnya dengan sabar.</p>',
    soal: [
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'mcma',
        q: 'Barang bekas apa saja yang dipakai Dina dan Ayah untuk membuat pot?' + MC,
        o: ['Botol bekas', 'Kaleng susu', 'Ember bocor', 'Ban bekas'], k: [0, 2],
        p: 'Paragraf ketiga: <i>"Kami mengumpulkan <b>botol bekas</b> dan <b>ember bocor</b>."</i> Kaleng susu dan ban bekas tidak disebutkan.' },
      { tp: 'b5', komp: PI, sub: S_UBAH, t: 'pg',
        q: 'Perubahan atap rumah Dina setelah dua bulan adalah ....',
        o: ['dari terang menjadi gelap', 'dari kosong menjadi hijau penuh tanaman', 'dari luas menjadi sempit', 'dari hijau menjadi gersang'], k: 1,
        p: 'Awalnya atap hanya datar dan luas (kosong). Paragraf kelima: <i>"Dua bulan kemudian, atap rumahku <b>berubah hijau</b>."</i>' },
      { tp: 'b6', komp: PI, sub: S_UNGKAP, t: 'pg',
        q: '"Aku hampir <b>putus asa</b>."<br>Makna kata yang dicetak tebal adalah ....',
        o: ['sangat gembira', 'merasa lapar', 'hilang harapan', 'tidak sabar'], k: 2,
        p: '<b>Putus asa</b> artinya <b>hilang harapan</b>. Dina merasa sedih karena bibitnya layu dan hampir berhenti berusaha.' },
      { tp: 'b7', komp: EA, sub: S_SESUAI, t: 'kat', lab: SS, q: KS,
        o: ['Bibit layu karena kurang sinar matahari.', 'Dina menyiram tanaman setiap sore sepulang sekolah.', 'Ibu memasak sawi hasil kebun di atap.'], k: [0, 1, 0],
        p: '1) <i>"Ternyata tanamanku kurang terkena sinar matahari."</i> → Sesuai.<br>2) Dina menyiram <b>setiap pagi sebelum berangkat sekolah</b> → <b>Tidak Sesuai</b>.<br>3) <i>"Ibu memetik sawi untuk dimasak."</i> → Sesuai.' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'pg',
        q: 'Amanat yang paling tepat dari cerita tersebut adalah ....',
        o: ['Keterbatasan bukan halangan jika kita kreatif dan tekun.', 'Berkebun hanya bisa dilakukan di desa.', 'Barang bekas sebaiknya langsung dibuang.', 'Kita tidak perlu membantu orang tua.'], k: 0,
        p: 'Dina tidak punya halaman, tetapi bisa berkebun di atap memakai barang bekas. Ia juga tidak menyerah saat bibit layu. Amanatnya: <b>keterbatasan bukan halangan jika kita kreatif dan tekun</b>. Kalimat terakhir cerita juga menegaskannya.' }
    ] },

  /* ======================= T12 ======================= */
  { id: 'T12', judul: 'Candi Borobudur', jenis: 'Teks Informasi', ket: 'Teks informasi tentang warisan budaya nasional',
    teks: '<p>Candi Borobudur terletak di Kabupaten Magelang, Jawa Tengah. Candi ini adalah candi Buddha terbesar di dunia. Borobudur dibangun sekitar abad ke-8 dan ke-9. Pembangunannya terjadi pada masa Dinasti Syailendra.</p>' +
      '<p>Borobudur dibangun dari batu andesit. Batu itu disusun tanpa semen. Batu-batu dikunci satu sama lain seperti mainan balok. Bentuk candi bertingkat seperti piramida. Di bagian paling atas, terdapat sebuah stupa induk yang besar.</p>' +
      '<p>Dinding candi dihiasi ribuan panel relief. Relief adalah gambar pahatan pada batu. Relief itu menceritakan kehidupan masyarakat zaman dahulu. Ada gambar kapal, rumah, dan hewan. Candi ini juga memiliki ratusan arca Buddha.</p>' +
      '<p>Pada tahun 1991, UNESCO menetapkan Borobudur sebagai Warisan Dunia. Setiap tahun, jutaan wisatawan berkunjung ke sana. Banyak wisatawan datang pagi-pagi sekali. Mereka ingin melihat matahari terbit dari puncak candi. Menurutku, Borobudur adalah bangunan paling megah di Indonesia.</p>' +
      '<p>Kita wajib menjaga candi ini. Pengunjung dilarang memanjat stupa dan mencoret dinding. Kita juga tidak boleh membuang sampah sembarangan di area candi.</p>',
    soal: [
      { tp: 'b2', komp: PT, sub: S_KOSA, t: 'pg',
        q: 'Menurut teks, <b>relief</b> adalah ....',
        o: ['patung Buddha di dalam stupa', 'gambar pahatan pada batu', 'batu besar di puncak candi', 'tangga menuju candi'], k: 1,
        p: 'Paragraf ketiga menjelaskan langsung: <i>"<b>Relief adalah gambar pahatan pada batu.</b>"</i> Relief termasuk kosakata khusus bidang seni dan sejarah.' },
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'pg',
        q: 'Bagaimana batu-batu Candi Borobudur disusun?',
        o: ['Direkatkan dengan semen', 'Diikat dengan tali ijuk', 'Ditempel dengan tanah liat', 'Dikunci satu sama lain tanpa semen'], k: 3,
        p: 'Paragraf kedua: <i>"Batu itu disusun <b>tanpa semen</b>. Batu-batu <b>dikunci satu sama lain</b> seperti mainan balok."</i>' },
      { tp: 'b7', w: 'faktaopini', komp: EA, sub: S_FAKTA, t: 'kat', lab: FO,
        q: 'Tentukan apakah kalimat berikut <b>Fakta</b> atau <b>Opini</b>!',
        o: ['Candi Borobudur terletak di Kabupaten Magelang, Jawa Tengah.', 'Menurutku, Borobudur adalah bangunan paling megah di Indonesia.', 'Pada tahun 1991, UNESCO menetapkan Borobudur sebagai Warisan Dunia.'], k: [0, 1, 0],
        p: '<b>Fakta</b> dapat dibuktikan kebenarannya (letak candi, tahun penetapan UNESCO).<br><b>Opini</b> adalah pendapat pribadi. Kalimat kedua diawali "menurutku" dan berisi penilaian "paling megah" → Opini.' },
      { tp: 'b3', komp: PT, sub: S_BAGAN, t: 'pg',
        q: 'Bagan yang sesuai dengan isi paragraf ketiga adalah ....',
        o: [bagan('Isi relief Candi Borobudur', ['Kehidupan masyarakat zaman dahulu', ['Contoh gambar', ['Kapal', 'Rumah', 'Hewan']]]),
            bagan('Bahan Candi Borobudur', ['Batu andesit', 'Semen']),
            bagan('Isi relief Candi Borobudur', ['Kehidupan raja', ['Contoh gambar', ['Pesawat', 'Mobil', 'Hewan']]]),
            bagan('Larangan bagi pengunjung', ['Memanjat stupa', 'Mencoret dinding'])], k: 0,
        p: 'Paragraf ketiga membahas <b>relief</b>: isinya kehidupan masyarakat zaman dahulu, dengan contoh gambar kapal, rumah, dan hewan.<br>Pilihan B dan D bukan isi paragraf ketiga. Pilihan C memuat pesawat dan mobil yang tidak ada di teks.' },
      { tp: 'b8', komp: EA, sub: S_RELEVAN, t: 'mcma',
        q: 'Jika berkunjung ke Candi Borobudur, sikap apa saja yang sesuai dengan isi teks?' + MC,
        o: ['Membuang sampah di tempat sampah', 'Memanjat stupa agar bisa berfoto dari atas', 'Melihat relief tanpa mencoretnya', 'Menulis nama di dinding candi sebagai kenang-kenangan'], k: [0, 2],
        p: 'Paragraf terakhir: pengunjung dilarang memanjat stupa, mencoret dinding, dan membuang sampah sembarangan.<br>Jadi sikap yang tepat adalah <b>membuang sampah di tempatnya</b> dan <b>melihat relief tanpa mencoretnya</b>.' }
    ] },

  /* ======================= T13 ======================= */
  { id: 'T13', judul: 'Berkunjung ke Museum Kartini', jenis: 'Teks Fiksi', ket: 'Cerita faktual sejarah/biografi (sudut pandang orang pertama)',
    teks: '<p>Hari Minggu lalu, aku dan keluargaku pergi ke Jepara. Kami mengunjungi Museum R.A. Kartini. Aku ingin mengenal pahlawan perempuan dari kota ini. Museum itu tidak terlalu besar, tetapi sangat bersih.</p>' +
      '<p>Seorang pemandu menyambut kami dengan ramah. Ia bercerita bahwa Kartini lahir di Jepara pada 21 April 1879. Ayahnya adalah seorang bupati. Pada masa itu, anak perempuan tidak boleh bersekolah tinggi. Kartini hanya bersekolah sampai usia dua belas tahun.</p>' +
      '<p>Meskipun begitu, Kartini tidak berhenti belajar. Ia rajin membaca buku dan surat kabar. Ia juga menulis surat kepada sahabatnya di Belanda. Dalam suratnya, Kartini menulis harapan agar perempuan Indonesia bisa maju.</p>' +
      '<p>"Surat-surat itu kemudian dibukukan dengan judul <i>Habis Gelap Terbitlah Terang</i>," jelas pemandu. Aku menatap foto Kartini dengan kagum. Mataku terasa hangat.</p>' +
      '<p>Kartini juga mendirikan sekolah untuk anak-anak perempuan. Karena jasanya, setiap 21 April kita memperingati Hari Kartini.</p>' +
      '<p>Dalam perjalanan pulang, aku berjanji dalam hati. Aku akan belajar dengan sungguh-sungguh. Aku tidak mau menyia-nyiakan kesempatan bersekolah.</p>',
    soal: [
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'kat', lab: BS,
        q: 'Tentukan <b>Benar</b> atau <b>Salah</b> pernyataan berikut berdasarkan teks!',
        o: ['Kartini lahir di Jepara pada 21 April 1879.', 'Kartini bersekolah sampai perguruan tinggi.', 'Surat-surat Kartini dibukukan dengan judul <i>Habis Gelap Terbitlah Terang</i>.'], k: [0, 1, 0],
        p: '1) Paragraf kedua menyebut tanggal dan tempat lahir Kartini → Benar.<br>2) Kartini <b>hanya bersekolah sampai usia dua belas tahun</b> → <b>Salah</b>.<br>3) Paragraf keempat menyebut judul buku itu → Benar.' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'mcma',
        q: 'Sifat-sifat apa saja yang dimiliki Kartini berdasarkan teks?' + MC,
        o: ['Gemar belajar', 'Mudah menyerah', 'Peduli pada kemajuan perempuan', 'Sombong karena anak bupati'], k: [0, 2],
        p: '• Kartini tetap rajin membaca walau tidak bersekolah → <b>gemar belajar</b> ✔<br>• Ia menulis harapan agar perempuan maju dan mendirikan sekolah → <b>peduli pada kemajuan perempuan</b> ✔<br>• Tidak ada bagian yang menunjukkan Kartini mudah menyerah atau sombong ✘' },
      { tp: 'b6', komp: PI, sub: S_UNGKAP, t: 'pg',
        q: 'Judul buku <i>Habis Gelap Terbitlah Terang</i> paling tepat dimaknai sebagai ....',
        o: ['setelah malam pasti datang pagi', 'setelah masa sulit akan datang masa yang lebih baik', 'lampu harus dinyalakan saat gelap', 'Kartini suka menulis pada malam hari'], k: 1,
        p: 'Ungkapan ini tidak bermakna sebenarnya. <b>Gelap</b> melambangkan masa sulit (perempuan tidak boleh sekolah). <b>Terang</b> melambangkan masa yang lebih baik (perempuan bisa maju).' },
      { tp: 'b8', komp: EA, sub: S_EMOSI, t: 'pg',
        q: '"Aku menatap foto Kartini dengan kagum. Mataku terasa hangat."<br>Perasaan tokoh "aku" pada bagian tersebut adalah ....',
        o: ['marah dan kecewa', 'takut dan cemas', 'bosan dan mengantuk', 'kagum dan terharu'], k: 3,
        p: 'Kata <b>kagum</b> disebut langsung. "Mataku terasa hangat" menunjukkan ia hampir menangis karena <b>terharu</b> mendengar perjuangan Kartini.' },
      { tp: 'b8', komp: EA, sub: S_RELEVAN, t: 'kat', lab: SS,
        q: 'Tentukan apakah sikap berikut <b>Sesuai</b> atau <b>Tidak Sesuai</b> dengan teladan Kartini dalam teks!',
        o: ['Rajin membaca buku di perpustakaan sekolah.', 'Malas belajar karena merasa sudah pintar.', 'Membantu teman yang kesulitan belajar.'], k: [0, 1, 0],
        p: 'Kartini rajin membaca dan ingin orang lain maju (ia mendirikan sekolah).<br>1) Rajin membaca → Sesuai.<br>2) Malas belajar bertentangan dengan semangat Kartini → <b>Tidak Sesuai</b>.<br>3) Membantu teman belajar → Sesuai.' }
    ] },

  /* ======================= T14 ======================= */
  { id: 'T14', judul: 'Angklung', jenis: 'Teks Informasi', ket: 'Teks informasi tentang alat musik tradisional',
    teks: '<p>Angklung adalah alat musik tradisional dari Jawa Barat. Alat musik ini terbuat dari bambu. Satu angklung terdiri atas dua sampai empat tabung bambu. Tabung itu dipasang pada sebuah bingkai bambu.</p>' +
      '<p>Cara memainkan angklung sangat mudah. Bingkai angklung dipegang dengan satu tangan. Tangan yang lain menggoyangkan bagian bawahnya. Tabung bambu akan berbenturan dan menghasilkan bunyi.</p>' +
      '<p>Setiap angklung hanya menghasilkan satu nada. Oleh karena itu, angklung dimainkan bersama-sama. Setiap pemain memegang angklung dengan nada yang berbeda. Pemain harus memperhatikan aba-aba dari pemimpin. Jika semua kompak, terdengarlah lagu yang merdu.</p>' +
      '<p>Dahulu, angklung hanya memiliki nada pentatonis atau lima nada. Pada tahun 1938, Daeng Soetigna menciptakan angklung bernada diatonis. Dengan nada ini, angklung dapat memainkan lagu-lagu modern.</p>' +
      '<p>Pada 16 November 2010, UNESCO mengakui angklung sebagai warisan budaya dunia dari Indonesia. Kini, angklung dimainkan di banyak sekolah. Angklung juga pernah dimainkan oleh ribuan orang di luar negeri. Kita patut bangga memiliki angklung. Mari kita lestarikan alat musik ini.</p>',
    soal: [
      { tp: 'b2', komp: PT, sub: S_OBJEK, t: 'pg',
        q: 'Deskripsi manakah yang sesuai dengan alat musik yang dijelaskan dalam teks?',
        o: ['Alat musik berdawai yang dipetik', 'Alat musik dari kulit yang dipukul', 'Tabung-tabung bambu pada bingkai yang digoyangkan', 'Alat musik logam yang ditiup'], k: 2,
        p: 'Teks menjelaskan angklung terbuat dari <b>tabung bambu</b> yang dipasang pada <b>bingkai</b> dan dimainkan dengan <b>digoyangkan</b>.' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'pg',
        q: 'Ide pokok paragraf ketiga adalah ....',
        o: ['angklung terbuat dari bambu', 'angklung dimainkan bersama karena setiap angklung hanya satu nada', 'Daeng Soetigna menciptakan angklung diatonis', 'angklung diakui UNESCO'], k: 1,
        p: 'Paragraf ketiga diawali kalimat utama: <i>"Setiap angklung hanya menghasilkan satu nada. Oleh karena itu, angklung dimainkan bersama-sama."</i> Kalimat-kalimat berikutnya menjelaskan cara bermain bersama.' },
      { tp: 'b3', komp: PT, sub: S_BAGAN, t: 'pg',
        q: 'Urutan cara memainkan angklung yang benar sesuai teks adalah ....',
        o: ['Menggoyangkan bagian bawah → memegang bingkai → bambu berbenturan → berbunyi', 'Memegang bingkai → menggoyangkan bagian bawah → bambu berbenturan → berbunyi', 'Memukul tabung → memegang bingkai → berbunyi', 'Meniup tabung bambu → bambu bergetar → berbunyi'], k: 1,
        p: 'Paragraf kedua: bingkai <b>dipegang</b> dengan satu tangan → tangan lain <b>menggoyangkan</b> bagian bawah → tabung bambu <b>berbenturan</b> → menghasilkan <b>bunyi</b>.' },
      { tp: 'b7', komp: EA, sub: S_SESUAI, t: 'kat', lab: SS, q: KS,
        o: ['Angklung diakui UNESCO pada 16 November 2010.', 'Daeng Soetigna menciptakan angklung bernada pentatonis.', 'Pemain angklung harus memperhatikan aba-aba pemimpin.'], k: [0, 1, 0],
        p: '1) Disebutkan di paragraf terakhir → Sesuai.<br>2) Daeng Soetigna menciptakan angklung bernada <b>diatonis</b>. Pentatonis adalah nada angklung zaman dahulu → <b>Tidak Sesuai</b>.<br>3) Disebutkan di paragraf ketiga → Sesuai.' },
      { tp: 'b8', komp: EA, sub: S_RELEVAN, t: 'pg',
        q: 'Bermain angklung memerlukan kekompakan. Kegiatan sehari-hari yang juga memerlukan kekompakan seperti itu adalah ....',
        o: ['membaca buku sendirian di kamar', 'tidur siang', 'menyanyi dalam paduan suara di sekolah', 'menggambar di buku pribadi'], k: 2,
        p: 'Dalam angklung, setiap pemain memegang nada berbeda dan harus mengikuti aba-aba. <b>Paduan suara</b> juga begitu: setiap anggota bernyanyi bersama mengikuti dirigen. Kegiatan lain dikerjakan sendirian.' }
    ] },

  /* ======================= T15 ======================= */
  { id: 'T15', judul: 'Pantai di Pagi Hari', jenis: 'Teks Fiksi', ket: 'Puisi',
    teks: '<div class="puisi"><b>Pantai di Pagi Hari</b><br><br>' +
      'Matahari mengintip malu-malu<br>dari balik bukit biru<br>ombak berlari kecil<br>menyapa kakiku yang mungil<br><br>' +
      'Perahu nelayan pulang berjajar<br>membawa ikan segar<br>wajah mereka lelah<br>namun senyum tetap merekah<br><br>' +
      'Pasir putih berkilau<br>camar terbang menghalau<br>angin pagi berbisik pelan<br>"jagalah aku, kawan"<br><br>' +
      'Wahai pantai kampungku<br>engkau selalu di hatiku<br>takkan kubiarkan sampah<br>merusak wajahmu yang indah</div>',
    soal: [
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'pg',
        q: 'Apa yang dibawa perahu nelayan menurut puisi tersebut?',
        o: ['Pasir putih', 'Sampah plastik', 'Ikan segar', 'Burung camar'], k: 2,
        p: 'Bait kedua: <i>"Perahu nelayan pulang berjajar / membawa <b>ikan segar</b>."</i>' },
      { tp: 'b6', komp: PI, sub: S_UNGKAP, t: 'pg',
        q: '"<b>Matahari mengintip malu-malu</b>"<br>Maksud larik tersebut adalah ....',
        o: ['matahari bersinar sangat terik', 'matahari mulai terbit perlahan-lahan', 'matahari tertutup awan hitam', 'matahari terbenam di sore hari'], k: 1,
        p: 'Matahari digambarkan seperti manusia yang <b>mengintip malu-malu</b>, yaitu muncul sedikit demi sedikit. Artinya matahari <b>mulai terbit perlahan</b> pada pagi hari, sesuai judul puisi.' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'mcma',
        q: 'Hal-hal apa saja yang digambarkan dalam puisi tersebut?' + MC,
        o: ['Keindahan pantai pada pagi hari', 'Nelayan yang tetap tersenyum walau lelah', 'Pantai yang sudah rusak karena sampah', 'Badai besar yang menenggelamkan perahu'], k: [0, 1],
        p: '• Bait 1 dan 3 menggambarkan keindahan pantai pagi hari ✔<br>• Bait 2: <i>"wajah mereka lelah / namun senyum tetap merekah"</i> ✔<br>• Pantai <b>belum</b> rusak. Penyair berjanji tidak membiarkan sampah merusaknya ✘<br>• Tidak ada badai dalam puisi ✘' },
      { tp: 'b8', komp: EA, sub: S_EMOSI, t: 'pg',
        q: 'Perasaan penyair terhadap pantai kampungnya adalah ....',
        o: ['sayang dan ingin menjaganya', 'takut dan ingin menjauhinya', 'bosan karena setiap hari melihatnya', 'marah karena pantai kotor'], k: 0,
        p: 'Bait terakhir: <i>"engkau selalu di hatiku / takkan kubiarkan sampah / merusak wajahmu yang indah"</i>. Penyair <b>sayang</b> pada pantai dan <b>ingin menjaganya</b>.' },
      { tp: 'b8', komp: EA, sub: S_RELEVAN, t: 'kat', lab: SS,
        q: 'Tentukan apakah tindakan berikut <b>Sesuai</b> atau <b>Tidak Sesuai</b> dengan pesan puisi!',
        o: ['Membawa pulang sampah bekas makanan saat bermain di pantai.', 'Mengubur bungkus plastik di pasir pantai.', 'Ikut kegiatan bersih-bersih pantai bersama warga.'], k: [0, 1, 0],
        p: 'Pesan puisi: <b>menjaga pantai dari sampah</b>.<br>1) Membawa pulang sampah → Sesuai.<br>2) Mengubur plastik tetap mengotori pantai → <b>Tidak Sesuai</b>.<br>3) Bersih-bersih pantai → Sesuai.' }
    ] },

  /* ======================= T16 ======================= */
  { id: 'T16', judul: 'Mencegah Banjir', jenis: 'Teks Informasi', ket: 'Teks informasi tentang lingkungan',
    teks: '<p>Banjir sering terjadi di Indonesia saat musim hujan. Banjir adalah peristiwa meluapnya air hingga menggenangi daratan. Banjir dapat merusak rumah, jalan, dan sawah. Banjir juga dapat menimbulkan penyakit.</p>' +
      '<p>Banjir memiliki beberapa penyebab. Pertama, banyak orang membuang sampah ke sungai dan selokan. Sampah itu menyumbat aliran air. Kedua, banyak hutan ditebang. Akibatnya, tidak ada akar pohon yang menyerap air hujan. Ketiga, tanah kosong banyak ditutup semen dan aspal. Air hujan pun tidak bisa meresap ke dalam tanah.</p>' +
      '<p>Kita dapat ikut mencegah banjir. Kita harus membuang sampah di tempat sampah. Kita dapat menanam pohon di sekitar rumah. Kita juga dapat membuat lubang biopori. Lubang biopori adalah lubang kecil di tanah yang diisi sampah daun. Lubang ini membantu air hujan meresap ke dalam tanah.</p>' +
      '<p>Selain itu, selokan perlu dibersihkan secara rutin. Kerja bakti bersama warga sangat membantu. Kita juga dapat mengingatkan teman dan tetangga agar tidak membuang sampah ke sungai. Jika semua orang peduli, banjir dapat dikurangi.</p>',
    soal: [
      { tp: 'b3', komp: PT, sub: S_BAGAN, t: 'pg',
        q: 'Bagan yang sesuai dengan isi paragraf kedua adalah ....',
        o: [bagan('Cara mencegah banjir', ['Membuang sampah di tempatnya', 'Menanam pohon', 'Membuat lubang biopori']),
            bagan('Penyebab banjir', ['Sampah menyumbat sungai dan selokan', 'Hutan ditebang', 'Tanah ditutup semen dan aspal']),
            bagan('Penyebab banjir', ['Sampah menyumbat sungai dan selokan', 'Menanam pohon', 'Kerja bakti']),
            bagan('Akibat banjir', ['Merusak rumah', 'Merusak jalan', 'Menimbulkan penyakit'])], k: 1,
        p: 'Paragraf kedua menjelaskan tiga <b>penyebab</b> banjir: sampah menyumbat aliran air, hutan ditebang, dan tanah ditutup semen/aspal.<br>Pilihan A berisi cara mencegah (paragraf ketiga). Pilihan D berisi akibat (paragraf pertama). Pilihan C mencampur penyebab dengan cara mencegah.' },
      { tp: 'b2', komp: PT, sub: S_KOSA, t: 'pg',
        q: '"Air hujan pun tidak bisa <b>meresap</b> ke dalam tanah."<br>Kata <b>meresap</b> bermakna ....',
        o: ['menguap ke udara', 'mengalir ke laut', 'membeku menjadi es', 'masuk sedikit demi sedikit'], k: 3,
        p: '<b>Meresap</b> artinya <b>masuk sedikit demi sedikit</b> ke dalam sesuatu, misalnya air yang masuk ke dalam tanah.' },
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'pg',
        q: 'Menurut teks, lubang biopori diisi dengan ....',
        o: ['batu kerikil', 'sampah daun', 'pasir pantai', 'sampah plastik'], k: 1,
        p: 'Paragraf ketiga: <i>"Lubang biopori adalah lubang kecil di tanah yang diisi <b>sampah daun</b>."</i>' },
      { tp: 'b7', komp: EA, sub: S_SESUAI, t: 'kat', lab: SS,
        q: 'Tentukan apakah pasangan sebab-akibat berikut <b>Sesuai</b> atau <b>Tidak Sesuai</b> dengan teks!',
        o: ['Hutan ditebang → tidak ada akar pohon yang menyerap air hujan.', 'Membuat lubang biopori → sampah menyumbat selokan.', 'Sampah dibuang ke sungai → aliran air tersumbat.'], k: [0, 1, 0],
        p: '1) Disebutkan di paragraf kedua → Sesuai.<br>2) Lubang biopori justru <b>membantu air meresap</b>, bukan menyumbat selokan → <b>Tidak Sesuai</b>.<br>3) Disebutkan di paragraf kedua → Sesuai.' },
      { tp: 'b8', komp: EA, sub: S_RELEVAN, t: 'mcma',
        q: 'Tindakan apa saja yang dapat dilakukan murid SD untuk mencegah banjir sesuai isi teks?' + MC,
        o: ['Ikut kerja bakti membersihkan selokan', 'Membuang bungkus jajan ke selokan', 'Menanam pohon di halaman sekolah', 'Menebang pohon agar halaman lapang'], k: [0, 2],
        p: 'Teks menyebut cara mencegah banjir: membuang sampah di tempatnya, menanam pohon, membuat biopori, dan membersihkan selokan.<br>Membuang sampah ke selokan dan menebang pohon justru menjadi <b>penyebab</b> banjir ✘' }
    ] },

  /* ======================= T17 ======================= */
  { id: 'T17', judul: 'Kura-Kura yang Tersesat', jenis: 'Teks Fiksi', ket: 'Fabel (sudut pandang orang pertama)',
    teks: '<p>Namaku Kuku. Aku seekor kura-kura kecil yang tinggal di Danau Teratai. Aku suka berjalan-jalan. Ibu selalu berpesan agar aku tidak pergi terlalu jauh.</p>' +
      '<p>Suatu pagi, aku melihat kupu-kupu berwarna jingga. Sayapnya sangat indah. Aku mengikutinya masuk ke hutan. Aku lupa pada pesan Ibu. Aku terus berjalan hingga matahari tinggi.</p>' +
      '<p>Tiba-tiba aku tersadar. Kupu-kupu itu sudah hilang. Di sekelilingku hanya ada pohon-pohon besar. Aku tidak tahu jalan pulang. Hatiku berdebar kencang. Aku mulai menangis.</p>' +
      '<p>Seekor burung pelatuk mendengar tangisanku. "Mengapa kamu menangis, Kura-Kura kecil?" tanyanya. Aku menceritakan semuanya. Burung pelatuk terbang tinggi. Ia melihat danau dari atas. "Ikuti aku!" katanya.</p>' +
      '<p>Aku berjalan pelan mengikuti suaranya. Kakiku pendek dan langkahku lambat. Burung pelatuk sabar menungguku. Sore hari, aku sampai di Danau Teratai. Ibu langsung memelukku erat. Ternyata Ibu mencariku sejak siang.</p>' +
      '<p>"Maafkan aku, Bu. Aku tidak akan mengulanginya lagi," kataku. Aku juga berterima kasih kepada burung pelatuk. Sejak hari itu, aku selalu mengingat pesan Ibu.</p>',
    soal: [
      { tp: 'b5', komp: PI, sub: S_UBAH, t: 'pg',
        q: 'Perubahan sikap Kuku dari awal hingga akhir cerita adalah ....',
        o: ['dari penurut menjadi pembangkang', 'dari pemberani menjadi penakut', 'dari lupa pesan Ibu menjadi selalu mengingat pesan Ibu', 'dari pemalu menjadi sombong'], k: 2,
        p: 'Awalnya Kuku <b>lupa pada pesan Ibu</b> dan pergi terlalu jauh. Di akhir cerita: <i>"Sejak hari itu, aku <b>selalu mengingat pesan Ibu</b>."</i>' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'kat', lab: SS,
        q: 'Tentukan apakah pernyataan tentang tokoh berikut <b>Sesuai</b> atau <b>Tidak Sesuai</b> dengan cerita!',
        o: ['Burung pelatuk adalah tokoh yang suka menolong.', 'Ibu Kuku tidak peduli ketika Kuku hilang.', 'Kuku mau mengakui kesalahannya.'], k: [0, 1, 0],
        p: '1) Burung pelatuk menunjukkan jalan pulang → Sesuai.<br>2) Ibu <b>mencari Kuku sejak siang</b> dan memeluknya erat → <b>Tidak Sesuai</b>.<br>3) Kuku berkata "Maafkan aku, Bu" → Sesuai.' },
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'pg',
        q: 'Mengapa Kuku masuk ke hutan?',
        o: ['Ia mengikuti kupu-kupu berwarna jingga.', 'Ia mencari makanan untuk Ibu.', 'Ia diajak burung pelatuk.', 'Ia ingin melihat danau dari atas.'], k: 0,
        p: 'Paragraf kedua: <i>"Aku melihat kupu-kupu berwarna jingga ... Aku <b>mengikutinya masuk ke hutan</b>."</i>' },
      { tp: 'b8', komp: EA, sub: S_EMOSI, t: 'mcma',
        q: 'Perasaan apa saja yang mungkin dirasakan pembaca saat membaca cerita tersebut?' + MC,
        o: ['Cemas ketika Kuku tersesat dan menangis', 'Lega ketika Kuku bertemu Ibu kembali', 'Senang ketika Kuku dimarahi burung pelatuk', 'Kesal karena burung pelatuk tidak mau menolong'], k: [0, 1],
        p: '• Kuku tersesat dan menangis → pembaca ikut <b>cemas</b> ✔<br>• Kuku pulang dan dipeluk Ibu → pembaca merasa <b>lega</b> ✔<br>• Burung pelatuk <b>tidak</b> memarahi Kuku, dan ia <b>mau</b> menolong ✘' },
      { tp: 'b6', komp: PI, sub: S_UNGKAP, t: 'pg',
        q: '"<b>Hatiku berdebar kencang.</b>"<br>Kalimat tersebut menunjukkan bahwa Kuku merasa ....',
        o: ['gembira', 'mengantuk', 'kenyang', 'takut'], k: 3,
        p: '<b>Hati berdebar kencang</b> menggambarkan rasa <b>takut</b> atau cemas. Kuku sedang tersesat dan tidak tahu jalan pulang.' }
    ] },

  /* ======================= T18 ======================= */
  { id: 'T18', judul: 'Tari Kecak', jenis: 'Teks Informasi', ket: 'Teks informasi tentang seni tari daerah',
    teks: '<p>Tari Kecak adalah tarian tradisional dari Bali. Tarian ini ditarikan oleh puluhan penari laki-laki. Para penari duduk melingkar. Mereka memakai kain kotak-kotak hitam putih. Mereka tidak memakai baju. Pertunjukan biasanya berlangsung sekitar satu jam.</p>' +
      '<p>Tari Kecak berbeda dengan tarian lain. Tarian ini tidak diiringi gamelan. Musiknya berasal dari suara para penari. Mereka terus berseru "cak, cak, cak" secara bersamaan. Karena itulah tarian ini disebut Kecak. Sambil berseru, penari mengangkat dan menggoyangkan tangan.</p>' +
      '<p>Tari Kecak menceritakan kisah Ramayana. Di tengah lingkaran, ada penari yang memerankan Rama, Sinta, dan Rahwana. Ada juga penari yang memerankan Hanoman, si kera putih.</p>' +
      '<p>Tari Kecak mulai dikenal sekitar tahun 1930-an. Kini, tarian ini sering dipentaskan di Pura Uluwatu saat matahari terbenam. Langit jingga membuat pertunjukan semakin indah. Banyak wisatawan dari dalam dan luar negeri datang menontonnya. Tari Kecak menjadi salah satu kebanggaan masyarakat Bali. Generasi muda Bali terus mempelajari tarian ini agar tidak punah.</p>',
    soal: [
      { tp: 'b2', komp: PT, sub: S_KOSA, t: 'pg',
        q: '"Tarian ini tidak diiringi <b>gamelan</b>."<br>Kata <b>gamelan</b> termasuk kosakata khusus bidang ....',
        o: ['kesehatan', 'pertanian', 'seni musik', 'olahraga'], k: 2,
        p: '<b>Gamelan</b> adalah seperangkat alat musik tradisional (gong, kendang, saron, dan lainnya). Kata ini termasuk kosakata khusus bidang <b>seni musik</b>.' },
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'mcma',
        q: 'Tokoh apa saja yang diperankan dalam Tari Kecak menurut teks?' + MC,
        o: ['Rama', 'Gatotkaca', 'Hanoman', 'Arjuna'], k: [0, 2],
        p: 'Paragraf ketiga menyebut Rama, Sinta, Rahwana, dan <b>Hanoman</b>. Gatotkaca dan Arjuna tidak disebutkan.' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'pg',
        q: 'Ide pokok paragraf kedua adalah ....',
        o: ['Tari Kecak berasal dari Bali', 'musik Tari Kecak berasal dari suara penari, bukan gamelan', 'Tari Kecak menceritakan kisah Ramayana', 'Tari Kecak dipentaskan di Pura Uluwatu'], k: 1,
        p: 'Paragraf kedua menjelaskan keunikan Tari Kecak: <b>tidak diiringi gamelan</b>, musiknya dari <b>suara penari</b> "cak, cak, cak".' },
      { tp: 'b7', komp: EA, sub: S_SESUAI, t: 'kat', lab: SS,
        q: 'Tentukan apakah judul berikut <b>Sesuai</b> atau <b>Tidak Sesuai</b> dengan isi paragraf yang dimaksud!',
        o: ['Paragraf 1: Penari dan Pakaian Tari Kecak', 'Paragraf 3: Sejarah Pura Uluwatu', 'Paragraf 4: Pementasan Tari Kecak Masa Kini'], k: [0, 1, 0],
        p: '1) Paragraf 1 membahas penari laki-laki yang duduk melingkar dan kain kotak-kotak → Sesuai.<br>2) Paragraf 3 membahas <b>kisah Ramayana</b>, bukan sejarah pura → <b>Tidak Sesuai</b>.<br>3) Paragraf 4 membahas pementasan di Uluwatu dan wisatawan → Sesuai.' },
      { tp: 'b7', w: 'faktaopini', komp: EA, sub: S_FAKTA, t: 'pg',
        q: 'Kalimat berikut yang merupakan <b>opini</b> adalah ....',
        o: ['Tari Kecak adalah tarian tradisional dari Bali.', 'Para penari memakai kain kotak-kotak hitam putih.', 'Langit jingga membuat pertunjukan semakin indah.', 'Tari Kecak mulai dikenal sekitar tahun 1930-an.'], k: 2,
        p: 'Kata <b>"semakin indah"</b> adalah penilaian. Setiap orang bisa berbeda pendapat tentang keindahan. Jadi kalimat C adalah <b>opini</b>. Kalimat lainnya dapat dibuktikan (fakta).' }
    ] }
  );
})();
