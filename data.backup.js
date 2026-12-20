(function (global) {
  'use strict';

  /**
   * Data Edukasi Cyber Quest: Perisai Warga (Versi Penyempurnaan Pra-Piloting)
   * - 6 soal Pre-Test & 6 soal Post-Test setara 1-ke-1 dengan pengecoh realistis
   *   (disiapkan untuk tinjauan akhir Bagus & Faizal sebelum dibekukan untuk piloting).
   * - 4 Misi Simulasi Interaktif dengan bahasa warga sehari-hari & nada empatik.
   * - 3 butir Kuesioner Umpan Balik + saran singkat.
   * - 4 Langkah Aman Jaga HP & Rekening (Kartu Panduan Galeri).
   */

  var PRE_TEST_QUESTIONS = [
    {
      id: 'pre-1',
      topic: 'File .APK di WhatsApp',
      question: 'Nomor tidak dikenal mengaku kurir mengirim file "Lihat-Foto-Paket.apk" di WhatsApp. Apa langkah paling aman?',
      options: [
        'Teruskan dulu ke grup keluarga untuk menanyakan punya siapa',
        'Jangan diklik, hapus pesan, lalu blokir nomor pengirimnya',
        'Klik sekali saja untuk melihat fotonya, lalu segera tutup lagi'
      ],
      correctIndex: 1
    },
    {
      id: 'pre-2',
      topic: 'Ciri File Aman',
      question: 'Jika seseorang mengirim foto resi paket atau surat resmi lewat WhatsApp, akhiran nama file yang normal dan aman adalah...',
      options: [
        'Berakhiran .apk karena itu khusus file kiriman untuk HP Android',
        'Berakhiran .jpg, .png, atau .pdf, bukan .apk',
        'Semua file aman dibuka asalkan ukurannya kecil di bawah 10 MB'
      ],
      correctIndex: 1
    },
    {
      id: 'pre-3',
      topic: 'Telepon Bank Palsu',
      question: 'Ada penelepon mengaku petugas bank resmi. Ia bicara sopan dan bilang biaya admin akan naik jadi Rp150.000 per bulan kecuali Bapak/Ibu segera membacakan 6 angka kode OTP di SMS. Apa yang sebaiknya dilakukan?',
      options: [
        'Minta penelepon mengirim foto kartu pegawainya lewat WhatsApp dulu; kalau ada, baru bacakan kode OTP',
        'Tutup telepon, jangan pernah sebutkan kode OTP, lalu cek langsung ke nomor resmi di belakang kartu ATM',
        'Bacakan 3 angka pertama kode OTP saja supaya lebih aman'
      ],
      correctIndex: 1
    },
    {
      id: 'pre-4',
      topic: 'Rahasia OTP & PIN',
      question: 'Dalam kondisi darurat seperti rekening bermasalah atau ada transaksi mencurigakan, apakah petugas bank resmi boleh meminta kode OTP SMS atau PIN mobile banking?',
      options: [
        'Boleh, khusus jika yang menelepon adalah petugas resmi dari kantor pusat bank',
        'Boleh, asalkan petugas tersebut sudah menyebutkan nama lengkap kita dengan benar',
        'Tidak boleh — petugas bank asli tidak pernah meminta kode OTP atau PIN dalam kondisi apa pun'
      ],
      correctIndex: 2
    },
    {
      id: 'pre-5',
      topic: 'Belanja Online Aman',
      question: 'Ada iklan sembako dan alat dapur diskon 80% di media sosial. Penjual menolak pembayaran lewat aplikasi belanja resmi (Shopee/Tokopedia) dan meminta transfer langsung ke rekening pribadinya. Sikap paling aman adalah...',
      options: [
        'Tolak transfer langsung; belanja online aman harus lewat pembayaran resmi di aplikasi belanja',
        'Aman dilanjutkan asalkan penjual bersedia mengirim foto KTP-nya lewat chat',
        'Kirim uang muka (DP) separuh dulu ke rekening pribadinya supaya tidak rugi besar'
      ],
      correctIndex: 0
    },
    {
      id: 'pre-6',
      topic: 'WhatsApp Kerabat Dibajak',
      question: 'Tiba-tiba nomor WhatsApp saudara mengirim pesan meminjam uang darurat Rp1.500.000 ke rekening atas nama orang lain, dengan alasan HP-nya rusak sehingga tidak bisa angkat telepon. Langkah paling aman adalah...',
      options: [
        'Balas lewat chat WhatsApp untuk menanyakan "Ini benar kamu?", lalu transfer jika dijawab iya',
        'Transfer separuh dulu karena pesan datang dari nomor asli saudara sendiri',
        'Jangan transfer dulu; pastikan langsung lewat telepon suara/video call atau hubungi keluarga serumahnya'
      ],
      correctIndex: 2
    }
  ];

  var POST_TEST_QUESTIONS = [
    {
      id: 'post-1',
      topic: 'File .APK di WhatsApp',
      question: 'Bapak/Ibu menerima pesan WhatsApp bertuliskan "Undangan Pernikahan Keluarga" dengan lampiran file "Undangan_Nikah.apk". Langkah paling aman adalah...',
      options: [
        'Buka filenya sebentar karena tidak enak hati dengan pengirim undangan',
        'Abaikan, jangan diklik, hapus pesan, lalu blokir nomor pengirimnya',
        'Kirimkan ke grup RT/keluarga untuk mengecek apakah ada yang mengenal pengirimnya'
      ],
      correctIndex: 1,
      reminder: 'Jangan pernah klik atau meneruskan file berakhiran .apk di WhatsApp — langsung hapus pesan dan blokir nomornya.'
    },
    {
      id: 'post-2',
      topic: 'Bahaya File .APK',
      question: 'Mengapa file berakhiran ".apk" dari nomor tidak dikenal di WhatsApp sangat berbahaya bagi tabungan di HP?',
      options: [
        'Karena itu file aplikasi penyadap yang diam-diam bisa membaca SMS kode OTP dan menguras rekening',
        'Karena file itu membuat memori HP penuh sehingga WhatsApp tidak bisa dibuka',
        'Karena file itu hanya aman dibuka jika HP sudah memakai Wi-Fi rumah'
      ],
      correctIndex: 0,
      reminder: 'File .apk bukan foto, melainkan aplikasi penyadap yang bisa mencuri SMS kode OTP dari latar belakang HP.'
    },
    {
      id: 'post-3',
      topic: 'Telepon Bank Palsu',
      question: 'Seseorang menelepon mengaku dari pusat bank dan mengabarkan rekening akan diblokir dalam 5 menit kecuali segera menyebutkan kode OTP yang baru masuk ke SMS. Sikap paling tepat adalah...',
      options: [
        'Tetap tenang, tutup telepon, rahasiakan seluruh kode OTP, lalu hubungi layanan resmi bank',
        'Minta surat edaran resmi bank lewat WhatsApp dulu sebelum menyebutkan kode OTP',
        'Sebutkan separuh angka kode OTP saja agar rekening tidak jadi diblokir'
      ],
      correctIndex: 0,
      reminder: 'Penipu sering memakai batas waktu singkat atau surat palsu agar kita panik. Tutup telepon dan jangan sebutkan satu angka OTP pun.'
    },
    {
      id: 'post-4',
      topic: 'Rahasia OTP & PIN',
      question: 'Manakah pernyataan yang paling benar tentang kode OTP di SMS dan PIN mobile banking Bapak/Ibu?',
      options: [
        'Boleh diberikan kepada petugas bank saat jam kerja untuk membantu pembatalan transaksi',
        'Rahasia pribadi; petugas bank resmi tidak pernah meminta kode OTP atau PIN lewat telepon maupun chat',
        'Aman disebutkan lewat telepon asalkan tidak ditulis di pesan WhatsApp'
      ],
      correctIndex: 1,
      reminder: 'Kode OTP dan PIN adalah kunci brankas pribadi. Petugas bank resmi tidak pernah memintanya dalam kondisi apa pun.'
    },
    {
      id: 'post-5',
      topic: 'Belanja Online Aman',
      question: 'Saat menemukan promo barang dengan harga jauh lebih murah di media sosial, cara belanja yang paling aman adalah...',
      options: [
        'Minta penjual mengirim foto toko dan KTP dulu sebelum transfer langsung ke rekeningnya',
        'Bayar lewat pembayaran resmi di aplikasi belanja (Shopee/Tokopedia), cek ulasan asli, dan cek rekening di CekRekening.id',
        'Bayar separuh harga dulu sebagai tanda jadi agar stok diskon tidak kehabisan'
      ],
      correctIndex: 1,
      reminder: 'Foto KTP dan DP separuh tetap rawan penipuan. Wajib bayar melalui jalur pembayaran resmi di aplikasi belanja (Shopee/Tokopedia).'
    },
    {
      id: 'post-6',
      topic: 'Kunci Akun WhatsApp',
      question: 'Selain selalu menelepon langsung kerabat yang tiba-tiba pinjam uang lewat WhatsApp, cara paling ampuh melindungi akun WhatsApp kita sendiri agar tidak mudah dibajak adalah...',
      options: [
        'Mengaktifkan PIN Verifikasi Dua Langkah (6 angka rahasia) di menu Setelan WhatsApp',
        'Mengganti foto profil WhatsApp secara rutin dan keluar dari grup yang ramai',
        'Mematikan centang biru dan menyembunyikan status online WhatsApp'
      ],
      correctIndex: 0,
      reminder: 'Kunci akun WhatsApp dengan PIN Verifikasi Dua Langkah (Setelan, lalu Akun, lalu Verifikasi dua langkah) agar tidak bisa dibajak.'
    }
  ];

  var MISSIONS = [
    {
      id: 1,
      code: 'Misi 1 dari 4',
      title: 'Jebakan File .APK Resi & Undangan',
      riskLevel: 'Risiko Tinggi',
      speaker: 'Bu Sari',
      narration: 'Lho, ada nomor tidak dikenal mengaku kurir mengirim foto paket dan undangan nikah di WhatsApp. Tapi kok ujung nama filenya berakhiran ".apk", bukan foto biasa? Menurut Bapak/Ibu, apa yang sebaiknya kita lakukan?',
      phoneType: 'wa-apk',
      phoneData: {
        contactName: '+62 852-9104-7731',
        contactSub: 'Nomor tidak dikenal',
        time: '09:42',
        messages: [
          {
            type: 'text',
            body: 'Selamat siang Pak/Bu. Ada kiriman paket ekspedisi tetapi alamat rumah kurang lengkap. Silakan cek foto resi paket di bawah ini ya.',
            time: '09:40'
          },
          {
            type: 'file',
            fileName: 'Lihat-Foto-Paket',
            ext: '.apk',
            fileMeta: '6,4 MB · Aplikasi Android',
            time: '09:41'
          },
          {
            type: 'file',
            fileName: 'Undangan-Pernikahan',
            ext: '.apk',
            fileMeta: '5,8 MB · Aplikasi Android',
            time: '09:41'
          }
        ]
      },
      choices: [
        {
          id: 'm1-a',
          label: 'Klik file "Lihat-Foto-Paket.apk" untuk melihat isi paket',
          isSafe: false,
          scoreDelta: -25,
          outcomeTitle: 'Hampir terkecoh — ini ciri aplikasi penyadap',
          outcomeSummary: 'File berakhiran .apk bukan foto, melainkan aplikasi penyadap pencuri saldo. Jika terpasang, aplikasi ini bisa diam-diam membaca SMS kode OTP dan membobol mobile banking. Untung kejadiannya masih di latihan ini.',
          phoneAlert: 'Catatan Simulasi: File .apk ini meminta izin membaca seluruh SMS dan kode OTP bank di HP.'
        },
        {
          id: 'm1-b',
          label: 'Periksa akhiran ".apk", jangan diklik, hapus pesan & blokir nomor',
          isSafe: true,
          scoreDelta: 0,
          outcomeTitle: 'Tepat sekali! Perisai Keamanan tetap utuh',
          outcomeSummary: 'Kurir paket dan pengirim undangan resmi tidak pernah mengirim file .apk. Foto atau surat asli selalu berakhiran .jpg, .png, atau .pdf.',
          phoneAlert: 'Aman: Nomor pengirim sudah diblokir dan pesan berisi file .apk telah dihapus.'
        },
        {
          id: 'm1-c',
          label: 'Teruskan file tersebut ke grup keluarga untuk menanyakan punya siapa',
          isSafe: false,
          scoreDelta: -25,
          outcomeTitle: 'Niatnya baik, tapi berisiko membahayakan kerabat',
          outcomeSummary: 'Meneruskan file .apk ke grup keluarga bisa membuat anggota keluarga lain tanpa sengaja mengkliknya. Cukup hapus pesan dan beri tahu keluarga lewat tulisan biasa agar berhati-hati.',
          phoneAlert: 'Catatan Simulasi: Jika diteruskan, anggota keluarga lain berisiko ikut mengklik file .apk ini.'
        }
      ],
      tipTitle: 'Bekal Praktis Anti Jebakan .APK & Tautan Palsu',
      tips: [
        'Selalu cek ujung nama file: foto asli berakhiran .jpg/.png, surat berakhiran .pdf. Jika berakhiran .apk, jangan pernah diklik.',
        'Hati-hati juga pada tautan (link) aneh yang dikirim lewat WhatsApp atau SMS (misalnya link cek resi atau perubahan tarif bank) — sama bahayanya dengan file .apk.',
        'Aktifkan pemindai aplikasi bawaan Google Play Protect: buka Play Store, lalu ketuk foto profil di kanan atas, lalu pilih Play Protect dan pastikan aktif.',
        'Jika terlanjur mengklik atau memasang: segera matikan data internet dan Wi-Fi (aktifkan Mode Pesawat), hapus aplikasi asing tersebut, lalu segera ganti PIN mobile banking.'
      ]
    },
    {
      id: 2,
      code: 'Misi 2 dari 4',
      title: 'Telepon Bank Palsu & Kode OTP',
      riskLevel: 'Risiko Tinggi',
      speaker: 'Pak Budi',
      narration: 'Tiba-tiba ada telepon masuk mengaku petugas bank resmi. Suaranya mendesak soal potongan biaya admin Rp150.000 per bulan dan meminta 6 angka kode OTP yang baru masuk di SMS. Apa tindakan Bapak/Ibu?',
      phoneType: 'vishing-call',
      phoneData: {
        callerName: 'CS Bank Resmi (Pusat)',
        callerNumber: '0812-8840-9921',
        smsSender: 'BANK-INFO',
        smsBody: 'RAHASIA! JANGAN BERIKAN KE SIAPA PUN termasuk petugas bank. Kode OTP transaksi: 482910',
        callerScript: '"Bapak/Ibu, mulai hari ini biaya admin naik jadi Rp150.000 per bulan. Untuk membatalkan potongannya, tolong sebutkan 6 angka kode OTP di SMS sekarang ya, waktunya tinggal 30 detik!"'
      },
      choices: [
        {
          id: 'm2-a',
          label: 'Cepat sebutkan kode OTP 482910 supaya tidak kena potongan Rp150.000',
          isSafe: false,
          scoreDelta: -25,
          outcomeTitle: 'Ini yang dicari penipu — memancing kepanikan',
          outcomeSummary: 'Penipu sengaja memberi batas waktu 30 detik agar kita panik dan lupa berpikir tenang. Kode OTP 482910 sebenarnya kunci terakhir untuk memindahkan uang dari rekening kita.',
          phoneAlert: 'Catatan Simulasi: Kode OTP yang disebutkan dapat langsung dipakai pelaku untuk mengakses mobile banking.'
        },
        {
          id: 'm2-b',
          label: 'Tutup telepon sekarang, rahasiakan OTP, dan cek ke nomor resmi bank',
          isSafe: true,
          scoreDelta: 0,
          outcomeTitle: 'Langkah tepat! Ketenangan menyelamatkan tabungan',
          outcomeSummary: 'Petugas bank asli TIDAK PERNAH meminta kode OTP atau PIN lewat telepon maupun chat. Menutup telepon dan mengecek sendiri ke nomor layanan resmi di belakang kartu ATM adalah cara paling aman.',
          phoneAlert: 'Aman: Panggilan ditutup dengan tenang. Kode OTP 482910 tetap rahasia.'
        },
        {
          id: 'm2-c',
          label: 'Minta penelepon kirim foto kartu pegawai lewat WA dulu, baru sebutkan OTP',
          isSafe: false,
          scoreDelta: -25,
          outcomeTitle: 'Hampir terkecoh — kartu pegawai sangat mudah dipalsukan',
          outcomeSummary: 'Penipu sering menyiapkan foto kartu pegawai atau surat edaran bank tiruan agar terlihat meyakinkan. Apa pun buktinya, kode OTP dan PIN tetap tidak boleh diberikan kepada siapa pun.',
          phoneAlert: 'Catatan Simulasi: Penipu bisa mengirim foto kartu pegawai tiruan untuk meyakinkan korban.'
        }
      ],
      tipTitle: 'Prinsip Emas Jaga OTP & PIN',
      tips: [
        'PIN dan kode OTP adalah kunci brankas pribadi. Petugas bank asli tidak akan pernah memintanya.',
        'Penipu selalu memakai teknik menakut-nakuti (rekening diblokir, biaya admin naik) atau iming-iming hadiah agar kita panik dan buru-buru.',
        'Jika ragu soal kabar dari bank, tutup telepon lalu hubungi sendiri nomor layanan resmi yang tertera di belakang kartu ATM atau datang langsung ke kantor cabang.'
      ]
    },
    {
      id: 3,
      code: 'Misi 3 dari 4',
      title: 'Iklan Belanja Online Harga Miring',
      riskLevel: 'Risiko Tinggi',
      speaker: 'Bu Sari',
      narration: 'Di media sosial ada iklan promo cuci gudang paket sembako dan alat dapur diskon 80%. Harganya murah sekali, tapi penjual menolak pembayaran lewat aplikasi belanja resmi (Shopee/Tokopedia) dan memaksa langsung transfer ke rekening pribadinya. Apakah aman dilanjutkan?',
      phoneType: 'fake-shop',
      phoneData: {
        storeName: 'Gudang Grosir Murah Jaya',
        itemTitle: 'Paket Sembako + Rice Cooker Baru',
        oldPrice: 'Rp650.000',
        promoPrice: 'Rp125.000',
        badgeText: 'DISKON 80% HARI INI',
        sellerChat: '"Khusus hari ini saja Bu, jangan lewat Shopee/Tokopedia ya biar tidak kena biaya admin. Langsung transfer ke rekening pribadi saya sekarang, stok tinggal 2 paket!"'
      },
      choices: [
        {
          id: 'm3-a',
          label: 'Langsung transfer ke rekening pribadi penjual mumpung stok masih ada',
          isSafe: false,
          scoreDelta: -25,
          outcomeTitle: 'Hampir terkecoh — ini ciri khas toko fiktif',
          outcomeSummary: 'Begitu uang ditransfer ke rekening pribadi di luar aplikasi belanja resmi, penipu biasanya langsung memblokir nomor pembeli dan barang tidak pernah dikirim.',
          phoneAlert: 'Catatan Simulasi: Transfer langsung di luar aplikasi resmi tidak bisa dibatalkan jika penjual menghilang.'
        },
        {
          id: 'm3-b',
          label: 'Tolak transfer langsung; wajib bayar lewat aplikasi belanja resmi (Shopee/Tokopedia)',
          isSafe: true,
          scoreDelta: 0,
          outcomeTitle: 'Cerdas! Uang aman lewat jalur pembayaran resmi',
          outcomeSummary: 'Pembayaran di dalam aplikasi belanja resmi (seperti Shopee atau Tokopedia) menahan uang kita dengan aman sampai barang benar-benar diterima sesuai pesanan.',
          phoneAlert: 'Aman: Transaksi mencurigakan dihentikan sebelum mentransfer uang.'
        },
        {
          id: 'm3-c',
          label: 'Kirim uang muka (DP) separuh dulu ke rekening pribadinya supaya lebih aman',
          isSafe: false,
          scoreDelta: -25,
          outcomeTitle: 'Hati-hati — uang DP separuh tetap diincar penipu',
          outcomeSummary: 'Penipu tetap untung meski menerima DP kecil karena mereka memang tidak memiliki barangnya. Jangan pernah transfer langsung maupun DP ke penjual asing di luar aplikasi belanja resmi.',
          phoneAlert: 'Catatan Simulasi: Uang DP ke rekening pribadi tetap berisiko hilang tanpa barang dikirim.'
        }
      ],
      tipTitle: 'Panduan Belanja Online Aman',
      tips: [
        'Waspadai harga yang kelewat murah dan desakan "stok tinggal sedikit, transfer sekarang".',
        'Selalu bayar lewat fitur pembayaran resmi di aplikasi belanja (seperti Shopee atau Tokopedia), bukan transfer langsung ke rekening pribadi.',
        'Periksa ulasan pembeli asli (lihat foto barang asli di kolom komentar) dan cek nomor rekening penjual di situs resmi cekrekening.id.'
      ]
    },
    {
      id: 4,
      code: 'Misi 4 dari 4',
      title: 'WhatsApp Kerabat Dibajak & Kunci PIN WA',
      riskLevel: 'Risiko Sedang',
      speaker: 'Pak Budi',
      narration: 'Ada pesan WhatsApp masuk dari nomor sepupu kita, tiba-tiba meminjam uang Rp1.500.000 mendadak dan minta dikirim ke rekening atas nama orang lain. Jangan buru-buru transfer dulu—apa langkah yang paling aman?',
      phoneType: 'wa-hijack',
      phoneData: {
        contactName: 'Mas Hendra (Sepupu)',
        contactSub: 'online',
        time: '14:15',
        messages: [
          {
            type: 'text',
            body: 'Assalamualaikum Pak/Bu, maaf mendadak banget. Saya lagi darurat butuh pinjam Rp1.500.000 sekarang juga.',
            time: '14:14'
          },
          {
            type: 'text',
            body: 'HP saya lagi error jadi tidak bisa angkat telepon. Tolong langsung transfer ke rekening teman saya a.n. RUDI SETIAWAN ya, sore ini pasti saya ganti.',
            time: '14:15'
          }
        ]
      },
      choices: [
        {
          id: 'm4-a',
          label: 'Langsung transfer karena pesannya datang dari nomor WA sepupu sendiri',
          isSafe: false,
          scoreDelta: -25,
          outcomeTitle: 'Ini yang dicari penipu — memanfaatkan rasa percaya keluarga',
          outcomeSummary: 'Penipu sering membajak akun WhatsApp warga lalu menghubungi semua kontak untuk meminjam uang ke rekening atas nama orang lain, dengan alasan HP rusak dan tidak bisa ditelepon.',
          phoneAlert: 'Catatan Simulasi: Pesan berasal dari akun WhatsApp kerabat yang sedang dikuasai penipu.'
        },
        {
          id: 'm4-b',
          label: 'Jangan transfer dulu; telepon langsung suara atau video call untuk memastikan',
          isSafe: true,
          scoreDelta: 0,
          outcomeTitle: 'Mantap! Memastikan lewat suara mencegah kerugian besar',
          outcomeSummary: 'Selalu pastikan langsung lewat panggilan suara biasa, video call, atau hubungi anggota keluarga serumahnya sebelum mengirim uang—terutama jika nama pemilik rekening berbeda.',
          phoneAlert: 'Aman: Setelah ditelepon langsung, ternyata benar WhatsApp Mas Hendra sedang dibajak.'
        },
        {
          id: 'm4-c',
          label: 'Balas chat bertanya "Ini beneran Mas Hendra?" lalu transfer jika dijawab iya',
          isSafe: false,
          scoreDelta: -25,
          outcomeTitle: 'Belum cukup aman — penipu pasti akan menjawab "Iya"',
          outcomeSummary: 'Karena penipu yang sedang memegang akun WhatsApp tersebut, mereka tentu akan membalas seolah-olah benar kerabat kita. Pastikan selalu lewat suara langsung atau bertemu.',
          phoneAlert: 'Catatan Simulasi: Penipu bisa membalas "Iya benar saya" agar kita segera mentransfer.'
        }
      ],
      tipTitle: 'Panduan Mengunci WhatsApp dengan PIN 2 Langkah',
      tips: [
        'Biasakan selalu telepon suara atau video call setiap kali ada kerabat meminjam uang lewat pesan WhatsApp.',
        'Aktifkan Verifikasi Dua Langkah (PIN WhatsApp 6 angka) agar akun WhatsApp Bapak/Ibu tidak bisa dibajak.'
      ],
      wa2faSteps: [
        {
          step: 'Langkah 1',
          title: 'Buka menu Setelan',
          detail: 'Buka WhatsApp, lalu ketuk titik tiga di pojok kanan atas, lalu pilih Setelan.'
        },
        {
          step: 'Langkah 2',
          title: 'Pilih menu Akun',
          detail: 'Di dalam Setelan, ketuk tulisan "Akun" (ikon kunci).'
        },
        {
          step: 'Langkah 3',
          title: 'Pilih Verifikasi dua langkah',
          detail: 'Ketuk menu "Verifikasi dua langkah", lalu tekan tombol "Nyalakan".'
        },
        {
          step: 'Langkah 4',
          title: 'Buat 6 angka PIN rahasia',
          detail: 'Masukkan 6 angka PIN yang mudah diingat tapi sulit ditebak orang lain, lalu simpan. Jangan berikan PIN ini kepada siapa pun.'
        }
      ]
    }
  ];

  var FEEDBACK_QUESTIONS = [
    {
      id: 'fb-understand',
      question: 'Apakah bahasa dan penjelasan dalam simulasi ini mudah dipahami?',
      options: [
        { value: 'Sangat Mudah', positive: true },
        { value: 'Mudah', positive: true },
        { value: 'Cukup', positive: false },
        { value: 'Sulit', positive: false }
      ]
    },
    {
      id: 'fb-readability',
      question: 'Apakah ukuran tulisan dan tombol pilihan jelas dibaca di layar HP Bapak/Ibu?',
      options: [
        { value: 'Sangat Jelas', positive: true },
        { value: 'Jelas', positive: true },
        { value: 'Cukup', positive: false },
        { value: 'Kurang Jelas', positive: false }
      ]
    },
    {
      id: 'fb-helpful',
      question: 'Apakah simulasi ini membantu Bapak/Ibu lebih waspada terhadap penipuan digital?',
      options: [
        { value: 'Sangat Membantu', positive: true },
        { value: 'Membantu', positive: true },
        { value: 'Cukup', positive: false },
        { value: 'Kurang', positive: false }
      ]
    }
  ];

  var GUIDE_STEPS = [
    {
      num: '1',
      title: 'Tolak File .APK & Tautan Asing di WhatsApp',
      body: 'Kurir dan undangan resmi tidak pernah kirim file .APK. Jangan diklik — hapus pesan, blokir nomor, dan aktifkan Google Play Protect.'
    },
    {
      num: '2',
      title: 'Rahasiakan PIN & Kode OTP Bank',
      body: 'Petugas bank asli tidak pernah meminta 6 angka OTP atau PIN lewat telepon maupun chat. Tetap tenang, tutup telepon, cek nomor resmi di kartu ATM.'
    },
    {
      num: '3',
      title: 'Belanja Online Lewat Aplikasi Resmi',
      body: 'Jangan tergiur diskon terlalu murah di medsos. Wajib bayar lewat aplikasi belanja resmi (Shopee/Tokopedia) dan cek rekening di cekrekening.id.'
    },
    {
      num: '4',
      title: 'Kunci WA dengan PIN & Cek Suara Kerabat',
      body: 'Aktifkan PIN Verifikasi Dua Langkah di Setelan WhatsApp. Jika kerabat pinjam uang mendadak lewat chat, selalu telepon langsung suaranya.'
    }
  ];

  global.CYBER_QUEST_DATA = {
    preTest: PRE_TEST_QUESTIONS,
    postTest: POST_TEST_QUESTIONS,
    missions: MISSIONS,
    feedback: FEEDBACK_QUESTIONS,
    guideSteps: GUIDE_STEPS
  };
})(window);
