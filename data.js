/**
 * Data contoh kost di sekitar UIN Alauddin Makassar (Kampus II Samata, Gowa).
 * Seluruh nama kost, pemilik, alamat detail, dan nomor telepon adalah DATA CONTOH
 * untuk keperluan prototipe.
 */

const DATA_KOST_MENTAH = [
  {
    id: 'al-falah-samata',
    nama: 'Kost Al-Falah Samata',
    kategori: 'Putra',
    terverifikasi: true,
    tanggalVerifikasi: '12 Des 2026',
    tanggalPembaruan: '20 Des 2026',
    lokasi: 'Jl. H.M. Yasin Limpo, Gg. Masjid Al-Falah, Kel. Samata, Kec. Somba Opu, Gowa',
    patokan: 'Seberang Warung Coto Samata, 150 m dari Gerbang 2',
    jarakMeter: 350,
    jarakTeks: '350 m (±5 menit jalan kaki)',
    hargaBulanan: 650000,
    sistemPembayaran: 'Per bulan (bisa bayar di awal bulan atau per 3 bulan dengan harga tetap)',
    biayaTambahan: [
      { item: 'Listrik', status: 'Terpisah', keterangan: 'Token prabayar masing-masing kamar (900 VA)' },
      { item: 'Air', status: 'Termasuk', keterangan: 'Sudah termasuk air sumur bor + tandon' },
      { item: 'WiFi', status: 'Termasuk', keterangan: 'WiFi bersama 50 Mbps (router di lantai 1 & 2)' },
      { item: 'Keamanan', status: 'Termasuk', keterangan: 'Pagar dikunci malam & CCTV di area gerbang' }
    ],
    foto: [
      { src: 'images/kost-1.jpg', label: 'Kamar tidur (3 × 3 m)' }
    ],
    fasilitasUtama: ['WiFi', 'KM Dalam', 'Parkir Motor', 'Kipas Angin'],
    fasilitasKamar: [
      'Kasur busa single + sprei awal',
      'Meja belajar dan kursi kayu',
      'Lemari pakaian 2 pintu',
      'Kipas angin plafon',
      '2 stopkontak dinding'
    ],
    fasilitasKamarMandi: [
      'Kamar mandi dalam',
      'Kloset jongkok',
      'Bak mandi keramik + gayung',
      'Ember & tempat sabun'
    ],
    kondisiAir: 'Air sumur bor jernih, mengalir lancar 24 jam menggunakan pompa otomatis dan 2 tandon atas.',
    sirkulasiUdara: 'Baik — tersedia jendela menghadap halaman samping dengan ventilasi atas (loster) sehingga udara tidak pengap.',
    kondisiKos: 'Bangunan permanen 2 lantai dalam kondisi terawat, cat dinding bersih, lantai keramik utuh, dan atap bebas bocor.',
    aturan: {
      jamMalam: 'Pukul 22.30 WITA gerbang dikunci. Penghuni tetap diberi kunci pagar sendiri jika ada kegiatan kampus malam.',
      batasBertamu: 'Tamu lawan jenis hanya di ruang tamu teras depan hingga pukul 21.00 WITA. Teman sesama jenis boleh ke kamar sampai pukul 22.00 WITA.',
      kunjunganPemilik: 'Pemilik hanya masuk kamar atas izin penghuni (misalnya saat perbaikan fasilitas) dan selalu memberi tahu minimal 1 hari sebelumnya.'
    },
    keamanan: 'Area permukiman ramai mahasiswa, lampu jalan terang, pagar besi tinggi dengan gembok, dan 1 kamera CCTV di area parkir motor.',
    riwayatBanjir: 'Tidak pernah banjir dalam 3 tahun terakhir; halaman lebih tinggi sekitar 30 cm dari jalan.',
    riwayatPencurian: 'Tidak ada laporan pencurian dalam 2 tahun terakhir. Penghuni tetap disarankan mengunci stang motor.',
    pemilik: {
      nama: 'H. Syamsuddin (Nama contoh)',
      whatsapp: '6281200000001',
      teleponTampil: '0812-0000-0001 (Nomor contoh)',
      jadwalSurvei: 'Setiap hari, 09.00 – 17.00 WITA (harap konfirmasi minimal 2 jam sebelumnya)'
    }
  },
  {
    id: 'wisma-melati-putri',
    nama: 'Wisma Melati Putri',
    kategori: 'Putri',
    terverifikasi: true,
    tanggalVerifikasi: '10 Des 2026',
    tanggalPembaruan: '22 Des 2026',
    lokasi: 'Perumahan Dosen Samata Blok C No. 14, Kel. Samata, Gowa',
    patokan: 'Masuk lewat Jl. H.M. Yasin Limpo, dekat minimarket Indomaret Samata',
    jarakMeter: 500,
    jarakTeks: '500 m (±7 menit jalan kaki)',
    hargaBulanan: 900000,
    sistemPembayaran: 'Per bulan atau per semester (6 bulan). Tanpa uang jaminan/deposit.',
    biayaTambahan: [
      { item: 'Listrik', status: 'Terpisah', keterangan: 'Token prabayar masing-masing kamar (1.300 VA)' },
      { item: 'Air', status: 'Termasuk', keterangan: 'Air PDAM mengalir lancar' },
      { item: 'WiFi', status: 'Termasuk', keterangan: 'WiFi fiber 100 Mbps dibagi merata per lantai' },
      { item: 'Keamanan', status: 'Terpisah', keterangan: 'Iuran ronda kompleks Rp15.000/bulan' }
    ],
    foto: [
      { src: 'images/kost-2.jpg', label: 'Kamar AC (3 × 3,5 m)' }
    ],
    fasilitasUtama: ['AC', 'WiFi', 'KM Dalam', 'Dapur Bersama'],
    fasilitasKamar: [
      'AC 1/2 PK (servis rutin tiap 4 bulan)',
      'Dipan kayu & kasur spring bed single',
      'Lemari pakaian putih 2 pintu',
      'Meja belajar tempel & kursi',
      'Gorden blackout dan cermin'
    ],
    fasilitasKamarMandi: [
      'Kamar mandi dalam',
      'Kloset duduk',
      'Shower & gantungan handuk',
      'Ventilasi exhaust kecil'
    ],
    kondisiAir: 'Air PDAM bersih dan tidak berbau, didukung tandon cadangan 1.500 liter saat terjadi gangguan pipa.',
    sirkulasiUdara: 'Sangat baik — jendela kaca geser menghadap lorong terbuka yang mendapatkan cahaya pagi.',
    kondisiKos: 'Bangunan relatif baru dan bersih, lorong rutin disapu tiap pagi, serta perabotan kamar dalam kondisi baik.',
    aturan: {
      jamMalam: 'Pukul 22.00 WITA pintu utama ditutup. Jika pulang terlambat karena praktikum/organisasi, wajib memberi kabar ke ibu kost.',
      batasBertamu: 'Tamu laki-laki (termasuk keluarga) hanya diterima di ruang tamu depan hingga pukul 20.00 WITA. Tidak diperkenankan menginap tanpa izin.',
      kunjunganPemilik: 'Ibu kost tidak pernah masuk kamar tanpa kehadiran penghuni. Pengecekan AC hanya dilakukan sesuai jadwal yang disepakati.'
    },
    keamanan: 'Berada di dalam perumahan dosen dengan satu pintu masuk (one gate system), portal malam pukul 23.00 WITA, dan petugas ronda.',
    riwayatBanjir: 'Tidak ada riwayat banjir. Drainase kompleks cukup lebar dan rutin dibersihkan.',
    riwayatPencurian: 'Pernah ada kehilangan helm di luar pagar pada 2024; kini seluruh area parkir berada di dalam pagar terkunci dan dipantau CCTV.',
    pemilik: {
      nama: 'Ibu Rahmawati (Nama contoh)',
      whatsapp: '6281200000002',
      teleponTampil: '0812-0000-0002 (Nomor contoh)',
      jadwalSurvei: 'Senin – Sabtu, 10.00 – 16.30 WITA'
    }
  },
  {
    id: 'berkah-romang-polong',
    nama: 'Kost Berkah Romang Polong',
    kategori: 'Putra',
    terverifikasi: true,
    tanggalVerifikasi: '05 Des 2026',
    tanggalPembaruan: '18 Des 2026',
    lokasi: 'Jl. Tun Abdul Razak, Lorong 3, Kel. Romang Polong, Kec. Somba Opu, Gowa',
    patokan: 'Sekitar 200 m di belakang SPBU Romang Polong',
    jarakMeter: 1100,
    jarakTeks: '1,1 km (±5 menit naik motor)',
    hargaBulanan: 500000,
    sistemPembayaran: 'Per bulan, dibayar maksimal tanggal 5 setiap bulannya.',
    biayaTambahan: [
      { item: 'Listrik', status: 'Termasuk', keterangan: 'Termasuk untuk lampu, kipas, HP, & laptop (tanpa AC/kompor listrik)' },
      { item: 'Air', status: 'Termasuk', keterangan: 'Air sumur bor tanpa batas pemakaian' },
      { item: 'WiFi', status: 'Terpisah', keterangan: 'Patungan opsional Rp25.000/bulan jika ingin ikut WiFi' },
      { item: 'Keamanan', status: 'Termasuk', keterangan: 'Tidak ada iuran keamanan tambahan' }
    ],
    foto: [
      { src: 'images/kost-3.jpg', label: 'Kamar hemat (2,8 × 3 m)' }
    ],
    fasilitasUtama: ['Parkir Motor', 'Kipas Angin', 'Listrik Termasuk', 'Dapur Bersama'],
    fasilitasKamar: [
      'Kasur busa + bantal',
      'Meja belajar kayu kecil & bangku',
      'Kipas angin berdiri',
      'Rak buku sederhana & gantungan baju'
    ],
    fasilitasKamarMandi: [
      'Kamar mandi luar (1 KM dipakai bersama 3 kamar)',
      'Kloset jongkok',
      'Bak mandi + ember',
      'Jadwal bersih-bersih bergilir tiap minggu'
    ],
    kondisiAir: 'Air sumur bor cukup lancar. Saat musim kemarau panjang kadang sedikit keruh pada pagi hari, tetapi jernih kembali setelah disaring tandon.',
    sirkulasiUdara: 'Baik — jendela kayu model jalusi menghadap pepohonan rindang sehingga kamar tetap sejuk siang hari.',
    kondisiKos: 'Bangunan 1 lantai sederhana namun terawat, halaman rapi, dan tidak ada rembesan air saat musim hujan.',
    aturan: {
      jamMalam: 'Tidak ada jam malam ketat, tetapi wajib menjaga ketenangan setelah pukul 22.30 WITA agar penghuni lain bisa istirahat.',
      batasBertamu: 'Tamu hanya sesama laki-laki di kamar. Tamu lawan jenis cukup di teras depan maksimal pukul 20.30 WITA.',
      kunjunganPemilik: 'Pemilik tinggal di rumah sebelah; tidak pernah memasuki kamar tanpa permintaan atau persetujuan penghuni.'
    },
    keamanan: 'Lingkungan kampung yang tenang dan warga saling mengenal. Parkir motor beratap di dalam pagar.',
    riwayatBanjir: 'Jalan lorong pernah tergenang setinggi mata kaki saat hujan sangat deras (Desember 2025), namun tidak sampai masuk ke kamar.',
    riwayatPencurian: 'Tidak ada laporan pencurian motor/barang di dalam kost selama 3 tahun terakhir.',
    pemilik: {
      nama: 'Pak Darwis (Nama contoh)',
      whatsapp: '6281200000003',
      teleponTampil: '0812-0000-0003 (Nomor contoh)',
      jadwalSurvei: 'Setiap hari, 08.00 – 19.00 WITA'
    }
  },
  {
    id: 'griya-amanah-eksklusif',
    nama: 'Griya Amanah Eksklusif',
    kategori: 'Putri',
    terverifikasi: true,
    tanggalVerifikasi: '19 Des 2026',
    tanggalPembaruan: '24 Des 2026',
    lokasi: 'Jl. H.M. Yasin Limpo, Samping Gerbang Utama UIN Alauddin, Samata',
    patokan: 'Gedung 2 lantai warna putih-abu, tepat di samping fotokopian kampus',
    jarakMeter: 250,
    jarakTeks: '250 m (±3 menit jalan kaki)',
    hargaBulanan: 1350000,
    sistemPembayaran: 'Per bulan atau per 3 bulan. Pembayaran via transfer bank setelah survei & sepakat.',
    biayaTambahan: [
      { item: 'Listrik', status: 'Terpisah', keterangan: 'Token prabayar masing-masing kamar (1.300 VA)' },
      { item: 'Air', status: 'Termasuk', keterangan: 'Air PDAM + filter air bersih' },
      { item: 'WiFi', status: 'Termasuk', keterangan: 'WiFi fiber cepat 100 Mbps di setiap lantai' },
      { item: 'Keamanan', status: 'Termasuk', keterangan: 'Akses pintu pakai kartu, CCTV 4 titik, & penjaga malam' }
    ],
    foto: [
      { src: 'images/kost-4.jpg', label: 'Kamar eksklusif (3,5 × 4 m)' }
    ],
    fasilitasUtama: ['AC', 'WiFi', 'KM Dalam', 'Parkir Motor'],
    fasilitasKamar: [
      'AC hemat energi + remote',
      'Kasur spring bed ukuran queen',
      'Lemari pakaian 2 pintu + meja kerja',
      'Kulkas mini 1 pintu',
      'Tirai tebal & lampu baca'
    ],
    fasilitasKamarMandi: [
      'Kamar mandi dalam',
      'Kloset duduk',
      'Shower air dingin',
      'Wastafel & rak perlengkapan mandi'
    ],
    kondisiAir: 'Air PDAM dengan filter tambahan — sangat jernih, tidak berbau, dan tekanan air kuat di lantai 1 maupun 2.',
    sirkulasiUdara: 'Baik — memiliki jendela kaca lebar menghadap sisi timur serta exhaust fan di dalam kamar mandi.',
    kondisiKos: 'Bangunan modern terawat sangat baik, cat dan plafon mulus, serta fasilitas bersama dibersihkan setiap minggu.',
    aturan: {
      jamMalam: 'Pintu gerbang dikunci pukul 22.30 WITA. Penghuni tetap memiliki akses kartu untuk masuk jika ada agenda kampus malam.',
      batasBertamu: 'Tamu laki-laki hanya di lobi lantai 1 hingga pukul 20.30 WITA. Tamu perempuan boleh ke kamar maksimal pukul 21.30 WITA.',
      kunjunganPemilik: 'Pemilik/pengelola dilarang masuk kamar tanpa izin tertulis/chat dari penghuni, termasuk saat pembersihan AC.'
    },
    keamanan: 'Sangat baik — berada di jalur utama dekat kampus yang ramai hingga malam, dilengkapi CCTV di gerbang, lorong, dan area parkir.',
    riwayatBanjir: 'Bebas banjir; lantai dasar ditinggikan sekitar 50 cm dari permukaan jalan utama.',
    riwayatPencurian: 'Tidak ada riwayat pencurian sejak bangunan beroperasi tahun 2023.',
    pemilik: {
      nama: 'Ibu Andi Nurhayati (Nama contoh)',
      whatsapp: '6281200000004',
      teleponTampil: '0812-0000-0004 (Nomor contoh)',
      jadwalSurvei: 'Senin – Minggu, 09.00 – 17.30 WITA'
    }
  },
  {
    id: 'cendana-paccinongang',
    nama: 'Kost Cendana Paccinongang',
    kategori: 'Putri',
    terverifikasi: true,
    tanggalVerifikasi: '14 Des 2026',
    tanggalPembaruan: '21 Des 2026',
    lokasi: 'Jl. Paccinongang Raya No. 28, Kec. Somba Opu, Gowa',
    patokan: 'Dekat Pasar Sentral Paccinongang dan pangkalan ojek online',
    jarakMeter: 1800,
    jarakTeks: '1,8 km (±8 menit naik motor)',
    hargaBulanan: 750000,
    sistemPembayaran: 'Per bulan. Tersedia pilihan bayar per 6 bulan (diskon ringan didiskusikan langsung).',
    biayaTambahan: [
      { item: 'Listrik', status: 'Terpisah', keterangan: 'Token prabayar per kamar (900 VA)' },
      { item: 'Air', status: 'Termasuk', keterangan: 'Air PDAM lancar + tandon bersama' },
      { item: 'WiFi', status: 'Termasuk', keterangan: 'WiFi 50 Mbps untuk belajar & kuliah daring' },
      { item: 'Keamanan', status: 'Termasuk', keterangan: 'Pagar terkunci malam & iuran sampah ditanggung pemilik' }
    ],
    foto: [
      { src: 'images/kost-5.jpg', label: 'Kamar terang (3 × 3 m)' }
    ],
    fasilitasUtama: ['WiFi', 'KM Dalam', 'Dapur Bersama', 'Parkir Motor'],
    fasilitasKamar: [
      'Kasur busa tebal single + dipan kayu',
      'Meja belajar menyatu dekat jendela',
      'Lemari kayu 2 pintu',
      'Kipas angin dinding',
      'Ventilasi berteralis aman'
    ],
    fasilitasKamarMandi: [
      'Kamar mandi dalam',
      'Kloset jongkok',
      'Bak mandi keramik & shower genggam',
      'Lantai keramik anti licin'
    ],
    kondisiAir: 'Air PDAM bersih dan jernih. Sesekali aliran mengecil pada jam 17.00–19.00, namun langsung teratasi oleh tandon penampung.',
    sirkulasiUdara: 'Baik — dilengkapi jendela berteralis dan lubang angin atas sehingga cahaya matahari masuk merata.',
    kondisiKos: 'Bangunan cukup terawat, dinding kamar baru dicat ulang, dan area parkir beratap kanopi sehingga motor terlindung.',
    aturan: {
      jamMalam: 'Pukul 22.00 WITA pagar dikunci. Penghuni harap melapor ke pengelola jika akan pulang di atas pukul 22.00 WITA.',
      batasBertamu: 'Tamu pria hanya sampai ruang tamu/teras depan hingga pukul 20.00 WITA. Teman wanita boleh menginap maksimal 1 malam dengan izin pemilik.',
      kunjunganPemilik: 'Pengelola hanya masuk kamar jika diminta atau saat pemeriksaan meteran/perbaikan dengan pendampingan penghuni.'
    },
    keamanan: 'Lingkungan ramai pertokoan dan dekat jalan raya utama, penerangan luar cukup baik, dan area parkir motor berada di halaman dalam.',
    riwayatBanjir: 'Tidak pernah banjir di dalam halaman kost. Jalan raya depan kadang sedikit tergenang tipis saat hujan lebat lalu surut dalam 30 menit.',
    riwayatPencurian: 'Tidak ada laporan pencurian di lingkungan kost dalam 2 tahun terakhir.',
    pemilik: {
      nama: 'Ibu Marwah (Nama contoh)',
      whatsapp: '6281200000005',
      teleponTampil: '0812-0000-0005 (Nomor contoh)',
      jadwalSurvei: 'Setiap hari kecuali Jumat pagi, 13.00 – 17.00 WITA'
    }
  },
  {
    id: 'barokah-macanda',
    nama: 'Kost Barokah Macanda',
    kategori: 'Putra',
    terverifikasi: true,
    tanggalVerifikasi: '16 Des 2026',
    tanggalPembaruan: '23 Des 2026',
    lokasi: 'Jl. Macanda, Lorong Harmoni, Kel. Romang Polong, Gowa',
    patokan: 'Arah barat dari kampus, sekitar 400 m dari jembatan Samata',
    jarakMeter: 850,
    jarakTeks: '850 m (±4 menit naik motor)',
    hargaBulanan: 600000,
    sistemPembayaran: 'Per bulan. Bebas biaya administrasi dan tanpa deposit.',
    biayaTambahan: [
      { item: 'Listrik', status: 'Terpisah', keterangan: 'Token prabayar masing-masing kamar (900 VA)' },
      { item: 'Air', status: 'Termasuk', keterangan: 'Air sumur bor jernih, pompa otomatis' },
      { item: 'WiFi', status: 'Termasuk', keterangan: 'WiFi bersama 50 Mbps' },
      { item: 'Keamanan', status: 'Terpisah', keterangan: 'Iuran kebersihan & keamanan lingkungan Rp10.000/bulan' }
    ],
    foto: [
      { src: 'images/kost-6.jpg', label: 'Kamar minimalis (3 × 3 m)' }
    ],
    fasilitasUtama: ['WiFi', 'Parkir Motor', 'Kipas Angin', 'KM Dalam'],
    fasilitasKamar: [
      'Rangka kasur kayu rendah + kasur busa',
      'Meja belajar lipat/ringkas untuk laptop',
      'Kipas angin dinding',
      'Rak pakaian terbuka yang rapi',
      'Jendela geser menghadap halaman'
    ],
    fasilitasKamarMandi: [
      'Kamar mandi dalam',
      'Kloset jongkok',
      'Bak mandi plastik besar & gayung',
      'Saluran pembuangan lancar'
    ],
    kondisiAir: 'Air sumur bor jernih, tidak berbau besi, dan mengalir deras sepanjang hari.',
    sirkulasiUdara: 'Baik — jendela kaca geser lebar memberi pencahayaan alami dan pertukaran udara yang nyaman.',
    kondisiKos: 'Bangunan bersih dan terawat, kamar mandi tidak licin, serta saluran pembuangan air lancar.',
    aturan: {
      jamMalam: 'Pukul 23.00 WITA pagar ditutup dan digembok; setiap penghuni memegang kunci duplikat pagar.',
      batasBertamu: 'Tamu wanita hanya diperkenankan di ruang tamu luar maksimal pukul 20.30 WITA. Teman kuliah sesama jenis bebas berkunjung hingga pukul 22.00 WITA.',
      kunjunganPemilik: 'Pemilik selalu menghubungi lewat WhatsApp sebelum mengecek fasilitas atau masuk kamar.'
    },
    keamanan: 'Lokasi cukup tenang dan jauh dari kebisingan jalan raya utama. Tetangga sekitar rata-rata keluarga dan sesama mahasiswa.',
    riwayatBanjir: 'Tidak pernah kebanjiran. Tanah area kost berada di kontur yang cukup tinggi.',
    riwayatPencurian: 'Pernah ada laporan kehilangan sandal di teras depan pada awal 2025; pemilik sudah memasang rak sepatu di dekat pintu masing-masing kamar.',
    pemilik: {
      nama: 'Pak Lukman (Nama contoh)',
      whatsapp: '6281200000006',
      teleponTampil: '0812-0000-0006 (Nomor contoh)',
      jadwalSurvei: 'Setiap hari, 09.00 – 18.00 WITA'
    }
  },
  // Simulasi kost yang pemiliknya BELUM terverifikasi — akan otomatis disaring keluar.
  {
    id: 'simulasi-belum-terverifikasi',
    nama: 'Kost Simulasi Belum Verifikasi',
    kategori: 'Campur',
    terverifikasi: false,
    tanggalVerifikasi: null,
    tanggalPembaruan: '01 Des 2026',
    lokasi: 'Alamat simulasi',
    patokan: '-',
    jarakMeter: 600,
    jarakTeks: '600 m',
    hargaBulanan: 550000,
    sistemPembayaran: 'Per bulan',
    biayaTambahan: [],
    foto: [],
    fasilitasUtama: [],
    fasilitasKamar: [],
    fasilitasKamarMandi: [],
    kondisiAir: '-',
    sirkulasiUdara: '-',
    kondisiKos: '-',
    aturan: { jamMalam: '-', batasBertamu: '-', kunjunganPemilik: '-' },
    keamanan: '-',
    riwayatBanjir: '-',
    riwayatPencurian: '-',
    pemilik: { nama: 'Belum terverifikasi', whatsapp: '', teleponTampil: '-', jadwalSurvei: '-' }
  }
];

