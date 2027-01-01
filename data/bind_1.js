/* BANK SOAL BAHASA INDONESIA — soal grup (1 teks, 5 soal)
   komp: Pemahaman Tekstual / Pemahaman Inferensial / Evaluasi dan Apresiasi (Perkaban BSKAP 047/H/AN/2025) */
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
      S_EMOSI = 'Menyimpulkan respons emosional terhadap unsur teks fiksi';
  var SS = ['Sesuai', 'Tidak Sesuai'];

  BANK_BIND.push(

  /* ======================= T01 ======================= */
  { id: 'T01', judul: 'Layang-Layang untuk Adik', jenis: 'Teks Fiksi', ket: 'Cerita pengalaman (sudut pandang orang pertama)',
    teks: '<p>Aku punya adik bernama Rara. Usianya baru lima tahun. Suatu sore, Rara menangis di teras rumah. Layang-layangnya robek tersangkut pohon jambu. Aku tidak tega melihatnya.</p>' +
      '<p>Aku segera mengambil kertas minyak di lemari. Ayah memberiku lem dan gulungan benang. Kami bekerja bersama di ruang tengah. Aku memotong kertas dengan hati-hati. Ayah mengikat bilah bambu menjadi rangka. Rara duduk diam di sampingku. Matanya berbinar-binar melihat kami bekerja.</p>' +
      '<p>Layang-layang baru itu berwarna merah. Ekornya panjang dari pita bekas kado. Rara memeluk layang-layang itu erat-erat.</p>' +
      '<p>Keesokan paginya, kami pergi ke lapangan. Angin bertiup cukup kencang. Aku berlari sambil menarik benang. Layang-layang merah itu naik tinggi sekali. Rara melompat dan bertepuk tangan.</p>' +
      '<p>"Kakak hebat!" serunya.</p>' +
      '<p>Aku tersenyum bangga. Ternyata, membantu orang lain membuat hatiku terasa hangat. Sejak hari itu, aku dan Rara sering bermain layang-layang bersama setiap sore.</p>',
    soal: [
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'pg',
        q: 'Siapa yang mengikat bilah bambu menjadi rangka layang-layang?',
        o: ['Aku', 'Ayah', 'Rara', 'Ibu'], k: 1,
        p: 'Jawabannya tertulis jelas (tersurat) di paragraf kedua: <i>"Ayah mengikat bilah bambu menjadi rangka."</i> Jadi jawabannya <b>Ayah</b>.<br><b>Tips:</b> cari kata kunci "rangka" di dalam teks.' },
      { tp: 'b6', komp: PI, sub: S_UNGKAP, t: 'pg',
        q: '"Matanya <b>berbinar-binar</b> melihat kami bekerja."<br>Ungkapan tersebut menunjukkan bahwa Rara merasa ....',
        o: ['takut', 'mengantuk', 'senang dan penuh harapan', 'kecewa'], k: 2,
        p: 'Mata yang <b>berbinar-binar</b> adalah mata yang bersinar karena senang atau berharap sesuatu. Rara berharap layang-layang barunya segera jadi. Jadi Rara merasa <b>senang dan penuh harapan</b>.' },
      { tp: 'b5', komp: PI, sub: S_UBAH, t: 'kat', lab: SS,
        q: 'Tentukan <b>Sesuai</b> atau <b>Tidak Sesuai</b> setiap pernyataan berikut dengan isi cerita!',
        o: ['Perasaan Rara berubah dari sedih menjadi gembira.', 'Layang-layang lama Rara rusak karena terkena hujan.', 'Latar tempat cerita berpindah dari rumah ke lapangan.'],
        k: [0, 1, 0],
        p: '1) Awalnya Rara menangis (sedih), akhirnya melompat dan bertepuk tangan (gembira) → <b>Sesuai</b>.<br>' +
           '2) Layang-layang Rara robek karena <b>tersangkut pohon jambu</b>, bukan terkena hujan → <b>Tidak Sesuai</b>.<br>' +
           '3) Awal cerita di teras dan ruang tengah rumah, lalu keesokan harinya di lapangan → <b>Sesuai</b>.' },
      { tp: 'b8', komp: EA, sub: S_RELEVAN, t: 'kat', lab: SS,
        q: 'Manakah peristiwa sehari-hari yang <b>sesuai</b> dengan sikap tokoh Aku dalam cerita? Tentukan <b>Sesuai</b> atau <b>Tidak Sesuai</b>!',
        o: ['Dito membantu adiknya memperbaiki mainan yang rusak.', 'Sinta menertawakan temannya yang mainannya rusak.', 'Bima mengajari temannya yang belum bisa mengerjakan PR.'],
        k: [0, 1, 0],
        p: 'Sikap tokoh Aku adalah <b>peduli dan suka menolong</b>.<br>1) Dito menolong adiknya → Sesuai.<br>2) Sinta menertawakan, tidak menolong → <b>Tidak Sesuai</b>.<br>3) Bima menolong temannya → Sesuai.' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'pg',
        q: 'Amanat yang dapat diambil dari cerita tersebut adalah ....',
        o: ['Membantu orang lain dapat membuat hati kita bahagia.', 'Layang-layang sebaiknya berwarna merah.', 'Bermain layang-layang harus di lapangan yang luas.', 'Anak kecil tidak boleh bermain layang-layang.'], k: 0,
        p: '<b>Amanat</b> adalah pesan baik dari cerita. Petunjuknya ada di akhir cerita: <i>"Ternyata, membantu orang lain membuat hatiku terasa hangat."</i><br>Jadi amanatnya: <b>membantu orang lain dapat membuat hati kita bahagia</b>.' }
    ] },

  /* ======================= T02 ======================= */
  { id: 'T02', judul: 'Hutan Mangrove, Penjaga Pantai', jenis: 'Teks Informasi', ket: 'Teks informasi lingkungan',
    teks: '<p>Hutan mangrove disebut juga hutan bakau. Hutan ini tumbuh di pantai yang berlumpur. Air laut sering menggenangi tempat itu. Indonesia memiliki hutan mangrove yang sangat luas.</p>' +
      '<p>Pohon mangrove memiliki akar yang unik. Akarnya mencuat dari dalam lumpur. Bentuknya seperti kaki-kaki yang menopang batang. Akar itu membantu pohon bernapas. Akar itu juga membuat pohon tetap kokoh saat ombak datang.</p>' +
      '<p>Hutan mangrove sangat bermanfaat bagi lingkungan. Akar-akarnya menahan ombak besar. Dengan begitu, pantai tidak mudah terkikis air laut. Peristiwa terkikisnya pantai oleh air laut disebut abrasi. Hutan mangrove juga menjadi rumah bagi banyak hewan. Ikan kecil, kepiting, dan udang berlindung di sela-sela akarnya. Burung-burung pun bersarang di dahannya.</p>' +
      '<p>Sayangnya, banyak hutan mangrove yang rusak. Ada yang ditebang untuk dijadikan tambak. Ada pula yang tercemar sampah plastik. Oleh karena itu, kita perlu menjaga hutan mangrove. Kita bisa ikut menanam bibit mangrove dan tidak membuang sampah ke laut.</p>',
    soal: [
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'mcma',
        q: 'Hewan apa saja yang <b>berlindung di sela-sela akar</b> mangrove menurut teks?<br><i>Jawaban benar lebih dari satu.</i>',
        o: ['Ikan', 'Kepiting', 'Burung', 'Udang'], k: [0, 1, 3],
        p: 'Paragraf ketiga menyebutkan: <i>"Ikan kecil, kepiting, dan udang berlindung di sela-sela akarnya."</i><br>Burung memang disebut, tetapi burung <b>bersarang di dahan</b>, bukan berlindung di sela-sela akar. Jadi jawabannya <b>ikan, kepiting, dan udang</b>.' },
      { tp: 'b2', komp: PT, sub: S_KOSA, t: 'pg',
        q: 'Kata <b>abrasi</b> dalam teks tersebut berarti ....',
        o: ['terkikisnya pantai oleh air laut', 'tumbuhnya pohon di tepi pantai', 'rusaknya hutan karena ditebang', 'tercemarnya laut oleh sampah'], k: 0,
        p: 'Arti kata ini dijelaskan langsung di teks: <i>"Peristiwa terkikisnya pantai oleh air laut disebut abrasi."</i> Kata <b>abrasi</b> termasuk kosakata khusus bidang ilmu bumi/lingkungan.' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'pg',
        q: 'Gagasan utama paragraf ketiga teks tersebut adalah ....',
        o: ['Bentuk akar pohon mangrove yang unik.', 'Penyebab rusaknya hutan mangrove.', 'Manfaat hutan mangrove bagi lingkungan.', 'Jenis burung yang bersarang di hutan mangrove.'], k: 2,
        p: 'Kalimat utama paragraf ketiga ada di awal: <i>"Hutan mangrove sangat bermanfaat bagi lingkungan."</i> Kalimat-kalimat lain menjelaskan manfaatnya (menahan ombak, mencegah abrasi, rumah bagi hewan). Jadi gagasan utamanya <b>manfaat hutan mangrove bagi lingkungan</b>.' },
      { tp: 'b3', komp: PT, sub: S_BAGAN, t: 'pg',
        q: 'Bagan yang sesuai dengan isi <b>paragraf keempat</b> adalah ....',
        o: [bagan('Penyebab kerusakan hutan mangrove', ['Ombak besar', 'Abrasi pantai']),
            bagan('Cara menjaga hutan mangrove', ['Ditebang untuk tambak', 'Tercemar sampah plastik']),
            bagan('Penyebab kerusakan hutan mangrove', ['Ditebang untuk tambak', 'Tercemar sampah plastik']),
            bagan('Penyebab kerusakan hutan mangrove', ['Ditebang untuk tambak', 'Burung bersarang di dahan'])], k: 2,
        p: 'Paragraf keempat menyebut dua penyebab kerusakan: <b>ditebang untuk dijadikan tambak</b> dan <b>tercemar sampah plastik</b>.<br>' +
           'Pilihan B salah judul (isinya penyebab, bukan cara menjaga). Pilihan A dan D memuat informasi yang bukan penyebab kerusakan.' },
      { tp: 'b7', komp: EA, sub: S_SESUAI, t: 'kat', lab: SS,
        q: 'Tentukan <b>Sesuai</b> atau <b>Tidak Sesuai</b> setiap pernyataan berikut dengan isi teks!',
        o: ['Akar mangrove membantu pohon bernapas.', 'Hutan mangrove tumbuh di pantai berpasir putih.', 'Menanam bibit mangrove adalah salah satu cara menjaga hutan mangrove.'],
        k: [0, 1, 0],
        p: '1) Paragraf kedua: "Akar itu membantu pohon bernapas." → Sesuai.<br>2) Teks menyebut mangrove tumbuh di pantai yang <b>berlumpur</b> → <b>Tidak Sesuai</b>.<br>3) Paragraf keempat menyarankan menanam bibit mangrove → Sesuai.' }
    ] },

  /* ======================= T03 ======================= */
  { id: 'T03', judul: 'Berkunjung ke Rumah Ki Hajar Dewantara', jenis: 'Teks Fiksi', ket: 'Cerita faktual (sejarah/biografi), sudut pandang orang pertama',
    teks: '<p>Hari Sabtu lalu, kelasku berkunjung ke Yogyakarta. Kami mendatangi Museum Dewantara Kirti Griya. Museum itu dulunya rumah Ki Hajar Dewantara.</p>' +
      '<p>Bu Wulan, guruku, bercerita di depan sebuah foto. Nama asli Ki Hajar Dewantara adalah Raden Mas Soewardi Soerjaningrat. Beliau lahir pada tanggal 2 Mei 1889. Pada masa penjajahan, tidak semua anak boleh bersekolah. Hanya anak-anak tertentu yang mendapat kesempatan. Ki Hajar Dewantara sedih melihatnya. Pada tahun 1922, beliau mendirikan sekolah bernama Taman Siswa. Di sekolah itu, anak-anak rakyat biasa boleh belajar.</p>' +
      '<p>Aku terpaku melihat tulisan di dinding museum. Bunyinya "Tut Wuri Handayani". Artinya, dari belakang seorang guru memberi dorongan. Semboyan itu kini ada di logo pendidikan kita.</p>' +
      '<p>"Karena jasanya, hari lahir beliau diperingati sebagai Hari Pendidikan Nasional," kata Bu Wulan.</p>' +
      '<p>Aku pulang dengan hati bangga. Aku berjanji akan belajar dengan sungguh-sungguh. Aku ingin menghargai perjuangan beliau.</p>',
    soal: [
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'pg',
        q: 'Kapan Ki Hajar Dewantara mendirikan sekolah Taman Siswa?',
        o: ['Tahun 1889', 'Tahun 1922', 'Tanggal 2 Mei', 'Hari Sabtu lalu'], k: 1,
        p: 'Teks menyebutkan: <i>"Pada tahun 1922, beliau mendirikan sekolah bernama Taman Siswa."</i><br>Hati-hati: tahun 1889 dan tanggal 2 Mei adalah waktu <b>kelahiran</b> beliau, bukan waktu berdirinya Taman Siswa.' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'pg',
        q: 'Sifat Ki Hajar Dewantara yang tergambar dalam teks adalah ....',
        o: ['mudah menyerah', 'ingin menjadi terkenal', 'hanya memikirkan dirinya sendiri', 'peduli pada pendidikan anak-anak rakyat'], k: 3,
        p: 'Beliau <b>sedih</b> karena tidak semua anak boleh sekolah, lalu <b>mendirikan Taman Siswa</b> agar anak rakyat biasa bisa belajar. Tindakan ini menunjukkan beliau <b>peduli pada pendidikan anak-anak rakyat</b>.' },
      { tp: 'b6', komp: PI, sub: S_UNGKAP, t: 'pg',
        q: '"Aku <b>terpaku</b> melihat tulisan di dinding museum."<br>Makna kata <i>terpaku</i> dalam kalimat tersebut adalah ....',
        o: ['tertusuk paku di dinding', 'berdiri diam karena sangat tertarik', 'berjalan cepat meninggalkan tempat', 'merasa takut dan ingin pulang'], k: 1,
        p: 'Dalam kalimat ini, <b>terpaku</b> bukan arti sebenarnya (terkena paku). Maknanya <b>diam tidak bergerak karena sangat tertarik atau kagum</b>, seolah-olah dipaku di tempat.' },
      { tp: 'b7', komp: EA, sub: S_SESUAI, t: 'kat',
        q: 'Tentukan <b>Benar</b> atau <b>Salah</b> setiap pernyataan berikut berdasarkan teks!',
        o: ['Nama asli Ki Hajar Dewantara adalah Raden Mas Soewardi Soerjaningrat.', 'Hari Pendidikan Nasional diperingati setiap tanggal 2 Mei.', 'Pada masa penjajahan, semua anak boleh bersekolah.'],
        k: [0, 0, 1],
        p: '1) Tertulis di paragraf kedua → <b>Benar</b>.<br>2) Hari lahir beliau 2 Mei, dan hari lahirnya diperingati sebagai Hari Pendidikan Nasional. Jika dua informasi ini dihubungkan, Hardiknas = 2 Mei → <b>Benar</b>.<br>3) Teks menyebut <b>tidak semua</b> anak boleh bersekolah → <b>Salah</b>.' },
      { tp: 'b8', komp: EA, sub: S_EMOSI, t: 'pg',
        q: 'Perasaan tokoh Aku setelah mendengar kisah Ki Hajar Dewantara adalah ....',
        o: ['kecewa dan sedih', 'takut dan cemas', 'bangga dan bersemangat belajar', 'bosan dan ingin pulang'], k: 2,
        p: 'Di akhir cerita: <i>"Aku pulang dengan hati bangga. Aku berjanji akan belajar dengan sungguh-sungguh."</i> Jadi tokoh Aku merasa <b>bangga dan bersemangat belajar</b>.' }
    ] },

  /* ======================= T04 ======================= */
  { id: 'T04', judul: 'Sawah di Desaku', jenis: 'Teks Fiksi', ket: 'Puisi',
    teks: '<div class="puisi"><b>Sawah di Desaku</b><br><br>' +
      'Pagi datang perlahan<br>Embun berkilau di ujung padi<br>Hamparan hijau menyapa mata<br>Bagai permadani yang luas<br><br>' +
      'Pak Tani turun ke sawah<br>Kakinya berlumpur, hatinya riang<br>Peluh menetes tak ia hiraukan<br>Demi padi yang menguning nanti<br><br>' +
      'Burung pipit bernyanyi riang<br>Angin berbisik di sela daun<br>Oh, sawah di desaku<br>Engkau memberi kami nasi setiap hari<br><br>' +
      'Terima kasih, Pak Tani<br>Kerjamu tak kenal lelah<br>Akan kuhabiskan nasiku<br>Tak sebutir pun kubuang sia-sia</div>',
    soal: [
      { tp: 'b2', komp: PT, sub: S_OBJEK, t: 'pg',
        q: '"Hamparan hijau menyapa mata / Bagai permadani yang luas"<br>Objek yang digambarkan dalam larik tersebut adalah ....',
        o: ['karpet di rumah Pak Tani', 'sawah yang hijau dan luas', 'hutan yang lebat', 'lapangan sepak bola'], k: 1,
        p: 'Puisi ini bercerita tentang sawah. <b>Hamparan hijau</b> adalah tanaman padi yang masih hijau. Penyair membandingkannya dengan <b>permadani</b> (karpet besar) karena sama-sama luas dan rata. Jadi objeknya <b>sawah yang hijau dan luas</b>.' },
      { tp: 'b6', komp: PI, sub: S_UNGKAP, t: 'pg',
        q: 'Makna larik "<b>Angin berbisik di sela daun</b>" adalah ....',
        o: ['angin bertiup sangat kencang', 'ada orang berbisik di sawah', 'daun padi berguguran', 'angin bertiup pelan sehingga daun bergerak dan berbunyi lembut'], k: 3,
        p: 'Angin tidak benar-benar bisa berbisik. Penyair menggambarkan angin seperti manusia (majas <b>personifikasi</b>). <i>Berbisik</i> artinya bersuara pelan, jadi maknanya <b>angin bertiup pelan sehingga daun bergerak dan berbunyi lembut</b>.' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'pg',
        q: 'Watak Pak Tani yang tergambar dalam puisi tersebut adalah ....',
        o: ['rajin dan pekerja keras', 'pemalas dan mudah mengeluh', 'sombong dan kikir', 'penakut dan pemalu'], k: 0,
        p: 'Buktinya: "Peluh menetes tak ia hiraukan" dan "Kerjamu tak kenal lelah". Pak Tani tetap bekerja walaupun berkeringat. Jadi wataknya <b>rajin dan pekerja keras</b>.' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'mcma',
        q: 'Pesan (amanat) apa saja yang terdapat dalam puisi tersebut?<br><i>Jawaban benar lebih dari satu.</i>',
        o: ['Menghargai kerja keras petani.', 'Tidak membuang-buang makanan.', 'Bermain di sawah setiap pagi.', 'Bersyukur atas nasi yang kita makan.'], k: [0, 1, 3],
        p: '• Bait terakhir berterima kasih kepada Pak Tani → <b>menghargai kerja keras petani</b> ✔<br>• "Tak sebutir pun kubuang sia-sia" → <b>tidak membuang makanan</b> ✔<br>• "Engkau memberi kami nasi setiap hari" → <b>bersyukur atas nasi</b> ✔<br>• Bermain di sawah tidak disebut dalam puisi ✘' },
      { tp: 'b8', komp: EA, sub: S_EMOSI, t: 'pg',
        q: 'Perasaan penyair terhadap Pak Tani yang tergambar pada bait terakhir adalah ....',
        o: ['marah', 'kasihan dan sedih', 'berterima kasih dan menghargai', 'iri dan cemburu'], k: 2,
        p: 'Bait terakhir dimulai dengan "<b>Terima kasih</b>, Pak Tani" dan memuji "Kerjamu tak kenal lelah". Penyair juga berjanji menghabiskan nasinya. Jadi perasaannya <b>berterima kasih dan menghargai</b>.' }
    ] },

  /* ======================= T05 ======================= */
  { id: 'T05', judul: 'Membuat Kompos dari Sampah Dapur', jenis: 'Teks Informasi', ket: 'Teks informasi (berisi langkah-langkah)',
    teks: '<p>Setiap hari, rumah kita menghasilkan sampah. Sebagian besar berasal dari dapur. Contohnya kulit buah, sisa sayur, dan ampas teh. Sampah ini termasuk sampah organik. Sampah organik dapat diolah menjadi kompos.</p>' +
      '<p>Kompos adalah pupuk alami. Kompos membuat tanah menjadi gembur dan subur. Tanaman pun tumbuh lebih sehat.</p>' +
      '<p>Cara membuatnya cukup mudah. Pertama, siapkan ember bekas yang diberi lubang kecil di bagian bawah. Kedua, potong-potong sampah dapur menjadi kecil. Ketiga, masukkan sampah ke dalam ember. Tutup sampah dengan selapis tanah atau daun kering. Keempat, siram sedikit air agar lembap, tetapi jangan terlalu basah. Terakhir, aduk campuran itu seminggu sekali.</p>' +
      '<p>Setelah sekitar satu bulan, sampah akan berubah warna menjadi cokelat kehitaman. Baunya seperti tanah. Itu tandanya kompos sudah jadi.</p>' +
      '<p>Membuat kompos sangat bermanfaat. Sampah di rumah menjadi berkurang. Kita juga mendapat pupuk gratis untuk tanaman. Ayo, mulai membuat kompos dari rumah!</p>',
    soal: [
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'mcma',
        q: 'Manakah contoh sampah dapur yang disebutkan dalam teks?<br><i>Jawaban benar lebih dari satu.</i>',
        o: ['Kulit buah', 'Botol plastik', 'Sisa sayur', 'Ampas teh', 'Kaleng bekas'], k: [0, 2, 3],
        p: 'Paragraf pertama: <i>"Contohnya kulit buah, sisa sayur, dan ampas teh."</i> Botol plastik dan kaleng bekas tidak disebutkan, dan keduanya bukan sampah organik.' },
      { tp: 'b3', komp: PT, sub: S_BAGAN, t: 'pg',
        q: 'Ikhtisar langkah membuat kompos yang <b>urutannya benar</b> adalah ....',
        o: ['Memotong sampah → menyiapkan ember berlubang → menyiram air → memasukkan sampah dan menutup dengan tanah → mengaduk seminggu sekali',
            'Menyiapkan ember berlubang → memasukkan sampah dan menutup dengan tanah → memotong sampah → mengaduk seminggu sekali → menyiram air',
            'Menyiapkan ember berlubang → menyiram air → memotong sampah → memasukkan sampah dan menutup dengan tanah → mengaduk seminggu sekali',
            'Menyiapkan ember berlubang → memotong sampah → memasukkan sampah dan menutup dengan tanah → menyiram air → mengaduk seminggu sekali'], k: 3,
        p: 'Perhatikan kata penanda urutan di paragraf ketiga: <b>Pertama</b> (siapkan ember), <b>Kedua</b> (potong sampah), <b>Ketiga</b> (masukkan dan tutup dengan tanah), <b>Keempat</b> (siram air), <b>Terakhir</b> (aduk seminggu sekali).' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'pg',
        q: 'Mengapa sampah dapur perlu dipotong-potong kecil sebelum dimasukkan ke ember?',
        o: ['Agar ember terlihat lebih bersih.', 'Agar sampah lebih cepat membusuk menjadi kompos.', 'Agar sampah tidak berbau sama sekali.', 'Agar sampah dapat dijual kembali.'], k: 1,
        p: 'Alasannya tidak tertulis langsung, jadi kita perlu <b>menyimpulkan</b>. Potongan kecil lebih mudah dan cepat diurai. Jadi tujuannya <b>agar sampah lebih cepat membusuk menjadi kompos</b>.' },
      { tp: 'b5', komp: PI, sub: S_UBAH, t: 'pg',
        q: 'Perubahan apa yang terjadi pada sampah setelah sekitar satu bulan?',
        o: ['Warnanya menjadi cokelat kehitaman dan baunya seperti tanah.', 'Warnanya menjadi hijau dan baunya harum seperti bunga.', 'Sampah mengering dan berubah menjadi debu.', 'Sampah menjadi keras seperti batu.'], k: 0,
        p: 'Paragraf keempat: <i>"Setelah sekitar satu bulan, sampah akan berubah warna menjadi cokelat kehitaman. Baunya seperti tanah."</i>' },
      { tp: 'b7', komp: EA, sub: S_SESUAI, t: 'kat', lab: SS,
        q: 'Tentukan <b>Sesuai</b> atau <b>Tidak Sesuai</b> setiap pernyataan berikut dengan isi teks!',
        o: ['Kompos membuat tanah menjadi gembur dan subur.', 'Campuran kompos harus disiram sampai sangat basah.', 'Membuat kompos dapat mengurangi sampah di rumah.'],
        k: [0, 1, 0],
        p: '1) Paragraf kedua → Sesuai.<br>2) Teks justru berpesan "<b>jangan terlalu basah</b>" → <b>Tidak Sesuai</b>.<br>3) Paragraf terakhir: "Sampah di rumah menjadi berkurang." → Sesuai.' }
    ] }
  );
})();
