export default {
 id:'N5-R03',
 genre:'info',
 format:'schedule',
 unitRange:{from:'U01',to:'U05',label:{id:'Unit 01–05',en:'Units 01–05'}},
 title:{id:'Jadwal Kelas Pusat Komunitas Sakura',en:'Sakura Community Center Class Schedule'},
 subtitle:{id:'Pamflet jadwal kelas budaya dan bahasa lengkap dengan syarat pendaftaran.',en:'A community center class flyer with timetable, fees, and footnotes.'},
 estimatedMinutes:3,
 documentHeader:{
  badge:'ご案内[あんない]',
  title:'さくら市民[しみん]センター・クラス案内[あんない]',
  date:'4月[しがつ]〜6月[ろくがつ]',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {text:'さくら市民[しみん]センターでは、いろいろなクラスがあります。すきなクラスを選[えら]んでください。'},
   ],
   translation:{
    id:'Di Pusat Komunitas Sakura tersedia berbagai macam kelas. Silakan pilih kelas yang Anda suka.',
    en:'Sakura Community Center offers various classes. Please choose a class you like.',
   },
  },
  {
   type:'table',
   id:'t1',
   caption:'クラス一覧[いちらん]',
   headers:['クラス','曜日[ようび]・時間[じかん]','場所[ばしょ]','お金[かね]'],
   rows:[
    {
     id:'r1',
     cells:[
      [{id:'t1r1',text:'① 日本語[にほんご]会話[かいわ]'}],
      [{text:'火曜日[かようび] 18:30〜20:00'}],
      [{text:'2階[にかい] 201号室[ごうしつ]'}],
      [{text:'1,000円[えん]'}],
     ],
     translation:{id:'1. Percakapan Bahasa Jepang · Selasa 18:30–20:00 · Lt.2 R.201 · ¥1.000',en:'1. Japanese Conversation · Tue 18:30–20:00 · 2F Room 201 · ¥1,000'},
    },
    {
     id:'r2',
     cells:[
      [{id:'t1r2',text:'② 日本[にほん]料理[りょうり]'}],
      [{text:'土曜日[どようび] 10:00〜12:00'}],
      [{text:'1階[いっかい] 料理室[りょうりしつ]'}],
      [{text:'2,500円[えん]'}],
     ],
     translation:{id:'2. Masakan Jepang · Sabtu 10:00–12:00 · Lt.1 Ruang Masak · ¥2.500',en:'2. Japanese Cooking · Sat 10:00–12:00 · 1F Kitchen · ¥2,500'},
    },
    {
     id:'r3',
     cells:[
      [{id:'t1r3',text:'③ 漢字[かんじ]クラス'}],
      [{text:'土曜日[どようび] 14:00〜15:30'}],
      [{text:'2階[にかい] 202号室[ごうしつ]'}],
      [{text:'1,500円[えん]'}],
     ],
     translation:{id:'3. Kelas Kanji · Sabtu 14:00–15:30 · Lt.2 R.202 · ¥1.500',en:'3. Kanji Class · Sat 14:00–15:30 · 2F Room 202 · ¥1,500'},
    },
    {
     id:'r4',
     cells:[
      [{id:'t1r4',text:'④ 折[お]り紙[がみ]と茶道[さどう]'}],
      [{text:'日曜日[にちようび] 13:00〜14:30'}],
      [{text:'3階[さんがい] 和室[わしつ]'}],
      [{text:'1,200円[えん]'}],
     ],
     translation:{id:'4. Origami & Upacara Teh · Minggu 13:00–14:30 · Lt.3 Ruang Jepang · ¥1.200',en:'4. Origami & Tea Ceremony · Sun 13:00–14:30 · 3F Japanese Room · ¥1,200'},
    },
   ],
  },
  {
   type:'notes',
   id:'n1',
   title:'ご注意[ちゅうい]',
   items:[
    {
     id:'note1',
     spans:[{id:'e_note1',text:'※ ②のクラスは、エプロンを持[も]ってきてください。材料[ざいりょう]のお金[かね]は2,500円[えん]の中[なか]に入[はい]っています。'}],
     translation:{id:'※ Untuk kelas ②, harap bawa celemek. Biaya bahan sudah termasuk dalam ¥2.500.',en:'※ For Class ②, please bring an apron. Ingredient costs are included in the ¥2,500 fee.'},
    },
    {
     id:'note2',
     spans:[{id:'e_note2',text:'※ 学生[がくせい]はどのクラスも500円[えん]安[やす]くなります。学生証[がくせいしょう]を見[み]せてください。'}],
     translation:{id:'※ Pelajar mendapat potongan ¥500 untuk semua kelas. Harap tunjukkan kartu pelajar.',en:'※ Students receive ¥500 off every class. Please show your student ID.'},
    },
   ],
  },
 ],
 glossary:[
  {term:'市民センター',reading:'しみんセンター',meaning:{id:'pusat komunitas warga',en:'community center'}},
  {term:'和室',reading:'わしつ',meaning:{id:'ruangan bergaya Jepang (tatami)',en:'Japanese-style room'}},
  {term:'材料',reading:'ざいりょう',meaning:{id:'bahan (masakan/kerajinan)',en:'ingredients; materials'}},
  {term:'学生証',reading:'がくせいしょう',meaning:{id:'kartu pelajar/mahasiswa',en:'student ID card'}},
 ],
 grammarLinks:[
  {objectiveId:'G013',pattern:'〜時・〜分',note:{id:'Membaca jam mulai dan selesai tiap kelas pada jadwal.',en:'Reading class start and end times on the timetable.'}},
  {objectiveId:'G017',pattern:'〜から〜まで',note:{id:'Rentang waktu setiap sesi kelas (10:00〜12:00, 14:00〜15:30).',en:'Time duration of each class session.'}},
  {objectiveId:'G006',pattern:'〜も',note:{id:'Menyatakan cakupan menyeluruh pada catatan diskon (どのクラスも = kelas mana pun).',en:'Expresses “every/all” in the student discount note (every class).'}},
 ],
 questions:[
  {
   id:'N5-R03-Q1',
   skill:'info-search',
   prompt:'マリアさんは土曜日[どようび]の午後[ごご]だけ時間[じかん]があります。どのクラスに入[はい]ることができますか。',
   promptTranslation:{
    id:'Maria hanya punya waktu luang pada hari Sabtu sore. Kelas mana yang bisa ia ikuti?',
    en:'Maria only has free time on Saturday afternoon. Which class can she join?',
   },
   options:[
    {id:'a',text:'① 日本語[にほんご]会話[かいわ]'},
    {id:'b',text:'② 日本[にほん]料理[りょうり]'},
    {id:'c',text:'③ 漢字[かんじ]クラス'},
    {id:'d',text:'④ 折[お]り紙[がみ]と茶道[さどう]'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['t1r3'],
   explanation:{
    id:'Hanya kelas ③ (漢字クラス) yang diadakan pada hari Sabtu sore (土曜日 14:00〜15:30).',
    en:'Only Class ③ (Kanji Class) is held on Saturday afternoon (Sat 14:00–15:30).',
   },
   optionFeedback:{
    a:{id:'Kelas ① diadakan hari Selasa malam, bukan Sabtu sore.',en:'Class ① is on Tuesday evening, not Saturday afternoon.'},
    b:{id:'Hati-hati! Kelas ② memang hari Sabtu, tetapi pukul 10:00–12:00 (pagi/午前), bukan sore (午後).',en:'Careful! Class ② is on Saturday, but in the morning (10:00–12:00), not afternoon.'},
    c:{id:'Tepat! Kelas ③ berlangsung hari Sabtu pukul 14:00–15:30.',en:'Correct! Class ③ runs on Saturday from 14:00 to 15:30.'},
    d:{id:'Kelas ④ memang sore (13:00–14:30), tetapi harinya Minggu (日曜日), bukan Sabtu.',en:'Class ④ is in the afternoon, but on Sunday rather than Saturday.'},
   },
  },
  {
   id:'N5-R03-Q2',
   skill:'info-search',
   prompt:'学生[がくせい]のトムさんは、②の日本[にほん]料理[りょうり]クラスに入[はい]ります。いくら払[はら]いますか。',
   promptTranslation:{
    id:'Tom seorang pelajar yang ikut kelas ② (Masakan Jepang). Berapa yang harus ia bayar?',
    en:'Tom is a student joining Class ② (Japanese Cooking). How much will he pay?',
   },
   options:[
    {id:'a',text:'1,500円[えん]'},
    {id:'b',text:'2,000円[えん]'},
    {id:'c',text:'2,500円[えん]'},
    {id:'d',text:'3,000円[えん]'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['t1r2','e_note1','e_note2'],
   explanation:{
    id:'Biaya kelas ② adalah ¥2.500 (sudah termasuk bahan). Karena Tom adalah pelajar, catatan ※ kedua memberi potongan ¥500 sehingga menjadi ¥2.000.',
    en:'Class ② costs ¥2,500 (ingredients included). Because Tom is a student, the second footnote gives ¥500 off, making it ¥2,000.',
   },
   optionFeedback:{
    a:{id:'¥1.500 adalah harga reguler kelas ③ (Kanji), bukan kelas ②.',en:'¥1,500 is the regular fee for Class ③ (Kanji), not Class ②.'},
    b:{id:'Tepat! ¥2.500 dikurangi diskon pelajar ¥500 = ¥2.000, dan bahan sudah termasuk.',en:'Correct! ¥2,500 minus the ¥500 student discount equals ¥2,000, with ingredients included.'},
    c:{id:'Jebakan catatan kaki! ¥2.500 adalah tarif umum sebelum diskon pelajar ¥500 di catatan ※.',en:'Footnote trap! ¥2,500 is the regular price before applying the ¥500 student discount in the footnote.'},
    d:{id:'Biaya bahan sudah termasuk di dalam ¥2.500, jadi tidak ada biaya tambahan.',en:'Ingredients are already included in ¥2,500, so there is no extra charge.'},
   },
  },
  {
   id:'N5-R03-Q3',
   skill:'match',
   prompt:'この案内[あんない]について、正[ただ]しいものはどれですか。',
   promptTranslation:{
    id:'Pernyataan manakah yang benar mengenai pamflet ini?',
    en:'Which statement about this flyer is true?',
   },
   options:[
    {id:'a',text:'すべてのクラスは二階[にかい]にあります。'},
    {id:'b',text:'②のクラスは材料[ざいりょう]のお金[かね]を別[べつ]に払[はら]います。'},
    {id:'c',text:'学生[がくせい]は学生証[がくせいしょう]を見[み]せると安[やす]くなります。'},
    {id:'d',text:'日曜日[にちようび]のクラスはありません。'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e_note2'],
   explanation:{
    id:'Catatan ※ kedua menyatakan pelajar mendapat potongan ¥500 untuk semua kelas dengan menunjukkan kartu pelajar (学生証を見せてください).',
    en:'The second footnote states students get ¥500 off every class when showing their student ID.',
   },
   optionFeedback:{
    a:{id:'Tidak semua di lantai 2: kelas ② di lantai 1 dan kelas ④ di lantai 3.',en:'Not all classes are on the 2nd floor: Class ② is on 1F and Class ④ is on 3F.'},
    b:{id:'Catatan ※ pertama justru mengatakan biaya bahan sudah termasuk (入っています) dalam ¥2.500.',en:'The first footnote explicitly states ingredient costs are already included in ¥2,500.'},
    c:{id:'Tepat! Sesuai langsung dengan catatan ※ kedua.',en:'Correct! This matches the second footnote directly.'},
    d:{id:'Ada kelas hari Minggu, yaitu kelas ④ (Origami & Upacara Teh).',en:'There is a Sunday class: Class ④ (Origami & Tea Ceremony).'},
   },
  },
 ],
};
