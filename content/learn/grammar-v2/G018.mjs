export default {
  id: 'G018',
  heading: 'Angka pada jam atau panjang waktu?',
  definition: 'ごろ memperkirakan titik waktu; ぐらい memperkirakan jumlah atau durasi.',
  indonesianContrast: '“Sekitar dua” dalam bahasa Indonesia bisa merujuk pukul dua atau dua jam. Dalam bahasa Jepang, tentukan dulu apakah angka menunjuk kapan atau berapa lama: 時[じ] dan 時間[じかん] berbeda fungsi.',
  meaning: 'Untuk waktu pada jam, ごろ memberi kelonggaran di sekitar titik tersebut. 二時[にじ]ごろ berarti sekitar pukul dua; bukan janji tepat pada menit itu. Untuk durasi, ぐらい memperkirakan panjang waktu: 二時間[にじかん]ぐらい berarti sekitar dua jam. Bentuk yang sama juga mengikuti jumlah, misalnya 三人[さんにん]ぐらい untuk sekitar tiga orang.\n\nJangan memilih hanya dari angka “dua”. Baca satuannya. Dalam percakapan, ぐらい juga dapat mengikuti waktu pada jam. Itu bukan otomatis kesalahan; pelajaran ini menggunakan ごろ untuk memperjelas titik waktu dan ぐらい untuk durasi atau jumlah.',
  visual: { kind: 'timeline', caption: 'Dua titik pada jam berbeda dari panjang kegiatan di antaranya.', items: [
    { label: 'Titik awal perkiraan', form: '二時[にじ]ごろ', description: 'Sekitar pukul dua: kapan kegiatan dimulai.' },
    { label: 'Panjang kegiatan', form: '一時間[いちじかん]ぐらい', description: 'Sekitar satu jam: berapa lama kegiatannya.' },
    { label: 'Titik akhir perkiraan', form: '三時[さんじ]ごろ', description: 'Sekitar pukul tiga: titik lain pada jam.' }
  ] },
  decisions: { steps: [
    'Tanyakan apa yang hendak diperkirakan: kapan, berapa lama, atau berapa banyak?',
    'Untuk titik waktu pada jam, gunakan satuan jam tanpa 間[かん], lalu tambahkan ごろ.',
    'Untuk lama waktu atau jumlah, pertahankan satuannya lalu tambahkan ぐらい.',
    'Periksa kembali terjemahannya: “pukul” harus tetap berbeda dari “selama”.'
  ], borderline: { situation: 'Teman mengatakan akan tiba sekitar pukul empat dengan ungkapan 四時[よじ]ぐらい. Apakah kamu harus menganggapnya salah?', choice: 'Untuk pola dasar yang sedang dilatih, tulis 四時[よじ]ごろ.', reason: 'ぐらい dapat dipakai dengan jam dalam percakapan. Maknanya tetap perkiraan waktu tiba, bukan durasi empat jam. ごろ membuat fungsi titik waktu lebih jelas dalam latihan ini.' } },
  comparison: { title: 'Titik waktu dan durasi', leftLabel: '二時[にじ]ごろ', rightLabel: '二時間[にじかん]ぐらい', rows: [
    { aspect: 'Pertanyaan yang dijawab', left: 'Sekitar pukul berapa?', right: 'Kira-kira berapa lama?' },
    { aspect: 'Yang diukur', left: 'Letak pada jam.', right: 'Panjang waktu kegiatan.' },
    { aspect: 'Informasi yang belum diketahui', left: 'Tidak memberi tahu lamanya kegiatan.', right: 'Tidak memberi tahu jam mulai.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Sebelum tidur, kamu memberi tahu keluarga perkiraan jam bangun besok.', ja: '七時[しちじ]ごろ起[お]きます。', translation: 'Saya bangun sekitar pukul tujuh.', note: '七時[しちじ] adalah titik pada jam. ごろ memberi sedikit kelonggaran waktu.' },
    { kind: 'dialogue', context: 'Teman ingin tahu kapan kamu pulang dari perpustakaan, bukan berapa lama kamu di sana.', ja: 'A：何時[なんじ]ごろ帰[かえ]りますか。\nB：四時[よじ]ごろです。', translation: 'A: Pulang sekitar pukul berapa?\nB: Sekitar pukul empat.', note: 'Jawaban singkat mempertahankan ごろ karena informasi yang diminta ialah titik waktu.' },
    { kind: 'reading', context: 'Kamu menulis jadwal belajar sore agar teman tahu kapan bisa bertemu.', ja: '二時[にじ]ごろから勉強[べんきょう]します。一時間[いちじかん]ぐらい勉強[べんきょう]します。三時[さんじ]ごろ帰[かえ]ります。', translation: 'Saya mulai belajar sekitar pukul dua. Saya belajar sekitar satu jam. Saya pulang sekitar pukul tiga.', note: 'Jam mulai dan pulang memakai ごろ. Lama belajar memakai ぐらい; ketiga informasi ini saling melengkapi.' }
  ],
  production: { prompt: 'Kirim dua kalimat kepada teman: perkiraan jam mulai belajar dan perkiraan lamanya. Gunakan angka yang diberikan.', given: ['八時[はちじ] — pukul delapan', '二時間[にじかん] — dua jam', '勉強[べんきょう]します — belajar'], rubric: ['Jam mulai memakai ごろ dan dapat diikuti から.', 'Durasi memakai 二時間[にじかん]ぐらい, tanpa mengubahnya menjadi pukul dua.', 'Dua kalimat menyampaikan kapan dan berapa lama secara terpisah.'], sample: '八時[はちじ]ごろから勉強[べんきょう]します。二時間[にじかん]ぐらい勉強[べんきょう]します。', translation: 'Saya mulai belajar sekitar pukul delapan. Saya belajar sekitar dua jam.', note: 'Nilai sendiri apakah teman dapat membedakan jam mulai dari lama belajar.' },
  questions: [
    { prompt: 'Kamu punya waktu belajar sekitar dua jam sebelum makan. Lengkapi keterangan lamanya.', stem: '二時間[にじかん]＿＿勉強[べんきょう]します。', options: ['ごろ', 'ぐらい', 'の', 'ですか'], answer: 1, feedback: ['ごろ memperkirakan titik waktu, sedangkan 二時間[にじかん] adalah durasi.', 'Tepat. ぐらい memperkirakan durasi dua jam yang tersedia untuk belajar.', 'の tidak memberi arti “sekitar” dan tidak membentuk keterangan durasi ini.', 'ですか tidak dapat menghubungkan durasi dengan 勉強[べんきょう]します; itu bukan penanda perkiraan.'] },
    { prompt: 'Apa yang dapat disimpulkan dari pesan berikut?', stem: '六時[ろくじ]ごろ帰[かえ]ります。', options: ['Pembicara pulang selama enam jam.', 'Pembicara pasti pulang tepat pukul enam.', 'Pembicara pulang sekitar pukul enam.', 'Pembicara pulang enam kali.'], answer: 2, feedback: ['六時[ろくじ] menunjuk pukul enam, bukan durasi enam jam.', 'ごろ memberi perkiraan, sehingga pesan tidak menjanjikan menit yang tepat.', 'Tepat. Pesan memberi perkiraan titik waktu pulang.', 'Angka pada 六時[ろくじ] menyatakan jam, bukan jumlah kejadian pulang.'] },
    { prompt: 'Penulis bermaksud “belajar selama kira-kira tiga jam”. Pilih perbaikannya.', stem: '三時間[さんじかん]ごろ勉強[べんきょう]します。', options: ['三時[さんじ]ごろ勉強[べんきょう]します。', '三時間[さんじかん]ですか。', '三時[さんじ]まで勉強[べんきょう]します。', '三時間[さんじかん]ぐらい勉強[べんきょう]します。'], answer: 3, feedback: ['Kalimat ini gramatikal, tetapi berarti belajar sekitar pukul tiga. Durasi yang dimaksud hilang.', 'Ini pertanyaan “apakah tiga jam?”, bukan pernyataan lama belajar yang diminta.', 'Kalimat ini gramatikal, tetapi memberi batas sampai pukul tiga tanpa memastikan durasi tiga jam.', 'Tepat. Pertahankan 三時間[さんじかん] sebagai durasi dan ganti ごろ dengan ぐらい.'] },
    { prompt: 'Isi pesan: “Saya pulang sekitar pukul sembilan. Saya belajar sekitar satu jam.” Pilih pasangan berurutan.', stem: '九時[くじ]＿＿帰[かえ]ります。一時間[いちじかん]＿＿勉強[べんきょう]します。', options: ['ごろ ／ ぐらい', 'ぐらい ／ ごろ', 'ごろ ／ ごろ', 'まで ／ ぐらい'], answer: 0, feedback: ['Tepat. 九時[くじ] adalah titik waktu dan 一時間[いちじかん] adalah durasi.', 'ぐらい pada jam dapat muncul dalam percakapan, tetapi ごろ pada 一時間[いちじかん] tidak tepat untuk durasi ini.', 'ごろ pertama sesuai dengan jam pulang; ごろ kedua tidak membentuk perkiraan durasi.', 'まで memberi batas “sampai pukul sembilan”, bukan perkiraan jam pulang yang diminta.'] }
  ],
  summary: ['ごろ memperkirakan kapan; ぐらい memperkirakan jumlah atau lama.', 'Bedakan 二時[にじ] pada jam dari 二時間[にじかん] sebagai durasi.', 'Perkiraan tidak menjamin angka atau menit yang tepat.']
};
