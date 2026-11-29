// Pusat data konten portofolio Ryo Praditya Hendrinata.
// Ubah teks, tautan demo, atau email langsung di file ini tanpa menyentuh struktur HTML/JS.

export const PROFILE = {
  regCode: "REG-PRT/RPH/2026",
  name: "Ryo Praditya Hendrinata",
  roleTitle: "Pendidik Matematika & Pembuat Sistem Digital",
  summary:
    "Saya mengajar matematika dan membangun aplikasi yang merapikan data: dari rapor, kuis, hingga catatan keuangan.",
  domicile: "Provinsi Jambi",
  education: "S-1 Pendidikan Matematika",
  focusTarget: "Tata Kelola Arsip Dinamis, SRIKANDI & Otomasi Dokumen",
  email: "ryopraditya0@gmail.com",
  githubUrl: "https://github.com/ryopraditya",
  linkedinUrl: "", // shortcut: isi URL LinkedIn asli; tombol disembunyikan selama kosong
  cvPath: "./assets/CV-Ryo-Praditya.pdf"
};

// Isi angka asli di sini. value: null = item disembunyikan.
export const COUNTERS = [
  { key: "projects", value: null, suffix: "", label: "Proyek dirilis" },
  { key: "teachingYears", value: null, suffix: " tahun", label: "Lama mengajar" },
  { key: "students", value: null, suffix: "+", label: "Siswa dibimbing" },
  { key: "rappsMonths", value: null, suffix: " bulan", label: "Memakai RAPPS setiap hari" }
];

export const COMPETENCIES = [
  {
    id: "dinamis",
    code: "TUGAS-01 · ARSIP DINAMIS",
    title: "Pengelolaan Arsip Dinamis (Aktif & Inaktif)",
    readiness: "Sudah Praktik Prinsipnya · Mendalami SRIKANDI",
    summary:
      "Menata daur hidup dokumen sejak penciptaan naskah, validasi format, pemberkasan aktif sesuai klasifikasi, hingga pemantauan masa simpan (retensi).",
    evidences: [
      "Membangun APD Rapor: mengubah input nilai mentah menjadi dokumen PDF terstandar yang tersimpan rapi per periode belajar.",
      "Menerapkan pencatatan harian berjangka panjang lengkap dengan penanda tanggal, status, dan pengingat batas waktu otomatis pada aplikasi RAPPS & Ruang Hitung.",
      "Mendalami alur Tata Naskah Dinas Elektronik (TNDE), pemberkasan aktif, dan pemindahan berkas pada ekosistem aplikasi SRIKANDI."
    ],
    tools: ["SRIKANDI (Konsep & Alur)", "Klasifikasi Berkas", "Jadwal Retensi Arsip (JRA)", "Standarisasi PDF"]
  },
  {
    id: "statis",
    code: "TUGAS-02 · ARSIP STATIS & PRESERVASI",
    title: "Pengelolaan & Pelestarian Arsip Bernilai Guna Permanen",
    readiness: "Sedang Mendalami Regulasi ANRI",
    summary:
      "Memahami pemilahan arsip yang memiliki nilai guna kesejarahan/pertanggungjawaban nasional serta langkah alih media dan pencadangan digital.",
    evidences: [
      "Mempelajari prosedur penilaian dan penyerahan arsip statis berdasarkan UU No. 43 Tahun 2009 dan PP No. 28 Tahun 2012.",
      "Terbiasa mengelola struktur penyimpanan cloud (Firebase) dan ekspor berkas terstruktur agar rekaman penting tetap utuh lintas perangkat.",
      "Menyusun simulasi penentuan nasib akhir arsip (Musnah vs Permanen) pada modul kuis di Lab Arsip."
    ],
    tools: ["UU No. 43/2009", "PP No. 28/2012", "Alih Media Digital", "Backup Terstruktur"]
  },
  {
    id: "pembinaan",
    code: "TUGAS-03 · PEMBINAAN KEARSIPAN",
    title: "Sosialisasi, Pendampingan & Edukasi Unit Pengolah",
    readiness: "Siap Praktik (Fondasi Mengajar Kuat)",
    summary:
      "Arsiparis tidak hanya bekerja di ruang simpan, tetapi juga membimbing unit kerja lain agar tertib memberkaskan surat dan dokumen. Di sinilah latar belakang pendidik memberi nilai tambah langsung.",
    evidences: [
      "Pengalaman mengajar Matematika tingkat SMP di Pondok Pesantren Al Kautsar Al Islamy serta bimbingan belajar jenjang SD–SMA.",
      "Terbiasa menerjemahkan aturan atau rumus yang rumit menjadi panduan langkah-demi-langkah yang mudah dipahami rekan kerja maupun peserta didik.",
      "Merancang media evaluasi interaktif (MariMain & Lab Arsip) agar sosialisasi aturan tidak terasa kaku."
    ],
    tools: ["Komunikasi Teknis", "Pendampingan Pengguna", "Penyusunan Panduan", "Evaluasi Pemahaman"]
  },
  {
    id: "informasi",
    code: "TUGAS-04 · PENGOLAHAN & AKSES INFORMASI",
    title: "Indeksasi Metadata, Temu Kembali & Keamanan Akses",
    readiness: "Sudah Praktik di Sistem Digital",
    summary:
      "Menyusun atribut metadata dan pembatasan hak akses sehingga arsip yang dibutuhkan dapat ditemukan dalam hitungan detik namun tetap terlindungi dari akses tanpa hak.",
    evidences: [
      "Menerapkan autentikasi pengguna dan pembatasan akses berbasis akun pada APD Rapor agar data peserta didik tidak terbuka sembarangan.",
      "Mengimplementasikan layar kunci biometrik (sidik jari) pada RAPPS sebagai lapisan pelindungan informasi sensitif.",
      "Mengotomasi penyusunan dokumen berulang menggunakan Python agar penomoran dan struktur naskah konsisten."
    ],
    tools: ["Indeksasi Metadata", "Kontrol Hak Akses", "Python Otomasi", "Pelindungan Data"]
  }
];

