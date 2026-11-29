// Pusat data konten portofolio Ryo Praditya Hendrinata.
// Ubah teks, tautan demo, atau email langsung di file ini tanpa menyentuh struktur HTML/JS.

export const PROFILE = {
  regCode: "REG-PRT/RPH/2026",
  name: "Ryo Praditya Hendrinata",
  roleTitle: "Penata Informasi & Sistem Dokumen Digital",
  rotatingRoles: [
    "Lulusan S-1 Pendidikan Matematika",
    "Pengembang Sistem Dokumen Terstruktur",
    "Fokus Tata Kelola Arsip & SRIKANDI"
  ],
  summary:
    "Lulusan S-1 Pendidikan Matematika yang terbiasa merapikan data, menyusun administrasi pendidikan, dan membangun aplikasi untuk memastikan setiap dokumen tercatat rapi, tervalidasi, serta mudah ditemukan kembali.",
  domicile: "Provinsi Jambi",
  education: "S-1 Pendidikan Matematika",
  focusTarget: "Tata Kelola Arsip Dinamis, SRIKANDI & Otomasi Dokumen",
  email: "ryopraditya.contact@example.com", // shortcut: ganti ke email aktif sebelum sebar link publik
  githubUrl: "https://github.com/ryopraditya",
  linkedinUrl: "https://www.linkedin.com/", // shortcut: arahkan ke profil LinkedIn aktif
  cvPath: "#kontak", // shortcut: ganti ke "./CV_Ryo_Praditya_Hendrinata_Arsiparis.pdf" saat PDF siap
  metrics: [
    { value: "6+", label: "Sistem & perkakas digital dibangun untuk kebutuhan nyata" },
    { value: "SD–SMA", label: "Pengalaman mengajar & administrasi akademik (Ponpes & Bimbel)" },
    { value: "100%", label: "Demonstrasi memakai data simulasi demi kerahasiaan informasi" }
  ]
};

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
    id: "apd-rapor",
    code: "ARS-01/DOK",
    featured: true,
    stamp: "UNGGULAN UTAMA",
    title: "APD Rapor — Sistem Manajemen & Penerbitan Dokumen Rapor",
    stack: ["Web App", "Otomasi PDF", "Kontrol Akses Akun", "Vercel"],
    shortDesc:
      "Sistem pengelolaan data hasil belajar yang mengubah pencatatan manual rawan tercecer menjadi alur tervalidasi hingga menghasilkan dokumen rapor PDF resmi siap cetak dan arsip.",
    archiveBridge:
      "Relevansi Kearsipan: Mencerminkan siklus penciptaan naskah resmi—mulai dari standarisasi metadata, validasi isi, pembatasan akses akun, hingga keluaran dokumen siap pemberkasan.",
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
    code: "ARS-02/EDU",
    featured: false,
    stamp: "ARSIP AKTIF",
    title: "MariMain — Platform Evaluasi CBT & Edukasi Interaktif",
    stack: ["Web & Android", "Bank Soal Terklasifikasi", "Rekap Skor"],
    shortDesc:
      "Aplikasi kuis kelas interaktif dan latihan ujian berbasis komputer (CBT) yang mengelola bank soal berdasarkan topik, tingkat kesulitan, dan rekaman sesi pengerjaan.",
    archiveBridge:
      "Relevansi Kearsipan: Menunjukkan penataan repositori item berdasarkan skema klasifikasi topik serta kemampuan merancang sarana sosialisasi/pembinaan yang komunikatif.",
    caseStudy: {
      problem:
        "Latihan soal konvensional sulit dipantau progresnya secara cepat dan bank soal sering tersebar di banyak file dokumen tanpa pengelompokan yang rapi.",
      solution:
        "Menyatukan bank soal terklasifikasi dalam satu platform CBT interaktif lengkap dengan mode latihan mandiri, kuis kelas, dan rekapitulasi hasil instan.",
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
    id: "rapps",
    code: "ARS-03/LOG",
    featured: false,
    stamp: "DIPAKAI HARIAN",
    title: "RAPPS — Pencatatan Rutin, Pengingat Terjadwal & Keamanan Biometrik",
    stack: ["Android Native", "Kotlin", "Firebase", "Biometric Lock"],
    shortDesc:
      "Aplikasi Android pencatatan keuangan pribadi yang dibangun dan dirawat untuk pemakaian harian jangka panjang, dilengkapi pengingat batas waktu otomatis dan kunci sidik jari.",
    archiveBridge:
      "Relevansi Kearsipan: Bukti nyata kedisiplinan pencatatan jangka panjang (traceability), kendali jadwal jatuh tempo selaras konsep retensi aktif/inaktif, serta klasifikasi keamanan akses.",
    caseStudy: {
      problem:
        "Catatan transaksi harian dan jadwal kewajiban rutin yang tersebar di pesan singkat atau catatan lepas sulit ditelusuri kembali dan rawan terlewat batas waktunya.",
      solution:
        "Membangun aplikasi Android native berbahasa Kotlin dengan pencatatan kronologis bertanggal, alarm pengingat yang tetap aktif setelah perangkat dinyalakan ulang, sinkronisasi akun, dan penguncian biometrik.",
      workflow: [
        "1. Registrasi transaksi lengkap dengan atribut waktu, kategori, dan status penyelesaian.",
        "2. Penjadwalan pengingat otomatis untuk item yang masih berstatus aktif.",
        "3. Perubahan status ke selesai/arsip riwayat ketika kewajiban tuntas.",
        "4. Proteksi pembukaan aplikasi menggunakan sensor biometrik pemilik."
      ],
      impact:
        "Digunakan secara konsisten dalam jangka panjang untuk menjaga ketertiban catatan pribadi, sekaligus melatih kebiasaan merawat keandalan sistem dan kerahasiaan data."
    }
  },
  {
    id: "ruang-hitung",
    code: "ARS-04/ADM",
    featured: false,
    stamp: "TERTIB LOG",
    title: "Ruang Hitung — Pengelolaan Jadwal, Presensi & Log Mengajar",
    stack: ["Web App", "Log Harian", "Rekap Administrasi"],
    shortDesc:
      "Perkakas administrasi untuk mencatat jadwal pertemuan, daftar hadir, dan jurnal materi harian sehingga seluruh riwayat kegiatan belajar dapat dipertanggungjawabkan.",
    archiveBridge:
      "Relevansi Kearsipan: Membiasakan pembuatan jejak rekam aktivitas (audit trail) yang akurat dan kronologis sebagai bukti akuntabilitas kerja.",
    caseStudy: {
      problem:
        "Rekap kehadiran dan materi pertemuan dari banyak kelas/kelompok belajar sering tertukar bila dicatat manual tanpa indeks tanggal dan kelas yang seragam.",
      solution:
        "Menyediakan pencatat log pertemuan terstruktur yang mengaitkan jadwal, kehadiran, dan ringkasan materi dalam satu tampilan.",
      workflow: [
        "1. Pemilihan jadwal kelas aktif.",
        "2. Pencatatan presensi dan pokok bahasan pertemuan.",
        "3. Rekapitulasi berkala untuk laporan evaluasi."
      ],
      impact:
        "Menertibkan administrasi pengajaran rutin 5 hari sepekan tanpa catatan yang hilang."
    }
  },
  {
    id: "generator-soal",
    code: "ARS-05/OTO",
    featured: false,
    stamp: "OTOMASI",
    title: "Generator Naskah Dokumen Terstruktur (Python)",
    stack: ["Python", "Templating Dokumen", "Pemrosesan Batch"],
    shortDesc:
      "Skrip otomasi untuk menyusun paket naskah soal dan lembar pembahasan secara konsisten dari sumber data terstruktur tanpa pemformatan manual berulang.",
    archiveBridge:
      "Relevansi Kearsipan: Sangat berguna untuk otomasi pembuatan daftar berkas, kartu kendali, pelabelan boks arsip, maupun rekapitulasi inventaris dokumen.",
    caseStudy: {
      problem:
        "Pembuatan puluhan variasi paket dokumen secara salin-tempel memakan waktu lama dan sering merusak penomoran.",
      solution:
        "Menulis skrip Python untuk membaca bank data terstruktur dan merakit naskah siap pakai secara otomatis dengan penomoran presisi.",
      workflow: [
        "1. Pembacaan sumber data terstruktur.",
        "2. Validasi kelengkapan atribut tiap butir.",
        "3. Ekspor otomatis ke dokumen berformat seragam."
      ],
      impact:
        "Mengurangi kesalahan penomoran manusia dan mempercepat produksi dokumen pembelajaran."
    }
  },
  {
    id: "latihan-casn",
    code: "ARS-06/ASN",
    featured: false,
    stamp: "PERSIAPAN ASN",
    title: "Ruang Latihan Mandiri Seleksi CASN",
    stack: ["Simulasi CAT", "Manajemen Waktu", "Evaluasi Skor"],
    shortDesc:
      "Sarana latihan mandiri materi seleksi kompetensi dasar (TWK, TIU, TKP) untuk memantau kesiapan skor dan ketepatan manajemen waktu pengerjaan.",
    archiveBridge:
      "Relevansi Kearsipan: Menunjukkan keseriusan memahami nilai dasar ASN BerAKHLAK, wawasan kebangsaan, dan ketelitian kerja di bawah batas waktu.",
    caseStudy: {
      problem:
        "Latihan soal tanpa pencatatan riwayat skor per subtes membuat area kelemahan sulit dianalisis secara objektif.",
      solution:
        "Menyusun simulasi latihan berwaktu dengan rekap nilai per kategori soal agar evaluasi belajar berbasis data.",
      workflow: [
        "1. Pengerjaan paket latihan berbatas waktu.",
        "2. Perhitungan skor otomatis sesuai bobot subtes.",
        "3. Analisis topik yang perlu diperkuat."
      ],
      impact:
        "Membantu menjaga ritme belajar harian secara terukur menjelang tahapan seleksi."
    }
  }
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
    title: "Pendalaman Kearsipan Nasional, Aplikasi SRIKANDI & Pengembangan Lab Arsip",
    org: "Belajar Mandiri Terarah · Persiapan Fungsional Arsiparis",
    detail:
      "Mempelajari regulasi kearsipan (UU 43/2009, PP 28/2012, PermenPANRB 1/2023), mendalami empat instrumen pengelolaan arsip dinamis (TND, Klasifikasi, JRA, SKKAAD), serta membangun simulasi klasifikasi berkas UPT Kehutanan."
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
