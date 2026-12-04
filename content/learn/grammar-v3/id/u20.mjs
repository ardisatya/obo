export default {
 G127:{
  id:'G127',
  strandLabel:'Percakapan Santai · Kalimat Tanya Bentuk Biasa',
  meaning:{
   heading:'Bertanya dalam percakapan santai kepada teman dengan intonasi naik (tanpa か dan tanpa だ).',
   lead:'Saat mengobrol akrab bersama teman sebaya atau keluarga, bentuk **～ますか / ～ですか** terasa terlalu kaku. Cukup gunakan **bentuk biasa** lalu **naikkan intonasi di ujungnya**—dan yang terpenting: **jangan pakai か**, dan **buang だ** pada nomina maupun kata sifat な!',
   beforeAfter:{
    beforeLabel:'Pertanyaan sopan (～ますか)',
    beforeText:'明日[あした]、学校[がっこう]へ行[い]きますか。',
    beforeIsJapanese:true,
    beforeSub:'Apakah besok kamu pergi ke sekolah? (Sopan)',
    afterLabel:'Pertanyaan santai (bentuk biasa + intonasi naik)',
    afterJa:'明日[あした]、学校[がっこう]==行[い]く？==',
    afterSub:'Besok berangkat sekolah nggak? (Akrab)',
   },
   breakdownTitle:'Bedah aturan · bentuk biasa + ？（tanpa か, dan buang だ pada N / な-adj）',
   tokens:[
    {ja:'食[た]べる==？==',role:'Verba (bentuk biasa)',literal:'mau makan?',focus:true},
    {ja:'おいしい==？==',role:'Sifat い',literal:'enak nggak?',focus:true},
    {ja:'暇[ひま]==？== / 雨[あめ]==？==',role:'Sifat な / Nomina (buang だ!)',literal:'senggang? / hujan?',focus:true},
   ],
  },
  formation:{
   heading:'Naikkan intonasi di akhir bentuk biasa—dan buang だ (bukan 暇[ひま]だ？)!',
   lead:'Kenapa **か** tidak dipakai di pertanyaan santai? Karena menambahkan **か** pada bentuk biasa (**行[い]くか？**) sering terdengar kasar atau maskulin seperti menginterogasi! Kalau ingin terdengar lembut/hangat, kamu boleh menambahkan **の？** di ujung (**明日[あした]行[い]くの？** = “Besok kamu jadi pergi?”).',
   chainTitle:'Sopan → Pertanyaan santai ke teman',
   chainKind:'transform',
   steps:[
    {form:'V ますか',label:'行[い]きますか → ==行[い]く？=='},
    {form:'い-adj ですか',label:'暑[あつ]いですか → ==暑[あつ]い？=='},
    {form:'N / な-adj ですか',label:'学生[がくせい]ですか → ==学生[がくせい]？== (tanpa だ!)',focus:true},
   ],
   tables:[
    {
     heading:'Mengubah keempat jenis pertanyaan sopan ke bentuk santai',
     headers:['Jenis kata','Sopan','Santai (intonasi naik ↗)'],
     rows:[
      {cells:['Verba','コーヒー飲[の]みますか。','コーヒー==飲[の]む？=='],jaCols:[1,2]},
      {cells:['Verba lampau','もう食[た]べましたか。','もう==食[た]べた？=='],jaCols:[1,2]},
      {cells:['Sifat い','その本[ほん]、面白[おもしろ]いですか。','その本[ほん]、==面白[おもしろ]い？=='],jaCols:[1,2]},
      {cells:['Sifat な / Nomina','明日[あした]、暇[ひま]ですか。','明日[あした]、==暇[ひま]？== (tanpa だ!)'],jaCols:[1,2],badge:{text:'Buang だ!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'今日[きょう]、一緒[いっしょ]にランチ==食[た]べる？==',translation:'Hari ini makan siang bareng yuk?'},
    {speaker:'B',ja:'うん、==食[た]べる！==何[なに]にする？',translation:'Yuk! Mau makan apa?'},
   ],
  },
  examples:{
   heading:'Begitu paham polanya, dialog anime, drama, dan chat teman Jepang langsung terasa akrab.',
   lead:'Di pertanyaan santai, partikel seperti **は, を, へ** pun sering ikut terserap secara alami (**もうご飯[はん]食[た]べた？** = “Udah makan?”) dan jawaban “ya/tidak” berubah menjadi **うん** (“iya”) dan **ううん** (“enggak”).',
   sentence:{
    label:'Kalimat · Bertanya santai ke teman dekat',
    ja:'今週末[こんしゅうまつ]、どこかへ==行[い]く？==',
    translation:'Akhir pekan ini mau pergi ke mana-mana nggak?',
    note:'Cukup ubah 行[い]きますか menjadi 行[い]く dengan intonasi naik di ujung.',
   },
   dialogue:{
    label:'Percakapan · Obrolan singkat di kamar asrama',
    turns:[
     {speaker:'A',ja:'ねえ、明日[あした]って==暇[ひま]？==映画[えいが]==見[み]に行[い]かない？==',translation:'Eh, besok senggang nggak? Mau nonton film bareng?'},
     {speaker:'B',ja:'うん、==暇[ひま]だよ！==何時[なんじ]に会[あ]う？',translation:'Iya, senggang kok! Ketemuan jam berapa?'},
    ],
    note:'Perhatikan: saat BERTANYA buang だ (**暇[ひま]？**), saat MENJAWAB santai boleh memakai だよ (**暇[ひま]だよ**)!',
   },
   reading:{
    label:'Bacaan singkat · Chat pesan singkat antar teman',
    ja:'リナ：「もう駅[えき]に==着[つ]いた？==」\nアリ：「うん、さっき==着[つ]いたよ！==今[いま]、北口[きたぐち]にいる。」\nリナ：「わかった、すぐ行[い]くね！コーヒー==買[か]っていく？==」',
    translation:'Rina: “Sudah sampai stasiun?”\nAri: “Iya, barusan sampai! Sekarang aku di pintu utara.”\nRina: “Oke, aku langsung ke sana ya! Mau dibelikan kopi sekalian?”',
    note:'Chat sehari-hari sesama teman hampir 100% memakai kalimat tanya bentuk biasa tanpa か.',
   },
   comparison:{
    heading:'Pertanyaan santai (ke teman) vs Pertanyaan sopan (ke guru / orang baru)',
    leftLabel:'Santai (Bentuk biasa ↗)',
    rightLabel:'Sopan (～ますか / ～ですか)',
    rows:[
     {aspect:'Penanda tanya',left:'**Intonasi naik (？)**, tanpa か',right:'Akhiran **か** (atau intonasi sopan)'},
     {aspect:'Nomina / sifat な',left:'**Buang だ** (学生[がくせい]？ / 暇[ひま]？)',right:'Pakai **ですか** (学生[がくせい]ですか)'},
     {aspect:'Lawan bicara',left:'Teman dekat, keluarga, adik kelas',right:'Guru, atasan, staf toko, orang baru kenal'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Buang だ saat bertanya dengan nomina / sifat な',
     wrong:'明日[あした]は雨[あめ]だ？',
     right:'明日[あした]は==雨[あめ]？==',
     reason:'Dalam pertanyaan santai, nomina dan kata sifat な **tidak memakai だ**—langsung naikkan intonasi (**雨[あめ]？**, **元気[げんき]？**).',
    },
    {
     kind:'boundary',
     badge:'Hindari か pada pertanyaan biasa ke teman',
     wrong:'明日[あした]、行[い]くか？',
     right:'明日[あした]、==行[い]く？==',
     reason:'Bentuk biasa + か terdengar kasar atau terlalu tegas; sesama teman cukup **行[い]く？** (atau **行[い]くの？**).',
    },
   ],
  },
  writing:{
   heading:'Coba ubah dua pertanyaan sopan menjadi gaya santai untuk temanmu.',
   prompt:'Tulis 2 pertanyaan santai bentuk biasa (satu dengan kata kerja/sifat い, satu dengan nomina/sifat な tanpa だ).',
   aids:[
    {ja:'もう食[た]べた？',meaning:'sudah makan?'},
    {ja:'明日[あした]、暇[ひま]？',meaning:'besok senggang?'},
    {ja:'おいしい？',meaning:'enak nggak?'},
    {ja:'うん / ううん',meaning:'iya / enggak'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan bentuk biasa dengan tanda tanya (tanpa か).',
    'Membuang だ pada pertanyaan nomina atau kata sifat な.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba / い-adj',value:'Bentuk biasa + ==？== (行[い]==く？== · 暑[あつ]==い？==)',isJa:true},
    {key:'Nomina / な-adj',value:'Tanpa だ + ==？== (雨[あめ]==？== · 暇[ひま]==？==)',isJa:true},
    {key:'Lebih lembut',value:'Bentuk biasa + ==の？== (行[い]く==の？==)',isJa:true},
    {key:'Jawab santai',value:'==うん== (iya) / ==ううん== (enggak)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Di pertanyaan santai, **buang だ** pada nomina/な (**暇[ひま]？**), **jangan pakai か**, dan tetap gunakan **です/ます** kepada orang yang baru dikenal atau lebih tua.',
   reminder:{ja:'明日[あした]、一緒[いっしょ]に==行[い]く？==',translation:'Besok ikut pergi bareng nggak?'},
   relatedTitle:'Pola gaya bicara lainnya',
   related:[
    {ja:'普通形[ふつうけい]',meaning:'bentuk biasa (verba, sifat, nomina)'},
    {ja:'〜でしょう',meaning:'konfirmasi lembut (“… kan?”)'},
    {ja:'〜ませんか',meaning:'ajakan sopan'},
   ],
  },
  practiceLead:'Ubah kalimat tanya ke bentuk biasa tanpa か, buang だ untuk nomina/sifat な, dan sesuaikan dengan lawan bicaranya.',
 },

 G128:{
  id:'G128',
  strandLabel:'Derajat Negatif · Tidak Terlalu (あまり〜ない)',
  meaning:{
   heading:'Menyatakan “tidak terlalu / tidak begitu sering” dengan あまり + Bentuk Negatif.',
   lead:'Dalam bahasa Jepang, menyangkal sesuatu secara terlalu keras kadang terasa kaku. Tambahkan **あまり** sebelum predikat **negatif** untuk melembutkannya jadi **“tidak terlalu …”** atau **“jarang …”**—misalnya **あまり辛[から]くないです** (“tidak terlalu pedas”)!',
   beforeAfter:{
    beforeLabel:'Negatif biasa (tegas)',
    beforeText:'テレビを見[み]ません。',
    beforeIsJapanese:true,
    beforeSub:'Saya tidak menonton TV.',
    afterLabel:'Dilunakkan dengan あまり〜ない',
    afterJa:'==あまり==テレビを==見[み]ません==。',
    afterSub:'Saya tidak terlalu sering menonton TV.',
   },
   breakdownTitle:'Bedah pasangan wajib · あまり selalu mengunci predikat NEGATIF',
   tokens:[
    {ja:'この映画[えいが]は',role:'Topik',literal:'film ini'},
    {ja:'==あまり==',role:'“Tidak terlalu”',literal:'tidak begitu',focus:true},
    {ja:'==面白[おもしろ]くなかったです==',role:'Predikat NEGATIF (wajib!)',literal:'tidak menarik',focus:true},
   ],
  },
  formation:{
   heading:'Pasangkan あまり dengan predikat bentuk negatif.',
   lead:'Aturan paling penting di ujian N5: **あまり** (di percakapan lisan sering dibaca **あんまり**) **WAJIB berpasangan dengan bentuk negatif** di ujung kalimat! Tidak pernah あまり好[す]きです atau あまり行[い]きます!',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'==あまり==',label:'Tidak terlalu / jarang',focus:true},
    {form:'Kata kerja / Sifat (NEGATIF)',label:'〜ません / 〜くない / 〜じゃない',focus:true},
   ],
   workedParts:['日本[にほん]の冬[ふゆ]は==あまり==','==寒[さむ]くないです==。'],
   workedTranslation:'Musim dingin di sini tidak terlalu dingin.',
   tables:[
    {
     heading:'あまり + negatif pada kata kerja, sifat い, dan sifat な',
     headers:['Jenis predikat','Contoh kalimat','Arti'],
     rows:[
      {cells:['Kata kerja','コーヒーは==あまり飲[の]みません==。','Saya jarang minum kopi.'],jaCols:[1]},
      {cells:['Sifat い','この店[みせ]は==あまり高[たか]くないです==。','Toko ini tidak terlalu mahal.'],jaCols:[1],badge:{text:'Halus',tone:'mint'}},
      {cells:['Sifat な','スポーツは==あまり好[す]きじゃありません==。','Saya tidak terlalu suka olahraga.'],jaCols:[1]},
      {cells:['Lampau negatif','昨日[きのう]は==あまり寝[ね]ませんでした==。','Kemarin saya tidak terlalu banyak tidur.'],jaCols:[1],badge:{text:'Lampau',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'よく料理[りょうり]をしますか。',translation:'Apakah kamu sering memasak?'},
    {speaker:'B',ja:'いいえ、==あまりしません==。ときどき作[つく]るだけです。',translation:'Enggak, tidak terlalu sering. Cuma sesekali saja.'},
   ],
  },
  examples:{
   heading:'Ungkapan sopan andalan untuk memberi pendapat jujur tanpa terdengar kasar.',
   lead:'Di budaya Jepang, daripada bilang blak-blakan “Tidak enak!” (**まずいです**), orang jauh lebih memilih bilang **あまり好[す]きじゃありません** (“Saya kurang begitu suka”) atau **あまり口[くち]に合[あ]いません**—lembut dan tetap jujur!',
   sentence:{
    label:'Kalimat · Frekuensi kegiatan',
    ja:'最近[さいきん]、忙[いそが]しいですから、==あまり==映画[えいが]を==見[み]ていません==。',
    translation:'Akhir-akhir ini karena sibuk, saya tidak terlalu sering menonton film.',
    note:'あまり juga cocok dipasangkan dengan bentuk negatif aspek (見[み]ていません).',
   },
   dialogue:{
    label:'Percakapan · Menanyakan kondisi kesehatan',
    turns:[
     {speaker:'A',ja:'今日[きょう]、元気[げんき]がないですね。大丈夫[だいじょうぶ]ですか。',translation:'Hari ini kamu kelihatan kurang semangat ya. Nggak apa-apa?'},
     {speaker:'B',ja:'すみません、昨日[きのう]の夜[よる]、==あまり==よく==寝[ね]られませんでした==。',translation:'Maaf, semalam saya tidak bisa tidur terlalu nyenyak.'},
    ],
    note:'あまり + negatif lampau sangat alami untuk menceritakan hal yang kurang maksimal.',
   },
   reading:{
    label:'Bacaan singkat · Tentang kebiasaan minumanku',
    ja:'私[わたし]はお茶[ちゃ]が好[す]きですが、甘[あま]いジュースは==あまり飲[の]みません==。コーヒーも夜[よる]は==あまり飲[の]まない==ようにしています。体[からだ]にいいですから、水[みず]をたくさん飲[の]みます。',
    translation:'Saya suka teh, tapi tidak terlalu sering minum jus manis. Kopi juga di malam hari saya usahakan tidak terlalu banyak minum. Karena baik untuk tubuh, saya banyak minum air putih.',
    note:'Perhatikan partikel objek sering berubah ke は (ジュースは) saat dipasangkan dengan あまり〜ません.',
   },
   comparison:{
    heading:'あまり〜ない (“tidak terlalu”) vs 全然[ぜんぜん]〜ない (“sama sekali tidak”)',
    leftLabel:'あまり + Negatif',
    rightLabel:'全然[ぜんぜん] + Negatif',
    rows:[
     {aspect:'Skala (0%–100%)',left:'Sekitar **10%–30%** (“tidak banyak / jarang”)',right:'**0% mutlak** (“sama sekali tidak”)'},
     {aspect:'Nada',left:'**Lembut & sopan**',right:'**Tegas & kuat**'},
     {aspect:'Contoh',left:'==あまり==分[わ]かり==ません==。',right:'==全然[ぜんぜん]==分[わ]かり==ません==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'あまり wajib diikuti bentuk NEGATIF!',
     wrong:'昨日[きのう]はあまり疲[つか]れました。',
     right:'昨日[きのう]は==あまり疲[つか]れませんでした==。',
     reason:'Dalam arti “tidak terlalu”, **あまり** tidak pernah berpasangan dengan bentuk positif—selalu tutup dengan **bentuk negatif**!',
    },
    {
     kind:'error',
     badge:'Sifat い negatif adalah くない, bukan じゃありません',
     wrong:'あまり辛[から]いじゃありません。',
     right:'==あまり辛[から]くないです==。',
     reason:'Ingat aturan kata sifat い: 辛[から]い → **辛[から]くないです** (bukan 辛[から]いじゃありません).',
    },
   ],
  },
  writing:{
   heading:'Coba tulis dua hal yang tidak terlalu sering atau tidak terlalu kamu sukai.',
   prompt:'Tulis 2 kalimat memakai あまり + bentuk negatif (satu dengan kata kerja dan satu dengan kata sifat).',
   aids:[
    {ja:'あまり〜ません',meaning:'tidak terlalu sering …'},
    {ja:'あまり〜くないです',meaning:'tidak terlalu … (sifat い)'},
    {ja:'あまり好[す]きじゃありません',meaning:'tidak terlalu suka'},
    {ja:'最近[さいきん]、',meaning:'akhir-akhir ini,'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Memasangkan あまり dengan bentuk negatif yang tepat di akhir kalimat.',
    'Mengkonjugasikan negatif kata kerja / sifat い / sifat な dengan benar.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Dengan verba',value:'==あまり== + V ません / ない',isJa:true},
    {key:'Dengan sifat い',value:'==あまり== + い-adj くないです',isJa:true},
    {key:'Dengan sifat な',value:'==あまり== + な-adj じゃありません',isJa:true},
    {key:'Skala makna',value:'“Tidak terlalu / jarang” (lembut)'},
   ],
   exceptionTitle:'Pasangan wajib',
   exceptionBody:'**あまり** selalu mengunci **predikat negatif** di belakangnya—jangan pernah memasangkannya dengan bentuk positif!',
   reminder:{ja:'このカレーは==あまり辛[から]くないです==。',translation:'Kari ini tidak terlalu pedas.'},
   relatedTitle:'Pasangan skala negatif',
   related:[
    {ja:'全然[ぜんぜん]〜ない',meaning:'sama sekali tidak (0%)'},
    {ja:'何[なに]も〜ない',meaning:'tidak apa-apa sama sekali'},
    {ja:'ときどき / よく',meaning:'kadang-kadang / sering (positif)'},
   ],
  },
  practiceLead:'Pastikan setiap kalimat dengan あまり ditutup oleh bentuk negatif yang benar (ません / くない / じゃありません).',
 },

 G129:{
  id:'G129',
  strandLabel:'Derajat Negatif · Sama Sekali Tidak (全然[ぜんぜん]〜ない)',
  meaning:{
   heading:'Menekankan penyangkalan total 0% (“sama sekali tidak …”) dengan 全然[ぜんぜん] + Bentuk Negatif.',
   lead:'Kalau **あまり〜ない** masih menyisakan sedikit (“tidak terlalu”), maka **全然[ぜんぜん] + Bentuk Negatif** menutup rapat hingga **nol persen** (“sama sekali tidak mengerti”, “sama sekali tidak mahal”, “sama sekali tidak apa-apa”)!',
   beforeAfter:{
    beforeLabel:'Penolakan lembut (あまり〜ない)',
    beforeText:'英語[えいご]はあまり分[わ]かりません。',
    beforeIsJapanese:true,
    beforeSub:'Saya tidak terlalu mengerti bahasa Inggris. (Sedikit paham)',
    afterLabel:'Penegasan total 0% (全然[ぜんぜん]〜ない)',
    afterJa:'英語[えいご]は==全然[ぜんぜん]==分[わ]かり==ません==。',
    afterSub:'Saya sama sekali tidak mengerti bahasa Inggris.',
   },
   breakdownTitle:'Bedah kalimat · 全然[ぜんぜん] + predikat NEGATIF (0% total)',
   tokens:[
    {ja:'時間[じかん]が',role:'Subjek',literal:'waktu'},
    {ja:'==全然[ぜんぜん]==',role:'“Sama sekali”',literal:'sama sekali',focus:true},
    {ja:'==ありません==',role:'Negatif wajib',literal:'tidak ada',focus:true},
   ],
  },
  formation:{
   heading:'Pasangkan 全然[ぜんぜん] dengan predikat bentuk negatif.',
   lead:'Sama seperti あまり, dalam bahasa Jepang baku dan ujian JLPT N5, **全然[ぜんぜん]** **WAJIB berpasangan dengan bentuk negatif**! (Walaupun di obrolan anak muda modern kadang terdengar 全然[ぜんぜん]大丈夫[だいじょうぶ], di ujian dan bahasa rapi tetap pegang aturan negatifnya!)',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'==全然[ぜんぜん]==',label:'Sama sekali (0%)',focus:true},
    {form:'Predikat NEGATIF',label:'〜ません / 〜くない / 〜じゃない',focus:true},
   ],
   workedParts:['今日[きょう]は==全然[ぜんぜん]==','==寒[さむ]くないです==。'],
   workedTranslation:'Hari ini sama sekali tidak dingin.',
   tables:[
    {
     heading:'Contoh 全然[ぜんぜん] + negatif pada berbagai jenis kata',
     headers:['Jenis predikat','Contoh kalimat','Arti'],
     rows:[
      {cells:['Kata kerja','漢字[かんじ]が==全然[ぜんぜん]読[よ]めません==。','Saya sama sekali tidak bisa membaca kanjinya.'],jaCols:[1]},
      {cells:['Sifat い','この問題[もんだい]は==全然[ぜんぜん]難[むずか]しくないです==。','Soal ini sama sekali tidak sulit.'],jaCols:[1],badge:{text:'Percaya diri',tone:'mint'}},
      {cells:['Sifat な','あの辺[へん]は==全然[ぜんぜん]静[しず]かじゃありません==。','Sekitar sana sama sekali tidak tenang.'],jaCols:[1]},
      {cells:['Lampau negatif','テストの前[まえ]に==全然[ぜんぜん]勉強[べんきょう]しませんでした==。','Sebelum ujian saya sama sekali tidak belajar.'],jaCols:[1],badge:{text:'Lampau',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'お待[ま]たせしてすみません！',translation:'Maaf sudah membuatmu menunggu!'},
    {speaker:'B',ja:'いいえ、==全然[ぜんぜん]待[ま]っていません==よ。今[いま]着[つ]いたばかりです。',translation:'Enggak kok, saya sama sekali belum lama menunggu. Baru saja sampai.'},
   ],
  },
  examples:{
   heading:'Jelas dan meyakinkan—pas untuk menenangkan orang atau menegaskan sesuatu yang benar-benar nol.',
   lead:'Perhatikan betapa hangatnya **全然[ぜんぜん] + negatif** saat menenangkan orang yang minta maaf: **全然[ぜんぜん]痛[いた]くないですよ** (“Sama sekali nggak sakit kok!”) atau **全然[ぜんぜん]問題[もんだい]ありません** (“Sama sekali tidak ada masalah!”).',
   sentence:{
    label:'Kalimat · Mengungkapkan keheranan cuaca',
    ja:'十二月[じゅうにがつ]なのに、今年[ことし]は==全然[ぜんぜん]==雪[ゆき]が==降[ふ]りません==。',
    translation:'Padahal sudah Desember, tahun ini sama sekali tidak turun salju.',
    note:'Menegaskan bahwa salju belum turun sekali pun.',
   },
   dialogue:{
    label:'Percakapan · Mencoba makanan baru',
    turns:[
     {speaker:'A',ja:'そのタイ料理[りょうり]、辛[から]いですか。',translation:'Masakan Thailand itu pedas nggak?'},
     {speaker:'B',ja:'ううん、==全然[ぜんぜん]辛[から]くない==よ！とてもおいしい。',translation:'Enggak, sama sekali nggak pedas kok! Enak banget.'},
    ],
    note:'全然[ぜんぜん] + 辛[から]くない langsung meyakinkan teman yang tidak tahan pedas.',
   },
   reading:{
    label:'Bacaan singkat · Minggu super sibuk',
    ja:'今週[こんしゅう]は毎日[まいにち]仕事[しごと]がたくさんあって、休[やす]む時間[じかん]が==全然[ぜんぜん]ありませんでした==。テレビも==全然[ぜんぜん]見[み]ませんでした==。明日[あした]はゆっくり休[やす]みたいです。',
    translation:'Minggu ini setiap hari kerjaannya banyak sekali, jadi sama sekali tidak ada waktu istirahat. TV pun sama sekali tidak saya tonton. Besok saya ingin istirahat santai.',
    note:'Kedua kalimat memakai lampau negatif: ありませんでした dan 見[み]ませんでした.',
   },
   comparison:{
    heading:'Skala kata keterangan frekuensi & derajat di N5',
    leftLabel:'Sisi positif',
    rightLabel:'Sisi negatif (wajib 〜ない)',
    rows:[
     {aspect:'100% / 0%',left:'**いつも** (selalu) · **とても** (sangat)',right:'**全然[ぜんぜん]〜ない** (0% · sama sekali tidak)'},
     {aspect:'Tinggi / Rendah',left:'**よく** (sering) · **ときどき** (kadang)',right:'**あまり〜ない** (jarang / tidak terlalu)'},
     {aspect:'Contoh',left:'よく映画[えいが]を見[み]ます。',right:'==全然[ぜんぜん]==映画[えいが]を見[み]==ません==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Di bahasa baku / N5, 全然 wajib diikuti negatif',
     wrong:'この映画[えいが]は全然[ぜんぜん]面白[おもしろ]いです。',
     right:'この映画[えいが]は==全然[ぜんぜん]面白[おもしろ]くないです==。',
     reason:'Dalam tata bahasa standar JLPT N5, **全然[ぜんぜん]** selalu berpasangan dengan **bentuk negatif** (“sama sekali tidak …”).',
    },
    {
     kind:'boundary',
     badge:'Bedakan あまり (sedikit) vs 全然 (0% mutlak)',
     wrong:'全然[ぜんぜん]食[た]べません。少[すこ]しだけ。',
     right:'==あまり==食[た]べ==ません==。少[すこ]しだけ。',
     reason:'Kalau masih makan “sedikit”, tidak boleh memakai 全然[ぜんぜん] (0%)—pakai **あまり〜ません**!',
    },
   ],
  },
  writing:{
   heading:'Coba tulis dua kalimat tegas “sama sekali tidak” dengan 全然[ぜんぜん]〜ない.',
   prompt:'Tulis 2 kalimat memakai 全然[ぜんぜん] + bentuk negatif (satu dengan kata kerja dan satu dengan kata sifat).',
   aids:[
    {ja:'全然[ぜんぜん]分[わ]かりません',meaning:'sama sekali tidak mengerti'},
    {ja:'全然[ぜんぜん]高[たか]くないです',meaning:'sama sekali tidak mahal'},
    {ja:'全然[ぜんぜん]ありません',meaning:'sama sekali tidak ada'},
    {ja:'全然[ぜんぜん]〜ませんでした',meaning:'sama sekali tidak … (lampau)'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Memasangkan 全然[ぜんぜん] dengan bentuk negatif yang tepat.',
    'Menggambarkan tingkat 0% (konsisten tanpa kontradiksi dengan “sedikit”).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba',value:'==全然[ぜんぜん]== + V ません / ない',isJa:true},
    {key:'Sifat い',value:'==全然[ぜんぜん]== + い-adj くないです',isJa:true},
    {key:'Sifat な',value:'==全然[ぜんぜん]== + な-adj じゃありません',isJa:true},
    {key:'Arti',value:'“Sama sekali tidak …” (0% total)'},
   ],
   exceptionTitle:'Aturan baku JLPT',
   exceptionBody:'Di ujian N5 dan bahasa sopan baku, selalu tutup **全然[ぜんぜん]** dengan **predikat negatif**—dan jangan campur dengan “sedikit”!',
   reminder:{ja:'この問題[もんだい]は==全然[ぜんぜん]難[むずか]しくないです==。',translation:'Soal ini sama sekali tidak sulit.'},
   relatedTitle:'Pasangan skala negatif',
   related:[
    {ja:'あまり〜ない',meaning:'tidak terlalu / jarang'},
    {ja:'何[なに]も〜ない',meaning:'tidak apa-apa'},
    {ja:'だれも〜ない',meaning:'tidak ada siapa pun'},
   ],
  },
  practiceLead:'Pasangkan 全然[ぜんぜん] secara konsisten dengan bentuk negatif untuk menyatakan penyangkalan penuh 0%.',
 },

 G130:{
  id:'G130',
  strandLabel:'Kata Ganti Tak Tentu · Sesuatu & Seseorang',
  meaning:{
   heading:'Menyebut “sesuatu, seseorang, suatu tempat, kapan-kapan” dengan Kata Tanya + か.',
   lead:'Rahasia keren bahasa Jepang: cukup tempelkan **か** di belakang kata tanya yang sudah kamu hafal, dan mereka langsung berubah menjadi kata ganti tak tentu! **何[なに] → 何[なに]か** (sesuatu), **だれ → だれか** (seseorang), **どこ → どこか** (suatu tempat), **いつ → いつか** (suatu hari nanti)!',
   beforeAfter:{
    beforeLabel:'Kata tanya biasa',
    beforeText:'何[なに]を食[た]べますか。',
    beforeIsJapanese:true,
    beforeSub:'Kamu makan apa?',
    afterLabel:'Tambahkan か → “sesuatu” (何[なに]か)',
    afterJa:'==何[なに]か==食[た]べますか。',
    afterSub:'Apakah kamu mau makan sesuatu?',
   },
   breakdownTitle:'Bedah empat serangkai · Kata Tanya + か',
   tokens:[
    {ja:'==何[なに]か==',role:'Benda tak tentu',literal:'sesuatu',focus:true},
    {ja:'==だれか==',role:'Orang tak tentu',literal:'seseorang',focus:true},
    {ja:'==どこか==',role:'Tempat tak tentu',literal:'suatu tempat',focus:true},
    {ja:'==いつか==',role:'Waktu tak tentu',literal:'suatu hari / kapan-kapan',focus:true},
   ],
  },
  formation:{
   heading:'Kata Tanya + か — dan ingat, を serta が boleh langsung dihilangkan di belakangnya!',
   lead:'Aturan partikel paling praktis: setelah **何[なに]か, だれか, どこか**, partikel **を** dan **が** biasanya **tidak ditulis** (**何[なに]か飲[の]みませんか** = “Mau minum sesuatu?”; **だれかいますか** = “Ada orang nggak?”). Sementara partikel arah/lokasi seperti **に, へ, で** tetap boleh dipasang (**どこかへ行[い]きたいです**)!',
   chainTitle:'Kata tanya → Kata ganti tak tentu (+ か)',
   chainKind:'transform',
   steps:[
    {form:'何[なに]・だれ',label:'Apa? / Siapa?'},
    {form:'どこ・いつ',label:'Di mana? / Kapan?'},
    {form:'==何[なに]か・だれか・どこか・いつか==',label:'Sesuatu / seseorang / suatu tempat / suatu saat',focus:true},
   ],
   tables:[
    {
     heading:'Empat kata ganti + か dalam kalimat sehari-hari',
     headers:['Kata','Contoh kalimat','Arti'],
     rows:[
      {cells:['==何[なに]か==','==何[なに]か==冷[つめ]たいものを飲[の]みたいです。','Saya ingin minum sesuatu yang dingin.'],jaCols:[0,1],badge:{text:'Tanpa を',tone:'mint'}},
      {cells:['==だれか==','部屋[へや]に==だれか==いますか。','Apakah ada seseorang di dalam kamar?'],jaCols:[0,1]},
      {cells:['==どこか==','週末[しゅうまつ]、==どこか==へ行[い]きましたか。','Akhir pekan kemarin kamu pergi ke suatu tempat?'],jaCols:[0,1]},
      {cells:['==いつか==','==いつか==日本[にほん]に住[す]みたいです。','Suatu hari nanti saya ingin tinggal di Jepang.'],jaCols:[0,1],badge:{text:'Impian',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'おなかがすきましたね。==何[なに]か==食[た]べましょうか。',translation:'Sudah lapar ya. Mau makan sesuatu?'},
    {speaker:'B',ja:'いいですね！駅[えき]の近[ちか]くで==どこか==いい店[みせ]を探[さが]しましょう。',translation:'Setuju! Ayo cari suatu tempat makan yang enak dekat stasiun.'},
   ],
  },
  examples:{
   heading:'Sangat natural untuk menawarkan bantuan, mengajak jalan, dan mengetuk pintu.',
   lead:'Perhatikan juga pola super berguna **何[なに]か + Kata Sifat + もの** (“sesuatu yang …”): **何[なに]か甘[あま]いもの** (“sesuatu yang manis”), **何[なに]か温[あたた]かいもの** (“sesuatu yang hangat”)!',
   sentence:{
    label:'Kalimat · Bertanya apakah ada orang di dalam',
    ja:'すみません、==だれか==いますか。',
    translation:'Permisi, apakah ada orang di sini?',
    note:'だれか langsung diikuti いますか tanpa partikel が.',
   },
   dialogue:{
    label:'Percakapan · Mengobrol tentang rencana libur panjang',
    turns:[
     {speaker:'A',ja:'夏休[なつやす]みに==どこか==行[い]きますか。',translation:'Libur musim panas nanti kamu pergi ke mana-mana?'},
     {speaker:'B',ja:'はい、海[うみ]か山[やま]、==どこか==涼[すず]しい所[ところ]へ行[い]きたいです。',translation:'Ya, pantai atau gunung—saya ingin pergi ke suatu tempat yang sejuk.'},
    ],
    note:'どこか + sifat + 所[ところ] (“suatu tempat yang …”) sangat enak dipakai saat bercerita rencana.',
   },
   reading:{
    label:'Bacaan singkat · Menyambut tamu di rumah',
    ja:'いらっしゃいませ！==何[なに]か==お飲[の]み物[もの]を入[い]れましょうか。おなかがすいていたら、==何[なに]か==軽[かる]いものを作[つく]りますよ。あ、==だれか==もうすぐ来[く]るかもしれません。',
    translation:'Selamat datang! Mau saya buatkan minuman sesuatu? Kalau lapar, saya buatkan sesuatu yang ringan ya. Oh, mungkin sebentar lagi ada seseorang yang akan datang.',
    note:'何[なに]か dan だれか membuat kalimat terdengar lembut, terbuka, dan tidak memaksa.',
   },
   comparison:{
    heading:'Kata Tanya + か (sesuatu / seseorang) vs Kata Tanya + も + Negatif (tidak ada apa pun)',
    leftLabel:'Kata Tanya + か (Positif / Tanya)',
    rightLabel:'Kata Tanya + も + Negatif',
    rows:[
     {aspect:'Arti',left:'**Sesuatu / seseorang / suatu tempat**',right:'**Tidak apa-apa / tidak siapa-siapa / tidak ke mana-mana**'},
     {aspect:'Predikat',left:'**Positif atau pertanyaan**',right:'**Wajib NEGATIF**'},
     {aspect:'Contoh',left:'==何[なに]か==食[た]べましたか。',right:'いいえ、==何[なに]も==食[た]べませんでした。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Tidak perlu を / が setelah 何か・だれか',
     wrong:'何[なに]かを飲[の]みたいですか。',
     right:'==何[なに]か==飲[の]みたいですか。',
     reason:'Dalam bahasa Jepang alami, **を** dan **が** dihilangkan langsung setelah **何[なに]か / だれか** (**何[なに]か飲[の]みたい**).',
    },
    {
     kind:'boundary',
     badge:'Untuk menjawab “tidak ada apa-apa”, ganti か → も',
     wrong:'いいえ、何[なに]か食[た]べませんでした。',
     right:'いいえ、==何[なに]も==食[た]べませんでした。',
     reason:'Menjawab negatif “tidak makan apa pun” harus mengubah **何[なに]か** menjadi **何[なに]も**!',
    },
   ],
  },
  writing:{
   heading:'Coba tulis dua kalimat memakai 何[なに]か, だれか, どこか, atau いつか.',
   prompt:'Tulis 2 kalimat memakai kata tanya + か (misalnya menawarkan sesuatu atau menyebut rencana liburan).',
   aids:[
    {ja:'何[なに]か〜ませんか',meaning:'mau … sesuatu?'},
    {ja:'だれかいますか',meaning:'apakah ada seseorang?'},
    {ja:'どこかへ行[い]きたい',meaning:'ingin pergi ke suatu tempat'},
    {ja:'いつか',meaning:'suatu hari nanti'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Memakai 何[なに]か / だれか / どこか / いつか pada konteks positif atau pertanyaan.',
    'Tidak menyisipkan を atau が secara kaku sesudah 何[なに]か / だれか.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sesuatu',value:'==何[なに]か== (何[なに]か飲[の]みますか)',isJa:true},
    {key:'Seseorang',value:'==だれか== (だれかいますか)',isJa:true},
    {key:'Suatu tempat',value:'==どこか== (どこかへ行[い]きますか)',isJa:true},
    {key:'Suatu saat',value:'==いつか== (いつか日本[にほん]へ行[い]きたい)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Hilangkan **を / が** sesudah **何[なに]か / だれか**, dan saat menjawab negatif (“tidak apa-apa / tak seorang pun”) ganti **か → も** (**何[なに]も / だれも**)!',
   reminder:{ja:'おなかがすきましたね。==何[なに]か==食[た]べませんか。',translation:'Sudah lapar ya. Mau makan sesuatu?'},
   relatedTitle:'Pasangan tak tentu',
   related:[
    {ja:'何[なに]も / だれも + Negatif',meaning:'tidak apa-apa / tak seorang pun'},
    {ja:'どこへも + Negatif',meaning:'tidak ke mana-mana'},
    {ja:'V たいです',meaning:'ingin melakukan V'},
   ],
  },
  practiceLead:'Tambahkan か pada kata tanya (何[なに]か, だれか, どこか, いつか) untuk makna tak tentu positif/tanya tanpa を/が.',
 },

 G131:{
  id:'G131',
  strandLabel:'Negatif Total · Tidak Apa Pun & Tak Seorang Pun',
  meaning:{
   heading:'Menyatakan “tidak ada apa pun / tak seorang pun / tidak ke mana-mana” dengan Kata Tanya + も + Negatif.',
   lead:'Pasangan negatif dari G130! Ganti **か** menjadi **も** lalu tutup kalimat dengan **bentuk negatif**: **何[なに]も〜ない** (tidak apa-apa), **だれも〜ない** (tak seorang pun), **どこへも / どこにも〜ない** (tidak ke mana-mana / di mana pun)!',
   beforeAfter:{
    beforeLabel:'Bertanya dengan Kata Tanya + か',
    beforeText:'週末[しゅうまつ]、何[なに]かしましたか。',
    beforeIsJapanese:true,
    beforeSub:'Akhir pekan kemarin kamu ngapain saja?',
    afterLabel:'Menjawab “tidak apa-apa” (何[なに]も + Negatif)',
    afterJa:'いいえ、==何[なに]も==し==ませんでした==。',
    afterSub:'Enggak, saya tidak melakukan apa-apa.',
   },
   breakdownTitle:'Bedah aturan · Kata Tanya + (に/へ) + も + Predikat NEGATIF',
   tokens:[
    {ja:'==何[なに]も==',role:'“Tidak apa-apa” (tanpa を/が)',literal:'apa pun (tidak)',focus:true},
    {ja:'==だれも==',role:'“Tak seorang pun” (tanpa が/を)',literal:'siapa pun (tidak)',focus:true},
    {ja:'==どこへも / どこにも==',role:'“Tidak ke mana-mana” (に/へ dulu!)',literal:'ke mana pun (tidak)',focus:true},
   ],
  },
  formation:{
   heading:'Bentuk kata tanya + も selalu diikuti predikat negatif.',
   lead:'Perhatikan urutan partikel pada **どこ** (sering keluar di JLPT N5!): **どこ + に + も** (**どこにもありません** = tidak ada di mana pun) dan **どこ + へ + も** (**どこへも行[い]きませんでした** = tidak pergi ke mana-mana)—partikel **に / へ** selalu berada **di depan も**!',
   chainTitle:'Kata tanya + (に/へ) + も + Negatif',
   chainKind:'formula',
   steps:[
    {form:'==何[なに]も== / ==だれも== / ==どこ(へ/に)も==',label:'Kata ganti negatif total',focus:true},
    {form:'Predikat NEGATIF (wajib!)',label:'〜ません / 〜ませんでした / 〜ない',focus:true},
   ],
   workedParts:['日曜日[にちようび]は==どこへも==','==行[い]きませんでした==。'],
   workedTranslation:'Hari Minggu saya tidak pergi ke mana-mana.',
   tables:[
    {
     heading:'Tiga pola Kata Tanya + も + Negatif wajib kuasai',
     headers:['Kata','Contoh kalimat','Arti'],
     rows:[
      {cells:['==何[なに]も==','冷蔵庫[れいぞうこ]の中[なか]に==何[なに]もありません==。','Di dalam kulkas tidak ada apa-apa.'],jaCols:[0,1],badge:{text:'Tanpa が/を',tone:'mint'}},
      {cells:['==だれも==','教室[きょうしつ]には==だれもいません==でした。','Di ruang kelas tidak ada siapa-siapa.'],jaCols:[0,1]},
      {cells:['==どこへも==','疲[つか]れましたから、==どこへも行[い]きたくないです==。','Karena capek, saya tidak ingin pergi ke mana-mana.'],jaCols:[0,1],badge:{text:'へ sebelum も!',tone:'sand'}},
      {cells:['==どこにも==','かぎは==どこにもありません==でした。','Kuncinya tidak ada di mana pun.'],jaCols:[0,1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'昨日[きのう]、どこかへ行[い]きましたか。',translation:'Kemarin kamu pergi ke suatu tempat?'},
    {speaker:'B',ja:'いいえ、==どこへも行[い]きませんでした==。ずっとうちにいました。',translation:'Enggak, saya tidak pergi ke mana-mana. Di rumah terus.'},
   ],
  },
  examples:{
   heading:'Jawaban alami saat hari libur di rumah saja atau mencari barang yang tak ketemu.',
   lead:'Satu pengecualian bacaan yang berguna: **何[なに]も** dibaca **なにも** (dengan に, bukan なんも di bahasa sopan). Dan **だれも** diucapkan **だれも**!',
   sentence:{
    label:'Kalimat · Mencari ruangan yang kosong',
    ja:'もう七時[しちじ]ですから、オフィスには==だれもいません==。',
    translation:'Karena sudah jam tujuh, di kantor tidak ada siapa-siapa.',
    note:'だれも menggantikan が secara langsung sebelum いません.',
   },
   dialogue:{
    label:'Percakapan · Saat sedang tidak nafsu makan',
    turns:[
     {speaker:'A',ja:'今朝[けさ]、朝[あさ]ごはんを食[た]べましたか。',translation:'Tadi pagi kamu sarapan?'},
     {speaker:'B',ja:'いいえ、時間[じかん]がありませんでしたから、==何[なに]も食[た]べませんでした==。',translation:'Tidak, karena tidak sempat, saya tidak makan apa-apa.'},
    ],
    note:'何[なに]も menggantikan を langsung sebelum 食[た]べませんでした.',
   },
   reading:{
    label:'Bacaan singkat · Minggu santai di rumah',
    ja:'昨日[きのう]は雨[あめ]でしたから、==どこへも行[い]きませんでした==。友達[ともだち]も来[き]ませんでしたから、==だれとも話[はな]しませんでした==。一日中[いちにちじゅう]、==何[なに]もしません==でした。でも、ゆっくり休[やす]めました。',
    translation:'Kemarin hujan, jadi saya tidak pergi ke mana-mana. Teman pun tidak datang, jadi saya tidak mengobrol dengan siapa pun. Seharian saya tidak melakukan apa-apa. Tapi saya bisa beristirahat dengan tenang.',
    note:'Lihat juga だれとも (だれ + と + も = “dengan siapa pun tidak”)—partikel と juga masuk SEBELUM も!',
   },
   comparison:{
    heading:'Urutan partikel dengan も: Hilang (が/を) vs Di depan も (に/へ/と/で)',
    leftLabel:'が・を → Hilang!',
    rightLabel:'に・へ・と → Taruh SEBELUM も!',
    rows:[
     {aspect:'Aturan',left:'Langsung **何[なに]も / だれも**',right:'**どこにも / どこへも / だれとも**'},
     {aspect:'Benar',left:'==何[なに]も==買[か]いませんでした。',right:'==どこへも==行[い]きませんでした。',ja:true},
     {aspect:'Salah',left:'何[なに]をも買[か]いません (×)',right:'どこもへ行[い]きません (×)',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan taruh を atau が bersama 何も・だれも',
     wrong:'何[なに]をも食[た]べませんでした。',
     right:'==何[なに]も==食[た]べませんでした。',
     reason:'も langsung menggantikan partikel **を** dan **が**—cukup tulis **何[なに]も** dan **だれも**!',
    },
    {
     kind:'error',
     badge:'Urutan へ/に harus SEBELUM も',
     wrong:'どこもへ行[い]きませんでした。',
     right:'==どこへも==行[い]きませんでした。',
     reason:'Partikel arah/lokasi (**へ, に, と**) selalu ditempatkan di **depan も** (**どこへも**, **どこにも**, **だれとも**).',
    },
   ],
  },
  writing:{
   heading:'Coba tulis dua kalimat negatif total dengan 何[なに]も, だれも, atau どこへも.',
   prompt:'Tulis 2 kalimat memakai Kata Tanya + も + bentuk negatif tentang hari libur santai atau situasi di rumah.',
   aids:[
    {ja:'何[なに]もしませんでした',meaning:'tidak melakukan apa-apa'},
    {ja:'だれもいません',meaning:'tidak ada siapa-siapa'},
    {ja:'どこへも行[い]きませんでした',meaning:'tidak pergi ke mana-mana'},
    {ja:'どこにもありません',meaning:'tidak ada di mana pun'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menutup kalimat dengan bentuk negatif yang sesuai.',
    'Tidak menyisipkan を/が pada 何[なに]も/だれも, dan menempatkan へ/に/と sebelum も.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Tak apa-apa',value:'==何[なに]も== + Negatif (tanpa を/が!)',isJa:true},
    {key:'Tak seorang pun',value:'==だれも== + Negatif (tanpa が/を!)',isJa:true},
    {key:'Tak ke mana-mana',value:'==どこへも== / ==どこにも== + Negatif',isJa:true},
    {key:'Dengan siapa pun',value:'==だれとも== + Negatif (と sebelum も!)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'**何[なに]も / だれも** langsung menggantikan を & が, sedangkan **へ / に / と** wajib berada **di depan も** (**どこへも**, bukan どこもへ), dan predikatnya **wajib negatif**!',
   reminder:{ja:'昨日[きのう]は==どこへも行[い]きませんでした==。',translation:'Kemarin saya tidak pergi ke mana-mana.'},
   relatedTitle:'Pasangan kata ganti tak tentu',
   related:[
    {ja:'何[なに]か / だれか / どこか',meaning:'sesuatu / seseorang / suatu tempat'},
    {ja:'全然[ぜんぜん]〜ない',meaning:'sama sekali tidak'},
    {ja:'あまり〜ない',meaning:'tidak terlalu'},
   ],
  },
  practiceLead:'Pasangkan 何[なに]も / だれも / どこへも dengan bentuk negatif, hilangkan を/が, dan taruh へ/に/と sebelum も.',
 },

 G132:{
  id:'G132',
  strandLabel:'Penghubung N5→N4 · Memahami Nama (という)',
  meaning:{
   heading:'Memahami dan memperkenalkan nama asing (“tempat/makanan yang bernama …”) dengan A という B.',
   lead:'Selamat! Kamu sudah tiba di materi penutup JLPT N5! Di Jepang kamu akan sering mendengar frasa **“X という Y”** (“Y yang bernama X”)—seperti **「たこ焼[や]き」という料理[りょうり]** (“masakan yang bernama takoyaki”). Pola ini dipakai ketika kamu menyebut nama yang **mungkin belum dikenal lawan bicara**!',
   beforeAfter:{
    beforeLabel:'Langsung menyebut nama (jika lawan bicara belum tahu)',
    beforeText:'「わらび餅[もち]」を食[た]べました。',
    beforeIsJapanese:true,
    beforeSub:'Saya makan “warabimochi”. (Apa itu?)',
    afterLabel:'Perjelas kategorinya dengan A という B',
    afterJa:'「わらび餅[もち]」==という==お菓子[かし]を食[た]べました。',
    afterSub:'Saya makan camilan manis yang bernama “warabimochi”.',
   },
   breakdownTitle:'Bedah frasa · Nama (A) + という (“yang disebut”) + Kategori (B)',
   tokens:[
    {ja:'「アリ」',role:'Nama spesifik (A)',literal:'“Ari”'},
    {ja:'==という==',role:'“Yang bernama / disebut”',literal:'yang bernama',focus:true},
    {ja:'人[ひと]',role:'Kategori umum (B)',literal:'orang',focus:true},
   ],
  },
  formation:{
   heading:'Letakkan という di antara nama dan kategori bendanya.',
   lead:'**という** berasal dari **と + 言[い]う** (“mengatakan / menyebut”), tetapi sebagai pola nama hampir selalu ditulis **hiragana という**. Bonus keren untuk perjalanan di Jepang: tunjuk sesuatu yang belum kamu tahu lalu tanya **これは何[なん]という花[はな]ですか** (“Ini bunga apa namanya?”)!',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Nama (A)',label:'さくら / お好[この]み焼[や]き / 奈良[なら]'},
    {form:'==という==',label:'“Yang bernama”',focus:true},
    {form:'Kategori (B)',label:'店[みせ] / 料理[りょうり] / 町[まち]',focus:true},
   ],
   workedParts:['「さくら」','==という==','カフェで会[あ]いましょう。'],
   workedTranslation:'Ayo kita bertemu di kafe yang bernama “Sakura”.',
   tables:[
    {
     heading:'Situasi paling sering kamu temui A という B di Jepang',
     headers:['Konteks','Contoh kalimat','Arti'],
     rows:[
      {cells:['Nama tempat/toko','「みどり」==という==パン屋[や]へ行[い]きました。','Saya pergi ke toko roti yang bernama “Midori”.'],jaCols:[1]},
      {cells:['Nama orang baru','田中[たなか]==という==人[ひと]から電話[でんわ]がありました。','Ada telepon dari seseorang bernama Tanaka.'],jaCols:[1],badge:{text:'Kantor',tone:'mint'}},
      {cells:['Menanyakan nama','これは==何[なん]という==料理[りょうり]ですか。','Ini masakan apa namanya?'],jaCols:[1],badge:{text:'Tanya nama!',tone:'sand'}},
      {cells:['Nama hewan/film','「モモ」==という==猫[ねこ]を飼[か]っています。','Saya memelihara kucing bernama “Momo”.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'すみません、この花[はな]は==何[なん]という==花[はな]ですか。',translation:'Permisi, bunga ini namanya bunga apa ya?'},
    {speaker:'B',ja:'それは「あじさい」==という==花[はな]ですよ。',translation:'Itu bunga yang bernama “ajisai” (hydrangea) lho.'},
   ],
  },
  examples:{
   heading:'Jembatan reseptif menuju N4: kunci memahami bacaan, peta, dan obrolan sehari-hari.',
   lead:'Karena ini materi penghubung ke N4, target utamamu di sini adalah **langsung menangkap maknanya saat membaca atau mendengar**—setiap kali mendengar **A という B**, otakmu langsung menerjemahkan “B yang bernama A”!',
   sentence:{
    label:'Kalimat · Memperkenalkan masakan daerah',
    ja:'大阪[おおさか]で「たこ焼[や]き」==という==料理[りょうり]を食[た]べました。',
    translation:'Di Osaka saya makan masakan yang bernama “takoyaki”.',
    note:'Struktur klasik: Nama + という + Kategori.',
   },
   dialogue:{
    label:'Percakapan · Menanyakan arti/nama tempat di papan jalan',
    turns:[
     {speaker:'A',ja:'次[つぎ]の駅[えき]は==何[なん]という==駅[えき]ですか。',translation:'Stasiun berikutnya namanya stasiun apa?'},
     {speaker:'B',ja:'「渋谷[しぶや]」==という==駅[えき]です。とてもにぎやかですよ。',translation:'Stasiun yang bernama “Shibuya”. Ramai sekali lho.'},
    ],
    note:'何[なん]という + Kategori sangat praktis saat bepergian di Jepang.',
   },
   reading:{
    label:'Bacaan singkat · Sehari jalan-jalan di Jepang',
    ja:'今日[きょう]、友達[ともだち]と「鎌倉[かまくら]」==という==町[まち]へ行[い]きました。海[うみ]の近[ちか]くで、「しらす丼[どん]」==という==おいしいご飯[はん]を食[た]べました。帰[かえ]りに「小町通[こまちどお]り」==という==道[みち]でお土産[みやげ]を買[か]いました。',
    translation:'Hari ini saya pergi bersama teman ke kota yang bernama “Kamakura”. Dekat laut, saya makan hidangan lezat bernama “shirasu-don”. Dalam perjalanan pulang saya membeli oleh-oleh di jalan yang bernama “Komachi-dori”.',
    note:'Lihat bagaimana という menghubungkan seluruh nama baru dalam cerita perjalanan dengan sangat mulus!',
   },
   comparison:{
    heading:'A という B (memperkenalkan nama baru) vs A の B (kepemilikan / jenis)',
    leftLabel:'A という B',
    rightLabel:'A の B',
    rows:[
     {aspect:'Fungsi',left:'Menjelaskan bahwa **A adalah nama dari B**',right:'Menjelaskan **milik / asal / kategori** B'},
     {aspect:'Contoh',left:'「さくら」==という==店[みせ]',right:'日本[にほん]==の==店[みせ]',ja:true},
     {aspect:'Arti',left:'Toko yang bernama “Sakura”',right:'Toko milik/asal Jepang'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Urutan terbalik: Nama dulu, baru Kategori',
     wrong:'店[みせ]という「さくら」です。',
     right:'「さくら」==という==店[みせ]です。',
     reason:'**Nama spesifiknya** selalu di depan **という**, sedangkan **kategorinya** (店[みせ], 人[ひと], 料理[りょうり]) di belakang!',
    },
    {
     kind:'error',
     badge:'Saat bertanya nama, baca 何 sebagai なん',
     wrong:'これは何[なに]という花[はな]ですか。',
     right:'これは==何[なん]という==花[はな]ですか。',
     reason:'Sebelum と, kanji 何[なん] selalu dibaca **なん** → **何[なん]という** (“apa namanya?”).',
    },
   ],
  },
  writing:{
   heading:'Coba perkenalkan dua nama tempat atau makanan khasmu memakai A という B!',
   prompt:'Tulis 2 kalimat memakai Nama + という + Kategori (misalnya makanan lokal, kota asal, atau kafe favoritmu).',
   aids:[
    {ja:'〜という料理[りょうり]',meaning:'masakan yang bernama …'},
    {ja:'〜という町[まち]',meaning:'kota yang bernama …'},
    {ja:'〜という店[みせ]',meaning:'toko/kafe yang bernama …'},
    {ja:'何[なん]という〜ですか',meaning:'… apa namanya?'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menaruh NAMA di depan という dan KATEGORI di belakang という.',
    'Jika bertanya nama, memakai 何[なん]という + Kategori.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'Nama (A) + ==という== + Kategori (B)',isJa:true},
    {key:'Arti',value:'“B yang bernama A / yang disebut A”'},
    {key:'Tanya nama',value:'==何[なん]という== + Kategori ですか',isJa:true},
    {key:'Status',value:'Jembatan N5 → N4 (sangat sering di bacaan!)'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Taruh **Nama dulu → という → Kategori**, dan baca **何[なん]という** dengan **なん** (bukan なに)!',
   reminder:{ja:'大阪[おおさか]で「たこ焼[や]き」==という==料理[りょうり]を食[た]べました。',translation:'Di Osaka saya makan masakan bernama “takoyaki”.'},
   relatedTitle:'Bekal menuju JLPT N4',
   related:[
    {ja:'V る / V た + N',meaning:'klausa penjelas nomina'},
    {ja:'普通形[ふつうけい] + と言[い]う',meaning:'mengutip ucapan (langkah N4)'},
    {ja:'何[なに]か / どこか',meaning:'kata ganti tak tentu'},
   ],
  },
  practiceLead:'Kenali struktur Nama + という + Kategori untuk memahami nama baru dan bertanya dengan 何[なん]という〜ですか.',
 },
};
