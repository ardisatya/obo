export default {
  id: 'G123',
  title: 'Sesudah melakukan dengan Vた後[あと]で',
  heading: '“Setelah...” — kegiatan kedua sesudah yang pertama selesai.',
  definition: 'Vた後[あと]で berarti “setelah (melakukan)”: kegiatan pertama sudah selesai dalam bentuk ta, lalu kegiatan kedua terjadi. ご飯[はん]を食[た]べた後[あと]で、歯[は]を磨[みが]きます berarti “setelah makan, saya menggosok gigi”.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '食[た]べた', label: 'BENTUK TA', note: '食[た]べます → 食[た]べた' },
      { form: '後[あと]で', label: 'SESUDAH', note: '“setelah” — kegiatan pertama selesai dulu' },
      { form: '磨[みが]きます', label: 'KEGIATAN KEDUA', note: 'terjadi sesudah yang pertama' }
    ],
    caption: 'ご飯[はん]を食[た]べた後[あと]で、歯[は]を磨[みが]きます。 — “Setelah makan, saya menggosok gigi.”',
    example: { ja: '宿題[しゅくだい]をした後[あと]で、テレビを見[み]ます。', translation: 'Setelah mengerjakan PR, saya menonton TV.' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuk ta, tambah 後[あと]で, lalu kegiatan kedua.', pattern: 'V-ta ＋ 後[あと]で ＋ V',
      groups: [
        { group: 'V1 (godan)', verb: '食[た]べます', stem: '食[た]べた', result: '食[た]べた後[あと]で、歯[は]を磨[みが]きます' },
        { group: 'V2 (ichidan)', verb: '見[み]ます', stem: '見[み]た', result: '見[み]た後[あと]で、寝[ね]ます' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'した / 来[き]た', result: 'した後[あと]で、休[やす]みます' }
      ],
      variants: [
        { use: 'Kegiatan kedua lampau', ja: 'ご飯[はん]を食[た]べた後[あと]で、歯[は]を磨[みが]きました。', translation: 'Setelah makan, saya menggosok gigi.' },
        { use: 'Dengan ます negatif', ja: '宿題[しゅくだい]をした後[あと]で、テレビを見[み]ませんでした。', translation: 'Setelah mengerjakan PR, saya tidak menonton TV.' },
        { use: 'Tanpa で', ja: 'ご飯[はん]を食[た]べた後[あと]、歯[は]を磨[みが]きます。', translation: 'Setelah makan, saya menggosok gigi. (後[あと] saja juga benar.)' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai bentuk ました sebelum 後[あと]で. 食[た]べました後[あと]で salah — selalu bentuk ta biasa. Dan jangan membalik urutannya: kegiatan yang disebut pertama adalah yang terjadi pertama.'
    },
    examples: {
      heading: 'Tiga situasi “sesudah”.',
      sentence: { label: '1 · Kalimat tunggal — rutinitas', ja: 'ご飯[はん]を食[た]べた後[あと]で、歯[は]を磨[みが]きます。', translation: 'Setelah makan, saya menggosok gigi.' },
      dialogue: {
        label: '2 · Dialog — rencana sesudah belajar',
        turns: [
          { ja: 'A：勉強[べんきょう]した後[あと]で、何[なに]をしますか。', translation: 'Setelah belajar, kamu melakukan apa?' },
          { ja: 'B：テレビを見[み]ます。', translation: 'Saya menonton TV.' }
        ],
        note: 'Pertanyaan memakai Vた後[あと]で untuk menanyakan kegiatan sesudahnya; jawabannya adalah kegiatan keduanya.'
      },
      reading: { label: '3 · Bacaan singkat — malam saya', ja: '夜[よる]、ご飯[はん]を食[た]べた後[あと]で、歯[は]を磨[みが]きます。歯[は]を磨[みが]いた後[あと]で、本[ほん]を読[よ]みます。本[ほん]を読[よ]んだ後[あと]で、寝[ね]ます。', translation: 'Malam hari, setelah makan saya menggosok gigi. Setelah menggosok gigi, saya membaca buku. Setelah membaca buku, saya tidur. Tiga “sesudah” berurutan.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Apakah ada dua kegiatan yang berurutan — yang pertama selesai dulu?',
        'Ubah kegiatan pertama ke bentuk ta.',
        'Tambahkan 後[あと]で, lalu sebutkan kegiatan kedua.',
        'Periksa: kalau yang dimaksud “sebelum”, itu Vる前[まえ]に (G071) — bukan 後[あと]で.'
      ],
      borderlineTitle: 'Kasus batas: 後[あと]で vs てから',
      borderline: 'ご飯[はん]を食[た]べた後[あと]で、歯[は]を磨[みが]きます (setelah makan, menggosok gigi) vs ご飯[はん]を食[た]べてから、歯[は]を磨[みが]きます (G077: setelah makan, lalu menggosok gigi). Keduanya benar dan maknanya hampir sama. てから menekankan urutan yang langsung bersambung; 後[あと]で hanya menyatakan yang kedua terjadi sesudah yang pertama, boleh ada jeda. Di N5, keduanya diterima — pilih 後[あと]で kalau ada kemungkinan jeda waktu.'
    },
    comparison: {
      heading: 'Vた後[あと]で vs Vる前[まえ]に — sesudah vs sebelum.', leftLabel: '食[た]べた後[あと]で、歯[は]を磨[みが]きます。', rightLabel: '食[た]べる前[まえ]に、手[て]を洗[あら]います。',
      rows: [
        { aspect: 'Urutan', left: 'Makan dulu, baru menggosok gigi', right: 'Mencuci tangan dulu, baru makan' },
        { aspect: 'Bentuk kegiatan pertama', left: 'Bentuk ta (sudah selesai)', right: 'Bentuk kamus (belum terjadi)' },
        { aspect: 'Kata kunci', left: '後[あと]で — sesudah', right: '前[まえ]に — sebelum' }
      ],
      note: 'Pasangan bentuk ta lainnya: Vたことがあります (G122) untuk pengalaman, dan Vた＋N (G110) untuk menerangkan kata benda. Ketiganya memakai bentuk ta yang sama untuk menandai “sudah selesai”.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: 'ご飯[はん]を食[た]べました後[あと]で、歯[は]を磨[みが]きます。', right: 'ご飯[はん]を食[た]べた後[あと]で、歯[は]を磨[みが]きます。', reason: 'Sebelum 後[あと]で selalu bentuk ta biasa, bukan bentuk ました.' },
        { wrong: '歯[は]を磨[みが]いた後[あと]で、ご飯[はん]を食[た]べます（maksudnya: makan dulu, baru menggosok gigi）。', right: 'ご飯[はん]を食[た]べた後[あと]で、歯[は]を磨[みが]きます。', reason: 'Kegiatan yang disebut pertama adalah yang terjadi pertama — jangan membalik urutannya.' },
        { wrong: 'ご飯[はん]を食[た]べる後[あと]で、歯[は]を磨[みが]きます。', right: 'ご飯[はん]を食[た]べた後[あと]で、歯[は]を磨[みが]きます。', reason: '後[あと]で memakai bentuk ta (sudah selesai), bukan bentuk kamus.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vた後[あと]で = setelah melakukan: bentuk ta ＋ 後[あと]で ＋ kegiatan kedua.',
        'Kegiatan yang disebut pertama adalah yang terjadi pertama.',
        'Kebalikannya: Vる前[まえ]に — sebelum (G071).'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan apa yang kamu lakukan setelah makan.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai kata “setelah” di depan kata kerja: “Setelah makan, saya menggosok gigi.” Bahasa Jepang menaruh “sesudah” sesudah kata kerja bentuk ta: 食[た]べた後[あと]で. Urutannya terbalik dari Indonesia: kata kerja dulu, kata “sesudah” kemudian.',
  meaning: 'Vた後[あと]で dipakai untuk menyatakan dua kegiatan yang berurutan: kegiatan pertama selesai dulu, lalu kegiatan kedua terjadi. ご飯[はん]を食[た]べた後[あと]で、歯[は]を磨[みが]きます berarti “setelah makan, saya menggosok gigi” — makan selesai, baru menggosok gigi dimulai.\n\nBentuknya: kata kerja pertama dalam bentuk ta, lalu 後[あと]で, lalu kata kerja kedua dalam bentuk apa pun (ます, ました, atau ませんでした). Bentuk ta di sini menandai kegiatan pertama sudah selesai — fungsi yang sama dengan bentuk ta pada G110 dan G122.\n\nBedakan dengan dua pola tetangga. Vる前[まえ]に (G071) berarti “sebelum”: 食[た]べる前[まえ]に、手[て]を洗[あら]います — mencuci tangan dulu, baru makan. Vてから (G077) juga berarti “sesudah”, tetapi menekankan urutan yang langsung bersambung; 後[あと]で membolehkan jeda waktu di antara kedua kegiatan.',
  visual: { kind: 'formation', caption: 'Kegiatan pertama selesai dulu — baru kegiatan kedua.', items: [
    { label: 'KEGIATAN PERTAMA', form: '食[た]べた', description: 'makan — sudah selesai (bentuk ta)' },
    { label: 'SESUDAH', form: '後[あと]で', description: '“setelah” — sesudah yang pertama' },
    { label: 'KEGIATAN KEDUA', form: '歯[は]を磨[みが]きます', description: 'menggosok gigi' }
  ] },
  decisions: { steps: [
    'Tanyakan: apakah ada dua kegiatan berurutan?',
    'Ubah kegiatan pertama ke bentuk ta.',
    'Tambahkan 後[あと]で.',
    'Sebutkan kegiatan kedua; periksa urutannya tidak terbalik.'
  ], borderline: { situation: 'Kamu menjelaskan rutinitas malammu: setelah makan, kamu menggosok gigi. Makan dan menggosok gigi tidak langsung bersambung — ada jeda sebentar.', choice: 'ご飯[はん]を食[た]べた後[あと]で、歯[は]を磨[みが]きます。', reason: '後[あと]で membolehkan jeda antara kedua kegiatan. てから (G077) lebih menekankan urutan langsung bersambung.' } },
  comparison: { title: 'Sesudah vs sebelum', leftLabel: 'ご飯[はん]を食[た]べた後[あと]で、歯[は]を磨[みが]きます。', rightLabel: 'ご飯[はん]を食[た]べる前[まえ]に、手[て]を洗[あら]います。', rows: [
    { aspect: 'Isi utama', left: 'Setelah makan, menggosok gigi.', right: 'Sebelum makan, mencuci tangan.' },
    { aspect: 'Urutan', left: 'Makan dulu, baru menggosok gigi.', right: 'Mencuci tangan dulu, baru makan.' },
    { aspect: 'Bentuk kegiatan pertama', left: 'Bentuk ta.', right: 'Bentuk kamus.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menjelaskan rutinitasmu setelah makan malam.', ja: 'ご飯[はん]を食[た]べた後[あと]で、歯[は]を磨[みが]きます。', translation: 'Setelah makan, saya menggosok gigi.', note: '食[た]べた後[あと]で: bentuk ta 食[た]べた + 後[あと]で — makan selesai dulu.' },
    { kind: 'dialogue', context: 'Teman bertanya apa yang kamu lakukan setelah belajar.', ja: 'A：勉強[べんきょう]した後[あと]で、何[なに]をしますか。\nB：テレビを見[み]ます。', translation: 'A: Setelah belajar, kamu melakukan apa?\nB: Saya menonton TV.', note: 'Pertanyaan memakai Vた後[あと]で; jawabannya adalah kegiatan kedua.' },
    { kind: 'reading', context: 'Kamu menulis rutinitas malammu.', ja: '夜[よる]、ご飯[はん]を食[た]べた後[あと]で、歯[は]を磨[みが]きます。歯[は]を磨[みが]いた後[あと]で、本[ほん]を読[よ]みます。本[ほん]を読[よ]んだ後[あと]で、寝[ね]ます。', translation: 'Malam hari, setelah makan saya menggosok gigi. Setelah menggosok gigi, saya membaca buku. Setelah membaca buku, saya tidur.', note: 'Tiga “sesudah” berurutan — setiap kegiatan kedua menjadi kegiatan pertama pada kalimat berikutnya.' }
  ],
  production: { prompt: 'Teman bertanya apa yang kamu lakukan setelah makan. Jawab: setelah makan, kamu menggosok gigi.', given: ['ご飯[はん]を食[た]べます — makan', '歯[は]を磨[みが]きます — menggosok gigi', '後[あと]で — setelah'], rubric: ['Kegiatan pertama memakai bentuk ta.', '後[あと]で mengikuti bentuk ta.', 'Kegiatan kedua memakai bentuk ます.'], sample: 'ご飯[はん]を食[た]べた後[あと]で、歯[は]を磨[みが]きます。', translation: 'Setelah makan, saya menggosok gigi.', note: 'Jangan memakai 食[た]べました atau 食[た]べる — sebelum 後[あと]で selalu bentuk ta.' },
  questions: [
    { prompt: 'Kamu menjelaskan rutinitasmu: setelah makan, kamu menggosok gigi. Pilih kalimatmu.', stem: '', options: ['ご飯[はん]を食[た]べる後[あと]で、歯[は]を磨[みが]きます。', 'ご飯[はん]を食[た]べました後[あと]で、歯[は]を磨[みが]きます。', 'ご飯[はん]を食[た]べた後[あと]で、歯[は]を磨[みが]きます。', '歯[は]を磨[みが]いた後[あと]で、ご飯[はん]を食[た]べます。'], answer: 2, feedback: ['後[あと]で memakai bentuk ta, bukan bentuk kamus.', 'Sebelum 後[あと]で selalu bentuk ta biasa — bukan ました.', 'Tepat. 食[た]べた後[あと]で: setelah makan, menggosok gigi.', 'Urutan terbalik: kalimat ini berarti menggosok gigi dulu, baru makan.'] },
    { prompt: 'Apa yang dipastikan oleh kalimat berikut?', stem: '宿題[しゅくだい]をした後[あと]で、テレビを見[み]ます。', options: ['Pembicara menonton TV dulu, baru mengerjakan PR.', 'Pembicara mengerjakan PR dulu, baru menonton TV.', 'Pembicara mengerjakan PR dan menonton TV bersamaan.', 'Pembicara tidak mengerjakan PR.'], answer: 1, feedback: ['Kegiatan yang disebut pertama (mengerjakan PR) terjadi pertama.', 'Tepat. した後[あと]で: PR selesai dulu, baru menonton TV.', '後[あと]で menandai urutan — bukan kegiatan bersamaan.', 'Kalimat ini menyatakan PR dikerjakan dulu — bukan tidak dikerjakan.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: 'ご飯[はん]を食[た]べました後[あと]で、歯[は]を磨[みが]きます。', options: ['ご飯[はん]を食[た]べた後[あと]で、歯[は]を磨[みが]きます。', 'ご飯[はん]を食[た]べる後[あと]で、歯[は]を磨[みが]きます。', 'ご飯[はん]を食[た]べます後[あと]で、歯[は]を磨[みが]きます。', 'ご飯[はん]を食[た]べています後[あと]で、歯[は]を磨[みが]きます。'], answer: 0, feedback: ['Tepat. Sebelum 後[あと]で selalu bentuk ta biasa: 食[た]べた.', 'Bentuk kamus salah — 後[あと]で memakai bentuk ta.', 'Bentuk ます tidak bisa dipakai sebelum 後[あと]で.', 'ています tidak dipakai sebelum 後[あと]で — kegiatan pertama harus selesai (bentuk ta).'] },
    { prompt: 'Lengkapi kalimat: “Setelah mengerjakan PR, saya menonton TV.”', stem: '宿題[しゅくだい]を＿＿、テレビを見[み]ます。', options: ['する後[あと]で', 'した後[あと]で', 'します後[あと]で', 'して後[あと]で'], answer: 1, feedback: ['する adalah bentuk kamus — 後[あと]で memakai bentuk ta.', 'Tepat. した後[あと]で = setelah mengerjakan.', 'します adalah bentuk ます — tidak bisa dipakai sebelum 後[あと]で.', 'して adalah bentuk te — pola “sesudah” dengan bentuk te memakai てから (G077), bukan 後[あと]で.'] }
  ],
  formation: { steps: [{ from: '食[た]べます', to: '食[た]べた → 食[た]べた後[あと]で、歯[は]を磨[みが]きます。', note: 'Ubah kegiatan pertama ke bentuk ta, tambah 後[あと]で, lalu kegiatan kedua.' }], rows: [
    { base: '読[よ]みます', formed: '読[よ]んだ後[あと]で、寝[ね]ます。', note: 'Setelah membaca, tidur.' },
    { base: '食[た]べます', formed: '食[た]べた後[あと]で、歯[は]を磨[みが]きます。', note: 'Setelah makan, menggosok gigi.' },
    { base: 'します', formed: 'した後[あと]で、休[やす]みます。', note: 'Setelah melakukan, beristirahat.' },
    { base: '来[き]ます', formed: '来[き]た後[あと]で、会[あ]います。', note: 'Setelah datang, bertemu.' }
  ], note: 'Kegiatan pertama selalu bentuk ta biasa. 後[あと] saja (tanpa で) juga benar.' },
  mistakes: [
    { wrong: 'ご飯[はん]を食[た]べました後[あと]で、歯[は]を磨[みが]きます。', right: 'ご飯[はん]を食[た]べた後[あと]で、歯[は]を磨[みが]きます。', reason: 'Sebelum 後[あと]で selalu bentuk ta biasa, bukan bentuk ました.' },
    { wrong: 'ご飯[はん]を食[た]べる後[あと]で、歯[は]を磨[みが]きます。', right: 'ご飯[はん]を食[た]べた後[あと]で、歯[は]を磨[みが]きます。', reason: '後[あと]で memakai bentuk ta (sudah selesai), bukan bentuk kamus.' }
  ]
};
