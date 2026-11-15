export default {
  id: 'G102',
  title: 'Sudah melakukan dengan もうVました',
  heading: '“Sudah...” — pekerjaan yang selesai.',
  definition: 'もう + Vました berarti “sudah (melakukan)”: kegiatan itu sudah selesai sebelum sekarang. もう menambahkan nuansa “sudah” pada bentuk lampau biasa, dan menjadi pasangan tetap dari まだ〜ていません (G101).',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: 'もう', label: 'SUDAH', note: '“sudah” — menegaskan selesai' },
      { form: 'しました', label: 'BENTUK LAMPAU', note: 'します → しました' },
      { form: '（今[いま]より前[まえ]）', label: 'SEBELUM SEKARANG', note: 'kegiatan selesai sebelum saat ini' }
    ],
    caption: 'もう宿題[しゅくだい]をしました。 — “Saya sudah mengerjakan PR.”',
    example: { ja: 'もう昼[ひる]ご飯[はん]を食[た]べました。', translation: 'Saya sudah makan siang. Makan itu selesai sebelum sekarang.' }
  },
  verbPages: {
    formation: {
      heading: 'もう di depan, ました di belakang.', pattern: 'もう ＋ V-ました',
      groups: [
        { group: 'V1 (godan)', verb: '読[よ]みます', stem: '読[よ]みました', result: 'もう読[よ]みました' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べました', result: 'もう食[た]べました' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'しました / 来[き]ました', result: 'もうしました / もう来[き]ました' }
      ],
      variants: [
        { use: 'Pasangan まだ (G101)', ja: 'いいえ、まだしていません。', translation: 'Belum, saya belum mengerjakannya.' },
        { use: 'Tanya', ja: 'もう宿題[しゅくだい]をしましたか。', translation: 'Apakah kamu sudah mengerjakan PR?' },
        { use: 'Jawaban singkat', ja: 'はい、もうしました。', translation: 'Ya, sudah.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai もう dengan bentuk ます untuk “sudah”. もう宿題[しゅくだい]をします berarti “saya akan segera mengerjakan PR” — maksudnya beda. “Sudah selesai” selalu もう〜ました. Dan jangan memakai もう untuk kegiatan yang baru direncanakan: もう行[い]きます aneh kalau keberangkatannya masih besok.'
    },
    examples: {
      heading: 'Tiga situasi “sudah”.',
      sentence: { label: '1 · Kalimat tunggal — selesai', ja: 'もう宿題[しゅくだい]をしました。', translation: 'Saya sudah mengerjakan PR.' },
      dialogue: {
        label: '2 · Dialog — ditanya sudah atau belum',
        turns: [
          { ja: 'A：もう昼[ひる]ご飯[はん]を食[た]べましたか。', translation: 'Apakah kamu sudah makan siang?' },
          { ja: 'B：はい、もう食[た]べました。', translation: 'Ya, sudah makan.' }
        ],
        note: 'Pertanyaan “sudah atau belum” memakai もう〜ましたか; jawaban ya memakai もう〜ました, jawaban belum memakai まだ〜ていません (G101).'
      },
      reading: { label: '3 · Bacaan singkat — pagi yang selesai', ja: '今[いま]、朝[あさ]8時[じ]です。私[わたし]はもう起[お]きました。もう顔[かお]を洗[あら]いました。もう朝[あさ]ご飯[はん]を食[た]べました。でも、まだ宿題[しゅくだい]をしていません。', translation: 'Sekarang jam 8 pagi. Saya sudah bangun. Sudah mencuci muka. Sudah sarapan. Tetapi saya belum mengerjakan PR. Tiga “sudah”, satu “belum”.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Apakah kegiatan itu sudah selesai sebelum sekarang?',
        'Ubah kata kerjanya ke bentuk lampau ました.',
        'Taruh もう di depan untuk menegaskan “sudah”.',
        'Periksa: kalau kegiatan itu belum selesai, jawabannya まだ〜ていません (G101) — bukan もう〜ました.'
      ],
      borderlineTitle: 'Kasus batas: もう〜ました vs 〜ました saja',
      borderline: '宿題[しゅくだい]をしました (saya mengerjakan PR) vs もう宿題[しゅくだい]をしました (saya sudah mengerjakan PR). Keduanya benar dan sama-sama lampau. もう menambahkan penekanan “sudah (selesai sebelum sekarang)” — penting saat menjawab pertanyaan “sudah atau belum”, atau saat melaporkan bahwa sesuatu sudah beres. Tanpa pertanyaan seperti itu, ました saja sudah cukup.'
    },
    comparison: {
      heading: 'もう〜ました vs まだ〜ていません — sudah vs belum.', leftLabel: 'もう宿題[しゅくだい]をしました。', rightLabel: 'まだ宿題[しゅくだい]をしていません。',
      rows: [
        { aspect: 'Makna', left: 'Sudah selesai', right: 'Belum selesai' },
        { aspect: 'Kata kunci', left: 'もう', right: 'まだ' },
        { aspect: 'Bentuk', left: 'V-ました', right: 'V-te ＋ いません' }
      ],
      note: 'Pasangan pertanyaan tetapnya: もう〜ましたか — “sudah ...?”. Jawaban ya: はい、もう〜ました. Jawaban belum: いいえ、まだ〜ていません. Satu pertanyaan, dua jawaban yang saling melengkapi.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: 'もう宿題[しゅくだい]をします。', right: 'もう宿題[しゅくだい]をしました。', reason: '“Sudah selesai” memakai ました; します berarti akan mengerjakan.' },
        { wrong: 'もう宿題[しゅくだい]をしていません。', right: 'まだ宿題[しゅくだい]をしていません。', reason: 'もう dan ていません bertabrakan: “belum” memakai まだ, bukan もう.' },
        { wrong: '宿題[しゅくだい]をしましたか（maksudnya menanyakan “sudah atau belum”）。', right: 'もう宿題[しゅくだい]をしましたか。', reason: 'Tanpa もう, pertanyaannya hanya “apakah mengerjakan PR (lampau)”; もう yang menandai “sudah atau belum”.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'もう〜ました = sudah selesai: もう ＋ bentuk lampau.',
        'Pasangannya: まだ〜ていません (belum, G101).',
        'もう menegaskan “sudah” — penting untuk pertanyaan “sudah atau belum”.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan bahwa kamu sudah makan siang.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai kata “sudah” di depan kata kerja: “Saya sudah makan.” Bahasa Jepang memakai もう di depan bentuk lampau: もう食[た]べました. Tanpa もう, 食[た]べました hanya berarti “makan (lampau)” — penekanan “sudah”-nya hilang.',
  meaning: 'もう〜ました menyatakan kegiatan yang sudah selesai sebelum sekarang. もう宿題[しゅくだい]をしました berarti “saya sudah mengerjakan PR” — PR itu selesai, tidak lagi menunggu. もう menambahkan penekanan “sudah” pada bentuk lampau biasa.\n\nPola ini hidup berpasangan dengan まだ〜ていません (G101). Pertanyaan もう宿題[しゅくだい]をしましたか (“sudah mengerjakan PR?”) hanya punya dua jawaban yang wajar: はい、もうしました atau いいえ、まだしていません. Menguasai pasangan ini berarti menguasai percakapan sehari-hari tentang tugas dan jadwal.\n\nHati-hati dengan dua kesalahan umum. Pertama, もう tidak boleh dipasangkan dengan bentuk ます: もう宿題[しゅくだい]をします berarti “saya akan segera mengerjakan PR”, bukan “sudah”. Kedua, もう tidak boleh dipasangkan dengan ていません — “belum” memakai まだ, bukan もう.',
  visual: { kind: 'formation', caption: 'もう di depan, ました di belakang — “sudah” membungkus keduanya.', items: [
    { label: 'SUDAH', form: 'もう', description: 'menegaskan selesai sebelum sekarang' },
    { label: 'BENTUK LAMPAU', form: 'しました', description: 'dari します' },
    { label: 'SUDAH SELESAI', form: 'もうしました', description: 'sudah mengerjakan' }
  ] },
  decisions: { steps: [
    'Tanyakan: apakah kegiatan ini sudah selesai sebelum sekarang?',
    'Ubah kata kerjanya ke bentuk lampau ました.',
    'Taruh もう di depan.',
    'Periksa: kalau belum selesai, pakai まだ〜ていません (G101).'
  ], borderline: { situation: 'Ibu bertanya apakah kamu sudah makan siang. Kamu sudah makan siang tadi.', choice: 'はい、もう食[た]べました。', reason: 'Kegiatan sudah selesai sebelum sekarang — もう〜ました. Jawaban tanpa もう tetap benar, tetapi kurang menegaskan “sudah”.' } },
  comparison: { title: 'Sudah vs belum', leftLabel: 'もう宿題[しゅくだい]をしました。', rightLabel: 'まだ宿題[しゅくだい]をしていません。', rows: [
    { aspect: 'Isi utama', left: 'Sudah mengerjakan PR.', right: 'Belum mengerjakan PR.' },
    { aspect: 'Kata kunci', left: 'もう.', right: 'まだ.' },
    { aspect: 'Bentuk', left: 'V-ました.', right: 'V-te ＋ いません.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Ibu bertanya apakah kamu sudah sarapan. Kamu sudah sarapan.', ja: 'もう朝[あさ]ご飯[はん]を食[た]べました。', translation: 'Saya sudah sarapan.', note: 'もう〜ました: sarapan sudah selesai sebelum sekarang.' },
    { kind: 'dialogue', context: 'Teman bertanya apakah kamu sudah mengerjakan PR.', ja: 'A：もう宿題[しゅくだい]をしましたか。\nB：はい、もうしました。', translation: 'A: Apakah kamu sudah mengerjakan PR?\nB: Ya, sudah.', note: 'Jawaban ya memakai もう〜ました; jawaban belum memakai まだ〜ていません (G101).' },
    { kind: 'reading', context: 'Kamu menulis apa saja yang sudah kamu lakukan pagi ini.', ja: '私[わたし]はもう起[お]きました。もう歯[は]を磨[みが]きました。もう朝[あさ]ご飯[はん]を食[た]べました。', translation: 'Saya sudah bangun. Sudah menggosok gigi. Sudah sarapan.', note: 'Tiga kegiatan, semuanya sudah selesai — semuanya memakai もう〜ました.' }
  ],
  production: { prompt: 'Ibu bertanya apakah kamu sudah makan siang. Jawab bahwa kamu sudah makan siang.', given: ['もう — sudah', '昼[ひる]ご飯[はん]を食[た]べます — makan siang', 'はい — ya'], rubric: ['もう ada di awal kalimat.', 'Kata kerja memakai bentuk lampau ました.', 'Jawaban diawali はい.'], sample: 'はい、もう昼[ひる]ご飯[はん]を食[た]べました。', translation: 'Ya, saya sudah makan siang.', note: 'Jangan memakai 食[た]べます — “sudah selesai” selalu ました.' },
  questions: [
    { prompt: 'Ibu bertanya apakah kamu sudah sarapan. Kamu sudah sarapan. Pilih jawabanmu.', stem: '', options: ['朝[あさ]ご飯[はん]を食[た]べます。', 'もう朝[あさ]ご飯[はん]を食[た]べました。', 'まだ朝[あさ]ご飯[はん]を食[た]べていません。', '朝[あさ]ご飯[はん]を食[た]べていません。'], answer: 1, feedback: ['食[た]べます berarti akan sarapan — bukan “sudah”.', 'Tepat. もう〜ました menyatakan sudah sarapan.', 'まだ〜ていません berarti belum sarapan — berlawanan dengan maksud.', 'Tanpa まだ, ini hanya “tidak sedang sarapan” — tidak menjawab “sudah atau belum”.'] },
    { prompt: 'Apa yang dipastikan oleh kalimat berikut?', stem: 'もう宿題[しゅくだい]をしました。', options: ['Pembicara akan mengerjakan PR.', 'Pembicara sedang mengerjakan PR.', 'Pembicara sudah selesai mengerjakan PR.', 'Pembicara belum mengerjakan PR.'], answer: 2, feedback: ['Bentuk ました menandai lampau — bukan rencana.', 'ています yang menandai “sedang” tidak ada di kalimat ini.', 'Tepat. もう〜ました: PR sudah selesai sebelum sekarang.', '“Belum” memakai まだ〜ていません (G101).'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: 'もう宿題[しゅくだい]をします。', options: ['もう宿題[しゅくだい]をしました。', 'もう宿題[しゅくだい]をしています。', 'まだ宿題[しゅくだい]をしていません。', '宿題[しゅくだい]をしません。'], answer: 0, feedback: ['Tepat. “Sudah selesai” memakai もう〜ました.', 'しています berarti sedang mengerjakan — bukan “sudah selesai”.', 'まだ〜ていません berarti belum — berlawanan dengan maksud.', 'しません berarti tidak mengerjakan — berlawanan dengan maksud.'] },
    { prompt: 'Lengkapi jawaban untuk pertanyaan “Apakah kamu sudah makan?” — orang itu sudah makan.', stem: 'はい、もう食[た]べ＿＿。', options: ['ます', 'ました', 'ています', 'ていません'], answer: 1, feedback: ['食[た]べます berarti akan makan — bukan “sudah”.', 'Tepat. もう食[た]べました = sudah makan.', '食[た]べています berarti sedang makan — bukan “sudah selesai”.', '食[た]べていません berarti tidak sedang makan — berlawanan dengan はい.'] }
  ],
  formation: { steps: [{ from: '食[た]べます', to: '食[た]べました → もう食[た]べました。', note: 'Ubah ke bentuk lampau, taruh もう di depan.' }], rows: [
    { base: '読[よ]みます', formed: 'もう読[よ]みました。', note: 'Bentuk lampaunya 読[よ]みました.' },
    { base: '食[た]べます', formed: 'もう食[た]べました。', note: 'Bentuk lampaunya 食[た]べました.' },
    { base: 'します', formed: 'もうしました。', note: 'Bentuk lampaunya しました.' },
    { base: '来[き]ます', formed: 'もう来[き]ました。', note: 'Bentuk lampaunya 来[き]ました.' }
  ], note: 'もう selalu di depan. Jawaban singkat untuk “sudah atau belum” cukup: もうしました / まだです.' },
  mistakes: [
    { wrong: 'もう宿題[しゅくだい]をします。', right: 'もう宿題[しゅくだい]をしました。', reason: '“Sudah selesai” memakai ました; します berarti akan mengerjakan.' },
    { wrong: 'もう宿題[しゅくだい]をしていません。', right: 'まだ宿題[しゅくだい]をしていません。', reason: 'もう dan ていません bertabrakan: “belum” memakai まだ, bukan もう.' }
  ]
};
