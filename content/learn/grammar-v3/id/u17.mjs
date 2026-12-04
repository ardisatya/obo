export default {
 G109:{
  id:'G109',
  strandLabel:'Modifikasi Nomina · Klausa V る + N',
  meaning:{
   heading:'Menjelaskan benda dengan kalimat aktif (“… yang dipakai/akan…”) memakai V る + N.',
   lead:'Di bahasa Indonesia kita pakai kata “yang” di belakang benda (**“buku yang saya baca besok”**). Di bahasa Jepang, **tidak ada kata “yang”**—taruh saja **kalimat kata kerja bentuk biasa (V る / V ない)** tepat **di depan kata bendanya**!',
   beforeAfter:{
    beforeLabel:'Urutan Indonesia (Benda + “yang” + Aksi)',
    beforeText:'Buku ==yang akan saya baca besok==',
    beforeIsJapanese:false,
    beforeSub:'Bendanya dulu, baru penjelasannya.',
    afterLabel:'Urutan Jepang (V bentuk biasa + Benda)',
    afterJa:'==明日[あした]読[よ]む==本[ほん]です。',
    afterSub:'Ini adalah buku yang akan saya baca besok.',
   },
   breakdownTitle:'Bedah frasa · penjelasan panjang di kiri, benda intinya selalu di kanan',
   tokens:[
    {ja:'==明日[あした]読[よ]む==',role:'Klausa penjelas (bentuk kamus)',literal:'akan dibaca besok',focus:true},
    {ja:'本[ほん]',role:'Nomina inti',literal:'buku',focus:true},
    {ja:'です',role:'Penutup sopan',literal:'adalah'},
   ],
  },
  formation:{
   heading:'Letakkan verba bentuk biasa langsung di depan nomina.',
   lead:'Dua aturan emas saat menerangkan nomina: (1) kata kerjanya **wajib bentuk biasa**, jangan pernah ます; (2) kalau di dalam klausa penjelas ada subjek (“kue yang **ibu** buat”), subjeknya memakai **が** (atau の), **bukan は**!',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Klausa V biasa (V る / V ない / V ている)',label:'Keterangan “yang …”',focus:true},
    {form:'Nomina inti (N)',label:'Orang / benda / tempat',focus:true},
   ],
   workedParts:['==私[わたし]が毎日[まいにち]使[つか]う==','辞書[じしょ]です。'],
   workedTranslation:'Ini adalah kamus yang saya pakai setiap hari.',
   tables:[
    {
     heading:'Berbagai contoh klausa penjelas V biasa + N',
     headers:['Jenis klausa','Frasa lengkap','Arti'],
     rows:[
      {cells:['Bentuk kamus (V る)','==学校[がっこう]へ行[い]く==バス','bus yang pergi ke sekolah'],jaCols:[1]},
      {cells:['Bentuk sedang (V ている)','==あそこで話[はな]している==人[ひと]','orang yang sedang berbicara di sana'],jaCols:[1],badge:{text:'Populer!',tone:'mint'}},
      {cells:['Bentuk negatif (V ない)','==砂糖[さとう]を入[い]れない==コーヒー','kopi yang tidak diberi gula'],jaCols:[1]},
      {cells:['Dengan subjek が','==母[はは]が作[つく]る==カレー','kari yang ibu buat'],jaCols:[1],badge:{text:'Pakai が!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'あそこで本[ほん]を==読[よ]んでいる==人[ひと]はだれですか。',translation:'Orang yang sedang membaca buku di sana itu siapa?'},
    {speaker:'B',ja:'英語[えいご]の先生[せんせい]です。',translation:'Itu guru bahasa Inggris.'},
   ],
  },
  examples:{
   heading:'Begitu menguasai pola ini, kamu bisa menunjuk orang, barang, dan tempat dengan super tepat.',
   lead:'Seluruh potongan **klausa penjelas + N** bertindak seperti **satu kata benda besar**—jadi kamu bebas menaruhnya sebelum は, を, が, atau に di kalimat yang lebih panjang!',
   sentence:{
    label:'Kalimat · Menunjuk orang di kelas',
    ja:'あそこで眼鏡[めがね]を==かけている==人[ひと]が田中[たなか]さんです。',
    translation:'Orang yang memakai kacamata di sana adalah Pak Tanaka.',
    note:'Seluruh frasa あそこで眼鏡[めがね]をかけている人[ひと] menjadi satu subjek utuh sebelum が.',
   },
   dialogue:{
    label:'Percakapan · Meminjam barang di kelas',
    turns:[
     {speaker:'A',ja:'それは何[なん]のノートですか。',translation:'Itu buku catatan apa?'},
     {speaker:'B',ja:'これは漢字[かんじ]を==練習[れんしゅう]する==ノートです。',translation:'Ini buku catatan untuk berlatih kanji.'},
    ],
    note:'漢字[かんじ]を練習[れんしゅう]する langsung menempel ke ノート tanpa の!',
   },
   reading:{
    label:'Bacaan singkat · Menyiapkan perjalanan',
    ja:'旅行[りょこう]の前[まえ]に、==持[も]って行[い]く==ものをチェックします。これは空港[くうこう]へ==行[い]く==電[でん]車[しゃ]の切符[きっぷ]です。あそこにあるかばんが、今回[こんかい]==使[つか]う==かばんです。',
    translation:'Sebelum bepergian, saya mengecek barang-barang yang akan dibawa. Ini tiket kereta yang pergi ke bandara. Tas yang ada di sana adalah tas yang akan saya pakai kali ini.',
    note:'Perhatikan setiap kata kerja sebelum nomina selalu bentuk biasa: 持[も]って行[い]く, 行[い]く, 使[つか]う.',
   },
   comparison:{
    heading:'Subjek di dalam klausa penjelas: が (benar) vs は (salah)',
    leftLabel:'Subjek + が + V + N',
    rightLabel:'Subjek + は + V + N',
    rows:[
     {aspect:'Status tata bahasa',left:'**Benar & natural!**',right:'**Salah** (は memotong kalimat utama)'},
     {aspect:'Contoh',left:'==友達[ともだち]が住[す]んでいる==町[まち]',right:'友達[ともだち]は住[す]んでいる町[まち] (×)',ja:true},
     {aspect:'Arti',left:'Kota tempat teman saya tinggal',right:'(Membingungkan topik kalimat)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai ます sebelum nomina',
     wrong:'毎日[まいにち]使[つか]います辞書[じしょ]です。',
     right:'毎日[まいにち]==使[つか]う==辞書[じしょ]です。',
     reason:'Kata kerja yang menerangkan kata benda wajib dalam **bentuk biasa** (使[つか]う), tidak pernah bentuk sopan ます.',
    },
    {
     kind:'error',
     badge:'Jangan selipkan の setelah kata kerja',
     wrong:'明日[あした]読[よ]むの本[ほん]です。',
     right:'明日[あした]==読[よ]む==本[ほん]です。',
     reason:'Partikel の hanya menghubungkan dua nomina; kata kerja bentuk biasa **langsung menempel** ke nomina tanpa の.',
    },
   ],
  },
  writing:{
   heading:'Coba jelaskan dua benda atau orang memakai klausa V る + N.',
   prompt:'Tulis 2 kalimat memakai V る / V ている + N (misalnya benda yang sering kamu pakai atau orang di sekitarmu).',
   aids:[
    {ja:'毎日[まいにち]使[つか]う〜',meaning:'… yang dipakai tiap hari'},
    {ja:'よく行[い]く店[みせ]',meaning:'toko/kafe yang sering dikunjungi'},
    {ja:'話[はな]している人[ひと]',meaning:'orang yang sedang bicara'},
    {ja:'〜です',meaning:'adalah …'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Kata kerja sebelum nomina dalam bentuk biasa (bukan ます) tanpa menyisipkan の.',
    'Jika menyebut pelaku di dalam klausa, menandainya dengan が (bukan は).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V (biasa: る / ない / ている) + ==N==',isJa:true},
    {key:'Tanpa の',value:'読[よ]む==本[ほん]== (langsung menempel!)',isJa:true},
    {key:'Subjek klausa',value:'Pakai ==が== (母[はは]==が==作[つく]る料理[りょうり])',isJa:true},
    {key:'Urutan',value:'Penjelasan dulu → Nomina inti di kanan'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan pernah memakai **ます**, menyisipkan **の**, atau memakai **は** untuk subjek di dalam klausa penjelas nomina.',
   reminder:{ja:'これは私[わたし]が毎日[まいにち]==使[つか]う==辞書[じしょ]です。',translation:'Ini adalah kamus yang saya pakai setiap hari.'},
   relatedTitle:'Keluarga modifikasi nomina',
   related:[
    {ja:'V た + N',meaning:'nomina dengan klausa lampau (“yang sudah…”)'},
    {ja:'い-adj + N',meaning:'kata sifat い sebelum nomina'},
    {ja:'な-adj な + N',meaning:'kata sifat な sebelum nomina'},
   ],
  },
  practiceLead:'Ubah kata kerja penjelas menjadi bentuk biasa langsung di depan nomina (tanpa の, tanpa ます, dan subjek memakai が).',
 },

 G110:{
  id:'G110',
  strandLabel:'Modifikasi Nomina · Klausa Lampau V た + N',
  meaning:{
   heading:'Menjelaskan benda dengan kejadian lampau (“… yang kemarin saya beli”) memakai V た + N.',
   lead:'Aturannya persis sama seperti G109, hanya waktunya sekarang **lampau**! Ubah kata kerja penjelasnya ke **bentuk た** (lampau biasa), lalu taruh langsung di depan kata bendanya: **昨日[きのう]買[か]った本[ほん]** (“buku yang saya beli kemarin”).',
   beforeAfter:{
    beforeLabel:'Kalimat lampau biasa',
    beforeText:'昨日[きのう]、このケーキを作[つく]りました。',
    beforeIsJapanese:true,
    beforeSub:'Kemarin saya membuat kue ini.',
    afterLabel:'Dipadatkan jadi frasa nomina (V た + N)',
    afterJa:'これは==昨日[きのう]作[つく]った==ケーキです。',
    afterSub:'Ini adalah kue yang saya buat kemarin.',
   },
   breakdownTitle:'Bedah frasa · bentuk た di kiri + nomina inti di kanan',
   tokens:[
    {ja:'==京都[きょうと]で撮[と]った==',role:'Klausa lampau (bentuk た)',literal:'yang diambil di Kyoto',focus:true},
    {ja:'写真[しゃしん]',role:'Nomina inti',literal:'foto',focus:true},
    {ja:'です',role:'Penutup sopan',literal:'adalah'},
   ],
  },
  formation:{
   heading:'Letakkan verba bentuk た atau なかった langsung di depan nomina.',
   lead:'Sama seperti G109: **jangan pakai ました**, **jangan selipkan の**, dan jika ada pelaku di dalam klausa (“jam tangan yang **ayah** belikan”), pakai partikel **が** (**父[ちち]が買[か]った時計[とけい]**)!',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Klausa lampau biasa (V た / V なかった)',label:'Keterangan “yang sudah …”',focus:true},
    {form:'Nomina inti (N)',label:'Benda / tempat / orang',focus:true},
   ],
   workedParts:['==友達[ともだち]にもらった==','かばんです。'],
   workedTranslation:'Ini adalah tas yang saya terima dari teman.',
   tables:[
    {
     heading:'Contoh alami V た + N dalam percakapan',
     headers:['Situasi','Frasa lengkap','Arti'],
     rows:[
      {cells:['Foto liburan','==海[うみ]で撮[と]った==写真[しゃしん]','foto yang diambil di pantai'],jaCols:[1]},
      {cells:['Hadiah / milik','==母[はは]が送[おく]ってくれた==お菓子[かし]','kue yang dikirimkan ibu'],jaCols:[1],badge:{text:'Pakai が!',tone:'mint'}},
      {cells:['Kejadian tadi','==さっき買[か]った==パン','roti yang dibeli barusan'],jaCols:[1]},
      {cells:['Tempat tinggal dulu','==私[わたし]が生[う]まれた==町[まち]','kota tempat saya dilahirkan'],jaCols:[1],badge:{text:'Asal',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'きれいなネックレスですね！どこで買[か]いましたか。',translation:'Kalungnya cantik sekali! Beli di mana?'},
    {speaker:'B',ja:'これは姉[あね]が==くれた==プレゼントです。',translation:'Ini hadiah yang diberikan kakak perempuan saya.'},
   ],
  },
  examples:{
   heading:'Kunci untuk bercerita tentang foto, oleh-oleh, dan kenangan masa lalu.',
   lead:'Perhatikan betapa rapi kalimat Jepang ketika **V た + N** dipakai sebagai objek dengan を: **昨日[きのう]習[なら]った漢字[かんじ]を復習[ふくしゅう]します** (“Saya mengulang kanji yang dipelajari kemarin”).',
   sentence:{
    label:'Kalimat · Menunjukkan album foto',
    ja:'これは去年[きょねん]の夏[なつ]に==撮[と]った==写真[しゃしん]です。',
    translation:'Ini adalah foto yang diambil musim panas tahun lalu.',
    note:'撮[と]りました → 撮[と]った langsung di depan 写真[しゃしん].',
   },
   dialogue:{
    label:'Percakapan · Membawa oleh-oleh untuk rekan kerja',
    turns:[
     {speaker:'A',ja:'わあ、おいしそう！これは何[なん]ですか。',translation:'Wah, kelihatannya enak! Ini apa?'},
     {speaker:'B',ja:'京都[きょうと]で==買[か]った==抹茶[まっちゃ]クッキーです。どうぞ！',translation:'Ini kukis matcha yang saya beli di Kyoto. Silakan!'},
    ],
    note:'京都[きょうと]で買[か]った + 抹茶[まっちゃ]クッキー = kukis matcha yang dibeli di Kyoto.',
   },
   reading:{
    label:'Bacaan singkat · Barang kesayangan di mejaku',
    ja:'机[つくえ]の上[うえ]に古[ふる]いペンがあります。これは高校[こうこう]に入[はい]ったとき、父[ちち]が==買[か]った==ペンです。少[すこ]し古[ふる]いですが、一番[いちばん]大切[たいせつ]なペンです。',
    translation:'Di atas meja ada pena tua. Ini adalah pena yang ayah belikan saat saya masuk SMA. Agak tua, tapi ini pena yang paling berharga bagi saya.',
    note:'Perhatikan subjek di dalam klausa memakai が (父[ちち]が買[か]ったペン), bukan は.',
   },
   comparison:{
    heading:'V る + N (rutin / akan) vs V た + N (sudah selesai / lampau)',
    leftLabel:'V る + N',
    rightLabel:'V た + N',
    rows:[
     {aspect:'Waktu aksi',left:'**Akan / rutin dilakukan**',right:'**Sudah selesai dilakukan** (lampau)'},
     {aspect:'Contoh',left:'明日[あした]==読[よ]む==本[ほん]',right:'昨日[きのう]==読[よ]んだ==本[ほん]',ja:true},
     {aspect:'Arti',left:'Buku yang akan dibaca besok',right:'Buku yang sudah dibaca kemarin'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai ました sebelum nomina',
     wrong:'昨日[きのう]買[か]いました本[ほん]です。',
     right:'昨日[きのう]==買[か]った==本[ほん]です。',
     reason:'Sebelum nomina wajib memakai **bentuk biasa lampau (V た)**, tidak pernah ました.',
    },
    {
     kind:'error',
     badge:'Jangan lupa ubah は menjadi が di dalam klausa',
     wrong:'母[はは]は作[つく]ったパンです。',
     right:'母[はは]==が作[つく]った==パンです。',
     reason:'Subjek di dalam klausa penjelas nomina wajib memakai **が** (atau の), bukan は.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan dua benda yang punya kenangan dengan V た + N.',
   prompt:'Tulis 2 kalimat memakai V た + N tentang barang yang pernah kamu beli, buat, atau terima dari seseorang.',
   aids:[
    {ja:'昨日[きのう]買[か]った〜',meaning:'… yang dibeli kemarin'},
    {ja:'撮[と]った写真[しゃしん]',meaning:'foto yang diambil'},
    {ja:'友達[ともだち]にもらった〜',meaning:'… yang diterima dari teman'},
    {ja:'作[つく]った料理[りょうり]',meaning:'masakan yang dibuat'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan bentuk た (bukan ました) langsung di depan nomina tanpa の.',
    'Menandai pelaku di dalam klausa dengan が (bukan は).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V (bentuk た) + ==N==',isJa:true},
    {key:'Negatif lampau',value:'V (なかった) + ==N==',isJa:true},
    {key:'Subjek klausa',value:'Pakai ==が== (父[ちち]==が==撮[と]った写真[しゃしん])',isJa:true},
    {key:'Tanpa の',value:'買[か]った==本[ほん]== (langsung menempel)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu ubah ke **bentuk た** sebelum nomina (bukan ました), tanpa **の**, dan ganti subjek klausa menjadi **が**.',
   reminder:{ja:'これは京都[きょうと]で==撮[と]った==写真[しゃしん]です。',translation:'Ini adalah foto yang diambil di Kyoto.'},
   relatedTitle:'Keluarga modifikasi nomina',
   related:[
    {ja:'V る + N',meaning:'klausa non-lampau / rutin'},
    {ja:'V た (普通形[ふつうけい])',meaning:'cara membentuk bentuk た'},
    {ja:'V たことがあります',meaning:'pernah mengalami V'},
   ],
  },
  practiceLead:'Bentuk kata kerja lampau penjelas ke bentuk た langsung di depan nomina (tanpa ました, tanpa の, subjek pakai が).',
 },

 G111:{
  id:'G111',
  strandLabel:'Modifikasi Nomina · Kata Sifat い + N',
  meaning:{
   heading:'Menerangkan kata benda langsung dengan kata sifat い sebelum nomina (い-adj + N).',
   lead:'Di bahasa Indonesia kita bilang “kafe **yang baru**” (benda dulu, sifat di belakang). Di bahasa Jepang, **kata sifat い langsung ditaruh di depan bendanya** tanpa partikel apa pun: **新[あたら]しいカフェ** (“kafe baru”)!',
   beforeAfter:{
    beforeLabel:'Sebagai predikat di akhir kalimat',
    beforeText:'このカフェは新[あたら]しいです。',
    beforeIsJapanese:true,
    beforeSub:'Kafe ini baru.',
    afterLabel:'Menerangkan nomina di depan (い-adj + N)',
    afterJa:'これは==新[あたら]しい==カフェです。',
    afterSub:'Ini adalah kafe yang baru.',
   },
   breakdownTitle:'Bedah frasa · kata sifat い (pertahankan い) langsung menempel ke nomina',
   tokens:[
    {ja:'==おいしい==',role:'Kata sifat い',literal:'enak',focus:true},
    {ja:'ラーメン',role:'Nomina inti',literal:'ramen',focus:true},
    {ja:'を食[た]べました',role:'Predikat',literal:'makan (lampau)'},
   ],
  },
  formation:{
   heading:'Pertahankan huruf い di ujungnya dan tempelkan langsung ke nomina—tanpa な dan tanpa の!',
   lead:'Aturan paling bersih di bahasa Jepang: semua kata sifat い—termasuk bentuk negatifnya (**高[たか]くない店[みせ]** = toko yang tidak mahal)—langsung menempel ke nomina. Cukup waspadai dua kata jebakan: **きれい** dan **有名[ゆうめい]** itu kata sifat **な**, bukan い!',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Kata sifat い (pertahankan い)',label:'大[おお]きい / 高[たか]い / いい',focus:true},
    {form:'Nomina (N)',label:'家[いえ] / 山[やま] / 天気[てんき]',focus:true},
   ],
   workedParts:['駅[えき]の前[まえ]に==大[おお]きい==','本屋[ほんや]があります。'],
   workedTranslation:'Di depan stasiun ada toko buku besar.',
   tables:[
    {
     heading:'Contoh kata sifat い + nomina yang paling sering dipakai',
     headers:['Kata sifat い','Frasa lengkap','Arti'],
     rows:[
      {cells:['新[あたら]しい','==新[あたら]しい==パソコン','laptop baru'],jaCols:[0,1]},
      {cells:['いい (bagus)','==いい==天気[てんき]','cuaca yang bagus'],jaCols:[0,1],badge:{text:'Tetap いい',tone:'mint'}},
      {cells:['面白[おもしろ]い','==面白[おもしろ]い==映画[えいが]','film yang menarik'],jaCols:[0,1]},
      {cells:['Negatif (くない)','==辛[から]くない==カレー','kari yang tidak pedas'],jaCols:[0,1],badge:{text:'Negatif',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'どんな音楽[おんがく]が好[す]きですか。',translation:'Kamu suka musik yang seperti apa?'},
    {speaker:'B',ja:'==明[あか]るい==音楽[おんがく]が好[す]きです。',translation:'Saya suka musik yang ceria.'},
   ],
  },
  examples:{
   heading:'Langsung menghidupkan kalimatmu saat mendeskripsikan makanan, cuaca, dan teman.',
   lead:'Pertanyaan pasangannya adalah **どんな N** (“N yang seperti apa?”)—seperti **どんな本[ほん]を読[よ]みますか** → **短[みじか]くて面白[おもしろ]い本[ほん]を読[よ]みます**!',
   sentence:{
    label:'Kalimat · Rekomendasi restoran',
    ja:'駅[えき]の近[ちか]くに==安[やす]い==レストランがありますよ。',
    translation:'Di dekat stasiun ada restoran yang murah lho.',
    note:'安[やす]い langsung menempel ke レストラン tanpa partikel penghubung.',
   },
   dialogue:{
    label:'Percakapan · Mencari baju di toko',
    turns:[
     {speaker:'A',ja:'どんなシャツを探[さが]していますか。',translation:'Sedang mencari kemeja yang seperti apa?'},
     {speaker:'B',ja:'==白[しろ]い==シャツを探[さが]しています。もう少[すこ]し==小[ちい]さい==サイズはありますか。',translation:'Saya sedang mencari kemeja putih. Apakah ada ukuran yang sedikit lebih kecil?'},
    ],
    note:'白[しろ]いシャツ dan 小[ちい]さいサイズ memperlihatkan cara alami menaruh sifat い tepat di depan nomina.',
   },
   reading:{
    label:'Bacaan singkat · Kucing baru di rumah',
    ja:'昨日[きのう]、==白[しろ]い==子猫[こねこ]がうちに来[き]ました。とても==小[ちい]さい==体[からだ]ですが、==大[おお]きい==声[こえ]で鳴[な]きます。==かわいい==目[め]をしています。',
    translation:'Kemarin seekor anak kucing putih datang ke rumah kami. Tubuhnya sangat kecil, tapi mengeong dengan suara besar. Matanya sangat imut.',
    note:'Semua sifat い (白[しろ]い, 小[ちい]さい, 大[おお]きい, かわいい) berdiri langsung di depan nominanya.',
   },
   comparison:{
    heading:'Kata sifat い + N vs Kata sifat な + N',
    leftLabel:'Kata sifat い + N',
    rightLabel:'Kata sifat な + N',
    rows:[
     {aspect:'Penghubung',left:'**Langsung menempel** (tanpa な / の)',right:'**Wajib pakai な** sebelum nomina'},
     {aspect:'Contoh',left:'==高[たか]い==山[やま]・==いい==人[ひと]',right:'==きれいな==花[はな]・==静[しず]かな==町[まち]',ja:true},
     {aspect:'Jebakan',left:'かわいい・おいしい (tetap sifat い!)',right:'きれい・有名[ゆうめい]・嫌[きら]い (sifat な!)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan tambah の atau な setelah sifat い',
     wrong:'新[あたら]しいのかばんです。',
     right:'==新[あたら]しい==かばんです。',
     reason:'Kata sifat い **langsung menempel** ke nomina—jangan pernah menyisipkan の atau な di antaranya!',
    },
    {
     kind:'boundary',
     badge:'きれい adalah sifat な, bukan い',
     wrong:'きれい花[はな]を買[か]いました。',
     right:'==きれいな==花[はな]を買[か]いました。',
     reason:'Walau berakhir い, **きれい** adalah kata sifat な sehingga wajib memakai **な** sebelum nomina (**きれいな花[はな]**).',
    },
   ],
  },
  writing:{
   heading:'Coba deskripsikan dua benda favoritmu memakai kata sifat い + N.',
   prompt:'Tulis 2 kalimat memakai kata sifat い + N tentang makanan, tempat, atau benda di sekitarmu.',
   aids:[
    {ja:'おいしい料理[りょうり]',meaning:'masakan yang enak'},
    {ja:'新[あたら]しい店[みせ]',meaning:'toko yang baru'},
    {ja:'大[おお]きい公園[こうえん]',meaning:'taman yang besar'},
    {ja:'いい天気[てんき]',meaning:'cuaca yang bagus'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menaruh kata sifat い tepat di depan nomina tanpa menyisipkan の atau な.',
    'Tidak memperlakukan sifat な berakhiran い (seperti きれい / 有名[ゆうめい]) sebagai sifat い.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positif',value:'い-adj + ==N== (tanpa partikel!)',isJa:true},
    {key:'Negatif',value:'〜くない + ==N== (高[たか]くない店[みせ])',isJa:true},
    {key:'Tanya ciri',value:'==どんな== N ですか',isJa:true},
    {key:'Pengecualian な',value:'きれい==な== · 有名[ゆうめい]==な== · 嫌[きら]い==な==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan pernah sisipkan **の** atau **な** sesudah kata sifat い (**新[あたら]しい本[ほん]**, bukan 新[あたら]しいの本[ほん]), dan hafalkan trio jebakan sifat な: **きれい・有名[ゆうめい]・嫌[きら]い**.',
   reminder:{ja:'駅[えき]の近[ちか]くに==おいしい==パン屋[や]があります。',translation:'Di dekat stasiun ada toko roti yang enak.'},
   relatedTitle:'Modifikasi nomina lainnya',
   related:[
    {ja:'な-adj な + N',meaning:'kata sifat な sebelum nomina'},
    {ja:'V る / V た + N',meaning:'klausa kata kerja sebelum nomina'},
    {ja:'N₁ の N₂',meaning:'nomina menerangkan nomina'},
   ],
  },
  practiceLead:'Tempelkan kata sifat い langsung di depan nomina tanpa partikel, dan kenali sifat な berakhiran い (きれい, 有名[ゆうめい]).',
 },

 G112:{
  id:'G112',
  strandLabel:'Modifikasi Nomina · Kata Sifat な + N',
  meaning:{
   heading:'Menerangkan kata benda dengan kata sifat な dengan menyisipkan な (な-adj + な + N).',
   lead:'Kenapa kelompok ini dinamai **kata sifat な**? Persis karena aturan hari ini! Saat ditaruh di depan kata benda, mereka wajib memasang **な** sebagai jembatan (**静[しず]かな町[まち]** = kota yang tenang, **親切[しんせつ]な人[ひと]** = orang yang ramah).',
   beforeAfter:{
    beforeLabel:'Di akhir kalimat (tanpa な)',
    beforeText:'この町[まち]は静[しず]かです。',
    beforeIsJapanese:true,
    beforeSub:'Kota ini tenang.',
    afterLabel:'Di depan kata benda (wajib tambah な!)',
    afterJa:'ここは==静[しず]かな==町[まち]です。',
    afterSub:'Ini adalah kota yang tenang.',
   },
   breakdownTitle:'Bedah frasa · akar kata sifat な + な + nomina',
   tokens:[
    {ja:'有名[ゆうめい]',role:'Kata sifat な',literal:'terkenal'},
    {ja:'==な==',role:'Penghubung wajib',literal:'yang',focus:true},
    {ja:'お寺[てら]',role:'Nomina inti',literal:'kuil',focus:true},
   ],
  },
  formation:{
   heading:'Pasang な tepat di antara kata sifat な dan nominanya—termasuk きれいな dan 有名[ゆうめい]な!',
   lead:'Hafalkan kata sifat な N5 paling sering keluar di depan nomina: **きれい** (cantik/bersih), **有名[ゆうめい]** (terkenal), **静[しず]か** (tenang), **にぎやか** (ramai), **便利[べんり]** (praktis), **親切[しんせつ]** (ramah), **元気[げんき]** (sehat/ceria), dan **好[す]き** (disukai).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Kata sifat な',label:'静[しず]か / きれい / 有名[ゆうめい]'},
    {form:'==な==',label:'Jembatan wajib',focus:true},
    {form:'Nomina (N)',label:'町[まち] / 花[はな] / 店[みせ]',focus:true},
   ],
   workedParts:['京都[きょうと]には==有名[ゆうめい]==','==な==','お寺[てら]がたくさんあります。'],
   workedTranslation:'Di Kyoto ada banyak kuil terkenal.',
   tables:[
    {
     heading:'Kata sifat な populer di depan nomina (wajib pakai な)',
     headers:['Kata sifat な','Frasa lengkap','Arti'],
     rows:[
      {cells:['きれい','==きれいな==公園[こうえん]','taman yang bersih / indah'],jaCols:[0,1],badge:{text:'Berakhir い!',tone:'sand'}},
      {cells:['有名[ゆうめい]','==有名[ゆうめい]な==歌手[かしゅ]','penyanyi terkenal'],jaCols:[0,1],badge:{text:'Berakhir い!',tone:'sand'}},
      {cells:['親切[しんせつ]','==親切[しんせつ]な==先生[せんせい]','guru yang ramah'],jaCols:[0,1]},
      {cells:['好[す]き','一番[いちばん]==好[す]きな==季節[きせつ]','musim yang paling disukai'],jaCols:[0,1],badge:{text:'Favorit',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'どんな町[まち]に住[す]みたいですか。',translation:'Kamu ingin tinggal di kota yang seperti apa?'},
    {speaker:'B',ja:'==便利[べんり]で静[しず]かな==町[まち]に住[す]みたいです。',translation:'Saya ingin tinggal di kota yang praktis dan tenang.'},
   ],
  },
  examples:{
   heading:'Sangat penting untuk membicarakan hobi favorit, kota, dan kepribadian orang.',
   lead:'Perhatikan frasa wajib hafal ini: **好[す]きな食[た]べ物[もの]** (“makanan kesukaan”) dan **大切[たいせつ]な人[ひと]** (“orang yang berharga”)—keduanya memakai **な**!',
   sentence:{
    label:'Kalimat · Bertanya hal favorit',
    ja:'一番[いちばん]==好[す]きな==スポーツは何[なん]ですか。',
    translation:'Olahraga yang paling kamu sukai apa?',
    note:'好[す]き adalah kata sifat な, jadi di depan nomina selalu menjadi 好[す]きな + N.',
   },
   dialogue:{
    label:'Percakapan · Menceritakan guru baru',
    turns:[
     {speaker:'A',ja:'新[あたら]しい先生[せんせい]はどんな人[ひと]ですか。',translation:'Guru barunya orang yang seperti apa?'},
     {speaker:'B',ja:'とても==親切[しんせつ]な==人[ひと]ですよ。いつも笑顔[えがお]です。',translation:'Orang yang sangat ramah lho. Selalu tersenyum.'},
    ],
    note:'Menjawab pertanyaan どんな人[ひと] dengan kata sifat な wajib memakai な sebelum 人[ひと].',
   },
   reading:{
    label:'Bacaan singkat · Kota kelahiranku',
    ja:'私[わたし]のふるさとには==きれいな==川[かわ]と==有名[ゆうめい]な==山[やま]があります。とても==静[しず]かな==町[まち]です。みんな==親切[しんせつ]な==人[ひと]ですから、大好[だいす]きです。',
    translation:'Di kampung halaman saya ada sungai yang jernih dan gunung yang terkenal. Ini kota yang sangat tenang. Karena semua orangnya ramah, saya sangat menyukainya.',
    note:'Empat kata sifat な berderet rapi dengan jembatan な: きれいな, 有名[ゆうめい]な, 静[しず]かな, 親切[しんせつ]な.',
   },
   comparison:{
    heading:'な-adj di akhir kalimat vs di depan nomina',
    leftLabel:'Di akhir kalimat (tanpa な)',
    rightLabel:'Di depan nomina (wajib な)',
    rows:[
     {aspect:'Bentuk',left:'**Akar + です** (tanpa な!)',right:'**Akar + な + Nomina**'},
     {aspect:'Contoh 1',left:'この花[はな]は==きれいです==。',right:'これは==きれいな==花[はな]です。',ja:true},
     {aspect:'Contoh 2',left:'この駅[えき]は==便利[べんり]です==。',right:'ここは==便利[べんり]な==駅[えき]です。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Lupa な sebelum nomina',
     wrong:'静[しず]か部屋[へや]で勉強[べんきょう]します。',
     right:'==静[しず]かな==部屋[へや]で勉強[べんきょう]します。',
     reason:'Di depan nomina, kata sifat な **wajib membawa な** (**静[しず]かな部屋[へや]**).',
    },
    {
     kind:'error',
     badge:'Jangan pakai の sebagai pengganti な',
     wrong:'好[す]きの音楽[おんがく]を聞[き]きます。',
     right:'==好[す]きな==音楽[おんがく]を聞[き]きます。',
     reason:'好[す]き adalah kata sifat な (bukan kata benda)—penghubungnya selalu **な** (**好[す]きな音楽[おんがく]**), bukan の.',
    },
   ],
  },
  writing:{
   heading:'Coba perkenalkan kota atau hal favoritmu dengan kata sifat な + N.',
   prompt:'Tulis 2 kalimat memakai な-adj + な + N (misalnya tentang tempat terkenal, makanan kesukaan, atau temanmu).',
   aids:[
    {ja:'きれいな〜',meaning:'… yang indah/bersih'},
    {ja:'有名[ゆうめい]な〜',meaning:'… yang terkenal'},
    {ja:'好[す]きな〜',meaning:'… yang disukai'},
    {ja:'親切[しんせつ]な人[ひと]',meaning:'orang yang ramah'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menyertakan な (bukan の atau kosong) di antara kata sifat な dan nominanya.',
    'Tidak menaruh な di akhir kalimat tepat sebelum です.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Di depan N',value:'な-adj + ==な== + N',isJa:true},
    {key:'Di akhir kalimat',value:'な-adj + です (tanpa な!)',isJa:true},
    {key:'Jebakan ujung い',value:'きれい==な== · 有名[ゆうめい]==な== · 嫌[きら]い==な==',isJa:true},
    {key:'Favorit',value:'一番[いちばん]==好[す]きな== N',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu pasang **な** sebelum nomina (termasuk **きれいな, 有名[ゆうめい]な, 好[す]きな**), dan jangan pernah menggantinya dengan **の**.',
   reminder:{ja:'ここは==静[しず]かな==町[まち]です。',translation:'Ini adalah kota yang tenang.'},
   relatedTitle:'Modifikasi nomina lainnya',
   related:[
    {ja:'い-adj + N',meaning:'kata sifat い sebelum nomina'},
    {ja:'V る / V た + N',meaning:'klausa kata kerja sebelum nomina'},
    {ja:'な-adj で',meaning:'menyambung dua kata sifat な'},
   ],
  },
  practiceLead:'Sisipkan な sebelum nomina untuk semua kata sifat な (termasuk きれい, 有名[ゆうめい], dan 好[す]き), jangan pakai の.',
 },

 G113:{
  id:'G113',
  strandLabel:'Kemampuan · Mahir (上手[じょうず])',
  meaning:{
   heading:'Memuji seseorang mahir atau jago dalam suatu bidang dengan N が上手[じょうず]です.',
   lead:'Mau memuji temanmu **“Kamu jago banget bahasa Jepang!”** atau bilang **“Kakak saya pintar memasak”**? Gunakan kata sifat な **N が上手[じょうず]です**! Ingat etiket emas budaya Jepang: **上手[じょうず] dipakai untuk memuji ORANG LAIN**, bukan untuk menyombongkan diri sendiri!',
   beforeAfter:{
    beforeLabel:'Hanya menyatakan bisa',
    beforeText:'アリさんは料理[りょうり]を作[つく]ります。',
    beforeIsJapanese:true,
    beforeSub:'Ari memasak.',
    afterLabel:'Memuji keahliannya (N が上手[じょうず]です)',
    afterJa:'アリさんは料理[りょうり]==が上手[じょうず]です==。',
    afterSub:'Ari pintar memasak.',
   },
   breakdownTitle:'Bedah kalimat · bidang keahlian ditandai が + 上手[じょうず]です',
   tokens:[
    {ja:'田中[たなか]さんは',role:'Orang yang dipuji',literal:'Pak Tanaka'},
    {ja:'英語[えいご]==が==',role:'Bidang keahlian',literal:'bahasa Inggris',focus:true},
    {ja:'==上手[じょうず]です==',role:'“Mahir / pandai”',literal:'pandai / jago',focus:true},
   ],
  },
  formation:{
   heading:'Pasangkan bidang keahlian dengan が上手[じょうず]です.',
   lead:'Sama seperti 好[す]き, **上手[じょうず]** adalah **kata sifat な** dan objeknya memakai partikel **が** (**ピアノが上手[じょうず]です**, atau dengan verba: **絵[え]を描[か]くのが上手[じょうず]です**). Untuk diri sendiri, orang Jepang tidak bilang 私[わたし]は上手[じょうず]です—mereka memakai **得意[とくい]です** (“bidang andalan saya”) atau merendah dengan **まだまだです** (“masih belum seberapa”)!',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Orang + は',label:'Orang lain yang dipuji'},
    {form:'Bidang (N / V るの) + ==が==',label:'Keahlian (wajib が)',focus:true},
    {form:'==上手[じょうず]です==',label:'Mahir (sifat な)',focus:true},
   ],
   workedParts:['姉[あね]は','ピアノ==が==','==上手[じょうず]です==。'],
   workedTranslation:'Kakak perempuan saya pandai bermain piano.',
   tables:[
    {
     heading:'Memuji dengan 上手[じょうず] & merespons pujian dengan natural',
     headers:['Situasi','Contoh kalimat','Catatan'],
     rows:[
      {cells:['Memuji bidang','マリアさんは日本語[にほんご]==が上手[じょうず]です==ね！','Sangat ramah dengan partikel ね'],jaCols:[1],badge:{text:'Pujian',tone:'mint'}},
      {cells:['Memuji aksi','母[はは]はケーキを作[つく]るの==が上手[じょうず]です==。','Gabung dengan V るのが'],jaCols:[1]},
      {cells:['Merespons pujian','いいえ、まだまだです。','Rendah hati khas Jepang!'],jaCols:[1],badge:{text:'Etika',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'わあ、日本語[にほんご]==が上手[じょうず]です==ね！',translation:'Wah, bahasa Jepangmu bagus sekali ya!'},
    {speaker:'B',ja:'いいえ、まだまだです。ありがとうございます。',translation:'Ah tidak, masih jauh kok. Terima kasih.'},
   ],
  },
  examples:{
   heading:'Ungkapan pujian paling hangat dalam pergaulan sehari-hari di Jepang.',
   lead:'Perhatikan juga cara baca kanjinya: **上[うえ]** (atas) + **手[て]** (tangan) dibaca **じょうず** (bukan うえて)! Secara kiasan, “tangan yang terampil”.',
   sentence:{
    label:'Kalimat · Memuji keahlian teman',
    ja:'リナさんは絵[え]==がとても上手[じょうず]です==。',
    translation:'Rina sangat pandai menggambar.',
    note:'Keahlian (絵[え]) ditandai partikel が sebelum 上手[じょうず]です.',
   },
   dialogue:{
    label:'Percakapan · Mencicipi masakan teman',
    turns:[
     {speaker:'A',ja:'うわあ、おいしい！キムさんは本当[ほんとう]に料理[りょうり]==が上手[じょうず]です==ね。',translation:'Wah, enak sekali! Kim benar-benar jago masak ya.'},
     {speaker:'B',ja:'本当[ほんとう]ですか。うれしいです！',translation:'Benarkah? Senang dengarnya!'},
    ],
    note:'Memuji teman dengan 上手[じょうず]ですね selalu mencairkan suasana.',
   },
   reading:{
    label:'Bacaan singkat · Bakat di kelas kami',
    ja:'私[わたし]のクラスにはいろいろな人[ひと]がいます。トムさんはギター==が上手[じょうず]です==。ユキさんはダンス==がとても上手[じょうず]です==。そして、アリさんは漢字[かんじ]を書[か]くの==が上手[じょうず]です==。',
    translation:'Di kelas saya ada bermacam-macam orang. Tom pandai bermain gitar. Yuki sangat jago menari. Dan Ari pandai menulis kanji.',
    note:'Lihat dua variasinya: nomina langsung (ギターが上手[じょうず]) dan kata kerja + の (書[か]くのが上手[じょうず]).',
   },
   comparison:{
    heading:'上手[じょうず] (untuk orang lain) vs 得意[とくい] (boleh untuk diri sendiri)',
    leftLabel:'N が上手[じょうず]です',
    rightLabel:'N が得意[とくい]です',
    rows:[
     {aspect:'Cocok untuk',left:'**Memuji orang lain** (teman, keluarga)',right:'**Diri sendiri** maupun orang lain (“andalan”)'},
     {aspect:'Kesan jika ke diri sendiri',left:'Terdengar agak sombong',right:'Natural saat wawancara / perkenalan diri'},
     {aspect:'Contoh',left:'姉[あね]は歌[うた]==が上手[じょうず]です==。',right:'私[わたし]は数学[すうがく]==が得意[とくい]です==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'上手 memakai が, bukan を',
     wrong:'彼[かれ]はテニスを上手[じょうず]です。',
     right:'彼[かれ]はテニス==が上手[じょうず]です==。',
     reason:'Karena 上手[じょうず] adalah kata sifat な, bidang keahliannya wajib ditandai partikel **が**, bukan を.',
    },
    {
     kind:'boundary',
     badge:'Hindari memuji diri sendiri dengan 上手',
     wrong:'私[わたし]は日本語[にほんご]が上手[じょうず]です。',
     right:'私[わたし]は==少[すこ]し話[はな]せます==。',
     reason:'Di budaya Jepang, menyebut diri sendiri 上手[じょうず] terkesan sombong—pakai 得意[とくい] atau ungkapkan kemampuan secara sederhana.',
    },
   ],
  },
  writing:{
   heading:'Coba puji keahlian dua orang di sekitarmu dengan が上手[じょうず]です.',
   prompt:'Tulis 2 kalimat memakai N が上手[じょうず]です (atau V るのが上手[じょうず]です) tentang teman atau anggota keluargamu.',
   aids:[
    {ja:'〜が上手[じょうず]です',meaning:'pandai dalam …'},
    {ja:'料理[りょうり]・スポーツ',meaning:'memasak / olahraga'},
    {ja:'歌[うた]・絵[え]',meaning:'menyanyi / menggambar'},
    {ja:'とても上手[じょうず]です',meaning:'sangat pandai'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan partikel が (bukan を) di depan 上手[じょうず]です.',
    'Memakai 上手[じょうず] untuk memuji orang lain, bukan menyombongkan diri sendiri.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Dengan nomina',value:'Orang は N ==が上手[じょうず]です==',isJa:true},
    {key:'Dengan verba',value:'Orang は V るの==が上手[じょうず]です==',isJa:true},
    {key:'Di depan N',value:'==上手[じょうず]な==絵[え] (kata sifat な!)',isJa:true},
    {key:'Jawab pujian',value:'いいえ、まだまだです。',isJa:true},
   ],
   exceptionTitle:'Etika penting',
   exceptionBody:'Selalu pakai partikel **が** (**N が上手[じょうず]です**), dan gunakan **上手[じょうず]** untuk memuji **orang lain**, bukan diri sendiri!',
   reminder:{ja:'アリさんは料理[りょうり]==がとても上手[じょうず]です==。',translation:'Ari sangat pandai memasak.'},
   relatedTitle:'Pasangan kemampuan',
   related:[
    {ja:'N が下手[へた]です',meaning:'kurang mahir (kebalikannya)'},
    {ja:'V るのが好[す]きです',meaning:'suka melakukan V'},
    {ja:'N が得意[とくい]です',meaning:'bidang andalan (diri sendiri)'},
   ],
  },
  practiceLead:'Gunakan partikel が sebelum 上手[じょうず]です (kata sifat な) dan perhatikan pemakaiannya untuk memuji orang lain.',
 },

 G114:{
  id:'G114',
  strandLabel:'Kemampuan · Kurang Mahir (下手[へた])',
  meaning:{
   heading:'Mengatakan “kurang pandai / payah dalam …” dengan N が下手[へた]です.',
   lead:'Kebalikan persis dari 上手[じょうず] adalah **N が下手[へた]です** (kata sifat な, dibaca **へた**). Dan etika pakainya juga kebalikannya: **下手[へた] aman dan rendah hati untuk diri sendiri**, tapi **hindari mengatakannya langsung ke orang lain** karena terasa menyakitkan!',
   beforeAfter:{
    beforeLabel:'Memuji orang lain (上手[じょうず])',
    beforeText:'姉[あね]は歌[うた]が上手[じょうず]です。',
    beforeIsJapanese:true,
    beforeSub:'Kakak saya pandai menyanyi.',
    afterLabel:'Merendah tentang diri sendiri (下手[へた])',
    afterJa:'私[わたし]は歌[うた]==が下手[へた]です==。',
    afterSub:'Saya kurang pandai menyanyi.',
   },
   breakdownTitle:'Bedah kalimat · bidang yang kurang dikuasai + が + 下手[へた]です',
   tokens:[
    {ja:'私[わたし]は',role:'Diri sendiri',literal:'saya'},
    {ja:'絵[え]==が==',role:'Bidang (wajib が)',literal:'menggambar',focus:true},
    {ja:'==下手[へた]です==',role:'“Kurang pandai”',literal:'kurang mahir',focus:true},
   ],
  },
  formation:{
   heading:'Pasangkan bidang dengan が下手[へた]です.',
   lead:'Sama seperti 上手[じょうず], **下手[へた]** adalah kata sifat な dengan partikel **が** (**スポーツが下手[へた]です**, **歌[うた]うのが下手[へた]です**). Kalau harus membicarakan kelemahan orang lain, jangan bilang 下手[へた]—pakailah **あまり上手[じょうず]じゃありません** (“kurang begitu mahir”) atau **苦手[にがて]です** (“kurang jago/kurang suka”)!',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'私[わたし]は (diri sendiri)',label:'Subjek (paling aman diri sendiri)'},
    {form:'Bidang (N / V るの) + ==が==',label:'Bidang kelemahan (wajib が)',focus:true},
    {form:'==下手[へた]です==',label:'Kurang pandai (sifat な)',focus:true},
   ],
   workedParts:['私[わたし]は','料理[りょうり]==が==','==下手[へた]です==。'],
   workedTranslation:'Saya kurang pandai memasak.',
   tables:[
    {
     heading:'Mengungkapkan kelemahan dengan 下手[へた] & cara yang lebih halus',
     headers:['Ungkapan','Nuansa & target','Contoh'],
     rows:[
      {cells:['N ==が下手[へた]です==','Jujur / merendah (diri sendiri)','私[わたし]は字[じ]==が下手[へた]です==。'],jaCols:[0,2],badge:{text:'Diri sendiri',tone:'mint'}},
      {cells:['V るの==が下手[へた]です==','Dengan kata kerja','私[わたし]は泳[およ]ぐの==が下手[へた]です==。'],jaCols:[0,2]},
      {cells:['あまり==上手[じょうず]じゃありません==','Lebih halus & sopan','まだ日本語[にほんご]があまり==上手[じょうず]じゃありません==。'],jaCols:[0,2],badge:{text:'Halus',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'一緒[いっしょ]にカラオケへ行[い]きませんか。',translation:'Mau pergi karaoke bareng nggak?'},
    {speaker:'B',ja:'行[い]きたいです！でも、私[わたし]は歌[うた]==が下手[へた]です==よ。',translation:'Mau dong! Tapi saya kurang pandai menyanyi lho.'},
   ],
  },
  examples:{
   heading:'Pas untuk merendah dengan santai saat ngobrol akrab bersama teman.',
   lead:'Perhatikan kanjinya yang sangat logis: **上[じょう]手[ず]** (“tangan atas” = terampil) lawannya **下[へ]手[た]** (“tangan bawah” = kurang terampil)!',
   sentence:{
    label:'Kalimat · Merendah tentang tulisan tangan',
    ja:'私[わたし]は漢字[かんじ]を書[か]くの==が下手[へた]です==。',
    translation:'Saya kurang pandai menulis kanji.',
    note:'Menggabungkan V るのが (Unit 15) dengan 下手[へた]です.',
   },
   dialogue:{
    label:'Percakapan · Saling menyemangati teman',
    turns:[
     {speaker:'A',ja:'私[わたし]は本当[ほんとう]にスポーツ==が下手[へた]です==…。',translation:'Saya benar-benar payah dalam olahraga…'},
     {speaker:'B',ja:'そんなことないですよ！でも、絵[え]はとても上手[じょうず]じゃないですか。',translation:'Enggak gitu kok! Lagi pula kamu jago banget gambar kan!'},
    ],
    note:'下手[へた] terasa sangat wajar dan rendah hati ketika dipakai untuk diri sendiri.',
   },
   reading:{
    label:'Bacaan singkat · Suka tapi belum jago',
    ja:'私[わたし]は料理[りょうり]を作[つく]るのが好[す]きですが、まだ少[すこ]し==下手[へた]です==。先週[せんしゅう]もケーキを失敗[しっぱい]しました。でも、毎日[まいにち]練習[れんしゅう]しています。',
    translation:'Saya suka memasak, tapi masih agak kurang mahir. Minggu lalu pun saya gagal bikin kue. Tapi saya berlatih setiap hari.',
    note:'Perpaduan 好[す]きです (suka) + 下手[へた]です (kurang mahir) memakai が (kontras) sangat umum.',
   },
   comparison:{
    heading:'上手[じょうず] vs 下手[へた]: Jangan sampai terbalik target sosialnya!',
    leftLabel:'N が上手[じょうず]です',
    rightLabel:'N が下手[へた]です',
    rows:[
     {aspect:'Untuk diri sendiri',left:'**Hindari** (terkesan sombong)',right:'**Aman & rendah hati**'},
     {aspect:'Untuk orang lain',left:'**Sangat bagus** (pujian hangat)',right:'**Hindari** (terasa kasar / menyinggung)'},
     {aspect:'Bacaan kanji',left:'==じょうず==',right:'==へた==',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'下手 memakai が, bukan を',
     wrong:'私[わたし]はダンスを下手[へた]です。',
     right:'私[わたし]はダンス==が下手[へた]です==。',
     reason:'Sama seperti 上手[じょうず] dan 好[す]き, kata sifat な **下手[へた]** selalu berpasangan dengan **が**, bukan を.',
    },
    {
     kind:'boundary',
     badge:'Jangan bilang orang lain 下手 langsung di depannya',
     wrong:'あなたは英語[えいご]が下手[へた]です。',
     right:'私[わたし]は英語[えいご]==が下手[へた]です==。',
     reason:'Menyebut orang lain 下手[へた] terdengar sangat kasar—gunakan **下手[へた]** untuk merendah tentang diri sendiri.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan dua hal yang masih ingin kamu latih dengan が下手[へた]です.',
   prompt:'Tulis 2 kalimat tentang dirimu sendiri memakai N が下手[へた]です atau V るのが下手[へた]です.',
   aids:[
    {ja:'〜が下手[へた]です',meaning:'kurang mahir dalam …'},
    {ja:'歌[うた]・絵[え]・料理[りょうり]',meaning:'menyanyi / gambar / masak'},
    {ja:'〜のが下手[へた]です',meaning:'kurang pandai melakukan …'},
    {ja:'あまり上手[じょうず]じゃありません',meaning:'tidak terlalu pandai (halus)'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan partikel が (bukan を) di depan 下手[へた]です.',
    'Menggunakannya secara sopan untuk diri sendiri (tidak menyebut orang lain 下手[へた] langsung).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Dengan nomina',value:'私[わたし]は N ==が下手[へた]です==',isJa:true},
    {key:'Dengan verba',value:'私[わたし]は V るの==が下手[へた]です==',isJa:true},
    {key:'Lebih halus',value:'あまり==上手[じょうず]じゃありません==',isJa:true},
    {key:'Bacaan kanji',value:'下手[へた] = ==へた== (sifat な)',isJa:true},
   ],
   exceptionTitle:'Etika penting',
   exceptionBody:'Selalu pakai **が** (**N が下手[へた]です**), dan pakai **下手[へた]** hanya untuk merendah tentang **diri sendiri**, jangan ke lawan bicara!',
   reminder:{ja:'私[わたし]は歌[うた]==が下手[へた]です==。',translation:'Saya kurang pandai menyanyi.'},
   relatedTitle:'Pasangan kemampuan',
   related:[
    {ja:'N が上手[じょうず]です',meaning:'mahir / pandai (untuk orang lain)'},
    {ja:'V るのが好[す]きです',meaning:'suka melakukan V'},
    {ja:'N が苦手[にがて]です',meaning:'kurang jago / kurang nyaman'},
   ],
  },
  practiceLead:'Pasangkan 下手[へた] (bacaan へた, kata sifat な) dengan partikel が dan perhatikan etika pemakaiannya untuk diri sendiri.',
 },
};
