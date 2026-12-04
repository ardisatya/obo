export default {
 G042:{
  id:'G042',
  strandLabel:'Syarat, Alasan & Tujuan · Akibat Otomatis (と)',
  meaning:{
   heading:'Menghubungkan pemicu dengan hasil otomatis yang pasti terjadi.',
   lead:'Bayangkan tombol lift atau lampu otomatis: begitu ditekan, pintu **pasti** terbuka! Itulah rasa ==〜と==—menghubungkan pemicu di klausa 1 dengan **akibat yang objektif, alami, dan berulang**. Karena hasilnya bersifat otomatis, klausa 2 **tidak boleh** berisi permintaan, ajakan, atau keputusan bebas pembicara.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Pemicu (bentuk biasa non-lampau)',
    leftJa:'このボタンを押[お]==す==',
    leftSub:'Menekan tombol ini',
    bridgeJa:'==と==',
    bridgeLabel:'“begitu / kalau”',
    rightLabel:'Klausa 2 · Hasil pasti / otomatis',
    rightJa:'ドアが開[あ]きます。',
    rightSub:'Pintunya terbuka.',
   },
   breakdownTitle:'Bedah peran kalimat · pemicu + と + akibat otomatis',
   tokens:[
    {ja:'このボタンを押[お]す',role:'Pemicu (V kamus)',literal:'menekan tombol ini'},
    {ja:'==と==',role:'Jembatan otomatis',literal:'maka pasti…',focus:true},
    {ja:'ドアが開[あ]きます',role:'Akibat objektif',literal:'pintunya terbuka'},
   ],
   contextSignals:['〜と、〜ます (mesin / alam)','まっすぐ行[い]くと (petunjuk jalan)','〜といつも〜 (kebiasaan rutin)','〜と、〜た (temuan seketika)'],
  },
  formation:{
   heading:'Tempelkan と pada bentuk biasa non-lampau.',
   lead:'Aturannya tegas: sebelum ==と== **tidak pernah boleh memakai bentuk lampau** (`押[お]したと` ×)! Selalu pakai bentuk biasa non-lampau: **V辞書形[じしょけい] / V-ない**, **kata sifat い**, atau **kata sifat な / N + **==だ== (`静[しず]かだと`, `冬[ふゆ]だと`).',
   chainTitle:'Bentuk biasa non-lampau + と + Hasil otomatis',
   chainKind:'formula',
   steps:[
    {form:'V kamus / V-ない',label:'押[お]す · 食[た]べない'},
    {form:'Sifat い / な・N＋だ',label:'寒[さむ]い · 静[しず]かだ · 春[はる]だ'},
    {form:'==＋ と==',label:'押[お]すと · 寒[さむ]いと · 春[はる]だと',focus:true},
   ],
   tables:[
    {
     heading:'Empat situasi klasik pemakaian 〜と',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Cara kerja mesin','このボタンを押[お]す==と==、ドアが開[あ]きます。','Kalau menekan tombol ini, pintu terbuka.'],
       jaCols:[1],
       badge:{text:'Otomatis',tone:'mint'},
      },
      {
       cells:['Gejala alam / musim','春[はる]になる==と==、桜[さくら]が咲[さ]きます。','Begitu musim semi tiba, sakura bermekaran.'],
       jaCols:[1],
      },
      {
       cells:['Petunjuk jalan','この道[みち]をまっすぐ行[い]く==と==、右[みぎ]に駅[えき]があります。','Kalau jalan lurus di jalan ini, stasiun ada di kanan.'],
       jaCols:[1],
       badge:{text:'Arah jalan',tone:'sky'},
      },
      {
       cells:['Temuan tak terduga (lampau)','窓[まど]を開[あ]ける==と==、外[そと]は雪[ゆき]でした。','Begitu membuka jendela, ternyata di luar bersalju.'],
       jaCols:[1],
       badge:{text:'〜と、〜た',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan emas 〜と:** Jangan pernah menutup klausa 2 dengan **〜てください** (permintaan), **〜ましょう** (ajakan), **〜たい** (keinginan), atau **〜つもり** (niat)! Jika ingin mengajak atau meminta tolong, ganti segera ke **〜たら**.',
   qa:[
    {speaker:'A',ja:'すみません、郵便局[ゆうびんきょく]はどこですか。',translation:'Permisi, kantor pos di mana ya?'},
    {speaker:'B',ja:'あの角[かど]を左[ひだり]へ曲[ま]がる==と==、すぐ左[ひだり]に見[み]えますよ。',translation:'Kalau belok kiri di sudut itu, langsung terlihat di sebelah kiri kok.'},
   ],
  },
  examples:{
   heading:'Wajib kuasai untuk manual alat, penjelasan rute jalan, fenomena alam, dan cerita pengalaman.',
   lead:'Perhatikan bahwa meski klausa 2 berbentuk lampau (`開[あ]きました` / `雪[ゆき]でした`), klausa 1 sebelum **と** tetap **non-lampau** (`開[あ]けると`).',
   sentence:{
    label:'Kalimat · Cara kerja alat otomatis',
    ja:'このボタンを押[お]す==と==、ドアが開[あ]きます。',
    translation:'Kalau tombol ini ditekan, pintunya terbuka.',
    note:'押[お]す (kamus) + と + 開[あ]きます (hasil mekanis pasti).',
   },
   dialogue:{
    label:'Percakapan · Menjelaskan kebiasaan pribadi',
    turns:[
     {speaker:'A',ja:'いつも元気[げんき]ですね。何[なに]か気[き]をつけていることはありますか。',translation:'Kamu selalu bugar ya. Ada hal yang kamu jaga?'},
     {speaker:'B',ja:'私[わたし]はコーヒーを夜[よる]飲[の]む==と==、眠[ねむ]れなくなるんです。だから夕方[ゆうがた]から飲[の]みません。',translation:'Kalau saya minum kopi malam-malam, saya jadi tidak bisa tidur. Jadi sejak sore saya tidak minum.'},
    ],
    note:'Kebiasaan tubuh yang selalu berulang sangat alami memakai 〜と.',
   },
   reading:{
    label:'Bacaan singkat · Petunjuk menuju perpustakaan kota',
    ja:'駅[えき]の北口[きたぐち]を出[で]て、大[おお]きい道[みち]を五分[ごふん]くらいまっすぐ歩[ある]く==と==、銀行[ぎんこう]が見[み]えます。その銀行[ぎんこう]の角[かど]を右[みぎ]へ曲[ま]がる==と==、すぐ前[まえ]に図書館[としょかん]があります。迷[まよ]いにくいので安心[あんしん]です。',
    translation:'Keluar dari pintu utara stasiun, kalau berjalan lurus sekitar lima menit di jalan besar, akan terlihat bank. Kalau belok kanan di sudut bank itu, tepat di depan ada perpustakaan. Susah tersesat jadi tenang.',
    note:'歩[ある]くと dan 曲[ま]がると adalah format standar petunjuk arah bahasa Jepang.',
   },
   comparison:{
    heading:'Perbandingan · 〜と vs 〜たら',
    columns:[
     {label:'〜と',tone:'mint'},
     {label:'〜たら',tone:'sky'},
    ],
    rows:[
     {aspect:'Bentuk klausa 1',cells:['**Non-lampau** (`押[お]すと`, `雨[あめ]だと`)','**Lampau + ら** (`押[お]したら`, `雨[あめ]だったら`)']},
     {aspect:'Permintaan / Ajakan di klausa 2?',cells:['**Dilarang!** (hanya hasil objektif)','**Bebas boleh!** (`〜てください`, `〜ましょう`)']},
     {aspect:'Contoh',ja:true,cells:['右[みぎ]へ曲[ま]がる==と==、駅[えき]があります。','駅[えき]に着[つ]い==たら==、電話[でんわ]してください。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Tidak boleh bentuk lampau sebelum と',
     wrong:'このボタンを押[お]したと、おつりが出[で]ます。',
     right:'このボタンを押[お]す==と==、おつりが出[で]ます。',
     reason:'Sebelum と selalu bentuk **non-lampau** (`押[お]すと`), tidak pernah `押[お]したと`.',
    },
    {
     kind:'boundary',
     badge:'Jangan tutup 〜と dengan ajakan atau permintaan',
     wrong:'駅[えき]に着[つ]くと、電話[でんわ]してください。',
     right:'駅[えき]に着[つ]い==たら==、電話[でんわ]してください。',
     reason:'Klausa 2 berisi permintaan (`電話[でんわ]してください`), sehingga **〜と** tidak boleh dipakai—ganti ke **〜たら**.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu petunjuk jalan, cara kerja benda, atau kebiasaan rutinmu memakai 〜と.',
   prompt:'Tulis 1–2 kalimat memakai V kamus + と dengan hasil objektif di klausa belakang (hindari 〜てください / 〜ましょう).',
   starter:'（pemicu non-lampau）==と==、（hasil pasti / kebiasaan）。',
   aids:[
    {ja:'まっすぐ行[い]くと',meaning:'kalau jalan lurus'},
    {ja:'ボタンを押[お]すと',meaning:'kalau tekan tombol'},
    {ja:'春[はる]になると',meaning:'begitu musim semi tiba'},
    {ja:'眠[ねむ]くなります',meaning:'jadi mengantuk'},
    {ja:'見[み]えます',meaning:'terlihat'},
   ],
   placeholder:'Tulis kalimat sebab-akibat otomatis 〜と di sini…',
   rubric:[
    'Memakai bentuk biasa non-lampau sebelum と.',
    'Klausa 2 berupa hasil objektif / kebiasaan, bukan permintaan atau ajakan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba',value:'V kamus / V-ない + ==と==',isJa:true},
    {key:'Sifat い',value:'〜い + ==と== (寒[さむ]いと)',isJa:true},
    {key:'Sifat な / N',value:'〜==だと== (静[しず]かだと)',isJa:true},
    {key:'Larangan',value:'Klausa 2 ≠ perintah / ajakan / niat'},
   ],
   exceptionTitle:'Cek klausa belakang!',
   exceptionBody:'Jika di belakang ada **てください・ましょう・たい・つもり**, langsung ganti **と** menjadi **たら**!',
   reminder:{ja:'このボタンを押[お]す==と==、ドアが開[あ]きます。',translation:'Kalau menekan tombol ini, pintunya terbuka.'},
   relatedTitle:'Keluarga pola syarat',
   related:[
    {ja:'〜たら',meaning:'kalau / begitu (serbaguna)'},
    {ja:'〜ば',meaning:'syarat logis'},
    {ja:'〜なら',meaning:'tanggapi topik'},
    {ja:'〜ないと',meaning:'kalau tidak…, akibat buruk'},
   ],
  },
  practiceLead:'Gunakan bentuk non-lampau sebelum と, dan pastikan klausa kedua menyatakan akibat objektif/otomatis—bukan permintaan atau ajakan.',
 },

 G043:{
  id:'G043',
  strandLabel:'Syarat, Alasan & Tujuan · Pengandaian (たら)',
  meaning:{
   heading:'Menyatakan syarat atau urutan setelah sesuatu terjadi secara paling serbaguna.',
   lead:'Meskipun dibentuk dari bentuk lampau (**た**), ==〜たら== **bukan berarti masa lalu!** Tambahan ==ら== mengubahnya menjadi jembatan: **begitu syarat A terwujud atau selesai, barulah B dilakukan**. Karena fleksibel, ini pola “kalau” paling aman untuk percakapan sehari-hari.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Syarat / A terjadi dulu',
    leftJa:'駅[えき]に着[つ]い==た==',
    leftSub:'Sudah sampai di stasiun',
    bridgeJa:'==ら==',
    bridgeLabel:'“kalau / begitu”',
    rightLabel:'Klausa 2 · Keputusan / tindakan B',
    rightJa:'電話[でんわ]してください。',
    rightSub:'Tolong telepon saya.',
   },
   breakdownTitle:'Bedah peran kalimat · 2 klausa utama',
   tokens:[
    {ja:'雨[あめ]が降[ふ]っ',role:'Syarat (lampau biasa)',literal:'hujan turun'},
    {ja:'==たら==',role:'Jembatan syarat',literal:'kalau …',focus:true},
    {ja:'イベントを体育館[たいいくかん]で行[おこな]います',role:'Rencana cadangan (klausa B)',literal:'acara diadakan di gedung olahraga'},
   ],
   contextSignals:['もし〜たら','〜たら、どうですか','〜たら、〜た (kejutan)'],
  },
  formation:{
   heading:'Tambahkan ら tepat di belakang bentuk lampau biasa.',
   lead:'Cukup ubah predikat di klausa depan menjadi bentuk lampau polos (**た / かった / だった**), lalu tempel ==ら==. Untuk syarat negatif (“kalau tidak…”), pakai **なかったら / くなかったら / じゃなかったら**.',
   chainTitle:'Alur pembentukan · semua kelas kata',
   chainKind:'transform',
   steps:[
    {form:'Bentuk dasar',label:'降[ふ]る · 寒[さむ]い · 雨[あめ]'},
    {form:'Lampau biasa',label:'降[ふ]った · 寒[さむ]かった · 雨[あめ]だった'},
    {form:'==＋ ら==',label:'降[ふ]ったら · 寒[さむ]かったら · 雨[あめ]だったら',focus:true},
   ],
   tables:[
    {
     heading:'Matriks sambungan 〜たら (V / い / な / N)',
     headers:['Kelas kata','Positif (kalau …)','Negatif (kalau tidak …)','Catatan'],
     rows:[
      {
       cells:['Verba (V)','降[ふ]る → 降[ふ]っ==たら==','降[ふ]ら==なかったら==','Ikuti aturan た形[けい] (行[い]く→行[い]ったら)'],
       jaCols:[1,2],
      },
      {
       cells:['Kata sifat い','寒[さむ]い → 寒[さむ]かっ==たら==','寒[さむ]く==なかったら==','Pengecualian: いい → よかったら'],
       jaCols:[1,2],
       badge:{text:'いい→よかったら',tone:'sand'},
      },
      {
       cells:['Kata sifat な','静[しず]か → 静[しず]かだっ==たら==','静[しず]かじゃ==なかったら==','Pakai だった, bukan なら'],
       jaCols:[1,2],
      },
      {
       cells:['Nomina (N)','雨[あめ] → 雨[あめ]だっ==たら==','雨[あめ]じゃ==なかったら==','“Kalau (cuacanya) hujan”'],
       jaCols:[1,2],
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Berbeda dengan **〜と**, klausa belakang **〜たら** bebas diisi ajakan (〜ましょう), permintaan (〜てください), maupun saran (〜たほうがいい). Syarat utamanya: **A harus terjadi dulu sebelum B**.',
   qa:[
    {speaker:'A',ja:'明日[あした]、雨[あめ]が==降[ふ]ったら==どうしますか。',translation:'Kalau besok hujan, bagaimana?'},
    {speaker:'B',ja:'雨[あめ]が==降[ふ]ったら==、体育館[たいいくかん]で準備[じゅんび]を続[つづ]けましょう。',translation:'Kalau hujan, mari lanjutkan persiapan di gedung olahraga.'},
   ],
  },
  examples:{
   heading:'Satu pola untuk tiga situasi nyata: rencana cadangan, urutan waktu, dan kejutan.',
   lead:'Perhatikan konteks waktunya: di kalimat (1) dan (2) peristiwa belum terjadi, sedangkan di bacaan (3) muncul pola **〜たら、〜た** untuk temuan tak terduga.',
   sentence:{
    label:'Kalimat · Rencana cadangan (hipotesis)',
    ja:'雨[あめ]が==降[ふ]ったら==、イベントを体育館[たいいくかん]で行[おこな]います。',
    translation:'Kalau hujan turun, acara akan diadakan di gedung olahraga.',
    note:'Belum pasti hujan; 降[ふ]ったら menyiapkan keputusan jika syarat itu benar-benar terjadi.',
   },
   dialogue:{
    label:'Percakapan · Rekan kerja di kantor',
    turns:[
     {speaker:'A',ja:'この資料[しりょう]、いつ確認[かくにん]しましょうか。',translation:'Dokumen ini kapan kita cek?'},
     {speaker:'B',ja:'会議[かいぎ]が==終[お]わったら==、すぐに見[み]ますね。',translation:'Begitu rapat selesai, langsung saya lihat ya.'},
    ],
    note:'Karena rapat pasti selesai, makna たら di sini bergeser menjadi **“setelah / begitu selesai”**.',
   },
   reading:{
    label:'Bacaan singkat · Pengalaman pulang kerja',
    ja:'昨日[きのう]、仕事[しごと]が==終[お]わったら==友達[ともだち]とラーメンを食[た]べに行[い]くつもりでした。でも、駅[えき]の改札[かいさつ]を==出[で]たら==、すごい雨[あめ]が降[ふ]っていました。傘[かさ]がなかったので、その日[ひ]はまっすぐ家[いえ]に帰[かえ]りました。',
    translation:'Kemarin, rencananya begitu selesai kerja saya mau makan ramen bareng teman. Tapi begitu keluar dari gerbang stasiun, hujan turun deras sekali. Karena tidak bawa payung, hari itu saya langsung pulang.',
    note:'終[お]わったら = urutan rencana; 改札[かいさつ]を出[で]たら、降[ふ]っていた = **kejutan tak terduga** di masa lalu.',
   },
   comparison:{
    heading:'Peta Pilih Cepat · 4 Pola “Kalau” JLPT N4',
    columns:[
     {label:'〜たら',tone:'mint'},
     {label:'〜と',tone:'sky'},
     {label:'〜ば',tone:'neutral'},
     {label:'〜なら',tone:'sand'},
    ],
    rows:[
     {aspect:'Nuansa inti',cells:['Serbaguna; **A dulu → lalu B**','**Otomatis / pasti** (alam, mesin)','**Syarat umum** (“asalkan A”)','**Tanggapi topik** (“kalau soal A…”)']},
     {aspect:'Boleh ajakan / perintah?',cells:['**Ya, bebas**','**Tidak boleh**','Terbatas (hindari di verba aksi)','**Ya, bebas**']},
     {aspect:'Urutan A & B',cells:['A **sebelum** B','A memicu B langsung','Hubungan syarat logis','B boleh **sebelum** A']},
     {aspect:'Contoh',ja:true,cells:['駅[えき]に着[つ]い==たら==、電話[でんわ]して。','ボタンを押[お]す==と==、開[あ]きます。','安[やす]けれ==ば==、買[か]います。','日本[にほん]へ行[い]く==なら==、春[はる]がいいよ。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan tempel ら ke bentuk kamus',
     wrong:'明日[あした]、雨[あめ]が降[ふ]るたら中止[ちゅうし]です。',
     right:'明日[あした]、雨[あめ]が==降[ふ]ったら==中止[ちゅうし]です。',
     reason:'Ubah dulu ke bentuk lampau biasa (**降[ふ]った** / **雨[あめ]だった**), baru tambahkan **ら**.',
    },
    {
     kind:'boundary',
     badge:'Urutan waktu terbalik (pakai なら)',
     wrong:'日本[にほん]へ行[い]ったら、出発[しゅっぱつ]の前[まえ]にカメラを買[か]ったほうがいい。',
     right:'日本[にほん]へ==行[い]くなら==、出発[しゅっぱつ]の前[まえ]にカメラを買[か]ったほうがいい。',
     reason:'Beli kamera dilakukan **sebelum** berangkat, bukan sesudah sampai di Jepang. Untuk saran sebelum A terjadi, pakai **〜なら**.',
    },
   ],
  },
  writing:{
   heading:'Buat rencana cadangan atau urutan kegiatanmu minggu ini.',
   prompt:'Bayangkan temanmu bertanya rencana akhir pekanmu. Tulis 1–2 kalimat memakai 〜たら (misalnya rencana jika hujan, atau hal yang akan kamu lakukan setelah kelas selesai).',
   starter:'もし（syarat）==たら==、（rencana / ajakan）。',
   aids:[
    {ja:'もし',meaning:'seandainya'},
    {ja:'晴[は]れる',meaning:'cerah'},
    {ja:'終[お]わる',meaning:'selesai'},
    {ja:'暇[ひま]',meaning:'senggang'},
    {ja:'〜ましょう',meaning:'ayo…'},
   ],
   placeholder:'Tulis kalimat pengandaianmu di sini…',
   rubric:[
    'Predikat depan sudah diubah ke lampau biasa (た / かった / だった) + ら.',
    'Tindakan di klausa kedua benar-benar terjadi setelah syarat di klausa pertama terwujud.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba',value:'V-た + ==ら== (行[い]ったら)',isJa:true},
    {key:'Sifat い',value:'〜かった + ==ら== (よかったら)',isJa:true},
    {key:'Sifat な / N',value:'〜だった + ==ら== (暇[ひま]だったら)',isJa:true},
    {key:'Register',value:'Lisan & Tulisan (paling aman)'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Klausa depan (**A**) harus terjadi dulu sebelum **B**. Jika B dilakukan sebelum A, ganti ke **〜なら**.',
   reminder:{ja:'家[いえ]に着[つ]い==たら==、連絡[れんらく]してください。',translation:'Begitu sampai di rumah, tolong kabari ya.'},
   relatedTitle:'Keluarga pola syarat',
   related:[
    {ja:'〜と',meaning:'otomatis / pasti'},
    {ja:'〜ば',meaning:'syarat umum'},
    {ja:'〜なら',meaning:'tanggapi topik'},
    {ja:'〜ても',meaning:'meskipun'},
   ],
  },
  practiceLead:'Ubah dulu predikat depan ke bentuk lampau biasa + ら, lalu pastikan tindakan di klausa belakang terjadi setelah syarat di klausa depan terpenuhi.',
 },

 G044:{
  id:'G044',
  strandLabel:'Syarat, Alasan & Tujuan · Tanggapan Premis (なら)',
  meaning:{
   heading:'Menanggapi topik atau rencana lawan bicara dengan saran atau keputusan.',
   lead:'Temanmu baru bilang “Besok aku mau ke Kyoto naik kereta”, lalu kamu menimpali: **“Kalau soal pergi naik kereta, sebaiknya berangkat lebih awal ya!”** Inilah kekuatan ==〜なら==! Keunggulan uniknya dibanding 〜たら: **saran di klausa 2 boleh dilakukan SEBELUM peristiwa di klausa 1 terjadi**.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Premis / Rencana dari lawan bicara',
    leftJa:'電車[でんしゃ]で行[い]く',
    leftSub:'(Kalau memang mau) pergi naik kereta',
    bridgeJa:'==なら==',
    bridgeLabel:'“kalau soal …”',
    rightLabel:'Klausa 2 · Saran / Rekomendasi / Keputusan',
    rightJa:'早[はや]く出[で]たほうがいいですよ。',
    rightSub:'Sebaiknya berangkat lebih awal ya.',
   },
   breakdownTitle:'Bedah peran kalimat · premis (なら) + tanggapan pembicara',
   tokens:[
    {ja:'電車[でんしゃ]で行[い]く',role:'Premis / rencana',literal:'pergi naik kereta'},
    {ja:'==なら==',role:'Menangkap topik',literal:'kalau memang…',focus:true},
    {ja:'早[はや]く出[で]たほうがいいですよ',role:'Saran persiapan (sebelum A!)',literal:'sebaiknya berangkat cepat'},
   ],
   contextSignals:['〜なら、〜たほうがいいですよ','〜なら、〜がおすすめです','それなら (kalau begitu)','N + なら (kalau soal N)'],
  },
  formation:{
   heading:'Tempelkan なら pada bentuk biasa, dan buang だ pada sifat な atau nomina.',
   lead:'Hafalkan jebakan kecilnya: **verba & kata sifat い** pakai bentuk biasa (`行[い]くなら`, `安[やす]いなら`, `行[い]ったなら`), sedangkan **kata sifat な & nomina** langsung menempel **tanpa だ** (`静[しず]か==なら==`, `学生[がくせい]==なら==`, `京都[きょうと]==なら==`)!',
   chainTitle:'V・い (biasa) / な・N (tanpa だ) + なら',
   chainKind:'formula',
   steps:[
    {form:'V / Sifat い (biasa)',label:'行[い]く · 買[か]わない · 安[やす]い'},
    {form:'Sifat な / N (tanpa だ!)',label:'静[しず]か · 学生[がくせい] · ラーメン'},
    {form:'==＋ なら==',label:'行[い]くなら · 静[しず]かなら · ラーメンなら',focus:true},
   ],
   tables:[
    {
     heading:'Sambungan 〜なら lintas kelas kata',
     headers:['Kelas kata','Pola sambung','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Verba (V)','Bentuk biasa + ==なら==','京都[きょうと]へ==行[い]くなら==、新幹線[しんかんせん]が便利[べんり]ですよ。','Kalau mau ke Kyoto, Shinkansen praktis lho.'],
       jaCols:[1,2],
       badge:{text:'Saran sebelum pergi',tone:'mint'},
      },
      {
       cells:['Kata sifat い','Bentuk biasa + ==なら==','あまり==辛[から]くないなら==、私[わたし]も食[た]べられます。','Kalau tidak terlalu pedas, saya juga bisa makan.'],
       jaCols:[1,2],
      },
      {
       cells:['Kata sifat な','Akar (tanpa だ!) + ==なら==','==暇[ひま]なら==、少[すこ]し手伝[てつだ]ってくれませんか。','Kalau sedang senggang, mau bantu sebentar?'],
       jaCols:[1,2],
       badge:{text:'Tanpa だ!',tone:'sand'},
      },
      {
       cells:['Nomina (N)','N (tanpa だ!) + ==なら==','おいしい==ラーメンなら==、駅[えき]の北口[きたぐち]にいい店[みせ]がありますよ。','Kalau soal ramen enak, di pintu utara stasiun ada kedai bagus lho.'],
       jaCols:[1,2],
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Jangan memakai **〜なら** untuk hukum alam otomatis seperti “begitu musim semi tiba sakura mekar” (itu wilayah **〜と**). Pakai **〜なら** saat menanggapi topik, rencana, atau informasi yang sedang dibicarakan.',
   qa:[
    {speaker:'A',ja:'来月[らいげつ]、北海道[ほっかいどう]へ旅行[りょこう]に行[い]くんです。',translation:'Bulan depan saya mau jalan-jalan ke Hokkaido nih.'},
    {speaker:'B',ja:'北海道[ほっかいどう]へ==行[い]くなら==、暖[あたた]かいコートを持[も]って行[い]ったほうがいいですよ。',translation:'Kalau mau ke Hokkaido, sebaiknya bawa mantel hangat ya.'},
   ],
  },
  examples:{
   heading:'Pilihan nomor satu untuk rekomendasi restoran, tips persiapan perjalanan, dan menimpali obrolan.',
   lead:'Perhatikan bahwa **N + なら** (“Kalau soal N…”) sangat praktis untuk merekomendasikan toko, tempat, atau orang yang tepat.',
   sentence:{
    label:'Kalimat · Saran persiapan sebelum berangkat',
    ja:'電車[でんしゃ]で==行[い]くなら==、早[はや]く出[で]たほうがいいですよ。',
    translation:'Kalau mau pergi naik kereta, sebaiknya berangkat lebih awal ya.',
    note:'Berangkat awal terjadi SEBELUM naik kereta—tepat memakai なら, bukan たら.',
   },
   dialogue:{
    label:'Percakapan · Rekomendasi tempat makan siang',
    turns:[
     {speaker:'A',ja:'この辺[あた]りで安[やす]くておいしいランチはありませんか。',translation:'Di sekitar sini ada makan siang yang murah dan enak nggak?'},
     {speaker:'B',ja:'==カレーなら==、あのビルの一階[いっかい]のお店[みせ]がおすすめです。',translation:'Kalau soal kari, restoran di lantai satu gedung itu rekomended banget.'},
    ],
    note:'カレーなら langsung menangkap topik makanan tanpa perlu kata kerja panjang.',
   },
   reading:{
    label:'Bacaan singkat · Tips membeli laptop baru',
    ja:'友達[ともだち]に「新[あたら]しいパソコンを買[か]いたい」と相談[そうだん]されました。大学[だいがく]へ毎日[まいにち]==持[も]って行[い]くなら==、軽[かる]いモデルのほうが楽[らく]です。でも、家[いえ]だけで==使[つか]うなら==、画面[がめん]が大[おお]きいタイプがいいと思[おも]います。',
    translation:'Teman saya berkonsultasi ingin membeli laptop baru. Kalau mau dibawa ke kampus tiap hari, model yang ringan lebih nyaman. Tapi kalau dipakai di rumah saja, menurut saya tipe berlayar besar lebih bagus.',
    note:'持[も]って行[い]くなら vs 使[つか]うなら memberi rekomendasi berbeda berdasarkan rencana pemakaian.',
   },
   comparison:{
    heading:'Perbandingan · 〜なら vs 〜たら (urutan waktu!)',
    columns:[
     {label:'〜なら (B boleh sebelum A)',tone:'mint'},
     {label:'〜たら (A dulu → baru B)',tone:'sky'},
    ],
    rows:[
     {aspect:'Urutan kejadian',cells:['**B boleh terjadi sebelum A** (persiapan / tips)','**A wajib terjadi dulu**, baru B menyusul']},
     {aspect:'Sifat kalimat',cells:['Menanggapi **topik / rencana** lawan bicara','Menetapkan **syarat / urutan waktu**']},
     {aspect:'Contoh',ja:true,cells:['日本[にほん]へ==行[い]くなら==、ガイドブックを買[か]おう。','日本[にほん]へ==行[い]ったら==、お土産[みやげ]を買[か]おう。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan tambah だ sebelum なら pada な-adj / N',
     wrong:'明日[あした]が雨[あめ]だなら、家[いえ]で映画[えいが]を見[み]ましょう。',
     right:'明日[あした]が==雨[あめ]なら==、家[いえ]で映画[えいが]を見[み]ましょう。',
     reason:'Nomina dan kata sifat な langsung menempel ke **なら** tanpa だ (`雨[あめ]なら`, `静[しず]かなら`).',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai なら untuk hukum alam otomatis',
     wrong:'春[はる]になるなら、桜[さくら]が咲[さ]きます。',
     right:'春[はる]に==なると==、桜[さくら]が咲[さ]きます。',
     reason:'Sakura mekar di musim semi adalah akibat alam yang pasti—pakailah **〜と**, bukan なら.',
    },
   ],
  },
  writing:{
   heading:'Beri satu saran atau rekomendasi untuk teman yang sedang merencanakan sesuatu!',
   prompt:'Tulis 1–2 kalimat memakai V/N + なら diikuti saran (〜たほうがいい / 〜がおすすめです / 〜ましょう).',
   starter:'（rencana / topik）==なら==、（saran / rekomendasi）。',
   aids:[
    {ja:'日本[にほん]へ行[い]くなら',meaning:'kalau mau ke Jepang'},
    {ja:'〜たほうがいいですよ',meaning:'sebaiknya …'},
    {ja:'〜がおすすめです',meaning:'… direkomendasikan'},
    {ja:'暇[ひま]なら',meaning:'kalau senggang'},
    {ja:'それなら',meaning:'kalau begitu'},
   ],
   placeholder:'Tulis saranmu dengan 〜なら di sini…',
   rubric:[
    'Menghapus だ sebelum なら pada nomina dan kata sifat な.',
    'Menanggapi premis atau rencana dengan saran/keputusan yang masuk akal.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / Sifat い',value:'Bentuk biasa + ==なら==',isJa:true},
    {key:'Sifat な / N',value:'Akar (tanpa だ!) + ==なら==',isJa:true},
    {key:'Urutan waktu',value:'Klausa 2 boleh terjadi SEBELUM Klausa 1'},
    {key:'Khas',value:'Rekomendasi · Saran persiapan · Tanggapan'},
   ],
   exceptionTitle:'Hapus だ sebelum なら!',
   exceptionBody:'Selalu tulis **学生[がくせい]なら** dan **暇[ひま]なら**—tidak pernah `学生[がくせい]だなら` atau `暇[ひま]だなら`.',
   reminder:{ja:'カメラを==買[か]うなら==、秋葉原[あきはばら]がいいですよ。',translation:'Kalau mau beli kamera, Akihabara tempat yang bagus lho.'},
   relatedTitle:'Keluarga pola syarat',
   related:[
    {ja:'〜たら',meaning:'A dulu → baru B'},
    {ja:'〜と',meaning:'akibat otomatis'},
    {ja:'〜ば',meaning:'syarat logis'},
   ],
  },
  practiceLead:'Hapus だ pada nomina/kata sifat な sebelum なら, dan manfaatkan なら untuk menanggapi rencana atau memberi saran persiapan sebelum A terjadi.',
 },

 G045:{
  id:'G045',
  strandLabel:'Syarat, Alasan & Tujuan · Syarat Logis (ば)',
  meaning:{
   heading:'Menyoroti syarat logis yang memungkinkan suatu hasil terwujud.',
   lead:'Ingin fokus pada **syarat kuncinya**—seperti “**Asalkan cuacanya bagus**, acaranya bisa diadakan di luar” atau “**Kalau murah**, saya beli”? Pakailah bentuk kondisional ==〜ば==! Berbeda dari 〜たら yang menyoroti urutan waktu, ==〜ば== menekankan hubungan **“syarat yang memungkinkan hasil”**.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Prasyarat (bentuk ば)',
    leftJa:'天気[てんき]が==よけれ==',
    leftSub:'Cuacanya bagus',
    bridgeJa:'==ば==',
    bridgeLabel:'“asalkan / kalau”',
    rightLabel:'Klausa 2 · Hasil yang dimungkinkan',
    rightJa:'イベントを外[そと]で開[ひら]けます。',
    rightSub:'Acara bisa digelar di luar.',
   },
   breakdownTitle:'Bedah peran kalimat · syarat (ば形) + hasil logis',
   tokens:[
    {ja:'天気[てんき]が',role:'Subjek syarat',literal:'cuaca'},
    {ja:'==よければ==',role:'Bentuk ば dari いい (よい)',literal:'kalau bagus',focus:true},
    {ja:'イベントを外[そと]で開[ひら]けます',role:'Hasil yang jadi mungkin',literal:'acara bisa dibuka di luar'},
   ],
   contextSignals:['〜ば〜できる / わかる','よければ (kalau bagus / berkenan)','安[やす]ければ (kalau murah)','〜なければ (kalau tidak…)'],
  },
  formation:{
   heading:'Ubah akhiran kata menjadi ～ば, ～れば, atau ～ければ.',
   lead:'Konjugasinya sangat sistematis: **Grup 1 (`u → e + ば`)**, **Grup 2 (`る → れば`)**, **する → **==すれば==, **来[く]る → **==来[く]れば==, **kata sifat い (`い → ければ`)**, dan **negatif (`〜ない → 〜なければ`)**. Hafalkan pengecualian paling sering diuji: **いい → **==よければ==!',
   chainTitle:'Konjugasi bentuk ば (Verba & Kata sifat い)',
   chainKind:'transform',
   steps:[
    {form:'行[い]く · 食[た]べる · 安[やす]い',label:'Bentuk dasar'},
    {form:'行[い]け · 食[た]べれ · 安[やす]けれ',label:'Ubah akhiran'},
    {form:'==＋ ば==',label:'行[い]けば · 食[た]べれば · 安[やす]ければ',focus:true},
   ],
   tables:[
    {
     heading:'Tabel konjugasi lengkap bentuk 〜ば',
     headers:['Kelas kata','Aturan','Contoh','Arti'],
     rows:[
      {
       cells:['Verba Grup 1','Baris う → ==え + ば==','行[い]く → ==行[い]けば== · 読[よ]む → ==読[よ]めば==','kalau pergi / membaca'],
       jaCols:[2],
       badge:{text:'u → e + ば',tone:'mint'},
      },
      {
       cells:['Verba Grup 2','Buang る + ==れば==','見[み]る → ==見[み]れば== · 食[た]べる → ==食[た]べれば==','kalau melihat / makan'],
       jaCols:[2],
      },
      {
       cells:['Verba Grup 3','Hafal langsung','する → ==すれば== · 来[く]る → ==来[く]れば==','kalau melakukan / datang'],
       jaCols:[2],
      },
      {
       cells:['Kata sifat い','い → ==ければ==','安[やす]い → ==安[やす]ければ== · いい → ==よければ==','kalau murah / bagus'],
       jaCols:[2],
       badge:{text:'いい→よければ',tone:'sand'},
      },
      {
       cells:['Sifat な / Nomina','〜==であれば== / 〜なら','静[しず]か==であれば== · 学生[がくせい]==であれば==','kalau tenang / mahasiswa (formal)'],
       jaCols:[2],
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Jika klausa 1 adalah **verba aksi dengan subjek yang sama** dengan klausa 2, hindari menutup kalimat dengan perintah atau niat (`家[いえ]に帰[かえ]れば、電話[でんわ]してください` terasa janggal → pakai **帰[かえ]ったら**). Namun jika klausa 1 berupa **keadaan** (`よければ`, `暇[ひま]であれば`, `時間[じかん]があれば`), ajakan atau permintaan boleh dipakai!',
   qa:[
    {speaker:'A',ja:'この漢字[かんじ]の読[よ]み方[かた]、どうしたら分[わ]かりますか。',translation:'Cara baca kanji ini bagaimana ya biar tahu?'},
    {speaker:'B',ja:'辞書[じしょ]で==調[しら]べれば==、すぐ分[わ]かりますよ。',translation:'Kalau dicek di kamus, langsung ketemu kok.'},
   ],
  },
  examples:{
   heading:'Sangat kuat untuk aturan umum, prasyarat logis, solusi praktis, dan saran singkat.',
   lead:'Sering sekali berpasangan dengan bentuk potensial (`行[い]けば見[み]られます`, `練習[れんしゅう]すれば上手[じょうず]になります`).',
   sentence:{
    label:'Kalimat · Prasyarat pelaksanaan acara',
    ja:'天気[てんき]が==よければ==、イベントを外[そと]で開[ひら]けます。',
    translation:'Asalkan cuacanya bagus, acara bisa digelar di luar.',
    note:'いい → よければ + 開[ひら]けます (bentuk potensial).',
   },
   dialogue:{
    label:'Percakapan · Menawarkan kue dengan sopan',
    turns:[
     {speaker:'A',ja:'京都[きょうと]のお土産[みやげ]です。==よければ==、どうぞ召[め]し上[あ]がってください。',translation:'Ini oleh-oleh dari Kyoto. Kalau berkenan, silakan dinikmati.'},
     {speaker:'B',ja:'わあ、ありがとうございます！いただきます。',translation:'Wah, terima kasih banyak! Saya cicipi ya.'},
    ],
    note:'よければ (“kalau berkenan / tidak keberatan”) adalah ungkapan sopan yang sangat sering dipakai sehari-hari.',
   },
   reading:{
    label:'Bacaan singkat · Tips hemat belanja di supermarket',
    ja:'近所[きんじょ]のスーパーは、夜[よる]七時[しちじ]すぎに==行[い]けば==、お弁当[べんとう]が半額[はんがく]になります。少[すこ]し==歩[ある]けば==着[つ]くので、時間[じかん]が==あれば==よく利用[りよう]しています。うまく使[つか]えば、食費[しょくひ]をかなり減[へ]らせます。',
    translation:'Supermarket dekat rumah, kalau kita pergi lewat jam tujuh malam, bentonya jadi setengah harga. Cukup jalan sebentar saja sudah sampai, jadi kalau ada waktu saya sering memanfaatkannya. Kalau dimanfaatkan dengan cerdas, biaya makan bisa berkurang cukup banyak.',
    note:'行[い]けば, 歩[ある]けば, あれば, 使[つか]えば semua menyoroti prasyarat logis yang menghasilkan manfaat.',
   },
   comparison:{
    heading:'Perbandingan · 〜ば vs 〜たら (kapan ば lebih pas?)',
    columns:[
     {label:'〜ば (Syarat logis)',tone:'mint'},
     {label:'〜たら (Urutan / Serbaguna)',tone:'sky'},
    ],
    rows:[
     {aspect:'Fokus utama',cells:['**Asalkan syarat A terpenuhi**, B mungkin/terjadi','**Setelah A terjadi**, lalu B dilakukan']},
     {aspect:'Contoh paling pas',ja:true,cells:['地図[ちず]を==見[み]れば==、すぐ分[わ]かります。','駅[えき]に==着[つ]いたら==、連絡[れんらく]してください。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'いい menjadi よければ, bukan いければ!',
     wrong:'明日[あした]、天気[てんき]がいければ山[やま]へ登[のぼ]ります。',
     right:'明日[あした]、天気[てんき]が==よければ==山[やま]へ登[のぼ]ります。',
     reason:'Kata sifat いい selalu berkonjugasi dari bentuk dasar よい → **よければ** (bukan いければ atau よかったば).',
    },
    {
     kind:'boundary',
     badge:'Hindari perintah setelah verba aksi V-ば',
     wrong:'家[いえ]に帰[かえ]れば、すぐ電話[でんわ]してください。',
     right:'家[いえ]に==帰[かえ]ったら==、すぐ電話[でんわ]してください。',
     reason:'Karena 帰[かえ]る adalah verba aksi dan klausa belakang adalah permintaan, pakailah **〜たら** (`帰[かえ]ったら`).',
    },
   ],
  },
  writing:{
   heading:'Tulis satu syarat logis atau tips praktis menggunakan bentuk 〜ば.',
   prompt:'Tulis 1–2 kalimat memakai V-ば atau い→ければ (misalnya tips belajar, syarat cuaca, atau aturan umum).',
   starter:'（syarat V-ば / 〜ければ）、（hasil yang mungkin terjadi）。',
   aids:[
    {ja:'天気[てんき]がよければ',meaning:'kalau cuacanya bagus'},
    {ja:'練習[れんしゅう]すれば',meaning:'kalau berlatih'},
    {ja:'時間[じかん]があれば',meaning:'kalau ada waktu'},
    {ja:'安[やす]ければ',meaning:'kalau murah'},
    {ja:'〜できます',meaning:'bisa …'},
   ],
   placeholder:'Tulis syarat logismu dengan 〜ば di sini…',
   rubric:[
    'Mengonjugasikan bentuk ば dengan tepat (termasuk いい → よければ dan 来[く]る → 来[く]れば).',
    'Klausa belakang menyatakan hasil logis yang selaras dengan prasyarat.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Grup 1',value:'Baris う → ==え + ば== (行[い]けば)',isJa:true},
    {key:'Grup 2',value:'る → ==れば== (見[み]れば)',isJa:true},
    {key:'Grup 3',value:'==すれば== · ==来[く]れば==',isJa:true},
    {key:'Sifat い',value:'い → ==ければ== (いい→==よければ==)',isJa:true},
   ],
   exceptionTitle:'いい → よければ!',
   exceptionBody:'Selalu ubah いい dari pangkal よい (**よければ**). Dan untuk perintah sesudah verba aksi, lebih aman memakai **〜たら**.',
   reminder:{ja:'毎日[まいにち]==練習[れんしゅう]すれば==、必[かなら]ず上手[じょうず]になります。',translation:'Kalau berlatih tiap hari, pasti akan menjadi mahir.'},
   relatedTitle:'Keluarga pola syarat',
   related:[
    {ja:'〜ば〜ほど',meaning:'semakin …, semakin …'},
    {ja:'〜ばよかった',meaning:'seandainya dulu… (sesal)'},
    {ja:'〜たら',meaning:'kalau / begitu'},
   ],
  },
  practiceLead:'Konjugasikan bentuk ば untuk Grup 1, 2, 3, dan kata sifat い (ingat よければ!), lalu pastikan hubungan syarat-hasilnya logis.',
 },

 G046:{
  id:'G046',
  strandLabel:'Syarat, Alasan & Tujuan · Akibat Jika Tidak (ないと)',
  meaning:{
   heading:'Mengingatkan akibat buruk jika sesuatu diabaikan atau menyatakan keharusan mendesak.',
   lead:'Pola ==〜ないと== adalah gabungan bentuk negatif **V-ない** + **と** (“kalau tidak …, maka akan terjadi hal yang tidak diinginkan!”). Bonus besar untuk bahasa lisan: orang Jepang sering **memotong klausa belakangnya** begitu saja (`もう帰[かえ]らないと！`) yang langsung bermakna **“Aku harus segera pulang nih!”**',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Jika tidak dilakukan (V-ない)',
    leftJa:'早[はや]く出[で]==ない==',
    leftSub:'Kalau tidak berangkat cepat',
    bridgeJa:'==と==',
    bridgeLabel:'“nanti …”',
    rightLabel:'Klausa 2 · Akibat buruk (sering bisa disembunyikan)',
    rightJa:'バスに間[ま]に合[あ]いません。',
    rightSub:'Bakal ketinggalan bus.',
   },
   breakdownTitle:'Bedah peran kalimat · V-ない + と + akibat yang dihindari',
   tokens:[
    {ja:'早[はや]く出[で]ない',role:'Syarat negatif (V-ない)',literal:'tidak berangkat cepat'},
    {ja:'==と==',role:'Pemicu akibat',literal:'kalau tidak, nanti…',focus:true},
    {ja:'バスに間[ま]に合[あ]いません',role:'Akibat merugikan',literal:'tidak sempat naik bus'},
   ],
   contextSignals:['早[はや]く〜ないと (kalau tak cepat…)','〜ないと間[ま]に合[あ]わない','もう〜ないと！(harus segera…)','〜ないとだめ (harus)'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk ない, lalu tempelkan と.',
   lead:'Aturannya super mudah: **V-ない + **==と== (`急[いそ]がないと`, `勉強[べんきょう]しないと`, `来[こ]ないと`). Kalau dipakai sebagai kalimat lengkap, klausa 2 berisi akibat buruk (`遅[おく]れます`, `風邪[かぜ]をひきます`); kalau dipakai sebagai gumaman/obrolan akrab, cukup berhenti di ==〜ないと==!',
   chainTitle:'V kamus → V-ない → V-ないと (+ akibat buruk)',
   chainKind:'transform',
   steps:[
    {form:'出[で]る / 帰[かえ]る',label:'Bentuk kamus'},
    {form:'出[で]ない / 帰[かえ]らない',label:'Bentuk ない'},
    {form:'==出[で]ないと / 帰[かえ]らないと==',label:'Kalau tidak… / Harus…',focus:true},
   ],
   tables:[
    {
     heading:'Dua gaya pemakaian 〜ないと di dunia nyata',
     headers:['Gaya','Contoh kalimat','Arti & Nuansa'],
     rows:[
      {
       cells:['Kalimat lengkap (pengingat)','早[はや]く==出[で]ないと==、バスに間[ま]に合[あ]いません。','Kalau tidak cepat berangkat, tidak bakal sempat naik bus.'],
       jaCols:[1],
       badge:{text:'Lengkap',tone:'mint'},
      },
      {
       cells:['Kalimat ringkas (lisan)','あっ、もう八時[はちじ]だ！そろそろ==帰[かえ]らないと==。','Eh, sudah jam delapan! Aku harus segera pulang nih.'],
       jaCols:[1],
       badge:{text:'Khas obrolan',tone:'sand'},
      },
      {
       cells:['Dengan いけない / だめ','明日[あした]までに==終[お]わらせないと==いけません。','Harus menyelesaikannya paling lambat besok.'],
       jaCols:[1],
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Bentuk **ない** di dalam 〜ないと adalah **pengandaian (“kalau tidak…”)**, bukan fakta bahwa seseorang sudah batal melakukannya! Selain itu, nada 〜ないと bersifat **pengingat praktis yang akrab**, bukan marah atau mengancam.',
   qa:[
    {speaker:'A',ja:'まだ準備[じゅんび]してるの？もう七時[しちじ]半[はん]だよ。',translation:'Masih siap-siap? Sudah jam setengah delapan lho.'},
    {speaker:'B',ja:'わあ、急[いそ]いで==出[で]ないと==、電車[でんしゃ]に遅[おく]れる！',translation:'Wah, kalau tidak buru-buru berangkat, bakal telat kereta!'},
   ],
  },
  examples:{
   heading:'Sangat hidup untuk mengingatkan tenggat waktu, menjaga kesehatan, dan bergumam soal tugas pribadi.',
   lead:'Perhatikan bahwa **〜ないと** dengan klausa 2 terpotong hampir selalu kamu dengar dalam percakapan sehari-hari orang Jepang sebagai pengganti santai 〜なければいけない.',
   sentence:{
    label:'Kalimat · Mengingatkan jadwal bus',
    ja:'早[はや]く==出[で]ないと==、バスに間[ま]に合[あ]いません。',
    translation:'Kalau tidak cepat berangkat, tidak akan sempat naik bus.',
    note:'出[で]る → 出[で]ない + と + akibat buruk (間[ま]に合[あ]いません).',
   },
   dialogue:{
    label:'Percakapan · Rekan kerja sore hari',
    turns:[
     {speaker:'A',ja:'もうすぐ終電[しゅうでん]の時間[じかん]じゃないですか。',translation:'Sebentar lagi jam kereta terakhir kan ya?'},
     {speaker:'B',ja:'本当[ほんとう]ですね！あと五分[ごふん]で片付[かたづ]けて==帰[かえ]らないと==。',translation:'Bener juga! Harus beres-beres dalam lima menit lalu pulang nih.'},
    ],
    note:'帰[かえ]らないと memotong いけません / 終電[しゅうでん]に乗[の]れません secara alami dan akrab.',
   },
   reading:{
    label:'Bacaan singkat · Menjaga kesehatan di musim dingin',
    ja:'最近[さいきん]、とても寒[さむ]くなってきました。暖[あたた]かい服[ふく]を==着[き]ないと==、すぐ風邪[かぜ]をひいてしまいます。それから、夜[よる]しっかり==寝[ね]ないと==、次[つぎ]の日[ひ]の仕事[しごと]に集中[しゅうちゅう]できません。今週[こんしゅう]は早[はや]めに==休[やす]まないと==。',
    translation:'Akhir-akhir ini udara makin dingin sekali. Kalau tidak memakai baju hangat, bisa langsung masuk angin. Selain itu, kalau malam tidak tidur cukup, besoknya tidak bisa fokus kerja. Minggu ini saya harus istirahat lebih awal nih.',
    note:'Dua kalimat pertama memakai klausa akibat lengkap, lalu kalimat terakhir menutup dengan gumaman 休[やす]まないと.',
   },
   comparison:{
    heading:'Perbandingan · 〜ないと vs 〜なければいけない',
    columns:[
     {label:'〜ないと (+ akibat / berhenti)',tone:'mint'},
     {label:'〜なければいけない',tone:'sky'},
    ],
    rows:[
     {aspect:'Kesan & Register',cells:['**Praktis, ringkas, akrab** (lisan sehari-hari)','**Utuh & sopan** (aturan, kerja, tulisan)']},
     {aspect:'Menyebut akibat spesifik?',cells:['**Bisa langsung** (`遅[おく]れます`, `風邪[かぜ]をひきます`)','Tidak (hanya menegaskan kewajiban umum)']},
     {aspect:'Contoh',ja:true,cells:['メモを==取[と]らないと==、忘[わす]れますよ。','メモを==取[と]らなければいけません==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Ubah ke V-ない dulu (ingat こないと)',
     wrong:'時間[じかん]どおりに来[く]るないと、入[はい]れません。',
     right:'時間[じかん]どおりに==来[こ]ないと==、入[はい]れません。',
     reason:'Tempelkan と pada bentuk **V-ない** (`来[こ]ない` → **来[こ]ないと**), bukan bentuk kamus.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai 〜ないと berhenti sendiri di situasi sangat resmi',
     wrong:'社長[しゃちょう]、明日[あした]までに資料[しりょう]を作[つく]らないと。',
     right:'社長[しゃちょう]、明日[あした]までに資料[しりょう]を==作[つく]らなければなりません==。',
     reason:'Kalimat terpotong `〜ないと。` terlalu santai untuk atasan atau dokumen formal—pakai bentuk penuh yang sopan.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu pengingat praktis agar tidak telat, lupa, atau kelelahan memakai 〜ないと.',
   prompt:'Tulis 1–2 kalimat memakai V-ないと + akibat yang ingin dihindari (boleh tambah satu kalimat gumaman 〜ないと).',
   starter:'（V-ない）==と==、（akibat buruk yang akan terjadi）。',
   aids:[
    {ja:'早[はや]く出[で]ないと',meaning:'kalau tidak cepat berangkat'},
    {ja:'メモしないと',meaning:'kalau tidak mencatat'},
    {ja:'間[ま]に合[あ]いません',meaning:'tidak akan sempat'},
    {ja:'忘[わす]れてしまいます',meaning:'bakal kelupaan'},
    {ja:'もう帰[かえ]らないと',meaning:'harus pulang nih'},
   ],
   placeholder:'Tulis pengingat 〜ないと milikmu di sini…',
   rubric:[
    'Mengubah verba ke bentuk V-ない + と dengan tepat.',
    'Menyebutkan akibat buruk yang logis (atau menutup sebagai rasa harus bertindak).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Lengkap',value:'V-ない + ==と== + Akibat buruk',isJa:true},
    {key:'Ringkas',value:'V-ない + ==と==。（= harus segera…）',isJa:true},
    {key:'来る',value:'来[こ]ない → ==来[こ]ないと==',isJa:true},
    {key:'Register',value:'Lisan praktis & Akrab'},
   ],
   exceptionTitle:'Berhenti di ないと = “Harus!”',
   exceptionBody:'Kalimat seperti **もう行[い]かないと。** bukan kalimat belum selesai—itu cara lisan super alami untuk bilang “Aku harus pergi sekarang nih!”.',
   reminder:{ja:'急[いそ]が==ないと==、電車[でんしゃ]に遅[おく]れますよ。',translation:'Kalau tidak buru-buru, bakal ketinggalan kereta lho.'},
   relatedTitle:'Keluarga keharusan & syarat',
   related:[
    {ja:'〜と',meaning:'akibat otomatis'},
    {ja:'〜なければいけない',meaning:'harus (lengkap)'},
    {ja:'〜たら',meaning:'kalau / begitu'},
   ],
  },
  practiceLead:'Bentuk V-ない + と untuk mengingatkan akibat jika suatu hal tidak dilakukan, dan kenali bentuk terpotong 〜ないと sebagai keharusan lisan.',
 },

 G047:{
  id:'G047',
  strandLabel:'Syarat, Alasan & Tujuan · Perubahan Sebanding (ば〜ほど)',
  meaning:{
   heading:'Menyatakan perubahan yang meningkat sebanding antara dua hal.',
   lead:'Mau bilang **“Semakin banyak berlatih, semakin mahir”** atau **“Kamar yang semakin dekat stasiun, semakin mahal sewanya”**? Pakai pola ritmis ==〜ば〜ほど==! Ciri khasnya gampang sekali dikenali: **kata yang sama diulang dua kali**—pertama dalam **bentuk ば**, lalu langsung **bentuk kamus + ほど**!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Pengulangan (ば形 + bentuk dasar)',
    leftJa:'練習[れんしゅう]==すればする==',
    leftSub:'Semakin banyak berlatih',
    bridgeJa:'==ほど==',
    bridgeLabel:'“semakin …”',
    rightLabel:'Klausa 2 · Hasil berubah sebanding',
    rightJa:'上手[じょうず]になります。',
    rightSub:'Semakin menjadi mahir.',
   },
   breakdownTitle:'Bedah peran kalimat · X-ば + X dasar + ほど + perubahan Y',
   tokens:[
    {ja:'練習[れんしゅう]==すれば==',role:'Bentuk ば',literal:'kalau berlatih',focus:true},
    {ja:'==するほど==',role:'Bentuk kamus + ほど',literal:'sebanyak berlatihnya',focus:true},
    {ja:'上手[じょうず]になります',role:'Perubahan sebanding',literal:'menjadi makin mahir'},
   ],
   contextSignals:['V-ば Vほど','〜ければ〜いほど','〜なら〜なほど','どんどん〜になる'],
  },
  formation:{
   heading:'Ulangi kata yang sama dengan pola bentuk ば lalu bentuk dasar ditambah ほど.',
   lead:'Kuncinya jangan sampai memotong pengulangannya! **Verba:** `V-ば + V kamus + ==ほど==` (`読[よ]めば読[よ]むほど`). **Kata sifat い:** `〜ければ + 〜い + ==ほど==` (`安[やす]ければ安[やす]いほど`, `よければいいほど`). **Kata sifat な:** `〜なら + 〜な + ==ほど==` (`静[しず]かなら静[しず]かなほど`).',
   chainTitle:'X (bentuk ば) + X (bentuk dasar) + ほど',
   chainKind:'formula',
   steps:[
    {form:'Bentuk ば',label:'すれば · 安[やす]ければ · 静[しず]かなら'},
    {form:'Ulangi bentuk dasar',label:'する · 安[やす]い · 静[しず]かな'},
    {form:'==＋ ほど==',label:'すればするほど · 安[やす]ければ安[やす]いほど',focus:true},
   ],
   tables:[
    {
     heading:'Rumus pengulangan 〜ば〜ほど untuk V, い-adj, dan な-adj',
     headers:['Kelas kata','Pola ulang','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Verba (V)','V-ば + V kamus + ==ほど==','この歌[うた]は==聞[き]けば聞[き]くほど==好[す]きになります。','Lagu ini semakin sering didengar, semakin suka.'],
       jaCols:[1,2],
       badge:{text:'Ulang verba',tone:'mint'},
      },
      {
       cells:['Kata sifat い','〜ければ + 〜い + ==ほど==','駅[えき]に==近[ちか]ければ近[ちか]いほど==家賃[やちん]が高[たか]いです。','Semakin dekat ke stasiun, uang sewanya semakin mahal.'],
       jaCols:[1,2],
      },
      {
       cells:['Kata sifat な','〜なら + 〜な + ==ほど==','操作[そうさ]は==簡単[かんたん]なら簡単[かんたん]なほど==いいです。','Pengoperasiannya semakin sederhana, semakin baik.'],
       jaCols:[1,2],
       badge:{text:'なら + なほど',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Perubahan di klausa 2 **tidak harus selalu naik**—bisa juga berupa **penurunan**, seperti `練習[れんしゅう]すればするほど、緊張[きんちょう]が少[すく]なくなります` (“Semakin banyak berlatih, rasa gugup semakin berkurang”).',
   qa:[
    {speaker:'A',ja:'日本語[にほんご]の漢字[かんじ]、なかなか覚[おぼ]えられません。',translation:'Kanji bahasa Jepang susah banget dihafal nih.'},
    {speaker:'B',ja:'大変[たいへん]ですが、==使[つか]えば使[つか]うほど==自然[しぜん]に覚[おぼ]えられますよ。',translation:'Memang berat, tapi semakin sering dipakai, semakin mudah hafal secara alami kok.'},
   ],
  },
  examples:{
   heading:'Sangat ekspresif untuk prinsip hidup, proses belajar, selera, dan perbandingan properti.',
   lead:'Perhatikan bahwa pola pendek **〜ば〜ほどいい** (“semakin …, semakin bagus”) sangat sering dipakai saat menyebut kriteria ideal (`早[はや]ければ早[はや]いほどいい`).',
   sentence:{
    label:'Kalimat · Hasil usaha latihan',
    ja:'==練習[れんしゅう]すればするほど==、上手[じょうず]になります。',
    translation:'Semakin banyak berlatih, semakin menjadi mahir.',
    note:'Pada verba gabungan 〜する, cukup ulang bagian する saja (練習[れんしゅう]すればするほど).',
   },
   dialogue:{
    label:'Percakapan · Merencanakan jumlah peserta acara',
    turns:[
     {speaker:'A',ja:'来週[らいしゅう]のバーベキュー、何人[なんにん]くらい集[あつ]まったらいいかな。',translation:'Barbeku minggu depan, enaknya ngumpul berapa orang ya?'},
     {speaker:'B',ja:'==多[おお]ければ多[おお]いほど==楽[たの]しいよ！みんな誘[さそ]おう。',translation:'Semakin banyak semakin seru dong! Yuk ajak semuanya.'},
    ],
    note:'多[おお]ければ多[おお]いほど mengulang kata sifat い untuk menyebut tren langsung.',
   },
   reading:{
    label:'Bacaan singkat · Pesona kota tua',
    ja:'この古[ふる]い町[まち]は、==歩[ある]けば歩[ある]くほど==新[あたら]しい発見[はっけん]があります。小[ちい]さなカフェや昔[むかし]ながらのパン屋[や]さんがあって、==知[し]れば知[し]るほど==魅力[みりょく]を感[かん]じます。今度[こんど]はもっと長[なが]く滞在[たいざい]したいです。',
    translation:'Kota tua ini semakin ditelusuri, semakin banyak temuan baru. Ada kafe-kafe kecil dan toko roti bergaya klasik; semakin mengenalnya, semakin terasa daya tariknya. Lain kali saya ingin tinggal lebih lama.',
    note:'歩[ある]けば歩[ある]くほど dan 知[し]れば知[し]るほど membangun kesan mendalam secara bertahap.',
   },
   comparison:{
    heading:'Perbandingan · 〜ば〜ほど vs 〜ほど〜ない',
    columns:[
     {label:'X-ば X-ほど (Semakin…)',tone:'mint'},
     {label:'AはBほど〜ない (Tidak se…)',tone:'sky'},
    ],
    rows:[
     {aspect:'Struktur',cells:['**Mengulang kata yang sama** + ほど','**Dua benda berbeda** + ほど + **negatif**']},
     {aspect:'Arti',cells:['Semakin tinggi X, semakin berubah Y','A tidak mencapai tingkat B']},
     {aspect:'Contoh',ja:true,cells:['==考[かんが]えれば考[かんが]えるほど==分[わ]からない。','去年[きょねん]==ほど==暑[あつ]==くない==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan hilangkan pengulangan kata sebelum ほど!',
     wrong:'日本語[にほんご]は勉強[べんきょう]すればほど面白[おもしろ]くなります。',
     right:'日本語[にほんご]は==勉強[べんきょう]すればするほど==面白[おもしろ]くなります。',
     reason:'Wajib mengulang bentuk dasar sebelum ほど (**勉強[べんきょう]すればするほど**), tidak boleh langsung `すればほど`.',
    },
    {
     kind:'boundary',
     badge:'Kata sifat な memakai なら〜なほど',
     wrong:'部屋[へや]は静[しず]かば静[しず]かほどいいです。',
     right:'部屋[へや]は==静[しず]かなら静[しず]かなほど==いいです。',
     reason:'Kata sifat な tidak punya akhiran `ば` langsung—pakailah **静[しず]かなら静[しず]かなほど** (atau 静[しず]かであればあるほど).',
    },
   ],
  },
  writing:{
   heading:'Tulis satu hal yang menurutmu “semakin …, semakin …” dalam belajar, hobi, atau kehidupan sehari-hari.',
   prompt:'Tulis 1–2 kalimat memakai V-ばVほど atau 〜ければ〜いほど.',
   starter:'（X-ば）==（X dasar）ほど==、（perubahan yang terjadi）。',
   aids:[
    {ja:'練習[れんしゅう]すればするほど',meaning:'semakin banyak berlatih'},
    {ja:'読[よ]めば読[よ]むほど',meaning:'semakin dibaca'},
    {ja:'早[はや]ければ早[はや]いほどいい',meaning:'semakin cepat semakin baik'},
    {ja:'安[やす]ければ安[やす]いほど',meaning:'semakin murah'},
    {ja:'面白[おもしろ]くなります',meaning:'menjadi makin menarik'},
   ],
   placeholder:'Tulis kalimat 〜ば〜ほど milikmu di sini…',
   rubric:[
    'Mengulang predikat yang sama (bentuk ば + bentuk dasar + ほど).',
    'Klausa 2 menyatakan perubahan bertahap atau kualitas yang sebanding.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba',value:'V-ば + V kamus + ==ほど==',isJa:true},
    {key:'Sifat い',value:'〜ければ + 〜い + ==ほど==',isJa:true},
    {key:'Sifat な',value:'〜なら + 〜な + ==ほど==',isJa:true},
    {key:'Pola favorit',value:'早[はや]ければ早[はや]い==ほどいい==',isJa:true},
   ],
   exceptionTitle:'Wajib diulang dua kali!',
   exceptionBody:'Jangan pernah potong pengulangan sebelum ほど (`読[よ]めばほど` × → **読[よ]めば読[よ]むほど** ✓). Untuk verba `〜する`, cukup ulang `する` (`練習[れんしゅう]すればするほど`).',
   reminder:{ja:'==練習[れんしゅう]すればするほど==、上手[じょうず]になります。',translation:'Semakin banyak berlatih, semakin menjadi mahir.'},
   relatedTitle:'Keluarga perbandingan & syarat',
   related:[
    {ja:'〜ば',meaning:'syarat logis'},
    {ja:'〜ほど〜ない',meaning:'tidak se…'},
    {ja:'〜ようになる',meaning:'berubah jadi bisa / terbiasa'},
   ],
  },
  practiceLead:'Ulangi predikat dalam bentuk ば + bentuk dasar + ほど (jangan potong pengulangannya!), dan pastikan klausa kedua menyatakan perubahan yang sebanding.',
 },

 G048:{
  id:'G048',
  strandLabel:'Waktu, Aspek & Perubahan · Acuan Waktu (とき)',
  meaning:{
   heading:'Menjadikan suatu tindakan atau keadaan sebagai patokan waktu.',
   lead:'Di N5 kamu sudah berkenalan dengan ==〜とき== (“ketika…”). Di level N4, rahasia terpenting yang wajib kamu kuasai adalah **perbedaan bentuk kamus (`Vる＋とき`) vs bentuk lampau (`Vた＋とき`)** tepat sebelum とき: keduanya bisa membalikkan urutan kejadian apakah dilakukan **sebelum** atau **sesudah**!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Patokan waktu (sebelum keluar)',
    leftJa:'事務所[じむしょ]を出[で]==る==',
    leftSub:'Saat (hendak) keluar kantor',
    bridgeJa:'==とき==',
    bridgeLabel:'“ketika”',
    rightLabel:'Klausa 2 · Kejadian utama',
    rightJa:'道具[どうぐ]をもう一度[いちど]確[たし]かめました。',
    rightSub:'Saya mengecek ulang peralatannya.',
   },
   breakdownTitle:'Bedah peran kalimat · acuan waktu (とき) + kejadian utama',
   tokens:[
    {ja:'事務所[じむしょ]を出[で]る',role:'Bentuk kamus (belum keluar)',literal:'hendak keluar kantor'},
    {ja:'==とき==、',role:'Penanda waktu',literal:'ketika / saat',focus:true},
    {ja:'道具[どうぐ]を確[たし]かめました',role:'Aksi utama (lampau)',literal:'mengecek peralatan'},
   ],
   contextSignals:['Vる＋とき (sebelum/hendak)','Vた＋とき (sesudah selesai)','な-adj＋なとき','N＋のとき'],
  },
  formation:{
   heading:'Sambungkan bentuk biasa kata kerja, sifat い, sifat な＋な, atau nomina＋の ke とき.',
   lead:'Sambungan dasarnya mirip modifikasi nomina: **V bentuk biasa**, **kata sifat い**, **kata sifat な + **==な==, **nomina + **==の==. Nah, untuk verba aksi, ingat patokan sensei: ==V辞書形[じしょけい]＋とき==** = belum selesai / sebelum aksi**; ==V-た＋とき==** = sudah selesai / sesudah aksi**—meskipun kalimat utamanya berbentuk lampau!',
   chainTitle:'(Vる/Vた · Sifat い · な＋な · N＋の) + とき',
   chainKind:'formula',
   steps:[
    {form:'Vる / Vた / Vている',label:'出[で]るとき · 着[つ]いたとき'},
    {form:'い / な＋==な== / N＋==の==',label:'暑[あつ]いとき · 暇[ひま]なとき · 子[こ]どものとき'},
    {form:'==＋ とき（に）==',label:'Acuan waktu kejadian utama',focus:true},
   ],
   tables:[
    {
     heading:'Beda besar V辞書形[じしょけい]＋とき vs V-た＋とき (wajib kuasai N4!)',
     headers:['Bentuk depan','Makna urutan waktu','Contoh kalimat','Kapan belinya?'],
     rows:[
      {
       cells:['==V辞書形[じしょけい]==＋とき','**Sebelum / hendak** melakukan','日本[にほん]へ==行[い]くとき==、カメラを買[か]いました。','Beli di negara asal **SEBELUM** berangkat!'],
       jaCols:[1,2],
       badge:{text:'Sebelum A',tone:'mint'},
      },
      {
       cells:['==V-た==＋とき','**Sesudah** selesai / tiba','日本[にほん]へ==行[い]ったとき==、カメラを買[か]いました。','Beli di Jepang **SESUDAH** sampai!'],
       jaCols:[1,2],
       badge:{text:'Sesudah A',tone:'sky'},
      },
      {
       cells:['な-adj + ==な== / N + ==の==','Keadaan / masa tertentu','==暇[ひま]なとき==や==休[やす]みのとき==、本[ほん]を読[よ]みます。','Saat senggang atau saat libur.'],
       jaCols:[1,2],
       badge:{text:'な & の!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Waktu lampau pada **klausa utama** (`買[か]いました` / `確[たし]かめました`) **tidak memaksa** verba sebelum とき ikut jadi bentuk た! Pilih Vる atau Vた murni berdasarkan apakah aksi utama terjadi **sebelum** atau **sesudah** aksi di depan とき.',
   qa:[
    {speaker:'A',ja:'そのきれいなバッグ、どこで買[か]ったんですか。',translation:'Tas cantik itu kamu beli di mana?'},
    {speaker:'B',ja:'去年[きょねん]、京都[きょうと]へ==行[い]ったとき==、駅[えき]の近[ちか]くの店[みせ]で買[か]いました。',translation:'Tahun lalu waktu pergi ke Kyoto, saya membelinya di toko dekat stasiun.'},
   ],
  },
  examples:{
   heading:'Kunci ketepatan urutan waktu dalam bercerita, instruksi kerja, dan soal jebakan JLPT N4.',
   lead:'Bandingkan kalimat (1) `出[で]るとき` (sebelum meninggalkan kantor) dengan dialog (2) `着[つ]いたとき` (sesudah sampai).',
   sentence:{
    label:'Kalimat · Pengecekan sebelum berangkat kerja lapangan',
    ja:'事務所[じむしょ]を==出[で]るとき==、道具[どうぐ]をもう一度[いちど]確[たし]かめました。',
    translation:'Saat hendak keluar dari kantor, saya mengecek ulang peralatannya.',
    note:'出[で]るとき (bentuk kamus) menunjukkan pengecekan dilakukan tepat SEBELUM keluar pintu, meski 確[たし]かめました berbentuk lampau.',
   },
   dialogue:{
    label:'Percakapan · Kebiasaan saat naik kereta',
    turns:[
     {speaker:'A',ja:'電車[でんしゃ]に==乗[の]るとき==、いつも何[なに]をしていますか。',translation:'Saat naik kereta, kamu biasanya ngapain?'},
     {speaker:'B',ja:'座[すわ]れた==とき==は本[ほん]を読[よ]みますが、==眠[ねむ]いとき==は音楽[おんがく]を聞[き]いています。',translation:'Kalau pas bisa duduk saya baca buku, tapi saat mengantuk saya mendengarkan musik.'},
    ],
    note:'座[すわ]れたとき (setelah berhasil duduk) dan 眠[ねむ]いとき (keadaan mengantuk).',
   },
   reading:{
    label:'Bacaan singkat · Liburan musim panas di Hokkaido',
    ja:'去年[きょねん]の夏[なつ]、北海道[ほっかいどう]へ==行[い]くとき==、空港[くうこう]でガイドブックを買[か]いました。そして、札幌[さっぽろ]に==着[つ]いたとき==、すぐにおいしいラーメンを食[た]べました。==子[こ]どものとき==からの夢[ゆめ]だったので、とてもうれしかったです。',
    translation:'Musim panas tahun lalu, saat hendak berangkat ke Hokkaido, saya membeli buku panduan di bandara. Lalu, ketika sudah tiba di Sapporo, saya langsung makan ramen enak. Karena itu impian sejak masih kecil, saya senang sekali.',
    note:'Perhatikan tiga bentuk: 行[い]くとき (sebelum terbang), 着[つ]いたとき (sesudah tiba), 子[こ]どものとき (N＋のとき).',
   },
   comparison:{
    heading:'Perbandingan · Vる＋とき vs Vた＋とき (salah pilih = beda tempat!)',
    columns:[
     {label:'V辞書形[じしょけい]＋とき',tone:'mint'},
     {label:'V-た＋とき',tone:'sky'},
    ],
    rows:[
     {aspect:'Timing kejadian',cells:['**Sebelum / tepat hendak** melakukan V','**Sesudah** melakukan / tiba di V']},
     {aspect:'Contoh klasik',ja:true,cells:['家[いえ]を==出[で]るとき==、「いってきます」と言[い]います。','家[いえ]に==帰[かえ]ったとき==、「ただいま」と言[い]います。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Nomina wajib の, kata sifat な wajib な!',
     wrong:'子[こ]どもとき、よく川[かわ]で泳[およ]ぎました。',
     right:'==子[こ]どものとき==、よく川[かわ]で泳[およ]ぎました。',
     reason:'とき adalah kata benda, jadi nomina sebelum とき wajib disambung dengan **の** (`子[こ]どものとき`), dan kata sifat な dengan **な** (`暇[ひま]なとき`).',
    },
    {
     kind:'boundary',
     badge:'Tertukar Vる＋とき vs Vた＋とき',
     wrong:'寝[ね]たとき、「おやすみなさい」と言[い]いました。',
     right:'==寝[ね]るとき==、「おやすみなさい」と言[い]いました。',
     reason:'Kita mengucapkan “selamat tidur” **sebelum** tertidur (`寝[ね]るとき`), bukan sesudah tidur (`寝[ね]たとき`)!',
    },
   ],
  },
  writing:{
   heading:'Tulis dua kalimat memakai 〜とき: satu dengan Vる＋とき (sebelum) dan satu dengan Vた＋とき atau Nのとき.',
   prompt:'Ceritakan kebiasaanmu sebelum keluar rumah, saat senggang, atau pengalaman waktu kecil.',
   starter:'（Vる / Vた / Nの）==とき==、（kejadian utama）。',
   aids:[
    {ja:'家[いえ]を出[で]るとき',meaning:'saat hendak keluar rumah'},
    {ja:'国[くに]へ帰[かえ]ったとき',meaning:'saat sudah pulang ke negara asal'},
    {ja:'暇[ひま]なとき',meaning:'saat senggang'},
    {ja:'子[こ]どものとき',meaning:'waktu masih kecil'},
    {ja:'眠[ねむ]いとき',meaning:'saat mengantuk'},
   ],
   placeholder:'Tulis kalimat acuan waktu 〜とき di sini…',
   rubric:[
    'Memakai の untuk nomina dan な untuk kata sifat な sebelum とき.',
    'Memilih V辞書形[じしょけい] (sebelum) atau V-た (sesudah) sesuai urutan waktu sebenarnya.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sebelum V',value:'V辞書形[じしょけい] + ==とき== (出[で]るとき)',isJa:true},
    {key:'Sesudah V',value:'V-た + ==とき== (着[つ]いたとき)',isJa:true},
    {key:'Sifat い / な',value:'い + とき · な + ==なとき==',isJa:true},
    {key:'Nomina',value:'N + ==のとき== (子[こ]どものとき)',isJa:true},
   ],
   exceptionTitle:'Cek “sebelum” atau “sesudah”!',
   exceptionBody:'Jangan samakan tense depan dan belakang secara otomatis: **行[い]くとき買[か]った** = beli sebelum pergi; **行[い]ったとき買[か]った** = beli sesudah sampai!',
   reminder:{ja:'寝[ね]==るとき==、電気[でんき]を消[け]します。',translation:'Saat hendak tidur, saya mematikan lampu.'},
   relatedTitle:'Keluarga waktu',
   related:[
    {ja:'〜前[まえ]に',meaning:'sebelum …'},
    {ja:'〜後[あと]で',meaning:'setelah …'},
    {ja:'〜間[あいだ]に',meaning:'selagi / sementara …'},
   ],
  },
  practiceLead:'Bedakan sambungan の/な pada nomina dan kata sifat な, serta pilih V辞書形[じしょけい] (sebelum) atau V-た (sesudah) berdasarkan urutan waktu kejadian.',
 },
};
