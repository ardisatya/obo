export default {
  id: 'G062',
  title: 'Menyatakan tidak melakukan di masa lalu dengan Vませんでした',
  heading: '“Saya tidak (melakukan)...” — kata kerja sopan bentuk negatif lampau.',
  definition: 'Bahasa Indonesia menyangkal kegiatan lampau dengan “tidak” dan keterangan waktu: “Kemarin saya tidak membaca.” Bahasa Jepang mengubah penutup kata kerjanya: masu stem yang sama, ditutup dengan ませんでした — gabungan dari ません (G020) dan でした. Satu stem, empat penutup: ます, ません, ました, ませんでした.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '読[よ]み', label: 'MASU STEM', note: '読[よ]みます → 読[よ]み（buang ます）' },
      { form: 'ません', label: 'NEGATIF SOPAN', note: 'Penutup negatif yang sama dengan G020.' },
      { form: 'でした', label: 'LAMPAU', note: 'でした menggeser penyangkalan ke masa lalu.' }
    ],
    caption: '昨日[きのう]、本[ほん]を読[よ]みませんでした。— “Kemarin, saya tidak membaca buku.” Masu stem yang sama, penutup negatif yang lampau.',
    example: { ja: '先週[せんしゅう]、友達[ともだち]に会[あ]いませんでした。', translation: 'Minggu lalu, saya tidak bertemu teman. Penyangkalan lampau dengan ませんでした.' }
  },
  verbPages: {
    formation: {
      heading: 'Ambil masu stem, tempel ませんでした.', pattern: 'masu stem ＋ ませんでした',
      groups: [
        { group: 'V1 (godan)', verb: '書[か]きます', stem: '書[か]き', result: '書[か]きませんでした' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べ', result: '食[た]べませんでした' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'し / 来[き]（き）', result: 'しませんでした / 来[き]ませんでした' }
      ],
      variants: [
        { use: 'Dengan waktu lampau', ja: '昨日[きのう]、テレビを見[み]ませんでした。', translation: 'Kemarin, saya tidak menonton TV.' },
        { use: 'Tanya', ja: '昨日[きのう]、何[なに]もしませんでしたか。', translation: 'Kemarin, kamu tidak melakukan apa-apa?' },
        { use: 'Pasangan positif', ja: '昨日[きのう]、映画[えいが]を見[み]ました。', translation: 'Kemarin, saya menonton film. (G061)' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan menempelkan ませんでした pada bentuk kamus, jangan menambahkan です setelah ませんでした, dan jangan memakai ませんでした dengan keterangan waktu masa depan seperti 明日[あした] — waktunya harus lampau.'
    },
    examples: {
      heading: 'Tiga situasi penyangkalan lampau.',
      sentence: { label: '1 · Kalimat tunggal — kemarin', ja: '昨日[きのう]、テレビを見[み]ませんでした。', translation: 'Kemarin, saya tidak menonton TV.' },
      dialogue: {
        label: '2 · Dialog — bertanya kegiatan kemarin',
        turns: [
          { ja: 'A：昨日[きのう]、テレビを見[み]ましたか。', translation: 'Kemarin, apakah kamu menonton TV?' },
          { ja: 'B：いいえ、見[み]ませんでした。', translation: 'Tidak, saya tidak menonton.' }
        ],
        note: 'Jawaban negatif lampau memakai ませんでした — pasangan dari pertanyaan ましたか.'
      },
      reading: { label: '3 · Bacaan singkat — akhir pekan lalu', ja: '先週[せんしゅう]の土曜日[どようび]、友達[ともだち]に会[あ]いませんでした。映画[えいが]も見[み]ませんでした。日曜日[にちようび]、家[いえ]で本[ほん]を読[よ]みました。', translation: 'Sabtu minggu lalu, saya tidak bertemu teman. Film juga tidak saya tonton. Minggu, saya membaca buku di rumah.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan kegiatan yang tidak dilakukan di masa lalu.',
        'Ambil masu stem kata kerjanya (buang ます).',
        'Tempel ませんでした sebagai penutup.',
        'Periksa waktunya: keterangan waktu harus lampau (昨日[きのう] / 先週[せんしゅう]), bukan masa depan.'
      ],
      borderlineTitle: 'Kasus batas: tidak kemarin vs tidak (biasanya)',
      borderline: '昨日[きのう]、テレビを見[み]ませんでした berarti kemarin saja tidak menonton — hari lain mungkin menonton. Bandingkan dengan 毎日[まいにち]、テレビを見[み]ません (G020): itu kebiasaan tidak menonton. Yang membedakan adalah keterangan waktunya: 昨日[きのう] membatasi pada satu hari yang lalu, sedangkan 毎日[まいにち] menyatakan kebiasaan.'
    },
    comparison: {
      heading: 'Vませんでした vs Vません — tidak lampau vs tidak nonpast.', leftLabel: '～ませんでした', rightLabel: '～ません (G020)',
      rows: [
        { aspect: 'Waktu', left: 'Lampau — tidak terjadi kemarin', right: 'Nonpast — tidak biasa / tidak akan terjadi' },
        { aspect: 'Masu stem', left: 'Sama: 見[み]', right: 'Sama: 見[み]' },
        { aspect: 'Contoh', left: '昨日[きのう]、見[み]ませんでした。', right: '毎日[まいにち]、見[み]ません。' }
      ],
      note: 'Keduanya berbagi masu stem yang sama — hanya penutup dan keterangan waktunya yang berbeda. Pasangan positif lampaunya adalah ました (G061).',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: 'ご飯[はん]を食[た]みませんでした。', right: 'ご飯[はん]を食[た]べませんでした。', reason: 'Masu stem 食[た]べ harus utuh — jangan menghilangkan べ.' },
        { wrong: '昨日[きのう]、本[ほん]を読[よ]みませんです。', right: '昨日[きのう]、本[ほん]を読[よ]みませんでした。', reason: 'Penyangkalan lampau memakai ませんでした, bukan ませんです. です tidak pernah menutup ません.' },
        { wrong: '昨日[きのう]、本[ほん]を読[よ]みません。', right: '昨日[きのう]、本[ほん]を読[よ]みませんでした。', reason: 'Keterangan waktu 昨日[きのう] menuntut penutup lampau ませんでした, bukan ません.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vませんでした = masu stem ＋ ませんでした; stem-nya sama dengan Vます.',
        'Waktu dan penutup harus sejalan: 昨日[きのう] ＋ ませんでした, 毎日[まいにち] ＋ ません.',
        'Pasangan positif lampaunya ました (G061).'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan dua kegiatan yang tidak kamu lakukan kemarin.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia menyangkal kegiatan lampau dengan “tidak” dan keterangan waktu, sementara kata kerjanya tetap sama: “Kemarin saya tidak membaca.” Bahasa Jepang mengubah penutup kata kerjanya menjadi ませんでした, dan keterangan waktu lampau memperkuatnya. Keduanya harus sejalan — penutup lampau dengan waktu lampau.',
  meaning: 'Vませんでした menyatakan kegiatan yang tidak dilakukan di masa lalu. 昨日[きのう]、テレビを見[み]ませんでした berarti menonton TV tidak terjadi kemarin; 先週[せんしゅう]、友達[ともだち]に会[あ]いませんでした berarti pertemuan itu tidak terjadi minggu lalu. Keterangan waktu lampau — 昨日[きのう], 先週[せんしゅう], 先月[せんげつ], 去年[きょねん] — adalah penanda yang paling jelas.\n\nPembentukannya memakai masu stem yang sama dengan Vます (G019). 食[た]べます menjadi 食[た]べませんでした, 行[い]きます menjadi 行[い]きませんでした, します menjadi しませんでした. Bentuk ini adalah gabungan dari dua hal yang sudah dipelajari: ません (G020) untuk penyangkalan dan でした untuk waktu lampau. Karena itu ませんでした berlaku sama untuk ketiga kelompok kata kerja — tidak ada perubahan bunyi yang perlu dihafal.\n\nYang paling sering salah adalah mencampur waktu dan penutup. ませんでした tidak pernah berpasangan dengan 明日[あした] atau keterangan masa depan, dan ません tidak pernah berpasangan dengan 昨日[きのう] untuk menyatakan kejadian kemarin. Sebelum menutup kalimat, periksa keterangan waktunya: lampau atau bukan, kebiasaan atau satu kejadian?',
  visual: { kind: 'formation', caption: 'Stem-nya sama — penutupnya menggabungkan penyangkalan dan masa lalu.', items: [
    { label: 'Masu stem', form: '読[よ]み', description: 'Sama seperti pada 読[よ]みます.' },
    { label: 'Negatif ＋ lampau', form: 'ませんでした', description: 'ません (tidak) ＋ でした (lampau).' },
    { label: 'Hasil', form: '読[よ]みませんでした', description: 'Tidak membaca — kemarin.' }
  ] },
  decisions: { steps: [
    'Tentukan kegiatan yang tidak dilakukan di masa lalu.',
    'Ambil masu stem kata kerjanya (buang ます).',
    'Tempel ませんでした sebagai penutup.',
    'Periksa waktunya: keterangan waktu harus lampau, bukan masa depan.'
  ], borderline: { situation: 'Kamu ingin bercerita bahwa kemarin kamu tidak menonton TV, tetapi kamu biasanya menonton TV setiap hari.', choice: '昨日[きのう]、テレビを見[み]ませんでした。', reason: 'ませんでした dengan 昨日[きのう] membatasi penyangkalan pada kemarin saja — kebiasaan menontonmu tidak disangkal. Kalau kamu memakai 毎日[まいにち]、テレビを見[み]ません (G020), kamu justru menyatakan tidak pernah menonton.' } },
  comparison: { title: 'Tidak lampau atau tidak nonpast', leftLabel: '昨日[きのう]、テレビを見[み]ませんでした。', rightLabel: '毎日[まいにち]、テレビを見[み]ません。', rows: [
    { aspect: 'Waktu', left: 'Kemarin — satu kejadian lampau.', right: 'Setiap hari — kebiasaan.' },
    { aspect: 'Masu stem', left: '見[み] — sama.', right: '見[み] — sama.' },
    { aspect: 'Penutup', left: 'ませんでした.', right: 'ません.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan kegiatanmu kemarin kepada teman.', ja: '昨日[きのう]、テレビを見[み]ませんでした。', translation: 'Kemarin, saya tidak menonton TV.', note: '昨日[きのう] menandai masa lalu; ませんでした menutup kalimat sebagai penyangkalan lampau.' },
    { kind: 'dialogue', context: 'Teman menanyakan apakah kamu menonton TV kemarin.', ja: 'A：昨日[きのう]、テレビを見[み]ましたか。\nB：いいえ、見[み]ませんでした。', translation: 'A: Kemarin, apakah kamu menonton TV?\nB: Tidak, saya tidak menonton.', note: 'Pertanyaan ましたか dijawab dengan ませんでした — pasangan negatif lampaunya.' },
    { kind: 'reading', context: 'Kamu menulis tiga kalimat tentang akhir pekan lalu.', ja: '先週[せんしゅう]の土曜日[どようび]、友達[ともだち]に会[あ]いませんでした。映画[えいが]も見[み]ませんでした。日曜日[にちようび]、家[いえ]で本[ほん]を読[よ]みました。', translation: 'Sabtu minggu lalu, saya tidak bertemu teman. Film juga tidak saya tonton. Minggu, saya membaca buku di rumah.', note: 'Dua penyangkalan lampau dengan ませんでした, satu pernyataan lampau dengan ました.' }
  ],
  production: { prompt: 'Katakan dua kegiatan yang tidak kamu lakukan kemarin.', given: ['昨日[きのう] — kemarin', 'テレビを見[み]ます — menonton TV', '買[か]い物[もの]に行[い]きます — pergi berbelanja'], rubric: ['Kedua kalimat memakai bentuk ませんでした yang benar.', 'Masu stem utuh: 見[み] dan 行[い]き.', '昨日[きのう] berada di awal sebagai keterangan waktu lampau.'], sample: '昨日[きのう]、テレビを見[み]ませんでした。買[か]い物[もの]にも行[い]きませんでした。', translation: 'Kemarin, saya tidak menonton TV. Berbelanja pun tidak saya lakukan.', note: 'も pada kalimat kedua berarti “juga” — dua hal yang sama-sama tidak dilakukan kemarin.' },
  questions: [
    { prompt: 'Kamu tidak menonton TV kemarin. Lengkapi kalimatmu.', stem: '昨日[きのう]、テレビを＿＿。', options: ['見[み]ませんでした', '見[み]ません', '見[み]ました', '見[み]ませんです'], answer: 0, feedback: ['Tepat. 昨日[きのう] ＋ ませんでした menyatakan tidak menonton kemarin.', '見[み]ません menyatakan kebiasaan tidak menonton — bertentangan dengan 昨日[きのう].', 'Kalimat ini menyatakan menonton — berlawanan dengan konteks.', 'ませんです bukan bentuk yang benar; penyangkalan lampau memakai ませんでした.'] },
    { prompt: 'Apa yang dinyatakan kalimat berikut?', stem: '先週[せんしゅう]、友達[ともだち]に会[あ]いませんでした。', options: ['Pembicara tidak bertemu teman minggu lalu.', 'Pembicara bertemu teman minggu lalu.', 'Pembicara tidak bertemu teman setiap minggu.', 'Pembicara akan bertemu teman minggu depan.'], answer: 0, feedback: ['Tepat. 先週[せんしゅう] ＋ ませんでした menyatakan pertemuan itu tidak terjadi minggu lalu.', 'Kalimat ini memakai ませんでした, bukan ました — maknanya berlawanan.', 'Kebiasaan memakai ません dengan 毎週[まいしゅう], bukan ませんでした dengan 先週[せんしゅう].', 'Minggu depan memakai ます atau ません, bukan ませんでした.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '昨日[きのう]、ご飯[はん]を食[た]べませんです。', options: ['昨日[きのう]、ご飯[はん]を食[た]べませんでした。', '昨日[きのう]、ご飯[はん]を食[た]べました。', '昨日[きのう]、ご飯[はん]を食[た]べません。', '昨日[きのう]、ご飯[はん]を食[た]みませんでした。'], answer: 0, feedback: ['Tepat. Penyangkalan lampau memakai ませんでした; です tidak pernah menutup ません.', 'Kalimat ini gramatikal, tetapi maknanya berbalik menjadi “makan”.', 'ません bertentangan dengan 昨日[きのう]; kegiatan kemarin memakai ませんでした.', 'Masu stem 食[た]べ harus utuh — jangan menghilangkan べ.'] },
    { prompt: 'Lihat gambar: Doni tidak berenang kemarin karena kolam tutup. Pilih kalimat yang sesuai.', stem: '', options: ['ドニさんは昨日[きのう]、プールで泳[およ]ぎません。', 'ドニさんは昨日[きのう]、プールで泳[およ]ぎました。', 'ドニさんは昨日[きのう]、プールで泳[およ]ぎませんでした。', 'ドニさんは明日[あした]、プールで泳[およ]ぎませんでした。'], answer: 2, feedback: ['ません bertentangan dengan 昨日[きのう]; kejadian kemarin memakai ませんでした.', 'Kalimat ini menyatakan Doni berenang — berlawanan dengan gambar.', 'Tepat. 昨日[きのう] ＋ ませんでした menyatakan Doni tidak berenang kemarin.', 'ませんでした bertentangan dengan 明日[あした]; rencana besok memakai ません.'] }
  ],
  formation: { steps: [{ from: '読[よ]みます', to: '読[よ]み → 読[よ]みませんでした。', note: 'Buang ます, pertahankan masu stem, lalu tempel ませんでした.' }], rows: [
    { base: '書[か]きます', formed: '書[か]きませんでした。', note: 'V1 — masu stem 書[か]き.' },
    { base: '食[た]べます', formed: '食[た]べませんでした。', note: 'V2 — masu stem 食[た]べ.' },
    { base: 'します', formed: 'しませんでした。', note: 'V3 — masu stem し.' },
    { base: '来[き]ます', formed: '来[き]ませんでした。', note: 'V3 — masu stem 来[き]（き）.' }
  ], note: 'ませんでした = ません ＋ でした. Periksa kecocokan waktu: ませんでした hanya dengan waktu lampau.' },
  mistakes: [
    { wrong: 'ご飯[はん]を食[た]みませんでした。', right: 'ご飯[はん]を食[た]べませんでした。', reason: 'Masu stem 食[た]べ harus utuh — jangan menghilangkan べ.' },
    { wrong: '昨日[きのう]、本[ほん]を読[よ]みませんです。', right: '昨日[きのう]、本[ほん]を読[よ]みませんでした。', reason: 'Penyangkalan lampau memakai ませんでした; です tidak pernah menutup ません.' },
    { wrong: '昨日[きのう]、本[ほん]を読[よ]みません。', right: '昨日[きのう]、本[ほん]を読[よ]みませんでした。', reason: 'Keterangan waktu 昨日[きのう] menuntut penutup lampau ませんでした.' }
  ]
};