export const PROJECTS = [
  {
    id: "rapps",
    code: "ARS-01",
    name: "RAPPS",
    stamp: "DIPAKAI HARIAN",
    title: "Catatan keuangan harian yang aman dengan kunci biometrik dan pengingat jatuh tempo",
    desc: "Aplikasi Android yang saya bangun dan pakai sendiri untuk mencatat transaksi, memantau tagihan, dan mengingatkan jatuh tempo.",
    chips: ["Kotlin", "Jetpack Compose", "Firebase"],
    demoUrl: null,
    caseLink: "#studi-rapps",
    caseStudy: null
  },
  {
    id: "apd-rapor",
    code: "ARS-02",
    name: "APD Rapor",
    stamp: "DOKUMEN RESMI",
    title: "Dari input nilai manual ke rapor PDF siap cetak",
    desc: "Pengajar mengisi nilai lewat form yang divalidasi, lalu sistem menerbitkan rapor PDF dengan format seragam.",
    chips: ["Web App", "PDF Otomatis", "Vercel"],
    demoUrl: "https://apd-rapor.vercel.app",
    caseLink: null,
    caseStudy: {
      problem:
        "Penyusunan rapor bimbingan belajar secara manual di lembar terpisah sering memicu ketidakkonsistenan format, risiko salah ketik nilai, serta sulitnya menelusuri arsip rapor periode sebelumnya.",
      solution:
        "Membangun aplikasi web terpusat dengan formulir input tervalidasi, manajemen data per siswa/periode, hak akses berbasis akun pengajar, dan generator PDF otomatis berformat seragam.",
      workflow: [
        "1. Penciptaan & Input Terstruktur: Pengajar memasukkan nilai dan catatan perkembangan pada form tervalidasi.",
        "2. Verifikasi & Standarisasi: Sistem memeriksa kelengkapan atribut sebelum dokumen dapat diterbitkan.",
        "3. Penerbitan PDF Resmi: Cetak otomatis ke tata letak rapor standar tanpa perlu edit manual berulang.",
        "4. Penyimpanan & Temu Kembali: Riwayat rapor tersimpan rapi per periode dan mudah dicari saat dibutuhkan."
      ],
      impact:
        "Memangkas waktu penyusunan rapor berkala secara signifikan, menghilangkan duplikasi file berantakan, dan menjaga kerahasiaan data evaluasi siswa (seluruh tampilan publik memakai data simulasi)."
    }
  },
  {
    id: "marimain",
    code: "ARS-03",
    name: "MariMain",
    stamp: "EDUKASI",
    title: "Belajar lewat kuis, duel, dan ujian CBT dalam satu platform",
    desc: "Bank soal disusun per topik dan dipakai untuk kuis kelas, duel antarsiswa, dan latihan ujian mandiri.",
    chips: ["Web App", "Android", "Firebase"],
    demoUrl: "https://mari-main.web.app",
    caseLink: null,
    caseStudy: {
      problem:
        "Latihan soal konvensional sulit dipantau progresnya secara cepat dan bank soal sering tersebar di banyak file dokumen tanpa pengelompokan yang rapi.",
      solution:
        "Menyatukan bank soal per topik dalam satu platform dengan mode kuis kelas, duel edukasi, dan ujian CBT mandiri, lengkap dengan rekap hasil instan.",
      workflow: [
        "1. Pengkodean paket soal per mata pelajaran dan subtopik.",
        "2. Penyajian sesi evaluasi terjadwal dengan perhitungan waktu otomatis.",
        "3. Pencatatan riwayat hasil evaluasi untuk pemantauan pemahaman."
      ],
      impact:
        "Memudahkan pengelolaan ratusan butir soal dan meningkatkan keterlibatan peserta didik saat sesi evaluasi."
    }
  },
  {
    id: "generator-soal",
    code: "ARS-04",
    name: "Generator Soal",
    stamp: "OTOMASI",
    title: "Penyusunan soal matematika dan tabel statistik otomatis ke Word dan PDF",
    desc: "Skrip Python yang merakit paket soal, pembahasan, dan tabel statistik dari data terstruktur, tanpa format manual berulang.",
    chips: ["Python", "Word", "PDF"],
    demoUrl: null,
    caseLink: null,
    caseStudy: {
      problem:
        "Menyusun puluhan paket soal dan tabel statistik dengan salin-tempel memakan waktu dan sering merusak penomoran.",
      solution:
        "Skrip Python membaca bank soal dan data terstruktur, lalu merakit dokumen Word dan PDF siap pakai dengan penomoran yang konsisten.",
      workflow: [
        "1. Membaca bank soal dan data statistik terstruktur.",
        "2. Memeriksa kelengkapan tiap butir soal.",
        "3. Menyusun tabel statistik secara otomatis.",
        "4. Mengekspor ke Word dan PDF dengan format seragam."
      ],
      impact: "Produksi paket soal lebih cepat dan kesalahan penomoran berkurang."
    }
  }
];

