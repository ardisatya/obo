export default {
  id: 'G124',
  title: 'Menyatakan pertentangan dengan ～が',
  heading: 'が membalik arah: “tetapi...”',
  definition: 'Bahasa Indonesia memakai “tetapi / namun” di awal kalimat kedua. Bahasa Jepang memakai が yang menempel di akhir kalimat pertama: kalimat pertama ＋ が、kalimat kedua. が yang sama juga dipakai sebagai penanda subjek (G033) — yang membedakan adalah posisinya: di tengah kalimat sebagai penghubung, bukan setelah kata benda.',
  meaningPage: { layout: 'particles', examples: [
    { label: 'が (pertentangan)', description: 'Penghubung dua kalimat yang bertentangan.', ja: 'この本[ほん]は安[やす]いですが、面白[おもしろ]くないです。', translation: 'Buku ini murah, tetapi tidak menarik.' },
    { label: 'が (subjek)', description: 'Penanda subjek.', ja: '私[わたし]が学生[がくせい]です。', translation: 'Saya yang pelajar. (G033)' }
  ], note: 'Uji cepatnya: kalau が berada setelah kata benda dan sebelum predikat, itu penanda subjek (G033). Kalau が berada di akhir kalimat pertama sebelum kalimat kedua, itu penghubung pertentangan (bab ini).' },
  particlePages: {
    formation: { heading: 'Kalimat pertama, lalu が, lalu kalimat kedua.', pattern: 'Kalimat 1 ＋ が、Kalimat 2', rows: [
      { use: 'Murah tetapi', ja: 'この本[ほん]は安[やす]いですが、面白[おもしろ]くないです。', translation: 'Buku ini murah, tetapi tidak menarik.' },
      { use: 'Suka tetapi', ja: '日本語[にほんご]は好[す]きですが、難[むずか]しいです。', translation: 'Saya suka bahasa Jepang, tetapi bahasa Jepang sulit.' },
      { use: 'Bentuk biasa', ja: 'この本[ほん]は安[やす]いが、面白[おもしろ]くない。', translation: 'Buku ini murah, tetapi tidak menarik. (Bentuk biasa — di N5, pakai bentuk sopan.)' }
    ], explanation: 'Yang tidak boleh dilakukan: jangan menaruh が di awal kalimat kedua seperti “tetapi”. が、面白[おもしろ]くないです salah — が selalu menempel di akhir kalimat pertama. Dan jangan memakai が pertentangan setelah kata benda: 本[ほん]が面白[おもしろ]くないです berarti “buku yang tidak menarik” sebagai subjek — bukan “tetapi”.', note: 'Di N5, kalimat pertama memakai bentuk sopan (です/ます) sebelum が. Bentuk biasa (だ/る) sebelum が dipelajari di tingkat lanjut.' },
    examples: { heading: 'Tiga situasi pertentangan.',
      sentence: { label: '1 · Kalimat tunggal — murah tetapi tidak menarik', ja: 'この本[ほん]は安[やす]いですが、面白[おもしろ]くないです。', translation: 'Buku ini murah, tetapi tidak menarik.' },
      dialogue: { label: '2 · Dialog — suka tetapi sulit', turns: [
        { ja: 'A：日本語[にほんご]は好[す]きですか。', translation: 'Apakah kamu suka bahasa Jepang?' },
        { ja: 'B：はい、好[す]きですが、難[むずか]しいです。', translation: 'Ya, saya suka, tetapi sulit.' }
      ], note: 'Jawaban B memakai が untuk menambahkan sisi yang bertentangan — “suka” di satu sisi, “sulit” di sisi lain. Tanpa が, dua pernyataan itu hanya berdiri berdampingan.' },
      reading: { label: '3 · Bacaan singkat — dua kamar', ja: 'この部屋[へや]は大[おお]きいですが、暗[くら]いです。あの部屋[へや]は小[ちい]さいですが、明[あか]るいです。', translation: 'Kamar ini besar, tetapi gelap. Kamar itu kecil, tetapi terang. Dua pertentangan, polanya sama.' }
    },
    usage: { heading: 'Cara menyusunnya dalam 4 langkah.', steps: [
      'Tulis kalimat pertama — sisi yang diakui dulu.',
      'Akhiri kalimat pertama dengan が (bentuk sopan: です/ます ＋ が).',
      'Tulis kalimat kedua — sisi yang bertentangan.',
      'Periksa: apakah kedua sisinya memang bertentangan? Kalau tidak, が tidak dibutuhkan.'
    ], borderlineTitle: 'Kasus batas yang wajib dikenali', cases: [
      { ja: 'この本[ほん]は安[やす]いですが、面白[おもしろ]くないです。', description: 'Murah vs tidak menarik — bertentangan, pakai が.' },
      { ja: 'この本[ほん]は安[やす]いです。面白[おもしろ]いです。', description: 'Murah dan menarik — tidak bertentangan, tanpa が.' }
    ], note: 'が pertentangan tidak selalu berarti “tetapi” yang keras — kadang hanya “namun” yang lembut, atau sekadar pengantar: “maaf, tetapi...”. Di N5, latihannya memakai pertentangan yang jelas.' },
    comparison: { heading: 'が pertentangan vs が subjek (G033).', leftLabel: 'が (pertentangan)', rightLabel: 'が (subjek)', rows: [
      { aspect: 'Posisi', left: 'Akhir kalimat pertama', right: 'Setelah kata benda' },
      { aspect: 'Menghubungkan', left: 'Dua kalimat', right: 'Subjek dengan predikat' },
      { aspect: 'Contoh', left: '安[やす]いですが、面白[おもしろ]くないです。', right: '私[わたし]が学生[がくせい]です。' },
      { aspect: 'Bab', left: 'Bab ini (G124)', right: 'G033 (U06)' }
    ], mistakesHeading: 'Kesalahan yang paling sering muncul', mistakes: [
      { wrong: 'が、面白[おもしろ]くないです。', right: '安[やす]いですが、面白[おもしろ]くないです。', reason: 'が tidak pernah berdiri di awal kalimat seperti “tetapi”. Ia selalu menempel di akhir kalimat pertama.' },
      { wrong: 'この本[ほん]は安[やす]いです、面白[おもしろ]くないです。', right: 'この本[ほん]は安[やす]いですが、面白[おもしろ]くないです。', reason: 'Tanpa が, hubungan pertentangannya tidak ditandai — dua kalimat hanya berdiri berdampingan.' },
      { wrong: '本[ほん]が面白[おもしろ]くないです — untuk maksud “buku ini murah, tetapi tidak menarik”', right: 'この本[ほん]は安[やす]いですが、面白[おもしろ]くないです。', reason: 'が setelah 本[ほん] adalah penanda subjek (G033), bukan penghubung pertentangan. Pertentangan memakai が di akhir kalimat pertama.' }
    ] },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: { heading: 'Yang perlu diingat.', points: [
      'が pertentangan: kalimat pertama ＋ が、kalimat kedua.',
      'が tidak pernah berdiri di awal kalimat seperti “tetapi”.',
      'が setelah kata benda adalah penanda subjek (G033) — bedakan posisinya.'
    ], production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan buku ini murah, tetapi tidak menarik.' } }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “tetapi” di awal kalimat kedua. Bahasa Jepang memakai が di akhir kalimat pertama — posisinya terbalik. Pemula Indonesia sering menaruh が di awal kalimat kedua seperti “tetapi”, atau lupa menaruhnya sama sekali dan hanya menulis dua kalimat berdampingan.',
  meaning: 'Bayangkan dua sisi koin: sisi pertama diakui, sisi kedua membaliknya. が adalah tepi koin itu: この本[ほん]は安[やす]いですが、面白[おもしろ]くないです — sisi pertama “murah”, sisi kedua “tidak menarik”, dan が menghubungkan keduanya.\n\nKarena itu が pertentangan selalu berada di akhir kalimat pertama. Ia bukan kata yang berdiri sendiri seperti “tetapi” — ia adalah penempel yang menutup kalimat pertama dan membuka kalimat kedua.\n\nJangan campur が pertentangan dengan が subjek (G033). Keduanya memakai bentuk yang sama — yang membedakan adalah posisinya: setelah kata benda berarti penanda subjek; di akhir kalimat berarti penghubung pertentangan. 私[わたし]が学生[がくせい]です (subjek) vs 安[やす]いですが、面白[おもしろ]くないです (pertentangan).',
  visual: { kind: 'focus', caption: 'が adalah tepi koin: sisi pertama diakui, sisi kedua membaliknya.', items: [
    { label: 'SISI PERTAMA', form: '安[やす]いですが', description: 'kalimat pertama diakui, ditutup が' },
    { label: 'SISI KEDUA', form: '面白[おもしろ]くないです', description: 'kalimat kedua membaliknya' }
  ] },
  decisions: { steps: [
    'Tulis kalimat pertama — sisi yang diakui dulu.',
    'Akhiri kalimat pertama dengan が.',
    'Tulis kalimat kedua — sisi yang bertentangan.',
    'Periksa posisinya: が di akhir kalimat pertama, bukan di awal kalimat kedua.'
  ], borderline: { situation: 'Kamu suka bahasa Jepang, tetapi menurutmu sulit. Kamu ingin menyampaikan keduanya dalam satu kalimat.', choice: '日本語[にほんご]は好[す]きですが、難[むずか]しいです。', reason: '“Suka” dan “sulit” bertentangan secara harapan — yang disukai biasanya mudah. が menandai pertentangan itu. Kalau kedua sisinya tidak bertentangan, が tidak dipakai.' } },
  comparison: { title: 'Penghubung atau penanda subjek', leftLabel: '安[やす]いですが、面白[おもしろ]くないです。', rightLabel: '私[わたし]が学生[がくせい]です。', rows: [
    { aspect: 'Posisi が', left: 'Akhir kalimat pertama.', right: 'Setelah kata benda.' },
    { aspect: 'Fungsi', left: 'Menghubungkan dua kalimat yang bertentangan.', right: 'Menandai subjek.' },
    { aspect: 'Bab', left: 'Bab ini (G124).', right: 'G033.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menilai buku yang baru dibeli.', ja: 'この本[ほん]は安[やす]いですが、面白[おもしろ]くないです。', translation: 'Buku ini murah, tetapi tidak menarik.', note: 'が menutup kalimat pertama (murah) dan membuka kalimat kedua (tidak menarik).' },
    { kind: 'dialogue', context: 'Teman menanyakan pendapatmu tentang bahasa Jepang.', ja: 'A：日本語[にほんご]は好[す]きですか。\nB：はい、好[す]きですが、難[むずか]しいです。', translation: 'A: Apakah kamu suka bahasa Jepang?\nB: Ya, saya suka, tetapi sulit.', note: 'Jawaban B memakai が untuk menambahkan sisi yang bertentangan.' },
    { kind: 'reading', context: 'Kamu membandingkan dua kamar penginapan.', ja: 'この部屋[へや]は大[おお]きいですが、暗[くら]いです。あの部屋[へや]は小[ちい]さいですが、明[あか]るいです。', translation: 'Kamar ini besar, tetapi gelap. Kamar itu kecil, tetapi terang.', note: 'Dua pertentangan dalam dua kalimat, polanya sama.' }
  ],
  production: { prompt: 'Katakan buku ini murah, tetapi tidak menarik.', given: ['この本[ほん] — buku ini', '安[やす]いです — murah', '面白[おもしろ]くないです — tidak menarik'], rubric: ['Kalimat pertama ditutup dengan が.', 'Kalimat kedua menyatakan sisi yang bertentangan.', 'Tidak ada が di awal kalimat kedua.'], sample: 'この本[ほん]は安[やす]いですが、面白[おもしろ]くないです。', translation: 'Buku ini murah, tetapi tidak menarik.', note: 'Jangan menulis “が、面白[おもしろ]くないです” — が selalu menempel di akhir kalimat pertama.' },
  questions: [
    { prompt: 'Buku ini murah, tetapi tidak menarik. Lengkapi kalimatmu.', stem: 'この本[ほん]は安[やす]いです＿＿、面白[おもしろ]くないです。', options: ['に', 'が', 'を', 'で'], answer: 1, feedback: ['に tidak menghubungkan dua kalimat yang bertentangan.', 'Tepat. が menempel di akhir kalimat pertama sebagai penghubung pertentangan.', 'を menandai objek; bukan penghubung kalimat.', 'で menandai tempat atau alat, bukan penghubung kalimat.'] },
    { prompt: 'Apa peran が dalam kalimat berikut?', stem: '日本語[にほんご]は好[す]きですが、難[むずか]しいです。', options: ['Menandai subjek “bahasa Jepang”.', 'Menghubungkan dua kalimat yang bertentangan.', 'Menandai objek yang disukai.', 'Menanyakan apakah sulit.'], answer: 1, feedback: ['Subjeknya ditandai は di sini, bukan が.', 'Tepat. が menghubungkan “suka” dan “sulit” yang bertentangan.', 'Objek rasa ditandai が — tetapi が di sini berada di akhir kalimat, bukan setelah kata benda.', 'Kalimat ini pernyataan, bukan pertanyaan.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: 'が、面白[おもしろ]くないです。', options: ['安[やす]いですが、面白[おもしろ]くないです。', '面白[おもしろ]くないですが、安[やす]いです。', '安[やす]いです、面白[おもしろ]くないです。', '安[やす]いが面白[おもしろ]くないです。'], answer: 0, feedback: ['Tepat. が menempel di akhir kalimat pertama, bukan berdiri di awal.', 'Urutannya terbalik: sisi yang diakui dulu, sisi yang bertentangan belakangan.', 'Tanpa が, hubungan pertentangannya tidak ditandai.', 'Kalimat ini memakai bentuk biasa sebelum が — di N5, pakai bentuk sopan (です).'] },
    { prompt: 'Lihat gambar: kamar ini besar, tetapi gelap. Pilih kalimat yang sesuai.', stem: '', options: ['この部屋[へや]は大[おお]きいですが、暗[くら]いです。', 'この部屋[へや]は大[おお]きいです、暗[くら]いです。', 'この部屋[へや]が大[おお]きいです、暗[くら]いです。', 'この部屋[へや]は大[おお]きいが、暗[くら]いです。'], answer: 0, feedback: ['Tepat. が menutup kalimat pertama dan menghubungkan pertentangannya.', 'Tanpa が, hubungan pertentangannya tidak ditandai.', 'が setelah 部屋[へや] adalah penanda subjek (G033), bukan penghubung.', 'Bentuk biasa sebelum が dipelajari di tingkat lanjut; di N5 pakai bentuk sopan.'] }
  ],
  summary: ['が pertentangan: kalimat pertama ＋ が、kalimat kedua.', 'が tidak pernah berdiri di awal kalimat seperti “tetapi”.', 'が setelah kata benda adalah penanda subjek (G033) — bedakan posisinya.']
};
