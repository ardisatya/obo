export default {
 G001:{
  id:'G001',
  strandLabel:'Waktu, Aspek & Perubahan · Kemampuan & Kebiasaan',
  meaning:{
   heading:'Menyatakan perubahan dari belum bisa atau belum rutin menjadi bisa.',
   lead:'Di N5 kamu sudah mengenal perubahan kata sifat dan kata benda (**寒[さむ]くなる** = jadi dingin). Untuk **kata kerja**—entah kemampuan baru yang akhirnya dikuasai atau kebiasaan yang pelan-pelan terbentuk—bahasa Jepang memakai ==ようになる==. Fokusnya bukan pada seberapa keras usahamu, melainkan pada **perubahan keadaan yang sudah terjadi**.',
   beforeAfter:{
    beforeLabel:'Keadaan sebelumnya',
    beforeText:'前[まえ]は日本語[にほんご]の新聞[しんぶん]が読[よ]めませんでした。',
    beforeIsJapanese:true,
    beforeSub:'Dulu saya belum bisa membaca koran Jepang.',
    afterLabel:'Setelah berubah (ようになる)',
    afterJa:'日本語[にほんご]の新聞[しんぶん]が==読[よ]めるようになりました==。',
    afterSub:'Sekarang saya sudah bisa membaca koran Jepang.',
   },
   breakdownTitle:'Bedah peran kalimat · cukup 3 blok',
   tokens:[
    {ja:'最近[さいきん]は',role:'Latar waktu',literal:'belakangan ini'},
    {ja:'日本語[にほんご]の新聞[しんぶん]が読[よ]める',role:'Kemampuan baru (V potensial)',literal:'bisa membaca koran Jepang'},
    {ja:'==ようになりました==',role:'Penanda perubahan',literal:'telah menjadi bisa',focus:true},
   ],
   contextSignals:['前[まえ]は〜が、今[いま]は〜','最近[さいきん]','ようやく','毎朝[まいあさ]'],
  },
  formation:{
   heading:'Sambungkan ようになる ke bentuk biasa kata kerja.',
   lead:'Pilih **bentuk potensial** untuk kemampuan baru dan **bentuk kamus** untuk kebiasaan. Kata kerja sebelum **ように** selalu bentuk biasa; tanda sopan dan lampau hanya ditaruh di belakang pada **なる → なりました**.',
   chainTitle:'Alur perubahan · dari kamus ke perubahan kemampuan',
   chainKind:'transform',
   steps:[
    {form:'読[よ]む',label:'Bentuk kamus'},
    {form:'読[よ]める',label:'Bentuk potensial'},
    {form:'==読[よ]めるようになる==',label:'Jadi bisa membaca',focus:true},
   ],
   tables:[
    {
     heading:'Tiga pemakaian utama 〜ようになる',
     headers:['Jenis perubahan','Sambungan','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Kemampuan baru','V potensial + ==ようになる==','漢字[かんじ]が==書[か]けるようになりました==。','Sudah jadi bisa menulis kanji.'],
       jaCols:[2],
       badge:{text:'Kemampuan',tone:'mint'},
      },
      {
       cells:['Kebiasaan baru','V kamus + ==ようになる==','毎朝[まいあさ]コーヒーを==飲[の]むようになりました==。','Mulai rutin minum kopi setiap pagi.'],
       jaCols:[2],
       badge:{text:'Kebiasaan',tone:'neutral'},
      },
      {
       cells:['Tidak lagi dilakukan','V-ない + ようになる / ==V-なくなる==','夜遅[よるおそ]くまで==起[お]きなくなりました==。','Sudah tidak begadang lagi.'],
       jaCols:[2],
       badge:{text:'Berhenti',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Untuk perubahan **berhenti atau tidak lagi** melakukan sesuatu, penutur asli jauh lebih sering memakai **V-なくなる** (食[た]べなくなる, 飲[の]まなくなる) daripada V-ないようになる.',
   qa:[
    {speaker:'A',ja:'自転車[じてんしゃ]に==乗[の]れるようになりましたか==。',translation:'Sudah bisa naik sepeda?'},
    {speaker:'B',ja:'はい、毎日[まいにち]練習[れんしゅう]して、やっと==乗[の]れるようになりました==！',translation:'Iya, setelah latihan tiap hari, akhirnya sudah bisa!'},
   ],
  },
  examples:{
   heading:'Dipakai untuk cerita perkembangan diri, gaya hidup, dan hasil latihan.',
   lead:'Perhatikan bagaimana penutur sering membandingkan “dulu” dan “sekarang” agar nuansa perubahannya langsung terasa.',
   sentence:{
    label:'Kalimat · Perubahan kebiasaan',
    ja:'最近[さいきん]は、毎朝[まいあさ]パンを==食[た]べるようになりました==。',
    translation:'Akhir-akhir ini saya mulai rutin makan roti setiap pagi.',
    note:'毎朝[まいあさ] menegaskan bahwa makan roti bukan kejadian sekali, melainkan kebiasaan baru.',
   },
   dialogue:{
    label:'Percakapan · Rekan belajar bahasa Jepang',
    turns:[
     {speaker:'A',ja:'駅[えき]のアナウンス、分[わ]かりましたか。',translation:'Tadi paham pengumuman di stasiun?'},
     {speaker:'B',ja:'はい。最近[さいきん]は、電車[でんしゃ]の行[い]き先[さき]が==聞[き]き取[と]れるようになりました==。',translation:'Iya. Belakangan ini saya sudah bisa menangkap tujuan keretanya.'},
    ],
    note:'聞[き]き取[と]れる (bentuk potensial) menyoroti kemampuan mendengar yang baru dicapai.',
   },
   reading:{
    label:'Bacaan singkat · Catatan belajar Rina',
    ja:'前[まえ]は、夜[よる]の授業[じゅぎょう]が終[お]わると、すぐに家[いえ]に帰[かえ]っていました。でも、最近[さいきん]は帰[かえ]る前[まえ]に、その日[ひ]に習[なら]ったことをノートに短[みじか]く==書[か]くようになりました==。おかげで、新[あたら]しい言葉[ことば]も少[すこ]しずつ==覚[おぼ]えられるようになりました==。',
    translation:'Dulu, begitu kelas malam selesai saya langsung pulang. Tapi belakangan ini, sebelum pulang saya mulai rutin mencatat singkat hal yang dipelajari hari itu. Berkat itu, kosakata baru pun pelan-pelan jadi bisa saya hafal.',
    note:'Kalimat kedua memakai bentuk kamus (kebiasaan baru); kalimat ketiga memakai potensial (kemampuan baru).',
   },
   comparison:{
    heading:'Perbandingan · 〜ようになる vs 〜ようにする',
    columns:[
     {label:'〜ようになる',tone:'mint'},
     {label:'〜ようにする',tone:'sky'},
    ],
    rows:[
     {aspect:'Fokus makna',cells:['**Hasil perubahan** (alami / sudah terjadi)','**Upaya sadar** (berusaha menjaga / membiasakan)']},
     {aspect:'Verba di depan',cells:['Potensial / kamus (perubahan / kebiasaan)','Verba aksi yang bisa dikontrol (V-辞書形[じしょけい] / V-ない)']},
     {aspect:'Contoh',ja:true,cells:['毎朝[まいあさ]==走[はし]るようになりました==。','毎朝[まいあさ]==走[はし]るようにしています==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Salah bentuk sebelum ように',
     wrong:'日本語[にほんご]を話[はな]しますようになりました。',
     right:'日本語[にほんご]が==話[はな]せるようになりました==。',
     reason:'Bentuk sebelum ように wajib **bentuk biasa** (dan pakai bentuk potensial untuk kemampuan), bukan bentuk ます.',
    },
    {
     kind:'boundary',
     badge:'Bukan untuk kejadian tunggal',
     wrong:'昨日[きのう]、初[はじ]めてすしを食[た]べるようになりました。',
     right:'昨日[きのう]、初[はじ]めてすしを==食[た]べました==。',
     reason:'Untuk melaporkan kejadian satu kali saja, cukup pakai bentuk lampau biasa. ようになる menuntut proses perubahan kemampuan atau rutinitas.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu perkembangan dirimu sejak mulai belajar bahasa Jepang.',
   prompt:'Bandingkan keadaanmu dulu dan sekarang dalam 1–2 kalimat—boleh tentang kemampuan baru atau kebiasaan baru.',
   starter:'前[まえ]は（keadaan dulu）でしたが、今[いま]は（V potensial / kamus）==ようになりました==。',
   aids:[
    {ja:'前[まえ]は',meaning:'dulu'},
    {ja:'最近[さいきん]は',meaning:'akhir-akhir ini'},
    {ja:'読[よ]める',meaning:'bisa membaca'},
    {ja:'聞[き]き取[と]れる',meaning:'bisa menangkap suara'},
    {ja:'毎日[まいにち]勉強[べんきょう]する',meaning:'belajar tiap hari'},
   ],
   placeholder:'Tulis kalimat perkembanganmu di sini…',
   rubric:[
    'Verba sebelum ように memakai bentuk biasa (potensial untuk kemampuan, kamus untuk kebiasaan).',
    'Memperlihatkan perubahan dari keadaan “dulu” ke “sekarang”, bukan sekadar satu kejadian tunggal.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Kemampuan',value:'V potensial + ==ようになる==',isJa:true},
    {key:'Kebiasaan',value:'V kamus + ==ようになる==',isJa:true},
    {key:'Berhenti',value:'==V-なくなる== (lebih alami)'},
    {key:'Register',value:'Lisan & Tulisan'},
   ],
   exceptionTitle:'Jangan sampai tertukar',
   exceptionBody:'**ようになる** = hasil perubahan yang sudah terjadi; **ようにする** = usaha sadar yang sedang dijaga.',
   reminder:{ja:'日本語[にほんご]が少[すこ]し==話[はな]せるようになりました==。',translation:'Saya sudah jadi bisa sedikit berbicara bahasa Jepang.'},
   relatedTitle:'Keluarga pola perubahan',
   related:[
    {ja:'〜ようにする',meaning:'berusaha agar'},
    {ja:'〜くなる / になる',meaning:'perubahan sifat / N'},
    {ja:'〜なくなる',meaning:'jadi tidak lagi'},
   ],
  },
  practiceLead:'Perhatikan bentuk verba sebelum ように (potensial untuk kemampuan, kamus untuk kebiasaan) dan bedakan hasil perubahan dari usaha sadar (〜ようにする).',
 },

 G002:{
  id:'G002',
  strandLabel:'Kemampuan, Rencana & Niat · Mengupayakan Kebiasaan',
  meaning:{
   heading:'Menyatakan usaha sadar agar rutin melakukan atau menghindari sesuatu.',
   lead:'Mau bilang **“Saya mengusahakan untuk tidur sebelum jam 11”** atau **“Saya berusaha tidak minum soda”**? Pakai ==〜ようにする==! Berbeda dengan ようになる yang melaporkan hasil perubahan, **ようにする** menyoroti **niat dan usaha aktif yang sengaja kamu jaga**—dan bentuk ==〜ようにしています== paling sering dipakai untuk rutinitas yang sedang terus dijalankan.',
   beforeAfter:{
    beforeLabel:'Sekadar fakta kebiasaan',
    beforeText:'毎朝[まいあさ]、水[みず]を持[も]って行[い]きます。',
    beforeIsJapanese:true,
    beforeSub:'Setiap pagi saya membawa air.',
    afterLabel:'Usaha sadar yang dijaga (ようにしています)',
    afterJa:'毎朝[まいあさ]、水[みず]を==持[も]って行[い]くようにしています==。',
    afterSub:'Setiap pagi saya mengusahakan untuk selalu membawa air.',
   },
   breakdownTitle:'Bedah peran kalimat · tindakan yang diusahakan + ようにしています',
   tokens:[
    {ja:'毎朝[まいあさ]',role:'Rutinitas',literal:'setiap pagi'},
    {ja:'水[みず]を持[も]って行[い]く',role:'Aksi yang dijaga (V kamus)',literal:'membawa air'},
    {ja:'==ようにしています==',role:'Usaha yang terus dijaga',literal:'mengusahakan agar',focus:true},
   ],
   contextSignals:['毎日[まいにち] / 毎朝[まいあさ]','健康[けんこう]のために','忘[わす]れないように','〜ないようにしている'],
  },
  formation:{
   heading:'Sambungkan bentuk kamus atau bentuk ない ke ようにする.',
   lead:'Untuk hal yang **ingin dilakukan**, pakai **V kamus + ようにする**. Untuk hal yang **ingin dihindari**, pakai **V-ない + ようにする**. Lalu ubah bagian **する** di belakang sesuai waktu: **します** (mulai berkomitmen), **しています** (sedang rutin dijaga), atau **してください** (imbauan halus).',
   chainTitle:'Memilih bentuk akhir ようにする sesuai situasi',
   chainKind:'transform',
   steps:[
    {form:'V 辞書形[じしょけい] / ない形[けい]',label:'持[も]って行[い]く · 遅[おく]れない'},
    {form:'＋ ように',label:'持[も]って行[い]くように'},
    {form:'==する / しています==',label:'Komitmen / rutinitas dijaga',focus:true},
   ],
   tables:[
    {
     heading:'Empat variasi penting 〜ようにする',
     headers:['Maksud','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Rutinitas dijaga','V kamus + ==ようにしています==','毎日[まいにち]野菜[やさい]を==食[た]べるようにしています==。','Saya mengusahakan makan sayur tiap hari.'],
       jaCols:[2],
       badge:{text:'Paling sering',tone:'mint'},
      },
      {
       cells:['Menghindari sesuatu','V-ない + ==ようにしています==','夜[よる]スマホを==見[み]ないようにしています==。','Saya berusaha tidak melihat ponsel di malam hari.'],
       jaCols:[2],
       badge:{text:'Negatif',tone:'sand'},
      },
      {
       cells:['Komitmen mulai sekarang','V kamus + ==ようにします==','明日[あした]から早[はや]く==起[お]きるようにします==。','Mulai besok saya akan berusaha bangun pagi.'],
       jaCols:[2],
      },
      {
       cells:['Imbauan / saran halus','V + ==ようにしてください==','忘[わす]れ物[もの]を==しないようにしてください==。','Usahakan jangan ada barang yang tertinggal ya.'],
       jaCols:[2],
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Verba sebelum **ようにする** harus berupa **tindakan yang bisa dikontrol pelaku** (makan, tidur, mengecek, bangun). Jangan memasangnya pada verba keadaan atau potensial seperti 分[わ]かる atau 晴[は]れる.',
   qa:[
    {speaker:'A',ja:'健康[けんこう]のために何[なに]かしていますか。',translation:'Demi kesehatan, apakah kamu melakukan sesuatu?'},
    {speaker:'B',ja:'エレベーターを使[つか]わず、階段[かいだん]で==上[あ]がるようにしています==。',translation:'Saya mengusahakan naik lewat tangga tanpa memakai lift.'},
   ],
  },
  examples:{
   heading:'Sangat akrab untuk gaya hidup sehat, resolusi belajar, dan pengingat halus.',
   lead:'Perhatikan bedanya **ようにします** (tekad mulai sekarang) dan **ようにしています** (upaya rutin yang sudah sedang dijalankan).',
   sentence:{
    label:'Kalimat · Menjaga kebiasaan harian',
    ja:'毎朝[まいあさ]、水[みず]を==持[も]って行[い]くようにしています==。',
    translation:'Setiap pagi saya selalu mengusahakan membawa air minum.',
    note:'ようにしています menunjukkan usaha sadar yang sedang rutin dipraktikkan, bukan kejadian sekali.',
   },
   dialogue:{
    label:'Percakapan · Mengobrol soal jam tidur',
    turns:[
     {speaker:'A',ja:'最近[さいきん]、よく眠[ねむ]れていますか。',translation:'Belakangan ini bisa tidur nyenyak?'},
     {speaker:'B',ja:'はい。寝[ね]る前[まえ]はコーヒーを==飲[の]まないようにしています==。',translation:'Iya. Sebelum tidur saya berusaha tidak minum kopi.'},
    ],
    note:'Bentuk ない (飲[の]まない) + ようにしています dipakai untuk menghindari kebiasaan yang kurang baik.',
   },
   reading:{
    label:'Bacaan singkat · Resolusi kerja Rina',
    ja:'先月[せんげつ]、仕事[しごと]で大切[たいせつ]なメールを忘[わす]れてしまいました。それから、朝[あさ]会社[かいしゃ]に着[つ]いたら、まずメモを==確認[かくにん]するようにしています==。また、急[いそ]いでいるときも確認[かくにん]を==省[はぶ]かないようにします==。',
    translation:'Bulan lalu saya sempat lupa membalas email penting di kantor. Sejak itu, begitu tiba di kantor pagi hari saya mengusahakan mengecek catatan dulu. Selain itu, saat sedang terburu-buru pun saya akan berusaha tidak melewatkan pengecekan.',
    note:'確認[かくにん]するようにしています = kebiasaan yang sudah dijaga; 省[はぶ]かないようにします = tekad yang dipegang.',
   },
   comparison:{
    heading:'Perbandingan · 〜ようにしています vs 〜ようになりました vs 〜ことにしています',
    columns:[
     {label:'〜ようにしています',tone:'mint'},
     {label:'〜ようになりました',tone:'sky'},
     {label:'〜ことにしています',tone:'sand'},
    ],
    rows:[
     {aspect:'Fokus rasa',cells:['**Upaya sadar** (berusaha sebaik mungkin)','**Hasil perubahan** (dulu belum → kini sudah)','**Aturan pribadi** yang diputuskan tegas']},
     {aspect:'Nuansa bila sesekali gagal',cells:['Wajar karena sifatnya **mengusahakan**','Tidak relevan (melaporkan hasil)','Terasa melanggar aturan sendiri']},
     {aspect:'Contoh',ja:true,cells:['六時[ろくじ]に==起[お]きるようにしています==。','六時[ろくじ]に==起[お]きるようになりました==。','六時[ろくじ]に==起[お]きることにしています==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai ません sebelum ように',
     wrong:'夜[よる]おそくに食[た]べませんようにしています。',
     right:'夜[よる]おそくに==食[た]べないようにしています==。',
     reason:'Bentuk negatif sebelum ように wajib **bentuk ない biasa** (食[た]べない), bukan bentuk sopan ません.',
    },
    {
     kind:'boundary',
     badge:'Tertukar dengan hasil perubahan (ようになる)',
     wrong:'練習[れんしゅう]して、泳[およ]げるようにしました。',
     right:'練習[れんしゅう]して、==泳[およ]げるようになりました==。',
     reason:'Untuk melaporkan kemampuan baru yang tercapai setelah latihan, pakai **ようになりました**. ようにする dipakai untuk aksi yang sengaja diusahakan.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu kebiasaan baik yang sedang kamu usahakan.',
   prompt:'Ceritakan 1–2 hal yang sedang kamu jaga—boleh satu hal yang kamu usahakan lakukan dan satu hal yang kamu usahakan hindari.',
   starter:'健康[けんこう]のために、（V kamus / V-ない）==ようにしています==。',
   aids:[
    {ja:'毎日[まいにち]',meaning:'setiap hari'},
    {ja:'早[はや]く寝[ね]る',meaning:'tidur lebih awal'},
    {ja:'遅[おく]れない',meaning:'tidak terlambat'},
    {ja:'運動[うんどう]する',meaning:'berolahraga'},
    {ja:'忘[わす]れない',meaning:'tidak lupa'},
   ],
   placeholder:'Tulis usahamu menjaga kebiasaan di sini…',
   rubric:[
    'Memakai bentuk kamus atau bentuk ない biasa sebelum ように (bukan ます/ません).',
    'Menggunakan ようにしています untuk usaha rutin yang sedang dijalankan atau ようにします untuk tekad baru.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Mengusahakan',value:'V kamus + ==ようにする==',isJa:true},
    {key:'Menghindari',value:'V-ない + ==ようにする==',isJa:true},
    {key:'Rutin dijaga',value:'V + ==ようにしています==',isJa:true},
    {key:'Register',value:'Lisan & Tulisan'},
   ],
   exceptionTitle:'Beda dengan ようになる',
   exceptionBody:'**ようにする** = usaha sadar (bisa pakai V-ない); **ようになる** = hasil perubahan kemampuan atau kebiasaan.',
   reminder:{ja:'毎晩[まいばん]、日本語[にほんご]を==勉強[べんきょう]するようにしています==。',translation:'Setiap malam saya mengusahakan belajar bahasa Jepang.'},
   relatedTitle:'Keluarga pola niat & kebiasaan',
   related:[
    {ja:'〜ようになる',meaning:'hasil perubahan'},
    {ja:'〜ことにしている',meaning:'aturan pribadi tegas'},
    {ja:'〜ように',meaning:'agar (tujuan)'},
   ],
  },
  practiceLead:'Perhatikan bentuk biasa (kamus atau ない) sebelum ように, dan bedakan usaha sadar (ようにする / ようにしています) dari hasil perubahan (ようになる).',
 },

 G003:{
  id:'G003',
  strandLabel:'Waktu, Aspek & Perubahan · Awal Kegiatan (始める)',
  meaning:{
   heading:'Menyatakan suatu kegiatan atau kejadian mulai berlangsung.',
   lead:'Kalau mau bilang **“Saya mulai belajar bahasa Jepang bulan lalu”** atau **“Hujan mulai turun”**, tempelkan ==始[はじ]める== tepat di belakang **akar bentuk ます** kata kerja utama! Seluruh gabungannya menjadi satu kata kerja baru yang menyoroti **titik dimulainya suatu proses**.',
   beforeAfter:{
    beforeLabel:'Aksi biasa',
    beforeText:'日本語[にほんご]を勉強[べんきょう]します。',
    beforeIsJapanese:true,
    beforeSub:'Saya belajar bahasa Jepang.',
    afterLabel:'Menyoroti awal kegiatan (V-stem + 始める)',
    afterJa:'先月[せんげつ]から日本語[にほんご]を==勉強[べんきょう]し始[はじ]めました==。',
    afterSub:'Sejak bulan lalu saya mulai belajar bahasa Jepang.',
   },
   breakdownTitle:'Bedah peran kalimat · akar V ます + 始める',
   tokens:[
    {ja:'先月[せんげつ]から',role:'Titik awal waktu',literal:'sejak bulan lalu'},
    {ja:'日本語[にほんご]を勉強[べんきょう]し',role:'Akar V ます (tanpa ます)',literal:'belajar bahasa Jepang'},
    {ja:'==始[はじ]めました==',role:'Penanda mulai',literal:'telah mulai',focus:true},
   ],
   contextSignals:['〜から (sejak)','そろそろ (sebentar lagi)','さっき (tadi)','〜時[じ]ごろ'],
  },
  formation:{
   heading:'Buang ます dari kata kerja utama, lalu tempelkan 始[はじ]める.',
   lead:'Aturannya persis seperti saat membentuk **V-たい** di N5! Ambil **akar bentuk ます** (読[よ]みます → 読[よ]み), lalu gabungkan dengan ==始[はじ]める==. Karena 始[はじ]める adalah verba Grup 2, semua perubahan sopan/lampau/negatif cukup ditaruh di ujungnya (**始[はじ]めます・始[はじ]めました・始[はじ]めない**).',
   chainTitle:'Pembentukan kata kerja gabungan V-stem + 始める',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'読[よ]みます · 食[た]べます · 勉強[べんきょう]します'},
    {form:'Buang ます',label:'読[よ]み · 食[た]べ · 勉強[べんきょう]し'},
    {form:'==＋ 始[はじ]める==',label:'読[よ]み始[はじ]める · 食[た]べ始[はじ]める',focus:true},
   ],
   tables:[
    {
     heading:'Contoh penggabungan lintas kelompok kata kerja',
     headers:['Grup','Bentuk ます','Akar + 始[はじ]める (sopan lampau)','Arti'],
     rows:[
      {
       cells:['Grup 1','読[よ]みます / 降[ふ]ります','==読[よ]み始[はじ]めました== / ==降[ふ]り始[はじ]めました==','mulai membaca / mulai turun (hujan)'],
       jaCols:[1,2],
      },
      {
       cells:['Grup 2','食[た]べます / 見[み]ます','==食[た]べ始[はじ]めました== / ==見[み]始[はじ]めました==','mulai makan / mulai menonton'],
       jaCols:[1,2],
      },
      {
       cells:['Grup 3','勉強[べんきょう]します','==勉強[べんきょう]し始[はじ]めました==','mulai belajar'],
       jaCols:[1,2],
       badge:{text:'する → し',tone:'mint'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** **〜始[はじ]める** dipakai untuk kegiatan yang **punya durasi** (membaca, berjalan, turun hujan). Untuk kejadian sesaat tanpa durasi seperti “menikah” atau “tiba”, tidak lazim digabung dengan 始[はじ]める.',
   qa:[
    {speaker:'A',ja:'いつからギターを==弾[ひ]き始[はじ]めましたか==。',translation:'Sejak kapan kamu mulai belajar main gitar?'},
    {speaker:'B',ja:'大学生[だいがくせい]になってから==弾[ひ]き始[はじ]めました==。',translation:'Saya mulai memainkannya sejak jadi mahasiswa.'},
   ],
  },
  examples:{
   heading:'Dipakai untuk awal kebiasaan, awal pekerjaan, maupun fenomena alam yang mulai berlangsung.',
   lead:'Perhatikan bahwa **〜始[はじ]める** bersifat **netral**—cocok untuk hal yang direncanakan maupun yang terjadi pelan-pelan secara alami.',
   sentence:{
    label:'Kalimat · Awal kegiatan belajar',
    ja:'先月[せんげつ]から、日本語[にほんご]を==勉強[べんきょう]し始[はじ]めました==。',
    translation:'Sejak bulan lalu, saya mulai belajar bahasa Jepang.',
    note:'勉強[べんきょう]します → 勉強[べんきょう]し + 始[はじ]めました.',
   },
   dialogue:{
    label:'Percakapan · Melihat cuaca di luar jendela',
    turns:[
     {speaker:'A',ja:'あ、外[そと]、雨[あめ]が==降[ふ]り始[はじ]めました==よ。',translation:'Eh, di luar hujan mulai turun lho.'},
     {speaker:'B',ja:'本当[ほんとう]だ。洗濯物[せんたくもの]を取[と]り込[こ]みましょう。',translation:'Benar juga. Ayo kita angkat jemurannya.'},
    ],
    note:'降[ふ]り始[はじ]めました menggambarkan hujan mulai turun secara netral (tanpa penekanan kaget).',
   },
   reading:{
    label:'Bacaan singkat · Memulai proyek tim',
    ja:'午前[ごぜん]九時[くじ]に会議[かいぎ]が終[お]わったので、みんなすぐ資料[しりょう]を==作[つく]り始[はじ]めました==。最初[さいしょ]は少[すこ]し大変[たいへん]でしたが、午後[ごご]には順調[じゅんちょう]に進[すす]み始[はじ]めて、安心[あんしん]しました。',
    translation:'Karena rapat selesai pukul sembilan pagi, semua orang langsung mulai membuat materi. Awalnya agak berat, tetapi siang harinya mulai berjalan lancar sehingga saya lega.',
    note:'作[つく]り始[はじ]めました (aksi sengaja) dan 進[すす]み始[はじ]めて (perkembangan bertahap) sama-sama memakai 始[はじ]める.',
   },
   comparison:{
    heading:'Peta Pilih Cepat · 4 Aspek Verba Gabungan Unit 01',
    columns:[
     {label:'〜始[はじ]める',tone:'mint'},
     {label:'〜続[つづ]ける',tone:'sky'},
     {label:'〜終[お]わる',tone:'neutral'},
     {label:'〜出[だ]す',tone:'sand'},
    ],
    rows:[
     {aspect:'Fase kejadian',cells:['**Mulai** (netral / bertahap)','**Terus berlangsung**','**Tuntas / selesai**','**Mulai mendadak** / kaget']},
     {aspect:'Cocok untuk rencana?',cells:['**Ya** (sangat alami)','**Ya**','**Ya**','**Tidak** (terkesan spontan)']},
     {aspect:'Contoh',ja:true,cells:['雨[あめ]が==降[ふ]り始[はじ]めた==。','雨[あめ]が==降[ふ]り続[つづ]けた==。','雨[あめ]が==降[ふ]り終[お]わった==。','雨[あめ]が==降[ふ]り出[だ]した==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai bentuk kamus sebelum 始める',
     wrong:'昨日[きのう]、新[あたら]しい本[ほん]を読[よ]む始[はじ]めました。',
     right:'昨日[きのう]、新[あたら]しい本[ほん]を==読[よ]み始[はじ]めました==。',
     reason:'始[はじ]める selalu menempel pada **akar bentuk ます** (読[よ]み), bukan bentuk kamus 読[よ]む.',
    },
    {
     kind:'boundary',
     badge:'Jangan sisakan ます di tengah',
     wrong:'十時[じゅうじ]から会議[かいぎ]の資料[しりょう]を作[つく]ります始[はじ]めました。',
     right:'十時[じゅうじ]から会議[かいぎ]の資料[しりょう]を==作[つく]り始[はじ]めました==。',
     reason:'Buang ます dari kata kerja pertama; tanda sopan cukup ditaruh sekali di belakang (**始[はじ]めました**).',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu kegiatan yang baru saja kamu mulai.',
   prompt:'Tulis 1–2 kalimat dengan V-stem + 始[はじ]めました tentang hobi, buku, atau proyek yang baru kamu mulai.',
   starter:'（waktu）から、（objek）を（V-stem）==始[はじ]めました==。',
   aids:[
    {ja:'先月[せんげつ]から',meaning:'sejak bulan lalu'},
    {ja:'読[よ]み始[はじ]める',meaning:'mulai membaca'},
    {ja:'勉強[べんきょう]し始[はじ]める',meaning:'mulai belajar'},
    {ja:'作[つく]り始[はじ]める',meaning:'mulai membuat'},
   ],
   placeholder:'Tulis kegiatan yang baru kamu mulai di sini…',
   rubric:[
    'Menggunakan akar bentuk ます (tanpa ます) sebelum 始[はじ]める.',
    'Menempatkan bentuk sopan dan kala lampau pada 始[はじ]めました di akhir kalimat.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V (akar ます) + ==始[はじ]める==',isJa:true},
    {key:'Sopan lampau',value:'V-stem + ==始[はじ]めました==',isJa:true},
    {key:'Nuansa',value:'Mulai (netral / bertahap)'},
    {key:'Register',value:'Lisan & Tulisan'},
   ],
   exceptionTitle:'Beda dengan 〜出す',
   exceptionBody:'**〜始[はじ]める** netral (bisa direncanakan maupun bertahap); **〜出[だ]す** menekankan awal yang **mendadak / tiba-tiba**.',
   reminder:{ja:'先週[せんしゅう]から新[あたら]しい小説[しょうせつ]を==読[よ]み始[はじ]めました==。',translation:'Sejak minggu lalu saya mulai membaca novel baru.'},
   relatedTitle:'Keluarga aspek fase verba',
   related:[
    {ja:'〜続[つづ]ける',meaning:'terus berlangsung'},
    {ja:'〜終[お]わる',meaning:'selesai tuntas'},
    {ja:'〜出[だ]す',meaning:'mulai tiba-tiba'},
   ],
  },
  practiceLead:'Ambil akar bentuk ます sebelum 始[はじ]める dan perhatikan nuansa awal kegiatan yang netral dibanding 〜出[だ]す (tiba-tiba).',
 },

 G004:{
  id:'G004',
  strandLabel:'Waktu, Aspek & Perubahan · Kelanjutan (続ける)',
  meaning:{
   heading:'Menyatakan suatu kegiatan atau kejadian terus berlangsung tanpa berhenti.',
   lead:'Ingin menekankan bahwa hujan **terus turun selama 3 jam** atau kamu **terus belajar tanpa putus sejak tahun lalu**? Tempelkan ==続[つづ]ける== pada **akar bentuk ます**! Pola ini cocok baik untuk aksi non-stop dalam satu rentang waktu maupun rutinitas yang dipertahankan terus-menerus.',
   beforeAfter:{
    beforeLabel:'Laporan biasa',
    beforeText:'雨[あめ]が降[ふ]りました。',
    beforeIsJapanese:true,
    beforeSub:'Hujan turun.',
    afterLabel:'Menyoroti kelanjutan (V-stem + 続ける)',
    afterJa:'雨[あめ]が三時間[さんじかん]==降[ふ]り続[つづ]けました==。',
    afterSub:'Hujan terus turun selama tiga jam tanpa henti.',
   },
   breakdownTitle:'Bedah peran kalimat · durasi + akar V ます + 続ける',
   tokens:[
    {ja:'雨[あめ]が',role:'Subjek',literal:'hujan'},
    {ja:'三時間[さんじかん]降[ふ]り',role:'Durasi + akar V ます',literal:'turun selama 3 jam'},
    {ja:'==続[つづ]けました==',role:'Penanda kelanjutan',literal:'terus berlangsung',focus:true},
   ],
   contextSignals:['ずっと (terus-menerus)','三時間[さんじかん] (durasi)','去年[きょねん]から','〜続[つづ]けている'],
  },
  formation:{
   heading:'Buang ます dari kata kerja utama, lalu sambungkan 続[つづ]ける.',
   lead:'Gunakan **〜続[つづ]けました** untuk kelanjutan yang sudah berakhir di masa lalu (mis. berjalan 2 jam kemarin), dan **〜続[つづ]けています** untuk kegiatan yang **masih terus berlangsung sampai sekarang**.',
   chainTitle:'Pembentukan V-stem + 続ける',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'歩[ある]きます · 働[はたら]きます · 練習[れんしゅう]します'},
    {form:'Buang ます',label:'歩[ある]き · 働[はたら]き · 練習[れんしゅう]し'},
    {form:'==＋ 続[つづ]ける==',label:'歩[ある]き続[つづ]ける · 練習[れんしゅう]し続[つづ]ける',focus:true},
   ],
   tables:[
    {
     heading:'Memilih bentuk waktu 〜続[つづ]ける yang tepat',
     headers:['Situasi','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Masih berlanjut kini','V-stem + ==続[つづ]けています==','去年[きょねん]から日記[にっき]を==書[か]き続[つづ]けています==。','Saya masih terus menulis buku harian sejak tahun lalu.'],
       jaCols:[2],
       badge:{text:'Masih jalan',tone:'mint'},
      },
      {
       cells:['Berlangsung lalu berhenti','V-stem + ==続[つづ]けました==','二時間[にじかん]ずっと==歩[ある]き続[つづ]けました==。','Saya terus berjalan selama dua jam penuh.'],
       jaCols:[2],
      },
      {
       cells:['Tekad ke depan','V-stem + ==続[つづ]けたいです==','これからも日本語[にほんご]を==勉強[べんきょう]し続[つづ]けたいです==。','Ke depannya pun saya ingin terus belajar bahasa Jepang.'],
       jaCols:[2],
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Gabungkan penanda waktu dengan akhiran kalimat! **去年[きょねん]から〜続[つづ]けています** = dimulai tahun lalu dan **masih terus berjalan** sampai hari ini.',
   qa:[
    {speaker:'A',ja:'どのくらいジョギングを==続[つづ]けていますか==。',translation:'Sudah berapa lama kamu terus lari pagi?'},
    {speaker:'B',ja:'三年前[さんねんまえ]から毎週末[まいしゅうまつ]==走[はし]り続[つづ]けています==。',translation:'Saya terus lari setiap akhir pekan sejak tiga tahun lalu.'},
   ],
  },
  examples:{
   heading:'Menggambarkan ketekunan, cuaca berkepanjangan, dan tren yang masih berlanjut.',
   lead:'Perhatikan perbedaan antara kejadian satu rentang panjang (hujan 3 jam) dan kebiasaan berulang jangka panjang (menabung tiap bulan).',
   sentence:{
    label:'Kalimat · Kejadian alam berkepanjangan',
    ja:'雨[あめ]が三時間[さんじかん]==降[ふ]り続[つづ]けました==。',
    translation:'Hujan terus turun selama tiga jam.',
    note:'降[ふ]ります → 降[ふ]り + 続[つづ]けました; menyoroti hujan yang tidak kunjung reda.',
   },
   dialogue:{
    label:'Percakapan · Mengobrol tentang hobi',
    turns:[
     {speaker:'A',ja:'ブログ、まだ==書[か]き続[つづ]けていますか==。',translation:'Blog-nya masih terus kamu tulis?'},
     {speaker:'B',ja:'はい、忙[いそが]しいですが週[しゅう]に一回[いっかい]は==書[か]き続[つづ]けています==。',translation:'Iya, walau sibuk saya masih terus menulis minimal seminggu sekali.'},
    ],
    note:'書[か]き続[つづ]けています menegaskan rutinitas berulang yang tidak pernah putus.',
   },
   reading:{
    label:'Bacaan singkat · Cuaca dingin di kota',
    ja:'今週[こんしゅう]は月曜日[げつようび]からずっと雪[ゆき]が==降[ふ]り続[つづ]けています==。道[みち]がすべりやすいので、毎日[まいにち]気[き]をつけて歩[ある]いています。天気予報[てんきよほう]によると、明日[あした]の朝[あさ]まで==降[ふ]り続[つづ]ける==そうです。',
    translation:'Minggu ini sejak hari Senin salju terus-menerus turun. Karena jalanan licin, setiap hari saya berjalan dengan hati-hati. Menurut prakiraan cuaca, katanya salju akan terus turun sampai besok pagi.',
    note:'降[ふ]り続[つづ]けています (masih berlangsung sekarang) diikuti 降[ふ]り続[つづ]ける (berlanjut sampai besok).',
   },
   comparison:{
    heading:'Perbandingan · V-ている vs V-stem + 続[つづ]けている',
    columns:[
     {label:'V-ている',tone:'sky'},
     {label:'V-stem + 続[つづ]けている',tone:'mint'},
    ],
    rows:[
     {aspect:'Fokus makna',cells:['Sekadar **sedang berlangsung** saat ini','Menekankan **terus-menerus tanpa henti / tekun**']},
     {aspect:'Kesan panjang/usaha',cells:['Netral','Kuat terasa durasi panjang atau konsistensi']},
     {aspect:'Contoh',ja:true,cells:['雨[あめ]が==降[ふ]っています==。','朝[あさ]から雨[あめ]が==降[ふ]り続[つづ]けています==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Salah pangkal sebelum 続ける',
     wrong:'二時間[にじかん]ずっと歩[ある]く続[つづ]けました。',
     right:'二時間[にじかん]ずっと==歩[ある]き続[つづ]けました==。',
     reason:'続[つづ]ける harus menempel pada **akar bentuk ます** (歩[ある]き), bukan bentuk kamus 歩[ある]く.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai untuk verba sesaat',
     wrong:'その店[みせ]は毎日[まいにち]開[あ]き続[つづ]けています。',
     right:'その店[みせ]は毎日[まいにち]==営業[えいぎょう]し続[つづ]けています==。',
     reason:'Gunakan verba proses/kegiatan yang memang berlangsung berkesinambungan (mis. 働[はたら]く, 降[ふ]る, 営業[えいぎょう]する).',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu hal yang terus kamu tekuni sampai sekarang.',
   prompt:'Tulis 1–2 kalimat dengan V-stem + 続[つづ]けています tentang kebiasaan belajar, olahraga, atau hobi yang kamu jaga konsisten.',
   starter:'（waktu）から、ずっと（objek）を（V-stem）==続[つづ]けています==。',
   aids:[
    {ja:'去年[きょねん]から',meaning:'sejak tahun lalu'},
    {ja:'ずっと',meaning:'terus-menerus'},
    {ja:'勉強[べんきょう]し続[つづ]ける',meaning:'terus belajar'},
    {ja:'練習[れんしゅう]し続[つづ]ける',meaning:'terus berlatih'},
    {ja:'書[か]き続[つづ]ける',meaning:'terus menulis'},
   ],
   placeholder:'Tulis kegiatan yang terus kamu jalankan di sini…',
   rubric:[
    'Menggunakan akar bentuk ます sebelum 続[つづ]ける.',
    'Memilih 続[つづ]けています bila masih berlanjut kini, atau 続[つづ]けました bila sudah selesai di masa lalu.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V (akar ます) + ==続[つづ]ける==',isJa:true},
    {key:'Masih jalan',value:'V-stem + ==続[つづ]けています==',isJa:true},
    {key:'Lampau',value:'V-stem + ==続[つづ]けました==',isJa:true},
    {key:'Register',value:'Lisan & Tulisan'},
   ],
   exceptionTitle:'Perhatikan akhiran waktu',
   exceptionBody:'Untuk kebiasaan yang **masih berjalan sampai hari ini**, pakai **〜続[つづ]けています**, bukan hanya 〜続[つづ]けました.',
   reminder:{ja:'三年前[さんねんまえ]から日本語[にほんご]を==勉強[べんきょう]し続[つづ]けています==。',translation:'Sejak tiga tahun lalu saya terus belajar bahasa Jepang.'},
   relatedTitle:'Keluarga aspek fase verba',
   related:[
    {ja:'〜始[はじ]める',meaning:'mulai kegiatan'},
    {ja:'〜終[お]わる',meaning:'selesai tuntas'},
    {ja:'〜出[だ]す',meaning:'mulai tiba-tiba'},
   ],
  },
  practiceLead:'Gunakan akar bentuk ます sebelum 続[つづ]ける dan cocokkan akhirannya (続[つづ]けています vs 続[つづ]けました) dengan rentang waktu kalimat.',
 },

 G005:{
  id:'G005',
  strandLabel:'Waktu, Aspek & Perubahan · Selesai Tuntas (終わる)',
  meaning:{
   heading:'Menyatakan suatu kegiatan telah selesai dikerjakan sampai tuntas.',
   lead:'Kalau mau bilang **“Saya sudah selesai menulis laporan”** atau **“Setelah selesai makan, ayo pergi”**, tempelkan ==終[お]わる== pada **akar bentuk ます**! Pola ini menegaskan bahwa pekerjaan mencapai **akhirnya secara tuntas**, bukan sekadar berhenti di tengah jalan.',
   beforeAfter:{
    beforeLabel:'Aksi biasa (lampau)',
    beforeText:'レポートを書[か]きました。',
    beforeIsJapanese:true,
    beforeSub:'Saya menulis laporan.',
    afterLabel:'Menegaskan tuntas (V-stem + 終わる)',
    afterJa:'午後[ごご]五時[ごじ]にレポートを==書[か]き終[お]わりました==。',
    afterSub:'Pukul lima sore saya selesai menulis laporan itu sampai tuntas.',
   },
   breakdownTitle:'Bedah peran kalimat · objek yang dituntaskan + akar V ます + 終わる',
   tokens:[
    {ja:'午後[ごご]五時[ごじ]に',role:'Waktu selesai',literal:'pukul 5 sore'},
    {ja:'レポートを書[か]き',role:'Aksi + objek (akar V ます)',literal:'menulis laporan'},
    {ja:'==終[お]わりました==',role:'Penanda tuntas',literal:'telah selesai',focus:true},
   ],
   contextSignals:['やっと (akhirnya)','もう (sudah)','〜終[お]わったら (setelah selesai)','全部[ぜんぶ] (semuanya)'],
  },
  formation:{
   heading:'Buang ます dari kata kerja utama, lalu tempelkan 終[お]わる.',
   lead:'Perhatikan golongan verbanya: **終[お]わる** adalah **verba Grup 1** (`る` berakhiran konsonan `r`), sehingga bentuk sopannya **終[お]わります**, lampau biasanya **終[お]わった**, dan jika digabung dengan たら menjadi ==〜終[お]わったら== (“kalau sudah selesai…”).',
   chainTitle:'Pembentukan V-stem + 終わる',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'書[か]きます · 読[よ]みます · 食[た]べます'},
    {form:'Buang ます',label:'書[か]き · 読[よ]み · 食[た]べ'},
    {form:'==＋ 終[お]わる==',label:'書[か]き終[お]わる · 読[よ]み終[お]わる',focus:true},
   ],
   tables:[
    {
     heading:'Bentuk paling sering dipakai dengan 〜終[お]わる',
     headers:['Bentuk','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Sopan lampau','やっと本[ほん]を==読[よ]み終[お]わりました==。','Akhirnya saya selesai membaca buku itu.'],
       jaCols:[1],
       badge:{text:'Paling sering',tone:'mint'},
      },
      {
       cells:['Urutan (〜終[お]わったら)','==食[た]べ終[お]わったら==、お皿[さら]を洗[あら]います。','Kalau sudah selesai makan, saya akan mencuci piring.'],
       jaCols:[1],
      },
      {
       cells:['Belum selesai (〜終[お]わっていない)','まだレポートを==書[か]き終[お]わっていません==。','Saya masih belum selesai menulis laporannya.'],
       jaCols:[1],
       badge:{text:'Negatif',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** **〜終[お]わる** berarti selesai **sampai titik akhir** (satu bab, satu piring, satu laporan). Kalau berhenti di tengah-tengah sebelum tuntas, gunakan **やめる** (“berhenti”), bukan 終[お]わる.',
   qa:[
    {speaker:'A',ja:'その小説[しょうせつ]、もう==読[よ]み終[お]わりましたか==。',translation:'Novel itu sudah selesai kamu baca?'},
    {speaker:'B',ja:'はい、昨日[きのう]の夜[よる]==読[よ]み終[お]わりました==。とても面白[おもしろ]かったです。',translation:'Iya, tadi malam sudah selesai kubaca. Seru sekali!'},
   ],
  },
  examples:{
   heading:'Sangat praktis untuk melaporkan tugas selesai dan menyusun urutan kegiatan.',
   lead:'Perhatikan objek di depan kata kerja: cakupan objek (mis. “satu bab” atau “semua soal”) menentukan apa yang dianggap selesai.',
   sentence:{
    label:'Kalimat · Tugas selesai tepat waktu',
    ja:'午後[ごご]五時[ごじ]にレポートを==書[か]き終[お]わりました==。',
    translation:'Pukul lima sore saya selesai menulis laporan.',
    note:'書[か]きます → 書[か]き + 終[お]わりました.',
   },
   dialogue:{
    label:'Percakapan · Di ruang kerja',
    turns:[
     {speaker:'A',ja:'メールの返信[へんしん]、もう==書[か]き終[お]わりましたか==。',translation:'Balasan emailnya sudah selesai ditulis?'},
     {speaker:'B',ja:'あと一通[いっつう]だけです。五分[ごふん]で==書[か]き終[お]わります==。',translation:'Tinggal satu lagi. Lima menit lagi selesai ditulis.'},
    ],
    note:'書[か]き終[お]わります (non-lampau) menyatakan perkiraan kapan pekerjaan akan selesai.',
   },
   reading:{
    label:'Bacaan singkat · Akhir pekan di rumah',
    ja:'土曜日[どようび]の朝[あさ]、まず部屋[へや]の掃除[そうじ]をしました。掃除[そうじ]を==し終[お]わってから==、図書館[としょかん]で借[か]りた本[ほん]を最後[さいご]まで==読[よ]み終[お]わりました==。やるべきことが全部[ぜんぶ]片付[かたづ]いて、すっきりしました。',
    translation:'Sabtu pagi, pertama-tama saya membersihkan kamar. Setelah selesai bersih-bersih, saya menuntaskan membaca buku pinjaman dari perpustakaan sampai habis. Karena semua urusan beres, hati terasa lega.',
    note:'し終[お]わってから menghubungkan kegiatan tuntas pertama dengan kegiatan berikutnya.',
   },
   comparison:{
    heading:'Perbandingan · V-stem + 終[お]わる vs V-てしまう (tuntas)',
    columns:[
     {label:'V-stem + 終[お]わる',tone:'mint'},
     {label:'V-てしまう (tuntas)',tone:'sky'},
    ],
    rows:[
     {aspect:'Fokus rasa',cells:['**Objektif & netral**: mencapai akhir tugas','**Penekanan tuntas seluruhnya** / lega beres']},
     {aspect:'Bisa dipakai untuk “belum selesai”?',cells:['**Ya** (まだ〜終[お]わっていない)','Jarang untuk bentuk negatif belum tuntas']},
     {aspect:'Contoh',ja:true,cells:['本[ほん]を==読[よ]み終[お]わりました==。','本[ほん]を全部[ぜんぶ]==読[よ]んでしまいました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai bentuk て sebelum 終わる',
     wrong:'ご飯[はん]を食[た]べて終[お]わりました。',
     right:'ご飯[はん]を==食[た]べ終[お]わりました==。',
     reason:'終[お]わる menempel langsung pada **akar bentuk ます** (食[た]べ), bukan bentuk て (食[た]べて).',
    },
    {
     kind:'boundary',
     badge:'Berhenti di tengah ≠ selesai tuntas',
     wrong:'眠[ねむ]くなったので、映画[えいが]を途中[とちゅう]で見[み]終[お]わりました。',
     right:'眠[ねむ]くなったので、映画[えいが]を途中[とちゅう]で==見[み]るのをやめました==。',
     reason:'見[み]終[お]わる berarti menonton sampai akhir film. Bila berhenti di tengah jalan, pakai **やめる**.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu tugas atau kegiatan yang baru kamu tuntaskan.',
   prompt:'Tulis 1–2 kalimat memakai V-stem + 終[お]わりました (atau 終[お]わったら) tentang tugas, bacaan, atau makanan.',
   starter:'（objek）を（V-stem）==終[お]わったら==、（kegiatan berikutnya）。',
   aids:[
    {ja:'宿題[しゅくだい]',meaning:'PR / tugas'},
    {ja:'書[か]き終[お]わる',meaning:'selesai menulis'},
    {ja:'読[よ]み終[お]わる',meaning:'selesai membaca'},
    {ja:'食[た]べ終[お]わる',meaning:'selesai makan'},
    {ja:'やっと',meaning:'akhirnya'},
   ],
   placeholder:'Tulis kegiatan yang sudah kamu tuntaskan di sini…',
   rubric:[
    'Menggunakan akar bentuk ます sebelum 終[お]わる (bukan bentuk て atau kamus).',
    'Konteksnya benar-benar selesai sampai akhir, bukan berhenti di tengah jalan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V (akar ます) + ==終[お]わる==',isJa:true},
    {key:'Lampau',value:'V-stem + ==終[お]わりました==',isJa:true},
    {key:'Urutan',value:'V-stem + ==終[お]わったら==',isJa:true},
    {key:'Register',value:'Lisan & Tulisan'},
   ],
   exceptionTitle:'Tuntas sampai akhir',
   exceptionBody:'**〜終[お]わる** hanya untuk kegiatan yang mencapai ujungnya. Jika berhenti di tengah jalan, gunakan **やめる**.',
   reminder:{ja:'やっとレポートを==書[か]き終[お]わりました==。',translation:'Akhirnya saya selesai menulis laporan.'},
   relatedTitle:'Keluarga aspek fase verba',
   related:[
    {ja:'〜始[はじ]める',meaning:'mulai kegiatan'},
    {ja:'〜続[つづ]ける',meaning:'terus berlangsung'},
    {ja:'〜てしまう',meaning:'tuntas seluruhnya'},
   ],
  },
  practiceLead:'Sambungkan 終[お]わる ke akar bentuk ます dan pastikan konteksnya benar-benar menuntaskan objek hingga akhir.',
 },

 G006:{
  id:'G006',
  strandLabel:'Waktu, Aspek & Perubahan · Awal Mendadak (出す)',
  meaning:{
   heading:'Menyoroti kejadian atau reaksi yang tiba-tiba mulai di luar dugaan.',
   lead:'Bayangkan langit cerah lalu **tiba-tiba turun hujan**, atau bayi di ruangan tenang **mendadak menangis**. Untuk momen “tiba-tiba mulai” yang mengejutkan atau spontan seperti itu, bahasa Jepang memakai ==V-stem + 出[だ]す==—jauh lebih hidup daripada 〜始[はじ]める yang netral!',
   beforeAfter:{
    beforeLabel:'Mulai secara netral (始める)',
    beforeText:'赤[あか]ちゃんが泣[な]き始[はじ]めました。',
    beforeIsJapanese:true,
    beforeSub:'Bayi itu mulai menangis. (Datar / netral)',
    afterLabel:'Mulai tiba-tiba / spontan (出す)',
    afterJa:'静[しず]かな部屋[へや]で、赤[あか]ちゃんが==泣[な]き出[だ]しました==。',
    afterSub:'Di ruangan yang sunyi, bayi itu tiba-tiba menangis!',
   },
   breakdownTitle:'Bedah peran kalimat · latar + akar V ます + 出す',
   tokens:[
    {ja:'静[しず]かな部屋[へや]で',role:'Latar kontras',literal:'di ruangan sunyi'},
    {ja:'赤[あか]ちゃんが泣[な]き',role:'Pelaku + akar V ます',literal:'bayi menangis'},
    {ja:'==出[だ]しました==',role:'Mulai mendadak',literal:'tiba-tiba mulai',focus:true},
   ],
   contextSignals:['急[きゅう]に (tiba-tiba)','突然[とつぜん] (mendadak)','泣[な]き出[だ]す / 笑[わら]い出[だ]す','降[ふ]り出[だ]す'],
  },
  formation:{
   heading:'Buang ます dari kata kerja utama, lalu tempelkan 出[だ]す.',
   lead:'Sama seperti tiga pola sebelumnya, ambil **akar bentuk ます** (笑[わら]います → 笑[わら]い, 走[はし]ります → 走[はし]り) lalu tempelkan ==出[だ]す==. Bentuk lampau sopannya **出[だ]しました** dan lampau biasanya **出[だ]した**.',
   chainTitle:'Pembentukan V-stem + 出す',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'泣[な]きます · 笑[わら]います · 降[ふ]ります'},
    {form:'Buang ます',label:'泣[な]き · 笑[わら]い · 降[ふ]り'},
    {form:'==＋ 出[だ]す==',label:'泣[な]き出[だ]す · 笑[わら]い出[だ]す · 降[ふ]り出[だ]す',focus:true},
   ],
   tables:[
    {
     heading:'Pasangan paling alami untuk 〜出[だ]す',
     headers:['Kategori','Contoh V-stem + 出[だ]す','Arti'],
     rows:[
      {
       cells:['Cuaca mendadak','雨[あめ]が==降[ふ]り出[だ]した== / 風[かぜ]が==吹[ふ]き出[だ]した==','hujan tiba-tiba turun / angin mendadak bertiup'],
       jaCols:[1],
       badge:{text:'Sangat umum',tone:'mint'},
      },
      {
       cells:['Reaksi emosi','==笑[わら]い出[だ]す== / ==泣[な]き出[だ]す== / ==怒[おこ]り出[だ]す==','tiba-tiba tertawa / menangis / marah'],
       jaCols:[1],
      },
      {
       cells:['Gerakan spontan','==走[はし]り出[だ]す== / ==動[うご]き出[だ]す==','tiba-tiba berlari / mulai bergerak'],
       jaCols:[1],
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Jangan pakai **〜出[だ]す** untuk **rencana masa depan yang disengaja** atau kalimat ajakan/perintah (“Ayo mulai belajar!” → pakai **始[はじ]める**). Selain itu, kata seperti **取[と]り出[だ]す** (“mengeluarkan benda”) memakai makna fisik 出[だ]す, bukan makna “tiba-tiba mulai”.',
   qa:[
    {speaker:'A',ja:'さっきみんな急[きゅう]に==笑[わら]い出[だ]しました==ね。何[なに]があったんですか。',translation:'Tadi semua orang tiba-tiba tertawa ya. Ada apa?'},
    {speaker:'B',ja:'田中[たなか]さんが面白[おもしろ]い冗談[じょうだん]を言[い]ったんです。',translation:'Pak Tanaka baru saja melontarkan lelucon yang lucu.'},
   ],
  },
  examples:{
   heading:'Menghidupkan cerita saat cuaca berubah mendadak atau seseorang bereaksi spontan.',
   lead:'Perhatikan kata sinyal seperti **急[きゅう]に** (“tiba-tiba”) atau suasana tenang yang pecah secara mendadak.',
   sentence:{
    label:'Kalimat · Reaksi spontan di ruangan',
    ja:'静[しず]かな部屋[へや]で、赤[あか]ちゃんが==泣[な]き出[だ]しました==。',
    translation:'Di ruangan yang tenang, bayi itu tiba-tiba menangis.',
    note:'泣[な]き出[だ]しました menangkap momen pecahnya keheningan secara mendadak.',
   },
   dialogue:{
    label:'Percakapan · Di tengah jalan saat cuaca berubah',
    turns:[
     {speaker:'A',ja:'さっきまで晴[は]れていたのに、急[きゅう]に雨[あめ]が==降[ふ]り出[だ]しました==ね。',translation:'Padahal barusan cerah, tiba-tiba hujan turun ya.'},
     {speaker:'B',ja:'本当[ほんとう]ですね。駅[えき]まで走[はし]りましょう！',translation:'Iya nih. Ayo kita lari ke stasiun!'},
    ],
    note:'降[ふ]り出[だ]しました jauh lebih pas daripada 降[ふ]り始[はじ]めました ketika langit berubah drastis.',
   },
   reading:{
    label:'Bacaan singkat · Momen lucu di kelas',
    ja:'発表[はっぴょう]の練習[れんしゅう]をしていたとき、ケンが急[きゅう]に言葉[ことば]を言[い]い間違[まちが]えました。一瞬[いっしゅん]みんな黙[だま]りましたが、次[つぎ]の瞬間[しゅんかん]、クラス全員[ぜんいん]が==笑[わら]い出[だ]しました==。緊張[きんちょう]していた空気[くうき]が一気[いっき]に和[なご]みました。',
    translation:'Saat latihan presentasi, Ken tiba-tiba salah ucap. Sesaat semua orang terdiam, tetapi detik berikutnya seisi kelas mendadak meledak tertawa. Suasana yang tegang pun langsung mencair.',
    note:'笑[わら]い出[だ]しました menggambarkan tawa yang spontan pecah tanpa direncanakan.',
   },
   comparison:{
    heading:'Perbandingan · 〜出[だ]す (mendadak) vs 〜始[はじ]める (netral)',
    columns:[
     {label:'V-stem + 出[だ]す',tone:'mint'},
     {label:'V-stem + 始[はじ]める',tone:'sky'},
    ],
    rows:[
     {aspect:'Nuansa awal',cells:['**Mendadak / spontan / tak terduga**','**Netral / bertahap / terencana**']},
     {aspect:'Boleh untuk rencana / ajakan?',cells:['**Tidak cocok**','**Ya, sangat alami**']},
     {aspect:'Contoh',ja:true,cells:['急[きゅう]に雨[あめ]が==降[ふ]り出[だ]した==。','来週[らいしゅう]から==勉強[べんきょう]し始[はじ]めます==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Salah pangkal sebelum 出す',
     wrong:'犬[いぬ]が急[きゅう]に走[はし]る出[だ]しました。',
     right:'犬[いぬ]が急[きゅう]に==走[はし]り出[だ]しました==。',
     reason:'出[だ]す selalu menempel pada **akar bentuk ます** (走[はし]り), bukan bentuk kamus 走[はし]る.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai 出す untuk rencana teratur',
     wrong:'来月[らいげつ]から毎日[まいにち]日本語[にほんご]を勉強[べんきょう]し出[だ]します。',
     right:'来月[らいげつ]から毎日[まいにち]日本語[にほんご]を==勉強[べんきょう]し始[はじ]めます==。',
     reason:'Rencana terjadwal bulan depan tidak bersifat mendadak; gunakan **〜始[はじ]めます**.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu kejadian mendadak yang pernah kamu saksikan.',
   prompt:'Tulis 1–2 kalimat dengan V-stem + 出[だ]しました tentang cuaca yang tiba-tiba berubah atau reaksi spontan seseorang.',
   starter:'急[きゅう]に（subjek）が（V-stem）==出[だ]しました==。',
   aids:[
    {ja:'急[きゅう]に',meaning:'tiba-tiba'},
    {ja:'降[ふ]り出[だ]す',meaning:'tiba-tiba turun (hujan)'},
    {ja:'笑[わら]い出[だ]す',meaning:'tiba-tiba tertawa'},
    {ja:'泣[な]き出[だ]す',meaning:'tiba-tiba menangis'},
    {ja:'走[はし]り出[だ]す',meaning:'tiba-tiba berlari'},
   ],
   placeholder:'Tulis kejadian mendadakmu di sini…',
   rubric:[
    'Menggunakan akar bentuk ます sebelum 出[だ]す.',
    'Situasinya menggambarkan kejadian spontan atau tak terduga, bukan rencana terjadwal.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V (akar ます) + ==出[だ]す==',isJa:true},
    {key:'Lampau',value:'V-stem + ==出[だ]しました==',isJa:true},
    {key:'Nuansa',value:'Tiba-tiba / spontan mulai'},
    {key:'Register',value:'Lisan & Tulisan'},
   ],
   exceptionTitle:'Bukan untuk rencana',
   exceptionBody:'Hindari **〜出[だ]す** untuk rencana masa depan atau ajakan—pakailah **〜始[はじ]める**. Ingat juga 取[と]り出[だ]す = “mengeluarkan”.',
   reminder:{ja:'急[きゅう]に雨[あめ]が==降[ふ]り出[だ]しました==。',translation:'Tiba-tiba hujan mulai turun.'},
   relatedTitle:'Keluarga aspek fase verba',
   related:[
    {ja:'〜始[はじ]める',meaning:'mulai (netral)'},
    {ja:'〜続[つづ]ける',meaning:'terus berlangsung'},
    {ja:'〜終[お]わる',meaning:'selesai tuntas'},
   ],
  },
  practiceLead:'Gunakan akar bentuk ます sebelum 出[だ]す, dan pilih pola ini ketika awal kejadiannya terasa mendadak atau spontan.',
 },
};
