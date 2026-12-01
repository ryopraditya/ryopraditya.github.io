// Pusat data konten portofolio Ryo Praditya Hendrinata.
// Ubah teks, tautan demo, atau email langsung di file ini tanpa menyentuh struktur HTML/JS.

export const PROFILE = {
  regCode: "STAT-PRT/RPH/2026",
  name: "Ryo Praditya Hendrinata",
  roleTitle: "Pendidik Matematika & Praktisi Pengolahan Data",
  summary:
    "Saya mengajar matematika, membersihkan data mentah, dan membangun sistem untuk pengolahan serta publikasi informasi statistik.",
  domicile: "Provinsi Jambi",
  education: "S-1 Pendidikan Matematika",
  focusTarget: "Statistik Resmi (UU No. 16/1997), GSBPM & Analisis Data",
  email: "ryopraditya0@gmail.com",
  githubUrl: "https://github.com/ryopraditya",
  linkedinUrl: "https://www.linkedin.com/in/ryo-praditya-hendrinata-5a5a71268",
  cvPath: "./assets/CV-Ryo-Praditya.pdf"
};

// Isi angka asli di sini. value: null = item disembunyikan.
export const COUNTERS = [
  { key: "projects", value: 4, suffix: "", label: "Proyek dirilis" },
  { key: "teachingYears", value: 2, suffix: " tahun", label: "Lama mengajar" },
  { key: "students", value: 80, suffix: "+", label: "Siswa dibimbing" },
  { key: "rappsMonths", value: 5, suffix: " bulan", label: "Memakai RAPPS setiap hari" }
];

export const COMPETENCIES = [
  {
    id: "persiapan",
    code: "TUGAS-01 · PERSIAPAN & INSTRUMEN",
    title: "Persiapan & Desain Instrumen Data",
    readiness: "Sudah Praktik di Sistem Digital",
    summary:
      "Merancang formulir pencatatan tervalidasi, menyusun aturan konsistensi input agar bebas salah ketik, dan memetakan definisi variabel sebelum pengumpulan data dimulai.",
    evidences: [
      "Membangun form input nilai tervalidasi pada APD Rapor sehingga data siswa lengkap sebelum dapat dicetak menjadi rapor resmi.",
      "Merancang skema kategori, jadwal, dan kontrol isian pada platform CBT MariMain serta aplikasi harian RAPPS.",
      "Mempelajari fase Specify Needs dan Design pada kerangka Generic Statistical Business Process Model (GSBPM)."
    ],
    tools: ["Desain Instrumen & Form", "Validasi Input", "Definisi Variabel", "GSBPM (Specify & Design)"]
  },
  {
    id: "validasi",
    code: "TUGAS-02 · PEMERIKSAAN & VALIDASI",
    title: "Pemeriksaan, Pembersihan & Kontrol Kualitas Data",
    readiness: "Sudah Praktik di Proyek Nyata",
    summary:
      "Melakukan editing dan cleaning data mentah skala besar: deteksi anomali, penghapusan duplikasi, penstandardisasian kode, serta rekonsiliasi angka lintas sumber.",
    evidences: [
      "Membersihkan dan menggabungkan 653.621 baris CSV mentah menjadi 110.534 formasi unik dalam proyek Dashboard Pantau CPNS Mandiri.",
      "Membangun fitur rekonsiliasi kas pada RAPPS untuk memastikan pencatatan saldo tunai dan digital cocok (selisih Rp 0).",
      "Merancang Simulasi Validasi Data Pencacahan di Lab Statistik (membedakan Hard Edit vs Soft Edit isian responden)."
    ],
    tools: ["Data Cleaning", "Deduplikasi CSV", "Hard & Soft Edit", "Rekonsiliasi Angka"]
  },
  {
    id: "pengolahan",
    code: "TUGAS-03 · PENGOLAHAN & ANALISIS",
    title: "Pengolahan & Analisis Kuantitatif",
    readiness: "Fondasi Matematika Kuat · Terus Diasah",
    summary:
      "Mengagregasi dataset berukuran besar, menghitung indikator pertumbuhan, rasio, dan distribusi antar-wilayah, serta mengotomasi penyajian tabel statistik dengan Python.",
    evidences: [
      "Lulusan S-1 Pendidikan Matematika Universitas Negeri Padang (UNP) dengan penguasaan statistika deskriptif, probabilitas, dan logika deduktif.",
      "Mengolah data terbuka IPM BPS 2023–2024 (Jambi, Tebo, Bungo) dengan Python untuk membandingkan tren kenaikan dan selisih capaian antar-kabupaten.",
      "Menulis skrip Python untuk menghasilkan tabel statistik dan paket soal terstruktur secara otomatis ke format Word dan PDF."
    ],
    tools: ["Python Data Pipeline", "Statistika Deskriptif", "Analisis Tren & Rasio", "Otomasi Tabel"]
  },
  {
    id: "publikasi",
    code: "TUGAS-04 · PUBLIKASI & KERAHASIAAN",
    title: "Publikasi Statistik & Kerahasiaan Data",
    readiness: "Sudah Praktik · Mematuhi UU No. 16/1997",
    summary:
      "Menyajikan ringkasan indikator dalam tabel dan dashboard interaktif serta keluaran PDF terstandar, sambil menjaga kerahasiaan data individu sesuai mandat statistik resmi.",
    evidences: [
      "Menyajikan studi kasus mini IPM Jambi–Tebo–Bungo dalam format ringkas terinspirasi Berita Resmi Statistik (BRS).",
      "Mempublikasikan agregasi ribuan baris data formasi dan tabel PDF resmi dalam bentuk dashboard pencarian yang mudah dibaca.",
      "Menerapkan prinsip kerahasiaan responden (Pasal 21 UU No. 16/1997): seluruh demo publik hanya menampilkan data contoh atau angka agregat."
    ],
    tools: ["Format BRS & Agregasi", "Output PDF Terstandar", "UU No. 16/1997 (Kerahasiaan)", "Satu Data Indonesia"]
  }
];

