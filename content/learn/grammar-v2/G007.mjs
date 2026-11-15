export default {
  id: 'G007',
  heading: 'Jarak dari pembicara yang menentukan kata tunjuknya.',
  definition: 'Bahasa Indonesia hanya membedakan “ini” dan “itu” — dua wilayah. Bahasa Jepang membagi ruang jadi tiga wilayah: dekat pembicara, dekat lawan bicara, dan jauh dari keduanya. Karena itu “itu” dalam bahasa Indonesia bisa jadi それ atau あれ, tergantung bendanya dekat siapa.',
  meaningPage: {layout:'demonstratives',example:{ja:'これは私[わたし]の本[ほん]です。',translation:'Ini buku saya. — Bendanya dekat / dipegang pembicara, jadi これ.'}},
  demonstrativePages: {
    formation: {
      heading:'Kata tunjuk ini berdiri sendiri sebagai kata benda.',pattern:'これ / それ / あれ ＋ は ～です',
      rows:[
        {use:'Memperkenalkan',ja:'これは辞書[じしょ]です。',translation:'Ini kamus.'},
        {use:'Kepemilikan',ja:'それは私[わたし]のかばんです。',translation:'Itu tas saya. (tasnya dekat lawan bicara)'},
        {use:'Bertanya',ja:'あれは何[なん]ですか。',translation:'Itu (di sana jauh) apa?'}
      ],
      note:'Yang tidak boleh dilakukan: jangan menempelkan kata benda langsung setelahnya — これ本[ほん]です salah. Kalau bendanya disebut, pakai keluarga この・その・あの ＋ N (G008): この本[ほん]は～。これ sendiri sudah adalah bendanya.'
    },
    examples:{
      heading:'Tiga situasi, satu benda berpindah wilayah.',
      sentence:{label:'1 · Kalimat tunggal — benda di tangan sendiri',ja:'これは日本語[にほんご]の本[ほん]です。',translation:'Ini buku bahasa Jepang.'},
      dialogue:{label:'2 · Dialog — benda berpindah ke lawan bicara',turns:[
        {ja:'A：それは何[なん]ですか。',translation:'Itu apa? (yang kamu pegang)'},
        {ja:'B：これは私[わたし]の写真[しゃしん]です。',translation:'Ini foto saya.'}
      ],note:'Perhatikan pergeserannya: benda yang sama disebut それ oleh A (karena dekat B) dan これ oleh B (karena dekat B sendiri). Kata tunjuk mengikuti posisi pembicara, bukan bendanya.'},
      reading:{label:'3 · Bacaan singkat — melihat dari jauh',ja:'あれは富士山[ふじさん]です。今日[きょう]はよく見[み]えます。',translation:'Itu (di sana) Gunung Fuji. Hari ini terlihat jelas. Jauh dari pembicara maupun lawan bicara → あれ.'}
    },
    usage:{heading:'Cara memilih dalam 3 langkah.',steps:[
      'Bendanya dekat / di tanganmu sebagai pembicara? → これ',
      'Bendanya dekat lawan bicara — dia yang memegang / di sisinya? → それ',
      'Bendanya jauh dari kalian berdua? → あれ'
    ],borderlineTitle:'Kasus batas: benda yang sama, dua penutur',borderline:'Kalau kamu menyerahkan buku ke temanmu, di tengah percakapan yang sama bukunya berubah sebutan: saat masih di tanganmu これ, setelah di tangannya — dari sudut pandangmu — jadi それ. Bukan bendanya yang berubah, wilayahnya.'},
    comparison:{heading:'これ vs この＋N — berdiri sendiri atau menempel?',leftLabel:'これ・それ・あれ',rightLabel:'この・その・あの ＋ N (G008)',rows:[
      {aspect:'Peran',left:'Kata benda — berdiri sendiri',right:'Penunjuk — wajib diikuti kata benda'},
      {aspect:'Contoh',left:'これは本[ほん]です。',right:'この本[ほん]は高[たか]いです。'},
      {aspect:'Setelahnya',left:'Langsung は / が / を',right:'Selalu kata benda dulu'}
    ],mistakesHeading:'Kesalahan yang paling sering muncul',mistakes:[
      {wrong:'これは本[ほん]は高[たか]いです。',right:'この本[ほん]は高[たか]いです。',reason:'Mau membicarakan “buku ini”-nya, bukan memperkenalkan bendanya — pakai この＋本[ほん].'},
      {wrong:'それを使[つか]います — untuk benda jauh di seberang ruangan',right:'あれを使[つか]います。',reason:'それ hanya untuk wilayah lawan bicara. Jauh dari berdua selalu あれ.'},
      {wrong:'あれは私[わたし]のです — sambil memegang bendanya sendiri',right:'これは私[わたし]のです。',reason:'Benda di tangan sendiri tidak pernah あれ, sejauh apa pun topiknya terasa.'}
    ]},
    practice:{heading:'Cek pemahamanmu.',intro:'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.'},
    summary:{heading:'Yang perlu diingat.',points:[
      'これ dekatku · それ dekatmu · あれ jauh dari kita — tiga wilayah ko-so-a.',
      'Ketiganya berdiri sendiri sebagai kata benda: langsung diikuti は.',
      'Bendanya disebut namanya? Ganti ke この・その・あの ＋ N (G008).'
    ],production:{heading:'Produksi terikat (L4)',prompt:'Perkenalkan jam tangan yang sedang kamu pegang: katakan “Ini jam tangan saya.”'}}
  },
  indonesianContrast: 'Bahasa Indonesia sering menerjemahkan それ dan あれ dengan kata yang sama, “itu”. Dalam penunjukan langsung bahasa Jepang, benda di tangan teman berbeda dari benda di rak yang jauh dari kalian berdua. Selain itu, pemilik benda tidak menentukan penunjuknya: barang milik saya yang sedang dipegang teman dapat saya tunjuk dengan それ.',
  meaning: 'Bayangkan Anda dan teman berdiri berhadapan dengan barang di antara kalian. Anda menunjuk benda di dekat Anda dengan これ, benda di dekat teman dengan それ, dan benda yang jauh dari kalian berdua dengan あれ. Ini adalah cara memilih penunjuk untuk benda yang terlihat dalam situasi tersebut; bukan pembagian menurut siapa pemiliknya.\n\nPenunjuk sudah mewakili bendanya. Pada これはペンです。, これ berarti “ini”, sedangkan ペンです memberi tahu bahwa benda itu pena. Susun penunjuk, は, lalu nama benda dan です. Partikel は tetap dibaca sesuai fungsi topik yang sudah dipelajari.\n\nPusat penunjukan mengikuti orang yang mendapat giliran berbicara. Jika teman memegang sebuah benda, Anda dapat menyebutnya それ. Ketika teman menjawab tentang benda di tangannya sendiri, ia dapat menyebutnya これ. Bendanya tidak harus berpindah. Sebaliknya, benda yang tetap jauh dari kalian berdua dapat tetap disebut あれ oleh masing-masing orang.\n\nJangan menganggap jarak selalu mempunyai batas dalam meter. Jika kalian berdiri berdampingan, benda tepat di depan kalian dapat termasuk wilayah dekat bersama. Pelajaran ini memusatkan latihan pada posisi yang jelas; pemakaian untuk sesuatu yang hanya disebut dalam cerita dibahas terpisah.',
  visual: {
    kind: 'position',
    caption: 'Bayangkan dua orang berhadapan. Benda berpindah tangan = kata tunjuknya ikut berpindah: yang tadi これ bagiku menjadi それ bagimu.',
    items: [
      { label: 'Dekat saya', form: 'これ', description: 'di tangan / wilayah pembicara. “ini”' },
      { label: 'Dekat kamu', form: 'それ', description: 'di tangan / wilayah lawan bicara. “itu (punyamu)”' },
      { label: 'Jauh dari kita', form: 'あれ', description: 'bukan wilayah siapa pun. “itu (di sana)”' }
    ]
  },
  decisions: {
    steps: [
      'Pastikan benda yang dimaksud terlihat dan jelas bagi kedua orang. Untuk latihan ini, jangan memilih berdasarkan benda yang hanya disebut dalam cerita.',
      'Tentukan siapa yang sedang berbicara. Gunakan posisinya sebagai pusat penunjukan, termasuk ketika giliran berpindah.',
      'Dalam posisi berhadapan, pilih これ untuk benda dekat pembicara, それ untuk benda dekat lawan bicara, atau あれ untuk benda jauh dari keduanya. Jangan memilih berdasarkan pemilik barang.',
      'Lengkapi penunjuk dengan は dan keterangan yang ingin disampaikan, misalnya nama benda atau pemiliknya, lalu です. Saat orang lain menjawab, periksa lagi penunjuk dari posisinya.'
    ],
    borderline: {
      situation: 'Anda dan teman berdiri berdampingan di depan meja informasi. Sebuah peta terbuka tepat di depan kalian berdua, dan Anda menunjuk peta itu. Peta tidak berada di sisi teman secara terpisah.',
      choice: 'これは地図[ちず]です。',
      reason: 'これ wajar karena peta berada di wilayah dekat yang kalian tempati bersama. Benda dekat teman tidak otomatis harus disebut それ jika Anda juga berada di wilayah dekat yang sama. Jika teman kemudian membawa peta menjauh ke sisinya sendiri, それ dapat menjadi pilihan Anda; tentukan kembali posisi sebelum berbicara.'
    }
  },
  comparison: {
    title: 'Dua “itu” yang berbeda: それ dan あれ',
    leftLabel: 'それ',
    rightLabel: 'あれ',
    rows: [
      { aspect: 'Posisi saat berhadapan', left: 'Benda dekat lawan bicara, misalnya kamera di tangannya.', right: 'Benda jauh dari kedua orang, misalnya kamera di rak ujung ruangan.' },
      { aspect: 'Saat lawan bicara menjawab', left: 'Ia dapat memakai これ untuk benda di tangannya sendiri. Penunjuk berubah walaupun benda tetap di tempat.', right: 'Ia dapat tetap memakai あれ jika benda masih jauh dari kalian berdua. Pergantian giliran tidak selalu mengubah penunjuk.' },
      { aspect: 'Informasi yang belum ditentukan', left: 'それ tidak berarti “milik Anda”. Untuk menyebut milik saya, dapat ditambahkan 私[わたし]の, misalnya それは私[わたし]のカメラです。', right: 'あれ juga tidak menentukan pemilik. Kamera di rak jauh dapat milik saya: あれは私[わたし]のカメラです。' }
    ]
  },
  examples: [
    {
      kind: 'sentence',
      context: 'Anda memegang pena pinjaman milik guru dan mengenalkannya kepada teman yang berdiri di seberang meja.',
      ja: 'これは先生[せんせい]のペンです。',
      translation: 'Ini pena milik guru.',
      note: 'これ dipilih karena pena dekat Anda sebagai pembicara. Bagian 先生[せんせい]の menjelaskan pemilik; pena tidak harus milik Anda agar dapat disebut これ.'
    },
    {
      kind: 'dialogue',
      context: 'A adalah murid yang memegang sebuah buku catatan. B adalah guru yang berdiri di seberang meja. Buku catatan tetap di tangan A selama percakapan.',
      ja: 'A: これは先生[せんせい]のノートですか。\nB: はい、それは私[わたし]のノートです。',
      translation: 'A: Apakah ini buku catatan milik Bapak/Ibu Guru?\nB: Ya, itu buku catatan saya.',
      note: 'A memakai これ untuk benda di tangannya. B memakai それ untuk benda yang dekat A, lawan bicaranya. Jawaban 私[わたし]の mengonfirmasi pemilik tanpa mengubah posisi buku catatan.'
    },
    {
      kind: 'reading',
      context: 'Anda menunjukkan tiga barang kepada Ani yang berdiri di seberang meja. Anda memegang kamus sendiri, Ani memegang tas guru, dan jam sekolah terpasang jauh di ujung ruangan.',
      ja: 'これは私[わたし]の辞書[じしょ]です。それは先生[せんせい]のかばんです。あれは学校[がっこう]の時計[とけい]です。',
      translation: 'Ini kamus saya. Itu tas milik guru. Yang di sana itu jam sekolah.',
      note: 'Ketiga kalimat memakai sudut pandang Anda yang sama: kamus dekat Anda, tas dekat Ani, dan jam jauh dari keduanya. Pemilik disebut dengan の; tidak satu pun penunjuk dipilih berdasarkan kepemilikan.'
    }
  ],
  production: {
    prompt: 'Anda berbicara kepada teman yang berdiri di seberang meja. Tulis dua kalimat untuk mengenalkan kamera di tangan Anda dan payung di tangan teman. Sebutkan juga pemilik masing-masing barang.',
    given: [
      'Kamera di tangan Anda adalah milik guru: 先生[せんせい]のカメラ。',
      'Payung di tangan teman adalah milik Anda: 私[わたし]の傘[かさ]。',
      'Kedua benda tetap di tangan orang yang sama. Anda mengucapkan kedua kalimat.'
    ],
    rubric: [
      'Saya memakai これ untuk kamera dekat saya dan それ untuk payung dekat lawan bicara.',
      'Saya menyebut guru sebagai pemilik kamera dan diri saya sebagai pemilik payung dengan の.',
      'Setiap kalimat memakai penunjuk + は + keterangan benda + です; saya tidak langsung menempelkan nama benda setelah penunjuk.'
    ],
    sample: 'これは先生[せんせい]のカメラです。それは私[わたし]の傘[かさ]です。',
    translation: 'Ini kamera milik guru. Itu payung saya.',
    note: 'Urutan kedua kalimat boleh ditukar. Nilai sendiri hubungan antara posisi, penunjuk, dan pemiliknya; jangan mengubah それ menjadi これ hanya karena payung itu milik Anda.'
  },
  questions: [
    {
      prompt: 'Ani memegang payung milik Anda. Anda berdiri di seberang meja dan ingin memberi tahu Ani bahwa payung itu milik Anda. Pilih kalimat yang sesuai dengan posisi dan pemiliknya.',
      stem: '',
      options: ['これは私[わたし]の傘[かさ]です。', 'あれは私[わたし]の傘[かさ]です。', 'それは私[わたし]の傘[かさ]です。', 'それはアニさんの傘[かさ]です。'],
      answer: 2,
      feedback: [
        'Kalimat dengan これ dapat dipakai untuk payung dekat Anda, tetapi payung dalam situasi ini berada di tangan Ani di seberang meja. Kepemilikan Anda tidak menjadikannya これ.',
        'Kalimat dengan あれ dapat dipakai jika payung jauh dari kalian berdua. Di sini payung dekat Ani, sehingga posisi itu memerlukan それ dari sudut pandang Anda.',
        'それ menunjuk payung dekat Ani sebagai lawan bicara, sedangkan 私[わたし]の menyebut Anda sebagai pemilik. Keduanya cocok dengan situasi.',
        'それ sudah sesuai dengan posisi payung, tetapi アニさんの menyatakan bahwa payung milik Ani. Soal menyebut payung itu milik Anda.'
      ]
    },
    {
      prompt: 'B memegang sebuah buku. A berdiri terpisah di seberang meja, dan buku tidak berpindah selama percakapan. Mengapa kedua penunjuk berikut sama-sama tepat?',
      stem: 'A: それは本[ほん]ですか。\nB: はい、これは本[ほん]です。',
      options: ['Posisi benda dinilai dari orang yang sedang berbicara.', 'Buku pasti berpindah dari A ke B sebelum jawaban.', 'これ menyatakan bahwa B adalah pemilik buku.', 'それ dan これ selalu dapat ditukar tanpa melihat posisi.'],
      answer: 0,
      feedback: [
        'Buku dekat B. Dari A, buku dekat lawan bicara sehingga disebut それ; dari B, buku dekat pembicara sehingga disebut これ. Pergantian giliran cukup untuk menjelaskan perbedaan ini.',
        'Soal menyatakan buku tidak berpindah. Yang berubah adalah orang yang berbicara, sehingga A dan B dapat memilih penunjuk berbeda untuk posisi buku yang tetap.',
        'これ menunjukkan benda dekat B sebagai pembicara, bukan kepemilikan B. Dialog ini hanya mengidentifikasi benda sebagai buku.',
        'Kedua bentuk mempunyai pusat penunjukan berbeda. Menukar それ dan これ tanpa menyesuaikan posisi orang yang berbicara akan mengubah benda atau wilayah yang ditunjuk.'
      ]
    },
    {
      prompt: 'Teman di seberang meja memegang buku catatan milik guru. Anda mengucapkan kalimat di bawah untuk menunjuknya. Susunannya mungkin dipakai dalam situasi lain, tetapi penunjuknya tidak cocok di sini. Pilih perbaikan yang mempertahankan benda dan pemiliknya.',
      stem: 'あれは先生[せんせい]のノートです。',
      options: ['これは先生[せんせい]のノートです。', 'それは先生[せんせい]の本[ほん]です。', 'あれは私[わたし]のノートです。', 'それは先生[せんせい]のノートです。'],
      answer: 3,
      feedback: [
        'これ membuat buku catatan dekat Anda sebagai pembicara. Kalimatnya dapat digunakan dalam posisi lain, tetapi belum cocok untuk benda di tangan teman di seberang meja.',
        'それ memperbaiki penunjuknya, tetapi 本[ほん] mengubah buku catatan menjadi buku. Benda yang disebut harus tetap ノート.',
        'あれ tetap menempatkan buku catatan jauh dari kedua orang, dan 私[わたし]の juga mengubah pemiliknya dari guru menjadi Anda. Kedua informasi itu tidak sesuai dengan soal.',
        'それ sesuai untuk buku catatan dekat lawan bicara. Bagian 先生[せんせい]のノート tetap menyatakan benda dan pemilik yang sama. Kalimat awal bermasalah pada konteks jaraknya, bukan susunan tata bahasanya.'
      ]
    },
    {
      prompt: 'A memegang kamus milik Ani. Ani adalah B dan berdiri di seberang meja. Kamus tetap di tangan A. Pilih kata yang melengkapi jawaban B.',
      stem: 'A: これはアニさんの辞書[じしょ]ですか。\nB: はい、＿＿は私[わたし]の辞書[じしょ]です。',
      options: ['あれ', 'それ', 'これ', '私[わたし]'],
      answer: 1,
      feedback: [
        'あれ akan menunjuk kamus jauh dari A dan B. Kamus justru dekat A, yaitu lawan bicara B.',
        'それ menunjuk kamus di tangan A dari sudut pandang B. 私[わたし]の lalu menyatakan bahwa kamus itu milik B, yaitu Ani.',
        'これ cocok bagi A yang sedang memegang kamus. B perlu memilih dari posisinya sendiri; kepemilikannya atas kamus tidak menjadikan kamus dekat dirinya.',
        '私[わたし] menjadikan B sendiri sebagai topik dan menghasilkan pernyataan bahwa dirinya adalah kamusnya. Yang perlu ditunjuk dalam jawaban ini adalah bendanya, bukan orangnya.'
      ]
    }
  ],
  formation: {
    steps: [
      { from: 'これ', to: 'これは本[ほん]です。', note: 'Pilih penunjuk untuk bendanya, lalu tambahkan は dan keterangan 本[ほん]です。' }
    ],
    rows: [
      { base: 'それ', formed: 'それは傘[かさ]です。', note: 'Anda berbicara tentang payung yang dekat lawan bicara dalam posisi berhadapan.' },
      { base: 'あれ', formed: 'あれは時計[とけい]です。', note: 'Anda berbicara tentang jam yang jauh dari kedua orang.' }
    ],
    note: 'これ・それ・あれ sudah menggantikan bendanya. Bentuk yang langsung menerangkan nama benda, seperti この本[ほん], dipelajari pada pelajaran berikutnya.'
  },
  mistakes: [
    {
      wrong: 'それは私[わたし]の傘[かさ]です。',
      right: 'これは私[わたし]の傘[かさ]です。',
      reason: 'Jika Anda sendiri memegang payung dan teman berdiri di seberang meja, gunakan これ. Kalimat dengan それ tetap benar secara tata bahasa, tetapi menunjuk wilayah dekat teman; kalimat itu cocok jika teman yang memegang payung Anda.'
    }
  ],
  summary: [
    'Dalam posisi berhadapan, これ menunjuk benda dekat pembicara, それ dekat lawan bicara, dan あれ jauh dari keduanya.',
    'Penunjuk mengikuti posisi orang yang mendapat giliran berbicara; pemilik benda dinyatakan terpisah dengan の.',
    'Gunakan penunjuk + は + Nです untuk mengenalkan benda. Saat giliran berganti, periksa apakah penunjuknya perlu berubah.'
  ]
};
