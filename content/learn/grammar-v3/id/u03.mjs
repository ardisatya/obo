export default {
 G013:{
  id:'G013',
  strandLabel:'Waktu & Angka · Jam dan Menit',
  meaning:{
   heading:'Menyebutkan jam dan menit dengan pelafalan yang tepat.',
   lead:'Untuk menyebut pukul berapa, gabungkan **angka + 時[じ]** (jam) lalu **angka + 分[ふん]** (menit, bisa dibaca ふん atau ぷん). Kalau pas setengah, cukup tambah **半[はん]** di belakang jam.',
   beforeAfter:{
    beforeLabel:'Angka mentah',
    beforeText:'7 : 30',
    beforeIsJapanese:false,
    beforeSub:'Pukul 07.30',
    afterLabel:'Dibaca dalam bahasa Jepang',
    afterJa:'今[いま]、==七時[しちじ]半[はん]==です。',
    afterSub:'Sekarang pukul tujuh tiga puluh (setengah delapan).',
   },
   breakdownTitle:'Bedah waktu · AM/PM ditaruh paling depan',
   tokens:[
    {ja:'午前[ごぜん] / 午後[ごご]',role:'Pagi / Siang-Malam',literal:'AM / PM'},
    {ja:'==七時[しちじ]==',role:'Jam (perhatikan bacaannya)',literal:'pukul 7',focus:true},
    {ja:'==三十分[さんじゅっぷん]==',role:'Menit (atau 半[はん])',literal:'30 menit',focus:true},
   ],
  },
  formation:{
   heading:'Hafalkan jam dan menit yang bunyinya berubah.',
   lead:'Sebagian besar angka langsung ditambah 時[じ] atau 分[ふん], tapi ada **3 angka jam** (4, 7, 9) dan **angka menit berakhiran 1, 3, 4, 6, 8, 0** yang bunyinya berubah jadi **ぷん**.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'午前[ごぜん] / 午後[ごご]',label:'Opsional (AM / PM)'},
    {form:'Angka + ==時[じ]==',label:'Jam',focus:true},
    {form:'Angka + ==分[ふん]== / 半[はん]',label:'Menit / setengah',focus:true},
   ],
   workedParts:['午後[ごご]','==四時[よじ]==','==十五分[じゅうごふん]==です。'],
   workedTranslation:'Pukul 4.15 sore.',
   tables:[
    {
     heading:'Bacaan jam yang wajib diwaspadai (4, 7, 9)',
     headers:['Jam','Bacaan benar','Bukan ini'],
     rows:[
      {cells:['4時[じ]','==四時[よじ]==','よんじ / しじ'],jaCols:[0,1,2],badge:{text:'Khusus',tone:'sand'}},
      {cells:['7時[じ]','==七時[しちじ]==','ななじ (jarang di ujian)'],jaCols:[0,1]},
      {cells:['9時[じ]','==九時[くじ]==','きゅうじ'],jaCols:[0,1,2],badge:{text:'Khusus',tone:'sand'}},
     ],
    },
    {
     heading:'Pola bacaan menit: ふん vs ぷん',
     headers:['Kelompok','Contoh','Cara baca'],
     rows:[
      {cells:['2, 5, 7, 9 → ==ふん==','二分[にふん]・五分[ごふん]・九分[きゅうふん]','Tetap ふん'],jaCols:[0,1]},
      {cells:['1, 3, 4, 6, 8, 10 → ==ぷん==','一分[いっぷん]・三分[さんぷん]・十分[じゅっぷん]','Berubah jadi ぷん (sering ada っ)'],jaCols:[0,1],badge:{text:'Berubah',tone:'mint'}},
      {cells:['30 menit → ==半[はん]==','八時[はちじ]==半[はん]==','Paling natural untuk :30'],jaCols:[0,1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'すみません、今[いま]==何時[なんじ]==ですか。',translation:'Permisi, sekarang jam berapa?'},
    {speaker:'B',ja:'午後[ごご]==四時[よじ]十分[じゅっぷん]==です。',translation:'Jam empat lewat sepuluh sore.'},
   ],
  },
  examples:{
   heading:'Terpakai setiap hari saat cek jam dan jadwal.',
   lead:'Perhatikan bahwa **午前[ごぜん]** (AM) dan **午後[ごご]** (PM) selalu ditaruh **sebelum** angkanya—kebalikan dari bahasa Indonesia (“jam 8 pagi”).',
   sentence:{
    label:'Kalimat · Menyebut jam sekarang',
    ja:'今[いま]、東京[とうきょう]は午前[ごぜん]==九時[くじ]十五分[じゅうごふん]==です。',
    translation:'Sekarang di Tokyo pukul 9.15 pagi.',
    note:'九時[くじ] dibaca くじ, bukan きゅうじ, dan 15分[ふん] dibaca じゅうごふん.',
   },
   dialogue:{
    label:'Percakapan · Beda zona waktu',
    turns:[
     {speaker:'A',ja:'今[いま]、ジャカルタは==何時[なんじ]==ですか。',translation:'Sekarang di Jakarta jam berapa?'},
     {speaker:'B',ja:'午前[ごぜん]==十時[じゅうじ]半[はん]==です。日本[にほん]より二時間[にじかん]遅[おそ]いです。',translation:'Jam setengah sebelas pagi. Dua jam lebih lambat dari Jepang.'},
    ],
    note:'十時[じゅうじ]半[はん] berarti pukul 10.30 (setengah sebelas dalam bahasa Indonesia).',
   },
   reading:{
    label:'Bacaan singkat · Jadwal keberangkatan',
    ja:'バスは午前[ごぜん]==八時[はちじ]五分[ごふん]==に出[で]ます。次[つぎ]のバスは==八時[はちじ]二十分[にじゅっぷん]==です。',
    translation:'Bus berangkat pukul 8.05 pagi. Bus berikutnya pukul 8.20.',
    note:'Perhatikan kontras 5分[ふん] (ごふん) dengan 20分[ぷん] (にじゅっぷん).',
   },
   comparison:{
    heading:'〜時[じ] (titik jam) vs 〜時間[じかん] (durasi)',
    leftLabel:'〜時[じ]',
    rightLabel:'〜時間[じかん]',
    rows:[
     {aspect:'Arti',left:'**Pukul** berapa (titik di jam)',right:'**Berapa jam** lamanya (durasi)'},
     {aspect:'Contoh',left:'==三時[さんじ]==に会[あ]います。',right:'==三時間[さんじかん]==勉強[べんきょう]します。',ja:true},
     {aspect:'Terjemahan',left:'Bertemu pukul tiga.',right:'Belajar selama tiga jam.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Bacaan 4時 & 9時',
     wrong:'よんじ / きゅうじ',
     right:'==よじ== / ==くじ==',
     reason:'Pukul 4 selalu dibaca **よじ** dan pukul 9 selalu dibaca **くじ**.',
    },
    {
     kind:'boundary',
     badge:'Posisi 午前 / 午後',
     wrong:'八時[はちじ]午前[ごぜん]です。',
     right:'==午前[ごぜん]八時[はちじ]==です。',
     reason:'午前[ごぜん] (AM) dan 午後[ごご] (PM) wajib ditaruh **sebelum** angka jamnya.',
    },
   ],
  },
  writing:{
   heading:'Coba sebutkan jam sekarang atau jadwalmu.',
   prompt:'Tulis 2 kalimat menyebut pukul berapa sekarang (pakai 午前[ごぜん]/午後[ごご]) dan pukul berapa biasanya kamu tidur atau bangun.',
   aids:[
    {ja:'今[いま]',meaning:'sekarang'},
    {ja:'午前[ごぜん]・午後[ごご]',meaning:'AM / PM'},
    {ja:'〜時[じ]半[はん]',meaning:'pukul … lewat 30'},
    {ja:'〜分[ふん]',meaning:'… menit'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    '午前[ごぜん]/午後[ごご] ditaruh sebelum jam, bukan di belakangnya.',
    'Pelafalan 4時[じ] (よじ), 7時[じ] (しちじ), 9時[じ] (くじ), dan menit ふん/ぷん tepat.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Urutan',value:'午前[ごぜん]/午後[ごご] + ==〜時[じ]== + ==〜分[ふん]==',isJa:true},
    {key:'Jam khusus',value:'4時[じ]=よじ · 7時[じ]=しちじ · 9時[じ]=くじ'},
    {key:'Menit ぷん',value:'1, 3, 4, 6, 8, 10 (いっぷん, じゅっぷん)'},
    {key:'Tanya jam',value:'今[いま]、==何時[なんじ]==ですか。',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan tertukar **〜時[じ]** (pukul berapa) dengan **〜時間[じかん]** (durasi jam), dan ingat **半[はん]** = lewat 30 menit.',
   reminder:{ja:'今[いま]、午後[ごご]==四時[よじ]半[はん]==です。',translation:'Sekarang pukul 4.30 sore.'},
   relatedTitle:'Ungkapan waktu terkait',
   related:[
    {ja:'〜時間[じかん]',meaning:'durasi (jam)'},
    {ja:'〜時[じ]に',meaning:'pada pukul …'},
    {ja:'〜時[じ]ごろ',meaning:'sekitar pukul …'},
   ],
  },
  practiceLead:'Cek bacaan khusus 4時[じ]/7時[じ]/9時[じ], bedakan ふん vs ぷん, dan pastikan posisi 午前[ごぜん]/午後[ごご] selalu di depan angka jam.',
 },

 G014:{
  id:'G014',
  strandLabel:'Partikel · Titik Waktu',
  meaning:{
   heading:'Menandai kapan tepat suatu kegiatan terjadi dengan に.',
   lead:'Partikel **に** berfungsi seperti **“pada”** untuk menyebut waktu spesifik—seperti jam, tanggal, bulan, atau hari. Kuncinya: **waktu dengan angka spesifik butuh に**, sedangkan waktu relatif seperti “hari ini” atau “besok” **tidak**.',
   beforeAfter:{
    beforeLabel:'Hanya menyebut kegiatan',
    beforeText:'毎朝[まいあさ]、起[お]きます。',
    beforeIsJapanese:true,
    beforeSub:'Setiap pagi saya bangun. (Belum tahu jam berapa)',
    afterLabel:'Tambahkan titik waktu dengan に',
    afterJa:'毎朝[まいあさ]、六時[ろくじ]==に==起[お]きます。',
    afterSub:'Setiap pagi saya bangun pada pukul enam.',
   },
   breakdownTitle:'Bedah kalimat · に menempel tepat di belakang titik waktu',
   tokens:[
    {ja:'毎朝[まいあさ]、',role:'Waktu relatif (tanpa に)',literal:'setiap pagi'},
    {ja:'六時[ろくじ]==に==',role:'Titik waktu spesifik',literal:'pada pukul 6',focus:true},
    {ja:'起[お]きます',role:'Kegiatan',literal:'bangun'},
   ],
  },
  formation:{
   heading:'Pasang に pada waktu spesifik, lepas に pada waktu relatif.',
   lead:'Cara gampang membedakannya: kalau waktunya bisa kamu tunjuk di jam atau kalender dengan **angka** (jam 7, tanggal 5, bulan Juli), pasang **に**. Kalau waktunya bergeser tergantung hari ini (今日[きょう], 明日[あした], 毎日[まいにち]), **jangan** pakai に.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Titik waktu (jam / tanggal)',label:'Kapan terjadinya'},
    {form:'==に==',label:'Partikel titik waktu',focus:true},
    {form:'Kegiatan (V)',label:'Yang dilakukan'},
   ],
   workedParts:['七月[しちがつ]十日[とおか]','==に==','日本[にほん]へ来[き]ました。'],
   workedTranslation:'Saya datang ke Jepang pada tanggal 10 Juli.',
   tables:[
    {
     heading:'Kapan pakai に vs kapan tanpa に',
     headers:['Kategori waktu','Pakai に?','Contoh kalimat'],
     rows:[
      {cells:['Jam, tanggal, bulan, tahun','**Wajib に**','七時[しちじ]==に==起[お]きます。'],jaCols:[2],badge:{text:'Waktu angka',tone:'mint'}},
      {cells:['Hari (月曜日[げつようび] dst.)','**Opsional** (sering dipakai)','日曜日[にちようび]==に==映画[えいが]を見[み]ます。'],jaCols:[2]},
      {cells:['今日[きょう]・明日[あした]・昨日[きのう]・毎日[まいにち]','**Tanpa に**','明日[あした]、学校[がっこう]へ行[い]きます。'],jaCols:[0,2],badge:{text:'Waktu relatif',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'何時[なんじ]==に==寝[ね]ますか。',translation:'Kamu tidur jam berapa?'},
    {speaker:'B',ja:'十一時[じゅういちじ]半[はん]==に==寝[ね]ます。',translation:'Saya tidur jam setengah dua belas.'},
   ],
  },
  examples:{
   heading:'Dipakai terus saat cerita rutinitas dan jadwal.',
   lead:'Dalam satu kalimat kamu bahkan bisa menggabungkan waktu relatif (tanpa に) dengan jam spesifik (pakai に), seperti 明日[あした]、九時[くじ]==に==.',
   sentence:{
    label:'Kalimat · Jadwal pertemuan',
    ja:'明日[あした]、午後[ごご]三時[さんじ]==に==駅[えき]で会[あ]いましょう。',
    translation:'Besok ayo bertemu di stasiun pada pukul tiga sore.',
    note:'明日[あした] tidak memakai に, sedangkan 午後[ごご]三時[さんじ] wajib memakai に.',
   },
   dialogue:{
    label:'Percakapan · Rutinitas pagi',
    turns:[
     {speaker:'A',ja:'毎朝[まいあさ]、何時[なんじ]==に==家[いえ]を出[で]ますか。',translation:'Setiap pagi kamu keluar rumah jam berapa?'},
     {speaker:'B',ja:'八時[はちじ]==に==出[で]ます。',translation:'Saya berangkat jam delapan.'},
    ],
    note:'Kata tanya 何時[なんじ] ikut memakai に (何時[なんじ]に) karena menanyakan titik jam spesifik.',
   },
   reading:{
    label:'Bacaan singkat · Akhir pekan',
    ja:'私[わたし]は平日[へいじつ]、六時[ろくじ]==に==起[お]きます。でも、日曜日[にちようび]は九時[くじ]==に==起[お]きます。来週[らいしゅう]、友達[ともだち]と京都[きょうと]へ行[い]きます。',
    translation:'Pada hari kerja saya bangun jam enam. Tapi hari Minggu saya bangun jam sembilan. Minggu depan saya pergi ke Kyoto bersama teman.',
    note:'Perhatikan 六時[ろくじ]に dan 九時[くじ]に memakai に, sedangkan 来週[らいしゅう] berdiri tanpa に.',
   },
   comparison:{
    heading:'Waktu pakai に vs Waktu tanpa に',
    leftLabel:'Wajib / Lazim pakai に',
    rightLabel:'Tanpa に (waktu relatif)',
    rows:[
     {aspect:'Ciri',left:'Punya **angka jam/kalender** atau nama hari',right:'**Relatif** terhadap hari ini / rutinitas'},
     {aspect:'Contoh',left:'八時[はちじ]==に== · 三月[さんがつ]==に==',right:'今日[きょう] · 明日[あした] · 毎日[まいにち] · 来週[らいしゅう]',ja:true},
     {aspect:'Kata tanya',left:'何時[なんじ]==に== · 何曜日[なんようび]==に==',right:'いつ（tanpa に）',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan tambah に ke 今日/明日',
     wrong:'明日[あした]に映画[えいが]を見[み]ます。',
     right:'==明日[あした]==、映画[えいが]を見[み]ます。',
     reason:'明日[あした] (besok), 今日[きょう] (hari ini), 昨日[きのう] (kemarin), dan 毎日[まいにち] tidak pernah diikuti に.',
    },
    {
     kind:'boundary',
     badge:'いつ tidak memakai に',
     wrong:'いつに日本[にほん]へ来[き]ましたか。',
     right:'==いつ==日本[にほん]へ来[き]ましたか。',
     reason:'いつ (kapan) sudah mencakup makna waktu tanpa に—berbeda dengan 何時[なんじ]==に== yang menanyakan jam spesifik.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan jadwal harianmu.',
   prompt:'Tulis 2 kalimat tentang jam bangun atau tidurmu, gabungkan satu waktu relatif (seperti 毎朝[まいあさ] atau 明日[あした]) dengan satu jam memakai に.',
   aids:[
    {ja:'毎朝[まいあさ]',meaning:'setiap pagi'},
    {ja:'〜時[じ]に',meaning:'pada pukul …'},
    {ja:'起[お]きます',meaning:'bangun'},
    {ja:'勉強[べんきょう]します',meaning:'belajar'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Titik jam/tanggal spesifik menggunakan partikel に.',
    'Kata waktu relatif (今日[きょう], 明日[あした], 毎朝[まいあさ], いつ) tidak diberi に.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Wajib に',value:'Jam, tanggal, bulan, tahun (六時[ろくじ]==に==)',isJa:true},
    {key:'Opsional',value:'Hari (日曜日[にちようび]==に==)',isJa:true},
    {key:'Tanpa に',value:'今日[きょう]・明日[あした]・毎日[まいにち]・今[いま]・いつ',isJa:true},
    {key:'Tanya jam',value:'何時[なんじ]==に== 〜ますか',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan pasang **に** di belakang waktu relatif (**今日[きょう], 明日[あした], 毎日[まいにち], いつ**) atau di belakang durasi waktu (**三時間[さんじかん]**).',
   reminder:{ja:'毎朝[まいあさ]、六時[ろくじ]==に==起[お]きます。',translation:'Setiap pagi saya bangun pukul enam.'},
   relatedTitle:'Partikel waktu lainnya',
   related:[
    {ja:'〜から',meaning:'mulai dari …'},
    {ja:'〜まで',meaning:'sampai …'},
    {ja:'〜ごろ',meaning:'sekitar pukul …'},
   ],
  },
  practiceLead:'Cek jenis kata waktunya: spesifik (angka jam/tanggal → pakai に) atau relatif (今日[きょう]・明日[あした]・毎日[まいにち]・いつ → tanpa に).',
 },

 G015:{
  id:'G015',
  strandLabel:'Partikel · Batas Waktu',
  meaning:{
   heading:'Menandai kapan suatu acara atau rutinitas mulai berlangsung.',
   lead:'Partikel **から** di belakang kata waktu berarti **“mulai dari …”**. Dipakai untuk jam buka toko, jam mulai kelas, atau hari dimulainya sebuah acara.',
   beforeAfter:{
    beforeLabel:'Hanya titik waktu biasa',
    beforeText:'授業[じゅぎょう]は九時[くじ]です。',
    beforeIsJapanese:true,
    beforeSub:'Kelasnya jam sembilan. (Belum jelas mulai atau berakhir)',
    afterLabel:'Tandai waktu mulainya dengan から',
    afterJa:'授業[じゅぎょう]は九時[くじ]==から==です。',
    afterSub:'Kelasnya mulai dari jam sembilan.',
   },
   breakdownTitle:'Bedah kalimat · から menempel langsung di belakang waktu mulai',
   tokens:[
    {ja:'授業[じゅぎょう]は',role:'Acara / kegiatan',literal:'kelas'},
    {ja:'九時[くじ]==から==',role:'Titik mulai',literal:'mulai pukul 9',focus:true},
    {ja:'です',role:'Penutup sopan',literal:'adalah'},
   ],
  },
  formation:{
   heading:'Tempelkan から langsung di belakang waktu mulainya.',
   lead:'Tidak perlu menambahkan に sebelum から. Setelah **Waktu + から**, kamu bisa langsung menutupnya dengan **です** atau melanjutkan dengan kata kerja seperti 始[はじ]まります (dimulai) atau 働[はたら]きます (bekerja).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Waktu mulai',label:'Jam / hari / bulan'},
    {form:'==から==',label:'Mulai dari',focus:true},
    {form:'です / V ます',label:'Penutup / kegiatan'},
   ],
   workedParts:['会議[かいぎ]は二時[にじ]','==から==','始[はじ]まります。'],
   workedTranslation:'Rapat dimulai dari jam dua.',
   tables:[
    {
     heading:'Berbagai ungkapan waktu mulai dengan から',
     headers:['Jenis waktu','Contoh','Arti'],
     rows:[
      {cells:['Jam','銀行[ぎんこう]は九時[くじ]==から==です。','Bank buka mulai jam 9.'],jaCols:[1]},
      {cells:['Hari','休[やす]みは土曜日[どようび]==から==です。','Liburnya mulai hari Sabtu.'],jaCols:[1]},
      {cells:['Bulan','新学期[しんがっき]は四月[しがつ]==から==です。','Semester baru mulai bulan April.'],jaCols:[1]},
      {cells:['Relatif','今日[きょう]==から==日本語[にほんご]を勉強[べんきょう]します。','Mulai hari ini saya belajar bahasa Jepang.'],jaCols:[1],badge:{text:'Bisa!',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'映画[えいが]は何時[なんじ]==から==ですか。',translation:'Filmnya mulai jam berapa?'},
    {speaker:'B',ja:'七時[しちじ]半[はん]==から==です。',translation:'Mulai jam setengah delapan.'},
   ],
  },
  examples:{
   heading:'Cocok untuk jadwal buka, mulai kerja, dan rencana baru.',
   lead:'Berbeda dengan に, partikel **から** boleh menempel pada waktu relatif seperti **今日[きょう]から** (mulai hari ini) atau **来週[らいしゅう]から** (mulai minggu depan).',
   sentence:{
    label:'Kalimat · Jam buka',
    ja:'このカフェは朝[あさ]七時[しちじ]==から==開[あ]いています。',
    translation:'Kafe ini buka mulai jam tujuh pagi.',
    note:'から langsung menandai kapan layanan mulai tersedia.',
   },
   dialogue:{
    label:'Percakapan · Menanyakan jam mulai',
    turns:[
     {speaker:'A',ja:'テストは来週[らいしゅう]の月曜日[げつようび]==から==ですか。',translation:'Apakah ujiannya mulai Senin depan?'},
     {speaker:'B',ja:'はい、月曜日[げつようび]==から==です。',translation:'Ya, mulai hari Senin.'},
    ],
    note:'Sangat ringkas untuk menanyakan kapan suatu jadwal dimulai: 何時[なんじ]から / いつから.',
   },
   reading:{
    label:'Bacaan singkat · Resolusi baru',
    ja:'今日[きょう]==から==毎日[まいにち]三十分[さんじゅっぷん]走[はし]ります。仕事[しごと]は九時[くじ]==から==ですから、朝[あさ]七時[しちじ]に公園[こうえん]へ行[い]きます。',
    translation:'Mulai hari ini saya akan lari 30 menit setiap hari. Karena kerja mulai jam sembilan, jam tujuh pagi saya pergi ke taman.',
    note:'Lihat bagaimana 今日[きょう]から (mulai hari ini) dan 九時[くじ]から (mulai jam 9) sama-sama natural.',
   },
   comparison:{
    heading:'〜に (tepat pada) vs 〜から (mulai dari)',
    leftLabel:'Waktu + に',
    rightLabel:'Waktu + から',
    rows:[
     {aspect:'Fokus',left:'Menandai **titik tepat** kejadian',right:'Menandai **titik awal** kegiatan yang berlanjut'},
     {aspect:'Dengan 今日[きょう]/明日[あした]',left:'**Tidak boleh** (bukan 今日[きょう]に)',right:'**Boleh** (今日[きょう]==から== / 明日[あした]==から==)'},
     {aspect:'Contoh',left:'九時[くじ]==に==来[き]ます。',right:'九時[くじ]==から==働[はたら]きます。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan dobel にから',
     wrong:'九時[くじ]にから仕事[しごと]です。',
     right:'九時[くじ]==から==仕事[しごと]です。',
     reason:'から langsung menempel ke kata waktunya—tidak perlu menambahkan に sebelumnya.',
    },
    {
     kind:'boundary',
     badge:'Bedakan から (mulai) vs から (karena)',
     wrong:'九時[くじ]ですから始[はじ]まります。',
     right:'九時[くじ]==から==始[はじ]まります。',
     reason:'Di belakang nomina waktu, から berarti “mulai dari”; kalau ditaruh setelah です, artinya berubah jadi “karena”.',
    },
   ],
  },
  writing:{
   heading:'Coba tulis jadwal yang dimulai pada waktu tertentu.',
   prompt:'Tulis 2 kalimat memakai から: satu tentang jam mulai kelas/kerja, dan satu tentang rencana yang dimulai hari ini atau besok.',
   aids:[
    {ja:'九時[くじ]から',meaning:'mulai jam 9'},
    {ja:'今日[きょう]から',meaning:'mulai hari ini'},
    {ja:'始[はじ]まります',meaning:'dimulai'},
    {ja:'働[はたら]きます',meaning:'bekerja'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'から menempel langsung di belakang kata waktu tanpa に.',
    'Boleh menggunakan waktu relatif seperti 今日[きょう]から atau 明日[あした]から.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'Waktu + ==から== + です / V',isJa:true},
    {key:'Arti',value:'“Mulai dari …”'},
    {key:'Tanya',value:'何時[なんじ]==から== / いつ==から==',isJa:true},
    {key:'Waktu relatif',value:'今日[きょう]==から== / 来週[らいしゅう]==から== (boleh)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan menyelipkan **に** sebelum から (**九時[くじ]から**, bukan 九時[くじ]にから).',
   reminder:{ja:'授業[じゅぎょう]は九時[くじ]==から==です。',translation:'Kelas mulai dari jam sembilan.'},
   relatedTitle:'Pasangan batas waktu',
   related:[
    {ja:'〜まで',meaning:'sampai …'},
    {ja:'〜から〜まで',meaning:'dari … sampai …'},
    {ja:'〜に',meaning:'tepat pada …'},
   ],
  },
  practiceLead:'Pastikan から menempel langsung pada waktu mulai (tanpa に) dan bedakan maknanya dari titik waktu biasa.',
 },

 G016:{
  id:'G016',
  strandLabel:'Partikel · Batas Waktu',
  meaning:{
   heading:'Menandai sampai kapan suatu kegiatan berlangsung dengan まで.',
   lead:'Partikel **まで** berarti **“sampai / hingga …”**. Dipakai saat sebuah kegiatan terus berlangsung sampai menyentuh batas waktu tertentu—seperti jam tutup toko atau waktu selesai kerja.',
   beforeAfter:{
    beforeLabel:'Belum menyebut batas waktunya',
    beforeText:'毎日[まいにち]、勉強[べんきょう]します。',
    beforeIsJapanese:true,
    beforeSub:'Setiap hari saya belajar. (Sampai jam berapa?)',
    afterLabel:'Tambahkan batas akhir dengan まで',
    afterJa:'毎日[まいにち]、十時[じゅうじ]==まで==勉強[べんきょう]します。',
    afterSub:'Setiap hari saya belajar sampai jam sepuluh.',
   },
   breakdownTitle:'Bedah kalimat · kegiatan berlangsung terus hingga titik まで',
   tokens:[
    {ja:'毎日[まいにち]、',role:'Frekuensi',literal:'setiap hari'},
    {ja:'十時[じゅうじ]==まで==',role:'Batas akhir',literal:'sampai pukul 10',focus:true},
    {ja:'勉強[べんきょう]します',role:'Kegiatan berkelanjutan',literal:'belajar'},
   ],
  },
  formation:{
   heading:'Tempelkan まで langsung di belakang batas waktunya.',
   lead:'Sama seperti から, **まで tidak perlu に sebelumnya** dan boleh menempel pada jam, hari, maupun waktu relatif seperti **明日[あした]まで** (sampai besok).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Batas akhir waktu',label:'Jam / hari / bulan'},
    {form:'==まで==',label:'Sampai / hingga',focus:true},
    {form:'です / V ます',label:'Penutup / kegiatan'},
   ],
   workedParts:['図書館[としょかん]は八時[はちじ]','==まで==','です。'],
   workedTranslation:'Perpustakaan buka sampai jam delapan.',
   tables:[
    {
     heading:'Contoh batas akhir dengan まで',
     headers:['Jenis waktu','Contoh','Arti'],
     rows:[
      {cells:['Jam tutup','スーパーは十一時[じゅういちじ]==まで==です。','Supermarket buka sampai jam 11.'],jaCols:[1]},
      {cells:['Kegiatan terus','五時[ごじ]==まで==会社[かいしゃ]にいます。','Saya ada di kantor sampai jam 5.'],jaCols:[1]},
      {cells:['Hari / tanggal','セールは日曜日[にちようび]==まで==です。','Diskonnya berlangsung sampai hari Minggu.'],jaCols:[1]},
      {cells:['Tanya batas','何時[なんじ]==まで==働[はたら]きますか。','Kamu bekerja sampai jam berapa?'],jaCols:[1],badge:{text:'Tanya',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'郵便局[ゆうびんきょく]は何時[なんじ]==まで==ですか。',translation:'Kantor pos buka sampai jam berapa?'},
    {speaker:'B',ja:'午後[ごご]五時[ごじ]==まで==です。',translation:'Sampai jam lima sore.'},
   ],
  },
  examples:{
   heading:'Tepat untuk jam tutup dan kegiatan yang terus berlangsung.',
   lead:'Bayangkan garis waktu yang terus berjalan tanpa putus sampai berhenti di titik **まで**—misalnya menunggu, belajar, tinggal, atau jam buka.',
   sentence:{
    label:'Kalimat · Jam operasional',
    ja:'銀行[ぎんこう]は午後[ごご]三時[さんじ]==まで==です。',
    translation:'Bank buka sampai jam tiga sore.',
    note:'Sangat ringkas—cukup Waktu + までです tanpa perlu menambah kata kerja “buka”.',
   },
   dialogue:{
    label:'Percakapan · Menunggu teman',
    turns:[
     {speaker:'A',ja:'ここで何時[なんじ]==まで==待[ま]ちますか。',translation:'Kita menunggu di sini sampai jam berapa?'},
     {speaker:'B',ja:'六時[ろくじ]==まで==待[ま]ちましょう。',translation:'Ayo tunggu sampai jam enam.'},
    ],
    note:'Menunggu (待[ま]ちます) berlangsung terus-menerus hingga jam enam, sehingga cocok memakai まで.',
   },
   reading:{
    label:'Bacaan singkat · Libur musim panas',
    ja:'夏休[なつやす]みは八月[はちがつ]三十一日[さんじゅういちにち]==まで==です。それ==まで==に宿題[しゅくだい]をぜんぶ終[お]わらせたいです。',
    translation:'Libur musim panas berlangsung sampai 31 Agustus. Sebelum waktu itu tiba, saya ingin menyelesaikan semua PR.',
    note:'Perhatikan bedanya: まで (berlangsung terus sampai) vs までに (tenggat selesai sebelum batas waktu).',
   },
   comparison:{
    heading:'〜まで (berlangsung sampai) vs 〜までに (tenggat sebelum)',
    leftLabel:'〜まで',
    rightLabel:'〜までに',
    rows:[
     {aspect:'Makna',left:'Kegiatan **terus berjalan** sampai batas itu',right:'Kegiatan selesai **paling lambat** pada batas itu'},
     {aspect:'Contoh',left:'五時[ごじ]==まで==オフィスにいます。',right:'五時[ごじ]==までに==レポートを出[だ]します。',ja:true},
     {aspect:'Terjemahan',left:'Saya di kantor terus sampai jam 5.',right:'Saya kumpulkan laporan paling lambat jam 5.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Tenggat pakai までに, bukan まで',
     wrong:'金曜日[きんようび]までレポートを出[だ]します。',
     right:'金曜日[きんようび]==までに==出[だ]します。',
     reason:'Mengumpulkan laporan adalah aksi satu kali dengan tenggat—pakai **までに**. Pakai **まで** untuk aksi berkelanjutan seperti berada/bekerja/menunggu.',
    },
    {
     kind:'error',
     badge:'Jangan dobel にまで',
     wrong:'五時[ごじ]にまで働[はたら]きます。',
     right:'五時[ごじ]==まで==働[はたら]きます。',
     reason:'まで langsung menempel ke kata waktunya tanpa partikel に di depannya.',
    },
   ],
  },
  writing:{
   heading:'Coba sebutkan batas akhir kegiatanmu.',
   prompt:'Tulis 2 kalimat memakai まで tentang jam tutup suatu tempat atau sampai jam berapa kamu bekerja/belajar.',
   aids:[
    {ja:'〜時[じ]まで',meaning:'sampai pukul …'},
    {ja:'図書館[としょかん]',meaning:'perpustakaan'},
    {ja:'勉強[べんきょう]します',meaning:'belajar'},
    {ja:'待[ま]ちます',meaning:'menunggu'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'まで menempel langsung pada batas waktu tanpa に sebelumnya.',
    'Dipakai untuk kegiatan berkelanjutan atau jam operasional.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'Waktu + ==まで== + です / V',isJa:true},
    {key:'Arti',value:'“Sampai / hingga …” (terus berlangsung)'},
    {key:'Tanya',value:'何時[なんじ]==まで== / いつ==まで==',isJa:true},
    {key:'Tenggat',value:'Pakai ==までに== untuk batas setor/selesai',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Pakai **まで** untuk aksi yang terus berlangsung (menunggu, buka, kerja), dan **までに** untuk batas tenggat (mengumpulkan, pulang).',
   reminder:{ja:'毎日[まいにち]、十時[じゅうじ]==まで==勉強[べんきょう]します。',translation:'Setiap hari saya belajar sampai jam sepuluh.'},
   relatedTitle:'Partikel batas lainnya',
   related:[
    {ja:'〜から',meaning:'mulai dari …'},
    {ja:'〜から〜まで',meaning:'dari … sampai …'},
    {ja:'〜までに',meaning:'paling lambat …'},
   ],
  },
  practiceLead:'Pastikan まで menempel langsung ke batas waktu (tanpa に) dan cocok dengan kegiatan berkelanjutan.',
 },

 G017:{
  id:'G017',
  strandLabel:'Partikel · Rentang Waktu',
  meaning:{
   heading:'Menyebutkan rentang waktu utuh: “dari … sampai …”.',
   lead:'Begitu kamu gabungkan **から** (mulai) dan **まで** (selesai), kamu bisa menjelaskan jam kerja, jam buka, atau masa liburan dalam satu napas: **A から B まで**.',
   beforeAfter:{
    beforeLabel:'Dipecah jadi dua kalimat',
    beforeText:'仕事[しごと]は九時[くじ]からです。五時[ごじ]までです。',
    beforeIsJapanese:true,
    beforeSub:'Kerja mulai jam sembilan. Sampai jam lima.',
    afterLabel:'Gabungkan jadi satu rentang',
    afterJa:'仕事[しごと]は九時[くじ]==から==五時[ごじ]==まで==です。',
    afterSub:'Kerja dari jam sembilan sampai jam lima.',
   },
   breakdownTitle:'Bedah kalimat · dua batas langsung disambung',
   tokens:[
    {ja:'仕事[しごと]は',role:'Topik jadwal',literal:'pekerjaan'},
    {ja:'九時[くじ]==から==',role:'Batas awal',literal:'dari pukul 9',focus:true},
    {ja:'五時[ごじ]==まで==',role:'Batas akhir',literal:'sampai pukul 5',focus:true},
    {ja:'です',role:'Penutup sopan',literal:'adalah'},
   ],
  },
  formation:{
   heading:'Jejerkan A から B まで tanpa jeda partikel tambahan.',
   lead:'Kedua sisi harus memakai satuan yang nyambung (jam ke jam, hari ke hari, bulan ke bulan). Kamu bisa langsung menutupnya dengan **です** atau kata kerja.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Waktu A + ==から==',label:'Awal rentang',focus:true},
    {form:'Waktu B + ==まで==',label:'Akhir rentang',focus:true},
    {form:'です / V ます',label:'Predikat'},
   ],
   workedParts:['月曜日[げつようび]==から==','金曜日[きんようび]==まで==','働[はたら]きます。'],
   workedTranslation:'Saya bekerja dari hari Senin sampai hari Jumat.',
   tables:[
    {
     heading:'Rentang waktu untuk jam, hari, dan bulan',
     headers:['Skala','Contoh kalimat','Arti'],
     rows:[
      {cells:['Jam','昼休[ひるやす]みは十二時[じゅうにじ]==から==一時[いちじ]==まで==です。','Istirahat siang dari jam 12 sampai jam 1.'],jaCols:[1]},
      {cells:['Hari','月曜日[げつようび]==から==金曜日[きんようび]==まで==学校[がっこう]へ行[い]きます。','Saya ke sekolah dari Senin sampai Jumat.'],jaCols:[1]},
      {cells:['Bulan','冬休[ふゆやす]みは十二月[じゅうにがつ]==から==一月[いちがつ]==まで==です。','Libur musim dingin dari Desember sampai Januari.'],jaCols:[1]},
      {cells:['Bertanya','銀行[ぎんこう]は何時[なんじ]==から==何時[なんじ]==まで==ですか。','Bank buka dari jam berapa sampai jam berapa?'],jaCols:[1],badge:{text:'Tanya',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'デパートは何時[なんじ]==から==何時[なんじ]==まで==ですか。',translation:'Department store buka dari jam berapa sampai jam berapa?'},
    {speaker:'B',ja:'十時[じゅうじ]==から==八時[はちじ]==まで==です。',translation:'Dari jam sepuluh sampai jam delapan.'},
   ],
  },
  examples:{
   heading:'Pola andalan untuk papan jam buka dan jadwal kerja.',
   lead:'Saat bertanya tentang jam buka suatu tempat di Jepang, cukup hafalkan satu pertanyaan emas: **何時[なんじ]から何時[なんじ]までですか**.',
   sentence:{
    label:'Kalimat · Jam kerja',
    ja:'私[わたし]は朝[あさ]九時[くじ]==から==夕方[ゆうがた]六時[ろくじ]==まで==働[はたら]きます。',
    translation:'Saya bekerja dari jam sembilan pagi sampai jam enam sore.',
    note:'Tambahkan 朝[あさ] / 夕方[ゆうがた] atau 午前[ごぜん] / 午後[ごご] kalau ingin jamnya makin jelas.',
   },
   dialogue:{
    label:'Percakapan · Mengecek jadwal klinik',
    turns:[
     {speaker:'A',ja:'病院[びょういん]は何曜日[なんようび]==から==何曜日[なんようび]==まで==ですか。',translation:'Rumah sakit buka dari hari apa sampai hari apa?'},
     {speaker:'B',ja:'月曜日[げつようび]==から==土曜日[どようび]==まで==です。日曜日[にちようび]は休[やす]みです。',translation:'Dari Senin sampai Sabtu. Hari Minggu tutup.'},
    ],
    note:'Kata tanya tinggal disesuaikan dengan satuannya: 何時[なんじ] (jam), 何曜日[なんようび] (hari), 何月[なんがつ] (bulan).',
   },
   reading:{
    label:'Bacaan singkat · Jadwal kafe lingkungan',
    ja:'このカフェは午前[ごぜん]八時[はちじ]==から==午後[ごご]九時[くじ]==まで==です。ランチは十一時[じゅういちじ]半[はん]==から==二時[にじ]==まで==です。火曜日[かようび]は休[やす]みです。',
    translation:'Kafe ini buka dari jam 8 pagi sampai jam 9 malam. Menu makan siang tersedia dari jam 11.30 sampai jam 2. Hari Selasa tutup.',
    note:'Papan pengumuman di toko Jepang hampir selalu memakai pola 〜から〜まで.',
   },
   comparison:{
    heading:'Urutan から…まで vs satu sisi saja',
    leftLabel:'A から B まで (lengkap)',
    rightLabel:'A から / B まで (sebagian)',
    rows:[
     {aspect:'Fungsi',left:'Menyebut **rentang penuh** awal hingga akhir',right:'Hanya menyebut **awal saja** atau **akhir saja**'},
     {aspect:'Contoh',left:'九時[くじ]==から==五時[ごじ]==まで==です。',right:'九時[くじ]==から==です。 / 五時[ごじ]==まで==です。',ja:true},
     {aspect:'Urutan',left:'**Selalu から dulu, baru まで**',right:'Berdiri sendiri sesuai kebutuhan'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Urutan terbalik',
     wrong:'五時[ごじ]まで九時[くじ]から働[はたら]きます。',
     right:'九時[くじ]==から==五時[ごじ]==まで==働[はたら]きます。',
     reason:'Dalam bahasa Jepang, awal rentang (**から**) selalu disebut lebih dulu, lalu akhir rentang (**まで**).',
    },
    {
     kind:'boundary',
     badge:'Jangan sisipkan と di tengah',
     wrong:'九時[くじ]からと五時[ごじ]までです。',
     right:'九時[くじ]==から==五時[ごじ]==まで==です。',
     reason:'A から B まで langsung disambung tanpa partikel と atau kata penghubung lain di tengahnya.',
    },
   ],
  },
  writing:{
   heading:'Coba tulis jadwal kerjamu atau belajarmu.',
   prompt:'Tulis 2 kalimat memakai 〜から〜まで untuk menyebutkan jam kerja/kelasmu dan hari aktifmu dalam seminggu.',
   aids:[
    {ja:'〜時[じ]から〜時[じ]まで',meaning:'dari jam … sampai jam …'},
    {ja:'月曜日[げつようび]から金曜日[きんようび]まで',meaning:'Senin sampai Jumat'},
    {ja:'働[はたら]きます',meaning:'bekerja'},
    {ja:'勉強[べんきょう]します',meaning:'belajar'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Urutannya selalu A から lalu B まで tanpa partikel tambahan di tengah.',
    'Kedua titik batas memakai satuan waktu yang sejajar.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'A ==から== B ==まで== + です / V',isJa:true},
    {key:'Tanya jam',value:'何時[なんじ]==から==何時[なんじ]==まで==ですか',isJa:true},
    {key:'Tanya hari',value:'何曜日[なんようび]==から==何曜日[なんようび]==まで==',isJa:true},
    {key:'Urutan',value:'Selalu awal (から) → akhir (まで)'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan membalik urutan jadi まで…から dan jangan menyelipkan **と** atau **に** di antara keduanya.',
   reminder:{ja:'仕事[しごと]は九時[くじ]==から==五時[ごじ]==まで==です。',translation:'Kerja dari jam sembilan sampai jam lima.'},
   relatedTitle:'Pola rentang lainnya',
   related:[
    {ja:'場所[ばしょ]から場所[ばしょ]まで',meaning:'jarak dari tempat A ke B'},
    {ja:'〜から',meaning:'mulai dari …'},
    {ja:'〜まで',meaning:'sampai …'},
   ],
  },
  practiceLead:'Pastikan urutan selalu から lalu まで, tanpa partikel ekstra di tengah, dan dengan satuan waktu yang sepadan.',
 },

 G018:{
  id:'G018',
  strandLabel:'Waktu & Angka · Perkiraan',
  meaning:{
   heading:'Membedakan “sekitar” untuk titik waktu (ごろ) dan durasi/jumlah (ぐらい).',
   lead:'Di bahasa Indonesia keduanya sama-sama **“sekitar / kira-kira”**, tapi di bahasa Jepang wajib dibedakan: pakai **ごろ** untuk **titik waktu** (jam, tanggal, bulan), dan pakai **ぐらい** untuk **durasi atau jumlah**.',
   beforeAfter:{
    beforeLabel:'Waktu pas tanpa perkiraan',
    beforeText:'七時[しちじ]に起[お]きます。',
    beforeIsJapanese:true,
    beforeSub:'Saya bangun tepat jam tujuh.',
    afterLabel:'Perkiraan titik waktu (ごろ)',
    afterJa:'七時[しちじ]==ごろ==起[お]きます。',
    afterSub:'Saya bangun sekitar jam tujuh.',
   },
   breakdownTitle:'Bedah cepat · titik di jam vs panjang durasi',
   tokens:[
    {ja:'七時[しちじ]==ごろ==',role:'Titik waktu (pukul)',literal:'sekitar pukul 7',focus:true},
    {ja:'二時間[にじかん]==ぐらい==',role:'Durasi (lamanya)',literal:'sekitar 2 jam',focus:true},
    {ja:'三千円[さんぜんえん]==ぐらい==',role:'Jumlah / harga',literal:'sekitar 3.000 yen'},
   ],
  },
  formation:{
   heading:'Cek dulu: ini “pukul/kapan” atau “berapa lama/berapa banyak”?',
   lead:'Setelah **〜ごろ**, partikel **に** boleh dihilangkan (dan justru lebih natural tanpa に). Untuk **〜ぐらい** (atau **くらい**), ia langsung menempel di belakang angka durasi atau jumlah.',
   chainTitle:'Perbandingan pola & contoh sejajar',
   chainKind:'compare',
   steps:[
    {form:'Titik waktu + ==ごろ==',label:'Kapan (jam/tanggal)',focus:true},
    {form:'Durasi / Jumlah + ==ぐらい==',label:'Berapa lama / banyak',focus:true},
   ],
   workedParts:['八時[はちじ]==ごろ==出[で]て、','三十分[さんじゅっぷん]==ぐらい==歩[ある]きます。'],
   workedTranslation:'Saya berangkat sekitar jam 8, lalu jalan kaki sekitar 30 menit.',
   tables:[
    {
     heading:'Peta pemakaian ごろ vs ぐらい',
     headers:['Yang diperkirakan','Pakai','Contoh','Arti'],
     rows:[
      {cells:['Titik jam / bulan / tahun','==ごろ==','七時[しちじ]==ごろ== / 四月[しがつ]==ごろ==','sekitar jam 7 / sekitar April'],jaCols:[1,2],badge:{text:'Titik',tone:'mint'}},
      {cells:['Durasi waktu','==ぐらい==','二時間[にじかん]==ぐらい== / 三日[みっか]==ぐらい==','sekitar 2 jam / sekitar 3 hari'],jaCols:[1,2],badge:{text:'Durasi',tone:'sand'}},
      {cells:['Jumlah / harga / orang','==ぐらい==','十人[じゅうにん]==ぐらい== / 千円[せんえん]==ぐらい==','sekitar 10 orang / sekitar 1.000 yen'],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'うちから駅[えき]までどの==ぐらい==かかりますか。',translation:'Dari rumah ke stasiun butuh waktu kira-kira berapa lama?'},
    {speaker:'B',ja:'歩[ある]いて十五分[じゅうごふん]==ぐらい==です。',translation:'Jalan kaki sekitar 15 menit.'},
   ],
  },
  examples:{
   heading:'Keduanya sering muncul berdampingan dalam satu cerita.',
   lead:'Dalam satu kalimat jadwal, **ごろ** memberi tahu jam mulainya, sedangkan **ぐらい** memberi tahu berapa lama kegiatannya berlangsung.',
   sentence:{
    label:'Kalimat · Gabungan titik waktu dan durasi',
    ja:'毎晩[まいばん]、八時[はちじ]==ごろ==から二時間[にじかん]==ぐらい==勉強[べんきょう]します。',
    translation:'Setiap malam saya belajar mulai sekitar jam delapan selama kira-kira dua jam.',
    note:'Perhatikan 八時[はちじ]ごろ (titik jam) berdampingan rapi dengan 二時間[にじかん]ぐらい (durasi).',
   },
   dialogue:{
    label:'Percakapan · Merencanakan pertemuan',
    turns:[
     {speaker:'A',ja:'何時[なんじ]==ごろ==着[つ]きますか。',translation:'Kamu bakal sampai sekitar jam berapa?'},
     {speaker:'B',ja:'三時[さんじ]==ごろ==着[つ]きます。バスで四十分[よんじゅっぷん]==ぐらい==かかります。',translation:'Sekitar jam tiga. Naik bus butuh kira-kira 40 menit.'},
    ],
    note:'何時[なんじ]ごろ menanyakan perkiraan jam, sedangkan どのぐらい menanyakan perkiraan durasi atau jumlah.',
   },
   reading:{
    label:'Bacaan singkat · Belanja akhir pekan',
    ja:'昨日[きのう]、午後[ごご]二時[にじ]==ごろ==スーパーへ行[い]きました。一時間[いちじかん]==ぐらい==買[か]い物[もの]をしました。全部[ぜんぶ]で三千円[さんぜんえん]==ぐらい==でした。',
    translation:'Kemarin saya pergi ke supermarket sekitar jam dua siang. Saya berbelanja sekitar satu jam. Totalnya kira-kira tiga ribu yen.',
    note:'Satu titik waktu (二時[にじ]ごろ) dan dua ukuran jumlah/durasi (一時間[いちじかん]ぐらい, 三千円[さんぜんえん]ぐらい).',
   },
   comparison:{
    heading:'ごろ vs ぐらい (くらい)',
    leftLabel:'〜ごろ',
    rightLabel:'〜ぐらい (くらい)',
    rows:[
     {aspect:'Dipakai untuk',left:'**Titik waktu** (jam, tanggal, bulan, tahun)',right:'**Durasi & jumlah** (berapa jam, orang, yen)'},
     {aspect:'Kata tanya',left:'何時[なんじ]==ごろ== (sekitar jam berapa)',right:'どの==ぐらい== (kira-kira berapa lama/banyak)',ja:true},
     {aspect:'Contoh',left:'十時[じゅうじ]==ごろ==寝[ね]ます。',right:'七時間[しちじかん]==ぐらい==寝[ね]ます。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Tertukar pada durasi',
     wrong:'二時間[にじかん]ごろ勉強[べんきょう]します。',
     right:'二時間[にじかん]==ぐらい==勉強[べんきょう]します。',
     reason:'二時間[にじかん] adalah durasi (lamanya 2 jam), bukan titik jam—wajib memakai **ぐらい**.',
    },
    {
     kind:'error',
     badge:'Tertukar pada titik jam',
     wrong:'七時[しちじ]ぐらい起[お]きます。',
     right:'七時[しちじ]==ごろ==起[お]きます。',
     reason:'七時[しちじ] adalah titik pukul 7—pilihan paling tepat dan standar adalah **ごろ**.',
    },
   ],
  },
  writing:{
   heading:'Coba pakai ごろ dan ぐらい dalam satu cerita pendek.',
   prompt:'Tulis 1–2 kalimat yang memuat perkiraan jam kegiatanmu (pakai ごろ) dan perkiraan durasinya (pakai ぐらい).',
   aids:[
    {ja:'〜時[じ]ごろ',meaning:'sekitar pukul …'},
    {ja:'〜時間[じかん]ぐらい',meaning:'sekitar … jam'},
    {ja:'〜分[ふん]ぐらい',meaning:'sekitar … menit'},
    {ja:'寝[ね]ます',meaning:'tidur'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Titik waktu (jam/bulan) memakai ごろ.',
    'Durasi atau jumlah (〜時間[じかん], 〜分[ふん], 〜円[えん]) memakai ぐらい.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Titik waktu',value:'七時[しちじ]==ごろ== (sekitar pukul 7)',isJa:true},
    {key:'Durasi',value:'二時間[にじかん]==ぐらい== (sekitar 2 jam)',isJa:true},
    {key:'Jumlah / harga',value:'千円[せんえん]==ぐらい== (sekitar 1.000 yen)',isJa:true},
    {key:'Tanya durasi',value:'どの==ぐらい== (berapa lama/banyak)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'**ごろ = titik di jam/kalender** (七時[しちじ]ごろ), **ぐらい = panjang durasi atau banyaknya jumlah** (七時間[しちじかん]ぐらい). Jangan tertukar!',
   reminder:{ja:'八時[はちじ]==ごろ==から二時間[にじかん]==ぐらい==勉強[べんきょう]します。',translation:'Saya belajar dari sekitar jam 8 selama sekitar 2 jam.'},
   relatedTitle:'Ungkapan perkiraan lain',
   related:[
    {ja:'〜くらい',meaning:'varian lain dari ぐらい'},
    {ja:'どのぐらい',meaning:'kira-kira berapa lama/banyak'},
    {ja:'〜時[じ]に',meaning:'tepat pada pukul …'},
   ],
  },
  practiceLead:'Bedakan dengan teliti apakah angkanya menunjukkan titik waktu (ごろ) atau durasi/jumlah (ぐらい).',
 },
};
