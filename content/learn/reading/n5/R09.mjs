export default {
 id:'N5-R09',
 genre:'info',
 format:'schedule',
 unitRange:{from:'U11',to:'U15',label:{id:'Unit 11–15',en:'Units 11–15'}},
 title:{id:'Jadwal & Tarif Bus Wisata Kota Minato',en:'Minato Sightseeing Bus Schedule & Fares'},
 subtitle:{id:'Tabel keberangkatan bus akhir pekan dengan syarat tiket pulang-pergi dan potongan pelajar.',en:'Weekend sightseeing bus timetable with round-trip discounts and student fare conditions.'},
 estimatedMinutes:4,
 documentHeader:{
  badge:'時刻表[じこくひょう]・料金[りょうきん]',
  title:'みなと週末[しゅうまつ]観光[かんこう]バス案内[あんない]',
  date:'土[ど]・日[にち]・祝日[しゅくじつ]のみ運転[うんてん]',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {text:'みなと駅[えき]から海[うみ]の公園[こうえん]と美術館[びじゅつかん]へ行[い]くバスです。乗[の]る前[まえ]に駅[えき]の窓口[まどぐち]で切符[きっぷ]を買[か]ってください。'},
   ],
   translation:{
    id:'Ini adalah bus dari Stasiun Minato menuju Taman Laut dan Museum Seni. Sebelum naik, silakan beli tiket di loket stasiun.',
    en:'This bus runs from Minato Station to Seaside Park and the Art Museum. Please buy a ticket at the station counter before boarding.',
   },
  },
  {
   type:'table',
   id:'t1',
   caption:'出発[しゅっぱつ]時間[じかん]と行[い]き先[さき]',
   headers:['便[びん]','みなと駅[えき]発[はつ]','行[い]き先[さき]','片道[かたみち]料金[りょうきん]'],
   rows:[
    {
     id:'r1',
     cells:[
      [{id:'t1r1',text:'① 朝[あさ]1便[びん]'}],
      [{text:'9:00'}],
      [{text:'海[うみ]の公園[こうえん]（9:30着[ちゃく]）'}],
      [{text:'400円[えん]'}],
     ],
     translation:{id:'1. Pagi 1 · Berangkat 9:00 · Taman Laut (tiba 9:30) · ¥400 sekali jalan',en:'1. Morning 1 · Departs 9:00 · Seaside Park (arr. 9:30) · ¥400 one-way'},
    },
    {
     id:'r2',
     cells:[
      [{id:'t1r2',text:'② 朝[あさ]2便[びん]'}],
      [{text:'10:30'}],
      [{text:'海[うみ]の公園[こうえん]→美術館[びじゅつかん]（11:15着[ちゃく]）'}],
      [{text:'600円[えん]'}],
     ],
     translation:{id:'2. Pagi 2 · Berangkat 10:30 · Taman Laut → Museum Seni (tiba 11:15) · ¥600 sekali jalan',en:'2. Morning 2 · Departs 10:30 · Seaside Park → Art Museum (arr. 11:15) · ¥600 one-way'},
    },
    {
     id:'r3',
     cells:[
      [{id:'t1r3',text:'③ 昼[ひる]便[びん]'}],
      [{text:'13:00'}],
      [{text:'美術館[びじゅつかん]直行[ちょっこう]（13:35着[ちゃく]）'}],
      [{text:'600円[えん]'}],
     ],
     translation:{id:'3. Siang · Berangkat 13:00 · Langsung Museum Seni (tiba 13:35) · ¥600 sekali jalan',en:'3. Afternoon · Departs 13:00 · Direct to Art Museum (arr. 13:35) · ¥600 one-way'},
    },
    {
     id:'r4',
     cells:[
      [{id:'t1r4',text:'④ 夕方[ゆうがた]便[びん]'}],
      [{text:'15:30'}],
      [{text:'海[うみ]の公園[こうえん]（16:00着[ちゃく]）'}],
      [{text:'400円[えん]'}],
     ],
     translation:{id:'4. Sore · Berangkat 15:30 · Taman Laut (tiba 16:00) · ¥400 sekali jalan',en:'4. Late Afternoon · Departs 15:30 · Seaside Park (arr. 16:00) · ¥400 one-way'},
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
     spans:[{id:'e1',text:'※ 往復[おうふく]切符[きっぷ]を買[か]うと、合計[ごうけい]から200円[えん]安[やす]くなります。'}],
     translation:{id:'※ Jika membeli tiket pulang-pergi, total tarif mendapat potongan ¥200.',en:'※ Buying a round-trip ticket discounts the total fare by ¥200.'},
    },
    {
     id:'note2',
     spans:[{id:'e2',text:'※ 学生証[がくせいしょう]を見[み]せる人[ひと]は、片道[かたみち]だけ100円[えん]引[び]きです（往復[おうふく]切符[きっぷ]には使[つか]えません）。'}],
     translation:{id:'※ Penumpang yang menunjukkan kartu pelajar mendapat potongan ¥100 khusus tiket sekali jalan (tidak berlaku untuk tiket pulang-pergi).',en:'※ Showing a student ID gives ¥100 off one-way tickets only (cannot be combined with round-trip tickets).'},
    },
    {
     id:'note3',
     spans:[{id:'e3',text:'※ バスの中[なか]では大[おお]きい声[こえ]で話[はな]したり、電話[でんわ]をかけたりしないでください。'}],
     translation:{id:'※ Di dalam bus, jangan berbicara dengan suara keras atau menelepon.',en:'※ Inside the bus, please do not speak loudly or make phone calls.'},
    },
   ],
  },
 ],
 glossary:[
  {term:'片道',reading:'かたみち',meaning:{id:'sekali jalan',en:'one-way'}},
  {term:'往復',reading:'おうふく',meaning:{id:'pulang-pergi (PP)',en:'round-trip'}},
  {term:'直行',reading:'ちょっこう',meaning:{id:'langsung (tanpa berhenti di tengah)',en:'direct; non-stop'}},
  {term:'窓口',reading:'まどぐち',meaning:{id:'loket penjualan tiket',en:'ticket counter'}},
 ],
 grammarLinks:[
  {objectiveId:'G071',pattern:'Vる + 前に',note:{id:'Urutan wajib membeli tiket sebelum naik (乗る前に買ってください).',en:'Required step before boarding (buy a ticket before getting on).'}},
  {objectiveId:'G078',pattern:'VたりVたりする',note:{id:'Menyebut contoh perilaku yang dilarang di bus (話したり、電話をかけたりしないでください).',en:'Lists example prohibited actions inside the bus.'}},
  {objectiveId:'G083',pattern:'Vないでください',note:{id:'Larangan sopan di dalam transportasi umum.',en:'Polite request not to do something on public transit.'}},
 ],
 questions:[
  {
   id:'N5-R09-Q1',
   skill:'info-search',
   prompt:'ケンさんは土曜日[どようび]の午前中[ごぜんちゅう]に美術館[びじゅつかん]へ着[つ]きたいです。どのバスに乗[の]ればいいですか。',
   promptTranslation:{id:'Ken ingin tiba di Museum Seni pada Sabtu pagi. Bus mana yang harus ia naiki?',en:'Ken wants to arrive at the Art Museum on Saturday morning. Which bus should he take?'},
   options:[
    {id:'a',text:'① 朝[あさ]1便[びん]'},
    {id:'b',text:'② 朝[あさ]2便[びん]'},
    {id:'c',text:'③ 昼[ひる]便[びん]'},
    {id:'d',text:'④ 夕方[ゆうがた]便[びん]'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['t1r2'],
   explanation:{
    id:'Bus ① hanya sampai Taman Laut, sedangkan bus ③ berangkat siang (13:00). Hanya bus ② (berangkat 10:30, tiba di Museum Seni 11:15) yang mencapai Museum Seni pada pagi hari.',
    en:'Bus ① only goes to Seaside Park, and bus ③ leaves in the afternoon (13:00). Only bus ② arrives at the Art Museum in the morning (11:15).',
   },
   optionFeedback:{
    a:{id:'Bus ① berhenti di Taman Laut saja, tidak menuju Museum Seni.',en:'Bus ① only goes to Seaside Park, not the Art Museum.'},
    b:{id:'Tepat! Bus ② berangkat pukul 10:30 dan tiba di Museum Seni pukul 11:15 (masih pagi).',en:'Correct! Bus ② departs at 10:30 and reaches the Art Museum at 11:15 a.m.'},
    c:{id:'Bus ③ memang ke Museum Seni, tetapi tiba pukul 13:35 (sudah siang, bukan pagi).',en:'Bus ③ goes to the Art Museum, but arrives in the afternoon (13:35).'},
    d:{id:'Bus ④ berangkat sore dan hanya menuju Taman Laut.',en:'Bus ④ leaves in the late afternoon for Seaside Park only.'},
   },
  },
  {
   id:'N5-R09-Q2',
   skill:'info-search',
   prompt:'学生[がくせい]のユミさんは、美術館[びじゅつかん]までの往復[おうふく]切符[きっぷ]を買[か]います。いくら払[はら]いますか。',
   promptTranslation:{id:'Yumi yang berstatus pelajar membeli tiket pulang-pergi ke Museum Seni. Berapa yen yang harus ia bayar?',en:'Yumi, a student, buys a round-trip ticket to the Art Museum. How much will she pay?'},
   options:[
    {id:'a',text:'900円[えん]'},
    {id:'b',text:'1,000円[えん]'},
    {id:'c',text:'1,100円[えん]'},
    {id:'d',text:'1,200円[えん]'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['t1r2','e1','e2'],
   explanation:{
    id:'Tarif sekali jalan ke Museum Seni ¥600 → pulang-pergi ¥1.200 dikurangi diskon PP ¥200 = ¥1.000. Perhatikan catatan kaki 2: diskon pelajar ¥100 TIDAK bisa digabung dengan tiket PP.',
    en:'One-way fare to the Art Museum is ¥600, so round-trip is ¥1,200 minus the ¥200 round-trip discount = ¥1,000. Per footnote 2, the ¥100 student discount cannot be applied to round-trip tickets.',
   },
   optionFeedback:{
    a:{id:'Jebakan diskon ganda! Catatan ※2 menyebut potongan pelajar tidak berlaku untuk tiket pulang-pergi.',en:'Double-discount trap! Footnote 2 states the student discount cannot be used on round-trip tickets.'},
    b:{id:'Tepat! (¥600 × 2) − ¥200 = ¥1.000.',en:'Correct! (¥600 × 2) − ¥200 = ¥1,000.'},
    c:{id:'Potongan tiket pulang-pergi adalah ¥200, bukan ¥100.',en:'The round-trip discount is ¥200, not ¥100.'},
    d:{id:'Belum dikurangi potongan tiket pulang-pergi ¥200 pada catatan ※1.',en:'This forgets the ¥200 round-trip discount in footnote 1.'},
   },
  },
  {
   id:'N5-R09-Q3',
   skill:'match',
   prompt:'この案内[あんない]について、正[ただ]しいものはどれですか。',
   promptTranslation:{id:'Manakah pernyataan yang benar mengenai panduan ini?',en:'Which statement is true about this bus guide?'},
   options:[
    {id:'a',text:'月曜日[げつようび]が平日[へいじつ]でも、毎日[まいにち]バスに乗[の]れる。'},
    {id:'b',text:'切符[きっぷ]はバスを降[お]りるときに運転手[うんてんしゅ]に払[はら]う。'},
    {id:'c',text:'バスの中[なか]で携帯電話[けいたいでんわ]を使[つか]って電話[でんわ]をかけてはいけない。'},
    {id:'d',text:'③ 昼[ひる]便[びん]は海[うみ]の公園[こうえん]にも止[と]まる。'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e3'],
   explanation:{
    id:'Catatan ※3 melarang berbicara keras dan menelepon di dalam bus (電話をかけたりしないでください).',
    en:'Footnote 3 asks passengers not to speak loudly or make phone calls inside the bus.',
   },
   optionFeedback:{
    a:{id:'Salah. Header menyebut bus hanya beroperasi Sabtu, Minggu, dan hari libur nasional (土・日・祝日のみ運転).',en:'False. The header states the bus operates only on Saturdays, Sundays, and holidays.'},
    b:{id:'Salah. Tiket harus dibeli di loket stasiun SEBELUM naik bus.',en:'False. Tickets must be bought at the station counter BEFORE boarding.'},
    c:{id:'Tepat! Parafrase langsung dari larangan menelepon pada catatan ※3.',en:'Correct! Directly paraphrases the phone-call prohibition in footnote 3.'},
    d:{id:'Salah. Bus ③ adalah layanan langsung ke Museum Seni (美術館直行), tidak singgah di Taman Laut.',en:'False. Bus ③ goes direct to the Art Museum without stopping at Seaside Park.'},
   },
  },
 ],
};
