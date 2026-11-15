export default {
  id: 'G049',
  title: 'Mengundang dengan sopan dengan Vませんか',
  heading: '“Maukah...?” — undangan sopan yang menyerahkan keputusan.',
  definition: 'Bahasa Indonesia mengundang dengan “maukah” atau “mau tidak”: “Maukah makan bersama?” Bahasa Jepang memakai ませんか — masu stem ＋ ませんか — yang secara harfiah bertanya “tidak maukah...?”, tetapi berfungsi sebagai undangan sopan. Lawan bicara bebas menerima atau menolak.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '食[た]べ', label: 'MASU STEM', note: '食[た]べます → 食[た]べ（buang ます）' },
      { form: 'ません', label: 'NEGATIF SOPAN', note: 'Bentuk yang sama dengan Vません (G020).' },
      { form: 'か', label: 'TANYA — UNDANGAN', note: 'か mengubah pernyataan negatif menjadi undangan.' }
    ],
    caption: '一緒[いっしょ]に食[た]べませんか。— “Maukah makan bersama?” Bentuknya pertanyaan, fungsinya undangan.',
    example: { ja: '明日[あした]、一緒[いっしょ]に映画[えいが]を見[み]ませんか。', translation: 'Besok, maukah menonton film bersama? Undangan untuk besok.' }
  },
  verbPages: {
    formation: {
      heading: 'Ambil masu stem, tempel ませんか.', pattern: 'masu stem ＋ ませんか',
      groups: [
        { group: 'V1 (godan)', verb: '行[い]きます', stem: '行[い]き', result: '行[い]きませんか' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べ', result: '食[た]べませんか' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'し / 来[き]（き）', result: 'しませんか / 来[き]ませんか' }
      ],
      variants: [
        { use: 'Undangan biasa', ja: '一緒[いっしょ]にコーヒーを飲[の]みませんか。', translation: 'Maukah minum kopi bersama?' },
        { use: 'Menerima', ja: 'いいですね。飲[の]みましょう。', translation: 'Bagus. Ayo minum.' },
        { use: 'Menolak dengan sopan', ja: 'すみません、明日[あした]は行[い]きません。', translation: 'Maaf, besok saya tidak pergi.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan menempelkan ませんか pada bentuk kamus, jangan menambahkan です setelah ませんか, dan jangan menjawab undangan dengan ません saja tanpa alasan — penolakan sopan memakai すみません di depannya.'
    },
    examples: {
      heading: 'Tiga situasi undangan.',
      sentence: { label: '1 · Kalimat tunggal — undangan minum kopi', ja: '一緒[いっしょ]にコーヒーを飲[の]みませんか。', translation: 'Maukah minum kopi bersama?' },
      dialogue: {
        label: '2 · Dialog — mengundang dan menerima',
        turns: [
          { ja: 'A：明日[あした]、一緒[いっしょ]に映画[えいが]を見[み]ませんか。', translation: 'Besok, maukah menonton film bersama?' },
          { ja: 'B：いいですね。見[み]ましょう。', translation: 'Bagus. Ayo menonton.' }
        ],
        note: 'Undangan memakai ませんか, tetapi jawaban yang menerima memakai ましょう — setelah disetujui, kegiatannya menjadi rencana bersama.'
      },
      reading: { label: '3 · Bacaan singkat — akhir pekan', ja: '土曜日[どようび]、一緒[いっしょ]に買[か]い物[もの]に行[い]きませんか。日曜日[にちようび]、一緒[いっしょ]に公園[こうえん]で休[やす]みませんか。', translation: 'Hari Sabtu, maukah pergi berbelanja bersama? Hari Minggu, maukah beristirahat bersama di taman?' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan kegiatan yang ingin dilakukan bersama.',
        'Ambil masu stem kata kerjanya (buang ます).',
        'Tempel ませんか; tambah 一緒[いっしょ]に bila ingin menegaskan kebersamaan.',
        'Siapkan jawaban: menerima dengan ましょう, menolak dengan すみません ＋ ません.'
      ],
      borderlineTitle: 'Kasus batas: undangan atau pertanyaan biasa?',
      borderline: 'Bentuk yang sama bisa menjadi pertanyaan biasa atau undangan — kontekslah yang menentukan. 毎日[まいにち]コーヒーを飲[の]みませんか dengan keterangan kebiasaan 毎日[まいにち] lebih terbaca sebagai pertanyaan (“Apakah setiap hari kamu tidak minum kopi?”). Tanpa keterangan kebiasaan, コーヒーを飲[の]みませんか hampir selalu undangan (“Maukah minum kopi?”). Kalau ragu, tambah 一緒[いっしょ]に: undangan menjadi jelas.'
    },
    comparison: {
      heading: 'Vませんか vs Vましょう — mengundang vs mengajak.', leftLabel: '～ませんか', rightLabel: '～ましょう (G048)',
      rows: [
        { aspect: 'Nada', left: 'Menawarkan: “Maukah...?”', right: 'Mengusulkan: “Ayo...”' },
        { aspect: 'Keputusan', left: 'Lawan bicara yang memutuskan', right: 'Pembicara sudah memutuskan bersama' },
        { aspect: 'Contoh', left: '一緒[いっしょ]に食[た]べませんか。', right: '一緒[いっしょ]に食[た]べましょう。' }
      ],
      note: 'Keduanya mengajak melakukan sesuatu bersama, tetapi ませんか lebih sopan karena menyerahkan keputusan. Kepada atasan atau orang yang dihormati, selalu pilih ませんか.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '食[た]べませんかです。', right: '食[た]べませんか。', reason: 'ませんか sudah lengkap sebagai penutup. Jangan menambahkan です sesudahnya.' },
        { wrong: '食[た]みませんか。', right: '食[た]べませんか。', reason: 'Masu stem 食[た]べ harus utuh — jangan menghilangkan べ.' },
        { wrong: '先生[せんせい]、一緒[いっしょ]に食[た]べましょう。', right: '先生[せんせい]、一緒[いっしょ]に食[た]べませんか。', reason: 'Kepada guru atau atasan, ajakan memakai ませんか. ましょう terlalu langsung (G048).' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vませんか = masu stem ＋ ませんか; bentuknya pertanyaan, fungsinya undangan.',
        'ませんか menyerahkan keputusan kepada lawan bicara — lebih sopan daripada ましょう (G048).',
        'Menerima dengan ましょう; menolak dengan すみません ＋ ません.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Undang gurumu minum kopi bersama besok.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia mengundang dengan kata “mau” di depan: “Mau makan bersama?” Bahasa Jepang memakai bentuk negatif ＋ か: “tidak maukah...?” Bentuk negatif di sini bukan penolakan — ia justru melembutkan undangan, seolah pembicara memberi ruang kepada lawan bicara untuk menolak.',
  meaning: 'ませんか adalah undangan sopan yang berbentuk pertanyaan negatif. 一緒[いっしょ]にコーヒーを飲[の]みませんか secara harfiah bertanya “Tidak maukah minum kopi bersama?”, tetapi maksudnya adalah undangan: “Maukah minum kopi bersama?” Lawan bicara bebas menerima atau menolak, dan kebebasan itulah yang membuatnya sopan.\n\nPembentukannya memakai masu stem yang sama dengan Vます (G019) dan Vません (G020): 食[た]べます menjadi 食[た]べませんか, 行[い]きます menjadi 行[い]きませんか, します menjadi しませんか. Karena bentuk dasarnya adalah negatif, ませんか juga bisa menjadi pertanyaan biasa tentang kebiasaan negatif — konteks dan keterangan waktu yang membedakannya dari undangan.\n\nJawaban atas undangan mengikuti pola yang tetap. Menerima: いいですね, lalu ましょう — setelah disetujui, kegiatan menjadi rencana bersama. Menolak: すみません, lalu alasan atau pernyataan negatif dengan ません. Menjawab undangan hanya dengan いいえ tanpa すみません terdengar kasar dalam percakapan sopan.',
  visual: { kind: 'formation', caption: 'Masu stem yang sama — penutupnya berubah menjadi undangan sopan.', items: [
    { label: 'Masu stem', form: '食[た]べ', description: 'Sama seperti pada 食[た]べます.' },
    { label: 'Undangan', form: 'ませんか', description: '“Maukah...?” — keputusan di tangan lawan bicara.' },
    { label: 'Hasil', form: '食[た]べませんか', description: 'Maukah makan (bersama)?' }
  ] },
  decisions: { steps: [
    'Tentukan kegiatan yang ingin dilakukan bersama.',
    'Ambil masu stem kata kerjanya (buang ます).',
    'Tempel ませんか; tambah 一緒[いっしょ]に bila ingin menegaskan kebersamaan.',
    'Siapkan jawaban: menerima dengan ましょう, menolak dengan すみません ＋ ません.'
  ], borderline: { situation: 'Kamu ingin bertanya apakah temanmu minum kopi setiap hari, bukan mengundangnya minum kopi sekarang.', choice: '毎日[まいにち]、コーヒーを飲[の]みますか。', reason: 'Dengan keterangan kebiasaan 毎日[まいにち], ませんか mudah terbaca sebagai undangan. Untuk bertanya kebiasaan, pakai pertanyaan positif ますか. Undangan memakai ませんか tanpa keterangan kebiasaan — atau tambah 一緒[いっしょ]に supaya jelas.' } },
  comparison: { title: 'Mengundang atau mengajak', leftLabel: '一緒[いっしょ]に食[た]べませんか。', rightLabel: '一緒[いっしょ]に食[た]べましょう。', rows: [
    { aspect: 'Nada', left: 'Menawarkan: “Maukah...?”', right: 'Mengusulkan: “Ayo...”' },
    { aspect: 'Keputusan', left: 'Lawan bicara yang memutuskan.', right: 'Pembicara sudah memutuskan bersama.' },
    { aspect: 'Cocok untuk', left: 'Teman dekat dan atasan.', right: 'Teman dekat.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu mengundang teman minum kopi bersama.', ja: '一緒[いっしょ]にコーヒーを飲[の]みませんか。', translation: 'Maukah minum kopi bersama?', note: 'Bentuknya pertanyaan negatif, fungsinya undangan sopan.' },
    { kind: 'dialogue', context: 'Kamu mengundang teman menonton film besok, dan ia menerima.', ja: 'A：明日[あした]、一緒[いっしょ]に映画[えいが]を見[み]ませんか。\nB：いいですね。見[み]ましょう。', translation: 'A: Besok, maukah menonton film bersama?\nB: Bagus. Ayo menonton.', note: 'Undangan memakai ませんか; jawaban yang menerima memakai ましょう.' },
    { kind: 'reading', context: 'Kamu menulis dua undangan untuk akhir pekan.', ja: '土曜日[どようび]、一緒[いっしょ]に買[か]い物[もの]に行[い]きませんか。日曜日[にちようび]、一緒[いっしょ]に公園[こうえん]で休[やす]みませんか。', translation: 'Hari Sabtu, maukah pergi berbelanja bersama? Hari Minggu, maukah beristirahat bersama di taman?', note: 'Dua undangan untuk dua hari — keduanya memakai ませんか karena mengundang, bukan memerintah.' }
  ],
  production: { prompt: 'Undang gurumu minum kopi bersama besok.', given: ['先生[せんせい] — guru', '一緒[いっしょ]に — bersama-sama', 'コーヒーを飲[の]みます — minum kopi', '明日[あした] — besok'], rubric: ['Undangan memakai ませんか dari masu stem 飲[の]み.', 'Sapaan guru disebutkan dengan sopan.', 'Keterangan waktu besok disebutkan.'], sample: '先生[せんせい]、明日[あした]、一緒[いっしょ]にコーヒーを飲[の]みませんか。', translation: 'Bapak/Ibu Guru, besok, maukah minum kopi bersama?', note: 'Kepada guru, undangan selalu memakai ませんか — bukan ましょう.' },
  questions: [
    { prompt: 'Kamu ingin mengundang teman minum kopi bersama. Lengkapi undanganmu.', stem: '一緒[いっしょ]にコーヒーを＿＿。', options: ['飲[の]みませんか', '飲[の]みましょうです', '飲[の]みません', '飲[の]みます'], answer: 0, feedback: ['Tepat. 飲[の]みませんか adalah undangan sopan untuk minum bersama.', 'ましょう sudah lengkap; です tidak boleh ditambahkan — dan bentuk ini adalah ajakan, bukan undangan.', '飲[の]みません hanya menyatakan tidak minum — bukan undangan.', '飲[の]みます hanya menyatakan kegiatan, bukan undangan.'] },
    { prompt: 'Apa yang dinyatakan kalimat berikut?', stem: '明日[あした]、一緒[いっしょ]に映画[えいが]を見[み]ませんか。', options: ['Undangan menonton film bersama besok.', 'Pernyataan bahwa pembicara tidak menonton film besok.', 'Pertanyaan tentang kebiasaan menonton film.', 'Perintah agar lawan bicara menonton film sendirian.'], answer: 0, feedback: ['Tepat. ませんか dengan 一緒[いっしょ]に adalah undangan sopan.', 'Kalimat ini diakhiri か — ini pertanyaan/undangan, bukan pernyataan negatif.', 'Tidak ada keterangan kebiasaan seperti 毎日[まいにち]; ini undangan untuk besok.', 'ませんか menyerahkan keputusan kepada lawan bicara — bukan perintah.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '一緒[いっしょ]にコーヒーを飲[の]みませんかです。', options: ['一緒[いっしょ]にコーヒーを飲[の]みませんか。', '一緒[いっしょ]にコーヒーを飲[の]みます。', '一緒[いっしょ]にコーヒーを飲[の]みません。', '一緒[いっしょ]にコーヒーを飲[の]みましょうです。'], answer: 0, feedback: ['Tepat. Buang です di belakang ませんか — penutupnya sudah lengkap.', 'Kalimat ini gramatikal, tetapi hanya menyatakan kegiatan, bukan undangan.', 'Kalimat ini menyatakan tidak minum — berlawanan dengan maksud mengundang.', 'Kalimat ini punya dua kesalahan: pola yang berubah dan です yang menumpuk.'] },
    { prompt: 'Lihat gambar: Budi mengundang gurunya makan siang bersama besok. Pilih kalimat yang sesuai.', stem: '', options: ['先生[せんせい]、一緒[いっしょ]に昼[ひる]ご飯[はん]を食[た]べましょう。', '先生[せんせい]、一緒[いっしょ]に昼[ひる]ご飯[はん]を食[た]べませんか。', '先生[せんせい]、一緒[いっしょ]に昼[ひる]ご飯[はん]を食[た]べません。', '先生[せんせい]、一緒[いっしょ]に昼[ひる]ご飯[はん]を食[た]べます。'], answer: 1, feedback: ['ましょう terlalu langsung untuk guru; undangan sopan memakai ませんか.', 'Tepat. Kepada guru, undangan memakai ませんか.', 'Kalimat ini menyatakan tidak makan — berlawanan dengan maksud mengundang.', 'Kalimat ini hanya menyatakan kegiatan, bukan undangan.'] }
  ],
  formation: { steps: [{ from: '食[た]べます', to: '食[た]べ → 食[た]べませんか。', note: 'Buang ます, pertahankan masu stem, lalu tempel ませんか.' }], rows: [
    { base: '行[い]きます', formed: '行[い]きませんか。', note: 'V1 — masu stem 行[い]き.' },
    { base: '食[た]べます', formed: '食[た]べませんか。', note: 'V2 — masu stem 食[た]べ.' },
    { base: 'します', formed: 'しませんか。', note: 'V3 — masu stem し.' },
    { base: '来[き]ます', formed: '来[き]ませんか。', note: 'V3 — masu stem 来[き]（き）.' }
  ], note: 'ませんか adalah undangan sopan. Untuk mengajak teman dekat, ましょう (G048) juga bisa dipakai.' },
  mistakes: [
    { wrong: '食[た]べませんかです。', right: '食[た]べませんか。', reason: 'ませんか sudah lengkap sebagai penutup; jangan menambahkan です.' },
    { wrong: '食[た]みませんか。', right: '食[た]べませんか。', reason: 'Masu stem 食[た]べ harus utuh — jangan menghilangkan べ.' },
    { wrong: '先生[せんせい]、一緒[いっしょ]に食[た]べましょう。', right: '先生[せんせい]、一緒[いっしょ]に食[た]べませんか。', reason: 'Kepada guru atau atasan, ajakan memakai ませんか. ましょう terlalu langsung (G048).' }
  ]
};
