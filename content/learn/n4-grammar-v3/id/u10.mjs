export default {
 G063:{
  id:'G063',
  strandLabel:'Syarat, Alasan & Tujuan · Alasan Halus (ので)',
  meaning:{
   heading:'Menjelaskan alasan secara tenang, objektif, dan halus.',
   lead:'Di N5 kamu terbiasa memakai **〜から** (“karena…”). Di N4, kamu naik tingkat dengan ==〜ので==! Karena membingkai alasan sebagai **fakta situasi yang wajar dipahami pendengar**, ==〜ので== terdengar jauh lebih **halus dan sopan** saat meminta izin, memohon bantuan, atau menyampaikan alasan absen di tempat kerja.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Fakta penyebab (bentuk biasa / な)',
    leftJa:'風邪[かぜ]をひいた',
    leftSub:'Saya terkena flu',
    bridgeJa:'==ので==',
    bridgeLabel:'“karena (halus)”',
    rightLabel:'Klausa 2 · Akibat / permohonan sopan',
    rightJa:'今日[きょう]は早退[そうたい]してもいいですか。',
    rightSub:'Bolehkah saya pulang lebih awal hari ini?',
   },
   breakdownTitle:'Bedah peran kalimat · fakta alasan (biasa / な) + ので + akibat',
   tokens:[
    {ja:'風邪[かぜ]をひいた',role:'Alasan objektif (biasa)',literal:'terkena flu'},
    {ja:'==ので==、',role:'Penghubung alasan halus',literal:'dikarenakan…',focus:true},
    {ja:'今日[きょう]は早退[そうたい]してもいいですか',role:'Permohonan izin sopan',literal:'boleh pulang awal hari ini?'},
   ],
   contextSignals:['〜ので、すみません','〜ので、〜てもいいですか','な-adj＋なので','N＋なので (bukan だので!)'],
  },
  formation:{
   heading:'Sambungkan bentuk biasa ke ので, dan ubah だ menjadi な pada sifat な atau nomina.',
   lead:'Ini jebakan nomor satu JLPT N4: sebelum ==ので==, kata sifat な dan nomina non-lampau positif **tidak boleh memakai だ** (`休[やす]みだので` ×), melainkan wajib ==な== (`静[しず]か==なので==`, `休[やす]み==なので==`)! Untuk bentuk lampau atau negatif, kembalikan ke bentuk biasa normal (`休[やす]みだった==ので==`, `暇[ひま]じゃない==ので==`).',
   chainTitle:'(V・い biasa / な・N + な) + ので',
   chainKind:'formula',
   steps:[
    {form:'V / Sifat い (biasa)',label:'混[こ]んでいる · 寒[さむ]い · 行[い]かなかった'},
    {form:'Sifat な / N + ==な==',label:'静[しず]かな · 雨[あめ]な · 休[やす]みな'},
    {form:'==＋ ので==',label:'混[こ]んでいるので · 休[やす]みなので',focus:true},
   ],
   tables:[
    {
     heading:'Matriks sambungan 〜ので lintas kelas kata',
     headers:['Kelas kata','Non-lampau (+)','Lampau / Negatif','Contoh kalimat'],
     rows:[
      {
       cells:['Verba (V)','V普通形[ふつうけい] + ==ので==','V-た / V-ない + ==ので==','電車[でんしゃ]が==遅[おく]れたので==、間[ま]に合[あ]いませんでした。'],
       jaCols:[1,2,3],
      },
      {
       cells:['Kata sifat い','〜い + ==ので==','〜かった / 〜くない + ==ので==','道[みち]が==暗[くら]いので==、気[き]をつけてください。'],
       jaCols:[1,2,3],
      },
      {
       cells:['Kata sifat な','Akar + ==なので==','〜だった / 〜じゃない + ==ので==','ここは==静[しず]かなので==、勉強[べんきょう]しやすいです。'],
       jaCols:[1,2,3],
       badge:{text:'Wajib な!',tone:'sand'},
      },
      {
       cells:['Nomina (N)','N + ==なので==','〜だった / 〜じゃない + ==ので==','明日[あした]は==祝日[しゅくじつ]なので==、銀行[ぎんこう]は休[やす]みです。'],
       jaCols:[1,2,3],
       badge:{text:'Wajib な!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan nuansa penting:** **〜から** bukan berarti salah atau kasar! Pakai **〜ので** untuk alasan objektif, minta maaf, dan permohonan sopan; pakai **〜から** saat memberi ajakan kuat (`危[あぶ]ないから止[と]まって！`), perintah langsung, atau alasan pendapat pribadi.',
   qa:[
    {speaker:'A',ja:'すみません、ちょっとお願[ねが]いがあるんですが。',translation:'Permisi, saya ada permintaan sedikit.'},
    {speaker:'B',ja:'はい、どうしましたか。',translation:'Ya, ada apa?'},
    {speaker:'A',ja:'明日[あした]は病院[びょういん]へ==行[い]くので==、午前中[ごぜんちゅう]お休[やす]みをいただいてもよろしいでしょうか。',translation:'Karena besok saya ke rumah sakit, bolehkah saya izin pagi hari?'},
   ],
  },
  examples:{
   heading:'Pilihan standar di kantor, kampus, layanan pelanggan, dan surat izin sopan.',
   lead:'Perhatikan bahwa **〜ので** sangat serasi dengan bentuk biasa di klausa depan (`混[こ]んでいるので`) + sopan di klausa akhir (`遅[おく]れます`).',
   sentence:{
    label:'Kalimat · Penjelasan objektif di layanan publik',
    ja:'明日[あした]は祝日[しゅくじつ]==なので==、図書館[としょかん]は休[やす]みです。',
    translation:'Karena besok hari libur nasional, perpustakaan tutup.',
    note:'祝日[しゅくじつ] (nomina) + な + ので.',
   },
   dialogue:{
    label:'Percakapan · Rekan kerja meminta maaf terlambat',
    turns:[
     {speaker:'A',ja:'遅[おく]れてすみません！バスがなかなか==来[こ]なかったので==……。',translation:'Maaf saya terlambat! Soalnya busnya lama sekali tidak datang…'},
     {speaker:'B',ja:'大丈夫[だいじょうぶ]ですよ。雨[あめ]==なので==、道[みち]が混[こ]んでいますよね。',translation:'Tidak apa-apa kok. Karena hujan, jalanan memang macet ya.'},
    ],
    note:'Mengakhiri kalimat sopan dengan 〜ので…… (“soalnya…”) sangat lazim dalam budaya Jepang.',
   },
   reading:{
    label:'Bacaan singkat · Pemberitahuan perubahan ruang kelas',
    ja:'来週[らいしゅう]の火曜日[かようび]は、三階[さんがい]の教室[きょうしつ]で工事[こうじ]が==あるので==、授業[じゅぎょう]は二階[にかい]の会議室[かいぎしつ]で行[おこな]います。入口[いりぐち]が少[すこ]し==分[わ]かりにくいので==、案内[あんない]のポスターを貼[は]っておきます。',
    translation:'Selasa minggu depan karena ada pekerjaan konstruksi di ruang kelas lantai tiga, kuliah akan diadakan di ruang rapat lantai dua. Karena pintu masuknya agak membingungkan, kami akan memasang poster petunjuk.',
    note:'あるので dan 分[わ]かりにくいので menyampaikan latar belakang kebijakan secara tenang dan jelas.',
   },
   comparison:{
    heading:'Perbandingan · 〜ので vs 〜から vs 〜のに',
    columns:[
     {label:'〜ので (Alasan halus)',tone:'mint'},
     {label:'〜から (Alasan tegas)',tone:'sky'},
     {label:'〜のに (Kontras / Padahal)',tone:'sand'},
    ],
    rows:[
     {aspect:'Fungsi',cells:['Sebab **objektif & sopan**','Sebab **subjektif / ajakan / perintah**','**Berlawanan** dari harapan']},
     {aspect:'Nomina / な-adj (+)',cells:['**なので** (`雨[あめ]なので`)','**だから** (`雨[あめ]だから`)','**なのに** (`雨[あめ]なのに`)']},
     {aspect:'Contoh',ja:true,cells:['雨[あめ]==なので==、中止[ちゅうし]します。','雨[あめ]==だから==、傘[かさ]を持[も]って行[い]きなさい！','雨[あめ]==なのに==、傘[かさ]を忘[わす]れた。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Nomina & sifat な memakai なので, bukan だので!',
     wrong:'今日[きょう]は日曜日[にちようび]だので、道[みち]がすいています。',
     right:'今日[きょう]は==日曜日[にちようび]なので==、道[みち]がすいています。',
     reason:'Ganti だ menjadi **な** sebelum ので pada nomina dan kata sifat な non-lampau positif (**日曜日[にちようび]なので**).',
    },
    {
     kind:'boundary',
     badge:'Jangan tertukar ので (alasan) dengan のに (padahal)',
     wrong:'たくさん勉強[べんきょう]したので、テストに落[お]ちてしまいました。',
     right:'たくさん勉強[べんきょう]した==のに==、テストに落[お]ちてしまいました。',
     reason:'Sudah belajar keras tapi gagal adalah hasil yang **berlawanan dari harapan**—pakai **〜のに**, bukan ので.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu alasan sopan untuk meminta izin, menjelaskan keterlambatan, atau memberi informasi memakai 〜ので.',
   prompt:'Tulis 1–2 kalimat memakai V/い + ので atau N/な + なので.',
   starter:'（fakta alasan）==ので==、（keputusan / permohonan sopan）。',
   aids:[
    {ja:'雨[あめ]なので',meaning:'karena hujan'},
    {ja:'用事[ようじ]があるので',meaning:'karena ada urusan'},
    {ja:'体調[たいちょう]が悪[わる]いので',meaning:'karena kurang enak badan'},
    {ja:'便利[べんり]なので',meaning:'karena praktis'},
    {ja:'〜てもいいですか',meaning:'bolehkah saya…'},
   ],
   placeholder:'Tulis alasan halusmu dengan 〜ので di sini…',
   rubric:[
    'Mengubah だ menjadi な sebelum ので untuk nomina & kata sifat な non-lampau positif.',
    'Menghubungkan sebab dan akibat secara logis dan tenang.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / Sifat い',value:'Bentuk biasa + ==ので==',isJa:true},
    {key:'Sifat な / N (+)',value:'Akar / N + ==なので== (bukan だので!)',isJa:true},
    {key:'Lampau / (−)',value:'〜だった / 〜じゃない + ==ので==',isJa:true},
    {key:'Nuansa',value:'Tenang · Objektif · Sopan (izin / maaf)'},
   ],
   exceptionTitle:'Selalu なので, jangan だので!',
   exceptionBody:'Nomina dan kata sifat な non-lampau positif wajib **なので** (`休[やす]みなので`, `静[しず]かなので`).',
   reminder:{ja:'時間[じかん]が==ないので==、タクシーで行[い]きましょう。',translation:'Karena tidak ada waktu, mari pergi naik taksi.'},
   relatedTitle:'Keluarga sebab & kontras',
   related:[
    {ja:'〜から',meaning:'karena (tegas / pribadi)'},
    {ja:'〜ため',meaning:'dikarenakan (resmi)'},
    {ja:'〜のに',meaning:'padahal (kontras)'},
   ],
  },
  practiceLead:'Gunakan なので untuk nomina/kata sifat な non-lampau positif, dan bedakan fungsi alasan halus (ので) dari kontras (のに).',
 },

 G064:{
  id:'G064',
  strandLabel:'Syarat, Alasan & Tujuan · Kontras Harapan (のに)',
  meaning:{
   heading:'Mempertentangkan kenyataan dengan hasil yang meleset dari harapan.',
   lead:'Sudah bangun pagi-pagi, **padahal** tetap saja ketinggalan kereta! Sudah belajar semalaman, **padahal** soalnya tidak keluar! Untuk rasa **heran, kecewa, atau jengkel** karena hasil nyata bertolak belakang dari ekspektasi, pakailah ==〜のに==! Ingat: ==〜のに== **selalu berangkat dari fakta nyata** (bukan pengandaian masa depan).',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Fakta nyata / usaha yang sudah ada',
    leftJa:'毎日[まいにち]練習[れんしゅう]した',
    leftSub:'Sudah berlatih setiap hari',
    bridgeJa:'==のに==',
    bridgeLabel:'“padahal …”',
    rightLabel:'Klausa 2 · Hasil meleset / bikin kecewa',
    rightJa:'試合[しあい]に負[ま]けてしまいました。',
    rightSub:'Malah kalah dalam pertandingan.',
   },
   breakdownTitle:'Bedah peran kalimat · fakta nyata (biasa / な) + のに + hasil berlawanan',
   tokens:[
    {ja:'毎日[まいにち]練習[れんしゅう]した',role:'Fakta nyata (bentuk biasa)',literal:'sudah latihan tiap hari'},
    {ja:'==のに==、',role:'Kontras kecewa / heran',literal:'padahal…',focus:true},
    {ja:'試合[しあい]に負[ま]けてしまいました',role:'Hasil meleset dari harapan',literal:'malah kalah tanding'},
   ],
   contextSignals:['せっかく〜たのに (padahal susah payah…)','〜のに、〜てしまった','な-adj / N + なのに','まだ〜なのに (padahal masih…)'],
  },
  formation:{
   heading:'Sambungkan bentuk biasa ke のに, dan ubah だ menjadi な pada sifat な atau nomina.',
   lead:'Aturan sambungannya 100% identik dengan G063: **V / sifat い bentuk biasa + **==のに==, sedangkan **sifat な / nomina non-lampau positif wajib + **==なのに== (`日曜日[にちようび]==なのに==`, `元気[げんき]==なのに==`, jangan `だのに`!). Di percakapan, **〜のに** juga sering ditaruh di **akhir kalimat** untuk keluhan tersirat (`約束[やくそく]した==のに==…` = “Padahal sudah janji…”).',
   chainTitle:'(V・い biasa / な・N + な) + のに',
   chainKind:'formula',
   steps:[
    {form:'V / Sifat い (biasa)',label:'頼[たの]んだ · 高[たか]い · 頑張[がんば]った'},
    {form:'Sifat な / N + ==な==',label:'静[しず]かな · 休[やす]みな · 春[はる]な'},
    {form:'==＋ のに==',label:'頑張[がんば]ったのに · 休[やす]みなのに',focus:true},
   ],
   tables:[
    {
     heading:'Sambungan 〜のに lintas kelas kata',
     headers:['Kelas kata','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Verba (V)','V普通形[ふつうけい] + ==のに==','傘[かさ]を持[も]って来[き]た==のに==、雨[あめ]が降[ふ]りませんでした。','Padahal sudah bawa payung, malah tidak hujan.'],
       jaCols:[1,2],
       badge:{text:'Fakta nyata',tone:'mint'},
      },
      {
       cells:['Kata sifat い','〜い + ==のに==','このレストランは安[やす]い==のに==、とてもおいしいです。','Padahal murah, restoran ini enak banget! (heran positif)'],
       jaCols:[1,2],
      },
      {
       cells:['Sifat な / Nomina','Akar / N + ==なのに==','もう四月[しがつ]==なのに==、まだとても寒[さむ]いです。','Padahal sudah bulan April, masih dingin sekali.'],
       jaCols:[1,2],
       badge:{text:'Wajib な!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan batas penting:** Klausa belakang **〜のに** adalah **fakta yang terjadi**, sehingga **TIDAK BOLEH** diakhiri permintaan (`〜てください`), perintah, ajakan (`〜ましょう`), atau keinginan (`〜たい`). Jika kalimatnya berisi tekad atau ajakan walau ada hambatan, pakailah **〜ても** atau **〜けど / 〜が**!',
   qa:[
    {speaker:'A',ja:'あれ、もう帰[かえ]るんですか。',translation:'Lho, sudah mau pulang?'},
    {speaker:'B',ja:'すみません、せっかく誘[さそ]ってくれた==のに==、急[きゅう]な仕事[しごと]が入[はい]ってしまったんです。',translation:'Maaf banget, padahal sudah susah-susah mengajak, mendadak ada pekerjaan masuk.'},
   ],
  },
  examples:{
   heading:'Sangat ekspresif untuk meluapkan rasa kecewa, heran, jengkel, maupun kekaguman tak terduga.',
   lead:'Tambahkan kata **せっかく** (“padahal sudah susah-susah…”) di depan 〜のに saat ingin menekankan betapa sayangnya usaha yang jadi sia-sia!',
   sentence:{
    label:'Kalimat · Kecewa hasil tak sesuai usaha',
    ja:'せっかく早[はや]く起[お]きた==のに==、電車[でんしゃ]に乗[の]り遅[おく]れてしまいました。',
    translation:'Padahal sudah susah payah bangun pagi, tetap saja ketinggalan kereta.',
    note:'早[はや]く起[お]きた (fakta) + のに + 乗[の]り遅[おく]れてしまった (hasil mengecewakan).',
   },
   dialogue:{
    label:'Percakapan · Terkejut melihat teman masuk kantor di hari libur',
    turns:[
     {speaker:'A',ja:'鈴木[すずき]さん、今日[きょう]は休[やす]み==なのに==、会社[かいしゃ]に来[き]たんですか。',translation:'Suzuki-san, padahal hari ini libur, kamu datang ke kantor?'},
     {speaker:'B',ja:'ええ、昨日[きのう]のうちに終[お]わらせるつもりだった==のに==、少[すこ]し残[のこ]ってしまったんです。',translation:'Iya, padahal kemarin berniat menyelesaikannya, ternyata masih tersisa sedikit.'},
    ],
    note:'休[やす]みなのに (N＋な＋のに) menyoroti keheranan penutur.',
   },
   reading:{
    label:'Bacaan singkat · Kafe tersembunyi yang mengejutkan',
    ja:'昨日[きのう]、駅[えき]の近[ちか]くに新[あたら]しくできたカフェへ行[い]ってみました。大通[おおどお]りに面[めん]している==のに==、店[みせ]の中[なか]はとても静[しず]かでした。それに、値段[ねだん]も高[たか]くない==のに==、コーヒーの味[あじ]は本格的[ほんかくてき]でした。',
    translation:'Kemarin saya mencoba kafe yang baru buka dekat stasiun. Padahal menghadap jalan raya besar, bagian dalam tokonya sangat tenang. Selain itu, padahal harganya tidak mahal, rasa kopinya benar-benar autentik.',
    note:'〜のに tidak harus selalu negatif—bisa juga meluapkan rasa takjub/kagum yang melampaui dugaan!',
   },
   comparison:{
    heading:'Perbandingan · 〜のに vs 〜ても vs 〜が / けれど',
    columns:[
     {label:'〜のに',tone:'mint'},
     {label:'〜ても',tone:'sky'},
     {label:'〜が / けれど',tone:'sand'},
    ],
    rows:[
     {aspect:'Sifat klausa 1',cells:['**Fakta nyata** saja','**Pengandaian** atau fakta','Fakta netral']},
     {aspect:'Boleh permintaan / ajakan di klausa 2?',cells:['**TIDAK boleh!**','**Boleh!**','**Boleh!**']},
     {aspect:'Contoh',ja:true,cells:['雨[あめ]==なのに==、傘[かさ]がない。','雨[あめ]==でも==、行[い]きましょう。','雨[あめ]です==が==、行[い]きましょう。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Nomina & sifat な pakai なのに, bukan だのに!',
     wrong:'まだ十月[じゅうがつ]だのに、もう雪[ゆき]が降[ふ]っています。',
     right:'まだ==十月[じゅうがつ]なのに==、もう雪[ゆき]が降[ふ]っています。',
     reason:'Sama seperti ので, ubah だ menjadi **な** sebelum のに (**十月[じゅうがつ]なのに**).',
    },
    {
     kind:'boundary',
     badge:'Klausa belakang 〜のに tidak boleh berisi ajakan / permintaan',
     wrong:'疲[つか]れているのに、もう少[すこ]し頑張[がんば]りましょう。',
     right:'疲[つか]れています==が==、もう少[すこ]し頑張[がんば]りましょう。',
     reason:'Ajakan (`頑張[がんば]りましょう`) tidak cocok dengan 〜のに; pakai **〜が / 〜けれど** atau **〜ても**.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu pengalaman nyata yang hasilnya meleset dari dugaanmu memakai 〜のに!',
   prompt:'Tulis 1–2 kalimat memakai V/い + のに atau N/な + なのに (hindari perintah/ajakan di klausa 2).',
   starter:'（fakta nyata）==のに==、（hasil yang berlawanan dari harapan）。',
   aids:[
    {ja:'せっかく〜たのに',meaning:'padahal sudah susah-susah…'},
    {ja:'休[やす]みなのに',meaning:'padahal hari libur'},
    {ja:'安[やす]いのに',meaning:'padahal murah'},
    {ja:'約束[やくそく]したのに',meaning:'padahal sudah berjanji'},
    {ja:'〜てしまいました',meaning:'malah terlanjur…'},
   ],
   placeholder:'Tulis kontras kenyataanmu dengan 〜のに di sini…',
   rubric:[
    'Memakai なのに untuk nomina & kata sifat な non-lampau positif.',
    'Klausa 2 berupa kenyataan tak terduga (bukan perintah, permintaan, atau ajakan).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / Sifat い',value:'Bentuk biasa + ==のに==',isJa:true},
    {key:'Sifat な / N (+)',value:'Akar / N + ==なのに== (bukan だのに!)',isJa:true},
    {key:'Nuansa',value:'Kecewa · Heran · Takjub (fakta nyata!)'},
    {key:'Larangan',value:'Klausa 2 ≠ perintah / permintaan / ajakan'},
   ],
   exceptionTitle:'Cek akhir kalimatnya!',
   exceptionBody:'Jangan akhiri kalimat **〜のに** dengan `てください` atau `ましょう`. Jika mau mengajak/meminta meski ada halangan, pakai **〜ても** atau **〜が**.',
   reminder:{ja:'たくさん練習[れんしゅう]した==のに==、失敗[しっぱい]してしまいました。',translation:'Padahal sudah banyak berlatih, malah gagal.'},
   relatedTitle:'Keluarga kontras & sebab',
   related:[
    {ja:'〜ても',meaning:'meskipun (boleh hipotesis)'},
    {ja:'〜ので',meaning:'karena (alasan halus)'},
    {ja:'それでも',meaning:'meskipun begitu (awal kalimat)'},
   ],
  },
  practiceLead:'Gunakan なのに untuk nomina/kata sifat な non-lampau positif, dan pastikan 〜のに mempertentangkan dua fakta nyata tanpa perintah/ajakan di klausa kedua.',
 },

 G065:{
  id:'G065',
  strandLabel:'Syarat, Alasan & Tujuan · Tujuan Disengaja (ために)',
  meaning:{
   heading:'Menyatakan tujuan yang disengaja dan usaha untuk mencapainya.',
   lead:'Kamu menabung **demi** membuka kedai kopi, atau berlatih keras **demi** keluarga dan masa depan? Pakailah ==〜ために==! Kuncinya jelas sekali: verba di depan ==ために== harus berupa **tindakan sadar yang kamu kendalikan langsung** (`開[ひら]くために`, `買[か]うために`) dengan **subjek yang SAMA** di kedua klausa.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Tujuan sadar (V kamus / Nの)',
    leftJa:'自分[じぶん]の店[みせ]を開[ひら]く',
    leftSub:'Membuka toko sendiri',
    bridgeJa:'==ために==',
    bridgeLabel:'“demi / untuk”',
    rightLabel:'Klausa 2 · Usaha konkret (subjek sama!)',
    rightJa:'毎日[まいにち]貯金[ちょきん]しています。',
    rightSub:'Saya menabung setiap hari.',
   },
   breakdownTitle:'Bedah peran kalimat · tujuan (V kamus / Nの) + ために + usaha',
   tokens:[
    {ja:'自分[じぶん]の店[みせ]を開[ひら]く',role:'Tujuan sadar (V kamus)',literal:'membuka toko sendiri'},
    {ja:'==ために==、',role:'Penanda tujuan',literal:'demi / untuk',focus:true},
    {ja:'毎日[まいにち]貯金[ちょきん]しています',role:'Tindakan nyata',literal:'menabung setiap hari'},
   ],
   contextSignals:['V辞書形[じしょけい]＋ために (tanpa の!)','N＋のために (wajib の!)','健康[けんこう]のために (demi kesehatan)','家族[かぞく]のために (demi keluarga)'],
  },
  formation:{
   heading:'Tempelkan ために pada kata kerja kamus atau nomina ditambah の.',
   lead:'Jangan pernah menyelipkan の sesudah kata kerja (`開[ひら]くのために` × → **開[ひら]くために** ✓), tetapi **WAJIB** menyelipkan の sesudah nomina (`健康[けんこう]==のために==`, `旅行[りょこう]==のために==`)! Hati-hati pula: jika verba diubah ke **bentuk lampau V-た**, maknanya langsung berubah menjadi **SEBAB** (G066), bukan tujuan lagi!',
   chainTitle:'V kamus (tanpa の) / Nomina + の → + ために',
   chainKind:'formula',
   steps:[
    {form:'V辞書形[じしょけい] (aksi sadar)',label:'買[か]う · 入[はい]る · 開[ひら]く'},
    {form:'Nomina + ==の==',label:'健康[けんこう]の · 家族[かぞく]の · 試験[しけん]の'},
    {form:'==＋ ために==',label:'買[か]うために · 健康[けんこう]のために',focus:true},
   ],
   tables:[
    {
     heading:'Dua pola tujuan 〜ために (Verba vs Nomina)',
     headers:['Unsur depan','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Verba sadar (subjek sama)','V辞書形[じしょけい] + ==ために==','日本[にほん]へ==留学[りゅうがく]するために==、お金[かね]を貯[た]めています。','Demi kuliah di Jepang, saya sedang menabung.'],
       jaCols:[1,2],
       badge:{text:'V kamus tanpa の',tone:'mint'},
      },
      {
       cells:['Nomina tujuan / kegiatan','N + ==のために==','==健康[けんこう]のために==、毎日[まいにち]歩[ある]いています。','Demi kesehatan, saya berjalan kaki tiap hari.'],
       jaCols:[1,2],
       badge:{text:'N + のために',tone:'sky'},
      },
      {
       cells:['Nomina orang (kepentingan)','Orang + ==のために==','==家族[かぞく]のために==、毎日[まいにち]朝[あさ]ごはんを作[つく]ります。','Demi keluarga, saya membuat sarapan tiap hari.'],
       jaCols:[1,2],
      },
     ],
    },
   ],
   constraintNote:'**Aturan emas ために vs ように (wajib kuasai N4!):** Jika tujuanmu berupa **kemampuan potensial** (`話[はな]せる`), **hal tak terkendali** (`見[み]える`, `治[なお]る`), **pencegahan negatif** (`忘[わす]れない`), atau **subjek klausa 1 dan 2 berbeda**, JANGAN pakai 〜ために—ganti ke **〜ように** (G067)!',
   qa:[
    {speaker:'A',ja:'どうして最近[さいきん]、毎日[まいにち]ジムに通[かよ]っているんですか。',translation:'Kenapa akhir-akhir ini kamu rutin ke gym setiap hari?'},
    {speaker:'B',ja:'秋[あき]のマラソン大会[たいかい]に==出[で]るために==、体力[たいりょく]をつけているんです。',translation:'Demi ikut lomba maraton musim gugur, saya sedang melatih stamina.'},
   ],
  },
  examples:{
   heading:'Sangat jelas untuk menjelaskan motivasi belajar, target tabungan, perawatan kesehatan, dan pengorbanan.',
   lead:'Perhatikan: di semua kalimat verba di bawah, pelaku di klausa 1 dan klausa 2 adalah **orang yang sama** dan tujuannya berupa **aksi sadar**.',
   sentence:{
    label:'Kalimat · Target jangka panjang',
    ja:'自分[じぶん]の店[みせ]を==開[ひら]くために==、今[いま]は毎日[まいにち]貯金[ちょきん]しています。',
    translation:'Demi membuka toko sendiri, sekarang saya menabung setiap hari.',
    note:'開[ひら]く (aksi sadar oleh “saya”) + ために + 貯金[ちょきん]しています (“saya” menabung).',
   },
   dialogue:{
    label:'Percakapan · Rekan kerja menyiapkan ruang rapat',
    turns:[
     {speaker:'A',ja:'わざわざ大[おお]きい会議室[かいぎしつ]を予約[よやく]してくれたんですか。',translation:'Kamu sampai repot-repot memesan ruang rapat besar?'},
     {speaker:'B',ja:'ええ、==来週[らいしゅう]の説明会[せつめいかい]のために==準備[じゅんび]しておきました。',translation:'Iya, saya siapkan demi sesi sosialisasi minggu depan.'},
    ],
    note:'説明会[せつめいかい]のために memakai N＋のために.',
   },
   reading:{
    label:'Bacaan singkat · Kebiasaan sehat di pagi hari',
    ja:'私[わたし]は==健康[けんこう]のために==、今年[ことし]から生活[せいかつ]習慣[しゅうかん]を見直[みなお]しました。毎朝[まいあさ]ゆっくり朝[あさ]ごはんを==食[た]べるために==、以前[いぜん]より三十分[さんじゅっぷん]早[はや]く起[お]きています。おかげで、午前中[ごぜんちゅう]の仕事[しごと]に集中[しゅうちゅう]できるようになりました。',
    translation:'Demi kesehatan, sejak tahun ini saya menata ulang pola hidup. Supaya bisa sarapan dengan santai tiap pagi, saya bangun tiga puluh menit lebih awal dari sebelumnya. Berkat itu, saya jadi bisa fokus bekerja di pagi hari.',
    note:'健康[けんこう]のために (nomina) dan 食[た]べるために (verba aksi sadar bersubjek sama).',
   },
   comparison:{
    heading:'Perbandingan · 〜ために vs 〜ように (dua pola “supaya / demi” N4!)',
    columns:[
     {label:'〜ために (Aksi sadar)',tone:'mint'},
     {label:'〜ように (Keadaan / Kemampuan)',tone:'sky'},
    ],
    rows:[
     {aspect:'Jenis kata depan',cells:['**Verba sadar** (`買[か]う`, `開[ひら]く`) atau **Nomina＋の**','**Potensial** (`話[はな]せる`), **non-sadar** (`分[わ]かる`), **V-ない** (`忘[わす]れない`)']},
     {aspect:'Subjek 2 klausa',cells:['**Harus sama** (untuk verba)','**Boleh berbeda** (`みんなが聞[き]こえるように`)']},
     {aspect:'Contoh',ja:true,cells:['車[くるま]を==買[か]うために==働[はたら]く。','日本語[にほんご]が==話[はな]せるように==練習[れんしゅう]する。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan sisipkan の sesudah kata kerja!',
     wrong:'日本[にほん]へ行[い]くのために、アルバイトをしています。',
     right:'日本[にほん]へ==行[い]くために==、アルバイトをしています。',
     reason:'Partikel **の** hanya dipakai setelah **nomina** (`旅行[りょこう]のために`), tidak pernah setelah verba (`行[い]くために`).',
    },
    {
     kind:'boundary',
     badge:'Tujuan kemampuan potensial pakai ように, bukan ために',
     wrong:'漢字[かんじ]が読[よ]めるために、毎日[まいにち]練習[れんしゅう]しています。',
     right:'漢字[かんじ]が==読[よ]めるように==、毎日[まいにち]練習[れんしゅう]しています。',
     reason:'読[よ]める (“bisa membaca”) adalah **verba potensial**, bukan aksi langsung yang tinggal dilakukan—wajib memakai **〜ように**.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu tujuan hidup atau kegiatanmu beserta usaha nyata yang sedang kamu lakukan memakai 〜ために!',
   prompt:'Tulis 1–2 kalimat memakai V辞書形[じしょけい]＋ために atau N＋のために.',
   starter:'（V kamus / Nの）==ために==、（usaha nyata yang dilakukan）。',
   aids:[
    {ja:'健康[けんこう]のために',meaning:'demi kesehatan'},
    {ja:'試験[しけん]のために',meaning:'demi ujian'},
    {ja:'旅行[りょこう]するために',meaning:'untuk bepergian'},
    {ja:'貯金[ちょきん]しています',meaning:'sedang menabung'},
    {ja:'毎日[まいにち]練習[れんしゅう]しています',meaning:'berlatih tiap hari'},
   ],
   placeholder:'Tulis tujuan dan usahamu dengan 〜ために di sini…',
   rubric:[
    'Memakai V kamus langsung (tanpa の) atau N＋の sebelum ために.',
    'Subjek di kedua klausa sama dan tujuannya adalah aksi sadar (bukan potensial / V-ない).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba',value:'V辞書形[じしょけい] (sadar) + ==ために==',isJa:true},
    {key:'Nomina',value:'N + ==のために== (wajib の!)',isJa:true},
    {key:'Syarat',value:'Subjek klausa 1 = Subjek klausa 2'},
    {key:'Potensial / ない',value:'Ganti ke ==〜ように== (G067)',isJa:true},
   ],
   exceptionTitle:'Awas V-た＋ため berubah jadi SEBAB!',
   exceptionBody:'**V kamus + ために** = tujuan (“demi…”). Begitu berubah jadi **V-た + ため**, maknanya bergeser menjadi sebab resmi (“dikarenakan…”).',
   reminder:{ja:'==健康[けんこう]のために==、毎日[まいにち]運動[うんどう]しています。',translation:'Demi kesehatan, saya berolahraga setiap hari.'},
   relatedTitle:'Keluarga tujuan & sebab',
   related:[
    {ja:'〜ように',meaning:'supaya (potensial / V-ない)'},
    {ja:'〜ため',meaning:'dikarenakan (sebab resmi)'},
    {ja:'〜ようにする',meaning:'berusaha agar…'},
   ],
  },
  practiceLead:'Gunakan V kamus langsung (aksi sadar, subjek sama) atau N＋の sebelum ために, dan pindahkan tujuan potensial atau pencegahan (V-ない) ke 〜ように.',
 },

 G066:{
  id:'G066',
  strandLabel:'Syarat, Alasan & Tujuan · Sebab Resmi (ため)',
  meaning:{
   heading:'Menyatakan penyebab suatu kejadian atau kebijakan secara resmi dan objektif.',
   lead:'Sering mendengar pengumuman di stasiun Jepang: **“Dikarenakan angin kencang, kereta mengalami keterlambatan”** (`強風[きょうふう]のため、電車[でんしゃ]が遅[おく]れています`)? Itulah ==〜ため== (**〜ために**)! Berbeda dari ために tujuan (G065), di sini ==ため== berfungsi sebagai **penanda sebab bernada resmi dan netral** untuk berita, pengumuman, dan laporan.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Penyebab objektif (Nの / な-adjな / V biasa)',
    leftJa:'工事[こうじ]の',
    leftSub:'Pekerjaan konstruksi',
    bridgeJa:'==ため==',
    bridgeLabel:'“dikarenakan”',
    rightLabel:'Klausa 2 · Dampak / kebijakan resmi',
    rightJa:'この道[みち]は通[とお]れません。',
    rightSub:'Jalan ini tidak dapat dilalui.',
   },
   breakdownTitle:'Bedah peran kalimat · sebab objektif + ため + akibat / keputusan',
   tokens:[
    {ja:'工事[こうじ]の',role:'Nomina penyebab (+ の)',literal:'konstruksi'},
    {ja:'==ため==、',role:'Penanda sebab resmi',literal:'dikarenakan',focus:true},
    {ja:'この道[みち]は通[とお]れません',role:'Dampak resmi',literal:'jalan ini tidak bisa dilewati'},
   ],
   contextSignals:['工事[こうじ]のため (karena perbaikan)','台風[たいふう]のため (karena topan)','V-たため (sebab lampau)','〜なため (kata sifat な)'],
  },
  formation:{
   heading:'Sambungkan bentuk biasa, sifat な＋な, atau nomina＋の ke ため.',
   lead:'Cara tercepat membedakan **ため sebab** dari **ために tujuan**: begitu di depan ため muncul **bentuk lampau (`降[ふ]ったため`)**, **negatif (`なかったため`)**, **kata sifat (`古[ふる]いため`, `不便[ふべん]なため`)**, atau **nomina bencana/gangguan (`事故[じこ]のため`)**, itu 100% bermakna **SEBAB**!',
   chainTitle:'(V・い biasa / な＋な / N＋の) + ため（に）',
   chainKind:'formula',
   steps:[
    {form:'V / Sifat い (biasa)',label:'故障[こしょう]した · 強[つよ]い · 少[すく]ない'},
    {form:'な-adj＋==な== / N＋==の==',label:'危険[きけん]な · 工事[こうじ]の · 雨[あめ]の'},
    {form:'==＋ ため（に）==',label:'故障[こしょう]したため · 工事[こうじ]のため',focus:true},
   ],
   tables:[
    {
     heading:'Matriks sambungan 〜ため (Sebab Resmi)',
     headers:['Kelas kata','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Nomina (N)','N + ==のため==','==台風[たいふう]のため==、明日[あした]の試合[しあい]は中止[ちゅうし]です。','Dikarenakan topan, pertandingan besok dibatalkan.'],
       jaCols:[1,2],
       badge:{text:'Wajib の!',tone:'mint'},
      },
      {
       cells:['Verba (V)','V普通形[ふつうけい] + ==ため==','システムが==故障[こしょう]したため==、予約[よやく]できません。','Dikarenakan sistem rusak, reservasi tidak bisa dilakukan.'],
       jaCols:[1,2],
      },
      {
       cells:['Kata sifat い','〜い + ==ため==','道[みち]が==狭[せま]いため==、大[おお]きい車[くるま]は入[はい]れません。','Dikarenakan jalannya sempit, mobil besar tidak bisa masuk.'],
       jaCols:[1,2],
      },
      {
       cells:['Kata sifat な','Akar + ==なため==','設備[せつび]が==不十分[ふじゅうぶん]なため==、場所[ばしょ]を変更[へんこう]します。','Dikarenakan fasilitas belum memadai, lokasi diubah.'],
       jaCols:[1,2],
       badge:{text:'Wajib な!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** **〜ため** sebab bersifat **resmi dan objektif**—bisa untuk hasil negatif (`中止[ちゅうし]です`), netral (`場所[ばしょ]を変更[へんこう]します`), maupun positif (`人気[にんき]が高[たか]いため、追加[ついか]公演[こうえん]が決[き]まりました`). Hindari memakainya untuk keluhan emosional akrab (itu wilayah **〜せいで**).',
   qa:[
    {speaker:'A',ja:'すみません、今日[きょう]はプールを使[つか]えますか。',translation:'Permisi, hari ini kolam renangnya bisa dipakai?'},
    {speaker:'B',ja:'申[もう]し訳[わけ]ありません。清掃[せいそう]==のため==、本日[ほんじつ]は休館[きゅうかん]となっております。',translation:'Mohon maaf. Dikarenakan pembersihan, hari ini kami tutup.'},
   ],
  },
  examples:{
   heading:'Kunci membaca papan pengumuman Jepang, pengumuman kereta, berita, dan email bisnis.',
   lead:'Dalam tulisan dan pengumuman resmi, bentuk ringkas **〜ため** (tanpa に) terdengar paling profesional dan padat.',
   sentence:{
    label:'Kalimat · Papan pengumuman jalan',
    ja:'道路[どうろ]工事[こうじ]==のため==、この道[みち]は通[とお]れません。',
    translation:'Dikarenakan perbaikan jalan, jalan ini tidak dapat dilalui.',
    note:'道路[どうろ]工事[こうじ] (nomina) + の + ため.',
   },
   dialogue:{
    label:'Percakapan · Pengumuman staf stasiun',
    turns:[
     {speaker:'A',ja:'すみません、どうして電車[でんしゃ]が止[と]まっているんですか。',translation:'Permisi, kenapa keretanya berhenti ya?'},
     {speaker:'B',ja:'強風[きょうふう]==のため==、安全[あんぜん]確認[かくにん]を行[おこな]っております。もう少[すこ]しお待[ま]ちください。',translation:'Dikarenakan angin kencang, kami sedang melakukan pemeriksaan keselamatan. Mohon tunggu sebentar lagi.'},
    ],
    note:'強風[きょうふう]のため adalah format standar pengumuman transportasi umum di Jepang.',
   },
   reading:{
    label:'Bacaan singkat · Pengumuman resmi perubahan jadwal toko',
    ja:'お客様[きゃくさま]へ。機材[きざい]の点検[てんけん]==のため==、来週[らいしゅう]の水曜日[すいようび]は午後[ごご]三時[さんじ]で閉店[へいてん]いたします。また、近所[きんじょ]でイベントが==行[おこな]われるため==、駐車場[ちゅうしゃじょう]が混[こ]み合[あ]う見込[みこ]みです。ご理解[りかい]のほどよろしくお願[ねが]いいたします。',
    translation:'Kepada pelanggan yang terhormat. Dikarenakan pemeriksaan peralatan, Rabu minggu depan toko akan tutup pada pukul tiga sore. Selain itu, dikarenakan ada acara di lingkungan sekitar, tempat parkir diperkirakan padat. Terima kasih atas pengertiannya.',
    note:'Menunjukkan pemakaian ため bersama nomina (点検[てんけん]のため) dan verba (行[おこな]われるため) dalam satu pengumuman.',
   },
   comparison:{
    heading:'Perbandingan · 〜ため (resmi) vs 〜ので (sopan harian) vs 〜せいで (keluhan)',
    columns:[
     {label:'〜ため',tone:'mint'},
     {label:'〜ので',tone:'sky'},
     {label:'〜せいで',tone:'sand'},
    ],
    rows:[
     {aspect:'Ragam & Nada',cells:['**Resmi / objektif** (pengumuman, berita)','**Sopan harian** (obrolan, izin)','**Emosional menyalahkan** (hasil buruk)']},
     {aspect:'Nomina (+)',cells:['**Nのため** (`工事[こうじ]のため`)','**Nなので** (`工事[こうじ]なので`)','**Nのせいで** (`工事[こうじ]のせいで`)']},
     {aspect:'Contoh',ja:true,cells:['台風[たいふう]==のため==休校[きゅうこう]です。','台風[たいふう]==なので==休[やす]みます。','台風[たいふう]==のせいで==旅行[りょこう]が台無[だいな]しだ。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Nomina wajib の, kata sifat な wajib な sebelum ため!',
     wrong:'大雨[おおあめ]ため、電車[でんしゃ]が止[と]まりました。',
     right:'==大雨[おおあめ]のため==、電車[でんしゃ]が止[と]まりました。',
     reason:'Nomina wajib memakai **の** (`大雨[おおあめ]のため`) dan kata sifat な memakai **な** (`危険[きけん]なため`), bukan langsung atau `だため`.',
    },
    {
     kind:'boundary',
     badge:'Cek bedanya ため (sebab) vs ために (tujuan)',
     wrong:'試験[しけん]に合格[ごうかく]したために、毎日[まいにち]勉強[べんきょう]します。',
     right:'試験[しけん]に==合格[ごうかく]するために==、毎日[まいにち]勉強[べんきょう]します。',
     reason:'Bentuk lampau `合格[ごうかく]したため` berarti “karena sudah lulus” (sebab)! Untuk tujuan (“supaya lulus”), wajib bentuk kamus **合格[ごうかく]するために**.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu pengumuman singkat ala stasiun, sekolah, atau toko memakai 〜ため!',
   prompt:'Tulis 1–2 kalimat memakai Nのため / V-たため / な-adjなため.',
   starter:'（penyebab resmi Nの / V biasa）==ため==、（pengumuman / kebijakan）。',
   aids:[
    {ja:'工事[こうじ]のため',meaning:'dikarenakan perbaikan'},
    {ja:'台風[たいふう]のため',meaning:'dikarenakan topan'},
    {ja:'点検[てんけん]のため',meaning:'dikarenakan pemeriksaan'},
    {ja:'中止[ちゅうし]になります',meaning:'dibatalkan'},
    {ja:'変更[へんこう]いたします',meaning:'mengubah (hormat)'},
   ],
   placeholder:'Tulis pengumuman resmi 〜ため di sini…',
   rubric:[
    'Menyisipkan の setelah nomina dan な setelah kata sifat な non-lampau positif.',
    'Menyampaikan sebab dan akibat secara objektif bernada informatif/resmi.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Nomina',value:'N + ==のため== (工事[こうじ]のため)',isJa:true},
    {key:'Sifat な',value:'Akar + ==なため== (危険[きけん]なため)',isJa:true},
    {key:'V / Sifat い',value:'Bentuk biasa + ==ため==',isJa:true},
    {key:'Register',value:'Resmi · Pengumuman · Berita · Laporan'},
   ],
   exceptionTitle:'Cek sebab vs tujuan!',
   exceptionBody:'**V-た / V-ない / Sifat + ため** selalu **SEBAB**. Hanya **V kamus sadar + ために** (subjek sama) yang bermakna **TUJUAN**.',
   reminder:{ja:'雪[ゆき]==のため==、新幹線[しんかんせん]が遅[おく]れています。',translation:'Dikarenakan salju, Shinkansen mengalami keterlambatan.'},
   relatedTitle:'Keluarga sebab & alasan',
   related:[
    {ja:'〜ために',meaning:'demi / untuk (tujuan)'},
    {ja:'〜ので',meaning:'karena (sopan harian)'},
    {ja:'〜せいで',meaning:'gara-gara (keluhan)'},
   ],
  },
  practiceLead:'Gunakan の untuk nomina dan な untuk kata sifat な sebelum ため, dan pisahkan 〜ため sebab resmi dari 〜ために tujuan sadar.',
 },

 G067:{
  id:'G067',
  strandLabel:'Syarat, Alasan & Tujuan · Supaya Terwujud (ように)',
  meaning:{
   heading:'Menyatakan usaha agar suatu kemampuan, keadaan, atau pencegahan terwujud.',
   lead:'Ingin bilang “Saya berlatih tiap hari **supaya bisa** bicara bahasa Jepang”, “Bicara keras **agar semua orang mendengar**”, atau “Mencatat **supaya tidak lupa**”? Semua situasi ini TIDAK boleh memakai 〜ために—wajib memakai ==〜ように==! Kuncinya: tujuannya berupa **keadaan/kemampuan** (bukan aksi langsung yang tinggal dilakukan), **pencegahan negatif (`V-ない`)**, atau **subjek klausa berbeda**.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Kemampuan / Pencegahan (non-lampau)',
    leftJa:'忘[わす]れ==ない==',
    leftSub:'Tidak lupa',
    bridgeJa:'==ように==',
    bridgeLabel:'“supaya / agar”',
    rightLabel:'Klausa 2 · Usaha nyata yang mendukung',
    rightJa:'メモに書[か]いておきます。',
    rightSub:'Saya catat dulu di memo.',
   },
   breakdownTitle:'Bedah peran kalimat · (V potensial / non-sadar / V-ない) + ように + usaha',
   tokens:[
    {ja:'忘[わす]れない',role:'Pencegahan (V-ない)',literal:'tidak lupa'},
    {ja:'==ように==、',role:'Penanda harapan tujuan',literal:'supaya / agar',focus:true},
    {ja:'メモに書[か]いておきます',role:'Tindakan pendukung',literal:'mencatatnya dulu di memo'},
   ],
   contextSignals:['V可能形[かのうけい]＋ように (supaya bisa)','V-ない＋ように (supaya tidak)','見[み]えるように / 聞[き]こえるように','みんなが〜ように (subjek berbeda)'],
  },
  formation:{
   heading:'Sambungkan kata kerja potensial, non-sadar, atau bentuk ない ke ように.',
   lead:'Jangan pernah memakai bentuk lampau `V-た` sebelum ==ように==! Hafalkan **4 ciri utama** yang langsung memilih ==〜ように== (bukan 〜ために): **(1) V potensial** (`話[はな]せる==ように==`), **(2) V non-sadar** (`分[わ]かる==ように==`, `治[なお]る==ように==`), **(3) Pencegahan V-ない** (`遅[おく]れない==ように==`), dan **(4) Subjek berbeda** (`後[うし]ろの人[ひと]にも見[み]える==ように==`).',
   chainTitle:'(V potensial / V non-sadar / V-ない) + ように + Usaha',
   chainKind:'formula',
   steps:[
    {form:'V potensial / V non-sadar',label:'話[はな]せる · 見[み]える · 分[わ]かる'},
    {form:'V-ない (pencegahan)',label:'忘[わす]れない · 風邪[かぜ]をひかない'},
    {form:'==＋ ように==',label:'話[はな]せるように · 忘[わす]れないように',focus:true},
   ],
   tables:[
    {
     heading:'Empat situasi wajib memilih 〜ように',
     headers:['Situasi','Contoh kalimat','Kenapa pakai ように?'],
     rows:[
      {
       cells:['Kemampuan (Potensial)','日本語[にほんご]が==話[はな]せるように==、毎日[まいにち]練習[れんしゅう]しています。','話[はな]せる = verba potensial (“bisa bicara”)'],
       jaCols:[1],
       badge:{text:'Potensial',tone:'mint'},
      },
      {
       cells:['Pencegahan (V-ない)','==忘[わす]れないように==、カレンダーに書[か]きました。','Pencegahan “supaya tidak…” selalu V-ない＋ように'],
       jaCols:[1],
       badge:{text:'Pencegahan!',tone:'sky'},
      },
      {
       cells:['Hasil tak terkendali langsung','風邪[かぜ]が早[はや]く==治[なお]るように==、たくさん寝[ね]ます。','治[なお]る (“sembuh”) adalah proses alami tubuh'],
       jaCols:[1],
      },
      {
       cells:['Subjek klausa berbeda','みんなが==聞[き]こえるように==、大[おお]きい声[こえ]で話[はな]しました。','Subjek 1 = semua orang; Subjek 2 = saya'],
       jaCols:[1],
       badge:{text:'Subjek beda',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan emas:** Untuk **“supaya tidak …”** (`遅[おく]れないように`, `間違[まちが]えないように`), **SELALU pakai V-ない＋ように**—tidak pernah `V-ない＋ために`!',
   qa:[
    {speaker:'A',ja:'どうしてスライドの文字[もじ]をそんなに大[おお]きくしたんですか。',translation:'Kenapa huruf di slidenya kamu perbesar sekali?'},
    {speaker:'B',ja:'後[うし]ろの席[せき]からもよく==見[み]えるように==したんです。',translation:'Supaya dari kursi belakang pun bisa terlihat dengan jelas.'},
   ],
  },
  examples:{
   heading:'Sangat sering diuji di JLPT N4—terutama kontras tajamnya dengan 〜ために.',
   lead:'Cek selalu verba di depan **ように**: perhatikan semuanya berupa bentuk **potensial**, **non-sadar**, atau **V-ない**.',
   sentence:{
    label:'Kalimat · Pencegahan agar tidak lupa',
    ja:'大切[たいせつ]な予定[よてい]を==忘[わす]れないように==、スマホにメモしておきます。',
    translation:'Supaya tidak melupakan jadwal penting, saya catat dulu di ponsel.',
    note:'忘[わす]れない (V-ない) + ように + メモしておきます.',
   },
   dialogue:{
    label:'Percakapan · Menyemangati teman yang belajar bahasa Jepang',
    turns:[
     {speaker:'A',ja:'毎日[まいにち]コツコツ単語[たんご]を覚[おぼ]えていてすごいね！',translation:'Hebat ya, tiap hari tekun banget hafalin kosakata!'},
     {speaker:'B',ja:'日本[にほん]のニュースが辞書[じしょ]なしで==読[よ]めるように==、頑張[がんば]っているんだ。',translation:'Aku lagi berusaha supaya bisa baca berita Jepang tanpa kamus.'},
    ],
    note:'読[よ]める (“bisa membaca”) adalah potensial → wajib ように.',
   },
   reading:{
    label:'Bacaan singkat · Persiapan agar presentasi berjalan lancar',
    ja:'来週[らいしゅう]の発表[はっぴょう]では、初[はじ]めて聞[き]く人[ひと]にも==分[わ]かりやすいように==、図[ず]や写真[しゃしん]を多[おお]く入[い]れました。また、本番[ほんばん]で==緊張[きんちょう]しないように==、友達[ともだち]の前[まえ]で三回[さんかい]練習[れんしゅう]しました。',
    translation:'Untuk presentasi minggu depan, agar mudah dipahami bahkan oleh orang yang baru pertama kali mendengar, saya memasukkan banyak diagram dan foto. Selain itu, supaya tidak gugup saat tampil, saya berlatih tiga kali di depan teman.',
    note:'分[わ]かりやすいように (mudah dipahami bagi audiens) dan 緊張[きんちょう]しないように (pencegahan negatif).',
   },
   comparison:{
    heading:'Peta Pilih Cepat · 〜ように vs 〜ために',
    columns:[
     {label:'〜ように',tone:'mint'},
     {label:'〜ために',tone:'sky'},
    ],
    rows:[
     {aspect:'Verba potensial (`話[はな]せる`)',cells:['**Wajib pakai ように**','**Tidak boleh!**']},
     {aspect:'Pencegahan (`忘[わす]れない`)',cells:['**Wajib pakai ように**','**Tidak boleh!**']},
     {aspect:'Subjek beda (A agar B…)',cells:['**Wajib pakai ように**','**Tidak boleh!**']},
     {aspect:'Aksi sadar subjek sama / Nの',cells:['Tidak cocok','**Wajib pakai ために** (`家[いえ]を買[か]うために`)']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Pencegahan “supaya tidak…” wajib V-ない＋ように',
     wrong:'電車[でんしゃ]に遅[おく]れないために、早[はや]く家[いえ]を出[で]ました。',
     right:'電車[でんしゃ]に==遅[おく]れないように==、早[はや]く家[いえ]を出[で]ました。',
     reason:'Bentuk negatif pencegahan (`遅[おく]れない`, `忘[わす]れない`) selalu memakai **〜ように**, bukan 〜ために.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai bentuk lampau V-た sebelum ように',
     wrong:'よく見[み]えたように、前[まえ]の席[せき]に座[すわ]りました。',
     right:'よく==見[み]えるように==、前[まえ]の席[せき]に座[すわ]りました。',
     reason:'Meskipun klausa utama lampau (`座[すわ]りました`), verba sebelum ように selalu **non-lampau** (`見[み]えるように`).',
    },
   ],
  },
  writing:{
   heading:'Tulis satu usaha yang kamu lakukan supaya bisa menguasai sesuatu atau supaya tidak melakukan kesalahan!',
   prompt:'Tulis 1–2 kalimat memakai V potensial + ように atau V-ない + ように.',
   starter:'（V potensial / V-ない）==ように==、（usaha yang kamu lakukan）。',
   aids:[
    {ja:'話[はな]せるように',meaning:'supaya bisa berbicara'},
    {ja:'忘[わす]れないように',meaning:'supaya tidak lupa'},
    {ja:'風邪[かぜ]をひかないように',meaning:'supaya tidak masuk angin'},
    {ja:'よく見[み]えるように',meaning:'supaya terlihat jelas'},
    {ja:'毎日[まいにち]〜しています',meaning:'setiap hari melakukan…'},
   ],
   placeholder:'Tulis kalimat tujuan / pencegahan 〜ように di sini…',
   rubric:[
    'Menggunakan bentuk non-lampau (V potensial, V non-sadar, atau V-ない) sebelum ように.',
    'Menghubungkannya dengan usaha nyata yang mendukung terwujudnya tujuan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Potensial',value:'V可能形[かのうけい] + ==ように== (話[はな]せるように)',isJa:true},
    {key:'Pencegahan',value:'V-ない + ==ように== (忘[わす]れないように)',isJa:true},
    {key:'Non-sadar',value:'見[み]える · 分[わ]かる · 治[なお]る + ==ように==',isJa:true},
    {key:'Tense depan',value:'Selalu NON-LAMPAU (jangan V-た!)'},
   ],
   exceptionTitle:'4 sinyal langsung pilih ように!',
   exceptionBody:'Begitu melihat **potensial**, **V-ない**, **verba non-sadar** (`見[み]える`, `治[なお]る`), atau **subjek berbeda**, langsung pilih **〜ように**—jangan 〜ために!',
   reminder:{ja:'遅[おく]れない==ように==、十分[じゅっぷん]早[はや]く出[で]ました。',translation:'Supaya tidak terlambat, saya berangkat sepuluh menit lebih awal.'},
   relatedTitle:'Keluarga tujuan & kebiasaan',
   related:[
    {ja:'〜ために',meaning:'demi (aksi sadar, subjek sama)'},
    {ja:'〜ようにする',meaning:'berusaha agar…'},
    {ja:'〜ようになる',meaning:'berubah jadi bisa…'},
   ],
  },
  practiceLead:'Pilih 〜ように untuk tujuan potensial, non-volisional, pencegahan V-ない, atau subjek berbeda, dan selalu pakai bentuk non-lampau sebelum ように.',
 },

 G068:{
  id:'G068',
  strandLabel:'Syarat, Alasan & Tujuan · Berkat / Syukur (おかげで)',
  meaning:{
   heading:'Menyebut penyebab hasil baik dengan rasa syukur atau lega.',
   lead:'Lulus ujian **berkat** bimbingan sensei, atau acara lancar **berkat** cuaca cerah? Pakailah ==〜おかげで==! Kata ini membawa kehangatan **syukur dan apresiasi**—dan penyebabnya tidak harus orang, bisa juga obat, aplikasi, kerja kerasmu sendiri, atau hal buruk yang untungnya tidak terjadi!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Sebab yang disyukuri (Nの / な / biasa)',
    leftJa:'先生[せんせい]の',
    leftSub:'Bantuan / bimbingan sensei',
    bridgeJa:'==おかげで==',
    bridgeLabel:'“berkat …”',
    rightLabel:'Klausa 2 · Hasil BAIK yang terwujud',
    rightJa:'試験[しけん]に合格[ごうかく]できました。',
    rightSub:'Saya berhasil lulus ujian.',
   },
   breakdownTitle:'Bedah peran kalimat · penyebab + おかげで + hasil positif',
   tokens:[
    {ja:'先生[せんせい]の',role:'Penyebab (N + の)',literal:'sensei'},
    {ja:'==おかげで==、',role:'Penanda syukur (“berkat”)',literal:'berkat jasa…',focus:true},
    {ja:'試験[しけん]に合格[ごうかく]できました',role:'Hasil positif',literal:'berhasil lulus ujian'},
   ],
   contextSignals:['〜のおかげで (berkat N)','〜たおかげで (berkat sudah…)','〜なかったおかげで (untung tak…)','おかげさまで (berkat doa Anda)'],
  },
  formation:{
   heading:'Sambungkan bentuk biasa, sifat な＋な, atau nomina＋の ke おかげで.',
   lead:'Sambungannya sama persis dengan 〜ため: **V / sifat い biasa + **==おかげで==, **sifat な + **==なおかげで== (`静[しず]かなおかげで`), **nomina + **==のおかげで== (`みんなのおかげで`). Bentuk negatif juga sangat alami bila ketiadaan gangguan membawa kebaikan (`雨[あめ]が==降[ふ]らなかったおかげで==` = “berkat tidak hujan”)!',
   chainTitle:'(V・い biasa / な＋な / N＋の) + おかげで + Hasil Baik',
   chainKind:'formula',
   steps:[
    {form:'V / Sifat い (biasa)',label:'手伝[てつだ]ってくれた · 安[やす]い · 降[ふ]らなかった'},
    {form:'な-adj＋==な== / N＋==の==',label:'親切[しんせつ]な · 先生[せんせい]の · 薬[くすり]の'},
    {form:'==＋ おかげで==',label:'先生[せんせい]のおかげで · 降[ふ]らなかったおかげで',focus:true},
   ],
   tables:[
    {
     heading:'Sambungan 〜おかげで & hasil positif',
     headers:['Kelas kata','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Nomina (N＋の)','==みんなのおかげで==、イベントが大成功[だいせいこう]でした。','Berkat semua orang, acaranya sukses besar.'],
       jaCols:[1],
       badge:{text:'Wajib の!',tone:'mint'},
      },
      {
       cells:['Verba (+)','早[はや]く==出発[しゅっぱつ]したおかげで==、いい席[せき]に座[すわ]れました。','Berkat berangkat awal, kami dapat kursi bagus.'],
       jaCols:[1],
      },
      {
       cells:['Verba (−)','雨[あめ]が==降[ふ]らなかったおかげで==、外[そと]でバーベキューができました。','Berkat tidak turun hujan, kami bisa barbeku di luar.'],
       jaCols:[1],
       badge:{text:'Negatif → baik!',tone:'sky'},
      },
      {
       cells:['Kata sifat な (＋な)','駅[えき]に近[ちか]くて==便利[べんり]なおかげで==、通勤[つうきん]がとても楽[らく]です。','Berkat dekat stasiun dan praktis, perjalanan kerja sangat ringan.'],
       jaCols:[1],
       badge:{text:'Wajib な!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** **〜おかげで** selalu diikuti **hasil yang baik / disyukuri**! Jika hasilnya buruk, merugikan, atau dikeluhkan, gunakan kebalikannya yaitu **〜せいで** (G069). (Pengecualian kecil: sindiran halus dalam fiksi, tetapi di JLPT N4 〜おかげで selalu untuk hasil positif!)',
   qa:[
    {speaker:'A',ja:'日本語[にほんご]のスピーチ、本当[ほんとう]に上手[じょうず]でしたね！',translation:'Pidato bahasa Jepangmu tadi benar-benar hebat!'},
    {speaker:'B',ja:'ありがとうございます。先生[せんせい]が何度[なんど]も発音[はつおん]を==直[なお]してくださったおかげで==す。',translation:'Terima kasih. Ini berkat Sensei yang berkali-kali membetulkan pelafalan saya.'},
   ],
  },
  examples:{
   heading:'Ungkapan penuh terima kasih yang langsung menghangatkan suasana di kelas, kantor, maupun pergaulan.',
   lead:'Kenali juga salam sopan sehari-hari yang lahir dari pola ini: **おかげさまで** (“Berkat doa/dukungan Anda, saya baik-baik saja”).',
   sentence:{
    label:'Kalimat · Berterima kasih atas bimbingan',
    ja:'先生[せんせい]==のおかげで==、JLPT N4に合格[ごうかく]できました。',
    translation:'Berkat Sensei, saya berhasil lulus JLPT N4.',
    note:'先生[せんせい] (nomina) + の + おかげで + hasil positif (合格[ごうかく]できました).',
   },
   dialogue:{
    label:'Percakapan · Sapaan sopan tentang kesembuhan',
    turns:[
     {speaker:'A',ja:'風邪[かぜ]はもう良[よ]くなりましたか。',translation:'Flunya sudah sembuh?'},
     {speaker:'B',ja:'はい、==おかげさまで==すっかり元気[げんき]になりました。もらった薬[くすり]==のおかげで==、すぐ熱[ねつ]が下[さ]がりました。',translation:'Iya, berkat perhatian Anda saya sudah sehat sepenuhnya. Berkat obat yang diberikan, demamnya cepat turun.'},
    ],
    note:'おかげさまで = frasa sopan wajib tahu untuk membalas pertanyaan kabar.',
   },
   reading:{
    label:'Bacaan singkat · Berterima kasih pada kebiasaan baru',
    ja:'半年前[はんとしまえ]から、毎日[まいにち]十五分[じゅうごふん]ずつ日本語[にほんご]のポッドキャストを聞[き]いています。毎日[まいにち]==続[つづ]けたおかげで==、会話[かいわ]のスピードにだんだん慣[な]れてきました。また、親切[しんせつ]な友達[ともだち]が==いるおかげで==、楽[たの]しく勉強[べんきょう]を続[つづ]けられます。',
    translation:'Sejak setengah tahun lalu, saya mendengarkan podcast bahasa Jepang lima belas menit setiap hari. Berkat melanjutkannya setiap hari, saya perlahan terbiasa dengan kecepatan percakapan. Selain itu, berkat memiliki teman yang baik hati, saya bisa terus belajar dengan gembira.',
    note:'続[つづ]けたおかげで (usaha sendiri) dan いるおかげで (dukungan teman).',
   },
   comparison:{
    heading:'Perbandingan · 〜おかげで (Syukur) vs 〜せいで (Keluhan)',
    columns:[
     {label:'〜おかげで (Berkat)',tone:'mint'},
     {label:'〜せいで (Gara-gara)',tone:'sky'},
    ],
    rows:[
     {aspect:'Hasil di klausa 2',cells:['**Hasil BAIK** (syukur / lega / apresiasi)','**Hasil BURUK** (kecewa / keluhan / menyalahkan)']},
     {aspect:'Sambungan depan',cells:['Sama persis: V/い biasa · な＋な · N＋の','Sama persis: V/い biasa · な＋な · N＋の']},
     {aspect:'Contoh',ja:true,cells:['雨[あめ]が降[ふ]らなかった==おかげで==、晴[は]れた。','雨[あめ]が降[ふ]った==せいで==、試合[しあい]が中止[ちゅうし]だ。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Nomina wajib の, kata sifat な wajib な sebelum おかげで',
     wrong:'友達[ともだち]おかげで、いい部屋[へや]が見[み]つかりました。',
     right:'==友達[ともだち]のおかげで==、いい部屋[へや]が見[み]つかりました。',
     reason:'Sisipkan **の** setelah nomina (`友達[ともだち]のおかげで`) dan **な** setelah kata sifat な (`静[しず]かなおかげで`).',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai 〜おかげで untuk akibat yang merugikan!',
     wrong:'寝坊[ねぼう]したおかげで、飛行機[ひこうき]に乗[の]り遅[おく]れました。',
     right:'寝坊[ねぼう]した==せいで==、飛行機[ひこうき]に乗[の]り遅[おく]れました。',
     reason:'Ketinggalan pesawat adalah hasil buruk—pakailah **〜せいで**, bukan 〜おかげで.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu hal baik yang terwujud berkat seseorang, kebiasaan, atau keberuntungan memakai 〜おかげで!',
   prompt:'Tulis 1–2 kalimat memakai Nのおかげで atau V-たおかげで + hasil positif.',
   starter:'（penyebab baik Nの / V-た）==おかげで==、（hasil baik yang tercapai）。',
   aids:[
    {ja:'〜のおかげで',meaning:'berkat …'},
    {ja:'手伝[てつだ]ってくれたおかげで',meaning:'berkat dibantu'},
    {ja:'毎日[まいにち]練習[れんしゅう]したおかげで',meaning:'berkat berlatih tiap hari'},
    {ja:'合格[ごうかく]できました',meaning:'berhasil lulus'},
    {ja:'間[ま]に合[あ]いました',meaning:'sempat / tepat waktu'},
   ],
   placeholder:'Tulis rasa syukurmu dengan 〜おかげで di sini…',
   rubric:[
    'Menggunakan の setelah nomina dan な setelah kata sifat な non-lampau positif.',
    'Menghubungkannya dengan hasil yang sungguh-sungguh positif / disyukuri.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Nomina',value:'N + ==のおかげで==',isJa:true},
    {key:'Sifat な',value:'Akar + ==なおかげで==',isJa:true},
    {key:'V / Sifat い',value:'Bentuk biasa + ==おかげで==',isJa:true},
    {key:'Penutup akhir',value:'〜おかげです (Ini berkat…)',isJa:true},
   ],
   exceptionTitle:'Selalu untuk hasil BAIK!',
   exceptionBody:'Bentuk negatif boleh di depan (**降[ふ]らなかったおかげで**) selama hasil akhirnya tetap positif. Untuk hasil buruk, ganti ke **〜せいで**.',
   reminder:{ja:'みんな==のおかげで==、無事[ぶじ]に終[お]わりました。',translation:'Berkat semuanya, selesai dengan lancar.'},
   relatedTitle:'Keluarga sebab & akibat',
   related:[
    {ja:'〜せいで',meaning:'gara-gara (hasil buruk)'},
    {ja:'〜ので',meaning:'karena (halus netral)'},
    {ja:'〜ため',meaning:'dikarenakan (resmi)'},
   ],
  },
  practiceLead:'Pakai の untuk nomina dan な untuk kata sifat な sebelum おかげで, dan pastikan klausa belakang menyatakan hasil positif yang disyukuri.',
 },

 G069:{
  id:'G069',
  strandLabel:'Syarat, Alasan & Tujuan · Keluhan Penyebab (せいで)',
  meaning:{
   heading:'Menunjuk penyebab di balik hasil yang buruk atau mengecewakan.',
   lead:'Kebalikan langsung dari 〜おかげで! Saat acara batal **gara-gara** hujan deras, susah tidur **gara-gara** suara bising, atau telat **gara-gara** salah pasang alarm, pakailah ==〜せいで==! Pola ini membawa rasa **keluhan, penyesalan, atau menyalahkan**—baik kepada keadaan, orang lain, maupun kelalaian sendiri.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Klausa 1 · Penyebab masalah (Nの / な / biasa)',
    leftJa:'工事[こうじ]の',
    leftSub:'Suara bising konstruksi',
    bridgeJa:'==せいで==',
    bridgeLabel:'“gara-gara …”',
    rightLabel:'Klausa 2 · Hasil BURUK / merugikan',
    rightJa:'全然[ぜんぜん]眠[ねむ]れませんでした。',
    rightSub:'Saya sama sekali tidak bisa tidur.',
   },
   breakdownTitle:'Bedah peran kalimat · penyebab + せいで + akibat merugikan',
   tokens:[
    {ja:'工事[こうじ]の',role:'Penyebab masalah (N + の)',literal:'pekerjaan konstruksi'},
    {ja:'==せいで==、',role:'Penanda keluhan (“gara-gara”)',literal:'akibat ulah…',focus:true},
    {ja:'全然[ぜんぜん]眠[ねむ]れませんでした',role:'Akibat merugikan',literal:'sama sekali tak bisa tidur'},
   ],
   contextSignals:['〜のせいで (gara-gara N)','〜たせいで (gara-gara sudah…)','自分[じぶん]のせいで (gara-gara diriku)','〜せいだ (Itu semua gara-gara…)'],
  },
  formation:{
   heading:'Sambungkan bentuk biasa, sifat な＋な, atau nomina＋の ke せいで.',
   lead:'Aturan sambungannya identik dengan G068: **V / sifat い biasa + **==せいで==, **sifat な + **==なせいで== (`不便[ふべん]なせいで`), **nomina + **==のせいで== (`台風[たいふう]のせいで`). Jika ditaruh di akhir kalimat untuk menunjuk biang keladinya, pakai ==〜せいだ / 〜せいです== (`寝不足[ねぶそく]のせいです` = “Itu gara-gara kurang tidur”).',
   chainTitle:'(V・い biasa / な＋な / N＋の) + せいで + Hasil Buruk',
   chainKind:'formula',
   steps:[
    {form:'V / Sifat い (biasa)',label:'降[ふ]った · 暑[あつ]い · 忘[わす]れた'},
    {form:'な-adj＋==な== / N＋==の==',label:'不便[ふべん]な · 工事[こうじ]の · 自分[じぶん]の'},
    {form:'==＋ せいで==',label:'工事[こうじ]のせいで · 暑[あつ]いせいで',focus:true},
   ],
   tables:[
    {
     heading:'Sambungan 〜せいで & hasil negatif',
     headers:['Kelas kata','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Nomina (N＋の)','==台風[たいふう]のせいで==、旅行[りょこう]が中止[ちゅうし]になった。','Gara-gara topan, liburannya jadi batal.'],
       jaCols:[1],
       badge:{text:'Wajib の!',tone:'mint'},
      },
      {
       cells:['Verba (V biasa)','昨日[きのう]遅[おそ]くまで==起[お]きていたせいで==、今日[きょう]は頭[あたま]が痛[いた]い。','Gara-gara semalam begadang, hari ini kepalaku pusing.'],
       jaCols:[1],
      },
      {
       cells:['Kata sifat い','最近[さいきん]==暑[あつ]いせいで==、食欲[しょくよく]がないんです。','Gara-gara belakangan panas, saya tidak nafsu makan.'],
       jaCols:[1],
      },
      {
       cells:['Kata sifat な (＋な)','交通[こうつう]が==不便[ふべん]なせいで==、お客[きゃく]さんが少[すく]ない。','Gara-gara transportasinya tidak praktis, pengunjung sedikit.'],
       jaCols:[1],
       badge:{text:'Wajib な!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Etika pemakaian penting:** Karena **〜せいで** kental dengan nada **menyalahkan / mengeluh**, **JANGAN memakainya di pengumuman resmi atau permintaan maaf formal** (mis. “Gara-gara kerusakan mesin…”). Di konteks bisnis dan publik, selalu pilih **〜ため** atau **〜ので** agar terdengar profesional!',
   qa:[
    {speaker:'A',ja:'今日[きょう]、ずいぶん疲[つか]れた顔[かお]をしていますね。大丈夫[だいじょうぶ]ですか。',translation:'Hari ini wajahmu kelihatan lelah sekali ya. Tidak apa-apa?'},
    {speaker:'B',ja:'昨日[きのう]の夜[よる]、近所[きんじょ]の工事[こうじ]==のせいで==よく眠[ねむ]れなかったんです。',translation:'Semalam gara-gara konstruksi di dekat rumah, saya nggak bisa tidur nyenyak.'},
   ],
  },
  examples:{
   heading:'Sangat manusiawi dalam percakapan curhat, mengeluhkan cuaca/kemacetan, atau mengakui kesalahan sendiri.',
   lead:'Perhatikan bahwa **私[わたし]のせいで** (“gara-gara saya”) sangat sering dipakai saat menyesal dan bertanggung jawab atas kekeliruan sendiri.',
   sentence:{
    label:'Kalimat · Mengeluhkan gangguan suara',
    ja:'近所[きんじょ]の工事[こうじ]==のせいで==、全然[ぜんぜん]眠[ねむ]れませんでした。',
    translation:'Gara-gara perbaikan di lingkungan sekitar, saya sama sekali tidak bisa tidur.',
    note:'工事[こうじ] (nomina) + の + せいで + akibat negatif (眠[ねむ]れませんでした).',
   },
   dialogue:{
    label:'Percakapan · Meminta maaf atas kesalahan bersama',
    turns:[
     {speaker:'A',ja:'ごめん！私[わたし]が地図[ちず]を==間違[まちが]えたせいで==、遠回[とおまわ]りになっちゃった。',translation:'Maaf banget! Gara-gara aku salah baca peta, kita jadi muter jauh deh.'},
     {speaker:'B',ja:'気[き]にしないで！きれいな公園[こうえん]が見[み]られたからよかったよ。',translation:'Jangan dipikirkan! Kita malah jadi lihat taman cantik, bagus kok.'},
    ],
    note:'Menyalahkan diri sendiri dengan 〜たせいで terdengar tulus dalam percakapan akrab.',
   },
   reading:{
    label:'Bacaan singkat · Hari sial penuh hambatan',
    ja:'今日[きょう]は朝[あさ]からついていませんでした。目覚[めざ]まし時計[どけい]の電池[でんち]が==切[き]れていたせいで==、三十分[さんじゅっぷん]も寝坊[ねぼう]してしまいました。さらに、大雨[おおあめ]==のせいで==バスが遅[おく]れ、会社[かいしゃ]に着[つ]いたのは始業[しぎょう]ぎりぎりでした。',
    translation:'Hari ini sejak pagi saya kurang beruntung. Gara-gara baterai jam weker habis, saya ketiduran sampai tiga puluh menit. Ditambah lagi, gara-gara hujan deras busnya telat, dan saya tiba di kantor pas mepet jam masuk.',
    note:'切[き]れていたせいで (verba) dan 大雨[おおあめ]のせいで (nomina) menjelaskan rentetan nasib buruk.',
   },
   comparison:{
    heading:'Perbandingan · 〜せいで vs 〜おかげで vs 〜ため',
    columns:[
     {label:'〜せいで',tone:'mint'},
     {label:'〜おかげで',tone:'sky'},
     {label:'〜ため',tone:'sand'},
    ],
    rows:[
     {aspect:'Nada pembicara',cells:['**Keluhan / menyalahkan** (hasil buruk)','**Syukur / terima kasih** (hasil baik)','**Netral / resmi** (pengumuman, berita)']},
     {aspect:'Cocok di pengumuman resmi?',cells:['**Tidak!** (terkesan menyalahkan)','Jarang (untuk ucapan syukur)','**Sangat tepat!**']},
     {aspect:'Contoh',ja:true,cells:['雨[あめ]==のせいで==中止[ちゅうし]になった。','晴[は]れた==おかげで==楽[たの]しかった。','雨天[うてん]==のため==中止[ちゅうし]いたします。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Nomina wajib の, kata sifat な wajib な sebelum せいで',
     wrong:'渋滞[じゅうたい]せいで、会議[かいぎ]に遅[おく]れました。',
     right:'==渋滞[じゅうたい]のせいで==、会議[かいぎ]に遅[おく]れました。',
     reason:'Nomina wajib disambung dengan **の** (`渋滞[じゅうたい]のせいで`) dan kata sifat な dengan **な** (`不便[ふべん]なせいで`).',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai 〜せいで untuk hasil yang menyenangkan!',
     wrong:'天気[てんき]がよかったせいで、写真[しゃしん]がきれいに撮[と]れました。',
     right:'天気[てんき]がよかった==おかげで==、写真[しゃしん]がきれいに撮[と]れました。',
     reason:'Foto yang bagus adalah hasil positif yang disyukuri—wajib memakai **〜おかげで**, bukan 〜せいで.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu gangguan kecil yang pernah membuat rencanamu berantakan memakai 〜せいで!',
   prompt:'Tulis 1–2 kalimat memakai Nのせいで atau V-たせいで + akibat yang merugikan.',
   starter:'（penyebab gangguan Nの / V-た）==せいで==、（akibat merugikan）。',
   aids:[
    {ja:'雨[あめ]のせいで',meaning:'gara-gara hujan'},
    {ja:'寝坊[ねぼう]したせいで',meaning:'gara-gara kesiangan'},
    {ja:'渋滞[じゅうたい]のせいで',meaning:'gara-gara macet'},
    {ja:'暑[あつ]いせいで',meaning:'gara-gara panas'},
    {ja:'遅[おく]れてしまいました',meaning:'jadi terlambat'},
   ],
   placeholder:'Tulis keluhan penyebab dengan 〜せいで di sini…',
   rubric:[
    'Menggunakan の setelah nomina dan な setelah kata sifat な non-lampau positif.',
    'Menghubungkannya dengan akibat yang benar-benar merugikan / dikeluhkan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Nomina',value:'N + ==のせいで==',isJa:true},
    {key:'Sifat な',value:'Akar + ==なせいで==',isJa:true},
    {key:'V / Sifat い',value:'Bentuk biasa + ==せいで==',isJa:true},
    {key:'Penutup akhir',value:'〜せいだ / 〜せいです (Gara-gara…)',isJa:true},
   ],
   exceptionTitle:'Hanya hasil BURUK & hindari di pengumuman!',
   exceptionBody:'Selalu untuk akibat negatif. Di pengumuman formal atau laporan bisnis, ganti ke **〜ため** atau **〜ので** agar tetap objektif.',
   reminder:{ja:'台風[たいふう]==のせいで==、飛行機[ひこうき]が欠航[けっこう]になりました。',translation:'Gara-gara topan, penerbangannya dibatalkan.'},
   relatedTitle:'Keluarga sebab & akibat',
   related:[
    {ja:'〜おかげで',meaning:'berkat (hasil baik)'},
    {ja:'〜ため',meaning:'dikarenakan (resmi)'},
    {ja:'〜ので',meaning:'karena (halus)'},
   ],
  },
  practiceLead:'Gunakan の untuk nomina dan な untuk kata sifat な sebelum せいで, pastikan akibatnya merugikan, dan ganti ke 〜ため untuk konteks resmi.',
 },

 G070:{
  id:'G070',
  strandLabel:'Informasi & Struktur Kalimat · Meskipun Begitu (それでも)',
  meaning:{
   heading:'Mengakui hambatan lalu menegaskan di kalimat baru bahwa hasil tetap bertahan.',
   lead:'Pekerjaan berat dan hujan turun deras—**“Meskipun begitu, saya tetap tidak menyerah!”** Kata penghubung ==それでも== berdiri gagah di **awal kalimat baru** untuk membalik ekspektasi kalimat sebelumnya dan menyoroti **tekad, keteguhan, atau hasil yang melawan arus**.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Kalimat 1 · Hambatan / Fakta berat (diakhiri 。)',
    leftJa:'何度[なんど]も失敗[しっぱい]しました。',
    leftSub:'Saya gagal berkali-kali.',
    bridgeJa:'==それでも==',
    bridgeLabel:'“meskipun begitu”',
    rightLabel:'Kalimat 2 · Tekad / Hasil tetap bertahan',
    rightJa:'あきらめずに続[つづ]けました。',
    rightSub:'Saya tetap melanjutkan tanpa menyerah.',
   },
   breakdownTitle:'Bedah peran kalimat · Kalimat 1 。 + それでも、 + Kalimat 2',
   tokens:[
    {ja:'何度[なんど]も失敗[しっぱい]しました。',role:'Kalimat 1 (hambatan)',literal:'gagal berkali-kali.'},
    {ja:'==それでも==、',role:'Penghubung balik arah',literal:'meskipun begitu,',focus:true},
    {ja:'あきらめずに続[つづ]けました',role:'Kalimat 2 (tetap bertahan)',literal:'terus lanjut tanpa menyerah'},
   ],
   contextSignals:['〜。それでも、〜','〜ました。それでも〜','それで (awas beda!)','でも / しかし (kontras umum)'],
  },
  formation:{
   heading:'Tutup kalimat pertama dengan titik, lalu awali kalimat kedua dengan それでも.',
   lead:'Jangan pernah menempelkan ==それでも== langsung di tengah satu kalimat tanpa tanda titik (`雨[あめ]が降[ふ]ったそれでも行[い]った` ×)! **それでも** adalah **kata sambung antar-kalimat** (`接続詞[せつぞくし]`): selesai Kalimat 1 (`。`) → mulai Kalimat 2 (`==それでも==、〜`)—atau dipakai untuk menanggapi ucapan lawan bicara dalam dialog!',
   chainTitle:'Kalimat 1 (hambatan) 。 → それでも、 + Kalimat 2 (tetap terjadi)',
   chainKind:'formula',
   steps:[
    {form:'Kalimat 1 selesai (。)',label:'Hambatan / situasi sulit'},
    {form:'==それでも==、',label:'“Meskipun begitu…” (awal kalimat baru!)',focus:true},
    {form:'Kalimat 2',label:'Hasil / tekad yang melawan dugaan'},
   ],
   tables:[
    {
     heading:'Awas kembar satu huruf! それでも vs それで vs それから',
     headers:['Penghubung','Arti','Hubungan logis','Contoh'],
     rows:[
      {
       cells:['==それでも==','**Meskipun begitu**','**Berlawanan** (tetap jalan meski ada hambatan)','高[たか]かったです。==それでも==買[か]いました。'],
       jaCols:[0,3],
       badge:{text:'Fokus G070',tone:'mint'},
      },
      {
       cells:['それで','**Karena itu / Lalu**','**Searah** (akibat wajar dari kalimat 1)','雨[あめ]が降[ふ]りました。それで中止[ちゅうし]になりました。'],
       jaCols:[0,3],
       badge:{text:'Awas tertukar!',tone:'sand'},
      },
      {
       cells:['それから','**Setelah itu / Selain itu**','**Urutan / tambahan**','買[か]い物[もの]をしました。それから帰[かえ]りました。'],
       jaCols:[0,3],
      },
     ],
    },
   ],
   constraintNote:'**Jebakan klasik JLPT N4:** Cuma beda satu huruf **も** (`それで` vs `それでも`), maknanya langsung berbalik 180°! Kalau kalimat 2 adalah **akibat wajar** (“Hujan turun. Karena itu kami di rumah”), pakai **それで / だから**. Kalau kalimat 2 **melawan hambatan** (“Hujan turun. Meski begitu kami tetap pergi”), pakai **それでも**!',
   qa:[
    {speaker:'A',ja:'日本語[にほんご]の漢字[かんじ]は覚[おぼ]えるのが大変[たいへん]ですよね。',translation:'Kanji bahasa Jepang berat banget dihafalkan ya.'},
    {speaker:'B',ja:'ええ、難[むずか]しいです。==それでも==、毎日[まいにち]少[すこ]しずつ書[か]くのが楽[たの]しいんです。',translation:'Iya, susah memang. Meskipun begitu, menulis sedikit demi sedikit tiap hari itu menyenangkan.'},
   ],
  },
  examples:{
   heading:'Sangat ampuh dalam bacaan JLPT N4 untuk menangkap titik balik argumen atau kegigihan tokoh.',
   lead:'Begitu matamu melihat kata **それでも** di sebuah paragraf bacaan, bersiaplah—kalimat setelahnya hampir selalu berisi **inti sikap atau keputusan akhir penulis**!',
   sentence:{
    label:'Kalimat · Keteguhan menghadapi kegagalan',
    ja:'何度[なんど]も失敗[しっぱい]しました。==それでも==、あきらめずに続[つづ]けました。',
    translation:'Saya gagal berkali-kali. Meskipun begitu, saya tetap melanjutkan tanpa menyerah.',
    note:'Kalimat 1 berakhir dengan titik (。), lalu それでも membuka kalimat 2 yang membalik ekspektasi.',
   },
   dialogue:{
    label:'Percakapan · Menimpali kekhawatiran teman',
    turns:[
     {speaker:'A',ja:'その店[みせ]、駅[えき]から二十分[にじゅっぷん]も歩[ある]くんだよ。遠[とお]くない？',translation:'Kedai itu jalannya sampai 20 menit dari stasiun lho. Nggak kejauhan?'},
     {speaker:'B',ja:'==それでも==行[い]く価値[かち]があるよ！焼[や]きたてのパンが本当[ほんとう]においしいんだ。',translation:'Meskipun begitu tetap layak didatangi kok! Roti yang baru keluar ovennya benar-benar enak.'},
    ],
    note:'それでも juga sangat alami memulai giliran bicara untuk menanggapi alasan lawan bicara.',
   },
   reading:{
    label:'Bacaan singkat · Pengalaman pertama tinggal di luar negeri',
    ja:'日本[にほん]に来[き]たばかりのころは、言葉[ことば]がうまく通[つう]じなくて寂[さび]しい日[ひ]もありました。==それでも==、近所[きんじょ]の人[ひと]に挨拶[あいさつ]を続[つづ]けたり、地域[ちいき]の行事[ぎょうじ]に参加[さんか]したりしました。そのおかげで、今[いま]はたくさん友達[ともだち]ができました。',
    translation:'Saat baru tiba di Jepang, ada hari-hari sepi karena bahasa belum lancar tersampaikan. Meskipun begitu, saya terus menyapa tetangga dan ikut acara lingkungan. Berkat itu, sekarang saya punya banyak teman.',
    note:'それでも menandai titik balik dari kesulitan ke aksi gigih tokoh.',
   },
   comparison:{
    heading:'Perbandingan · それでも vs 〜ても vs それで',
    columns:[
     {label:'それでも (Awal kalimat)',tone:'mint'},
     {label:'〜ても (Tengah kalimat)',tone:'sky'},
     {label:'それで (Akibat searah)',tone:'sand'},
    ],
    rows:[
     {aspect:'Posisi',cells:['**Awal kalimat 2** sesudah `。`','**Menghubungkan 2 klausa** dalam 1 kalimat','**Awal kalimat 2** sesudah `。`']},
     {aspect:'Arah logika',cells:['**Melawan** kalimat 1','**Melawan** klausa 1','**Selaras** dengan kalimat 1']},
     {aspect:'Contoh',ja:true,cells:['雨[あめ]だ。==それでも==行[い]く。','雨[あめ]==でも==行[い]く。','雨[あめ]だ。==それで==やめた。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan selipkan それでも di tengah satu kalimat tanpa titik',
     wrong:'テストは難[むずか]しかったそれでも合格[ごうかく]しました。',
     right:'テストは難[むずか]しかったです。==それでも==、合格[ごうかく]しました。',
     reason:'それでも adalah penghubung antar-kalimat—akhiri kalimat 1 dengan titik (`。`), baru mulai dengan **それでも** (atau pakai `難[むずか]しかったですが` dalam 1 kalimat).',
    },
    {
     kind:'boundary',
     badge:'Tertukar それでも (meski begitu) vs それで (karena itu)',
     wrong:'朝[あさ]から熱[ねつ]がありました。それでも会社[かいしゃ]を休[やす]みました。',
     right:'朝[あさ]から熱[ねつ]がありました。==それで==会社[かいしゃ]を休[やす]みました。',
     reason:'Demam lalu izin tidak masuk kerja adalah akibat wajar searah—pakai **それで / だから**! (`それでも` baru cocok jika meski demam, ia malah **tetap masuk kerja**.)',
    },
   ],
  },
  writing:{
   heading:'Tulis sepasang kalimat (Kalimat 1 hambatan + それでも + Kalimat 2 tekad) dari pengalamanmu!',
   prompt:'Tulis 2 kalimat terpisah titik: kalimat pertama menyebut tantangan/hambatan, lalu kalimat kedua diawali それでも.',
   starter:'（kalimat hambatan）。==それでも==、（keputusan / hasil yang tetap bertahan）。',
   aids:[
    {ja:'大変[たいへん]でした。',meaning:'berat / melelahkan.'},
    {ja:'雨[あめ]が降[ふ]っていました。',meaning:'sedang turun hujan.'},
    {ja:'それでも、',meaning:'meskipun begitu,'},
    {ja:'あきらめませんでした',meaning:'tidak menyerah'},
    {ja:'続[つづ]けました',meaning:'tetap melanjutkan'},
   ],
   placeholder:'Tulis dua kalimatmu dengan それでも di sini…',
   rubric:[
    'Menempatkan それでも di awal kalimat baru setelah tanda titik (。).',
    'Kalimat kedua benar-benar membalik ekspektasi hambatan di kalimat pertama.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Posisi',value:'Kalimat 1 。 + ==それでも==、 + Kalimat 2',isJa:true},
    {key:'Arti',value:'“Meskipun begitu / Walau demikian”'},
    {key:'Beda それで',value:'それで = karena itu (searah) · ==それでも== = meski begitu'},
    {key:'Dalam 1 kalimat',value:'Pakai 〜ても / 〜が / 〜のに'},
   ],
   exceptionTitle:'Cek satu huruf も!',
   exceptionBody:'**それで** = akibat wajar searah. **それでも** = hasil tetap bertahan melawan hambatan. Selalu mulai kalimat baru setelah `。`!',
   reminder:{ja:'道[みち]はとても遠[とお]いです。==それでも==、歩[ある]いて行[い]きます。',translation:'Jalannya sangat jauh. Meskipun begitu, saya tetap pergi jalan kaki.'},
   relatedTitle:'Keluarga penghubung wacana',
   related:[
    {ja:'それで',meaning:'karena itu / lalu'},
    {ja:'〜ても',meaning:'meskipun (1 kalimat)'},
    {ja:'しかし / でも',meaning:'tetapi / namun'},
   ],
  },
  practiceLead:'Letakkan それでも di awal kalimat baru setelah titik untuk membalik ekspektasi, dan bedakan tajam dari penghubung sebab-akibat それで.',
 },
};
