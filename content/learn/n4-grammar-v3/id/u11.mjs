export default {
 G071:{
  id:'G071',
  strandLabel:'Perasaan & Persepsi · Tanda Perasaan Orang Lain (がる)',
  meaning:{
   heading:'Menggambarkan reaksi perasaan atau sensasi orang lain yang tampak berulang.',
   lead:'Dalam bahasa Jepang, kita tidak bisa membaca isi hati orang lain secara langsung—karena itu menyebut `彼[かれ]は寒[さむ]いです` terdengar janggal! Sebagai gantinya, ubah kata sifat perasaan itu menjadi verba ==〜がる== (`寒[さむ]がる`, `怖[こわ]がる`, `嫌[いや]がる`) untuk melukiskan **tanda reaksi yang terlihat nyata dari luar** (seperti menggigil, mundur ketakutan, atau mengeluh).',
   beforeAfter:{
    beforeLabel:'Perasaan diri sendiri (kata sifat langsung)',
    beforeText:'私[わたし]は冬[ふゆ]になると寒[さむ]いです。',
    beforeIsJapanese:true,
    beforeSub:'Kalau musim dingin tiba, saya merasa dingin.',
    afterLabel:'Reaksi orang lain yang terlihat (〜がる)',
    afterJa:'兄[あに]は冬[ふゆ]になるとすぐ==寒[さむ]がります==。',
    afterSub:'Kakak saya kalau musim dingin tiba langsung kelihatan kedinginan.',
   },
   breakdownTitle:'Bedah peran kalimat · akar kata sifat perasaan + がる (verba Grup 1)',
   tokens:[
    {ja:'兄[あに]は',role:'Orang ketiga (pelaku)',literal:'kakak laki-laki saya'},
    {ja:'冬[ふゆ]になるとすぐ',role:'Kebiasaan berulang',literal:'begitu musim dingin langsung'},
    {ja:'==寒[さむ]がります==',role:'Tampak kedinginan (V Grup 1)',literal:'menunjukkan rasa dingin',focus:true},
   ],
   contextSignals:['寒[さむ]がる / 暑[あつ]がる','怖[こわ]がる (takut pada)','嫌[いや]がる (tidak suka / ogah)','恥[は]ずかしがる / 寂[さび]しがる'],
  },
  formation:{
   heading:'Buang い pada sifat い atau だ pada sifat な, lalu tempelkan がる.',
   lead:'Aturannya super rapi: **buang い / だ → + **==がる== (`寒[さむ]い → 寒[さむ]==がる==`, `怖[こわ]い → 怖[こわ]==がる==`, `嫌[いや]だ → 嫌[いや]==がる==`). Setelah ditempeli がる, kata sifat itu **berubah total menjadi verba Grup 1** (`寒[さむ]がります`, `寒[さむ]がらない`, `寒[さむ]がった`)!',
   chainTitle:'Sifat perasaan (buang い / だ) → + がる (V Grup 1)',
   chainKind:'transform',
   steps:[
    {form:'寒[さむ]い · 怖[こわ]い · 嫌[いや]だ',label:'Kata sifat perasaan'},
    {form:'Buang い / だ',label:'寒[さむ] · 怖[こわ] · 嫌[いや]'},
    {form:'==＋ がる / がります==',label:'寒[さむ]がる · 怖[こわ]がる · 嫌[いや]がる',focus:true},
   ],
   tables:[
    {
     heading:'Kata sifat perasaan yang paling sering memakai 〜がる',
     headers:['Asal','Bentuk 〜がる','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['寒[さむ]い / 暑[あつ]い','==寒[さむ]がる== / ==暑[あつ]がる==','弟[おとうと]は少[すこ]し涼[すず]しくなるとすぐ==寒[さむ]がります==。','Adik langsung kelihatan kedinginan begitu agak sejuk.'],
       jaCols:[0,1,2],
       badge:{text:'Sensasi suhu',tone:'mint'},
      },
      {
       cells:['怖[こわ]い / 痛[いた]い','==怖[こわ]がる== / ==痛[いた]がる==','うちの犬[いぬ]は雷[かみなり]の音[おと]をとても==怖[こわ]がります==。','Anjing kami sangat takut pada suara petir.'],
       jaCols:[0,1,2],
       badge:{text:'Objek pakai を!',tone:'sand'},
      },
      {
       cells:['嫌[いや]だ / 残念[ざんねん]だ','==嫌[いや]がる== / ==残念[ざんねん]がる==','子[こ]どもは苦[にが]い薬[くすり]を==嫌[いや]がります==。','Anak-anak tidak suka (menolak) obat pahit.'],
       jaCols:[0,1,2],
      },
     ],
    },
   ],
   constraintNote:'**Aturan emas partikel & subjek:** **(1)** Jangan pernah memakai 〜がる untuk perasaanmu sendiri sekarang (pakai `寒[さむ]いです`, bukan `寒[さむ]がります`). **(2)** Karena 〜がる adalah **verba**, objek rasa takut/tidak suka ditandai partikel **を** (`雷[かみなり]==を==怖[こわ]がる`), bukan が!',
   qa:[
    {speaker:'A',ja:'お宅[たく]の猫[ねこ]ちゃん、お風呂[ふろ]は大丈夫[だいじょうぶ]ですか。',translation:'Kucing di rumah Anda tidak apa-apa kalau dimandikan?'},
    {speaker:'B',ja:'いいえ、水[みず]をとても==嫌[いや]がります==。すぐ逃[に]げてしまうんです。',translation:'Enggak, dia benci sekali air. Langsung kabur terus.'},
   ],
  },
  examples:{
   heading:'Kunci melaporkan karakter, kebiasaan, atau reaksi umum orang lain dan hewan peliharaan secara alami.',
   lead:'Perhatikan bedanya dengan **〜がっている** (G072): bentuk kamus/ます **〜がる** menggambarkan **kebiasaan atau sifat umum** (`いつも怖[こわ]がります`), sedangkan **〜がっている** melaporkan **reaksi yang tampak tepat sekarang**.',
   sentence:{
    label:'Kalimat · Kebiasaan kedinginan di musim dingin',
    ja:'兄[あに]は冬[ふゆ]になるとすぐ==寒[さむ]がります==。',
    translation:'Kakak saya begitu musim dingin tiba langsung kedinginan.',
    note:'寒[さむ]い → buang い → 寒[さむ]がります (sifat kebiasaan kakak).',
   },
   dialogue:{
    label:'Percakapan · Sifat anak kecil saat bertemu orang baru',
    turns:[
     {speaker:'A',ja:'ゆいちゃん、人前[ひとまえ]で歌[うた]うのは好[す]きですか。',translation:'Yui-chan suka menyanyi di depan orang banyak nggak?'},
     {speaker:'B',ja:'家[いえ]では元気[げんき]ですが、知[し]らない人[ひと]の前[まえ]ではいつも==恥[は]ずかしがります==。',translation:'Di rumah ceria, tapi di depan orang asing selalu malu-malu.'},
    ],
    note:'恥[は]ずかしい → buang い → 恥[は]ずかしがります.',
   },
   reading:{
    label:'Bacaan singkat · Merawat anak anjing baru',
    ja:'先月[せんげつ]、家[いえ]に小[ちい]さな犬[いぬ]が来[き]ました。一人[ひとり]で留守番[るすばん]をさせるとすぐ==寂[さび]しがります==。また、掃除機[そうじき]の大[おお]きな音[おと]をとても==怖[こわ]がる==ので、掃除[そうじ]のときは別[べつ]の部屋[へや]にいてもらっています。',
    translation:'Bulan lalu anak anjing kecil datang ke rumah kami. Kalau ditinggal menjaga rumah sendirian, ia langsung merasa kesepian. Selain itu, karena sangat takut suara keras penyedot debu, saat bersih-bersih ia kami minta menunggu di kamar lain.',
    note:'寂[さび]しがります dan 怖[こわ]がる melaporkan sifat umum yang terlihat dari perilaku si anak anjing.',
   },
   comparison:{
    heading:'Perbandingan · Sifat langsung (diri sendiri) vs 〜がる (kebiasaan orang lain) vs 〜がっている (sekarang)',
    columns:[
     {label:'Kata sifat langsung',tone:'mint'},
     {label:'〜がる (Kebiasaan)',tone:'sky'},
     {label:'〜がっている (Saat ini)',tone:'sand'},
    ],
    rows:[
     {aspect:'Subjek utama',cells:['**Diri sendiri** (“saya”)','**Orang lain / hewan** (kebiasaan)','**Orang lain / hewan** (detik ini)']},
     {aspect:'Partikel objek',cells:['**が** (`犬[いぬ]が怖[こわ]い`)','**を** (`犬[いぬ]を怖[こわ]がる`)','**を** (`犬[いぬ]を怖[こわ]がっている`)']},
     {aspect:'Contoh',ja:true,cells:['私[わたし]は寒[さむ]いです。','母[はは]はよく==寒[さむ]がります==。','弟[おとうと]が今[いま]==寒[さむ]がっています==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Buang い / だ sebelum menempelkan がる!',
     wrong:'子[こ]どもは暗[くら]い部屋[へや]を怖[こわ]いがります。',
     right:'子[こ]どもは暗[くら]い部屋[へや]を==怖[こわ]がります==。',
     reason:'Wajib membuang akhiran **い** pada kata sifat い (**怖[こわ]がる**, bukan `怖[こわ]いがる`) dan **だ** pada kata sifat な (**嫌[いや]がる**).',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai 〜がる untuk perasaan dirimu sendiri',
     wrong:'今日[きょう]は風[かぜ]が強[つよ]くて、私[わたし]はとても寒[さむ]がります。',
     right:'今日[きょう]は風[かぜ]が強[つよ]くて、私[わたし]はとても==寒[さむ]いです==。',
     reason:'〜がる menggambarkan tanda luar orang lain; untuk rasa dingin yang kamu rasakan sendiri, pakai langsung **寒[さむ]いです**.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan kebiasaan reaksi anggota keluarga, teman, atau hewan peliharaan memakai 〜がる!',
   prompt:'Tulis 1–2 kalimat memakai 寒[さむ]がる / 暑[あつ]がる / 怖[こわ]がる / 嫌[いや]がる / 恥[は]ずかしがる.',
   starter:'（orang lain / hewan）は（situasi / objekを）（akar sifat）==がります==。',
   aids:[
    {ja:'寒[さむ]がります',meaning:'mudah kedinginan'},
    {ja:'暑[あつ]がります',meaning:'mudah kepanasan'},
    {ja:'〜を怖[こわ]がります',meaning:'takut pada…'},
    {ja:'〜を嫌[いや]がります',meaning:'tidak suka / menolak…'},
    {ja:'恥[は]ずかしがります',meaning:'malu-malu'},
   ],
   placeholder:'Tulis pengamatan kebiasaan perasaan orang lain di sini…',
   rubric:[
    'Membuang い / だ sebelum menempelkan がる dan memakai を jika ada objek perasaan.',
    'Subjek adalah orang lain atau hewan (bukan perasaan diri sendiri).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sifat い',value:'Buang い + ==がる== (寒[さむ]がる · 怖[こわ]がる)',isJa:true},
    {key:'Sifat な',value:'Buang だ + ==がる== (嫌[いや]がる · 残念[ざんねん]がる)',isJa:true},
    {key:'Partikel objek',value:'Objek + ==を== + 〜がる (bukan が!)',isJa:true},
    {key:'Subjek',value:'Orang lain / hewan (kebiasaan umum)'},
   ],
   exceptionTitle:'Bukan untuk diri sendiri & objek pakai を!',
   exceptionBody:'Diri sendiri → `私[わたし]は犬[いぬ]が怖[こわ]い`. Orang lain → `彼[かれ]は犬[いぬ]を怖[こわ]がる`. Jangan salah partikel!',
   reminder:{ja:'妹[いもうと]は虫[むし]をとても==怖[こわ]がります==。',translation:'Adik perempuan saya sangat takut pada serangga.'},
   relatedTitle:'Keluarga perasaan orang lain',
   related:[
    {ja:'〜がっている',meaning:'tampak merasa (saat ini)'},
    {ja:'〜たがる',meaning:'kebiasaan ingin (orang lain)'},
    {ja:'〜たがっている',meaning:'tampak ingin (saat ini)'},
   ],
  },
  practiceLead:'Buang い/だ sebelum がる, tandai objek perasaan dengan を, dan gunakan khusus untuk menggambarkan reaksi umum orang lain.',
 },

 G072:{
  id:'G072',
  strandLabel:'Perasaan & Persepsi · Perasaan Orang Lain Saat Ini (がっている)',
  meaning:{
   heading:'Melaporkan perasaan atau sensasi orang lain yang sedang tampak jelas.',
   lead:'Kamu melihat temanmu memeluk badan sambil menggigil sekarang, atau rekanmu tersenyum lega mendengar kabar baik? Laporkan pengamatan langsung detik itu dengan ==〜がっている== (**〜がっています**)! Ini adalah bentuk sedang berlangsung dari 〜がる—dan untuk adegan masa lalu, cukup ubah menjadi ==〜がっていました==.',
   beforeAfter:{
    beforeLabel:'Sifat kebiasaan umum (〜がる)',
    beforeText:'弟[おとうと]は犬[いぬ]を怖[こわ]がります。',
    beforeIsJapanese:true,
    beforeSub:'Adik memang penakut pada anjing (umum).',
    afterLabel:'Tampak nyata tepat di depan mata sekarang (〜がっている)',
    afterJa:'弟[おとうと]があの大[おお]きい犬[いぬ]を==怖[こわ]がっています==。',
    afterSub:'Adik sekarang kelihatan ketakutan pada anjing besar itu.',
   },
   breakdownTitle:'Bedah peran kalimat · akar sifat perasaan + がっている',
   tokens:[
    {ja:'弟[おとうと]が',role:'Orang ketiga yang diamati',literal:'adik laki-laki'},
    {ja:'あの大[おお]きい犬[いぬ]==を==',role:'Objek perasaan (wajib を!)',literal:'anjing besar itu'},
    {ja:'==怖[こわ]がっています==',role:'Sedang tampak takut saat ini',literal:'kelihatan sedang ketakutan',focus:true},
   ],
   contextSignals:['今[いま]〜がっています','とても〜がっていました (lampau)','Nを〜がっている','うれしがっている / 残念[ざんねん]がっている'],
  },
  formation:{
   heading:'Ubah bentuk ～がる menjadi ～がっている atau ～がっています.',
   lead:'Karena **がる** berakhiran **る** Grup 1, bentuk て-nya memakai tsu kecil: **がる → がって → **==がっている== (`寒[さむ]い → 寒[さむ]==がっています==`, `うれしい → うれし==がっています==`, `残念[ざんねん]だ → 残念[ざんねん]==がっていました==`).',
   chainTitle:'Sifat (buang い / だ) → がる → がっている / がっています',
   chainKind:'transform',
   steps:[
    {form:'寒[さむ]い · うれしい · 残念[ざんねん]だ',label:'Kata sifat perasaan'},
    {form:'寒[さむ]がる · うれしがる · 残念[ざんねん]がる',label:'Verba Grup 1 (がる)'},
    {form:'==寒[さむ]がっている / 残念[ざんねん]がっていた==',label:'Tampak saat ini / saat itu',focus:true},
   ],
   tables:[
    {
     heading:'Contoh pengamatan langsung 〜がっている (sekarang & lampau)',
     headers:['Waktu','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Sekarang di depan mata','子[こ]どもたちが==寒[さむ]がっています==よ。エアコンを弱[よわ]くしましょう。','Anak-anak kelihatan kedinginan tuh. Yuk kita kecilkan AC-nya.'],
       jaCols:[1],
       badge:{text:'Live saat ini',tone:'mint'},
      },
      {
       cells:['Dengan objek (pakai を!)','犬[いぬ]が病院[びょういん]へ入[はい]るのを==嫌[いや]がっています==。','Anjingnya kelihatan ogah masuk ke klinik hewan.'],
       jaCols:[1],
       badge:{text:'Objek pakai を!',tone:'sand'},
      },
      {
       cells:['Adegan masa lalu (がっていた)','田中[たなか]さんは試合[しあい]に出[で]られなくて、とても==残念[ざんねん]がっていました==。','Tanaka-san tampak sangat menyesal karena tidak bisa ikut tanding.'],
       jaCols:[1],
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Begitu menyebutkan **hal yang ditakuti / dibenci / diinginkan**, wajib ganti partikel **が → を** (`暗[くら]いところ==を==怖[こわ]がっている`, `野菜[やさい]==を==嫌[いや]がっている`)! Dan tetap ingat: jangan pakai 〜がっている untuk dirimu sendiri.',
   qa:[
    {speaker:'A',ja:'山田[やまだ]さん、プレゼンが無事[ぶじ]に終[お]わってどうでしたか。',translation:'Yamada-san bagaimana reaksinya setelah presentasi selesai lancar?'},
    {speaker:'B',ja:'部長[ぶちょう]にほめられて、とても==うれしがっていました==よ。',translation:'Dipuji oleh manajer, dia kelihatan senang banget lho.'},
   ],
  },
  examples:{
   heading:'Sangat hidup untuk melaporkan kondisi orang lain di sekitar kita maupun menceritakan reaksi teman di masa lalu.',
   lead:'Di dalam percakapan nyata, **〜がっている / 〜がっていた** jauh lebih sering dipakai daripada bentuk polos 〜がる karena kita biasanya melaporkan reaksi yang baru saja kita saksikan!',
   sentence:{
    label:'Kalimat · Mengamati reaksi anak di kamar ber-AC',
    ja:'妹[いもうと]が==寒[さむ]がっています==から、窓[まど]を閉[し]めてもいいですか。',
    translation:'Karena adik saya sedang kelihatan kedinginan, bolehkah saya menutup jendela?',
    note:'寒[さむ]い → 寒[さむ]がっています melaporkan kondisi dingin yang sedang tampak sekarang.',
   },
   dialogue:{
    label:'Percakapan · Melaporkan reaksi kolega yang tidak bisa hadir',
    turns:[
     {speaker:'A',ja:'佐藤[さとう]さん、今日[きょう]の送別会[そうべつかい]に来[こ]られなかったんですね。',translation:'Sato-san ternyata tidak bisa datang ke pesta perpisahan hari ini ya.'},
     {speaker:'B',ja:'ええ、急[きゅう]な出張[しゅっちょう]が入[はい]って、すごく==残念[ざんねん]がっていました==よ。',translation:'Iya, mendadak ada perjalanan dinas, dia kelihatan kecewa banget lho.'},
    ],
    note:'残念[ざんねん]だ (kata sifat な) → buang だ → 残念[ざんねん]がっていました.',
   },
   reading:{
    label:'Bacaan singkat · Mengunjungi rumah saudara yang punya bayi',
    ja:'昨日[きのう]、姉[あね]の家[いえ]へ遊[あそ]びに行[い]きました。一歳[いっさい]のめいは最初[さいしょ]、私[わたし]を見[み]て少[すこ]し==恥[は]ずかしがっていました==。でも、おもちゃをあげるとすぐ慣[な]れて、とても==うれしがっていました==。',
    translation:'Kemarin saya main ke rumah kakak perempuan. Keponakan saya yang berusia satu tahun awalnya tampak agak malu melihat saya. Namun, begitu saya beri mainan ia langsung akrab dan kelihatan senang sekali.',
    note:'恥[は]ずかしがっていました dan うれしがっていました menghidupkan cerita pengamatan ekspresi orang lain.',
   },
   comparison:{
    heading:'Perbandingan · 〜がっている vs 〜そうだ (tampilan)',
    columns:[
     {label:'〜がっている',tone:'mint'},
     {label:'〜そうだ (tampilan)',tone:'sky'},
    ],
    rows:[
     {aspect:'Fokus pengamatan',cells:['**Perilaku / gerak-gerik nyata** orang itu (menggigil, mengeluh)','**Kesan wajah / tampilan sekilas** (“kelihatan senang/sedih”)']},
     {aspect:'Kata yang cocok',cells:['Kata sifat **sensasi & emosi** terbatas (`寒[さむ]い`, `怖[こわ]い`, `嫌[いや]だ`, `ほしい`)','Hampir semua kata sifat & verba (`おいしそう`, `楽[たの]しそう`)']},
     {aspect:'Contoh',ja:true,cells:['彼[かれ]は足[あし]を==痛[いた]がっている==。','彼[かれ]は==うれしそうだ==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Objek perasaan wajib memakai を, bukan が!',
     wrong:'あの子[こ]は大[おお]きい音[おと]が怖[こわ]がっています。',
     right:'あの子[こ]は大[おお]きい音[おと]==を怖[こわ]がっています==。',
     reason:'Karena 怖[こわ]がる adalah verba transitif, hal yang ditakuti ditandai partikel **を** (`音[おと]を怖[こわ]がっています`).',
    },
    {
     kind:'boundary',
     badge:'Hapus い sebelum がっている!',
     wrong:'お客[きゃく]さんが少[すこ]し暑[あつ]いがっているようです。',
     right:'お客[きゃく]さんが少[すこ]し==暑[あつ]がっている==ようです。',
     reason:'Wajib membuang akhiran **い** pada kata sifat い (**暑[あつ]がっている**, bukan `暑[あつ]いがっている`).',
    },
   ],
  },
  writing:{
   heading:'Laporkan ekspresi atau reaksi seseorang yang kamu lihat hari ini atau kemarin memakai 〜がっている / 〜がっていた!',
   prompt:'Tulis 1–2 kalimat memakai 寒[さむ]がっている / うれしがっていた / 残念[ざんねん]がっていた / 怖[こわ]がっている.',
   starter:'（orang lain）は（alasan / objekを）（akar sifat）==がっています / がっていました==。',
   aids:[
    {ja:'寒[さむ]がっています',meaning:'kelihatan sedang kedinginan'},
    {ja:'暑[あつ]がっています',meaning:'kelihatan sedang kepanasan'},
    {ja:'うれしがっていました',meaning:'tampak senang (tadi)'},
    {ja:'残念[ざんねん]がっていました',meaning:'tampak kecewa / menyayangkan'},
    {ja:'〜を怖[こわ]がっています',meaning:'sedang takut pada…'},
   ],
   placeholder:'Tulis pengamatan ekspresi orang lain di sini…',
   rubric:[
    'Membuang い/だ sebelum がっている dan memakai partikel を untuk objek perasaan.',
    'Melaporkan perasaan orang lain yang terlihat pada momen tertentu (bukan perasaan sendiri).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sekarang',value:'Sifat (buang い/だ) + ==がっています==',isJa:true},
    {key:'Lampau',value:'Sifat (buang い/だ) + ==がっていました==',isJa:true},
    {key:'Objek',value:'Objek + ==を== + 〜がっている',isJa:true},
    {key:'Beda がる',value:'がる = kebiasaan · ==がっている== = tampak saat ini'},
   ],
   exceptionTitle:'Selalu を untuk objeknya!',
   exceptionBody:'Meski kata sifat asalnya pakai **が** (`犬[いぬ]が怖[こわ]い`), begitu berubah menjadi verba **怖[こわ]がっている**, partikelnya WAJIB berubah jadi **を** (`犬[いぬ]を怖[こわ]がっている`)!',
   reminder:{ja:'みんなとても==うれしがっていました==よ。',translation:'Semua orang tadi kelihatan senang sekali lho.'},
   relatedTitle:'Keluarga perasaan orang lain',
   related:[
    {ja:'〜がる',meaning:'kebiasaan reaksi (umum)'},
    {ja:'〜たがっている',meaning:'sedang ingin melakukan (orang lain)'},
    {ja:'〜そうだ (tampilan)',meaning:'kelihatannya…'},
   ],
  },
  practiceLead:'Buang い/だ sebelum がっている, ganti partikel objek menjadi を, dan gunakan untuk melaporkan perasaan orang lain yang tampak pada satu momen.',
 },

 G073:{
  id:'G073',
  strandLabel:'Perasaan & Persepsi · Kebiasaan Keinginan Orang Lain (たがる)',
  meaning:{
   heading:'Melaporkan keinginan orang lain melakukan sesuatu yang sering terlihat.',
   lead:'Di N5 kamu belajar **V-たい** (“ingin melakukan…”) untuk dirimu sendiri. Nah, kalau kamu mau cerita soal **kebiasaan keinginan orang lain**—seperti “Anak kecil selalu ingin makan permen” atau “Dia tidak mau bicara soal itu”—ganti akhiran `い` pada `たい` menjadi ==がる== → ==V-stem + たがる==!',
   beforeAfter:{
    beforeLabel:'Keinginan diri sendiri (V-たい)',
    beforeText:'私[わたし]はいつも甘[あま]いお菓子[かし]が食[た]べたいです。',
    beforeIsJapanese:true,
    beforeSub:'Saya selalu ingin makan camilan manis.',
    afterLabel:'Kebiasaan keinginan orang lain (V-たがる)',
    afterJa:'子[こ]どもたちはいつも甘[あま]いお菓子[かし]==を食[た]べたがります==。',
    afterSub:'Anak-anak selalu ingin makan camilan manis.',
   },
   breakdownTitle:'Bedah peran kalimat · V ます-stem + たがる (verba Grup 1)',
   tokens:[
    {ja:'子[こ]どもたちは',role:'Orang ketiga',literal:'anak-anak'},
    {ja:'甘[あま]いお菓子[かし]==を==',role:'Objek (WAJIB を!)',literal:'camilan manis'},
    {ja:'==食[た]べたがります==',role:'Kebiasaan ingin (V-stem + たがる)',literal:'selalu ingin makan',focus:true},
   ],
   contextSignals:['いつも〜たがる (selalu ingin…)','すぐ〜たがる (langsung ingin…)','〜たがらない (tidak mau / enggan)','Vます-stem + たがります'],
  },
  formation:{
   heading:'Buang ます dari kata kerja, lalu tempelkan たがる.',
   lead:'Alurnya sangat mudah diingat: **V ます-stem** (`行[い]き`, `食[た]べ`, `し`, `来[き]`) + ==たがる== (`行[い]きたがる`, `食[た]べたがる`, `したがる`, `来[き]たがる`). Bentuk negatifnya **〜たがらない** sangat sering dipakai untuk “tidak mau / enggan” (`病院[びょういん]へ==行[い]きたがりません==`)!',
   chainTitle:'V ます → buang ます → + たがる (V Grup 1)',
   chainKind:'transform',
   steps:[
    {form:'食[た]べます · 行[い]きます · します',label:'Bentuk ます'},
    {form:'食[た]べ · 行[い]き · し',label:'Akar ます (buang ます)'},
    {form:'==食[た]べたがる · 行[い]きたがる · したがる==',label:'Ingin (kebiasaan orang lain)',focus:true},
   ],
   tables:[
    {
     heading:'Pembentukan & pemakaian 〜たがる (positif & negatif)',
     headers:['Bentuk','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Positif kebiasaan','うちの猫[ねこ]は朝[あさ]になると外[そと]へ==出[で]たがります==。','Kucing kami kalau sudah pagi selalu ingin keluar rumah.'],
       jaCols:[1],
       badge:{text:'Kebiasaan',tone:'mint'},
      },
      {
       cells:['Negatif (enggan)','父[ちち]は具合[ぐあい]が悪[わる]くても病院[びょういん]へ==行[い]きたがりません==。','Ayah meski tidak enak badan selalu enggan pergi ke rumah sakit.'],
       jaCols:[1],
       badge:{text:'たがらない',tone:'sky'},
      },
      {
       cells:['Objek langsung (WAJIB を!)','弟[おとうと]は何[なん]でも自分[じぶん]で==やりたがります==。','Adik selalu ingin melakukan apa pun sendiri.'],
       jaCols:[1],
       badge:{text:'Pakai を!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Jebakan partikel utama:** Di **〜たい**, objek boleh memakai が atau を (`お菓子[かし]が/を食[た]べたい`). Begitu berubah menjadi **〜たがる**, bentuk ini adalah **verba murni**, sehingga objek langsung **WAJIB memakai を** (`お菓子[かし]==を==食[た]べたがる`), tidak pernah が!',
   qa:[
    {speaker:'A',ja:'お父[とう]さんは海外旅行[かいがいりょこう]に行[い]きますか。',translation:'Apakah ayahmu suka pergi wisata ke luar negeri?'},
    {speaker:'B',ja:'いいえ、飛行機[ひこうき]が苦手[にがて]なので、あまり==行[い]きたがりません==。',translation:'Enggak, karena takut naik pesawat, beliau tidak terlalu mau pergi.'},
   ],
  },
  examples:{
   heading:'Sangat tepat untuk menggambarkan sifat, kebiasaan, atau keengganan orang lain dan hewan peliharaan.',
   lead:'Bandingkan dengan **〜たがっている** (G074): pakai **〜たがる** untuk kebiasaan berulang (`いつも`, `よく`), dan **〜たがっている** untuk keinginan yang sedang tampak sekarang.',
   sentence:{
    label:'Kalimat · Kebiasaan anak-anak',
    ja:'子[こ]どもたちはいつも甘[あま]いお菓子[かし]==を食[た]べたがります==。',
    translation:'Anak-anak selalu ingin makan camilan manis.',
    note:'食[た]べます → 食[た]べ + たがります; objek ditandai を.',
   },
   dialogue:{
    label:'Percakapan · Membicarakan kebiasaan teman yang pemalu',
    turns:[
     {speaker:'A',ja:'田中[たなか]さん、写真[しゃしん]にあまり写[うつ]らないですね。',translation:'Tanaka-san jarang ikut masuk foto ya.'},
     {speaker:'B',ja:'そうなんです。カメラを向[む]けられても、いつも==写[うつ]りたがらない==んですよ。',translation:'Betul. Meski diarahkan kamera, dia selalu tidak mau difoto.'},
    ],
    note:'写[うつ]りたがらない (“selalu enggan difoto”) menunjukkan kebiasaan konsisten orang ketiga.',
   },
   reading:{
    label:'Bacaan singkat · Sifat adik kecil yang penuh rasa ingin tahu',
    ja:'五歳[ごさい]の弟[おとうと]は好奇心[こうきしん]がいっぱいです。大人[おとな]が料理[りょうり]をしていると、すぐ「僕[ぼく]もやる」と言[い]って==手伝[てつだ]いたがります==。でも、夜[よる]九時[くじ]になってもなかなか==寝[ね]たがらない==ので、母[はは]は毎晩[まいばん]大変[たいへん]そうです。',
    translation:'Adik laki-laki saya yang berusia lima tahun penuh rasa ingin tahu. Saat orang dewasa memasak, ia langsung bilang “Aku juga mau” dan ingin ikut membantu. Tapi, walau sudah jam sembilan malam ia susah sekali mau tidur, jadi Ibu tiap malam kelihatan kewalahan.',
    note:'手伝[てつだ]いたがります (kebiasaan ingin) dan 寝[ね]たがらない (kebiasaan enggan).',
   },
   comparison:{
    heading:'Perbandingan · 〜たい vs 〜たがる vs 〜たがっている',
    columns:[
     {label:'V-たい',tone:'mint'},
     {label:'V-たがる',tone:'sky'},
     {label:'V-たがっている',tone:'sand'},
    ],
    rows:[
     {aspect:'Siapa yang ingin?',cells:['**Saya** (atau tanya langsung “kamu?”)','**Orang lain** (kebiasaan berulang)','**Orang lain** (sedang tampak sekarang)']},
     {aspect:'Partikel objek',cells:['**を / が**','**WAJIB を**','**WAJIB を**']},
     {aspect:'Contoh',ja:true,cells:['日本[にほん]へ==行[い]きたい==。','姉[あね]はすぐ買[か]い物[もの]に==行[い]きたがる==。','兄[あに]は日本[にほん]へ==行[い]きたがっている==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Sambungkan ke akar ます, jangan bentuk kamus!',
     wrong:'弟[おとうと]は毎日[まいにち]公園[こうえん]へ行[い]くたがります。',
     right:'弟[おとうと]は毎日[まいにち]公園[こうえん]へ==行[い]きたがります==。',
     reason:'たがる menempel pada **akar bentuk ます** (`行[い]きます → 行[い]き＋たがる`), bukan bentuk kamus `行[い]くたがる`.',
    },
    {
     kind:'boundary',
     badge:'Objek langsung wajib を, bukan が!',
     wrong:'子[こ]どもはいつもしょっぱいスナックが食[た]べたがります。',
     right:'子[こ]どもはいつもしょっぱいスナック==を食[た]べたがります==。',
     reason:'Berbeda dari 〜たい, **〜たがる** adalah verba sehingga objek langsung harus memakai **を** (`スナックを食[た]べたがります`).',
    },
   ],
  },
  writing:{
   heading:'Ceritakan kebiasaan keinginan atau keengganan anggota keluarga atau temanmu memakai 〜たがる / 〜たがらない!',
   prompt:'Tulis 1–2 kalimat memakai V-stem + たがります / たがりません.',
   starter:'（orang lain）はいつも（objekを）（V-stem）==たがります / たがりません==。',
   aids:[
    {ja:'食[た]べたがります',meaning:'selalu ingin makan'},
    {ja:'行[い]きたがりません',meaning:'tidak mau pergi'},
    {ja:'買[か]いたがります',meaning:'selalu ingin beli'},
    {ja:'話[はな]したがりません',meaning:'tidak mau membicarakan'},
    {ja:'手伝[てつだ]いたがります',meaning:'selalu ingin membantu'},
   ],
   placeholder:'Tulis kebiasaan keinginan orang lain di sini…',
   rubric:[
    'Menempelkan たがる pada akar bentuk ます (bukan bentuk kamus) dan memakai を untuk objek.',
    'Subjek adalah orang ketiga dengan nuansa kebiasaan atau kecenderungan umum.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positif',value:'V ます-stem + ==たがる / たがります==',isJa:true},
    {key:'Negatif',value:'V ます-stem + ==たがらない== (enggan)',isJa:true},
    {key:'Objek',value:'Objek + ==を== + V-たがる (bukan が!)',isJa:true},
    {key:'Subjek',value:'Orang lain / hewan (kebiasaan berulang)'},
   ],
   exceptionTitle:'Akar ます + Objek を!',
   exceptionBody:'Selalu dari **akar ます** (`行[い]きたがる`, `来[き]たがる`) dan objek wajib **を** (`ゲームをしたがる`).',
   reminder:{ja:'父[ちち]はあまり写真[しゃしん]を==撮[と]られたがりません==。',translation:'Ayah tidak terlalu mau difoto.'},
   relatedTitle:'Keluarga keinginan',
   related:[
    {ja:'〜たがっている',meaning:'sedang ingin (saat ini)'},
    {ja:'〜たい',meaning:'ingin (diri sendiri)'},
    {ja:'〜がほしい',meaning:'ingin benda (diri sendiri)'},
   ],
  },
  practiceLead:'Tempelkan たがる pada akar bentuk ます, tandai objek langsung dengan を, dan gunakan untuk melaporkan kebiasaan keinginan atau keengganan orang lain.',
 },

 G074:{
  id:'G074',
  strandLabel:'Perasaan & Persepsi · Keinginan Orang Lain Saat Ini (たがっている)',
  meaning:{
   heading:'Melaporkan keinginan orang lain yang tampak jelas pada saat tertentu.',
   lead:'Adikmu terus memandangi buku komik baru di rak toko, atau rekanmu sudah lama ingin ikut proyek Jepang? Sampaikan pengamatan langsung keinginan orang ketiga itu dengan ==V-stem + たがっている== (**たがっています**)! Dalam percakapan sehari-hari, inilah bentuk standar untuk membicarakan **apa yang sedang diinginkan orang lain**.',
   beforeAfter:{
    beforeLabel:'Keinginan diri sendiri (V-たい)',
    beforeText:'私[わたし]はこの本[ほん]を買[か]いたいです。',
    beforeIsJapanese:true,
    beforeSub:'Saya ingin membeli buku ini.',
    afterLabel:'Keinginan orang lain yang tampak sekarang (V-たがっている)',
    afterJa:'妹[いもうと]はこの本[ほん]==を買[か]いたがっています==。',
    afterSub:'Adik saya kelihatan ingin sekali membeli buku ini.',
   },
   breakdownTitle:'Bedah peran kalimat · V ます-stem + たがっている',
   tokens:[
    {ja:'妹[いもうと]は',role:'Orang ketiga',literal:'adik perempuan saya'},
    {ja:'この本[ほん]==を==',role:'Objek (wajib を!)',literal:'buku ini'},
    {ja:'==買[か]いたがっています==',role:'Sedang tampak ingin saat ini',literal:'kelihatan ingin membeli',focus:true},
   ],
   contextSignals:['〜たがっています (sekarang)','〜たがっていました (tadi / dulu)','〜たがっていない (tidak tampak ingin)','Vます-stem + たがっている'],
  },
  formation:{
   heading:'Ubah bentuk ～たがる menjadi ～たがっている atau ～たがっています.',
   lead:'Aturannya bersih: **V ます-stem** (`買[か]い`, `会[あ]い`, `行[い]き`, `し`) + ==たがっています== (sekarang) atau ==たがっていました== (momen lampau). Sama seperti 〜たがる, **objek langsung selalu memakai を** (`カメラ==を==買[か]いたがっている`), dan **jangan pernah dipakai untuk diri sendiri**!',
   chainTitle:'V ます-stem → + たがる → + たがっています / たがっていました',
   chainKind:'transform',
   steps:[
    {form:'買[か]います · 会[あ]います · 行[い]きます',label:'Bentuk ます'},
    {form:'買[か]い · 会[あ]い · 行[い]き',label:'Akar ます'},
    {form:'==買[か]いたがっている · 会[あ]いたがっていた==',label:'Tampak ingin saat ini / saat itu',focus:true},
   ],
   tables:[
    {
     heading:'Contoh pemakaian 〜たがっている di percakapan nyata',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Pengamatan saat ini','ケンさんは新[あたら]しいパソコン==を買[か]いたがっています==。','Ken kelihatannya ingin membeli laptop baru.'],
       jaCols:[1],
       badge:{text:'Sekarang',tone:'mint'},
      },
      {
       cells:['Momen lampau (たがっていた)','山田[やまだ]さんがあなたに==会[あ]いたがっていました==よ。','Tadi Yamada-san kelihatan ingin bertemu denganmu lho.'],
       jaCols:[1],
       badge:{text:'Menyampaikan pesan',tone:'sky'},
      },
      {
       cells:['Awas batasan kesopanan!','× 部長[ぶちょう]は行[い]きたがっています → ○ 部長[ぶちょう]は行[い]きたいとおっしゃっています','Hindari 〜たがっている untuk atasan!'],
       jaCols:[1],
       badge:{text:'Bukan ke atasan!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Etika halus tingkat N4:** Karena **〜たがっている** terkesan sedikit mengamati dari atas atau menggambarkan keinginan yang polos (seperti anak kecil atau teman dekat), **hindari memakainya untuk atasan atau tamu**! Untuk atasan, kutip ucapannya: **部長[ぶちょう]は〜たいとおっしゃっています**.',
   qa:[
    {speaker:'A',ja:'ユキさん、来月[らいげつ]の京都[きょうと]旅行[りょこう]に誘[さそ]ってみようかな。',translation:'Yuki mau kita ajak ikut wisata ke Kyoto bulan depan nggak ya?'},
    {speaker:'B',ja:'ぜひ誘[さそ]ってあげて！前[まえ]からずっと京都[きょうと]へ==行[い]きたがっていた==よ。',translation:'Ajak dong! Dari dulu dia kelihatan pengin banget ke Kyoto lho.'},
   ],
  },
  examples:{
   heading:'Sangat sering muncul saat meneruskan keinginan teman, keluarga, atau anak-anak.',
   lead:'Ungkapan **「〜さんが会[あ]いたがっていましたよ」** (“Tadi … kelihatan ingin bertemu denganmu lho”) adalah kalimat sosial super alami dalam bahasa Jepang.',
   sentence:{
    label:'Kalimat · Mengamati keinginan adik di toko buku',
    ja:'妹[いもうと]はその新[あたら]しい本[ほん]==を買[か]いたがっています==。',
    translation:'Adik perempuan saya kelihatan ingin membeli buku baru itu.',
    note:'買[か]います → 買[か]い + たがっています; objek ditandai を.',
   },
   dialogue:{
    label:'Percakapan · Menyampaikan info soal teman',
    turns:[
     {speaker:'A',ja:'明日[あした]の勉強会[べんきょうかい]、あと一人[ひとり]参加[さんか]できそう？',translation:'Kelompok belajar besok masih bisa tambah satu orang lagi nggak?'},
     {speaker:'B',ja:'うん、大丈夫[だいじょうぶ]だよ！誰[だれ]か==参加[さんか]したがっている==の？',translation:'Iya, bisa kok! Ada yang kelihatan pengin ikut?'},
     {speaker:'A',ja:'うん、新[あたら]しく入[はい]ったアリさんがぜひ==参加[さんか]したがっている==んだ。',translation:'Iya, Ali yang baru bergabung kelihatan pengin banget ikut.'},
    ],
    note:'参加[さんか]する → 参加[さんか]し + たがっている.',
   },
   reading:{
    label:'Bacaan singkat · Rencana kejutan ulang tahun untuk ibu',
    ja:'来週[らいしゅう]は母[はは]の誕生日[たんじょうび]です。最近[さいきん]、母[はは]は駅前[えきまえ]にできたフランス料理[りょうり]の店[みせ]へ==行[い]きたがっていました==。そこで、父[ちち]と相談[そうだん]して、日曜[にちよう]の夜[よる]にその店[みせ]を予約[よやく]しました。きっと喜[よろこ]んでくれると思[おも]います。',
    translation:'Minggu depan adalah ulang tahun Ibu. Belakangan ini Ibu kelihatan ingin pergi ke restoran Prancis yang baru buka di depan stasiun. Maka saya berdiskusi dengan Ayah dan memesan meja di restoran itu untuk Minggu malam. Pasti Ibu senang.',
    note:'行[い]きたがっていました melaporkan keinginan Ibu yang tampak akhir-akhir ini.',
   },
   comparison:{
    heading:'Perbandingan · 〜たがっている vs 〜たいと言[い]っている',
    columns:[
     {label:'〜たがっている',tone:'mint'},
     {label:'〜たいと言[い]っている',tone:'sky'},
    ],
    rows:[
     {aspect:'Sumber informasi',cells:['Terlihat dari **perilaku, ekspresi, atau gerak-gerik**','Langsung dari **ucapan verbal** orang itu (“katanya ingin…”)']},
     {aspect:'Aman untuk atasan?',cells:['**Hindari** (terkesan mengamati dari atas)','**Aman** (untuk atasan ganti menjadi `おっしゃっています`)']},
     {aspect:'Contoh',ja:true,cells:['弟[おとうと]はゲームを==したがっている==。','先輩[せんぱい]は参加[さんか]==したいと言[い]っている==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Objek langsung wajib を, bukan が!',
     wrong:'友達[ともだち]は日本語[にほんご]が勉強[べんきょう]したがっています。',
     right:'友達[ともだち]は日本語[にほんご]==を勉強[べんきょう]したがっています==。',
     reason:'Sama seperti 〜たがる, objek sebelum **〜たがっている** wajib memakai **を** (`日本語[にほんご]を勉強[べんきょう]したがっています`).',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai 〜たがっている untuk dirimu sendiri!',
     wrong:'私[わたし]は来年[らいねん]、京都[きょうと]へ行[い]きたがっています。',
     right:'私[わたし]は来年[らいねん]、京都[きょうと]へ==行[い]きたいと思[おも]っています==。',
     reason:'Untuk keinginan diri sendiri, gunakan **行[い]きたいです** atau **行[い]きたいと思[おも]っています** (bukan たがっている).',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu hal yang sedang diinginkan oleh teman atau anggota keluargamu memakai 〜たがっています!',
   prompt:'Tulis 1–2 kalimat memakai V-stem + たがっています / たがっていました.',
   starter:'（orang lain）は最近[さいきん]、（objekを）（V-stem）==たがっています==。',
   aids:[
    {ja:'行[い]きたがっています',meaning:'sedang ingin pergi'},
    {ja:'買[か]いたがっています',meaning:'sedang ingin membeli'},
    {ja:'会[あ]いたがっていました',meaning:'tadi ingin bertemu'},
    {ja:'参加[さんか]したがっています',meaning:'sedang ingin ikut'},
    {ja:'食[た]べたがっています',meaning:'sedang ingin makan'},
   ],
   placeholder:'Tulis pengamatan keinginan orang lain saat ini di sini…',
   rubric:[
    'Menggunakan akar bentuk ます + たがっています dan partikel を untuk objek langsung.',
    'Subjek adalah orang ketiga (keluarga/teman, bukan diri sendiri atau atasan).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sekarang',value:'V ます-stem + ==たがっています==',isJa:true},
    {key:'Lampau',value:'V ます-stem + ==たがっていました==',isJa:true},
    {key:'Objek',value:'Objek + ==を== + V-たがっている',isJa:true},
    {key:'Diri sendiri',value:'Pakai ==V-たい== / ==V-たいと思[おも]っている==',isJa:true},
   ],
   exceptionTitle:'Hanya untuk orang ketiga (bukan atasan)!',
   exceptionBody:'Jangan pakai untuk diri sendiri (pakai **〜たい**) maupun atasan (pakai **〜たいとおっしゃっています**).',
   reminder:{ja:'田中[たなか]さんがあなたに==会[あ]いたがっていました==よ。',translation:'Tadi Tanaka-san kelihatan ingin bertemu denganmu lho.'},
   relatedTitle:'Keluarga keinginan',
   related:[
    {ja:'〜たがる',meaning:'kebiasaan ingin (umum)'},
    {ja:'〜てほしい',meaning:'ingin orang lain melakukan'},
    {ja:'〜たい',meaning:'ingin (diri sendiri)'},
   ],
  },
  practiceLead:'Gunakan akar bentuk ます + たがっている dengan objek を untuk melaporkan keinginan orang ketiga yang tampak saat ini.',
 },

 G075:{
  id:'G075',
  strandLabel:'Perasaan & Persepsi · Harapan Tindakan Orang Lain (てほしい)',
  meaning:{
   heading:'Menyatakan harapan agar orang lain melakukan atau tidak melakukan sesuatu.',
   lead:'Kalau **V-たい** berarti “saya sendiri ingin melakukan”, bagaimana kalau kamu **ingin ORANG LAIN yang melakukannya**—seperti “Saya ingin kamu datang ke pestaku” atau “Tolong jangan buka kotak itu”? Pakailah ==(Orang)に V-てほしい== (positif) dan ==V-ないでほしい== (negatif)!',
   visual:{
    mode:'perspective',
    actorRole:'Yang berharap (saya)',
    actorJa:'私[わたし]は',
    actorSub:'Menyampaikan harapan pribadi',
    actionJa:'早[はや]く==来[き]てほしい==',
    actionLabel:'Ingin kamu / dia melakukannya',
    targetRole:'Pelaku yang diharapkan (に)',
    targetJa:'友達[ともだち]==に==',
    targetSub:'Orang yang diminta / diharapkan',
   },
   breakdownTitle:'Bedah peran kalimat · Orang (に) + V-てほしい / V-ないでほしい',
   tokens:[
    {ja:'私[わたし]は友達[ともだち]==に==',role:'Pelaku yang diharapkan (に)',literal:'kepada teman'},
    {ja:'パーティーに==来[き]て==',role:'Tindakan (V-て)',literal:'datang ke pesta'},
    {ja:'==ほしい==です',role:'Harapan pembicara',literal:'saya inginkan',focus:true},
   ],
   contextSignals:['〜に V-てほしい','V-ないでほしい (jangan lakukan)','〜てほしいんですが (halus)','〜てもらいたい (padanan)'],
  },
  formation:{
   heading:'Tandai orangnya dengan に, lalu sambungkan V-てほしい atau V-ないでほしい.',
   lead:'Rumusnya sangat bersih: **Orang + **==に==** + V-て + **==ほしい== (`手伝[てつだ]ってほしい`). Untuk berharap orang lain **TIDAK** melakukannya, bentuk paling alami adalah ==V-ないでほしい== (`忘[わす]れないでほしい`, `開[あ]けないでほしい`)—jauh lebih halus dan alami daripada `V-てほしくない`!',
   chainTitle:'Orang + に + (V-て / V-ないで) + ほしい',
   chainKind:'formula',
   steps:[
    {form:'Orang yang diharapkan + ==に==',label:'友達[ともだち]に · 弟[おとうと]に'},
    {form:'V-て (+) / V-ないで (−)',label:'来[き]て · 忘[わす]れないで'},
    {form:'==＋ ほしい（です）==',label:'来[き]てほしい · 忘[わす]れないでほしい',focus:true},
   ],
   tables:[
    {
     heading:'Positif vs Negatif 〜てほしい',
     headers:['Maksud','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Ingin dia melakukan','Bに V-==てほしい==','みんなにこの本[ほん]を==読[よ]んでほしい==です。','Saya ingin semua orang membaca buku ini.'],
       jaCols:[1,2],
       badge:{text:'Positif',tone:'mint'},
      },
      {
       cells:['Ingin dia TIDAK melakukan','Bに V-==ないでほしい==','まだ誰[だれ]にも==言[い]わないでほしい==んだ。','Aku harap kamu belum bilang ke siapa-siapa dulu ya.'],
       jaCols:[1,2],
       badge:{text:'ないでほしい!',tone:'sky'},
      },
      {
       cells:['Permintaan halus ke rekan','V-==てほしいんですが==','ちょっと荷物[にもつ]を==持[も]ってほしいんですが==。','Saya pengin minta tolong bawakan barang sebentar…'],
       jaCols:[1,2],
      },
     ],
    },
   ],
   constraintNote:'**Etika sosial wajib tahu:** Karena **〜てほしい** menyatakan keinginan pribadi secara terus terang, **JANGAN pernah mengarahkannya langsung ke atasan, guru, atau klien** (`部長[ぶちょう]、確認[かくにん]してほしいです` terasa kurang sopan!). Kepada atasan/guru, selalu ganti menjadi **〜ていただけませんか**.',
   qa:[
    {speaker:'A',ja:'来月[らいげつ]の発表会[はっぴょうかい]、緊張[きんちょう]するなあ。',translation:'Pertunjukan bulan depan bikin deg-degan nih.'},
    {speaker:'B',ja:'大丈夫[だいじょうぶ]だよ！見[み]に行[い]くから、いつものように==頑張[がんば]ってほしい==な。',translation:'Pasti bisa kok! Aku bakal datang nonton, jadi aku pengin kamu tampil semangat seperti biasanya ya.'},
   ],
  },
  examples:{
   heading:'Sangat hangat untuk mengungkapkan harapan tulus ke teman, keluarga, atau rekan dekat.',
   lead:'Bandingkan dengan **V-たい**: `行[い]きたい` = **saya** ingin pergi; `行[い]ってほしい` = **saya ingin kamu/dia** pergi!',
   sentence:{
    label:'Kalimat · Harapan agar teman tidak lupa',
    ja:'大切[たいせつ]な約束[やくそく]だから、==忘[わす]れないでほしい==です。',
    translation:'Karena ini janji penting, saya harap kamu tidak melupakannya.',
    note:'忘[わす]れない (V-ない) + でほしい adalah bentuk negatif paling alami.',
   },
   dialogue:{
    label:'Percakapan · Meminta bantuan ringan ke teman dekat',
    turns:[
     {speaker:'A',ja:'ねえ、週末[しゅうまつ]の引[ひ]っ越[こ]し、もし暇[ひま]だったら==手伝[てつだ]ってほしい==んだけど。',translation:'Hei, pindahan akhir pekan nanti, kalau kamu senggang aku pengin minta tolong dibantu nih.'},
     {speaker:'B',ja:'いいよ！何時[なんじ]に行[い]けばいい？',translation:'Boleh dong! Jam berapa aku ke sana?'},
    ],
    note:'Di antara teman akrab, 〜てほしいんだけど terdengar jujur dan bersahabat.',
   },
   reading:{
    label:'Bacaan singkat · Pesan untuk pengunjung baru di kota',
    ja:'私[わたし]のふるさとには、美[うつく]しい海[うみ]と古[ふる]いお寺[てら]があります。日本[にほん]へ来[く]る人[ひと]には、大[おお]きい都会[とかい]だけでなく、ぜひこういう静[しず]かな町[まち]にも==来[き]てほしい==です。そして、地元[じもと]のおいしい魚[さかな]を==食[た]べてほしい==と思[おも]っています。',
    translation:'Di kampung halaman saya ada laut yang indah dan kuil tua. Bagi orang yang datang ke Jepang, saya ingin mereka tidak hanya ke kota besar, tetapi juga benar-benar mengunjungi kota tenang seperti ini. Dan saya ingin mereka mencicipi ikan lokal yang lezat.',
    note:'来[き]てほしい dan 食[た]べてほしい menyampaikan harapan hangat secara umum kepada para pengunjung.',
   },
   comparison:{
    heading:'Perbandingan · V-てほしい vs V-たい vs V-ていただけませんか',
    columns:[
     {label:'Bに V-てほしい',tone:'mint'},
     {label:'V-たい',tone:'sky'},
     {label:'V-ていただけませんか',tone:'sand'},
    ],
    rows:[
     {aspect:'Siapa pelakunya?',cells:['**Orang lain (B)**','**Saya sendiri**','**Orang lain (atasan / tamu)**']},
     {aspect:'Aman ke atasan?',cells:['**Jangan!** (terlalu terus terang)','Hanya tentang diri sendiri','**Sangat sopan & ideal!**']},
     {aspect:'Contoh',ja:true,cells:['君[きみ]に==手伝[てつだ]ってほしい==。','私[わたし]が==手伝[てつだ]いたい==。','==手伝[てつだ]っていただけませんか==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Harapan negatif pakai V-ないでほしい, bukan V-てほしくない',
     wrong:'この箱[はこ]はまだ開[あ]けてほしくないです。',
     right:'この箱[はこ]はまだ==開[あ]けないでほしい==です。',
     reason:'Untuk berharap seseorang tidak melakukan sesuatu, **V-ないでほしい** (`開[あ]けないでほしい`) jauh lebih alami dan tidak terlalu ketus.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai 〜てほしい langsung ke atasan / guru!',
     wrong:'先生[せんせい]、この作文[さくぶん]をチェックしてほしいです。',
     right:'先生[せんせい]、この作文[さくぶん]を==チェックしていただけませんか==。',
     reason:'Menyatakan keinginan langsung ke guru/atasan dengan 〜てほしい terkesan kurang sopan; gunakan **〜ていただけませんか**.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu harapan hangat untuk teman, keluarga, atau pembaca tentang sesuatu yang ingin kamu mereka lakukan!',
   prompt:'Tulis 1–2 kalimat memakai (Orang)に V-てほしい / V-ないでほしい.',
   starter:'（orang）に（V-て / V-ないで）==ほしい==です。',
   aids:[
    {ja:'来[き]てほしい',meaning:'ingin (dia) datang'},
    {ja:'読[よ]んでほしい',meaning:'ingin (dia) membaca'},
    {ja:'無理[むり]をしないでほしい',meaning:'harap tidak memaksakan diri'},
    {ja:'忘[わす]れないでほしい',meaning:'harap tidak lupa'},
    {ja:'元気[げんき]でいてほしい',meaning:'ingin (dia) selalu sehat'},
   ],
   placeholder:'Tulis harapanmu untuk orang lain di sini…',
   rubric:[
    'Menandai pelaku yang diharapkan dengan に dan memakai V-てほしい atau V-ないでほしい.',
    'Tidak mengarahkan 〜てほしい langsung kepada atasan atau guru.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positif',value:'Orang + ==に== + V-==てほしい==',isJa:true},
    {key:'Negatif',value:'Orang + ==に== + V-==ないでほしい==',isJa:true},
    {key:'Lampau',value:'〜て==ほしかった== (dulu ingin dia…)',isJa:true},
    {key:'Ke atasan',value:'Ganti ke ==〜ていただけませんか==',isJa:true},
   ],
   exceptionTitle:'Negatif alami: V-ないでほしい!',
   exceptionBody:'Pakai **V-ないでほしい** (“harap jangan…”) alih-alih `V-てほしくない`. Dan ke atasan/guru, selalu pakai **〜ていただけませんか**.',
   reminder:{ja:'ずっと==元気[げんき]でいてほしい==です。',translation:'Saya ingin kamu selalu sehat.'},
   relatedTitle:'Keluarga keinginan & permintaan',
   related:[
    {ja:'〜がほしい',meaning:'ingin benda (nomina)'},
    {ja:'〜たい',meaning:'ingin melakukan sendiri'},
    {ja:'〜ていただけませんか',meaning:'minta tolong (sangat sopan)'},
   ],
  },
  practiceLead:'Tandai pelaku yang diharapkan dengan に, pakai V-ないでほしい untuk harapan negatif, dan ganti ke 〜ていただけませんか saat meminta kepada atasan.',
 },

 G076:{
  id:'G076',
  strandLabel:'Perasaan & Persepsi · Menginginkan Benda (がほしい)',
  meaning:{
   heading:'Menyatakan keinginan untuk memiliki suatu benda, orang, atau hal abstrak.',
   lead:'Kalau mau bilang ingin melakukan **tindakan** pakai **V-たい**, maka kalau ingin memiliki **benda atau nomina** (seperti kamus baru, waktu senggang, atau teman mengobrol) pakailah ==Nがほしい==! Karena **ほしい adalah kata sifat い**, objek yang diinginkan ditandai partikel ==が== (bukan を) dan negatifnya ==ほしくない==!',
   beforeAfter:{
    beforeLabel:'Ingin melakukan aksi (V-たい)',
    beforeText:'新[あたら]しい辞書[じしょ]を買[か]いたいです。',
    beforeIsJapanese:true,
    beforeSub:'Saya ingin membeli kamus baru. (fokus tindakan membeli)',
    afterLabel:'Ingin memiliki benda itu (Nがほしい)',
    afterJa:'新[あたら]しい辞書[じしょ]==がほしい==です。',
    afterSub:'Saya ingin (punya) kamus baru. (fokus benda)',
   },
   breakdownTitle:'Bedah peran kalimat · Nomina + が + ほしい (kata sifat い)',
   tokens:[
    {ja:'新[あたら]しい辞書[じしょ]',role:'Benda / hal diinginkan (N)',literal:'kamus baru'},
    {ja:'==が==',role:'Partikel objek sifat い (bukan を!)',literal:'(objek)',focus:true},
    {ja:'==ほしい==です',role:'Ingin memiliki (sifat い)',literal:'diinginkan / ingin punya',focus:true},
   ],
   contextSignals:['Nがほしいです','Nがほしくないです (negatif)','Nがほしかったです (dulu ingin)','Nをほしがっている (orang ke-3!)'],
  },
  formation:{
   heading:'Tandai nomina yang diinginkan dengan が, lalu tutup dengan ほしい.',
   lead:'Hafalkan konjugasi lengkap sifat い **ほしい**: positif `==ほしいです==`, negatif `==ほしくないです==` (bukan `ほしいじゃない`!), lampau `==ほしかったです==`, dan untuk **orang ketiga** wajib diubah jadi verba ==Nをほしがっている== (`弟[おとうと]は自転車[じてんしゃ]==をほしがっています==`)!',
   chainTitle:'Nomina + が + ほしい (diri sendiri) / Nomina + を + ほしがっている (orang lain)',
   chainKind:'formula',
   steps:[
    {form:'Nomina benda / abstrak',label:'辞書[じしょ] · 時間[じかん] · 友達[ともだち]'},
    {form:'＋ ==が== (sifat い!)',label:'Bukan を!'},
    {form:'==ほしい / ほしくない / ほしかった==',label:'Ingin / tak ingin / dulu ingin',focus:true},
   ],
   tables:[
    {
     heading:'Tabel bentuk 〜がほしい & alih ke orang ketiga',
     headers:['Bentuk','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Positif (saya)','N==がほしい==です','もっと自分[じぶん]の==時間[じかん]がほしい==です。','Saya ingin punya lebih banyak waktu sendiri.'],
       jaCols:[1,2],
       badge:{text:'Pakai が!',tone:'mint'},
      },
      {
       cells:['Negatif (saya)','N==がほしくない==です','今[いま]は特[とく]に何[なに]も==ほしくない==です。','Sekarang saya tidak sedang menginginkan apa-apa.'],
       jaCols:[1,2],
      },
      {
       cells:['Bertanya ke teman','何[なに]==がほしい==ですか','誕生日[たんじょうび]に何[なに]==がほしい==ですか。','Di hari ulang tahunmu kamu ingin apa?'],
       jaCols:[1,2],
      },
      {
       cells:['Orang ketiga!','N==をほしがっている==','弟[おとうと]は新[あたら]しい自転車[じてんしゃ]==をほしがっています==。','Adik laki-laki saya sedang ingin sepeda baru.'],
       jaCols:[1,2],
       badge:{text:'Orang ke-3: を!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan emas:** **(1)** Jangan memakai `Nがほしい` untuk orang ketiga secara langsung (`弟[おとうと]は自転車[じてんしゃ]がほしいです` × → pakai **自転車[じてんしゃ]をほしがっています** ✓). **(2)** Kepada atasan atau tamu, hindari bertanya langsung `何[なに]がほしいですか` (terkesan seperti bertanya ke anak kecil).',
   qa:[
    {speaker:'A',ja:'今[いま]、一番[いちばん]==ほしい==ものは何[なに]ですか。',translation:'Sekarang barang yang paling kamu inginkan apa?'},
    {speaker:'B',ja:'軽[かる]くて持[も]ち運[はこ]びやすいパソコン==がほしい==です。',translation:'Saya ingin laptop yang ringan dan mudah dibawa-bawa.'},
   ],
  },
  examples:{
   heading:'Berguna tidak hanya untuk benda fisik, tetapi juga hal abstrak seperti waktu, istirahat, atau teman.',
   lead:'Perhatikan contoh bacaan: **がほしい** bisa dimodifikasi seperti kata sifat biasa (`ほしいもの` = “barang yang diinginkan”).',
   sentence:{
    label:'Kalimat · Menginginkan alat belajar',
    ja:'漢字[かんじ]を調[しら]べるために、いい電子辞書[でんしじしょ]==がほしい==です。',
    translation:'Untuk mengecek kanji, saya ingin punya kamus elektronik yang bagus.',
    note:'電子辞書[でんしじしょ] (nomina) + が + ほしいです.',
   },
   dialogue:{
    label:'Percakapan · Memilih kado ulang tahun teman',
    turns:[
     {speaker:'A',ja:'もうすぐ誕生日[たんじょうび]だね。何[なに]か==ほしい==ものある？',translation:'Sebentar lagi ulang tahunmu ya. Ada barang yang lagi kamu pengin?'},
     {speaker:'B',ja:'うーん、最近[さいきん]寒[さむ]いから、暖[あたた]かいマフラー==がほしい==な。',translation:'Hmm, belakangan dingin, jadi aku pengin syal yang hangat deh.'},
    ],
    note:'Untuk teman dekat atau keluarga, bertanya 何[なに]かほしいものある？ sangat ramah.',
   },
   reading:{
    label:'Bacaan singkat · Keinginan berbeda di dalam keluarga',
    ja:'もうすぐ年末[ねんまつ]のセールが始[はじ]まります。私[わたし]は通勤用[つうきんよう]の軽[かる]いバッグ==がほしい==です。弟[おとうと]は新[あたら]しいスポーツシューズ==をほしがっています==。母[はは]は「物[もの]よりもゆっくり休[やす]む時間[じかん]==がほしい==」と言[い]っています。',
    translation:'Sebentar lagi obral akhir tahun dimulai. Saya ingin tas ringan untuk berangkat kerja. Adik laki-laki saya sedang menginginkan sepatu olahraga baru. Ibu berkata, “Daripada barang, Ibu lebih ingin waktu istirahat yang tenang.”',
    note:'Lihat kontras langsung: saya (`バッグがほしい`), orang ke-3 (`シューズをほしがっている`), kutipan langsung ibu (`時間[じかん]がほしいと言[い]っている`).',
   },
   comparison:{
    heading:'Perbandingan · Nがほしい vs V-たい vs Nをほしがっている',
    columns:[
     {label:'Nがほしい',tone:'mint'},
     {label:'V-たい',tone:'sky'},
     {label:'Nをほしがっている',tone:'sand'},
    ],
    rows:[
     {aspect:'Yang diinginkan',cells:['**Benda / Nomina** (diri sendiri)','**Tindakan / Verba** (diri sendiri)','**Benda / Nomina** (orang ketiga)']},
     {aspect:'Partikel',cells:['**が** (`時間[じかん]がほしい`)','**を / が** (`旅行[りょこう]に行[い]きたい`)','**を** (`自転車[じてんしゃ]をほしがっている`)']},
     {aspect:'Negatif',ja:true,cells:['==ほしくない==です','==行[い]きたくない==です','==ほしがっていない==']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'ほしい adalah sifat い: pakai が dan negatif ほしくない!',
     wrong:'今[いま]は車[くるま]をほしいじゃないです。',
     right:'今[いま]は車[くるま]==がほしくない==です。',
     reason:'ほしい adalah kata sifat い, jadi objeknya memakai **が** (bukan を) dan negatifnya **ほしくない** (bukan `ほしいじゃない`).',
    },
    {
     kind:'boundary',
     badge:'Untuk orang ketiga ubah ke Nをほしがっている',
     wrong:'妹[いもうと]は新[あたら]しいスマートフォンがほしいです。',
     right:'妹[いもうと]は新[あたら]しいスマートフォン==をほしがっています==。',
     reason:'Keinginan orang ketiga dilaporkan dengan **Nをほしがっています** (atau kutipan `ほしいと言[い]っています`).',
    },
   ],
  },
  writing:{
   heading:'Tulis satu benda atau hal abstrak yang sedang kamu inginkan saat ini memakai 〜がほしい!',
   prompt:'Tulis 1–2 kalimat memakai Nがほしいです (boleh tambah satu kalimat tentang orang lain dengan Nをほしがっています).',
   starter:'今[いま]、（nomina benda / abstrak）==がほしい==です。',
   aids:[
    {ja:'時間[じかん]がほしい',meaning:'ingin punya waktu'},
    {ja:'パソコンがほしい',meaning:'ingin laptop'},
    {ja:'友達[ともだち]がほしい',meaning:'ingin teman'},
    {ja:'〜をほしがっています',meaning:'(dia) sedang ingin…'},
    {ja:'ほしくないです',meaning:'tidak ingin'},
   ],
   placeholder:'Tulis barang atau hal yang kamu inginkan di sini…',
   rubric:[
    'Menggunakan partikel が sebelum ほしい dan konjugasi sifat い (ほしくない / ほしかった).',
    'Memakai Nをほしがっている bila menyebut keinginan orang ketiga.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positif',value:'N + ==がほしい==です',isJa:true},
    {key:'Negatif',value:'N + ==がほしくない==です',isJa:true},
    {key:'Lampau',value:'N + ==がほしかった==です',isJa:true},
    {key:'Orang ke-3',value:'N + ==をほしがっています==',isJa:true},
   ],
   exceptionTitle:'Sifat い (pakai が, bukan を)!',
   exceptionBody:'Jangan tulis `本[ほん]をほしい` atau `ほしいじゃない`—yang benar **本[ほん]がほしい** dan **ほしくない**!',
   reminder:{ja:'ゆっくり休[やす]む==時間[じかん]がほしい==です。',translation:'Saya ingin waktu untuk beristirahat dengan tenang.'},
   relatedTitle:'Keluarga keinginan',
   related:[
    {ja:'〜てほしい',meaning:'ingin orang lain melakukan'},
    {ja:'〜たい',meaning:'ingin melakukan (V)'},
    {ja:'〜がっている',meaning:'tampak merasa (orang ke-3)'},
   ],
  },
  practiceLead:'Gunakan partikel が dan konjugasi kata sifat い untuk ほしい (ほしくない), serta ganti ke Nをほしがっている untuk orang ketiga.',
 },

 G077:{
  id:'G077',
  strandLabel:'Perasaan & Persepsi · Kesan Indra & Firasat (がする)',
  meaning:{
   heading:'Melaporkan bunyi, suara, aroma, rasa, sensasi, atau firasat yang tertangkap spontan.',
   lead:'Kamu lewat di depan toko roti lalu tiba-tiba tercium bau wangi mentega, atau terdengar bunyi aneh dari luar jendela? Pakailah ==Nがする== (**がします**)! Pola ini khusus untuk **kesan indra dan firasat yang datang sendiri ke pancaindra**—bukan sesuatu yang sengaja kamu lakukan!',
   beforeAfter:{
    beforeLabel:'Aksi sengaja oleh pelaku (をする)',
    beforeText:'私[わたし]は料理[りょうり]の匂[にお]いをかぎます。',
    beforeIsJapanese:true,
    beforeSub:'Saya (sengaja) mencium bau masakan.',
    afterLabel:'Kesan indra spontan tertangkap (がする)',
    afterJa:'台所[だいどころ]からおいしそうな==匂[にお]いがします==。',
    afterSub:'Dari dapur tercium aroma yang kelihatan lezat.',
   },
   breakdownTitle:'Bedah peran kalimat · nomina indra / firasat + がする',
   tokens:[
    {ja:'台所[だいどころ]から',role:'Arah sumber sensasi',literal:'dari dapur'},
    {ja:'おいしそうな匂[にお]い',role:'Nomina indra (aroma)',literal:'aroma yang tampak enak'},
    {ja:'==がします==',role:'Tertangkap spontan (WAJIB が!)',literal:'tercium / terasa',focus:true},
   ],
   contextSignals:['音[おと]がする (terdengar bunyi)','声[こえ]がする (terdengar suara)','匂[にお]いがする (tercium aroma)','味[あじ]がする / 気[き]がする'],
  },
  formation:{
   heading:'Pasangkan nomina indra atau firasat dengan partikel が dan する.',
   lead:'Hafalkan **5 sahabat utama **==〜がする==: **音[おと]** (bunyi benda), **声[こえ]** (suara orang/hewan), **匂[にお]い** (aroma/bau), **味[あじ]** (rasa makanan), dan **気[き]** (firasat: `雨[あめ]が降[ふ]りそうな==気[き]がする==` = “Saya punya firasat bakal hujan”)! Plus sensasi tubuh seperti **寒気[さむけ]がする** (meriang) dan **めまいがする** (pusing berkunang).',
   chainTitle:'(音 / 声 / 匂い / 味 / 気) + が + する',
   chainKind:'formula',
   steps:[
    {form:'Penjelas (sifat / klausa)',label:'いい · 変[へん]な · 甘[あま]い · 降[ふ]るような'},
    {form:'Nomina indra / firasat',label:'音[おと] · 声[こえ] · 匂[にお]い · 味[あじ] · 気[き]'},
    {form:'==＋ がする / がします==',label:'Tertangkap spontan!',focus:true},
   ],
   tables:[
    {
     heading:'Lima nomina wajib pasangan 〜がする',
     headers:['Indra','Frasa','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Pendengaran','音[おと] / 声[こえ]==がする==','外[そと]から変[へん]な==音[おと]がします==。','Dari luar terdengar bunyi yang aneh.'],
       jaCols:[1,2],
      },
      {
       cells:['Penciuman','匂[にお]い==がする==','焼[や]きたてのパンのいい==匂[にお]いがします==。','Tercium aroma sedap roti yang baru dipanggang.'],
       jaCols:[1,2],
       badge:{text:'Sangat sering',tone:'mint'},
      },
      {
       cells:['Pengecapan','味[あじ]==がする==','このスープは少[すこ]ししょうゆの==味[あじ]がします==。','Sup ini terasa sedikit rasa kecap asin.'],
       jaCols:[1,2],
      },
      {
       cells:['Firasat / Intuisi','〜==気[き]がする==','今日[きょう]はいいことがありそうな==気[き]がします==。','Saya merasa hari ini bakal ada hal baik.'],
       jaCols:[1,2],
       badge:{text:'Firasat!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Dua batasan wajib ingat:** **(1)** Selalu pakai **がする**, tidak pernah `をする` (`匂[にお]いをする` ×)! **(2)** **Tidak dipakai untuk penglihatan visual biasa**—kalau melihat pemandangan atau benda yang tampak di mata, gunakan **見[み]える**, bukan 〜がする.',
   qa:[
    {speaker:'A',ja:'あれ、なんだか焦[こ]げた==匂[にお]いがしません==か。',translation:'Eh, kok kayaknya tercium bau gosong nggak sih?'},
    {speaker:'B',ja:'あ！本当[ほんとう]だ！トースターを見[み]て来[き]ます！',translation:'Astaga! Beneran! Saya cek pemanggang rotinya dulu!'},
   ],
  },
  examples:{
   heading:'Sangat hidup untuk deskripsi suasana, ulasan makanan, gejala sakit, dan intuisi pribadi.',
   lead:'Kuasai frasa super berguna **〜気[き]がします** (“Saya merasa / punya firasat bahwa…”): ini salah satu cara paling sopan dan lembut menyampaikan dugaan pribadi di Jepang!',
   sentence:{
    label:'Kalimat · Mencium aroma masakan',
    ja:'隣[となり]の部屋[へや]からカレーのいい==匂[にお]いがします==。',
    translation:'Dari kamar sebelah tercium aroma kari yang sedap.',
    note:'いい匂[にお]い + がします; sumber aroma ditandai partikel から.',
   },
   dialogue:{
    label:'Percakapan · Merasakan firasat sebelum ujian',
    turns:[
     {speaker:'A',ja:'今度[こんど]のテスト、難[むずか]しそうだね。',translation:'Tes nanti kelihatannya susah ya.'},
     {speaker:'B',ja:'うん、でも昨日[きのう]復習[ふくしゅう]した文法[ぶんぽう]が出[で]る==気[き]がする==よ。',translation:'Iya, tapi aku punya firasat tata bahasa yang kita ulang kemarin bakal keluar lho.'},
    ],
    note:'V biasa + 気[き]がする (“punya firasat bahwa…”).',
   },
   reading:{
    label:'Bacaan singkat · Berjalan pagi di taman musim semi',
    ja:'日曜[にちよう]の朝[あさ]、公園[こうえん]を散歩[さんぽ]しました。木[き]の上[うえ]から鳥[とり]の元気[げんき]な==声[こえ]がして==、どこからか花[はな]の甘[あま]い==匂[にお]いがしました==。もうすぐ本当[ほんとう]に春[はる]が来[く]る==気[き]がして==、うれしくなりました。',
    translation:'Minggu pagi saya berjalan-jalan di taman. Dari atas pohon terdengar suara burung yang ceria, dan dari suatu tempat tercium aroma bunga yang manis. Saya merasa musim semi sebentar lagi benar-benar tiba, dan hati pun jadi gembira.',
    note:'Memadukan pendengaran (声[こえ]がして), penciuman (匂[にお]いがしました), dan firasat (気[き]がして) dalam satu cerita.',
   },
   comparison:{
    heading:'Perbandingan · Nがする (spontan indra) vs Nをする (aksi sengaja / aksesori)',
    columns:[
     {label:'N + がする',tone:'mint'},
     {label:'N + をする',tone:'sky'},
    ],
    rows:[
     {aspect:'Sifat kejadian',cells:['**Spontan** tertangkap pancaindra / firasat','**Sengaja dilakukan** atau **memakai aksesori**']},
     {aspect:'Nomina khas',cells:['`音[おと]`, `声[こえ]`, `匂[にお]い`, `味[あじ]`, `気[き]`, `めまい`','`勉強[べんきょう]`, `ネクタイ`, `メガネ`, `仕事[しごと]`']},
     {aspect:'Contoh',ja:true,cells:['いい==匂[にお]いがする==。','青[あお]いネクタイ==をする==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Selalu pakai partikel が, bukan を!',
     wrong:'キッチンからおいしそうな匂[にお]いをします。',
     right:'キッチンからおいしそうな==匂[にお]いがします==。',
     reason:'Kesan indra spontan wajib ditandai partikel **が** (`匂[にお]いがします`, `音[おと]がします`), tidak pernah `をします`.',
    },
    {
     kind:'boundary',
     badge:'Penglihatan visual memakai 見える, bukan がする',
     wrong:'窓[まど]からきれいな景色[けしき]がします。',
     right:'窓[まど]からきれいな景色[けしき]が==見[み]えます==。',
     reason:'〜がする dipakai untuk suara, bunyi, aroma, rasa, sensasi tubuh, dan firasat—pemandangan visual memakai **見[み]えます**.',
    },
   ],
  },
  writing:{
   heading:'Lukiskan satu sensasi (bunyi, aroma, rasa) atau firasatmu hari ini memakai 〜がします!',
   prompt:'Tulis 1–2 kalimat memakai 音[おと]がする / 声[こえ]がする / 匂[にお]いがする / 味[あじ]がする / 気[き]がする.',
   starter:'（sumberから / deskripsi）（音[おと] / 匂[にお]い / 味[あじ] / 気[き]）==がします==。',
   aids:[
    {ja:'いい匂[にお]いがします',meaning:'tercium aroma sedap'},
    {ja:'変[へん]な音[おと]がします',meaning:'terdengar bunyi aneh'},
    {ja:'甘[あま]い味[あじ]がします',meaning:'terasa rasa manis'},
    {ja:'〜気[き]がします',meaning:'punya firasat bahwa…'},
    {ja:'寒気[さむけ]がします',meaning:'merasa meriang'},
   ],
   placeholder:'Tulis sensasi indra atau firasatmu di sini…',
   rubric:[
    'Menggunakan partikel が (bukan を) bersama nomina indra / firasat + する.',
    'Tidak menggunakannya untuk penglihatan visual biasa (yang memakai 見[み]える).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Bunyi / Suara',value:'音[おと]==がする== · 声[こえ]==がする==',isJa:true},
    {key:'Bau / Rasa',value:'匂[にお]い==がする== · 味[あじ]==がする==',isJa:true},
    {key:'Firasat',value:'（klausa biasa）==気[き]がする==',isJa:true},
    {key:'Sensasi tubuh',value:'寒気[さむけ]==がする== · めまい==がする==',isJa:true},
   ],
   exceptionTitle:'Selalu がする & bukan untuk melihat!',
   exceptionBody:'Jangan tulis `匂[にお]いをする`—selalu **がする**. Untuk pemandangan yang terlihat mata, pakai **見[み]える**.',
   reminder:{ja:'外[そと]から誰[だれ]かの==声[こえ]がします==。',translation:'Dari luar terdengar suara seseorang.'},
   relatedTitle:'Keluarga persepsi & dugaan',
   related:[
    {ja:'見[み]える / 聞[き]こえる',meaning:'terlihat / terdengar'},
    {ja:'〜そうだ (tampilan)',meaning:'kelihatannya…'},
    {ja:'〜ようだ',meaning:'tampaknya (petunjuk indra)'},
   ],
  },
  practiceLead:'Gunakan partikel が (bukan を) bersama 音[おと]・声[こえ]・匂[にお]い・味[あじ]・気[き] + する untuk kesan indra spontan dan firasat, dan gunakan 見[み]える untuk penglihatan.',
 },
};
