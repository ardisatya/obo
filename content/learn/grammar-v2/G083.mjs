export default {
  id: 'G083',
  title: 'Meminta jangan melakukan dengan Vないでください',
  heading: '“Tolong jangan...” — meminta orang lain tidak melakukan sesuatu.',
  definition: 'Bahasa Indonesia memakai “tolong jangan” di depan kata kerja. Bahasa Jepang memakai bentuk ない dari kata kerja ditambah でください: 話[はな]さないでください — “tolong jangan bicara.” Ini pasangan negatif dari てください (G082): yang diminta adalah menahan diri, bukan bertindak.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '話[はな]さない', label: 'BENTUK ない', note: '話[はな]します → 話[はな]さない' },
      { form: 'でください', label: 'PERMINTAAN SOPAN', note: 'で ＋ ください — “tolong” dalam bentuk negatif' },
      { form: 'すみません、…', label: 'PEMBUKA SOPAN', note: 'すみません、話[はな]さないでください。' }
    ],
    caption: '話[はな]さないでください — “Tolong jangan bicara.” Satu-satunya cara N5 meminta orang lain tidak melakukan sesuatu dengan sopan.',
    example: { ja: 'ここで写真[しゃしん]を撮[と]らないでください。', translation: 'Tolong jangan mengambil foto di sini.' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuk ない, tempel でください.', pattern: 'V bentuk ない ＋ でください',
      groups: [
        { group: 'V1 (godan)', verb: '話[はな]します', stem: '話[はな]さない', result: '話[はな]さないでください' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べない', result: '食[た]べないでください' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'しない / 来[こ]ない', result: 'しないでください / 来[こ]ないでください' }
      ],
      variants: [
        { use: 'Dengan objek', ja: '写真[しゃしん]を撮[と]らないでください。', translation: 'Tolong jangan mengambil foto.' },
        { use: 'Dengan tempat', ja: 'ここに入[はい]らないでください。', translation: 'Tolong jangan masuk ke sini.' },
        { use: 'Pasangan positifnya', ja: '静[しず]かにしてください。', translation: 'Tolong tenang. (G082 — minta melakukan, bukan minta jangan)' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan menempelkan ないでください pada bentuk te. 話[はな]してないでください salah — polanya selalu bentuk ない ＋ でください.'
    },
    examples: {
      heading: 'Tiga situasi meminta jangan.',
      sentence: { label: '1 · Kalimat tunggal — di perpustakaan', ja: '図書館[としょかん]で大[おお]きい声[こえ]で話[はな]さないでください。', translation: 'Tolong jangan berbicara dengan suara keras di perpustakaan.' },
      dialogue: {
        label: '2 · Dialog — di museum',
        turns: [
          { ja: 'A：すみません、ここで写真[しゃしん]を撮[と]らないでください。', translation: 'Maaf, tolong jangan mengambil foto di sini.' },
          { ja: 'B：すみません、分[わ]かりました。', translation: 'Maaf, saya mengerti.' }
        ],
        note: 'A meminta B menahan diri. B meminta maaf dan menyetujui — jawaban khas untuk permintaan negatif.'
      },
      reading: { label: '3 · Bacaan singkat — peraturan kelas', ja: '教室[きょうしつ]では、携帯電話[けいたいでんわ]を使[つか]わないでください。食[た]べ物[もの]を食[た]べないでください。静[しず]かに勉強[べんきょう]してください。', translation: 'Di kelas, tolong jangan memakai ponsel. Tolong jangan makan makanan. Tolong belajar dengan tenang.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Kamu ingin orang lain tidak melakukan sesuatu? Kalau ingin mereka melakukan → てください (G082).',
        'Ambil bentuk ない dari kata kerjanya.',
        'Tempel でください di belakang bentuk ない.',
        'Tambahkan すみません di awal kalau meminta kepada orang yang lebih senior atau belum akrab.'
      ],
      borderlineTitle: 'Kasus batas: meminta jangan vs melarang',
      borderline: 'ないでください adalah permintaan yang sopan (“tolong jangan”), sedangkan てはいけません adalah larangan keras (“dilarang”, G086). Kepada teman, pakai ないでください. Larangan resmi di papan pengumuman — misalnya di museum atau di kereta — memakai てはいけません, bukan ないでください. Pilih sesuai siapa yang bicara dan seberapa keras larangannya.'
    },
    comparison: {
      heading: 'ないでください vs てはいけません — minta jangan vs dilarang.', leftLabel: '〜ないでください', rightLabel: '〜てはいけません',
      rows: [
        { aspect: 'Kerasnya', left: 'Permintaan sopan, masih bisa dinegosiasi', right: 'Larangan keras, aturan yang harus ditaati' },
        { aspect: 'Siapa yang bicara', left: 'Seseorang meminta kepada orang lain', right: 'Aturan, guru, atau pengumuman resmi' },
        { aspect: 'Contoh', left: 'ここで話[はな]さないでください。 tolong jangan bicara di sini', right: 'ここで話[はな]してはいけません。 dilarang bicara di sini' }
      ],
      note: 'Kalimat yang sama soal bicara — bedanya nada. ないでください: “tolong jangan ya”. てはいけません: “tidak boleh, ini aturan”.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '話[はな]してないでください。', right: '話[はな]さないでください。', reason: 'ないでください menempel ke bentuk ない, bukan ke bentuk te. 話[はな]します → 話[はな]さない → 話[はな]さないでください.' },
        { wrong: '話[はな]さないください。', right: '話[はな]さないでください。', reason: 'で tidak boleh hilang. Pola lengkapnya bentuk ない ＋ でください.' },
        { wrong: 'ここで写真[しゃしん]を撮[と]ってはいけません（saat meminta teman dengan sopan）。', right: 'ここで写真[しゃしん]を撮[と]らないでください。', reason: 'てはいけません adalah larangan keras. Kepada teman, permintaan sopan memakai ないでください.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        '〜ないでください = “tolong jangan”: bentuk ない ＋ でください, untuk meminta orang lain menahan diri.',
        'Pasangan positifnya adalah 〜てください (G082): minta melakukan vs minta jangan.',
        'Larangan keras memakai mesin lain: 〜てはいけません (G086), bukan ないでください.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Minta temanmu jangan memakai ponsel di kelas dan jangan makan di kelas.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia menaruh “tolong jangan” sebelum kata kerja dan kata kerjanya tidak berubah: “tolong jangan bicara”. Bahasa Jepang mengubah kata kerjanya dulu menjadi bentuk ない, baru menambahkan でください di belakang: “tolong jangan bicara” menjadi 話[はな]さないでください. Jangan menempelkan ない pada bentuk te — urutan pembentukannya berbeda dari dugaan pertama.',
  meaning: 'ないでください dipakai ketika kamu ingin orang lain tidak melakukan sesuatu dan memintanya dengan sopan. Kata kerjanya harus diubah dulu ke bentuk ない: 話[はな]します menjadi 話[はな]さない, lalu ditambah でください. Perhatikan で di tengah — tanpa で, kalimatnya tidak terbentuk.\n\nPola ini adalah pasangan negatif dari てください (G082). てください meminta orang bertindak, ないでください meminta orang menahan diri. Keduanya mengarah ke lawan bicara, keduanya sopan, dan keduanya sering didahului すみません kepada orang yang lebih senior.\n\nJangan tertukar dengan larangan keras てはいけません (G086). ないでください cocok untuk permintaan antar orang — “tolong jangan berisik ya” — sedangkan てはいけません adalah aturan yang tidak bisa ditawar, seperti larangan merokok di papan pengumuman. Memilih yang salah membuat nadamu terlalu keras atau terlalu lunak.',
  visual: { kind: 'formation', caption: 'Ubah ke bentuk ない dulu, baru tempel でください.', items: [
    { label: 'Bentuk sopan awal', form: '話[はな]します', description: 'Berbicara sebagai kegiatan.' },
    { label: 'Bentuk ない', form: '話[はな]さない', description: 'Tidak berbicara.' },
    { label: 'Permintaan negatif sopan', form: '話[はな]さないでください', description: 'Tolong jangan bicara.' }
  ] },
  decisions: { steps: [
    'Tentukan apakah kamu meminta orang lain tidak melakukan sesuatu.',
    'Pastikan yang diminta menahan diri adalah lawan bicara.',
    'Ambil bentuk ない dari kata kerjanya.',
    'Tempel でください dan tambahkan すみません di awal bila perlu.'
  ], borderline: { situation: 'Temanmu berbicara keras di perpustakaan. Kamu ingin memintanya pelan-pelan, bukan melarangnya dengan aturan.', choice: 'すみません、ここで大[おお]きい声[こえ]で話[はな]さないでください。', reason: 'Ini permintaan sopan antar teman, bukan larangan resmi. てはいけません (G086) akan terdengar seperti kamu menegakkan aturan perpustakaan.' } },
  comparison: { title: 'Meminta jangan atau meminta lakukan', leftLabel: '話[はな]さないでください。', rightLabel: '話[はな]してください。', rows: [
    { aspect: 'Isi utama', left: 'Tolong jangan bicara.', right: 'Tolong bicara.' },
    { aspect: 'Bentuk yang ditempel', left: 'Bentuk ない ＋ でください.', right: 'Bentuk te ＋ ください.' },
    { aspect: 'Contoh lain', left: '入[はい]らないでください。 tolong jangan masuk', right: '入[はい]ってください。 tolong masuk' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Di perpustakaan, seseorang berbicara dengan suara keras.', ja: '図書館[としょかん]で大[おお]きい声[こえ]で話[はな]さないでください。', translation: 'Tolong jangan berbicara dengan suara keras di perpustakaan.', note: '話[はな]さないでください meminta orang menahan diri. Tempatnya ditandai で (G022).' },
    { kind: 'dialogue', context: 'Di museum, seorang pengunjung hendak mengambil foto.', ja: 'A：すみません、ここで写真[しゃしん]を撮[と]らないでください。\nB：すみません、分[わ]かりました。', translation: 'A: Maaf, tolong jangan mengambil foto di sini.\nB: Maaf, saya mengerti.', note: 'A meminta B tidak mengambil foto; B meminta maaf dan menyetujui.' },
    { kind: 'reading', context: 'Guru menulis peraturan kelas di papan tulis.', ja: '教室[きょうしつ]では、携帯電話[けいたいでんわ]を使[つか]わないでください。食[た]べ物[もの]を食[た]べないでください。静[しず]かに勉強[べんきょう]してください。', translation: 'Di kelas, tolong jangan memakai ponsel. Tolong jangan makan makanan. Tolong belajar dengan tenang.', note: 'Dua permintaan negatif (ないでください) dan satu permintaan positif (してください) dalam satu peraturan.' }
  ],
  production: { prompt: 'Minta temanmu jangan memakai ponsel di kelas dan jangan makan di kelas.', given: ['携帯電話[けいたいでんわ] — ponsel', '使[つか]います — memakai', '食[た]べます — makan'], rubric: ['Kedua permintaan memakai bentuk ない ＋ でください.', 'Bentuk ない dari 使[つか]います dan 食[た]べます benar.', 'Tempatnya (kelas) disebut dengan benar.'], sample: '教室[きょうしつ]で携帯電話[けいたいでんわ]を使[つか]わないでください。食[た]べ物[もの]を食[た]べないでください。', translation: 'Tolong jangan memakai ponsel di kelas. Tolong jangan makan makanan.', note: 'Nilai apakah kedua kalimatmu meminta teman menahan diri, bukan melarang dengan aturan keras.' },
  questions: [
    { prompt: 'Di perpustakaan, temanmu berbicara keras. Pilih kalimat yang memintanya berhenti berbicara keras dengan sopan.', stem: '', options: ['図書館[としょかん]で話[はな]してください。', '図書館[としょかん]で話[はな]さないでください。', '図書館[としょかん]で話[はな]してはいけません。', '図書館[としょかん]で話[はな]してもいいですか。'], answer: 1, feedback: ['Bentuk ini meminta teman berbicara — kebalikan dari yang kamu mau.', 'Tepat. 話[はな]さないでください meminta teman jangan berbicara.', 'Bentuk ini larangan keras seperti aturan — terlalu keras untuk permintaan antar teman.', 'Bentuk ini meminta izin agar kamu yang berbicara.'] },
    { prompt: 'Apa yang diminta oleh kalimat berikut?', stem: 'ここで写真[しゃしん]を撮[と]らないでください。', options: ['Pendengar diminta mengambil foto di sini.', 'Pendengar diminta jangan mengambil foto di sini.', 'Pendengar dilarang keras mengambil foto di mana pun.', 'Pembicara meminta izin mengambil foto di sini.'], answer: 1, feedback: ['Kalimat ini meminta kebalikannya: jangan mengambil foto.', 'Tepat. 撮[と]らないでください meminta pendengar menahan diri.', 'Larangan keras memakai 〜てはいけません (G086); kalimat ini permintaan sopan.', 'Meminta izin memakai 〜てもいいですか (G085).'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '話[はな]してないでください。', options: ['話[はな]さないでください。', '話[はな]さないください。', '話[はな]してください。', '話[はな]してはいけません。'], answer: 0, feedback: ['Tepat. Polanya bentuk ない ＋ でください: 話[はな]さないでください.', 'で tidak boleh hilang dari pola ini.', 'Bentuk ini meminta bicara — maknanya berlawanan.', 'Bentuk ini larangan keras, bukan permintaan sopan “tolong jangan”.'] },
    { prompt: 'Lihat situasi: Di dalam kereta, ada tanda “tolong jangan menelepon”. Seorang penumpang hendak menelepon. Pilih kalimat yang sesuai untuk memintanya berhenti dengan sopan.', stem: '', options: ['電話[でんわ]をかけてください。', '電話[でんわ]をかけないでください。', '電話[でんわ]をかけてもいいですか。', '電話[でんわ]をかけなくてもいいです。'], answer: 1, feedback: ['Bentuk ini meminta menelepon — kebalikan dari yang dibutuhkan.', 'Tepat. かけないでください meminta jangan menelepon.', 'Bentuk ini meminta izin menelepon untuk diri sendiri.', 'Bentuk ini menyatakan tidak wajib menelepon — bukan permintaan kepada orang lain.'] }
  ],
  formation: { steps: [{ from: '話[はな]します', to: '話[はな]さない → 話[はな]さないでください。', note: 'Ubah ke bentuk ない, lalu tempel でください.' }], rows: [
    { base: '入[はい]ります', formed: '入[はい]らないでください。', note: 'Bentuk ない-nya 入[はい]らない.' },
    { base: '食[た]べます', formed: '食[た]べないでください。', note: 'Bentuk ない-nya 食[た]べない.' },
    { base: 'します', formed: 'しないでください。', note: 'Bentuk ない-nya しない.' },
    { base: '来[き]ます', formed: '来[こ]ないでください。', note: 'Bentuk ない-nya 来[こ]ない.' }
  ], note: 'Selalu mulai dari bentuk ない; jangan menempelkan でください pada bentuk te.' },
  mistakes: [{ wrong: '話[はな]してないでください。', right: '話[はな]さないでください。', reason: 'ないでください menempel ke bentuk ない. 話[はな]します harus diubah dulu menjadi 話[はな]さない.' }]
};
