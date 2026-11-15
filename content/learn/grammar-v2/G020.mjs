export default {
  id: 'G020',
  title: 'Menyatakan tidak melakukan dengan Vません',
  heading: '“Saya tidak (melakukan)...” — kata kerja sopan bentuk negatif nonpast.',
  definition: 'Bahasa Indonesia menyangkal kata kerja dengan “tidak” di depan: “Saya tidak makan daging.” Bahasa Jepang menaruh penyangkalan di akhir: masu stem yang sama seperti Vます, ditutup dengan ません. Satu stem, dua penutup — positif dan negatif.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '食[た]べ', label: 'MASU STEM', note: '食[た]べます → 食[た]べ（buang ます）' },
      { form: 'ません', label: 'SOPAN NEGATIF NONPAST', note: 'Penutup sopan yang menyatakan “tidak melakukan”.' },
      { form: 'か', label: 'TANYA', note: 'ませんか menanyakan — dan bisa menjadi undangan (G049).' }
    ],
    caption: '私[わたし]は肉[にく]を食[た]べません。— “Saya tidak makan daging.” Masu stem yang sama, penutup yang menyangkal.',
    example: { ja: '明日[あした]、学校[がっこう]で日本語[にほんご]を勉強[べんきょう]しません。', translation: 'Besok, saya tidak belajar bahasa Jepang di sekolah. Rencana negatif masa depan.' }
  },
  verbPages: {
    formation: {
      heading: 'Ambil masu stem, tempel ません.', pattern: 'masu stem ＋ ません',
      groups: [
        { group: 'V1 (godan)', verb: '書[か]きます', stem: '書[か]き', result: '書[か]きません' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べ', result: '食[た]べません' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'し / 来[き]（き）', result: 'しません / 来[き]ません' }
      ],
      variants: [
        { use: 'Kebiasaan negatif', ja: '毎日[まいにち]、テレビを見[み]ません。', translation: 'Setiap hari, saya tidak menonton TV.' },
        { use: 'Jawaban menolak', ja: 'いいえ、行[い]きません。', translation: 'Tidak, saya tidak pergi.' },
        { use: 'Tanya', ja: '毎日[まいにち]、コーヒーを飲[の]みませんか。', translation: 'Apakah setiap hari kamu tidak minum kopi? / Maukah minum kopi? (lihat catatan)' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan menambahkan です setelah ません, jangan menggandakan ません, dan jangan menempelkan ません pada bentuk kamus. Catatan untuk varian tanya: ませんか bisa menjadi undangan sopan — pemakaian itu dipelajari sebagai pola sendiri di U08 (G049).'
    },
    examples: {
      heading: 'Tiga situasi penyangkalan.',
      sentence: { label: '1 · Kalimat tunggal — kebiasaan negatif', ja: '私[わたし]は朝[あさ]、コーヒーを飲[の]みません。', translation: 'Pagi hari, saya tidak minum kopi.' },
      dialogue: {
        label: '2 · Dialog — menjawab pertanyaan kebiasaan',
        turns: [
          { ja: 'A：毎日[まいにち]、テレビを見[み]ますか。', translation: 'Apakah setiap hari kamu menonton TV?' },
          { ja: 'B：いいえ、見[み]ません。', translation: 'Tidak, saya tidak menonton.' }
        ],
        note: 'Jawaban negatif memakai ません yang sama — cukup ganti penutupnya dari ます.'
      },
      reading: { label: '3 · Bacaan singkat — makanan', ja: '私[わたし]は肉[にく]を食[た]べません。魚[さかな]も食[た]べません。野菜[やさい]を食[た]べます。', translation: 'Saya tidak makan daging. Ikan juga tidak saya makan. Saya makan sayur.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan kegiatan yang tidak dilakukan.',
        'Ambil masu stem kata kerjanya (buang ます).',
        'Tempel ません sebagai penutup.',
        'Periksa: satu ません saja, tanpa です sesudahnya.'
      ],
      borderlineTitle: 'Kasus batas: menyatakan tidak pergi vs mengajak',
      borderline: '行[い]きません dan 行[い]きませんか hanya berbeda か di akhir, tetapi fungsinya jauh berbeda. Teman mengajakmu dan kamu tidak bisa ikut: jawab すみません、行[い]きません — itu pernyataan bahwa kamu tidak pergi. Kalau kamu justru berkata 行[い]きませんか kepada temanmu, kamu malah mengajaknya pergi (G049).'
    },
    comparison: {
      heading: 'Vません vs Vます — tidak melakukan vs melakukan.', leftLabel: '～ません', rightLabel: '～ます (G019)',
      rows: [
        { aspect: 'Makna', left: 'Tidak melakukan kegiatan', right: 'Melakukan kegiatan' },
        { aspect: 'Masu stem', left: 'Sama: 食[た]べ', right: 'Sama: 食[た]べ' },
        { aspect: 'Contoh', left: '肉[にく]を食[た]べません。', right: '肉[にく]を食[た]べます。' }
      ],
      note: 'Keduanya berbagi masu stem yang sama — hanya penutupnya yang berbeda. Bentuk lampaunya dipelajari di U10: ませんでした (G062), pasangan dari ました (G061).',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: 'ご飯[はん]を食[た]みません。', right: 'ご飯[はん]を食[た]べません。', reason: 'Masu stem 食[た]べ harus utuh — jangan menghilangkan べ.' },
        { wrong: 'テレビを見[み]ませんです。', right: 'テレビを見[み]ません。', reason: 'ません sudah lengkap sebagai penutup sopan; jangan menambahkan です.' },
        { wrong: 'コーヒーを飲[の]みませんません。', right: 'コーヒーを飲[の]みません。', reason: 'Satu kalimat hanya punya satu penutup ません. Jangan menggandakannya.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vません = masu stem ＋ ません; stem-nya sama dengan Vます.',
        'ません dipakai untuk kebiasaan negatif dan rencana negatif.',
        'ませんか bisa menjadi undangan sopan (G049, U08) — jangan tertukar dengan pernyataan ません.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan dua hal yang tidak kamu lakukan setiap hari.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia menyangkal dengan “tidak” sebelum kata kerja, dan kata kerjanya tetap sama. Bahasa Jepang mengubah penutupnya: ます menjadi ません, sementara masu stem di depannya tidak berubah. Jadi yang perlu dihafal bukan kata kerja baru — hanya penutup yang berbeda.',
  meaning: 'Vません menyatakan kegiatan yang tidak dilakukan, baik sebagai kebiasaan maupun rencana. 毎日[まいにち]、テレビを見[み]ません berarti menonton TV bukan kebiasaan; 明日[あした]、学校[がっこう]で勉強[べんきょう]しません berarti besok tidak ada rencana belajar. Seperti halnya ます, keterangan waktulah yang memberi tahu apakah ini kebiasaan atau masa depan.\n\nPembentukannya memakai masu stem yang sama dengan Vます (G019). 食[た]べます menjadi 食[た]べません, 行[い]きます menjadi 行[い]きません, します menjadi しません. Karena stem-nya sama, pelajar yang sudah menguasai Vます hanya perlu mengganti penutupnya — tidak ada kelompok baru yang perlu dihafal.\n\nHati-hati dengan bentuk tanya ませんか. Sebagai pertanyaan biasa ia menanyakan kebiasaan negatif, tetapi dalam percakapan ia sering berfungsi sebagai undangan sopan: コーヒーを飲[の]みませんか lebih sering berarti “Maukah minum kopi?” daripada “Apakah kamu tidak minum kopi?” Pemakaian undangan itu dipelajari sebagai pola sendiri di U08 (G049); di bab ini, fokuslah pada ません sebagai pernyataan negatif.',
  visual: { kind: 'formation', caption: 'Stem-nya sama dengan Vます — hanya penutupnya yang berbalik menjadi ません.', items: [
    { label: 'Masu stem', form: '食[た]べ', description: 'Sama seperti pada 食[た]べます.' },
    { label: 'Penutup negatif', form: 'ません', description: '“Tidak” — menutup kalimat dengan sopan.' },
    { label: 'Hasil', form: '食[た]べません', description: 'Tidak makan — kebiasaan atau rencana.' }
  ] },
  decisions: { steps: [
    'Tentukan kegiatan yang tidak dilakukan.',
    'Ambil masu stem kata kerjanya (buang ます).',
    'Tempel ません sebagai penutup.',
    'Periksa: satu ません saja, tanpa です sesudahnya.'
  ], borderline: { situation: 'Teman mengajakmu makan siang besok, tetapi kamu tidak bisa ikut.', choice: 'すみません、明日[あした]は行[い]きません。', reason: '行[い]きません menyatakan kamu tidak pergi — itu jawaban penolakan yang tepat. Kalau kamu menjawab 行[い]きませんか, kamu justru mengajak temanmu pergi (G049), kebalikan dari maksudmu.' } },
  comparison: { title: 'Tidak melakukan atau melakukan', leftLabel: '肉[にく]を食[た]べません。', rightLabel: '肉[にく]を食[た]べます。', rows: [
    { aspect: 'Makna', left: 'Tidak makan daging.', right: 'Makan daging.' },
    { aspect: 'Masu stem', left: '食[た]べ — sama.', right: '食[た]べ — sama.' },
    { aspect: 'Penutup', left: 'ません.', right: 'ます.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menjelaskan kebiasaan pagimu kepada teman.', ja: '私[わたし]は朝[あさ]、コーヒーを飲[の]みません。', translation: 'Pagi hari, saya tidak minum kopi.', note: '朝[あさ] menandai waktu kebiasaan; ません menyangkal kegiatan minum.' },
    { kind: 'dialogue', context: 'Teman menanyakan kebiasaan menonton TV-mu.', ja: 'A：毎日[まいにち]、テレビを見[み]ますか。\nB：いいえ、見[み]ません。', translation: 'A: Apakah setiap hari kamu menonton TV?\nB: Tidak, saya tidak menonton.', note: 'Jawaban negatif memakai ません — stem 見[み] tetap sama.' },
    { kind: 'reading', context: 'Kamu menulis tiga kalimat tentang makananmu.', ja: '私[わたし]は肉[にく]を食[た]べません。魚[さかな]も食[た]べません。野菜[やさい]を食[た]べます。', translation: 'Saya tidak makan daging. Ikan juga tidak saya makan. Saya makan sayur.', note: 'Dua penyangkalan dengan ません, satu pernyataan dengan ます — stem 食[た]べ sama di ketiganya.' }
  ],
  production: { prompt: 'Katakan dua hal yang tidak kamu lakukan setiap hari.', given: ['毎日[まいにち] — setiap hari', 'テレビを見[み]ます — menonton TV', 'コーヒーを飲[の]みます — minum kopi'], rubric: ['Kedua kalimat memakai bentuk ません yang benar.', 'Masu stem utuh: 見[み] dan 飲[の]み.', '毎日[まいにち] berada di awal sebagai keterangan waktu.'], sample: '毎日[まいにち]、テレビを見[み]ません。コーヒーも飲[の]みません。', translation: 'Setiap hari, saya tidak menonton TV. Kopi juga tidak saya minum.', note: 'も pada kalimat kedua berarti “juga” — dua hal yang sama-sama tidak dilakukan.' },
  questions: [
    { prompt: 'Kamu tidak menonton TV setiap hari. Lengkapi kalimatmu.', stem: '毎日[まいにち]、テレビを＿＿。', options: ['見[み]ません', '見[み]ます', '見[み]ませんです', '見[み]'], answer: 0, feedback: ['Tepat. 見[み]ません menyatakan tidak menonton setiap hari.', '見[み]ます menyatakan menonton — berlawanan dengan konteks.', 'ません sudah lengkap sebagai penutup; です tidak boleh ditambahkan.', 'Masu stem saja belum menjadi kalimat — perlu penutup ません.'] },
    { prompt: 'Apa yang dinyatakan kalimat berikut?', stem: '私[わたし]は肉[にく]を食[た]べません。', options: ['Pembicara tidak makan daging.', 'Pembicara makan daging setiap hari.', 'Pembicara meminta orang lain makan daging.', 'Pembicara bertanya apakah daging enak.'], answer: 0, feedback: ['Tepat. ません menyangkal kegiatan makan daging.', 'Kalimat ini memakai ません, bukan ます — maknanya berlawanan.', 'Kalimat ini menyatakan kebiasaan pembicara sendiri, bukan permintaan kepada orang lain.', 'Tidak ada kata tanya tentang rasa pada kalimat ini.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '私[わたし]は毎朝[まいあさ]コーヒーを飲[の]みませんです。', options: ['私[わたし]は毎朝[まいあさ]コーヒーを飲[の]みません。', '私[わたし]は毎朝[まいあさ]コーヒーを飲[の]みます。', '私[わたし]は毎朝[まいあさ]コーヒーを飲[の]みませんません。', '私[わたし]は毎朝[まいあさ]コーヒーを飲[の]みますです。'], answer: 0, feedback: ['Tepat. ません sudah lengkap; です di belakangnya harus dibuang.', 'Kalimat ini gramatikal, tetapi maknanya berbalik menjadi “minum kopi”.', 'ません tidak boleh digandakan dalam satu kalimat.', 'Kalimat ini punya dua kesalahan: ます yang salah makna dan です yang menumpuk.'] },
    { prompt: 'Lihat gambar: Doni tidak berenang karena kolam tutup. Pilih kalimat yang sesuai.', stem: '', options: ['ドニさんはプールで泳[およ]ぎます。', 'ドニさんはプールで泳[およ]ぎません。', 'ドニさんはプールで泳[およ]ぎませんです。', 'ドニさんはプールで泳[およ]ぎますです。'], answer: 1, feedback: ['Kalimat ini menyatakan Doni berenang — berlawanan dengan gambar.', 'Tepat. 泳[およ]ぎません menyatakan Doni tidak berenang.', 'ません sudah lengkap; です tidak boleh ditambahkan.', 'Kalimat ini menyatakan Doni berenang, dan penutupnya pun salah karena menumpuk です.'] }
  ],
  formation: { steps: [{ from: '食[た]べます', to: '食[た]べ → 食[た]べません。', note: 'Buang ます, pertahankan masu stem, lalu tempel ません.' }], rows: [
    { base: '書[か]きます', formed: '書[か]きません。', note: 'V1 — masu stem 書[か]き.' },
    { base: '食[た]べます', formed: '食[た]べません。', note: 'V2 — masu stem 食[た]べ.' },
    { base: 'します', formed: 'しません。', note: 'V3 — masu stem し.' },
    { base: '来[き]ます', formed: '来[き]ません。', note: 'V3 — masu stem 来[き]（き）.' }
  ], note: 'Masu stem sama dengan Vます; hanya penutupnya yang berubah menjadi ません.' },
  mistakes: [
    { wrong: 'ご飯[はん]を食[た]みません。', right: 'ご飯[はん]を食[た]べません。', reason: 'Masu stem 食[た]べ harus utuh — jangan menghilangkan べ.' },
    { wrong: 'テレビを見[み]ませんです。', right: 'テレビを見[み]ません。', reason: 'ません sudah lengkap sebagai penutup sopan; jangan menambahkan です.' },
    { wrong: 'コーヒーを飲[の]みませんません。', right: 'コーヒーを飲[の]みません。', reason: 'Satu kalimat hanya punya satu penutup ません.' }
  ]
};
