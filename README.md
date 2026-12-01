# Portofolio — Ryo Praditya Hendrinata, S.Pd.

Situs portofolio statis milik **Ryo Praditya Hendrinata, S.Pd.** (*Pendidik Matematika & Praktisi Pengolahan Data*) dengan gaya visual **Katalog & Lembar Statistik**. Dibangun murni memakai **HTML, CSS, dan ES Modules** tanpa *build step* maupun dependensi berat, dilengkapi mode terang/gelap serta **Lab Statistik** interaktif (Simulasi Validasi Data Pencacahan dan Kuis Statistik Resmi & GSBPM).

---

## Cara Mengedit Konten

Seluruh data utama dipusatkan di [`js/data.js`](js/data.js):

1. **Angka Counter Hero (`COUNTERS`)**
   Edit 4 entri di objek `COUNTERS` pada `js/data.js` (`projects`, `teachingYears`, `students`, `rappsMonths`). Isi `value` dengan angka asli (misal `value: 4`), atau biarkan `value: null` agar item tidak ditampilkan.
2. **Daftar Proyek (`PROJECTS` & `OTHER_PROJECTS`)**
   - `PROJECTS` berisi 4 proyek unggulan di depan (judul berbasis hasil, deskripsi 1 kalimat, tepat 3 `chips`, serta tautan `demoUrl` / `caseLink` / `caseStudy`).
   - `OTHER_PROJECTS` berisi 3 proyek tambahan di dalam bagian **Proyek lainnya**.
   - Untuk tangkapan layar studi kasus **RAPPS**, simpan gambar WebP berdata contoh di folder `assets/` (`rapps-1.webp` s.d. `rapps-3.webp`).
3. **Profil, Tautan Sosial & CV (`PROFILE`)**
   - Ubah `email`, `githubUrl`, dan `linkedinUrl` pada `PROFILE` di `js/data.js` (selama `linkedinUrl` kosong, tombol LinkedIn otomatis disembunyikan).
   - Perbarui `assets/CV-Ryo-Praditya.pdf` dengan berkas CV PDF versi publik.

---

## Menjalankan Lokal & Deploy ke GitHub Pages

1. **Uji Lokal & Cek Otomatis**
   ```bash
   node tests/verify.mjs
   npx serve .
   ```
2. **Deploy ke GitHub Pages**
   ```bash
   git add -A
   git commit -m "Perbarui konten portofolio"
   git push origin main
   ```
   Pastikan di GitHub repository: **Settings → Pages → Source** diset ke **Deploy from a branch** dengan branch `main` dan folder `/ (root)`. Situs akan tayang di `https://ryopraditya.github.io/`.

---

## Catatan Privasi & Data Dummy

Seluruh demonstrasi aplikasi, simulasi kasus pencacahan di **Lab Statistik**, dan tangkapan layar di situs ini menggunakan **data contoh (*dummy*)** serta angka agregat untuk edukasi dan perlindungan privasi (selaras prinsip kerahasiaan data individu Pasal 21 UU No. 16/1997). Jangan pernah mengunggah NIK, nomor telepon pribadi, alamat detail rumah, data nilai asli siswa, atau berkas/APK dengan data keuangan pribadi ke repositori publik ini.
