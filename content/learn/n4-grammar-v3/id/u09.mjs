export default {
 G056:{
  id:'G056',
  strandLabel:'Waktu, Aspek & Perubahan · Sepanjang Rentang (間)',
  meaning:{
   heading:'Menyatakan kegiatan atau keadaan berlangsung terus sepanjang periode acuan.',
   lead:'Bayangkan kamu menjaga meja resepsionis sejak pameran dibuka sampai tutup tanpa henti! Untuk menunjukkan bahwa **klausa 2 terus berlangsung sepanjang seluruh rentang klausa 1**, pakailah ==〜間[あいだ]== (tanpa に)! Partikel penegas seperti **ずっと** (“terus-menerus”) sangat sering muncul bersamanya.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Rentang waktu acuan',
    leftJa:'展示会[てんじかい]の',
    leftSub:'Periode pameran berlangsung',
    bridgeJa:'==間[あいだ]==',
    bridgeLabel:'“sepanjang”',
    rightLabel:'Klausa 2 · Berlangsung terus sampai selesai',
    rightJa:'ずっと受付[うけつけ]にいました。',
    rightSub:'Saya terus berada di meja resepsionis.',
   },
   breakdownTitle:'Bedah peran kalimat · periode acuan + 間 (tanpa に) + aksi berkelanjutan',
   tokens:[
    {ja:'会場[かいじょう]が開[あ]いている',role:'Periode acuan (V-ている)',literal:'selama aula buka'},
    {ja:'==間[あいだ]==、',role:'Sepanjang rentang penuh',literal:'selama penuh',focus:true},
    {ja:'ずっと受付[うけつけ]にいました',role:'Keadaan berkelanjutan',literal:'terus berada di resepsionis'},
   ],
   contextSignals:['V-ている間[あいだ]','Nの間[あいだ] (selama N)','ずっと〜ている / いた','休[やす]みの間[あいだ]'],
  },
  formation:{
   heading:'Sambungkan 間[あいだ] ke bentuk ている, kata sifat, atau nomina ditambah の.',
   lead:'Perhatikan bentuk depannya: **verba aksi pakai **==V-ている== (`開[あ]いている間[あいだ]`, `寝[ね]ている間[あいだ]`), verba keadaan langsung **bentuk kamus** (`いる間[あいだ]`), kata sifat い langsung (`寒[さむ]い間[あいだ]`), kata sifat な + **な** (`暇[ひま]な間[あいだ]`), dan nomina wajib ==の== (`夏休[なつやす]みの間[あいだ]`).',
   chainTitle:'(V-ている / いる / Nの) + 間 + Aksi terus berlangsung',
   chainKind:'formula',
   steps:[
    {form:'V-ている / V-ない / いる',label:'開[あ]いている · 留守[るす]にしている'},
    {form:'Nomina + ==の==',label:'展示会[てんじかい]の · 休[やす]みの'},
    {form:'==＋ 間[あいだ]==（は）',label:'Sepanjang seluruh rentang',focus:true},
   ],
   tables:[
    {
     heading:'Sambungan 〜間[あいだ] & cirinya',
     headers:['Unsur depan','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['V-ている + ==間[あいだ]==','赤[あか]ちゃんが==寝[ね]ている間[あいだ]==、ずっと本[ほん]を読[よ]んでいました。','Sepanjang bayi tidur, saya terus membaca buku.'],
       jaCols:[1],
       badge:{text:'Berlangsung terus',tone:'mint'},
      },
      {
       cells:['Verba keadaan + ==間[あいだ]==','日本[にほん]に==いる間[あいだ]==、毎日[まいにち]日記[にっき]を書[か]いていました。','Selama berada di Jepang, saya menulis jurnal setiap hari.'],
       jaCols:[1],
      },
      {
       cells:['Nomina + ==の間[あいだ]==','==展示会[てんじかい]の間[あいだ]==、ずっと受付[うけつけ]にいました。','Sepanjang pameran, saya terus berjaga di resepsionis.'],
       jaCols:[1],
       badge:{text:'Wajib の!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan emas 間[あいだ] vs 間[あいだ]に:** **〜間[あいだ]** (tanpa に) = klausa belakang berlangsung **sepanjang seluruh rentang** (selaras dengan `ずっと`, `〜ている`). Jika kejadiannya hanya **satu momen singkat di tengah rentang**, wajib tambah **に** menjadi **〜間[あいだ]に** (G057)!',
   qa:[
    {speaker:'A',ja:'夏休[なつやす]みはどのように過[す]ごしましたか。',translation:'Bagaimana kamu menghabiskan liburan musim panas?'},
    {speaker:'B',ja:'==休[やす]みの間[あいだ]==、ずっと実家[じっか]でゆっくり休[やす]んでいました。',translation:'Sepanjang liburan, saya terus beristirahat santai di rumah orang tua.'},
   ],
  },
  examples:{
   heading:'Kunci membedakan aktivitas penuh sepanjang periode vs kejadian singkat di tengahnya.',
   lead:'Cermati kata kerja di klausa 2 pada semua contoh berikut: semuanya berupa **keadaan atau aktivitas berdurasi** (`いました`, `待[ま]っていました`, `練習[れんしゅう]していました`).',
   sentence:{
    label:'Kalimat · Tugas jaga pameran',
    ja:'会場[かいじょう]が開[あ]いている==間[あいだ]==、ずっと受付[うけつけ]にいました。',
    translation:'Sepanjang gedung acara dibuka, saya terus berada di meja resepsionis.',
    note:'開[あ]いている (keadaan buka) + 間[あいだ] + ずっと〜いました (berlangsung penuh).',
   },
   dialogue:{
    label:'Percakapan · Saling berbagi tugas di rumah',
    turns:[
     {speaker:'A',ja:'お母[かあ]さんが買[か]い物[もの]に行[い]っている==間[あいだ]==、何[なに]をしてたの？',translation:'Selama Ibu pergi belanja tadi, kamu ngapain saja?'},
     {speaker:'B',ja:'妹[いもうと]とリビングでずっと宿題[しゅくだい]をしていたよ。',translation:'Terus ngerjain PR bareng adik di ruang keluarga kok.'},
    ],
    note:'行[い]っている間[あいだ] = sepanjang durasi Ibu sedang di luar belanja.',
   },
   reading:{
    label:'Bacaan singkat · Rutinitas selama minggu ujian',
    ja:'先週[せんしゅう]は期末試験[きまつしけん]がありました。==試験[しけん]の間[あいだ]==、私[わたし]は毎日[まいにち]図書館[としょかん]に通[かよ]っていました。図書館[としょかん]が開[あ]いている==間[あいだ]==はずっと勉強[べんきょう]して、帰[かえ]ってすぐ寝[ね]る生活[せいかつ]でした。',
    translation:'Minggu lalu ada ujian akhir. Sepanjang masa ujian, saya pergi ke perpustakaan setiap hari. Selama perpustakaan buka saya terus belajar, lalu pulang dan langsung tidur.',
    note:'試験[しけん]の間[あいだ] (N＋の) dan 開[あ]いている間[あいだ] (V-ている) sama-sama menyoroti rentang penuh.',
   },
   comparison:{
    heading:'Perbandingan · 〜間[あいだ] (sepanjang penuh) vs 〜間[あいだ]に (satu titik di tengah)',
    columns:[
     {label:'〜間[あいだ] (tanpa に)',tone:'mint'},
     {label:'〜間[あいだ]に (dengan に)',tone:'sky'},
    ],
    rows:[
     {aspect:'Durasi klausa 2',cells:['**Sepanjang rentang** (A ═════ / B ═════)','**Selesai / terjadi di satu titik** di dalam rentang A']},
     {aspect:'Kata kerja belakang',cells:['Keadaan / aktivitas terus-menerus (`ずっと〜ている`)','Kejadian singkat / selesai (`電話[でんわ]が来[き]た`, `買[か]った`)']},
     {aspect:'Contoh',ja:true,cells:['母[はは]が寝[ね]ている==間[あいだ]==、テレビを見[み]ていた。','母[はは]が寝[ね]ている==間[あいだ]に==、手紙[てがみ]を書[か]いた。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Nomina wajib memakai の sebelum 間',
     wrong:'夏休[なつやす]み間[あいだ]、ずっとアルバイトをしていました。',
     right:'==夏休[なつやす]みの間[あいだ]==、ずっとアルバイトをしていました。',
     reason:'間[あいだ] adalah nomina, jadi nomina sebelumnya wajib disambung dengan **の** (`夏休[なつやす]みの間[あいだ]`).',
    },
    {
     kind:'boundary',
     badge:'Kejadian seketika wajib memakai 間に, bukan 間',
     wrong:'私[わたし]がシャワーを浴[あ]びている間[あいだ]、宅配便[たくはいびん]が来[き]ました。',
     right:'私[わたし]がシャワーを浴[あ]びている==間[あいだ]に==、宅配便[たくはいびん]が来[き]ました。',
     reason:'Kurir datang adalah kejadian sesaat di tengah waktu mandi—pakailah **間[あいだ]に**.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu hal yang terus kamu lakukan sepanjang liburan, kelas, atau perjalanan!',
   prompt:'Tulis 1–2 kalimat memakai V-ている間[あいだ] atau Nの間[あいだ] + kegiatan yang terus berlangsung.',
   starter:'（V-ている / Nの）==間[あいだ]==、ずっと（kegiatan berkelanjutan）。',
   aids:[
    {ja:'休[やす]みの間[あいだ]',meaning:'selama liburan'},
    {ja:'日本[にほん]にいる間[あいだ]',meaning:'selama berada di Jepang'},
    {ja:'雨[あめ]が降[ふ]っている間[あいだ]',meaning:'selama hujan turun'},
    {ja:'ずっと',meaning:'terus-menerus'},
    {ja:'待[ま]っていました',meaning:'sedang menunggu'},
   ],
   placeholder:'Tulis kegiatan sepanjang rentang waktu di sini…',
   rubric:[
    'Menambahkan の setelah nomina dan memakai V-ている / verba keadaan untuk verba.',
    'Klausa belakang berupa aktivitas atau keadaan yang berlangsung sepanjang rentang penuh.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba',value:'V-ている / いる + ==間[あいだ]==',isJa:true},
    {key:'Nomina',value:'N + ==の間[あいだ]==',isJa:true},
    {key:'Sifat',value:'い + 間[あいだ] · な + ==な間[あいだ]==',isJa:true},
    {key:'Klausa 2',value:'Keadaan / aksi terus (cocok dengan ずっと)'},
   ],
   exceptionTitle:'Cek durasi klausa belakang!',
   exceptionBody:'Berlangsung **penuh sepanjang rentang** → **間[あいだ]**. Terjadi/selesai **di satu titik di tengah** → **間[あいだ]に**.',
   reminder:{ja:'電車[でんしゃ]に乗[の]っている==間[あいだ]==、ずっと音楽[おんがく]を聞[き]いています。',translation:'Sepanjang naik kereta, saya terus mendengarkan musik.'},
   relatedTitle:'Keluarga rentang waktu',
   related:[
    {ja:'〜間[あいだ]に',meaning:'selagi (kejadian di tengah)'},
    {ja:'〜とき',meaning:'ketika / saat'},
    {ja:'〜うちに',meaning:'mumpung / sebelum berubah (N3)'},
   ],
  },
  practiceLead:'Gunakan の setelah nomina dan V-ている/いる untuk verba, lalu pastikan klausa utama berlangsung sepanjang rentang waktu acuan.',
 },

 G057:{
  id:'G057',
  strandLabel:'Waktu, Aspek & Perubahan · Di Dalam Rentang (間に)',
  meaning:{
   heading:'Menempatkan satu kejadian singkat di tengah suatu rentang waktu.',
   lead:'Pasangan wajib dari 〜間[あいだ]! Begitu kamu menambahkan partikel titik waktu ==に== menjadi ==〜間[あいだ]に==, maknanya langsung mengerucut: **di dalam rentang waktu A yang sedang berjalan, kejadian B terjadi atau beres sebelum rentang A berakhir**.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Rentang waktu yang sedang berjalan',
    leftJa:'待[ま]っている',
    leftSub:'Selagi sedang menunggu',
    bridgeJa:'==間[あいだ]に==',
    bridgeLabel:'“selagi / di tengah”',
    rightLabel:'Klausa 2 · Kejadian / tugas selesai di dalamnya',
    rightJa:'電池[でんち]を交換[こうかん]しました。',
    rightSub:'Saya mengganti baterainya.',
   },
   breakdownTitle:'Bedah peran kalimat · periode berjalan + 間に + kejadian / penyelesaian',
   tokens:[
    {ja:'待[ま]っている',role:'Rentang acuan (V-ている)',literal:'sedang menunggu'},
    {ja:'==間[あいだ]に==、',role:'Di dalam rentang itu',literal:'selagi itu',focus:true},
    {ja:'電池[でんち]を交換[こうかん]しました',role:'Kejadian selesai di tengahnya',literal:'mengganti baterai'},
   ],
   contextSignals:['V-ている間[あいだ]に','Nの間[あいだ]に','留守[るす]の間[あいだ]に (saat tak di rumah)','忘[わす]れない間[あいだ]に'],
  },
  formation:{
   heading:'Gunakan sambungan ～間[あいだ], lalu tambahkan に di belakangnya.',
   lead:'Ambil pola **V-ている / いる / Nの** lalu tutup dengan ==間[あいだ]に==! Ingat: verba di depan **間[あいだ]に** tetap memakai **bentuk biasa** (`待[ま]っている間[あいだ]に`), sedangkan kesopanan (`交換[こうかん]しました`) cukup ditaruh di akhir kalimat utama.',
   chainTitle:'(V-ている / いる / Nの) + 間に + Kejadian selesai',
   chainKind:'formula',
   steps:[
    {form:'V-ている / いる',label:'待[ま]っている · 家[いえ]にいる'},
    {form:'Nomina + ==の==',label:'展示会[てんじかい]の · 昼休[ひるやす]みの'},
    {form:'==＋ 間[あいだ]に==',label:'Terjadi / beres di dalam rentang',focus:true},
   ],
   tables:[
    {
     heading:'Contoh pemakaian 〜間[あいだ]に di kehidupan sehari-hari',
     headers:['Unsur depan','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['V-ている + ==間[あいだ]に==','お湯[ゆ]をわかしている==間[あいだ]に==、カップを用意[ようい]しました。','Selagi merebus air, saya menyiapkan cangkir.'],
       jaCols:[1],
       badge:{text:'Sambil memanfaatkan waktu',tone:'mint'},
      },
      {
       cells:['Verba keadaan + ==間[あいだ]に==','日本[にほん]に==いる間[あいだ]に==、富士山[ふじさん]に登[のぼ]りたいです。','Selagi berada di Jepang, saya ingin mendaki Gunung Fuji.'],
       jaCols:[1],
      },
      {
       cells:['Nomina + ==の間[あいだ]に==','==留守[るす]の間[あいだ]に==、友達[ともだち]が荷物[にもつ]を届[とど]けてくれました。','Saat saya tidak di rumah, teman mengantarkan paket.'],
       jaCols:[1],
       badge:{text:'N + の間に',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** **〜間[あいだ]に** juga sangat sering dipakai untuk **memanfaatkan kesempatan sebelum habis** (`日本[にほん]にいる間[あいだ]に一度[いちど]京都[きょうと]へ行[い]きたい` = “Selagi masih di Jepang, sekali saja mau ke Kyoto”). Di sini klausa 2 bukan aktivitas nonstop, melainkan target yang ingin diselesaikan di dalam rentang itu.',
   qa:[
    {speaker:'A',ja:'あれ、いつの間[ま]に部屋[へや]を片付[かたづ]けたんですか。',translation:'Lho, sejak kapan kamu membereskan kamar?'},
    {speaker:'B',ja:'あなたがシャワーを==浴[あ]びている間[あいだ]に==片付[かたづ]けておきましたよ。',translation:'Selagi kamu mandi tadi, sudah kubereskan kok.'},
   ],
  },
  examples:{
   heading:'Sangat praktis untuk multitasking harian, kejadian tak terduga saat sibuk, dan target selama periode tertentu.',
   lead:'Lihat perbedaannya dengan G056: di sini semua predikat belakang (`交換[こうかん]しました`, `降[ふ]り出[だ]しました`, `買[か]いました`) terjadi atau selesai **sebelum rentangnya habis**.',
   sentence:{
    label:'Kalimat · Memanfaatkan waktu tunggu',
    ja:'待[ま]っている==間[あいだ]に==、マイクの電池[でんち]を交換[こうかん]しました。',
    translation:'Selagi menunggu, saya mengganti baterai mikrofon.',
    note:'待[ま]っている (rentang tunggu) + 間[あいだ]に + 交換[こうかん]しました (aksi yang selesai di dalamnya).',
   },
   dialogue:{
    label:'Percakapan · Kejadian saat jam istirahat kantor',
    turns:[
     {speaker:'A',ja:'さっき電話[でんわ]をしましたが、席[せき]にいませんでしたね。',translation:'Tadi saya menelepon, tapi Anda tidak di meja ya.'},
     {speaker:'B',ja:'すみません、==昼休[ひるやす]みの間[あいだ]に==銀行[ぎんこう]へ行[い]って来[き]ました。',translation:'Maaf, selagi istirahat siang tadi saya sempat pergi ke bank.'},
    ],
    note:'昼休[ひるやす]みの間[あいだ]に menempatkan urusan bank selesai di dalam jam istirahat siang.',
   },
   reading:{
    label:'Bacaan singkat · Hujan mendadak saat di kafe',
    ja:'今日[きょう]の午後[ごご]、友達[ともだち]とカフェで話[はな]していました。私[わたし]たちがコーヒーを==飲[の]んでいる間[あいだ]に==、外[そと]は急[きゅう]に暗[くら]くなって雨[あめ]が降[ふ]り出[だ]しました。少[すこ]し==休[やす]んでいる間[あいだ]に==雨[あめ]がやんだので、濡[ぬ]れずに帰[かえ]れました。',
    translation:'Siang tadi saya mengobrol dengan teman di kafe. Selagi kami minum kopi, di luar mendadak gelap dan mulai turun hujan. Selagi kami beristirahat sebentar lagi, hujannya reda, jadi kami bisa pulang tanpa kehujanan.',
    note:'飲[の]んでいる間[あいだ]に (hujan mulai turun) dan 休[やす]んでいる間[あいだ]に (hujan berhenti) keduanya adalah kejadian titik di tengah rentang.',
   },
   comparison:{
    heading:'Perbandingan · 〜間[あいだ]に vs 〜間[あいだ] vs 〜とき',
    columns:[
     {label:'〜間[あいだ]に',tone:'mint'},
     {label:'〜間[あいだ]',tone:'sky'},
     {label:'〜とき',tone:'sand'},
    ],
    rows:[
     {aspect:'Gambaran waktu',cells:['**Satu kejadian / tugas selesai** di dalam rentang','**Berlangsung penuh** sepanjang rentang','**Momen umum** (sebelum / saat / sesudah)']},
     {aspect:'Contoh',ja:true,cells:['休[やす]みの==間[あいだ]に==本[ほん]を一冊[いっさつ]読[よ]んだ。','休[やす]みの==間[あいだ]==ずっと本[ほん]を読[よ]んでいた。','暇[ひま]な==とき==、本[ほん]を読[よ]む。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan lupa の sesudah nomina!',
     wrong:'旅行[りょこう]間[あいだ]に、たくさん写真[しゃしん]を撮[と]りました。',
     right:'==旅行[りょこう]の間[あいだ]に==、たくさん写真[しゃしん]を撮[と]りました。',
     reason:'Nomina sebelum 間[あいだ]に wajib memakai **の** (`旅行[りょこう]の間[あいだ]に`).',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai 間に jika klausa 2 berlangsung nonstop dengan ずっと',
     wrong:'電車[でんしゃ]に乗[の]っている間[あいだ]に、ずっと寝[ね]ていました。',
     right:'電車[でんしゃ]に乗[の]っている==間[あいだ]==、ずっと寝[ね]ていました。',
     reason:'Karena tidur berlangsung **terus sepanjang perjalanan** (`ずっと`), hilangkan に dan pakai **間[あいだ]**.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu hal yang sempat kamu selesaikan atau terjadi selagi melakukan hal lain memakai 〜間[あいだ]に.',
   prompt:'Tulis 1–2 kalimat memakai V-ている間[あいだ]に atau Nの間[あいだ]に.',
   starter:'（V-ている / Nの）==間[あいだ]に==、（kejadian singkat / target yang selesai）。',
   aids:[
    {ja:'待[ま]っている間[あいだ]に',meaning:'selagi menunggu'},
    {ja:'昼休[ひるやす]みの間[あいだ]に',meaning:'selama istirahat siang'},
    {ja:'日本[にほん]にいる間[あいだ]に',meaning:'selagi berada di Jepang'},
    {ja:'留守[るす]の間[あいだ]に',meaning:'saat tidak di rumah'},
    {ja:'〜してしまいました',meaning:'telah selesai / terlanjur…'},
   ],
   placeholder:'Tulis kejadian di dalam rentang waktu di sini…',
   rubric:[
    'Menggunakan の setelah nomina dan bentuk biasa (V-ている / いる) sebelum 間[あいだ]に.',
    'Klausa utama menyatakan kejadian singkat atau penyelesaian tugas di dalam periode tersebut.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba',value:'V-ている / いる + ==間[あいだ]に==',isJa:true},
    {key:'Nomina',value:'N + ==の間[あいだ]に==',isJa:true},
    {key:'Klausa 2',value:'Kejadian sesaat / target selesai'},
    {key:'Beda 間',value:'間[あいだ] = nonstop · ==間[あいだ]に== = di tengah rentang'},
   ],
   exceptionTitle:'Selalu bentuk biasa sebelum 間に!',
   exceptionBody:'Jangan tulis `待[ま]っています間[あいだ]に`—tetap **bentuk biasa** (`待[ま]っている間[あいだ]に`), dan taruh bentuk sopan di akhir kalimat utama.',
   reminder:{ja:'子[こ]どもが==寝[ね]ている間[あいだ]に==、夕飯[ゆうはん]を作[つく]りました。',translation:'Selagi anak tidur, saya memasak makan malam.'},
   relatedTitle:'Keluarga rentang waktu',
   related:[
    {ja:'〜間[あいだ]',meaning:'sepanjang penuh'},
    {ja:'〜後[あと]で',meaning:'setelah selesai'},
    {ja:'〜前[まえ]に',meaning:'sebelum'},
   ],
  },
  practiceLead:'Sambungkan 間[あいだ]に ke bentuk biasa V-ている/いる atau Nの, dan pastikan kejadian di klausa utama terjadi atau selesai di dalam rentang tersebut.',
 },

 G058:{
  id:'G058',
  strandLabel:'Waktu, Aspek & Perubahan · Setelah Selesai (後で)',
  meaning:{
   heading:'Menyatakan tindakan berikutnya dilakukan setelah kegiatan pertama selesai.',
   lead:'Mau menyusun jadwal rapi seperti **“Setelah pameran selesai, kita beres-beres lalu makan malam”**? Pakailah ==〜後[あと]で==! Aturan emas yang tidak pernah berubah: sebelum ==後[あと]で==, verba **SELALU berbentuk lampau V-た** (`終[お]わった後[あと]で`)—bahkan ketika kamu sedang membicarakan **rencana masa depan**!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Selesai dulu (WAJIB V-た / Nの)',
    leftJa:'会議[かいぎ]が終[お]わっ==た==',
    leftSub:'Rapat selesai lebih dulu',
    bridgeJa:'==後[あと]で==',
    bridgeLabel:'“setelah”',
    rightLabel:'Klausa 2 · Tindakan menyusul',
    rightJa:'みんなで片付[かたづ]けます。',
    rightSub:'Kami beres-beres bersama.',
   },
   breakdownTitle:'Bedah peran kalimat · (V-た / Nの) + 後で + tindakan menyusul',
   tokens:[
    {ja:'会議[かいぎ]が終[お]わった',role:'Acuan selesai dulu (V-た)',literal:'rapat sudah selesai'},
    {ja:'==後[あと]で==、',role:'Penanda urutan “sesudah”',literal:'setelah itu',focus:true},
    {ja:'みんなで片付[かたづ]けます',role:'Aksi berikutnya (rencana)',literal:'beres-beres bersama'},
   ],
   contextSignals:['V-た後[あと]で (wajib V-た!)','Nの後[あと]で (wajib の!)','仕事[しごと]の後[あと]で','ご飯[はん]を食[た]べた後[あと]で'],
  },
  formation:{
   heading:'Tempelkan 後[あと]で di belakang kata kerja bentuk た atau nomina ditambah の.',
   lead:'Jangan pernah terkecoh oleh masa depan! Meski acaranya baru besok, verba sebelum ==後[あと]で== tetap **V-た** (`明日[あした]、仕事[しごと]が==終[お]わった後[あと]で==映画[えいが]を見[み]ます`). Kenapa? Karena saat nonton film dimulai, pekerjaan sudah **selesai**!',
   chainTitle:'V-た / Nomina + の → + 後で',
   chainKind:'transform',
   steps:[
    {form:'V kamus / Nomina',label:'終[お]わる · 確認[かくにん]する · 展示会[てんじかい]'},
    {form:'Ubah ke V-た / Nの',label:'終[お]わった · 確認[かくにん]した · 展示会[てんじかい]の'},
    {form:'==＋ 後[あと]で==',label:'終[お]わった後[あと]で · 展示会[てんじかい]の後[あと]で',focus:true},
   ],
   tables:[
    {
     heading:'Bentuk sambungan 〜後[あと]で (rencana maupun lampau)',
     headers:['Jenis','Contoh kalimat','Waktu kejadian'],
     rows:[
      {
       cells:['Verba (rencana masa depan)','仕事[しごと]が==終[お]わった後[あと]で==、買[か]い物[もの]に行[い]きます。','**Rencana** (cek akhir: 行[い]きます)'],
       jaCols:[1],
       badge:{text:'Tetap V-た!',tone:'mint'},
      },
      {
       cells:['Verba (laporan lampau)','メールを==確認[かくにん]した後[あと]で==、返事[へんじ]を書[か]きました。','**Sudah terjadi** (cek akhir: 書[か]きました)'],
       jaCols:[1],
      },
      {
       cells:['Nomina (N＋の後[あと]で)','==展示会[てんじかい]の後[あと]で==、打[う]ち上[あ]げをしましょう。','**Ajakan** (wajib の setelah nomina)'],
       jaCols:[1],
       badge:{text:'N + の後で',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Bandingkan dengan pasangannya **〜前[まえ]に** (G059)! **V-た＋後[あと]で** (selalu **V-た**) vs **V辞書形[じしょけい]＋前[まえ]に** (selalu **V kamus**). Cek kata kerja di **ujung kalimat utama** untuk tahu apakah kalimatnya rencana atau kisah lampau.',
   qa:[
    {speaker:'A',ja:'この資料[しりょう]、いつ印刷[いんさつ]しましょうか。',translation:'Dokumen ini kapan kita cetak?'},
    {speaker:'B',ja:'部長[ぶちょう]に==確認[かくにん]してもらった後[あと]で==印刷[いんさつ]してください。',translation:'Tolong cetak setelah dicek oleh manajer ya.'},
   ],
  },
  examples:{
   heading:'Wajib dikuasai untuk menjelaskan prosedur kerja, rutinitas harian, dan rencana kegiatan beruntun.',
   lead:'Perhatikan: tidak peduli kalimat utamanya ajakan (`しましょう`), perintah (`してください`), atau lampau (`しました`), bagian sebelum **後[あと]で** selalu **V-た** atau **Nの**.',
   sentence:{
    label:'Kalimat · Prosedur setelah acara berakhir',
    ja:'展示会[てんじかい]が==終[お]わった後[あと]で==、会場[かいじょう]を片付[かたづ]けます。',
    translation:'Setelah pameran selesai, kami akan membereskan aula.',
    note:'終[お]わる → 終[お]わった + 後[あと]で (meski 終[お]わった berbentuk た, ini adalah rencana!).',
   },
   dialogue:{
    label:'Percakapan · Mengajak makan setelah kelas',
    turns:[
     {speaker:'A',ja:'今日[きょう]、==授業[じゅぎょう]の後[あと]で==時間[じかん]ありますか。',translation:'Hari ini setelah kelas kamu ada waktu nggak?'},
     {speaker:'B',ja:'はい、図書館[としょかん]に本[ほん]を==返[かえ]した後[あと]で==なら大丈夫[だいじょうぶ]ですよ。',translation:'Iya, kalau setelah mengembalikan buku ke perpustakaan, saya bisa kok.'},
    ],
    note:'授業[じゅぎょう]の後[あと]で (N＋の) dan 返[かえ]した後[あと]で (V-た).',
   },
   reading:{
    label:'Bacaan singkat · Rutinitas sehat sepulang kantor',
    ja:'私[わたし]は毎日[まいにち]==仕事[しごと]の後[あと]で==三十分[さんじゅっぷん]ジョギングをしています。家[いえ]に==帰[かえ]った後[あと]で==シャワーを浴[あ]びて、それから晩[ばん]ごはんを作[つく]ります。しっかり==運動[うんどう]した後[あと]で==食[た]べるごはんは、とてもおいしいです。',
    translation:'Setiap hari sepulang kerja saya joging tiga puluh menit. Setelah pulang ke rumah saya mandi, lalu memasak makan malam. Makanan yang disantap setelah berolahraga dengan baik terasa sangat lezat.',
    note:'Memakai Nの後[あと]で (仕事[しごと]の後[あと]で) dan V-た後[あと]で (帰[かえ]った後[あと]で / 運動[うんどう]した後[あと]で).',
   },
   comparison:{
    heading:'Perbandingan · V-た後[あと]で vs V-てから',
    columns:[
     {label:'V-た後[あと]で',tone:'mint'},
     {label:'V-てから',tone:'sky'},
    ],
    rows:[
     {aspect:'Bentuk depan',cells:['**V-た** atau **Nomina + の**','Hanya **V-て** (tidak bisa langsung nomina)']},
     {aspect:'Nuansa urutan',cells:['**Netral** menyebut urutan waktu (boleh ada jeda)','**Prasyarat ketat** (“harus A dulu, baru bisa B”)']},
     {aspect:'Contoh',ja:true,cells:['映画[えいが]を==見[み]た後[あと]で==食事[しょくじ]した。','手[て]を==洗[あら]ってから==食[た]べてください。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Selalu V-た sebelum 後で, jangan V kamus!',
     wrong:'ごはんを食[た]べる後[あと]で、薬[くすり]を飲[の]みます。',
     right:'ごはんを==食[た]べた後[あと]で==、薬[くすり]を飲[の]みます。',
     reason:'Verba sebelum 後[あと]で wajib berbentuk **V-た** (`食[た]べた後[あと]で`), tidak pernah bentuk kamus `食[た]べる後[あと]で`.',
    },
    {
     kind:'boundary',
     badge:'Jangan lupa の setelah nomina',
     wrong:'テスト後[あと]で、みんなでカラオケに行[い]きましょう。',
     right:'==テストの後[あと]で==、みんなでカラオケに行[い]きましょう。',
     reason:'Dalam bentuk tertulis dan sopan, sisipkan **の** antara nomina dan 後[あと]で (`テストの後[あと]で`).',
    },
   ],
  },
  writing:{
   heading:'Ceritakan urutan dua kegiatanmu hari ini atau akhir pekan ini memakai 〜後[あと]で!',
   prompt:'Tulis 1–2 kalimat memakai V-た後[あと]で atau Nの後[あと]で.',
   starter:'（V-た / Nの）==後[あと]で==、（kegiatan berikutnya）。',
   aids:[
    {ja:'終[お]わった後[あと]で',meaning:'setelah selesai'},
    {ja:'食[た]べた後[あと]で',meaning:'setelah makan'},
    {ja:'仕事[しごと]の後[あと]で',meaning:'sepulang kerja'},
    {ja:'授業[じゅぎょう]の後[あと]で',meaning:'setelah kelas'},
    {ja:'片付[かたづ]けます',meaning:'membereskan'},
   ],
   placeholder:'Tulis urutan kegiatan dengan 〜後[あと]で di sini…',
   rubric:[
    'Menggunakan bentuk V-た (bukan V kamus) atau N＋の sebelum 後[あと]で.',
    'Menempatkan aksi yang selesai lebih dulu sebelum 後[あと]で dan aksi penyusul di klausa utama.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba',value:'==V-た== + ==後[あと]で== (selalu た!)',isJa:true},
    {key:'Nomina',value:'N + ==の後[あと]で==',isJa:true},
    {key:'Waktu kalimat',value:'Ditentukan predikat AKHIR (rencana / lampau)'},
    {key:'Lawan',value:'V辞書形[じしょけい] + ==前[まえ]に== (sebelum)',isJa:true},
   ],
   exceptionTitle:'V-た bukan berarti sudah lewat!',
   exceptionBody:'Meski memakai **V-た** (`食[た]べた後[あと]で`), kalimatnya tetap bisa berarti rencana masa depan—selalu cek kata kerja paling akhir!',
   reminder:{ja:'手[て]を==洗[あら]った後[あと]で==、ごはんを食[た]べます。',translation:'Setelah mencuci tangan, saya makan.'},
   relatedTitle:'Keluarga urutan waktu',
   related:[
    {ja:'〜前[まえ]に',meaning:'sebelum (selalu V kamus!)'},
    {ja:'〜てから',meaning:'sesudah (prasyarat)'},
    {ja:'〜たら',meaning:'begitu selesai…'},
   ],
  },
  practiceLead:'Selalu gunakan V-た atau N＋の sebelum 後[あと]で (termasuk untuk rencana!), lalu cek predikat utama untuk mengetahui waktunya.',
 },

 G059:{
  id:'G059',
  strandLabel:'Waktu, Aspek & Perubahan · Sebelum Kegiatan (前に)',
  meaning:{
   heading:'Menyatakan suatu tindakan dilakukan lebih dulu sebelum peristiwa acuan.',
   lead:'Kebalikan cermin dari 〜後[あと]で! Jika 〜後[あと]で selalu memakai V-た, maka ==〜前[まえ]に== **SELALU memakai bentuk kamus (`V辞書形[じしょけい]`)**—bahkan ketika kamu menceritakan kisah masa lalu! Kenapa? Karena saat tindakan di klausa utama dilakukan, peristiwa acuan di depan 前[まえ]に **belum terjadi**.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Peristiwa acuan (WAJIB V kamus / Nの)',
    leftJa:'会議[かいぎ]が始[はじ]ま==る==',
    leftSub:'Sebelum rapat dimulai',
    bridgeJa:'==前[まえ]に==',
    bridgeLabel:'“sebelum”',
    rightLabel:'Klausa 2 · Tindakan dilakukan LEBIH DULU',
    rightJa:'資料[しりょう]を配[くば]りました。',
    rightSub:'Saya membagikan dokumen lebih dulu.',
   },
   breakdownTitle:'Bedah peran kalimat · (V kamus / Nの / Durasi) + 前に + aksi lebih dulu',
   tokens:[
    {ja:'会議[かいぎ]が始[はじ]まる',role:'Peristiwa acuan (V kamus)',literal:'rapat mulai'},
    {ja:'==前[まえ]に==、',role:'Penanda urutan “sebelum”',literal:'sebelum itu',focus:true},
    {ja:'資料[しりょう]を配[くば]りました',role:'Aksi yang dilakukan LEBIH DULU',literal:'membagikan dokumen'},
   ],
   contextSignals:['V辞書形[じしょけい]＋前[まえ]に (wajib kamus!)','N＋の前[まえ]に (wajib の!)','三十分[さんじゅっぷん]前[まえ]に (durasi tanpa の)','寝[ね]る前[まえ]に / 出[で]かける前[まえ]に'],
  },
  formation:{
   heading:'Tempelkan 前[まえ]に di belakang kata kerja kamus, nomina ditambah の, atau durasi.',
   lead:'Hafalkan tiga sambungannya yang super jernih: **verba → **==V辞書形[じしょけい]＋前[まえ]に== (`寝[ね]る前[まえ]に`, tidak pernah `寝[ね]た前[まえ]に`!), **nomina → **==N＋の前[まえ]に== (`食事[しょくじ]の前[まえ]に`), dan **durasi waktu → langsung tanpa の** (`三日[みっか]==前[まえ]に==`, `十分[じゅっぷん]==前[まえ]に==`).',
   chainTitle:'V kamus / Nの / Durasi → + 前に',
   chainKind:'formula',
   steps:[
    {form:'V辞書形[じしょけい] (bukan V-た!)',label:'出[で]かける · 寝[ね]る · 始[はじ]まる'},
    {form:'Nomina + ==の== / Durasi (tanpa の)',label:'食事[しょくじ]の · 五分[ごふん]'},
    {form:'==＋ 前[まえ]に==',label:'出[で]かける前[まえ]に · 五分[ごふん]前[まえ]に',focus:true},
   ],
   tables:[
    {
     heading:'Tiga bentuk sambungan 〜前[まえ]に',
     headers:['Unsur depan','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Verba (rencana & lampau)','V辞書形[じしょけい] + ==前[まえ]に==','家[いえ]を==出[で]る前[まえ]に==、窓[まど]を閉[し]めました。','Sebelum keluar rumah, saya menutup jendela.'],
       jaCols:[1,2],
       badge:{text:'Tetap V kamus!',tone:'mint'},
      },
      {
       cells:['Nomina kegiatan','N + ==の前[まえ]に==','==試験[しけん]の前[まえ]に==、もう一度[いちど]単語[たんご]を確認[かくにん]します。','Sebelum ujian, saya cek kosakata sekali lagi.'],
       jaCols:[1,2],
      },
      {
       cells:['Durasi waktu','Durasi + ==前[まえ]に==','出発[しゅっぱつ]の==三十分[さんじゅっぷん]前[まえ]に==集合[しゅうごう]しました。','Kami berkumpul 30 menit sebelum keberangkatan.'],
       jaCols:[1,2],
       badge:{text:'Durasi tanpa の!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Awas urutan membaca soal JLPT!** Dalam `出発[しゅっぱつ]する前[まえ]にチケットを買[か]いました`, kata `出発[しゅっぱつ]する` memang muncul duluan di kalimat, tetapi **aksi yang terjadi lebih dulu** adalah **チケットを買[か]いました** (beli tiket dulu → baru berangkat)!',
   qa:[
    {speaker:'A',ja:'薬[くすり]はいつ飲[の]みますか。',translation:'Obatnya diminum kapan?'},
    {speaker:'B',ja:'ごはんを==食[た]べる前[まえ]に==飲[の]んでください。',translation:'Tolong diminum sebelum makan ya.'},
   ],
  },
  examples:{
   heading:'Sangat penting untuk persiapan kerja, aturan medis, rutinitas malam, dan melacak urutan bacaan.',
   lead:'Ingat selalu pasangan cermin ini: **V-た＋後[あと]で** vs **V辞書形[じしょけい]＋前[まえ]に**.',
   sentence:{
    label:'Kalimat · Persiapan sebelum rapat dimulai',
    ja:'会議[かいぎ]が==始[はじ]まる前[まえ]に==、資料[しりょう]を全員[ぜんいん]に配[くば]りました。',
    translation:'Sebelum rapat dimulai, saya membagikan dokumen kepada semua orang.',
    note:'始[はじ]まる tetap bentuk kamus meskipun 配[くば]りました berbentuk lampau!',
   },
   dialogue:{
    label:'Percakapan · Mengingatkan jadwal sebelum bepergian',
    turns:[
     {speaker:'A',ja:'来週[らいしゅう]の出張[しゅっちょう]、準備[じゅんび]はもう進[すす]んでいますか。',translation:'Perjalanan dinas minggu depan, persiapannya sudah jalan?'},
     {speaker:'B',ja:'はい、==出発[しゅっぱつ]の前[まえ]に==ホテルと切符[きっぷ]の予約[よやく]を済[す]ませておきます。',translation:'Iya, sebelum keberangkatan saya akan bereskan reservasi hotel dan tiket.'},
    ],
    note:'出発[しゅっぱつ]の前[まえ]に memakai nomina + の.',
   },
   reading:{
    label:'Bacaan singkat · Kebiasaan sebelum tidur',
    ja:'私[わたし]は毎晩[まいばん]==寝[ね]る前[まえ]に==、三十分[さんじゅっぷん]くらい本[ほん]を読[よ]むことにしています。以前[いぜん]は寝[ね]る==直前[ちょくぜん]まで==スマートフォンを見[み]ていましたが、一時間[いちじかん]==前[まえ]に==画面[がめん]を閉[と]じるようにしたら、よく眠[ねむ]れるようになりました。',
    translation:'Setiap malam sebelum tidur, saya membiasakan diri membaca buku sekitar tiga puluh menit. Dulu saya melihat ponsel sampai tepat sebelum tidur, tetapi sejak berusaha menutup layar satu jam sebelumnya, saya jadi bisa tidur nyenyak.',
    note:'寝[ね]る前[まえ]に (V kamus + 前[まえ]に) dan 一時間[いちじかん]前[まえ]に (durasi tanpa の + 前[まえ]に).',
   },
   comparison:{
    heading:'Perbandingan · V辞書形[じしょけい]＋前[まえ]に vs V-た＋後[あと]で',
    columns:[
     {label:'〜前[まえ]に (Sebelum)',tone:'mint'},
     {label:'〜後[あと]で (Sesudah)',tone:'sky'},
    ],
    rows:[
     {aspect:'Bentuk verba',cells:['**SELALU V kamus** (`食[た]べる前[まえ]に`)','**SELALU V-た** (`食[た]べた後[あと]で`)']},
     {aspect:'Urutan kejadian',cells:['Klausa 2 dulu → baru Klausa 1','Klausa 1 dulu → baru Klausa 2']},
     {aspect:'Contoh',ja:true,cells:['日本[にほん]へ==来[く]る前[まえ]に==日本語[にほんご]を勉強[べんきょう]した。','日本[にほん]へ==来[き]た後[あと]で==友達[ともだち]ができた。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan ubah ke V-た sebelum 前に!',
     wrong:'日本[にほん]へ来[き]た前[まえ]に、ひらがなを覚[おぼ]えました。',
     right:'日本[にほん]へ==来[く]る前[まえ]に==、ひらがなを覚[おぼ]えました。',
     reason:'Meskipun kalimat utamanya lampau (`覚[おぼ]えました`), verba sebelum 前[まえ]に **wajib bentuk kamus** (`来[く]る前[まえ]に`).',
    },
    {
     kind:'boundary',
     badge:'Durasi waktu tidak memakai の sebelum 前に',
     wrong:'バスは十分[じゅっぷん]の前[まえ]に出[で]ました。',
     right:'バスは==十分[じゅっぷん]前[まえ]に==出[で]ました。',
     reason:'Durasi seperti `十分[じゅっぷん]`, `三日[みっか]`, `二年[にねん]` langsung disambung ke **前[まえ]に** tanpa の.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu kebiasaan atau persiapan yang selalu kamu lakukan sebelum kegiatan penting memakai 〜前[まえ]に.',
   prompt:'Tulis 1–2 kalimat memakai V kamus + 前[まえ]に atau Nの前[まえ]に (boleh juga laporan masa lalu!).',
   starter:'（V kamus / Nの）==前[まえ]に==、（tindakan yang dilakukan lebih dulu）。',
   aids:[
    {ja:'寝[ね]る前[まえ]に',meaning:'sebelum tidur'},
    {ja:'家[いえ]を出[で]る前[まえ]に',meaning:'sebelum keluar rumah'},
    {ja:'食事[しょくじ]の前[まえ]に',meaning:'sebelum makan'},
    {ja:'テストの前[まえ]に',meaning:'sebelum ujian'},
    {ja:'十分[じゅっぷん]前[まえ]に',meaning:'sepuluh menit sebelumnya'},
   ],
   placeholder:'Tulis kalimat 〜前[まえ]に milikmu di sini…',
   rubric:[
    'Menggunakan bentuk kamus V (bukan V-た), N＋の, atau durasi langsung sebelum 前[まえ]に.',
    'Urutan kronologi klausa 2 terjadi lebih dulu daripada acuan sebelum 前[まえ]に.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba',value:'==V辞書形[じしょけい]== + ==前[まえ]に== (selalu kamus!)',isJa:true},
    {key:'Nomina',value:'N + ==の前[まえ]に== (食事[しょくじ]の前[まえ]に)',isJa:true},
    {key:'Durasi',value:'Durasi + ==前[まえ]に== (tanpa の! 五分[ごふん]前[まえ]に)',isJa:true},
    {key:'Urutan',value:'Klausa 2 terjadi LEBIH DULU dari Klausa 1'},
   ],
   exceptionTitle:'Lampau pun tetap V kamus!',
   exceptionBody:'Selalu tulis **日本[にほん]へ行[い]く前[まえ]に買[か]いました** (bukan `行[い]った前[まえ]に`).',
   reminder:{ja:'出[で]かける==前[まえ]に==、電気[でんき]を消[け]しました。',translation:'Sebelum keluar rumah, saya mematikan lampu.'},
   relatedTitle:'Keluarga urutan waktu',
   related:[
    {ja:'〜後[あと]で',meaning:'sesudah (selalu V-た!)'},
    {ja:'〜とき',meaning:'ketika / saat'},
    {ja:'〜までに',meaning:'paling lambat'},
   ],
  },
  practiceLead:'Pertahankan V bentuk kamus sebelum 前[まえ]に (termasuk dalam kalimat lampau), bedakan N＋の dari durasi tanpa の, dan lacak urutan kejadiannya.',
 },

 G060:{
  id:'G060',
  strandLabel:'Waktu, Aspek & Perubahan · Tenggat Waktu (までに)',
  meaning:{
   heading:'Menyebut batas waktu paling akhir bagi suatu tindakan yang harus tuntas.',
   lead:'Salah satu pasangan paling sering menjebak pelajar bahasa Jepang adalah **まで** vs ==までに==! Kuncinya satu gambar di kepala: **まで** = berlangsung **terus sampai** titik akhir (`五時[ごじ]まで働[はたら]く`); ==までに== = **tenggat / deadline**—aksi harus selesai **sebelum atau tepat saat batas tercapai** (`五時[ごじ]までに提出[ていしゅつ]する`), dan selesai lebih awal pun sah!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Batas waktu / tenggat akhir',
    leftJa:'金曜日[きんようび]の五時[ごじ]',
    leftSub:'Jumat pukul lima sore',
    bridgeJa:'==までに==',
    bridgeLabel:'“paling lambat”',
    rightLabel:'Klausa 2 · Aksi yang harus tuntas',
    rightJa:'レポートを提出[ていしゅつ]してください。',
    rightSub:'Tolong serahkan laporannya.',
   },
   breakdownTitle:'Bedah peran kalimat · batas waktu / V kamus + までに + aksi tuntas',
   tokens:[
    {ja:'金曜日[きんようび]の五時[ごじ]',role:'Tenggat akhir',literal:'Jumat jam 5'},
    {ja:'==までに==',role:'Batas paling lambat',literal:'paling lambat saat itu',focus:true},
    {ja:'レポートを提出[ていしゅつ]してください',role:'Aksi selesai 1 kali',literal:'tolong serahkan laporan'},
   ],
   contextSignals:['五時[ごじ]までに (paling lambat jam 5)','明日[あした]までに (paling lambat besok)','V辞書形[じしょけい]＋までに (sebelum V terjadi)','提出[ていしゅつ]する / 返[かえ]す / 着[つ]く'],
  },
  formation:{
   heading:'Tempelkan までに di belakang waktu, nomina peristiwa, atau kata kerja kamus.',
   lead:'Bukan hanya jam atau hari (`五時[ごじ]までに`, `来週[らいしゅう]までに`)—kamu juga bisa menempelkan ==までに== langsung pada **verba bentuk kamus** (`会議[かいぎ]が始[はじ]まる==までに==` = “paling lambat sebelum rapat dimulai”)!',
   chainTitle:'(Waktu / Peristiwa / V kamus) + までに + Aksi selesai',
   chainKind:'formula',
   steps:[
    {form:'Waktu / Hari',label:'五時[ごじ] · 明日[あした] · 今月末[こんげつまつ]'},
    {form:'V辞書形[じしょけい] (peristiwa batas)',label:'始[はじ]まる · 帰[かえ]る · 卒業[そつぎょう]する'},
    {form:'==＋ までに==',label:'Paling lambat saat batas itu',focus:true},
   ],
   tables:[
    {
     heading:'Contoh tenggat 〜までに untuk waktu & verba',
     headers:['Jenis batas','Contoh kalimat','Makna tenggat'],
     rows:[
      {
       cells:['Jam / Tanggal','レポートは==金曜日[きんようび]までに==出[だ]してください。','Kamis atau Jumat pagi sudah sah (paling lambat Jumat).'],
       jaCols:[1],
       badge:{text:'Deadline',tone:'mint'},
      },
      {
       cells:['V辞書形[じしょけい] + までに','お客[きゃく]さんが==来[く]るまでに==、部屋[へや]を片付[かたづ]けます。','Membereskan kamar tuntas sebelum tamu tiba.'],
       jaCols:[1],
       badge:{text:'V kamus + までに',tone:'sky'},
      },
      {
       cells:['Bandingkan: まで (tanpa に!)','今日[きょう]は==五時[ごじ]まで==事務所[じむしょ]にいます。','Terus berada di kantor sampai jam lima (bukan tenggat!).'],
       jaCols:[1],
       badge:{text:'Beda まで!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan emas まで vs までに:** Cek sifat kata kerjanya! Jika kata kerjanya **berdurasi terus** (`いる`, `待[ま]つ`, `働[はたら]く`, `勉強[べんきょう]する`), pakai **まで**. Jika kata kerjanya **selesai satu kali sebelum tenggat** (`出[だ]す`, `返[かえ]す`, `着[つ]く`, `終[お]わる`, `連絡[れんらく]する`), pakai **までに**!',
   qa:[
    {speaker:'A',ja:'この本[ほん]はいつ==までに==返[かえ]せばいいですか。',translation:'Buku ini harus dikembalikan paling lambat kapan?'},
    {speaker:'B',ja:'来週[らいしゅう]の水曜日[すいようび]==までに==返[かえ]してください。早[はや]くても大丈夫[だいじょうぶ]ですよ。',translation:'Tolong kembalikan paling lambat Rabu minggu depan. Lebih awal juga tidak apa-apa kok.'},
   ],
  },
  examples:{
   heading:'Super krusial di kantor, kampus, peminjaman barang, dan jadwal harian di Jepang.',
   lead:'Ingat: pada `五時[ごじ]までに提出[ていしゅつ]する`, menyerahkan pukul 4:30 juga tepat waktu karena までに menandai **batas paling akhir**, bukan waktu tepat pukul 5:00.',
   sentence:{
    label:'Kalimat · Tenggat penyerahan laporan',
    ja:'申込書[もうしこみしょ]は金曜日[きんようび]の五時[ごじ]==までに==提出[ていしゅつ]してください。',
    translation:'Tolong serahkan formulir pendaftaran paling lambat hari Jumat pukul lima.',
    note:'提出[ていしゅつ]する (menyerahkan = aksi tuntas 1 kali) wajib memakai までに.',
   },
   dialogue:{
    label:'Percakapan · Mengatur janji pulang ke rumah',
    turns:[
     {speaker:'A',ja:'今日[きょう]の夜[よる]、何時[なんじ]==までに==帰[かえ]って来[こ]られますか。',translation:'Malam ini paling lambat jam berapa kamu bisa pulang?'},
     {speaker:'B',ja:'七時[しちじ]==までに==は帰[かえ]れると思[おも]います。遅[おく]れるときは連絡[れんらく]しますね。',translation:'Sepertinya paling lambat jam tujuh sudah bisa pulang. Kalau telat saya kabari ya.'},
    ],
    note:'までに＋は menegaskan batas maksimal yang diupayakan.',
   },
   reading:{
    label:'Bacaan singkat · Jadwal kerja sukarelawan pameran',
    ja:'明日[あした]の展示会[てんじかい]は朝[あさ]十時[じゅうじ]に始[はじ]まります。スタッフは九時[くじ]==までに==会場[かいじょう]に集[あつ]まってください。準備[じゅんび]は九時[くじ]半[はん]==までに==終[お]わらせる予定[よてい]です。なお、受付[うけつけ]は夕方[ゆうがた]五時[ごじ]まで開[あ]いています。',
    translation:'Pameran besok dimulai pukul sepuluh pagi. Staf dimohon berkumpul di aula paling lambat pukul sembilan. Persiapan direncanakan tuntas paling lambat setengah sepuluh. Sebagai catatan, meja resepsionis terus buka sampai pukul lima sore.',
    note:'Lihat kontras jernih dalam satu paragraf: 集[あつ]まる・終[お]わらせる memakai **までに** (tenggat), sedangkan 開[あ]いています memakai **まで** (terus buka).',
   },
   comparison:{
    heading:'Perbandingan · 〜までに (tenggat) vs 〜まで (terus sampai)',
    columns:[
     {label:'〜までに (Paling lambat)',tone:'mint'},
     {label:'〜まで (Terus sampai)',tone:'sky'},
    ],
    rows:[
     {aspect:'Gambaran',cells:['Selesai **1 kali** sebelum batas berakhir','Berlangsung **terus-menerus** hingga titik akhir']},
     {aspect:'Verba khas',cells:['`出[だ]す`, `返[かえ]す`, `着[つ]く`, `終[お]わる`, `買[か]う`','`いる`, `働[はたら]く`, `待[ま]つ`, `開[あ]いている`']},
     {aspect:'Contoh',ja:true,cells:['五時[ごじ]==までに==帰[かえ]ります。','五時[ごじ]==まで==待[ま]っています。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Aksi selesai 1 kali pakai までに, bukan まで!',
     wrong:'明日[あした]までこの本[ほん]を返[かえ]さなければなりません。',
     right:'明日[あした]==までに==この本[ほん]を返[かえ]さなければなりません。',
     reason:'Mengembalikan buku (`返[かえ]す`) selesai satu kali sebelum tenggat—wajib pakai **までに** (bukan まで yang artinya mengembalikan terus-menerus sampai besok!).',
    },
    {
     kind:'boundary',
     badge:'Keadaan terus berlangsung pakai まで, bukan までに',
     wrong:'夕方[ゆうがた]の五時[ごじ]までにずっと事務所[じむしょ]にいます。',
     right:'夕方[ゆうがた]の五時[ごじ]==まで==ずっと事務所[じむしょ]にいます。',
     reason:'Berada terus di kantor (`ずっといます`) adalah durasi penuh—hilangkan に dan gunakan **まで**.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu tenggat tugas atau target yang harus beres minggu ini memakai 〜までに.',
   prompt:'Tulis 1–2 kalimat memakai Waktu/V kamus + までに + kata kerja penyelesaian.',
   starter:'（waktu / V kamus）==までに==、（aksi yang harus diselesaikan）。',
   aids:[
    {ja:'明日[あした]までに',meaning:'paling lambat besok'},
    {ja:'来週[らいしゅう]までに',meaning:'paling lambat minggu depan'},
    {ja:'始[はじ]まるまでに',meaning:'sebelum dimulai'},
    {ja:'提出[ていしゅつ]します',meaning:'menyerahkan'},
    {ja:'終[お]わらせます',meaning:'menyelesaikan'},
   ],
   placeholder:'Tulis tenggat waktumu dengan 〜までに di sini…',
   rubric:[
    'Menggunakan waktu, tanggal, atau V bentuk kamus sebelum までに.',
    'Memakai kata kerja tuntas/selesai (bukan keadaan terus-menerus yang seharusnya memakai まで).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Waktu',value:'五時[ごじ] / 明日[あした] + ==までに==',isJa:true},
    {key:'Verba',value:'V辞書形[じしょけい] + ==までに==',isJa:true},
    {key:'Verba cocok',value:'出[だ]す · 返[かえ]す · 着[つ]く · 終[お]わる',isJa:true},
    {key:'Beda まで',value:'まで = terus sampai · ==までに== = tenggat'},
   ],
   exceptionTitle:'Cek sifat kata kerjanya!',
   exceptionBody:'Beres sekali sebelum tenggat → **までに**. Terus berlangsung tanpa putus → **まで** (`五時[ごじ]まで待[ま]つ`).',
   reminder:{ja:'この書類[しょるい]は三時[さんじ]==までに==出[だ]してください。',translation:'Tolong serahkan dokumen ini paling lambat pukul tiga.'},
   relatedTitle:'Keluarga batas waktu',
   related:[
    {ja:'〜まで',meaning:'sampai (terus berlangsung)'},
    {ja:'〜前[まえ]に',meaning:'sebelum'},
    {ja:'〜間[あいだ]に',meaning:'selagi / di tengah rentang'},
   ],
  },
  practiceLead:'Bedakan tegas tenggat penyelesaian (までに) dari durasi berkelanjutan (まで), dan gunakan bentuk kamus bila batas waktunya berupa verba.',
 },

 G061:{
  id:'G061',
  strandLabel:'Waktu, Aspek & Perubahan · Tepat Akan Mulai (ところだ)',
  meaning:{
   heading:'Menyatakan suatu tindakan tepat akan segera dimulai pada detik ini.',
   lead:'Bayangkan tanganmu sudah di gagang pintu atau file sudah terbuka siap cetak, lalu telepon berbunyi! Untuk bilang **“Pas banget, saya baru saja mau berangkat / baru saja mau mencetak!”**, pakailah ==V辞書形[じしょけい]＋ところだ== (**ところです**)! Saat kalimat ini diucapkan, aksinya **belum dimulai**, tetapi tinggal selangkah lagi.',
   beforeAfter:{
    beforeLabel:'Rencana umum (bisa nanti / besok)',
    beforeText:'これから家[いえ]を出[で]ます。',
    beforeIsJapanese:true,
    beforeSub:'Sebentar lagi saya akan keluar rumah (umum).',
    afterLabel:'Tepat di ambang memulai detik ini (V kamus + ところです)',
    afterJa:'ちょうど今[いま]、家[いえ]を==出[で]るところです==。',
    afterSub:'Pas sekarang ini saya tepat akan melangkah keluar rumah.',
   },
   breakdownTitle:'Bedah peran kalimat · V bentuk kamus + ところです',
   tokens:[
    {ja:'ちょうど今[いま]、',role:'Sinyal momen tepat',literal:'pas sekarang ini'},
    {ja:'家[いえ]を出[で]る',role:'Bentuk kamus (belum mulai)',literal:'keluar rumah'},
    {ja:'==ところです==',role:'Titik tepat menjelang aksi',literal:'tepat di ambang mau…',focus:true},
   ],
   contextSignals:['ちょうど今[いま]〜ところです','これから〜ところです','V辞書形[じしょけい]＋ところです','V-ている / V-た＋ところです'],
  },
  formation:{
   heading:'Tempelkan ところだ langsung di belakang kata kerja bentuk kamus.',
   lead:'Pola **ところ** adalah “kamera foto waktu” yang punya **3 tahap jernih**: ==V辞書形[じしょけい]＋ところだ== = **tepat mau mulai** (sebelum aksi); **V-ている＋ところだ** = **sedang di tengah-tengah** (G062); **V-た＋ところだ** = **baru saja selesai**. Selalu pakai bentuk biasa sebelum ところ dan taruh **です** di paling belakang!',
   chainTitle:'3 Tahap Kamera Waktu ところだ',
   chainKind:'transform',
   steps:[
    {form:'==V辞書形[じしょけい]＋ところだ==',label:'Tepat mau mulai (belum!)',focus:true},
    {form:'V-ている＋ところだ',label:'Sedang berlangsung sekarang'},
    {form:'V-た＋ところだ',label:'Baru saja selesai'},
   ],
   tables:[
    {
     heading:'Tiga tahap 〜ところだ dengan kata kerja yang sama (食[た]べる)',
     headers:['Tahap','Bentuk','Contoh kalimat','Status aksi'],
     rows:[
      {
       cells:['Tepat mau mulai','==V辞書形[じしょけい]＋ところです==','これから昼[ひる]ごはんを==食[た]べるところです==。','**Belum** mulai makan (baru mau pegang sumpit)'],
       jaCols:[1,2],
       badge:{text:'Fokus G061',tone:'mint'},
      },
      {
       cells:['Sedang berlangsung','V-ている＋ところです','今[いま]、昼[ひる]ごはんを==食[た]べているところです==。','**Sedang** mengunyah di tengah makan'],
       jaCols:[1,2],
       badge:{text:'Fokus G062',tone:'sky'},
      },
      {
       cells:['Baru saja selesai','V-た＋ところです','ちょうど昼[ひる]ごはんを==食[た]べたところです==。','**Baru saja** selesai makan'],
       jaCols:[1,2],
       badge:{text:'Selesai',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Periksa petunjuk situasinya dengan teliti! Walaupun persiapan sudah beres (misalnya file sudah dibuka atau sepatu sudah dipakai), selama tindakan utamanya **belum benar-benar dimulai**, bentuk yang tepat tetap **V辞書形[じしょけい]＋ところです**.',
   qa:[
    {speaker:'A',ja:'もしもし、田中[たなか]さん？もう家[いえ]を出[で]ましたか。',translation:'Halo, Tanaka-san? Sudah berangkat dari rumah?'},
    {speaker:'B',ja:'すみません、ちょうど今[いま]==出[で]るところです==。あと十五分[じゅうごふん]で着[つ]きます。',translation:'Maaf, saya pas baru mau keluar pintu sekarang. 15 menit lagi sampai.'},
   ],
  },
  examples:{
   heading:'Sangat hidup saat menjawab telepon, melapor progres kerja, atau menjelaskan timing tepat di menit itu.',
   lead:'Kata keterangan **これから** (“mulai sekarang”) dan **ちょうど今[いま]** (“pas sekarang ini”) adalah sahabat sejati **V辞書形[じしょけい]＋ところです**.',
   sentence:{
    label:'Kalimat · Tepat akan memulai pencetakan',
    ja:'ファイルを開[ひら]いて、これから資料[しりょう]を==印刷[いんさつ]するところです==。',
    translation:'Saya sudah membuka filenya dan tepat akan mencetak dokumen sekarang.',
    note:'Persiapan selesai, tapi tombol cetak belum ditekan → 印刷[いんさつ]するところです.',
   },
   dialogue:{
    label:'Percakapan · Rekan kerja menanyakan jadwal rapat',
    turns:[
     {speaker:'A',ja:'会議[かいぎ]、もう始[はじ]まりましたか。',translation:'Rapatnya sudah dimulai?'},
     {speaker:'B',ja:'いいえ、ちょうど今[いま]から==始[はじ]まるところです==。すぐ会議室[かいぎしつ]へどうぞ！',translation:'Belum, tepat detik ini mau dimulai. Silakan langsung ke ruang rapat!'},
    ],
    note:'始[はじ]まるところです menunjukkan rapat belum dimulai, tinggal hitungan detik.',
   },
   reading:{
    label:'Bacaan singkat · Timing pas sebelum presentasi',
    ja:'発表[はっぴょう]の五分前[ごふんまえ]に、友達[ともだち]から応援[おうえん]のメッセージが届[とど]きました。ちょうどパソコンをつないで、これから発表[はっぴょう]を==始[はじ]めるところでした==。メッセージを読[よ]んで緊張[きんちょう]がほぐれ、落[お]ち着[つ]いて話[はな]すことができました。',
    translation:'Lima menit sebelum presentasi, pesan semangat masuk dari teman. Pas saat itu saya baru menghubungkan laptop dan tepat akan memulai presentasi. Setelah membaca pesannya, rasa gugup saya mereda dan bisa berbicara dengan tenang.',
    note:'始[はじ]めるところでした memakai でした di akhir untuk menceritakan momen “tepat akan mulai” di masa lalu.',
   },
   comparison:{
    heading:'Perbandingan · V辞書形[じしょけい]＋ところだ vs V-ている＋ところだ vs V-た＋ところだ',
    columns:[
     {label:'V辞書形[じしょけい]＋ところだ',tone:'mint'},
     {label:'V-ている＋ところだ',tone:'sky'},
     {label:'V-た＋ところだ',tone:'sand'},
    ],
    rows:[
     {aspect:'Status aksi',cells:['**Belum mulai** (tepat di ambang)','**Sedang berjalan** di tengah-tengah','**Baru saja selesai** barusan']},
     {aspect:'Kata penanda',cells:['`これから` · `ちょうど今[いま]`','`今[いま]` · `ちょうど`','`たった今[いま]` · `さっき`']},
     {aspect:'Contoh',ja:true,cells:['==出[で]かけるところ==です。','==調[しら]べているところ==です。','==着[つ]いたところ==です。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Gunakan bentuk kamus sebelum ところ, bukan ます!',
     wrong:'これからメールを送[おく]りますところです。',
     right:'これからメールを==送[おく]るところです==。',
     reason:'Sebelum ところ wajib memakai **bentuk biasa** (`送[おく]る`), lalu letakkan kesopanan `です` di akhir.',
    },
    {
     kind:'boundary',
     badge:'Bukan untuk rencana jauh (besok / minggu depan)',
     wrong:'来年[らいねん]、日本[にほん]へ行[い]くところです。',
     right:'来年[らいねん]、日本[にほん]へ==行[い]く予定[よてい]です==。',
     reason:'**V辞書形[じしょけい]＋ところだ** khusus untuk aksi yang **tinggal selangkah lagi / detik ini**. Rencana jauh memakai `予定[よてい]です` atau `つもりです`.',
    },
   ],
  },
  writing:{
   heading:'Bayangkan temanmu menelepon tepat saat kamu mau memulai sesuatu—balas dengan V辞書形[じしょけい]＋ところです!',
   prompt:'Tulis 1–2 kalimat memakai これから / ちょうど今[いま] + V kamus + ところです.',
   starter:'ちょうど今[いま]、（V辞書形[じしょけい]）==ところです==。',
   aids:[
    {ja:'これから',meaning:'mulai sekarang'},
    {ja:'ちょうど今[いま]',meaning:'pas sekarang ini'},
    {ja:'出[で]るところです',meaning:'baru mau keluar'},
    {ja:'始[はじ]めるところです',meaning:'tepat mau memulai'},
    {ja:'食[た]べるところです',meaning:'baru mau makan'},
   ],
   placeholder:'Tulis momen tepat akan memulai di sini…',
   rubric:[
    'Menggunakan bentuk kamus V (bukan ます) sebelum ところです.',
    'Menyatakan tindakan yang tepat akan dimulai saat itu juga, bukan rencana jauh.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Tepat mau mulai',value:'==V辞書形[じしょけい]== + ==ところです==',isJa:true},
    {key:'Lampau momen',value:'V辞書形[じしょけい] + ==ところでした==',isJa:true},
    {key:'Kata penanda',value:'これから · ちょうど今[いま]',isJa:true},
    {key:'Status aksi',value:'BELUM dimulai (tinggal selangkah lagi)'},
   ],
   exceptionTitle:'Hanya untuk detik ini, bukan besok!',
   exceptionBody:'Selalu pakai **V kamus** sebelum ところ, dan khusus untuk aksi yang **segera dimulai sekarang juga** (bukan rencana minggu depan).',
   reminder:{ja:'これから晩[ばん]ごはんを==作[つく]るところです==。',translation:'Sekarang ini saya baru saja mau memasak makan malam.'},
   relatedTitle:'Keluarga kamera waktu ところ',
   related:[
    {ja:'〜ているところだ',meaning:'sedang di tengah-tengah'},
    {ja:'〜たところだ',meaning:'baru saja selesai'},
    {ja:'〜ばかりだ',meaning:'baru saja (perasaan)'},
   ],
  },
  practiceLead:'Gunakan V bentuk kamus sebelum ところです (taruh です di akhir), dan pastikan tindakan utamanya belum dimulai namun tepat akan segera dimulai.',
 },

 G062:{
  id:'G062',
  strandLabel:'Waktu, Aspek & Perubahan · Sedang Berlangsung (ているところだ)',
  meaning:{
   heading:'Menekankan suatu kegiatan sedang berlangsung tepat pada momen dibicarakan.',
   lead:'Atasan bertanya apakah data sudah selesai dicek, dan kamu memang sedang menatap layarnya di detik itu juga! Jawab dengan ==V-ているところだ== (**ているところです**)! Dibanding 〜ています biasa, tambahan ==ところ== seperti mengarahkan lampu sorot ke **momen tengah-tengah prosesnya sekarang juga**.',
   beforeAfter:{
    beforeLabel:'Keterangan umum (bisa kebiasaan / tren)',
    beforeText:'今[いま]、この資料[しりょう]を調[しら]べています。',
    beforeIsJapanese:true,
    beforeSub:'Saya sedang memeriksa dokumen ini.',
    afterLabel:'Menyorot tepat di tengah proses detik ini (ているところです)',
    afterJa:'ちょうど今[いま]、この資料[しりょう]を==調[しら]べているところです==。',
    afterSub:'Pas saat ini saya tepat sedang di tengah-tengah memeriksa dokumen ini.',
   },
   breakdownTitle:'Bedah peran kalimat · V-ている (bentuk biasa) + ところです',
   tokens:[
    {ja:'ちょうど今[いま]、',role:'Sorotan momen saat ini',literal:'pas sekarang ini'},
    {ja:'この資料[しりょう]を調[しら]べている',role:'Proses sedang jalan (biasa)',literal:'sedang memeriksa dokumen'},
    {ja:'==ところです==',role:'Momen tepat di tengahnya',literal:'tepat sedang dalam proses',focus:true},
   ],
   contextSignals:['今[いま]〜ているところです','ちょうど〜ているところです','〜ているところへ (saat sedang…, tiba-tiba)','〜ているところを (tertangkap sedang…)'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk ている biasa, lalu tambahkan ところだ.',
   lead:'Perhatikan bentuk **いる** di depan ところ: wajib **bentuk biasa **==ている==, jangan pernah `ていますところ` (`確認[かくにん]していますところです` × → **確認[かくにん]しているところです** ✓)! Untuk laporan momen di masa lalu (“tadi tepat sedang…”), ubah akhiran menjadi ==ところでした==.',
   chainTitle:'V-て → V-ている (biasa) → + ところです',
   chainKind:'transform',
   steps:[
    {form:'印刷[いんさつ]する / 調[しら]べる',label:'Bentuk kamus'},
    {form:'印刷[いんさつ]している / 調[しら]べている',label:'Bentuk biasa ている'},
    {form:'==印刷[いんさつ]しているところです==',label:'Sedang di tengah mencetak',focus:true},
   ],
   tables:[
    {
     heading:'Pemakaian 〜ているところだ untuk sekarang & momen lampau',
     headers:['Waktu','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Momen sekarang','今[いま]、報告書[ほうこくしょ]を==書[か]いているところです==。','Sekarang saya tepat sedang menulis laporannya.'],
       jaCols:[1],
       badge:{text:'Sedang proses',tone:'mint'},
      },
      {
       cells:['Momen lampau (ところでした)','電話[でんわ]が鳴[な]ったとき、ちょうど料理[りょうり]を==作[つく]っているところでした==。','Saat telepon berdering, saya pas sedang memasak.'],
       jaCols:[1],
       badge:{text:'Momen lampau',tone:'sky'},
      },
      {
       cells:['Awas verba yang tak cocok!','× 知[し]っているところです → ○ 調[しら]べているところです','Tidak dipakai untuk keadaan statis (知[し]っている, 住[す]んでいる).'],
       jaCols:[1],
       badge:{text:'Hanya aksi proses!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** **〜ているところだ** khusus untuk **tindakan yang memiliki proses nyata** (`書[か]く`, `調[しら]べる`, `印刷[いんさつ]する`, `作[つく]る`)! Jangan memakainya untuk keadaan menetap jangka panjang seperti `東京[とうきょう]に住[す]んでいるところです` atau `結婚[けっこん]しているところです`.',
   qa:[
    {speaker:'A',ja:'山田[やまだ]さん、例[れい]のデータはもう確認[かくにん]しましたか。',translation:'Yamada-san, data yang tadi sudah dicek?'},
    {speaker:'B',ja:'はい、今[いま]ちょうど==確認[かくにん]しているところです==。あと五分[ごふん]で終[お]わります。',translation:'Iya, sekarang pas sedang saya cek. Lima menit lagi selesai.'},
   ],
  },
  examples:{
   heading:'Sangat profesional saat memberi laporan progres cepat di kantor maupun menjawab pertanyaan timing.',
   lead:'Bandingkan bukti faktanya dengan G061: di sini kegiatan utamanya **sudah benar-benar dimulai** dan belum selesai.',
   sentence:{
    label:'Kalimat · Progres pencetakan dokumen',
    ja:'今[いま]、コピー機[き]で資料[しりょう]を==印刷[いんさつ]しているところです==。',
    translation:'Sekarang saya sedang di tengah-tengah mencetak dokumen di mesin fotokopi.',
    note:'Mesin sudah mulai mencetak dan masih berjalan → 印刷[いんさつ]しているところです.',
   },
   dialogue:{
    label:'Percakapan · Menelepon teman di jam makan malam',
    turns:[
     {speaker:'A',ja:'ごめん、今[いま]ちょっと話[はな]せる？',translation:'Maaf, sekarang bisa ngobrol sebentar?'},
     {speaker:'B',ja:'あ、ごめん！今[いま]ちょうど晩[ばん]ごはんを==食[た]べているところ==なんだ。十分後[じゅっぷんご]にかけ直[なお]してもいい？',translation:'Oh maaf! Sekarang pas lagi makan malam nih. Boleh kutelepon balik sepuluh menit lagi?'},
    ],
    note:'Dalam percakapan akrab, ところなんだ terdengar sangat alami untuk menjelaskan kondisi saat ini.',
   },
   reading:{
    label:'Bacaan singkat · Koordinasi persiapan pameran',
    ja:'開会[かいかい]の三十分前[さんじゅっぷんまえ]に会場[かいじょう]へ入[はい]ると、スタッフのみんなが忙[いそが]しそうに動[うご]いていました。受付[うけつけ]チームは名札[なふだ]を==並[なら]べているところでした==。私[わたし]もすぐ手伝[てつだ]い、無事[ぶじ]に時間[じかん]どおり始[はじ]めることができました。',
    translation:'Saat saya masuk aula tiga puluh menit sebelum pembukaan, semua staf tampak sibuk bergerak. Tim resepsionis tepat sedang menata papan nama. Saya pun langsung membantu, dan acara berhasil dimulai tepat waktu.',
    note:'並[なら]べているところでした melukiskan adegan yang sedang berlangsung tepat ketika pembicara masuk ruangan.',
   },
   comparison:{
    heading:'Perbandingan · 〜ている vs 〜ているところだ',
    columns:[
     {label:'V-ている',tone:'mint'},
     {label:'V-ているところだ',tone:'sky'},
    ],
    rows:[
     {aspect:'Cakupan makna',cells:['Luas: sedang berlangsung, kebiasaan, **keadaan menetap** (`住[す]んでいる`)','Sempit: **hanya proses aksi yang sedang terjadi detik itu**']},
     {aspect:'Fokus pembicara',cells:['Fakta umum kegiatan / status','**“Lagi di tengah-tengah prosesnya nih!”**']},
     {aspect:'Contoh',ja:true,cells:['東京[とうきょう]に==住[す]んでいます==。','今[いま]、荷物[にもつ]を==運[はこ]んでいるところです==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Wajib bentuk biasa ている sebelum ところ!',
     wrong:'今[いま]、会議[かいぎ]の資料[しりょう]を作[つく]っていますところです。',
     right:'今[いま]、会議[かいぎ]の資料[しりょう]を==作[つく]っているところです==。',
     reason:'Gunakan bentuk biasa **ている** sebelum ところ, dan letakkan kesopanan `です` di paling belakang.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai ているところだ untuk keadaan menetap',
     wrong:'私[わたし]は大阪[おおさか]に住[す]んでいるところです。',
     right:'私[わたし]は大阪[おおさか]に==住[す]んでいます==。',
     reason:'Tinggal di suatu kota adalah keadaan jangka panjang, bukan proses sesaat—pakai **住[す]んでいます** saja.',
    },
   ],
  },
  writing:{
   heading:'Tulis laporan singkat tentang kegiatan yang sedang kamu kerjakan tepat sekarang memakai 〜ているところです!',
   prompt:'Tulis 1–2 kalimat memakai 今[いま] / ちょうど + V-ているところです.',
   starter:'今[いま]ちょうど、（V-ている）==ところです==。',
   aids:[
    {ja:'確認[かくにん]しているところです',meaning:'sedang memeriksa'},
    {ja:'準備[じゅんび]しているところです',meaning:'sedang menyiapkan'},
    {ja:'勉強[べんきょう]しているところです',meaning:'sedang belajar'},
    {ja:'作[つく]っているところです',meaning:'sedang membuat'},
    {ja:'片付[かたづ]けているところです',meaning:'sedang membereskan'},
   ],
   placeholder:'Tulis progres yang sedang berjalan di sini…',
   rubric:[
    'Menggunakan bentuk biasa V-ている (bukan ています) sebelum ところです.',
    'Memakai verba aksi berproses (bukan keadaan menetap seperti 住[す]んでいる).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sekarang',value:'V-==ているところです==',isJa:true},
    {key:'Lampau momen',value:'V-==ているところでした==',isJa:true},
    {key:'Syarat verba',value:'Verba aksi berproses (bukan 住[す]む / 知[し]る)'},
    {key:'3 tahap',value:'Vる (mau) · ==Vている== (sedang) · Vた (baru saja)',isJa:true},
   ],
   exceptionTitle:'Bukan untuk status menetap!',
   exceptionBody:'Jangan pakai **ているところだ** pada `知[し]っている` atau `住[す]んでいる`. Fokusnya khusus untuk aksi aktif yang **sudah dimulai dan sedang berjalan detik itu**.',
   reminder:{ja:'今[いま]、メールを==書[か]いているところです==。',translation:'Sekarang saya tepat sedang menulis emailnya.'},
   relatedTitle:'Keluarga kamera waktu ところ',
   related:[
    {ja:'V辞書形[じしょけい]＋ところだ',meaning:'tepat akan mulai'},
    {ja:'V-た＋ところだ',meaning:'baru saja selesai'},
    {ja:'〜ている',meaning:'sedang / keadaan (umum)'},
   ],
  },
  practiceLead:'Gunakan bentuk biasa V-ている sebelum ところです, pilih verba aksi yang berproses, dan pastikan tindakannya memang sudah dimulai.',
 },
};