export const OTHER_PROJECTS = [
  { code: "ARS-05", name: "Ruang Hitung", desc: "Pencatat jadwal les, presensi, dan log harian mengajar dalam satu tempat." },
  { code: "ARS-06", name: "Platform Latihan CPNS/CASN", desc: "Latihan soal TWK, TIU, dan TKP berbatas waktu dengan rekap skor per subtes." },
  { code: "ARS-07", name: "MariMain Couple", desc: "Proyek sampingan dari MariMain berupa permainan kuis untuk dimainkan berdua." }
];

export const LAB_BUCKETS = [
  { code: "KP", name: "Kepegawaian", desc: "Mutasi, SK pegawai, cuti, presensi, pembinaan SDM" },
  { code: "KU", name: "Keuangan", desc: "Anggaran, SPJ, bukti bayar, pertanggungjawaban belanja" },
  { code: "DAS", name: "Teknis DAS & RHL", desc: "Rehabilitasi hutan/lahan, peta DAS, bibit, konservasi" },
  { code: "PR", name: "Perencanaan & TU", desc: "Laporan kinerja, persuratan, SRIKANDI, kerumahtanggaan" },
  { code: "HK", name: "Hukum & Kerja Sama", desc: "Peraturan, SK penetapan normatif, MoU/PKS kelompok tani" }
];

