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

## Fitur Utama
1. **Ramah Masyarakat Awam & Lansia:** Ukuran huruf nyaman dibaca, tombol **Perbesar Teks (A+)** di pojok kanan atas, tombol pilihan besar (`>= 52px`), dan langsung jalan di browser HP tanpa perlu instal aplikasi.
2. **Alur Terpadu 3 Tahap (sesuai Proposal Bab 3.4):**
   - **Pre-Test (6 soal kasus sehari-hari)** untuk mengukur pemahaman awal.
   - **4 Misi Simulasi Layar HP Android Realistis:**
     - Misi 1: Chat WhatsApp file jebakan `Lihat-Foto-Paket.apk` & `Undangan-Pernikahan.apk` (Smishing) + tips Google Play Protect.
     - Misi 2: Panggilan telepon "CS Bank Resmi" palsu + notifikasi SMS kode OTP `482910` (Vishing).
     - Misi 3: Iklan promo diskon 80% di medsos yang memaksa transfer ke rekening pribadi di luar marketplace.
     - Misi 4: Chat WhatsApp kerabat dibajak meminjam uang darurat + **panduan 4 langkah aktifkan PIN Verifikasi Dua Langkah WhatsApp**.
   - **Rekap Skor Perisai Keamanan & Kartu Panduan Galeri HP:** Kartu *"4 Langkah Aman Jaga HP & Rekening"* bisa langsung **diunduh sebagai gambar PNG** (`1080×1350 px`) ke galeri HP dan **dibagikan ke grup WhatsApp keluarga**.
   - **Post-Test (6 soal setara)** + **Kuesioner Umpan Balik** + tampilan langsung perbandingan skor Pre-Test vs Post-Test.
3. **Panel Rekap Piloting Khusus Tim Peneliti:** Tambahkan `?rekap=1` di akhir URL (contoh: `index.html?rekap=1` atau `https://link-web-anda.netlify.app/?rekap=1`) untuk memantau capaian 3 Indikator Keberhasilan Proposal (dilengkapi filter **Sasaran Inti: Usia 30+**), menyalin ringkasan statistik, dan mengunduh data **CSV (Excel)**. Tombol ini sengaja disembunyikan dari halaman warga agar tidak mengganggu responden.

---

## Cara Menjalankan & Demo di Kelas (Pekan 15)
- **Tanpa server (paling cepat):** Cukup klik dua kali file `index.html` di browser Chrome / Edge. Seluruh simulasi dan fitur unduh kartu gambar tetap berjalan normal.
- **Dengan server lokal (opsional):**
  ```powershell
  npx serve .
  ```

---

## Langkah Uji Coba Sebelum Sebar ke 30+ Warga

1. **Tinjau & Bekukan Soal:** Periksa 6 soal Pre-Test dan 6 soal Post-Test di `data.js` bersama Faizal (Scriptwriter). Setelah disepakati, **jangan ubah soal lagi di tengah piloting** agar data 30+ responden tetap sah dibandingkan.
2. **Sambungkan & Uji 1 Kali di Google Sheets:**
   - Buat **Google Sheets** baru di Google Drive (mis. `Rekap Piloting Cyber Quest`).
   - Buka **Ekstensi → Apps Script**, tempel isi `google-apps-script.js`, lalu **Deploy → Web app** (*Execute as: Me*, *Who has access: Anyone*).
   - Salin URL Web App ke `googleSheetsWebhookUrl` di `config.js`.
   - **Wajib uji 1 kali** dari HP sendiri dan pastikan 1 baris data benar-benar masuk ke Google Sheets sebelum link disebar ke grup WA.
3. **Pra-Piloting 3–5 Orang Asli:** Minta 3–5 anggota keluarga/tetangga usia 30–65 tahun mencoba langsung di HP mereka sambil diamati, lalu sebar ke grup WhatsApp warga (target minimal 30 responden).

### Langkah 2: Publikasikan Gratis dalam 1 Menit (Pilih Salah Satu)
- **Netlify Drop (paling cepat, tanpa coding):** Buka `https://app.netlify.com/drop`, lalu seret (*drag & drop*) folder `cyber-quest` ke sana. Anda langsung mendapat link HTTPS siap sebar ke grup WhatsApp!
- **GitHub Pages / Vercel:** Upload isi folder `cyber-quest` ke repositori GitHub, lalu aktifkan GitHub Pages (`Settings → Pages → Branch: main`) atau hubungkan ke Vercel.

---

## Struktur Berkas
- `index.html` — Struktur halaman web semantik & aksesibel.
- `styles.css` — Tata letak responsif mobile-first, kontras tinggi, dan simulasi tampilan ponsel Android.
- `config.js` — Pengaturan judul, target indikator proposal, dan URL Google Sheets.
- `data.js` — Bank soal Pre-Test, 4 Misi Simulasi, Post-Test, Kuesioner, dan 4 Langkah Aman.
- `poster.js` — Generator gambar PNG kartu *"4 Langkah Aman Jaga HP & Rekening"* untuk disimpan ke galeri HP.
- `app.js` — Logika alur kuis, skor Perisai Keamanan, sinkronisasi Google Sheets, dan panel Rekap Piloting + ekspor CSV.
- `google-apps-script.js` — Skrip siap tempel untuk menerima data piloting di Google Sheets.
- `assets/pak-budi-bu-sari.jpg` — Ilustrasi tokoh Pak Budi & Bu Sari.
