/* BANK SOAL BAHASA INDONESIA — bagian 2 */
window.BANK_BIND = window.BANK_BIND || [];
(function () {
  var PT = 'Pemahaman Tekstual', PI = 'Pemahaman Inferensial', EA = 'Evaluasi dan Apresiasi';
  var S_TERSURAT = 'Mengidentifikasi informasi tersurat dalam teks',
      S_KOSA = 'Mengidentifikasi penggunaan kosakata umum dan khusus',
      S_BAGAN = 'Menyusun kembali informasi dalam bentuk ikhtisar/bagan',
      S_SIMPUL = 'Menyimpulkan ide pokok, gagasan pendukung, amanat, tokoh, peristiwa, dan/atau nilai',
      S_UBAH = 'Menyimpulkan perubahan sederhana pada objek, karakter, dan/atau latar',
      S_UNGKAP = 'Menjelaskan makna ungkapan dalam teks',
      S_RELEVAN = 'Menilai relevansi peristiwa dalam teks dengan kehidupan sehari-hari',
      S_SESUAI = 'Menilai kesesuaian antarunsur dan/atau antarinformasi dalam teks',
      S_FAKTA = 'Menilai gagasan, fakta, atau opini dalam teks',
      S_EMOSI = 'Menyimpulkan respons emosional terhadap unsur teks fiksi';
  var SS = ['Sesuai', 'Tidak Sesuai'];

  BANK_BIND.push(

  /* ======================= T06 ======================= */
  { id: 'T06', judul: 'Ciko dan Lumbung Biji', jenis: 'Teks Fiksi', ket: 'Fabel (sudut pandang orang pertama)',
    teks: '<p>Namaku Ciko. Aku seekor tupai kecil di Hutan Rimbun. Musim hujan hampir berakhir. Aku mulai mengumpulkan biji-bijian. Biji itu kusimpan di lubang pohon tua.</p>' +
      '<p>Teman-temanku tertawa melihatku. "Ciko, makanan masih banyak! Ayo bermain saja!" kata Kelinci. Burung Murai juga mengejekku. Aku hanya tersenyum. Aku terus bekerja setiap pagi.</p>' +
      '<p>Beberapa bulan kemudian, musim kemarau tiba. Sungai mengering. Pohon-pohon tidak berbuah lagi. Teman-temanku mulai kelaparan. Mereka datang ke rumahku dengan wajah lesu. Mereka tertunduk malu.</p>' +
      '<p>"Ciko, maafkan kami. Bolehkah kami meminta sedikit makananmu?" tanya Kelinci pelan.</p>' +
      '<p>Aku tidak marah. Aku menyambut mereka dengan tangan terbuka. "Ayo, kita makan bersama," kataku. Teman-temanku bersorak gembira.</p>' +
      '<p>Sejak saat itu, kami sepakat bekerja sama. Setiap musim hujan, kami mengumpulkan makanan bersama-sama. Hutan Rimbun pun menjadi tempat yang lebih rukun.</p>',
    soal: [
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'pg',
        q: 'Di mana Ciko menyimpan biji-bijian yang dikumpulkannya?',
        o: ['Di tepi sungai', 'Di sarang Burung Murai', 'Di lubang pohon tua', 'Di rumah Kelinci'], k: 2,
        p: 'Paragraf pertama: <i>"Biji itu kusimpan di lubang pohon tua."</i>' },
      { tp: 'b6', komp: PI, sub: S_UNGKAP, t: 'pg',
        q: '"Aku menyambut mereka <b>dengan tangan terbuka</b>."<br>Makna ungkapan tersebut adalah ....',
        o: ['menerima dengan senang hati', 'mengusir dengan kasar', 'mengulurkan tangan untuk bersalaman', 'membuka pintu rumah lebar-lebar'], k: 0,
        p: '<b>Dengan tangan terbuka</b> adalah ungkapan yang artinya <b>menerima dengan senang hati dan ikhlas</b>. Buktinya, Ciko tidak marah dan langsung mengajak teman-temannya makan bersama.' },
      { tp: 'b5', komp: PI, sub: S_UBAH, t: 'kat', lab: SS,
        q: 'Tentukan <b>Sesuai</b> atau <b>Tidak Sesuai</b> setiap pernyataan berikut dengan isi cerita!',
        o: ['Teman-teman Ciko awalnya mengejek, lalu akhirnya meminta maaf.', 'Ciko marah dan menolak membagi makanannya.', 'Latar waktu cerita berubah dari musim hujan ke musim kemarau.'],
        k: [0, 1, 0],
        p: '1) Kelinci dan Murai mengejek di awal, lalu berkata "maafkan kami" → Sesuai.<br>2) Ciko <b>tidak marah</b> dan berbagi makanan → <b>Tidak Sesuai</b>.<br>3) Awal cerita "musim hujan hampir berakhir", lalu "musim kemarau tiba" → Sesuai.' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'mcma',
        q: 'Amanat apa saja yang terdapat dalam cerita tersebut?<br><i>Jawaban benar lebih dari satu.</i>',
        o: ['Kita harus bersiap sebelum datang masa sulit.', 'Kita sebaiknya mau memaafkan dan berbagi.', 'Kita boleh mengejek teman yang rajin.', 'Bermain lebih penting daripada bekerja.'], k: [0, 1],
        p: '• Ciko menabung makanan sebelum kemarau → <b>bersiap sebelum masa sulit</b> ✔<br>• Ciko memaafkan dan berbagi → <b>mau memaafkan dan berbagi</b> ✔<br>• Mengejek teman dan malas bekerja adalah sikap yang <b>tidak</b> baik dalam cerita ✘' },
      { tp: 'b8', komp: EA, sub: S_EMOSI, t: 'pg',
        q: 'Tanggapan manakah yang paling sesuai dengan tindakan Ciko saat mengajak teman-temannya makan bersama?',
        o: ['kesal, karena Ciko seharusnya membalas ejekan temannya', 'takut, karena hutan menjadi kering', 'bosan, karena ceritanya terlalu panjang', 'terharu, karena Ciko tetap baik hati kepada teman yang pernah mengejeknya'], k: 3,
        p: 'Ciko pernah diejek, tetapi ia tetap baik dan mau berbagi. Pilihan <b>terharu</b> didukung oleh tindakan Ciko yang tetap mau berbagi.' }
    ] },

  /* ======================= T07 ======================= */
  { id: 'T07', judul: 'Rendang, Kebanggaan Kuliner Nusantara', jenis: 'Teks Informasi', ket: 'Teks informasi budaya',
    teks: '<p>Rendang adalah masakan khas Minangkabau dari Sumatra Barat. Masakan ini terbuat dari daging sapi. Daging dimasak dengan santan dan bumbu rempah. Bumbunya antara lain cabai, bawang merah, bawang putih, jahe, lengkuas, dan serai.</p>' +
      '<p>Cara memasak rendang membutuhkan kesabaran. Daging dimasak dengan api kecil selama berjam-jam. Masakan itu terus diaduk agar tidak gosong. Lama-kelamaan, santan mengering. Warna daging berubah menjadi cokelat tua. Bumbunya pun meresap sampai ke dalam daging.</p>' +
      '<p>Rendang yang dimasak sampai kering dapat bertahan lama. Rendang bisa bertahan hingga berminggu-minggu tanpa lemari pendingin. Oleh karena itu, dahulu rendang sering menjadi bekal perantau Minang. Mereka membawanya saat bepergian jauh.</p>' +
      '<p>Kini, rendang dikenal di banyak negara. Banyak orang asing menyukai rasanya. Menurut saya, rendang adalah masakan Indonesia yang paling lezat. Kita patut bangga memiliki rendang sebagai warisan kuliner bangsa.</p>',
    soal: [
      { tp: 'b2', komp: PT, sub: S_KOSA, t: 'pg',
        q: 'Kata <b>perantau</b> dalam teks tersebut berarti ....',
        o: ['orang yang memasak rendang', 'orang yang pergi ke daerah lain untuk mencari penghidupan', 'orang yang menjual bumbu rempah', 'orang asing yang menyukai rendang'], k: 1,
        p: 'Kata dasar <i>rantau</i> berarti daerah lain di luar kampung halaman. <b>Perantau</b> adalah <b>orang yang pergi ke daerah lain untuk mencari penghidupan</b>. Petunjuk di teks: mereka "bepergian jauh".' },
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'mcma',
        q: 'Bumbu apa saja yang disebutkan dalam teks untuk memasak rendang?<br><i>Jawaban benar lebih dari satu.</i>',
        o: ['Jahe', 'Kunyit', 'Serai', 'Lengkuas', 'Kecap'], k: [0, 2, 3],
        p: 'Paragraf pertama menyebut: cabai, bawang merah, bawang putih, <b>jahe</b>, <b>lengkuas</b>, dan <b>serai</b>. Kunyit dan kecap tidak disebutkan dalam teks.' },
      { tp: 'b7', w: 'faktaopini', komp: EA, sub: S_FAKTA, t: 'kat', lab: ['Fakta', 'Opini'],
        q: 'Tentukan apakah setiap kalimat berikut merupakan <b>Fakta</b> atau <b>Opini</b>!',
        o: ['Rendang adalah masakan khas Minangkabau dari Sumatra Barat.', 'Rendang adalah masakan Indonesia yang paling lezat.', 'Daging rendang dimasak dengan santan dan bumbu rempah.'],
        k: [0, 1, 0],
        p: '<b>Fakta</b> = kenyataan yang dapat dibuktikan. <b>Opini</b> = pendapat seseorang, bisa berbeda tiap orang.<br>' +
           '1) Asal rendang bisa dibuktikan → Fakta.<br>2) "Paling lezat" adalah selera, diawali "Menurut saya" → <b>Opini</b>.<br>3) Bahan masakan bisa dibuktikan → Fakta.' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'pg',
        q: 'Mengapa rendang cocok dijadikan bekal saat bepergian jauh?',
        o: ['Karena rasanya pedas.', 'Karena harganya murah.', 'Karena rendang tahan lama walaupun tanpa lemari pendingin.', 'Karena rendang dikenal di banyak negara.'], k: 2,
        p: 'Paragraf ketiga menghubungkan dua informasi: rendang <b>bertahan berminggu-minggu tanpa lemari pendingin</b>, <i>oleh karena itu</i> sering menjadi bekal perantau.' },
      { tp: 'b5', komp: PI, sub: S_UBAH, t: 'pg',
        q: 'Perubahan apa yang terjadi pada daging setelah dimasak berjam-jam?',
        o: ['Daging menjadi putih dan berkuah banyak.', 'Daging menjadi keras dan hambar.', 'Daging menjadi gosong dan pahit.', 'Daging berwarna cokelat tua dan bumbunya meresap.'], k: 3,
        p: 'Paragraf kedua: <i>"Warna daging berubah menjadi cokelat tua. Bumbunya pun meresap sampai ke dalam daging."</i>' }
    ] },

  /* ======================= T08 ======================= */
  { id: 'T08', judul: 'Sarapan, Bekal Tenaga di Pagi Hari', jenis: 'Teks Informasi', ket: 'Teks informasi kesehatan',
    teks: '<p>Sarapan adalah kegiatan makan di pagi hari. Waktu terbaik untuk sarapan adalah sebelum pukul sembilan pagi. Sayangnya, masih banyak anak yang berangkat ke sekolah tanpa sarapan.</p>' +
      '<p>Sarapan memberi tenaga untuk tubuh. Saat tidur malam, tubuh kita tidak makan selama berjam-jam. Pagi harinya, tubuh memerlukan tenaga baru. Tenaga itu kita dapatkan dari sarapan.</p>' +
      '<p>Anak yang sarapan lebih mudah berkonsentrasi di kelas. Mereka tidak cepat mengantuk. Mereka juga tidak mudah lemas saat berolahraga. Sebaliknya, anak yang tidak sarapan sering merasa pusing dan sulit memahami pelajaran.</p>' +
      '<p>Menu sarapan sebaiknya bergizi seimbang. Sarapan perlu mengandung makanan pokok, seperti nasi, roti, atau ubi. Tambahkan lauk, seperti telur, tempe, atau ikan. Lengkapi dengan sayur dan buah. Jangan lupa minum segelas air putih.</p>' +
      '<p>Sarapan tidak harus mahal. Nasi, telur dadar, dan potongan pisang sudah cukup bergizi. Jadi, biasakan sarapan setiap pagi, ya!</p>',
    soal: [
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'pg',
        q: 'Menurut teks, kapan waktu terbaik untuk sarapan?',
        o: ['Sebelum pukul sembilan pagi', 'Setelah pulang sekolah', 'Saat istirahat pertama', 'Sebelum tidur malam'], k: 0,
        p: 'Paragraf pertama: <i>"Waktu terbaik untuk sarapan adalah sebelum pukul sembilan pagi."</i>' },
      { tp: 'b3', komp: PT, sub: S_BAGAN, t: 'pg',
        q: 'Bagan yang sesuai dengan informasi pada paragraf keempat adalah ....',
        o: [bagan('Menu sarapan bergizi seimbang', [['Makanan pokok', ['nasi, telur, ubi']], ['Lauk', ['roti, tempe, ikan']], ['Sayur dan buah', ['']]]),
            bagan('Menu sarapan bergizi seimbang', [['Makanan pokok', ['nasi, roti, ubi']], ['Lauk', ['telur, tempe, ikan']], ['Sayur dan buah', ['']]]),
            bagan('Menu sarapan bergizi seimbang', [['Makanan pokok', ['nasi, roti, tempe']], ['Lauk', ['telur, ubi, ikan']], ['Sayur dan buah', ['']]]),
            bagan('Manfaat sarapan', [['Makanan pokok', ['nasi, roti, ubi']], ['Lauk', ['telur, tempe, ikan']], ['Sayur dan buah', ['']]])], k: 1,
        p: 'Paragraf keempat: makanan pokok = <b>nasi, roti, ubi</b>; lauk = <b>telur, tempe, ikan</b>; dilengkapi <b>sayur dan buah</b>.<br>Pilihan A dan C menukar isi kelompok. Pilihan D judulnya salah karena paragraf itu membahas menu, bukan manfaat.' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'pg',
        q: 'Gagasan utama paragraf ketiga adalah ....',
        o: ['Cara membuat menu sarapan yang murah.', 'Waktu terbaik untuk sarapan.', 'Akibat sarapan dan tidak sarapan bagi murid di sekolah.', 'Jenis makanan pokok untuk sarapan.'], k: 2,
        p: 'Paragraf ketiga membandingkan anak yang <b>sarapan</b> (mudah konsentrasi, tidak mengantuk) dengan anak yang <b>tidak sarapan</b> (pusing, sulit memahami pelajaran). Jadi gagasan utamanya tentang <b>akibat sarapan dan tidak sarapan bagi murid</b>.' },
      { tp: 'b8', komp: EA, sub: S_RELEVAN, t: 'kat', lab: SS,
        q: 'Apakah kebiasaan berikut <b>sesuai</b> dengan saran dalam teks? Tentukan <b>Sesuai</b> atau <b>Tidak Sesuai</b>!',
        o: ['Rani makan nasi, telur dadar, dan pisang sebelum berangkat sekolah.', 'Doni tidak sarapan karena takut terlambat, lalu makan saat siang saja.', 'Tia minum segelas air putih setelah sarapan roti dan telur.'],
        k: [0, 1, 0],
        p: '1) Menu Rani sama dengan contoh di teks → Sesuai.<br>2) Teks menyarankan <b>selalu sarapan</b> → kebiasaan Doni <b>Tidak Sesuai</b>.<br>3) Ada makanan pokok, lauk, dan air putih → Sesuai.' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'pg',
        q: 'Kesimpulan yang tepat dari paragraf terakhir adalah ....',
        o: ['Sarapan yang bergizi harus mahal.', 'Pisang tidak boleh dimakan saat sarapan.', 'Sarapan cukup dengan segelas air putih.', 'Makanan sederhana pun bisa menjadi sarapan yang bergizi.'], k: 3,
        p: 'Paragraf terakhir menyebut <i>"Sarapan tidak harus mahal"</i> lalu memberi contoh menu sederhana (nasi, telur dadar, pisang) yang <i>"sudah cukup bergizi"</i>. Kesimpulannya: <b>makanan sederhana pun bisa bergizi</b>.' }
    ] },

  /* ======================= T09 ======================= */
  { id: 'T09', judul: 'Hari Pertama di Sekolah Baru', jenis: 'Teks Fiksi', ket: 'Cerita pengalaman (sudut pandang orang pertama)',
    teks: '<p>Ayah dipindahtugaskan ke Kota Malang. Karena itu, aku harus pindah sekolah. Hari Senin adalah hari pertamaku di SD Sukamaju. Sejak pagi, perutku terasa mulas. Tanganku dingin. Aku takut tidak punya teman.</p>' +
      '<p>Bu Ratna mengantarku masuk ke kelas 6B. Semua mata memandangku. Jantungku berdegup kencang. "Anak-anak, ini Bagas, teman baru kalian," kata Bu Ratna. Aku memperkenalkan diri dengan suara pelan.</p>' +
      '<p>Aku duduk di samping anak berkacamata. Namanya Fikri. Ternyata, aku lupa membawa tempat pensil. Fikri tersenyum dan meminjamkan pensilnya. Saat istirahat, Fikri mengajakku ke kantin. Dia juga mengenalkanku pada Dimas dan Salsa. Mereka sangat ramah.</p>' +
      '<p>Siang harinya, kami bermain sepak bola di lapangan. Aku berhasil mencetak satu gol. Teman-teman bersorak memanggil namaku. Aku tertawa lepas.</p>' +
      '<p>Saat pulang, Ibu bertanya, "Bagaimana sekolah barumu?"</p>' +
      '<p>Aku menjawab dengan semangat, "Seru sekali, Bu! Besok aku ingin cepat berangkat!"</p>',
    soal: [
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'pg',
        q: 'Mengapa Bagas harus pindah sekolah?',
        o: ['Karena sekolah lamanya ditutup.', 'Karena ia tidak punya teman.', 'Karena ingin bermain sepak bola.', 'Karena ayahnya dipindahtugaskan ke Kota Malang.'], k: 3,
        p: 'Kalimat pertama: <i>"Ayah dipindahtugaskan ke Kota Malang. Karena itu, aku harus pindah sekolah."</i> Kata <b>karena itu</b> menunjukkan sebab-akibat.' },
      { tp: 'b6', komp: PI, sub: S_UNGKAP, t: 'pg',
        q: '"Sejak pagi, perutku terasa mulas. Tanganku dingin."<br>Kalimat tersebut menunjukkan bahwa Bagas merasa ....',
        o: ['sakit perut karena salah makan', 'gugup dan cemas', 'kedinginan karena hujan', 'lapar karena belum sarapan'], k: 1,
        p: 'Perut mulas dan tangan dingin adalah tanda tubuh saat seseorang <b>gugup atau cemas</b>. Kalimat berikutnya menguatkan: <i>"Aku takut tidak punya teman."</i>' },
      { tp: 'b5', komp: PI, sub: S_UBAH, t: 'pg',
        q: 'Perubahan perasaan Bagas dari awal sampai akhir cerita adalah ....',
        o: ['dari cemas menjadi gembira', 'dari gembira menjadi sedih', 'dari marah menjadi takut', 'dari malu menjadi kecewa'], k: 0,
        p: 'Awal cerita: perut mulas, takut tidak punya teman (<b>cemas</b>). Akhir cerita: tertawa lepas dan ingin cepat berangkat besok (<b>gembira</b>).' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'mcma',
        q: 'Sifat apa saja yang dimiliki tokoh Fikri?<br><i>Jawaban benar lebih dari satu.</i>',
        o: ['Ramah', 'Suka menolong', 'Sombong', 'Pemarah'], k: [0, 1],
        p: 'Fikri <b>tersenyum</b>, mengajak Bagas ke kantin, dan mengenalkannya ke teman lain → <b>ramah</b>. Fikri <b>meminjamkan pensil</b> → <b>suka menolong</b>. Tidak ada bukti Fikri sombong atau pemarah.' },
      { tp: 'b8', komp: EA, sub: S_RELEVAN, t: 'kat', lab: SS,
        q: 'Manakah contoh sikap dalam kehidupan sehari-hari yang <b>sesuai</b> dengan sikap Fikri? Tentukan <b>Sesuai</b> atau <b>Tidak Sesuai</b>!',
        o: ['Lina mengajak murid baru bermain bersama saat istirahat.', 'Rudi meminjamkan penghapus kepada teman yang lupa membawanya.', 'Andi pura-pura tidak melihat murid baru yang duduk sendirian.'],
        k: [0, 0, 1],
        p: 'Sikap Fikri: ramah kepada teman baru dan suka menolong.<br>1) Lina ramah kepada murid baru → Sesuai.<br>2) Rudi menolong teman → Sesuai.<br>3) Andi tidak peduli → <b>Tidak Sesuai</b>.' }
    ] },

  /* ======================= T10 ======================= */
  { id: 'T10', judul: 'Komodo, Kadal Raksasa dari Indonesia', jenis: 'Teks Informasi', ket: 'Teks informasi hewan',
    teks: '<p>Komodo adalah kadal terbesar di dunia. Hewan ini hanya hidup di Indonesia. Habitatnya berada di Pulau Komodo, Pulau Rinca, dan beberapa bagian Pulau Flores. Pulau-pulau itu terletak di Provinsi Nusa Tenggara Timur.</p>' +
      '<p>Komodo dewasa bisa mencapai panjang tiga meter. Beratnya bisa lebih dari 70 kilogram. Kulitnya bersisik keras dan berwarna abu-abu kecokelatan. Ekornya panjang dan kuat.</p>' +
      '<p>Komodo adalah hewan pemakan daging. Mangsanya antara lain rusa, babi hutan, dan kerbau. Komodo mencari mangsa dengan lidahnya yang bercabang. Lidah itu dapat mencium bau dari jarak beberapa kilometer.</p>' +
      '<p>Komodo betina bertelur sekitar 20 butir. Telur itu disimpan di dalam lubang tanah. Bayi komodo yang baru menetas tinggal di atas pohon. Di sana, mereka lebih aman dari pemangsa.</p>' +
      '<p>Kini, jumlah komodo di alam terus berkurang. Pemerintah melindunginya dengan membangun Taman Nasional Komodo. Taman nasional ini juga ditetapkan sebagai Situs Warisan Dunia oleh UNESCO.</p>',
    soal: [
      { tp: 'b1', komp: PT, sub: S_TERSURAT, t: 'mcma',
        q: 'Di pulau mana saja komodo hidup menurut teks?<br><i>Jawaban benar lebih dari satu.</i>',
        o: ['Pulau Komodo', 'Pulau Bali', 'Pulau Rinca', 'Pulau Flores', 'Pulau Jawa'], k: [0, 2, 3],
        p: 'Paragraf pertama: <i>"Habitatnya berada di Pulau Komodo, Pulau Rinca, dan beberapa bagian Pulau Flores."</i>' },
      { tp: 'b2', komp: PT, sub: S_KOSA, t: 'pg',
        q: 'Kata <b>habitat</b> dalam teks tersebut berarti ....',
        o: ['makanan kesukaan hewan', 'cara hewan berburu', 'tempat hidup alami makhluk hidup', 'kebiasaan hewan saat tidur'], k: 2,
        p: '<b>Habitat</b> adalah kosakata khusus bidang ilmu pengetahuan alam yang berarti <b>tempat hidup alami makhluk hidup</b>. Di teks, kata itu diikuti nama-nama pulau tempat komodo tinggal.' },
      { tp: 'b4', komp: PI, sub: S_SIMPUL, t: 'pg',
        q: 'Kesimpulan yang tepat tentang lidah komodo berdasarkan paragraf ketiga adalah ....',
        o: ['Lidah komodo digunakan untuk memanjat pohon.', 'Lidah komodo membantunya menemukan mangsa yang jauh.', 'Lidah komodo berbahaya bagi telurnya.', 'Lidah komodo hanya dapat mencium bau tumbuhan.'], k: 1,
        p: 'Komodo mencari mangsa dengan lidahnya, dan lidah itu dapat mencium bau dari jarak <b>beberapa kilometer</b>. Jadi lidah membantu komodo <b>menemukan mangsa yang jauh</b>.' },
      { tp: 'b3', komp: PT, sub: S_BAGAN, t: 'pg',
        q: 'Bagan yang sesuai dengan ciri-ciri komodo dewasa berdasarkan paragraf kedua adalah ....',
        o: [bagan('Ciri komodo dewasa', ['Panjang hingga 3 meter', 'Berat lebih dari 20 kg', 'Kulit licin', 'Ekor pendek']),
            bagan('Ciri komodo dewasa', ['Panjang hingga 3 meter', 'Hidup di atas pohon', 'Kulit bersisik keras', 'Bertelur 20 butir']),
            bagan('Makanan komodo', ['Panjang hingga 3 meter', 'Berat lebih dari 70 kg', 'Kulit bersisik keras', 'Ekor panjang dan kuat']),
            bagan('Ciri komodo dewasa', ['Panjang hingga 3 meter', 'Berat lebih dari 70 kg', 'Kulit bersisik keras', 'Ekor panjang dan kuat'])], k: 3,
        p: 'Paragraf kedua menyebut 4 ciri: panjang hingga <b>3 meter</b>, berat <b>lebih dari 70 kg</b>, kulit <b>bersisik keras</b>, ekor <b>panjang dan kuat</b>.<br>Pilihan A salah angka dan ciri. Pilihan B mencampur informasi bayi komodo dan telur. Pilihan C salah judul.' },
      { tp: 'b7', komp: EA, sub: S_SESUAI, t: 'kat',
        q: 'Tentukan <b>Benar</b> atau <b>Salah</b> setiap pernyataan berikut berdasarkan teks!',
        o: ['Komodo hidup di beberapa negara.', 'Taman Nasional Komodo ditetapkan sebagai Situs Warisan Dunia oleh UNESCO.', 'Komodo betina menyimpan telurnya di atas pohon.'],
        k: [1, 0, 1],
        p: '1) Teks menyebut komodo <b>hanya hidup di Indonesia</b> → Salah.<br>2) Tertulis di paragraf terakhir → Benar.<br>3) Telur disimpan di <b>lubang tanah</b>; yang tinggal di atas pohon adalah bayi komodo → Salah.' }
    ] }
  );
})();
