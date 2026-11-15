export default {
  id: 'G075',
  title: 'Bentuk te kata kerja: Vて',
  heading: 'Vて — bentuk te, penyambung segala pola.',
  definition: 'Bahasa Indonesia menyambung dua kegiatan dengan “lalu” atau “dan”. Bahasa Jepang sering menyambungnya lewat bentuk te (Vて): kata kerja pertama diubah ke bentuk te, lalu kegiatan kedua menyusul. Bentuk ini adalah prasyarat bagi Vて、Vます (G076), Vてから (G077), dan banyak pola lain — kuasai perubahan bunyinya di sini.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '書[か]く → 書[か]いて', label: 'V1 · BUNYI BERUBAH + て', note: 'く → いて; tiap akhiran punya pasangannya' },
      { form: '食[た]べる → 食[た]べて', label: 'V2 · る → て', note: 'Buang る, tambah て' },
      { form: 'して / 来[き]て', label: 'V3 · TIDAK BERATURAN', note: 'する → して, 来[く]る → 来[き]て' }
    ],
    caption: '書[か]いて — bentuk te dari “menulis”. Bentuk ini tidak berdiri sendiri sebagai kalimat; ia menunggu kegiatan berikutnya.',
    example: { ja: '朝[あさ]起[お]きて、顔[かお]を洗[あら]います。', translation: 'Bangun pagi, lalu mencuci muka. (bentuk te menyambung ke kegiatan kedua)' }
  },
  verbPages: {
    formation: {
      heading: 'Dari bentuk kamus ke bentuk te — hafalkan lima pasangan bunyi V1.', pattern: 'V1: akhiran kamus berubah bunyi ＋ て / で · V2: buang る ＋ て · V3: して / 来[き]て',
      groups: [
        { group: 'V1 (godan)', verb: '書[か]きます', stem: '書[か]く', result: '書[か]いて' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べる', result: '食[た]べて' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'する / 来[く]る', result: 'して / 来[き]て' }
      ],
      variants: [
        { use: 'V1: く → いて', ja: '書[か]く → 書[か]いて。聞[き]く → 聞[き]いて。', translation: 'Menulis, mendengarkan.' },
        { use: 'V1: つ・う・る → って', ja: '立[た]つ → 立[た]って。会[あ]う → 会[あ]って。取[と]る → 取[と]って。', translation: 'Berdiri, bertemu, mengambil.' },
        { use: 'V1: ぬ・ぶ・む → んで', ja: '読[よ]む → 読[よ]んで。遊[あそ]ぶ → 遊[あそ]んで。死[し]ぬ → 死[し]んで。', translation: 'Membaca, bermain, meninggal.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan menempelkan て pada bentuk kamus tanpa mengubah bunyinya (× 書[か]くて) dan jangan memakai bentuk te sendirian sebagai kalimat lengkap — bentuk te selalu menunggu kelanjutan (G076, G077). Perubahan bunyi ini sama polanya dengan Vた (G073); bedanya hanya ujung て/で vs た/だ. Pasangan lain yang tetap berlaku: ぐ → いで (泳[およ]ぐ → 泳[およ]いで, “berenang”), す → して (話[はな]す → 話[はな]して, “berbicara”), dan pengecualian 行[い]く → 行[い]って (“pergi”, bukan 行[い]いて — hafalkan!).'
    },
    examples: {
      heading: 'Tiga situasi bentuk te.',
      sentence: { label: '1 · Kalimat tunggal — urutan dua kegiatan', ja: '朝[あさ]起[お]きて、顔[かお]を洗[あら]います。', translation: 'Bangun pagi, lalu mencuci muka.' },
      dialogue: {
        label: '2 · Dialog — menanyakan urutan',
        turns: [
          { ja: 'A：ご飯[はん]を食[た]べて、学校[がっこう]へ行[い]きますか。', translation: 'Apakah kamu makan dulu, lalu pergi ke sekolah?' },
          { ja: 'B：はい、食[た]べて、行[い]きます。', translation: 'Ya, saya makan dulu, lalu pergi.' }
        ],
        note: 'Bentuk te menyambung dua kegiatan dalam satu kalimat. Jawaban singkat boleh mengulang pola yang sama.'
      },
      reading: { label: '3 · Bacaan singkat — pagi hari', ja: '朝[あさ]起[お]きて、顔[かお]を洗[あら]います。ご飯[はん]を食[た]べて、学校[がっこう]へ行[い]きます。', translation: 'Bangun pagi, lalu mencuci muka. Makan, lalu pergi ke sekolah.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan kata kerjanya dan kelompoknya: V1, V2, atau V3.',
        'V1: ubah akhiran kamus sesuai pasangannya (く → いて, む → んで, る → って).',
        'V2: buang る, tambah て. V3: hafalkan して dan 来[き]て.',
        'Periksa: bentuk te tidak mengakhiri kalimat — selalu ada kegiatan atau pola yang menyusul.'
      ],
      borderlineTitle: 'Kasus batas: 行[い]く yang tidak mengikuti pola',
      borderline: '行[い]く berakhiran く, jadi menurut pola seharusnya menjadi 行[い]いて — tetapi bentuk yang benar adalah 行[い]って. Ini satu-satunya pengecualian く di N5, sama seperti pada Vた (G073: 行[い]った). Kalau kamu hafal 行[い]って, kamu hafal juga pasangannya 行[い]った.'
    },
    comparison: {
      heading: 'Vて vs Vます — penyambung vs penutup kalimat.', leftLabel: 'Vて (bentuk te)', rightLabel: 'Vます (bentuk sopan)',
      rows: [
        { aspect: 'Bisa mengakhiri kalimat?', left: 'Tidak — selalu menunggu kelanjutan', right: 'Ya — menutup kalimat dengan sopan' },
        { aspect: 'Fungsi', left: 'Menyambung ke kegiatan atau pola berikutnya', right: 'Menyatakan kegiatan itu sendiri' },
        { aspect: 'Contoh', left: 'ご飯[はん]を食[た]べて、学校[がっこう]へ行[い]きます。', right: 'ご飯[はん]を食[た]べます。' }
      ],
      note: 'Bentuk te adalah “koma” dalam bentuk kata kerja: ia menghubungkan, bukan mengakhiri.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '書[か]くて', right: '書[か]いて', reason: 'V1 mengubah bunyi akhiran: く → いて, bukan sekadar tambah て.' },
        { wrong: '行[い]く → 行[い]いて', right: '行[い]く → 行[い]って', reason: '行[い]く adalah pengecualian: く → って, bukan いて.' },
        { wrong: '食[た]べる → 食[た]べるて', right: '食[た]べる → 食[た]べて', reason: 'V2 membuang る dulu, baru tambah て.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vて = bentuk te: V1 ubah bunyi + て/で, V2 buang る + て, V3 hafalkan して / 来[き]て.',
        'Bentuk te tidak mengakhiri kalimat — ia menyambung ke pola berikutnya (G076, G077).',
        'Hafalkan pasangan bunyi V1 dan pengecualian 行[い]く → 行[い]って; pola bunyinya sama dengan Vた (G073).'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan: bangun pagi, lalu mencuci muka, lalu makan.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia menyambung kegiatan dengan kata “lalu” atau “dan” tanpa mengubah kata kerja. Bahasa Jepang mengubah kata kerja pertama menjadi bentuk te: 起[お]きて、洗[あら]います. Perubahan bunyi V1 — く menjadi いて, む menjadi んで — tidak ada padanannya dalam bahasa Indonesia, jadi hafalkan per pasangan akhiran.',
  meaning: 'Bentuk te adalah bentuk penyambung. Kata kerja pertama diubah ke bentuk te, lalu kegiatan kedua menyusul: 朝[あさ]起[お]きて、顔[かお]を洗[あら]います. Tanpa kegiatan kedua, kalimat terasa menggantung — bentuk te tidak pernah mengakhiri kalimat sendiri.\n\nPembentukannya berangkat dari bentuk kamus (G068). V2 paling mudah — buang る, tambah て (食[た]べる → 食[た]べて). V3 dihafalkan (する → して, 来[く]る → 来[き]て). Bagian tersulit adalah V1, yang mengubah bunyi akhirannya menjadi lima pasangan: く → いて, ぐ → いで, す → して, つ・う・る → って, dan ぬ・ぶ・む → んで.\n\nPerhatikan dua hal. Pertama, pasangan ぐ, ぬ, ぶ, む memakai で, bukan て: 泳[およ]いで, 読[よ]んで, 遊[あそ]んで. Kedua, 行[い]く adalah pengecualian: 行[い]って, bukan 行[い]いて. Kabar baiknya: pola bunyi ini sama persis dengan Vた (G073) — kalau kamu hafal Vた, kamu tinggal mengganti ujung た/だ menjadi て/で.\n\nBentuk te adalah prasyarat hampir semua pola U12: urutan kegiatan (G076), sesudah (G077), dan banyak pola di luar bab ini. Karena itu file ini adalah file paling penting di batch ini: kuasai tabel bunyinya sebelum lanjut.',
  visual: { kind: 'formation', caption: 'Dari bentuk kamus ke bentuk te: ubah bunyinya, lalu tambah て atau で.', items: [
    { label: 'Bentuk kamus', form: '書[か]く', description: 'Menulis (G068).' },
    { label: 'Bunyi berubah', form: '書[か]い', description: 'く → い (pasangan いて).' },
    { label: 'Bentuk te', form: '書[か]いて', description: 'Menunggu kegiatan berikutnya.' }
  ] },
  decisions: { steps: [
    'Tentukan apakah kata kerja ini perlu disambung ke kegiatan atau pola lain.',
    'Tentukan kelompok kata kerjanya dan bentuk kamusnya (G068).',
    'Ubah bunyi akhiran sesuai pasangannya (V1) atau buang る (V2), lalu tambah て atau で.',
    'Periksa: ada kelanjutan sesudah bentuk te — bentuk te tidak berdiri sendiri.'
  ], borderline: { situation: 'Kamu ingin bilang “pergi” sebagai kata kerja pertama dalam urutan dua kegiatan. Menurut pola く → いて, bentuknya 行[い]いて.', choice: '学校[がっこう]へ行[い]って、勉強[べんきょう]します。', reason: '行[い]く adalah pengecualian: bentuk te-nya 行[い]って, bukan 行[い]いて. Pola umum kalah oleh satu kata yang wajib dihafal.' } },
  comparison: { title: 'Bentuk te dan bentuk lampau plain', leftLabel: '本[ほん]を読[よ]んで、学校[がっこう]へ行[い]きます。', rightLabel: '本[ほん]を読[よ]んだ。', rows: [
    { aspect: 'Bentuk kata kerja pertama', left: '読[よ]んで (bentuk te).', right: '読[よ]んだ (bentuk た).' },
    { aspect: 'Perubahan bunyi', left: 'む → んで.', right: 'む → んだ — pola yang sama.' },
    { aspect: 'Fungsi', left: 'Menyambung ke kegiatan berikutnya.', right: 'Menutup kalimat lampau.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan rutinitas pagimu kepada teman.', ja: '朝[あさ]起[お]きて、顔[かお]を洗[あら]います。', translation: 'Bangun pagi, lalu mencuci muka.', note: '起[お]きる → 起[お]きて (V2). Bentuk te menyambung ke 洗[あら]います.' },
    { kind: 'dialogue', context: 'Teman menanyakan urutan kegiatan pagimu.', ja: 'A：ご飯[はん]を食[た]べて、学校[がっこう]へ行[い]きますか。\nB：はい、食[た]べて、行[い]きます。', translation: 'A: Apakah kamu makan dulu, lalu pergi ke sekolah?\nB: Ya, saya makan dulu, lalu pergi.', note: 'Dua bentuk te dalam satu percakapan: 食[た]べて dan 行[い]って (pengecualian).' },
    { kind: 'reading', context: 'Kamu menulis rutinitas pagimu dalam tiga langkah.', ja: '朝[あさ]起[お]きて、顔[かお]を洗[あら]います。ご飯[はん]を食[た]べて、学校[がっこう]へ行[い]きます。', translation: 'Bangun pagi, lalu mencuci muka. Makan, lalu pergi ke sekolah.', note: 'Tiap kalimat memakai satu bentuk te sebagai penyambung: 起[お]きて, 食[た]べて.' }
  ],
  production: { prompt: 'Katakan: bangun pagi, lalu mencuci muka, lalu makan.', given: ['朝[あさ]起[お]きます — bangun pagi', '顔[かお]を洗[あら]います — mencuci muka', 'ご飯[はん]を食[た]べます — makan'], rubric: ['Dua kata kerja pertama memakai bentuk te.', '起[お]きます menjadi 起[お]きて dan 洗[あら]います menjadi 洗[あら]って (る → って).', 'Kata kerja terakhir memakai ます sebagai penutup.'], sample: '朝[あさ]起[お]きて、顔[かお]を洗[あら]って、ご飯[はん]を食[た]べます。', translation: 'Bangun pagi, lalu mencuci muka, lalu makan.', note: 'Bentuk te boleh dipakai dua kali berturut-turut; hanya kata kerja terakhir yang menutup kalimat.' },
  questions: [
    { prompt: 'Kamu makan dulu, lalu pergi ke sekolah. Lengkapi kalimatmu.', stem: 'ご飯[はん]を食[た]べて、学校[がっこう]へ＿＿。', options: ['行[い]って', '行[い]きます', '行[い]く', '行[い]った'], answer: 1, feedback: ['Bentuk te tidak menutup kalimat; kegiatan kedua memakai ます.', 'Tepat. 食[た]べて menyambung, dan 行[い]きます menutup kalimat.', 'Bentuk kamus menutup kalimat dengan gaya kasual; kalimat ini memakai gaya sopan.', 'Bentuk lampau; kegiatan kedua ini belum terjadi.'] },
    { prompt: 'Apa peran 食[た]べて dalam kalimat berikut?', stem: 'ご飯[はん]を食[た]べて、学校[がっこう]へ行[い]きます。', options: ['Menutup kalimat.', 'Menyambung kegiatan makan ke kegiatan pergi.', 'Menyatakan makan sudah selesai kemarin.', 'Meminta pendengar makan.'], answer: 1, feedback: ['Bentuk te tidak pernah menutup kalimat.', 'Tepat. 食[た]べて menghubungkan makan dengan pergi.', 'Bentuk te tidak menandai lampau; urutan waktunya dibaca dari susunan kalimat.', 'Tidak ada unsur permintaan pada kalimat ini.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '朝[あさ]起[お]きて、学校[がっこう]へ行[い]いて、勉強[べんきょう]します。', options: ['朝[あさ]起[お]きて、学校[がっこう]へ行[い]って、勉強[べんきょう]します。', '朝[あさ]起[お]きて、学校[がっこう]へ行[い]きます、勉強[べんきょう]します。', '朝[あさ]起[お]きて、学校[がっこう]へ行[い]きました、勉強[べんきょう]します。', '朝[あさ]起[お]きて、学校[がっこう]へ行[い]かない、勉強[べんきょう]します。'], answer: 0, feedback: ['Tepat. 行[い]く adalah pengecualian: bentuk te-nya 行[い]って.', '行[い]きます menutup kalimat; kegiatan belajar sesudahnya jadi terpisah.', '行[い]きました menutup kalimat lampau; urutan kegiatan jadi terputus.', '行[い]かない menyangkal pergi; maknanya berubah.'] },
    { prompt: 'Lengkapi urutan kegiatan berikut.', stem: '本[ほん]を＿＿、学校[がっこう]へ行[い]きます。', options: ['読[よ]みます', '読[よ]む', '読[よ]んで', '読[よ]んだ'], answer: 2, feedback: ['Bentuk ます menutup kalimat; di sini dibutuhkan penyambung.', 'Bentuk kamus tidak menyambung ke kegiatan berikutnya.', 'Tepat. 読[よ]む → 読[よ]んで (む → んで).', 'Bentuk た menutup kalimat lampau; di sini dibutuhkan bentuk te.'] }
  ],
  formation: { steps: [{ from: '書[か]く', to: '書[か]い → 書[か]いて。', note: 'Ubah bunyi く menjadi い, lalu tambah て.' }], rows: [
    { base: '書[か]きます', formed: '書[か]いて。', note: 'V1: く → いて.' },
    { base: '泳[およ]ぎます', formed: '泳[およ]いで。', note: 'V1: ぐ → いで.' },
    { base: '話[はな]します', formed: '話[はな]して。', note: 'V1: す → して.' },
    { base: '立[た]ちます', formed: '立[た]って。', note: 'V1: つ → って.' },
    { base: '読[よ]みます', formed: '読[よ]んで。', note: 'V1: む → んで.' },
    { base: '食[た]べます', formed: '食[た]べて。', note: 'V2: buang る + て.' }
  ], note: 'Lima pasangan bunyi V1: く → いて, ぐ → いで, す → して, つ・う・る → って, ぬ・ぶ・む → んで. Pengecualian: 行[い]く → 行[い]って. V3: する → して, 来[く]る → 来[き]て.' },
  mistakes: [
    { wrong: '書[か]くて', right: '書[か]いて', reason: 'V1 mengubah bunyi akhiran: く → いて, bukan sekadar tambah て.' },
    { wrong: '行[い]く → 行[い]いて', right: '行[い]く → 行[い]って', reason: '行[い]く adalah pengecualian: く → って, bukan いて.' },
    { wrong: '食[た]べる → 食[た]べるて', right: '食[た]べる → 食[た]べて', reason: 'V2 membuang る dulu, baru tambah て.' }
  ]
};
