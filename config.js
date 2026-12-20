(function (global) {
  'use strict';

  /**
   * Konfigurasi Cyber Quest: Perisai Warga
   *
   * Untuk menyimpan jawaban piloting otomatis dari HP warga ke Google Sheets:
   * 1. Buka Google Sheets baru, masuk ke Ekstensi -> Apps Script.
   * 2. Tempel isi file `google-apps-script.js`, lalu Deploy -> Web app (Who has access: Anyone).
   * 3. Tempel URL Web App tersebut ke properti `googleSheetsWebhookUrl` di bawah ini.
   *
   * Jika masih kosong (""), data tetap tersimpan aman di browser perangkat ini
   * dan bisa diekspor ke CSV lewat menu "Rekap Piloting" di bagian bawah halaman.
   */
  global.CYBER_QUEST_CONFIG = {
    appTitle: 'Cyber Quest: Perisai Warga',
    slogan: 'Tolak File APK Asing, Rahasiakan OTP, Belanja Pasti Aman!',
    googleSheetsWebhookUrl: '',
    localStorageKey: 'cyber_quest_piloting_records_v1',
    targetMetrics: {
      minRespondents: 30,
      minGainPercent: 25,
      minPositiveFeedbackPercent: 85
    },
    teamCredit: 'Program Studi Teknik Informatika — Universitas Muhammadiyah Purwokerto (2026)'
  };
})(window);
