export default {
 G082:{
  id:'G082',
  strandLabel:'Permintaan & Aturan · Meminta Sopan',
  meaning:{
   heading:'Meminta atau mengarahkan seseorang dengan sopan memakai V てください.',
   lead:'Tempelkan **ください** di belakang kata kerja bentuk て (**V てください**) untuk bilang **“Tolong lakukan …”**. Pola ini dipakai untuk meminta bantuan, memberi petunjuk jalan, hingga mempersilakan tamu dengan ramah.',
   beforeAfter:{
    beforeLabel:'Hanya menyatakan aksi (～ます)',
    beforeText:'ここに名前[なまえ]を書[か]きます。',
    beforeIsJapanese:true,
    beforeSub:'Menulis nama di sini.',
    afterLabel:'Diubah jadi permintaan sopan (V てください)',
    afterJa:'ここに名前[なまえ]を==書[か]いてください==。',
    afterSub:'Tolong tulis namamu di sini.',
   },
   breakdownTitle:'Bedah kalimat · bentuk て + ください',
   tokens:[
    {ja:'ゆっくり',role:'Cara',literal:'pelan-pelan'},
    {ja:'話[はな]==して==',role:'Bentuk て',literal:'berbicara'},
    {ja:'==ください==',role:'Permintaan sopan',literal:'tolong',focus:true},
   ],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk て, lalu langsung tambahkan ください.',
   lead:'Sangat mudah begitu kamu menguasai bentuk て! Tambahkan **すみませんが、…** (“Maaf, tolong…”) atau **ちょっと…** (“sebentar…”) di depan agar nadanya makin halus.',
   chainTitle:'Bentuk kamus → V てください',
   chainKind:'transform',
   steps:[
    {form:'Bentuk kamus',label:'待[ま]つ / 見[み]せる'},
    {form:'Bentuk て',label:'待[ま]って / 見[み]せて'},
    {form:'V ==てください==',label:'待[ま]ってください / 見[み]せてください',focus:true},
   ],
   tables:[
    {
     heading:'Tiga nuansa utama V てください',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {cells:['Meminta bantuan','すみませんが、塩[しお]を==取[と]ってください==。','Maaf, tolong ambilkan garamnya.'],jaCols:[1]},
      {cells:['Memberi instruksi','次[つぎ]の角[かど]を左[ひだり]へ==曲[ま]がってください==。','Tolong belok kiri di tikungan berikut.'],jaCols:[1]},
      {cells:['Mempersilakan ramah','どうぞ、たくさん==食[た]べてください==。','Silakan makan yang banyak ya.'],jaCols:[1],badge:{text:'Ramah',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'すみません、もう少[すこ]しゆっくり==話[はな]してください==。',translation:'Permisi, tolong bicara sedikit lebih pelan.'},
    {speaker:'B',ja:'はい、分[わ]かりました。',translation:'Baik, mengerti.'},
   ],
  },
  examples:{
   heading:'Ungkapan penting di kelas, kantor, hingga perjalanan.',
   lead:'Perhatikan juga: saat meminta tolong ke atasan atau orang yang lebih tua, V てください kadang terasa agak seperti instruksi—tambahkan **すみませんが** di depan agar terdengar sangat sopan.',
   sentence:{
    label:'Kalimat · Di kelas bahasa Jepang',
    ja:'教科書[きょうかしょ]の十[じゅう]ページを==開[あ]けてください==。',
    translation:'Tolong buka buku pelajaran halaman sepuluh.',
    note:'開[あ]けます (Kel. 2) → 開[あ]けて + ください.',
   },
   dialogue:{
    label:'Percakapan · Meminta difotokan',
    turns:[
     {speaker:'A',ja:'すみませんが、写真[しゃしん]を==撮[と]ってください==。',translation:'Maaf, tolong ambilkan foto kami.'},
     {speaker:'B',ja:'いいですよ。はい、チーズ！',translation:'Boleh dong. Siap, cheese!'},
    ],
    note:'撮[と]る (Kel. 1 berakhir る) → 撮[と]って + ください.',
   },
   reading:{
    label:'Bacaan singkat · Petunjuk di perpustakaan',
    ja:'本[ほん]を借[か]りるときは、カードを受付[うけつけ]に==見[み]せてください==。読[よ]み終[お]わったら、二週間[にしゅうかん]以内[いない]に==返[かえ]してください==。',
    translation:'Saat meminjam buku, tolong tunjukkan kartu di meja resepsionis. Setelah selesai membaca, tolong kembalikan dalam dua minggu.',
    note:'Papan petunjuk fasilitas umum di Jepang hampir selalu memakai V てください.',
   },
   comparison:{
    heading:'V てください (minta tindakan) vs N をください (minta barang)',
    leftLabel:'V て + ください',
    rightLabel:'N + をください',
    rows:[
     {aspect:'Isi permintaan',left:'Meminta **melakukan suatu tindakan**',right:'Meminta **benda / menu makanan**'},
     {aspect:'Contoh',left:'ここへ==来[き]てください==。',right:'お水[みず]==をください==。',ja:true},
     {aspect:'Arti',left:'Tolong datang ke sini.',right:'Tolong beri saya air.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai bentuk ます / kamus',
     wrong:'ちょっと待[ま]ちください。',
     right:'ちょっと==待[ま]ってください==。',
     reason:'ください di belakang kata kerja wajib didahului **bentuk て** (待[ま]って), bukan akar ます atau bentuk kamus.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai を sebelum V てください',
     wrong:'教[おし]えてをください。',
     right:'==教[おし]えてください==。',
     reason:'Partikel を hanya untuk kata benda (お水[みず]をください); di belakang bentuk て langsung tempel **ください**.',
    },
   ],
  },
  writing:{
   heading:'Coba buat dua permintaan sopan dengan V てください.',
   prompt:'Tulis 2 kalimat permintaan atau instruksi sopan memakai V てください.',
   aids:[
    {ja:'待[ま]ってください',meaning:'tolong tunggu'},
    {ja:'教[おし]えてください',meaning:'tolong beri tahu'},
    {ja:'書[か]いてください',meaning:'tolong tulis'},
    {ja:'見[み]せてください',meaning:'tolong tunjukkan'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Kata kerja berubah ke bentuk て yang benar sebelum ください.',
    'Tidak menyelipkan partikel を di antara bentuk て dan ください.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V (bentuk て) + ==ください==',isJa:true},
    {key:'Pelembut',value:'すみませんが、… V ==てください==',isJa:true},
    {key:'Mempersilakan',value:'どうぞ、V ==てください==',isJa:true},
    {key:'Kebalikan',value:'V ==ないでください== (“Tolong jangan …”)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu pakai **bentuk て** langsung sebelum ください (tanpa を), dan ingat pengecualian **行[い]ってください / 来[き]てください**.',
   reminder:{ja:'すみません、もう少[すこ]しゆっくり==話[はな]してください==。',translation:'Permisi, tolong bicara sedikit lebih pelan.'},
   relatedTitle:'Pola permintaan & aturan lainnya',
   related:[
    {ja:'V ないでください',meaning:'tolong jangan …'},
    {ja:'V てもいいですか',meaning:'bolehkah saya …?'},
    {ja:'N をください',meaning:'tolong beri saya benda N'},
   ],
  },
  practiceLead:'Pastikan kata kerja sudah diubah ke bentuk て yang benar lalu diikuti ください tanpa partikel ekstra.',
 },

 G083:{
  id:'G083',
  strandLabel:'Permintaan & Aturan · Melarang Sopan',
  meaning:{
   heading:'Meminta orang agar “jangan melakukan …” secara sopan dengan V ないでください.',
   lead:'Ini adalah pasangan negatif dari V てください. Ambil **bentuk ない** kata kerjamu, lalu tambahkan **でください** → **“Tolong jangan …”** (sopan, seperti papan imbauan atau nasihat ramah).',
   beforeAfter:{
    beforeLabel:'Meminta melakukan (V てください)',
    beforeText:'ここで写真[しゃしん]を撮[と]ってください。',
    beforeIsJapanese:true,
    beforeSub:'Tolong ambil foto di sini.',
    afterLabel:'Meminta jangan melakukan (V ないでください)',
    afterJa:'ここで写真[しゃしん]を==撮[と]らないでください==。',
    afterSub:'Tolong jangan mengambil foto di sini.',
   },
   breakdownTitle:'Bedah kalimat · bentuk ない + でください',
   tokens:[
    {ja:'ここで',role:'Tempat',literal:'di sini'},
    {ja:'写真[しゃしん]を撮[と]ら==ない==',role:'Bentuk ない',literal:'tidak memotret'},
    {ja:'==でください==',role:'“Tolong jangan”',literal:'tolong jangan',focus:true},
   ],
  },
  formation:{
   heading:'Tambahkan でください tepat setelah bentuk ない.',
   lead:'Kuncinya ada di ketepatan **bentuk ない** (Unit 11): ingat **買[か]う → 買[か]わないでください**, **する → しないでください**, dan **来[く]る → 来[こ]ないでください**.',
   chainTitle:'Bentuk kamus → V ないでください',
   chainKind:'transform',
   steps:[
    {form:'Bentuk kamus',label:'忘[わす]れる / 吸[す]う'},
    {form:'Bentuk ない',label:'忘[わす]れない / 吸[す]わない'},
    {form:'V ==ないでください==',label:'忘[わす]れないでください / 吸[す]わないでください',focus:true},
   ],
   tables:[
    {
     heading:'Contoh V ないでください untuk aturan & perhatian hangat',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {cells:['Papan imbauan','ここに入[はい]==らないでください==。','Tolong jangan masuk ke sini.'],jaCols:[1]},
      {cells:['Mengingatkan','傘[かさ]を忘[わす]==れないでください==。','Tolong jangan lupa payungnya.'],jaCols:[1]},
      {cells:['Menenangkan teman','心配[しんぱい]==しないでください==。','Tolong jangan khawatir ya.'],jaCols:[1],badge:{text:'Hangat',tone:'mint'}},
      {cells:['Nasihat dokter','今日[きょう]はお風呂[ふろ]に入[はい]==らないでください==。','Hari ini tolong jangan berendam dulu.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'ここでたばこを吸[す]ってもいいですか。',translation:'Boleh merokok di sini?'},
    {speaker:'B',ja:'すみません、ここでは吸[す]==わないでください==。',translation:'Maaf, tolong jangan merokok di sini.'},
   ],
  },
  examples:{
   heading:'Halus namun jelas—dari rambu museum sampai menenangkan teman.',
   lead:'Sama seperti V てください, pola ini juga bisa terasa sangat hangat saat dipakai untuk perhatian seperti **無理[むり]をしないでください** (“Jangan memaksakan diri ya”).',
   sentence:{
    label:'Kalimat · Di museum',
    ja:'作品[さくひん]に触[さわ]==らないでください==。',
    translation:'Tolong jangan menyentuh karya seni.',
    note:'触[さわ]る adalah Kelompok 1 → 触[さわ]らない + でください.',
   },
   dialogue:{
    label:'Percakapan · Menenangkan teman yang cemas',
    turns:[
     {speaker:'A',ja:'明日[あした]のスピーチ、とても緊張[きんちょう]します。',translation:'Saya gugup banget buat pidato besok.'},
     {speaker:'B',ja:'大丈夫[だいじょうぶ]ですよ。あまり心配[しんぱい]==しないでください==。',translation:'Tidak apa-apa kok. Jangan terlalu khawatir ya.'},
    ],
    note:'心配[しんぱい]しないでください (“Jangan khawatir”) adalah salah satu ungkapan paling ramah di bahasa Jepang.',
   },
   reading:{
    label:'Bacaan singkat · Aturan di dalam kereta Jepang',
    ja:'電車[でんしゃ]の中[なか]で、電話[でんわ]で話[はな]==さないでください==。また、大[おお]きい声[こえ]で騒[さわ]==がないでください==。ご協力[きょうりょく]お願[ねが]いします。',
    translation:'Di dalam kereta, tolong jangan berbicara di telepon. Selain itu, tolong jangan berisik dengan suara keras. Terima kasih atas kerja samanya.',
    note:'Pengumuman di transportasi umum Jepang memilih V ないでください karena lebih halus daripada larangan keras.',
   },
   comparison:{
    heading:'V ないでください (imbauan sopan) vs V てはいけません (larangan aturan)',
    leftLabel:'V ないでください',
    rightLabel:'V てはいけません',
    rows:[
     {aspect:'Nada',left:'**Permintaan sopan** (“Tolong jangan …”)',right:'**Larangan tegas / aturan** (“Tidak boleh …”)'},
     {aspect:'Bentuk dasar',left:'**Bentuk ない** + でください',right:'**Bentuk て** + はいけません'},
     {aspect:'Contoh',left:'ここで==撮[と]らないでください==。',right:'ここで==撮[と]ってはいけません==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan lupa で sebelum ください',
     wrong:'心配[しんぱい]しないください。',
     right:'心配[しんぱい]==しないでください==。',
     reason:'Wajib ada **で** di antara bentuk ない dan ください (**ないでください**).',
    },
    {
     kind:'error',
     badge:'Jangan pakai ません sebelum でください',
     wrong:'忘[わす]れませんでください。',
     right:'忘[わす]==れないでください==。',
     reason:'Selalu pakai **bentuk ない** (忘[わす]れない), bukan bentuk sopan ません.',
    },
   ],
  },
  writing:{
   heading:'Coba tulis dua imbauan sopan dengan V ないでください.',
   prompt:'Tulis 2 kalimat memakai V ないでください: satu aturan tempat umum dan satu ungkapan perhatian ke teman.',
   aids:[
    {ja:'忘[わす]れないでください',meaning:'jangan lupa'},
    {ja:'心配[しんぱい]しないでください',meaning:'jangan khawatir'},
    {ja:'撮[と]らないでください',meaning:'jangan memotret'},
    {ja:'入[はい]らないでください',meaning:'jangan masuk'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Kata kerja diubah ke bentuk ない dengan benar (bukan ません).',
    'Menyertakan で di antara ない dan ください (ないでください).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V (bentuk ない) + ==でください==',isJa:true},
    {key:'Arti',value:'“Tolong jangan …”'},
    {key:'Perhatian',value:'心配[しんぱい]==しないでください== · 無理[むり]==しないでください==',isJa:true},
    {key:'Wajib ada',value:'Huruf ==で== sebelum ください',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu pakai **bentuk ない + でください**—jangan pernah menulis **ないください** (tanpa で) atau **ませんでください**.',
   reminder:{ja:'ここで写真[しゃしん]を==撮[と]らないでください==。',translation:'Tolong jangan mengambil foto di sini.'},
   relatedTitle:'Pola aturan lainnya',
   related:[
    {ja:'V てください',meaning:'tolong lakukan …'},
    {ja:'V てはいけません',meaning:'tidak boleh … (larangan)'},
    {ja:'V なくてもいいです',meaning:'tidak perlu …'},
   ],
  },
  practiceLead:'Ubah kata kerja ke bentuk ない terlebih dahulu lalu tempelkan でください secara utuh.',
 },

 G084:{
  id:'G084',
  strandLabel:'Izin & Aturan · Memberi Izin',
  meaning:{
   heading:'Menyatakan izin (“boleh”) dengan V てもいいです.',
   lead:'Untuk memberi izin atau menjelaskan aturan yang diperbolehkan—seperti **“Boleh pakai pensil”** atau **“Di sini boleh memotret”**—gabungkan bentuk て dengan **もいいです** (atau **でもいいです** kalau bentuk て-nya berakhir で).',
   beforeAfter:{
    beforeLabel:'Pernyataan biasa',
    beforeText:'ここで写真[しゃしん]を撮[と]ります。',
    beforeIsJapanese:true,
    beforeSub:'Mengambil foto di sini.',
    afterLabel:'Menyatakan boleh (V てもいいです)',
    afterJa:'ここで写真[しゃしん]を==撮[と]ってもいいです==。',
    afterSub:'Di sini boleh mengambil foto.',
   },
   breakdownTitle:'Bedah kalimat · bentuk て/で + もいいです',
   tokens:[
    {ja:'ここで',role:'Tempat',literal:'di sini'},
    {ja:'写真[しゃしん]を撮[と]っ==て==',role:'Bentuk て',literal:'memotret'},
    {ja:'==もいいです==',role:'“Boleh”',literal:'juga tidak apa-apa / boleh',focus:true},
   ],
  },
  formation:{
   heading:'Tambahkan もいいです setelah bentuk て.',
   lead:'Perhatikan bunyi bersuaranya: kata kerja yang bentuk て-nya berakhir **で** (飲[の]んで, 読[よ]んで, 泳[およ]いで) otomatis menjadi **でもいいです** (**飲[の]んでもいいです** = boleh minum).',
   chainTitle:'Bentuk て → V てもいいです',
   chainKind:'transform',
   steps:[
    {form:'Bentuk て / で',label:'使[つか]って / 読[よ]んで'},
    {form:'V ==てもいいです / でもいいです==',label:'Boleh …',focus:true},
   ],
   tables:[
    {
     heading:'Contoh pemberian izin dengan てもいいです / でもいいです',
     headers:['Bentuk て','Kalimat izin','Arti'],
     rows:[
      {cells:['書[か]いて','鉛筆[えんぴつ]で==書[か]いてもいいです==。','Boleh menulis dengan pensil.'],jaCols:[0,1]},
      {cells:['帰[かえ]って','もう==帰[かえ]ってもいいです==よ。','Sudah boleh pulang kok.'],jaCols:[0,1],badge:{text:'Ramah',tone:'mint'}},
      {cells:['飲[の]んで','ここで水[みず]を==飲[の]んでもいいです==。','Di sini boleh minum air.'],jaCols:[0,1],badge:{text:'でもいい!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'テストのとき、辞書[じしょ]を使[つか]ってもいいですか。',translation:'Saat ujian, bolehkah memakai kamus?'},
    {speaker:'B',ja:'はい、紙[かみ]の辞書[じしょ]は==使[つか]ってもいいです==よ。',translation:'Ya, kamus kertas boleh dipakai kok.'},
   ],
  },
  examples:{
   heading:'Sopan dan ramah saat memberi lampu hijau atau menjelaskan aturan.',
   lead:'Menambahkan **よ** di akhir (**座[すわ]ってもいいですよ** = “Boleh duduk kok!”) membuat izin terasa jauh lebih hangat dan mengundang.',
   sentence:{
    label:'Kalimat · Aturan di ruang belajar',
    ja:'この部屋[へや]では、お水[みず]を==飲[の]んでもいいです==。',
    translation:'Di ruangan ini boleh minum air putih.',
    note:'飲[の]む → 飲[の]んで → 飲[の]んでもいいです (memakai で, bukan て).',
   },
   dialogue:{
    label:'Percakapan · Mempersilakan teman mencoba',
    turns:[
     {speaker:'A',ja:'わあ、きれいなお菓子[かし]ですね！',translation:'Wah, kuenya cantik sekali!'},
     {speaker:'B',ja:'よかったら、一[ひと]つ==食[た]べてもいいです==よ。',translation:'Kalau mau, kamu boleh makan satu kok.'},
    ],
    note:'よかったら (“kalau berkenan”) + V てもいいですよ terasa sangat ramah dan sopan.',
   },
   reading:{
    label:'Bacaan singkat · Aturan di taman kota',
    ja:'この公園[こうえん]では、芝生[しばふ]の上[うえ]で==休[やす]んでもいいです==。お弁当[べんとう]を==食[た]べてもいいです==。でも、ゴミは持[も]ち帰[かえ]ってください。',
    translation:'Di taman ini boleh beristirahat di atas rumput. Juga boleh makan bekal. Tapi tolong bawa pulang sampah Anda.',
    note:'Menjelaskan apa yang boleh dilakukan (てもいいです) lalu ditutup imbauan (てください) sangat umum di papan info Jepang.',
   },
   comparison:{
    heading:'V てもいいです (boleh) vs V なくてもいいです (tidak wajib)',
    leftLabel:'V てもいいです',
    rightLabel:'V なくてもいいです',
    rows:[
     {aspect:'Arti',left:'**Boleh** melakukan V (ada izin)',right:'**Tidak perlu / tidak wajib** melakukan V'},
     {aspect:'Bentuk dasar',left:'**Bentuk て** + もいいです',right:'**Bentuk ない** (い→く) + てもいいです'},
     {aspect:'Contoh',left:'ここへ==来[き]てもいいです==。',right:'明日[あした]は==来[こ]なくてもいいです==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Lupa で pada む・ぶ・ぬ・ぐ',
     wrong:'ここで休[やす]んてもいいです。',
     right:'ここで==休[やす]んでもいいです==。',
     reason:'Karena bentuk て dari 休[やす]む adalah 休[やす]んで, pasangkan menjadi **休[やす]んでもいいです**.',
    },
    {
     kind:'boundary',
     badge:'Jangan hilangkan も',
     wrong:'写真[しゃしん]を撮[と]っていいです。',
     right:'写真[しゃしん]を==撮[と]ってもいいです==。',
     reason:'Dalam bahasa sopan standar dan ujian N5, pertahankan **も** (**てもいいです**).',
    },
   ],
  },
  writing:{
   heading:'Coba jelaskan dua hal yang diperbolehkan dengan V てもいいです.',
   prompt:'Tulis 2 kalimat memakai V てもいいです / でもいいです tentang aturan di kelas, rumah, atau taman.',
   aids:[
    {ja:'使[つか]ってもいいです',meaning:'boleh memakai'},
    {ja:'飲[の]んでもいいです',meaning:'boleh minum'},
    {ja:'座[すわ]ってもいいです',meaning:'boleh duduk'},
    {ja:'帰[かえ]ってもいいです',meaning:'boleh pulang'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Memakai てもいいです atau でもいいです sesuai bentuk て kata kerjanya.',
    'Menyertakan partikel も secara lengkap.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V (bentuk て/で) + ==もいいです==',isJa:true},
    {key:'Arti',value:'“Boleh melakukan …” (izin)'},
    {key:'Ramah',value:'V ==てもいいですよ==',isJa:true},
    {key:'Minta izin',value:'V ==てもいいですか==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Sesuaikan **て** vs **で** dengan bentuk て aslinya (**飲[の]んでもいいです**, **泳[およ]いでもいいです**), dan jangan menghilangkan **も**.',
   reminder:{ja:'ここで写真[しゃしん]を==撮[と]ってもいいです==よ。',translation:'Di sini boleh mengambil foto kok.'},
   relatedTitle:'Pasangan izin & aturan',
   related:[
    {ja:'V てもいいですか',meaning:'bolehkah saya …?'},
    {ja:'V てはいけません',meaning:'tidak boleh …'},
    {ja:'V なくてもいいです',meaning:'tidak wajib …'},
   ],
  },
  practiceLead:'Perhatikan bentuk て/で yang tepat sebelum もいいです, dan bedakan izin (てもいい) dari ketidakhadiran kewajiban (なくてもいい).',
 },

 G085:{
  id:'G085',
  strandLabel:'Izin & Aturan · Meminta Izin',
  meaning:{
   heading:'Meminta izin dengan sopan memakai V てもいいですか.',
   lead:'Cukup tambahkan **か** di akhir V てもいいです (**V てもいいですか**) untuk bertanya **“Bolehkah saya …?”**. Ini ungkapan paling aman saat ingin duduk, memotret, meminjam barang, atau keluar sebentar.',
   beforeAfter:{
    beforeLabel:'Menyatakan izin (V てもいいです)',
    beforeText:'ここに座[すわ]ってもいいです。',
    beforeIsJapanese:true,
    beforeSub:'Boleh duduk di sini.',
    afterLabel:'Meminta izin (tambah か)',
    afterJa:'すみません、ここに==座[すわ]ってもいいですか==。',
    afterSub:'Permisi, bolehkah saya duduk di sini?',
   },
   breakdownTitle:'Bedah kalimat · tanya izin dengan てもいいですか',
   tokens:[
    {ja:'すみません、',role:'Pembuka sopan',literal:'permisi'},
    {ja:'ここに座[すわ]っ==て==',role:'Tindakan yang diminta',literal:'duduk di sini'},
    {ja:'==もいいですか==',role:'“Bolehkah?”',literal:'bolehkah?',focus:true},
   ],
  },
  formation:{
   heading:'Akhiri V てもいいです dengan か untuk meminta izin.',
   lead:'Saat mengizinkan, jawab hangat dengan **ええ、いいですよ / はい、どうぞ**. Saat menolak permintaan izin teman atau tamu, hindari menjawab mentah dengan てはいけません—gunakan penolakan halus **すみません、ちょっと…**!',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'すみません、',label:'Pembuka sopan (opsional)'},
    {form:'V (bentuk て/で)',label:'Aksi yang diinginkan'},
    {form:'==もいいですか==。',label:'“Bolehkah saya …?”',focus:true},
   ],
   workedParts:['ちょっと','窓[まど]を開[あ]けて','==もいいですか==。'],
   workedTranslation:'Bolehkah saya membuka jendela sebentar?',
   tables:[
    {
     heading:'Cara bertanya izin dan menjawabnya dengan sopan',
     headers:['Situasi','Pertanyaan','Jawaban natural'],
     rows:[
      {cells:['Mengizinkan','このペンを==借[か]りてもいいですか==。','ええ、いいですよ。どうぞ。'],jaCols:[1,2],badge:{text:'Boleh',tone:'mint'}},
      {cells:['Menolak halus','ここで写真[しゃしん]を==撮[と]ってもいいですか==。','すみません、ここはちょっと…。'],jaCols:[1,2],badge:{text:'Halus',tone:'sand'}},
      {cells:['Aturan resmi','ボールペンで==書[か]いてもいいですか==。','はい、書[か]いてもいいです。'],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'すみません、トイレに==行[い]ってもいいですか==。',translation:'Permisi, bolehkah saya ke toilet?'},
    {speaker:'B',ja:'はい、どうぞ。',translation:'Ya, silakan.'},
   ],
  },
  examples:{
   heading:'Kalimat andalan di kelas, toko, rumah teman, dan tempat wisata.',
   lead:'Di toko pakaian Jepang, ucapkan **これを着[き]てみてもいいですか** (“Boleh saya coba pakai ini?”) atau **見[み]てもいいですか** (“Boleh saya lihat?”)—staf akan langsung menyambutmu dengan ramah.',
   sentence:{
    label:'Kalimat · Di ruang kelas atau rapat',
    ja:'すみません、黒板[こくばん]の写真[しゃしん]を==撮[と]ってもいいですか==。',
    translation:'Permisi, bolehkah saya memfoto papan tulis?',
    note:'Sangat sopan dan langsung jelas izin apa yang diminta.',
   },
   dialogue:{
    label:'Percakapan · Meminta izin di kafe',
    turns:[
     {speaker:'A',ja:'すみません、この席[せき]に==座[すわ]ってもいいですか==。',translation:'Permisi, bolehkah saya duduk di kursi ini?'},
     {speaker:'B',ja:'はい、どうぞ。空[あ]いていますよ。',translation:'Ya, silakan. Kosong kok.'},
    ],
    note:'はい、どうぞ (“Ya, silakan”) adalah jawaban singkat terbaik saat mengizinkan seseorang.',
   },
   reading:{
    label:'Bacaan singkat · Berkunjung ke rumah teman',
    ja:'客[きゃく]：「すてきな部屋[へや]ですね。あ、この本[ほん]、==見[み]てもいいですか==。」\n主人[しゅじん]：「ええ、いいですよ。どうぞ。あっ、エアコンが寒[さむ]かったら、==消[け]してもいいです==よ。」',
    translation:'Tamu: “Kamar yang bagus ya. Oh, bolehkah saya melihat buku ini?”\nTuan rumah: “Ya, boleh kok. Silakan. Oh, kalau AC-nya dingin, boleh dimatikan juga ya.”',
    note:'Meminta izin dengan てもいいですか menjaga kesopanan saat bertamu.',
   },
   comparison:{
    heading:'Menolak izin: Halus (すみません、ちょっと…) vs Aturan keras (てはいけません)',
    leftLabel:'すみません、ちょっと…',
    rightLabel:'いいえ、V てはいけません',
    rows:[
     {aspect:'Nuansa',left:'**Sopan & tidak menyinggung** (dipakai sehari-hari)',right:'**Tegas / seperti atasan atau peraturan tertulis**'},
     {aspect:'Cocok untuk',left:'Teman, rekan kerja, tamu, orang asing',right:'Guru ke murid, orang tua ke anak, atau aturan resmi'},
     {aspect:'Contoh',left:'すみません、ここは==ちょっと…==',right:'いいえ、ここで==撮[と]ってはいけません==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Menolak teman dengan てはいけません terlalu keras',
     wrong:'借[か]りてはいけません。',
     right:'すみません、==ちょっと…==。',
     reason:'Menjawab teman yang ingin pinjam barang dengan てはいけません terdengar seperti memarahi—lebih halus memberi alasan singkat atau すみません、ちょっと….',
    },
    {
     kind:'boundary',
     badge:'Meminta izin bukan memakai てくださいか',
     wrong:'ここに座[すわ]ってくださいか。',
     right:'ここに==座[すわ]ってもいいですか==。',
     reason:'てください adalah meminta orang lain melakukan sesuatu, bukan meminta izin untuk dirimu sendiri—pakai **てもいいですか**.',
    },
   ],
  },
  writing:{
   heading:'Coba ajukan dua permintaan izin yang sopan.',
   prompt:'Tulis 2 pertanyaan meminta izin memakai V てもいいですか (misalnya di kelas, kafe, atau rumah teman).',
   aids:[
    {ja:'座[すわ]ってもいいですか',meaning:'bolehkah saya duduk?'},
    {ja:'借[か]りてもいいですか',meaning:'bolehkah saya pinjam?'},
    {ja:'見[み]てもいいですか',meaning:'bolehkah saya lihat?'},
    {ja:'休[やす]んでもいいですか',meaning:'bolehkah saya istirahat?'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan bentuk て/で yang tepat sebelum もいいですか.',
    'Tidak tertukar dengan てください.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Minta izin',value:'すみません、V ==てもいいですか==',isJa:true},
    {key:'Boleh',value:'ええ、いいですよ / はい、どうぞ',isJa:true},
    {key:'Tolak halus',value:'すみません、ちょっと…',isJa:true},
    {key:'Bentuk で',value:'飲[の]ん==でもいいですか== · 休[やす]ん==でもいいですか==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan menolak permintaan izin teman secara mentah dengan **てはいけません**—beri alasan singkat atau pakai **すみません、ちょっと…**.',
   reminder:{ja:'すみません、ここに==座[すわ]ってもいいですか==。',translation:'Permisi, bolehkah saya duduk di sini?'},
   relatedTitle:'Pasangan izin & aturan',
   related:[
    {ja:'V てもいいです',meaning:'boleh … (memberi izin)'},
    {ja:'V てはいけません',meaning:'tidak boleh … (larangan)'},
    {ja:'V てください',meaning:'tolong lakukan …'},
   ],
  },
  practiceLead:'Gunakan V てもいいですか / でもいいですか untuk meminta izin, dan pilih tanggapan yang pas dengan konteks kesopanannya.',
 },

 G086:{
  id:'G086',
  strandLabel:'Izin & Aturan · Larangan',
  meaning:{
   heading:'Menyatakan larangan (“tidak boleh”) dengan V てはいけません.',
   lead:'Kalau ada peraturan resmi, batas keselamatan, atau larangan mutlak—seperti **“Tidak boleh masuk ke sini”** atau **“Tidak boleh menyetir setelah minum alkohol”**—pakai **V てはいけません** (atau **ではいけません** untuk bentuk で).',
   beforeAfter:{
    beforeLabel:'Diperbolehkan (V てもいいです)',
    beforeText:'ここでたばこを吸[す]ってもいいです。',
    beforeIsJapanese:true,
    beforeSub:'Di sini boleh merokok.',
    afterLabel:'Dilarang (V てはいけません)',
    afterJa:'ここでたばこを==吸[す]ってはいけません==。',
    afterSub:'Di sini tidak boleh merokok.',
   },
   breakdownTitle:'Bedah kalimat · bentuk て/で + はいけません (は dibaca “wa”)',
   tokens:[
    {ja:'ここで',role:'Lokasi aturan',literal:'di sini'},
    {ja:'たばこを吸[す]っ==て==',role:'Bentuk て',literal:'merokok'},
    {ja:'==はいけません==',role:'Larangan tegas',literal:'tidak boleh',focus:true},
   ],
  },
  formation:{
   heading:'Tambahkan はいけません setelah bentuk て.',
   lead:'Aturan ejaannya persis seperti partikel topik: **てはいけません** ditulis dengan **は**, bukan わ! Dan untuk verba berakhiran で (飲[の]んで, 泳[およ]いで), menjadi **ではいけません**.',
   chainTitle:'Bentuk て → V てはいけません',
   chainKind:'transform',
   steps:[
    {form:'Bentuk て / で',label:'入[はい]って / 飲[の]んで'},
    {form:'V ==てはいけません / ではいけません==',label:'Tidak boleh …',focus:true},
   ],
   tables:[
    {
     heading:'Contoh larangan tegas di berbagai situasi',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {cells:['Keselamatan','お酒[さけ]を飲[の]んで、車[くるま]を==運転[うんてん]してはいけません==。','Tidak boleh menyetir setelah minum alkohol.'],jaCols:[1],badge:{text:'Aturan',tone:'sand'}},
      {cells:['Ujian','テストのとき、隣[となり]の人[ひと]を見[み]==てはいけません==。','Saat ujian tidak boleh melihat ke sebelah.'],jaCols:[1]},
      {cells:['Bentuk で','この川[かわ]で==泳[およ]いではいけません==。','Tidak boleh berenang di sungai ini.'],jaCols:[1],badge:{text:'では!',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'ここに車[くるま]を止[と]めてもいいですか。',translation:'Bolehkah saya parkir mobil di sini?'},
    {speaker:'B',ja:'いいえ、ここに==止[と]めてはいけません==。危[あぶ]ないですから。',translation:'Tidak, tidak boleh parkir di sini. Soalnya berbahaya.'},
   ],
  },
  examples:{
   heading:'Tegas dan jelas—pas untuk aturan umum, keselamatan, dan sekolah.',
   lead:'Ingat batas sosialnya: karena nadanya tegas (“dilarang / tidak boleh”), pola ini dipakai untuk **aturan objektif**, **orang tua ke anak**, atau **guru ke murid**—bukan untuk menegur atasan.',
   sentence:{
    label:'Kalimat · Peraturan kelas',
    ja:'教室[きょうしつ]でスマホを==使[つか]ってはいけません==。',
    translation:'Di ruang kelas tidak boleh memakai ponsel.',
    note:'Menyatakan aturan sekolah dengan lugas dan mudah dipahami.',
   },
   dialogue:{
    label:'Percakapan · Di rumah sakit',
    turns:[
     {speaker:'A',ja:'先生[せんせい]、今日[きょう]、運動[うんどう]してもいいですか。',translation:'Dokter, hari ini bolehkah saya berolahraga?'},
     {speaker:'B',ja:'いいえ、今日[きょう]は==運動[うんどう]してはいけません==。ゆっくり休[やす]んでください。',translation:'Tidak, hari ini tidak boleh berolahraga. Tolong istirahat yang cukup.'},
    ],
    note:'Dokter menjelaskan larangan medis secara jelas memakai V てはいけません.',
   },
   reading:{
    label:'Bacaan singkat · Aturan kolam renang',
    ja:'プールに入[はい]る前[まえ]に、シャワーを浴[あ]びてください。プールサイドを==走[はし]ってはいけません==。また、カメラを持[も]ち==込[こ]んではいけません==。',
    translation:'Sebelum masuk kolam renang, tolong bilas dengan shower. Tidak boleh berlari di tepi kolam. Selain itu, tidak boleh membawa masuk kamera.',
    note:'Perhatikan 走[はし]ってはいけません (ては) dan 持[も]ち込[こ]んではいけません (では).',
   },
   comparison:{
    heading:'V てはいけません (dilarang) vs V なくてもいいです (tidak wajib)',
    leftLabel:'V てはいけません',
    rightLabel:'V なくてもいいです',
    rows:[
     {aspect:'Arti',left:'**DILARANG** (“tidak boleh melakukan”)',right:'**BEBAS / tidak wajib** (“tidak perlu melakukan”)'},
     {aspect:'Contoh',left:'明日[あした]、==来[き]てはいけません==。',right:'明日[あした]、==来[こ]なくてもいいです==。',ja:true},
     {aspect:'Terjemahan',left:'Besok kamu DILARANG datang.',right:'Besok kamu tidak perlu datang (bebas).'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Tulis は, bukan わ',
     wrong:'ここで吸[す]ってわいけません。',
     right:'ここで==吸[す]ってはいけません==。',
     reason:'Meskipun dibaca “te wa ikemasen”, ejaannya selalu memakai **は**, bukan わ.',
    },
    {
     kind:'error',
     badge:'Lupa では pada bentuk で',
     wrong:'ここで泳[およ]いでてはいけません。',
     right:'ここで==泳[およ]いではいけません==。',
     reason:'泳[およ]ぐ bentuk て-nya sudah 泳[およ]いで, jadi langsung sambung はいけません → **泳[およ]いではいけません**.',
    },
   ],
  },
  writing:{
   heading:'Coba tulis dua peraturan penting dengan V てはいけません.',
   prompt:'Tulis 2 kalimat aturan atau larangan keselamatan memakai V てはいけません / ではいけません.',
   aids:[
    {ja:'使[つか]ってはいけません',meaning:'tidak boleh memakai'},
    {ja:'入[はい]ってはいけません',meaning:'tidak boleh masuk'},
    {ja:'飲[の]んではいけません',meaning:'tidak boleh minum'},
    {ja:'泳[およ]いではいけません',meaning:'tidak boleh berenang'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan bentuk て/で + はいけません dengan ejaan は yang tepat.',
    'Tidak tertukar maknanya dengan なくてもいいです (“tidak wajib”).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V (bentuk て/で) + ==はいけません==',isJa:true},
    {key:'Ejaan',value:'Tulis ==は==, baca “wa”',isJa:true},
    {key:'Arti',value:'“Tidak boleh / dilarang …”'},
    {key:'Kasual',value:'V ==ちゃだめ== / ==じゃだめ==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu eja dengan **は** (bukan わ), pakai **ではいけません** untuk bentuk で, dan bedakan jauh dari **なくてもいいです** (“tidak wajib”).',
   reminder:{ja:'ここでたばこを==吸[す]ってはいけません==。',translation:'Di sini tidak boleh merokok.'},
   relatedTitle:'Pasangan aturan lengkap',
   related:[
    {ja:'V ないでください',meaning:'tolong jangan (lebih halus)'},
    {ja:'V てもいいです',meaning:'boleh …'},
    {ja:'V なくてもいいです',meaning:'tidak perlu / tidak wajib'},
   ],
  },
  practiceLead:'Pastikan bentuk て/で + はいけません tepat (ejaan は) dan maknanya benar-benar larangan, bukan sekadar tidak wajib.',
 },

 G087:{
  id:'G087',
  strandLabel:'Izin & Aturan · Tidak Wajib',
  meaning:{
   heading:'Menyatakan “tidak perlu” dengan V なくてもいいです.',
   lead:'Untuk bilang **“Besok tidak perlu datang”** atau **“Tidak usah melepas sepatu”**, ambil **bentuk ない** kata kerjanya, ubah **い → く**, lalu sambung **てもいいです** → **V なくてもいいです**.',
   beforeAfter:{
    beforeLabel:'Harus dilakukan',
    beforeText:'靴[くつ]を脱[ぬ]がなければなりません。',
    beforeIsJapanese:true,
    beforeSub:'Harus melepas sepatu.',
    afterLabel:'Tidak perlu dilakukan (V なくてもいいです)',
    afterJa:'靴[くつ]を==脱[ぬ]がなくてもいいです==。',
    afterSub:'Tidak perlu melepas sepatu.',
   },
   breakdownTitle:'Bedah bentuk · “meski tidak melakukan V, tetap tidak apa-apa”',
   tokens:[
    {ja:'明日[あした]は',role:'Waktu',literal:'besok'},
    {ja:'来[こ]な==く==',role:'Bentuk ない (い → く)',literal:'tidak datang'},
    {ja:'==てもいいです==',role:'“Boleh / tidak apa-apa”',literal:'tidak perlu / tidak wajib',focus:true},
   ],
  },
  formation:{
   heading:'Ganti い pada bentuk ない menjadi くてもいいです.',
   lead:'Kabar baiknya: karena semua bentuk ない berakhir dengan huruf **い** yang sama, perubahan **ない → なくてもいいです** **100% seragam** untuk seluruh kata kerja (termasuk **しない → しなくてもいいです** dan **来[こ]ない → 来[こ]なくてもいいです**)!',
   chainTitle:'Bentuk ない → V なくてもいいです',
   chainKind:'transform',
   steps:[
    {form:'Bentuk kamus',label:'行[い]く / 払[はら]う'},
    {form:'Bentuk ない',label:'行[い]かない / 払[はら]わない'},
    {form:'V ==なくてもいいです==',label:'行[い]かなくてもいいです / 払[はら]わなくてもいいです',focus:true},
   ],
   tables:[
    {
     heading:'Contoh ubahan V なくてもいいです',
     headers:['Bentuk ない','Tidak perlu (なくてもいいです)','Arti'],
     rows:[
      {cells:['行[い]かない','行[い]か==なくてもいいです==','tidak perlu pergi'],jaCols:[0,1]},
      {cells:['急[いそ]がない','急[いそ]が==なくてもいいです==','tidak perlu terburu-buru'],jaCols:[0,1]},
      {cells:['心配[しんぱい]しない','心配[しんぱい]し==なくてもいいです==','tidak perlu khawatir'],jaCols:[0,1],badge:{text:'Ramah',tone:'mint'}},
      {cells:['来[こ]ない','来[こ]==なくてもいいです==','tidak perlu datang'],jaCols:[0,1],badge:{text:'来[こ]ない!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'明日[あした]、レポートを出[だ]さなければなりませんか。',translation:'Apakah besok saya harus mengumpulkan laporan?'},
    {speaker:'B',ja:'いいえ、明日[あした]は==出[だ]さなくてもいいです==よ。来週[らいしゅう]でいいです。',translation:'Tidak, besok tidak perlu dikumpulkan kok. Minggu depan saja boleh.'},
   ],
  },
  examples:{
   heading:'Jawaban negatif yang tepat untuk pertanyaan “Apakah harus …?”.',
   lead:'Ingat pasangan emas ini di ujian N5: kalau seseorang bertanya **“Haruskah saya melakukan V?”** (〜なければなりませんか) dan jawabannya “tidak harus”, jawabannya selalu **いいえ、V なくてもいいです**!',
   sentence:{
    label:'Kalimat · Memberi keringanan',
    ja:'日曜日[にちようび]は会社[かいしゃ]へ==行[い]かなくてもいいです==。',
    translation:'Hari Minggu tidak perlu pergi ke kantor.',
    note:'Berbeda dengan 行[い]ってはいけません (dilarang pergi)—di sini maksudnya tidak wajib.',
   },
   dialogue:{
    label:'Percakapan · Menenangkan tamu',
    turns:[
     {speaker:'A',ja:'あのう、お皿[さら]を洗[あら]いましょうか。',translation:'Anu, mau saya bantu cuci piringnya?'},
     {speaker:'B',ja:'いいえ、==洗[あら]わなくてもいいです==よ。ゆっくりしてください。',translation:'Tidak usah dicuci kok. Santai saja ya.'},
    ],
    note:'Sangat hangat untuk bilang “tidak usah repot-repot melakukan itu”.',
   },
   reading:{
    label:'Bacaan singkat · Aturan kelas percakapan',
    ja:'このクラスでは、教科書[きょうかしょ]を==買[か]わなくてもいいです==。プリントを配[くば]ります。また、難[むずか]しい漢字[かんじ]は==書[か]かなくてもいいです==。ひらがなで大丈夫[だいじょうぶ]です。',
    translation:'Di kelas ini tidak perlu membeli buku paket. Kami akan membagikan lembar materi. Selain itu, kanji yang sulit tidak perlu ditulis; dengan hiragana tidak apa-apa.',
    note:'Perhatikan 買[か]わなくてもいいです (dari 買[か]わない) dan 書[か]かなくてもいいです (dari 書[か]かない).',
   },
   comparison:{
    heading:'V なくてもいいです (“tidak perlu”) vs V てはいけません (“tidak boleh”)',
    leftLabel:'V なくてもいいです',
    rightLabel:'V てはいけません',
    rows:[
     {aspect:'Arti',left:'**Tidak wajib** (kalau mau dilakukan juga boleh)',right:'**Dilarang keras** (tidak boleh dilakukan)'},
     {aspect:'Contoh',left:'薬[くすり]を==飲[の]まなくてもいいです==。',right:'お酒[さけ]を==飲[の]んではいけません==。',ja:true},
     {aspect:'Situasi',left:'Sudah sembuh → tidak perlu minum obat lagi',right:'Sedang sakit / menyetir → dilarang minum alkohol'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan langsung tempel ない + てもいい',
     wrong:'明日[あした]は来[こ]ないてもいいです。',
     right:'明日[あした]は==来[こ]なくてもいいです==。',
     reason:'Huruf **い** pada ない wajib berubah menjadi **く** dulu sebelum てもいいです → **なくてもいいです**.',
    },
    {
     kind:'boundary',
     badge:'Jangan jawab “haruskah?” dengan てはいけません',
     wrong:'いいえ、出[だ]してはいけません。',
     right:'いいえ、==出[だ]さなくてもいいです==。',
     reason:'Jika yang dimaksud “tidak harus” (bukan “dilarang”), selalu pakai **なくてもいいです**.',
    },
   ],
  },
  writing:{
   heading:'Coba tulis dua hal yang tidak perlu dilakukan.',
   prompt:'Tulis 2 kalimat memakai V なくてもいいです tentang hal yang tidak wajib dilakukan di hari libur atau di kelas.',
   aids:[
    {ja:'行[い]かなくてもいいです',meaning:'tidak perlu pergi'},
    {ja:'買[か]わなくてもいいです',meaning:'tidak perlu beli'},
    {ja:'急[いそ]がなくてもいいです',meaning:'tidak perlu buru-buru'},
    {ja:'心配[しんぱい]しなくてもいいです',meaning:'tidak perlu khawatir'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Mengubah ない menjadi なくてもいいです (tidak menulis ないてもいい).',
    'Konteks kalimat bermakna “tidak wajib / tidak perlu”, bukan “dilarang”.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V (bentuk ない − い) + ==くてもいいです==',isJa:true},
    {key:'Rumus cepat',value:'V ==ない== → V ==なくてもいいです==',isJa:true},
    {key:'Arti',value:'“Tidak perlu / tidak wajib …”'},
    {key:'Pasangan tanya',value:'Jawab “tidak” untuk V なければなりませんか',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu ubah **ない → なくてもいいです** (bukan ないてもいい), dan jangan tertukar maknanya dengan larangan **てはいけません**.',
   reminder:{ja:'明日[あした]は会社[かいしゃ]へ==行[い]かなくてもいいです==。',translation:'Besok saya tidak perlu pergi ke kantor.'},
   relatedTitle:'Pasangan kewajiban & izin',
   related:[
    {ja:'V なければなりません',meaning:'harus … (kewajiban)'},
    {ja:'V てもいいです',meaning:'boleh … (izin)'},
    {ja:'V てはいけません',meaning:'dilarang …'},
   ],
  },
  practiceLead:'Ubah bentuk ない → なくてもいいです dengan tepat dan pastikan konteksnya adalah “tidak wajib”, bukan “dilarang”.',
 },

 G088:{
  id:'G088',
  strandLabel:'Izin & Aturan · Kewajiban',
  meaning:{
   heading:'Menyatakan keharusan (“harus”) dengan V なければなりません.',
   lead:'Untuk bilang **“Saya harus minum obat”** atau **“Besok harus bangun pagi”**, ambil **bentuk ない**, ubah **い → ければ**, lalu tutup dengan **なりません** → **V なければなりません** (secara harfiah: “kalau tidak melakukan V, tidak jadi/tidak beres”).',
   beforeAfter:{
    beforeLabel:'Rencana biasa (～ます)',
    beforeText:'明日[あした]、早[はや]く起[お]きます。',
    beforeIsJapanese:true,
    beforeSub:'Besok saya bangun pagi.',
    afterLabel:'Menyatakan kewajiban (V なければなりません)',
    afterJa:'明日[あした]、早[はや]く==起[お]きなければなりません==。',
    afterSub:'Besok saya harus bangun pagi.',
   },
   breakdownTitle:'Bedah pola · bentuk ない (い → ければ) + なりません',
   tokens:[
    {ja:'毎日[まいにち]、',role:'Frekuensi',literal:'setiap hari'},
    {ja:'薬[くすり]を飲[の]まな==ければ==',role:'“Jika tidak minum”',literal:'kalau tidak minum'},
    {ja:'==なりません==',role:'“Tidak boleh tidak”',literal:'harus',focus:true},
   ],
  },
  formation:{
   heading:'Ganti い pada bentuk ない menjadi ければなりません.',
   lead:'Sama seperti G087, karena semua bentuk ない berakhir **い**, aturannya **100% teratur**: cukup ganti **い → ければなりません**. Untuk masa lalu (“dulu/kemarin harus …”), ganti akhirannya jadi **なりませんでした**!',
   chainTitle:'Bentuk ない → V なければなりません',
   chainKind:'transform',
   steps:[
    {form:'Bentuk kamus',label:'帰[かえ]る / 勉強[べんきょう]する'},
    {form:'Bentuk ない',label:'帰[かえ]らない / 勉強[べんきょう]しない'},
    {form:'V ==なければなりません==',label:'帰[かえ]らなければなりません',focus:true},
   ],
   tables:[
    {
     heading:'Contoh V なければなりません di sekarang, lampau, & variasi lisan',
     headers:['Konteks','Contoh kalimat','Arti'],
     rows:[
      {cells:['Kewajiban sekarang','パスポートを==見[み]せなければなりません==。','Harus menunjukkan paspor.'],jaCols:[1]},
      {cells:['Kewajiban lampau','昨日[きのう]は残業[ざんぎょう]==しなければなりませんでした==。','Kemarin saya harus lembur.'],jaCols:[1],badge:{text:'Lampau',tone:'sand'}},
      {cells:['Versi lisan akrab','もう==帰[かえ]らないといけません==。','Saya sudah harus pulang nih.'],jaCols:[1],badge:{text:'Lisan',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'明日[あした]、何時[なんじ]までに==来[こ]なければなりませんか==。',translation:'Besok paling lambat jam berapa saya harus datang?'},
    {speaker:'B',ja:'八時[はちじ]半[はん]までに来[き]てください。',translation:'Tolong datang paling lambat jam 8.30.'},
   ],
  },
  examples:{
   heading:'Kunci penting untuk kewajiban pribadi, aturan kantor, dan tenggat waktu.',
   lead:'Walau bentuknya terlihat panjang, pecahlah pengucapannya menjadi dua napas ringan: **V なければ** + **なりません**—lama-kelamaan akan meluncur otomatis!',
   sentence:{
    label:'Kalimat · Aturan tenggat waktu',
    ja:'金曜日[きんようび]までにレポートを==出[だ]さなければなりません==。',
    translation:'Paling lambat hari Jumat saya harus mengumpulkan laporan.',
    note:'Sangat sering berpasangan dengan tenggat waktu **〜までに**.',
   },
   dialogue:{
    label:'Percakapan · Pamit karena ada jadwal',
    turns:[
     {speaker:'A',ja:'もう帰[かえ]るんですか。もう少[すこ]し話[はな]しましょうよ。',translation:'Sudah mau pulang? Ayo ngobrol sebentar lagi dong.'},
     {speaker:'B',ja:'すみません、六時[ろくじ]までに家[いえ]へ==帰[かえ]らなければなりません==。',translation:'Maaf, saya harus pulang ke rumah paling lambat jam enam.'},
    ],
    note:'Sangat sopan untuk berpamitan ketika terikat jadwal atau kewajiban.',
   },
   reading:{
    label:'Bacaan singkat · Menjelang ujian JLPT',
    ja:'来月[らいげつ]、日本語[にほんご]の試験[しけん]があります。毎日[まいにち]、漢字[かんじ]を十[じゅっ]個[こ]==覚[おぼ]えなければなりません==。でも、日曜日[にちようび]は少[すこ]し休[やす]みたいです。',
    translation:'Bulan depan ada ujian bahasa Jepang. Setiap hari saya harus menghafal sepuluh kanji. Tapi hari Minggu saya ingin istirahat sebentar.',
    note:'覚[おぼ]える (Kel. 2) → 覚[おぼ]えない → 覚[おぼ]えなければなりません.',
   },
   comparison:{
    heading:'V なければなりません (“harus”) vs V なくてもいいです (“tidak perlu”)',
    leftLabel:'V なければなりません',
    rightLabel:'V なくてもいいです',
    rows:[
     {aspect:'Arti',left:'**Wajib / harus** melakukan V',right:'**Tidak wajib / tidak perlu** melakukan V'},
     {aspect:'Perubahan dari ない',left:'ない → **なければなりません**',right:'ない → **なくてもいいです**'},
     {aspect:'Contoh',left:'薬[くすり]を==飲[の]まなければなりません==。',right:'薬[くすり]を==飲[の]まなくてもいいです==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan lupa ubah い → ければ',
     wrong:'明日[あした]、行[い]かないなりません。',
     right:'明日[あした]、==行[い]かなければなりません==。',
     reason:'Wajib mengubah huruf い di ujung ない menjadi **ければ** sebelum なりません (**なければなりません**).',
    },
    {
     kind:'boundary',
     badge:'Bentuk lampaunya adalah なりませんでした',
     wrong:'行[い]かなければなりました。',
     right:'==行[い]かなければなりませんでした==。',
     reason:'Karena なりません adalah bentuk negatif, lampaunya adalah **なりませんでした** (bukan なりました).',
    },
   ],
  },
  writing:{
   heading:'Coba tulis dua kewajibanmu minggu ini dengan V なければなりません.',
   prompt:'Tulis 2 kalimat memakai V なければなりません tentang hal yang harus kamu lakukan hari ini atau minggu ini.',
   aids:[
    {ja:'勉強[べんきょう]しなければなりません',meaning:'harus belajar'},
    {ja:'帰[かえ]らなければなりません',meaning:'harus pulang'},
    {ja:'出[だ]さなければなりません',meaning:'harus mengumpulkan'},
    {ja:'〜までに',meaning:'paling lambat …'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Mengubah bentuk ない menjadi なければなりません secara utuh.',
    'Jika memakai bentuk lampau, menutupnya dengan なりませんでした.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V (bentuk ない − い) + ==ければなりません==',isJa:true},
    {key:'Lampau',value:'V ==なければなりませんでした==',isJa:true},
    {key:'Lisan ringan',value:'V ==ないといけません== / ==なきゃ==',isJa:true},
    {key:'Jawab “tidak harus”',value:'いいえ、V ==なくてもいいです==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan lupa **ければ** sebelum なりません, dan ingat bentuk lampaunya adalah **なりませんでした** (bukan なりました).',
   reminder:{ja:'毎日[まいにち]、薬[くすり]を==飲[の]まなければなりません==。',translation:'Setiap hari saya harus minum obat.'},
   relatedTitle:'Empat serangkai aturan Unit 13',
   related:[
    {ja:'V なくてもいいです',meaning:'tidak perlu / tidak wajib'},
    {ja:'V てはいけません',meaning:'dilarang / tidak boleh'},
    {ja:'V てもいいです',meaning:'boleh (izin)'},
   ],
  },
  practiceLead:'Bentuklah dari bentuk ない → なければなりません (lampau: なりませんでした), dan jawab negatif dengan なくてもいいです.',
 },
};
