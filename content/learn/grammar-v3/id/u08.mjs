export default {
 G047:{
  id:'G047',
  strandLabel:'Ungkapan Sopan · Memesan & Meminta',
  meaning:{
   heading:'Meminta barang atau memesan makanan dengan N をください.',
   lead:'Di restoran, toko, atau kasir di Jepang, cukup sebut barang yang kamu mau lalu tutup dengan **をください** (“Tolong beri saya … / Saya pesan …”). Sederhana, sopan, dan langsung beres!',
   beforeAfter:{
    beforeLabel:'Hanya menyebut nama menu',
    beforeText:'コーヒー',
    beforeIsJapanese:true,
    beforeSub:'Kopi (terlalu singkat, terkesan kurang sopan)',
    afterLabel:'Tambahkan をください',
    afterJa:'コーヒー==をください==。',
    afterSub:'Tolong kopinya satu. / Saya pesan kopi.',
   },
   breakdownTitle:'Bedah kalimat · barang + を + (jumlah) + ください',
   tokens:[
    {ja:'コーヒー==を==',role:'Barang / menu',literal:'kopi',focus:true},
    {ja:'二[ふた]つ',role:'Jumlah (opsional)',literal:'dua buah'},
    {ja:'==ください==',role:'Permintaan sopan',literal:'tolong berikan',focus:true},
   ],
  },
  formation:{
   heading:'Pasang N + を + (jumlah) + ください.',
   lead:'Kalau mau menyebut jumlahnya, taruh **angka pencacahnya di antara を dan ください** (**りんごを三[みっ]つください** = tolong apel 3 buah). Jangan menambahkan partikel lagi di belakang angkanya.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Barang / Menu',label:'N'},
    {form:'==を==',label:'Penanda objek',focus:true},
    {form:'(Jumlah) + ==ください==',label:'Tolong berikan',focus:true},
   ],
   workedParts:['お水[みず]','==を==','==ください==。'],
   workedTranslation:'Tolong minta air minum.',
   tables:[
    {
     heading:'Situasi harian memakai N をください',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {cells:['Pesan makanan','ラーメン==をください==。','Saya pesan ramen.'],jaCols:[1]},
      {cells:['Dengan jumlah','コーヒー==を==二[ふた]つ==ください==。','Tolong kopinya dua.'],jaCols:[1],badge:{text:'Dengan jumlah',tone:'mint'}},
      {cells:['Sambil menunjuk','これ==をください==。','Tolong yang ini.'],jaCols:[1]},
      {cells:['Lebih halus lagi','メニュー==をお願[ねが]いします==。','Boleh minta menunya? (lebih lembut)'],jaCols:[1],badge:{text:'Alternatif',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'ご注文[ちゅうもん]はお決[き]まりですか。',translation:'Sudah siap memesan?'},
    {speaker:'B',ja:'はい、カレーライス==を==一[ひと]つ==ください==。',translation:'Ya, tolong satu nasi kari.'},
   ],
  },
  examples:{
   heading:'Ungkapan survival nomor satu di kafe, toko, dan stasiun.',
   lead:'Baik saat memesan makanan, membeli tiket, maupun meminta brosur di resepsionis, **N をください** selalu aman dan sopan.',
   sentence:{
    label:'Kalimat · Di toko roti',
    ja:'すみません、このクロワッサン==を==二[ふた]つ==ください==。',
    translation:'Permisi, tolong croissant ini dua buah.',
    note:'Awali dengan すみません untuk memanggil pelayan dengan ramah.',
   },
   dialogue:{
    label:'Percakapan · Memesan di kafe',
    turns:[
     {speaker:'A',ja:'いらっしゃいませ。何[なに]になさいますか。',translation:'Selamat datang. Mau pesan apa?'},
     {speaker:'B',ja:'ホットコーヒー==を==一[ひと]つと、チーズケーキ==を==一[ひと]つ==ください==。',translation:'Tolong satu kopi panas dan satu cheesecake.'},
    ],
    note:'Kalau memesan dua jenis barang, sambung dengan と lalu tutup sekali saja dengan ください.',
   },
   reading:{
    label:'Bacaan singkat · Belanja buah di pasar',
    ja:'客[きゃく]：「すみません、そのりんご==を==三[みっ]つ==ください==。それから、バナナ==もください==。」\n店員[てんいん]：「はい、ありがとうございます。」',
    translation:'Pembeli: “Permisi, tolong apel itu tiga buah. Lalu pisang juga tolong.”\nPenjual: “Baik, terima kasih.”',
    note:'Saat menambah pesanan kedua, を boleh diganti も (バナナもください = pisang juga tolong).',
   },
   comparison:{
    heading:'N をください vs V てください',
    leftLabel:'N + をください',
    rightLabel:'V て + ください',
    rows:[
     {aspect:'Yang diminta',left:'**Benda / menu / tiket** (kata benda)',right:'**Tindakan** (tolong baca, tolong tunggu)'},
     {aspect:'Contoh',left:'地図[ちず]==をください==。',right:'ゆっくり話[はな]==してください==。',ja:true},
     {aspect:'Arti',left:'Tolong beri saya peta.',right:'Tolong bicara pelan-pelan.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Lupa partikel を',
     wrong:'お水[みず]ください。',
     right:'お水[みず]==をください==。',
     reason:'Dalam bentuk standar dan ujian N5, pastikan partikel objek **を** selalu tertulis di antara nomina dan ください.',
    },
    {
     kind:'boundary',
     badge:'Posisi jumlah salah',
     wrong:'二[ふた]つコーヒーをください。',
     right:'コーヒー==を==二[ふた]つ==ください==。',
     reason:'Jumlah diletakkan **setelah を** tepat sebelum ください, bukan di depan nama bendanya.',
    },
   ],
  },
  writing:{
   heading:'Coba pesan makanan dan minuman favoritmu.',
   prompt:'Tulis 2 kalimat pesanan restoran atau toko memakai N をください (sertakan jumlah pada salah satunya).',
   aids:[
    {ja:'〜をください',meaning:'tolong beri saya …'},
    {ja:'一[ひと]つ・二[ふた]つ',meaning:'satu / dua buah'},
    {ja:'お水[みず]',meaning:'air minum'},
    {ja:'これ',meaning:'yang ini'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan pola N + を + (jumlah) + ください dengan urutan yang tepat.',
    'Jumlah ditaruh setelah partikel を, bukan sebelum nama benda.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola dasar',value:'N + ==をください==',isJa:true},
    {key:'Dengan jumlah',value:'N + ==を== + Jumlah + ==ください==',isJa:true},
    {key:'Tambah item',value:'N + ==もください==',isJa:true},
    {key:'Versi halus',value:'N + ==をお願[ねが]いします==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Taruh **jumlahnya di antara を dan ください** (**りんごを二[ふた]つください**), dan gunakan **V てください** jika meminta tindakan.',
   reminder:{ja:'すみません、コーヒー==を==二[ふた]つ==ください==。',translation:'Permisi, tolong kopinya dua.'},
   relatedTitle:'Ungkapan di restoran & toko',
   related:[
    {ja:'〜をお願[ねが]いします',meaning:'tolong … (juga untuk jasa)'},
    {ja:'V てください',meaning:'tolong lakukan …'},
    {ja:'いくらですか',meaning:'berapa harganya?'},
   ],
  },
  practiceLead:'Perhatikan posisi partikel を dan letak angka pencacah tepat di antara を dan ください.',
 },

 G048:{
  id:'G048',
  strandLabel:'Kata Kerja · Ajakan',
  meaning:{
   heading:'Mengajak melakukan sesuatu bersama dengan V ましょう (“Ayo …”).',
   lead:'Kalau ingin mengajak teman atau rekan kerja secara sopan dan bersemangat—seperti **“Ayo makan!”** atau **“Ayo istirahat sebentar!”**—ganti akhiran **ます** menjadi **ましょう**.',
   beforeAfter:{
    beforeLabel:'Pernyataan biasa (～ます)',
    beforeText:'昼[ひる]ごはんを食[た]べます。',
    beforeIsJapanese:true,
    beforeSub:'Saya makan siang.',
    afterLabel:'Diubah jadi ajakan (ます → ましょう)',
    afterJa:'一緒[いっしょ]に昼[ひる]ごはんを食[た]べ==ましょう==。',
    afterSub:'Ayo kita makan siang bareng!',
   },
   breakdownTitle:'Bedah kalimat · akar kata kerja tetap, ganti ます → ましょう',
   tokens:[
    {ja:'一緒[いっしょ]に',role:'Penegas ajakan',literal:'bersama-sama'},
    {ja:'昼[ひる]ごはんを',role:'Objek',literal:'makan siang'},
    {ja:'食[た]べ==ましょう==',role:'Ajakan sopan',literal:'ayo makan!',focus:true},
   ],
  },
  formation:{
   heading:'Tukar ます menjadi ましょう—dan tambahkan か (ましょうか) untuk menawarkan bantuan.',
   lead:'Semua kata kerja mengikuti satu rumus tanpa pengecualian: **V ます → V ましょう**. Kalau ditambah **か** di akhir (**V ましょうか**), maknanya meluas jadi **“Bagaimana kalau kita…?”** atau **“Mau saya bantu…?”**.',
   chainTitle:'Perubahan ～ます → ～ましょう',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'行[い]きます / 休[やす]みます'},
    {form:'V ==ましょう==',label:'Ayo … (ajakan)',focus:true},
    {form:'V ==ましょうか==',label:'Mau saya bantu …? / Bagaimana kalau…'},
   ],
   tables:[
    {
     heading:'Dua fungsi utama ～ましょう dan ～ましょうか',
     headers:['Bentuk','Contoh kalimat','Arti & situasi'],
     rows:[
      {cells:['V ==ましょう==','少[すこ]し休[やす]み==ましょう==。','Ayo istirahat sebentar. (Mengajak langsung)'],jaCols:[1]},
      {cells:['V ==ましょう== (tanggapan)','はい、行[い]き==ましょう==！','Ya, ayo pergi! (Menyetujui ajakan)'],jaCols:[1],badge:{text:'Setuju',tone:'mint'}},
      {cells:['V ==ましょうか==','荷物[にもつ]を持[も]ち==ましょうか==。','Mau saya bantu bawakan barangnya? (Menawarkan bantuan)'],jaCols:[1],badge:{text:'Tawarkan',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'そろそろ帰[かえ]り==ましょう==か。',translation:'Bagaimana kalau kita pulang sekarang?'},
    {speaker:'B',ja:'はい、そうし==ましょう==。',translation:'Ya, ayo begitu!'},
   ],
  },
  examples:{
   heading:'Penutup hangat saat semua sudah sepakat atau siap bergerak.',
   lead:'Ungkapan singkat **そうしましょう** (“Ya, ayo begitu!”) sangat sering dipakai untuk menyetujui ide lawan bicara dengan antusias.',
   sentence:{
    label:'Kalimat · Memulai kegiatan',
    ja:'じゃ、日本語[にほんご]の勉強[べんきょう]を始[はじ]め==ましょう==。',
    translation:'Kalau begitu, ayo kita mulai belajar bahasa Jepang.',
    note:'Guru, pemandu, atau rekan kerja sering memakai V ましょう saat memulai sesi.',
   },
   dialogue:{
    label:'Percakapan · Menawarkan bantuan dengan ましょうか',
    turns:[
     {speaker:'A',ja:'重[おも]そうですね。手伝[てつだ]い==ましょうか==。',translation:'Kelihatannya berat ya. Mau saya bantu?'},
     {speaker:'B',ja:'すみません、お願[ねが]いします。',translation:'Maaf merepotkan, tolong ya.'},
    ],
    note:'Perhatikan pergeseran maknanya: dengan か, pembicara menawarkan diri melakukan aksi itu untuk lawan bicara.',
   },
   reading:{
    label:'Bacaan singkat · Istirahat di kantor',
    ja:'もう十二時[じゅうにじ]ですね。そろそろ昼[ひる]ごはんを食[た]べに行[い]き==ましょう==。駅[えき]の前[まえ]に新[あたら]しい店[みせ]ができましたよ。そこで食[た]べ==ましょう==。',
    translation:'Sudah jam dua belas ya. Yuk kita pergi makan siang sekarang. Ada restoran baru di depan stasiun lho. Ayo makan di sana.',
    note:'V ましょう terasa positif dan hangat ketika hubungan sudah akrab atau momennya sudah jelas.',
   },
   comparison:{
    heading:'V ましょう vs V ませんか',
    leftLabel:'V ましょう (“Ayo …”)',
    rightLabel:'V ませんか (“Maukah …?”)',
    rows:[
     {aspect:'Nuansa',left:'**Antusias & langsung** (berasumsi lawan bicara mau)',right:'**Lebih sopan & memberi ruang menolak**'},
     {aspect:'Cocok untuk',left:'Teman, rekan kerja dekat, atau **menyetujui ajakan**',right:'Mengajak pertama kali ke atasan / kenalan baru'},
     {aspect:'Contoh',left:'コーヒーを飲[の]み==ましょう==。',right:'コーヒーを飲[の]み==ませんか==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan tambah です',
     wrong:'一緒[いっしょ]に行[い]きましょうです。',
     right:'一緒[いっしょ]に行[い]き==ましょう==。',
     reason:'～ましょう sudah merupakan penutup sopan utuh—tidak pernah diikuti です.',
    },
    {
     kind:'boundary',
     badge:'Menolak ましょうか jangan kasar',
     wrong:'いいえ、持[も]ちません。',
     right:'いいえ、==大丈夫[だいじょうぶ]です==。',
     reason:'Saat menolak tawaran bantuan (持[も]ちましょうか), cukup jawab ramah dengan **いいえ、大丈夫[だいじょうぶ]です** (“Tidak usah, tidak apa-apa”).',
    },
   ],
  },
  writing:{
   heading:'Coba buat satu ajakan dan satu tawaran bantuan.',
   prompt:'Tulis 1 ajakan memakai V ましょう dan 1 tawaran bantuan memakai V ましょうか.',
   aids:[
    {ja:'一緒[いっしょ]に',meaning:'bersama-sama'},
    {ja:'休[やす]みましょう',meaning:'ayo istirahat'},
    {ja:'行[い]きましょう',meaning:'ayo pergi'},
    {ja:'手伝[てつだ]いましょうか',meaning:'mau saya bantu?'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Mengganti ます menjadi ましょう dengan tepat tanpa です tambahan.',
    'Membedakan ajakan langsung (ましょう) dan tawaran bantuan (ましょうか).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Ajakan',value:'V ます → V ==ましょう== (“Ayo …”)',isJa:true},
    {key:'Tawaran',value:'V ==ましょうか== (“Mau saya bantu …?”)',isJa:true},
    {key:'Setuju cepat',value:'はい、そうし==ましょう==。',isJa:true},
    {key:'Tolak tawaran',value:'いいえ、大丈夫[だいじょうぶ]です。',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan tambahkan **です** setelah ましょう. Untuk mengajak pertama kali dengan lebih halus, gunakan **V ませんか**.',
   reminder:{ja:'一緒[いっしょ]に昼[ひる]ごはんを食[た]べ==ましょう==。',translation:'Ayo makan siang bareng!'},
   relatedTitle:'Pola ajakan lainnya',
   related:[
    {ja:'V ませんか',meaning:'maukah …? (lebih sopan)'},
    {ja:'V ましょうか',meaning:'menawarkan bantuan / usul'},
    {ja:'V ませんか → ましょう',meaning:'pasangan ajak & setuju'},
   ],
  },
  practiceLead:'Ubah ます menjadi ましょう untuk mengajak atau menyetujui, dan tambahkan か (ましょうか) untuk menawarkan bantuan.',
 },

 G049:{
  id:'G049',
  strandLabel:'Kata Kerja · Ajakan Halus',
  meaning:{
   heading:'Mengajak dengan sopan sambil memberi ruang memilih: V ませんか.',
   lead:'Walaupun bentuknya negatif tanya (**～ませんか**), pola ini **bukan bertanya “kenapa tidak?”**, melainkan ajakan halus: **“Maukah kita … bersama?”**. Ini cara paling sopan untuk mengajak seseorang di Jepang.',
   beforeAfter:{
    beforeLabel:'Bertanya jadwal biasa (～ますか)',
    beforeText:'明日[あした]、映画[えいが]を見[み]ますか。',
    beforeIsJapanese:true,
    beforeSub:'Besok apakah kamu menonton film? (Hanya tanya rencana)',
    afterLabel:'Mengajak dengan sopan (～ませんか)',
    afterJa:'明日[あした]、一緒[いっしょ]に映画[えいが]を見[み]==ませんか==。',
    afterSub:'Besok maukah kita menonton film bersama?',
   },
   breakdownTitle:'Bedah kalimat · ajak dengan ませんか, terima dengan ましょう',
   tokens:[
    {ja:'一緒[いっしょ]に',role:'Penegas kebersamaan',literal:'bersama-sama'},
    {ja:'映画[えいが]を',role:'Objek',literal:'film'},
    {ja:'見[み]==ませんか==',role:'Ajakan halus',literal:'maukah menonton?',focus:true},
   ],
  },
  formation:{
   heading:'Ubah ます → ませんか; terima dengan ましょう, tolak dengan halus.',
   lead:'Pasangan klasiknya: A mengajak memakai **V ませんか**, lalu kalau setuju B menjawab **ええ、V ましょう** (“Ya, ayo!”). Kalau menolak, hindari bilang いいえ langsung—pakai **すみません、ちょっと…** (“Maaf, agak sulit…”).',
   chainTitle:'Mengubah kata kerja jadi ajakan halus',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'飲[の]みます / 行[い]きます'},
    {form:'V ==ませんか==',label:'Maukah …? (ajakan halus)',focus:true},
   ],
   tables:[
    {
     heading:'Cara mengajak, menerima, dan menolak dengan elegan',
     headers:['Peran','Contoh kalimat','Arti'],
     rows:[
      {cells:['Mengajak','今度[こんど]、一緒[いっしょ]に食事[しょくじ]し==ませんか==。','Lain kali maukah makan bersama?'],jaCols:[1]},
      {cells:['Menerima','いいですね！ぜひ行[い]き==ましょう==。','Ide bagus! Ayo banget!'],jaCols:[1],badge:{text:'Setuju',tone:'mint'}},
      {cells:['Menolak halus','すみません、土曜日[どようび]はちょっと…。','Maaf, kalau hari Sabtu saya agak berhalangan…'],jaCols:[1],badge:{text:'Halus',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'一緒[いっしょ]にコーヒーを飲[の]み==ませんか==。',translation:'Maukah kita minum kopi bareng?'},
    {speaker:'B',ja:'ええ、いいですね。飲[の]み==ましょう==。',translation:'Ya, boleh banget. Ayo!'},
   ],
  },
  examples:{
   heading:'Pilihan paling aman untuk mengajak rekan kerja, senior, maupun teman baru.',
   lead:'Karena **V ませんか** menghargai keputusan lawan bicara, orang Jepang selalu memakainya saat pertama kali melontarkan ajakan.',
   sentence:{
    label:'Kalimat · Mengajak makan siang',
    ja:'今日[きょう]、一緒[いっしょ]に昼[ひる]ごはんを食[た]べ==ませんか==。',
    translation:'Hari ini maukah kita makan siang bersama?',
    note:'Sopan, hangat, dan tidak memaksa lawan bicara.',
   },
   dialogue:{
    label:'Percakapan · Menolak dengan sopan',
    turns:[
     {speaker:'A',ja:'日曜日[にちようび]、一緒[いっしょ]に京都[きょうと]へ行[い]き==ませんか==。',translation:'Hari Minggu maukah pergi ke Kyoto bareng?'},
     {speaker:'B',ja:'すみません、日曜日[にちようび]は用事[ようじ]がありますから、ちょっと…。また今度[こんど]お願[ねが]いします。',translation:'Maaf, hari Minggu saya ada urusan jadi agak susah… Lain kali ya.'},
    ],
    note:'Menutup penolakan dengan また今度[こんど]お願[ねが]いします (“Lain kali ya”) menjaga hubungan tetap akrab.',
   },
   reading:{
    label:'Bacaan singkat · Pesan ke teman sekelas',
    ja:'アリさん、明日[あした]の午後[ごご]、図書館[としょかん]で一緒[いっしょ]にテストの勉強[べんきょう]をし==ませんか==。二時[にじ]ごろはどうですか。',
    translation:'Ari, besok siang maukah kita belajar bareng untuk ujian di perpustakaan? Sekitar jam dua bagaimana?',
    note:'Menggabungkan V ませんか dengan どうですか (“bagaimana?”) membuat ajakan terdengar sangat natural.',
   },
   comparison:{
    heading:'V ますか (bertanya rencana) vs V ませんか (mengajak)',
    leftLabel:'V ますか',
    rightLabel:'V ませんか',
    rows:[
     {aspect:'Maksud',left:'Sekadar **menanyakan kebiasaan / rencana**',right:'**Mengajak** melakukan sesuatu bersama'},
     {aspect:'Contoh',left:'お茶[ちゃ]を飲[の]==みますか==。',right:'お茶[ちゃ]を飲[の]==みませんか==。',ja:true},
     {aspect:'Arti',left:'Apakah kamu minum teh?',right:'Maukah minum teh bareng?'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Menerima ajakan jangan jawab はい、ません',
     wrong:'はい、見[み]ません。',
     right:'はい、==見[み]ましょう==。',
     reason:'Karena V ませんか adalah ajakan (bukan pertanyaan negatif), menerima ajakan selalu dijawab positif dengan **V ましょう**.',
    },
    {
     kind:'boundary',
     badge:'Menolak langsung いいえ、行きません terasa kaku',
     wrong:'いいえ、行[い]きません。',
     right:'すみません、==ちょっと…==。',
     reason:'Menolak ajakan teman secara mentah dengan いいえ、行[い]きません terdengar dingin—lebih sopan memakai すみません、ちょっと….',
    },
   ],
  },
  writing:{
   heading:'Coba ajak temanmu dengan sopan memakai V ませんか.',
   prompt:'Tulis 1 ajakan memakai V ませんか dan 1 balasan setuju memakai V ましょう.',
   aids:[
    {ja:'一緒[いっしょ]に',meaning:'bersama-sama'},
    {ja:'行[い]きませんか',meaning:'maukah pergi?'},
    {ja:'食[た]べませんか',meaning:'maukah makan?'},
    {ja:'いいですね',meaning:'ide bagus!'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Ajakan memakai bentuk V ませんか dengan intonasi/tanda sopan yang jelas.',
    'Jawaban setuju memakai V ましょう (bukan V ません).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Ajak halus',value:'（一緒[いっしょ]に）V ==ませんか==',isJa:true},
    {key:'Setuju',value:'いいですね！V ==ましょう==',isJa:true},
    {key:'Tolak halus',value:'すみません、ちょっと…',isJa:true},
    {key:'Bedakan',value:'V ますか = tanya info · V ==ませんか== = ajak',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan tertipu bentuk negatifnya: menerima **V ませんか** dijawab dengan **V ましょう**, bukan ません!',
   reminder:{ja:'一緒[いっしょ]に映画[えいが]を見[み]==ませんか==。',translation:'Maukah kita menonton film bersama?'},
   relatedTitle:'Pola ajakan lainnya',
   related:[
    {ja:'V ましょう',meaning:'ayo … (langsung / menyetujui)'},
    {ja:'V ましょうか',meaning:'bagaimana kalau / menawarkan bantuan'},
    {ja:'〜はどうですか',meaning:'bagaimana kalau …?'},
   ],
  },
  practiceLead:'Bedakan V ませんか (ajakan halus) dari V ますか (bertanya), dan ingat balasan setujunya adalah V ましょう.',
 },

 G050:{
  id:'G050',
  strandLabel:'Partikel · Daftar Lengkap',
  meaning:{
   heading:'Menyebut dua atau lebih benda secara lengkap dengan N₁ と N₂ (“dan”).',
   lead:'Saat kamu memesan makanan atau menyebut daftar benda yang **lengkap** (“ramen dan gyoza”, “Senin dan Kamis”), hubungkan kata bendanya dengan **と**.',
   beforeAfter:{
    beforeLabel:'Hanya satu item',
    beforeText:'コーヒーをください。',
    beforeIsJapanese:true,
    beforeSub:'Tolong kopi.',
    afterLabel:'Gabungkan dua item lengkap dengan と',
    afterJa:'コーヒー==と==サンドイッチをください。',
    afterSub:'Tolong kopi dan sandwich.',
   },
   breakdownTitle:'Bedah kalimat · と duduk tepat di antara kata benda',
   tokens:[
    {ja:'コーヒー',role:'Item 1',literal:'kopi'},
    {ja:'==と==',role:'“Dan” (daftar lengkap)',literal:'dan',focus:true},
    {ja:'サンドイッチを',role:'Item 2 + partikel',literal:'sandwich'},
    {ja:'ください',role:'Predikat',literal:'tolong beri'},
   ],
  },
  formation:{
   heading:'Hubungkan kata benda dengan と—khusus nomina, bukan kata sifat atau verba.',
   lead:'Kalau ada tiga benda, taruh **と** di setiap sela (**A と B と C**). Partikel kalimat seperti は, が, atau を cukup dipasang **sekali saja di paling belakang**.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'N₁',label:'Item 1'},
    {form:'==と==',label:'“Dan”',focus:true},
    {form:'N₂ + partikel',label:'Item 2 + fungsi'},
   ],
   workedParts:['土曜日[どようび]','==と==','日曜日[にちようび]は休[やす]みです。'],
   workedTranslation:'Hari Sabtu dan Minggu libur.',
   tables:[
    {
     heading:'Contoh daftar lengkap dengan N₁ と N₂',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {cells:['Memesan di restoran','カレー==と==サラダをお願[ねが]いします。','Tolong kari dan salad.'],jaCols:[1]},
      {cells:['Jadwal hari','月曜日[げつようび]==と==木曜日[もくようび]に授業[じゅぎょう]があります。','Ada kelas hari Senin dan Kamis.'],jaCols:[1]},
      {cells:['Tiga benda','パン==と==卵[たまご]==と==牛乳[ぎゅうにゅう]を買[か]いました。','Saya beli roti, telur, dan susu.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'お店[みせ]の休[やす]みは何曜日[なんようび]ですか。',translation:'Toko tutup hari apa saja?'},
    {speaker:'B',ja:'火曜日[かようび]==と==水曜日[すいようび]です。',translation:'Hari Selasa dan Rabu.'},
   ],
  },
  examples:{
   heading:'Jelas dan pasti—cocok saat memesan atau menyebut jadwal tetap.',
   lead:'Karena **と** menyiratkan daftar lengkap, di kasir atau restoran kamu selalu memakai **と** agar pelayan tahu persis semua menu yang kamu pesan.',
   sentence:{
    label:'Kalimat · Memesan dua menu',
    ja:'すみません、ラーメン==と==ぎょうざをください。',
    translation:'Permisi, tolong ramen dan gyoza.',
    note:'Partikel を dipasang sekali saja setelah seluruh rangkaian ラーメンとぎょうざ.',
   },
   dialogue:{
    label:'Percakapan · Menanyakan mata kuliah',
    turns:[
     {speaker:'A',ja:'大学[だいがく]で何[なに]を勉強[べんきょう]していますか。',translation:'Di kampus kamu belajar apa?'},
     {speaker:'B',ja:'経済[けいざい]==と==日本語[にほんご]を勉強[べんきょう]しています。',translation:'Saya belajar ekonomi dan bahasa Jepang.'},
    ],
    note:'Hanya dua bidang itu saja yang dipelajari → tepat memakai と.',
   },
   reading:{
    label:'Bacaan singkat · Sarapan rutin',
    ja:'毎朝[まいあさ]、トースト==と==目玉焼[めだまや]きを食[た]べます。飲[の]み物[もの]はコーヒー==と==水[みず]です。簡単[かんたん]ですが、おいしいです。',
    translation:'Setiap pagi saya makan roti panggang dan telur mata sapi. Minumannya kopi dan air putih. Sederhana tapi enak.',
    note:'Seluruh isi sarapannya disebut lengkap menggunakan と.',
   },
   comparison:{
    heading:'N₁ と N₂ (lengkap) vs N₁ や N₂ (contoh sebagian)',
    leftLabel:'N₁ と N₂',
    rightLabel:'N₁ や N₂（など）',
    rows:[
     {aspect:'Cakupan',left:'**Semua item disebut** (tidak ada sisanya)',right:'**Sebagian contoh saja** (masih ada yang lain)'},
     {aspect:'Di restoran (pesan)',left:'**Selalu pakai と** (pesanan harus jelas!)',right:'Jangan pakai や saat memesan menu'},
     {aspect:'Contoh',left:'りんご==と==バナナを買[か]いました。',right:'りんご==や==バナナなどを買[か]いました。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'と tidak bisa menyambung kata sifat / verba',
     wrong:'安[やす]いとおいしいです。',
     right:'安[やす]==くて==おいしいです。',
     reason:'**と hanya untuk kata benda**. Untuk menyambung kata sifat (“murah dan enak”), gunakan bentuk て (安[やす]くて).',
    },
    {
     kind:'boundary',
     badge:'Jangan taruh と di akhir kalimat',
     wrong:'パンと卵[たまご]とを食[た]べます。',
     right:'パン==と==卵[たまご]を食[た]べます。',
     reason:'と hanya ditaruh **di antara** kata benda, tidak di belakang benda terakhir sebelum を.',
    },
   ],
  },
  writing:{
   heading:'Coba buat daftar pesanan atau jadwal dengan と.',
   prompt:'Tulis 2 kalimat memakai N₁ と N₂: satu pesanan makanan/minuman dan satu jadwal hari dalam seminggu.',
   aids:[
    {ja:'〜と〜',meaning:'… dan … (lengkap)'},
    {ja:'をください',meaning:'tolong berikan'},
    {ja:'土曜日[どようび]と日曜日[にちようび]',meaning:'Sabtu dan Minggu'},
    {ja:'買[か]いました',meaning:'membeli'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'と hanya menghubungkan kata benda (bukan kata sifat atau verba).',
    'Partikel kalimat dipasang sekali di belakang benda terakhir.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'N₁ ==と== N₂ (+ partikel)',isJa:true},
    {key:'Cakupan',value:'Daftar lengkap (“hanya A dan B”)'},
    {key:'Khusus',value:'Hanya untuk **kata benda**'},
    {key:'Bukan untuk sifat',value:'Kata sifat pakai bentuk て (安[やす]くて)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan memakai **と** untuk menggabungkan **kata sifat atau kata kerja** (“murah dan enak” = **安[やす]くておいしい**), dan jangan gabung dengan **など**.',
   reminder:{ja:'コーヒー==と==サンドイッチをください。',translation:'Tolong kopi dan sandwich.'},
   relatedTitle:'Penghubung daftar lainnya',
   related:[
    {ja:'N₁ や N₂ など',meaning:'contoh sebagian (dan lain-lain)'},
    {ja:'N₁ か N₂',meaning:'pilihan (atau)'},
    {ja:'Orang と',meaning:'bersama orang'},
   ],
  },
  practiceLead:'Gunakan と untuk daftar lengkap kata benda (seperti pesanan menu), dan hindari memakainya pada kata sifat atau verba.',
 },

 G051:{
  id:'G051',
  strandLabel:'Partikel · Pilihan',
  meaning:{
   heading:'Menyatakan pilihan “A atau B” di tengah kalimat dengan か.',
   lead:'Selain jadi penanda tanya di akhir kalimat, partikel **か** di antara dua kata benda berarti **“atau”**—misalnya saat kamu bilang **“Saya minum kopi atau teh”** atau **“Hari Sabtu atau Minggu”**.',
   beforeAfter:{
    beforeLabel:'Keduanya sekaligus (と)',
    beforeText:'毎朝[まいあさ]、パンとご飯[はん]を食[た]べます。',
    beforeIsJapanese:true,
    beforeSub:'Setiap pagi makan roti DAN nasi sekaligus.',
    afterLabel:'Salah satu pilihan (か)',
    afterJa:'毎朝[まいあさ]、パン==か==ご飯[はん]を食[た]べます。',
    afterSub:'Setiap pagi saya makan roti atau nasi.',
   },
   breakdownTitle:'Bedah kalimat · か menandakan “salah satu dari keduanya”',
   tokens:[
    {ja:'パン',role:'Pilihan 1',literal:'roti'},
    {ja:'==か==',role:'“Atau”',literal:'atau',focus:true},
    {ja:'ご飯[はん]を',role:'Pilihan 2 + objek',literal:'nasi'},
    {ja:'食[た]べます',role:'Kata kerja',literal:'makan'},
   ],
  },
  formation:{
   heading:'Taruh か tepat di antara dua pilihan: A か B (+ partikel).',
   lead:'Sama seperti と dan や, partikel kalimat (は, が, を, に, で) ditaruh **sekali di belakang pilihan terakhir**—contohnya **土曜日[どようび]か日曜日[にちようび]に** (“pada hari Sabtu atau Minggu”).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Pilihan A',label:'N₁'},
    {form:'==か==',label:'“Atau”',focus:true},
    {form:'Pilihan B + partikel',label:'N₂ + fungsi'},
   ],
   workedParts:['バス','==か==','電車[でんしゃ]で行[い]きます。'],
   workedTranslation:'Saya pergi naik bus atau kereta.',
   tables:[
    {
     heading:'Contoh pilihan A か B dalam berbagai situasi',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {cells:['Makanan / minuman','昼[ひる]はそば==か==うどんを食[た]べます。','Siang saya makan soba atau udon.'],jaCols:[1]},
      {cells:['Jadwal','金曜日[きんようび]==か==土曜日[どようび]に会[あ]いましょう。','Ayo ketemu hari Jumat atau Sabtu.'],jaCols:[1]},
      {cells:['Transportasi','タクシー==か==地下鉄[ちかてつ]で行[い]きましょう。','Ayo pergi naik taksi atau kereta bawah tanah.'],jaCols:[1]},
      {cells:['Perkiraan angka','二[ふた]つ==か==三[みっ]つ買[か]います。','Saya beli dua atau tiga buah.'],jaCols:[1],badge:{text:'Jumlah',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'週末[しゅうまつ]、どこへ行[い]きますか。',translation:'Akhir pekan mau pergi ke mana?'},
    {speaker:'B',ja:'海[うみ]==か==山[やま]へ行[い]きたいです。',translation:'Saya ingin pergi ke pantai atau gunung.'},
   ],
  },
  examples:{
   heading:'Sangat luwes untuk rencana yang masih terbuka atau dua alternatif.',
   lead:'Saat kamu belum memutuskan satu hal pasti—atau saat menawarkan dua opsi dalam satu kalimat—**A か B** adalah solusi paling ringkas.',
   sentence:{
    label:'Kalimat · Rencana fleksibel',
    ja:'休[やす]みの日[ひ]は家[いえ]==か==カフェで本[ほん]を読[よ]みます。',
    translation:'Di hari libur saya membaca buku di rumah atau di kafe.',
    note:'Partikel tempat で dipasang sekali di akhir pasangan 家[いえ]かカフェ.',
   },
   dialogue:{
    label:'Percakapan · Menawarkan dua alternatif',
    turns:[
     {speaker:'A',ja:'お飲[の]み物[もの]、何[なに]がいいですか。',translation:'Minumannya mau apa?'},
     {speaker:'B',ja:'お水[みず]==か==お茶[ちゃ]をお願[ねが]いします。',translation:'Air putih atau teh saja, tolong.'},
    ],
    note:'Mengucapkan お水[みず]かお茶[ちゃ] terdengar ramah dan fleksibel—mana saja yang tersedia.',
   },
   reading:{
    label:'Bacaan singkat · Merencanakan liburan',
    ja:'来月[らいげつ]の連休[れんきゅう]に、友達[ともだち]と箱根[はこね]==か==日光[にっこう]へ行[い]きます。車[くるま]==か==電車[でんしゃ]で行[い]く予定[よてい]です。',
    translation:'Libur panjang bulan depan saya akan pergi ke Hakone atau Nikko bersama teman. Rencananya pergi naik mobil atau kereta.',
    note:'か bisa dipakai di tempat tujuan (箱根[はこね]か日光[にっこう]へ) sekaligus di kendaraan (車[くるま]か電車[でんしゃ]で).',
   },
   comparison:{
    heading:'N₁ か N₂ (pilihan di kalimat) vs A ですか、B ですか (tanya pilihan)',
    leftLabel:'N₁ か N₂',
    rightLabel:'A ですか、B ですか',
    rows:[
     {aspect:'Fungsi',left:'Menyebut **alternatif “A atau B”** dalam kalimat biasa/usul',right:'**Bertanya langsung** menyuruh memilih A atau B'},
     {aspect:'Contoh',left:'パン==か==ご飯[はん]を食[た]べます。',right:'パン==ですか==、ご飯[はん]==ですか==。',ja:true},
     {aspect:'Terjemahan',left:'Saya makan roti atau nasi.',right:'Roti atau nasi? (Pilih salah satu)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Bukan untuk menanyakan “A atau B?” sebagai predikat',
     wrong:'コーヒーか紅茶[こうちゃ]ですか。',
     right:'コーヒー==ですか==、紅茶[こうちゃ]==ですか==。',
     reason:'Untuk bertanya “Ini kopi atau teh?”, bahasa Jepang memakai dua pertanyaan sejajar (**A ですか、B ですか**), bukan A か B ですか.',
    },
    {
     kind:'boundary',
     badge:'Tertukar と (“dan”) vs か (“atau”)',
     wrong:'コーヒーと紅茶[こうちゃ]を飲[の]みます。',
     right:'コーヒー==か==紅茶[こうちゃ]を飲[の]みます。',
     reason:'と berarti kamu minum keduanya sekaligus; kalau cuma pilih salah satu, pakai **か**.',
    },
   ],
  },
  writing:{
   heading:'Coba tulis dua alternatif pilihanmu dengan か.',
   prompt:'Tulis 2 kalimat memakai A か B tentang pilihan makan/minummu atau rencana jadwal akhir pekan.',
   aids:[
    {ja:'〜か〜',meaning:'… atau …'},
    {ja:'土曜日[どようび]か日曜日[にちようび]',meaning:'Sabtu atau Minggu'},
    {ja:'バスか電車[でんしゃ]',meaning:'bus atau kereta'},
    {ja:'お願[ねが]いします',meaning:'tolong'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'か berada di antara dua pilihan nomina, dengan partikel kalimat di belakang pilihan terakhir.',
    'Dipakai untuk alternatif (“salah satu”), bukan menggabungkan keduanya.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'A ==か== B + partikel',isJa:true},
    {key:'Arti',value:'“A atau B” (salah satu)'},
    {key:'Dengan angka',value:'二[ふた]つ==か==三[みっ]つ (dua atau tiga)',isJa:true},
    {key:'Tanya pilih',value:'A ですか、B ですか (bukan A か B ですか)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'**A か B** untuk alternatif di dalam kalimat. Jika bertanya “Yang mana: A atau B?”, pakai **A ですか、B ですか**.',
   reminder:{ja:'毎朝[まいあさ]、パン==か==ご飯[はん]を食[た]べます。',translation:'Setiap pagi saya makan roti atau nasi.'},
   relatedTitle:'Penghubung nomina lainnya',
   related:[
    {ja:'N₁ と N₂',meaning:'dan (keduanya lengkap)'},
    {ja:'N₁ や N₂ など',meaning:'contoh sebagian'},
    {ja:'A ですか、B ですか',meaning:'pertanyaan pilihan'},
   ],
  },
  practiceLead:'Gunakan か di antara dua kata benda untuk makna “atau (salah satu)”, dan bedakan dari と (“dan”) serta pertanyaan A ですか、B ですか.',
 },

 G052:{
  id:'G052',
  strandLabel:'Partikel Akhir · Sepakat & Empati',
  meaning:{
   heading:'Mengajak sepakat dan mencairkan obrolan dengan ね (“…, ya / kan?”).',
   lead:'Tambahkan **ね** di akhir kalimat saat kamu merasa lawan bicaramu **sependapat** atau **sama-sama tahu**—seperti bilang **“Hari ini panas ya”** atau **“Enak banget kan?”**.',
   beforeAfter:{
    beforeLabel:'Pernyataan datar sendiri',
    beforeText:'今日[きょう]は暑[あつ]いです。',
    beforeIsJapanese:true,
    beforeSub:'Hari ini panas. (Seperti laporan cuaca biasa)',
    afterLabel:'Tambahkan ね agar terasa akrab',
    afterJa:'今日[きょう]は暑[あつ]いです==ね==。',
    afterSub:'Hari ini panas, ya! (Mengajak lawan bicara ikut mengangguk)',
   },
   breakdownTitle:'Bedah kalimat · ね menempel di paling belakang setelah です/ます',
   tokens:[
    {ja:'このケーキ、',role:'Hal yang dirasakan bersama',literal:'kue ini'},
    {ja:'おいしいです',role:'Pernyataan sopan',literal:'enak'},
    {ja:'==ね==',role:'Partikel sepakat / empati',literal:'ya / kan',focus:true},
   ],
  },
  formation:{
   heading:'Tempelkan ね langsung di ujung です atau ～ます.',
   lead:'Ada dua rasa utama **ね**: intonasi turun lembut untuk **berbagi kesan yang sama** (“Enak ya”), dan intonasi sedikit naik untuk **memastikan info** (“Rapatnya jam tiga, kan?”).',
   chainTitle:'Pernyataan → kalimat hangat dengan ね',
   chainKind:'transform',
   steps:[
    {form:'Kalimat sopan (です / ます)',label:'Pernyataan biasa'},
    {form:'Kalimat sopan + ==ね==。',label:'Mengajak sepakat / konfirmasi',focus:true},
   ],
   tables:[
    {
     heading:'Dua fungsi utama partikel akhir ね',
     headers:['Fungsi','Contoh kalimat','Arti & situasi'],
     rows:[
      {cells:['Berbagi kesan','いい天気[てんき]です==ね==。','Cuacanya bagus ya! (Sama-sama melihat langit)'],jaCols:[1],badge:{text:'Empati',tone:'mint'}},
      {cells:['Memastikan info','明日[あした]は九時[くじ]からです==ね==。','Besok mulai jam sembilan, kan? (Cek ulang)'],jaCols:[1],badge:{text:'Konfirmasi',tone:'sand'}},
      {cells:['Menanggapi hangat','それは大変[たいへん]でした==ね==。','Wah, pasti repot sekali ya. (Simpati)'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'このラーメン、本当[ほんとう]においしいです==ね==。',translation:'Ramen ini beneran enak, ya!'},
    {speaker:'B',ja:'ええ、おいしいです==ね==！また来[き]ましょう。',translation:'Iya, enak banget ya! Ayo ke sini lagi.'},
   ],
  },
  examples:{
   heading:'Bumbu wajib supaya bahasa Jepangmu tidak terdengar seperti robot.',
   lead:'Orang Jepang memakai **ね** terus-menerus—baik saat memuji makanan, mengobrol soal cuaca, maupun menunjukkan simpati pada cerita teman.',
   sentence:{
    label:'Kalimat · Berbagi kesan di restoran',
    ja:'このお店[みせ]は静[しず]かでいいです==ね==。',
    translation:'Restoran ini tenang dan nyaman, ya.',
    note:'Selalu pasang satu ね tepat di belakang です.',
   },
   dialogue:{
    label:'Percakapan · Memastikan jadwal',
    turns:[
     {speaker:'A',ja:'田中[たなか]さんの電話番号[でんわばんごう]は090-1234-5678です==ね==。',translation:'Nomor telepon Tanaka 090-1234-5678, betul kan?'},
     {speaker:'B',ja:'はい、そうです。',translation:'Ya, betul.'},
    ],
    note:'Di sini ね berarti “betul kan?” karena pembicara sudah tahu infonya dan hanya ingin memastikan.',
   },
   reading:{
    label:'Bacaan singkat · Obrolan saat berjalan',
    ja:'A：「桜[さくら]がとてもきれいです==ね==。」\nB：「本当[ほんとう]です==ね==。暖[あたた]かくなりました==ね==。」',
    translation:'A: “Bunga sakuranya cantik sekali ya.”\nB: “Benar ya. Cuacanya juga sudah jadi hangat ya.”',
    note:'Dalam basa-basi Jepang, membalas ね dengan ね (本当[ほんとう]ですね) terasa sangat hangat dan serasi.',
   },
   comparison:{
    heading:'〜ね (sama-sama tahu) vs 〜よ (info baru bagi lawan bicara)',
    leftLabel:'〜ね (“…, ya / kan”)',
    rightLabel:'〜よ (“…, lho!”)',
    rows:[
     {aspect:'Pengetahuan lawan',left:'Lawan bicara **sudah tahu / ikut merasakan**',right:'Lawan bicara **belum tahu** (info baru)'},
     {aspect:'Contoh',left:'今日[きょう]は寒[さむ]いです==ね==。',right:'この道[みち]は危[あぶ]ないです==よ==。',ja:true},
     {aspect:'Arti',left:'Hari ini dingin ya! (Sama-sama kedinginan)',right:'Jalan ini berbahaya lho! (Memberi tahu)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai ね untuk info yang lawan bicara tidak tahu',
     wrong:'私[わたし]の誕生日[たんじょうび]は五月[ごがつ]ですね。',
     right:'私[わたし]の誕生日[たんじょうび]は五月[ごがつ]です==よ==。',
     reason:'Kalau lawan bicara belum tahu ulang tahunmu, pakai **よ** (memberi tahu), bukan ね (yang berasumsi dia sudah tahu).',
    },
    {
     kind:'boundary',
     badge:'Posisi ね selalu paling akhir',
     wrong:'暑[あつ]いねです。',
     right:'暑[あつ]いです==ね==。',
     reason:'ね selalu diletakkan **setelah** です atau ～ます, tidak pernah di depan です.',
    },
   ],
  },
  writing:{
   heading:'Coba buat kalimat hangat dengan ね.',
   prompt:'Tulis 2 kalimat memakai ね: satu untuk berbagi kesan (cuaca/makanan) dan satu untuk memastikan jadwal atau info.',
   aids:[
    {ja:'いいですね',meaning:'bagus ya'},
    {ja:'おいしいですね',meaning:'enak ya'},
    {ja:'暑[あつ]いですね',meaning:'panas ya'},
    {ja:'〜からですね',meaning:'mulai …, kan?'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'ね ditaruh di paling akhir kalimat setelah です / ～ます.',
    'Konteks kalimat sesuai: berbagi kesan bersama atau mengonfirmasi info yang diketahui bersama.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Posisi',value:'Kalimat sopan + ==ね==。',isJa:true},
    {key:'Berbagi rasa',value:'おいしいです==ね== (“Enak ya!”)',isJa:true},
    {key:'Konfirmasi',value:'九時[くじ]からです==ね== (“Mulai jam 9, kan?”)',isJa:true},
    {key:'Balasan serasi',value:'本当[ほんとう]です==ね== / そうですね',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Pakai **ね** ketika lawan bicara **sama-sama tahu atau merasakan**—jangan pakai untuk info pribadi yang sama sekali baru bagi mereka (itu **よ**).',
   reminder:{ja:'今日[きょう]はいい天気[てんき]です==ね==。',translation:'Hari ini cuacanya bagus, ya.'},
   relatedTitle:'Partikel akhir lainnya',
   related:[
    {ja:'〜よ',meaning:'memberi tahu info baru (lho)'},
    {ja:'〜よね',meaning:'menegaskan sambil ajak sepakat'},
    {ja:'〜か',meaning:'bertanya'},
   ],
  },
  practiceLead:'Cek apakah lawan bicara sudah tahu/merasakan hal itu (pakai ね) atau belum tahu (pakai よ).',
 },

 G053:{
  id:'G053',
  strandLabel:'Partikel Akhir · Info Baru',
  meaning:{
   heading:'Memberi tahu info baru, saran, atau pengingat dengan よ (“…, lho!”).',
   lead:'Pasangan dari ね adalah **よ**. Tempelkan **よ** di akhir kalimat saat kamu menyampaikan **sesuatu yang belum diketahui lawan bicara**—misalnya rekomendasi makanan, pengingat, atau koreksi halus.',
   beforeAfter:{
    beforeLabel:'Pernyataan netral biasa',
    beforeText:'このパンはおいしいです。',
    beforeIsJapanese:true,
    beforeSub:'Roti ini enak. (Datar)',
    afterLabel:'Tambahkan よ untuk merekomendasikan',
    afterJa:'このパン、とてもおいしいです==よ==。',
    afterSub:'Roti ini enak banget, lho! (Kamu harus coba)',
   },
   breakdownTitle:'Bedah kalimat · よ memberi sinyal “ada info baru buatmu”',
   tokens:[
    {ja:'このパン、',role:'Topik',literal:'roti ini'},
    {ja:'とてもおいしいです',role:'Info baru',literal:'sangat enak'},
    {ja:'==よ==',role:'Partikel info baru',literal:'lho!',focus:true},
   ],
  },
  formation:{
   heading:'Taruh よ di paling belakang setelah です atau ～ます.',
   lead:'Ucapkan **よ** dengan nada ramah dan ringan (jangan terlalu menghentak), maka kalimatmu terdengar membantu—seperti bilang **“lho”** atau **“kok”** di bahasa Indonesia.',
   chainTitle:'Pernyataan → memberi tahu dengan よ',
   chainKind:'transform',
   steps:[
    {form:'Kalimat sopan (です / ます)',label:'Info biasa'},
    {form:'Kalimat sopan + ==よ==。',label:'Memberi tahu / mengingatkan',focus:true},
   ],
   tables:[
    {
     heading:'Tiga pemakaian alami partikel akhir よ',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {cells:['Rekomendasi','あの店[みせ]のカレー、安[やす]くておいしいです==よ==。','Kari di toko sana murah dan enak lho!'],jaCols:[1],badge:{text:'Rekomendasi',tone:'mint'}},
      {cells:['Pengingat / peringatan','あ、傘[かさ]を忘[わす]れました==よ==！','Eh, payungmu ketinggalan lho!'],jaCols:[1],badge:{text:'Ingatkan',tone:'sand'}},
      {cells:['Meluruskan info','明日[あした]の会議[かいぎ]は二時[にじ]からです==よ==。','Rapat besok mulai jam dua lho (bukan jam satu).'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'すみません、このバスは駅[えき]へ行[い]きますか。',translation:'Permisi, apakah bus ini pergi ke stasiun?'},
    {speaker:'B',ja:'はい、行[い]きます==よ==。',translation:'Ya, pergi kok!'},
   ],
  },
  examples:{
   heading:'Sangat berguna untuk memberi tips, mengingatkan, dan meyakinkan.',
   lead:'Di restoran, pelayan atau teman sering memakai **よ** saat merekomendasikan menu, atau saat meyakinkan (“Tidak pedas kok!” = 辛[から]くないです==よ==).',
   sentence:{
    label:'Kalimat · Meyakinkan teman',
    ja:'この料理[りょうり]は辛[から]くないです==よ==。食[た]べてみてください。',
    translation:'Masakan ini tidak pedas kok. Cobalah makan.',
    note:'よ membuat pernyataan terasa hangat dan meyakinkan lawan bicara.',
   },
   dialogue:{
    label:'Percakapan · Mengingatkan barang tertinggal',
    turns:[
     {speaker:'A',ja:'すみません、スマホが落[お]ちました==よ==！',translation:'Permisi, ponsel Anda jatuh lho!'},
     {speaker:'B',ja:'あ、ありがとうございます！',translation:'Oh, terima kasih banyak!'},
    ],
    note:'Karena B belum sadar ponselnya jatuh, A wajib memberi tahu dengan よ (bukan ね).',
   },
   reading:{
    label:'Bacaan singkat · Tips wisata dari teman lokal',
    ja:'京都[きょうと]へ行[い]きますか。秋[あき]はとてもきれいです==よ==。でも、週末[しゅうまつ]は人[ひと]が多[おお]いです==よ==。朝[あさ]早[はや]く行[い]くといいです==よ==。',
    translation:'Kamu mau pergi ke Kyoto? Musim gugur cantik banget lho! Tapi akhir pekan ramai orang lho. Lebih baik pergi pagi-pagi ya.',
    note:'Teman yang lebih tahu tentang Kyoto membagikan tips beruntun dengan よ.',
   },
   comparison:{
    heading:'〜よ (info baru) vs 〜ね (sama-sama tahu)',
    leftLabel:'〜よ (“…, lho / kok”)',
    rightLabel:'〜ね (“…, ya / kan”)',
    rows:[
     {aspect:'Siapa yang tahu?',left:'**Kamu tahu, lawan bicara belum tahu**',right:'**Kamu dan lawan bicara sama-sama tahu**'},
     {aspect:'Contoh',left:'あ、雨[あめ]が降[ふ]っています==よ==。',right:'雨[あめ]、よく降[ふ]ります==ね==。',ja:true},
     {aspect:'Situasi',left:'Memberi tahu teman yang masih di dalam ruangan',right:'Berdua melihat hujan di luar jendela'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai よ untuk hal yang jelas dilihat berdua',
     wrong:'いい天気[てんき]ですよ。',
     right:'いい天気[てんき]です==ね==。',
     reason:'Kalau kalian berdua sudah jelas melihat cuaca cerah bersama, pakai **ね**—memakai よ terdengar aneh seperti menggurui.',
    },
    {
     kind:'boundary',
     badge:'Posisi よ selalu paling belakang',
     wrong:'おいしいよです。',
     right:'おいしいです==よ==。',
     reason:'Partikel akhir よ selalu diletakkan tepat **setelah** です atau ～ます.',
    },
   ],
  },
  writing:{
   heading:'Coba rekomendasikan sesuatu atau beri pengingat dengan よ.',
   prompt:'Tulis 2 kalimat memakai よ: satu rekomendasi makanan/tempat dan satu info baru atau pengingat untuk teman.',
   aids:[
    {ja:'おいしいですよ',meaning:'enak lho'},
    {ja:'安[やす]いですよ',meaning:'murah lho'},
    {ja:'便利[べんり]ですよ',meaning:'praktis lho'},
    {ja:'大丈夫[だいじょうぶ]ですよ',meaning:'tidak apa-apa kok'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'よ diletakkan tepat di akhir kalimat setelah です / ～ます.',
    'Menyampaikan info baru, rekomendasi, atau pengingat yang belum diketahui lawan bicara.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Posisi',value:'Kalimat sopan + ==よ==。',isJa:true},
    {key:'Rekomendasi',value:'とてもおいしいです==よ== (“Enak lho!”)',isJa:true},
    {key:'Meyakinkan',value:'大丈夫[だいじょうぶ]です==よ== (“Gak apa-apa kok”)',isJa:true},
    {key:'Kontras',value:'Sama-sama tahu → pakai ==ね==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Pakai **よ** hanya saat menyampaikan **info baru / pengingat / rekomendasi**—kalau sama-sama sudah melihat atau tahu, pakai **ね**.',
   reminder:{ja:'このパン、とてもおいしいです==よ==。',translation:'Roti ini enak banget, lho!'},
   relatedTitle:'Partikel akhir lainnya',
   related:[
    {ja:'〜ね',meaning:'ajak sepakat / konfirmasi'},
    {ja:'〜よね',meaning:'meyakinkan sambil ajak sepakat'},
    {ja:'〜か',meaning:'bertanya'},
   ],
  },
  practiceLead:'Pilih よ ketika pembicara membagikan info baru, rekomendasi, atau pengingat yang belum diketahui pendengar.',
 },
};
