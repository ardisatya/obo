export default {
 id:'N5-R06',
 genre:'info',
 format:'flyer',
 unitRange:{from:'U06',to:'U10',label:{id:'Unit 06–10',en:'Units 06–10'}},
 title:{id:'Panduan Tiket Museum Sains Kota',en:'City Science Museum Ticket Guide'},
 subtitle:{id:'Brosur tarif masuk, jadwal planetarium, serta catatan hari tutup dan diskon.',en:'A museum flyer with ticket tiers, planetarium times, closing days, and discounts.'},
 estimatedMinutes:3,
 documentHeader:{
  badge:'ご案内[あんない]',
  title:'みらい科学館[かがくかん]・入館[にゅうかん]案内[あんない]',
  date:'開館[かいかん]：9:30〜17:00',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {text:'みらい科学館[かがくかん]では、宇宙[うちゅう]やロボットの展示[てんじ]を見[み]ることができます。大[おお]きいプラネタリウムもあります。'},
   ],
   translation:{
    id:'Di Museum Sains Mirai Anda dapat melihat pameran luar angkasa dan robot. Tersedia juga planetarium besar.',
    en:'At Mirai Science Museum you can see space and robot exhibits. There is also a large planetarium.',
   },
  },
  {
   type:'table',
   id:'t1',
   caption:'チケット料金[りょうきん]一覧[いちらん]',
   headers:['区分[くぶん]','展示室[てんじしつ]のみ','プラネタリウム付[つ]き','備考[びこう]'],
   rows:[
    {
     id:'r1',
     cells:[
      [{id:'m1',text:'大人[おとな]（18歳[さい]以上[いじょう]）'}],
      [{text:'800円[えん]'}],
      [{text:'1,300円[えん]'}],
      [{text:'一般[いっぱん]チケット'}],
     ],
     translation:{id:'Dewasa (18+ tahun) · Ruang pameran saja ¥800 · Dengan planetarium ¥1.300 · Tiket umum',en:'Adult (18+) · Exhibits only ¥800 · With planetarium ¥1,300 · General ticket'},
    },
    {
     id:'r2',
     cells:[
      [{id:'m2',text:'中高生[ちゅうこうせい]'}],
      [{text:'500円[えん]'}],
      [{text:'900円[えん]'}],
      [{text:'学生証[がくせいしょう]が必要[ひつよう]'}],
     ],
     translation:{id:'Siswa SMP/SMA · Ruang pameran saja ¥500 · Dengan planetarium ¥900 · Wajib kartu pelajar',en:'Jr/Sr High Student · Exhibits only ¥500 · With planetarium ¥900 · Student ID required'},
    },
    {
     id:'r3',
     cells:[
      [{id:'m3',text:'小学生[しょうがくせい]以下[いか]'}],
      [{text:'無料[むりょう]'}],
      [{text:'300円[えん]'}],
      [{text:'保護者[ほごしゃ]と入館[にゅうかん]'}],
     ],
     translation:{id:'SD ke bawah · Ruang pameran saja Gratis · Dengan planetarium ¥300 · Masuk bersama wali',en:'Elementary & under · Exhibits only Free · With planetarium ¥300 · Enter with guardian'},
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
     spans:[{id:'e_m1',text:'※ 毎週[まいしゅう]月曜日[げつようび]は休館日[きゅうかんび]です。ただし、祝日[しゅくじつ]のときは開館[かいかん]して、次[つぎ]の日[ひ]が休[やす]みになります。'}],
     translation:{id:'※ Setiap hari Senin tutup. Namun jika hari libur nasional, museum buka dan tutup pada hari berikutnya.',en:'※ Closed every Monday. However, if Monday is a national holiday, the museum opens and closes the next day.'},
    },
    {
     id:'note2',
     spans:[{id:'e_m2',text:'※ 毎月[まいつき]第一[だいいち]日曜日[にちようび]は、中高生[ちゅうこうせい]も展示室[てんじしつ]が無料[むりょう]になります（プラネタリウムは別料金[べつりょうきん]）。'}],
     translation:{id:'※ Setiap Minggu pertama tiap bulan, siswa SMP/SMA juga gratis masuk ruang pameran (planetarium berbayar terpisah).',en:'※ On the first Sunday of every month, Jr/Sr high students also enter the exhibit halls for free (planetarium is separate).'},
    },
   ],
  },
 ],
 glossary:[
  {term:'展示室',reading:'てんじしつ',meaning:{id:'ruang pameran',en:'exhibition hall'}},
  {term:'無料',reading:'むりょう',meaning:{id:'gratis; bebas biaya',en:'free of charge'}},
  {term:'休館日',reading:'きゅうかんび',meaning:{id:'hari tutup (museum/perpustakaan)',en:'closed day (museum/library)'}},
  {term:'祝日',reading:'しゅくじつ',meaning:{id:'hari libur nasional',en:'national holiday'}},
 ],
 grammarLinks:[
  {objectiveId:'G054',pattern:'〜いくら',note:{id:'Menanyakan dan membandingkan tarif tiket tiap kategori pengunjung.',en:'Asking and comparing ticket prices across visitor tiers.'}},
  {objectiveId:'G035',pattern:'N + があります',note:{id:'Menyatakan fasilitas yang tersedia di museum (大きいプラネタリウムもあります).',en:'States facilities available at the museum.'}},
  {objectiveId:'G006',pattern:'〜も',note:{id:'Menambahkan kelompok yang juga gratis di Minggu pertama (中高生も無料).',en:'Adds Jr/Sr high students as also eligible for free entry.'}},
 ],
 questions:[
  {
   id:'N5-R06-Q1',
   skill:'info-search',
   prompt:'大人[おとな]一人[ひとり]と小学生[しょうがくせい]一人[ひとり]が、展示室[てんじしつ]とプラネタリウムを見[み]ます。全部[ぜんぶ]でいくらですか。',
   promptTranslation:{
    id:'Satu orang dewasa dan satu anak SD melihat ruang pameran dan planetarium. Berapa total biayanya?',
    en:'One adult and one elementary student visit both the exhibits and the planetarium. What is the total cost?',
   },
   options:[
    {id:'a',text:'800円[えん]'},
    {id:'b',text:'1,100円[えん]'},
    {id:'c',text:'1,300円[えん]'},
    {id:'d',text:'1,600円[えん]'},
   ],
   correctOptionId:'d',
   evidenceSpanIds:['m1','m3'],
   explanation:{
    id:'Tiket dengan planetarium: Dewasa ¥1.300 + anak SD ¥300 = ¥1.600.',
    en:'Tickets with planetarium: Adult ¥1,300 + Elementary student ¥300 = ¥1,600.',
   },
   optionFeedback:{
    a:{id:'¥800 hanya tiket ruang pameran dewasa tanpa planetarium.',en:'¥800 is adult exhibits-only without the planetarium.'},
    b:{id:'¥1.100 menghitung dewasa tanpa planetarium (¥800) + anak dengan planetarium (¥300).',en:'¥1,100 counts adult exhibits-only (¥800) plus child planetarium (¥300).'},
    c:{id:'Hati-hati! Anak SD gratis hanya untuk ruang pameran; jika ikut planetarium tetap membayar ¥300.',en:'Careful! Elementary students are only free for exhibits; the planetarium costs ¥300.'},
    d:{id:'Tepat! Dewasa (¥1.300) + anak SD (¥300) = ¥1.600.',en:'Correct! Adult (¥1,300) + elementary child (¥300) = ¥1,600.'},
   },
  },
  {
   id:'N5-R06-Q2',
   skill:'info-search',
   prompt:'高校生[こうこうせい]のケンさんは、第一[だいいち]日曜日[にちようび]に展示室[てんじしつ]だけを見[み]ます。いくら払[はら]いますか。',
   promptTranslation:{
    id:'Ken adalah siswa SMA yang hanya melihat ruang pameran pada hari Minggu pertama. Berapa yang ia bayar?',
    en:'Ken is a high school student visiting only the exhibit halls on the first Sunday. How much does he pay?',
   },
   options:[
    {id:'a',text:'無料[むりょう]（0円[えん]）'},
    {id:'b',text:'300円[えん]'},
    {id:'c',text:'500円[えん]'},
    {id:'d',text:'900円[えん]'},
   ],
   correctOptionId:'a',
   evidenceSpanIds:['m2','e_m2'],
   explanation:{
    id:'Catatan ※ kedua menyatakan pada hari Minggu pertama setiap bulan, siswa SMP/SMA (中高生) gratis masuk ruang pameran.',
    en:'Footnote 2 states that on the first Sunday of every month, Jr/Sr high students enter the exhibit halls for free.',
   },
   optionFeedback:{
    a:{id:'Tepat! Hari Minggu pertama membuat ruang pameran gratis untuk siswa SMP/SMA.',en:'Correct! The first Sunday grants free exhibit-hall entry to Jr/Sr high students.'},
    b:{id:'¥300 adalah tarif planetarium untuk anak SD ke bawah.',en:'¥300 is the planetarium fee for elementary children and under.'},
    c:{id:'Jebakan catatan kaki! ¥500 adalah tarif hari biasa, sedangkan di Minggu pertama menjadi gratis.',en:'Footnote trap! ¥500 is the regular fee, whereas the first Sunday is free.'},
    d:{id:'¥900 adalah tarif dengan planetarium di hari biasa.',en:'¥900 includes the planetarium on regular days.'},
   },
  },
  {
   id:'N5-R06-Q3',
   skill:'detail',
   prompt:'月曜日[げつようび]が祝日[しゅくじつ]のとき、科学館[かがくかん]はいつ休[やす]みになりますか。',
   promptTranslation:{
    id:'Jika hari Senin adalah hari libur nasional, kapan museum tutup?',
    en:'When Monday is a national holiday, when is the museum closed?',
   },
   options:[
    {id:'a',text:'日曜日[にちようび]'},
    {id:'b',text:'月曜日[げつようび]'},
    {id:'c',text:'火曜日[かようび]'},
    {id:'d',text:'その週[しゅう]は休[やす]みがない'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e_m1'],
   explanation:{
    id:'Catatan ※ pertama menyebut jika hari Senin adalah hari libur nasional, museum tetap buka dan hari berikutnya (Selasa / 火曜日) menjadi hari tutup.',
    en:'Footnote 1 says if Monday is a national holiday, the museum opens and closes the next day (Tuesday).',
   },
   optionFeedback:{
    a:{id:'Museum buka hari Minggu; hari tutup pengganti adalah hari sesudah Senin.',en:'The museum is open on Sunday; the replacement closed day is the day after Monday.'},
    b:{id:'Justru ketika Senin libur nasional, museum BUKA pada hari Senin.',en:'When Monday is a holiday, the museum stays OPEN on Monday.'},
    c:{id:'Tepat! 「次の日が休みになります」 — hari setelah Senin adalah Selasa (火曜日).',en:'Correct! “Closes the next day” means Tuesday.'},
    d:{id:'Tetap ada hari tutup pengganti pada hari berikutnya (Selasa).',en:'There is still a replacement closed day on the following day (Tuesday).'},
   },
  },
 ],
};
