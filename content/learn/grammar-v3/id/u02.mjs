export default {
 G007:{
  id:'G007',
  strandLabel:'Pola Kalimat · Kata Tunjuk',
  meaning:{
   heading:'Menunjuk benda secara mandiri tanpa menyebut namanya dulu.',
   lead:'Kalau bendanya sudah kelihatan di depan mata dan kamu cukup bilang **“ini”**, **“itu”**, atau **“yang di sana”**, pakai **これ・それ・あれ**. Pilihannya ikut jarak benda dari kamu dan lawan bicara.',
   beforeAfter:{
    beforeLabel:'Menyebut nama benda lengkap',
    beforeText:'日本語[にほんご]の辞書[じしょ]です。',
    beforeIsJapanese:true,
    beforeSub:'Kamus bahasa Jepang. (Belum menunjuk bendanya)',
    afterLabel:'Tunjuk langsung dengan これ',
    afterJa:'==これ==は日本語[にほんご]の辞書[じしょ]です。',
    afterSub:'Ini adalah kamus bahasa Jepang.',
   },
   breakdownTitle:'Tiga jarak · berdiri sendiri tanpa kata benda',
   tokens:[
    {ja:'==これ==',role:'Dekat kamu',literal:'ini',focus:true},
    {ja:'==それ==',role:'Dekat lawan bicara',literal:'itu'},
    {ja:'==あれ==',role:'Jauh dari berdua',literal:'yang di sana'},
   ],
  },
  formation:{
   heading:'Langsung sambungkan dengan partikel kalimat.',
   lead:'Karena **これ・それ・あれ** sudah berfungsi sebagai kata benda mandiri, kamu bisa langsung menaruh **は**, **を**, atau **が** di belakangnya—jangan tambahkan nama benda lagi di sebelahnya.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'==これ / それ / あれ==',label:'Kata tunjuk mandiri',focus:true},
    {form:'は',label:'Partikel topik'},
    {form:'N + です',label:'Penjelasan benda'},
   ],
   workedParts:['==これ==','は','私[わたし]の傘[かさ]です。'],
   workedTranslation:'Ini payung saya.',
   tables:[
    {
     heading:'Memilih これ・それ・あれ sesuai posisi',
     headers:['Posisi benda','Kata tunjuk','Contoh','Arti'],
     rows:[
      {cells:['Dekat kamu','==これ==','==これ==はノートです。','Ini buku catatan.'],jaCols:[1,2]},
      {cells:['Dekat lawan bicara','==それ==','==それ==は何[なん]ですか。','Itu apa?'],jaCols:[1,2]},
      {cells:['Jauh dari berdua','==あれ==','==あれ==は銀行[ぎんこう]ですか。','Yang di sana itu bank?'],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'==それ==は何[なん]ですか。',translation:'Itu apa (yang di dekatmu)?'},
    {speaker:'B',ja:'==これ==はお土産[みやげ]のお菓子[かし]です。',translation:'Ini kue oleh-oleh.'},
   ],
  },
  examples:{
   heading:'Praktis saat menunjuk barang baru atau bertanya nama benda.',
   lead:'Saat A menunjuk barang di tangan B memakai **それ**, B menjawabnya dengan **これ** karena barang itu ada di dekat B sendiri.',
   sentence:{
    label:'Kalimat · Memperkenalkan barang',
    ja:'==これ==は京都[きょうと]のお土産[みやげ]です。どうぞ。',
    translation:'Ini oleh-oleh dari Kyoto. Silakan.',
    note:'Sangat sering diucapkan sambil menyodorkan barang ke lawan bicara.',
   },
   dialogue:{
    label:'Percakapan · Bertukar sudut pandang',
    turns:[
     {speaker:'A',ja:'すみません、==あれ==は何[なん]ですか。',translation:'Permisi, yang di sana itu apa?'},
     {speaker:'B',ja:'==あれ==は東京[とうきょう]タワーです。',translation:'Yang di sana itu Menara Tokyo.'},
    ],
    note:'Karena jauh dari kedua pembicara, A dan B sama-sama memakai あれ.',
   },
   reading:{
    label:'Bacaan singkat · Di toko oleh-oleh',
    ja:'==これ==は抹茶[まっちゃ]のケーキです。==それ==はイチゴのケーキです。あ、==あれ==もおいしそうですね。',
    translation:'Ini kue matcha. Itu kue stroberi. Oh, yang di sana juga kelihatannya enak, ya.',
    note:'これ・それ・あれ membuat perbandingan beberapa benda terasa ringkas dan natural.',
   },
   comparison:{
    heading:'これ・それ・あれ vs この・その・あの',
    leftLabel:'これ・それ・あれ',
    rightLabel:'この・その・あの + N',
    rows:[
     {aspect:'Bentuk',left:'**Berdiri sendiri** (langsung ketemu は / を)',right:'**Wajib** diikuti nama benda'},
     {aspect:'Contoh',left:'==これ==は本[ほん]です。',right:'==この本[ほん]==は安[やす]いです。',ja:true},
     {aspect:'Kapan dipakai',left:'Saat menanyakan atau baru menyebut bendanya',right:'Saat ingin menunjuk benda spesifik'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan ditempel ke kata benda',
     wrong:'これ本[ほん]は私[わたし]のです。',
     right:'==この本[ほん]==は私[わたし]のです。',
     reason:'これ tidak boleh langsung diikuti kata benda. Kalau mau menyebut bendanya, ganti jadi この本[ほん].',
    },
    {
     kind:'boundary',
     badge:'Bukan untuk orang',
     wrong:'あれは田中[たなか]さんです。',
     right:'==あの人[ひと]==は田中[たなか]さんです。',
     reason:'Menunjuk orang dengan これ・それ・あれ terdengar kasar—pakai あの人[ひと] atau あの方[かた].',
    },
   ],
  },
  writing:{
   heading:'Coba tunjuk benda di sekitarmu.',
   prompt:'Tulis 2 kalimat memakai これ, それ, atau あれ untuk memperkenalkan barang di dekatmu dan menanyakan barang yang jauh.',
   aids:[
    {ja:'これは',meaning:'ini'},
    {ja:'それは',meaning:'itu'},
    {ja:'あれは',meaning:'yang di sana'},
    {ja:'何[なん]ですか',meaning:'apa?'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'これ・それ・あれ langsung diikuti partikel (seperti は), tanpa nama benda di belakangnya.',
    'Tidak memakai これ・それ・あれ untuk menunjuk orang.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Dekat kamu',value:'==これ== (ini)',isJa:true},
    {key:'Dekat lawan',value:'==それ== (itu)',isJa:true},
    {key:'Jauh berdua',value:'==あれ== (yang di sana)',isJa:true},
    {key:'Tanya',value:'==どれ== (yang mana)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'**これ・それ・あれ** hanya untuk **benda** dan **berdiri sendiri**—bukan untuk orang dan tidak boleh ditempel ke kata benda.',
   reminder:{ja:'==これ==は私[わたし]の辞書[じしょ]です。',translation:'Ini kamus saya.'},
   relatedTitle:'Keluarga こ・そ・あ lainnya',
   related:[
    {ja:'この・その・あの + N',meaning:'diikuti nama benda'},
    {ja:'ここ・そこ・あそこ',meaning:'menunjuk tempat'},
    {ja:'あの人[ひと]・あの方[かた]',meaning:'menunjuk orang'},
   ],
  },
  practiceLead:'Perhatikan jarak benda dari pembicara dan pendengar, serta pastikan bentuk mandiri (これ・それ・あれ) tidak ditempel langsung ke nomina.',
 },

 G008:{
  id:'G008',
  strandLabel:'Pola Kalimat · Kata Tunjuk',
  meaning:{
   heading:'Menunjuk benda sambil langsung menyebut namanya.',
   lead:'Kalau mau bilang **“buku ini”**, **“tas itu”**, atau **“gedung di sana”**, pakai この・その・あの di depan nama bendanya. Pilihannya tinggal ikut jarak benda dari kamu dan lawan bicaramu.',
   beforeAfter:{
    beforeLabel:'Berdiri sendiri (tanpa nama benda)',
    beforeText:'これは面白[おもしろ]いです。',
    beforeIsJapanese:true,
    beforeSub:'Ini menarik. (Nama bendanya tidak disebut)',
    afterLabel:'Langsung sebut bendanya (この + N)',
    afterJa:'==この本[ほん]==は面白[おもしろ]いです。',
    afterSub:'Buku ini menarik. (Jelas benda mana yang dimaksud)',
   },
   breakdownTitle:'Tiga jarak · pilih sesuai posisi bendanya',
   tokens:[
    {ja:'この本[ほん]',role:'Dekat kamu',literal:'buku ini',focus:true},
    {ja:'その本[ほん]',role:'Dekat lawan bicara',literal:'buku itu'},
    {ja:'あの本[ほん]',role:'Jauh dari berdua',literal:'buku di sana'},
   ],
  },
  formation:{
   heading:'Taruh tepat di depan kata bendanya.',
   lead:'**Jangan selipkan の** di antara この dan kata bendanya. Begitu pasangan この + N jadi satu frasa, baru lanjutkan dengan partikel kalimat seperti は, を, atau が.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'この / その / あの',label:'Kata tunjuk',focus:true},
    {form:'N',label:'Nama benda'},
    {form:'は + keterangan',label:'Isi kalimat'},
   ],
   workedParts:['この','かばん','は新[あたら]しいです。'],
   workedTranslation:'Tas ini baru.',
   tables:[
    {
     heading:'Matriks こ・そ・あ・ど + kata benda',
     headers:['Posisi benda','Bentuk','Contoh','Arti'],
     rows:[
      {cells:['Dekat kamu','==この== + N','==この==傘[かさ]','payung ini'],jaCols:[1,2]},
      {cells:['Dekat lawan bicara','==その== + N','==その==辞書[じしょ]','kamus itu'],jaCols:[1,2]},
      {cells:['Jauh dari berdua','==あの== + N','==あの==店[みせ]','toko di sana'],jaCols:[1,2]},
      {cells:['Menanyakan yang mana','==どの== + N','==どの==本[ほん]','buku yang mana?'],jaCols:[1,2],badge:{text:'Tanya',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'==その==かばんは誰[だれ]のですか。',translation:'Tas itu punya siapa?'},
    {speaker:'B',ja:'==この==かばんは私[わたし]のです。',translation:'Tas ini punya saya.'},
   ],
  },
  examples:{
   heading:'Cara pakainya di obrolan sehari-hari.',
   lead:'Perhatikan bagaimana この・その・あの selalu menggandeng nama benda—dan langsung bertukar saat giliran bicara berpindah.',
   sentence:{
    label:'Kalimat · Menunjuk tempat jauh',
    ja:'==あの==ビルは図書館[としょかん]です。',
    translation:'Gedung yang di sana itu perpustakaan.',
    note:'Pakai あの karena gedungnya sama-sama jauh dari pembicara dan pendengar.',
   },
   dialogue:{
    label:'Percakapan · Sudut pandang ikut berganti',
    turns:[
     {speaker:'A',ja:'すみません、==その==ペンを貸[か]してください。',translation:'Permisi, boleh pinjam pena itu?'},
     {speaker:'B',ja:'==この==ペンですか。どうぞ。',translation:'Pena ini? Silakan.'},
    ],
    note:'Penanya tetap sama, tapi A menyebutnya その (dekat B), lalu B menyebutnya この (di tangannya sendiri).',
   },
   reading:{
    label:'Bacaan singkat · Membandingkan dua toko',
    ja:'==この==店[みせ]のコーヒーは安[やす]いです。でも、==あの==店[みせ]のケーキはおいしいです。',
    translation:'Kopi di toko ini murah. Tapi, kue di toko yang di sana enak.',
    note:'Frasa この店[みせ] bisa langsung disambung lagi dengan の untuk menerangkan benda lain.',
   },
   comparison:{
    heading:'Bedanya この + N dengan これ',
    leftLabel:'この・その・あの + N',
    rightLabel:'これ・それ・あれ',
    rows:[
     {aspect:'Aturan pakai',left:'**Wajib** diikuti nama benda',right:'**Berdiri sendiri** tanpa nama benda'},
     {aspect:'Contoh',left:'==この本[ほん]==は高[たか]いです。',right:'==これ==は高[たか]いです。',ja:true},
     {aspect:'Arti',left:'Buku ini mahal.',right:'Ini mahal.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Tidak bisa berdiri sendiri',
     wrong:'このは私[わたし]の本[ほん]です。',
     right:'==これ==は私[わたし]の本[ほん]です。',
     reason:'この tidak boleh langsung ketemu は. Kalau tanpa kata benda pakai これ; kalau mau pakai この, lengkapi jadi この本[ほん]は.',
    },
    {
     kind:'boundary',
     badge:'Jangan dobel の',
     wrong:'このの本[ほん]は安[やす]いです。',
     right:'==この本[ほん]==は安[やす]いです。',
     reason:'この sudah punya の di belakangnya, jadi langsung tempelkan ke kata bendanya tanpa の tambahan.',
    },
   ],
  },
  writing:{
   heading:'Sekarang giliranmu coba buat kalimat.',
   prompt:'Tunjuk satu benda di dekatmu dan satu benda yang agak jauh dalam 1–2 kalimat sederhana.',
   aids:[
    {ja:'この本[ほん]',meaning:'buku ini'},
    {ja:'あのかばん',meaning:'tas di sana'},
    {ja:'新[あたら]しい',meaning:'baru'},
    {ja:'高[たか]い',meaning:'mahal'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Setiap この/その/あの langsung diikuti nama benda.',
    'Tidak ada の tambahan di antara この/その/あの dan bendanya.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Dekat kamu',value:'==この== + N',isJa:true},
    {key:'Dekat lawan',value:'==その== + N',isJa:true},
    {key:'Jauh',value:'==あの== + N',isJa:true},
    {key:'Tanya',value:'==どの== + N',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'この・その・あの **wajib ditempel ke kata benda** dan tidak perlu の lagi (**この本[ほん]**, bukan このの本[ほん]).',
   reminder:{ja:'==この本[ほん]==は面白[おもしろ]いです。',translation:'Buku ini menarik.'},
   relatedTitle:'Keluarga こ・そ・あ lainnya',
   related:[
    {ja:'これ・それ・あれ',meaning:'benda (mandiri)'},
    {ja:'ここ・そこ・あそこ',meaning:'tempat'},
    {ja:'こちら・そちら',meaning:'arah / sopan'},
   ],
  },
  practiceLead:'Cek posisi bendanya, lalu pastikan kamu memilih この/その/あの (dengan benda) atau これ/それ/あれ (mandiri).',
 },

 G009:{
  id:'G009',
  strandLabel:'Pola Kalimat · Kata Tanya',
  meaning:{
   heading:'Menanyakan “yang mana” dari tiga pilihan atau lebih.',
   lead:'**どれ** adalah pasangan kata tanya untuk これ・それ・あれ. Dipakai saat ada **tiga benda atau lebih** dan kamu ingin tahu mana yang dimaksud—tanpa perlu mengulang nama bendanya.',
   beforeAfter:{
    beforeLabel:'Bertanya umum (apa)',
    beforeText:'あなたのかばんは何[なん]ですか。',
    beforeIsJapanese:true,
    beforeSub:'Tasmu itu apa? (Kurang pas kalau tasnya ada di depan mata)',
    afterLabel:'Pilih satu dari beberapa benda dengan どれ',
    afterJa:'あなたのかばんは==どれ==ですか。',
    afterSub:'Tasmu yang mana?',
   },
   breakdownTitle:'Bedah kalimat · topik dulu, lalu どれですか',
   tokens:[
    {ja:'あなたのかばんは',role:'Benda yang dicari',literal:'tas milikmu'},
    {ja:'==どれ==',role:'Kata tanya (3+ pilihan)',literal:'yang mana',focus:true},
    {ja:'ですか',role:'Penutup tanya sopan',literal:'?'},
   ],
  },
  formation:{
   heading:'Gunakan pola N は どれですか, atau どれが + keterangan.',
   lead:'Kalau bendanya menjadi topik, taruh **どれ** di belakang は (**N は どれですか**). Kalau どれ di awal kalimat, pasang partikel **が** (**どれが**), bukan は.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'N は',label:'Benda yang dicari'},
    {form:'==どれ==',label:'Yang mana (mandiri)',focus:true},
    {form:'ですか。',label:'Tanya sopan'},
   ],
   workedParts:['田中[たなか]さんの傘[かさ]は','==どれ==','ですか。'],
   workedTranslation:'Payung milik Tanaka yang mana?',
   tables:[
    {
     heading:'Dua pola kalimat dengan どれ',
     headers:['Pola','Contoh','Arti'],
     rows:[
      {cells:['N は ==どれ==ですか','あなたの靴[くつ]は==どれ==ですか。','Sepatumu yang mana?'],jaCols:[0,1]},
      {cells:['==どれ==が + sifat/N','==どれ==が一番[いちばん]おいしいですか。','Yang mana yang paling enak?'],jaCols:[0,1],badge:{text:'Pakai が',tone:'mint'}},
      {cells:['==どれ==を + V','==どれ==を買[か]いますか。','Kamu mau beli yang mana?'],jaCols:[0,1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'アリさんの自転車[じてんしゃ]は==どれ==ですか。',translation:'Sepedanya Ari yang mana?'},
    {speaker:'B',ja:'あの青[あお]いの（自転車[じてんしゃ]）です。',translation:'Yang biru di sana itu.'},
   ],
  },
  examples:{
   heading:'Enak dipakai saat memilih barang di toko atau rak.',
   lead:'Bayangkan ada beberapa payung di rak atau beberapa kue di etalase—**どれ** langsung menunjuk ke pilihan tersebut.',
   sentence:{
    label:'Kalimat · Mencari barang pribadi',
    ja:'すみません、佐藤[さとう]さんの傘[かさ]は==どれ==ですか。',
    translation:'Permisi, payung milik Sato yang mana?',
    note:'Sangat umum saat ada banyak payung berjajar di pintu masuk.',
   },
   dialogue:{
    label:'Percakapan · Memilih menu di toko kue',
    turns:[
     {speaker:'A',ja:'ケーキがたくさんありますね。==どれ==がおすすめですか。',translation:'Kuenya banyak sekali ya. Yang mana rekomendasinya?'},
     {speaker:'B',ja:'==これ==です。チーズケーキがとても人気[にんき]ですよ。',translation:'Yang ini. Cheesecake sangat populer lho.'},
    ],
    note:'Pertanyaan dengan どれ biasanya dijawab dengan これ・それ・あれ atau sifat spesifiknya.',
   },
   reading:{
    label:'Bacaan singkat · Memilih suvenir',
    ja:'机[つくえ]の上[うえ]にお菓子[かし]が五[いつ]つあります。==どれ==が日本[にほん]のお菓子[かし]ですか。右[みぎ]の緑[みどり]の箱[はこ]が日本[にほん]のお菓子[かし]です。',
    translation:'Di atas meja ada lima camilan. Yang mana camilan dari Jepang? Kotak hijau di sebelah kanan adalah camilan Jepang.',
    note:'Karena jumlah pilihannya lima (tiga atau lebih), どれ adalah pilihan paling tepat.',
   },
   comparison:{
    heading:'どれ (3+ pilihan) vs どちら (2 pilihan)',
    leftLabel:'どれ',
    rightLabel:'どちら / どっち',
    rows:[
     {aspect:'Jumlah pilihan',left:'**3 pilihan atau lebih**',right:'**2 pilihan saja** (A atau B)'},
     {aspect:'Contoh',left:'==どれ==が好[す]きですか。',right:'コーヒーと紅茶[こうちゃ]、==どちら==が好[す]きですか。',ja:true},
     {aspect:'Boleh diikuti N?',left:'**Tidak** (berdiri sendiri)',right:'Tidak (untuk + N pakai どの)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai どれは',
     wrong:'どれはあなたの本[ほん]ですか。',
     right:'==どれが==あなたの本[ほん]ですか。',
     reason:'Kata tanya di awal kalimat memakai **が**, bukan は. Atau balik jadi あなたの本[ほん]はどれですか.',
    },
    {
     kind:'boundary',
     badge:'Jangan tempel ke kata benda',
     wrong:'どれ本[ほん]が面白[おもしろ]いですか。',
     right:'==どの本[ほん]==が面白[おもしろ]いですか。',
     reason:'Kalau mau langsung menyebut nama bendanya, ganti どれ menjadi **どの** + N.',
    },
   ],
  },
  writing:{
   heading:'Coba buat pertanyaan “yang mana”.',
   prompt:'Tulis 2 pertanyaan menggunakan どれ: satu dengan pola N は どれですか dan satu dengan pola どれが…ですか.',
   aids:[
    {ja:'どれですか',meaning:'yang mana?'},
    {ja:'どれが',meaning:'yang mana (subjek)'},
    {ja:'かばん',meaning:'tas'},
    {ja:'おすすめ',meaning:'rekomendasi'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'どれ berdiri sendiri tanpa diikuti langsung oleh nama benda.',
    'Jika どれ berada di awal kalimat sebagai subjek, diikuti が (bukan は).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Fungsi',value:'“Yang mana” (3+ pilihan)'},
    {key:'Pola 1',value:'N は ==どれ==ですか',isJa:true},
    {key:'Pola 2',value:'==どれ==が 〜ですか',isJa:true},
    {key:'Jawab dengan',value:'これ / それ / あれ',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Pakai **どれが** (bukan どれは), jangan tempel ke kata benda, dan untuk **2 pilihan** pakailah **どちら**.',
   reminder:{ja:'あなたのかばんは==どれ==ですか。',translation:'Tasmu yang mana?'},
   relatedTitle:'Kata tanya terkait',
   related:[
    {ja:'どの + N',meaning:'N yang mana'},
    {ja:'どちら',meaning:'yang mana (dari 2)'},
    {ja:'誰[だれ]・どこ',meaning:'siapa / di mana'},
   ],
  },
  practiceLead:'Perhatikan jumlah pilihan (3+) dan cek apakah どれ berdiri sendiri dengan partikel yang tepat (は vs が).',
 },

 G010:{
  id:'G010',
  strandLabel:'Pola Kalimat · Kata Tanya',
  meaning:{
   heading:'Menanyakan “benda yang mana” sambil menyebut jenisnya.',
   lead:'**どの** adalah versi tanya dari この・その・あの. Pakai **どの + N** saat kamu ingin bertanya secara spesifik: **“buku yang mana?”**, **“orang yang mana?”**, atau **“kereta yang mana?”**.',
   beforeAfter:{
    beforeLabel:'Tanpa menyebut nama benda (どれ)',
    beforeText:'どれがあなたの本[ほん]ですか。',
    beforeIsJapanese:true,
    beforeSub:'Yang mana bukumu? (Benda disebut di belakang)',
    afterLabel:'Langsung sebut bendanya (どの + N)',
    afterJa:'==どの本[ほん]==が面白[おもしろ]いですか。',
    afterSub:'Buku yang mana yang menarik?',
   },
   breakdownTitle:'Bedah kalimat · どの + N jadi satu paket utuh',
   tokens:[
    {ja:'==どの本[ほん]==',role:'Frasa tanya (3+ pilihan)',literal:'buku yang mana',focus:true},
    {ja:'が',role:'Partikel subjek tanya',literal:'yang'},
    {ja:'面白[おもしろ]いですか',role:'Predikat tanya',literal:'menarik?'},
   ],
  },
  formation:{
   heading:'Tempelkan どの tepat di depan kata benda, tanpa の tambahan.',
   lead:'Sama seperti この・その・あの, **どの wajib diikuti kata benda**. Dan karena どの + N adalah kata tanya, ketika jadi subjek gunakan partikel **が**, bukan は.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'==どの==',label:'Kata tanya',focus:true},
    {form:'N',label:'Nama benda / orang'},
    {form:'が / を + predikatか',label:'Isi pertanyaan'},
   ],
   workedParts:['==どの==','カメラ','が安[やす]いですか。'],
   workedTranslation:'Kamera yang mana yang murah?',
   tables:[
    {
     heading:'Contoh どの + N dengan berbagai partikel',
     headers:['Partikel','Contoh pertanyaan','Arti'],
     rows:[
      {cells:['が (subjek)','==どの==人[ひと]が田中[たなか]さんですか。','Orang yang mana Pak Tanaka?'],jaCols:[1]},
      {cells:['を (objek)','==どの==本[ほん]を買[か]いますか。','Kamu membeli buku yang mana?'],jaCols:[1]},
      {cells:['に (tujuan/naik)','==どの==バスに乗[の]りますか。','Kita naik bus yang mana?'],jaCols:[1]},
      {cells:['で (tempat)','==どの==店[みせ]で買[か]いましたか。','Kamu membelinya di toko yang mana?'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'==どの==人[ひと]が新[あたら]しい先生[せんせい]ですか。',translation:'Orang yang mana guru barunya?'},
    {speaker:'B',ja:'あのめがねの人[ひと]です。',translation:'Orang yang berkacamata di sana itu.'},
   ],
  },
  examples:{
   heading:'Sangat berguna untuk menunjuk orang maupun memilih benda.',
   lead:'Berbeda dengan どれ yang hanya untuk benda, **どの + 人[ひと] / 方[かた]** bisa dipakai dengan sopan untuk menanyakan orang.',
   sentence:{
    label:'Kalimat · Menanyakan orang di foto',
    ja:'==どの==人[ひと]がリナさんのお兄[にい]さんですか。',
    translation:'Orang yang mana kakak laki-lakinya Rina?',
    note:'Kombinasi どの人[ひと] jauh lebih natural dan sopan dibanding memakai どれ untuk orang.',
   },
   dialogue:{
    label:'Percakapan · Di stasiun',
    turns:[
     {speaker:'A',ja:'すみません、新宿[しんじゅく]へ行[い]く電車[でんしゃ]は==どの==電車[でんしゃ]ですか。',translation:'Permisi, kereta yang ke Shinjuku kereta yang mana?'},
     {speaker:'B',ja:'3番線[さんばんせん]の==あの==電車[でんしゃ]ですよ。',translation:'Kereta yang di sana di peron 3.'},
    ],
    note:'Pertanyaan dengan どの + N dijawab dengan この・その・あの + N atau ciri khususnya.',
   },
   reading:{
    label:'Bacaan singkat · Memilih kamar',
    ja:'部屋[へや]が三[みっ]つあります。==どの==部屋[へや]が一番[いちばん]広[ひろ]いですか。二階[にかい]の==あの==部屋[へや]が一番[いちばん]広[ひろ]いです。',
    translation:'Ada tiga kamar. Kamar yang mana yang paling luas? Kamar yang di sana di lantai dua paling luas.',
    note:'Perhatikan konsistensi pasangan どの部屋[へや] → あの部屋[へや].',
   },
   comparison:{
    heading:'どの + N vs どれ',
    leftLabel:'どの + N',
    rightLabel:'どれ',
    rows:[
     {aspect:'Wajib ada benda?',left:'**Ya**, selalu diikuti kata benda',right:'**Tidak**, berdiri sendiri'},
     {aspect:'Untuk orang?',left:'**Bisa** (どの人[ひと] / どの方[かた])',right:'**Tidak boleh** untuk orang'},
     {aspect:'Contoh',left:'==どの==靴[くつ]が好[す]きですか。',right:'==どれ==が好[す]きですか。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai どの + は',
     wrong:'どの本[ほん]は安[やす]いですか。',
     right:'==どの本[ほん]が==安[やす]いですか。',
     reason:'Karena どの本[ほん] mengandung kata tanya, subjek kalimatnya memakai **が**, bukan は.',
    },
    {
     kind:'error',
     badge:'Tidak bisa berdiri sendiri',
     wrong:'どのがあなたの傘[かさ]ですか。',
     right:'==どれ==があなたの傘[かさ]ですか。',
     reason:'どの tidak bisa berdiri sendiri—kalau tanpa nama benda, pakai **どれ**.',
    },
   ],
  },
  writing:{
   heading:'Coba buat pertanyaan spesifik dengan どの + N.',
   prompt:'Tulis 2 pertanyaan menggunakan どの + kata benda (misalnya menanyakan buku, toko, atau orang dalam foto).',
   aids:[
    {ja:'どの本[ほん]',meaning:'buku yang mana'},
    {ja:'どの人[ひと]',meaning:'orang yang mana'},
    {ja:'どの店[みせ]',meaning:'toko yang mana'},
    {ja:'好[す]きですか',meaning:'suka?'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'どの langsung diikuti kata benda tanpa の tambahan.',
    'Memakai が (bukan は) saat どの + N menjadi subjek pertanyaan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'==どの== + N (3+ pilihan)',isJa:true},
    {key:'Subjek',value:'==どの== + N + ==が== 〜か',isJa:true},
    {key:'Untuk orang',value:'==どの==人[ひと] / ==どの==方[かた]',isJa:true},
    {key:'Jawab dengan',value:'この / その / あの + N',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'**どの** tidak bisa berdiri sendiri (pakai **どれ**), jangan ditambah **の**, dan pakai **が** bukan は saat jadi subjek.',
   reminder:{ja:'==どの本[ほん]==が面白[おもしろ]いですか。',translation:'Buku yang mana yang menarik?'},
   relatedTitle:'Pasangan terkait',
   related:[
    {ja:'どれ',meaning:'yang mana (mandiri)'},
    {ja:'この・その・あの',meaning:'ini / itu / di sana + N'},
    {ja:'どんな + N',meaning:'N yang seperti apa'},
   ],
  },
  practiceLead:'Pastikan どの selalu diikuti kata benda dan memakai partikel yang tepat (terutama が untuk subjek tanya).',
 },

 G011:{
  id:'G011',
  strandLabel:'Pola Kalimat · Kalimat Tanya',
  meaning:{
   heading:'Menawarkan dua pilihan sekaligus: “A atau B?”.',
   lead:'Saat kamu ragu antara dua kemungkinan—misalnya angka “1 atau 7?”, atau “kopi atau teh?”—cukup jejerkan dua pertanyaan singkat: **A ですか、B ですか**.',
   beforeAfter:{
    beforeLabel:'Bertanya satu-satu (Ya/Tidak)',
    beforeText:'これは「１」ですか。',
    beforeIsJapanese:true,
    beforeSub:'Apakah ini angka “1”? (Hanya cek satu kemungkinan)',
    afterLabel:'Ajukan dua pilihan sekaligus',
    afterJa:'これは「１」==ですか==、「７」==ですか==。',
    afterSub:'Ini angka “1” atau “7”?',
   },
   breakdownTitle:'Bedah kalimat · dua pilihan sejajar tanpa kata “atau”',
   tokens:[
    {ja:'これは',role:'Topik',literal:'ini'},
    {ja:'「１」==ですか==、',role:'Pilihan pertama',literal:'apakah “1”?,'},
    {ja:'「７」==ですか==。',role:'Pilihan kedua',literal:'apakah “7”?',focus:true},
   ],
  },
  formation:{
   heading:'Sejajarkan A ですか、B ですか — lalu jawab langsung pilihannya.',
   lead:'Hal yang paling sering bikin kaget pemula: **jangan jawab pakai はい atau いいえ!** Langsung sebut saja pilihan yang benar, misalnya 「７」です.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Pilihan A + ==ですか==、',label:'Kemungkinan 1',focus:true},
    {form:'Pilihan B + ==ですか==。',label:'Kemungkinan 2',focus:true},
   ],
   workedParts:['コーヒー==ですか==、','紅茶[こうちゃ]==ですか==。'],
   workedTranslation:'Kopi atau teh hitam?',
   tables:[
    {
     heading:'Pola pilihan untuk nomina, sifat, dan kata kerja',
     headers:['Jenis','Contoh pertanyaan','Contoh jawaban natural'],
     rows:[
      {cells:['Kata benda','これは本[ほん]==ですか==、雑誌[ざっし]==ですか==。','雑誌[ざっし]です。'],jaCols:[1,2]},
      {cells:['Kata sifat','明日[あした]は暇[ひま]==ですか==、忙[いそが]しい==ですか==。','暇[ひま]です。'],jaCols:[1,2]},
      {cells:['Kata kerja','行[い]きます==か==、行[い]きません==か==。','行[い]きます。'],jaCols:[1,2],badge:{text:'Verba',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'お飲[の]み物[もの]はコーヒー==ですか==、お茶[ちゃ]==ですか==。',translation:'Minumannya kopi atau teh?'},
    {speaker:'B',ja:'お茶[ちゃ]をお願[ねが]いします。',translation:'Teh saja, tolong.'},
   ],
  },
  examples:{
   heading:'Ringkas dan jelas untuk konfirmasi cepat.',
   lead:'Pola ini sangat sering terdengar di kelas, kafe, maupun saat memastikan tulisan atau jadwal yang kurang jelas.',
   sentence:{
    label:'Kalimat · Memastikan tulisan',
    ja:'それは「あ」==ですか==、「お」==ですか==。',
    translation:'Itu huruf “a” atau “o”?',
    note:'Tidak perlu menyisipkan kata “atau”—jeda koma setelah ですか pertama sudah bermakna “atau”.',
   },
   dialogue:{
    label:'Percakapan · Menentukan jadwal',
    turns:[
     {speaker:'A',ja:'会議[かいぎ]は火曜日[かようび]==ですか==、水曜日[すいようび]==ですか==。',translation:'Rapatnya hari Selasa atau Rabu?'},
     {speaker:'B',ja:'水曜日[すいようび]です。午後[ごご]二時[にじ]からです。',translation:'Hari Rabu. Mulai jam dua siang.'},
    ],
    note:'B langsung menyebut 水曜日[すいようび]です tanpa はい atau いいえ.',
   },
   reading:{
    label:'Bacaan singkat · Memesan minuman',
    ja:'店員[てんいん]：「ホット==ですか==、アイス==ですか==。」\n客[きゃく]：「アイスをお願[ねが]いします。」\n店員[てんいん]：「サイズは大[だい]==ですか==、小[しょう]==ですか==。」',
    translation:'Pelayan: “Panas atau dingin?”\nTamu: “Dingin, tolong.”\nPelayan: “Ukurannya besar atau kecil?”',
    note:'Di kafe Jepang, kamu akan mendengar pola A ですか、B ですか berkali-kali dalam satu transaksi.',
   },
   comparison:{
    heading:'Pertanyaan Ya/Tidak vs Pertanyaan Pilihan',
    leftLabel:'Satu pertanyaan (〜ですか)',
    rightLabel:'Dua pilihan (〜ですか、〜ですか)',
    rows:[
     {aspect:'Cara jawab',left:'Mulai dengan **はい** / **いいえ**',right:'**Langsung sebut pilihannya** (tanpa はい/いいえ)'},
     {aspect:'Contoh',left:'コーヒーですか。',right:'コーヒー==ですか==、お茶[ちゃ]==ですか==。',ja:true},
     {aspect:'Jawaban',left:'はい、そうです。',right:'お茶[ちゃ]です。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan jawab dengan はい',
     wrong:'はい、お茶[ちゃ]です。',
     right:'==お茶[ちゃ]です==。',
     reason:'Menjawab “Kopi atau teh?” dengan “Ya” membingungkan. Langsung sebut pilihanmu saja.',
    },
    {
     kind:'boundary',
     badge:'Lupa ですか di pilihan pertama',
     wrong:'コーヒー、お茶[ちゃ]ですか。',
     right:'コーヒー==ですか==、お茶[ちゃ]==ですか==。',
     reason:'Kedua pilihan sama-sama butuh penutup tanya (ですか … ですか) agar jelas itu pertanyaan alternatif.',
    },
   ],
  },
  writing:{
   heading:'Coba buat pertanyaan dua pilihan.',
   prompt:'Tulis 1 pertanyaan dua pilihan (misalnya minuman, hari, atau benda) dengan A ですか、B ですか beserta 1 jawaban singkatnya.',
   aids:[
    {ja:'コーヒー',meaning:'kopi'},
    {ja:'お茶[ちゃ]',meaning:'teh'},
    {ja:'土曜日[どようび]',meaning:'Sabtu'},
    {ja:'日曜日[にちようび]',meaning:'Minggu'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Kedua pilihan ditutup dengan ですか (atau ますか).',
    'Jawabannya langsung menyebut salah satu pilihan tanpa はい/いいえ.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'A ==ですか==、B ==ですか==。',isJa:true},
    {key:'Kata kerja',value:'V₁ ます==か==、V₂ ます==か==。',isJa:true},
    {key:'Cara jawab',value:'Langsung sebut A です atau B です'},
    {key:'Hindari',value:'Jangan mulai jawaban dengan はい/いいえ'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Kedua pilihan perlu **ですか** masing-masing, dan jawabannya **tidak memakai はい / いいえ**—langsung sebut yang dipilih.',
   reminder:{ja:'ホット==ですか==、アイス==ですか==。',translation:'Panas atau dingin?'},
   relatedTitle:'Pola pilihan lainnya',
   related:[
    {ja:'A と B、どちらが〜',meaning:'mana yang lebih… (dari 2)'},
    {ja:'〜か',meaning:'pertanyaan tunggal'},
    {ja:'どれ',meaning:'yang mana (3+ pilihan)'},
   ],
  },
  practiceLead:'Pastikan kedua pilihan memiliki ですか / ますか dan pilih jawaban yang langsung menyebut opsinya tanpa はい/いいえ.',
 },

 G012:{
  id:'G012',
  strandLabel:'Pola Kalimat · Kata Tunjuk Tempat',
  meaning:{
   heading:'Menunjuk dan menanyakan lokasi: di sini, di situ, di sana, di mana.',
   lead:'Untuk menunjuk **tempat**, jangan pakai これ・それ・あれ—pakai kelompok tempat: **ここ** (di sini), **そこ** (di situ), **あそこ** (di sana), dan **どこ** (di mana).',
   beforeAfter:{
    beforeLabel:'Belum menyebut lokasinya',
    beforeText:'トイレを探[さが]しています。',
    beforeIsJapanese:true,
    beforeSub:'Saya sedang mencari toilet.',
    afterLabel:'Tanya langsung dengan どこ',
    afterJa:'すみません、トイレは==どこ==ですか。',
    afterSub:'Permisi, toiletnya di mana?',
   },
   breakdownTitle:'Empat kata lokasi · ikut jarak dari pembicara',
   tokens:[
    {ja:'==ここ==',role:'Tempatmu sekarang',literal:'di sini',focus:true},
    {ja:'==そこ==',role:'Dekat lawan bicara',literal:'di situ'},
    {ja:'==あそこ==',role:'Jauh dari berdua',literal:'di sana'},
    {ja:'==どこ==',role:'Menanyakan lokasi',literal:'di mana?'},
   ],
  },
  formation:{
   heading:'Tukar posisi tempat dan nama lokasi sesuai fokus kalimat.',
   lead:'Ada dua pola utama: **ここ／そこ／あそこ は Tempat です** untuk memperkenalkan ruangan, dan **Tempat は ここ／そこ／あそこ／どこ です(か)** untuk menyebut atau menanyakan letaknya.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Tempat / Benda + は',label:'Yang dicari letaknya'},
    {form:'==ここ / そこ / あそこ / どこ==',label:'Lokasi',focus:true},
    {form:'です(か)。',label:'Penutup sopan'},
   ],
   workedParts:['駅[えき]は','==あそこ==','です。'],
   workedTranslation:'Stasiunnya di sana.',
   tables:[
    {
     heading:'Versi biasa vs versi lebih sopan (arah/lokasi)',
     headers:['Jarak','Biasa (sopan standar)','Lebih halus (resmi/tamu)','Arti'],
     rows:[
      {cells:['Dekat kamu','==ここ==','こちら','di sini / sebelah sini'],jaCols:[1,2]},
      {cells:['Dekat lawan','==そこ==','そちら','di situ / sebelah situ'],jaCols:[1,2]},
      {cells:['Jauh berdua','==あそこ==','あちら','di sana / sebelah sana'],jaCols:[1,2]},
      {cells:['Tanya','==どこ==','どちら','di mana? / sebelah mana?'],jaCols:[1,2],badge:{text:'Halus',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'食堂[しょくどう]は==どこ==ですか。',translation:'Kantinnya di mana?'},
    {speaker:'B',ja:'==あそこ==です。階段[かいだん]の隣[となり]です。',translation:'Di sana. Di sebelah tangga.'},
   ],
  },
  examples:{
   heading:'Wajib kuasai untuk menanyakan arah dan ruangan.',
   lead:'Menariknya, **どこ** (atau lebih sopan **どちら**) juga sering dipakai menanyakan asal negara, sekolah, atau perusahaan seseorang.',
   sentence:{
    label:'Kalimat · Memperkenalkan ruangan',
    ja:'==ここ==は日本語[にほんご]の教室[きょうしつ]です。',
    translation:'Di sini adalah kelas bahasa Jepang.',
    note:'Pakai ここ sebagai topik saat kamu sedang berdiri di dalam tempat tersebut.',
   },
   dialogue:{
    label:'Percakapan · Menanyakan lokasi di gedung',
    turns:[
     {speaker:'A',ja:'すみません、エレベーターは==どこ==ですか。',translation:'Permisi, liftnya di mana ya?'},
     {speaker:'B',ja:'==あそこ==ですよ。受付[うけつけ]の前[まえ]です。',translation:'Di sana. Tepat di depan meja resepsionis.'},
    ],
    note:'Jika sedang melayani tamu atau berbicara sangat sopan, ganti どこ → どちら dan あそこ → あちら.',
   },
   reading:{
    label:'Bacaan singkat · Tur kantor baru',
    ja:'==ここ==は会議室[かいぎしつ]です。==そこ==はコピー室[しつ]です。そして、==あそこ==が私[わたし]たちのオフィスです。',
    translation:'Di sini ruang rapat. Di situ ruang fotokopi. Lalu di sana itu kantor kami.',
    note:'Urutan ここ → そこ → あそこ mengikuti jarak ruangan dari tempat pembicara berdiri.',
   },
   comparison:{
    heading:'ここ・そこ・あそこ (tempat) vs これ・それ・あれ (benda)',
    leftLabel:'ここ・そこ・あそこ・どこ',
    rightLabel:'これ・それ・あれ・どれ',
    rows:[
     {aspect:'Yang ditunjuk',left:'**Tempat / lokasi**',right:'**Benda**'},
     {aspect:'Contoh',left:'トイレは==どこ==ですか。',right:'かばんは==どれ==ですか。',ja:true},
     {aspect:'Kesalahan umum',left:'Jangan pakai これ untuk ruangan',right:'Jangan pakai ここ untuk barang'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Salah seri kata tunjuk',
     wrong:'これは図書館[としょかん]です。',
     right:'==ここ==は図書館[としょかん]です。',
     reason:'Saat menunjuk tempat tempat kamu berada, gunakan **ここ**, bukan これ (yang khusus untuk benda).',
    },
    {
     kind:'boundary',
     badge:'Jangan tambah に sebelum です',
     wrong:'トイレはどこにですか。',
     right:'トイレは==どこ==ですか。',
     reason:'Dalam pola N は どこですか, tidak perlu menyelipkan partikel に sebelum です.',
    },
   ],
  },
  writing:{
   heading:'Coba jelaskan letak dua tempat di sekitarmu.',
   prompt:'Tulis 1 pertanyaan menanyakan lokasi dengan どこ dan 1 jawaban memakai ここ, そこ, atau あそこ.',
   aids:[
    {ja:'ここは',meaning:'di sini'},
    {ja:'あそこです',meaning:'di sana'},
    {ja:'どこですか',meaning:'di mana?'},
    {ja:'トイレ・駅[えき]',meaning:'toilet / stasiun'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Memakai seri ここ・そこ・あそこ・どこ (bukan これ・それ・あれ) untuk lokasi.',
    'Tidak menyelipkan に sebelum です pada pola N は どこですか.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Di sini',value:'==ここ== (halus: こちら)',isJa:true},
    {key:'Di situ',value:'==そこ== (halus: そちら)',isJa:true},
    {key:'Di sana',value:'==あそこ== (halus: あちら)',isJa:true},
    {key:'Di mana',value:'==どこ== (halus: どちら)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan tambahkan **に** sebelum です (**トイレはどこですか**, bukan どこにですか), dan bedakan dari これ yang khusus untuk benda.',
   reminder:{ja:'すみません、トイレは==どこ==ですか。',translation:'Permisi, toiletnya di mana?'},
   relatedTitle:'Keluarga こ・そ・あ lainnya',
   related:[
    {ja:'こちら・どちら',meaning:'versi lebih sopan'},
    {ja:'これ・それ・あれ',meaning:'menunjuk benda'},
    {ja:'N に あります',meaning:'ada di tempat N'},
   ],
  },
  practiceLead:'Pilih kata lokasi (ここ・そこ・あそこ・どこ) sesuai jarak dan pastikan tidak menambahkan に sebelum です.',
 },
};