export const PROJECTS = [
  {
    id: "pantau-cpns",
    code: "STAT-01",
    name: "Pantau CPNS Mandiri",
    stamp: "PENGOLAHAN DATA",
    title: "Membersihkan 653.621 baris CSV mentah menjadi 110.534 formasi unik dan dashboard agregasi",
    desc: "Pipeline pembersihan data dan ekstraksi tabel dari belasan dokumen PDF resmi ke dashboard pencarian dan visualisasi agregat.",
    chips: ["Python", "Ekstraksi PDF", "Dashboard Web"],
    demoUrl: null,
    caseLink: null,
    caseStudy: {
      problem:
        "Data lowongan tersebar di ratusan ribu baris CSV mentah yang berulang serta belasan lampiran PDF resmi instansi yang sulit dicari dan dibandingkan secara agregat.",
      solution:
        "Membangun pipeline Python untuk mengekstrak tabel PDF, menstandardisasi nama instansi/jabatan/pendidikan, menghapus duplikasi dari 653.621 baris menjadi 110.534 formasi unik, lalu menyajikannya dalam dashboard agregasi interaktif.",
      workflow: [
        "1. Pengumpulan & Ekstraksi: Menarik ribuan baris tabel dari dokumen PDF resmi serta file CSV mentah.",
        "2. Pembersihan & Deduplikasi: Menormalisasi ejaan variabel dan menggabungkan 653.621 baris mentah menjadi 110.534 entitas unik.",
        "3. Agregasi Statistik: Menghitung total kebutuhan per instansi, wilayah, dan kualifikasi pendidikan.",
        "4. Publikasi Dashboard: Menyajikan filter cepat dan ringkasan angka agregat yang mudah diakses."
      ],
      impact:
        "Memangkas waktu pencarian formasi dan perbandingan kuota lintas instansi dari hitungan jam menjadi beberapa detik dengan konsistensi angka yang terjaga."
    }
  },
  {
    id: "brs-ipm-jambi",
    code: "STAT-02",
    name: "BRS Mini: IPM Jambi",
    stamp: "DATA TERBUKA BPS",
    title: "Analisis komparasi IPM Provinsi Jambi, Tebo, dan Bungo 2023–2024 ala Berita Resmi Statistik",
    desc: "Mengolah data terbuka BPS metode Long Form SP2020 dengan Python untuk memetakan pertumbuhan dan kesenjangan antar-wilayah.",
    chips: ["Python", "Data Terbuka BPS", "Analisis Tren"],
    demoUrl: null,
    caseLink: null,
    caseStudy: {
      problem:
        "Angka Indeks Pembangunan Manusia (IPM) tingkat provinsi dan kabupaten sering dibaca terpisah-pisah sehingga laju percepatan maupun selisih jarak antardaerah bertetangga tidak langsung terlihat.",
      solution:
        "Mengolah seri data resmi BPS (metode baru Long Form SP2020) untuk Provinsi Jambi, Kab. Tebo, dan Kab. Bungo dengan Python guna menghitung laju kenaikan tahunan dan selisih capaian relatif terhadap provinsi, lalu menuliskannya dalam ringkasan bergaya BRS.",
      workflow: [
        "1. Provinsi Jambi: naik dari 73,73 (2023) ke 74,36 (2024), tumbuh +0,85% (+0,63 poin; berlanjut ke 75,13 pada 2025).",
        "2. Kab. Tebo: naik dari 69,35 (2021) → 71,14 (2022) → 71,99 (2023) → 72,67 (2024), tumbuh +0,94% (+0,68 poin) dan masih berada -1,69 poin di bawah rata-rata Provinsi Jambi.",
        "3. Kab. Bungo: naik dari 73,57 (2023) → 74,44 (2024) → 75,15 (2025), tumbuh +1,18% pada 2024 (+0,08 poin di atas angka Provinsi).",
        "4. Sintesis Ringkas: Meski IPM Tebo masih tertinggal dari Bungo dan rata-rata Provinsi, laju pertumbuhannya pada 2024 (+0,94%) lebih cepat daripada laju Provinsi (+0,85%)."
      ],
      impact:
        "Sumber: Publikasi & rilis resmi BPS Provinsi Jambi, BPS Kab. Tebo, dan BPS Kab. Bungo. Studi kasus ini melatih penyusunan narasi data yang objektif, terukur, dan bebas spekulasi."
    }
  },
  {
    id: "rapps",
    code: "STAT-03",
    name: "RAPPS",
    stamp: "REKONSILIASI",
    title: "Catatan jadwal mengajar, absensi santri, dan rekonsiliasi kas harian berproteksi biometrik",
    desc: "Aplikasi Android harian dengan pengecekan konsistensi saldo (selisih Rp 0), pengingat jadwal, dan layar kunci sidik jari.",
    chips: ["Kotlin", "Jetpack Compose", "Firebase"],
    demoUrl: null,
    caseLink: "#studi-rapps",
    caseStudy: null
  },
  {
    id: "apd-rapor",
    code: "STAT-04",
    name: "APD Rapor",
    stamp: "INSTRUMEN & PDF",
    title: "Dari input nilai tervalidasi ke dokumen rapor PDF siap cetak",
    desc: "Pengajar mengisi nilai lewat form beraturan validasi, lalu sistem menerbitkan dokumen rapor PDF berformat seragam.",
    chips: ["Web App", "PDF Otomatis", "Vercel"],
    demoUrl: "https://apd-rapor.vercel.app",
    caseLink: null,
    caseStudy: {
      problem:
        "Penyusunan rapor bimbingan belajar secara manual di lembar terpisah sering memicu ketidakkonsistenan format, risiko salah ketik nilai, serta sulitnya menelusuri riwayat evaluasi periode sebelumnya.",
      solution:
        "Membangun aplikasi web terpusat dengan formulir input tervalidasi, manajemen data per siswa/periode, hak akses berbasis akun pengajar, dan generator PDF otomatis berformat seragam.",
      workflow: [
        "1. Input Terstruktur: Pengajar memasukkan nilai dan catatan perkembangan pada form tervalidasi.",
        "2. Verifikasi & Standarisasi: Sistem memeriksa kelengkapan variabel sebelum dokumen dapat diterbitkan.",
        "3. Penerbitan PDF Resmi: Cetak otomatis ke tata letak rapor standar tanpa perlu edit manual berulang.",
        "4. Penyimpanan & Kontrol Akses: Riwayat rapor tersimpan rapi per periode dan terlindungi akun pengajar."
      ],
      impact:
        "Memangkas waktu penyusunan rapor berkala secara signifikan, menghilangkan duplikasi file berantakan, dan menjaga kerahasiaan data evaluasi siswa (seluruh tampilan publik memakai data simulasi)."
    }
  }
];

