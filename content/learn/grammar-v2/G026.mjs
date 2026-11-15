export default {
  id: 'G026',
  title: 'Menandai arah dengan ～へ',
  heading: 'へ menunjuk arah: “ke sana.”',
  definition: 'Bahasa Indonesia memakai “ke” untuk arah perpindahan. Bahasa Jepang memakai へ — dibaca “e” meski ditulis へ — untuk menandai arah tujuan perpindahan. へ menekankan arahnya, bukan titik tibanya; itulah bedanya dengan に tujuan (G027).',
  meaningPage: { layout: 'particles', examples: [
    { label: 'へ (arah)', description: 'Arah perpindahan.', ja: '学校[がっこう]へ行[い]きます。', translation: 'Saya pergi ke sekolah. (Arahnya ke sekolah.)' },
    { label: 'に (tujuan)', description: 'Titik tiba.', ja: '学校[がっこう]に行[い]きます。', translation: 'Saya pergi ke sekolah. (Tibanya di sekolah.) (G027)' }
  ], note: 'Dua kalimat itu sering bisa saling menggantikan — bedanya hanya nuansa: へ menekankan arah, に menekankan titik tiba. Di ujian N5, keduanya diterima untuk 行[い]く・来[き]る・帰[かえ]る.' },
  particlePages: {
    formation: { heading: 'Tempat tujuan, lalu へ.', pattern: 'N (tempat) ＋ へ ＋ 行[い]く / 来[き]る / 帰[かえ]る', rows: [
      { use: 'Pergi', ja: '学校[がっこう]へ行[い]きます。', translation: 'Pergi ke sekolah.' },
      { use: 'Datang', ja: '日本[にほん]へ来[き]ます。', translation: 'Datang ke Jepang.' },
      { use: 'Pulang', ja: '家[いえ]へ帰[かえ]ります。', translation: 'Pulang ke rumah.' }
    ], explanation: 'Yang tidak boleh dilakukan: jangan memakai へ dengan kata kerja selain perpindahan. 学校[がっこう]へ勉強[べんきょう]します salah — belajar bukan perpindahan. へ hanya untuk 行[い]く・来[き]る・帰[かえ]る dan kata kerja arah sejenis.', note: 'へ dibaca “e”. Jangan tertukar dengan え (huruf e biasa) — fungsinya sebagai penanda arah.' },
    examples: { heading: 'Tiga situasi arah.',
      sentence: { label: '1 · Kalimat tunggal — pergi ke sekolah', ja: '毎日[まいにち]、学校[がっこう]へ行[い]きます。', translation: 'Setiap hari, saya pergi ke sekolah.' },
      dialogue: { label: '2 · Dialog — bertanya arah', turns: [
        { ja: 'A：明日[あした]、どこへ行[い]きますか。', translation: 'Besok, kamu pergi ke mana?' },
        { ja: 'B：京都[きょうと]へ行[い]きます。', translation: 'Saya pergi ke Kyoto.' }
      ], note: 'Bertanya arah memakai どこへ — kata tanyanya ikut membawa へ, dan jawabannya mengulang pola yang sama.' },
      reading: { label: '3 · Bacaan singkat — tiga arah', ja: '朝[あさ]、学校[がっこう]へ行[い]きます。午後[ごご]、家[いえ]へ帰[かえ]ります。来年[らいねん]、日本[にほん]へ来[き]ます。', translation: 'Pagi hari, saya pergi ke sekolah. Sore hari, saya pulang ke rumah. Tahun depan, saya datang ke Jepang. Tiga arah yang berbeda, semuanya memakai へ.' }
    },
    usage: { heading: 'Cara memilih dalam 4 langkah.', steps: [
      'Tanyakan: apakah kata kerjanya perpindahan (pergi / datang / pulang)?',
      'Kalau ya, tanyakan “ke mana arahnya?” — tempat itu memakai へ atau に.',
      'Kalau yang ditekankan arahnya, pakai へ.',
      'Kalau yang ditekankan titik tibanya, pakai に (G027).'
    ], borderlineTitle: 'Kasus batas yang wajib dikenali', cases: [
      { ja: '学校[がっこう]へ行[い]きます。', description: 'Arahnya ke sekolah — pakai へ.' },
      { ja: '学校[がっこう]に行[い]きます。', description: 'Tibanya di sekolah — pakai に (G027). Di N5, keduanya benar untuk kalimat ini.' }
    ], note: 'Jangan menghabiskan waktu memilih antara へ dan に untuk 行[い]く・来[き]る・帰[かえ]る — di level ini, keduanya benar. Yang salah adalah memakai へ untuk kata kerja bukan perpindahan.' },
    comparison: { heading: 'へ vs に — arah vs titik tiba.', leftLabel: 'へ', rightLabel: 'に', rows: [
      { aspect: 'Menekankan', left: 'Arah perpindahan', right: 'Titik tiba' },
      { aspect: 'Kata kerja', left: '行[い]く・来[き]る・帰[かえ]る', right: '行[い]く・来[き]る・帰[かえ]る (dan lainnya)' },
      { aspect: 'Contoh', left: '学校[がっこう]へ行[い]きます。', right: '学校[がっこう]に行[い]きます。' },
      { aspect: 'Pertanyaan', left: 'どこへ～？', right: 'どこに～？' }
    ], mistakesHeading: 'Kesalahan yang paling sering muncul', mistakes: [
      { wrong: '学校[がっこう]へ勉強[べんきょう]します。', right: '学校[がっこう]で勉強[べんきょう]します。', reason: 'へ hanya untuk perpindahan. Belajar adalah kegiatan di tempat — pakai で (G022).' },
      { wrong: 'どこにいきますか — untuk maksud “ke mana arahnya?”', right: 'どこへ行[い]きますか。', reason: 'Bertanya arah memakai どこへ. どこに menanyakan titik tiba atau keberadaan.' },
      { wrong: '家[いえ]へいます。', right: '家[いえ]にいます。', reason: 'います menyatakan keberadaan, bukan perpindahan — tempatnya に (U06), bukan へ.' }
    ] },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: { heading: 'Yang perlu diingat.', points: [
      'へ menandai arah perpindahan — dibaca “e”.',
      'へ hanya untuk 行[い]く・来[き]る・帰[かえ]る dan kata kerja arah sejenis.',
      'に tujuan (G027) menekankan titik tiba; untuk kalimat ini keduanya benar.'
    ], production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan kamu pergi ke sekolah setiap hari.' } }
  },
  indonesianContrast: 'Bahasa Indonesia memakai satu kata “ke” untuk arah dan titik tiba. Bahasa Jepang memisahkan nuansanya: へ untuk arah, に untuk titik tiba — tetapi untuk pergi, datang, dan pulang, keduanya bisa dipakai. Pemula Indonesia sering mengira harus memilih satu yang “benar”; di N5, yang penting adalah tidak memakai へ untuk kata kerja bukan perpindahan.',
  meaning: 'Bayangkan sebuah panah di peta. へ adalah panah itu: ia menunjuk arah ke suatu tempat, tanpa menekankan titik ujungnya. 学校[がっこう]へ行[い]きます — panahnya mengarah ke sekolah.\n\nに tujuan (G027) adalah titik ujung panah itu: 学校[がっこう]に行[い]きます — tibanya di sekolah. Untuk 行[い]く・来[き]る・帰[かえ]る, panah dan titik ujungnya menggambarkan perjalanan yang sama, sehingga keduanya benar.\n\nYang tidak bisa dilakukan へ adalah menandai tempat kegiatan atau keberadaan. 学校[がっこう]へ勉強[べんきょう]します salah karena belajar bukan perpindahan — tempat kegiatan memakai で (G022). 家[いえ]へいます salah karena います bukan perpindahan — keberadaan memakai に (U06).',
  visual: { kind: 'focus', caption: 'へ adalah panah arah: ia menunjuk ke mana, bukan di mana tibanya.', items: [
    { label: 'PANAH ARAH', form: '学校[がっこう]へ', description: 'arah perpindahan — “ke sekolah”' },
    { label: 'TITIK TIBA', form: '学校[がっこう]に', description: 'tibanya di sekolah (G027)' }
  ] },
  decisions: { steps: [
    'Periksa kata kerjanya: apakah perpindahan?',
    'Kalau bukan perpindahan, jangan pakai へ.',
    'Kalau perpindahan, tanyakan “ke mana?” — tempat itu memakai へ atau に.',
    'Tekankan arah → へ. Tekankan titik tiba → に (G027).'
  ], borderline: { situation: 'Kamu pergi ke Kyoto tahun depan dan ingin menekankan perjalanannya, bukan sekadar tibanya.', choice: '京都[きょうと]へ行[い]きます。', reason: 'へ menekankan arah perjalanan. に juga gramatikal di sini, tetapi nuansanya titik tiba. Pilih へ kalau arahnya yang ingin ditekankan.' } },
  comparison: { title: 'Arah atau titik tiba', leftLabel: '学校[がっこう]へ行[い]きます。', rightLabel: '学校[がっこう]に行[い]きます。', rows: [
    { aspect: 'Yang ditekankan', left: 'Arah perjalanannya.', right: 'Titik tibanya.' },
    { aspect: 'Kata kerja', left: '行[い]く・来[き]る・帰[かえ]る.', right: '行[い]く・来[き]る・帰[かえ]る.' },
    { aspect: 'Di N5', left: 'Benar.', right: 'Benar — keduanya diterima.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan rutinitas pagimu.', ja: '毎日[まいにち]、学校[がっこう]へ行[い]きます。', translation: 'Setiap hari, saya pergi ke sekolah.', note: '学校[がっこう]へ menandai arah pergi.' },
    { kind: 'dialogue', context: 'Teman menanyakan rencana liburanmu.', ja: 'A：来年[らいねん]、どこへ行[い]きますか。\nB：日本[にほん]へ行[い]きます。', translation: 'A: Tahun depan, kamu pergi ke mana?\nB: Saya pergi ke Jepang.', note: 'どこへ menanyakan arah; jawabannya mengulang へ.' },
    { kind: 'reading', context: 'Kamu menulis tiga perjalanan dalam sehari dan setahun.', ja: '朝[あさ]、学校[がっこう]へ行[い]きます。午後[ごご]、家[いえ]へ帰[かえ]ります。来年[らいねん]、日本[にほん]へ来[き]ます。', translation: 'Pagi hari, saya pergi ke sekolah. Sore hari, saya pulang ke rumah. Tahun depan, saya datang ke Jepang.', note: 'Tiga kata kerja perpindahan, tiga arah — semuanya memakai へ.' }
  ],
  production: { prompt: 'Katakan kamu pergi ke sekolah setiap hari.', given: ['毎日[まいにち] — setiap hari', '学校[がっこう] — sekolah', '行[い]きます — pergi'], rubric: ['Tempat tujuan memakai へ.', '毎日[まいにち] berada di awal sebagai keterangan waktu.', 'Kalimat memakai ます sebagai penutup.'], sample: '毎日[まいにち]、学校[がっこう]へ行[い]きます。', translation: 'Setiap hari, saya pergi ke sekolah.', note: 'に juga benar di kalimat ini — tetapi produksi ini meminta へ, jadi pakai へ.' },
  questions: [
    { prompt: 'Kamu pergi ke sekolah setiap hari. Lengkapi kalimatmu dengan penanda arah.', stem: '毎日[まいにち]、学校[がっこう]＿＿行[い]きます。', options: ['で', 'を', 'に', 'へ'], answer: 3, feedback: ['で menandai tempat kegiatan, bukan arah perpindahan.', 'を menandai objek; tempat bukan objek.', 'に benar sebagai titik tiba — tetapi soal meminta penanda arah.', 'Tepat. へ menandai arah pergi ke sekolah.'] },
    { prompt: 'Apa yang ditekankan へ dalam kalimat berikut?', stem: '日本[にほん]へ来[き]ます。', options: ['Titik tibanya di Jepang.', 'Arah perjalanannya ke Jepang.', 'Tempat kegiatan di Jepang.', 'Waktu kedatangannya.'], answer: 1, feedback: ['Titik tiba ditekankan oleh に (G027).', 'Tepat. へ menekankan arah perpindahan ke Jepang.', 'Tempat kegiatan memakai で (G022).', 'Waktu memakai に (G014) atau tanpa partikel.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '学校[がっこう]へ勉強[べんきょう]します。', options: ['学校[がっこう]で勉強[べんきょう]します。', '学校[がっこう]へ行[い]きます。', '学校[がっこう]に勉強[べんきょう]します。', '学校[がっこう]を勉強[べんきょう]します。'], answer: 0, feedback: ['Tepat. Belajar adalah kegiatan di tempat — pakai で.', 'Kalimat ini gramatikal, tetapi mengubah “belajar” menjadi “pergi”.', 'に tidak menandai tempat kegiatan.', 'を menandai objek; sekolah bukan objek belajar di sini.'] },
    { prompt: 'Lihat gambar: Ani pulang ke rumah sore ini. Pilih kalimat yang sesuai.', stem: '', options: ['アニさんは家[いえ]で帰[かえ]ります。', 'アニさんは家[いえ]に帰[かえ]ります。', 'アニさんは家[いえ]へ帰[かえ]ります。', 'アニさんは家[いえ]を帰[かえ]ります。'], answer: 2, feedback: ['で menandai tempat kegiatan, bukan arah pulang.', 'に benar sebagai titik tiba — tetapi gambar menekankan arah pulang.', 'Tepat. へ menandai arah pulang ke rumah.', 'を menandai objek; rumah bukan objek.'] }
  ],
  summary: ['へ menandai arah perpindahan — dibaca “e”.', 'へ hanya untuk 行[い]く・来[き]る・帰[かえ]る dan kata kerja arah sejenis.', 'に tujuan (G027) menekankan titik tiba; untuk kalimat ini keduanya benar.']
};
