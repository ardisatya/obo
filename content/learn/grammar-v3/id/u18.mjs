export default {
 G115:{
  id:'G115',
  strandLabel:'Perbandingan · Lebih Dari (より)',
  meaning:{
   heading:'Membandingkan dua hal dengan A は B より Kata Sifat.',
   lead:'Di bahasa Jepang, tidak ada akhiran “-er” atau kata “lebih” yang wajib—cukup taruh **より** tepat di belakang pembandingnya (**B より** = “daripada B”)! Kalimatnya jadi super bersih: **新幹線[しんかんせん]はバスより速[はや]いです** (“Shinkansen lebih cepat daripada bus”).',
   beforeAfter:{
    beforeLabel:'Mendeskripsikan satu hal saja',
    beforeText:'新幹線[しんかんせん]は速[はや]いです。',
    beforeIsJapanese:true,
    beforeSub:'Shinkansen itu cepat.',
    afterLabel:'Bandingkan dengan B より',
    afterJa:'新幹線[しんかんせん]はバス==より==速[はや]いです。',
    afterSub:'Shinkansen lebih cepat daripada bus.',
   },
   breakdownTitle:'Bedah kalimat · topik (A は) + pembanding (B より) + sifat',
   tokens:[
    {ja:'今日[きょう]は',role:'Yang dibandingkan (A)',literal:'hari ini'},
    {ja:'昨日[きのう]==より==',role:'Patokan pembanding (B)',literal:'daripada kemarin',focus:true},
    {ja:'涼[すず]しいです',role:'Kata sifat',literal:'lebih sejuk'},
   ],
  },
  formation:{
   heading:'Letakkan より tepat setelah hal yang menjadi pembanding.',
   lead:'Perhatikan posisi **より**: ia selalu menempel tepat di belakang **B** (hal yang dijadikan patokan pembanding). Kamu juga boleh menambahkan **ずっと** (“jauh lebih”) atau **少[すこ]し** (“sedikit lebih”) sebelum kata sifatnya!',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'A + は',label:'Hal yang “lebih …”'},
    {form:'B + ==より==',label:'“Daripada B”',focus:true},
    {form:'(ずっと) Kata sifat です',label:'Sifat perbandingannya'},
   ],
   workedParts:['東京[とうきょう]は','大阪[おおさか]==より==','人[ひと]が多[おお]いです。'],
   workedTranslation:'Tokyo punya lebih banyak penduduk daripada Osaka.',
   tables:[
    {
     heading:'Contoh perbandingan A は B より di berbagai topik',
     headers:['Topik','Contoh kalimat','Arti'],
     rows:[
      {cells:['Cuaca','今日[きょう]は昨日[きのう]==より==温[あたた]かいです。','Hari ini lebih hangat daripada kemarin.'],jaCols:[1]},
      {cells:['Jauh lebih (ずっと)','飛行機[ひこうき]は電車[でんしゃ]==より==ずっと速[はや]いです。','Pesawat jauh lebih cepat daripada kereta.'],jaCols:[1],badge:{text:'Penekanan',tone:'mint'}},
      {cells:['Negatif (ほど〜ない)','今年[ことし]の冬[ふゆ]は去年[きょねん]==ほど==寒[さむ]くないです。','Musim dingin tahun ini tidak sedingin tahun lalu.'],jaCols:[1],badge:{text:'Bonus',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'中国語[ちゅうごくご]は日本語[にほんご]==より==難[むずか]しいですか。',translation:'Apakah bahasa Mandarin lebih sulit daripada bahasa Jepang?'},
    {speaker:'B',ja:'発音[はつおん]は日本語[にほんご]==より==難[むずか]しいと思[おも]います。',translation:'Menurut saya pelafalannya lebih sulit daripada bahasa Jepang.'},
   ],
  },
  examples:{
   heading:'Cara paling lugas membandingkan cuaca, harga, ukuran, dan pengalaman.',
   lead:'Ingat urutan maknanya: **A は B より Sifat** selalu berarti **A-lah yang lebih menonjol sifatnya**, sedangkan B berada di bawahnya!',
   sentence:{
    label:'Kalimat · Membandingkan harga',
    ja:'この店[みせ]はあの店[みせ]==より==安[やす]いです。',
    translation:'Toko ini lebih murah daripada toko di sana.',
    note:'この店[みせ] (A) lebih murah dibandingkan あの店[みせ] (B).',
   },
   dialogue:{
    label:'Percakapan · Membandingkan kota',
    turns:[
     {speaker:'A',ja:'北海道[ほっかいどう]は東京[とうきょう]==より==涼[すず]しいですか。',translation:'Apakah Hokkaido lebih sejuk daripada Tokyo?'},
     {speaker:'B',ja:'はい、夏[なつ]は東京[とうきょう]==より==ずっと涼[すず]しいですよ。',translation:'Ya, di musim panas jauh lebih sejuk daripada Tokyo lho.'},
    ],
    note:'Menambahkan ずっと tepat sebelum kata sifat memperjelas bahwa selisihnya besar.',
   },
   reading:{
    label:'Bacaan singkat · Membandingkan rumah lama dan baru',
    ja:'新[あたら]しいアパートは前[まえ]の部屋[へや]==より==少[すこ]し狭[せま]いです。でも、駅[えき]に近[ちか]いですから、前[まえ]==より==ずっと便利[べんり]です。家賃[やちん]も前[まえ]==より==安[やす]いです。',
    translation:'Apartemen baru sedikit lebih sempit daripada kamar sebelumnya. Tapi karena dekat stasiun, jauh lebih praktis daripada sebelumnya. Uang sewanya juga lebih murah daripada sebelumnya.',
    note:'Perhatikan variasi 少[すこ]し (sedikit lebih) dan ずっと (jauh lebih) bersama より.',
   },
   comparison:{
    heading:'A は B より Sifat vs B より A のほうが Sifat',
    leftLabel:'A は B より Sifat',
    rightLabel:'B より A のほうが Sifat',
    rows:[
     {aspect:'Hal yang lebih unggul',left:'**A** (yang bertanda は)',right:'**A** (yang bertanda のほうが)'},
     {aspect:'Contoh',left:'犬[いぬ]は猫[ねこ]==より==大[おお]きいです。',right:'猫[ねこ]==より==犬[いぬ]==のほうが==大[おお]きいです。',ja:true},
     {aspect:'Kapan dipakai?',left:'Pernyataan perbandingan umum',right:'Menekankan pilihan (terutama menjawab どちらが)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'A dan B tertukar posisi',
     wrong:'バスは新幹線[しんかんせん]より速[はや]いです。',
     right:'新幹線[しんかんせん]はバス==より==速[はや]いです。',
     reason:'Yang bertanda **は** adalah yang **lebih** cepat/besar/mahal; yang bertanda **より** adalah pembandingnya (“daripada …”).',
    },
    {
     kind:'boundary',
     badge:'Jangan taruh より setelah は',
     wrong:'夏[なつ]より冬[ふゆ]は寒[さむ]いです。',
     right:'冬[ふゆ]は夏[なつ]==より==寒[さむ]いです。',
     reason:'Urutan standar paling aman di N5 adalah **A は B より Kata Sifat** (atau B より A のほうが).',
    },
   ],
  },
  writing:{
   heading:'Coba bandingkan dua hal di sekitarmu dengan A は B より.',
   prompt:'Tulis 2 kalimat perbandingan memakai A は B より + Kata Sifat (misalnya tentang cuaca, kota, atau transportasi).',
   aids:[
    {ja:'〜は〜より',meaning:'… lebih … daripada …'},
    {ja:'ずっと',meaning:'jauh lebih'},
    {ja:'速[はや]い・安[やす]い',meaning:'cepat / murah'},
    {ja:'暑[あつ]い・寒[さむ]い',meaning:'panas / dingin'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menaruh hal yang “lebih …” sebelum は dan pembandingnya tepat sebelum より.',
    'Menggunakan kata sifat い/な dengan penutup です secara tepat.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola dasar',value:'A は B ==より== Kata Sifat です',isJa:true},
    {key:'Jauh lebih',value:'A は B ==より== ずっと Kata Sifat です',isJa:true},
    {key:'Sedikit lebih',value:'A は B ==より== 少[すこ]し Kata Sifat です',isJa:true},
    {key:'Arti より',value:'“Daripada B” (selalu menempel di B)'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu cek posisinya: **A は** yang menang (lebih …), sedangkan **B より** adalah patokan pembanding (“daripada B”).',
   reminder:{ja:'新幹線[しんかんせん]はバス==より==速[はや]いです。',translation:'Shinkansen lebih cepat daripada bus.'},
   relatedTitle:'Trio perbandingan Unit 18',
   related:[
    {ja:'A と B とどちらが〜',meaning:'antara A dan B mana yang lebih …?'},
    {ja:'〜が一番[いちばん]〜',meaning:'yang paling … (3+ pilihan)'},
    {ja:'A のほうが〜',meaning:'A lebih … (menjawab どちらが)'},
   ],
  },
  practiceLead:'Pastikan hal yang lebih unggul ditempatkan sebagai topik (A は) dan pembandingnya tepat di depan より (B より).',
 },

 G116:{
  id:'G116',
  strandLabel:'Perbandingan · Memilih Di Antara Dua',
  meaning:{
   heading:'Menanyakan “Antara A dan B, mana yang lebih …?” dengan A と B とどちらが〜.',
   lead:'Ketika kamu punya tepat **dua pilihan**—misalnya kopi vs teh, atau musim panas vs musim dingin—tanyakan dengan **A と B とどちらが Sifat ですか**! Dan cara menjawabnya punya pasangan tetap yang wajib kamu hafal: **A のほうが Sifat です** (“A lebih …”).',
   beforeAfter:{
    beforeLabel:'Bertanya tentang satu hal saja',
    beforeText:'コーヒーが好[す]きですか。',
    beforeIsJapanese:true,
    beforeSub:'Apakah kamu suka kopi?',
    afterLabel:'Bertanya pilihan di antara dua (A と B とどちらが)',
    afterJa:'コーヒー==と==紅茶[こうちゃ]==とどちらが==好[す]きですか。',
    afterSub:'Antara kopi dan teh hitam, mana yang lebih kamu suka?',
   },
   breakdownTitle:'Bedah pasangannya · tanya pakai どちらが, jawab pakai のほうが',
   tokens:[
    {ja:'A ==と== B ==と==',role:'Dua pilihan',literal:'antara A dan B',focus:true},
    {ja:'==どちらが==',role:'“Mana yang lebih”',literal:'yang mana (dari 2)',focus:true},
    {ja:'A ==のほうが==…',role:'Pasangan jawaban',literal:'lebih (pihak A)',focus:true},
   ],
  },
  formation:{
   heading:'Bertanya dengan どちらが dan menjawab dengan のほうが.',
   lead:'Dalam percakapan santai, **どちら** sering jadi **どっち**, dan **と** kedua kadang tidak diucapkan (**A と B、どっちが好[す]き？**). Tapi di bahasa sopan & ujian N5, bentuk lengkapnya adalah **A と B とどちらが〜ですか**! Kalau dua-duanya sama-sama suka, jawab **どちらも好[す]きです**.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'A ==と== B ==と==',label:'Dua pilihan yang dibandingkan',focus:true},
    {form:'==どちらが==',label:'Mana yang lebih (khusus 2 pilihan)',focus:true},
    {form:'Kata sifat ですか。',label:'Sifat yang ditanyakan'},
   ],
   workedParts:['夏[なつ]==と==冬[ふゆ]==と==','==どちらが==','好[す]きですか。'],
   workedTranslation:'Antara musim panas dan musim dingin, mana yang lebih kamu suka?',
   tables:[
    {
     heading:'Pola tanya-jawab lengkap untuk dua pilihan',
     headers:['Jenis','Contoh kalimat','Arti'],
     rows:[
      {cells:['Pertanyaan sopan','犬[いぬ]==と==猫[ねこ]==とどちらが==好[す]きですか。','Antara anjing dan kucing, mana yang lebih kamu suka?'],jaCols:[1]},
      {cells:['Memilih satu (のほうが)','猫[ねこ]==のほうが==好[す]きです。','Saya lebih suka kucing.'],jaCols:[1],badge:{text:'Wajib hafal!',tone:'mint'}},
      {cells:['Memilih keduanya','==どちらも==好[す]きです。','Dua-duanya saya suka.'],jaCols:[1],badge:{text:'Keduanya',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'肉[にく]==と==魚[さかな]==とどちらが==好[す]きですか。',translation:'Antara daging dan ikan, mana yang lebih kamu suka?'},
    {speaker:'B',ja:'魚[さかな]==のほうが==好[す]きです。',translation:'Saya lebih suka ikan.'},
   ],
  },
  examples:{
   heading:'Dipakai untuk segala jenis pilihan dua benda, dua tempat, dua musim, hingga dua orang.',
   lead:'Uniknya, **どちら** boleh dipakai untuk benda, tempat, makanan, maupun orang—bahkan menanyakan “Antara kakakmu dan kamu, siapa yang lebih tinggi?” tetap memakai **どちらが背[せ]が高[たか]いですか**!',
   sentence:{
    label:'Kalimat · Memilih rute transportasi',
    ja:'電車[でんしゃ]==と==バス==とどちらが==早[はや]いですか。',
    translation:'Antara kereta dan bus, mana yang lebih cepat?',
    note:'Jawabannya: 電車[でんしゃ]のほうが早[はや]いです (“Kereta lebih cepat”).',
   },
   dialogue:{
    label:'Percakapan · Memilih menu minuman',
    turns:[
     {speaker:'A',ja:'温[あたた]かいコーヒー==と==冷[つめ]たいコーヒー==とどちらが==いいですか。',translation:'Antara kopi panas dan kopi dingin, mana yang lebih kamu mau?'},
     {speaker:'B',ja:'今日[きょう]は寒[さむ]いですから、温[あたた]かいコーヒー==のほうが==いいです。',translation:'Karena hari ini dingin, kopi panas lebih enak.'},
    ],
    note:'〜のほうがいいです (“lebih bagus / lebih pilih …”) adalah jawaban paling natural saat ditawari dua opsi.',
   },
   reading:{
    label:'Bacaan singkat · Diskusi tempat liburan',
    ja:'A：「今度[こんど]の旅行[りょこう]、海[うみ]==と==山[やま]==とどちらが==いいですか。」\nB：「うーん、私[わたし]は海[うみ]==のほうが==好[す]きです。泳[およ]ぎたいですから。」\nA：「いいですね！じゃあ、海[うみ]にしましょう。」',
    translation:'A: “Untuk liburan nanti, antara pantai dan gunung mana yang lebih bagus?”\nB: “Hmm, saya lebih suka pantai. Soalnya ingin berenang.”\nA: “Bagus! Kalau begitu ayo pilih pantai.”',
    note:'Lihat alur super alami: tanya pakai どちらが → jawab pakai のほうが → kunci pilihan pakai にしましょう!',
   },
   comparison:{
    heading:'2 pilihan (どちらが) vs 3 pilihan atau lebih (どれが / どこが / だれが)',
    leftLabel:'Tepat 2 pilihan',
    rightLabel:'3 pilihan atau lebih',
    rows:[
     {aspect:'Kata tanya',left:'**どちらが** (santai: どっちが)',right:'**どれが / 何[なに]が / どこが / だれが**'},
     {aspect:'Jawaban',left:'A **のほうが** 〜です',right:'A **が一番[いちばん]** 〜です'},
     {aspect:'Contoh',left:'赤[あか]==と==青[あお]==とどちらが==いいですか。',right:'この中[なか]で==どれが一番[いちばん]==いいですか。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'2 pilihan tidak pakai どれが',
     wrong:'犬[いぬ]と猫[ねこ]とどれが好[す]きですか。',
     right:'犬[いぬ]と猫[ねこ]と==どちらが==好[す]きですか。',
     reason:'Saat membandingkan tepat **dua pilihan**, bahasa Jepang wajib memakai **どちらが**, bukan どれが.',
    },
    {
     kind:'error',
     badge:'Lupa の sebelum ほうが',
     wrong:'魚[さかな]ほうが好[す]きです。',
     right:'魚[さかな]==のほうが==好[す]きです。',
     reason:'Setelah nomina, wajib menyertakan **の** sebelum ほうが (**魚[さかな]のほうが**).',
    },
   ],
  },
  writing:{
   heading:'Coba buat satu pasang tanya–jawab dua pilihan memakai どちらが dan のほうが.',
   prompt:'Tulis 2 pertanyaan dengan A と B とどちらが〜ですか beserta jawaban memakai A のほうが〜です.',
   aids:[
    {ja:'〜と〜とどちらが',meaning:'antara … dan … mana yang lebih'},
    {ja:'〜のほうが',meaning:'… lebih …'},
    {ja:'どちらも',meaning:'kedua-duanya'},
    {ja:'好[す]きです・いいです',meaning:'suka / bagus'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Memakai どちらが (bukan どれが) untuk membandingkan tepat dua opsi.',
    'Menjawab dengan N + のほうが (menyertakan の sebelum ほうが).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pertanyaan',value:'A ==と== B ==とどちらが== Sifat ですか',isJa:true},
    {key:'Jawab 1 opsi',value:'A ==のほうが== Sifat です',isJa:true},
    {key:'Jawab keduanya',value:'==どちらも== Sifat です',isJa:true},
    {key:'Versi santai',value:'A と B、==どっちが==〜？',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Khusus **2 pilihan** selalu pakai **どちらが** (jangan どれが), dan pastikan ada **の** di **N のほうが**!',
   reminder:{ja:'コーヒー==と==紅茶[こうちゃ]==とどちらが==好[す]きですか。',translation:'Antara kopi dan teh hitam, mana yang lebih kamu suka?'},
   relatedTitle:'Trio perbandingan Unit 18',
   related:[
    {ja:'A は B より〜',meaning:'A lebih … daripada B'},
    {ja:'〜が一番[いちばん]〜',meaning:'yang paling … (3+ opsi)'},
    {ja:'N にします',meaning:'mengunci pilihan N'},
   ],
  },
  practiceLead:'Gunakan A と B とどちらが〜ですか khusus untuk 2 pilihan, dan jawab dengan A のほうが〜です atau どちらも.',
 },

 G117:{
  id:'G117',
  strandLabel:'Perbandingan · Yang Paling (一番[いちばん])',
  meaning:{
   heading:'Menyatakan tingkat tertinggi “yang paling …” dalam kelompok dengan 〜が一番[いちばん]〜.',
   lead:'Kalau pilihannya **tiga atau lebih** (seperti semua musim, seluruh kelas, atau semua makanan Jepang), gunakan **一番[いちばん]** (“nomor satu / paling”)! Cukup sebut kelompoknya dengan **で**, lalu tunjuk juaranya dengan **が一番[いちばん]**: **日本[にほん]料理[りょうり]で、すしが一番[いちばん]好[す]きです**.',
   beforeAfter:{
    beforeLabel:'Membandingkan 2 hal saja',
    beforeText:'秋[あき]は夏[なつ]より涼[すず]しいです。',
    beforeIsJapanese:true,
    beforeSub:'Musim gugur lebih sejuk daripada musim panas.',
    afterLabel:'Menunjuk juara dari kelompok (一番[いちばん])',
    afterJa:'一年[いちねん]で秋[あき]==が一番[いちばん]==好[す]きです。',
    afterSub:'Dalam setahun, saya paling suka musim gugur.',
   },
   breakdownTitle:'Bedah kalimat · kelompok (で) + juara (が) + 一番[いちばん] + sifat',
   tokens:[
    {ja:'スポーツ==の中[なか]で==',role:'Kelompok (3+)',literal:'di antara olahraga'},
    {ja:'サッカー==が==',role:'Yang paling unggul',literal:'sepak bola',focus:true},
    {ja:'==一番[いちばん]==好[す]きです',role:'“Paling …”',literal:'paling suka',focus:true},
   ],
  },
  formation:{
   heading:'Kelompok (の中[なか]で / で) + Juara + が + 一番[いちばん] + Kata Sifat.',
   lead:'Pilih kata tanya sesuai jenis juaranya saat bertanya “Mana/siapa/kapan yang paling …?”: benda → **何[なに]が / どれが**, orang → **だれが**, tempat → **どこが**, waktu → **いつが** + **一番[いちばん]**!',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Kelompok + (の中[なか])==で==',label:'Cakupan (3+ pilihan)'},
    {form:'Juara / Kata tanya + ==が==',label:'Yang terpilih (wajib が)',focus:true},
    {form:'==一番[いちばん]== + Kata sifat',label:'“Paling …”',focus:true},
   ],
   workedParts:['日本[にほん]==で==','富士山[ふじさん]==が==','==一番[いちばん]==高[たか]いです。'],
   workedTranslation:'Di Jepang, Gunung Fuji yang paling tinggi.',
   tables:[
    {
     heading:'Kata tanya + 一番[いちばん] sesuai kategori',
     headers:['Kategori','Pertanyaan','Contoh jawaban'],
     rows:[
      {cells:['Benda / menu','日本[にほん]料理[りょうり]で==何[なに]が一番[いちばん]==好[す]きですか。','ラーメン==が一番[いちばん]==好[す]きです。'],jaCols:[1,2],badge:{text:'Favorit',tone:'mint'}},
      {cells:['Orang','クラスで==だれが一番[いちばん]==背[せ]が高[たか]いですか。','トムさん==が一番[いちばん]==高[たか]いです。'],jaCols:[1,2]},
      {cells:['Waktu','一年[いちねん]で==いつが一番[いちばん]==寒[さむ]いですか。','二月[にがつ]==が一番[いちばん]==寒[さむ]いです。'],jaCols:[1,2]},
      {cells:['Tempat','日本[にほん]で==どこが一番[いちばん]==きれいでしたか。','京都[きょうと]==が一番[いちばん]==きれいでした。'],jaCols:[1,2],badge:{text:'Tempat',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'果物[くだもの]の中[なか]で==何[なに]が一番[いちばん]==好[す]きですか。',translation:'Di antara buah-buahan, apa yang paling kamu suka?'},
    {speaker:'B',ja:'いちご==が一番[いちばん]==好[す]きです。',translation:'Saya paling suka stroberi.'},
   ],
  },
  examples:{
   heading:'Ungkapan favorit untuk topik perkenalan diri, wisata, dan selera pribadi.',
   lead:'Cakupan kelompoknya selalu ditandai **で** (atau **の中[なか]で** = “di antara …”): **世界[せかい]で** (di dunia), **クラスで** (di kelas), **家族[かぞく]の中[なか]で** (di antara anggota keluarga).',
   sentence:{
    label:'Kalimat · Geografi / fakta terkenal',
    ja:'世界[せかい]でエベレスト==が一番[いちばん]==高[たか]い山[やま]です。',
    translation:'Di dunia, Everest adalah gunung yang paling tinggi.',
    note:'一番[いちばん] juga bisa langsung menerangkan frasa kata sifat + nomina (一番[いちばん]高[たか]い山[やま]).',
   },
   dialogue:{
    label:'Percakapan · Mengobrol tentang musim favorit',
    turns:[
     {speaker:'A',ja:'季節[きせつ]の中[なか]で==いつが一番[いちばん]==好[す]きですか。',translation:'Di antara musim-musim, kapan yang paling kamu suka?'},
     {speaker:'B',ja:'私[わたし]は春[はる]==が一番[いちばん]==好[す]きです。桜[さくら]がきれいですから。',translation:'Saya paling suka musim semi. Soalnya bunga sakuranya indah.'},
    ],
    note:'Menambahkan alasan singkat dengan から setelah jawaban 一番[いちばん] membuat obrolan langsung mengalir.',
   },
   reading:{
    label:'Bacaan singkat · Kenangan perjalanan ke Jepang',
    ja:'先月[せんげつ]、日本[にほん]のいろいろな町[まち]へ行[い]きました。東京[とうきょう]も大阪[おおさか]も楽[たの]しかったです。でも、私[わたし]は奈良[なら]==が一番[いちばん]==好[す]きでした。公園[こうえん]の鹿[しか]がとてもかわいかったです。',
    translation:'Bulan lalu saya mengunjungi berbagai kota di Jepang. Tokyo maupun Osaka menyenangkan. Tapi saya paling menyukai Nara. Rusa-rusa di tamannya sangat lucu.',
    note:'Perhatikan bentuk lampaunya tinggal mengubah kata sifat di akhir (好[す]きでした), sedangkan 一番[いちばん] tidak berubah.',
   },
   comparison:{
    heading:'のほうが (2 pilihan) vs 一番[いちばん] (3 pilihan atau lebih)',
    leftLabel:'〜のほうが (2 hal)',
    rightLabel:'〜が一番[いちばん] (3+ hal)',
    rows:[
     {aspect:'Jumlah opsi',left:'Tepat **2 pilihan**',right:'**3 pilihan atau lebih** (kelompok)'},
     {aspect:'Kata tanya',left:'**どちらが**',right:'**何[なに]が / どれが / だれが / どこが / いつが**'},
     {aspect:'Contoh',left:'犬[いぬ]==のほうが==好[す]きです。',right:'動物[どうぶつ]で犬[いぬ]==が一番[いちばん]==好[す]きです。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Tanda kelompok pakai で, bukan に',
     wrong:'クラスに彼[かれ]が一番[いちばん]早[はや]いです。',
     right:'クラス==で==彼[かれ]が一番[いちばん]早[はや]いです。',
     reason:'Cakupan kelompok tempat perbandingan dilakukan wajib memakai **で** (atau の中[なか]で), bukan に.',
    },
    {
     kind:'error',
     badge:'Kata tanya + 一番 wajib pakai が, bukan は',
     wrong:'スポーツで何[なに]は一番[いちばん]好[す]きですか。',
     right:'スポーツで==何[なに]が一番[いちばん]==好[す]きですか。',
     reason:'Kata tanya (何[なに], だれ, どこ, いつ) tidak boleh diikuti は—wajib memakai **が** (**何[なに]が一番[いちばん]**).',
    },
   ],
  },
  writing:{
   heading:'Coba sebutkan dua hal yang paling kamu sukai dengan 一番[いちばん].',
   prompt:'Tulis 2 kalimat memakai Kelompok で + X が一番[いちばん]〜 (tentang makanan, musim, tempat, atau film).',
   aids:[
    {ja:'〜の中[なか]で',meaning:'di antara …'},
    {ja:'〜が一番[いちばん]好[す]きです',meaning:'paling suka …'},
    {ja:'一年[いちねん]で',meaning:'dalam setahun'},
    {ja:'一番[いちばん]有名[ゆうめい]です',meaning:'paling terkenal'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menandai kelompok pembanding dengan で (atau の中[なか]で), bukan に.',
    'Menandai hal yang paling unggul dengan が tepat sebelum 一番[いちばん].',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'Kelompok ==で== X ==が一番[いちばん]== Sifat です',isJa:true},
    {key:'Tanya benda',value:'==何[なに]が== / ==どれが一番[いちばん]==〜ですか',isJa:true},
    {key:'Tanya orang/tempat',value:'==だれが== / ==どこが一番[いちばん]==〜ですか',isJa:true},
    {key:'Sebelum nomina',value:'==一番[いちばん]==好[す]きな N / 高[たか]い山[やま]',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Kelompok selalu memakai **で** (atau の中[なか]で), dan kata tanya sebelum 一番[いちばん] wajib memakai **が** (bukan は).',
   reminder:{ja:'日本[にほん]料理[りょうり]で、すし==が一番[いちばん]==好[す]きです。',translation:'Di antara masakan Jepang, saya paling suka sushi.'},
   relatedTitle:'Trio perbandingan Unit 18',
   related:[
    {ja:'A は B より〜',meaning:'A lebih … daripada B'},
    {ja:'A と B とどちらが〜',meaning:'antara 2 opsi mana yang lebih …?'},
    {ja:'い-adj くなる / な-adj になる',meaning:'berubah menjadi lebih …'},
   ],
  },
  practiceLead:'Gunakan で (atau の中[なか]で) untuk menandai kelompok dan が tepat sebelum 一番[いちばん] untuk menunjuk yang tertinggi.',
 },

 G118:{
  id:'G118',
  strandLabel:'Perubahan Keadaan · Kata Sifat い + くなる',
  meaning:{
   heading:'Menyatakan perubahan keadaan (“menjadi …”) dengan い-adj くなります.',
   lead:'Cuaca yang tadinya dingin mulai hangat, atau kamar yang tadinya terang menjadi gelap—semua perubahan alami ini dinyatakan dengan mengubah ujung **kata sifat い** menjadi **くなります** (**温[あたた]かい → 温[あたた]かくなります** = menjadi hangat)!',
   beforeAfter:{
    beforeLabel:'Keadaan statis sekarang',
    beforeText:'部屋[へや]が暗[くら]いです。',
    beforeIsJapanese:true,
    beforeSub:'Kamarnya gelap.',
    afterLabel:'Perubahan keadaan (い → くなります)',
    afterJa:'部屋[へや]が==暗[くら]くなりました==。',
    afterSub:'Kamarnya menjadi gelap.',
   },
   breakdownTitle:'Bedah bentuk · い-adj (い → く) + なります / なりました',
   tokens:[
    {ja:'最近[さいきん]、',role:'Rentang waktu',literal:'akhir-akhir ini'},
    {ja:'暖[あたた]か==く==',role:'Kata sifat い (い → く)',literal:'hangat',focus:true},
    {ja:'==なりました==',role:'“Sudah menjadi”',literal:'telah menjadi',focus:true},
   ],
  },
  formation:{
   heading:'Ganti akhiran い menjadi くなります.',
   lead:'Perubahan ini **100% teratur** untuk semua kata sifat い kecuali satu teman akrab kita: **いい** (bagus) kembali ke akar aslinya **よい** → **よくなります** (“menjadi lebih baik / membaik”)!',
   chainTitle:'Perubahan Kata Sifat い → くなります',
   chainKind:'transform',
   steps:[
    {form:'Kata sifat い',label:'寒[さむ]い / いい'},
    {form:'Ganti い → く',label:'寒[さむ]==く== / よ==く=='},
    {form:'〜==くなります / くなりました==',label:'寒[さむ]くなりました / よくなりました',focus:true},
   ],
   tables:[
    {
     heading:'Contoh perubahan kata sifat い + くなります',
     headers:['Sifat い','Menjadi …','Contoh kalimat'],
     rows:[
      {cells:['寒[さむ]い','寒[さむ]==くなります==','十一月[じゅういちがつ]は寒[さむ]==くなります==。'],jaCols:[0,1,2]},
      {cells:['大[おお]きい','大[おお]き==くなりました==','弟[おとうと]の背[せ]が高[たか]==くなりました==。'],jaCols:[0,1,2]},
      {cells:['いい (khusus!)','==よくなります==','薬[くすり]を飲[の]んで、体[からだ]が==よくなりました==。'],jaCols:[0,1,2],badge:{text:'Wajib hafal!',tone:'sand'}},
      {cells:['Bentuk sedang','==暗[くら]くなっています==','外[そと]がだんだん暗[くら]==くなっています==。'],jaCols:[1,2],badge:{text:'Berangsur',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'風邪[かぜ]はどうですか。',translation:'Flumu gimana kabarnya?'},
    {speaker:'B',ja:'おかげさまで、もう==よくなりました==。',translation:'Berkat doamu, sudah membaik.'},
   ],
  },
  examples:{
   heading:'Sangat hidup untuk perubahan musim, kesehatan yang membaik, dan perkembangan diri.',
   lead:'Pasangkan dengan **だんだん** (“berangsur-angsur / makin lama makin…”) agar nuansa perubahannya terasa sangat alami: **だんだん暖[あたた]かくなりましたね** (“Makin lama makin hangat ya!”).',
   sentence:{
    label:'Kalimat · Perubahan musim',
    ja:'春[はる]になって、だんだん==暖[あたた]かくなりました==。',
    translation:'Masuk musim semi, cuaca berangsur-angsur menjadi hangat.',
    note:'Perhatikan keduanya muncul serasi: 春[はる]になって (nomina + になる) dan 暖[あたた]かくなりました (sifat い + くなる).',
   },
   dialogue:{
    label:'Percakapan · Reuni dengan teman lama',
    turns:[
     {speaker:'A',ja:'わあ、お嬢[じょう]さん、すっかり==大[おお]きくなりました==ね！',translation:'Wah, putri Anda sudah besar sekali ya!'},
     {speaker:'B',ja:'ええ、今年[ことし]もう中学生[ちゅうがくせい]なんです。',translation:'Iya, tahun ini sudah SMP lho.'},
    ],
    note:'大[おお]きくなりました (sudah tumbuh besar) sangat umum diucapkan saat bertemu anak teman atau kerabat.',
   },
   reading:{
    label:'Bacaan singkat · Musim gugur di Jepang',
    ja:'十月[じゅうがつ]に入[はい]って、毎日[まいにち]とても==涼[すず]しくなりました==。夕方[ゆうがた]は五時[ごじ]ごろにもう==暗[くら]くなります==。木[き]の葉[は]も==赤[あか]くなりました==。',
    translation:'Memasuki bulan Oktober, setiap hari menjadi sangat sejuk. Sore hari sekitar jam lima sudah mulai gelap. Daun-daun pohon juga menjadi merah.',
    note:'涼[すず]しい → 涼[すず]しくなりました, 暗[くら]い → 暗[くら]くなります, 赤[あか]い → 赤[あか]くなりました.',
   },
   comparison:{
    heading:'Sifat い + くなる vs Sifat な / Nomina + になる',
    leftLabel:'Sifat い → くなります',
    rightLabel:'Sifat な / Nomina → になります',
    rows:[
     {aspect:'Penghubung',left:'Ganti い → **く** + なります',right:'Langsung tambah **に** + なります'},
     {aspect:'Contoh',left:'暖[あたた]か==くなります==・==よくなります==',right:'きれい==になります==・春[はる]==になります==',ja:true},
     {aspect:'Jebakan',left:'いい → **よくなります** (bukan いく!)',right:'きれい → **きれいになります** (sifat な!)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'いい menjadi よくなります, bukan いくなります',
     wrong:'天気[てんき]がいくなりました。',
     right:'天気[てんき]が==よくなりました==。',
     reason:'Sama seperti bentuk negatif/lampau, **いい** selalu berubah dari akar **よい** → **よくなります / よくなりました**.',
    },
    {
     kind:'error',
     badge:'Sifat い tidak memakai になります',
     wrong:'最近[さいきん]、寒[さむ]いになりました。',
     right:'最近[さいきん]、==寒[さむ]くなりました==。',
     reason:'Kata sifat い wajib berubah **い → く** sebelum なります (**寒[さむ]くなりました**), jangan pernah ditempel になります.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan dua perubahan cuaca atau kebiasaanmu dengan くなります.',
   prompt:'Tulis 2 kalimat memakai kata sifat い + くなります / くなりました (misalnya tentang cuaca, kesehatan, atau barang).',
   aids:[
    {ja:'暖[あたた]かくなりました',meaning:'sudah menjadi hangat'},
    {ja:'涼[すず]しくなりました',meaning:'sudah menjadi sejuk'},
    {ja:'よくなりました',meaning:'sudah membaik'},
    {ja:'だんだん',meaning:'berangsur-angsur'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Mengubah ujung い menjadi く sebelum なります / なりました.',
    'Menggunakan よくなります jika memakai kata sifat いい.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'い-adj (buang い) + ==くなります==',isJa:true},
    {key:'Lampau',value:'い-adj (buang い) + ==くなりました==',isJa:true},
    {key:'Pengecualian',value:'いい → ==よくなります / よくなりました==',isJa:true},
    {key:'Berangsur',value:'だんだん + 〜==くなります==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu ubah **いい → よくなります** (bukan いくなります), dan jangan menempelkan **になります** pada kata sifat い.',
   reminder:{ja:'最近[さいきん]、だんだん==暖[あたた]かくなりました==ね。',translation:'Akhir-akhir ini makin lama makin hangat ya.'},
   relatedTitle:'Pasangan pola perubahan',
   related:[
    {ja:'な-adj / N になります',meaning:'menjadi (sifat な & nomina)'},
    {ja:'N にします',meaning:'sengaja memilih / membuat jadi'},
    {ja:'〜でしょう',meaning:'memperkirakan perubahan cuaca'},
   ],
  },
  practiceLead:'Ganti huruf い pada kata sifat い menjadi く sebelum なります, dan ingat pengecualian wajib いい → よくなります.',
 },

 G119:{
  id:'G119',
  strandLabel:'Perubahan Keadaan · Sifat な & Nomina + になる',
  meaning:{
   heading:'Menyatakan perubahan (“menjadi …”) untuk sifat な dan nomina dengan になります.',
   lead:'Kalau kata sifat い memakai **くなる**, maka **kata sifat な** dan **kata benda** memakai **になります**! Pola ini dipakai untuk cita-cita (**医者[いしゃ]になります** = menjadi dokter), usia (**二十歳[はたち]になります**), hingga hasil belajar (**日本語[にほんご]が上手[じょうず]になりました** = menjadi mahir)!',
   beforeAfter:{
    beforeLabel:'Keadaan sebelumnya',
    beforeText:'この部屋[へや]はきれいです。',
    beforeIsJapanese:true,
    beforeSub:'Kamar ini bersih.',
    afterLabel:'Berubah menjadi bersih (な-adj + になります)',
    afterJa:'掃除[そうじ]をして、部屋[へや]が==きれいになりました==。',
    afterSub:'Setelah dibersihkan, kamarnya menjadi bersih.',
   },
   breakdownTitle:'Bedah kalimat · akar sifat な / nomina + に + なります',
   tokens:[
    {ja:'部屋[へや]が',role:'Yang berubah',literal:'kamar'},
    {ja:'静[しず]か==に==',role:'Keadaan baru (sifat な + に)',literal:'menjadi tenang',focus:true},
    {ja:'==なりました==',role:'“Telah menjadi”',literal:'sudah menjadi',focus:true},
   ],
  },
  formation:{
   heading:'Tambahkan になります setelah akar sifat な atau nomina.',
   lead:'Aturannya sangat bersih: **jangan pernah memakai な** sebelum になります (**静[しず]かになります**, bukan 静[しず]かなになります)! Dan jangan lupa bahwa **きれい** adalah sifat な, jadi bentuknya **きれいになります** (bukan きれくなります)!',
   chainTitle:'Perubahan Sifat な / Nomina → になります',
   chainKind:'transform',
   steps:[
    {form:'Sifat な / Nomina',label:'静[しず]か / きれい / 医者[いしゃ]'},
    {form:'Tambah に',label:'静[しず]か==に== / きれい==に== / 医者[いしゃ]==に=='},
    {form:'〜==になります / なりました==',label:'静[しず]かになりました / 医者[いしゃ]になります',focus:true},
   ],
   tables:[
    {
     heading:'Berbagai pemakaian alami な-adj / N + になります',
     headers:['Jenis','Contoh kalimat','Arti'],
     rows:[
      {cells:['Sifat な','たくさん練習[れんしゅう]して、==上手[じょうず]になりました==。','Karena banyak latihan, jadi mahir.'],jaCols:[1],badge:{text:'Kemajuan',tone:'mint'}},
      {cells:['Sifat な (ujung い!)','花[はな]を飾[かざ]って、部屋[へや]が==きれいになりました==。','Dihiasi bunga, kamar menjadi indah.'],jaCols:[1],badge:{text:'きれい!',tone:'sand'}},
      {cells:['Cita-cita (Nomina)','将来[しょうらい]、先生[せんせい]==になりたいです==。','Di masa depan saya ingin menjadi guru.'],jaCols:[1]},
      {cells:['Waktu / musim','もうすぐ十二月[じゅうにがつ]==になります==。','Sebentar lagi masuk bulan Desember.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'将来[しょうらい]、何[なに]==になりたいですか==。',translation:'Di masa depan kamu ingin menjadi apa?'},
    {speaker:'B',ja:'日本語[にほんご]の先生[せんせい]==になりたいです==。',translation:'Saya ingin menjadi guru bahasa Jepang.'},
   ],
  },
  examples:{
   heading:'Kunci untuk menceritakan cita-cita, ulang tahun, kesehatan, dan perubahan kota.',
   lead:'Gabungan **N になりたいです** (“ingin menjadi …”) adalah salah satu kalimat paling sering dipakai saat berbicara tentang impian masa depan.',
   sentence:{
    label:'Kalimat · Perubahan suasana kota',
    ja:'新[あたら]しい駅[えき]ができて、この町[まち]は==便利[べんり]になりました==。',
    translation:'Karena stasiun baru selesai dibangun, kota ini menjadi praktis.',
    note:'便利[べんり] (sifat な) + になりました = menjadi praktis.',
   },
   dialogue:{
    label:'Percakapan · Menanyakan kabar setelah sembuh',
    turns:[
     {speaker:'A',ja:'もうすっかり==元気[げんき]になりました==か。',translation:'Sudah sehat sepenuhnya?'},
     {speaker:'B',ja:'はい、昨日[きのう]からとても==元気[げんき]になりました==！',translation:'Ya, sejak kemarin saya sudah segar bugar lagi!'},
    ],
    note:'元気[げんき]になりました (“sudah sehat/bugar lagi”) sangat hangat untuk mengabari kesembuhan.',
   },
   reading:{
    label:'Bacaan singkat · Pengalaman satu tahun di Jepang',
    ja:'日本[にほん]へ来[き]て一年[いちねん]==になりました==。初[はじ]めは少[すこ]し不安[ふあん]でしたが、今[いま]は日本[にほん]の生活[せいかつ]が大好[だいす]き==になりました==。日本語[にほんご]も前[まえ]より==上手[じょうず]になりました==。',
    translation:'Sudah genap satu tahun sejak saya datang ke Jepang. Awalnya agak cemas, tapi sekarang saya jadi sangat menyukai kehidupan di Jepang. Bahasa Jepang saya juga jadi lebih mahir daripada sebelumnya.',
    note:'Satu paragraf penuh contoh nyata になります dengan nomina (一年[いちねん]) maupun sifat な (大好[だいす]き, 上手[じょうず]).',
   },
   comparison:{
    heading:'きれい (sifat な) vs 寒[さむ]い (sifat い) saat memakai なる',
    leftLabel:'Sifat な → になります',
    rightLabel:'Sifat い → くなります',
    rows:[
     {aspect:'Bentuk',left:'Akar + **に** + なります',right:'Buang い + **く** + なります'},
     {aspect:'Contoh',left:'==きれいになります==・==元気[げんき]になります==',right:'==寒[さむ]くなります==・==よくなります==',ja:true},
     {aspect:'Kesalahan umum',left:'きれくなります (×)',right:'寒[さむ]いになります (×)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'きれい adalah sifat な → きれいになります',
     wrong:'部屋[へや]がきれくなりました。',
     right:'部屋[へや]が==きれいになりました==。',
     reason:'Meskipun berakhir い, **きれい** adalah kata sifat な sehingga wajib berubah menjadi **きれいになりました**.',
    },
    {
     kind:'error',
     badge:'Jangan biarkan な sebelum になります',
     wrong:'町[まち]が静[しず]かなになりました。',
     right:'町[まち]が==静[しず]かになりました==。',
     reason:'Gunakan akar kata sifat な secara langsung + **になります** (tanpa な).',
    },
   ],
  },
  writing:{
   heading:'Coba tulis satu cita-cita dan satu perubahan positif dengan になります.',
   prompt:'Tulis 2 kalimat memakai な-adj / N + になります / なりました / になりたいです.',
   aids:[
    {ja:'〜になりたいです',meaning:'ingin menjadi …'},
    {ja:'元気[げんき]になりました',meaning:'sudah sehat kembali'},
    {ja:'上手[じょうず]になりました',meaning:'menjadi mahir'},
    {ja:'きれいになりました',meaning:'menjadi bersih/indah'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan になります tanpa menyisipkan な untuk kata sifat な dan nomina.',
    'Memakai きれいになりました / 有名[ゆうめい]になりました (bukan くなる).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sifat な',value:'な-adj (tanpa な) + ==になります==',isJa:true},
    {key:'Nomina',value:'N + ==になります==',isJa:true},
    {key:'Cita-cita',value:'N + ==になりたいです==',isJa:true},
    {key:'Jebakan い',value:'きれい==になります== · 有名[ゆうめい]==になります==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan tulis **きれくなる** atau **静[しず]かなになる**—semua kata sifat な dan nomina memakai **になります** secara langsung.',
   reminder:{ja:'将来[しょうらい]、日本語[にほんご]の先生[せんせい]==になりたいです==。',translation:'Di masa depan saya ingin menjadi guru bahasa Jepang.'},
   relatedTitle:'Pasangan pola perubahan',
   related:[
    {ja:'い-adj くなります',meaning:'menjadi (untuk kata sifat い)'},
    {ja:'N にします',meaning:'memilih / memutuskan N'},
    {ja:'〜でしょう',meaning:'perkiraan / prediksi'},
   ],
  },
  practiceLead:'Sambungkan akar kata sifat な dan nomina langsung ke になります (tanpa な), termasuk きれい dan 有名[ゆうめい].',
 },

 G120:{
  id:'G120',
  strandLabel:'Perkiraan & Prediksi · でしょう',
  meaning:{
   heading:'Menyampaikan perkiraan (“mungkin / sepertinya”) dengan でしょう.',
   lead:'Begitu menonton prakiraan cuaca Jepang, kamu bakal mendengar kata ini setiap beberapa detik: **明日[あした]は晴[は]れるでしょう** (“Besok sepertinya akan cerah”)! **でしょう** dipakai untuk menyampaikan **perkiraan sopan** atau **meminta persetujuan lembut** (“… kan?” dengan intonasi naik).',
   beforeAfter:{
    beforeLabel:'Pernyataan pasti (～ます)',
    beforeText:'明日[あした]、雨[あめ]が降[ふ]ります。',
    beforeIsJapanese:true,
    beforeSub:'Besok turun hujan. (Menyatakan pasti)',
    afterLabel:'Perkiraan sopan (bentuk biasa + でしょう)',
    afterJa:'明日[あした]、雨[あめ]が==降[ふ]るでしょう==。',
    afterSub:'Besok sepertinya akan turun hujan.',
   },
   breakdownTitle:'Bedah kalimat · bentuk biasa (tanpa だ untuk nomina/な) + でしょう',
   tokens:[
    {ja:'明日[あした]は',role:'Waktu',literal:'besok'},
    {ja:'暖[あたた]かい',role:'Bentuk biasa (sifat い)',literal:'hangat'},
    {ja:'==でしょう==',role:'Perkiraan sopan',literal:'mungkin / sepertinya',focus:true},
   ],
  },
  formation:{
   heading:'Tambahkan でしょう setelah bentuk biasa.',
   lead:'Perhatikan satu aturan emasnya: **V biasa + でしょう**, **い-adj + でしょう**, sedangkan untuk **nomina & kata sifat な buang だ** (**雨[あめ]でしょう**, **暇[ひま]でしょう**—bukan 雨[あめ]だでしょう)! Versi santainya sesama teman adalah **だろう**.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Bentuk biasa (V / い-adj / N tanpa だ)',label:'降[ふ]る / 寒[さむ]い / 晴[は]れ'},
    {form:'==でしょう==。',label:'“Mungkin / sepertinya …”',focus:true},
   ],
   workedParts:['午後[ごご]から風[かぜ]が強[つよ]く','==なるでしょう==。'],
   workedTranslation:'Mulai siang angin sepertinya akan menjadi kencang.',
   tables:[
    {
     heading:'Menyambung でしょう ke seluruh jenis kata',
     headers:['Jenis kata','Sambungan + でしょう','Arti'],
     rows:[
      {cells:['Kata kerja','明日[あした]は雪[ゆき]が==降[ふ]るでしょう==。','Besok sepertinya akan turun salju.'],jaCols:[1]},
      {cells:['Sifat い','今夜[こんや]はとても==寒[さむ]いでしょう==。','Malam ini mungkin akan sangat dingin.'],jaCols:[1]},
      {cells:['Sifat な (tanpa だ!)','あの店[みせ]は今[いま]==暇[ひま]でしょう==。','Toko itu sekarang mungkin sedang sepi.'],jaCols:[1],badge:{text:'Tanpa だ!',tone:'sand'}},
      {cells:['Nomina (tanpa だ!)','明日[あした]はたぶん==晴[は]れでしょう==。','Besok barangkali cerah.'],jaCols:[1],badge:{text:'Cuaca',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'明日[あした]の天気[てんき]はどうですか。',translation:'Cuaca besok gimana ya?'},
    {speaker:'B',ja:'いい天気[てんき]==でしょう==。たぶん晴[は]れますよ。',translation:'Sepertinya cuaca bagus. Barangkali cerah kok.'},
   ],
  },
  examples:{
   heading:'Dua fungsi keren: perkiraan (intonasi turun) dan “... kan?” (intonasi naik).',
   lead:'Tips mendengarkan: saat diucapkan dengan **intonasi turun**, **でしょう** berarti perkiraan (“sepertinya …”). Saat diucapkan dengan **intonasi naik** (**このケーキ、おいしいでしょう？**), artinya **“… enak kan?”** untuk meminta konfirmasi yang kamu yakini disetujui lawan bicara!',
   sentence:{
    label:'Kalimat · Prakiraan cuaca TV',
    ja:'明日[あした]の朝[あさ]は少[すこ]し==寒[さむ]いでしょう==。',
    translation:'Besok pagi sepertinya akan sedikit dingin.',
    note:'Pembawa berita cuaca memakai bentuk biasa + でしょう sebagai gaya standar.',
   },
   dialogue:{
    label:'Percakapan · Meminta konfirmasi dengan intonasi naik',
    turns:[
     {speaker:'A',ja:'ほら、あのカフェのパンケーキ、おいしい==でしょう==？',translation:'Tuh kan, panekuk kafe itu enak kan?'},
     {speaker:'B',ja:'うん、本当[ほんとう]においしい！教[おし]えてくれてありがとう。',translation:'Iya, enak banget! Makasih ya sudah kasih tahu.'},
    ],
    note:'Dengan intonasi naik, でしょう? terdengar hangat saat berbagi hal yang kita yakin lawan bicara juga setuju.',
   },
   reading:{
    label:'Bacaan singkat · Ramalan cuaca akhir pekan',
    ja:'土曜日[どようび]は全国[ぜんこく]的[てき]に==晴[は]れるでしょう==。昼間[ひるま]は二十度[にじゅうど]ぐらいまで==暖[あたた]かくなるでしょう==。でも、日曜日[にちようび]の夜[よる]は雨[あめ]==でしょう==。',
    translation:'Hari Sabtu sepertinya akan cerah di seluruh negeri. Siang hari kemungkinan menghangat hingga sekitar 20 derajat. Namun, Minggu malam sepertinya akan hujan.',
    note:'Lihat ketiga sambungan rapinya: 晴[は]れるでしょう (verba), 暖[あたた]かくなるでしょう (verba), 雨[あめ]でしょう (nomina tanpa だ).',
   },
   comparison:{
    heading:'〜でしょう (perkiraan kuat) vs 〜かもしれません (kemungkinan 50%)',
    leftLabel:'〜でしょう',
    rightLabel:'〜かもしれません (N4/bonus)',
    rows:[
     {aspect:'Tingkat yakin',left:'**Cukup yakin / berdasar petunjuk** (sepertinya)',right:'**Kurang pasti** (mungkin saja / siapa tahu)'},
     {aspect:'Kata bantu khas',left:'Sering ditemani **たぶん** (“barangkali”)',right:'Sering ditemani **もしかしたら**'},
     {aspect:'Contoh',left:'明日[あした]は==雨[あめ]でしょう==。',right:'明日[あした]は雨[あめ]かもしれません。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai だ sebelum でしょう',
     wrong:'明日[あした]は雨[あめ]だでしょう。',
     right:'明日[あした]は==雨[あめ]でしょう==。',
     reason:'Setelah nomina dan kata sifat な, **buang だ** dan tempelkan **でしょう** secara langsung (**雨[あめ]でしょう**, **静[しず]かでしょう**).',
    },
    {
     kind:'error',
     badge:'Jangan pakai ます / です sebelum でしょう',
     wrong:'明日[あした]、降[ふ]りますでしょう。',
     right:'明日[あした]、==降[ふ]るでしょう==。',
     reason:'Sebelum でしょう wajib memakai **bentuk biasa** (降[ふ]る, 寒[さむ]い, 降[ふ]らない), bukan ます atau です.',
    },
   ],
  },
  writing:{
   heading:'Coba buat dua perkiraan cuaca atau situasi memakai でしょう.',
   prompt:'Tulis 2 kalimat perkiraan memakai bentuk biasa + でしょう (misalnya cuaca besok atau suasana tempat).',
   aids:[
    {ja:'降[ふ]るでしょう',meaning:'sepertinya akan turun (hujan)'},
    {ja:'晴[は]れでしょう',meaning:'sepertinya cerah'},
    {ja:'寒[さむ]いでしょう',meaning:'sepertinya dingin'},
    {ja:'たぶん',meaning:'barangkali / mungkin'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan bentuk biasa sebelum でしょう (bukan ます/です).',
    'Membuang だ setelah nomina atau kata sifat な sebelum でしょう.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba / い-adj',value:'V (biasa) / い-adj + ==でしょう==',isJa:true},
    {key:'Nomina / な-adj',value:'N / な-adj (tanpa だ!) + ==でしょう==',isJa:true},
    {key:'Intonasi turun',value:'Perkiraan (“sepertinya / mungkin …”)'},
    {key:'Intonasi naik',value:'Konfirmasi lembut (“… kan?”)'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu pakai **bentuk biasa** sebelum でしょう (bukan ます/です) dan **buang だ** setelah nomina/sifat な (**雨[あめ]でしょう**).',
   reminder:{ja:'明日[あした]、雨[あめ]が==降[ふ]るでしょう==。',translation:'Besok sepertinya akan turun hujan.'},
   relatedTitle:'Pola cuaca & perubahan',
   related:[
    {ja:'い-adj くなります',meaning:'menjadi lebih (sifat い)'},
    {ja:'な-adj / N になります',meaning:'menjadi (sifat な / nomina)'},
    {ja:'普通形[ふつうけい]',meaning:'bentuk biasa (dasar でしょう)'},
   ],
  },
  practiceLead:'Gunakan bentuk biasa sebelum でしょう, dan pastikan tidak memakai ます, です, maupun だ di depannya.',
 },
};
