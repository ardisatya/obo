export default {
  id: 'G088',
  title: 'Menyatakan kewajiban dengan Vなければなりません',
  heading: '“Harus...” — kewajiban yang tidak bisa dihindari.',
  definition: 'Bahasa Indonesia memakai “harus” untuk kewajiban. Bahasa Jepang memakai bentuk ない dari kata kerja, mengubah ない menjadi なければ, lalu menambah なりません: 行[い]かなければなりません — “Harus pergi.” Ini kewajiban formal di N5; bentuk percakapan yang lebih santai, ないといけません (G126, U19), dipelajari belakangan.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '行[い]かない', label: 'BENTUK ない', note: '行[い]きます → 行[い]かない' },
      { form: 'なければ', label: 'BENTUK BERSYARAT', note: 'ない → なければ — “kalau tidak...”' },
      { form: 'なりません', label: 'TIDAK MENJADI', note: 'ならない = tidak menjadi; “tidak boleh tidak”' }
    ],
    caption: '行[い]かなければなりません — “Harus pergi.” Secara harfiah: “kalau tidak pergi, tidak menjadi (tidak bisa).”',
    example: { ja: '明日[あした]は試験[しけん]ですから、早[はや]く起[お]きなければなりません。', translation: 'Besok ada ujian, jadi saya harus bangun pagi.' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuk ない, ubah ない menjadi なければ, tempel なりません.', pattern: 'V bentuk ない (tanpa ない) ＋ なければなりません',
      groups: [
        { group: 'V1 (godan)', verb: '行[い]きます', stem: '行[い]か', result: '行[い]かなければなりません' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べ', result: '食[た]べなければなりません' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'し / 来[こ]', result: 'しなければなりません / 来[こ]なければなりません' }
      ],
      variants: [
        { use: 'Dengan alasan', ja: '試験[しけん]ですから、勉強[べんきょう]しなければなりません。', translation: 'Karena ada ujian, saya harus belajar.' },
        { use: 'Dengan waktu', ja: '9時[じ]までに学校[がっこう]へ行[い]かなければなりません。', translation: 'Saya harus pergi ke sekolah sebelum jam 9.' },
        { use: 'Bentuk percakapan — bukan di sini', ja: '行[い]かないといけません。', translation: 'Harus pergi. (G126, U19 — bentuk yang lebih santai, maknanya sama)' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai なければなりません untuk menyatakan izin atau larangan. “Boleh pergi” bukan 行[い]かなければなりません — itu wilayah てもいいです (G084). “Dilarang pergi” juga bukan — itu wilayah てはいけません (G086).'
    },
    examples: {
      heading: 'Tiga situasi kewajiban.',
      sentence: { label: '1 · Kalimat tunggal — sebelum ujian', ja: '明日[あした]は試験[しけん]ですから、早[はや]く起[お]きなければなりません。', translation: 'Besok ada ujian, jadi saya harus bangun pagi.' },
      dialogue: {
        label: '2 · Dialog — jadwal besok',
        turns: [
          { ja: 'A：明日[あした]、学校[がっこう]へ行[い]かなければなりませんか。', translation: 'Besok, apakah saya harus pergi ke sekolah?' },
          { ja: 'B：はい、行[い]かなければなりません。', translation: 'Ya, harus pergi.' }
        ],
        note: 'Kewajiban juga bisa ditanyakan. Jawaban ya mengulang pola yang sama; jawaban tidak memakai pasangan bebasnya, なくてもいいです (G087).'
      },
      reading: { label: '3 · Bacaan singkat — hari seorang murid', ja: '私[わたし]は毎日[まいにち]、6時[じ]に起[お]きなければなりません。朝[あさ]ご飯[はん]を食[た]べなければなりません。8時[じ]までに学校[がっこう]へ行[い]かなければなりません。', translation: 'Saya setiap hari harus bangun jam 6. Harus makan pagi. Harus pergi ke sekolah sebelum jam 8.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Kamu menyatakan suatu kewajiban yang harus dilakukan? Kalau hanya izin → G084.',
        'Ambil bentuk ない dari kata kerjanya.',
        'Ubah ない menjadi なければ, lalu tempel なりません.',
        'Periksa: kalimatmu menuntut tindakan, bukan melarang atau membebaskan.'
      ],
      borderlineTitle: 'Kasus batas: kewajiban vs larangan',
      borderline: 'なければなりません menuntut tindakan (“harus pergi”), sedangkan てはいけません melarang tindakan (“dilarang pergi”). Keduanya aturan, tetapi arahnya berlawanan. Jangan memakai なければなりません untuk melarang: “dilarang merokok” adalah 吸[す]ってはいけません (G086), bukan 吸[す]わなければなりません — kalimat yang terakhir justru berarti “harus merokok”.'
    },
    comparison: {
      heading: 'なければなりません vs ないといけません — formal vs santai.', leftLabel: '〜なければなりません', rightLabel: '〜ないといけません',
      rows: [
        { aspect: 'Makna', left: 'Harus — kewajiban', right: 'Harus — kewajiban, makna sama' },
        { aspect: 'Nada', left: 'Formal, dipakai di tulisan dan situasi resmi', right: 'Lebih santai, dipakai dalam percakapan sehari-hari' },
        { aspect: 'Contoh', left: '行[い]かなければなりません。 harus pergi', right: '行[い]かないといけません。 harus pergi' }
      ],
      note: 'Maknanya sama persis — bedanya hanya nada. Di N5 bab ini, kuasai dulu bentuk formal なければなりません; bentuk santai ないといけません (G126) dipelajari di U19 dan jangan dicampur dulu.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '行[い]かないなりません。', right: '行[い]かなければなりません。', reason: 'ない harus berubah menjadi なければ sebelum なりません. 行[い]かない → 行[い]かなければ → 行[い]かなければなりません.' },
        { wrong: '行[い]かなければなりません（saat maksudmu “dilarang pergi”）。', right: '行[い]ってはいけません。', reason: '“Dilarang” memakai てはいけません (G086). なければなりません berarti “harus” — arahnya berlawanan.' },
        { wrong: '行[い]かなければいいです。', right: '行[い]かなければなりません。', reason: 'Ujung kewajiban adalah なりません, bukan いいです. なければ ＋ いいです tidak membentuk pola kewajiban.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        '〜なければなりません = “harus”: bentuk ない → なければ ＋ なりません.',
        'Pasangan bebasnya adalah 〜なくてもいいです (G087): harus vs tidak wajib.',
        'Bentuk santai dengan makna sama adalah 〜ないといけません (G126, U19) — jangan dicampur dulu di bab ini.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan dua kewajibanmu besok: harus bangun jam 6 dan harus pergi ke sekolah sebelum jam 8.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai satu kata “harus” sebelum kata kerja. Bahasa Jepang membangun kewajiban dari bentuk ない: 行[い]かない menjadi 行[い]かなければなりません. Secara harfiah polanya berarti “kalau tidak pergi, tidak menjadi” — kewajiban dinyatakan lewat bentuk bersyarat negatif, sesuatu yang tidak ada padanannya dalam bahasa Indonesia. Hafalkan ujungnya: なければなりません.',
  meaning: 'なければなりません menyatakan kewajiban: sesuatu harus dilakukan dan tidak bisa dihindari. Pembentukannya berawal dari bentuk ない — 行[い]きます menjadi 行[い]かない — lalu ない berubah menjadi なければ dan ditambah なりません. Langkah ない → なければ inilah yang paling sering terlewat oleh pemula.\n\nPola ini adalah pasangan berlawanan dari tidak wajib なくてもいいです (G087). なければなりません menuntut tindakan (“harus pergi”), なくてもいいです membebaskan dari tuntutan itu (“tidak wajib pergi”). Keduanya berakar pada bentuk ない yang sama, tetapi ujung kalimatnya menentukan apakah ada kewajiban atau tidak.\n\nAda satu bentuk lain dengan makna yang sama: ないといけません (G126, U19). Bedanya hanya nada — なければなりません lebih formal dan dipakai di tulisan serta situasi resmi, sedangkan ないといけません lebih santai dan dipakai dalam percakapan. Di bab ini, kuasai dulu bentuk formalnya; jangan mencampur keduanya dalam satu kalimat.',
  visual: { kind: 'formation', caption: 'Ubah ない menjadi なければ, baru tempel なりません.', items: [
    { label: 'Bentuk sopan awal', form: '行[い]きます', description: 'Pergi sebagai kegiatan.' },
    { label: 'Bentuk ない', form: '行[い]かない', description: 'Tidak pergi.' },
    { label: 'Kewajiban', form: '行[い]かなければなりません', description: 'Harus pergi.' }
  ] },
  decisions: { steps: [
    'Tentukan apakah kamu menyatakan suatu kewajiban.',
    'Pastikan maksudmu menuntut tindakan, bukan melarang.',
    'Ambil bentuk ない dari kata kerjanya.',
    'Ubah ない menjadi なければ, lalu tempel なりません.'
  ], borderline: { situation: 'Besok ada ujian jam 9. Temanmu bertanya apakah ia harus datang pagi-pagi.', choice: '9時[じ]までに学校[がっこう]へ行[い]かなければなりません。', reason: 'Ada kewajiban dengan batas waktu. Bentuk ini menuntut tindakan sebelum jam 9. Kalau tidak ada kewajiban, jawabannya memakai なくてもいいです (G087).' } },
  comparison: { title: 'Wajib atau tidak wajib', leftLabel: '行[い]かなければなりません。', rightLabel: '行[い]かなくてもいいです。', rows: [
    { aspect: 'Isi utama', left: 'Harus pergi.', right: 'Tidak wajib pergi.' },
    { aspect: 'Apakah boleh tidak pergi?', left: 'Tidak boleh — ada kewajiban.', right: 'Boleh — tidak ada kewajiban.' },
    { aspect: 'Akar bentuk', left: 'Bentuk ない → なければ.', right: 'Bentuk ない → なくて.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Besok ada ujian dan kamu menjelaskan jadwalmu.', ja: '明日[あした]は試験[しけん]ですから、早[はや]く起[お]きなければなりません。', translation: 'Besok ada ujian, jadi saya harus bangun pagi.', note: '起[お]きなければなりません menyatakan kewajiban bangun pagi karena ada ujian.' },
    { kind: 'dialogue', context: 'Seorang murid bertanya tentang jadwal besok.', ja: 'A：明日[あした]、学校[がっこう]へ行[い]かなければなりませんか。\nB：はい、行[い]かなければなりません。', translation: 'A: Besok, apakah saya harus pergi ke sekolah?\nB: Ya, harus pergi.', note: 'Kewajiban bisa ditanyakan; jawaban ya mengulang pola yang sama.' },
    { kind: 'reading', context: 'Kamu menulis rutinitas harianmu di buku catatan.', ja: '私[わたし]は毎日[まいにち]、6時[じ]に起[お]きなければなりません。朝[あさ]ご飯[はん]を食[た]べなければなりません。8時[じ]までに学校[がっこう]へ行[い]かなければなりません。', translation: 'Saya setiap hari harus bangun jam 6. Harus makan pagi. Harus pergi ke sekolah sebelum jam 8.', note: 'Tiga kewajiban berurutan, semuanya memakai なければなりません.' }
  ],
  production: { prompt: 'Katakan dua kewajibanmu besok: harus bangun jam 6 dan harus pergi ke sekolah sebelum jam 8.', given: ['6時[じ] — jam 6', '起[お]きます — bangun', '学校[がっこう]へ行[い]きます — pergi ke sekolah'], rubric: ['Kedua kalimat memakai bentuk ない → なければ ＋ なりません.', 'Bentuk ない dari 起[お]きます dan 行[い]きます benar.', 'Waktu (jam 6, sebelum jam 8) disebut dengan benar.'], sample: '明日[あした]、6時[じ]に起[お]きなければなりません。8時[じ]までに学校[がっこう]へ行[い]かなければなりません。', translation: 'Besok, saya harus bangun jam 6. Saya harus pergi ke sekolah sebelum jam 8.', note: 'Nilai apakah kedua kalimatmu menuntut tindakan, bukan sekadar menyatakan rencana.' },
  questions: [
    { prompt: 'Besok ada ujian jam 9 dan kamu harus datang sebelum jam 8. Pilih kalimat yang menyatakan kewajiban itu.', stem: '', options: ['明日[あした]、8時[じ]までに学校[がっこう]へ行[い]かなくてもいいです。', '明日[あした]、8時[じ]までに学校[がっこう]へ行[い]ってはいけません。', '明日[あした]、8時[じ]までに学校[がっこう]へ行[い]かなければなりません。', '明日[あした]、8時[じ]までに学校[がっこう]へ行[い]ってもいいです。'], answer: 2, feedback: ['Bentuk ini menyatakan tidak wajib — bukan kewajiban.', 'Bentuk ini melarang pergi — kebalikan dari kewajiban.', 'Tepat. 行[い]かなければなりません menyatakan harus pergi sebelum jam 8.', 'Bentuk ini menyatakan boleh pergi — bukan kewajiban.'] },
    { prompt: 'Apa yang dinyatakan oleh kalimat berikut?', stem: '毎日[まいにち]、6時[じ]に起[お]きなければなりません。', options: ['Pembicara boleh bangun jam 6.', 'Pembicara harus bangun jam 6 setiap hari.', 'Pembicara dilarang bangun jam 6.', 'Pembicara tidak wajib bangun jam 6.'], answer: 1, feedback: ['Izin memakai 〜てもいいです (G084).', 'Tepat. 起[お]きなければなりません menyatakan kewajiban bangun jam 6.', 'Larangan memakai 〜てはいけません (G086).', 'Tidak wajib memakai 〜なくてもいいです (G087).'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '行[い]かないなりません。', options: ['行[い]かなくてもいいです。', '行[い]かなければなりません。', '行[い]ってはいけません。', '行[い]ってもいいです。'], answer: 1, feedback: ['Bentuk ini menyatakan tidak wajib — bukan kewajiban yang dimaksud.', 'Tepat. ない harus berubah menjadi なければ: 行[い]かなければなりません.', 'Bentuk ini melarang pergi — bukan kewajiban.', 'Bentuk ini menyatakan boleh pergi — bukan kewajiban.'] },
    { prompt: 'Lihat situasi: Guru berkata kepada murid, “Besok ada ujian, jadi kalian harus belajar malam ini.” Pilih kalimat guru yang sesuai.', stem: '', options: ['今夜[こんや]、勉強[べんきょう]しなくてもいいです。', '今夜[こんや]、勉強[べんきょう]してはいけません。', '今夜[こんや]、勉強[べんきょう]してもいいです。', '今夜[こんや]、勉強[べんきょう]しなければなりません。'], answer: 3, feedback: ['Bentuk ini menyatakan tidak wajib belajar — kebalikan dari pesan guru.', 'Bentuk ini melarang belajar — kebalikan dari pesan guru.', 'Bentuk ini menyatakan boleh belajar — bukan kewajiban.', 'Tepat. しなければなりません menyatakan murid harus belajar malam ini.'] }
  ],
  formation: { steps: [{ from: '行[い]きます', to: '行[い]かない → 行[い]かなければ → 行[い]かなければなりません。', note: 'Ubah ke bentuk ない, ubah ない menjadi なければ, lalu tempel なりません.' }], rows: [
    { base: '起[お]きます', formed: '起[お]きなければなりません。', note: 'Bentuk ない-nya 起[お]きない.' },
    { base: '食[た]べます', formed: '食[た]べなければなりません。', note: 'Bentuk ない-nya 食[た]べない.' },
    { base: 'します', formed: 'しなければなりません。', note: 'Bentuk ない-nya しない.' },
    { base: '来[き]ます', formed: '来[こ]なければなりません。', note: 'Bentuk ない-nya 来[こ]ない.' }
  ], note: 'Langkah kuncinya adalah ない → なければ; tanpa perubahan ini polanya tidak terbentuk.' },
  mistakes: [{ wrong: '行[い]かないなりません。', right: '行[い]かなければなりません。', reason: 'ない harus berubah menjadi なければ sebelum なりません. 行[い]かない → 行[い]かなければ → 行[い]かなければなりません.' }]
};
