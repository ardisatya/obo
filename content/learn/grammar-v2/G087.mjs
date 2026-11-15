export default {
  id: 'G087',
  title: 'Menyatakan tidak wajib dengan Vなくてもいいです',
  heading: '“Tidak wajib...” — boleh tidak melakukan.',
  definition: 'Bahasa Indonesia memakai “tidak wajib” atau “tidak perlu” untuk menyatakan tidak ada kewajiban. Bahasa Jepang memakai bentuk ない dari kata kerja, mengubah ない menjadi なくて, lalu menambah もいいです: 行[い]かなくてもいいです — “Tidak wajib pergi.” Ini kebalikan dari kewajiban なければなりません (G088).',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '行[い]かない', label: 'BENTUK ない', note: '行[い]きます → 行[い]かない' },
      { form: 'なくて', label: 'BENTUK TE DARI ない', note: 'ない → なくて — “meskipun tidak...”' },
      { form: 'もいいです', label: 'TIDAK APA-APA', note: 'もいいです = boleh / tidak apa-apa' }
    ],
    caption: '行[い]かなくてもいいです — “Tidak wajib pergi.” Tidak melakukan pun tidak apa-apa.',
    example: { ja: '今日[きょう]は忙[いそが]しくないですから、学校[がっこう]へ行[い]かなくてもいいです。', translation: 'Hari ini tidak sibuk, jadi tidak wajib pergi ke sekolah.' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuk ない, ubah ない menjadi なくて, tempel もいいです.', pattern: 'V bentuk ない (tanpa ない) ＋ なくてもいいです',
      groups: [
        { group: 'V1 (godan)', verb: '行[い]きます', stem: '行[い]か', result: '行[い]かなくてもいいです' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べ', result: '食[た]べなくてもいいです' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'し / 来[こ]', result: 'しなくてもいいです / 来[こ]なくてもいいです' }
      ],
      variants: [
        { use: 'Dengan alasan', ja: '雨[あめ]ですから、行[い]かなくてもいいです。', translation: 'Karena hujan, tidak wajib pergi.' },
        { use: 'Dengan objek', ja: 'この本[ほん]を読[よ]まなくてもいいです。', translation: 'Tidak wajib membaca buku ini.' },
        { use: 'Pasangan wajibnya', ja: '行[い]かなければなりません。', translation: 'Harus pergi. (G088 — kewajiban, kebalikan dari pola ini)' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai なくてもいいです untuk melarang. “Dilarang pergi” bukan 行[い]かなくてもいいです — itu wilayah てはいけません (G086). なくてもいいです berarti tidak pergi pun tidak apa-apa, bukan pergi itu dilarang.'
    },
    examples: {
      heading: 'Tiga situasi tidak wajib.',
      sentence: { label: '1 · Kalimat tunggal — hari libur', ja: '明日[あした]は休[やす]みですから、早[はや]く起[お]きなくてもいいです。', translation: 'Besok libur, jadi tidak wajib bangun pagi.' },
      dialogue: {
        label: '2 · Dialog — tentang PR',
        turns: [
          { ja: 'A：先生[せんせい]、この宿題[しゅくだい]をしなくてもいいですか。', translation: 'Pak/Bu Guru, bolehkah saya tidak mengerjakan PR ini?' },
          { ja: 'B：はい、しなくてもいいですよ。', translation: 'Ya, tidak wajib mengerjakannya.' }
        ],
        note: 'A bertanya dengan bentuk pertanyaan dari pola ini (なくてもいいですか); B menjawab dengan bentuk pernyataan (なくてもいいです). Keduanya memakai mesin yang sama.'
      },
      reading: { label: '3 · Bacaan singkat — rencana akhir pekan', ja: '土曜日[どようび]は学校[がっこう]へ行[い]かなくてもいいです。日曜日[にちようび]も、宿題[しゅくだい]をしなくてもいいです。ゆっくり休[やす]んでください。', translation: 'Hari Sabtu tidak wajib pergi ke sekolah. Hari Minggu juga tidak wajib mengerjakan PR. Tolong istirahat dengan tenang.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Kamu menyatakan tidak ada kewajiban melakukan sesuatu? Kalau menyatakan harus → G088.',
        'Ambil bentuk ない dari kata kerjanya.',
        'Ubah ない menjadi なくて, lalu tempel もいいです.',
        'Periksa: kalimatmu membebaskan, bukan melarang dan bukan memerintah.'
      ],
      borderlineTitle: 'Kasus batas: tidak wajib vs dilarang',
      borderline: 'なくてもいいです (“tidak wajib, boleh tidak melakukan”) sering tertukar dengan てはいけません (“dilarang”). 行[い]かなくてもいいです berarti pergi boleh, tidak pergi pun tidak apa-apa — tidak ada hukuman. 行[い]ってはいけません berarti pergi itu dilarang — ada aturan yang dilanggar. Kalau kamu salah memilih, “tidak wajib” berubah menjadi “dilarang” dan sebaliknya.'
    },
    comparison: {
      heading: 'なくてもいいです vs てはいけません — tidak wajib vs dilarang.', leftLabel: '〜なくてもいいです', rightLabel: '〜てはいけません',
      rows: [
        { aspect: 'Makna', left: 'Tidak wajib — boleh tidak melakukan', right: 'Dilarang — tidak boleh melakukan' },
        { aspect: 'Apakah boleh melakukan?', left: 'Boleh — melakukan pun tidak apa-apa', right: 'Tidak boleh — melakukan itu melanggar aturan' },
        { aspect: 'Contoh', left: '行[い]かなくてもいいです。 tidak wajib pergi', right: '行[い]ってはいけません。 dilarang pergi' }
      ],
      note: 'Keduanya bicara soal “tidak melakukan”, tetapi dari arah yang berlawanan. なくてもいいです membebaskan; てはいけません melarang.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '行[い]かないもいいです。', right: '行[い]かなくてもいいです。', reason: 'ない harus berubah menjadi なくて sebelum もいいです. 行[い]かない → 行[い]かなくて → 行[い]かなくてもいいです.' },
        { wrong: '行[い]かなくてもいいです（saat maksudmu “dilarang pergi”）。', right: '行[い]ってはいけません。', reason: '“Dilarang” memakai てはいけません (G086). なくてもいいです justru membebaskan: tidak pergi pun tidak apa-apa.' },
        { wrong: '行[い]ってもいいです（saat maksudmu “tidak wajib pergi”）。', right: '行[い]かなくてもいいです。', reason: 'てもいいです berarti “boleh pergi”. “Tidak wajib pergi” memakai なくてもいいです (G087) — mesinnya dari bentuk ない, bukan bentuk te.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        '〜なくてもいいです = “tidak wajib”: bentuk ない → なくて ＋ もいいです.',
        'Pasangan wajibnya adalah 〜なければなりません (G088): harus vs tidak wajib.',
        '“Dilarang” bukan なくてもいいです, melainkan 〜てはいけません (G086).'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan dua hal yang tidak wajib dilakukan akhir pekan ini: tidak wajib pergi ke sekolah dan tidak wajib mengerjakan PR.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “tidak wajib” atau “tidak perlu” sebelum kata kerja. Bahasa Jepang membangun maknanya dari bentuk ない: 行[い]かない menjadi 行[い]かなくてもいいです. Perhatikan: kata “tidak” di sini bukan sekadar meniadakan kata kerja — ia berubah bentuk menjadi なくて sebelum bertemu もいいです. Ini langkah yang tidak ada padanannya dalam bahasa Indonesia.',
  meaning: 'なくてもいいです menyatakan bahwa tidak ada kewajiban melakukan sesuatu: tidak melakukannya pun tidak apa-apa. Pembentukannya berawal dari bentuk ない — 行[い]きます menjadi 行[い]かない — lalu ない berubah menjadi なくて dan ditambah もいいです. Langkah ない → なくて inilah yang paling sering terlewat oleh pemula.\n\nPola ini adalah pasangan berlawanan dari kewajiban なければなりません (G088). なければなりません menuntut tindakan (“harus pergi”), なくてもいいです membebaskan dari tuntutan itu (“tidak wajib pergi”). Keduanya berakar pada bentuk ない yang sama, tetapi ujung kalimatnya menentukan apakah ada kewajiban atau tidak.\n\nJangan tertukar dengan larangan てはいけません (G086). なくてもいいです berarti melakukan boleh, tidak melakukan pun boleh — tidak ada yang dilanggar. てはいけません berarti melakukan itu melanggar aturan. Salah memilih mengubah “bebas” menjadi “dilarang”.',
  visual: { kind: 'formation', caption: 'Ubah ない menjadi なくて, baru tempel もいいです.', items: [
    { label: 'Bentuk sopan awal', form: '行[い]きます', description: 'Pergi sebagai kegiatan.' },
    { label: 'Bentuk ない', form: '行[い]かない', description: 'Tidak pergi.' },
    { label: 'Tidak wajib', form: '行[い]かなくてもいいです', description: 'Tidak wajib pergi.' }
  ] },
  decisions: { steps: [
    'Tentukan apakah kamu menyatakan tidak ada kewajiban.',
    'Pastikan maksudmu membebaskan, bukan melarang.',
    'Ambil bentuk ない dari kata kerjanya.',
    'Ubah ない menjadi なくて, lalu tempel もいいです.'
  ], borderline: { situation: 'Besok hari libur dan temanmu bertanya apakah ia harus datang ke sekolah. Kamu tahu tidak ada kewajiban datang.', choice: '明日[あした]は学校[がっこう]へ行[い]かなくてもいいです。', reason: 'Tidak ada kewajiban, dan datang pun tidak dilarang — jadi bukan てはいけません (G086). Kalimat ini membebaskan temanmu dari kewajiban.' } },
  comparison: { title: 'Tidak wajib atau wajib', leftLabel: '行[い]かなくてもいいです。', rightLabel: '行[い]かなければなりません。', rows: [
    { aspect: 'Isi utama', left: 'Tidak wajib pergi.', right: 'Harus pergi.' },
    { aspect: 'Apakah boleh tidak pergi?', left: 'Boleh — tidak ada kewajiban.', right: 'Tidak boleh — ada kewajiban.' },
    { aspect: 'Akar bentuk', left: 'Bentuk ない → なくて.', right: 'Bentuk ない → なければ.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Besok hari libur dan kamu menjelaskan jadwal kepada teman.', ja: '明日[あした]は休[やす]みですから、早[はや]く起[お]きなくてもいいです。', translation: 'Besok libur, jadi tidak wajib bangun pagi.', note: '起[お]きなくてもいいです menyatakan tidak ada kewajiban bangun pagi.' },
    { kind: 'dialogue', context: 'Seorang murid bertanya kepada guru tentang PR.', ja: 'A：先生[せんせい]、この宿題[しゅくだい]をしなくてもいいですか。\nB：はい、しなくてもいいですよ。', translation: 'A: Pak/Bu Guru, bolehkah saya tidak mengerjakan PR ini?\nB: Ya, tidak wajib mengerjakannya.', note: 'Pertanyaan (なくてもいいですか) dan jawaban (なくてもいいです) memakai mesin yang sama.' },
    { kind: 'reading', context: 'Kamu menulis rencana akhir pekan di buku catatan.', ja: '土曜日[どようび]は学校[がっこう]へ行[い]かなくてもいいです。日曜日[にちようび]も、宿題[しゅくだい]をしなくてもいいです。ゆっくり休[やす]んでください。', translation: 'Hari Sabtu tidak wajib pergi ke sekolah. Hari Minggu juga tidak wajib mengerjakan PR. Tolong istirahat dengan tenang.', note: 'Dua kalimat tidak wajib (なくてもいいです) dan satu permintaan (てください, G082).' }
  ],
  production: { prompt: 'Katakan dua hal yang tidak wajib dilakukan akhir pekan ini: tidak wajib pergi ke sekolah dan tidak wajib mengerjakan PR.', given: ['土曜日[どようび] — hari Sabtu', '学校[がっこう]へ行[い]きます — pergi ke sekolah', '宿題[しゅくだい]をします — mengerjakan PR'], rubric: ['Kedua kalimat memakai bentuk ない → なくて ＋ もいいです.', 'Bentuk ない dari 行[い]きます dan します benar.', 'Waktu (Sabtu) disebut dengan benar.'], sample: '土曜日[どようび]は学校[がっこう]へ行[い]かなくてもいいです。宿題[しゅくだい]をしなくてもいいです。', translation: 'Hari Sabtu tidak wajib pergi ke sekolah. Tidak wajib mengerjakan PR.', note: 'Nilai apakah kedua kalimatmu membebaskan dari kewajiban, bukan melarang.' },
  questions: [
    { prompt: 'Besok hari libur dan temanmu bertanya apakah ia harus datang ke sekolah. Kamu tahu tidak ada kewajiban. Pilih kalimat yang tepat.', stem: '', options: ['明日[あした]は学校[がっこう]へ行[い]ってはいけません。', '明日[あした]は学校[がっこう]へ行[い]かなくてもいいです。', '明日[あした]は学校[がっこう]へ行[い]かなければなりません。', '明日[あした]は学校[がっこう]へ行[い]ってください。'], answer: 1, feedback: ['Bentuk ini melarang pergi — bukan membebaskan dari kewajiban.', 'Tepat. 行[い]かなくてもいいです menyatakan tidak ada kewajiban pergi.', 'Bentuk ini menyatakan wajib pergi — kebalikan dari yang dimaksud.', 'Bentuk ini meminta teman pergi — bukan menyatakan tidak wajib.'] },
    { prompt: 'Apa yang dinyatakan oleh kalimat berikut?', stem: 'この本[ほん]を読[よ]まなくてもいいです。', options: ['Membaca buku ini dilarang.', 'Membaca buku ini wajib.', 'Tidak wajib membaca buku ini.', 'Pembicara meminta izin membaca buku ini.'], answer: 2, feedback: ['Larangan memakai 〜てはいけません (G086).', 'Kewajiban memakai 〜なければなりません (G088).', 'Tepat. 読[よ]まなくてもいいです menyatakan tidak ada kewajiban membaca.', 'Meminta izin memakai 〜てもいいですか (G085).'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '行[い]かないもいいです。', options: ['行[い]かなくてもいいです。', '行[い]ってもいいです。', '行[い]かないでください。', '行[い]ってはいけません。'], answer: 0, feedback: ['Tepat. ない harus berubah menjadi なくて: 行[い]かなくてもいいです.', 'Bentuk ini berarti “boleh pergi” — bukan “tidak wajib pergi”.', 'Bentuk ini meminta jangan pergi — bukan menyatakan tidak wajib.', 'Bentuk ini melarang pergi — bukan menyatakan tidak wajib.'] },
    { prompt: 'Lihat situasi: Guru berkata kepada murid, “PR ini tidak wajib dikerjakan.” Pilih kalimat guru yang sesuai.', stem: '', options: ['この宿題[しゅくだい]をしなければなりません。', 'この宿題[しゅくだい]をしてはいけません。', 'この宿題[しゅくだい]をしなくてもいいです。', 'この宿題[しゅくだい]をしてください。'], answer: 2, feedback: ['Bentuk ini menyatakan wajib mengerjakan — kebalikan dari yang dimaksud.', 'Bentuk ini melarang mengerjakan — bukan membebaskan.', 'Tepat. しなくてもいいです menyatakan tidak ada kewajiban mengerjakan.', 'Bentuk ini meminta murid mengerjakan — bukan menyatakan tidak wajib.'] }
  ],
  formation: { steps: [{ from: '行[い]きます', to: '行[い]かない → 行[い]かなくて → 行[い]かなくてもいいです。', note: 'Ubah ke bentuk ない, ubah ない menjadi なくて, lalu tempel もいいです.' }], rows: [
    { base: '起[お]きます', formed: '起[お]きなくてもいいです。', note: 'Bentuk ない-nya 起[お]きない.' },
    { base: '食[た]べます', formed: '食[た]べなくてもいいです。', note: 'Bentuk ない-nya 食[た]べない.' },
    { base: 'します', formed: 'しなくてもいいです。', note: 'Bentuk ない-nya しない.' },
    { base: '来[き]ます', formed: '来[こ]なくてもいいです。', note: 'Bentuk ない-nya 来[こ]ない.' }
  ], note: 'Langkah kuncinya adalah ない → なくて; tanpa perubahan ini polanya tidak terbentuk.' },
  mistakes: [{ wrong: '行[い]かないもいいです。', right: '行[い]かなくてもいいです。', reason: 'ない harus berubah menjadi なくて sebelum もいいです. 行[い]かない → 行[い]かなくて → 行[い]かなくてもいいです.' }]
};
