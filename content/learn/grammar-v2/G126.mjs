export default {
  id: 'G126',
  title: 'Harus melakukan dengan 〜ないといけません',
  heading: '“Harus...” — kewajiban dalam percakapan sehari-hari.',
  definition: '〜ないといけません berarti “harus / mesti (melakukan)”: bentuk negatif kata kerja + といけません. Pola ini adalah versi percakapan dari 〜なければなりません (G088) — maknanya sama, nadanya lebih santai dan lebih sering dipakai saat berbicara.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '行[い]かない', label: 'BENTUK NAI', note: '行[い]きます → 行[い]かない' },
      { form: 'と', label: 'JIKA / KALAU', note: '“kalau tidak ...”' },
      { form: 'いけません', label: 'TIDAK BOLEH', note: '“tidak boleh (tidak melakukan)” → harus' }
    ],
    caption: '行[い]かないといけません。 — “Saya harus pergi.” Secara harfiah: “Kalau tidak pergi, tidak boleh.”',
    example: { ja: '明日[あした]、早[はや]く起[お]きないといけません。', translation: 'Besok saya harus bangun pagi. Kewajiban untuk besok.' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuk nai, tambah といけません.', pattern: 'V-nai ＋ といけません',
      groups: [
        { group: 'V1 (godan)', verb: '行[い]きます', stem: '行[い]かない', result: '行[い]かないといけません' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べない', result: '食[た]べないといけません' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'しない / 来[こ]ない', result: 'しないといけません / 来[こ]ないといけません' }
      ],
      variants: [
        { use: 'Formal (bandingkan, G088)', ja: '行[い]かなければなりません。', translation: 'Saya harus pergi. (versi formal)' },
        { use: 'Lampau', ja: '昨日[きのう]は早[はや]く起[お]きないといけませんでした。', translation: 'Kemarin saya harus bangun pagi.' },
        { use: 'Tanya', ja: '何[なに]をしないといけませんか。', translation: 'Apa yang harus saya lakukan?' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai bentuk ます atau bentuk kamus sebelum といけません. 行[い]きますといけません dan 行[い]くといけません salah — selalu bentuk nai. Dan jangan memakai pola ini untuk larangan: “tidak boleh pergi” adalah 行[い]ってはいけません, bukan 行[い]かないといけません.'
    },
    examples: {
      heading: 'Tiga situasi kewajiban.',
      sentence: { label: '1 · Kalimat tunggal — harus belajar', ja: '明日[あした]、試験[しけん]があります。今日[きょう]、勉強[べんきょう]しないといけません。', translation: 'Besok ada ujian. Hari ini saya harus belajar.' },
      dialogue: {
        label: '2 · Dialog — bertanya kewajiban',
        turns: [
          { ja: 'A：明日[あした]、何[なに]をしないといけませんか。', translation: 'Besok, apa yang harus kamu lakukan?' },
          { ja: 'B：会社[かいしゃ]へ行[い]かないといけません。', translation: 'Saya harus pergi ke kantor.' }
        ],
        note: 'Pertanyaan kewajiban memakai 何[なに]をしないといけませんか; jawabannya memakai kata kerja kewajiban yang sama.'
      },
      reading: { label: '3 · Bacaan singkat — hari yang sibuk', ja: '今日[きょう]は忙[いそが]しい日[ひ]です。朝[あさ]、早[はや]く起[お]きないといけません。昼[ひる]、薬[くすり]を飲[の]まないといけません。夜[よる]、宿題[しゅくだい]をしないといけません。', translation: 'Hari ini hari yang sibuk. Pagi hari saya harus bangun pagi. Siang hari saya harus minum obat. Malam hari saya harus mengerjakan PR. Tiga kewajiban dalam satu hari.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Apakah yang disampaikan adalah kewajiban — sesuatu yang harus dilakukan?',
        'Ubah kata kerjanya ke bentuk nai.',
        'Tambahkan といけません.',
        'Periksa situasi: percakapan santai → ないといけません; tulisan atau situasi formal → なければなりません (G088).'
      ],
      borderlineTitle: 'Kasus batas: harus vs tidak boleh',
      borderline: '行[い]かないといけません (harus pergi) vs 行[い]ってはいけません (tidak boleh pergi). Keduanya memakai いけません, tetapi maknanya berlawanan. ないといけません: “kalau tidak pergi, tidak boleh” → harus pergi. てはいけません: “pergi saja tidak boleh” → dilarang pergi. Yang membedakan adalah bentuk kata kerja sebelumnya: nai atau te.'
    },
    comparison: {
      heading: 'ないといけません vs なければなりません — santai vs formal.', leftLabel: '行[い]かないといけません。', rightLabel: '行[い]かなければなりません。',
      rows: [
        { aspect: 'Makna', left: 'Harus pergi', right: 'Harus pergi' },
        { aspect: 'Nada', left: 'Percakapan sehari-hari', right: 'Formal, tulisan, pengumuman' },
        { aspect: 'Bentuk', left: 'Bentuk nai ＋ といけません', right: 'Bentuk nai (ば) ＋ なりません' }
      ],
      note: 'Versi yang lebih santai lagi adalah ないとだめです — “harus”, tetapi sangat kasual dan di luar inventaris N5 ini. Di N5, kuasai dua versi ini: ないといけません untuk berbicara, なければなりません untuk situasi formal.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '行[い]きますといけません。', right: '行[い]かないといけません。', reason: 'Sebelum といけません selalu bentuk nai, bukan bentuk ます.' },
        { wrong: '行[い]くといけません。', right: '行[い]かないといけません。', reason: 'Sebelum といけません selalu bentuk nai, bukan bentuk kamus.' },
        { wrong: '行[い]かないといけません（maksudnya: tidak boleh pergi）。', right: '行[い]ってはいけません。', reason: '“Tidak boleh pergi” memakai てはいけません; ないといけません berarti “harus pergi” — maknanya berlawanan.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        '〜ないといけません = harus: bentuk nai ＋ といけません.',
        'Versi percakapan dari なければなりません (G088) — makna sama, nada lebih santai.',
        'Jangan tertukar dengan てはいけません — itu larangan, bukan kewajiban.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan bahwa besok kamu harus bangun pagi.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai satu kata “harus” yang berdiri sendiri: “Saya harus pergi.” Bahasa Jepang membangunnya dari kalimat bersyarat: 行[い]かないといけません secara harfiah berarti “kalau tidak pergi, tidak boleh” — dan dari situlah lahir makna “harus pergi”.',
  meaning: '〜ないといけません menyatakan kewajiban: sesuatu yang harus dilakukan. 行[い]かないといけません berarti “saya harus pergi”. Bentuknya: kata kerja bentuk nai + といけません. Secara harfiah, pola ini berarti “kalau tidak (melakukan), tidak boleh” — dan dari larangan itulah lahir makna kewajiban.\n\nPola ini adalah versi percakapan dari 〜なければなりません (G088). Maknanya sama persis; bedanya hanya nada. ないといけません dipakai saat berbicara sehari-hari, sedangkan なければなりません dipakai dalam situasi formal, tulisan, atau pengumuman. Di N5, keduanya perlu dikenali, tetapi ないといけません yang akan paling sering terdengar dalam percakapan.\n\nHati-hati dengan dua jebakan. Pertama, sebelum といけません selalu bentuk nai — bukan bentuk ます atau bentuk kamus. Kedua, jangan tertukar dengan てはいけません: 行[い]ってはいけません berarti “tidak boleh pergi” — larangan, kebalikan dari kewajiban.',
  visual: { kind: 'formation', caption: '“Kalau tidak ..., tidak boleh” — dari situlah lahir makna “harus”.', items: [
    { label: 'BENTUK NAI', form: '行[い]かない', description: 'dari 行[い]きます' },
    { label: 'KALAU TIDAK', form: 'と', description: '“kalau tidak ...”' },
    { label: 'TIDAK BOLEH', form: 'いけません', description: '“... tidak boleh” → harus' }
  ] },
  decisions: { steps: [
    'Tanyakan: apakah ini kewajiban — sesuatu yang harus dilakukan?',
    'Ubah kata kerjanya ke bentuk nai.',
    'Tambahkan といけません.',
    'Periksa: kalau maksudnya larangan, pakai てはいけません — bukan pola ini.'
  ], borderline: { situation: 'Besok ada ujian. Kamu tidak ingin belajar, tetapi kamu harus belajar hari ini.', choice: '今日[きょう]、勉強[べんきょう]しないといけません。', reason: 'Ini kewajiban, bukan keinginan — ないといけません. 勉強[べんきょう]したくないです (G104) hanya menyatakan tidak ingin, bukan harus.' } },
  comparison: { title: 'Harus vs tidak boleh', leftLabel: '行[い]かないといけません。', rightLabel: '行[い]ってはいけません。', rows: [
    { aspect: 'Isi utama', left: 'Harus pergi.', right: 'Tidak boleh pergi.' },
    { aspect: 'Makna harfiah', left: 'Kalau tidak pergi, tidak boleh.', right: 'Pergi saja tidak boleh.' },
    { aspect: 'Bentuk kata kerja', left: 'Bentuk nai ＋ と.', right: 'Bentuk te ＋ は.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Besok ada ujian dan kamu harus belajar hari ini.', ja: '明日[あした]、試験[しけん]があります。今日[きょう]、勉強[べんきょう]しないといけません。', translation: 'Besok ada ujian. Hari ini saya harus belajar.', note: 'しないといけません: bentuk nai しない + といけません — kewajiban belajar.' },
    { kind: 'dialogue', context: 'Teman bertanya apa yang harus kamu lakukan besok.', ja: 'A：明日[あした]、何[なに]をしないといけませんか。\nB：会社[かいしゃ]へ行[い]かないといけません。', translation: 'A: Besok, apa yang harus kamu lakukan?\nB: Saya harus pergi ke kantor.', note: 'Pertanyaan dan jawaban sama-sama memakai ないといけません.' },
    { kind: 'reading', context: 'Kamu menulis tiga kewajibanmu hari ini.', ja: '朝[あさ]、早[はや]く起[お]きないといけません。昼[ひる]、薬[くすり]を飲[の]まないといけません。夜[よる]、宿題[しゅくだい]をしないといけません。', translation: 'Pagi hari saya harus bangun pagi. Siang hari saya harus minum obat. Malam hari saya harus mengerjakan PR.', note: 'Tiga kewajiban, tiga bentuk nai yang berbeda: 起[お]きない、飲[の]まない、しない — semuanya + といけません.' }
  ],
  production: { prompt: 'Teman bertanya apa yang harus kamu lakukan besok. Jawab: besok kamu harus bangun pagi.', given: ['明日[あした] — besok', '早[はや]く起[お]きます — bangun pagi', '〜ないといけません — harus'], rubric: ['Kata kerja memakai bentuk nai.', 'といけません menutup kalimat.', '明日[あした] menunjukkan kewajiban untuk besok.'], sample: '明日[あした]、早[はや]く起[お]きないといけません。', translation: 'Besok saya harus bangun pagi.', note: 'Jangan memakai 起[お]きます atau 起[お]きる — sebelum といけません selalu bentuk nai.' },
  questions: [
    { prompt: 'Besok ada ujian dan kamu harus belajar hari ini. Pilih kalimatmu.', stem: '', options: ['今日[きょう]、勉強[べんきょう]します。', '今日[きょう]、勉強[べんきょう]したくないです。', '今日[きょう]、勉強[べんきょう]しないといけません。', '今日[きょう]、勉強[べんきょう]してはいけません。'], answer: 2, feedback: ['勉強[べんきょう]します hanya menyatakan akan belajar — bukan kewajiban.', 'したくないです menyatakan tidak ingin belajar — berlawanan dengan kewajiban.', 'Tepat. しないといけません menyatakan harus belajar.', 'してはいけません berarti dilarang belajar — kebalikan dari kewajiban.'] },
    { prompt: 'Apa yang dipastikan oleh kalimat berikut?', stem: '明日[あした]、早[はや]く起[お]きないといけません。', options: ['Pembicara dilarang bangun pagi besok.', 'Pembicara harus bangun pagi besok.', 'Pembicara tidak ingin bangun pagi besok.', 'Pembicara sudah bangun pagi.'], answer: 1, feedback: ['Larangan memakai てはいけません — bukan ないといけません.', 'Tepat. ないといけません menyatakan kewajiban bangun pagi besok.', '“Tidak ingin” memakai たくないです (G104) — bukan pola ini.', 'Kalimat ini tentang besok — bukan tentang yang sudah terjadi.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '会社[かいしゃ]へ行[い]きますといけません。', options: ['会社[かいしゃ]へ行[い]かないといけません。', '会社[かいしゃ]へ行[い]くといけません。', '会社[かいしゃ]へ行[い]ってはいけません。', '会社[かいしゃ]へ行[い]かなければなりません。'], answer: 0, feedback: ['Tepat. Sebelum といけません selalu bentuk nai: 行[い]かない.', 'Bentuk kamus salah — pola ini memakai bentuk nai.', 'Ini berarti “dilarang pergi ke kantor” — kebalikan dari kewajiban.', 'Kalimat ini gramatikal dan benar maknanya (versi formal, G088), tetapi soal ini melatih bentuk ないといけません.'] },
    { prompt: 'Lengkapi kalimat: “Saya harus minum obat.”', stem: '薬[くすり]を飲[の]ま＿＿。', options: ['ないといけません', 'なければなりません', 'たいです', 'てはいけません'], answer: 0, feedback: ['Tepat. 飲[の]まないといけません = harus minum obat.', 'なければなりません juga berarti “harus”, tetapi tidak melengkapi bentuk nai 飲[の]ま di kalimat ini.', 'たいです berarti ingin minum — bukan “harus”.', 'てはいけません berarti dilarang — kebalikan dari kewajiban.'] }
  ],
  formation: { steps: [{ from: '行[い]きます', to: '行[い]かない → 行[い]かないといけません。', note: 'Ubah ke bentuk nai, tambah といけません.' }], rows: [
    { base: '起[お]きます', formed: '起[お]きないといけません。', note: 'Bentuk nai-nya 起[お]きない.' },
    { base: '食[た]べます', formed: '食[た]べないといけません。', note: 'Bentuk nai-nya 食[た]べない.' },
    { base: 'します', formed: 'しないといけません。', note: 'Bentuk nai-nya しない.' },
    { base: '来[き]ます', formed: '来[こ]ないといけません。', note: 'Bentuk nai-nya 来[こ]ない.' }
  ], note: 'Selalu bentuk nai + といけません. Versi formalnya: bentuk nai (ば) + なりません (G088).' },
  mistakes: [
    { wrong: '行[い]きますといけません。', right: '行[い]かないといけません。', reason: 'Sebelum といけません selalu bentuk nai, bukan bentuk ます.' },
    { wrong: '行[い]かないといけません（maksudnya: tidak boleh pergi）。', right: '行[い]ってはいけません。', reason: '“Tidak boleh pergi” memakai てはいけません; ないといけません berarti “harus pergi”.' }
  ]
};
