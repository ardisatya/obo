export default {
 G026:{
  id:'G026',
  strandLabel:'Partikel · Arah & Perjalanan',
  meaning:{
   heading:'Menyebut arah tujuan perjalanan dengan へ (“ke”).',
   lead:'Saat kamu memakai kata kerja perpindahan seperti **行[い]きます** (pergi), **来[き]ます** (datang), atau **帰[かえ]ります** (pulang), tandai arah tujuannya dengan partikel **へ**—ingat, huruf へ sebagai partikel selalu dibaca **“e”**, bukan “he”.',
   beforeAfter:{
    beforeLabel:'Hanya menyebut kata kerja',
    beforeText:'明日[あした]、行[い]きます。',
    beforeIsJapanese:true,
    beforeSub:'Besok saya pergi. (Ke mana?)',
    afterLabel:'Tambahkan arah tujuan dengan へ',
    afterJa:'明日[あした]、京都[きょうと]==へ==行[い]きます。',
    afterSub:'Besok saya pergi ke Kyoto.',
   },
   breakdownTitle:'Bedah kalimat · tujuan dulu + へ, lalu verba gerak',
   tokens:[
    {ja:'明日[あした]、',role:'Waktu (tanpa に)',literal:'besok'},
    {ja:'京都[きょうと]==へ==',role:'Arah tujuan (dibaca “e”)',literal:'ke Kyoto',focus:true},
    {ja:'行[い]きます',role:'Verba gerak',literal:'pergi'},
   ],
  },
  formation:{
   heading:'Tempelkan へ langsung di belakang nama tempat tujuan.',
   lead:'Hanya tiga kata kerja inti yang paling sering berpasangan dengan **へ**: **行[い]きます** (pergi), **来[き]ます** (datang), dan **帰[かえ]ります** (pulang).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Tempat tujuan',label:'Kota / gedung / rumah'},
    {form:'==へ==',label:'“Ke” (baca “e”)',focus:true},
    {form:'行[い]く・来[く]る・帰[かえ]る',label:'Verba gerak'},
   ],
   workedParts:['日本[にほん]','==へ==','来[き]ました。'],
   workedTranslation:'Saya datang ke Jepang.',
   tables:[
    {
     heading:'Tiga verba perpindahan utama dengan へ',
     headers:['Verba','Contoh kalimat','Arti'],
     rows:[
      {cells:['行[い]きます (pergi)','毎日[まいにち]、学校[がっこう]==へ==行[い]きます。','Setiap hari saya pergi ke sekolah.'],jaCols:[1]},
      {cells:['来[き]ます (datang)','友達[ともだち]が家[いえ]==へ==来[き]ます。','Teman datang ke rumah.'],jaCols:[1]},
      {cells:['帰[かえ]ります (pulang)','六時[ろくじ]にうち==へ==帰[かえ]ります。','Jam enam saya pulang ke rumah.'],jaCols:[1]},
      {cells:['Tanya tujuan','どこ==へ==行[い]きますか。','Kamu mau pergi ke mana?'],jaCols:[1],badge:{text:'Tanya',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'日曜日[にちようび]、どこ==へ==行[い]きましたか。',translation:'Hari Minggu kemarin kamu pergi ke mana?'},
    {speaker:'B',ja:'どこ==へ==も行[い]きませんでした。',translation:'Saya tidak pergi ke mana-mana.'},
   ],
  },
  examples:{
   heading:'Dipakai setiap kali bercerita soal pergi, datang, dan pulang.',
   lead:'Perhatikan juga ungkapan **どこへも行[い]きません** (“tidak pergi ke mana-mana”): へ boleh tetap ada atau disingkat jadi どこも行[い]きません.',
   sentence:{
    label:'Kalimat · Pulang ke negara asal',
    ja:'来月[らいげつ]、国[くに]==へ==帰[かえ]ります。',
    translation:'Bulan depan saya pulang ke negara asal.',
    note:'帰[かえ]ります khusus dipakai untuk kembali ke rumah, kampung halaman, atau negara asal.',
   },
   dialogue:{
    label:'Percakapan · Rencana liburan',
    turns:[
     {speaker:'A',ja:'夏休[なつやす]みにどこ==へ==行[い]きますか。',translation:'Libur musim panas kamu mau pergi ke mana?'},
     {speaker:'B',ja:'北海道[ほっかいどう]==へ==行[い]きます。',translation:'Saya pergi ke Hokkaido.'},
    ],
    note:'へ memberi nuansa arah tujuan perjalanan (“menuju ke …”).',
   },
   reading:{
    label:'Bacaan singkat · Jadwal hari ini',
    ja:'朝[あさ]、八時[はちじ]に会社[かいしゃ]==へ==行[い]きます。午後[ごご]は駅[えき]の近[ちか]くの銀行[ぎんこう]==へ==行[い]きます。七時[しちじ]ごろ家[いえ]==へ==帰[かえ]ります。',
    translation:'Pagi jam delapan saya pergi ke kantor. Siangnya saya pergi ke bank dekat stasiun. Sekitar jam tujuh saya pulang ke rumah.',
    note:'Setiap tujuan perjalanan ditandai rapi dengan へ tepat sebelum kata kerja gerak.',
   },
   comparison:{
    heading:'へ (arah gerak) vs で (tempat aksi)',
    leftLabel:'Tempat + へ',
    rightLabel:'Tempat + で',
    rows:[
     {aspect:'Kata kerja',left:'**Perpindahan** (行[い]く・来[く]る・帰[かえ]る)',right:'**Aktivitas di tempat** (食[た]べる・買[か]う・勉強[べんきょう]する)'},
     {aspect:'Contoh',left:'スーパー==へ==行[い]きます。',right:'スーパー==で==買[か]います。',ja:true},
     {aspect:'Arti',left:'Pergi ke supermarket.',right:'Membeli di supermarket.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Tulis へ, bukan え',
     wrong:'東京[とうきょう]え行[い]きます。',
     right:'東京[とうきょう]==へ==行[い]きます。',
     reason:'Meskipun dibaca “e”, partikel arah tujuan wajib ditulis dengan huruf **へ**, bukan え.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai へ untuk aksi diam di tempat',
     wrong:'図書館[としょかん]へ勉強[べんきょう]します。',
     right:'図書館[としょかん]==で==勉強[べんきょう]します。',
     reason:'勉強[べんきょう]します bukan kata kerja perpindahan—tempat berlangsungnya aksi memakai **で**.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan ke mana kamu pergi minggu ini.',
   prompt:'Tulis 2 kalimat memakai Tempat + へ dengan kata kerja 行[い]きます, 来[き]ます, atau 帰[かえ]ります.',
   aids:[
    {ja:'学校[がっこう]へ',meaning:'ke sekolah'},
    {ja:'スーパーへ',meaning:'ke supermarket'},
    {ja:'行[い]きます',meaning:'pergi'},
    {ja:'帰[かえ]ります',meaning:'pulang'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menulis partikel へ (bukan え) di belakang tempat tujuan.',
    'Berpasangan dengan kata kerja perpindahan (行[い]く・来[く]る・帰[かえ]る).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'Tempat + ==へ== + 行[い]く / 来[く]る / 帰[かえ]る',isJa:true},
    {key:'Ejaan',value:'Tulis ==へ==, baca “e”',isJa:true},
    {key:'Tanya',value:'どこ==へ==行[い]きますか',isJa:true},
    {key:'Tidak ke mana-mana',value:'どこ（==へ==）も行[い]きません',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu tulis **へ** (bukan え) dan pakai khusus untuk **arah perpindahan**, bukan tempat aktivitas (**図書館[としょかん]で勉強[べんきょう]します**).',
   reminder:{ja:'明日[あした]、京都[きょうと]==へ==行[い]きます。',translation:'Besok saya pergi ke Kyoto.'},
   relatedTitle:'Partikel perjalanan lainnya',
   related:[
    {ja:'Tempat に 行[い]く',meaning:'titik tujuan (lebih fokus titik sampai)'},
    {ja:'Tempat から',meaning:'dari tempat asal'},
    {ja:'Tempat で',meaning:'beraktivitas di tempat'},
   ],
  },
  practiceLead:'Pastikan へ (dibaca “e”) dipakai di belakang tujuan perjalanan dan berpasangan dengan verba perpindahan.',
 },

 G027:{
  id:'G027',
  strandLabel:'Partikel · Titik Tujuan',
  meaning:{
   heading:'Menyebut titik tujuan akhir perjalanan dengan に.',
   lead:'Selain へ, partikel **に** juga sangat sering dipakai dengan **行[い]きます・来[き]ます・帰[かえ]ります**. Kalau へ menyorot **arah menuju**, **に** menyorot **titik tujuan yang dicapai**.',
   beforeAfter:{
    beforeLabel:'Fokus arah perjalanan (へ)',
    beforeText:'駅[えき]へ行[い]きます。',
    beforeIsJapanese:true,
    beforeSub:'Pergi menuju ke arah stasiun.',
    afterLabel:'Fokus titik tujuan (に)',
    afterJa:'駅[えき]==に==行[い]きます。',
    afterSub:'Pergi ke stasiun (titik tujuannya adalah stasiun).',
   },
   breakdownTitle:'Bedah kalimat · に menempel di tempat tujuan yang dituju',
   tokens:[
    {ja:'午後[ごご]、',role:'Waktu',literal:'siang hari'},
    {ja:'郵便局[ゆうびんきょく]==に==',role:'Titik tujuan',literal:'ke kantor pos',focus:true},
    {ja:'行[い]きます',role:'Verba gerak',literal:'pergi'},
   ],
  },
  formation:{
   heading:'Tempelkan に tepat di belakang nama tujuan sebelum verba gerak.',
   lead:'Untuk 行[い]きます・来[き]ます・帰[かえ]ります, baik **に** maupun **へ** sama-sama benar. Tapi khusus kata kerja seperti **着[つ]きます** (tiba), **入[はい]ります** (masuk), dan **乗[の]ります** (naik kendaraan), kamu **wajib memakai に**.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Tempat tujuan',label:'Titik yang dicapai'},
    {form:'==に==',label:'Partikel tujuan',focus:true},
    {form:'行[い]く・来[く]る・着[つ]く',label:'Verba gerak / tiba'},
   ],
   workedParts:['三時[さんじ]に空港[くうこう]','==に==','着[つ]きます。'],
   workedTranslation:'Tiba di bandara pada pukul tiga.',
   tables:[
    {
     heading:'Verba yang cocok (dan wajib) memakai Tempat + に',
     headers:['Verba','Pakai へ bisa?','Contoh kalimat'],
     rows:[
      {cells:['行[い]きます・来[き]ます・帰[かえ]ります','Bisa へ atau ==に==','明日[あした]、大阪[おおさか]==に==行[い]きます。'],jaCols:[2]},
      {cells:['着[つ]きます (tiba)','**Wajib に**','九時[くじ]に駅[えき]==に==着[つ]きました。'],jaCols:[2],badge:{text:'Wajib に',tone:'mint'}},
      {cells:['入[はい]ります (masuk)','**Wajib に**','部屋[へや]==に==入[はい]ります。'],jaCols:[2],badge:{text:'Wajib に',tone:'mint'}},
      {cells:['乗[の]ります (naik)','**Wajib に**','電車[でんしゃ]==に==乗[の]ります。'],jaCols:[2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'何時[なんじ]にホテル==に==着[つ]きますか。',translation:'Jam berapa kita tiba di hotel?'},
    {speaker:'B',ja:'五時[ごじ]ごろ着[つ]きます。',translation:'Sekitar jam lima.'},
   ],
  },
  examples:{
   heading:'Sangat natural di percakapan sehari-hari Jepang modern.',
   lead:'Di obrolan harian, orang Jepang sebenarnya lebih sering mengucapkan **学校[がっこう]に行[い]きます** atau **日本[にほん]に来[き]ました** memakai **に** dibanding へ.',
   sentence:{
    label:'Kalimat · Pergi ke tempat tujuan',
    ja:'週末[しゅうまつ]、友達[ともだち]と海[うみ]==に==行[い]きます。',
    translation:'Akhir pekan saya pergi ke pantai bersama teman.',
    note:'海[うみ]に行[い]きます terdengar santai dan sangat alami dalam percakapan sehari-hari.',
   },
   dialogue:{
    label:'Percakapan · Datang ke Jepang',
    turns:[
     {speaker:'A',ja:'いつ日本[にほん]==に==来[き]ましたか。',translation:'Kapan kamu datang ke Jepang?'},
     {speaker:'B',ja:'去年[きょねん]の九月[くがつ]に来[き]ました。',translation:'Saya datang September tahun lalu.'},
    ],
    note:'Baik 日本[にほん]に来[き]ました maupun 日本[にほん]へ来[き]ました sama-sama benar dan sering dipakai.',
   },
   reading:{
    label:'Bacaan singkat · Perjalanan naik kereta',
    ja:'朝[あさ]七時[しちじ]にバス==に==乗[の]ります。七時[しちじ]半[はん]に駅[えき]==に==着[つ]きます。それから、会社[かいしゃ]==に==行[い]きます。',
    translation:'Jam tujuh pagi saya naik bus. Jam setengah delapan saya tiba di stasiun. Setelah itu saya pergi ke kantor.',
    note:'Perhatikan 乗[の]ります (naik) dan 着[つ]きます (tiba) mutlak butuh に, sedangkan 行[い]きます juga sangat mulus dengan に.',
   },
   comparison:{
    heading:'Tempat + に vs Tempat + へ',
    leftLabel:'Tempat + に',
    rightLabel:'Tempat + へ',
    rows:[
     {aspect:'Nuansa',left:'Fokus pada **titik tujuan / tiba**',right:'Fokus pada **arah menuju** suatu tempat'},
     {aspect:'Dengan 着[つ]く / 入[はい]る / 乗[の]る',left:'**Wajib に**',right:'**Tidak bisa** pakai へ'},
     {aspect:'Contoh',left:'駅[えき]==に==着[つ]きます。',right:'駅[えき]==へ==行[い]きます。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'着きます tidak bisa pakai へ',
     wrong:'空港[くうこう]へ着[つ]きました。',
     right:'空港[くうこう]==に==着[つ]きました。',
     reason:'着[つ]きます (tiba) menyorot titik kedatangan persis, jadi harus memakai **に**, bukan へ.',
    },
    {
     kind:'boundary',
     badge:'Aksi di tempat tetap で',
     wrong:'レストランに食[た]べます。',
     right:'レストラン==で==食[た]べます。',
     reason:'に dipakai untuk tujuan perjalanan (レストランに行[い]きます), bukan untuk tempat berlangsungnya makan (レストランで食[た]べます).',
    },
   ],
  },
  writing:{
   heading:'Coba buat kalimat tujuan dan kedatangan dengan に.',
   prompt:'Tulis 2 kalimat memakai Tempat + に: satu dengan 行[い]きます/来[き]ます dan satu dengan 着[つ]きます atau 入[はい]ります.',
   aids:[
    {ja:'駅[えき]に',meaning:'di/ke stasiun'},
    {ja:'日本[にほん]に',meaning:'ke Jepang'},
    {ja:'着[つ]きます',meaning:'tiba'},
    {ja:'行[い]きます',meaning:'pergi'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan に tepat di belakang tempat tujuan.',
    'Tidak memakai に untuk tempat kegiatan aktif seperti makan atau belanja.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Perpindahan',value:'Tempat + ==に== + 行[い]く / 来[く]る / 帰[かえ]る',isJa:true},
    {key:'Wajib に',value:'==に==着[つ]く (tiba) · ==に==入[はい]る (masuk) · ==に==乗[の]る (naik)',isJa:true},
    {key:'Nuansa',value:'Menyorot titik tujuan akhir'},
    {key:'Lawan',value:'Tempat aktivitas aktif → pakai で'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'**着[つ]きます, 入[はい]ります, dan 乗[の]ります** selalu memakai **に** (bukan へ), dan jangan tertukar dengan **で** untuk aktivitas di tempat.',
   reminder:{ja:'三時[さんじ]に駅[えき]==に==着[つ]きます。',translation:'Saya tiba di stasiun pukul tiga.'},
   relatedTitle:'Partikel perjalanan terkait',
   related:[
    {ja:'Tempat へ',meaning:'arah perjalanan'},
    {ja:'Tempat で',meaning:'tempat beraktivitas'},
    {ja:'乗[の]り物[もの]で',meaning:'naik kendaraan (cara)'},
   ],
  },
  practiceLead:'Perhatikan kata kerjanya: titik tujuan/tiba/masuk memakai に, sedangkan aktivitas yang dilakukan di tempat memakai で.',
 },

 G028:{
  id:'G028',
  strandLabel:'Partikel · Alat & Kendaraan',
  meaning:{
   heading:'Menyebut kendaraan yang kamu naiki dengan で (“naik / dengan”).',
   lead:'Untuk bilang pergi **“naik kereta”**, **“naik bus”**, atau **“naik sepeda”**, cukup tempelkan **で** di belakang nama kendaraannya. Pengecualiannya cuma satu: **jalan kaki** tidak pakai で, melainkan **歩[ある]いて**.',
   beforeAfter:{
    beforeLabel:'Hanya menyebut tujuan',
    beforeText:'毎日[まいにち]、会社[かいしゃ]へ行[い]きます。',
    beforeIsJapanese:true,
    beforeSub:'Setiap hari saya pergi ke kantor. (Naik apa?)',
    afterLabel:'Tambahkan kendaraan dengan で',
    afterJa:'毎日[まいにち]、電車[でんしゃ]==で==会社[かいしゃ]へ行[い]きます。',
    afterSub:'Setiap hari saya pergi ke kantor naik kereta.',
   },
   breakdownTitle:'Bedah kalimat · kendaraan (で) biasanya ditaruh sebelum tujuan',
   tokens:[
    {ja:'毎日[まいにち]、',role:'Waktu',literal:'setiap hari'},
    {ja:'電車[でんしゃ]==で==',role:'Sarana transportasi',literal:'dengan / naik kereta',focus:true},
    {ja:'会社[かいしゃ]へ',role:'Tujuan',literal:'ke kantor'},
    {ja:'行[い]きます',role:'Verba gerak',literal:'pergi'},
   ],
  },
  formation:{
   heading:'Tempelkan で di belakang kendaraan—khusus jalan kaki pakai 歩[ある]いて.',
   lead:'Partikel **で** di sini bermakna **“menggunakan sarana / alat”**. Karena jalan kaki bukan kendaraan, bahasa Jepang memakai bentuk て dari berjalan (**歩[ある]いて**) tanpa で.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Kendaraan',label:'電車[でんしゃ] / バス / 自転車[じてんしゃ]'},
    {form:'==で==',label:'“Naik / dengan”',focus:true},
    {form:'Tujuan + 行[い]く・来[く]る',label:'Perpindahan'},
   ],
   workedParts:['自転車[じてんしゃ]','==で==','学校[がっこう]へ行[い]きます。'],
   workedTranslation:'Saya pergi ke sekolah naik sepeda.',
   tables:[
    {
     heading:'Sarana transportasi umum & pengecualian jalan kaki',
     headers:['Cara pergi','Ungkapan Jepang','Arti'],
     rows:[
      {cells:['Kereta','電車[でんしゃ]==で==行[い]きます。','Pergi naik kereta.'],jaCols:[1]},
      {cells:['Bus / taksi','バス==で==行[い]きます。 / タクシー==で==帰[かえ]ります。','Pergi naik bus / pulang naik taksi.'],jaCols:[1]},
      {cells:['Pesawat / kapal','飛行機[ひこうき]==で==日本[にほん]へ来[き]ました。','Datang ke Jepang naik pesawat.'],jaCols:[1]},
      {cells:['Jalan kaki','==歩[ある]いて==駅[えき]へ行[い]きます。','Pergi ke stasiun dengan jalan kaki.'],jaCols:[1],badge:{text:'Tanpa で',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'何[なん]==で==会社[かいしゃ]へ行[い]きますか。',translation:'Kamu pergi ke kantor naik apa?'},
    {speaker:'B',ja:'地下鉄[ちかてつ]==で==行[い]きます。',translation:'Saya naik kereta bawah tanah.'},
   ],
  },
  examples:{
   heading:'Sangat sering muncul saat ngobrol soal berangkat kerja atau jalan-jalan.',
   lead:'Untuk menanyakan “naik apa?”, pakai **何[なん]で** (perhatikan bacaannya **なんで**, bukan なにで).',
   sentence:{
    label:'Kalimat · Perjalanan antarkota',
    ja:'新幹線[しんかんせん]==で==大阪[おおさか]へ行[い]きました。',
    translation:'Saya pergi ke Osaka naik Shinkansen.',
    note:'Kendaraan apa pun—dari sepeda sampai pesawat—memakai で.',
   },
   dialogue:{
    label:'Percakapan · Menanyakan transportasi harian',
    turns:[
     {speaker:'A',ja:'いつも何[なん]==で==大学[だいがく]へ来[き]ますか。',translation:'Biasanya kamu datang ke kampus naik apa?'},
     {speaker:'B',ja:'バス==で==来[き]ます。でも、天気[てんき]がいい日[ひ]は==歩[ある]いて==来[き]ます。',translation:'Naik bus. Tapi kalau cuacanya cerah, saya jalan kaki.'},
    ],
    note:'Lihat kontras rapi antara バスで (pakai で) dan 歩[ある]いて (tanpa で).',
   },
   reading:{
    label:'Bacaan singkat · Liburan ke Okinawa',
    ja:'先週[せんしゅう]、飛行機[ひこうき]==で==沖縄[おきなわ]へ行[い]きました。空港[くうこう]からホテルまでタクシー==で==行[い]きました。海[うみ]までは==歩[ある]いて==五分[ごふん]でした。',
    translation:'Minggu lalu saya pergi ke Okinawa naik pesawat. Dari bandara ke hotel saya naik taksi. Sampai ke pantai hanya lima menit jalan kaki.',
    note:'で untuk pesawat dan taksi, lalu 歩[ある]いて untuk jalan kaki.',
   },
   comparison:{
    heading:'Kendaraan + で + 行[い]く vs Kendaraan + に + 乗[の]る',
    leftLabel:'Kendaraan + で + 行[い]きます',
    rightLabel:'Kendaraan + に + 乗[の]ります',
    rows:[
     {aspect:'Fokus',left:'**Cara/sarana** menuju suatu tujuan',right:'**Aksi naik** ke dalam kendaraan itu'},
     {aspect:'Contoh',left:'バス==で==学校[がっこう]へ行[い]きます。',right:'駅[えき]でバス==に==乗[の]ります。',ja:true},
     {aspect:'Arti',left:'Pergi ke sekolah naik bus.',right:'Naik bus di stasiun.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jalan kaki jangan pakai で',
     wrong:'足[あし]で学校[がっこう]へ行[い]きます。',
     right:'==歩[ある]いて==学校[がっこう]へ行[い]きます。',
     reason:'Untuk “jalan kaki”, bahasa Jepang tidak memakai 足[あし]で—pakailah **歩[ある]いて** (tanpa で).',
    },
    {
     kind:'boundary',
     badge:'Tertukar で dan に pada 乗ります',
     wrong:'電車[でんしゃ]で乗[の]ります。',
     right:'電車[でんしゃ]==に==乗[の]ります。',
     reason:'で berpasangan dengan 行[い]きます・来[き]ます・帰[かえ]ります, sedangkan 乗[の]ります (naik) selalu memakai **に**.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan transportasi harianmu.',
   prompt:'Tulis 2 kalimat tentang kendaraan yang kamu pakai ke sekolah/kantor (pakai で) dan satu tempat yang kamu datangi dengan jalan kaki (歩[ある]いて).',
   aids:[
    {ja:'電車[でんしゃ]で',meaning:'naik kereta'},
    {ja:'バスで',meaning:'naik bus'},
    {ja:'バイクで',meaning:'naik motor'},
    {ja:'歩[ある]いて',meaning:'jalan kaki'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Setiap kendaraan menggunakan partikel で sebelum 行[い]く・来[く]る・帰[かえ]る.',
    'Jalan kaki menggunakan 歩[ある]いて tanpa partikel で.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Kendaraan',value:'Kendaraan + ==で== + 行[い]く / 来[く]る / 帰[かえ]る',isJa:true},
    {key:'Jalan kaki',value:'==歩[ある]いて== + 行[い]く (tanpa で)',isJa:true},
    {key:'Tanya sarana',value:'何[なん]==で==行[い]きますか',isJa:true},
    {key:'Aksi naik',value:'Kendaraan + に 乗[の]ります',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Khusus **jalan kaki** selalu pakai **歩[ある]いて** (bukan 足[あし]で / 歩[ある]いてで), dan verba **乗[の]ります** memakai **に**.',
   reminder:{ja:'毎日[まいにち]、電車[でんしゃ]==で==会社[かいしゃ]へ行[い]きます。',translation:'Setiap hari saya pergi ke kantor naik kereta.'},
   relatedTitle:'Ungkapan cara pergi lainnya',
   related:[
    {ja:'どうやって',meaning:'bagaimana cara perginya'},
    {ja:'道具[どうぐ]で',meaning:'dengan alat (はしで)'},
    {ja:'〜から〜まで',meaning:'rute dari … ke …'},
   ],
  },
  practiceLead:'Gunakan で untuk sarana kendaraan bersama verba gerak, tapi ingat pengecualian 歩[ある]いて untuk jalan kaki.',
 },

 G029:{
  id:'G029',
  strandLabel:'Partikel · Pendamping',
  meaning:{
   heading:'Menyebut dengan siapa kamu melakukan kegiatan memakai と.',
   lead:'Partikel **と** di belakang nama orang berarti **“bersama / dengan …”**. Kalau dilakukan sendirian, kamu tidak memakai と—cukup pakai **一人[ひとり]で** (“sendirian”).',
   beforeAfter:{
    beforeLabel:'Belum menyebut pendamping',
    beforeText:'日本[にほん]へ来[き]ました。',
    beforeIsJapanese:true,
    beforeSub:'Saya datang ke Jepang. (Bersama siapa?)',
    afterLabel:'Tambahkan pendamping dengan と',
    afterJa:'家族[かぞく]==と==日本[にほん]へ来[き]ました。',
    afterSub:'Saya datang ke Jepang bersama keluarga.',
   },
   breakdownTitle:'Bedah kalimat · Orang + と (boleh ditambah 一緒[いっしょ]に)',
   tokens:[
    {ja:'家族[かぞく]==と==',role:'Pendamping',literal:'bersama keluarga',focus:true},
    {ja:'（一緒[いっしょ]に）',role:'Penegas (opsional)',literal:'bersama-sama'},
    {ja:'日本[にほん]へ来[き]ました',role:'Kegiatan',literal:'datang ke Jepang'},
   ],
  },
  formation:{
   heading:'Tempelkan と pada orangnya; untuk sendirian pakai 一人[ひとり]で.',
   lead:'Kamu boleh menambahkan **一緒[いっしょ]に** setelah Orang + と agar nuansa “bareng-bareng” makin hangat (**友達[ともだち]と一緒[いっしょ]に**). Ingat juga pengecualian: **一人[ひとり]で** (sendirian) memakai で, bukan と.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Orang',label:'友達[ともだち] / 家族[かぞく] / 田中[たなか]さん'},
    {form:'==と==',label:'“Bersama”',focus:true},
    {form:'(一緒[いっしょ]に) + V',label:'Kegiatan bersama'},
   ],
   workedParts:['友達[ともだち]','==と==','映画[えいが]を見[み]ます。'],
   workedTranslation:'Saya menonton film bersama teman.',
   tables:[
    {
     heading:'Berbagai ungkapan pendamping & sendirian',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {cells:['Bersama orang','彼女[かのじょ]==と==買[か]い物[もの]をします。','Belanja bersama pacar.'],jaCols:[1]},
      {cells:['Ditegaskan bareng','同僚[どうりょう]==と一緒[いっしょ]に==昼[ひる]ごはんを食[た]べます。','Makan siang bareng rekan kerja.'],jaCols:[1]},
      {cells:['Sendirian','==一人[ひとり]で==図書館[としょかん]へ行[い]きます。','Pergi ke perpustakaan sendirian.'],jaCols:[1],badge:{text:'Pakai で',tone:'sand'}},
      {cells:['Tanya siapa','誰[だれ]==と==日本[にほん]へ来[き]ましたか。','Kamu datang ke Jepang bersama siapa?'],jaCols:[1],badge:{text:'Tanya',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'日曜日[にちようび]、誰[だれ]==と==買[か]い物[もの]に行[い]きましたか。',translation:'Hari Minggu kamu pergi belanja sama siapa?'},
    {speaker:'B',ja:'姉[あね]==と==行[い]きました。',translation:'Saya pergi bersama kakak perempuan.'},
   ],
  },
  examples:{
   heading:'Membuat cerita aktivitas terasa hidup dan personal.',
   lead:'Selain dengan kata kerja perjalanan, **Orang + と** cocok untuk hampir semua aktivitas bersama: makan, belajar, olahraga, nonton, hingga mengobrol.',
   sentence:{
    label:'Kalimat · Aktivitas akhir pekan',
    ja:'土曜日[どようび]、友達[ともだち]==と==テニスをします。',
    translation:'Hari Sabtu saya bermain tenis bersama teman.',
    note:'Tanpa 一緒[いっしょ]に pun, 友達[ともだち]と sudah jelas berarti “bersama teman”.',
   },
   dialogue:{
    label:'Percakapan · Mengajak atau mengecek pendamping',
    turns:[
     {speaker:'A',ja:'一人[ひとり]で旅行[りょこう]に行[い]きますか。',translation:'Kamu pergi jalan-jalan sendirian?'},
     {speaker:'B',ja:'いいえ、大学[だいがく]の友達[ともだち]==と一緒[いっしょ]に==行[い]きます。',translation:'Tidak, saya pergi bersama teman kampus.'},
    ],
    note:'Perhatikan pasangan kontrasnya: 一人[ひとり]で (sendirian) vs 友達[ともだち]と一緒[いっしょ]に (bersama teman).',
   },
   reading:{
    label:'Bacaan singkat · Liburan akhir tahun',
    ja:'いつもは一人[ひとり]で京都[きょうと]へ行[い]きます。でも、今年[ことし]は家族[かぞく]==と==行[い]きます。両親[りょうしん]==と==おいしい京料理[きょうりょうり]を食[た]べたいです。',
    translation:'Biasanya saya pergi ke Kyoto sendirian. Tapi tahun ini saya pergi bersama keluarga. Saya ingin makan masakan khas Kyoto yang enak bersama orang tua.',
    note:'と dipakai berulang untuk orang-orang yang ikut menemani aktivitasmu.',
   },
   comparison:{
    heading:'Orang + と (bersama) vs 一人[ひとり]で (sendirian)',
    leftLabel:'Orang + と',
    rightLabel:'一人[ひとり]で',
    rows:[
     {aspect:'Situasi',left:'Ada **orang lain** yang menemani',right:'Dilakukan **sendirian** (tanpa pendamping)'},
     {aspect:'Partikel',left:'Selalu memakai **と**',right:'Memakai **で** (bukan と)'},
     {aspect:'Contoh',left:'友達[ともだち]==と==食[た]べます。',right:'==一人[ひとり]で==食[た]べます。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Sendirian pakai 一人で, bukan 一人と',
     wrong:'一人[ひとり]と映画[えいが]を見[み]ます。',
     right:'==一人[ひとり]で==映画[えいが]を見[み]ます。',
     reason:'一人[ひとり]で berarti “sendirian” (keadaan jumlah orang); tidak bisa memakai と karena tidak ada teman pendamping.',
    },
    {
     kind:'boundary',
     badge:'Jangan lupa と sebelum 一緒に',
     wrong:'友達[ともだち]一緒[いっしょ]に行[い]きます。',
     right:'友達[ともだち]==と一緒[いっしょ]に==行[い]きます。',
     reason:'一緒[いっしょ]に tidak menggantikan **と**—selalu pertahankan **と** di belakang nama orangnya.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan dengan siapa kamu biasa beraktivitas.',
   prompt:'Tulis 2 kalimat: satu aktivitas yang kamu lakukan bersama seseorang (pakai と) dan satu yang kamu lakukan sendirian (一人[ひとり]で).',
   aids:[
    {ja:'友達[ともだち]と',meaning:'bersama teman'},
    {ja:'家族[かぞく]と',meaning:'bersama keluarga'},
    {ja:'一緒[いっしょ]に',meaning:'bersama-sama'},
    {ja:'一人[ひとり]で',meaning:'sendirian'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Nama orang pendamping diikuti partikel と (termasuk sebelum 一緒[いっしょ]に).',
    'Aktivitas sendirian memakai 一人[ひとり]で, bukan 一人[ひとり]と.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Bersama',value:'Orang + ==と== + (一緒[いっしょ]に) + V',isJa:true},
    {key:'Tanya',value:'誰[だれ]==と== 〜ますか',isJa:true},
    {key:'Sendirian',value:'==一人[ひとり]で== + V (pakai で!)',isJa:true},
    {key:'Daftar benda',value:'N₁ ==と== N₂ (arti “dan”)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu pertahankan **と** di depan 一緒[いっしょ]に (**友達[ともだち]と一緒[いっしょ]に**), dan khusus sendirian pakailah **一人[ひとり]で**.',
   reminder:{ja:'週末[しゅうまつ]、友達[ともだち]==と==映画[えいが]を見[み]ます。',translation:'Akhir pekan saya nonton film bersama teman.'},
   relatedTitle:'Partikel terkait orang',
   related:[
    {ja:'Orang に',meaning:'kepada (penerima/sasaran)'},
    {ja:'N₁ と N₂',meaning:'N₁ dan N₂'},
    {ja:'一人[ひとり]で',meaning:'sendirian'},
   ],
  },
  practiceLead:'Gunakan と untuk orang yang menemanimu melakukan kegiatan, dan ingat pengecualian 一人[ひとり]で untuk sendirian.',
 },

 G030:{
  id:'G030',
  strandLabel:'Partikel · Tempat Asal',
  meaning:{
   heading:'Menyebut titik berangkat atau asal suatu tempat dengan から.',
   lead:'Sama seperti から pada waktu (“mulai dari jam …”), di belakang **nama tempat** partikel **から** berarti **“dari …”**—untuk titik keberangkatan perjalanan, asal negara, atau awal jarak.',
   beforeAfter:{
    beforeLabel:'Hanya menyebut kedatangan',
    beforeText:'日本[にほん]へ来[き]ました。',
    beforeIsJapanese:true,
    beforeSub:'Saya datang ke Jepang. (Dari mana?)',
    afterLabel:'Tambahkan tempat asal dengan から',
    afterJa:'インドネシア==から==来[き]ました。',
    afterSub:'Saya datang dari Indonesia.',
   },
   breakdownTitle:'Bedah kalimat · tempat asal + から + verba',
   tokens:[
    {ja:'インドネシア',role:'Tempat asal',literal:'Indonesia'},
    {ja:'==から==',role:'Titik asal',literal:'dari',focus:true},
    {ja:'来[き]ました',role:'Perpindahan',literal:'datang'},
   ],
  },
  formation:{
   heading:'Tempelkan から tepat di belakang nama tempat asalnya.',
   lead:'Sering dipakai untuk memperkenalkan asal kota/negara (**〜から来[き]ました**), menandai titik berangkat, atau mengawali pasangan rute **A から B まで**.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Tempat asal',label:'Negara / kota / stasiun'},
    {form:'==から==',label:'“Dari”',focus:true},
    {form:'来[く]る / 出[で]る / B まで',label:'Verba / kelanjutan rute'},
   ],
   workedParts:['東京[とうきょう]駅[えき]','==から==','バスに乗[の]ります。'],
   workedTranslation:'Saya naik bus dari Stasiun Tokyo.',
   tables:[
    {
     heading:'Pemakaian umum Tempat + から',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {cells:['Asal negara / kota','バンドン==から==来[き]ました。','Saya datang dari Bandung.'],jaCols:[1]},
      {cells:['Titik mulai rute','家[いえ]==から==駅[えき]まで歩[ある]きます。','Jalan kaki dari rumah ke stasiun.'],jaCols:[1]},
      {cells:['Pengirim paket/surat','母[はは]==から==荷物[にもつ]が届[とど]きました。','Paket datang dari ibu.'],jaCols:[1]},
      {cells:['Tanya asal','どこ==から==来[き]ましたか。','Kamu datang dari mana?'],jaCols:[1],badge:{text:'Tanya',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'お国[くに]はどちらですか。どこ==から==来[き]ましたか。',translation:'Negara asal Anda mana? Datang dari mana?'},
    {speaker:'B',ja:'インドネシアのジャカルタ==から==来[き]ました。',translation:'Saya datang dari Jakarta, Indonesia.'},
   ],
  },
  examples:{
   heading:'Wajib dikuasai untuk perkenalan asal dan petunjuk rute.',
   lead:'Di perkenalan diri, kalimat **〜から来[き]ました** jauh lebih natural dan hangat dibanding sekadar menyebut nama kota.',
   sentence:{
    label:'Kalimat · Asal kota',
    ja:'ミラーさんはアメリカ==から==来[き]ました。',
    translation:'Pak Miller datang dari Amerika.',
    note:'Untuk menyebut asal daerah/negara, selalu pakai bentuk lampau 来[き]ました (“telah datang dari …”).',
   },
   dialogue:{
    label:'Percakapan · Arah dari stasiun',
    turns:[
     {speaker:'A',ja:'駅[えき]==から==学校[がっこう]までどのぐらいかかりますか。',translation:'Dari stasiun ke sekolah butuh waktu berapa lama?'},
     {speaker:'B',ja:'駅[えき]==から==歩[ある]いて十分[じゅっぷん]ぐらいです。',translation:'Dari stasiun jalan kaki sekitar sepuluh menit.'},
    ],
    note:'から langsung menetapkan titik nol saat menjelaskan jarak atau arah.',
   },
   reading:{
    label:'Bacaan singkat · Siswa baru di kelas',
    ja:'今日[きょう]、新[あたら]しいクラスメートが来[き]ました。ナムさんはベトナム==から==来[き]ました。ハノイ==から==飛行機[ひこうき]で五時間[ごじかん]ぐらいかかるそうです。',
    translation:'Hari ini teman sekelas baru datang. Nam datang dari Vietnam. Katanya dari Hanoi naik pesawat butuh sekitar lima jam.',
    note:'Perhatikan から dipakai baik untuk asal kedatangan maupun titik berangkat penerbangan.',
   },
   comparison:{
    heading:'Tempat + から (dari) vs Tempat + へ / に (ke)',
    leftLabel:'Tempat + から',
    rightLabel:'Tempat + へ / に',
    rows:[
     {aspect:'Arah',left:'**Titik awal / asal** (“dari …”)',right:'**Titik tujuan** (“ke …”)'},
     {aspect:'Contoh',left:'東京[とうきょう]==から==来[き]ました。',right:'東京[とうきょう]==へ==行[い]きます。',ja:true},
     {aspect:'Arti',left:'Datang dari Tokyo.',right:'Pergi ke Tokyo.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai の untuk “datang dari”',
     wrong:'インドネシアの来[き]ました。',
     right:'インドネシア==から==来[き]ました。',
     reason:'の hanya menghubungkan dua kata benda. Untuk menyatakan asal sebelum kata kerja 来[き]ました, wajib pakai **から**.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai 来ます (sekarang) untuk asal',
     wrong:'ジャカルタから来[き]ます。',
     right:'ジャカルタ==から==来[き]ました。',
     reason:'Karena kamu sudah berada di sini sekarang, kalimat perkenalan asal memakai bentuk lampau **来[き]ました**.',
    },
   ],
  },
  writing:{
   heading:'Coba perkenalkan asalmu dan rute harianmu.',
   prompt:'Tulis 2 kalimat memakai Tempat + から: satu tentang kota/negara asalmu (〜から来[き]ました) dan satu tentang titik berangkat aktivitas harianmu.',
   aids:[
    {ja:'〜から来[き]ました',meaning:'datang dari …'},
    {ja:'家[いえ]から',meaning:'dari rumah'},
    {ja:'駅[えき]から',meaning:'dari stasiun'},
    {ja:'歩[ある]きます',meaning:'berjalan kaki'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Partikel から menempel langsung di belakang tempat asal.',
    'Perkenalan asal memakai bentuk lampau 来[き]ました.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Asal',value:'Tempat + ==から== + 来[き]ました',isJa:true},
    {key:'Titik rute',value:'Tempat A + ==から== + Tempat B まで',isJa:true},
    {key:'Tanya asal',value:'どこ==から==来[き]ましたか',isJa:true},
    {key:'Juga berlaku',value:'Waktu + ==から== (mulai dari)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Untuk menyebut asal daerah/negara, gunakan **〜から来[き]ました** (lampau), bukan の来[き]ました atau bentuk sekarang 来[き]ます.',
   reminder:{ja:'インドネシア==から==来[き]ました。',translation:'Saya datang dari Indonesia.'},
   relatedTitle:'Pasangan arah & rute',
   related:[
    {ja:'Tempat まで',meaning:'sampai tempat …'},
    {ja:'Tempat へ / に',meaning:'menuju ke …'},
    {ja:'時間[じかん]から',meaning:'mulai dari waktu …'},
   ],
  },
  practiceLead:'Pastikan から menandai titik asal/keberangkatan dan memakai 来[き]ました saat memperkenalkan asal daerah.',
 },

 G031:{
  id:'G031',
  strandLabel:'Partikel · Titik Akhir Perjalanan',
  meaning:{
   heading:'Menyebut sampai ke mana perjalanan atau jaraknya dengan まで.',
   lead:'Di belakang nama tempat, **まで** berarti **“sampai ke …”**. Sangat pas saat menyebut batas akhir perjalanan, lama tempuh, ongkos, atau titik turun kendaraan.',
   beforeAfter:{
    beforeLabel:'Hanya menyebut tujuan umum (へ)',
    beforeText:'駅[えき]へ行[い]きます。',
    beforeIsJapanese:true,
    beforeSub:'Pergi ke stasiun.',
    afterLabel:'Menyorot jarak / batas sampai (まで)',
    afterJa:'うちから駅[えき]==まで==十分[じゅっぷん]です。',
    afterSub:'Dari rumah sampai stasiun sepuluh menit.',
   },
   breakdownTitle:'Bedah kalimat · まで menandai ujung rute atau jarak',
   tokens:[
    {ja:'うちから',role:'Titik awal',literal:'dari rumah'},
    {ja:'駅[えき]==まで==',role:'Titik akhir jarak',literal:'sampai stasiun',focus:true},
    {ja:'十分[じゅっぷん]です',role:'Lama tempuh',literal:'sepuluh menit'},
   ],
  },
  formation:{
   heading:'Pasangkan Tempat + まで untuk jarak, ongkos, atau batas perjalanan.',
   lead:'Kamu bisa memakai **まで** sendirian (**空港[くうこう]までお願[ねが]いします** = tolong antar sampai bandara) atau berpasangan dengan から (**A から B まで**).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'(Tempat A から)',label:'Titik awal (opsional)'},
    {form:'Tempat B + ==まで==',label:'Titik akhir',focus:true},
    {form:'Durasi / Ongkos / V',label:'Info rute / kegiatan'},
   ],
   workedParts:['ここ','から駅[えき]==まで==','歩[ある]いて五分[ごふん]です。'],
   workedTranslation:'Dari sini sampai stasiun lima menit jalan kaki.',
   tables:[
    {
     heading:'Situasi nyata memakai Tempat + まで',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {cells:['Mengukur waktu','うちから会社[かいしゃ]==まで==一時間[いちじかん]かかります。','Dari rumah sampai kantor butuh 1 jam.'],jaCols:[1]},
      {cells:['Naik taksi','すみません、東京[とうきょう]駅[えき]==まで==お願[ねが]いします。','Permisi, tolong ke Stasiun Tokyo.'],jaCols:[1],badge:{text:'Praktis!',tone:'mint'}},
      {cells:['Batas jalan','公園[こうえん]==まで==一緒[いっしょ]に歩[ある]きましょう。','Ayo jalan bareng sampai taman.'],jaCols:[1]},
      {cells:['Tanya ongkos/waktu','空港[くうこう]==まで==いくらですか。','Sampai bandara ongkosnya berapa?'],jaCols:[1],badge:{text:'Tanya',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'ここから空港[くうこう]==まで==どのぐらいかかりますか。',translation:'Dari sini sampai bandara kira-kira butuh berapa lama?'},
    {speaker:'B',ja:'バスで一時間[いちじかん]ぐらいかかります。',translation:'Naik bus sekitar satu jam.'},
   ],
  },
  examples:{
   heading:'Ungkapan wajib saat naik taksi, beli tiket, atau cek jarak.',
   lead:'Begitu kamu naik taksi di Jepang, kalimat paling berguna yang langsung terpakai adalah **Nama tempat + までお願[ねが]いします** (“Tolong antar sampai …”).',
   sentence:{
    label:'Kalimat · Di dalam taksi',
    ja:'すみません、さくらホテル==まで==お願[ねが]いします。',
    translation:'Permisi, tolong antar ke Hotel Sakura.',
    note:'Sangat sopan, singkat, dan langsung dipahami pengemudi taksi.',
   },
   dialogue:{
    label:'Percakapan · Membeli tiket kereta',
    turns:[
     {speaker:'A',ja:'新宿[しんじゅく]==まで==切符[きっぷ]を二枚[にまい]ください。',translation:'Tolong dua tiket sampai Shinjuku.'},
     {speaker:'B',ja:'はい、全部[ぜんぶ]で四百円[よんひゃくえん]です。',translation:'Baik, totalnya empat ratus yen.'},
    ],
    note:'Untuk tiket perjalanan, tujuan akhir stasiun selalu ditandai まで.',
   },
   reading:{
    label:'Bacaan singkat · Rute ke kampus',
    ja:'うちから駅[えき]==まで==自転車[じてんしゃ]で十分[じゅっぷん]です。駅[えき]から大学[だいがく]==まで==電車[でんしゃ]で二十分[にじゅっぷん]かかります。全部[ぜんぶ]で三十分[さんじゅっぷん]ぐらいです。',
    translation:'Dari rumah sampai stasiun sepuluh menit naik sepeda. Dari stasiun sampai kampus butuh dua puluh menit naik kereta. Totalnya sekitar tiga puluh menit.',
    note:'Setiap segmen rute dijelaskan jernih dengan pola A から B まで.',
   },
   comparison:{
    heading:'Tempat + へ / に vs Tempat + まで',
    leftLabel:'Tempat + へ / に',
    rightLabel:'Tempat + まで',
    rows:[
     {aspect:'Fokus',left:'Sekadar **arah / tujuan pergi**',right:'**Batas akhir jarak / rute** (“sampai ke …”)'},
     {aspect:'Dengan durasi/ongkos',left:'Tidak dipakai untuk jarak tempuh',right:'**Wajib まで** (駅[えき]==まで==十分[じゅっぷん])'},
     {aspect:'Contoh',left:'駅[えき]==へ==行[い]きます。',right:'駅[えき]==まで==歩[ある]きます。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Menghitung jarak pakai まで, bukan へ',
     wrong:'うちから駅[えき]へ十分[じゅっぷん]です。',
     right:'うちから駅[えき]==まで==十分[じゅっぷん]です。',
     reason:'Saat menyebut lama tempuh atau ongkos dari A ke B, ujungnya wajib **まで**, bukan へ atau に.',
    },
    {
     kind:'boundary',
     badge:'Jangan dobel までへ',
     wrong:'学校[がっこう]までへ行[い]きます。',
     right:'学校[がっこう]==まで==行[い]きます。',
     reason:'まで sudah menandai batas tujuan perjalanan—jangan ditumpuk lagi dengan へ atau に.',
    },
   ],
  },
  writing:{
   heading:'Coba jelaskan jarak rute harianmu.',
   prompt:'Tulis 2 kalimat memakai Tempat + まで: satu tentang lama tempuh dari rumah ke tempat tujuanmu, dan satu permintaan tujuan di taksi.',
   aids:[
    {ja:'うちから〜まで',meaning:'dari rumah sampai …'},
    {ja:'〜分[ふん]かかります',meaning:'butuh … menit'},
    {ja:'〜までお願[ねが]いします',meaning:'tolong sampai …'},
    {ja:'歩[ある]きます',meaning:'berjalan kaki'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan まで tanpa menumpuk へ atau に di belakangnya.',
    'Pasangan rute memakai urutan A から B まで.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Rute / jarak',value:'A から B ==まで== + waktu / ongkos',isJa:true},
    {key:'Di taksi',value:'Tempat + ==まで==お願[ねが]いします',isJa:true},
    {key:'Tiket',value:'Tempat + ==まで==いくらですか',isJa:true},
    {key:'Larangan',value:'Jangan tumpuk までへ / までに (untuk rute)'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Untuk menyebut lama tempuh, jarak, atau ongkos rute, selalu gunakan **まで** (bukan へ/に), dan jangan menumpuk **までへ**.',
   reminder:{ja:'うちから駅[えき]==まで==歩[ある]いて十分[じゅっぷん]です。',translation:'Dari rumah sampai stasiun sepuluh menit jalan kaki.'},
   relatedTitle:'Pasangan rute lainnya',
   related:[
    {ja:'Tempat から',meaning:'dari titik berangkat'},
    {ja:'どのぐらいかかりますか',meaning:'butuh waktu berapa lama?'},
    {ja:'Tempat へ / に',meaning:'arah / tujuan pergi'},
   ],
  },
  practiceLead:'Pilih まで saat kalimat menyorot jarak, ongkos, atau batas akhir perjalanan, dan hindari menumpuk へ/に.',
 },

 G032:{
  id:'G032',
  strandLabel:'Kata Tanya · Cara & Rute',
  meaning:{
   heading:'Menanyakan “bagaimana caranya” pergi atau melakukan sesuatu dengan どうやって.',
   lead:'Kalau **何[なん]で** hanya menanyakan nama kendaraannya (“naik apa?”), **どうやって** menanyakan **langkah atau cara lengkapnya** (“bagaimana cara ke sana?”, “bagaimana cara membuatnya?”).',
   beforeAfter:{
    beforeLabel:'Hanya tanya jenis kendaraan (何で)',
    beforeText:'何[なん]で大学[だいがく]へ行[い]きますか。',
    beforeIsJapanese:true,
    beforeSub:'Naik apa ke kampus? (Cukup jawab “naik bus”)',
    afterLabel:'Tanya cara / rutenya (どうやって)',
    afterJa:'==どうやって==大学[だいがく]へ行[い]きますか。',
    afterSub:'Bagaimana cara pergi ke kampus? (Menjelaskan rutenya)',
   },
   breakdownTitle:'Bedah kalimat · どうやって ditaruh sebelum kata kerja',
   tokens:[
    {ja:'学校[がっこう]まで',role:'Tujuan',literal:'sampai sekolah'},
    {ja:'==どうやって==',role:'Kata tanya cara',literal:'bagaimana caranya',focus:true},
    {ja:'行[い]きますか',role:'Verba',literal:'pergi?'},
   ],
  },
  formation:{
   heading:'Taruh どうやって tanpa partikel tambahan tepat sebelum kegiatannya.',
   lead:'**どうやって** sudah bertindak sebagai kata keterangan, jadi **jangan tempelkan partikel に atau で di belakangnya**. Selain untuk rute perjalanan, kata ini juga super berguna untuk bertanya cara pakai alat atau cara membaca kanji.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Tujuan / Objek',label:'Konteks (opsional)'},
    {form:'==どうやって==',label:'Bagaimana caranya',focus:true},
    {form:'V ますか',label:'Kata kerja tanya'},
   ],
   workedParts:['この漢字[かんじ]は','==どうやって==','読[よ]みますか。'],
   workedTranslation:'Kanji ini bagaimana cara membacanya?',
   tables:[
    {
     heading:'Situasi harian yang memakai どうやって',
     headers:['Situasi','Contoh pertanyaan','Contoh jawaban'],
     rows:[
      {cells:['Rute perjalanan','駅[えき]まで==どうやって==行[い]きますか。','まずバスに乗[の]って、次[つぎ]に歩[ある]きます。'],jaCols:[1,2]},
      {cells:['Cara memakai alat','この機械[きかい]は==どうやって==使[つか]いますか。','ここのボタンを押[お]します。'],jaCols:[1,2],badge:{text:'Praktis',tone:'mint'}},
      {cells:['Cara memasak','おにぎりは==どうやって==作[つく]りますか。','手[て]に塩[しお]をつけて握[にぎ]ります。'],jaCols:[1,2]},
      {cells:['Cara membaca/tulis','これは==どうやって==書[か]きますか。','こう書[か]きます。'],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'うちから駅[えき]まで==どうやって==行[い]きますか。',translation:'Dari rumah ke stasiun bagaimana cara perginya?'},
    {speaker:'B',ja:'バスで十分[じゅっぷん]行[い]って、それから少[すこ]し歩[ある]きます。',translation:'Naik bus sepuluh menit, lalu jalan kaki sebentar.'},
   ],
  },
  examples:{
   heading:'Kata tanya penyelamat saat tersesat atau belajar hal baru.',
   lead:'Begitu kamu menguasai **どうやって**, kamu bisa menanyakan rute transportasi, cara beli tiket di mesin, sampai cara memasak makanan Jepang.',
   sentence:{
    label:'Kalimat · Bertanya cara ke tempat wisata',
    ja:'すみません、東京[とうきょう]タワーまで==どうやって==行[い]きますか。',
    translation:'Permisi, bagaimana cara pergi ke Menara Tokyo?',
    note:'Mengundang jawaban langkah-langkah rute, bukan sekadar satu kata kendaraan.',
   },
   dialogue:{
    label:'Percakapan · Di mesin tiket stasiun',
    turns:[
     {speaker:'A',ja:'すみません、この切符[きっぷ]は==どうやって==買[か]いますか。',translation:'Permisi, tiket ini bagaimana cara belinya?'},
     {speaker:'B',ja:'まずお金[かね]を入[い]れて、行[い]きたい駅[えき]のボタンを押[お]します。',translation:'Pertama masukkan uang, lalu tekan tombol stasiun tujuan.'},
    ],
    note:'どうやって + 買[か]いますか / 使[つか]いますか adalah kalimat andalan saat bepergian di Jepang.',
   },
   reading:{
    label:'Bacaan singkat · Menuju rumah teman',
    ja:'A：「田中[たなか]さんの家[いえ]まで==どうやって==行[い]きますか。」\nB：「新宿[しんじゅく]から電車[でんしゃ]で十五分[じゅうごふん]です。西口[にしぐち]を出[で]て、まっすぐ五分[ごふん]歩[ある]きます。」',
    translation:'A: “Bagaimana cara pergi ke rumah Tanaka?”\nB: “Dari Shinjuku 15 menit naik kereta. Keluar dari Pintu Barat, lalu jalan lurus lima menit.”',
    note:'Jawaban untuk どうやって biasanya berupa urutan langkah yang runtut.',
   },
   comparison:{
    heading:'どうやって (cara / langkah) vs どう (pendapat / kesan)',
    leftLabel:'どうやって + V',
    rightLabel:'どうですか',
    rows:[
     {aspect:'Menanyakan',left:'**Cara / langkah** melakukan aksi',right:'**Kesan / pendapat / keadaan** (“bagaimana menurutmu?”)'},
     {aspect:'Contoh',left:'==どうやって==作[つく]りますか。',right:'日本[にほん]の生活[せいかつ]は==どう==ですか。',ja:true},
     {aspect:'Jawaban',left:'Langkah-langkah / metode',right:'Kata sifat (楽[たの]しいです, おいしいです)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Tertukar どう dan どうやって',
     wrong:'日本[にほん]の生活[せいかつ]はどうやってですか。',
     right:'日本[にほん]の生活[せいかつ]は==どう==ですか。',
     reason:'Menanyakan kesan/pendapat memakai **どうですか**. **どうやって** khusus untuk menanyakan cara melakukan suatu kata kerja.',
    },
    {
     kind:'boundary',
     badge:'Jangan tambah で setelah どうやって',
     wrong:'どうやってで駅[えき]へ行[い]きますか。',
     right:'==どうやって==駅[えき]へ行[い]きますか。',
     reason:'どうやって sudah bermakna “dengan cara bagaimana”—tidak perlu menempelkan partikel で atau に lagi.',
    },
   ],
  },
  writing:{
   heading:'Coba buat dua pertanyaan tentang cara melakukan sesuatu.',
   prompt:'Tulis 2 pertanyaan memakai どうやって: satu menanyakan rute ke suatu tempat, dan satu menanyakan cara memakai/membuat sesuatu.',
   aids:[
    {ja:'どうやって',meaning:'bagaimana caranya'},
    {ja:'行[い]きますか',meaning:'pergi?'},
    {ja:'使[つか]いますか',meaning:'memakai?'},
    {ja:'作[つく]りますか',meaning:'membuat?'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'どうやって langsung diikuti kata kerja (atau objek + kata kerja) tanpa partikel で/に.',
    'Tidak memakai どうやって untuk menanyakan pendapat/kesan (itu どうですか).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'==どうやって== + V ますか',isJa:true},
    {key:'Rute',value:'〜まで==どうやって==行[い]きますか',isJa:true},
    {key:'Metode',value:'==どうやって==使[つか]う / 作[つく]る / 読[よ]む',isJa:true},
    {key:'Bedakan',value:'Kesan / pendapat → ==どうですか==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan tambahkan partikel di belakang **どうやって**, dan bedakan dari **どうですか** yang menanyakan kesan atau pendapat.',
   reminder:{ja:'駅[えき]まで==どうやって==行[い]きますか。',translation:'Bagaimana cara pergi sampai stasiun?'},
   relatedTitle:'Kata tanya cara & sarana',
   related:[
    {ja:'何[なん]で',meaning:'naik apa / pakai alat apa'},
    {ja:'どうですか',meaning:'bagaimana (pendapat/kesan)'},
    {ja:'どのぐらい',meaning:'berapa lama'},
   ],
  },
  practiceLead:'Bedakan pertanyaan cara/langkah (どうやって + verba) dari pertanyaan sarana singkat (何[なん]で) atau kesan (どうですか).',
 },
};