export const LAB_DOCUMENTS = [
  {
    id: "doc-1",
    origin: "Seksi Program & Evaluasi · UPT Kehutanan",
    security: "Biasa",
    title: "Berita Acara Penanaman Bibit Rehabilitasi Hutan dan Lahan (RHL) Sub-DAS Batanghari",
    correctBucket: "DAS",
    sampleCode: "DAS.02.01",
    retentionNote: "Ilustrasi JRA: Aktif 2 tahun setelah kegiatan diaudit/selesai, Inaktif 3 tahun (tinjau nilai guna teknis/statis)."
  },
  {
    id: "doc-2",
    origin: "Subbagian Tata Usaha",
    security: "Terbatas",
    title: "Berkas Usulan Kenaikan Pangkat & Salinan SK Pegawai Fungsional Balai",
    correctBucket: "KP",
    sampleCode: "KP.03.02",
    retentionNote: "Ilustrasi JRA: Masuk berkas perseorangan pegawai (aktif selama pegawai bertugas, retensi panjang sesuai JRA Kepegawaian ANRI/BKN)."
  },
  {
    id: "doc-3",
    origin: "Bendahara Pengeluaran · Subbagian TU",
    security: "Terbatas",
    title: "SPJ Perjalanan Dinas Monitoring Lapangan Beserta Kwitansi & Bukti Transportasi",
    correctBucket: "KU",
    sampleCode: "KU.04.01",
    retentionNote: "Ilustrasi JRA: Aktif 2 tahun setelah UU Pertanggungjawaban APBN disahkan, Inaktif 8 tahun (arsip keuangan negara)."
  },
  {
    id: "doc-4",
    origin: "Bidang Teknis & Pemberdayaan Masyarakat",
    security: "Biasa",
    title: "Naskah Perjanjian Kerja Sama (PKS) Pendampingan Kelompok Tani Hutan (KTH)",
    correctBucket: "HK",
    sampleCode: "HK.05.01",
    retentionNote: "Ilustrasi JRA: Aktif selama perjanjian berlaku + 1 tahun, Inaktif 4 tahun; diperiksa potensi nilai guna hukumnya."
  },
  {
    id: "doc-5",
    origin: "Unit Kearsipan · Subbagian TU",
    security: "Biasa",
    title: "Nota Dinas Penerapan Pemberkasan Naskah Elektronik pada Aplikasi SRIKANDI",
    correctBucket: "PR",
    sampleCode: "PR.06.03",
    retentionNote: "Ilustrasi JRA: Arsip ketatausahaan/kearsipan internal; aktif 1 tahun berjalan, inaktif 2 tahun."
  },
  {
    id: "doc-6",
    origin: "Tim Pemetaan & Hidrologi",
    security: "Biasa",
    title: "Peta Tematik Lahan Kritis dan Rencana Teknik Rehabilitasi Hutan Tahunan",
    correctBucket: "DAS",
    sampleCode: "DAS.01.02",
    retentionNote: "Ilustrasi JRA: Arsip kartografis/teknis pokok sering memiliki nilai guna sekunder tinggi (kandidat dinilai untuk arsip statis)."
  },
  {
    id: "doc-7",
    origin: "Subbagian Tata Usaha",
    security: "Biasa",
    title: "Laporan Capaian Kinerja Triwulan III Balai & Evaluasi Serapan Program",
    correctBucket: "PR",
    sampleCode: "PR.04.02",
    retentionNote: "Ilustrasi JRA: Aktif 2 tahun, Inaktif 3 tahun; Laporan Tahunan induk umumnya memiliki bobot retensi lebih tinggi dari laporan triwulan."
  },
  {
    id: "doc-8",
    origin: "Administrasi Kepegawaian · Subbagian TU",
    security: "Biasa",
    title: "Rekapitulasi Daftar Hadir Bulanan & Surat Izin Cuti Tahunan ASN",
    correctBucket: "KP",
    sampleCode: "KP.06.01",
    retentionNote: "Ilustrasi JRA: Aktif 1 tahun setelah tahun anggaran berakhir, Inaktif 2 tahun, nasib akhir umumnya Musnah setelah prosedur penilaian."
  }
];