export const OTHER_PROJECTS = [
  {
    code: "STAT-05",
    name: "MariMain",
    demoUrl: "https://mari-main.web.app",
    desc: "Platform kuis kelas, duel edukasi, dan ujian CBT dengan bank soal terklasifikasi per topik."
  },
  {
    code: "STAT-06",
    name: "Generator Soal & Tabel Statistik",
    desc: "Skrip Python yang merakit paket soal matematika dan tabel statistik otomatis ke Word dan PDF."
  },
  {
    code: "STAT-07",
    name: "Ruang Hitung",
    desc: "Pencatat jadwal les, presensi, dan log harian mengajar dalam satu sistem terstruktur."
  }
];

export const LAB_DECISIONS = [
  {
    code: "VALID",
    name: "Lolos Validasi",
    desc: "Isian logis, konsisten antar-variabel, dan wajar tanpa anomali"
  },
  {
    code: "KONFIRMASI",
    name: "Perlu Konfirmasi Lapangan",
    desc: "Anomali atau nilai ekstrem yang mungkin benar (Soft Edit)"
  },
  {
    code: "INKONSISTEN",
    name: "Gagal Aturan Konsistensi",
    desc: "Bertentangan secara logis antar-variabel isian (Hard Edit)"
  }
];

export const LAB_CASES = [
  {
    id: "case-1",
    instrument: "Kuesioner Rumah Tangga · Blok Keterangan Demografi",
    ruleHint: "Cek konsistensi usia vs status perkawinan",
    summary: "Anggota Rumah Tangga #3 tercatat berusia 12 tahun, jenis kelamin Perempuan, dengan status perkawinan: Kawin.",
    correctDecision: "INKONSISTEN",
    ruleCode: "HARD-EDIT · DEM-01",
    explanation:
      "Aturan batas usia minimum dan konsistensi demografi memicu penolakan/pengecekan keras: usia 12 tahun berstatus kawin menyimpang dari kewajaran aturan pencatatan dan wajib dikoreksi atau diverifikasi ketat oleh pengawas."
  },
  {
    id: "case-2",
    instrument: "Survei Sosial Ekonomi · Blok Pengeluaran vs Pendapatan",
    ruleHint: "Cek rasio pengeluaran bulanan terhadap pendapatan",
    summary: "Pengeluaran konsumsi makanan sebulan tercatat Rp 45.000.000, sedangkan total pendapatan rumah tangga Rp 3.200.000 tanpa ada catatan tabungan/bantuan/kiriman.",
    correctDecision: "KONFIRMASI",
    ruleCode: "SOFT-EDIT · EKO-04",
    explanation:
      "Termasuk anomali nilai ekstrem (kemungkinan salah ketik angka nol atau ada sumber penerimaan/transfer yang terlewat dicatat). Statusnya Perlu Konfirmasi Lapangan ke pencacah."
  },
  {
    id: "case-3",
    instrument: "Pendataan Pertanian · Subsektor Perkebunan Rakyat",
    ruleHint: "Cek hubungan komoditas, usia, dan skala pengeluaran",
    summary: "Kepala rumah tangga usia 38 tahun, pekerjaan utama petani karet/sawit dengan luas lahan 2 ha dan pengeluaran rumah tangga Rp 4.100.000 per bulan.",
    correctDecision: "VALID",
    ruleCode: "PASS · AGR-02",
    explanation:
      "Seluruh variabel (usia kerja produktif, komoditas umum wilayah pedesaan Jambi, dan rasio pengeluaran) selaras dan berada dalam rentang kewajaran."
  },
  {
    id: "case-4",
    instrument: "Blok Pendidikan vs Lapangan Pekerjaan",
    ruleHint: "Cek kesesuaian ijazah tertinggi dengan profesi khusus",
    summary: "Responden usia 31 tahun tercatat memiliki ijazah tertinggi Tamat SD/Sederajat, namun isian pekerjaan utamanya adalah Dokter Spesialis Bedah di rumah sakit.",
    correctDecision: "INKONSISTEN",
    ruleCode: "HARD-EDIT · EDU-03",
    explanation:
      "Bertentangan secara logis (Hard Edit): profesi dokter spesialis mensyaratkan pendidikan tinggi profesi/spesialis, tidak mungkin berijazah tertinggi Tamat SD. Kemungkinan salah pilih kode isian."
  },
  {
    id: "case-5",
    instrument: "Kuesioner Perumahan · Blok Kondisi Fisik Bangunan",
    ruleHint: "Cek jumlah penghuni, luas lantai, dan sumber air",
    summary: "Rumah tangga berjumlah 4 jiwa menempati rumah milik sendiri seluas 64 m² dengan sumber air minum utama ledeng/PDAM.",
    correctDecision: "VALID",
    ruleCode: "PASS · PER-01",
    explanation:
      "Luas lantai per kapita (16 m²/jiwa) memenuhi standar kelayakan (> 7,2 m²/jiwa) dan tidak ada kontradiksi antar-pertanyaan."
  },
  {
    id: "case-6",
    instrument: "Kuesioner Individu · Blok Usia & Pendidikan",
    ruleHint: "Cek usia responden vs jenjang ijazah",
    summary: "Anggota rumah tangga tercatat berusia 5 tahun pada tanggal pencacahan, namun kolom pendidikan tertinggi yang ditamatkan terisi Tamat SMA/MA.",
    correctDecision: "INKONSISTEN",
    ruleCode: "HARD-EDIT · DEM-05",
    explanation:
      "Secara logis mustahil (Hard Edit): usia 5 tahun belum dapat menamatkan jenjang SMA. Terjadi kesalahan entry usia atau kesalahan pengisian kolom pendidikan."
  },
  {
    id: "case-7",
    instrument: "Rekapitulasi Blok Daftar Anggota Rumah Tangga (ART)",
    ruleHint: "Cek jumlah total ART vs jumlah baris rincian",
    summary: "Pada halaman depan jumlah ART tercatat 3 orang, namun pada tabel rincian anggota rumah tangga terdapat 5 orang yang terisi lengkap dengan hubungan keluarga.",
    correctDecision: "INKONSISTEN",
    ruleCode: "HARD-EDIT · STR-02",
    explanation:
      "Total kontrol (control total) harus selalu sama persis dengan jumlah baris rincian ART. Ketidaksesuaian ini wajib diperbaiki sebelum data masuk tahap pengolahan."
  },
  {
    id: "case-8",
    instrument: "Pendataan Pertanian · Produksi Tanaman Tahunan",
    ruleHint: "Cek alasan teknis produksi 0 kg",
    summary: "Petani karet melaporkan luas kebun 1,5 ha namun hasil panen selama triwulan terakhir tercatat 0 kg, dengan keterangan catatan lapangan: tanaman baru peremajaan (replanting) usia 1 tahun.",
    correctDecision: "KONFIRMASI",
    ruleCode: "SOFT-EDIT · AGR-07",
    explanation:
      "Secara teknis nilai 0 kg pada kebun karet bisa wajar bila tanaman belum menghasilkan (TBM/replanting), namun tetap memicu Soft Edit agar pengawas/pengolah memverifikasi kesesuaian kode status tanaman (TBM vs TM)."
  }
];

