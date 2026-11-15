export default {
  id: 'G115',
  title: 'Membandingkan dengan AはBより～',
  heading: 'Satu kalimat utuh untuk “A lebih ... daripada B”.',
  definition: 'Ini bukan bentuk kata dan bukan partikel tunggal — ini pola kalimat utuh (Sentence patterns). Bahasa Indonesia menaruh “lebih” sebelum sifat dan “daripada” sebelum pembandingnya. Bahasa Jepang membaliknya: pembandingnya datang duluan ditandai より, sifatnya — tanpa kata “lebih” — menutup kalimat.',
  meaningPage: { layout: 'sentence-patterns', example: { ja: '東京[とうきょう]は北海道[ほっかいどう]より暑[あつ]いです。', translation: 'Tokyo lebih panas daripada Hokkaido.' } },
  sentencePages: {
    formation: {
      heading: 'Tiga slot, urutannya tidak bisa ditukar.', pattern: 'A は B より ＋ い形容詞[けいようし] / な形容詞[けいようし] ＋ です',
      rows: [
        { use: 'Sifat-i', ja: 'この本[ほん]はあの本[ほん]よりおもしろいです。', translation: 'Buku ini lebih menarik daripada buku itu.' },
        { use: 'Sifat-na', ja: '電車[でんしゃ]はバスより便利[べんり]です。', translation: 'Kereta lebih praktis daripada bus.' },
        { use: 'Pertanyaan', ja: 'AとBと、どちらが大[おお]きいですか。', translation: 'Antara A dan B, mana yang lebih besar?' }
      ],
      explanation: 'Variasi tanya yang wajib: untuk bertanya “mana yang lebih...”, B tidak ditandai より melainkan pola AとBとどちらが～ですか, dan jawabannya memakai ～のほうが～ (pola pasangannya).',
      note: 'Yang tidak boleh dilakukan: jangan menambahkan kata “lebih” terpisah. より lebih 暑[あつ]い tidak ada — makna “lebih” sudah terkandung dalam konstruksi より ＋ sifat positif biasa.'
    },
    examples: {
      heading: 'Tiga situasi perbandingan.',
      sentence: { label: '1 · Kalimat tunggal — harga', ja: 'このかばんはあのかばんより安[やす]いです。', translation: 'Tas ini lebih murah daripada tas itu.' },
      dialogue: {
        label: '2 · Dialog — bertanya dan menjawab “mana yang lebih”',
        turns: [
          { ja: 'A：飛行機[ひこうき]と電車[でんしゃ]と、どちらが速[はや]いですか。', translation: 'Antara pesawat dan kereta, mana yang lebih cepat?' },
          { ja: 'B：飛行機[ひこうき]のほうが速[はや]いです。', translation: 'Pesawat yang lebih cepat.' }
        ],
        note: 'Perhatikan pasangan polanya: pertanyaan memakai どちらが, jawaban memakai のほうが — bukan mengulang より. Itulah sebabnya Perbandingan bab ini memasangkan より dengan ほうが.'
      },
      reading: { label: '3 · Bacaan singkat — musim', ja: '今年[ことし]の夏[なつ]は去年[きょねん]より暑[あつ]いです。毎日[まいにち]とても暑[あつ]いです。', translation: 'Musim panas tahun ini lebih panas daripada tahun lalu. Setiap hari sangat panas. Pembandingnya (去年[きょねん]) cukup disebut sekali.' }
    },
    usage: {
      heading: 'Cara menyusunnya dalam 4 langkah.',
      steps: [
        'Tentukan A — hal yang akan dinyatakan “lebih”. Taruh di awal ＋ は.',
        'Tentukan B — patokannya. Langsung ikuti dengan より.',
        'Tutup dengan sifatnya dalam bentuk positif biasa ＋ です — tanpa penanda “lebih” tambahan.',
        'Kalau bentuknya pertanyaan “mana yang lebih”, ganti mesinnya: AとBとどちらが～ですか → jawaban ～のほうが～.'
      ],
      borderlineTitle: 'Kasus batas: arah timbangan terbalik',
      borderline: '東京[とうきょう]は北海道[ほっかいどう]より暑[あつ]いです dan 北海道[ほっかいどう]は東京[とうきょう]より寒[さむ]いです mengatakan hal yang sejalan dari dua arah. Yang berubah bukan fakta — melainkan A-nya dan sifatnya. Kesalahan arah paling sering bukan di sifatnya, tapi di siapa yang dipasangi より: yang dipasangi より selalu yang kalah / jadi patokan.'
    },
    comparison: {
      heading: 'より vs ほうが — dua sisi pola yang sama.', leftLabel: 'B より ～', rightLabel: 'A のほうが ～',
      rows: [
        { aspect: 'Menempel ke', left: 'Pembanding (yang kalah)', right: 'Pemenang perbandingannya' },
        { aspect: 'Posisi khas', left: 'Di tengah kalimat pernyataan', right: 'Di jawaban atas pertanyaan どちら' },
        { aspect: 'Contoh', left: '電車[でんしゃ]はバスより速[はや]いです。', right: '電車[でんしゃ]のほうが速[はや]いです。' }
      ],
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '北海道[ほっかいどう]は東京[とうきょう]より暑[あつ]いです。（maksud: Tokyo lebih panas）', right: '東京[とうきょう]は北海道[ほっかいどう]より暑[あつ]いです。', reason: 'Slot tertukar: yang diikuti より adalah patokannya. Periksa selalu “siapa yang kalah?” sebelum menaruh より.' },
        { wrong: 'どちらが速[はや]いですか — dijawab: 電車[でんしゃ]より速[はや]いです。', right: '電車[でんしゃ]のほうが速[はや]いです。', reason: 'Jawaban “yang ini” memakai のほうが, bukan より — より sendirian tidak menunjuk pemenangnya.' },
        { wrong: '東京[とうきょう]は北海道[ほっかいどう]よりいちばん暑[あつ]いです。', right: '東京[とうきょう]は北海道[ほっかいどう]より暑[あつ]いです。', reason: 'いちばん (“paling”) untuk perbandingan tiga hal atau lebih (superlatif) — pola lain. Untuk dua hal, より ＋ sifat biasa saja.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'A は B より ＋ sifat = “A lebih ... daripada B” — tiga slot, urutan tetap.',
        'Yang diikuti より selalu patokan yang kalah; sifatnya bentuk positif biasa.',
        'Ditanya どちらが～? Jawab dengan ～のほうが～.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Bandingkan dua alat transport yang kamu kenal: katakan kereta lebih cepat daripada bus, dalam satu kalimat.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia menempatkan “lebih” sebelum sifat dan “daripada” sebelum pembanding. Dalam pola Jepang ini, Bより berada sebelum sifat. Jangan menganggap benda yang dekat dengan sifat otomatis yang lebih besar, dingin, atau mahal; telusuri peran は dan より.',
  meaning: 'Pada 今日[きょう]は昨日[きのう]より寒[さむ]いです, yang dinilai ialah hari ini. Kemarin menjadi patokan karena diikuti より, dan 寒[さむ]い adalah ukuran yang dibandingkan. Jadi hari ini lebih dingin daripada kemarin. Tidak perlu menambahkan kata tersendiri untuk “lebih” sebelum kata sifat.\n\nPerbandingan hanya berlaku pada sifat yang disebut. Lebih dingin tidak berarti lebih baik atau lebih buruk secara keseluruhan. Bila A dan B dibalik tetapi sifatnya tetap, arah makna ikut terbalik. Untuk menggambarkan hubungan yang sama dari sisi lain, balik juga sifatnya, misalnya berat menjadi ringan.',
  visual: { kind: 'frame', caption: 'Baca より sebagai garis timbangan: apa yang di sebelah kirinya (B) adalah patokan, dan A dinyatakan melampauinya pada sifat di akhir kalimat.', items: [
    { label: 'A ＋ は', form: '東京[とうきょう]は', description: 'yang dinilai / dimenangkan' },
    { label: 'B ＋ より', form: '北海道[ほっかいどう]より', description: 'pembanding: “daripada B”' },
    { label: 'SIFAT', form: '暑[あつ]いです', description: 'tanpa “lebih”; より sudah membawanya' }
  ] },
  decisions: { steps: [
    'Tentukan dua hal yang dibandingkan dan satu sifat yang benar-benar sedang dinilai.',
    'Pilih hal yang ingin dinilai sebagai A, lalu beri は.',
    'Letakkan patokan B sebelum より, kemudian tambahkan sifat dan です.',
    'Periksa terhadap data: jika A dan B tertukar, apakah sifat juga perlu dibalik?'
  ], borderline: { situation: 'Dua ruangan sama-sama terasa hangat, tetapi termometer menunjukkan ruangan ini 24°C dan ruangan itu 28°C.', choice: 'この部屋[へや]はあの部屋[へや]より涼[すず]しいです。', reason: 'Ruangan ini lebih sejuk relatif terhadap ruangan itu. Kalimat tidak mengharuskan ruangan ini dingin secara mutlak; yang dinyatakan adalah hubungan pada ukuran suhu.' } },
  comparison: { title: 'Dua arah yang menggambarkan hubungan sama', leftLabel: 'このかばんはあのかばんより重[おも]いです。', rightLabel: 'あのかばんはこのかばんより軽[かる]いです。', rows: [
    { aspect: 'Yang dinilai', left: 'Tas ini.', right: 'Tas itu.' },
    { aspect: 'Patokan', left: 'Tas itu.', right: 'Tas ini.' },
    { aspect: 'Ukuran dan arah', left: 'Tas ini lebih berat.', right: 'Tas itu lebih ringan; hubungan beratnya sama.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu memeriksa suhu pagi sebelum memilih pakaian: hari ini 10°C dan kemarin 16°C.', ja: '今日[きょう]は昨日[きのう]より寒[さむ]いです。', translation: 'Hari ini lebih dingin daripada kemarin.', note: '今日[きょう] yang dinilai; 昨日[きのう] menjadi patokan. Kalimat sesuai dengan suhu hari ini yang lebih rendah.' },
    { kind: 'dialogue', context: 'Dua tas ditimbang di toko: tas ini 2 kg dan tas itu 1 kg. Teman memastikan hasilnya.', ja: 'A：このかばんはあのかばんより重[おも]いですか。\nB：はい、重[おも]いです。', translation: 'A: Apakah tas ini lebih berat daripada tas itu?\nB: Ya, lebih berat.', note: 'Jawaban singkat tetap memakai patokan dari pertanyaan. “Berat” di sini berarti lebih berat dibanding tas itu.' },
    { kind: 'reading', context: 'Kamu mencatat hasil pengamatan dua kamar penginapan sebelum memilih.', ja: 'この部屋[へや]はあの部屋[へや]より大[おお]きいです。窓[まど]も大[おお]きいです。でも、あの部屋[へや]はこの部屋[へや]より安[やす]いです。', translation: 'Kamar ini lebih besar daripada kamar itu. Jendelanya juga besar. Namun, kamar itu lebih murah daripada kamar ini.', note: 'Ukuran dan harga memakai perbandingan tersendiri. Kamar yang lebih besar belum tentu lebih murah.' }
  ],
  production: { prompt: 'Dua tas yang sama-sama akan dibawa ditimbang: tas ini 3 kg, tas itu 1 kg. Tulis perbandingan dari sisi tas ini, lalu dari sisi tas itu.', given: ['このかばん — tas ini: 3 kg', 'あのかばん — tas itu: 1 kg', '重[おも]い — berat; 軽[かる]い — ringan'], rubric: ['Tas ini dinyatakan lebih berat dan tas itu lebih ringan.', 'Setiap patokan pembanding berada tepat sebelum より.', 'Saat kedua tas bertukar peran, sifat juga berubah agar hubungan tetap sesuai data.'], sample: 'このかばんはあのかばんより重[おも]いです。あのかばんはこのかばんより軽[かる]いです。', translation: 'Tas ini lebih berat daripada tas itu. Tas itu lebih ringan daripada tas ini.', note: 'Nilai arah maknanya, bukan hanya keberadaan より. Kedua kalimat harus cocok dengan angka yang sama.' },
  questions: [
    { prompt: 'Termometer menunjukkan hari ini 30°C dan kemarin 24°C. Pilih perbandingan suhu yang sesuai.', stem: '', options: ['今日[きょう]は昨日[きのう]より寒[さむ]いです。', '昨日[きのう]は今日[きょう]より暑[あつ]いです。', '今日[きょう]は昨日[きのう]より暑[あつ]いです。', '今日[きょう]も昨日[きのう]も寒[さむ]いです。'], answer: 2, feedback: ['Bentuknya gramatikal, tetapi arah suhu terbalik: hari ini lebih panas, bukan lebih dingin.', 'Bentuknya gramatikal, tetapi kemarin 24°C tidak lebih panas daripada hari ini 30°C.', 'Tepat. Hari ini menjadi yang dinilai, kemarin patokan, dan 暑[あつ]い sesuai suhu yang lebih tinggi.', 'Ini pernyataan tentang kedua hari, bukan perbandingan yang diminta; juga tidak menyampaikan selisih arah suhu.'] },
    { prompt: 'Apa yang dapat disimpulkan tanpa menambah informasi lain?', stem: 'この部屋[へや]はあの部屋[へや]より明[あか]るいです。', options: ['Kamar ini lebih terang daripada kamar itu.', 'Kamar itu lebih terang daripada kamar ini.', 'Kamar ini lebih baik dalam segala hal.', 'Kamar itu pasti gelap sepanjang hari.'], answer: 0, feedback: ['Tepat. この部屋[へや] adalah yang dinilai lebih terang; あの部屋[へや] adalah patokannya.', 'Ini membalik peran topik dan patokan sehingga membalik informasi kalimat.', 'Kalimat hanya membandingkan terang, bukan mutu kamar secara keseluruhan.', 'Lebih terang adalah perbandingan relatif. Kedua kamar bisa sama-sama terang; tidak ada keterangan sepanjang hari.'] },
    { prompt: 'Tas ini 4 kg dan tas itu 2 kg. Kalimat berikut gramatikal, tetapi tidak sesuai data. Pilih perbaikan yang mempertahankan tas ini sebagai topik.', stem: 'このかばんはあのかばんより軽[かる]いです。', options: ['あのかばんはこのかばんより重[おも]いです。', 'このかばんはあのかばんより重[おも]いです。', 'このかばんはあのかばんより軽[かる]いですか。', 'このかばんはあのかばんより安[やす]いです。'], answer: 1, feedback: ['Kalimat ini gramatikal, tetapi tetap membalik hubungan berat dan juga mengganti topik.', 'Tepat. Tas ini 4 kg lebih berat daripada patokan tas itu 2 kg; topiknya tetap tas ini.', 'Menambahkan か mengubahnya menjadi pertanyaan, bukan memperbaiki pernyataan agar sesuai data.', 'Kalimat ini gramatikal, tetapi membandingkan harga yang tidak diberikan. Itu bukan perbaikan hubungan berat.'] },
    { prompt: 'Lengkapi pernyataan “Musim panas lebih panas daripada musim semi”.', stem: '夏[なつ]は春[はる]＿＿暑[あつ]いです。', options: ['まで', 'だけ', 'から', 'より'], answer: 3, feedback: ['まで menunjukkan batas; tidak menandai musim semi sebagai patokan perbandingan suhu di sini.', 'だけ membatasi unsur, bukan membentuk hubungan “lebih panas daripada musim semi”.', 'から dapat menunjukkan asal atau awal, tetapi tidak membentuk perbandingan sifat pada kalimat ini.', 'Tepat. 春[はる]より menjadikan musim semi patokan bagi suhu musim panas.'] }
  ],
  formation: { steps: [{ from: '今日[きょう]・昨日[きのう]・寒[さむ]い', to: '今日[きょう]は昨日[きのう]より寒[さむ]いです。', note: 'Tetapkan yang dinilai dengan は, patokan dengan より, lalu sifat yang diukur.' }], rows: [
    { base: 'このかばん・あのかばん・重[おも]い', formed: 'このかばんはあのかばんより重[おも]いです。', note: 'Tas ini yang lebih berat; tas itu patokan.' },
    { base: 'あのかばん・このかばん・軽[かる]い', formed: 'あのかばんはこのかばんより軽[かる]いです。', note: 'Hubungan yang sama dari sisi tas yang lebih ringan.' }
  ], note: 'Lebih tinggi tingkat sifatnya tidak berarti lebih baik. Sifatlah yang menentukan ukuran perbandingan.' },
  mistakes: [{ wrong: 'このかばんはあのかばんより軽[かる]いです。', right: 'このかばんはあのかばんより重[おも]いです。', reason: 'Jika tas ini 4 kg dan tas itu 2 kg, kalimat pertama gramatikal tetapi bertentangan dengan data. Ganti sifat menjadi 重[おも]い agar arah perbandingannya tepat.' }]
};
