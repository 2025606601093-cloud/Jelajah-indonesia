// ==========================================
// JELAJAH INDONESIA - SCRIPT.JS
// PART 1: FOOD DATA
// ==========================================

const data = {
  food: {
  title: "Makanan Indonesia",
  eyebrow: "KULINER NUSANTARA",
  description: "Jelajahi berbagai makanan tradisional dan populer dari seluruh Indonesia.",
  items: [
    {
      name: "Nasi Goreng",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nasi_goreng.jpg?width=900",
      description: "Nasi goreng adalah makanan populer Indonesia yang dimasak dengan bumbu, kecap manis, dan berbagai bahan tambahan.",
      price: "Rp 15.000 - Rp 30.000",
      ingredients: "Nasi, telur, kecap manis, bawang, cabai",
      region: "Seluruh Indonesia",
      extra: "Biasanya disajikan dengan telur, kerupuk, dan acar."
    },
    {
      name: "Rendang",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rendang.png?width=900",
      description: "Rendang adalah masakan daging yang dimasak perlahan dengan santan dan berbagai rempah.",
      price: "Rp 20.000 - Rp 40.000",
      ingredients: "Daging sapi, santan, cabai, serai, lengkuas",
      region: "Sumatera Barat",
      extra: "Rendang dikenal sebagai salah satu makanan khas Minangkabau."
    },
    {
      name: "Sate Ayam",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sate_Ayam.jpg?width=900",
      description: "Sate ayam terdiri dari potongan daging ayam yang ditusuk dan dibakar, lalu disajikan dengan saus kacang.",
      price: "Rp 15.000 - Rp 30.000",
      ingredients: "Daging ayam, kacang tanah, kecap manis, bawang",
      region: "Jawa",
      extra: "Sate ayam sering disajikan dengan lontong atau nasi."
    },
    {
      name: "Soto Ayam",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sotoayam.jpg?width=900",
      description: "Soto ayam adalah sup tradisional dengan kuah berbumbu yang berisi ayam dan bahan pelengkap.",
      price: "Rp 12.000 - Rp 25.000",
      ingredients: "Ayam, soun, kol, kunyit, serai",
      region: "Jawa",
      extra: "Setiap daerah memiliki variasi soto dengan rasa yang berbeda."
    },
    {
      name: "Gado-Gado",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Gado-gado_asli_Semarang_07.jpg?width=900",
      description: "Gado-gado merupakan hidangan sayuran rebus yang disajikan dengan saus kacang.",
      price: "Rp 12.000 - Rp 25.000",
      ingredients: "Sayuran, tahu, kentang, telur, saus kacang",
      region: "Jakarta",
      extra: "Gado-gado sering disebut sebagai salad khas Indonesia."
    },
    {
      name: "Bakso",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bakso_Indonesien.jpg?width=900",
      description: "Bakso adalah bola daging yang disajikan dalam kuah kaldu hangat bersama mi dan sayuran.",
      price: "Rp 12.000 - Rp 25.000",
      ingredients: "Daging sapi, tepung tapioka, mi, kaldu",
      region: "Seluruh Indonesia",
      extra: "Bakso sangat populer sebagai makanan sehari-hari."
    },
    {
      name: "Mie Ayam",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mie_Ayam.jpg?width=900",
      description: "Mie ayam adalah hidangan mi dengan potongan ayam berbumbu dan sayuran.",
      price: "Rp 12.000 - Rp 25.000",
      ingredients: "Mi, ayam, sawi, kecap, bawang",
      region: "Jawa",
      extra: "Biasanya disajikan dengan pangsit dan kuah kaldu."
    },
    {
      name: "Ayam Penyet",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ayam_Penyet.jpg?width=900",
      description: "Ayam penyet adalah ayam goreng yang ditekan bersama sambal sebelum disajikan.",
      price: "Rp 15.000 - Rp 30.000",
      ingredients: "Ayam, cabai, bawang, tomat, lalapan",
      region: "Jawa Timur",
      extra: "Hidangan ini terkenal dengan sambalnya yang pedas."
    },
    {
      name: "Ayam Geprek",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ayam_geprek.jpg?width=900",
      description: "Ayam geprek adalah ayam goreng tepung yang dihancurkan dan dicampur dengan sambal.",
      price: "Rp 12.000 - Rp 25.000",
      ingredients: "Ayam, tepung, cabai, bawang putih",
      region: "Yogyakarta",
      extra: "Tingkat kepedasannya biasanya dapat dipilih."
    },
    {
      name: "Nasi Padang",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Makanan_Padang.jpg?width=900",
      description: "Nasi Padang disajikan dengan berbagai lauk dan masakan khas Minangkabau.",
      price: "Rp 15.000 - Rp 40.000",
      ingredients: "Nasi, rendang, gulai, sambal, sayuran",
      region: "Sumatera Barat",
      extra: "Pilihan lauknya sangat beragam."
    },
    {
      name: "Pempek",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pempek_di_Palembang.jpg?width=900",
      description: "Pempek adalah makanan khas Palembang yang dibuat dari ikan dan tepung sagu.",
      price: "Rp 10.000 - Rp 30.000",
      ingredients: "Ikan, tepung sagu, telur, cuka",
      region: "Sumatera Selatan",
      extra: "Pempek biasanya disajikan dengan kuah cuko."
    },
    {
      name: "Gudeg",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Gudeg.jpg?width=900",
      description: "Gudeg adalah masakan nangka muda yang dimasak dengan santan dan gula merah.",
      price: "Rp 15.000 - Rp 30.000",
      ingredients: "Nangka muda, santan, gula merah, telur",
      region: "Yogyakarta",
      extra: "Gudeg memiliki rasa manis dan sering disajikan dengan krecek."
    },
    {
      name: "Rawon",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rawon,_Kedai_Juragan,_BG_Junction,_2025_(01).jpg?width=900",
      description: "Rawon adalah sup daging sapi dengan kuah hitam khas dari penggunaan kluwek.",
      price: "Rp 15.000 - Rp 30.000",
      ingredients: "Daging sapi, kluwek, bawang, serai",
      region: "Jawa Timur",
      extra: "Rawon biasanya disajikan dengan nasi dan tauge."
    },
    {
      name: "Ketoprak",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bogor_Ketoprak_Indonesian_Traditional_Food.jpg?width=900",
      description: "Ketoprak adalah makanan yang terdiri dari tahu, bihun, lontong, dan saus kacang.",
      price: "Rp 10.000 - Rp 20.000",
      ingredients: "Tahu, bihun, lontong, tauge, kacang",
      region: "Jakarta",
      extra: "Biasanya diberi kerupuk dan kecap manis."
    },
    {
      name: "Pecel",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pecel_Sayur.jpg?width=900",
      description: "Pecel merupakan hidangan sayuran rebus dengan sambal kacang khas Indonesia.",
      price: "Rp 10.000 - Rp 20.000",
      ingredients: "Sayuran, kacang tanah, cabai, gula merah",
      region: "Jawa Timur",
      extra: "Pecel sering disantap bersama nasi dan rempeyek."
    },
    {
      name: "Soto Betawi",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Soto_Betawi.jpg?width=900",
      description: "Soto Betawi adalah sup khas Jakarta dengan kuah santan atau susu dan potongan daging.",
      price: "Rp 18.000 - Rp 35.000",
      ingredients: "Daging sapi, santan, susu, rempah",
      region: "Jakarta",
      extra: "Hidangan ini memiliki kuah yang gurih dan kaya rempah."
    },
    {
      name: "Martabak Telur",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/MartabakTelur.JPG?width=900",
      description: "Martabak telur adalah makanan gurih berisi telur, daging, dan daun bawang yang dibungkus kulit tipis.",
      price: "Rp 15.000 - Rp 35.000",
      ingredients: "Telur, daging, daun bawang, kulit martabak",
      region: "Indonesia",
      extra: "Biasanya disajikan dengan acar dan saus."
    },
    {
      name: "Martabak Manis",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Martabak_manis_coklat_keju_khas_indonesia.jpg?width=900",
      description: "Martabak manis adalah kue tebal dengan berbagai pilihan topping manis.",
      price: "Rp 20.000 - Rp 45.000",
      ingredients: "Tepung, telur, gula, mentega, cokelat",
      region: "Indonesia",
      extra: "Topping populer antara lain cokelat, keju, dan kacang."
    },
    {
      name: "Siomay",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Siomay_Bandung.jpg?width=900",
      description: "Siomay adalah makanan kukus yang disajikan dengan saus kacang dan pelengkap.",
      price: "Rp 10.000 - Rp 25.000",
      ingredients: "Ikan, tepung, kentang, kol, saus kacang",
      region: "Bandung",
      extra: "Siomay Bandung sering disajikan dengan perasan jeruk limau."
    },
    {
      name: "Batagor",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Batagor_Bandung.jpg?width=900",
      description: "Batagor adalah singkatan dari bakso tahu goreng yang disajikan dengan saus kacang.",
      price: "Rp 10.000 - Rp 25.000",
      ingredients: "Tahu, ikan, tepung, saus kacang",
      region: "Bandung",
      extra: "Batagor memiliki tekstur renyah di luar dan lembut di dalam."
    }
  ]
},
  // ==========================================
// PART 2: DRINKS DATA
// ==========================================

  drinks: {
  title: "Minuman dan Kopi",
  eyebrow: "MINUMAN NUSANTARA",
  description: "Kenali berbagai minuman tradisional, kopi, dan minuman segar khas Indonesia.",
  items: [
    {
      name: "Es Teh Manis",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/ES_TEH_MANIS.jpg?width=900",
      description: "Es teh manis adalah minuman teh yang disajikan dingin dengan tambahan gula.",
      price: "Rp 3.000 - Rp 8.000",
      ingredients: "Teh, gula, air, es batu",
      region: "Seluruh Indonesia",
      extra: "Sangat populer sebagai minuman sehari-hari."
    },
    {
      name: "Es Cendol",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Es_Cendol.jpg?width=900",
      description: "Es cendol adalah minuman tradisional dengan cendol hijau, santan, dan gula merah.",
      price: "Rp 5.000 - Rp 15.000",
      ingredients: "Cendol, santan, gula merah, es",
      region: "Jawa Barat",
      extra: "Minuman ini cocok dinikmati saat cuaca panas."
    },
    {
      name: "Es Jeruk",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Es_jeruk.jpg?width=900",
      description: "Es jeruk adalah minuman segar yang dibuat dari perasan buah jeruk.",
      price: "Rp 5.000 - Rp 12.000",
      ingredients: "Jeruk, air, gula, es batu",
      region: "Seluruh Indonesia",
      extra: "Memiliki rasa manis dan sedikit asam."
    },
    {
      name: "Wedang Jahe",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wedang_Jahe.jpg?width=900",
      description: "Wedang jahe adalah minuman hangat tradisional yang dibuat dari jahe dan gula.",
      price: "Rp 5.000 - Rp 12.000",
      ingredients: "Jahe, gula merah, air",
      region: "Jawa",
      extra: "Sering diminum saat cuaca dingin."
    },
    {
      name: "Kopi Tubruk",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kopi-tubruk.jpg?width=900",
      description: "Kopi tubruk adalah kopi tradisional yang dibuat dengan menyeduh bubuk kopi langsung menggunakan air panas.",
      price: "Rp 5.000 - Rp 15.000",
      ingredients: "Kopi bubuk, air panas, gula",
      region: "Jawa",
      extra: "Ampas kopi biasanya mengendap di dasar gelas."
    },
    {
      name: "Kopi Susu",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Segelas_Kopi_Susu_di_Pagi_Hari.jpg?width=900",
      description: "Kopi susu merupakan perpaduan kopi dengan susu yang menghasilkan rasa lembut.",
      price: "Rp 10.000 - Rp 25.000",
      ingredients: "Kopi, susu, gula",
      region: "Seluruh Indonesia",
      extra: "Tersedia dalam versi panas maupun dingin."
    },
    {
      name: "Es Kelapa Muda",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Es_Kelapa_Muda.JPG?width=900",
      description: "Es kelapa muda adalah minuman segar dari air kelapa dan daging kelapa muda.",
      price: "Rp 8.000 - Rp 18.000",
      ingredients: "Kelapa muda, air kelapa, es, gula",
      region: "Daerah pesisir Indonesia",
      extra: "Sering disajikan langsung di dalam batok kelapa."
    },
    {
      name: "Es Campur",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Es_campur.jpg?width=900",
      description: "Es campur adalah minuman pencuci mulut dengan berbagai bahan dan sirup manis.",
      price: "Rp 10.000 - Rp 20.000",
      ingredients: "Buah, agar-agar, susu, sirup, es",
      region: "Seluruh Indonesia",
      extra: "Bahan-bahannya dapat berbeda di setiap daerah."
    },
    {
      name: "Es Doger",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Es_Doger.jpg?width=900",
      description: "Es doger adalah minuman dingin khas Indonesia dengan campuran santan dan berbagai bahan manis.",
      price: "Rp 8.000 - Rp 18.000",
      ingredients: "Santan, tape, kelapa, sirup, es",
      region: "Bandung, Jawa Barat",
      extra: "Memiliki rasa manis dan tekstur yang beragam."
    },
    {
      name: "Es Cincau",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Es_Cincau.JPG?width=900",
      description: "Es cincau adalah minuman dingin dengan potongan cincau yang lembut.",
      price: "Rp 5.000 - Rp 12.000",
      ingredients: "Cincau, gula, santan atau susu, es",
      region: "Seluruh Indonesia",
      extra: "Cincau dikenal dengan teksturnya yang kenyal dan lembut."
    },
    {
      name: "Es Teler",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Es_teler.jpg?width=900",
      description: "Es teler adalah minuman pencuci mulut yang berisi buah-buahan dan susu.",
      price: "Rp 10.000 - Rp 22.000",
      ingredients: "Alpukat, nangka, kelapa muda, susu, es",
      region: "Indonesia",
      extra: "Perpaduan buah dan susu membuat rasanya khas."
    },
    {
      name: "Bandrek",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bandrek.jpg?width=900",
      description: "Bandrek adalah minuman tradisional hangat dengan bahan utama jahe dan rempah.",
      price: "Rp 5.000 - Rp 12.000",
      ingredients: "Jahe, gula merah, kayu manis, cengkeh",
      region: "Jawa Barat",
      extra: "Bandrek dikenal sebagai minuman khas masyarakat Sunda."
    },
    {
      name: "Bajigur",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bajigur_DSC_1981.jpg?width=900",
      description: "Bajigur adalah minuman hangat tradisional berbahan santan dan gula aren.",
      price: "Rp 5.000 - Rp 12.000",
      ingredients: "Santan, gula aren, jahe, kopi",
      region: "Jawa Barat",
      extra: "Sering dinikmati bersama makanan tradisional."
    },
    {
      name: "Bir Pletok",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bir_Pletok_%28closeup%2C_bg_removed%29.png?width=900",
      description: "Bir pletok adalah minuman tradisional Betawi yang dibuat dari rempah-rempah dan tidak mengandung alkohol.",
      price: "Rp 8.000 - Rp 18.000",
      ingredients: "Jahe, kayu secang, serai, kayu manis",
      region: "Jakarta",
      extra: "Warna merahnya berasal dari kayu secang."
    },
    {
      name: "Sekoteng",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sekoteng_ginger_drink.JPG?width=900",
      description: "Sekoteng adalah minuman hangat dengan kuah jahe dan berbagai isian.",
      price: "Rp 8.000 - Rp 15.000",
      ingredients: "Jahe, kacang, roti, pacar cina",
      region: "Jawa Tengah",
      extra: "Biasanya dijual pada malam hari."
    },
    {
      name: "Jamu Kunyit Asam",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Jamu_Herbal_Kunyit.jpg?width=900",
      description: "Kunyit asam adalah minuman tradisional yang dibuat dari kunyit dan asam jawa.",
      price: "Rp 5.000 - Rp 12.000",
      ingredients: "Kunyit, asam jawa, gula merah, air",
      region: "Jawa",
      extra: "Jamu merupakan bagian dari tradisi minuman herbal Indonesia."
    },
    {
      name: "Wedang Uwuh",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wedang_Uwuh_Jawa.jpg?width=900",
      description: "Wedang uwuh adalah minuman hangat tradisional yang menggunakan campuran berbagai rempah.",
      price: "Rp 8.000 - Rp 15.000",
      ingredients: "Jahe, kayu secang, cengkeh, kayu manis",
      region: "Yogyakarta",
      extra: "Nama wedang uwuh berarti minuman sampah karena tampilannya menyerupai kumpulan daun."
    },
    {
      name: "Kopi Aceh",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kopi_Hitam_King_Gayo_Arabika.jpg?width=900",
      description: "Kopi Aceh terkenal dengan cita rasa kopi yang kuat dan aroma khas.",
      price: "Rp 8.000 - Rp 20.000",
      ingredients: "Biji kopi, air panas, gula",
      region: "Aceh",
      extra: "Kopi Gayo merupakan salah satu kopi terkenal dari Aceh."
    },
    {
      name: "Kopi Toraja",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mencicipi_Kopi_Toraja_yang_lezat_Sulawesi_Indonesis.jpg?width=900",
      description: "Kopi Toraja berasal dari Sulawesi dan dikenal dengan karakter rasa yang khas.",
      price: "Rp 10.000 - Rp 25.000",
      ingredients: "Biji kopi Toraja, air panas",
      region: "Sulawesi Selatan",
      extra: "Kopi Toraja dikenal di pasar kopi internasional."
    },
    {
      name: "Teh Talua",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Teh_Talua.jpg?width=900",
      description: "Teh talua adalah minuman khas Minangkabau yang dibuat dari teh dan campuran kuning telur.",
      price: "Rp 8.000 - Rp 15.000",
      ingredients: "Teh, kuning telur, gula, jeruk nipis",
      region: "Sumatera Barat",
      extra: "Minuman ini memiliki lapisan busa yang khas."
    }
  ]
},
  // ==========================================
// PART 3: PLACES AND CULTURE DATA
// ==========================================

  places: {
  title: "Destinasi Wisata",
  eyebrow: "DESTINASI WISATA",
  description: "Temukan berbagai tempat wisata alam dan budaya yang terkenal di Indonesia.",
  items: [
    {
      name: "Bali",
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Rice_terraces_bali.jpg/960px-Rice_terraces_bali.jpg",
      description: "Bali adalah pulau terkenal dengan pantai indah, budaya unik, dan pemandangan alam yang menakjubkan.",
      price: "Bervariasi",
      hours: "Bervariasi sesuai tempat wisata",
      region: "Bali",
      extra: "Bali dikenal sebagai salah satu destinasi wisata paling populer di Indonesia."
    },
    {
      name: "Candi Borobudur",
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Borobudur_temple.jpg/960px-Borobudur_temple.jpg",
      description: "Candi Borobudur merupakan candi Buddha bersejarah yang menjadi salah satu warisan budaya Indonesia.",
      price: "Sesuai jenis tiket",
      hours: "Sesuai jadwal kunjungan",
      region: "Magelang, Jawa Tengah",
      extra: "Borobudur memiliki relief dan stupa yang sangat bersejarah."
    },
    {
      name: "Gunung Bromo",
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Mt._Bromo.jpg/960px-Mt._Bromo.jpg",
      description: "Gunung Bromo terkenal dengan pemandangan matahari terbit dan lautan pasir yang luas.",
      price: "Sesuai jenis tiket",
      hours: "Sesuai aturan kawasan wisata",
      region: "Jawa Timur",
      extra: "Gunung Bromo merupakan bagian dari Taman Nasional Bromo Tengger Semeru."
    },
    {
      name: "Danau Toba",
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Lake_Toba.jpg/960px-Lake_Toba.jpg",
      description: "Danau Toba adalah danau vulkanik yang sangat luas dengan pemandangan alam yang indah.",
      price: "Bervariasi",
      hours: "Bervariasi sesuai lokasi",
      region: "Sumatera Utara",
      extra: "Pulau Samosir terletak di tengah Danau Toba."
    },
    {
      name: "Raja Ampat",
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Raja_Ampat.jpg/960px-Raja_Ampat.jpg",
      description: "Raja Ampat terkenal dengan laut jernih, pulau-pulau karst, dan keanekaragaman hayati laut.",
      price: "Bervariasi",
      hours: "Sesuai jadwal perjalanan",
      region: "Papua Barat Daya",
      extra: "Raja Ampat merupakan salah satu tujuan wisata bahari terkenal di Indonesia."
    }
  ]
},

culture: {
  title: "Budaya dan Tradisi",
  eyebrow: "BUDAYA INDONESIA",
  description: "Kenali kekayaan budaya, seni, dan tradisi masyarakat Indonesia.",
  items: [
    {
      name: "Batik",
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Batik_Indonesia.jpg/500px-Batik_Indonesia.jpg",
      description: "Batik adalah kain tradisional Indonesia yang memiliki motif dan corak khas.",
      price: "Bervariasi",
      region: "Berbagai daerah di Indonesia",
      extra: "Batik Indonesia diakui sebagai Warisan Budaya Takbenda UNESCO."
    },
    {
      name: "Wayang Kulit",
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Pertunjukan_Wayang_Kulit.jpg/960px-Pertunjukan_Wayang_Kulit.jpg",
      description: "Wayang kulit adalah seni pertunjukan tradisional menggunakan boneka yang dibuat dari kulit.",
      price: "Bervariasi",
      region: "Jawa dan Bali",
      extra: "Pertunjukan wayang biasanya diiringi musik gamelan."
    },
    {
      name: "Tari Tradisional",
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Traditional_Dance_Indonesia.jpg/960px-Traditional_Dance_Indonesia.jpg",
      description: "Tarian tradisional Indonesia mencerminkan keindahan dan keberagaman budaya daerah.",
      price: "Bervariasi",
      region: "Seluruh Indonesia",
      extra: "Contohnya Tari Saman, Tari Pendet, dan Tari Kecak."
    },
    {
      name: "Gamelan",
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Gamelan%2C_ensemble_instrumental_indon%C3%A9sien.jpg/960px-Gamelan%2C_ensemble_instrumental_indon%C3%A9sien.jpg",
      description: "Gamelan adalah ansambel musik tradisional yang terdiri dari berbagai alat musik.",
      price: "Bervariasi",
      region: "Jawa dan Bali",
      extra: "Gamelan sering digunakan dalam upacara adat dan pertunjukan seni."
    },
    {
      name: "Rumah Adat",
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Rumah_Gadang.jpg/960px-Rumah_Gadang.jpg",
      description: "Rumah adat merupakan bangunan tradisional yang menunjukkan identitas dan budaya suatu daerah.",
      price: "Bervariasi",
      region: "Seluruh Indonesia",
      extra: "Contohnya Rumah Gadang, Rumah Joglo, dan Rumah Honai."
    }
  ]
}
};

