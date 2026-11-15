export default {
  id: 'G040',
  heading: 'Sifat tetap utuh sebelum です',
  definition: 'Kata sifat い yang menjadi predikat positif nonlampau mempertahankan い terakhir, lalu menerima です untuk kesopanan.',
  indonesianContrast: '“Buku ini menarik” dalam bahasa Indonesia tidak memerlukan penanda sopan pada kata “menarik”. Dalam bahasa Jepang, です memberi kesopanan pada predikat sifat. Jangan meniru akhiran ます dari kata kerja atau membuang い seolah-olah itu akhiran yang harus diganti.',
  meaning: 'この本[ほん]は面白[おもしろ]いです menyatakan bahwa buku ini menarik. 面白[おもしろ]い membawa makna sifat dan tetap lengkap sebelum です. Pola ini dipakai untuk deskripsi positif sekarang atau sifat umum, bukan khusus peristiwa lampau.\n\nArti sifat bergantung pada benda dan situasi. 高[たか]い tentang harga jam berarti mahal; tentang tinggi gunung berarti tinggi. Kenali juga kelompok katanya: きれい termasuk kata sifat な meskipun bunyinya berakhir い. Bentuk negatif, lampau, dan pola sifat な dipelajari terpisah; latihan ini hanya memakai predikat positif kata sifat い.',
  visual: { kind: 'anatomy', caption: 'Kata sifat tetap lengkap; です menambahkan kesopanan.', items: [
    { label: 'Yang dibicarakan', form: 'この本[ほん]は', description: 'Buku ini menjadi topik deskripsi.' },
    { label: 'Sifat lengkap', form: '面白[おもしろ]い', description: 'Makna “menarik”, termasuk い terakhir.' },
    { label: 'Penutup sopan', form: 'です。', description: 'Mengakhiri pernyataan dengan sopan.' }
  ] },
  decisions: { steps: [
    'Tentukan benda atau orang yang akan dideskripsikan dan sifat yang sesuai.',
    'Pastikan kata itu memang kata sifat い; bunyi akhir saja tidak cukup.',
    'Untuk pernyataan positif nonlampau, pertahankan kata sifat lengkap dan tambahkan です.',
    'Baca maknanya dalam konteks: apakah yang dinilai harga, ukuran, atau kesan?'
  ], borderline: { situation: 'Di toko, kamu menunjuk jam di rak tinggi. Teman bertanya tentang harganya, bukan letak raknya.', choice: 'この時計[とけい]は高[たか]いです。', reason: 'Karena yang ditanyakan harga, 高[たか]い berarti mahal. Kata yang sama dapat berarti tinggi pada konteks lain; です tidak memilih makna tersebut untukmu.' } },
  comparison: { title: 'Deskripsi sopan dan deskripsi akrab', leftLabel: '面白[おもしろ]いです。', rightLabel: '面白[おもしろ]い。', rows: [
    { aspect: 'Isi deskripsi', left: 'Menarik.', right: 'Menarik.' },
    { aspect: 'Gaya ujaran', left: 'Sopan; sesuai dengan pola yang dilatih.', right: 'Bentuk biasa; dapat dipakai dalam percakapan akrab.' },
    { aspect: 'Bagian kata sifat', left: 'い tetap ada sebelum です.', right: 'い tetap ada meskipun tanpa です.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu baru membuka buku dari perpustakaan dan memberi kesan kepada petugas.', ja: 'この本[ほん]は面白[おもしろ]いです。', translation: 'Buku ini menarik.', note: '面白[おもしろ]い tidak kehilangan い saat dijadikan predikat sopan.' },
    { kind: 'dialogue', context: 'Teman memeriksa harga jam yang kamu pilih di etalase.', ja: 'A：この時計[とけい]は高[たか]いですか。\nB：いいえ、安[やす]いです。', translation: 'A: Apakah jam ini mahal?\nB: Tidak, harganya murah.', note: 'Jawaban memilih sifat lain, 安[やす]い, untuk menyatakan murah. Kedua sifat tetap lengkap sebelum です.' },
    { kind: 'reading', context: 'Kamu mengirim deskripsi singkat rumah keluarga agar teman dapat membayangkannya.', ja: '私[わたし]の家[いえ]は小[ちい]さいです。窓[まど]は大[おお]きいです。部屋[へや]は明[あか]るいです。', translation: 'Rumah saya kecil. Jendelanya besar. Kamarnya terang.', note: 'Tiga sifat positif memakai pola yang sama, tetapi setiap kalimat memiliki topik deskripsinya sendiri.' }
  ],
  production: { prompt: 'Kamu memotret rumah dan jendelanya. Tulis dua deskripsi sopan sesuai informasi yang diberikan.', given: ['家[いえ] — rumah; 小[ちい]さい — kecil', '窓[まど] — jendela; 大[おお]きい — besar'], rubric: ['Rumah dideskripsikan kecil dan jendela besar.', 'い terakhir pada kedua kata sifat tetap ada.', 'Kedua pernyataan diakhiri です tanpa menyisipkan な atau ます.'], sample: '家[いえ]は小[ちい]さいです。窓[まど]は大[おお]きいです。', translation: 'Rumahnya kecil. Jendelanya besar.', note: 'Periksa akhir setiap predikat, lalu pastikan setiap sifat melekat pada benda yang benar.' },
  questions: [
    { prompt: 'Kamu menunjukkan harga murah sebuah tas kepada petugas toko. Pilih pernyataan sopan yang sesuai.', stem: '', options: ['このかばんは安[やす]いですか。', 'このかばんは高[たか]いです。', 'このかばんは安[やす]いです。', 'このかばんは安[やす]います。'], answer: 2, feedback: ['Kalimat ini gramatikal, tetapi bertanya apakah tasnya murah. Kamu diminta menyatakan harganya.', 'Kalimat ini gramatikal, tetapi 高[たか]い berarti mahal dalam konteks harga; informasinya berlawanan.', 'Tepat. 安[やす]い tetap utuh sebelum です dan menyatakan murah dengan sopan.', 'ます tidak langsung melekat pada kata sifat 安[やす]い. Gunakan 安[やす]いです.'] },
    { prompt: 'Dalam percakapan yang sedang membahas harga, apa makna deskripsi berikut?', stem: 'この時計[とけい]は高[たか]いです。', options: ['Jam ini mahal, dinyatakan dengan sopan.', 'Jam ini berada di rak tinggi, dan hanya itu maknanya.', 'Pembicara sedang bertanya berapa harga jam.', 'Jam ini murah, dinyatakan dengan sopan.'], answer: 0, feedback: ['Tepat. Konteks harga membuat 高[たか]い berarti mahal; です memberi kesopanan.', '高[たか]い dapat berarti tinggi dalam konteks lain, tetapi konteks soal secara khusus membahas harga.', 'Tidak ada pertanyaan pada kalimat tersebut; ini pernyataan tentang harga.', 'Murah ialah 安[やす]い. 高[たか]い menyatakan mahal pada konteks ini.'] },
    { prompt: 'Pemula ingin menyatakan “Rumah itu besar” secara sopan. Pilih perbaikan yang mempertahankan maknanya.', stem: 'あの家[いえ]は大[おお]きいなです。', options: ['あの家[いえ]は大[おお]きです。', 'あの家[いえ]は大[おお]きいです。', 'あの家[いえ]は大[おお]きいます。', 'あの家[いえ]は小[ちい]さいです。'], answer: 1, feedback: ['い terakhir harus tetap ada pada predikat positif 大[おお]きいです.', 'Tepat. Hapus な yang tidak diperlukan dan pertahankan 大[おお]きい sebelum です.', 'ます tidak menutup predikat kata sifat い pada pola ini.', 'Kalimat ini gramatikal, tetapi berarti rumah itu kecil sehingga mengubah deskripsi yang dimaksud.'] },
    { prompt: 'Lengkapi deskripsi positif sopan buku yang menarik.', stem: 'この本[ほん]は面白[おもしろ]い＿＿。', options: ['ます', 'なです', 'か', 'です'], answer: 3, feedback: ['ます dipakai dengan pangkal kata kerja, bukan langsung setelah 面白[おもしろ]い.', 'な tidak disisipkan antara kata sifat い dan です.', 'か saja tidak membentuk pernyataan positif sopan yang diminta; juga mengubahnya menjadi pertanyaan.', 'Tepat. 面白[おもしろ]いです mempertahankan い dan menutup deskripsi dengan sopan.'] }
  ]
};
