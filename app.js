(function (global) {
  'use strict';

  var CONFIG = global.CYBER_QUEST_CONFIG;
  var DATA = global.CYBER_QUEST_DATA;

  /* ========================================================================
     Tugas 1: Pengacakan urutan opsi Pre-Test, Post-Test, dan pilihan Misi
     Dilakukan sekali saat halaman dimuat (bukan setiap render).
     ======================================================================== */
  function acakArray(arr) {
    var salinan = arr.slice();
    for (var i = salinan.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = salinan[i];
      salinan[i] = salinan[j];
      salinan[j] = t;
    }
    return salinan;
  }

  function acakOpsi(daftar) {
    return daftar.map(function (q) {
      var benar = q.options[q.correctIndex];
      var opsi = acakArray(q.options);
      var salinan = {};
      for (var k in q) {
        if (Object.prototype.hasOwnProperty.call(q, k)) {
          salinan[k] = q[k];
        }
      }
      salinan.options = opsi;
      salinan.correctIndex = opsi.indexOf(benar);
      return salinan;
    });
  }

  function acakPilihanMisi(daftarMisi) {
    return daftarMisi.map(function (m) {
      var salinan = {};
      for (var k in m) {
        if (Object.prototype.hasOwnProperty.call(m, k)) {
          salinan[k] = m[k];
        }
      }
      salinan.choices = acakArray(m.choices);
      return salinan;
    });
  }

  DATA.preTest = acakOpsi(DATA.preTest);
  DATA.postTest = acakOpsi(DATA.postTest);
  DATA.missions = acakPilihanMisi(DATA.missions);

  var ICONS = {
    shieldCheck: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3.2 8.7-7 10-3.8-1.3-7-5-7-10V6l7-3z"></path><path d="M9 12l2 2 4-4"></path></svg>',
    alertTriangle: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.3 3.9L1.8 18.4A2 2 0 0 0 3.5 21.4h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
    checkCircle: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M9 12l2 2 4-4"></path></svg>',
    download: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>',
    share: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"></line><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"></line></svg>',
    fileApk: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="9" y1="15" x2="15" y2="15"></line></svg>',
    phoneOff: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.7 13.3c1.2 1.2 2.6 2.1 4.1 2.7l1.8-1.8a1.5 1.5 0 0 1 1.6-.3l3 1.2a1.5 1.5 0 0 1 .9 1.4V20a2 2 0 0 1-2.2 2A17.8 17.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3.5a1.5 1.5 0 0 1 1.4.9l1.2 3a1.5 1.5 0 0 1-.3 1.6L8 9.3c.6 1.5 1.5 2.8 2.7 4z"></path></svg>',
    micOff: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="1" y1="1" x2="23" y2="23"></line><path d="M9 9v3a3 3 0 0 0 5.12 2.12"></path><path d="M15 9.34V4a3 3 0 0 0-5.94-.6"></path><path d="M17 16.95A7 7 0 0 1 5 12v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line></svg>',
    volume: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.5 8.5a5 5 0 0 1 0 7"></path><path d="M19 5a10 10 0 0 1 0 14"></path></svg>',
    user: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
    lock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>',
    arrowLeft: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>',
    copy: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>'
  };

  var AGE_OPTIONS = ['Di bawah 30 th', '30 - 45 th', '46 - 60 th', 'Di atas 60 th'];
  var ROLE_OPTIONS = ['Ibu Rumah Tangga', 'Pekerja / Wiraswasta', 'Pensiunan / Lansia', 'Pelajar / Mahasiswa', 'Lainnya'];
  var TARGET_AGE_GROUPS = ['30 - 45 th', '46 - 60 th', 'Di atas 60 th'];

  var mainEl = document.getElementById('main-stage');
  var shieldMeterEl = document.getElementById('shield-meter');
  var shieldScoreEl = document.getElementById('shield-score-value');
  var progressRailEl = document.getElementById('progress-rail');
  var progressFillEl = document.getElementById('progress-fill');
  var brandHomeBtn = document.getElementById('brand-home-btn');
  var textSizeToggleBtn = document.getElementById('text-size-toggle');
  var textSizeIconEl = document.getElementById('text-size-icon');
  var textSizeLabelEl = document.getElementById('text-size-label');

  var callTimerInterval = null;
  var callSeconds = 18;
  var isRetryingSync = false;

  var state = createInitialState();

  function createInitialState() {
    return {
      view: 'welcome',
      previousView: 'welcome',
      respondent: {
        name: '',
        ageGroup: '',
        role: ''
      },
      largeText: loadLargeTextPref(),
      savedProgressPrompt: null,
      formError: '',
      preIndex: 0,
      preAnswers: {}, // disimpan sebagai teks opsi yang dipilih agar aman saat opsi diacak pada reload
      missionIndex: 0,
      shieldScore: 100,
      missionResults: {},
      pendingMissionChoiceId: null,
      inspectedApk: false,
      phoneHintVisible: false,
      postIndex: 0,
      postAnswers: {}, // disimpan sebagai teks opsi yang dipilih
      feedbackAnswers: {},
      suggestion: '',
      feedbackError: '',
      downloadDone: false,
      shareNotice: '',
      posterFallbackUrl: '',
      syncStatus: '',
      submittedRecord: null,
      missedPostItems: [],
      rekapFilter: 'all',
      rekapNotice: ''
    };
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function prefersReducedMotion() {
    return Boolean(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function scrollBehavior() {
    return prefersReducedMotion() ? 'auto' : 'smooth';
  }

  /* ========================================================================
     Tugas 7: Preferensi ukuran huruf disimpan & dipulihkan dari localStorage
     ======================================================================== */
  function loadLargeTextPref() {
    try {
      return localStorage.getItem(CONFIG.textSizeStorageKey) === '1';
    } catch (e) {
      return false;
    }
  }

  function applyLargeText(enabled) {
    state.largeText = Boolean(enabled);
    document.documentElement.classList.toggle('text-large', state.largeText);
    try {
      localStorage.setItem(CONFIG.textSizeStorageKey, state.largeText ? '1' : '0');
    } catch (e) {}
    syncTextSizeButton();
  }

  function syncTextSizeButton() {
    if (!textSizeToggleBtn) return;
    textSizeToggleBtn.setAttribute('aria-pressed', state.largeText ? 'true' : 'false');
    textSizeToggleBtn.setAttribute('aria-label', state.largeText ? 'Kembalikan ukuran tulisan normal' : 'Perbesar ukuran tulisan');
    if (textSizeIconEl) {
      textSizeIconEl.textContent = state.largeText ? 'A-' : 'A+';
    }
    if (textSizeLabelEl) {
      textSizeLabelEl.textContent = state.largeText ? 'Normal' : 'Perbesar';
    }
  }

  /* ========================================================================
     Tugas 8: Simpan & Pulihkan Kemajuan Latihan
     ======================================================================== */
  function saveProgress() {
    var savableViews = ['pretest', 'pretest-done', 'mission', 'summary', 'posttest', 'feedback'];
    if (savableViews.indexOf(state.view) === -1) {
      return;
    }
    try {
      var snapshot = {
        view: state.view,
        respondent: state.respondent,
        preIndex: state.preIndex,
        preAnswers: state.preAnswers,
        missionIndex: state.missionIndex,
        shieldScore: state.shieldScore,
        missionResults: state.missionResults,
        postIndex: state.postIndex,
        postAnswers: state.postAnswers,
        feedbackAnswers: state.feedbackAnswers,
        suggestion: state.suggestion,
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem(CONFIG.progressStorageKey, JSON.stringify(snapshot));
    } catch (e) {}
  }

  function loadSavedProgress() {
    try {
      var raw = localStorage.getItem(CONFIG.progressStorageKey);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.view || parsed.view === 'welcome' || parsed.view === 'complete') {
        return null;
      }
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function clearSavedProgress() {
    try {
      localStorage.removeItem(CONFIG.progressStorageKey);
    } catch (e) {}
    state.savedProgressPrompt = null;
  }

  function resumeFromSavedProgress(saved) {
    if (!saved) return;
    state.view = saved.view || 'welcome';
    state.respondent = saved.respondent || { name: '', ageGroup: '', role: '' };
    state.preIndex = typeof saved.preIndex === 'number' ? saved.preIndex : 0;
    state.preAnswers = saved.preAnswers || {};
    state.missionIndex = typeof saved.missionIndex === 'number' ? saved.missionIndex : 0;
    state.shieldScore = typeof saved.shieldScore === 'number' ? saved.shieldScore : 100;
    state.missionResults = saved.missionResults || {};
    state.postIndex = typeof saved.postIndex === 'number' ? saved.postIndex : 0;
    state.postAnswers = saved.postAnswers || {};
    state.feedbackAnswers = saved.feedbackAnswers || {};
    state.suggestion = saved.suggestion || '';
    state.savedProgressPrompt = null;
  }

  /* ========================================================================
     Timer, Skor & Item Evaluasi (Tugas 12)
     ======================================================================== */
  function clearCallTimer() {
    if (callTimerInterval) {
      clearInterval(callTimerInterval);
      callTimerInterval = null;
    }
  }

  function startCallTimer() {
    clearCallTimer();
    callSeconds = 18;
    if (prefersReducedMotion()) {
      return;
    }
    callTimerInterval = setInterval(function () {
      callSeconds += 1;
      var el = document.getElementById('sim-call-timer');
      if (el) {
        var mins = String(Math.floor(callSeconds / 60)).padStart(2, '0');
        var secs = String(callSeconds % 60).padStart(2, '0');
        el.textContent = mins + ':' + secs;
      }
    }, 1000);
  }

  function getSelectedOptionIndex(q, answersMap) {
    var stored = answersMap[q.id];
    if (stored === undefined || stored === null) return undefined;
    if (typeof stored === 'string') {
      var idx = q.options.indexOf(stored);
      return idx !== -1 ? idx : undefined;
    }
    return typeof stored === 'number' ? stored : undefined;
  }

  function evaluateItems(questions, answersMap) {
    var items = [];
    var correct = 0;
    for (var i = 0; i < questions.length; i++) {
      var q = questions[i];
      var pickedIdx = getSelectedOptionIndex(q, answersMap);
      var isCorrect = pickedIdx === q.correctIndex;
      items.push(isCorrect ? 1 : 0);
      if (isCorrect) correct += 1;
    }
    return { correct: correct, items: items };
  }

  function getMissedPostItems(answersMap) {
    var missed = [];
    for (var i = 0; i < DATA.postTest.length; i++) {
      var q = DATA.postTest[i];
      var pickedIdx = getSelectedOptionIndex(q, answersMap);
      if (pickedIdx !== q.correctIndex && q.reminder) {
        missed.push({ topic: q.topic, reminder: q.reminder });
      }
    }
    return missed.slice(0, 2);
  }

  function toPercent(correct, total) {
    if (!total) return 0;
    return Math.round((correct / total) * 100);
  }

  function computeProgressPercent() {
    var preTotal = DATA.preTest.length;
    var missionTotal = DATA.missions.length;
    var postTotal = DATA.postTest.length;
    var totalSteps = preTotal + missionTotal + postTotal + 2;
    var completed = 0;

    if (state.view === 'pretest') {
      completed = state.preIndex;
    } else if (state.view === 'pretest-done') {
      completed = preTotal;
    } else if (state.view === 'mission') {
      completed = preTotal + state.missionIndex + (state.missionResults[DATA.missions[state.missionIndex].id] ? 1 : 0);
    } else if (state.view === 'summary') {
      completed = preTotal + missionTotal + 0.5;
    } else if (state.view === 'posttest') {
      completed = preTotal + missionTotal + 1 + state.postIndex;
    } else if (state.view === 'feedback') {
      completed = preTotal + missionTotal + 1 + postTotal;
    } else if (state.view === 'complete') {
      completed = totalSteps;
    } else {
      return null;
    }

    return Math.min(100, Math.round((completed / totalSteps) * 100));
  }

  function updateHeaderChrome() {
    var showShield = state.view === 'mission' || state.view === 'summary' || state.view === 'pretest-done';
    shieldMeterEl.hidden = !showShield;
    shieldScoreEl.textContent = String(state.shieldScore);
    syncTextSizeButton();

    var progress = computeProgressPercent();
    if (progress === null) {
      progressRailEl.hidden = true;
    } else {
      progressRailEl.hidden = false;
      progressRailEl.setAttribute('aria-valuenow', String(progress));
      progressFillEl.style.width = progress + '%';
    }
  }

  function pulseShieldMeter(isSafe) {
    shieldMeterEl.classList.remove('is-safe', 'is-hurt');
    void shieldMeterEl.offsetWidth;
    shieldMeterEl.classList.add(isSafe ? 'is-safe' : 'is-hurt');
  }

  function scrollToStageTop() {
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  }

  /* ========================================================================
     Tugas 2: Penyimpanan Rekaman + Retry Pengiriman Offline
     ======================================================================== */
  function generateRecordId() {
    return 'cq-' + String(Date.now()) + '-' + String(Math.floor(10000 + Math.random() * 90000));
  }

  function getSavedRecords() {
    try {
      var raw = localStorage.getItem(CONFIG.localStorageKey);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function writeSavedRecords(records) {
    try {
      localStorage.setItem(CONFIG.localStorageKey, JSON.stringify(records));
      return true;
    } catch (e) {
      return false;
    }
  }

  function saveRecordLocally(record) {
    var records = getSavedRecords();
    records.push(record);
    return writeSavedRecords(records);
  }

  function markRecordSynced(recordId) {
    var records = getSavedRecords();
    var changed = false;
    for (var i = 0; i < records.length; i++) {
      if (records[i].id === recordId && !records[i].synced) {
        records[i].synced = true;
        changed = true;
      }
    }
    if (changed) {
      writeSavedRecords(records);
    }
  }

  function sendSingleRecord(record) {
    var url = CONFIG.googleSheetsWebhookUrl ? CONFIG.googleSheetsWebhookUrl.trim() : '';
    if (!url || typeof fetch !== 'function') {
      return Promise.resolve(false);
    }
    if (navigator.onLine === false) {
      return Promise.resolve(false);
    }

    return fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(record)
    })
      .then(function () {
        markRecordSynced(record.id);
        return true;
      })
      .catch(function () {
        return false;
      });
  }

  function retryUnsyncedRecords(onDone) {
    var url = CONFIG.googleSheetsWebhookUrl ? CONFIG.googleSheetsWebhookUrl.trim() : '';
    if (!url || isRetryingSync) {
      if (onDone) onDone(0, 0);
      return;
    }
    var records = getSavedRecords();
    var pending = [];
    for (var i = 0; i < records.length; i++) {
      if (!records[i].synced) {
        if (!records[i].id) {
          records[i].id = generateRecordId();
          writeSavedRecords(records);
        }
        pending.push(records[i]);
      }
    }
    if (!pending.length) {
      if (onDone) onDone(0, 0);
      return;
    }

    isRetryingSync = true;
    var sentCount = 0;
    var index = 0;

    function next() {
      if (index >= pending.length) {
        isRetryingSync = false;
        if (onDone) onDone(sentCount, pending.length);
        return;
      }
      var rec = pending[index];
      index += 1;
      sendSingleRecord(rec).then(function (ok) {
        if (ok) sentCount += 1;
        next();
      });
    }
    next();
  }

  function sendRecordToGoogleSheets(record) {
    state.syncStatus = 'Jawaban Anda sudah tersimpan.';
    sendSingleRecord(record).then(function () {
      if (state.view === 'rekap') {
        render();
      }
    });
  }

  function getWhatsAppShareText() {
    var shareUrl = window.location.protocol.indexOf('http') === 0 ? window.location.href.split('?')[0] : '';
    var textLines = [
      '*4 Langkah Aman Jaga HP & Rekening (Cyber Quest: Perisai Warga)*',
      '',
      '1. Tolak File .APK & tautan asing di WhatsApp (kurir & undangan resmi tidak pernah kirim file .apk).',
      '2. Rahasiakan PIN & 6 angka OTP Bank (petugas bank asli tidak pernah meminta OTP/PIN).',
      '3. Belanja Online wajib lewat aplikasi belanja resmi (Shopee/Tokopedia), jangan transfer langsung ke rekening pribadi.',
      '4. Kunci WhatsApp dengan PIN Verifikasi Dua Langkah, rahasiakan kode 6 digit WA, & telepon langsung suara kerabat jika ada chat pinjam uang.',
      '',
      'Slogan: "Tolak File APK Asing, Rahasiakan OTP, Belanja Pasti Aman!"'
    ];
    if (shareUrl) {
      textLines.push('', 'Coba simulasinya di sini: ' + shareUrl);
    }
    return textLines.join('\n');
  }

  function getWhatsAppShareUrl() {
    return 'https://wa.me/?text=' + encodeURIComponent(getWhatsAppShareText());
  }

  function getPosterOptions() {
    return {
      includeIdentity: false
    };
  }

  function handleShareGuideCard() {
    if (!global.CyberQuestPoster) {
      window.open(getWhatsAppShareUrl(), '_blank', 'noopener,noreferrer');
      return;
    }
    var shareText = getWhatsAppShareText();
    global.CyberQuestPoster.shareSafetyGuideImage(getPosterOptions(), shareText).then(function (res) {
      if (res && res.sharedFile) {
        if (!res.cancelled) {
          state.shareNotice = 'Kartu panduan siap dibagikan ke WhatsApp.';
          state.posterFallbackUrl = '';
          render();
        }
      } else {
        state.posterFallbackUrl = (res && res.dataUrl) || '';
        state.shareNotice = 'Browser ini belum mendukung kirim gambar otomatis. Tekan lama gambar di bawah untuk menyimpan, atau kirim ringkasan teks lewat WhatsApp.';
        render();
      }
    });
  }

  /* ========================================================================
     Misi Helper: 2 langkah ramah salah klik (pilih dulu, lalu konfirmasi)
     ======================================================================== */
  function stageMissionChoice(choiceId) {
    var mission = DATA.missions[state.missionIndex];
    if (!mission || state.missionResults[mission.id]) return;

    state.pendingMissionChoiceId = choiceId;
    state.phoneHintVisible = false;
    render();

    var confirmBtn = document.getElementById('confirm-mission-btn');
    if (confirmBtn) {
      confirmBtn.scrollIntoView({ behavior: scrollBehavior(), block: 'nearest' });
    }
  }

  function confirmMissionChoice() {
    var mission = DATA.missions[state.missionIndex];
    if (!mission || state.missionResults[mission.id] || !state.pendingMissionChoiceId) return;

    var choiceId = state.pendingMissionChoiceId;
    var picked = null;
    for (var k = 0; k < mission.choices.length; k++) {
      if (mission.choices[k].id === choiceId) {
        picked = mission.choices[k];
        break;
      }
    }
    if (!picked) return;

    state.shieldScore = Math.max(0, state.shieldScore + picked.scoreDelta);
    state.missionResults[mission.id] = {
      choiceId: picked.id,
      isSafe: picked.isSafe,
      scoreDelta: picked.scoreDelta
    };
    state.pendingMissionChoiceId = null;
    state.phoneHintVisible = false;
    saveProgress();

    render();
    pulseShieldMeter(picked.isSafe);

    var fbPanel = document.getElementById('mission-feedback-panel');
    var fbHeading = document.getElementById('mission-feedback-heading');
    if (fbPanel) {
      fbPanel.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    }
    if (fbHeading) {
      fbHeading.focus({ preventScroll: true });
    }
  }

  /* ========================================================================
     Renderers per View
     ======================================================================== */

  function renderWelcome() {
    var resumeHtml = '';
    if (state.savedProgressPrompt) {
      var savedName = state.savedProgressPrompt.respondent && state.savedProgressPrompt.respondent.name
        ? ' (' + escapeHtml(state.savedProgressPrompt.respondent.name) + ')'
        : '';
      resumeHtml =
        '<div class="resume-banner" role="region" aria-label="Lanjutkan latihan tersimpan">' +
          '<h2>Lanjutkan latihan Bapak/Ibu tadi' + savedName + '?</h2>' +
          '<p class="field-hint">Latihan sebelumnya belum selesai dan masih tersimpan aman di perangkat ini.</p>' +
          '<div class="action-pair">' +
            '<button type="button" class="btn btn-primary" id="resume-continue-btn">Lanjutkan</button>' +
            '<button type="button" class="btn btn-secondary" id="resume-fresh-btn">Mulai Baru</button>' +
          '</div>' +
        '</div>';
    }

    var ageChips = AGE_OPTIONS.map(function (opt) {
      var selected = state.respondent.ageGroup === opt ? ' is-selected' : '';
      return '<button type="button" class="chip-option' + selected + '" data-age="' + escapeHtml(opt) + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' + escapeHtml(opt) + '</button>';
    }).join('');

    var roleChips = ROLE_OPTIONS.map(function (opt) {
      var selected = state.respondent.role === opt ? ' is-selected' : '';
      return '<button type="button" class="chip-option' + selected + '" data-role="' + escapeHtml(opt) + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' + escapeHtml(opt) + '</button>';
    }).join('');

    var isSeniorAge = state.respondent.ageGroup === '46 - 60 th' || state.respondent.ageGroup === 'Di atas 60 th';
    var sizePromptTitle = isSeniorAge
      ? 'Ingin tulisan lebih besar agar lebih nyaman dibaca?'
      : 'Ukuran Tulisan di Layar';

    var sizePromptHtml =
      '<div class="large-text-prompt" role="group" aria-label="Pilihan ukuran tulisan">' +
        '<span class="large-text-prompt-title">' + sizePromptTitle + '</span>' +
        '<div class="chip-grid">' +
          '<button type="button" class="chip-option' + (!state.largeText ? ' is-selected' : '') + '" data-text-size="normal" aria-pressed="' + (!state.largeText ? 'true' : 'false') + '">Tulisan Normal</button>' +
          '<button type="button" class="chip-option' + (state.largeText ? ' is-selected' : '') + '" data-text-size="large" aria-pressed="' + (state.largeText ? 'true' : 'false') + '">Ya, Lebih Besar</button>' +
        '</div>' +
      '</div>';

    var errorHtml = state.formError
      ? '<div class="form-error" role="alert">' + escapeHtml(state.formError) + '</div>'
      : '';

    return (
      '<section class="stage-view" aria-labelledby="welcome-heading">' +
        resumeHtml +
        '<div class="welcome-grid">' +
          '<div class="welcome-copy">' +
            '<h1 id="welcome-heading">Waspada Penipuan Digital, Amankan Saldo dan Datamu</h1>' +
            '<p class="lead">Selamat datang di <strong>Cyber Quest: Perisai Warga</strong>. Banyak penipu mengincar tabungan warga lewat WhatsApp, telepon bank palsu, dan iklan belanja murah. Lewat latihan sekitar 10–15 menit ini, Bapak/Ibu bisa berlatih mengenali jebakan penipu dengan tenang dan aman.</p>' +
            '<figure class="welcome-artwork" style="margin:0">' +
              '<img src="assets/pak-budi-bu-sari.jpg" alt="Ilustrasi Pak Budi dan Bu Sari sedang melihat ponsel dengan tenang di teras rumah">' +
              '<figcaption class="artwork-caption">' +
                '<span><strong>Pak Budi &amp; Bu Sari</strong> menemani Bapak/Ibu berlatih menghadapi pesan dan telepon mencurigakan tanpa perlu panik.</span>' +
              '</figcaption>' +
            '</figure>' +
            '<div class="slogan-line">"' + escapeHtml(CONFIG.slogan) + '"</div>' +
            '<ol class="flow-strip" aria-label="Tahapan kegiatan">' +
              '<li><span class="flow-num">1</span>6 Soal Kuis Awal</li>' +
              '<li><span class="flow-num">2</span>4 Misi Simulasi HP</li>' +
              '<li><span class="flow-num">3</span>Kartu Panduan &amp; Kuis Akhir</li>' +
            '</ol>' +
          '</div>' +

          '<div class="welcome-form-col">' +
            '<form class="respondent-panel" id="onboarding-form" novalidate>' +
              '<h2>Data Singkat Peserta</h2>' +
              '<p class="privacy-note">Jawaban dipakai untuk penelitian kampus dan tidak dipublikasikan dengan nama.</p>' +
              '<div class="field-group">' +
                '<label class="field-label" for="resp-name">Nama panggilan atau inisial</label>' +
                '<input class="text-input" id="resp-name" name="name" type="text" maxlength="60" placeholder="Contoh: Bu Sari, Pak Budi, atau BS" value="' + escapeHtml(state.respondent.name) + '" autocomplete="given-name">' +
              '</div>' +
              '<div class="field-group">' +
                '<span class="field-label" id="age-label">Rentang Usia</span>' +
                '<div class="chip-grid" role="group" aria-labelledby="age-label">' + ageChips + '</div>' +
              '</div>' +
              sizePromptHtml +
              '<div class="field-group">' +
                '<span class="field-label" id="role-label">Aktivitas Sehari-hari</span>' +
                '<div class="chip-grid" role="group" aria-labelledby="role-label">' + roleChips + '</div>' +
              '</div>' +
              errorHtml +
              '<button type="submit" class="btn btn-primary btn-block">' +
                ICONS.shieldCheck +
                '<span>Mulai Kuis Awal &amp; Simulasi</span>' +
              '</button>' +
            '</form>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderQuiz(mode) {
    var isPre = mode === 'pretest';
    var questions = isPre ? DATA.preTest : DATA.postTest;
    var index = isPre ? state.preIndex : state.postIndex;
    var answers = isPre ? state.preAnswers : state.postAnswers;
    var q = questions[index];
    var selectedIdx = getSelectedOptionIndex(q, answers);
    var letters = ['A', 'B', 'C', 'D'];

    var headingText = isPre
      ? 'Kuis Awal: Kebiasaan Sehari-hari'
      : 'Kuis Akhir: Cek Pemahaman Baru';
    var introHint = isPre
      ? 'Jawab santai sesuai kebiasaan Bapak/Ibu saat ini sebelum memulai simulasi.'
      : 'Jawab berdasarkan pengalaman simulasi yang baru saja Bapak/Ibu jalankan.';

    var optionsHtml = q.options.map(function (optText, idx) {
      var isSelected = selectedIdx === idx;
      return (
        '<button type="button" class="choice-btn' + (isSelected ? ' is-selected' : '') + '" data-quiz-choice="' + idx + '" aria-pressed="' + (isSelected ? 'true' : 'false') + '">' +
          '<span class="choice-letter">' + letters[idx] + '</span>' +
          '<span>' + escapeHtml(optText) + '</span>' +
        '</button>'
      );
    }).join('');

    var nextLabel = index < questions.length - 1
      ? 'Pertanyaan Berikutnya'
      : (isPre ? 'Selesai Kuis Awal & Masuk Simulasi' : 'Lanjut ke Pendapat Singkat');

    return (
      '<section class="stage-view narrow-stage" aria-labelledby="quiz-heading">' +
        '<div class="step-meta">' +
          '<span class="tabular">' + headingText + ' (' + (index + 1) + ' dari ' + questions.length + ')</span>' +
          '<span class="topic-pill">' + escapeHtml(q.topic) + '</span>' +
        '</div>' +
        '<div class="quiz-card">' +
          '<p class="field-hint">' + introHint + '</p>' +
          '<h2 id="quiz-heading">' + escapeHtml(q.question) + '</h2>' +
          '<div class="option-list" role="group" aria-label="Pilihan jawaban">' + optionsHtml + '</div>' +
          '<div class="btn-row">' +
            (index > 0
              ? '<button type="button" class="btn btn-secondary" id="quiz-prev-btn">' + ICONS.arrowLeft + '<span>Sebelumnya</span></button>'
              : '') +
            '<button type="button" class="btn btn-primary" id="quiz-next-btn"' + (selectedIdx === undefined ? ' disabled' : '') + ' style="flex:1">' +
              '<span>' + nextLabel + '</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderPretestDone() {
    var nameDisplay = state.respondent.name ? ', ' + escapeHtml(state.respondent.name) : '';
    return (
      '<section class="stage-view narrow-stage" aria-labelledby="interlude-heading">' +
        '<div class="interlude-card">' +
          '<div class="interlude-icon">' + ICONS.shieldCheck + '</div>' +
          '<h1 id="interlude-heading">Kuis awal selesai' + nameDisplay + '!</h1>' +
          '<p class="lead">Sekarang Bapak/Ibu akan memasuki <strong>4 Misi Simulasi Layar HP</strong> yang mirip dengan kejadian sehari-hari: chat WhatsApp file .APK, telepon bank palsu, iklan belanja murah, dan akun WA kerabat yang dibajak.</p>' +
          '<p>Setiap mulai, Bapak/Ibu dibekali <strong>Perisai Keamanan 100 poin</strong>. Pilih tindakan yang paling aman agar saldo dan data tetap terlindungi.</p>' +
          '<div class="btn-row" style="margin-top:6px">' +
            '<button type="button" class="btn btn-primary btn-block" id="start-missions-btn">' +
              ICONS.shieldCheck +
              '<span>Mulai Misi 1: Jebakan File .APK</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderPhoneMockup(mission, chosenObj) {
    var d = mission.phoneData;
    var outcomeBanner = '';
    if (chosenObj) {
      outcomeBanner =
        '<div class="phone-outcome-banner ' + (chosenObj.isSafe ? 'is-safe' : 'is-danger') + '">' +
          escapeHtml(chosenObj.phoneAlert) +
        '</div>';
    }

    var hintToastHtml = state.phoneHintVisible
      ? '<div class="phone-hint-toast" role="status">Ini gambar contoh. Silakan pilih tindakan Bapak/Ibu di bawah.</div>'
      : '';

    if (mission.phoneType === 'wa-apk') {
      var msgsHtml = d.messages.map(function (msg, idx) {
        if (msg.type === 'text') {
          return (
            '<div class="wa-bubble">' +
              '<div>' + escapeHtml(msg.body) + '</div>' +
              '<span class="wa-bubble-time">' + escapeHtml(msg.time) + '</span>' +
            '</div>'
          );
        }
        var inspectedClass = state.inspectedApk || chosenObj ? ' is-inspected' : '';
        return (
          '<div class="wa-bubble" style="width:94%">' +
            '<button type="button" class="wa-file-card' + inspectedClass + '" data-inspect-apk="true" aria-label="Periksa ciri file ' + escapeHtml(msg.fileName + msg.ext) + '">' +
              '<span class="wa-file-icon">' + ICONS.fileApk + '</span>' +
              '<span>' +
                '<span class="wa-file-name">' + escapeHtml(msg.fileName) + '<span class="apk-ext-highlight">' + escapeHtml(msg.ext) + '</span></span>' +
                '<span class="wa-file-meta" style="display:block">' + escapeHtml(msg.fileMeta) + '</span>' +
              '</span>' +
            '</button>' +
            (idx === 1 && (state.inspectedApk || chosenObj)
              ? '<div class="wa-inspect-note">Perhatikan ujung file ".apk"! Ini aplikasi Android berbahaya, bukan foto.</div>'
              : '') +
            '<span class="wa-bubble-time">' + escapeHtml(msg.time) + '</span>' +
          '</div>'
        );
      }).join('');

      return (
        '<div class="phone-device" aria-label="Contoh layar WhatsApp menerima file APK">' +
          '<div class="phone-screen">' +
            '<div class="sim-wa">' +
              '<div class="android-statusbar"><span>' + escapeHtml(d.time) + '</span><span>4G · 84%</span></div>' +
              '<div class="wa-topbar">' +
                '<div class="wa-avatar" aria-hidden="true">K</div>' +
                '<div>' +
                  '<div class="wa-contact-name">' + escapeHtml(d.contactName) + '</div>' +
                  '<div class="wa-contact-sub">' + escapeHtml(d.contactSub) + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="wa-chat-body">' +
                '<span class="wa-date-chip">Hari ini</span>' +
                msgsHtml +
              '</div>' +
              outcomeBanner +
              '<div class="wa-input-bar"><button type="button" class="wa-input-fake" data-phone-decor="true">Ketik pesan</button></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        hintToastHtml +
        '<p class="phone-caption">Gambar contoh layar WhatsApp. Amati ujung nama file ".apk" di atas, lalu pilih tindakan di bawah.</p>'
      );
    }

    if (mission.phoneType === 'vishing-call') {
      var mins = String(Math.floor(callSeconds / 60)).padStart(2, '0');
      var secs = String(callSeconds % 60).padStart(2, '0');
      return (
        '<div class="phone-device" aria-label="Contoh layar panggilan telepon bank palsu dan SMS OTP">' +
          '<div class="phone-screen">' +
            '<div class="sim-call">' +
              '<div>' +
                '<div class="android-statusbar"><span>10:15</span><span>4G · 79%</span></div>' +
                '<div class="sms-toast">' +
                  '<div class="sms-toast-head"><span>SMS MASUK · ' + escapeHtml(d.smsSender) + '</span><span>Baru saja</span></div>' +
                  '<div class="sms-toast-body">RAHASIA! Jangan berikan ke siapa pun termasuk petugas bank. Kode OTP Anda:<br><span class="otp-pill">482910</span></div>' +
                '</div>' +
              '</div>' +
              '<div class="call-center">' +
                '<div class="call-avatar">' + ICONS.user + '</div>' +
                '<div class="call-name">' + escapeHtml(d.callerName) + '</div>' +
                '<div class="call-number">' + escapeHtml(d.callerNumber) + '</div>' +
                '<div class="call-timer" id="sim-call-timer">' + mins + ':' + secs + '</div>' +
                '<div class="call-script-bubble">' + escapeHtml(d.callerScript) + '</div>' +
              '</div>' +
              outcomeBanner +
              '<div class="call-controls">' +
                '<button type="button" class="call-circle" data-phone-decor="true" aria-label="Gambar contoh tombol bisukan">' + ICONS.micOff + '</button>' +
                '<button type="button" class="call-circle end-call" data-m2-endcall="true"' + (chosenObj ? ' disabled' : '') + ' aria-label="Tutup telepon sekarang">' + ICONS.phoneOff + '</button>' +
                '<button type="button" class="call-circle" data-phone-decor="true" aria-label="Gambar contoh tombol pengeras suara">' + ICONS.volume + '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        hintToastHtml +
        '<p class="phone-caption">Anda bisa langsung mengetuk tombol merah tutup telepon di layar atas, atau pilih tindakan di bawah.</p>'
      );
    }

    if (mission.phoneType === 'fake-shop') {
      return (
        '<div class="phone-device" aria-label="Contoh iklan belanja online murah di media sosial">' +
          '<div class="phone-screen">' +
            '<div class="sim-shop">' +
              '<div class="android-statusbar"><span>13:08</span><span>Wi-Fi · 72%</span></div>' +
              '<div class="shop-topbar"><span>Iklan Media Sosial</span><span style="font-size:0.85em;opacity:.85">Bersponsor</span></div>' +
              '<div class="shop-post">' +
                '<div class="shop-banner">' +
                  '<span class="shop-discount-tag">' + escapeHtml(d.badgeText) + '</span>' +
                  '<div class="shop-item-title">' + escapeHtml(d.itemTitle) + '</div>' +
                  '<div class="shop-price-row">' +
                    '<span class="shop-price-now">' + escapeHtml(d.promoPrice) + '</span>' +
                    '<span class="shop-price-old">' + escapeHtml(d.oldPrice) + '</span>' +
                  '</div>' +
                '</div>' +
                '<div class="shop-seller-box">' +
                  '<div class="shop-seller-name">Pesan dari: ' + escapeHtml(d.storeName) + '</div>' +
                  '<div class="shop-chat-bubble">' + escapeHtml(d.sellerChat) + '</div>' +
                '</div>' +
                '<div class="shop-warning-strip">Penjual menolak transaksi lewat Shopee / Tokopedia resmi</div>' +
              '</div>' +
              outcomeBanner +
            '</div>' +
          '</div>' +
        '</div>' +
        hintToastHtml +
        '<p class="phone-caption">Gambar contoh iklan harga terlalu murah yang memaksa transfer langsung ke rekening pribadi.</p>'
      );
    }

    var hijackMsgs = d.messages.map(function (msg) {
      return (
        '<div class="wa-bubble">' +
          '<div>' + escapeHtml(msg.body) + '</div>' +
          '<span class="wa-bubble-time">' + escapeHtml(msg.time) + '</span>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="phone-device" aria-label="Contoh pesan WhatsApp kerabat yang dibajak">' +
        '<div class="phone-screen">' +
          '<div class="sim-wa">' +
            '<div class="android-statusbar"><span>' + escapeHtml(d.time) + '</span><span>4G · 68%</span></div>' +
            '<div class="wa-topbar">' +
              '<div class="wa-avatar" aria-hidden="true">MH</div>' +
              '<div>' +
                '<div class="wa-contact-name">' + escapeHtml(d.contactName) + '</div>' +
                '<div class="wa-contact-sub">' + escapeHtml(d.contactSub) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="wa-chat-body">' +
              '<span class="wa-date-chip">Hari ini</span>' +
              hijackMsgs +
            '</div>' +
            outcomeBanner +
            '<div class="wa-input-bar"><button type="button" class="wa-input-fake" data-phone-decor="true">Ketik pesan</button></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      hintToastHtml +
      '<p class="phone-caption">Gambar contoh pesan WhatsApp dari nomor kerabat yang meminta transfer ke rekening orang lain.</p>'
    );
  }

  function renderMission() {
    var mission = DATA.missions[state.missionIndex];
    var result = state.missionResults[mission.id] || null;
    var chosenObj = null;
    if (result) {
      for (var i = 0; i < mission.choices.length; i++) {
        if (mission.choices[i].id === result.choiceId) {
          chosenObj = mission.choices[i];
          break;
        }
      }
    }

    var letters = ['A', 'B', 'C'];
    var choicesHtml = mission.choices.map(function (ch, idx) {
      var cls = 'choice-btn';
      var isPending = !chosenObj && state.pendingMissionChoiceId === ch.id;
      if (chosenObj) {
        if (ch.id === chosenObj.id) {
          cls += ch.isSafe ? ' is-correct' : ' is-wrong';
        } else if (ch.isSafe) {
          cls += ' is-correct';
        }
      } else if (isPending) {
        cls += ' is-selected';
      }
      return (
        '<button type="button" class="' + cls + '" data-mission-choice="' + escapeHtml(ch.id) + '" aria-pressed="' + (isPending ? 'true' : 'false') + '"' + (chosenObj ? ' disabled' : '') + '>' +
          '<span class="choice-letter">' + letters[idx] + '</span>' +
          '<span>' + escapeHtml(ch.label) + '</span>' +
        '</button>'
      );
    }).join('');

    var confirmHtml = '';
    if (!chosenObj) {
      confirmHtml =
        '<p class="field-hint">Bapak/Ibu masih bisa mengganti pilihan di atas sebelum menekan tombol Konfirmasi.</p>' +
        '<button type="button" class="btn btn-primary btn-block" id="confirm-mission-btn"' + (!state.pendingMissionChoiceId ? ' disabled' : '') + '>' +
          ICONS.checkCircle +
          '<span>Konfirmasi Pilihan Ini</span>' +
        '</button>';
    }

    var feedbackHtml = '';
    if (chosenObj) {
      var tipsHtml = mission.tips.map(function (t) {
        return '<li>' + escapeHtml(t) + '</li>';
      }).join('');

      var wa2faHtml = '';
      if (mission.wa2faSteps && mission.wa2faSteps.length) {
        wa2faHtml =
          '<div class="wa2fa-guide">' +
            '<h3 style="display:flex;align-items:center;gap:8px">' + ICONS.lock + '<span>4 Langkah Aktifkan PIN Verifikasi Dua Langkah WhatsApp</span></h3>' +
            '<ol class="wa2fa-steps">' +
              mission.wa2faSteps.map(function (st) {
                return (
                  '<li class="wa2fa-step">' +
                    '<span class="wa2fa-step-badge">' + escapeHtml(st.step) + '</span>' +
                    '<div><strong>' + escapeHtml(st.title) + '</strong><span>' + escapeHtml(st.detail) + '</span></div>' +
                  '</li>'
                );
              }).join('') +
            '</ol>' +
          '</div>';
      }

      var isLastMission = state.missionIndex === DATA.missions.length - 1;
      var lostPoints = Math.abs(chosenObj.scoreDelta);
      var deltaText = chosenObj.isSafe
        ? 'Perisai Keamanan tetap utuh (' + state.shieldScore + ' poin)'
        : 'Perisai Keamanan berkurang ' + lostPoints + ' poin (sisa ' + state.shieldScore + ' poin)';

      feedbackHtml = (
        '<div class="feedback-panel ' + (chosenObj.isSafe ? 'is-safe' : 'is-danger') + '" id="mission-feedback-panel" role="status" aria-live="polite">' +
          '<div class="feedback-head">' +
            '<div class="feedback-icon">' + (chosenObj.isSafe ? ICONS.checkCircle : ICONS.alertTriangle) + '</div>' +
            '<div>' +
              '<h3 id="mission-feedback-heading" tabindex="-1">' + escapeHtml(chosenObj.outcomeTitle) + '</h3>' +
              '<span class="feedback-delta">' + escapeHtml(deltaText) + '</span>' +
            '</div>' +
          '</div>' +
          '<p>' + escapeHtml(chosenObj.outcomeSummary) + '</p>' +
          '<div class="tip-box">' +
            '<h3>' + escapeHtml(mission.tipTitle) + '</h3>' +
            '<ul class="tip-list">' + tipsHtml + '</ul>' +
          '</div>' +
          wa2faHtml +
          '<button type="button" class="btn btn-primary btn-block" id="next-mission-btn">' +
            '<span>' + (isLastMission ? 'Lihat Skor Akhir & Kartu Panduan' : 'Lanjut ke Misi ' + (state.missionIndex + 2)) + '</span>' +
          '</button>' +
        '</div>'
      );
    }

    var riskClass = mission.riskLevel.indexOf('Sedang') !== -1 ? 'risk-tag risk-medium' : 'risk-tag';

    return (
      '<section class="stage-view" aria-labelledby="mission-heading">' +
        '<div class="mission-header" style="margin-bottom:20px">' +
          '<div class="mission-meta-row">' +
            '<span class="topic-pill">' + escapeHtml(mission.code) + '</span>' +
            '<span class="' + riskClass + '">' + escapeHtml(mission.riskLevel) + '</span>' +
          '</div>' +
          '<h1 id="mission-heading">' + escapeHtml(mission.title) + '</h1>' +
        '</div>' +

        '<div class="mission-layout">' +
          '<div class="mission-story">' +
            '<div class="speaker-box">' +
              '<span class="speaker-name">Cerita ' + escapeHtml(mission.speaker) + '</span>' +
              '<p>' + escapeHtml(mission.narration) + '</p>' +
            '</div>' +
          '</div>' +

          '<div class="phone-column">' +
            renderPhoneMockup(mission, chosenObj) +
          '</div>' +

          '<div class="mission-actions">' +
            '<div class="option-list" role="group" aria-label="Pilihan tindakan untuk ' + escapeHtml(mission.title) + '">' +
              choicesHtml +
            '</div>' +
            confirmHtml +
            feedbackHtml +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderPosterFallbackBox() {
    if (!state.posterFallbackUrl) return '';
    return (
      '<div class="poster-fallback">' +
        '<p class="field-hint">Tekan lama gambar di bawah untuk menyimpan ke galeri HP, atau kirim ringkasan teks lewat WhatsApp:</p>' +
        '<img src="' + state.posterFallbackUrl + '" alt="Kartu 4 Langkah Aman Jaga HP dan Rekening">' +
        '<a class="btn btn-whatsapp btn-block" href="' + getWhatsAppShareUrl() + '" target="_blank" rel="noopener noreferrer">' +
          ICONS.share + '<span>Kirim Ringkasan Teks ke WhatsApp</span>' +
        '</a>' +
      '</div>'
    );
  }

  function renderSummary() {
    var score = state.shieldScore;
    var predicate = 'Perisai Tangguh';
    var praise = 'Luar biasa! Bapak/Ibu sudah sangat jeli mengenali jebakan penipuan digital.';
    if (score < 100 && score >= 75) {
      predicate = 'Makin Waspada';
      praise = 'Bagus sekali! Bapak/Ibu berhasil melewati hampir seluruh jebakan dengan tenang.';
    } else if (score < 75) {
      predicate = 'Siap Lebih Waspada';
      praise = 'Terima kasih sudah berlatih! Sekarang Bapak/Ibu sudah mengenal 4 modus penipuan utama agar lebih aman di dunia nyata.';
    }

    var recapRows = DATA.missions.map(function (m) {
      var res = state.missionResults[m.id];
      var safe = res && res.isSafe;
      return (
        '<li>' +
          '<span><strong>Misi ' + m.id + ':</strong> ' + escapeHtml(m.title) + '</span>' +
          '<span class="status-pill ' + (safe ? 'is-safe' : 'is-danger') + '">' + (safe ? 'Aman' : 'Perlu Diingat') + '</span>' +
        '</li>'
      );
    }).join('');

    var guideItemsHtml = DATA.guideSteps.map(function (step) {
      return (
        '<li class="guide-item">' +
          '<span class="guide-num">' + escapeHtml(step.num) + '</span>' +
          '<div>' +
            '<h3>' + escapeHtml(step.title) + '</h3>' +
            '<p>' + escapeHtml(step.body) + '</p>' +
          '</div>' +
        '</li>'
      );
    }).join('');

    return (
      '<section class="stage-view narrow-stage" aria-labelledby="summary-heading">' +
        '<div class="score-hero">' +
          '<h1 id="summary-heading">Selamat! Semua Misi Selesai</h1>' +
          '<div class="score-row">' +
            '<div>' +
              '<span class="field-hint" style="display:block">Skor Perisai Keamanan Anda</span>' +
              '<div class="score-big">' + score + '/100</div>' +
            '</div>' +
            '<span class="score-badge">' + ICONS.shieldCheck + '<span>' + predicate + '</span></span>' +
          '</div>' +
          '<p>' + praise + '</p>' +
          '<ul class="mission-recap-list">' + recapRows + '</ul>' +
        '</div>' +

        '<article class="guide-card" aria-labelledby="guide-card-heading">' +
          '<div class="guide-card-head">' +
            '<h2 id="guide-card-heading">Kartu Pengingat: 4 Langkah Aman Jaga HP &amp; Rekening</h2>' +
            '<p>Simpan gambar panduan praktis ini ke galeri HP untuk dibagikan ke grup keluarga.</p>' +
          '</div>' +
          '<ol class="guide-list">' + guideItemsHtml + '</ol>' +
          '<div class="guide-card-actions">' +
            '<div class="action-pair">' +
              '<button type="button" class="btn btn-secondary" id="download-card-btn">' +
                ICONS.download +
                '<span>Simpan Gambar ke Galeri HP</span>' +
              '</button>' +
              '<button type="button" class="btn btn-whatsapp" id="share-card-btn">' +
                ICONS.share +
                '<span>Bagikan ke WhatsApp</span>' +
              '</button>' +
            '</div>' +
            (state.downloadDone ? '<p class="download-notice" role="status">Gambar panduan berhasil disimpan ke perangkat Anda.</p>' : '') +
            (state.shareNotice ? '<p class="field-hint" role="status">' + escapeHtml(state.shareNotice) + '</p>' : '') +
            renderPosterFallbackBox() +
          '</div>' +
        '</article>' +

        '<div style="margin-top:24px">' +
          '<button type="button" class="btn btn-primary btn-block" id="start-posttest-btn">' +
            '<span>Lanjut ke Kuis Penutup (6 Pertanyaan Singkat)</span>' +
          '</button>' +
        '</div>' +
      '</section>'
    );
  }

  function renderFeedback() {
    var blocksHtml = DATA.feedback.map(function (item) {
      var selectedVal = state.feedbackAnswers[item.id] || '';
      var optsHtml = item.options.map(function (opt) {
        var isSel = selectedVal === opt.value;
        return (
          '<button type="button" class="chip-option' + (isSel ? ' is-selected' : '') + '" data-fb-id="' + escapeHtml(item.id) + '" data-fb-val="' + escapeHtml(opt.value) + '" aria-pressed="' + (isSel ? 'true' : 'false') + '">' +
            escapeHtml(opt.value) +
          '</button>'
        );
      }).join('');

      return (
        '<div class="likert-block">' +
          '<span class="field-label">' + escapeHtml(item.question) + '</span>' +
          '<div class="likert-grid" role="group" aria-label="' + escapeHtml(item.question) + '">' + optsHtml + '</div>' +
        '</div>'
      );
    }).join('');

    var errHtml = state.feedbackError
      ? '<div class="form-error" role="alert">' + escapeHtml(state.feedbackError) + '</div>'
      : '';

    return (
      '<section class="stage-view narrow-stage" aria-labelledby="feedback-heading">' +
        '<div style="margin-bottom:18px">' +
          '<h1 id="feedback-heading">Pendapat Singkat Bapak/Ibu</h1>' +
          '<p class="lead" style="margin-top:8px">Bantu kami menilai apakah bahasa dan tampilan simulasi ini sudah nyaman digunakan oleh masyarakat umum.</p>' +
        '</div>' +
        '<form class="feedback-form" id="feedback-form" novalidate>' +
          blocksHtml +
          '<div class="likert-block">' +
            '<label class="field-label" for="fb-suggestion">Saran atau pesan singkat (boleh dikosongkan)</label>' +
            '<textarea class="text-area" id="fb-suggestion" maxlength="300" placeholder="Contoh: Tulisannya jelas dan mudah diikuti...">' + escapeHtml(state.suggestion) + '</textarea>' +
          '</div>' +
          errHtml +
          '<button type="submit" class="btn btn-primary btn-block">' +
            ICONS.checkCircle +
            '<span>Kirim &amp; Lihat Hasil Akhir</span>' +
          '</button>' +
        '</form>' +
      '</section>'
    );
  }

  function renderComplete() {
    var rec = state.submittedRecord;
    if (!rec) return '';
    var totalQ = DATA.postTest.length;

    var progressHeadline = '';
    if (rec.postCorrect > rec.preCorrect) {
      progressHeadline = 'Jawaban benar bertambah dari ' + rec.preCorrect + ' menjadi ' + rec.postCorrect + ' (dari ' + totalQ + ' soal)';
    } else if (rec.postCorrect === totalQ) {
      progressHeadline = 'Semua ' + totalQ + ' pertanyaan terjawab benar dengan mantap!';
    } else {
      progressHeadline = 'Jawaban benar di kuis akhir: ' + rec.postCorrect + ' dari ' + totalQ + ' soal';
    }

    var reminderHtml = '';
    if (state.missedPostItems && state.missedPostItems.length > 0) {
      reminderHtml =
        '<div class="reminder-box" aria-labelledby="reminder-heading">' +
          '<h2 id="reminder-heading">Yang perlu diingat dari kuis terakhir</h2>' +
          '<ul class="reminder-list">' +
            state.missedPostItems.map(function (item) {
              return '<li><strong>' + escapeHtml(item.topic) + ':</strong> ' + escapeHtml(item.reminder) + '</li>';
            }).join('') +
          '</ul>' +
        '</div>';
    }

    return (
      '<section class="stage-view narrow-stage" aria-labelledby="complete-heading">' +
        '<div class="score-hero">' +
          '<div class="interlude-icon">' + ICONS.checkCircle + '</div>' +
          '<h1 id="complete-heading">Terima kasih, ' + escapeHtml(rec.name) + '!</h1>' +
          '<p class="lead">Bapak/Ibu telah menyelesaikan seluruh rangkaian latihan <strong>Cyber Quest: Perisai Warga</strong>.</p>' +

          reminderHtml +

          '<div class="progress-summary-box">' +
            '<div class="progress-summary-main">' + escapeHtml(progressHeadline) + '</div>' +
            '<p class="field-hint">Skor Perisai Keamanan saat simulasi: <strong class="mono">' + rec.shieldScore + '/100</strong></p>' +
          '</div>' +

          '<div class="sync-note" role="status">' + escapeHtml(state.syncStatus || 'Jawaban Anda sudah tersimpan.') + '</div>' +

          '<div class="action-pair">' +
            '<button type="button" class="btn btn-secondary" id="download-card-btn">' +
              ICONS.download +
              '<span>Simpan Gambar ke Galeri HP</span>' +
            '</button>' +
            '<button type="button" class="btn btn-whatsapp" id="share-card-btn">' +
              ICONS.share +
              '<span>Bagikan ke Grup Keluarga</span>' +
            '</button>' +
          '</div>' +

          (state.downloadDone ? '<p class="download-notice" role="status">Gambar panduan berhasil disimpan ke perangkat Anda.</p>' : '') +
          (state.shareNotice ? '<p class="field-hint" role="status">' + escapeHtml(state.shareNotice) + '</p>' : '') +
          renderPosterFallbackBox() +

          '<button type="button" class="btn btn-primary btn-block" id="restart-btn">' +
            '<span>Ulangi dari Awal</span>' +
          '</button>' +
        '</div>' +
      '</section>'
    );
  }

  /* ========================================================================
     Tugas 3: Metrik Rekap Piloting (Absolut, % Naik, Skor Awal >= 80%, Per Butir)
     ======================================================================== */
  function isFeedbackOptionPositive(questionId, value) {
    for (var i = 0; i < DATA.feedback.length; i++) {
      if (DATA.feedback[i].id === questionId) {
        var opts = DATA.feedback[i].options;
        for (var j = 0; j < opts.length; j++) {
          if (opts[j].value === value) {
            return Boolean(opts[j].positive);
          }
        }
      }
    }
    return false;
  }

  function filterRecordsForRekap(records) {
    if (state.rekapFilter === 'target30') {
      return records.filter(function (r) {
        return TARGET_AGE_GROUPS.indexOf(r.ageGroup) !== -1;
      });
    }
    return records;
  }

  function computePilotingStats(records) {
    var count = records.length;
    if (!count) {
      return {
        count: 0,
        avgPre: 0,
        avgPost: 0,
        avgShield: 0,
        absGain: 0,
        relGainText: '–',
        improvedCount: 0,
        improvedPercent: 0,
        ceilingCount: 0,
        posUnderstandCount: 0,
        posUnderstandPct: 0,
        posReadabilityCount: 0,
        posReadabilityPct: 0,
        posHelpfulCount: 0,
        posHelpfulPct: 0,
        allThreePosCount: 0,
        allThreePosPct: 0
      };
    }

    var sumPre = 0;
    var sumPost = 0;
    var sumShield = 0;
    var improvedCount = 0;
    var ceilingCount = 0;
    var posUnderstandCount = 0;
    var posReadabilityCount = 0;
    var posHelpfulCount = 0;
    var allThreePosCount = 0;

    for (var i = 0; i < count; i++) {
      var r = records[i];
      var preP = Number(r.preScorePercent || 0);
      var postP = Number(r.postScorePercent || 0);
      sumPre += preP;
      sumPost += postP;
      sumShield += Number(r.shieldScore || 0);

      if (postP > preP) improvedCount += 1;
      if (preP >= 80) ceilingCount += 1;

      var uPos = isFeedbackOptionPositive('fb-understand', r.fbUnderstand);
      var rPos = isFeedbackOptionPositive('fb-readability', r.fbReadability);
      var hPos = isFeedbackOptionPositive('fb-helpful', r.fbHelpful);
      if (uPos) posUnderstandCount += 1;
      if (rPos) posReadabilityCount += 1;
      if (hPos) posHelpfulCount += 1;
      if (uPos && rPos && hPos) allThreePosCount += 1;
    }

    var avgPre = Math.round((sumPre / count) * 10) / 10;
    var avgPost = Math.round((sumPost / count) * 10) / 10;
    var avgShield = Math.round((sumShield / count) * 10) / 10;
    var absGain = Math.round((avgPost - avgPre) * 10) / 10;
    var relGainText = avgPre > 0
      ? (absGain >= 0 ? '+' : '') + (Math.round(((avgPost - avgPre) / avgPre) * 1000) / 10) + '%'
      : '–';

    return {
      count: count,
      avgPre: avgPre,
      avgPost: avgPost,
      avgShield: avgShield,
      absGain: absGain,
      relGainText: relGainText,
      improvedCount: improvedCount,
      improvedPercent: Math.round((improvedCount / count) * 1000) / 10,
      ceilingCount: ceilingCount,
      posUnderstandCount: posUnderstandCount,
      posUnderstandPct: Math.round((posUnderstandCount / count) * 1000) / 10,
      posReadabilityCount: posReadabilityCount,
      posReadabilityPct: Math.round((posReadabilityCount / count) * 1000) / 10,
      posHelpfulCount: posHelpfulCount,
      posHelpfulPct: Math.round((posHelpfulCount / count) * 1000) / 10,
      allThreePosCount: allThreePosCount,
      allThreePosPct: Math.round((allThreePosCount / count) * 1000) / 10
    };
  }

  function renderRekap() {
    var allRecords = getSavedRecords();
    var records = filterRecordsForRekap(allRecords);
    var stats = computePilotingStats(records);
    var webhookConfigured = Boolean(CONFIG.googleSheetsWebhookUrl && CONFIG.googleSheetsWebhookUrl.trim());
    var target30Count = allRecords.filter(function (r) {
      return TARGET_AGE_GROUPS.indexOf(r.ageGroup) !== -1;
    }).length;
    var unsyncedCount = allRecords.filter(function (r) {
      return !r.synced;
    }).length;

    var rowsHtml = '';
    if (!records.length) {
      rowsHtml = '<tr><td colspan="9" class="empty-state">Belum ada responden yang cocok dengan filter ini di perangkat ini.</td></tr>';
    } else {
      rowsHtml = records.map(function (r, idx) {
        var dt = r.submittedAt ? new Date(r.submittedAt).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' }) : '-';
        var diffStr = (r.scoreDiff > 0 ? '+' : '') + r.scoreDiff + ' poin';
        return (
          '<tr>' +
            '<td class="mono">' + (idx + 1) + '</td>' +
            '<td><strong>' + escapeHtml(r.name) + '</strong><br><span class="field-hint">' + escapeHtml(r.role) + '</span></td>' +
            '<td>' + escapeHtml(r.ageGroup) + '</td>' +
            '<td class="mono">' + r.preScorePercent + '%</td>' +
            '<td class="mono">' + r.shieldScore + '/100</td>' +
            '<td class="mono">' + r.postScorePercent + '%</td>' +
            '<td class="mono">' + escapeHtml(diffStr) + '</td>' +
            '<td>' + escapeHtml(r.fbUnderstand) + '<br><span class="field-hint">' + escapeHtml(dt) + '</span></td>' +
            '<td>' + (r.synced ? 'Terkirim' : 'Lokal') + '</td>' +
          '</tr>'
        );
      }).join('');
    }

    return (
      '<section class="stage-view" aria-labelledby="rekap-heading">' +
        '<div class="rekap-header">' +
          '<div>' +
            '<h1 id="rekap-heading">Panel Rekap Piloting (Khusus Tim Peneliti)</h1>' +
            '<p class="lead" style="margin-top:6px"><strong>Catatan penting:</strong> Panel ini hanya membaca <code>localStorage</code> perangkat yang sedang dipakai. Rekap gabungan seluruh responden ada di <strong>Google Sheets</strong>.</p>' +
          '</div>' +
          '<button type="button" class="btn btn-secondary" id="rekap-back-btn">' + ICONS.arrowLeft + '<span>Kembali ke Simulasi</span></button>' +
        '</div>' +

        '<div class="filter-bar" role="group" aria-label="Filter kelompok responden">' +
          '<button type="button" class="filter-chip' + (state.rekapFilter === 'all' ? ' is-active' : '') + '" data-rekap-filter="all">Semua Responden (' + allRecords.length + ')</button>' +
          '<button type="button" class="filter-chip' + (state.rekapFilter === 'target30' ? ' is-active' : '') + '" data-rekap-filter="target30">Sasaran Inti: Usia 30+ (' + target30Count + ')</button>' +
        '</div>' +

        '<table class="metrics-table">' +
          '<thead><tr><th>Parameter Evaluasi</th><th>Acuan Target</th><th>Capaian Lokal</th></tr></thead>' +
          '<tbody>' +
            '<tr>' +
              '<td>Jangkauan Audiens</td>' +
              '<td>Minimal ' + CONFIG.targetMetrics.minRespondents + ' responden</td>' +
              '<td class="mono"><strong>' + stats.count + ' / ' + CONFIG.targetMetrics.minRespondents + ' responden</strong></td>' +
            '</tr>' +
            '<tr>' +
              '<td>Kenaikan Pemahaman (Absolut &amp; Relatif)</td>' +
              '<td>Usulan &ge; ' + CONFIG.targetMetrics.minAbsGainPoints + ' poin absolut (konfirmasi tim)</td>' +
              '<td class="mono"><strong>' + stats.avgPre + '% ke ' + stats.avgPost + '% (' + (stats.absGain >= 0 ? '+' : '') + stats.absGain + ' poin | relatif ' + stats.relGainText + ')</strong></td>' +
            '</tr>' +
            '<tr>' +
              '<td>Responden yang Skornya Naik</td>' +
              '<td>Indikator sebaran dampak</td>' +
              '<td class="mono"><strong>' + stats.improvedPercent + '% (' + stats.improvedCount + '/' + stats.count + ')</strong></td>' +
            '</tr>' +
            '<tr>' +
              '<td>Responden Skor Awal &ge; 80% (Rawan Efek Langit-langit)</td>' +
              '<td>Catatan analisis pre-test</td>' +
              '<td class="mono"><strong>' + stats.ceilingCount + ' orang</strong></td>' +
            '</tr>' +
            '<tr>' +
              '<td>Umpan Balik Positif — Ketiga Butir Positif (konfirmasi tim)</td>' +
              '<td>Minimal ' + CONFIG.targetMetrics.minPositiveFeedbackPercent + '% responden</td>' +
              '<td class="mono"><strong>' + stats.allThreePosPct + '% (' + stats.allThreePosCount + '/' + stats.count + ')</strong></td>' +
            '</tr>' +
            '<tr>' +
              '<td>Rincian Positif per Butir Kuesioner</td>' +
              '<td>Bahasa / Tampilan / Manfaat</td>' +
              '<td class="mono"><strong>Bahasa ' + stats.posUnderstandPct + '% · Tampilan ' + stats.posReadabilityPct + '% · Manfaat ' + stats.posHelpfulPct + '%</strong></td>' +
            '</tr>' +
            '<tr>' +
              '<td>Rata-rata Skor Perisai Simulasi</td>' +
              '<td>Skala 0–100 poin</td>' +
              '<td class="mono"><strong>' + stats.avgShield + ' / 100</strong></td>' +
            '</tr>' +
          '</tbody>' +
        '</table>' +

        '<div class="sync-note" style="margin-bottom:20px">' +
          '<strong>Status Sinkronisasi Google Sheets:</strong> ' +
          (webhookConfigured
            ? 'Tersambung. Rekaman belum terkirim di perangkat ini: <strong class="mono">' + unsyncedCount + '</strong>.'
            : 'Kolom <code>googleSheetsWebhookUrl</code> di <code>config.js</code> masih kosong dan wajib diisi sebelum piloting. Rekaman lokal belum terkirim: <strong class="mono">' + unsyncedCount + '</strong>.') +
        '</div>' +

        '<div class="btn-row" style="margin-bottom:18px">' +
          '<button type="button" class="btn btn-primary" id="export-csv-btn"' + (!records.length ? ' disabled' : '') + '>' +
            ICONS.download + '<span>Unduh Data CSV (Excel)</span>' +
          '</button>' +
          '<button type="button" class="btn btn-secondary" id="copy-stats-btn"' + (!records.length ? ' disabled' : '') + '>' +
            ICONS.copy + '<span>Salin Ringkasan Statistik</span>' +
          '</button>' +
          '<button type="button" class="btn btn-secondary" id="retry-sync-btn"' + (!webhookConfigured || !unsyncedCount ? ' disabled' : '') + '>' +
            '<span>Kirim Ulang (' + unsyncedCount + ')</span>' +
          '</button>' +
          '<button type="button" class="btn btn-ghost" id="clear-data-btn"' + (!allRecords.length ? ' disabled' : '') + '>Hapus Data Lokal</button>' +
        '</div>' +
        (state.rekapNotice ? '<p class="download-notice" style="margin-bottom:14px" role="status">' + escapeHtml(state.rekapNotice) + '</p>' : '') +

        '<div class="table-scroll">' +
          '<table class="data-table">' +
            '<thead>' +
              '<tr>' +
                '<th>No</th>' +
                '<th>Nama &amp; Status</th>' +
                '<th>Usia</th>' +
                '<th>Pre</th>' +
                '<th>Perisai</th>' +
                '<th>Post</th>' +
                '<th>Selisih</th>' +
                '<th>Kemudahan &amp; Waktu</th>' +
                '<th>Sync</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>' +
      '</section>'
    );
  }

  /* ========================================================================
     Export CSV & Summary Copy (Tugas 3 & Tugas 12)
     ======================================================================== */

  function csvEscape(val) {
    var str = String(val == null ? '' : val);
    if (/[",\n\r]/.test(str)) {
      return '"' + str.replace(/"/g, '""') + '"';
    }
    return str;
  }

  function exportRecordsToCsv() {
    var records = filterRecordsForRekap(getSavedRecords());
    if (!records.length) return;

    var itemCount = Math.max(DATA.preTest.length, DATA.postTest.length);
    var header = [
      'ID Rekaman',
      'Waktu Submit',
      'Nama / Inisial',
      'Rentang Usia',
      'Status',
      'Skor Pre-Test (%)',
      'Benar Pre-Test',
      'Skor Perisai Simulasi',
      'Misi Benar (dari 4)',
      'Skor Post-Test (%)',
      'Benar Post-Test',
      'Kenaikan Absolut (Poin)',
      'Kenaikan Relatif (%)',
      'Mudah Dipahami',
      'Tampilan Jelas',
      'Membantu Waspada',
      'Semua 3 Butir Positif',
      'Status Sync',
      'Saran'
    ];

    for (var p = 1; p <= itemCount; p++) header.push('Pre-' + p);
    for (var q = 1; q <= itemCount; q++) header.push('Post-' + q);

    var lines = [header.map(csvEscape).join(',')];
    for (var i = 0; i < records.length; i++) {
      var r = records[i];
      var preItems = Array.isArray(r.preItems) ? r.preItems : [];
      var postItems = Array.isArray(r.postItems) ? r.postItems : [];
      var row = [
        r.id || '',
        r.submittedAt,
        r.name,
        r.ageGroup,
        r.role,
        r.preScorePercent,
        r.preCorrect,
        r.shieldScore,
        r.missionsCorrect,
        r.postScorePercent,
        r.postCorrect,
        r.scoreDiff,
        r.relativeGainPercent !== null && r.relativeGainPercent !== undefined ? r.relativeGainPercent : '–',
        r.fbUnderstand,
        r.fbReadability,
        r.fbHelpful,
        r.isPositiveFeedback ? 'Ya' : 'Tidak',
        r.synced ? 'Terkirim' : 'Lokal',
        r.suggestion
      ];
      for (var pi = 0; pi < itemCount; pi++) row.push(preItems[pi] !== undefined ? preItems[pi] : '');
      for (var qi = 0; qi < itemCount; qi++) row.push(postItems[qi] !== undefined ? postItems[qi] : '');
      lines.push(row.map(csvEscape).join(','));
    }

    var blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = state.rekapFilter === 'target30'
      ? 'Rekap-Piloting-Usia30Plus-Cyber-Quest.csv'
      : 'Rekap-Piloting-Cyber-Quest.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function copyStatsSummary() {
    var records = filterRecordsForRekap(getSavedRecords());
    var stats = computePilotingStats(records);
    var scopeLabel = state.rekapFilter === 'target30' ? 'Sasaran Inti Usia 30+' : 'Seluruh Responden';
    var summaryText = [
      'Rekap Uji Coba Terbatas (' + scopeLabel + ' — Data Lokal Perangkat) — Cyber Quest: Perisai Warga',
      '- Jumlah Responden: ' + stats.count + ' orang',
      '- Rata-rata Skor Pre-Test: ' + stats.avgPre + '%',
      '- Rata-rata Skor Post-Test: ' + stats.avgPost + '%',
      '- Kenaikan Pemahaman (Absolut): ' + (stats.absGain >= 0 ? '+' : '') + stats.absGain + ' poin (relatif: ' + stats.relGainText + ')',
      '- Persentase Responden yang Skornya Naik: ' + stats.improvedPercent + '% (' + stats.improvedCount + '/' + stats.count + ')',
      '- Responden Skor Awal >= 80%: ' + stats.ceilingCount + ' orang',
      '- Rata-rata Skor Perisai Simulasi: ' + stats.avgShield + '/100',
      '- Umpan Balik Positif (Ketiga Butir Positif): ' + stats.allThreePosPct + '% (' + stats.allThreePosCount + '/' + stats.count + ')',
      '- Rincian per Butir: Bahasa ' + stats.posUnderstandPct + '% | Tampilan ' + stats.posReadabilityPct + '% | Manfaat ' + stats.posHelpfulPct + '%'
    ].join('\n');

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summaryText).then(function () {
        state.rekapNotice = 'Ringkasan statistik berhasil disalin ke clipboard.';
        render();
      });
    } else {
      state.rekapNotice = 'Salin manual tidak didukung di browser ini; gunakan tombol Unduh CSV.';
      render();
    }
  }

  /* ========================================================================
     Master Render & Event Binding
     ======================================================================== */

  function render() {
    clearCallTimer();
    updateHeaderChrome();

    var html = '';
    if (state.view === 'welcome') {
      html = renderWelcome();
    } else if (state.view === 'pretest') {
      html = renderQuiz('pretest');
    } else if (state.view === 'pretest-done') {
      html = renderPretestDone();
    } else if (state.view === 'mission') {
      html = renderMission();
    } else if (state.view === 'summary') {
      html = renderSummary();
    } else if (state.view === 'posttest') {
      html = renderQuiz('posttest');
    } else if (state.view === 'feedback') {
      html = renderFeedback();
    } else if (state.view === 'complete') {
      html = renderComplete();
    } else if (state.view === 'rekap') {
      html = renderRekap();
    }

    mainEl.innerHTML = html;
    bindViewEvents();

    if (state.view === 'mission' && DATA.missions[state.missionIndex].phoneType === 'vishing-call') {
      startCallTimer();
    }
  }

  function bindViewEvents() {
    var resumeContinueBtn = document.getElementById('resume-continue-btn');
    if (resumeContinueBtn) {
      resumeContinueBtn.addEventListener('click', function () {
        resumeFromSavedProgress(state.savedProgressPrompt);
        render();
        scrollToStageTop();
      });
    }

    var resumeFreshBtn = document.getElementById('resume-fresh-btn');
    if (resumeFreshBtn) {
      resumeFreshBtn.addEventListener('click', function () {
        clearSavedProgress();
        render();
      });
    }

    var onboardingForm = document.getElementById('onboarding-form');
    if (onboardingForm) {
      var nameInput = document.getElementById('resp-name');
      if (nameInput) {
        nameInput.addEventListener('input', function (e) {
          state.respondent.name = e.target.value;
          state.formError = '';
        });
      }

      var ageBtns = mainEl.querySelectorAll('[data-age]');
      for (var i = 0; i < ageBtns.length; i++) {
        ageBtns[i].addEventListener('click', function () {
          state.respondent.ageGroup = this.getAttribute('data-age');
          state.formError = '';
          render();
        });
      }

      var sizeBtns = mainEl.querySelectorAll('[data-text-size]');
      for (var s = 0; s < sizeBtns.length; s++) {
        sizeBtns[s].addEventListener('click', function () {
          applyLargeText(this.getAttribute('data-text-size') === 'large');
          render();
        });
      }

      var roleBtns = mainEl.querySelectorAll('[data-role]');
      for (var j = 0; j < roleBtns.length; j++) {
        roleBtns[j].addEventListener('click', function () {
          state.respondent.role = this.getAttribute('data-role');
          state.formError = '';
          render();
        });
      }

      onboardingForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var trimmedName = state.respondent.name.trim();
        if (!trimmedName) {
          state.formError = 'Mohon isi nama panggilan atau inisial terlebih dahulu.';
          render();
          var inputEl = document.getElementById('resp-name');
          if (inputEl) inputEl.focus();
          return;
        }
        if (!state.respondent.ageGroup) {
          state.formError = 'Mohon pilih salah satu rentang usia di atas.';
          render();
          return;
        }
        if (!state.respondent.role) {
          state.formError = 'Mohon pilih aktivitas sehari-hari Bapak/Ibu.';
          render();
          return;
        }

        state.respondent.name = trimmedName;
        state.formError = '';
        state.savedProgressPrompt = null;
        state.view = 'pretest';
        state.preIndex = 0;
        saveProgress();
        render();
        scrollToStageTop();
      });
    }

    var quizChoiceBtns = mainEl.querySelectorAll('[data-quiz-choice]');
    for (var q = 0; q < quizChoiceBtns.length; q++) {
      quizChoiceBtns[q].addEventListener('click', function () {
        var idx = Number(this.getAttribute('data-quiz-choice'));
        if (state.view === 'pretest') {
          var preQ = DATA.preTest[state.preIndex];
          state.preAnswers[preQ.id] = preQ.options[idx];
        } else if (state.view === 'posttest') {
          var postQ = DATA.postTest[state.postIndex];
          state.postAnswers[postQ.id] = postQ.options[idx];
        }
        saveProgress();
        render();
        var nextBtn = document.getElementById('quiz-next-btn');
        if (nextBtn) {
          nextBtn.scrollIntoView({ behavior: scrollBehavior(), block: 'nearest' });
        }
      });
    }

    var quizPrevBtn = document.getElementById('quiz-prev-btn');
    if (quizPrevBtn) {
      quizPrevBtn.addEventListener('click', function () {
        if (state.view === 'pretest' && state.preIndex > 0) {
          state.preIndex -= 1;
        } else if (state.view === 'posttest' && state.postIndex > 0) {
          state.postIndex -= 1;
        }
        saveProgress();
        render();
        scrollToStageTop();
      });
    }

    var quizNextBtn = document.getElementById('quiz-next-btn');
    if (quizNextBtn) {
      quizNextBtn.addEventListener('click', function () {
        if (state.view === 'pretest') {
          if (state.preIndex < DATA.preTest.length - 1) {
            state.preIndex += 1;
          } else {
            state.view = 'pretest-done';
          }
        } else if (state.view === 'posttest') {
          if (state.postIndex < DATA.postTest.length - 1) {
            state.postIndex += 1;
          } else {
            state.view = 'feedback';
          }
        }
        saveProgress();
        render();
        scrollToStageTop();
      });
    }

    var startMissionsBtn = document.getElementById('start-missions-btn');
    if (startMissionsBtn) {
      startMissionsBtn.addEventListener('click', function () {
        state.view = 'mission';
        state.missionIndex = 0;
        state.pendingMissionChoiceId = null;
        state.inspectedApk = false;
        state.phoneHintVisible = false;
        saveProgress();
        render();
        scrollToStageTop();
      });
    }

    var apkBtns = mainEl.querySelectorAll('[data-inspect-apk]');
    for (var a = 0; a < apkBtns.length; a++) {
      apkBtns[a].addEventListener('click', function () {
        if (!state.inspectedApk) {
          state.inspectedApk = true;
          render();
        }
      });
    }

    var phoneDecorBtns = mainEl.querySelectorAll('[data-phone-decor]');
    for (var dIdx = 0; dIdx < phoneDecorBtns.length; dIdx++) {
      phoneDecorBtns[dIdx].addEventListener('click', function () {
        if (!state.phoneHintVisible) {
          state.phoneHintVisible = true;
          render();
        }
      });
    }

    // Tombol merah tutup telepon di Misi 2 memilih opsi aman m2-b (tetap lewat konfirmasi agar ramah salah klik)
    var m2EndCallBtn = mainEl.querySelector('[data-m2-endcall]');
    if (m2EndCallBtn) {
      m2EndCallBtn.addEventListener('click', function () {
        stageMissionChoice('m2-b');
      });
    }

    var missionChoiceBtns = mainEl.querySelectorAll('[data-mission-choice]');
    for (var m = 0; m < missionChoiceBtns.length; m++) {
      missionChoiceBtns[m].addEventListener('click', function () {
        stageMissionChoice(this.getAttribute('data-mission-choice'));
      });
    }

    var confirmMissionBtn = document.getElementById('confirm-mission-btn');
    if (confirmMissionBtn) {
      confirmMissionBtn.addEventListener('click', confirmMissionChoice);
    }

    var nextMissionBtn = document.getElementById('next-mission-btn');
    if (nextMissionBtn) {
      nextMissionBtn.addEventListener('click', function () {
        if (state.missionIndex < DATA.missions.length - 1) {
          state.missionIndex += 1;
          state.pendingMissionChoiceId = null;
          state.inspectedApk = false;
          state.phoneHintVisible = false;
        } else {
          state.view = 'summary';
          state.pendingMissionChoiceId = null;
          state.shareNotice = '';
          state.posterFallbackUrl = '';
        }
        saveProgress();
        render();
        scrollToStageTop();
      });
    }

    var downloadCardBtn = document.getElementById('download-card-btn');
    if (downloadCardBtn) {
      downloadCardBtn.addEventListener('click', function () {
        if (global.CyberQuestPoster) {
          global.CyberQuestPoster.downloadSafetyGuideCard(getPosterOptions());
          state.downloadDone = true;
          render();
        }
      });
    }

    var shareCardBtn = document.getElementById('share-card-btn');
    if (shareCardBtn) {
      shareCardBtn.addEventListener('click', handleShareGuideCard);
    }

    var startPosttestBtn = document.getElementById('start-posttest-btn');
    if (startPosttestBtn) {
      startPosttestBtn.addEventListener('click', function () {
        state.view = 'posttest';
        state.postIndex = 0;
        saveProgress();
        render();
        scrollToStageTop();
      });
    }

    var fbBtns = mainEl.querySelectorAll('[data-fb-id]');
    for (var f = 0; f < fbBtns.length; f++) {
      fbBtns[f].addEventListener('click', function () {
        var fbId = this.getAttribute('data-fb-id');
        var fbVal = this.getAttribute('data-fb-val');
        state.feedbackAnswers[fbId] = fbVal;
        state.feedbackError = '';
        saveProgress();
        render();
      });
    }

    var suggestionEl = document.getElementById('fb-suggestion');
    if (suggestionEl) {
      suggestionEl.addEventListener('input', function (e) {
        state.suggestion = e.target.value;
        saveProgress();
      });
    }

    var feedbackForm = document.getElementById('feedback-form');
    if (feedbackForm) {
      feedbackForm.addEventListener('submit', function (e) {
        e.preventDefault();
        for (var qIdx = 0; qIdx < DATA.feedback.length; qIdx++) {
          var qItem = DATA.feedback[qIdx];
          if (!state.feedbackAnswers[qItem.id]) {
            state.feedbackError = 'Mohon pilih jawaban untuk ketiga pertanyaan pendapat singkat di atas.';
            render();
            return;
          }
        }

        var preEval = evaluateItems(DATA.preTest, state.preAnswers);
        var postEval = evaluateItems(DATA.postTest, state.postAnswers);
        var preScorePercent = toPercent(preEval.correct, DATA.preTest.length);
        var postScorePercent = toPercent(postEval.correct, DATA.postTest.length);
        var scoreDiff = postScorePercent - preScorePercent;
        var relativeGainPercent = preScorePercent > 0
          ? Math.round(((postScorePercent - preScorePercent) / preScorePercent) * 1000) / 10
          : null;

        var missionsCorrect = 0;
        for (var mIdx = 0; mIdx < DATA.missions.length; mIdx++) {
          var mRes = state.missionResults[DATA.missions[mIdx].id];
          if (mRes && mRes.isSafe) {
            missionsCorrect += 1;
          }
        }

        var fbUnderstand = state.feedbackAnswers['fb-understand'] || '';
        var fbReadability = state.feedbackAnswers['fb-readability'] || '';
        var fbHelpful = state.feedbackAnswers['fb-helpful'] || '';
        // Tugas 3: Definisi umpan balik positif = ketiga butir positif (perlu konfirmasi tim)
        var isPositiveFeedback =
          isFeedbackOptionPositive('fb-understand', fbUnderstand) &&
          isFeedbackOptionPositive('fb-readability', fbReadability) &&
          isFeedbackOptionPositive('fb-helpful', fbHelpful);

        var record = {
          id: generateRecordId(),
          synced: false,
          submittedAt: new Date().toISOString(),
          name: state.respondent.name,
          ageGroup: state.respondent.ageGroup,
          role: state.respondent.role,
          preCorrect: preEval.correct,
          preScorePercent: preScorePercent,
          preItems: preEval.items,
          shieldScore: state.shieldScore,
          missionsCorrect: missionsCorrect,
          postCorrect: postEval.correct,
          postScorePercent: postScorePercent,
          postItems: postEval.items,
          scoreDiff: scoreDiff,
          relativeGainPercent: relativeGainPercent,
          fbUnderstand: fbUnderstand,
          fbReadability: fbReadability,
          fbHelpful: fbHelpful,
          isPositiveFeedback: isPositiveFeedback,
          suggestion: state.suggestion.trim()
        };

        saveRecordLocally(record);
        clearSavedProgress();
        state.submittedRecord = record;
        state.missedPostItems = getMissedPostItems(state.postAnswers);
        state.view = 'complete';
        state.downloadDone = false;
        state.shareNotice = '';
        state.posterFallbackUrl = '';
        sendRecordToGoogleSheets(record);
        render();
        scrollToStageTop();
      });
    }

    var restartBtn = document.getElementById('restart-btn');
    if (restartBtn) {
      restartBtn.addEventListener('click', function () {
        clearSavedProgress();
        state = createInitialState();
        render();
        scrollToStageTop();
      });
    }

    var rekapFilterBtns = mainEl.querySelectorAll('[data-rekap-filter]');
    for (var rf = 0; rf < rekapFilterBtns.length; rf++) {
      rekapFilterBtns[rf].addEventListener('click', function () {
        state.rekapFilter = this.getAttribute('data-rekap-filter');
        state.rekapNotice = '';
        render();
      });
    }

    var rekapBackBtn = document.getElementById('rekap-back-btn');
    if (rekapBackBtn) {
      rekapBackBtn.addEventListener('click', function () {
        state.view = state.previousView || 'welcome';
        state.rekapNotice = '';
        render();
        scrollToStageTop();
      });
    }

    var exportCsvBtn = document.getElementById('export-csv-btn');
    if (exportCsvBtn) {
      exportCsvBtn.addEventListener('click', exportRecordsToCsv);
    }

    var copyStatsBtn = document.getElementById('copy-stats-btn');
    if (copyStatsBtn) {
      copyStatsBtn.addEventListener('click', copyStatsSummary);
    }

    var retrySyncBtn = document.getElementById('retry-sync-btn');
    if (retrySyncBtn) {
      retrySyncBtn.addEventListener('click', function () {
        state.rekapNotice = 'Mencoba mengirim ulang rekaman yang belum terkirim...';
        render();
        retryUnsyncedRecords(function (sentCount, totalPending) {
          state.rekapNotice = totalPending
            ? 'Pengiriman ulang selesai (' + sentCount + ' dari ' + totalPending + ' rekaman dikirim).'
            : 'Tidak ada rekaman yang perlu dikirim ulang.';
          render();
        });
      });
    }

    var clearDataBtn = document.getElementById('clear-data-btn');
    if (clearDataBtn) {
      clearDataBtn.addEventListener('click', function () {
        if (window.confirm('Yakin ingin menghapus seluruh data responden uji coba yang tersimpan di browser ini?')) {
          localStorage.removeItem(CONFIG.localStorageKey);
          state.rekapNotice = 'Data lokal telah dikosongkan.';
          render();
        }
      });
    }
  }

  /* ========================================================================
     Global Chrome Controls & Initialization
     ======================================================================== */
  if (textSizeToggleBtn) {
    textSizeToggleBtn.addEventListener('click', function () {
      applyLargeText(!state.largeText);
      if (state.view === 'welcome') {
        render();
      }
    });
  }

  brandHomeBtn.addEventListener('click', function () {
    if (state.view === 'welcome') return;
    if (state.view === 'rekap') {
      state.view = state.previousView || 'welcome';
      render();
      scrollToStageTop();
      return;
    }
    if (state.view === 'complete' || window.confirm('Kembali ke halaman awal? Progres simulasi saat ini akan diulang dari awal.')) {
      clearSavedProgress();
      state = createInitialState();
      render();
      scrollToStageTop();
    }
  });

  window.addEventListener('online', function () {
    retryUnsyncedRecords(function () {
      if (state.view === 'rekap') {
        render();
      }
    });
  });

  // Pulihkan ukuran huruf & cek kemajuan tersimpan saat halaman dimuat
  applyLargeText(state.largeText);
  state.savedProgressPrompt = loadSavedProgress();

  if (window.location.search.indexOf('rekap=1') !== -1) {
    state.previousView = 'welcome';
    state.view = 'rekap';
  }

  retryUnsyncedRecords();
  render();
})(window);
