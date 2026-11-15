export default {
  id: 'G076',
  title: 'Urutan kegiatan: Vて、Vます',
  heading: 'Vて、Vます — “lalu...” dalam satu kalimat.',
  definition: 'Bahasa Indonesia merangkai dua kegiatan dengan “lalu”: “Saya bangun, lalu mencuci muka.” Bahasa Jepang merangkainya dengan bentuk te: kata kerja pertama menjadi Vて (G075), kata kerja kedua menutup kalimat dengan ます. Urutan kalimat sama dengan urutan kejadian — menukar urutannya mengubah ceritanya.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: 'Vて', label: 'KEGIATAN PERTAMA', note: 'Bentuk te (G075): kegiatan yang terjadi lebih dulu' },
      { form: '、', label: 'KOMA', note: 'Jeda kecil sesudah bentuk te' },
      { form: 'Vます', label: 'KEGIATAN KEDUA', note: 'Menutup kalimat dengan sopan' }
    ],
    caption: '朝[あさ]起[お]きて、顔[かお]を洗[あら]います — “Bangun pagi, lalu mencuci muka.” Dua kegiatan, satu kalimat.',
    example: { ja: 'ご飯[はん]を食[た]べて、学校[がっこう]へ行[い]きます。', translation: 'Saya makan, lalu pergi ke sekolah.' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuk te, koma, lalu ます.', pattern: 'Vて、Vます',
      groups: [
        { group: 'V1 + V1', verb: '起[お]きます', stem: '起[お]きて', result: '起[お]きて、洗[あら]います' },
        { group: 'V2 + V1', verb: '食[た]べます', stem: '食[た]べて', result: '食[た]べて、行[い]きます' },
        { group: 'V3 + V2', verb: 'します', stem: 'して', result: 'して、見[み]ます' }
      ],
      variants: [
        { use: 'Tiga kegiatan', ja: '朝[あさ]起[お]きて、顔[かお]を洗[あら]って、ご飯[はん]を食[た]べます。', translation: 'Bangun, lalu mencuci muka, lalu makan.' },
        { use: 'Kegiatan kedua lampau', ja: 'ご飯[はん]を食[た]べて、学校[がっこう]へ行[い]きました。', translation: 'Saya makan, lalu pergi ke sekolah. (keduanya sudah terjadi)' },
        { use: 'Subjek sama', ja: '私[わたし]は手[て]を洗[あら]って、ご飯[はん]を食[た]べます。', translation: 'Saya mencuci tangan, lalu makan.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan menukar urutan tanpa mengubah makna, dan jangan memakai bentuk ます pada kata kerja pertama (× 起[お]きます、洗[あら]います — itu dua kalimat, bukan satu rangkaian). Kedua kegiatan dilakukan oleh subjek yang sama.'
    },
    examples: {
      heading: 'Tiga situasi urutan kegiatan.',
      sentence: { label: '1 · Kalimat tunggal — pagi hari', ja: '朝[あさ]起[お]きて、顔[かお]を洗[あら]います。', translation: 'Bangun pagi, lalu mencuci muka.' },
      dialogue: {
        label: '2 · Dialog — menanyakan urutan',
        turns: [
          { ja: 'A：ご飯[はん]を食[た]べて、学校[がっこう]へ行[い]きますか。', translation: 'Apakah kamu makan dulu, lalu pergi ke sekolah?' },
          { ja: 'B：はい、食[た]べて、行[い]きます。', translation: 'Ya, saya makan dulu, lalu pergi.' }
        ],
        note: 'Urutan dalam jawaban sama dengan urutan dalam pertanyaan: makan dulu, pergi sesudahnya.'
      },
      reading: { label: '3 · Bacaan singkat — hari Minggu', ja: '日曜日[にちようび]、公園[こうえん]へ行[い]って、友達[ともだち]と話[はな]します。家[いえ]へ帰[かえ]って、ご飯[はん]を食[た]べます。', translation: 'Hari Minggu, saya pergi ke taman, lalu berbincang dengan teman. Pulang ke rumah, lalu makan.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan dua kegiatan dan mana yang terjadi lebih dulu.',
        'Ubah kegiatan pertama ke bentuk te (G075).',
        'Tulis koma, lalu kegiatan kedua dengan ます (atau ました kalau keduanya sudah lampau).',
        'Periksa: urutan kalimat sama dengan urutan kejadian; subjek keduanya sama.'
      ],
      borderlineTitle: 'Kasus batas: menukar urutan',
      borderline: 'Kalimat 学校[がっこう]へ行[い]って、ご飯[はん]を食[た]べます berarti pergi dulu, makan sesudahnya — kebalikan dari ご飯[はん]を食[た]べて、学校[がっこう]へ行[い]きます. Tidak ada penanda lain yang menyelamatkanmu: urutan kalimat adalah urutan kejadian. Kalau urutannya tertukar, ceritanya ikut tertukar.'
    },
    comparison: {
      heading: 'Vて、Vます vs Vてから — urutan biasa vs “sesudah”.', leftLabel: 'Vて、Vます (G076)', rightLabel: 'Vてから (G077)',
      rows: [
        { aspect: 'Nuansa', left: 'Urutan biasa: A, lalu B', right: 'Penekanan “sesudah A selesai, baru B”' },
        { aspect: 'Jeda antar kegiatan', left: 'Tidak ditekankan', right: 'Sering ada jeda atau syarat selesai' },
        { aspect: 'Contoh', left: 'ご飯[はん]を食[た]べて、学校[がっこう]へ行[い]きます。', right: 'ご飯[はん]を食[た]べてから、学校[がっこう]へ行[い]きます。' }
      ],
      note: 'Keduanya benar untuk urutan makan lalu pergi. Vてから menambah penekanan bahwa B terjadi sesudah A selesai.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: 'ご飯[はん]を食[た]べ、学校[がっこう]へ行[い]きます。', right: 'ご飯[はん]を食[た]べて、学校[がっこう]へ行[い]きます。', reason: 'Kata kerja pertama wajib bentuk te; tanpa て, rangkaiannya putus.' },
        { wrong: '学校[がっこう]へ行[い]って、ご飯[はん]を食[た]べます。（maksud: makan dulu）', right: 'ご飯[はん]を食[た]べて、学校[がっこう]へ行[い]きます。', reason: 'Urutan kalimat adalah urutan kejadian; menukar urutan mengubah cerita.' },
        { wrong: '私[わたし]は起[お]きて、母[はは]はご飯[はん]を作[つく]ります。', right: '私[わたし]は起[お]きて、顔[かお]を洗[あら]います。', reason: 'Dua kegiatan dalam pola ini dilakukan oleh subjek yang sama; subjek yang berbeda tidak bisa dirangkai dengan Vて、Vます.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vて、Vます = dua kegiatan berurutan: bentuk te, koma, lalu ます.',
        'Urutan kalimat sama dengan urutan kejadian; menukarnya mengubah cerita.',
        'Kedua kegiatan dilakukan oleh subjek yang sama; untuk penekanan “sesudah”, pakai Vてから (G077).'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan: pagi ini kamu bangun, mencuci muka, lalu makan.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia merangkai kegiatan dengan “lalu” atau “dan” tanpa mengubah kata kerja. Bahasa Jepang mengubah kata kerja pertama menjadi bentuk te dan menaruh koma sesudahnya: 起[お]きて、洗[あら]います. Kata “lalu” tidak diterjemahkan menjadi kata tersendiri — ia hidup di dalam bentuk te itu.',
  meaning: 'Vて、Vます adalah cara paling dasar merangkai dua kegiatan dalam satu kalimat. Kegiatan pertama diubah ke bentuk te (G075), lalu kegiatan kedua menutup kalimat: 朝[あさ]起[お]きて、顔[かお]を洗[あら]います. Pola ini bisa diperpanjang menjadi tiga kegiatan atau lebih — hanya kata kerja terakhir yang memakai ます.\n\nAturan terpentingnya adalah urutan. Kalimat dibaca sesuai urutan kejadian: yang disebut pertama terjadi lebih dulu. Karena itu menukar urutan bukan kesalahan kecil — ceritanya berubah. ご飯[はん]を食[た]べて、学校[がっこう]へ行[い]きます (makan dulu) dan 学校[がっこう]へ行[い]って、ご飯[はん]を食[た]べます (pergi dulu) adalah dua hari yang berbeda.\n\nPola ini menuntut satu subjek untuk kedua kegiatan. Kalau pelakunya berbeda, rangkaiannya putus — setiap orang butuh kalimatnya sendiri. Dan kalau kedua kegiatan sudah lampau, cukup ubah kata kerja terakhir menjadi ました; kata kerja pertama tetap bentuk te.',
  visual: { kind: 'formation', caption: 'Kegiatan pertama dalam bentuk te, koma, lalu kegiatan kedua menutup kalimat.', items: [
    { label: 'Kegiatan pertama', form: '起[お]きて', description: 'Bangun — bentuk te (G075).' },
    { label: 'Jeda', form: '、', description: 'Koma sesudah bentuk te.' },
    { label: 'Kegiatan kedua', form: '顔[かお]を洗[あら]います', description: 'Mencuci muka — menutup kalimat.' }
  ] },
  decisions: { steps: [
    'Tentukan dua kegiatan dan mana yang terjadi lebih dulu.',
    'Ubah kegiatan pertama ke bentuk te.',
    'Tulis koma, lalu kegiatan kedua dengan ます.',
    'Periksa urutan dan subjek: urutan = kejadian, subjek keduanya sama.'
  ], borderline: { situation: 'Kamu ingin bercerita bahwa pagi ini kamu makan dulu, baru pergi ke sekolah. Kamu menulis urutannya terbalik.', choice: 'ご飯[はん]を食[た]べて、学校[がっこう]へ行[い]きます。', reason: 'Kegiatan pertama disebut pertama. Menulis 学校[がっこう]へ行[い]って lebih dulu berarti kamu pergi dulu, baru makan — cerita yang berbeda.' } },
  comparison: { title: 'Urutan kegiatan', leftLabel: 'ご飯[はん]を食[た]べて、学校[がっこう]へ行[い]きます。', rightLabel: '学校[がっこう]へ行[い]って、ご飯[はん]を食[た]べます。', rows: [
    { aspect: 'Kegiatan pertama', left: 'Makan.', right: 'Pergi ke sekolah.' },
    { aspect: 'Kegiatan kedua', left: 'Pergi ke sekolah.', right: 'Makan.' },
    { aspect: 'Makna', left: 'Makan dulu, lalu pergi.', right: 'Pergi dulu, lalu makan.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan rutinitas pagimu.', ja: '朝[あさ]起[お]きて、顔[かお]を洗[あら]います。', translation: 'Bangun pagi, lalu mencuci muka.', note: '起[お]きて adalah bentuk te dari 起[お]きる; 洗[あら]います menutup kalimat.' },
    { kind: 'dialogue', context: 'Teman menanyakan urutan kegiatan pagimu.', ja: 'A：ご飯[はん]を食[た]べて、学校[がっこう]へ行[い]きますか。\nB：はい、食[た]べて、行[い]きます。', translation: 'A: Apakah kamu makan dulu, lalu pergi ke sekolah?\nB: Ya, saya makan dulu, lalu pergi.', note: 'Jawaban mengulang pola yang sama: 食[た]べて, lalu 行[い]きます.' },
    { kind: 'reading', context: 'Kamu menulis kegiatan hari Minggumu dalam dua rangkaian.', ja: '日曜日[にちようび]、公園[こうえん]へ行[い]って、友達[ともだち]と話[はな]します。家[いえ]へ帰[かえ]って、ご飯[はん]を食[た]べます。', translation: 'Hari Minggu, saya pergi ke taman, lalu berbincang dengan teman. Pulang ke rumah, lalu makan.', note: 'Dua rangkaian Vて、Vます: 行[い]って → 話[はな]します, dan 帰[かえ]って → 食[た]べます.' }
  ],
  production: { prompt: 'Katakan: pagi ini kamu bangun, mencuci muka, lalu makan.', given: ['朝[あさ]起[お]きます — bangun pagi', '顔[かお]を洗[あら]います — mencuci muka', 'ご飯[はん]を食[た]べます — makan'], rubric: ['Dua kata kerja pertama memakai bentuk te.', '起[お]きます menjadi 起[お]きて dan 洗[あら]います menjadi 洗[あら]って.', 'Kata kerja terakhir memakai ます sebagai penutup.'], sample: '朝[あさ]起[お]きて、顔[かお]を洗[あら]って、ご飯[はん]を食[た]べます。', translation: 'Bangun pagi, lalu mencuci muka, lalu makan.', note: 'Tiga kegiatan dalam satu kalimat: dua bentuk te, satu penutup ます.' },
  questions: [
    { prompt: 'Kamu mencuci tangan, lalu makan. Lengkapi kalimatmu.', stem: '手[て]を洗[あら]って、ご飯[はん]を＿＿。', options: ['食[た]べて', '食[た]べます', '食[た]べる', '食[た]べた'], answer: 1, feedback: ['Bentuk te tidak menutup kalimat; dibutuhkan ます sebagai penutup.', 'Tepat. 洗[あら]って menyambung, dan 食[た]べます menutup rangkaian.', 'Bentuk kamus menutup kalimat dengan gaya kasual; kalimat ini memakai gaya sopan.', 'Bentuk lampau; kegiatan kedua ini belum terjadi.'] },
    { prompt: 'Apa yang dinyatakan oleh kalimat berikut?', stem: '学校[がっこう]へ行[い]って、友達[ともだち]と話[はな]します。', options: ['Pembicara berbincang dulu, lalu pergi ke sekolah.', 'Pembicara pergi ke sekolah dulu, lalu berbincang dengan teman.', 'Pembicara hanya pergi ke sekolah.', 'Pembicara meminta teman pergi ke sekolah.'], answer: 1, feedback: ['Urutannya terbalik: yang disebut pertama terjadi lebih dulu.', 'Tepat. 行[い]って terjadi dulu, lalu 話[はな]します.', 'Ada dua kegiatan dalam kalimat ini.', 'Kalimat menyatakan kegiatan pembicara, bukan permintaan.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: 'ご飯[はん]を食[た]べ、学校[がっこう]へ行[い]きます。', options: ['ご飯[はん]を食[た]べます、学校[がっこう]へ行[い]きます。', 'ご飯[はん]を食[た]べて、学校[がっこう]へ行[い]きます。', 'ご飯[はん]を食[た]べました、学校[がっこう]へ行[い]きます。', 'ご飯[はん]を食[た]べない、学校[がっこう]へ行[い]きます。'], answer: 1, feedback: ['Dua bentuk ます menjadi dua kalimat terpisah, bukan satu rangkaian.', 'Tepat. Kata kerja pertama wajib bentuk te: 食[た]べて.', 'Bentuk lampau menutup kalimat; rangkaiannya putus.', 'Artinya berubah menjadi “tidak makan”.'] },
    { prompt: 'Lengkapi rangkaian kegiatan berikut.', stem: '朝[あさ]起[お]きて、顔[かお]を＿＿、ご飯[はん]を食[た]べます。', options: ['洗[あら]います', '洗[あら]って', '洗[あら]う', '洗[あら]った'], answer: 1, feedback: ['Bentuk ます menutup kalimat di tengah rangkaian.', 'Tepat. Kegiatan tengah memakai bentuk te: 洗[あら]って.', 'Bentuk kamus tidak menyambung ke kegiatan berikutnya.', 'Bentuk lampau menutup kalimat; rangkaian membutuhkan bentuk te.'] }
  ],
  formation: { steps: [{ from: '起[お]きます', to: '起[お]きて → 起[お]きて、洗[あら]います。', note: 'Ubah kata kerja pertama ke bentuk te, lalu sambung dengan koma.' }], rows: [
    { base: '起[お]きます', formed: '起[お]きて、洗[あら]います。', note: 'V2 + V1.' },
    { base: '食[た]べます', formed: '食[た]べて、行[い]きます。', note: 'V2 + V1.' },
    { base: '洗[あら]います', formed: '洗[あら]って、食[た]べます。', note: 'V1 (る → って) + V2.' },
    { base: 'します', formed: 'して、見[み]ます。', note: 'V3 + V2.' }
  ], note: 'Kata kerja pertama selalu bentuk te (G075). Hanya kata kerja terakhir yang memakai ます atau ました.' },
  mistakes: [
    { wrong: 'ご飯[はん]を食[た]べ、学校[がっこう]へ行[い]きます。', right: 'ご飯[はん]を食[た]べて、学校[がっこう]へ行[い]きます。', reason: 'Kata kerja pertama wajib bentuk te; tanpa て, rangkaiannya putus.' },
    { wrong: '私[わたし]は起[お]きて、母[はは]はご飯[はん]を作[つく]ります。', right: '私[わたし]は起[お]きて、顔[かお]を洗[あら]います。', reason: 'Kedua kegiatan dilakukan oleh subjek yang sama.' }
  ]
};
