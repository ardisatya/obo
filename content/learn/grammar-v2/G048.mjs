export default {
  id: 'G048',
  title: 'Mengajak bersama dengan Vましょう',
  heading: '“Ayo...” — ajakan untuk melakukan bersama.',
  definition: 'Bahasa Indonesia mengajak dengan “ayo” atau “mari”: “Ayo makan.” Bahasa Jepang memakai ましょう — masu stem ＋ ましょう — yang sekaligus menyatakan pembicara ikut serta. Ajakan ini bukan perintah dan bukan pertanyaan: ia mengusulkan kegiatan bersama.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '食[た]べ', label: 'MASU STEM', note: '食[た]べます → 食[た]べ（buang ます）' },
      { form: 'ましょう', label: 'AJAKAN BERSAMA', note: '“Ayo...” — pembicara ikut melakukannya.' },
      { form: '一緒[いっしょ]に', label: 'PENGUAT AJAKAN', note: '“Bersama-sama” — sering dipakai sebelum ましょう.' }
    ],
    caption: '一緒[いっしょ]に食[た]べましょう。— “Ayo makan bersama.” Pembicara mengajak, dan pembicara ikut makan.',
    example: { ja: '休[やす]みましょう。', translation: 'Ayo istirahat. Ajakan untuk beristirahat bersama.' }
  },
  verbPages: {
    formation: {
      heading: 'Ambil masu stem, tempel ましょう.', pattern: 'masu stem ＋ ましょう',
      groups: [
        { group: 'V1 (godan)', verb: '行[い]きます', stem: '行[い]き', result: '行[い]きましょう' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べ', result: '食[た]べましょう' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'し / 来[き]（き）', result: 'しましょう / 来[き]ましょう' }
      ],
      variants: [
        { use: 'Ajakan biasa', ja: '一緒[いっしょ]に映画[えいが]を見[み]ましょう。', translation: 'Ayo menonton film bersama.' },
        { use: 'Usulan rencana', ja: '明日[あした]、買[か]い物[もの]に行[い]きましょう。', translation: 'Besok, ayo pergi berbelanja.' },
        { use: 'Ajakan lembut', ja: 'ちょっと休[やす]みましょう。', translation: 'Ayo istirahat sebentar.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan menempelkan ましょう pada bentuk kamus, jangan menambahkan です setelah ましょう, dan jangan memakai ましょう untuk memerintah orang lain melakukan sesuatu sendirian — ましょう selalu berarti pembicara ikut serta.'
    },
    examples: {
      heading: 'Tiga situasi ajakan.',
      sentence: { label: '1 · Kalimat tunggal — ajakan makan', ja: '一緒[いっしょ]に昼[ひる]ご飯[はん]を食[た]べましょう。', translation: 'Ayo makan siang bersama.' },
      dialogue: {
        label: '2 · Dialog — mengajak dan menyetujui',
        turns: [
          { ja: 'A：一緒[いっしょ]に映画[えいが]を見[み]ましょう。', translation: 'Ayo menonton film bersama.' },
          { ja: 'B：いいですね。見[み]ましょう。', translation: 'Bagus. Ayo menonton.' }
        ],
        note: 'Jawaban yang menyetujui mengulang ましょう — tanda bahwa lawan bicara ikut serta.'
      },
      reading: { label: '3 · Bacaan singkat — rencana akhir pekan', ja: '土曜日[どようび]、一緒[いっしょ]に買[か]い物[もの]に行[い]きましょう。日曜日[にちようび]、公園[こうえん]で休[やす]みましょう。', translation: 'Hari Sabtu, ayo pergi berbelanja bersama. Hari Minggu, ayo beristirahat di taman.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan kegiatan yang ingin dilakukan bersama.',
        'Ambil masu stem kata kerjanya (buang ます).',
        'Tempel ましょう; tambah 一緒[いっしょ]に bila ingin menegaskan kebersamaan.',
        'Periksa: apakah pembicara ikut serta? Kalau tidak, ましょう bukan pilihan yang tepat.'
      ],
      borderlineTitle: 'Kasus batas: mengajak atasan',
      borderline: 'ましょう terdengar akrab dan langsung karena pembicara memutuskan untuk kedua belah pihak. Kepada atasan atau orang yang dihormati, ajakan yang lebih sopan adalah ませんか (G049): 一緒[いっしょ]に昼[ひる]ご飯[はん]を食[た]べませんか. Isinya sama — makan siang bersama — tetapi ませんか menyerahkan keputusan kepada lawan bicara.'
    },
    comparison: {
      heading: 'Vましょう vs Vませんか — mengajak vs mengundang.', leftLabel: '～ましょう', rightLabel: '～ませんか (G049)',
      rows: [
        { aspect: 'Nada', left: 'Mengusulkan: “Ayo...”', right: 'Menawarkan: “Maukah...?”' },
        { aspect: 'Keputusan', left: 'Pembicara sudah memutuskan bersama', right: 'Lawan bicara yang memutuskan' },
        { aspect: 'Contoh', left: '一緒[いっしょ]に食[た]べましょう。', right: '一緒[いっしょ]に食[た]べませんか。' }
      ],
      note: 'Keduanya mengajak melakukan sesuatu bersama, tetapi ましょう lebih langsung dan akrab, sedangkan ませんか lebih sopan. Kepada teman dekat, keduanya bisa dipakai; kepada atasan, pilih ませんか.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '食[た]べましょうです。', right: '食[た]べましょう。', reason: 'ましょう sudah lengkap sebagai penutup. Jangan menambahkan です sesudahnya.' },
        { wrong: '食[た]みましょう。', right: '食[た]べましょう。', reason: 'Masu stem 食[た]べ harus utuh — jangan menghilangkan べ.' },
        { wrong: '先生[せんせい]、一緒[いっしょ]に食[た]べましょう。', right: '先生[せんせい]、一緒[いっしょ]に食[た]べませんか。', reason: 'Kepada guru atau atasan, ましょう terdengar terlalu langsung. Undangan sopan memakai ませんか (G049).' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vましょう = masu stem ＋ ましょう; pembicara ikut serta.',
        'ましょう mengusulkan (“Ayo...”); ませんか menawarkan (“Maukah...?”, G049).',
        'Kepada atasan, pilih ませんか — ましょう terlalu langsung.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Ajak temanmu menonton film bersama akhir pekan ini.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia mengajak dengan “ayo” di depan kata kerja, dan kata kerjanya tidak berubah. Bahasa Jepang mengubah penutup kata kerjanya menjadi ましょう, dan perubahan itu sekaligus menyatakan bahwa pembicara ikut serta. “Ayo makan” tanpa pembicara yang ikut makan tidak bisa diungkapkan dengan ましょう.',
  meaning: 'ましょう mengajak lawan bicara melakukan sesuatu bersama pembicara. 一緒[いっしょ]に食[た]べましょう berarti “Ayo makan bersama” — bukan hanya lawan bicara yang makan, pembicara pun ikut. Karena itu ましょう selalu mengandung “kita”, bukan “kamu saja”.\n\nPembentukannya memakai masu stem yang sama dengan Vます (G019): 食[た]べます menjadi 食[た]べましょう, 行[い]きます menjadi 行[い]きましょう, します menjadi しましょう. Kata 一緒[いっしょ]に (“bersama-sama”) sering ditambahkan di depan untuk menegaskan kebersamaan, tetapi maknanya sudah ada di dalam ましょう sendiri.\n\nNada ましょう akrab dan langsung, karena pembicara seolah sudah memutuskan untuk kedua belah pihak. Kepada teman dekat itu wajar; kepada guru atau atasan, ajakan yang lebih sopan adalah ませんか (G049), yang menyerahkan keputusan kepada lawan bicara. Memilih antara keduanya adalah soal hubungan dengan lawan bicara, bukan soal tata bahasa semata.',
  visual: { kind: 'formation', caption: 'Masu stem yang sama — penutupnya berubah menjadi ajakan bersama.', items: [
    { label: 'Masu stem', form: '食[た]べ', description: 'Sama seperti pada 食[た]べます.' },
    { label: 'Ajakan', form: 'ましょう', description: '“Ayo...” — pembicara ikut serta.' },
    { label: 'Hasil', form: '食[た]べましょう', description: 'Ayo makan (bersama).' }
  ] },
  decisions: { steps: [
    'Tentukan kegiatan yang ingin dilakukan bersama.',
    'Ambil masu stem kata kerjanya (buang ます).',
    'Tempel ましょう; tambah 一緒[いっしょ]に bila ingin menegaskan kebersamaan.',
    'Periksa: apakah pembicara ikut serta? Kalau tidak, ましょう bukan pilihan yang tepat.'
  ], borderline: { situation: 'Kamu ingin mengajak gurumu makan siang bersama setelah kelas.', choice: '先生[せんせい]、一緒[いっしょ]に昼[ひる]ご飯[はん]を食[た]べませんか。', reason: 'Kepada guru, ましょう terdengar terlalu langsung karena pembicara seolah memutuskan sendiri. ませんか (G049) lebih sopan karena menyerahkan keputusan kepada guru.' } },
  comparison: { title: 'Mengajak atau mengundang', leftLabel: '一緒[いっしょ]に食[た]べましょう。', rightLabel: '一緒[いっしょ]に食[た]べませんか。', rows: [
    { aspect: 'Nada', left: 'Mengusulkan: “Ayo...”', right: 'Menawarkan: “Maukah...?”' },
    { aspect: 'Keputusan', left: 'Pembicara sudah memutuskan bersama.', right: 'Lawan bicara yang memutuskan.' },
    { aspect: 'Cocok untuk', left: 'Teman dekat.', right: 'Teman dekat dan atasan.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu mengajak teman makan siang bersama.', ja: '一緒[いっしょ]に昼[ひる]ご飯[はん]を食[た]べましょう。', translation: 'Ayo makan siang bersama.', note: '一緒[いっしょ]に menegaskan kebersamaan; ましょう menyatakan pembicara ikut makan.' },
    { kind: 'dialogue', context: 'Kamu mengajak teman menonton film, dan ia menyetujui.', ja: 'A：一緒[いっしょ]に映画[えいが]を見[み]ましょう。\nB：いいですね。見[み]ましょう。', translation: 'A: Ayo menonton film bersama.\nB: Bagus. Ayo menonton.', note: 'Jawaban yang menyetujui mengulang ましょう — tanda lawan bicara ikut serta.' },
    { kind: 'reading', context: 'Kamu menulis rencana akhir pekan bersama teman.', ja: '土曜日[どようび]、一緒[いっしょ]に買[か]い物[もの]に行[い]きましょう。日曜日[にちようび]、公園[こうえん]で休[やす]みましょう。', translation: 'Hari Sabtu, ayo pergi berbelanja bersama. Hari Minggu, ayo beristirahat di taman.', note: 'Dua ajakan untuk dua hari — keduanya memakai ましょう karena dilakukan bersama.' }
  ],
  production: { prompt: 'Ajak temanmu menonton film bersama akhir pekan ini.', given: ['一緒[いっしょ]に — bersama-sama', '映画[えいが]を見[み]ます — menonton film', '週末[しゅうまつ] — akhir pekan'], rubric: ['Ajakan memakai ましょう dari masu stem 見[み].', '一緒[いっしょ]に menegaskan kebersamaan.', 'Keterangan waktu akhir pekan disebutkan.'], sample: '週末[しゅうまつ]、一緒[いっしょ]に映画[えいが]を見[み]ましょう。', translation: 'Akhir pekan ini, ayo menonton film bersama.', note: 'Satu kalimat ajakan sudah lengkap — jangan menambahkan です setelah ましょう.' },
  questions: [
    { prompt: 'Kamu ingin mengajak teman makan siang bersama. Lengkapi ajakanmu.', stem: '一緒[いっしょ]に昼[ひる]ご飯[はん]を＿＿。', options: ['食[た]べましょう', '食[た]べません', '食[た]べます', '食[た]べましょうです'], answer: 0, feedback: ['Tepat. 食[た]べましょう mengajak makan bersama.', '食[た]べません menyatakan tidak makan — bukan ajakan.', '食[た]べます hanya menyatakan kegiatan, bukan mengajak.', 'ましょう sudah lengkap; です tidak boleh ditambahkan.'] },
    { prompt: 'Apa yang dinyatakan kalimat berikut?', stem: '一緒[いっしょ]に映画[えいが]を見[み]ましょう。', options: ['Ajakan menonton film bersama.', 'Pernyataan bahwa pembicara sudah menonton film.', 'Perintah agar orang lain menonton film sendirian.', 'Pertanyaan apakah lawan bicara suka film.'], answer: 0, feedback: ['Tepat. ましょう mengajak lawan bicara melakukan sesuatu bersama pembicara.', 'Tidak ada penanda sudah terjadi pada kalimat ini.', 'ましょう selalu berarti pembicara ikut serta — bukan perintah untuk orang lain sendirian.', 'Tidak ada kata tanya tentang kesukaan pada kalimat ini.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '一緒[いっしょ]に映画[えいが]を見[み]ましょうです。', options: ['一緒[いっしょ]に映画[えいが]を見[み]ましょう。', '一緒[いっしょ]に映画[えいが]を見[み]ます。', '一緒[いっしょ]に映画[えいが]を見[み]ません。', '一緒[いっしょ]に映画[えいが]を見[み]ませんか。'], answer: 0, feedback: ['Tepat. Buang です di belakang ましょう — penutupnya sudah lengkap.', 'Kalimat ini gramatikal, tetapi hanya menyatakan kegiatan, bukan ajakan.', 'Kalimat ini menyatakan tidak menonton — berlawanan dengan maksud mengajak.', 'Kalimat ini gramatikal sebagai undangan sopan (G049), tetapi soal ini meminta perbaikan bentuk ましょう, bukan mengganti polanya.'] },
    { prompt: 'Lihat gambar: Rina mengajak temannya beristirahat di taman. Pilih kalimat yang sesuai.', stem: '', options: ['公園[こうえん]で休[やす]みます。', '公園[こうえん]で休[やす]みません。', '公園[こうえん]で休[やす]みましょう。', '公園[こうえん]で休[やす]みましょうです。'], answer: 2, feedback: ['Kalimat ini hanya menyatakan kegiatan, bukan ajakan.', 'Kalimat ini menyatakan tidak beristirahat — berlawanan dengan gambar.', 'Tepat. 休[やす]みましょう mengajak beristirahat bersama di taman.', 'ましょう sudah lengkap; です tidak boleh ditambahkan.'] }
  ],
  formation: { steps: [{ from: '食[た]べます', to: '食[た]べ → 食[た]べましょう。', note: 'Buang ます, pertahankan masu stem, lalu tempel ましょう.' }], rows: [
    { base: '行[い]きます', formed: '行[い]きましょう。', note: 'V1 — masu stem 行[い]き.' },
    { base: '食[た]べます', formed: '食[た]べましょう。', note: 'V2 — masu stem 食[た]べ.' },
    { base: 'します', formed: 'しましょう。', note: 'V3 — masu stem し.' },
    { base: '来[き]ます', formed: '来[き]ましょう。', note: 'V3 — masu stem 来[き]（き）.' }
  ], note: 'ましょう selalu berarti pembicara ikut serta. Untuk mengajak atasan, pakai ませんか (G049).' },
  mistakes: [
    { wrong: '食[た]べましょうです。', right: '食[た]べましょう。', reason: 'ましょう sudah lengkap sebagai penutup; jangan menambahkan です.' },
    { wrong: '食[た]みましょう。', right: '食[た]べましょう。', reason: 'Masu stem 食[た]べ harus utuh — jangan menghilangkan べ.' },
    { wrong: '先生[せんせい]、一緒[いっしょ]に食[た]べましょう。', right: '先生[せんせい]、一緒[いっしょ]に食[た]べませんか。', reason: 'Kepada guru atau atasan, ましょう terlalu langsung. Undangan sopan memakai ませんか (G049).' }
  ]
};