export const LAB_QUIZ = [
  {
    q: "Undang-undang yang menjadi payung hukum utama penyelenggaraan kearsipan nasional di Indonesia adalah...",
    options: [
      "UU Nomor 43 Tahun 2009 tentang Kearsipan",
      "UU Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik",
      "UU Nomor 7 Tahun 1971 tentang Ketentuan-Ketentuan Pokok Kearsipan",
      "UU Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara"
    ],
    answer: 0,
    explanation:
      "UU No. 43 Tahun 2009 menggantikan UU No. 7 Tahun 1971 sebagai dasar hukum kearsipan modern di Indonesia, dijabarkan lebih lanjut melalui PP No. 28 Tahun 2012."
  },
  {
    q: "Apa pembeda utama antara Arsip Aktif dan Arsip Inaktif di dalam kelompok Arsip Dinamis?",
    options: [
      "Arsip aktif berbentuk kertas, sedangkan arsip inaktif berbentuk file PDF",
      "Arsip aktif frekuensi penggunaannya masih tinggi di unit pengolah, sedangkan arsip inaktif frekuensi penggunaannya telah menurun",
      "Arsip aktif disimpan di ANRI, sedangkan arsip inaktif disimpan di gudang pihak ketiga",
      "Arsip aktif boleh dimusnahkan kapan saja tanpa jadwal retensi"
    ],
    answer: 1,
    explanation:
      "Sesuai UU 43/2009, arsip dinamis terbagi menjadi arsip vital, arsip aktif (frekuensi penggunaan tinggi/terus-menerus di unit pengolah), dan arsip inaktif (frekuensi penggunaan telah menurun dan dipindahkan ke unit kearsipan)."
  },
  {
    q: "Dalam ekosistem pemerintahan digital (SPBE), aplikasi umum bidang kearsipan dinamis yang digunakan kementerian/lembaga dan pemda secara terintegrasi adalah...",
    options: ["SIKD Klasik", "SRIKANDI", "SIMPEG Nasional", "SAKTI Kemenkeu"],
    answer: 1,
    explanation:
      "SRIKANDI (Sistem Informasi Kearsipan Dinamis Terintegrasi) merupakan aplikasi umum SPBE untuk penciptaan naskah dinas elektronik, verifikasi, TTE BSrE, pemberkasan, hingga penyusutan arsip."
  },
  {
    q: "Instrumen kearsipan yang memuat jangka waktu penyimpanan minimal suatu jenis arsip (aktif & inaktif) beserta keterangan nasib akhirnya (musnah/permanen) disebut...",
    options: [
      "Daftar Ikhtisar Arsip",
      "Klasifikasi Keamanan dan Akses Arsip",
      "Jadwal Retensi Arsip (JRA)",
      "Tata Naskah Dinas (TND)"
    ],
    answer: 2,
    explanation:
      "Empat instrumen pokok pengelolaan arsip dinamis adalah Tata Naskah Dinas, Klasifikasi Arsip, Jadwal Retensi Arsip (JRA), serta Sistem Klasifikasi Keamanan dan Akses Arsip Dinamis (SKKAAD)."
  },
  {
    q: "Tiga kegiatan utama yang termasuk dalam prosedur Penyusutan Arsip oleh pencipta arsip adalah...",
    options: [
      "Pencetakan surat, penomoran surat, dan pengiriman kurir",
      "Pemindahan arsip inaktif, pemusnahan arsip yang habis retensinya & tak bernilai guna, serta penyerahan arsip statis ke lembaga kearsipan",
      "Penghapusan file komputer secara langsung setiap akhir bulan oleh masing-masing staf",
      "Peminjaman berkas, penggandaan berkas, dan penjilidan ulang"
    ],
    answer: 1,
    explanation:
      "Pasal 49 UU 43/2009 menegaskan bahwa penyusutan arsip meliputi: (1) pemindahan arsip inaktif dari unit pengolah ke unit kearsipan, (2) pemusnahan arsip sesuai ketentuan, dan (3) penyerahan arsip statis oleh pencipta arsip kepada lembaga kearsipan."
  },
  {
    q: "Pada lingkungan Balai / UPT Kementerian, pemindahan arsip inaktif umumnya dilakukan dari...",
    options: [
      "Subbagian Tata Usaha ke Seksi Teknis",
      "Seksi/Bidang Teknis (Unit Pengolah) ke Unit Kearsipan pada Subbagian Tata Usaha",
      "ANRI langsung ke Kelompok Tani Hutan",
      "Unit Pengolah langsung ke tempat pembakaran sampah tanpa berita acara"
    ],
    answer: 1,
    explanation:
      "Seksi atau bidang operasional bertindak sebagai Unit Pengolah (mengelola arsip aktif), sedangkan fungsi Unit Kearsipan pada tingkat UPT umumnya dijalankan oleh Subbagian Tata Usaha (mengelola arsip inaktif UPT)."
  },
  {
    q: "Arsip yang keberadaannya merupakan persyaratan dasar bagi kelangsungan operasional pencipta arsip, tidak dapat diperbarui, dan tidak tergantikan apabila rusak atau hilang disebut...",
    options: ["Arsip Vital", "Arsip Tembusan", "Arsip Duplikasi Harian", "Arsip Ephemera"],
    answer: 0,
    explanation:
      "Arsip Vital (misalnya sertifikat aset tanah kantor, peta batas kawasan asli penetapan, atau dokumen hak hukum utama) wajib dilindungi melalui program pelindungan dan penyelamatan arsip vital."
  },
  {
    q: "Agar naskah dinas elektronik yang diterbitkan melalui SRIKANDI memiliki kekuatan hukum dan autentisitas yang sah, penandatanganannya menggunakan...",
    options: [
      "Gambar tanda tangan hasil scan kamera HP yang ditempel di Word",
      "Tanda Tangan Elektronik (TTE) tersertifikasi dari BSrE BSSN",
      "Ketikan nama terang saja tanpa verifikasi sistem",
      "Stempel basah di atas layar monitor"
    ],
    answer: 1,
    explanation:
      "SRIKANDI terintegrasi dengan Balai Sertifikasi Elektronik (BSrE) BSSN untuk menjamin autentisitas, keutuhan (integritas), dan nir-sangkal (non-repudiation) naskah dinas elektronik."
  }
];

