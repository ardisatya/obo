export default {
 G103:{
  id:'G103',
  strandLabel:'Keinginan · Ingin Melakukan (たい)',
  meaning:{
   heading:'Mengungkapkan keinginan “ingin melakukan …” dengan V たいです.',
   lead:'Mau bilang **“Saya ingin pergi ke Jepang”** atau **“Saya ingin makan ramen”**? Buang **ます** dari kata kerjamu lalu tempelkan **たいです**! Begitu berubah menjadi **V たい**, ia berperilaku seperti **kata sifat い** (lampau: たかったです).',
   beforeAfter:{
    beforeLabel:'Aksi biasa (～ます)',
    beforeText:'日本[にほん]へ行[い]きます。',
    beforeIsJapanese:true,
    beforeSub:'Saya pergi ke Jepang.',
    afterLabel:'Menyatakan keinginan (ます → たいです)',
    afterJa:'日本[にほん]へ==行[い]きたいです==。',
    afterSub:'Saya ingin pergi ke Jepang.',
   },
   breakdownTitle:'Bedah kalimat · akar V ます + たいです (objek boleh を atau が)',
   tokens:[
    {ja:'冷[つめ]たい水[みず]を / が',role:'Objek keinginan',literal:'air dingin'},
    {ja:'飲[の]み',role:'Akar V ます',literal:'minum'},
    {ja:'==たいです==',role:'“Ingin”',literal:'ingin …',focus:true},
   ],
  },
  formation:{
   heading:'Buang ます → tambah たいです; objeknya boleh memakai を maupun が!',
   lead:'Tips natural: partikel objek **を** bisa berubah menjadi **が** saat ingin sedikit menekankan apa yang diinginkan (**コーヒーが飲[の]みたいです** = pengin banget minum kopi). Untuk keinginan orang ketiga (“Dia ingin…”), biasanya kita tidak pakai たいです langsung—tambahkan **と言[い]っています** (“katanya ingin…”).',
   chainTitle:'Perubahan V ます → V たいです',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'食[た]べます / 飲[の]みます'},
    {form:'Buang ます',label:'食[た]べ / 飲[の]み'},
    {form:'V ==たいです==',label:'食[た]べたいです / 飲[の]みたいです',focus:true},
   ],
   tables:[
    {
     heading:'Bentuk positif, lampau, & pertanyaan dengan V たいです',
     headers:['Bentuk','Contoh kalimat','Arti'],
     rows:[
      {cells:['Sekarang positif','すしを==食[た]べたいです==。','Saya ingin makan sushi.'],jaCols:[1]},
      {cells:['Penekanan objek が','冷[つめ]たいビール==が飲[の]みたいです==。','Saya ingin sekali minum bir dingin.'],jaCols:[1],badge:{text:'を / が',tone:'mint'}},
      {cells:['Lampau (たかった)','ずっとこの映画[えいが]を==見[み]たかったです==。','Dari dulu saya ingin menonton film ini.'],jaCols:[1],badge:{text:'Lampau',tone:'sand'}},
      {cells:['Menanya keinginan','休[やす]みの日[ひ]、何[なに]を==したいですか==。','Di hari libur kamu ingin melakukan apa?'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'おなかがすきましたね。何[なに]が==食[た]べたいですか==。',translation:'Sudah lapar ya. Kamu pengin makan apa?'},
    {speaker:'B',ja:'温[あたた]かいラーメンが==食[た]べたいです==。',translation:'Saya ingin makan ramen hangat.'},
   ],
  },
  examples:{
   heading:'Ekspresi harian paling hangat untuk rencana liburan, makanan, dan impian.',
   lead:'Perhatikan etiket halus: saat menawari tamu atau atasan minuman/makanan, hindari bertanya langsung “Mau minum kopi?” dengan **コーヒーを飲[の]みたいですか** (terlalu langsung)—pakailah **コーヒーはいかがですか** (“Bagaimana kalau kopi?”).',
   sentence:{
    label:'Kalimat · Impian masa depan',
    ja:'将来[しょうらい]、日本[にほん]で==働[はたら]きたいです==。',
    translation:'Di masa depan, saya ingin bekerja di Jepang.',
    note:'働[はたら]きます → 働[はたら]き + たいです.',
   },
   dialogue:{
    label:'Percakapan · Merencanakan liburan bersama teman',
    turns:[
     {speaker:'A',ja:'夏休[なつやす]みにどこへ==行[い]きたいですか==。',translation:'Libur musim panas nanti kamu ingin pergi ke mana?'},
     {speaker:'B',ja:'北海道[ほっかいどう]へ==行[い]きたいです==。おいしい海鮮[かいせん]を==食[た]べたいです==！',translation:'Saya ingin pergi ke Hokkaido. Ingin makan hidangan laut yang enak!'},
    ],
    note:'Sesama teman, menanyakan keinginan dengan 〜たいですか terasa sangat akrab dan natural.',
   },
   reading:{
    label:'Bacaan singkat · Rencana akhir pekan',
    ja:'今週[こんしゅう]はとても忙[いそが]しかったです。土曜日[どようび]はゆっくり==寝[ね]たいです==。午後[ごご]はカフェで本[ほん]を==読[よ]みたいです==。それから、新[あたら]しい靴[くつ]も==買[か]いたいです==。',
    translation:'Minggu ini sibuk sekali. Hari Sabtu saya ingin tidur santai. Siangnya saya ingin membaca buku di kafe. Setelah itu, saya juga ingin membeli sepatu baru.',
    note:'寝[ね]ます → 寝[ね]たいです, 読[よ]みます → 読[よ]みたいです, 買[か]います → 買[か]いたいです.',
   },
   comparison:{
    heading:'V たいです (ingin melakukan) vs N がほしいです (ingin benda)',
    leftLabel:'V たいです',
    rightLabel:'N がほしいです',
    rows:[
     {aspect:'Yang diinginkan',left:'**Melakukan suatu aksi** (makan, pergi, beli)',right:'**Memiliki benda** (tas, waktu, teman)'},
     {aspect:'Bentuk kata',left:'Akar V ます + **たいです**',right:'Nomina + **がほしいです**'},
     {aspect:'Contoh',left:'カメラを==買[か]いたいです==。',right:'カメラ==がほしいです==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pasang たい pada bentuk kamus',
     wrong:'日本[にほん]へ行[い]くたいです。',
     right:'日本[にほん]へ==行[い]きたいです==。',
     reason:'たい selalu menempel pada **akar V ます** (行[い]きます → 行[い]きたいです), bukan bentuk kamus 行[い]く.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai たいです untuk orang ketiga begitu saja',
     wrong:'兄[あに]は京都[きょうと]へ行[い]きたいです。',
     right:'兄[あに]は==行[い]きたいと言[い]っています==。',
     reason:'たいです menyatakan isi hati pembicara sendiri. Untuk keinginan orang lain, kutip dengan **と言[い]っています** (“katanya ingin…”).',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan dua hal yang ingin kamu lakukan tahun ini.',
   prompt:'Tulis 2 kalimat memakai V たいです tentang tempat yang ingin kamu kunjungi atau makanan yang ingin kamu coba.',
   aids:[
    {ja:'行[い]きたいです',meaning:'ingin pergi'},
    {ja:'食[た]べたいです',meaning:'ingin makan'},
    {ja:'見[み]たいです',meaning:'ingin melihat/nonton'},
    {ja:'買[か]いたいです',meaning:'ingin membeli'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menempelkan たいです pada akar V ます (bukan bentuk kamus).',
    'Mengungkapkan keinginan pribadi atau mengutip keinginan orang lain dengan と言[い]っています.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V (akar V ます) + ==たいです==',isJa:true},
    {key:'Partikel objek',value:'N ==を== / N ==が== + V たいです',isJa:true},
    {key:'Lampau',value:'V ==たかったです== (“dulu ingin …”)',isJa:true},
    {key:'Negatif',value:'V ==たくないです== (“tidak ingin …”)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Tempelkan **たい** hanya pada **akar V ます**, dan jangan pakai **たいです** mentah untuk keinginan orang ketiga (tambahkan **と言[い]っています**).',
   reminder:{ja:'いつか日本[にほん]へ==行[い]きたいです==。',translation:'Suatu hari saya ingin pergi ke Jepang.'},
   relatedTitle:'Pola keinginan lainnya',
   related:[
    {ja:'V たくないです',meaning:'tidak ingin melakukan V'},
    {ja:'N がほしいです',meaning:'ingin memiliki benda N'},
    {ja:'N にします',meaning:'memilih / memutuskan N'},
   ],
  },
  practiceLead:'Ambil akar V ます + たいです, dan perhatikan apakah konteksnya keinginan diri sendiri, objek を/が, atau keinginan orang lain.',
 },

 G104:{
  id:'G104',
  strandLabel:'Keinginan · Tidak Ingin (たくない)',
  meaning:{
   heading:'Mengatakan “tidak ingin melakukan …” dengan V たくないです.',
   lead:'Karena **V たい** berperilaku persis seperti **kata sifat い**, cara membuatnya negatif super mudah: ubah huruf **い** di ujung たい menjadi **くないです** → **V たくないです** (“tidak ingin …” / “malas …”!).',
   beforeAfter:{
    beforeLabel:'Ingin melakukan (V たいです)',
    beforeText:'今日[きょう]は出[で]かけたいです。',
    beforeIsJapanese:true,
    beforeSub:'Hari ini saya ingin pergi keluar.',
    afterLabel:'Tidak ingin melakukan (い → くないです)',
    afterJa:'今日[きょう]はあまり==出[で]かけたくないです==。',
    afterSub:'Hari ini saya tidak terlalu ingin pergi keluar.',
   },
   breakdownTitle:'Bedah bentuk · たい diubah layaknya kata sifat い (い → くない)',
   tokens:[
    {ja:'雨[あめ]の日[ひ]は',role:'Situasi',literal:'di hari hujan'},
    {ja:'外[そと]へ出[で]',role:'Akar V ます',literal:'keluar'},
    {ja:'==たくないです==',role:'Negatif keinginan',literal:'tidak ingin',focus:true},
   ],
  },
  formation:{
   heading:'Ubah akhiran たい menjadi たくないです.',
   lead:'Ingat rumus kata sifat い yang sudah kamu kuasai di Unit 6: **たい** (ingin) → **たくない** (tidak ingin) → **たかった** (dulu ingin) → **たくなかった** (dulu tidak ingin). Pasangkan dengan **あまり** (“tidak terlalu”) agar penolakanmu terdengar lembut!',
   chainTitle:'Perubahan V たい → V たくないです',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'食[た]べます / 行[い]きます'},
    {form:'V たい',label:'食[た]べたい / 行[い]きたい'},
    {form:'V ==たくないです==',label:'食[た]べたくないです / 行[い]きたくないです',focus:true},
   ],
   tables:[
    {
     heading:'Tabel lengkap empat konjugasi V たい',
     headers:['Bentuk','Contoh (行[い]く)','Arti'],
     rows:[
      {cells:['Positif sekarang','行[い]==きたいです==','ingin pergi'],jaCols:[1]},
      {cells:['Negatif sekarang','行[い]==きたくないです==','tidak ingin pergi'],jaCols:[1],badge:{text:'Fokus',tone:'mint'}},
      {cells:['Positif lampau','行[い]==きたかったです==','dulu ingin pergi'],jaCols:[1]},
      {cells:['Negatif lampau','行[い]==きたくなかったです==','dulu tidak ingin pergi'],jaCols:[1],badge:{text:'Lampau',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'おなか、大丈夫[だいじょうぶ]ですか。何[なに]か食[た]べますか。',translation:'Perutmu aman? Mau makan sesuatu?'},
    {speaker:'B',ja:'ううん、今[いま]は何[なに]も==食[た]べたくないです==。',translation:'Enggak, sekarang saya tidak ingin makan apa-apa.'},
   ],
  },
  examples:{
   heading:'Jujur menyampaikan keengganan—lebih halus bila dipadukan dengan あまり.',
   lead:'Sama seperti V たい, hindari menolak tawaran orang lain secara terlalu blak-blakan dengan **食[た]べたくないです** (“Saya nggak mau makan!”)—lebih sopan bilang **今[いま]はおなかがいっぱいです** atau **あまり…**.',
   sentence:{
    label:'Kalimat · Hari malas keluar rumah',
    ja:'とても寒[さむ]いですから、今日[きょう]はどこへも==行[い]きたくないです==。',
    translation:'Karena dingin sekali, hari ini saya tidak ingin pergi ke mana-mana.',
    note:'どこへも + bentuk negatif (行[い]きたくないです) = “tidak ingin pergi ke mana pun”.',
   },
   dialogue:{
    label:'Percakapan · Saat sedang lelah',
    turns:[
     {speaker:'A',ja:'今晩[こんばん]、料理[りょうり]を作[つく]りますか。',translation:'Malam ini kamu mau masak?'},
     {speaker:'B',ja:'疲[つか]れましたから、今日[きょう]は==作[つく]りたくないです==。外[そと]で食[た]べましょう。',translation:'Karena capek, hari ini saya malas masak. Ayo makan di luar saja.'},
    ],
    note:'Mengemukakan alasan (疲[つか]れましたから) lalu V たくないです terdengar sangat wajar.',
   },
   reading:{
    label:'Bacaan singkat · Kenangan waktu kecil',
    ja:'子[こ]どものとき、私[わたし]は野菜[やさい]が大嫌[だいきら]いでした。毎日[まいにち]、ピーマンを==食[た]べたくなかったです==。でも、今[いま]は好[す]きになりました。',
    translation:'Waktu kecil saya sangat benci sayur. Setiap hari saya tidak mau makan paprika hijau. Tapi sekarang saya sudah mulai suka.',
    note:'Perhatikan bentuk lampau negatifnya: 食[た]べたくない → 食[た]べたくなかったです.',
   },
   comparison:{
    heading:'V たくないです (“tidak ingin”) vs V ません (“tidak akan / tidak melakukan”)',
    leftLabel:'V たくないです',
    rightLabel:'V ません',
    rows:[
     {aspect:'Fokus',left:'**Perasaan / keinginan** hati (“tidak ingin”)',right:'**Keputusan / fakta tindakan** (“tidak melakukan”)'},
     {aspect:'Contoh',left:'薬[くすり]を==飲[の]みたくないです==。',right:'薬[くすり]を==飲[の]みません==。',ja:true},
     {aspect:'Nuansa',left:'Tidak ingin minum obat (walau mungkin terpaksa)',right:'Fakta/keputusan tidak minum obat'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai じゃありません pada たい',
     wrong:'そこへ行[い]きたいじゃありません。',
     right:'そこへ==行[い]きたくないです==。',
     reason:'Karena たい berkonjugasi seperti **kata sifat い**, negatifnya selalu **たくないです** (atau たくありません), bukan たいじゃありません.',
    },
    {
     kind:'error',
     badge:'Jangan menaruh ない di depan たい',
     wrong:'早[はや]く起[お]きないたいです。',
     right:'早[はや]く==起[お]きたくないです==。',
     reason:'Bagian yang dinegatifkan adalah **たい → たくない**, bukan kata kerjanya!',
    },
   ],
  },
  writing:{
   heading:'Coba ungkapkan dua hal yang tidak ingin kamu lakukan hari ini.',
   prompt:'Tulis 2 kalimat memakai V たくないです (atau lampau V たくなかったです) lengkap dengan alasan singkatnya.',
   aids:[
    {ja:'行[い]きたくないです',meaning:'tidak ingin pergi'},
    {ja:'食[た]べたくないです',meaning:'tidak ingin makan'},
    {ja:'作[つく]りたくないです',meaning:'tidak ingin membuat/masak'},
    {ja:'あまり〜たくないです',meaning:'tidak terlalu ingin …'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Mengubah V たい menjadi V たくないです dengan tepat (tidak memakai たいじゃありません).',
    'Menempelkan たくない pada akar V ます.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Negatif',value:'V (akar V ます) + ==たくないです==',isJa:true},
    {key:'Lampau negatif',value:'V (akar V ます) + ==たくなかったです==',isJa:true},
    {key:'Pelembut',value:'あまり V ==たくないです==',isJa:true},
    {key:'Sopan formal',value:'V ==たくありません==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Perlakukan **たい** seperti **kata sifat い**: negatifnya **たくないです**, bukan たいじゃありません dan bukan ないたいです.',
   reminder:{ja:'今日[きょう]は疲[つか]れましたから、何[なに]も==したくないです==。',translation:'Hari ini karena lelah, saya tidak ingin melakukan apa-apa.'},
   relatedTitle:'Keluarga keinginan',
   related:[
    {ja:'V たいです',meaning:'ingin melakukan V'},
    {ja:'N がほしいです',meaning:'ingin benda N'},
    {ja:'V ません',meaning:'tidak melakukan V'},
   ],
  },
  practiceLead:'Ubah akar V ます + たい menjadi たくないです (dan たくなかったです untuk lampau) persis seperti aturan kata sifat い.',
 },

 G105:{
  id:'G105',
  strandLabel:'Keinginan · Menginginkan Benda',
  meaning:{
   heading:'Menyatakan ingin memiliki benda, waktu, atau hal tertentu dengan N がほしいです.',
   lead:'Kalau **V たい** dipakai untuk menginginkan **tindakan**, maka untuk menginginkan **benda atau hal** (“ingin tas baru”, “ingin lebih banyak waktu”, “ingin teman”) bahasa Jepang punya kata sifat い khusus: **N がほしいです**!',
   beforeAfter:{
    beforeLabel:'Ingin melakukan aksi (V たい)',
    beforeText:'新[あたら]しいパソコンを買[か]いたいです。',
    beforeIsJapanese:true,
    beforeSub:'Saya ingin membeli laptop baru.',
    afterLabel:'Ingin memiliki bendanya (N がほしいです)',
    afterJa:'新[あたら]しいパソコン==がほしいです==。',
    afterSub:'Saya ingin laptop baru.',
   },
   breakdownTitle:'Bedah kalimat · benda diinginkan ditandai が + ほしいです',
   tokens:[
    {ja:'新[あたら]しい車[くるま]',role:'Benda yang diinginkan',literal:'mobil baru'},
    {ja:'==が==',role:'Partikel penanda objek',literal:'(penanda)',focus:true},
    {ja:'==ほしいです==',role:'Kata sifat い “ingin”',literal:'ingin punya',focus:true},
   ],
  },
  formation:{
   heading:'Pasangkan nomina dengan がほしいです.',
   lead:'Perhatikan partikelnya: benda yang diinginkan **selalu memakai が**, bukan を (**時間[じかん]がほしいです**, bukan 時間[じかん]をほしいです)! Dan seperti たい, bentuk negatifnya **ほしくないです**, lampaunya **ほしかったです**.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Benda / Hal (N)',label:'カメラ / 時間[じかん] / 友達[ともだち]'},
    {form:'==が==',label:'Wajib pakai が',focus:true},
    {form:'==ほしいです==',label:'Ingin (kata sifat い)',focus:true},
   ],
   workedParts:['もっと自由[じゆう]な時間[じかん]','==が==','==ほしいです==。'],
   workedTranslation:'Saya ingin lebih banyak waktu luang.',
   tables:[
    {
     heading:'Berbagai bentuk N がほしいです',
     headers:['Bentuk','Contoh kalimat','Arti'],
     rows:[
      {cells:['Positif','かわいい猫[ねこ]==がほしいです==。','Saya ingin punya kucing lucu.'],jaCols:[1]},
      {cells:['Abstrak / waktu','今[いま]、一番[いちばん]休[やす]み==がほしいです==。','Sekarang yang paling saya inginkan adalah libur.'],jaCols:[1],badge:{text:'Abstrak',tone:'mint'}},
      {cells:['Negatif','今[いま]は何[なに]も==ほしくないです==。','Sekarang saya tidak menginginkan apa pun.'],jaCols:[1]},
      {cells:['Lampau','ずっとこの時計[とけい]==がほしかったです==。','Dari dulu saya ingin jam tangan ini.'],jaCols:[1],badge:{text:'Lampau',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'誕生日[たんじょうび]に何[なに]==がほしいですか==。',translation:'Untuk ulang tahunmu kamu ingin apa?'},
    {speaker:'B',ja:'新[あたら]しいイヤホン==がほしいです==。',translation:'Saya ingin earphone baru.'},
   ],
  },
  examples:{
   heading:'Sangat natural untuk daftar keinginan, hadiah ulang tahun, dan kebutuhan hidup.',
   lead:'Sama seperti V たい, **ほしいです** dipakai untuk perasaan pembicara sendiri (atau bertanya kepada teman dekat). Untuk keinginan orang ketiga, kutip dengan **ほしいと言[い]っています**.',
   sentence:{
    label:'Kalimat · Daftar keinginan belanja',
    ja:'冬[ふゆ]の前[まえ]に、温[あたた]かいコート==がほしいです==。',
    translation:'Sebelum musim dingin, saya ingin mantel yang hangat.',
    note:'Sifat い sebelum benda (温[あたた]かいコート) tinggal ditaruh sebelum がほしいです.',
   },
   dialogue:{
    label:'Percakapan · Menanyakan kado ulang tahun',
    turns:[
     {speaker:'A',ja:'もうすぐ誕生日[たんじょうび]ですね。何[なに]==がほしいですか==。',translation:'Sebentar lagi ulang tahunmu ya. Kamu ingin apa?'},
     {speaker:'B',ja:'うーん、今[いま]は特[とく]に何[なに]も==ほしくないです==。一緒[いっしょ]にケーキを食[た]べましょう！',translation:'Hmm, sekarang lagi tidak ingin barang apa-apa kok. Ayo makan kue bareng saja!'},
    ],
    note:'何[なに]も + ほしくないです = “tidak menginginkan apa-apa”.',
   },
   reading:{
    label:'Bacaan singkat · Harapan tahun baru',
    ja:'今年[ことし]、私[わたし]は日本語[にほんご]の友達[ともだち]==がほしいです==。それから、もっと勉強[べんきょう]する時間[じかん]==がほしいです==。高[たか]いものは==ほしくないです==。',
    translation:'Tahun ini saya ingin punya teman berbahasa Jepang. Selain itu, saya ingin lebih banyak waktu untuk belajar. Saya tidak ingin barang-barang mahal.',
    note:'Lihat bahwa ほしいです bisa dipakai untuk benda, waktu, bahkan teman (友達[ともだち]がほしいです)!',
   },
   comparison:{
    heading:'N がほしいです vs N を買[か]いたいです',
    leftLabel:'N がほしいです',
    rightLabel:'N を買[か]いたいです',
    rows:[
     {aspect:'Partikel',left:'**Wajib が** (N ==が==ほしいです)',right:'**を** (atau が) + 買[か]いたいです'},
     {aspect:'Cakupan',left:'Benda, waktu, teman, liburan, dll.',right:'Khusus barang yang bisa **dibeli**'},
     {aspect:'Contoh',left:'時間[じかん]==がほしいです==。',right:'車[くるま]==を買[か]いたいです==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'ほしい memakai が, bukan を',
     wrong:'新[あたら]しい靴[くつ]をほしいです。',
     right:'新[あたら]しい靴[くつ]==がほしいです==。',
     reason:'Karena ほしい adalah kata sifat い (bukan kata kerja transitif), objeknya wajib ditandai **が**, bukan を.',
    },
    {
     kind:'error',
     badge:'Jangan pakai ほしい untuk kata kerja',
     wrong:'日本[にほん]へ行[い]くがほしいです。',
     right:'日本[にほん]へ==行[い]きたいです==。',
     reason:'ほしい hanya untuk **kata benda**. Untuk menginginkan suatu tindakan/aksi, pakai **V たいです**.',
    },
   ],
  },
  writing:{
   heading:'Coba tulis dua hal yang sedang kamu inginkan sekarang.',
   prompt:'Tulis 2 kalimat memakai N がほしいです (atau ほしくないです) tentang benda, waktu, atau hadiah impianmu.',
   aids:[
    {ja:'〜がほしいです',meaning:'ingin (benda/hal)'},
    {ja:'時間[じかん]・休[やす]み',meaning:'waktu / hari libur'},
    {ja:'新[あたら]しいかばん',meaning:'tas baru'},
    {ja:'ほしくないです',meaning:'tidak ingin'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan partikel が (bukan を) di depan ほしいです.',
    'Menghubungkan ほしい hanya dengan kata benda (bukan kata kerja).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positif',value:'N + ==がほしいです==',isJa:true},
    {key:'Negatif',value:'N + ==がほしくないです==',isJa:true},
    {key:'Lampau',value:'N + ==がほしかったです==',isJa:true},
    {key:'Tanya',value:'何[なに]==がほしいですか==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu pakai partikel **が** sebelum ほしいです (bukan を), dan gunakan hanya untuk **nomina** (aksi tetap pakai **V たいです**).',
   reminder:{ja:'新[あたら]しいカメラ==がほしいです==。',translation:'Saya ingin kamera baru.'},
   relatedTitle:'Pasangan pola keinginan',
   related:[
    {ja:'V たいです',meaning:'ingin melakukan aksi'},
    {ja:'V たくないです',meaning:'tidak ingin melakukan aksi'},
    {ja:'N にします',meaning:'memilih N (pesan / keputusan)'},
   ],
  },
  practiceLead:'Pastikan N がほしいです selalu memakai partikel が dan hanya dipakai untuk benda/hal (bukan kata kerja).',
 },

 G106:{
  id:'G106',
  strandLabel:'Keputusan · Menentukan Pilihan (にする)',
  meaning:{
   heading:'Menentukan pilihan atau memesan menu dengan N にします.',
   lead:'Begitu pelayan restoran datang atau kamu akhirnya memutuskan pilihan dari beberapa opsi—**“Saya pesan kopi saja deh!”**, **“Rapatnya kita buat hari Jumat saja”**—langsung gunakan pola singkat dan keren ini: **N にします**!',
   beforeAfter:{
    beforeLabel:'Hanya menyatakan keinginan (たい)',
    beforeText:'コーヒーを飲[の]みたいです。',
    beforeIsJapanese:true,
    beforeSub:'Saya ingin minum kopi. (Masih di dalam hati)',
    afterLabel:'Menentukan pilihan / memesan (N にします)',
    afterJa:'私[わたし]はコーヒー==にします==。',
    afterSub:'Saya pilih kopi saja. (Keputusan final)',
   },
   breakdownTitle:'Bedah kalimat · pilihan final + にします',
   tokens:[
    {ja:'私[わたし]は',role:'Si pemilih',literal:'kalau saya'},
    {ja:'カレー',role:'Pilihan yang diputuskan',literal:'kari'},
    {ja:'==にします==',role:'“Memilih / pesan ini”',literal:'saya pilih ini',focus:true},
   ],
  },
  formation:{
   heading:'Tambahkan にします setelah nomina yang dipilih.',
   lead:'Cukup pilih bentuk **します** yang pas dengan momennya: saat sedang memesan/memilih detik ini pakai **にします**; saat melapor pilihan yang sudah ditetapkan pakai **にしました**; saat mengajak memilih bersama pakai **にしましょう**!',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Pilihan (N)',label:'コーヒー / 青[あお]いの / 来週[らいしゅう]'},
    {form:'==にします / にしました==',label:'Memutuskan memilih ini',focus:true},
   ],
   workedParts:['じゃあ、私[わたし]は紅茶[こうちゃ]','==にします==。'],
   workedTranslation:'Kalau begitu, saya pilih teh hitam saja.',
   tables:[
    {
     heading:'Tiga momen paling sering memakai N にする',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {cells:['Pesan makanan','私[わたし]は天[てん]ぷら定食[ていしょく]==にします==。','Saya pesan paket tempura.'],jaCols:[1],badge:{text:'Restoran',tone:'mint'}},
      {cells:['Memilih barang','赤[あか]いのと白[しろ]いの、白[しろ]いの==にしました==。','Antara merah dan putih, saya putuskan pilih yang putih.'],jaCols:[1]},
      {cells:['Atur jadwal bersama','会議[かいぎ]は金曜日[きんようび]==にしましょう==。','Rapatnya kita tetapkan hari Jumat saja ya.'],jaCols:[1],badge:{text:'Jadwal',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'お飲[の]み物[もの]は何[なに]==にしますか==。',translation:'Untuk minumannya mau pilih apa?'},
    {speaker:'B',ja:'アイスコーヒー==にします==。',translation:'Saya pilih es kopi saja.'},
   ],
  },
  examples:{
   heading:'Kalimat paling natural di kafe, toko pakaian, hingga mengatur jadwal.',
   lead:'Di restoran Jepang, daripada menerjemahkan kaku “Saya akan makan kari”, penutur asli jauh lebih sering bilang **私[わたし]はカレーにします** (“Saya pesan kari”)!',
   sentence:{
    label:'Kalimat · Memilih oleh-oleh di toko',
    ja:'家族[かぞく]へのお土産[みやげ]は、このお菓子[かし]==にします==。',
    translation:'Untuk oleh-oleh keluarga, saya pilih kue ini saja.',
    note:'Sangat ringkas untuk mengunci satu pilihan dari banyak opsi di rak toko.',
   },
   dialogue:{
    label:'Percakapan · Memesan di kafe bersama teman',
    turns:[
     {speaker:'A',ja:'うーん、抹茶[まっちゃ]ラテとカフェラテ、どっちにしようかな…。',translation:'Hmm, matcha latte atau café latte ya, pilih yang mana ya…'},
     {speaker:'B',ja:'私[わたし]は抹茶[まっちゃ]ラテ==にします==。',translation:'Kalau saya pilih matcha latte saja.'},
    ],
    note:'Menanyakan pilihan seseorang juga tinggal pakai 何[なに]にしますか (“Mau pilih apa?”).',
   },
   reading:{
    label:'Bacaan singkat · Menentukan tujuan tamasya',
    ja:'来月[らいげつ]の旅行[りょこう]は、京都[きょうと]と大阪[おおさか]で迷[まよ]いました。でも、お寺[てら]を見[み]たいですから、京都[きょうと]==にしました==。ホテルも駅[えき]の近[ちか]く==にしました==。',
    translation:'Untuk perjalanan bulan depan saya sempat bimbang antara Kyoto dan Osaka. Tapi karena ingin melihat kuil, saya putuskan pilih Kyoto. Hotelnya juga saya pilih yang dekat stasiun.',
    note:'Ketika keputusan sudah dibuat sebelumnya, gunakan bentuk lampau にしました.',
   },
   comparison:{
    heading:'N にします (memilih sendiri) vs N になります (berubah menjadi)',
    leftLabel:'N にします',
    rightLabel:'N になります',
    rows:[
     {aspect:'Makna',left:'**Sengaja memilih / memutuskan** N',right:'**Berubah secara alami / hasil** menjadi N'},
     {aspect:'Contoh',left:'コーヒー==にします==。',right:'来月[らいげつ]、二十歳[はたち]==になります==。',ja:true},
     {aspect:'Arti',left:'Saya pilih/pesan kopi.',right:'Bulan depan saya menjadi 20 tahun.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Pakai にします, bukan をします',
     wrong:'私[わたし]はラーメンをします。',
     right:'私[わたし]はラーメン==にします==。',
     reason:'Untuk menyatakan keputusan atau pilihan menu, partikelnya wajib **に** (**N にします**), bukan を.',
    },
    {
     kind:'boundary',
     badge:'Jangan tertukar にします dengan なります',
     wrong:'会議[かいぎ]は明日[あした]になりますか。',
     right:'会議[かいぎ]は明日[あした]==にしますか==。',
     reason:'Saat kita sendiri yang aktif memutuskan pilihan/jadwal, gunakan **にします** (bukan なります).',
    },
   ],
  },
  writing:{
   heading:'Coba buat dua keputusan pilihan dengan N にします / にしました.',
   prompt:'Tulis 2 kalimat memakai N にします atau N にしました (misalnya memesan menu kafe atau menentukan jadwal/tujuan).',
   aids:[
    {ja:'〜にします',meaning:'saya pilih …'},
    {ja:'〜にしました',meaning:'sudah saya putuskan pilih …'},
    {ja:'〜にしましょう',meaning:'ayo kita pilih …'},
    {ja:'コーヒー・カレー',meaning:'kopi / kari'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan partikel に sebelum します (bukan を).',
    'Memilih kala yang tepat (にします / にしました / にしましょう).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Memilih / pesan',value:'N + ==にします==',isJa:true},
    {key:'Sudah diputuskan',value:'N + ==にしました==',isJa:true},
    {key:'Ajak memilih',value:'N + ==にしましょう==',isJa:true},
    {key:'Tanya pilihan',value:'何[なに]==にしますか==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu pakai partikel **に** (**N にします**, bukan をします), dan bedakan dari **になります** (“berubah menjadi”).',
   reminder:{ja:'私[わたし]はアイスコーヒー==にします==。',translation:'Saya pilih es kopi saja.'},
   relatedTitle:'Pola keputusan & perubahan',
   related:[
    {ja:'N になります',meaning:'berubah menjadi N'},
    {ja:'N をください',meaning:'tolong beri saya N'},
    {ja:'V たいです',meaning:'ingin melakukan V'},
   ],
  },
  practiceLead:'Gunakan N にします / にしました / にしましょう untuk menyatakan pilihan aktif yang diputuskan pembicara.',
 },

 G107:{
  id:'G107',
  strandLabel:'Sebab-Akibat · Memberi Alasan (から)',
  meaning:{
   heading:'Menjelaskan alasan “karena …” dengan klausa + から.',
   lead:'Begitu kamu menguasai **から** (“karena”), kalimatmu langsung terasa jauh lebih dewasa dan sopan! Cukup letakkan **alasan + から** di depan, lalu hasilnya di belakang: **時間[じかん]がありませんから、タクシーで行[い]きます** (“Karena tidak ada waktu, saya naik taksi”).',
   beforeAfter:{
    beforeLabel:'Dua kalimat terpisah tanpa hubungan jelas',
    beforeText:'今日[きょう]は暑[あつ]いです。窓[まど]を開[あ]けます。',
    beforeIsJapanese:true,
    beforeSub:'Hari ini panas. Saya membuka jendela.',
    afterLabel:'Sambungkan sebab → akibat dengan から',
    afterJa:'今日[きょう]は暑[あつ]いです==から==、窓[まど]を開[あ]けます。',
    afterSub:'Karena hari ini panas, saya membuka jendela.',
   },
   breakdownTitle:'Bedah urutan · SEBAB dulu (+ から), baru AKIBAT di belakang',
   tokens:[
    {ja:'雨[あめ]が降[ふ]っています',role:'Klausa sebab',literal:'sedang hujan'},
    {ja:'==から==、',role:'Penghubung “karena”',literal:'karena',focus:true},
    {ja:'傘[かさ]を持[も]って行[い]きます',role:'Klausa akibat',literal:'membawa payung'},
   ],
  },
  formation:{
   heading:'Taruh から tepat di ujung kalimat sebab—bisa memakai bentuk sopan maupun biasa!',
   lead:'Keunggulan besar **から** di N5: kamu bisa menempelkannya langsung di belakang bentuk sopan (**行[い]きますから**, **暑[あつ]いですから**, **雨[あめ]ですから**) maupun bentuk biasa (**行[い]くから**, **暑[あつ]いから**, **雨[あめ]だから**). Ingat: dalam bahasa Jepang, **alasan ditaruh dulu** baru akibatnya!',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Alasan (Sopan / Biasa)',label:'疲[つか]れました / 暑[あつ]いです'},
    {form:'==から==、',label:'“Karena”',focus:true},
    {form:'Hasil / Tindakan',label:'早[はや]く寝[ね]ます'},
   ],
   workedParts:['明日[あした]、テストがあります','==から==、','今晩[こんばん]勉強[べんきょう]します。'],
   workedTranslation:'Karena besok ada ujian, malam ini saya belajar.',
   tables:[
    {
     heading:'Menempelkan から pada semua jenis kata (sopan & biasa)',
     headers:['Jenis kata','Bentuk sopan + から','Bentuk biasa + から'],
     rows:[
      {cells:['Kata kerja','時間[じかん]がありません==から==、…','時間[じかん]がない==から==、…'],jaCols:[1,2]},
      {cells:['Sifat い','安[やす]いです==から==、買[か]います。','安[やす]い==から==、買[か]います。'],jaCols:[1,2]},
      {cells:['Sifat な / Nomina','雨[あめ]です==から==、うちにいます。','雨[あめ]==だから==、うちにいます。'],jaCols:[1,2],badge:{text:'Wajib だ!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'どうして昨日[きのう]休[やす]みましたか。',translation:'Kenapa kemarin kamu absen?'},
    {speaker:'B',ja:'熱[ねつ]がありました==から==。',translation:'Soalnya saya demam.'},
   ],
  },
  examples:{
   heading:'Juga sangat umum ditaruh di akhir jawaban singkat saat menjawab “Kenapa?”.',
   lead:'Di percakapan nyata, kamu sering menutup alasan langsung dengan **〜からです** atau **〜から。** (tanpa mengulang akibatnya lagi)—misalnya **電車[でんしゃ]が遅[おく]れましたから** (“Soalnya keretanya telat”).',
   sentence:{
    label:'Kalimat · Alasan sopan menolak ajakan',
    ja:'今日[きょう]は用事[ようじ]があります==から==、先[さき]に帰[かえ]ります。',
    translation:'Karena hari ini ada urusan, saya pulang duluan ya.',
    note:'Memberi alasan singkat dengan から membuat pamit atau penolakan terasa jauh lebih sopan.',
   },
   dialogue:{
    label:'Percakapan · Memilih restoran',
    turns:[
     {speaker:'A',ja:'あの店[みせ]はいつも混[こ]んでいますね。',translation:'Restoran di sana selalu ramai ya.'},
     {speaker:'B',ja:'ええ、安[やす]くておいしいです==から==、とても人気[にんき]がありますよ。',translation:'Iya, karena murah dan enak, populer banget lho.'},
    ],
    note:'Kamu bisa merangkai dua alasan (安[やす]くておいしいです) lalu menutupnya sekali dengan から.',
   },
   reading:{
    label:'Bacaan singkat · Pesan izin tidak masuk',
    ja:'先生[せんせい]、すみません。今朝[けさ]から頭[あたま]が痛[いた]いです==から==、今日[きょう]の授業[じゅぎょう]を休[やす]みます。病院[びょういん]へ行[い]きます==から==、宿題[しゅくだい]は明日[あした]出[だ]します。',
    translation:'Pak/Bu guru, mohon maaf. Karena sejak pagi kepala saya sakit, hari ini saya izin tidak ikut kelas. Karena saya mau ke klinik, PR-nya akan saya kumpulkan besok.',
    note:'Perhatikan urutan alami Jepang: alasan (+ から) selalu mendahului keputusan.',
   },
   comparison:{
    heading:'〜から (“karena”) vs 〜から (“dari”)',
    leftLabel:'Kalimat + から (“karena”)',
    rightLabel:'Waktu/Tempat + から (“dari / sejak”)',
    rows:[
     {aspect:'Yang di depannya',left:'**Kalimat/predikat** (暑[あつ]いですから)',right:'**Kata benda waktu/tempat** (九時[くじ]から)'},
     {aspect:'Arti',left:'Menyatakan **alasan / sebab**',right:'Menyatakan **titik awal**'},
     {aspect:'Contoh',left:'雨[あめ]です==から==、行[い]きません。',right:'九時[くじ]==から==始[はじ]まります。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Urutan sebab–akibat terbalik',
     wrong:'傘[かさ]を持[も]ちますから、雨[あめ]です。',
     right:'雨[あめ]です==から==、傘[かさ]を持[も]ちます。',
     reason:'**から** selalu menempel di **belakang sebabnya**, bukan di belakang akibatnya!',
    },
    {
     kind:'error',
     badge:'Dalam bentuk biasa, nomina/な wajib pakai だ',
     wrong:'暇[ひま]から、行[い]きます。',
     right:'暇[ひま]==だから==、行[い]きます。',
     reason:'Setelah nomina atau kata sifat な dalam bentuk biasa, wajib sisipkan **だ** sebelum から (**暇[ひま]だから**, **雨[あめ]だから**).',
    },
   ],
  },
  writing:{
   heading:'Coba jelaskan dua keputusanmu dengan alasan memakai から.',
   prompt:'Tulis 2 kalimat memakai Sebab + から、Akibat tentang kebiasaan atau rencanamu hari ini.',
   aids:[
    {ja:'〜ですから',meaning:'karena … (sopan)'},
    {ja:'〜ますから',meaning:'karena … (verba sopan)'},
    {ja:'時間[じかん]がありませんから',meaning:'karena tidak ada waktu'},
    {ja:'安[やす]いですから',meaning:'karena murah'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menempelkan から di ujung klausa SEBAB (bukan akibat).',
    'Memakai です atau だ secara tepat setelah nomina/kata sifat な.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Urutan',value:'Sebab + ==から==、Akibat',isJa:true},
    {key:'Sopan',value:'V ます / い-adj です / N です + ==から==',isJa:true},
    {key:'Biasa',value:'V る / い-adj / N ==だ== + ==から==',isJa:true},
    {key:'Jawab “kenapa?”',value:'Alasan + ==から== (です)。',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Tempelkan **から** selalu di belakang **sebabnya** (bukan akibatnya), dan dalam bentuk biasa nomina/な wajib memakai **だから**.',
   reminder:{ja:'時間[じかん]がありません==から==、タクシーで行[い]きます。',translation:'Karena tidak ada waktu, saya pergi naik taksi.'},
   relatedTitle:'Pasangan sebab-akibat',
   related:[
    {ja:'どうして / なぜ',meaning:'menanyakan “mengapa?”'},
    {ja:'V てから',meaning:'setelah melakukan V (urutan)'},
    {ja:'〜が',meaning:'tetapi (kontras)'},
   ],
  },
  practiceLead:'Pastikan から menempel tepat di akhir klausa alasan (sebab dulu → akibat kemudian) dengan bentuk sambung yang tepat.',
 },

 G108:{
  id:'G108',
  strandLabel:'Sebab-Akibat · Menanyakan Alasan',
  meaning:{
   heading:'Menanyakan “Kenapa / Mengapa?” dengan どうして (lisan) dan なぜ (lebih formal).',
   lead:'Mau tahu alasan temanmu belajar bahasa Jepang atau kenapa seseorang telat? Taruh **どうして** di awal pertanyaan—kata tanya alasan paling ramah dan serbaguna di percakapan sehari-hari! Versinya yang lebih resmi atau tertulis adalah **なぜ**.',
   beforeAfter:{
    beforeLabel:'Pertanyaan ya/tidak biasa',
    beforeText:'日本語[にほんご]を勉強[べんきょう]していますか。',
    beforeIsJapanese:true,
    beforeSub:'Apakah kamu belajar bahasa Jepang?',
    afterLabel:'Menanyakan alasannya (どうして)',
    afterJa:'==どうして==日本語[にほんご]を勉強[べんきょう]していますか。',
    afterSub:'Kenapa kamu belajar bahasa Jepang?',
   },
   breakdownTitle:'Bedah percakapan · tanya dengan どうして, jawab dengan 〜から',
   tokens:[
    {ja:'==どうして==',role:'Kata tanya alasan',literal:'kenapa?',focus:true},
    {ja:'昨日[きのう]休[やす]みましたか',role:'Kejadian yang ditanya',literal:'kemarin absen?'},
    {ja:'… ==から==。',role:'Pasangan jawaban',literal:'karena …',focus:true},
   ],
  },
  formation:{
   heading:'Letakkan どうして atau なぜ di awal kalimat tanya.',
   lead:'Ada tiga tingkat kesopanan untuk “kenapa?”: **なんで** (akrab ke teman), **どうして** (standar sopan & paling aman di N5), dan **なぜ** (resmi, artikel, pidato, atau nada sedikit serius).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'==どうして== / ==なぜ==',label:'Kenapa / mengapa',focus:true},
    {form:'Kalimat tanya + か。',label:'Hal yang ditanyakan alasannya'},
   ],
   workedParts:['==どうして==','今日[きょう]、早[はや]く帰[かえ]りますか。'],
   workedTranslation:'Kenapa hari ini kamu pulang lebih awal?',
   tables:[
    {
     heading:'Memilih どうして vs なぜ vs なんで sesuai situasi',
     headers:['Kata tanya','Tingkat gaya','Contoh kalimat'],
     rows:[
      {cells:['==どうして==','Standar sopan & hangat','==どうして==この仕事[しごと]を選[えら]びましたか。'],jaCols:[0,2],badge:{text:'Utama N5',tone:'mint'}},
      {cells:['==なぜ==','Formal / tulisan / berita','==なぜ==その店[みせ]は人気[にんき]がありますか。'],jaCols:[0,2],badge:{text:'Formal',tone:'sand'}},
      {cells:['なんで','Santai sesama teman','なんで来[こ]なかったの？'],jaCols:[0,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'==どうして==傘[かさ]を持[も]っていますか。',translation:'Kenapa kamu membawa payung?'},
    {speaker:'B',ja:'午後[ごご]から雨[あめ]が降[ふ]ります==から==。',translation:'Soalnya mulai siang nanti akan turun hujan.'},
   ],
  },
  examples:{
   heading:'Pasangan wajib: pertanyaan どうして / なぜ selalu mengundang jawaban 〜から.',
   lead:'Kalau lawan bicara bertanya singkat **どうしてですか** (“Kenapa memangnya?”), kamu langsung bisa menjawab satu klausa alasan ditutup **から** (**安[やす]いですから** = “Soalnya murah”).',
   sentence:{
    label:'Kalimat · Bertanya alasan dengan ramah',
    ja:'==どうして==日本[にほん]の料理[りょうり]が好[す]きですか。',
    translation:'Kenapa kamu suka masakan Jepang?',
    note:'どうして terdengar ramah dan penuh rasa ingin tahu, tidak terasa menginterogasi.',
   },
   dialogue:{
    label:'Percakapan · Menanyakan alasan memilih kota',
    turns:[
     {speaker:'A',ja:'==どうして==京都[きょうと]に住[す]みたいですか。',translation:'Kenapa kamu ingin tinggal di Kyoto?'},
     {speaker:'B',ja:'古[ふる]いお寺[てら]が多[おお]くて、静[しず]かです==から==。',translation:'Karena banyak kuil tua dan suasananya tenang.'},
    ],
    note:'Lihat pasangan rapinya: tanya memakai どうして, jawab ditutup から.',
   },
   reading:{
    label:'Bacaan singkat · Survei kecil di kelas bahasa',
    ja:'先生[せんせい]がみんなに聞[き]きました。「==どうして==日本語[にほんご]を勉強[べんきょう]していますか。」アリさんは「アニメが好[す]きです==から==」と答[こた]えました。リナさんは「日本[にほん]で働[はたら]きたいです==から==」と答[こた]えました。',
    translation:'Guru bertanya kepada semua orang, “Kenapa kalian belajar bahasa Jepang?” Ari menjawab, “Karena saya suka anime.” Rina menjawab, “Karena saya ingin bekerja di Jepang.”',
    note:'Setiap jawaban dari どうして ditutup jelas dengan から.',
   },
   comparison:{
    heading:'どうして (“kenapa?”) vs どう (“bagaimana?”)',
    leftLabel:'どうして',
    rightLabel:'どう / いかが',
    rows:[
     {aspect:'Menanyakan apa?',left:'**Alasan / sebab** (“kenapa?”)',right:'**Kesan / pendapat / cara** (“bagaimana?”)'},
     {aspect:'Contoh',left:'==どうして==遅[おく]れましたか。',right:'日本[にほん]の生活[せいかつ]は==どうですか==。',ja:true},
     {aspect:'Jawaban',left:'Alasan + **から**',right:'Kata sifat (楽[たの]しいです, など)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan tertukar どうして dengan どう',
     wrong:'どう遅[おく]れましたか。',
     right:'==どうして==遅[おく]れましたか。',
     reason:'Untuk menanyakan “kenapa/mengapa”, kata tanyanya adalah **どうして** (atau なぜ), bukan どう (“bagaimana”).',
    },
    {
     kind:'boundary',
     badge:'Jawaban どうして sebaiknya ditutup から',
     wrong:'熱[ねつ]がありました。',
     right:'熱[ねつ]がありました==から==。',
     reason:'Saat menjawab pertanyaan どうして secara langsung, menambahkan **から** di ujung membuat hubungannya (“soalnya…”) terdengar jauh lebih alami.',
    },
   ],
  },
  writing:{
   heading:'Coba buat satu pasang tanya–jawab alasan memakai どうして dan から.',
   prompt:'Tulis 2 pertanyaan memakai どうして (atau なぜ) dan sertakan jawaban singkatnya memakai から.',
   aids:[
    {ja:'どうして〜ですか',meaning:'kenapa …?'},
    {ja:'なぜ〜ですか',meaning:'mengapa …? (formal)'},
    {ja:'〜ですから',meaning:'karena …'},
    {ja:'好[す]きですから',meaning:'karena suka'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Memakai どうして atau なぜ (bukan どう) untuk menanyakan alasan.',
    'Menjawab alasan dengan penutup から secara alami.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sehari-hari',value:'==どうして== 〜ますか / ですか',isJa:true},
    {key:'Lebih formal',value:'==なぜ== 〜ますか / ですか',isJa:true},
    {key:'Tanya singkat',value:'==どうしてですか==。（“Kenapa?”）',isJa:true},
    {key:'Pasangan jawab',value:'Alasan + ==から==。',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan tertukar **どうして** (“kenapa?”) dengan **どう** (“bagaimana?”), dan biasakan menutup jawaban alasan dengan **から**.',
   reminder:{ja:'==どうして==日本語[にほんご]を勉強[べんきょう]していますか。',translation:'Kenapa kamu belajar bahasa Jepang?'},
   relatedTitle:'Pasangan sebab-akibat',
   related:[
    {ja:'〜から (理由[りゆう])',meaning:'karena … (memberi alasan)'},
    {ja:'どうですか',meaning:'bagaimana? (pendapat/kesan)'},
    {ja:'どうでしたか',meaning:'bagaimana tadi? (lampau)'},
   ],
  },
  practiceLead:'Pilih どうして (percakapan) atau なぜ (lebih formal) untuk menanyakan alasan, dan pasangkan jawabannya dengan から.',
 },
};
