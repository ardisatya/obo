export default {
  id: 'G084',
  title: 'Menyatakan izin dengan Vてもいいです',
  heading: '“Boleh...” — menyatakan sesuatu diperbolehkan.',
  definition: 'Bahasa Indonesia memakai “boleh” untuk menyatakan izin. Bahasa Jepang memakai bentuk te dari kata kerja ditambah もいいです: ここで写真[しゃしん]を撮[と]ってもいいです — “Boleh mengambil foto di sini.” Ini pernyataan tentang izin, bukan pertanyaan meminta izin (itu G085).',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '撮[と]って', label: 'BENTUK TE', note: '撮[と]ります → 撮[と]って (U12)' },
      { form: 'も', label: 'PENANDA IZIN', note: 'も di sini bermakna “meskipun dilakukan, ...”' },
      { form: 'いいです', label: 'BAGUS / BOLEH', note: 'いい = baik; “tidak apa-apa”' }
    ],
    caption: '撮[と]ってもいいです — “Boleh mengambil foto.” Pernyataan bahwa suatu tindakan diperbolehkan.',
    example: { ja: 'この本[ほん]は、家[いえ]に持[も]って帰[かえ]ってもいいです。', translation: 'Buku ini boleh dibawa pulang ke rumah.' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuk te, tempel もいいです.', pattern: 'V te-form ＋ もいいです',
      groups: [
        { group: 'V1 (godan)', verb: '座[すわ]ります', stem: '座[すわ]って', result: '座[すわ]ってもいいです' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べて', result: '食[た]べてもいいです' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'して / 来[き]て', result: 'してもいいです / 来[き]てもいいです' }
      ],
      variants: [
        { use: 'Pernyataan izin biasa', ja: 'ここで食[た]べてもいいです。', translation: 'Boleh makan di sini. (Negatifnya — “tidak boleh” — memakai てはいけません, G086)' },
        { use: 'Dengan tempat', ja: '教室[きょうしつ]で日本語[にほんご]を話[はな]してもいいです。', translation: 'Boleh berbicara bahasa Jepang di kelas.' },
        { use: 'Bentuk pertanyaan — bukan di sini', ja: 'ここで食[た]べてもいいですか。', translation: 'Bolehkah saya makan di sini? (G085 — meminta izin)' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai もいいです untuk menyatakan kewajiban atau larangan. “Harus makan” bukan 食[た]べてもいいです — itu wilayah G088. “Dilarang makan” bukan 食[た]べなくてもいいです — itu wilayah G086.'
    },
    examples: {
      heading: 'Tiga situasi menyatakan izin.',
      sentence: { label: '1 · Kalimat tunggal — di kelas', ja: '休[やす]み時間[じかん]に、教室[きょうしつ]で本[ほん]を読[よ]んでもいいです。', translation: 'Saat istirahat, boleh membaca buku di kelas.' },
      dialogue: {
        label: '2 · Dialog — guru menjelaskan aturan',
        turns: [
          { ja: 'A：先生[せんせい]、辞書[じしょ]を使[つか]ってもいいです。', translation: 'Bu/Pak Guru, boleh memakai kamus.' },
          { ja: 'B：はい、使[つか]ってもいいですよ。', translation: 'Ya, boleh dipakai.' }
        ],
        note: 'A di sini menyatakan aturan yang diketahuinya, lalu B mengonfirmasi. Kalau A belum tahu dan bertanya, bentuknya berubah menjadi 〜てもいいですか (G085).'
      },
      reading: { label: '3 · Bacaan singkat — aturan perpustakaan', ja: '図書館[としょかん]では、本[ほん]を読[よ]んでもいいです。ノートに書[か]いてもいいです。でも、大[おお]きい声[こえ]で話[はな]してはいけません。', translation: 'Di perpustakaan, boleh membaca buku. Boleh menulis di buku catatan. Tetapi dilarang berbicara dengan suara keras.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Kamu menyatakan suatu tindakan diperbolehkan? Kalau kamu bertanya apakah boleh → G085.',
        'Ambil bentuk te dari kata kerjanya (U12).',
        'Tempel もいいです di belakang bentuk te.',
        'Periksa: kalimatmu memberi izin, bukan memerintah atau melarang.'
      ],
      borderlineTitle: 'Kasus batas: menyatakan izin vs meminta izin',
      borderline: 'てもいいです menyatakan izin (“boleh”), sedangkan てもいいですか menanyakannya (“bolehkah saya...?”). 先生[せんせい]、辞書[じしょ]を使[つか]ってもいいです bisa terdengar seperti kamu memberitahu guru tentang aturan — aneh kalau kamulah yang belum tahu. Kalau kamu belum tahu aturannya, selalu pakai bentuk pertanyaan てもいいですか (G085).'
    },
    comparison: {
      heading: 'てもいいです vs なくてもいいです — boleh vs tidak wajib.', leftLabel: '〜てもいいです', rightLabel: '〜なくてもいいです',
      rows: [
        { aspect: 'Makna', left: 'Boleh melakukan — tindakan diperbolehkan', right: 'Tidak wajib melakukan — boleh tidak melakukan' },
        { aspect: 'Fokus', left: 'Izin untuk melakukan', right: 'Tidak ada kewajiban' },
        { aspect: 'Contoh', left: '今日[きょう]、学校[がっこう]へ行[い]ってもいいです。 boleh pergi ke sekolah hari ini', right: '今日[きょう]、学校[がっこう]へ行[い]かなくてもいいです。 tidak wajib pergi ke sekolah hari ini' }
      ],
      note: 'Keduanya sama-sama “boleh”, tetapi arahnya beda. てもいいです: melakukan itu boleh. なくてもいいです: tidak melakukan itu boleh — tidak ada keharusan.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '食[た]べもいいです。', right: '食[た]べてもいいです。', reason: 'もいいです menempel ke bentuk te, bukan ke masu stem. 食[た]べます → 食[た]べて → 食[た]べてもいいです.' },
        { wrong: '辞書[じしょ]を使[つか]ってもいいです（saat kamu bertanya kepada guru apakah boleh memakai kamus）。', right: '辞書[じしょ]を使[つか]ってもいいですか。', reason: 'Kalau kamu bertanya karena belum tahu, pakai bentuk pertanyaan G085. Bentuk pernyataan terdengar seperti kamu yang memberi izin.' },
        { wrong: '宿題[しゅくだい]をしなければなりません。と言[い]いたいのに、宿題[しゅくだい]をしてもいいです。', right: '宿題[しゅくだい]をしなければなりません。', reason: '“Harus” bukan “boleh”. Kewajiban memakai なければなりません (G088), bukan てもいいです.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        '〜てもいいです = “boleh melakukan”: bentuk te ＋ もいいです, untuk menyatakan izin.',
        'Bertanya apakah boleh memakai bentuk lain: 〜てもいいですか (G085).',
        '“Tidak wajib” bukan てもいいです, melainkan 〜なくてもいいです (G087); “harus” adalah 〜なければなりません (G088).'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Jelaskan dua aturan perpustakaan: boleh membaca buku di sana dan boleh menulis di buku catatan.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai satu kata “boleh” untuk izin. Bahasa Jepang menempelkan もいいです pada bentuk te kata kerja: “boleh makan” menjadi 食[た]べてもいいです. Perhatikan juga: bahasa Indonesia tidak membedakan “boleh” sebagai pernyataan dan “bolehkah” sebagai pertanyaan dengan jelas, sedangkan bahasa Jepang membedakannya lewat です dan ですか — てもいいです menyatakan, てもいいですか menanyakan (G085).',
  meaning: 'てもいいです menyatakan bahwa suatu tindakan diperbolehkan. Kata kerjanya diubah dulu ke bentuk te: 座[すわ]ります menjadi 座[すわ]って, lalu ditambah もいいです. Hasilnya adalah pernyataan tentang izin — guru, pengumuman, atau orang yang tahu aturannya yang biasa mengucapkan kalimat seperti ini.\n\nJangan memakai pola ini untuk bertanya. Kalau kamulah yang belum tahu apakah sesuatu boleh dilakukan, bentuk yang benar adalah てもいいですか (G085). Memakai bentuk pernyataan saat bertanya terdengar seperti kamu yang memberi izin kepada lawan bicaramu — aneh, terutama kepada guru.\n\nPola ini juga bukan cara menyatakan kewajiban atau larangan. “Harus” memakai なければなりません (G088), “dilarang” memakai てはいけません (G086), dan “tidak wajib” memakai なくてもいいです (G087). Keempatnya berakar pada bentuk te atau bentuk ない yang sama, tetapi ujung kalimatnya menentukan makna yang sangat berbeda.',
  visual: { kind: 'formation', caption: 'Ubah ke bentuk te dulu, baru tempel もいいです.', items: [
    { label: 'Bentuk sopan awal', form: '食[た]べます', description: 'Makan sebagai kegiatan.' },
    { label: 'Bentuk te', form: '食[た]べて', description: 'Bentuk penghubung dari U12.' },
    { label: 'Pernyataan izin', form: '食[た]べてもいいです', description: 'Boleh makan.' }
  ] },
  decisions: { steps: [
    'Tentukan apakah kamu menyatakan suatu tindakan diperbolehkan.',
    'Pastikan kamu memberi tahu aturan, bukan bertanya tentang aturan.',
    'Ambil bentuk te dari kata kerjanya.',
    'Tempel もいいです dan periksa bahwa kalimatmu memberi izin, bukan kewajiban.'
  ], borderline: { situation: 'Temanmu bertanya apakah boleh memakai kamus saat ujian. Kamu tahu aturannya: kamus boleh dipakai.', choice: '辞書[じしょ]を使[つか]ってもいいです。', reason: 'Kamu menyatakan aturan yang kamu ketahui, bukan bertanya. Karena yang bertanya adalah temanmu dan kamulah yang menjawab, bentuk pernyataanlah yang tepat.' } },
  comparison: { title: 'Menyatakan izin atau meminta izin', leftLabel: '使[つか]ってもいいです。', rightLabel: '使[つか]ってもいいですか。', rows: [
    { aspect: 'Isi utama', left: 'Boleh memakai (pernyataan).', right: 'Bolehkah saya memakai? (pertanyaan).' },
    { aspect: 'Siapa yang tahu aturan', left: 'Pembicara tahu dan memberitahu.', right: 'Pembicara belum tahu dan bertanya.' },
    { aspect: 'Jawaban yang diharapkan', left: 'Tidak perlu dijawab — ini pemberitahuan.', right: 'Ya / tidak — ini pertanyaan.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Guru menjelaskan apa yang boleh dilakukan saat istirahat.', ja: '休[やす]み時間[じかん]に、教室[きょうしつ]で本[ほん]を読[よ]んでもいいです。', translation: 'Saat istirahat, boleh membaca buku di kelas.', note: '読[よ]んでもいいです menyatakan membaca diperbolehkan. Waktu dan tempatnya disebut di awal.' },
    { kind: 'dialogue', context: 'Di kelas, seorang murid menjelaskan aturan kamus kepada temannya.', ja: 'A：先生[せんせい]、辞書[じしょ]を使[つか]ってもいいです。\nB：はい、使[つか]ってもいいですよ。', translation: 'A: Bu/Pak Guru, boleh memakai kamus.\nB: Ya, boleh dipakai.', note: 'A menyatakan aturan; B mengonfirmasi. Keduanya memakai bentuk pernyataan.' },
    { kind: 'reading', context: 'Kamu membaca aturan perpustakaan yang ditempel di dinding.', ja: '図書館[としょかん]では、本[ほん]を読[よ]んでもいいです。ノートに書[か]いてもいいです。でも、大[おお]きい声[こえ]で話[はな]してはいけません。', translation: 'Di perpustakaan, boleh membaca buku. Boleh menulis di buku catatan. Tetapi dilarang berbicara dengan suara keras.', note: 'Dua izin (てもいいです) dan satu larangan (てはいけません, G086) dalam satu peraturan.' }
  ],
  production: { prompt: 'Jelaskan dua aturan perpustakaan: boleh membaca buku di sana dan boleh menulis di buku catatan.', given: ['図書館[としょかん] — perpustakaan', '本[ほん]を読[よ]みます — membaca buku', '書[か]きます — menulis'], rubric: ['Kedua aturan memakai bentuk te ＋ もいいです.', 'Bentuk te dari 読[よ]みます dan 書[か]きます benar.', 'Tempatnya (perpustakaan) disebut dengan benar.'], sample: '図書館[としょかん]では、本[ほん]を読[よ]んでもいいです。ノートに書[か]いてもいいです。', translation: 'Di perpustakaan, boleh membaca buku. Boleh menulis di buku catatan.', note: 'Nilai apakah kedua kalimatmu menyatakan izin, bukan bertanya atau memerintah.' },
  questions: [
    { prompt: 'Guru menjelaskan aturan kelas kepada murid baru. Pilih kalimat yang menyatakan bahwa murid boleh memakai kamus.', stem: '', options: ['辞書[じしょ]を使[つか]ってもいいですか。', '辞書[じしょ]を使[つか]ってもいいです。', '辞書[じしょ]を使[つか]わなくてもいいです。', '辞書[じしょ]を使[つか]ってはいけません。'], answer: 1, feedback: ['Bentuk ini bertanya apakah boleh — guru yang bertanya kepada murid, bukan memberi tahu aturan.', 'Tepat. 使[つか]ってもいいです menyatakan memakai kamus diperbolehkan.', 'Bentuk ini menyatakan tidak wajib memakai kamus — bukan izin.', 'Bentuk ini melarang memakai kamus — kebalikan dari yang dimaksud.'] },
    { prompt: 'Apa yang dinyatakan oleh kalimat berikut?', stem: 'ここで写真[しゃしん]を撮[と]ってもいいです。', options: ['Mengambil foto di sini diperbolehkan.', 'Pembicara meminta izin mengambil foto di sini.', 'Mengambil foto di sini dilarang.', 'Pembicara harus mengambil foto di sini.'], answer: 0, feedback: ['Tepat. 撮[と]ってもいいです menyatakan izin.', 'Meminta izin memakai 〜てもいいですか (G085).', 'Larangan memakai 〜てはいけません (G086).', 'Kewajiban memakai 〜なければなりません (G088).'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '食[た]べもいいです。', options: ['食[た]べますもいいです。', '食[た]べてもいいです。', '食[た]べないもいいです。', '食[た]べるもいいです。'], answer: 1, feedback: ['もいいです tidak menempel ke bentuk ます.', 'Tepat. 食[た]べます menjadi bentuk te 食[た]べて, lalu ditambah もいいです.', 'もいいです tidak menempel ke bentuk ない pada pola ini.', 'もいいです tidak menempel ke bentuk kamus.'] },
    { prompt: 'Lihat situasi: Di papan pengumuman tertulis aturan kolam renang. Pilih kalimat yang menyatakan pengunjung boleh berenang sampai jam 5 sore.', stem: '', options: ['5時[じ]まで泳[およ]いではいけません。', '5時[じ]まで泳[およ]がなくてもいいです。', '5時[じ]まで泳[およ]いでもいいです。', '5時[じ]まで泳[およ]がなければなりません。'], answer: 2, feedback: ['Bentuk ini melarang berenang — kebalikan dari izin.', 'Bentuk ini menyatakan tidak wajib berenang — bukan izin.', 'Tepat. 泳[およ]いでもいいです menyatakan berenang diperbolehkan sampai jam 5.', 'Bentuk ini menyatakan wajib berenang — bukan izin.'] }
  ],
  formation: { steps: [{ from: '食[た]べます', to: '食[た]べて → 食[た]べてもいいです。', note: 'Ubah ke bentuk te (U12), lalu tempel もいいです.' }], rows: [
    { base: '座[すわ]ります', formed: '座[すわ]ってもいいです。', note: 'Bentuk te-nya 座[すわ]って.' },
    { base: '読[よ]みます', formed: '読[よ]んでもいいです。', note: 'Bentuk te-nya 読[よ]んで.' },
    { base: 'します', formed: 'してもいいです。', note: 'Bentuk te-nya して.' },
    { base: '来[き]ます', formed: '来[き]てもいいです。', note: 'Bentuk te-nya 来[き]て.' }
  ], note: 'Mulai dari bentuk te yang benar (U12); jangan menempelkan もいいです pada bentuk ます atau bentuk kamus.' },
  mistakes: [{ wrong: '食[た]べもいいです。', right: '食[た]べてもいいです。', reason: 'もいいです menempel ke bentuk te. 食[た]べます harus diubah dulu menjadi 食[た]べて.' }]
};
