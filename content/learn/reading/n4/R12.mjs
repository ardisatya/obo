export default {
 id:'N4-R12',
 genre:'info',
 format:'flyer',
 unitRange:{from:'U06',to:'U20',label:{id:'Unit 06–20',en:'Units 06–20'}},
 title:{id:'Perbandingan 4 Paket Wisata Kereta & Onsen',en:'Comparison of 4 Train & Hot Spring Tour Plans'},
 subtitle:{id:'Brosur paket wisata lengkap dengan tarif hari biasa/akhir pekan, diskon pesan awal, dan syarat anak.',en:'A travel flyer comparing 4 hot spring plans with weekend surcharges, early-bird discounts, and child rules.'},
 estimatedMinutes:5,
 documentHeader:{
  badge:'旅行[りょこう]プラン',
  title:'あおば鉄道[てつどう]・冬[ふゆ]の温泉[おんせん]きっぷ比較[ひかく]案内[あんない]',
  date:'12月[じゅうにがつ]1日[ついたち]〜2月[にがつ]28日[にじゅうはちにち]',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {text:'往復[おうふく]電車[でんしゃ]きっぷと温泉[おんせん]がセットになったお得[とく]なプランです。ご利用[りよう]の三日前[みっかまえ]までに駅[えき]かネットでご予約[よやく]ください。'},
   ],
   translation:{
    id:'Ini adalah paket hemat gabungan tiket kereta pulang-pergi dan pemandian air panas. Harap memesan di stasiun atau secara online paling lambat 3 hari sebelum pemakaian.',
    en:'These value packages combine round-trip train tickets and hot spring access. Please book at the station or online at least 3 days before use.',
   },
  },
  {
   type:'table',
   id:'t1',
   caption:'プラン一覧[いちらん]（大人[おとな]一名[いちめい]・平日[へいじつ]料金[りょうきん]）',
   headers:['プラン','内容[ないよう]','料金[りょうきん]','条件[じょうけん]'],
   rows:[
    {
     id:'r1',
     cells:[
      [{id:'t1r1',text:'① 日帰[ひがえ]り軽食[けいしょく]'}],
      [{text:'往復[おうふく]＋温泉[おんせん]＋ランチ'}],
      [{text:'4,500円[えん]'}],
      [{text:'平日[へいじつ]のみ・1名[めい]から'}],
     ],
     translation:{id:'1. Harian Makan Siang · PP + Onsen + Makan siang · ¥4.500 · Hari kerja saja, mulai 1 orang',en:'1. Day-Trip Lunch · Round-trip + Onsen + Lunch · ¥4,500 · Weekdays only, from 1 person'},
    },
    {
     id:'r2',
     cells:[
      [{id:'t1r2',text:'② 日帰[ひがえ]りゆったり'}],
      [{text:'往復[おうふく]＋温泉[おんせん]＋個室[こしつ]休憩[きゅうけい]'}],
      [{text:'6,000円[えん]'}],
      [{text:'毎日[まいにち]OK・2名[めい]以上[いじょう]'}],
     ],
     translation:{id:'2. Harian Santai · PP + Onsen + Ruang istirahat privat · ¥6.000 · Setiap hari, min. 2 orang',en:'2. Relaxed Day-Trip · Round-trip + Onsen + Private rest room · ¥6,000 · Daily, 2+ people'},
    },
    {
     id:'r3',
     cells:[
      [{id:'t1r3',text:'③ 一泊[いっぱく]二食[にしょく]'}],
      [{text:'往復[おうふく]＋宿泊[しゅくはく]＋朝夕食[ちょうゆうしょく]'}],
      [{text:'15,000円[えん]'}],
      [{text:'毎日[まいにち]OK・1名[めい]から'}],
     ],
     translation:{id:'3. Menginap 1 Malam · PP + Hotel + Sarapan & makan malam · ¥15.000 · Setiap hari, mulai 1 orang',en:'3. Overnight Stay · Round-trip + Stay + 2 meals · ¥15,000 · Daily, from 1 person'},
    },
    {
     id:'r4',
     cells:[
      [{id:'t1r4',text:'④ 大人[おとな]の静[しず]か旅[たび]'}],
      [{text:'往復[おうふく]＋貸切[かしきり]温泉[おんせん]＋夕食[ゆうしょく]'}],
      [{text:'9,000円[えん]'}],
      [{text:'毎日[まいにち]OK・中学生[ちゅうがくせい]以上[いじょう]'}],
     ],
     translation:{id:'4. Wisata Tenang Dewasa · PP + Onsen privat + Makan malam · ¥9.000 · Setiap hari, min. SMP',en:'4. Quiet Adult Trip · Round-trip + Private bath + Dinner · ¥9,000 · Daily, junior high & up'},
    },
   ],
  },
  {
   type:'notes',
   id:'n1',
   title:'料金[りょうきん]・ご利用[りよう]の注意[ちゅうい]',
   items:[
    {
     id:'note1',
     spans:[{id:'e1',text:'※ 土[ど]・日[にち]・祝日[しゅくじつ]に利用[りよう]する場合[ばあい]は、大人[おとな]一名[いちめい]につき1,000円[えん]追加[ついか]となります（小学生[しょうがくせい]は追加[ついか]なし）。'}],
     translation:{id:'※ Jika digunakan pada Sabtu, Minggu, atau hari libur, ada tambahan ¥1.000 per orang dewasa (siswa SD tidak kena tambahan).',en:'※ Using a plan on weekends or holidays adds ¥1,000 per adult (no surcharge for elementary school children).'},
    },
    {
     id:'note2',
     spans:[{id:'e2',text:'※ 小学生[しょうがくせい]はどのプランも大人[おとな]平日[へいじつ]料金[りょうきん]の半額[はんがく]です（④は小学生[しょうがくせい]不可[ふか]）。'}],
     translation:{id:'※ Siswa SD membayar setengah dari tarif hari biasa dewasa untuk semua paket (paket ④ tidak untuk siswa SD).',en:'※ Elementary school children pay half the adult weekday rate on any eligible plan (④ excludes elementary school children).'},
    },
    {
     id:'note3',
     spans:[{id:'e3',text:'※ ネットで二週間[にしゅうかん]前[まえ]までに予約[よやく]した場合[ばあい]は、合計[ごうけい]金額[きんがく]から1,000円[えん]引[び]きになります。'}],
     translation:{id:'※ Jika memesan secara online paling lambat 2 minggu sebelumnya, total biaya mendapat potongan ¥1.000.',en:'※ Booking online at least 2 weeks in advance takes ¥1,000 off the total price.'},
    },
    {
     id:'note4',
     spans:[{id:'e4',text:'※ 駅[えき]から温泉[おんせん]までの無料[むりょう]送迎[そうげい]バスを利用[りよう]したい方[かた]は、予約時[よやくじ]に必[かなら]ず申[もう]し出[で]てください。'}],
     translation:{id:'※ Bagi yang ingin menggunakan bus antar-jemput gratis dari stasiun ke onsen, wajib memberi tahu saat pemesanan.',en:'※ Those wishing to use the free shuttle bus from the station to the hot spring must request it when booking.'},
    },
   ],
  },
 ],
 glossary:[
  {term:'日帰り',reading:'ひがえり',meaning:{id:'perjalanan pulang hari (tanpa menginap)',en:'day trip (no overnight stay)'}},
  {term:'個室',reading:'こしつ',meaning:{id:'ruang privat / kamar tersendiri',en:'private room'}},
  {term:'貸切',reading:'かしきり',meaning:{id:'sewa khusus/privat',en:'reserved for private use'}},
  {term:'送迎バス',reading:'そうげいバス',meaning:{id:'bus antar-jemput',en:'shuttle bus'}},
 ],
 grammarLinks:[
  {objectiveId:'G136',pattern:'〜場合は',note:{id:'Menetapkan biaya tambahan akhir pekan & diskon pesan awal (利用する場合は / 予約した場合は).',en:'Specifies conditions for weekend surcharges and early-bird discounts.'}},
  {objectiveId:'G043',pattern:'〜たら',note:{id:'Menilai kombinasi syarat paket dalam skenario wisata.',en:'Helps evaluate conditional tour eligibility.'}},
  {objectiveId:'G129',pattern:'お＋Vます-stem＋ください',note:{id:'Instruksi pemesanan sopan (ご予約ください).',en:'Polite booking instruction.'}},
 ],
 questions:[
  {
   id:'N4-R12-Q1',
   skill:'info-search',
   prompt:'大人[おとな]一人[ひとり]と小学生[しょうがくせい]一人[ひとり]が土曜日[どようび]に日帰[ひがえ]りで温泉[おんせん]へ行[い]きたいです。どのプランを申[もう]し込[こ]めますか。',
   options:[
    {id:'a',text:'① 日帰[ひがえ]り軽食[けいしょく]'},
    {id:'b',text:'② 日帰[ひがえ]りゆったり'},
    {id:'c',text:'③ 一泊[いっぱく]二食[にしょく]'},
    {id:'d',text:'④ 大人[おとな]の静[しず]か旅[たび]'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['t1r1','t1r2','t1r3','t1r4','e2'],
   explanation:{
    id:'① hanya hari kerja (bukan Sabtu), ③ menginap 1 malam (bukan pulang hari), dan ④ minimal SMP (siswa SD tidak boleh). Hanya ② yang bisa hari Sabtu, pulang hari, minimal 2 orang (1 dewasa + 1 anak = 2 orang), dan boleh siswa SD.',
    en:'① is weekdays only, ③ is overnight, and ④ excludes elementary school children. Only ② fits Saturday, day-trip, 2 people total, and allows an elementary school child.',
   },
   optionFeedback:{
    a:{id:'Gugur di syarat hari! ① hanya berlaku hari kerja (平日のみ), sedangkan mereka pergi hari Sabtu.',en:'Fails day constraint! ① is weekdays only, not Saturday.'},
    b:{id:'Tepat! ② memenuhi semua syarat: buka hari Sabtu, pulang hari, jumlah 2 orang, dan memperbolehkan siswa SD.',en:'Correct! ② satisfies Saturday, day-trip, 2-person minimum, and child eligibility.'},
    c:{id:'Gugur di durasi! ③ adalah paket menginap 1 malam, sedangkan mereka ingin pulang hari (日帰り).',en:'Fails duration constraint! ③ is an overnight stay, not a day trip.'},
    d:{id:'Gugur di syarat usia! ④ khusus SMP ke atas (中学生以上・小学生不可).',en:'Fails age constraint! ④ excludes elementary school children.'},
   },
  },
  {
   id:'N4-R12-Q2',
   skill:'info-search',
   prompt:'問題[もんだい]1の二人[ふたり]（大人[おとな]一人[ひとり]・小学生[しょうがくせい]一人[ひとり]）が、土曜日[どようび]の三週間[さんしゅうかん]前[まえ]にネットで②を予約[よやく]します。合計[ごうけい]はいくらですか。',
   options:[
    {id:'a',text:'8,000円[えん]'},
    {id:'b',text:'9,000円[えん]'},
    {id:'c',text:'10,000円[えん]'},
    {id:'d',text:'11,000円[えん]'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['t1r2','e1','e2','e3'],
   explanation:{
    id:'Dewasa hari biasa ¥6.000 + tambahan Sabtu ¥1.000 = ¥7.000. Siswa SD setengah tarif hari biasa = ¥3.000 (tanpa tambahan akhir pekan, catatan ※1 & ※2). Subtotal ¥10.000 − diskon pesan online 2+ minggu sebelumnya ¥1.000 (catatan ※3) = ¥9.000.',
    en:'Adult ¥6,000 + ¥1,000 weekend surcharge = ¥7,000. Child half weekday rate = ¥3,000 (no weekend surcharge). Subtotal ¥10,000 − ¥1,000 early online booking discount = ¥9,000.',
   },
   optionFeedback:{
    a:{id:'Terlalu murah — kemungkinan lupa menambahkan biaya akhir pekan ¥1.000 untuk dewasa.',en:'Too low — misses the ¥1,000 weekend surcharge for the adult.'},
    b:{id:'Tepat! (¥6.000 + ¥1.000) + ¥3.000 − ¥1.000 (diskon pesan awal online) = ¥9.000.',en:'Correct! (¥6,000 + ¥1,000) + ¥3,000 − ¥1,000 (early online discount) = ¥9,000.'},
    c:{id:'Belum dikurangi diskon pesan online minimal 2 minggu sebelumnya sebesar ¥1.000 (catatan ※3), atau menambah biaya Sabtu pada anak SD.',en:'Forgets the ¥1,000 early online discount (footnote 3) or mistakenly adds weekend surcharge to the child.'},
    d:{id:'Terlalu mahal — anak SD tidak kena biaya tambahan akhir pekan, dan diskon pesan awal ¥1.000 belum dihitung.',en:'Too high — elementary school children have no weekend surcharge, and the ¥1,000 early discount applies.'},
   },
  },
  {
   id:'N4-R12-Q3',
   skill:'match',
   prompt:'この案内[あんない]について、正[ただ]しいものはどれですか。',
   options:[
    {id:'a',text:'駅[えき]の窓口[まどぐち]で三週間[さんしゅうかん]前[まえ]に予約[よやく]しても、1,000円[えん]引[び]きになる。'},
    {id:'b',text:'無料[むりょう]送迎[そうげい]バスを使[つか]いたい場合[ばあい]は、予約[よやく]するときに伝[つた]えておく必要[ひつよう]がある。'},
    {id:'c',text:'利用[りよう]したい日[ひ]の前日[ぜんじつ]に駅[えき]へ行[い]けば、どのプランも予約[よやく]できる。'},
    {id:'d',text:'一人[ひとり]で日帰[ひがえ]りの旅[たび]をしたい人[ひと]は、日曜日[にちようび]でも①を申[もう]し込[こ]める。'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['e4'],
   explanation:{
    id:'Catatan ※4 menegaskan bahwa pengguna yang ingin naik bus antar-jemput gratis dari stasiun ke onsen wajib memberi tahu saat pemesanan (予約時に必ず申し出てください).',
    en:'Footnote 4 requires anyone wanting the free shuttle bus to notify them at booking time.',
   },
   optionFeedback:{
    a:{id:'Jebakan jalur pemesanan! Diskon ¥1.000 di catatan ※3 khusus untuk pemesanan lewat INTERNET (ネットで…予約した場合).',en:'Channel trap! The ¥1,000 discount in footnote 3 is for ONLINE bookings only.'},
    b:{id:'Tepat! Sesuai langsung dengan aturan bus antar-jemput pada catatan ※4.',en:'Correct! Directly matches the shuttle bus rule in footnote 4.'},
    c:{id:'Salah! Paragraf 1 mensyaratkan pemesanan paling lambat 3 hari sebelumnya (三日前までに).',en:'False! Paragraph 1 requires booking at least 3 days in advance.'},
    d:{id:'Salah! Paket ① hanya berlaku pada hari kerja (平日のみ), bukan hari Minggu.',en:'False! Plan ① is weekdays only, not Sunday.'},
   },
  },
 ],
};
