export default {
  id: 'G060',
  title: 'Menandai patokan perbandingan dengan ～より',
  heading: 'より menandai patokan: “daripada...”',
  definition: 'Bahasa Indonesia memakai “daripada” sebelum pembandingnya: “Tokyo lebih panas daripada Hokkaido.” Bahasa Jepang memakai より setelah pembandingnya: Bより — pembanding datang dulu, sifatnya menutup kalimat tanpa kata “lebih”. Pola kalimat lengkapnya dibahas di G115; bab ini fokus pada peran より sebagai penanda patokan.',
  meaningPage: { layout: 'particles', examples: [
    { label: 'より (patokan)', description: 'Pembanding yang menjadi patokan.', ja: '東京[とうきょう]は北海道[ほっかいどう]より暑[あつ]いです。', translation: 'Tokyo lebih panas daripada Hokkaido.' },
    { label: 'は (topik)', description: 'Hal yang dinilai.', ja: '東京[とうきょう]は暑[あつ]いです。', translation: 'Tokyo panas. (Tanpa pembanding.)' }
  ], note: 'より tidak pernah berdiri sendiri — ia selalu menempel pada patokan (B), dan sifatnya selalu bentuk positif biasa.' },
  particlePages: {
    formation: { heading: 'Patokan dulu, lalu より.', pattern: 'B ＋ より ＋ sifat ＋ です', rows: [
      { use: 'Sifat-i', ja: 'この本[ほん]はあの本[ほん]よりおもしろいです。', translation: 'Buku ini lebih menarik daripada buku itu.' },
      { use: 'Sifat-na', ja: '電車[でんしゃ]はバスより便利[べんり]です。', translation: 'Kereta lebih praktis daripada bus.' },
      { use: 'Harga', ja: 'このかばんはあのかばんより安[やす]いです。', translation: 'Tas ini lebih murah daripada tas itu.' }
    ], explanation: 'Yang tidak boleh dilakukan: jangan menambahkan kata “lebih” terpisah. より lebih 暑[あつ]い tidak ada — makna “lebih” sudah terkandung dalam konstruksi より ＋ sifat positif biasa. Jangan juga menaruh より setelah A (yang dinilai): 東京[とうきょう]より暑[あつ]いです berarti “lebih panas daripada Tokyo” — arahnya terbalik.', note: 'Pola kalimat lengkap AはBより～ dibahas di G115 (Sentence patterns). Bab ini hanya mengunci peran より sebagai penanda patokan.' },
    examples: { heading: 'Tiga situasi patokan.',
      sentence: { label: '1 · Kalimat tunggal — suhu', ja: '今日[きょう]は昨日[きのう]より寒[さむ]いです。', translation: 'Hari ini lebih dingin daripada kemarin.' },
      dialogue: { label: '2 · Dialog — bertanya perbandingan', turns: [
        { ja: 'A：このかばんとあのかばんと、どちらが重[おも]いですか。', translation: 'Antara tas ini dan tas itu, mana yang lebih berat?' },
        { ja: 'B：このかばんのほうが重[おも]いです。', translation: 'Tas ini yang lebih berat.' }
      ], note: 'Pertanyaan “mana yang lebih” memakai どちらが, dan jawabannya memakai のほうが (G059) — bukan mengulang より. Itulah sebabnya Perbandingan bab ini memasangkan より dengan ほうが.' },
      reading: { label: '3 · Bacaan singkat — dua kamar', ja: 'この部屋[へや]はあの部屋[へや]より大[おお]きいです。でも、あの部屋[へや]はこの部屋[へや]より安[やす]いです。', translation: 'Kamar ini lebih besar daripada kamar itu. Namun, kamar itu lebih murah daripada kamar ini. Dua patokan, dua sifat — arahnya berlawanan.' }
    },
    usage: { heading: 'Cara memilih dalam 4 langkah.', steps: [
      'Tentukan dua hal yang dibandingkan dan satu sifat yang dinilai.',
      'Pilih hal yang ingin dinilai sebagai A, lalu beri は.',
      'Letakkan patokan B sebelum より.',
      'Tutup dengan sifat bentuk positif biasa ＋ です — tanpa penanda “lebih” tambahan.'
    ], borderlineTitle: 'Kasus batas yang wajib dikenali', cases: [
      { ja: '東京[とうきょう]は北海道[ほっかいどう]より暑[あつ]いです。', description: 'Tokyo dinilai, Hokkaido patokan — Tokyo lebih panas.' },
      { ja: '北海道[ほっかいどう]は東京[とうきょう]より寒[さむ]いです。', description: 'Hubungan yang sama dari arah berlawanan: Hokkaido lebih dingin. A dan sifatnya ikut bertukar.' }
    ], note: 'Kesalahan arah paling sering bukan di sifatnya, tapi di siapa yang dipasangi より: yang dipasangi より selalu yang kalah / jadi patokan.' },
    comparison: { heading: 'より vs ほうが — patokan vs pemenang.', leftLabel: 'B より ～', rightLabel: 'A のほうが ～', rows: [
      { aspect: 'Menempel ke', left: 'Pembanding (yang kalah)', right: 'Pemenang perbandingannya' },
      { aspect: 'Posisi khas', left: 'Di tengah kalimat pernyataan', right: 'Di jawaban atas pertanyaan どちら' },
      { aspect: 'Contoh', left: '電車[でんしゃ]はバスより速[はや]いです。', right: '電車[でんしゃ]のほうが速[はや]いです。' },
      { aspect: 'Bab', left: 'Bab ini (G060)', right: 'G059 (U09)' }
    ], mistakesHeading: 'Kesalahan yang paling sering muncul', mistakes: [
      { wrong: '北海道[ほっかいどう]は東京[とうきょう]より暑[あつ]いです。（maksud: Tokyo lebih panas）', right: '東京[とうきょう]は北海道[ほっかいどう]より暑[あつ]いです。', reason: 'Slot tertukar: yang diikuti より adalah patokannya. Periksa selalu “siapa yang kalah?” sebelum menaruh より.' },
      { wrong: 'どちらが速[はや]いですか — dijawab: 電車[でんしゃ]より速[はや]いです。', right: '電車[でんしゃ]のほうが速[はや]いです。', reason: 'Jawaban “yang ini” memakai のほうが, bukan より — より sendirian tidak menunjuk pemenangnya.' },
      { wrong: '東京[とうきょう]は北海道[ほっかいどう]よりいちばん暑[あつ]いです。', right: '東京[とうきょう]は北海道[ほっかいどう]より暑[あつ]いです。', reason: 'いちばん (“paling”) untuk perbandingan tiga hal atau lebih (G117) — pola lain. Untuk dua hal, より ＋ sifat biasa saja.' }
    ] },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: { heading: 'Yang perlu diingat.', points: [
      'より menandai patokan: yang diikuti より selalu yang kalah.',
      'Sifatnya bentuk positif biasa — tanpa kata “lebih” tambahan.',
      'Ditanya どちらが～? Jawab dengan ～のほうが～ (G059).'
    ], production: { heading: 'Produksi terikat (L4)', prompt: 'Bandingkan dua tas: katakan tas ini lebih berat daripada tas itu.' } }
  },
  indonesianContrast: 'Bahasa Indonesia menempatkan “lebih” sebelum sifat dan “daripada” sebelum pembanding. Dalam pola Jepang ini, Bより berada sebelum sifat. Jangan menganggap benda yang dekat dengan sifat otomatis yang lebih besar, dingin, atau mahal; telusuri peran は dan より.',
  meaning: 'Pada 今日[きょう]は昨日[きのう]より寒[さむ]いです, yang dinilai ialah hari ini. Kemarin menjadi patokan karena diikuti より, dan 寒[さむ]い adalah ukuran yang dibandingkan. Jadi hari ini lebih dingin daripada kemarin. Tidak perlu menambahkan kata tersendiri untuk “lebih” sebelum kata sifat.\n\nPerbandingan hanya berlaku pada sifat yang disebut. Lebih dingin tidak berarti lebih baik atau lebih buruk secara keseluruhan. Bila A dan B dibalik tetapi sifatnya tetap, arah makna ikut terbalik. Untuk menggambarkan hubungan yang sama dari sisi lain, balik juga sifatnya, misalnya berat menjadi ringan.\n\nより adalah partikelnya; pola kalimat lengkapnya (AはBより～) dibahas di G115. Di bab ini, yang harus dikuasai adalah satu hal: siapa yang dipasangi より. Jawabannya selalu patokan — pihak yang kalah pada sifat itu.',
  visual: { kind: 'focus', caption: 'Baca より sebagai garis patokan: apa yang di sebelah kirinya adalah pembanding, dan A dinyatakan melampauinya.', items: [
    { label: 'YANG DINILAI', form: 'A ＋ は', description: 'hal yang dinyatakan “lebih”' },
    { label: 'PATOKAN', form: 'B ＋ より', description: 'pembanding: “daripada B”' }
  ] },
  decisions: { steps: [
    'Tentukan dua hal yang dibandingkan dan satu sifat yang dinilai.',
    'Pilih hal yang ingin dinilai sebagai A, lalu beri は.',
    'Letakkan patokan B sebelum より.',
    'Periksa: apakah B memang pihak yang kalah pada sifat itu?'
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
  production: { prompt: 'Bandingkan dua tas: katakan tas ini lebih berat daripada tas itu.', given: ['このかばん — tas ini: 2 kg', 'あのかばん — tas itu: 1 kg', '重[おも]い — berat'], rubric: ['Tas ini menjadi topik dengan は.', 'Tas itu menjadi patokan dengan より.', 'Sifat 重[おも]い dipakai bentuk positif biasa.'], sample: 'このかばんはあのかばんより重[おも]いです。', translation: 'Tas ini lebih berat daripada tas itu.', note: 'Jangan menaruh より setelah tas ini — yang dipasangi より selalu patokannya.' },
  questions: [
    { prompt: 'Termometer menunjukkan hari ini 30°C dan kemarin 24°C. Pilih perbandingan suhu yang sesuai.', stem: '', options: ['今日[きょう]は昨日[きのう]より寒[さむ]いです。', '昨日[きのう]は今日[きょう]より暑[あつ]いです。', '今日[きょう]は昨日[きのう]より暑[あつ]いです。', '今日[きょう]も昨日[きのう]も寒[さむ]いです。'], answer: 2, feedback: ['Bentuknya gramatikal, tetapi arah suhu terbalik: hari ini lebih panas, bukan lebih dingin.', 'Bentuknya gramatikal, tetapi kemarin 24°C tidak lebih panas daripada hari ini 30°C.', 'Tepat. Hari ini menjadi yang dinilai, kemarin patokan, dan 暑[あつ]い sesuai suhu yang lebih tinggi.', 'Ini pernyataan tentang kedua hari, bukan perbandingan yang diminta; juga tidak menyampaikan selisih arah suhu.'] },
    { prompt: 'Apa yang dapat disimpulkan tanpa menambah informasi lain?', stem: 'この部屋[へや]はあの部屋[へや]より明[あか]るいです。', options: ['Kamar ini lebih terang daripada kamar itu.', 'Kamar itu lebih terang daripada kamar ini.', 'Kamar ini lebih baik dalam segala hal.', 'Kamar itu pasti gelap sepanjang hari.'], answer: 0, feedback: ['Tepat. この部屋[へや] adalah yang dinilai lebih terang; あの部屋[へや] adalah patokannya.', 'Ini membalik peran topik dan patokan sehingga membalik informasi kalimat.', 'Kalimat hanya membandingkan terang, bukan mutu kamar secara keseluruhan.', 'Lebih terang adalah perbandingan relatif. Kedua kamar bisa sama-sama terang; tidak ada keterangan sepanjang hari.'] },
    { prompt: 'Tas ini 4 kg dan tas itu 2 kg. Kalimat berikut gramatikal, tetapi tidak sesuai data. Pilih perbaikan yang mempertahankan tas ini sebagai topik.', stem: 'このかばんはあのかばんより軽[かる]いです。', options: ['あのかばんはこのかばんより重[おも]いです。', 'このかばんはあのかばんより重[おも]いです。', 'このかばんはあのかばんより軽[かる]いですか。', 'このかばんはあのかばんより安[やす]いです。'], answer: 1, feedback: ['Kalimat ini gramatikal, tetapi tetap membalik hubungan berat dan juga mengganti topik.', 'Tepat. Tas ini 4 kg lebih berat daripada patokan tas itu 2 kg; topiknya tetap tas ini.', 'Menambahkan か mengubahnya menjadi pertanyaan, bukan memperbaiki pernyataan agar sesuai data.', 'Kalimat ini gramatikal, tetapi membandingkan harga yang tidak diberikan. Itu bukan perbaikan hubungan berat.'] },
    { prompt: 'Lengkapi pernyataan “Musim panas lebih panas daripada musim semi”.', stem: '夏[なつ]は春[はる]＿＿暑[あつ]いです。', options: ['まで', 'だけ', 'から', 'より'], answer: 3, feedback: ['まで menunjukkan batas; tidak menandai musim semi sebagai patokan perbandingan suhu di sini.', 'だけ membatasi unsur, bukan membentuk hubungan “lebih panas daripada musim semi”.', 'から dapat menunjukkan asal atau awal, tetapi tidak membentuk perbandingan sifat pada kalimat ini.', 'Tepat. 春[はる]より menjadikan musim semi patokan bagi suhu musim panas.'] }
  ],
  summary: ['より menandai patokan: yang diikuti より selalu yang kalah.', 'Sifatnya bentuk positif biasa — tanpa kata “lebih” tambahan.', 'Ditanya どちらが～? Jawab dengan ～のほうが～ (G059).']
};
