export default {
 G075:{
  id:'G075',
  strandLabel:'Bentuk Kata Kerja & Sintaksis',
  meaning:{
   heading:'“Koma” serbaguna untuk menyambung kata kerja.',
   lead:'Bentuk て tidak dipakai untuk menutup kalimat sendirian, melainkan mengubah kata kerja agar bisa **disambung ke kegiatan berikutnya**—sekaligus jadi fondasi pola penting seperti **〜てください** (tolong) dan **〜てもいい** (boleh).',
   beforeAfter:{
    beforeLabel:'Sebelum · 2 kalimat terputus',
    beforeText:'本[ほん]を買[か]います。家[いえ]へ帰[かえ]ります。',
    beforeIsJapanese:true,
    beforeSub:'Saya beli buku. Saya pulang ke rumah.',
    afterLabel:'Sesudah · Disambung bentuk て',
    afterJa:'本[ほん]を買[か]==って==、家[いえ]へ帰[かえ]ります。',
    afterSub:'Saya beli buku, lalu pulang ke rumah.',
   },
   breakdownTitle:'Bedah peran kalimat',
   tokens:[
    {ja:'本[ほん]を',role:'Objek aksi 1',literal:'buku'},
    {ja:'買[か]って、',role:'Aksi 1 · Bentuk て',literal:'beli, lalu…',focus:true},
    {ja:'家[いえ]へ帰[かえ]ります。',role:'Aksi 2 · Penutup',literal:'pulang ke rumah'},
   ],
  },
  formation:{
   heading:'Ubah huruf terakhirnya sesuai grup kata kerja.',
   lead:'Pola Grup 1 memang butuh sedikit hafalan di awal, tapi **sangat sepadan**—aturan bunyi yang persis sama nanti kamu pakai lagi untuk bentuk lampau た.',
   chainTitle:'Contoh alur perubahan (Grup 1 · akhiran く)',
   chainKind:'transform',
   steps:[
    {form:'書[か]==く==',label:'Bentuk kamus'},
    {form:'書[か] + ==いて==',label:'Ganti く → いて'},
    {form:'書[か]いて',label:'Bentuk て',focus:true},
   ],
   tables:[
    {
     heading:'Tabel aturan perubahan bentuk て',
     headers:['Grup','Aturan perubahan','Bentuk kamus','Bentuk て'],
     rows:[
      {cells:['Grup 1','う・つ・る → ==って==','買[か]う・待[ま]つ・取[と]る','買[か]==って==・待[ま]==って==・取[と]==って=='],jaCols:[1,2,3]},
      {cells:['Grup 1','む・ぶ・ぬ → ==んで==','読[よ]む・遊[あそ]ぶ・死[し]ぬ','読[よ]==んで==・遊[あそ]==んで==・死[し]==んで=='],jaCols:[1,2,3]},
      {cells:['Grup 1','く→==いて== ／ ぐ→==いで==','書[か]く・泳[およ]ぐ','書[か]==いて==・泳[およ]==いで=='],jaCols:[1,2,3]},
      {cells:['Grup 1','す → ==して==','話[はな]す','話[はな]==して=='],jaCols:[1,2,3]},
      {cells:['Pengecualian','行[い]く → ==って==','行[い]く','行[い]==って=='],jaCols:[1,2,3],badge:{text:'Pengecualian',tone:'sand'}},
      {cells:['Grup 2','る → ==て==','食[た]べる・見[み]る','食[た]べ==て==・見[み]==て=='],jaCols:[1,2,3]},
      {cells:['Grup 3','Tidak beraturan','する・来[く]る','==して==・==来[き]て=='],jaCols:[2,3]},
     ],
    },
   ],
  },
  examples:{
   heading:'Lihat bentuk て di kalimat nyata & jebakan yang sering terjadi.',
   lead:'Perhatikan bagaimana bentuk て membuat kalimat permintaan maupun cerita berurutan mengalir dengan halus.',
   sentence:{
    label:'Kalimat · Permintaan sopan',
    ja:'ここに名前[なまえ]を書[か]==いて==ください。',
    translation:'Tolong tulis namamu di sini.',
    note:'書[か]く (Grup 1 akhiran く) berubah jadi 書[か]いて sebelum ください.',
   },
   dialogue:{
    label:'Percakapan · Meminta menunggu',
    turns:[
     {speaker:'A',ja:'ちょっと待[ま]==って==ください。',translation:'Tolong tunggu sebentar, ya.'},
     {speaker:'B',ja:'はい、分[わ]かりました。',translation:'Baik, mengerti.'},
    ],
    note:'待[ま]つ berakhiran つ, jadi langsung berubah menjadi 待[ま]って.',
   },
   reading:{
    label:'Bacaan singkat · Rutinitas pagi',
    ja:'朝[あさ]ごはんを食[た]べ==て==、コーヒーを飲[の]==んで==、会社[かいしゃ]へ行[い]きます。',
    translation:'Saya sarapan, minum kopi, lalu berangkat ke kantor.',
    note:'食[た]べる (Grup 2 → 食[た]べて) dan 飲[の]む (Grup 1 む → 飲[の]んで) tinggal dirangkai berurutan.',
   },
   comparison:{
    heading:'Hati-hati membedakan · Grup 1 akhiran る vs Grup 2',
    leftLabel:'Grup 1 (る → って)',
    rightLabel:'Grup 2 (る → て)',
    rows:[
     {aspect:'Contoh kamus',left:'帰[かえ]る・取[と]る・作[つく]る',right:'食[た]べる・見[み]る・寝[ね]る',ja:true},
     {aspect:'Bentuk て',left:'帰[かえ]==って==・取[と]==って==・作[つく]==って==',right:'食[た]べ==て==・見[み]==て==・寝[ね]==て==',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Pengecualian paling sering salah',
     wrong:'駅[えき]へ行[い]いてください。',
     right:'駅[えき]へ行[い]==って==ください。',
     reason:'Meski berakhiran く, **行[い]く adalah pengecualian wajib**: bentuk て-nya **行[い]って**, bukan いいて.',
    },
    {
     kind:'boundary',
     badge:'Grup 1 yang menyamar seperti Grup 2',
     wrong:'家[いえ]へ帰[かえ]てください。',
     right:'家[いえ]へ帰[かえ]==って==ください。',
     reason:'**帰[かえ]る** (pulang) masuk Grup 1, bukan Grup 2—jadi wajib pakai っ kecil (**帰[かえ]って**).',
    },
   ],
  },
  writing:{
   heading:'Sekarang giliranmu coba ubah & buat kalimat.',
   prompt:'Buat 1 kalimat permintaan dengan 〜てください atau sambung 2 kegiatan memakai bentuk て.',
   aids:[
    {ja:'読[よ]む → 読[よ]==んで==',meaning:'membaca'},
    {ja:'見[み]る → 見[み]==て==',meaning:'melihat'},
    {ja:'行[い]く → 行[い]==って==',meaning:'pergi'},
    {ja:'ください',meaning:'tolong'},
   ],
   placeholder:'Contoh: 本を読んで、寝ます…',
   rubric:[
    'Akhiran bentuk て sudah pas dengan grup kata kerjanya.',
    'Kalau pakai 行[い]く atau 帰[かえ]る, sudah pakai っ kecil (行[い]って / 帰[かえ]って).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Grup 1',value:'う・つ・る → ==って==',isJa:true},
    {key:'Grup 1',value:'む・ぶ・ぬ → ==んで==',isJa:true},
    {key:'Grup 1',value:'く→==いて== / ぐ→==いで== / す→==して==',isJa:true},
    {key:'Grup 2',value:'る → ==て==',isJa:true},
    {key:'Grup 3',value:'する→==して== · 来[く]る→==来[き]て==',isJa:true},
   ],
   exceptionTitle:'Pengecualian wajib',
   exceptionBody:'**行[い]く → 行[い]って** (bukan いいて) · **帰[かえ]る → 帰[かえ]って** (Grup 1).',
   reminder:{ja:'ここに名前[なまえ]を書[か]==いて==ください。',translation:'Tolong tulis namamu di sini.'},
   relatedTitle:'Pola lanjutan yang memakai Vて',
   related:[
    {ja:'Vてください',meaning:'tolong'},
    {ja:'Vてもいい',meaning:'boleh'},
    {ja:'Vています',meaning:'sedang'},
    {ja:'Vてから',meaning:'setelah'},
   ],
  },
  practiceLead:'Tentukan dulu grup dan bunyi akhiran kata kerjanya sebelum memilih atau menuliskan bentuk て.',
 },

 G076:{
  id:'G076',
  strandLabel:'Urutan Aksi · Rangkaian Vて',
  meaning:{
   heading:'Merangkai dua atau lebih kegiatan berurutan dalam satu kalimat.',
   lead:'Daripada memotong cerita jadi kalimat pendek yang kaku, sambungkan rangkaian kegiatanmu dengan **V₁て、V₂ます**! Kala seluruh kalimat (sekarang, lampau, atau ajakan) cukup ditentukan oleh **kata kerja terakhir**.',
   beforeAfter:{
    beforeLabel:'Terputus jadi dua kalimat',
    beforeText:'公園[こうえん]へ行[い]きました。写真[しゃしん]を撮[と]りました。',
    beforeIsJapanese:true,
    beforeSub:'Saya pergi ke taman. Saya mengambil foto.',
    afterLabel:'Mengalir dalam satu kalimat',
    afterJa:'公園[こうえん]へ==行[い]って==、写真[しゃしん]を撮[と]りました。',
    afterSub:'Saya pergi ke taman, lalu mengambil foto.',
   },
   breakdownTitle:'Bedah kalimat · aksi urut waktu, kala ada di ujung kalimat',
   tokens:[
    {ja:'公園[こうえん]へ==行[い]って==、',role:'Aksi 1 (bentuk て)',literal:'pergi ke taman, lalu…',focus:true},
    {ja:'写真[しゃしん]を撮[と]りました',role:'Aksi 2 (penentu kala)',literal:'mengambil foto (lampau)'},
   ],
  },
  formation:{
   heading:'Ubah semua aksi awal ke bentuk て, lalu tutup dengan satu kata kerja final.',
   lead:'Kamu bisa menyambung dua atau tiga kegiatan berurutan (**V₁て、V₂て、V₃ます**). Ingat: bentuk て sendiri **tidak punya kala**—kalau penutupnya ました, otomatis semua aksi sebelumnya ikut bermakna lampau.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'V₁ (bentuk て)、',label:'Aksi 1',focus:true},
    {form:'(V₂ bentuk て、)',label:'Aksi 2 (opsional)'},
    {form:'V akhir',label:'Aksi terakhir + kala'},
   ],
   workedParts:['朝[あさ]起[お]==きて==、','顔[かお]を洗[あら]==って==、','朝[あさ]ごはんを食[た]べます。'],
   workedTranslation:'Pagi saya bangun, cuci muka, lalu sarapan.',
   tables:[
    {
     heading:'Rangkaian Vて dengan berbagai kala penutup',
     headers:['Kala penutup','Contoh kalimat','Arti'],
     rows:[
      {cells:['Rutinitas (ます)','シャワーを浴[あ]==びて==、寝[ね]ます。','Mandi shower, lalu tidur.'],jaCols:[1]},
      {cells:['Lampau (ました)','渋谷[しぶや]へ==行[い]って==、映画[えいが]を見[み]ました。','Pergi ke Shibuya, lalu menonton film.'],jaCols:[1],badge:{text:'Lampau',tone:'mint'}},
      {cells:['Ajakan (ましょう)','カフェに==入[はい]って==、少[すこ]し話[はな]しましょう。','Ayo masuk kafe lalu ngobrol sebentar.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'昨日[きのう]、何[なに]をしましたか。',translation:'Kemarin kamu ngapain saja?'},
    {speaker:'B',ja:'図書館[としょかん]へ==行[い]って==、本[ほん]を借[か]りました。',translation:'Saya pergi ke perpustakaan lalu meminjam buku.'},
   ],
  },
  examples:{
   heading:'Urutan kejadiannya harus persis sesuai urutan waktu nyata.',
   lead:'Pola **V₁て、V₂** sangat bagus untuk menjelaskan rute jalan, resep sederhana, atau rangkaian kegiatan seharian—cukup jaga maksimal 2–3 kata kerja per kalimat agar enak dibaca.',
   sentence:{
    label:'Kalimat · Memberi petunjuk jalan',
    ja:'この道[みち]をまっすぐ==行[い]って==、右[みぎ]へ曲[ま]がってください。',
    translation:'Jalan lurus di jalan ini, lalu belok ke kanan.',
    note:'Sangat umum untuk petunjuk arah: aksi 1 (行[い]って) → aksi 2 (曲[ま]がってください).',
   },
   dialogue:{
    label:'Percakapan · Cerita pulang kerja',
    turns:[
     {speaker:'A',ja:'毎日[まいにち]、仕事[しごと]のあと何[なに]をしますか。',translation:'Setiap hari sepulang kerja kamu ngapain?'},
     {speaker:'B',ja:'スーパーで野菜[やさい]を==買[か]って==、うちへ==帰[かえ]って==、料理[りょうり]をします。',translation:'Saya beli sayur di supermarket, pulang ke rumah, lalu masak.'},
    ],
    note:'Semua tiga kegiatan mengalir berurutan sesuai waktu terjadinya.',
   },
   reading:{
    label:'Bacaan singkat · Sabtu sore bersama teman',
    ja:'土曜日[どようび]、駅[えき]で友達[ともだち]に==会[あ]って==、一緒[いっしょ]にランチを食[た]べました。それから、公園[こうえん]を==散歩[さんぽ]して==、カフェでコーヒーを飲[の]みました。',
    translation:'Hari Sabtu saya bertemu teman di stasiun lalu makan siang bersama. Setelah itu, kami jalan-jalan di taman lalu minum kopi di kafe.',
    note:'Memecah cerita panjang memakai それから (“setelah itu”) membuatnya jauh lebih enak dibaca daripada menumpuk 5 bentuk て.',
   },
   comparison:{
    heading:'V₁て、V₂ (rangkaian alami) vs V₁てから、V₂ (menekankan “selesai dulu”)',
    leftLabel:'V₁て、V₂',
    rightLabel:'V₁てから、V₂',
    rows:[
     {aspect:'Fokus',left:'Mengurutkan kegiatan secara **ringan & mengalir**',right:'Menekankan **V₁ harus beres dulu** baru V₂'},
     {aspect:'Batas sambung',left:'Bisa menyambung 2–3 aksi sekaligus',right:'Biasanya hanya dipakai **sekali** per kalimat'},
     {aspect:'Contoh',left:'手[て]を==洗[あら]って==、食[た]べます。',right:'手[て]を==洗[あら]ってから==、食[た]べます。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai ました di tengah kalimat',
     wrong:'家[いえ]に帰[かえ]りました、寝[ね]ます。',
     right:'家[いえ]に==帰[かえ]って==、寝[ね]ます。',
     reason:'Untuk menyambung dua kegiatan berurutan dalam satu kalimat, kata kerja pertama wajib memakai **bentuk て**, bukan ました.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai と untuk menyambung kata kerja',
     wrong:'ご飯[はん]を食[た]べると寝[ね]ます。',
     right:'ご飯[はん]を==食[た]べて==、寝[ね]ます。',
     reason:'と tidak berarti “lalu” di antara kata kerja—untuk merangkai kegiatan, gunakan **bentuk て**.',
    },
   ],
  },
  writing:{
   heading:'Coba rangkai dua atau tiga kegiatan harianmu.',
   prompt:'Tulis 2 kalimat memakai V₁て、V₂ます/ました tentang rutinitas pagi atau kegiatanmu kemarin.',
   aids:[
    {ja:'起[お]きて',meaning:'bangun, lalu'},
    {ja:'行[い]って',meaning:'pergi, lalu'},
    {ja:'買[か]って',meaning:'membeli, lalu'},
    {ja:'帰[かえ]って',meaning:'pulang, lalu'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Kata kerja awal dalam bentuk て, dan kala kalimat diletakkan pada kata kerja terakhir.',
    'Urutan kata kerja sesuai dengan urutan waktu kejadian.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V₁==て==、V₂ます / ました / ましょう',isJa:true},
    {key:'Urutan',value:'Aksi 1 terjadi dulu → aksi 2'},
    {key:'Penentu kala',value:'Hanya kata kerja paling belakang'},
    {key:'Tips gaya',value:'Batasi 2–3 aksi per kalimat agar rapi'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan menyambung kata kerja dengan **と** atau menaruh **ました** di tengah kalimat—selalu pakai **bentuk て**.',
   reminder:{ja:'公園[こうえん]へ==行[い]って==、写真[しゃしん]を撮[と]りました。',translation:'Saya pergi ke taman, lalu mengambil foto.'},
   relatedTitle:'Pola rangkaian lainnya',
   related:[
    {ja:'V てから',meaning:'setelah selesai V₁, baru V₂'},
    {ja:'V たり、V たりする',meaning:'contoh kegiatan (tidak harus urut)'},
    {ja:'それから',meaning:'setelah itu (awal kalimat baru)'},
   ],
  },
  practiceLead:'Pastikan aksi pertama berubah ke bentuk て yang benar dan kala kalimat hanya diletakkan pada kata kerja terakhir.',
 },

 G077:{
  id:'G077',
  strandLabel:'Urutan Waktu · Setelah Selesai',
  meaning:{
   heading:'Menunjukkan urutan “setelah V₁ selesai, baru V₂” dengan V₁てから.',
   lead:'Tambahkan **から** tepat di belakang bentuk て (**V₁てから、V₂**) saat kamu ingin menegaskan urutan syarat waktu: **selesaikan V₁ dulu**, baru setelah itu lakukan V₂.',
   beforeAfter:{
    beforeLabel:'Sambungan biasa (Vて、)',
    beforeText:'宿題[しゅくだい]をして、ゲームをします。',
    beforeIsJapanese:true,
    beforeSub:'Saya mengerjakan PR lalu main game.',
    afterLabel:'Menekankan “beres dulu” (Vてから)',
    afterJa:'宿題[しゅくだい]を==してから==、ゲームをします。',
    afterSub:'Setelah selesai mengerjakan PR, baru saya main game.',
   },
   breakdownTitle:'Bedah kalimat · V₁ selesai tuntas, baru lanjut V₂',
   tokens:[
    {ja:'宿題[しゅくだい]を==して==',role:'Aksi syarat (bentuk て)',literal:'mengerjakan PR'},
    {ja:'==から==、',role:'“Setelah …”',literal:'sesudah selesai',focus:true},
    {ja:'ゲームをします',role:'Aksi berikutnya',literal:'bermain game'},
   ],
  },
  formation:{
   heading:'Tambahkan から tepat setelah bentuk て.',
   lead:'Sama seperti Vて, kala kalimat (sekarang, lampau, perintah) hanya diletakkan pada kata kerja terakhir. Jangan memakai **てから** berulang-ulang dalam satu kalimat.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'V₁ (bentuk て)',label:'Aksi yang harus beres dulu'},
    {form:'==から==、',label:'“Setelah …”',focus:true},
    {form:'V₂',label:'Aksi sesudahnya'},
   ],
   workedParts:['仕事[しごと]が終[お]わって','==から==、','友達[ともだち]と飲[の]みに行[い]きます。'],
   workedTranslation:'Setelah pekerjaan selesai, saya pergi minum bersama teman.',
   tables:[
    {
     heading:'Pemakaian alami Vてから dalam kehidupan sehari-hari',
     headers:['Konteks','Contoh kalimat','Arti'],
     rows:[
      {cells:['Aturan / instruksi','手[て]を==洗[あら]ってから==、料理[りょうり]してください。','Setelah mencuci tangan, silakan memasak.'],jaCols:[1],badge:{text:'Instruksi',tone:'mint'}},
      {cells:['Rencana kerja','昼[ひる]ごはんを==食[た]べてから==、会議[かいぎ]を始[はじ]めます。','Setelah makan siang, kita mulai rapat.'],jaCols:[1]},
      {cells:['Cerita lampau','日本[にほん]へ==来[き]てから==、毎日[まいにち]が楽[たの]しいです。','Sejak datang ke Jepang, setiap hari menyenangkan.'],jaCols:[1],badge:{text:'Sejak…',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'いつ掃除[そうじ]をしますか。',translation:'Kapan kamu bersih-bersih?'},
    {speaker:'B',ja:'朝[あさ]ごはんを==食[た]べてから==、掃除[そうじ]をします。',translation:'Setelah makan sarapan, baru saya bersih-bersih.'},
   ],
  },
  examples:{
   heading:'Sangat jelas untuk instruksi, aturan rumah, dan rencana bertahap.',
   lead:'Tambahan menarik: jika diikuti keadaan yang masih berlangsung sampai sekarang, **Vてから** juga bisa bermakna **“sejak …”** (**日本[にほん]へ来[き]てから、二年[にねん]になります** = sejak datang ke Jepang, sudah 2 tahun).',
   sentence:{
    label:'Kalimat · Rencana setelah kelas',
    ja:'授業[じゅぎょう]が==終[お]わってから==、図書館[としょかん]へ行[い]きます。',
    translation:'Setelah kelas selesai, saya pergi ke perpustakaan.',
    note:'Menegaskan bahwa pergi ke perpustakaan baru dilakukan sesudah kelas usai.',
   },
   dialogue:{
    label:'Percakapan · Mengatur waktu berangkat',
    turns:[
     {speaker:'A',ja:'もう出[で]かけましょうか。',translation:'Ayo berangkat sekarang?'},
     {speaker:'B',ja:'ちょっと待[ま]って。天気予報[てんきよほう]を==見[み]てから==、出[で]かけましょう。',translation:'Tunggu sebentar. Setelah cek prakiraan cuaca, baru kita berangkat.'},
    ],
    note:'Vてから membuat alasan menunda sebentar terdengar logis dan rapi.',
   },
   reading:{
    label:'Bacaan singkat · Pesan ibu sebelum anak bermain',
    ja:'うちへ==帰[かえ]ってから==、まず手[て]を洗[あら]ってください。宿題[しゅくだい]を==終[お]わらせてから==、テレビを見[み]てもいいですよ。',
    translation:'Setelah pulang ke rumah, pertama-tama tolong cuci tangan. Setelah menyelesaikan PR, baru kamu boleh menonton TV ya.',
    note:'Di sini Vてから sangat pas untuk memberi aturan berurutan yang jelas.',
   },
   comparison:{
    heading:'Vてから (setelah selesai) vs Vる前[まえ]に (sebelum)',
    leftLabel:'V₁てから、V₂',
    rightLabel:'V₁る前[まえ]に、V₂',
    rows:[
     {aspect:'Bentuk V₁',left:'**Bentuk て** (食[た]べてから)',right:'**Bentuk kamus** (食[た]べる前[まえ]に)',ja:true},
     {aspect:'Urutan waktu',left:'**V₁ dulu**, baru V₂',right:'**V₂ dulu**, baru V₁'},
     {aspect:'Makna',left:'“Setelah V₁, barulah V₂”',right:'“Sebelum V₁, lakukan V₂”'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai bentuk た sebelum から (untuk “setelah”)',
     wrong:'ご飯[はん]を食[た]べたから、出[で]かけます。',
     right:'ご飯[はん]を==食[た]べてから==、出[で]かけます。',
     reason:'Vた + から berarti “karena sudah makan”, bukan “setelah makan”! Untuk urutan waktu “setelah”, wajib **Vてから**.',
    },
    {
     kind:'boundary',
     badge:'Jangan tumpuk てから berkali-kali',
     wrong:'帰[かえ]ってから洗[あら]ってから寝[ね]ます。',
     right:'帰[かえ]==って==、洗[あら]==ってから==寝[ね]ます。',
     reason:'Gunakan **てから** maksimal **satu kali** per kalimat; aksi lainnya cukup sambung memakai bentuk て biasa.',
    },
   ],
  },
  writing:{
   heading:'Coba buat aturan atau rencana bertahap dengan Vてから.',
   prompt:'Tulis 2 kalimat memakai Vてから tentang kebiasaanmu setelah pulang kerja/sekolah atau setelah makan.',
   aids:[
    {ja:'帰[かえ]ってから',meaning:'setelah pulang'},
    {ja:'食[た]べてから',meaning:'setelah makan'},
    {ja:'終[お]わってから',meaning:'setelah selesai'},
    {ja:'勉強[べんきょう]します',meaning:'belajar'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan bentuk て (bukan bentuk た atau kamus) tepat sebelum から.',
    'Memakai てから sekali saja per kalimat.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V₁==てから==、V₂',isJa:true},
    {key:'Arti 1',value:'“Setelah selesai V₁, barulah V₂”'},
    {key:'Arti 2',value:'“Sejak V₁ …” (dengan keadaan sekarang)'},
    {key:'Bedakan',value:'V==た==から = “karena sudah…” (bukan setelah!)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan tertukar **Vてから** (“setelah”) dengan **Vたから** (“karena sudah”), dan gunakan **てから** cukup sekali dalam satu kalimat.',
   reminder:{ja:'宿題[しゅくだい]を==してから==、ゲームをします。',translation:'Setelah mengerjakan PR, saya main game.'},
   relatedTitle:'Pola urutan waktu lainnya',
   related:[
    {ja:'V る前[まえ]に',meaning:'sebelum melakukan V'},
    {ja:'V て、V ます',meaning:'rangkaian biasa'},
    {ja:'V た後[あと]で',meaning:'sesudah V (alternatif)'},
   ],
  },
  practiceLead:'Pastikan kata kerja pertama dalam bentuk て sebelum から, dan bedakan maknanya dari Vたから (“karena”).',
 },

 G078:{
  id:'G078',
  strandLabel:'Pola Kata Kerja · Contoh Kegiatan',
  meaning:{
   heading:'Menyebutkan beberapa contoh kegiatan dengan Vたり、Vたりします.',
   lead:'Kalau ditanya **“Akhir pekan ngapain aja?”** dan kamu mau menyebut dua contoh kegiatan santai (tanpa harus urut waktu, dan masih ada kegiatan lain), pakai **V₁たり、V₂たりします**—seperti versi kata kerja dari partikel や…など!',
   beforeAfter:{
    beforeLabel:'Terikat urutan waktu (Vて、)',
    beforeText:'本[ほん]を読[よ]んで、音楽[おんがく]を聞[き]きます。',
    beforeIsJapanese:true,
    beforeSub:'Baca buku dulu, baru sesudahnya dengar musik.',
    afterLabel:'Memberi contoh santai (Vたり、Vたりします)',
    afterJa:'本[ほん]を==読[よ]んだり==、音楽[おんがく]を==聞[き]いたりします==。',
    afterSub:'Saya melakukan hal seperti membaca buku, mendengarkan musik, dan lain-lain.',
   },
   breakdownTitle:'Bedah kalimat · bentuk た + り, lalu tutup dengan します',
   tokens:[
    {ja:'本[ほん]を==読[よ]んだり==、',role:'Contoh kegiatan 1',literal:'membaca buku…',focus:true},
    {ja:'音楽[おんがく]を==聞[き]いたり==',role:'Contoh kegiatan 2',literal:'mendengar musik…',focus:true},
    {ja:'==します==',role:'Penutup (penentu kala)',literal:'melakukan (dll.)',focus:true},
   ],
  },
  formation:{
   heading:'Ambil bentuk た, tambah り, lalu akhiri dengan します.',
   lead:'Ada dua hal yang paling sering bikin salah: (1) kalau bentuk た-nya berakhir **だ** (飲[の]んだ, 読[よ]んだ), jadinya **だり** (**飲[の]んだり**, **読[よ]んだり**); (2) **jangan pernah lupa menutup dengan します/しました** di paling belakang!',
   chainTitle:'Bentuk た → bentuk たり',
   chainKind:'transform',
   steps:[
    {form:'Bentuk た',label:'食[た]べた / 読[よ]んだ'},
    {form:'Tambah り',label:'食[た]べ==たり== / 読[よ]ん==だり=='},
    {form:'V₁==たり==、V₂==たりします==',label:'Tutup wajib dengan します',focus:true},
   ],
   tables:[
    {
     heading:'Contoh ubahan た/だ → たり/だり & berbagai penutup します',
     headers:['Bentuk た','Bentuk たり','Contoh kalimat'],
     rows:[
      {cells:['見[み]た・買[か]った','見[み]==たり==・買[か]っ==たり==','映画[えいが]を見[み]==たり==、買[か]い物[もの]をし==たりしました==。'],jaCols:[0,1,2]},
      {cells:['読[よ]んだ・遊[あそ]んだ','読[よ]ん==だり==・遊[あそ]ん==だり==','本[ほん]を読[よ]ん==だり==、公園[こうえん]で遊[あそ]ん==だりします==。'],jaCols:[0,1,2],badge:{text:'Pakai だり!',tone:'sand'}},
      {cells:['Penutup keinginan','… ==たりしたいです==','京都[きょうと]でお寺[てら]を見[み]==たり==、抹茶[まっちゃ]を飲[の]ん==だりしたいです==。'],jaCols:[1,2],badge:{text:'Ingin',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'休[やす]みの日[ひ]はいつも何[なに]をしますか。',translation:'Di hari libur biasanya kamu ngapain saja?'},
    {speaker:'B',ja:'掃除[そうじ]をし==たり==、洗濯[せんたく]をし==たりします==。',translation:'Saya beberes, nyuci baju, dan semacamnya.'},
   ],
  },
  examples:{
   heading:'Sangat natural untuk cerita liburan, hobi, dan cuaca yang berubah-ubah.',
   lead:'Semua perubahan kala (lampau **しました**, ingin **したいです**, ajakan **しましょう**) cukup ditaruh di **します** paling belakang—bagian **たり** di depan tetap tidak berubah!',
   sentence:{
    label:'Kalimat · Rencana liburan',
    ja:'夏休[なつやす]みは海[うみ]で泳[およ]==いだり==、山[やま]に登[のぼ]==ったりしたいです==。',
    translation:'Libur musim panas saya ingin melakukan hal seperti berenang di laut dan mendaki gunung.',
    note:'Perhatikan 泳[およ]ぐ → 泳[およ]いだ → 泳[およ]いだり (dengan だり).',
   },
   dialogue:{
    label:'Percakapan · Cerita akhir pekan kemarin',
    turns:[
     {speaker:'A',ja:'週末[しゅうまつ]は何[なに]をしましたか。',translation:'Akhir pekan kemarin ngapain aja?'},
     {speaker:'B',ja:'友達[ともだち]とカフェで話[はな]==したり==、買[か]い物[もの]を==したりしました==。',translation:'Ngobrol di kafe bareng teman, belanja, dan lain-lain.'},
    ],
    note:'Karena kejadiannya kemarin, penutupnya menjadi しました (bukan します).',
   },
   reading:{
    label:'Bacaan singkat · Libur tahun baru di rumah',
    ja:'お正月[しょうがつ]は家族[かぞく]とゆっくり過[す]ごしました。おいしい料理[りょうり]を食[た]べ==たり==、テレビを見[み]==たり==、トランプをし==たりしました==。とても楽[たの]しかったです。',
    translation:'Saat Tahun Baru saya bersantai bersama keluarga. Kami makan masakan enak, menonton TV, main kartu, dan sebagainya. Sangat menyenangkan.',
    note:'Kamu boleh menyebut 2 atau 3 contoh kegiatan dengan たり lalu menutupnya sekali dengan しました.',
   },
   comparison:{
    heading:'Vたり、Vたりします vs Vて、Vます',
    leftLabel:'V₁たり、V₂たりします',
    rightLabel:'V₁て、V₂ます',
    rows:[
     {aspect:'Urutan waktu',left:'**Tidak harus berurutan** (contoh acak)',right:'**Berurutan persis** (V₁ dulu, baru V₂)'},
     {aspect:'Kelengkapan',left:'**Contoh sebagian** (masih ada aksi lain)',right:'Rangkaian langsung dari aksi yang disebut'},
     {aspect:'Penutup',left:'**Wajib** ditutup します/しました',right:'Ditutup langsung oleh V₂'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Lupa menutup dengan します',
     wrong:'本[ほん]を読[よ]んだり、寝[ね]たり。',
     right:'本[ほん]を==読[よ]んだり==、寝[ね]==たりします==。',
     reason:'Dalam kalimat lengkap sopan, pola たり〜たり **wajib ditutup dengan します / しました / したいです**.',
    },
    {
     kind:'error',
     badge:'Lupa だり untuk む・ぶ・ぬ・ぐ',
     wrong:'本[ほん]を読[よ]んたり、飲[の]んたりします。',
     right:'本[ほん]を==読[よ]んだり==、==飲[の]んだり==します。',
     reason:'Karena bentuk た dari 読[よ]む dan 飲[の]む memakai **だ** (読[よ]んだ, 飲[の]んだ), bentuk たり-nya wajib **だり**.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan kegiatan akhir pekanmu dengan Vたり、Vたりします.',
   prompt:'Tulis 2 kalimat memakai Vたり、Vたりします/しました (satu kebiasaan hari libur dan satu cerita akhir pekan kemarin).',
   aids:[
    {ja:'見[み]たり',meaning:'menonton…'},
    {ja:'読[よ]んだり',meaning:'membaca…'},
    {ja:'買[か]い物[もの]をしたり',meaning:'berbelanja…'},
    {ja:'します / しました',meaning:'melakukan (sekarang/lampau)'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan たり dan だり sesuai bentuk た masing-masing kata kerja.',
    'Menutup kalimat dengan します / しました / したいです.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V₁==たり==、V₂==たりします==',isJa:true},
    {key:'Cara bentuk',value:'Bentuk た + り (た→==たり== · だ→==だり==)',isJa:true},
    {key:'Lampau / ingin',value:'Ubah penutupnya: ==しました== / ==したいです==',isJa:true},
    {key:'Nuansa',value:'Menyebut contoh kegiatan (tak terikat urutan)'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan lupa **します / しました** di paling belakang, dan gunakan **だり** untuk verba む・ぶ・ぬ・ぐ (**読[よ]んだり, 泳[およ]いだり**).',
   reminder:{ja:'休[やす]みの日[ひ]は本[ほん]を==読[よ]んだり==、音楽[おんがく]を==聞[き]いたりします==。',translation:'Di hari libur saya melakukan hal seperti membaca buku dan mendengarkan musik.'},
   relatedTitle:'Pola daftar kegiatan & benda',
   related:[
    {ja:'N₁ や N₂ など',meaning:'contoh sebagian untuk nomina'},
    {ja:'V て、V ます',meaning:'rangkaian berurutan'},
    {ja:'V た (普通形[ふつうけい])',meaning:'dasar pembentuk たり'},
   ],
  },
  practiceLead:'Bentuk たり/だり dari bentuk た yang tepat, dan pastikan kalimat selalu ditutup dengan します/しました.',
 },

 G079:{
  id:'G079',
  strandLabel:'Klausa Waktu · Ketika (とき)',
  meaning:{
   heading:'Menyebut “ketika / saat melakukan sesuatu” dengan V (biasa) + とき.',
   lead:'Tambahkan **とき** (“saat / ketika”) di belakang kata kerja bentuk biasa untuk menjelaskan kapan kejadian utama berlangsung. Bagian paling keren di N5: **Vる + とき** vs **Vた + とき** membedakan “sebelum/sedang menuju” vs “sesudah selesai”!',
   beforeAfter:{
    beforeLabel:'Belum menjelaskan situasinya',
    beforeText:'辞書[じしょ]を使[つか]います。',
    beforeIsJapanese:true,
    beforeSub:'Saya memakai kamus. (Kapan?)',
    afterLabel:'Tambahkan klausa waktu dengan とき',
    afterJa:'漢字[かんじ]が分[わ]からない==とき==、辞書[じしょ]を使[つか]います。',
    afterSub:'Saat tidak mengerti kanji, saya memakai kamus.',
   },
   breakdownTitle:'Bedah kalimat · kata kerja sebelum とき selalu dalam bentuk biasa',
   tokens:[
    {ja:'漢字[かんじ]が分[わ]からない',role:'Bentuk biasa (ない)',literal:'tidak mengerti kanji'},
    {ja:'==とき==、',role:'Penanda waktu',literal:'ketika / saat',focus:true},
    {ja:'辞書[じしょ]を使[つか]います',role:'Tindakan utama',literal:'memakai kamus'},
   ],
  },
  formation:{
   heading:'Sambungkan bentuk biasa (Vる / Vない / Vた) langsung ke とき.',
   lead:'Cermati pasangan terkenal ini: **日本[にほん]へ行[い]くとき** = saat berangkat/sebelum sampai di Jepang (masih di negara asal); **日本[にほん]へ行[い]ったとき** = sesudah tiba/saat berada di Jepang!',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'V (kamus / ない / た)',label:'Kondisi waktu (bentuk biasa)'},
    {form:'==とき==、',label:'“Ketika / saat”',focus:true},
    {form:'Kalimat utama',label:'Yang terjadi pada saat itu'},
   ],
   workedParts:['家[いえ]を出[で]る','==とき==、','「いってきます」と言[い]います。'],
   workedTranslation:'Saat keluar rumah, kita mengucapkan “ittekimasu”.',
   tables:[
    {
     heading:'Nuansa penting: Vる + とき vs Vた + とき',
     headers:['Bentuk','Contoh kalimat','Kapan aksi utama terjadi?'],
     rows:[
      {cells:['Vる + ==とき==','国[くに]へ==帰[かえ]るとき==、お土産[みやげ]を買[か]います。','**Sebelum/saat menuju** pulang (beli di Jepang)'],jaCols:[0,1],badge:{text:'Sebelum',tone:'mint'}},
      {cells:['Vた + ==とき==','国[くに]へ==帰[かえ]ったとき==、家族[かぞく]に会[あ]いました。','**Sesudah tiba** di negara asal'],jaCols:[0,1],badge:{text:'Sesudah',tone:'sand'}},
      {cells:['Vない + ==とき==','時間[じかん]が==ないとき==、タクシーに乗[の]ります。','Saat **tidak** ada waktu'],jaCols:[0,1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'眠[ねむ]い==とき==、どうしますか。',translation:'Saat mengantuk, kamu ngapain?'},
    {speaker:'B',ja:'コーヒーを飲[の]みます。',translation:'Saya minum kopi.'},
   ],
  },
  examples:{
   heading:'Dipakai untuk kebiasaan situasional, kenangan, dan etika sehari-hari.',
   lead:'Ingat juga cara menyambung kata lain ke **とき** kalau muncul di soal: kata sifat い langsung (**暑[あつ]いとき**), sifat な pakai な (**暇[ひま]なとき**), dan nomina pakai の (**子[こ]どものとき**).',
   sentence:{
    label:'Kalimat · Etika sehari-hari',
    ja:'道[みち]を==渡[わた]るとき==、右[みぎ]と左[ひだり]を見[み]ます。',
    translation:'Saat menyeberang jalan, saya melihat kanan dan kiri.',
    note:'渡[わた]る (bentuk kamus) + とき = saat hendak/sedang menyeberang.',
   },
   dialogue:{
    label:'Percakapan · Membedakan beli sebelum vs sesudah pergi',
    turns:[
     {speaker:'A',ja:'そのきれいなマグカップ、どこで買[か]いましたか。',translation:'Mug cantik itu kamu beli di mana?'},
     {speaker:'B',ja:'京都[きょうと]へ==行[い]ったとき==、買[か]いました。',translation:'Saya membelinya waktu pergi ke Kyoto.'},
    ],
    note:'Memakai 行[い]ったとき berarti mug itu dibeli sesudah sampai di Kyoto.',
   },
   reading:{
    label:'Bacaan singkat · Ungkapan salam di rumah Jepang',
    ja:'日本[にほん]では、家[いえ]を出[で]==るとき==、「いってきます」と言[い]います。家[いえ]に帰[かえ]==ったとき==、「ただいま」と言[い]います。ご飯[はん]を食[た]べ==るとき==、「いただきます」と言[い]います。',
    translation:'Di Jepang, saat keluar rumah kita bilang “ittekimasu”. Saat sudah pulang ke rumah, kita bilang “tadaima”. Saat akan makan, kita bilang “itadakimasu”.',
    note:'Perhatikan 出[で]るとき & 食[た]べるとき (sebelum/saat mulai) vs 帰[かえ]ったとき (sesudah sampai di rumah)!',
   },
   comparison:{
    heading:'Vる + とき vs Vた + とき dalam satu situasi',
    leftLabel:'Vる + とき',
    rightLabel:'Vた + とき',
    rows:[
     {aspect:'Momen aksi',left:'**Sebelum / pada saat hendak** melakukan V',right:'**Sesudah selesai / sudah berada** di kondisi V'},
     {aspect:'Contoh',left:'東京[とうきょう]へ==行[い]くとき==、弁当[べんとう]を買[か]いました。',right:'東京[とうきょう]へ==行[い]ったとき==、お土産[みやげ]を買[か]いました。',ja:true},
     {aspect:'Lokasi beli',left:'Beli bekal **sebelum berangkat** ke Tokyo',right:'Beli oleh-oleh **di Tokyo** setelah sampai'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai bentuk ます sebelum とき',
     wrong:'寝[ね]ますとき、電気[でんき]を消[け]します。',
     right:'==寝[ね]るとき==、電気[でんき]を消[け]します。',
     reason:'Kata kerja di depan とき wajib memakai **bentuk biasa** (寝[ね]るとき, 寝[ね]ないとき, 寝[ね]たとき), bukan ます.',
    },
    {
     kind:'boundary',
     badge:'Salah pilih Vる vs Vた',
     wrong:'日本[にほん]へ来[く]るとき、見[み]ました。',
     right:'日本[にほん]へ==来[き]たとき==、見[み]ました。',
     reason:'Jika sesuatu dilihat **sesudah** tiba di Jepang, gunakan bentuk た (**来[き]たとき**), bukan 来[く]るとき.',
    },
   ],
  },
  writing:{
   heading:'Coba buat dua kalimat situasional dengan V + とき.',
   prompt:'Tulis 2 kalimat memakai V(biasa) + とき (misalnya satu dengan Vる/Vない dan satu pengalaman memakai Vた + とき).',
   aids:[
    {ja:'分[わ]からないとき',meaning:'saat tidak mengerti'},
    {ja:'出[で]かけるとき',meaning:'saat hendak pergi'},
    {ja:'行[い]ったとき',meaning:'waktu pergi ke…'},
    {ja:'〜とき',meaning:'saat / ketika'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Kata kerja sebelum とき dalam bentuk biasa (Vる / Vない / Vた), bukan ます.',
    'Pemilihan Vる (sebelum/saat mulai) vs Vた (sesudah selesai) sesuai situasi.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sebelum/saat',value:'V (kamus) + ==とき==',isJa:true},
    {key:'Sesudah selesai',value:'V (た) + ==とき==',isJa:true},
    {key:'Saat tidak…',value:'V (ない) + ==とき==',isJa:true},
    {key:'Bukan verba',value:'い-adj + とき · な-adj + なとき · N + のとき',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu pakai **bentuk biasa** sebelum とき (bukan ます), dan bedakan momen **Vる + とき** (sebelum/menuju) vs **Vた + とき** (sesudah tiba/selesai).',
   reminder:{ja:'漢字[かんじ]が分[わ]からない==とき==、辞書[じしょ]を使[つか]います。',translation:'Saat tidak mengerti kanji, saya memakai kamus.'},
   relatedTitle:'Pola keterangan waktu lainnya',
   related:[
    {ja:'V る前[まえ]に',meaning:'sebelum melakukan V'},
    {ja:'V てから',meaning:'setelah melakukan V'},
    {ja:'V ながら',meaning:'sambil melakukan V'},
   ],
  },
  practiceLead:'Gunakan bentuk biasa sebelum とき dan perhatikan momen aksinya: Vる (sebelum/menuju) vs Vた (sesudah selesai).',
 },

 G080:{
  id:'G080',
  strandLabel:'Pola Kata Kerja · Bersamaan',
  meaning:{
   heading:'Menyatakan dua kegiatan bersamaan (“sambil”) dengan V₁ながらV₂.',
   lead:'Saat kamu melakukan dua hal sekaligus oleh orang yang sama—misalnya **“belajar sambil dengar musik”** atau **“jalan sambil mengobrol”**—tempelkan **ながら** pada **akar V ます** kegiatan sampingannya.',
   beforeAfter:{
    beforeLabel:'Terpisah jadi dua aksi',
    beforeText:'音楽[おんがく]を聞[き]きます。勉強[べんきょう]します。',
    beforeIsJapanese:true,
    beforeSub:'Mendengarkan musik. Belajar. (Belum jelas bersamaan)',
    afterLabel:'Digabung bersamaan dengan ながら',
    afterJa:'音楽[おんがく]を聞[き]き==ながら==、勉強[べんきょう]します。',
    afterSub:'Saya belajar sambil mendengarkan musik.',
   },
   breakdownTitle:'Bedah kalimat · kegiatan sampingan dulu (ながら), kegiatan UTAMA di belakang',
   tokens:[
    {ja:'音楽[おんがく]を聞[き]き',role:'Aksi sampingan (akar V ます)',literal:'mendengar musik'},
    {ja:'==ながら==、',role:'“Sambil”',literal:'sambil',focus:true},
    {ja:'勉強[べんきょう]します',role:'Aksi UTAMA',literal:'belajar',focus:true},
   ],
  },
  formation:{
   heading:'Ganti ます pada kegiatan sampingan menjadi ながら.',
   lead:'Aturan posisi ini penting sekali: **kegiatan yang paling utama selalu ditaruh di belakang (V₂)**, sedangkan kegiatan penyertanya ditaruh di depan bersama **ながら (V₁)**.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'V₁ (akar V ます)',label:'Aksi sampingan'},
    {form:'==ながら==、',label:'“Sambil”',focus:true},
    {form:'V₂ (aksi utama)',label:'Aksi utama + kala',focus:true},
   ],
   workedParts:['テレビを見[み]','==ながら==、','晩[ばん]ごはんを食[た]べます。'],
   workedTranslation:'Saya makan malam sambil menonton TV.',
   tables:[
    {
     heading:'Contoh V₁ながらV₂ (perhatikan aksi utamanya di belakang)',
     headers:['Aksi sampingan (V₁)','Aksi utama (V₂)','Kalimat lengkap & arti'],
     rows:[
      {cells:['コーヒーを飲[の]み','話[はな]しましょう','コーヒーを飲[の]み==ながら==、話[はな]しましょう。（Ayo ngobrol sambil minum kopi.）'],jaCols:[0,1,2]},
      {cells:['地図[ちず]を見[み]','歩[ある]きます','地図[ちず]を見[み]==ながら==、歩[ある]きます。（Berjalan sambil melihat peta.）'],jaCols:[0,1,2]},
      {cells:['アルバイトをし','大学[だいがく]へ通[かよ]います','アルバイトをし==ながら==、大学[だいがく]へ通[かよ]っています。（Kuliah sambil kerja paruh waktu.）'],jaCols:[0,1,2],badge:{text:'Jangka panjang',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'いつも音楽[おんがく]を聞[き]き==ながら==勉強[べんきょう]しますか。',translation:'Apakah kamu selalu belajar sambil mendengarkan musik?'},
    {speaker:'B',ja:'はい、静[しず]かな音楽[おんがく]を聞[き]き==ながら==勉強[べんきょう]します。',translation:'Ya, saya belajar sambil mendengarkan musik yang tenang.'},
   ],
  },
  examples:{
   heading:'Juga bisa untuk dua kegiatan jangka panjang (“kuliah sambil bekerja”).',
   lead:'Syarat mutlak **ながら**: **pelaku kedua kegiatannya harus orang yang sama**, dan V₁ harus berupa kegiatan yang punya durasi (bukan aksi sekilas seperti “bangun tidur” atau “menjatuhkan”).',
   sentence:{
    label:'Kalimat · Kebiasaan sambil bekerja/kuliah',
    ja:'働[はたら]き==ながら==、日本語[にほんご]を勉強[べんきょう]しています。',
    translation:'Saya belajar bahasa Jepang sambil bekerja.',
    note:'ながら tidak hanya untuk dua aksi di detik yang sama, tapi juga dua aktivitas rutin dalam periode yang sama.',
   },
   dialogue:{
    label:'Percakapan · Mengingatkan keselamatan',
    turns:[
     {speaker:'A',ja:'スマホを見[み]==ながら==歩[ある]いてはいけませんよ。',translation:'Tidak boleh berjalan sambil melihat ponsel lho.'},
     {speaker:'B',ja:'あ、すみません。気[き]をつけます。',translation:'Oh, maaf. Saya akan hati-hati.'},
    ],
    note:'Sangat mudah digabungkan dengan pola larangan (〜てはいけません) atau permintaan (〜てください).',
   },
   reading:{
    label:'Bacaan singkat · Santai di kafe bersama teman',
    ja:'昨日[きのう]、友達[ともだち]とカフェへ行[い]きました。おいしいケーキを食[た]べ==ながら==、二時間[にじかん]ぐらい話[はな]しました。帰[かえ]り道[みち]も笑[わら]い==ながら==歩[ある]きました。',
    translation:'Kemarin saya pergi ke kafe bersama teman. Kami mengobrol sekitar dua jam sambil makan kue enak. Di jalan pulang pun kami berjalan sambil tertawa.',
    note:'Lihat fokusnya selalu di V₂: tujuan utamanya mengobrol (話[はな]しました) dan berjalan pulang (歩[ある]きました).',
   },
   comparison:{
    heading:'Urutan Indonesia (“V₂ sambil V₁”) vs Urutan Jepang (“V₁ ながら V₂”)',
    leftLabel:'Bahasa Indonesia',
    rightLabel:'Bahasa Jepang (utama di belakang)',
    rows:[
     {aspect:'Posisi aksi utama',left:'**Makan** sambil menonton TV',right:'テレビを見[み]==ながら==、**食[た]べます**',ja:false},
     {aspect:'Posisi aksi utama 2',left:'**Menyetir** sambil dengar radio',right:'ラジオを聞[き]き==ながら==、**運転[うんてん]します**',ja:false},
     {aspect:'Kunci ingat',left:'Aksi utama di depan',right:'**Aksi utama selalu di belakang**'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Aksi utama tertukar ke depan',
     wrong:'運転[うんてん]しながらラジオを聞[き]きます。',
     right:'ラジオを聞[き]き==ながら==運転[うんてん]します。',
     reason:'Menyetir (運転[うんてん]します) adalah kegiatan utamanya—jadi harus ditaruh di **belakang**, sedangkan mendengar radio di depan bersama **ながら**.',
    },
    {
     kind:'error',
     badge:'Jangan pakai bentuk kamus sebelum ながら',
     wrong:'音楽[おんがく]を聞[き]くながら勉強[べんきょう]します。',
     right:'音楽[おんがく]を==聞[き]きながら==勉強[べんきょう]します。',
     reason:'ながら selalu menempel pada **akar V ます** (聞[き]きます → 聞[き]きながら), bukan bentuk kamus 聞[き]く.',
    },
   ],
  },
  writing:{
   heading:'Coba tulis dua aktivitas yang sering kamu lakukan bersamaan.',
   prompt:'Tulis 2 kalimat memakai V₁ながらV₂ (pastikan kegiatan utamamu ditaruh di paling belakang).',
   aids:[
    {ja:'音楽[おんがく]を聞[き]きながら',meaning:'sambil mendengar musik'},
    {ja:'テレビを見[み]ながら',meaning:'sambil menonton TV'},
    {ja:'コーヒーを飲[の]みながら',meaning:'sambil minum kopi'},
    {ja:'勉強[べんきょう]します',meaning:'belajar'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'ながら menempel pada akar V ます (bukan bentuk kamus atau bentuk て).',
    'Kegiatan utama berada di belakang (V₂), kegiatan penyerta di depan (V₁).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V₁ (akar V ます) + ==ながら==、V₂',isJa:true},
    {key:'Posisi',value:'Sampingan (V₁) + ながら → **Utama (V₂)**'},
    {key:'Subjek',value:'Pelaku V₁ dan V₂ wajib orang yang sama'},
    {key:'Contoh cepat',value:'聞[き]き==ながら== · 見[み]==ながら== · し==ながら==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Tempelkan **ながら** pada **akar V ます** (聞[き]きながら, bukan 聞[き]くながら), dan taruh **kegiatan utamanya selalu di belakang**.',
   reminder:{ja:'音楽[おんがく]を聞[き]き==ながら==、勉強[べんきょう]します。',translation:'Saya belajar sambil mendengarkan musik.'},
   relatedTitle:'Pola gabungan verba lainnya',
   related:[
    {ja:'V て、V ます',meaning:'dua aksi berurutan'},
    {ja:'V たり、V たりします',meaning:'contoh beberapa kegiatan'},
    {ja:'V る + とき',meaning:'pada saat melakukan V'},
   ],
  },
  practiceLead:'Bentuk V₁ dengan akar V ます + ながら dan pastikan kegiatan utamanya diletakkan pada V₂ di akhir kalimat.',
 },

 G081:{
  id:'G081',
  strandLabel:'Kata Kerja · Menawarkan & Mengusulkan',
  meaning:{
   heading:'Menawarkan bantuan atau mengajak bersama dengan V ましょうか.',
   lead:'Begitu kamu menambahkan **か** di belakang V ましょう (**V ましょうか**), kamu mendapat dua ungkapan sopan yang super ramah: **menawarkan bantuan** (“Mau saya bawakan tasnya?”) dan **mengusulkan kegiatan bareng** (“Mau istirahat sebentar?”).',
   beforeAfter:{
    beforeLabel:'Ajakan langsung (V ましょう)',
    beforeText:'荷物[にもつ]を持[も]ちましょう。',
    beforeIsJapanese:true,
    beforeSub:'Ayo bawa barang. (Kurang pas untuk menawarkan bantuan)',
    afterLabel:'Tambahkan か untuk menawarkan bantuan',
    afterJa:'荷物[にもつ]を持[も]ち==ましょうか==。',
    afterSub:'Mau saya bantu bawakan barangnya?',
   },
   breakdownTitle:'Bedah kalimat · konteks menentukan apakah ini tawaran atau usulan',
   tokens:[
    {ja:'窓[まど]を開[あ]け==ましょうか==',role:'Tawaran bantuan (“saya”)',literal:'mau saya bukakan jendelanya?',focus:true},
    {ja:'少[すこ]し休[やす]み==ましょうか==',role:'Usulan bersama (“kita”)',literal:'bagaimana kalau kita istirahat?',focus:true},
   ],
  },
  formation:{
   heading:'Ubah V ます menjadi V ましょうか.',
   lead:'Saat orang lain menawarkan bantuan dengan **V ましょうか**: kalau mau dibantu jawab **はい、お願[ねが]いします** (atau すみません、お願[ねが]いします); kalau tidak perlu cukup jawab **いいえ、結構[けっこう]です / 大丈夫[だいじょうぶ]です**.',
   chainTitle:'Perubahan ～ます → ～ましょうか',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'手伝[てつだ]います / 開[あ]けます'},
    {form:'V ==ましょうか==',label:'Mau saya …? / Bagaimana kalau kita…?',focus:true},
   ],
   tables:[
    {
     heading:'Dua fungsi V ましょうか & balasan naturalnya',
     headers:['Fungsi','Contoh kalimat','Balasan setuju / tolak halus'],
     rows:[
      {cells:['Menawarkan bantuan','コピーを手伝[てつだ]い==ましょうか==。','はい、お願[ねが]いします。 / いいえ、大丈夫[だいじょうぶ]です。'],jaCols:[1,2],badge:{text:'Bantuan',tone:'mint'}},
      {cells:['Mengusulkan bersama','そろそろ昼[ひる]ごはんに==しましょうか==。','ええ、そうしましょう！'],jaCols:[1,2],badge:{text:'Usul',tone:'sand'}},
      {cells:['Menawarkan arah/antar','駅[えき]まで迎[むか]えに行[い]き==ましょうか==。','すみません、お願[ねが]いします。'],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'暑[あつ]いですね。エアコンをつけ==ましょうか==。',translation:'Panas ya. Mau saya nyalakan AC-nya?'},
    {speaker:'B',ja:'ええ、お願[ねが]いします。',translation:'Ya, tolong ya.'},
   ],
  },
  examples:{
   heading:'Ungkapan penuh perhatian yang bikin orang Jepang langsung tersenyum.',
   lead:'Memperhatikan teman yang sedang kerepotan lalu mengucapkan **手伝[てつだ]いましょうか** (“Mau saya bantu?”) atau **持[も]ちましょうか** (“Mau saya bawakan?”) adalah cara termudah menunjukkan kepedulian.',
   sentence:{
    label:'Kalimat · Menawarkan bantuan kepada tamu',
    ja:'お飲[の]み物[もの]、何[なに]か入[い]れ==ましょうか==。',
    translation:'Mau saya buatkan minuman sesuatu?',
    note:'Sangat ramah dan sopan saat menyambut tamu di rumah atau kantor.',
   },
   dialogue:{
    label:'Percakapan · Menolak bantuan dengan halus',
    turns:[
     {speaker:'A',ja:'雨[あめ]が降[ふ]っていますよ。傘[かさ]を貸[か]し==ましょうか==。',translation:'Sedang hujan lho. Mau saya pinjami payung?'},
     {speaker:'B',ja:'ありがとうございます。でも、かばんの中[なか]にありますから、大丈夫[だいじょうぶ]です。',translation:'Terima kasih banyak. Tapi saya punya di dalam tas, jadi tidak apa-apa.'},
    ],
    note:'Selalu awali penolakan tawaran dengan ありがとうございます agar tetap hangat.',
   },
   reading:{
    label:'Bacaan singkat · Rapat tim sore hari',
    ja:'A：「もう五時[ごじ]ですね。今日[きょう]はここまでにし==ましょうか==。」\nB：「はい、そうしましょう。資料[しりょう]の片付[かたづ]けを手伝[てつだ]い==ましょうか==。」\nA：「すみません、お願[ねが]いします。」',
    translation:'A: “Sudah jam lima ya. Bagaimana kalau hari ini kita cukupkan sampai di sini?”\nB: “Ya, ayo begitu. Mau saya bantu merapikan berkasnya?”\nA: “Maaf merepotkan, tolong ya.”',
    note:'Kedua fungsi V ましょうか muncul bergantian dalam satu percakapan kantor yang alami.',
   },
   comparison:{
    heading:'V ましょうか (tawarkan / usul) vs V ませんか (ajak sopan)',
    leftLabel:'V ましょうか',
    rightLabel:'V ませんか',
    rows:[
     {aspect:'Bisa menawarkan bantuan?',left:'**Ya!** (“Mau saya bawakan?”)',right:'**Tidak** (hanya mengajak bersama)'},
     {aspect:'Untuk usul bersama',left:'“Bagaimana kalau kita…” (diskusi ringan)',right:'“Maukah kamu…?” (ajakan resmi/awal)'},
     {aspect:'Contoh',left:'荷物[にもつ]を持[も]ち==ましょうか==。',right:'一緒[いっしょ]に映画[えいが]を見[み]==ませんか==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Menerima bantuan jangan jawab はい、持ちましょう',
     wrong:'はい、持[も]ちましょう。',
     right:'すみません、==お願[ねが]いします==。',
     reason:'Kalau lawan bicara menawarkan bantuan untukmu (“Mau saya bawakan?”), terima dengan **お願[ねが]いします**, bukan ましょう.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai ませんか untuk menawarkan bantuan',
     wrong:'荷物[にもつ]を持[も]ちませんか。',
     right:'荷物[にもつ]を==持[も]ちましょうか==。',
     reason:'持[も]ちませんか justru berarti mengajak lawan bicara ikut membawa barang. Untuk menawarkan dirimu membantu, wajib **V ましょうか**.',
    },
   ],
  },
  writing:{
   heading:'Coba tulis satu tawaran bantuan dan satu usulan dengan V ましょうか.',
   prompt:'Tulis 2 kalimat memakai V ましょうか: satu menawarkan bantuan kepada orang lain dan satu mengusulkan kegiatan bersama.',
   aids:[
    {ja:'手伝[てつだ]いましょうか',meaning:'mau saya bantu?'},
    {ja:'開[あ]けましょうか',meaning:'mau saya bukakan?'},
    {ja:'休[やす]みましょうか',meaning:'bagaimana kalau kita istirahat?'},
    {ja:'お願[ねが]いします',meaning:'tolong ya'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan V ましょうか dengan tepat untuk menawarkan bantuan maupun mengusulkan.',
    'Tidak tertukar dengan V ませんか saat menawarkan diri membantu.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Tawarkan bantuan',value:'V ==ましょうか== (“Mau saya …?”)',isJa:true},
    {key:'Usulkan bareng',value:'V ==ましょうか== (“Bagaimana kalau kita…?”)',isJa:true},
    {key:'Terima bantuan',value:'はい、お願[ねが]いします。',isJa:true},
    {key:'Tolak halus',value:'いいえ、大丈夫[だいじょうぶ]です / 結構[けっこう]です。',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Untuk menawarkan bantuan selalu pakai **V ましょうか** (bukan V ませんか), dan terima bantuan dengan **お願[ねが]いします**.',
   reminder:{ja:'重[おも]そうですね。荷物[にもつ]を持[も]ち==ましょうか==。',translation:'Kelihatannya berat ya. Mau saya bantu bawakan barangnya?'},
   relatedTitle:'Pola ajakan & tawaran lainnya',
   related:[
    {ja:'V ましょう',meaning:'ayo … (langsung / setuju)'},
    {ja:'V ませんか',meaning:'maukah …? (ajakan halus)'},
    {ja:'V てください',meaning:'tolong lakukan … (meminta)'},
   ],
  },
  practiceLead:'Bedakan V ましょうか saat menawarkan bantuan (dibalas お願[ねが]いします / 大丈夫[だいじょうぶ]です) vs mengusulkan bersama (dibalas そうしましょう).',
 },
};