export const LAB_QUIZ = [
  {
    q: "Undang-undang yang menjadi landasan hukum utama penyelenggaraan statistik nasional di Indonesia adalah...",
    options: [
      "UU Nomor 16 Tahun 1997 tentang Statistik",
      "UU Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik",
      "UU Nomor 39 Tahun 2019 tentang Satu Data Indonesia",
      "UU Nomor 43 Tahun 2009 tentang Kearsipan"
    ],
    answer: 0,
    explanation:
      "UU No. 16 Tahun 1997 mengatur jenis statistik (dasar, sektoral, khusus), koordinasi kegiatan statistik, serta hak dan kewajiban penyelenggara dan responden."
  },
  {
    q: "Berdasarkan UU No. 16 Tahun 1997, statistik yang pemanfaatannya ditujukan untuk keperluan yang bersifat luas, baik bagi pemerintah maupun masyarakat, dan diselenggarakan oleh BPS disebut...",
    options: ["Statistik Sektoral", "Statistik Dasar", "Statistik Khusus", "Statistik Administratif"],
    answer: 1,
    explanation:
      "Pasal 1 & 11 UU No. 16/1997 membedakan: Statistik Dasar (oleh BPS untuk keperluan luas), Statistik Sektoral (oleh instansi pemerintah sesuai lingkup tugasnya), dan Statistik Khusus (oleh masyarakat/swasta/perorangan)."
  },
  {
    q: "Regulasi pemerintah yang mengatur tata kelola data untuk menghasilkan data yang akurat, mutakhir, terpadu, dan dapat dipertanggungjawabkan adalah...",
    options: [
      "Perpres Nomor 39 Tahun 2019 tentang Satu Data Indonesia",
      "PP Nomor 28 Tahun 2012 tentang Pelaksanaan Kearsipan",
      "Perpres Nomor 95 Tahun 2018 tentang SPBE saja",
      "Permendagri Nomor 77 Tahun 2020"
    ],
    answer: 0,
    explanation:
      "Perpres No. 39 Tahun 2019 tentang Satu Data Indonesia (SDI) menetapkan empat prinsip utama: Standar Data, Metadata, Interoperabilitas Data, dan Kode Referensi/Data Induk, dengan BPS sebagai Pembina Data Statistik."
  },
  {
    q: "Dalam kerangka GSBPM (Generic Statistical Business Process Model), seluruh proses bisnis produksi statistik resmi dikelompokkan ke dalam berapa fase utama?",
    options: ["4 fase utama", "6 fase utama", "8 fase utama", "12 fase utama"],
    answer: 2,
    explanation:
      "GSBPM terdiri dari 8 fase: Specify Needs (1), Design (2), Build (3), Collect (4), Process (5), Analyse (6), Disseminate (7), dan Evaluate (8)."
  },
  {
    q: "Kegiatan pemeriksaan konsistensi isian kuesioner (editing), pemberian kode baku (coding), dan pembersihan anomali data berada pada fase GSBPM nomor...",
    options: [
      "Fase 2 — Design",
      "Fase 4 — Collect",
      "Fase 5 — Process",
      "Fase 7 — Disseminate"
    ],
    answer: 2,
    explanation:
      "Fase 5 (Process) mencakup integrasi data, klasifikasi dan pengkodean, review & validasi (editing), imputasi, serta penghitungan agregat sebelum masuk ke Fase 6 (Analyse)."
  },
  {
    q: "Berdasarkan Pasal 21 UU No. 16 Tahun 1997, bagaimana kewajiban penyelenggara statistik terhadap data individual responden?",
    options: [
      "Boleh dipublikasikan lengkap beserta nama responden asalkan untuk skripsi",
      "Wajib dijamin kerahasiaannya sehingga data individu tidak boleh diungkap ke pihak luar",
      "Hanya dirahasiakan selama 1 tahun setelah sensus selesai",
      "Boleh dibagikan bebas jika responden tinggal di daerah terpencil"
    ],
    answer: 1,
    explanation:
      "Penyelenggara kegiatan statistik wajib menjamin kerahasiaan keterangan yang diperoleh dari responden (data mikro/individu) dan hanya mempublikasikan data dalam bentuk agregat atau ringkasan statistik."
  },
  {
    q: "Dalam tata kelola Satu Data Indonesia (Perpres 39/2019), peran utama Badan Pusat Statistik (BPS) di tingkat nasional maupun daerah adalah sebagai...",
    options: [
      "Walidata Keuangan Negara",
      "Pembina Data Statistik",
      "Koordinator Pengadaan Barang",
      "Inspektorat Pengawas Proyek"
    ],
    answer: 1,
    explanation:
      "BPS bertugas sebagai Pembina Data Statistik yang menetapkan standar data dan metadata statistik, membina penyelenggaraan statistik sektoral di K/L/Pemda, dan memberikan rekomendasi kegiatan statistik."
  },
  {
    q: "Perbedaan utama antara Hard Edit dan Soft Edit dalam validasi data hasil pencacahan adalah...",
    options: [
      "Hard Edit memeriksa tulisan tangan, Soft Edit memeriksa warna tinta",
      "Hard Edit menolak kesalahan logis yang pasti salah dan wajib diperbaiki, sedangkan Soft Edit menandai anomali/nilai ekstrem yang perlu dikonfirmasi",
      "Hard Edit dilakukan setelah publikasi BRS, Soft Edit sebelum kuesioner dicetak",
      "Keduanya sama-sama langsung menghapus baris data responden tanpa pemeriksaan"
    ],
    answer: 1,
    explanation:
      "Hard Edit menangkap kontradiksi mutlak (misal usia 5 tahun tamat SMA), sedangkan Soft Edit memberi peringatan pada nilai tidak biasa yang secara teori masih mungkin terjadi di lapangan setelah dikonfirmasi."
  }
];