/**
 * Filter verifikasi (simulasi): hanya kost dengan pemilik terverifikasi yang ditampilkan.
 */
const DAFTAR_KOST_TERVERIFIKASI = DATA_KOST_MENTAH.filter(
  (kost) => kost.terverifikasi === true
);

const CHECKLIST_SURVEI_GRUP = [
  {
    kategori: 'Lokasi & Keamanan Lingkungan',
    items: [
      { id: 'c1', teks: 'Cek jarak sebenarnya dari pintu kost ke gerbang UIN Alauddin Makassar.' },
      { id: 'c2', teks: 'Pastikan penerangan jalan menuju kost cukup terang saat malam hari.' },
      { id: 'c3', teks: 'Periksa kunci pagar, area parkir motor, dan keberadaan CCTV (jika ada).' },
      { id: 'c4', teks: 'Tanyakan riwayat banjir saat hujan deras dan riwayat pencurian sekitar.' }
    ]
  },
  {
    kategori: 'Biaya & Kesepakatan Awal',
    items: [
      { id: 'c5', teks: 'Pastikan harga sewa per bulan dan kapan tanggal jatuh tempo pembayaran.' },
      { id: 'c6', teks: 'Cek apakah listrik, air, WiFi, iuran sampah, & keamanan sudah termasuk atau terpisah.' },
      { id: 'c7', teks: 'Tanyakan apakah ada uang jaminan/deposit dan syarat pengembaliannya.' },
      { id: 'c8', teks: 'Simpan bukti kesepakatan atau kwitansi resmi dari pemilik (bukan perantara).' }
    ]
  },
  {
    kategori: 'Kondisi Kamar & Kamar Mandi',
    items: [
      { id: 'c9', teks: 'Nyalakan keran air: cek kejernihan, bau, dan kekuatan aliran air.' },
      { id: 'c10', teks: 'Periksa plafon, dinding, dan sudut kamar dari bekas bocor atau lembap.' },
      { id: 'c11', teks: 'Buka jendela/ventilasi: pastikan sirkulasi udara lancar dan tidak pengap.' },
      { id: 'c12', teks: 'Tes semua stopkontak, lampu, kipas angin atau AC, serta kunci pintu kamar.' },
      { id: 'c13', teks: 'Cek sinyal HP dan kecepatan WiFi di dalam kamar.' }
    ]
  },
  {
    kategori: 'Aturan & Kenyamanan Tinggal',
    items: [
      { id: 'c14', teks: 'Pahami aturan jam malam dan apakah penghuni diberi kunci pagar sendiri.' },
      { id: 'c15', teks: 'Pastikan batas jam bertamu dan aturan tamu yang menginap.' },
      { id: 'c16', teks: 'Tanyakan aturan kunjungan pemilik ke kamar (wajib dengan izin penghuni).' },
      { id: 'c17', teks: 'Cek kebersihan area bersama (dapur, jemuran, lorong, dan tempat sampah).' }
    ]
  }
];
