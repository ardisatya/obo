export default {
 G096:{
  id:'G096',
  strandLabel:'Aspek Kata Kerja · Sedang Berlangsung',
  meaning:{
   heading:'Menyatakan aksi yang “sedang berlangsung detik ini” dengan V ています.',
   lead:'Kalau bentuk **～ます** menyatakan kebiasaan atau rencana, maka **V ています** (bentuk て + います) menggambarkan adegan yang **sedang berjalan tepat di depan matamu sekarang**—seperti “sedang turun hujan” atau “sedang makan siang”.',
   beforeAfter:{
    beforeLabel:'Rencana / kebiasaan (～ます)',
    beforeText:'コーヒーを飲[の]みます。',
    beforeIsJapanese:true,
    beforeSub:'Saya akan minum kopi / biasa minum kopi.',
    afterLabel:'Sedang berlangsung sekarang (V ています)',
    afterJa:'今[いま]、コーヒーを==飲[の]んでいます==。',
    afterSub:'Sekarang saya sedang minum kopi.',
   },
   breakdownTitle:'Bedah kalimat · bentuk て/で + います',
   tokens:[
    {ja:'今[いま]、',role:'Penanda waktu sekarang',literal:'sekarang'},
    {ja:'コーヒーを飲[の]ん==で==',role:'Bentuk て/で',literal:'minum'},
    {ja:'==います==',role:'Sedang berlangsung',literal:'sedang …',focus:true},
   ],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk て/で, lalu langsung tambahkan います.',
   lead:'Untuk menanyakan “Lagi ngapain sekarang?”, pakai kalimat paling sering terdengar di Jepang: **今[いま]、何[なに]をしていますか**. Di percakapan sangat akrab, huruf い kadang disingkat jadi てる (食[た]べてる), tapi bentuk standar sopannya selalu **ています**.',
   chainTitle:'Bentuk kamus → V ています',
   chainKind:'transform',
   steps:[
    {form:'Bentuk kamus',label:'食[た]べる / 降[ふ]る'},
    {form:'Bentuk て',label:'食[た]べて / 降[ふ]って'},
    {form:'V ==ています==',label:'食[た]べています / 降[ふ]っています',focus:true},
   ],
   tables:[
    {
     heading:'Contoh V ています untuk kejadian detik ini',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {cells:['Makan / minum','今[いま]、昼[ひる]ごはんを==食[た]べています==。','Sekarang saya sedang makan siang.'],jaCols:[1]},
      {cells:['Cuaca sekarang','外[そと]は雨[あめ]が==降[ふ]っています==。','Di luar sedang turun hujan.'],jaCols:[1],badge:{text:'Cuaca',tone:'mint'}},
      {cells:['Menelepon','田中[たなか]さんは今[いま]、電話[でんわ]を==かけています==。','Pak Tanaka sekarang sedang menelepon.'],jaCols:[1]},
      {cells:['Lampau sedang','昨日[きのう]の八時[はちじ]はテレビを==見[み]ていました==。','Kemarin jam delapan saya sedang nonton TV.'],jaCols:[1],badge:{text:'Lampau',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'今[いま]、何[なに]を==していますか==。',translation:'Sekarang kamu sedang ngapain?'},
    {speaker:'B',ja:'日本語[にほんご]のレポートを==書[か]いています==。',translation:'Saya sedang menulis laporan bahasa Jepang.'},
   ],
  },
  examples:{
   heading:'Cocok untuk melaporkan apa yang sedang terjadi lewat telepon atau pesan.',
   lead:'Jangan lupa bentuk lampaunya: **V ていました** berarti **“tadi/kemarin sedang …”** (seperti menjelaskan apa yang sedang kamu kerjakan saat telepon berdering).',
   sentence:{
    label:'Kalimat · Melaporkan kondisi di tempat',
    ja:'ミラーさんは今[いま]、会議室[かいぎしつ]で==話[はな]しています==。',
    translation:'Pak Miller sekarang sedang berbicara di ruang rapat.',
    note:'Karena sedang berbicara (aktivitas) di ruang rapat, lokasinya tetap memakai で.',
   },
   dialogue:{
    label:'Percakapan · Telepon dari teman',
    turns:[
     {speaker:'A',ja:'もしもし、今[いま]、どこですか。何[なに]を==していますか==。',translation:'Halo, sekarang di mana? Lagi ngapain?'},
     {speaker:'B',ja:'今[いま]、駅[えき]の前[まえ]でバスを==待[ま]っています==。',translation:'Sekarang saya lagi menunggu bus di depan stasiun.'},
    ],
    note:'待[ま]つ → 待[ま]って → 待[ま]っています (“sedang menunggu”).',
   },
   reading:{
    label:'Bacaan singkat · Suasana sore di rumah',
    ja:'今[いま]、午後[ごご]四時[よじ]です。外[そと]は静[しず]かに雨[あめ]が==降[ふ]っています==。父[ちち]は新聞[しんぶん]を==読[よ]んでいます==。母[はは]はキッチンで晩[ばん]ごはんを==作[つく]っています==。',
    translation:'Sekarang pukul empat sore. Di luar hujan turun dengan tenang. Ayah sedang membaca koran. Ibu sedang memasak makan malam di dapur.',
    note:'Semua adegan yang berlangsung serentak sekarang digambarkan hidup dengan V ています.',
   },
   comparison:{
    heading:'V ます vs V ています saat ada kata 今[いま]',
    leftLabel:'V ます',
    rightLabel:'V ています',
    rows:[
     {aspect:'Arti',left:'**Akan melakukan** (sebentar lagi) / kebiasaan',right:'**Sedang melakukan** detik ini juga'},
     {aspect:'Contoh',left:'今[いま]から昼[ひる]ごはんを==食[た]べます==。',right:'今[いま]、昼[ひる]ごはんを==食[た]べています==。',ja:true},
     {aspect:'Terjemahan',left:'Mulai sekarang saya mau makan siang.',right:'Sekarang saya sedang makan siang.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai ～ます untuk aksi yang sedang berjalan',
     wrong:'今[いま]、雨[あめ]が降[ふ]ります。',
     right:'今[いま]、雨[あめ]が==降[ふ]っています==。',
     reason:'Untuk melaporkan hujan yang sedang turun saat ini, wajib memakai **降[ふ]っています**, bukan 降[ふ]ります.',
    },
    {
     kind:'boundary',
     badge:'Lupa huruf い di tulisan sopan',
     wrong:'今[いま]、本[ほん]を読[よ]んでます。',
     right:'今[いま]、本[ほん]を==読[よ]んでいます==。',
     reason:'Dalam obrolan santai い kadang terserap (読[よ]んでます), tapi dalam bahasa sopan baku dan ujian N5 wajib ditulis lengkap **ています / でいます**.',
    },
   ],
  },
  writing:{
   heading:'Coba laporkan apa yang sedang terjadi di sekitarmu sekarang.',
   prompt:'Tulis 2 kalimat memakai V ています tentang apa yang sedang kamu atau orang di sekitarmu lakukan detik ini.',
   aids:[
    {ja:'今[いま]、',meaning:'sekarang,'},
    {ja:'勉強[べんきょう]しています',meaning:'sedang belajar'},
    {ja:'降[ふ]っています',meaning:'sedang turun (hujan)'},
    {ja:'飲[の]んでいます',meaning:'sedang minum'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan bentuk て/で yang tepat diikuti います secara lengkap.',
    'Menggambarkan kegiatan yang sedang berlangsung sekarang.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V (bentuk て/で) + ==います==',isJa:true},
    {key:'Tanya',value:'今[いま]、何[なに]を==していますか==',isJa:true},
    {key:'Lampau sedang',value:'V ==ていました== (“tadi sedang …”)',isJa:true},
    {key:'Kontras',value:'今[いま]から〜ます (akan) vs 今[いま]〜==ています== (sedang)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Di tulisan sopan dan ujian, selalu tulis **ています / でいます** secara lengkap (jangan singkat jadi てます).',
   reminder:{ja:'今[いま]、外[そと]は雨[あめ]が==降[ふ]っています==。',translation:'Sekarang di luar sedang turun hujan.'},
   relatedTitle:'Fungsi lain V ています',
   related:[
    {ja:'V ています (習慣[しゅうかん])',meaning:'kebiasaan / pekerjaan rutin'},
    {ja:'V ています (結果状態[けっかじょうたい])',meaning:'keadaan hasil (menikah, tinggal)'},
    {ja:'V ていません',meaning:'tidak sedang / belum'},
   ],
  },
  practiceLead:'Ubah kata kerja ke bentuk て/で + います untuk kegiatan yang sedang berlangsung saat ini.',
 },

 G097:{
  id:'G097',
  strandLabel:'Aspek Kata Kerja · Rutinitas & Pekerjaan',
  meaning:{
   heading:'Menyatakan pekerjaan, domisili, dan kebiasaan dengan V ています.',
   lead:'Ternyata **V ています** bukan cuma berarti “sedang detik ini”! Ketika dipasangkan dengan pekerjaan, hobi, atau kata seperti **毎日[まいにち]** (setiap hari), **V ています** berarti **kegiatan yang terus kamu jalani sebagai rutinitas atau profesi**.',
   beforeAfter:{
    beforeLabel:'Sekadar fakta terpisah',
    beforeText:'ITの会社[かいしゃ]で働[はたら]きます。',
    beforeIsJapanese:true,
    beforeSub:'Saya akan bekerja di perusahaan IT.',
    afterLabel:'Menyatakan pekerjaan yang dijalani sekarang',
    afterJa:'ITの会社[かいしゃ]で==働[はたら]いています==。',
    afterSub:'Saya bekerja di perusahaan IT (sekarang ini profesi saya).',
   },
   breakdownTitle:'Bedah kalimat · aktivitas yang berulang terus dalam periode sekarang',
   tokens:[
    {ja:'毎朝[まいあさ]、',role:'Penanda kebiasaan rutin',literal:'setiap pagi'},
    {ja:'三十分[さんじゅっぷん]',role:'Durasi',literal:'30 menit'},
    {ja:'==走[はし]っています==',role:'Rutinitas berjalan',literal:'rutin berlari',focus:true},
   ],
  },
  formation:{
   heading:'Bentuknya tetap V ています, dibedakan oleh konteks waktu.',
   lead:'Sangat sering dipakai saat memperkenalkan diri tentang **pekerjaan** (**銀行[ぎんこう]で働[はたら]いています**), **studi** (**大学[だいがく]で経済[けいざい]を勉強[べんきょう]しています**), dan **kebiasaan yang sedang rutin dijalani** (**毎日[まいにち]日記[にっき]を書[か]いています**).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Periode / Tempat',label:'毎日[まいにち] / 銀行[ぎんこう]で / 大学[だいがく]で'},
    {form:'V ==ています==',label:'Rutin dijalani / profesi',focus:true},
   ],
   workedParts:['私[わたし]は東京[とうきょう]の会社[かいしゃ]で','==働[はたら]いています==。'],
   workedTranslation:'Saya bekerja di sebuah perusahaan di Tokyo.',
   tables:[
    {
     heading:'Situasi yang paling natural memakai V ています (rutinitas / profesi)',
     headers:['Topik','Contoh kalimat','Arti'],
     rows:[
      {cells:['Pekerjaan','高校[こうこう]で英語[えいご]を==教[おし]えています==。','Saya mengajar bahasa Inggris di SMA.'],jaCols:[1],badge:{text:'Profesi',tone:'mint'}},
      {cells:['Studi / kursus','大学[だいがく]で日本語[にほんご]を==勉強[べんきょう]しています==。','Saya sedang menempuh studi bahasa Jepang di universitas.'],jaCols:[1]},
      {cells:['Kebiasaan sehat','毎朝[まいあさ]、ヨガを==しています==。','Setiap pagi saya rutin melakukan yoga.'],jaCols:[1]},
      {cells:['Toko / layanan','あの店[みせ]は古[ふる]い本[ほん]を==売[う]っています==。','Toko di sana menjual buku-buku bekas.'],jaCols:[1],badge:{text:'Bisnis',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'お仕事[しごと]は何[なに]を==していますか==。',translation:'Pekerjaan Anda apa?'},
    {speaker:'B',ja:'病院[びょういん]で==働[はたら]いています==。',translation:'Saya bekerja di rumah sakit.'},
   ],
  },
  examples:{
   heading:'Jauh lebih natural saat menjawab “Kerja di mana?” atau “Kuliah jurusan apa?”.',
   lead:'Walaupun saat ngobrol kamu sedang santai di kafe (tidak sedang mengetik di kantor), untuk menjawab pekerjaanmu kamu tetap bilang **銀行[ぎんこう]で働[はたら]いています**!',
   sentence:{
    label:'Kalimat · Memperkenalkan tempat kerja',
    ja:'父[ちち]は車[くるま]の会社[かいしゃ]で==働[はたら]いています==。',
    translation:'Ayah saya bekerja di perusahaan mobil.',
    note:'Menyatakan pekerjaan tetap yang sedang dijalani sehari-hari.',
   },
   dialogue:{
    label:'Percakapan · Bertukar cerita hobi dan kebiasaan',
    turns:[
     {speaker:'A',ja:'健康[けんこう]のために何[なに]か==していますか==。',translation:'Apakah kamu rutin melakukan sesuatu untuk kesehatan?'},
     {speaker:'B',ja:'はい、毎晩[まいばん]、公園[こうえん]を==歩[ある]いています==。',translation:'Ya, setiap malam saya rutin jalan kaki di taman.'},
    ],
    note:'毎晩[まいばん] + 歩[ある]いています memberi nuansa kebiasaan yang aktif dijaga akhir-akhir ini.',
   },
   reading:{
    label:'Bacaan singkat · Profil singkat seorang teman',
    ja:'姉[あね]は大阪[おおさか]で==働[はたら]いています==。大[おお]きいスーパーでパンを==作[つく]っています==。休[やす]みの日[ひ]はフランス語[ご]を==習[なら]っています==。',
    translation:'Kakak perempuan saya bekerja di Osaka. Dia membuat roti di supermarket besar. Pada hari libur dia kursus bahasa Prancis.',
    note:'Ketiga V ています (働[はたら]いています, 作[つく]っています, 習[なら]っています) menggambarkan rutinitas dan keseharian saat ini.',
   },
   comparison:{
    heading:'毎日[まいにち] V ます vs 毎日[まいにち] V ています',
    leftLabel:'毎日[まいにち] V ます',
    rightLabel:'毎日[まいにち] V ています',
    rows:[
     {aspect:'Nuansa',left:'Fakta jadwal rutin secara umum',right:'**Kebiasaan aktif yang terus dijalani** periode ini'},
     {aspect:'Untuk profesi / kuliah',left:'Terdengar seperti rencana (“akan bekerja”)',right:'**Paling natural** (会社[かいしゃ]で==働[はたら]いています==)'},
     {aspect:'Untuk barang dijual toko',left:'Jarang dipakai',right:'**Wajib** (ここでパンを==売[う]っています==)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Menyebut pekerjaan pakai 働きます terkesan “akan”',
     wrong:'今[いま]、銀行[ぎんこう]で働[はたら]きます。',
     right:'今[いま]、銀行[ぎんこう]で==働[はたら]いています==。',
     reason:'Untuk menyatakan pekerjaan yang sedang kamu jalani sekarang, selalu pakai **働[はたら]いています**, bukan 働[はたら]きます.',
    },
    {
     kind:'boundary',
     badge:'Menyebut barang yang dijual toko pakai 売っています',
     wrong:'あの店[みせ]はカメラを売[う]ります。',
     right:'あの店[みせ]はカメラを==売[う]っています==。',
     reason:'Untuk menyatakan produk yang biasa dijual oleh suatu toko, bahasa Jepang memakai **売[う]っています**.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan pekerjaan, studi, atau kebiasaan rutinmu.',
   prompt:'Tulis 2 kalimat memakai V ています tentang pekerjaan/studimu dan satu kebiasaan yang rutin kamu jalani akhir-akhir ini.',
   aids:[
    {ja:'働[はたら]いています',meaning:'bekerja (rutin)'},
    {ja:'勉強[べんきょう]しています',meaning:'menempuh studi / belajar'},
    {ja:'毎日[まいにち]・毎朝[まいあさ]',meaning:'setiap hari / pagi'},
    {ja:'〜ています',meaning:'rutin melakukan …'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan V ています untuk profesi, studi, atau kebiasaan yang aktif dijalani.',
    'Bentuk て/で sebelum います tepat.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Profesi',value:'会社[かいしゃ]で==働[はたら]いています==',isJa:true},
    {key:'Studi',value:'大学[だいがく]で==勉強[べんきょう]しています==',isJa:true},
    {key:'Rutinitas',value:'毎朝[まいあさ]、==走[はし]っています==',isJa:true},
    {key:'Toko menjual',value:'この店[みせ]でパンを==売[う]っています==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan takut memakai **V ています** walau kamu tidak sedang melakukannya detik ini—untuk **profesi, kuliah, hobi rutin, dan toko yang menjual sesuatu**, **ています** justru paling natural!',
   reminder:{ja:'姉[あね]は東京[とうきょう]の会社[かいしゃ]で==働[はたら]いています==。',translation:'Kakak perempuan saya bekerja di perusahaan di Tokyo.'},
   relatedTitle:'Tiga wajah V ています',
   related:[
    {ja:'V ています (進行[しんこう])',meaning:'sedang detik ini'},
    {ja:'V ています (結果状態[けっかじょうたい])',meaning:'keadaan hasil'},
    {ja:'V ていません',meaning:'tidak sedang / belum'},
   ],
  },
  practiceLead:'Gunakan V ています saat menjelaskan pekerjaan tetap, studi yang sedang ditempuh, produk yang dijual toko, atau rutinitas aktif.',
 },

 G098:{
  id:'G098',
  strandLabel:'Aspek Kata Kerja · Keadaan Hasil',
  meaning:{
   heading:'Menyatakan keadaan yang tetap bertahan sesudah perubahan dengan V ています.',
   lead:'Ini fungsi ketiga **V ています** yang paling sering bikin pembelajar kaget: bersama kata kerja perubahan singkat—seperti **結婚[けっこん]する** (menikah), **住[す]む** (tinggal), **知[し]る** (tahu), **持[も]つ** (punya/bawa), atau **着[き]る** (memakai baju)—**V ています** berarti **“berada dalam keadaan sudah …”**!',
   beforeAfter:{
    beforeLabel:'Aksi perubahan sesaat (lampau)',
    beforeText:'去年[きょねん]、結婚[けっこん]しました。',
    beforeIsJapanese:true,
    beforeSub:'Tahun lalu saya menikah. (Momen acaranya)',
    afterLabel:'Keadaan status sekarang (V ています)',
    afterJa:'私[わたし]は==結婚[けっこん]しています==。',
    afterSub:'Saya sudah menikah (berstatus menikah sekarang).',
   },
   breakdownTitle:'Lima verba N5 paling terkenal untuk keadaan hasil',
   tokens:[
    {ja:'==住[す]んでいます==',role:'Domisili',literal:'tinggal di…',focus:true},
    {ja:'==結婚[けっこん]しています==',role:'Status',literal:'sudah menikah',focus:true},
    {ja:'==知[し]っています==',role:'Pengetahuan',literal:'tahu / kenal',focus:true},
    {ja:'==持[も]っています==',role:'Kepemilikan',literal:'punya / membawa',focus:true},
   ],
  },
  formation:{
   heading:'Verba perubahan memakai V ています untuk keadaan saat ini.',
   lead:'Satu pengecualian legendaris JLPT N5: positif “saya tahu” memakai **知[し]っています**, tapi negatif “saya tidak tahu” adalah **知[し]りません** (BUKAN 知[し]っていません)!',
   chainTitle:'Perubahan → keadaan yang bertahan',
   chainKind:'transform',
   steps:[
    {form:'Verba perubahan',label:'住[す]む / 知[し]る / 眼鏡[めがね]をかける'},
    {form:'V ==ています==',label:'住[す]んでいます / 知[し]っています / かけています',focus:true},
   ],
   tables:[
    {
     heading:'Verba N5 wajib hafal yang memakai V ています untuk status sekarang',
     headers:['Kata kerja','Bentuk ています','Arti sekarang (bukan “sedang…”)'],
     rows:[
      {cells:['住[す]む','東京[とうきょう]に==住[す]んでいます==。','Saya tinggal di Tokyo.'],jaCols:[0,1]},
      {cells:['結婚[けっこん]する','兄[あに]は==結婚[けっこん]しています==。','Kakak saya sudah menikah.'],jaCols:[0,1]},
      {cells:['持[も]つ','車[くるま]を==持[も]っています==。','Saya punya mobil / membawa sesuatu.'],jaCols:[0,1]},
      {cells:['着[き]る・かける','白[しろ]いシャツを==着[き]ています==。','Sedang memakai (berpakaian) kemeja putih.'],jaCols:[0,1],badge:{text:'Pakaian',tone:'mint'}},
      {cells:['知[し]る','電話番号[でんわばんごう]を==知[し]っています==。','Saya tahu nomor teleponnya. (Neg: ==知[し]りません==)'],jaCols:[0,1],badge:{text:'Khusus!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'山田[やまだ]さんの住所[じゅうしょ]を==知[し]っていますか==。',translation:'Apakah kamu tahu alamatnya Yamada?'},
    {speaker:'B',ja:'いいえ、==知[し]りません==。',translation:'Tidak, saya tidak tahu.'},
   ],
  },
  examples:{
   heading:'Sangat penting saat menjelaskan penampilan, tempat tinggal, dan kepemilikan.',
   lead:'Saat mendeskripsikan pakaian seseorang (“Orang yang memakai kacamata dan kemeja biru”), bahasa Jepang selalu memakai **V ています** (眼鏡[めがね]をかけています, 青[あお]いシャツを着[き]ています).',
   sentence:{
    label:'Kalimat · Menyatakan domisili',
    ja:'私[わたし]は今[いま]、横浜[よこはま]に==住[す]んでいます==。',
    translation:'Sekarang saya tinggal di Yokohama.',
    note:'住[す]みます berarti “akan pindah tinggal”; untuk “tinggal sekarang”, wajib 住[す]んでいます.',
   },
   dialogue:{
    label:'Percakapan · Mengidentifikasi orang',
    turns:[
     {speaker:'A',ja:'あの、佐藤[さとう]さんはどの人[ひと]ですか。',translation:'Anu, Pak Sato orang yang mana ya?'},
     {speaker:'B',ja:'あそこで眼鏡[めがね]を==かけている==人[ひと]ですよ。',translation:'Orang yang memakai kacamata di sana itu lho.'},
    ],
    note:'かける (memakai kacamata), 着[き]る (baju), はく (celana/sepatu), かぶる (topi) semuanya memakai ています untuk menggambarkan pakaian yang sedang melekat.',
   },
   reading:{
    label:'Bacaan singkat · Tentang keluarga kakakku',
    ja:'私[わたし]の姉[あね]は==結婚[けっこん]しています==。今[いま]、名古屋[なごや]に==住[す]んでいます==。大[おお]きい車[くるま]を一台[いちだい]==持[も]っています==。',
    translation:'Kakak perempuan saya sudah menikah. Sekarang dia tinggal di Nagoya. Dia punya satu buah mobil besar.',
    note:'Tiga verba keadaan hasil (結婚[けっこん]しています, 住[す]んでいます, 持[も]っています) muncul terus di soal membaca N5.',
   },
   comparison:{
    heading:'Aksi sekejap (ました) vs Status yang bertahan (ています)',
    leftLabel:'V ました',
    rightLabel:'V ています',
    rows:[
     {aspect:'Fokus',left:'**Momen kejadian** di masa lalu',right:'**Keadaan/status** yang masih berlangsung sekarang'},
     {aspect:'Contoh',left:'去年[きょねん]、==結婚[けっこん]しました==。',right:'私[わたし]は==結婚[けっこん]しています==。',ja:true},
     {aspect:'Baju / kacamata',left:'シャツを==着[き]ました== (tadi mengenakan baju)',right:'シャツを==着[き]ています== (sekarang berbaju…)',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Negatif 知っています adalah 知りません!',
     wrong:'いいえ、知[し]っていません。',
     right:'いいえ、==知[し]りません==。',
     reason:'Pengecualian wajib JLPT: positif “tahu” = **知[し]っています**, tapi negatif “tidak tahu” selalu **知[し]りません**.',
    },
    {
     kind:'error',
     badge:'“Tinggal di…” wajib 住んでいます',
     wrong:'大阪[おおさか]に住[す]みます。',
     right:'大阪[おおさか]に==住[す]んでいます==。',
     reason:'住[す]みます berarti “akan pindah tinggal”. Untuk menyatakan tempat tinggalmu sekarang, wajib **住[す]んでいます**.',
    },
   ],
  },
  writing:{
   heading:'Coba perkenalkan tempat tinggal dan barang yang kamu punya.',
   prompt:'Tulis 2 kalimat memakai verba keadaan hasil V ています (misalnya 住[す]んでいます, 持[も]っています, 知[し]っています, atau 着[き]ています).',
   aids:[
    {ja:'住[す]んでいます',meaning:'tinggal di…'},
    {ja:'持[も]っています',meaning:'punya / membawa'},
    {ja:'知[し]っています',meaning:'tahu / kenal'},
    {ja:'着[き]ています',meaning:'memakai (baju)'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan V ています untuk status sekarang (bukan bentuk ます biasa).',
    'Jika menyangkal 知[し]っています, memakai 知[し]りません (bukan 知[し]っていません).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Tinggal',value:'Tempat に==住[す]んでいます==',isJa:true},
    {key:'Menikah / Punya',value:'==結婚[けっこん]しています== · ==持[も]っています==',isJa:true},
    {key:'Tahu (khusus!)',value:'+ ==知[し]っています== / − ==知[し]りません==',isJa:true},
    {key:'Berpakaian',value:'シャツを==着[き]ています== · 眼鏡[めがね]を==かけています==',isJa:true},
   ],
   exceptionTitle:'Pengecualian legendaris',
   exceptionBody:'Jawaban negatif dari **知[し]っていますか** selalu **いいえ、知[し]りません** (bukan 知[し]っていません)!',
   reminder:{ja:'私[わたし]は東京[とうきょう]に==住[す]んでいます==。',translation:'Saya tinggal di Tokyo.'},
   relatedTitle:'Fungsi lain V ています',
   related:[
    {ja:'V ています (進行[しんこう])',meaning:'sedang berlangsung'},
    {ja:'V ています (習慣[しゅうかん])',meaning:'rutinitas / profesi'},
    {ja:'まだ V ていません',meaning:'masih belum …'},
   ],
  },
  practiceLead:'Kenali verba status hasil (住[す]む, 結婚[けっこん]する, 持[も]つ, 知[し]る, 着[き]る) dan ingat negatif khusus 知[し]りません.',
 },

 G099:{
  id:'G099',
  strandLabel:'Aspek Kata Kerja · Negatif ていません',
  meaning:{
   heading:'Menyatakan bahwa suatu aksi sedang tidak berlangsung atau suatu status tidak terjadi dengan V ていません.',
   lead:'Cukup ganti **います** pada V ています menjadi **いません** (**V ていません**) untuk menyangkal aksi yang sedang berlangsung, kebiasaan, maupun status hasil (“tidak sedang hujan”, “tidak punya mobil”, “belum menikah”).',
   beforeAfter:{
    beforeLabel:'Positif (V ています)',
    beforeText:'雨[あめ]が降[ふ]っています。',
    beforeIsJapanese:true,
    beforeSub:'Sedang turun hujan.',
    afterLabel:'Negatif (います → いません)',
    afterJa:'今[いま]、雨[あめ]は==降[ふ]っていません==。',
    afterSub:'Sekarang tidak sedang turun hujan.',
   },
   breakdownTitle:'Bedah kalimat · semua tiga fungsi ています disangkal dengan ていません',
   tokens:[
    {ja:'雨[あめ]は',role:'Topik yang disangkal',literal:'hujan'},
    {ja:'降[ふ]っ==て==',role:'Bentuk て',literal:'turun'},
    {ja:'==いません==',role:'Negatif sopan',literal:'tidak sedang …',focus:true},
   ],
  },
  formation:{
   heading:'Ganti います menjadi いません untuk bentuk negatif.',
   lead:'Satu pola bersih untuk semua kata kerja—cukup ingat satu pengecualian tunggal dari G098: bentuk negatif dari 知[し]っています tetap **知[し]りません**.',
   chainTitle:'V ています → V ていません',
   chainKind:'transform',
   steps:[
    {form:'V ています',label:'持[も]っています / 降[ふ]っています'},
    {form:'V ==ていません==',label:'持[も]っていません / 降[ふ]っていません',focus:true},
    {form:'V ==ていませんでした==',label:'Lampau negatif'},
   ],
   tables:[
    {
     heading:'Tiga makna utama V ていません',
     headers:['Jenis','Contoh kalimat','Arti'],
     rows:[
      {cells:['Tidak sedang','今[いま]、テレビは==見[み]ていません==。','Sekarang saya tidak sedang menonton TV.'],jaCols:[1]},
      {cells:['Tidak rutin/kerja','今[いま]はアルバイトを==していません==。','Sekarang saya tidak sedang kerja paruh waktu.'],jaCols:[1]},
      {cells:['Status negatif','私[わたし]は車[くるま]を==持[も]っていません==。','Saya tidak punya mobil.'],jaCols:[1],badge:{text:'Status',tone:'mint'}},
      {cells:['Status belum','まだ==結婚[けっこん]していません==。','Saya belum menikah.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'傘[かさ]を持[も]っていますか。',translation:'Apakah kamu membawa payung?'},
    {speaker:'B',ja:'いいえ、==持[も]っていません==。',translation:'Tidak, saya tidak membawa.'},
   ],
  },
  examples:{
   heading:'Praktis untuk bilang “tidak bawa”, “tidak sedang hujan”, atau “tidak punya”.',
   lead:'Perhatikan bagaimana partikel が sering bergeser ke **は** dalam kalimat negatif (雨[あめ]==は==降[ふ]っていません) agar terasa lebih alami.',
   sentence:{
    label:'Kalimat · Cek barang bawaan',
    ja:'すみません、今[いま]、現金[げんきん]を==持[も]っていません==。',
    translation:'Maaf, sekarang saya tidak membawa uang tunai.',
    note:'持[も]っていません berarti “tidak punya” maupun “sedang tidak membawa”.',
   },
   dialogue:{
    label:'Percakapan · Mengecek cuaca sebelum keluar',
    turns:[
     {speaker:'A',ja:'外[そと]、まだ雨[あめ]が降[ふ]っていますか。',translation:'Di luar masih hujan nggak?'},
     {speaker:'B',ja:'いいえ、もう==降[ふ]っていません==よ。晴[は]れてきました。',translation:'Enggak, sudah tidak hujan lagi kok. Sudah mulai cerah.'},
    ],
    note:'もう + V ていません berarti “sudah tidak sedang … lagi”.',
   },
   reading:{
    label:'Bacaan singkat · Tentang gaya hidup teman',
    ja:'アリさんは大学[だいがく]の近[ちか]くに住[す]んでいますから、自転車[じてんしゃ]も車[くるま]も==持[も]っていません==。今[いま]はアルバイトも==していません==。毎日[まいにち]、勉強[べんきょう]に集中[しゅうちゅう]しています。',
    translation:'Karena Ari tinggal dekat kampus, dia tidak punya sepeda maupun mobil. Sekarang dia juga tidak sedang kerja paruh waktu. Setiap hari dia fokus belajar.',
    note:'Perhatikan kontras 住[す]んでいます / 集中[しゅうちゅう]しています (positif) dengan 持[も]っていません / していません (negatif).',
   },
   comparison:{
    heading:'V ていません vs V ません',
    leftLabel:'V ていません',
    rightLabel:'V ません',
    rows:[
     {aspect:'Makna',left:'**Tidak sedang / tidak dalam status** saat ini',right:'**Tidak akan / tidak biasa** (niat / kebiasaan)'},
     {aspect:'Contoh',left:'今[いま]、雨[あめ]は==降[ふ]っていません==。',right:'明日[あした]、雨[あめ]は==降[ふ]りません==。',ja:true},
     {aspect:'Terjemahan',left:'Sekarang tidak sedang hujan.',right:'Besok tidak akan hujan.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai 持ちません untuk “tidak punya/bawa”',
     wrong:'今[いま]、ペンを持[も]ちません。',
     right:'今[いま]、ペンを==持[も]っていません==。',
     reason:'Untuk menyatakan sedang tidak membawa atau tidak memiliki sesuatu, selalu pakai **持[も]っていません**.',
    },
    {
     kind:'boundary',
     badge:'Pengecualian 知っています → 知りません',
     wrong:'その人[ひと]を知[し]っていません。',
     right:'その人[ひと]を==知[し]りません==。',
     reason:'Khusus kata kerja 知[し]る (“tahu/kenal”), bentuk negatif sopannya selalu **知[し]りません**.',
    },
   ],
  },
  writing:{
   heading:'Coba tulis dua kalimat negatif dengan V ていません.',
   prompt:'Tulis 2 kalimat memakai V ていません (misalnya barang yang tidak kamu punya/bawa atau aktivitas yang tidak sedang dilakukan).',
   aids:[
    {ja:'持[も]っていません',meaning:'tidak punya / tidak bawa'},
    {ja:'降[ふ]っていません',meaning:'tidak sedang turun (hujan)'},
    {ja:'結婚[けっこん]していません',meaning:'belum menikah'},
    {ja:'〜ていません',meaning:'tidak sedang …'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Mengubah います menjadi いません secara tepat pada bentuk て/で.',
    'Tidak menerapkan ていません pada 知[し]る (yang seharusnya 知[し]りません).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V (bentuk て/で) + ==いません==',isJa:true},
    {key:'Tidak punya/bawa',value:'N を==持[も]っていません==',isJa:true},
    {key:'Sudah tidak lagi',value:'もう V ==ていません==',isJa:true},
    {key:'Pengecualian',value:'知[し]っています → ==知[し]りません==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Gunakan **持[も]っていません** (bukan 持[も]ちません) untuk “tidak punya/bawa”, dan ingat **知[し]りません** sebagai satu-satunya pengecualian.',
   reminder:{ja:'今[いま]、雨[あめ]は==降[ふ]っていません==。',translation:'Sekarang tidak sedang hujan.'},
   relatedTitle:'Pola terkait',
   related:[
    {ja:'まだ V ていません',meaning:'masih belum …'},
    {ja:'V ています',meaning:'sedang / status hasil'},
    {ja:'V ません',meaning:'tidak / tidak akan'},
   ],
  },
  practiceLead:'Pastikan V ていません digunakan untuk menyangkal kejadian yang sedang berlangsung atau status sekarang (kecuali 知[し]りません).',
 },

 G100:{
  id:'G100',
  strandLabel:'Nominalisasi · Hobi & Kesukaan Aksi',
  meaning:{
   heading:'Mengubah kata kerja menjadi “kegiatan …” untuk menyatakan hobi: V るのが好[す]きです.',
   lead:'Di Unit 7 kamu sudah bisa bilang suka benda (**音楽[おんがく]が好[す]きです**). Tapi bagaimana kalau kamu suka **melakukan sesuatu** (“suka memasak”, “suka nonton film”)? Tempelkan **の** di belakang **bentuk kamus** kata kerjamu → **V るのが好[す]きです**!',
   beforeAfter:{
    beforeLabel:'Suka kata benda (N が好[す]きです)',
    beforeText:'音楽[おんがく]が好[す]きです。',
    beforeIsJapanese:true,
    beforeSub:'Saya suka musik.',
    afterLabel:'Suka melakukan aksi (V るのが好[す]きです)',
    afterJa:'音楽[おんがく]を==聞[き]くのが好[す]きです==。',
    afterSub:'Saya suka mendengarkan musik.',
   },
   breakdownTitle:'Bedah kalimat · の membungkus kata kerja jadi seperti kata benda',
   tokens:[
    {ja:'料理[りょうり]を作[つく]る',role:'Bentuk kamus',literal:'memasak'},
    {ja:'==の==',role:'Pembentuk nomina',literal:'kegiatan …',focus:true},
    {ja:'==が好[す]きです==',role:'Predikat kesukaan',literal:'suka',focus:true},
   ],
  },
  formation:{
   heading:'Tambahkan の setelah bentuk kamus sebelum が好[す]きです.',
   lead:'Partikel **の** setelah kata kerja bentuk kamus berfungsi seperti “-ing” atau “hal …” yang mengubah kata kerja jadi nomina. Begitu sudah dibungkus **V るの**, kamu bebas menyambungkannya dengan **が好[す]きです**, **が嫌[きら]いです**, **が上手[じょうず]です** (mahir), atau **が下手[へた]です** (kurang pandai)!',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'V (bentuk kamus)',label:'作[つく]る / 読[よ]む / 泳[およ]ぐ'},
    {form:'==のが==',label:'Pembentuk nomina + が',focus:true},
    {form:'==好[す]きです== / 上手[じょうず]です',label:'Suka / mahir / dll.',focus:true},
   ],
   workedParts:['写真[しゃしん]を撮[と]る','==のが==','==好[す]きです==。'],
   workedTranslation:'Saya suka memotret.',
   tables:[
    {
     heading:'Berbagai predikat yang cocok dengan V るのが…',
     headers:['Makna','Contoh kalimat','Arti'],
     rows:[
      {cells:['Suka','絵[え]を==描[か]くのが好[す]きです==。','Saya suka menggambar.'],jaCols:[1]},
      {cells:['Sangat suka','友達[ともだち]と==話[はな]すのが大好[だいす]きです==。','Saya sangat suka mengobrol dengan teman.'],jaCols:[1],badge:{text:'Favorit',tone:'mint'}},
      {cells:['Mahir / pandai','姉[あね]はケーキを==作[つく]るのが上手[じょうず]です==。','Kakak saya pandai membuat kue.'],jaCols:[1]},
      {cells:['Cepat / lambat','弟[おとうと]は==走[はし]るのが速[はや]いです==。','Adik laki-laki saya larinya cepat.'],jaCols:[1],badge:{text:'Sifat い',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'趣味[しゅみ]は何[なん]ですか。',translation:'Hobi Anda apa?'},
    {speaker:'B',ja:'おいしい店[みせ]を==探[さが]すのが好[す]きです==。',translation:'Saya suka mencari restoran enak.'},
   ],
  },
  examples:{
   heading:'Cara paling ekspresif dan alami untuk menceritakan hobimu.',
   lead:'Daripada hanya menyebut satu kata benda (“saya suka buku”), memakai **V るのが好[す]きです** membuat ceritamu langsung hidup (“saya suka membaca novel di kafe”).',
   sentence:{
    label:'Kalimat · Cerita hobi spesifik',
    ja:'カフェで本[ほん]を==読[よ]むのが好[す]きです==。',
    translation:'Saya suka membaca buku di kafe.',
    note:'Seluruh frasa カフェで本[ほん]を読[よ]む dibungkus rapi oleh の menjadi satu subjek untuk が好[す]きです.',
   },
   dialogue:{
    label:'Percakapan · Saling kenal lewat hobi',
    turns:[
     {speaker:'A',ja:'休[やす]みの日[ひ]は何[なに]をするのが好[す]きですか。',translation:'Di hari libur kamu suka melakukan apa?'},
     {speaker:'B',ja:'家[いえ]で映画[えいが]を==見[み]るのが好[す]きです==。でも、掃除[そうじ]を==するのはあまり好[す]きじゃありません==。',translation:'Saya suka nonton film di rumah. Tapi bersih-bersih saya kurang suka.'},
    ],
    note:'Perhatikan partikel が bisa berubah jadi は saat membandingkan/menyangkal (掃除[そうじ]をするのは…).',
   },
   reading:{
    label:'Bacaan singkat · Hobi di keluarga kami',
    ja:'父[ちち]は庭[にわ]で花[はな]を==育[そだ]てるのが好[す]きです==。母[はは]は新[あたら]しい料理[りょうり]を==作[つく]るのが好[す]きです==。私[わたし]は家族[かぞく]の料理[りょうり]を==食[た]べるのが大好[だいす]きです==！',
    translation:'Ayah suka menanam bunga di halaman. Ibu suka membuat masakan baru. Kalau saya, paling suka makan masakan keluarga!',
    note:'Semua kata kerja di depan のが wajib dalam bentuk kamus (育[そだ]てる, 作[つく]る, 食[た]べる).',
   },
   comparison:{
    heading:'N が好[す]きです vs V るのが好[す]きです',
    leftLabel:'N が好[す]きです',
    rightLabel:'V るのが好[す]きです',
    rows:[
     {aspect:'Isi kesukaan',left:'**Benda / kategori** (コーヒー, サッカー)',right:'**Melakukan kegiatan** (飲[の]む, 見[み]る, 作[つく]る)'},
     {aspect:'Butuh の?',left:'**Tidak** (langsung N が好[す]きです)',right:'**Wajib の** (V る==の==が好[す]きです)'},
     {aspect:'Contoh',left:'サッカー==が好[す]きです==。',right:'サッカーを==見[み]るのが好[す]きです==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Lupa pembentuk nomina の',
     wrong:'泳[およ]ぐが好[す]きです。',
     right:'==泳[およ]ぐのが好[す]きです==。',
     reason:'Kata kerja tidak bisa langsung ketemu が好[す]きです—bungkus dulu dengan **の** (**泳[およ]ぐのが好[す]きです**).',
    },
    {
     kind:'error',
     badge:'Jangan pakai bentuk ます sebelum のが',
     wrong:'歌[うた]いますのが好[す]きです。',
     right:'==歌[うた]うのが好[す]きです==。',
     reason:'Sebelum のが wajib memakai **bentuk kamus** (歌[うた]う), bukan bentuk sopan ます.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan dua kegiatan favoritmu dengan V るのが好[す]きです.',
   prompt:'Tulis 2 kalimat memakai V るのが好[す]きです / 大好[だいす]きです (atau 上手[じょうず]です) tentang hobimu.',
   aids:[
    {ja:'作[つく]るのが好[す]きです',meaning:'suka membuat/memasak'},
    {ja:'見[み]るのが好[す]きです',meaning:'suka menonton'},
    {ja:'撮[と]るのが好[す]きです',meaning:'suka memotret'},
    {ja:'聞[き]くのが好[す]きです',meaning:'suka mendengarkan'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Kata kerja sebelum のが dalam bentuk kamus (bukan ます).',
    'Menyertakan の sebelum が好[す]きです.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V (kamus) + ==のが好[す]きです==',isJa:true},
    {key:'Sangat suka',value:'V (kamus) + ==のが大好[だいす]きです==',isJa:true},
    {key:'Mahir / kurang',value:'V (kamus) + ==のが上手[じょうず]です / 下手[へた]です==',isJa:true},
    {key:'Tanya',value:'何[なに]を==するのが好[す]きですか==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu pakai **bentuk kamus + の** sebelum が好[す]きです (**泳[およ]ぐのが好[す]きです**, bukan 泳[およ]ぐが好[す]き atau 泳[およ]ぎますのが好[す]き).',
   reminder:{ja:'カフェで本[ほん]を==読[よ]むのが好[す]きです==。',translation:'Saya suka membaca buku di kafe.'},
   relatedTitle:'Pola nominalisasi lainnya',
   related:[
    {ja:'N が好[す]きです',meaning:'suka benda N'},
    {ja:'V ることができます',meaning:'bisa melakukan V'},
    {ja:'趣味[しゅみ]は V ることです',meaning:'hobi saya adalah V'},
   ],
  },
  practiceLead:'Pastikan kata kerja berada dalam bentuk kamus lalu dibungkus dengan の sebelum が好[す]きです.',
 },

 G101:{
  id:'G101',
  strandLabel:'Aspek Waktu · Masih Belum (まだ)',
  meaning:{
   heading:'Menyatakan sesuatu “masih belum dilakukan” dengan まだ + V ていません.',
   lead:'Saat seseorang bertanya **“Sudah makan siang belum?”** dan kamu **belum** melakukannya, jangan pakai ませんでした! Dalam bahasa Jepang, “masih belum (tapi nanti mungkin dilakukan)” selalu memakai **まだ + V ていません**.',
   beforeAfter:{
    beforeLabel:'Bentuk lampau negatif biasa (hanya fakta lalu)',
    beforeText:'昼[ひる]ごはんを食[た]べませんでした。',
    beforeIsJapanese:true,
    beforeSub:'Saya tidak makan siang. (Seolah sudah lewat dan selesai)',
    afterLabel:'Masih belum dilakukan sampai sekarang (まだ〜ていません)',
    afterJa:'==まだ==昼[ひる]ごはんを==食[た]べていません==。',
    afterSub:'Saya masih belum makan siang. (Sampai detik ini belum)',
   },
   breakdownTitle:'Bedah kalimat · まだ (“masih”) + V ていません (“belum terjadi”)',
   tokens:[
    {ja:'==まだ==',role:'“Masih / belum”',literal:'masih',focus:true},
    {ja:'昼[ひる]ごはんを',role:'Objek',literal:'makan siang'},
    {ja:'==食[た]べていません==',role:'Status belum selesai',literal:'belum makan',focus:true},
   ],
  },
  formation:{
   heading:'Pasangkan まだ dengan V ていません.',
   lead:'Aturan emas JLPT N5: pertanyaan **もう V ましたか** (“Apakah sudah…?”) punya dua jawaban baku: **はい、もう V ました** (“Ya, sudah”) atau **いいえ、まだです / いいえ、まだ V ていません** (“Belum / Masih belum…”).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'==まだ==',label:'Masih / belum',focus:true},
    {form:'Objek + V (bentuk て/で)',label:'Aksi yang belum dikerjakan'},
    {form:'==いません==。',label:'Status hingga kini',focus:true},
   ],
   workedParts:['==まだ==','宿題[しゅくだい]を終[お]わらせて','==いません==。'],
   workedTranslation:'Saya masih belum menyelesaikan PR.',
   tables:[
    {
     heading:'Pasangan tanya-jawab もう〜ましたか ↔ まだ〜ていません',
     headers:['Pertanyaan (sudah?)','Jawaban belum (panjang)','Jawaban singkat'],
     rows:[
      {cells:['もう昼[ひる]ごはんを食[た]べましたか。','いいえ、==まだ食[た]べていません==。','いいえ、==まだです==。'],jaCols:[0,1,2],badge:{text:'Wajib hafal!',tone:'mint'}},
      {cells:['もうレポートを出[だ]しましたか。','いいえ、==まだ出[だ]していません==。','いいえ、==まだです==。'],jaCols:[0,1,2]},
      {cells:['もう荷造[にづく]りをしましたか。','いいえ、==まだしていません==。','いいえ、==まだです==。'],jaCols:[0,1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'もうその映画[えいが]を見[み]ましたか。',translation:'Kamu sudah nonton film itu belum?'},
    {speaker:'B',ja:'いいえ、==まだ見[み]ていません==。今週末[こんしゅうまつ]見[み]る予定[よてい]です。',translation:'Belum, saya belum menontonnya. Rencananya akhir pekan ini.'},
   ],
  },
  examples:{
   heading:'Menyiratkan “sampai sekarang belum, tapi nanti akan dilakukan”.',
   lead:'Mengapa memakai **ていません** bukan **ませんでした**? Karena **ていません** menunjukkan **status yang masih berlaku sampai detik ini**—pintu untuk melakukannya nanti masih terbuka!',
   sentence:{
    label:'Kalimat · Status persiapan perjalanan',
    ja:'ホテルは==まだ予約[よやく]していません==。',
    translation:'Hotelnya masih belum saya pesan.',
    note:'Sangat umum saat mengecek daftar persiapan sebelum berangkat.',
   },
   dialogue:{
    label:'Percakapan · Mengecek kedatangan teman',
    turns:[
     {speaker:'A',ja:'田中[たなか]さんはもう来[き]ましたか。',translation:'Apakah Pak Tanaka sudah datang?'},
     {speaker:'B',ja:'いいえ、==まだ来[き]ていません==。もうすぐ着[つ]くと思[おも]います。',translation:'Belum, dia masih belum datang. Saya kira sebentar lagi sampai.'},
    ],
    note:'Perhatikan 来[く]る → 来[き]て → まだ来[き]ていません (“masih belum datang”).',
   },
   reading:{
    label:'Bacaan singkat · Menjelang pindah rumah',
    ja:'来週[らいしゅう]、新[あたら]しいアパートへ引[ひ]っ越[こ]します。家具[かぐ]はもう買[か]いました。でも、カーテンは==まだ買[か]っていません==。荷物[にもつ]も==まだ片付[かたづ]けていません==。',
    translation:'Minggu depan saya pindah ke apartemen baru. Perabotan sudah saya beli. Tapi tirai masih belum saya beli. Barang-barang juga masih belum saya bereskan.',
    note:'Lihat kontras jernih antara yang sudah selesai (もう買[か]いました) dan yang belum (まだ買[か]っていません).',
   },
   comparison:{
    heading:'まだ V ていません vs V ませんでした',
    leftLabel:'まだ V ていません',
    rightLabel:'V ませんでした',
    rows:[
     {aspect:'Arti',left:'**Masih belum** (sampai sekarang belum, nanti mungkin iya)',right:'**Tidak melakukan** (kejadian masa lalu sudah selesai)'},
     {aspect:'Contoh',left:'==まだ==手紙[てがみ]を==書[か]いていません==。',right:'昨日[きのう]、手紙[てがみ]を==書[か]きませんでした==。',ja:true},
     {aspect:'Jawab もう〜ましたか',left:'**Jawaban yang benar!**',right:'**Salah** jika dipasangkan dengan まだ'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'まだ tidak berpasangan dengan ませんでした!',
     wrong:'いいえ、まだ食[た]べませんでした。',
     right:'いいえ、==まだ食[た]べていません==。',
     reason:'Ini salah satu jebakan paling terkenal di JLPT N5: setelah **まだ** (“belum”), selalu gunakan **V ていません**, bukan V ませんでした!',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai まだません',
     wrong:'まだ宿題[しゅくだい]をしません。',
     right:'==まだ==宿題[しゅくだい]を==していません==。',
     reason:'Untuk menyatakan sesuatu yang masih belum diselesaikan hingga saat ini, wajib memakai **まだ + V ていません**.',
    },
   ],
  },
  writing:{
   heading:'Coba sebutkan dua hal yang masih belum kamu lakukan hari ini.',
   prompt:'Tulis 2 kalimat memakai まだ + V ていません tentang tugas, rencana, atau aktivitas yang belum selesai.',
   aids:[
    {ja:'まだ〜ていません',meaning:'masih belum …'},
    {ja:'食[た]べていません',meaning:'belum makan'},
    {ja:'買[か]っていません',meaning:'belum beli'},
    {ja:'決[き]めていません',meaning:'belum memutuskan'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Memasangkan まだ dengan V ていません (bukan V ませんでした atau V ません).',
    'Bentuk て/で sebelum いません sudah tepat.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'==まだ== + V ==ていません==',isJa:true},
    {key:'Jawaban singkat',value:'いいえ、==まだです==。',isJa:true},
    {key:'Pasangan tanya',value:'もう V ましたか → いいえ、==まだ V ていません==',isJa:true},
    {key:'Larangan keras',value:'Jangan tulis まだ V ませんでした!'},
   ],
   exceptionTitle:'Jebakan #1 di JLPT N5',
   exceptionBody:'Setelah **まだ** (“masih belum”), **selalu pakai V ていません**—jangan pernah memasangkannya dengan **V ませんでした**!',
   reminder:{ja:'いいえ、==まだ==昼[ひる]ごはんを==食[た]べていません==。',translation:'Belum, saya masih belum makan siang.'},
   relatedTitle:'Pasangan aspek waktu',
   related:[
    {ja:'もう V ました',meaning:'sudah melakukan V'},
    {ja:'V ていません',meaning:'tidak sedang / belum'},
    {ja:'もうすぐ',meaning:'sebentar lagi'},
   ],
  },
  practiceLead:'Ingat pasangan emasnya: まだ selalu diikuti V ていません (atau singkat まだです), tidak pernah V ませんでした.',
 },

 G102:{
  id:'G102',
  strandLabel:'Aspek Waktu · Sudah Selesai (もう)',
  meaning:{
   heading:'Menyatakan bahwa suatu tindakan “sudah selesai” dengan もう + V ました.',
   lead:'Pasangan dari まだ〜ていません adalah **もう + V ました** (“sudah …”). Menambahkan **もう** menegaskan bahwa aksinya **telah tuntas** sampai saat pembicaraan berlangsung.',
   beforeAfter:{
    beforeLabel:'Laporan lampau biasa',
    beforeText:'宿題[しゅくだい]をしました。',
    beforeIsJapanese:true,
    beforeSub:'Saya mengerjakan PR.',
    afterLabel:'Menegaskan sudah beres (もう + V ました)',
    afterJa:'==もう==宿題[しゅくだい]を==しました==。',
    afterSub:'Saya sudah mengerjakan PR.',
   },
   breakdownTitle:'Bedah kalimat · もう (“sudah”) + V ました (selesai)',
   tokens:[
    {ja:'==もう==',role:'Penegas tuntas',literal:'sudah',focus:true},
    {ja:'切符[きっぷ]を',role:'Objek',literal:'tiket'},
    {ja:'==買[か]いました==',role:'Lampau selesai',literal:'sudah membeli',focus:true},
   ],
  },
  formation:{
   heading:'Pasangkan もう dengan V ました.',
   lead:'Pola dasarnya super bersih: tanya dengan **もう V ましたか** (“Apakah sudah …?”) dan jawab **はい、もう V ました** (“Ya, sudah”). Bonus penting: jika **もう** diikuti negatif (**もう行[い]きません**), artinya berubah jadi **“sudah tidak … lagi”**.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'==もう==',label:'Sudah',focus:true},
    {form:'Objek + V ==ました==',label:'Aksi tuntas (lampau)',focus:true},
   ],
   workedParts:['==もう==','ホテルを==予約[よやく]しました==。'],
   workedTranslation:'Saya sudah memesan hotel.',
   tables:[
    {
     heading:'Pemakaian もう dalam pertanyaan, jawaban selesai, & kalimat negatif',
     headers:['Fungsi','Contoh kalimat','Arti'],
     rows:[
      {cells:['Bertanya sudah?','==もう==昼[ひる]ごはんを==食[た]べましたか==。','Apakah kamu sudah makan siang?'],jaCols:[1]},
      {cells:['Menjawab sudah','はい、==もう食[た]べました==。','Ya, saya sudah makan.'],jaCols:[1],badge:{text:'Selesai',tone:'mint'}},
      {cells:['Sudah selesai semua','準備[じゅんび]は==もう終[お]わりました==。','Persiapannya sudah selesai.'],jaCols:[1]},
      {cells:['Dengan negatif','==もう==おなかがいっぱいですから、==食[た]べません==。','Sudah kenyang, jadi saya tidak makan lagi.'],jaCols:[1],badge:{text:'Tidak lagi',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'==もう==国[くに]の家族[かぞく]に電話[でんわ]を==かけましたか==。',translation:'Sudah menelepon keluarga di kampung halaman belum?'},
    {speaker:'B',ja:'はい、さっき==もうかけました==。',translation:'Ya, barusan sudah saya telepon.'},
   ],
  },
  examples:{
   heading:'Menutup percakapan progres pekerjaan dan persiapan dengan jernih.',
   lead:'Perhatikan posisi **もう**: biasanya ditaruh di awal kalimat atau tepat sebelum objek/kata kerja (**もうメールを送[おく]りました** / **メールはもう送[おく]りました**).',
   sentence:{
    label:'Kalimat · Melaporkan tugas beres',
    ja:'先生[せんせい]、レポートは==もう出[だ]しました==。',
    translation:'Pak/Bu guru, laporannya sudah saya kumpulkan.',
    note:'Sangat sopan dan langsung memberi kepastian bahwa tugasnya tuntas.',
   },
   dialogue:{
    label:'Percakapan · Mengecek persiapan berangkat',
    turns:[
     {speaker:'A',ja:'パスポートは==もう==かばんに入[い]れ==ましたか==。',translation:'Paspornya sudah dimasukkan ke tas belum?'},
     {speaker:'B',ja:'はい、==もう入[い]れました==よ。大丈夫[だいじょうぶ]です。',translation:'Ya, sudah saya masukkan kok. Aman.'},
    ],
    note:'もう + ましたか ↔ はい、もう + ました adalah pasangan cek progres paling sering dipakai di Jepang.',
   },
   reading:{
    label:'Bacaan singkat · Rencana pulang kerja',
    ja:'今日[きょう]の仕事[しごと]は==もう終[お]わりました==。メールの返事[へんじ]も==もう書[か]きました==。でも、明日[あした]の会議[かいぎ]の資料[しりょう]はまだ作[つく]っていません。あと十分[じゅっぷん]で終[お]わらせます。',
    translation:'Pekerjaan hari ini sudah selesai. Balasan email juga sudah saya tulis. Tapi bahan rapat besok masih belum saya buat. Saya akan menyelesaikannya dalam sepuluh menit lagi.',
    note:'Perpaduan もう〜ました (sudah selesai) dan まだ〜ていません (belum selesai) merangkum status kerja dengan sangat rapi.',
   },
   comparison:{
    heading:'もう + V ました (“sudah”) vs まだ + V ていません (“belum”)',
    leftLabel:'もう + V ました',
    rightLabel:'まだ + V ていません',
    rows:[
     {aspect:'Status aksi',left:'**Sudah selesai** dilakukan',right:'**Masih belum** dilakukan sampai sekarang'},
     {aspect:'Bentuk verba',left:'**Lampau positif (ました)**',right:'**Negatif aspek (ていません)**'},
     {aspect:'Contoh',left:'==もう==切符[きっぷ]を==買[か]いました==。',right:'==まだ==切符[きっぷ]を==買[か]っていません==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai もう + V ます untuk “sudah”',
     wrong:'はい、もうご飯[はん]を食[た]べます。',
     right:'はい、==もう==ご飯[はん]を==食[た]べました==。',
     reason:'Untuk menyatakan tindakan sudah tuntas, **もう** harus berpasangan dengan bentuk lampau **V ました**.',
    },
    {
     kind:'boundary',
     badge:'Menyangkal もう〜ましたか jangan pakai もう〜ませんでした',
     wrong:'いいえ、もう食[た]べませんでした。',
     right:'いいえ、==まだ食[た]べていません==。',
     reason:'Untuk menjawab “belum”, ganti もう menjadi **まだ** dan ubah kata kerjanya ke **V ていません**!',
    },
   ],
  },
  writing:{
   heading:'Coba laporkan dua hal yang sudah selesai kamu kerjakan hari ini.',
   prompt:'Tulis 2 kalimat memakai もう + V ました (dan boleh tambahkan 1 kontras dengan まだ〜ていません).',
   aids:[
    {ja:'もう〜ました',meaning:'sudah …'},
    {ja:'終[お]わりました',meaning:'sudah selesai'},
    {ja:'買[か]いました',meaning:'sudah beli'},
    {ja:'まだ〜ていません',meaning:'masih belum …'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Memasangkan もう dengan bentuk lampau positif V ました.',
    'Jika menyertakan jawaban belum, beralih ke まだ + V ていません.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sudah',value:'==もう== + V ==ました==',isJa:true},
    {key:'Tanya',value:'==もう== + V ==ましたか== (“Sudah … belum?”)',isJa:true},
    {key:'Jawab “belum”',value:'いいえ、==まだです== / ==まだ V ていません==',isJa:true},
    {key:'Dengan negatif',value:'==もう== + V ません (“sudah tidak … lagi”)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Pasangkan **もう** (“sudah”) dengan **V ました**, dan saat menjawab “belum” selalu ganti ke **まだ + V ていません** (bukan もう〜ませんでした).',
   reminder:{ja:'はい、==もう==宿題[しゅくだい]を==しました==。',translation:'Ya, saya sudah mengerjakan PR.'},
   relatedTitle:'Pasangan aspek waktu',
   related:[
    {ja:'まだ V ていません',meaning:'masih belum …'},
    {ja:'V ました',meaning:'lampau sopan'},
    {ja:'もうすぐ',meaning:'sebentar lagi'},
   ],
  },
  practiceLead:'Pasangkan もう dengan V ました untuk aksi yang sudah selesai, dan jawab negatifnya dengan まだ + V ていません.',
 },
};
