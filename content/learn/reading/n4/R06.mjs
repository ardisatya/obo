export default {
 id:'N4-R06',
 genre:'info',
 format:'flyer',
 unitRange:{from:'U11',to:'U15',label:{id:'Unit 11–15',en:'Units 11–15'}},
 title:{id:'Lowongan Kerja Paruh Waktu Kafe & Toko Buku',en:'Cafe & Bookstore Part-Time Job Flyer'},
 subtitle:{id:'Selebaran lowongan kerja paruh waktu lengkap dengan shift, upah, dan syarat melamar.',en:'A classic JLPT-style part-time job posting with shifts, hourly wages, and rules.'},
 estimatedMinutes:4,
 documentHeader:{
  badge:'アルバイト募集[ぼしゅう]',
  title:'ブックカフェ「もり」スタッフ募集[ぼしゅう]',
  date:'勤務地[きんむち]：みどり駅[えき]から徒歩[とほ]3分[ぷん]',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {text:'本[ほん]とコーヒーが好[す]きな方[かた]、いっしょに働[はたら]きませんか。学生[がくせい]や未経験者[みけいけんしゃ]も歓迎[かんげい]します。'},
   ],
   translation:{
    id:'Bagi Anda yang menyukai buku dan kopi, maukah bekerja bersama kami? Pelajar dan pelamar tanpa pengalaman juga disambut.',
    en:'If you love books and coffee, would you like to work with us? Students and people without experience are welcome too.',
   },
  },
  {
   type:'table',
   id:'t1',
   caption:'シフト・時給[じきゅう]一覧[いちらん]',
   headers:['シフト','時間[じかん]','時給[じきゅう]','仕事[しごと]・条件[じょうけん]'],
   rows:[
    {
     id:'r1',
     cells:[
      [{id:'j1',text:'① 早朝[そうちょう]カフェ'}],
      [{text:'7:00〜11:00'}],
      [{text:'1,250円[えん]'}],
      [{text:'コーヒー作[づく]り・開店[かいてん]準備[じゅんび]（未経験[みけいけん]可[か]）'}],
     ],
     translation:{id:'① Kafe Pagi · 07:00–11:00 · ¥1.250/jam · Membuat kopi & persiapan buka (tanpa pengalaman boleh)',en:'① Early Morning Cafe · 7:00–11:00 · ¥1,250/hr · Making coffee & opening prep (no experience OK)'},
    },
    {
     id:'r2',
     cells:[
      [{id:'j2',text:'② 昼[ひる]の本屋[ほんや]レジ'}],
      [{text:'12:00〜17:00'}],
      [{text:'1,150円[えん]'}],
      [{text:'本[ほん]の販売[はんばい]・棚[たな]の整理[せいり]（週[しゅう]3日[みっか]以上[いじょう]）'}],
     ],
     translation:{id:'② Kasir Toko Buku Siang · 12:00–17:00 · ¥1.150/jam · Penjualan buku & penataan rak (min. 3 hari/minggu)',en:'② Daytime Bookstore Register · 12:00–17:00 · ¥1,150/hr · Book sales & shelving (3+ days/week)'},
    },
    {
     id:'r3',
     cells:[
      [{id:'j3',text:'③ 週末[しゅうまつ]スタッフ'}],
      [{text:'土[ど]・日[にち] 13:00〜19:00'}],
      [{text:'1,300円[えん]'}],
      [{text:'接客[せっきゃく]全般[ぜんぱん]（接客[せっきゃく]経験[けいけん]がある方[かた]）'}],
     ],
     translation:{id:'③ Staf Akhir Pekan · Sab & Min 13:00–19:00 · ¥1.300/jam · Pelayanan pelanggan umum (harus berpengalaman melayani pelanggan)',en:'③ Weekend Staff · Sat & Sun 13:00–19:00 · ¥1,300/hr · General customer service (customer service experience required)'},
    },
   ],
  },
  {
   type:'notes',
   id:'n1',
   title:'応募[おうぼ]・待遇[たいぐう]について',
   items:[
    {
     id:'note1',
     spans:[{id:'e_j1',text:'※ 交通費[こうつうひ]は一日[いちにち]500円[えん]まで支給[しきゅう]します。制服[せいふく]は店[みせ]で貸[か]し出[だ]します。'}],
     translation:{id:'※ Biaya transportasi ditanggung hingga ¥500 per hari. Seragam dipinjamkan oleh toko.',en:'※ Commuting expenses are reimbursed up to ¥500/day. Uniforms are lent by the shop.'},
    },
    {
     id:'note2',
     spans:[{id:'e_j2',text:'※ 最初[さいしょ]の一か月[いっかげつ]は研修[けんしゅう]期間[きかん]のため、どのシフトも時給[じきゅう]が50円[えん]低[ひく]くなります。'}],
     translation:{id:'※ Selama bulan pertama adalah masa pelatihan, sehingga upah per jam semua shift lebih rendah ¥50.',en:'※ The first month is a training period, so the hourly wage is ¥50 lower for all shifts.'},
    },
    {
     id:'note3',
     spans:[{id:'e_j3',text:'※ 応募[おうぼ]はお店のホームページから行[おこな]ってください。面接[めんせつ]の日[ひ]はメールでお知[し]らせします。'}],
     translation:{id:'※ Silakan melamar melalui situs web toko. Tanggal wawancara akan diberitahukan lewat email.',en:'※ Please apply via the shop’s website. Interview dates will be sent by email.'},
    },
   ],
  },
 ],
 glossary:[
  {term:'時給',reading:'じきゅう',meaning:{id:'upah per jam',en:'hourly wage'}},
  {term:'未経験',reading:'みけいけん',meaning:{id:'belum berpengalaman',en:'no prior experience'}},
  {term:'交通費',reading:'こうつうひ',meaning:{id:'biaya transportasi',en:'commuting expenses'}},
  {term:'研修期間',reading:'けんしゅうきかん',meaning:{id:'masa pelatihan / training',en:'training period'}},
 ],
 grammarLinks:[
  {objectiveId:'G085',pattern:'〜たことがある',note:{id:'Konsep syarat pengalaman kerja pada shift ③ (接客経験がある方).',en:'Relates to having prior work experience required for Shift ③.'}},
  {objectiveId:'G066',pattern:'〜ため',note:{id:'Menyatakan sebab resmi pemotongan upah masa training (研修期間のため).',en:'Gives the formal reason for the lower training wage.'}},
  {objectiveId:'G015',pattern:'〜ことができる',note:{id:'Mencocokkan shift yang dapat dipilih berdasarkan ketersediaan & pengalaman pelamar.',en:'Matching shifts an applicant can qualify for.'}},
 ],
 questions:[
  {
   id:'N4-R06-Q1',
   skill:'info-search',
   prompt:'大学生[だいがくせい]のリンさんは平日[へいじつ]の午後[ごご]は授業[じゅぎょう]がありますが、朝[あさ]の十[じゅう]一時[いちじ]までなら働[はたら]けます。アルバイトは初[はじ]めてです。リンさんが応募[おうぼ]できるシフトはどれですか。',
   options:[
    {id:'a',text:'① 早朝[そうちょう]カフェ'},
    {id:'b',text:'② 昼[ひる]の本屋[ほんや]レジ'},
    {id:'c',text:'③ 週末[しゅうまつ]スタッフ'},
    {id:'d',text:'応募[おうぼ]できるシフトはない'},
   ],
   correctOptionId:'a',
   evidenceSpanIds:['j1'],
   explanation:{
    id:'Shift ① (7:00–11:00) cocok dengan waktu luang Lin sampai pukul 11.00 dan terbuka bagi pelamar tanpa pengalaman (未経験可).',
    en:'Shift ① (7:00–11:00) matches Lin’s availability until 11:00 and welcomes applicants without experience.',
   },
   optionFeedback:{
    a:{id:'Tepat! Jam 07:00–11:00 selesai sebelum kuliah siang dan tidak mensyaratkan pengalaman.',en:'Correct! 7:00–11:00 fits before afternoon classes and requires no experience.'},
    b:{id:'Shift ② dimulai pukul 12:00–17:00, bentrok dengan jadwal kuliah siang Lin.',en:'Shift ② runs 12:00–17:00, conflicting with afternoon classes.'},
    c:{id:'Shift ③ mensyaratkan pengalaman pelayanan pelanggan (接客経験がある方), padahal ini kerja paruh waktu pertama Lin.',en:'Shift ③ requires customer service experience, whereas this is Lin’s first part-time job.'},
    d:{id:'Lin memenuhi seluruh syarat untuk shift ①.',en:'Lin meets every requirement for Shift ①.'},
   },
  },
  {
   id:'N4-R06-Q2',
   skill:'info-search',
   prompt:'①の早朝[そうちょう]カフェで働[はたら]き始[はじ]めた人[ひと]の、最初[さいしょ]の一か月[いっかげつ]の時給[じきゅう]はいくらですか。',
   options:[
    {id:'a',text:'1,150円[えん]'},
    {id:'b',text:'1,200円[えん]'},
    {id:'c',text:'1,250円[えん]'},
    {id:'d',text:'1,300円[えん]'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['j1','e_j2'],
   explanation:{
    id:'Upah normal shift ① adalah ¥1.250/jam. Catatan ※ kedua menyebut selama 1 bulan masa pelatihan upah lebih rendah ¥50, sehingga menjadi ¥1.200/jam.',
    en:'Shift ① pays ¥1,250/hr normally. Footnote 2 reduces hourly pay by ¥50 during the first-month training period, making it ¥1,200/hr.',
   },
   optionFeedback:{
    a:{id:'¥1.150 adalah upah reguler shift ②, bukan shift ① saat masa pelatihan.',en:'¥1,150 is the regular wage for Shift ②, not Shift ① during training.'},
    b:{id:'Tepat! ¥1.250 dikurangi ¥50 masa pelatihan = ¥1.200.',en:'Correct! ¥1,250 minus the ¥50 training reduction equals ¥1,200.'},
    c:{id:'Jebakan catatan kaki ※! ¥1.250 adalah upah reguler setelah masa pelatihan 1 bulan selesai.',en:'Footnote trap! ¥1,250 is the regular wage after the 1-month training period.'},
    d:{id:'¥1.300 adalah upah reguler shift ③ (akhir pekan).',en:'¥1,300 is the regular wage for Shift ③ (weekend).'},
   },
  },
  {
   id:'N4-R06-Q3',
   skill:'match',
   prompt:'この募集[ぼしゅう]案内[あんない]について、正[ただ]しいものはどれですか。',
   options:[
    {id:'a',text:'制服[せいふく]は自分[じぶん]で買[か]わなければならない。'},
    {id:'b',text:'交通費[こうつうひ]は全額[ぜんがく]いくらでも支給[しきゅう]される。'},
    {id:'c',text:'ホームページから応募[おうぼ]すると、面接[めんせつ]の日[ひ]がメールで届[とど]く。'},
    {id:'d',text:'店[みせ]に直接[ちょくせつ]電話[でんわ]して応募[おうぼ]する。'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e_j1','e_j3'],
   explanation:{
    id:'Catatan ※ ketiga menyatakan lamaran dikirim lewat situs web toko dan jadwal wawancara akan diinformasikan melalui email.',
    en:'Footnote 3 states applicants apply via the shop’s website and interview dates are notified by email.',
   },
   optionFeedback:{
    a:{id:'Seragam dipinjamkan oleh toko (制服は店で貸し出します), tidak perlu membeli sendiri.',en:'Uniforms are lent by the shop, so you do not have to buy one.'},
    b:{id:'Biaya transportasi ada batas maksimal ¥500 per hari (一日500円まで), bukan tanpa batas.',en:'Commuting expenses are capped at ¥500/day, not unlimited.'},
    c:{id:'Tepat! Sesuai langsung dengan catatan ※ ketiga.',en:'Correct! Matches the third footnote directly.'},
    d:{id:'Lamaran dilakukan lewat situs web toko, bukan telepon.',en:'Applications are made via the website, not by phone.'},
   },
  },
 ],
};
