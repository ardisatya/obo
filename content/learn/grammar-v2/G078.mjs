export default {
  id: 'G078',
  title: 'Menyebut contoh kegiatan: VたりVたりする',
  heading: 'Vたり、Vたりする — “kadang... kadang...”.',
  definition: 'Bahasa Indonesia menyebut contoh kegiatan dengan “kadang... kadang...” atau “misalnya...”. Bahasa Jepang memakai bentuk た + り untuk tiap contoh, lalu menutup dengan する: 本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします. Daftarnya contoh saja — masih ada kegiatan lain yang tidak disebut.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: 'Vた', label: 'BENTUK た', note: 'Tiap contoh memakai bentuk た (G073)' },
      { form: 'り', label: 'PENANDA CONTOH', note: 'Menempel pada tiap bentuk た' },
      { form: 'する', label: 'PENUTUP', note: 'Kata kerja terakhir: します (sopan) / する (kasual)' }
    ],
    caption: '本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします — “Saya kadang membaca buku, kadang menonton film (dan lain-lain).”',
    example: { ja: '休[やす]みの日[ひ]に、本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします。', translation: 'Di hari libur, saya kadang membaca buku, kadang menonton film.' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuk た + り, dua contoh, lalu する.', pattern: 'Vた ＋ り、Vた ＋ りする',
      groups: [
        { group: 'V1 + V1', verb: '読[よ]みます', stem: '読[よ]んだり', result: '読[よ]んだり、見[み]たりします' },
        { group: 'V2 + V1', verb: '食[た]べます', stem: '食[た]べたり', result: '食[た]べたり、飲[の]んだりします' },
        { group: 'V3 + V2', verb: 'します', stem: 'したり', result: 'したり、見[み]たりします' }
      ],
      variants: [
        { use: 'Tiga contoh', ja: '本[ほん]を読[よ]んだり、映画[えいが]を見[み]たり、音楽[おんがく]を聞[き]いたりします。', translation: 'Kadang membaca buku, kadang menonton film, kadang mendengarkan musik.' },
        { use: 'Penutup lampau', ja: '昨日[きのう]、本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりしました。', translation: 'Kemarin, saya kadang membaca buku, kadang menonton film.' },
        { use: 'Dengan keterangan waktu', ja: '日曜日[にちようび]、買[か]い物[もの]をしたり、料理[りょうり]を作[つく]ったりします。', translation: 'Hari Minggu, saya kadang berbelanja, kadang memasak.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai bentuk te atau bentuk ます sebelum り (× 読[よ]んでり, × 読[よ]みますり) dan jangan lupa penutup する — tanpa します, kalimatnya menggantung. Biasanya ada dua contoh atau lebih; satu contoh saja terasa belum lengkap.'
    },
    examples: {
      heading: 'Tiga situasi contoh kegiatan.',
      sentence: { label: '1 · Kalimat tunggal — hari libur', ja: '休[やす]みの日[ひ]に、本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします。', translation: 'Di hari libur, saya kadang membaca buku, kadang menonton film.' },
      dialogue: {
        label: '2 · Dialog — menanyakan kegiatan akhir pekan',
        turns: [
          { ja: 'A：週末[しゅうまつ]、何[なに]をしますか。', translation: 'Akhir pekan, kamu melakukan apa?' },
          { ja: 'B：本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします。', translation: 'Saya kadang membaca buku, kadang menonton film.' }
        ],
        note: 'Jawaban dengan たり memberi contoh, bukan daftar lengkap — masih ada kegiatan lain yang tidak disebut.'
      },
      reading: { label: '3 · Bacaan singkat — hari Minggu', ja: '日曜日[にちようび]、買[か]い物[もの]をしたり、料理[りょうり]を作[つく]ったりします。友達[ともだち]と話[はな]したり、写真[しゃしん]を撮[と]ったりします。', translation: 'Hari Minggu, saya kadang berbelanja, kadang memasak. Kadang berbincang dengan teman, kadang mengambil foto.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan dua contoh kegiatan atau lebih — bukan seluruh daftar.',
        'Ubah tiap contoh ke bentuk た (G073).',
        'Tempelkan り pada tiap bentuk た; pisahkan dengan koma.',
        'Tutup dengan します (atau しました kalau sudah lampau).'
      ],
      borderlineTitle: 'Kasus batas: daftar contoh vs daftar lengkap',
      borderline: 'Kalimat 本[ほん]と映画[えいが]と音楽[おんがく]を買[か]いました memakai と untuk daftar lengkap: hanya tiga benda itu. Kalimat 本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします memakai たり untuk contoh: masih ada kegiatan lain yang tidak disebut. Kalau daftarnya sudah lengkap dan tertutup, jangan pakai たり; kalau hanya contoh, jangan pakai と.'
    },
    comparison: {
      heading: 'Vたり vs Vて、Vます — contoh vs urutan.', leftLabel: 'Vたり、Vたりする (G078)', rightLabel: 'Vて、Vます (G076)',
      rows: [
        { aspect: 'Daftar', left: 'Contoh saja — tidak lengkap', right: 'Urutan lengkap kegiatan yang terjadi' },
        { aspect: 'Urutan waktu', left: 'Tidak penting; kegiatannya bergantian', right: 'Penting; urutan kalimat = urutan kejadian' },
        { aspect: 'Contoh', left: '本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします。', right: '本[ほん]を読[よ]んで、映画[えいが]を見[み]ます。' }
      ],
      note: 'Kalimat たり menggambarkan kebiasaan yang isinya contoh; kalimat て menggambarkan satu rangkaian kejadian yang berurutan.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '本[ほん]を読[よ]んでり、映画[えいが]を見[み]たりします。', right: '本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします。', reason: 'り menempel pada bentuk た, bukan bentuk te.' },
        { wrong: '本[ほん]を読[よ]んだり、映画[えいが]を見[み]たり。', right: '本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします。', reason: 'Pola ini wajib ditutup dengan する / します; tanpa penutup, kalimatnya menggantung.' },
        { wrong: '本[ほん]を読[よ]みますり、映画[えいが]を見[み]ますりします。', right: '本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします。', reason: 'り tidak menempel pada bentuk ます; ubah dulu ke bentuk た.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vたり、Vたりする = menyebut contoh kegiatan: bentuk た + り, lalu tutup dengan する.',
        'Daftarnya contoh saja — masih ada kegiatan lain yang tidak disebut.',
        'Berbeda dengan Vて、Vます (G076) yang merangkai urutan lengkap dan berurutan.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan: di hari libur, kamu kadang membaca buku, kadang menonton film.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia menyebut contoh dengan “kadang... kadang...” atau “misalnya...” tanpa mengubah kata kerja. Bahasa Jepang mengubah tiap contoh ke bentuk lampau plain (Vた) lalu menambah り — meski kegiatannya kebiasaan, bukan kejadian lampau. Bentuk た di sini bukan penanda waktu, melainkan bahan baku pola たり.',
  meaning: 'VたりVたりする dipakai untuk menyebut contoh-contoh kegiatan. Polanya: tiap contoh diubah ke bentuk た (G073), ditempeli り, lalu ditutup dengan する — 本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします. Biasanya ada dua contoh atau lebih; tiga contoh juga umum.\n\nPesan terpenting pola ini adalah “daftarnya tidak lengkap”. Orang yang mendengar kalimat たり memahami bahwa masih ada kegiatan lain yang tidak disebut. Karena itu pola ini cocok untuk menjawab pertanyaan umum seperti “Akhir pekan kamu melakukan apa?” — jawabannya contoh, bukan laporan lengkap.\n\nJangan tertukar dengan Vて、Vます (G076). Pola て merangkai kegiatan yang benar-benar terjadi berurutan dalam satu rangkaian; pola たり memberi contoh kegiatan yang bergantian dari waktu ke waktu. Bentuk た di sini juga bukan penanda lampau: 休[やす]みの日[ひ]に読[よ]んだり memakai bentuk た walau membicarakan kebiasaan, bukan kemarin.',
  visual: { kind: 'formation', caption: 'Tiap contoh dalam bentuk た + り, lalu tutup dengan する.', items: [
    { label: 'Contoh pertama', form: '読[よ]んだり', description: 'Membaca — bentuk た + り.' },
    { label: 'Contoh kedua', form: '見[み]たり', description: 'Menonton — bentuk た + り.' },
    { label: 'Penutup', form: 'します', description: 'Menutup pola dengan sopan.' }
  ] },
  decisions: { steps: [
    'Tentukan apakah kamu menyebut contoh atau seluruh daftar kegiatan.',
    'Pilih dua contoh kegiatan atau lebih.',
    'Ubah tiap contoh ke bentuk た.',
    'Tempelkan り pada tiap contoh, lalu tutup dengan します.'
  ], borderline: { situation: 'Teman bertanya apa yang kamu lakukan di akhir pekan. Kamu membaca buku, menonton film, dan masih banyak kegiatan lain.', choice: '本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします。', reason: 'Dua kegiatan itu hanya contoh — masih ada kegiatan lain. Pola たり memberi isyarat itu; pola て justru berarti kedua kegiatan itu terjadi berurutan dalam satu rangkaian.' } },
  comparison: { title: 'Contoh kegiatan atau urutan kegiatan', leftLabel: '本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします。', rightLabel: '本[ほん]を読[よ]んで、映画[えいが]を見[み]ます。', rows: [
    { aspect: 'Isi utama', left: 'Kadang membaca, kadang menonton (dan lain-lain).', right: 'Membaca, lalu menonton.' },
    { aspect: 'Kelengkapan daftar', left: 'Contoh saja.', right: 'Rangkaian lengkap yang terjadi.' },
    { aspect: 'Bentuk kata kerja', left: 'Bentuk た + り.', right: 'Bentuk te.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan kegiatan hari liburmu.', ja: '休[やす]みの日[ひ]に、本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします。', translation: 'Di hari libur, saya kadang membaca buku, kadang menonton film.', note: 'Dua contoh dalam bentuk た + り: 読[よ]んだり, 見[み]たり.' },
    { kind: 'dialogue', context: 'Teman menanyakan kegiatan akhir pekanmu.', ja: 'A：週末[しゅうまつ]、何[なに]をしますか。\nB：本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします。', translation: 'A: Akhir pekan, kamu melakukan apa?\nB: Saya kadang membaca buku, kadang menonton film.', note: 'Jawaban たり memberi contoh, bukan daftar lengkap.' },
    { kind: 'reading', context: 'Kamu menulis kegiatan hari Minggumu dalam dua pasang contoh.', ja: '日曜日[にちようび]、買[か]い物[もの]をしたり、料理[りょうり]を作[つく]ったりします。友達[ともだち]と話[はな]したり、写真[しゃしん]を撮[と]ったりします。', translation: 'Hari Minggu, saya kadang berbelanja, kadang memasak. Kadang berbincang dengan teman, kadang mengambil foto.', note: 'Dua pola たり dalam satu bacaan, masing-masing dua contoh.' }
  ],
  production: { prompt: 'Katakan: di hari libur, kamu kadang membaca buku, kadang menonton film.', given: ['休[やす]みの日[ひ]に — di hari libur', '本[ほん]を読[よ]みます — membaca buku', '映画[えいが]を見[み]ます — menonton film'], rubric: ['Kedua contoh memakai bentuk た + り.', '読[よ]みます menjadi 読[よ]んだり dan 見[み]ます menjadi 見[み]たり.', 'Kalimat ditutup dengan します.'], sample: '休[やす]みの日[ひ]に、本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします。', translation: 'Di hari libur, saya kadang membaca buku, kadang menonton film.', note: 'Bentuk た di sini bukan lampau — ia bahan baku pola たり.' },
  questions: [
    { prompt: 'Teman bertanya kegiatan akhir pekanmu. Kamu kadang membaca buku, kadang menonton film. Pilih jawaban yang benar.', stem: '', options: ['本[ほん]を読[よ]んで、映画[えいが]を見[み]ます。', '本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします。', '本[ほん]を読[よ]みます、映画[えいが]を見[み]ます。', '本[ほん]を読[よ]まない、映画[えいが]を見[み]ません。'], answer: 1, feedback: ['Itu rangkaian berurutan, bukan contoh kegiatan.', 'Tepat. Dua contoh dalam bentuk た + り, ditutup します.', 'Dua kalimat terpisah tanpa pola penghubung.', 'Itu penyangkalan; bukan contoh kegiatan.'] },
    { prompt: 'Apa yang dipastikan oleh kalimat berikut?', stem: '日曜日[にちようび]、買[か]い物[もの]をしたり、料理[りょうり]を作[つく]ったりします。', options: ['Pembicara hanya berbelanja dan memasak, tidak ada kegiatan lain.', 'Pembicara menyebut berbelanja dan memasak sebagai contoh kegiatan.', 'Pembicara berbelanja dulu, lalu memasak, setiap hari Minggu.', 'Pembicara sudah berbelanja dan memasak kemarin.'], answer: 1, feedback: ['Pola たり justru memberi isyarat daftarnya tidak lengkap.', 'Tepat. たり menandai contoh; masih ada kegiatan lain yang tidak disebut.', 'Urutan berurutan memakai pola て, bukan たり.', 'Bentuk た di sini bahan baku pola たり, bukan penanda lampau; kalimat ini kebiasaan.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '本[ほん]を読[よ]んでり、映画[えいが]を見[み]たりします。', options: ['本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします。', '本[ほん]を読[よ]みますり、映画[えいが]を見[み]ますりします。', '本[ほん]を読[よ]んだり、映画[えいが]を見[み]たり。', '本[ほん]を読[よ]んで、映画[えいが]を見[み]たりします。'], answer: 0, feedback: ['Tepat. り menempel pada bentuk た: 読[よ]んだり.', 'り tidak menempel pada bentuk ます.', 'Kalimat menggantung tanpa penutup します.', 'Contoh pertama memakai bentuk te; pola たり memakai bentuk た untuk semua contoh.'] },
    { prompt: 'Lengkapi kalimat tentang kegiatan hari Minggu.', stem: '日曜日[にちようび]、買[か]い物[もの]をしたり、料理[りょうり]を＿＿します。', options: ['作[つく]ってり', '作[つく]ったり', '作[つく]りますり', '作[つく]って'], answer: 1, feedback: ['り menempel pada bentuk た, bukan bentuk te.', 'Tepat. 作[つく]る → 作[つく]った → 作[つく]ったり.', 'り tidak menempel pada bentuk ます.', 'Bentuk te tanpa り bukan pola たり.'] }
  ],
  formation: { steps: [{ from: '読[よ]みます', to: '読[よ]んだ → 読[よ]んだり。', note: 'Ubah ke bentuk た dulu, baru tempel り.' }], rows: [
    { base: '読[よ]みます', formed: '読[よ]んだりします。', note: 'V1: む → んだ + り.' },
    { base: '見[み]ます', formed: '見[み]たりします。', note: 'V2: る → た + り.' },
    { base: '食[た]べます', formed: '食[た]べたりします。', note: 'V2: る → た + り.' },
    { base: 'します', formed: 'したりします。', note: 'V3: した + り.' }
  ], note: 'Tiap contoh memakai bentuk た (G073). Tutup seluruh pola dengan する / します.' },
  mistakes: [
    { wrong: '本[ほん]を読[よ]んでり、映画[えいが]を見[み]たりします。', right: '本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします。', reason: 'り menempel pada bentuk た, bukan bentuk te.' },
    { wrong: '本[ほん]を読[よ]んだり、映画[えいが]を見[み]たり。', right: '本[ほん]を読[よ]んだり、映画[えいが]を見[み]たりします。', reason: 'Pola ini wajib ditutup dengan する / します.' }
  ]
};
