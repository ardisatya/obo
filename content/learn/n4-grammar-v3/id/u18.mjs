export default {
 G120:{
  id:'G120',
  strandLabel:'Bentuk Verba & Diatesis · Membentuk Verba Kausatif (使役形)',
  meaning:{
   heading:'Mengubah kata kerja ke bentuk kausatif untuk menyatakan menyuruh atau mengizinkan.',
   lead:'Bagaimana cara mengatakan “membuat / menyuruh seseorang menulis” atau “mengizinkan anak bermain”? Bahasa Jepang tidak menambah kata terpisah di depan, melainkan mengubah ujung verbanya menjadi ==使役形[しえきけい]== (`〜せる / 〜させる`)! Sama seperti pasif, begitu selesai dibentuk, **SEMUA verba kausatif berkonjugasi persis seperti Golongan 2 (ichidan)** (`〜せます / 〜せない / 〜せた`)!',
   beforeAfter:{
    beforeLabel:'Kalimat biasa (subjek melakukan sendiri)',
    beforeText:'子[こ]どもが野菜[やさい]を食[た]べます。',
    beforeIsJapanese:true,
    beforeSub:'Anak makan sayuran.',
    afterLabel:'Bentuk kausatif (subjek membuat/menyuruh orang lain bertindak · 使役形)',
    afterJa:'母[はは]は子[こ]どもに野菜[やさい]を==食[た]べさせます==。',
    afterSub:'Ibu menyuruh/membuat anak makan sayuran.',
   },
   breakdownTitle:'Bedah perubahan · V kamus → 使役形 (semua jadi Gol. 2!)',
   tokens:[
    {ja:'書[か]く → ==書[か]かせる==',role:'Golongan 1 (baris あ + せる)',literal:'membuat/mengizinkan menulis',focus:true},
    {ja:'食[た]べる → ==食[た]べさせる==',role:'Golongan 2 (buang る + させる)',literal:'membuat/mengizinkan makan',focus:true},
    {ja:'する → ==させる== · 来[く]る → ==来[こ]させる==',role:'Golongan 3 (wajib hafal!)',literal:'menyuruh melakukan · menyuruh datang',focus:true},
   ],
   contextSignals:['Gol. 1: vokal あ＋せる (う→わ!)','Gol. 2: る → させる','する → させる','来[く]る → 来[こ]させる'],
  },
  formation:{
   heading:'Ubah akhiran kata kerja menjadi ～せる atau ～させる.',
   lead:'Sangat mudah diingat karena sejajar dengan pasif (G113)—cukup ganti `れる` menjadi ==せる== dan `られる` menjadi ==させる==: **(1) Golongan 1**: baris あ + ==せる== (akhiran `う` menjadi ==わ==: `買[か]う → 買[か]==わせる==`, `使[つか]う → 使[つか]==わせる==`); **(2) Golongan 2**: buang `る` + ==させる== (`見[み]る → 見[み]==させる==`); **(3) Golongan 3**: `する → ==させる==`, `来[く]る → ==来[こ]させる==`!',
   chainTitle:'V kamus → Ubah sesuai Gol. 1 / 2 / 3 → 使役形 (berkonjugasi seperti Gol. 2)',
   chainKind:'transform',
   steps:[
    {form:'書[か]く · 買[か]う · 読[よ]む',label:'Golongan 1 → baris あ + せる (う → わ!)'},
    {form:'食[た]べる · 見[み]る · 覚[おぼ]える',label:'Golongan 2 → buang る + させる'},
    {form:'==書[か]かせる · 買[か]わせる · 見[み]させる · させる · 来[こ]させる==',label:'使役形[しえきけい] lengkap',focus:true},
   ],
   tables:[
    {
     heading:'Tabel perubahan lengkap 使役形[しえきけい] (Golongan 1, 2, 3)',
     headers:['Golongan','Kamus → Kausatif','Bentuk sopan (ます)'],
     rows:[
      {
       cells:['Gol. 1 (umum)','書[か]く → ==書[か]かせる== · 読[よ]む → ==読[よ]ませる==','書[か]かせます · 読[よ]ませます'],
       jaCols:[1,2],
       badge:{text:'Baris あ＋せる',tone:'mint'},
      },
      {
       cells:['Gol. 1 (akhiran う!)','買[か]う → ==買[か]わせる== · 使[つか]う → ==使[つか]わせる==','買[か]わせます · 使[つか]わせます'],
       jaCols:[1,2],
       badge:{text:'う → わ!',tone:'sand'},
      },
      {
       cells:['Gol. 2 (ichidan)','見[み]る → ==見[み]させる== · 食[た]べる → ==食[た]べさせる==','見[み]させます · 食[た]べさせます'],
       jaCols:[1,2],
       badge:{text:'る → させる',tone:'sky'},
      },
      {
       cells:['Gol. 3 (tak beraturan)','する → ==させる== · 来[く]る → ==来[こ]させる==','させます · 来[こ]させます'],
       jaCols:[1,2],
       badge:{text:'Wajib hafal!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Jangan tertukar Kausatif (`せる / させる`) vs Pasif (`れる / られる`)!** Keduanya sama-sama memakai baris あ pada Golongan 1, hanya berbeda satu huruf konsonan: **書[か]かせる** = kausatif (“membuat/mengizinkan menulis”), sedangkan **書[か]かれる** = pasif (“ditulis”). Dan ingat: `使役形[しえきけい]` mencakup **dua makna sekaligus**: **mengizinkan (G121)** dan **menyuruh/menugaskan (G122)**!',
   qa:[
    {speaker:'A',ja:'新[あたら]しいアルバイトの人[ひと]には、まず何[なに]を覚[おぼ]えてもらいますか。',translation:'Untuk karyawan paruh waktu baru, pertama kita minta belajar apa?'},
    {speaker:'B',ja:'最初[さいしょ]にレジの使[つか]い方[かた]を==覚[おぼ]えさせます==。',translation:'Pertama saya akan menyuruhnya menghafalkan cara memakai mesin kasir.'},
   ],
  },
  examples:{
   heading:'Kunci pembuka seluruh Unit 18—dari memberi izin, menugaskan, meminta izin sopan (`〜させてください`), sampai `〜させていただく`!',
   lead:'Latih tanganmu mengubah 3 golongan sekaligus, terutama pasangan yang sering membuat kaku seperti `使[つか]う → 使[つか]わせる`, `待[ま]つ → 待[ま]たせる` (“membuat menunggu”), dan `来[く]る → 来[こ]させる`!',
   sentence:{
    label:'Kalimat · Meminta maaf karena membuat seseorang menunggu',
    ja:'道[みち]が込[こ]んでいて、長[なが]い間[あいだ]==お待[ま]たせして==すみませんでした。',
    translation:'Maaf sekali sudah membuat Anda menunggu lama karena jalan macet.',
    note:'待[ま]つ (Gol. 1) → 待[ま]たせる (“membuat menunggu”) → bentuk sopan お待[ま]たせしました sangat sering terdengar!',
   },
   dialogue:{
    label:'Percakapan · Orang tua membagi tugas di rumah',
    turns:[
     {speaker:'A',ja:'お宅[たく]では、お子[こ]さんに家[いえ]の手伝[てつだ]いを==させています==か。',translation:'Di rumah Anda, apakah anak dibiasakan/disuruh membantu pekerjaan rumah?'},
     {speaker:'B',ja:'ええ、毎日[まいにち]自分[じぶん]のお茶碗[ちゃわん]だけは==洗[あら]わせています==よ。',translation:'Iya, setiap hari paling tidak mangkuknya sendiri saya suruh cuci sendiri lho.'},
    ],
    note:'する → させる (`させています`) dan 洗[あら]う → 洗[あら]わせる (`洗[あら]わせています`, う→わ!).',
   },
   reading:{
    label:'Bacaan singkat · Gaya mengajar guru bahasa Jepang yang disukai siswa',
    ja:'私[わたし]の日本語[にほんご]の先生[せんせい]は、授業[じゅぎょう]でいつも学生[がくせい]にたくさん==話[はな]させます==。間違[まちが]えても怒[おこ]らないで、自分[じぶん]で答[こた]えを==考[かんが]えさせて==くれるので、みんな自信[じしん]がつきました。次[つぎ]の授業[じゅぎょう]では、好[す]きなテーマで発表[はっぴょう]==させる==予定[よてい]だそうです。',
    translation:'Guru bahasa Jepang saya selalu membuat para siswa banyak berbicara di kelas. Meski salah beliau tidak marah dan membiarkan kami memikirkan jawabannya sendiri, sehingga semua jadi percaya diri. Di kelas berikutnya, katanya beliau berencana menugaskan kami presentasi dengan tema bebas.',
    note:'話[はな]させます (Gol. 1), 考[かんが]えさせて (Gol. 2), dan 発表[はっぴょう]させる (Gol. 3) tampil berurutan!',
   },
   comparison:{
    heading:'Perbandingan · 使役形[しえきけい] (Kausatif) vs 受身形[うけみけい] (Pasif)',
    columns:[
     {label:'使役形[しえきけい] (Kausatif · せる/させる)',tone:'mint'},
     {label:'受身形[うけみけい] (Pasif · れる/られる)',tone:'sky'},
    ],
    rows:[
     {aspect:'Akhiran',cells:['Gol. 1 **〜せる** · Gol. 2 **〜させる**','Gol. 1 **〜れる** · Gol. 2 **〜られる**']},
     {aspect:'Arti dasar',cells:['**Membuat / menyuruh / mengizinkan** orang lain V','**Di-V** (menerima tindakan orang lain)']},
     {aspect:'Contoh 書[か]く / 来[く]る',ja:true,cells:['==書[か]かせる== · ==来[こ]させる==','==書[か]かれる== · ==来[こ]られる==']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Akhiran う pada Gol. 1 menjadi わ (bukan あ!) sebelum せる!',
     wrong:'子[こ]どもに新[あたら]しい辞書[じしょ]を使[つか]あせました。',
     right:'子[こ]どもに新[あたら]しい辞書[じしょ]を==使[つか]わせました==。',
     reason:'Sama seperti pasif dan ない, `使[つか]う / 買[か]う / 言[い]う` berubah ke **わ + せる** (`使[つか]わせる`, `買[か]わせる`, `言[い]わせる`)!',
    },
    {
     kind:'boundary',
     badge:'Bacaan kausatif 来る adalah 来させる (bukan 来させる atau 来させる)!',
     wrong:'明日[あした]は弟[おとうと]も会場[かいじょう]へ来[き]させます。',
     right:'明日[あした]は弟[おとうと]も会場[かいじょう]へ==来[こ]させます==。',
     reason:'`来[く]る` adalah verba tak beraturan Golongan 3: bentuk kausatifnya selalu dibaca **来[こ]させる** (pangkal `こ`)!',
    },
   ],
  },
  writing:{
   heading:'Latih pembentukan 使役形[しえきけい] dengan menulis 1–2 kalimat tentang guru/orang tua yang menyuruh atau mengizinkan seseorang bertindak!',
   prompt:'Tulis 1–2 kalimat memakai bentuk kausatif Gol. 1, Gol. 2, atau Gol. 3.',
   starter:'（A）は（B）に（objek）を（V使役形[しえきけい]）==ます / ました==。',
   aids:[
    {ja:'書[か]かせます',meaning:'menyuruh/mengizinkan menulis'},
    {ja:'使[つか]わせます',meaning:'mengizinkan/menyuruh memakai'},
    {ja:'食[た]べさせます',meaning:'menyuruh/membiarkan makan'},
    {ja:'待[ま]たせます',meaning:'membuat menunggu'},
    {ja:'来[こ]させます',meaning:'menyuruh/mengizinkan datang'},
   ],
   placeholder:'Tulis kalimat dengan bentuk kausatif 使役形[しえきけい] di sini…',
   rubric:[
    'Membentuk 使役形[しえきけい] tepat sesuai Golongan 1 (う→わ), Golongan 2 (+させる), atau Golongan 3 (させる / 来[こ]させる).',
    'Mengonjugasikan hasil kausatif seperti verba Golongan 2.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Gol. 1',value:'baris あ + ==せる== · khusus `う → わせる` (`買[か]わせる`)',isJa:true},
    {key:'Gol. 2',value:'buang る + ==させる== (`食[た]べさせる` · `見[み]させる`)',isJa:true},
    {key:'Gol. 3',value:'する → ==させる== · 来[く]る → ==来[こ]させる==',isJa:true},
    {key:'Lanjutan',value:'Semua kausatif berkonjugasi seperti **Gol. 2** (`〜せます`)'},
   ],
   exceptionTitle:'Awas う → わ dan 来させる!',
   exceptionBody:'`買[か]う → 買[か]わせる` (bukan `買[か]あせる`), `来[く]る → 来[こ]させる` (pangkal `こ`), dan jangan tertukar dengan pasif (`書[か]かれる`)!',
   reminder:{ja:'先生[せんせい]は学生[がくせい]に漢字[かんじ]を==書[か]かせます==。',translation:'Guru menyuruh/membuat para siswa menulis kanji.'},
   relatedTitle:'Keluarga bentuk kausatif',
   related:[
    {ja:'〜させる (izin)',meaning:'mengizinkan / membiarkan (G121)'},
    {ja:'〜させる (tugas)',meaning:'menyuruh / menugaskan (G122)'},
    {ja:'使役受身形[しえきうけみけい]',meaning:'dipaksa melakukan (G126)'},
   ],
  },
  practiceLead:'Bentuk 使役形[しえきけい] sesuai golongan verba (う→わ pada Gol. 1, る→させる pada Gol. 2, する→させる, 来[く]る→来[こ]させる) lalu konjugasikan seperti Golongan 2.',
 },

 G121:{
  id:'G121',
  strandLabel:'Bentuk Verba & Diatesis · Mengizinkan & Membiarkan (〜させる)',
  meaning:{
   heading:'Menyatakan pihak berwenang mengizinkan seseorang melakukan hal yang diinginkannya.',
   lead:'Banyak pelajar mengira `〜させる` selalu berarti “menyuruh/memaksa”—padahal tidak! Ketika **pelaku B memang INGIN melakukannya** (misalnya anak ingin memilih bukunya sendiri, atau kamu ingin kuliah di luar negeri) dan pihak A meloloskannya, ==〜させる== berarti **“mengizinkan / membiarkan”**!',
   visual:{
    mode:'perspective',
    actorRole:'Pemberi izin (Aは)',
    actorJa:'両親[りょうしん]は',
    actorSub:'Memegang wewenang & meloloskan keinginan B',
    actionJa:'留学[りゅうがく]==させてくれました==',
    actionLabel:'Kausatif makna izin (sering + てくれる)',
    targetRole:'Pelaku yang diizinkan (Bに)',
    targetJa:'私[わたし]に',
    targetSub:'Memang ingin melakukan tindakan V',
   },
   breakdownTitle:'Bedah peran kalimat · Aは (pemberi izin) + Bに + V使役形',
   tokens:[
    {ja:'両親[りょうしん]は',role:'Pemberi izin (Aは)',literal:'orang tua saya'},
    {ja:'私[わたし]==に==',role:'Penerima izin (Bに)',literal:'kepada saya'},
    {ja:'留学[りゅうがく]==させてくれました==',role:'Mengizinkan (+ syukur)',literal:'mengizinkan saya studi ke luar negeri',focus:true},
   ],
   contextSignals:['好[す]きな〜を選[えら]ばせる','自由[じゆう]に〜させる (membiarkan bebas)','〜たがっている→〜させる','〜させてくれました (bersyukur diizinkan)'],
  },
  formation:{
   heading:'Pasangkan pemberi izin dengan は, pelaku dengan に, lalu gunakan bentuk kausatif.',
   lead:'Bagaimana pembaca tahu sebuah kalimat kausatif berarti **“mengizinkan” (G121)** dan bukan “menyuruh” (G122)? Ada **3 penanda emas**: **(1)** Kata petunjuk keinginan/kebebasan seperti **好[す]きなように**, **自由[じゆう]に**, **〜たい / 〜たがる**; **(2)** Pada verba intransitif (`遊[あそ]ぶ`, `行[い]く`), menandai pelaku dengan ==に== (`子[こ]ども==に==遊[あそ]ばせる`) lebih menonjolkan izin yang diinginkan anak (sedangkan `を` lebih terasa menyuruh/membuat); **(3)** Jika **kamu sendiri yang bersyukur diizinkan**, tambahkan ==〜てくれる== (`行[い]かせてくれました`)!',
   chainTitle:'Aは（pemberi izin）+ Bに（yang ingin）+ (Nを) + V使役形（＋てくれる）',
   chainKind:'formula',
   steps:[
    {form:'Aは（orang tua · guru · atasan）',label:'Pihak yang memberi izin'},
    {form:'Bに + petunjuk keinginan (好[す]きな · 自由[じゆう]に)',label:'Pelaku B memang ingin melakukan V'},
    {form:'==V使役形[しえきけい]（＋てくれる）==',label:'Mengizinkan / membiarkan B bertindak',focus:true},
   ],
   tables:[
    {
     heading:'Tiga sinyal kuat makna IZIN pada 〜させる',
     headers:['Sinyal','Contoh kalimat','Kenapa terbaca “izin”?'],
     rows:[
      {
       cells:['Petunjuk kebebasan','先生[せんせい]は学生[がくせい]に==自由[じゆう]にテーマを選[えら]ばせました==。','Ada kata **自由[じゆう]に** (“dengan bebas”)—siswa memilih sesuai minat.'],
       jaCols:[1],
       badge:{text:'自由[じゆう]に',tone:'mint'},
      },
      {
       cells:['Keinginan pelaku (〜たがる)','犬[いぬ]が外[そと]へ出[で]たがっていたので、庭[にわ]で==遊[あそ]ばせました==。','Pelaku (`犬[いぬ]`) jelas ingin keluar bermain!'],
       jaCols:[1],
       badge:{text:'〜たがる',tone:'sky'},
      },
      {
       cells:['Rasa syukur penutur (+ てくれる)','父[ちち]は私[わたし]の夢[ゆめ]を応援[おうえん]して、音楽[おんがく]を==続[つづ]けさせてくれました==。','Tambahan **てくれました** langsung menandakan izin yang disyukuri!'],
       jaCols:[1],
       badge:{text:'〜させてくれる',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Wajib tambahkan `〜てくれる` saat kamu sendiri yang diizinkan!** Jika kamu berkata `母[はは]は私[わたし]に旅行[りょこう]に行[い]かせました` (polos tanpa `てくれた`), kalimat itu bisa terdengar seperti Ibu “menyuruhmu pergi”. Begitu ditambah **てくれました** (`行[い]かせてくれました`), langsung jelas 100% bahwa kamu bersyukur Ibu **mengizinkanmu** pergi!',
   qa:[
    {speaker:'A',ja:'お父[とう]さんは、一人暮[ひとりぐ]らしに賛成[さんせい]してくれましたか。',translation:'Apakah ayahmu setuju kamu tinggal sendiri?'},
    {speaker:'B',ja:'最初[さいしょ]は心配[しんぱい]していましたが、最後[さいご]は「頑張[がんば]れ」と言[い]って==一人暮[ひとりぐ]らしさせてくれました==。',translation:'Awalnya beliau khawatir, tapi akhirnya bilang “Semangat ya” dan mengizinkan saya tinggal sendiri.'},
   ],
  },
  examples:{
   heading:'Sangat menyentuh saat bercerita tentang dukungan orang tua, kebebasan memilih dari guru, dan membiarkan hewan peliharaan/anak bermain.',
   lead:'Perhatikan: kata **好[す]きなだけ** (“sepuasnya”) dan **思[おも]う存分[ぞんぶん]** (“sepuas hati”) adalah petunjuk langsung makna membiarkan/mengizinkan!',
   sentence:{
    label:'Kalimat · Orang tua membiarkan anak memilih sendiri',
    ja:'誕生日[たんじょうび]だったので、娘[むすめ]に好[す]きなケーキを==選[えら]ばせました==。',
    translation:'Karena hari ulang tahunnya, saya mengizinkan/membiarkan putri saya memilih kue yang ia suka.',
    note:'好[す]きなケーキ memberi sinyal jelas bahwa anak menginginkannya → makna izin.',
   },
   dialogue:{
    label:'Percakapan · Menceritakan kebaikan atasan memberi kesempatan proyek baru',
    turns:[
     {speaker:'A',ja:'新[あたら]しいプロジェクトのリーダーになったんですね！すごい！',translation:'Kamu jadi pemimpin proyek baru ya! Keren banget!'},
     {speaker:'B',ja:'はい、挑戦[ちょうせん]してみたいと話[はな]したら、部長[ぶちょう]が私[わたし]に==やらせてくれた==んです。',translation:'Iya, waktu saya bilang ingin mencoba, kepala bagian mengizinkan saya mengerjakannya.'},
    ],
    note:'挑戦[ちょうせん]してみたい + やらせてくれた = perpaduan sempurna keinginan + izin yang disyukuri.',
   },
   reading:{
    label:'Bacaan singkat · Kenangan dukungan keluarga saat belajar musik',
    ja:'高校[こうこう]のとき、私[わたし]はピアノをもっと本格[ほんかく]的[てき]に学[まな]びたいと思[おも]っていました。両親[りょうしん]は忙[いそが]しい中[なか]で私[わたし]の気持[きも]ちを大切[たいせつ]にしてくれて、毎週[まいしゅう]教室[きょうしつ]に==通[かよ]わせてくれました==。自分[じぶん]の好[す]きな道[みち]を==歩[ある]かせてくれた==家族[かぞく]に、今[いま]も感謝[かんしゃ]しています。',
    translation:'Waktu SMA saya ingin belajar piano lebih serius. Di tengah kesibukan mereka, orang tua menghargai keinginan saya dan mengizinkan saya rutin les setiap minggu. Hingga kini saya tetap berterima kasih kepada keluarga yang telah membiarkan saya menempuh jalan yang saya sukai.',
    note:'通[かよ]わせてくれました dan 歩[ある]かせてくれた memancarkan kehangatan izin dan dukungan.',
   },
   comparison:{
    heading:'Perbandingan · 〜させる (Mengizinkan · G121) vs 〜させる (Menyuruh · G122)',
    columns:[
     {label:'〜させる (Mengizinkan · G121)',tone:'mint'},
     {label:'〜させる (Menyuruh · G122)',tone:'sky'},
    ],
    rows:[
     {aspect:'Keinginan pelaku B',cells:['**B memang INGIN** melakukannya','**A yang menghendaki / mewajibkan**']},
     {aspect:'Penanda konteks',cells:['`自由[じゆう]に` · `好[す]きな` · `〜たい` · `〜させてくれる`','Tugas, aturan, latihan, pekerjaan (`片付[かたづ]けさせる`)']},
     {aspect:'Contoh',ja:true,cells:['子[こ]どもに好[す]きな本[ほん]を==読[よ]ませた==。','生徒[せいと]に毎日[まいにち]漢字[かんじ]を==書[か]かせた==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Tambahkan てくれる jika KAMU yang bersyukur menerima izin!',
     wrong:'父[ちち]は私[わたし]に車[くるま]を運転[うんてん]させました。（maksudnya: Ayah berbaik hati mengizinkan saya menyetir）',
     right:'父[ちち]は私[わたし]に車[くるま]を==運転[うんてん]させてくれました==。',
     reason:'Kausatif polos `運転[うんてん]させました` bisa terbaca “Ayah menyuruh saya menyetir”. Dengan **〜させてくれました**, rasa izin dan syukur langsung jelas!',
    },
    {
     kind:'boundary',
     badge:'Berikan konteks keinginan B supaya tidak terbaca sebagai perintah!',
     wrong:'子[こ]どもを公園[こうえん]で遊[あそ]ばせました。（bisa terasa menyuruh keluar rumah）',
     right:'子[こ]どもが外[そと]へ行[い]きたがったので、公園[こうえん]で==遊[あそ]ばせました==。',
     reason:'Menambahkan konteks keinginan (`行[い]きたがった`, `自由[じゆう]に`) dan memakai `に` pada pelaku membuat tafsir “mengizinkan/membiarkan” tak terbantahkan.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu momen saat orang tua, guru, atau atasan mengizinkanmu melakukan sesuatu yang kamu inginkan memakai 〜させてくれました (atau kamu mengizinkan seseorang memakai 〜させました)!',
   prompt:'Tulis 1–2 kalimat memakai konteks keinginan + V使役形[しえきけい]（＋てくれました）.',
   starter:'（A）は（B）に（自由[じゆう]に / 好[す]きな〜）を（V使役形[しえきけい]）==てくれました / ました==。',
   aids:[
    {ja:'選[えら]ばせてくれました',meaning:'mengizinkan saya memilih'},
    {ja:'行[い]かせてくれました',meaning:'mengizinkan saya pergi'},
    {ja:'留学[りゅうがく]させてくれました',meaning:'mengizinkan saya studi ke luar negeri'},
    {ja:'自由[じゆう]に',meaning:'dengan bebas'},
    {ja:'好[す]きなように',meaning:'sesuka hati / sesuai keinginan'},
   ],
   placeholder:'Tulis kalimat izin dengan 〜させる di sini…',
   rubric:[
    'Menggunakan bentuk kausatif yang tepat dengan petunjuk keinginan/kebebasan pelaku.',
    'Menambahkan 〜てくれる saat pembicara sendiri yang bersyukur menerima izin.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'Aは B==に==（Nを）==V使役形[しえきけい]==',isJa:true},
    {key:'Penanda izin',value:'`自由[じゆう]に` · `好[す]きな〜` · `〜たがる` (B ingin!)',isJa:true},
    {key:'Saya diizinkan',value:'Aは私[わたし]に〜==させてくれました== (syukur!)',isJa:true},
    {key:'Intransitif',value:'Pakai B==に== (`子[こ]どもに遊[あそ]ばせる`) → nuansa izin',isJa:true},
   ],
   exceptionTitle:'Polos vs 〜させてくれる!',
   exceptionBody:'Kalau kamu sendiri yang diizinkan dan bersyukur, tambahkan **〜てくれました** supaya tidak terdengar seperti “disuruh”!',
   reminder:{ja:'両親[りょうしん]は私[わたし]に好[す]きな仕事[しごと]を==選[えら]ばせてくれました==。',translation:'Orang tua saya mengizinkan saya memilih pekerjaan yang saya sukai.'},
   relatedTitle:'Keluarga kausatif & izin',
   related:[
    {ja:'〜させる (menugaskan)',meaning:'menyuruh / mewajibkan (G122)'},
    {ja:'〜させてください',meaning:'meminta izin langsung (G123)'},
    {ja:'〜させてもらう',meaning:'mendapat izin melakukan (G124)'},
   ],
  },
  practiceLead:'Gunakan bentuk kausatif bersama konteks keinginan/kebebasan pelaku (dan tambahkan 〜てくれる saat kamu bersyukur diizinkan) untuk menyatakan makna “mengizinkan/membiarkan”.',
 },

 G122:{
  id:'G122',
  strandLabel:'Bentuk Verba & Diatesis · Menyuruh & Menugaskan (〜させる)',
  meaning:{
   heading:'Melaporkan pihak berwenang menyuruh atau menugaskan seseorang melakukan sesuatu.',
   lead:'Guru menugaskan murid menulis karangan, atasan menyuruh staf mengecek data, atau pelatih menyuruh pemain berlari keliling lapangan—dalam konteks tugas, pelatihan, atau aturan kerja, ==〜させる== berarti **“menyuruh / menugaskan / membuat seseorang melakukan”**!',
   visual:{
    mode:'perspective',
    actorRole:'Pihak berwenang (Aは)',
    actorJa:'先生[せんせい]は',
    actorSub:'Guru / Atasan / Pelatih / Orang tua',
    actionJa:'作文[さくぶん]を==書[か]かせました==',
    actionLabel:'Menugaskan / menyuruh (使役形[しえきけい])',
    targetRole:'Pelaku tugas (Bに / Bを)',
    targetJa:'生徒[せいと]に',
    targetSub:'Mengerjakan tugas dari A',
   },
   breakdownTitle:'Bedah partikel · Transitif: Bに Nを Vさせる · Intransitif: Bを Vさせる',
   tokens:[
    {ja:'先生[せんせい]は',role:'Pihak berwenang (Aは)',literal:'guru'},
    {ja:'生徒[せいと]==に==作文[さくぶん]==を==',role:'Transitif: Bに + objek を',literal:'kepada murid · karangan',focus:true},
    {ja:'==書[か]かせました==',role:'Menugaskan (使役形[しえきけい])',literal:'menyuruh menulis',focus:true},
   ],
   contextSignals:['Transitif: Bに Nを Vさせる','Intransitif: Bを Vさせる','Jangan dobel を!','Bukan perintah langsung di muka!'],
  },
  formation:{
   heading:'Tandai pelaku dengan に jika ada objek を, atau dengan を pada verba intransitif.',
   lead:'Aturan partikel ==〜させる== (menugaskan) sangat rapi dan logis: **(1) Verba transitif** (sudah punya objek `を`, seperti `作文[さくぶん]を書[か]く`, `机[つくえ]を片付[かたづ]ける`) **WAJIB menandai pelaku dengan **==に== supaya tidak ada dua `を` dalam satu klausa (`生徒[せいと]==に==机[つくえ]==を==片付[かたづ]けさせた`); **(2) Verba intransitif** (tidak punya `を`, seperti `走[はし]る`, `立[た]つ`, `待[ま]つ`) menandai pelaku dengan ==を== (`選手[せんしゅ]==を==走[はし]らせた`)!',
   chainTitle:'Transitif: Aは Bに Nを Vさせる · Intransitif: Aは Bを Vさせる',
   chainKind:'formula',
   steps:[
    {form:'Verba transitif (ada Nを)',label:'B wajib memakai ==に== (`生徒[せいと]に机[つくえ]を片付[かたづ]けさせた`)'},
    {form:'Verba intransitif (tanpa Nを)',label:'B memakai ==を== (`選手[せんしゅ]を走[はし]らせた`)'},
    {form:'==V使役形[しえきけい]== (Gol. 2 wajib さ!)',label:'片付[かたづ]けさせる (bukan 片付[かたづ]けせる!)',focus:true},
   ],
   tables:[
    {
     heading:'Peta partikel Bに vs Bを pada 〜させる (menugaskan)',
     headers:['Jenis verba','Pola partikel','Contoh kalimat'],
     rows:[
      {
       cells:['Transitif (ada objek を)','Aは B==に== N==を== Vさせる','部長[ぶちょう]は新人[しんじん]==に==資料[しりょう]==を==コピーさせました。'],
       jaCols:[1,2],
       badge:{text:'Wajib Bに!',tone:'mint'},
      },
      {
       cells:['Intransitif (tanpa を)','Aは B==を== Vさせる','コーチは選手[せんしゅ]==を==グラウンドで==走[はし]らせました==。'],
       jaCols:[1,2],
       badge:{text:'Pakai Bを',tone:'sky'},
      },
      {
       cells:['Gol. 2 (jangan lupa さ!)','る → ==させる==','先生[せんせい]は生徒[せいと]に安全[あんぜん]ベルトを==着[つ]けさせました==。'],
       jaCols:[1,2],
       badge:{text:'Wajib さ!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Dua larangan penting:** **(1)** Jangan memakai `〜させる` untuk **menyuruh seseorang secara langsung di depan wajahnya** (“Hei, saya menyuruh kamu duduk!”)—`〜させる` dipakai untuk **melaporkan** siapa yang menugaskan siapa (untuk meminta langsung, pakai `〜てください`)! **(2)** Jangan melupakan huruf **さ** pada verba Golongan 2 (`片付[かたづ]けさせる`, BUKAN `片付[かたづ]けせる` ×)!',
   qa:[
    {speaker:'A',ja:'今日[きょう]の練習[れんしゅう]、ずいぶんハードでしたね。',translation:'Latihan hari ini berat banget ya.'},
    {speaker:'B',ja:'ええ、大会[たいかい]前[まえ]なので、監督[かんとく]がみんなを十周[じゅっしゅう]==走[はし]らせた==んです。',translation:'Iya, karena menjelang turnamen, pelatih menyuruh semuanya lari sepuluh putaran.'},
   ],
  },
  examples:{
   heading:'Sangat umum untuk laporan pelatihan, aturan keselamatan, pendidikan anak, dan pembagian kerja di kantor.',
   lead:'Perhatikan: saat kamu ingin **menceritakan kejadian yang sama dari sudut pandang orang yang disuruh/terpaksa** (“Saya disuruh lari 10 putaran oleh pelatih”), nanti kita pakai **使役受身形[しえきうけみけい]** di G126!',
   sentence:{
    label:'Kalimat · Guru menugaskan siswa merapikan kelas',
    ja:'掃除[そうじ]の時間[じかん]に、先生[せんせい]は生徒[せいと]==に==机[つくえ]==を==片付[かたづ]けさせました。',
    translation:'Saat jam bersih-bersih, guru menugaskan para siswa merapikan meja.',
    note:'Karena ada objek 机[つくえ]を, pelaku 生徒[せいと] wajib memakai に, dan 片付[かたづ]ける (Gol. 2) → 片付[かたづ]けさせました.',
   },
   dialogue:{
    label:'Percakapan · Membiasakan diri menghadapi presentasi di kantor',
    turns:[
     {speaker:'A',ja:'新入社員[しんにゅうしゃいん]の研修[けんしゅう]、どんなことをしているんですか。',translation:'Pelatihan karyawan baru kegiatannya apa saja?'},
     {speaker:'B',ja:'今週[こんしゅう]は、全員[ぜんいん]に五分間[ごふんかん]の自己紹介[じこしょうかい]を==発表[はっぴょう]させて==います。',translation:'Minggu ini kami menugaskan semuanya mempresentasikan perkenalan diri lima menit.'},
    ],
    note:'全員[ぜんいん]に (pelaku) + 自己紹介[じこしょうかい]を (objek) + 発表[はっぴょう]させています (Gol. 3).',
   },
   reading:{
    label:'Bacaan singkat · Aturan keselamatan saat praktikum laboratorium',
    ja:'理科[りか]の実験[じっけん]の前[まえ]に、先生[せんせい]は生徒[せいと]全員[ぜんいん]に安全[あんぜん]めがねを==着[つ]けさせました==。また、実験[じっけん]の手順[てじゅん]を声[こえ]に出[だ]して==確認[かくにん]させて==から始[はじ]めました。安全[あんぜん]のためなので、少[すこ]し厳[きび]しくても大切[たいせつ]なルールです。',
    translation:'Sebelum praktikum sains, guru mewajibkan seluruh siswa memakai kacamata pelindung. Beliau juga menyuruh mereka mengecek langkah eksperimen dengan suara lantang sebelum memulai. Karena demi keselamatan, walau sedikit ketat itu aturan yang penting.',
    note:'着[つ]けさせました (Gol. 2 dengan さ!) dan 確認[かくにん]させて (Gol. 3) menunjukkan wewenang guru demi keselamatan.',
   },
   comparison:{
    heading:'Perbandingan · Partikel Pelaku pada Kausatif Transitif vs Intransitif',
    columns:[
     {label:'Verba Transitif (ada Nを)',tone:'mint'},
     {label:'Verba Intransitif (tanpa Nを)',tone:'sky'},
    ],
    rows:[
     {aspect:'Partikel pelaku B',cells:['**WAJIB Bに** (karena `を` sudah dipakai objek!)','**Bを** (menyuruh/membuat) · Bに (nuansa izin)'],},
     {aspect:'Struktur',cells:['Aは B==に== N==を== Vさせる','Aは B==を== Vさせる']},
     {aspect:'Contoh',ja:true,cells:['生徒[せいと]==に==本[ほん]==を==読[よ]ませる。','子[こ]ども==を==早[はや]く寝[ね]させる。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'JANGAN pakai dua を dalam satu klausa—ubah pelaku menjadi Bに!',
     wrong:'先生[せんせい]は生徒[せいと]を机[つくえ]を片付[かたづ]けさせました。',
     right:'先生[せんせい]は==生徒[せいと]に机[つくえ]を==片付[かたづ]けさせました。',
     reason:'Dalam bahasa Jepang tidak boleh ada dua `を` untuk satu verba! Begitu ada objek `机[つくえ]を`, pelaku `生徒[せいと]` wajib memakai **に**!',
    },
    {
     kind:'boundary',
     badge:'Jangan hilangkan さ pada kausatif verba Golongan 2 (片付けさせる)!',
     wrong:'母[はは]は弟[おとうと]に部屋[へや]を片付[かたづ]けせました。',
     right:'母[はは]は弟[おとうと]に部屋[へや]を==片付[かたづ]けさせました==。',
     reason:'`片付[かたづ]ける` adalah Golongan 2 (buang `る` + **させる**), sehingga bentuk tepatnya **片付[かたづ]けさせました**, bukan `片付[かたづ]けせました`!',
    },
   ],
  },
  writing:{
   heading:'Tulis 1–2 kalimat tentang guru, pelatih, orang tua, atau atasan yang menugaskan seseorang melakukan sesuatu memakai 〜させます / 〜させました!',
   prompt:'Tulis 1–2 kalimat—ingat Bに Nを (transitif) atau Bを (intransitif) tanpa dobel を!',
   starter:'（A）は（Bに Nを / Bを）（V使役形[しえきけい]）==ました==。',
   aids:[
    {ja:'書[か]かせました',meaning:'menyuruh menulis'},
    {ja:'片付[かたづ]けさせました',meaning:'menyuruh merapikan'},
    {ja:'走[はし]らせました',meaning:'menyuruh berlari'},
    {ja:'確認[かくにん]させました',meaning:'menugaskan memeriksa'},
    {ja:'早[はや]く寝[ね]させました',meaning:'menyuruh tidur lebih cepat'},
   ],
   placeholder:'Tulis kalimat penugasan dengan 〜させる di sini…',
   rubric:[
    'Menghindari dobel を dengan memakai Bに pada verba transitif dan Bを pada intransitif.',
    'Menyertakan さ dengan tepat pada verba Golongan 2 (〜させる).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Transitif',value:'Aは B==に== N==を== V使役形[しえきけい] (JANGAN dobel を!)',isJa:true},
    {key:'Intransitif',value:'Aは B==を== V使役形[しえきけい] (`走[はし]らせる`)',isJa:true},
    {key:'Gol. 2',value:'Wajib ==させる== (`片付[かたづ]けさせる`, bukan けせる!)',isJa:true},
    {key:'Fungsi',value:'Melaporkan siapa menugaskan siapa (bukan perintah langsung)'},
   ],
   exceptionTitle:'Anti dobel を & wajib さ di Gol. 2!',
   exceptionBody:'`生徒[せいと]を机[つくえ]を…` × → **生徒[せいと]に机[つくえ]を片付[かたづ]けさせた** ✓!',
   reminder:{ja:'先生[せんせい]は学生[がくせい]==に==漢字[かんじ]==を==練習[れんしゅう]==させました==。',translation:'Guru menugaskan para siswa berlatih kanji.'},
   relatedTitle:'Keluarga kausatif & penugasan',
   related:[
    {ja:'〜させる (izin)',meaning:'mengizinkan / membiarkan (G121)'},
    {ja:'使役受身形[しえきうけみけい]',meaning:'dipaksa melakukan (G126)'},
    {ja:'〜てください',meaning:'meminta secara langsung'},
   ],
  },
  practiceLead:'Gunakan Bに Nを Vさせる (transitif) atau Bを Vさせる (intransitif) tanpa dobel を untuk melaporkan pihak berwenang menugaskan seseorang, dan jaga さ pada verba Golongan 2.',
 },

 G123:{
  id:'G123',
  strandLabel:'Interaksi & Kesopanan · Meminta Izin Langsung (させてください)',
  meaning:{
   heading:'Meminta lawan bicara mengizinkan kamu melakukan suatu tindakan secara langsung.',
   lead:'Kamu ingin menawarkan diri menjelaskan materi, mencoba alat baru, atau meminta izin pulang duluan? Jangan pakai `〜てください` (itu menyuruh lawan bicara yang melakukannya!)—ubah ke kausatif bentuk て lalu tambah `ください`: ==V使役形[しえきけい]て + ください==! `説明[せつめい]==させてください==` = “Tolong izinkan **SAYA** yang menjelaskannya!”',
   visual:{
    mode:'perspective',
    actorRole:'Pemberi izin (lawan bicara)',
    actorJa:'あなた・先生[せんせい]',
    actorSub:'Memegang izin atas tindakanmu',
    actionJa:'私[わたし]に説明[せつめい]==させてください==',
    actionLabel:'“Tolong izinkan SAYA melakukan V!”',
    targetRole:'Pelaku aksi (KAMU!)',
    targetJa:'私[わたし]',
    targetSub:'Kamu sendiri yang akan melakukan V',
   },
   breakdownTitle:'Bedah peran · V使役形て (saya lakukan) + ください (tolong izinkan)',
   tokens:[
    {ja:'私[わたし]に',role:'Pelaku = pembicara sendiri',literal:'kepada saya'},
    {ja:'説明[せつめい]させ==て==',role:'Kausatif bentuk て',literal:'membuat/mengizinkan menjelaskan',focus:true},
    {ja:'==ください==',role:'Permintaan langsung',literal:'tolong izinkan',focus:true},
   ],
   contextSignals:['V使役形[しえきけい]て＋ください','説明[せつめい]させてください','見[み]せて / 見[み]させてください','使[つか]わせてください (NO さ入[い]れ!)'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk kausatif て, lalu tambahkan ください.',
   lead:'Karena semua verba kausatif berkonjugasi seperti Golongan 2, membuat bentuk て-nya super gampang: cukup ganti `る` dengan ==て== (`使[つか]わせる → 使[つか]わせ==て==ください`, `見[み]させる → 見[み]させ==て==ください`, `する → させ==て==ください`)! Awas satu kesalahan yang bahkan sering dilakukan orang Jepang (**さ入[い]れ**): pada Golongan 1 JANGAN menyisipkan `さ` berlebih (`使[つか]わさせてください` × → **使[つか]わせてください** ✓)!',
   chainTitle:'V kamus → V使役形 → buang る + てください',
   chainKind:'transform',
   steps:[
    {form:'使[つか]う · 休[やす]む · 見[み]る · 説明[せつめい]する',label:'Aksi yang ingin KAMU lakukan'},
    {form:'使[つか]わせる · 休[やす]ませる · 見[み]させる · 説明[せつめい]させる',label:'Bentuk kausatif'},
    {form:'==使[つか]わせてください · 説明[せつめい]させてください==',label:'“Tolong izinkan saya …”',focus:true},
   ],
   tables:[
    {
     heading:'Beda total: 〜てください vs 〜させてください!',
     headers:['〜てください (Lawan bicara yang V)','〜させてください (SAYA yang V!)','Siapa pelakunya?'],
     rows:[
      {
       cells:['説明[せつめい]==してください==。','説明[せつめい]==させてください==。','Kiri: **Anda** jelaskan · Kanan: Izinkan **saya** jelaskan!'],
       jaCols:[0,1],
       badge:{text:'Cek pelaku!',tone:'mint'},
      },
      {
       cells:['少[すこ]し考[かんが]え==てください==。','少[すこ]し考[かんが]え==させてください==。','Kiri: Tolong **Anda** pikirkan · Kanan: Beri **saya** waktu berpikir!'],
       jaCols:[0,1],
       badge:{text:'Sangat berguna!',tone:'sky'},
      },
      {
       cells:['手伝[てつだ]っ==てください==。','私[わたし]にも手伝[てつだ]==わせてください==。','Kiri: Tolong bantu saya · Kanan: Izinkan **saya** ikut membantu!'],
       jaCols:[0,1],
       badge:{text:'Antusias!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Tingkat kesopanan kepada atasan/klien:** Karena memakai `ください`, **〜させてください** bernada lugas dan bersemangat (sangat cocok untuk menawarkan bantuan atau memohon antusias!). Namun untuk meminta izin cuti/pulang awal kepada atasan atau klien, melunakkannya menjadi bentuk tanya **〜させてもらえますか** (G124) atau **〜させていただけますか** (G125) jauh lebih sopan dan halus!',
   qa:[
    {speaker:'A',ja:'この仕事[しごと]、誰[だれ]か手伝[てつだ]ってくれる人[ひと]はいませんか。',translation:'Apakah ada yang bisa membantu pekerjaan ini?'},
    {speaker:'B',ja:'ぜひ私[わたし]に==やらせてください==！すぐ取[と]りかかります。',translation:'Izinkan saya yang mengerjakannya! Akan langsung saya kerjakan.'},
   ],
  },
  examples:{
   heading:'Sangat hidup untuk menawarkan diri dengan antusias, meminta waktu berpikir, atau meminta izin mencoba sesuatu.',
   lead:'Ungkapan emas yang wajib kamu simpan: **少[すこ]し考[かんが]えさせてください** (“Tolong beri saya waktu sebentar untuk berpikir”)—sopan, elegan, dan menyelamatkanmu saat butuh waktu menjawab!',
   sentence:{
    label:'Kalimat · Meminta waktu sebentar sebelum menjawab',
    ja:'大切[たいせつ]な決断[けつだん]なので、もう少[すこ]し==考[かんが]えさせてください==。',
    translation:'Karena ini keputusan penting, tolong beri saya sedikit waktu lagi untuk berpikir.',
    note:'考[かんが]える (Gol. 2) → 考[かんが]えさせる → 考[かんが]えさせてください.',
   },
   dialogue:{
    label:'Percakapan · Meminta izin mencoba alat musik teman',
    turns:[
     {speaker:'A',ja:'わあ、かっこいいギターですね！ちょっと==触[さわ]らせてください==。',translation:'Wah, gitarnya keren banget! Boleh aku pegang/coba sebentar?'},
     {speaker:'B',ja:'いいよ、どうぞ！好[す]きなだけ弾[ひ]いてみてね。',translation:'Boleh dong, silakan! Coba mainkan sepuasnya ya.'},
    ],
    note:'触[さわ]る (Gol. 1) → 触[さわ]らせる → 触[さわ]らせてください (tanpa さ berlebih!).',
   },
   reading:{
    label:'Bacaan singkat · Mengajukan diri sebagai relawan acara',
    ja:'来月[らいげつ]の国際[こくさい]交流[こうりゅう]イベントで、案内[あんない]スタッフを募集[ぼしゅう]していました。私[わたし]は外国[がいこく]から来[き]た人[ひと]とたくさん話[はな]したいと思[おも]い、担当[たんとう]の先生[せんせい]に「ぜひ私[わたし]にも==手伝[てつだ]わせてください==」とお願[ねが]いしました。先生[せんせい]は笑顔[えがお]で「よろしくね」と言[い]ってくれました。',
    translation:'Untuk acara pertukaran internasional bulan depan sedang dibuka pendaftaran staf pemandu. Karena ingin banyak berbicara dengan pengunjung dari luar negeri, saya memohon kepada guru penanggung jawab, “Izinkan saya juga ikut membantu!” Guru berkata sambil tersenyum, “Saya andalkan ya.”',
    note:'手伝[てつだ]う → 手伝[てつだ]わせてください menonjolkan semangat menawarkan diri.',
   },
   comparison:{
    heading:'Perbandingan · 〜させてください vs 〜てもいいですか vs 〜させていただけますか',
    columns:[
     {label:'〜させてください (G123)',tone:'mint'},
     {label:'〜てもいいですか (N5)',tone:'sky'},
     {label:'〜させていただけますか (G125)',tone:'sand'},
    ],
    rows:[
     {aspect:'Nada',cells:['**Lugas & bersemangat** (menawarkan diri / memohon)','**Netral sopan** (bertanya izin biasa)','**Sangat halus & resmi** (atasan / klien)']},
     {aspect:'Contoh',ja:true,cells:['私[わたし]に==やらせてください==！','ここで写真[しゃしん]を==撮[と]ってもいいですか==。','明日[あした]==休[やす]ませていただけますか==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Hindari さ入れ pada verba Golongan 1 (使わせてください, bukan 使わさせて)!',
     wrong:'ちょっとパソコンを使[つか]わさせてください。',
     right:'ちょっとパソコンを==使[つか]わせてください==。',
     reason:'`使[つか]う` adalah Golongan 1 (`使[つか]わせる`), jadi bentuk て-nya langsung **使[つか]わせて**—JANGAN menyelipkan `さ` ekstra (`使[つか]わさせて` ×)!',
    },
    {
     kind:'boundary',
     badge:'Jangan tertukar antara 説明してください (Anda) vs 説明させてください (Saya)!',
     wrong:'私[わたし]から計画[けいかく]を説明[せつめい]してください。（padahal kamu yang mau menjelaskan!）',
     right:'私[わたし]から計画[けいかく]を==説明[せつめい]させてください==。',
     reason:'`説明[せつめい]してください` menyuruh lawan bicara menjelaskan. Bila **kamu sendiri** yang meminta izin menjelaskan, wajib memakai kausatif **説明[せつめい]させてください**!',
    },
   ],
  },
  writing:{
   heading:'Tulis 1–2 kalimat meminta izin secara langsung untuk mencoba sesuatu, membantu, atau meminta waktu berpikir memakai 〜させてください!',
   prompt:'Tulis 1–2 kalimat memakai V使役形[しえきけい]て + ください (cek Gol. 1 jangan sampai さ入[い]れ!).',
   starter:'（konteks）ので、（私[わたし]に）（V使役形[しえきけい]て）==ください==。',
   aids:[
    {ja:'説明[せつめい]させてください',meaning:'izinkan saya menjelaskan'},
    {ja:'考[かんが]えさせてください',meaning:'beri saya waktu berpikir'},
    {ja:'手伝[てつだ]わせてください',meaning:'izinkan saya membantu'},
    {ja:'使[つか]わせてください',meaning:'izinkan saya memakai'},
    {ja:'やらせてください',meaning:'izinkan saya mengerjakannya'},
   ],
   placeholder:'Tulis permintaan izin langsung dengan 〜させてください di sini…',
   rubric:[
    'Mengubah verba ke bentuk kausatif て yang benar tanpa さ入[い]れ pada Gol. 1.',
    'Menunjukkan bahwa pembicara sendiri yang menjadi pelaku tindakan yang diminta izinnya.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V使役形[しえきけい]て + ==ください== (“izinkan saya …”)',isJa:true},
    {key:'Gol. 1',value:'使[つか]う → ==使[つか]わせてください== (JANGAN 使[つか]わさせて!)',isJa:true},
    {key:'Gol. 2 / 3',value:'考[かんが]え==させてください== · 説明[せつめい]==させてください==',isJa:true},
    {key:'Lebih halus',value:'Ke atasan/klien → ==〜させていただけますか== (G125)',isJa:true},
   ],
   exceptionTitle:'Cek siapa pelakunya & anti さ入れ!',
   exceptionBody:'`〜てください` = Anda yang melakukan. `〜させてください` = **SAYA** yang melakukan! Dan untuk Gol. 1 cukup `〜せてください`, tanpa `さ`!',
   reminder:{ja:'ぜひ私[わたし]にも==手伝[てつだ]わせてください==！',translation:'Tolong izinkan saya juga ikut membantu!'},
   relatedTitle:'Keluarga meminta & menerima izin',
   related:[
    {ja:'〜させてもらう',meaning:'mendapat izin / minta izin halus (G124)'},
    {ja:'〜させていただく',meaning:'izin rendah hati resmi (G125)'},
    {ja:'〜てもいいですか',meaning:'izin netral sehari-hari'},
   ],
  },
  practiceLead:'Gunakan V使役形[しえきけい]て + ください (tanpa さ入[い]れ pada Gol. 1) untuk meminta izin agar kamu sendiri yang melakukan suatu tindakan.',
 },

 G124:{
  id:'G124',
  strandLabel:'Interaksi & Kesopanan · Mendapat Izin & Minta Halus (させてもらう)',
  meaning:{
   heading:'Melaporkan izin yang kamu terima atau meminta izin dengan nada lebih halus.',
   lead:'Kamu boleh meminjam ruang musik dari guru, atau mau meminta izin pulang sedikit lebih awal dengan nada lembut? Gabungkan kausatif て dengan `もらう` (menerima): ==V使役形[しえきけい]て + もらう==! Untuk melapor: `教室[きょうしつ]を==使[つか]わせてもらいました==` (“Saya diizinkan memakai kelas”); untuk meminta izin dengan halus: `早[はや]く==帰[かえ]らせてもらえますか==` (“Bolehkah saya diizinkan pulang lebih awal?”)!',
   visual:{
    mode:'perspective',
    actorRole:'Pemberi izin (Bに)',
    actorJa:'先生[せんせい]に',
    actorSub:'Pihak yang memberi izin / kesempatan',
    actionJa:'教室[きょうしつ]を==使[つか]わせてもらいました==',
    actionLabel:'Menerima izin untuk melakukan V sendiri',
    targetRole:'Pelaku & penerima izin (私は)',
    targetJa:'私[わたし]は',
    targetSub:'Kamu sendiri yang melakukan aksi V!',
   },
   breakdownTitle:'Bedah peran · Bに (pemberi izin) + V使役形て + もらう',
   tokens:[
    {ja:'先生[せんせい]==に==',role:'Pemberi izin (bukan pelaku V!)',literal:'dari guru'},
    {ja:'教室[きょうしつ]を使[つか]わせ==て==',role:'Kausatif て (saya yang memakai)',literal:'diizinkan memakai kelas',focus:true},
    {ja:'==もらいました==',role:'Menerima izin / kesempatan',literal:'saya terima',focus:true},
   ],
   contextSignals:['Bに V使役形[しえきけい]てもらいました','〜させてもらえますか / もらえませんか','〜させてもらう (saya yang V!)','vs 〜てもらう (B yang V!)'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk kausatif て, lalu sambungkan ke もらう.',
   lead:'Inilah perbedaan paling penting di G124: pada **〜てもらう** (tanpa kausatif), **orang lain (B)** yang melakukan tindakan untukmu (`友達[ともだち]にピアノを==弾[ひ]いてもらった==` = teman yang main piano). Pada ==〜させてもらう== (pakai kausatif!), **KAMU SENDIRI** yang melakukan tindakannya berkat izin B (`友達[ともだち]にピアノを==弾[ひ]かせてもらった==` = kamu yang boleh main piano milik teman)!',
   chainTitle:'V使役形て + もらいます（melapor izin） / もらえませんか（minta izin halus）',
   chainKind:'transform',
   steps:[
    {form:'使[つか]わせる · 帰[かえ]らせる · 参加[さんか]させる',label:'Bentuk kausatif'},
    {form:'使[つか]わせて · 帰[かえ]らせて · 参加[さんか]させて',label:'Bentuk kausatif て'},
    {form:'==使[つか]わせてもらいました · 帰[かえ]らせてもらえますか==',label:'Melapor izin · Meminta izin halus',focus:true},
   ],
   tables:[
    {
     heading:'Dua fungsi emas 〜させてもらう di JLPT N4',
     headers:['Fungsi','Contoh kalimat','Nuansa'],
     rows:[
      {
       cells:['1. Melapor izin yang diterima','先生[せんせい]に放課後[ほうかご]も教室[きょうしつ]を==使[つか]わせてもらいました==。','Saya mendapat izin dari guru untuk memakai ruang kelas sepulang sekolah (rasa terima kasih).'],
       jaCols:[1],
       badge:{text:'Melapor izin',tone:'mint'},
      },
      {
       cells:['2. Meminta izin halus (potensial)','体調[たいちょう]が悪[わる]いので、早[はや]く==帰[かえ]らせてもらえませんか==。','Jauh lebih lembut daripada `帰[かえ]らせてください` karena berbentuk pertanyaan sopan!'],
       jaCols:[1],
       badge:{text:'〜もらえませんか',tone:'sky'},
      },
      {
       cells:['3. Naik ke bisnis resmi (G125)','明日[あした]、お休[やす]みを==取[と]らせていただけますか==。','Kepada klien atau pimpinan tinggi, ubah `もらう` → **いただく**!'],
       jaCols:[1],
       badge:{text:'→ G125 いただく',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Waspadai partikel に pada pemberi izin!** Dalam `先生[せんせい]に教室[きょうしつ]を==使[つか]わせてもらいました==`, **先生[せんせい]に** adalah **pemberi izin**, BUKAN orang yang memakai ruang kelas! Yang memakai ruang kelas adalah **pembicara (`私[わたし]`)**.',
   qa:[
    {speaker:'A',ja:'すみません、今日[きょう]は病院[びょういん]へ行[い]くので、四時[よじ]に==帰[かえ]らせてもらえますか==。',translation:'Maaf, hari ini saya harus ke rumah sakit, bolehkah saya izin pulang pukul empat?'},
    {speaker:'B',ja:'はい、大丈夫[だいじょうぶ]ですよ。お大事[だいじ]にしてくださいね。',translation:'Ya, tidak apa-apa. Semoga lekas membaik ya.'},
   ],
  },
  examples:{
   heading:'Sangat akrab di lingkungan kampus, klub, tempat kerja paruh waktu, dan percakapan sehari-hari yang hangat.',
   lead:'Perhatikan: saat kamu mengatakan “Saya diizinkan ikut rapat itu” (`会議[かいぎ]に参加[さんか]させてもらいました`), bentuk ini terdengar jauh lebih rendah hati dan menghargai kesempatan daripada sekadar `参加[さんか]しました`!',
   sentence:{
    label:'Kalimat · Mendapat kesempatan mencoba hal baru',
    ja:'友達[ともだち]の家[いえ]で、めずらしい楽器[がっき]を==弾[ひ]かせてもらいました==。',
    translation:'Di rumah teman, saya diizinkan mencoba memainkan alat musik yang langka.',
    note:'弾[ひ]く → 弾[ひ]かせる → 弾[ひ]かせてもらいました (kamu yang bermain atas izin teman).',
   },
   dialogue:{
    label:'Percakapan · Meminta izin mengambil foto dengan nada halus',
    turns:[
     {speaker:'A',ja:'わあ、すてきなお庭[にわ]ですね！写真[しゃしん]を一枚[いちまい]==撮[と]らせてもらってもいいですか==。',translation:'Wah, tamannya indah sekali ya! Bolehkah saya izin mengambil satu foto?'},
     {speaker:'B',ja:'もちろんです！どうぞたくさん撮[と]ってください。',translation:'Tentu saja! Silakan ambil sebanyaknya.'},
    ],
    note:'撮[と]らせてもらえますか / 撮[と]らせてもらってもいいですか terasa ramah dan penuh pertimbangan.',
   },
   reading:{
    label:'Bacaan singkat · Pengalaman berharga saat magang singkat',
    ja:'夏休[なつやす]みに近[ちか]くのパン屋[や]さんで職場[しょくば]体験[たいけん]をしました。店長[てんちょう]さんにパンの生地[きじ]をこねる作業[さぎょう]を==やらせてもらい==、レジの接客[せっきゃく]も少[すこ]し==経験[けいけん]させてもらいました==。難[むずか]しかったですが、本当[ほんとう]にいい勉強[べんきょう]になりました。',
    translation:'Saat libur musim panas saya mengikuti pengalaman kerja di toko roti dekat rumah. Saya diberi kesempatan oleh manajer toko untuk mencoba menguleni adonan roti, dan juga diizinkan merasakan melayani di kasir sebentar. Memang sulit, tetapi jadi pelajaran yang sangat berharga.',
    note:'やらせてもらい dan 経験[けいけん]させてもらいました memancarkan rasa syukur atas kesempatan yang diberikan.',
   },
   comparison:{
    heading:'Perbandingan · 〜させてもらう (G124 · Saya yang V) vs 〜てもらう (Orang lain yang V)',
    columns:[
     {label:'〜させてもらう (Kausatif)',tone:'mint'},
     {label:'〜てもらう (Non-kausatif)',tone:'sky'},
    ],
    rows:[
     {aspect:'Siapa pelaku V?',cells:['**Pembicara sendiri (`私[わたし]`)** atas izin B','**Orang lain (`B`)** demi membantu pembicara']},
     {aspect:'Peran Bに',cells:['**Pemberi izin / kesempatan**','**Pelaku tindakan bantuan**']},
     {aspect:'Contoh 弾[ひ]く',ja:true,cells:['兄[あに]にギターを==弾[ひ]かせてもらった==。(saya main)','兄[あに]にギターを==弾[ひ]いてもらった==。(kakak main)']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan tertukar antara 弾かせてもらった (saya main) vs 弾いてもらった (orang lain main)!',
     wrong:'友達[ともだち]の新[あたら]しいカメラを撮[と]ってもらいました。（maksudnya: saya diizinkan memotret memakai kamera teman）',
     right:'友達[ともだち]の新[あたら]しいカメラで写真[しゃしん]を==撮[と]らせてもらいました==。',
     reason:'Kalau **kamu sendiri** yang menekan tombol kamera atas izin teman, wajib pakai kausatif **撮[と]らせてもらいました** (`撮[と]ってもらいました` berarti temanmu yang memotretkan)!',
    },
    {
     kind:'boundary',
     badge:'Untuk klien atau pimpinan tinggi dalam situasi resmi, naikkan もらう menjadi いただく!',
     wrong:'（dalam email resmi ke klien）明日[あした]、御社[おんしゃ]に伺[うかが]わせてもらえますか。',
     right:'明日[あした]、御社[おんしゃ]に==伺[うかが]わせていただけますか==。',
     reason:'`〜させてもらう` pas untuk teman, guru dekat, atau rekan kantor; dalam ragam bisnis resmi gunakan **〜させていただく** (G125)!',
    },
   ],
  },
  writing:{
   heading:'Tulis satu pengalaman saat kamu diberi izin/kesempatan melakukan sesuatu (`〜させてもらいました`) atau satu permintaan izin halus (`〜させてもらえますか`)!',
   prompt:'Tulis 1–2 kalimat memakai V使役形[しえきけい]て + もらいました / もらえませんか.',
   starter:'（pemberi izin）に（objek）を（V使役形[しえきけい]て）==もらいました / もらえますか==。',
   aids:[
    {ja:'使[つか]わせてもらいました',meaning:'diizinkan memakai'},
    {ja:'見[み]せてもらいました',meaning:'diperlihatkan / diizinkan melihat'},
    {ja:'参加[さんか]させてもらいました',meaning:'diizinkan ikut serta'},
    {ja:'帰[かえ]らせてもらえますか',meaning:'bolehkah saya izin pulang?'},
    {ja:'休[やす]ませてもらえませんか',meaning:'bolehkah saya izin istirahat/cuti?'},
   ],
   placeholder:'Tulis kalimat 〜させてもらう milikmu di sini…',
   rubric:[
    'Menggunakan bentuk kausatif て sebelum もらう agar jelas pembicara sendiri yang melakukan V.',
    'Menandai pemberi izin dengan に (jika disebutkan) atau memakai potensial もらえますか/もらえませんか untuk minta izin halus.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Melapor izin',value:'Bに V使役形[しえきけい]て + ==もらいました==',isJa:true},
    {key:'Minta halus',value:'V使役形[しえきけい]て + ==もらえますか / もらえませんか==',isJa:true},
    {key:'Siapa pelaku?',value:'==〜させてもらう== = **SAYA** yang V · 〜てもらう = **B** yang V'},
    {key:'Bisnis resmi',value:'Naikkan もらう → ==いただく== (G125)',isJa:true},
   ],
   exceptionTitle:'Bに = pemberi izin, BUKAN pelaku V!',
   exceptionBody:'`先生[せんせい]に教室[きょうしつ]を使[つか]わせてもらった` = **Saya** yang memakai kelas, **guru** yang memberi izin!',
   reminder:{ja:'先生[せんせい]に大切[たいせつ]な本[ほん]を==読[よ]ませてもらいました==。',translation:'Saya diizinkan guru membaca buku yang berharga.'},
   relatedTitle:'Keluarga izin & kesopanan',
   related:[
    {ja:'〜させてください',meaning:'meminta izin langsung (G123)'},
    {ja:'〜させていただく',meaning:'versi rendah hati resmi (G125)'},
    {ja:'〜てもらう',meaning:'menerima bantuan (orang lain yang V)'},
   ],
  },
  practiceLead:'Gunakan V使役形[しえきけい]て + もらう (atau もらえますか/もらえませんか) untuk melaporkan izin yang diterima atau meminta izin halus—pastikan bedanya dengan 〜てもらう.',
 },

 G125:{
  id:'G125',
  strandLabel:'Interaksi & Kesopanan · Izin Rendah Hati Resmi (させていただく)',
  meaning:{
   heading:'Menyampaikan tindakanmu dengan rendah hati atas izin atau pengertian lawan bicara.',
   lead:'Di pembukaan presentasi (`これより発表[はっぴょう]==させていただきます==`), email bisnis (`資料[しりょう]をお送[おく]り==させていただきます==`), atau pengumuman toko (`本日[ほんじつ]は休業[きゅうぎょう]==させていただきます==`), kamu akan sangat sering mendengar ==V使役形[しえきけい]て + いただく==! Ini adalah **versi rendah hati resmi (謙譲語[けんじょうご])** dari `〜させてもらう` (G124)!',
   visual:{
    mode:'perspective',
    actorRole:'Pihak yang dihormati (klien / audiens / atasan)',
    actorJa:'お客様[きゃくさま]・皆[みな]さま',
    actorSub:'Memberi izin, waktu, atau pengertian',
    actionJa:'ご説明[せつめい]==させていただきます==',
    actionLabel:'Merendahkan diri atas izin pihak lawan',
    targetRole:'Pembicara / Perusahaan sendiri',
    targetJa:'私[わたし]（こちら）',
    targetSub:'Melakukan tindakan dengan rendah hati',
   },
   breakdownTitle:'Bedah peran · V使役形て (saya lakukan) + いただきます (rendah hati)',
   tokens:[
    {ja:'私[わたし]から',role:'Pelaku = pembicara sendiri',literal:'dari saya'},
    {ja:'説明[せつめい]させ==て==',role:'Kausatif bentuk て',literal:'diizinkan menjelaskan',focus:true},
    {ja:'==いただきます==',role:'Rendah hati resmi (謙譲語[けんじょうご])',literal:'saya terima dengan hormat',focus:true},
   ],
   contextSignals:['〜させていただきます (presentasi/email)','〜させていただけますか (minta izin resmi)','Anti さ入[い]れ! (休[やす]ませていただく)','vs 〜ていただく (lawan bicara yang V)'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk kausatif て, lalu sambungkan ke いただく.',
   lead:'Bentuknya mengganti `もらう` di G124 dengan ==いただく== (`説明[せつめい]させ==ていただきます==`, `休[やす]ませ==ていただけますか==`, `確認[かくにん]させ==ていただきました==`). Ingat dua aturan emas agar bahasa bisnismu terdengar benar-benar berkelas: **(1)** Bebas **さ入[い]れ** pada Gol. 1 (`休[やす]ませていただきます`, BUKAN `休[やす]まさせていただきます` ×); **(2)** Pakai hanya jika memang ada **izin, kesempatan, atau pengertian** dari pihak lawan—jangan dipakai berlebihan untuk info netral tanpa izin!',
   chainTitle:'V使役形て + いただきます（pernyataan resmi） / いただけますか（permohonan izin）',
   chainKind:'transform',
   steps:[
    {form:'説明[せつめい]する · 休[やす]む · 確認[かくにん]する',label:'Tindakan pembicara dengan izin lawan'},
    {form:'説明[せつめい]させて · 休[やす]ませて · 確認[かくにん]させて',label:'Kausatif て (Gol. 1 tanpa さ!)'},
    {form:'==説明[せつめい]させていただきます · 休[やす]ませていただけますか==',label:'Pernyataan rendah hati · Minta izin resmi',focus:true},
   ],
   tables:[
    {
     heading:'Tiga panggung utama 〜させていただく di dunia nyata Jepang',
     headers:['Situasi','Contoh kalimat','Makna sopan'],
     rows:[
      {
       cells:['1. Presentasi / Sambutan','それでは、私[わたし]から結果[けっか]をご報告[ほうこく]==させていただきます==。','Kalau begitu, izinkan saya melaporkan hasilnya.'],
       jaCols:[1],
       badge:{text:'Presentasi',tone:'mint'},
      },
      {
       cells:['2. Meminta izin resmi ke atasan','体調[たいちょう]不良[ふりょう]のため、本日[ほんじつ]お休[やす]みを==取[と]らせていただけますか==。','Karena kurang sehat, bolehkah saya memohon izin libur hari ini?'],
       jaCols:[1],
       badge:{text:'〜いただけますか',tone:'sky'},
      },
      {
       cells:['3. Pengumuman publik / toko','点検[てんけん]のため、午後[ごご]三時[さんじ]で閉店[へいてん]==させていただきます==。','Karena pemeriksaan, dengan hormat kami akan menutup toko pukul 3 sore (mohon pengertian).'],
       jaCols:[1],
       badge:{text:'Pengumuman',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Jangan tertukar `確認[かくにん]させていただきます` vs `確認[かくにん]していただきます`!** Sama persis seperti G124: **確認[かくにん]させていただきます** (ada kausatif `させ`) berarti **SAYA** yang memeriksa atas izin Anda; sedangkan **確認[かくにん]していただきます** (tanpa `させ`) berarti meminta **ANDA** yang memeriksa! Beda satu suku kata, tugasnya langsung pindah orang!',
   qa:[
    {speaker:'A',ja:'お忙[いそが]しいところ恐縮[きょうしゅく]ですが、明日[あした]の午後[ごご]にお時間[じかん]をいただけますか。',translation:'Maaf mengganggu di tengah kesibukan, apakah besok siang ada waktu?'},
    {speaker:'B',ja:'はい、スケジュールを確認[かくにん]==させていただき==、後[あと]ほどご連絡[れんらく]いたします。',translation:'Baik, izinkan saya memeriksa jadwal terlebih dulu, lalu akan segera saya hubungi.'},
   ],
  },
  examples:{
   heading:'Ungkapan favorit di lingkungan kerja Jepang—menguasai ini langsung menaikkan rasa profesionalitas bahasa Jepangmu!',
   lead:'Perhatikan pula pasangan alami di akhir email: kalau tidak ada unsur izin atau pengertian dari lawan bicara (misalnya sekadar melapor “Saya tinggal di Tokyo”), jangan pakai `住[す]ませていただいています`—pakai **住[す]んでおります** atau **いたします** (G133)!',
   sentence:{
    label:'Kalimat · Memulai presentasi dengan rendah hati',
    ja:'ただいまより、新[あたら]しい計画[けいかく]についてご説明[せつめい]==させていただきます==。',
    translation:'Mulai sekarang, izinkan saya menjelaskan mengenai rencana yang baru.',
    note:'説明[せつめい]する → 説明[せつめい]させて + いただきます (merendahkan tindakan sendiri di depan audiens).',
   },
   dialogue:{
    label:'Percakapan · Karyawan memohon izin pulang lebih awal secara resmi',
    turns:[
     {speaker:'A',ja:'部長[ぶちょう]、大変[たいへん]申[もう]し訳[わけ]ありませんが、今日[きょう]は五時[ごじ]で==帰[かえ]らせていただけますか==。',translation:'Pak Kepala Bagian, mohon maaf sekali, apakah hari ini saya boleh izin pulang pukul lima?'},
     {speaker:'B',ja:'分[わ]かりました。引[ひ]き継[つ]ぎが終[お]わっていれば大丈夫[だいじょうぶ]ですよ。',translation:'Baik, saya mengerti. Kalau serah terima tugas sudah beres, tidak masalah kok.'},
    ],
    note:'帰[かえ]る (Gol. 1) → 帰[かえ]らせて + いただけますか (tanpa さ入[い]れ!).',
   },
   reading:{
    label:'Bacaan singkat · Pemberitahuan perubahan jam buka toko',
    ja:'いつも当店[とうてん]をご利用[りよう]いただき、ありがとうございます。まことに勝手[かって]ながら、来週[らいしゅう]の水曜日[すいようび]は社内[しゃない]研修[けんしゅう]のため、午後[ごご]二時[にじ]で営業[えいぎょう]を終了[しゅうりょう]==させていただきます==。お客様[きゃくさま]にはご不便[ふべん]をおかけいたしますが、何卒[なにとぞ]ご了承[りょうしょう]ください。',
    translation:'Terima kasih selalu menggunakan toko kami. Dengan segala kerendahan hati, hari Rabu minggu depan karena pelatihan internal, kami akan mengakhiri jam operasional pukul dua siang. Kami mohon maaf atas ketidaknyamanan ini dan mengharapkan pengertian Anda.',
    note:'終了[しゅうりょう]させていただきます memohon pengertian pelanggan secara sangat sopan.',
   },
   comparison:{
    heading:'Perbandingan · 〜させていただく (SAYA yg V) vs 〜ていただく (ANDA yg V) vs 〜いたします (Netral)',
    columns:[
     {label:'〜させていただく (G125)',tone:'mint'},
     {label:'〜ていただく (Bantuan)',tone:'sky'},
     {label:'〜いたします (G132)',tone:'sand'},
    ],
    rows:[
     {aspect:'Pelaku V',cells:['**Saya** (atas izin/pengertian Anda)','**Anda / Pihak lain** (untuk saya)','**Saya** (tanpa unsur izin)']},
     {aspect:'Contoh',ja:true,cells:['私[わたし]が確認[かくにん]==させていただきます==。','皆[みな]さまに確認[かくにん]==していただきます==。','明日[あした]ご連絡[れんらく]==いたします==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Hindari さ入れ pada verba Gol. 1 (休ませていただきます, bukan 休まさせて)!',
     wrong:'明日[あした]は私用[しよう]のため、休[やす]まさせていただきます。',
     right:'明日[あした]は私用[しよう]のため、==休[やす]ませていただきます==。',
     reason:'`休[やす]む` adalah Golongan 1 (`休[やす]ませる`), sehingga bentuk bakunya **休[やす]ませていただきます**—jangan pernah menambahkan `さ` ekstra!',
    },
    {
     kind:'boundary',
     badge:'Jangan tertukar 確認させていただきます (saya cek) vs 確認していただきます (Anda cek)!',
     wrong:'送[おく]った書類[しょるい]を、私[わたし]のほうで確認[かくにん]していただきます。',
     right:'送[おく]った書類[しょるい]を、私[わたし]のほうで==確認[かくにん]させていただきます==。',
     reason:'Kalau **kamu sendiri** (`私[わたし]のほうで`) yang akan mengecek atas izin pihak lawan, wajib memakai bentuk kausatif **確認[かくにん]させていただきます**!',
    },
   ],
  },
  writing:{
   heading:'Tulis satu kalimat pembuka presentasi, email bisnis, atau permohonan izin resmi ke atasan memakai 〜させていただきます / 〜させていただけますか!',
   prompt:'Tulis 1–2 kalimat memakai V使役形[しえきけい]て + いただきます / いただけますか (pastikan ada unsur izin/pengertian dan tanpa さ入[い]れ!).',
   starter:'（konteks resmi）、（V使役形[しえきけい]て）==いただきます / いただけますか==。',
   aids:[
    {ja:'説明[せつめい]させていただきます',meaning:'izinkan saya menjelaskan'},
    {ja:'確認[かくにん]させていただきます',meaning:'izinkan saya memeriksa'},
    {ja:'休[やす]ませていただけますか',meaning:'bolehkah saya memohon izin libur?'},
    {ja:'参加[さんか]させていただきました',meaning:'saya mendapat kehormatan ikut serta'},
    {ja:'使[つか]わせていただきます',meaning:'izinkan saya menggunakan'},
   ],
   placeholder:'Tulis kalimat rendah hati resmi dengan 〜させていただく di sini…',
   rubric:[
    'Menggunakan bentuk kausatif て yang benar tanpa さ入[い]れ pada verba Golongan 1.',
    'Dipakai dalam situasi yang memang melibatkan izin, kesempatan, atau pengertian dari pihak lawan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pernyataan',value:'V使役形[しえきけい]て + ==いただきます== (presentasi / pengumuman)',isJa:true},
    {key:'Minta izin',value:'V使役形[しえきけい]て + ==いただけますか== (ke atasan / klien)',isJa:true},
    {key:'Anti さ入れ',value:'休[やす]む → ==休[やす]ませていただきます== (bukan 休[やす]まさせて!)',isJa:true},
    {key:'Syarat',value:'Harus ada **izin / kesempatan / pengertian** dari lawan bicara'},
   ],
   exceptionTitle:'Cek さ入れ & bedakan dari 〜ていただく!',
   exceptionBody:'`使[つか]わせていただく` ✓ (bukan `使[つか]わさせていただく`). Dan ingat: `確認[かくにん]させていただく` = **saya** cek, `確認[かくにん]していただく` = **Anda** cek!',
   reminder:{ja:'それでは、私[わたし]から発表[はっぴょう]==させていただきます==。',translation:'Kalau begitu, izinkan saya menyampaikan presentasinya.'},
   relatedTitle:'Keluarga kesopanan & izin resmi',
   related:[
    {ja:'〜させてもらう',meaning:'versi sopan harian (G124)'},
    {ja:'〜させてください',meaning:'meminta izin langsung (G123)'},
    {ja:'お／ご〜する',meaning:'rendah hati tindakan sendiri (G131)'},
   ],
  },
  practiceLead:'Gunakan V使役形[しえきけい]て + いただく (bebas さ入[い]れ) untuk menyatakan tindakanmu secara rendah hati atas izin atau pengertian pihak lawan, dan bedakan dari 〜ていただく.',
 },

 G126:{
  id:'G126',
  strandLabel:'Bentuk Verba & Diatesis · Terpaksa Bertindak (使役受身形)',
  meaning:{
   heading:'Menyatakan seseorang dibuat atau terpaksa melakukan suatu tindakan oleh orang lain.',
   lead:'Disuruh menunggu dua jam di depan restoran, dipaksa makan sayur waktu kecil, atau disuruh lembur mendadak? Untuk menceritakan rasa **“terpaksa / nggak punya pilihan lain”** dari sudut pandang orang yang disuruh, gabungkan **Kausatif + Pasif**: ==使役受身形[しえきうけみけい]== (`〜させられる` / bentuk ringkas Gol. 1 `〜される`)!',
   visual:{
    mode:'perspective',
    actorRole:'Pihak yang menyuruh (Bに)',
    actorJa:'部長[ぶちょう]に',
    actorSub:'Menugaskan / memaksa A melakukan V',
    actionJa:'残業[ざんぎょう]==させられました==',
    actionLabel:'Kausatif + Pasif (terpaksa bertindak)',
    targetRole:'Pihak yang terpaksa (Aは)',
    targetJa:'私[わたし]は',
    targetSub:'Melakukan V karena disuruh / terpaksa',
   },
   breakdownTitle:'Bedah peran kalimat · Aは (yang terpaksa) + Bに (yang menyuruh) + 使役受身形',
   tokens:[
    {ja:'私[わたし]は',role:'Pihak yang terpaksa (Aは)',literal:'saya'},
    {ja:'部長[ぶちょう]==に==',role:'Yang menyuruh (Bに)',literal:'oleh kepala bagian'},
    {ja:'残業[ざんぎょう]==させられました==',role:'Kausatif → lalu Pasif',literal:'dipaksa/disuruh lembur',focus:true},
   ],
   contextSignals:['Aは Bに Vさせられる','Gol. 1 (non-す): 〜される (ringkas!)','Gol. 1 (-す) / Gol. 2 / Gol. 3: 〜させられる','Urutan: Kausatif dulu → baru Pasif!'],
  },
  formation:{
   heading:'Gabungkan bentuk kausatif lalu pasif menjadi ～せられる atau ～させられる.',
   lead:'Langkah pastinya tidak pernah terbalik: **V kamus → Kausatif (`〜せる / 〜させる`) → lepas `る` + **==られる== (`書[か]かせる → 書[か]かせ==られる==`, `食[た]べさせる → 食[た]べさせ==られる==`). Di percakapan nyata, **khusus Golongan 1 yang TIDAK berakhiran す**, penutur Jepang hampir selalu memakai **bentuk ringkas **==〜される==: `書[か]かせられる → ==書[か]かされる==`, `待[ま]たせられる → ==待[ま]たされる==`, `買[か]わせられる → ==買[か]わされる==`!',
   chainTitle:'V kamus → Kausatif (〜せる/〜させる) → Pasif (+られる) → Ringkas Gol. 1 non-す (〜される)',
   chainKind:'transform',
   steps:[
    {form:'書[か]く · 話[はな]す · 食[た]べる · する',label:'Verba dasar'},
    {form:'書[か]かせる · 話[はな]させる · 食[た]べさせる · させる',label:'1. Ubah ke Kausatif dulu'},
    {form:'==書[か]かせられる（書[か]かされる） · 話[はな]させられる · 食[た]べさせられる · させられる==',label:'2. Lalu ubah ke Pasif!',focus:true},
   ],
   tables:[
    {
     heading:'Tabel lengkap 使役受身形[しえきうけみけい] — mana yang boleh disingkat?',
     headers:['Kelompok verba','Bentuk penuh','Bentuk ringkas (〜される)','Boleh singkat?'],
     rows:[
      {
       cells:['Gol. 1 (BUKAN す)','書[か]かせられる · 運[はこ]ばせられる','==書[か]かされる== · ==運[はこ]ばされる==','**YA! Sangat sering!**'],
       jaCols:[1,2],
       badge:{text:'Boleh singkat!',tone:'mint'},
      },
      {
       cells:['Gol. 1 (akhiran す!)','話[はな]させられる · 直[なお]させられる','(tidak disingkat!)','**TIDAK** (nanti rancu dengan `話[はな]される`!)'],
       jaCols:[1],
       badge:{text:'Jangan singkat!',tone:'sand'},
      },
      {
       cells:['Gol. 2 (ichidan)','食[た]べさせられる · 見[み]させられる','(tidak disingkat!)','**TIDAK**'],
       jaCols:[1],
       badge:{text:'Tetap penuh',tone:'sky'},
      },
      {
       cells:['Gol. 3 (する / 来[く]る)','させられる · 来[こ]させられる','(tidak disingkat!)','**TIDAK**'],
       jaCols:[1],
       badge:{text:'Tetap penuh',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Beda dramatis: Pasif (`食[た]べられた`) vs Pasif-Kausatif (`食[た]べさせられた`)!** `食[た]べられた` berarti **makananmu dimakan orang lain**; sedangkan `食[た]べさせられた` berarti **KAMU yang dipaksa makan**! Dan jangan pernah membalik urutan menjadi pasif dulu baru kausatif (`書[か]かれさせる` ×)!',
   qa:[
    {speaker:'A',ja:'人気[にんき]のラーメン屋[や]さん、おいしかったですか。',translation:'Kedai ramen yang populer itu enak nggak?'},
    {speaker:'B',ja:'味[あじ]はおいしかったんですが、外[そと]で一時間[いちじかん]も==待[ま]たされました==よ。',translation:'Rasanya sih enak, tapi saya sampai dibuat menunggu satu jam di luar lho.'},
   ],
  },
  examples:{
   heading:'Sangat ekspresif untuk curhat pengalaman masa kecil, latihan berat, antrean panjang, dan tugas mendadak.',
   lead:'Kata penguat yang sering muncul bersama pola ini adalah **嫌[いや]なのに** (“padahal tidak suka”) dan **〜も** pada durasi/jumlah (`一時間[いちじかん]も待[ま]たされた` = “dibuat menunggu sampai sejam!”).',
   sentence:{
    label:'Kalimat · Kenangan masa kecil dipaksa makan sayur',
    ja:'子[こ]どものころ、母[はは]に嫌[きら]いなピーマンを毎日[まいにち]==食[た]べさせられました==。',
    translation:'Waktu kecil, saya dipaksa Ibu makan paprika yang tidak saya sukai setiap hari.',
    note:'食[た]べる (Gol. 2, tidak disingkat!) → 食[た]べさせられました.',
   },
   dialogue:{
    label:'Percakapan · Mengeluh disuruh membawa barang berat',
    turns:[
     {speaker:'A',ja:'わあ、すごく疲[つか]れた顔[かお]してるね。どうしたの？',translation:'Wah, mukamu kelihatan capek banget. Kenapa?'},
     {speaker:'B',ja:'イベントの会場[かいじょう]で、重[おも]い箱[はこ]を十個[じゅっこ]も==運[はこ]ばされた==んだよ。',translation:'Di tempat acara aku disuruh mengangkut sampai sepuluh kotak berat nih.'},
    ],
    note:'運[はこ]ぶ (Gol. 1 non-す) → bentuk ringkas 運[はこ]ばされた sangat alami di percakapan!',
   },
   reading:{
    label:'Bacaan singkat · Pengalaman pertama ikut klub atletik di SMP',
    ja:'中学校[ちゅうがっこう]で陸上部[りくじょうぶ]に入[はい]ったばかりのころ、毎日[まいにち]の練習[れんしゅう]は本当[ほんとう]に厳[きび]しかったです。先輩[せんぱい]にグラウンドを何周[なんしゅう]も==走[はし]らされ==、腕立[うでた]て伏[ふ]せも五十回[ごじっかい]==させられました==。最初[さいしょ]はつらかったですが、おかげで体力[たいりょく]がつきました。',
    translation:'Saat baru masuk klub atletik di SMP, latihan hariannya sungguh keras. Saya disuruh senior berlari mengelilingi lapangan berkali-kali, dan juga disuruh push-up lima puluh kali. Awalnya berat, tapi berkat itu stamina saya jadi kuat.',
    note:'走[はし]らされ (ringkas Gol. 1) dan させられました (Gol. 3) menggambarkan rasa berat dan terpaksa.',
   },
   comparison:{
    heading:'Perbandingan · 使役受身形[しえきうけみけい] (Dipaksa V) vs 受身形[うけみけい] (Di-V)',
    columns:[
     {label:'使役受身形[しえきうけみけい] (G126)',tone:'mint'},
     {label:'受身形[うけみけい] (G114/G115)',tone:'sky'},
    ],
    rows:[
     {aspect:'Siapa yang melakukan V?',cells:['**Subjek A sendiri** (karena dipaksa/disuruh B)','**Orang lain B** (mengenai A atau milik A)']},
     {aspect:'Contoh 食[た]べる',ja:true,cells:['母[はは]に野菜[やさい]を==食[た]べさせられた==。(Saya makan)','弟[おとうと]にケーキを==食[た]べられた==。(Adik makan)']},
     {aspect:'Contoh 買[か]う',ja:true,cells:['高[たか]い服[ふく]を==買[か]わされた==。(Saya beli)','最後[さいご]の一[ひと]つを==買[か]われた==。(Orang beli)']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Urutan wajib Kausatif dulu baru Pasif (書かせられる), BUKAN 書かれさせる!',
     wrong:'先生[せんせい]に漢字[かんじ]を百回[ひゃっかい]書[か]かれさせられました。',
     right:'先生[せんせい]に漢字[かんじ]を百回[ひゃっかい]==書[か]かされました==。',
     reason:'Urutannya selalu **Kausatif (`書[か]かせる`) → Pasif (`書[か]かせられる` / ringkas `書[か]かされる`)**, tidak pernah dibalik!',
    },
    {
     kind:'boundary',
     badge:'Verba berakhiran す (話す) dan Gol. 2 (食べる) TIDAK boleh disingkat!',
     wrong:'パーティーでみんなの前[まえ]で歌[うた]を歌[うた]わさせられたり、スピーチを話[はな]されました。',
     right:'パーティーでみんなの前[まえ]でスピーチを==話[はな]させられました==。',
     reason:'`話[はな]す` berakhiran `す`—kalau disingkat menjadi `話[はな]される` itu jadi **pasif biasa** (“dibicarakan”)! Jadi wajib bentuk penuh **話[はな]させられる**.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu pengalaman saat kamu pernah dibuat menunggu, disuruh latihan keras, atau dipaksa makan sesuatu memakai 使役受身形[しえきうけみけい]!',
   prompt:'Tulis 1–2 kalimat memakai （B）に + 使役受身形[しえきうけみけい]ました.',
   starter:'（waktu）、（B）==に==（V使役受身形[しえきうけみけい]）==ました==。',
   aids:[
    {ja:'待[ま]たされました',meaning:'dibuat menunggu'},
    {ja:'食[た]べさせられました',meaning:'dipaksa makan'},
    {ja:'書[か]かされました',meaning:'disuruh menulis'},
    {ja:'走[はし]らされました',meaning:'disuruh berlari'},
    {ja:'残業[ざんぎょう]させられました',meaning:'disuruh lembur'},
   ],
   placeholder:'Tulis pengalaman terpaksamu dengan 使役受身形[しえきうけみけい] di sini…',
   rubric:[
    'Mengurutkan kausatif terlebih dulu baru pasif (dan hanya menyingkat Gol. 1 yang bukan berakhiran す).',
    'Membedakan dengan jelas dari pasif biasa (subjek A-lah yang terpaksa melakukan V).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Urutan wajib',value:'V kamus → **Kausatif** → **Pasif (`+られる`)**'},
    {key:'Gol. 1 (non-す)',value:'書[か]かせられる → ringkas ==書[か]かされる== · ==待[ま]たされる==',isJa:true},
    {key:'Gol. 1 (akhiran す)',value:'話[はな]す → ==話[はな]させられる== (**tidak disingkat!**)',isJa:true},
    {key:'Gol. 2 / Gol. 3',value:'食[た]べ==させられる== · ==させられる== · 来[こ]==させられる==',isJa:true},
   ],
   exceptionTitle:'Cek す dan bedakan dari pasif biasa!',
   exceptionBody:'`話[はな]させられる` tidak disingkat! Dan bedakan **食[た]べさせられた** (dipaksa makan) vs **食[た]べられた** (makananmu dimakan)!',
   reminder:{ja:'人気[にんき]の店[みせ]で一時間[いちじかん]も==待[ま]たされました==。',translation:'Di kedai populer itu saya dibuat menunggu sampai satu jam.'},
   relatedTitle:'Keluarga kausatif & pasif',
   related:[
    {ja:'使役形[しえきけい]',meaning:'membentuk kausatif (G120)'},
    {ja:'〜させる (menugaskan)',meaning:'sudut pandang penyuruh (G122)'},
    {ja:'受身形[うけみけい]',meaning:'pasif biasa (G113)'},
   ],
  },
  practiceLead:'Ubah ke kausatif dulu lalu ke pasif (hanya Gol. 1 non-す yang boleh disingkat ke 〜される) untuk menyatakan seseorang dibuat atau terpaksa melakukan tindakan.',
 },
};
