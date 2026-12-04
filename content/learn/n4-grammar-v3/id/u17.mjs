export default {
 G113:{
  id:'G113',
  strandLabel:'Bentuk Verba & Diatesis · Membentuk Verba Pasif (受身形)',
  meaning:{
   heading:'Mengubah kata kerja ke bentuk pasif agar berfokus pada penerima tindakan.',
   lead:'Dalam bahasa Jepang, kalimat aktif menempatkan pelaku di depan (`先生[せんせい]が私[わたし]をほめました`), sedangkan ==受身形[うけみけい]== memutar kamera ke **pihak yang mengalami tindakan** (`私[わたし]は先生[せんせい]に==ほめられました==`)! Kabar baiknya: begitu kamu selesai membentuk pasifnya, **SEMUA verba pasif berubah seperti verba Golongan 2 (ichidan)** (`〜れます / 〜れません / 〜れました`)!',
   beforeAfter:{
    beforeLabel:'Kalimat aktif (kamera ke pelaku)',
    beforeText:'先生[せんせい]が私[わたし]をほめました。',
    beforeIsJapanese:true,
    beforeSub:'Guru memuji saya.',
    afterLabel:'Kalimat pasif (kamera ke penerima tindakan · 受身形)',
    afterJa:'私[わたし]は先生[せんせい]に==ほめられました==。',
    afterSub:'Saya dipuji oleh guru.',
   },
   breakdownTitle:'Bedah peran perubahan · V kamus → 受身形 (semua jadi Gol. 2!)',
   tokens:[
    {ja:'書[か]く → ==書[か]かれる==',role:'Golongan 1 (baris あ + れる)',literal:'ditulis',focus:true},
    {ja:'見[み]る → ==見[み]られる==',role:'Golongan 2 (buang る + られる)',literal:'dilihat',focus:true},
    {ja:'する → ==される== · 来[く]る → ==来[こ]られる==',role:'Golongan 3 (wajib hafal!)',literal:'dilakukan · didatangi',focus:true},
   ],
   contextSignals:['Gol. 1: vokal あ＋れる (う→わ!)','Gol. 2: る → られる','する → される','来[く]る → 来[こ]られる'],
  },
  formation:{
   heading:'Ubah akhiran kata kerja menjadi ～れる atau ～られる.',
   lead:'Aturan pembentukannya persis sejajar dengan dasar bentuk ない: **(1) Golongan 1** ubah bunyi akhir `う` ke **baris あ + **==れる== (khusus `う` murni menjadi ==わ==: `使[つか]う → 使[つか]==われる==`, `言[い]う → 言[い]==われる==`); **(2) Golongan 2** buang `る` + ==られる== (`食[た]べる → 食[た]べ==られる==`); **(3) Golongan 3**: `する → ==される==`, `来[く]る → ==来[こ]られる==`!',
   chainTitle:'V kamus → Ubah sesuai Gol. 1 / 2 / 3 → 受身形 (berkonjugasi seperti Gol. 2)',
   chainKind:'transform',
   steps:[
    {form:'書[か]く · 使[つか]う · 読[よ]む',label:'Golongan 1 → baris あ + れる (う → わ!)'},
    {form:'食[た]べる · 見[み]る · ほめる',label:'Golongan 2 → buang る + られる'},
    {form:'==書[か]かれる · 使[つか]われる · 見[み]られる · される · 来[こ]られる==',label:'受身形[うけみけい] lengkap',focus:true},
   ],
   tables:[
    {
     heading:'Tabel perubahan lengkap 受身形[うけみけい] (Golongan 1, 2, 3)',
     headers:['Golongan','Kamus → Pasif','Bentuk sopan (ます)'],
     rows:[
      {
       cells:['Gol. 1 (umum)','書[か]く → ==書[か]かれる== · 読[よ]む → ==読[よ]まれる==','書[か]かれます · 読[よ]まれます'],
       jaCols:[1,2],
       badge:{text:'Baris あ＋れる',tone:'mint'},
      },
      {
       cells:['Gol. 1 (akhiran う!)','使[つか]う → ==使[つか]われる== · 言[い]う → ==言[い]われる==','使[つか]われます · 言[い]われます'],
       jaCols:[1,2],
       badge:{text:'う → わ!',tone:'sand'},
      },
      {
       cells:['Gol. 2 (ichidan)','見[み]る → ==見[み]られる== · ほめる → ==ほめられる==','見[み]られます · ほめられます'],
       jaCols:[1,2],
       badge:{text:'る → られる',tone:'sky'},
      },
      {
       cells:['Gol. 3 (tak beraturan)','する → ==される== · 来[く]る → ==来[こ]られる==','されます · 来[こ]られます'],
       jaCols:[1,2],
       badge:{text:'Wajib hafal!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Jangan tertukar Pasif vs Potensial!** Pada Golongan 1, bentuknya jelas beda: **Pasif = baris あ + れる** (`読[よ]まれる` = dibaca), sedangkan **Potensial = baris え + る** (`読[よ]める` = bisa membaca)! Namun pada Golongan 2 (`見[み]られる`) dan `来[く]る` (`来[こ]られる`), bentuknya kembar—lihat partikel dan konteksnya (`人[ひと]に〜られる` = pasif)!',
   qa:[
    {speaker:'A',ja:'日本語[にほんご]の漢字[かんじ]は、海外[かいがい]でも使[つか]われていますか。',translation:'Apakah kanji Jepang juga dipakai di luar negeri?'},
    {speaker:'B',ja:'はい、国[くに]によって少[すこ]し形[かたち]が違[ちが]いますが、広[ひろ]く==使[つか]われています==。',translation:'Ya, meski bentuknya sedikit berbeda di tiap negara, kanji dipakai secara luas.'},
   ],
  },
  examples:{
   heading:'Fondasi seluruh Unit 17—dipakai untuk berita, karya/bangunan, kejadian yang dialami, dan fakta umum.',
   lead:'Ingat: setelah selesai jadi `〜れる / 〜られる`, mengubahnya ke `〜れます / 〜れた / 〜れない / 〜れている` sangat gampang—cukup lepas `る` seperti verba Golongan 2!',
   sentence:{
    label:'Kalimat · Fakta umum dalam bentuk pasif-keadaan',
    ja:'この歌[うた]は、世界[せかい]のたくさんの国[くに]で==歌[うた]われています==。',
    translation:'Lagu ini dinyanyikan di banyak negara di dunia.',
    note:'歌[うた]う (akhiran う → わ!) → 歌[うた]われる → 歌[うた]われています.',
   },
   dialogue:{
    label:'Percakapan · Kabar tentang acara tahunan sekolah',
    turns:[
     {speaker:'A',ja:'今年[ことし]の文化祭[ぶんかさい]は、いつ==開[ひら]かれます==か。',translation:'Festival budaya tahun ini diadakan kapan?'},
     {speaker:'B',ja:'十一月[じゅういちがつ]の最初[さいしょ]の日曜日[にちようび]に==行[おこな]われます==よ。',translation:'Akan diselenggarakan pada hari Minggu pertama bulan November lho.'},
    ],
    note:'開[ひら]く → 開[ひら]かれる dan 行[おこな]う → 行[おこな]われる (keduanya Gol. 1!).',
   },
   reading:{
    label:'Bacaan singkat · Kerajinan tradisional di kota kecil',
    ja:'この町[まち]では、昔[むかし]からきれいなお皿[さら]や茶碗[ちゃわん]が==作[つく]られています==。自然[しぜん]の土[つち]が==使[つか]われ==、一[ひと]つ一[ひと]つ手[て]で丁寧[ていねい]に==焼[や]かれます==。毎年[まいとし]、全国[ぜんこく]からたくさんの観光客[かんこうきゃく]が訪[おとず]れ、おみやげとして==買[か]われています==。',
    translation:'Di kota ini, sejak dulu piring dan mangkuk yang indah dibuat. Tanah alami digunakan, lalu dibakar satu per satu dengan tangan secara teliti. Setiap tahun banyak wisatawan datang dari seluruh negeri, dan kerajinan itu dibeli sebagai oleh-oleh.',
    note:'作[つく]られる, 使[つか]われる, 焼[や]かれる, dan 買[か]われる—semua menampilkan proses tanpa perlu menyebut pelakunya.',
   },
   comparison:{
    heading:'Perbandingan · 受身形[うけみけい] (Pasif) vs 可能形[かのうけい] (Potensial) pada Gol. 1',
    columns:[
     {label:'受身形[うけみけい] (Pasif · Baris あ)',tone:'mint'},
     {label:'可能形[かのうけい] (Potensial · Baris え)',tone:'sky'},
    ],
    rows:[
     {aspect:'Rumus Gol. 1',cells:['Vokal **あ + れる** (`う → われる`)','Vokal **え + る**']},
     {aspect:'Contoh 読[よ]む',ja:true,cells:['==読[よ]まれる== (dibaca)','==読[よ]める== (bisa membaca)']},
     {aspect:'Contoh 書[か]く',ja:true,cells:['==書[か]かれる== (ditulis)','==書[か]ける== (bisa menulis)']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Akhiran う berubah menjadi わ (bukan あ!) sebelum れる!',
     wrong:'このアプリは世界[せかい]で広[ひろ]く使[つか]あれています。',
     right:'このアプリは世界[せかい]で広[ひろ]く==使[つか]われています==。',
     reason:'Verba Gol. 1 berakhiran `う` (`使[つか]う`, `買[か]う`, `言[い]う`) selalu berubah ke **わ + れる** (`使[つか]われる`, `買[か]われる`, `言[い]われる`).',
    },
    {
     kind:'boundary',
     badge:'Hafalkan perubahan tak beraturan 来る → 来られる (bukan 来られる)!',
     wrong:'急[きゅう]に友達[ともだち]に来[き]られて、部屋[へや]を片付[かたづ]けられませんでした。',
     right:'急[きゅう]に友達[ともだち]に==来[こ]られて==、部屋[へや]を片付[かたづ]けられませんでした。',
     reason:'Bentuk pasif dari `来[く]る` dibaca **来[こ]られる** (pangkal `こ`), bukan `来[き]られる` (`着[き]られる` = bisa dipakai/dikenakan)!',
    },
   ],
  },
  writing:{
   heading:'Ubah 1–2 fakta tentang acara, produk, atau bahasa yang digunakan secara luas ke bentuk pasif (〜れています / 〜れます)!',
   prompt:'Tulis 1–2 kalimat memakai bentuk pasif Gol. 1 / Gol. 2 / Gol. 3.',
   starter:'（benda / acara）は（tempat / waktu）で（V受身形[うけみけい]）==ています / ます==。',
   aids:[
    {ja:'使[つか]われています',meaning:'digunakan / dipakai'},
    {ja:'作[つく]られています',meaning:'dibuat / diproduksi'},
    {ja:'開[ひら]かれます',meaning:'diadakan / dibuka'},
    {ja:'見[み]られています',meaning:'ditonton / dilihat'},
    {ja:'行[おこな]われます',meaning:'diselenggarakan'},
   ],
   placeholder:'Tulis kalimat dengan bentuk pasif 受身形[うけみけい] di sini…',
   rubric:[
    'Membentuk 受身形[うけみけい] secara tepat sesuai Golongan 1 (う→わ), Golongan 2, atau Golongan 3.',
    'Mengonjugasikan hasil pasif seperti verba Golongan 2 (ichidan).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Gol. 1',value:'baris あ + ==れる== · khusus `う → われる` (`使[つか]われる`)',isJa:true},
    {key:'Gol. 2',value:'buang る + ==られる== (`見[み]られる` · `食[た]べられる`)',isJa:true},
    {key:'Gol. 3',value:'する → ==される== · 来[く]る → ==来[こ]られる==',isJa:true},
    {key:'Lanjutan',value:'Setelah jadi pasif, semua berubah seperti **Gol. 2** (`〜れます`)',isJa:true},
   ],
   exceptionTitle:'Awas う → わ dan 来られる!',
   exceptionBody:'`使[つか]う → 使[つか]われる` (bukan `使[つか]あれる`) dan `来[く]る → 来[こ]られる` (bukan `来[き]られる`)!',
   reminder:{ja:'この言葉[ことば]は毎日[まいにち]よく==使[つか]われています==。',translation:'Kata ini sering sekali dipakai setiap hari.'},
   relatedTitle:'Keluarga diatesis pasif',
   related:[
    {ja:'AはBにVられる',meaning:'pasif langsung (G114)'},
    {ja:'AはBに物[もの]をVられる',meaning:'pasif terdampak (G115)'},
    {ja:'使役形[しえきけい]',meaning:'bentuk kausatif (G120)'},
   ],
  },
  practiceLead:'Bentuk 受身形[うけみけい] sesuai golongan verba (ingat う→わ pada Gol. 1, する→される, dan 来[く]る→来[こ]られる), lalu konjugasikan seperti verba Golongan 2.',
 },

 G114:{
  id:'G114',
  strandLabel:'Bentuk Verba & Diatesis · Pasif Langsung (AはBにVられる)',
  meaning:{
   heading:'Menceritakan kejadian saat seseorang dikenai tindakan langsung oleh pelaku lain.',
   lead:'Mika dipuji guru, atau kamu diajak makan malam oleh teman? Untuk menceritakan kejadian dari sudut pandang **pihak yang mengalami (A)**, gunakan peta partikel paling penting di Unit 17: ==Aは Bに V受身形[うけみけい]==! **は** menandai pihak yang dikenai tindakan, dan **に** menandai **pelakunya** (“oleh B”).',
   visual:{
    mode:'perspective',
    actorRole:'Pelaku tindakan (Bに)',
    actorJa:'先生[せんせい]に',
    actorSub:'Pihak yang melakukan aksi (oleh guru)',
    actionJa:'==ほめられました==',
    actionLabel:'Bentuk pasif (受身形[うけみけい])',
    targetRole:'Topik penerima (Aは)',
    targetJa:'ミカさんは',
    targetSub:'Pihak yang dikenai tindakan (Mika)',
   },
   breakdownTitle:'Bedah peran kalimat · Aは (penerima) + Bに (pelaku) + V受身形',
   tokens:[
    {ja:'ミカさんは',role:'Penerima / Topik (Aは)',literal:'Mika'},
    {ja:'先生[せんせい]==に==',role:'Pelaku tindakan (Bに)',literal:'oleh guru',focus:true},
    {ja:'==ほめられました==',role:'Verba pasif lampau',literal:'dipuji',focus:true},
   ],
   contextSignals:['Aは Bに Vられる','先生[せんせい]にほめられました','友達[ともだち]に誘[さそ]われました','母[はは]にしかられました'],
  },
  formation:{
   heading:'Tandai penerima dengan は, pelaku dengan に, lalu gunakan kata kerja pasif.',
   lead:'Kunci anti-terbalik saat membaca soal JLPT N4: begitu melihat ==Aは Bに V受身形[うけみけい]==, langsung baca **A = yang DI-…**, **B = yang ME-…**! Contoh: `ミカさんは先生[せんせい]に==ほめられました==` = **Mika** yang dipuji, **Guru** yang memuji! Kalau posisi `は` dan `に` tertukar, artinya langsung berbalik 180 derajat!',
   chainTitle:'Aktif: Bが Aを V → Pasif: Aは Bに V受身形',
   chainKind:'transform',
   steps:[
    {form:'Aktif: 先生[せんせい]が ミカさんを ほめました',label:'Pelaku = 先生[せんせい] · Penerima = ミカさん'},
    {form:'Tukar sudut pandang: ミカさんは + 先生[せんせい]に',label:'Penerima jadi は · Pelaku jadi に'},
    {form:'==ミカさんは先生[せんせい]にほめられました==',label:'Verba wajib diubah ke pasif dulu, baru lampau!',focus:true},
   ],
   tables:[
    {
     heading:'Verba pasif langsung yang paling sering muncul di JLPT N4',
     headers:['Aktif → Pasif','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['ほめる → ==ほめられる==','私[わたし]は先生[せんせい]に==ほめられました==。','Saya **dipuji** oleh guru.'],
       jaCols:[0,1],
       badge:{text:'Positif',tone:'mint'},
      },
      {
       cells:['誘[さそ]う → ==誘[さそ]われる==','友達[ともだち]に映画[えいが]に==誘[さそ]われました==。','Saya **diajak** menonton film oleh teman.'],
       jaCols:[0,1],
       badge:{text:'Netral/Senang',tone:'sky'},
      },
      {
       cells:['しかる → ==しかられる==','宿題[しゅくだい]を忘[わす]れて、先生[せんせい]に==しかられました==。','Karena lupa PR, saya **dimarahi** guru.'],
       jaCols:[0,1],
       badge:{text:'Teguran',tone:'sand'},
      },
      {
       cells:['呼[よ]ぶ → ==呼[よ]ばれる==','受付[うけつけ]で名前[なまえ]を==呼[よ]ばれました==。','Nama saya **dipanggil** di resepsionis.'],
       jaCols:[0,1],
      },
     ],
    },
   ],
   constraintNote:'**Cek bentuk verba sebelum waktu!** Pelajar sering sudah memasang `Aは Bに`, tapi lupa mengubah verbanya ke pasif dan malah menulis bentuk aktif lampau `ほめました`! Pastikan langkahnya berurutan: **ubah dulu ke pasif (`ほめられる`) → baru sesuaikan waktu & sopan (`ほめられました`)**!',
   qa:[
    {speaker:'A',ja:'きょうの発表[はっぴょう]、とても上手[じょうず]でしたね！',translation:'Presentasi hari ini bagus sekali ya!'},
    {speaker:'B',ja:'ありがとうございます！部長[ぶちょう]にも==ほめられて==、本当[ほんとう]にうれしかったです。',translation:'Terima kasih! Saya juga dipuji oleh kepala bagian, rasanya senang sekali.'},
   ],
  },
  examples:{
   heading:'Sangat alami dalam cerita keseharian ketika kamu (atau tokoh utama) tetap menjadi pusat sudut pandang paragraf.',
   lead:'Dalam bahasa Jepang, menukar subjek bolak-balik dalam satu paragraf terasa janggal—pakai **AはBにVられる** supaya subjek `私[わたし]` tetap konsisten dari awal sampai akhir cerita!',
   sentence:{
    label:'Kalimat · Diajak mengikuti acara oleh teman',
    ja:'先月[せんげつ]、同僚[どうりょう]に登山[とざん]に==誘[さそ]われました==。',
    translation:'Bulan lalu saya diajak mendaki gunung oleh rekan kerja.',
    note:'同僚[どうりょう]に (pelaku) + 誘[さそ]う → 誘[さそ]われました (う → わ + れる!).',
   },
   dialogue:{
    label:'Percakapan · Menceritakan pengalaman ditanya jalan oleh turis',
    turns:[
     {speaker:'A',ja:'昨日[きのう]、駅[えき]で外国人[がいこくじん]に道[みち]を==聞[き]かれた==んだよ。',translation:'Kemarin di stasiun aku ditanya jalan sama turis asing lho.'},
     {speaker:'B',ja:'へえ、ちゃんと教[おし]えてあげられた？',translation:'Wah, berhasil kamu kasih tahu jalannya?'},
    ],
    note:'外国人[がいこくじん]に (pelaku) + 聞[き]く → 聞[き]かれた (pasif santai lampau).',
   },
   reading:{
    label:'Bacaan singkat · Hari pertama yang berkesan di tempat kerja baru',
    ja:'今日[きょう]は新[あたら]しい会社[かいしゃ]での最初[さいしょ]の日[ひ]でした。朝[あさ]はとても緊張[きんちょう]していましたが、先輩[せんぱい]に笑顔[えがお]で==迎[むか]えられて==安心[あんしん]しました。昼休[ひるやす]みにはチームのみんなにランチに==誘[さそ]われ==、夕方[ゆうがた]には上司[じょうし]に「丁寧[ていねい]な仕事[しごと]だね」と==ほめられました==。',
    translation:'Hari ini adalah hari pertama saya di perusahaan baru. Paginya saya sangat tegang, tetapi begitu disambut senyuman oleh senior, saya merasa lega. Saat jam istirahat siang saya diajak makan siang oleh seluruh tim, dan sorenya saya dipuji atasan, “Kerjamu teliti ya.”',
    note:'迎[むか]えられて, 誘[さそ]われ, dan ほめられました menjaga seluruh cerita mulus dari sudut pandang “saya”!',
   },
   comparison:{
    heading:'Perbandingan · Kalimat Aktif vs Pasif Langsung (AはBにVられる)',
    columns:[
     {label:'Pasif (Aは Bに Vられる)',tone:'mint'},
     {label:'Aktif (Bが Aを V)',tone:'sky'},
    ],
    rows:[
     {aspect:'Tokoh fokus (Topik)',cells:['**A** (pihak yang dikenai aksi)','**B** (pihak yang melakukan aksi)']},
     {aspect:'Penanda pelaku',cells:['**Bに** (`先生[せんせい]に`)','**Bが / は** (`先生[せんせい]が`)']},
     {aspect:'Contoh',ja:true,cells:['ミカさんは先生[せんせい]==にほめられました==。','先生[せんせい]がミカさん==をほめました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan lupa ubah verbanya ke pasif setelah menulis Aは Bに!',
     wrong:'ミカさんは先生[せんせい]にほめました。',
     right:'ミカさんは先生[せんせい]に==ほめられました==。',
     reason:'`ほめました` adalah bentuk **aktif**! Begitu Mika menjadi pihak yang dipuji (`は`) dan guru pelakunya (`に`), verba wajib menjadi **ほめられました**.',
    },
    {
     kind:'boundary',
     badge:'Jangan balik partikel は dan に—Aは yang dikenai, Bに pelakunya!',
     wrong:'先生[せんせい]はミカさんにほめられました。（padahal maksudnya Mika dipuji guru）',
     right:'==ミカさんは==先生[せんせい]==に==ほめられました。',
     reason:'Dalam `先生[せんせい]はミカさんにほめられました`, **guru** yang dipuji oleh Mika! Selalu cek siapa yang mendapat `は` dan siapa yang mendapat `に`.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu pengalaman saat kamu dipuji, diajak, ditegur, atau ditanya oleh seseorang memakai AはBにVられました!',
   prompt:'Tulis 1–2 kalimat memakai （私[わたし]は） + （pelaku）に + V受身形[うけみけい]ました.',
   starter:'（waktu）、（pelaku）==に==（V受身形[うけみけい]）==ました==。',
   aids:[
    {ja:'先生[せんせい]にほめられました',meaning:'dipuji oleh guru'},
    {ja:'友達[ともだち]に誘[さそ]われました',meaning:'diajak oleh teman'},
    {ja:'母[はは]にしかられました',meaning:'dimarahi oleh ibu'},
    {ja:'先輩[せんぱい]に頼[たの]まれました',meaning:'diminta tolong oleh senior'},
    {ja:'道[みち]を聞[き]かれました',meaning:'ditanya jalan'},
   ],
   placeholder:'Tulis pengalamanmu dengan pasif langsung AはBにVられる di sini…',
   rubric:[
    'Menempatkan penerima sebagai topik (は) dan pelaku dengan partikel に.',
    'Mengubah verba ke bentuk pasif terlebih dulu sebelum menyesuaikan waktu lampau/sopan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'Aは（penerima）+ B==に==（pelaku）+ ==V受身形[うけみけい]==',isJa:true},
    {key:'Siapa pelaku?',value:'Selalu **Bに** (“oleh B”)!'},
    {key:'Urutan ubah',value:'Kamus → **Pasif (`〜られる`)** → Waktu (`〜られました`)'},
    {key:'Verba khas',value:'ほめられる · しかられる · 誘[さそ]われる · 頼[たの]まれる',isJa:true},
   ],
   exceptionTitle:'Cek siapa は dan siapa に!',
   exceptionBody:'`Aは Bに ほめられました` = **A** dipuji oleh **B**. Jangan sampai `は` dan `に` tertukar atau verbanya tertinggal di bentuk aktif `ほめました`!',
   reminder:{ja:'昨日[きのう]、友達[ともだち]==に==映画[えいが]に==誘[さそ]われました==。',translation:'Kemarin saya diajak menonton film oleh teman.'},
   relatedTitle:'Keluarga pola pasif',
   related:[
    {ja:'受身形[うけみけい]',meaning:'cara membentuk pasif (G113)'},
    {ja:'AはBに物[もの]をVられる',meaning:'pasif terdampak milikmu (G115)'},
    {ja:'受身[うけみ] vs 〜てもらう',meaning:'pasif vs terima bantuan (G119)'},
   ],
  },
  practiceLead:'Tandai pihak yang dikenai dengan は, pelaku dengan に, dan pastikan verba sudah diubah ke bentuk pasif sebelum menyesuaikan waktunya.',
 },

 G115:{
  id:'G115',
  strandLabel:'Bentuk Verba & Diatesis · Pasif Terdampak (AはBに物をVられる)',
  meaning:{
   heading:'Menyatakan perasaan terdampak saat milikmu atau sekitarmu dikenai tindakan orang lain.',
   lead:'Kaki terinjak di kereta penuh sesak, kue kesayanganmu dimakan adik, atau payungmu diambil orang? Dalam bahasa Jepang, **KAMU tetap menjadi topik (`私[わたし]は`)** dan benda milikmu tetap memakai **を**: ==Aは Bに 物[もの]を V受身形[うけみけい]==! Pola khas Jepang ini (pasif terdampak / adversative passive) langsung memancarkan rasa **“aduh, aku kena getahnya!”**.',
   visual:{
    mode:'perspective',
    actorRole:'Pelaku (Bに)',
    actorJa:'弟[おとうと]に',
    actorSub:'Melakukan aksi pada benda milik A',
    actionJa:'ケーキを==食[た]べられました==',
    actionLabel:'Benda milik A (を!) + V pasif',
    targetRole:'Pihak terdampak (Aは)',
    targetJa:'私[わたし]は',
    targetSub:'Merasakan kerugian / kekesalan',
   },
   breakdownTitle:'Bedah peran kalimat · Aは (terdampak) + Bに (pelaku) + 物を + V受身形',
   tokens:[
    {ja:'私[わたし]は',role:'Pihak terdampak (Aは)',literal:'saya'},
    {ja:'弟[おとうと]==に==',role:'Pelaku (Bに)',literal:'oleh adik laki-laki',focus:true},
    {ja:'ケーキ==を==食[た]べられました',role:'Benda milik A (を!) + pasif',literal:'kue saya dimakan',focus:true},
   ],
   contextSignals:['Aは Bに 物[もの]を Vられる','足[あし]を踏[ふ]まれました (kaki diinjak)','雨[あめ]に降[ふ]られました (kehujanan!)','ケーキを食[た]べられました'],
  },
  formation:{
   heading:'Susun pihak terdampak dengan は, pelaku dengan に, benda milik dengan を, lalu verba pasif.',
   lead:'Dua rahasia besar ==pasif terdampak== yang tidak ada padanan langsungnya di bahasa Inggris: **(1)** Benda milik A atau bagian tubuh A **TETAP memakai partikel **==を== (`足[あし]==を==踏[ふ]まれた`, `傘[かさ]==を==取[と]られた`)—JANGAN ubah ke `が` saat A adalah topiknya! **(2)** Bahkan **verba intransitif** pun bisa dipasifkan bila membuatmu kerepotan (`雨[あめ]に==降[ふ]られた==` = “kehujanan”, `赤[あか]ちゃんに==泣[な]かれた==` = “kena tangisan bayi semalaman”)!',
   chainTitle:'Aは（terdampak）+ Bに（pelaku）+ 物を（tetap を!）+ V受身形',
   chainKind:'formula',
   steps:[
    {form:'私[わたし]は（Aは）',label:'Pihak yang merasakan dampak/kerugian'},
    {form:'Bに（pelaku）+ 物[もの]を（milik A）',label:'に = pelaku · を = benda/bagian tubuh milik A'},
    {form:'==＋ V受身形[うけみけい]==',label:'足[あし]を踏[ふ]まれた · 傘[かさ]を取[と]られた',focus:true},
   ],
   tables:[
    {
     heading:'Dua variasi pasif terdampak yang wajib dikenal di JLPT N4',
     headers:['Jenis','Contoh kalimat','Rasa makna'],
     rows:[
      {
       cells:['1. Benda / tubuh milik A (を!)','満員[まんいん]電車[でんしゃ]で、隣[となり]の人[ひと]に==足[あし]を踏[ふ]まれました==。','Kaki saya terinjak orang sebelah di kereta sesak (sakit/kesal).'],
       jaCols:[1],
       badge:{text:'物[もの]を Vられる',tone:'mint'},
      },
      {
       cells:['2. Rahasia / barang diganggu','妹[いもうと]に私[わたし]の日記[にっき]を==読[よ]まれてしまいました==。','Buku harian saya malah dibaca adik (merasa terganggu!).'],
       jaCols:[1],
       badge:{text:'Terganggu!',tone:'sky'},
      },
      {
       cells:['3. Pasif intransitif (bonus N4!)','傘[かさ]を持[も]っていないときに、急[きゅう]に==雨[あめ]に降[ふ]られました==。','Pas nggak bawa payung, malah kehujanan mendadak (kerepotan!).'],
       jaCols:[1],
       badge:{text:'雨[あめ]に降[ふ]られる',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**JANGAN pakai pola ini untuk hal yang kamu syukuri!** Karena `Aは Bに 物[もの]を Vられる` membawa nuansa **terganggu / dirugikan**, kalau temanmu membantu memperbaiki sepedamu, JANGAN bilang `自転車[じてんしゃ]を直[なお]されました` (terdengar kesal!)—pakailah **〜てもらいました** (`自転車[じてんしゃ]を==直[なお]してもらいました==`, G119)!',
   qa:[
    {speaker:'A',ja:'あれ、すごく濡[ぬ]れていますね。大丈夫[だいじょうぶ]ですか。',translation:'Eh, kamu basah kuyup banget. Nggak apa-apa?'},
    {speaker:'B',ja:'駅[えき]から歩[ある]いている途中[とちゅう]で、急[きゅう]に==雨[あめ]に降[ふ]られてしまった==んです。',translation:'Di tengah jalan kaki dari stasiun, saya malah kehujanan mendadak.'},
   ],
  },
  examples:{
   heading:'Sangat hidup untuk curhat kesialan kecil sehari-hari—di kereta, di rumah, atau soal cuaca.',
   lead:'Sering kali pasif terdampak ini digabungkan dengan **〜てしまいました** (`傘[かさ]を取[と]られてしまいました`) untuk memperkuat rasa “duh, apes banget!”',
   sentence:{
    label:'Kalimat · Barang milik diambil di tempat umum',
    ja:'コンビニの前[まえ]で、誰[だれ]かに==傘[かさ]を取[と]られてしまいました==。',
    translation:'Di depan minimarket, payung saya malah diambil orang.',
    note:'誰[だれ]かに (pelaku) + 傘[かさ]を (tetap を!) + 取[と]られる → 取[と]られてしまいました.',
   },
   dialogue:{
    label:'Percakapan · Kurang tidur gara-gara tetangga atau adik',
    turns:[
     {speaker:'A',ja:'今日[きょう]、眠[ねむ]そうだね。ゆうべ遅[おそ]かったの？',translation:'Hari ini kamu kelihatan ngantuk banget. Semalam tidur larut?'},
     {speaker:'B',ja:'うん、夜中[よなか]に隣[となり]の部屋[へや]の人[ひと]に大[おお]きい声[こえ]で==騒[さわ]がれて==、全然[ぜんぜん]眠[ねむ]れなかったんだ。',translation:'Iya, tengah malam tetangga kamar sebelah berisik banget, jadi aku nggak bisa tidur sama sekali.'},
    ],
    note:'隣[となり]の人[ひと]に騒[さわ]がれて (pasif intransitif) langsung menyiratkan rasa terganggu!',
   },
   reading:{
    label:'Bacaan singkat · Pagi yang serba sial di perjalanan ke kantor',
    ja:'今朝[けさ]は本当[ほんとう]にツイていませんでした。家[いえ]を出[で]たすぐ後[あと]で==雨[あめ]に降[ふ]られ==、急[いそ]いで乗[の]った電車[でんしゃ]では前[まえ]の人[ひと]に==足[あし]を踏[ふ]まれました==。さらに会社[かいしゃ]の近[ちか]くで、車[くるま]に水[みず]を==かけられてしまいました==。こんな日[ひ]は早[はや]く帰[かえ]って休[やす]みたいです。',
    translation:'Pagi ini saya benar-benar sedang sial. Tepat setelah keluar rumah saya kehujanan, lalu di kereta yang kunaiki terburu-buru kakiku terinjak orang di depan. Parahnya lagi di dekat kantor, bajuku malah terciprat air oleh mobil. Hari seperti ini rasanya ingin cepat pulang dan istirahat.',
    note:'Tiga pasif terdampak beruntun (`雨[あめ]に降[ふ]られ`, `足[あし]を踏[ふ]まれました`, `水[みず]をかけられてしまいました`) menjaga sudut pandang “saya” tetap utuh.',
   },
   comparison:{
    heading:'Perbandingan · AはBに物[もの]をVられる (Dirugikan) vs AはBに物[もの]をVてもらう (Dibantu)',
    columns:[
     {label:'AはBに物[もの]をVられる (G115)',tone:'mint'},
     {label:'AはBに物[もの]をVてもらう (G119)',tone:'sky'},
    ],
    rows:[
     {aspect:'Perasaan A',cells:['**Terganggu / dirugikan / tidak diinginkan**','**Bersyukur / terbantu / mendapat manfaat**']},
     {aspect:'Situasi khas',cells:['Kaki diinjak, kue dimakan, payung diambil, kehujanan','Sepeda diperbaiki, foto diambilkan, tulisan dikoreksi']},
     {aspect:'Contoh',ja:true,cells:['弟[おとうと]にパソコンを==壊[こわ]されました==。','兄[あに]にパソコンを==直[なお]してもらいました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Objek milik A wajib tetap memakai を (jangan diganti が saat A jadi topik)!',
     wrong:'私[わたし]は満員[まんいん]電車[でんしゃ]で足[あし]が踏[ふ]まれました。',
     right:'私[わたし]は満員[まんいん]電車[でんしゃ]で==足[あし]を踏[ふ]まれました==。',
     reason:'Ketika **私[わたし]は** adalah topiknya, bagian tubuh atau benda milikmu (`足[あし]`, `傘[かさ]`, `財布[さいふ]`) tetap memakai **を** (`足[あし]を踏[ふ]まれました`).',
    },
    {
     kind:'boundary',
     badge:'Jangan tukar posisi partikel pelaku に dan objek を!',
     wrong:'私[わたし]はケーキに弟[おとうと]を食[た]べられました。',
     right:'私[わたし]は==弟[おとうと]にケーキを==食[た]べられました。',
     reason:'Pelaku selalu bertanda **に** (`弟[おとうと]に`), dan benda milikmu bertanda **を** (`ケーキを`)—kalau tertukar, artinya malah “adikmu dimakan kue”!',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu kejadian apes kecil yang pernah kamu alami (kehujanan, barang dipinjam tanpa izin, kaki terinjak) memakai AはBに物[もの]をVられました!',
   prompt:'Tulis 1–2 kalimat memakai （pelaku）に（benda milikmu）を + V受身形[うけみけい]ました.',
   starter:'（tempat / waktu）、（pelaku）==に==（物[もの]）==を==（V受身形[うけみけい]）==ました==。',
   aids:[
    {ja:'足[あし]を踏[ふ]まれました',meaning:'kaki saya diinjak'},
    {ja:'傘[かさ]を取[と]られました',meaning:'payung saya diambil'},
    {ja:'ケーキを食[た]べられました',meaning:'kue saya dimakan'},
    {ja:'雨[あめ]に降[ふ]られました',meaning:'kehujanan'},
    {ja:'名前[なまえ]を間違[まちが]えられました',meaning:'nama saya salah disebut'},
   ],
   placeholder:'Tulis cerita pasif terdampakmu di sini…',
   rubric:[
    'Menandai pelaku dengan に dan benda/bagian tubuh milik topik dengan を.',
    'Dipakai untuk kejadian yang berdampak mengganggu atau merugikan (bukan bantuan yang disyukuri).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'Aは + B==に== + 物[もの]==を== + ==V受身形[うけみけい]==',isJa:true},
    {key:'Partikel objek',value:'Benda milik A **WAJIB tetap を** (`傘[かさ]を取[と]られた`)',isJa:true},
    {key:'Intransitif',value:'==雨[あめ]に降[ふ]られた== (kehujanan) · 赤[あか]ちゃんに泣[な]かれた',isJa:true},
    {key:'Bukan syukur!',value:'Untuk bantuan yang disyukuri → pakai ==〜てもらう== (G119)',isJa:true},
   ],
   exceptionTitle:'Jangan pakai untuk bantuan!',
   exceptionBody:'`友達[ともだち]に自転車[じてんしゃ]を直[なお]されました` terdengar mengeluh! Kalau kamu berterima kasih, gunakan **直[なお]してもらいました**.',
   reminder:{ja:'満員[まんいん]電車[でんしゃ]で隣[となり]の人[ひと]==に足[あし]を踏[ふ]まれました==。',translation:'Di kereta penuh sesak, kaki saya terinjak orang di sebelah.'},
   relatedTitle:'Keluarga pasif & sudut pandang',
   related:[
    {ja:'AはBにVられる',meaning:'pasif langsung (G114)'},
    {ja:'受身[うけみ] vs 〜てもらう',meaning:'memilih pasif vs bantuan (G119)'},
    {ja:'〜てしまう',meaning:'terlanjur / apes'},
   ],
  },
  practiceLead:'Gunakan Aは Bに 物[もの]を V受身形[うけみけい] (pertahankan を pada milik A!) untuk kejadian yang membuat A merasa terganggu atau dirugikan.',
 },

 G116:{
  id:'G116',
  strandLabel:'Bentuk Verba & Diatesis · Pencipta & Pelaku Karya (によってVられる)',
  meaning:{
   heading:'Menyebut pencipta, perancang, atau penemu suatu karya dalam kalimat pasif.',
   lead:'“Lukisan terkenal ini **dilukis oleh** pelukis legendaris”, atau “Jembatan ini **dirancang oleh** arsitek Jepang”! Ketika **hasil karya atau penemuan** menjadi topik (`この絵[え]は`), kita tidak memakai `に` biasa untuk penciptanya—melainkan ==Bによって V受身形[うけみけい]== agar terdengar objektif, rapi, dan resmi!',
   visual:{
    mode:'perspective',
    actorRole:'Pencipta / Penemu (Bによって)',
    actorJa:'有名[ゆうめい]な建築家[けんちくか]によって',
    actorSub:'Pihak yang menciptakan / merancang',
    actionJa:'==設計[せっけい]されました==',
    actionLabel:'Verba pasif karya (受身形[うけみけい])',
    targetRole:'Karya / Hasil (Aは)',
    targetJa:'この美術館[びじゅつかん]は',
    targetSub:'Topik kalimat yang disoroti',
   },
   breakdownTitle:'Bedah peran kalimat · Aは (karya) + Bによって (pencipta) + V受身形',
   tokens:[
    {ja:'この美術館[びじゅつかん]は',role:'Karya / Bangunan (Aは)',literal:'museum seni ini'},
    {ja:'有名[ゆうめい]な建築家[けんちくか]==によって==',role:'Pencipta / Perancang',literal:'oleh arsitek terkenal',focus:true},
    {ja:'==設計[せっけい]されました==',role:'Verba pasif (bukan aktif!)',literal:'dirancang',focus:true},
   ],
   contextSignals:['Aは Bによって V受身形[うけみけい]','〜によって書[か]かれました','〜によって作[つく]られました','〜によって発見[はっけん]されました'],
  },
  formation:{
   heading:'Jadikan karya sebagai topik dengan は, tandai pencipta dengan によって, lalu gunakan verba pasif.',
   lead:'Mengapa bahasa Jepang memakai ==によって== dan bukan `に`? Karena dalam `この本[ほん]は田中[たなか]さんに書[か]かれました`, `に` terdengar sedikit rancu seperti pasif emosional/terdampak; sedangkan ==によって== secara jernih memberi kredit objektif kepada **pencipta, penulis, penemu, arsitek, atau penyelenggara** (`書[か]かれる`, `描[か]かれる`, `設計[せっけい]される`, `発明[はつめい]される`, `建[た]てられる`)!',
   chainTitle:'Aは（karya/penemuan）+ B（pencipta）+ によって + V受身形',
   chainKind:'formula',
   steps:[
    {form:'この絵[え]は · この橋[はし]は · 電球[でんきゅう]は',label:'Karya, bangunan, penemuan, atau aturan'},
    {form:'有名[ゆうめい]な画家[がか] · 科学者[かがくしゃ] + ==によって==',label:'Pencipta / penemu / perancang'},
    {form:'==描[か]かれました · 発明[はつめい]されました==',label:'Verba wajib dalam bentuk pasif!',focus:true},
   ],
   tables:[
    {
     heading:'Pasangan karya & verba pasif paling populer dengan 〜によって',
     headers:['Bidang','Contoh kalimat','Verba pasif'],
     rows:[
      {
       cells:['Buku / Sastra','この小説[しょうせつ]は百年[ひゃくねん]前[まえ]に有名[ゆうめい]な作家[さっか]==によって書[か]かれました==。','書[か]く → ==書[か]かれる=='],
       jaCols:[1,2],
       badge:{text:'Karya tulis',tone:'mint'},
      },
      {
       cells:['Arsitektur / Seni','この公園[こうえん]は市民[しみん]の協力[きょうりょく]==によって作[つく]られました==。','作[つく]る → ==作[つく]られる=='],
       jaCols:[1,2],
       badge:{text:'Bangunan',tone:'sky'},
      },
      {
       cells:['Sains / Sejarah','この薬[くすり]は多[おお]くの学者[がくしゃ]==によって開発[かいはつ]されました==。','開発[かいはつ]する → ==開発[かいはつ]される=='],
       jaCols:[1,2],
       badge:{text:'Penemuan',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Jangan pakai によって untuk kejadian pribadi sehari-hari!** Untuk dipuji guru, diajak teman, atau kakimu terinjak di kereta, WAJIB tetap memakai **に** (`先生[せんせい]==に==ほめられました`, BUKAN `先生[せんせい]によってほめられました` ×)! Simpan **によって** khusus untuk **pencipta karya, penemuan, bangunan, atau peristiwa/perubahan berskala besar**!',
   qa:[
    {speaker:'A',ja:'わあ、とてもユニークな形[かたち]の図書館[としょかん]ですね！',translation:'Wah, perpustakaan yang bentuknya unik banget ya!'},
    {speaker:'B',ja:'ええ、世界[せかい]的[てき]な建築家[けんちくか]==によって設計[せっけい]された==んですよ。',translation:'Iya, gedung ini dirancang oleh seorang arsitek kelas dunia lho.'},
   ],
  },
  examples:{
   heading:'Sangat sering muncul di papan penjelasan museum, brosur wisata sejarah, ensiklopedia, dan artikel berita.',
   lead:'Ingat juga catatan dari unit sebelumnya: `によって` di luar kalimat pasif bisa berarti “tergantung pada” (`国[くに]によって違[ちが]う`) atau “melalui/sebab”—di sini, ciri khasnya adalah ia **langsung berpasangan dengan V受身形[うけみけい]**!',
   sentence:{
    label:'Kalimat · Papan keterangan di galeri seni',
    ja:'この絵[え]は、十九[じゅうきゅう]世紀[せいき]のフランス人[じん]画家[がか]==によって描[か]かれました==。',
    translation:'Lukisan ini dilukis oleh seorang pelukis Prancis abad ke-19.',
    note:'この絵[え]は (topik karya) + 画家[がか]によって (pencipta) + 描[か]く → 描[か]かれました (pasif!).',
   },
   dialogue:{
    label:'Percakapan · Pemandu wisata menjelaskan sejarah jembatan kota',
    turns:[
     {speaker:'A',ja:'この古[ふる]い石[いし]の橋[はし]は、いつごろできたんですか。',translation:'Jembatan batu tua ini dibangun sekitar kapan ya?'},
     {speaker:'B',ja:'江戸[えど]時代[じだい]に地元[じもと]の職人[しょくにん]たち==によって建[た]てられた==そうですよ。',translation:'Katanya dibangun pada zaman Edo oleh para perajin setempat lho.'},
    ],
    note:'建[た]てる (Gol. 2) → 建[た]てられた berpasangan rapi dengan 職人[しょくにん]たちによって.',
   },
   reading:{
    label:'Bacaan singkat · Mengunjungi museum sains',
    ja:'先週[せんしゅう]の土曜日[どようび]、科学[かがく]博物館[はくぶつかん]へ行[い]きました。展示[てんじ]コーナーには、私[わたし]たちの生活[せいかつ]を変[か]えたたくさんの道具[どうぐ]が紹介[しょうかい]されていました。電話[でんわ]や飛行機[ひこうき]がどんな人[ひと]==によって発明[はつめい]された==のかを知[し]ることができ、とても勉強[べんきょう]になりました。',
    translation:'Sabtu lalu saya pergi ke museum sains. Di ruang pameran diperkenalkan banyak alat yang mengubah hidup kita. Saya bisa mengetahui oleh siapa saja telepon dan pesawat terbang ditemukan, sehingga sangat menambah wawasan.',
    note:'どんな人[ひと]によって発明[はつめい]されたのか menunjukkan pola tanya dengan によって＋pasif.',
   },
   comparison:{
    heading:'Perbandingan · Bによって Vられる (Pencipta karya) vs Bに Vられる (Interaksi antarorang)',
    columns:[
     {label:'Bによって Vられる (G116)',tone:'mint'},
     {label:'Bに Vられる (G114 / G115)',tone:'sky'},
    ],
    rows:[
     {aspect:'Topik (Aは)',cells:['**Karya, bangunan, penemuan, buku, aturan**','**Orang / pihak yang mengalami langsung**']},
     {aspect:'Peran B',cells:['**Pencipta, perancang, penemu, penyelenggara**','Pelaku interaksi pribadi sehari-hari']},
     {aspect:'Contoh',ja:true,cells:['この曲[きょく]はモーツァルト==によって作[つく]られた==。','私[わたし]は先生[せんせい]==にほめられた==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jika karya menjadi topik (この絵は), verbanya WAJIB pasif (bukan aktif)!',
     wrong:'この小説[しょうせつ]は夏目[なつめ]漱石[そうせき]によって書[か]きました。',
     right:'この小説[しょうせつ]は夏目[なつめ]漱石[そうせき]==によって書[か]かれました==。',
     reason:'Karena `この小説[しょうせつ]` adalah karya yang **ditulis** (bukan yang menulis!), verbanya harus pasif **書[か]かれました**, bukan aktif `書[か]きました`!',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai によって untuk kejadian pribadi sehari-hari—gunakan に!',
     wrong:'私[わたし]は母[はは]によってしかられました。',
     right:'私[わたし]は母[はは]==に==しかられました。',
     reason:'Dipuji, dimarahi, diajak, atau diinjak adalah interaksi pribadi sehari-hari—selalu gunakan **に**, bukan `によって`!',
    },
   ],
  },
  writing:{
   heading:'Tulis 1–2 kalimat tentang sebuah buku, film, lagu, atau bangunan terkenal dan siapa penciptanya memakai AはBによってVられました!',
   prompt:'Tulis 1–2 kalimat memakai （karya）は（pencipta）によって + V受身形[うけみけい]ました.',
   starter:'この（karya / bangunan）は（pencipta）==によって==（V受身形[うけみけい]）==ました==。',
   aids:[
    {ja:'〜によって書[か]かれました',meaning:'ditulis oleh…'},
    {ja:'〜によって作[つく]られました',meaning:'dibuat oleh…'},
    {ja:'〜によって描[か]かれました',meaning:'dilukis oleh…'},
    {ja:'〜によって建[た]てられました',meaning:'dibangun oleh…'},
    {ja:'〜によって発明[はつめい]されました',meaning:'ditemukan/diciptakan oleh…'},
   ],
   placeholder:'Tulis kalimat karya & pencipta dengan 〜によってVられる di sini…',
   rubric:[
    'Menempatkan karya/hasil sebagai topik (は) dan penciptanya dengan によって.',
    'Mengubah verba menjadi bentuk pasif yang tepat (bukan aktif).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'Aは（karya）+ B==によって==（pencipta）+ ==V受身形[うけみけい]==',isJa:true},
    {key:'Verba khas',value:'書[か]かれる · 描[か]かれる · 作[つく]られる · 建[た]てられる · 発明[はつめい]される',isJa:true},
    {key:'Karya = pasif!',value:'この絵[え]は〜によって==描[か]かれた== (bukan 描[か]いた!)',isJa:true},
    {key:'Beda に',value:'Interaksi pribadi (`ほめられる`) tetap pakai ==に==!'},
   ],
   exceptionTitle:'Khusus pencipta/penemu, bukan obrolan pribadi!',
   exceptionBody:'Pakai **によって** untuk karya, bangunan, dan penemuan. Untuk dipuji/dimarahi/diinjak, selalu pakai **に**!',
   reminder:{ja:'この映画[えいが]は有名[ゆうめい]な監督[かんとく]==によって作[つく]られました==。',translation:'Film ini dibuat oleh sutradara terkenal.'},
   relatedTitle:'Keluarga pasif & keterangan',
   related:[
    {ja:'AはBにVられる',meaning:'pasif langsung antarorang (G114)'},
    {ja:'〜と言[い]われている',meaning:'dikatakan secara luas (G117)'},
    {ja:'〜について',meaning:'tentang / mengenai topik (G137)'},
   ],
  },
  practiceLead:'Gunakan Aは Bによって V受身形[うけみけい] untuk memberi kredit pada pencipta, perancang, atau penemu suatu karya/hasil, dan pastikan verbanya berbentuk pasif.',
 },

 G117:{
  id:'G117',
  strandLabel:'Informasi & Struktur Kalimat · Anggapan Umum & Tradisi (と言われている)',
  meaning:{
   heading:'Melaporkan anggapan umum, reputasi, atau tradisi yang beredar luas di masyarakat.',
   lead:'“Konon minum air putih pagi hari itu baik untuk kesehatan”, atau “Gunung ini **dikenal/dikatakan sebagai** tempat paling indah di musim gugur”! Saat tidak menunjuk satu orang tertentu melainkan **pandangan masyarakat luas**, gabungkan bentuk biasa dengan pasif-keadaan ==〜と言[い]われている== (**と言[い]われています**)!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Isi anggapan umum (普通形)',
    leftJa:'朝[あさ]ごはんは健康[けんこう]にいい',
    leftSub:'Sarapan itu baik untuk kesehatan',
    bridgeJa:'==と==',
    bridgeLabel:'Partikel kutip',
    rightLabel:'Pasif-keadaan umum',
    rightJa:'==言[い]われています==。',
    rightSub:'Dikatakan secara luas.',
   },
   breakdownTitle:'Bedah peran kalimat · klausa 普通形 + と + 言われています',
   tokens:[
    {ja:'朝[あさ]ごはんは健康[けんこう]にいい',role:'Isi kepercayaan umum (普通形[ふつうけい])',literal:'sarapan baik bagi kesehatan'},
    {ja:'==と==',role:'Partikel kutip',literal:'bahwa'},
    {ja:'==言[い]われています==',role:'Pasif-keadaan (言[い]う → 言[い]われる)',literal:'dikatakan secara luas',focus:true},
   ],
   contextSignals:['普通形[ふつうけい]＋と言[い]われている','N / な-adj だ＋と言[い]われている','昔[むかし]から〜と言[い]われている','日本[にほん]では〜と言[い]われている'],
  },
  formation:{
   heading:'Sambungkan bentuk biasa lengkap ke と言[い]われている.',
   lead:'Perhatikan dua jebakan bentuk yang sering muncul: **(1)** `言[い]う` adalah verba Gol. 1 berakhiran `う`, jadi pasifnya ==言[い]われる== (`う → わ`, BUKAN `言[い]うれる` atau `言[い]いられる`!), lalu ditambah `ている` menjadi ==言[い]われている== (“terus dikatakan sampai sekarang”); **(2)** Di depan `と`, nomina dan adjektiva な non-lampau afirmatif **WAJIB memakai **==だ== (`大切[たいせつ]==だ==と言[い]われている`, `有名[ゆうめい]==だ==と言[い]われている`)!',
   chainTitle:'Klausa (普通形 · N/な-adj wajib だ) + と + 言われている / 言われています',
   chainKind:'formula',
   steps:[
    {form:'V普通形[ふつうけい] · い-adj',label:'体[からだ]にいい · 運[うん]がよくなる'},
    {form:'N / な-adj + ==だ== (non-lampau)',label:'大切[たいせつ]だ · 有名[ゆうめい]だ (bukan な!)'},
    {form:'==＋ と言[い]われています==',label:'Dikatakan / dipercaya secara luas',focus:true},
   ],
   tables:[
    {
     heading:'Tiga ranah favorit 〜と言[い]われている di bacaan JLPT N4',
     headers:['Ranah','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Kesehatan & Sains populer','睡眠[すいみん]は勉強[べんきょう]にも==大切[たいせつ]だと言[い]われています==。','Tidur dikatakan juga penting bagi proses belajar.'],
       jaCols:[1],
       badge:{text:'Pengetahuan umum',tone:'mint'},
      },
      {
       cells:['Tradisi & Legenda','昔[むかし]から、この泉[いずみ]の水[みず]を飲[の]むと==元気[げんき]になると言[い]われています==。','Sejak dulu konon katanya kalau minum air mata air ini akan jadi sehat.'],
       jaCols:[1],
       badge:{text:'Tradisi / Konon',tone:'sky'},
      },
      {
       cells:['Reputasi tempat / budaya','この地域[ちいき]は温泉[おんせん]が==有名[ゆうめい]だと言[い]われています==。','Daerah ini dikenal/dikatakan terkenal dengan pemandian air panasnya.'],
       jaCols:[1],
       badge:{text:'Reputasi',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Jangan tertukar dengan `〜と言[い]っていた` (G108)!** Jika kamu meneruskan ucapan **satu orang tertentu** (`田中[たなか]さん`, `先生[せんせい]`), pakai **〜と言[い]っていました** (G108). Pakai **〜と言[い]われています** hanya bila sumbernya **masyarakat luas / tradisi / anggapan umum** tanpa menunjuk satu penutur tunggal!',
   qa:[
    {speaker:'A',ja:'日本[にほん]では、お正月[しょうがつ]にどうしてそばを食[た]べるんですか。',translation:'Di Jepang kenapa orang makan mi soba menjelang Tahun Baru?'},
    {speaker:'B',ja:'細[ほそ]く長[なが]いそばのように、==長生[ながい]きできると言[い]われている==んですよ。',translation:'Konon dikatakan bahwa seperti mi soba yang tipis dan panjang, kita bisa berumur panjang lho.'},
   ],
  },
  examples:{
   heading:'Sangat sering hadir dalam artikel budaya, esai kesehatan, panduan wisata, dan bacaan JLPT N4.',
   lead:'Kata keterangan yang sangat akrab membuka pola ini adalah **昔[むかし]から** (“sejak dulu”), **一般[いっぱん]的[てき]に** (“secara umum”), dan **日本[にほん]では** (“di Jepang…”).',
   sentence:{
    label:'Kalimat · Pengetahuan kesehatan umum',
    ja:'緑茶[りょくちゃ]を毎日[まいにち]飲[の]むのは、体[からだ]に==いいと言[い]われています==。',
    translation:'Minum teh hijau setiap hari dikatakan baik untuk tubuh.',
    note:'いい (い-adj, tanpa だ) + と言[い]われています melaporkan anggapan populer.',
   },
   dialogue:{
    label:'Percakapan · Mengobrol tentang tradisi lokal saat berwisata',
    turns:[
     {speaker:'A',ja:'この古[ふる]い木[き]の前[まえ]で、みんな写真[しゃしん]を撮[と]っていますね。',translation:'Di depan pohon tua ini semua orang pada berfoto ya.'},
     {speaker:'B',ja:'ええ、この木[き]にさわると==幸[しあわ]せになれると言[い]われている==そうですよ。',translation:'Iya, katanya pohon ini dipercaya bisa membawa kebahagiaan kalau disentuh lho.'},
    ],
    note:'幸[しあわ]せになれると言[い]われている menyampaikan legenda/kepercayaan setempat.',
   },
   reading:{
    label:'Bacaan singkat · Kebiasaan baik sebelum tidur',
    ja:'よく眠[ねむ]るためには、寝[ね]る一時間[いちじかん]前[まえ]からスマホを見[み]ないほうが==いいと言[い]われています==。また、ぬるめのおふろにゆっくり入[はい]ることも==効果[こうか]的[てき]だと言[い]われています==。私[わたし]も先週[せんしゅう]から試[ため]してみたら、朝[あさ]すっきり起[お]きられるようになりました。',
    translation:'Agar bisa tidur nyenyak, dikatakan lebih baik tidak melihat ponsel mulai satu jam sebelum tidur. Selain itu, berendam santai di air hangat suam-suam kuku juga dikatakan efektif. Sejak minggu lalu saya ikut mencobanya, dan pagi hari jadi bisa bangun segar.',
    note:'いいと言[い]われています (い-adj) dan 効果[こうか]的[てき]だと言[い]われています (な-adj wajib だ!).',
   },
   comparison:{
    heading:'Perbandingan · 〜と言[い]われている (Anggapan umum · G117) vs 〜と言[い]っていた (Satu orang · G108)',
    columns:[
     {label:'〜と言[い]われている (G117)',tone:'mint'},
     {label:'〜と言[い]っていた (G108)',tone:'sky'},
    ],
    rows:[
     {aspect:'Sumber informasi',cells:['**Masyarakat luas / tradisi / reputasi umum**','**Satu penutur spesifik** (`田中[たなか]さん`, `母[はは]`)']},
     {aspect:'Bentuk verba',cells:['Pasif-keadaan **言[い]われている** (“dikatakan”)','Aktif-lampau **言[い]っていた** (“tadi bilang”)']},
     {aspect:'Contoh',ja:true,cells:['日本[にほん]は安全[あんぜん]だ==と言[い]われている==。','田中[たなか]さんは安全[あんぜん]だ==と言[い]っていた==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Pasif dari 言う adalah 言われる—dan pertahankan だ pada N/な-adj!',
     wrong:'朝[あさ]の散歩[さんぽ]は健康[けんこう]に大切[たいせつ]なと言[い]いられています。',
     right:'朝[あさ]の散歩[さんぽ]は健康[けんこう]に==大切[たいせつ]だと言[い]われています==。',
     reason:'Dua koreksi penting: **(1)** `大切[たいせつ]だ` (bukan `な`!) sebelum `と`, dan **(2)** pasif `言[い]う` adalah **言[い]われる** (う→わ!), bukan `言[い]いられる`!',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai と言われている untuk meneruskan ucapan satu orang tertentu!',
     wrong:'さっき山田[やまだ]さんは明日[あした]休[やす]むと言[い]われています。',
     right:'さっき山田[やまだ]さんは明日[あした]休[やす]む==と言[い]っていました==。',
     reason:'Karena yang berbicara adalah satu orang spesifik (`山田[やまだ]さん`), gunakan **と言[い]っていました** (G108), bukan `と言[い]われている`!',
    },
   ],
  },
  writing:{
   heading:'Tulis satu anggapan umum, tips kesehatan, atau tradisi di daerahmu memakai 〜と言[い]われています!',
   prompt:'Tulis 1–2 kalimat memakai 普通形[ふつうけい] (N/な-adj pakai だ) + と言[い]われています.',
   starter:'（tempat / 昔[むかし]から）、（anggapan umum 普通形[ふつうけい]）==と言[い]われています==。',
   aids:[
    {ja:'昔[むかし]から',meaning:'sejak zaman dahulu'},
    {ja:'体[からだ]にいいと言[い]われています',meaning:'dikatakan baik untuk tubuh'},
    {ja:'大切[たいせつ]だと言[い]われています',meaning:'dikatakan penting'},
    {ja:'有名[ゆうめい]だと言[い]われています',meaning:'dikenal / dikatakan terkenal'},
    {ja:'幸[しあわ]せになると言[い]われています',meaning:'konon akan menjadi bahagia'},
   ],
   placeholder:'Tulis anggapan umum atau tradisi dengan 〜と言[い]われています di sini…',
   rubric:[
    'Menggunakan bentuk biasa lengkap (dengan だ pada N/な-adj) sebelum と言[い]われている.',
    'Menyampaikan pandangan umum, reputasi, atau tradisi (bukan ucapan satu orang spesifik).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'V普通形[ふつうけい] / い-adj + ==と言[い]われている==',isJa:true},
    {key:'N / な-adj',value:'N / な-adj + ==だと言[い]われている== (wajib だ!)',isJa:true},
    {key:'Bentuk pasif',value:'言[い]う → ==言[い]われる== → ==言[い]われている==',isJa:true},
    {key:'Cakupan',value:'Anggapan luas / tradisi (1 orang → ==と言[い]っていた==)'},
   ],
   exceptionTitle:'Cek 言われている & だ!',
   exceptionBody:'Pasif `言[い]う` adalah **言[い]われる** (う→わ!), dan sebelum `と` tetap pakai **だ** (`大切[たいせつ]だと言[い]われています`), bukan `な`!',
   reminder:{ja:'早起[はやお]きは健康[けんこう]に==いいと言[い]われています==。',translation:'Bangun pagi dikatakan baik untuk kesehatan.'},
   relatedTitle:'Keluarga pasif & pelaporan umum',
   related:[
    {ja:'〜と言[い]っていた',meaning:'meneruskan ucapan 1 orang (G108)'},
    {ja:'〜によってVられる',meaning:'pasif pencipta/karya (G116)'},
    {ja:'〜によると',meaning:'menurut sumber tertentu (G138)'},
   ],
  },
  practiceLead:'Gunakan bentuk biasa lengkap (termasuk だ pada N/な-adj) + と言[い]われている untuk anggapan umum, reputasi, atau tradisi masyarakat luas.',
 },

 G118:{
  id:'G118',
  strandLabel:'Bentuk Verba & Diatesis · Pasif Negatif & Lampau (〜られない／〜られた)',
  meaning:{
   heading:'Menyangkal dan melampaukan kata kerja pasif dalam ragam biasa maupun sopan.',
   lead:'“Saya **tidak terpilih** jadi wakil tim”, atau “Usulan itu **tidak diterima** kemarin” — begitu sebuah verba sudah diubah menjadi bentuk pasif (`選[えら]ばれる`, `見[み]られる`), berita terbaiknya adalah **SEMUANYA 100% berkonjugasi persis seperti verba Golongan 2 (ichidan)**! Cukup lepas `る`, lalu pasang `ない / た / なかった / ません / ませんでした`!',
   beforeAfter:{
    beforeLabel:'Pasif non-lampau positif (選ばれます)',
    beforeText:'代表[だいひょう]に選[えら]ばれます。',
    beforeIsJapanese:true,
    beforeSub:'Akan terpilih sebagai perwakilan.',
    afterLabel:'Pasif negatif lampau (選ばれませんでした)',
    afterJa:'残念[ざんねん]ながら、今回[こんかい]は代表[だいひょう]に==選[えら]ばれませんでした==。',
    afterSub:'Sayangnya, kali ini saya tidak terpilih sebagai perwakilan.',
   },
   breakdownTitle:'Bedah langkah · V pasif (buang る!) + akhiran Golongan 2',
   tokens:[
    {ja:'選[えら]ばれ',role:'Pangkal pasif (buang る!)',literal:'dipilih (pangkal)'},
    {ja:'==ません==',role:'Negatif sopan',literal:'tidak',focus:true},
    {ja:'==でした==',role:'Kala lampau',literal:'(lampau)',focus:true},
   ],
   contextSignals:['〜られない / 〜られません','〜られた / 〜られました','〜られなかった / 〜られませんでした','Lepas る seperti Gol. 2!'],
  },
  formation:{
   heading:'Buang る di ujung bentuk pasif, lalu sambungkan akhiran negatif atau lampau.',
   lead:'Sekali lagi, tak peduli verba asalnya Golongan 1 (`選[えら]ぶ`), Golongan 2 (`見[み]る`), atau Golongan 3 (`する / 来[く]る`), **setelah berbentuk pasif, semua akhiran `る`-nya tinggal dilepas**! Jangan pernah meninggalkan `る` di tengah (`選[えら]ばれるなかった` × → **選[えら]ばれなかった** ✓)!',
   chainTitle:'V pasif (〜れる / 〜られる) → buang る → + ない / た / なかった / ませんでした',
   chainKind:'transform',
   steps:[
    {form:'選[えら]ばれる · 使[つか]われる · 開催[かいさい]される',label:'Bentuk pasif kamus'},
    {form:'選[えら]ばれ · 使[つか]われ · 開催[かいさい]され',label:'Buang る (persis Gol. 2!)'},
    {form:'==選[えら]ばれない · 選[えら]ばれた · 選[えら]ばれなかった==',label:'Negatif · Lampau · Negatif lampau',focus:true},
   ],
   tables:[
    {
     heading:'Matriks 4 bentuk pasif (`選[えら]ばれる` · sopan & biasa)',
     headers:['Waktu & Polaritas','Bentuk biasa','Bentuk sopan'],
     rows:[
      {
       cells:['Non-lampau (+)','==選[えら]ばれる==','==選[えら]ばれます=='],
       jaCols:[1,2],
       badge:{text:'(+) Kini/Depan',tone:'mint'},
      },
      {
       cells:['Non-lampau (−)','==選[えら]ばれない==','==選[えら]ばれません=='],
       jaCols:[1,2],
       badge:{text:'(−) Tidak / Belum',tone:'sky'},
      },
      {
       cells:['Lampau (+)','==選[えら]ばれた==','==選[えら]ばれました=='],
       jaCols:[1,2],
       badge:{text:'(+) Tadi/Dulu',tone:'mint'},
      },
      {
       cells:['Lampau (−)','==選[えら]ばれなかった==','==選[えら]ばれませんでした=='],
       jaCols:[1,2],
       badge:{text:'(−) Dulu tidak',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Jebakan klasik JLPT N4 — Aktif (−) vs Pasif (−)!** Jangan sampai mata meleset antara **選[えら]びませんでした** (“saya **tidak memilih**” — aktif!) dan **選[えら]ばれませんでした** (“saya **tidak terpilih**” — pasif!). Perhatikan juga waktu: **使[つか]われない** (sekarang tidak dipakai) vs **使[つか]われなかった** (dulu/tadi tidak dipakai)!',
   qa:[
    {speaker:'A',ja:'昨日[きのう]の雨[あめ]で、試合[しあい]はどうなりましたか。',translation:'Karena hujan kemarin, pertandingannya jadi gimana?'},
    {speaker:'B',ja:'グラウンドが使[つか]えなくて、昨日[きのう]は==行[おこな]われませんでした==。来週[らいしゅう]に延期[えんき]です。',translation:'Lapangannya tidak bisa dipakai, jadi kemarin tidak diselenggarakan. Ditunda ke minggu depan.'},
   ],
  },
  examples:{
   heading:'Kunci membaca laporan hasil seleksi, sejarah perubahan kebiasaan, dan berita pembatalan acara.',
   lead:'Perhatikan betapa sering bentuk pasif negatif (`もう使[つか]われていません` = “sudah tidak dipakai lagi”, `誰[だれ]にも見[み]られなかった` = “tidak dilihat siapa pun”) muncul di bacaan N4!',
   sentence:{
    label:'Kalimat · Barang lama yang kini tidak dipakai lagi',
    ja:'この駅[えき]では、古[ふる]い紙[かみ]の切符[きっぷ]はあまり==使[つか]われなくなりました==。',
    translation:'Di stasiun ini, tiket kertas model lama sudah jarang digunakan lagi.',
    note:'使[つか]われる → 使[つか]われない → 使[つか]われなくなる (“menjadi tidak dipakai lagi”).',
   },
   dialogue:{
    label:'Percakapan · Lega tidak ketahuan menyiapkan kejutan',
    turns:[
     {speaker:'A',ja:'誕生日[たんじょうび]のケーキ、うまく隠[かく]せた？',translation:'Kue ulang tahunnya berhasil disembunyikan dengan baik?'},
     {speaker:'B',ja:'うん、大丈夫[だいじょうぶ]！まだ誰[だれ]にも==見[み]つからなかった==し、==見[み]られませんでした==よ。',translation:'Iya aman! Belum ketahuan siapa pun dan tidak terlihat juga kok.'},
    ],
    note:'見[み]られる (buang る!) + ませんでした = “tidak terlihat (oleh siapa pun)”.',
   },
   reading:{
    label:'Bacaan singkat · Hasil lomba poster sekolah',
    ja:'先月[せんげつ]、市[し]のポスターコンテストに応募[おうぼ]しました。結果[けっか]が出[で]ましたが、私[わたし]の作品[さくひん]は残念[ざんねん]ながら==選[えら]ばれませんでした==。でも、審査員[しんさいん]のコメントで色[いろ]づかいを==ほめられた==ので、来年[らいねん]もまた挑戦[ちょうせん]しようと思[おも]います。',
    translation:'Bulan lalu saya mendaftar lomba poster kota. Hasilnya sudah keluar, namun sayangnya karya saya tidak terpilih. Meski begitu, dalam komentar juri penggunaan warna saya dipuji, jadi tahun depan saya ingin mencoba lagi.',
    note:'選[えら]ばれませんでした (pasif negatif lampau) kontras rapi dengan ほめられた (pasif positif lampau).',
   },
   comparison:{
    heading:'Perbandingan · Pasif Negatif Lampau vs Aktif Negatif Lampau',
    columns:[
     {label:'Pasif (−) Lampau (G118)',tone:'mint'},
     {label:'Aktif (−) Lampau (Biasa)',tone:'sky'},
    ],
    rows:[
     {aspect:'Sudut pandang',cells:['Subjek **tidak dikenai** tindakan','Subjek **tidak melakukan** tindakan']},
     {aspect:'Contoh 選[えら]ぶ',ja:true,cells:['==選[えら]ばれませんでした== (tidak terpilih)','==選[えら]びませんでした== (tidak memilih)']},
     {aspect:'Contoh 呼[よ]ぶ',ja:true,cells:['==呼[よ]ばれなかった== (tidak diundang)','==呼[よ]ばなかった== (tidak mengundang)']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Selalu buang る di akhir bentuk pasif sebelum ない / なかった / た!',
     wrong:'私[わたし]の案[あん]は会議[かいぎ]で選[えら]ばれるなかった。',
     right:'私[わたし]の案[あん]は会議[かいぎ]で==選[えら]ばれなかった==。',
     reason:'Setelah menjadi `選[えら]ばれる`, perlakukan 100% seperti verba Golongan 2—buang `る` lalu sambung `なかった` (`選[えら]ばれなかった`)!',
    },
    {
     kind:'boundary',
     badge:'Jangan tertukar antara 呼ばれませんでした (tidak diundang) vs 呼びませんでした (tidak mengundang)!',
     wrong:'パーティーに呼[よ]びませんでしたから、行[い]きませんでした。（maksudnya: karena saya tidak diundang）',
     right:'パーティーに==呼[よ]ばれませんでした==から、行[い]きませんでした。',
     reason:'`呼[よ]びませんでした` berarti “saya tidak mengundang (orang lain)”. Untuk “saya tidak diundang”, wajib memakai pasif **呼[よ]ばれませんでした**!',
    },
   ],
  },
  writing:{
   heading:'Tulis 1–2 kalimat memakai pasif negatif atau pasif negatif lampau (〜られません / 〜られませんでした / 〜られなかった)!',
   prompt:'Tulis 1–2 kalimat dengan melepas る dari bentuk pasif lalu menambahkan akhiran negatif/lampau.',
   starter:'（topik）は（waktu / tempat）で（V pasif buang る）==ませんでした / なかった==。',
   aids:[
    {ja:'選[えら]ばれませんでした',meaning:'tidak terpilih'},
    {ja:'行[おこな]われませんでした',meaning:'tidak diselenggarakan'},
    {ja:'使[つか]われません',meaning:'tidak digunakan'},
    {ja:'見[み]られませんでした',meaning:'tidak terlihat / dilihat'},
    {ja:'しかられませんでした',meaning:'tidak dimarahi'},
   ],
   placeholder:'Tulis kalimat pasif negatif / lampau di sini…',
   rubric:[
    'Melepas る pada bentuk pasif sebelum menambahkan ない / た / なかった / ませんでした.',
    'Membedakan dengan jelas makna pasif negatif (tidak di-…) dari aktif negatif (tidak me-…).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Aturan emas',value:'Semua verba pasif → **lepas る** seperti Gol. 2!'},
    {key:'Negatif',value:'〜れ==ない== / 〜れ==ません== (tidak di-…)',isJa:true},
    {key:'Lampau (+)',value:'〜れ==た== / 〜れ==ました== (telah di-…)',isJa:true},
    {key:'Lampau (−)',value:'〜れ==なかった== / 〜れ==ませんでした== (dulu tidak di-…)',isJa:true},
   ],
   exceptionTitle:'Jangan sisakan る & cek aktif vs pasif!',
   exceptionBody:'`選[えら]ばれるなかった` × → **選[えら]ばれなかった** ✓. Bedakan **選[えら]ばれませんでした** (tidak terpilih) vs **選[えら]びませんでした** (tidak memilih)!',
   reminder:{ja:'昨日[きのう]のイベントは雨[あめ]で==行[おこな]われませんでした==。',translation:'Acara kemarin tidak diselenggarakan karena hujan.'},
   relatedTitle:'Keluarga konjugasi pasif',
   related:[
    {ja:'受身形[うけみけい]',meaning:'membentuk dasar pasif (G113)'},
    {ja:'AはBにVられる',meaning:'pasif langsung (G114)'},
    {ja:'受身[うけみ] vs 〜てもらう',meaning:'pasif vs menerima bantuan (G119)'},
   ],
  },
  practiceLead:'Buang る dari bentuk pasif lalu tambahkan akhiran negatif atau lampau seperti verba Golongan 2, dan jaga perbedaan makna dari bentuk aktif.',
 },

 G119:{
  id:'G119',
  strandLabel:'Bentuk Verba & Diatesis · Pasif vs Menerima Bantuan (受身 vs てもらう)',
  meaning:{
   heading:'Membedakan laporan pasif objektif dari menerima bantuan dengan rasa syukur.',
   lead:'Keduanya sama-sama memakai pola **Aは Bに …**, tapi rasanya bisa bagai langit dan bumi! Kalau temanmu berbaik hati **memperbaiki sepedamu**, bilang `自転車[じてんしゃ]を直[なお]されました` justru terdengar dingin atau seperti mengeluh (“sepedaku malah diutak-atik”)—pakailah ==〜てもらいました== (`直[なお]してもらいました`) untuk memancarkan **rasa terima kasih atas kebaikan orang lain**!',
   beforeAfter:{
    beforeLabel:'Pasif (terdengar dingin / seperti terganggu saat dibantu!)',
    beforeText:'私[わたし]は兄[あに]にパソコンを直[なお]されました。',
    beforeIsJapanese:true,
    beforeSub:'Komputer saya diperbaiki kakak (terasa janggal/seperti tidak diminta).',
    afterLabel:'Menerima bantuan penuh syukur (〜てもらいました)',
    afterJa:'私[わたし]は兄[あに]にパソコンを==直[なお]してもらいました==。',
    afterSub:'Saya dibantu kakak memperbaiki komputer (terima kasih & terbantu!).',
   },
   breakdownTitle:'Bedah pilihan · Aは Bに + 受身 (objektif/terganggu) vs V-てもらう (terbantu)',
   tokens:[
    {ja:'私[わたし]は兄[あに]に',role:'Aは（penerima）+ Bに（pelaku）',literal:'saya … oleh kakak'},
    {ja:'パソコンを直[なお]し==て==',role:'Bentuk て (bukan kamus!)',literal:'memperbaiki komputer'},
    {ja:'==もらいました==',role:'Menerima kebaikan / bantuan',literal:'menerima bantuan',focus:true},
   ],
   contextSignals:['Bersyukur/dibantu → V-てもらう','Terganggu/dirugikan → 受身[うけみ]','Prosedur/benda mati → 受身[うけみ]','Bentuk て + もらう (bukan kamus!)'],
  },
  formation:{
   heading:'Gunakan bentuk pasif untuk laporan netral atau gangguan, dan V-てもらう untuk bantuan.',
   lead:'Secara tata bahasa, bedanya satu: **pasif** memakai **V受身形[うけみけい]** (`直[なお]された`), sedangkan **menerima bantuan** memakai **V-て / V-で + **==もらう== (`直[なお]してもらった`, `教[おし]えてもらった`—jangan tempelkan `もらう` langsung ke bentuk kamus `直[なお]すもらう` ×!). Gunakan peta keputusan 4 situasi di bawah ini supaya pilihanmu selalu tepat!',
   chainTitle:'Aは Bに … → Terbantu: V-てもらう · Objektif / Prosedur / Terganggu: V受身形',
   chainKind:'formula',
   steps:[
    {form:'B membantu A & A bersyukur',label:'Pakai ==V-てもらう== (`直[なお]してもらった`)'},
    {form:'B mengganggu / merugikan A',label:'Pakai ==受身[うけみ]== (`壊[こわ]された` · `踏[ふ]まれた`)'},
    {form:'Prosedur rutin / benda mati',label:'Pakai ==受身[うけみ]== (`写真[しゃしん]がチェックされた`)',focus:true},
   ],
   tables:[
    {
     heading:'Peta keputusan 4 situasi · 受身[うけみ] vs 〜てもらう',
     headers:['Situasi','Pilihan alami','Contoh kalimat'],
     rows:[
      {
       cells:['1. Bantuan yang disyukuri','==〜てもらう==','友達[ともだち]に引[ひ]っ越[こ]しを==手伝[てつだ]ってもらいました==。'],
       jaCols:[2],
       badge:{text:'Syukur!',tone:'mint'},
      },
      {
       cells:['2. Kejadian merugikan / sial','==受身[うけみ]==','電車[でんしゃ]で足[あし]を==踏[ふ]まれました==。'],
       jaCols:[2],
       badge:{text:'Dirugikan',tone:'sand'},
      },
      {
       cells:['3. Prosedur / pemeriksaan benda','==受身[うけみ]==','空港[くうこう]でパスポートを==確認[かくにん]されました==。'],
       jaCols:[2],
       badge:{text:'Objektif',tone:'sky'},
      },
      {
       cells:['4. Dipuji / diundang (keduanya bisa!)','Beda fokus!','先生[せんせい]に==ほめられた== (fakta) vs ==ほめてもらった== (terasa hangat/berterima kasih)'],
       jaCols:[2],
       badge:{text:'Beda rasa',tone:'mint'},
      },
     ],
    },
   ],
   constraintNote:'**Pengecualian untuk benda mati & prosedur formal:** Kamu tidak bisa memakai `〜てもらう` ketika subjeknya benda mati yang menjalani proses rutin (`書類[しょるい]が係員[かかりいん]に==確認[かくにん]された==` ✓, bukan `確認[かくにん]してもらった` untuk benda mati), atau saat petugas melakukan prosedur wajib yang tidak kamu minta secara pribadi!',
   qa:[
    {speaker:'A',ja:'日本語[にほんご]の作文[さくぶん]、とても自然[しぜん]ですね！',translation:'Karangan bahasa Jepangmu natural banget ya!'},
    {speaker:'B',ja:'ありがとうございます。提出[ていしゅつ]の前[まえ]に、先生[せんせい]に==チェックしてもらった==んです。',translation:'Terima kasih. Sebelum dikumpulkan, saya dibantu guru mengeceknya.'},
   ],
  },
  examples:{
   heading:'Kunci agar bahasa Jepangmu terdengar sopan, hangat, dan tidak secara tak sengaja menyinggung orang yang menolongmu!',
   lead:'Perhatikan: saat kamu sendiri meminta atau bersyukur atas bantuan orang yang lebih tinggi (guru/atasan), `〜てもらう` bisa dinaikkan ke bentuk rendah hati **〜ていただく** (`先生[せんせい]に直[なお]していただきました`)!',
   sentence:{
    label:'Kalimat · Menerima bantuan koreksi tulisan',
    ja:'レポートを出[だ]す前[まえ]に、先輩[せんぱい]に間違[まちが]いを==直[なお]してもらいました==。',
    translation:'Sebelum mengumpulkan laporan, saya dibantu senior memperbaiki kesalahannya.',
    note:'直[なお]す → 直[なお]して + もらいました memancarkan apresiasi atas bantuan senior.',
   },
   dialogue:{
    label:'Percakapan · Membandingkan dua peristiwa di satu hari yang sama',
    turns:[
     {speaker:'A',ja:'きのう旅行[りょこう]はどうだった？',translation:'Kemarin jalan-jalannya gimana?'},
     {speaker:'B',ja:'道[みち]に迷[まよ]ったけど、地元[じもと]の人[ひと]に駅[えき]まで==案内[あんない]してもらった==んだ。ただ、最後[さいご]に急[きゅう]に==雨[あめ]に降[ふ]られて==大変[たいへん]だったよ。',translation:'Sempat nyasar sih, tapi dibantu warga lokal diantar sampai stasiun. Cuma pas terakhir malah kehujanan mendadak, jadi repot deh.'},
    ],
    note:'案内[あんない]してもらった (bersyukur atas bantuan) bersebelahan langsung dengan 雨[あめ]に降[ふ]られて (terganggu hujan)!',
   },
   reading:{
    label:'Bacaan singkat · Beres-beres pindah apartemen',
    ja:'先週[せんしゅう]の日曜日[にちようび]に引[ひ]っ越[こ]しをしました。重[おも]い家具[かぐ]がたくさんあったので、大学[だいがく]の友達[ともだち]二人[ふたり]に==手伝[てつだ]ってもらいました==。途中[とちゅう]でエレベーターが点検[てんけん]で止[と]まってしまい、管理人[かんりにん]さんに階段[かいだん]を使[つか]うように==言[い]われました==が、みんなで力[ちから]を合[あ]わせて無事[ぶじ]に終[お]わらせました。',
    translation:'Hari Minggu lalu saya pindahan. Karena banyak perabot berat, saya dibantu dua teman kuliah. Di tengah jalan lift berhenti untuk pemeriksaan dan kami diberi tahu pengelola gedung untuk memakai tangga, tetapi berkat kerja sama semua orang pindahan berhasil selesai dengan lancar.',
    note:'手伝[てつだ]ってもらいました (terima bantuan) vs 言[い]われました (instruksi/situasi objektif yang dialami).',
   },
   comparison:{
    heading:'Perbandingan · V受身形[うけみけい] vs V-てもらう',
    columns:[
     {label:'V-てもらう (Bantuan)',tone:'mint'},
     {label:'V受身形[うけみけい] (Pasif)',tone:'sky'},
    ],
    rows:[
     {aspect:'Bentuk verba',cells:['**V-て / V-で + もらう**','**V受身形[うけみけい]** (`〜れる / 〜られる`)']},
     {aspect:'Nuansa hati A',cells:['**Bersyukur, terbantu, meminta bantuan**','**Netral/prosedur** atau **terganggu/dirugikan**']},
     {aspect:'Contoh',ja:true,cells:['友達[ともだち]に写真[しゃしん]を==撮[と]ってもらった==。','知[し]らない人[ひと]に写真[しゃしん]を==撮[と]られた==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Selalu ubah verba ke bentuk て/で sebelum もらう (jangan pakai bentuk kamus)!',
     wrong:'友達[ともだち]に自転車[じてんしゃ]を直[なお]すもらいました。',
     right:'友達[ともだち]に自転車[じてんしゃ]を==直[なお]してもらいました==。',
     reason:'Sebelum **もらう**, verba wajib berbentuk **て / で** (`直[なお]して`, `読[よ]んで`), bukan bentuk kamus!',
    },
    {
     kind:'boundary',
     badge:'Gunakan 〜てもらう (bukan pasif!) jika kamu bersyukur atas bantuan seseorang!',
     wrong:'親切[しんせつ]な人[ひと]に駅[えき]まで送[おく]られて、とても助[たす]かりました。',
     right:'親切[しんせつ]な人[ひと]に駅[えき]まで==送[おく]ってもらって==、とても助[たす]かりました。',
     reason:'Karena kamu merasa terbantu oleh kebaikan orang itu, **送[おく]ってもらって** jauh lebih hangat dan tepat dibanding pasif `送[おく]られて`!',
    },
   ],
  },
  writing:{
   heading:'Tulis 2 kalimat kontras: satu hal yang kamu syukuri dibantu seseorang (〜てもらいました), dan satu kejadian objektif/mengganggu (受身[うけみ])!',
   prompt:'Tulis 2 kalimat memakai Aは Bに V-てもらいました dan Aは Bに V受身形[うけみけい]ました.',
   starter:'（orang）に（bantuan V-て）==もらいました==。／（kejadian）に（V受身形[うけみけい]）==ました==。',
   aids:[
    {ja:'手伝[てつだ]ってもらいました',meaning:'dibantu mengerjakan'},
    {ja:'教[おし]えてもらいました',meaning:'diajari / diberi tahu'},
    {ja:'直[なお]してもらいました',meaning:'diperbaiki (bersyukur)'},
    {ja:'確認[かくにん]されました',meaning:'diperiksa (prosedur)'},
    {ja:'踏[ふ]まれました',meaning:'terinjak (terganggu)'},
   ],
   placeholder:'Tulis kontras 〜てもらう dan 受身[うけみ] di sini…',
   rubric:[
    'Memakai V-て + もらう untuk bantuan yang disyukuri dan V受身形[うけみけい] untuk prosedur objektif atau gangguan.',
    'Mengubah verba dengan tepat ke bentuk て sebelum もらう.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Dibantu / Syukur',value:'Aは Bに ==V-てもらう== (`直[なお]してもらった`)',isJa:true},
    {key:'Terganggu / Sial',value:'Aは Bに ==V受身形[うけみけい]== (`壊[こわ]された`)',isJa:true},
    {key:'Prosedur / Benda',value:'Nは ==V受身形[うけみけい]== (`確認[かくにん]された`)',isJa:true},
    {key:'Sopan ke atasan',value:'V-てもらう → ==V-ていただく==',isJa:true},
   ],
   exceptionTitle:'Cek nuansa foto: 撮られた vs 撮ってもらった!',
   exceptionBody:'`写真[しゃしん]を撮[と]られた` = difoto tanpa izin/kaget. `写真[しゃしん]を撮[と]ってもらった` = minta tolong difotokan (terima kasih)!',
   reminder:{ja:'親切[しんせつ]な友達[ともだち]に日本語[にほんご]を==教[おし]えてもらいました==。',translation:'Saya diajari bahasa Jepang oleh teman yang baik hati.'},
   relatedTitle:'Keluarga diatesis & sudut pandang',
   related:[
    {ja:'AはBに物[もの]をVられる',meaning:'pasif terdampak (G115)'},
    {ja:'〜させてもらう',meaning:'mendapat izin melakukan (G124)'},
    {ja:'〜ていただけませんか',meaning:'meminta bantuan sopan (G139)'},
   ],
  },
  practiceLead:'Pilih 〜てもらう (dengan bentuk て!) saat menonjolkan bantuan atau rasa syukur, dan pilih 受身[うけみ] untuk laporan objektif, prosedur, atau dampak yang mengganggu.',
 },
};
