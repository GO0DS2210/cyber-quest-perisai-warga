(function (global) {
  'use strict';

  function roundRectPath(ctx, x, y, width, height, radius) {
    var r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    var words = text.split(' ');
    var line = '';
    var currentY = y;

    for (var i = 0; i < words.length; i++) {
      var testLine = line ? line + ' ' + words[i] : words[i];
      var metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && line) {
        ctx.fillText(line, x, currentY);
        line = words[i];
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) {
      ctx.fillText(line, x, currentY);
    }
    return currentY;
  }

  function drawShieldMark(ctx, cx, cy, size) {
    ctx.save();
    ctx.translate(cx, cy);
    var s = size / 48;
    ctx.scale(s, s);
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.lineTo(20, -16);
    ctx.lineTo(20, 2);
    ctx.bezierCurveTo(20, 15, 10, 22, 0, 26);
    ctx.bezierCurveTo(-10, 22, -20, 15, -20, 2);
    ctx.lineTo(-20, -16);
    ctx.closePath();
    ctx.fillStyle = '#E8F6EE';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-8, 1);
    ctx.lineTo(-2, 7);
    ctx.lineTo(10, -6);
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#135D43';
    ctx.stroke();
    ctx.restore();
  }

  function buildSafetyGuideCanvas(options) {
    var opts = options || {};
    var steps = (global.CYBER_QUEST_DATA && global.CYBER_QUEST_DATA.guideSteps) || [];
    var score = typeof opts.shieldScore === 'number' ? opts.shieldScore : null;
    var playerName = opts.playerName ? String(opts.playerName).trim() : '';

    var width = 1080;
    var height = 1350;
    var canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    var ctx = canvas.getContext('2d');

    ctx.fillStyle = '#F1F5F3';
    ctx.fillRect(0, 0, width, height);

    roundRectPath(ctx, 36, 36, width - 72, height - 72, 28);
    ctx.strokeStyle = '#C4D2CB';
    ctx.lineWidth = 3;
    ctx.stroke();

    roundRectPath(ctx, 60, 60, width - 120, 252, 22);
    ctx.fillStyle = '#135D43';
    ctx.fill();

    drawShieldMark(ctx, 134, 150, 74);

    ctx.fillStyle = '#DCEFE6';
    ctx.font = '600 24px "Source Sans 3", "Segoe UI", sans-serif';
    ctx.fillText('Cyber Quest: Perisai Warga', 194, 132);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 44px "Lora", Georgia, serif';
    ctx.fillText('4 Langkah Aman Jaga', 194, 188);
    ctx.fillText('HP & Rekening Anda', 194, 240);

    roundRectPath(ctx, 96, 266, width - 192, 54, 12);
    ctx.fillStyle = '#E2F1EA';
    ctx.fill();
    ctx.fillStyle = '#0C4531';
    ctx.font = '700 22px "Source Sans 3", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('"Tolak File APK Asing, Rahasiakan OTP, Belanja Pasti Aman!"', width / 2, 301);
    ctx.textAlign = 'left';

    var startY = 356;
    if (score !== null) {
      roundRectPath(ctx, 60, startY, width - 120, 76, 16);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#C4D2CB';
      ctx.lineWidth = 2;
      ctx.stroke();

      var labelText = playerName
        ? 'Skor Perisai Keamanan ' + playerName + ':'
        : 'Skor Perisai Keamanan Anda:';
      ctx.fillStyle = '#41554C';
      ctx.font = '600 25px "Source Sans 3", "Segoe UI", sans-serif';
      ctx.fillText(labelText, 92, startY + 47);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#135D43';
      ctx.font = '700 32px "IBM Plex Mono", Consolas, monospace';
      ctx.fillText(score + ' / 100', width - 92, startY + 49);
      ctx.textAlign = 'left';

      startY += 100;
    }

    var cardHeight = score !== null ? 168 : 190;
    var gap = 18;

    for (var i = 0; i < steps.length; i++) {
      var item = steps[i];
      var y = startY + i * (cardHeight + gap);

      roundRectPath(ctx, 60, y, width - 120, cardHeight, 18);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#C4D2CB';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(118, y + 54, 28, 0, Math.PI * 2);
      ctx.fillStyle = '#135D43';
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 28px "IBM Plex Mono", Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(item.num, 118, y + 64);
      ctx.textAlign = 'left';

      ctx.fillStyle = '#13211B';
      ctx.font = '700 28px "Lora", Georgia, serif';
      ctx.fillText(item.title, 170, y + 52);

      ctx.fillStyle = '#2F433A';
      ctx.font = '400 23px "Source Sans 3", "Segoe UI", sans-serif';
      wrapText(ctx, item.body, 170, y + 90, width - 264, 31);
    }

    var footerY = height - 120;
    ctx.strokeStyle = '#C4D2CB';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(60, footerY);
    ctx.lineTo(width - 60, footerY);
    ctx.stroke();

    ctx.fillStyle = '#13211B';
    ctx.font = '700 22px "Source Sans 3", "Segoe UI", sans-serif';
    ctx.fillText('Simpan di galeri HP & bagikan ke grup keluarga agar semua tetap waspada.', 60, footerY + 38);

    ctx.fillStyle = '#41554C';
    ctx.font = '400 20px "Source Sans 3", "Segoe UI", sans-serif';
    ctx.fillText('Kampanye Kesadaran Keamanan Siber — Teknik Informatika, Universitas Muhammadiyah Purwokerto (2026)', 60, footerY + 70);

    return canvas;
  }

  function downloadSafetyGuideCard(options) {
    var canvas = buildSafetyGuideCanvas(options);
    var dataUrl = canvas.toDataURL('image/png');
    var link = document.createElement('a');
    link.download = 'Kartu-4-Langkah-Aman-Cyber-Quest.png';
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return dataUrl;
  }

  /**
   * Membagikan gambar kartu panduan langsung ke WhatsApp / aplikasi lain lewat Web Share API
   * pada browser Android modern, dengan fallback otomatis jika browser belum mendukung berbagi file.
   */
  function shareSafetyGuideImage(options, fallbackText) {
    var canvas = buildSafetyGuideCanvas(options);
    var fileName = 'Kartu-4-Langkah-Aman-Cyber-Quest.png';

    return new Promise(function (resolve) {
      if (!navigator.share || !canvas.toBlob) {
        resolve({ sharedFile: false, dataUrl: canvas.toDataURL('image/png') });
        return;
      }

      canvas.toBlob(function (blob) {
        if (!blob || typeof File === 'undefined') {
          resolve({ sharedFile: false, dataUrl: canvas.toDataURL('image/png') });
          return;
        }
        var file = new File([blob], fileName, { type: 'image/png' });
        if (navigator.canShare && !navigator.canShare({ files: [file] })) {
          resolve({ sharedFile: false, dataUrl: canvas.toDataURL('image/png') });
          return;
        }

        navigator.share({
          title: '4 Langkah Aman Jaga HP & Rekening',
          text: fallbackText || '4 Langkah Aman Jaga HP & Rekening — Cyber Quest: Perisai Warga',
          files: [file]
        })
          .then(function () {
            resolve({ sharedFile: true, dataUrl: null });
          })
          .catch(function (err) {
            // If user cancelled the share sheet, treat as handled cleanly without forcing fallback
            if (err && err.name === 'AbortError') {
              resolve({ sharedFile: true, cancelled: true, dataUrl: null });
            } else {
              resolve({ sharedFile: false, dataUrl: canvas.toDataURL('image/png') });
            }
          });
      }, 'image/png');
    });
  }

  global.CyberQuestPoster = {
    downloadSafetyGuideCard: downloadSafetyGuideCard,
    shareSafetyGuideImage: shareSafetyGuideImage
  };
})(window);
