export default {
 G134:{
  id:'G134',
  strandLabel:'Informasi & Struktur Kalimat · Perkiraan Logis (はずだ)',
  meaning:{
   heading:'Menyatakan perkiraan logis berdasarkan bukti, jadwal, atau fakta yang diketahui.',
   lead:'Paket sudah dikirim dua hari lalu lewat kurir ekspres, jadi **mestinya hari ini sudah sampai**! Atau kamu tahu jadwal keretanya, jadi **seharusnya Tanaka sudah tiba di stasiun**! Keyakinan yang lahir dari **alasan dan bukti objektif** seperti ini dinyatakan dengan ==〜はずだ== (**はずですよ**)!',
   beforeAfter:{
    beforeLabel:'Dugaan santai tanpa dasar kuat (〜と思います)',
    beforeText:'荷物[にもつ]は今日[きょう]届[とど]くと思[おも]います。',
    beforeIsJapanese:true,
    beforeSub:'Saya rasa paketnya akan sampai hari ini.',
    afterLabel:'Perkiraan logis berdasarkan bukti/jadwal (はずだ)',
    afterJa:'二日前[ふつかまえ]に送[おく]ったので、荷物[にもつ]は今日[きょう]==届[とど]くはずです==。',
    afterSub:'Karena dikirim dua hari lalu, paketnya semestinya sampai hari ini.',
   },
   breakdownTitle:'Bedah peran · alasan objektif + klausa penjelas nomina + はずだ',
   tokens:[
    {ja:'二日前[ふつかまえ]に送[おく]ったので、',role:'Dasar bukti / logika',literal:'karena dikirim 2 hari lalu'},
    {ja:'今日[きょう]届[とど]く',role:'Bentuk penjelas nomina',literal:'sampai hari ini'},
    {ja:'==はずです==',role:'Semestinya (berdasarkan logika)',literal:'semestinya demikian',focus:true},
   ],
   contextSignals:['V普通形[ふつうけい]＋はずだ','な-adj＋な＋はずだ','N＋の＋はずだ (bukan だ!)','Bukan nasihat moral!'],
  },
  formation:{
   heading:'Sambungkan bentuk biasa, sifat な＋な, atau nomina＋の ke はずだ.',
   lead:'Karena **はず** pada dasarnya adalah **nomina formal** (“hal yang semestinya”), sambungan di depannya mengikuti aturan penjelas nomina 100%: **V普通形[ふつうけい]** (`届[とど]く==はずだ==`, `着[つ]いた==はずだ==`), **い-adj** (`おいしい==はずだ==`), **な-adj + **==な== (`静[しず]か==なはずだ==`), dan **Nomina + **==の== (`休[やす]み==のはずだ==`)! Jangan pernah menaruh `だ` atau `ます/です` di depan `はず`!',
   chainTitle:'(V普通形 / い-adj / な-adj＋な / N＋の) + はずだ / はずです',
   chainKind:'formula',
   steps:[
    {form:'V普通形[ふつうけい] · い-adj',label:'届[とど]く · 着[つ]いた · 安[やす]い (tanpa ます/です!)'},
    {form:'な-adj + ==な== · Nomina + ==の==',label:'静[しず]かな · 休[やす]みの (JANGAN pakai だ!)'},
    {form:'==＋ はずだ / はずです==',label:'Semestinya benar menurut bukti/logika',focus:true},
   ],
   tables:[
    {
     heading:'Tabel sambungan lengkap 〜はずだ (cek な dan の!)',
     headers:['Jenis kata','Contoh kalimat','Catatan bentuk'],
     rows:[
      {
       cells:['Verba (普通形[ふつうけい])','約束[やくそく]したから、彼[かれ]はもうすぐ==来[く]るはずです==。','Bisa juga lampau: `もう着[つ]いたはずです` (mestinya sudah tiba).'],
       jaCols:[1],
       badge:{text:'V普通形',tone:'mint'},
      },
      {
       cells:['Adjektiva い','ここは人気[にんき]の店[みせ]なので、==おいしいはずです==。','Langsung tempel tanpa `だ`.'],
       jaCols:[1],
       badge:{text:'い-adj',tone:'mint'},
      },
      {
       cells:['Adjektiva な (+ ==な==)','住宅街[じゅうたくがい]だから、夜[よる]は==静[しず]かなはずです==。','Wajib pakai **な** (bukan `静[しず]かだはず` ×)!'],
       jaCols:[1],
       badge:{text:'Wajib な!',tone:'sky'},
      },
      {
       cells:['Nomina (+ ==の==)','今日[きょう]は月曜日[げつようび]なので、美術館[びじゅつかん]は==休[やす]みのはずです==。','Wajib pakai **の** (bukan `休[やす]みだはず` ×)!'],
       jaCols:[1],
       badge:{text:'Wajib の!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Jebakan terjemahan bahasa Inggris (“should”):** Walaupun `〜はずだ` sering diterjemahkan “should”, ia **BUKAN nasihat atau kewajiban moral**! Jangan pernah mengatakan `もっと勉強[べんきょう]するはずです` untuk “Kamu sebaiknya lebih rajin belajar” (pakai **〜たほうがいい** atau **〜なければなりません**)! Dan bentuk lampaunya **〜はずだった** berarti “tadinya semestinya begitu (tapi ternyata gagal/berubah)”!',
   qa:[
    {speaker:'A',ja:'あれ、山田[やまだ]さん、まだ会議室[かいぎしつ]にいませんね。',translation:'Eh, Yamada-san belum ada di ruang rapat ya.'},
    {speaker:'B',ja:'さっき駅[えき]に着[つ]いたと連絡[れんらく]があったから、もうすぐ==来[く]るはずですよ==。',translation:'Barusan ada kabar dia sudah sampai stasiun, jadi mestinya sebentar lagi datang kok.'},
   ],
  },
  examples:{
   heading:'Sangat berguna untuk memastikan jadwal, melacak pengiriman barang, mengecek ingatan, dan menarik kesimpulan logis.',
   lead:'Perhatikan bentuk lampau **〜はずだったのに** (“padahal semestinya …!”): `今日[きょう]は晴[は]れるはずだったのに、雨[あめ]が降[ふ]ってきた` = “Padahal mestinya hari ini cerah, eh malah turun hujan!”',
   sentence:{
    label:'Kalimat · Memastikan lokasi barang berdasarkan ingatan',
    ja:'さっき机[つくえ]の上[うえ]に置[お]いたので、鍵[かぎ]はここに==あるはずです==。',
    translation:'Karena barusan saya taruh di atas meja, kuncinya semestinya ada di sini.',
    note:'ある (V kamus) + はずです menyimpulkan keberadaan kunci dari fakta yang baru dilakukan.',
   },
   dialogue:{
    label:'Percakapan · Memastikan kemampuan teman berdasarkan pengalamannya',
    turns:[
     {speaker:'A',ja:'この英語[えいご]のメール、ケンさんに聞[き]いてみようかな。',translation:'Email bahasa Inggris ini coba kutanyakan ke Ken aja kali ya.'},
     {speaker:'B',ja:'いいね！ケンさんはロンドンに三年[さんねん]住[す]んでいたから、英語[えいご]が==上手[じょうず]なはず==だよ。',translation:'Bagus tuh! Ken kan pernah tinggal tiga tahun di London, jadi mestinya bahasa Inggrisnya jago.'},
    ],
    note:'上手[じょうず]な (な-adj + な!) + はずだよ berdasarkan bukti pengalaman tinggal di London.',
   },
   reading:{
    label:'Bacaan singkat · Menyiapkan kejutan ulang tahun untuk rekan kerja',
    ja:'今日[きょう]は鈴木[すずき]さんの誕生日[たんじょうび]です。五時[ごじ]に会議[かいぎ]が終[お]わる==はず==なので、その前[まえ]にみんなでケーキを準備[じゅんび]しておきました。鈴木[すずき]さんは甘[あま]いものが大好[だいす]きなので、きっと==喜[よろこ]ぶはずです==。今[いま]のところ、まだ計画[けいかく]には気[き]づいていない==はず==です。',
    translation:'Hari ini ulang tahun Suzuki-san. Karena rapatnya mestinya selesai pukul lima, sebelumnya kami semua sudah menyiapkan kue lebih dulu. Karena Suzuki-san sangat suka makanan manis, ia mestinya akan senang. Sejauh ini, ia mestinya belum menyadari rencana ini.',
    note:'終[お]わるはず (jadwal), 喜[よろこ]ぶはずです (fakta kesukaan), dan 気[き]づいていないはず (kondisi saat ini).',
   },
   comparison:{
    heading:'Perbandingan · 〜はずだ (Bukti objektif) vs 〜たほうがいい (Nasihat) vs 〜だろう (Dugaan umum)',
    columns:[
     {label:'〜はずだ (G134)',tone:'mint'},
     {label:'〜たほうがいい (Saran)',tone:'sky'},
     {label:'〜だろう (Dugaan)',tone:'sand'},
    ],
    rows:[
     {aspect:'Dasar',cells:['**Bukti, jadwal, aturan, fakta objektif**','**Anjuran / nasihat** kepada lawan bicara','**Perkiraan umum** penutur (bisa tanpa bukti keras)']},
     {aspect:'Contoh',ja:true,cells:['もう駅[えき]に==着[つ]いたはずだ==。','早[はや]く==帰[かえ]ったほうがいい==。','明日[あした]は==晴[は]れるだろう==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Gunakan の untuk nomina dan な untuk adjektiva な sebelum はず (JANGAN だ)!',
     wrong:'今日[きょう]は祝日[しゅくじつ]だから、銀行[ぎんこう]は休[やす]みだはずです。',
     right:'今日[きょう]は祝日[しゅくじつ]だから、銀行[ぎんこう]は==休[やす]みのはずです==。',
     reason:'`はず` bertingkah seperti nomina—nomina wajib memakai **の** (`休[やす]みのはず`) dan adjektiva な memakai **な** (`静[しず]かなはず`), bukan `だ`!',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai 〜はずだ untuk memberi nasihat—pakailah 〜たほうがいい!',
     wrong:'風邪[かぜ]をひいているから、今日[きょう]は早[はや]く寝[ね]るはずですよ。',
     right:'風邪[かぜ]をひいているから、今日[きょう]は早[はや]く==寝[ね]たほうがいい==ですよ。',
     reason:'`〜はずだ` adalah kesimpulan logis dari bukti, bukan anjuran/saran! Untuk menasihati agar cepat tidur, gunakan **寝[ね]たほうがいい**.',
    },
   ],
  },
  writing:{
   heading:'Tulis 1–2 perkiraan logis berdasarkan bukti, jadwal, atau fakta yang kamu ketahui memakai 〜はずです!',
   prompt:'Tulis 1–2 kalimat memakai （alasan）ので / から + （V普通形[ふつうけい] / い-adj / な-adjな / Nの）+ はずです.',
   starter:'（alasan / bukti）ので、（perkiraan logis）==はずです==。',
   aids:[
    {ja:'届[とど]くはずです',meaning:'mestinya akan sampai'},
    {ja:'間[ま]に合[あ]うはずです',meaning:'mestinya sempat'},
    {ja:'静[しず]かなはずです',meaning:'mestinya tenang'},
    {ja:'休[やす]みのはずです',meaning:'mestinya libur'},
    {ja:'大丈夫[だいじょうぶ]なはずです',meaning:'mestinya tidak apa-apa'},
   ],
   placeholder:'Tulis perkiraan logismu dengan 〜はずです di sini…',
   rubric:[
    'Menggunakan bentuk penjelas nomina yang tepat (N＋の, な-adj＋な, V普通形[ふつうけい] tanpa ます/です).',
    'Menyatakan kesimpulan berdasarkan bukti/jadwal, bukan nasihat moral.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'V普通形[ふつうけい] / い-adj + ==はずだ / はずです==',isJa:true},
    {key:'な-adj / N',value:'な-adj＋==な== · N＋==の== + ==はずだ== (JANGAN だ!)',isJa:true},
    {key:'Lampau kecewa',value:'〜==はずだった==のに (padahal mestinya…)',isJa:true},
    {key:'Bukan nasihat!',value:'Untuk saran (“sebaiknya”), pakai ==〜たほうがいい==!'},
   ],
   exceptionTitle:'Ingat の & な, bukan だ dan bukan saran!',
   exceptionBody:'`休[やす]みのはずだ` ✓ · `静[しず]かなはずだ` ✓ · `休[やす]みだはずだ` ×. Dan selalu berdasar bukti/jadwal objektif!',
   reminder:{ja:'十分[じゅっぷん]前[まえ]に出[で]たから、もうすぐ==着[つ]くはずです==。',translation:'Karena berangkat sepuluh menit lalu, mestinya sebentar lagi tiba.'},
   relatedTitle:'Keluarga perkiraan & logika',
   related:[
    {ja:'〜はずがない',meaning:'mustahil secara logis (G135)'},
    {ja:'〜にちがいない',meaning:'pasti (keyakinan kuat · N3)'},
    {ja:'〜たほうがいい',meaning:'nasihat / sebaiknya'},
   ],
  },
  practiceLead:'Gunakan V普通形[ふつうけい], い-adj, な-adj＋な, atau N＋の sebelum はずだ untuk kesimpulan logis berdasarkan bukti atau jadwal—bukan untuk nasihat.',
 },

 G135:{
  id:'G135',
  strandLabel:'Informasi & Struktur Kalimat · Mustahil Secara Logis (はずがない)',
  meaning:{
   heading:'Menolak suatu kemungkinan secara tegas karena bertentangan dengan bukti atau logika.',
   lead:'Pasangan negatif tajam dari G134 (`〜はずだ`)! Seseorang bilang tas seharga seribu yen itu asli merek mewah, atau temanmu yang super rajin lupa datang rapat? Berdasarkan fakta yang jelas kamu tahu, bantah kemungkinannya dengan ==〜はずがない== (**はずがありません**) — “Mana mungkin / tidak mungkin secara logika!”',
   beforeAfter:{
    beforeLabel:'Penolakan lembut / ragu-ragu',
    beforeText:'彼[かれ]が約束[やくそく]を忘[わす]れるとは思[おも]いません。',
    beforeIsJapanese:true,
    beforeSub:'Saya rasa ia tidak akan melupakan janji.',
    afterLabel:'Menolak kemungkinan secara tegas berdasar fakta (はずがない)',
    afterJa:'まじめな彼[かれ]が約束[やくそく]を==忘[わす]れるはずがありません==。',
    afterSub:'Orang serajin dia tidak mungkin melupakan janji!',
   },
   breakdownTitle:'Bedah peran · fakta dasar + penjelas nomina + はずがない',
   tokens:[
    {ja:'まじめな彼[かれ]が',role:'Fakta dasar (alasan logis)',literal:'dia yang tekun'},
    {ja:'約束[やくそく]を忘[わす]れる',role:'Bentuk penjelas nomina',literal:'melupakan janji'},
    {ja:'==はずがありません==',role:'Mustahil secara logis',literal:'tidak ada kemungkinan',focus:true},
   ],
   contextSignals:['V普通形[ふつうけい]＋はずがない','な-adj＋な＋はずがない','N＋の＋はずがない','そんなはずがない！(Masa iya?!)'],
  },
  formation:{
   heading:'Sambungkan bentuk biasa, sifat な＋な, atau nomina＋の ke はずがない.',
   lead:'Karena sama-sama menempel pada nomina formal `はず`, aturan sambungnya persis G134: **V普通形[ふつうけい]** (`できる==はずがない==`, `知[し]っている==はずがない==`), **い-adj** (`安[やす]い==はずがない==`), **な-adj + **==な== (`簡単[かんたん]==なはずがない==`), dan **Nomina + **==の== (`本物[ほんもの]==のはずがない==`)! Jangan pernah memakai `だ` atau bentuk sopan `ます/です` di depan `はずがない`!',
   chainTitle:'(V普通形 / い-adj / な-adj＋な / N＋の) + はずがない / はずがありません',
   chainKind:'formula',
   steps:[
    {form:'V普通形[ふつうけい] · い-adj',label:'忘[わす]れる · 来[く]る · 高[たか]い (tanpa ます/です!)'},
    {form:'な-adj + ==な== · Nomina + ==の==',label:'簡単[かんたん]な · 本物[ほんもの]の (JANGAN pakai だ!)'},
    {form:'==＋ はずがない / はずがありません==',label:'Mustahil benar menurut bukti/logika',focus:true},
   ],
   tables:[
    {
     heading:'Contoh 〜はずがない lintas jenis kata',
     headers:['Jenis kata','Contoh kalimat','Dasar penolakannya'],
     rows:[
      {
       cells:['Verba (普通形[ふつうけい])','昨日[きのう]始[はじ]めたばかりだから、まだ==話[はな]せるはずがない==。','Baru mulai kemarin → mustahil sudah lancar.'],
       jaCols:[1],
       badge:{text:'V普通形',tone:'mint'},
      },
      {
       cells:['Adjektiva い','あんなに時間[じかん]をかけたのだから、==悪[わる]いはずがない==。','Sudah dikerjakan sangat teliti → mustahil buruk.'],
       jaCols:[1],
       badge:{text:'い-adj',tone:'mint'},
      },
      {
       cells:['Adjektiva な (+ ==な==)','N1の試験[しけん]がそんなに==簡単[かんたん]なはずがない==。','Ujian N1 → tidak mungkin semudah itu (wajib **な**!).'],
       jaCols:[1],
       badge:{text:'Wajib な!',tone:'sky'},
      },
      {
       cells:['Nomina (+ ==の==)','千円[せんえん]で売[う]っていたなんて、==本物[ほんもの]のはずがない==。','Harga seribu yen → mustahil barang asli (wajib **の**!).'],
       jaCols:[1],
       badge:{text:'Wajib の!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Dua catatan etika & logika penting:** **(1)** Jangan memakai `〜はずがない` hanya untuk **harapan pribadi tanpa bukti** (“Semoga besok tidak hujan” → jangan pakai `雨[あめ]が降[ふ]るはずがない` tanpa lihat ramalan cuaca!). **(2)** Karena nadanya sangat tegas, **hindari mengucapkannya langsung untuk membantah atasan, guru, atau pelanggan** (`お客様[きゃくさま]、そんなはずがありません` terdengar menantang!)—pakai ungkapan lebih lunak seperti `もう少[すこ]し確認[かくにん]してみます`!',
   qa:[
    {speaker:'A',ja:'ねえ、この時計[とけい]、駅[えき]の前[まえ]で五百円[ごひゃくえん]だったんだ。有名[ゆうめい]ブランドだよ！',translation:'Eh, jam ini harganya 500 yen di depan stasiun lho. Merek terkenal nih!'},
    {speaker:'B',ja:'五百円[ごひゃくえん]？そんな安[やす]い値段[ねだん]で==本物[ほんもの]のはずがない==よ！',translation:'500 yen? Dengan harga semurah itu nggak mungkin barang asli deh!'},
   ],
  },
  examples:{
   heading:'Sangat ekspresif untuk menolak rumor tak masuk akal, membela teman, dan mengekspresikan keterkejutan (`そんなはずがない！`).',
   lead:'Perhatikan bedanya **〜ないはずだ** (“semestinya tidak…”, G134 negatif di dalam) vs **〜はずがない** (“mustahil / sama sekali tidak mungkin…”, G135)—**はずがない** jauh lebih kuat dan tegas!',
   sentence:{
    label:'Kalimat · Yakin mustahil seseorang tahu rahasia',
    ja:'誰[だれ]にも話[はな]していないから、彼[かれ]がその秘密[ひみつ]を==知[し]っているはずがない==。',
    translation:'Karena aku belum cerita ke siapa pun, tidak mungkin dia tahu rahasia itu.',
    note:'知[し]っている (V普通形[ふつうけい]) + はずがない menolak kemungkinan secara logis.',
   },
   dialogue:{
    label:'Percakapan · Rekan kerja kaget mendengar kabar aneh',
    turns:[
     {speaker:'A',ja:'あれ、パソコンのファイルが消[き]えちゃったみたい…。',translation:'Lho, file di komputernya kayaknya hilang nih…. '},
     {speaker:'B',ja:'えっ、そんな==はずがない==よ！さっき保存[ほぞん]ボタンを押[お]したから、別[べつ]のフォルダに入[はい]っているはずだよ。',translation:'Hah, nggak mungkin ah! Barusan kan aku pencet tombol simpan, mestinya ada di folder lain.'},
    ],
    note:'そんなはずがないよ (“Masa sih / nggak mungkin!”) sangat sering muncul di percakapan harian!',
   },
   reading:{
    label:'Bacaan singkat · Menemukan kesalahan hitung pada tagihan',
    ja:'スーパーで買[か]い物[もの]をしてレシートを見[み]ると、合計[ごうけい]が五千円[ごせんえん]になっていました。パンと牛乳[ぎゅうにゅう]と野菜[やさい]しか買[か]っていないのに、そんなに==高[たか]いはずがありません==。よく確認[かくにん]すると、店員[てんいん]さんがリンゴの値段[ねだん]を二回[にかい]打[う]っていました。丁寧[ていねい]に伝[つた]えて直[なお]してもらいました。',
    translation:'Saat melihat struk belanja di supermarket, totalnya lima ribu yen. Padahal saya cuma membeli roti, susu, dan sayuran—tidak mungkin semahal itu. Setelah dicek baik-baik, kasir keliru memindai harga apel dua kali. Saya menyampaikannya dengan sopan lalu diperbaiki.',
    note:'高[たか]いはずがありません didasari bukti konkret barang belanjaan yang sedikit.',
   },
   comparison:{
    heading:'Perbandingan · 〜はずがない (Mustahil · G135) vs 〜ないはずだ (Mestinya tidak · G134)',
    columns:[
     {label:'〜はずがない (G135)',tone:'mint'},
     {label:'〜ないはずだ (G134 negatif)',tone:'sky'},
    ],
    rows:[
     {aspect:'Kekuatan',cells:['**Penolakan kuat & tegas** (“Mana mungkin / mustahil!”)','**Perkiraan logis tenang** (“Mestinya tidak…”)']},
     {aspect:'Nada',cells:['Emosional/tegas (hati-hati ke atasan!)','Objektif & lebih lembut']},
     {aspect:'Contoh',ja:true,cells:['彼[かれ]がうそを==つくはずがない==！','彼[かれ]は今日[きょう]==来[こ]ないはずだ==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Wajib の untuk nomina dan な untuk adjektiva な sebelum はずがない (JANGAN だ)!',
     wrong:'そんなに難[むずか]しい仕事[しごと]が簡単[かんたん]だはずがありません。',
     right:'そんなに難[むずか]しい仕事[しごと]が==簡単[かんたん]なはずがありません==。',
     reason:'Sama seperti `はずだ`, sebelum **はずがない** wajib pakai **な** untuk adjektiva な (`簡単[かんたん]なはずがない`) dan **の** untuk nomina (`本物[ほんもの]のはずがない`)!',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai 〜はずがない untuk harapan pribadi tanpa dasar fakta!',
     wrong:'明日[あした]はピクニックだから、雨[あめ]が降[ふ]るはずがありません。（tanpa cek ramalan cuaca）',
     right:'天気予報[てんきよほう]は晴[は]れだから、明日[あした]は雨[あめ]が==降[ふ]らないはずです==。',
     reason:'`〜はずがない` menuntut **dasar fakta/bukti nyata** (bukan sekadar berharap). Tanpa bukti kuat, pakai harapan (`降[ふ]らないといいな`) atau `〜ないはずです` berdasarkan ramalan cuaca!',
    },
   ],
  },
  writing:{
   heading:'Tulis 1–2 kalimat menolak suatu kemungkinan yang tidak masuk akal berdasarkan fakta yang kamu tahu memakai 〜はずがない / はずがありません!',
   prompt:'Tulis 1–2 kalimat memakai （fakta）から / のに + （V普通形[ふつうけい] / い-adj / な-adjな / Nの）+ はずがない.',
   starter:'（fakta dasar）のに / から、（hal mustahil）==はずがありません==。',
   aids:[
    {ja:'そんなはずがない',meaning:'tidak mungkin begitu!'},
    {ja:'忘[わす]れるはずがない',meaning:'tidak mungkin lupa'},
    {ja:'知[し]っているはずがない',meaning:'tidak mungkin tahu'},
    {ja:'簡単[かんたん]なはずがない',meaning:'tidak mungkin mudah'},
    {ja:'本物[ほんもの]のはずがない',meaning:'tidak mungkin asli'},
   ],
   placeholder:'Tulis penolakan logismu dengan 〜はずがない di sini…',
   rubric:[
    'Menggunakan bentuk penjelas nomina yang tepat (N＋の, な-adj＋な, tanpa だ atau ます/です).',
    'Menyertakan dasar fakta atau logika yang membuat kemungkinan tersebut mustahil.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'V普通形[ふつうけい] / い-adj + ==はずがない / はずがありません==',isJa:true},
    {key:'な-adj / N',value:'な-adj＋==な== · N＋==の== + ==はずがない== (JANGAN だ!)',isJa:true},
    {key:'Frasa kunci',value:'==そんなはずがない==！(Masa iya / tidak mungkin!)',isJa:true},
    {key:'Etika',value:'Nadanya tegas—jangan dipakai membantah atasan/tamu langsung!'},
   ],
   exceptionTitle:'Harus ada bukti & hati-hati ke atasan!',
   exceptionBody:'Bukan untuk harapan kosong tanpa bukti, dan terlalu keras bila diucapkan langsung membantah atasan/pelanggan.',
   reminder:{ja:'昨日[きのう]習[なら]ったばかりだから、まだ完璧[かんぺき]に==できるはずがありません==。',translation:'Karena baru dipelajari kemarin, tidak mungkin sudah bisa sempurna.'},
   relatedTitle:'Keluarga perkiraan & sangkalan logis',
   related:[
    {ja:'〜はずだ',meaning:'semestinya benar (G134)'},
    {ja:'〜わけがない',meaning:'mustahil (lebih kuat · N3)'},
    {ja:'〜かもしれない',meaning:'mungkin saja (dugaan rendah)'},
   ],
  },
  practiceLead:'Gunakan bentuk penjelas nomina (N＋の, な-adj＋な, V普通形[ふつうけい]) + はずがない untuk menolak kemungkinan berdasarkan fakta atau logika yang jelas.',
 },

 G136:{
  id:'G136',
  strandLabel:'Syarat, Alasan & Tujuan · Aturan untuk Kasus Tertentu (場合は)',
  meaning:{
   heading:'Menetapkan aturan atau prosedur resmi apabila suatu kasus tertentu muncul.',
   lead:'Saat membaca pengumuman stasiun, formulir pendaftaran, aturan kelas, atau panduan bencana di Jepang, kamu akan selalu bertemu ==〜場合[ばあい]は== (`雨[あめ]==の場合[ばあい]は==中止[ちゅうし]です`, `住所[じゅうしょ]が変[か]わった==場合[ばあい]は==連絡[れんらく]してください`)! Ini adalah kondisional **resmi dan prosedural** yang memetakan “Jika muncul kasus X → ikuti langkah Y”.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Kasus / Situasi yang mungkin terjadi',
    leftJa:'雨[あめ]の · 遅[おく]れる',
    leftSub:'Jika hujan · Jika terlambat',
    bridgeJa:'==場合[ばあい]は==',
    bridgeLabel:'“dalam hal / apabila”',
    rightLabel:'Prosedur / Aturan yang berlaku',
    rightJa:'体育館[たいいくかん]で行[おこな]います。',
    rightSub:'Akan diadakan di gedung olahraga.',
   },
   breakdownTitle:'Bedah peran · penjelas nomina + 場合は + prosedur resmi',
   tokens:[
    {ja:'雨[あめ]==の==',role:'Nomina + の (wajib の!)',literal:'hujan'},
    {ja:'==場合[ばあい]は==、',role:'Penanda kategori kasus',literal:'apabila / dalam hal',focus:true},
    {ja:'体育館[たいいくかん]で行[おこな]います',role:'Aturan / langkah resmi',literal:'diadakan di aula olahraga'},
   ],
   contextSignals:['V辞書形[じしょけい] / Vた / Vない＋場合[ばあい]は','な-adj＋な＋場合[ばあい]は','N＋の＋場合[ばあい]は','場合[ばあい] (kasus) ≠ 場所[ばしょ] (tempat)!'],
  },
  formation:{
   heading:'Sambungkan bentuk biasa, sifat な＋な, atau nomina＋の ke 場合[ばあい]は.',
   lead:'Aturannya persis sejajar dengan `はず` dan `とき`: **V辞書形[じしょけい] / Vた / Vない**, **い-adj**, **な-adj + **==な== (`必要[ひつよう]==な場合[ばあい]は==`), dan **Nomina + **==の== (`雨[あめ]==の場合[ばあい]は==`, `未成年[みせいねん]==の場合[ばあい]は==`)! Perhatikan khusus **V-た + 場合[ばあい]は**: itu **BUKAN** berarti kejadiannya sudah pasti terjadi sekarang, melainkan aturan yang berlaku **setelah perubahan/kejadian itu muncul** (`住所[じゅうしょ]が==変[か]わった場合[ばあい]は==`, `カードが==見[み]つかった場合[ばあい]は==`)!',
   chainTitle:'(Vる / Vた / Vない / い-adj / な-adj＋な / N＋の) + 場合は + Aturan / Langkah',
   chainKind:'formula',
   steps:[
    {form:'V辞書形[じしょけい] · V-た · V-ない',label:'遅[おく]れる · 変[か]わった · 間[ま]に合[あ]わない'},
    {form:'い-adj · な-adj＋==な== · N＋==の==',label:'高[たか]い · 必要[ひつよう]な · 雨[あめ]の'},
    {form:'==＋ 場合[ばあい]は== + prosedur',label:'雨[あめ]の場合[ばあい]は中止[ちゅうし]になります',focus:true},
   ],
   tables:[
    {
     heading:'Tabel lengkap 〜場合[ばあい]は di pengumuman & formulir Jepang',
     headers:['Sambungan','Contoh kalimat','Makna prosedural'],
     rows:[
      {
       cells:['N + ==の場合[ばあい]は==','==雨[あめ]の場合[ばあい]は==、イベントを中止[ちゅうし]します。','Dalam hal hujan, acara dibatalkan.'],
       jaCols:[1],
       badge:{text:'Wajib の!',tone:'mint'},
      },
      {
       cells:['な-adj + ==な場合[ばあい]は==','領収書[りょうしゅうしょ]が==必要[ひつよう]な場合[ばあい]は==、受付[うけつけ]へどうぞ。','Apabila memerlukan kuitansi, silakan ke resepsionis.'],
       jaCols:[1],
       badge:{text:'Wajib な!',tone:'sky'},
      },
      {
       cells:['V-た + ==場合[ばあい]は==','==住所[じゅうしょ]が変[か]わった場合[ばあい]は==、一週間[いっしゅうかん]以内[いない]に連絡[れんらく]してください。','Setelah/apabila alamat berubah, hubungi dalam 1 minggu.'],
       jaCols:[1],
       badge:{text:'Setelah terjadi!',tone:'sand'},
      },
      {
       cells:['V-ない + ==場合[ばあい]は==','時間[じかん]に==間[ま]に合[あ]わない場合[ばあい]は==、電話[でんわ]をお願[ねが]いします。','Apabila tidak sempat tepat waktu, mohon menelepon.'],
       jaCols:[1],
      },
     ],
    },
   ],
   constraintNote:'**Dua batas penting:** **(1) Jangan tertukar huruf `場合[ばあい]` (“kasus/keadaan”) vs `場所[ばしょ]` (“tempat/lokasi”)!** **(2) Jangan pakai `〜場合[ばあい]は` untuk obrolan santai harian atau kejadian pasti** seperti matahari terbit (`春[はる]が来[く]る場合[ばあい]は…` ×) atau obrolan akrab (`家[いえ]に着[つ]いた場合[ばあい]は電話[でんわ]してね` → lebih alami **着[つ]いたら**)!',
   qa:[
    {speaker:'A',ja:'すみません、当日[とうじつ]キャンセルしたい==場合[ばあい]は==どうすればいいですか。',translation:'Permisi, apabila ingin membatalkan di hari H bagaimana caranya?'},
    {speaker:'B',ja:'朝[あさ]九時[くじ]までにこちらの番号[ばんごう]へお電話[でんわ]ください。',translation:'Silakan menelepon ke nomor ini paling lambat pukul sembilan pagi.'},
   ],
  },
  examples:{
   heading:'Wajib kuasai untuk membaca brosur, manual alat, aturan ujian, formulir bank, dan pengumuman darurat di Jepang!',
   lead:'Kadang partikel `は` diganti menjadi **に** (`緊急[きんきゅう]の==場合[ばあい]に==使[つか]う` = “dipakai pada keadaan darurat”) atau dihilangkan saat singkat di papan (`雨天[うてん]の場合[ばあい]、中止[ちゅうし]`).',
   sentence:{
    label:'Kalimat · Instruksi resmi di formulir pendaftaran',
    ja:'欠席[けっせき]する==場合[ばあい]は==、前日[ぜんじつ]までにメールでご連絡[れんらく]ください。',
    translation:'Apabila berhalangan hadir, harap menghubungi lewat email paling lambat sehari sebelumnya.',
    note:'欠席[けっせき]する (V辞書形[じしょけい]) + 場合[ばあい]は menetapkan prosedur izin tidak hadir.',
   },
   dialogue:{
    label:'Percakapan · Penjelasan staf perpustakaan tentang buku hilang',
    turns:[
     {speaker:'A',ja:'借[か]りた本[ほん]をなくしてしまった==場合[ばあい]は==、どうなりますか。',translation:'Apabila menghilangkan buku yang dipinjam, bagaimana prosedurnya?'},
     {speaker:'B',ja:'同[おな]じ本[ほん]を弁償[べんしょう]していただくことになりますので、すぐカウンターにお知[し]らせください。',translation:'Anda perlu mengganti dengan buku yang sama, jadi harap segera melapor ke meja layanan.'},
    ],
    note:'なくしてしまった場合[ばあい]は menggunakan V-た karena prosedur berlaku setelah kehilangan terjadi.',
   },
   reading:{
    label:'Bacaan singkat · Panduan keselamatan saat gempa di gedung kantor',
    ja:'地震[じしん]が==起[お]きた場合[ばあい]は==、あわてずまず机[つくえ]の下[した]に入[はい]って頭[あたま]を守[まも]ってください。揺[ゆ]れが収[おさ]まった後[あと]、エレベーターは使[つか]わず階段[かいだん]で外[そと]へ出[で]ます。けが人[にん]が==いる場合[ばあい]は==、近[ちか]くの避難[ひなん]係[がかり]にすぐ伝[つた]えてください。',
    translation:'Apabila terjadi gempa bumi, jangan panik dan pertama-tama masuklah ke bawah meja untuk melindungi kepala. Setelah guncangan reda, keluarlah lewat tangga tanpa menggunakan lift. Apabila ada korban luka, segera beri tahu petugas evakuasi terdekat.',
    note:'起[お]きた場合[ばあい]は (kejadian muncul) dan いる場合[ばあい]は (kondisi ada) mencontohkan gaya panduan resmi Jepang.',
   },
   comparison:{
    heading:'Perbandingan · 〜場合[ばあい]は (Resmi/Prosedur) vs 〜たら (Harian/Luwes)',
    columns:[
     {label:'〜場合[ばあい]は (G136)',tone:'mint'},
     {label:'〜たら (Kondisional umum)',tone:'sky'},
    ],
    rows:[
     {aspect:'Ragam & situasi',cells:['**Resmi, tertulis, aturan, pengumuman, panduan**','**Percakapan sehari-hari**, rencana santai, urutan biasa']},
     {aspect:'Kejadian pasti?',cells:['**Tidak** (hanya kasus/kemungkinan hipotetis)','**Bisa** (“Kalau nanti sudah sampai rumah, kabari ya!”)']},
     {aspect:'Contoh',ja:true,cells:['雨[あめ]==の場合[ばあい]は==中止[ちゅうし]となります。','家[いえ]に==着[つ]いたら==電話[でんわ]してね。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Wajib の untuk nomina (雨の場合は) dan な untuk な-adj (必要な場合は)!',
     wrong:'未成年[みせいねん]場合[ばあい]は、保護者[ほごしゃ]の同意[どうい]が必要[ひつよう]です。',
     right:'==未成年[みせいねん]の場合[ばあい]は==、保護者[ほごしゃ]の同意[どうい]が必要[ひつよう]です。',
     reason:'Karena `場合[ばあい]` adalah nomina, nomina di depannya wajib memakai **の** (`未成年[みせいねん]の場合[ばあい]は`), dan adjektiva な wajib memakai **な** (`必要[ひつよう]な場合[ばあい]は`)!',
    },
    {
     kind:'boundary',
     badge:'Jangan tertukar 場合 (“kasus”) dengan 場所 (“tempat”)!',
     wrong:'遅[おく]れる場所[ばしょ]は、先生[せんせい]に連絡[れんらく]してください。',
     right:'遅[おく]れる==場合[ばあい]は==、先生[せんせい]に連絡[れんらく]してください。',
     reason:'Kanji depan sama (`場[ば]`), tapi `場所[ばしょ]` = **tempat/lokasi**, sedangkan **場合[ばあい]** = **kasus/keadaan**!',
    },
   ],
  },
  writing:{
   heading:'Tulis 1–2 aturan atau panduan resmi (misalnya jika hujan, jika terlambat, atau jika butuh bantuan) memakai 〜場合[ばあい]は!',
   prompt:'Tulis 1–2 kalimat memakai Nの / な-adjな / V辞書形[じしょけい] / Vた + 場合[ばあい]は.',
   starter:'（kasus: Nの / V）==場合[ばあい]は==、（prosedur / aturan resmi）。',
   aids:[
    {ja:'雨[あめ]の場合[ばあい]は',meaning:'apabila hujan'},
    {ja:'遅[おく]れる場合[ばあい]は',meaning:'apabila terlambat'},
    {ja:'必要[ひつよう]な場合[ばあい]は',meaning:'apabila diperlukan'},
    {ja:'変[か]わった場合[ばあい]は',meaning:'apabila berubah'},
    {ja:'ご連絡[れんらく]ください',meaning:'harap menghubungi'},
   ],
   placeholder:'Tulis aturan prosedural dengan 〜場合[ばあい]は di sini…',
   rubric:[
    'Menyambungkan N＋の, な-adj＋な, atau V普通形[ふつうけい] secara tepat sebelum 場合[ばあい]は.',
    'Dipakai untuk situasi prosedural/resmi dan tidak tertukar dengan 場所[ばしょ].',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba / い-adj',value:'Vる / Vた / Vない / い-adj + ==場合[ばあい]は==',isJa:true},
    {key:'な-adj / N',value:'な-adj＋==な== · N＋==の== + ==場合[ばあい]は==',isJa:true},
    {key:'Vた場合は',value:'Aturan yang berlaku **setelah** perubahan/kejadian terjadi'},
    {key:'Awas kanji!',value:'==場合[ばあい]== (kasus) ≠ 場所[ばしょ] (tempat)!',isJa:true},
   ],
   exceptionTitle:'Untuk aturan/prosedur resmi, bukan obrolan santai!',
   exceptionBody:'Jangan pakai untuk kejadian pasti atau chat akrab (`着[つ]いたら` lebih alami). Wajib `Nの` dan `な-adjな`!',
   reminder:{ja:'遅[おく]れる==場合[ばあい]は==、必[かなら]ず電話[でんわ]で連絡[れんらく]してください。',translation:'Apabila terlambat, pastikan untuk menghubungi melalui telepon.'},
   relatedTitle:'Keluarga kondisional & aturan',
   related:[
    {ja:'〜たら',meaning:'kondisional harian serbaguna'},
    {ja:'〜なら',meaning:'berdasar topik/syarat lawan bicara'},
    {ja:'〜について',meaning:'mengenai / tentang topik (G137)'},
   ],
  },
  practiceLead:'Sambungkan penjelas nomina (N＋の, な-adj＋な, V普通形[ふつうけい]) ke 場合[ばあい]は untuk menetapkan aturan atau prosedur resmi bila suatu kasus muncul.',
 },

 G137:{
  id:'G137',
  strandLabel:'Informasi & Struktur Kalimat · Topik Pembahasan (について)',
  meaning:{
   heading:'Menandai topik atau pokok bahasan dalam percakapan, tulisan, atau pertanyaan.',
   lead:'“Hari ini kita berdiskusi **tentang** rencana liburan”, atau “Saya sedang membaca buku **mengenai** budaya Jepang”! Untuk menyoroti pokok bahasan secara jernih dan rapi, tempelkan ==N + について== langsung di belakang nomina topik! Dan bila frasa itu menerangkan kata benda di belakangnya (`本[ほん]`, `レポート`, `質問[しつもん]`), tambahkan `の` menjadi ==N + についての + N2==!',
   beforeAfter:{
    beforeLabel:'Objek langsung biasa (kurang spesifik sebagai pokok bahasan)',
    beforeText:'日本[にほん]の文化[ぶんか]を調[しら]べています。',
    beforeIsJapanese:true,
    beforeSub:'Saya meneliti budaya Jepang.',
    afterLabel:'Menyoroti topik kajian / pembahasan dengan rapi (について)',
    afterJa:'日本[にほん]の文化[ぶんか]==について==調[しら]べています。',
    afterSub:'Saya sedang meneliti tentang/mengenai budaya Jepang.',
   },
   breakdownTitle:'Bedah rumus · Nomina topik (langsung!) + について（＋の＋N2）',
   tokens:[
    {ja:'日本[にほん]の文化[ぶんか]',role:'Nomina topik (tanpa を/の!)',literal:'budaya Jepang'},
    {ja:'==について==',role:'Penanda pokok bahasan',literal:'tentang / mengenai',focus:true},
    {ja:'調[しら]べています',role:'Verba bahasan (bicara/tulis/teliti)',literal:'sedang meneliti'},
   ],
   contextSignals:['N＋について＋話[はな]す/書[か]く/調[しら]べる','N＋についての＋本[ほん]/質問[しつもん]','Langsung N (tanpa を/の!)','について ≠ によると ≠ によって'],
  },
  formation:{
   heading:'Tempelkan について langsung pada nomina, atau についての di depan nomina lain.',
   lead:'Aturannya super bersih dan hanya punya 2 pola: **(1) Di depan verba** (`話[はな]す`, `書[か]く`, `調[しら]べる`, `考[かんが]える`, `質問[しつもん]する`, `相談[そうだん]する`): **N + **==について==** + V** (`新[あたら]しい規則[きそく]==について==説明[せつめい]します`); **(2) Di depan nomina** (`本[ほん]`, `レポート`, `質問[しつもん]`, `ニュース`): **N + **==についての==** + N2** (`環境[かんきょう]問題[もんだい]==についての==レポート`)!',
   chainTitle:'N + について + V（bicara/tulis/teliti） ／ N + についての + N2（buku/laporan/pertanyaan）',
   chainKind:'formula',
   steps:[
    {form:'Nomina topik (langsung, tanpa を/の!)',label:'日本[にほん]の文化[ぶんか] · 将来[しょうらい]の夢[ゆめ] · 規則[きそく]'},
    {form:'Di depan verba: ==＋ について==',label:'規則[きそく]について説明[せつめい]する'},
    {form:'Di depan nomina: ==＋ についての ＋ N2==',label:'日本[にほん]の文化[ぶんか]についての本[ほん]',focus:true},
   ],
   tables:[
    {
     heading:'Tiga serangkai partikel majemuk N4 — jangan sampai tertukar!',
     headers:['Pola','Fungsi inti','Contoh kalimat'],
     rows:[
      {
       cells:['==〜について== (G137)','**Topik pembahasan** (“tentang / mengenai”)','日本[にほん]の料理[りょうり]==について==発表[はっぴょう]します。'],
       jaCols:[0,2],
       badge:{text:'Topik',tone:'mint'},
      },
      {
       cells:['==〜によると== (G138)','**Sumber informasi** (“menurut …”)','天気予報[てんきよほう]==によると==、明日[あした]は晴[は]れだそうです。'],
       jaCols:[0,2],
       badge:{text:'Sumber',tone:'sky'},
      },
      {
       cells:['==〜によって== (G116/N4)','**Pencipta / sebab / tergantung pada**','国[くに]==によって==食文化[しょくぶんか]が違[ちが]います。'],
       jaCols:[0,2],
       badge:{text:'Pencipta/Beda',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Jangan sisipkan partikel sebelum について!** Tulis langsung `規則[きそく]==について==` (BUKAN `規則[きそく]をについて` × atau `規則[きそく]のについて` ×)! Dan saat di depan kata benda, jangan lupa **の**: `文化[ぶんか]==についての==本[ほん]` ✓ (BUKAN `文化[ぶんか]について本[ほん]` ×)!',
   qa:[
    {speaker:'A',ja:'次[つぎ]のゼミでは、何[なに]==について==発表[はっぴょう]する予定[よてい]ですか。',translation:'Di seminar berikutnya, kamu berencana presentasi tentang apa?'},
    {speaker:'B',ja:'地方[ちほう]の観光[かんこう]==について==調[しら]べたことを発表[はっぴょう]します。',translation:'Saya akan mempresentasikan hal yang sudah saya teliti mengenai pariwisata daerah.'},
   ],
  },
  examples:{
   heading:'Tulang punggung presentasi kelas, rapat kantor, menulis laporan, dan mengajukan pertanyaan terarah.',
   lead:'Untuk menanyakan “Apakah ada pertanyaan mengenai hal ini?” secara sopan, gunakan: **この件[けん]**==について==**、何[なに]かご質問[しつもん]はありますか** (atau `この件[けん]==についての==ご質問[しつもん]`)!',
   sentence:{
    label:'Kalimat · Menerangkan nomina memakai についての',
    ja:'図書館[としょかん]で、日本[にほん]の歴史[れきし]==についての==本[ほん]を借[か]りました。',
    translation:'Di perpustakaan saya meminjam buku mengenai sejarah Jepang.',
    note:'Karena menerangkan nomina 本[ほん], wajib memakai についての (bukan について本[ほん]!).',
   },
   dialogue:{
    label:'Percakapan · Mengajak rekan berdiskusi soal proyek',
    turns:[
     {speaker:'A',ja:'ちょっと今[いま]、お時間[じかん]ありますか。来月[らいげつ]のイベント==について==相談[そうだん]したいんですが。',translation:'Ada waktu sebentar sekarang? Saya ingin berkonsultasi mengenai acara bulan depan.'},
     {speaker:'B',ja:'いいですよ！会場[かいじょう]の予約[よやく]==について==ですね。話[はな]しましょう。',translation:'Boleh dong! Mengenai pemesanan tempatnya ya. Yuk kita bahas.'},
    ],
    note:'〜について相談[そうだん]する (“berkonsultasi tentang…”) sangat alami di sekolah dan kantor.',
   },
   reading:{
    label:'Bacaan singkat · Tugas menulis esai di kelas bahasa Jepang',
    ja:'今週[こんしゅう]の宿題[しゅくだい]は、自分[じぶん]の国[くに]の伝統[でんとう]行事[ぎょうじ]==について==作文[さくぶん]を書[か]くことです。私[わたし]は家族[かぞく]が集[あつ]まるお祭[まつ]り==について==書[か]くことにしました。資料[しりょう]を集[あつ]めるために、そのお祭[まつ]り==についての==記事[きじ]をインターネットで読[よ]んでいます。',
    translation:'PR minggu ini adalah menulis karangan tentang acara tradisional negara sendiri. Saya memutuskan menulis tentang festival tempat keluarga berkumpul. Untuk mengumpulkan bahan, saya sedang membaca artikel mengenai festival tersebut di internet.',
    note:'Memadukan について (di depan verba 書[か]く) dan についての (di depan nomina 記事[きじ]) dengan mulus.',
   },
   comparison:{
    heading:'Perbandingan · 〜について (+ Verba) vs 〜についての (+ Nomina)',
    columns:[
     {label:'N＋について＋V',tone:'mint'},
     {label:'N＋についての＋N2',tone:'sky'},
    ],
    rows:[
     {aspect:'Kata sesudahnya',cells:['**Verba** (`話[はな]す`, `書[か]く`, `調[しら]べる`, `質問[しつもん]する`)','**Nomina** (`本[ほん]`, `レポート`, `記事[きじ]`, `質問[しつもん]`)']},
     {aspect:'Contoh',ja:true,cells:['環境[かんきょう]==について==考[かんが]えます。','環境[かんきょう]==についての==レポートを書[か]きます。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Tempelkan について langsung ke nomina—jangan sisipkan を atau の sebelum に!',
     wrong:'新[あたら]しいルールをについて説明[せつめい]します。',
     right:'新[あたら]しいルール==について==説明[せつめい]します。',
     reason:'`について` menempel langsung pada nomina topik (`ルールについて`), tanpa partikel `を` atau `の` sebelumnya!',
    },
    {
     kind:'boundary',
     badge:'Wajib tambahkan の (についての) ketika menerangkan nomina di belakangnya!',
     wrong:'日本[にほん]のアニメについて本[ほん]を読[よ]みました。',
     right:'日本[にほん]のアニメ==についての==本[ほん]を読[よ]みました。',
     reason:'Di depan nomina (`本[ほん]`, `質問[しつもん]`, `レポート`), wajib memakai **についての**!',
    },
   ],
  },
  writing:{
   heading:'Tulis 2 kalimat memakai 〜について (di depan verba) dan 〜についての (di depan nomina) tentang topik yang sedang kamu pelajari atau minati!',
   prompt:'Tulis 1–2 kalimat memakai Nについて + V dan/atau Nについての + N2.',
   starter:'（topik）==について==（調[しら]べています / 話[はな]します）。／（topik）==についての==（本[ほん] / 質問[しつもん]）…',
   aids:[
    {ja:'〜について話[はな]します',meaning:'berbicara tentang…'},
    {ja:'〜について調[しら]べています',meaning:'sedang meneliti tentang…'},
    {ja:'〜について相談[そうだん]します',meaning:'berkonsultasi tentang…'},
    {ja:'〜についての本[ほん]',meaning:'buku mengenai…'},
    {ja:'〜についての質問[しつもん]',meaning:'pertanyaan mengenai…'},
   ],
   placeholder:'Tulis kalimat topik pembahasan dengan 〜について di sini…',
   rubric:[
    'Menempelkan について langsung pada nomina tanpa を/の sebelumnya.',
    'Menambahkan の (についての) saat menerangkan nomina di belakangnya.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Di depan verba',value:'N (langsung!) + ==について== + 話[はな]す / 書[か]く / 調[しら]べる',isJa:true},
    {key:'Di depan nomina',value:'N + ==についての== + 本[ほん] / 質問[しつもん] / レポート',isJa:true},
    {key:'Jangan salah!',value:'`ルールをについて` × · `アニメについて本[ほん]` ×',isJa:true},
    {key:'Trio N4',value:'==について== (topik) · によると (sumber) · によって (pencipta/beda)'},
   ],
   exceptionTitle:'Tanpa partikel sebelum に, wajib の sebelum nomina!',
   exceptionBody:'Selalu `Nについて + V` dan `Nについての + N2`—jangan tertukar dengan `〜によると` (sumber informasi, G138)!',
   reminder:{ja:'日本[にほん]の文化[ぶんか]==について==もっと知[し]りたいです。',translation:'Saya ingin tahu lebih banyak tentang budaya Jepang.'},
   relatedTitle:'Keluarga partikel informasi N4',
   related:[
    {ja:'〜によると',meaning:'menurut sumber informasi (G138)'},
    {ja:'〜によってVられる',meaning:'pencipta / pelaku karya (G116)'},
    {ja:'〜ということ',meaning:'mengemas fakta/makna (G112)'},
   ],
  },
  practiceLead:'Tempelkan について langsung ke nomina topik (tanpa を/の sebelumnya), gunakan についての saat menerangkan nomina, dan bedakan dari によると dan によって.',
 },

 G138:{
  id:'G138',
  strandLabel:'Informasi & Struktur Kalimat · Mengutip Sumber Informasi (によると)',
  meaning:{
   heading:'Mengutip sumber informasi luar secara jelas seperti berita, survei, atau ramalan.',
   lead:'“**Menurut ramalan cuaca**, katanya besok akan turun salju”, atau “**Menurut cerita guru**, ujian minggu depan fokus pada bacaan”! Untuk menyebut sumber informasi secara objektif dan tepercaya, pasang ==N + によると== di depan lalu biasanya tutup dengan penanda kabar seperti **〜そうだ**, **〜らしい**, atau fakta/angka dari survei!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Sumber informasi luar (N langsung!)',
    leftJa:'天気予報[てんきよほう]',
    leftSub:'Ramalan cuaca (BUKAN 私[わたし]!)',
    bridgeJa:'==によると==',
    bridgeLabel:'“menurut …”',
    rightLabel:'Isi kabar (sering + 〜そうだ / 〜らしい)',
    rightJa:'明日[あした]は雨[あめ]だそうです。',
    rightSub:'Katanya besok hujan.',
   },
   breakdownTitle:'Bedah peran · N sumber (langsung!) + によると + isi informasi (〜そうだ)',
   tokens:[
    {ja:'天気予報[てんきよほう]',role:'Sumber luar (tanpa を/の!)',literal:'ramalan cuaca'},
    {ja:'==によると==、',role:'Pengutip sumber',literal:'menurut',focus:true},
    {ja:'明日[あした]は雨[あめ]だそうです',role:'Kabar yang diteruskan (+ だそうだ!)',literal:'katanya besok hujan'},
   ],
   contextSignals:['天気予報[てんきよほう]によると〜そうだ','ニュースによると〜らしい','〜の話[はなし]によると (sumber orang!)','JANGAN 私[わたし]によると!'],
  },
  formation:{
   heading:'Tempelkan によると langsung pada nomina sumber, lalu padukan dengan penanda kabar.',
   lead:'Tiga rahasia rapi memakai ==〜によると==: **(1)** Tempelkan langsung pada nomina sumber tanpa `を` atau `の` (`ニュース==によると==`, `調査[ちょうさ]==によると==`); **(2)** Bila sumbernya **orang tertentu**, jauh lebih alami memakai ==Nの話[はなし]によると== (`先生[せんせい]の話[はなし]==によると==`, `友達[ともだち]の話[はなし]==によると==`); **(3)** Di ujung kalimat, saat memakai penanda kabar **〜そうだ** (G073) setelah nomina/な-adj, **jangan lupa **==だ== (`雨[あめ]==だそうです==`, bukan `雨[あめ]そうです` ×)!',
   chainTitle:'N sumber（orang → Nの話）+ によると + …（〜そうだ / 〜らしい / fakta survei）',
   chainKind:'formula',
   steps:[
    {form:'Sumber media/dokumen: 天気予報[てんきよほう] · 新聞[しんぶん] · 調査[ちょうさ]',label:'Tempel langsung + によると'},
    {form:'Sumber orang: 先生[せんせい]の話[はなし] · 田中[たなか]さんのメール',label:'Lebih alami memakai 〜の話[はなし] / メール!'},
    {form:'==＋ によると、〜そうだ / 〜らしい==',label:'Mengutip info dari pihak luar',focus:true},
   ],
   tables:[
    {
     heading:'Tiga pasangan paling alami untuk 〜によると di JLPT N4',
     headers:['Jenis sumber','Contoh kalimat','Akhiran pasangan'],
     rows:[
      {
       cells:['Ramalan / Berita','==天気予報[てんきよほう]によると==、午後[ごご]から雨[あめ]==だそうです==。','**〜そうだ** (ingat `雨[あめ]だそうだ`!)'],
       jaCols:[1],
       badge:{text:'〜そうだ',tone:'mint'},
      },
      {
       cells:['Cerita orang lain','==先生[せんせい]の話[はなし]によると==、来月[らいげつ]新[あたら]しい先生[せんせい]が来[く]る==らしいです==。','**〜らしい** (atau `〜そうだ` / `〜とのことだ`)'],
       jaCols:[1],
       badge:{text:'Nの話[はなし]によると',tone:'sky'},
      },
      {
       cells:['Survei / Data statistik','==最近[さいきん]の調査[ちょうさ]によると==、参加者[さんかしゃ]の七割[ななわり]が満足[まんぞく]しています。','**Pernyataan fakta/angka langsung** (lazim untuk survei!).'],
       jaCols:[1],
       badge:{text:'Fakta/Angka',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**JANGAN pernah mengutip dirimu sendiri dengan `私[わたし]によると`!** Karena **によると** khusus mengutip informasi dari **pihak/sumber luar**, untuk pendapat dirimu sendiri gunakan **私[わたし]の考[かんが]えでは** atau **〜と思[おも]います** (G106)!',
   qa:[
    {speaker:'A',ja:'週末[しゅうまつ]のハイキング、天気[てんき]は大丈夫[だいじょうぶ]そうですか。',translation:'Mendaki akhir pekan nanti, cuacanya kelihatannya aman nggak?'},
    {speaker:'B',ja:'今朝[けさ]の==ニュースによると==、土曜日[どようび]は一日中[いちにちじゅう]晴[は]れる==そうですよ==。',translation:'Menurut berita pagi ini, katanya hari Sabtu akan cerah seharian lho.'},
   ],
  },
  examples:{
   heading:'Sangat sering muncul di artikel berita, laporan survei, prakiraan cuaca, dan percakapan sehari-hari.',
   lead:'Perhatikan: di bacaan formal atau berita, kamu juga sering melihat pasangan `〜によると、〜とのことだ` atau `〜によると、〜と言[い]う`—semuanya menandai informasi yang bersumber dari luar!',
   sentence:{
    label:'Kalimat · Mengutip pengumuman dari situs resmi',
    ja:'市[し]のホームページ==によると==、図書館[としょかん]は来週[らいしゅう]から工事[こうじ]で休[やす]み==だそうです==。',
    translation:'Menurut situs web kota, katanya perpustakaan libur mulai minggu depan karena renovasi.',
    note:'ホームページによると (langsung tanpa を/の) + 休[やす]みだそうです (nomina + だ + そうです!).',
   },
   dialogue:{
    label:'Percakapan · Meneruskan info dari cerita teman tentang restoran baru',
    turns:[
     {speaker:'A',ja:'駅[えき]の前[まえ]にできたイタリアン、もう行[い]った？',translation:'Restoran Italia yang baru buka di depan stasiun, kamu sudah ke sana?'},
     {speaker:'B',ja:'まだなんだ。でも==友達[ともだち]の話[はなし]によると==、パスタがすごくおいしい==らしいよ==。',translation:'Belum sih. Tapi menurut cerita temanku, katanya pastanya enak banget lho.'},
    ],
    note:'友達[ともだち]の話[はなし]によると jauh lebih alami dibanding 友達[ともだち]によると!',
   },
   reading:{
    label:'Bacaan singkat · Hasil survei kebiasaan membaca pelajar',
    ja:'ある新聞社[しんぶんしゃ]の==調査[ちょうさ]によると==、最近[さいきん]は紙[かみ]の本[ほん]だけでなく、スマホで電子[でんし]書籍[しょせき]を読[よ]む人[ひと]が増[ふ]えている==そうです==。また、==アンケートによると==、通勤[つうきん]や通学[つうがく]の時間[じかん]に読書[どくしょ]をする人[ひと]が一番[いちばん]多[おお]いとのことです。',
    translation:'Menurut survei sebuah perusahaan surat kabar, katanya belakangan orang yang membaca buku elektronik lewat ponsel—tidak hanya buku cetak—semakin bertambah. Selain itu, menurut kuesioner, jumlah orang yang membaca saat perjalanan ke kantor atau sekolah adalah yang terbanyak.',
    note:'調査[ちょうさ]によると〜そうです dan アンケートによると〜とのことです menunjukkan gaya laporan objektif N4.',
   },
   comparison:{
    heading:'Perbandingan · 〜によると (Sumber info) vs 〜について (Topik) vs 〜と思[おも]う (Pendapat sendiri)',
    columns:[
     {label:'〜によると (G138)',tone:'mint'},
     {label:'〜について (G137)',tone:'sky'},
     {label:'〜と思[おも]う (G106)',tone:'sand'},
    ],
    rows:[
     {aspect:'Fungsi',cells:['Menyebut **sumber luar** (“menurut…”)','Menyebut **topik bahasan** (“tentang…”)','Menyatakan **pendapat diri sendiri**']},
     {aspect:'Contoh',ja:true,cells:['==ニュースによると==雨[あめ]だそうだ。','==ニュースについて==話[はな]します。','明日[あした]は雨[あめ]だ==と思[おも]います==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'JANGAN memakai diri sendiri sebagai sumber (私によると ×)!',
     wrong:'私[わたし]によると、このアプリはとても便利[べんり]です。',
     right:'私[わたし]は、このアプリはとても==便利[べんり]だと思[おも]います==。',
     reason:'**によると** hanya mengutip informasi dari **pihak/sumber luar**! Untuk pandanganmu sendiri, gunakan **〜と思[おも]います** atau **私[わたし]の考[かんが]えでは**.',
    },
    {
     kind:'boundary',
     badge:'Tempelkan によると langsung ke nomina & pertahankan だ pada Nだそうです!',
     wrong:'天気予報[てんきよほう]のによると、明日[あした]は雨[あめ]そうです。',
     right:'==天気予報[てんきよほう]によると==、明日[あした]は==雨[あめ]だそうです==。',
     reason:'Dua koreksi penting: **(1)** hapus `の` sebelum `によると`, dan **(2)** penanda kabar `そうだ` setelah nomina wajib memakai **だ** (`雨[あめ]だそうです`)!',
    },
   ],
  },
  writing:{
   heading:'Kutip satu kabar dari ramalan cuaca, berita, survei, atau cerita teman memakai 〜によると + 〜そうです / 〜らしいです!',
   prompt:'Tulis 1–2 kalimat memakai Nによると（atau Nの話[はなし]によると）+ 〜そうです / 〜らしいです.',
   starter:'（sumber luar）==によると==、（isi informasi）==そうです / らしいです==。',
   aids:[
    {ja:'天気予報[てんきよほう]によると',meaning:'menurut ramalan cuaca'},
    {ja:'ニュースによると',meaning:'menurut berita'},
    {ja:'先生[せんせい]の話[はなし]によると',meaning:'menurut cerita guru'},
    {ja:'調査[ちょうさ]によると',meaning:'menurut survei'},
    {ja:'〜だそうです',meaning:'katanya… (nomina/な-adj)'},
   ],
   placeholder:'Tulis kutipan sumber informasi dengan 〜によると di sini…',
   rubric:[
    'Menempelkan によると langsung pada sumber luar (atau Nの話[はなし]によると untuk orang) dan tidak memakai 私[わたし]によると.',
    'Menutup dengan bentuk kabar yang tepat (termasuk だ sebelum そうだ untuk nomina/な-adj) atau pernyataan fakta survei.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sumber media',value:'N (langsung!) + ==によると== (`天気予報[てんきよほう]によると`)',isJa:true},
    {key:'Sumber orang',value:'N + ==の話[はなし]によると== (`先生[せんせい]の話[はなし]によると`)',isJa:true},
    {key:'Pasangan akhir',value:'〜==そうだ== (`雨[あめ]だそうだ`!) · 〜==らしい== · fakta survei',isJa:true},
    {key:'Larangan!',value:'`私[わたし]によると` × → pakai ==〜と思[おも]います==!',isJa:true},
   ],
   exceptionTitle:'Hanya sumber luar & jaga だ pada Nだそうだ!',
   exceptionBody:'Jangan pakai `私[わたし]によると` dan jangan sisipkan `を/の` sebelum `によると`. Untuk nomina + kabar `そうだ`, tulis **雨[あめ]だそうです**!',
   reminder:{ja:'天気予報[てんきよほう]==によると==、明日[あした]は暖[あたた]かくなる==そうです==。',translation:'Menurut ramalan cuaca, katanya besok akan menjadi hangat.'},
   relatedTitle:'Keluarga kutipan & sumber informasi',
   related:[
    {ja:'〜について',meaning:'tentang / mengenai topik (G137)'},
    {ja:'〜そうだ (kabar)',meaning:'katanya / kabarnya (G073)'},
    {ja:'〜と言[い]われている',meaning:'dikatakan secara luas (G117)'},
   ],
  },
  practiceLead:'Tempelkan によると langsung ke nomina sumber luar (atau Nの話[はなし]によると untuk orang), hindari 私[わたし]によると, dan padukan dengan 〜そうだ/〜らしい atau data fakta.',
 },

 G139:{
  id:'G139',
  strandLabel:'Interaksi & Kesopanan · Meminta Bantuan Sopan (ていただけませんか)',
  meaning:{
   heading:'Meminta bantuan secara sangat sopan dari sudut pandang penerima kebaikan.',
   lead:'Mau meminta atasan mengecek laporan, meminta dosen menulis surat rekomendasi, atau meminta staf mengirim ulang file? Bentuk `〜てください` terasa terlalu langsung untuk orang yang lebih tinggi—ubah ke ==V-て / V-で + いただけませんか==! Karena memakai potensial negatif dari verba rendah hati **いただく** (“menerima”), kamu menempatkan diri sebagai pihak yang rendah hati memohon bantuan, memberi lawan bicara ruang luas untuk menjawab!',
   visual:{
    mode:'perspective',
    actorRole:'Pihak yang dimintai tolong ↑ (atasan / guru / klien)',
    actorJa:'先生[せんせい]・部長[ぶちょう]',
    actorSub:'Melakukan tindakan bantuan (V-て)',
    actionJa:'確認[かくにん]して==いただけませんか==',
    actionLabel:'Memohon bantuan secara rendah hati (sudut pandang penerima ↓)',
    targetRole:'Pembicara penerima bantuan ↓',
    targetJa:'私[わたし]',
    targetSub:'Menerima kebaikan dengan rendah hati (いただく)',
   },
   breakdownTitle:'Bedah peran · V-て / V-で (bantuan) + いただけませんか (mungkinkah saya terima?)',
   tokens:[
    {ja:'この書類[しょるい]を',role:'Objek bantuan',literal:'dokumen ini'},
    {ja:'確認[かくにん]し==て==',role:'Bentuk て / で (tindakan lawan)',literal:'memeriksa'},
    {ja:'==いただけませんか==',role:'Potensial negatif rendah hati',literal:'mungkinkah Anda berkenan?',focus:true},
   ],
   contextSignals:['V-て / V-で＋いただけませんか','確認[かくにん]していただけませんか','教[おし]えていただけませんか','Beda 〜てもいいですか (izin sendiri!)'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk て, lalu tambahkan いただけませんか.',
   lead:'Aturan sambungannya sangat ramah: **V-て / V-で + **==いただけませんか== (`送[おく]って==いただけませんか==`, `読[よ]んで==いただけませんか==`, `確認[かくにん]して==いただけませんか==`). Bentuk negatif tanya **いただけませんか** terasa satu tingkat lebih halus dan penuh pertimbangan dibanding **いただけますか**, sehingga menjadi standar emas di email kerja, kampus, dan saat berbicara kepada orang yang belum dikenal!',
   chainTitle:'V kamus → V-て / V-で → + いただけませんか（atau いただけますか）',
   chainKind:'transform',
   steps:[
    {form:'送[おく]る · 読[よ]む · 確認[かくにん]する · 教[おし]える',label:'Tindakan yang kamu harapkan dari lawan bicara'},
    {form:'送[おく]って · 読[よ]んで · 確認[かくにん]して · 教[おし]えて',label:'Ubah ke bentuk て / で'},
    {form:'==送[おく]っていただけませんか · 確認[かくにん]していただけませんか==',label:'Permintaan bantuan super sopan!',focus:true},
   ],
   tables:[
    {
     heading:'Tangga kesopanan meminta bantuan di bahasa Jepang (harian → resmi)',
     headers:['Tingkat','Pola','Cocok untuk'],
     rows:[
      {
       cells:['1. Akrab / Teman','〜て==くれる？== / 〜て==もらえる？==','Teman dekat, keluarga.'],
       jaCols:[1],
      },
      {
       cells:['2. Sopan standar','〜て==もらえますか== / ==もらえませんか==','Rekan kerja sebaya, kenalan.'],
       jaCols:[1],
       badge:{text:'Sopan harian',tone:'sky'},
      },
      {
       cells:['3. Sangat sopan (G139)','〜て==いただけますか== / ==いただけませんか==','**Atasan, guru, klien, orang asing, email kerja!**'],
       jaCols:[1],
       badge:{text:'Standar bisnis!',tone:'mint'},
      },
      {
       cells:['4. Ultra halus','〜て==いただけないでしょうか==','Permintaan berat kepada pimpinan/klien penting.'],
       jaCols:[1],
       badge:{text:'Paling halus',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Jangan tertukar arah tindakan!** **(1)** `確認[かくにん]していただけませんか` = meminta **LAWAN BICARA** memeriksa; untuk meminta izin agar **KAMU** sendiri melakukan sesuatu, gunakan **〜てもいいですか** atau **〜させていただけますか** (G125)! **(2)** Bandingkan juga dengan **〜てくださいませんか** (G140): sama-sama super sopan, tapi `いただけませんか` bersudut pandang **saya menerima (`いただく`)**, sedangkan `くださいませんか` bersudut pandang **Anda berkenan memberi (`くださる`)**!',
   qa:[
    {speaker:'A',ja:'お忙[いそが]しいところすみませんが、このレポートを少[すこ]し==見[み]ていただけませんか==。',translation:'Maaf mengganggu di tengah kesibukan, bersediakah Anda melihat sebentar laporan ini?'},
    {speaker:'B',ja:'いいですよ。今日[きょう]の夕方[ゆうがた]までに目[め]を通[とお]しておきますね。',translation:'Boleh kok. Akan saya baca terlebih dulu paling lambat sore ini ya.'},
   ],
  },
  examples:{
   heading:'Salah satu kalimat paling berharga untuk hidup, kuliah, dan bekerja di Jepang—membuka hampir semua pintu dengan ramah!',
   lead:'Tips percakapan alami: awali dengan bantalan halus seperti **すみませんが…** (“Maaf…”) atau **お忙[いそが]しいところ恐縮[きょうしゅく]ですが…** (“Maaf di tengah kesibukan Anda…”) sebelum `〜ていただけませんか`!',
   sentence:{
    label:'Kalimat · Meminta pengiriman ulang file lewat email kerja',
    ja:'お手数[てすう]をおかけしますが、資料[しりょう]をもう一度[いちど]==送[おく]っていただけませんか==。',
    translation:'Maaf merepotkan, bersediakah Anda mengirimkan ulang dokumennya sekali lagi?',
    note:'送[おく]る → 送[おく]って + いただけませんか (bantuan yang diminta dari pihak lawan).',
   },
   dialogue:{
    label:'Percakapan · Meminta bantuan petugas atau orang asing mengambil foto / menjelaskan arah',
    turns:[
     {speaker:'A',ja:'すみません、この漢字[かんじ]の読[よ]み方[かた]を==教[おし]えていただけませんか==。',translation:'Permisi, bersediakah Anda memberi tahu cara baca kanji ini?'},
     {speaker:'B',ja:'はい、これは「うけつけ」と読[よ]みますよ。',translation:'Tentu, ini dibaca “uketsuke” ya.'},
    ],
    note:'教[おし]えていただけませんか terdengar sopan, ramah, dan tidak memaksa kepada siapa pun.',
   },
   reading:{
    label:'Bacaan singkat · Email mahasiswa meminta bimbingan dosen',
    ja:'佐藤[さとう]先生[せんせい]。いつもご指導[しどう]ありがとうございます。来週[らいしゅう]の発表[はっぴょう]のスライドができたので、添付[てんぷ]いたしました。お時間[じかん]のあるときに==確認[かくにん]していただけませんか==。もし直[なお]したほうがいい点[てん]があれば、アドバイスを==いただけると==うれしいです。',
    translation:'Yth. Prof. Sato. Terima kasih atas bimbingannya selama ini. Karena slide presentasi minggu depan sudah jadi, saya lampirkan bersama email ini. Apabila ada waktu luang, bersediakah Bapak/Ibu memeriksanya? Jika ada bagian yang sebaiknya diperbaiki, saya akan sangat senang menerima masukan.',
    note:'確認[かくにん]していただけませんか adalah gaya email kampus Jepang yang paling aman dan sopan.',
   },
   comparison:{
    heading:'Perbandingan · 〜ていただけませんか (Minta orang lain V) vs 〜てもいいですか (Minta izin saya V)',
    columns:[
     {label:'〜ていただけませんか (G139)',tone:'mint'},
     {label:'〜てもいいですか (Izin)',tone:'sky'},
    ],
    rows:[
     {aspect:'Siapa yang melakukan V?',cells:['**Lawan bicara** (kamu meminta bantuannya)','**Pembicara sendiri** (kamu meminta izin)']},
     {aspect:'Contoh',ja:true,cells:['窓[まど]を==開[あ]けていただけませんか==。(Tolong Anda buka)','窓[まど]を==開[あ]けてもいいですか==。(Boleh saya buka?)']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Ubah verba ke bentuk て/で yang tepat sebelum いただけませんか!',
     wrong:'明日[あした]までにメールを送[おく]るいただけませんか。',
     right:'明日[あした]までにメールを==送[おく]っていただけませんか==。',
     reason:'Sebelum **いただけませんか**, verba wajib berbentuk **て / で** (`送[おく]って`, `読[よ]んで`, `確認[かくにん]して`), bukan bentuk kamus!',
    },
    {
     kind:'boundary',
     badge:'Gunakan 〜てもいいですか (atau 〜させていただけますか) untuk meminta izin melakukan sendiri!',
     wrong:'ここで写真[しゃしん]を撮[と]っていただけませんか。（padahal kamu sendiri yang mau memotret!）',
     right:'ここで写真[しゃしん]を==撮[と]ってもいいですか==。',
     reason:'`撮[と]っていただけませんか` berarti kamu meminta **lawan bicara** yang memotretkanmu! Kalau kamu sendiri yang mau memotret, pakai **撮[と]ってもいいですか** (atau `撮[と]らせていただけますか`).',
    },
   ],
  },
  writing:{
   heading:'Tulis 1–2 permintaan bantuan super sopan kepada guru, atasan, atau orang yang baru dikenal memakai 〜ていただけませんか!',
   prompt:'Tulis 1–2 kalimat memakai （bantalan sopan）+ V-て / V-で + いただけませんか.',
   starter:'すみませんが、（objek）を（V-て / V-で）==いただけませんか==。',
   aids:[
    {ja:'確認[かくにん]していただけませんか',meaning:'bersediakah memeriksa?'},
    {ja:'教[おし]えていただけませんか',meaning:'bersediakah memberi tahu?'},
    {ja:'送[おく]っていただけませんか',meaning:'bersediakah mengirimkan?'},
    {ja:'見[み]ていただけませんか',meaning:'bersediakah melihat?'},
    {ja:'手伝[てつだ]っていただけませんか',meaning:'bersediakah membantu?'},
   ],
   placeholder:'Tulis permintaan bantuan sopan 〜ていただけませんか di sini…',
   rubric:[
    'Mengubah verba dengan tepat ke bentuk て/で sebelum いただけませんか.',
    'Digunakan untuk meminta lawan bicara melakukan bantuan (bukan izin aksi diri sendiri).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola utama',value:'V-て / V-で + ==いただけませんか== (sangat sopan!)',isJa:true},
    {key:'Variasi',value:'V-て + ==いただけますか== · ==いただけないでしょうか==',isJa:true},
    {key:'Sudut pandang',value:'**いただく** = sudut pandang saya menerima dengan rendah hati ↓'},
    {key:'Beda izin',value:'Minta izin aksi sendiri → ==〜てもいいですか / させていただけますか=='},
   ],
   exceptionTitle:'Cek bentuk て/で & siapa yang melakukan V!',
   exceptionBody:'`送[おく]っていただけませんか` = Anda yang mengirim untuk saya. Untuk izin kamu sendiri bertindak, pakai `〜てもいいですか` atau `〜させていただけますか`!',
   reminder:{ja:'すみませんが、もう一度[いちど]==説明[せつめい]していただけませんか==。',translation:'Maaf, bersediakah Anda menjelaskannya sekali lagi?'},
   relatedTitle:'Keluarga permintaan bantuan sopan',
   related:[
    {ja:'〜てくださいませんか',meaning:'permohonan hormat (pemberi · G140)'},
    {ja:'〜させていただく',meaning:'izin rendah hati aksi sendiri (G125)'},
    {ja:'お／ご〜ください',meaning:'panduan/permintaan hormat (G129)'},
   ],
  },
  practiceLead:'Gunakan V-て/V-で + いただけませんか untuk meminta bantuan secara sangat sopan dari sudut pandang penerima (いただく), dan bedakan dari pola meminta izin bertindak sendiri.',
 },

 G140:{
  id:'G140',
  strandLabel:'Interaksi & Kesopanan · Memohon Bantuan Hormat (てくださいませんか)',
  meaning:{
   heading:'Memohon bantuan secara hormat dan lembut dari sudut pandang kesediaan pemberi.',
   lead:'Pelajaran penutup JLPT N4—dan pasangan emas langsung dari G139 (`〜ていただけませんか`)! Menggabungkan `V-て` dengan bentuk tanya negatif dari verba hormat **くださる** (`くれる` versi hormat, G130): ==V-て / V-で + くださいませんか==! Karena menghormati kesediaan lawan bicara dalam bentuk pertanyaan lembut, rasanya jauh lebih hangat dan tidak memaksa dibanding `〜てください`!',
   visual:{
    mode:'perspective',
    actorRole:'Pemberi bantuan dihormati ↑ (くださる)',
    actorJa:'先生[せんせい]・あなた',
    actorSub:'Sudut pandang kesediaan pemberi bantuan',
    actionJa:'少[すこ]し==見[み]てくださいませんか==',
    actionLabel:'Pertanyaan hormat (V-て + くださいませんか)',
    targetRole:'Pembicara penerima bantuan',
    targetJa:'私[わたし]',
    targetSub:'Memohon dengan lembut tanpa memaksa',
   },
   breakdownTitle:'Bedah peran · V-て / V-で + くださいません + か (WAJIB pakai か!)',
   tokens:[
    {ja:'ここに名前[なまえ]を',role:'Objek permintaan',literal:'nama di sini'},
    {ja:'書[か]い==て==',role:'WAJIB bentuk て / で',literal:'menulis'},
    {ja:'==くださいませんか==',role:'Tanya negatif hormat (くださる + か!)',literal:'sudikah Anda berkenan?',focus:true},
   ],
   contextSignals:['V-て / V-で＋くださいませんか','WAJIB tutup dengan か!','くださる (sudut pandang pemberi ↑)','vs いただけませんか (penerima ↓)'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk て, lalu tambahkan くださいませんか.',
   lead:'Dari `くださる` (G130: `くださいます` → negatif `くださいません` + tanya `か`), kita mendapat ==V-て / V-で + くださいませんか== (`見[み]て==くださいませんか==`, `書[か]いて==くださいませんか==`, `読[よ]んで==くださいませんか==`)! Awas satu jebakan penting: **WAJIB menyertakan partikel tanya **==か==! Tanpa `か`, `〜てくださいません` berubah total menjadi pernyataan sedih/mengeluh bahwa “beliau **tidak mau** membantu saya”!',
   chainTitle:'V kamus → V-て / V-で → + くださいません + か (WAJIB か!)',
   chainKind:'transform',
   steps:[
    {form:'見[み]る · 書[か]く · 教[おし]える · 手伝[てつだ]う',label:'Tindakan bantuan yang dimohon'},
    {form:'見[み]て · 書[か]いて · 教[おし]えて · 手伝[てつだ]って',label:'WAJIB bentuk て / で (bukan kamus / ます-stem!)'},
    {form:'==見[み]てくださいませんか · 書[か]いてくださいませんか==',label:'“Sudikah Anda berkenan …?”',focus:true},
   ],
   tables:[
    {
     heading:'Peta perbandingan akhir N4 · 〜てくださいませんか (G140) vs 〜ていただけませんか (G139) vs 〜てください',
     headers:['Pola','Sudut pandang & Nuansa','Kapan dipakai?'],
     rows:[
      {
       cells:['==〜てくださいませんか== (G140)','**くださる ↑** (kesediaan pemberi) · Lembut & hormat','Memohon guru, senior, rekan, atau orang yang dihormati dengan hangat.'],
       jaCols:[0],
       badge:{text:'Pemberi ↑',tone:'mint'},
      },
      {
       cells:['==〜ていただけませんか== (G139)','**いただく ↓** (kerendahan penerima) · Sedikit lebih rendah hati/resmi','Sangat sering di email bisnis, klien, dan permohonan resmi.'],
       jaCols:[0],
       badge:{text:'Penerima ↓',tone:'sky'},
      },
      {
       cells:['〜てください (N5)','Perintah / instruksi langsung (bukan pertanyaan)','Instruksi kelas, formulir, atau permintaan ringan—hindari untuk memohon favor berat ke atasan!'],
       jaCols:[0],
       badge:{text:'Langsung',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Beda satu huruf: `〜てくださいませんか` vs `〜てくださいません`!** Dengan **か** di belakang, itu adalah **permohonan hormat** (“Sudikah Anda membantu?”). Tanpa **か** (`先生[せんせい]は教[おし]えてくださいません`), kalimat itu menjadi **pernyataan negatif** (“Guru tidak mau mengajari saya”)! Selalu pastikan `か` hadir saat meminta bantuan!',
   qa:[
    {speaker:'A',ja:'すみません、荷物[にもつ]が多[おお]いので、ドアを==開[あ]けてくださいませんか==。',translation:'Permisi, karena barang bawaan saya banyak, sudikah Anda membukakan pintu?'},
    {speaker:'B',ja:'はい、もちろんです！どうぞお通[とお]りください。',translation:'Ya, tentu saja! Silakan lewat.'},
   ],
  },
  examples:{
   heading:'Sempurna untuk memohon bantuan secara hormat namun tetap hangat—dari kelas, acara komunitas, hingga tempat kerja.',
   lead:'Perhatikan: seperti `お〜ください` (G129) yang memakai akar ます, jangan sampai tertukar bentuk! **お〜ください** = akar ます (`お書[か]きください`), sedangkan **〜てくださいませんか** wajib memakai **bentuk て** (`書[か]いてくださいませんか`)!',
   sentence:{
    label:'Kalimat · Memohon guru memeriksa tulisan dengan hormat',
    ja:'先生[せんせい]、この作文[さくぶん]の表現[ひょうげん]を少[すこ]し==見[み]てくださいませんか==。',
    translation:'Pak/Bu Guru, sudikah Anda melihat sebentar ungkapan dalam karangan ini?',
    note:'見[み]る → 見[み]て + くださいませんか menghormati kesediaan guru dengan lembut.',
   },
   dialogue:{
    label:'Percakapan · Memohon tamu mengisi daftar hadir atau kuesioner',
    turns:[
     {speaker:'A',ja:'お時間[じかん]がございましたら、こちらのアンケートに==答[こた]えてくださいませんか==。',translation:'Apabila Anda berkenan meluangkan waktu, sudikah Anda mengisi kuesioner ini?'},
     {speaker:'B',ja:'はい、いいですよ。ペンをお借[か]りできますか。',translation:'Ya, boleh saja. Boleh saya pinjam pulpen?'},
    ],
    note:'お時間[じかん]がございましたら + 答[こた]えてくださいませんか terasa sangat halus dan menghargai waktu tamu.',
   },
   reading:{
    label:'Bacaan singkat · Pesan ucapan terima kasih & permohonan di akhir kelas N4',
    ja:'一年間[いちねんかん]、日本語[にほんご]を丁寧[ていねい]に教[おし]えてくださり、ありがとうございました。おかげさまでN4の文法[ぶんぽう]を最後[さいご]まで学[まな]び終[お]えました。これからも勉強[べんきょう]を続[つづ]けますので、分[わ]からないことがあったときは、また==相談[そうだん]に乗[の]ってくださいませんか==。',
    translation:'Terima kasih telah mengajarkan bahasa Jepang dengan penuh ketelatenan selama satu tahun. Berkat Anda saya berhasil menuntaskan tata bahasa N4 sampai akhir. Karena saya akan terus belajar ke depannya, apabila ada hal yang belum saya pahami, sudikah Anda kembali menerima konsultasi saya?',
    note:'相談[そうだん]に乗[の]ってくださいませんか menutup seluruh perjalanan N4 dengan rasa hormat yang tulus dan hangat!',
   },
   comparison:{
    heading:'Perbandingan · 〜てくださいませんか (G140) vs 〜ていただけませんか (G139)',
    columns:[
     {label:'〜てくださいませんか (G140)',tone:'mint'},
     {label:'〜ていただけませんか (G139)',tone:'sky'},
    ],
    rows:[
     {aspect:'Verba inti',cells:['**くださる** (hormat — sudut pandang pemberi ↑)','**いただく** (rendah hati — sudut pandang penerima ↓)']},
     {aspect:'Nuansa',cells:['Hormat, lembut, dan terasa **hangat/personal**','Sangat rendah hati dan sedikit **lebih formal/bisnis**']},
     {aspect:'Contoh',ja:true,cells:['こちらに名前[なまえ]を==書[か]いてくださいませんか==。','こちらに名前[なまえ]を==書[か]いていただけませんか==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Wajib bentuk て/で sebelum くださいませんか (jangan pakai kamus atau akar ます)!',
     wrong:'こちらに住所[じゅうしょ]を書[か]きくださいませんか。',
     right:'こちらに住所[じゅうしょ]を==書[か]いてくださいませんか==。',
     reason:'`お書[か]きください` memakai akar ます, TETAPI **〜てくださいませんか** wajib memakai **bentuk て / で** (`書[か]いてくださいませんか`, `見[み]てくださいませんか`)!',
    },
    {
     kind:'boundary',
     badge:'JANGAN hilangkan partikel tanya か di akhir!',
     wrong:'すみません、もう少[すこ]しゆっくり話[はな]してくださいません。',
     right:'すみません、もう少[すこ]しゆっくり==話[はな]してくださいませんか==。',
     reason:'Tanpa **か**, `話[はな]してくださいません` bukan permintaan lagi, melainkan keluhan “Anda tidak mau berbicara pelan”! Selalu tutup dengan **か**!',
    },
   ],
  },
  writing:{
   heading:'Rayakan garis finis JLPT N4 dengan menulis 1–2 permohonan hormat memakai 〜てくださいませんか!',
   prompt:'Tulis 1–2 kalimat memakai V-て / V-で + くださいませんか (pastikan ada bentuk て dan partikel か!).',
   starter:'すみませんが、（objek）を（V-て / V-で）==くださいませんか==。',
   aids:[
    {ja:'見[み]てくださいませんか',meaning:'sudikah Anda melihat?'},
    {ja:'書[か]いてくださいませんか',meaning:'sudikah Anda menuliskan?'},
    {ja:'教[おし]えてくださいませんか',meaning:'sudikah Anda memberi tahu?'},
    {ja:'手伝[てつだ]ってくださいませんか',meaning:'sudikah Anda membantu?'},
    {ja:'もう少[すこ]しゆっくり話[はな]してくださいませんか',meaning:'sudikah Anda berbicara sedikit lebih pelan?'},
   ],
   placeholder:'Tulis permohonan hormat 〜てくださいませんか di sini…',
   rubric:[
    'Mengubah verba ke bentuk て/で (bukan kamus atau akar ます) sebelum くださいませんか.',
    'Menyertakan partikel tanya か di akhir untuk memohon kesediaan lawan bicara secara hormat.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V-て / V-で + ==くださいませんか==',isJa:true},
    {key:'Wajib か!',value:'Tanpa `か` → jadi pernyataan negatif (“tidak mau membantu”)!'},
    {key:'Sudut pandang',value:'**くださる ↑** (kesediaan pemberi) · vs **いただく ↓** (G139)'},
    {key:'Bentuk V',value:'Selalu **bentuk て/で** (`書[か]いてくださいませんか`), bukan akar ます!'},
   ],
   exceptionTitle:'Wajib V-て dan wajib tutup dengan か!',
   exceptionBody:'`書[か]きくださいませんか` × → **書[か]いてくださいませんか** ✓. Jangan lupa **か** agar tetap menjadi permohonan sopan!',
   reminder:{ja:'すみませんが、ここにもう一度[いちど]==書[か]いてくださいませんか==。',translation:'Permisi, sudikah Anda menuliskannya sekali lagi di sini?'},
   relatedTitle:'Keluarga permohonan hormat',
   related:[
    {ja:'〜ていただけませんか',meaning:'memohon bantuan (penerima · G139)'},
    {ja:'お／ご〜ください',meaning:'panduan hormat (G129)'},
    {ja:'Verba hormat khusus',meaning:'くださる · いらっしゃる (G130)'},
   ],
  },
  practiceLead:'Gunakan V-て/V-で + くださいませんか (wajib bentuk て dan partikel か!) untuk memohon bantuan secara hormat dari sudut pandang pemberi (くださる).',
 },
};
