export default {
 G092:{
  id:'G092',
  strandLabel:'Waktu, Aspek & Perubahan · Perubahan ke Depan (ていく)',
  meaning:{
   heading:'Menggambarkan perubahan, tren, atau usaha yang terus berkembang ke masa depan.',
   lead:'Bayangkan garis waktu yang meluncur **menjauh ke depan menuju masa depan** (`今[いま] → これから`): jumlah wisatawan makin meningkat, teknologi makin berkembang, atau kamu bertekad terus berlatih bahasa Jepang ke depannya! Itulah nuansa dinamis ==V-ていく== (**ていきます**) dibandingkan verba biasa.',
   beforeAfter:{
    beforeLabel:'Pernyataan perubahan biasa (tanpa arah waktu)',
    beforeText:'これから利用[りよう]する人[ひと]が増[ふ]えます。',
    beforeIsJapanese:true,
    beforeSub:'Ke depan jumlah pengguna akan bertambah.',
    afterLabel:'Menyoroti perkembangan bertahap ke depan (ていく)',
    afterJa:'これから利用[りよう]する人[ひと]が少[すこ]しずつ==増[ふ]えていく==でしょう。',
    afterSub:'Mulai sekarang jumlah pengguna sepertinya akan terus bertambah sedikit demi sedikit.',
   },
   breakdownTitle:'Bedah peran kalimat · V-て (perubahan) + いく (arah ke depan)',
   tokens:[
    {ja:'これから',role:'Arah waktu ke depan',literal:'mulai sekarang'},
    {ja:'少[すこ]しずつ増[ふ]え==て==',role:'Verba perubahan (V-て)',literal:'bertambah sedikit demi sedikit'},
    {ja:'==いく==でしょう',role:'Terus berlanjut ke masa depan',literal:'akan terus maju',focus:true},
   ],
   contextSignals:['これから〜ていく (mulai sekarang…)','今後[こんご]〜ていく (ke depannya)','どんどん〜ていく (makin pesat)','続[つづ]けていく (terus melanjutkan)'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk て, lalu tambahkan いく.',
   lead:'Strukturnya seragam: **V-て / V-で + **==いく== (`増[ふ]えていく`, `進[すす]んでいく`, `慣[な]れていく`). Sangat sering ditemani kata keterangan arah dan laju seperti **これから** (“mulai sekarang”), **今後[こんご]** (“ke depannya”), **少[すこ]しずつ** (“sedikit demi sedikit”), dan **どんどん** (“makin cepat / deras”)!',
   chainTitle:'V kamus → V-て / V-で → + いく / いきます',
   chainKind:'transform',
   steps:[
    {form:'増[ふ]える · 進[すす]む · 頑張[がんば]る',label:'Verba perubahan / tekad'},
    {form:'増[ふ]えて · 進[すす]んで · 頑張[がんば]って',label:'Bentuk て / で'},
    {form:'==増[ふ]えていく · 頑張[がんば]っていきます==',label:'Terus berkembang / berlanjut ke depan',focus:true},
   ],
   tables:[
    {
     heading:'Dua rasa utama 〜ていく di JLPT N4',
     headers:['Rasa makna','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Tren perubahan ke depan','今後[こんご]、リモートワークがもっと==広[ひろ]がっていく==と思[おも]います。','Ke depannya, kerja jarak jauh menurut saya akan makin meluas.'],
       jaCols:[1],
       badge:{text:'Tren masa depan',tone:'mint'},
      },
      {
       cells:['Tekad terus melangkah','これからも日本語[にほんご]の勉強[べんきょう]を==続[つづ]けていきます==。','Mulai sekarang pun saya akan terus melanjutkan belajar bahasa Jepang.'],
       jaCols:[1],
       badge:{text:'Tekad',tone:'sky'},
      },
      {
       cells:['Beda arah! (G093 てくる)','最近[さいきん]、リモートワークが==広[ひろ]がってきました==。','Belakangan ini kerja jarak jauh sudah makin meluas (dulu → kini).'],
       jaCols:[1],
       badge:{text:'Dulu → Kini!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Peta arah waktu emas:** Ingat satu panah simpel! **〜てくる** (G093) = panah dari **masa lalu → menuju SEKARANG**. **〜ていく** (G092) = panah dari **SEKARANG → meluncur ke MASA DEPAN**!',
   qa:[
    {speaker:'A',ja:'来月[らいげつ]から新[あたら]しい仕事[しごと]ですね。大変[たいへん]そうですか。',translation:'Mulai bulan depan pekerjaan baru ya. Kelihatannya berat nggak?'},
    {speaker:'B',ja:'最初[さいしょ]は緊張[きんちょう]しますが、少[すこ]しずつ==慣[な]れていきたい==と思[おも]います。',translation:'Awalnya pasti deg-degan, tapi saya ingin perlahan-lahan terus membiasakan diri ke depannya.'},
   ],
  },
  examples:{
   heading:'Sangat mantap untuk berita tren, prediksi masa depan, pidato resolusi, dan penutup presentasi.',
   lead:'Perhatikan bahwa **〜ていく** juga dipakai untuk hal yang perlahan menghilang/menjauh (`雪[ゆき]が溶[と]けていく` = “salju perlahan mencair pergi”).',
   sentence:{
    label:'Kalimat · Memprediksi tren pertumbuhan',
    ja:'これからこのサービスを使[つか]う人[ひと]が、少[すこ]しずつ==増[ふ]えていく==でしょう。',
    translation:'Mulai sekarang orang yang memakai layanan ini sepertinya akan terus bertambah sedikit demi sedikit.',
    note:'これから (arah ke depan) + 少[すこ]しずつ (laju) + 増[ふ]えていくでしょう (prediksi).',
   },
   dialogue:{
    label:'Percakapan · Membicarakan cuaca menuju musim panas',
    turns:[
     {speaker:'A',ja:'今日[きょう]はもう半袖[はんそで]でもいいくらいですね。',translation:'Hari ini sudah cukup hangat sampai boleh pakai lengan pendek ya.'},
     {speaker:'B',ja:'ええ、来週[らいしゅう]からもっと==暑[あつ]くなっていく==そうですよ。',translation:'Iya, katanya mulai minggu depan akan terus makin panas lho.'},
    ],
    note:'暑[あつ]くなる → 暑[あつ]くなって + いく menggambarkan peningkatan suhu dari sekarang ke minggu depan.',
   },
   reading:{
    label:'Bacaan singkat · Rencana pengembangan taman kota',
    ja:'私[わたし]の町[まち]では、今年[ことし]から駅前[えきまえ]の広場[ひろば]を新[あたら]しくする計画[けいかく]が始[はじ]まりました。これから木[き]を植[う]えたりベンチを置[お]いたりして、町[まち]の景色[けしき]がどんどん==変[か]わっていく==予定[よてい]です。子[こ]どもからお年寄[としよ]りまで集[あつ]まりやすい場所[ばしょ]に==なっていく==でしょう。',
    translation:'Di kota saya, sejak tahun ini dimulai rencana pembaruan alun-alun depan stasiun. Mulai sekarang akan ditanami pohon dan dipasang bangku, sehingga pemandangan kota dijadwalkan akan terus berubah pesat. Tempat itu pasti akan berkembang menjadi ruang yang nyaman dikunjungi dari anak-anak hingga lansia.',
    note:'変[か]わっていく dan なっていく menyoroti perkembangan proyek dari sekarang ke masa depan.',
   },
   comparison:{
    heading:'Perbandingan · 〜ていく (Sekarang → Masa depan) vs 〜てくる (Masa lalu → Sekarang)',
    columns:[
     {label:'〜ていく (G092)',tone:'mint'},
     {label:'〜てくる (G093)',tone:'sky'},
    ],
    rows:[
     {aspect:'Arah panah waktu',cells:['**Sekarang → ke masa depan**','**Masa lalu → sampai sekarang**']},
     {aspect:'Penanda khas',cells:['`これから` · `今後[こんご]` · `〜ていきたい`','`最近[さいきん]` · `今[いま]まで` · `〜てきました`']},
     {aspect:'Contoh',ja:true,cells:['これから==寒[さむ]くなっていく==。','最近[さいきん]==寒[さむ]くなってきた==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Gunakan てくる (bukan ていく) untuk tren dari dulu sampai sekarang!',
     wrong:'最近[さいきん]、夜[よる]がだんだん涼[すず]しくなっていきました。',
     right:'最近[さいきん]、夜[よる]がだんだん==涼[すず]しくなってきました==。',
     reason:'Perubahan yang terjadi dari waktu lalu hingga **saat ini** (`最近[さいきん]`) wajib memakai **〜てきました**, bukan ていきました.',
    },
    {
     kind:'boundary',
     badge:'Pertahankan bunyi で pada verba bentuk で!',
     wrong:'これからもみんなで楽[たの]しく学[まな]んていきます。',
     right:'これからもみんなで楽[たの]しく==学[まな]んでいきます==。',
     reason:'Bentuk sambung 学[まな]ぶ adalah **学[まな]んで**, sehingga menjadi **学[まな]んでいきます**.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu prediksi tren ke depan atau tekad belajarmu mulai sekarang memakai 〜ていきます / 〜ていくでしょう!',
   prompt:'Tulis 1–2 kalimat memakai これから / 今後[こんご] + V-ていく.',
   starter:'これから（topik）が（V-て）==いくでしょう / いきます==。',
   aids:[
    {ja:'これから',meaning:'mulai sekarang'},
    {ja:'増[ふ]えていく',meaning:'akan terus bertambah'},
    {ja:'変[か]わっていく',meaning:'akan terus berubah'},
    {ja:'続[つづ]けていきます',meaning:'akan terus melanjutkan'},
    {ja:'頑張[がんば]っていきます',meaning:'akan terus berjuang'},
   ],
   placeholder:'Tulis perubahan ke depan atau tekadmu di sini…',
   rubric:[
    'Menggunakan bentuk V-て / V-で + いく dengan tepat.',
    'Menunjukkan arah perkembangan dari sekarang menuju masa depan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V-て / V-で + ==いく / いきます==',isJa:true},
    {key:'Arah waktu',value:'Sekarang → Masa depan (`これから` · `今後[こんご]`)',isJa:true},
    {key:'Tekad',value:'これからも〜==ていきます / ていきたい==',isJa:true},
    {key:'Pasangan',value:'==〜てくる== = masa lalu → sekarang',isJa:true},
   ],
   exceptionTitle:'Cek panah waktunya!',
   exceptionBody:'`これから` (ke depan) → **〜ていく**. `最近[さいきん] / 今[いま]まで` (hingga kini) → **〜てくる**.',
   reminder:{ja:'これからも毎日[まいにち]==頑張[がんば]っていきます==。',translation:'Mulai sekarang pun saya akan terus berjuang setiap hari.'},
   relatedTitle:'Keluarga arah waktu & perubahan',
   related:[
    {ja:'〜てくる (perubahan)',meaning:'berkembang hingga sekarang'},
    {ja:'〜てくる (pergi-kembali)',meaning:'pergi melakukan lalu kembali'},
    {ja:'〜ようになる',meaning:'berubah jadi bisa / terbiasa'},
   ],
  },
  practiceLead:'Gunakan V-て/V-で + いく untuk perkembangan atau tekad dari sekarang ke masa depan, dan bedakan arahnya dari 〜てくる.',
 },

 G093:{
  id:'G093',
  strandLabel:'Waktu, Aspek & Perubahan · Perubahan Hingga Kini (てくる)',
  meaning:{
   heading:'Menggambarkan perubahan, kebiasaan, atau gejala yang berkembang hingga saat ini.',
   lead:'Cuaca mendadak mulai dingin, bahasa Jepangmu makin lama makin paham, atau wajah kota berubah dari tahun lalu sampai hari ini? Semua proses yang **bergerak mendekat dari masa lalu hingga detik sekarang** memakai ==V-てくる== (**〜てきました**)!',
   beforeAfter:{
    beforeLabel:'Fakta berubah sekali saja (lampau biasa)',
    beforeText:'日本語[にほんご]が分[わ]かるようになりました。',
    beforeIsJapanese:true,
    beforeSub:'Saya sudah menjadi mengerti bahasa Jepang.',
    afterLabel:'Menyoroti proses bertahap hingga sekarang (てきました)',
    afterJa:'最近[さいきん]、日本語[にほんご]が少[すこ]しずつ==分[わ]かってきました==。',
    afterSub:'Belakangan ini saya perlahan-lahan mulai makin mengerti bahasa Jepang.',
   },
   breakdownTitle:'Bedah peran kalimat · V-て (perubahan) + きました (sampai kini)',
   tokens:[
    {ja:'最近[さいきん]、',role:'Sinyal hingga kini',literal:'belakangan ini'},
    {ja:'少[すこ]しずつ分[わ]かっ==て==',role:'Proses bertahap (V-て)',literal:'makin paham sedikit demi sedikit'},
    {ja:'==きました==',role:'Mencapai titik sekarang',literal:'telah berkembang sampai kini',focus:true},
   ],
   contextSignals:['最近[さいきん]〜てきました','だんだん〜てきた (perlahan makin…)','急[きゅう]に〜てきた (mendadak mulai…)','ずっと〜てきた (sudah terus… sejak dulu)'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk て, lalu tambahkan くる atau きました.',
   lead:'Dalam percakapan untuk melaporkan perubahan yang kamu rasakan **sekarang**, bentuk yang paling sering dipakai adalah lampau ==〜てきた / 〜てきました== (`雨[あめ]が==降[ふ]ってきました==` = “Eh, hujan mulai turun nih!”, `おなかが==すいてきました==` = “Perutku mulai keroncongan nih!”). Perhatikan: meskipun memakai `きた`, itu merujuk pada perubahan yang **baru saja mulai terasa sekarang**!',
   chainTitle:'V kamus → V-て / V-で → + きた / きました',
   chainKind:'transform',
   steps:[
    {form:'変[か]わる · 寒[さむ]くなる · 降[ふ]る',label:'Verba perubahan / gejala'},
    {form:'変[か]わって · 寒[さむ]くなって · 降[ふ]って',label:'Bentuk て'},
    {form:'==変[か]わってきました · 降[ふ]ってきました==',label:'Berkembang / mulai terasa kini',focus:true},
   ],
   tables:[
    {
     heading:'Tiga nuansa perubahan 〜てくる yang paling sering muncul',
     headers:['Nuansa','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Bertahap hingga kini','最近[さいきん]、町[まち]の景色[けしき]が少[すこ]しずつ==変[か]わってきました==。','Belakangan pemandangan kota sedikit demi sedikit berubah.'],
       jaCols:[1],
       badge:{text:'Bertahap',tone:'mint'},
      },
      {
       cells:['Baru mulai muncul detik ini!','あ、急[きゅう]に雨[あめ]が==降[ふ]ってきました==よ！','Eh, mendadak mulai turun hujan lho!'],
       jaCols:[1],
       badge:{text:'Baru mulai!',tone:'sky'},
      },
      {
       cells:['Terus berjalan sejak dulu','十年[じゅうねん]ずっとこの仕事[しごと]を==続[つづ]けてきました==。','Sudah sepuluh tahun saya terus menekuni pekerjaan ini sampai kini.'],
       jaCols:[1],
       badge:{text:'Sejak dulu → kini',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Pembeda dengan G094 (sama-sama てくる!):** Di G093, **〜てくる** bermakna **perubahan / perkembangan hingga kini** (`寒[さむ]くなってきました`, `増[ふ]えてきました`). Di G094 nanti, **〜てくる** bersama verba aksi di luar berarti **pergi melakukan sesuatu lalu kembali** (`買[か]ってきます`). Konteks dan jenis verbanya langsung membedakannya!',
   qa:[
    {speaker:'A',ja:'日本[にほん]の生活[せいかつ]にはもう慣[な]れましたか。',translation:'Sudah terbiasa dengan kehidupan di Jepang?'},
    {speaker:'B',ja:'はい、半年[はんとし]たって、だいぶ==慣[な]れてきました==！',translation:'Iya, setelah lewat setengah tahun, saya sudah cukup mulai terbiasa!'},
   ],
  },
  examples:{
   heading:'Salah satu pola paling hidup di percakapan Jepang—untuk cuaca, rasa lapar, dan kemajuan belajar.',
   lead:'Perhatikan kata keterangan laju di depan 〜てきました: **少[すこ]しずつ / だんだん** (perlahan) vs **急[きゅう]に** (mendadak)!',
   sentence:{
    label:'Kalimat · Perubahan kota dari waktu ke waktu',
    ja:'最近[さいきん]、駅[えき]の周[まわ]りの様子[ようす]がだいぶ==変[か]わってきました==。',
    translation:'Belakangan ini suasana di sekitar stasiun sudah cukup banyak berubah.',
    note:'変[か]わる → 変[か]わって + きました menyoroti perubahan bertahap hingga sekarang.',
   },
   dialogue:{
    label:'Percakapan · Merasakan cuaca mulai dingin di sore hari',
    turns:[
     {speaker:'A',ja:'夕方[ゆうがた]になって、急[きゅう]に==寒[さむ]くなってきました==ね。',translation:'Begitu sore hari, mendadak mulai dingin ya.'},
     {speaker:'B',ja:'本当[ほんとう]ですね。そろそろおなかも==すいてきました==。どこか暖[あたた]かいものを食[た]べましょうか。',translation:'Bener banget. Perutku juga mulai lapar nih. Yuk makan sesuatu yang hangat?'},
    ],
    note:'寒[さむ]くなってきました dan おなかがすいてきました adalah dua kalimat emas percakapan harian Jepang!',
   },
   reading:{
    label:'Bacaan singkat · Merasakan kemajuan belajar bahasa Jepang',
    ja:'日本語[にほんご]の勉強[べんきょう]を始[はじ]めて一年[いちねん]になります。最初[さいしょ]はニュースを聞[き]いてもほとんど分[わ]かりませんでしたが、最近[さいきん]はキーワードが少[すこ]しずつ==聞[き]き取[と]れるようになってきました==。漢字[かんじ]も前[まえ]より==読[よ]めてきた==ので、勉強[べんきょう]がますます楽[たの]しいです。',
    translation:'Sudah setahun sejak saya mulai belajar bahasa Jepang. Awalnya meski mendengarkan berita hampir tidak paham, tetapi belakangan kata-kata kuncinya sedikit demi sedikit mulai bisa tertangkap. Kanji juga mulai lebih terbaca dibanding dulu, jadi belajar makin seru.',
    note:'〜ようになってきました (“mulai perlahan jadi bisa…”) sangat alami untuk menceritakan progres belajar!',
   },
   comparison:{
    heading:'Perbandingan · 〜てきた (Perubahan hingga kini · G093) vs 〜てくる (Pergi-kembali · G094)',
    columns:[
     {label:'〜てくる (Perubahan · G093)',tone:'mint'},
     {label:'〜てくる (Pergi-kembali · G094)',tone:'sky'},
    ],
    rows:[
     {aspect:'Jenis verba',cells:['Verba **perubahan / gejala** (`増[ふ]える`, `降[ふ]る`, `なる`, `慣[な]れる`)','Verba **aksi di luar** (`買[か]う`, `洗[あら]う`, `見[み]る`, `聞[き]く`)']},
     {aspect:'Arti inti',cells:['Berkembang dari dulu → kini / mulai terasa','Pergi keluar melakukan V → lalu pulang lagi']},
     {aspect:'Contoh',ja:true,cells:['雨[あめ]が==降[ふ]ってきました==。','傘[かさ]を==買[か]ってきます==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Gunakan てくる (bukan ていく) untuk perubahan sampai sekarang!',
     wrong:'さっきから急[きゅう]に風[かぜ]が強[つよ]くなっていきました。',
     right:'さっきから急[きゅう]に風[かぜ]が==強[つよ]くなってきました==。',
     reason:'Perubahan yang terjadi dari barusan sampai **detik ini** wajib memakai **〜てきました**, bukan ていきました.',
    },
    {
     kind:'boundary',
     badge:'Bentuk sopan hanya di akhir (きました), bukan depan!',
     wrong:'だんだん暖[あたた]かくなりますきました。',
     right:'だんだん==暖[あたた]かくなってきました==。',
     reason:'Verba depan wajib **bentuk て** (`暖[あたた]かくなって`), lalu kesopanan dan lampau ada pada **きました**.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu perubahan cuaca, kebiasaan, atau kemajuan belajarmu hingga sekarang memakai 〜てきました!',
   prompt:'Tulis 1–2 kalimat memakai 最近[さいきん] / だんだん / 急[きゅう]に + V-てきました.',
   starter:'最近[さいきん]、（topik）が（少[すこ]しずつ / だんだん）（V-て）==きました==。',
   aids:[
    {ja:'最近[さいきん]',meaning:'belakangan ini'},
    {ja:'だんだん',meaning:'lama-kelamaan / perlahan'},
    {ja:'分[わ]かってきました',meaning:'mulai makin paham'},
    {ja:'慣[な]れてきました',meaning:'mulai terbiasa'},
    {ja:'寒[さむ]くなってきました',meaning:'mulai menjadi dingin'},
   ],
   placeholder:'Tulis perubahan yang kamu rasakan hingga kini di sini…',
   rubric:[
    'Menggunakan bentuk V-て / V-で + きました dengan tepat.',
    'Menyatakan perkembangan dari masa lalu menuju saat ini atau gejala yang baru mulai muncul.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V-て / V-で + ==きた / きました==',isJa:true},
    {key:'Arah waktu',value:'Masa lalu → Sekarang (`最近[さいきん]` · `だんだん`)',isJa:true},
    {key:'Mulai terasa',value:'雨[あめ]が==降[ふ]ってきた== · おなかが==すいてきた==',isJa:true},
    {key:'Progres',value:'〜ように==なってきました== (mulai jadi bisa)',isJa:true},
   ],
   exceptionTitle:'てきました = baru mulai terasa SEKARANG!',
   exceptionBody:'Meski memakai lampau `きました`, kalimat seperti **寒[さむ]くなってきました** berarti kamu merasakannya **sekarang juga**!',
   reminder:{ja:'日本語[にほんご]が少[すこ]しずつ==分[わ]かってきました==。',translation:'Saya sedikit demi sedikit mulai mengerti bahasa Jepang.'},
   relatedTitle:'Keluarga arah waktu & perubahan',
   related:[
    {ja:'〜ていく',meaning:'berkembang ke masa depan'},
    {ja:'〜てくる (pergi-kembali)',meaning:'pergi melakukan lalu kembali'},
    {ja:'〜ようになる',meaning:'menjadi bisa / terbiasa'},
   ],
  },
  practiceLead:'Sambungkan bentuk て ke きました untuk menggambarkan perubahan yang berkembang hingga saat ini atau gejala yang baru saja mulai terasa.',
 },

 G094:{
  id:'G094',
  strandLabel:'Kemampuan, Rencana & Niat · Pergi Lalu Kembali (てくる)',
  meaning:{
   heading:'Menyatakan pergi meninggalkan tempat sebentar untuk melakukan sesuatu lalu kembali.',
   lead:'Sedang duduk bareng teman lalu mau ke minimarket sebentar beli kopi atau ke toilet cuci tangan? Dalam bahasa Jepang, tidak cukup bilang `コーヒーを買[か]います`—tambahkan ==〜てくる== (**〜てきます**): `ちょっとコーヒーを==買[か]ってきます==` (“Saya pergi beli kopi sebentar lalu balik lagi ya”)! Satu kata ini langsung memberi kepastian bahwa **kamu akan kembali ke sini**.',
   visual:{
    mode:'perspective',
    actorRole:'Titik awal (tempat sekarang)',
    actorJa:'ここ（席[せき]・家[いえ]）',
    actorSub:'Berangkat sebentar lalu KEMBALI ke sini',
    actionJa:'ちょっと==買[か]ってきます==',
    actionLabel:'Pergi melakukan V → lalu pulang ke asal',
    targetRole:'Tujuan sementara',
    targetJa:'コンビニ・受付[うけつけ]',
    targetSub:'Tempat melakukan tindakan V',
   },
   breakdownTitle:'Bedah peran kalimat · V-て (tindakan di luar) + きます (kembali ke asal)',
   tokens:[
    {ja:'ちょっとコンビニで',role:'Tujuan singkat',literal:'sebentar di minimarket'},
    {ja:'コーヒーを買[か]っ==て==',role:'Aksi di tempat lain (V-て)',literal:'membeli kopi'},
    {ja:'==きます==',role:'Pasti kembali ke sini',literal:'lalu balik lagi',focus:true},
   ],
   contextSignals:['ちょっと〜てきます (permisi sebentar…)','買[か]ってきます (pergi beli lalu balik)','見[み]てきます (pergi lihat sebentar)','手[て]を洗[あら]ってきます'],
  },
  formation:{
   heading:'Ubah kata kerja tindakan ke bentuk て, lalu tambahkan くる.',
   lead:'Aturannya simpel: **V-て / V-で + **==きます== (mau berangkat lalu kembali) atau ==きました== (tadi sudah pergi melakukan lalu baru balik!). Sangat alami diawali kata **ちょっと** (“sebentar”) agar terasa sopan saat pamit meninggalkan meja atau grup.',
   chainTitle:'V kamus → V-て / V-で → + きます / きました',
   chainKind:'transform',
   steps:[
    {form:'買[か]う · 見[み]る · 聞[き]く',label:'Aksi di tempat tujuan'},
    {form:'買[か]って · 見[み]て · 聞[き]いて',label:'Bentuk て'},
    {form:'==買[か]ってきます · 聞[き]いてきました==',label:'Pergi beli / Tadi sudah pergi tanya',focus:true},
   ],
   tables:[
    {
     heading:'Frasa wajib harian 〜てくる (pergi-lalu-kembali)',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Pamit sebentar (akan balik)','ちょっと手[て]を==洗[あら]ってきます==。','Saya permisi cuci tangan sebentar (nanti balik).'],
       jaCols:[1],
       badge:{text:'Sangat sering!',tone:'mint'},
      },
      {
       cells:['Beli sesuatu lalu pulang','スーパーで牛乳[ぎゅうにゅう]を==買[か]ってきます==。','Saya pergi beli susu di supermarket dulu ya.'],
       jaCols:[1],
      },
      {
       cells:['Sudah pergi & baru kembali','受付[うけつけ]で時間[じかん]を==聞[き]いてきました==。','Saya tadi sudah pergi menanyakan jamnya di resepsionis (lalu balik ke sini).'],
       jaCols:[1],
       badge:{text:'てきました',tone:'sky'},
      },
      {
       cells:['Salam berangkat rumah!','==行[い]ってきます==！','Saya berangkat dulu ya! (dan pasti pulang lagi!)'],
       jaCols:[1],
       badge:{text:'Asal いってきます!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Tahukah kamu?** Salam harian Jepang **いってきます** (`行[い]ってきます`) sebenarnya adalah bentuk **〜てきます** dari `行[い]く` (“Saya pergi lalu akan pulang lagi”)! Itulah sebabnya kamu tidak mengucapkannya saat pindah rumah permanen atau pergi tanpa kembali.',
   qa:[
    {speaker:'A',ja:'あれ、田中[たなか]さん、どこへ行[い]くんですか。',translation:'Eh, Tanaka-san mau pergi ke mana?'},
    {speaker:'B',ja:'ちょっと郵便局[ゆうびんきょく]で手紙[てがみ]を==出[だ]してきます==。十分[じゅっぷん]で戻[もど]りますね。',translation:'Mau kirim surat sebentar di kantor pos. Sepuluh menit lagi saya balik ya.'},
   ],
  },
  examples:{
   heading:'Sangat berguna setiap hari di rumah, kantor, kelas, dan saat jalan-jalan bareng teman.',
   lead:'Perhatikan: saat kamu mengatakan `ちょっと見[み]てきます` (“Saya cek ke sana sebentar ya”), temanmu langsung tahu kamu **tidak pergi pulang permanen**, melainkan akan kembali ke tempat itu.',
   sentence:{
    label:'Kalimat · Pamit mengambil minuman',
    ja:'ちょっと自販機[じはんき]で水[みず]を==買[か]ってきます==ね。',
    translation:'Saya pergi beli air sebentar di mesin penjual otomatis ya.',
    note:'買[か]う → 買[か]って + きます (pergi ke mesin → beli → balik lagi ke sini).',
   },
   dialogue:{
    label:'Percakapan · Saling membantu saat antre atau menunggu',
    turns:[
     {speaker:'A',ja:'次[つぎ]のバス、何時[なんじ]に出[で]るか分[わ]かる？',translation:'Tahu nggak bus berikutnya berangkat jam berapa?'},
     {speaker:'B',ja:'うーん、案内板[あんないばん]をちょっと==見[み]てくる==よ。ここで荷物[にもつ]を見[み]ててくれる？',translation:'Hmm, aku pergi lihat papan jadwalnya sebentar ya. Bisa tolong jaga barang di sini?'},
    ],
    note:'見[み]てくるよ (bentuk santai) = pergi mengecek sebentar lalu kembali ke titik awal.',
   },
   reading:{
    label:'Bacaan singkat · Berbagi tugas sebelum rapat',
    ja:'会議[かいぎ]の十分前[じゅっぷんまえ]に準備[じゅんび]をしていましたが、資料[しりょう]が三部[さんぶ]足[た]りませんでした。私[わたし]は同僚[どうりょう]に「すぐコピーを==取[と]ってきます==」と言[い]って部屋[へや]を出[で]ました。急[いそ]いで==印刷[いんさつ]してきました==ので、時間[じかん]に間[ま]に合[あ]いました。',
    translation:'Sepuluh menit sebelum rapat kami sedang bersiap, tetapi dokumennya kurang tiga rangkap. Saya berkata ke rekan kerja, “Saya segera pergi memfotokopi dulu ya,” lalu keluar ruangan. Karena saya buru-buru mencetaknya lalu kembali, kami sempat tepat waktu.',
    note:'取[と]ってきます (pamit berangkat) → 印刷[いんさつ]してきました (lapor sudah pergi mengerjakan dan kembali).',
   },
   comparison:{
    heading:'Perbandingan · V-てきます (Pergi-kembali · G094) vs V-ます (Tanpa info kembali)',
    columns:[
     {label:'V-てきます (G094)',tone:'mint'},
     {label:'V-ます (Biasa)',tone:'sky'},
    ],
    rows:[
     {aspect:'Informasi gerak',cells:['Jelas: **pergi → lakukan V → balik ke titik awal**','Hanya menyebut aksi V (tidak jelas bakal balik atau tidak)']},
     {aspect:'Kesan saat pamit',cells:['**Ramah & menenangkan** (“Sebentar ya, balik lagi!”)','Terasa agak putus jika dipakai pamit sebentar']},
     {aspect:'Contoh',ja:true,cells:['ちょっと電話[でんわ]を==かけてきます==。','電話[でんわ]を==かけます==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Ubah verba ke bentuk て/で yang benar sebelum きます!',
     wrong:'ちょっと受付[うけつけ]で聞[き]くきます。',
     right:'ちょっと受付[うけつけ]で==聞[き]いてきます==。',
     reason:'Selalu ubah dulu ke bentuk て/で (`聞[き]く → 聞[き]いて`, `読[よ]む → 読[よ]んで`) baru tambah **きます**.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai 〜てきます jika tidak akan kembali ke titik semula!',
     wrong:'お先[さき]に失礼[しつれい]します。家[いえ]に帰[かえ]ってきます。（saat pulang kerja di kantor）',
     right:'お先[さき]に失礼[しつれい]します。',
     reason:'`帰[かえ]ってきます` berarti kamu pulang sebentar lalu **balik lagi ke kantor**! Kalau selesai kerja dan tidak kembali, cukup ucapkan salam pulang biasa.',
    },
   ],
  },
  writing:{
   heading:'Bayangkan kamu sedang bersama teman atau di kantor dan perlu pergi sebentar—tulis kalimat pamit dengan 〜てきます!',
   prompt:'Tulis 1–2 kalimat memakai ちょっと + V-てきます (atau V-てきました untuk melapor baru kembali).',
   starter:'ちょっと（tempatで）（V-て）==きます==。',
   aids:[
    {ja:'ちょっと',meaning:'sebentar'},
    {ja:'買[か]ってきます',meaning:'pergi beli lalu balik'},
    {ja:'手[て]を洗[あら]ってきます',meaning:'pergi cuci tangan sebentar'},
    {ja:'見[み]てきます',meaning:'pergi cek sebentar'},
    {ja:'聞[き]いてきました',meaning:'tadi sudah pergi bertanya'},
   ],
   placeholder:'Tulis kalimat pergi-lalu-kembali 〜てきます di sini…',
   rubric:[
    'Mengubah verba ke bentuk て/で yang tepat sebelum きます / きました.',
    'Dipakai dalam situasi pergi sebentar lalu kembali ke tempat semula.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Akan pergi-balik',value:'ちょっと V-て + ==きます==',isJa:true},
    {key:'Baru saja balik',value:'V-て + ==きました==',isJa:true},
    {key:'Santai',value:'V-て + ==くる==よ',isJa:true},
    {key:'Beda G093',value:'G093 = perubahan hingga kini · ==G094== = pergi-lalu-kembali'},
   ],
   exceptionTitle:'Harus ada gerak KEMBALI!',
   exceptionBody:'Selalu menyiratkan kamu **kembali ke tempat awal** (seperti `いってきます`). Jangan dipakai kalau kamu pergi dan tidak kembali lagi!',
   reminder:{ja:'ちょっとコーヒーを==買[か]ってきます==ね。',translation:'Saya pergi beli kopi sebentar lalu balik ya.'},
   relatedTitle:'Keluarga verba bantu てくる / ていく',
   related:[
    {ja:'〜てくる (perubahan)',meaning:'berkembang hingga kini'},
    {ja:'〜ていく',meaning:'berkembang ke depan'},
    {ja:'〜ついでに',meaning:'sekalian melakukan'},
   ],
  },
  practiceLead:'Ubah verba ke bentuk て/で sebelum きます/きました, dan gunakan untuk rangkaian gerak pergi melakukan sesuatu lalu kembali ke titik semula.',
 },

 G095:{
  id:'G095',
  strandLabel:'Waktu, Aspek & Perubahan · Melakukan Bersamaan (ながら)',
  meaning:{
   heading:'Menyatakan satu orang melakukan dua kegiatan secara bersamaan.',
   lead:'Belajar **sambil** mendengarkan musik, atau berjalan **sambil** mengobrol dengan teman? Pakailah ==V1-stem + ながら + V2==! Dua rahasia kecil agar tidak salah paham: **(1) Pelakunya HARUS orang yang sama** di V1 dan V2, dan **(2) Kegiatan UTAMA selalu ditaruh di belakang (V2)**, sedangkan V1 hanyalah kegiatan pendamping!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'V1 · Aksi pendamping (V ます-stem)',
    leftJa:'音楽[おんがく]を聞[き]き',
    leftSub:'Sambil mendengarkan musik',
    bridgeJa:'==ながら==',
    bridgeLabel:'“sambil”',
    rightLabel:'V2 · Aksi UTAMA (pelaku sama!)',
    rightJa:'日本語[にほんご]を勉強[べんきょう]します。',
    rightSub:'Saya belajar bahasa Jepang.',
   },
   breakdownTitle:'Bedah peran kalimat · V1 ます-stem + ながら + V2 utama',
   tokens:[
    {ja:'音楽[おんがく]を聞[き]き',role:'Aksi pendamping (ます-stem)',literal:'mendengarkan musik'},
    {ja:'==ながら==、',role:'Bersamaan (“sambil”)',literal:'sambil',focus:true},
    {ja:'日本語[にほんご]を勉強[べんきょう]します',role:'Aksi utama (pelaku sama)',literal:'belajar bahasa Jepang'},
   ],
   contextSignals:['Vます-stem＋ながら','話[はな]しながら (sambil mengobrol)','見[み]ながら (sambil melihat)','働[はたら]きながら (sambil bekerja)'],
  },
  formation:{
   heading:'Buang ます dari kata kerja pendamping, tempelkan ながら, lalu taruh aksi utama di belakang.',
   lead:'Aturan bentuknya paling bersih di seluruh N4: **V1 ます-stem + **==ながら==** + V2** (`飲[の]みます → 飲[の]み==ながら==`, `見[み]ます → 見[み]==ながら==`, `運転[うんてん]します → 運転[うんてん]し==ながら==`). Ingat pula: kedua kegiatan tidak harus terjadi di detik yang sama persis—bisa juga berlangsung **dalam periode hidup yang paralel** (`働[はたら]き==ながら==大学[だいがく]に通[かよ]っています` = “kuliah sambil bekerja”)!',
   chainTitle:'V1 ます → buang ます → + ながら + V2 (utama)',
   chainKind:'transform',
   steps:[
    {form:'聞[き]きます · 見[み]ます · 働[はたら]きます',label:'V1 bentuk ます'},
    {form:'聞[き]き · 見[み] · 働[はたら]き',label:'Buang ます (akar ます)'},
    {form:'==聞[き]きながら勉強[べんきょう]する==',label:'Aksi pendamping + ながら + Aksi utama',focus:true},
   ],
   tables:[
    {
     heading:'Contoh 〜ながら (momen bersamaan & periode paralel)',
     headers:['Jenis','Contoh kalimat','Kegiatan utama (V2)'],
     rows:[
      {
       cells:['Momen bersamaan','コーヒーを==飲[の]みながら==新聞[しんぶん]を読[よ]みます。','**Membaca koran** (minum kopi = pendamping)'],
       jaCols:[1],
       badge:{text:'V2 = Utama!',tone:'mint'},
      },
      {
       cells:['Keselamatan (larangan)','スマホを==見[み]ながら==歩[ある]いてはいけません。','**Berjalan** (melihat HP = pendamping)'],
       jaCols:[1],
      },
      {
       cells:['Periode paralel','アルバイトを==しながら==日本語[にほんご]学校[がっこう]に通[かよ]っています。','**Sekolah bahasa** (kerja paruh waktu = paralel)'],
       jaCols:[1],
       badge:{text:'Paralel!',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan emas subjek & fokus:** **(1)** Subjek V1 dan V2 **WAJIB orang yang sama**—jika dua orang berbeda (`Ibu memasak sementara Ayah membaca koran`), JANGAN pakai ながら (pakai **〜間[あいだ]**)! **(2)** Letakkan tujuan utama di **V2** (`地図[ちず]を見[み]ながら歩[ある]く` = jalan sambil lihat peta, bukan sebaliknya).',
   qa:[
    {speaker:'A',ja:'電車[でんしゃ]の中[なか]でよく何[なに]をしていますか。',translation:'Di dalam kereta kamu biasanya ngapain?'},
    {speaker:'B',ja:'外[そと]の景色[けしき]を==見[み]ながら==、友達[ともだち]とメッセージのやり取[と]りをしています。',translation:'Sambil melihat pemandangan luar, saya bertukar pesan dengan teman.'},
   ],
  },
  examples:{
   heading:'Sangat akrab untuk kebiasaan sehari-hari, aturan keselamatan lalu lintas, dan gaya hidup kerja-kuliah.',
   lead:'Perhatikan: bentuk waktu (lampau/sekarang) dan sopan/santai hanya muncul pada **V2** di ujung kalimat; V1 sebelum ながら selalu tetap akar ます!',
   sentence:{
    label:'Kalimat · Berjalan santai bersama teman',
    ja:'友達[ともだち]と==話[はな]しながら==駅[えき]まで歩[ある]きました。',
    translation:'Saya berjalan sampai stasiun sambil mengobrol dengan teman.',
    note:'話[はな]します → 話[はな]し + ながら; subjek saya melakukan keduanya (友達[ともだち]と = teman yang diajak bicara).',
   },
   dialogue:{
    label:'Percakapan · Menanyakan cara membagi waktu belajar',
    turns:[
     {speaker:'A',ja:'仕事[しごと]が忙[いそが]しいのに、いつ勉強[べんきょう]しているんですか。',translation:'Padahal kerjaan sibuk, kamu belajarnya kapan?'},
     {speaker:'B',ja:'会社[かいしゃ]へ==歩[ある]きながら==、イヤホンで日本語[にほんご]のリスニングを聞[き]いているんです。',translation:'Sambil jalan kaki ke kantor, saya mendengarkan latihan menyimak bahasa Jepang pakai earphone.'},
    ],
    note:'歩[ある]きながら (pendamping) + 聞[き]いている (fokus utama cerita).',
   },
   reading:{
    label:'Bacaan singkat · Malam santai di kafe dekat rumah',
    ja:'金曜日[きんようび]の夜[よる]は、仕事[しごと]の帰[かえ]りに駅[えき]の近[ちか]くのカフェに寄[よ]ります。窓[まど]の席[せき]で温[あたた]かい紅茶[こうちゃ]を==飲[の]みながら==、一週間[いっしゅうかん]の日記[にっき]を書[か]くのが好[す]きです。静[しず]かな音楽[おんがく]を==聞[き]きながら==ゆっくり過[す]ごすと、疲[つか]れが取[と]れます。',
    translation:'Jumat malam sepulang kerja saya mampir ke kafe dekat stasiun. Saya suka menulis jurnal mingguan di kursi dekat jendela sambil minum teh hangat. Menghabiskan waktu santai sambil mendengarkan musik lembut membuat lelah hilang.',
    note:'飲[の]みながら dan 聞[き]きながら membingkai suasana santai yang menyertai kegiatan utama.',
   },
   comparison:{
    heading:'Perbandingan · V-stem＋ながら vs 〜間[あいだ]',
    columns:[
     {label:'V1-stem＋ながら V2',tone:'mint'},
     {label:'A間[あいだ]、B',tone:'sky'},
    ],
    rows:[
     {aspect:'Pelaku / Subjek',cells:['**WAJIB 1 orang yang sama**','**Boleh 2 orang berbeda** (`母[はは]が寝[ね]ている間[あいだ]、私[わたし]は…`)']},
     {aspect:'Sifat V1',cells:['Aktivitas **sengaja/berdurasi** yang dilakukan bersama V2','Rentang waktu / keadaan apa pun']},
     {aspect:'Contoh',ja:true,cells:['テレビを==見[み]ながら==食事[しょくじ]する。','子[こ]どもが寝[ね]ている==間[あいだ]==、本[ほん]を読[よ]む。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Gunakan akar ます sebelum ながら, bukan bentuk kamus atau て!',
     wrong:'音楽[おんがく]を聞[き]くながら走[はし]ります。',
     right:'音楽[おんがく]を==聞[き]きながら==走[はし]ります。',
     reason:'ながら selalu menempel pada **akar bentuk ます** (`聞[き]きます → 聞[き]きながら`), bukan bentuk kamus atau bentuk て.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai ながら jika subjek V1 dan V2 berbeda!',
     wrong:'母[はは]が料理[りょうり]を作[つく]りながら、父[ちち]は新聞[しんぶん]を読[よ]んでいます。',
     right:'母[はは]が料理[りょうり]を作[つく]っている==間[あいだ]==、父[ちち]は新聞[しんぶん]を読[よ]んでいます。',
     reason:'Karena Ibu dan Ayah adalah **dua pelaku berbeda**, tidak boleh memakai ながら—pakailah **〜間[あいだ]**.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan kebiasaan multitasking-mu sehari-hari memakai 〜ながら!',
   prompt:'Tulis 1–2 kalimat memakai V1-stem + ながら + V2 utama (pastikan pelakunya sama!).',
   starter:'（V1 ます-stem）==ながら==、（kegiatan utama V2）。',
   aids:[
    {ja:'音楽[おんがく]を聞[き]きながら',meaning:'sambil mendengarkan musik'},
    {ja:'コーヒーを飲[の]みながら',meaning:'sambil minum kopi'},
    {ja:'話[はな]しながら',meaning:'sambil mengobrol'},
    {ja:'メモを取[と]りながら',meaning:'sambil mencatat'},
    {ja:'働[はたら]きながら',meaning:'sambil bekerja'},
   ],
   placeholder:'Tulis kegiatan bersamaanmu dengan 〜ながら di sini…',
   rubric:[
    'Menggunakan akar bentuk ます (bukan kamus/て) sebelum ながら.',
    'Subjek kedua kegiatan sama dan V2 adalah kegiatan utama.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V1 (akar ます) + ==ながら== + V2 (utama)',isJa:true},
    {key:'Pelaku',value:'WAJIB 1 orang yang sama di V1 dan V2'},
    {key:'Fokus',value:'V1 = pendamping · ==V2 = kegiatan utama=='},
    {key:'Beda subjek',value:'Ganti ke ==〜間[あいだ]== (G056)',isJa:true},
   ],
   exceptionTitle:'Cek subjek & letakkan inti di V2!',
   exceptionBody:'Jangan pakai ながら untuk dua pelaku berbeda. Letakkan kegiatan utamanya di belakang (`メモを取[と]りながら聞[き]く`).',
   reminder:{ja:'音楽[おんがく]を==聞[き]きながら==ジョギングします。',translation:'Saya joging sambil mendengarkan musik.'},
   relatedTitle:'Keluarga kegiatan bersamaan',
   related:[
    {ja:'〜間[あいだ]',meaning:'sepanjang rentang (boleh beda subjek)'},
    {ja:'〜まま',meaning:'dalam keadaan tetap…'},
    {ja:'〜ついでに',meaning:'sekalian melakukan'},
   ],
  },
  practiceLead:'Buang ます pada V1 sebelum ながら, pastikan pelakunya sama di V1 dan V2, dan letakkan kegiatan utama di V2.',
 },

 G096:{
  id:'G096',
  strandLabel:'Waktu, Aspek & Perubahan · Interval Teratur (おきに)',
  meaning:{
   heading:'Menyebut kejadian yang berulang dengan selang waktu atau jarak yang teratur.',
   lead:'Bus bandara berangkat **setiap 30 menit sekali**, atau lampu jalan dipasang **tiap jarak 10 meter**? Pakailah ==Angka + Satuan + おきに==! Kuncinya ada pada kata `おく` (meletakkan jeda): pola ini menyoroti **selang teratur di antara dua kejadian yang berurutan**.',
   beforeAfter:{
    beforeLabel:'Menyebut jadwal satu kali saja',
    beforeText:'次[つぎ]のバスは三十分後[さんじゅっぷんご]に出[で]ます。',
    beforeIsJapanese:true,
    beforeSub:'Bus berikutnya berangkat 30 menit lagi.',
    afterLabel:'Menyebut interval berulang teratur (おきに)',
    afterJa:'このバスは==三十分[さんじゅっぷん]おきに==出[で]ます。',
    afterSub:'Bus ini berangkat setiap selang 30 menit sekali.',
   },
   breakdownTitle:'Bedah peran kalimat · Angka + Satuan + おきに',
   tokens:[
    {ja:'このバスは',role:'Topik jadwal',literal:'bus ini'},
    {ja:'三十分[さんじゅっぷん]==おきに==',role:'Interval teratur (30 menit)',literal:'tiap selang 30 menit',focus:true},
    {ja:'出[で]ます',role:'Kejadian berulang',literal:'berangkat'},
   ],
   contextSignals:['三十分[さんじゅっぷん]おきに (tiap 30 menit)','十[じゅう]メートルおきに (tiap 10 meter)','一日[いちにち]おきに (selang 1 hari / 2 hari sekali!)','一[ひと]つおきに (selang 1 kursi)'],
  },
  formation:{
   heading:'Tempelkan おきに langsung di belakang angka dan satuan.',
   lead:'Aturan sambungnya sangat ketat dan rapi: ==Angka + Satuan + おきに== (`十五分[じゅうごふん]==おきに==`, `二時間[にじかん]==おきに==`, `百[ひゃく]メートル==おきに==`). **Hati-hati jebakan legendaris JLPT pada hitungan hari/benda:** **一日[いちにち]おきに** artinya **“selang 1 hari kosong”** (Senin → Rabu → Jumat = **2 hari sekali**!), dan **一[ひと]つおきに** artinya **“kosongkan 1 kursi di antaranya”**!',
   chainTitle:'Angka + Satuan (menit / jam / meter / hari) + おきに',
   chainKind:'formula',
   steps:[
    {form:'Angka + Satuan',label:'三十分[さんじゅっぷん] · 二時間[にじかん] · 一日[いちにち]'},
    {form:'＋ ==おきに==',label:'Selang teratur',focus:true},
    {form:'Predikat berulang',label:'出[で]ます · 並[なら]んでいます · 飲[の]みます'},
   ],
   tables:[
    {
     heading:'Peta bacaan jitu 〜おきに (jam/menit vs hari/benda!)',
     headers:['Ekspresi','Pola nyata di jadwal / ruang','Arti'],
     rows:[
      {
       cells:['==十五分[じゅうごふん]おきに==','10:00 → 10:15 → 10:30 → 10:45','Setiap 15 menit sekali'],
       jaCols:[0],
       badge:{text:'Menit / Jam',tone:'mint'},
      },
      {
       cells:['==十[じゅう]メートルおきに==','0m → 10m → 20m → 30m','Setiap jarak 10 meter'],
       jaCols:[0],
      },
      {
       cells:['==一日[いちにち]おきに==','**Senin** · (Selasa libur) · **Rabu** · (Kamis libur) · **Jumat**','**Selang 1 hari** (= 2 hari sekali!)'],
       jaCols:[0],
       badge:{text:'Jebakan JLPT!',tone:'sand'},
      },
      {
       cells:['==一[ひと]つおきに==','（Duduk） · （Kosong） · （Duduk） · （Kosong）','Selang satu (lompat satu)'],
       jaCols:[0],
       badge:{text:'Lompat 1!',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Batas sambungan penting:** **〜おきに hanya untuk Angka + Satuan!** Kamu TIDAK bisa menempelkannya pada kata benda tanpa angka seperti `駅[えき]おきに` × atau verba seperti `会[あ]うおきに` ×—untuk “setiap stasiun” atau “setiap kali bertemu”, gunakan **〜ごとに** (G097)!',
   qa:[
    {speaker:'A',ja:'すみません、空港[くうこう]行[ゆ]きのバスはどのくらいの間隔[かんかく]で出[で]ますか。',translation:'Permisi, bus menuju bandara berangkat tiap selang berapa lama ya?'},
    {speaker:'B',ja:'昼間[ひるま]は==二十分[にじゅっぷん]おきに==出[で]ていますよ。',translation:'Kalau siang hari berangkat setiap 20 menit sekali lho.'},
   ],
  },
  examples:{
   heading:'Wajib kuasai untuk membaca jadwal kereta/feri, aturan minum obat, dan denah tempat duduk.',
   lead:'Cermati bacaan berikut untuk melihat betapa praktisnya **一日[いちにち]おきに** saat membaca jadwal feri atau olahraga rutin!',
   sentence:{
    label:'Kalimat · Jadwal bus kota',
    ja:'この駅[えき]から空港[くうこう]まで、バスが==三十分[さんじゅっぷん]おきに==出[で]ています。',
    translation:'Dari stasiun ini ke bandara, bus berangkat setiap selang 30 menit.',
    note:'三十分[さんじゅっぷん] + おきに = jarak 30 menit antara satu keberangkatan dan berikutnya.',
   },
   dialogue:{
    label:'Percakapan · Mengatur tempat duduk berjarak di aula',
    turns:[
     {speaker:'A',ja:'会場[かいじょう]のいす、どのくらい間隔[かんかく]をあけましょうか。',translation:'Kursi di aula mau kita beri jarak seberapa?'},
     {speaker:'B',ja:'ゆったり座[すわ]れるように、==一[ひと]つおきに==座[すわ]ってもらうことにしましょう。',translation:'Supaya bisa duduk lega, mari kita minta peserta duduk selang satu kursi (lompat satu).'},
    ],
    note:'一[ひと]つおきに = duduk, kosong satu, duduk, kosong satu.',
   },
   reading:{
    label:'Bacaan singkat · Jadwal kapal feri dan olahraga pagi',
    ja:'私[わたし]の住[す]む島[しま]と本土[ほんど]を結[むす]ぶフェリーは、冬[ふゆ]の間[あいだ]は==一日[いちにち]おきに==運航[うんこう]しています。月曜日[げつようび]、水曜日[すいようび]、金曜日[きんようび]に出[で]ます。また、公園[こうえん]のジョギングコースには==百[ひゃく]メートルおきに==距離[きょり]の看板[かんばん]が立[た]っています。',
    translation:'Kapal feri yang menghubungkan pulau tempat tinggal saya dan daratan utama beroperasi selang sehari selama musim dingin—berangkat setiap Senin, Rabu, dan Jumat. Selain itu, di lintasan lari taman terpasang papan jarak setiap 100 meter.',
    note:'Perhatikan penjelasan kalendernya: 一日[いちにち]おきに = Senin, Rabu, Jumat (menyelang 1 hari)!',
   },
   comparison:{
    heading:'Perbandingan · 〜おきに vs 〜ごとに (sering keluar bareng di JLPT!)',
    columns:[
     {label:'〜おきに (G096)',tone:'mint'},
     {label:'〜ごとに (G097)',tone:'sky'},
    ],
    rows:[
     {aspect:'Kata di depan',cells:['**Hanya Angka + Satuan** (`十分[じゅっぷん]おきに`, `一日[いちにち]おきに`)','**Angka+Satuan, Nomina, atau V kamus** (`駅[えき]ごとに`, `会[あ]うごとに`)']},
     {aspect:'Beda di hitungan hari!',cells:['`一日[いちにち]==おきに==` = **2 hari sekali** (sela 1 hari)','`二日[ふつか]==ごとに==` = **2 hari sekali** (setiap 2 hari)']},
     {aspect:'Contoh',ja:true,cells:['==三十分[さんじゅっぷん]おきに==出[で]る。','==駅[えき]ごとに==止[と]まる。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'一日おきに = 2 hari sekali (sela 1 hari), BUKAN setiap hari!',
     wrong:'私[わたし]は毎日[まいにち]、一日[いちにち]おきにジョギングしています。',
     right:'私[わたし]は==一日[いちにち]おきに==（二日[ふつか]に一度[いちど]）ジョギングしています。',
     reason:'**一日[いちにち]おきに** menyelang satu hari penuh di antaranya (Senin–Rabu–Jumat). Untuk setiap hari, pakai **毎日[まいにち]**.',
    },
    {
     kind:'boundary',
     badge:'おきに tidak bisa menempel pada nomina tanpa angka atau verba!',
     wrong:'この電車[でんしゃ]は駅[えき]おきに止[と]まります。',
     right:'この電車[でんしゃ]は==駅[えき]ごとに==止[と]まります。',
     reason:'駅[えき] bukan angka + satuan. Untuk “di setiap stasiun”, pakailah **駅[えき]ごとに**.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu jadwal berulang atau jarak teratur di sekitarmu memakai 〜おきに!',
   prompt:'Tulis 1–2 kalimat memakai Angka + Satuan (menit, jam, hari, meter) + おきに.',
   starter:'（topik）は（angka + satuan）==おきに==（kejadian berulang）。',
   aids:[
    {ja:'十分[じゅっぷん]おきに',meaning:'setiap 10 menit'},
    {ja:'三十分[さんじゅっぷん]おきに',meaning:'setiap 30 menit'},
    {ja:'一日[いちにち]おきに',meaning:'selang sehari (2 hari sekali)'},
    {ja:'一[ひと]つおきに',meaning:'selang satu (lompat 1)'},
    {ja:'十[じゅう]メートルおきに',meaning:'setiap jarak 10 meter'},
   ],
   placeholder:'Tulis jadwal atau jarak teratur 〜おきに di sini…',
   rubric:[
    'Menggunakan Angka + Satuan di depan おきに (bukan nomina polos atau verba).',
    'Memahami dengan tepat makna selang (terutama 一日[いちにち]おきに = 2 hari sekali).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'Angka + Satuan + ==おきに==',isJa:true},
    {key:'Waktu / Jarak',value:'三十分[さんじゅっぷん]==おきに== · 十[じゅう]m==おきに==',isJa:true},
    {key:'Jebakan hari!',value:'一日[いちにち]==おきに== = **2 hari sekali** (sela 1 hari)',isJa:true},
    {key:'Lompat benda',value:'一[ひと]つ==おきに== = selang 1 benda/kursi',isJa:true},
   ],
   exceptionTitle:'一日おきに ≠ setiap hari!',
   exceptionBody:'Di soal jadwal JLPT N4, **一日[いちにち]おきに** berarti **Menyelang 1 hari** (mis. Senin, Rabu, Jumat). Untuk nomina/verba tanpa angka, ganti ke **〜ごとに**.',
   reminder:{ja:'このバスは==十五分[じゅうごふん]おきに==来[き]ます。',translation:'Bus ini datang setiap 15 menit sekali.'},
   relatedTitle:'Keluarga interval & pengulangan',
   related:[
    {ja:'〜ごとに',meaning:'setiap satuan / setiap kali'},
    {ja:'〜たびに',meaning:'setiap kali (perasaan, N3)'},
    {ja:'〜ずつ',meaning:'masing-masing / sedikit demi sedikit'},
   ],
  },
  practiceLead:'Tempelkan おきに khusus pada Angka + Satuan untuk interval teratur, dan waspadai pola sela satu pada 一日[いちにち]おきに dan 一[ひと]つおきに.',
 },

 G097:{
  id:'G097',
  strandLabel:'Waktu, Aspek & Perubahan · Setiap Satuan / Kali (ごとに)',
  meaning:{
   heading:'Menyatakan hal yang berlaku atau berubah pada tiap satuan atau setiap pengulangan.',
   lead:'Lebih luas daripada 〜おきに! Dengan ==〜ごとに==, kamu bisa bilang **“berhenti di setiap stasiun”** (`駅[えき]==ごとに==`), **“beristirahat tiap 1 jam”** (`一時間[いちじかん]==ごとに==`), **“berbeda menurut kelompok”** (`国[くに]==ごとに==`), hingga **“setiap kali bertemu makin mahir”** (`会[あ]う==ごとに==`)!',
   beforeAfter:{
    beforeLabel:'Pernyataan tunggal biasa',
    beforeText:'次[つぎ]の駅[えき]で止[と]まります。',
    beforeIsJapanese:true,
    beforeSub:'Berhenti di stasiun berikutnya.',
    afterLabel:'Berlaku di tiap satuan / setiap kali (ごとに)',
    afterJa:'この電車[でんしゃ]は==駅[えき]ごとに==止[と]まります。',
    afterSub:'Kereta ini berhenti di setiap stasiun.',
   },
   breakdownTitle:'Bedah peran kalimat · (Nomina / Jumlah / V kamus) + ごとに',
   tokens:[
    {ja:'この電車[でんしゃ]は',role:'Topik',literal:'kereta ini'},
    {ja:'駅[えき]==ごとに==',role:'Tiap satuan (N + ごとに)',literal:'di setiap stasiun',focus:true},
    {ja:'止[と]まります',role:'Kejadian berulang',literal:'berhenti'},
   ],
   contextSignals:['駅[えき]ごとに / 国[くに]ごとに (tiap N)','一時間[いちじかん]ごとに (tiap durasi)','V辞書形[じしょけい]＋ごとに (setiap kali V)','〜ごとに違[ちが]う (berbeda tiap…)'],
  },
  formation:{
   heading:'Tempelkan ごとに langsung di belakang nomina, angka bersatuan, atau kata kerja kamus.',
   lead:'Super rapi dan tanpa partikel tambahan: **Nomina + **==ごとに== (`国[くに]ごとに`, `グループごとに` — jangan sisipkan `の`!), **Angka+Satuan + **==ごとに== (`三年[さんねん]ごとに`, `五分[ごふん]ごとに`), dan **V辞書形[じしょけい] + **==ごとに== (`乗[の]り換[か]えるごとに`, `会[あ]うごとに`)!',
   chainTitle:'(Nomina / Angka+Satuan / V kamus) + ごとに',
   chainKind:'formula',
   steps:[
    {form:'Nomina (tanpa の!)',label:'駅[えき] · 国[くに] · 季節[きせつ] · グループ'},
    {form:'Angka+Satuan / V kamus',label:'一時間[いちじかん] · 会[あ]う · 乗[の]り換[か]える'},
    {form:'==＋ ごとに==',label:'駅[えき]ごとに · 会[あ]うごとに',focus:true},
   ],
   tables:[
    {
     heading:'Tiga fungsi utama 〜ごとに di JLPT N4',
     headers:['Fungsi','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['1. Tiap satuan / kategori','==国[くに]ごとに==あいさつの仕方[しかた]が違[ちが]います。','Cara menyapa berbeda-beda di setiap negara.'],
       jaCols:[1],
       badge:{text:'N + ごとに',tone:'mint'},
      },
      {
       cells:['2. Tiap interval tetap','パソコンを使[つか]うときは、==一時間[いちじかん]ごとに==目[め]を休[やす]めます。','Saat memakai komputer, saya mengistirahatkan mata tiap satu jam.'],
       jaCols:[1],
      },
      {
       cells:['3. Setiap kali V dilakukan','あの店[みせ]は==行[い]くごとに==メニューが増[ふ]えています。','Kedai itu setiap kali kudatangi menunya makin bertambah.'],
       jaCols:[1],
       badge:{text:'V kamus + ごとに',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** **Jangan menyelipkan の** antara nomina dan ごとに (`駅[えき]のごとに` × → **駅[えき]ごとに** ✓)! Dan untuk verba, selalu pakai **bentuk kamus** (`会[あ]うごとに`, bukan `会[あ]いますごとに` atau `会[あ]ったごとに`).',
   qa:[
    {speaker:'A',ja:'このイベントの係[かかり]は、どうやって分[わ]けましたか。',translation:'Petugas acara ini dibagi dengan cara bagaimana?'},
    {speaker:'B',ja:'==チームごとに==担当[たんとう]の場所[ばしょ]を決[き]めました。',translation:'Kami menentukan area tugasnya untuk masing-masing tim.'},
   ],
  },
  examples:{
   heading:'Sangat luwes untuk jadwal, perbedaan budaya/wilayah, pembagian kelompok, dan perubahan bertahap tiap kali bertemu.',
   lead:'Perhatikan pola favorit bacaan N4: **Nごとに違[ちが]う** (“berbeda-beda menurut tiap N”, mis. `地域[ちいき]ごとに違[ちが]います` = “berbeda di tiap daerah”).',
   sentence:{
    label:'Kalimat · Rute kereta lokal',
    ja:'この電車[でんしゃ]は==駅[えき]ごとに==止[と]まります。',
    translation:'Kereta ini berhenti di setiap stasiun.',
    note:'駅[えき] (nomina langsung tanpa の) + ごとに; jarak antar stasiun bisa berbeda-beda.',
   },
   dialogue:{
    label:'Percakapan · Melihat perkembangan anak teman',
    turns:[
     {speaker:'A',ja:'わあ、ケンタくん、また背[せ]が伸[の]びたね！',translation:'Wah, Kenta tambah tinggi lagi ya!'},
     {speaker:'B',ja:'本当[ほんとう]に、==会[あ]うごとに==大[おお]きくなっていて驚[おどろ]くよ。',translation:'Beneran, setiap kali ketemu makin besar saja, sampai kaget.'},
    ],
    note:'会[あ]うごとに (V kamus + ごとに) menyoroti perubahan yang makin terasa tiap kali berjumpa.',
   },
   reading:{
    label:'Bacaan singkat · Pesona makanan daerah di Jepang',
    ja:'日本[にほん]では、==地域[ちいき]ごとに==みそ汁[しる]やうどんの味[あじ]が違[ちが]います。また、==季節[きせつ]ごとに==旬[しゅん]の魚[さかな]や野菜[やさい]が変[か]わるのも楽[たの]しみの一[ひと]つです。旅行[りょこう]で新[あたら]しい町[まち]へ==行[い]くごとに==、おいしい発見[はっけん]があります。',
    translation:'Di Jepang, rasa sup miso dan udon berbeda di setiap daerah. Selain itu, ikan dan sayuran musiman yang berganti di setiap musim juga menjadi salah satu kesenangan. Setiap kali pergi ke kota baru saat berwisata, selalu ada temuan kuliner yang lezat.',
    note:'Memakai ketiga bentuk sekaligus: 地域[ちいき]ごとに, 季節[きせつ]ごとに, dan 行[い]くごとに!',
   },
   comparison:{
    heading:'Perbandingan · 〜ごとに vs 〜おきに',
    columns:[
     {label:'〜ごとに (G097)',tone:'mint'},
     {label:'〜おきに (G096)',tone:'sky'},
    ],
    rows:[
     {aspect:'Bisa untuk Nomina & Verba?',cells:['**Ya!** (`国[くに]ごとに`, `会[あ]うごとに`)','**Tidak** (hanya Angka + Satuan)']},
     {aspect:'Fokus makna',cells:['**Tiap satuan / tiap kali** (termasuk beda antar kategori)','**Selang jarak / jeda waktu teratur**']},
     {aspect:'Contoh',ja:true,cells:['==季節[きせつ]ごとに==服[ふく]を変[か]える。','==三十分[さんじゅっぷん]おきに==バスが出[で]る。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan sisipkan の sebelum ごとに!',
     wrong:'日本[にほん]は地域[ちいき]のごとに方言[ほうげん]があります。',
     right:'日本[にほん]は==地域[ちいき]ごとに==方言[ほうげん]があります。',
     reason:'Nomina menempel langsung pada **ごとに** tanpa の (`地域[ちいき]ごとに`, `クラスごとに`).',
    },
    {
     kind:'boundary',
     badge:'Verba sebelum ごとに wajib bentuk kamus, bukan V-た!',
     wrong:'この歌[うた]は聞[き]いたごとに好[す]きになります。',
     right:'この歌[うた]は==聞[き]くごとに==好[す]きになります。',
     reason:'Sebelum ごとに selalu memakai **bentuk kamus** (`聞[き]くごとに`), bukan bentuk lampau `聞[き]いたごとに`.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu perbedaan antar tempat/musim atau hal yang berubah setiap kali dilakukan memakai 〜ごとに!',
   prompt:'Tulis 1–2 kalimat memakai Nごとに, Angka+Satuan+ごとに, atau V kamus + ごとに.',
   starter:'（N / V kamus）==ごとに==、（hal yang terjadi / berbeda）。',
   aids:[
    {ja:'国[くに]ごとに',meaning:'di setiap negara'},
    {ja:'季節[きせつ]ごとに',meaning:'di setiap musim'},
    {ja:'一時間[いちじかん]ごとに',meaning:'setiap satu jam'},
    {ja:'会[あ]うごとに',meaning:'setiap kali bertemu'},
    {ja:'違[ちが]います',meaning:'berbeda-beda'},
   ],
   placeholder:'Tulis kalimat 〜ごとに milikmu di sini…',
   rubric:[
    'Menempelkan ごとに langsung tanpa の pada nomina dan memakai bentuk kamus untuk verba.',
    'Menyatakan pola yang berlaku pada setiap satuan, interval, atau pengulangan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Nomina',value:'N (tanpa の!) + ==ごとに== (国[くに]ごとに)',isJa:true},
    {key:'Interval',value:'Angka + Satuan + ==ごとに== (一時間[いちじかん]ごとに)',isJa:true},
    {key:'Verba',value:'V辞書形[じしょけい] + ==ごとに== (会[あ]うごとに)',isJa:true},
    {key:'Khas',value:'N==ごとに違[ちが]う== (berbeda tiap N)',isJa:true},
   ],
   exceptionTitle:'Tanpa の & wajib V kamus!',
   exceptionBody:'Tulis langsung **駅[えき]ごとに** (bukan `駅[えき]のごとに`) dan **行[い]くごとに** (bukan `行[い]ったごとに`).',
   reminder:{ja:'==季節[きせつ]ごとに==公園[こうえん]の景色[けしき]が変[か]わります。',translation:'Pemandangan taman berubah di setiap musim.'},
   relatedTitle:'Keluarga pengulangan & interval',
   related:[
    {ja:'〜おきに',meaning:'interval selang (hanya angka+satuan)'},
    {ja:'〜ば〜ほど',meaning:'semakin …, semakin …'},
    {ja:'〜たびに',meaning:'setiap kali (N3)'},
   ],
  },
  practiceLead:'Tempelkan ごとに langsung ke nomina (tanpa の), angka+satuan, atau V bentuk kamus untuk menyatakan hal yang berlaku pada setiap satuan atau kejadian.',
 },

 G098:{
  id:'G098',
  strandLabel:'Waktu, Aspek & Perubahan · Sekalian Melakukan (ついでに)',
  meaning:{
   heading:'Memanfaatkan satu kegiatan utama untuk sekalian mengurus hal lain.',
   lead:'Kamu memang mau pergi ke bank, lalu teringat sekalian mengirim surat di kantor pos sebelahnya? Itulah ==〜ついでに==! Kuncinya sangat jernih: **tujuan UTAMA ditaruh di depan (`ついでに`)**, sedangkan **urusan tambahan yang dilakukan “sekalian” ditaruh di belakang**!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Tujuan UTAMA (Vる / Vた / Nの)',
    leftJa:'買[か]い物[もの]の',
    leftSub:'Pergi berbelanja (tujuan utama)',
    bridgeJa:'==ついでに==',
    bridgeLabel:'“sekalian / mumpung”',
    rightLabel:'Klausa 2 · Urusan tambahan yang sekalian beres',
    rightJa:'郵便局[ゆうびんきょく]で手紙[てがみ]を出[だ]しました。',
    rightSub:'Sekalian mengirim surat di kantor pos.',
   },
   breakdownTitle:'Bedah peran kalimat · tujuan utama + ついでに + urusan tambahan',
   tokens:[
    {ja:'買[か]い物[もの]の',role:'Tujuan utama (N + の)',literal:'berbelanja'},
    {ja:'==ついでに==、',role:'Memanfaatkan kesempatan',literal:'sekalian mumpung…',focus:true},
    {ja:'手紙[てがみ]を出[だ]しました',role:'Urusan tambahan (bonus)',literal:'mengirim surat'},
   ],
   contextSignals:['V辞書形[じしょけい]＋ついでに','V-た＋ついでに','N＋のついでに (wajib の!)','そのついでに (sekalian pas itu)'],
  },
  formation:{
   heading:'Tempelkan ついでに pada kata kerja kamus, bentuk た, atau nomina ditambah の.',
   lead:'Perhatikan pilihan bentuk verba di depan ==ついでに==: ==V辞書形[じしょけい]＋ついでに== kalau urusan sekalian dilakukan **saat hendak / menuju** tujuan utama (`銀行[ぎんこう]へ==行[い]くついでに==パンを買[か]う`); ==V-た＋ついでに== kalau dilakukan **sesudah urusan utama beres** (`銀行[ぎんこう]へ==行[い]ったついでに==ランチを食[た]べる`); dan **nomina kegiatan WAJIB memakai **==の== (`散歩[さんぽ]==のついでに==`, `出張[しゅっちょう]==のついでに==`)!',
   chainTitle:'(V kamus / V-た / Nomina + の) + ついでに + Urusan tambahan',
   chainKind:'formula',
   steps:[
    {form:'V辞書形[じしょけい] / V-た',label:'行[い]く · 出[で]かけた · 掃除[そうじ]した'},
    {form:'Nomina kegiatan + ==の==',label:'買[か]い物[もの]の · 散歩[さんぽ]の · 出張[しゅっちょう]の'},
    {form:'==＋ ついでに==',label:'買[か]い物[もの]のついでに · 行[い]ったついでに',focus:true},
   ],
   tables:[
    {
     heading:'Tiga pola sambungan 〜ついでに',
     headers:['Unsur depan','Contoh kalimat','Makna urutan'],
     rows:[
      {
       cells:['V辞書形[じしょけい] + ==ついでに==','コンビニへ==行[い]くついでに==、ごみを捨[す]てました。','Sekalian buang sampah **sambil menuju** minimarket.'],
       jaCols:[1],
       badge:{text:'Sambil menuju',tone:'mint'},
      },
      {
       cells:['V-た + ==ついでに==','大阪[おおさか]へ出張[しゅっちょう]==したついでに==、古[ふる]い友達[ともだち]に会[あ]いました。','Sekalian bertemu teman lama **saat/usai** dinas ke Osaka.'],
       jaCols:[1],
       badge:{text:'Saat / Usai',tone:'sky'},
      },
      {
       cells:['Nomina + ==のついでに==','==散歩[さんぽ]のついでに==、図書館[としょかん]へ本[ほん]を返[かえ]しました。','Sekalian mengembalikan buku **mumpung** sedang jalan-jalan.'],
       jaCols:[1],
       badge:{text:'Wajib の!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Batas etika & logika penting:** **(1)** Hal yang jauh lebih berat atau penting tidak wajar ditaruh di belakang ついでに (aneh bilang “Mumpung ke minimarket, sekalian menikah”!). **(2)** Hindari berkata `〜のついでに会[あ]いに来[き]ました` kepada atasan atau orang yang kamu hormati karena bisa terkesan “mampir cuma sambil lalu”!',
   qa:[
    {speaker:'A',ja:'あ、ちょっとスーパーへ行[い]ってくるね。何[なに]か要[い]るものある？',translation:'Eh, aku mau ke supermarket sebentar. Ada yang kamu perlu?'},
    {speaker:'B',ja:'ありがとう！じゃあ、==買[か]い物[もの]のついでに==牛乳[ぎゅうにゅう]も一[いっ]本[ぽん]買[か]ってきてくれる？',translation:'Makasih! Kalau gitu, sekalian pas belanja bisa tolong belikan satu kotak susu juga?'},
   ],
  },
  examples:{
   heading:'Sangat praktis untuk urusan rumah tangga, titip belanja, dan menceritakan efisiensi waktu.',
   lead:'Bedakan dengan **〜ながら** (G095): **ながら** = dua aksi di **detik yang sama** (`歩[ある]きながら話[はな]す`), sedangkan **ついでに** = memanfaatkan **satu perjalanan/kesempatan** untuk membereskan dua urusan yang berbeda!',
   sentence:{
    label:'Kalimat · Mengurus dua keperluan dalam satu jalan',
    ja:'==買[か]い物[もの]のついでに==、郵便局[ゆうびんきょく]で手紙[てがみ]を出[だ]しました。',
    translation:'Sekalian pergi berbelanja, saya mengirim surat di kantor pos.',
    note:'買[か]い物[もの] (tujuan utama + の) + ついでに + 手紙[てがみ]を出[だ]しました (urusan tambahan).',
   },
   dialogue:{
    label:'Percakapan · Rekan kerja titip mengambil paket',
    turns:[
     {speaker:'A',ja:'これから一階[いっかい]の受付[うけつけ]まで行[い]ってきます。',translation:'Saya mau turun ke resepsionis lantai satu sebentar.'},
     {speaker:'B',ja:'すみません、==行[い]くついでに==私[わたし]の郵便物[ゆうびんぶつ]も取[と]ってきてくれませんか。',translation:'Maaf merepotkan, sekalian ke sana boleh tolong ambilkan surat saya juga nggak?'},
    ],
    note:'行[い]くついでに terdengar ringan dan tidak memberatkan karena rekan memang sudah mau ke sana.',
   },
   reading:{
    label:'Bacaan singkat · Beres-beres rumah di akhir pekan',
    ja:'土曜日[どようび]は、まず台所[だいどころ]を掃除[そうじ]しました。==掃除[そうじ]したついでに==、冷蔵庫[れいぞうこ]の中[なか]も整理[せいり]してすっきりしました。午後[ごご]は==散歩[さんぽ]のついでに==近所[きんじょ]のパン屋[や]さんに寄[よ]って、明日[あした]の朝[あさ]ごはんを買[か]いました。',
    translation:'Hari Sabtu pertama saya membersihkan dapur. Sekalian mumpung lagi bersih-bersih, saya rapikan juga isi kulkas sampai lega. Siangnya, sekalian jalan-jalan santai, saya mampir ke toko roti dekat rumah untuk membeli sarapan besok.',
    note:'掃除[そうじ]したついでに (V-た) dan 散歩[さんぽ]のついでに (N＋の) menunjukkan dua efisiensi harian.',
   },
   comparison:{
    heading:'Perbandingan · 〜ついでに vs 〜ながら',
    columns:[
     {label:'〜ついでに (Sekalian)',tone:'mint'},
     {label:'〜ながら (Sambil)',tone:'sky'},
    ],
    rows:[
     {aspect:'Hubungan 2 aksi',cells:['**1 kesempatan → 2 urusan** (bisa berurutan)','**Tepat bersamaan** pada waktu yang sama']},
     {aspect:'Posisi urusan utama',cells:['**Di DEPAN** ついでに (belakang = bonus)','**Di BELAKANG** ながら (depan = pendamping)']},
     {aspect:'Contoh',ja:true,cells:['銀行[ぎんこう]へ==行[い]くついでに==本[ほん]を買[か]う。','音楽[おんがく]を==聞[き]きながら==本[ほん]を読[よ]む。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Nomina kegiatan wajib memakai の sebelum ついでに!',
     wrong:'出張[しゅっちょう]ついでに、地元[じもと]のラーメンを食[た]べました。',
     right:'==出張[しゅっちょう]のついでに==、地元[じもと]のラーメンを食[た]べました。',
     reason:'Nomina kegiatan sebelum ついでに wajib disambung dengan **の** (`出張[しゅっちょう]のついでに`, `買[か]い物[もの]のついでに`).',
    },
    {
     kind:'boundary',
     badge:'Jangan balik urutan tujuan utama dan urusan bonus!',
     wrong:'コンビニでペンを買[か]うついでに、京都[きょうと]へ旅行[りょこう]に行[い]きました。',
     right:'京都[きょうと]へ==旅行[りょこう]に行[い]ったついでに==、駅[えき]でペンを買[か]いました。',
     reason:'Tujuan besar/utama (wisata ke Kyoto) ditaruh **di depan ついでに**, sedangkan urusan ringan/bonus (beli pulpen) ditaruh **di belakang**!',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu momen saat kamu memanfaatkan satu perjalanan/kegiatan untuk sekalian mengurus hal lain memakai 〜ついでに!',
   prompt:'Tulis 1–2 kalimat memakai V辞書形[じしょけい] / V-た / Nの + ついでに.',
   starter:'（tujuan utama Nの / V）==ついでに==、（urusan tambahan yang sekalian dilakukan）。',
   aids:[
    {ja:'買[か]い物[もの]のついでに',meaning:'sekalian pas belanja'},
    {ja:'散歩[さんぽ]のついでに',meaning:'sekalian pas jalan-jalan'},
    {ja:'行[い]くついでに',meaning:'sekalian pas mau pergi'},
    {ja:'掃除[そうじ]したついでに',meaning:'sekalian mumpung bersih-bersih'},
    {ja:'〜に寄[よ]りました',meaning:'mampir ke…'},
   ],
   placeholder:'Tulis kegiatan sekalianmu dengan 〜ついでに di sini…',
   rubric:[
    'Menambahkan の setelah nomina atau memakai V辞書形[じしょけい] / V-た sebelum ついでに.',
    'Menempatkan tujuan utama di depan ついでに dan urusan tambahan di belakang.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sambil menuju',value:'V辞書形[じしょけい] + ==ついでに==',isJa:true},
    {key:'Saat / Usai',value:'V-た + ==ついでに==',isJa:true},
    {key:'Nomina',value:'N + ==のついでに== (wajib の!)',isJa:true},
    {key:'Urutan',value:'Depan = tujuan utama · Belakang = bonus'},
   ],
   exceptionTitle:'Depan = Utama, Belakang = Sekalian!',
   exceptionBody:'Taruh urusan utama sebelum **ついでに** dan urusan ringan sesudahnya. Hindari bilang `ついでに会[あ]いに来[き]た` ke orang yang kamu hormati!',
   reminder:{ja:'==散歩[さんぽ]のついでに==、図書館[としょかん]へ寄[よ]りました。',translation:'Sekalian jalan-jalan, saya mampir ke perpustakaan.'},
   relatedTitle:'Keluarga kesempatan & kegiatan paralel',
   related:[
    {ja:'〜ながら',meaning:'sambil (detik bersamaan)'},
    {ja:'〜てくる',meaning:'pergi melakukan lalu kembali'},
    {ja:'〜間[あいだ]に',meaning:'selagi / di tengah rentang'},
   ],
  },
  practiceLead:'Letakkan tujuan utama (V辞書形[じしょけい], V-た, atau N＋の) di depan ついでに dan urusan tambahan yang dilakukan sekalian di belakangnya.',
 },
};