export const TIMELINE = [
  {
    period: "2026 — Sekarang",
    title: "Belajar Kearsipan & Dokumen Digital",
    org: "Belajar mandiri",
    detail:
      "Mempelajari UU No. 43/2009, PP No. 28/2012, instrumen arsip dinamis (tata naskah, klasifikasi, JRA, klasifikasi akses), dan alur kerja SRIKANDI. Lab Arsip di situs ini adalah latihannya."
  },
  {
    period: "Pengembangan Sistem Digital",
    title: "Merancang & Merawat Aplikasi Pengelolaan Dokumen dan Pencatatan",
    org: "APD Rapor · MariMain · RAPPS · Ruang Hitung",
    detail:
      "Membangun berbagai perkakas web dan Android menggunakan pendekatan AI-assisted engineering yang terukur: mulai dari perancangan skema data, validasi aturan bisnis, pengujian langsung di lapangan, hingga perawatan jangka panjang."
  },
  {
    period: "Pengalaman Pendidik & Administrasi Akademik",
    title: "Pengajar Matematika SMP & Pembimbing Belajar (SD–SMA)",
    org: "Ponpes Al Kautsar Al Islamy & Bimbingan Belajar Privat",
    detail:
      "Mengajar secara terjadwal sekaligus mengelola administrasi pembelajaran: penyusunan perangkat ajar, rekapitulasi daftar hadir, bank soal evaluasi, pengolahan nilai, hingga pelaporan rapor secara tertib."
  },
  {
    period: "Pendidikan Tinggi",
    title: "Sarjana Pendidikan (S-1) — Pendidikan Matematika",
    org: "Perguruan Tinggi Terakreditasi",
    detail:
      "Membentuk fondasi berpikir deduktif, logika himpunan & klasifikasi, statistika deskriptif, ketelitian pengolahan angka, serta kemampuan mengomunikasikan konsep secara sistematis."
  }
];

