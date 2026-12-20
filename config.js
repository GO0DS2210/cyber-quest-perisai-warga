(function (global) {
  'use strict';

  /**
   * Konfigurasi Cyber Quest: Perisai Warga
   *
   * PERHATIAN SEBELUM PILOTING:
   * Kolom `googleSheetsWebhookUrl` di bawah ini MASIH KOSONG dan WAJIB diisi
   * oleh pemilik proyek sebelum tautan disebar ke warga!
   *
   * Cara mengisi:
   * 1. Buka Google Sheets baru, masuk ke Ekstensi -> Apps Script.
   * 2. Tempel isi file `google-apps-script.js`, lalu Deploy -> Web app (Who has access: Anyone).
   * 3. Tempel URL Web App tersebut ke `googleSheetsWebhookUrl` di bawah ini,
   *    lalu uji 1 kali dan cek apakah 1 baris data masuk ke Google Sheets.
   */
  global.CYBER_QUEST_CONFIG = {
    appTitle: 'Cyber Quest: Perisai Warga',
    slogan: 'Tolak File APK Asing, Rahasiakan OTP, Belanja Pasti Aman!',
    googleSheetsWebhookUrl: 'https://script.google.com/macros/s/AKfycby810x9gCxgXwpLa_WCiDqnBSvScf5RIkms3PtW2yfWJRJLLF64YIbbUnhYEgYu-PMq/exec',
    localStorageKey: 'cyber_quest_piloting_records_v1',
    progressStorageKey: 'cyber_quest_progress_v1',
    textSizeStorageKey: 'cyber_quest_large_text_v1',
    targetMetrics: {
      minRespondents: 30,
      minAbsGainPoints: 20, // Nilai awal usulan — perlu dikonfirmasi tim & dosen
      minGainPercent: 25,
      minPositiveFeedbackPercent: 85
    },
    teamCredit: 'Program Studi Teknik Informatika — Universitas Muhammadiyah Purwokerto (2026)'
  };
})(window);
