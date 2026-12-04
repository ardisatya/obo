export default {
 G106:{
  id:'G106',
  strandLabel:'Informasi & Struktur Kalimat · Pendapat & Dugaan (と思う)',
  meaning:{
   heading:'Menyampaikan pendapat, penilaian, atau perkiraan pribadi secara lembut.',
   lead:'Di bahasa Jepang, menyatakan pendapat langsung seperti `これは便利[べんり]です` kadang terasa terlalu tegas—tambahkan ==〜と思[おも]います== (**と思[おも]う**) di belakangnya agar terdengar bijak dan komunikatif! Polanya mengemas seluruh klausa pendapat dalam **bentuk biasa (普通形[ふつうけい])** lalu menutupnya dengan partikel kutip ==と== + **思[おも]います**.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa isi pendapat (普通形)',
    leftJa:'このアプリはとても便利[べんり]だ',
    leftSub:'Aplikasi ini sangat praktis',
    bridgeJa:'==と==',
    bridgeLabel:'Partikel kutip',
    rightLabel:'Predikat pendapat penutur',
    rightJa:'==思[おも]います==。',
    rightSub:'Menurut saya / saya rasa.',
   },
   breakdownTitle:'Bedah peran kalimat · klausa 普通形 + と + 思います',
   tokens:[
    {ja:'このアプリは便利[べんり]だ',role:'Isi pendapat (普通形[ふつうけい])',literal:'aplikasi ini praktis'},
    {ja:'==と==',role:'Penanda kutip isi pikiran',literal:'bahwa',focus:true},
    {ja:'==思[おも]います==',role:'Pendapat penutur (sopan)',literal:'saya rasa / pikir',focus:true},
   ],
   contextSignals:['普通形[ふつうけい]＋と思[おも]います','N / な-adj だ＋と思[おも]う','〜と思[おも]っています (orang ke-3)','どう思[おも]いますか (bagaimana menurutmu?)'],
  },
  formation:{
   heading:'Ubah isi pendapat ke bentuk biasa, lalu sambungkan ke と思[おも]います.',
   lead:'Kesopanan **ます** hanya ditaruh di ujung (`思[おも]います`), sehingga klausa di depan ==と== selalu memakai **bentuk biasa (普通形[ふつうけい])**. Perhatikan dua aturan emasnya: **(1)** Nomina dan adjektiva な non-lampau afirmatif memakai ==だ== (`便利[べんり]==だ==と思[おも]います`, `雨[あめ]==だ==と思[おも]います`); **(2)** Verba dan adjektiva い **TIDAK boleh** memakai `だ` (`高[たか]いと思[おも]います`, `来[く]ると思[おも]います`)!',
   chainTitle:'Klausa (普通形) + と + 思います / 思っています',
   chainKind:'formula',
   steps:[
    {form:'V普通形[ふつうけい] · い-adj',label:'降[ふ]る · 降[ふ]らない · 早[はや]い (tanpa だ!)'},
    {form:'N / な-adj + ==だ== (non-lampau)',label:'休[やす]みだ · 便利[べんり]だ · 大丈夫[だいじょうぶ]だ'},
    {form:'==＋ と思[おも]います==',label:'Pendapat / dugaan pribadi penutur',focus:true},
   ],
   tables:[
    {
     heading:'Tabel sambungan 普通形[ふつうけい] ＋ と思[おも]います',
     headers:['Jenis predikat','Contoh kalimat','Catatan penting'],
     rows:[
      {
       cells:['Verba (普通形[ふつうけい])','明日[あした]は雨[あめ]が==降[ふ]ると思[おも]います==。','Jangan pakai `降[ふ]りますと思[おも]います`!'],
       jaCols:[1],
       badge:{text:'Tanpa だ',tone:'mint'},
      },
      {
       cells:['Adjektiva い','このカバンは少[すこ]し==高[たか]いと思[おも]います==。','Jangan tambahkan だ (`高[たか]いだ` ×)!'],
       jaCols:[1],
       badge:{text:'Tanpa だ',tone:'mint'},
      },
      {
       cells:['Nomina & Adjektiva な','時間[じかん]はまだ==大丈夫[だいじょうぶ]だと思[おも]います==。','Bentuk baku memakai **だ** (dalam obrolan cepat kadang luruh).'],
       jaCols:[1],
       badge:{text:'Pakai だ!',tone:'sky'},
      },
      {
       cells:['Pendapat orang ketiga!','田中[たなか]さんはこの案[あん]が==いいと思[おも]っています==。','Untuk orang lain (`田中[たなか]さんは…`), wajib **と思[おも]っています**!'],
       jaCols:[1],
       badge:{text:'Orang ke-3!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Beda `と思[おも]います` vs `と思[おも]っています`:** Untuk pendapat dirimu sendiri saat ini, pakai **と思[おも]います**. Untuk menyatakan **pendapat orang ketiga** (`母[はは]は…`, `田中[たなか]さんは…`) atau **keyakinan yang sudah lama kamu pegang**, wajib pakai ==と思[おも]っています==!',
   qa:[
    {speaker:'A',ja:'新[あたら]しいデザインについて、どう思[おも]いますか。',translation:'Menurutmu bagaimana tentang desain yang baru?'},
    {speaker:'B',ja:'色[いろ]が明[あか]るくて、とても==見[み]やすいと思[おも]います==。',translation:'Warnanya cerah, menurut saya jadi sangat enak dilihat.'},
   ],
  },
  examples:{
   heading:'Pola nomor satu untuk diskusi kelas, rapat kantor, menebak cuaca/jadwal, dan memberi saran secara halus.',
   lead:'Perhatikan juga posisi negasinya: untuk bilang “menurut saya tidak…”, bahasa Jepang alami menaruh negasi **di dalam klausa** (`来[こ]==ない==と思[おも]います`), bukan di `思[おも]いません`!',
   sentence:{
    label:'Kalimat · Memperkirakan waktu tempuh',
    ja:'今[いま]から出[で]れば、三時[さんじ]の電車[でんしゃ]に==間[ま]に合[あ]うと思[おも]います==。',
    translation:'Kalau berangkat sekarang, saya rasa kita akan sempat mengejar kereta pukul tiga.',
    note:'間[ま]に合[あ]う (V bentuk kamus) + と思[おも]います menyatakan perkiraan pribadi.',
   },
   dialogue:{
    label:'Percakapan · Meminta pendapat teman sebelum membeli hadiah',
    turns:[
     {speaker:'A',ja:'母[はは]の日[ひ]のプレゼント、このスカーフはどう思[おも]う？',translation:'Buat hadiah Hari Ibu, menurutmu syal ini gimana?'},
     {speaker:'B',ja:'すてきだね！お母[かあ]さん、きっと==喜[よろこ]ぶと思[おも]う==よ。',translation:'Keren banget! Aku rasa ibumu pasti bakal senang deh.'},
    ],
    note:'喜[よろこ]ぶと思[おも]うよ (bentuk santai) menyampaikan dugaan hangat kepada teman.',
   },
   reading:{
    label:'Bacaan singkat · Diskusi memilih lokasi acara kantor',
    ja:'来月[らいげつ]の歓迎会[かんげいかい]の場所[ばしょ]について、チームで話[はな]し合[あ]いました。私[わたし]は駅[えき]から近[ちか]い和食[わしょく]の店[みせ]が==便利[べんり]だと思[おも]いました==。一方[いっぽう]、佐藤[さとう]さんは静[しず]かな個室[こしつ]のある店[みせ]のほうが==いいと思[おも]っている==ようです。明日[あした]までに決[き]める予定[よてい]です。',
    translation:'Tim kami berdiskusi mengenai lokasi pesta penyambutan bulan depan. Menurut saya restoran Jepang dekat stasiun lebih praktis. Sementara itu, Sato-san tampaknya berpendapat bahwa tempat yang punya ruang privat tenang lebih baik. Rencananya akan diputuskan paling lambat besok.',
    note:'便利[べんり]だと思[おも]いました (pendapat diri sendiri dengan だ) vs いいと思[おも]っている (pendapat orang ketiga).',
   },
   comparison:{
    heading:'Perbandingan · 〜と思[おも]います (Penutur) vs 〜と思[おも]っています (Orang ke-3 / Lama)',
    columns:[
     {label:'〜と思[おも]います',tone:'mint'},
     {label:'〜と思[おも]っています',tone:'sky'},
    ],
    rows:[
     {aspect:'Pemilik pendapat',cells:['**Diri sendiri** (“Menurut saya sekarang…”)','**Orang ketiga** (`田中[たなか]さんは…`) atau **pendapat yang sudah lama dipegang**']},
     {aspect:'Nuansa',cells:['Penilaian spontan / perkiraan saat bicara','Keyakinan berlanjut / melaporkan isi pikiran orang lain']},
     {aspect:'Contoh',ja:true,cells:['私[わたし]はこれが==いいと思[おも]います==。','彼[かれ]はそれが==大切[たいせつ]だと思[おも]っています==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan tambahkan だ setelah adjektiva い atau verba!',
     wrong:'この電車[でんしゃ]のほうが早[はや]いだと思[おも]います。',
     right:'この電車[でんしゃ]のほうが==早[はや]いと思[おも]います==。',
     reason:'**だ** hanya dipakai untuk **nomina & adjektiva な** (`便利[べんり]だと思[おも]う`). Adjektiva い (`早[はや]い`) dan verba menempel langsung ke **と思[おも]います**!',
    },
    {
     kind:'boundary',
     badge:'Gunakan と思っています untuk pendapat orang ketiga!',
     wrong:'田中[たなか]さんはこの計画[けいかく]が便利[べんり]だと思[おも]います。',
     right:'田中[たなか]さんはこの計画[けいかく]が==便利[べんり]だと思[おも]っています==。',
     reason:'Karena kita tidak bisa berbicara langsung sebagai pikiran instan orang lain, pendapat orang ketiga saat ini memakai **〜と思[おも]っています**.',
    },
   ],
  },
  writing:{
   heading:'Tulis pendapat atau dugaan pribadimu tentang cuaca besok, makanan favorit, atau belajar bahasa Jepang memakai 〜と思[おも]います!',
   prompt:'Tulis 1–2 kalimat memakai 普通形[ふつうけい] + と思[おも]います (coba satu dengan N/な-adj だ!).',
   starter:'（topik）は（普通形[ふつうけい]）==と思[おも]います==。',
   aids:[
    {ja:'便利[べんり]だと思[おも]います',meaning:'menurut saya praktis'},
    {ja:'大丈夫[だいじょうぶ]だと思[おも]います',meaning:'saya rasa tidak apa-apa'},
    {ja:'面白[おもしろ]いと思[おも]います',meaning:'menurut saya menarik'},
    {ja:'〜ないと思[おも]います',meaning:'menurut saya tidak…'},
    {ja:'〜と思[おも]っています',meaning:'(orang ke-3) berpendapat…'},
   ],
   placeholder:'Tulis pendapat atau dugaanmu dengan 〜と思[おも]います di sini…',
   rubric:[
    'Menggunakan bentuk biasa (普通形[ふつうけい]) sebelum と思[おも]います.',
    'Menyertakan だ pada N/な-adj non-lampau afirmatif dan tidak menambahkan だ pada い-adj/verba.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'V普通形[ふつうけい] / い-adj + ==と思[おも]います== (tanpa だ!)',isJa:true},
    {key:'N / な-adj',value:'N / な-adj + ==だと思[おも]います==',isJa:true},
    {key:'Negatif alami',value:'〜==ないと思[おも]います== (negasi di dalam klausa)',isJa:true},
    {key:'Orang ke-3',value:'田中[たなか]さんは〜==と思[おも]っています==',isJa:true},
   ],
   exceptionTitle:'Cek だ sebelum と思う!',
   exceptionBody:'`便利[べんり]だと思[おも]う` ✓ · `早[はや]いだと思[おも]う` × (`早[はや]いと思[おも]う` ✓). Untuk pendapat orang lain, pakai **と思[おも]っています**!',
   reminder:{ja:'毎日[まいにち]少[すこ]しずつ続[つづ]けるのが==大切[たいせつ]だと思[おも]います==。',translation:'Menurut saya, terus berlatih sedikit demi sedikit setiap hari itu penting.'},
   relatedTitle:'Keluarga kutipan & struktur informasi',
   related:[
    {ja:'〜と言[い]う',meaning:'mengutip ucapan (G107)'},
    {ja:'〜と言[い]っていた',meaning:'meneruskan ucapan tadi (G108)'},
    {ja:'〜かもしれない',meaning:'mungkin saja (dugaan rendah)'},
   ],
  },
  practiceLead:'Gunakan bentuk biasa (dengan だ untuk N/な-adj, tanpa だ untuk V/い-adj) sebelum と思[おも]います, dan pakai と思[おも]っています untuk pendapat orang ketiga.',
 },

 G107:{
  id:'G107',
  strandLabel:'Informasi & Struktur Kalimat · Mengutip Ucapan (と言う)',
  meaning:{
   heading:'Mengutip perkataan seseorang secara langsung maupun tidak langsung.',
   lead:'Bagaimana cara melaporkan ucapan guru, pengumuman petugas, atau balasan teman? Pakailah partikel kutip ==と== + ==言[い]う== (**と言[い]いました**)! Ada dua jalur rapi: **(1) Kutipan langsung** memakai tanda `「…」` yang mempertahankan kata asli apa adanya (termasuk `です/ます`), dan **(2) Kutipan tak langsung** tanpa `「」` yang mengubah isi ucapan ke **bentuk biasa (普通形[ふつうけい])**!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Isi ucapan (「langsung」 atau 普通形)',
    leftJa:'明日[あした]は休[やす]みだ',
    leftSub:'“Besok libur” (tak langsung)',
    bridgeJa:'==と==',
    bridgeLabel:'Partikel kutip (bukan を!)',
    rightLabel:'Verba ujaran',
    rightJa:'先生[せんせい]が==言[い]いました==。',
    rightSub:'Guru berkata.',
   },
   breakdownTitle:'Bedah peran kalimat · isi ucapan + と + 言いました',
   tokens:[
    {ja:'先生[せんせい]は',role:'Penutur asli',literal:'guru'},
    {ja:'明日[あした]は休[やす]みだ==と==',role:'Isi ucapan + と',literal:'bahwa besok libur',focus:true},
    {ja:'==言[い]いました==',role:'Melaporkan ujaran',literal:'berkata',focus:true},
   ],
   contextSignals:['「〜」と言[い]いました (langsung)','普通形[ふつうけい]＋と言[い]いました','〜と言[い]います (disebut / dinamai)','と (bukan を!)'],
  },
  formation:{
   heading:'Tandai kutipan dengan partikel と, lalu tutup dengan 言[い]う.',
   lead:'Aturan pembedanya sangat jernih: di dalam tanda kutip ==「…」と言[い]う==, kamu menyalin kata asli penutur apa adanya (`「ありがとうございます」と言[い]いました`). Di luar tanda kutip (kutipan tak langsung), ubah menjadi **普通形[ふつうけい] + **==と言[い]う== dan **pertahankan だ** pada nomina/adjektiva な (`休[やす]み==だ==と言[い]いました`, `大丈夫[だいじょうぶ]==だ==と言[い]いました`)!',
   chainTitle:'「ucapan asli」 / 普通形 + と + 言う / 言いました',
   chainKind:'formula',
   steps:[
    {form:'Kutipan langsung: 「〜です／ます」',label:'Kata asli utuh di dalam tanda 「」'},
    {form:'Kutipan tak langsung: 普通形[ふつうけい]',label:'来[く]る · 高[たか]い · 休[やす]みだ (wajib だ!)'},
    {form:'==＋ と言[い]いました==',label:'Melaporkan ucapan (selalu pakai と!)',focus:true},
   ],
   tables:[
    {
     heading:'Tiga pemakaian inti 〜と言[い]う di JLPT N4',
     headers:['Jenis','Contoh kalimat','Catatan'],
     rows:[
      {
       cells:['Kutipan langsung','店員[てんいん]は「少々[しょうしょう]お待[ま]ちください」==と言[い]いました==。','Bentuk sopan/sapaan asli dipertahankan utuh dalam `「」`.'],
       jaCols:[1],
       badge:{text:'Langsung 「」',tone:'mint'},
      },
      {
       cells:['Kutipan tak langsung','先生[せんせい]は来週[らいしゅう]テストがある==と言[い]いました==。','Isi ucapan diubah ke **普通形[ふつうけい]** (tanpa `ます/です`).'],
       jaCols:[1],
       badge:{text:'Tak langsung',tone:'sky'},
      },
      {
       cells:['Menyebut nama / istilah','日本[にほん]では、これを「おにぎり」==と言[い]います==。','Dipakai juga untuk arti **“disebut …”** atau memperkenalkan nama (`田中[たなか]と言[い]います`).'],
       jaCols:[1],
       badge:{text:'“Disebut …”',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Beda `と言[い]いました` (G107) vs `と言[い]っていました` (G108):** **〜と言[い]いました** melaporkan **satu kejadian ujaran di masa lalu** (`「おはよう」と言[い]いました` = “Ia menyapa selamat pagi”). Sedangkan ketika kamu **meneruskan pesan/info yang kamu dengar tadi kepada orang lain** (“Tadi Yui bilang besok bakal datang lho”), bahasa Jepang jauh lebih alami memakai **〜と言[い]っていました** (G108)!',
   qa:[
    {speaker:'A',ja:'お医者[いしゃ]さんは何[なん]と言[い]いましたか。',translation:'Dokter tadi bilang apa?'},
    {speaker:'B',ja:'二[に]、三日[さんにち]ゆっくり休[やす]めば==大丈夫[だいじょうぶ]だと言[い]いました==。',translation:'Dokter bilang kalau istirahat tenang dua-tiga hari bakal baik-baik saja.'},
   ],
  },
  examples:{
   heading:'Kunci melaporkan dialog, pengumuman, instruksi dokter/guru, serta menanyakan nama benda dalam bahasa Jepang.',
   lead:'Perhatikan pula cara menanyakan ucapan atau nama benda: **何[なん]と言[い]いましたか** (“Bilang apa?”) dan **日本語[にほんご]で何[なん]と言[い]いますか** (“Dalam bahasa Jepang disebut apa?”)!',
   sentence:{
    label:'Kalimat · Kutipan tak langsung dari pengumuman',
    ja:'駅員[えきいん]さんは、電車[でんしゃ]が十分[じゅっぷん]ほど==遅[おく]れると言[い]いました==。',
    translation:'Petugas stasiun berkata bahwa kereta akan terlambat sekitar sepuluh menit.',
    note:'遅[おく]れる (bentuk biasa) + と言[い]いました melaporkan isi pengumuman secara tak langsung.',
   },
   dialogue:{
    label:'Percakapan · Memastikan ucapan salam dalam bahasa Jepang',
    turns:[
     {speaker:'A',ja:'食事[しょくじ]の前[まえ]に、日本[にほん]では何[なん]と言[い]いますか。',translation:'Sebelum makan, di Jepang biasanya mengucapkan apa?'},
     {speaker:'B',ja:'「いただきます」==と言[い]います==よ。食[た]べ終[お]わったら「ごちそうさまでした」==と言[い]います==。',translation:'Mengucapkan “itadakimasu” lho. Kalau sudah selesai makan, mengucapkan “gochisousama deshita”.'},
    ],
    note:'Kutipan langsung dengan 「」 mempertahankan ungkapan salam persis seperti aslinya.',
   },
   reading:{
    label:'Bacaan singkat · Pesan penyemangat dari pelatih',
    ja:'試合[しあい]の前[まえ]、緊張[きんちょう]していた私[わたし]にコーチが近[ちか]づいてきました。コーチは「今[いま]までの練習[れんしゅう]を信[しん]じて、思[おも]い切[き]りやろう」==と言[い]いました==。また、結果[けっか]よりも最後[さいご]まであきらめないことが==大切[たいせつ]だと言[い]いました==。その言葉[ことば]で気持[きも]ちが軽[かる]くなりました。',
    translation:'Sebelum pertandingan, pelatih menghampiri saya yang sedang tegang. Pelatih berkata, “Percayalah pada latihan selama ini dan mainlah habis-habisan.” Ia juga mengatakan bahwa tidak menyerah sampai akhir lebih penting daripada hasil. Kata-kata itu membuat hati saya lega.',
    note:'Memadukan kutipan langsung (`「…」と言[い]いました`) dan kutipan tak langsung (`大切[たいせつ]だと言[い]いました`).',
   },
   comparison:{
    heading:'Perbandingan · Kutipan Langsung 「…」と言[い]う vs Kutipan Tak Langsung 普通形[ふつうけい]＋と言[い]う',
    columns:[
     {label:'Kutipan langsung 「…」',tone:'mint'},
     {label:'Kutipan tak langsung',tone:'sky'},
    ],
    rows:[
     {aspect:'Bentuk kata di depan と',cells:['**Kata asli utuh** (termasuk `です/ます`, salam, seruan)','**Bentuk biasa (普通形[ふつうけい])** + wajib `だ` pada N/な-adj']},
     {aspect:'Kapan dipakai',cells:['Menyalin kata persis, salam, atau dialog hidup','Meringkas isi berita, pesan, atau keterangan']},
     {aspect:'Contoh',ja:true,cells:['「明日[あした]は休[やす]みです」==と言[い]いました==。','明日[あした]は==休[やす]みだと言[い]いました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Selalu pakai partikel と sebelum 言う—jangan pakai を!',
     wrong:'友達[ともだち]は明日[あした]来[く]るを言[い]いました。',
     right:'友達[ともだち]は明日[あした]来[く]る==と言[い]いました==。',
     reason:'Isi ucapan atau kalimat yang dikutip selalu ditandai dengan **と**, bukan を (`を` hanya untuk objek singkat seperti `名前[なまえ]を言[い]う`).',
    },
    {
     kind:'boundary',
     badge:'Pada kutipan tak langsung, ubah です → だ dan jangan hilangkan だ!',
     wrong:'先生[せんせい]は明日[あした]は休[やす]みですと言[い]いました。',
     right:'先生[せんせい]は明日[あした]は==休[やす]みだと言[い]いました==。',
     reason:'Tanpa tanda kutip `「」`, ubah `です` ke bentuk biasa **だ** (`休[やす]みだと言[い]いました`), dan jangan sampai だ-nya ikut hilang (`休[やす]みと言[い]いました` ×)!',
    },
   ],
  },
  writing:{
   heading:'Laporkan satu ucapan teman, guru, atau dokter yang kamu dengar baru-baru ini (boleh langsung atau tak langsung) memakai 〜と言[い]いました!',
   prompt:'Tulis 1–2 kalimat memakai 「〜」と言[い]いました atau 普通形[ふつうけい] + と言[い]いました.',
   starter:'（orang）は（isi ucapan 普通形[ふつうけい]）==と言[い]いました==。',
   aids:[
    {ja:'〜と言[い]いました',meaning:'berkata bahwa…'},
    {ja:'大丈夫[だいじょうぶ]だと言[い]いました',meaning:'bilang tidak apa-apa'},
    {ja:'「〜」と言[い]います',meaning:'disebut “…”'},
    {ja:'明日[あした]来[く]ると言[い]いました',meaning:'bilang besok akan datang'},
    {ja:'ありがとうと言[い]いました',meaning:'mengucapkan terima kasih'},
   ],
   placeholder:'Tulis kutipan ucapan dengan 〜と言[い]いました di sini…',
   rubric:[
    'Menggunakan partikel と (bukan を) sebelum 言[い]う.',
    'Mempertahankan です/ます hanya di dalam 「」, atau memakai bentuk biasa + だ (untuk N/な-adj) pada kutipan tak langsung.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Langsung',value:'「ucapan asli」 + ==と言[い]いました==',isJa:true},
    {key:'Tak langsung',value:'普通形[ふつうけい] (N/な-adj だ) + ==と言[い]いました==',isJa:true},
    {key:'Menyebut nama',value:'これを「〜」==と言[い]います== (disebut “…")',isJa:true},
    {key:'Partikel wajib',value:'Selalu ==と== (bukan を!) sebelum 言[い]う',isJa:true},
   ],
   exceptionTitle:'Cek tanda 「」 dan kopula だ!',
   exceptionBody:'Dengan `「」`: `「休[やす]みです」と言[い]った`. Tanpa `「」`: `休[やす]みだと言[い]った` (jangan `休[やす]みですと言[い]った` atau `休[やす]みと言[い]った`!).',
   reminder:{ja:'先生[せんせい]は明日[あした]のテストは==簡単[かんたん]だと言[い]いました==。',translation:'Guru berkata bahwa ujian besok mudah.'},
   relatedTitle:'Keluarga kutipan & pelaporan',
   related:[
    {ja:'〜と言[い]っていた',meaning:'meneruskan ucapan tadi (G108)'},
    {ja:'〜と思[おも]う',meaning:'pendapat pribadi (G106)'},
    {ja:'〜という＋N',meaning:'bernama / yang berisi… (G111)'},
   ],
  },
  practiceLead:'Gunakan partikel と (bukan を) sebelum 言[い]う; pertahankan bentuk asli di dalam 「」, atau ubah ke bentuk biasa lengkap (termasuk だ) untuk kutipan tak langsung.',
 },

 G108:{
  id:'G108',
  strandLabel:'Informasi & Struktur Kalimat · Meneruskan Pesan (と言っていた)',
  meaning:{
   heading:'Meneruskan ucapan atau pesan yang sebelumnya kamu dengar kepada orang lain.',
   lead:'Tadi pagi Yui bilang dia bakal datang jam tiga, lalu sekarang rekanmu bertanya soal Yui? Di percakapan nyata Jepang, kamu tidak bilang `来[く]ると言[い]いました`, melainkan ==〜と言[い]っていました== (**と言[い]っていた**)! Bentuk `ていた` ini seperti jembatan hangat: “Tadi Yui ada bilang begini lho (saya teruskan ke kamu ya).”',
   visual:{
    mode:'perspective',
    actorRole:'Penutur asli (tadi)',
    actorJa:'ユイさん',
    actorSub:'Tadi berkata: 「明日[あした]来[き]ます」',
    actionJa:'明日[あした]来[く]る==と言[い]っていました==',
    actionLabel:'Kamu meneruskan pesan itu ke orang lain',
    targetRole:'Lawan bicara sekarang',
    targetJa:'あなた（同僚[どうりょう]・友達[ともだち]）',
    targetSub:'Menerima kabar yang diteruskan',
   },
   breakdownTitle:'Bedah peran kalimat · pesan (普通形) + と言っていました',
   tokens:[
    {ja:'ユイさんは',role:'Sumber pesan asli',literal:'Yui-san'},
    {ja:'明日[あした]来[く]る==と==',role:'Isi pesan (kala asli!)',literal:'akan datang besok'},
    {ja:'==言[い]っていました==',role:'Meneruskan ucapan tadi',literal:'tadi bilang begitu',focus:true},
   ],
   contextSignals:['普通形[ふつうけい]＋と言[い]っていました','N / な-adj だ＋と言[い]っていた','〜と頼[たの]んでいました','Kala asli tetap! (明日[あした]来[く]る)'],
  },
  formation:{
   heading:'Ubah isi pesan ke bentuk biasa dengan kala aslinya, lalu tutup dengan と言[い]っていました.',
   lead:'Aturan emas ==〜と言[い]っていました== yang sering menjebak penutur bahasa Indonesia/Inggris: **JANGAN mengubah waktu di dalam isi pesan menjadi lampau** hanya karena `言[い]っていました` berbentuk lampau! Kalau Yui tadi bilang “Saya akan datang besok”, tetap tulis `明日[あした]==来[く]る==と言[い]っていました` (bukan `来[き]たと言[い]っていました`!), dan tetap pertahankan ==だ== pada nomina/adjektiva な (`大変[たいへん]==だ==と言[い]っていました`)!',
   chainTitle:'Klausa pesan (普通形 · kala asli) + と + 言っていた / 言っていました',
   chainKind:'formula',
   steps:[
    {form:'Ucapan asli Yui: 「明日[あした]行[い]きます」',label:'Waktu = masa depan (non-lampau)'},
    {form:'Ubah ke 普通形[ふつうけい]: 明日[あした]行[い]く',label:'Kala tetap non-lampau! (N/な-adj pakai だ)'},
    {form:'==明日[あした]行[い]くと言[い]っていました==',label:'Meneruskan ucapan ke orang lain',focus:true},
   ],
   tables:[
    {
     heading:'Menjaga kala asli di dalam 〜と言[い]っていました',
     headers:['Ucapan asli tadi','Diteruskan dengan と言[い]っていました','Perhatikan!'],
     rows:[
      {
       cells:['「明日[あした]参加[さんか]します」','明日[あした]==参加[さんか]する==と言[い]っていました。','Tetap **参加[さんか]する** (non-lampau) karena acaranya besok!'],
       jaCols:[0,1],
       badge:{text:'Tetap non-lampau',tone:'mint'},
      },
      {
       cells:['「昨日[きのう]見[み]ました」','昨日[きのう]==見[み]た==と言[い]っていました。','Baru pakai **見[み]た** (lampau) jika kejadiannya memang sudah lewat!'],
       jaCols:[0,1],
       badge:{text:'Memang lampau',tone:'sky'},
      },
      {
       cells:['「今週[こんしゅう]は大変[たいへん]です」','今週[こんしゅう]は==大変[たいへん]だ==と言[い]っていました。','Nomina & adjektiva な WAJIB memakai **だ** sebelum と!'],
       jaCols:[0,1],
       badge:{text:'Wajib だ!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Jangan ganti `言[い]っていました` dengan `聞[き]っていました`!** Untuk melaporkan apa yang orang lain katakan, subjeknya adalah orang tersebut + **と言[い]っていました** (`佐藤[さとう]さんは行[い]く==と言[い]っていました==`). Kalau mau memakai sudut pandangmu sebagai pendengar, pakailah **と聞[き]きました** (`佐藤[さとう]さんから行[い]く==と聞[き]きました==`), bukan `聞[き]っていました`!',
   qa:[
    {speaker:'A',ja:'あれ、山田[やまだ]さんは今日[きょう]の飲[の]み会[かい]に来[き]ますか。',translation:'Eh, Yamada-san datang ke acara makan-makan hari ini nggak?'},
    {speaker:'B',ja:'さっき話[はな]したら、仕事[しごと]が終[お]わってから少[すこ]し==遅[おく]れて来[く]ると言[い]っていました==よ。',translation:'Barusan saya ngobrol dengannya, katanya setelah kerja selesai ia akan datang agak telat lho.'},
   ],
  },
  examples:{
   heading:'Sangat alami dalam koordinasi kerja tim, menyampaikan titipan pesan keluarga, dan menceritakan kabar teman.',
   lead:'Perhatikan: **〜と言[い]っていました** juga menyiratkan bahwa **pesan itu masih relevan saat kamu menyampaikannya sekarang**—itulah mengapa jauh lebih natural daripada `言[い]いました` saat meneruskan kabar!',
   sentence:{
    label:'Kalimat · Meneruskan kabar kehadiran rekan',
    ja:'木村[きむら]さんは、会議[かいぎ]の資料[しりょう]を午後[ごご]までに==送[おく]ると言[い]っていました==。',
    translation:'Kimura-san tadi bilang akan mengirimkan materi rapat paling lambat siang ini.',
    note:'送[おく]る tetap non-lampau (karena belum dikirim saat diucapkan) + と言[い]っていました.',
   },
   dialogue:{
    label:'Percakapan · Menyampaikan pesan ibu ke ayah di rumah',
    turns:[
     {speaker:'A',ja:'あれ、お母[かあ]さんはまだ帰[かえ]ってこないの？',translation:'Lho, Ibu masih belum pulang ya?'},
     {speaker:'B',ja:'うん、スーパーに寄[よ]ってから帰[かえ]るから、六時[ろくじ]ごろに==なると言[い]っていた==よ。',translation:'Iya, katanya mau mampir supermarket dulu sebelum pulang, jadi kira-kira jam enam.'},
    ],
    note:'なると言[い]っていた (santai) meneruskan pesan Ibu agar Ayah tidak khawatir.',
   },
   reading:{
    label:'Bacaan singkat · Menyampaikan info perubahan jadwal kelas',
    ja:'今朝[けさ]、教室[きょうしつ]で先生[せんせい]に会[あ]いました。先生[せんせい]は来週[らいしゅう]の火曜日[かようび]の授業[じゅぎょう]は図書館[としょかん]で==行[おこな]うと言[い]っていました==。また、辞書[じしょ]を持[も]ってくるのを忘[わす]れないでほしいとも==言[い]っていました==ので、クラスのグループにも連絡[れんらく]しておきました。',
    translation:'Pagi ini saya bertemu guru di kelas. Guru bilang bahwa pelajaran hari Selasa minggu depan akan diadakan di perpustakaan. Beliau juga bilang berharap kita tidak lupa membawa kamus, jadi sudah saya kabari juga di grup kelas.',
    note:'行[おこな]うと言[い]っていました meneruskan pengumuman yang tetap relevan untuk minggu depan.',
   },
   comparison:{
    heading:'Perbandingan · 〜と言[い]っていました (G108) vs 〜と言[い]いました (G107)',
    columns:[
     {label:'〜と言[い]っていました (G108)',tone:'mint'},
     {label:'〜と言[い]いました (G107)',tone:'sky'},
    ],
    rows:[
     {aspect:'Fungsi utama',cells:['**Meneruskan pesan/info** yang didengar sebelumnya kepada orang lain','**Melaporkan satu aksi berbicara** pada momen tertentu']},
     {aspect:'Contoh paling pas',cells:['“Tadi Tanaka bilang besok bakal ikut lho”','“Begitu masuk ruangan, ia berkata ‘Permisi’”']},
     {aspect:'Contoh',ja:true,cells:['田中[たなか]さんは明日[あした]来[く]る==と言[い]っていました==。','彼[かれ]は「失礼[しつれい]します」==と言[い]いました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan ubah rencana masa depan di dalam pesan menjadi bentuk lampau!',
     wrong:'ユイさんは明日[あした]パーティーに来[き]たと言[い]っていました。',
     right:'ユイさんは明日[あした]パーティーに==来[く]ると言[い]っていました==。',
     reason:'Karena pestanya **besok** (belum terjadi), isi pesan tetap memakai **来[く]る**! Bentuk lampau hanya ada di **言[い]っていました**.',
    },
    {
     kind:'boundary',
     badge:'Pertahankan だ pada nomina/adjektiva な dan jangan salah pakai 聞っていた!',
     wrong:'鈴木[すずき]さんは今週[こんしゅう]はひまと聞[き]っていました。',
     right:'鈴木[すずき]さんは今週[こんしゅう]は==ひまだと言[い]っていました==。',
     reason:'Gunakan **言[い]っていました** (bukan `聞[き]っていました`!), dan pertahankan **だ** setelah adjektiva な (`ひまだ`)!',
    },
   ],
  },
  writing:{
   heading:'Teruskan satu pesan atau kabar yang kamu dengar dari teman, keluarga, atau rekan kerja memakai 〜と言[い]っていました!',
   prompt:'Tulis 1–2 kalimat memakai （orang）は + 普通形[ふつうけい] + と言[い]っていました (jaga kala aslinya!).',
   starter:'（orang）は（isi pesan 普通形[ふつうけい]）==と言[い]っていました==。',
   aids:[
    {ja:'明日[あした]来[く]ると言[い]っていました',meaning:'tadi bilang besok akan datang'},
    {ja:'少[すこ]し遅[おく]れると言[い]っていました',meaning:'tadi bilang agak telat'},
    {ja:'大変[たいへん]だと言[い]っていました',meaning:'tadi bilang berat/repot'},
    {ja:'大丈夫[だいじょうぶ]だと言[い]っていました',meaning:'tadi bilang tidak apa-apa'},
    {ja:'おいしいと言[い]っていました',meaning:'tadi bilang enak'},
   ],
   placeholder:'Teruskan satu pesan dengan 〜と言[い]っていました di sini…',
   rubric:[
    'Mempertahankan kala asli isi pesan (non-lampau untuk rencana mendatang) sebelum と言[い]っていました.',
    'Menyertakan だ pada nomina/adjektiva な non-lampau afirmatif dan memakai 言[い]っていました (bukan 聞[き]っていた).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'普通形[ふつうけい] + ==と言[い]っていた / 言[い]っていました==',isJa:true},
    {key:'N / な-adj',value:'N / な-adj + ==だと言[い]っていました== (wajib だ!)',isJa:true},
    {key:'Kala isi',value:'Tetap **kala asli** (`明日[あした]来[く]る`, bukan 来[き]た!)',isJa:true},
    {key:'Bukan 聞っていた',value:'Orang berkata = ==言[い]っていました== · Saya dengar = 聞[き]きました',isJa:true},
   ],
   exceptionTitle:'Kala di dalam pesan JANGAN diubah ke lampau!',
   exceptionBody:'Jika Yui tadi bilang akan datang besok, tetap tulis **明日[あした]来[く]ると言[い]っていました**—hanya `言[い]っていました` yang lampau!',
   reminder:{ja:'田中[たなか]さんは午後[ごご]三時[さんじ]に戻[もど]る==と言[い]っていました==。',translation:'Tanaka-san tadi bilang akan kembali pukul tiga sore.'},
   relatedTitle:'Keluarga kutipan & meneruskan info',
   related:[
    {ja:'〜と言[い]う',meaning:'mengutip satu ujaran (G107)'},
    {ja:'〜そうだ (kabar)',meaning:'kabarnya / katanya (G073)'},
    {ja:'〜によると',meaning:'menurut sumber tertentu'},
   ],
  },
  practiceLead:'Ubah isi pesan ke bentuk biasa sambil menjaga kala aslinya (dan だ pada N/な-adj), lalu tutup dengan と言[い]っていました untuk meneruskan ucapan orang lain.',
 },

 G109:{
  id:'G109',
  strandLabel:'Informasi & Struktur Kalimat · Pertanyaan Ya/Tidak Sisipan (かどうか)',
  meaning:{
   heading:'Menyematkan pertanyaan ya atau tidak ke dalam kalimat yang lebih besar.',
   lead:'“Saya tidak tahu **apakah besok hujan atau tidak**”, atau “Tolong cek **apakah tokonya buka hari ini atau tidak**”! Untuk menyisipkan pertanyaan Ya/Tidak sebelum verba seperti `分[わ]かる`, `知[し]っている`, `調[しら]べる`, atau `確[たし]かめる`, bungkus pertanyaannya dengan ==〜かどうか==!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Pertanyaan Ya/Tidak (普通形 · tanpa だ!)',
    leftJa:'明日[あした]の店[みせ]が開[あ]いている',
    leftSub:'Apakah toko besok buka',
    bridgeJa:'==かどうか==',
    bridgeLabel:'“apakah … atau tidak”',
    rightLabel:'Predikat utama (tahu / cek / tanya)',
    rightJa:'電話[でんわ]で調[しら]べます。',
    rightSub:'Saya cek lewat telepon.',
   },
   breakdownTitle:'Bedah peran kalimat · klausa 普通形 (tanpa だ!) + かどうか + V',
   tokens:[
    {ja:'店[みせ]が開[あ]いている',role:'Pertanyaan Ya/Tidak (普通形[ふつうけい])',literal:'toko buka'},
    {ja:'==かどうか==、',role:'Penyemat Ya/Tidak',literal:'apakah atau tidak',focus:true},
    {ja:'電話[でんわ]で調[しら]べます',role:'Verba utama (cek/tahu)',literal:'mengecek lewat telepon'},
   ],
   contextSignals:['〜かどうか分[わ]かりません','〜かどうか調[しら]べます','N / な-adj (tanpa だ!)＋かどうか','Tanpa kata tanya WH!'],
  },
  formation:{
   heading:'Sambungkan bentuk biasa ke かどうか, tanpa だ pada nomina dan sifat な.',
   lead:'Inilah perbedaan terbesar ==〜かどうか== dibandingkan `と思[おも]う` (G106): **di depan かどうか, kopula だ pada nomina dan adjektiva な non-lampau afirmatif WAJIB DIHILANGKAN**! Jadi `休[やす]み==かどうか==` (bukan `休[やす]みだかどうか`!), `便利[べんり]==かどうか==` (bukan `便利[べんり]だかどうか`!). Tentu saja bentuk sopan `ます/です` juga tidak boleh dipakai di dalam klausa sisipan.',
   chainTitle:'Pertanyaan Ya/Tidak (普通形 tanpa だ) + かどうか + 分かる / 調べる',
   chainKind:'formula',
   steps:[
    {form:'V普通形[ふつうけい] · い-adj',label:'来[く]る · 開[あ]いている · おいしい'},
    {form:'N / な-adj (HAPUS だ!)',label:'休[やす]み · 便利[べんり] · 本当[ほんとう]'},
    {form:'==＋ かどうか== + V utama',label:'休[やす]みかどうか調[しら]べます',focus:true},
   ],
   tables:[
    {
     heading:'Tabel sambungan 普通形[ふつうけい] ＋ かどうか (cek aturan だ!)',
     headers:['Jenis predikat','Benar (✓)','Salah (✕)'],
     rows:[
      {
       cells:['Verba','彼[かれ]が==来[く]るかどうか==分[わ]かりません。','来[き]ますかどうか ×'],
       jaCols:[1,2],
       badge:{text:'普通形',tone:'mint'},
      },
      {
       cells:['Adjektiva い','サイズがあうか、==着[き]やすいかどうか==試[ため]します。','着[き]やすいですかどうか ×'],
       jaCols:[1,2],
       badge:{text:'普通形',tone:'mint'},
      },
      {
       cells:['Nomina','明日[あした]が==休[やす]みかどうか==確[たし]かめます。','休[やす]みだかどうか ×'],
       jaCols:[1,2],
       badge:{text:'Hapus だ!',tone:'sky'},
      },
      {
       cells:['Adjektiva な','この辺[あた]りが==静[しず]かかどうか==見[み]に行[い]きます。','静[しず]かだかどうか ×'],
       jaCols:[1,2],
       badge:{text:'Hapus だ!',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan anti-tabrakan paling penting di Unit 16:** **〜かどうか** HANYA untuk pertanyaan **Ya/Tidak**! Begitu ada kata tanya seperti **いつ, どこ, だれ, 何時[なんじ], いくら**, **JANGAN pernah tambahkan どうか**—cukup pakai **か** saja (G110): `何時[なんじ]に始[はじ]まる==か==` ✓ (BUKAN `何時[なんじ]に始[はじ]まるかどうか` ×)!',
   qa:[
    {speaker:'A',ja:'今日[きょう]、美術館[びじゅつかん]は開[あ]いていますか。',translation:'Hari ini museum seninya buka nggak?'},
    {speaker:'B',ja:'うーん、月曜日[げつようび]だから==開[あ]いているかどうか==分[わ]かりません。ネットで調[しら]べてみますね。',translation:'Hmm, karena hari Senin, saya nggak tahu apakah buka atau tidak. Coba saya cek di internet ya.'},
   ],
  },
  examples:{
   heading:'Sangat sering muncul di kehidupan sehari-hari saat mengecek jadwal, ketersediaan kursi, kecocokan produk, atau kebenaran kabar.',
   lead:'Perhatikan: di percakapan cepat penutur asli kadang menyingkat `〜かどうか` menjadi `〜か` saja, tetapi di JLPT N4 bentuk lengkap **〜かどうか** adalah sinyal baku untuk pertanyaan Ya/Tidak!',
   sentence:{
    label:'Kalimat · Mengecek ketersediaan sebelum memesan',
    ja:'週末[しゅうまつ]に席[せき]が空[あ]いている==かどうか==、レストランに電話[でんわ]して聞[き]きました。',
    translation:'Saya menelepon restoran untuk menanyakan apakah ada kursi kosong akhir pekan ini atau tidak.',
    note:'空[あ]いている (bentuk biasa) + かどうか disisipkan sebagai hal yang ditanyakan.',
   },
   dialogue:{
    label:'Percakapan · Memastikan keikutsertaan teman',
    turns:[
     {speaker:'A',ja:'来週[らいしゅう]のバーベキュー、ケンさんも参加[さんか]する？',translation:'Barbeku minggu depan, Ken juga ikutan nggak?'},
     {speaker:'B',ja:'まだ仕事[しごと]の予定[よてい]が出[で]ていないから、==行[い]けるかどうか==分[わ]からないんだって。',translation:'Katanya jadwal kerjanya belum keluar, jadi dia belum tahu apakah bisa ikut atau tidak.'},
    ],
    note:'行[い]けるかどうか分[わ]からない menyematkan pertanyaan potensial ke dalam kalimat laporan.',
   },
   reading:{
    label:'Bacaan singkat · Memilih kamar apartemen baru',
    ja:'引[ひ]っ越[こ]しのために、新[あたら]しいアパートを探[さが]しています。駅[えき]から近[ちか]い==かどうか==も大事[だいじ]ですが、夜[よる]に周[まわ]りが==静[しず]かかどうか==も気[き]になります。今度[こんど]の日曜日[にちようび]に実際[じっさい]に見[み]に行[い]って、住[す]みやすい==かどうか==確[たし]かめるつもりです。',
    translation:'Untuk pindahan, saya sedang mencari apartemen baru. Dekat tidaknya dari stasiun memang penting, tapi saya juga peduli apakah lingkungannya tenang pada malam hari atau tidak. Hari Minggu nanti rencananya saya akan datang melihat langsung untuk memastikan apakah nyaman ditinggali atau tidak.',
    note:'近[ちか]いかどうか (い-adj), 静[しず]かかどうか (な-adj tanpa だ!), dan 住[す]みやすいかどうか (い-adj).',
   },
   comparison:{
    heading:'Perbandingan · 〜かどうか (Ya/Tidak · G109) vs Kata tanya＋か (WH · G110)',
    columns:[
     {label:'〜かどうか (G109)',tone:'mint'},
     {label:'Kata tanya＋か (G110)',tone:'sky'},
    ],
    rows:[
     {aspect:'Jenis pertanyaan',cells:['Pertanyaan **Ya / Tidak** (tanpa kata tanya)','Pertanyaan **informasi khusus** (`いつ・どこ・何時[なんじ]・だれ・いくら`)']},
     {aspect:'Aturan だ',cells:['**HAPUS だ** pada N/な-adj (`休[やす]みかどうか`)','**HAPUS だ** pada N/な-adj (`いくらか`)']},
     {aspect:'Contoh',ja:true,cells:['明日[あした]==雨[あめ]かどうか==分[わ]からない。','==いつ==出発[しゅっぱつ]する==か==分[わ]からない。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'HAPUS だ setelah nomina dan adjektiva な sebelum かどうか!',
     wrong:'このパソコンが便利[べんり]だかどうか使[つか]ってみないと分[わ]かりません。',
     right:'このパソコンが==便利[べんり]かどうか==使[つか]ってみないと分[わ]かりません。',
     reason:'Beda dengan `と思[おも]う`, sebelum **かどうか** kopula **だ wajib dihapus** (`便利[べんり]かどうか`, `休[やす]みかどうか`)!',
    },
    {
     kind:'boundary',
     badge:'JANGAN gabungkan かどうか dengan kata tanya (いつ・どこ・何時)!',
     wrong:'映画[えいが]が何時[なんじ]に始[はじ]まるかどうか知[し]っていますか。',
     right:'映画[えいが]が==何時[なんじ]に始[はじ]まるか==知[し]っていますか。',
     reason:'Begitu ada kata tanya seperti **何時[なんじ]**, itu bukan pertanyaan Ya/Tidak lagi—hapus `どうか` dan cukup pakai **か** (G110)!',
    },
   ],
  },
  writing:{
   heading:'Tulis satu hal yang belum kamu ketahui atau ingin kamu pastikan (apakah … atau tidak) memakai 〜かどうか!',
   prompt:'Tulis 1–2 kalimat memakai 普通形[ふつうけい] (tanpa だ) + かどうか + 分[わ]かりません / 調[しら]べます.',
   starter:'（pertanyaan Ya/Tidak 普通形[ふつうけい] tanpa だ）==かどうか==、（分[わ]かりません / 調[しら]べます）。',
   aids:[
    {ja:'〜かどうか分[わ]かりません',meaning:'tidak tahu apakah… atau tidak'},
    {ja:'〜かどうか調[しら]べます',meaning:'mengecek apakah… atau tidak'},
    {ja:'開[あ]いているかどうか',meaning:'apakah buka atau tidak'},
    {ja:'休[やす]みかどうか',meaning:'apakah libur atau tidak'},
    {ja:'間[ま]に合[あ]うかどうか',meaning:'apakah sempat atau tidak'},
   ],
   placeholder:'Tulis pertanyaan Ya/Tidak sisipan dengan 〜かどうか di sini…',
   rubric:[
    'Menggunakan bentuk biasa tanpa ます/です dan menghapus だ pada N/な-adj sebelum かどうか.',
    'Hanya dipakai untuk pertanyaan Ya/Tidak (tidak digabung kata tanya WH).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'V普通形[ふつうけい] / い-adj + ==かどうか==',isJa:true},
    {key:'N / な-adj',value:'N / な-adj (**tanpa だ!**) + ==かどうか==',isJa:true},
    {key:'Verba utama',value:'分[わ]かる · 知[し]っている · 調[しら]べる · 聞[き]く',isJa:true},
    {key:'Larangan!',value:'Ada kata tanya (`いつ・どこ`) → pakai ==か== saja (G110)',isJa:true},
   ],
   exceptionTitle:'Hapus だ & jangan campur kata tanya!',
   exceptionBody:'`休[やす]みだかどうか` × → **休[やす]みかどうか** ✓. `どこへ行[い]くかどうか` × → **どこへ行[い]くか** ✓!',
   reminder:{ja:'明日[あした]の会議[かいぎ]に出[で]られる==かどうか==、後[あと]で連絡[れんらく]します。',translation:'Apakah saya bisa hadir rapat besok atau tidak, nanti akan saya kabari.'},
   relatedTitle:'Keluarga klausa tanya sisipan',
   related:[
    {ja:'Kata tanya＋か',meaning:'pertanyaan WH sisipan (G110)'},
    {ja:'〜と思[おも]う',meaning:'pendapat pribadi (pakai だ!)'},
    {ja:'〜ということ',meaning:'mengemas pernyataan jadi nomina'},
   ],
  },
  practiceLead:'Ubah pertanyaan Ya/Tidak ke bentuk biasa tanpa ます/です (dan hapus だ pada N/な-adj) sebelum かどうか, serta jangan gabungkan dengan kata tanya WH.',
 },

 G110:{
  id:'G110',
  strandLabel:'Informasi & Struktur Kalimat · Pertanyaan WH Sisipan (Kata tanya＋か)',
  meaning:{
   heading:'Menyematkan pertanyaan dengan kata tanya khusus ke dalam kalimat yang lebih besar.',
   lead:'Pasangan langsung G109! Begitu kamu ingin bilang “Tolong beri tahu **jam berapa acaranya mulai**”, “Saya lupa **di mana saya meletakkan kunci**”, atau “Mari kita putuskan **siapa yang bertugas**”, bungkus klausa kata tanya itu dengan **普通形[ふつうけい] + **==か== (tanpa `どうか`)!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa kata tanya (WH + 普通形 tanpa だ)',
    leftJa:'会議[かいぎ]が何時[なんじ]に始[はじ]まる',
    leftSub:'Jam berapa rapat mulai',
    bridgeJa:'==か==',
    bridgeLabel:'Penyemat WH (tanpa どうか!)',
    rightLabel:'Predikat utama (tahu / beri tahu / cek)',
    rightJa:'教[おし]えてください。',
    rightSub:'Tolong beri tahu saya.',
   },
   breakdownTitle:'Bedah peran kalimat · kata tanya + 普通形 (tanpa だ) + か + V',
   tokens:[
    {ja:'会議[かいぎ]が何時[なんじ]に',role:'Kata tanya informasi (WH)',literal:'rapat jam berapa'},
    {ja:'始[はじ]まる==か==、',role:'Bentuk biasa + か',literal:'mulai (sisipan)',focus:true},
    {ja:'教[おし]えてください',role:'Predikat utama',literal:'tolong beri tahu'},
   ],
   contextSignals:['いつ〜か分[わ]かりません','どこに〜か忘[わす]れました','何時[なんじ]に〜か教[おし]えて','いくら＋か (tanpa だ!)'],
  },
  formation:{
   heading:'Sambungkan klausa kata tanya dalam bentuk biasa ke か tanpa どうか.',
   lead:'Aturannya persis sejajar dengan G109: **(1)** Di dalam klausa sisipan selalu pakai **bentuk biasa (普通形[ふつうけい])**, bukan `ます/です`; **(2)** Setelah nomina atau adjektiva な non-lampau afirmatif (termasuk kata tanya nomina seperti **いくら**, **だれ**, **どれ**, **何[なに]**!), **HAPUS だ** (`チケットが==いくらか==`, `==誰[だれ]が担当[たんとう]か==`); **(3)** Hanya ==か==, dilarang menambahkan `どうか`!',
   chainTitle:'Kata tanya (いつ・どこ・だれ・いくら…) + 普通形 (tanpa だ) + か + V',
   chainKind:'formula',
   steps:[
    {form:'V普通形[ふつうけい] · い-adj',label:'どこへ行[い]く · どのくらい遠[とお]い'},
    {form:'N / な-adj / いくら (HAPUS だ!)',label:'チケットがいくら · 誰[だれ]が担当[たんとう]'},
    {form:'==＋ か== + 分[わ]かる / 教[おし]える',label:'どこへ行[い]くか決[き]めました',focus:true},
   ],
   tables:[
    {
     heading:'Contoh Kata tanya ＋ か lintas jenis kata tanya',
     headers:['Kata tanya','Contoh kalimat','Catatan bentuk'],
     rows:[
      {
       cells:['いつ / 何時[なんじ]に','パーティーが==何時[なんじ]に始[はじ]まるか==知[し]っていますか。','Verba bentuk biasa (`始[はじ]まる`) + `か`.'],
       jaCols:[1],
       badge:{text:'Waktu',tone:'mint'},
      },
      {
       cells:['どこ / どうやって','駅[えき]まで==どうやって行[い]くか==地図[ちず]で調[しら]べます。','Verba bentuk biasa (`行[い]く`) + `か`.'],
       jaCols:[1],
       badge:{text:'Tempat / Cara',tone:'sky'},
      },
      {
       cells:['いくら / だれ / 何[なに]','このチケットが==いくらか==分[わ]かりません。','Nomina/kata tanya langsung ke **か** (HAPUS だ!).'],
       jaCols:[1],
       badge:{text:'Tanpa だ!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Bonus partikel objek を setelah か:** Dalam tulisan yang lebih rapi atau saat memperjelas objek, kamu boleh menyisipkan **を** tepat sesudah `か` (`==何[なに]を買[か]うかを==決[き]めます`, `==誰[だれ]が来[く]るかを==確認[かくにん]します`), atau langsung tanpa `を` (`何[なに]を買[か]うか決[き]めます`)—keduanya benar dan sering muncul di bacaan N4!',
   qa:[
    {speaker:'A',ja:'すみません、この書類[しょるい]を==どこに出[だ]せばいいか==教[おし]えていただけますか。',translation:'Permisi, boleh tolong beri tahu ke mana sebaiknya saya menyerahkan dokumen ini?'},
    {speaker:'B',ja:'はい、二階[にかい]の受付[うけつけ]ですよ。',translation:'Ya, di resepsionis lantai dua ya.'},
   ],
  },
  examples:{
   heading:'Salah satu pola paling berguna untuk bertanya sopan, merencanakan perjalanan, dan melapor hal yang lupa/belum jelas.',
   lead:'Perhatikan ungkapan emas untuk meminta petunjuk: **どこへ〜ばいいか / どうやって〜たらいいか** (“sebaiknya pergi ke mana / caranya bagaimana”) + `教[おし]えてください`!',
   sentence:{
    label:'Kalimat · Lupa menaruh barang',
    ja:'家[いえ]の鍵[かぎ]を==どこに置[お]いたか==、思[おも]い出[だ]せません。',
    translation:'Saya tidak bisa mengingat di mana saya menaruh kunci rumah.',
    note:'どこに置[お]いた (lampau biasa) + か disematkan sebelum 思[おも]い出[だ]せません.',
   },
   dialogue:{
    label:'Percakapan · Merencanakan liburan bersama teman',
    turns:[
     {speaker:'A',ja:'次[つぎ]の連休[れんきゅう]、もう==どこへ行[い]くか==決[き]めた？',translation:'Libur panjang nanti sudah mutusin mau pergi ke mana?'},
     {speaker:'B',ja:'まだなんだ。温泉[おんせん]にしようか海[うみ]にしようか迷[まよ]っていて、まず予算[よさん]が==いくらか==計算[けいさん]してみるよ。',translation:'Belum nih. Masih bingung mau ke onsen atau pantai, pertama mau coba hitung dulu anggarannya berapa.'},
    ],
    note:'どこへ行[い]くか (verba) dan いくらか (kata tanya nomina tanpa だ!) muncul alami dalam satu percakapan.',
   },
   reading:{
    label:'Bacaan singkat · Menyiapkan rapat tim proyek',
    ja:'来月[らいげつ]のイベントに向[む]けて、今日[きょう]のミーティングで役割[やくわり]を決[き]めました。まず、==誰[だれ]が司会[しかい]をするか==、そして会場[かいじょう]の準備[じゅんび]を==何時[なんじ]から始[はじ]めるか==を話[はな]し合[あ]いました。参加[さんか]する人[ひと]が==何人[なんにん]いるか==も明日[あした]までに確認[かくにん]する予定[よてい]です。',
    translation:'Menjelang acara bulan depan, dalam rapat hari ini kami membagi peran. Pertama kami mendiskusikan siapa yang akan menjadi MC, lalu mulai jam berapa persiapan tempat akan dimulai. Berapa orang peserta yang hadir juga rencananya akan kami pastikan paling lambat besok.',
    note:'Tiga klausa WH sisipan sekaligus: 誰[だれ]が〜か, 何時[なんじ]から〜か, dan 何人[なんにん]いるか.',
   },
   comparison:{
    heading:'Perbandingan · Kata tanya＋か (G110) vs 〜かどうか (G109)',
    columns:[
     {label:'Kata tanya＋か (G110)',tone:'mint'},
     {label:'〜かどうか (G109)',tone:'sky'},
    ],
    rows:[
     {aspect:'Ada kata tanya?',cells:['**YA** (`いつ・どこ・だれ・何[なに]・いくら`)','**TIDAK** (pertanyaan Ya / Tidak murni)']},
     {aspect:'Akhiran klausa',cells:['Cukup **か** (dilarang tambah `どうか`!)','Memakai **かどうか**']},
     {aspect:'Contoh',ja:true,cells:['店[みせ]が==どこにあるか==知[し]っていますか。','店[みせ]が==開[あ]いているかどうか==知[し]っていますか。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'JANGAN tambahkan どうか jika sudah ada kata tanya!',
     wrong:'次[つぎ]のバスがいつ来[く]るかどうか分[わ]かりません。',
     right:'次[つぎ]のバスが==いつ来[く]るか==分[わ]かりません。',
     reason:'Karena ada kata tanya **いつ**, cukup gunakan **か** saja—menambahkan `どうか` membuat kalimatnya salah tata bahasa!',
    },
    {
     kind:'boundary',
     badge:'Gunakan bentuk biasa tanpa ます/です dan hapus だ sebelum か!',
     wrong:'パーティーが何時[なんじ]に始[はじ]まりますか教[おし]えてください。',
     right:'パーティーが==何時[なんじ]に始[はじ]まるか==教[おし]えてください。',
     reason:'Di dalam klausa sisipan sebelum **か**, ubah `始[はじ]まります` menjadi bentuk biasa **始[はじ]まる**, dan hapus `だ` pada nomina (`いくらか`, bukan `いくらだか`)!',
    },
   ],
  },
  writing:{
   heading:'Tulis satu hal yang ingin kamu tanyakan, cari tahu, atau putuskan (kapan / di mana / siapa / berapa) memakai Kata tanya＋か!',
   prompt:'Tulis 1–2 kalimat memakai kata tanya (いつ・どこ・何時[なんじ]・いくら・だれ) + 普通形[ふつうけい] + か + V.',
   starter:'（kata tanya + 普通形[ふつうけい] tanpa だ）==か==、（教[おし]えてください / 分[わ]かりません / 決[き]めます）。',
   aids:[
    {ja:'何時[なんじ]に始[はじ]まるか',meaning:'jam berapa mulai'},
    {ja:'どこにあるか',meaning:'ada di mana'},
    {ja:'いくらか',meaning:'berapa harganya'},
    {ja:'誰[だれ]が来[く]るか',meaning:'siapa yang datang'},
    {ja:'どうやって行[い]くか',meaning:'bagaimana cara perginya'},
   ],
   placeholder:'Tulis pertanyaan WH sisipan dengan Kata tanya＋か di sini…',
   rubric:[
    'Menggunakan bentuk biasa tanpa ます/です dan tanpa だ pada N/な-adj sebelum か.',
    'Tidak menambahkan どうか ketika klausa mengandung kata tanya.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'Kata tanya + V普通形[ふつうけい] / い-adj + ==か==',isJa:true},
    {key:'N / な-adj',value:'Kata tanya + N / な-adj (**tanpa だ!**) + ==か==',isJa:true},
    {key:'Dilarang!',value:'Kata tanya + ==どうか== × (cukup ==か== saja!)',isJa:true},
    {key:'Verba utama',value:'分[わ]かる · 教[おし]える · 調[しら]べる · 決[き]める · 忘[わす]れる',isJa:true},
   ],
   exceptionTitle:'Tanpa どうか, tanpa ます/です, tanpa だ!',
   exceptionBody:'`何時[なんじ]に始[はじ]まるかどうか` × → **何時[なんじ]に始[はじ]まるか** ✓. `いくらか` ✓ (bukan `いくらだか`!).',
   reminder:{ja:'駅[えき]まで==どのくらいかかるか==調[しら]べておきます。',translation:'Saya akan mengecek dulu kira-kira butuh berapa lama ke stasiun.'},
   relatedTitle:'Keluarga klausa tanya sisipan',
   related:[
    {ja:'〜かどうか',meaning:'pertanyaan Ya/Tidak sisipan (G109)'},
    {ja:'〜と言[い]う',meaning:'mengutip ucapan (G107)'},
    {ja:'〜ということ',meaning:'mengemas fakta/makna (G112)'},
   ],
  },
  practiceLead:'Gunakan bentuk biasa (tanpa ます/です dan tanpa だ pada N/な-adj) + か saja—jangan tambahkan どうか—untuk menyematkan pertanyaan ber-kata tanya.',
 },

 G111:{
  id:'G111',
  strandLabel:'Informasi & Struktur Kalimat · Memperkenalkan Nama & Isi (という＋N)',
  meaning:{
   heading:'Memperkenalkan nama yang belum dikenal atau menjelaskan isi suatu kabar.',
   lead:'Mau bercerita tentang kedai bernama “Aozora” yang temanmu belum pernah dengar, atau tentang **kabar bahwa lokasi rapat berubah**? Pakailah ==〜という＋Nomina==! Di depan nomina kategori (`店[みせ]`, `人[ひと]`, `町[まち]`) ia berarti **“yang bernama …”**; di depan nomina informasi (`連絡[れんらく]`, `ニュース`, `話[はなし]`) ia berarti **“yang berisi kabar bahwa …”**!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Nama diri / Klausa isi',
    leftJa:'「青空[あおぞら]」',
    leftSub:'Nama kedai yang belum dikenal',
    bridgeJa:'==という==',
    bridgeLabel:'“yang bernama / yang berisi”',
    rightLabel:'Nomina kategori / informasi',
    rightJa:'カフェへ行[い]きました。',
    rightSub:'Saya pergi ke kafe tersebut.',
   },
   breakdownTitle:'Bedah peran kalimat · (Nama / Klausa) + という + Nomina',
   tokens:[
    {ja:'「青空[あおぞら]」',role:'Nama yang diperkenalkan',literal:'“Aozora”'},
    {ja:'==という==',role:'Penghubung penerang nomina',literal:'yang bernama',focus:true},
    {ja:'カフェ',role:'Nomina kategori',literal:'kafe'},
   ],
   contextSignals:['「名前[なまえ]」という＋N (bernama…)','普通形[ふつうけい]＋という＋連絡[れんらく]/ニュース','Nama: tanpa だ!','Isi klausa N/な-adj: pakai だ!'],
  },
  formation:{
   heading:'Letakkan という di antara nama atau klausa isi dan nomina yang diterangkan.',
   lead:'Inilah detail kecil yang membedakan pelajar N4 yang teliti: **(1) Saat memperkenalkan NAMA langsung** (`「さくら」`, `田中[たなか]`, `おにぎり`), **JANGAN tambahkan だ** (`「さくら」==という==店[みせ]`, BUKAN `「さくら」だという店[みせ]`). **(2) Saat menerangkan ISI BERITA berupa klausa lengkap** berakhiran nomina/adjektiva な, **PERTAHANKAN だ** (`明日[あした]は休[やす]み==だという==連絡[れんらく]`)!',
   chainTitle:'Nama (tanpa だ) / Klausa isi (普通形 + だ) + という + Nomina',
   chainKind:'formula',
   steps:[
    {form:'Fungsi 1 · Nama: 「青空[あおぞら]」 · 田中[たなか]',label:'Langsung + という (TANPA だ!)'},
    {form:'Fungsi 2 · Isi: 会場[かいじょう]が変[か]わる · 休[やす]みだ',label:'Klausa 普通形[ふつうけい] (N/な-adj PAKAI だ!)'},
    {form:'==＋ という ＋ Nomina==',label:'「青空[あおぞら]」という店[みせ] · 休[やす]みだという連絡[れんらく]',focus:true},
   ],
   tables:[
    {
     heading:'Dua fungsi emas 〜という＋Nomina di JLPT N4',
     headers:['Fungsi','Contoh kalimat','Aturan だ'],
     rows:[
      {
       cells:['1. Memperkenalkan nama/istilah','駅[えき]の前[まえ]に「さくら」==というレストラン==ができました。','**TANPA だ!** Langsung `Nama + という + N`.'],
       jaCols:[1],
       badge:{text:'Nama (tanpa だ)',tone:'mint'},
      },
      {
       cells:['2. Menjelaskan isi kabar (V / い-adj)','会場[かいじょう]が==変[か]わるという連絡[れんらく]==が来[き]ました。','Klausa bentuk biasa (`変[か]わる`) + `という` + nomina info.'],
       jaCols:[1],
       badge:{text:'Isi info',tone:'sky'},
      },
      {
       cells:['3. Isi kabar (N / な-adj)','明日[あした]は==休[やす]みだというメール==が届[とど]きました。','**WAJIB だ!** Karena `明日[あした]は休[やす]みだ` adalah klausa pernyataan utuh.'],
       jaCols:[1],
       badge:{text:'Isi (wajib だ!)',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Jangan tertukar dengan G107 (`〜と言[い]う`)!** **〜と言[い]う** (G107) berdiri sebagai **predikat di akhir kalimat** (“berkata / disebut”). Sedangkan **〜という＋Nomina** (G111) selalu berdiri **di tengah kalimat untuk menerangkan nomina** tepat di belakangnya (`〜という人[ひと]`, `〜という映画[えいが]`, `〜というニュース`)!',
   qa:[
    {speaker:'A',ja:'さっき、田中[たなか]さん==という方[かた]==からお電話[でんわ]がありましたよ。',translation:'Barusan ada telepon dari seseorang bernama Tanaka-san lho.'},
    {speaker:'B',ja:'あ、ありがとうございます！折[お]り返[かえ]し電話[でんわ]しますね。',translation:'Oh, terima kasih! Akan saya telepon balik ya.'},
   ],
  },
  examples:{
   heading:'Sangat sering dipakai di kantor (menyampaikan pesan penelepon baru), rekomendasi film/restoran, dan artikel berita.',
   lead:'Perhatikan: kata `という` di sini hampir selalu ditulis dengan **hiragana** (`という`), bukan kanji `と言[い]う`, karena berfungsi sebagai penghubung tata bahasa penerang nomina!',
   sentence:{
    label:'Kalimat · Memperkenalkan nama toko kepada teman',
    ja:'きのう、駅[えき]の近[ちか]くにある「青空[あおぞら]」==というパン屋[や]==へ行[い]きました。',
    translation:'Kemarin saya pergi ke toko roti bernama “Aozora” yang ada di dekat stasiun.',
    note:'「青空[あおぞら]」 (nama tanpa だ) + という + パン屋[や] (nomina kategori).',
   },
   dialogue:{
    label:'Percakapan · Menyampaikan isi email pengumuman',
    turns:[
     {speaker:'A',ja:'さっき学校[がっこう]からメールが来[き]たけど、何[なに]かあったの？',translation:'Barusan ada email dari sekolah, ada apa ya?'},
     {speaker:'B',ja:'台風[たいふう]が近[ちか]づいているので、明日[あした]の授業[じゅぎょう]は==中止[ちゅうし]だという連絡[れんらく]==だったよ。',translation:'Itu pemberitahuan bahwa karena topan mendekat, kelas besok dibatalkan.'},
    ],
    note:'中止[ちゅうし]だ (klausa isi berakhiran nomina + だ!) + という連絡[れんらく].',
   },
   reading:{
    label:'Bacaan singkat · Rekomendasi kota kecil dari seorang teman',
    ja:'友達[ともだち]から、静[しず]かな温泉[おんせん]の町[まち]として人気[にんき]のある「白川[しらかわ]」==という町[まち]==を教[おし]えてもらいました。秋[あき]になると山[やま]全体[ぜんたい]が赤[あか]く染[そ]まる==という話[はなし]==を聞[き]いて、ぜひ行[い]ってみたくなりました。来月[らいげつ]の連休[れんきゅう]に予約[よやく]するつもりです。',
    translation:'Saya diberi tahu teman tentang sebuah kota bernama “Shirakawa” yang populer sebagai kota onsen tenang. Begitu mendengar cerita bahwa seluruh gunung berubah merah saat musim gugur, saya jadi ingin sekali ke sana. Rencananya saya akan memesan untuk libur panjang bulan depan.',
    note:'Memakai kedua fungsi sekaligus: 「白川[しらかわ]」という町[まち] (nama) dan 赤[あか]く染[そ]まるという話[はなし] (isi cerita).',
   },
   comparison:{
    heading:'Perbandingan · 〜という＋Nomina (G111) vs 〜ということ (G112)',
    columns:[
     {label:'〜という＋Nomina (G111)',tone:'mint'},
     {label:'〜ということ (G112)',tone:'sky'},
    ],
    rows:[
     {aspect:'Nomina di belakang',cells:['Nomina **spesifik** (`店[みせ]`, `人[ひと]`, `連絡[れんらく]`, `ニュース`, `話[はなし]`)','Nomina abstrak **こと** (fakta/gagasan utuh itu sendiri)']},
     {aspect:'Fokus makna',cells:['**Nama benda/orang** atau **wadah kabar** (email, berita, cerita)','**Isi fakta / makna kesimpulan** secara langsung']},
     {aspect:'Contoh',ja:true,cells:['会議[かいぎ]が==中止[ちゅうし]だという連絡[れんらく]==。','会議[かいぎ]が==中止[ちゅうし]だということ==を知[し]った。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Gunakan と (bukan を!) sebelum いう, dan hapus だ untuk nama langsung!',
     wrong:'近所[きんじょ]に「ひまわり」をいう花屋[はなや]があります。',
     right:'近所[きんじょ]に「ひまわり」==という花屋[はなや]==があります。',
     reason:'Penghubungnya selalu **という** (bukan `をいう`), dan untuk nama langsung **tidak memakai だ** (`「ひまわり」という花屋[はなや]`).',
    },
    {
     kind:'boundary',
     badge:'Pertahankan だ untuk klausa isi berakhiran nomina atau adjektiva な!',
     wrong:'明日[あした]は休[やす]みという連絡[れんらく]が来[き]ました。',
     right:'明日[あした]は==休[やす]みだという連絡[れんらく]==が来[き]ました。',
     reason:'Ketika menerangkan isi pesan berupa pernyataan lengkap (`明日[あした]は休[やす]みだ`), pertahankan **だ** sebelum **という連絡[れんらく]**!',
    },
   ],
  },
  writing:{
   heading:'Perkenalkan satu tempat/film favoritmu («nama» + という + N) atau satu kabar yang baru kamu terima (klausa + という + 連絡[れんらく]/ニュース)!',
   prompt:'Tulis 1–2 kalimat memakai 「〜」というN atau 普通形[ふつうけい] + という + 連絡[れんらく]/話[はなし]/ニュース.',
   starter:'「（nama）」==という==（kategori N）を（V）。',
   aids:[
    {ja:'「〜」という店[みせ]',meaning:'toko/kedai bernama “…”'},
    {ja:'〜という映画[えいが]',meaning:'film berjudul…'},
    {ja:'〜という人[ひと]',meaning:'orang bernama…'},
    {ja:'〜という連絡[れんらく]',meaning:'pemberitahuan bahwa…'},
    {ja:'〜というニュース',meaning:'berita bahwa…'},
   ],
   placeholder:'Tulis kalimat 〜という＋Nomina milikmu di sini…',
   rubric:[
    'Menggunakan という (bukan をいう) langsung di depan nomina.',
    'Tanpa だ untuk nama diri langsung, dan memakai だ untuk klausa isi berakhiran N/な-adj.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Nama diri',value:'「Nama」 (**tanpa だ!**) + ==という== + N',isJa:true},
    {key:'Isi kabar (V/い)',value:'V普通形[ふつうけい] / い-adj + ==という== + 連絡[れんらく]/ニュース',isJa:true},
    {key:'Isi kabar (N/な)',value:'N / な-adj + ==だという== + 連絡[れんらく]/話[はなし]',isJa:true},
    {key:'Posisi',value:'Menerangkan **nomina** di tengah kalimat (beda dari G107)'},
   ],
   exceptionTitle:'Cek dua aturan だ!',
   exceptionBody:'Nama langsung: **「さくら」という店[みせ]** (tanpa だ). Isi klausa N/な-adj: **休[やす]みだという連絡[れんらく]** (wajib だ!).',
   reminder:{ja:'昨日[きのう]、「みどり」==という喫茶店[きっさてん]==で本[ほん]を読[よ]みました。',translation:'Kemarin saya membaca buku di kedai kopi bernama “Midori”.'},
   relatedTitle:'Keluarga struktur informasi & nomina',
   related:[
    {ja:'〜ということ',meaning:'mengemas fakta/makna utuh (G112)'},
    {ja:'〜と言[い]う',meaning:'berkata / disebut (G107)'},
    {ja:'〜と思[おも]う',meaning:'berpendapat bahwa (G106)'},
   ],
  },
  practiceLead:'Gunakan という (bukan をいう) sebelum nomina: tanpa だ untuk nama langsung, dan pertahankan だ untuk klausa isi berakhiran nomina/adjektiva な.',
 },

 G112:{
  id:'G112',
  strandLabel:'Informasi & Struktur Kalimat · Mengemas Fakta & Makna (ということ)',
  meaning:{
   heading:'Mengemas satu pernyataan, fakta, atau kesimpulan utuh menjadi frasa nomina.',
   lead:'Bagaimana cara mengatakan “Saya baru tahu **fakta bahwa acara itu gratis**” atau menyimpulkan “Jadi, **artinya besok kita libur ya**”? Bungkus seluruh pernyataannya dengan ==普通形[ふつうけい] + ということ==! Berbeda dari `〜こと` biasa (yang membendakan aktivitas seperti `泳[およ]ぐこと`), **〜ということ** menonjolkan **isi fakta, kabar, atau makna dari satu kalimat utuh**.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa fakta / kesimpulan (普通形)',
    leftJa:'入場料[にゅうじょうりょう]が無料[むりょう]だ',
    leftSub:'Tiket masuknya gratis',
    bridgeJa:'==ということ==',
    bridgeLabel:'“fakta bahwa / artinya”',
    rightLabel:'Predikat utama (tahu / dengar / berarti)',
    rightJa:'を今[いま]知[し]りました。',
    rightSub:'Baru saja saya ketahui.',
   },
   breakdownTitle:'Bedah peran kalimat · klausa 普通形 + ということ + partikel',
   tokens:[
    {ja:'入場料[にゅうじょうりょう]が無料[むりょう]だ',role:'Isi fakta (普通形[ふつうけい] + だ!)',literal:'biaya masuk gratis'},
    {ja:'==ということ==を',role:'Dikemas jadi 1 objek nomina',literal:'fakta bahwa…',focus:true},
    {ja:'今[いま]知[し]りました',role:'Predikat utama',literal:'baru saja tahu'},
   ],
   contextSignals:['〜ということを知[し]りました','〜ということを聞[き]きました','つまり〜ということです (artinya…)','N / な-adj だ＋ということ'],
  },
  formation:{
   heading:'Sambungkan bentuk biasa lengkap ke ということ, termasuk だ pada nomina dan sifat な.',
   lead:'Aturan sambungannya 100% sama dengan klausa isi di G111: **普通形[ふつうけい] + **==ということ==. Jangan pernah memakai bentuk sopan `ます/です` di dalam klausa (`無料[むりょう]ですということ` ×), dan untuk nomina / adjektiva な non-lampau afirmatif **wajib memakai **==だ== (`無料[むりょう]==だ==ということ`, `便利[べんり]==だ==ということ`)—JANGAN ganti dengan `の` atau `な`!',
   chainTitle:'Klausa fakta (普通形 · N/な-adj wajib だ) + ということ (+ は / が / を / です)',
   chainKind:'formula',
   steps:[
    {form:'V普通形[ふつうけい] · い-adj',label:'時間[じかん]が変[か]わった · 難[むずか]しい'},
    {form:'N / な-adj + ==だ== (non-lampau)',label:'無料[むりょう]だ · 大切[たいせつ]だ (bukan の/な!)'},
    {form:'==＋ ということ==',label:'無料[むりょう]だということを知[し]った',focus:true},
   ],
   tables:[
    {
     heading:'Dua fungsi emas 〜ということ di JLPT N4',
     headers:['Fungsi','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['1. Fakta / kabar sebagai objek','来月[らいげつ]から店[みせ]が==閉[し]まるということ==を聞[き]きました。','Saya mendengar **fakta/kabar bahwa** toko itu akan tutup mulai bulan depan.'],
       jaCols:[1],
       badge:{text:'〜ということを',tone:'mint'},
      },
      {
       cells:['2. Menyimpulkan makna (“artinya…”)','つまり、明日[あした]は==来[こ]なくてもいいということ==ですね。','Jadi, **artinya** besok tidak usah datang pun tidak apa-apa ya.'],
       jaCols:[1],
       badge:{text:'つまり〜ということだ',tone:'sky'},
      },
      {
       cells:['3. Sebagai subjek kalimat','毎日[まいにち]続[つづ]けるのが==大切[たいせつ]だということ==が分[わ]かりました。','Saya jadi mengerti **fakta bahwa** berlatih terus tiap hari itu penting.'],
       jaCols:[1],
       badge:{text:'〜ということが',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Pembeda tajam `〜こと` vs `〜ということ`:** Untuk membendakan **tindakan/hobi** (`趣味[しゅみ]は本[ほん]を読[よ]む==こと==です` = “Hobi saya membaca buku”), pakai **〜こと** biasa. Untuk membendakan **proposisi/fakta/kabar/kesimpulan** yang bisa dibenarkan atau disimpulkan (`彼[かれ]が転勤[てんきん]する==ということ==を聞[き]いた` = “Saya dengar fakta bahwa ia dipindahtugaskan”), pakai **〜ということ**!',
   qa:[
    {speaker:'A',ja:'今週[こんしゅう]の土曜日[どようび]は祝日[しゅくじつ]なので、図書館[としょかん]は閉[し]まっていますよ。',translation:'Hari Sabtu minggu ini tanggal merah, jadi perpustakaan tutup lho.'},
    {speaker:'B',ja:'えっ、そうなんですか！==閉[し]まっているということ==を全然[ぜんぜん]知[し]りませんでした。教[おし]えてくれてありがとうございます！',translation:'Eh, benarkah?! Saya sama sekali tidak tahu fakta bahwa perpustakaannya tutup. Makasih sudah kasih tahu!'},
   ],
  },
  examples:{
   heading:'Sangat ampuh dalam bacaan N4, diskusi kerja, mengonfirmasi kesimpulan, dan menceritakan hal baru yang baru disadari.',
   lead:'Hafalkan penanda kesimpulan favorit JLPT N4: **つまり〜ということです** (“Dengan kata lain / artinya adalah …”)—sering sekali muncul di kalimat terakhir paragraf bacaan!',
   sentence:{
    label:'Kalimat · Baru mengetahui sebuah fakta penting',
    ja:'この博物館[はくぶつかん]は学生[がくせい]なら==無料[むりょう]だということ==を、今日[きょう]初[はじ]めて知[し]りました。',
    translation:'Hari ini saya baru pertama kali tahu fakta bahwa museum ini gratis untuk pelajar.',
    note:'無料[むりょう]だ (nomina + だ!) + ということ + を知[し]りました.',
   },
   dialogue:{
    label:'Percakapan · Memastikan kesimpulan perubahan jadwal',
    turns:[
     {speaker:'A',ja:'会議[かいぎ]は一時間[いちじかん]遅[おく]れて、三時[さんじ]からになりましたよ。',translation:'Rapatnya mundur satu jam, jadi mulai pukul tiga ya.'},
     {speaker:'B',ja:'なるほど、つまり二時[にじ]までに戻[もど]らなくても==大丈夫[だいじょうぶ]だということ==ですね。助[たす]かります！',translation:'Oh begitu, artinya tidak kembali sebelum jam dua pun tidak masalah ya. Lega banget!'},
    ],
    note:'つまり〜ということですね adalah cara super sopan dan jernih untuk mengonfirmasi pemahaman.',
   },
   reading:{
    label:'Bacaan singkat · Pelajaran setelah tinggal sendiri',
    ja:'一人暮[ひとりぐ]らしを始[はじ]めて半年[はんとし]がたちました。毎日[まいにち]の料理[りょうり]や掃除[そうじ]を自分[じぶん]でやってみて、健康[けんこう]な生活[せいかつ]を続[つづ]けるのは思[おも]ったより==大変[たいへん]だということ==がよく分[わ]かりました。それと同時[どうじ]に、家族[かぞく]の支[ささ]えがどれほど==大切[たいせつ]だったかということ==にも気[き]づきました。',
    translation:'Sudah setengah tahun sejak saya mulai tinggal sendiri. Setelah mencoba memasak dan bersih-bersih sendiri setiap hari, saya sangat mengerti fakta bahwa menjaga hidup sehat itu lebih berat dari yang dibayangkan. Pada saat yang sama, saya juga menyadari betapa berharganya dukungan keluarga selama ini.',
    note:'大変[たいへん]だということ (fakta yang dipahami) menunjukkan kemasan gagasan utuh dalam paragraf reflektif.',
   },
   comparison:{
    heading:'Perbandingan · 〜ということ (Proposisi/Fakta) vs 〜こと (Aktivitas/Nominalisasi biasa)',
    columns:[
     {label:'〜ということ (G112)',tone:'mint'},
     {label:'〜こと (N5/N4 biasa)',tone:'sky'},
    ],
    rows:[
     {aspect:'Yang dikemas',cells:['**Fakta, kabar, atau kesimpulan** dari pernyataan utuh','**Aktivitas / tindakan** (`泳[およ]ぐこと`, `食[た]べること`)']},
     {aspect:'Bentuk N/な-adj',cells:['Memakai **だ** (`無料[むりょう]だということ`)','Tidak dipakai dengan `だ`']},
     {aspect:'Contoh',ja:true,cells:['彼[かれ]が合格[ごうかく]した==ということ==を知[し]った。','私[わたし]の趣味[しゅみ]は写真[しゃしん]を撮[と]る==こと==です。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Gunakan だ (bukan の atau な!) setelah N/な-adj sebelum ということ!',
     wrong:'このアプリが無料[むりょう]のということを知[し]りませんでした。',
     right:'このアプリが==無料[むりょう]だということ==を知[し]りませんでした。',
     reason:'Sebelum **ということ**, klausa nomina/adjektiva な afirmatif non-lampau wajib memakai **だ** (`無料[むりょう]だということ`, `便利[べんり]だということ`), bukan `の` atau `な`!',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai bentuk sopan ます/です di dalam klausa sebelum ということ!',
     wrong:'時間[じかん]が変[か]わりますということを聞[き]きました。',
     right:'時間[じかん]が==変[か]わるということ==を聞[き]きました。',
     reason:'Klausa di depan **ということ** wajib memakai **bentuk biasa (普通形[ふつうけい])** (`変[か]わる`, `無料[むりょう]だ`), lalu bentuk sopan ditaruh di ujung kalimat (`聞[き]きました`).',
    },
   ],
  },
  writing:{
   heading:'Tulis satu fakta yang baru kamu sadari atau satu kesimpulan (`つまり〜ということです`) memakai 〜ということ!',
   prompt:'Tulis 1–2 kalimat memakai 普通形[ふつうけい] + ということ (ingat だ untuk N/な-adj!).',
   starter:'（fakta 普通形[ふつうけい]）==ということ==を（知[し]りました / 分[わ]かりました）。',
   aids:[
    {ja:'〜ということを知[し]りました',meaning:'mengetahui fakta bahwa…'},
    {ja:'〜ということが分[わ]かりました',meaning:'mengerti fakta bahwa…'},
    {ja:'つまり〜ということです',meaning:'artinya / dengan kata lain…'},
    {ja:'無料[むりょう]だということ',meaning:'fakta bahwa gratis'},
    {ja:'大切[たいせつ]だということ',meaning:'fakta bahwa penting'},
   ],
   placeholder:'Tulis fakta atau kesimpulanmu dengan 〜ということ di sini…',
   rubric:[
    'Menggunakan bentuk biasa tanpa ます/です di depan ということ.',
    'Menyertakan だ (bukan の/な) pada predikat N/な-adj non-lampau afirmatif.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'V普通形[ふつうけい] / い-adj + ==ということ==',isJa:true},
    {key:'N / な-adj',value:'N / な-adj + ==だということ== (wajib だ!)',isJa:true},
    {key:'Fakta baru',value:'〜==ということ==を知[し]った / 分[わ]かった',isJa:true},
    {key:'Kesimpulan',value:'つまり〜==ということです== (artinya adalah…)',isJa:true},
   ],
   exceptionTitle:'Wajib 普通形 + だ (bukan の/な)!',
   exceptionBody:'`無料[むりょう]のということ` × · `無料[むりょう]ですということ` × → **無料[むりょう]だということ** ✓!',
   reminder:{ja:'毎日[まいにち]の練習[れんしゅう]が==大切[たいせつ]だということ==がよく分[わ]かりました。',translation:'Saya sangat mengerti fakta bahwa latihan setiap hari itu penting.'},
   relatedTitle:'Keluarga pengemasan informasi',
   related:[
    {ja:'〜という＋N',meaning:'nama / wadah pesan khusus (G111)'},
    {ja:'〜と思[おも]う',meaning:'pendapat pribadi (G106)'},
    {ja:'〜かどうか',meaning:'pertanyaan Ya/Tidak sisipan (G109)'},
   ],
  },
  practiceLead:'Gunakan bentuk biasa (dengan だ untuk N/な-adj, tanpa ます/です) sebelum ということ untuk mengemas fakta, kabar, atau kesimpulan utuh menjadi satu gagasan.',
 },
};
