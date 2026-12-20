(function (global) {
  'use strict';

  var CONFIG = global.CYBER_QUEST_CONFIG;
  var DATA = global.CYBER_QUEST_DATA;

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

  var callTimerInterval = null;
  var callSeconds = 18;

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
      largeText: document.documentElement.classList.contains('text-large'),
      formError: '',
      preIndex: 0,
      preAnswers: {},
      missionIndex: 0,
      shieldScore: 100,
      missionResults: {},
      inspectedApk: false,
      phoneHintVisible: false,
      postIndex: 0,
      postAnswers: {},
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
      copyNotice: ''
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

  function applyLargeText(enabled) {
    state.largeText = Boolean(enabled);
    document.documentElement.classList.toggle('text-large', state.largeText);
  }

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

  function countCorrect(questions, answersMap) {
    var correct = 0;
    for (var i = 0; i < questions.length; i++) {
      var q = questions[i];
      if (answersMap[q.id] === q.correctIndex) {
        correct += 1;
      }
    }
    return correct;
  }

  function getMissedPostItems(answersMap) {
    var missed = [];
    for (var i = 0; i < DATA.postTest.length; i++) {
      var q = DATA.postTest[i];
      if (answersMap[q.id] !== q.correctIndex && q.reminder) {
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

  function getSavedRecords() {
    try {
      var raw = localStorage.getItem(CONFIG.localStorageKey);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveRecordLocally(record) {
    try {
      var records = getSavedRecords();
      records.push(record);
      localStorage.setItem(CONFIG.localStorageKey, JSON.stringify(records));
      return true;
    } catch (e) {
      return false;
    }
  }

  function sendRecordToGoogleSheets(record) {
    var url = CONFIG.googleSheetsWebhookUrl ? CONFIG.googleSheetsWebhookUrl.trim() : '';
    if (!url) {
      state.syncStatus = 'Jawaban tersimpan aman di perangkat ini.';
      return;
    }

    state.syncStatus = 'Mengirim jawaban ke formulir rekap tim...';
    render();

    fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(record)
    })
      .then(function () {
        state.syncStatus = 'Jawaban telah dikirim ke formulir rekap tim dan tersimpan di perangkat ini.';
        render();
      })
      .catch(function () {
        state.syncStatus = 'Jawaban tersimpan di perangkat ini (pengiriman online terkendala jaringan).';
        render();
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
      '4. Kunci WhatsApp dengan PIN Verifikasi Dua Langkah & telepon langsung suara kerabat jika ada chat pinjam uang.',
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

  function handleShareGuideCard() {
    if (!global.CyberQuestPoster) {
      window.open(getWhatsAppShareUrl(), '_blank', 'noopener,noreferrer');
      return;
    }
    var shareText = getWhatsAppShareText();
    global.CyberQuestPoster.shareSafetyGuideImage(
      { shieldScore: state.shieldScore, playerName: state.respondent.name },
      shareText
    ).then(function (res) {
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
     Renderers per View
     ======================================================================== */

  function renderWelcome() {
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
      '<section class="stage-view welcome-grid" aria-labelledby="welcome-heading">' +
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
            '<p class="field-hint">Isi singkat untuk mencatat hasil latihan Bapak/Ibu sebelum memulai simulasi.</p>' +
            '<div class="field-group">' +
              '<label class="field-label" for="resp-name">Nama / Panggilan Bapak atau Ibu</label>' +
              '<input class="text-input" id="resp-name" name="name" type="text" maxlength="60" placeholder="Contoh: Bu Sari atau Pak Budi" value="' + escapeHtml(state.respondent.name) + '" autocomplete="given-name">' +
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
      '</section>'
    );
  }

  function renderQuiz(mode) {
    var isPre = mode === 'pretest';
    var questions = isPre ? DATA.preTest : DATA.postTest;
    var index = isPre ? state.preIndex : state.postIndex;
    var answers = isPre ? state.preAnswers : state.postAnswers;
    var q = questions[index];
    var selectedIdx = answers[q.id];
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
                '<button type="button" class="call-circle end-call" data-phone-decor="true" aria-label="Gambar contoh tombol tutup telepon">' + ICONS.phoneOff + '</button>' +
                '<button type="button" class="call-circle" data-phone-decor="true" aria-label="Gambar contoh tombol pengeras suara">' + ICONS.volume + '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        hintToastHtml +
        '<p class="phone-caption">Gambar contoh panggilan telepon penipu sambil masuk SMS kode OTP. Pilih tindakan di bawah.</p>'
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
      if (chosenObj) {
        if (ch.id === chosenObj.id) {
          cls += ch.isSafe ? ' is-correct' : ' is-wrong';
        } else if (ch.isSafe) {
          cls += ' is-correct';
        }
      }
      return (
        '<button type="button" class="' + cls + '" data-mission-choice="' + escapeHtml(ch.id) + '"' + (chosenObj ? ' disabled' : '') + '>' +
          '<span class="choice-letter">' + letters[idx] + '</span>' +
          '<span>' + escapeHtml(ch.label) + '</span>' +
        '</button>'
      );
    }).join('');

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

          '<div class="sync-note" role="status">' + escapeHtml(state.syncStatus) + '</div>' +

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
        relGain: 0,
        positiveCount: 0,
        positivePercent: 0
      };
    }

    var sumPre = 0;
    var sumPost = 0;
    var sumShield = 0;
    var positiveCount = 0;

    for (var i = 0; i < count; i++) {
      sumPre += Number(records[i].preScorePercent || 0);
      sumPost += Number(records[i].postScorePercent || 0);
      sumShield += Number(records[i].shieldScore || 0);
      if (records[i].isPositiveFeedback) {
        positiveCount += 1;
      }
    }

    var avgPre = Math.round((sumPre / count) * 10) / 10;
    var avgPost = Math.round((sumPost / count) * 10) / 10;
    var avgShield = Math.round((sumShield / count) * 10) / 10;
    var absGain = Math.round((avgPost - avgPre) * 10) / 10;
    var relGain = avgPre > 0 ? Math.round(((avgPost - avgPre) / avgPre) * 1000) / 10 : absGain;
    var positivePercent = Math.round((positiveCount / count) * 1000) / 10;

    return {
      count: count,
      avgPre: avgPre,
      avgPost: avgPost,
      avgShield: avgShield,
      absGain: absGain,
      relGain: relGain,
      positiveCount: positiveCount,
      positivePercent: positivePercent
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

    var rowsHtml = '';
    if (!records.length) {
      rowsHtml = '<tr><td colspan="8" class="empty-state">Belum ada responden yang cocok dengan filter ini di perangkat ini.</td></tr>';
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
          '</tr>'
        );
      }).join('');
    }

    return (
      '<section class="stage-view" aria-labelledby="rekap-heading">' +
        '<div class="rekap-header">' +
          '<div>' +
            '<h1 id="rekap-heading">Panel Rekap Piloting (Khusus Tim Peneliti)</h1>' +
            '<p class="lead" style="margin-top:6px">Pemantauan Indikator Keberhasilan Proposal (Bab 1.4) menggunakan kenaikan <strong>poin persentase absolut</strong> sebagai ukuran utama.</p>' +
          '</div>' +
          '<button type="button" class="btn btn-secondary" id="rekap-back-btn">' + ICONS.arrowLeft + '<span>Kembali ke Simulasi</span></button>' +
        '</div>' +

        '<div class="filter-bar" role="group" aria-label="Filter kelompok responden">' +
          '<button type="button" class="filter-chip' + (state.rekapFilter === 'all' ? ' is-active' : '') + '" data-rekap-filter="all">Semua Responden (' + allRecords.length + ')</button>' +
          '<button type="button" class="filter-chip' + (state.rekapFilter === 'target30' ? ' is-active' : '') + '" data-rekap-filter="target30">Sasaran Inti: Usia 30+ (' + target30Count + ')</button>' +
        '</div>' +

        '<table class="metrics-table">' +
          '<thead><tr><th>Parameter Evaluasi</th><th>Target Proposal</th><th>Capaian Saat Ini</th></tr></thead>' +
          '<tbody>' +
            '<tr>' +
              '<td>Jangkauan Audiens</td>' +
              '<td>Minimal ' + CONFIG.targetMetrics.minRespondents + ' responden</td>' +
              '<td class="mono"><strong>' + stats.count + ' / ' + CONFIG.targetMetrics.minRespondents + ' responden</strong></td>' +
            '</tr>' +
            '<tr>' +
              '<td>Peningkatan Pemahaman (Utama: Poin Absolut)</td>' +
              '<td>Kenaikan minimal 25–30 poin</td>' +
              '<td class="mono"><strong>' + stats.avgPre + '% ke ' + stats.avgPost + '% (' + (stats.absGain >= 0 ? '+' : '') + stats.absGain + ' poin absolut | relatif ' + (stats.relGain >= 0 ? '+' : '') + stats.relGain + '%)</strong></td>' +
            '</tr>' +
            '<tr>' +
              '<td>Umpan Balik Positif (Mudah Dipahami)</td>' +
              '<td>Minimal ' + CONFIG.targetMetrics.minPositiveFeedbackPercent + '% responden</td>' +
              '<td class="mono"><strong>' + stats.positivePercent + '% (' + stats.positiveCount + '/' + stats.count + ')</strong></td>' +
            '</tr>' +
            '<tr>' +
              '<td>Rata-rata Skor Perisai Simulasi</td>' +
              '<td>Skala 0–100 poin</td>' +
              '<td class="mono"><strong>' + stats.avgShield + ' / 100</strong></td>' +
            '</tr>' +
          '</tbody>' +
        '</table>' +

        '<div class="sync-note" style="margin-bottom:20px">' +
          '<strong>Status Sinkronisasi Online (Google Sheets):</strong> ' +
          (webhookConfigured
            ? 'Tersambung — setiap jawaban dikirim ke URL Web App di <code>config.js</code> (pastikan sudah diuji 1 kali di Google Sheets sebelum disebar).'
            : 'Mode Lokal — tempel URL Web App dari <code>google-apps-script.js</code> ke file <code>config.js</code> agar data dari HP warga terkumpul otomatis.') +
        '</div>' +

        '<div class="btn-row" style="margin-bottom:18px">' +
          '<button type="button" class="btn btn-primary" id="export-csv-btn"' + (!records.length ? ' disabled' : '') + '>' +
            ICONS.download + '<span>Unduh Data CSV (Excel)</span>' +
          '</button>' +
          '<button type="button" class="btn btn-secondary" id="copy-stats-btn"' + (!records.length ? ' disabled' : '') + '>' +
            ICONS.copy + '<span>Salin Ringkasan Statistik</span>' +
          '</button>' +
          '<button type="button" class="btn btn-ghost" id="clear-data-btn"' + (!allRecords.length ? ' disabled' : '') + '>Hapus Data Lokal</button>' +
        '</div>' +
        (state.copyNotice ? '<p class="download-notice" style="margin-bottom:14px" role="status">' + escapeHtml(state.copyNotice) + '</p>' : '') +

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
              '</tr>' +
            '</thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>' +
      '</section>'
    );
  }

  /* ========================================================================
     Export CSV & Summary Copy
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

    var header = [
      'Waktu Submit',
      'Nama',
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
      'Umpan Balik Positif',
      'Saran'
    ];

    var lines = [header.map(csvEscape).join(',')];
    for (var i = 0; i < records.length; i++) {
      var r = records[i];
      lines.push([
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
        r.relativeGainPercent,
        r.fbUnderstand,
        r.fbReadability,
        r.fbHelpful,
        r.isPositiveFeedback ? 'Ya' : 'Tidak',
        r.suggestion
      ].map(csvEscape).join(','));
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
      'Rekap Uji Coba Terbatas (' + scopeLabel + ') — Cyber Quest: Perisai Warga',
      '- Jumlah Responden: ' + stats.count + ' orang',
      '- Rata-rata Skor Pre-Test: ' + stats.avgPre + '%',
      '- Rata-rata Skor Post-Test: ' + stats.avgPost + '%',
      '- Kenaikan Pemahaman (Utama - Poin Absolut): ' + (stats.absGain >= 0 ? '+' : '') + stats.absGain + ' poin (relatif ' + (stats.relGain >= 0 ? '+' : '') + stats.relGain + '%)',
      '- Rata-rata Skor Perisai Simulasi: ' + stats.avgShield + '/100',
      '- Umpan Balik Positif (Mudah/Sangat Mudah Dipahami): ' + stats.positivePercent + '% (' + stats.positiveCount + '/' + stats.count + ' responden)'
    ].join('\n');

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summaryText).then(function () {
        state.copyNotice = 'Ringkasan statistik berhasil disalin ke clipboard.';
        render();
      });
    } else {
      state.copyNotice = 'Salin manual tidak didukung di browser ini; gunakan tombol Unduh CSV.';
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
          state.formError = 'Mohon isi nama atau panggilan singkat Bapak/Ibu terlebih dahulu.';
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
        state.view = 'pretest';
        state.preIndex = 0;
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
          state.preAnswers[preQ.id] = idx;
        } else if (state.view === 'posttest') {
          var postQ = DATA.postTest[state.postIndex];
          state.postAnswers[postQ.id] = idx;
        }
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
        render();
        scrollToStageTop();
      });
    }

    var startMissionsBtn = document.getElementById('start-missions-btn');
    if (startMissionsBtn) {
      startMissionsBtn.addEventListener('click', function () {
        state.view = 'mission';
        state.missionIndex = 0;
        state.inspectedApk = false;
        state.phoneHintVisible = false;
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

    var missionChoiceBtns = mainEl.querySelectorAll('[data-mission-choice]');
    for (var m = 0; m < missionChoiceBtns.length; m++) {
      missionChoiceBtns[m].addEventListener('click', function () {
        var mission = DATA.missions[state.missionIndex];
        if (state.missionResults[mission.id]) return;

        var choiceId = this.getAttribute('data-mission-choice');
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
        state.phoneHintVisible = false;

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
      });
    }

    var nextMissionBtn = document.getElementById('next-mission-btn');
    if (nextMissionBtn) {
      nextMissionBtn.addEventListener('click', function () {
        if (state.missionIndex < DATA.missions.length - 1) {
          state.missionIndex += 1;
          state.inspectedApk = false;
          state.phoneHintVisible = false;
        } else {
          state.view = 'summary';
          state.shareNotice = '';
          state.posterFallbackUrl = '';
        }
        render();
        scrollToStageTop();
      });
    }

    var downloadCardBtn = document.getElementById('download-card-btn');
    if (downloadCardBtn) {
      downloadCardBtn.addEventListener('click', function () {
        if (global.CyberQuestPoster) {
          global.CyberQuestPoster.downloadSafetyGuideCard({
            shieldScore: state.shieldScore,
            playerName: state.respondent.name
          });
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
        render();
      });
    }

    var suggestionEl = document.getElementById('fb-suggestion');
    if (suggestionEl) {
      suggestionEl.addEventListener('input', function (e) {
        state.suggestion = e.target.value;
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

        var preCorrect = countCorrect(DATA.preTest, state.preAnswers);
        var postCorrect = countCorrect(DATA.postTest, state.postAnswers);
        var preScorePercent = toPercent(preCorrect, DATA.preTest.length);
        var postScorePercent = toPercent(postCorrect, DATA.postTest.length);
        var scoreDiff = postScorePercent - preScorePercent;
        var relativeGainPercent = preScorePercent > 0
          ? Math.round(((postScorePercent - preScorePercent) / preScorePercent) * 1000) / 10
          : scoreDiff;

        var missionsCorrect = 0;
        for (var mIdx = 0; mIdx < DATA.missions.length; mIdx++) {
          var mRes = state.missionResults[DATA.missions[mIdx].id];
          if (mRes && mRes.isSafe) {
            missionsCorrect += 1;
          }
        }

        var fbUnderstand = state.feedbackAnswers['fb-understand'] || '';
        var isPositiveFeedback = fbUnderstand === 'Sangat Mudah' || fbUnderstand === 'Mudah';

        var record = {
          submittedAt: new Date().toISOString(),
          name: state.respondent.name,
          ageGroup: state.respondent.ageGroup,
          role: state.respondent.role,
          preCorrect: preCorrect,
          preScorePercent: preScorePercent,
          shieldScore: state.shieldScore,
          missionsCorrect: missionsCorrect,
          postCorrect: postCorrect,
          postScorePercent: postScorePercent,
          scoreDiff: scoreDiff,
          relativeGainPercent: relativeGainPercent,
          fbUnderstand: fbUnderstand,
          fbReadability: state.feedbackAnswers['fb-readability'] || '',
          fbHelpful: state.feedbackAnswers['fb-helpful'] || '',
          isPositiveFeedback: isPositiveFeedback,
          suggestion: state.suggestion.trim()
        };

        saveRecordLocally(record);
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
        state = createInitialState();
        render();
        scrollToStageTop();
      });
    }

    var rekapFilterBtns = mainEl.querySelectorAll('[data-rekap-filter]');
    for (var rf = 0; rf < rekapFilterBtns.length; rf++) {
      rekapFilterBtns[rf].addEventListener('click', function () {
        state.rekapFilter = this.getAttribute('data-rekap-filter');
        state.copyNotice = '';
        render();
      });
    }

    var rekapBackBtn = document.getElementById('rekap-back-btn');
    if (rekapBackBtn) {
      rekapBackBtn.addEventListener('click', function () {
        state.view = state.previousView || 'welcome';
        state.copyNotice = '';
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

    var clearDataBtn = document.getElementById('clear-data-btn');
    if (clearDataBtn) {
      clearDataBtn.addEventListener('click', function () {
        if (window.confirm('Yakin ingin menghapus seluruh data responden uji coba yang tersimpan di browser ini?')) {
          localStorage.removeItem(CONFIG.localStorageKey);
          state.copyNotice = 'Data lokal telah dikosongkan.';
          render();
        }
      });
    }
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
      state = createInitialState();
      render();
      scrollToStageTop();
    }
  });

  if (window.location.search.indexOf('rekap=1') !== -1) {
    state.previousView = 'welcome';
    state.view = 'rekap';
  }

  render();
})(window);