export const TIMELINE = [
  {
    period: "2026 — Sekarang",
    title: "Pengolahan Data Skala Besar & Pendalaman Statistik Resmi (GSBPM)",
    org: "Proyek Mandiri · Persiapan Praktik Pengolahan Statistik",
    detail:
      "Membangun pipeline pembersihan 653.621 baris CSV & ekstraksi PDF, menyusun studi kasus mini IPM BPS Jambi–Tebo–Bungo ala BRS, serta mempelajari UU No. 16/1997, Perpres No. 39/2019 (Satu Data Indonesia), dan 8 fase GSBPM."
  },
  {
    period: "Pengembangan Sistem Digital",
    title: "Merancang & Merawat Aplikasi Pengelolaan Data dan Instrumen Validasi",
    org: "RAPPS · APD Rapor · MariMain · Ruang Hitung",
    detail:
      "Membangun aplikasi web dan Android menggunakan AI-assisted development yang terstruktur: merancang aturan validasi input, fitur rekonsiliasi saldo, ekspor PDF terstandar, dan menjaga keandalan sistem."
  },
  {
    period: "Pengalaman Pendidik & Administrasi Akademik",
    title: "Pengajar Matematika SMP & Pembimbing Belajar (SD–SMA)",
    org: "Ponpes Al Kautsar Al Islamy Tebo & Bimbel APD Private",
    detail:
      "Mengajar secara terjadwal sekaligus mengelola administrasi evaluasi belajar: menyusun instrumen asesmen, merekap daftar hadir, menganalisis capaian nilai 80+ siswa, dan menerbitkan rapor berkala."
  },
  {
    period: "Pendidikan Tinggi",
    title: "Sarjana Pendidikan (S-1) — Pendidikan Matematika",
    org: "Universitas Negeri Padang (UNP) · 2021–2025",
    detail:
      "Membentuk fondasi kuat di statistika deskriptif, probabilitas, analisis data kuantitatif, logika himpunan, serta keterampilan menjelaskan konsep numerik secara runtut dan mudah dipahami."
  }
];

