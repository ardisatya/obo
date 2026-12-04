export default {
 G040:{
  id:'G040',
  strandLabel:'Kata Sifat · Kata Sifat い',
  meaning:{
   heading:'Mendeskripsikan benda, cuaca, atau perasaan dengan kata sifat い.',
   lead:'Kata sifat kelompok pertama ini selalu berakhiran huruf hiragana **い** (seperti 高[たか]い, 大[おお]きい, 暑[あつ]い, おいしい). Untuk menjadikannya kalimat sopan, cukup tempelkan **です** tepat di belakangnya.',
   beforeAfter:{
    beforeLabel:'Hanya kata sifat dasar',
    beforeText:'おいしい',
    beforeIsJapanese:true,
    beforeSub:'Enak (bentuk dasar / kasual)',
    afterLabel:'Tutup dengan です agar sopan',
    afterJa:'このラーメンはとても==おいしいです==。',
    afterSub:'Ramen ini sangat enak.',
   },
   breakdownTitle:'Dua posisi kata sifat い · di akhir kalimat & di depan nomina',
   tokens:[
    {ja:'高[たか]い==です==',role:'Predikat sopan',literal:'mahal (sopan)',focus:true},
    {ja:'==高[たか]い==かばん',role:'Langsung menerangkan N',literal:'tas yang mahal',focus:true},
   ],
  },
  formation:{
   heading:'Pakai utuh + です di akhir kalimat, atau langsung di depan kata benda.',
   lead:'Berbeda dengan kata sifat な, **kata sifat い tidak memakai な maupun の** ketika menerangkan kata benda—langsung tempel saja (**新[あたら]しい車[くるま]** = mobil baru).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Topik + は',label:'Yang dideskripsikan'},
    {form:'==Kata sifat い==',label:'Berakhiran い',focus:true},
    {form:'==です==',label:'Penutup sopan',focus:true},
   ],
   workedParts:['今日[きょう]は','==暑[あつ]い==','==です==。'],
   workedTranslation:'Hari ini panas.',
   tables:[
    {
     heading:'Dua cara pakai kata sifat い',
     headers:['Posisi','Pola','Contoh','Arti'],
     rows:[
      {cells:['Sebagai predikat','N は ==〜い==です','東京[とうきょう]は==大[おお]きい==です。','Tokyo itu besar.'],jaCols:[1,2]},
      {cells:['Di depan kata benda','==〜い== + N','==大[おお]きい==公園[こうえん]です。','Itu taman yang besar.'],jaCols:[1,2],badge:{text:'Tanpa な/の',tone:'mint'}},
      {cells:['Ditambah penegas','とても + ==〜い==です','この映画[えいが]はとても==面白[おもしろ]い==です。','Film ini sangat menarik.'],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'日本[にほん]の夏[なつ]はどうですか。',translation:'Musim panas di Jepang bagaimana?'},
    {speaker:'B',ja:'とても==暑[あつ]いです==。',translation:'Sangat panas.'},
   ],
  },
  examples:{
   heading:'Mewarnai percakapan dengan rasa, ukuran, dan kesan.',
   lead:'Kata sifat い bisa dipakai sekaligus di depan kata benda maupun di belakang kalimat dalam satu napas.',
   sentence:{
    label:'Kalimat · Di depan kata benda',
    ja:'私[わたし]は==新[あたら]しい==スマホが欲[ほ]しいです。',
    translation:'Saya ingin ponsel baru.',
    note:'新[あたら]しい langsung menempel ke スマホ tanpa な atau の.',
   },
   dialogue:{
    label:'Percakapan · Mengomentari makanan',
    turns:[
     {speaker:'A',ja:'そのケーキはどうですか。',translation:'Kue itu bagaimana rasanya?'},
     {speaker:'B',ja:'少[すこ]し==甘[あま]いです==が、とても==おいしいです==よ。',translation:'Agak manis sih, tapi sangat enak lho.'},
    ],
    note:'Tambahkan 少[すこ]し (“agak/sedikit”) atau とても (“sangat”) di depan kata sifat い untuk mengatur intensitas.',
   },
   reading:{
    label:'Bacaan singkat · Kafe favoritku',
    ja:'駅[えき]の近[ちか]くに==小[ちい]さい==カフェがあります。そこのコーヒーは==安[やす]いです==。ケーキもとても==おいしいです==。',
    translation:'Di dekat stasiun ada kafe kecil. Kopi di sana murah. Kuenya juga sangat enak.',
    note:'Lihat dua fungsi kata sifat い sekaligus: 小[ちい]さいカフェ (menerangkan nomina) dan 安[やす]いです (predikat).',
   },
   comparison:{
    heading:'Kata sifat い vs Kata sifat な di depan kata benda',
    leftLabel:'Kata sifat い + N',
    rightLabel:'Kata sifat な + な + N',
    rows:[
     {aspect:'Penghubung',left:'**Langsung menempel** (tanpa な)',right:'**Wajib menyelipkan な**'},
     {aspect:'Contoh',left:'==高[たか]い==山[やま]',right:'==きれい==な山[やま]',ja:true},
     {aspect:'Hati-hati',left:'きれい・有名[ゆうめい] bukan sifat い',right:'高[たか]い・新[あたら]しい jangan ditambah な'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan selipkan な atau の',
     wrong:'おいしいなケーキです。',
     right:'==おいしい==ケーキです。',
     reason:'Kata sifat い langsung menempel pada kata benda tanpa な atau の di tengahnya.',
    },
    {
     kind:'boundary',
     badge:'きれい adalah kata sifat な',
     wrong:'きれい花[はな]ですね。',
     right:'==きれいな==花[はな]ですね。',
     reason:'Meski berakhiran bunyi い, きれい (cantik/bersih) dan 有名[ゆうめい] (terkenal) termasuk kata sifat な—jadi butuh な di depan nomina.',
    },
   ],
  },
  writing:{
   heading:'Coba deskripsikan dua hal dengan kata sifat い.',
   prompt:'Tulis 2 kalimat memakai kata sifat い: satu sebagai predikat (〜いです) dan satu di depan kata benda (〜い + N).',
   aids:[
    {ja:'おいしい',meaning:'enak'},
    {ja:'新[あたら]しい',meaning:'baru'},
    {ja:'面白[おもしろ]い',meaning:'menarik'},
    {ja:'とても',meaning:'sangat'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Kata sifat い di akhir kalimat ditutup です dengan benar.',
    'Kata sifat い di depan kata benda menempel langsung tanpa な atau の.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Predikat sopan',value:'〜==い== + ==です==',isJa:true},
    {key:'Menerangkan N',value:'〜==い== + N (tanpa な/の)',isJa:true},
    {key:'Penegas',value:'とても (sangat) · 少[すこ]し (agak)',isJa:true},
    {key:'Jebakan い',value:'きれい・有名[ゆうめい]・嫌[きら]い = sifat な!',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan tambahkan **な** atau **の** di belakang kata sifat い (**高[たか]い本[ほん]**), dan hafalkan pengecualian sifat な yang berakhir bunyi い (**きれい, 有名[ゆうめい], 嫌[きら]い**).',
   reminder:{ja:'このラーメンはとても==おいしいです==。',translation:'Ramen ini sangat enak.'},
   relatedTitle:'Bentuk kata sifat い lainnya',
   related:[
    {ja:'〜くないです',meaning:'tidak … (negatif)'},
    {ja:'〜かったです',meaning:'lampau positif'},
    {ja:'な形容詞[けいようし]',meaning:'kata sifat な'},
   ],
  },
  practiceLead:'Pastikan kata sifat い langsung menempel ke kata benda tanpa な/の, dan waspadai kata sifat な yang berakhiran い seperti きれい.',
 },

 G041:{
  id:'G041',
  strandLabel:'Kata Sifat',
  meaning:{
   heading:'Bilang “tidak…” untuk kata sifat い.',
   lead:'Untuk bilang **“tidak mahal”** atau **“tidak panas”**, kata sifat い **tidak memakai ではありません**. Cukup ganti huruf い terakhirnya menjadi **くない**, lalu tutup dengan です.',
   beforeAfter:{
    beforeLabel:'Bentuk positif',
    beforeText:'このかばんは高[たか]==い==です。',
    beforeIsJapanese:true,
    beforeSub:'Tas ini mahal.',
    afterLabel:'Bentuk negatif (い → くないです)',
    afterJa:'このかばんは高[たか]==くない==です。',
    afterSub:'Tas ini tidak mahal.',
   },
   breakdownTitle:'Bedah bentuk negatif kata sifat い',
   tokens:[
    {ja:'このかばんは',role:'Topik',literal:'tas ini'},
    {ja:'高[たか]くない',role:'Sifat い negatif',literal:'tidak mahal',focus:true},
    {ja:'です。',role:'Penutup sopan',literal:'(sopan)'},
   ],
  },
  formation:{
   heading:'Buang い terakhir, ganti jadi くないです.',
   lead:'Semua kata sifat い mengikuti satu pola yang seragam—cuma ada **satu pengecualian wajib** yang harus kamu hafal sejak awal, yaitu **いい**.',
   chainTitle:'Alur perubahan negatif kata sifat い',
   chainKind:'transform',
   steps:[
    {form:'暑[あつ]==い==',label:'Positif (panas)'},
    {form:'暑[あつ] + ==くない==',label:'Ganti い → くない'},
    {form:'暑[あつ]くないです',label:'Tidak panas',focus:true},
   ],
   tables:[
    {
     heading:'Tabel perubahan negatif kata sifat い',
     headers:['Kelompok','Positif','Negatif sopan','Arti'],
     rows:[
      {cells:['Reguler','高[たか]い','高[たか]==くない==です','tidak mahal'],jaCols:[1,2]},
      {cells:['Reguler','難[むずか]しい','難[むずか]し==くない==です','tidak sulit'],jaCols:[1,2]},
      {cells:['Reguler','大[おお]きい','大[おお]き==くない==です','tidak besar'],jaCols:[1,2]},
      {cells:['Pengecualian','いい','==よくない==です','tidak bagus'],jaCols:[1,2],badge:{text:'Pengecualian',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'今日[きょう]は暑[あつ]いですか。',translation:'Hari ini panas, ya?'},
    {speaker:'B',ja:'いいえ、あまり暑[あつ]==くない==です。',translation:'Nggak kok, tidak begitu panas.'},
   ],
  },
  examples:{
   heading:'Cara pakainya di kalimat & jebakan yang sering bikin keliru.',
   lead:'Perhatikan akhiran くないです—dan lihat juga bagaimana kata あまり (“tidak begitu”) bikin nada penyangkalan terdengar lebih halus.',
   sentence:{
    label:'Kalimat · Kata berakhiran しい',
    ja:'この問題[もんだい]は難[むずか]し==くない==です。',
    translation:'Soal ini tidak sulit.',
    note:'Walau akhirnya dua huruf い (しい), cukup ganti satu い yang paling belakang saja.',
   },
   dialogue:{
    label:'Percakapan · Menjawab santai tapi sopan',
    turns:[
     {speaker:'A',ja:'その料理[りょうり]は辛[から]いですか。',translation:'Makanan itu pedas?'},
     {speaker:'B',ja:'いいえ、辛[から]==くない==です。おいしいですよ。',translation:'Enggak, tidak pedas. Enak, lho.'},
    ],
    note:'Langsung ubah kata sifat dari pertanyaan (辛[から]い → 辛[から]くないです) untuk menyangkal.',
   },
   reading:{
    label:'Bacaan singkat · Cerita soal kamar',
    ja:'私[わたし]の部屋[へや]は広[ひろ]==くない==です。でも、駅[えき]から遠[とお]==くない==ですから、便利[べんり]です。',
    translation:'Kamar saya memang tidak luas. Tapi karena tidak jauh dari stasiun, jadi praktis.',
    note:'Dua bentuk negatif (広[ひろ]くない dan 遠[とお]くない) membuat ceritanya terasa natural dan berimbang.',
   },
   comparison:{
    heading:'Bedanya negatif sifat い vs sifat な',
    leftLabel:'Kata sifat い',
    rightLabel:'Kata sifat な',
    rows:[
     {aspect:'Cara menyangkal',left:'ganti い → **くないです**',right:'tambah **ではありません**'},
     {aspect:'Contoh',left:'高[たか]==くない==です。',right:'静[しず]か==ではありません==。',ja:true},
     {aspect:'Hati-hati',left:'いい → **よくないです**',right:'きれい → **きれいではありません**'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Salah pola penyangkalan',
     wrong:'この本[ほん]は高[たか]いではありません。',
     right:'この本[ほん]は高[たか]==くない==です。',
     reason:'Kata sifat い tidak pakai ではありません. Selalu ubah akhiran い menjadi **くないです**.',
    },
    {
     kind:'boundary',
     badge:'Pengecualian いい & きれい',
     wrong:'今日[きょう]の天気[てんき]はいくないです。',
     right:'今日[きょう]の天気[てんき]は==よくない==です。',
     reason:'いい wajib jadi **よくないです**. Sedangkan きれい (cantik/bersih) itu kata sifat な, jadi pakai きれいではありません.',
    },
   ],
  },
  writing:{
   heading:'Sekarang giliranmu coba buat kalimat.',
   prompt:'Ceritakan satu benda atau cuaca hari ini dengan bentuk negatif kata sifat い.',
   aids:[
    {ja:'今日[きょう]',meaning:'hari ini'},
    {ja:'暑[あつ]い',meaning:'panas'},
    {ja:'高[たか]い',meaning:'mahal'},
    {ja:'遠[とお]い',meaning:'jauh'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Huruf い terakhir sudah berubah menjadi くないです.',
    'Kalau pakai いい, sudah diubah menjadi よくないです.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Reguler',value:'〜い → 〜==くない==です',isJa:true},
    {key:'Pengecualian',value:'いい → ==よくない==です',isJa:true},
    {key:'Versi lebih formal',value:'〜==くありません==',isJa:true},
   ],
   exceptionTitle:'Pengecualian wajib',
   exceptionBody:'**いい → よくないです** (bukan いくない). Hati-hati juga: **きれい** dan **ゆうめい** itu kata sifat な.',
   reminder:{ja:'このかばんは高[たか]==くない==です。',translation:'Tas ini tidak mahal.'},
   relatedTitle:'Bentuk kata sifat い lainnya',
   related:[
    {ja:'〜かったです',meaning:'lampau positif'},
    {ja:'〜くなかったです',meaning:'lampau negatif'},
    {ja:'あまり〜くない',meaning:'tidak begitu'},
   ],
  },
  practiceLead:'Cek dulu apakah kata sifatnya masuk kelompok い, lalu perhatikan perubahan くないです dan pengecualian いい.',
 },

 G042:{
  id:'G042',
  strandLabel:'Kata Sifat · Kata Sifat な',
  meaning:{
   heading:'Mendeskripsikan suasana, tempat, dan karakter dengan kata sifat な.',
   lead:'Kata sifat な (seperti 静[しず]か, 便利[べんり], 元気[げんき], きれい, 有名[ゆうめい]) punya dua wajah rapi: **buang な saat ditutup です**, tapi **munculkan な tepat di depan kata benda**.',
   beforeAfter:{
    beforeLabel:'Sebagai predikat (tanpa な)',
    beforeText:'この町[まち]は静[しず]かです。',
    beforeIsJapanese:true,
    beforeSub:'Kota ini tenang.',
    afterLabel:'Di depan kata benda (munculkan な)',
    afterJa:'ここは==静[しず]かな==町[まち]です。',
    afterSub:'Di sini kota yang tenang.',
   },
   breakdownTitle:'Kapan な hilang dan kapan な muncul',
   tokens:[
    {ja:'静[しず]か==です==',role:'Akhir kalimat (tanpa な)',literal:'tenang (sopan)',focus:true},
    {ja:'==静[しず]かな==町[まち]',role:'Depan kata benda (wajib な)',literal:'kota yang tenang',focus:true},
   ],
  },
  formation:{
   heading:'Di akhir kalimat cukup akar + です; di depan kata benda wajib akar + な + N.',
   lead:'Banyak pemula keliru memasang な sebelum です (静[しず]かなです — salah!). Ingat saja: **な hanya muncul untuk menggandeng kata benda di belakangnya**.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Akar sifat な',label:'静[しず]か / 便利[べんり] / きれい'},
    {form:'==な== (depan N) / ==です== (akhir)',label:'Pilih sesuai posisi',focus:true},
   ],
   workedParts:['親切[しんせつ]==な==人[ひと]です。','この人[ひと]は親切[しんせつ]==です==。'],
   workedTranslation:'Orang yang ramah. / Orang ini ramah.',
   tables:[
    {
     heading:'Kata sifat な yang paling sering muncul di N5',
     headers:['Akar','Sebagai predikat','Di depan kata benda','Arti'],
     rows:[
      {cells:['静[しず]か','静[しず]か==です==','静[しず]か==な==部屋[へや]','tenang'],jaCols:[0,1,2]},
      {cells:['便利[べんり]','便利[べんり]==です==','便利[べんり]==な==店[みせ]','praktis'],jaCols:[0,1,2]},
      {cells:['きれい','きれい==です==','きれい==な==花[はな]','cantik / bersih'],jaCols:[0,1,2],badge:{text:'Berakhir い!',tone:'sand'}},
      {cells:['有名[ゆうめい]','有名[ゆうめい]==です==','有名[ゆうめい]==な==寺[てら]','terkenal'],jaCols:[0,1,2],badge:{text:'Berakhir い!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'京都[きょうと]はどんな町[まち]ですか。',translation:'Kyoto kota yang seperti apa?'},
    {speaker:'B',ja:'とても==きれいな==町[まち]です。',translation:'Kota yang sangat cantik.'},
   ],
  },
  examples:{
   heading:'Hafalkan kata sifat な yang “menyamar” berakhiran い.',
   lead:'Ada beberapa kata sifat な super populer yang diakhiri huruf い, seperti **きれい** (cantik/bersih), **有名[ゆうめい]** (terkenal), **嫌[きら]い** (tidak suka), dan **元気[げんき]**—semuanya tetap mengikuti aturan sifat な.',
   sentence:{
    label:'Kalimat · Mendeskripsikan orang',
    ja:'田中[たなか]さんはとても==親切[しんせつ]な==先生[せんせい]です。',
    translation:'Pak Tanaka adalah guru yang sangat ramah.',
    note:'Karena diikuti kata benda 先生[せんせい], munculkan な menjadi 親切[しんせつ]な先生[せんせい].',
   },
   dialogue:{
    label:'Percakapan · Menanyakan kabar & tempat tinggal',
    turns:[
     {speaker:'A',ja:'新[あたら]しいアパートはどうですか。',translation:'Apartemen barumu bagaimana?'},
     {speaker:'B',ja:'駅[えき]に近[ちか]くて、とても==便利[べんり]です==よ。',translation:'Dekat stasiun dan sangat praktis lho.'},
    ],
    note:'Di ujung kalimat, 便利[べんり] langsung bertemu です tanpa な.',
   },
   reading:{
    label:'Bacaan singkat · Jalan-jalan ke Nara',
    ja:'奈良[なら]は==有名[ゆうめい]な==観光地[かんこうち]です。公園[こうえん]はとても==静[しず]かです==。秋[あき]はもみじが==きれいです==。',
    translation:'Nara adalah tempat wisata terkenal. Tamannya sangat tenang. Di musim gugur daun musim gugurnya cantik.',
    note:'Perhatikan kontrasnya: 有名[ゆうめい]な観光地[かんこうち] (pakai な) vs 静[しず]かです & きれいです (tanpa な).',
   },
   comparison:{
    heading:'Posisi predikat vs Posisi menerangkan nomina (Sifat な)',
    leftLabel:'Akhir kalimat (Predikat)',
    rightLabel:'Depan kata benda',
    rows:[
     {aspect:'Bentuk',left:'Akar + **です** (tanpa な)',right:'Akar + **な** + N'},
     {aspect:'Contoh',left:'この町[まち]は==にぎやかです==。',right:'==にぎやかな==町[まち]です。',ja:true},
     {aspect:'Kesalahan umum',left:'Jangan tulis にぎやかなです',right:'Jangan lupa な (bukan にぎやか町[まち])'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan taruh な sebelum です',
     wrong:'この部屋[へや]は静[しず]かなです。',
     right:'この部屋[へや]は==静[しず]かです==。',
     reason:'な tidak pernah muncul di depan です—di akhir kalimat cukup 静[しず]かです.',
    },
    {
     kind:'error',
     badge:'Lupa な di depan kata benda',
     wrong:'有名[ゆうめい]レストランです。',
     right:'==有名[ゆうめい]な==レストランです。',
     reason:'有名[ゆうめい] adalah kata sifat な, jadi wajib menambahkan **な** sebelum kata benda レストラン.',
    },
   ],
  },
  writing:{
   heading:'Coba deskripsikan tempat atau orang dengan kata sifat な.',
   prompt:'Tulis 2 kalimat memakai kata sifat な: satu sebagai predikat (〜です) dan satu di depan kata benda (〜な + N).',
   aids:[
    {ja:'静[しず]か',meaning:'tenang'},
    {ja:'便利[べんり]',meaning:'praktis'},
    {ja:'きれい',meaning:'cantik / bersih'},
    {ja:'有名[ゆうめい]',meaning:'terkenal'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Tidak menyelipkan な di depan です.',
    'Menambahkan な tepat di antara kata sifat な dan kata benda.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Predikat',value:'Akar + ==です== (tanpa な)',isJa:true},
    {key:'Depan N',value:'Akar + ==な== + N',isJa:true},
    {key:'Negatif',value:'Akar + ==じゃありません==',isJa:true},
    {key:'Sifat な berakhir い',value:'きれい・有名[ゆうめい]・嫌[きら]い',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'**な hanya dipakai di depan kata benda** (**きれいな花[はな]**), dan **tidak pernah** muncul tepat sebelum です (**きれいです**).',
   reminder:{ja:'ここは==静[しず]かな==町[まち]です。',translation:'Di sini kota yang tenang.'},
   relatedTitle:'Bentuk kata sifat な lainnya',
   related:[
    {ja:'な形容詞[けいようし]じゃありません',meaning:'negatif sopan'},
    {ja:'な形容詞[けいようし]でした',meaning:'lampau sopan'},
    {ja:'い形容詞[けいようし]',meaning:'kata sifat い'},
   ],
  },
  practiceLead:'Cek posisi kata sifat な: tanpa な sebelum です, tapi wajib ada な di depan kata benda.',
 },

 G043:{
  id:'G043',
  strandLabel:'Kata Sifat · Negatif Sifat な',
  meaning:{
   heading:'Menyangkal kata sifat な secara sopan: akar + じゃありません.',
   lead:'Kabar baiknya: cara menyangkal kata sifat な **sama persis dengan kata benda**! Ganti です dengan **じゃありません** (sopan lisan) atau **ではありません** (lebih formal).',
   beforeAfter:{
    beforeLabel:'Bentuk positif',
    beforeText:'今日[きょう]は暇[ひま]です。',
    beforeIsJapanese:true,
    beforeSub:'Hari ini senggang.',
    afterLabel:'Diubah jadi negatif (じゃありません)',
    afterJa:'今日[きょう]は暇[ひま]==じゃありません==。',
    afterSub:'Hari ini tidak senggang.',
   },
   breakdownTitle:'Bedah kalimat · persis pola penyangkalan kata benda',
   tokens:[
    {ja:'今日[きょう]は',role:'Topik',literal:'hari ini'},
    {ja:'暇[ひま]',role:'Akar sifat な (tanpa な)',literal:'senggang'},
    {ja:'==じゃありません==',role:'Negatif sopan',literal:'tidak',focus:true},
   ],
  },
  formation:{
   heading:'Buang です, tempelkan じゃありません atau ではありません.',
   lead:'Jangan pernah memakai akhiran **くないです** untuk kata sifat な—termasuk pada kata yang berakhir huruf い seperti **きれい** (**きれいじゃありません**) dan **有名[ゆうめい]** (**有名[ゆうめい]じゃありません**).',
   chainTitle:'Positif → negatif sifat な',
   chainKind:'transform',
   steps:[
    {form:'Akar + です',label:'静[しず]かです'},
    {form:'Akar + ==じゃありません==',label:'Sopan lisan',focus:true},
    {form:'Akar + ==ではありません==',label:'Sopan formal'},
   ],
   tables:[
    {
     heading:'Contoh penyangkalan kata sifat な',
     headers:['Positif','Negatif lisan sopan','Arti'],
     rows:[
      {cells:['静[しず]かです','静[しず]か==じゃありません==','tidak tenang'],jaCols:[0,1]},
      {cells:['便利[べんり]です','便利[べんり]==じゃありません==','tidak praktis'],jaCols:[0,1]},
      {cells:['きれいです','きれい==じゃありません==','tidak bersih / tidak cantik'],jaCols:[0,1],badge:{text:'Jebakan い!',tone:'sand'}},
      {cells:['有名[ゆうめい]です','有名[ゆうめい]==じゃありません==','tidak terkenal'],jaCols:[0,1],badge:{text:'Jebakan い!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'その町[まち]はにぎやかですか。',translation:'Apakah kota itu ramai?'},
    {speaker:'B',ja:'いいえ、あまりにぎやか==じゃありません==。静[しず]かです。',translation:'Tidak, tidak begitu ramai. Tenang kok.'},
   ],
  },
  examples:{
   heading:'Pakai あまり agar penyangkalan terdengar halus dan sopan.',
   lead:'Menambahkan **あまり** (“tidak begitu”) di depan kata sifat な negatif membuat komentar tentang tempat, makanan, atau orang terasa jauh lebih lembut.',
   sentence:{
    label:'Kalimat · Mengomentari lokasi',
    ja:'この駅[えき]はあまり便利[べんり]==じゃありません==。',
    translation:'Stasiun ini tidak begitu praktis.',
    note:'Sangat umum untuk memberi penilaian secara sopan tanpa terdengar terlalu tajam.',
   },
   dialogue:{
    label:'Percakapan · Menanyakan waktu luang',
    turns:[
     {speaker:'A',ja:'土曜日[どようび]は暇[ひま]ですか。',translation:'Hari Sabtu senggang?'},
     {speaker:'B',ja:'すみません、土曜日[どようび]は暇[ひま]==じゃありません==。アルバイトがあります。',translation:'Maaf, hari Sabtu saya tidak senggang. Ada kerja paruh waktu.'},
    ],
    note:'じゃありません terasa natural untuk percakapan; di email resmi atau esai boleh ganti jadi ではありません.',
   },
   reading:{
    label:'Bacaan singkat · Restoran kecil di sudut jalan',
    ja:'あの店[みせ]はあまり有名[ゆうめい]==ではありません==。建物[たてもの]もきれい==ではありません==。でも、ラーメンがとてもおいしいです。',
    translation:'Toko di sana tidak begitu terkenal. Bangunannya juga tidak rapi/bagus. Tapi ramennya sangat enak.',
    note:'Lihat dua kata sifat な berakhiran い (有名[ゆうめい] dan きれい) yang keduanya disangkal dengan ではありません.',
   },
   comparison:{
    heading:'Negatif sifat な vs Negatif sifat い',
    leftLabel:'Kata sifat な',
    rightLabel:'Kata sifat い',
    rows:[
     {aspect:'Pola',left:'Akar + **じゃありません / ではありません**',right:'Ganti い → **くないです**'},
     {aspect:'Contoh',left:'きれい==じゃありません==。',right:'高[たか]==くないです==。',ja:true},
     {aspect:'Kesamaan',left:'Sama seperti pola kata benda',right:'Khusus kelompok kata sifat い'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'きれい bukan sifat い',
     wrong:'この部屋[へや]はきれくないです。',
     right:'この部屋[へや]はきれい==じゃありません==。',
     reason:'きれい adalah kata sifat な—tidak pernah berubah jadi きれくない. Selalu pakai **きれいじゃありません**.',
    },
    {
     kind:'error',
     badge:'Jangan sisakan な',
     wrong:'静[しず]かなじゃありません。',
     right:'静[しず]か==じゃありません==。',
     reason:'な tidak dipakai sebelum じゃありません—tempelkan langsung ke akarnya (静[しず]か).',
    },
   ],
  },
  writing:{
   heading:'Coba buat dua kalimat penyangkalan sifat な.',
   prompt:'Tulis 2 kalimat memakai じゃありません / ではありません (coba sertakan あまり atau salah satu kata jebakan seperti きれい / 有名[ゆうめい]).',
   aids:[
    {ja:'あまり',meaning:'tidak begitu'},
    {ja:'静[しず]か',meaning:'tenang'},
    {ja:'便利[べんり]',meaning:'praktis'},
    {ja:'じゃありません',meaning:'tidak (sopan)'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Tidak menyisakan な sebelum じゃありません / ではありません.',
    'Tidak memakai くないです untuk kata sifat な seperti きれい atau 有名[ゆうめい].',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Lisan sopan',value:'Akar + ==じゃありません==',isJa:true},
    {key:'Formal',value:'Akar + ==ではありません==',isJa:true},
    {key:'Sopan santai',value:'Akar + ==じゃないです==',isJa:true},
    {key:'Pelembut',value:'あまり + Akar ==じゃありません==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan pakai **くないです** untuk **きれい, 有名[ゆうめい], 元気[げんき]**, dan jangan selipkan **な** sebelum じゃありません.',
   reminder:{ja:'今日[きょう]は暇[ひま]==じゃありません==。',translation:'Hari ini saya tidak senggang.'},
   relatedTitle:'Pasangan sifat な',
   related:[
    {ja:'な形容詞[けいようし]でした',meaning:'lampau positif'},
    {ja:'な形容詞[けいようし]じゃありませんでした',meaning:'lampau negatif'},
    {ja:'い形容詞[けいようし]くないです',meaning:'negatif sifat い'},
   ],
  },
  practiceLead:'Pastikan kata sifat な disangkal dengan じゃありません/ではありません (bukan くないです), terutama untuk きれい dan 有名[ゆうめい].',
 },

 G044:{
  id:'G044',
  strandLabel:'Kata Sifat · Kesukaan',
  meaning:{
   heading:'Menyatakan apa yang kamu suka dengan N が好[す]きです.',
   lead:'Di bahasa Indonesia “suka” terasa seperti kata kerja, tapi di bahasa Jepang **好[す]き** adalah **kata sifat な**! Karena itu, hal yang kamu sukai ditandai dengan partikel **が**, bukan を.',
   beforeAfter:{
    beforeLabel:'Kesalahan umum (menganggap kata kerja)',
    beforeText:'音楽[おんがく]を好[す]きです。',
    beforeIsJapanese:true,
    beforeSub:'Salah partikel (好[す]き bukan kata kerja transitif)',
    afterLabel:'Tandai hal yang disukai dengan が',
    afterJa:'私[わたし]は音楽[おんがく]==が好[す]きです==。',
    afterSub:'Saya suka musik.',
   },
   breakdownTitle:'Bedah kalimat · orangnya topik (は), hal yang disukai subjek (が)',
   tokens:[
    {ja:'私[わたし]は',role:'Orang yang suka',literal:'kalau saya'},
    {ja:'音楽[おんがく]==が==',role:'Hal yang disukai',literal:'musik',focus:true},
    {ja:'==好[す]きです==',role:'Kata sifat な',literal:'suka',focus:true},
   ],
  },
  formation:{
   heading:'Pasang が di belakang hal yang disukai—dan ingat 好[す]き ikut aturan sifat な.',
   lead:'Karena **好[す]き** adalah kata sifat な, di depan kata benda ia memakai **な** (**好[す]きな音楽[おんがく]** = musik kesukaan), dan untuk “sangat suka” ada kata spesial **大好[だいす]きです**.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Orang + は',label:'Yang menyukai (opsional)'},
    {form:'Hal + ==が==',label:'Yang disukai',focus:true},
    {form:'==好[す]きです==',label:'Suka (sifat な)',focus:true},
   ],
   workedParts:['私[わたし]は','日本[にほん]のアニメ==が==','==好[す]きです==。'],
   workedTranslation:'Saya suka anime Jepang.',
   tables:[
    {
     heading:'Variasi tingkat & bentuk dari 好[す]き',
     headers:['Makna','Bentuk Jepang','Contoh'],
     rows:[
      {cells:['Suka','N ==が好[す]きです==','コーヒー==が好[す]きです==。'],jaCols:[1,2]},
      {cells:['Sangat suka','N ==が大好[だいす]きです==','ラーメン==が大好[だいす]きです==。'],jaCols:[1,2],badge:{text:'Favorit',tone:'mint'}},
      {cells:['Tidak begitu suka','N はあまり==好[す]きじゃありません==','納豆[なっとう]はあまり==好[す]きじゃありません==。'],jaCols:[1,2]},
      {cells:['Kesukaan (depan N)','==好[す]きな== + N','==好[す]きな==スポーツは何[なん]ですか。'],jaCols:[1,2],badge:{text:'Pakai な',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'どんな音楽[おんがく]==が好[す]きです==か。',translation:'Kamu suka musik yang seperti apa?'},
    {speaker:'B',ja:'ジャズ==が好[す]きです==。',translation:'Saya suka jazz.'},
   ],
  },
  examples:{
   heading:'Topik obrolan paling ampuh untuk mengakrabkan diri.',
   lead:'Untuk menyatakan hal yang tidak begitu disukai dengan sopan, **あまり好[す]きじゃありません** terdengar jauh lebih ramah daripada langsung bilang “benci”.',
   sentence:{
    label:'Kalimat · Menyatakan favorit',
    ja:'私[わたし]は猫[ねこ]==が大好[だいす]きです==。',
    translation:'Saya sangat suka kucing.',
    note:'大好[だいす]き tidak perlu ditambah とても lagi karena 大[だい] sudah berarti “sangat”.',
   },
   dialogue:{
    label:'Percakapan · Berkenalan lewat hobi',
    turns:[
     {speaker:'A',ja:'アリさんの==好[す]きな==食[た]べ物[もの]は何[なん]ですか。',translation:'Makanan kesukaan Ari apa?'},
     {speaker:'B',ja:'寿司[すし]==が好[す]きです==。天[てん]ぷら==も好[す]きです==。',translation:'Saya suka sushi. Tempura juga suka.'},
    ],
    note:'Kalau suka hal kedua juga, partikel が diganti dengan も (天[てん]ぷらも好[す]きです).',
   },
   reading:{
    label:'Bacaan singkat · Hobi di akhir pekan',
    ja:'私[わたし]はスポーツ==が好[す]きです==。特[とく]にサッカー==が大好[だいす]きです==。でも、水泳[すいえい]はあまり==好[す]きじゃありません==。',
    translation:'Saya suka olahraga. Terutama sepak bola saya sangat suka. Tapi renang saya tidak begitu suka.',
    note:'Lihat pergeseran partikel: が untuk kalimat positif, dan は saat membandingkan/menyangkal (水泳[すいえい]は…).',
   },
   comparison:{
    heading:'好[す]きです (sifat な → が) vs 食[た]べます (verba → を)',
    leftLabel:'N が好[す]きです',
    rightLabel:'N を + Kata kerja',
    rows:[
     {aspect:'Jenis kata',left:'**Kata sifat な** (keadaan perasaan)',right:'**Kata kerja aksi**'},
     {aspect:'Partikel',left:'Selalu memakai **が**',right:'Memakai **を**'},
     {aspect:'Contoh',left:'すし==が好[す]きです==。',right:'すし==を食[た]べます==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Pakai が, bukan を',
     wrong:'すしを好[す]きです。',
     right:'すし==が好[す]きです==。',
     reason:'好[す]き adalah kata sifat な, bukan kata kerja—objek kesukaannya selalu ditandai **が**.',
    },
    {
     kind:'boundary',
     badge:'Jangan katakan とても大好き',
     wrong:'とても大好[だいす]きです。',
     right:'==大好[だいす]きです==。 / とても==好[す]きです==。',
     reason:'大好[だいす]き sudah berarti “sangat suka”, jadi tidak perlu ditambah とても lagi di depannya.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan makanan atau hobimu yang paling kamu suka.',
   prompt:'Tulis 2 kalimat memakai が好[す]きです / が大好[だいす]きです (boleh juga tambah satu hal yang tidak begitu disukai dengan あまり好[す]きじゃありません).',
   aids:[
    {ja:'〜が好[す]きです',meaning:'suka …'},
    {ja:'〜が大好[だいす]きです',meaning:'sangat suka …'},
    {ja:'好[す]きな〜',meaning:'… kesukaan'},
    {ja:'あまり好[す]きじゃありません',meaning:'tidak begitu suka'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Hal yang disukai ditandai partikel が (bukan を).',
    'Jika dipakai di depan kata benda, memakai な (好[す]きな + N).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Suka',value:'N + ==が好[す]きです==',isJa:true},
    {key:'Sangat suka',value:'N + ==が大好[だいす]きです==',isJa:true},
    {key:'Kurang suka',value:'N はあまり==好[す]きじゃありません==',isJa:true},
    {key:'Favorit',value:'==好[す]きな== + N',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu pakai **が** (bukan を) bersama **好[す]き**, dan jangan menumpuk **とても** di depan **大好[だいす]き**.',
   reminder:{ja:'私[わたし]は音楽[おんがく]==が好[す]きです==。',translation:'Saya suka musik.'},
   relatedTitle:'Kata sifat perasaan lainnya',
   related:[
    {ja:'N が嫌[きら]いです',meaning:'tidak suka / benci'},
    {ja:'N が上手[じょうず]です',meaning:'mahir dalam …'},
    {ja:'N が欲[ほ]しいです',meaning:'ingin benda N'},
   ],
  },
  practiceLead:'Pastikan hal yang disukai memakai partikel が (bukan を) dan ikuti aturan kata sifat な.',
 },

 G045:{
  id:'G045',
  strandLabel:'Kata Sifat · Ketidaksukaan',
  meaning:{
   heading:'Menyatakan hal yang tidak disukai dengan N が嫌[きら]いです.',
   lead:'**嫌[きら]い** adalah lawan kata dari 好[す]き—dan sama-sama **kata sifat な** (walaupun berakhiran bunyi い!). Hal yang tidak disukai ditandai partikel **が**.',
   beforeAfter:{
    beforeLabel:'Menyatakan suka',
    beforeText:'辛[から]い料理[りょうり]が好[す]きです。',
    beforeIsJapanese:true,
    beforeSub:'Saya suka makanan pedas.',
    afterLabel:'Menyatakan tidak suka / benci',
    afterJa:'辛[から]い料理[りょうり]==が嫌[きら]いです==。',
    afterSub:'Saya tidak suka makanan pedas.',
   },
   breakdownTitle:'Bedah kalimat · 嫌[きら]い adalah sifat な (bukan sifat い)',
   tokens:[
    {ja:'私[わたし]は',role:'Topik',literal:'kalau saya'},
    {ja:'虫[むし]==が==',role:'Hal yang tidak disukai',literal:'serangga',focus:true},
    {ja:'==嫌[きら]いです==',role:'Kata sifat な',literal:'tidak suka / benci',focus:true},
   ],
  },
  formation:{
   heading:'Perlakukan 嫌[きら]い sebagai kata sifat な: 嫌[きら]いな + N, 嫌[きら]いじゃありません.',
   lead:'Karena nada **嫌[きら]い** cukup kuat (“tidak suka / benci”), untuk bicara tentang makanan atau orang di kehidupan sehari-hari, banyak orang Jepang memilih versi yang lebih halus seperti **あまり好[す]きじゃありません** atau **苦手[にがて]です** (kurang cocok/kurang suka).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Orang + は',label:'Topik (opsional)'},
    {form:'Hal + ==が==',label:'Yang tidak disukai',focus:true},
    {form:'==嫌[きら]いです==',label:'Sifat な',focus:true},
   ],
   workedParts:['私[わたし]は','雨[あめ]の日[ひ]==が==','==嫌[きら]いです==。'],
   workedTranslation:'Saya tidak suka hari hujan.',
   tables:[
    {
     heading:'Spektrum ungkapan tidak suka dari halus sampai kuat',
     headers:['Kadar','Ungkapan','Nuansa & pemakaian'],
     rows:[
      {cells:['Halus','N はあまり==好[す]きじゃありません==','Paling sopan untuk makanan/hobi'],jaCols:[1],badge:{text:'Halus',tone:'mint'}},
      {cells:['Halus / natural','N ==が苦手[にがて]です==','“Kurang cocok / kurang kuat” (sangat alami)'],jaCols:[1]},
      {cells:['Jelas / tegas','N ==が嫌[きら]いです==','Jelas tidak suka (cocok untuk serangga, cuaca, bau)'],jaCols:[1]},
      {cells:['Sangat benci','N ==が大嫌[だいきら]いです==','Sangat kuat—hindari saat bicara soal orang'],jaCols:[1],badge:{text:'Kuat',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'==嫌[きら]いな==食[た]べ物[もの]がありますか。',translation:'Apakah ada makanan yang tidak kamu suka?'},
    {speaker:'B',ja:'ピーマン==が嫌[きら]いです==。',translation:'Saya tidak suka paprika hijau.'},
   ],
  },
  examples:{
   heading:'Gunakan dengan tepat—dan perhatikan nuansa kesopanannya.',
   lead:'**嫌[きら]い** sangat pas untuk bertanya secara umum (**嫌[きら]いな食[た]べ物[もの]** = makanan yang tidak disukai) atau menyebut hal seperti serangga, suara bising, atau cuaca panas.',
   sentence:{
    label:'Kalimat · Hal yang tidak disukai',
    ja:'私[わたし]は虫[むし]==が嫌[きら]いです==。',
    translation:'Saya benci serangga.',
    note:'Untuk hal-hal seperti serangga, panas ekstrem, atau macet, 嫌[きら]い terdengar lugas dan wajar.',
   },
   dialogue:{
    label:'Percakapan · Menanyakan pantangan makanan',
    turns:[
     {speaker:'A',ja:'何[なに]か==嫌[きら]いな==食[た]べ物[もの]はありますか。',translation:'Apakah ada makanan yang kamu tidak suka?'},
     {speaker:'B',ja:'いいえ、特[とく]にありません。何[なん]でも食[た]べます。',translation:'Tidak, tidak ada yang khusus. Saya makan apa saja.'},
    ],
    note:'Di depan 食[た]べ物[もの], 嫌[きら]い wajib memakai な → 嫌[きら]いな食[た]べ物[もの].',
   },
   reading:{
    label:'Bacaan singkat · Soal cuaca',
    ja:'私[わたし]は春[はる]と秋[あき]が好[す]きです。でも、暑[あつ]い夏[なつ]==が嫌[きら]いです==。梅雨[つゆ]の雨[あめ]もあまり好[す]きじゃありません。',
    translation:'Saya suka musim semi dan musim gugur. Tapi saya tidak suka musim panas yang terik. Hujan musim penghujan juga tidak begitu saya suka.',
    note:'Menggabungkan 好[す]き, 嫌[きら]い, dan あまり好[す]きじゃありません memberi gradasi rasa yang natural.',
   },
   comparison:{
    heading:'嫌[きら]いです vs あまり好[す]きじゃありません',
    leftLabel:'N が嫌[きら]いです',
    rightLabel:'N はあまり好[す]きじゃありません',
    rows:[
     {aspect:'Nada',left:'**Tegas / langsung** (“tidak suka / benci”)',right:'**Halus / diplomatis** (“tidak begitu suka”)'},
     {aspect:'Aman untuk tamu/masakan orang?',left:'Bisa terasa terlalu keras',right:'**Jauh lebih sopan** dan aman'},
     {aspect:'Kelompok kata',left:'Kata sifat な (嫌[きら]いな N)',right:'Negatif dari kata sifat な 好[す]き'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'嫌い adalah kata sifat な!',
     wrong:'嫌[きら]い食[た]べ物[もの] / 嫌[きら]くないです',
     right:'==嫌[きら]いな==食[た]べ物[もの] / 嫌[きら]い==じゃありません==',
     reason:'Walaupun berakhiran い, 嫌[きら]い termasuk **kata sifat な**—jadi selalu pakai な di depan nomina dan じゃありません saat disangkal.',
    },
    {
     kind:'error',
     badge:'Pakai が, bukan を',
     wrong:'ピーマンを嫌[きら]いです。',
     right:'ピーマン==が嫌[きら]いです==。',
     reason:'Sama seperti 好[す]き, hal yang tidak disukai selalu ditandai dengan **が**, bukan を.',
    },
   ],
  },
  writing:{
   heading:'Coba sebutkan satu hal yang tidak kamu suka.',
   prompt:'Tulis 2 kalimat memakai が嫌[きら]いです atau 嫌[きら]いな + N (misalnya cuaca, serangga, atau makanan).',
   aids:[
    {ja:'〜が嫌[きら]いです',meaning:'tidak suka / benci …'},
    {ja:'嫌[きら]いな〜',meaning:'… yang tidak disukai'},
    {ja:'虫[むし]',meaning:'serangga'},
    {ja:'辛[から]い料理[りょうり]',meaning:'makanan pedas'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Hal yang tidak disukai memakai partikel が (bukan を).',
    'Mengikuti aturan kata sifat な (嫌[きら]いな + N, bukan 嫌[きら]くない).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Tidak suka',value:'N + ==が嫌[きら]いです==',isJa:true},
    {key:'Sangat benci',value:'N + ==が大嫌[だいきら]いです==',isJa:true},
    {key:'Depan N',value:'==嫌[きら]いな== + N (wajib な!)',isJa:true},
    {key:'Versi halus',value:'あまり好[す]きじゃありません / 苦手[にがて]です',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'**嫌[きら]い adalah kata sifat な** (bukan sifat い) dan memakai partikel **が**. Untuk situasi sopan soal makanan/orang, lebih halus pakai **あまり好[す]きじゃありません**.',
   reminder:{ja:'辛[から]い料理[りょうり]==が嫌[きら]いです==。',translation:'Saya tidak suka makanan pedas.'},
   relatedTitle:'Pasangan perasaan terkait',
   related:[
    {ja:'N が好[す]きです',meaning:'suka'},
    {ja:'N が苦手[にがて]です',meaning:'kurang cocok / kurang suka'},
    {ja:'N が下手[へた]です',meaning:'tidak mahir'},
   ],
  },
  practiceLead:'Ingat dua kunci 嫌[きら]い: memakai partikel が dan masuk kelompok kata sifat な (嫌[きら]いな N, 嫌[きら]いじゃありません).',
 },

 G046:{
  id:'G046',
  strandLabel:'Kata Tanya · Sifat & Jenis',
  meaning:{
   heading:'Menanyakan “yang seperti apa” suatu benda, orang, atau tempat dengan どんな + N.',
   lead:'Kalau mau bertanya **“Tokyo kota yang seperti apa?”** atau **“Kamu suka musik yang seperti apa?”**, taruh **どんな** tepat di depan kata bendanya (**どんな + N**).',
   beforeAfter:{
    beforeLabel:'Bertanya umum (どう)',
    beforeText:'京都[きょうと]はどうですか。',
    beforeIsJapanese:true,
    beforeSub:'Bagaimana Kyoto? (Menanyakan kesan umum)',
    afterLabel:'Bertanya jenis / sifat spesifik (どんな + N)',
    afterJa:'京都[きょうと]は==どんな町[まち]==ですか。',
    afterSub:'Kyoto kota yang seperti apa?',
   },
   breakdownTitle:'Bedah kalimat · どんな wajib menggandeng kata benda',
   tokens:[
    {ja:'京都[きょうと]は',role:'Topik',literal:'Kyoto'},
    {ja:'==どんな==',role:'Kata tanya sifat/jenis',literal:'yang seperti apa',focus:true},
    {ja:'町[まち]ですか',role:'Kategori nomina + tanya',literal:'kota?'},
   ],
  },
  formation:{
   heading:'Tempelkan どんな langsung di depan kata benda—tanpa の tambahan.',
   lead:'Jawabannya biasanya berupa **kata sifat + N** (misalnya 静[しず]かな町[まち]です = kota yang tenang) atau **jenis spesifiknya** (ロック音楽[おんがく]です = musik rock).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'==どんな==',label:'Seperti apa',focus:true},
    {form:'N',label:'Benda / orang / tempat'},
    {form:'ですか / が好[す]きですか',label:'Lanjutan tanya'},
   ],
   workedParts:['==どんな==','映画[えいが]','が好[す]きですか。'],
   workedTranslation:'Film yang seperti apa yang kamu suka?',
   tables:[
    {
     heading:'Pertanyaan どんな + N dan cara menjawabnya',
     headers:['Pertanyaan','Contoh jawaban','Arti jawaban'],
     rows:[
      {cells:['==どんな==人[ひと]ですか。','とても親切[しんせつ]な人[ひと]です。','Orang yang sangat ramah.'],jaCols:[0,1]},
      {cells:['==どんな==町[まち]ですか。','静[しず]かできれいな町[まち]です。','Kota yang tenang dan bersih.'],jaCols:[0,1]},
      {cells:['==どんな==音楽[おんがく]が好[す]きですか。','J-POPが好[す]きです。','Saya suka J-POP.'],jaCols:[0,1],badge:{text:'Kategori',tone:'mint'}},
      {cells:['==どんな==仕事[しごと]をしていますか。','ITのエンジニアです。','Saya insinyur IT.'],jaCols:[0,1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'山田[やまだ]さんは==どんな==人[ひと]ですか。',translation:'Yamada orang yang seperti apa?'},
    {speaker:'B',ja:'明[あか]るくて優[やさ]しい人[ひと]です。',translation:'Orang yang ceria dan baik hati.'},
   ],
  },
  examples:{
   heading:'Bikin obrolan mengalir lebih dalam dari sekadar “ya/tidak”.',
   lead:'Begitu temanmu bilang dia suka film atau baru pindah rumah, langsung sambut dengan **どんな映画[えいが]ですか** atau **どんな部屋[へや]ですか**—percakapan langsung hidup!',
   sentence:{
    label:'Kalimat · Bertanya jenis kesukaan',
    ja:'==どんな==スポーツが好[す]きですか。',
    translation:'Olahraga yang seperti apa yang kamu suka?',
    note:'Mengundang lawan bicara menyebut jenis olahraga atau ciri olahraga favoritnya.',
   },
   dialogue:{
    label:'Percakapan · Mengenal kampung halaman teman',
    turns:[
     {speaker:'A',ja:'バンドンは==どんな==町[まち]ですか。',translation:'Bandung kota yang seperti apa?'},
     {speaker:'B',ja:'涼[すず]しくて、おいしいカフェが多[おお]い町[まち]です。',translation:'Kota yang sejuk dan punya banyak kafe enak.'},
    ],
    note:'Pertanyaan どんな + N sangat alami dijawab memakai kata sifat yang menerangkan kata benda itu.',
   },
   reading:{
    label:'Bacaan singkat · Mencari apartemen',
    ja:'店員[てんいん]：「==どんな==部屋[へや]を探[さが]していますか。」\n客[きゃく]：「駅[えき]から近[ちか]くて、静[しず]かな部屋[へや]がいいです。」',
    translation:'Staf: “Kamar yang seperti apa yang sedang Anda cari?”\nTamu: “Saya ingin kamar yang dekat dari stasiun dan tenang.”',
    note:'Di agen properti atau toko, どんな + N adalah kalimat pertama yang paling sering kamu dengar.',
   },
   comparison:{
    heading:'どんな + N vs どの + N vs どうですか',
    leftLabel:'どんな + N',
    rightLabel:'どの + N / どうですか',
    rows:[
     {aspect:'Menanyakan',left:'**Sifat / jenis / kategori** (“yang seperti apa”)',right:'**どの + N** = memilih dari opsi; **どう** = kesan umum'},
     {aspect:'Contoh',left:'==どんな==本[ほん]が好[す]きですか。',right:'==どの==本[ほん]を買[か]いますか。 / 本[ほん]は==どう==ですか。',ja:true},
     {aspect:'Wajib ada N?',left:'**Ya**, selalu diikuti N',right:'**どの** wajib N; **どう** berdiri sendiri'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Tidak bisa berdiri sendiri',
     wrong:'京都[きょうと]はどんなですか。',
     right:'京都[きょうと]は==どう==ですか。',
     reason:'どんな wajib diikuti kata benda (どんな町[まち]ですか). Kalau tanpa kata benda, pakai **どうですか**.',
    },
    {
     kind:'boundary',
     badge:'Jangan tambah の setelah どんな',
     wrong:'どんなの本[ほん]が好[す]きですか。',
     right:'==どんな==本[ほん]が好[す]きですか。',
     reason:'Sama seperti kata sifat な, どんな langsung menempel pada kata bendanya tanpa の tambahan.',
    },
   ],
  },
  writing:{
   heading:'Coba buat dua pertanyaan untuk mengenal lebih jauh.',
   prompt:'Tulis 2 pertanyaan memakai どんな + kata benda (misalnya menanyakan kota, teman, makanan, atau film).',
   aids:[
    {ja:'どんな町[まち]',meaning:'kota seperti apa'},
    {ja:'どんな人[ひと]',meaning:'orang seperti apa'},
    {ja:'どんな音楽[おんがく]',meaning:'musik seperti apa'},
    {ja:'が好[す]きですか',meaning:'yang disukai?'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'どんな selalu langsung diikuti kata benda tanpa の tambahan.',
    'Tidak membiarkan どんな berdiri sendiri sebelum ですか.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'==どんな== + N + ですか / が好[す]きですか',isJa:true},
    {key:'Arti',value:'“N yang seperti apa?” (sifat/jenis)'},
    {key:'Tanpa N',value:'Pakai ==どうですか== (bukan どんなですか)',isJa:true},
    {key:'Memilih 1 dari opsi',value:'Pakai ==どの== + N',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'**どんな wajib diikuti kata benda** tanpa **の** (**どんな本[ほん]**). Jika tidak ada kata benda setelahnya, ganti jadi **どうですか**.',
   reminder:{ja:'京都[きょうと]は==どんな町[まち]==ですか。',translation:'Kyoto kota yang seperti apa?'},
   relatedTitle:'Kata tanya serupa',
   related:[
    {ja:'どうですか',meaning:'bagaimana (tanpa N)'},
    {ja:'どの + N',meaning:'N yang mana (pilihan)'},
    {ja:'何[なん]の + N',meaning:'N tentang apa / terbuat dari apa'},
   ],
  },
  practiceLead:'Pastikan どんな selalu diikuti kata benda (tanpa の) dan bedakan dari どの + N (memilih) serta どうですか (kesan).',
 },
};
