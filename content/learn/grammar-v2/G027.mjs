export default {
  id: 'G027',
  title: 'Menandai tujuan dengan ～に',
  heading: 'に menandai titik tiba: “sampai di...”',
  definition: 'Bahasa Indonesia memakai “ke” untuk tujuan perpindahan. Bahasa Jepang memakai に untuk menandai titik tibanya: tempat sebelum に adalah tempat perpindahan itu berakhir. に menekankan titik tiba, sedangkan へ (G026) menekankan arahnya.',
  meaningPage: { layout: 'particles', examples: [
    { label: 'に (tujuan)', description: 'Titik tiba perpindahan.', ja: '学校[がっこう]に行[い]きます。', translation: 'Saya pergi ke sekolah. (Tibanya di sekolah.)' },
    { label: 'へ (arah)', description: 'Arah perpindahan.', ja: '学校[がっこう]へ行[い]きます。', translation: 'Saya pergi ke sekolah. (Arahnya ke sekolah.) (G026)' }
  ], note: 'Dua kalimat itu sering bisa saling menggantikan — bedanya hanya nuansa: に menekankan titik tiba, へ menekankan arah. Di ujian N5, keduanya diterima untuk 行[い]く・来[き]る・帰[かえ]る.' },
  particlePages: {
    formation: { heading: 'Tempat tujuan, lalu に.', pattern: 'N (tempat) ＋ に ＋ 行[い]く / 来[き]る / 帰[かえ]る', rows: [
      { use: 'Pergi', ja: '学校[がっこう]に行[い]きます。', translation: 'Pergi ke sekolah.' },
      { use: 'Datang', ja: '日本[にほん]に来[き]ます。', translation: 'Datang ke Jepang.' },
      { use: 'Pulang', ja: '家[いえ]に帰[かえ]ります。', translation: 'Pulang ke rumah.' }
    ], explanation: 'Yang tidak boleh dilakukan: jangan memakai に tujuan dengan kata kerja bukan perpindahan. 学校[がっこう]に勉強[べんきょう]します salah — belajar bukan perpindahan; tempat kegiatan memakai で (G022).', note: 'に tujuan hanya untuk perpindahan. Kalau tempatnya adalah tempat kegiatan, pakai で; kalau hanya keberadaan, に juga dipakai tetapi itu fungsi lain (U06).' },
    examples: { heading: 'Tiga situasi tujuan.',
      sentence: { label: '1 · Kalimat tunggal — pergi ke Kyoto', ja: '来年[らいねん]、京都[きょうと]に行[い]きます。', translation: 'Tahun depan, saya pergi ke Kyoto.' },
      dialogue: { label: '2 · Dialog — bertanya tujuan', turns: [
        { ja: 'A：明日[あした]、どこに行[い]きますか。', translation: 'Besok, kamu pergi ke mana?' },
        { ja: 'B：学校[がっこう]に行[い]きます。', translation: 'Saya pergi ke sekolah.' }
      ], note: 'Bertanya tujuan memakai どこに — kata tanyanya ikut membawa に, dan jawabannya mengulang pola yang sama.' },
      reading: { label: '3 · Bacaan singkat — tiga tujuan', ja: '朝[あさ]、学校[がっこう]に行[い]きます。午後[ごご]、家[いえ]に帰[かえ]ります。来年[らいねん]、日本[にほん]に来[き]ます。', translation: 'Pagi hari, saya pergi ke sekolah. Sore hari, saya pulang ke rumah. Tahun depan, saya datang ke Jepang. Tiga tujuan yang berbeda, semuanya memakai に.' }
    },
    usage: { heading: 'Cara memilih dalam 4 langkah.', steps: [
      'Tanyakan: apakah kata kerjanya perpindahan (pergi / datang / pulang)?',
      'Kalau ya, tanyakan “di mana tibanya?” — tempat itu memakai に atau へ.',
      'Kalau yang ditekankan titik tibanya, pakai に.',
      'Kalau yang ditekankan arahnya, pakai へ (G026).'
    ], borderlineTitle: 'Kasus batas yang wajib dikenali', cases: [
      { ja: '学校[がっこう]に行[い]きます。', description: 'Tibanya di sekolah — pakai に.' },
      { ja: '学校[がっこう]へ行[い]きます。', description: 'Arahnya ke sekolah — pakai へ (G026). Di N5, keduanya benar untuk kalimat ini.' }
    ], note: 'Jangan menghabiskan waktu memilih antara に dan へ untuk 行[い]く・来[き]る・帰[かえ]る — di level ini, keduanya benar. Yang salah adalah memakai に tujuan untuk kata kerja bukan perpindahan.' },
    comparison: { heading: 'に vs へ — titik tiba vs arah.', leftLabel: 'に', rightLabel: 'へ', rows: [
      { aspect: 'Menekankan', left: 'Titik tiba', right: 'Arah perpindahan' },
      { aspect: 'Kata kerja', left: '行[い]く・来[き]る・帰[かえ]る (dan lainnya)', right: '行[い]く・来[き]る・帰[かえ]る saja' },
      { aspect: 'Contoh', left: '学校[がっこう]に行[い]きます。', right: '学校[がっこう]へ行[い]きます。' },
      { aspect: 'Pertanyaan', left: 'どこに～？', right: 'どこへ～？' }
    ], mistakesHeading: 'Kesalahan yang paling sering muncul', mistakes: [
      { wrong: '学校[がっこう]に勉強[べんきょう]します。', right: '学校[がっこう]で勉強[べんきょう]します。', reason: 'に tujuan hanya untuk perpindahan. Belajar adalah kegiatan di tempat — pakai で (G022).' },
      { wrong: 'どこへ行[い]きますか — untuk maksud “di mana tibanya?”', right: 'どこに行[い]きますか。', reason: 'Bertanya titik tiba memakai どこに. どこへ menanyakan arah.' },
      { wrong: '学校[がっこう]に本[ほん]を読[よ]みます。', right: '学校[がっこう]で本[ほん]を読[よ]みます。', reason: 'Membaca adalah kegiatan di tempat — pakai で, bukan に tujuan.' }
    ] },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: { heading: 'Yang perlu diingat.', points: [
      'に menandai titik tiba perpindahan.',
      'に hanya untuk perpindahan — kegiatan di tempat memakai で (G022).',
      'へ arah (G026) menekankan arah; untuk kalimat ini keduanya benar.'
    ], production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan kamu pergi ke Kyoto tahun depan.' } }
  },
  indonesianContrast: 'Bahasa Indonesia memakai satu kata “ke” untuk tujuan dan arah. Bahasa Jepang memisahkan nuansanya: に untuk titik tiba, へ untuk arah — tetapi untuk pergi, datang, dan pulang, keduanya bisa dipakai. Pemula Indonesia sering mengira harus memilih satu yang “benar”; di N5, yang penting adalah tidak memakai に tujuan untuk kata kerja bukan perpindahan.',
  meaning: 'Bayangkan sebuah panah di peta dengan titik di ujungnya. に adalah titik itu: ia menandai tempat perpindahan berakhir. 学校[がっこう]に行[い]きます — perjalanan berakhir di sekolah.\n\nへ arah (G026) adalah panahnya: 学校[がっこう]へ行[い]きます — perjalanannya mengarah ke sekolah. Untuk 行[い]く・来[き]る・帰[かえ]る, titik dan panah menggambarkan perjalanan yang sama, sehingga keduanya benar.\n\nYang tidak bisa dilakukan に tujuan adalah menandai tempat kegiatan atau keberadaan semata. 学校[がっこう]に勉強[べんきょう]します salah karena belajar bukan perpindahan — tempat kegiatan memakai で (G022). Bedakan juga dengan に waktu (G014) dan に penerima (G023): bentuknya sama, kata yang ditempelinya yang membedakan.',
  visual: { kind: 'focus', caption: 'に adalah titik tiba: perjalanan berakhir tepat di tempat itu.', items: [
    { label: 'TITIK TIBA', form: '学校[がっこう]に', description: 'tibanya di sekolah' },
    { label: 'PANAH ARAH', form: '学校[がっこう]へ', description: 'arah perpindahan (G026)' }
  ] },
  decisions: { steps: [
    'Periksa kata kerjanya: apakah perpindahan?',
    'Kalau bukan perpindahan, jangan pakai に tujuan.',
    'Kalau perpindahan, tanyakan “di mana tibanya?” — tempat itu memakai に atau へ.',
    'Tekankan titik tiba → に. Tekankan arah → へ (G026).'
  ], borderline: { situation: 'Kamu pergi ke Kyoto dan ingin menekankan bahwa Kyoto adalah tujuan akhirmu, bukan sekadar arah perjalanan.', choice: '京都[きょうと]に行[い]きます。', reason: 'に menekankan titik tiba. へ juga gramatikal di sini, tetapi nuansanya arah. Pilih に kalau tibanya yang ingin ditekankan.' } },
  comparison: { title: 'Titik tiba atau arah', leftLabel: '学校[がっこう]に行[い]きます。', rightLabel: '学校[がっこう]へ行[い]きます。', rows: [
    { aspect: 'Yang ditekankan', left: 'Titik tibanya.', right: 'Arah perjalanannya.' },
    { aspect: 'Kata kerja', left: '行[い]く・来[き]る・帰[かえ]る.', right: '行[い]く・来[き]る・帰[かえ]る.' },
    { aspect: 'Di N5', left: 'Benar.', right: 'Benar — keduanya diterima.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan rencana tahun depan.', ja: '来年[らいねん]、京都[きょうと]に行[い]きます。', translation: 'Tahun depan, saya pergi ke Kyoto.', note: '京都[きょうと]に menandai titik tiba.' },
    { kind: 'dialogue', context: 'Teman menanyakan tujuanmu besok.', ja: 'A：明日[あした]、どこに行[い]きますか。\nB：学校[がっこう]に行[い]きます。', translation: 'A: Besok, kamu pergi ke mana?\nB: Saya pergi ke sekolah.', note: 'どこに menanyakan titik tiba; jawabannya mengulang に.' },
    { kind: 'reading', context: 'Kamu menulis tiga tujuan dalam sehari dan setahun.', ja: '朝[あさ]、学校[がっこう]に行[い]きます。午後[ごご]、家[いえ]に帰[かえ]ります。来年[らいねん]、日本[にほん]に来[き]ます。', translation: 'Pagi hari, saya pergi ke sekolah. Sore hari, saya pulang ke rumah. Tahun depan, saya datang ke Jepang.', note: 'Tiga kata kerja perpindahan, tiga tujuan — semuanya memakai に.' }
  ],
  production: { prompt: 'Katakan kamu pergi ke Kyoto tahun depan.', given: ['来年[らいねん] — tahun depan', '京都[きょうと] — Kyoto', '行[い]きます — pergi'], rubric: ['Tempat tujuan memakai に.', '来年[らいねん] berada di awal sebagai keterangan waktu.', 'Kalimat memakai ます sebagai penutup.'], sample: '来年[らいねん]、京都[きょうと]に行[い]きます。', translation: 'Tahun depan, saya pergi ke Kyoto.', note: 'へ juga benar di kalimat ini — tetapi produksi ini meminta に, jadi pakai に.' },
  questions: [
    { prompt: 'Kamu pergi ke sekolah besok. Lengkapi kalimatmu dengan penanda titik tiba.', stem: '明日[あした]、学校[がっこう]＿＿行[い]きます。', options: ['で', 'を', 'へ', 'に'], answer: 3, feedback: ['で menandai tempat kegiatan, bukan titik tiba.', 'を menandai objek; tempat bukan objek.', 'へ benar sebagai arah — tetapi soal meminta penanda titik tiba.', 'Tepat. に menandai sekolah sebagai titik tiba.'] },
    { prompt: 'Apa yang ditekankan に dalam kalimat berikut?', stem: '日本[にほん]に来[き]ます。', options: ['Arah perjalanannya ke Jepang.', 'Titik tibanya di Jepang.', 'Tempat kegiatan di Jepang.', 'Waktu kedatangannya.'], answer: 1, feedback: ['Arah ditekankan oleh へ (G026).', 'Tepat. に menekankan titik tiba di Jepang.', 'Tempat kegiatan memakai で (G022).', 'Waktu memakai に (G014) — tetapi di sini に menempel pada tempat, bukan waktu.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '学校[がっこう]に勉強[べんきょう]します。', options: ['学校[がっこう]で勉強[べんきょう]します。', '学校[がっこう]へ勉強[べんきょう]します。', '学校[がっこう]を勉強[べんきょう]します。', '学校[がっこう]に勉強[べんきょう]です。'], answer: 0, feedback: ['Tepat. Belajar adalah kegiatan di tempat — pakai で.', 'へ hanya untuk perpindahan; belajar bukan perpindahan.', 'を menandai objek; sekolah bukan objek belajar di sini.', 'Kalimat ini kehilangan kata kerjanya.'] },
    { prompt: 'Lihat gambar: Ani datang ke Jepang tahun depan. Pilih kalimat yang sesuai.', stem: '', options: ['アニさんは日本[にほん]で来[き]ます。', 'アニさんは日本[にほん]を来[き]ます。', 'アニさんは日本[にほん]に来[き]ます。', 'アニさんは日本[にほん]が来[き]ます。'], answer: 2, feedback: ['で menandai tempat kegiatan, bukan titik tiba.', 'を menandai objek; Jepang bukan objek.', 'Tepat. に menandai Jepang sebagai titik tiba.', 'が menandai pelaku; Jepang bukan pelaku.'] }
  ],
  summary: ['に menandai titik tiba perpindahan.', 'に hanya untuk perpindahan — kegiatan di tempat memakai で (G022).', 'へ arah (G026) menekankan arah; untuk kalimat ini keduanya benar.']
};
