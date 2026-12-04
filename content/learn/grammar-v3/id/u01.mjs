export default {
 G001:{
  id:'G001',
  strandLabel:'Pola Kalimat · Kalimat Dasar',
  meaning:{
   heading:'Menyatakan siapa atau apa sesuatu dengan sopan.',
   lead:'Di bahasa Jepang, kata benda bisa langsung jadi kalimat sopan hanya dengan menempelkan **です** di belakangnya. Tidak perlu kata kerja bantu seperti “adalah” di tengah kalimat.',
   beforeAfter:{
    beforeLabel:'Hanya menyebut nama benda',
    beforeText:'学生[がくせい]',
    beforeIsJapanese:true,
    beforeSub:'Pelajar (masih potongan kata, belum jadi kalimat sopan)',
    afterLabel:'Tambahkan です di akhir',
    afterJa:'学生[がくせい]==です==。',
    afterSub:'(Saya) pelajar. / Itu pelajar. (Sudah jadi kalimat lengkap & sopan)',
   },
   breakdownTitle:'Bedah kalimat · cukup dua blok',
   tokens:[
    {ja:'私[わたし]は',role:'Topik (opsional)',literal:'kalau saya'},
    {ja:'学生[がくせい]',role:'Identitas / predikat',literal:'pelajar'},
    {ja:'==です==',role:'Penutup sopan',literal:'adalah (sopan)',focus:true},
   ],
  },
  formation:{
   heading:'Tempelkan です tepat di belakang kata benda.',
   lead:'Kata bendanya **tidak berubah bentuk** sama sekali. Kamu juga bisa menyingkat subjek seperti 私[わたし]は kalau situasinya sudah jelas.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'N₁ は',label:'Topik (bisa disingkat)'},
    {form:'N₂',label:'Nama / profesi / benda'},
    {form:'==です==',label:'Penutup sopan',focus:true},
   ],
   workedParts:['私[わたし]は','会社員[かいしゃいん]','==です==。'],
   workedTranslation:'Saya karyawan perusahaan.',
   tables:[
    {
     heading:'Contoh pemakaian N + です',
     headers:['Situasi','Kalimat','Arti'],
     rows:[
      {cells:['Memperkenalkan nama','サントス==です==。','Saya Santos.'],jaCols:[1]},
      {cells:['Menyebut profesi','私[わたし]は先生[せんせい]==です==。','Saya guru.'],jaCols:[1]},
      {cells:['Menyebut kewarganegaraan','インドネシア人[じん]==です==。','Saya orang Indonesia.'],jaCols:[1]},
      {cells:['Menyebut benda','これは本[ほん]==です==。','Ini buku.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'お名前[なまえ]は。',translation:'Nama Anda siapa?'},
    {speaker:'B',ja:'リナ==です==。よろしくお願[ねが]いします。',translation:'Saya Rina. Senang berkenalan dengan Anda.'},
   ],
  },
  examples:{
   heading:'Dipakai di perkenalan dan obrolan sehari-hari.',
   lead:'Dalam percakapan nyata, **です** dipakai terus-menerus—baik untuk mengenalkan diri, menyebut asal, maupun menjawab pertanyaan singkat.',
   sentence:{
    label:'Kalimat · Perkenalan diri',
    ja:'私[わたし]はインドネシア人[じん]==です==。',
    translation:'Saya orang Indonesia.',
    note:'Orang Jepang sering menghilangkan 私[わたし]は kalau sudah jelas sedang memperkenalkan diri sendiri.',
   },
   dialogue:{
    label:'Percakapan · Baru berkenalan',
    turns:[
     {speaker:'A',ja:'はじめまして。田中[たなか]==です==。',translation:'Perkenalkan, saya Tanaka.'},
     {speaker:'B',ja:'はじめまして。アリ==です==。学生[がくせい]==です==。',translation:'Perkenalkan, saya Ari. Saya pelajar.'},
    ],
    note:'Cukup sebut nama + です; sangat ringkas dan sopan untuk pertemuan pertama.',
   },
   reading:{
    label:'Bacaan singkat · Profil singkat',
    ja:'はじめまして。ユキ==です==。東京[とうきょう]の大学[だいがく]の学生[がくせい]==です==。どうぞよろしくお願[ねが]いします。',
    translation:'Perkenalkan. Saya Yuki. Saya mahasiswa di universitas di Tokyo. Mohon kerja samanya.',
    note:'Setiap kalimat informasi dasar ditutup dengan です agar terdengar rapi dan sopan.',
   },
   comparison:{
    heading:'N + です (sopan) vs N + だ (kasual)',
    leftLabel:'N + です',
    rightLabel:'N + だ / tanpa penutup',
    rows:[
     {aspect:'Situasi',left:'**Sopan**: guru, rekan kerja, orang baru',right:'**Kasual**: teman dekat atau keluarga'},
     {aspect:'Contoh',left:'学生[がくせい]==です==。',right:'学生[がくせい]==だ==。',ja:true},
     {aspect:'Nuansa',left:'Aman dipakai di hampir semua situasi',right:'Terlalu santai untuk orang yang baru dikenal'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Urutan terbalik',
     wrong:'私[わたし]はです学生[がくせい]。',
     right:'私[わたし]は学生[がくせい]==です==。',
     reason:'です selalu berada di **paling akhir** kalimat, bukan di tengah seperti kata “adalah” dalam bahasa Indonesia.',
    },
    {
     kind:'boundary',
     badge:'Jangan taruh setelah kata kerja',
     wrong:'パンを食[た]べますです。',
     right:'パンを食[た]べます。',
     reason:'Kata kerja ～ます sudah sopan dengan sendirinya—tidak perlu ditambah です lagi.',
    },
   ],
  },
  writing:{
   heading:'Sekarang giliranmu perkenalkan diri.',
   prompt:'Tulis 2 kalimat singkat untuk memperkenalkan nama dan statusmu (pelajar, karyawan, atau asal negara) dengan です.',
   aids:[
    {ja:'私[わたし]は',meaning:'saya'},
    {ja:'学生[がくせい]',meaning:'pelajar'},
    {ja:'会社員[かいしゃいん]',meaning:'karyawan'},
    {ja:'〜人[じん]',meaning:'orang (negara)'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Setiap kalimat identitas ditutup dengan です di paling belakang.',
    'Tidak menyelipkan です di tengah kalimat atau setelah kata kerja ～ます.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola dasar',value:'N + ==です==',isJa:true},
    {key:'Dengan topik',value:'N₁ は N₂ ==です==',isJa:true},
    {key:'Posisi',value:'Selalu di akhir kalimat'},
    {key:'Pengucapan',value:'“des” (u hampir tak terdengar)'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'**です** menempel pada kata benda atau kata sifat, **bukan** di belakang kata kerja ～ます.',
   reminder:{ja:'私[わたし]は学生[がくせい]==です==。',translation:'Saya pelajar.'},
   relatedTitle:'Pasangan bentuk lainnya',
   related:[
    {ja:'ではありません',meaning:'negatif sopan'},
    {ja:'でした',meaning:'lampau sopan'},
    {ja:'だ',meaning:'bentuk kasual'},
   ],
  },
  practiceLead:'Pastikan です selalu diletakkan tepat di belakang kata benda di akhir kalimat.',
 },

 G002:{
  id:'G002',
  strandLabel:'Pola Kalimat · Kalimat Dasar',
  meaning:{
   heading:'Menyangkal identitas atau status dengan sopan.',
   lead:'Kalau mau bilang **“bukan …”** secara sopan, ganti です di akhir kalimat dengan **ではありません** (atau versi lisan yang lebih santai tapi tetap sopan: **じゃありません**).',
   beforeAfter:{
    beforeLabel:'Kalimat positif (N です)',
    beforeText:'私[わたし]は先生[せんせい]です。',
    beforeIsJapanese:true,
    beforeSub:'Saya guru.',
    afterLabel:'Diubah jadi menyangkal',
    afterJa:'私[わたし]は先生[せんせい]==ではありません==。',
    afterSub:'Saya bukan guru.',
   },
   breakdownTitle:'Bedah kalimat · ganti penutupnya saja',
   tokens:[
    {ja:'私[わたし]は',role:'Topik',literal:'kalau saya'},
    {ja:'先生[せんせい]',role:'Hal yang disangkal',literal:'guru'},
    {ja:'==ではありません==',role:'Bukan (sopan)',literal:'bukanlah',focus:true},
   ],
  },
  formation:{
   heading:'Ganti です dengan ではありません.',
   lead:'Kata bendanya tetap utuh. Perhatikan huruf **は** di dalam で**は**ありません dibaca **wa**, bukan ha.',
   chainTitle:'Perubahan dari positif ke negatif',
   chainKind:'transform',
   steps:[
    {form:'N + です',label:'Positif sopan'},
    {form:'N + ==ではありません==',label:'Negatif sopan (formal)',focus:true},
    {form:'N + ==じゃありません==',label:'Negatif sopan (lisan)'},
   ],
   tables:[
    {
     heading:'Tiga kadar kesopanan untuk “bukan N”',
     headers:['Tingkat','Bentuk','Contoh','Situasi'],
     rows:[
      {cells:['Sopan rapi','N + ==ではありません==','学生[がくせい]==ではありません==。','Tulisan, presentasi, situasi formal'],jaCols:[1,2]},
      {cells:['Sopan lisan','N + ==じゃありません==','学生[がくせい]==じゃありません==。','Obrolan sehari-hari yang tetap sopan'],jaCols:[1,2],badge:{text:'Lisan',tone:'mint'}},
      {cells:['Sopan modern','N + ==じゃないです==','学生[がくせい]==じゃないです==。','Percakapan akrab tapi masih sopan'],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'ミラさんは医者[いしゃ]ですか。',translation:'Apakah Mira dokter?'},
    {speaker:'B',ja:'いいえ、医者[いしゃ]==ではありません==。会社員[かいしゃいん]です。',translation:'Bukan, saya bukan dokter. Saya karyawan.'},
   ],
  },
  examples:{
   heading:'Dipakai untuk meluruskan info dengan halus.',
   lead:'Biasanya setelah menyangkal dengan **ではありません**, pembicara langsung menambahkan info yang benar agar percakapan terasa ramah.',
   sentence:{
    label:'Kalimat · Meluruskan benda',
    ja:'それは私[わたし]の傘[かさ]==ではありません==。',
    translation:'Itu bukan payung saya.',
    note:'Sangat umum saat barang tertukar di sekolah atau kantor.',
   },
   dialogue:{
    label:'Percakapan · Klarifikasi profesi',
    turns:[
     {speaker:'A',ja:'リンさんは大学生[だいがくせい]ですか。',translation:'Apakah Lin mahasiswa?'},
     {speaker:'B',ja:'いいえ、大学生[だいがくせい]==じゃありません==。高校生[こうこうせい]です。',translation:'Bukan, saya bukan mahasiswa. Saya siswa SMA.'},
    ],
    note:'Di percakapan lisan, じゃありません terdengar lebih ringan dibanding ではありません.',
   },
   reading:{
    label:'Bacaan singkat · Mengenalkan teman',
    ja:'こちらはケンさんです。ケンさんは日本[にほん]人[じん]==ではありません==。カナダ人[じん]です。でも、日本[にほん]語[ご]がとても上手[じょうず]です。',
    translation:'Ini Ken. Ken bukan orang Jepang. Dia orang Kanada. Tapi bahasa Jepangnya sangat lancar.',
    note:'Dalam teks tertulis atau perkenalan resmi, ではありません menjadi pilihan paling rapi.',
   },
   comparison:{
    heading:'ではありません vs じゃありません',
    leftLabel:'ではありません',
    rightLabel:'じゃありません',
    rows:[
     {aspect:'Gaya bahasa',left:'**Lebih formal**, cocok untuk tulisan & ujian',right:'**Lebih natural** untuk obrolan sopan'},
     {aspect:'Arti',left:'Sama persis (“bukan”)',right:'Sama persis (“bukan”)'},
     {aspect:'Contoh',left:'雨[あめ]==ではありません==。',right:'雨[あめ]==じゃありません==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Bacaan は = wa',
     wrong:'学生[がくせい]でわありません。',
     right:'学生[がくせい]==ではありません==。',
     reason:'Meski dibaca “dewa arimasen”, ejaan hiragananya tetap memakai **は**, bukan わ.',
    },
    {
     kind:'error',
     badge:'Tidak ada ですません',
     wrong:'学生[がくせい]ですません。',
     right:'学生[がくせい]==ではありません==。',
     reason:'です tidak bisa disambung dengan ません. Ganti seluruh です menjadi ではありません.',
    },
   ],
  },
  writing:{
   heading:'Coba sangkal lalu luruskan dengan kalimatmu sendiri.',
   prompt:'Tulis 2 kalimat: sebut satu hal yang **bukan** dirimu (atau benda di dekatmu), lalu sebut yang benar.',
   aids:[
    {ja:'いいえ',meaning:'bukan / tidak'},
    {ja:'先生[せんせい]',meaning:'guru'},
    {ja:'日本[にほん]人[じん]',meaning:'orang Jepang'},
    {ja:'ではありません',meaning:'bukan (sopan)'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan ではありません (atau じゃありません) dengan ejaan は yang tepat.',
    'Tidak menyisakan です sebelum ではありません.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Formal',value:'N + ==ではありません==',isJa:true},
    {key:'Lisan sopan',value:'N + ==じゃありません==',isJa:true},
    {key:'Ejaan',value:'Tulis は, baca “wa”'},
    {key:'Pasangan jawab',value:'いいえ、… ==ではありません==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan tulis **でわありません** dan jangan tempelkan です lagi di depannya (**学生[がくせい]ではありません**).',
   reminder:{ja:'私[わたし]は先生[せんせい]==ではありません==。',translation:'Saya bukan guru.'},
   relatedTitle:'Bentuk terkait lainnya',
   related:[
    {ja:'N です',meaning:'positif sopan'},
    {ja:'N ではありませんでした',meaning:'negatif lampau'},
    {ja:'V ません',meaning:'negatif kata kerja'},
   ],
  },
  practiceLead:'Perhatikan apakah kalimatnya meminta penyangkalan kata benda (ではありません / じゃありません) dan cek ejaan は.',
 },

 G003:{
  id:'G003',
  strandLabel:'Partikel · Topik Kalimat',
  meaning:{
   heading:'Mengangkat siapa atau apa yang sedang kamu bahas.',
   lead:'Partikel **は** (dibaca **wa**) seperti meletakkan sorotan lampu pada topik kalimat: **“Kalau soal X, …”**. Setelah topik disebut dengan は, barulah kamu beri keterangannya.',
   beforeAfter:{
    beforeLabel:'Belum jelas siapa yang dibahas',
    beforeText:'エンジニアです。',
    beforeIsJapanese:true,
    beforeSub:'Seorang insinyur. (Siapa yang insinyur?)',
    afterLabel:'Tandai topiknya dengan は',
    afterJa:'ミラーさん==は==エンジニアです。',
    afterSub:'Kalau Pak Miller, dia seorang insinyur.',
   },
   breakdownTitle:'Bedah kalimat · topik dulu, baru keterangan',
   tokens:[
    {ja:'ミラーさん',role:'Yang dibahas',literal:'Pak Miller'},
    {ja:'==は==',role:'Penanda topik',literal:'kalau soal …',focus:true},
    {ja:'エンジニアです',role:'Keterangan tentang topik',literal:'adalah insinyur'},
   ],
  },
  formation:{
   heading:'Taruh は tepat di belakang topik kalimat.',
   lead:'Meski hurufnya **は**, sebagai partikel topik ia **selalu dibaca “wa”**. Topiknya bisa orang, benda, waktu, atau tempat yang ingin kamu bahas.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'N₁',label:'Topik yang dibahas'},
    {form:'==は==',label:'Partikel topik (wa)',focus:true},
    {form:'N₂ + です',label:'Keterangan'},
   ],
   workedParts:['今日[きょう]','==は==','月曜日[げつようび]です。'],
   workedTranslation:'Hari ini hari Senin.',
   tables:[
    {
     heading:'Berbagai jenis topik dengan は',
     headers:['Jenis topik','Kalimat','Arti'],
     rows:[
      {cells:['Orang','私[わたし]==は==学生[がくせい]です。','Saya pelajar.'],jaCols:[1]},
      {cells:['Benda','これ==は==辞書[じしょ]です。','Ini kamus.'],jaCols:[1]},
      {cells:['Waktu','明日[あした]==は==休[やす]みです。','Besok libur.'],jaCols:[1]},
      {cells:['Tempat','トイレ==は==あそこです。','Toilet ada di sana.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'佐藤[さとう]さん==は==会社員[かいしゃいん]ですか。',translation:'Apakah Sato karyawan?'},
    {speaker:'B',ja:'はい、会社員[かいしゃいん]です。',translation:'Ya, karyawan.'},
   ],
  },
  examples:{
   heading:'は menjaga obrolan tetap jelas topiknya.',
   lead:'Begitu topik sudah disebut dengan **は** di kalimat pertama, kalimat berikutnya tidak perlu mengulanginya terus-menerus.',
   sentence:{
    label:'Kalimat · Membahas benda',
    ja:'このスマホ==は==とても軽[かる]いです。',
    translation:'Ponsel ini sangat ringan.',
    note:'Topiknya adalah “ponsel ini”, lalu diikuti sifatnya.',
   },
   dialogue:{
    label:'Percakapan · Bertukar info jadwal',
    turns:[
     {speaker:'A',ja:'テスト==は==いつですか。',translation:'Ujiannya kapan?'},
     {speaker:'B',ja:'テスト==は==金曜日[きんようび]です。',translation:'Ujiannya hari Jumat.'},
    ],
    note:'は mengangkat “ujian” sebagai fokus pembicaraan agar lawan bicara langsung tahu apa yang ditanyakan.',
   },
   reading:{
    label:'Bacaan singkat · Dua teman sekelas',
    ja:'ワンさん==は==中国[ちゅうごく]人[じん]です。キムさん==は==韓国[かんこく]人[じん]です。二人[ふたり]とも日本語[にほんご]学校[がっこう]の学生[がくせい]です。',
    translation:'Wang orang Tiongkok. Kim orang Korea. Keduanya siswa sekolah bahasa Jepang.',
    note:'Memakai は pada dua orang berbeda otomatis menciptakan kontras yang rapi.',
   },
   comparison:{
    heading:'は (topik) vs も (juga)',
    leftLabel:'N + は',
    rightLabel:'N + も',
    rows:[
     {aspect:'Fungsi',left:'Memperkenalkan **topik baru** atau membandingkan',right:'Menambahkan **hal yang sama** dengan sebelumnya'},
     {aspect:'Contoh',left:'私[わたし]==は==学生[がくせい]です。',right:'アリさん==も==学生[がくせい]です。',ja:true},
     {aspect:'Arti',left:'Saya pelajar.',right:'Ari juga pelajar.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Tulis は, bukan わ',
     wrong:'私[わたし]わ学生[がくせい]です。',
     right:'私[わたし]==は==学生[がくせい]です。',
     reason:'Partikel topik selalu ditulis dengan huruf hiragana **は**, walaupun dilafalkan “wa”.',
    },
    {
     kind:'boundary',
     badge:'Jangan taruh setelah kata tanya',
     wrong:'誰[だれ]は先生[せんせい]ですか。',
     right:'誰[だれ]==が==先生[せんせい]ですか。',
     reason:'Kata tanya seperti 誰[だれ] atau 何[なに] tidak bisa jadi topik dengan は; gunakan が.',
    },
   ],
  },
  writing:{
   heading:'Coba buat kalimat dengan topik berbeda.',
   prompt:'Tulis 2 kalimat dengan topik berbeda (misalnya tentang dirimu dan tentang hari ini atau barang di mejamu) memakai は.',
   aids:[
    {ja:'私[わたし]は',meaning:'saya'},
    {ja:'今日[きょう]は',meaning:'hari ini'},
    {ja:'この本[ほん]は',meaning:'buku ini'},
    {ja:'休[やす]み',meaning:'libur'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan partikel は (bukan わ) tepat di belakang topik.',
    'Keterangan kalimat ditutup dengan です atau bentuk sopan yang sesuai.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Fungsi',value:'Menandai topik (“kalau soal …”)'},
    {key:'Ejaan',value:'Tulis ==は==, baca “wa”',isJa:true},
    {key:'Pola inti',value:'N₁ ==は== N₂ です',isJa:true},
    {key:'Boleh hemat',value:'Topik yang sudah jelas boleh dilewat'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan menulis **わ** untuk partikel topik, dan jangan tempelkan **は** setelah kata tanya (**誰[だれ]が**, bukan 誰[だれ]は).',
   reminder:{ja:'私[わたし]==は==学生[がくせい]です。',translation:'Saya pelajar.'},
   relatedTitle:'Partikel terkait',
   related:[
    {ja:'N も',meaning:'juga (mengganti は)'},
    {ja:'N が',meaning:'subjek / kata tanya'},
    {ja:'N の',meaning:'penghubung nomina'},
   ],
  },
  practiceLead:'Identifikasi apa yang menjadi topik kalimat, lalu pastikan partikel は ditempatkan tepat di belakangnya.',
 },

 G004:{
  id:'G004',
  strandLabel:'Pola Kalimat · Kalimat Tanya',
  meaning:{
   heading:'Mengubah kalimat biasa jadi pertanyaan hanya dengan satu huruf.',
   lead:'Di bahasa Jepang, kamu tidak perlu membalik urutan kata untuk bertanya. Cukup tambahkan **か** di ujung kalimat sopan dan naikkan intonasimu di akhir.',
   beforeAfter:{
    beforeLabel:'Kalimat pernyataan',
    beforeText:'田中[たなか]さんは先生[せんせい]です。',
    beforeIsJapanese:true,
    beforeSub:'Pak Tanaka adalah guru.',
    afterLabel:'Tambahkan か di ujung',
    afterJa:'田中[たなか]さんは先生[せんせい]です==か==。',
    afterSub:'Apakah Pak Tanaka guru?',
   },
   breakdownTitle:'Bedah kalimat · urutan tidak berubah',
   tokens:[
    {ja:'田中[たなか]さんは',role:'Topik',literal:'Pak Tanaka'},
    {ja:'先生[せんせい]です',role:'Pernyataan sopan',literal:'adalah guru'},
    {ja:'==か==',role:'Penanda tanya',literal:'apakah?',focus:true},
   ],
  },
  formation:{
   heading:'Tempelkan か di akhir です atau ～ます.',
   lead:'Karena **か** sendiri sudah berfungsi seperti tanda tanya, tulisan resmi Jepang tetap ditutup dengan titik **。** (bukan tanda tanya ?).',
   chainTitle:'Perubahan pernyataan ke pertanyaan',
   chainKind:'transform',
   steps:[
    {form:'Kalimat sopan (です / ます)',label:'Pernyataan'},
    {form:'Kalimat sopan + ==か==。',label:'Pertanyaan sopan',focus:true},
   ],
   tables:[
    {
     heading:'Dua tipe pertanyaan dengan か',
     headers:['Tipe','Contoh pertanyaan','Cara menjawab'],
     rows:[
      {cells:['Ya / Tidak','学生[がくせい]です==か==。','はい、学生[がくせい]です。 / いいえ、学生[がくせい]ではありません。'],jaCols:[1,2]},
      {cells:['Dengan kata tanya','お仕事[しごと]は何[なん]です==か==。','エンジニアです。（tanpa はい／いいえ）'],jaCols:[1,2],badge:{text:'Info',tone:'sand'}},
      {cells:['Konfirmasi sopan','コーヒーを飲[の]みます==か==。','はい、飲[の]みます。'],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'お国[くに]はどちらです==か==。',translation:'Anda berasal dari negara mana?'},
    {speaker:'B',ja:'インドネシアです。',translation:'Dari Indonesia.'},
   ],
  },
  examples:{
   heading:'Dipakai untuk bertanya sekaligus mengonfirmasi.',
   lead:'Selain untuk pertanyaan ya/tidak, **か** juga tetap dipasang di akhir kalimat yang sudah punya kata tanya seperti 何[なに], 誰[だれ], atau どこ.',
   sentence:{
    label:'Kalimat · Bertanya ya/tidak',
    ja:'あの方[かた]は山田[やまだ]さんです==か==。',
    translation:'Apakah orang di sana itu Pak/Bu Yamada?',
    note:'Urutan katanya sama persis dengan pernyataan, hanya ditambah か di akhir.',
   },
   dialogue:{
    label:'Percakapan · Menanyakan usia dengan sopan',
    turns:[
     {speaker:'A',ja:'マリアさんは何歳[なんさい]です==か==。',translation:'Maria berumur berapa?'},
     {speaker:'B',ja:'22歳[にじゅうにさい]です。',translation:'22 tahun.'},
    ],
    note:'Jangan menjawab pertanyaan kata tanya (何歳[なんさい]) dengan はい atau いいえ.',
   },
   reading:{
    label:'Bacaan singkat · Di resepsionis',
    ja:'すみません、ここは何階[なんがい]です==か==。会議室[かいぎしつ]は3階[さんがい]です==か==。はい、そうです。エレベーターはあちらです。',
    translation:'Permisi, ini lantai berapa? Apakah ruang rapat di lantai 3? Ya, betul. Liftnya di sebelah sana.',
    note:'Perhatikan cara menjawab konfirmasi singkat: はい、そうです (Ya, betul).',
   },
   comparison:{
    heading:'Pertanyaan Ya/Tidak vs Pertanyaan Kata Tanya',
    leftLabel:'Ya / Tidak (tanpa kata tanya)',
    rightLabel:'Info (ada 何[なに] / 誰[だれ] / どこ)',
    rows:[
     {aspect:'Contoh',left:'日本[にほん]人[じん]です==か==。',right:'どこの国[くに]です==か==。',ja:true},
     {aspect:'Jawaban',left:'Mulai dengan **はい** atau **いいえ**',right:'**Langsung jawab** infonya tanpa はい/いいえ'},
     {aspect:'Penutup',left:'Tetap ditutup **か**',right:'Tetap ditutup **か**'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Lupa か saat ada kata tanya',
     wrong:'それは何[なん]です。',
     right:'それは何[なん]です==か==。',
     reason:'Meski sudah ada kata tanya 何[なん], kalimat sopan tetap wajib diakhiri **か**.',
    },
    {
     kind:'boundary',
     badge:'Jangan taruh か di depan',
     wrong:'か、学生[がくせい]ですか。',
     right:'学生[がくせい]です==か==。',
     reason:'か bukan terjemahan literal “apakah” di awal kalimat—posisinya selalu di paling belakang.',
    },
   ],
  },
  writing:{
   heading:'Coba ajukan dua pertanyaan sopan.',
   prompt:'Tulis 1 pertanyaan ya/tidak dan 1 pertanyaan dengan kata tanya (seperti 何[なん] atau 誰[だれ]) memakai か.',
   aids:[
    {ja:'〜ですか',meaning:'apakah …?'},
    {ja:'何[なん]',meaning:'apa'},
    {ja:'誰[だれ]',meaning:'siapa'},
    {ja:'どこ',meaning:'di mana'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Kedua pertanyaan diakhiri dengan ですか (atau ～ますか).',
    'Urutan kata tetap normal, tidak memindahkan か ke awal kalimat.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola tanya',value:'Kalimat sopan + ==か==。',isJa:true},
    {key:'Tanda baca',value:'Pakai titik 。 (bukan ?)'},
    {key:'Intonasi',value:'Naik di suku kata か'},
    {key:'Jawab “betul”',value:'はい、そうです。',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan jawab pertanyaan berkode kata tanya (**何[なん], 誰[だれ], どこ**) dengan はい atau いいえ—langsung sebut jawabannya.',
   reminder:{ja:'田中[たなか]さんは先生[せんせい]です==か==。',translation:'Apakah Pak Tanaka guru?'},
   relatedTitle:'Kata tanya dasar',
   related:[
    {ja:'何[なん]・何[なに]',meaning:'apa'},
    {ja:'誰[だれ]',meaning:'siapa'},
    {ja:'いつ・どこ',meaning:'kapan / di mana'},
   ],
  },
  practiceLead:'Pastikan posisi か selalu di paling akhir kalimat sopan dan bedakan jawaban untuk pertanyaan ya/tidak vs kata tanya.',
 },

 G005:{
  id:'G005',
  strandLabel:'Partikel · Penghubung Nomina',
  meaning:{
   heading:'Menghubungkan dua kata benda: pemilik, asal, atau jenisnya.',
   lead:'Partikel **の** merekatkan dua kata benda jadi satu frasa utuh. Kuncinya: **benda utamanya selalu ditaruh di belakang**, sedangkan kata di depan の memberi keterangan tentang benda itu.',
   beforeAfter:{
    beforeLabel:'Hanya menyebut bendanya',
    beforeText:'本[ほん]です。',
    beforeIsJapanese:true,
    beforeSub:'Ini buku. (Buku apa? Punya siapa?)',
    afterLabel:'Tambahkan keterangan dengan N₁ の N₂',
    afterJa:'日本語[にほんご]==の==本[ほん]です。',
    afterSub:'Ini buku bahasa Jepang. (Jenis bukunya jadi jelas)',
   },
   breakdownTitle:'Bedah frasa · urutan terbalik dari bahasa Indonesia',
   tokens:[
    {ja:'日本語[にほんご]',role:'Keterangan (depan)',literal:'bahasa Jepang'},
    {ja:'==の==',role:'Perekat nomina',literal:'milik / tentang',focus:true},
    {ja:'本[ほん]',role:'Benda utama (belakang)',literal:'buku'},
   ],
  },
  formation:{
   heading:'Selalu taruh keterangan di depan, benda inti di belakang.',
   lead:'Ingat rumus cepatnya: **N₁ の N₂** = “N₂ milik/tentang/dari N₁”. Untuk kepemilikan yang sudah jelas bendanya, N₂ boleh disingkat (misalnya 私[わたし]の = punya saya).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'N₁',label:'Pemilik / kategori / asal'},
    {form:'==の==',label:'Penghubung',focus:true},
    {form:'N₂',label:'Benda inti'},
   ],
   workedParts:['私[わたし]','==の==','かばんです。'],
   workedTranslation:'Tas saya.',
   tables:[
    {
     heading:'Empat fungsi paling sering dari N₁ の N₂',
     headers:['Hubungan','Contoh','Arti'],
     rows:[
      {cells:['Kepemilikan','私[わたし]==の==傘[かさ]','payung saya'],jaCols:[1]},
      {cells:['Topik / isi','日本語[にほんご]==の==本[ほん]','buku bahasa Jepang'],jaCols:[1]},
      {cells:['Afiliasi / tempat','さくら大学[だいがく]==の==学生[がくせい]','mahasiswa Universitas Sakura'],jaCols:[1]},
      {cells:['Asal / buatan','日本[にほん]==の==車[くるま]','mobil buatan Jepang'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'それは誰[だれ]==の==ノートですか。',translation:'Itu buku catatan punya siapa?'},
    {speaker:'B',ja:'私[わたし]==の==です。',translation:'Punya saya.'},
   ],
  },
  examples:{
   heading:'Satu partikel の bisa merangkai banyak info.',
   lead:'Kamu bahkan bisa menyambung dua **の** berurutan kalau ingin memberi rincian bertingkat, seperti “guru bahasa Jepang di sekolah saya”.',
   sentence:{
    label:'Kalimat · Afiliasi',
    ja:'ミラーさんはIMC==の==社員[しゃいん]です。',
    translation:'Pak Miller adalah karyawan IMC.',
    note:'IMC (nama perusahaan) ditaruh di depan の, sedangkan 社員[しゃいん] (karyawan) jadi inti di belakang.',
   },
   dialogue:{
    label:'Percakapan · Menanyakan pemilik',
    turns:[
     {speaker:'A',ja:'この鍵[かぎ]は誰[だれ]==の==ですか。',translation:'Kunci ini punya siapa?'},
     {speaker:'B',ja:'あ、佐藤[さとう]さん==の==鍵[かぎ]です。',translation:'Oh, itu kunci milik Sato.'},
    ],
    note:'Perhatikan 誰[だれ]の (punya siapa): kata 鍵[かぎ] tidak perlu diulang lagi di belakang の.',
   },
   reading:{
    label:'Bacaan singkat · Foto di meja',
    ja:'これは私[わたし]==の==家族[かぞく]==の==写真[しゃしん]です。左[ひだり]の人[ひと]は私[わたし]==の==兄[あに]です。東京[とうきょう]==の==会社[かいしゃ]で働[はたら]いています。',
    translation:'Ini foto keluarga saya. Orang di sebelah kiri adalah kakak laki-laki saya. Dia bekerja di perusahaan di Tokyo.',
    note:'Rangkaian 私[わたし]の家族[かぞく]の写真[しゃしん] dibaca dari belakang ke depan: foto → keluarga → saya.',
   },
   comparison:{
    heading:'Urutan Indonesia vs Urutan Jepang',
    leftLabel:'Bahasa Indonesia (Inti dulu)',
    rightLabel:'Bahasa Jepang (Keterangan dulu)',
    rows:[
     {aspect:'Kepemilikan',left:'**buku** saya',right:'私[わたし]==の==**本[ほん]**',ja:false},
     {aspect:'Kategori',left:'**guru** bahasa Jepang',right:'日本語[にほんご]==の==**先生[せんせい]**',ja:false},
     {aspect:'Kunci ingat',left:'Inti di depan',right:'**Inti selalu di paling belakang**'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Urutan terbalik',
     wrong:'本[ほん]の私[わたし]です。',
     right:'私[わたし]==の==本[ほん]です。',
     reason:'本[ほん]の私[わたし] berarti “saya milik buku”. Benda utamanya (本[ほん]) wajib ditaruh di belakang の.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai の setelah この',
     wrong:'このの本[ほん]は高[たか]いです。',
     right:'この本[ほん]は高[たか]いです。',
     reason:'この・その・あの sudah menempel langsung ke kata benda—tidak boleh diselipi の lagi.',
    },
   ],
  },
  writing:{
   heading:'Coba rangkai dua kata benda dengan の.',
   prompt:'Tulis 2 frasa atau kalimat yang menyebut kepemilikan (barangmu/temanmu) dan jenis atau afiliasi (misalnya buku, sekolah, atau perusahaan).',
   aids:[
    {ja:'私[わたし]の',meaning:'milik saya'},
    {ja:'友達[ともだち]の',meaning:'milik teman'},
    {ja:'日本語[にほんご]の本[ほん]',meaning:'buku bahasa Jepang'},
    {ja:'大学[だいがく]の学生[がくせい]',meaning:'mahasiswa universitas'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Benda inti selalu diletakkan di belakang の.',
    'Tidak menyisipkan の di belakang この・その・あの.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Rumus inti',value:'Keterangan + ==の== + Benda inti',isJa:true},
    {key:'Kepemilikan',value:'私[わたし]==の==本[ほん]',isJa:true},
    {key:'Ringkas',value:'私[わたし]==の==です (punya saya)',isJa:true},
    {key:'Cara baca arti',value:'Baca dari belakang ke depan'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu cek urutan: **benda yang dibicarakan berada di belakang の** (**日本語[にほんご]の先生[せんせい]** = guru bahasa Jepang).',
   reminder:{ja:'これは私[わたし]==の==本[ほん]です。',translation:'Ini buku saya.'},
   relatedTitle:'Penghubung kata benda lain',
   related:[
    {ja:'N₁ と N₂',meaning:'dan (daftar lengkap)'},
    {ja:'この + N',meaning:'tanpa の tambahan'},
    {ja:'誰[だれ]の',meaning:'milik siapa'},
   ],
  },
  practiceLead:'Pastikan benda inti selalu ditaruh di belakang の, bukan mengikuti urutan bahasa Indonesia.',
 },

 G006:{
  id:'G006',
  strandLabel:'Partikel · Penambahan',
  meaning:{
   heading:'Menambahkan orang atau hal lain yang punya keterangan sama.',
   lead:'Partikel **も** berarti **“juga”**. Saat keterangan kalimat kedua sama persis dengan kalimat pertama, kamu cukup mengganti **は** dengan **も**.',
   beforeAfter:{
    beforeLabel:'Kalimat pertama (memakai は)',
    beforeText:'私[わたし]は学生[がくせい]です。',
    beforeIsJapanese:true,
    beforeSub:'Saya pelajar.',
    afterLabel:'Tambahkan orang lain (は diganti も)',
    afterJa:'アリさん==も==学生[がくせい]です。',
    afterSub:'Ari juga pelajar.',
   },
   breakdownTitle:'Bedah kalimat · も menggantikan は sepenuhnya',
   tokens:[
    {ja:'アリさん',role:'Orang yang ditambahkan',literal:'Ari'},
    {ja:'==も==',role:'Partikel “juga”',literal:'juga',focus:true},
    {ja:'学生[がくせい]です',role:'Keterangan yang sama',literal:'adalah pelajar'},
   ],
  },
  formation:{
   heading:'Ganti は (atau が / を) langsung dengan も.',
   lead:'Aturan emasnya: **も tidak pernah berdampingan dengan は**. Begitu kamu memakai も, huruf は harus hilang.',
   chainTitle:'Perubahan topik ke penambahan',
   chainKind:'transform',
   steps:[
    {form:'N₁ は + keterangan',label:'Kalimat pertama'},
    {form:'N₂ ==も== + keterangan',label:'Ganti は dengan も',focus:true},
   ],
   tables:[
    {
     heading:'Cara kerja も di kalimat positif dan negatif',
     headers:['Situasi','Kalimat pertama','Kalimat kedua dengan も'],
     rows:[
      {cells:['Status sama','私[わたし]は学生[がくせい]です。','田中[たなか]さん==も==学生[がくせい]です。'],jaCols:[1,2]},
      {cells:['Benda sama','これは私[わたし]のです。','それ==も==私[わたし]のです。'],jaCols:[1,2]},
      {cells:['Sama-sama bukan','私[わたし]は先生[せんせい]ではありません。','リンさん==も==先生[せんせい]ではありません。'],jaCols:[1,2],badge:{text:'Negatif',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'私[わたし]はインドネシア人[じん]です。',translation:'Saya orang Indonesia.'},
    {speaker:'B',ja:'あ、私[わたし]==も==インドネシア人[じん]です。',translation:'Wah, saya juga orang Indonesia!'},
   ],
  },
  examples:{
   heading:'Bikin percakapan terasa nyambung dan akrab.',
   lead:'Memakai **も** menunjukkan bahwa kamu mendengarkan lawan bicara lalu menghubungkan hal yang sama dengan dirimu atau benda lain.',
   sentence:{
    label:'Kalimat · Sama-sama pekerja kantor',
    ja:'ミラーさんは会社員[かいしゃいん]です。グプタさん==も==会社員[かいしゃいん]です。',
    translation:'Pak Miller karyawan perusahaan. Pak Gupta juga karyawan perusahaan.',
    note:'Predikatnya sama (会社員[かいしゃいん]です), jadi topik kedua memakai も.',
   },
   dialogue:{
    label:'Percakapan · Menemukan kesamaan',
    turns:[
     {speaker:'A',ja:'私[わたし]はコーヒーが好[す]きです。',translation:'Saya suka kopi.'},
     {speaker:'B',ja:'私[わたし]==も==好[す]きです。紅茶[こうちゃ]==も==好[す]きです。',translation:'Saya juga suka. Teh hitam saya juga suka.'},
    ],
    note:'Perhatikan も menggantikan は (私[わたし]も) sekaligus menggantikan が (紅茶[こうちゃ]も).',
   },
   reading:{
    label:'Bacaan singkat · Di meja makan',
    ja:'このリンゴはおいしいです。あのミカン==も==おいしいです。でも、バナナは好[す]きではありません。',
    translation:'Apel ini enak. Jeruk yang di sana juga enak. Tapi saya tidak suka pisang.',
    note:'Saat keterangannya sama pakai も; begitu keterangannya berubah berlawanan, kembali ke は.',
   },
   comparison:{
    heading:'は vs も saat membandingkan dua kalimat',
    leftLabel:'N + は',
    rightLabel:'N + も',
    rows:[
     {aspect:'Keterangan',left:'Topik awal atau **keterangan berbeda**',right:'**Keterangan sama** dengan sebelumnya'},
     {aspect:'Contoh',left:'私[わたし]==は==学生[がくせい]です。',right:'弟[おとうと]==も==学生[がくせい]です。',ja:true},
     {aspect:'Boleh digabung?',left:'Tidak pernah jadi はも',right:'**も menggantikan は**'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan dobel はも',
     wrong:'アリさんはも学生[がくせい]です。',
     right:'アリさん==も==学生[がくせい]です。',
     reason:'も mengambil alih posisi は—jangan pernah menulis はも atau もは.',
    },
    {
     kind:'boundary',
     badge:'Keterangan harus sama',
     wrong:'私[わたし]は学生[がくせい]。姉[あね]も先生[せんせい]。',
     right:'私[わたし]は学生[がくせい]。姉[あね]==は==先生[せんせい]。',
     reason:'Kalau statusnya berbeda (pelajar vs guru), jangan pakai も—pakai は untuk kontras.',
    },
   ],
  },
  writing:{
   heading:'Coba buat dua kalimat yang saling nyambung.',
   prompt:'Tulis 2 kalimat tentang dua orang atau dua benda yang punya kesamaan, dengan は di kalimat pertama dan も di kalimat kedua.',
   aids:[
    {ja:'私[わたし]は',meaning:'saya'},
    {ja:'友達[ともだち]も',meaning:'teman juga'},
    {ja:'学生[がくせい]',meaning:'pelajar'},
    {ja:'おいしい',meaning:'enak'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Kalimat kedua mengganti は sepenuhnya dengan も (tidak ada はも).',
    'Keterangan pada kedua kalimat benar-benar sama.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Arti',value:'“juga” (untuk keterangan sama)'},
    {key:'Penggantian',value:'は / が / を → ==も==',isJa:true},
    {key:'Negatif',value:'N ==も== 〜ではありません (juga bukan)',isJa:true},
    {key:'Larangan',value:'Jangan tulis はも atau もは'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'**も menggantikan は**, bukan menempel di sebelahnya. Pastikan juga predikatnya sama agar も masuk akal.',
   reminder:{ja:'アリさん==も==学生[がくせい]です。',translation:'Ari juga pelajar.'},
   relatedTitle:'Partikel terkait',
   related:[
    {ja:'N は',meaning:'topik / kontras'},
    {ja:'N₁ も N₂ も',meaning:'baik N₁ maupun N₂'},
    {ja:'N₁ と N₂',meaning:'N₁ dan N₂'},
   ],
  },
  practiceLead:'Cek apakah kalimat kedua punya keterangan yang sama dengan kalimat pertama, dan pastikan は diganti penuh oleh も.',
 },
};
