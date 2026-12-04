export default {
 G061:{
  id:'G061',
  strandLabel:'Kata Kerja · Lampau Sopan',
  meaning:{
   heading:'Menceritakan kegiatan yang sudah dilakukan dengan V ました.',
   lead:'Untuk bercerita tentang kemarin, minggu lalu, atau apa yang baru saja selesai, kamu cukup mengganti **ます** di belakang kata kerja menjadi **ました**. Satu aturan bersih untuk semua kata kerja!',
   beforeAfter:{
    beforeLabel:'Kebiasaan / rencana (～ます)',
    beforeText:'毎日[まいにち]、コーヒーを飲[の]みます。',
    beforeIsJapanese:true,
    beforeSub:'Setiap hari saya minum kopi.',
    afterLabel:'Sudah dilakukan (ます → ました)',
    afterJa:'今朝[けさ]、コーヒーを飲[の]==みました==。',
    afterSub:'Tadi pagi saya minum kopi.',
   },
   breakdownTitle:'Bedah kalimat · akar kata kerja utuh, hanya ます → ました',
   tokens:[
    {ja:'昨日[きのう]、',role:'Waktu lampau',literal:'kemarin'},
    {ja:'映画[えいが]を',role:'Objek',literal:'film'},
    {ja:'見[み]==ました==',role:'Lampau sopan',literal:'menonton / sudah menonton',focus:true},
   ],
  },
  formation:{
   heading:'Ganti ます → ました untuk semua kelompok kata kerja tanpa pengecualian.',
   lead:'Kapan pun kamu sudah tahu bentuk **～ます**, bentuk lampaunya langsung ketemu—tidak ada satu pun pengecualian di Kelompok 1, 2, maupun 3.',
   chainTitle:'Perubahan sekarang → lampau',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'食[た]べます / 行[い]きます'},
    {form:'V ==ました==',label:'Sudah dilakukan (lampau)',focus:true},
   ],
   tables:[
    {
     heading:'Contoh ubahan ～ます → ～ました & kata waktu lampau',
     headers:['Sekarang / Depan','Lampau sopan','Contoh waktu lampau'],
     rows:[
      {cells:['食[た]べます','食[た]べ==ました==','昨日[きのう] (kemarin)'],jaCols:[0,1]},
      {cells:['行[い]きます','行[い]き==ました==','先週[せんしゅう] (minggu lalu)'],jaCols:[0,1]},
      {cells:['します','し==ました==','先月[せんげつ] (bulan lalu)'],jaCols:[0,1]},
      {cells:['来[き]ます','来[き]==ました==','去年[きょねん] (tahun lalu)'],jaCols:[0,1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'週末[しゅうまつ]、何[なに]をし==ました==か。',translation:'Akhir pekan kemarin kamu ngapain?'},
    {speaker:'B',ja:'友達[ともだち]と買[か]い物[もの]をし==ました==。',translation:'Saya belanja bersama teman.'},
   ],
  },
  examples:{
   heading:'Jantung utama untuk bercerita tentang liburan dan akhir pekan.',
   lead:'Tambahkan kata waktu lampau seperti **昨日[きのう]** (kemarin), **今朝[けさ]** (tadi pagi), atau **先週[せんしゅう]** (minggu lalu) agar alur ceritamu langsung jelas.',
   sentence:{
    label:'Kalimat · Cerita perjalanan',
    ja:'先月[せんげつ]、家族[かぞく]と京都[きょうと]へ行[い]==きました==。',
    translation:'Bulan lalu saya pergi ke Kyoto bersama keluarga.',
    note:'Perhatikan 先月[せんげつ] (waktu relatif) berdiri tanpa に.',
   },
   dialogue:{
    label:'Percakapan · Mengecek apakah sudah selesai',
    turns:[
     {speaker:'A',ja:'もう昼[ひる]ごはんを食[た]べ==ました==か。',translation:'Apakah kamu sudah makan siang?'},
     {speaker:'B',ja:'はい、もう食[た]べ==ました==。',translation:'Ya, sudah makan.'},
    ],
    note:'もう + V ました berarti “sudah melakukan …”. Kalau belum, jawabnya いいえ、まだです (“Belum”).',
   },
   reading:{
    label:'Bacaan singkat · Hari Minggu kemarin',
    ja:'昨日[きのう]、朝[あさ]九時[くじ]に起[お]==きました==。公園[こうえん]を散歩[さんぽ]し==ました==。午後[ごご]はカフェで本[ほん]を読[よ]==みました==。',
    translation:'Kemarin saya bangun jam sembilan pagi. Saya jalan-jalan santai di taman. Siangnya saya membaca buku di kafe.',
    note:'Setiap kegiatan yang sudah selesai di masa lalu ditutup rapi dengan ～ました.',
   },
   comparison:{
    heading:'V ます (rutinitas / depan) vs V ました (lampau / sudah)',
    leftLabel:'V ます',
    rightLabel:'V ました',
    rows:[
     {aspect:'Waktu',left:'**Setiap hari / besok / akan datang**',right:'**Kemarin / tadi / sudah selesai**'},
     {aspect:'Kata waktu',left:'毎日[まいにち]・明日[あした]・来週[らいしゅう]',right:'昨日[きのう]・今朝[けさ]・先週[せんしゅう]・もう',ja:true},
     {aspect:'Contoh',left:'明日[あした]、勉強[べんきょう]==します==。',right:'昨日[きのう]、勉強[べんきょう]==しました==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Lupa ubah ke lampau saat ada 昨日',
     wrong:'昨日[きのう]、すしを食[た]べます。',
     right:'昨日[きのう]、すしを食[た]べ==ました==。',
     reason:'Begitu ada penanda masa lalu seperti 昨日[きのう], 今朝[けさ], atau 先週[せんしゅう], kata kerja wajib memakai **～ました**.',
    },
    {
     kind:'boundary',
     badge:'Jangan tambah です di belakang ました',
     wrong:'映画[えいが]を見[み]ましたです。',
     right:'映画[えいが]を見[み]==ました==。',
     reason:'～ました sudah sopan dengan sendirinya—jangan pernah menambahkan です lagi.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan kegiatanmu kemarin atau akhir pekan lalu.',
   prompt:'Tulis 2 kalimat memakai V ました tentang apa yang kamu lakukan kemarin atau tadi pagi.',
   aids:[
    {ja:'昨日[きのう]・今朝[けさ]',meaning:'kemarin / tadi pagi'},
    {ja:'行[い]きました',meaning:'pergi (lampau)'},
    {ja:'食[た]べました',meaning:'makan (lampau)'},
    {ja:'買[か]いました',meaning:'membeli (lampau)'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Mengubah akhiran ます menjadi ました tanpa menambahkan です.',
    'Selaras dengan keterangan waktu lampau (昨日[きのう], 今朝[けさ], 先週[せんしゅう]).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Perubahan',value:'V ます → V ==ました==',isJa:true},
    {key:'Sudah …',value:'もう + V ==ました==',isJa:true},
    {key:'Kata waktu',value:'今朝[けさ]・昨日[きのう]・先週[せんしゅう]・去年[きょねん]',isJa:true},
    {key:'Negatif lampau',value:'V ==ませんでした==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu sesuaikan kata kerja dengan keterangan waktu lampau (**昨日[きのう]〜ました**), dan jangan pernah menambahkan **です** setelah ました.',
   reminder:{ja:'昨日[きのう]、友達[ともだち]と映画[えいが]を見[み]==ました==。',translation:'Kemarin saya menonton film bersama teman.'},
   relatedTitle:'Keluarga kala kata kerja sopan',
   related:[
    {ja:'V ませんでした',meaning:'tidak … (lampau)'},
    {ja:'V ます',meaning:'sekarang / depan'},
    {ja:'まだ〜ていません',meaning:'masih belum …'},
   ],
  },
  practiceLead:'Cek keterangan waktunya—jika merujuk kejadian yang sudah lewat, ubah ます menjadi ました tanpa です tambahan.',
 },

 G062:{
  id:'G062',
  strandLabel:'Kata Kerja · Negatif Lampau',
  meaning:{
   heading:'Melaporkan hal yang “tidak dilakukan” di masa lalu dengan V ませんでした.',
   lead:'Kalau kemarin kamu **tidak pergi**, **tidak belajar**, atau **tidak membeli apa-apa**, cukup tambahkan **でした** di belakang bentuk negatif **～ません** → **～ませんでした**.',
   beforeAfter:{
    beforeLabel:'Negatif sekarang / kebiasaan (～ません)',
    beforeText:'朝[あさ]ごはんを食[た]べません。',
    beforeIsJapanese:true,
    beforeSub:'Saya tidak makan sarapan (kebiasaan).',
    afterLabel:'Tambahkan でした (lampau negatif)',
    afterJa:'今朝[けさ]、朝[あさ]ごはんを食[た]べ==ませんでした==。',
    afterSub:'Tadi pagi saya tidak makan sarapan.',
   },
   breakdownTitle:'Bedah kalimat · ～ません + でした = tidak melakukan (lampau)',
   tokens:[
    {ja:'昨日[きのう]、',role:'Waktu lampau',literal:'kemarin'},
    {ja:'どこへも',role:'Tidak ke mana-mana',literal:'ke mana pun'},
    {ja:'行[い]き==ませんでした==',role:'Negatif lampau',literal:'tidak pergi',focus:true},
   ],
  },
  formation:{
   heading:'Tambahkan でした tepat di belakang V ません.',
   lead:'Sama sekali tidak ada pengecualian! Semua kata kerja—Kelompok 1, 2, dan 3—cukup menggandengkan **ません + でした** menjadi **ませんでした**.',
   chainTitle:'Perubahan negatif sekarang → negatif lampau',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'見[み]ます'},
    {form:'V ません',label:'見[み]ません (tidak)'},
    {form:'V ==ませんでした==',label:'見[み]ませんでした (tadi/kemarin tidak)',focus:true},
   ],
   tables:[
    {
     heading:'Contoh ubahan ～ません → ～ませんでした',
     headers:['Negatif sekarang','Negatif lampau','Arti lampau'],
     rows:[
      {cells:['行[い]きません','行[い]き==ませんでした==','tidak pergi (kemarin)'],jaCols:[0,1]},
      {cells:['食[た]べません','食[た]べ==ませんでした==','tidak makan (tadi)'],jaCols:[0,1]},
      {cells:['しません','し==ませんでした==','tidak melakukan'],jaCols:[0,1]},
      {cells:['来[き]ません','来[き]==ませんでした==','tidak datang'],jaCols:[0,1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'昨日[きのう]、テレビを見[み]ましたか。',translation:'Kemarin apakah kamu menonton TV?'},
    {speaker:'B',ja:'いいえ、見[み]==ませんでした==。早[はや]く寝[ね]ました。',translation:'Tidak, saya tidak menonton. Saya tidur lebih awal.'},
   ],
  },
  examples:{
   heading:'Memakai 何[なに]も dan どこへも dalam kalimat lampau negatif.',
   lead:'Dua kalimat paling berguna saat bercerita akhir pekan santai di rumah: **どこへも行[い]きませんでした** dan **何[なに]もしませんでした**.',
   sentence:{
    label:'Kalimat · Akhir pekan santai di rumah',
    ja:'日曜日[にちようび]はどこへも行[い]き==ませんでした==。',
    translation:'Hari Minggu saya tidak pergi ke mana-mana.',
    note:'どこへも (atau どこも) selalu ditutup bentuk negatif.',
   },
   dialogue:{
    label:'Percakapan · Menanyakan oleh-oleh',
    turns:[
     {speaker:'A',ja:'デパートで何[なに]か買[か]いましたか。',translation:'Apakah kamu beli sesuatu di department store?'},
     {speaker:'B',ja:'いいえ、何[なに]も買[か]い==ませんでした==。高[たか]かったですから。',translation:'Tidak, saya tidak beli apa-apa. Soalnya mahal.'},
    ],
    note:'Perhatikan pasangan 何[なに]か (sesuatu, di pertanyaan) → 何[なに]も〜ませんでした (tidak apa-apa, di jawaban negatif).',
   },
   reading:{
    label:'Bacaan singkat · Kemarin lembur',
    ja:'昨日[きのう]はとても忙[いそが]しかったです。昼[ひる]ごはんも食[た]べ==ませんでした==。夜[よる]は疲[つか]れましたから、勉強[べんきょう]もし==ませんでした==。',
    translation:'Kemarin saya sangat sibuk. Makan siang pun tidak sempat makan. Malamnya karena lelah, belajar pun tidak saya lakukan.',
    note:'Memakai ～ませんでした menyampaikan dengan jelas hal-hal yang batal atau tidak dilakukan kemarin.',
   },
   comparison:{
    heading:'V ません (sekarang/kebiasaan) vs V ませんでした (lampau)',
    leftLabel:'V ません',
    rightLabel:'V ませんでした',
    rows:[
     {aspect:'Waktu',left:'**Tidak (kebiasaan / akan datang)**',right:'**Tidak (di kejadian masa lalu)**'},
     {aspect:'Contoh',left:'明日[あした]、行[い]き==ません==。',right:'昨日[きのう]、行[い]き==ませんでした==。',ja:true},
     {aspect:'Jawab ましたか',left:'Salah untuk pertanyaan lampau',right:'**Pasangan tepat** untuk いいえ + pertanyaan ましたか'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan bilang ましたません',
     wrong:'昨日[きのう]、勉強[べんきょう]しましたません。',
     right:'昨日[きのう]、勉強[べんきょう]し==ませんでした==。',
     reason:'Negatif lampau dibentuk dari **ません + でした**, bukan ました + ません.',
    },
    {
     kind:'boundary',
     badge:'Jawab pertanyaan lampau tetap harus lampau',
     wrong:'いいえ、買[か]いません。',
     right:'いいえ、買[か]い==ませんでした==。',
     reason:'Kalau ditanya dengan bentuk lampau (買[か]いましたか), jawaban negatifnya wajib tetap lampau (**買[か]いませんでした**).',
    },
   ],
  },
  writing:{
   heading:'Coba laporkan hal yang tidak kamu lakukan kemarin.',
   prompt:'Tulis 2 kalimat memakai V ませんでした (coba gunakan 何[なに]も atau どこへも pada salah satunya).',
   aids:[
    {ja:'昨日[きのう]・今朝[けさ]',meaning:'kemarin / tadi pagi'},
    {ja:'どこへも',meaning:'ke mana pun (negatif)'},
    {ja:'何[なに]も',meaning:'apa pun (negatif)'},
    {ja:'〜ませんでした',meaning:'tidak … (lampau)'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan bentuk V ませんでした dengan tepat (bukan ましたません).',
    'Sesuai dengan keterangan waktu lampau.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V ません + でした → V ==ませんでした==',isJa:true},
    {key:'Tidak ke mana-mana',value:'どこへも行[い]き==ませんでした==',isJa:true},
    {key:'Tidak ngapa-ngapain',value:'何[なに]もし==ませんでした==',isJa:true},
    {key:'Jawab ましたか',value:'いいえ、V ==ませんでした==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu bentuk dari **ません + でした** (bukan ましたません), dan jaga kala lampau saat menjawab pertanyaan **ましたか**.',
   reminder:{ja:'昨日[きのう]はどこへも行[い]き==ませんでした==。',translation:'Kemarin saya tidak pergi ke mana-mana.'},
   relatedTitle:'Empat bentuk ～ます lengkap',
   related:[
    {ja:'V ます / V ません',meaning:'sekarang & depan'},
    {ja:'V ました',meaning:'lampau positif'},
    {ja:'N じゃありませんでした',meaning:'negatif lampau nomina'},
   ],
  },
  practiceLead:'Pastikan penyangkalan kejadian masa lalu memakai V ませんでした, terutama saat menjawab pertanyaan ましたか.',
 },

 G063:{
  id:'G063',
  strandLabel:'Pola Kalimat · Nomina Lampau',
  meaning:{
   heading:'Menyatakan keadaan, cuaca, atau status di masa lalu dengan N でした.',
   lead:'Kalau kalimat kata benda di masa sekarang ditutup **です** (“hari ini hujan”), untuk masa lalu cukup ganti です menjadi **でした** (“kemarin hujan”).',
   beforeAfter:{
    beforeLabel:'Sekarang (N です)',
    beforeText:'今日[きょう]は雨[あめ]です。',
    beforeIsJapanese:true,
    beforeSub:'Hari ini hujan.',
    afterLabel:'Masa lalu (です → でした)',
    afterJa:'昨日[きのう]は雨[あめ]==でした==。',
    afterSub:'Kemarin hujan.',
   },
   breakdownTitle:'Bedah kalimat · kata bendanya tidak berubah, hanya です → でした',
   tokens:[
    {ja:'昨日[きのう]は',role:'Waktu lampau',literal:'kemarin'},
    {ja:'雨[あめ]',role:'Kata benda',literal:'hujan'},
    {ja:'==でした==',role:'Lampau sopan',literal:'adalah (lampau)',focus:true},
   ],
  },
  formation:{
   heading:'Tukar です dengan でした tepat di belakang kata benda.',
   lead:'Sangat sering dipakai untuk **cuaca kemarin** (雨[あめ]でした, 晴[は]れでした), **hari libur** (休[やす]みでした), **profesi dulu** (学生[がくせい]でした), dan **jumlah/harga lalu**.',
   chainTitle:'Perubahan sekarang → lampau nomina',
   chainKind:'transform',
   steps:[
    {form:'N + です',label:'Sekarang (休[やす]みです)'},
    {form:'N + ==でした==',label:'Masa lalu (休[やす]みでした)',focus:true},
   ],
   tables:[
    {
     heading:'Situasi harian memakai N でした',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {cells:['Cuaca lalu','昨日[きのう]はいい天気[てんき]==でした==。','Kemarin cuacanya cerah.'],jaCols:[1]},
      {cells:['Hari libur lalu','日曜日[にちようび]は休[やす]み==でした==。','Hari Minggu kemarin libur.'],jaCols:[1]},
      {cells:['Status dulu','去年[きょねん]まで学生[がくせい]==でした==。','Sampai tahun lalu saya pelajar.'],jaCols:[1],badge:{text:'Dulu',tone:'mint'}},
      {cells:['Ulang tahun / acara','昨日[きのう]は母[はは]の誕生日[たんじょうび]==でした==。','Kemarin ulang tahun ibu.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'先週[せんしゅう]のテストはどう==でした==か。',translation:'Ujian minggu lalu bagaimana?'},
    {speaker:'B',ja:'少[すこ]し難[むずか]しかったです。',translation:'Agak sulit.'},
   ],
  },
  examples:{
   heading:'Ringkas dan sangat sering dipakai dalam obrolan “kemarin gimana?”.',
   lead:'Perhatikan juga kata tanya **どうでしたか** (“Kemarin bagaimana?”)—pertanyaan pembuka favorit setiap Senin pagi di kantor atau kelas!',
   sentence:{
    label:'Kalimat · Menceritakan cuaca liburan',
    ja:'京都[きょうと]の天気[てんき]は晴[は]れ==でした==。',
    translation:'Cuaca di Kyoto kemarin cerah.',
    note:'晴[は]れ (cerah), 曇[くも]り (mendung), dan 雨[あめ] (hujan) adalah kata benda, jadi lampaunya memakai でした.',
   },
   dialogue:{
    label:'Percakapan · Bertanya tentang liburan',
    turns:[
     {speaker:'A',ja:'沖縄[おきなわ]旅行[りょこう]はどう==でした==か。',translation:'Liburan ke Okinawa kemarin bagaimana?'},
     {speaker:'B',ja:'最高[さいこう]==でした==！天気[てんき]も毎日[まいにち]晴[は]れ==でした==。',translation:'Luar biasa! Cuacanya juga cerah setiap hari.'},
    ],
    note:'どうでしたか dipakai untuk menanyakan kesan kejadian yang sudah berlalu.',
   },
   reading:{
    label:'Bacaan singkat · Cerita singkat pekerjaan',
    ja:'私[わたし]は三年前[さんねんまえ]まで大学生[だいがくせい]==でした==。今[いま]は東京[とうきょう]の会社員[かいしゃいん]です。先週[せんしゅう]は出張[しゅっちょう]==でした==。',
    translation:'Sampai tiga tahun lalu saya mahasiswa. Sekarang saya karyawan di Tokyo. Minggu lalu saya dinas luar kota.',
    note:'Kontras でした (dulu) vs です (sekarang) membuat lini masa cerita langsung terbaca.',
   },
   comparison:{
    heading:'N です (sekarang) vs N でした (masa lalu)',
    leftLabel:'N + です',
    rightLabel:'N + でした',
    rows:[
     {aspect:'Waktu',left:'**Sekarang / umum**',right:'**Masa lalu** (dulu / kemarin / tadi)'},
     {aspect:'Contoh',left:'今日[きょう]は休[やす]み==です==。',right:'昨日[きのう]は休[やす]み==でした==。',ja:true},
     {aspect:'Negatif',left:'じゃありません',right:'==じゃありませんでした==',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai ました untuk nomina',
     wrong:'昨日[きのう]は雨[あめ]ました。',
     right:'昨日[きのう]は雨[あめ]==でした==。',
     reason:'雨[あめ] adalah kata benda, bukan kata kerja—lampau sopannya **でした**, bukan ました.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai でした pada kata sifat い',
     wrong:'昨日[きのう]は暑[あつ]いでした。',
     right:'昨日[きのう]は暑[あつ]==かったです==。',
     reason:'Kata sifat い punya bentuk lampau sendiri (**暑[あつ]かったです**)—tidak pernah memakai いでした.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan cuaca atau keadaan kemarin dengan でした.',
   prompt:'Tulis 2 kalimat memakai N でした tentang cuaca kemarin, hari libur lalu, atau statusmu beberapa tahun lalu.',
   aids:[
    {ja:'昨日[きのう]は',meaning:'kemarin'},
    {ja:'雨[あめ]・晴[は]れ',meaning:'hujan / cerah'},
    {ja:'休[やす]みでした',meaning:'libur (lampau)'},
    {ja:'学生[がくせい]でした',meaning:'pelajar (dulu)'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Mengganti です menjadi でした untuk kata benda di masa lalu.',
    'Tidak menempelkan でした di belakang kata sifat い.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'N + ==でした==',isJa:true},
    {key:'Tanya kesan',value:'N はどう==でした==か (“Bagaimana … kemarin?”)',isJa:true},
    {key:'Cuaca lalu',value:'雨[あめ]==でした== · 晴[は]れ==でした== · 曇[くも]り==でした==',isJa:true},
    {key:'Negatif lalu',value:'N + ==じゃありませんでした==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'**でした** dipakai untuk **kata benda** dan **kata sifat な**—bukan untuk kata kerja (ました) atau kata sifat い (かったです).',
   reminder:{ja:'昨日[きのう]は雨[あめ]==でした==。',translation:'Kemarin hujan.'},
   relatedTitle:'Pasangan lampau nomina',
   related:[
    {ja:'N じゃありませんでした',meaning:'bukan (lampau)'},
    {ja:'な形容詞[けいようし]でした',meaning:'lampau sifat な'},
    {ja:'い形容詞[けいようし]かったです',meaning:'lampau sifat い'},
   ],
  },
  practiceLead:'Gunakan でした untuk menyatakan keadaan kata benda di masa lalu, dan jangan menempelkannya ke kata sifat い.',
 },

 G064:{
  id:'G064',
  strandLabel:'Pola Kalimat · Negatif Lampau Nomina',
  meaning:{
   heading:'Menyangkal keadaan atau status masa lalu dengan N じゃありませんでした.',
   lead:'Untuk bilang **“kemarin bukan hujan”** atau **“kemarin bukan hari libur”**, cukup tambahkan **でした** di belakang penyangkalan sopan **じゃありません** (atau versi formalnya **ではありませんでした**).',
   beforeAfter:{
    beforeLabel:'Positif lampau (N でした)',
    beforeText:'昨日[きのう]は雨[あめ]でした。',
    beforeIsJapanese:true,
    beforeSub:'Kemarin hujan.',
    afterLabel:'Diubah jadi negatif lampau',
    afterJa:'昨日[きのう]は雨[あめ]==じゃありませんでした==。',
    afterSub:'Kemarin tidak hujan.',
   },
   breakdownTitle:'Bedah kalimat · negatif sopan (じゃありません) + lampau (でした)',
   tokens:[
    {ja:'昨日[きのう]は',role:'Waktu lampau',literal:'kemarin'},
    {ja:'休[やす]み',role:'Kata benda',literal:'libur'},
    {ja:'==じゃありませんでした==',role:'Bukan (lampau sopan)',literal:'bukanlah (kemarin)',focus:true},
   ],
  },
  formation:{
   heading:'Tambahkan でした di akhir bentuk negatif.',
   lead:'Perhatikan bahwa pola ini **berlaku ganda**: persis sama untuk **kata benda** (雨[あめ]じゃありませんでした) maupun **kata sifat な** (暇[ひま]じゃありませんでした)!',
   chainTitle:'Perubahan bentuk sopan kata benda',
   chainKind:'transform',
   steps:[
    {form:'N + です',label:'Sekarang positif'},
    {form:'N + じゃありません',label:'Sekarang negatif'},
    {form:'N + ==じゃありませんでした==',label:'Lampau negatif',focus:true},
   ],
   tables:[
    {
     heading:'Tiga variasi sopan untuk negatif lampau nomina',
     headers:['Gaya','Bentuk','Contoh'],
     rows:[
      {cells:['Sopan lisan','N + ==じゃありませんでした==','昨日[きのう]は雨[あめ]==じゃありませんでした==。'],jaCols:[1,2],badge:{text:'Lisan',tone:'mint'}},
      {cells:['Sopan formal','N + ==ではありませんでした==','昨日[きのう]は雨[あめ]==ではありませんでした==。'],jaCols:[1,2]},
      {cells:['Sopan kasual','N + ==じゃなかったです==','昨日[きのう]は雨[あめ]==じゃなかったです==。'],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'昨日[きのう]は休[やす]みでしたか。',translation:'Apakah kemarin hari libur?'},
    {speaker:'B',ja:'いいえ、休[やす]み==じゃありませんでした==。仕事[しごと]でした。',translation:'Bukan, kemarin bukan libur. Saya kerja.'},
   ],
  },
  examples:{
   heading:'Dipakai untuk meluruskan info tentang hari, cuaca, atau masa lalu.',
   lead:'Walau terlihat panjang saat dibaca pertama kali, ucapkan sebagai dua potongan ringan: **じゃありません** + **でした**—langsung lancar di lidah!',
   sentence:{
    label:'Kalimat · Meluruskan jadwal kemarin',
    ja:'昨日[きのう]のテストは漢字[かんじ]のテスト==じゃありませんでした==。',
    translation:'Ujian kemarin bukan ujian kanji.',
    note:'Jelas membedakan bahwa yang dibahas adalah kejadian kemarin (lampau).',
   },
   dialogue:{
    label:'Percakapan · Menanyakan cuaca liburan',
    turns:[
     {speaker:'A',ja:'日曜日[にちようび]、海[うみ]は雨[あめ]でしたか。',translation:'Hari Minggu di pantai apakah hujan?'},
     {speaker:'B',ja:'いいえ、雨[あめ]==じゃありませんでした==。とてもいい天気[てんき]でしたよ。',translation:'Tidak, tidak hujan. Cuacanya sangat cerah lho.'},
    ],
    note:'Langsung sangkal dengan じゃありませんでした, lalu lengkapi dengan fakta sebenarnya memakai でした.',
   },
   reading:{
    label:'Bacaan singkat · Foto lama di album',
    ja:'これは五年前[ごねんまえ]の写真[しゃしん]です。そのとき、私[わたし]はまだ会社員[かいしゃいん]==ではありませんでした==。大学生[だいがくせい]でした。',
    translation:'Ini foto lima tahun lalu. Waktu itu saya belum jadi karyawan perusahaan. Saya masih mahasiswa.',
    note:'Dalam teks tertulis atau presentasi, ではありませんでした terdengar paling rapi.',
   },
   comparison:{
    heading:'N じゃありません (sekarang) vs N じゃありませんでした (lampau)',
    leftLabel:'N じゃありません',
    rightLabel:'N じゃありませんでした',
    rows:[
     {aspect:'Waktu',left:'**Sekarang / saat ini**',right:'**Masa lalu** (kemarin / dulu)'},
     {aspect:'Contoh',left:'今日[きょう]は休[やす]み==じゃありません==。',right:'昨日[きのう]は休[やす]み==じゃありませんでした==。',ja:true},
     {aspect:'Kunci',left:'Tanpa でした',right:'**Wajib tambah でした di akhir**'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Lupa menambahkan でした',
     wrong:'昨日[きのう]は雨[あめ]じゃありません。',
     right:'昨日[きのう]は雨[あめ]==じゃありませんでした==。',
     reason:'Karena subjek waktunya 昨日[きのう] (kemarin), wajib menutupnya dengan **でした** di akhir.',
    },
    {
     kind:'error',
     badge:'Jangan bilang でしたじゃありません',
     wrong:'休[やす]みでしたじゃありません。',
     right:'休[やす]み==じゃありませんでした==。',
     reason:'Penanda lampau **でした** selalu ditaruh di paling belakang, bukan sebelum じゃありません.',
    },
   ],
  },
  writing:{
   heading:'Coba sangkal lalu luruskan satu fakta masa lalu.',
   prompt:'Tulis 2 kalimat: sangkal satu keadaan kemarin/dulu memakai じゃありませんでした, lalu sebutkan keadaan yang benar memakai でした.',
   aids:[
    {ja:'昨日[きのう]は',meaning:'kemarin'},
    {ja:'去年[きょねん]は',meaning:'tahun lalu'},
    {ja:'じゃありませんでした',meaning:'bukan (lampau)'},
    {ja:'〜でした',meaning:'adalah (lampau)'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menempatkan でした di paling akhir (じゃありませんでした / ではありませんでした).',
    'Sesuai dengan konteks waktu masa lalu.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Lisan sopan',value:'N + ==じゃありませんでした==',isJa:true},
    {key:'Formal',value:'N + ==ではありませんでした==',isJa:true},
    {key:'Juga berlaku',value:'Kata sifat な (静[しず]か==じゃありませんでした==)',isJa:true},
    {key:'Urutan',value:'Negatif dulu (じゃありません) → lampau (でした)'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu tutup dengan **でした di paling akhir** (**じゃありませんでした**), bukan でしたじゃありません.',
   reminder:{ja:'昨日[きのう]は雨[あめ]==じゃありませんでした==。',translation:'Kemarin tidak hujan.'},
   relatedTitle:'Tabel lengkap nomina sopan',
   related:[
    {ja:'N です / N でした',meaning:'positif sekarang & lampau'},
    {ja:'N じゃありません',meaning:'negatif sekarang'},
    {ja:'い形容詞[けいようし]くなかったです',meaning:'negatif lampau sifat い'},
   ],
  },
  practiceLead:'Pastikan でした berada di ujung paling akhir (じゃありませんでした / ではありませんでした) untuk menyangkal keadaan masa lalu.',
 },

 G065:{
  id:'G065',
  strandLabel:'Kata Sifat · Lampau Sifat い',
  meaning:{
   heading:'Menceritakan kesan masa lalu untuk kata sifat い dengan ～かったです.',
   lead:'Hati-hati—kata sifat い **tidak memakai でした** untuk masa lalu! Cukup buang huruf **い** paling belakang, ganti jadi **かったです** (“kemarin panas” = 暑[あつ]==かったです==).',
   beforeAfter:{
    beforeLabel:'Sekarang (～いです)',
    beforeText:'今日[きょう]は暑[あつ]==い==です。',
    beforeIsJapanese:true,
    beforeSub:'Hari ini panas.',
    afterLabel:'Lampau (い → かったです)',
    afterJa:'昨日[きのう]は暑[あつ]==かったです==。',
    afterSub:'Kemarin panas.',
   },
   breakdownTitle:'Bedah kalimat · perubahan terjadi di dalam kata sifatnya, bukan di です',
   tokens:[
    {ja:'旅行[りょこう]は',role:'Pengalaman lalu',literal:'perjalanannya'},
    {ja:'とても楽[たの]し==かった==',role:'Sifat い lampau',literal:'sangat seru',focus:true},
    {ja:'です',role:'Tetap です (bukan でした)',literal:'(sopan)'},
   ],
  },
  formation:{
   heading:'Ubah akhiran い menjadi かったです.',
   lead:'Sama seperti bentuk negatifnya (よくないです), satu-satunya pengecualian di seluruh bahasa Jepang adalah **いい** yang selalu berubah lewat akar よい → **よかったです**.',
   chainTitle:'Perubahan sekarang → lampau sifat い',
   chainKind:'transform',
   steps:[
    {form:'楽[たの]し==い==',label:'Sekarang (seru)'},
    {form:'楽[たの]し + ==かった==',label:'Ganti い → かった'},
    {form:'楽[たの]し==かったです==',label:'Lampau sopan (seru sekali)',focus:true},
   ],
   tables:[
    {
     heading:'Tabel perubahan lampau kata sifat い',
     headers:['Kelompok','Sekarang','Lampau sopan','Arti'],
     rows:[
      {cells:['Reguler','おいし==い==です','おいし==かったです==','enak (tadi/kemarin)'],jaCols:[1,2]},
      {cells:['Reguler','忙[いそが]し==い==です','忙[いそが]し==かったです==','sibuk (kemarin)'],jaCols:[1,2]},
      {cells:['Reguler','高[たか]==い==です','高[たか]==かったです==','mahal (dulu)'],jaCols:[1,2]},
      {cells:['Pengecualian','==いい==です','==よかったです==','bagus / syukurlah'],jaCols:[1,2],badge:{text:'Wajib hafal!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'週末[しゅうまつ]の旅行[りょこう]はどうでしたか。',translation:'Liburan akhir pekanmu bagaimana?'},
    {speaker:'B',ja:'とても楽[たの]し==かったです==！天気[てんき]も==よかったです==。',translation:'Sangat seru! Cuacanya juga bagus.'},
   ],
  },
  examples:{
   heading:'Wajib dikuasai untuk bercerita soal makanan, film, cuaca, dan liburan.',
   lead:'Ungkapan **よかったです** bukan cuma berarti “bagus”, tapi juga sangat sering dipakai sendiri untuk bilang **“Syukurlah!”** saat mendengar kabar baik.',
   sentence:{
    label:'Kalimat · Mengomentari film yang sudah ditonton',
    ja:'昨日[きのう]見[み]た映画[えいが]はとても面白[おもしろ]==かったです==。',
    translation:'Film yang saya tonton kemarin sangat menarik.',
    note:'Perhatikan です di akhir tetap です, bukan でした!',
   },
   dialogue:{
    label:'Percakapan · Selesai makan di restoran',
    turns:[
     {speaker:'A',ja:'お寿司[すし]はどうでしたか。',translation:'Sushinya tadi bagaimana?'},
     {speaker:'B',ja:'本当[ほんとう]においし==かったです==！また行[い]きたいです。',translation:'Beneran enak banget! Saya mau ke sana lagi.'},
    ],
    note:'Begitu makan selesai, pujian selalu berubah dari おいしいです menjadi おいしかったです.',
   },
   reading:{
    label:'Bacaan singkat · Mendaki gunung minggu lalu',
    ja:'先週[せんしゅう]の日曜日[にちようび]、友達[ともだち]と山[やま]へ登[のぼ]りました。朝[あさ]は少[すこ]し寒[さむ]==かったです==が、天気[てんき]が==よかったです==。景色[けしき]がとても美[うつく]し==かったです==。',
    translation:'Minggu lalu saya mendaki gunung bersama teman. Paginya agak dingin, tapi cuacanya bagus. Pemandangannya sangat indah.',
    note:'Tiga kata sifat い lampau berturut-turut (寒[さむ]かった, よかった, 美[うつく]しかった) menghidupkan cerita.',
   },
   comparison:{
    heading:'Lampau kata sifat い vs Lampau kata sifat な',
    leftLabel:'Kata sifat い',
    rightLabel:'Kata sifat な',
    rows:[
     {aspect:'Cara ubah',left:'Buang い → **かったです**',right:'Akar + **でした**'},
     {aspect:'Contoh',left:'楽[たの]し==かったです==。',right:'静[しず]か==でした==。',ja:true},
     {aspect:'Pengecualian',left:'いい → **よかったです**',right:'きれい → **きれいでした**'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan tulis 〜いでした',
     wrong:'昨日[きのう]のテストは難[むずか]しいでした。',
     right:'昨日[きのう]のテストは難[むずか]し==かったです==。',
     reason:'Kata sifat い tidak pernah diikuti でした—selalu ubah huruf い terakhir menjadi **かったです**.',
    },
    {
     kind:'error',
     badge:'いい wajib jadi よかったです',
     wrong:'昨日[きのう]は天気[てんき]がいかったです。',
     right:'昨日[きのう]は天気[てんき]が==よかったです==。',
     reason:'いい tidak pernah berubah jadi いかった—selalu gunakan **よかったです**.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan pengalaman akhir pekanmu dengan ～かったです.',
   prompt:'Tulis 2 kalimat memakai kata sifat い bentuk lampau (coba gunakan よかったです atau 楽[たの]しかったです).',
   aids:[
    {ja:'楽[たの]しかったです',meaning:'seru (lampau)'},
    {ja:'おいしかったです',meaning:'enak (lampau)'},
    {ja:'よかったです',meaning:'bagus (lampau)'},
    {ja:'忙[いそが]しかったです',meaning:'sibuk (lampau)'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Mengubah akhiran い menjadi かったです (bukan いでした).',
    'Jika memakai いい, menggunakan bentuk よかったです.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Reguler',value:'〜い → 〜==かったです==',isJa:true},
    {key:'Pengecualian',value:'いい → ==よかったです==',isJa:true},
    {key:'Akhir kalimat',value:'Tetap ==です== (bukan でした!)',isJa:true},
    {key:'Arti lain',value:'==よかったです== = “Syukurlah!”',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan pernah menulis **〜いでした** atau **いかったです**—selalu pakai **〜かったです** dan **よかったです**.',
   reminder:{ja:'昨日[きのう]の映画[えいが]はとても面白[おもしろ]==かったです==。',translation:'Film kemarin sangat menarik.'},
   relatedTitle:'Empat bentuk kata sifat い',
   related:[
    {ja:'〜いです / 〜くないです',meaning:'sekarang positif & negatif'},
    {ja:'〜くなかったです',meaning:'lampau negatif'},
    {ja:'な形容詞[けいようし]でした',meaning:'lampau sifat な'},
   ],
  },
  practiceLead:'Ubah huruf い terakhir menjadi かったです (dan いい → よかったです), bukan menambahkan でした.',
 },

 G066:{
  id:'G066',
  strandLabel:'Kata Sifat · Negatif Lampau Sifat い',
  meaning:{
   heading:'Menyangkal kesan masa lalu untuk kata sifat い dengan ～くなかったです.',
   lead:'Mau bilang **“kemarin tidak panas”** atau **“ujiannya tidak sulit”**? Ambil bentuk negatifnya (**〜くない**), lalu ubah い di ujung ない menjadi かった → **〜くなかったです**.',
   beforeAfter:{
    beforeLabel:'Negatif sekarang (～くないです)',
    beforeText:'この問題[もんだい]は難[むずか]し==くない==です。',
    beforeIsJapanese:true,
    beforeSub:'Soal ini tidak sulit.',
    afterLabel:'Diubah jadi lampau (ない → なかった)',
    afterJa:'昨日[きのう]のテストは難[むずか]し==くなかったです==。',
    afterSub:'Ujian kemarin tidak sulit.',
   },
   breakdownTitle:'Bedah perubahan · dua langkah rapi (い → くない → くなかった)',
   tokens:[
    {ja:'難[むずか]し',role:'Akar kata sifat',literal:'sulit'},
    {ja:'==くなかった==',role:'Tidak (lampau)',literal:'tidak … (kemarin)',focus:true},
    {ja:'です',role:'Penutup sopan',literal:'(sopan)'},
   ],
  },
  formation:{
   heading:'Ubah akhiran い menjadi くなかったです.',
   lead:'Rahasianya gampang diingat: karena akhiran **ない** sendiri berakhir dengan い, ia ikut aturan lampau kata sifat い (**ない → なかった**)! Versi lebih formalnya adalah **〜くありませんでした**.',
   chainTitle:'Langkah perubahan negatif lampau sifat い',
   chainKind:'transform',
   steps:[
    {form:'寒[さむ]==い==',label:'Positif (dingin)'},
    {form:'寒[さむ]==くない==',label:'Negatif (tidak dingin)'},
    {form:'寒[さむ]==くなかったです==',label:'Negatif lampau',focus:true},
   ],
   tables:[
    {
     heading:'Tabel lengkap negatif lampau kata sifat い',
     headers:['Sekarang','Negatif sekarang','Negatif lampau sopan','Arti'],
     rows:[
      {cells:['暑[あつ]い','暑[あつ]くないです','暑[あつ]==くなかったです==','tidak panas (kemarin)'],jaCols:[0,1,2]},
      {cells:['高[たか]い','高[たか]くないです','高[たか]==くなかったです==','tidak mahal (dulu)'],jaCols:[0,1,2]},
      {cells:['忙[いそが]しい','忙[いそが]しくないです','忙[いそが]し==くなかったです==','tidak sibuk (kemarin)'],jaCols:[0,1,2]},
      {cells:['いい','よくないです','==よくなかったです==','tidak bagus (kemarin)'],jaCols:[0,1,2],badge:{text:'Pengecualian',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'昨日[きのう]は寒[さむ]かったですか。',translation:'Kemarin apakah dingin?'},
    {speaker:'B',ja:'いいえ、あまり寒[さむ]==くなかったです==。',translation:'Tidak, kemarin tidak begitu dingin.'},
   ],
  },
  examples:{
   heading:'Sangat natural dipadukan dengan あまり saat me-review pengalaman.',
   lead:'Sama seperti bentuk sekarang, menambahkan **あまり** di depan **〜くなかったです** membuat kritik tentang film, cuaca, atau makanan terdengar sopan dan berimbang.',
   sentence:{
    label:'Kalimat · Review restoran kemarin',
    ja:'あのレストランはあまり高[たか]==くなかったです==。',
    translation:'Restoran di sana kemarin tidak begitu mahal.',
    note:'Sangat umum untuk berbagi kesan setelah mengunjungi suatu tempat.',
   },
   dialogue:{
    label:'Percakapan · Setelah ujian',
    turns:[
     {speaker:'A',ja:'漢字[かんじ]のテストは難[むずか]しかったですか。',translation:'Ujian kanjinya tadi sulit?'},
     {speaker:'B',ja:'いいえ、思[おも]ったより難[むずか]し==くなかったです==。',translation:'Enggak kok, tidak sesulit yang saya kira.'},
    ],
    note:'Jawab pertanyaan 〜かったですか secara negatif dengan 〜くなかったです.',
   },
   reading:{
    label:'Bacaan singkat · Liburan singkat',
    ja:'昨日[きのう]は天気[てんき]があまり==よくなかったです==。でも、道[みち]は混[こ]んでいなくて、ホテルも高[たか]==くなかったです==から、楽[たの]しい旅行[りょこう]でした。',
    translation:'Kemarin cuacanya tidak begitu bagus. Tapi jalannya tidak macet dan hotelnya juga tidak mahal, jadi liburannya menyenangkan.',
    note:'Perhatikan よくなかったです (dari いい) dan 高[たか]くなかったです sama-sama memakai penutup です (bukan でした).',
   },
   comparison:{
    heading:'〜くなかったです vs 〜くありませんでした',
    leftLabel:'〜くなかったです',
    rightLabel:'〜くありませんでした',
    rows:[
     {aspect:'Gaya bahasa',left:'**Sopan alami** (paling umum di percakapan)',right:'**Lebih formal** (tulisan, berita, pidato)'},
     {aspect:'Arti',left:'Sama persis',right:'Sama persis'},
     {aspect:'Contoh',left:'高[たか]==くなかったです==。',right:'高[たか]==くありませんでした==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan tulis 〜くないでした',
     wrong:'昨日[きのう]は暑[あつ]くないでした。',
     right:'昨日[きのう]は暑[あつ]==くなかったです==。',
     reason:'ない berakhir seperti kata sifat い, jadi bentuk lampaunya wajib **なかったです**, bukan ないでした.',
    },
    {
     kind:'error',
     badge:'Jangan tulis 〜かったくないです',
     wrong:'テストは難[むずか]しかったくないです。',
     right:'テストは難[むずか]し==くなかったです==。',
     reason:'Selalu ubah ke negatif dulu (くない), baru ke lampau (くなかったです)—jangan dibalik!',
    },
   ],
  },
  writing:{
   heading:'Coba evaluasi pengalaman kemarin dengan ～くなかったです.',
   prompt:'Tulis 2 kalimat memakai 〜くなかったです tentang cuaca, ujian, film, atau tempat yang baru kamu kunjungi (coba pakai あまり atau よくなかったです).',
   aids:[
    {ja:'あまり',meaning:'tidak begitu'},
    {ja:'よくなかったです',meaning:'tidak bagus (lampau)'},
    {ja:'高[たか]くなかったです',meaning:'tidak mahal (lampau)'},
    {ja:'難[むずか]しくなかったです',meaning:'tidak sulit (lampau)'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan bentuk 〜くなかったです (bukan くないでした atau かったくない).',
    'Jika memakai いい, berubah menjadi よくなかったです.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Reguler',value:'〜い → 〜==くなかったです==',isJa:true},
    {key:'Pengecualian',value:'いい → ==よくなかったです==',isJa:true},
    {key:'Formal',value:'〜==くありませんでした==',isJa:true},
    {key:'Alur ingat',value:'い → くない → ==くなかった==です',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan tulis **〜くないでした** atau **いくなかった**—ubah **ない → なかった** lalu tutup dengan **です** (**よくなかったです**).',
   reminder:{ja:'昨日[きのう]のテストはあまり難[むずか]し==くなかったです==。',translation:'Ujian kemarin tidak begitu sulit.'},
   relatedTitle:'Keempat bentuk kata sifat い',
   related:[
    {ja:'〜いです / 〜くないです',meaning:'sekarang positif & negatif'},
    {ja:'〜かったです',meaning:'lampau positif'},
    {ja:'な形容詞[けいようし]じゃありませんでした',meaning:'negatif lampau sifat な'},
   ],
  },
  practiceLead:'Ikuti urutan い → くない → くなかったです (dan いい → よくなかったです) tanpa memakai ないでした.',
 },

 G067:{
  id:'G067',
  strandLabel:'Kata Sifat · Lampau Sifat な',
  meaning:{
   heading:'Menceritakan keadaan masa lalu untuk kata sifat な dengan でした.',
   lead:'Kabar gembira buat penutup Unit 10: kata sifat な punya perubahan lampau yang **persis sama dengan kata benda**! Positifnya cukup **Akar + でした**, dan negatifnya **Akar + じゃありませんでした**.',
   beforeAfter:{
    beforeLabel:'Sekarang (Akar + です)',
    beforeText:'この公園[こうえん]は静[しず]かです。',
    beforeIsJapanese:true,
    beforeSub:'Taman ini tenang.',
    afterLabel:'Lampau (です → でした)',
    afterJa:'昨日[きのう]、公園[こうえん]は静[しず]か==でした==。',
    afterSub:'Kemarin tamannya tenang.',
   },
   breakdownTitle:'Bedah kalimat · tanpa な, langsung ganti です → でした',
   tokens:[
    {ja:'昨日[きのう]、',role:'Waktu lampau',literal:'kemarin'},
    {ja:'公園[こうえん]は',role:'Topik',literal:'taman'},
    {ja:'静[しず]か==でした==',role:'Sifat な lampau',literal:'tenang (kemarin)',focus:true},
   ],
  },
  formation:{
   heading:'Ganti です menjadi でした, sama seperti nomina.',
   lead:'Ingat kembali kata sifat な yang berakhir huruf い seperti **きれい** dan **有名[ゆうめい]**: bentuk lampaunya adalah **きれいでした** dan **有名[ゆうめい]でした** (bukan きれかったです!).',
   chainTitle:'Perubahan bentuk sopan sifat な',
   chainKind:'transform',
   steps:[
    {form:'Akar + です',label:'静[しず]かです (sekarang)'},
    {form:'Akar + ==でした==',label:'静[しず]かでした (lampau +)',focus:true},
    {form:'Akar + ==じゃありませんでした==',label:'静[しず]かじゃありませんでした (lampau −)'},
   ],
   tables:[
    {
     heading:'Contoh lampau positif & negatif kata sifat な',
     headers:['Sekarang','Lampau positif','Lampau negatif'],
     rows:[
      {cells:['静[しず]かです','静[しず]か==でした==','静[しず]か==じゃありませんでした=='],jaCols:[0,1,2]},
      {cells:['にぎやかです','にぎやか==でした==','にぎやか==じゃありませんでした=='],jaCols:[0,1,2]},
      {cells:['暇[ひま]です','暇[ひま]==でした==','暇[ひま]==じゃありませんでした=='],jaCols:[0,1,2]},
      {cells:['きれいです','きれい==でした==','きれい==じゃありませんでした=='],jaCols:[0,1,2],badge:{text:'Bukan かった!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'お祭[まつ]りはどうでしたか。',translation:'Festivalnya kemarin bagaimana?'},
    {speaker:'B',ja:'とてもにぎやか==でした==！花火[はなび]もきれい==でした==。',translation:'Sangat ramai! Kembang apinya juga cantik.'},
   ],
  },
  examples:{
   heading:'Sangat sering muncul saat bercerita soal tempat wisata dan suasana acara.',
   lead:'Dalam cerita perjalanan, kamu akan sering menyandingkan kata sifat い lampau (**楽[たの]しかったです**) bersama kata sifat な lampau (**きれいでした**, **親切[しんせつ]でした**).',
   sentence:{
    label:'Kalimat · Kesan berkunjung ke hotel',
    ja:'ホテルの人[ひと]はとても親切[しんせつ]==でした==。',
    translation:'Staf hotelnya sangat ramah.',
    note:'親切[しんせつ] adalah kata sifat な, jadi bentuk lampaunya 親切[しんせつ]でした.',
   },
   dialogue:{
    label:'Percakapan · Menanyakan kondisi lalu',
    turns:[
     {speaker:'A',ja:'昨日[きのう]は暇[ひま]==でした==か。',translation:'Apakah kemarin kamu senggang?'},
     {speaker:'B',ja:'いいえ、暇[ひま]==じゃありませんでした==。とても忙[いそが]しかったです。',translation:'Tidak, tidak senggang. Sangat sibuk.'},
    ],
    note:'Perhatikan perpaduan rapi dua kelompok kata sifat di jawaban B: 暇[ひま]じゃありませんでした (sifat な) + 忙[いそが]しかったです (sifat い).',
   },
   reading:{
    label:'Bacaan singkat · Liburan ke Kyoto',
    ja:'先月[せんげつ]、京都[きょうと]へ行[い]きました。お寺[てら]はとても静[しず]か==でした==。町[まち]の景色[けしき]も本当[ほんとう]にきれい==でした==。でも、ホテルはあまり便利[べんり]==じゃありませんでした==。',
    translation:'Bulan lalu saya pergi ke Kyoto. Kuilnya sangat tenang. Pemandangan kotanya juga benar-benar cantik. Tapi hotelnya tidak begitu praktis.',
    note:'Ketiga kata sifat な (静[しず]か, きれい, 便利[べんり]) berubah seragam dengan でした dan じゃありませんでした.',
   },
   comparison:{
    heading:'Rangkuman lampau: Kata sifat な vs Kata sifat い',
    leftLabel:'Kata sifat な (sama seperti N)',
    rightLabel:'Kata sifat い',
    rows:[
     {aspect:'Lampau positif',left:'Akar + **でした** (きれい==でした==)',right:'Buang い + **かったです** (高[たか]==かったです==)',ja:true},
     {aspect:'Lampau negatif',left:'Akar + **じゃありませんでした**',right:'Buang い + **くなかったです**',ja:true},
     {aspect:'Perhatian',left:'Jangan pakai かったです untuk きれい/有名[ゆうめい]',right:'Jangan pakai でした untuk 高[たか]い/暑[あつ]い'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'きれい lampaunya きれいでした',
     wrong:'桜[さくら]はとてもきれかったです。',
     right:'桜[さくら]はとてもきれい==でした==。',
     reason:'きれい adalah kata sifat な—tidak pernah memakai かったです. Selalu ucapkan **きれいでした**.',
    },
    {
     kind:'error',
     badge:'Jangan sisipkan な sebelum でした',
     wrong:'静[しず]かなでした。',
     right:'静[しず]か==でした==。',
     reason:'な hanya muncul di depan kata benda, tidak pernah di depan です atau でした.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan suasana tempat yang pernah kamu kunjungi.',
   prompt:'Tulis 2 kalimat memakai kata sifat な bentuk lampau (satu positif でした dan satu negatif じゃありませんでした).',
   aids:[
    {ja:'きれいでした',meaning:'cantik / bersih (lampau)'},
    {ja:'静[しず]かでした',meaning:'tenang (lampau)'},
    {ja:'にぎやかでした',meaning:'ramai (lampau)'},
    {ja:'〜じゃありませんでした',meaning:'tidak … (lampau)'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan Akar + でした / じゃありませんでした tanpa menyisipkan な.',
    'Tidak memakai かったです pada kata sifat な seperti きれい atau 有名[ゆうめい].',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Lampau +',value:'Akar + ==でした== (tanpa な)',isJa:true},
    {key:'Lampau −',value:'Akar + ==じゃありませんでした==',isJa:true},
    {key:'Formal −',value:'Akar + ==ではありませんでした==',isJa:true},
    {key:'Jebakan い',value:'きれい==でした== · 有名[ゆうめい]==でした==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan tambahkan **な** sebelum でした, dan jangan pernah mengubah **きれい / 有名[ゆうめい]** menjadi かったです!',
   reminder:{ja:'昨日[きのう]の花火[はなび]はとてもきれい==でした==。',translation:'Kembang api kemarin sangat cantik.'},
   relatedTitle:'Rangkuman lampau Unit 10',
   related:[
    {ja:'V ました / V ませんでした',meaning:'lampau kata kerja'},
    {ja:'N でした / N じゃありませんでした',meaning:'lampau kata benda'},
    {ja:'い形容詞[けいようし]かったです',meaning:'lampau kata sifat い'},
   ],
  },
  practiceLead:'Pastikan kata sifat な memakai でした / じゃありませんでした (termasuk きれい dan 有名[ゆうめい]), tanpa な dan tanpa かったです.',
 },
};
