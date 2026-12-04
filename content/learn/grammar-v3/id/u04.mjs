export default {
 G019:{
  id:'G019',
  strandLabel:'Kata Kerja · Bentuk Sopan',
  meaning:{
   heading:'Menyatakan kebiasaan atau rencana secara sopan dengan ～ます.',
   lead:'Bentuk **～ます** adalah bentuk kata kerja sopan standar di bahasa Jepang. Satu bentuk ini bisa berarti **kebiasaan** (“setiap hari makan”) sekaligus **rencana masa depan** (“besok akan pergi”).',
   beforeAfter:{
    beforeLabel:'Bentuk kamus (kasual)',
    beforeText:'毎日[まいにち]、日本語[にほんご]を勉強[べんきょう]する。',
    beforeIsJapanese:true,
    beforeSub:'Setiap hari belajar bahasa Jepang. (Santai / ke teman)',
    afterLabel:'Diubah jadi sopan (～ます)',
    afterJa:'毎日[まいにち]、日本語[にほんご]を勉強[べんきょう]==します==。',
    afterSub:'Setiap hari saya belajar bahasa Jepang. (Sopan & rapi)',
   },
   breakdownTitle:'Satu bentuk, dua fungsi waktu · cek kata waktunya',
   tokens:[
    {ja:'毎朝[まいあさ]、走[はし]==ります==',role:'Kebiasaan rutin',literal:'setiap pagi berlari',focus:true},
    {ja:'明日[あした]、行[い]==きます==',role:'Rencana masa depan',literal:'besok akan pergi',focus:true},
   ],
  },
  formation:{
   heading:'Kenali bunyi depan ～ます pada tiga kelompok kata kerja.',
   lead:'Sebagian besar buku N5 langsung mengenalkan kata kerja dalam bentuk **～ます**, sehingga kamu bisa langsung memakainya. Kalau berasal dari bentuk kamus, lihat tiga pola ubahannya di tabel bawah.',
   chainTitle:'Bentuk kamus → bentuk ～ます',
   chainKind:'transform',
   steps:[
    {form:'Bentuk kamus',label:'食[た]べる / 飲[の]む'},
    {form:'Akar ～ます',label:'食[た]べ / 飲[の]み'},
    {form:'==〜ます==',label:'Sopan sekarang/depan',focus:true},
   ],
   tables:[
    {
     heading:'Tiga kelompok kata kerja menuju ～ます',
     headers:['Kelompok','Aturan','Contoh','Arti'],
     rows:[
      {cells:['Kel. 1 (Godan)','Vokal u → i + ==ます==','飲[の]む → 飲[の]み==ます== / 書[か]く → 書[か]き==ます==','minum / menulis'],jaCols:[2]},
      {cells:['Kel. 2 (Ichidan)','Buang る + ==ます==','食[た]べる → 食[た]べ==ます== / 見[み]る → 見[み]==ます==','makan / melihat'],jaCols:[2]},
      {cells:['Kel. 3 (Tak beraturan)','Hafalkan dua kata','する → ==します== / 来[く]る → ==来[き]ます==','melakukan / datang'],jaCols:[2],badge:{text:'Hafal',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'明日[あした]、学校[がっこう]へ行[い]==きます==か。',translation:'Besok kamu pergi ke sekolah?'},
    {speaker:'B',ja:'はい、行[い]==きます==。',translation:'Ya, saya pergi.'},
   ],
  },
  examples:{
   heading:'Konteks waktu menentukan kebiasaan vs rencana.',
   lead:'Karena bahasa Jepang tidak punya kata khusus “akan”, kata keterangan waktu seperti **毎日[まいにち]** (setiap hari) atau **明日[あした]** (besok) langsung memperjelas maknanya.',
   sentence:{
    label:'Kalimat · Kebiasaan rutin',
    ja:'毎朝[まいあさ]、六時[ろくじ]に起[お]==きます==。',
    translation:'Setiap pagi saya bangun jam enam.',
    note:'Adanya 毎朝[まいあさ] membuat 起[お]きます bermakna rutinitas harian.',
   },
   dialogue:{
    label:'Percakapan · Rencana akhir pekan',
    turns:[
     {speaker:'A',ja:'日曜日[にちようび]は何[なに]を==します==か。',translation:'Hari Minggu mau ngapain?'},
     {speaker:'B',ja:'友達[ともだち]と映画[えいが]を見[み]==ます==。',translation:'Saya akan nonton film bareng teman.'},
    ],
    note:'Di sini 見[み]ます berarti rencana yang akan datang (“akan menonton”).',
   },
   reading:{
    label:'Bacaan singkat · Rutinitas kerja',
    ja:'私[わたし]は朝[あさ]七時[しちじ]に家[いえ]を出[で]==ます==。九時[くじ]から五時[ごじ]まで会社[かいしゃ]で働[はたら]==きます==。夜[よる]は家[いえ]で本[ほん]を読[よ]==みます==。',
    translation:'Saya keluar rumah jam tujuh pagi. Dari jam sembilan sampai jam lima saya bekerja di kantor. Malam hari saya membaca buku di rumah.',
    note:'Semua kata kerja sopan selalu berdiri di paling akhir kalimat.',
   },
   comparison:{
    heading:'Kebiasaan / Rencana (～ます) vs Sedang berlangsung (～ています)',
    leftLabel:'V ます',
    rightLabel:'V ています',
    rows:[
     {aspect:'Arti',left:'**Kebiasaan rutin** atau **rencana mendatang**',right:'**Sedang dilakukan** saat ini juga'},
     {aspect:'Contoh',left:'今[いま]からコーヒーを飲[の]==みます==。',right:'今[いま]、コーヒーを飲[の]==んでいます==。',ja:true},
     {aspect:'Terjemahan',left:'Sebentar lagi saya minum kopi.',right:'Sekarang saya sedang minum kopi.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan tambah です',
     wrong:'本[ほん]を読[よ]みますです。',
     right:'本[ほん]を読[よ]==みます==。',
     reason:'～ます sudah merupakan penutup sopan untuk kata kerja—tidak boleh diikuti です lagi.',
    },
    {
     kind:'boundary',
     badge:'Salah kelompok (帰る・切る)',
     wrong:'家[いえ]へ帰[かえ]ます。',
     right:'家[いえ]へ帰[かえ]==ります==。',
     reason:'帰[かえ]る (pulang) termasuk Kelompok 1 meski berakhiran る, jadi bentuk sopannya **帰[かえ]ります**.',
    },
   ],
  },
  writing:{
   heading:'Coba tulis dua aktivitas sopan dengan ～ます.',
   prompt:'Tulis 1 kalimat kebiasaan sehari-hari dan 1 kalimat rencana besok atau akhir pekan menggunakan bentuk ～ます.',
   aids:[
    {ja:'毎朝[まいあさ]',meaning:'setiap pagi'},
    {ja:'明日[あした]',meaning:'besok'},
    {ja:'勉強[べんきょう]します',meaning:'belajar'},
    {ja:'行[い]きます',meaning:'pergi'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Kata kerja sopan berada di paling belakang kalimat tanpa です tambahan.',
    'Disertai kata waktu yang jelas (kebiasaan atau rencana).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Fungsi',value:'Kebiasaan rutin & rencana masa depan'},
    {key:'Kel. 1',value:'u → i + ==ます== (飲[の]み==ます==)',isJa:true},
    {key:'Kel. 2',value:'buang る + ==ます== (食[た]べ==ます==)',isJa:true},
    {key:'Kel. 3',value:'する→==します== · 来[く]る→==来[き]ます==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan tambahkan **です** di belakang ～ます, dan jangan pakai ～ます untuk aksi yang **sedang** kamu lakukan detik ini (itu ～ています).',
   reminder:{ja:'毎日[まいにち]、日本語[にほんご]を勉強[べんきょう]==します==。',translation:'Setiap hari saya belajar bahasa Jepang.'},
   relatedTitle:'Empat bentuk dasar ～ます',
   related:[
    {ja:'V ません',meaning:'tidak (negatif)'},
    {ja:'V ました',meaning:'sudah (lampau)'},
    {ja:'V ませんでした',meaning:'tidak (lampau)'},
   ],
  },
  practiceLead:'Cek apakah kata kerja memakai bentuk ～ます yang benar tanpa です tambahan.',
 },

 G020:{
  id:'G020',
  strandLabel:'Kata Kerja · Negatif Sopan',
  meaning:{
   heading:'Menyatakan “tidak melakukan” atau “tidak akan melakukan” secara sopan.',
   lead:'Untuk menyangkal kata kerja sopan, kamu tinggal mengganti akhiran **ます** menjadi **ません**. Berlaku sama rata untuk semua kelompok kata kerja tanpa pengecualian!',
   beforeAfter:{
    beforeLabel:'Positif sopan (～ます)',
    beforeText:'お酒[さけ]を飲[の]みます。',
    beforeIsJapanese:true,
    beforeSub:'Saya minum alkohol.',
    afterLabel:'Ganti ます → ません',
    afterJa:'お酒[さけ]を飲[の]==みません==。',
    afterSub:'Saya tidak minum alkohol.',
   },
   breakdownTitle:'Bedah kalimat · akar kata kerjanya tidak berubah',
   tokens:[
    {ja:'お酒[さけ]を',role:'Objek',literal:'alkohol'},
    {ja:'飲[の]み',role:'Akar kata kerja (tetap)',literal:'minum'},
    {ja:'==ません==',role:'Negatif sopan',literal:'tidak / tidak akan',focus:true},
   ],
  },
  formation:{
   heading:'Cukup tukar ます dengan ません di paling belakang.',
   lead:'Tidak peduli Kelompok 1, 2, atau 3—selama kamu sudah tahu bentuk **～ます**, bentuk negatifnya 100% teratur: **ます → ません**.',
   chainTitle:'Perubahan positif → negatif',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'Positif sopan'},
    {form:'V ==ません==',label:'Negatif sopan',focus:true},
   ],
   tables:[
    {
     heading:'Contoh ubahan ～ます → ～ません',
     headers:['Positif','Negatif','Arti negatif'],
     rows:[
      {cells:['食[た]べます','食[た]べ==ません==','tidak makan'],jaCols:[0,1]},
      {cells:['行[い]きます','行[い]き==ません==','tidak pergi'],jaCols:[0,1]},
      {cells:['します','し==ません==','tidak melakukan'],jaCols:[0,1]},
      {cells:['来[き]ます','来[き]==ません==','tidak datang'],jaCols:[0,1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'朝[あさ]ごはんを食[た]べますか。',translation:'Apakah kamu makan sarapan?'},
    {speaker:'B',ja:'いいえ、あまり食[た]べ==ません==。',translation:'Tidak, saya jarang makan sarapan.'},
   ],
  },
  examples:{
   heading:'Cocok untuk kebiasaan yang tidak dilakukan maupun menolak rencana.',
   lead:'Biar terdengar makin natural, pasangkan **～ません** dengan kata keterangan seperti **あまり** (tidak begitu / jarang) atau **全然[ぜんぜん]** (sama sekali tidak).',
   sentence:{
    label:'Kalimat · Kebiasaan yang tidak dilakukan',
    ja:'私[わたし]はたばこを吸[す]==いません==。',
    translation:'Saya tidak merokok.',
    note:'Menyatakan kebiasaan atau prinsip pribadi dengan sopan dan tegas.',
   },
   dialogue:{
    label:'Percakapan · Rencana akhir pekan',
    turns:[
     {speaker:'A',ja:'明日[あした]、パーティーに行[い]きますか。',translation:'Besok kamu pergi ke pesta?'},
     {speaker:'B',ja:'すみません、仕事[しごと]がありますから、行[い]き==ません==。',translation:'Maaf, karena ada kerjaan, saya tidak pergi.'},
    ],
    note:'Menambahkan alasan singkat sebelum ～ません membuat penolakan terasa jauh lebih halus.',
   },
   reading:{
    label:'Bacaan singkat · Gaya hidup sehat',
    ja:'私[わたし]は夜[よる]おそくに甘[あま]い物[もの]を食[た]べ==ません==。テレビもあまり見[み]==ません==。そのかわり、毎日[まいにち]三十分[さんじゅっぷん]歩[ある]きます。',
    translation:'Saya tidak makan makanan manis larut malam. TV juga jarang saya tonton. Sebagai gantinya, saya berjalan kaki 30 menit setiap hari.',
    note:'Perhatikan あまり selalu berpasangan dengan bentuk negatif (～ません).',
   },
   comparison:{
    heading:'V ません (kata kerja) vs N ではありません (kata benda)',
    leftLabel:'V ません',
    rightLabel:'N ではありません',
    rows:[
     {aspect:'Dipakai untuk',left:'Menyangkal **kata kerja** (tidak makan/pergi)',right:'Menyangkal **kata benda** (bukan guru/buku)'},
     {aspect:'Contoh',left:'肉[にく]を食[た]べ==ません==。',right:'先生[せんせい]==ではありません==。',ja:true},
     {aspect:'Jangan tertukar',left:'Bukan 食[た]べではありません',right:'Bukan 先生[せんせい]ません'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai ありません untuk verba',
     wrong:'コーヒーを飲[の]みありません。',
     right:'コーヒーを飲[の]==みません==。',
     reason:'Kata kerja disangkal dengan **～ません**, bukan ありません (kecuali kata kerja あります sendiri → ありません).',
    },
    {
     kind:'boundary',
     badge:'あまり wajib berpasangan negatif',
     wrong:'テレビをあまり見[み]ます。',
     right:'テレビをあまり見[み]==ません==。',
     reason:'Kata あまり (“tidak begitu / jarang”) selalu menutup kalimatnya dengan bentuk negatif **～ません**.',
    },
   ],
  },
  writing:{
   heading:'Coba tulis dua hal yang tidak kamu lakukan.',
   prompt:'Tulis 2 kalimat memakai ～ません: satu kebiasaan yang tidak kamu lakukan dan satu hal yang jarang kamu lakukan (pakai あまり).',
   aids:[
    {ja:'あまり',meaning:'tidak begitu / jarang'},
    {ja:'全然[ぜんぜん]',meaning:'sama sekali tidak'},
    {ja:'飲[の]みません',meaning:'tidak minum'},
    {ja:'見[み]ません',meaning:'tidak menonton'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Mengganti ます menjadi ません dengan benar tanpa tambahan です.',
    'Jika memakai あまり atau 全然[ぜんぜん], diakhiri bentuk negatif ～ません.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Perubahan',value:'V ます → V ==ません==',isJa:true},
    {key:'Arti',value:'“Tidak …” / “Tidak akan …”'},
    {key:'Pasangan umum',value:'あまり / 全然[ぜんぜん] + V ==ません==',isJa:true},
    {key:'Bentuk tanya',value:'V ==ません==か (ajakan halus)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan tambahkan **です** di belakang ～ません, dan pastikan **あまり / 全然[ぜんぜん]** selalu berpasangan dengan bentuk negatif.',
   reminder:{ja:'お酒[さけ]を飲[の]==みません==。',translation:'Saya tidak minum alkohol.'},
   relatedTitle:'Bentuk negatif lainnya',
   related:[
    {ja:'V ませんでした',meaning:'tidak (lampau)'},
    {ja:'N ではありません',meaning:'bukan (kata benda)'},
    {ja:'V ませんか',meaning:'maukah …? (ajakan)'},
   ],
  },
  practiceLead:'Pastikan setiap penyangkalan kata kerja sopan mengubah ます → ません dengan tepat.',
 },

 G021:{
  id:'G021',
  strandLabel:'Partikel',
  meaning:{
   heading:'Menandai benda yang jadi sasaran kegiatanmu.',
   lead:'Kalau di bahasa Indonesia kita bilang “minum kopi”, di bahasa Jepang urutannya dibalik: **objeknya disebut dulu**, ditempeli **partikel を**, baru kata kerjanya ditaruh paling belakang.',
   beforeAfter:{
    beforeLabel:'Urutan Indonesia',
    beforeText:'Minum ==kopi== di kafe',
    beforeIsJapanese:false,
    beforeSub:'Kata kerja dulu, baru objeknya di belakang.',
    afterLabel:'Urutan Jepang (pakai を)',
    afterJa:'カフェで==コーヒーを==飲[の]みます。',
    afterSub:'Objek dulu + を, kata kerja selalu di akhir kalimat.',
   },
   breakdownTitle:'Posisi を di antara partikel lain',
   tokens:[
    {ja:'毎朝[まいあさ]',role:'Waktu',literal:'setiap pagi'},
    {ja:'カフェで',role:'Tempat aksi',literal:'di kafe'},
    {ja:'コーヒーを',role:'Objek · を',literal:'kopi',focus:true},
    {ja:'飲[の]みます。',role:'Kata kerja',literal:'minum'},
   ],
  },
  formation:{
   heading:'Tempelkan を tepat di belakang objeknya.',
   lead:'Mau objeknya cuma satu kata atau satu frasa panjang (seperti “buku bahasa Jepang”), **を selalu menempel di ujung objek** tepat sebelum kata kerja.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'N (Objek)',label:'Benda / hal'},
    {form:'を',label:'Penanda objek',focus:true},
    {form:'V',label:'Kata kerja'},
   ],
   workedParts:['日本[にほん]語[ご]の本[ほん]','を','読[よ]みます。'],
   workedTranslation:'Saya membaca buku bahasa Jepang.',
   tables:[
    {
     heading:'Pasangan objek & kata kerja yang sering muncul di N5',
     headers:['Aktivitas','Contoh','Arti'],
     rows:[
      {cells:['Makan / minum','パン==を==食[た]べます','makan roti'],jaCols:[1]},
      {cells:['Belajar / membaca','新聞[しんぶん]==を==読[よ]みます','membaca koran'],jaCols:[1]},
      {cells:['Menonton / dengar','音楽[おんがく]==を==聞[き]きます','mendengarkan musik'],jaCols:[1]},
      {cells:['Bertanya objek','何[なに]==を==買[か]いますか','mau beli apa?'],jaCols:[1],badge:{text:'Tanya',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'昼[ひる]ごはんに何[なに]==を==食[た]べますか。',translation:'Makan siang nanti mau makan apa?'},
    {speaker:'B',ja:'カレー==を==食[た]べます。',translation:'Saya makan kari.'},
   ],
  },
  examples:{
   heading:'Lihat を di kalimat nyata & jangan tertukar partikelnya.',
   lead:'Biasakan langsung mencari kata tepat di depan を, lalu pasangkan dengan kata kerja di akhir kalimat. Perhatikan juga bedanya dengan で (tempat aksi) dan へ (tujuan) di bawah.',
   sentence:{
    label:'Kalimat · Objek vs tempat',
    ja:'駅[えき]で新聞[しんぶん]==を==買[か]います。',
    translation:'Saya beli koran di stasiun.',
    note:'駅[えき]で itu tempatnya, sedangkan 新聞[しんぶん]を adalah barang yang dibeli.',
   },
   dialogue:{
    label:'Percakapan · Obrolan kegiatan malam',
    turns:[
     {speaker:'A',ja:'いつも夜[よる]は何[なに]==を==しますか。',translation:'Biasanya malam-malam ngapain aja?'},
     {speaker:'B',ja:'テレビ==を==見[み]ます。それから、本[ほん]==を==読[よ]みます。',translation:'Nonton TV. Setelah itu baca buku.'},
    ],
    note:'Saat bertanya “apa” (何[なに]) sebagai objek, tetap ditempeli を.',
   },
   reading:{
    label:'Bacaan singkat · Rangkaian kegiatan Minggu',
    ja:'日曜日[にちようび]は公園[こうえん]で写真[しゃしん]==を==撮[と]ります。帰[かえ]りにスーパーで果物[くだもの]==を==買[か]います。',
    translation:'Hari Minggu saya foto-foto di taman. Pas pulang, saya beli buah di supermarket.',
    note:'Setiap kata kerja (撮[と]ります dan 買[か]います) membawa objeknya masing-masing dengan を.',
   },
   comparison:{
    heading:'Jangan tertukar · N + を vs N + で',
    leftLabel:'N + を',
    rightLabel:'N + で',
    rows:[
     {aspect:'Fungsi',left:'**Benda/hal** yang dikenai aksi',right:'**Tempat** berlangsungnya aksi'},
     {aspect:'Contoh',left:'コーヒー==を==飲[の]みます。',right:'喫茶店[きっさてん]==で==飲[の]みます。',ja:true},
     {aspect:'Arti',left:'Minum kopi.',right:'Minum di kafe.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Salah huruf hiragana',
     wrong:'水[みず]お飲[の]みます。',
     right:'水[みず]==を==飲[の]みます。',
     reason:'Walaupun bunyinya sama-sama “o”, khusus partikel objek wajib ditulis **を**, bukan お.',
    },
    {
     kind:'boundary',
     badge:'Bukan untuk tempat tujuan',
     wrong:'学校[がっこう]を行[い]きます。',
     right:'学校[がっこう]==へ==行[い]きます。',
     reason:'Kata kerja pergi/datang (行[い]きます・来[き]ます) memakai **へ** atau **に** untuk tujuan, bukan を.',
    },
   ],
  },
  writing:{
   heading:'Sekarang giliranmu coba buat kalimat.',
   prompt:'Ceritakan satu kebiasaan pagi atau malammu memakai partikel を.',
   aids:[
    {ja:'本[ほん]',meaning:'buku'},
    {ja:'音楽[おんがく]',meaning:'musik'},
    {ja:'読[よ]みます',meaning:'membaca'},
    {ja:'聞[き]きます',meaning:'mendengarkan'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Objeknya sudah berada sebelum kata kerja dan ditempeli を.',
    'Partikel ditulis を (bukan お).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Formula',value:'N + ==を== + V',isJa:true},
    {key:'Bacaan',value:'dibaca “o” (tulis ==を==)'},
    {key:'Tanya',value:'何[なに]==を== V ますか',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Hanya untuk **objek kegiatan**. Jangan pakai を untuk tujuan (**学校[がっこう]へ行[い]きます**) atau tempat aktivitas (**駅[えき]で買[か]います**).',
   reminder:{ja:'毎朝[まいあさ]コーヒー==を==飲[の]みます。',translation:'Setiap pagi saya minum kopi.'},
   relatedTitle:'Partikel yang sering berpasangan',
   related:[
    {ja:'N で',meaning:'tempat aksi'},
    {ja:'N に',meaning:'waktu / penerima'},
    {ja:'N へ',meaning:'arah tujuan'},
   ],
  },
  practiceLead:'Cari mana objek kegiatannya dan pastikan partikel を menempel tepat sebelum kata kerja.',
 },

 G022:{
  id:'G022',
  strandLabel:'Partikel · Tempat Kegiatan',
  meaning:{
   heading:'Menandai tempat di mana suatu kegiatan berlangsung dengan で.',
   lead:'Partikel **で** berarti **“di …”** khusus untuk **lokasi terjadinya aktivitas**—seperti belajar di perpustakaan, makan di restoran, atau membeli roti di toko.',
   beforeAfter:{
    beforeLabel:'Hanya menyebut kegiatannya',
    beforeText:'日本語[にほんご]を勉強[べんきょう]します。',
    beforeIsJapanese:true,
    beforeSub:'Saya belajar bahasa Jepang. (Di mana?)',
    afterLabel:'Tambahkan tempat aksi dengan で',
    afterJa:'図書館[としょかん]==で==日本語[にほんご]を勉強[べんきょう]します。',
    afterSub:'Saya belajar bahasa Jepang di perpustakaan.',
   },
   breakdownTitle:'Bedah kalimat · tempat aksi biasanya di depan objek',
   tokens:[
    {ja:'図書館[としょかん]==で==',role:'Tempat kegiatan',literal:'di perpustakaan',focus:true},
    {ja:'日本語[にほんご]を',role:'Objek',literal:'bahasa Jepang'},
    {ja:'勉強[べんきょう]します',role:'Aktivitas',literal:'belajar'},
   ],
  },
  formation:{
   heading:'Tempelkan で di belakang nama tempatnya.',
   lead:'Kapan pun ada **aksi aktif** (makan, baca, beli, bekerja, bermain, bertemu) yang berlangsung di sebuah lokasi, tandai lokasinya dengan **で**—bukan に.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Tempat',label:'Lokasi kegiatan'},
    {form:'==で==',label:'“Di” (tempat aksi)',focus:true},
    {form:'Objek + V',label:'Aktivitas yang dilakukan'},
   ],
   workedParts:['デパート','==で==','シャツを買[か]いました。'],
   workedTranslation:'Saya membeli kemeja di department store.',
   tables:[
    {
     heading:'Aktivitas sehari-hari dengan Tempat + で',
     headers:['Aktivitas','Contoh kalimat','Arti'],
     rows:[
      {cells:['Makan / minum','食堂[しょくどう]==で==昼[ひる]ごはんを食[た]べます。','Makan siang di kantin.'],jaCols:[1]},
      {cells:['Belajar / kerja','カフェ==で==仕事[しごと]をします。','Bekerja di kafe.'],jaCols:[1]},
      {cells:['Berbelanja','スーパー==で==牛乳[ぎゅうにゅう]を買[か]います。','Beli susu di supermarket.'],jaCols:[1]},
      {cells:['Bertanya lokasi','どこ==で==カメラを買[か]いましたか。','Di mana kamu beli kameranya?'],jaCols:[1],badge:{text:'Tanya',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'いつもどこ==で==勉強[べんきょう]しますか。',translation:'Biasanya kamu belajar di mana?'},
    {speaker:'B',ja:'うち==で==勉強[べんきょう]します。',translation:'Saya belajar di rumah.'},
   ],
  },
  examples:{
   heading:'Bayangkan tempat itu seperti “panggung” aktivitasmu.',
   lead:'Satu cara mudah mengingat **で**: kalau di tempat itu ada **aksi yang terjadi** (bukan sekadar “ada/berada” atau “tinggal”), pakailah **で**.',
   sentence:{
    label:'Kalimat · Aktivitas di taman',
    ja:'日曜日[にちようび]、公園[こうえん]==で==サッカーをします。',
    translation:'Hari Minggu saya main sepak bola di taman.',
    note:'Taman menjadi panggung tempat bermain sepak bola → 公園[こうえん]で.',
   },
   dialogue:{
    label:'Percakapan · Rekomendasi makan siang',
    turns:[
     {speaker:'A',ja:'今日[きょう]、どこ==で==昼[ひる]ごはんを食[た]べますか。',translation:'Hari ini mau makan siang di mana?'},
     {speaker:'B',ja:'駅[えき]の前[まえ]のレストラン==で==食[た]べましょう。',translation:'Ayo makan di restoran depan stasiun.'},
    ],
    note:'Saat menanyakan lokasi suatu kegiatan, gunakan どこ==で==.',
   },
   reading:{
    label:'Bacaan singkat · Sabtu santai',
    ja:'土曜日[どようび]は家[いえ]==で==映画[えいが]を見[み]ます。夕方[ゆうがた]は駅[えき]のスーパー==で==野菜[やさい]を買[か]って、キッチン==で==カレーを作[つく]ります。',
    translation:'Hari Sabtu saya nonton film di rumah. Sorenya saya beli sayur di supermarket stasiun lalu masak kari di dapur.',
    note:'Semua tiga tempat (家[いえ], スーパー, キッチン) adalah tempat berlangsungnya aksi → semuanya memakai で.',
   },
   comparison:{
    heading:'Tempat + で (aksi) vs Tempat + に (keberadaan / menetap)',
    leftLabel:'Tempat + で',
    rightLabel:'Tempat + に',
    rows:[
     {aspect:'Jenis kata kerja',left:'**Aksi aktif** (makan, beli, kerja, belajar)',right:'**Keberadaan / menetap** (います, あります, 住[す]みます)'},
     {aspect:'Contoh',left:'図書館[としょかん]==で==本[ほん]を読[よ]みます。',right:'図書館[としょかん]==に==本[ほん]があります。',ja:true},
     {aspect:'Arti',left:'Membaca buku di perpustakaan.',right:'Ada buku di perpustakaan.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Pakai で untuk aktivitas, bukan に',
     wrong:'カフェに勉強[べんきょう]します。',
     right:'カフェ==で==勉強[べんきょう]します。',
     reason:'Belajar adalah aktivitas yang berlangsung di suatu tempat—wajib memakai **で**, bukan に.',
    },
    {
     kind:'boundary',
     badge:'Keberadaan tetap pakai に',
     wrong:'部屋[へや]で猫[ねこ]がいます。',
     right:'部屋[へや]==に==猫[ねこ]がいます。',
     reason:'います dan あります hanya menyatakan keberadaan (bukan kegiatan aktif), jadi tempatnya memakai **に**.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan di mana kamu biasa beraktivitas.',
   prompt:'Tulis 2 kalimat memakai Tempat + で tentang tempat kamu biasa belajar, makan, atau berbelanja.',
   aids:[
    {ja:'家[いえ]で',meaning:'di rumah'},
    {ja:'カフェで',meaning:'di kafe'},
    {ja:'スーパーで',meaning:'di supermarket'},
    {ja:'買[か]います',meaning:'membeli'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Setiap lokasi kegiatan aktif ditandai dengan partikel で (bukan に).',
    'Urutan wajar: Tempat で → Objek を → Kata kerja.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'Tempat + ==で== + Kegiatan (V)',isJa:true},
    {key:'Fungsi',value:'“Di …” (panggung terjadinya aksi)'},
    {key:'Tanya',value:'どこ==で== 〜ますか',isJa:true},
    {key:'Lawan',value:'Keberadaan (います/あります) → pakai に'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'**で = tempat aksi** (カフェで飲[の]みます), sedangkan **に = tempat berada/tinggal** (東京[とうきょう]に住[す]みます / 部屋[へや]にいます).',
   reminder:{ja:'図書館[としょかん]==で==日本語[にほんご]を勉強[べんきょう]します。',translation:'Saya belajar bahasa Jepang di perpustakaan.'},
   relatedTitle:'Fungsi lain partikel で',
   related:[
    {ja:'乗[の]り物[もの]で',meaning:'dengan kendaraan'},
    {ja:'道具[どうぐ]で',meaning:'menggunakan alat'},
    {ja:'N に あります',meaning:'ada di (keberadaan)'},
   ],
  },
  practiceLead:'Cek kata kerjanya: jika itu aktivitas yang dilakukan di suatu lokasi, pilih で; jika sekadar keberadaan atau tujuan, pilih に.',
 },

 G023:{
  id:'G023',
  strandLabel:'Partikel · Penerima & Sasaran',
  meaning:{
   heading:'Menandai siapa penerima atau lawan tujuan tindakanmu dengan に.',
   lead:'Saat kamu **memberi**, **menelepon**, **mengajar**, **meminjamkan**, atau **bertemu** seseorang, orang yang menjadi sasaran tindakanmu ditandai dengan partikel **に** (“kepada”).',
   beforeAfter:{
    beforeLabel:'Hanya menyebut objeknya',
    beforeText:'花[はな]をあげました。',
    beforeIsJapanese:true,
    beforeSub:'Saya memberi bunga. (Kepada siapa?)',
    afterLabel:'Tandai penerimanya dengan に',
    afterJa:'母[はは]==に==花[はな]をあげました。',
    afterSub:'Saya memberi bunga kepada ibu.',
   },
   breakdownTitle:'Bedah kalimat · penerima (に) + benda (を) + verba',
   tokens:[
    {ja:'母[はは]==に==',role:'Penerima / sasaran',literal:'kepada ibu',focus:true},
    {ja:'花[はな]を',role:'Benda yang diberikan',literal:'bunga'},
    {ja:'あげました',role:'Aksi satu arah',literal:'memberi'},
   ],
  },
  formation:{
   heading:'Taruh Orang + に sebelum objek dan kata kerjanya.',
   lead:'Perhatikan arah panahnya: untuk kata kerja yang **mengarah ke orang lain** (memberi, mengajar, menelepon, mengirim, bertemu), orang tersebut selalu memakai **に**.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Orang (Sasaran)',label:'Penerima / lawan'},
    {form:'==に==',label:'“Kepada”',focus:true},
    {form:'Objek を + V',label:'Tindakan'},
   ],
   workedParts:['友達[ともだち]','==に==','メールを送[おく]ります。'],
   workedTranslation:'Saya mengirim email kepada teman.',
   tables:[
    {
     heading:'Kata kerja N5 yang wajib berpasangan dengan Orang + に',
     headers:['Kata kerja','Contoh','Arti'],
     rows:[
      {cells:['あげます (memberi)','妹[いもうと]==に==プレゼントをあげます。','Memberi hadiah kepada adik perempuan.'],jaCols:[1]},
      {cells:['教[おし]えます (mengajar/memberi tahu)','学生[がくせい]==に==日本語[にほんご]を教[おし]えます。','Mengajar bahasa Jepang kepada siswa.'],jaCols:[1]},
      {cells:['電話[でんわ]をかけます (menelepon)','父[ちち]==に==電話[でんわ]をかけます。','Menelepon ayah.'],jaCols:[1]},
      {cells:['会[あ]います (bertemu)','駅[えき]で友達[ともだち]==に==会[あ]います。','Bertemu teman di stasiun.'],jaCols:[1],badge:{text:'Sering salah!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'誰[だれ]==に==手紙[てがみ]を書[か]きますか。',translation:'Kamu menulis surat kepada siapa?'},
    {speaker:'B',ja:'国[くに]の家族[かぞく]==に==書[か]きます。',translation:'Kepada keluarga di kampung halaman.'},
   ],
  },
  examples:{
   heading:'Hati-hati pada 会[あ]います dan 電話[でんわ]します—keduanya pakai に!',
   lead:'Di bahasa Indonesia kita bilang “menelepon ayah” (seolah objek langsung), tapi di bahasa Jepang sasaran orangnya tetap ditandai **に**, bukan を.',
   sentence:{
    label:'Kalimat · Bertemu seseorang',
    ja:'明日[あした]、渋谷[しぶや]で友達[ともだち]==に==会[あ]います。',
    translation:'Besok saya bertemu teman di Shibuya.',
    note:'会[あ]います selalu memakai **に** untuk orang yang ditemui (bukan を).',
   },
   dialogue:{
    label:'Percakapan · Meminjamkan barang',
    turns:[
     {speaker:'A',ja:'その辞書[じしょ]、誰[だれ]==に==貸[か]しましたか。',translation:'Kamus itu kamu pinjamkan ke siapa?'},
     {speaker:'B',ja:'クラスメートのキムさん==に==貸[か]しました。',translation:'Saya pinjamkan ke teman sekelas, Kim.'},
    ],
    note:'貸[か]します (meminjamkan) mengarah kepada penerima → キムさんに.',
   },
   reading:{
    label:'Bacaan singkat · Hari Ibu',
    ja:'昨日[きのう]は母[はは]の日[ひ]でした。私[わたし]は母[はは]==に==赤[あか]いカーネーションをあげました。夜[よる]は祖母[そぼ]==に==電話[でんわ]をかけました。',
    translation:'Kemarin Hari Ibu. Saya memberi ibu bunga anyelir merah. Malamnya saya menelepon nenek.',
    note:'Baik memberi hadiah maupun menelepon sama-sama mengarah ke seseorang → memakai に.',
   },
   comparison:{
    heading:'Orang + に (kepada) vs Orang + と (bersama)',
    leftLabel:'Orang + に',
    rightLabel:'Orang + と',
    rows:[
     {aspect:'Arah aksi',left:'Aksi **diarahkan kepada** orang itu',right:'Melakukan aksi **bersama-sama**'},
     {aspect:'Contoh',left:'友達[ともだち]==に==会[あ]います。',right:'友達[ともだち]==と==映画[えいが]を見[み]ます。',ja:true},
     {aspect:'Arti',left:'Bertemu (menemui) teman.',right:'Menonton film bersama teman.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'会います pakai に, bukan を',
     wrong:'友達[ともだち]を会[あ]います。',
     right:'友達[ともだち]==に==会[あ]います。',
     reason:'Dalam bahasa Jepang, orang yang ditemui ditandai **に** (atau と), tidak pernah memakai を.',
    },
    {
     kind:'boundary',
     badge:'Menelepon pakai に',
     wrong:'母[はは]を電話[でんわ]します。',
     right:'母[はは]==に==電話[でんわ]します。',
     reason:'電話[でんわ]します sudah mengandung objek “telepon”; orang yang dihubungi adalah tujuannya, jadi pakai **に**.',
    },
   ],
  },
  writing:{
   heading:'Coba buat kalimat tentang interaksi dengan orang lain.',
   prompt:'Tulis 2 kalimat memakai Orang + に dengan kata kerja seperti あげます, 送[おく]ります, 電話[でんわ]します, atau 会[あ]います.',
   aids:[
    {ja:'友達[ともだち]に',meaning:'kepada teman'},
    {ja:'家族[かぞく]に',meaning:'kepada keluarga'},
    {ja:'会[あ]います',meaning:'bertemu'},
    {ja:'メールを送[おく]ります',meaning:'mengirim email'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Orang yang menjadi penerima/sasaran ditandai dengan に (bukan を).',
    'Jika ada benda yang diberikan/dikirim, benda itu ditandai を.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'Orang + ==に== + (Objek を) + V',isJa:true},
    {key:'Verba utama',value:'あげます・教[おし]えます・貸[か]します・送[おく]ります',isJa:true},
    {key:'Sering lupa',value:'==に==会[あ]います · ==に==電話[でんわ]します',isJa:true},
    {key:'Tanya',value:'誰[だれ]==に== 〜ますか',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan pakai **を** untuk orang pada **会[あ]います** atau **電話[でんわ]します**—sasaran orang selalu mengambil **に**.',
   reminder:{ja:'友達[ともだち]==に==メールを送[おく]ります。',translation:'Saya mengirim email kepada teman.'},
   relatedTitle:'Pasangan arah tindakan',
   related:[
    {ja:'Orang に もらいます',meaning:'menerima dari (arah balik)'},
    {ja:'Orang と',meaning:'bersama orang'},
    {ja:'N を',meaning:'objek benda langsung'},
   ],
  },
  practiceLead:'Perhatikan siapa penerima atau sasaran tindakannya—gunakan に, terutama bersama 会[あ]います, 電話[でんわ]します, あげます, dan 教[おし]えます.',
 },

 G024:{
  id:'G024',
  strandLabel:'Partikel · Frekuensi',
  meaning:{
   heading:'Menyebut seberapa sering kamu melakukan sesuatu dalam satu periode.',
   lead:'Untuk bilang **“dua kali seminggu”** atau **“tiga kali sehari”**, pakai partikel **に** di belakang rentang waktunya: **Periode + に + Jumlah kali**.',
   beforeAfter:{
    beforeLabel:'Hanya menyebut jumlahnya',
    beforeText:'映画[えいが]を二回[にかい]見[み]ます。',
    beforeIsJapanese:true,
    beforeSub:'Saya menonton film dua kali. (Dalam rentang waktu berapa lama?)',
    afterLabel:'Tambahkan periode dengan に',
    afterJa:'一[いっ]か月[げつ]==に==二回[にかい]、映画[えいが]を見[み]ます。',
    afterSub:'Saya menonton film dua kali dalam sebulan.',
   },
   breakdownTitle:'Bedah kalimat · periode dulu (に), lalu jumlah kalinya',
   tokens:[
    {ja:'一[いっ]か月[げつ]==に==',role:'Rentang periode',literal:'per satu bulan',focus:true},
    {ja:'二回[にかい]、',role:'Frekuensi (tanpa partikel)',literal:'dua kali',focus:true},
    {ja:'映画[えいが]を見[み]ます',role:'Kegiatan',literal:'menonton film'},
   ],
  },
  formation:{
   heading:'Urutannya kebalikan bahasa Indonesia: Periode に + Berapa kali.',
   lead:'Di bahasa Indonesia kita bilang “3 kali sehari”, tapi di bahasa Jepang **periodenya disebut duluan**, ditempeli **に**, baru jumlah kalinya (tanpa partikel lagi di belakang 回[かい]).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Periode (durasi)',label:'一日[いちにち] / 一週間[いっしゅうかん] / 一[いっ]か月[げつ]'},
    {form:'==に==',label:'“Per / dalam”',focus:true},
    {form:'Angka + 回[かい]',label:'Berapa kali'},
   ],
   workedParts:['一週間[いっしゅうかん]','==に==','三回[さんかい]泳[およ]ぎます。'],
   workedTranslation:'Saya berenang tiga kali seminggu.',
   tables:[
    {
     heading:'Contoh frekuensi yang paling sering dipakai',
     headers:['Periode','Frasa frekuensi','Arti'],
     rows:[
      {cells:['Per hari','一日[いちにち]==に==三回[さんかい]','tiga kali sehari'],jaCols:[1]},
      {cells:['Per minggu','一週間[いっしゅうかん]==に==二回[にかい]','dua kali seminggu'],jaCols:[1]},
      {cells:['Per bulan','一[いっ]か月[げつ]==に==一回[いっかい]','sekali sebulan'],jaCols:[1]},
      {cells:['Per tahun','一年[いちねん]==に==二回[にかい]','dua kali setahun'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'一週間[いっしゅうかん]==に==何回[なんかい]運動[うんどう]しますか。',translation:'Berapa kali seminggu kamu berolahraga?'},
    {speaker:'B',ja:'一週間[いっしゅうかん]==に==三回[さんかい]ぐらいします。',translation:'Sekitar tiga kali seminggu.'},
   ],
  },
  examples:{
   heading:'Sangat berguna untuk cerita hobi, dosis obat, dan rutinitas.',
   lead:'Selain **〜回[かい]** (kali), pola **Periode + に** juga bisa diikuti jumlah lain, misalnya “dua buku sebulan” (一[いっ]か月[げつ]==に==二冊[にさつ]).',
   sentence:{
    label:'Kalimat · Aturan minum obat',
    ja:'この薬[くすり]は一日[いちにち]==に==三回[さんかい]飲[の]みます。',
    translation:'Obat ini diminum tiga kali sehari.',
    note:'Pola wajib yang pasti kamu jumpai di apotek atau klinik di Jepang.',
   },
   dialogue:{
    label:'Percakapan · Menanyakan rutinitas pulang kampung',
    turns:[
     {speaker:'A',ja:'一年[いちねん]==に==何回[なんかい]国[くに]へ帰[かえ]りますか。',translation:'Berapa kali setahun kamu pulang ke negara asal?'},
     {speaker:'B',ja:'一年[いちねん]==に==一回[いっかい]帰[かえ]ります。',translation:'Saya pulang sekali setahun.'},
    ],
    note:'Kata tanyanya sangat teratur: Periode + に + 何回[なんかい].',
   },
   reading:{
    label:'Bacaan singkat · Rutinitas membaca dan olahraga',
    ja:'私[わたし]は一週間[いっしゅうかん]==に==二回[にかい]、ジムへ行[い]きます。そして、一[いっ]か月[げつ]==に==三冊[さんさつ]ぐらい本[ほん]を読[よ]みます。',
    translation:'Saya pergi ke gym dua kali seminggu. Lalu saya membaca sekitar tiga buku sebulan.',
    note:'Perhatikan angka frekuensi (二回[にかい], 三冊[さんさつ]) tidak perlu ditambah partikel を atau に lagi.',
   },
   comparison:{
    heading:'Urutan Indonesia vs Urutan Jepang',
    leftLabel:'Bahasa Indonesia',
    rightLabel:'Bahasa Jepang (Periode dulu)',
    rows:[
     {aspect:'Urutan',left:'Jumlah kali dulu → baru periode',right:'**Periode + に dulu → baru jumlah kali**'},
     {aspect:'Contoh',left:'3 kali sehari',right:'一日[いちにち]==に==三回[さんかい]',ja:false},
     {aspect:'Contoh 2',left:'2 kali seminggu',right:'一週間[いっしゅうかん]==に==二回[にかい]',ja:false},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Urutan terbalik',
     wrong:'三回[さんかい]に一日[いちにち]飲[の]みます。',
     right:'一日[いちにち]==に==三回[さんかい]飲[の]みます。',
     reason:'Periodenya (一日[いちにち]) selalu di depan **に**, sedangkan frekuensinya (三回[さんかい]) di belakang **に**.',
    },
    {
     kind:'boundary',
     badge:'Jangan tambah を di belakang 回',
     wrong:'一週間[いっしゅうかん]に二回[にかい]を走[はし]ります。',
     right:'一週間[いっしゅうかん]==に==二回[にかい]走[はし]ります。',
     reason:'Penghitung frekuensi seperti 二回[にかい] berfungsi seperti kata keterangan—langsung diikuti kata kerja tanpa を.',
    },
   ],
  },
  writing:{
   heading:'Coba sebutkan frekuensi hobimu atau rutinitasmu.',
   prompt:'Tulis 2 kalimat memakai Periode + に + Angka回[かい] tentang seberapa sering kamu berolahraga, belajar, atau menelepon keluarga.',
   aids:[
    {ja:'一日[いちにち]に',meaning:'dalam sehari'},
    {ja:'一週間[いっしゅうかん]に',meaning:'dalam seminggu'},
    {ja:'一[いっ]か月[げつ]に',meaning:'dalam sebulan'},
    {ja:'〜回[かい]',meaning:'… kali'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Urutannya Periode + に terlebih dahulu, baru jumlah kalinya.',
    'Tidak menambahkan partikel を setelah angka frekuensi (〜回[かい]).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'Periode + ==に== + Angka回[かい]',isJa:true},
    {key:'Sehari',value:'一日[いちにち]==に==三回[さんかい] (3x sehari)',isJa:true},
    {key:'Seminggu',value:'一週間[いっしゅうかん]==に==二回[にかい]',isJa:true},
    {key:'Tanya',value:'一週間[いっしゅうかん]==に==何回[なんかい]',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu sebut **periodenya dulu** baru jumlah kalinya (**一日[いちにち]に三回[さんかい]**), dan jangan selipkan **を** setelah 回[かい].',
   reminder:{ja:'一週間[いっしゅうかん]==に==二回[にかい]、ジムへ行[い]きます。',translation:'Saya pergi ke gym dua kali seminggu.'},
   relatedTitle:'Ungkapan frekuensi lain',
   related:[
    {ja:'毎日[まいにち]・毎週[まいしゅう]',meaning:'setiap hari / minggu'},
    {ja:'ときどき',meaning:'kadang-kadang'},
    {ja:'あまり 〜ません',meaning:'jarang'},
   ],
  },
  practiceLead:'Pastikan urutan selalu Periode + に + Frekuensi, tanpa partikel ekstra di belakang kata bilangan.',
 },

 G025:{
  id:'G025',
  strandLabel:'Kata Tanya · Waktu',
  meaning:{
   heading:'Membedakan いつ (“kapan”) dan 何時[なんじ] (“jam berapa”).',
   lead:'Dua kata tanya ini sama-sama menanyakan waktu, tapi skalanya beda: **いつ** menanyakan waktu secara luas (hari, tanggal, bulan, musim) dan **tanpa に**, sedangkan **何時[なんじ]** khusus menanyakan **pukul berapa** dan memakai **に** saat diikuti kata kerja.',
   beforeAfter:{
    beforeLabel:'Bertanya waktu secara umum (いつ)',
    beforeText:'==いつ==日本[にほん]へ来[き]ましたか。',
    beforeIsJapanese:true,
    beforeSub:'Kapan kamu datang ke Jepang? (Bisa dijawab bulan/tahun)',
    afterLabel:'Bertanya jam spesifik (何時[なんじ]に)',
    afterJa:'明日[あした]、==何時[なんじ]に==会[あ]いますか。',
    afterSub:'Besok kita bertemu jam berapa?',
   },
   breakdownTitle:'Perbedaan inti · skala waktu & pemakaian partikel に',
   tokens:[
    {ja:'==いつ==（tanpa に）',role:'Waktu umum',literal:'kapan?',focus:true},
    {ja:'==何時[なんじ]に== + V',role:'Jam kegiatan',literal:'pada jam berapa?',focus:true},
    {ja:'今[いま]、==何時[なんじ]==ですか',role:'Jam sekarang',literal:'sekarang jam berapa?'},
   ],
  },
  formation:{
   heading:'Ingat pasangan partikelnya: いつ tanpa に, 何時[なんじ] + に sebelum verba.',
   lead:'Aturan ini gampang banget dihafal: **いつ tidak pernah ditempeli に**, tapi boleh ditempeli **から** atau **まで** (いつから = mulai kapan). Sebaliknya, **何時[なんじ]** butuh **に** ketika menanyakan jam suatu kegiatan.',
   chainTitle:'Perbandingan pola & contoh sejajar',
   chainKind:'compare',
   steps:[
    {form:'==いつ== + V ますか',label:'Kapan (tanpa に)',focus:true},
    {form:'==何時[なんじ]に== + V ますか',label:'Jam berapa (pakai に)',focus:true},
   ],
   workedParts:['==いつ==東京[とうきょう]へ行[い]きますか。','==何時[なんじ]に==出[で]ますか。'],
   workedTranslation:'Kapan kamu pergi ke Tokyo? Jam berapa berangkatnya?',
   tables:[
    {
     heading:'Memilih kata tanya waktu yang paling tepat',
     headers:['Ingin tahu apa','Kata tanya','Contoh','Contoh jawaban'],
     rows:[
      {cells:['Waktu umum (hari/bulan/tahun)','==いつ==','誕生日[たんじょうび]は==いつ==ですか。','五月[ごがつ]三日[みっか]です。'],jaCols:[1,2,3]},
      {cells:['Jam kegiatan','==何時[なんじ]に==','==何時[なんじ]に==起[お]きますか。','七時[しちじ]に起[お]きます。'],jaCols:[1,2,3],badge:{text:'Pakai に',tone:'mint'}},
      {cells:['Hari dalam seminggu','何曜日[なんようび]','テストは==何曜日[なんようび]==ですか。','金曜日[きんようび]です。'],jaCols:[1,2,3]},
      {cells:['Mulai / sampai kapan','==いつから / いつまで==','休[やす]みは==いつまで==ですか。','日曜日[にちようび]までです。'],jaCols:[1,2,3]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'==いつ==京都[きょうと]へ行[い]きますか。',translation:'Kapan kamu pergi ke Kyoto?'},
    {speaker:'B',ja:'来週[らいしゅう]の土曜日[どようび]に行[い]きます。朝[あさ]八時[はちじ]に出[で]ます。',translation:'Sabtu depan. Berangkat jam delapan pagi.'},
   ],
  },
  examples:{
   heading:'Keduanya sering dipakai berurutan saat mengatur janji.',
   lead:'Biasanya orang bertanya **いつ** dulu untuk menentukan harinya, lalu menanyakan **何時[なんじ]に** untuk mengunci jam pertemuannya.',
   sentence:{
    label:'Kalimat · Bertanya waktu secara umum',
    ja:'夏休[なつやす]みは==いつ==から始[はじ]まりますか。',
    translation:'Libur musim panas mulai kapan?',
    note:'Walau いつ tidak pernah memakai に, いつから dan いつまで sangat natural.',
   },
   dialogue:{
    label:'Percakapan · Mengatur jadwal ketemuan',
    turns:[
     {speaker:'A',ja:'==いつ==食事[しょくじ]に行[い]きましょうか。',translation:'Kapan kita pergi makan bareng?'},
     {speaker:'B',ja:'金曜日[きんようび]はどうですか。==何時[なんじ]に==会[あ]いましょうか。',translation:'Hari Jumat bagaimana? Kita ketemu jam berapa?'},
    ],
    note:'Pertanyaan pertama cari harinya (いつ), pertanyaan kedua kunci jamnya (何時[なんじ]に).',
   },
   reading:{
    label:'Bacaan singkat · Wawancara singkat',
    ja:'A：「==いつ==日本[にほん]へ来[き]ましたか。」\nB：「去年[きょねん]の四月[しがつ]に来[き]ました。」\nA：「毎日[まいにち]、==何時[なんじ]に==学校[がっこう]へ行[い]きますか。」\nB：「八時[はちじ]半[はん]に行[い]きます。」',
    translation:'A: “Kapan kamu datang ke Jepang?”\nB: “Bulan April tahun lalu.”\nA: “Setiap hari kamu pergi ke sekolah jam berapa?”\nB: “Jam delapan tiga puluh.”',
    note:'Perhatikan kontras いつ (tanpa に) dan 何時[なんじ]に (pakai に sebelum kata kerja).',
   },
   comparison:{
    heading:'いつ vs 何時[なんじ]',
    leftLabel:'いつ (“kapan”)',
    rightLabel:'何時[なんじ] (“jam berapa”)',
    rows:[
     {aspect:'Skala jawaban',left:'Hari, tanggal, bulan, tahun, musim',right:'**Khusus angka jam** (pukul berapa)'},
     {aspect:'Dengan partikel に',left:'**Tidak pernah** (jangan tulis いつに)',right:'**Wajib に** sebelum verba (何時[なんじ]==に==)'},
     {aspect:'Contoh',left:'==いつ==帰[かえ]りますか。',right:'==何時[なんじ]に==帰[かえ]りますか。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan tulis いつに',
     wrong:'いつに東京[とうきょう]へ行[い]きますか。',
     right:'==いつ==東京[とうきょう]へ行[い]きますか。',
     reason:'いつ tidak pernah diikuti partikel に—langsung sambungkan dengan kata kerjanya.',
    },
    {
     kind:'error',
     badge:'Lupa に setelah 何時 + verba',
     wrong:'何時[なんじ]寝[ね]ますか。',
     right:'==何時[なんじ]に==寝[ね]ますか。',
     reason:'Saat menanyakan jam berlangsungnya kegiatan, pasang **に** di belakang 何時[なんじ] (kecuali pola jam sekarang: 今[いま]何時[なんじ]ですか).',
    },
   ],
  },
  writing:{
   heading:'Coba buat dua pertanyaan waktu yang saling melengkapi.',
   prompt:'Tulis 1 pertanyaan umum memakai いつ dan 1 pertanyaan jam kegiatan memakai 何時[なんじ]に.',
   aids:[
    {ja:'いつ',meaning:'kapan (tanpa に)'},
    {ja:'何時[なんじ]に',meaning:'pada jam berapa'},
    {ja:'行[い]きますか',meaning:'pergi?'},
    {ja:'起[お]きますか',meaning:'bangun?'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'いつ berdiri tanpa partikel に.',
    '何時[なんじ] memakai に ketika menanyakan jam suatu kata kerja.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Kapan (umum)',value:'==いつ==（tanpa に）',isJa:true},
    {key:'Jam kegiatan',value:'==何時[なんじ]に== + V ますか',isJa:true},
    {key:'Jam sekarang',value:'今[いま]、==何時[なんじ]==ですか',isJa:true},
    {key:'Batas waktu',value:'==いつから== / ==いつまで== (boleh)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'**いつ** tidak pernah memakai **に** (**いつ来[き]ましたか**), sedangkan **何時[なんじ]** memakai **に** sebelum kata kerja (**何時[なんじ]に起[お]きますか**).',
   reminder:{ja:'==いつ==日本[にほん]へ来[き]ましたか。',translation:'Kapan kamu datang ke Jepang?'},
   relatedTitle:'Kata tanya waktu lainnya',
   related:[
    {ja:'何曜日[なんようび]',meaning:'hari apa'},
    {ja:'何月[なんがつ]何日[なんにち]',meaning:'bulan dan tanggal berapa'},
    {ja:'何時[なんじ]ごろ',meaning:'sekitar jam berapa'},
   ],
  },
  practiceLead:'Perhatikan apakah pertanyaan mencari waktu umum (いつ tanpa に) atau jam kegiatan spesifik (何時[なんじ]に).',
 },
};