// ==========================================
// END OF DATA
// ==========================================
// ==========================================
// PART 4: WEBSITE FUNCTIONS
// ==========================================

// الحصول على عناصر HTML
const homePage = document.getElementById("homePage");
const categoryArea = document.getElementById("categoryArea");
const categoryPage = document.getElementById("categoryPage");

const categoryBanner = document.getElementById("categoryBanner");
const categoryEyebrow = document.getElementById("categoryEyebrow");
const categoryTitle = document.getElementById("categoryTitle");
const categoryDescription = document.getElementById("categoryDescription");

const searchInput = document.getElementById("searchInput");
const resultMessage = document.getElementById("resultMessage");
const itemsGrid = document.getElementById("itemsGrid");

const detailModal = document.getElementById("detailModal");
const modalImage = document.getElementById("modalImage");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalInfo = document.getElementById("modalInfo");
const modalDescription = document.getElementById("modalDescription");
const modalExtra = document.getElementById("modalExtra");

// القسم الحالي
let currentCategory = "";

// صورة بديلة عند تعطل الصور
const fallbackImage =
  "https://images.unsplash.com/photo-1547592180-85f173990554?w=900";

// ==========================================
// العودة إلى الصفحة الرئيسية
// ==========================================

function showHome() {
  homePage.classList.remove("hidden");
  categoryPage.classList.add("hidden");

  closeDetails();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// ==========================================
// الانتقال إلى الأقسام
// ==========================================

function showCategories() {
  // لا نخفي homePage لأن categoryArea موجود داخله
  homePage.classList.remove("hidden");
  categoryPage.classList.add("hidden");

  closeDetails();

  categoryArea.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

// ==========================================
// فتح قسم معين
// ==========================================

function openCategory(category) {
  const selected = data[category];

  if (!selected) {
    console.error("Category tidak ditemukan:", category);
    return;
  }

  currentCategory = category;

  // إخفاء الصفحة الرئيسية وإظهار صفحة القسم
  homePage.classList.add("hidden");
  categoryPage.classList.remove("hidden");

  // تحديث عنوان القسم
  categoryEyebrow.textContent = selected.eyebrow;
  categoryTitle.textContent = selected.title;
  categoryDescription.textContent = selected.description;

  // إعادة ضبط البحث
  searchInput.value = "";

  // عرض جميع العناصر
  renderItems(selected.items);

  // الانتقال إلى أعلى الصفحة
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// ==========================================
// إنشاء بطاقات العناصر
// ==========================================

function renderItems(items) {
  itemsGrid.innerHTML = "";

  if (!items || items.length === 0) {
    resultMessage.textContent = "Tidak ada hasil ditemukan.";
    return;
  }

  resultMessage.textContent =
    `Menampilkan ${items.length} hasil.`;

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "item-card";

    // الصورة
    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.name;
    image.loading = "lazy";

    image.onerror = function () {
      this.onerror = null;
      this.src = fallbackImage;
    };

    // اسم العنصر
    const title = document.createElement("h3");
    title.textContent = item.name;

    // الوصف
    const description = document.createElement("p");
    description.textContent = item.description;

    // زر التفاصيل
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Lihat Detail";

    button.addEventListener("click", function () {
      openDetails(item);
    });

    // إضافة العناصر إلى البطاقة
    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(button);

    itemsGrid.appendChild(card);
  });
}

// ==========================================
// البحث داخل القسم
// ==========================================

function searchItems() {
  if (!currentCategory) return;

  const selected = data[currentCategory];

  if (!selected) return;

  const keyword = searchInput.value
    .toLowerCase()
    .trim();

  const filteredItems = selected.items.filter((item) => {
    const searchableText = [
      item.name,
      item.description,
      item.region,
      item.ingredients,
      item.extra
    ].filter(Boolean).join(" ").toLowerCase();

    return searchableText.includes(keyword);
  });

  renderItems(filteredItems);
}

// ==========================================
// فتح نافذة التفاصيل
// ==========================================

function openDetails(item) {
  if (!item) return;

  // صورة التفاصيل
  modalImage.src = item.image;
  modalImage.alt = item.name;

  modalImage.onerror = function () {
    this.onerror = null;
    this.src = fallbackImage;
  };

  // العنوان
  modalCategory.textContent =
    data[currentCategory].eyebrow;

  modalTitle.textContent = item.name;

  // الوصف
  modalDescription.textContent = item.description;

  // المعلومات الإضافية
  modalInfo.innerHTML = "";

  const details = [
    ["Harga", item.price],
    ["Daerah", item.region],
    ["Bahan", item.ingredients],
    ["Jam Buka", item.hours]
  ];

  details.forEach(([label, value]) => {
    if (!value) return;

    const paragraph = document.createElement("p");

    const strong = document.createElement("strong");
    strong.textContent = label + ": ";

    paragraph.appendChild(strong);
    paragraph.appendChild(
      document.createTextNode(value)
    );

    modalInfo.appendChild(paragraph);
  });

  // معلومات إضافية
  modalExtra.textContent = item.extra || "";

  // إظهار النافذة
  detailModal.classList.remove("hidden");

  document.body.style.overflow = "hidden";
}

// ==========================================
// إغلاق نافذة التفاصيل
// ==========================================

function closeDetails() {
  detailModal.classList.add("hidden");

  document.body.style.overflow = "";
}

// ==========================================
// البحث أثناء الكتابة
// ==========================================

searchInput.addEventListener("input", searchItems);

// ==========================================
// إغلاق النافذة عند الضغط على الخلفية
// ==========================================

detailModal.addEventListener("click", function (event) {
  if (event.target === detailModal) {
    closeDetails();
  }
});

// ==========================================
// إغلاق النافذة باستخدام زر ESC
// ==========================================

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeDetails();
  }
});

// ==========================================
// تأكيد تحميل الموقع
// ==========================================

console.log("Jelajah Indonesia berhasil dimuat!");
console.log("Jumlah kategori:", Object.keys(data).length);
