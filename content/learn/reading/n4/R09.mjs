export default {
 id:'N4-R09',
 genre:'info',
 format:'guide',
 unitRange:{from:'U16',to:'U20',label:{id:'Unit 16–20',en:'Units 16–20'}},
 title:{id:'Panduan Pendaftaran & Pembatalan Kursus Bahasa',en:'Language Course Registration & Cancellation Guide'},
 subtitle:{id:'Tabel 4 kelas warga lengkap dengan prosedur resmi, kuota, dan aturan pengembalian biaya.',en:'Official table of 4 civic language courses with enrollment procedures, quotas, and refund rules.'},
 estimatedMinutes:5,
 documentHeader:{
  badge:'ご利用[りよう]案内[あんない]',
  title:'さくら市民[しみん]語学[ごがく]講座[こうざ]・申[もう]し込[こ]みガイド',
  date:'秋学期[あきがっき]（10月[じゅうがつ]〜12月[じゅうにがつ]）',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {text:'市内[しない]に住[す]んでいる方[かた]、または市内[しない]で働[はたら]いている方[かた]が申[もう]し込[こ]めます。各[かく]クラスは全[ぜん]10回[じっかい]です。'},
   ],
   translation:{
    id:'Warga yang tinggal di dalam kota atau bekerja di dalam kota dapat mendaftar. Setiap kelas terdiri dari total 10 pertemuan.',
    en:'Residents living or working in the city may apply. Each course consists of 10 sessions in total.',
   },
  },
  {
   type:'table',
   id:'t1',
   caption:'開講[かいこう]クラス一覧[いちらん]',
   headers:['クラス','曜日[ようび]・時間[じかん]','受講料[じゅこうりょう]','対象[たいしょう]・定員[ていいん]'],
   rows:[
    {
     id:'r1',
     cells:[
      [{id:'t1r1',text:'① やさしい英会話[えいかいわ]'}],
      [{text:'火[か] 19:00〜20:30'}],
      [{text:'10,000円[えん]'}],
      [{text:'初心者[しょしんしゃ]・15名[めい]'}],
     ],
     translation:{id:'1. Percakapan Inggris Dasar · Sel 19:00–20:30 · ¥10.000 · Pemula, 15 orang',en:'1. Easy English · Tue 19:00–20:30 · ¥10,000 · Beginners, 15 seats'},
    },
    {
     id:'r2',
     cells:[
      [{id:'t1r2',text:'② ビジネス英語[えいご]'}],
      [{text:'木[もく] 19:00〜20:30'}],
      [{text:'12,000円[えん]'}],
      [{text:'経験者[けいけんしゃ]・12名[めい]'}],
     ],
     translation:{id:'2. Inggris Bisnis · Kam 19:00–20:30 · ¥12.000 · Berpengalaman, 12 orang',en:'2. Business English · Thu 19:00–20:30 · ¥12,000 · Experienced, 12 seats'},
    },
    {
     id:'r3',
     cells:[
      [{id:'t1r3',text:'③ 旅行[りょこう]の韓国語[かんこくご]'}],
      [{text:'土[ど] 10:00〜11:30'}],
      [{text:'10,000円[えん]'}],
      [{text:'初心者[しょしんしゃ]・15名[めい]'}],
     ],
     translation:{id:'3. Korea untuk Wisata · Sab 10:00–11:30 · ¥10.000 · Pemula, 15 orang',en:'3. Travel Korean · Sat 10:00–11:30 · ¥10,000 · Beginners, 15 seats'},
    },
    {
     id:'r4',
     cells:[
      [{id:'t1r4',text:'④ オンライン日本語[にほんご]'}],
      [{text:'日[にち] 14:00〜15:30'}],
      [{text:'8,000円[えん]'}],
      [{text:'だれでも・20名[めい]'}],
     ],
     translation:{id:'4. Bahasa Jepang Online · Min 14:00–15:30 · ¥8.000 · Siapa saja, 20 orang',en:'4. Online Japanese · Sun 14:00–15:30 · ¥8,000 · Open to all, 20 seats'},
    },
   ],
  },
  {
   type:'notes',
   id:'n1',
   title:'申[もう]し込[こ]み・キャンセルの規則[きそく]',
   items:[
    {
     id:'note1',
     spans:[{id:'e1',text:'※ 申[もう]し込[こ]み後[ご]、三日[みっか]以内[いない]に確認[かくにん]メールが届[とど]くはずです。届[とど]かない場合[ばあい]は、電話[でんわ]でご連絡[れんらく]ください。'}],
     translation:{id:'※ Setelah mendaftar, email konfirmasi seharusnya tiba dalam 3 hari. Apabila tidak tiba, silakan hubungi kami via telepon.',en:'※ A confirmation email should arrive within 3 days of applying. If it does not arrive, please contact us by phone.'},
    },
    {
     id:'note2',
     spans:[{id:'e2',text:'※ テキスト代[だい]（2,000円[えん]）は受講料[じゅこうりょう]に含[ふく]まれていません。初日[しょにち]に現金[げんきん]でお支払[しはら]いください（④はテキスト無料[むりょう]）。'}],
     translation:{id:'※ Biaya buku paket (¥2.000) belum termasuk biaya kursus. Harap bayar tunai pada hari pertama (kelas ④ buku gratis).',en:'※ Textbook fee (¥2,000) is not included in tuition. Pay in cash on day one (textbook is free for ④).'},
    },
    {
     id:'note3',
     spans:[{id:'e3',text:'※ 開講日[かいこうび]の一週間[いっしゅうかん]前[まえ]までにキャンセルした場合[ばあい]は全額[ぜんがく]返金[へんきん]します。六日前[むいかまえ]から前日[ぜんじつ]までの場合[ばあい]は半額[はんがく]返金[へんきん]となり、当日[とうじつ]以降[いこう]は返金[へんきん]できません。'}],
     translation:{id:'※ Jika membatalkan paling lambat 1 minggu sebelum hari mulai, dana dikembalikan penuh. Jika 6 hari hingga 1 hari sebelumnya, dikembalikan setengahnya; mulai hari H tidak dapat dikembalikan.',en:'※ Canceling at least 1 week before the start date receives a full refund. From 6 days to 1 day before, half is refunded; no refund from the start day onward.'},
    },
    {
     id:'note4',
     spans:[{id:'e4',text:'※ 申込者[もうしこみしゃ]が五名[ごめい]未満[みまん]のクラスは開講[かいこう]中止[ちゅうし]となります。その場合[ばあい]は、別[べつ]のクラスへ移[うつ]るか全額[ぜんがく]返金[へんきん]を選[えら]べます。'}],
     translation:{id:'※ Kelas dengan pendaftar kurang dari 5 orang akan dibatalkan. Dalam kasus tersebut, peserta dapat memilih pindah ke kelas lain atau pengembalian dana penuh.',en:'※ Classes with fewer than 5 applicants will be canceled. In that case, you may transfer to another class or receive a full refund.'},
    },
   ],
  },
 ],
 glossary:[
  {term:'受講料',reading:'じゅこうりょう',meaning:{id:'biaya kursus/pelatihan',en:'course tuition fee'}},
  {term:'返金',reading:'へんきん',meaning:{id:'pengembalian uang (refund)',en:'refund'}},
  {term:'未満',reading:'みまん',meaning:{id:'kurang dari (tidak termasuk angka tsb.)',en:'less than; under'}},
  {term:'開講',reading:'かいこう',meaning:{id:'pembukaan/penyelenggaraan kelas',en:'start/opening of a course'}},
 ],
 grammarLinks:[
  {objectiveId:'G136',pattern:'〜場合は',note:{id:'Menetapkan prosedur resmi bila suatu kasus terjadi (届かない場合は / キャンセルした場合は / その場合は).',en:'Sets official procedures for specific cases (if not received / if canceled).'}},
  {objectiveId:'G134',pattern:'〜はずだ',note:{id:'Perkiraan wajar pengiriman email konfirmasi (三日以内に届くはずです).',en:'Logical expectation that confirmation email arrives within 3 days.'}},
  {objectiveId:'G129',pattern:'お＋Vます-stem＋ください',note:{id:'Permintaan hormat resmi dalam panduan (ご連絡ください / お支払いください).',en:'Respectful instructions in official guides.'}},
 ],
 questions:[
  {
   id:'N4-R09-Q1',
   skill:'info-search',
   prompt:'隣[となり]の市[し]に住[す]んでいるがさくら市[し]の会社[かいしゃ]で働[はたら]いているキムさんは、英語[えいご]の初心者[しょしんしゃ]で、平日[へいじつ]の夜[よる]しか時間[じかん]がありません。キムさんが申[もう]し込[こ]めるクラスと初日[しょにち]までにかかる合計[ごうけい]金額[きんがく]はどれですか。',
   options:[
    {id:'a',text:'① やさしい英会話[えいかいわ]・10,000円[えん]'},
    {id:'b',text:'① やさしい英会話[えいかいわ]・12,000円[えん]'},
    {id:'c',text:'② ビジネス英語[えいご]・14,000円[えん]'},
    {id:'d',text:'市外[しがい]に住[す]んでいるので申[もう]し込[こ]めない'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['t1r1','e2'],
   explanation:{
    id:'Kim bekerja di Kota Sakura sehingga memenuhi syarat pendaftaran. Sebagai pemula bahasa Inggris yang bisanya malam hari kerja, kelasnya adalah ① (¥10.000) ditambah biaya buku ¥2.000 (catatan ※2) = ¥12.000.',
    en:'Kim works in Sakura City, so he is eligible. As an English beginner free only on weekday nights, he qualifies for ① (¥10,000) plus the ¥2,000 textbook fee (footnote 2) = ¥12,000.',
   },
   optionFeedback:{
    a:{id:'Belum memasukkan biaya buku paket ¥2.000 yang dibayar pada hari pertama (catatan ※2).',en:'Misses the ¥2,000 textbook fee paid on day one (footnote 2).'},
    b:{id:'Tepat! Syarat domisili/kerja terpenuhi, kelas ① cocok untuk pemula Selasa malam, total ¥10.000 + ¥2.000 = ¥12.000.',en:'Correct! Eligible via workplace, class ① fits a beginner on Tuesday night, total ¥12,000.'},
    c:{id:'Kelas ② khusus peserta berpengalaman (経験者), bukan pemula.',en:'Class ② is for experienced learners, not beginners.'},
    d:{id:'Paragraf 1 menyatakan orang yang bekerja di dalam kota (市内で働いている方) juga boleh mendaftar.',en:'Paragraph 1 says people working in the city may also apply.'},
   },
  },
  {
   id:'N4-R09-Q2',
   skill:'info-search',
   prompt:'②のクラスに申[もう]し込[こ]んで受講料[じゅこうりょう]を払[はら]った林[はやし]さんは、開講日[かいこうび]の三日前[みっかまえ]にキャンセルすることにしました。いくら返金[へんきん]されますか。',
   options:[
    {id:'a',text:'0円[えん]（返金[へんきん]なし）'},
    {id:'b',text:'5,000円[えん]'},
    {id:'c',text:'6,000円[えん]'},
    {id:'d',text:'12,000円[えん]'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['t1r2','e3'],
   explanation:{
    id:'Biaya kursus ② adalah ¥12.000. Karena pembatalan dilakukan 3 hari sebelum mulai (masuk rentang 6 hari–1 hari sebelumnya pada catatan ※3), dana dikembalikan setengahnya = ¥6.000.',
    en:'Tuition for ② is ¥12,000. Canceling 3 days before start falls in the 6-to-1-days-before window (footnote 3), yielding a half refund of ¥6,000.',
   },
   optionFeedback:{
    a:{id:'Tidak ada refund hanya berlaku mulai hari H ke atas (当日以降), bukan 3 hari sebelumnya.',en:'No refund applies only from the start day onward, not 3 days before.'},
    b:{id:'¥5.000 adalah setengah dari ¥10.000 (kelas ①/③); biaya kelas ② adalah ¥12.000.',en:'¥5,000 is half of ¥10,000; class ② tuition is ¥12,000.'},
    c:{id:'Tepat! Setengah dari ¥12.000 = ¥6.000.',en:'Correct! Half of ¥12,000 is ¥6,000.'},
    d:{id:'Pengembalian penuh (全額返金) hanya berlaku paling lambat 1 minggu sebelum mulai.',en:'A full refund requires canceling at least 1 week before the start date.'},
   },
  },
  {
   id:'N4-R09-Q3',
   skill:'match',
   prompt:'この案内[あんない]の規則[きそく]について、正[ただ]しいものはどれですか。',
   options:[
    {id:'a',text:'申[もう]し込[こ]んでから三日[みっか]たっても確認[かくにん]メールが来[こ]なければ、電話[でんわ]で問[と]い合[あ]わせる。'},
    {id:'b',text:'④のオンラインクラスでも、初日[しょにち]にテキスト代[だい]を現金[げんきん]で払[はら]う必要[ひつよう]がある。'},
    {id:'c',text:'申込者[もうしこみしゃ]が五名[ごめい]ちょうどの場合[ばあい]、そのクラスは中止[ちゅうし]になる。'},
    {id:'d',text:'クラスが中止[ちゅうし]になった場合[ばあい]、必[かなら]ず別[べつ]のクラスへ移[うつ]らなければならない。'},
   ],
   correctOptionId:'a',
   evidenceSpanIds:['e1'],
   explanation:{
    id:'Catatan ※1 menyebutkan email konfirmasi seharusnya masuk dalam 3 hari; jika tidak datang, peserta diminta menelepon (届かない場合は、電話でご連絡ください).',
    en:'Footnote 1 says confirmation email should arrive within 3 days; if not, applicants should call.',
   },
   optionFeedback:{
    a:{id:'Tepat! Parafrase langsung dari catatan ※1.',en:'Correct! Directly paraphrases footnote 1.'},
    b:{id:'Salah! Catatan ※2 secara khusus mengecualikan kelas ④: buku paket gratis (④はテキスト無料).',en:'False! Footnote 2 explicitly exempts class ④ with a free textbook.'},
    c:{id:'Jebakan makna 未満! 五名未満 berarti KURANG dari 5 orang (maksimal 4); jika tepat 5 orang, kelas tetap jalan.',en:'未満 nuance trap! 五名未満 means FEWER than 5 (4 or less); exactly 5 still runs.'},
    d:{id:'Salah! Peserta boleh MEMILIH pindah kelas ATAU pengembalian dana penuh (移るか全額返金を選べます).',en:'False! Participants may choose either a transfer or a full refund.'},
   },
  },
 ],
};
