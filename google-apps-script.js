/**
 * Google Apps Script — Rekap Otomatis Piloting Cyber Quest: Perisai Warga
 * Dilengkapi: LockService (anti-tabrakan), deduplikasi ID Rekaman,
 * sanitasi formula spreadsheet (=, +, -, @), dan skor per-butir (Pre-1..N, Post-1..N).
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

function sanitizeCell(value) {
  var str = value === null || value === undefined ? '' : String(value);
  if (/^[=+\-@]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(rawBody);

    var preItems = Array.isArray(data.preItems) ? data.preItems : [];
    var postItems = Array.isArray(data.postItems) ? data.postItems : [];
    var itemCount = Math.max(preItems.length, postItems.length, 6);

    var headers = [
      'ID Rekaman',
      'Waktu Submit',
      'Nama / Inisial',
      'Rentang Usia',
      'Status / Aktivitas',
      'Skor Pre-Test (0-100)',
      'Benar Pre-Test',
      'Skor Perisai Simulasi (0-100)',
      'Misi Benar (dari 4)',
      'Skor Post-Test (0-100)',
      'Benar Post-Test',
      'Kenaikan Absolut (Poin)',
      'Kenaikan Relatif (%)',
      'Mudah Dipahami',
      'Tampilan Jelas',
      'Membantu Waspada',
      'Semua 3 Butir Positif',
      'Saran Responden'
    ];

    for (var p = 1; p <= itemCount; p++) {
      headers.push('Pre-' + p);
    }
    for (var q = 1; q <= itemCount; q++) {
      headers.push('Post-' + q);
    }

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    }

    // Deduplikasi berdasarkan ID Rekaman (kolom A)
    var recordId = data.id ? String(data.id) : '';
    if (recordId && sheet.getLastRow() > 1) {
      var existingIds = sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getValues();
      for (var r = 0; r < existingIds.length; r++) {
        if (String(existingIds[r][0]) === recordId) {
          return ContentService
            .createTextOutput(JSON.stringify({ status: 'duplicate_ignored', id: recordId }))
            .setMimeType(ContentService.MimeType.JSON);
        }
      }
    }

    var row = [
      recordId,
      data.submittedAt || new Date().toISOString(),
      sanitizeCell(data.name || ''),
      sanitizeCell(data.ageGroup || ''),
      sanitizeCell(data.role || ''),
      data.preScorePercent || 0,
      data.preCorrect || 0,
      data.shieldScore || 0,
      data.missionsCorrect || 0,
      data.postScorePercent || 0,
      data.postCorrect || 0,
      data.scoreDiff || 0,
      data.relativeGainPercent !== null && data.relativeGainPercent !== undefined ? data.relativeGainPercent : '',
      sanitizeCell(data.fbUnderstand || ''),
      sanitizeCell(data.fbReadability || ''),
      sanitizeCell(data.fbHelpful || ''),
      data.isPositiveFeedback ? 'Ya' : 'Tidak',
      sanitizeCell(data.suggestion || '')
    ];

    for (var pi = 0; pi < itemCount; pi++) {
      row.push(preItems[pi] !== undefined ? preItems[pi] : '');
    }
    for (var qi = 0; qi < itemCount; qi++) {
      row.push(postItems[qi] !== undefined ? postItems[qi] : '');
    }

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok', id: recordId }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    try {
      lock.releaseLock();
    } catch (e) {}
  }
}
