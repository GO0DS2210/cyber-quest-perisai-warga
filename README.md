# Cyber Quest: Perisai Warga

**Media Kampanye Kesadaran Keamanan Siber (Mini-Game & Kuis Simulasi Interaktif Berbasis Web)**
Proyek Akhir PjBL — Mata Kuliah Kesadaran Keamanan Siber (2103043117)
Program Studi Teknik Informatika, Fakultas Teknik dan Sains, Universitas Muhammadiyah Purwokerto (2026)

## Tim Penyusun
1. **Bagus Adri Nur Faizin** (2403040158) — Project Leader & Analis Risiko
2. **Faizal Afif Ashari** (2403040140) — Content Creator / Scriptwriter
3. **Raihan Ubaid Nur Fadillah** (2403040119) — Media Designer / Game Developer
4. **Mochammad Fadhil Aprilianto** (2403040136) — QA & Uji Coba Audiens

---

## Tautan Publikasi (GitHub Pages)
- **Halaman Warga:** `https://go0ds2210.github.io/cyber-quest-perisai-warga/`
- **Panel Rekap Peneliti (lokal perangkat):** `https://go0ds2210.github.io/cyber-quest-perisai-warga/?rekap=1`

> **Catatan:** Panel `?rekap=1` hanya membaca data yang tersimpan di `localStorage` perangkat yang sedang dipakai. Rekap gabungan seluruh responden dari HP warga masing-masing tersimpan di **Google Sheets**.

---

## Fitur Utama
1. **Ramah Masyarakat Awam & Lansia:**
   - Tombol **A+ / A-** selalu tersedia di pojok kanan atas header pada setiap layar (pilihan ukuran huruf disimpan otomatis di perangkat), dan juga ditawarkan di form awal.
   - Simpan kemajuan otomatis: jika halaman tertutup atau dimuat ulang di tengah jalan, peserta langsung ditawari **Lanjutkan** atau **Mulai Baru**.
2. **Alur Terpadu 3 Tahap (sesuai Proposal Bab 3.4):**
   - **Pre-Test (6 soal × 4 opsi)** dengan pengacakan urutan opsi otomatis setiap muat ulang.
   - **4 Misi Simulasi Layar HP Android Realistis** *(ramah salah klik: pilih dulu lalu tekan Konfirmasi)*:
     - Misi 1: Chat WhatsApp file jebakan `Lihat-Foto-Paket.apk` & `Undangan-Pernikahan.apk` + tips tautan palsu & Google Play Protect.
     - Misi 2: Panggilan telepon bank palsu + notifikasi SMS kode OTP `482910` (tombol merah tutup telepon bisa diketuk untuk memilih tindakan aman sebelum dikonfirmasi).
     - Misi 3: Iklan promo diskon 80% di medsos yang memaksa transfer ke rekening pribadi di luar aplikasi belanja resmi.
     - Misi 4: Chat WhatsApp kerabat dibajak + tips rahasia kode 6 digit WA & panduan 4 langkah aktifkan PIN Verifikasi Dua Langkah.
   - **Rekap Skor & Kartu Panduan Galeri HP:** Kartu *"4 Langkah Aman Jaga HP & Rekening"* bisa diunduh sebagai gambar PNG (`1080×1350 px`) atau dibagikan ke WhatsApp (bersih tanpa nama maupun skor agar nyaman dibagikan ke grup keluarga).
   - **Post-Test (6 soal setara × 4 opsi)** + **Kuesioner Umpan Balik (3 butir)** + pengingat singkat di layar akhir.
3. **Pengiriman Data Anti-Hilang & Panel Rekap:**
   - Setiap rekaman diberi ID unik dan dikirim ulang otomatis jika sebelumnya terputus jaringan.
   - Panel `?rekap=1` menampilkan kenaikan poin absolut, persentase responden yang skornya naik, jumlah responden dengan skor awal ≥80%, rincian positif per 3 butir kuesioner, filter **Sasaran Inti: Usia 30+**, tombol **Kirim Ulang**, dan ekspor **CSV (Excel)** termasuk skor per butir (`Pre-1..6`, `Post-1..6`).

---

## Cara Menjalankan & Demo di Kelas (Pekan 15)
- **Tanpa server (paling cepat):** Cukup klik dua kali file `index.html` di browser Chrome / Edge. Seluruh simulasi dan fitur unduh kartu gambar tetap berjalan normal.
- **Dengan server lokal (opsional):**
  ```powershell
  npx serve .
  ```

---

## Langkah Uji Coba Sebelum Sebar ke 30+ Warga
1. **Tinjau & Bekukan Soal:** Periksa 6 pasang soal di `data.js` bersama Faizal (cadangan versi sebelumnya ada di `data.backup.js`). Setelah disepakati, **jangan ubah soal di tengah piloting**.
2. **Sambungkan & Uji 1 Kali di Google Sheets:**
   - Buat **Google Sheets** baru di Google Drive (mis. `Rekap Piloting Cyber Quest`).
   - Buka **Ekstensi → Apps Script**, tempel isi `google-apps-script.js`, lalu **Deploy → Web app** (*Execute as: Me*, *Who has access: Anyone*).
   - Salin URL Web App ke `googleSheetsWebhookUrl` di `config.js`, push ke GitHub, lalu **uji 1 kali** dari HP sendiri untuk memastikan baris data masuk.
3. **Pra-Piloting 3–5 Orang Asli:** Minta 3–5 anggota keluarga/tetangga usia 30–65 tahun mencoba langsung di HP mereka, lalu sebar tautan `https://go0ds2210.github.io/cyber-quest-perisai-warga/` ke grup WhatsApp warga.

---

## Struktur Berkas
- `index.html` — Struktur halaman web semantik, tombol A+, meta OpenGraph GitHub Pages, dan `<noscript>`.
- `styles.css` — Tata letak responsif mobile-first, kontras tinggi, dan simulasi tampilan ponsel Android.
- `config.js` — Pengaturan judul, target indikator proposal, kunci penyimpanan, dan URL Google Sheets.
- `data.js` — Bank soal Pre-Test & Post-Test (6×4 opsi), 4 Misi Simulasi, Kuesioner, dan 4 Langkah Aman.
- `data.backup.js` — Cadangan bank soal versi sebelumnya.
- `poster.js` — Generator gambar PNG kartu *"4 Langkah Aman Jaga HP & Rekening"* (nama & skor opsional).
- `app.js` — Logika pengacakan opsi, simpan kemajuan, retry pengiriman Google Sheets, dan panel Rekap Piloting.
- `google-apps-script.js` — Skrip siap tempel untuk Google Sheets (LockService, deduplikasi ID, anti-formula, skor per butir).
- `assets/pak-budi-bu-sari.jpg` — Ilustrasi tokoh Pak Budi & Bu Sari.
