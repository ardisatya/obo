export default {
  id: 'G099',
  title: 'Negatif ている dengan Vていません',
  heading: '“Tidak sedang...” — menyangkal kegiatan yang berlangsung.',
  definition: 'Negatif dari ています adalah ていません: bentuk te kata kerja ditambah いません. Pola ini menyangkal kegiatan yang sedang berlangsung (G096), kebiasaan yang berjalan (G097), atau keadaan hasil (G098) — tergantung konteksnya.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '見[み]て', label: 'BENTUK TE', note: '見[み]ます → 見[み]て' },
      { form: 'いません', label: 'NEGATIF SOPAN', note: 'います → いません' },
      { form: '（今[いま]）', label: 'KONTEKS', note: '“sekarang tidak sedang ...”' }
    ],
    caption: '今[いま]、テレビを見[み]ていません。 — “Sekarang saya tidak sedang menonton TV.”',
    example: { ja: '山田[やまだ]さんは今[いま]、仕事[しごと]をしていません。', translation: 'Yamada sekarang tidak sedang bekerja.' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuk te, lalu tempel いません.', pattern: 'V-te ＋ いません',
      groups: [
        { group: 'V1 (godan)', verb: '読[よ]みます', stem: '読[よ]んで', result: '読[よ]んでいません' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べて', result: '食[た]べていません' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'して / 来[き]て', result: 'していません / 来[き]ていません' }
      ],
      variants: [
        { use: 'Positif (bandingkan)', ja: '今[いま]、テレビを見[み]ています。', translation: 'Sekarang saya sedang menonton TV.' },
        { use: 'Lampau negatif', ja: '昨日[きのう]、雨[あめ]が降[ふ]っていませんでした。', translation: 'Kemarin, hujan tidak sedang turun.' },
        { use: 'Tanya', ja: '今[いま]、何[なに]もしていませんか。', translation: 'Sekarang, kamu tidak sedang melakukan apa-apa?' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan menyangkal ている dengan ません pada kata kerja utamanya. 見[み]ません berarti “tidak menonton” secara umum, sedangkan 見[み]ていません berarti “tidak sedang menonton (sekarang)”. Dan hati-hati dengan 知[し]る: negatifnya 知[し]りません, bukan 知[し]っていません (G098).'
    },
    examples: {
      heading: 'Tiga situasi penyangkalan.',
      sentence: { label: '1 · Kalimat tunggal — sekarang tidak', ja: '今[いま]、私[わたし]は宿題[しゅくだい]をしていません。', translation: 'Sekarang saya tidak sedang mengerjakan PR.' },
      dialogue: {
        label: '2 · Dialog — menolak ajakan',
        turns: [
          { ja: 'A：今[いま]、テレビを見[み]ていますか。', translation: 'Sekarang, kamu sedang menonton TV?' },
          { ja: 'B：いいえ、見[み]ていません。本[ほん]を読[よ]んでいます。', translation: 'Tidak, saya tidak sedang menonton TV. Saya sedang membaca buku.' }
        ],
        note: 'Jawaban negatif memakai ていません, lalu kegiatan yang sebenarnya dilakukan memakai ています.'
      },
      reading: { label: '3 · Bacaan singkat — malam yang tenang', ja: '夜[よる]10時[じ]です。父[ちち]はもう仕事[しごと]をしていません。母[はは]はテレビを見[み]ていません。私[わたし]も宿題[しゅくだい]をしていません。みんな寝[ね]ています。', translation: 'Jam 10 malam. Ayah sudah tidak bekerja. Ibu tidak sedang menonton TV. Saya juga tidak sedang mengerjakan PR. Semua orang sedang tidur.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Apakah yang disangkal adalah kegiatan yang sedang berlangsung atau kebiasaan?',
        'Ubah kata kerjanya ke bentuk te.',
        'Tambahkan いません (bukan ません pada kata kerja utama).',
        'Periksa: kalau maksudnya “belum selesai”, itu まだ〜ていません (G101) — bukan ていません biasa.'
      ],
      borderlineTitle: 'Kasus batas: ていません vs まだ〜ていません',
      borderline: '宿題[しゅくだい]をしていません。 hanya berarti “tidak sedang mengerjakan PR” — mungkin memang tidak ada PR, atau PR-nya sudah selesai. Kalau PR-nya ada tetapi belum dikerjakan, pakai まだ宿題[しゅくだい]をしていません (G101): “belum mengerjakan PR”. Kata まだ yang menambahkan nuansa “belum”.'
    },
    comparison: {
      heading: 'ていません vs ません — tidak sedang vs tidak (umum).', leftLabel: '今[いま]、テレビを見[み]ていません。', rightLabel: 'テレビを見[み]ません。',
      rows: [
        { aspect: 'Makna', left: 'Tidak sedang menonton sekarang', right: 'Tidak menonton (umum / kebiasaan)' },
        { aspect: 'Waktu', left: 'Saat ini', right: 'Umum, tanpa waktu khusus' },
        { aspect: 'Bentuk', left: 'Bentuk te ＋ いません', right: 'Bentuk ます → ません' }
      ],
      note: 'Pasangan dekatnya adalah まだ〜ていません (G101): ていません menyangkal begitu saja, sedangkan まだ〜ていません menegaskan “belum” — ada harapan atau rencana untuk melakukannya.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '今[いま]、テレビを見[み]ません。', right: '今[いま]、テレビを見[み]ていません。', reason: '見[み]ません menyangkal secara umum; “tidak sedang menonton sekarang” memakai ていません.' },
        { wrong: 'あの人[ひと]を知[し]っていません。', right: 'あの人[ひと]を知[し]りません。', reason: 'Negatif dari 知[し]っています adalah 知[し]りません (G098) — pengecualian.' },
        { wrong: '今[いま]、宿題[しゅくだい]をしていません（maksudnya: PR belum dikerjakan）。', right: 'まだ宿題[しゅくだい]をしていません。', reason: 'Kalau maksudnya “belum”, tambahkan まだ (G101).' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vていません = negatif ている: bentuk te ＋ いません.',
        'Menyangkal kegiatan yang sedang berlangsung — bukan menyangkal secara umum (itu ません).',
        '“Belum” butuh まだ: まだ〜ていません (G101).'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan bahwa kamu sekarang tidak sedang menonton TV.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “tidak sedang” untuk menyangkal kegiatan yang berlangsung: “Saya tidak sedang menonton TV.” Bahasa Jepang mengubah kata kerjanya: 見[み]ています menjadi 見[み]ていません. Negatif biasa 見[み]ません berbeda maknanya — “tidak menonton” secara umum.',
  meaning: 'ていません adalah pasangan negatif dari ています. Ia menyangkal kegiatan yang sedang berlangsung: 今[いま]、テレビを見[み]ていません berarti “sekarang saya tidak sedang menonton TV”. Bentuknya sederhana: bentuk te + いません, menggantikan います pada bentuk positif.\n\nBedakan dengan negatif biasa ません. テレビを見[み]ません berarti “tidak menonton TV” secara umum — bisa berarti tidak pernah, atau tidak akan menonton. テレビを見[み]ていません lebih sempit: hanya tentang saat ini, televisinya tidak sedang ditonton. Pilihan antara keduanya mengubah makna, bukan sekadar gaya.\n\nていません juga menyangkal kebiasaan (毎朝[まいあさ]、テレビを見[み]ていません = tidak menonton TV setiap pagi) dan keadaan hasil (まだ結婚[けっこん]していません = belum menikah). Tetapi ada dua hal yang wajib diingat: negatif 知[し]る adalah 知[し]りません (G098), dan nuansa “belum selesai” memakai まだ (G101).',
  visual: { kind: 'formation', caption: 'Ganti います dengan いません — kata kerja utamanya tetap bentuk te.', items: [
    { label: 'POSITIF', form: '見[み]ています', description: 'sedang menonton' },
    { label: 'BENTUK TE TETAP', form: '見[み]て', description: 'tidak berubah' },
    { label: 'NEGATIF', form: '見[み]ていません', description: 'tidak sedang menonton' }
  ] },
  decisions: { steps: [
    'Tanyakan: apakah yang disangkal adalah kegiatan yang sedang berlangsung?',
    'Ubah kata kerjanya ke bentuk te.',
    'Tambahkan いません.',
    'Periksa: kalau maksudnya “belum”, tambah まだ (G101); kalau kata kerjanya 知[し]る, pakai 知[し]りません.'
  ], borderline: { situation: 'Teman bertanya apakah kamu sedang menonton TV. Kamu tidak menonton TV sekarang, tetapi biasanya menonton setiap malam.', choice: '今[いま]、テレビを見[み]ていません。', reason: 'Yang disangkal hanya saat ini — ていません. Memakai 見[み]ません akan menyangkal kebiasaan menontonmu juga.' } },
  comparison: { title: 'Tidak sedang vs tidak (umum)', leftLabel: '今[いま]、テレビを見[み]ていません。', rightLabel: 'テレビを見[み]ません。', rows: [
    { aspect: 'Isi utama', left: 'Tidak sedang menonton sekarang.', right: 'Tidak menonton (umum).' },
    { aspect: 'Waktu', left: 'Saat ini.', right: 'Umum, tanpa waktu khusus.' },
    { aspect: 'Bentuk', left: 'Bentuk te ＋ いません.', right: 'Bentuk ます → ません.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menjawab pertanyaan teman tentang kegiatanmu saat ini.', ja: '今[いま]、私[わたし]はテレビを見[み]ていません。', translation: 'Sekarang saya tidak sedang menonton TV.', note: '見[み]ていません menyangkal kegiatan saat ini; bukan berarti tidak pernah menonton TV.' },
    { kind: 'dialogue', context: 'Teman bertanya apakah kamu sedang belajar.', ja: 'A：今[いま]、日本語[にほんご]を勉強[べんきょう]していますか。\nB：いいえ、勉強[べんきょう]していません。音楽[おんがく]を聞[き]いています。', translation: 'A: Sekarang, kamu sedang belajar bahasa Jepang?\nB: Tidak, saya tidak sedang belajar. Saya sedang mendengarkan musik.', note: 'Jawaban negatif memakai ていません, lalu kegiatan yang sebenarnya memakai ています.' },
    { kind: 'reading', context: 'Kamu menulis suasana rumah pada malam hari.', ja: '父[ちち]は仕事[しごと]をしていません。母[はは]はご飯[はん]を作[つく]っていません。私[わたし]は宿題[しゅくだい]をしていません。', translation: 'Ayah tidak sedang bekerja. Ibu tidak sedang memasak. Saya tidak sedang mengerjakan PR.', note: 'Tiga penyangkalan ていません — semuanya tentang kegiatan yang tidak sedang berlangsung saat itu.' }
  ],
  production: { prompt: 'Teman bertanya apakah kamu sedang menonton TV. Jawab bahwa kamu tidak sedang menonton TV.', given: ['今[いま] — sekarang', 'テレビを見[み]ます — menonton TV', 'いいえ — tidak'], rubric: ['Kata kerja memakai bentuk te + いません.', '今[いま] menunjukkan penyangkalan tentang saat ini.', 'Jawaban diawali いいえ.'], sample: 'いいえ、今[いま]、テレビを見[み]ていません。', translation: 'Tidak, sekarang saya tidak sedang menonton TV.', note: 'Jangan memakai 見[み]ません — itu menyangkal secara umum, bukan “sedang”.' },
  questions: [
    { prompt: 'Teman bertanya apakah kamu sedang makan sekarang. Kamu tidak sedang makan. Pilih jawabanmu.', stem: '', options: ['今[いま]、ご飯[はん]を食[た]べません。', '今[いま]、ご飯[はん]を食[た]べていません。', '今[いま]、ご飯[はん]を食[た]べています。', '今[いま]、ご飯[はん]を食[た]べました。'], answer: 1, feedback: ['食[た]べません menyangkal secara umum — bukan “tidak sedang makan sekarang”.', 'Tepat. 食[た]べていません menyangkal kegiatan yang sedang berlangsung.', '食[た]べています berarti sedang makan — berlawanan dengan maksud.', '食[た]べました berarti sudah makan — bukan penyangkalan kegiatan saat ini.'] },
    { prompt: 'Apa yang dipastikan oleh kalimat berikut?', stem: '今[いま]、テレビを見[み]ていません。', options: ['Pembicara tidak pernah menonton TV.', 'Pembicara tidak sedang menonton TV sekarang.', 'Pembicara sudah selesai menonton TV tadi.', 'Pembicara tidak suka menonton TV.'], answer: 1, feedback: ['ていません hanya menyangkal saat ini, bukan “tidak pernah”.', 'Tepat. ていません dengan 今[いま] menyangkal kegiatan yang sedang berlangsung.', 'Kalimat ini tidak menyebut kegiatan tadi; ia tentang sekarang.', 'Kalimat ini tidak menyatakan suka atau tidak suka — hanya kegiatan saat ini.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '今[いま]、宿題[しゅくだい]をしません。', options: ['今[いま]、宿題[しゅくだい]をしていません。', '今[いま]、宿題[しゅくだい]をします。', '今[いま]、宿題[しゅくだい]をしました。', '今[いま]、宿題[しゅくだい]をしませんでした。'], answer: 0, feedback: ['Tepat. “Tidak sedang mengerjakan PR sekarang” memakai していません.', 'します berarti akan mengerjakan — berlawanan dengan maksud.', 'しました berarti sudah mengerjakan — bukan penyangkalan.', 'しませんでした berarti “tidak mengerjakan (lampau)” — bukan “tidak sedang mengerjakan sekarang”.'] },
    { prompt: 'Lengkapi jawaban: seseorang ditanya apakah sedang belajar, dan ia tidak sedang belajar.', stem: 'いいえ、今[いま]、勉強[べんきょう]＿＿。', options: ['しません', 'していません', 'しています', 'しました'], answer: 1, feedback: ['しません menyangkal secara umum — bukan “tidak sedang belajar sekarang”.', 'Tepat. していません menyangkal kegiatan yang sedang berlangsung.', 'しています berarti sedang belajar — berlawanan dengan いいえ.', 'しました berarti sudah belajar — bukan penyangkalan kegiatan saat ini.'] }
  ],
  formation: { steps: [{ from: '見[み]ます', to: '見[み]て → 見[み]ていません。', note: 'Ubah ke bentuk te, lalu tambah いません.' }], rows: [
    { base: '読[よ]みます', formed: '読[よ]んでいません。', note: '読[よ]んで + いません.' },
    { base: '食[た]べます', formed: '食[た]べていません。', note: '食[た]べて + いません.' },
    { base: 'します', formed: 'していません。', note: 'して + いません.' },
    { base: '来[き]ます', formed: '来[き]ていません。', note: '来[き]て + いません.' }
  ], note: 'Negatif ている selalu memakai いません setelah bentuk te. Jangan memakai ません pada kata kerja utama.' },
  mistakes: [
    { wrong: '今[いま]、テレビを見[み]ません。', right: '今[いま]、テレビを見[み]ていません。', reason: '見[み]ません menyangkal secara umum; “tidak sedang menonton sekarang” memakai ていません.' },
    { wrong: 'あの人[ひと]を知[し]っていません。', right: 'あの人[ひと]を知[し]りません。', reason: 'Negatif dari 知[し]っています adalah 知[し]りません (G098) — pengecualian.' }
  ]
};
