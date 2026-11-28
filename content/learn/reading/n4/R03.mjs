export default {
 id:'N4-R03',
 genre:'info',
 format:'flyer',
 unitRange:{from:'U01',to:'U10',label:{id:'Unit 01–10',en:'Units 01–10'}},
 title:{id:'Panduan Kursus Akhir Pekan Balai Kota Aoba',en:'Aoba City Hall Weekend Course Guide'},
 subtitle:{id:'Brosur 4 kursus akhir pekan beserta syarat level, biaya, dan batas pendaftaran.',en:'A brochure of 4 weekend courses with requirements, fees, and registration rules.'},
 estimatedMinutes:4,
 documentHeader:{
  badge:'ご案内[あんない]',
  title:'あおば市[し]・週末[しゅうまつ]ステップアップ講座[こうざ]',
  date:'10月[じゅうがつ]1日[ついたち]〜',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {text:'あおば市[し]に住[す]んでいる人[ひと]や働[はたら]いている人[ひと]のための週末[しゅうまつ]講座[こうざ]です。初心者[しょしんしゃ]も参加[さんか]できるクラスがあります。'},
   ],
   translation:{
    id:'Ini adalah kursus akhir pekan bagi warga yang tinggal atau bekerja di Kota Aoba. Tersedia kelas yang juga bisa diikuti pemula.',
    en:'These are weekend courses for people living or working in Aoba City. Classes open to beginners are available.',
   },
  },
  {
   type:'table',
   id:'t1',
   caption:'講座[こうざ]一覧[いちらん]',
   headers:['講座名[こうざめい]','日時[にちじ]','参加費[さんかひ]','対象[たいしょう]・条件[じょうけん]'],
   rows:[
    {
     id:'r1',
     cells:[
      [{id:'c1',text:'A. やさしいビジネス敬語[けいご]'}],
      [{text:'土曜[どよう] 10:00〜11:30（全[ぜん]4回[かい]）'}],
      [{text:'4,000円[えん]'}],
      [{text:'日本語[にほんご]で日常[にちじょう]会話[かいわ]ができる人[ひと]'}],
     ],
     translation:{id:'A. Keigo Bisnis Dasar · Sabtu 10:00–11:30 (4x) · ¥4.000 · Bisa percakapan sehari-hari dalam bahasa Jepang',en:'A. Easy Business Keigo · Sat 10:00–11:30 (4 sessions) · ¥4,000 · Able to hold everyday Japanese conversation'},
    },
    {
     id:'r2',
     cells:[
      [{id:'c2',text:'B. 週末[しゅうまつ]ランニング入門[にゅうもん]'}],
      [{text:'土曜[どよう] 15:00〜16:30（全[ぜん]4回[かい]）'}],
      [{text:'2,000円[えん]'}],
      [{text:'だれでも可[か]（初心者[しょしんしゃ]歓迎[かんげい]）'}],
     ],
     translation:{id:'B. Pengantar Lari Akhir Pekan · Sabtu 15:00–16:30 (4x) · ¥2.000 · Terbuka untuk siapa saja (pemula disambut)',en:'B. Weekend Running Intro · Sat 15:00–16:30 (4 sessions) · ¥2,000 · Open to anyone (beginners welcome)'},
    },
    {
     id:'r3',
     cells:[
      [{id:'c3',text:'C. デジタル写真[しゃしん]講座[こうざ]'}],
      [{text:'日曜[にちよう] 10:00〜12:00（全[ぜん]3回[かい]）'}],
      [{text:'3,500円[えん]'}],
      [{text:'自分[じぶん]のカメラを持[も]っている人[ひと]'}],
     ],
     translation:{id:'C. Kursus Foto Digital · Minggu 10:00–12:00 (3x) · ¥3.500 · Memiliki kamera sendiri',en:'C. Digital Photography · Sun 10:00–12:00 (3 sessions) · ¥3,500 · Must own a camera'},
    },
    {
     id:'r4',
     cells:[
      [{id:'c4',text:'D. 初心者[しょしんしゃ]のパソコン表計算[ひょうけいさん]'}],
      [{text:'日曜[にちよう] 14:00〜16:00（全[ぜん]3回[かい]）'}],
      [{text:'3,000円[えん]'}],
      [{text:'パソコンは会場[かいじょう]で借[か]りられる（持参[じさん]不要[ふよう]）'}],
     ],
     translation:{id:'D. Spreadsheet Komputer Pemula · Minggu 14:00–16:00 (3x) · ¥3.000 · Komputer dapat dipinjam di lokasi (tidak perlu bawa)',en:'D. Beginner Spreadsheets · Sun 14:00–16:00 (3 sessions) · ¥3,000 · PCs can be borrowed at the venue (no need to bring one)'},
    },
   ],
  },
  {
   type:'notes',
   id:'n1',
   title:'注意[ちゅうい]事項[じこう]',
   items:[
    {
     id:'note1',
     spans:[{id:'e_n1',text:'※ 申[もう]し込[こ]みは、各[かく]講座[こうざ]が始[はじ]まる一週間前[いっしゅうかんまえ]までにホームページから行[おこな]ってください（電話[でんわ]での受付[うけつけ]はできません）。'}],
     translation:{id:'※ Pendaftaran dilakukan melalui situs web paling lambat 1 minggu sebelum kursus dimulai (tidak menerima pendaftaran lewat telepon).',en:'※ Please register via the website at least one week before each course starts (phone registration is not accepted).'},
    },
    {
     id:'note2',
     spans:[{id:'e_n2',text:'※ ２つ以上[いじょう]の講座[こうざ]を同時[どうじ]に申[もう]し込[こ]む場合[ばあい]、合計[ごうけい]から500円[えん]引[ひ]きになります。'}],
     translation:{id:'※ Jika mendaftar 2 kursus atau lebih sekaligus, total biaya mendapat potongan ¥500.',en:'※ Registering for 2 or more courses at the same time gives ¥500 off the total fee.'},
    },
    {
     id:'note3',
     spans:[{id:'e_n3',text:'※ 講座[こうざ]Cでは、スマートフォンのカメラだけでは参加[さんか]できません。'}],
     translation:{id:'※ Pada kursus C, tidak dapat berpartisipasi hanya dengan kamera ponsel pintar.',en:'※ For Course C, you cannot participate with only a smartphone camera.'},
    },
   ],
  },
 ],
 glossary:[
  {term:'講座',reading:'こうざ',meaning:{id:'kursus; kelas pelatihan',en:'course; seminar'}},
  {term:'初心者',reading:'しょしんしゃ',meaning:{id:'pemula',en:'beginner'}},
  {term:'持参不要',reading:'じさんふよう',meaning:{id:'tidak perlu membawa sendiri',en:'no need to bring your own'}},
  {term:'合計',reading:'ごうけい',meaning:{id:'total keseluruhan',en:'total amount'}},
 ],
 grammarLinks:[
  {objectiveId:'G060',pattern:'〜までに',note:{id:'Menentukan batas akhir pendaftaran kursus (一週間前までに).',en:'Specifies the registration deadline (by one week before).'}},
  {objectiveId:'G015',pattern:'〜ことができる / 可能形',note:{id:'Menyatakan syarat kemampuan dan fasilitas pinjam (会話ができる人, 借りられる).',en:'States ability requirements and borrowing availability.'}},
  {objectiveId:'G030',pattern:'〜なくてもいい',note:{id:'Konsep bebas syarat membawa perangkat sendiri pada kelas D (持参不要).',en:'Corresponds to not needing to bring your own PC in Course D.'}},
 ],
 questions:[
  {
   id:'N4-R03-Q1',
   skill:'info-search',
   prompt:'アナさんは日曜日[にちようび]だけ休[やす]みです。カメラはスマートフォンしか持[も]っていませんが、パソコンも家[いえ]にありません。アナさんが参加[さんか]できる講座[こうざ]はどれですか。',
   options:[
    {id:'a',text:'A. やさしいビジネス敬語[けいご]'},
    {id:'b',text:'B. 週末[しゅうまつ]ランニング入門[にゅうもん]'},
    {id:'c',text:'C. デジタル写真[しゃしん]講座[こうざ]'},
    {id:'d',text:'D. 初心者[しょしんしゃ]のパソコン表計算[ひょうけいさん]'},
   ],
   correctOptionId:'d',
   evidenceSpanIds:['c4','e_n3'],
   explanation:{
    id:'Kursus hari Minggu adalah C dan D. Namun catatan ※ ketiga melarang ikut C hanya dengan kamera smartphone. Pada kursus D, komputer bisa dipinjam di lokasi (持参不要), jadi Anna bisa ikut D.',
    en:'Sunday courses are C and D. Footnote 3 forbids joining C with only a smartphone camera. In Course D, computers can be borrowed at the venue, so Anna can join D.',
   },
   optionFeedback:{
    a:{id:'Kursus A diadakan hari Sabtu (土曜), padahal Anna hanya libur hari Minggu.',en:'Course A is on Saturday, while Anna is only off on Sunday.'},
    b:{id:'Kursus B juga hari Sabtu, tidak cocok dengan jadwal Anna.',en:'Course B is also on Saturday, which conflicts with Anna’s schedule.'},
    c:{id:'Jebakan catatan kaki ※! Kursus C memang hari Minggu, tetapi tidak boleh ikut jika hanya punya kamera smartphone.',en:'Footnote trap! Course C is on Sunday, but smartphone-only cameras are not permitted.'},
    d:{id:'Tepat! Hari Minggu, dan komputer disediakan untuk dipinjam di tempat sehingga Anna tidak perlu punya PC sendiri.',en:'Correct! It is on Sunday and venue PCs can be borrowed, so owning a PC is unnecessary.'},
   },
  },
  {
   id:'N4-R03-Q2',
   skill:'info-search',
   prompt:'キムさんは講座[こうざ]Bと講座[こうざ]Dを同時[どうじ]に申[もう]し込[こ]みます。参加費[さんかひ]は合計[ごうけい]でいくらになりますか。',
   options:[
    {id:'a',text:'4,000円[えん]'},
    {id:'b',text:'4,500円[えん]'},
    {id:'c',text:'5,000円[えん]'},
    {id:'d',text:'5,500円[えん]'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['c2','c4','e_n2'],
   explanation:{
    id:'Biaya B (¥2.000) + D (¥3.000) = ¥5.000. Karena mendaftar 2 kursus sekaligus, catatan ※ kedua memotong ¥500 dari total sehingga menjadi ¥4.500.',
    en:'Course B (¥2,000) + Course D (¥3,000) = ¥5,000. Registering for 2+ courses together deducts ¥500 from the total, leaving ¥4,500.',
   },
   optionFeedback:{
    a:{id:'Potongan ¥500 berlaku dari total (合計から500円引き), bukan ¥500 per kursus.',en:'The ¥500 discount is taken off the total, not ¥500 per course.'},
    b:{id:'Tepat! ¥2.000 + ¥3.000 − ¥500 (diskon 2 kursus sekaligus) = ¥4.500.',en:'Correct! ¥2,000 + ¥3,000 minus the ¥500 multi-course discount equals ¥4,500.'},
    c:{id:'Lupa catatan ※ kedua! ¥5.000 belum dikurangi potongan ¥500 untuk pendaftaran 2 kursus sekaligus.',en:'Missed footnote 2! ¥5,000 does not include the ¥500 discount for registering in 2+ courses together.'},
    d:{id:'Totalnya lebih rendah, bukan lebih tinggi dari ¥5.000.',en:'The total is discounted below ¥5,000, not higher.'},
   },
  },
  {
   id:'N4-R03-Q3',
   skill:'detail',
   prompt:'申[もう]し込[こ]みの方法[ほうほう]について、正[ただ]しいものはどれですか。',
   options:[
    {id:'a',text:'電話[でんわ]かホームページから申[もう]し込[こ]むことができる。'},
    {id:'b',text:'講座[こうざ]が始[はじ]まる前日[ぜんじつ]までに申[もう]し込[こ]めばよい。'},
    {id:'c',text:'開始[かいし]の一週間前[いっしゅうかんまえ]までにホームページから申[もう]し込[こ]む。'},
    {id:'d',text:'あおば市[し]に住[す]んでいる人[ひと]しか申[もう]し込[こ]めない。'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e_n1'],
   explanation:{
    id:'Catatan ※ pertama menegaskan pendaftaran hanya melalui situs web (bukan telepon) paling lambat 1 minggu sebelum kursus dimulai.',
    en:'The first footnote states registration must be done via the website (not phone) at least one week before the course begins.',
   },
   optionFeedback:{
    a:{id:'Pendaftaran lewat telepon secara tegas ditolak (電話での受付はできません).',en:'Phone registration is explicitly not accepted.'},
    b:{id:'Batasnya satu minggu sebelumnya (一週間前までに), bukan sehari sebelumnya (前日).',en:'The deadline is one week prior, not the day before.'},
    c:{id:'Tepat! Sesuai persis dengan syarat di catatan ※ pertama.',en:'Correct! Matches the first footnote exactly.'},
    d:{id:'Paragraf pembuka menyatakan orang yang BEKERJA di Kota Aoba (働いている人) juga boleh ikut, tidak hanya penduduk.',en:'The opening states people who WORK in Aoba City may also join, not only residents.'},
   },
  },
 ],
};
