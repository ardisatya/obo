export default {
 G027:{
  id:'G027',
  strandLabel:'Interaksi & Kesopanan · Kewajiban Resmi (なければならない)',
  meaning:{
   heading:'Menyatakan kewajiban objektif yang bersumber dari aturan atau prosedur resmi.',
   lead:'Secara harfiah, ==〜なければならない== berarti “kalau tidak dilakukan, tidak jadi beres”—gabungan dua unsur negatif ini justru membentuk makna **“wajib / harus dilakukan”**! Di antara seluruh pola keharusan N4, bentuk ini terdengar **paling formal, objektif, dan baku**—sering dipakai di aturan kantor, sekolah, formulir, dan berita.',
   beforeAfter:{
    beforeLabel:'Tindakan biasa',
    beforeText:'初日[しょにち]までに申込書[もうしこみしょ]を出[だ]します。',
    beforeIsJapanese:true,
    beforeSub:'Saya menyerahkan formulir pendaftaran sebelum hari pertama.',
    afterLabel:'Menegaskan kewajiban resmi (なければならない)',
    afterJa:'初日[しょにち]までに申込書[もうしこみしょ]を==出[だ]さなければなりません==。',
    afterSub:'Formulir pendaftaran wajib diserahkan paling lambat hari pertama.',
   },
   breakdownTitle:'Bedah peran kalimat · bentuk ない (い → ければ) + なりません',
   tokens:[
    {ja:'初日[しょにち]までに',role:'Batas waktu',literal:'paling lambat hari pertama'},
    {ja:'申込書[もうしこみしょ]を出[だ]さな',role:'Pangkal V-ない (tanpa い)',literal:'tidak menyerahkan formulir'},
    {ja:'==ければなりません==',role:'Wajib resmi',literal:'jika tidak, tak boleh',focus:true},
   ],
   contextSignals:['〜までに (paling lambat)','必[かなら]ず (pasti / wajib)','ルールで (menurut aturan)','〜なければなりません'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk ない, ganti い → ければ, lalu tambah なりません.',
   lead:'Hafalkan alurnya: **V kamus → V-ない → ganti い jadi **==ければ==** + **==なりません==. Ingat pengecualian verba tak beraturan: **する → しなければなりません** dan **来[く]る → **==来[こ]なければなりません== (dibaca ko!).',
   chainTitle:'Bentuk kamus → V-ない → V-なければなりません',
   chainKind:'transform',
   steps:[
    {form:'出[だ]す',label:'Bentuk kamus'},
    {form:'出[だ]さない',label:'Bentuk ない'},
    {form:'==出[だ]さなければなりません==',label:'い → ければ + なりません',focus:true},
   ],
   tables:[
    {
     heading:'Contoh pembentukan lintas golongan kata kerja',
     headers:['Grup','Bentuk ない','〜なければなりません','Arti'],
     rows:[
      {
       cells:['Grup 1','出[だ]さない / 行[い]かない','==出[だ]さなければなりません== / ==行[い]かなければなりません==','wajib menyerahkan / wajib pergi'],
       jaCols:[1,2],
      },
      {
       cells:['Grup 2','覚[おぼ]えない / 見[み]ない','==覚[おぼ]えなければなりません== / ==見[み]なければなりません==','wajib menghafal / wajib melihat'],
       jaCols:[1,2],
      },
      {
       cells:['Grup 3','しない / 来[こ]ない','==しなければなりません== / ==来[こ]なければなりません==','wajib melakukan / wajib datang'],
       jaCols:[1,2],
       badge:{text:'来[こ]なければ',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Walau mengandung dua kata negatif (**なければ** + **なりません**), maknanya adalah **WAJIB dilakukan**, bukan larangan! Untuk “dilarang”, pakai **〜てはいけません**; untuk “tidak wajib”, pakai **〜なくてもいいです**.',
   qa:[
    {speaker:'A',ja:'レポートはいつまでに==出[だ]さなければなりませんか==。',translation:'Laporan wajib dikumpulkan paling lambat kapan?'},
    {speaker:'B',ja:'金曜日[きんようび]の五時[ごじ]までに==出[だ]さなければなりません==。',translation:'Wajib dikumpulkan paling lambat hari Jumat pukul lima.'},
   ],
  },
  examples:{
   heading:'Pilihan paling rapi untuk pengumuman resmi, aturan organisasi, dan tulisan formal.',
   lead:'Perhatikan bahwa **〜なければならない** lebih menyoroti **kewajiban yang datang dari aturan atau tanggung jawab objektif**, bukan sekadar perasaan pribadi.',
   sentence:{
    label:'Kalimat · Prosedur pendaftaran sukarelawan',
    ja:'ボランティアは初日[しょにち]までに申込書[もうしこみしょ]を==出[だ]さなければなりません==。',
    translation:'Sukarelawan wajib menyerahkan formulir pendaftaran paling lambat hari pertama.',
    note:'出[だ]す → 出[だ]さない → 出[だ]さなければなりません.',
   },
   dialogue:{
    label:'Percakapan · Penjelasan staf administrasi',
    turns:[
     {speaker:'A',ja:'ビザの更新[こうしん]には何[なに]が必要[ひつよう]ですか。',translation:'Untuk perpanjangan visa perlu apa saja?'},
     {speaker:'B',ja:'パスポートと写真[しゃしん]を==持[も]って来[こ]なければなりません==。',translation:'Anda wajib membawa paspor dan pasfoto.'},
    ],
    note:'持[も]って来[く]る → 持[も]って来[こ]ない → 持[も]って来[こ]なければなりません (bacaan こ!).',
   },
   reading:{
    label:'Bacaan singkat · Tata tertib ujian JLPT',
    ja:'試験[しけん]の当日[とうじつ]は、開始[かいし]の三十分前[さんじゅっぷんまえ]までに会場[かいじょう]に==着[つ]かなければなりません==。また、教室[きょうしつ]に入[はい]る前[まえ]に、スマートフォンなどの電源[でんげん]を==切[き]らなければなりません==。受験票[じゅけんひょう]を忘[わす]れないように気[き]をつけましょう。',
    translation:'Pada hari ujian, peserta wajib tiba di lokasi paling lambat tiga puluh menit sebelum mulai. Selain itu, sebelum masuk ruang kelas, ponsel dan perangkat lain wajib dimatikan. Mari berhati-hati agar tidak lupa kartu ujian.',
    note:'Dalam tata tertib tertulis, 〜なければなりません memberikan nada resmi dan tegas.',
   },
   comparison:{
    heading:'Peta Pilih Cepat · 3 Tingkat Keharusan JLPT N4',
    columns:[
     {label:'〜なければならない',tone:'mint'},
     {label:'〜なければいけない',tone:'sky'},
     {label:'〜なくてはいけない',tone:'sand'},
    ],
    rows:[
     {aspect:'Kadar formalitas',cells:['**Paling resmi / baku** (aturan, tulisan)','**Sopan harian / kerja** (netral)','**Lisan / personal** (percakapan alami)']},
     {aspect:'Bentuk santai singkat',cells:['〜なきゃ (jarang di tulisan)','〜なきゃ (sangat umum)','〜なくちゃ (akrab)']},
     {aspect:'Contoh',ja:true,cells:['規則[きそく]を==守[まも]らなければならない==。','そろそろ==帰[かえ]らなければいけません==。','今日[きょう]中[じゅう]に==出[だ]さなくてはいけません==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Harus dari bentuk ない, bukan kamus',
     wrong:'明日[あした]までにこの書類[しょるい]を出[だ]すなければなりません。',
     right:'明日[あした]までにこの書類[しょるい]を==出[だ]さなければなりません==。',
     reason:'Pangkal sebelum なければ selalu berasal dari **bentuk ない** (出[だ]さない → 出[だ]さなければ), bukan bentuk kamus 出[だ]す.',
    },
    {
     kind:'boundary',
     badge:'Wajib (なければならない) ≠ tidak wajib (なくてもいい)',
     wrong:'入場[にゅうじょう]は無料[むりょう]ですから、お金[かね]を払[はら]わなければなりません。',
     right:'入場[にゅうじょう]は無料[むりょう]ですから、お金[かね]を==払[はら]わなくてもいいです==。',
     reason:'Karena gratis, tidak perlu membayar—pakailah **〜なくてもいいです**. なければなりません berarti wajib membayar.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu aturan wajib di sekolah, kampus, atau tempat kerjamu.',
   prompt:'Tulis 1–2 kalimat memakai V-なければなりません tentang tenggat, pendaftaran, atau aturan resmi.',
   starter:'（waktu / tempat）は、（objek）を（V-ない tanpa い）==なければなりません==。',
   aids:[
    {ja:'〜までに',meaning:'paling lambat'},
    {ja:'出[だ]さなければなりません',meaning:'wajib menyerahkan'},
    {ja:'守[まも]らなければなりません',meaning:'wajib mematuhi'},
    {ja:'持[も]って来[こ]なければなりません',meaning:'wajib membawa'},
   ],
   placeholder:'Tulis aturan wajibmu di sini…',
   rubric:[
    'Membentuk pangkal dari bentuk ない (tanpa い) + ければなりません.',
    'Menyatakan kewajiban yang memang harus dilakukan, bukan larangan atau hal opsional.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V-ない (い→==ければ==) + ==なりません==',isJa:true},
    {key:'Lampau',value:'〜なければ==なりませんでした==',isJa:true},
    {key:'来る',value:'==来[こ]なければなりません==',isJa:true},
    {key:'Register',value:'Resmi / Tulisan & Prosedur'},
   ],
   exceptionTitle:'Dua negatif = WAJIB!',
   exceptionBody:'Jangan terkecoh oleh なければ dan なりません: gabungan ini berarti **harus / wajib dilakukan**, bukan “tidak boleh”.',
   reminder:{ja:'約束[やくそく]の時間[じかん]は==守[まも]らなければなりません==。',translation:'Waktu janji harus ditepati.'},
   relatedTitle:'Keluarga keharusan & izin',
   related:[
    {ja:'〜なければいけない',meaning:'harus (harian)'},
    {ja:'〜なくてはいけない',meaning:'harus (lisan)'},
    {ja:'〜なくてもいい',meaning:'tidak wajib'},
    {ja:'〜てはいけない',meaning:'dilarang'},
   ],
  },
  practiceLead:'Ubah verba ke bentuk ない lalu ganti い → ければ + なりません, dan bedakan kewajiban (なければならない) dari kebebasan (なくてもいい) serta larangan (てはいけない).',
 },

 G028:{
  id:'G028',
  strandLabel:'Interaksi & Kesopanan · Keharusan Harian (なければいけない)',
  meaning:{
   heading:'Menyatakan keharusan praktis sehari-hari atau tanggung jawab pribadi.',
   lead:'Maknanya setara dengan 〜なければならない, tetapi ==〜なければいけない== (**〜なければいけません**) terasa **lebih dekat dengan percakapan sehari-hari**! Sangat alami dipakai saat kamu perlu pamit pulang (“Sudah harus pulang nih”), mengingatkan tata tertib meja kerja, atau menyebut tugas harian.',
   beforeAfter:{
    beforeLabel:'Aksi biasa',
    beforeText:'使[つか]ったはさみを棚[たな]に戻[もど]します。',
    beforeIsJapanese:true,
    beforeSub:'Saya mengembalikan gunting yang dipakai ke rak.',
    afterLabel:'Keharusan praktis (なければいけません)',
    afterJa:'使[つか]ったはさみは、すぐ棚[たな]に==戻[もど]さなければいけません==。',
    afterSub:'Gunting yang sudah dipakai harus segera dikembalikan ke rak.',
   },
   breakdownTitle:'Bedah peran kalimat · V-ない (い → ければ) + いけません',
   tokens:[
    {ja:'使[つか]ったはさみは',role:'Topik',literal:'gunting yang dipakai'},
    {ja:'すぐ棚[たな]に戻[もど]さな',role:'Pangkal V-ない (tanpa い)',literal:'tidak mengembalikan ke rak'},
    {ja:'==ければいけません==',role:'Keharusan harian',literal:'tidak boleh begitu (harus)',focus:true},
   ],
   contextSignals:['もう〜なければいけません','すぐ〜なければいけません','〜なきゃ (santai)','明日[あした]までに'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk ない, ganti い → ければ, lalu tambah いけません.',
   lead:'Dalam obrolan santai bersama teman dekat, **なければいけない** sering dipendekkan menjadi ==〜なきゃ== (`もう帰[かえ]らなきゃ！` = “Aku harus pulang nih!”). Namun untuk situasi sopan dan ujian tertulis, selalu pakai bentuk utuh **〜なければいけません**.',
   chainTitle:'V kamus → V-ない → V-なければいけません',
   chainKind:'transform',
   steps:[
    {form:'戻[もど]す / 帰[かえ]る',label:'Bentuk kamus'},
    {form:'戻[もど]さない / 帰[かえ]らない',label:'Bentuk ない'},
    {form:'==戻[もど]さなければいけません==',label:'Harus mengembalikan',focus:true},
   ],
   tables:[
    {
     heading:'Ragam pemakaian 〜なければいけない',
     headers:['Tingkat','Bentuk','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Sopan harian','V-なければ==いけません==','もう八時[はちじ]なので、そろそろ==帰[かえ]らなければいけません==。','Sudah jam delapan, jadi saya harus segera pulang.'],
       jaCols:[2],
       badge:{text:'Standar',tone:'mint'},
      },
      {
       cells:['Lampau (dulu harus)','V-なければ==いけませんでした==','昨日[きのう]は夜[よる]まで==残業[ざんぎょう]しなければいけませんでした==。','Kemarin saya harus lembur sampai malam.'],
       jaCols:[2],
      },
      {
       cells:['Santai lisan','V-==なきゃ==（いけない）','あっ、明日[あした]テストだから==勉強[べんきょう]しなきゃ==！','Aduh, besok tes jadi aku harus belajar!'],
       jaCols:[2],
       badge:{text:'Lisan akrab',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Hati-hati jebakan kembar akhiran **いけません**! **V-なければいけません** = **WAJIB** dilakukan, sedangkan **V-てはいけません** = **DILARANG** dilakukan. Selalu cek bagian depannya!',
   qa:[
    {speaker:'A',ja:'もう帰[かえ]るんですか。',translation:'Sudah mau pulang?'},
    {speaker:'B',ja:'すみません、今日[きょう]は七時[しちじ]までに家[いえ]に==帰[かえ]らなければいけません==。',translation:'Maaf, hari ini saya harus pulang ke rumah sebelum jam tujuh.'},
   ],
  },
  examples:{
   heading:'Sangat luwes untuk aturan tempat kerja, urusan harian, hingga pamit dengan sopan.',
   lead:'Perhatikan perbedaan nuansanya dengan なければならない: di sini terasa lebih hangat dan praktis dalam dialog nyata.',
   sentence:{
    label:'Kalimat · Tata tertib ruang kerja',
    ja:'使[つか]ったはさみは、すぐ棚[たな]に==戻[もど]さなければいけません==。',
    translation:'Gunting yang sudah dipakai harus segera dikembalikan ke rak.',
    note:'戻[もど]す → 戻[もど]さない → 戻[もど]さなければいけません.',
   },
   dialogue:{
    label:'Percakapan · Rekan kerja sore hari',
    turns:[
     {speaker:'A',ja:'今日[きょう]の仕事[しごと]、もう終[お]わりましたか。',translation:'Pekerjaan hari ini sudah selesai?'},
     {speaker:'B',ja:'いいえ、あと二本[にほん]メールを==返[かえ]さなければいけません==。',translation:'Belum, masih harus membalas dua email lagi.'},
    ],
    note:'返[かえ]さなければいけません menyebut tugas pribadi yang belum beres secara alami.',
   },
   reading:{
    label:'Bacaan singkat · Persiapan keberangkatan pagi',
    ja:'明日[あした]は朝[あさ]七時[しちじ]のバスに乗[の]るので、六時[ろくじ]には家[いえ]を==出[で]なければいけません==。だから、今夜[こんや]のうちに荷物[にもつ]を全部[ぜんぶ]==準備[じゅんび]しなければいけません==。寝坊[ねぼう]しないように目覚[めざ]まし時計[どけい]を二[ふた]つセットしました。',
    translation:'Karena besok naik bus jam tujuh pagi, saya harus berangkat dari rumah jam enam. Jadi, malam ini juga saya harus menyiapkan semua barang. Supaya tidak kesiangan, saya memasang dua jam weker.',
    note:'Memakai 出[で]なければいけません dan 準備[じゅんび]しなければいけません untuk rangkaian keharusan pribadi.',
   },
   comparison:{
    heading:'Perbandingan · V-なければいけません vs V-てはいけません',
    columns:[
     {label:'V-なければいけません',tone:'mint'},
     {label:'V-てはいけません',tone:'sky'},
    ],
    rows:[
     {aspect:'Arti',cells:['**Harus / wajib** dilakukan','**Dilarang / tidak boleh** dilakukan']},
     {aspect:'Bentuk depan',cells:['Pangkal **V-ない + ければ**','**V-て + は**']},
     {aspect:'Contoh',ja:true,cells:['薬[くすり]を==飲[の]まなければいけません==。','お酒[さけ]を==飲[の]んではいけません==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Verba 来る menjadi 来なければ (ko)',
     wrong:'明日[あした]は九時[くじ]までに来[く]るなければいけません。',
     right:'明日[あした]は九時[くじ]までに==来[こ]なければいけません==。',
     reason:'Bentuk ない dari 来[く]る adalah **来[こ]ない** (dibaca ko), sehingga menjadi **来[こ]なければいけません**.',
    },
    {
     kind:'boundary',
     badge:'Jangan tertukar wajib vs larangan',
     wrong:'熱[ねつ]があるので、早[はや]く寝[ね]てはいけません。',
     right:'熱[ねつ]があるので、早[はや]く==寝[ね]なければいけません==。',
     reason:'寝[ね]てはいけません berarti “dilarang tidur”! Karena sedang demam dan **harus** tidur cepat, gunakan **寝[ね]なければいけません**.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu hal yang harus kamu kerjakan hari ini atau besok.',
   prompt:'Tulis 1–2 kalimat memakai V-なければいけません beserta alasannya.',
   starter:'（alasan）ので、（V-ない tanpa い）==なければいけません==。',
   aids:[
    {ja:'帰[かえ]らなければいけません',meaning:'harus pulang'},
    {ja:'勉強[べんきょう]しなければいけません',meaning:'harus belajar'},
    {ja:'準備[じゅんび]しなければいけません',meaning:'harus menyiapkan'},
    {ja:'買[か]わなければいけません',meaning:'harus membeli'},
   ],
   placeholder:'Tulis hal yang harus kamu lakukan di sini…',
   rubric:[
    'Membentuk pangkal dari V-ない (tanpa い) + ければいけません.',
    'Tidak tertukar dengan pola larangan V-てはいけません.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sopan',value:'V-ない (い→==ければ==) + ==いけません==',isJa:true},
    {key:'Lampau',value:'〜なければ==いけませんでした==',isJa:true},
    {key:'Akrab',value:'V-==なきゃ==（いけない）',isJa:true},
    {key:'Register',value:'Lisan harian & Kerja'},
   ],
   exceptionTitle:'Cek depan いけません!',
   exceptionBody:'**なければいけません** = WAJIB dilakukan; **てはいけません** = DILARANG dilakukan. Jangan tertukar!',
   reminder:{ja:'もう遅[おそ]いので、==帰[かえ]らなければいけません==。',translation:'Karena sudah malam, saya harus pulang.'},
   relatedTitle:'Keluarga keharusan & izin',
   related:[
    {ja:'〜なければならない',meaning:'wajib (lebih resmi)'},
    {ja:'〜なくてはいけない',meaning:'harus (lisan)'},
    {ja:'〜てはいけない',meaning:'dilarang'},
   ],
  },
  practiceLead:'Ubah verba ke bentuk ない lalu ganti い → ければ + いけません, dan pastikan tidak tertukar dengan larangan V-てはいけません.',
 },

 G029:{
  id:'G029',
  strandLabel:'Interaksi & Kesopanan · Keharusan Lisan (なくてはいけない)',
  meaning:{
   heading:'Menyatakan keharusan yang terasa hangat dan personal dalam percakapan.',
   lead:'Sering mendengar ==〜なくてはいけません== (atau versi akrabnya ==〜なくちゃ==) di drama dan obrolan Jepang? Fungsinya sama-sama **“harus …”**, dengan rasa yang **lebih personal dan luwes** daripada なければならない yang kaku—seolah berkata: “Kalau hal ini dibiarkan belum selesai, nggak beres nih!”',
   beforeAfter:{
    beforeLabel:'Aksi biasa',
    beforeText:'出席者[しゅっせきしゃ]の人数[にんずう]を数[かぞ]えます。',
    beforeIsJapanese:true,
    beforeSub:'Saya menghitung jumlah peserta yang hadir.',
    afterLabel:'Keharusan lisan (なくてはいけません)',
    afterJa:'授業[じゅぎょう]の前[まえ]に、出席者[しゅっせきしゃ]の人数[にんずう]を==数[かぞ]えなくてはいけません==。',
    afterSub:'Sebelum kelas mulai, saya harus menghitung jumlah peserta yang hadir.',
   },
   breakdownTitle:'Bedah peran kalimat · V-ない (い → くて) + はいけません',
   tokens:[
    {ja:'授業[じゅぎょう]の前[まえ]に',role:'Batas waktu',literal:'sebelum kelas'},
    {ja:'人数[にんずう]を数[かぞ]えなく',role:'Pangkal V-ない (tanpa い)',literal:'tidak menghitung jumlah'},
    {ja:'==てはいけません==',role:'Keharusan lisan (くて + はいけない)',literal:'tidak boleh dibiarkan',focus:true},
   ],
   contextSignals:['〜なくてはいけません','〜なくちゃ (akrab)','〜なくてはなりません','前[まえ]に (sebelum…)'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk ない, ganti い → くて, lalu tambah はいけません.',
   lead:'Kuncinya: karena bentuk **ない** berakhiran seperti kata sifat い, bentuk sambungnya berubah **い → **==くて== (確認[かくにん]しない → 確認[かくにん]し**なくて**), bukan `しないて`! Di percakapan santai, **なくては** menyingkat menjadi ==〜なくちゃ== (`行[い]かなくちゃ` = “Aku harus pergi nih”).',
   chainTitle:'V kamus → V-ない → V-なくてはいけません',
   chainKind:'transform',
   steps:[
    {form:'確認[かくにん]する',label:'Bentuk kamus'},
    {form:'確認[かくにん]しない',label:'Bentuk ない'},
    {form:'==確認[かくにん]しなくてはいけません==',label:'い → くて + はいけません',focus:true},
   ],
   tables:[
    {
     heading:'Bentuk sopan & akrab dari 〜なくてはいけない',
     headers:['Tingkat','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Sopan lisan','V-なくて==はいけません==','出[で]かける前[まえ]に鍵[かぎ]を==閉[し]めなくてはいけません==。','Sebelum keluar harus mengunci pintu.'],
       jaCols:[2],
       badge:{text:'Sopan alami',tone:'mint'},
      },
      {
       cells:['Lampau','V-なくて==はいけませんでした==','昨日[きのう]は朝[あさ]早[はや]く==起[お]きなくてはいけませんでした==。','Kemarin saya harus bangun pagi-pagi.'],
       jaCols:[2],
      },
      {
       cells:['Santai (singkat)','V-==なくちゃ==','あっ、もうすぐ電車[でんしゃ]が来[く]る！==走[はし]らなくちゃ==！','Aduh, keretanya bentar lagi datang! Harus lari nih!'],
       jaCols:[2],
       badge:{text:'Akrab lisan',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Perhatikan satu huruf pembeda yang membalikkan seluruh makna: **V-なくて**==は==**いけません** = **HARUS** dilakukan, sedangkan **V-なくて**==も==**いいです** = **TIDAK WAJIB** dilakukan!',
   qa:[
    {speaker:'A',ja:'今日[きょう]の夜[よる]、ご飯[はん]に行[い]きませんか。',translation:'Malam ini mau pergi makan malam bareng?'},
    {speaker:'B',ja:'ごめんなさい、明日[あした]の発表[はっぴょう]のスライドを==作[つく]らなくてはいけません==。',translation:'Maaf ya, saya harus bikin slide untuk presentasi besok.'},
   ],
  },
  examples:{
   heading:'Sangat enak didengar dalam dialog harian, pengingat ramah, dan alasan menolak ajakan.',
   lead:'Perhatikan bahwa **〜なくてはいけません** tetap sopan untuk rekan kerja, namun terasa lebih cair dibanding 〜なければなりません.',
   sentence:{
    label:'Kalimat · Tugas sebelum kelas',
    ja:'授業[じゅぎょう]が始[はじ]まる前[まえ]に、出席者[しゅっせきしゃ]の人数[にんずう]を==数[かぞ]えなくてはいけません==。',
    translation:'Sebelum kelas dimulai, saya harus menghitung jumlah peserta yang hadir.',
    note:'数[かぞ]える → 数[かぞ]えない → 数[かぞ]えなくてはいけません.',
   },
   dialogue:{
    label:'Percakapan · Sesama teman saat mengobrol',
    turns:[
     {speaker:'A',ja:'そろそろ五時[ごじ]だよ。大丈夫[だいじょうぶ]？',translation:'Sebentar lagi jam lima lho. Kamu nggak apa-apa?'},
     {speaker:'B',ja:'わあ、もうそんな時間[じかん]！アルバイトに==行[い]かなくちゃ==！',translation:'Wah, sudah jam segitu! Aku harus berangkat kerja paruh waktu nih!'},
    ],
    note:'行[い]かなくちゃ adalah singkatan super umum dari 行[い]かなくてはいけない di obrolan santai.',
   },
   reading:{
    label:'Bacaan singkat · Daftar urusan sebelum liburan',
    ja:'来週[らいしゅう]から一週間[いっしゅうかん]、旅行[りょこう]に出[で]かけます。出発[しゅっぱつ]の前[まえ]にホテルの予約[よやく]をもう一度[いちど]==確認[かくにん]しなくてはいけません==。それに、冷蔵庫[れいぞうこ]の中[なか]も==片付[かたづ]けなくてはいけません==。忘[わす]れないようにメモに書[か]いておきました。',
    translation:'Mulai minggu depan saya akan bepergian selama seminggu. Sebelum berangkat, saya harus mengecek ulang reservasi hotel. Selain itu, isi kulkas juga harus saya bereskan. Supaya tidak lupa, sudah saya tulis di catatan.',
    note:'Cocok untuk daftar pengingat tugas pribadi sebelum berangkat.',
   },
   comparison:{
    heading:'Perbandingan · V-なくてはいけません vs V-なくてもいいです',
    columns:[
     {label:'V-なくてはいけません',tone:'mint'},
     {label:'V-なくてもいいです',tone:'sky'},
    ],
    rows:[
     {aspect:'Arti',cells:['**Harus dilakukan**','**Tidak wajib / boleh tidak dilakukan**']},
     {aspect:'Partikel & akhiran',cells:['`なくて` + **`はいけません`**','`なくて` + **`もいいです`**']},
     {aspect:'Contoh',ja:true,cells:['予約[よやく]==しなくてはいけません==。','予約[よやく]==しなくてもいいです==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Ubah い → くて, jangan tulis ないて',
     wrong:'出発[しゅっぱつ]の前[まえ]にチケットを確認[かくにん]しないてはいけません。',
     right:'出発[しゅっぱつ]の前[まえ]にチケットを==確認[かくにん]しなくてはいけません==。',
     reason:'Bentuk sambung dari ない selalu **なくて** (い → くて), tidak pernah `ないて`.',
    },
    {
     kind:'boundary',
     badge:'Hindari 〜なくちゃ dalam situasi resmi',
     wrong:'部長[ぶちょう]、今日[きょう]中[じゅう]に報告書[ほうこくしょ]を出[だ]さなくちゃ。',
     right:'部長[ぶちょう]、今日[きょう]中[じゅう]に報告書[ほうこくしょ]を==出[だ]さなくてはいけません==。',
     reason:'Singkatan **〜なくちゃ** hanya untuk teman akrab atau gumaman sendiri; ke atasan selalu pakai bentuk sopan utuh.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu tugas yang harus kamu selesaikan sebelum acara atau akhir minggu ini.',
   prompt:'Tulis 1–2 kalimat memakai V-なくてはいけません (atau santai V-なくちゃ untuk dialog teman).',
   starter:'（waktu / acara）の前[まえ]に、（V-ない tanpa い）==なくてはいけません==。',
   aids:[
    {ja:'確認[かくにん]しなくてはいけません',meaning:'harus mengecek'},
    {ja:'片付[かたづ]けなくてはいけません',meaning:'harus membereskan'},
    {ja:'買[か]わなくてはいけません',meaning:'harus membeli'},
    {ja:'連絡[れんらく]しなくてはいけません',meaning:'harus menghubungi'},
   ],
   placeholder:'Tulis daftar tugas yang harus kamu bereskan di sini…',
   rubric:[
    'Mengubah akhiran い pada V-ない menjadi くて + はいけません (bukan ないて).',
    'Membedakan はいけません (wajib) dari もいいです (tidak wajib).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sopan',value:'V-ない (い→==くて==) + ==はいけません==',isJa:true},
    {key:'Lampau',value:'〜なくて==はいけませんでした==',isJa:true},
    {key:'Akrab',value:'V-==なくちゃ==',isJa:true},
    {key:'Register',value:'Lisan harian & Personal'},
   ],
   exceptionTitle:'い → くて, bukan ないて!',
   exceptionBody:'Selalu ubah **ない → なくて** (`行[い]かなくてはいけません`). Cek juga: **なくてはいけません** (wajib) vs **なくてもいいです** (tidak wajib).',
   reminder:{ja:'明日[あした]までに本[ほん]を==返[かえ]さなくてはいけません==。',translation:'Saya harus mengembalikan buku paling lambat besok.'},
   relatedTitle:'Keluarga keharusan & izin',
   related:[
    {ja:'〜なければいけない',meaning:'harus (standar)'},
    {ja:'〜なければならない',meaning:'wajib (resmi)'},
    {ja:'〜なくてもいい',meaning:'tidak wajib'},
   ],
  },
  practiceLead:'Ubah akhiran い pada bentuk ない menjadi くて + はいけません, dan bedakan keharusan (なくてはいけません) dari ketidakwajiban (なくてもいいです).',
 },

 G030:{
  id:'G030',
  strandLabel:'Interaksi & Kesopanan · Tidak Wajib (なくてもいい)',
  meaning:{
   heading:'Menyatakan suatu tindakan tidak wajib dilakukan.',
   lead:'Ini pasangan kebalikan dari “harus”! Kalau mau bilang **“Tidak perlu bawa pulpen, di meja pendaftaran sudah ada”** atau **“Besok libur jadi tidak perlu bangun pagi”**, pakai ==〜なくてもいい== (**〜なくてもいいです**). Penting: pola ini **membebaskan dari kewajiban**, **bukan melarang**—kalau tetap mau melakukannya, tetap boleh!',
   beforeAfter:{
    beforeLabel:'Wajib dilakukan (なければいけません)',
    beforeText:'家[いえ]からペンを持[も]って来[こ]なければいけません。',
    beforeIsJapanese:true,
    beforeSub:'Harus membawa pulpen dari rumah.',
    afterLabel:'Tidak wajib / opsional (なくてもいいです)',
    afterJa:'ペンは受付[うけつけ]にありますから、家[いえ]から==持[も]って来[こ]なくてもいいです==。',
    afterSub:'Pulpen ada di meja registrasi, jadi tidak perlu bawa dari rumah.',
   },
   breakdownTitle:'Bedah peran kalimat · V-ない (い → くて) + もいいです',
   tokens:[
    {ja:'ペンは受付[うけつけ]にありますから',role:'Alasan',literal:'karena pulpen ada di resepsionis'},
    {ja:'家[いえ]から持[も]って来[こ]なく',role:'Pangkal V-ない (tanpa い)',literal:'tidak membawa dari rumah'},
    {ja:'==てもいいです==',role:'Tidak masalah / opsional',literal:'meski tidak pun boleh',focus:true},
   ],
   contextSignals:['〜なくてもいいです','〜なくてもいいですか (boleh tidak…?)','〜なくても大丈夫[だいじょうぶ]です','〜なくてもよかった (dulu tak perlu)'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk ない, ganti い → くて, lalu tambah もいいです.',
   lead:'Aturan sambungnya sama persis dengan なくてはいけません: buang **い** dari V-ない lalu tambah ==くてもいいです==. Hati-hati bentuk lampaunya (“dulu tidak perlu”): ubah **いい → **==よかった== (**〜なくてもよかったです**), bukan `いいでした`!',
   chainTitle:'V kamus → V-ない → V-なくてもいいです',
   chainKind:'transform',
   steps:[
    {form:'書[か]く / 来[く]る',label:'Bentuk kamus'},
    {form:'書[か]かない / 来[こ]ない',label:'Bentuk ない'},
    {form:'==書[か]かなくてもいいです==',label:'Tidak perlu menulis',focus:true},
   ],
   tables:[
    {
     heading:'Tiga bentuk praktis 〜なくてもいい',
     headers:['Maksud','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Membebaskan kewajiban','V-なくても==いいです==','靴[くつ]は==脱[ぬ]がなくてもいいです==よ。','Sepatunya tidak perlu dilepas kok.'],
       jaCols:[2],
       badge:{text:'Paling sering',tone:'mint'},
      },
      {
       cells:['Bertanya apakah wajib','V-なくても==いいですか==','名前[なまえ]は漢字[かんじ]で==書[か]かなくてもいいですか==。','Apakah namanya boleh tidak ditulis dengan kanji?'],
       jaCols:[2],
       badge:{text:'Tanya izin',tone:'sky'},
      },
      {
       cells:['Lampau (ternyata tak perlu)','V-なくても==よかったです==','雨[あめ]が降[ふ]らなかったので、傘[かさ]を==持[も]って行[い]かなくてもよかったです==。','Karena tidak hujan, ternyata tadi tidak perlu bawa payung.'],
       jaCols:[2],
       badge:{text:'よかった!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** **〜なくてもいい** ≠ **〜てはいけない**! “Tidak perlu pakai dasi” (**ネクタイをしなくてもいいです**) artinya pakai boleh, tidak pakai juga boleh. Kalau **dilarang** pakai, barulah memakai **してはいけません**.',
   qa:[
    {speaker:'A',ja:'明日[あした]の練習[れんしゅう]、タオルを持[も]って行[い]かなければいけませんか。',translation:'Latihan besok apakah harus bawa handuk?'},
    {speaker:'B',ja:'いいえ、貸[か]してもらえるので==持[も]って行[い]かなくてもいいです==よ。',translation:'Enggak, bisa dipinjamkan jadi tidak perlu bawa kok.'},
   ],
  },
  examples:{
   heading:'Sangat ramah saat menenangkan tamu, menjelaskan keringanan aturan, atau menjawab pertanyaan “haruskah?”.',
   lead:'Perhatikan bahwa saat menjawab negatif pertanyaan **〜なければいけませんか** (“Haruskah…?”), jawaban bakunya adalah **いいえ、〜なくてもいいです**!',
   sentence:{
    label:'Kalimat · Info di meja pendaftaran',
    ja:'ペンは受付[うけつけ]にありますから、家[いえ]から==持[も]って来[こ]なくてもいいです==。',
    translation:'Pulpen tersedia di meja pendaftaran, jadi Anda tidak perlu membawanya dari rumah.',
    note:'持[も]って来[く]る → 持[も]って来[こ]ない → 持[も]って来[こ]なくてもいいです.',
   },
   dialogue:{
    label:'Percakapan · Di ruang kelas',
    turns:[
     {speaker:'A',ja:'先生[せんせい]、このプリントは今日[きょう]中[じゅう]に出[だ]さなければいけませんか。',translation:'Sensei, lembar soal ini apakah harus dikumpulkan hari ini?'},
     {speaker:'B',ja:'いいえ、今日[きょう]は==出[だ]さなくてもいいです==よ。来週[らいしゅう]で大丈夫[だいじょうぶ]です。',translation:'Tidak, hari ini tidak perlu dikumpulkan. Minggu depan saja tidak apa-apa.'},
    ],
    note:'Pasangan tanya-jawab wajib di JLPT N4: `〜なければいけませんか` → `いいえ、〜なくてもいいです`.',
   },
   reading:{
    label:'Bacaan singkat · Pengumuman pakaian acara santai',
    ja:'今度[こんど]の交流会[こうりゅうかい]はカジュアルな雰囲気[ふんいき]ですので、スーツは==着[き]て来[こ]なくてもいいです==。また、飲[の]み物[もの]はこちらで用意[ようい]しますから、何[なに]も==買[か]って来[こ]なくてもいいです==。気軽[きがる]に参加[さんか]してください。',
    translation:'Acara keakraban kali ini suasananya santai, jadi Anda tidak perlu datang memakai jas. Selain itu, minuman kami sediakan di sini, jadi tidak perlu membeli apa-apa. Silakan ikut dengan santai.',
    note:'Kedua kalimat membebaskan peserta dari kerepotan tanpa melarang jika ada yang tetap ingin membawa.',
   },
   comparison:{
    heading:'Perbandingan · 〜なくてもいい vs 〜てはいけない vs 〜なければならない',
    columns:[
     {label:'〜なくてもいい',tone:'mint'},
     {label:'〜てはいけない',tone:'sky'},
     {label:'〜なければならない',tone:'sand'},
    ],
    rows:[
     {aspect:'Status aturan',cells:['**Opsional** (tidak wajib; dilakukan tetap boleh)','**Dilarang** (sama sekali tidak boleh)','**Wajib** (harus dilakukan)']},
     {aspect:'Bentuk depan',cells:['V-ない → **`なくても`**','V-て → **`ては`**','V-ない → **`なければ`**']},
     {aspect:'Contoh',ja:true,cells:['靴[くつ]を==脱[ぬ]がなくてもいい==。','ここで写真[しゃしん]を==撮[と]ってはいけない==。','名前[なまえ]を==書[か]かなければならない==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Ubah い → くて, bukan ないても',
     wrong:'辞書[じしょ]は持[も]って来[こ]ないてもいいです。',
     right:'辞書[じしょ]は==持[も]って来[こ]なくてもいいです==。',
     reason:'Ganti akhiran い pada bentuk ない menjadi **くて** (`来[こ]なくてもいいです`), bukan `来[こ]ないてもいいです`.',
    },
    {
     kind:'boundary',
     badge:'Lampau dari いい adalah よかった',
     wrong:'昨日[きのう]は残業[ざんぎょう]しなくてもいいでした。',
     right:'昨日[きのう]は残業[ざんぎょう]==しなくてもよかったです==。',
     reason:'いい berkonjugasi dari bentuk よい, sehingga lampaunya selalu **よかったです**, bukan いいでした.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu hal yang tidak perlu dikhawatirkan atau tidak wajib dilakukan oleh temanmu.',
   prompt:'Tulis 1–2 kalimat memakai V-なくてもいいです (boleh juga pertanyaan V-なくてもいいですか).',
   starter:'（alasan）から、（V-ない tanpa い）==なくてもいいです==よ。',
   aids:[
    {ja:'持[も]って来[こ]なくてもいい',meaning:'tidak perlu bawa'},
    {ja:'急[いそ]がなくてもいい',meaning:'tidak perlu buru-buru'},
    {ja:'心配[しんぱい]しなくてもいい',meaning:'tidak perlu khawatir'},
    {ja:'払[はら]わなくてもいい',meaning:'tidak perlu bayar'},
   ],
   placeholder:'Tulis kalimat “tidak perlu …” di sini…',
   rubric:[
    'Mengubah V-ない menjadi V-なくてもいいです (bukan ないてもいい).',
    'Menyatakan pembebasan kewajiban, bukan larangan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sopan',value:'V-ない (い→==くて==) + ==もいいです==',isJa:true},
    {key:'Tanya',value:'V-なくても==いいですか==',isJa:true},
    {key:'Lampau',value:'V-なくても==よかったです==',isJa:true},
    {key:'Register',value:'Lisan & Tulisan'},
   ],
   exceptionTitle:'Tidak wajib ≠ dilarang!',
   exceptionBody:'**なくてもいい** hanya membebaskan kewajiban (kalau tetap dilakukan, boleh). Untuk larangan keras, gunakan **〜てはいけない**.',
   reminder:{ja:'明日[あした]は休[やす]みなので、早[はや]く==起[お]きなくてもいいです==。',translation:'Besok libur, jadi tidak perlu bangun pagi.'},
   relatedTitle:'Keluarga keharusan & izin',
   related:[
    {ja:'〜なければならない',meaning:'wajib dilakukan'},
    {ja:'〜てはいけない',meaning:'dilarang'},
    {ja:'〜てもかまわない',meaning:'tidak keberatan / boleh'},
   ],
  },
  practiceLead:'Ganti い pada V-ない menjadi くて + もいいです, pakai よかったです untuk lampau, dan bedakan opsional (なくてもいい) dari larangan (てはいけない).',
 },

 G031:{
  id:'G031',
  strandLabel:'Interaksi & Kesopanan · Larangan (てはいけない)',
  meaning:{
   heading:'Menyatakan larangan tegas berdasarkan aturan atau keselamatan.',
   lead:'Kebalikan langsung dari pemberian izin **〜てもいい** adalah ==〜てはいけない== (**〜てはいけません**)! Secara harfiah artinya “kalau dilakukan, tidak boleh”. Bentuk ini adalah standar sopan untuk menjelaskan **tata tertib, aturan keselamatan, maupun menolak permintaan izin** secara jelas.',
   beforeAfter:{
    beforeLabel:'Boleh dilakukan (てもいいです)',
    beforeText:'この資料室[しりょうしつ]に入[はい]ってもいいです。',
    beforeIsJapanese:true,
    beforeSub:'Boleh masuk ke ruang arsip ini.',
    afterLabel:'Dilarang tegas (てはいけません)',
    afterJa:'関係者[かんけいしゃ]以外[いがい]は、この資料室[しりょうしつ]に==入[はい]ってはいけません==。',
    afterSub:'Selain pihak berkepentingan, dilarang masuk ke ruang arsip ini.',
   },
   breakdownTitle:'Bedah peran kalimat · V-て + はいけません',
   tokens:[
    {ja:'関係者[かんけいしゃ]以外[いがい]は',role:'Siapa yang dilarang',literal:'selain staf terkait'},
    {ja:'この資料室[しりょうしつ]に入[はい]って',role:'Tindakan (V-て)',literal:'masuk ruang arsip ini'},
    {ja:'==はいけません==',role:'Larangan tegas',literal:'tidak boleh!',focus:true},
   ],
   contextSignals:['ここで〜てはいけません','〜中[ちゅう]は〜てはいけません','〜ちゃだめ (akrab)','いいえ、〜てはいけません'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk て, lalu tambahkan はいけません.',
   lead:'Hati-hati pada verba yang bentuk sambungnya berakhir **で** (`飲[の]んで`, `泳[およ]いで`, `遊[あそ]んで`): tetap pertahankan bunyi **で** menjadi ==〜ではいけません==! Di obrolan santai ke teman atau anak, **ては / では** sering menyingkat menjadi ==〜ちゃ / 〜じゃだめ== (`食[た]べちゃだめ！`).',
   chainTitle:'V kamus → V-て / V-で → + はいけません',
   chainKind:'transform',
   steps:[
    {form:'入[はい]る / 飲[の]む',label:'Bentuk kamus'},
    {form:'入[はい]って / 飲[の]んで',label:'Bentuk て / で'},
    {form:'==入[はい]ってはいけません==',label:'Dilarang masuk',focus:true},
   ],
   tables:[
    {
     heading:'Contoh larangan dengan ては vs では & ragam santai',
     headers:['Bentuk','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['V-て + ==はいけません==','図書館[としょかん]で大[おお]きな声[こえ]で==話[はな]してはいけません==。','Di perpustakaan tidak boleh bicara dengan suara keras.'],
       jaCols:[1],
       badge:{text:'Standar',tone:'mint'},
      },
      {
       cells:['V-で + ==はいけません==','この川[かわ]は深[ふか]いので、ここで==泳[およ]いではいけません==。','Sungai ini dalam, jadi tidak boleh berenang di sini.'],
       jaCols:[1],
       badge:{text:'Tetap で!',tone:'sand'},
      },
      {
       cells:['Santai (teman/anak)','まだ熱[あつ]いから==触[さわ]っちゃだめ==だよ！','Masih panas, jangan disentuh ya!'],
       jaCols:[1],
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Di hadapan tamu, pelanggan, atau atasan, **〜てはいけません** terdengar terlalu keras seperti menegur anak kecil. Untuk menolak dengan sopan di layanan publik, orang Jepang lebih memakai **ご遠慮[えんりょ]ください** (“Mohon tidak melakukan…”) atau **お控[ひか]えください**.',
   qa:[
    {speaker:'A',ja:'すみません、ここに自転車[じてんしゃ]を止[と]めてもいいですか。',translation:'Permisi, bolehkah memarkir sepeda di sini?'},
    {speaker:'B',ja:'すみません、ここは入口[いりぐち]の前[まえ]なので==止[と]めてはいけません==。あちらの駐輪場[ちゅうりんじょう]をお使[つか]いください。',translation:'Maaf, karena ini depan pintu masuk tidak boleh parkir di sini. Silakan pakai tempat parkir sepeda di sebelah sana.'},
   ],
  },
  examples:{
   heading:'Jelas dan tegas untuk aturan keselamatan, ujian, dan tata tertib umum.',
   lead:'Selalu pastikan kamu tidak tertukar antara **V-てはいけません** (dilarang) dan **V-なければいけません** (wajib).',
   sentence:{
    label:'Kalimat · Aturan ruang arsip',
    ja:'関係者[かんけいしゃ]以外[いがい]は、この資料室[しりょうしつ]に==入[はい]ってはいけません==。',
    translation:'Selain pihak terkait, dilarang masuk ke ruang arsip ini.',
    note:'入[はい]る (Grup 1) → 入[はい]って + はいけません.',
   },
   dialogue:{
    label:'Percakapan · Penjelasan pengawas ujian',
    turns:[
     {speaker:'A',ja:'テスト中[ちゅう]に電子辞書[でんしじしょ]を使[つか]ってもいいですか。',translation:'Selama ujian bolehkah memakai kamus elektronik?'},
     {speaker:'B',ja:'いいえ、テスト中[ちゅう]は辞書[じしょ]を==使[つか]ってはいけません==。',translation:'Tidak, selama ujian dilarang memakai kamus.'},
    ],
    note:'Menjawab negatif pertanyaan izin `〜てもいいですか` secara tegas memakai `いいえ、〜てはいけません`.',
   },
   reading:{
    label:'Bacaan singkat · Aturan berkendara sepeda di Jepang',
    ja:'日本[にほん]で自転車[じてんしゃ]に乗[の]るときは、大切[たいせつ]なルールがあります。まず、夜[よる]はライトをつけずに==走[はし]ってはいけません==。また、スマートフォンを見[み]ながら==運転[うんてん]してはいけません==。安全[あんぜん]のために必[かなら]ず守[まも]りましょう。',
    translation:'Saat naik sepeda di Jepang ada aturan penting. Pertama, di malam hari dilarang melaju tanpa menyalakan lampu. Selain itu, dilarang mengemudi sambil melihat ponsel. Demi keselamatan, mari selalu mematuhinya.',
    note:'走[はし]ってはいけません dan 運転[うんてん]してはいけません menjelaskan aturan lalu lintas dengan jelas.',
   },
   comparison:{
    heading:'Perbandingan · 〜てはいけません vs 〜ないでください vs V kamus + な',
    columns:[
     {label:'〜てはいけません',tone:'mint'},
     {label:'〜ないでください',tone:'sky'},
     {label:'V kamus + な',tone:'sand'},
    ],
    rows:[
     {aspect:'Nada bicara',cells:['**Larangan tegas** (aturan / keselamatan)','**Permintaan sopan** (“Tolong jangan…”)','**Larangan keras / darurat** (kasar)']},
     {aspect:'Situasi ideal',cells:['Tata tertib sekolah, ujian, aturan umum','Meminta ke rekan, teman, pengumuman ramah','Peringatan bahaya, rambu, cerita']},
     {aspect:'Contoh',ja:true,cells:['ここに==入[はい]ってはいけません==。','ここに==入[はい]らないでください==。','ここに==入[はい]るな==！']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Pertahankan bunyi で pada verba bentuk で',
     wrong:'運転[うんてん]の前[まえ]にお酒[さけ]を飲[の]んてはいけません。',
     right:'運転[うんてん]の前[まえ]にお酒[さけ]を==飲[の]んではいけません==。',
     reason:'Bentuk sambung 飲[の]む adalah **飲[の]んで** (dengan で), sehingga larangannya **飲[の]んではいけません**.',
    },
    {
     kind:'boundary',
     badge:'Tertukar larangan (ては) dengan tidak wajib (なくても)',
     wrong:'美術館[びじゅつかん]の中[なか]でフラッシュを使[つか]わなくてもいいです。',
     right:'美術館[びじゅつかん]の中[なか]でフラッシュを==使[つか]ってはいけません==。',
     reason:'Di museum, lampu kilat kamera **dilarang** (bukan opsional)—pakailah **使[つか]ってはいけません**.',
    },
   ],
  },
  writing:{
   heading:'Tulis dua aturan larangan penting di kelas, perpustakaan, atau jalan raya.',
   prompt:'Tulis 1–2 kalimat memakai V-てはいけません / V-ではいけません.',
   starter:'（tempat / waktu）では、（V-て / V-で）==はいけません==。',
   aids:[
    {ja:'入[はい]ってはいけません',meaning:'dilarang masuk'},
    {ja:'飲[の]んではいけません',meaning:'dilarang minum'},
    {ja:'写真[しゃしん]を撮[と]ってはいけません',meaning:'dilarang memotret'},
    {ja:'触[さわ]ってはいけません',meaning:'dilarang menyentuh'},
   ],
   placeholder:'Tulis aturan laranganmu di sini…',
   rubric:[
    'Menggunakan bentuk て atau で yang benar (mis. 飲[の]んでは, 泳[およ]いでは).',
    'Benar-benar menyatakan larangan, bukan kewajiban (なければいけません) atau opsional (なくてもいい).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V-て / V-で + ==はいけません==',isJa:true},
    {key:'Bentuk で',value:'飲[の]ん==では== · 泳[およ]い==では==いけません',isJa:true},
    {key:'Akrab',value:'V-==ちゃだめ== / V-==じゃだめ==',isJa:true},
    {key:'Register',value:'Aturan umum & Keselamatan'},
   ],
   exceptionTitle:'Tiga jebakan mirip!',
   exceptionBody:'**てはいけません** = dilarang · **なければいけません** = wajib · **なくてもいいです** = tidak wajib.',
   reminder:{ja:'ここで写真[しゃしん]を==撮[と]ってはいけません==。',translation:'Di sini dilarang mengambil foto.'},
   relatedTitle:'Keluarga aturan & larangan',
   related:[
    {ja:'〜てもいい',meaning:'boleh / diizinkan'},
    {ja:'〜ないでください',meaning:'tolong jangan'},
    {ja:'V kamus + な',meaning:'larangan keras'},
   ],
  },
  practiceLead:'Gunakan bentuk て/で yang tepat sebelum はいけません, dan bedakan larangan tegas (てはいけません) dari kewajiban (なければいけません) dan opsional (なくてもいい).',
 },

 G032:{
  id:'G032',
  strandLabel:'Interaksi & Kesopanan · Instruksi Tegas (なさい)',
  meaning:{
   heading:'Memberi arahan tegas dari posisi otoritas ke bawah.',
   lead:'Pernah melihat instruksi di soal ujian JLPT seperti **次[つぎ]の文[ぶん]を読[よ]みなさい** (“Bacalah kalimat berikut”) atau ibu berkata ke anaknya **早[はや]く寝[ね]なさい** (“Cepat tidur!”)? Itulah ==V-stem + なさい==! Secara tata bahasa sopan, tetapi **selalu mengalir dari atas ke bawah**—jadi **jangan pernah dipakai ke atasan, guru, atau tamu**.',
   visual:{
    mode:'perspective',
    actorRole:'Pemberi instruksi (otoritas)',
    actorJa:'先生[せんせい]・親[おや]',
    actorSub:'Guru / orang tua / lembar soal',
    actionJa:'名前[なまえ]を==書[か]きなさい==',
    actionLabel:'Arahan tegas dari atas ke bawah',
    targetRole:'Penerima arahan',
    targetJa:'生徒[せいと]・子[こ]ども',
    targetSub:'Murid / anak / peserta ujian',
   },
   breakdownTitle:'Bedah peran kalimat · V ます-stem + なさい',
   tokens:[
    {ja:'用紙[ようし]の上[うえ]に',role:'Lokasi',literal:'di atas lembar kertas'},
    {ja:'名前[なまえ]を書[か]き',role:'Akar V ます',literal:'menulis nama'},
    {ja:'==なさい==',role:'Instruksi tegas (atas→bawah)',literal:'tulislah!',focus:true},
   ],
   contextSignals:['早[はや]く〜なさい','よく聞[き]きなさい','答[こた]えなさい (soal ujian)','来[き]なさい (dari 来[き]ます)'],
  },
  formation:{
   heading:'Buang ます dari kata kerja, lalu tempelkan なさい.',
   lead:'Aturannya sangat bersih: ambil **akar bentuk ます** (書[か]きます → 書[か]き, 答[こた]えます → 答[こた]え, します → し) lalu tambah ==なさい==. Perhatikan bacaan **来[く]る**: karena akar ます-nya **来[き]ます**, bentuknya adalah ==来[き]なさい== (kinasai), bukan konasai!',
   chainTitle:'V ます → buang ます → + なさい',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'書[か]きます · 答[こた]えます · 来[き]ます'},
    {form:'Buang ます',label:'書[か]き · 答[こた]え · 来[き]'},
    {form:'==＋ なさい==',label:'書[か]きなさい · 答[こた]えなさい · 来[き]なさい',focus:true},
   ],
   tables:[
    {
     heading:'Contoh 〜なさい di sekolah, rumah, dan ujian',
     headers:['Konteks','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Lembar soal ujian','正[ただ]しい答[こた]えを一[ひと]つ==選[えら]びなさい==。','Pilihlah satu jawaban yang benar.'],
       jaCols:[1],
       badge:{text:'Ujian',tone:'mint'},
      },
      {
       cells:['Orang tua ke anak','もう十時[じゅうじ]ですよ。早[はや]く==寝[ね]なさい==。','Sudah jam sepuluh. Cepat tidur!'],
       jaCols:[1],
      },
      {
       cells:['Verba tak beraturan','こっちへ==来[き]なさい==。 / ちゃんと==しなさい==。','Kemarilah! / Lakukan dengan benar!'],
       jaCols:[1],
       badge:{text:'来[き]なさい!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** **〜なさい tidak punya bentuk negatif** (× 書[か]かなさい). Untuk melarang anak atau murid secara tegas, gunakan **〜てはいけません** atau **〜ないでください**.',
   qa:[
    {speaker:'A',ja:'お母[かあ]さん、ゲームしてもいい？',translation:'Bu, boleh main game nggak?'},
    {speaker:'B',ja:'まず宿題[しゅくだい]を==終[お]わらせなさい==。それからですよ。',translation:'Selesaikan PR-mu dulu! Baru boleh setelah itu.'},
   ],
  },
  examples:{
   heading:'Penting sekali untuk memahami instruksi soal tertulis dan dialog keluarga/kelas.',
   lead:'Meski nadanya jauh lebih halus daripada 命令形[めいれいけい], ingat bahwa **〜なさい** tetap menyiratkan posisi lebih tinggi dari lawan bicara.',
   sentence:{
    label:'Kalimat · Instruksi ujian tertulis',
    ja:'テストが始[はじ]まる前[まえ]に、用紙[ようし]の上[うえ]に名前[なまえ]を==書[か]きなさい==。',
    translation:'Sebelum ujian dimulai, tulislah namamu di bagian atas lembar soal.',
    note:'書[か]きます → 書[か]き + なさい; baku di arahan sekolah dan tes.',
   },
   dialogue:{
    label:'Percakapan · Ibu dan anak di pagi hari',
    turns:[
     {speaker:'A',ja:'いってきまーす！',translation:'Aku berangkat dulu ya!'},
     {speaker:'B',ja:'ちょっと待[ま]って！今日[きょう]は雨[あめ]が降[ふ]るから、傘[かさ]を==持[も]って行[い]きなさい==。',translation:'Tunggu sebentar! Hari ini bakal hujan, bawa payung ya!'},
    ],
    note:'Tegas tetapi penuh perhatian khas orang tua kepada anak.',
   },
   reading:{
    label:'Bacaan singkat · Petunjuk lembar latihan kelas',
    ja:'次[つぎ]の文章[ぶんしょう]をよく==読[よ]みなさい==。その後[あと]で、質問[しつもん]一[いち]から五[ご]まで==答[こた]えなさい==。分[わ]からない言葉[ことば]があっても、辞書[じしょ]は見[み]てはいけません。時間[じかん]は二十分[にじゅっぷん]です。',
    translation:'Bacalah teks berikut dengan saksama. Setelah itu, jawablah pertanyaan nomor satu sampai lima. Meskipun ada kata yang tidak diketahui, dilarang melihat kamus. Waktunya dua puluh menit.',
    note:'Untuk perintah positif memakai 読[よ]みなさい / 答[こた]えなさい; untuk larangan beralih ke 見[み]てはいけません.',
   },
   comparison:{
    heading:'Perbandingan · 〜なさい vs 〜てください vs 命令形[めいれいけい]',
    columns:[
     {label:'V-stem + なさい',tone:'mint'},
     {label:'V-てください',tone:'sky'},
     {label:'命令形[めいれいけい] (書[か]け)',tone:'sand'},
    ],
    rows:[
     {aspect:'Relasi pembicara',cells:['**Atas → Bawah** (guru, orang tua, soal)','**Setara / Sopan umum** (meminta / mengarahkan)','**Darurat / keras / sorakan**']},
     {aspect:'Aman ke rekan/atasan?',cells:['**Tidak!** (terkesan menggurui)','**Ya** (untuk atasan, lebih baik 〜ていただけますか)','**Sangat tidak sopan**']},
     {aspect:'Contoh',ja:true,cells:['静[しず]かに==しなさい==。','静[しず]かに==してください==。','静[しず]かに==しろ==！']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Bacaan 来る adalah きなさい, bukan こ',
     wrong:'危[あぶ]ないから、早[はや]くこっちへ来[こ]なさい。',
     right:'危[あぶ]ないから、早[はや]くこっちへ==来[き]なさい==。',
     reason:'なさい menempel pada **akar bentuk ます** (来[き]ます → 来[き]), jadi dibaca **来[き]なさい**, bukan こ.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai 〜なさい ke atasan, rekan, atau tamu',
     wrong:'お客様[きゃくさま]、こちらのいすにお座[すわ]りなさい。',
     right:'お客様[きゃくさま]、こちらのいすに==お座[すわ]りください==。',
     reason:'なさい menempatkan pembicara di atas lawan bicara. Kepada tamu atau atasan, gunakan **お座[すわ]りください** (atau 座[すわ]ってください).',
    },
   ],
  },
  writing:{
   heading:'Tulis satu kalimat petunjuk soal ujian atau nasihat orang tua dengan 〜なさい.',
   prompt:'Tulis 1–2 kalimat memakai V-stem + なさい dalam konteks soal tes atau orang tua ke anak.',
   starter:'（konteks ujian / rumah）、（V-stem）==なさい==。',
   aids:[
    {ja:'読[よ]みなさい',meaning:'bacalah'},
    {ja:'答[こた]えなさい',meaning:'jawablah'},
    {ja:'選[えら]びなさい',meaning:'pilihlah'},
    {ja:'早[はや]く寝[ね]なさい',meaning:'cepat tidurlah'},
    {ja:'よく聞[き]きなさい',meaning:'dengarkan baik-baik'},
   ],
   placeholder:'Tulis instruksi tegasmu di sini…',
   rubric:[
    'Menggunakan akar bentuk ます sebelum なさい (termasuk 来[き]なさい).',
    'Dipakai khusus dalam konteks atas-ke-bawah (ujian, guru→murid, orang tua→anak).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V (akar ます) + ==なさい==',isJa:true},
    {key:'来る',value:'来[き]ます → ==来[き]なさい==',isJa:true},
    {key:'Negatif',value:'Tidak ada (pakai 〜てはいけません)'},
    {key:'Relasi',value:'Atas → Bawah (Guru, Orang tua, Soal)'},
   ],
   exceptionTitle:'Jangan pakai ke atasan/tamu!',
   exceptionBody:'Meski sopan secara bentuk, **〜なさい** selalu bernada memerintah dari atas ke bawah. Ke rekan atau tamu, pakai **〜てください** / **お〜ください**.',
   reminder:{ja:'質問[しつもん]をよく読[よ]んで==答[こた]えなさい==。',translation:'Bacalah pertanyaan dengan baik lalu jawablah.'},
   relatedTitle:'Keluarga perintah & instruksi',
   related:[
    {ja:'命令形[めいれいけい]',meaning:'perintah keras / darurat'},
    {ja:'〜てください',meaning:'tolong / silakan'},
    {ja:'お〜ください',meaning:'silakan (hormat)'},
   ],
  },
  practiceLead:'Sambungkan なさい ke akar bentuk ます (ingat 来[き]なさい!), dan pahami batas sosialnya yang khusus dari otoritas ke bawah.',
 },

 G033:{
  id:'G033',
  strandLabel:'Bentuk Kata Kerja & Sintaksis · Bentuk Imperatif (命令形)',
  meaning:{
   heading:'Mengenali dan membentuk perintah paling langsung dan kuat.',
   lead:'==命令形[めいれいけい]== adalah bentuk perintah terkuat dalam bahasa Jepang. Di level N4, tujuan utamanya **bukan** untuk memerintah orang sehari-hari, melainkan agar kamu **seketika paham** saat melihat rambu lalu lintas (**止[と]まれ** = BERHENTI), teriakan bahaya (**逃[に]げろ！** = LARI!), sorakan pertandingan (**頑張[がんば]れ！** = SEMANGAT!), atau kutipan di berita/anime.',
   beforeAfter:{
    beforeLabel:'Permintaan sopan (てください)',
    beforeText:'そこで止[と]まってください。',
    beforeIsJapanese:true,
    beforeSub:'Tolong berhenti di situ. (Sopan)',
    afterLabel:'Perintah darurat / rambu (命令形)',
    afterJa:'危[あぶ]ない、そこですぐ==止[と]まれ==！',
    afterSub:'Bahaya! Berhenti sekarang juga di situ!',
   },
   breakdownTitle:'Bedah peran kalimat · kata kerja berubah langsung jadi perintah',
   tokens:[
    {ja:'危[あぶ]ない、',role:'Peringatan bahaya',literal:'bahaya!'},
    {ja:'そこですぐ',role:'Tempat & urgensi',literal:'di situ segera'},
    {ja:'==止[と]まれ==！',role:'Imperatif (止[と]まる → 止[と]まれ)',literal:'BERHENTI!',focus:true},
   ],
   contextSignals:['止[と]まれ (rambu STOP)','頑張[がんば]れ！(sorakan semangat)','危[あぶ]ない！ (darurat)','〜と言[い]われた (kutipan perintah)'],
  },
  formation:{
   heading:'Ubah akhiran kata kerja menjadi baris え atau akhiran ろ.',
   lead:'Konjugasinya sangat ringkas: **Grup 1 cukup ubah bunyi akhir `u → e`** (tanpa tambahan apa pun: 止[と]まる → ==止[と]まれ==, 行[い]く → ==行[い]け==). **Grup 2 ganti る → **==ろ== (出[で]る → ==出[で]ろ==). Hafalkan dua verba khusus: **する → **==しろ== (tulisan resmi: **せよ**) dan **来[く]る → **==来[こ]い==!',
   chainTitle:'Konjugasi Grup 1 (baris う → baris え)',
   chainKind:'transform',
   steps:[
    {form:'止[と]まる / 行[い]く',label:'Bentuk kamus (ru / ku)'},
    {form:'Geser ke baris え',label:'ru → re · ku → ke'},
    {form:'==止[と]まれ / 行[い]け==',label:'Berhenti! / Pergi!',focus:true},
   ],
   tables:[
    {
     heading:'Tabel konjugasi lengkap 命令形[めいれいけい] (Grup 1, 2, 3)',
     headers:['Grup','Aturan','Contoh perubahan','Pemakaian nyata'],
     rows:[
      {
       cells:['Grup 1','Baris う → baris ==え==','止[と]まる → ==止[と]まれ== · 頑張[がんば]る → ==頑張[がんば]れ==','Rambu STOP / sorakan'],
       jaCols:[2],
       badge:{text:'u → e',tone:'mint'},
      },
      {
       cells:['Grup 2','Buang る + ==ろ==','逃[に]げる → ==逃[に]げろ== · 出[で]る → ==出[で]ろ==','Peringatan darurat'],
       jaCols:[2],
      },
      {
       cells:['Grup 3 (khusus)','Hafal langsung','する → ==しろ== (せよ) · 来[く]る → ==来[こ]い==','Perintah / rambu / dialog tegas'],
       jaCols:[2],
       badge:{text:'Tak beraturan',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Di kehidupan nyata, **頑張[がんば]れ！** (“Semangat!”) dan **走[はし]れ！** (“Lari!”) adalah bentuk 命令形[めいれいけい] yang justru **hangat dan menyemangati** saat menonton pertandingan olahraga! Namun di luar darurat, rambu, dan sorakan, jangan pernah memakainya untuk meminta tolong.',
   qa:[
    {speaker:'A',ja:'あの赤[あか]い標識[ひょうしき]に書[か]いてある「==止[と]まれ==」ってどういう意味[いみ]ですか。',translation:'Tulisan “止まれ” di rambu merah itu artinya apa?'},
    {speaker:'B',ja:'「ここで一時停止[いちじていし]してください」という強[つよ]い命令[めいれい]ですよ。',translation:'Itu perintah tegas yang artinya “Berhenti sejenak di sini”.'},
   ],
  },
  examples:{
   heading:'Kunci untuk membaca rambu jalan di Jepang, memahami situasi darurat, dan laporan kutipan.',
   lead:'Perhatikan juga contoh bacaan: **命令形[めいれいけい]** sangat sering muncul di dalam kutipan tidak langsung **`〜と言[い]われた`** (“disuruh untuk…”).',
   sentence:{
    label:'Kalimat · Peringatan bahaya mendesak',
    ja:'危[あぶ]ない、そこですぐ==止[と]まれ==！',
    translation:'Bahaya! Segera berhenti di situ!',
    note:'Situasi darurat menuntut kata yang super singkat dan langsung—止[と]まれ jauh lebih cepat daripada 止[と]まってください.',
   },
   dialogue:{
    label:'Percakapan · Menonton lomba lari bersama teman',
    turns:[
     {speaker:'A',ja:'ケンがもうすぐゴールだよ！==頑張[がんば]れ==、ケン！',translation:'Ken bentar lagi sampai garis finis! Semangat, Ken!'},
     {speaker:'B',ja:'あと少[すこ]し！==走[はし]れ==、==走[はし]れ==！',translation:'Tinggal sedikit lagi! Lari, lari!'},
    ],
    note:'Dalam sorakan olahraga, 頑張[がんば]れ dan 走[はし]れ bernada penuh dukungan dan bukan kasar.',
   },
   reading:{
    label:'Bacaan singkat · Latihan evakuasi gempa di kantor',
    ja:'今日[きょう]、会社[かいしゃ]で地震[じしん]の避難訓練[ひなんくんれん]がありました。係[かかり]の人[ひと]から「揺[ゆ]れが収[おさ]まったら、すぐ外[そと]へ==出[で]ろ==」と指示[しじ]がありました。その後[あと]、看板[かんばん]の「==立[た]ち止[ど]まるな==」「==前[まえ]へ進[すす]め==」という表示[ひょうじ]を見[み]ながら広場[ひろば]へ移動[いどう]しました。',
    translation:'Hari ini ada latihan evakuasi gempa di kantor. Petugas memberi arahan “Begitu guncangan reda, segera keluar!”. Setelah itu, sambil melihat papan bertuliskan “Jangan berhenti” dan “Maju ke depan”, kami bergerak menuju lapangan.',
    note:'出[で]ろ (Grup 2) dan 進[すす]め (Grup 1) mencontohkan perintah singkat di instruksi darurat dan rambu.',
   },
   comparison:{
    heading:'Perbandingan · 命令形[めいれいけい] vs 可能形[かのうけい] (Grup 1 mirip!)',
    columns:[
     {label:'命令形[めいれいけい] (Perintah)',tone:'mint'},
     {label:'可能形[かのうけい] (Bisa)',tone:'sky'},
    ],
    rows:[
     {aspect:'Akhiran Grup 1',cells:['Berhenti di **baris え** (`行[い]け`, `飲[の]め`)','Baris え + **`る`** (`行[い]ける`, `飲[の]める`)']},
     {aspect:'Akhiran Grup 2',cells:['Buang る + **`ろ`** (`見[み]ろ`, `出[で]ろ`)','Buang る + **`られる`** (`見[み]られる`, `出[で]られる`)']},
     {aspect:'Contoh',ja:true,cells:['早[はや]く==行[い]け==！','一人[ひとり]で==行[い]ける==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan tambah ろ pada Grup 1',
     wrong:'危[あぶ]ないから早[はや]く止[と]まろ！',
     right:'危[あぶ]ないから早[はや]く==止[と]まれ==！',
     reason:'ろ hanya untuk verba Grup 2 (見[み]ろ, 出[で]ろ). Verba Grup 1 seperti 止[と]まる cukup geser ke baris え menjadi **止[と]まれ**.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai untuk meminta tolong biasa',
     wrong:'すみません、駅[えき]までの道[みち]を教[おし]えろ。',
     right:'すみません、駅[えき]までの道[みち]を==教[おし]えてください==。',
     reason:'命令形[めいれいけい] kepada orang asing atau kenalan terdengar sangat kasar. Selalu pakai **〜てください** atau **〜てもらえますか**.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu contoh sorakan olahraga atau kutipan rambu jalan dengan 命令形[めいれいけい].',
   prompt:'Tulis 1–2 kalimat memakai 命令形[めいれいけい] dalam konteks sorakan semangat (頑張[がんば]れ!) atau menjelaskan arti rambu (「止[と]まれ」と書[か]いてあります).',
   starter:'標識[ひょうしき]に「（命令形[めいれいけい]）」と書[か]いてあります。',
   aids:[
    {ja:'止[と]まれ',meaning:'berhenti (rambu)'},
    {ja:'頑張[がんば]れ',meaning:'semangat!'},
    {ja:'逃[に]げろ',meaning:'lari / menyelamatkan diri!'},
    {ja:'進[すす]め',meaning:'maju!'},
    {ja:'来[こ]い',meaning:'kemari!'},
   ],
   placeholder:'Tulis contoh sorakan atau kutipan rambu di sini…',
   rubric:[
    'Mengonjugasikan Grup 1 ke baris え, Grup 2 ke ろ, dan する→しろ / 来[く]る→来[こ]い dengan tepat.',
    'Dipakai dalam konteks yang wajar (darurat, rambu, sorakan, atau kutipan).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Grup 1',value:'Baris う → ==え== (止[と]まれ · 行[い]け)',isJa:true},
    {key:'Grup 2',value:'Buang る + ==ろ== (出[で]ろ · 見[み]ろ)',isJa:true},
    {key:'Grup 3',value:'する→==しろ== · 来[く]る→==来[こ]い==',isJa:true},
    {key:'Konteks',value:'Darurat · Rambu · Sorakan · Kutipan'},
   ],
   exceptionTitle:'Untuk dipahami, bukan sehari-hari!',
   exceptionBody:'Di luar darurat, rambu, dan sorakan (**頑張[がんば]れ!**), hindari memakai **命令形[めいれいけい]** langsung ke orang lain.',
   reminder:{ja:'標識[ひょうしき]に「==止[と]まれ==」と書[か]いてあります。',translation:'Di rambu tertulis “BERHENTI”.'},
   relatedTitle:'Keluarga perintah & larangan',
   related:[
    {ja:'V kamus + な',meaning:'larangan keras (pasangannya)'},
    {ja:'〜なさい',meaning:'instruksi tegas'},
    {ja:'〜てください',meaning:'permintaan sopan'},
   ],
  },
  practiceLead:'Konjugasikan Grup 1 ke baris え, Grup 2 ke ろ, dan する→しろ / 来[く]る→来[こ]い, serta kenali konteks darurat, rambu, dan sorakan.',
 },

 G034:{
  id:'G034',
  strandLabel:'Interaksi & Kesopanan · Larangan Keras (V kamus + な)',
  meaning:{
   heading:'Mengenali larangan paling keras dan langsung pada situasi darurat.',
   lead:'Pasangan negatif dari 命令形[めいれいけい] adalah ==V kamus + な== (`入[はい]るな！` = JANGAN MASUK!, `触[さわ]るな！` = JANGAN SENTUH!). Bentuknya super sederhana—cukup tempelkan **な** tepat di belakang **bentuk kamus**—dan sangat penting kamu kenali seketika di papan peringatan bahaya, berita, atau dialog tegas.',
   beforeAfter:{
    beforeLabel:'Larangan sopan (ないでください)',
    beforeText:'その柵[さく]の中[なか]に入[はい]らないでください。',
    beforeIsJapanese:true,
    beforeSub:'Tolong jangan masuk ke dalam pagar itu.',
    afterLabel:'Larangan keras / darurat (V kamus + な)',
    afterJa:'危[あぶ]ないから、その柵[さく]の中[なか]に==入[はい]るな==！',
    afterSub:'Bahaya, JANGAN masuk ke dalam pagar itu!',
   },
   breakdownTitle:'Bedah peran kalimat · V bentuk kamus penuh + な',
   tokens:[
    {ja:'危[あぶ]ないから',role:'Alasan darurat',literal:'karena berbahaya'},
    {ja:'その柵[さく]の中[なか]に入[はい]る',role:'Bentuk kamus penuh',literal:'masuk ke dalam pagar itu'},
    {ja:'==な==！',role:'Larangan keras',literal:'JANGAN!',focus:true},
   ],
   contextSignals:['入[はい]るな (Dilarang masuk)','触[さわ]るな (Jangan sentuh)','忘[わす]れるな (Jangan lupa!)','〜なと書[か]いてある'],
  },
  formation:{
   heading:'Tempelkan な tepat di belakang bentuk kamus kata kerja.',
   lead:'Aturannya 100% seragam untuk Grup 1, 2, maupun 3: **tidak ada perubahan konjugasi sama sekali**—termasuk **する → **==するな== dan **来[く]る → **==来[く]るな== (bacaan tetap ku!).',
   chainTitle:'Formula seragam V kamus + な',
   chainKind:'formula',
   steps:[
    {form:'V 辞書形[じしょけい]',label:'入[はい]る · 触[さわ]る · する · 来[く]る'},
    {form:'＋ ==な==',label:'Partikel larangan keras'},
    {form:'==入[はい]るな / 触[さわ]るな==',label:'Jangan masuk! / Jangan sentuh!',focus:true},
   ],
   tables:[
    {
     heading:'Contoh V kamus + な pada rambu & peringatan',
     headers:['Grup','Bentuk kamus + な','Arti & Konteks'],
     rows:[
      {
       cells:['Grup 1','==入[はい]るな== / ==触[さわ]るな== / ==押[お]すな==','Jangan masuk! / Jangan sentuh! / Jangan dorong!'],
       jaCols:[1],
       badge:{text:'Papan bahaya',tone:'mint'},
      },
      {
       cells:['Grup 2','==忘[わす]れるな== / ==あきらめるな==','Jangan lupa! / Jangan menyerah! (sorakan)'],
       jaCols:[1],
      },
      {
       cells:['Grup 3','==するな== / ==来[く]るな==','Jangan lakukan! / Jangan datang!'],
       jaCols:[1],
       badge:{text:'来[く]るな (ku!)',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Jebakan super penting:** **Jangan** menempelkan な pada **akar bentuk ます** (`入[はい]りな`, `食[た]べな`)! Bentuk **V-stem + な** justru singkatan santai dari **〜なさい** yang berarti **perintah positif (“Masuklah / Makanlah”)**—kebalikan total dari V kamus + な!',
   qa:[
    {speaker:'A',ja:'あの機械[きかい]に「==触[さわ]るな==」と貼[は]ってありますね。',translation:'Di mesin itu tertempel tulisan “触るな” ya.'},
    {speaker:'B',ja:'はい、高圧[こうあつ]で危[あぶ]ないので「触[さわ]ってはいけません」という意味[いみ]です。',translation:'Iya, karena tegangan tinggi dan berbahaya, artinya “Dilarang menyentuh”.'},
   ],
  },
  examples:{
   heading:'Kunci membaca papan peringatan berbahaya, larangan keras, dan penyemangat seperti “Jangan menyerah!”.',
   lead:'Sama seperti 命令形[めいれいけい], kamu akan sering menemukannya di rambu, cerita, dan kalimat kutipan **`〜なと言[い]われた`**.',
   sentence:{
    label:'Kalimat · Peringatan bahaya mendesak',
    ja:'危[あぶ]ないから、その柵[さく]の中[なか]に==入[はい]るな==！',
    translation:'Berbahaya, jangan masuk ke dalam pagar itu!',
    note:'入[はい]る (kamus) + な memperingatkan bahaya seketika.',
   },
   dialogue:{
    label:'Percakapan · Memahami arti tulisan di papan peringatan',
    turns:[
     {speaker:'A',ja:'あそこの看板[かんばん]に「ごみを==捨[す]てるな==」と書[か]いてありますよ。',translation:'Di papan sana tertulis “ごみを捨てるな” lho.'},
     {speaker:'B',ja:'なるほど、「ここにごみを捨[す]ててはいけません」ということですね。',translation:'Oh begitu, artinya “Dilarang membuang sampah di sini” ya.'},
    ],
    note:'Saat menjelaskan ulang isi rambu secara sopan, padanannya adalah 〜てはいけません.',
   },
   reading:{
    label:'Bacaan singkat · Pesan pelatih sebelum pertandingan final',
    ja:'決勝戦[けっしょうせん]の前[まえ]、コーチは私[わたし]たちに「最後[さいご]まで==あきらめるな==。ミスをしても==あわてるな==」と言[い]いました。その言葉[ことば]を思[おも]い出[だ]して、チームみんなで最後[さいご]まで力[ちから]を合[あ]わせて戦[たたか]いました。',
    translation:'Sebelum pertandingan final, pelatih berkata kepada kami “Jangan menyerah sampai akhir! Kalaupun berbuat salah, jangan panik!”. Sambil mengingat kata-kata itu, seluruh tim berjuang bersama sampai akhir.',
    note:'Dalam kalimat motivasi tim, あきらめるな! (“Jangan menyerah!”) terdengar membakar semangat.',
   },
   comparison:{
    heading:'Perbandingan · V kamus + な vs V-stem + な (awas makna terbalik!)',
    columns:[
     {label:'V kamus + な (Larangan)',tone:'mint'},
     {label:'V-stem + な (Singkatan なさい)',tone:'sky'},
    ],
    rows:[
     {aspect:'Arti',cells:['**JANGAN melakukan!** (negatif keras)','**Lakukanlah** (positif santai ke teman/anak)']},
     {aspect:'Bentuk verba',cells:['**Bentuk kamus penuh** (`食[た]べるな`, `入[はい]るな`)','**Akar bentuk ます** (`食[た]べな`, `入[はい]りな`)']},
     {aspect:'Contoh',ja:true,cells:['これを==食[た]べるな==！(Jangan makan!)','これを==食[た]べな==！(Makanlah!)']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Awas terbalik dengan V-stem + な!',
     wrong:'危[あぶ]ないから、このボタンを押[お]しな！',
     right:'危[あぶ]ないから、このボタンを==押[お]すな==！',
     reason:'押[お]しな berarti “Tekanlah!” (singkatan 押[お]しなさい). Untuk melarang (“Jangan tekan!”), wajib memakai bentuk kamus **押[お]すな**.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai V kamus + な ke kenalan / pelanggan',
     wrong:'すみません、ここでたばこを吸[す]うな。',
     right:'すみません、ここでたばこを==吸[す]わないでください==。',
     reason:'V kamus + な sangat kasar untuk komunikasi sopan. Gunakan **〜ないでください** atau **〜てはいけません**.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu contoh kalimat kutipan rambu larangan atau kalimat semangat “Jangan menyerah!”.',
   prompt:'Tulis 1–2 kalimat memakai V kamus + な di dalam kutipan papan peringatan (「〜な」と書[か]いてあります) atau motivasi.',
   starter:'看板[かんばん]に「（V kamus）==な==」と書[か]いてあります。',
   aids:[
    {ja:'入[はい]るな',meaning:'jangan masuk'},
    {ja:'触[さわ]るな',meaning:'jangan sentuh'},
    {ja:'捨[す]てるな',meaning:'jangan buang'},
    {ja:'あきらめるな',meaning:'jangan menyerah'},
    {ja:'忘[わす]れるな',meaning:'jangan lupa'},
   ],
   placeholder:'Tulis kutipan papan larangan atau motivasimu di sini…',
   rubric:[
    'Menempelkan な pada bentuk kamus penuh (termasuk 来[く]るな), bukan akar bentuk ます.',
    'Dipakai dalam konteks yang tepat (rambu, darurat, kutipan, atau sorakan).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V kamus penuh + ==な==',isJa:true},
    {key:'Grup 3',value:'==するな== · ==来[く]るな== (tetap ku!)',isJa:true},
    {key:'Padanan sopan',value:'〜てはいけません / 〜ないでください',isJa:true},
    {key:'Konteks',value:'Bahaya · Rambu · Kutipan · Sorakan'},
   ],
   exceptionTitle:'Awas V-stem + な!',
   exceptionBody:'**食[た]べるな** (kamus + な) = **JANGAN makan**; **食[た]べな** (stem + な) = **Makanlah** (singkatan なさい). Maknanya 180° berlawanan!',
   reminder:{ja:'「ここに==入[はい]るな==」と書[か]いてあります。',translation:'Tertulis “Dilarang masuk ke sini”.'},
   relatedTitle:'Keluarga perintah & larangan',
   related:[
    {ja:'命令形[めいれいけい]',meaning:'perintah keras (pasangannya)'},
    {ja:'〜てはいけない',meaning:'larangan sopan'},
    {ja:'〜ないでください',meaning:'tolong jangan'},
   ],
  },
  practiceLead:'Tempelkan な pada bentuk kamus penuh (jangan akar bentuk ます yang membalik makna!), dan kenali konteks peringatan bahaya, rambu, serta kutipan.',
 },
};
