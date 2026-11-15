export default {
  id: 'G077',
  title: 'Sesudah melakukan: Vてから',
  heading: 'Vてから — “sesudah...”.',
  definition: 'Bahasa Indonesia menaruh “sesudah” di depan kegiatan pertama: “Sesudah makan, saya mengerjakan PR.” Bahasa Jepang menempelkan から pada bentuk te kegiatan pertama: 食[た]べてから. Pola ini menekankan bahwa kegiatan kedua baru terjadi sesudah kegiatan pertama selesai.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: 'Vて', label: 'BENTUK TE', note: 'Kegiatan pertama, sudah selesai (G075)' },
      { form: 'から', label: 'SESUDAH', note: 'Menempel pada bentuk te' },
      { form: 'Vます', label: 'KEGIATAN KEDUA', note: 'Terjadi sesudah kegiatan pertama' }
    ],
    caption: 'ご飯[はん]を食[た]べてから、宿題[しゅくだい]をします — “Sesudah makan, saya mengerjakan PR.”',
    example: { ja: '仕事[しごと]が終[お]わってから、家[いえ]へ帰[かえ]ります。', translation: 'Sesudah pekerjaan selesai, saya pulang ke rumah.' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuk te + から, lalu kegiatan kedua.', pattern: 'Vて ＋ から ＋ Vます',
      groups: [
        { group: 'V1', verb: '食[た]べます', stem: '食[た]べて', result: '食[た]べてから' },
        { group: 'V2', verb: '起[お]きます', stem: '起[お]きて', result: '起[お]きてから' },
        { group: 'V3', verb: 'します', stem: 'して', result: 'してから' }
      ],
      variants: [
        { use: 'Kegiatan kedua lampau', ja: 'ご飯[はん]を食[た]べてから、寝[ね]ました。', translation: 'Sesudah makan, saya tidur. (keduanya sudah terjadi)' },
        { use: 'Dengan keterangan waktu', ja: '仕事[しごと]が終[お]わってから、家[いえ]へ帰[かえ]ります。', translation: 'Sesudah pekerjaan selesai, saya pulang.' },
        { use: 'Rencana', ja: '宿題[しゅくだい]をしてから、テレビを見[み]ます。', translation: 'Sesudah mengerjakan PR, saya menonton TV.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai bentuk kamus atau bentuk ます sebelum から di pola ini (× 食[た]べるから = alasan “karena makan”, bukan “sesudah makan”; × 食[た]べますから). から di sini menempel pada bentuk te, bukan pada kalimat lengkap.'
    },
    examples: {
      heading: 'Tiga situasi “sesudah”.',
      sentence: { label: '1 · Kalimat tunggal — sesudah makan', ja: 'ご飯[はん]を食[た]べてから、宿題[しゅくだい]をします。', translation: 'Sesudah makan, saya mengerjakan PR.' },
      dialogue: {
        label: '2 · Dialog — menanyakan urutan',
        turns: [
          { ja: 'A：ご飯[はん]を食[た]べてから、何[なに]をしますか。', translation: 'Sesudah makan, kamu melakukan apa?' },
          { ja: 'B：宿題[しゅくだい]をします。', translation: 'Saya mengerjakan PR.' }
        ],
        note: 'Pertanyaan memakai Vてから; jawabannya kegiatan kedua.'
      },
      reading: { label: '3 · Bacaan singkat — sore hari', ja: '仕事[しごと]が終[お]わってから、家[いえ]へ帰[かえ]ります。ご飯[はん]を食[た]べてから、テレビを見[み]ます。', translation: 'Sesudah pekerjaan selesai, saya pulang ke rumah. Sesudah makan, saya menonton TV.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan dua kegiatan: mana yang selesai lebih dulu?',
        'Ubah kegiatan pertama ke bentuk te (G075).',
        'Tempelkan から pada bentuk te itu.',
        'Tulis kegiatan kedua — boleh bentuk sekarang atau lampau.'
      ],
      borderlineTitle: 'Kasus batas: Vてから vs Vて、Vます',
      borderline: 'Kalimat ご飯[はん]を食[た]べて、学校[がっこう]へ行[い]きます (G076) dan ご飯[はん]を食[た]べてから、学校[がっこう]へ行[い]きます sama-sama benar untuk urutan makan lalu pergi. Bedanya hanya penekanan: Vてから menegaskan kegiatan kedua terjadi sesudah yang pertama selesai — cocok kalau ada jeda, syarat, atau penantian di antaranya. Kalau hanya merangkai urutan biasa, Vて、Vます sudah cukup.'
    },
    comparison: {
      heading: 'Vてから vs Vる前[まえ]に — sesudah vs sebelum.', leftLabel: 'Vてから (G077)', rightLabel: 'Vる前[まえ]に (G071)',
      rows: [
        { aspect: 'Posisi waktu', left: 'Kegiatan pertama sudah selesai', right: 'Kegiatan pertama belum terjadi' },
        { aspect: 'Bentuk sebelum', left: 'Bentuk te (Vて)', right: 'Bentuk kamus (Vる)' },
        { aspect: 'Contoh', left: 'ご飯[はん]を食[た]べてから、宿題[しゅくだい]をします。', right: 'ご飯[はん]を食[た]べる前[まえ]に、手[て]を洗[あら]います。' }
      ],
      note: 'Keduanya menyusun dua kegiatan berurutan — dari sisi yang berlawanan. Pasangan “sesudah” lain yang memakai bentuk lampau adalah Vた後[あと]で (G123, U19).',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: 'ご飯[はん]を食[た]べるから、宿題[しゅくだい]をします。', right: 'ご飯[はん]を食[た]べてから、宿題[しゅくだい]をします。', reason: 'Vるから berarti alasan (“karena makan”), bukan “sesudah makan”. Pola sesudah memakai bentuk te + から.' },
        { wrong: 'ご飯[はん]を食[た]べますから、宿題[しゅくだい]をします。', right: 'ご飯[はん]を食[た]べてから、宿題[しゅくだい]をします。', reason: 'Sebelum から di pola ini hanya boleh bentuk te, bukan bentuk ます.' },
        { wrong: '食[た]べてからご飯[はん]を、宿題[しゅくだい]をします。', right: 'ご飯[はん]を食[た]べてから、宿題[しゅくだい]をします。', reason: 'から menempel langsung pada bentuk te; objek dan partikelnya tetap sebelum kata kerja.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vてから = sesudah melakukan: bentuk te + から.',
        'Jangan tertukar dengan Vるから (alasan “karena”) — beda bentuk, beda makna.',
        'Kebalikannya adalah Vる前[まえ]に (G071); versi urutan biasa adalah Vて、Vます (G076).'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan: sesudah makan, kamu mengerjakan PR, lalu menonton TV.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia menaruh “sesudah” di awal: “Sesudah makan, saya mengerjakan PR.” Bahasa Jepang menaruh penandanya sesudah kegiatan pertama: 食[た]べてから. Dan “sesudah” di sini bukan kata bebas — ia menempel pada bentuk te, sehingga bentuk te-nya harus benar dulu (G075).',
  meaning: 'Vてから menyatakan bahwa kegiatan kedua terjadi sesudah kegiatan pertama selesai. Polanya: bentuk te, lalu から, lalu kegiatan kedua — ご飯[はん]を食[た]べてから、宿題[しゅくだい]をします. Kegiatan kedua boleh bentuk sekarang (rencana) atau lampau (cerita): ご飯[はん]を食[た]べてから、寝[ね]ました.\n\nPerangkap terbesar pola ini adalah から yang lain. Vるから berarti alasan — “karena”: 日本語[にほんご]を勉強[べんきょう]するから、学校[がっこう]へ行[い]きます (“Karena belajar bahasa Jepang, saya pergi ke sekolah”). Bentuknya membedakan makna: bentuk te + から = sesudah, bentuk kamus + から = karena. Satu huruf て mengubah “sesudah makan” menjadi “karena makan”.\n\nDibandingkan dengan Vて、Vます (G076), Vてから lebih menegaskan penyelesaian: kegiatan kedua baru dimulai sesudah yang pertama benar-benar selesai. Karena itu pola ini cocok untuk urutan dengan jeda atau syarat — sesudah pekerjaan selesai, sesudah PR selesai — sementara urutan biasa cukup memakai Vて、Vます.',
  visual: { kind: 'formation', caption: 'Kegiatan pertama dalam bentuk te, lalu から — kegiatan kedua menunggu sampai yang pertama selesai.', items: [
    { label: 'Kegiatan pertama', form: '食[た]べて', description: 'Makan — bentuk te (G075).' },
    { label: 'Penanda “sesudah”', form: 'から', description: 'Menempel pada bentuk te.' },
    { label: 'Kegiatan kedua', form: '宿題[しゅくだい]をします', description: 'Mengerjakan PR — sesudah makan.' }
  ] },
  decisions: { steps: [
    'Tentukan dua kegiatan dan mana yang selesai lebih dulu.',
    'Ubah kegiatan pertama ke bentuk te.',
    'Tempelkan から pada bentuk te itu.',
    'Tulis kegiatan kedua — sekarang atau lampau, sesuai waktunya.'
  ], borderline: { situation: 'Kamu ingin bilang “sesudah makan, saya mengerjakan PR”, tetapi menulis bentuk kamus sebelum から.', choice: 'ご飯[はん]を食[た]べてから、宿題[しゅくだい]をします。', reason: 'Bentuk kamus + から berarti alasan (“karena makan”), bukan “sesudah makan”. Pola sesudah wajib memakai bentuk te: 食[た]べてから.' } },
  comparison: { title: 'Sesudah atau sebelum', leftLabel: 'ご飯[はん]を食[た]べてから、宿題[しゅくだい]をします。', rightLabel: 'ご飯[はん]を食[た]べる前[まえ]に、手[て]を洗[あら]います。', rows: [
    { aspect: 'Yang ditandai', left: 'Kegiatan sesudah makan.', right: 'Kegiatan sebelum makan.' },
    { aspect: 'Bentuk kegiatan pertama', left: 'Bentuk te: 食[た]べて.', right: 'Bentuk kamus: 食[た]べる.' },
    { aspect: 'Urutan kejadian', left: 'Makan dulu, lalu mengerjakan PR.', right: 'Cuci tangan dulu, lalu makan.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan kegiatanmu sesudah makan.', ja: 'ご飯[はん]を食[た]べてから、宿題[しゅくだい]をします。', translation: 'Sesudah makan, saya mengerjakan PR.', note: '食[た]べてから menandai makan sudah selesai sebelum PR dimulai.' },
    { kind: 'dialogue', context: 'Teman menanyakan apa yang kamu lakukan sesudah makan.', ja: 'A：ご飯[はん]を食[た]べてから、何[なに]をしますか。\nB：宿題[しゅくだい]をします。', translation: 'A: Sesudah makan, kamu melakukan apa?\nB: Saya mengerjakan PR.', note: 'Pertanyaan memakai Vてから; jawabannya kegiatan kedua.' },
    { kind: 'reading', context: 'Kamu menulis kegiatan sore harimu dalam dua rangkaian sesudah.', ja: '仕事[しごと]が終[お]わってから、家[いえ]へ帰[かえ]ります。ご飯[はん]を食[た]べてから、テレビを見[み]ます。', translation: 'Sesudah pekerjaan selesai, saya pulang ke rumah. Sesudah makan, saya menonton TV.', note: 'Dua pola Vてから: 終[お]わってから dan 食[た]べてから.' }
  ],
  production: { prompt: 'Katakan: sesudah makan, kamu mengerjakan PR, lalu menonton TV.', given: ['ご飯[はん]を食[た]べます — makan', '宿題[しゅくだい]をします — mengerjakan PR', 'テレビを見[み]ます — menonton TV'], rubric: ['Kegiatan pertama memakai bentuk te + から.', 'Kegiatan kedua dan ketiga dirangkai dengan benar.', 'Objek PR dan TV memakai を.'], sample: 'ご飯[はん]を食[た]べてから、宿題[しゅくだい]をして、テレビを見[み]ます。', translation: 'Sesudah makan, saya mengerjakan PR, lalu menonton TV.', note: 'Sesudah から, rangkaian berlanjut dengan bentuk te biasa (G076): して, lalu 見[み]ます.' },
  questions: [
    { prompt: 'Kamu mengerjakan PR sesudah makan. Lengkapi kalimatmu.', stem: 'ご飯[はん]を食[た]べて＿＿、宿題[しゅくだい]をします。', options: ['前[まえ]に', 'から', 'ときに', 'ながら'], answer: 1, feedback: ['前[まえ]に berarti “sebelum” — urutannya terbalik.', 'Tepat. 食[た]べてから berarti “sesudah makan”.', 'ときに berarti “ketika” — bukan “sesudah”.', 'ながら berarti “sambil” — kedua kegiatan bersamaan, bukan berurutan.'] },
    { prompt: 'Apa yang dipastikan oleh kalimat berikut?', stem: '仕事[しごと]が終[お]わってから、家[いえ]へ帰[かえ]ります。', options: ['Pembicara pulang sebelum pekerjaan selesai.', 'Pembicara pulang sesudah pekerjaan selesai.', 'Pembicara tidak bekerja hari ini.', 'Pembicara meminta pendengar pulang.'], answer: 1, feedback: ['Urutan itu justru terbalik: から menandai kegiatan pertama selesai dulu.', 'Tepat. 終[お]わってから = sesudah selesai.', 'Kalimat menyatakan pekerjaan selesai, bukan tidak bekerja.', 'Kalimat menyatakan kegiatan pembicara, bukan permintaan.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: 'ご飯[はん]を食[た]べるから、宿題[しゅくだい]をします。', options: ['ご飯[はん]を食[た]べますから、宿題[しゅくだい]をします。', 'ご飯[はん]を食[た]べてから、宿題[しゅくだい]をします。', 'ご飯[はん]を食[た]べないから、宿題[しゅくだい]をします。', 'ご飯[はん]を食[た]べたから、宿題[しゅくだい]をします。'], answer: 1, feedback: ['Bentuk ます + から juga bukan pola sesudah.', 'Tepat. Pola sesudah memakai bentuk te + から: 食[た]べてから.', 'Artinya berubah menjadi alasan “karena tidak makan”.', 'Bentuk た + から juga berarti alasan (“karena sudah makan”), bukan “sesudah makan”.'] },
    { prompt: 'Lengkapi kalimat tentang kegiatan sesudah pekerjaan selesai.', stem: '仕事[しごと]が終[お]わってから、家[いえ]へ＿＿。', options: ['帰[かえ]ります', '帰[かえ]って', '帰[かえ]る', '帰[かえ]った'], answer: 0, feedback: ['Tepat. Kegiatan kedua menutup kalimat dengan ます.', 'Bentuk te tidak menutup kalimat; dibutuhkan ます.', 'Bentuk kamus menutup kalimat dengan gaya kasual; kalimat ini memakai gaya sopan.', 'Bentuk lampau; konteks ini rencana sesudah bekerja.'] }
  ],
  formation: { steps: [{ from: '食[た]べます', to: '食[た]べて → 食[た]べてから。', note: 'Ubah ke bentuk te dulu, baru tempel から.' }], rows: [
    { base: '食[た]べます', formed: '食[た]べてから。', note: 'V2: る → て + から.' },
    { base: '終[お]わります', formed: '終[お]わってから。', note: 'V1: る → って + から.' },
    { base: '起[お]きます', formed: '起[お]きてから。', note: 'V2: る → て + から.' },
    { base: 'します', formed: 'してから。', note: 'V3: して + から.' }
  ], note: 'Kegiatan pertama selalu bentuk te (G075). Jangan tertukar dengan Vるから yang berarti alasan.' },
  mistakes: [
    { wrong: 'ご飯[はん]を食[た]べるから、宿題[しゅくだい]をします。', right: 'ご飯[はん]を食[た]べてから、宿題[しゅくだい]をします。', reason: 'Vるから berarti alasan (“karena makan”), bukan “sesudah makan”.' },
    { wrong: 'ご飯[はん]を食[た]べますから、宿題[しゅくだい]をします。', right: 'ご飯[はん]を食[た]べてから、宿題[しゅくだい]をします。', reason: 'Sebelum から di pola ini hanya boleh bentuk te, bukan bentuk ます.' }
  ]
};
