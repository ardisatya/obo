export default {
  id: 'G101',
  title: 'Belum selesai dengan まだVていません',
  heading: '“Belum...” — pekerjaan yang masih menunggu.',
  definition: 'まだ + Vていません berarti “belum (melakukan)”: kegiatan itu seharusnya atau rencananya dilakukan, tetapi sampai sekarang belum selesai. まだ menambahkan nuansa “belum” pada negatif ている biasa (G099).',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: 'まだ', label: 'BELUM', note: '“masih belum” — menambahkan nuansa belum' },
      { form: 'して', label: 'BENTUK TE', note: 'します → して' },
      { form: 'いません', label: 'NEGATIF ている', note: 'belum selesai sampai sekarang' }
    ],
    caption: 'まだ宿題[しゅくだい]をしていません。 — “Saya belum mengerjakan PR.”',
    example: { ja: 'まだご飯[はん]を食[た]べていません。', translation: 'Saya belum makan. Makan itu rencananya dilakukan, tetapi belum terjadi.' }
  },
  verbPages: {
    formation: {
      heading: 'まだ di depan, ていません di belakang.', pattern: 'まだ ＋ V-te ＋ いません',
      groups: [
        { group: 'V1 (godan)', verb: '読[よ]みます', stem: '読[よ]んで', result: 'まだ読[よ]んでいません' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べて', result: 'まだ食[た]べていません' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'して / 来[き]て', result: 'まだしていません / まだ来[き]ていません' }
      ],
      variants: [
        { use: 'Jawaban singkat', ja: 'A：もう宿題[しゅくだい]をしましたか。B：いいえ、まだです。', translation: 'A: Apakah kamu sudah mengerjakan PR? B: Belum.' },
        { use: 'Pasangan もう (G102)', ja: 'もう宿題[しゅくだい]をしました。', translation: 'Saya sudah mengerjakan PR.' },
        { use: 'Tanya', ja: 'まだご飯[はん]を食[た]べていませんか。', translation: 'Apakah kamu belum makan?' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai まだ dengan ません biasa untuk “belum selesai”. まだ宿題[しゅくだい]をしません terdengar seperti “saya belum akan mengerjakan PR” — maksudnya beda. “Belum selesai” selalu まだ〜ていません. Dan jangan memakai まだ untuk hal yang memang tidak direncanakan: まだテレビを見[み]ていません aneh kalau memang tidak ada rencana menonton.'
    },
    examples: {
      heading: 'Tiga situasi “belum”.',
      sentence: { label: '1 · Kalimat tunggal — PR belum dikerjakan', ja: 'まだ宿題[しゅくだい]をしていません。', translation: 'Saya belum mengerjakan PR.' },
      dialogue: {
        label: '2 · Dialog — ditanya sudah atau belum',
        turns: [
          { ja: 'A：もう昼[ひる]ご飯[はん]を食[た]べましたか。', translation: 'Apakah kamu sudah makan siang?' },
          { ja: 'B：いいえ、まだ食[た]べていません。', translation: 'Belum, saya belum makan.' }
        ],
        note: 'Pasangan tetapnya: もう〜ました (sudah) vs まだ〜ていません (belum). Pertanyaan memakai もう, jawaban negatif memakai まだ.'
      },
      reading: { label: '3 · Bacaan singkat — pagi yang sibuk', ja: '今[いま]、朝[あさ]8時[じ]です。私[わたし]はまだ朝[あさ]ご飯[はん]を食[た]べていません。まだ歯[は]を磨[みが]いていません。でも、もう起[お]きました。', translation: 'Sekarang jam 8 pagi. Saya belum sarapan. Saya belum menggosok gigi. Tetapi saya sudah bangun. Dua “belum”, satu “sudah”.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Apakah kegiatan itu direncanakan atau seharusnya sudah dilakukan?',
        'Apakah kegiatan itu belum selesai sampai sekarang?',
        'Taruh まだ di depan, ubah kata kerja ke bentuk te, tambah いません.',
        'Periksa: kalau memang tidak ada rencana melakukannya sama sekali, pakai ていません biasa (G099) — tanpa まだ.'
      ],
      borderlineTitle: 'Kasus batas: belum vs tidak sedang',
      borderline: 'まだ宿題[しゅくだい]をしていません (belum mengerjakan PR) vs 宿題[しゅくだい]をしていません (tidak sedang mengerjakan PR). Yang pertama menegaskan PR itu ada dan menunggu dikerjakan; yang kedua hanya menyangkal kegiatan saat ini — mungkin PR sudah selesai, mungkin memang tidak ada PR. Kata まだ yang membawa nuansa “menunggu”.'
    },
    comparison: {
      heading: 'まだ〜ていません vs 〜ていません — belum vs tidak sedang.', leftLabel: 'まだ宿題[しゅくだい]をしていません。', rightLabel: '宿題[しゅくだい]をしていません。',
      rows: [
        { aspect: 'Makna', left: 'Belum — ada rencana, belum selesai', right: 'Tidak sedang — hanya menyangkal saat ini' },
        { aspect: 'Harapan', left: 'Akan / seharusnya dilakukan', right: 'Tidak ada harapan khusus' },
        { aspect: 'Jawaban untuk もう〜ましたか', left: 'いいえ、まだ〜ていません。', right: 'Kurang cocok — tidak menjawab “sudah atau belum”' }
      ],
      note: 'Pasangan positifnya adalah もう〜ました (G102): もう宿題[しゅくだい]をしました — “sudah mengerjakan PR”. もう dan まだ adalah pasangan tetap: sudah vs belum.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: 'まだ宿題[しゅくだい]をしません。', right: 'まだ宿題[しゅくだい]をしていません。', reason: '“Belum selesai” memakai まだ〜ていません, bukan まだ〜ません.' },
        { wrong: '宿題[しゅくだい]をしていません（jawaban untuk “もう宿題[しゅくだい]をしましたか”）。', right: 'まだ宿題[しゅくだい]をしていません。', reason: 'Pertanyaan “sudah atau belum” dijawab dengan まだ — tanpa まだ, jawabannya tidak lengkap.' },
        { wrong: 'まだテレビを見[み]ていません（padahal memang tidak berencana menonton）。', right: 'テレビを見[み]ていません。', reason: 'まだ hanya untuk hal yang direncanakan atau diharapkan — kalau memang tidak ada rencana, pakai ていません biasa (G099).' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'まだ〜ていません = belum selesai: まだ ＋ bentuk te ＋ いません.',
        'まだ menandai ada rencana atau harapan — kegiatan itu menunggu dilakukan.',
        'Pasangannya: もう〜ました (sudah, G102). Lawan bicaranya: ていません biasa (G099).'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan bahwa kamu belum makan siang.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai satu kata “belum” untuk semuanya: “Saya belum makan.” Bahasa Jepang membedakan: まだ〜ていません untuk “belum selesai” (ada rencana), sedangkan ていません saja hanya “tidak sedang”. Kata まだ tidak boleh dihilangkan kalau maksudnya “belum”.',
  meaning: 'まだ〜ていません menyatakan suatu kegiatan yang seharusnya atau rencananya sudah dilakukan, tetapi sampai sekarang belum selesai. まだ宿題[しゅくだい]をしていません berarti “saya belum mengerjakan PR” — PR itu ada, menunggu, dan belum dikerjakan.\n\nPola ini adalah negatif ている (G099) yang ditambah まだ. Tanpa まだ, 宿題[しゅくだい]をしていません hanya berarti “tidak sedang mengerjakan PR” — mungkin PR sudah selesai, mungkin memang tidak ada PR. Kata まだ yang menambahkan nuansa “belum”: ada harapan bahwa kegiatan itu akan dilakukan.\n\nPasangan tetap pola ini adalah もう〜ました (G102). Pertanyaan もう宿題[しゅくだい]をしましたか (“sudah mengerjakan PR?”) dijawab ya dengan もうしました, dan dijawab belum dengan いいえ、まだしていません. Jawaban singkatnya cukup まだです — “belum”.',
  visual: { kind: 'formation', caption: 'まだ di depan, ていません di belakang — “belum” membungkus keduanya.', items: [
    { label: 'BELUM', form: 'まだ', description: 'menandai ada rencana yang menunggu' },
    { label: 'BENTUK TE', form: '食[た]べて', description: 'dari 食[た]べます' },
    { label: 'BELUM SELESAI', form: 'まだ食[た]べていません', description: 'belum makan sampai sekarang' }
  ] },
  decisions: { steps: [
    'Tanyakan: apakah kegiatan ini direncanakan atau seharusnya dilakukan?',
    'Apakah kegiatan itu belum selesai sampai sekarang?',
    'Taruh まだ di depan, bentuk te + いません di belakang.',
    'Periksa: kalau tidak ada rencana sama sekali, buang まだ (G099).'
  ], borderline: { situation: 'Ibu bertanya apakah kamu sudah makan siang. Kamu belum makan, tetapi akan makan sebentar lagi.', choice: 'まだ食[た]べていません。', reason: 'Makan siang itu direncanakan dan belum terjadi — まだ〜ていません. 食[た]べていません saja tidak menyampaikan “belum”.' } },
  comparison: { title: 'Belum vs tidak sedang', leftLabel: 'まだ宿題[しゅくだい]をしていません。', rightLabel: '宿題[しゅくだい]をしていません。', rows: [
    { aspect: 'Isi utama', left: 'Belum mengerjakan PR.', right: 'Tidak sedang mengerjakan PR.' },
    { aspect: 'Harapan', left: 'PR menunggu dikerjakan.', right: 'Tidak ada harapan khusus.' },
    { aspect: 'Kata kunci', left: 'まだ.', right: 'Tanpa まだ.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Ibu bertanya apakah kamu sudah sarapan. Kamu belum sarapan.', ja: 'まだ朝[あさ]ご飯[はん]を食[た]べていません。', translation: 'Saya belum sarapan.', note: 'まだ〜ていません: sarapan direncanakan tetapi belum terjadi.' },
    { kind: 'dialogue', context: 'Teman bertanya apakah kamu sudah mengerjakan PR.', ja: 'A：もう宿題[しゅくだい]をしましたか。\nB：いいえ、まだしていません。', translation: 'A: Apakah kamu sudah mengerjakan PR?\nB: Belum, saya belum mengerjakannya.', note: 'Pertanyaan memakai もう〜ました; jawaban negatif memakai まだ〜ていません.' },
    { kind: 'reading', context: 'Kamu menulis apa saja yang belum kamu lakukan pagi ini.', ja: '私[わたし]はまだ歯[は]を磨[みが]いていません。まだ顔[かお]を洗[あら]っていません。でも、もう起[お]きました。', translation: 'Saya belum menggosok gigi. Saya belum mencuci muka. Tetapi saya sudah bangun.', note: 'Dua “belum” (まだ〜ていません) dan satu “sudah” (もう〜ました) dalam satu bacaan.' }
  ],
  production: { prompt: 'Ibu bertanya apakah kamu sudah makan siang. Jawab bahwa kamu belum makan siang.', given: ['まだ — belum', '昼[ひる]ご飯[はん]を食[た]べます — makan siang', 'いいえ — tidak'], rubric: ['まだ ada di awal kalimat.', 'Kata kerja memakai bentuk te + いません.', 'Jawaban diawali いいえ.'], sample: 'いいえ、まだ昼[ひる]ご飯[はん]を食[た]べていません。', translation: 'Belum, saya belum makan siang.', note: 'Jangan memakai 食[た]べません — “belum selesai” selalu まだ〜ていません.' },
  questions: [
    { prompt: 'Ibu bertanya apakah kamu sudah sarapan. Kamu belum sarapan. Pilih jawabanmu.', stem: '', options: ['朝[あさ]ご飯[はん]を食[た]べていません。', 'まだ朝[あさ]ご飯[はん]を食[た]べていません。', 'もう朝[あさ]ご飯[はん]を食[た]べました。', '朝[あさ]ご飯[はん]を食[た]べません。'], answer: 1, feedback: ['Tanpa まだ, ini hanya “tidak sedang sarapan” — tidak menjawab “sudah atau belum”.', 'Tepat. まだ〜ていません menyatakan belum sarapan.', 'もう〜ました berarti sudah sarapan — berlawanan dengan maksud.', '食[た]べません berarti tidak sarapan (umum) — bukan “belum”.'] },
    { prompt: 'Apa yang dipastikan oleh kalimat berikut?', stem: 'まだ宿題[しゅくだい]をしていません。', options: ['Pembicara tidak punya PR.', 'Pembicara sudah selesai mengerjakan PR.', 'Pembicara punya PR tetapi belum mengerjakannya.', 'Pembicara tidak akan mengerjakan PR.'], answer: 2, feedback: ['まだ menandai PR itu ada dan menunggu.', 'まだ〜ていません berarti belum selesai — bukan sudah selesai.', 'Tepat. まだ〜ていません: PR ada, tetapi belum dikerjakan.', 'Kalimat ini tidak menyatakan penolakan — hanya “belum”.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: 'まだ宿題[しゅくだい]をしません。', options: ['まだ宿題[しゅくだい]をしていません。', 'まだ宿題[しゅくだい]をします。', '宿題[しゅくだい]をしていません。', 'もう宿題[しゅくだい]をしました。'], answer: 0, feedback: ['Tepat. “Belum selesai” memakai まだ〜ていません.', 'します berarti akan mengerjakan — bukan “belum mengerjakan”.', 'Tanpa まだ, nuansa “belum” hilang.', 'もう〜ました berarti sudah — berlawanan dengan maksud.'] },
    { prompt: 'Lengkapi jawaban untuk pertanyaan “Apakah kamu sudah makan?” — orang itu belum makan.', stem: 'いいえ、まだ食[た]べ＿＿。', options: ['ません', 'ています', 'ていません', 'ました'], answer: 2, feedback: ['食[た]べません berarti tidak makan (umum) — bukan “belum”.', '食[た]べています berarti sedang makan — berlawanan dengan いいえ.', 'Tepat. まだ食[た]べていません = belum makan.', '食[た]べました berarti sudah makan — berlawanan dengan maksud.'] }
  ],
  formation: { steps: [{ from: '食[た]べます', to: '食[た]べて → まだ食[た]べていません。', note: 'Taruh まだ di depan, ubah ke bentuk te, tambah いません.' }], rows: [
    { base: '読[よ]みます', formed: 'まだ読[よ]んでいません。', note: '読[よ]んで + いません.' },
    { base: '食[た]べます', formed: 'まだ食[た]べていません。', note: '食[た]べて + いません.' },
    { base: 'します', formed: 'まだしていません。', note: 'して + いません.' },
    { base: '来[き]ます', formed: 'まだ来[き]ていません。', note: '来[き]て + いません.' }
  ], note: 'まだ selalu di depan. Jawaban singkat untuk “sudah atau belum” cukup: まだです.' },
  mistakes: [
    { wrong: 'まだ宿題[しゅくだい]をしません。', right: 'まだ宿題[しゅくだい]をしていません。', reason: '“Belum selesai” memakai まだ〜ていません, bukan まだ〜ません.' },
    { wrong: '宿題[しゅくだい]をしていません（jawaban untuk “もう宿題[しゅくだい]をしましたか”）。', right: 'まだ宿題[しゅくだい]をしていません。', reason: 'Pertanyaan “sudah atau belum” dijawab dengan まだ — tanpa まだ, jawabannya tidak lengkap.' }
  ]
};
