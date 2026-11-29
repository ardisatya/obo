export default {
 id:'N5-R12',
 genre:'info',
 format:'flyer',
 unitRange:{from:'U16',to:'U20',label:{id:'Unit 16–20',en:'Units 16–20'}},
 title:{id:'Brosur Sewa Sepeda Wisata Kota',en:'City Sightseeing Bicycle Rental Flyer'},
 subtitle:{id:'Perbandingan 4 jenis sepeda sewa lengkap dengan syarat usia, jam kembali, dan biaya tambahan.',en:'Comparison of 4 rental bike types with height/age notes, return deadlines, and extra charges.'},
 estimatedMinutes:4,
 documentHeader:{
  badge:'レンタサイクル',
  title:'みどり市[し]・観光[かんこう]レンタサイクル案内[あんない]',
  date:'営業時間[えいぎょうじかん]：9:00〜18:00（年中[ねんじゅう]無休[むきゅう]）',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {text:'駅[えき]の西口[にしぐち]で自転車[じてんしゃ]を借[か]りて、町[まち]の観光[かんこう]を楽[たの]しみましょう。'},
   ],
   translation:{
    id:'Mari menyewa sepeda di Pintu Barat stasiun dan menikmati wisata kota.',
    en:'Rent a bicycle at the station’s West Exit and enjoy sightseeing around town.',
   },
  },
  {
   type:'table',
   id:'t1',
   caption:'自転車[じてんしゃ]の種類[しゅるい]と料金[りょうきん]',
   headers:['種類[しゅるい]','2時間[にじかん]まで','1日[いちにち]（18:00まで）','特徴[とくちょう]'],
   rows:[
    {
     id:'r1',
     cells:[
      [{id:'t1r1',text:'① ふつうの自転車[じてんしゃ]'}],
      [{text:'500円[えん]'}],
      [{text:'1,000円[えん]'}],
      [{text:'かご付[つ]き・平[たい]らな道[みち]向[む]き'}],
     ],
     translation:{id:'1. Sepeda biasa · s/d 2 jam ¥500 · Seharian ¥1.000 · Ada keranjang, cocok jalan datar',en:'1. Standard bike · Up to 2 hrs ¥500 · All day ¥1,000 · Basket included, for flat roads'},
    },
    {
     id:'r2',
     cells:[
      [{id:'t1r2',text:'② 電動[でんどう]アシスト自転車[じてんしゃ]'}],
      [{text:'800円[えん]'}],
      [{text:'1,500円[えん]'}],
      [{text:'坂道[さかみち]でも楽[らく]・高校生[こうこうせい]以上[いじょう]'}],
     ],
     translation:{id:'2. Sepeda listrik · s/d 2 jam ¥800 · Seharian ¥1.500 · Ringan di tanjakan, minimal SMA',en:'2. Electric-assist bike · Up to 2 hrs ¥800 · All day ¥1,500 · Easy on hills, high school & up'},
    },
    {
     id:'r3',
     cells:[
      [{id:'t1r3',text:'③ 子[こ]ども用[よう]自転車[じてんしゃ]'}],
      [{text:'300円[えん]'}],
      [{text:'600円[えん]'}],
      [{text:'小学生[しょうがくせい]まで・ヘルメット無料[むりょう]'}],
     ],
     translation:{id:'3. Sepeda anak · s/d 2 jam ¥300 · Seharian ¥600 · Hingga SD, helm gratis',en:'3. Kids’ bike · Up to 2 hrs ¥300 · All day ¥600 · Up to elementary school, free helmet'},
    },
    {
     id:'r4',
     cells:[
      [{id:'t1r4',text:'④ スポーツ自転車[じてんしゃ]'}],
      [{text:'900円[えん]'}],
      [{text:'1,800円[えん]'}],
      [{text:'速[はや]く走[はし]れる・かごなし'}],
     ],
     translation:{id:'4. Sepeda sport · s/d 2 jam ¥900 · Seharian ¥1.800 · Laju cepat, tanpa keranjang',en:'4. Sports bike · Up to 2 hrs ¥900 · All day ¥1,800 · Fast ride, no basket'},
    },
   ],
  },
  {
   type:'notes',
   id:'n1',
   title:'ご利用[りよう]のルール',
   items:[
    {
     id:'note1',
     spans:[{id:'e1',text:'※ 借[か]りるときに、パスポートか学生証[がくせいしょう]などの身分証[みぶんしょう]を見[み]せる必要[ひつよう]があります。'}],
     translation:{id:'※ Saat menyewa, wajib menunjukkan tanda pengenal seperti paspor atau kartu pelajar.',en:'※ You must show ID such as a passport or student ID when renting.'},
    },
    {
     id:'note2',
     spans:[{id:'e2',text:'※ 2時間[にじかん]コースで2時間[にじかん]を過[す]ぎたときは、30分[さんじゅっぷん]ごとに200円[えん]かかります。'}],
     translation:{id:'※ Pada paket 2 jam, jika melewati 2 jam dikenakan tambahan ¥200 tiap 30 menit.',en:'※ On the 2-hour plan, exceeding 2 hours incurs ¥200 per 30 minutes.'},
    },
    {
     id:'note3',
     spans:[{id:'e3',text:'※ 必[かなら]ず18:00の前[まえ]に、借[か]りた場所[ばしょ]（駅[えき]の西口[にしぐち]）へ返[かえ]してください。'}],
     translation:{id:'※ Harap kembalikan sebelum pukul 18.00 ke tempat penyewaan (Pintu Barat stasiun).',en:'※ Always return the bike before 18:00 to the rental location (Station West Exit).'},
    },
   ],
  },
 ],
 glossary:[
  {term:'電動アシスト',reading:'でんどうアシスト',meaning:{id:'berbantuan listrik (e-bike)',en:'electric-assist'}},
  {term:'坂道',reading:'さかみち',meaning:{id:'jalan menanjak; tanjakan',en:'hill; sloped road'}},
  {term:'身分証',reading:'みぶんしょう',meaning:{id:'kartu tanda pengenal (ID)',en:'identification card (ID)'}},
  {term:'年中無休',reading:'ねんじゅうむきゅう',meaning:{id:'buka setiap hari sepanjang tahun',en:'open year-round'}},
 ],
 grammarLinks:[
  {objectiveId:'G079',pattern:'〜とき（動詞）',note:{id:'Menyatakan saat menyewa dan saat terlambat (借りるとき / 過ぎたとき).',en:'Marks the time of renting or exceeding the limit.'}},
  {objectiveId:'G072',pattern:'N + の + 前に',note:{id:'Batas waktu pengembalian sepeda sebelum 18.00 (18:00の前に返してください).',en:'Deadline before 18:00.'}},
  {objectiveId:'G109',pattern:'Vる＋N',note:{id:'Klausa pewatas nomina pada deskripsi (速く走れる / 借りた場所).',en:'Verb modifying a noun (the place where you rented it).'}},
 ],
 questions:[
  {
   id:'N5-R12-Q1',
   skill:'info-search',
   prompt:'中学生[ちゅうがくせい]のタケシさんは、荷物[にもつ]をかごに入[い]れて平[たい]らな川[かわ]の道[みち]を走[はし]りたいです。どの自転車[じてんしゃ]を借[か]りられますか。',
   promptTranslation:{id:'Takeshi, siswa SMP, ingin menaruh tas di keranjang dan bersepeda di jalan tepi sungai yang datar. Sepeda mana yang bisa ia sewa?',en:'Takeshi, a junior high student, wants a basket for his bag and will ride on a flat riverside path. Which bike can he rent?'},
   options:[
    {id:'a',text:'① ふつうの自転車[じてんしゃ]'},
    {id:'b',text:'② 電動[でんどう]アシスト自転車[じてんしゃ]'},
    {id:'c',text:'③ 子[こ]ども用[よう]自転車[じてんしゃ]'},
    {id:'d',text:'④ スポーツ自転車[じてんしゃ]'},
   ],
   correctOptionId:'a',
   evidenceSpanIds:['t1r1','t1r2','t1r3','t1r4'],
   explanation:{
    id:'Sepeda ② khusus SMA ke atas, sepeda ③ hanya sampai SD, dan sepeda ④ tidak memiliki keranjang. Hanya ① yang memiliki keranjang, cocok di jalan datar, dan bisa disewa siswa SMP.',
    en:'② requires high school or older, ③ is only up to elementary school, and ④ has no basket. Only ① has a basket, fits flat paths, and is available to a junior high student.',
   },
   optionFeedback:{
    a:{id:'Tepat! ① memenuhi ketiga syarat: usia SMP, memiliki keranjang, dan cocok untuk jalan datar.',en:'Correct! ① satisfies all three constraints: junior high age, basket, and flat roads.'},
    b:{id:'Salah syarat usia! ② hanya untuk siswa SMA ke atas (高校生以上), sedangkan Takeshi masih SMP.',en:'Age restriction! ② is high school and up, while Takeshi is in junior high.'},
    c:{id:'Salah syarat usia! ③ hanya sampai tingkat SD (小学生まで).',en:'Age restriction! ③ is only up to elementary school.'},
    d:{id:'Tidak sesuai kebutuhan! ④ tidak memiliki keranjang (かごなし).',en:'Missing feature! ④ has no basket.'},
   },
  },
  {
   id:'N5-R12-Q2',
   skill:'info-search',
   prompt:'大学生[だいがくせい]のソラさんは、②の自転車[じてんしゃ]を2時間[にじかん]コースで借[か]りましたが、2時間[にじかん]30分[さんじゅっぷん]で返[かえ]しました。全部[ぜんぶ]でいくら払[はら]いますか。',
   promptTranslation:{id:'Sora (mahasiswa) menyewa sepeda ② dengan paket 2 jam, tetapi mengembalikannya setelah 2 jam 30 menit. Berapa total yang harus ia bayar?',en:'Sora (a college student) rented bike ② on the 2-hour plan but returned it after 2 hours 30 minutes. How much does she pay in total?'},
   options:[
    {id:'a',text:'800円[えん]'},
    {id:'b',text:'1,000円[えん]'},
    {id:'c',text:'1,200円[えん]'},
    {id:'d',text:'1,500円[えん]'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['t1r2','e2'],
   explanation:{
    id:'Tarif paket 2 jam untuk sepeda ② adalah ¥800. Karena lewat 30 menit, ditambah biaya keterlambatan ¥200 (catatan ※2) sehingga totalnya ¥1.000.',
    en:'The 2-hour plan for bike ② is ¥800. Exceeding by 30 minutes adds ¥200 (footnote 2), making ¥1,000 total.',
   },
   optionFeedback:{
    a:{id:'¥800 hanya tarif 2 jam; belum termasuk denda kelebihan 30 menit sebesar ¥200.',en:'¥800 is just the base 2-hour rate, missing the ¥200 overtime fee.'},
    b:{id:'Tepat! ¥800 + ¥200 (kelebihan 30 menit) = ¥1.000.',en:'Correct! ¥800 + ¥200 (30 min overtime) = ¥1,000.'},
    c:{id:'Kelebihannya hanya 30 menit (1 kali ¥200), bukan 1 jam.',en:'Overtime is only 30 minutes (one ¥200 block), not 1 hour.'},
    d:{id:'¥1.500 adalah tarif paket seharian, bukan paket 2 jam + 30 menit.',en:'¥1,500 is the all-day rate, not the 2-hour plan plus 30 minutes.'},
   },
  },
  {
   id:'N5-R12-Q3',
   skill:'match',
   prompt:'この案内[あんない]について、正[ただ]しいものはどれですか。',
   promptTranslation:{id:'Manakah pernyataan yang benar mengenai brosur ini?',en:'Which statement is true about this flyer?'},
   options:[
    {id:'a',text:'借[か]りた自転車[じてんしゃ]は、駅[えき]の東口[ひがしぐち]でも返[かえ]すことができる。'},
    {id:'b',text:'パスポートや学生証[がくせいしょう]がなくても、お金[かね]があれば借[か]りられる。'},
    {id:'c',text:'日曜日[にちようび]や祝日[しゅくじつ]でも、朝[あさ]9時[くじ]から借[か]りられる。'},
    {id:'d',text:'18:00を過[す]ぎて返[かえ]せば、次[つぎ]の日[ひ]の朝[あさ]まで使[つか]える。'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e1','e3'],
   explanation:{
    id:'Header brosur menyatakan jam operasional 9:00–18:00 buka setiap hari sepanjang tahun (年中無休), termasuk hari Minggu dan libur nasional.',
    en:'The header states hours are 9:00–18:00 open year-round (年中無休), including Sundays and holidays.',
   },
   optionFeedback:{
    a:{id:'Salah! Sepeda wajib dikembalikan ke tempat awal menyewa di Pintu Barat stasiun (駅の西口), bukan Pintu Timur.',en:'False! Bikes must be returned to the West Exit where they were rented, not the East Exit.'},
    b:{id:'Salah! Catatan ※1 mewajibkan menunjukkan identitas seperti paspor atau kartu pelajar.',en:'False! Footnote 1 requires showing ID such as a passport or student ID.'},
    c:{id:'Tepat! 「9:00〜18:00（年中無休）」 berarti buka setiap hari termasuk Minggu & tanggal merah.',en:'Correct! Open year-round from 9:00 means Sundays and holidays are included.'},
    d:{id:'Salah! Catatan ※3 menegaskan sepeda wajib dikembalikan sebelum pukul 18.00.',en:'False! Footnote 3 requires returning the bike before 18:00.'},
   },
  },
 ],
};