export const LEARNING_BOARD = {
  done: [
    {
      title: "UU No. 43 Tahun 2009 & PP No. 28 Tahun 2012",
      desc: "Memetakan perbedaan arsip dinamis (vital, aktif, inaktif) dan arsip statis, serta peran Unit Pengolah vs Unit Kearsipan."
    },
    {
      title: "Empat Instrumen Pokok Arsip Dinamis",
      desc: "Memahami keterkaitan Tata Naskah Dinas, Klasifikasi Arsip, Jadwal Retensi Arsip (JRA), dan Klasifikasi Keamanan/Akses."
    },
    {
      title: "Prinsip Kerahasiaan & Pelindungan Data",
      desc: "Menerapkan sanitasi data simulasi dan kontrol akses pada seluruh proyek portofolio."
    }
  ],
  inProgress: [
    {
      title: "Alur Kerja Aplikasi SRIKANDI v3",
      desc: "Mempelajari pembuatan konsep naskah, verifikasi berjenjang, TTE BSrE, registrasi surat masuk, pemberkasan aktif, dan pemindahan arsip."
    },
    {
      title: "Pola Klasifikasi & Arsip Teknis Kehutanan",
      desc: "Mengenal ragam dokumen ketatausahaan balai (KP, KU, PR, HK) serta dokumen teknis pengelolaan DAS, RHL, dan konservasi."
    }
  ],
  planned: [
    {
      title: "MOOC / Pelatihan Dasar Kearsipan Terbuka",
      desc: "Mengikuti kelas daring pengantar kearsipan dan manajemen dokumen elektronik sebagai penguatan kompetensi formal."
    },
    {
      title: "Prototipe Mini E-Arsip Inaktif UPT",
      desc: "Membangun aplikasi daftar arsip inaktif dengan fitur pencarian nomor boks, filter JRA otomatis, dan cetak Berita Acara Pemindahan."
    }
  ]
};

export const STUDY_NOTES = [
  {
    q: "Mengapa Arsiparis di UPT/Balai harus memahami tugas pokok unit teknisnya?",
    a: "Karena arsip tercipta dari pelaksanaan fungsi nyata organisasi. Di UPT Kehutanan seperti BPDAS atau Balai Taman Nasional, arsip tidak hanya berupa surat undangan dan SPJ keuangan, tetapi juga Berita Acara RHL, peta tematik DAS, dan PKS Kelompok Tani Hutan yang memiliki masa retensi serta nilai guna berbeda."
  },
  {
    q: "Apa hubungan logika Matematika dengan Klasifikasi Arsip?",
    a: "Dalam matematika, himpunan yang baik bersifat saling lepas (mutually exclusive) dan mencakup seluruh anggota (collectively exhaustive). Prinsip yang sama dipakai saat menata skema klasifikasi berkas agar satu surat memiliki tempat pemberkasan yang pasti dan tidak membingungkan saat dicari kembali."
  },
  {
    q: "Mengapa pemusnahan arsip tidak boleh dilakukan sembarangan meski gudang penuh?",
    a: "Pemusnahan arsip negara wajib mengacu pada Jadwal Retensi Arsip (JRA), melalui pembentukan panitia penilai, pembuatan Daftar Arsip Usul Musnah, persetujuan tertulis sesuai kewenangan/ANRI, dan dituangkan dalam Berita Acara Pemusnahan. Tanpa prosedur ini, ada risiko hukum dan hilangnya bukti akuntabilitas."
  }
];
