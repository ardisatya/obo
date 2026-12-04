export default {
 G033:{
  id:'G033',
  strandLabel:'Partikel · Subjek Kalimat',
  meaning:{
   heading:'Menyorot pelaku atau hal spesifik yang dicari dengan が.',
   lead:'Kalau **は** mengangkat topik umum (“kalau soal X…”), partikel **が** menunjuk tepat **siapa atau apa pelakunya**—terutama untuk kata tanya (**誰[だれ]が**, **何[なに]が**) dan info baru yang baru kamu ketahui.',
   beforeAfter:{
    beforeLabel:'Topik umum (は)',
    beforeText:'田中[たなか]さんは先生[せんせい]です。',
    beforeIsJapanese:true,
    beforeSub:'Kalau Pak Tanaka, dia seorang guru.',
    afterLabel:'Menyorot siapa yang dicari (が)',
    afterJa:'田中[たなか]さん==が==先生[せんせい]です。',
    afterSub:'Pak Tanaka-lah yang menjadi gurunya.',
   },
   breakdownTitle:'Bedah kalimat · が menunjuk jawaban yang tepat',
   tokens:[
    {ja:'誰[だれ]==が==',role:'Kata tanya subjek',literal:'siapa yang',focus:true},
    {ja:'明日[あした]',role:'Waktu',literal:'besok'},
    {ja:'来[き]ますか',role:'Predikat',literal:'datang?'},
   ],
  },
  formation:{
   heading:'Pasang が di belakang kata tanya dan jawaban langsungnya.',
   lead:'Aturan paling praktis di N5: setiap kali **誰[だれ]** (siapa), **何[なに]** (apa), atau **どれ / どの + N** menjadi subjek kalimat, **wajib pakai が**—dan jawabannya pun ikut memakai **が**.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Subjek (Kata tanya / Info baru)',label:'誰[だれ] / 何[なに] / Orang'},
    {form:'==が==',label:'Penanda subjek',focus:true},
    {form:'Predikat',label:'Keterangan / aksi'},
   ],
   workedParts:['誰[だれ]','==が==','ピアノを弾[ひ]きますか。'],
   workedTranslation:'Siapa yang bermain piano?',
   tables:[
    {
     heading:'Empat situasi utama yang wajib memakai が',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {cells:['Kata tanya subjek','==誰[だれ]が==来[き]ますか。','Siapa yang datang?'],jaCols:[1],badge:{text:'Wajib が',tone:'mint'}},
      {cells:['Jawaban kata tanya','==アリさんが==来[き]ます。','Ari yang datang.'],jaCols:[1]},
      {cells:['Fenomena / info baru','あ、==雨[あめ]が==降[ふ]っています。','Eh, hujan turun!'],jaCols:[1]},
      {cells:['Keberadaan / suka','ここ==に猫[ねこ]が==います。','Di sini ada kucing.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'==誰[だれ]が==日本語[にほんご]の先生[せんせい]ですか。',translation:'Siapa guru bahasa Jepangnya?'},
    {speaker:'B',ja:'==山田[やまだ]先生[せんせい]が==日本語[にほんご]の先生[せんせい]です。',translation:'Pak Yamada-lah guru bahasa Jepangnya.'},
   ],
  },
  examples:{
   heading:'が mengarahkan perhatian ke bagian depan kalimat.',
   lead:'Bayangkan sorotan kamera: saat kamu memakai **は**, fokusnya di bagian belakang; saat kamu memakai **が**, fokusnya jatuh tepat pada kata di depan **が**.',
   sentence:{
    label:'Kalimat · Info baru yang terlihat langsung',
    ja:'あ、==バスが==来[き]ましたよ。',
    translation:'Eh, busnya sudah datang lho!',
    note:'Karena kamu melaporkan kejadian baru yang baru tampak di depan mata, pakai が.',
   },
   dialogue:{
    label:'Percakapan · Menanyakan dan menjawab pelaku',
    turns:[
     {speaker:'A',ja:'どのケーキ==が==一番[いちばん]人気[にんき]ですか。',translation:'Kue yang mana yang paling populer?'},
     {speaker:'B',ja:'このイチゴのケーキ==が==一番[いちばん]人気[にんき]です。',translation:'Kue stroberi ini yang paling populer.'},
    ],
    note:'Pertanyaan dengan どの + が dijawab pula dengan が untuk menyorot pilihannya.',
   },
   reading:{
    label:'Bacaan singkat · Di ruang kelas baru',
    ja:'今日[きょう]、新[あたら]しい学生[がくせい]==が==二人[ふたり]来[き]ました。一人[ひとり]はタイ人[じん]で、もう一人[ひとり]はインドネシア人[じん]です。二人[ふたり]とも日本語[にほんご]==が==上手[じょうず]です。',
    translation:'Hari ini dua siswa baru datang. Satu orang Thailand dan satu lagi orang Indonesia. Keduanya pintar berbahasa Jepang.',
    note:'Info baru yang baru muncul dalam cerita diperkenalkan dengan が (新[あたら]しい学生[がくせい]が).',
   },
   comparison:{
    heading:'は (fokus di belakang) vs が (fokus di depan)',
    leftLabel:'N + は',
    rightLabel:'N + が',
    rows:[
     {aspect:'Sorotan kalimat',left:'Menjelaskan **apa/bagaimana** topiknya',right:'Menunjuk **siapa/mana** subjeknya'},
     {aspect:'Dengan kata tanya',left:'**Tidak boleh** (bukan 誰[だれ]は)',right:'**Wajib が** (誰[だれ]==が== / 何[なに]==が==)'},
     {aspect:'Contoh',left:'田中[たなか]さん==は==来[き]ます。',right:'田中[たなか]さん==が==来[き]ます。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Kata tanya wajib が',
     wrong:'誰[だれ]は行[い]きますか。',
     right:'誰[だれ]==が==行[い]きますか。',
     reason:'Kata tanya subjek seperti 誰[だれ], 何[なに], どれ tidak pernah memakai は—selalu pakai **が**.',
    },
    {
     kind:'boundary',
     badge:'Jawaban ikut pakai が',
     wrong:'私[わたし]は行[い]きます。（jawab 誰[だれ]が）',
     right:'私[わたし]==が==行[い]きます。',
     reason:'Saat menjawab pertanyaan “Siapa yang pergi?”, gunakan **が** agar fokusnya jelas jatuh ke “sayalah yang pergi”.',
    },
   ],
  },
  writing:{
   heading:'Coba buat tanya-jawab dengan が.',
   prompt:'Tulis 1 pertanyaan subjek memakai 誰[だれ]が atau どれが beserta 1 jawabannya yang juga memakai が.',
   aids:[
    {ja:'誰[だれ]が',meaning:'siapa yang'},
    {ja:'どれが',meaning:'yang mana'},
    {ja:'来[き]ますか',meaning:'datang?'},
    {ja:'一番[いちばん]',meaning:'paling'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Kata tanya subjek menggunakan partikel が (bukan は).',
    'Jawabannya menyorot subjek yang dicari dengan が.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Kata tanya',value:'誰[だれ]==が== / 何[なに]==が== / どれ==が==',isJa:true},
    {key:'Jawaban',value:'Subjek + ==が== + Predikat',isJa:true},
    {key:'Info baru',value:'バス==が==来[き]ました (kejadian baru)',isJa:true},
    {key:'Fokus',value:'Menyorot kata tepat di depan が'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan pernah menempelkan **は** setelah kata tanya subjek (**誰[だれ]が**, bukan 誰[だれ]は).',
   reminder:{ja:'誰[だれ]==が==明日[あした]来[き]ますか。',translation:'Siapa yang datang besok?'},
   relatedTitle:'Pasangan が di N5',
   related:[
    {ja:'N が います / あります',meaning:'keberadaan'},
    {ja:'N が 好[す]きです',meaning:'kesukaan'},
    {ja:'N は',meaning:'topik / kontras'},
   ],
  },
  practiceLead:'Perhatikan apakah kalimat memakai kata tanya subjek, jawaban spesifik, atau kejadian baru—semuanya menuntut が.',
 },

 G034:{
  id:'G034',
  strandLabel:'Keberadaan · Makhluk Hidup',
  meaning:{
   heading:'Menyatakan keberadaan orang atau hewan dengan います.',
   lead:'Di bahasa Jepang, kata “ada” dibagi dua! Untuk **makhluk hidup yang bergerak sendiri** (manusia dan hewan), selalu pakai **N がいます**—dan ingat, pola ini juga dipakai untuk bilang **“punya keluarga/hewan peliharaan”**.',
   beforeAfter:{
    beforeLabel:'Hanya menyebut sosoknya',
    beforeText:'姉[あね]と弟[おとうと]',
    beforeIsJapanese:true,
    beforeSub:'Kakak perempuan dan adik laki-laki.',
    afterLabel:'Nyatakan keberadaannya dengan がいます',
    afterJa:'私[わたし]は姉[あね]と弟[おとうと]==がいます==。',
    afterSub:'Saya punya kakak perempuan dan adik laki-laki.',
   },
   breakdownTitle:'Bedah kalimat · makhluk hidup + が + います',
   tokens:[
    {ja:'あそこに',role:'Lokasi (opsional)',literal:'di sana'},
    {ja:'犬[いぬ]',role:'Makhluk hidup',literal:'anjing'},
    {ja:'==がいます==',role:'Ada (makhluk hidup)',literal:'ada',focus:true},
   ],
  },
  formation:{
   heading:'Pasangkan makhluk hidup dengan がいます (negatif: いません).',
   lead:'Gunakan **います** untuk manusia, hewan, serangga, dan ikan. Untuk menyangkal (“tidak ada / tidak punya”), ganti jadi **いません**.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Orang / Hewan',label:'Makhluk hidup'},
    {form:'==が==',label:'Penanda subjek',focus:true},
    {form:'==います / いません==',label:'Ada / tidak ada',focus:true},
   ],
   workedParts:['公園[こうえん]に子[こ]ども','==が==','==います==。'],
   workedTranslation:'Di taman ada anak-anak.',
   tables:[
    {
     heading:'Bentuk います dalam kalimat positif, negatif, dan tanya',
     headers:['Bentuk','Contoh kalimat','Arti'],
     rows:[
      {cells:['Positif','猫[ねこ]==がいます==。','Ada kucing. / Saya punya kucing.'],jaCols:[1]},
      {cells:['Negatif','兄弟[きょうだい]は==いません==。','Saya tidak punya saudara.'],jaCols:[1]},
      {cells:['Tanya siapa','誰[だれ]==がいます==か。','Ada siapa?'],jaCols:[1],badge:{text:'Tanya',tone:'sand'}},
      {cells:['Tidak ada siapa-siapa','誰[だれ]も==いません==。','Tidak ada siapa-siapa.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'ご兄弟[きょうだい]は==います==か。',translation:'Apakah Anda punya saudara kandung?'},
    {speaker:'B',ja:'はい、妹[いもうと]が一人[ひとり]==います==。',translation:'Ya, saya punya satu adik perempuan.'},
   ],
  },
  examples:{
   heading:'Terpakai untuk menyebut keluarga, teman, dan hewan.',
   lead:'Saat bercerita tentang keluarga (“Saya punya dua adik”), jangan memakai kata kerja “memegang” (持[も]っています)—di bahasa Jepang selalu pakai **がいます**.',
   sentence:{
    label:'Kalimat · Memperkenalkan keluarga',
    ja:'私[わたし]には兄[あに]が一人[ひとり]==います==。',
    translation:'Saya punya satu kakak laki-laki.',
    note:'Jumlah orang (一人[ひとり]) ditaruh tepat sebelum います tanpa partikel.',
   },
   dialogue:{
    label:'Percakapan · Mencari seseorang',
    turns:[
     {speaker:'A',ja:'すみません、田中[たなか]さんは==います==か。',translation:'Permisi, apakah Pak Tanaka ada?'},
     {speaker:'B',ja:'いいえ、今[いま]は==いません==。会議室[かいぎしつ]に==います==。',translation:'Tidak, sekarang tidak ada di sini. Dia ada di ruang rapat.'},
    ],
    note:'Kalau nama orangnya sudah jadi topik (田中[たなか]さんは), langsung diikuti いますか.',
   },
   reading:{
    label:'Bacaan singkat · Rumah nenek',
    ja:'祖母[そぼ]の家[いえ]に白[しろ]い猫[ねこ]==が==二匹[にひき]==います==。とてもかわいいです。庭[にわ]には鳥[とり]もよく来[き]ます。',
    translation:'Di rumah nenek ada dua ekor kucing putih. Sangat lucu. Di halaman burung juga sering datang.',
    note:'Semua hewan (kucing, anjing, ikan, burung) selalu memakai います.',
   },
   comparison:{
    heading:'います (makhluk hidup) vs あります (benda mati & tumbuhan)',
    leftLabel:'N がいます',
    rightLabel:'N があります',
    rows:[
     {aspect:'Dipakai untuk',left:'**Manusia & hewan** (bergerak sendiri)',right:'**Benda mati, tumbuhan, acara, tempat**'},
     {aspect:'Contoh',left:'部屋[へや]に犬[いぬ]==がいます==。',right:'部屋[へや]に花[はな]==があります==。',ja:true},
     {aspect:'Negatif',left:'==いません==',right:'==ありません==',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Orang / hewan tidak pakai あります',
     wrong:'妹[いもうと]が一人[ひとり]あります。',
     right:'妹[いもうと]が一人[ひとり]==います==。',
     reason:'Manusia dan hewan selalu memakai **います**, tidak pernah あります.',
    },
    {
     kind:'boundary',
     badge:'Tumbuhan pakai あります',
     wrong:'庭[にわ]に桜[さくら]の木[き]がいます。',
     right:'庭[にわ]に桜[さくら]の木[き]==があります==。',
     reason:'Walaupun hidup secara biologi, pohon dan bunga tidak bergerak sendiri—jadi di bahasa Jepang memakai **あります**.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan anggota keluarga atau hewan peliharaanmu.',
   prompt:'Tulis 2 kalimat memakai います / いません tentang anggota keluargamu atau siapa yang ada di sekitarmu sekarang.',
   aids:[
    {ja:'兄[あに]・姉[あね]',meaning:'kakak laki-laki / perempuan'},
    {ja:'弟[おとうと]・妹[いもうと]',meaning:'adik laki-laki / perempuan'},
    {ja:'犬[いぬ]・猫[ねこ]',meaning:'anjing / kucing'},
    {ja:'がいます',meaning:'ada / punya'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan います / いません khusus untuk orang atau hewan.',
    'Tidak memakai あります untuk anggota keluarga atau hewan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positif',value:'Orang/Hewan + ==がいます==',isJa:true},
    {key:'Negatif',value:'Orang/Hewan + は==いません==',isJa:true},
    {key:'Keluarga',value:'兄[あに]が一人[ひとり]==います== (punya 1 kakak)',isJa:true},
    {key:'Tanya',value:'誰[だれ]==がいます==か',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'**います** khusus untuk **manusia & hewan**. Pohon, bunga, dan benda mati tetap memakai **あります**.',
   reminder:{ja:'私[わたし]は妹[いもうと]が一人[ひとり]==います==。',translation:'Saya punya satu adik perempuan.'},
   relatedTitle:'Pasangan keberadaan',
   related:[
    {ja:'N があります',meaning:'ada (benda / tumbuhan)'},
    {ja:'Tempat に N がいます',meaning:'di tempat X ada …'},
    {ja:'〜人[にん]',meaning:'penghitung jumlah orang'},
   ],
  },
  practiceLead:'Pastikan kamu memilih います untuk manusia dan hewan, serta いません untuk bentuk negatifnya.',
 },

 G035:{
  id:'G035',
  strandLabel:'Keberadaan · Benda & Hal',
  meaning:{
   heading:'Menyatakan keberadaan benda mati, tumbuhan, atau acara dengan あります.',
   lead:'Pasangan dari います adalah **N があります**—dipakai untuk semua **benda mati**, **tumbuhan**, **tempat**, sampai hal abstrak seperti **waktu**, **uang**, dan **jadwal acara**.',
   beforeAfter:{
    beforeLabel:'Hanya menyebut nama benda/hal',
    beforeText:'日本語[にほんご]の辞書[じしょ]',
    beforeIsJapanese:true,
    beforeSub:'Kamus bahasa Jepang.',
    afterLabel:'Nyatakan keberadaan / kepemilikan',
    afterJa:'日本語[にほんご]の辞書[じしょ]==があります==。',
    afterSub:'Ada kamus bahasa Jepang. / Saya punya kamus bahasa Jepang.',
   },
   breakdownTitle:'Bedah kalimat · benda / hal + が + あります',
   tokens:[
    {ja:'明日[あした]、',role:'Waktu',literal:'besok'},
    {ja:'テスト',role:'Acara / hal',literal:'ujian'},
    {ja:'==があります==',role:'Ada (non-hidup)',literal:'ada',focus:true},
   ],
  },
  formation:{
   heading:'Gunakan N があります untuk positif dan N はありません untuk negatif.',
   lead:'Saat menyangkal bahwa sesuatu **tidak ada** atau kamu **tidak punya**, partikel が biasanya berubah menjadi **は** (**時間[じかん]はありません** = saya tidak punya waktu).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Benda / Tempat / Acara',label:'Non-manusia/hewan'},
    {form:'==が== (negatif: は)',label:'Partikel',focus:true},
    {form:'==あります / ありません==',label:'Ada / tidak ada',focus:true},
   ],
   workedParts:['駅[えき]の前[まえ]に銀行[ぎんこう]','==が==','==あります==。'],
   workedTranslation:'Di depan stasiun ada bank.',
   tables:[
    {
     heading:'Luasnya cakupan N があります',
     headers:['Kategori','Contoh kalimat','Arti'],
     rows:[
      {cells:['Benda sehari-hari','ここにペン==があります==。','Di sini ada pena.'],jaCols:[1]},
      {cells:['Tumbuhan','公園[こうえん]に大[おお]きい木[き]==があります==。','Di taman ada pohon besar.'],jaCols:[1]},
      {cells:['Waktu / uang','今日[きょう]は時間[じかん]==があります==。','Hari ini saya punya waktu.'],jaCols:[1],badge:{text:'Abstrak',tone:'mint'}},
      {cells:['Acara / jadwal','来週[らいしゅう]、パーティー==があります==。','Minggu depan ada pesta.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'すみません、細[こま]かいお金[かね]は==あります==か。',translation:'Permisi, apakah ada uang kecil?'},
    {speaker:'B',ja:'はい、==あります==よ。',translation:'Ya, ada kok.'},
   ],
  },
  examples:{
   heading:'Tidak cuma “ada benda”, tapi juga “ada acara” dan “punya waktu/uang”.',
   lead:'Begitu menguasai **あります**, kamu bisa sekaligus bertanya apakah toko punya stok barang, apakah ada waktu luang, atau apakah ada acara minggu depan.',
   sentence:{
    label:'Kalimat · Jadwal acara',
    ja:'金曜日[きんようび]に日本語[にほんご]のテスト==があります==。',
    translation:'Hari Jumat ada ujian bahasa Jepang.',
    note:'Acara seperti テスト (ujian), 会議[かいぎ] (rapat), dan パーティー (pesta) memakai あります.',
   },
   dialogue:{
    label:'Percakapan · Mengecek ketersediaan di kafe',
    turns:[
     {speaker:'A',ja:'すみません、Wi-Fiは==あります==か。',translation:'Permisi, apakah di sini ada Wi-Fi?'},
     {speaker:'B',ja:'はい、==あります==。パスワードはこちらです。',translation:'Ya, ada. Kata sandinya di sebelah sini.'},
    ],
    note:'Sangat praktis untuk menanyakan fasilitas di kafe, hotel, atau toko.',
   },
   reading:{
    label:'Bacaan singkat · Isi meja belajar',
    ja:'私[わたし]の机[つくえ]の上[うえ]にパソコンとノート==があります==。辞書[じしょ]も==あります==。でも、テレビは==ありません==。',
    translation:'Di atas meja saya ada laptop dan buku catatan. Kamus juga ada. Tapi TV tidak ada.',
    note:'Perhatikan saat menyangkal (テレビはありません), partikel berubah menjadi は.',
   },
   comparison:{
    heading:'あります vs います',
    leftLabel:'N があります',
    rightLabel:'N がいます',
    rows:[
     {aspect:'Objeknya',left:'**Benda mati, tumbuhan, bangunan, acara, waktu**',right:'**Manusia dan hewan**'},
     {aspect:'Contoh',left:'冷蔵庫[れいぞうこ]に牛乳[ぎゅうにゅう]==があります==。',right:'庭[にわ]に犬[いぬ]==がいます==。',ja:true},
     {aspect:'Tanya apa/siapa',left:'何[なに]==があります==か。',right:'誰[だれ]==がいます==か。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai です untuk “ada”',
     wrong:'ここに本[ほん]です。',
     right:'ここに本[ほん]==があります==。',
     reason:'Untuk menyatakan keberadaan (“di sini ada buku”), pakai **あります**, bukan です.',
    },
    {
     kind:'boundary',
     badge:'Acara di tempat memakai で + あります',
     wrong:'公園[こうえん]にコンサートがあります。',
     right:'公園[こうえん]==で==コンサートがあります。',
     reason:'Khusus **acara yang diselenggarakan** di suatu tempat, lokasi acaranya memakai **で** (bukan に).',
    },
   ],
  },
  writing:{
   heading:'Coba sebutkan benda atau acara dengan あります.',
   prompt:'Tulis 2 kalimat memakai あります / ありません: satu tentang benda di dekatmu dan satu tentang jadwal/waktu minggu ini.',
   aids:[
    {ja:'時間[じかん]',meaning:'waktu'},
    {ja:'テスト',meaning:'ujian'},
    {ja:'があります',meaning:'ada'},
    {ja:'はありません',meaning:'tidak ada'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Memakai あります / ありません khusus untuk benda, tumbuhan, waktu, atau acara.',
    'Tidak memakai います untuk benda mati.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positif',value:'Benda / Hal + ==があります==',isJa:true},
    {key:'Negatif',value:'Benda / Hal + は==ありません==',isJa:true},
    {key:'Tidak ada apa-apa',value:'何[なに]も==ありません==',isJa:true},
    {key:'Cakupan',value:'Benda, pohon, tempat, waktu, acara'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'**あります** untuk benda, tumbuhan, waktu, dan acara—bukan untuk manusia/hewan (**います**).',
   reminder:{ja:'明日[あした]、日本語[にほんご]のテスト==があります==。',translation:'Besok ada ujian bahasa Jepang.'},
   relatedTitle:'Pola keberadaan lainnya',
   related:[
    {ja:'N がいます',meaning:'ada (orang / hewan)'},
    {ja:'Tempat に N があります',meaning:'di tempat X ada benda Y'},
    {ja:'Tempat で Acara があります',meaning:'acara diadakan di …'},
   ],
  },
  practiceLead:'Pastikan あります dipakai untuk benda, tumbuhan, waktu, dan acara—dan ありません untuk bentuk negatifnya.',
 },

 G036:{
  id:'G036',
  strandLabel:'Keberadaan · Lokasi Orang',
  meaning:{
   heading:'Menyebutkan di mana seseorang atau hewan berada: Tempat に + Orang がいます.',
   lead:'Kalau kamu ingin menjelaskan **“Di tempat X ada orang/hewan Y”**, taruh **lokasinya dulu dengan に**, lalu sosoknya dengan **がいます**.',
   beforeAfter:{
    beforeLabel:'Belum menyebut lokasinya',
    beforeText:'先生[せんせい]がいます。',
    beforeIsJapanese:true,
    beforeSub:'Ada guru. (Di mana?)',
    afterLabel:'Tambahkan lokasi dengan に',
    afterJa:'教室[きょうしつ]==に==先生[せんせい]==がいます==。',
    afterSub:'Di kelas ada guru.',
   },
   breakdownTitle:'Bedah kalimat · lokasi keberadaan selalu pakai に (bukan で)',
   tokens:[
    {ja:'教室[きょうしつ]==に==',role:'Lokasi berada',literal:'di ruang kelas',focus:true},
    {ja:'先生[せんせい]==が==',role:'Orang yang berada',literal:'guru',focus:true},
    {ja:'==います==',role:'Berada (makhluk hidup)',literal:'ada',focus:true},
   ],
  },
  formation:{
   heading:'Bandingkan dua urutan: “Di X ada Y” vs “Y ada di X”.',
   lead:'Keduanya sama-sama memakai **に** di belakang tempat, hanya topiknya yang berganti! Pakai **Tempat に Orang がいます** untuk melaporkan siapa yang ada di sana, dan **Orang は Tempat にいます** untuk menjawab di mana orang itu sekarang.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Tempat + ==に==',label:'Lokasi keberadaan',focus:true},
    {form:'Orang / Hewan + ==が==',label:'Sosok yang ada',focus:true},
    {form:'==います==',label:'Ada'},
   ],
   workedParts:['庭[にわ]==に==','犬[いぬ]==が==','==います==。'],
   workedTranslation:'Di halaman ada anjing.',
   tables:[
    {
     heading:'Dua sudut pandang lokasi orang/hewan',
     headers:['Fokus kalimat','Pola','Contoh'],
     rows:[
      {cells:['“Di tempat X ada siapa?”','Tempat ==に== Orang ==がいます==','公園[こうえん]==に==子[こ]ども==がいます==。'],jaCols:[1,2],badge:{text:'Pola ini',tone:'mint'}},
      {cells:['“Orang Y ada di mana?”','Orang ==は== Tempat ==にいます==','田中[たなか]さん==は==事務所[じむしょ]==にいます==。'],jaCols:[1,2]},
      {cells:['Dengan kata posisi','Benda の Posisi ==に== Hewan ==がいます==','いすの下[した]==に==猫[ねこ]==がいます==。'],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'部屋[へや]==に==誰[だれ]==がいます==か。',translation:'Di kamar ada siapa?'},
    {speaker:'B',ja:'弟[おとうと]==がいます==。',translation:'Ada adik laki-laki saya.'},
   ],
  },
  examples:{
   heading:'Cocok dipadukan dengan kata posisi seperti 中[なか], 上[うえ], 下[した], 隣[となり].',
   lead:'Dengan menambahkan **N の + kata posisi + に**, kamu bisa menggambarkan posisi orang atau hewan dengan sangat detail.',
   sentence:{
    label:'Kalimat · Posisi hewan peliharaan',
    ja:'テーブルの下[した]==に==猫[ねこ]==がいます==。',
    translation:'Di bawah meja ada kucing.',
    note:'テーブルの下[した] (“bawah meja”) dianggap satu lokasi utuh, lalu ditempeli に.',
   },
   dialogue:{
    label:'Percakapan · Mengecek ruang rapat',
    turns:[
     {speaker:'A',ja:'会議室[かいぎしつ]==に==誰[だれ]か==います==か。',translation:'Apakah ada seseorang di ruang rapat?'},
     {speaker:'B',ja:'いいえ、誰[だれ]も==いません==よ。',translation:'Tidak, tidak ada siapa-siapa kok.'},
    ],
    note:'誰[だれ]か (“seseorang”) dan 誰[だれ]もいません (“tidak ada siapa-siapa”) sangat sering dipakai bersama Tempat に.',
   },
   reading:{
    label:'Bacaan singkat · Foto taman kota',
    ja:'これは公園[こうえん]の写真[しゃしん]です。ベンチの上[うえ]==に==猫[ねこ]==が==一匹[いっぴき]==います==。木[き]の下[した]==に==学生[がくせい]==が==三人[さんにん]==います==。',
    translation:'Ini foto taman. Di atas bangku ada seekor kucing. Di bawah pohon ada tiga pelajar.',
    note:'Tempat に + Makhluk hidup が + Jumlah + います adalah urutan paling natural untuk mendeskripsikan gambar.',
   },
   comparison:{
    heading:'Tempat に Orang がいます vs Orang は Tempat にいます',
    leftLabel:'Tempat に Orang がいます',
    rightLabel:'Orang は Tempat にいます',
    rows:[
     {aspect:'Menjawab pertanyaan',left:'“Di tempat itu ada siapa?”',right:'“Orang itu sekarang ada di mana?”'},
     {aspect:'Contoh',left:'教室[きょうしつ]==に==先生[せんせい]==がいます==。',right:'先生[せんせい]==は==教室[きょうしつ]==にいます==。',ja:true},
     {aspect:'Terjemahan',left:'Di kelas ada guru.',right:'Guru ada di kelas.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Lokasi keberadaan pakai に, bukan で',
     wrong:'部屋[へや]で猫[ねこ]がいます。',
     right:'部屋[へや]==に==猫[ねこ]==がいます==。',
     reason:'います menyatakan keberadaan (bukan kegiatan aktif), jadi tempatnya wajib memakai **に**, bukan で.',
    },
    {
     kind:'boundary',
     badge:'Jangan lupa の sebelum kata posisi',
     wrong:'いす下[した]に猫[ねこ]がいます。',
     right:'いす==の==下[した]==に==猫[ねこ]がいます。',
     reason:'Hubungkan benda dengan kata posisinya (上[うえ], 下[した], 中[なか], 前[まえ]) menggunakan **の**: いすの下[した]に.',
    },
   ],
  },
  writing:{
   heading:'Coba gambarkan keberadaan orang atau hewan di suatu tempat.',
   prompt:'Tulis 2 kalimat memakai Tempat に + Orang/Hewan がいます (coba gunakan kata posisi seperti 中[なか], 前[まえ], atau 下[した]).',
   aids:[
    {ja:'部屋[へや]に',meaning:'di kamar'},
    {ja:'〜の下[した]に',meaning:'di bawah …'},
    {ja:'友達[ともだち]がいます',meaning:'ada teman'},
    {ja:'猫[ねこ]がいます',meaning:'ada kucing'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Tempat keberadaan ditandai partikel に (bukan で).',
    'Subjek makhluk hidup ditandai が diikuti います.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Di X ada Y',value:'Tempat ==に== Orang/Hewan ==がいます==',isJa:true},
    {key:'Y ada di X',value:'Orang/Hewan ==は== Tempat ==にいます==',isJa:true},
    {key:'Posisi',value:'N の 上[うえ]/下[した]/中[なか]/隣[となり] ==に==',isJa:true},
    {key:'Tidak ada siapa-siapa',value:'Tempat に 誰[だれ]も==いません==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu pakai **に** (bukan で) untuk lokasi bersama います, dan gunakan **の** sebelum kata posisi (**いすの下[した]に**).',
   reminder:{ja:'教室[きょうしつ]==に==先生[せんせい]==がいます==。',translation:'Di kelas ada guru.'},
   relatedTitle:'Pola lokasi terkait',
   related:[
    {ja:'Tempat に Benda があります',meaning:'di tempat X ada benda Y'},
    {ja:'上[うえ]・下[した]・前[まえ]・後[うし]ろ',meaning:'kata posisi ruang'},
    {ja:'Tempat で V',meaning:'tempat aktivitas aktif'},
   ],
  },
  practiceLead:'Pastikan lokasi keberadaan selalu memakai に (bukan で) dan subjek orang/hewan memakai がいます.',
 },

 G037:{
  id:'G037',
  strandLabel:'Keberadaan · Lokasi Benda',
  meaning:{
   heading:'Menyebutkan letak benda atau tempat: Lokasi に + Benda があります.',
   lead:'Sama persis strukturnya dengan G036, tapi khusus untuk **benda mati, tumbuhan, dan bangunan**: **Lokasi に + Benda があります** (“Di lokasi X ada benda Y”).',
   beforeAfter:{
    beforeLabel:'Hanya menyebut bendanya',
    beforeText:'本[ほん]があります。',
    beforeIsJapanese:true,
    beforeSub:'Ada buku. (Di mana letaknya?)',
    afterLabel:'Tambahkan lokasi spesifik dengan に',
    afterJa:'机[つくえ]の上[うえ]==に==本[ほん]==があります==。',
    afterSub:'Di atas meja ada buku.',
   },
   breakdownTitle:'Bedah kalimat · kata posisi (の + posisi + に) + benda',
   tokens:[
    {ja:'机[つくえ]の上[うえ]==に==',role:'Lokasi spesifik',literal:'di atas meja',focus:true},
    {ja:'本[ほん]==が==',role:'Benda yang ada',literal:'buku',focus:true},
    {ja:'==あります==',role:'Ada (benda)',literal:'ada',focus:true},
   ],
  },
  formation:{
   heading:'Gabungkan kata posisi ruang dengan の + に untuk arah yang presisi.',
   lead:'Hafalkan kata posisi inti: **上[うえ]** (atas), **下[した]** (bawah), **中[なか]** (dalam), **前[まえ]** (depan), **後[うし]ろ** (belakang), **隣[となり]** (sebelah), **近[ちか]く** (dekat). Semuanya disambung dengan **N の + posisi + に**.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Tempat / N の Posisi + ==に==',label:'Di mana',focus:true},
    {form:'Benda + ==が==',label:'Apa yang ada',focus:true},
    {form:'==あります==',label:'Ada'},
   ],
   workedParts:['かばんの中[なか]==に==','財布[さいふ]==が==','==あります==。'],
   workedTranslation:'Di dalam tas ada dompet.',
   tables:[
    {
     heading:'Kata posisi ruang yang paling sering keluar di N5',
     headers:['Posisi','Contoh kalimat','Arti'],
     rows:[
      {cells:['上[うえ] / 下[した]','机[つくえ]の上[うえ]==に==写真[しゃしん]==があります==。','Di atas meja ada foto.'],jaCols:[0,1]},
      {cells:['中[なか] / 外[そと]','箱[はこ]の中[なか]==に==りんご==があります==。','Di dalam kotak ada apel.'],jaCols:[0,1]},
      {cells:['前[まえ] / 後[うし]ろ','駅[えき]の前[まえ]==に==コンビニ==があります==。','Di depan stasiun ada minimarket.'],jaCols:[0,1]},
      {cells:['隣[となり] / 間[あいだ]','銀行[ぎんこう]の隣[となり]==に==郵便局[ゆうびんきょく]==があります==。','Di sebelah bank ada kantor pos.'],jaCols:[0,1],badge:{text:'Petunjuk arah',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'冷蔵庫[れいぞうこ]の中[なか]==に==何[なに]==があります==か。',translation:'Di dalam kulkas ada apa saja?'},
    {speaker:'B',ja:'卵[たまご]と牛乳[ぎゅうにゅう]==があります==。',translation:'Ada telur dan susu.'},
   ],
  },
  examples:{
   heading:'Kunci untuk mendeskripsikan ruangan dan memberi petunjuk jalan.',
   lead:'Sama seperti G036, kalau kamu mau menjawab “ATM ada di mana?”, balik saja jadi **ATM は コンビニの中[なか]にあります**.',
   sentence:{
    label:'Kalimat · Memberi petunjuk lokasi bangunan',
    ja:'病院[びょういん]と銀行[ぎんこう]の間[あいだ]==に==本屋[ほんや]==があります==。',
    translation:'Di antara rumah sakit dan bank ada toko buku.',
    note:'Untuk “di antara A dan B”, gunakan pola **A と B の間[あいだ]に**.',
   },
   dialogue:{
    label:'Percakapan · Mencari barang di rumah',
    turns:[
     {speaker:'A',ja:'すみません、はさみはどこ==にあります==か。',translation:'Permisi, gunting ada di mana ya?'},
     {speaker:'B',ja:'棚[たな]の上[うえ]の箱[はこ]の中[なか]==にあります==よ。',translation:'Ada di dalam kotak di atas rak.'},
    ],
    note:'Kamu bisa menumpuk posisi dengan の (棚[たな]の上[うえ]の箱[はこ]の中[なか]) untuk lokasi yang super akurat.',
   },
   reading:{
    label:'Bacaan singkat · Sekitar apartemenku',
    ja:'私[わたし]のアパートの近[ちか]く==に==大[おお]きいスーパー==があります==。スーパーの隣[となり]==に==パン屋[や]==があります==。毎朝[まいあさ]、そこでパンを買[か]います。',
    translation:'Di dekat apartemen saya ada supermarket besar. Di sebelah supermarket ada toko roti. Setiap pagi saya beli roti di sana.',
    note:'Lihat pergeserannya: untuk letak toko pakai **に + あります**, begitu masuk ke aktivitas membeli roti, ganti jadi **で + 買[か]います**!',
   },
   comparison:{
    heading:'Lokasi に Benda があります vs Benda は Lokasi にあります',
    leftLabel:'Lokasi に Benda があります',
    rightLabel:'Benda は Lokasi にあります',
    rows:[
     {aspect:'Fokus',left:'Menjelaskan **apa saja yang ada** di lokasi itu',right:'Menjelaskan **di mana letak** benda tertentu'},
     {aspect:'Contoh',left:'駅[えき]の前[まえ]==に==ATM==があります==。',right:'ATM==は==駅[えき]の前[まえ]==にあります==。',ja:true},
     {aspect:'Arti',left:'Di depan stasiun ada ATM.',right:'ATM ada di depan stasiun.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Pakai に, bukan で',
     wrong:'机[つくえ]の上[うえ]で本[ほん]があります。',
     right:'机[つくえ]の上[うえ]==に==本[ほん]==があります==。',
     reason:'Keberadaan benda selalu ditandai dengan **に**, bukan で.',
    },
    {
     kind:'boundary',
     badge:'Salah pilih います untuk benda',
     wrong:'かばんの中[なか]に鍵[かぎ]がいます。',
     right:'かばんの中[なか]==に==鍵[かぎ]==があります==。',
     reason:'Kunci (鍵[かぎ]) adalah benda mati—wajib memakai **あります**.',
    },
   ],
  },
  writing:{
   heading:'Coba deskripsikan isi mejamu atau sekitar rumahmu.',
   prompt:'Tulis 2 kalimat memakai Lokasi に + Benda があります dengan kata posisi (上[うえ], 中[なか], 前[まえ], atau 隣[となり]).',
   aids:[
    {ja:'机[つくえ]の上[うえ]に',meaning:'di atas meja'},
    {ja:'かばんの中[なか]に',meaning:'di dalam tas'},
    {ja:'駅[えき]の前[まえ]に',meaning:'di depan stasiun'},
    {ja:'があります',meaning:'ada (benda)'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Lokasi benda memakai の + kata posisi + に (bukan で).',
    'Benda mati menggunakan が + あります.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Di X ada Y',value:'Lokasi ==に== Benda ==があります==',isJa:true},
    {key:'Y ada di X',value:'Benda ==は== Lokasi ==にあります==',isJa:true},
    {key:'Di antara',value:'A と B の間[あいだ]==に==',isJa:true},
    {key:'Kata posisi',value:'上[うえ]・下[した]・中[なか]・前[まえ]・後[うし]ろ・隣[となり]',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu pakai **に** (bukan で) bersama あります untuk lokasi benda, dan hubungkan kata posisi dengan **の** (**駅[えき]の前[まえ]に**).',
   reminder:{ja:'机[つくえ]の上[うえ]==に==本[ほん]==があります==。',translation:'Di atas meja ada buku.'},
   relatedTitle:'Pola lokasi terkait',
   related:[
    {ja:'Lokasi に Orang がいます',meaning:'lokasi makhluk hidup'},
    {ja:'A や B など',meaning:'menyebut beberapa contoh benda'},
    {ja:'ここ・そこ・あそこ',meaning:'di sini / situ / sana'},
   ],
  },
  practiceLead:'Periksa kata posisi (の + posisi + に) dan pastikan benda mati menggunakan があります, bukan で atau います.',
 },

 G038:{
  id:'G038',
  strandLabel:'Partikel · Daftar Contoh',
  meaning:{
   heading:'Menyebut beberapa contoh benda (tidak semuanya) dengan や dan など.',
   lead:'Kalau daftar bendamu masih panjang dan kamu cuma mau menyebut **dua–tiga contoh saja** (“seperti buku, pulpen, dan lain-lain”), hubungkan dengan **や**, lalu boleh tutup dengan **など**.',
   beforeAfter:{
    beforeLabel:'Daftar lengkap dan tertutup (と)',
    beforeText:'かばんの中[なか]に本[ほん]とペンがあります。',
    beforeIsJapanese:true,
    beforeSub:'Di dalam tas ada buku dan pena. (Hanya dua benda itu saja)',
    afterLabel:'Menyebut sebagian contoh saja (や…など)',
    afterJa:'かばんの中[なか]に本[ほん]==や==ペン==など==があります。',
    afterSub:'Di dalam tas ada buku, pena, dan lain-lain. (Masih ada barang lain)',
   },
   breakdownTitle:'Bedah kalimat · や menyiratkan “dan barang lain juga”',
   tokens:[
    {ja:'本[ほん]==や==',role:'Contoh pertama',literal:'buku, lalu…',focus:true},
    {ja:'ペン',role:'Contoh kedua',literal:'pena'},
    {ja:'==など==',role:'“Dan lain-lain” (opsional)',literal:'dll.',focus:true},
    {ja:'があります',role:'Predikat',literal:'ada'},
   ],
  },
  formation:{
   heading:'Hubungkan kata benda dengan や, lalu tambahkan など bila ingin mempertegas.',
   lead:'**や** hanya dipakai untuk menghubungkan **kata benda** (bukan kata kerja atau kata sifat). **など** bersifat opsional, tapi sangat sering menemani や di akhir daftar.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'N₁',label:'Contoh 1'},
    {form:'==や==',label:'Penghubung contoh',focus:true},
    {form:'N₂ (+ ==など==)',label:'Contoh 2 (+ dll.)',focus:true},
   ],
   workedParts:['りんご','==や==','みかん==など==を買[か]いました。'],
   workedTranslation:'Saya membeli apel, jeruk, dan lain-lain.',
   tables:[
    {
     heading:'Membandingkan daftar terbuka (や) vs daftar lengkap (と)',
     headers:['Jenis daftar','Pola','Contoh kalimat','Makna tersirat'],
     rows:[
      {cells:['Sebagian contoh','N₁ ==や== N₂ (==など==)','パン==や==卵[たまご]==など==を食[た]べます。','Ada makanan lain selain roti & telur'],jaCols:[1,2],badge:{text:'Terbuka',tone:'mint'}},
      {cells:['Daftar lengkap','N₁ ==と== N₂','パン==と==卵[たまご]を食[た]べます。','Hanya makan roti dan telur saja'],jaCols:[1,2],badge:{text:'Lengkap',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'週末[しゅうまつ]、スーパーで何[なに]を買[か]いましたか。',translation:'Akhir pekan kamu beli apa di supermarket?'},
    {speaker:'B',ja:'野菜[やさい]==や==果物[くだもの]==など==を買[か]いました。',translation:'Saya beli sayur, buah, dan lain-lain.'},
   ],
  },
  examples:{
   heading:'Bikin cerita tentang belanja, isi kamar, atau hobi terasa natural.',
   lead:'Orang Jepang sangat sering memakai **や (など)** karena terasa lebih luwes daripada menyebut seluruh isi tas atau belanjaan satu per satu.',
   sentence:{
    label:'Kalimat · Isi ruangan',
    ja:'部屋[へや]にベッド==や==机[つくえ]==など==があります。',
    translation:'Di kamar ada tempat tidur, meja, dan lain-lain.',
    note:'Partikel が, を, atau は ditaruh **setelah** など (などがあります / などを買[か]います).',
   },
   dialogue:{
    label:'Percakapan · Rekomendasi tempat wisata',
    turns:[
     {speaker:'A',ja:'日本[にほん]でどこへ行[い]きたいですか。',translation:'Di Jepang kamu ingin pergi ke mana?'},
     {speaker:'B',ja:'京都[きょうと]==や==大阪[おおさか]へ行[い]きたいです。',translation:'Saya ingin pergi ke tempat seperti Kyoto, Osaka, dan sekitarnya.'},
    ],
    note:'Tanpa など pun, memakai や sudah otomatis menyiratkan masih ada kota lain yang menarik.',
   },
   reading:{
    label:'Bacaan singkat · Oleh-oleh dari Jepang',
    ja:'デパートで家族[かぞく]にお土産[みやげ]を買[か]いました。抹茶[まっちゃ]のお菓子[かし]==や==きれいなお茶碗[ちゃわん]==など==を買[か]いました。家族[かぞく]はとても喜[よろこ]びました。',
    translation:'Saya membeli oleh-oleh untuk keluarga di department store. Saya membeli kue matcha, mangkuk teh cantik, dan lain-lain. Keluarga saya sangat senang.',
    note:'Pasangan や…など membuat daftar belanjaan terdengar ringkas tanpa perlu menyebut setiap barang.',
   },
   comparison:{
    heading:'N₁ や N₂ (など) vs N₁ と N₂',
    leftLabel:'N₁ や N₂（など）',
    rightLabel:'N₁ と N₂',
    rows:[
     {aspect:'Kelengkapan',left:'**Contoh saja** (masih ada yang lain)',right:'**Daftar lengkap** (hanya itu saja)'},
     {aspect:'Boleh ditambah など?',left:'**Ya**, sangat cocok dengan など',right:'**Jangan** pasang など di belakang と'},
     {aspect:'Contoh',left:'本[ほん]==や==雑誌[ざっし]==など==',right:'本[ほん]==と==雑誌[ざっし]',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan campur と dengan など',
     wrong:'本[ほん]とペンなどがあります。',
     right:'本[ほん]==や==ペン==など==があります。',
     reason:'と menyiratkan daftar lengkap, sedangkan など menyiratkan “dan lain-lain”—keduanya saling bertentangan. Pasangkan など dengan **や**.',
    },
    {
     kind:'boundary',
     badge:'や hanya untuk kata benda',
     wrong:'読[よ]むや書[か]くをします。',
     right:'読[よ]んだり書[か]いたりします。',
     reason:'や tidak bisa menghubungkan kata kerja—untuk menyebut beberapa contoh kegiatan, gunakan pola **〜たり〜たりします**.',
    },
   ],
  },
  writing:{
   heading:'Coba sebutkan beberapa contoh benda di sekitarmu.',
   prompt:'Tulis 2 kalimat memakai N₁ や N₂ (など) tentang barang di dalam tasmu atau makanan yang kamu suka.',
   aids:[
    {ja:'〜や〜など',meaning:'…, …, dan lain-lain'},
    {ja:'かばんの中[なか]に',meaning:'di dalam tas'},
    {ja:'があります',meaning:'ada'},
    {ja:'を買[か]いました',meaning:'membeli'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menghubungkan kata benda dengan や (bukan mencampur と dengan など).',
    'Partikel kalimat (が / を) diletakkan setelah など.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'N₁ ==や== N₂（==など==）+ partikel',isJa:true},
    {key:'Nuansa',value:'Menyebut sebagian contoh (“… dan lain-lain”)'},
    {key:'Khusus',value:'Hanya untuk **kata benda**'},
    {key:'Kontras',value:'Daftar lengkap → pakai ==と== (tanpa など)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan menggabungkan **と** dengan **など** (pakai **や…など**), dan jangan pakai **や** untuk kata kerja.',
   reminder:{ja:'かばんの中[なか]に本[ほん]==や==ペン==など==があります。',translation:'Di dalam tas ada buku, pena, dan lain-lain.'},
   relatedTitle:'Penghubung daftar lainnya',
   related:[
    {ja:'N₁ と N₂',meaning:'daftar lengkap (dan)'},
    {ja:'N₁ か N₂',meaning:'pilihan (atau)'},
    {ja:'V たり V たりします',meaning:'contoh kegiatan'},
   ],
  },
  practiceLead:'Bedakan kapan daftar bersifat contoh sebagian (や…など) vs daftar lengkap (と), dan pastikan hanya kata benda yang dihubungkan.',
 },

 G039:{
  id:'G039',
  strandLabel:'Angka & Pencacah · Jumlah Orang',
  meaning:{
   heading:'Menghitung dan menanyakan jumlah orang dengan 人[にん] dan 何人[なんにん].',
   lead:'Untuk menghitung orang, pakai pencacah **〜人[にん]** (atau tanyakan dengan **何人[なんにん]**). Hampir semuanya teratur—tapi **1 orang** dan **2 orang** punya bacaan khusus yang wajib hafal: **一人[ひとり]** dan **二人[ふたり]**!',
   beforeAfter:{
    beforeLabel:'Hanya menyebut keluarga',
    beforeText:'家族[かぞく]がいます。',
    beforeIsJapanese:true,
    beforeSub:'Ada keluarga. (Berapa orang?)',
    afterLabel:'Tambahkan jumlah orang dengan 人[にん]',
    afterJa:'家族[かぞく]は==四人[よにん]==です。',
    afterSub:'Keluarga saya berempat (4 orang).',
   },
   breakdownTitle:'Perhatikan dua bacaan khusus · 1 & 2 orang bukan いちにん/ににん',
   tokens:[
    {ja:'==一人[ひとり]==',role:'1 orang (khusus)',literal:'satu orang',focus:true},
    {ja:'==二人[ふたり]==',role:'2 orang (khusus)',literal:'dua orang',focus:true},
    {ja:'==三人[さんにん]==',role:'3 orang (mulai にん)',literal:'tiga orang'},
    {ja:'==四人[よにん]==',role:'4 orang (bukan よんにん)',literal:'empat orang',focus:true},
   ],
  },
  formation:{
   heading:'Hafalkan 1 (ひとり), 2 (ふたり), dan 4 (よにん); sisanya angka + にん.',
   lead:'Dalam kalimat dengan います, taruh jumlah orang **tepat sebelum kata kerjanya** tanpa partikel: **N が + Jumlah人[にん] + います**.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Orang + が',label:'Siapa yang dihitung'},
    {form:'==Angka + 人[にん]==',label:'Jumlah (tanpa partikel)',focus:true},
    {form:'います',label:'Ada / punya'},
   ],
   workedParts:['教室[きょうしつ]に学生[がくせい]が','==五人[ごにん]==','います。'],
   workedTranslation:'Di kelas ada lima pelajar.',
   tables:[
    {
     heading:'Daftar bacaan pencacah orang (1–10 & tanya)',
     headers:['Jumlah','Kanji & Bacaan','Catatan'],
     rows:[
      {cells:['1 & 2 orang','==一人[ひとり]==・==二人[ふたり]==','Bacaan asli Jepang (wajib hafal!)'],jaCols:[1],badge:{text:'Khusus',tone:'sand'}},
      {cells:['3 & 4 orang','三人[さんにん]・==四人[よにん]==','4 dibaca よにん (tanpa ん di よ)'],jaCols:[1],badge:{text:'Hati-hati',tone:'sand'}},
      {cells:['5–10 orang','五人[ごにん]・六人[ろくにん]・七人[ななにん]・八人[はちにん]・九人[きゅうにん]・十人[じゅうにん]','7 juga bisa しちにん'],jaCols:[1]},
      {cells:['Berapa orang?','==何人[なんにん]==','何人[なんにん]いますか / 何人[なんにん]家族[かぞく]ですか'],jaCols:[1],badge:{text:'Tanya',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'ご家族[かぞく]は==何人[なんにん]==ですか。',translation:'Keluarga Anda berapa orang?'},
    {speaker:'B',ja:'==四人[よにん]==です。両親[りょうしん]と妹[いもうと]と私[わたし]です。',translation:'Empat orang. Orang tua, adik perempuan, dan saya.'},
   ],
  },
  examples:{
   heading:'Langsung terpakai saat ditanya soal keluarga atau masuk restoran.',
   lead:'Begitu kamu masuk restoran di Jepang, pelayan hampir selalu menyapa dengan **何名様[なんめいさま]ですか** (versi sopan dari **何人[なんにん]ですか**). Cukup jawab **二人[ふたり]です** atau **三人[さんにん]です**!',
   sentence:{
    label:'Kalimat · Jumlah anggota kelas',
    ja:'私[わたし]のクラスに学生[がくせい]が==十人[じゅうにん]==います。',
    translation:'Di kelas saya ada sepuluh siswa.',
    note:'Jumlah orang (十人[じゅうにん]) selalu diletakkan di belakang partikel が, tepat sebelum います.',
   },
   dialogue:{
    label:'Percakapan · Di pintu masuk restoran',
    turns:[
     {speaker:'A',ja:'いらっしゃいませ。==何人[なんにん]==ですか。',translation:'Selamat datang. Untuk berapa orang?'},
     {speaker:'B',ja:'==二人[ふたり]==です。',translation:'Berdua (2 orang).'},
    ],
    note:'Jangan menjawab “ににん”—untuk dua orang selalu ucapkan **ふたり**.',
   },
   reading:{
    label:'Bacaan singkat · Keluarga besar',
    ja:'私[わたし]の家族[かぞく]は==五人[ごにん]==です。父[ちち]と母[はは]と兄[あに]が==一人[ひとり]==と妹[いもうと]が==一人[ひとり]==います。みんな元気[げんき]です。',
    translation:'Keluarga saya berlima. Ada ayah, ibu, satu kakak laki-laki, dan satu adik perempuan. Semuanya sehat.',
    note:'Perhatikan dua cara menyebut jumlah: 家族[かぞく]は五人[ごにん]です dan 兄[あに]が一人[ひとり]います.',
   },
   comparison:{
    heading:'Urutan dengan kata bilangan di Jepang',
    leftLabel:'Urutan natural (sebelum verba)',
    rightLabel:'Urutan dengan の (menerangkan nomina)',
    rows:[
     {aspect:'Pola',left:'Orang + が + **Jumlah人[にん]** + います',right:'**Jumlah人[にん]** + の + Orang'},
     {aspect:'Contoh',left:'学生[がくせい]が==三人[さんにん]==います。',right:'==三人[さんにん]の==学生[がくせい]が来[き]ました。',ja:true},
     {aspect:'Catatan',left:'Paling sering dipakai di percakapan',right:'Boleh dipakai saat menekankan grup'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Bacaan 1 & 2 orang salah',
     wrong:'いちにん / ににん',
     right:'==ひとり== / ==ふたり==',
     reason:'1 orang selalu **ひとり** dan 2 orang selalu **ふたり**—tidak pernah memakai にん.',
    },
    {
     kind:'error',
     badge:'4 orang = よにん',
     wrong:'よんにん / しにん',
     right:'==よにん==',
     reason:'4 orang dibaca **よにん** (tanpa ん), bukan よんにん dan hindari しにん.',
    },
   ],
  },
  writing:{
   heading:'Coba perkenalkan jumlah keluargamu atau teman sekelasmu.',
   prompt:'Tulis 2 kalimat menyebut berapa orang anggota keluargamu atau berapa saudara yang kamu punya memakai 人[にん].',
   aids:[
    {ja:'家族[かぞく]は〜人[にん]です',meaning:'keluarga saya … orang'},
    {ja:'一人[ひとり]・二人[ふたり]',meaning:'1 orang / 2 orang'},
    {ja:'四人[よにん]',meaning:'4 orang'},
    {ja:'います',meaning:'ada / punya'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan bacaan khusus 一人[ひとり], 二人[ふたり], 四人[よにん] dengan tepat.',
    'Menempatkan pencacah orang sebelum kata kerja tanpa partikel ekstra.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'1 & 2 orang',value:'==一人[ひとり]== · ==二人[ふたり]== (khusus!)',isJa:true},
    {key:'4 orang',value:'==四人[よにん]== (bukan よんにん)',isJa:true},
    {key:'Tanya',value:'==何人[なんにん]==いますか / ==何人[なんにん]==ですか',isJa:true},
    {key:'Posisi',value:'Orang が + ==〜人[にん]== + います',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu cek tiga bacaan jebakan: **1 = ひとり**, **2 = ふたり**, **4 = よにん**—dan jangan pasang partikel を/が setelah angkanya.',
   reminder:{ja:'私[わたし]の家族[かぞく]は==四人[よにん]==です。',translation:'Keluarga saya empat orang.'},
   relatedTitle:'Pencacah N5 lainnya',
   related:[
    {ja:'〜つ (一[ひと]つ・二[ふた]つ)',meaning:'benda umum'},
    {ja:'〜枚[まい]',meaning:'benda tipis'},
    {ja:'〜本[ほん]・〜個[こ]',meaning:'benda panjang / kecil'},
   ],
  },
  practiceLead:'Perhatikan bacaan khusus ひとり, ふたり, dan よにん, serta posisi pencacah sebelum kata kerja.',
 },
};
