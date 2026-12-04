export default {
 G014:{
  id:'G014',
  strandLabel:'Bentuk Kata Kerja & Sintaksis · Bentuk Potensial (可能形)',
  meaning:{
   heading:'Menyatakan kemampuan diri atau kemungkinan yang terbuka karena keadaan.',
   lead:'Di percakapan sehari-hari, penutur Jepang lebih sering mengubah kata kerjanya langsung ke ==可能形[かのうけい]== (bentuk potensial) daripada memakai 〜ことができる yang lebih panjang! Selain keterampilan pribadi (**日本語[にほんご]が話[はな]せる** = bisa bicara Jepang), bentuk ini juga menyatakan kesempatan atau fasilitas (**ここで買[か]える** = bisa dibeli di sini).',
   beforeAfter:{
    beforeLabel:'Aksi biasa (bentuk kamus)',
    beforeText:'日本語[にほんご]を話[はな]します。',
    beforeIsJapanese:true,
    beforeSub:'Saya berbicara bahasa Jepang.',
    afterLabel:'Menyatakan bisa (可能形 + が)',
    afterJa:'日本語[にほんご]が==話[はな]せます==。',
    afterSub:'Saya bisa berbicara bahasa Jepang.',
   },
   breakdownTitle:'Bedah peran kalimat · objek を berubah jadi が + bentuk potensial',
   tokens:[
    {ja:'私[わたし]は',role:'Topik',literal:'saya'},
    {ja:'日本語[にほんご]が',role:'Objek kemampuan (を → が)',literal:'bahasa Jepang'},
    {ja:'==話[はな]せます==',role:'Bentuk potensial (話[はな]す → 話[はな]せる)',literal:'bisa berbicara',focus:true},
   ],
   contextSignals:['〜が話[はな]せる / 読[よ]める','ここで〜できる','まだ〜られない (belum bisa)'],
  },
  formation:{
   heading:'Ubah akhiran kata kerja menjadi baris え＋る atau ～られる.',
   lead:'Setelah berubah menjadi bentuk potensial, **semua kata kerja berkonjugasi seperti verba Grup 2** (話[はな]せる → 話[はな]せます・話[はな]せない・話[はな]せた). Perhatikan dua verba tak beraturan: **する →** ==できる== dan **来[く]る →** ==来[こ]られる==!',
   chainTitle:'Konjugasi cepat Grup 1 (baris う → baris え + る)',
   chainKind:'transform',
   steps:[
    {form:'使[つか]う / 読[よ]む',label:'Bentuk kamus (u / mu)'},
    {form:'使[つか]え / 読[よ]め',label:'Geser ke baris え (e / me)'},
    {form:'==使[つか]える / 読[よ]める==',label:'Tambah る → bisa pakai / baca',focus:true},
   ],
   tables:[
    {
     heading:'Tabel konjugasi lengkap 可能形[かのうけい] (Grup 1, 2, 3)',
     headers:['Grup','Aturan','Contoh perubahan','Sopan (ます)'],
     rows:[
      {
       cells:['Grup 1','Baris う → baris え + ==る==','使[つか]う → ==使[つか]える== · 書[か]く → ==書[か]ける==','使[つか]えます · 書[か]けます'],
       jaCols:[2,3],
       badge:{text:'u → e + る',tone:'mint'},
      },
      {
       cells:['Grup 2','Buang る + ==られる==','食[た]べる → ==食[た]べられる== · 見[み]る → ==見[み]られる==','食[た]べられます · 見[み]られます'],
       jaCols:[2,3],
      },
      {
       cells:['Grup 3 (khusus)','Hafal langsung','する → ==できる== · 来[く]る → ==来[こ]られる==','できます · 来[こ]られます'],
       jaCols:[2,3],
       badge:{text:'Tak beraturan',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** (1) Objek langsung yang tadinya memakai **を** umumnya berganti menjadi **が** (`漢字[かんじ]が書[か]けます`). (2) Di Grup 2 dan 来[く]る, bentuk **られる** sama persis dengan bentuk pasif—baca konteks dan partikelnya! (Di percakapan santai orang sering menyingkat 食[た]べられる → 食[た]べれる, tetapi untuk JLPT dan tulisan resmi selalu pakai **られる**.)',
   qa:[
    {speaker:'A',ja:'辛[から]い料理[りょうり]は==食[た]べられますか==。',translation:'Apakah kamu bisa makan masakan pedas?'},
    {speaker:'B',ja:'はい、少[すこ]しなら==食[た]べられます==よ。',translation:'Iya, kalau sedikit saya bisa makan kok.'},
   ],
  },
  examples:{
   heading:'Sangat ringkas untuk menanyakan keterampilan, fasilitas tempat, dan keterjangkauan.',
   lead:'Perhatikan bagaimana partikel **が** secara alami menggantikan **を** di depan kata kerja potensial.',
   sentence:{
    label:'Kalimat · Kemampuan alat / fasilitas',
    ja:'このタブレットで日本語[にほんご]が==入力[にゅうりょく]できます==。',
    translation:'Dengan tablet ini bisa mengetik bahasa Jepang.',
    note:'入力[にゅうりょく]する (Grup 3) berubah menjadi 入力[にゅうりょく]できる (sopan: 入力[にゅうりょく]できます).',
   },
   dialogue:{
    label:'Percakapan · Di meja informasi perpustakaan',
    turns:[
     {speaker:'A',ja:'すみません、ここで本[ほん]のコピーが==取[と]れますか==。',translation:'Permisi, apakah di sini bisa fotokopi buku?'},
     {speaker:'B',ja:'はい、二階[にかい]のコピー機[き]で==取[と]れます==よ。',translation:'Iya, bisa fotokopi di mesin lantai dua.'},
    ],
    note:'取[と]る (Grup 1) → 取[と]れる menyatakan fasilitas/kesempatan yang tersedia di tempat itu.',
   },
   reading:{
    label:'Bacaan singkat · Kafe kerja favorit Rina',
    ja:'駅[えき]の近[ちか]くに新[あたら]しいカフェができました。静[しず]かで席[せき]も広[ひろ]いので、パソコンでゆっくり==仕事[しごと]ができます==。Wi-Fiも無料[むりょう]で==使[つか]えます==し、おいしい紅茶[こうちゃ]も==飲[の]めます==。',
    translation:'Di dekat stasiun baru buka kafe baru. Karena tenang dan tempat duduknya luas, saya bisa bekerja santai dengan laptop. Wi-Fi juga bisa dipakai gratis, dan saya juga bisa minum teh hitam yang enak.',
    note:'仕事[しごと]ができる (Grup 3), 使[つか]える dan 飲[の]める (Grup 1) semuanya menggambarkan fasilitas kafe.',
   },
   comparison:{
    heading:'Perbandingan · 可能形[かのうけい] vs 〜ことができる',
    columns:[
     {label:'可能形[かのうけい] (話[はな]せる)',tone:'mint'},
     {label:'〜ことができる (話[はな]すことができる)',tone:'sky'},
    ],
    rows:[
     {aspect:'Gaya bahasa',cells:['**Ringkas & alami** di percakapan sehari-hari','Sedikit lebih **rapi / formal / tertulis**']},
     {aspect:'Partikel objek',cells:['Umumnya **`N が`** (日本語[にほんご]が話[はな]せる)','Umumnya **`N を`** (日本語[にほんご]を話[はな]すことができる)']},
     {aspect:'Contoh',ja:true,cells:['漢字[かんじ]が==読[よ]めます==。','漢字[かんじ]を==読[よ]むことができます==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai られる untuk Grup 1',
     wrong:'このアプリは無料[むりょう]で使[つか]わられます。',
     right:'このアプリは無料[むりょう]で==使[つか]えます==。',
     reason:'使[つか]う adalah Grup 1: cukup geser `u → e + る` menjadi **使[つか]える** (sopan: 使[つか]えます), bukan 使[つか]わられる.',
    },
    {
     kind:'boundary',
     badge:'Hati-hati beda potensial vs pasif di Grup 2',
     wrong:'弟[おとうと]にケーキを食[た]べられました。(bukan potensial!)',
     right:'私[わたし]はケーキが==食[た]べられます==。(potensial)',
     reason:'Grup 2 memakai **られる** untuk potensial sekaligus pasif. Kehadiran pelaku **〜に** + objek **を** menandakan **pasif**, sedangkan **〜が + られる** menandakan **potensial**.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan dua hal yang bisa kamu lakukan atau fasilitas di tempat favoritmu.',
   prompt:'Tulis 1–2 kalimat memakai bentuk potensial (mis. 話[はな]せる, 読[よ]める, 作[つく]れる, 使[つか]える) dengan partikel が.',
   starter:'私[わたし]は（objek）が（可能形[かのうけい]）ます。',
   aids:[
    {ja:'話[はな]せます',meaning:'bisa bicara'},
    {ja:'作[つく]れます',meaning:'bisa membuat'},
    {ja:'使[つか]えます',meaning:'bisa memakai'},
    {ja:'食[た]べられます',meaning:'bisa makan'},
    {ja:'入力[にゅうりょく]できます',meaning:'bisa mengetik'},
   ],
   placeholder:'Tulis hal yang bisa kamu lakukan di sini…',
   rubric:[
    'Mengubah Grup 1 ke baris え+る, Grup 2 ke られる, dan する→できる dengan benar.',
    'Menggunakan partikel が untuk objek kemampuan bila sesuai.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Grup 1',value:'Baris う → え + ==る== (使[つか]える)',isJa:true},
    {key:'Grup 2',value:'Buang る + ==られる== (見[み]られる)',isJa:true},
    {key:'Grup 3',value:'する→==できる== · 来[く]る→==来[こ]られる==',isJa:true},
    {key:'Objek',value:'N を → N ==が== + 可能形[かのうけい]',isJa:true},
   ],
   exceptionTitle:'Semua jadi Grup 2!',
   exceptionBody:'Begitu menjadi bentuk potensial, seluruh verba berkonjugasi seperti Grup 2 (**話[はな]せない**, **話[はな]せた**). Ingat juga **分[わ]かる** tidak punya bentuk potensial.',
   reminder:{ja:'この店[みせ]ではカードが==使[つか]えます==。',translation:'Di toko ini kartu bisa digunakan.'},
   relatedTitle:'Keluarga pola kemampuan',
   related:[
    {ja:'〜ことができる',meaning:'bisa (lebih formal)'},
    {ja:'〜が見[み]える',meaning:'tampak alami'},
    {ja:'〜が聞[き]こえる',meaning:'terdengar alami'},
   ],
  },
  practiceLead:'Konjugasikan verba ke bentuk potensial sesuai golongannya, perhatikan partikel が, dan bedakan potensial dari bentuk pasif pada verba Grup 2.',
 },

 G015:{
  id:'G015',
  strandLabel:'Kemampuan, Rencana & Niat · Kemampuan & Kesempatan (ことができる)',
  meaning:{
   heading:'Menyatakan keterampilan atau kesempatan yang tersedia dengan bentuk rapi.',
   lead:'Selain bentuk potensial, kamu bisa menempelkan ==ことができる== langsung pada **bentuk kamus** kata kerja apa pun! Kelebihannya: **tidak perlu mengubah konjugasi verbanya** sama sekali, cocok untuk kalimat sopan, pengumuman tertulis, dan verba panjang.',
   beforeAfter:{
    beforeLabel:'Aksi biasa',
    beforeText:'日本語[にほんご]で説明[せつめい]します。',
    beforeIsJapanese:true,
    beforeSub:'Saya menjelaskan dalam bahasa Jepang.',
    afterLabel:'Menyatakan kemampuan / kesempatan (ことができる)',
    afterJa:'私[わたし]は日本語[にほんご]で==説明[せつめい]することができます==。',
    afterSub:'Saya bisa menjelaskan dalam bahasa Jepang.',
   },
   breakdownTitle:'Bedah peran kalimat · V kamus + ことができる',
   tokens:[
    {ja:'私[わたし]は',role:'Topik',literal:'saya'},
    {ja:'日本語[にほんご]で説明[せつめい]する',role:'Aksi (V kamus utuh)',literal:'menjelaskan dgn bhs Jepang'},
    {ja:'==ことができます==',role:'“Bisa / memungkinkan”',literal:'hal itu bisa dilakukan',focus:true},
   ],
   contextSignals:['ここで〜ことができる','〜することができません','予約[よやく]すれば〜ことができる'],
  },
  formation:{
   heading:'Tempelkan ことができる langsung ke bentuk kamus kata kerja.',
   lead:'Aturannya 100% seragam untuk Grup 1, 2, maupun 3: cukup ambil **bentuk kamus** lalu tambahkan ==ことができます== (positif) atau ==ことができません== (negatif). Objek di depan kata kerja tetap memakai partikel aslinya (**を**).',
   chainTitle:'Formula seragam V kamus + ことができる',
   chainKind:'formula',
   steps:[
    {form:'V 辞書形[じしょけい]',label:'泳[およ]ぐ · 予約[よやく]する · 借[か]りる'},
    {form:'＋ こと',label:'Mengubah aksi jadi nomina'},
    {form:'==ができます / できません==',label:'Bisa / tidak bisa dilakukan',focus:true},
   ],
   tables:[
    {
     heading:'Dua fungsi utama 〜ことができる',
     headers:['Fungsi','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Keterampilan pribadi','兄[あに]はピアノを==弾[ひ]くことができます==。','Kakak laki-laki saya bisa bermain piano.'],
       jaCols:[1],
       badge:{text:'Keterampilan',tone:'mint'},
      },
      {
       cells:['Kesempatan / fasilitas','オンラインで切符[きっぷ]を==買[か]うことができます==。','Tiket bisa dibeli secara daring.'],
       jaCols:[1],
       badge:{text:'Fasilitas',tone:'sky'},
      },
      {
       cells:['Tidak tersedia / mustahil','パスワードがないと==入[はい]ることができません==。','Tanpa kata sandi, tidak bisa masuk.'],
       jaCols:[1],
       badge:{text:'Negatif',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Bedakan **〜ことができません** (**tidak bisa** karena alat/kondisi tidak tersedia) dari **〜てはいけません** (**dilarang** oleh aturan)! Misalnya “Tidak bisa memakai printer karena rusak” = **使[つか]うことができません**.',
   qa:[
    {speaker:'A',ja:'この図書館[としょかん]では何冊[なんさつ]まで==借[か]りることができますか==。',translation:'Di perpustakaan ini bisa meminjam maksimal berapa buku?'},
    {speaker:'B',ja:'一度[いちど]に十冊[じゅっさつ]まで==借[か]りることができます==。',translation:'Sekali pinjam bisa sampai sepuluh buku.'},
   ],
  },
  examples:{
   heading:'Paling rapi untuk pengumuman resmi, panduan penggunaan, dan wawancara.',
   lead:'Perhatikan bahwa objek di depan kata kerja tetap memakai **を** (bukan が) karena seluruh frasa `N を V` dibendakan bersama oleh **こと**.',
   sentence:{
    label:'Kalimat · Keterampilan bahasa di tempat kerja',
    ja:'私[わたし]は日本語[にほんご]で==説明[せつめい]することができます==。',
    translation:'Saya bisa menjelaskan dalam bahasa Jepang.',
    note:'説明[せつめい]する tetap dalam bentuk kamus sebelum ことができます.',
   },
   dialogue:{
    label:'Percakapan · Bertanya di loket museum',
    turns:[
     {speaker:'A',ja:'すみません、館内[かんない]で写真[しゃしん]を==撮[と]ることができますか==。',translation:'Permisi, apakah di dalam gedung boleh/bisa mengambil foto?'},
     {speaker:'B',ja:'一階[いっかい]のロビーでは==撮[と]ることができます==が、展示室[てんじしつ]ではご遠慮[えんりょ]ください。',translation:'Di lobi lantai satu bisa mengambil foto, tetapi di ruang pameran mohon tidak memotret.'},
    ],
    note:'Terdengar sopan dan rapi di layanan publik.',
   },
   reading:{
    label:'Bacaan singkat · Panduan kartu anggota baru',
    ja:'この会員[かいいん]カードがあると、いろいろ便利[べんり]なサービスを==使[つか]うことができます==。アプリから事前[じぜん]に席[せき]を==予約[よやく]することができます==し、ポイントで飲[の]み物[もの]を==交換[こうかん]することもできます==。',
    translation:'Dengan kartu anggota ini, Anda dapat menggunakan berbagai layanan praktis. Anda dapat memesan tempat duduk lebih dulu lewat aplikasi, dan juga bisa menukarkan poin dengan minuman.',
    note:'こともできます (“juga bisa…”) mengganti が dengan も untuk menambahkan fasilitas kedua.',
   },
   comparison:{
    heading:'Perbandingan · 〜ことができません vs 〜てはいけません',
    columns:[
     {label:'〜ことができません',tone:'mint'},
     {label:'〜てはいけません',tone:'sky'},
    ],
    rows:[
     {aspect:'Arti inti',cells:['**Tidak bisa** (tidak mampu / alat tidak tersedia)','**Tidak boleh / dilarang** (melanggar aturan)']},
     {aspect:'Nada bicara',cells:['Objektif, menjelaskan keterbatasan','Tegas menyatakan larangan']},
     {aspect:'Contoh',ja:true,cells:['故障中[こしょうちゅう]なので==使[つか]うことができません==。','テスト中[ちゅう]は辞書[じしょ]を==使[つか]ってはいけません==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan gabung bentuk potensial + ことができる',
     wrong:'私[わたし]は漢字[かんじ]を読[よ]めることができます。',
     right:'私[わたし]は漢字[かんじ]を==読[よ]むことができます==。',
     reason:'読[よ]める sudah berarti “bisa membaca”. Sebelum ことができる, selalu gunakan **bentuk kamus** (読[よ]む)—jangan digandakan!',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai bentuk ます sebelum こと',
     wrong:'ここでチケットを買[か]いますことができます。',
     right:'ここでチケットを==買[か]うことができます==。',
     reason:'Kata kerja sebelum こと selalu memakai **bentuk kamus biasa** (買[か]う), bukan bentuk ます.',
    },
   ],
  },
  writing:{
   heading:'Jelaskan dua hal yang bisa dilakukan di kota, kampus, atau aplikasimu.',
   prompt:'Tulis 1–2 kalimat memakai V kamus + ことができます (dan/atau ことができません).',
   starter:'（tempat / syarat）では、（objek）を（V kamus）==ことができます==。',
   aids:[
    {ja:'予約[よやく]する',meaning:'memesan'},
    {ja:'利用[りよう]する',meaning:'menggunakan (fasilitas)'},
    {ja:'借[か]りる',meaning:'meminjam'},
    {ja:'こともできます',meaning:'juga bisa'},
   ],
   placeholder:'Tulis kalimat kemampuan atau fasilitasmu di sini…',
   rubric:[
    'Menggunakan bentuk kamus biasa (bukan bentuk ます maupun potensial) sebelum ことができる.',
    'Membedakan ketidaktersediaan (ことができません) dari larangan (てはいけません).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positif',value:'V kamus + ==ことができます==',isJa:true},
    {key:'Negatif',value:'V kamus + ==ことができません==',isJa:true},
    {key:'Tambahan',value:'V kamus + ==こともできます==',isJa:true},
    {key:'Register',value:'Rapi / Formal & Tulisan'},
   ],
   exceptionTitle:'Jangan gandakan “bisa”',
   exceptionBody:'Hindari `V potensial + ことができる` (× 話[はな]せることができる). Selalu pakai **V kamus + ことができる**!',
   reminder:{ja:'ここから富士山[ふじさん]を==見[み]ることができます==。',translation:'Dari sini kita dapat melihat Gunung Fuji.'},
   relatedTitle:'Keluarga pola kemampuan',
   related:[
    {ja:'可能形[かのうけい]',meaning:'versi ringkas lisan'},
    {ja:'〜てはいけない',meaning:'larangan (tidak boleh)'},
    {ja:'〜が見[み]える',meaning:'tampak alami'},
   ],
  },
  practiceLead:'Gunakan bentuk kamus biasa (jangan bentuk potensial/ます) sebelum ことができる, dan bedakan ketidakmampuan (ことができません) dari larangan (てはいけません).',
 },

 G016:{
  id:'G016',
  strandLabel:'Perasaan & Persepsi · Tampak Alami (見える)',
  meaning:{
   heading:'Menyatakan suatu benda atau pemandangan masuk ke pandangan secara alami.',
   lead:'Begitu kamu membuka gorden kamar, laut langsung tampak di depan mata—kamu tidak perlu membeli tiket atau berusaha mencarinya! Untuk keterlihatan **spontan/alami** seperti ini, bahasa Jepang memakai ==N が見[み]える== (**見[み]えます**), bukan 見[み]られる.',
   visual:{
    mode:'perspective',
    actorRole:'Benda / Pemandangan (が)',
    actorJa:'海[うみ]の船[ふね]が',
    actorSub:'Objek yang tampak',
    actionJa:'ベランダからよく==見[み]えます==',
    actionLabel:'Masuk ke pandangan secara alami',
    targetRole:'Pengamat (tersirat)',
    targetJa:'（私[わたし]の目[め]に）',
    targetSub:'Tanpa usaha sengaja',
   },
   breakdownTitle:'Bedah peran kalimat · lokasi から + benda が + 見える',
   tokens:[
    {ja:'ベランダから',role:'Titik pandang (dari…)',literal:'dari balkon'},
    {ja:'海[うみ]の船[ふね]が',role:'Benda yang tampak (wajib が)',literal:'kapal di laut'},
    {ja:'よく==見[み]えます==',role:'Tampak jelas (alami)',literal:'terlihat jelas',focus:true},
   ],
   contextSignals:['窓[まど]から / ベランダから','よく見[み]える','はっきり見[み]える','見[み]えなくなる'],
  },
  formation:{
   heading:'Tandai benda yang tampak dengan が, lalu tutup dengan 見[み]える.',
   lead:'**見[み]える** adalah kata kerja **intransitif Grup 2**, jadi **TIDAK pernah memakai partikel を**! Titik pandang (dari jendela, dari kursi belakang) ditandai dengan **から**. Bentuk negatifnya **見[み]えません** (“tidak tampak / terhalang”).',
   chainTitle:'Struktur kalimat 〜が見える',
   chainKind:'formula',
   steps:[
    {form:'場所[ばしょ] ＋ から',label:'窓[まど]から · 後[うし]ろの席[せき]から'},
    {form:'N ＋ ==が==',label:'富士山[ふじさん]が · 黒板[こくばん]の字[じ]が'},
    {form:'==見[み]えます / 見[み]えません==',label:'Tampak / tidak tampak',focus:true},
   ],
   tables:[
    {
     heading:'Variasi umum 〜が見[み]える',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Tampak jelas','晴[は]れた日[ひ]はここから富士山[ふじさん]が==見[み]えます==。','Di hari cerah Gunung Fuji tampak dari sini.'],
       jaCols:[1],
       badge:{text:'Pemandangan',tone:'mint'},
      },
      {
       cells:['Terhalang / tidak tampak','霧[きり]が濃[こ]くて、前[まえ]がよく==見[み]えません==。','Karena kabut tebal, bagian depan tidak terlihat jelas.'],
       jaCols:[1],
       badge:{text:'Negatif',tone:'sand'},
      },
      {
       cells:['Tampak dengan kacamata','眼鏡[めがね]をかけると、小[ちい]さい字[じ]も==見[み]えます==。','Kalau pakai kacamata, huruf kecil pun terlihat.'],
       jaCols:[1],
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Bedakan **見[み]える** vs **見[み]られる**! Jika pemandangannya **otomatis masuk ke mata** (gunung dari jendela, papan tulis dari kursi), pakai **見[み]える**. Jika kamu **sengaja menonton / dapat kesempatan menonton** (film di bioskop, pameran dengan tiket), pakai **見[み]られる**.',
   qa:[
    {speaker:'A',ja:'後[うし]ろの席[せき]からスライドの文字[もじ]が==見[み]えますか==。',translation:'Dari kursi belakang, apakah tulisan di slide kelihatan?'},
    {speaker:'B',ja:'はい、大[おお]きいのでよく==見[み]えます==。',translation:'Iya, karena besar jadi terlihat jelas.'},
   ],
  },
  examples:{
   heading:'Sangat sering dipakai untuk pemandangan, jarak pandang, dan memeriksa keterbacaan.',
   lead:'Perhatikan bahwa **から** menandai lokasi pengamat, dan **が** selalu menandai objek yang tampak.',
   sentence:{
    label:'Kalimat · Pemandangan dari balkon',
    ja:'新[あたら]しいアパートのベランダから、海[うみ]の船[ふね]がよく==見[み]えます==。',
    translation:'Dari balkon apartemen baru, kapal-kapal di laut terlihat jelas.',
    note:'海[うみ]の船[ふね]が ditandai が, bukan を.',
   },
   dialogue:{
    label:'Percakapan · Di dalam kelas',
    turns:[
     {speaker:'A',ja:'その席[せき]からホワイトボードが==見[み]えますか==。',translation:'Dari kursi itu apakah papan tulisnya kelihatan?'},
     {speaker:'B',ja:'少[すこ]し光[ひかり]が反射[はんしゃ]して、右[みぎ]の方[ほう]が==見[み]えません==。',translation:'Agak mantul cahaya, jadi bagian kanan tidak kelihatan.'},
    ],
    note:'見[み]えません menggambarkan kondisi pandangan yang terhalang secara alami.',
   },
   reading:{
    label:'Bacaan singkat · Menginap di hotel pegunungan',
    ja:'ホテルの部屋[へや]に着[つ]いてカーテンを開[あ]けると、窓[まど]からきれいな雪山[ゆきやま]が==見[み]えました==。夜[よる]になると、空[そら]にたくさんの星[ほし]も==見[み]えました==。朝[あさ]は霧[きり]が出[で]て山[やま]が==見[み]えなくなりました==が、とてもいい旅[たび]でした。',
    translation:'Begitu tiba di kamar hotel dan membuka gorden, dari jendela tampak gunung bersalju yang indah. Saat malam tiba, di langit juga terlihat banyak bintang. Paginya kabut turun sehingga gunung tak lagi tampak, tetapi perjalanan itu sangat menyenangkan.',
    note:'見[み]えました (tampak) dan 見[み]えなくなりました (menjadi tidak tampak lagi) menggambarkan perubahan kondisi pandang alami.',
   },
   comparison:{
    heading:'Perbandingan · 見[み]える (tampak alami) vs 見[み]られる (bisa menonton)',
    columns:[
     {label:'N が見[み]える',tone:'mint'},
     {label:'N が / を 見[み]られる',tone:'sky'},
    ],
    rows:[
     {aspect:'Sifat melihat',cells:['**Spontan / otomatis** masuk ke mata','**Sengaja menonton / kesempatan** (film, pameran)']},
     {aspect:'Contoh situasi',cells:['Gunung dari jendela, papan tulis, bintang','Nonton film di bioskop, lihat panda di kebun binatang']},
     {aspect:'Contoh',ja:true,cells:['窓[まど]から海[うみ]が==見[み]えます==。','この映画館[えいがかん]で最新[さいしん]アニメが==見[み]られます==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai partikel を dengan 見える',
     wrong:'この席[せき]から黒板[こくばん]をよく見[み]えます。',
     right:'この席[せき]から黒板[こくばん]がよく==見[み]えます==。',
     reason:'見[み]える adalah verba intransitif sehingga benda yang tampak **wajib memakai が**, bukan を.',
    },
    {
     kind:'boundary',
     badge:'Tertukar kesempatan menonton (見られる) dengan tampak alami',
     wrong:'チケットを買[か]えば、その特別[とくべつ]な展示[てんじ]が見[み]えます。',
     right:'チケットを買[か]えば、その特別[とくべつ]な展示[てんじ]が==見[み]られます==。',
     reason:'Karena perlu membeli tiket untuk sengaja menyaksikan pameran khusus, gunakan bentuk potensial **見[み]られます**.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan apa yang terlihat dari jendela kamarmu atau tempat belajarmu.',
   prompt:'Tulis 1–2 kalimat memakai 場所[ばしょ]から + N が見[み]えます (atau 見[み]えません).',
   starter:'（tempat）から、（benda / pemandangan）が==見[み]えます==。',
   aids:[
    {ja:'窓[まど]から',meaning:'dari jendela'},
    {ja:'よく',meaning:'dengan jelas'},
    {ja:'山[やま] / 海[うみ]',meaning:'gunung / laut'},
    {ja:'星[ほし]',meaning:'bintang'},
    {ja:'見[み]えません',meaning:'tidak tampak'},
   ],
   placeholder:'Tulis pemandangan yang terlihat dari tempatmu…',
   rubric:[
    'Menandai benda yang tampak dengan partikel が (bukan を).',
    'Menggambarkan keterlihatan alami, bukan kesempatan sengaja menonton (見[み]られる).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'（場所[ばしょ]から）N ==が見[み]えます==',isJa:true},
    {key:'Negatif',value:'N ==が見[み]えません==',isJa:true},
    {key:'Nuansa',value:'Masuk ke mata secara alami'},
    {key:'Register',value:'Lisan & Tulisan'},
   ],
   exceptionTitle:'見える vs 見られる',
   exceptionBody:'**見[み]える** = tampak alami di mata (pemandangan, huruf); **見[み]られる** = ada kesempatan sengaja menonton (film, pertunjukan).',
   reminder:{ja:'部屋[へや]の窓[まど]からきれいな公園[こうえん]が==見[み]えます==。',translation:'Dari jendela kamar tampak taman yang indah.'},
   relatedTitle:'Keluarga persepsi indra',
   related:[
    {ja:'〜が聞[き]こえる',meaning:'terdengar alami'},
    {ja:'〜が見[み]られる',meaning:'bisa menonton'},
    {ja:'〜がする',meaning:'tercium / terasa'},
   ],
  },
  practiceLead:'Gunakan partikel が (bukan を) bersama 見[み]える, dan bedakan keterlihatan alami (見[み]える) dari kesempatan sengaja menonton (見[み]られる).',
 },

 G017:{
  id:'G017',
  strandLabel:'Perasaan & Persepsi · Terdengar Alami (聞こえる)',
  meaning:{
   heading:'Menyatakan suara atau bunyi yang sampai ke telinga secara alami.',
   lead:'Pasangan sejati dari 見[み]える untuk indra pendengaran adalah ==N が聞[き]こえる== (**聞[き]こえます**)! Saat kamu membuka jendela lalu suara burung, tawa anak-anak, atau sirene masuk begitu saja ke telingamu, pakai **聞[き]こえる**—bukan 聞[き]ける.',
   visual:{
    mode:'perspective',
    actorRole:'Sumber bunyi (が)',
    actorJa:'子[こ]どもたちの笑[わら]い声[ごえ]が',
    actorSub:'Suara yang muncul',
    actionJa:'庭[にわ]から==聞[き]こえます==',
    actionLabel:'Sampai ke telinga secara alami',
    targetRole:'Pendengar (tersirat)',
    targetJa:'（私[わたし]の耳[みみ]に）',
    targetSub:'Masuk begitu saja',
   },
   breakdownTitle:'Bedah peran kalimat · sumber から + bunyi が + 聞こえる',
   tokens:[
    {ja:'庭[にわ]から',role:'Arah datangnya bunyi',literal:'dari halaman'},
    {ja:'子[こ]どもたちの笑[わら]い声[ごえ]が',role:'Suara yang terdengar (wajib が)',literal:'suara tawa anak-anak'},
    {ja:'==聞[き]こえます==',role:'Terdengar alami',literal:'terdengar',focus:true},
   ],
   contextSignals:['外[そと]から / 隣[となり]の部屋[へや]から','声[こえ]が聞[き]こえる','よく聞[き]こえません','電話[でんわ]の声[こえ]'],
  },
  formation:{
   heading:'Tandai bunyi dengan が, lalu tutup dengan 聞[き]こえる.',
   lead:'Sama seperti 見[み]える, **聞[き]こえる** adalah **verba intransitif Grup 2** yang **wajib memakai が** (tidak pernah を!). Sangat sering juga dipakai saat telepon atau rapat daring: **声[こえ]がよく**==聞[き]こえますか== (“Apakah suara saya terdengar jelas?”).',
   chainTitle:'Struktur kalimat 〜が聞こえる',
   chainKind:'formula',
   steps:[
    {form:'場所[ばしょ] ＋ から',label:'隣[となり]の部屋[へや]から · 外[そと]から'},
    {form:'音[おと]・声[こえ] ＋ ==が==',label:'音楽[おんがく]が · 先生[せんせい]の声[こえ]が'},
    {form:'==聞[き]こえます / 聞[き]こえません==',label:'Terdengar / tidak terdengar',focus:true},
   ],
   tables:[
    {
     heading:'Situasi paling sering memakai 〜が聞[き]こえる',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Suara lingkungan','朝[あさ]、窓[まど]の外[そと]から鳥[とり]の声[こえ]が==聞[き]こえます==。','Pagi hari suara burung terdengar dari luar jendela.'],
       jaCols:[1],
       badge:{text:'Alami',tone:'mint'},
      },
      {
       cells:['Cek audio / telepon','すみません、今[いま]私[わたし]の声[こえ]が==聞[き]こえますか==。','Permisi, apakah suara saya terdengar sekarang?'],
       jaCols:[1],
       badge:{text:'Rapat daring',tone:'sky'},
      },
      {
       cells:['Terlalu pelan / bising','周[まわ]りがうるさくて、よく==聞[き]こえません==。','Sekitar terlalu berisik sehingga tidak terdengar jelas.'],
       jaCols:[1],
       badge:{text:'Negatif',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Bedakan **聞[き]こえる** vs **聞[き]ける**! Kalau bunyi **masuk otomatis ke telinga** (suara hujan, suara telepon putus-putus), pakai **聞[き]こえる**. Kalau kamu **punya kesempatan/alat untuk sengaja mendengarkan** (streaming lagu di aplikasi, mendengarkan ceramah), pakai **聞[き]ける**.',
   qa:[
    {speaker:'A',ja:'もしもし、今[いま]駅[えき]にいるんですが、声[こえ]が==聞[き]こえますか==。',translation:'Halo, saya lagi di stasiun nih, suara saya terdengar?'},
    {speaker:'B',ja:'すみません、電車[でんしゃ]の音[おと]で大[おお]きくて、あまり==聞[き]こえません==。',translation:'Maaf, suara keretanya keras banget jadi kurang terdengar.'},
   ],
  },
  examples:{
   heading:'Sangat berguna dari cerita suasana lingkungan sampai pengecekan suara di telepon.',
   lead:'Ingat pasangannya: **見[み]える** untuk mata, **聞[き]こえる** untuk telinga—keduanya selalu berpasangan dengan **が**.',
   sentence:{
    label:'Kalimat · Suara dari halaman rumah',
    ja:'窓[まど]を開[あ]けると、庭[にわ]から子[こ]どもたちの笑[わら]い声[ごえ]が==聞[き]こえます==。',
    translation:'Begitu membuka jendela, terdengar suara tawa anak-anak dari halaman.',
    note:'笑[わら]い声[ごえ]が memakai が; masuk ke telinga secara spontan begitu jendela dibuka.',
   },
   dialogue:{
    label:'Percakapan · Saat rapat daring',
    turns:[
     {speaker:'A',ja:'マイクをオンにしました。今[いま]、声[こえ]は==聞[き]こえますか==。',translation:'Mikrofon sudah saya nyalakan. Sekarang suaranya terdengar?'},
     {speaker:'B',ja:'はい、はっきり==聞[き]こえます==！大丈夫[だいじょうぶ]です。',translation:'Iya, terdengar jelas! Aman.'},
    ],
    note:'Kalimat sehari-hari paling sering dipakai di kelas dan kerja jarak jauh.',
   },
   reading:{
    label:'Bacaan singkat · Malam yang tenang di desa',
    ja:'祖母[そぼ]の家[いえ]は山[やま]の近[ちか]くにあって、とても静[しず]かです。夜[よる]になると、外[そと]から虫[むし]の声[こえ]や川[かわ]の水[みず]の音[おと]が==聞[き]こえます==。都会[とかい]の車[くるま]の音[おと]は全然[ぜんぜん]==聞[き]こえません==。',
    translation:'Rumah nenek dekat gunung dan sangat tenang. Ketika malam tiba, dari luar terdengar suara serangga dan gemericik air sungai. Suara mobil kota sama sekali tidak terdengar.',
    note:'Memakai 聞[き]こえます dan 聞[き]こえません untuk melukiskan suasana audio lingkungan.',
   },
   comparison:{
    heading:'Perbandingan · 聞[き]こえる (terdengar alami) vs 聞[き]ける (bisa mendengarkan)',
    columns:[
     {label:'N が聞[き]こえる',tone:'mint'},
     {label:'N が / を 聞[き]ける',tone:'sky'},
    ],
    rows:[
     {aspect:'Sifat mendengar',cells:['**Spontan / otomatis** masuk ke telinga','**Sengaja menyimak / kesempatan**']},
     {aspect:'Contoh situasi',cells:['Suara burung, sirene, suara di telepon','Dengar podcast di aplikasi, dengar konser langsung']},
     {aspect:'Contoh',ja:true,cells:['隣[となり]の部屋[へや]から音楽[おんがく]が==聞[き]こえます==。','このアプリで最新[さいしん]の曲[きょく]が==聞[き]けます==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai partikel を dengan 聞こえる',
     wrong:'外[そと]から変[へん]な音[おと]を聞[き]こえます。',
     right:'外[そと]から変[へん]な音[おと]が==聞[き]こえます==。',
     reason:'聞[き]こえる adalah verba intransitif sehingga suara yang terdengar **wajib memakai が**, bukan を.',
    },
    {
     kind:'boundary',
     badge:'Tertukar kesempatan mendengarkan (聞ける) dengan terdengar alami',
     wrong:'このサイトに登録[とうろく]すれば、いつでも授業[じゅぎょう]の録音[ろくおん]が聞[き]こえます。',
     right:'このサイトに登録[とうろく]すれば、いつでも授業[じゅぎょう]の録音[ろくおん]が==聞[き]けます==。',
     reason:'Rekaman kelas dapat sengaja diputar kapan saja karena fasilitas situs—gunakan bentuk potensial **聞[き]けます**.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan suara apa yang sering terdengar dari tempat tinggalmu.',
   prompt:'Tulis 1–2 kalimat memakai 場所[ばしょ]から + 音[おと]/声[こえ]が聞[き]こえます (atau 聞[き]こえません).',
   starter:'（tempat）から、（suara / bunyi）が==聞[き]こえます==。',
   aids:[
    {ja:'外[そと]から',meaning:'dari luar'},
    {ja:'鳥[とり]の声[こえ]',meaning:'suara burung'},
    {ja:'電車[でんしゃ]の音[おと]',meaning:'suara kereta'},
    {ja:'音楽[おんがく]',meaning:'musik'},
    {ja:'よく聞[き]こえません',meaning:'tidak terdengar jelas'},
   ],
   placeholder:'Tulis suara yang terdengar di sekitarmu…',
   rubric:[
    'Menandai bunyi/suara dengan partikel が (bukan を).',
    'Menggambarkan suara yang masuk ke telinga secara alami, bukan fasilitas mendengarkan (聞[き]ける).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'（場所[ばしょ]から）N ==が聞[き]こえます==',isJa:true},
    {key:'Negatif',value:'N ==が聞[き]こえません==',isJa:true},
    {key:'Nuansa',value:'Masuk ke telinga secara alami'},
    {key:'Register',value:'Lisan & Tulisan'},
   ],
   exceptionTitle:'聞こえる vs 聞ける',
   exceptionBody:'**聞[き]こえる** = bunyi masuk alami ke telinga (telepon, alam, tetangga); **聞[き]ける** = punya kesempatan/alat sengaja menyimak.',
   reminder:{ja:'隣[となり]の部屋[へや]からピアノの音[おと]が==聞[き]こえます==。',translation:'Dari kamar sebelah terdengar suara piano.'},
   relatedTitle:'Keluarga persepsi indra',
   related:[
    {ja:'〜が見[み]える',meaning:'tampak alami'},
    {ja:'〜が聞[き]ける',meaning:'bisa mendengarkan'},
    {ja:'〜がする',meaning:'tercium / terasa'},
   ],
  },
  practiceLead:'Gunakan partikel が (bukan を) bersama 聞[き]こえる, dan bedakan suara yang terdengar alami (聞[き]こえる) dari kesempatan menyimak (聞[き]ける).',
 },

 G018:{
  id:'G018',
  strandLabel:'Kemampuan, Rencana & Niat · Cara Melakukan (〜方)',
  meaning:{
   heading:'Menamai cara, metode, atau langkah melakukan suatu tindakan.',
   lead:'Mau bertanya **“Bagaimana cara membaca kanji ini?”** atau **“Tolong ajari cara memakai tablet ini”**? Cukup ambil **akar bentuk ます** lalu tempelkan ==方[かた]==! Begitu bergabung, **V-stem + 方[かた]** langsung berubah menjadi **kata benda (nomina)** yang berarti “cara melakukan V”.',
   beforeAfter:{
    beforeLabel:'Kata kerja biasa',
    beforeText:'このタブレットを使[つか]います。',
    beforeIsJapanese:true,
    beforeSub:'Saya memakai tablet ini.',
    afterLabel:'Menamai caranya (V-stem + 方)',
    afterJa:'このタブレットの==使[つか]い方[かた]==を教[おし]えてください。',
    afterSub:'Tolong ajari saya cara memakai tablet ini.',
   },
   breakdownTitle:'Bedah peran kalimat · objek の + V-stem + 方',
   tokens:[
    {ja:'このタブレットの',role:'Objek (を → の!)',literal:'milik tablet ini'},
    {ja:'使[つか]い==方[かた]==を',role:'Nomina “cara memakai”',literal:'cara memakainya',focus:true},
    {ja:'教[おし]えてください',role:'Permintaan',literal:'tolong ajari'},
   ],
   contextSignals:['〜方[かた]を教[おし]えてください','〜方[かた]が分[わ]かりません','読[よ]み方[かた] / 書[か]き方[かた] / 使[つか]い方[かた]'],
  },
  formation:{
   heading:'Buang ます dari kata kerja, lalu tempelkan 方[かた].',
   lead:'Ini aturan emas yang sering keluar di soal JLPT N4: karena **使[つか]い方[かた]** sekarang adalah **nomina**, kata benda di depannya tidak lagi dihubungkan dengan **を**, melainkan dengan ==の== (**漢字[かんじ]を**読[よ]む → **漢字[かんじ]の**読[よ]み方[かた])!',
   chainTitle:'Mengubah frasa verba menjadi nomina “cara …”',
   chainKind:'transform',
   steps:[
    {form:'N を V ます',label:'漢字[かんじ]を読[よ]みます'},
    {form:'を → ==の== · buang ます',label:'漢字[かんじ]の読[よ]み'},
    {form:'==＋ 方[かた]==',label:'漢字[かんじ]の読[よ]み方[かた] (cara baca kanji)',focus:true},
   ],
   tables:[
    {
     heading:'Kosakata 〜方[かた] yang paling sering dipakai sehari-hari',
     headers:['Verba asal','Bentuk 〜方[かた]','Contoh frasa dengan の','Arti'],
     rows:[
      {
       cells:['読[よ]みます','==読[よ]み方[かた]==','この漢字[かんじ]の==読[よ]み方[かた]==','cara membaca kanji ini'],
       jaCols:[0,1,2],
       badge:{text:'Sangat sering',tone:'mint'},
      },
      {
       cells:['使[つか]います','==使[つか]い方[かた]==','洗濯機[せんたくき]の==使[つか]い方[かた]==','cara memakai mesin cuci'],
       jaCols:[0,1,2],
      },
      {
       cells:['作[つく]ります','==作[つく]り方[かた]==','カレーの==作[つく]り方[かた]==','cara membuat kari'],
       jaCols:[0,1,2],
      },
      {
       cells:['行[い]きます','==行[い]き方[かた]==','駅[えき]への==行[い]き方[かた]==','cara pergi ke stasiun'],
       jaCols:[0,1,2],
       badge:{text:'へ → への',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Verba **N + する** (mis. 勉強[べんきょう]する, 料理[りょうり]する) biasanya menjadi **N の仕方[しかた]** (`勉強[べんきょう]の仕方[しかた]` = cara belajar), bukan 勉強[べんきょう]し方[かた].',
   qa:[
    {speaker:'A',ja:'すみません、この漢字[かんじ]の==読[よ]み方[かた]==が分[わ]かりません。',translation:'Permisi, saya tidak tahu cara baca kanji ini.'},
    {speaker:'B',ja:'これは「よてい」と読[よ]みますよ。',translation:'Ini dibaca “yotei” ya.'},
   ],
  },
  examples:{
   heading:'Andalan utama saat belajar bahasa, memasak, mencari jalan, atau memakai alat baru.',
   lead:'Karena sudah menjadi nomina, **〜方[かた]** bebas diikuti partikel apa saja (`が`, `を`, `は`, `に`) persis seperti kata benda biasa.',
   sentence:{
    label:'Kalimat · Bertanya cara pakai perangkat',
    ja:'このタブレットの==使[つか]い方[かた]==を教[おし]えてください。',
    translation:'Tolong ajari saya cara memakai tablet ini.',
    note:'Perhatikan partikel の di タブレットの使[つか]い方[かた], bukan を.',
   },
   dialogue:{
    label:'Percakapan · Memasak bersama teman',
    turns:[
     {speaker:'A',ja:'このスープ、すごくおいしい！==作[つく]り方[かた]==を教[おし]えてくれる？',translation:'Sup ini enak banget! Mau kasih tahu cara bikinnya nggak?'},
     {speaker:'B',ja:'いいよ、すごく簡単[かんたん]だよ。今度[こんど]一緒[いっしょ]に作[つく]ろう！',translation:'Boleh, gampang banget kok. Lain kali kita bikin bareng yuk!'},
    ],
    note:'作[つく]ります → 作[つく]り方[かた] (“resep / cara membuat”).',
   },
   reading:{
    label:'Bacaan singkat · Hari pertama kerja paruh waktu',
    ja:'今日[きょう]はカフェのアルバイトの初日[しょにち]でした。先輩[せんぱい]がレジの==使[つか]い方[かた]==や、コーヒーの==いれ方[かた]==をていねいに教[おし]えてくれました。まだ少[すこ]し緊張[きんちょう]していますが、早[はや]く仕事[しごと]の==進[すす]め方[かた]==を覚[おぼ]えたいです。',
    translation:'Hari ini hari pertama saya kerja paruh waktu di kafe. Senior dengan telaten mengajari cara memakai mesin kasir dan cara menyeduh kopi. Saya masih agak gugup, tetapi ingin cepat menghafal cara menjalankan pekerjaannya.',
    note:'Tiga contoh alami: レジの使[つか]い方[かた], コーヒーのいれ方[かた], dan 仕事[しごと]の進[すす]め方[かた].',
   },
   comparison:{
    heading:'Perbandingan · 〜方[かた] (cara) vs 〜やすい (mudah) vs 〜にくい (sulit)',
    columns:[
     {label:'V-stem + 方[かた]',tone:'mint'},
     {label:'V-stem + やすい',tone:'sky'},
     {label:'V-stem + にくい',tone:'sand'},
    ],
    rows:[
     {aspect:'Jenis kata hasil',cells:['**Nomina** (“cara melakukan”)','**Kata sifat い** (“mudah dilakukan”)','**Kata sifat い** (“sulit dilakukan”)']},
     {aspect:'Fungsi',cells:['Menanyakan / menjelaskan metode','Menilai kemudahan pemakaian','Menilai kesulitan / hambatan']},
     {aspect:'Contoh',ja:true,cells:['この本[ほん]の==読[よ]み方[かた]==','この本[ほん]は==読[よ]みやすい==。','この本[ほん]は==読[よ]みにくい==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Ganti を menjadi の sebelum 〜方',
     wrong:'この機械[きかい]を使[つか]い方[かた]が分[わ]かりません。',
     right:'この機械[きかい]の==使[つか]い方[かた]==が分[わ]かりません。',
     reason:'Karena 使[つか]い方[かた] adalah **nomina**, benda di depannya dihubungkan dengan **の** (`機械[きかい]の使[つか]い方[かた]`), bukan を.',
    },
    {
     kind:'boundary',
     badge:'Verba する memakai の仕方',
     wrong:'効率[こうりつ]のいい勉強[べんきょう]し方[かた]を知[し]りたいです。',
     right:'効率[こうりつ]のいい==勉強[べんきょう]の仕方[しかた]==を知[し]りたいです。',
     reason:'Untuk verba nomina + する (勉強[べんきょう]する, 予約[よやく]する), bentuk alaminya adalah **N の仕方[しかた]**.',
    },
   ],
  },
  writing:{
   heading:'Tanyakan cara melakukan satu hal yang ingin kamu pelajari.',
   prompt:'Tulis 1–2 kalimat memakai N の V-stem + 方[かた] (mis. 読[よ]み方[かた], 作[つく]り方[かた], 使[つか]い方[かた], 勉強[べんきょう]の仕方[しかた]).',
   starter:'（benda）の（V-stem）==方[かた]==を教[おし]えてください。',
   aids:[
    {ja:'読[よ]み方[かた]',meaning:'cara membaca'},
    {ja:'書[か]き方[かた]',meaning:'cara menulis'},
    {ja:'使[つか]い方[かた]',meaning:'cara memakai'},
    {ja:'作[つく]り方[かた]',meaning:'cara membuat'},
    {ja:'分[わ]かりません',meaning:'tidak tahu'},
   ],
   placeholder:'Tulis pertanyaan atau kalimat tentang cara melakukan sesuatu…',
   rubric:[
    'Menggunakan akar bentuk ます sebelum 方[かた].',
    'Mengubah partikel objek を menjadi の di depan nomina 〜方[かた].',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V (akar ます) + ==方[かた]==',isJa:true},
    {key:'Dengan objek',value:'N ==の== V-stem + 方[かた]',isJa:true},
    {key:'Verba する',value:'N ==の仕方[しかた]== (勉強[べんきょう]の仕方[しかた])',isJa:true},
    {key:'Jenis kata',value:'Berubah menjadi Nomina'},
   ],
   exceptionTitle:'Partikel を → の!',
   exceptionBody:'Jangan tulis `N を 使[つか]い方[かた]`—karena **〜方[かた]** adalah nomina, wajib pakai **N の 使[つか]い方[かた]**.',
   reminder:{ja:'この漢字[かんじ]の==読[よ]み方[かた]==を教[おし]えてください。',translation:'Tolong beri tahu cara membaca kanji ini.'},
   relatedTitle:'Pola V-stem lainnya',
   related:[
    {ja:'V-stem + やすい',meaning:'mudah dilakukan'},
    {ja:'V-stem + にくい',meaning:'sulit dilakukan'},
    {ja:'V-stem + 始[はじ]める',meaning:'mulai dilakukan'},
   ],
  },
  practiceLead:'Ambil akar bentuk ます sebelum 方[かた], ubah partikel objek を menjadi の, dan gunakan N の仕方[しかた] untuk verba する.',
 },

 G019:{
  id:'G019',
  strandLabel:'Kemampuan, Rencana & Niat · Mudah Dilakukan (やすい)',
  meaning:{
   heading:'Menilai suatu tindakan mudah dilakukan atau suatu sifat mudah terjadi.',
   lead:'Ingin memuji pena yang **enak dipakai menulis** (`書[か]きやすい`), penjelasan yang **mudah dipahami** (`分[わ]かりやすい`), atau sepatu yang **nyaman dipakai jalan** (`歩[ある]きやすい`)? Tempelkan ==やすい== pada **akar bentuk ます**! Hasilnya berperilaku persis seperti **kata sifat い**.',
   beforeAfter:{
    beforeLabel:'Aksi biasa',
    beforeText:'このタブレットを使[つか]います。',
    beforeIsJapanese:true,
    beforeSub:'Saya memakai tablet ini.',
    afterLabel:'Menilai mudah dipakai (V-stem + やすい)',
    afterJa:'このタブレットは==使[つか]いやすいです==。',
    afterSub:'Tablet ini mudah dipakai.',
   },
   breakdownTitle:'Bedah peran kalimat · V-stem + やすい (jadi kata sifat い)',
   tokens:[
    {ja:'このタブレットは',role:'Benda yang dinilai',literal:'tablet ini'},
    {ja:'使[つか]い',role:'Akar V ます',literal:'memakai'},
    {ja:'==やすいです==',role:'“Mudah …” (sifat い)',literal:'mudah dipakai',focus:true},
   ],
   contextSignals:['とても〜やすい','分[わ]かりやすい','使[つか]いやすい','壊[こわ]れやすい (mudah rusak)'],
  },
  formation:{
   heading:'Buang ます dari kata kerja, lalu tempelkan やすい.',
   lead:'Karena **V-stem + やすい** menjadi **kata sifat い**, maka: negatifnya ==やすくないです==, lampaunya ==やすかったです==, sebelum nomina langsung menempel (**使[つか]いやすいアプリ** = aplikasi yang mudah dipakai), dan sebelum kata kerja berubah jadi ==やすく== (**見[み]やすくする** = membuat mudah dilihat).',
   chainTitle:'Pembentukan & konjugasi kata sifat い dari 〜やすい',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'使[つか]います · 分[わ]かります · 読[よ]みます'},
    {form:'Buang ます',label:'使[つか]い · 分[わ]かり · 読[よ]み'},
    {form:'==＋ やすい==',label:'使[つか]いやすい · 分[わ]かりやすい',focus:true},
   ],
   tables:[
    {
     heading:'Dua nuansa & empat konjugasi 〜やすい',
     headers:['Bentuk / Nuansa','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Mudah dilakukan','このペンはとても==書[か]きやすいです==。','Pena ini sangat enak / mudah dipakai menulis.'],
       jaCols:[1],
       badge:{text:'Desain bagus',tone:'mint'},
      },
      {
       cells:['Cenderung / mudah terjadi','このガラスは薄[うす]いので==割[わ]れやすいです==。','Kaca ini tipis jadi mudah pecah.'],
       jaCols:[1],
       badge:{text:'Kecenderungan',tone:'sand'},
      },
      {
       cells:['Negatif (やすくない)','この靴[くつ]はあまり==歩[ある]きやすくないです==。','Sepatu ini tidak terlalu nyaman dipakai berjalan.'],
       jaCols:[1],
      },
      {
       cells:['Di depan nomina','==分[わ]かりやすい==説明[せつめい]をありがとうございます。','Terima kasih atas penjelasan yang mudah dipahami.'],
       jaCols:[1],
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Perhatikan makna kedua **〜やすい** pada verba intransitif/kejadian: **風邪[かぜ]をひきやすい** (“mudah masuk angin”), **忘[わす]れやすい** (“mudah lupa”), **割[わ]れやすい** (“mudah pecah”)—artinya **cenderung / rentan terjadi**!',
   qa:[
    {speaker:'A',ja:'新[あたら]しい辞書[じしょ]はどうですか。',translation:'Kamus barunya bagaimana?'},
    {speaker:'B',ja:'例文[れいぶん]が多[おお]くて、とても==分[わ]かりやすいです==よ。',translation:'Contoh kalimatnya banyak, jadi mudah sekali dipahami.'},
   ],
  },
  examples:{
   heading:'Dipakai terus-menerus saat memberi ulasan produk, memuji penjelasan, atau menyebut kecenderungan.',
   lead:'Perhatikan betapa fleksibelnya **〜やすい** dipakai baik sebagai predikat akhir kalimat maupun langsung menerangkan kata benda.',
   sentence:{
    label:'Kalimat · Mengulas perangkat belajar',
    ja:'このタブレットは画面[がめん]が大[おお]きくて==使[つか]いやすいです==。',
    translation:'Tablet ini layarnya besar dan mudah dipakai.',
    note:'使[つか]います → 使[つか]い + やすいです.',
   },
   dialogue:{
    label:'Percakapan · Memilih sepatu di toko',
    turns:[
     {speaker:'A',ja:'こちらのスニーカー、軽[かる]くて==歩[ある]きやすいです==よ。',translation:'Sepatu kets yang ini ringan dan nyaman dipakai jalan lho.'},
     {speaker:'B',ja:'本当[ほんとう]ですね！デザインも好[す]きなので、これにします。',translation:'Benar juga! Desainnya juga saya suka, jadi saya ambil ini.'},
    ],
    note:'歩[ある]きやすい (“nyaman/mudah dipakai jalan”) adalah frasa belanja yang sangat umum.',
   },
   reading:{
    label:'Bacaan singkat · Rekomendasi buku tata bahasa',
    ja:'友達[ともだち]にすすめられた文法[ぶんぽう]の本[ほん]を買[か]いました。図[ず]がたくさんあって、難[むずか]しい文法[ぶんぽう]もとても==分[わ]かりやすいです==。字[じ]も大[おお]きくて==読[よ]みやすい==ので、電車[でんしゃ]の中[なか]でも毎日[まいにち]開[ひら]いています。',
    translation:'Saya membeli buku tata bahasa yang direkomendasikan teman. Karena banyak diagramnya, tata bahasa yang sulit pun sangat mudah dipahami. Hurufnya juga besar dan mudah dibaca, jadi saya membukanya setiap hari di dalam kereta.',
    note:'分[わ]かりやすい (mudah dipahami) dan 読[よ]みやすい (mudah dibaca) sama-sama menilai kualitas buku.',
   },
   comparison:{
    heading:'Perbandingan · V-stem + やすい vs V-stem + にくい',
    columns:[
     {label:'V-stem + やすい',tone:'mint'},
     {label:'V-stem + にくい',tone:'sky'},
    ],
    rows:[
     {aspect:'Penilaian aksi',cells:['**Mudah / nyaman** dilakukan','**Sulit / butuh usaha ekstra** (bukan mustahil)']},
     {aspect:'Nuansa kecenderungan',cells:['**Mudah / rentan** terjadi (割[わ]れやすい)','**Susah / jarang** terjadi (割[わ]れにくい = awet)']},
     {aspect:'Contoh',ja:true,cells:['この道[みち]は広[ひろ]くて==歩[ある]きやすい==。','この道[みち]は暗[くら]くて==歩[ある]きにくい==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Negatif sifat い: い → くない',
     wrong:'このアプリはあまり使[つか]いやすいくないです。',
     right:'このアプリはあまり==使[つか]いやすくないです==。',
     reason:'やすい adalah **kata sifat い**, jadi ubah い menjadi くない (**やすくない**), jangan meninggalkan huruf い.',
    },
    {
     kind:'boundary',
     badge:'Jangan tempel やすい pada bentuk kamus',
     wrong:'先生[せんせい]の説明[せつめい]はとても分[わ]かるやすいです。',
     right:'先生[せんせい]の説明[せつめい]はとても==分[わ]かりやすいです==。',
     reason:'Selalu pakai **akar bentuk ます** (分[わ]かり) sebelum やすい, bukan bentuk kamus 分[わ]かる.',
    },
   ],
  },
  writing:{
   heading:'Berikan ulasan singkat tentang satu barang atau tempat favoritmu.',
   prompt:'Tulis 1–2 kalimat memakai V-stem + やすい tentang aplikasi, buku, alat tulis, atau kota yang nyaman bagimu.',
   starter:'この（benda）は（alasan）て、（V-stem）==やすいです==。',
   aids:[
    {ja:'使[つか]いやすい',meaning:'mudah dipakai'},
    {ja:'分[わ]かりやすい',meaning:'mudah dipahami'},
    {ja:'読[よ]みやすい',meaning:'mudah dibaca'},
    {ja:'住[す]みやすい',meaning:'nyaman ditinggali'},
    {ja:'歩[ある]きやすい',meaning:'nyaman dipakai jalan'},
   ],
   placeholder:'Tulis ulasan singkatmu di sini…',
   rubric:[
    'Menggunakan akar bentuk ます sebelum やすい.',
    'Jika memakai negatif atau lampau, dikonjugasikan seperti kata sifat い (やすくない / やすかった).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positif',value:'V (akar ます) + ==やすいです==',isJa:true},
    {key:'Negatif',value:'V-stem + ==やすくないです==',isJa:true},
    {key:'Lampau',value:'V-stem + ==やすかったです==',isJa:true},
    {key:'Jenis kata',value:'Berubah menjadi Kata Sifat い'},
   ],
   exceptionTitle:'Dua makna 〜やすい',
   exceptionBody:'Selain “mudah dilakukan” (**使[つか]いやすい**), pada verba kejadian artinya “cenderung/rentan terjadi” (**忘[わす]れやすい**, **割[わ]れやすい**).',
   reminder:{ja:'この教科書[きょうかしょ]はとても==分[わ]かりやすいです==。',translation:'Buku pelajaran ini sangat mudah dipahami.'},
   relatedTitle:'Pasangan V-stem penilaian',
   related:[
    {ja:'V-stem + にくい',meaning:'sulit dilakukan'},
    {ja:'V-stem + 方[かた]',meaning:'cara melakukan'},
    {ja:'簡単[かんたん]だ',meaning:'sederhana / mudah'},
   ],
  },
  practiceLead:'Gunakan akar bentuk ます sebelum やすい, dan ingat bahwa hasilnya berkonjugasi seperti kata sifat い.',
 },

 G020:{
  id:'G020',
  strandLabel:'Kemampuan, Rencana & Niat · Sulit Dilakukan (にくい)',
  meaning:{
   heading:'Menilai suatu tindakan sulit dilakukan karena ada hambatan nyata.',
   lead:'Tulisan di slide kekecilan jadi **susah dibaca** (`読[よ]みにくい`), atau pintu tua agak macet jadi **susah dibuka** (`開[あ]けにくい`)? Pasangkan **akar bentuk ます** dengan ==にくい==! Masih bisa dilakukan, hanya saja **terasa repot, tidak nyaman, atau butuh usaha ekstra**.',
   beforeAfter:{
    beforeLabel:'Aksi biasa',
    beforeText:'このスライドの文字[もじ]を読[よ]みます。',
    beforeIsJapanese:true,
    beforeSub:'Saya membaca tulisan di slide ini.',
    afterLabel:'Menilai sulit dilakukan (V-stem + にくい)',
    afterJa:'このスライドは文字[もじ]が小[ちい]さいので、==読[よ]みにくいです==。',
    afterSub:'Slide ini hurufnya kecil, jadi sulit dibaca.',
   },
   breakdownTitle:'Bedah peran kalimat · alasan + V-stem + にくい (sifat い)',
   tokens:[
    {ja:'文字[もじ]が小[ちい]さいので',role:'Hambatan / alasan',literal:'karena hurufnya kecil'},
    {ja:'読[よ]み',role:'Akar V ます',literal:'membaca'},
    {ja:'==にくいです==',role:'“Sulit …” (sifat い)',literal:'sulit dibaca',focus:true},
   ],
   contextSignals:['〜ので〜にくい','言[い]いにくい (sungkan mengucapkannya)','読[よ]みにくい / 聞[き]きにくい','壊[こわ]れにくい (awet / tak mudah rusak)'],
  },
  formation:{
   heading:'Buang ます dari kata kerja, lalu tempelkan にくい.',
   lead:'Sama persis seperti やすい: negatifnya ==にくくないです==, lampaunya ==にくかったです==, dan di depan nomina menempel langsung (**読[よ]みにくい字[じ]** = tulisan yang sulit dibaca).',
   chainTitle:'Pembentukan V-stem + にくい',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'読[よ]みます · 開[あ]けます · 言[い]います'},
    {form:'Buang ます',label:'読[よ]み · 開[あ]け · 言[い]い'},
    {form:'==＋ にくい==',label:'読[よ]みにくい · 開[あ]けにくい · 言[い]いにくい',focus:true},
   ],
   tables:[
    {
     heading:'Tiga nuansa penting 〜にくい',
     headers:['Nuansa','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Hambatan fisik','このかばんは重[おも]くて==持[も]ちにくいです==。','Tas ini berat jadi susah dibawa.'],
       jaCols:[1],
       badge:{text:'Fisik',tone:'mint'},
      },
      {
       cells:['Hambatan psikologis','先輩[せんぱい]にはちょっと==言[い]いにくいです==。','Ke senior agak sungkan / susah mengatakannya.'],
       jaCols:[1],
       badge:{text:'Sungkan',tone:'sky'},
      },
      {
       cells:['Awet / tidak mudah rusak','このお皿[さら]は丈夫[じょうぶ]で==割[わ]れにくいです==。','Piring ini kokoh jadi tidak mudah pecah.'],
       jaCols:[1],
       badge:{text:'Positif!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** **〜にくい** tidak selalu bermakna negatif! Pada verba seperti **割[わ]れにくい** (“tidak mudah pecah”), **汚[よご]れにくい** (“tahan noda”), atau **疲[つか]れにくい** (“tidak cepat lelah”), artinya justru **keunggulan produk**!',
   qa:[
    {speaker:'A',ja:'あのレストラン、場所[ばしょ]はすぐ分[わ]かりましたか。',translation:'Restoran itu lokasinya langsung ketemu?'},
    {speaker:'B',ja:'看板[かんばん]が小[ちい]さくて、少[すこ]し==見[み]つけにくかったです==。',translation:'Papan namanya kecil, jadi agak susah ditemukan.'},
   ],
  },
  examples:{
   heading:'Sangat ekspresif untuk menyampaikan ketidaknyamanan, rasa sungkan, maupun ketahanan benda.',
   lead:'Perhatikan bedanya **読[よ]みにくい** (masih bisa dibaca tapi susah) dengan **読[よ]めない** (sama sekali tidak bisa dibaca).',
   sentence:{
    label:'Kalimat · Hambatan saat presentasi',
    ja:'このスライドは文字[もじ]が小[ちい]さいので、==読[よ]みにくいです==。',
    translation:'Slide ini hurufnya kecil, jadi sulit dibaca.',
    note:'読[よ]みます → 読[よ]み + にくいです.',
   },
   dialogue:{
    label:'Percakapan · Mencari baju yang praktis',
    turns:[
     {speaker:'A',ja:'このシャツ、しわになり==にくいですか==。',translation:'Kemeja ini apakah tidak mudah kusut?'},
     {speaker:'B',ja:'はい、アイロンがいらないくらい==しわになりにくいです==よ。',translation:'Iya, tidak mudah kusut sampai hampir tak perlu disetrika.'},
    ],
    note:'なりにくい (“tidak mudah menjadi…”) sering dipakai untuk keunggulan kualitas.',
   },
   reading:{
    label:'Bacaan singkat · Memperbaiki catatan rapat',
    ja:'きのう作[つく]った資料[しりょう]を同僚[どうりょう]に見[み]てもらいました。「表[ひょう]が多[おお]すぎて、少[すこ]し==見[み]にくいです==ね」とアドバイスをもらったので、色[いろ]を整理[せいり]して、もっと==分[わ]かりやすく==直[なお]しました。',
    translation:'Kemarin saya meminta rekan kerja melihat materi yang saya buat. Karena mendapat masukan “Tabelnya terlalu banyak jadi agak susah dilihat ya”, saya rapikan warnanya dan perbaiki agar lebih mudah dipahami.',
    note:'見[み]にくいです (sulit dilihat) dikontraskan langsung dengan 分[わ]かりやすく (menjadi lebih mudah dipahami).',
   },
   comparison:{
    heading:'Perbandingan · V-stem + にくい vs Potensial Negatif (〜ない)',
    columns:[
     {label:'V-stem + にくい',tone:'mint'},
     {label:'Potensial negatif (読[よ]めない)',tone:'sky'},
    ],
    rows:[
     {aspect:'Bisa dilakukan atau tidak?',cells:['**Masih bisa**, tapi susah / tidak nyaman','**Sama sekali tidak bisa** dilakukan']},
     {aspect:'Penyebab umum',cells:['Desain kurang ramah, sungkan, hambatan ringan','Tidak punya kemampuan atau terhalang total']},
     {aspect:'Contoh',ja:true,cells:['字[じ]が薄[うす]くて==読[よ]みにくい==。','暗[くら]すぎて全然[ぜんぜん]==読[よ]めない==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai bentuk kamus sebelum にくい',
     wrong:'このドアは古[ふる]くて開[あ]けるにくいです。',
     right:'このドアは古[ふる]くて==開[あ]けにくいです==。',
     reason:'Selalu ambil **akar bentuk ます** (開[あ]け) sebelum にくい, bukan bentuk kamus 開[あ]ける.',
    },
    {
     kind:'boundary',
     badge:'Sulit dilakukan ≠ mustahil (tidak bisa sama sekali)',
     wrong:'眼鏡[めがね]を忘[わす]れたので、黒板[こくばん]の字[じ]が全然[ぜんぜん]見[み]にくいです。',
     right:'眼鏡[めがね]を忘[わす]れたので、黒板[こくばん]の字[じ]が全然[ぜんぜん]==見[み]えません==。',
     reason:'Kata **全然[ぜんぜん]** (“sama sekali tidak”) menandakan mustahil/tidak tampak sama sekali—pakai **見[み]えません**, bukan 見[み]にくいです.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu benda atau hal yang menurutmu agak sulit dilakukan (atau justru awet / tidak mudah rusak).',
   prompt:'Tulis 1–2 kalimat memakai V-stem + にくいです beserta alasannya.',
   starter:'この（benda）は（alasan）ので、（V-stem）==にくいです==。',
   aids:[
    {ja:'読[よ]みにくい',meaning:'sulit dibaca'},
    {ja:'使[つか]いにくい',meaning:'sulit dipakai'},
    {ja:'言[い]いにくい',meaning:'sungkan mengatakannya'},
    {ja:'覚[おぼ]えにくい',meaning:'sulit dihafal'},
    {ja:'壊[こわ]れにくい',meaning:'tidak mudah rusak'},
   ],
   placeholder:'Tulis penilaianmu dengan 〜にくい di sini…',
   rubric:[
    'Menggunakan akar bentuk ます sebelum にくい.',
    'Menyatakan kesulitan atau ketahanan yang masih mungkin, bukan ketidakmampuan total.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positif',value:'V (akar ます) + ==にくいです==',isJa:true},
    {key:'Negatif',value:'V-stem + ==にくくないです==',isJa:true},
    {key:'Lampau',value:'V-stem + ==にくかったです==',isJa:true},
    {key:'Jenis kata',value:'Berubah menjadi Kata Sifat い'},
   ],
   exceptionTitle:'Bukan berarti mustahil!',
   exceptionBody:'**読[よ]みにくい** = sulit dibaca (tapi masih bisa); **読[よ]めない** = sama sekali tidak bisa dibaca. Ingat juga makna positif seperti **壊[こわ]れにくい** (awet).',
   reminder:{ja:'この靴[くつ]はヒールが高[たか]くて==歩[ある]きにくいです==。',translation:'Sepatu ini haknya tinggi jadi sulit dipakai jalan.'},
   relatedTitle:'Pasangan V-stem penilaian',
   related:[
    {ja:'V-stem + やすい',meaning:'mudah dilakukan'},
    {ja:'V-stem + 方[かた]',meaning:'cara melakukan'},
    {ja:'可能形[かのうけい] negatif',meaning:'tidak bisa sama sekali'},
   ],
  },
  practiceLead:'Sambungkan にくい ke akar bentuk ます, konjugasikan seperti kata sifat い, dan bedakan “sulit dilakukan” (にくい) dari “sama sekali tidak bisa” (potensial negatif).',
 },
};
