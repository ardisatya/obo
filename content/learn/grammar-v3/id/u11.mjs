export default {
 G068:{
  id:'G068',
  strandLabel:'Kata Kerja · Bentuk Kamus',
  meaning:{
   heading:'Bentuk dasar (kamus) kata kerja untuk obrolan akrab dan fondasi banyak pola.',
   lead:'**Bentuk kamus** (辞書形[じしょけい]) adalah bentuk dasar kata kerja yang selalu berakhir bunyi **-u** (seperti 食[た]べる, 飲[の]む, 行[い]く). Bentuk ini dipakai saat ngobrol santai bersama teman, sekaligus jadi pintu masuk ke pola penting seperti **前[まえ]に**, **ことができる**, dan **のが好[す]きです**.',
   beforeAfter:{
    beforeLabel:'Bentuk sopan (～ます)',
    beforeText:'明日[あした]、京都[きょうと]へ行[い]きます。',
    beforeIsJapanese:true,
    beforeSub:'Besok saya pergi ke Kyoto. (Sopan)',
    afterLabel:'Bentuk kamus (kasual / dasar)',
    afterJa:'明日[あした]、京都[きょうと]へ==行[い]く==。',
    afterSub:'Besok aku pergi ke Kyoto. (Santai ke teman)',
   },
   breakdownTitle:'Semua bentuk kamus selalu berakhir bunyi vokal u',
   tokens:[
    {ja:'飲[の]==む== / 行[い]==く==',role:'Kelompok 1 (i → u)',literal:'minum / pergi',focus:true},
    {ja:'食[た]べ==る== / 見[み]==る==',role:'Kelompok 2 (+ る)',literal:'makan / melihat',focus:true},
    {ja:'==する== / ==来[く]る==',role:'Kelompok 3 (hafal)',literal:'melakukan / datang',focus:true},
   ],
  },
  formation:{
   heading:'Ubah dari ～ます ke bentuk kamus sesuai tiga kelompok kata kerja.',
   lead:'Aturannya bersih sekali: buang **ます**, lalu pada **Kelompok 1** ubah bunyi baris **i → u** (き→く, み→む, ち→つ, い→う), pada **Kelompok 2** tinggal tambahkan **る**, dan **Kelompok 3** cukup hafal dua kata.',
   chainTitle:'Bentuk ～ます → bentuk kamus',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'書[か]きます / 食[た]べます'},
    {form:'Buang ます',label:'書[か]き / 食[た]べ'},
    {form:'==Bentuk kamus==',label:'書[か]く / 食[た]べる',focus:true},
   ],
   tables:[
    {
     heading:'Tabel perubahan ～ます → bentuk kamus',
     headers:['Kelompok','Aturan','Contoh','Arti'],
     rows:[
      {cells:['Kel. 1 (Godan)','Baris i → u (い→う, き→く, み→む, り→る)','買[か]います → ==買[か]う== / 飲[の]みます → ==飲[の]む==','membeli / minum'],jaCols:[2]},
      {cells:['Kel. 2 (Ichidan)','Buang ます + ==る==','食[た]べます → ==食[た]べる== / 見[み]ます → ==見[み]る==','makan / melihat'],jaCols:[2]},
      {cells:['Kel. 3 (Irregular)','Hafalkan dua kata','します → ==する== / 来[き]ます → ==来[く]る==','melakukan / datang'],jaCols:[2],badge:{text:'Hafal!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'週末[しゅうまつ]、何[なに]==する==？',translation:'Akhir pekan ngapain?'},
    {speaker:'B',ja:'友達[ともだち]と海[うみ]へ==行[い]く==よ。',translation:'Aku pergi ke pantai bareng teman.'},
   ],
  },
  examples:{
   heading:'Bukan cuma untuk ngobrol santai—tapi juga kunci pola menengah N5.',
   lead:'Di percakapan sopan pun kamu tetap sering memakai bentuk kamus di tengah kalimat, misalnya sebelum **前[まえ]に** (“sebelum …”), **とき** (“ketika …”), dan **と思[おも]います** (“saya kira …”).',
   sentence:{
    label:'Kalimat · Obrolan akrab dengan teman',
    ja:'明日[あした]は早[はや]く==起[お]きる==よ。',
    translation:'Besok aku bangun pagi-pagi lho.',
    note:'起[お]きます (Kelompok 2) → 起[お]きる.',
   },
   dialogue:{
    label:'Percakapan · Rencana pulang sekolah',
    turns:[
     {speaker:'A',ja:'今日[きょう]、図書館[としょかん]へ==行[い]く==？',translation:'Hari ini kamu ke perpustakaan?'},
     {speaker:'B',ja:'うん、レポートを==書[か]く==から==行[い]く==よ。',translation:'Iya, aku pergi soalnya mau nulis laporan.'},
    ],
    note:'Di gaya santai, kalimat tanya cukup memakai intonasi naik tanpa か.',
   },
   reading:{
    label:'Bacaan singkat · Bentuk kamus di dalam pola sopan',
    ja:'私[わたし]は料理[りょうり]を==作[つく]る==のが好[す]きです。週末[しゅうまつ]によくカレーを==作[つく]る==ことがあります。寝[ね]==る==前[まえ]にレシピを==見[み]る==のも楽[たの]しいです。',
    translation:'Saya suka memasak. Di akhir pekan saya sering membuat kari. Sebelum tidur, melihat-lihat resep juga menyenangkan.',
    note:'Walau kalimatnya sopan (です), kata kerja di tengah pola tetap wajib dalam bentuk kamus!',
   },
   comparison:{
    heading:'Gaya Sopan (～ます) vs Gaya Biasa / Kamus',
    leftLabel:'V ます (Sopan)',
    rightLabel:'Bentuk kamus (Biasa)',
    rows:[
     {aspect:'Lawan bicara',left:'Guru, atasan, orang baru dikenal',right:'Teman akrab, keluarga, adik'},
     {aspect:'Di dalam pola',left:'Jarang di tengah kalimat majemuk',right:'**Wajib** di banyak pola (Vる前[まえ]に, Vる時[とき])'},
     {aspect:'Contoh',left:'行[い]きます / 食[た]べます',right:'==行[い]く== / ==食[た]べる==',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'い bukan jadi い, tapi う',
     wrong:'買[か]い / 会[あ]い',
     right:'==買[か]う== / ==会[あ]う==',
     reason:'Pada Kelompok 1, 買[か]います berubah dari bunyi **い → う** (**買[か]う**), bukan ditambah る.',
    },
    {
     kind:'error',
     badge:'来ます berubah bunyi jadi くる',
     wrong:'来[き]る',
     right:'==来[く]る==',
     reason:'Kanji 来[き]ます saat kembali ke bentuk kamus berubah bacaannya menjadi **くる** (来[く]る).',
    },
   ],
  },
  writing:{
   heading:'Coba ubah kegiatan sehari-harimu ke bentuk kamus.',
   prompt:'Tulis 2 kalimat santai untuk teman memakai bentuk kamus (misalnya rencana besok atau akhir pekan).',
   aids:[
    {ja:'行[い]く・帰[かえ]る',meaning:'pergi / pulang'},
    {ja:'食[た]べる・飲[の]む',meaning:'makan / minum'},
    {ja:'する・来[く]る',meaning:'melakukan / datang'},
    {ja:'明日[あした]',meaning:'besok'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Setiap kata kerja berubah ke bentuk kamus dengan tepat sesuai kelompoknya.',
    'Tidak menambahkan です di belakang bentuk kamus.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Kel. 1',value:'i → u (書[か]き→==書[か]く==, 買[か]い→==買[か]う==)',isJa:true},
    {key:'Kel. 2',value:'akar + ==る== (食[た]べ→==食[た]べる==)',isJa:true},
    {key:'Kel. 3',value:'します→==する== · 来[き]ます→==来[く]る==',isJa:true},
    {key:'Dipakai di',value:'Vる前[まえ]に · Vるのが好[す]き · ことができる',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan tambahkan **です** di belakang bentuk kamus (**行[い]くです** salah!), dan ingat bacaan **来[き]ます → 来[く]る**.',
   reminder:{ja:'明日[あした]、友達[ともだち]と海[うみ]へ==行[い]く==よ。',translation:'Besok aku pergi ke pantai bareng teman.'},
   relatedTitle:'Keluarga bentuk biasa (普通形[ふつうけい])',
   related:[
    {ja:'V ない',meaning:'negatif biasa'},
    {ja:'V た',meaning:'lampau biasa'},
    {ja:'V る前[まえ]に',meaning:'sebelum melakukan V'},
   ],
  },
  practiceLead:'Kenali kelompok kata kerjanya (1: i→u, 2: +る, 3: する/来[く]る) dan hindari menambah です di belakang bentuk kamus.',
 },

 G069:{
  id:'G069',
  strandLabel:'Kata Kerja · Bentuk ない',
  meaning:{
   heading:'Bentuk negatif biasa (V ない) untuk ngobrol akrab dan pola larangan/kewajiban.',
   lead:'**Bentuk ない** adalah versi kasual dari **～ません** (“tidak / tidak akan”). Selain dipakai bersama teman, bentuk ini jadi bahan baku wajib untuk pola N5 penting: **ないでください**, **なければなりません**, dan **なくてもいいです**!',
   beforeAfter:{
    beforeLabel:'Negatif sopan (～ません)',
    beforeText:'今日[きょう]はテレビを見[み]ません。',
    beforeIsJapanese:true,
    beforeSub:'Hari ini saya tidak menonton TV. (Sopan)',
    afterLabel:'Bentuk ない (negatif biasa)',
    afterJa:'今日[きょう]はテレビを==見[み]ない==。',
    afterSub:'Hari ini aku nggak nonton TV. (Santai)',
   },
   breakdownTitle:'Tiga pola utama menuju bentuk ない',
   tokens:[
    {ja:'飲[の]==まない==',role:'Kel. 1 (i → a + ない)',literal:'tidak minum',focus:true},
    {ja:'食[た]べ==ない==',role:'Kel. 2 (akar + ない)',literal:'tidak makan',focus:true},
    {ja:'==しない== / ==来[こ]ない==',role:'Kel. 3 (hafal!)',literal:'tidak melakukan / datang',focus:true},
   ],
  },
  formation:{
   heading:'Pola perubahan bentuk ない untuk tiga kelompok verba.',
   lead:'Ada **tiga titik rawan** yang sering keluar di ujian: (1) kata berakhiran い/う seperti 買[か]う jadi **買[か]わない** (bukan 買[か]あない), (2) 来[く]る berubah bunyi jadi **来[こ]ない**, dan (3) ある cukup jadi **ない** (bukan あらない).',
   chainTitle:'Bentuk ～ます → bentuk ない',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'書[か]きます / 買[か]います'},
    {form:'Baris a (Kel. 1)',label:'書[か]か / 買[か]わ'},
    {form:'==V ない==',label:'書[か]かない / 買[か]わない',focus:true},
   ],
   tables:[
    {
     heading:'Aturan lengkap bentuk ない untuk 3 kelompok',
     headers:['Kelompok','Aturan','Contoh'],
     rows:[
      {cells:['Kel. 1 reguler','Baris i → a + ==ない==','書[か]きます→==書[か]かない== / 飲[の]みます→==飲[の]まない=='],jaCols:[2]},
      {cells:['Kel. 1 berakhir い/う','い → ==わ== + ない','買[か]います→==買[か]わない== / 会[あ]います→==会[あ]わない=='],jaCols:[2],badge:{text:'Wajib わ!',tone:'sand'}},
      {cells:['Kel. 2','Buang ます + ==ない==','食[た]べます→==食[た]べない== / 見[み]ます→==見[み]ない=='],jaCols:[2]},
      {cells:['Kel. 3 & ある','Hafalkan!','する→==しない== / 来[く]る→==来[こ]ない== / ある→==ない=='],jaCols:[2],badge:{text:'Pengecualian',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'明日[あした]、パーティーに==行[い]く==？',translation:'Besok kamu pergi ke pesta?'},
    {speaker:'B',ja:'ううん、仕事[しごと]があるから==行[い]かない==。',translation:'Enggak, soalnya ada kerjaan jadi aku nggak pergi.'},
   ],
  },
  examples:{
   heading:'Dipakai santai ke teman sekaligus jadi pondasi pola sopan.',
   lead:'Begitu bentuk **ない** sudah menempel di luar kepala, kamu akan sangat cepat menguasai “jangan …” (**ないでください**) dan “harus …” (**なければなりません**) di Unit 13 nanti.',
   sentence:{
    label:'Kalimat · Obrolan sehari-hari',
    ja:'私[わたし]はコーヒーをあまり==飲[の]まない==よ。',
    translation:'Aku nggak begitu sering minum kopi lho.',
    note:'飲[の]みます (Kel. 1) → み berubah ke ま → 飲[の]まない.',
   },
   dialogue:{
    label:'Percakapan · Mengajak teman akrab',
    turns:[
     {speaker:'A',ja:'今日[きょう]、一緒[いっしょ]にご飯[はん]を食[た]べ==ない==？',translation:'Hari ini mau makan bareng nggak?'},
     {speaker:'B',ja:'いいね！でも、お金[かね]があまり==ない==から安[やす]い店[みせ]にしよう。',translation:'Boleh! Tapi uangku lagi nggak banyak, jadi ke tempat murah aja ya.'},
    ],
    note:'Perhatikan ある berubah langsung menjadi ない (お金[かね]がない), bukan あらない.',
   },
   reading:{
    label:'Bacaan singkat · Pesan santai ke teman',
    ja:'ごめん、明日[あした]はちょっと忙[いそが]しいから、カラオケには==行[い]かない==。でも、来週[らいしゅう]は暇[ひま]だよ。来週[らいしゅう]また会[あ]おうね。',
    translation:'Maaf, besok aku agak sibuk jadi nggak ikut karaoke. Tapi minggu depan aku senggang kok. Minggu depan kita ketemu lagi ya.',
    note:'Gaya biasa (行[い]かない) membuat pesan ke teman dekat terdengar akrab dan alami.',
   },
   comparison:{
    heading:'V ません (sopan) vs V ない (biasa)',
    leftLabel:'V ません',
    rightLabel:'V ない',
    rows:[
     {aspect:'Tingkat',left:'Sopan (guru, kantor, orang baru)',right:'Biasa (teman akrab) & **bahan baku tata bahasa**'},
     {aspect:'Contoh',left:'買[か]いません / 来[き]ません',right:'==買[か]わない== / ==来[こ]ない==',ja:true},
     {aspect:'Pola lanjutan',left:'Berdiri di akhir kalimat',right:'ないでください · なければなりません · なくてもいい'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'買います jadi 買わない (bukan 買あない)',
     wrong:'買[か]あない / 話[はな]わない',
     right:'==買[か]わない== / ==話[はな]さない==',
     reason:'Hanya bunyi **い / う** murni (買[か]う, 会[あ]う, 使[つか]う) yang berubah jadi **わ**; bunyi さ/し tetap jadi さ (**話[はな]さない**).',
    },
    {
     kind:'error',
     badge:'来ます jadi 来[こ]ない & あります jadi ない',
     wrong:'来[き]ない / あらない',
     right:'==来[こ]ない== / ==ない==',
     reason:'来[く]る (datang) berubah bunyi menjadi **こない**, dan ある (ada) langsung menjadi **ない**.',
    },
   ],
  },
  writing:{
   heading:'Coba buat dua kalimat negatif santai dengan bentuk ない.',
   prompt:'Tulis 2 kalimat negatif biasa memakai bentuk ない (coba gunakan satu kata berakhiran う seperti 買[か]う atau 使[つか]う).',
   aids:[
    {ja:'買[か]わない',meaning:'tidak beli'},
    {ja:'行[い]かない',meaning:'tidak pergi'},
    {ja:'食[た]べない',meaning:'tidak makan'},
    {ja:'来[こ]ない',meaning:'tidak datang'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Perubahan Kelompok 1 (termasuk う → わない) tepat.',
    'Pengecualian 来[こ]ない, しない, dan ない digunakan dengan benar.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Kel. 1',value:'i → a + ==ない== (飲[の]み→==飲[の]まない==)',isJa:true},
    {key:'Kel. 1 (い/う)',value:'い → ==わ== + ない (買[か]い→==買[か]わない==)',isJa:true},
    {key:'Kel. 2',value:'akar + ==ない== (食[た]べ→==食[た]べない==)',isJa:true},
    {key:'Pengecualian',value:'する→==しない== · 来[く]る→==来[こ]ない== · ある→==ない==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Hafalkan tiga pengecualian paling sering keluar: **買[か]わない** (pakai わ), **来[こ]ない** (baca こない), dan **ない** (dari ある).',
   reminder:{ja:'今日[きょう]はテレビを==見[み]ない==よ。',translation:'Hari ini aku nggak nonton TV.'},
   relatedTitle:'Pola yang memakai bentuk ない',
   related:[
    {ja:'V ないでください',meaning:'tolong jangan …'},
    {ja:'V なければなりません',meaning:'harus …'},
    {ja:'V なくてもいいです',meaning:'tidak perlu …'},
   ],
  },
  practiceLead:'Perhatikan pergeseran baris a pada Kelompok 1 (terutama う → わない) serta pengecualian 来[こ]ない dan ない.',
 },

 G070:{
  id:'G070',
  strandLabel:'Partikel · Tujuan Kegiatan',
  meaning:{
   heading:'Menyebut “pergi untuk melakukan sesuatu” dengan に + 行[い]く・来[く]る・帰[かえ]る.',
   lead:'Kalau mau bilang **“pergi ke Tokyo untuk belanja”** atau **“datang ke Jepang untuk belajar”**, taruh tujuan kegiatannya sebelum **に**, lalu tutup dengan verba gerak (**行[い]きます・来[き]ます・帰[かえ]ります**).',
   beforeAfter:{
    beforeLabel:'Hanya menyebut tempat tujuan',
    beforeText:'デパートへ行[い]きます。',
    beforeIsJapanese:true,
    beforeSub:'Saya pergi ke department store. (Mau ngapain?)',
    afterLabel:'Tambahkan tujuan kegiatan dengan に',
    afterJa:'デパートへ買[か]い物[もの]==に行[い]きます==。',
    afterSub:'Saya pergi ke department store untuk berbelanja.',
   },
   breakdownTitle:'Bedah kalimat · tempat (へ) + tujuan (に) + verba gerak',
   tokens:[
    {ja:'デパートへ',role:'Tempat tujuan',literal:'ke department store'},
    {ja:'買[か]い物[もの]==に==',role:'Tujuan kegiatan',literal:'untuk belanja',focus:true},
    {ja:'行[い]きます',role:'Verba gerak',literal:'pergi'},
   ],
  },
  formation:{
   heading:'Bisa pakai Kata Benda Kegiatan + に, atau Akar V ます + に.',
   lead:'Dua bentuk sama-sama super sering: untuk **kata benda kegiatan** (買[か]い物[もの], 勉強[べんきょう], 旅行[りょこう]) langsung tempel **に** (tanpa し!). Untuk **kata kerja lain**, buang ます lalu tempel **に** (**映画[えいが]を見[み]に行[い]きます** = pergi menonton film).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Tempat + へ',label:'Ke mana (opsional)'},
    {form:'N Kegiatan / Akar V ます + ==に==',label:'Untuk melakukan …',focus:true},
    {form:'行[い]く・来[く]る・帰[かえ]る',label:'Verba gerak'},
   ],
   workedParts:['日本[にほん]へ','経済[けいざい]の勉強[べんきょう]==に==','来[き]ました。'],
   workedTranslation:'Saya datang ke Jepang untuk belajar ekonomi.',
   tables:[
    {
     heading:'Dua cara mengisi slot tujuan sebelum に',
     headers:['Jenis tujuan','Pola','Contoh kalimat','Arti'],
     rows:[
      {cells:['Nomina kegiatan','N + ==に== 行[い]く','デパートへ買[か]い物[もの]==に行[い]きます==。','Pergi belanja ke mal.'],jaCols:[1,2]},
      {cells:['Nomina + の + kegiatan','N₁ の N₂ + ==に== 来[く]る','日本語[にほんご]の勉強[べんきょう]==に来[き]ました==。','Datang untuk belajar bahasa Jepang.'],jaCols:[1,2]},
      {cells:['Akar V ます','Akar V ます + ==に== 行[い]く','カフェへコーヒーを飲[の]み==に行[い]きます==。','Pergi minum kopi ke kafe.'],jaCols:[1,2],badge:{text:'Verba',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'週末[しゅうまつ]、どこへ行[い]きましたか。',translation:'Akhir pekan kemarin kamu pergi ke mana?'},
    {speaker:'B',ja:'京都[きょうと]へ桜[さくら]を見[み]==に行[い]きました==。',translation:'Saya pergi ke Kyoto untuk melihat bunga sakura.'},
   ],
  },
  examples:{
   heading:'Bikin kalimat perjalananmu langsung menjawab “pergi buat apa?”.',
   lead:'Tips cepat agar kalimat tidak terasa ramai dengan dua に: tandai **tempatnya dengan へ**, lalu tandai **tujuan kegiatannya dengan に** (**海[うみ]へ泳[およ]ぎに行[い]きます**).',
   sentence:{
    label:'Kalimat · Pergi makan siang',
    ja:'駅[えき]の前[まえ]へラーメンを食[た]べ==に行[い]きましょう==。',
    translation:'Ayo pergi makan ramen ke depan stasiun.',
    note:'食[た]べます dibuang ます-nya menjadi 食[た]べ, lalu ditambah に行[い]きましょう.',
   },
   dialogue:{
    label:'Percakapan · Menanyakan tujuan datang ke Jepang',
    turns:[
     {speaker:'A',ja:'何[なに]の勉強[べんきょう]==に==日本[にほん]へ来[き]ましたか。',translation:'Kamu datang ke Jepang untuk belajar apa?'},
     {speaker:'B',ja:'デザインの勉強[べんきょう]==に==来[き]ました。',translation:'Saya datang untuk belajar desain.'},
    ],
    note:'Perhatikan 勉強[べんきょう] langsung ditempeli に tanpa します (勉強[べんきょう]に来[き]ました).',
   },
   reading:{
    label:'Bacaan singkat · Rencana hari Sabtu',
    ja:'土曜日[どようび]、友達[ともだち]と渋谷[しぶや]へ買[か]い物[もの]==に行[い]きます==。新[あたら]しい靴[くつ]を買[か]い==に行[い]く==予定[よてい]です。その後[あと]、映画[えいが]も見[み]==に行[い]きます==。',
    translation:'Hari Sabtu saya pergi belanja ke Shibuya bareng teman. Rencananya mau pergi beli sepatu baru. Setelah itu, kami juga pergi menonton film.',
    note:'Lihat dua bentuknya berpadu mulus: 買[か]い物[もの]に行[い]きます (nomina) dan 買[か]いに行[い]く / 見[み]に行[い]きます (akar V ます).',
   },
   comparison:{
    heading:'Nomina kegiatan + に vs Akar V ます + に',
    leftLabel:'Nomina kegiatan + に',
    rightLabel:'Akar V ます + に',
    rows:[
     {aspect:'Contoh kata',left:'買[か]い物[もの]・勉強[べんきょう]・散歩[さんぽ]・食事[しょくじ]',right:'食[た]べ・飲[の]み・見[み]・買[か]い・泳[およ]ぎ',ja:true},
     {aspect:'Dengan objek',left:'日本語[にほんご]==の==勉強[べんきょう]に (pakai の)',right:'日本語[にほんご]==を==勉強[べんきょう]しに (pakai を)',ja:true},
     {aspect:'Verba akhir',left:'Hanya 行[い]く・来[く]る・帰[かえ]る',right:'Hanya 行[い]く・来[く]る・帰[かえ]る'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai bentuk kamus sebelum に',
     wrong:'映画[えいが]を見[み]るに行[い]きます。',
     right:'映画[えいが]を==見[み]に行[い]きます==。',
     reason:'Sebelum に tujuan, gunakan **akar V ます** (buang ます: 見[み]ます → 見[み]), bukan bentuk kamus 見[み]る.',
    },
    {
     kind:'boundary',
     badge:'Jangan lupa pakai の untuk dua nomina',
     wrong:'日本語[にほんご]を勉強[べんきょう]に来[き]ました。',
     right:'日本語[にほんご]==の==勉強[べんきょう]==に==来[き]ました。',
     reason:'Kalau 勉強[べんきょう] dipakai sebagai kata benda (tanpa し), sambungkan objeknya dengan **の** (日本語[にほんご]の勉強[べんきょう]に). Kalau pakai **を**, lengkapi jadi 勉強[べんきょう]しに.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan ke mana dan untuk apa kamu pergi.',
   prompt:'Tulis 2 kalimat memakai Tempat へ + Tujuan に + 行[い]きます/来[き]ます (satu pakai nomina kegiatan dan satu pakai akar V ます).',
   aids:[
    {ja:'買[か]い物[もの]に',meaning:'untuk belanja'},
    {ja:'食[た]べに',meaning:'untuk makan'},
    {ja:'見[み]に',meaning:'untuk melihat'},
    {ja:'行[い]きます',meaning:'pergi'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan nomina kegiatan atau akar V ます (bukan bentuk kamus) sebelum に.',
    'Ditutup dengan kata kerja perpindahan (行[い]く・来[く]る・帰[かえ]る).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Nomina',value:'N Kegiatan + ==に== + 行[い]く/来[く]る/帰[かえ]る',isJa:true},
    {key:'Kata kerja',value:'Akar V ます + ==に== + 行[い]く/来[く]る/帰[かえ]る',isJa:true},
    {key:'Tempat',value:'Pakai へ agar tidak dobel に (京都[きょうと]へ見[み]==に==)',isJa:true},
    {key:'Tanya tujuan',value:'何[なに]をし==に==行[い]きますか',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan pakai **bentuk kamus** sebelum に (**見[み]に行[い]きます**, bukan 見[み]るに行[い]きます), dan hanya berpasangan dengan **行[い]く・来[く]る・帰[かえ]る**.',
   reminder:{ja:'デパートへ買[か]い物[もの]==に行[い]きます==。',translation:'Saya pergi belanja ke department store.'},
   relatedTitle:'Pola tujuan lainnya',
   related:[
    {ja:'N へ / N に 行[い]く',meaning:'pergi ke tempat N'},
    {ja:'V る前[まえ]に',meaning:'sebelum melakukan V'},
    {ja:'V てから',meaning:'setelah melakukan V'},
   ],
  },
  practiceLead:'Gunakan nomina kegiatan atau akar V ます (bukan bentuk kamus) tepat sebelum に + 行[い]く/来[く]る/帰[かえ]る.',
 },

 G071:{
  id:'G071',
  strandLabel:'Urutan Waktu · Sebelum Aksi',
  meaning:{
   heading:'Menyebutkan urutan “sebelum melakukan V₁, lakukan V₂” dengan V₁る前[まえ]に.',
   lead:'Untuk bilang **“Sebelum tidur, saya membaca buku”** atau **“Sebelum berangkat, cek paspor”**, selalu pakai **bentuk kamus** kata kerja pertama diikuti **前[まえ]に**—bahkan ketika ceritanya terjadi di masa lalu!',
   beforeAfter:{
    beforeLabel:'Dua kalimat terpisah',
    beforeText:'本[ほん]を読[よ]みます。それから、寝[ね]ます。',
    beforeIsJapanese:true,
    beforeSub:'Saya baca buku. Setelah itu tidur.',
    afterLabel:'Gabungkan dengan Vる前[まえ]に',
    afterJa:'寝[ね]==る前[まえ]に==、本[ほん]を読[よ]みます。',
    afterSub:'Sebelum tidur, saya membaca buku.',
   },
   breakdownTitle:'Bedah kalimat · kata kerja sebelum 前[まえ]に SELALU bentuk kamus',
   tokens:[
    {ja:'寝[ね]る',role:'Bentuk kamus (selalu!)',literal:'tidur'},
    {ja:'==前[まえ]に==、',role:'Penanda urutan',literal:'sebelum',focus:true},
    {ja:'本[ほん]を読[よ]みます',role:'Aksi yang dilakukan duluan',literal:'membaca buku'},
   ],
  },
  formation:{
   heading:'V₁ selalu bentuk kamus; kala (sekarang/lampau) hanya ditentukan oleh V₂ di akhir.',
   lead:'Aturan emas ujian N5: walaupun kalimatnya tentang kemarin (**昨日[きのう]、寝[ね]る前[まえ]に本[ほん]を読[よ]みました**), kata kerja di depan 前[まえ]に **tetap bentuk kamus (寝[ね]る)**—JANGAN diubah jadi bentuk た (寝[ね]た)!',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'V₁ (bentuk kamus)',label:'Aksi yang terjadi belakangan'},
    {form:'==前[まえ]に==、',label:'“Sebelum …”',focus:true},
    {form:'V₂ (sekarang / lampau)',label:'Aksi yang dilakukan lebih dulu'},
   ],
   workedParts:['日本[にほん]へ来[く]る','==前[まえ]に==、','日本語[にほんご]を勉強[べんきょう]しました。'],
   workedTranslation:'Sebelum datang ke Jepang, saya belajar bahasa Jepang.',
   tables:[
    {
     heading:'Contoh Vる前[まえ]に di rutinitas, masa lalu, dan permintaan',
     headers:['Konteks','Contoh kalimat','Arti'],
     rows:[
      {cells:['Kebiasaan','ご飯[はん]を食[た]べ==る前[まえ]に==、手[て]を洗[あら]います。','Sebelum makan, saya mencuci tangan.'],jaCols:[1]},
      {cells:['Masa lalu','出[で]かけ==る前[まえ]に==、鍵[かぎ]を閉[し]めました。','Sebelum berangkat, saya mengunci pintu.'],jaCols:[1],badge:{text:'Tetap kamus!',tone:'sand'}},
      {cells:['Permintaan','入[はい]==る前[まえ]に==、靴[くつ]を脱[ぬ]いでください。','Sebelum masuk, tolong lepas sepatu.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'寝[ね]==る前[まえ]に==、いつも何[なに]をしますか。',translation:'Sebelum tidur, biasanya kamu melakukan apa?'},
    {speaker:'B',ja:'音楽[おんがく]を聞[き]きます。',translation:'Saya mendengarkan musik.'},
   ],
  },
  examples:{
   heading:'Sangat jelas untuk menyusun persiapan sebelum pergi atau aturan harian.',
   lead:'Perhatikan urutan waktunya: **V₂ terjadi lebih dulu**, baru sesudahnya **V₁**. (寝[ね]る前[まえ]に歯[は]を磨[みが]きます = sikat gigi dulu, baru tidur.)',
   sentence:{
    label:'Kalimat · Persiapan perjalanan',
    ja:'旅行[りょこう]に行[い]==く前[まえ]に==、ホテルを予約[よやく]します。',
    translation:'Sebelum pergi jalan-jalan, saya memesan hotel.',
    note:'行[い]く (bentuk kamus) langsung disambung 前[まえ]に tanpa partikel の.',
   },
   dialogue:{
    label:'Percakapan · Mengingatkan teman sebelum keluar',
    turns:[
     {speaker:'A',ja:'出[で]かけ==る前[まえ]に==、電気[でんき]を消[け]しましたか。',translation:'Sebelum keluar tadi, apakah kamu sudah mematikan lampu?'},
     {speaker:'B',ja:'はい、ちゃんと消[け]しましたよ。',translation:'Ya, sudah saya matikan dengan benar kok.'},
    ],
    note:'Meski kejadiannya sudah lewat (消[け]しました), 出[で]かける tetap dalam bentuk kamus.',
   },
   reading:{
    label:'Bacaan singkat · Rutinitas sebelum tidur',
    ja:'私[わたし]は毎晩[まいばん]、寝[ね]==る前[まえ]に==日記[にっき]を書[か]きます。それから、部屋[へや]を片付[かたづ]けます。朝[あさ]も、会社[かいしゃ]へ行[い]==く前[まえ]に==ニュースを見[み]ます。',
    translation:'Setiap malam sebelum tidur saya menulis buku harian. Setelah itu merapikan kamar. Pagi harinya juga, sebelum berangkat ke kantor saya menonton berita.',
    note:'Dua penanda 寝[ね]る前[まえ]に dan 行[い]く前[まえ]に membuat alur rutinitas rapi dan mudah diikuti.',
   },
   comparison:{
    heading:'Vる前[まえ]に (sebelum) vs Vてから (sesudah)',
    leftLabel:'V₁る + 前[まえ]に、V₂',
    rightLabel:'V₁て + から、V₂',
    rows:[
     {aspect:'Bentuk V₁',left:'**Bentuk kamus** (selalu!)',right:'**Bentuk て** (selalu!)'},
     {aspect:'Yang terjadi dulu',left:'**V₂ dulu**, baru V₁',right:'**V₁ dulu**, baru V₂'},
     {aspect:'Contoh',left:'食[た]べ==る前[まえ]に==、洗[あら]います。',right:'洗[あら]==ってから==、食[た]べます。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai bentuk た sebelum 前に',
     wrong:'日本[にほん]へ来[き]た前[まえ]に勉強[べんきょう]しました。',
     right:'日本[にほん]へ==来[く]る前[まえ]に==勉強[べんきょう]しました。',
     reason:'Walaupun ceritanya di masa lalu, kata kerja sebelum 前[まえ]に **selalu dalam bentuk kamus** (来[く]る前[まえ]に).',
    },
    {
     kind:'boundary',
     badge:'Jangan selipkan の setelah kata kerja',
     wrong:'寝[ね]るの前[まえ]に歯[は]を磨[みが]きます。',
     right:'寝[ね]==る前[まえ]に==歯[は]を磨[みが]きます。',
     reason:'Kata kerja bentuk kamus langsung menempel pada 前[まえ]に tanpa の. Partikel **の** hanya dipakai setelah kata benda (食事[しょくじ]==の==前[まえ]に).',
    },
   ],
  },
  writing:{
   heading:'Coba tulis dua kebiasaanmu dengan Vる前[まえ]に.',
   prompt:'Tulis 2 kalimat memakai Vる前[まえ]に (satu kebiasaan rutin dan satu hal yang kamu lakukan di masa lalu).',
   aids:[
    {ja:'寝[ね]る前[まえ]に',meaning:'sebelum tidur'},
    {ja:'出[で]かける前[まえ]に',meaning:'sebelum keluar'},
    {ja:'食[た]べる前[まえ]に',meaning:'sebelum makan'},
    {ja:'手[て]を洗[あら]います',meaning:'mencuci tangan'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Kata kerja sebelum 前[まえ]に memakai bentuk kamus (bukan た atau ます) tanpa の.',
    'Kala sekarang atau lampau diletakkan pada kata kerja kedua di akhir kalimat.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V₁ (kamus) + ==前[まえ]に==、V₂',isJa:true},
    {key:'Urutan aksi',value:'V₂ dilakukan dulu → baru V₁'},
    {key:'Kala lampau',value:'V₁ tetap kamus! Hanya V₂ yang jadi ました'},
    {key:'Dengan nomina',value:'N + ==の前[まえ]に== (pakai の)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Kata kerja sebelum **前[まえ]に** **selalu bentuk kamus** (tidak pernah bentuk た, tidak pernah ditambah の).',
   reminder:{ja:'寝[ね]==る前[まえ]に==、本[ほん]を読[よ]みます。',translation:'Sebelum tidur, saya membaca buku.'},
   relatedTitle:'Pola urutan waktu lainnya',
   related:[
    {ja:'N の前[まえ]に',meaning:'sebelum acara / nomina'},
    {ja:'V てから',meaning:'setelah melakukan V'},
    {ja:'V た後[あと]で',meaning:'sesudah melakukan V'},
   ],
  },
  practiceLead:'Pastikan kata kerja sebelum 前[まえ]に selalu dalam bentuk kamus tanpa の, bahkan untuk cerita masa lalu.',
 },

 G072:{
  id:'G072',
  strandLabel:'Urutan Waktu · Sebelum Acara',
  meaning:{
   heading:'Menyebut waktu “sebelum suatu acara atau jadwal” dengan N の前[まえ]に.',
   lead:'Kalau patokan waktunya berupa **kata benda acara**—seperti ujian (テスト), makan (食事[しょくじ]), rapat (会議[かいぎ]), atau perjalanan (旅行[りょこう])—hubungkan dengan **の前[まえ]に**.',
   beforeAfter:{
    beforeLabel:'Memakai kata kerja (Vる前[まえ]に)',
    beforeText:'食事[しょくじ]する前[まえ]に、手[て]を洗[あら]います。',
    beforeIsJapanese:true,
    beforeSub:'Sebelum makan, mencuci tangan.',
    afterLabel:'Lebih ringkas dengan nomina (N の前[まえ]に)',
    afterJa:'食事[しょくじ]==の前[まえ]に==、手[て]を洗[あら]います。',
    afterSub:'Sebelum makan, saya mencuci tangan.',
   },
   breakdownTitle:'Bedah kalimat · nomina wajib pakai の sebelum 前[まえ]に',
   tokens:[
    {ja:'食事[しょくじ]',role:'Acara / kegiatan (N)',literal:'makan'},
    {ja:'==の前[まえ]に==、',role:'“Sebelum …” (untuk N)',literal:'sebelum',focus:true},
    {ja:'手[て]を洗[あら]います',role:'Tindakan',literal:'mencuci tangan'},
   ],
  },
  formation:{
   heading:'Membedakan N の前[まえ]に dan Durasi + 前[まえ]に.',
   lead:'Perhatikan perbedaan kecil tapi super penting ini: **kata benda acara wajib pakai の** (**会議[かいぎ]の前[まえ]に** = sebelum rapat), tapi **durasi waktu tidak pakai の** (**三年[さんねん]前[まえ]に** = tiga tahun yang lalu)!',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'N (Acara / Jadwal)',label:'テスト / 会議[かいぎ] / 食事[しょくじ]'},
    {form:'==の前[まえ]に==、',label:'“Sebelum …”',focus:true},
    {form:'Kegiatan (V)',label:'Yang dilakukan'},
   ],
   workedParts:['会議[かいぎ]','==の前[まえ]に==、','資料[しりょう]をコピーします。'],
   workedTranslation:'Sebelum rapat, saya memfotokopi berkas.',
   tables:[
    {
     heading:'Membandingkan N の前[まえ]に vs Durasi + 前[まえ]に',
     headers:['Jenis','Pola','Contoh kalimat','Arti'],
     rows:[
      {cells:['Kata benda acara','N + ==の前[まえ]に==','テスト==の前[まえ]に==、復習[ふくしゅう]します。','Sebelum ujian, saya mengulang pelajaran.'],jaCols:[1,2],badge:{text:'Wajib の',tone:'mint'}},
      {cells:['Makan / jadwal','N + ==の前[まえ]に==','食事[しょくじ]==の前[まえ]に==、薬[くすり]を飲[の]みます。','Sebelum makan, saya minum obat.'],jaCols:[1,2]},
      {cells:['Durasi waktu','Durasi + ==前[まえ]に==','三年前[さんねんまえ]==に==日本[にほん]へ来[き]ました。','Tiga tahun lalu saya datang ke Jepang.'],jaCols:[1,2],badge:{text:'Tanpa の!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'いつこの薬[くすり]を飲[の]みますか。',translation:'Kapan obat ini diminum?'},
    {speaker:'B',ja:'食事[しょくじ]==の前[まえ]に==飲[の]んでください。',translation:'Tolong minum sebelum makan.'},
   ],
  },
  examples:{
   heading:'Super ringkas untuk instruksi, aturan kantor, dan persiapan belajar.',
   lead:'Sering kali jauh lebih enak didengar memakai **授業[じゅぎょう]の前[まえ]に** (“sebelum kelas”) atau **旅行[りょこう]の前[まえ]に** (“sebelum liburan”) daripada mengubahnya menjadi kata kerja panjang.',
   sentence:{
    label:'Kalimat · Persiapan sebelum kelas',
    ja:'授業[じゅぎょう]==の前[まえ]に==、新[あたら]しい言葉[ことば]を覚[おぼ]えます。',
    translation:'Sebelum kelas, saya menghafal kosakata baru.',
    note:'授業[じゅぎょう] (kelas/pelajaran) adalah kata benda, jadi memakai の前[まえ]に.',
   },
   dialogue:{
    label:'Percakapan · Di kantor sebelum rapat',
    turns:[
     {speaker:'A',ja:'会議[かいぎ]==の前[まえ]に==、会議室[かいぎしつ]を準備[じゅんび]しましょうか。',translation:'Sebelum rapat, mau kita siapkan ruang rapatnya?'},
     {speaker:'B',ja:'はい、お願[ねが]いします。十時[じゅうじ]までにお願[ねが]いします。',translation:'Ya, tolong ya. Paling lambat jam sepuluh.'},
    ],
    note:'会議[かいぎ]の前[まえ]に terdengar profesional dan rapi di suasana kerja.',
   },
   reading:{
    label:'Bacaan singkat · Persiapan bepergian',
    ja:'来週[らいしゅう]、北海道[ほっかいどう]へ旅行[りょこう]に行[い]きます。旅行[りょこう]==の前[まえ]に==、暖[あたた]かいコートを買[か]います。出発[しゅっぱつ]==の前[まえ]に==、パスポートとチケットも確認[かくにん]します。',
    translation:'Minggu depan saya berwisata ke Hokkaido. Sebelum liburan, saya beli mantel hangat. Sebelum berangkat, saya juga memeriksa paspor dan tiket.',
    note:'Baik 旅行[りょこう] maupun 出発[しゅっぱつ] adalah kata benda kegiatan, sehingga keduanya memakai の前[まえ]に.',
   },
   comparison:{
    heading:'N の前[まえ]に (acara) vs Vる前[まえ]に (kata kerja) vs Durasi 前[まえ]に',
    leftLabel:'Pakai の (N の前[まえ]に)',
    rightLabel:'Tanpa の (Vる / Durasi 前[まえ]に)',
    rows:[
     {aspect:'Bentuk',left:'Kata benda acara (**テストの前[まえ]に**)',right:'Verba kamus (**寝[ね]る前[まえ]に**) / Durasi (**二時間[にじかん]前[まえ]に**)'},
     {aspect:'Contoh',left:'仕事[しごと]==の前[まえ]に==コーヒーを飲[の]みます。',right:'三日[みっか]==前[まえ]に==着[つ]きました。',ja:true},
     {aspect:'Arti',left:'Sebelum kerja saya minum kopi.',right:'Saya tiba tiga hari yang lalu.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Lupa の di belakang kata benda acara',
     wrong:'テスト前[まえ]に勉強[べんきょう]します。',
     right:'テスト==の前[まえ]に==勉強[べんきょう]します。',
     reason:'Dalam tata bahasa standar N5, kata benda acara seperti テスト, 食事[しょくじ], dan 会議[かいぎ] wajib dihubungkan dengan **の** (**テストの前[まえ]に**).',
    },
    {
     kind:'boundary',
     badge:'Durasi waktu jangan diberi の',
     wrong:'三時間[さんじかん]の前[まえ]に出[で]ました。',
     right:'三時間[さんじかん]==前[まえ]に==出[で]ました。',
     reason:'Untuk menyatakan “… jam/hari/tahun yang lalu”, angka durasi langsung menempel pada 前[まえ]に tanpa **の**.',
    },
   ],
  },
  writing:{
   heading:'Coba tulis dua persiapanmu memakai N の前[まえ]に.',
   prompt:'Tulis 2 kalimat memakai N の前[まえ]に tentang hal yang kamu lakukan sebelum ujian, makan, kelas, atau perjalanan.',
   aids:[
    {ja:'食事[しょくじ]の前[まえ]に',meaning:'sebelum makan'},
    {ja:'テストの前[まえ]に',meaning:'sebelum ujian'},
    {ja:'旅行[りょこう]の前[まえ]に',meaning:'sebelum wisata'},
    {ja:'準備[じゅんび]します',meaning:'menyiapkan'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Kata benda acara menggunakan の前[まえ]に (tidak menghilangkan の).',
    'Jika memakai durasi waktu (“… yang lalu”), tidak menyisipkan の.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Acara (N)',value:'N + ==の前[まえ]に==、V',isJa:true},
    {key:'Contoh',value:'食事[しょくじ]==の前[まえ]に== · 会議[かいぎ]==の前[まえ]に==',isJa:true},
    {key:'Kata kerja',value:'V (kamus) + ==前[まえ]に== (tanpa の)',isJa:true},
    {key:'Durasi lalu',value:'三日[みっか]==前[まえ]に== (tanpa の!)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'**Acara (N) wajib pakai の** (**テストの前[まえ]に**), sedangkan **kata kerja kamus** dan **durasi waktu** (**三年前[さんねんまえ]に**) **tanpa の**.',
   reminder:{ja:'食事[しょくじ]==の前[まえ]に==、手[て]を洗[あら]います。',translation:'Sebelum makan, saya mencuci tangan.'},
   relatedTitle:'Pola urutan terkait',
   related:[
    {ja:'V る前[まえ]に',meaning:'sebelum melakukan V'},
    {ja:'N の後[あと]で',meaning:'sesudah acara N'},
    {ja:'〜のとき',meaning:'pada saat …'},
   ],
  },
  practiceLead:'Cek jenis kata di depan 前[まえ]に: nomina acara pakai の前[まえ]に, sedangkan kata kerja kamus dan durasi waktu tanpa の.',
 },

 G073:{
  id:'G073',
  strandLabel:'Kata Kerja · Bentuk た',
  meaning:{
   heading:'Bentuk lampau biasa (V た) untuk cerita santai dan pengalaman.',
   lead:'**Bentuk た** adalah versi kasual dari **～ました** (“sudah melakukan …”). Berita super baiknya: **aturannya 100% kembar dengan bentuk て!** Kalau kamu sudah hafal bentuk て, tinggal ganti **て → た** dan **で → だ**.',
   beforeAfter:{
    beforeLabel:'Lampau sopan (～ました)',
    beforeText:'昨日[きのう]、すしを食[た]べました。',
    beforeIsJapanese:true,
    beforeSub:'Kemarin saya makan sushi. (Sopan)',
    afterLabel:'Bentuk た (lampau biasa)',
    afterJa:'昨日[きのう]、すしを==食[た]べた==よ。',
    afterSub:'Kemarin aku makan sushi lho. (Santai)',
   },
   breakdownTitle:'Kunci super cepat · bentuk た adalah kembaran bentuk て',
   tokens:[
    {ja:'食[た]べ==て== → 食[た]べ==た==',role:'Kelompok 2',literal:'makan (lampau)',focus:true},
    {ja:'飲[の]==んで== → 飲[の]==んだ==',role:'Kel. 1 (んで → んだ)',literal:'minum (lampau)',focus:true},
    {ja:'行[い]==って== → 行[い]==った==',role:'Pengecualian 行[い]く',literal:'pergi (lampau)',focus:true},
   ],
  },
  formation:{
   heading:'Ganti て → た dan で → だ dari bentuk て kata kerjamu.',
   lead:'Karena **て → た** dan **で → だ** persis sama, kamu cukup hafal satu sistem saja untuk menguasai dua bentuk sekaligus! Bentuk た juga akan kamu pakai di pola **V たことがある** (pernah) dan **V た後[あと]で** (setelah).',
   chainTitle:'Bentuk て → bentuk た',
   chainKind:'transform',
   steps:[
    {form:'Bentuk kamus',label:'買[か]う / 書[か]く / 読[よ]む'},
    {form:'Bentuk て',label:'買[か]って / 書[か]いて / 読[よ]んで'},
    {form:'==Bentuk た==',label:'買[か]った / 書[か]いた / 読[よ]んだ',focus:true},
   ],
   tables:[
    {
     heading:'Peta lengkap perubahan bentuk た',
     headers:['Kelompok / Akhiran','Aturan','Contoh'],
     rows:[
      {cells:['Kel. 1: う・つ・る','→ ==った==','買[か]う→==買[か]った== / 待[ま]つ→==待[ま]った=='],jaCols:[2]},
      {cells:['Kel. 1: む・ぶ・ぬ','→ ==んだ==','飲[の]む→==飲[の]んだ== / 遊[あそ]ぶ→==遊[あそ]んだ=='],jaCols:[2]},
      {cells:['Kel. 1: く / ぐ','く→==いた== · ぐ→==いだ==','書[か]く→==書[か]いた== / 泳[およ]ぐ→==泳[およ]いだ=='],jaCols:[2]},
      {cells:['Kel. 1: す & 行[い]く','す→==した== · 行[い]く→==行[い]った==','話[はな]す→==話[はな]した== / 行[い]く→==行[い]った=='],jaCols:[2],badge:{text:'行[い]った!',tone:'sand'}},
      {cells:['Kel. 2 & Kel. 3','る→==た== · する→==した== · 来[く]る→==来[き]た==','見[み]る→==見[み]た== / 来[く]る→==来[き]た=='],jaCols:[2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'もう昼[ひる]ごはん==食[た]べた==？',translation:'Udah makan siang belum?'},
    {speaker:'B',ja:'うん、さっきラーメン==食[た]べた==よ。',translation:'Udah, barusan makan ramen.'},
   ],
  },
  examples:{
   heading:'Wajib untuk ngobrol santai soal kejadian kemarin dan pola tata bahasa.',
   lead:'Perhatikan juga: dalam obrolan akrab, pertanyaan lampau cukup bentuk た + intonasi naik (**もう見[み]た？** = “Udah nonton?”).',
   sentence:{
    label:'Kalimat · Cerita santai ke teman',
    ja:'昨日[きのう]、新[あたら]しいスニーカーを==買[か]った==んだ。',
    translation:'Kemarin aku beli sepatu kets baru lho.',
    note:'買[か]う (berakhir う) → 買[か]った.',
   },
   dialogue:{
    label:'Percakapan · Saling tanya akhir pekan',
    turns:[
     {speaker:'A',ja:'日曜日[にちようび]、どこか==行[い]った==？',translation:'Hari Minggu kemarin pergi ke mana-mana nggak?'},
     {speaker:'B',ja:'うん、友達[ともだち]とカフェに==行[い]って==、ケーキを==食[た]べた==よ。',translation:'Iya, aku pergi ke kafe bareng teman terus makan kue.'},
    ],
    note:'Lihat pasangan serasinya: 行[い]って (bentuk て untuk menyambung) lalu ditutup 食[た]べた (bentuk た).',
   },
   reading:{
    label:'Bacaan singkat · Bentuk た di dalam pola sopan',
    ja:'日本[にほん]へ==来[き]た==あとで、富士山[ふじさん]を見[み]ました。とてもきれいでした。まだ登[のぼ]==った==ことはありませんが、いつか登[のぼ]りたいです。',
    translation:'Setelah datang ke Jepang, saya melihat Gunung Fuji. Sangat indah. Saya belum pernah mendakinya, tapi suatu hari ingin mendaki.',
    note:'Sama seperti bentuk kamus, bentuk た sering muncul di tengah kalimat sopan (Vたあとで, Vたことがある).',
   },
   comparison:{
    heading:'V ました (sopan) vs V た (biasa)',
    leftLabel:'V ました',
    rightLabel:'V た',
    rows:[
     {aspect:'Pemakaian',left:'Kalimat sopan (guru, kantor, umum)',right:'Teman akrab & **di dalam pola tata bahasa**'},
     {aspect:'Contoh',left:'読[よ]みました / 行[い]きました',right:'==読[よ]んだ== / ==行[い]った==',ja:true},
     {aspect:'Pola lanjutan',left:'Hanya di akhir kalimat',right:'Vたことがある · Vたあとで · VたりVたり'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'行く adalah 行った (bukan 行いた)',
     wrong:'京都[きょうと]へ行[い]いた。',
     right:'京都[きょうと]へ==行[い]った==。',
     reason:'Sama seperti bentuk て-nya (行[い]って), satu-satunya kata berakhiran く yang pengecualian adalah **行[い]く → 行[い]った**.',
    },
    {
     kind:'error',
     badge:'Lupa bunyi だ untuk む・ぶ・ぬ・ぐ',
     wrong:'水[みず]を飲[の]んた / 泳[およ]ぎた',
     right:'水[みず]を==飲[の]んだ== / ==泳[およ]いだ==',
     reason:'Verba む・ぶ・ぬ menjadi **んだ** (飲[の]んだ) dan verba ぐ menjadi **いだ** (泳[およ]いだ), dengan **だ** bukan た.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan dua hal yang sudah kamu lakukan memakai bentuk た.',
   prompt:'Tulis 2 kalimat santai untuk teman memakai bentuk た (coba pakai salah satu kata む/ぶ/く/う/行[い]く).',
   aids:[
    {ja:'行[い]った',meaning:'pergi (lampau)'},
    {ja:'買[か]った',meaning:'beli (lampau)'},
    {ja:'飲[の]んだ',meaning:'minum (lampau)'},
    {ja:'食[た]べた',meaning:'makan (lampau)'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Mengubah kata kerja ke bentuk た dengan aturan bunyi (った/んだ/いた/いだ/した) yang tepat.',
    'Memakai pengecualian 行[い]った dan 来[き]た dengan benar.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Kunci cepat',value:'Bentuk て: て→==た== · で→==だ==',isJa:true},
    {key:'う/つ/る',value:'→ ==った== (買[か]った) · 行[い]く→==行[い]った==',isJa:true},
    {key:'む/ぶ/ぬ',value:'→ ==んだ== (飲[の]んだ・読[よ]んだ)',isJa:true},
    {key:'く / ぐ / す',value:'==いた== · ==いだ== · ==した==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan lupa **行[い]く → 行[い]った** (bukan 行[い]いた), **来[く]る → 来[き]た**, dan bunyi bersuara **だ** pada **飲[の]んだ / 泳[およ]いだ**.',
   reminder:{ja:'昨日[きのう]、友達[ともだち]とすしを==食[た]べた==よ。',translation:'Kemarin aku makan sushi bareng teman.'},
   relatedTitle:'Pola yang memakai bentuk た',
   related:[
    {ja:'V たことがある',meaning:'pernah melakukan V'},
    {ja:'V たり、V たりする',meaning:'melakukan hal seperti … dan …'},
    {ja:'V た後[あと]で',meaning:'setelah melakukan V'},
   ],
  },
  practiceLead:'Gunakan aturan kembar bentuk て (て→た, で→だ), terutama pengecualian 行[い]った dan bunyi bersuara んだ/いだ.',
 },

 G074:{
  id:'G074',
  strandLabel:'Pola Kalimat · Gaya Biasa だ',
  meaning:{
   heading:'Menutup kalimat nomina atau sifat な dengan gaya biasa memakai だ.',
   lead:'**だ** adalah padanan kasual dari **です** untuk **kata benda** dan **kata sifat な**. Dipakai saat mengobrol santai dengan teman dekat, menulis catatan pribadi, dan di dalam klausa seperti **〜だと思[おも]います** (“Saya kira …”).',
   beforeAfter:{
    beforeLabel:'Gaya sopan (N です)',
    beforeText:'明日[あした]は休[やす]みです。',
    beforeIsJapanese:true,
    beforeSub:'Besok hari libur. (Sopan)',
    afterLabel:'Gaya biasa (です → だ)',
    afterJa:'明日[あした]は休[やす]み==だ==。',
    afterSub:'Besok libur! (Santai / catatan pribadi)',
   },
   breakdownTitle:'Empat bentuk biasa (普通形[ふつうけい]) untuk nomina & sifat な',
   tokens:[
    {ja:'休[やす]み==だ==',role:'Sekarang positif',literal:'libur',focus:true},
    {ja:'休[やす]み==じゃない==',role:'Sekarang negatif',literal:'bukan libur'},
    {ja:'休[やす]み==だった==',role:'Lampau positif',literal:'kemarin libur'},
    {ja:'休[やす]み==じゃなかった==',role:'Lampau negatif',literal:'kemarin bukan libur'},
   ],
  },
  formation:{
   heading:'Ganti です menjadi だ khusus untuk nomina dan sifat な.',
   lead:'Ini aturan yang paling sering menjebak pemula: **kata sifat い tidak pernah memakai だ!** Gaya biasa dari 高[たか]いです cukup **高[たか]い** saja (bukan 高[たか]いだ).',
   chainTitle:'Perubahan sopan → biasa (Nomina / Sifat な)',
   chainKind:'transform',
   steps:[
    {form:'N / Sifat な + です',label:'雨[あめ]です / 静[しず]かです'},
    {form:'N / Sifat な + ==だ==',label:'雨[あめ]だ / 静[しず]かだ',focus:true},
   ],
   tables:[
    {
     heading:'Tabel perbandingan 4 bentuk: Sopan vs Biasa (N & Sifat な)',
     headers:['Bentuk','Sopan','Biasa (普通形[ふつうけい])'],
     rows:[
      {cells:['Positif sekarang','休[やす]みです','休[やす]み==だ=='],jaCols:[1,2]},
      {cells:['Negatif sekarang','休[やす]みじゃありません','休[やす]み==じゃない=='],jaCols:[1,2]},
      {cells:['Positif lampau','休[やす]みでした','休[やす]み==だった=='],jaCols:[1,2]},
      {cells:['Negatif lampau','休[やす]みじゃありませんでした','休[やす]み==じゃなかった=='],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'明日[あした]、暇[ひま]？',translation:'Besok senggang nggak?'},
    {speaker:'B',ja:'うん、明日[あした]は休[やす]み==だ==よ！',translation:'Iya, besok libur lho!'},
   ],
  },
  examples:{
   heading:'Kapan だ dipakai dan kapan dilepas dalam percakapan.',
   lead:'Di obrolan santai, **kalimat tanya tidak memakai だ** (tanya teman: **明日[あした]、休[やす]み？**, bukan 休[やす]みだか？). Sedangkan di dalam **〜だと思[おも]います** (“menurut saya …”), **だ** wajib muncul!',
   sentence:{
    label:'Kalimat · Di dalam pola pendapat sopan',
    ja:'明日[あした]は雨[あめ]==だ==と思[おも]います。',
    translation:'Saya kira besok akan hujan.',
    note:'Walau kalimat utamanya sopan (思[おも]います), nomina di depan と wajib memakai gaya biasa だ.',
   },
   dialogue:{
    label:'Percakapan · Obrolan akrab',
    turns:[
     {speaker:'A',ja:'あ、これ、山田[やまだ]さんの傘[かさ]？',translation:'Eh, ini payungnya Yamada?'},
     {speaker:'B',ja:'ううん、それ、私[わたし]の==だ==よ。',translation:'Bukan, itu punyaku lho.'},
    ],
    note:'Menambahkan よ di belakang だ (だよ) melembutkan nada kalimat santai agar terasa ramah.',
   },
   reading:{
    label:'Bacaan singkat · Catatan buku harian',
    ja:'今日[きょう]は日曜日[にちようび]==だ==。天気[てんき]もいいし、公園[こうえん]も静[しず]か==だ==。明日[あした]からまた仕事[しごと]==だ==から、今日[きょう]はゆっくり休[やす]もう。',
    translation:'Hari ini hari Minggu. Cuacanya bagus, tamannya juga tenang. Karena mulai besok kerja lagi, hari ini istirahat santai saja.',
    note:'Di buku harian dan catatan pribadi, gaya biasa dengan だ adalah gaya standar.',
   },
   comparison:{
    heading:'Gaya biasa: Nomina / Sifat な (pakai だ) vs Sifat い (tanpa だ)',
    leftLabel:'Nomina & Sifat な',
    rightLabel:'Kata sifat い',
    rows:[
     {aspect:'Sekarang +',left:'学生[がくせい]==だ== / 静[しず]か==だ==',right:'高[たか]い（**tanpa だ!**）',ja:true},
     {aspect:'Sekarang −',left:'学生[がくせい]==じゃない==',right:'高[たか]==くない==',ja:true},
     {aspect:'Lampau +',left:'学生[がくせい]==だった==',right:'高[たか]==かった==',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Sifat い dilarang memakai だ!',
     wrong:'このケーキはおいしいだ。',
     right:'このケーキは==おいしい==。',
     reason:'Kata sifat い tidak pernah diikuti だ—untuk gaya biasa, cukup buang です saja (**おいしい**).',
    },
    {
     kind:'boundary',
     badge:'Pertanyaan kasual tanpa だ',
     wrong:'明日[あした]は休[やす]みだ？',
     right:'明日[あした]は==休[やす]み？==',
     reason:'Saat bertanya secara santai pada nomina/sifat な, buang **だ** dan naikkan saja intonasinya (**休[やす]み？** / **暇[ひま]？**).',
    },
   ],
  },
  writing:{
   heading:'Coba tulis catatan harian singkat memakai gaya biasa だ.',
   prompt:'Tulis 2 kalimat santai atau buku harian memakai だ (coba gunakan 1 nomina dan 1 kata sifat な, atau pola 〜だと思[おも]います).',
   aids:[
    {ja:'〜だ',meaning:'adalah (biasa)'},
    {ja:'〜だよ',meaning:'… lho (santai)'},
    {ja:'〜じゃない',meaning:'bukan / tidak (biasa)'},
    {ja:'〜だと思[おも]います',meaning:'saya kira …'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Memakai だ khusus untuk kata benda atau kata sifat な.',
    'Tidak menempelkan だ di belakang kata sifat い atau pertanyaan santai.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sekarang +',value:'N / Sifat な + ==だ==',isJa:true},
    {key:'Sekarang −',value:'N / Sifat な + ==じゃない==',isJa:true},
    {key:'Lampau + / −',value:'==だった== / ==じゃなかった==',isJa:true},
    {key:'Dengan 思[おも]う',value:'N / Sifat な + ==だ==と思[おも]います',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'**だ hanya untuk nomina dan kata sifat な**—jangan pernah pasang だ setelah **kata sifat い** (**おいしいだ** salah!) atau kata kerja.',
   reminder:{ja:'明日[あした]は雨[あめ]==だ==と思[おも]います。',translation:'Saya kira besok akan hujan.'},
   relatedTitle:'Pola yang memakai gaya biasa',
   related:[
    {ja:'〜と思[おも]います',meaning:'saya kira / menurut saya'},
    {ja:'〜と言[い]いました',meaning:'berkata bahwa …'},
    {ja:'V る / V ない / V た',meaning:'bentuk biasa kata kerja'},
   ],
  },
  practiceLead:'Gunakan だ khusus untuk gaya biasa nomina dan kata sifat な, serta pastikan tidak menempelkannya ke kata sifat い.',
 },
};
