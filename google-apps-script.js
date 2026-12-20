/**
 * Google Apps Script — Rekap Otomatis Piloting Cyber Quest: Perisai Warga
 *
 * Cara pakai (2 menit, gratis 100%):
 * 1. Buat Google Sheets baru di Google Drive (mis. "Rekap Piloting Cyber Quest").
 * 2. Klik menu: Ekstensi -> Apps Script.
 * 3. Hapus kode bawaan, lalu tempel seluruh isi file ini.
 * 4. Klik "Terapkan" (Deploy) -> "Deployment baru" -> Jenis: "Aplikasi web" (Web app).
 *    - Jalankan sebagai: "Saya" (Me)
 *    - Yang memiliki akses: "Siapa saja" (Anyone)
 * 5. Salin URL Web App yang muncul, lalu tempel ke `googleSheetsWebhookUrl` di file `config.js`.
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var headers = [
      'Waktu Submit',
      'Nama / Panggilan',
      'Rentang Usia',
      'Status / Aktivitas',
      'Skor Pre-Test (0-100)',
      'Benar Pre-Test',
      'Skor Perisai Simulasi (0-100)',
      'Misi Benar (dari 4)',
      'Skor Post-Test (0-100)',
      'Benar Post-Test',
      'Selisih Skor (Poin)',
      'Kenaikan Relatif (%)',
      'Mudah Dipahami',
      'Tampilan Jelas',
      'Membantu Waspada',
      'Umpan Balik Positif',
      'Saran Responden'
    ];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    }

    var rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(rawBody);

    sheet.appendRow([
      data.submittedAt || new Date().toISOString(),
      data.name || '',
      data.ageGroup || '',
      data.role || '',
      data.preScorePercent || 0,
      data.preCorrect || 0,
      data.shieldScore || 0,
      data.missionsCorrect || 0,
      data.postScorePercent || 0,
      data.postCorrect || 0,
      data.scoreDiff || 0,
      data.relativeGainPercent !== null && data.relativeGainPercent !== undefined ? data.relativeGainPercent : '',
      data.fbUnderstand || '',
      data.fbReadability || '',
      data.fbHelpful || '',
      data.isPositiveFeedback ? 'Ya' : 'Tidak',
      data.suggestion || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
