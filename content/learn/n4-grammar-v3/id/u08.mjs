export default {
 G049:{
  id:'G049',
  strandLabel:'Syarat, Alasan & Tujuan · Meskipun / Walaupun (ても)',
  meaning:{
   heading:'Menyatakan hasil tetap berlaku meskipun ada kondisi penghalang.',
   lead:'Bayangkan hujan deras atau file presentasi belum ketemu, tetapi acara tetap jalan terus! Untuk menyoroti bahwa **hambatan di klausa 1 tidak mengubah hasil di klausa 2**, pakailah ==〜ても== (**〜でも**). Pola ini sangat luwes untuk hambatan yang **masih pengandaian** maupun yang **sudah terjadi**.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Hambatan / Kondisi tak ideal',
    leftJa:'フォルダーが見[み]つから==なく==',
    leftSub:'Folder tidak ketemu',
    bridgeJa:'==ても==',
    bridgeLabel:'“meskipun / kalaupun”',
    rightLabel:'Klausa 2 · Hasil tetap berjalan',
    rightJa:'発表[はっぴょう]を続[つづ]けます。',
    rightSub:'Presentasi tetap dilanjutkan.',
   },
   breakdownTitle:'Bedah peran kalimat · kondisi penghalang (ても) + hasil tak berubah',
   tokens:[
    {ja:'フォルダーが見[み]つからなく',role:'Pangkal V-ない (い→く)',literal:'folder tidak ketemu'},
    {ja:'==ても==、',role:'Jembatan konsesi',literal:'meskipun / walau begitu',focus:true},
    {ja:'発表[はっぴょう]を続[つづ]けます',role:'Keputusan tetap jalan',literal:'tetap melanjutkan presentasi'},
   ],
   contextSignals:['V-ても / V-でも','V-なくても (meski tidak…)','〜くても (kata sifat い)','N / な-adj + でも'],
  },
  formation:{
   heading:'Gunakan bentuk て＋も untuk kata kerja, くても untuk sifat い, dan でも untuk sifat な atau nomina.',
   lead:'Hafalkan semua sambungannya sekali jalan: **V-て/で + **==も== (`降[ふ]っても`, `飲[の]んでも`), **V-ない (い→く) + **==ても== (`見[み]つからなくても`), **sifat い (い→く) + **==ても== (`高[たか]くても`, `よくても`), **sifat な & nomina + **==でも== (`雨[あめ]でも`, `便利[べんり]でも`).',
   chainTitle:'Bentuk sambung (て / くて / で) + も',
   chainKind:'transform',
   steps:[
    {form:'降[ふ]る · 高[たか]い · 雨[あめ]',label:'Bentuk dasar'},
    {form:'降[ふ]って · 高[たか]くて · 雨[あめ]で',label:'Bentuk sambung て / で'},
    {form:'==＋ も==',label:'降[ふ]っても · 高[たか]くても · 雨[あめ]でも',focus:true},
   ],
   tables:[
    {
     heading:'Matriks lengkap pembentukan 〜ても / 〜でも',
     headers:['Kelas kata','Aturan','Contoh','Arti'],
     rows:[
      {
       cells:['Verba (positif)','V-て / V-で + ==も==','雨[あめ]が==降[ふ]っても==行[い]きます。','Meski hujan turun pun saya pergi.'],
       jaCols:[1,2],
       badge:{text:'て / で + も',tone:'mint'},
      },
      {
       cells:['Verba (negatif)','V-ない (い→==く==) + ==ても==','答[こた]えが==分[わ]からなくても==諦[あきら]めません。','Meski tidak tahu jawabannya pun tak menyerah.'],
       jaCols:[1,2],
       badge:{text:'なくて + も!',tone:'sand'},
      },
      {
       cells:['Kata sifat い','い → ==くても==','少[すこ]し==高[たか]くても==、品質[ひんしつ]がいいものを買[か]います。','Meski agak mahal, saya beli yang kualitasnya bagus.'],
       jaCols:[1,2],
      },
      {
       cells:['Sifat な / Nomina','Akar / N + ==でも==','==日曜日[にちようび]でも==、この店[みせ]は開[あ]いています。','Meskipun hari Minggu, toko ini tetap buka.'],
       jaCols:[1,2],
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Bentuk negatif sebelum ても selalu **〜なくても** (ubah い → くて + も), bukan `〜ないても`! Dan ingat: **〜ても** bisa dipakai untuk **pengandaian masa depan**, berbeda dari **〜のに** yang khusus untuk fakta nyata yang bikin kecewa/heran.',
   qa:[
    {speaker:'A',ja:'明日[あした]、雨[あめ]が==降[ふ]っても==試合[しあい]はありますか。',translation:'Besok meskipun hujan, pertandingannya tetap ada?'},
    {speaker:'B',ja:'はい、台風[たいふう]でなければ、==雨[あめ]でも==行[おこな]います。',translation:'Ya, asal bukan topan, meski hujan pun tetap digelar.'},
   ],
  },
  examples:{
   heading:'Sangat kuat untuk menyatakan tekad, jadwal tahan cuaca, pengecualian aturan, dan konsesi harian.',
   lead:'Perhatikan kontrasnya dengan **〜たら** (kondisi memicu hasil wajar) vs **〜ても** (hasil tetap bertahan melawan hambatan).',
   sentence:{
    label:'Kalimat · Tetap tenang menghadapi kendala teknis',
    ja:'フォルダーが見[み]つから==なくても==、発表[はっぴょう]を続[つづ]けます。',
    translation:'Meskipun foldernya tidak ditemukan, kami tetap melanjutkan presentasi.',
    note:'見[み]つからない → い→く + ても = 見[み]つからなくても.',
   },
   dialogue:{
    label:'Percakapan · Menanyakan jam operasional klinik',
    turns:[
     {speaker:'A',ja:'この病院[びょういん]は、==祝日[しゅくじつ]でも==診[み]てもらえますか。',translation:'Rumah sakit ini meskipun hari libur nasional bisa diperiksa nggak?'},
     {speaker:'B',ja:'はい、午前中[ごぜんちゅう]なら、==休日[きゅうじつ]でも==開[あ]いていますよ。',translation:'Ya, kalau pagi hari, meskipun hari libur tetap buka kok.'},
    ],
    note:'Nomina + でも (祝日[しゅくじつ]でも / 休日[きゅうじつ]でも) sangat ringkas untuk jadwal buka.',
   },
   reading:{
    label:'Bacaan singkat · Semangat berlatih maraton',
    ja:'来月[らいげつ]のマラソン大会[たいかい]に向[む]けて、毎日[まいにち]走[はし]っています。朝[あさ]==寒[さむ]くても==、少[すこ]し==疲[つか]れていても==、三十分[さんじゅっぷん]は必[かなら]ず練習[れんしゅう]します。本番[ほんばん]で途中[とちゅう]で苦[くる]しく==なっても==、最後[さいご]まで完走[かんそう]したいです。',
    translation:'Menjelang lomba maraton bulan depan, saya berlari setiap hari. Meskipun pagi terasa dingin dan walau agak lelah, saya pasti berlatih tiga puluh menit. Saat hari H nanti, kalaupun di tengah jalan terasa berat, saya ingin finis sampai akhir.',
    note:'Memadukan sifat い (寒[さむ]くても), V-ている (疲[つか]れていても), dan pengandaian masa depan (なっても).',
   },
   comparison:{
    heading:'Perbandingan · 〜ても vs 〜のに vs 〜たら',
    columns:[
     {label:'〜ても (Meski / Kalaupun)',tone:'mint'},
     {label:'〜のに (Padahal — fakta!)',tone:'sky'},
     {label:'〜たら (Kalau — pemicu)',tone:'sand'},
    ],
    rows:[
     {aspect:'Boleh pengandaian masa depan?',cells:['**Ya, sangat sering!**','**Tidak** (khusus fakta nyata)','**Ya**']},
     {aspect:'Nuansa emosi',cells:['Netral / tekad / aturan tetap','**Kecewa / heran / jengkel**','Sebab-akibat wajar']},
     {aspect:'Contoh',ja:true,cells:['雨[あめ]が==降[ふ]っても==行[い]く。','傘[かさ]を持[も]った==のに==、降[ふ]らなかった。','雨[あめ]が==降[ふ]ったら==中止[ちゅうし]だ。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Negatifnya 〜なくても, bukan 〜ないても',
     wrong:'時間[じかん]がないても、朝[あさ]ごはんは食[た]べます。',
     right:'時間[じかん]が==なくても==、朝[あさ]ごはんは食[た]べます。',
     reason:'Akhiran い pada ない selalu berubah menjadi **く** sebelum ても (`なくても`, `行[い]かなくても`).',
    },
    {
     kind:'boundary',
     badge:'Tertukar 〜ても (melawan hambatan) vs 〜たら (pemicu wajar)',
     wrong:'この薬[くすり]を飲[の]んでも、熱[ねつ]が下[さ]がりますよ。',
     right:'この薬[くすり]を==飲[の]んだら==、熱[ねつ]が下[さ]がりますよ。',
     reason:'Minum obat menyebabkan demam turun (akibat wajar → **飲[の]んだら**). `飲[の]んでも` justru dipakai kalau hasilnya berlawanan (“Meski minum obat, demamnya **tidak** turun”).',
    },
   ],
  },
  writing:{
   heading:'Tulis satu kebiasaan atau tekadmu yang tetap kamu jalankan meski ada halangan!',
   prompt:'Tulis 1–2 kalimat memakai 〜ても / 〜なくても / 〜くても / 〜でも.',
   starter:'（hambatan）==ても / でも==、（keputusan yang tetap dilakukan）。',
   aids:[
    {ja:'雨[あめ]が降[ふ]っても',meaning:'meski hujan turun'},
    {ja:'忙[いそが]しくても',meaning:'meskipun sibuk'},
    {ja:'分[わ]からなくても',meaning:'meski tidak mengerti'},
    {ja:'大変[たいへん]でも',meaning:'meskipun berat'},
    {ja:'続[つづ]けます',meaning:'tetap melanjutkan'},
   ],
   placeholder:'Tulis kalimat konsesi 〜ても milikmu di sini…',
   rubric:[
    'Membentuk sambungan て/でも, なくても, くても, atau Nでも dengan tepat.',
    'Klausa belakang benar-benar bertahan melawan hambatan di klausa depan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba (+)',value:'V-て / V-で + ==も==',isJa:true},
    {key:'Verba (−)',value:'V-ない (い→==く==) + ==ても==',isJa:true},
    {key:'Sifat い',value:'い → ==くても== (いい→==よくても==)',isJa:true},
    {key:'Sifat な / N',value:'Akar / N + ==でも==',isJa:true},
   ],
   exceptionTitle:'Negatif selalu 〜なくても!',
   exceptionBody:'Jangan tulis `ないても`—selalu ubah **い → く** (`見[み]つからなくても`, `安[やす]くなくても`).',
   reminder:{ja:'忙[いそが]==しくても==、毎日[まいにち]日本語[にほんご]を勉強[べんきょう]します。',translation:'Meskipun sibuk, saya belajar bahasa Jepang setiap hari.'},
   relatedTitle:'Keluarga konsesi & syarat',
   related:[
    {ja:'いくら〜ても',meaning:'seberapa pun …, tetap …'},
    {ja:'N＋でも',meaning:'bahkan N pun'},
    {ja:'〜のに',meaning:'padahal (fakta nyata)'},
   ],
  },
  practiceLead:'Bentuk て/でも, なくても, くても, dan でも dengan benar, lalu bedakan konsesi (〜ても) dari kondisi pemicu wajar (〜たら).',
 },

 G050:{
  id:'G050',
  strandLabel:'Syarat, Alasan & Tujuan · Bahkan N Pun (N＋でも)',
  meaning:{
   heading:'Menegaskan sesuatu tetap berlaku bahkan untuk contoh yang paling sulit.',
   lead:'Ingin mempromosikan aplikasi yang gampang dipakai sampai **“Bahkan pemula pun bisa memakainya!”** atau toko yang buka **“Bahkan pada malam hari pun buka!”**? Tempelkan ==でも== langsung ke nominanya (**初心者[しょしんしゃ]**==でも==)! Ringkas, tegas, dan tidak butuh klausa panjang.',
   beforeAfter:{
    beforeLabel:'Pernyataan umum biasa',
    beforeText:'みんなこのアプリを使[つか]えます。',
    beforeIsJapanese:true,
    beforeSub:'Semua orang bisa memakai aplikasi ini.',
    afterLabel:'Menyorot kasus paling sulit (N＋でも)',
    afterJa:'==初心者[しょしんしゃ]でも==、このアプリを使[つか]えます。',
    afterSub:'Bahkan pemula pun bisa memakai aplikasi ini.',
   },
   breakdownTitle:'Bedah peran kalimat · nomina contoh ekstrem + でも',
   tokens:[
    {ja:'初心者[しょしんしゃ]',role:'Kategori ekstrem (biasanya sulit)',literal:'pemula'},
    {ja:'==でも==、',role:'Penegas inklusi ekstrem',literal:'bahkan … pun',focus:true},
    {ja:'このアプリを使[つか]えます',role:'Kemampuan / hasil yang tetap berlaku',literal:'bisa memakai aplikasi ini'},
   ],
   contextSignals:['初心者[しょしんしゃ]でも (bahkan pemula pun)','子[こ]どもでも (bahkan anak-anak pun)','一人[ひとり]でも (bahkan sendirian pun)','誰[だれ]でも / いつでも / どこでも'],
  },
  formation:{
   heading:'Tempelkan でも langsung di belakang nomina.',
   lead:'Aturannya bersih sekali: **Nomina + **==でも== (`子[こ]どもでも`, `雨[あめ]の日[ひ]でも`). Partikel **が dan を langsung digantikan** oleh でも (bukan `初心者[しょしんしゃ]がでも` ×), sedangkan partikel lokasi/alat seperti **に・で・から** tetap boleh berada di depan でも (`ここから==でも==見[み]えます`).',
   chainTitle:'Nomina (tanpa だ / が / を) + でも',
   chainKind:'formula',
   steps:[
    {form:'Nomina contoh ekstrem',label:'初心者[しょしんしゃ] · 子[こ]ども · 一人[ひとり]'},
    {form:'＋ ==でも==',label:'Tanpa だ, ganti が / を',focus:true},
    {form:'Predikat berlaku',label:'使[つか]えます · 分[わ]かります · できます'},
   ],
   tables:[
    {
     heading:'Tiga variasi penting N＋でも di JLPT N4',
     headers:['Jenis','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Kategori ekstrem (“bahkan … pun”)','==子[こ]どもでも==簡単[かんたん]に作[つく]れます。','Bahkan anak-anak pun bisa membuatnya dengan mudah.'],
       jaCols:[1],
       badge:{text:'Fokus pelajaran',tone:'mint'},
      },
      {
       cells:['Kata tanya + でも (“siapa/kapan pun”)','この公園[こうえん]は==いつでも==入[はい]れます。','Taman ini bisa dimasuki kapan pun.'],
       jaCols:[1],
       badge:{text:'誰/いつ/どこでも',tone:'sky'},
      },
      {
       cells:['Awas beda fungsi! (Ajakan santai)','ちょっと休憩[きゅうけい]して、==お茶[ちゃ]でも==飲[の]みませんか。','Istirahat sebentar, mau minum teh atau semacamnya?'],
       jaCols:[1],
       badge:{text:'Nuansa lain!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Bedakan dua makna **N＋でも** dari konteks kalimatnya! Dalam `初心者[しょしんしゃ]でもできる`, artinya **“bahkan pemula pun”**. Dalam tawaran seperti `コーヒーでも飲[の]みませんか`, でも justru melunakkan contoh (“kopi atau semacamnya”).',
   qa:[
    {speaker:'A',ja:'料理[りょうり]が苦手[にがて]なんですが、このレシピは難[むずか]しいですか。',translation:'Saya kurang jago masak nih, resep ini susah nggak?'},
    {speaker:'B',ja:'大丈夫[だいじょうぶ]ですよ。==初心者[しょしんしゃ]でも==十分[じゅうぷん]で作[つく]れます。',translation:'Tenang saja. Bahkan pemula pun bisa bikin dalam sepuluh menit.'},
   ],
  },
  examples:{
   heading:'Sangat efektif untuk iklan produk, penjelasan kemudahan, dan menegaskan aturan yang berlaku luas.',
   lead:'Perhatikan bahwa **一人[ひとり]でも** (“bahkan sendirian pun”) dan **夜[よる]でも** (“bahkan di malam hari pun”) juga termasuk pola N＋でも yang super sering dipakai.',
   sentence:{
    label:'Kalimat · Memperkenalkan aplikasi ramah pengguna',
    ja:'==初心者[しょしんしゃ]でも==、このアプリを使[つか]えます。',
    translation:'Bahkan pemula pun bisa memakai aplikasi ini.',
    note:'でも menggantikan が (初心者[しょしんしゃ]が使[つか]えます → 初心者[しょしんしゃ]でも使[つか]えます).',
   },
   dialogue:{
    label:'Percakapan · Memastikan kafe cocok untuk datang sendiri',
    turns:[
     {speaker:'A',ja:'あのお店[みせ]、==一人[ひとり]でも==入[はい]りやすいですか。',translation:'Kedai itu apakah mudah dimasuki bahkan kalau sendirian?'},
     {speaker:'B',ja:'ええ、カウンター席[せき]がたくさんあるので、==一人[ひとり]でも==気楽[きらく]に食[た]べられますよ。',translation:'Iya, ada banyak kursi konter jadi bahkan sendirian pun bisa makan dengan santai kok.'},
    ],
    note:'一人[ひとり]でも menyoroti kondisi yang sering bikin orang ragu, lalu menenangkannya.',
   },
   reading:{
    label:'Bacaan singkat · Pusat olahraga lingkungan yang ramah semua usia',
    ja:'駅[えき]の前[まえ]に新[あたら]しいスポーツセンターができました。運動[うんどう]が苦手[にがて]な==人[ひと]でも==楽[たの]しめるクラスがたくさんあります。道具[どうぐ]を借[か]りられるので、==手[て]ぶらでも==参加[さんか]できます。==仕事[しごと]の後[あと]でも==通[かよ]いやすいです。',
    translation:'Di depan stasiun baru dibuka pusat olahraga. Ada banyak kelas yang bahkan bisa dinikmati orang yang kurang jago olahraga. Karena bisa meminjam peralatan, bahkan datang dengan tangan kosong pun bisa ikut. Bahkan sepulang kerja pun mudah didatangi.',
    note:'人[ひと]でも, 手[て]ぶらでも, dan 仕事[しごと]の後[あと]でも menekankan betapa mudah dan terbukanya fasilitas itu.',
   },
   comparison:{
    heading:'Perbandingan · N＋でも (“bahkan N pun”) vs N＋でも (“N atau semacamnya”)',
    columns:[
     {label:'N＋でも (Bahkan N pun)',tone:'mint'},
     {label:'N＋でも (Contoh santai)',tone:'sky'},
    ],
    rows:[
     {aspect:'Ciri kalimat',cells:['Menyebut **contoh ekstrem** + kemampuan / aturan','Menyebut **tawaran / saran ringan** (`〜ませんか`, `〜ましょう`)']},
     {aspect:'Contoh',ja:true,cells:['==小学生[しょうがくせい]でも==読[よ]めます。','映画[えいが]==でも==見[み]に行[い]きませんか。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan sisipkan だ, が, atau を sebelum でも!',
     wrong:'この本[ほん]は小学生[しょうがくせい]がでも分[わ]かります。',
     right:'この本[ほん]は==小学生[しょうがくせい]でも==分[わ]かります。',
     reason:'でも langsung menggantikan partikel subjek **が** dan objek **を** (serta tanpa だ)—tulis **小学生[しょうがくせい]でも**.',
    },
    {
     kind:'boundary',
     badge:'Cek kontras konteks (ekstrem vs tawaran)',
     wrong:'このカメラはプロでも使[つか]えます（maksudnya mudah bagi semua orang）。',
     right:'このカメラは==初心者[しょしんしゃ]でも==使[つか]えます。',
     reason:'Untuk menunjukkan kemudahan, pilih kategori yang **biasanya paling sulit** (pemula / anak-anak), bukan profesional!',
    },
   ],
  },
  writing:{
   heading:'Tulis satu hal yang mudah dilakukan atau tetap berlaku bahkan untuk kondisi ekstrem memakai N＋でも.',
   prompt:'Tulis 1–2 kalimat memakai N＋でも (seperti 初心者[しょしんしゃ]でも, 子[こ]どもでも, 一人[ひとり]でも, 雨[あめ]の日[ひ]でも).',
   starter:'（kategori N）==でも==、（hal yang tetap bisa / berlaku）。',
   aids:[
    {ja:'初心者[しょしんしゃ]でも',meaning:'bahkan pemula pun'},
    {ja:'子[こ]どもでも',meaning:'bahkan anak-anak pun'},
    {ja:'一人[ひとり]でも',meaning:'bahkan sendirian pun'},
    {ja:'夜[よる]でも',meaning:'bahkan malam hari pun'},
    {ja:'簡単[かんたん]にできます',meaning:'bisa dilakukan dengan mudah'},
   ],
   placeholder:'Tulis kalimat N＋でも milikmu di sini…',
   rubric:[
    'Menempelkan でも langsung pada nomina tanpa だ, が, atau を.',
    'Memilih nomina contoh ekstrem yang logis mendukung klausa belakang.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'Nomina + ==でも== (“bahkan N pun”)',isJa:true},
    {key:'が / を',value:'Hilang (`初心者[しょしんしゃ]==でも==できる`)',isJa:true},
    {key:'に / から',value:'Boleh tetap (`ここ==からでも==見[み]える`)',isJa:true},
    {key:'Kata tanya',value:'==誰[だれ]でも== · ==いつでも== · ==どこでも==',isJa:true},
   ],
   exceptionTitle:'Cek konteks “bahkan” vs “tawaran”!',
   exceptionBody:'Di kalimat pernyataan/kemampuan, **N＋でも** = “bahkan N pun”. Di kalimat ajakan (`お茶[ちゃ]でも飲[の]みませんか`), artinya “teh atau semacamnya”.',
   reminder:{ja:'このゲームは==子[こ]どもでも==楽[たの]しめます。',translation:'Permainan ini bahkan bisa dinikmati anak-anak.'},
   relatedTitle:'Keluarga konsesi & penekanan',
   related:[
    {ja:'〜ても',meaning:'meskipun (klausa)'},
    {ja:'いくら〜ても',meaning:'seberapa pun …'},
    {ja:'〜さえ',meaning:'bahkan (N3, lebih kuat)'},
   ],
  },
  practiceLead:'Tempelkan でも langsung ke nomina (ganti が/を dan tanpa だ), dan pilih kategori ekstrem yang masuk akal untuk menegaskan berlakunya pernyataan.',
 },

 G051:{
  id:'G051',
  strandLabel:'Syarat, Alasan & Tujuan · Seberapa Pun (いくら〜ても)',
  meaning:{
   heading:'Menekankan hasil tidak berubah seberapa pun keras usaha atau derajatnya.',
   lead:'Sudah dicari berkali-kali tapi tetap hilang? Sudah makan banyak tapi berat badan tidak naik? Tambahkan ==いくら== di depan ==〜ても==! Di dalam pola ini, **いくら bukan pertanyaan harga**, melainkan penegas penuh emosi: **“Seberapa pun keras / banyak / mahalnya …, tetap saja …!”**',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Usaha / derajat berulang',
    leftJa:'==いくら==探[さが]し',
    leftSub:'Seberapa pun kucari',
    bridgeJa:'==ても==',
    bridgeLabel:'“tetap saja …”',
    rightLabel:'Klausa 2 · Hasil tak bergeming',
    rightJa:'フォルダーが見[み]つかりません。',
    rightSub:'Foldernya tidak ketemu.',
   },
   breakdownTitle:'Bedah peran kalimat · いくら + (V-て / い-くて / な・Nで) + も',
   tokens:[
    {ja:'==いくら==',role:'Penegas kadar ekstrem',literal:'seberapa pun',focus:true},
    {ja:'探[さが]し==ても==、',role:'Bentuk ても (wajib pasangan!)',literal:'meskipun mencari',focus:true},
    {ja:'フォルダーが見[み]つかりません',role:'Hasil tetap sama',literal:'folder tidak ketemu'},
   ],
   contextSignals:['いくら〜ても〜ない (tak berhasil)','いくら〜くても (seberapa pun …)','いくら〜でも (seberapa pun …)','どんなに〜ても (padanan perasaan)'],
  },
  formation:{
   heading:'Awali klausa dengan いくら, lalu tutup dengan ～ても atau ～でも.',
   lead:'**いくら** dan **〜ても / 〜でも** adalah pasangan tak terpisahkan! Verba diubah ke **bentuk て/で + も** (`いくら考[かんが]えても`), kata sifat い menjadi **〜くても** (`いくら高[たか]くても`), dan kata sifat な / nomina menjadi **〜でも** (`いくら便利[べんり]でも`, `いくら友達[ともだち]でも`).',
   chainTitle:'いくら + (V-て / い-くて / な・Nで) + も',
   chainKind:'formula',
   steps:[
    {form:'==いくら==',label:'“seberapa pun …”'},
    {form:'V-て / い-くて / な・Nで',label:'探[さが]して · 高[たか]くて · 忙[いそが]しくて'},
    {form:'==＋ も==',label:'いくら探[さが]しても · いくら高[たか]くても',focus:true},
   ],
   tables:[
    {
     heading:'Pasangan いくら〜ても untuk verba, sifat, dan nomina',
     headers:['Kelas kata','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Verba (V)','==いくら==練習[れんしゅう]==しても==、まだうまく弾[ひ]けません。','Seberapa pun banyak berlatih, saya masih belum lancar memainkannya.'],
       jaCols:[1],
       badge:{text:'Usaha berulang',tone:'mint'},
      },
      {
       cells:['Kata sifat い','==いくら==安[やす]==くても==、使[つか]わないものは買[か]いません。','Seberapa pun murahnya, barang yang tak terpakai tidak saya beli.'],
       jaCols:[1],
      },
      {
       cells:['Sifat な / Nomina','==いくら==親切[しんせつ]==でも==、約束[やくそく]を守[まも]らないのは困[こま]ります。','Seberapa pun ramahnya, tidak menepati janji itu merepotkan.'],
       jaCols:[1],
       badge:{text:'な / N + でも',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Begitu kalimat diawali **いくら**, ujung klausa 1 **wajib ditutup 〜ても / 〜でも**—jangan pernah memasangkannya dengan `〜たら`, `〜のに`, atau `〜から`!',
   qa:[
    {speaker:'A',ja:'かぎ、見[み]つかりましたか。',translation:'Kuncinya sudah ketemu?'},
    {speaker:'B',ja:'いいえ、部屋[へや]の中[なか]を==いくら==探[さが]==しても==見[み]つからないんです。',translation:'Belum, seberapa pun kucari di dalam kamar tetap nggak ketemu.'},
   ],
  },
  examples:{
   heading:'Sangat hidup untuk mengekspresikan upaya keras yang buntu maupun prinsip hidup yang tak tergoyahkan.',
   lead:'Bandingkan kalimat (1) “usaha berulang yang belum berhasil” dengan bacaan (3) yang memadukannya bersama prinsip pribadi.',
   sentence:{
    label:'Kalimat · Upaya mencari yang belum membuahkan hasil',
    ja:'==いくら==探[さが]==しても==、フォルダーが見[み]つかりません。',
    translation:'Seberapa pun dicari, foldernya tidak ketemu.',
    note:'探[さが]す → 探[さが]して + も, dipasangkan erat dengan いくら di depan.',
   },
   dialogue:{
    label:'Percakapan · Mengagumi stamina makan teman',
    turns:[
     {speaker:'A',ja:'ケンさん、さっきもケーキ食[た]べてたよね。太[ふと]らないの？',translation:'Ken, barusan kamu makan kue juga kan. Nggak gemuk?'},
     {speaker:'B',ja:'うん、僕[ぼく]は==いくら==食[た]==べても==ぜんぜん太[ふと]らない体質[たいしつ]なんだ。',translation:'Iya, badanku tipe yang seberapa banyak pun makan sama sekali nggak gemuk.'},
    ],
    note:'いくら食[た]べても menyoroti jumlah/frekuensi ekstrem dengan hasil yang tetap sama.',
   },
   reading:{
    label:'Bacaan singkat · Prinsip memilih barang tahan lama',
    ja:'私[わたし]は買[か]い物[もの]をするとき、長[なが]く使[つか]えるかどうかを大切[たいせつ]にしています。==いくら==値段[ねだん]が安[やす]==くても==、すぐ壊[こわ]れるものは買[か]いません。逆[ぎゃく]に、==いくら==時間[じかん]がかかっ==ても==、本当[ほんとう]に気[き]に入[い]ったものを探[さが]すようにしています。',
    translation:'Saat berbelanja, saya mengutamakan apakah barangnya awet dipakai lama. Seberapa pun murahnya harganya, saya tidak membeli barang yang cepat rusak. Sebaliknya, seberapa lama pun waktu yang dibutuhkan, saya berusaha mencari barang yang benar-benar saya sukai.',
    note:'Memakai いくら安[やす]くても (sifat い) dan いくら時間[じかん]がかかっても (verba) untuk prinsip teguh.',
   },
   comparison:{
    heading:'Perbandingan · 〜ても vs いくら〜ても',
    columns:[
     {label:'〜ても',tone:'mint'},
     {label:'いくら〜ても',tone:'sky'},
    ],
    rows:[
     {aspect:'Daya tekan',cells:['Konsesi biasa (“meskipun …”)','**Ditekankan ekstrem** (“seberapa pun keras/banyak …”)',]},
     {aspect:'Nuansa khas',cells:['Aturan, jadwal, tekad netral','**Upaya berulang yang buntu** atau **prinsip mutlak**']},
     {aspect:'Contoh',ja:true,cells:['考[かんが]え==ても==分[わ]かりません。','==いくら==考[かんが]え==ても==分[わ]かりません。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Ubah ke bentuk て dulu, bukan bentuk kamus!',
     wrong:'いくら探[さが]すても、財布[さいふ]が出[で]てきません。',
     right:'==いくら==探[さが]==しても==、財布[さいふ]が出[で]てきません。',
     reason:'Wajib ubah ke **bentuk て** (`探[さが]す → 探[さが]して + も`), bukan bentuk kamus `探[さが]すても`.',
    },
    {
     kind:'boundary',
     badge:'いくら harus berpasangan dengan 〜ても, bukan 〜のに / 〜たら',
     wrong:'いくら説明[せつめい]したのに、彼[かれ]は納得[なっとく]しませんでした。',
     right:'==いくら==説明[せつめい]==しても==、彼[かれ]は納得[なっとく]しませんでした。',
     reason:'Pasangan gramatikal **いくら** adalah **〜ても / 〜でも** (`いくら説明[せつめい]しても`), bukan 〜のに atau 〜たら.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu pengalaman “seberapa pun dicoba, tetap…” atau prinsip pribadimu memakai いくら〜ても.',
   prompt:'Tulis 1–2 kalimat memakai いくら + V-ても / 〜くても / 〜でも.',
   starter:'==いくら==（V-て / い-くて / な・Nで）==も==、（hasil yang tetap sama）。',
   aids:[
    {ja:'いくら探[さが]しても',meaning:'seberapa pun dicari'},
    {ja:'いくら考[かんが]えても',meaning:'seberapa pun dipikirkan'},
    {ja:'いくら忙[いそが]しくても',meaning:'seberapa pun sibuknya'},
    {ja:'いくら安[やす]くても',meaning:'seberapa pun murahnya'},
    {ja:'分[わ]かりません',meaning:'tetap tidak mengerti'},
   ],
   placeholder:'Tulis kalimat いくら〜ても milikmu di sini…',
   rubric:[
    'Memasangkan いくら di awal dengan 〜ても / 〜でも di ujung klausa pertama.',
    'Menggunakan bentuk て / くても / でも yang benar.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba',value:'==いくら== + V-て/で + ==も==',isJa:true},
    {key:'Sifat い',value:'==いくら== + い→==くても==',isJa:true},
    {key:'Sifat な / N',value:'==いくら== + Akar/N + ==でも==',isJa:true},
    {key:'Arti いくら',value:'“Seberapa pun” (bukan tanya harga!)'},
   ],
   exceptionTitle:'Pasangan wajib: いくら … ても!',
   exceptionBody:'Jangan pasangkan **いくら** dengan 〜たら atau 〜のに—selalu tutup klausa pertamanya dengan **〜ても / 〜でも**.',
   reminder:{ja:'==いくら==考[かんが]え==ても==、答[こた]えが分[わ]かりません。',translation:'Seberapa pun kupikirkan, jawabannya tetap tidak ketemu.'},
   relatedTitle:'Keluarga konsesi',
   related:[
    {ja:'〜ても',meaning:'meskipun'},
    {ja:'N＋でも',meaning:'bahkan N pun'},
    {ja:'どんなに〜ても',meaning:'betapa pun (kadar/perasaan)'},
   ],
  },
  practiceLead:'Pasangkan いくら di awal klausa dengan bentuk 〜ても/〜でも yang tepat, dan kenali maknanya sebagai “seberapa pun” (bukan tanya harga).',
 },

 G052:{
  id:'G052',
  strandLabel:'Interaksi & Kesopanan · Saran Praktis (たらどうですか)',
  meaning:{
   heading:'Menawarkan ide atau solusi praktis secara halus kepada lawan bicara.',
   lead:'Temanmu bingung barangnya ketinggalan atau badannya kurang enak, lalu kamu memberi usul: **“Bagaimana kalau tanya di resepsionis lantai satu?”** Pakailah ==V-たらどうですか==! Bagian **V-たら** berarti “jika kamu melakukan…”, lalu **どうですか** mengajak lawan bicara menimbang ide itu.',
   beforeAfter:{
    beforeLabel:'Memerintah / menyuruh langsung',
    beforeText:'一階[いっかい]の受付[うけつけ]で聞[き]いてください。',
    beforeIsJapanese:true,
    beforeSub:'Tolong tanyakan di resepsionis lantai satu.',
    afterLabel:'Menawarkan saran pilihan (たらどうですか)',
    afterJa:'忘[わす]れ物[もの]なら、一階[いっかい]の受付[うけつけ]で==聞[き]いたらどうですか==。',
    afterSub:'Kalau barang ketinggalan, bagaimana kalau tanya di resepsionis lantai satu?',
   },
   breakdownTitle:'Bedah peran kalimat · V-た + らどうですか',
   tokens:[
    {ja:'忘[わす]れ物[もの]なら',role:'Konteks masalah',literal:'kalau barang tertinggal'},
    {ja:'一階[いっかい]の受付[うけつけ]で聞[き]い',role:'Tindakan usulan (V-た)',literal:'bertanya di resepsionis lt.1'},
    {ja:'==たらどうですか==',role:'Saran “bagaimana kalau?”',literal:'kalau begitu bagaimana?',focus:true},
   ],
   contextSignals:['〜たらどうですか','〜てみたらどうですか (lebih lembut!)','〜たらどう？ (akrab)','〜なら、〜たらどうですか'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk lampau biasa, lalu tambahkan らどうですか.',
   lead:'Hati-hati: meskipun memakai bentuk **た**, maknanya adalah **usulan ke depan**! Tip kelas sensei: menambahkan **てみる** menjadi ==〜てみたらどうですか== (“bagaimana kalau **coba** …?”) membuat nadanya jauh lebih hangat, sopan, dan tidak terkesan mengkritik.',
   chainTitle:'V kamus → V-た → V-たらどうですか',
   chainKind:'transform',
   steps:[
    {form:'聞[き]く / 休[やす]む',label:'Bentuk kamus'},
    {form:'聞[き]いた / 休[やす]んだ',label:'Bentuk lampau V-た'},
    {form:'==聞[き]いたらどうですか==',label:'Bagaimana kalau bertanya?',focus:true},
   ],
   tables:[
    {
     heading:'Tingkat kehalusan saran 〜たらどうですか',
     headers:['Tingkat','Pola','Contoh kalimat','Nuansa'],
     rows:[
      {
       cells:['Standar (rekan / teman)','V-==たらどうですか==','疲[つか]れているなら、少[すこ]し==休[やす]んだらどうですか==。','Saran langsung dan praktis'],
       jaCols:[1,2],
       badge:{text:'Standar',tone:'mint'},
      },
      {
       cells:['Lebih hangat (dianjurkan!)','V-==てみたらどうですか==','先生[せんせい]に一度[いちど]==相談[そうだん]してみたらどうですか==。','“Bagaimana kalau coba…?” (ramah)'],
       jaCols:[1,2],
       badge:{text:'Lebih lembut',tone:'sky'},
      },
      {
       cells:['Santai ke teman akrab','V-==たらどう==？','明日[あした]は早[はや]く==寝[ね]たらどう==？','Akrab antar teman dekat'],
       jaCols:[1,2],
       badge:{text:'Akrab',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan sosial penting:** **Hindari memakai 〜たらどうですか kepada atasan, guru, atau klien!** Karena secara tersirat bermakna “kenapa Anda tidak melakukan ini saja?”, pola ini bisa terdengar menggurui atau tajam—apalagi bila diucapkan dengan nada datar. Ke atasan, lebih aman memakai **〜てみてはいかがでしょうか**.',
   qa:[
    {speaker:'A',ja:'最近[さいきん]、よく眠[ねむ]れなくて困[こま]っているんです。',translation:'Akhir-akhir ini saya susah tidur nyenyak nih, repot deh.'},
    {speaker:'B',ja:'寝[ね]る前[まえ]に暖[あたた]かいお茶[ちゃ]を==飲[の]んでみたらどうですか==。',translation:'Bagaimana kalau coba minum teh hangat sebelum tidur?'},
   ],
  },
  examples:{
   heading:'Sangat berguna saat teman curhat masalah, bingung memilih solusi, atau butuh ide segar.',
   lead:'Perhatikan perbedaan antara **〜たほうがいい** (“sebaiknya…”, nasihat kuat) dan **〜たらどうですか** (“bagaimana kalau…?”, menawarkan opsi).',
   sentence:{
    label:'Kalimat · Solusi barang tertinggal',
    ja:'忘[わす]れ物[もの]なら、一階[いっかい]の受付[うけつけ]で==聞[き]いたらどうですか==。',
    translation:'Kalau barang tertinggal, bagaimana kalau tanya di resepsionis lantai satu?',
    note:'聞[き]く → 聞[き]いた + らどうですか.',
   },
   dialogue:{
    label:'Percakapan · Rekan kerja mencari ide hadiah',
    turns:[
     {speaker:'A',ja:'山田[やまだ]さんの送別会[そうべつかい]のプレゼント、何[なに]がいいと思[おも]いますか。',translation:'Hadiah perpisahan untuk Yamada-san, menurutmu bagusnya apa ya?'},
     {speaker:'B',ja:'山田[やまだ]さんはコーヒーが好[す]きだから、いいコーヒー豆[まめ]を==贈[おく]ったらどうですか==。',translation:'Karena Yamada-san suka kopi, bagaimana kalau menghadiahkan biji kopi yang bagus?'},
    ],
    note:'Di antara rekan sejajar, 贈[おく]ったらどうですか terdengar kooperatif dan membantu.',
   },
   reading:{
    label:'Bacaan singkat · Konsultasi belajar percakapan bahasa Jepang',
    ja:'友達[ともだち]に「日本語[にほんご]を話[はな]す機会[きかい]が少[すこ]ない」と相談[そうだん]されました。私[わたし]は「地域[ちいき]の国際交流会[こくさいこうりゅうかい]に==参加[さんか]してみたらどうですか==」と勧[すす]めました。また、「毎日[まいにち]五分[ごふん]でも日本語[にほんご]で日記[にっき]を==書[か]いたらどうですか==」ともアドバイスしました。',
    translation:'Teman saya curhat bahwa kesempatannya berbicara bahasa Jepang sedikit. Saya menyarankan, “Bagaimana kalau coba ikut acara pertukaran budaya lokal?” Saya juga memberi saran, “Bagaimana kalau menulis buku harian bahasa Jepang meski lima menit sehari?”',
    note:'参加[さんか]してみたらどうですか terasa ramah sebagai ajakan mencoba.',
   },
   comparison:{
    heading:'Perbandingan · 〜たらどうですか vs 〜たほうがいい vs 〜てみてはいかがですか',
    columns:[
     {label:'〜たらどうですか',tone:'mint'},
     {label:'〜たほうがいい',tone:'sky'},
     {label:'〜てみてはいかがですか',tone:'sand'},
    ],
    rows:[
     {aspect:'Nada saran',cells:['Menawarkan **opsi ide** (setara/ke bawah)','Menilai **lebih baik lakukan ini** (kuat)','**Sangat sopan** (aman untuk atasan/tamu)']},
     {aspect:'Aman ke atasan?',cells:['**Hindari!** (bisa terasa menggurui)','**Hindari** (terlalu mengarahkan)','**Ya, sangat tepat!**']},
     {aspect:'Contoh',ja:true,cells:['病院[びょういん]へ==行[い]ったらどうですか==。','病院[びょういん]へ==行[い]ったほうがいい==です。','一度[いちど]ご==相談[そうだん]なさってはいかがですか==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Sambungkan ら ke bentuk V-た, bukan kamus!',
     wrong:'分[わ]からないなら、辞書[じしょ]で調[しら]べるらどうですか。',
     right:'分[わ]からないなら、辞書[じしょ]で==調[しら]べたらどうですか==。',
     reason:'Sama seperti 〜たら, wajib bentuk lampau **V-た** (`調[しら]べた` + らどうですか), bukan bentuk kamus.',
    },
    {
     kind:'boundary',
     badge:'Hindari 〜たらどうですか kepada atasan atau guru',
     wrong:'部長[ぶちょう]、少[すこ]し休[やす]んだらどうですか。',
     right:'部長[ぶちょう]、少[すこ]し==お休[やす]みになってはいかがですか==。',
     reason:'Kepada atasan atau guru, 〜たらどうですか terdengar kurang hormat. Gunakan bentuk hormat **〜てはいかがですか**.',
    },
   ],
  },
  writing:{
   heading:'Temanmu curhat sedang kelelahan atau kesulitan belajar—berikan satu saran ramah!',
   prompt:'Tulis 1–2 kalimat memakai V-たらどうですか atau V-てみたらどうですか untuk teman/rekan.',
   starter:'（masalah teman）なら、（V-た）==らどうですか==。',
   aids:[
    {ja:'聞[き]いたらどうですか',meaning:'bagaimana kalau bertanya'},
    {ja:'休[やす]んだらどうですか',meaning:'bagaimana kalau istirahat'},
    {ja:'相談[そうだん]してみたらどうですか',meaning:'bagaimana kalau coba konsultasi'},
    {ja:'調[しら]べてみたらどうですか',meaning:'bagaimana kalau coba cek'},
    {ja:'使[つか]ってみたらどうですか',meaning:'bagaimana kalau coba pakai'},
   ],
   placeholder:'Tulis saran praktismu di sini…',
   rubric:[
    'Menggunakan bentuk V-た + らどうですか (bukan V kamus).',
    'Ditujukan ke lawan bicara yang setara atau lebih muda dengan nada membantu.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Standar',value:'V-た + ==らどうですか==',isJa:true},
    {key:'Lebih ramah',value:'V-てみ==たらどうですか==',isJa:true},
    {key:'Akrab',value:'V-た + ==らどう==？',isJa:true},
    {key:'Lawan bicara',value:'Teman · Rekan sejajar · Adik'},
   ],
   exceptionTitle:'Jangan ke atasan & jaga intonasi!',
   exceptionBody:'Ke atasan/guru pakai **〜てはいかがですか**. Saat mengucapkannya ke teman, tambahkan **〜てみたら** agar terdengar hangat, bukan menegur.',
   reminder:{ja:'分[わ]からないことは先生[せんせい]に==聞[き]いてみたらどうですか==。',translation:'Bagaimana kalau coba tanyakan hal yang tidak dimengerti ke sensei?'},
   relatedTitle:'Keluarga saran & nasihat',
   related:[
    {ja:'〜たほうがいい',meaning:'sebaiknya…'},
    {ja:'〜てみる',meaning:'mencoba melakukan'},
    {ja:'〜ばよかった',meaning:'seandainya dulu…'},
   ],
  },
  practiceLead:'Sambungkan らどうですか pada bentuk V-た, manfaatkan 〜てみたらどうですか agar lebih ramah, dan hindari mengarahkannya ke atasan.',
 },

 G053:{
  id:'G053',
  strandLabel:'Perasaan & Persepsi · Penyesalan Masa Lalu (ばよかった)',
  meaning:{
   heading:'Menyatakan penyesalan atas pilihan yang sudah lewat.',
   lead:'Salah jalan karena lupa cek peta, atau telanjur beli baju yang ternyata kekecilan? Ungkapkan penyesalan itu dengan ==V-ばよかった==! Kuncinya sangat jernih: ==V-ばよかった== = menyesal karena **TIDAK melakukan** (“seharusnya dulu aku…”); ==V-なければよかった== = menyesal karena **TELANJUR melakukan** (“seharusnya dulu aku TIDAK…”).',
   beforeAfter:{
    beforeLabel:'Fakta masa lalu yang bikin menyesal',
    beforeText:'出発[しゅっぱつ]の前[まえ]に地図[ちず]を調[しら]べませんでした。',
    beforeIsJapanese:true,
    beforeSub:'Sebelum berangkat saya tidak mengecek peta (akhirnya kesasar).',
    afterLabel:'Menyesali pilihan masa lalu (ばよかった)',
    afterJa:'出発[しゅっぱつ]の前[まえ]に地図[ちず]をよく==調[しら]べればよかったです==。',
    afterSub:'Seharusnya sebelum berangkat saya mengecek peta baik-baik.',
   },
   breakdownTitle:'Bedah peran kalimat · V-ば / V-なければ + よかった',
   tokens:[
    {ja:'出発[しゅっぱつ]の前[まえ]に地図[ちず]を',role:'Konteks masa lalu',literal:'peta sebelum berangkat'},
    {ja:'よく調[しら]べれ==ば==',role:'Pengandaian tak terjadi (V-ば)',literal:'seandainya mengecek baik-baik',focus:true},
    {ja:'==よかったです==',role:'Penyesalan (“pasti lebih baik”)',literal:'alangkah baiknya (tapi tidak!)',focus:true},
   ],
   contextSignals:['もっと〜ばよかった (seharusnya lebih…)','〜なければよかった (nyesel udah…)','〜ばよかったなあ (gumaman sesal)','〜たらよかった (padanan lisan)'],
  },
  formation:{
   heading:'Tambahkan よかった di belakang bentuk ば atau bentuk なければ.',
   lead:'Aturan bentuknya langsung memakai **bentuk ば** yang baru kamu pelajari di U07! Perhatikan **kutub positif-negatifnya selalu berlawanan dengan fakta masa lalu**: tidak belajar → **勉強[べんきょう]すればよかった**; telanjur makan kebanyakan → **食[た]べなければよかった**.',
   chainTitle:'Fakta lampau → Balik kutub (V-ば / V-なければ) + よかった',
   chainKind:'transform',
   steps:[
    {form:'Fakta: Tidak cek / Telanjur beli',label:'調[しら]べなかった · 買[か]った'},
    {form:'Balik kutub ke bentuk ば',label:'調[しら]べれば · 買[か]わなければ'},
    {form:'==＋ よかった（です）==',label:'調[しら]べればよかった · 買[か]わなければよかった',focus:true},
   ],
   tables:[
    {
     heading:'Peta kutub positif vs negatif 〜ばよかった',
     headers:['Kenyataan lampau','Ungkapan penyesalan','Arti'],
     rows:[
      {
       cells:['**TIDAK** dilakukan (`持[も]って来[こ]なかった`)','傘[かさ]を==持[も]って来[く]ればよかった==です。','Seharusnya tadi saya bawa payung!'],
       jaCols:[1],
       badge:{text:'V-ば + よかった',tone:'mint'},
      },
      {
       cells:['**TELANJUR** dilakukan (`買[か]ってしまった`)','あんな高[たか]い靴[くつ]、==買[か]わなければよかった==。','Nyesel deh, seharusnya aku nggak beli sepatu semahal itu!'],
       jaCols:[1],
       badge:{text:'V-なければ + よかった',tone:'sand'},
      },
      {
       cells:['Dengan kata sifat / benda','もっと==早[はや]く起[お]きればよかった==なあ。','Duh, seharusnya tadi aku bangun lebih pagi ya…'],
       jaCols:[1],
      },
     ],
    },
   ],
   constraintNote:'**Jebakan klasik JLPT N4:** Jangan tertukar antara **〜ばよかった** dan **〜てよかった**! **行[い]けばよかった** = **menyesal** karena **tidak** pergi (“seandainya dulu aku ikut pergi…”). **行[い]ってよかった** = **lega / bersyukur** karena **sudah** pergi (“untung tadi aku pergi!”).',
   qa:[
    {speaker:'A',ja:'昨日[きのう]のコンサート、どうでしたか。',translation:'Konser kemarin bagaimana?'},
    {speaker:'B',ja:'行[い]けなかったんです。写真[しゃしん]を見[み]て、無理[むり]をしてでも==行[い]けばよかった==と思[おも]いました。',translation:'Saya nggak jadi pergi. Pas lihat fotonya, saya nyesel, seharusnya kemarin saya usahakan pergi.'},
   ],
  },
  examples:{
   heading:'Sangat manusiawi untuk cerita pengalaman, evaluasi ujian, belanja impulsif, dan obrolan santai.',
   lead:'Akhiran **〜なあ** (`買[か]えばよかったなあ`) sering ditambahkan di percakapan akrab untuk mengekspresikan gumaman penyesalan yang mendalam.',
   sentence:{
    label:'Kalimat · Menyesal tidak mengecek rute',
    ja:'道[みち]が分[わ]かりにくかったので、出発[しゅっぱつ]の前[まえ]に地図[ちず]をよく==調[しら]べればよかった==です。',
    translation:'Karena jalannya membingungkan, seharusnya sebelum berangkat saya mengecek peta dengan baik.',
    note:'調[しら]べる (Grup 2) → 調[しら]べれば + よかった.',
   },
   dialogue:{
    label:'Percakapan · Menyesal begadang sebelum ujian',
    turns:[
     {speaker:'A',ja:'すごく眠[ねむ]そうだね。昨日[きのう]遅[おそ]かったの？',translation:'Kelihatan ngantuk banget ya. Semalam tidur larut?'},
     {speaker:'B',ja:'うん、ゲームをやりすぎて……。あんなに遅[おそ]くまで==やらなければよかった==よ。',translation:'Iya, kebanyakan main game…. Seharusnya semalam aku nggak main selarut itu deh.'},
    ],
    note:'やらなければよかった = telanjur main sampai larut, sekarang menyesal.',
   },
   reading:{
    label:'Bacaan singkat · Pelajaran dari belanja obral',
    ja:'先週[せんしゅう]のセールで安[やす]いコートを買[か]いましたが、家[いえ]で着[き]てみたらサイズが少[すこ]し小[ちい]さかったです。お店[みせ]でちゃんと==試着[しちゃく]すればよかった==です。それに、よく考[かんが]えないで==買[か]わなければよかった==と反省[はんせい]しています。',
    translation:'Minggu lalu saya membeli mantel murah saat obral, tapi pas dicoba di rumah ukurannya agak kekecilan. Seharusnya saya mencobanya dulu baik-baik di toko. Selain itu, saya menyesal seharusnya tidak membelinya tanpa berpikir panjang.',
    note:'試着[しちゃく]すればよかった (tidak dilakukan) & 買[か]わなければよかった (telanjur dilakukan).',
   },
   comparison:{
    heading:'Perbandingan · 〜ばよかった (Menyesal) vs 〜てよかった (Bersyukur / Lega)',
    columns:[
     {label:'V-ばよかった',tone:'mint'},
     {label:'V-てよかった',tone:'sky'},
    ],
    rows:[
     {aspect:'Apakah V benar terjadi?',cells:['**TIDAK terjadi** (pengandaian)','**SUDAH terjadi** (kenyataan)']},
     {aspect:'Perasaan pembicara',cells:['**Menyesal** (“seandainya dulu…”)','**Lega / bersyukur** (“untung tadi…”)']},
     {aspect:'Contoh',ja:true,cells:['傘[かさ]を==持[も]って来[く]ればよかった==。','傘[かさ]を==持[も]って来[き]てよかった==！']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Awas salah kutub positif vs negatif!',
     wrong:'おなかが痛[いた]い。昨日[きのう]、辛[から]いラーメンを食[た]べればよかった。',
     right:'おなかが痛[いた]い。昨日[きのう]、辛[から]いラーメンを==食[た]べなければよかった==。',
     reason:'Karena sudah telanjur makan ramen pedas lalu sakit perut, penyesalannya harus negatif: **食[た]べなければよかった**.',
    },
    {
     kind:'boundary',
     badge:'Tertukar 〜ばよかった (sesal) vs 〜てよかった (lega)',
     wrong:'雨[あめ]が降[ふ]ってきたけど、傘[かさ]を持[も]って来[く]ればよかった！（sambil membuka payung）',
     right:'雨[あめ]が降[ふ]ってきたけど、傘[かさ]を==持[も]って来[き]てよかった==！',
     reason:'Kalau kamu memang **membawa** payung lalu merasa lega, gunakan **〜てよかった** (`持[も]って来[き]てよかった`), bukan ばよかった.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu penyesalan kecilmu baru-baru ini (lupa bawa barang, telat tidur, atau salah beli).',
   prompt:'Tulis 1–2 kalimat memakai V-ばよかった atau V-なければよかった beserta alasannya.',
   starter:'（kejadian）ので、（V-ば / V-なければ）==よかった==です。',
   aids:[
    {ja:'もっと勉強[べんきょう]すればよかった',meaning:'seharusnya belajar lebih giat'},
    {ja:'早[はや]く寝[ね]ればよかった',meaning:'seharusnya tidur lebih cepat'},
    {ja:'持[も]って来[く]ればよかった',meaning:'seharusnya bawa'},
    {ja:'買[か]わなければよかった',meaning:'seharusnya tidak beli'},
    {ja:'食[た]べすぎなければよかった',meaning:'seharusnya tidak makan kebanyakan'},
   ],
   placeholder:'Tulis ungkapan penyesalanmu di sini…',
   rubric:[
    'Memilih kutub yang tepat: V-ばよかった (dulu tidak dilakukan) atau V-なければよかった (dulu telanjur dilakukan).',
    'Tidak tertukar dengan rasa lega V-てよかった.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Nyesel tak lakukan',value:'V-==ばよかった== (行[い]けばよかった)',isJa:true},
    {key:'Nyesel telanjur',value:'V-==なければよかった== (買[か]わなければ)',isJa:true},
    {key:'Lawan rasa lega',value:'V-==てよかった== (untung sudah…)',isJa:true},
    {key:'Gumaman akrab',value:'〜ばよかった==なあ==',isJa:true},
   ],
   exceptionTitle:'Selalu balik dari faktanya!',
   exceptionBody:'Tidak melakukan → **V-ばよかった**. Sudah telanjur melakukan → **V-なければよかった**. Lega karena sudah terjadi → **V-てよかった**.',
   reminder:{ja:'もっと早[はや]く==出発[しゅっぱつ]すればよかった==です。',translation:'Seharusnya saya berangkat lebih awal.'},
   relatedTitle:'Keluarga pengandaian & perasaan',
   related:[
    {ja:'〜ば',meaning:'syarat logis'},
    {ja:'〜てよかった',meaning:'untung sudah… (lega)'},
    {ja:'〜といい',meaning:'semoga… (harapan)'},
   ],
  },
  practiceLead:'Balik kutub fakta lampau ke V-ばよかった (tak dilakukan) atau V-なければよかった (telanjur dilakukan), dan bedakan tegas dari rasa lega V-てよかった.',
 },

 G054:{
  id:'G054',
  strandLabel:'Perasaan & Persepsi · Harapan Baik (といい)',
  meaning:{
   heading:'Menyampaikan harapan hangat agar hasil yang baik terwujud.',
   lead:'Mau mendoakan teman **“Semoga besok cerah ya!”** atau berharap untuk diri sendiri **“Mudah-mudahan akhir pekan ini jalanan tidak macet…”**? Pakai ==V biasa + といい==! Rahasia keluwesan penutur asli ada di ujung kalimatnya: ==といいですね== untuk mendoakan **orang lain**, sedangkan ==といいんですが / といいなあ== untuk harapan **dirimu sendiri**!',
   beforeAfter:{
    beforeLabel:'Prediksi netral biasa',
    beforeText:'今度[こんど]の週末[しゅうまつ]は、道[みち]があまり混[こ]みません。',
    beforeIsJapanese:true,
    beforeSub:'Akhir pekan ini jalanan tidak terlalu macet.',
    afterLabel:'Menyampaikan harapan pribadi (といいんですが)',
    afterJa:'今度[こんど]の週末[しゅうまつ]は、道[みち]があまり==混[こ]まないといいんですが==。',
    afterSub:'Semoga akhir pekan ini jalanan tidak terlalu macet ya…',
   },
   breakdownTitle:'Bedah peran kalimat · V biasa (non-lampau) + といい (ですね / んですが)',
   tokens:[
    {ja:'今度[こんど]の週末[しゅうまつ]は',role:'Waktu harapan',literal:'akhir pekan nanti'},
    {ja:'道[みち]があまり混[こ]まない',role:'Harapan (bentuk biasa)',literal:'jalanan tidak terlalu macet'},
    {ja:'==といいんですが==',role:'Harapan pribadi rendah hati',literal:'alangkah baiknya kalau…',focus:true},
   ],
   contextSignals:['〜といいですね (untuk orang lain)','〜といいんですが (untuk diri sendiri)','〜といいなあ (gumaman akrab)','晴[は]れるといい / 合格[ごうかく]するといい'],
  },
  formation:{
   heading:'Gunakan bentuk biasa non-lampau sebelum といい.',
   lead:'Jangan pernah memakai bentuk ます sebelum ==といい== (`晴[は]れますといい` × → **晴[は]れるといい** ✓)! Untuk harapan negatif (“semoga tidak…”), pakai **V-ない + といい** (`降[ふ]らないといい`). Pilih ujungnya dengan peka: **〜といいですね** (untuk lawan bicara/umum) vs **〜といいんですが** (sopan rendah hati untuk harapan pribadi).',
   chainTitle:'Bentuk biasa non-lampau + といい + (ですね / んですが / なあ)',
   chainKind:'formula',
   steps:[
    {form:'Bentuk biasa non-lampau',label:'晴[は]れる · 混[こ]まない · 良[よ]くなる'},
    {form:'＋ ==といい==',label:'“alangkah baiknya kalau…”'},
    {form:'==ですね / んですが / なあ==',label:'Orang lain / Diri sendiri / Akrab',focus:true},
   ],
   tables:[
    {
     heading:'Memilih akhiran 〜といい agar terdengar seperti penutur asli',
     headers:['Target harapan','Akhiran tepat','Contoh kalimat','Nuansa'],
     rows:[
      {
       cells:['Mendoakan orang lain / umum','==〜といいですね==','明日[あした]の試合[しあい]、==勝[か]てるといいですね==。','Hangat & simpatik (“Semoga menang ya!”)'],
       jaCols:[1,2],
       badge:{text:'Untuk orang lain',tone:'mint'},
      },
      {
       cells:['Harapan pribadi (sopan)','==〜といいんですが==','来月[らいげつ]の試験[しけん]に==合格[ごうかく]できるといいんですが==。','Rendah hati & tidak memaksa'],
       jaCols:[1,2],
       badge:{text:'Untuk diri sendiri',tone:'sky'},
      },
      {
       cells:['Gumaman / teman akrab','==〜といいなあ==','今年[ことし]の冬[ふゆ]は雪[ゆき]が==降[ふ]るといいなあ==。','Santai, seperti berangan-angan'],
       jaCols:[1,2],
       badge:{text:'Akrab',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Nuansa sosial penting:** Hindari memakai **〜といいですね** untuk harapan pribadi yang cuma menyangkut dirimu sendiri (mis. “Semoga gajiku naik ya!”) karena `ですね` terdengar aneh seolah mengharap orang lain ikut mengiyakan. Ganti menjadi **〜といいんですが** atau **〜といいなあ**!',
   qa:[
    {speaker:'A',ja:'週末[しゅうまつ]、家族[かぞく]でピクニックに行[い]く予定[よてい]なんです。',translation:'Akhir pekan ini kami berencana piknik sekeluarga.'},
    {speaker:'B',ja:'わあ、楽[たの]しみですね。いい天気[てんき]に==なるといいですね==！',translation:'Wah, asyik ya! Semoga cuacanya bagus ya!'},
   ],
  },
  examples:{
   heading:'Salah satu ungkapan paling hangat dalam pergaulan Jepang—dari doa kesembuhan hingga harapan ujian.',
   lead:'Perhatikan bahwa **〜といい** juga bisa memakai kata sifat (`安[やす]いといい`, `元気[げんき]だといい`), tetapi paling sering dengan **V辞書形[じしょけい]** dan **V-ない**.',
   sentence:{
    label:'Kalimat · Harapan pribadi untuk perjalanan akhir pekan',
    ja:'今度[こんど]の週末[しゅうまつ]は、道[みち]があまり==混[こ]まないといいんですが==。',
    translation:'Semoga akhir pekan ini jalanan tidak terlalu macet ya…',
    note:'混[こ]まない (V-ない biasa) + といいんですが (harapan pribadi sopan).',
   },
   dialogue:{
    label:'Percakapan · Menjenguk rekan kerja yang sedang sakit',
    turns:[
     {speaker:'A',ja:'風邪[かぜ]の具合[ぐあい]、いかがですか。',translation:'Bagaimana kondisi flu Anda?'},
     {speaker:'B',ja:'だいぶ楽[らく]になりました。明日[あした]までに熱[ねつ]が==下[さ]がるといいんですが==。',translation:'Sudah jauh lebih mendingan. Semoga besok demamnya sudah turun…'},
     {speaker:'A',ja:'お大事[だいじ]に。早[はや]く==良[よ]くなるといいですね==。',translation:'Semoga lekas sembuh. Mudah-mudahan cepat pulih ya.'},
    ],
    note:'Lihat kontras langsung dalam satu dialog: B pakai `といいんですが` (diri sendiri), A membalas `といいですね` (mendoakan B)!',
   },
   reading:{
    label:'Bacaan singkat · Menjelang pengumuman hasil JLPT',
    ja:'明日[あした]はJLPTの結果[けっか]発表[はっぴょう]の日[ひ]です。たくさん勉強[べんきょう]したので、N4に==合格[ごうかく]しているといいんですが==。一緒[いっしょ]に勉強[べんきょう]したクラスメイトも、みんな==受[う]かるといいなあ==と思[おも]っています。',
    translation:'Besok adalah hari pengumuman hasil JLPT. Karena sudah belajar keras, semoga saya lulus N4. Saya juga berharap teman-teman sekelas yang belajar bersama semuanya lulus.',
    note:'合格[ごうかく]しているといいんですが mengekspresikan harap-harap cemas untuk hasil yang sudah ditentukan.',
   },
   comparison:{
    heading:'Perbandingan · 〜といいですね vs 〜といいんですが vs 〜ばよかった',
    columns:[
     {label:'〜といいですね',tone:'mint'},
     {label:'〜といいんですが',tone:'sky'},
     {label:'〜ばよかった',tone:'sand'},
    ],
    rows:[
     {aspect:'Arah waktu',cells:['**Harapan ke depan** (untuk orang lain)','**Harapan ke depan** (untuk diri sendiri)','**Penyesalan masa lalu**']},
     {aspect:'Contoh',ja:true,cells:['早[はや]く==治[なお]るといいですね==。','試験[しけん]に==受[う]かるといいんですが==。','もっと==勉強[べんきょう]すればよかった==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Wajib bentuk biasa sebelum といい, bukan ます!',
     wrong:'明日[あした]の運動会[うんどうかい]、晴[は]れますといいですね。',
     right:'明日[あした]の運動会[うんどうかい]、==晴[は]れるといいですね==。',
     reason:'Sebelum といい wajib memakai **bentuk biasa** (`晴[は]れる`, `降[ふ]らない`), bukan bentuk sopan `晴[は]れます`.',
    },
    {
     kind:'boundary',
     badge:'Gunakan といいんですが untuk harapan pribadi',
     wrong:'私[わたし]のスピーチがうまくいくといいですね。',
     right:'私[わたし]のスピーチが==うまくいくといいんですが==。',
     reason:'Untuk harapan pribadi yang hanya menyangkut dirimu sendiri, pakailah **といいんですが** (sopan) atau **といいなあ** (santai).',
    },
   ],
  },
  writing:{
   heading:'Tulis satu harapan untuk dirimu sendiri (といいんですが) atau doa hangat untuk temanmu (といいですね).',
   prompt:'Tulis 1–2 kalimat memakai V biasa + といいんですが / といいですね.',
   starter:'（waktu / acara）、（V biasa / V-ない）==といいんですが / といいですね==。',
   aids:[
    {ja:'晴[は]れるといいですね',meaning:'semoga cerah ya'},
    {ja:'合格[ごうかく]するといいんですが',meaning:'semoga saya lulus…'},
    {ja:'早[はや]く良[よ]くなるといいですね',meaning:'semoga cepat sembuh ya'},
    {ja:'雨[あめ]が降[ふ]らないといいんですが',meaning:'semoga tidak hujan…'},
    {ja:'うまくいくといいなあ',meaning:'semoga lancar ya'},
   ],
   placeholder:'Tulis harapan baikmu di sini…',
   rubric:[
    'Menggunakan bentuk biasa non-lampau sebelum といい (bukan bentuk ます).',
    'Memilih といいですね (untuk orang lain) atau といいんですが / といいなあ (untuk diri sendiri) dengan tepat.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Bentuk depan',value:'V biasa (Vる / Vない) + ==といい==',isJa:true},
    {key:'Untuk orang lain',value:'〜==といいですね== (hangat)',isJa:true},
    {key:'Untuk diri sendiri',value:'〜==といいんですが== (rendah hati)',isJa:true},
    {key:'Gumaman akrab',value:'〜==といいなあ==',isJa:true},
   ],
   exceptionTitle:'Cek target harapanmu!',
   exceptionBody:'Selalu bentuk biasa sebelum **といい**. Doakan orang lain → **といいですね**; harapkan untuk diri sendiri → **といいんですが / といいなあ**.',
   reminder:{ja:'明日[あした]、いい天気[てんき]に==なるといいですね==。',translation:'Semoga besok cuacanya cerah ya.'},
   relatedTitle:'Keluarga harapan & perasaan',
   related:[
    {ja:'〜ばよかった',meaning:'seandainya dulu… (sesal)'},
    {ja:'〜てよかった',meaning:'untung sudah… (lega)'},
    {ja:'〜たい',meaning:'ingin melakukan'},
   ],
  },
  practiceLead:'Gunakan bentuk biasa sebelum といい, dan bedakan といいですね (untuk orang lain) dari といいんですが / といいなあ (untuk harapan pribadi).',
 },

 G055:{
  id:'G055',
  strandLabel:'Interaksi & Kesopanan · Tidak Keberatan / Izin (てもかまわない)',
  meaning:{
   heading:'Menyatakan tidak keberatan atau memberi izin secara tenang dan sopan.',
   lead:'Secara harfiah, ==〜てもかまわない== (**〜てもかまいません**) berarti **“tidak mengapa / saya tidak keberatan meskipun …”**. Fungsinya sekeluarga dengan **〜てもいい**, tetapi terdengar **lebih tenang, dewasa, dan resmi**—cocok untuk staf memberi izin ke pengunjung atau menjelaskan aturan yang fleksibel.',
   beforeAfter:{
    beforeLabel:'Izin santai / umum (てもいいです)',
    beforeText:'受付[うけつけ]の電話[でんわ]を使[つか]ってもいいです。',
    beforeIsJapanese:true,
    beforeSub:'Boleh memakai telepon resepsionis.',
    afterLabel:'Izin tenang & resmi (てもかまいません)',
    afterJa:'必要[ひつよう]なら、受付[うけつけ]の電話[でんわ]を==使[つか]ってもかまいません==。',
    afterSub:'Jika perlu, tidak masalah bila memakai telepon resepsionis.',
   },
   breakdownTitle:'Bedah peran kalimat · (V-て / い-くて / な・Nで) + もかまいません',
   tokens:[
    {ja:'必要[ひつよう]なら',role:'Kondisi',literal:'jika perlu'},
    {ja:'受付[うけつけ]の電話[でんわ]を使[つか]っ',role:'Tindakan yang diizinkan (V-て)',literal:'memakai telepon resepsionis'},
    {ja:'==てもかまいません==',role:'Tidak keberatan / diizinkan',literal:'meski begitu tidak apa-apa',focus:true},
   ],
   contextSignals:['〜てもかまいません','〜なくてもかまいません (tidak pun tak apa)','〜でもかまいません (N / な-adj)','必要[ひつよう]なら〜てもかまいません'],
  },
  formation:{
   heading:'Gunakan pola ～ても atau ～でも, lalu tutup dengan かまいません.',
   lead:'Karena intinya adalah **〜ても** + **かまわない** (“tidak peduli / tidak keberatan”), sambungannya 100% sama dengan G049: **V-て/で + **==もかまいません==, **V-ない (い→く) + **==てもかまいません== (“tidak melakukan pun tak masalah”), **sifat い (い→く) + **==てもかまいません==, dan **sifat な / nomina + **==でもかまいません==.',
   chainTitle:'Bentuk 〜ても / 〜でも + かまいません',
   chainKind:'formula',
   steps:[
    {form:'V-て / V-なくて',label:'使[つか]って · 書[か]かなくて'},
    {form:'Sifat い-くて / な・Nで',label:'少[すこ]し遅[おそ]くて · 鉛筆[えんぴつ]で'},
    {form:'==＋ もかまいません==',label:'使[つか]ってもかまいません · 鉛筆[えんぴつ]でもかまいません',focus:true},
   ],
   tables:[
    {
     heading:'Ragam pemakaian 〜てもかまいません',
     headers:['Bentuk','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Memberi izin (V-ても)','メモを==取[と]ってもかまいません==。','Anda boleh mencatat (tidak masalah).'],
       jaCols:[1],
       badge:{text:'Izin tenang',tone:'mint'},
      },
      {
       cells:['Boleh dilewatkan (V-なくても)','名前[なまえ]は==書[か]かなくてもかまいません==。','Tidak menulis nama pun tidak masalah.'],
       jaCols:[1],
       badge:{text:'Opsional',tone:'sky'},
      },
      {
       cells:['Opsi benda (N＋でも)','ボールペンでも==鉛筆[えんぴつ]でもかまいません==。','Pulpen maupun pensil sama-sama boleh.'],
       jaCols:[1],
      },
     ],
    },
   ],
   constraintNote:'**Batas kesopanan penting:** **Jangan memberi izin kepada atasan dengan 〜てもかまいません** karena “saya tidak keberatan” bernada menilai dari atas! Hindari pula bertanya izin ke atasan dengan `〜てもかまいませんか`—pakailah **〜てもよろしいでしょうか** atau **〜てもいいですか**.',
   qa:[
    {speaker:'A',ja:'このアンケート、ペンじゃなくて鉛筆[えんぴつ]で書[か]いてもいいですか。',translation:'Kuesioner ini apakah boleh diisi pakai pensil, bukan pulpen?'},
    {speaker:'B',ja:'はい、==鉛筆[えんぴつ]でもかまいません==よ。',translation:'Iya, pakai pensil pun tidak masalah kok.'},
   ],
  },
  examples:{
   heading:'Sangat rapi untuk penjelasan staf, ketentuan formulir, dan memberi kelonggaran tanpa kesan menggampangkan.',
   lead:'Perhatikan perbedaan antara **〜てもかまいません** (“melakukan pun boleh”) dan **〜なくてもかまいません** (“tidak melakukan pun tak apa”).',
   sentence:{
    label:'Kalimat · Izin penggunaan fasilitas kantor',
    ja:'必要[ひつよう]なら、受付[うけつけ]の電話[でんわ]を==使[つか]ってもかまいません==。',
    translation:'Jika diperlukan, tidak masalah memakai telepon di meja resepsionis.',
    note:'使[つか]う → 使[つか]って + もかまいません.',
   },
   dialogue:{
    label:'Percakapan · Penjelasan guru soal tugas esai',
    turns:[
     {speaker:'A',ja:'先生[せんせい]、レポートは手書[てが]きじゃないとだめですか。',translation:'Sensei, laporannya apakah harus tulis tangan?'},
     {speaker:'B',ja:'いいえ、パソコンで==作[つく]ってもかまいません==よ。読[よ]みやすければ大丈夫[だいじょうぶ]です。',translation:'Tidak, dibuat dengan komputer pun tidak masalah kok. Asal mudah dibaca, oke.'},
    ],
    note:'Guru memberi kelonggaran aturan dengan tenang memakai 作[つく]ってもかまいません.',
   },
   reading:{
    label:'Bacaan singkat · Petunjuk pengisian formulir survei',
    ja:'本日[ほんじつ]のイベントにご参加[さんか]いただき、ありがとうございます。お帰[かえ]りの前[まえ]にアンケートにご協力[きょうりょく]ください。なお、お名前[なまえ]は==書[か]かなくてもかまいません==。また、感想[かんそう]は==短[みじか]くてもかまいません==ので、率直[そっちょく]なご意見[いけん]をお聞[き]かせください。',
    translation:'Terima kasih telah berpartisipasi dalam acara hari ini. Sebelum pulang, mohon bantuannya mengisi kuesioner. Sebagai catatan, nama tidak ditulis pun tidak masalah. Selain itu, kesannya singkat pun tidak apa-apa, jadi silakan sampaikan pendapat jujur Anda.',
    note:'書[か]かなくてもかまいません (opsional) dan 短[みじか]くてもかまいません (kata sifat い).',
   },
   comparison:{
    heading:'Perbandingan · 〜てもかまいません vs 〜てもいいです vs 〜てもよろしいでしょうか',
    columns:[
     {label:'〜てもかまいません',tone:'mint'},
     {label:'〜てもいいです',tone:'sky'},
     {label:'〜てもよろしいでしょうか',tone:'sand'},
    ],
    rows:[
     {aspect:'Fungsi utama',cells:['**Memberi izin / melonggarkan** secara tenang','**Umum** (meminta & memberi izin harian)','**Meminta izin sangat sopan** ke atasan/tamu']},
     {aspect:'Dipakai ke atasan?',cells:['**Jangan!** (terkesan menilai dari atas)','Aman untuk bertanya (`いいですか`)','**Sangat ideal!**']},
     {aspect:'Contoh',ja:true,cells:['休[やす]んで==もかまいません==。','ここに座[すわ]って==もいいですか==。','質問[しつもん]して==もよろしいでしょうか==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Bedakan 〜ても (boleh lakukan) vs 〜なくても (boleh lewati)',
     wrong:'時間[じかん]がなければ、今日[きょう]は出[だ]してもかまいません（maksudnya boleh tidak dikumpulkan）。',
     right:'時間[じかん]がなければ、今日[きょう]は==出[だ]さなくてもかまいません==。',
     reason:'Untuk mengatakan “tidak perlu mengumpulkan hari ini”, gunakan bentuk negatif **出[だ]さなくてもかまいません**.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai 〜てもかまいませんか untuk minta izin ke atasan',
     wrong:'社長[しゃちょう]、明日[あした]休[やす]んでもかまいませんか。',
     right:'社長[しゃちょう]、明日[あした]==お休[やす]みをいただいてもよろしいでしょうか==。',
     reason:'Meminta izin ke atasan dengan 〜てもかまいませんか terdengar kaku dan kurang merendah; gunakan **〜てもよろしいでしょうか**.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu aturan fleksibel atau kelonggaran yang kamu izinkan memakai 〜てもかまいません / 〜なくてもかまいません.',
   prompt:'Tulis 1–2 kalimat dalam konteks panitia acara, guru, atau pemilik ruangan.',
   starter:'（kondisi）なら、（V-て / V-なくて / Nで）==もかまいません==。',
   aids:[
    {ja:'使[つか]ってもかまいません',meaning:'boleh memakai'},
    {ja:'書[か]かなくてもかまいません',meaning:'tidak menulis pun tidak apa-apa'},
    {ja:'鉛筆[えんぴつ]でもかまいません',meaning:'pakai pensil pun boleh'},
    {ja:'短[みじか]くてもかまいません',meaning:'singkat pun tidak masalah'},
    {ja:'休[やす]んでもかまいません',meaning:'boleh beristirahat'},
   ],
   placeholder:'Tulis kelonggaran / izin dengan 〜てもかまいません di sini…',
   rubric:[
    'Menggunakan bentuk て / なくて / くても / でも + かまいません dengan tepat.',
    'Membedakan izin melakukan (ても) dari izin melewatkan (なくても) serta tidak diarahkan ke atasan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Izin (+)',value:'V-て / V-で + ==もかまいません==',isJa:true},
    {key:'Opsional (−)',value:'V-==なくてもかまいません==',isJa:true},
    {key:'Sifat / N',value:'い→==くても== · な/N + ==でもかまいません==',isJa:true},
    {key:'Register',value:'Tenang & Sedikit resmi (panitia/guru)'},
   ],
   exceptionTitle:'Jangan dipakai ke atasan!',
   exceptionBody:'Hindari memberi maupun meminta izin ke atasan dengan **かまいません**. Untuk meminta izin hormat, gunakan **〜てもよろしいでしょうか**.',
   reminder:{ja:'写真[しゃしん]を==撮[と]ってもかまいません==が、フラッシュはご遠慮[えんりょ]ください。',translation:'Boleh mengambil foto, namun mohon tidak menggunakan lampu kilat.'},
   relatedTitle:'Keluarga izin & aturan',
   related:[
    {ja:'〜てもいい',meaning:'boleh (umum)'},
    {ja:'〜なくてもいい',meaning:'tidak wajib'},
    {ja:'〜てはいけない',meaning:'dilarang'},
   ],
  },
  practiceLead:'Gunakan sambungan 〜ても/〜なくても/〜でも + かまいません dengan benar, dan perhatikan etika sosial agar tidak mengarahkannya kepada atasan.',
 },
};