export const LEARNING_BOARD = {
  done: [
    {
      title: "UU No. 16 Tahun 1997 tentang Statistik",
      desc: "Memahami pembagian Statistik Dasar, Sektoral, dan Khusus serta kewajiban menjaga kerahasiaan data individu responden (Pasal 21)."
    },
    {
      title: "Pembersihan & Agregasi Data Nyata (Python)",
      desc: "Mempraktikkan deduplikasi 653.621 baris CSV mentah, ekstraksi tabel PDF, dan analisis deret waktu IPM BPS Jambi–Tebo–Bungo."
    },
    {
      title: "Aturan Validasi Input (Hard Edit & Soft Edit)",
      desc: "Menerapkan pengecekan konsistensi isian pada form web dan merancang simulasi validasi kuesioner pencacahan di Lab Statistik."
    }
  ],
  inProgress: [
    {
      title: "8 Fase GSBPM & Standar Metadata Statistik",
      desc: "Memetakan alur kerja baku dari Specify Needs, Design, Collect, Process, Analyse, hingga Disseminate (publikasi BRS)."
    },
    {
      title: "Perpres No. 39/2019 (Satu Data Indonesia)",
      desc: "Mendalami empat prinsip SDI (Standar Data, Metadata, Interoperabilitas, Kode Referensi) dan peran BPS sebagai Pembina Data Statistik."
    }
  ],
  planned: [
    {
      title: "Otomasi Publikasi Ringkas (BRS Mini Interaktif)",
      desc: "Menambah visualisasi indikator sosial-ekonomi Kabupaten Tebo & Provinsi Jambi langsung dari data terbuka BPS."
    },
    {
      title: "Eksplorasi Survei & Metodologi Sampling Terapan",
      desc: "Memperdalam teknik penarikan sampel, penghitungan sampling error, dan pengendalian kualitas lapangan pencacahan."
    }
  ]
};

export const STUDY_NOTES = [
  {
    q: "Apa hubungan latar belakang Pendidikan Matematika dengan tugas Statistisi?",
    a: "Pendidikan Matematika melatih ketelitian membaca angka, logika konsistensi himpunan (untuk menyusun aturan editing/validasi data), statistika deskriptif, dan kemampuan menerjemahkan tabel atau rasio rumit menjadi narasi yang mudah dipahami publik."
  },
  {
    q: "Mengapa tahap Editing & Cleaning sebelum analisis sangat krusial?",
    a: "Data lapangan dari pencacahan atau penggabungan banyak file mentah sering mengandung duplikasi, salah ketik satuan, atau inkonsistensi antar-variabel (misal usia anak tercatat berstatus kawin). Tanpa Hard Edit dan Soft Edit yang disiplin, hasil agregasi statistik akan bias."
  },
  {
    q: "Mengapa kerahasiaan data individu (Pasal 21 UU 16/1997) harus dijaga ketat?",
    a: "Kepercayaan responden adalah syarat utama agar masyarakat dan pelaku usaha bersedia memberikan jawaban jujur saat sensus atau survei. Karena itu, publikasi statistik resmi selalu disajikan dalam bentuk angka agregat tanpa membuka identitas individu."
  }
];
