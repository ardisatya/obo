export default {
  id: 'G061',
  title: 'Menyatakan kegiatan lampau dengan Vました',
  heading: '“Saya (telah melakukan)...” — kata kerja sopan bentuk lampau.',
  definition: 'Bahasa Indonesia menandai lampau dengan kata “sudah” atau keterangan waktu: “Kemarin saya membaca.” Bahasa Jepang mengubah penutup kata kerjanya: masu stem yang sama, ditutup dengan ました. Satu stem, dua waktu — nonpast ます dan lampau ました.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '読[よ]み', label: 'MASU STEM', note: '読[よ]みます → 読[よ]み（buang ます）' },
      { form: 'ました', label: 'SOPAN LAMPAU', note: 'Penutup sopan yang menyatakan kegiatan sudah terjadi.' },
      { form: '昨日[きのう]', label: 'KETERANGAN LAMPAU', note: '昨日[きのう] / 先週[せんしゅう] / 去年[きょねん] menandai masa lalu.' }
    ],
    caption: '昨日[きのう]、本[ほん]を読[よ]みました。— “Kemarin, saya membaca buku.” Masu stem yang sama, penutup yang lampau.',
    example: { ja: '先週[せんしゅう]、友達[ともだち]に会[あ]いました。', translation: 'Minggu lalu, saya bertemu teman. Kegiatan lampau dengan ました.' }
  },
  verbPages: {
    formation: {
      heading: 'Ambil masu stem, tempel ました.', pattern: 'masu stem ＋ ました',
      groups: [
        { group: 'V1 (godan)', verb: '書[か]きます', stem: '書[か]き', result: '書[か]きました' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べ', result: '食[た]べました' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'し / 来[き]（き）', result: 'しました / 来[き]ました' }
      ],
      variants: [
        { use: 'Dengan waktu lampau', ja: '昨日[きのう]、映画[えいが]を見[み]ました。', translation: 'Kemarin, saya menonton film.' },
        { use: 'Tanya', ja: '昨日[きのう]、何[なに]をしましたか。', translation: 'Kemarin, kamu melakukan apa?' },
        { use: 'Negatif lampau', ja: '昨日[きのう]、テレビを見[み]ませんでした。', translation: 'Kemarin, saya tidak menonton TV. (G062)' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan menempelkan ました pada bentuk kamus, jangan menumpuk ます dan ました (ますました), dan jangan memakai ました dengan keterangan waktu masa depan seperti 明日[あした] — waktunya harus lampau.'
    },
    examples: {
      heading: 'Tiga situasi kegiatan lampau.',
      sentence: { label: '1 · Kalimat tunggal — kemarin', ja: '昨日[きのう]、本[ほん]を読[よ]みました。', translation: 'Kemarin, saya membaca buku.' },
      dialogue: {
        label: '2 · Dialog — bertanya kegiatan kemarin',
        turns: [
          { ja: 'A：昨日[きのう]、何[なに]をしましたか。', translation: 'Kemarin, kamu melakukan apa?' },
          { ja: 'B：映画[えいが]を見[み]ました。', translation: 'Saya menonton film.' }
        ],
        note: 'Pertanyaan tentang kemarin memakai ましたか, dan jawabannya memakai ました yang sama.'
      },
      reading: { label: '3 · Bacaan singkat — akhir pekan lalu', ja: '先週[せんしゅう]の土曜日[どようび]、友達[ともだち]に会[あ]いました。一緒[いっしょ]に映画[えいが]を見[み]ました。日曜日[にちようび]、家[いえ]で本[ほん]を読[よ]みました。', translation: 'Sabtu minggu lalu, saya bertemu teman. Menonton film bersama. Minggu, saya membaca buku di rumah.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan kegiatannya — kata kerja apa yang sudah dilakukan?',
        'Ambil masu stem kata kerjanya (buang ます).',
        'Tempel ました sebagai penutup.',
        'Periksa waktunya: keterangan waktu harus lampau (昨日[きのう] / 先週[せんしゅう]), bukan masa depan.'
      ],
      borderlineTitle: 'Kasus batas: kemarin vs besok',
      borderline: '昨日[きのう]、映画[えいが]を見[み]ました berarti film itu sudah ditonton kemarin. Ganti waktunya menjadi 明日[あした] dan penutupnya harus ikut berganti: 明日[あした]、映画[えいが]を見[み]ます. Waktu dan penutup harus sejalan — ました tidak pernah berpasangan dengan 明日[あした], dan ます tidak pernah berpasangan dengan 昨日[きのう].'
    },
    comparison: {
      heading: 'Vました vs Vます — sudah terjadi vs kebiasaan / rencana.', leftLabel: '～ました', rightLabel: '～ます (G019)',
      rows: [
        { aspect: 'Waktu', left: 'Lampau — sudah terjadi', right: 'Nonpast — kebiasaan atau rencana' },
        { aspect: 'Masu stem', left: 'Sama: 読[よ]み', right: 'Sama: 読[よ]み' },
        { aspect: 'Contoh', left: '昨日[きのう]、本[ほん]を読[よ]みました。', right: '毎日[まいにち]、本[ほん]を読[よ]みます。' }
      ],
      note: 'Keduanya berbagi masu stem yang sama — hanya penutup dan keterangan waktunya yang berbeda. Negatif lampaunya adalah ませんでした (G062).',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: 'ご飯[はん]を食[た]みました。', right: 'ご飯[はん]を食[た]べました。', reason: 'Masu stem 食[た]べ harus utuh — jangan menghilangkan べ.' },
        { wrong: '昨日[きのう]、本[ほん]を読[よ]みます。', right: '昨日[きのう]、本[ほん]を読[よ]みました。', reason: 'Keterangan waktu 昨日[きのう] menuntut penutup lampau ました, bukan ます.' },
        { wrong: '本[ほん]を読[よ]みますました。', right: '本[ほん]を読[よ]みました。', reason: 'ます dan ました tidak boleh ditumpuk. Pilih satu penutup saja.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vました = masu stem ＋ ました; stem-nya sama dengan Vます.',
        'Waktu dan penutup harus sejalan: 昨日[きのう] ＋ ました, 明日[あした] ＋ ます.',
        'Negatif lampaunya ませんでした (G062).'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan dua kegiatan yang kamu lakukan kemarin.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia menandai lampau dengan kata “sudah” atau keterangan waktu, sementara kata kerjanya tetap sama: “Saya membaca kemarin.” Bahasa Jepang mengubah penutup kata kerjanya menjadi ました, dan keterangan waktu lampau memperkuatnya. Keduanya harus sejalan — penutup lampau dengan waktu lampau.',
  meaning: 'Vました menyatakan kegiatan yang sudah terjadi di masa lalu. 昨日[きのう]、本[ほん]を読[よ]みました berarti membaca itu sudah selesai kemarin; 先週[せんしゅう]、友達[ともだち]に会[あ]いました berarti pertemuan itu terjadi minggu lalu. Keterangan waktu lampau — 昨日[きのう], 先週[せんしゅう], 先月[せんげつ], 去年[きょねん], 今朝[けさ] — adalah penanda yang paling jelas.\n\nPembentukannya memakai masu stem yang sama dengan Vます (G019). 食[た]べます menjadi 食[た]べました, 行[い]きます menjadi 行[い]きました, します menjadi しました. Keindahan bentuk sopan adalah keseragamannya: tidak seperti bentuk lampau lainnya, ました berlaku sama untuk ketiga kelompok kata kerja — tidak ada perubahan bunyi yang perlu dihafal.\n\nYang paling sering salah bukan pembentukannya, melainkan kecocokan waktu. ました tidak pernah berpasangan dengan 明日[あした] atau keterangan masa depan lainnya, dan ます tidak pernah berpasangan dengan 昨日[きのう]. Sebelum menutup kalimat, periksa keterangan waktunya: lampau atau bukan?',
  visual: { kind: 'formation', caption: 'Stem-nya sama dengan Vます — hanya penutupnya yang bergeser ke masa lalu.', items: [
    { label: 'Masu stem', form: '読[よ]み', description: 'Sama seperti pada 読[よ]みます.' },
    { label: 'Penutup lampau', form: 'ました', description: '“Sudah” — kegiatan telah terjadi.' },
    { label: 'Hasil', form: '読[よ]みました', description: 'Sudah membaca — kemarin.' }
  ] },
  decisions: { steps: [
    'Tentukan kegiatannya — kata kerja apa yang sudah dilakukan?',
    'Ambil masu stem kata kerjanya (buang ます).',
    'Tempel ました sebagai penutup.',
    'Periksa waktunya: keterangan waktu harus lampau, bukan masa depan.'
  ], borderline: { situation: 'Kamu ingin bercerita bahwa kemarin kamu menonton film, dan besok kamu akan membaca buku.', choice: '昨日[きのう]、映画[えいが]を見[み]ました。明日[あした]、本[ほん]を読[よ]みます。', reason: 'Dua waktu, dua penutup: kemarin memakai ました, besok memakai ます. Menukar penutupnya — 昨日[きのう] dengan ます, atau 明日[あした] dengan ました — membuat waktu dan penutup bertentangan.' } },
  comparison: { title: 'Sudah terjadi atau kebiasaan / rencana', leftLabel: '昨日[きのう]、本[ほん]を読[よ]みました。', rightLabel: '毎日[まいにち]、本[ほん]を読[よ]みます。', rows: [
    { aspect: 'Waktu', left: 'Kemarin — sudah terjadi.', right: 'Setiap hari — kebiasaan.' },
    { aspect: 'Masu stem', left: '読[よ]み — sama.', right: '読[よ]み — sama.' },
    { aspect: 'Penutup', left: 'ました.', right: 'ます.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan kegiatanmu kemarin kepada teman.', ja: '昨日[きのう]、本[ほん]を読[よ]みました。', translation: 'Kemarin, saya membaca buku.', note: '昨日[きのう] menandai masa lalu; ました menutup kalimat sebagai kegiatan lampau.' },
    { kind: 'dialogue', context: 'Teman menanyakan kegiatanmu kemarin.', ja: 'A：昨日[きのう]、何[なに]をしましたか。\nB：映画[えいが]を見[み]ました。', translation: 'A: Kemarin, kamu melakukan apa?\nB: Saya menonton film.', note: 'Pertanyaan dan jawaban sama-sama memakai ました.' },
    { kind: 'reading', context: 'Kamu menulis tiga kalimat tentang akhir pekan lalu.', ja: '先週[せんしゅう]の土曜日[どようび]、友達[ともだち]に会[あ]いました。一緒[いっしょ]に映画[えいが]を見[み]ました。日曜日[にちようび]、家[いえ]で本[ほん]を読[よ]みました。', translation: 'Sabtu minggu lalu, saya bertemu teman. Menonton film bersama. Minggu, saya membaca buku di rumah.', note: 'Tiga kegiatan lampau, tiga masu stem: 会[あ]い、見[み]、読[よ]み.' }
  ],
  production: { prompt: 'Katakan dua kegiatan yang kamu lakukan kemarin.', given: ['昨日[きのう] — kemarin', '映画[えいが]を見[み]ます — menonton film', '本[ほん]を読[よ]みます — membaca buku'], rubric: ['Kedua kalimat memakai bentuk ました yang benar.', 'Masu stem utuh: 見[み] dan 読[よ]み.', '昨日[きのう] berada di awal sebagai keterangan waktu lampau.'], sample: '昨日[きのう]、映画[えいが]を見[み]ました。本[ほん]を読[よ]みました。', translation: 'Kemarin, saya menonton film. Saya membaca buku.', note: 'Dua kegiatan lampau, dua kalimat ました — jangan memakai ます untuk kegiatan kemarin.' },
  questions: [
    { prompt: 'Kamu menonton film kemarin. Lengkapi kalimatmu.', stem: '昨日[きのう]、映画[えいが]を＿＿。', options: ['見[み]ました', '見[み]ます', '見[み]ませんでした', '見[み]ますました'], answer: 0, feedback: ['Tepat. 昨日[きのう] ＋ ました menyatakan kegiatan yang sudah terjadi kemarin.', '見[み]ます menyatakan kebiasaan atau rencana — bertentangan dengan 昨日[きのう].', 'Kalimat ini menyatakan tidak menonton — berlawanan dengan konteks.', 'ます dan ました tidak boleh ditumpuk dalam satu kalimat.'] },
    { prompt: 'Apa yang dinyatakan kalimat berikut?', stem: '先週[せんしゅう]、友達[ともだち]に会[あ]いました。', options: ['Pembicara bertemu teman minggu lalu.', 'Pembicara akan bertemu teman minggu depan.', 'Pembicara bertemu teman setiap minggu.', 'Pembicara tidak bertemu teman minggu lalu.'], answer: 0, feedback: ['Tepat. 先週[せんしゅう] ＋ ました menyatakan pertemuan yang sudah terjadi minggu lalu.', 'Minggu depan memakai ます, bukan ました.', 'Kebiasaan memakai ます dengan 毎週[まいしゅう], bukan ました dengan 先週[せんしゅう].', 'Penyangkalan lampau memakai ませんでした (G062), bukan ました.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '昨日[きのう]、ご飯[はん]を食[た]みました。', options: ['昨日[きのう]、ご飯[はん]を食[た]べました。', '昨日[きのう]、ご飯[はん]を食[た]べます。', '昨日[きのう]、ご飯[はん]を食[た]べませんでした。', '昨日[きのう]、ご飯[はん]を食[た]べますました。'], answer: 0, feedback: ['Tepat. Masu stem 食[た]べ harus utuh sebelum ました.', 'Kalimat ini gramatikal, tetapi ます bertentangan dengan 昨日[きのう] — kegiatan kemarin memakai ました.', 'Kalimat ini menyatakan tidak makan — maknanya berlawanan dengan maksud penulis.', 'ます dan ました tidak boleh ditumpuk dalam satu kalimat.'] },
    { prompt: 'Lihat gambar: Sari membaca buku kemarin sore. Pilih kalimat yang sesuai.', stem: '', options: ['サリさんは昨日[きのう]、本[ほん]を読[よ]みます。', 'サリさんは昨日[きのう]、本[ほん]を読[よ]みました。', 'サリさんは明日[あした]、本[ほん]を読[よ]みました。', 'サリさんは昨日[きのう]、本[ほん]を読[よ]みませんでした。'], answer: 1, feedback: ['ます bertentangan dengan 昨日[きのう]; kegiatan kemarin memakai ました.', 'Tepat. 昨日[きのう] ＋ ました menyatakan Sari sudah membaca kemarin.', 'ました bertentangan dengan 明日[あした]; rencana besok memakai ます.', 'Kalimat ini menyatakan Sari tidak membaca — berlawanan dengan gambar.'] }
  ],
  formation: { steps: [{ from: '読[よ]みます', to: '読[よ]み → 読[よ]みました。', note: 'Buang ます, pertahankan masu stem, lalu tempel ました.' }], rows: [
    { base: '書[か]きます', formed: '書[か]きました。', note: 'V1 — masu stem 書[か]き.' },
    { base: '食[た]べます', formed: '食[た]べました。', note: 'V2 — masu stem 食[た]べ.' },
    { base: 'します', formed: 'しました。', note: 'V3 — masu stem し.' },
    { base: '来[き]ます', formed: '来[き]ました。', note: 'V3 — masu stem 来[き]（き）.' }
  ], note: 'ました berlaku sama untuk V1, V2, dan V3. Periksa kecocokan waktu: ました hanya dengan waktu lampau.' },
  mistakes: [
    { wrong: 'ご飯[はん]を食[た]みました。', right: 'ご飯[はん]を食[た]べました。', reason: 'Masu stem 食[た]べ harus utuh — jangan menghilangkan べ.' },
    { wrong: '昨日[きのう]、本[ほん]を読[よ]みます。', right: '昨日[きのう]、本[ほん]を読[よ]みました。', reason: 'Keterangan waktu 昨日[きのう] menuntut penutup lampau ました.' },
    { wrong: '本[ほん]を読[よ]みますました。', right: '本[ほん]を読[よ]みました。', reason: 'ます dan ました tidak boleh ditumpuk; pilih satu penutup saja.' }
  ]
};
