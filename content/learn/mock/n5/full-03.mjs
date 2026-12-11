import {MONDAI_LABELS,makeSections} from '../shared.mjs';

export default {
 id:'N5-FULL-03',
 format:'full',
 title:{id:'Simulasi Penuh JLPT N5 · Paket 03',en:'JLPT N5 Full Mock Exam · Pack 03'},
 subtitle:{id:'Format resmi JLPT N5 · Fokus sintesis Unit 11–20 (90 menit · 67 soal)',en:'Official JLPT N5 format · Units 11–20 synthesis (90 min · 67 questions)'},
 summary:{
  id:'Paket simulasi penuh N5 ketiga (tepat 67 soal: 21+22+24) dengan porsi lebih menantang dari Unit 11–20, termasuk berita koran lokal, 言い換え類義 kalimat utuh, dan 24 soal Choukai audio offline.',
  en:'Third full JLPT N5 mock exam (exact 67 questions: 21+22+24) targeting Units 11–20, featuring a local news passage, full-sentence paraphrases, and 24 listening questions with offline audio.',
 },
 sections:makeSections({mojiSec:20*60,bunpouSec:40*60,choukaiSec:30*60}),
 clozePassages:[
  {
   id:'N5-F03-CLZ1',
   title:'日記：はじめての 奈良[なら] りょこう',
   intro:'次の文章を読んで、【1】から【4】に入る最もよいものを選んでください。',
   paragraphs:[
    'せんしゅうの どようびに、ともだちと はじめて 奈良[なら]へ いきました。わたしは 奈良[なら]へ いった【1】 ありませんでしたから、とても たのしみでした。',
    'えきから こうえんまで あるいて じゅうごふんぐらい かかりました。こうえんには しかが たくさん いました。わたしは しかに えさを あげたり、しゃしんを【2】 しました。',
    'ひるごはんは ふるい おみせで うどんを たべました。すこし ならびましたが、とても おいしかった【3】、また いきたいと おもいました。',
    'ゆうがたに なって すこし さむく【4】 から、ろくじの でんしゃで かえりました。とても いい おもいでに なりました。',
   ],
   fullTranslation:{
    id:'Sabtu minggu lalu saya pergi ke Nara pertama kalinya bersama teman. Karena saya belum pernah ke Nara, saya sangat menantikannya. Dari stasiun ke taman berjalan sekitar 15 menit. Di taman ada banyak rusa. Saya memberi makan rusa, berfoto, dan sebagainya. Makan siang kami makan udon di kedai tua. Sempat antre sebentar, tapi karena sangat enak saya ingin pergi lagi. Menjelang sore karena mulai agak dingin, kami pulang naik kereta jam 6. Sungguh kenangan yang indah.',
    en:'Last Saturday I went to Nara for the first time with a friend. Since I had never been to Nara, I was really looking forward to it. It took about 15 minutes to walk from the station to the park. There were many deer there. I fed the deer, took photos, and so on. For lunch we ate udon at an old shop. We waited in line briefly, but because it was so tasty I wanted to visit again. As evening came it got chilly, so we took the 6:00 train home. It became a wonderful memory.',
   },
  },
 ],
 readingPassages:[
  {
   id:'N5-F03-RD1',
   kind:'short',
   title:'お知[し]らせ：テニス部[ぶ]の れんしゅう',
   documentLabel:'お知らせ',
   blocks:[
    {
     type:'paragraph',
     sentences:[
      {id:'s1',ja:'あしたの テニスの れんしゅうは、あさ 九時[くじ]から たいいくかんで します。',translation:{id:'Latihan tenis besok diadakan mulai pukul 9 pagi di gedung olahraga.',en:'Tomorrow’s tennis practice will be at 9:00 AM in the gym.'}},
      {id:'s2',ja:'いつもは そとの コートですが、あしたは あめが ふるそうですから、ばしょが かわりました。',translation:{id:'Biasanya di lapangan luar, tetapi besok katanya hujan sehingga tempatnya berpindah.',en:'Normally it is on the outdoor court, but rain is forecast tomorrow so the venue changed.'}},
      {id:'s3',ja:'たいいくかん用の くつを わすれずに もってきてください。',translation:{id:'Jangan lupa membawa sepatu khusus gedung olahraga.',en:'Please remember to bring indoor gym shoes.'}},
     ],
    },
   ],
   glossary:[{term:'体育館',reading:'たいいくかん',meaning:{id:'gedung olahraga (gym)',en:'gymnasium'}}],
   fullTranslation:{
    id:'Pengumuman Latihan Klub Tenis: Latihan besok mulai pukul 09:00 di gedung olahraga. Biasanya di lapangan luar, tetapi karena diperkirakan hujan tempatnya dipindahkan. Jangan lupa membawa sepatu gym.',
    en:'Tennis Club Notice: Tomorrow’s practice starts at 9:00 AM in the gym. Normally outdoors, the venue changed due to expected rain. Don’t forget indoor gym shoes.',
   },
  },
  {
   id:'N5-F03-RD2',
   kind:'short',
   title:'メッセージ：テストの ノート',
   documentLabel:'メッセージ',
   header:{to:'サクラさんへ',from:'リョウより'},
   blocks:[
    {
     type:'paragraph',
     sentences:[
      {id:'s1',ja:'きょう かぜで がっこうを やすみました。',translation:{id:'Hari ini saya absen sekolah karena flu.',en:'I stayed home from school today with a cold.'}},
      {id:'s2',ja:'あしたの テストの ために、きょうの じゅぎょうの ノートを かりたいんですが、あしたの あさ みせてもらえませんか。',translation:{id:'Untuk tes besok saya ingin meminjam catatan kelas hari ini, bisakah kamu tunjukkan besok pagi?',en:'For tomorrow’s test, I’d like to borrow today’s class notes—could you show me tomorrow morning?'}},
      {id:'s3',ja:'八時[はちじ]半[はん]に きょうしつで まっています。おねがいします。',translation:{id:'Saya tunggu jam 8:30 di kelas. Tolong ya.',en:'I will wait in the classroom at 8:30. Thanks!'}},
     ],
    },
   ],
   glossary:[{term:'休む',reading:'やすむ',meaning:{id:'absen / beristirahat',en:'to be absent / rest'}}],
   fullTranslation:{
    id:'Untuk Sakura (dari Ryo): Hari ini aku absen karena flu. Untuk tes besok aku ingin meminjam catatan pelajaran hari ini, boleh kutengok besok pagi? Aku tunggu jam 8:30 di kelas ya.',
    en:'To Sakura (from Ryo): I missed school today with a cold. For tomorrow’s test, could you let me see today’s class notes tomorrow morning? I’ll wait in the classroom at 8:30.',
   },
  },
  {
   id:'N5-F03-RD3',
   kind:'medium',
   title:'町[まち]の 新聞[しんぶん]：さくら公園[こうえん]の あさいち',
   documentLabel:'新聞記事',
   header:{date:'5月[がつ]12日[じゅうににち]'},
   blocks:[
    {
     type:'paragraph',
     sentences:[
      {id:'s1',ja:'まいしゅう 日曜日[にちようび]の あさ、さくら公園[こうえん]で 「あさいち」が ひらかれています。',translation:{id:'Setiap Minggu pagi, pasar pagi digelar di Taman Sakura.',en:'Every Sunday morning, a morning market is held at Sakura Park.'}},
      {id:'s2',ja:'ちかくの ひとたちが つくった しんせんな やさいや くだもの、やき立[た]ての パンなどが やすく うられています。',translation:{id:'Sayur dan buah segar buatan warga sekitar, roti baru panggang, dan lainnya dijual dengan murah.',en:'Fresh local vegetables, fruits, and freshly baked bread are sold cheaply.'}},
     ],
    },
    {
     type:'paragraph',
     sentences:[
      {id:'s3',ja:'あさ 七時[しちじ]から 十時[じゅうじ]までですが、にんきの パンは 八時[はちじ]ごろに ぜんぶ うりきれて しまうことが おおいです。',translation:{id:'Buka dari pukul 7 sampai 10 pagi, tetapi roti favorit sering habis terjual sekitar pukul 8.',en:'It runs from 7:00 to 10:00 AM, though popular bread often sells out around 8:00.'}},
      {id:'s4',ja:'らいしゅうの 日曜日[にちようび]は、こどもたちが えを かく コーナーも できるそうです。かぞくで あそびに きてみませんか。',translation:{id:'Minggu depan kabarnya akan ada juga pojok menggambar untuk anak-anak. Bagaimana kalau datang bersama keluarga?',en:'Next Sunday there will also be a drawing corner for children. Why not visit with your family?'}},
     ],
    },
   ],
   glossary:[
    {term:'朝市',reading:'あさいち',meaning:{id:'pasar pagi',en:'morning market'}},
    {term:'売り切れる',reading:'うりきれる',meaning:{id:'habis terjual',en:'to sell out'}},
   ],
   fullTranslation:{
    id:'Koran Kota (12 Mei) — Pasar Pagi Taman Sakura: Setiap Minggu pagi pasar pagi digelar di Taman Sakura. Sayur buah segar warga sekitar dan roti baru panggang dijual murah. Jam buka 07:00–10:00, tetapi roti favorit sering habis sekitar pukul 08:00. Minggu depan akan ditambah pojok menggambar anak-anak.',
    en:'Town Paper (May 12) — Sakura Park Morning Market: Held every Sunday morning with cheap fresh local produce and freshly baked bread. Open 7:00–10:00 AM, though popular bread often sells out by 8:00. Next Sunday adds a kids’ drawing corner.',
   },
  },
  {
   id:'N5-F03-RD4',
   kind:'info',
   title:'あおぞら動物園[どうぶつえん] チケットのご案内[あんない]',
   documentLabel:'パンフレット',
   blocks:[
    {
     type:'table',
     caption:'入場料金[にゅうじょうりょうきん]',
     headers:['区分[くぶん]','ふつうの日[ひ]','どよう・にちよう'],
     rows:[
      {id:'r1',cells:['大人[おとな]（18さい〜）','800円[えん]','1,000円[えん]'],translation:{id:'Dewasa (18+): hari biasa 800 yen, akhir pekan 1.000 yen',en:'Adult (18+): weekday 800 yen, weekend 1,000 yen'}},
      {id:'r2',cells:['学生[がくせい]（12〜17さい）','400円[えん]','500円[えん]'],translation:{id:'Pelajar (12–17): hari biasa 400 yen, akhir pekan 500 yen',en:'Student (12–17): weekday 400 yen, weekend 500 yen'}},
      {id:'r3',cells:['こども（11さい以下[いか]）','むりょう','むりょう'],translation:{id:'Anak (≤11 tahun): gratis',en:'Child (11 & under): free'}},
     ],
    },
    {
     type:'notice-box',
     heading:'お知[し]らせ',
     sentences:[
      {id:'n1',ja:'10人[にん]いじょうの グループは、ひとり 100円[えん] やすくなります（こどもを のぞく）。',translation:{id:'Rombongan 10 orang atau lebih diskon 100 yen per orang (kecuali anak-anak).',en:'Groups of 10 or more get 100 yen off per person (excluding children).'}},
      {id:'n2',ja:'どうぶつに たべものを あげては いけません。',translation:{id:'Dilarang memberi makan kepada hewan.',en:'Do not feed the animals.'}},
     ],
    },
   ],
   glossary:[{term:'無料',reading:'むりょう',meaning:{id:'gratis',en:'free of charge'}}],
   fullTranslation:{
    id:'Tiket Kebun Binatang Aozora: Dewasa (18+) 800 yen hari biasa / 1.000 yen akhir pekan; Pelajar (12–17) 400 yen / 500 yen; Anak (≤11) gratis. Rombongan 10+ orang diskon 100 yen/orang (kecuali anak). Dilarang memberi makan hewan.',
    en:'Aozora Zoo Tickets: Adults (18+) 800 yen weekday / 1,000 weekend; Students (12–17) 400 / 500 yen; Children (≤11) free. Groups of 10+ get 100 yen off per paying person. Do not feed the animals.',
   },
  },
 ],
 questions:[
  // ===== SECTION 1: MOJI/GOI (21 Q: 7 + 5 + 6 + 3) =====
  {id:'N5F3-S1-Q01',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'きのう病院へ行きました。',underlinedTarget:'病院',options:[{id:'a',text:'びょういん'},{id:'b',text:'びよういん'},{id:'c',text:'ひょういん'},{id:'d',text:'びょいん'}],answerId:'a',explanation:{id:'「病院」 (rumah sakit) dibaca びょういん. びよういん adalah 美容院 (salon).',en:'病院 (hospital) is read びょういん (びよういん is beauty salon).'}},
  {id:'N5F3-S1-Q02',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'来月、外国へ旅行に行きます。',underlinedTarget:'外国',options:[{id:'a',text:'がいごく'},{id:'b',text:'がいこく'},{id:'c',text:'かいこく'},{id:'d',text:'そとくに'}],answerId:'b',explanation:{id:'「外国」 (luar negeri) dibaca がいこく.',en:'外国 (foreign country) is read がいこく.'}},
  {id:'N5F3-S1-Q03',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'今月はとても忙しいです。',underlinedTarget:'今月',options:[{id:'a',text:'こんがつ'},{id:'b',text:'いまつき'},{id:'c',text:'こんげつ'},{id:'d',text:'きょうげつ'}],answerId:'c',explanation:{id:'「今月」 (bulan ini) dibaca こんげつ.',en:'今月 (this month) is read こんげつ.'}},
  {id:'N5F3-S1-Q04',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'一時間ぐらい公園で休みました。',underlinedTarget:'一時間',options:[{id:'a',text:'いちじかん'},{id:'b',text:'いっじかん'},{id:'c',text:'ひとじかん'},{id:'d',text:'いちしかん'}],answerId:'a',explanation:{id:'「一時間」 (1 jam) dibaca いちじかん.',en:'一時間 (one hour) is read いちじかん.'}},
  {id:'N5F3-S1-Q05',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'部屋を出るとき、電気を消してください。',underlinedTarget:'電気',options:[{id:'a',text:'てんき'},{id:'b',text:'げんき'},{id:'c',text:'でんき'},{id:'d',text:'でぎ'}],answerId:'c',explanation:{id:'「電気」 (lampu/listrik) dibaca でんき.',en:'電気 (electricity/light) is read でんき.'}},
  {id:'N5F3-S1-Q06',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'あそこに背が高い男の人がいます。',underlinedTarget:'男の人',options:[{id:'a',text:'おんなのひと'},{id:'b',text:'おとこのひと'},{id:'c',text:'おとこのこ'},{id:'d',text:'おとなのひと'}],answerId:'b',explanation:{id:'「男の人」 (pria) dibaca おとこのひと.',en:'男の人 (man) is read おとこのひと.'}},
  {id:'N5F3-S1-Q07',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'庭に赤い花が咲いています。',underlinedTarget:'赤い',options:[{id:'a',text:'あおい'},{id:'b',text:'しろい'},{id:'c',text:'くろい'},{id:'d',text:'あかい'}],answerId:'d',explanation:{id:'「赤い」 (merah) dibaca あかい.',en:'赤い (red) is read あかい.'}},

  {id:'N5F3-S1-Q08',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'わたしのにほんごのせんせいはやさしいです。',underlinedTarget:'せんせい',options:[{id:'a',text:'先牛'},{id:'b',text:'学生'},{id:'c',text:'先生'},{id:'d',text:'生先'}],answerId:'c',explanation:{id:'せんせい (guru) ditulis 先生.',en:'せんせい (teacher) is written 先生.'}},
  {id:'N5F3-S1-Q09',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'らいねん、にほんへべんきょうにいきます。',underlinedTarget:'らいねん',options:[{id:'a',text:'去年'},{id:'b',text:'今年'},{id:'c',text:'来年'},{id:'d',text:'毎年'}],answerId:'c',explanation:{id:'らいねん (tahun depan) ditulis 来年.',en:'らいねん (next year) is written 来年.'}},
  {id:'N5F3-S1-Q10',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'きのうのよる、れすとらんでばんごはんを食べました。',underlinedTarget:'れすとらん',options:[{id:'a',text:'レストラソ'},{id:'b',text:'レストラン'},{id:'c',text:'レスドラン'},{id:'d',text:'ラストラン'}],answerId:'b',explanation:{id:'Kata serapan restaurant ditulis レストラン (perhatikan ン bukan ソ).',en:'“Restaurant” is written レストラン.'}},
  {id:'N5F3-S1-Q11',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'このかさはすこしながいです。',underlinedTarget:'ながい',options:[{id:'a',text:'短い'},{id:'b',text:'高い'},{id:'c',text:'長い'},{id:'d',text:'広い'}],answerId:'c',explanation:{id:'ながい (panjang) ditulis 長い.',en:'ながい (long) is written 長い.'}},
  {id:'N5F3-S1-Q12',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'ともだちとはなしています。',underlinedTarget:'はなして',options:[{id:'a',text:'話して'},{id:'b',text:'読んで'},{id:'c',text:'聞いて'},{id:'d',text:'書いて'}],answerId:'a',explanation:{id:'はなして (berbicara) ditulis 話して.',en:'はなして (speaking) is written 話して.'}},

  {id:'N5F3-S1-Q13',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'この とけいは きのう（　　）ので、うごきません。',options:[{id:'a',text:'こわれた'},{id:'b',text:'あいた'},{id:'c',text:'しまった'},{id:'d',text:'ついた'}],answerId:'a',explanation:{id:'こわれた (rusak) sesuai dengan "tidak bergerak/mati".',en:'こわれた (broke) explains why the watch does not work.'}},
  {id:'N5F3-S1-Q14',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'にほんごの じしょを（　　）かんじを しらべます。',options:[{id:'a',text:'つかって'},{id:'b',text:'つくって'},{id:'c',text:'もって'},{id:'d',text:'おいて'}],answerId:'a',explanation:{id:'Memakai kamus untuk mencari kanji memakai つかう (じしょをつかって).',en:'Using a dictionary to look up kanji uses つかって.'}},
  {id:'N5F3-S1-Q15',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'かばんの なかに さいふを（　　）ください。',options:[{id:'a',text:'いれて'},{id:'b',text:'だして'},{id:'c',text:'きって'},{id:'d',text:'はって'}],answerId:'a',explanation:{id:'Memasukkan barang ke dalam tas adalah なかにいれる.',en:'Putting a wallet inside a bag is なかにいれて.'}},
  {id:'N5F3-S1-Q16',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'この こうえんは とても（　　）ですから、ゆっくり ほんが よめます。',options:[{id:'a',text:'しずか'},{id:'b',text:'うるさい'},{id:'c',text:'にぎやか'},{id:'d',text:'いそがしい'}],answerId:'a',explanation:{id:'しずか (tenang) cocok untuk membaca buku dengan santai.',en:'しずか (quiet) fits reading peacefully.'}},
  {id:'N5F3-S1-Q17',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'あしたの パーティーの じかんを ノートに（　　）しました。',options:[{id:'a',text:'メモ'},{id:'b',text:'コピー'},{id:'c',text:'テスト'},{id:'d',text:'シャワー'}],answerId:'a',explanation:{id:'メモする berarti mencatat hal penting di buku catatan.',en:'メモする means to jot down notes.'}},
  {id:'N5F3-S1-Q18',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'いえに かえったら、まず てを（　　）ください。',options:[{id:'a',text:'あらって'},{id:'b',text:'のんで'},{id:'c',text:'よんで'},{id:'d',text:'すわって'}],answerId:'a',explanation:{id:'Mencuci tangan saat pulang adalah てをあらう.',en:'Washing hands when getting home is てをあらう.'}},

  {id:'N5F3-S1-Q19',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'やまださんは ピアノが とても じょうずです。',underlinedTarget:'じょうずです',options:[
   {id:'a',text:'やまださんは ピアノを よく ひく ことが できます。'},
   {id:'b',text:'やまださんは ピアノが あまり できません。'},
   {id:'c',text:'やまださんは ピアノを かった ことが ありません。'},
   {id:'d',text:'やまださんは ピアノが きらいです。'},
  ],answerId:'a',explanation:{id:'じょうずです (mahir/pandai) bermakna sama dengan よくひくことができます (bisa memainkannya dengan baik).',en:'じょうずです (skilled) matches よくひくことができます (can play well).'}},
  {id:'N5F3-S1-Q20',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'ここに じどうしゃを とめては いけません。',underlinedTarget:'とめては いけません',options:[
   {id:'a',text:'ここに じどうしゃを とめても いいです。'},
   {id:'b',text:'ここに じどうしゃを とめないで ください。'},
   {id:'c',text:'ここに じどうしゃを とめなければ なりません。'},
   {id:'d',text:'ここに じどうしゃを とめたいです。'},
  ],answerId:'b',explanation:{id:'とめてはいけません (dilarang parkir) paling dekat maknanya dengan とめないでください (jangan parkir di sini).',en:'とめてはいけません (must not park) matches とめないでください (please do not park).'}},
  {id:'N5F3-S1-Q21',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'あしたは しごとが ありません。',underlinedTarget:'しごとが ありません',options:[
   {id:'a',text:'あしたは とても いそがしいです。'},
   {id:'b',text:'あしたは かいしゃへ いかなければ なりません。'},
   {id:'c',text:'あしたは やすみです。'},
   {id:'d',text:'あしたは はやく おきます。'},
  ],answerId:'c',explanation:{id:'しごとがありません (tidak ada pekerjaan) bermakna sama dengan やすみです (libur).',en:'しごとがありません (no work) means やすみです (day off).'}},

  // ===== SECTION 2: BUNPOU & DOKKAI (22 Q: 9 + 4 + 4 + 2 + 2 + 1) =====
  {id:'N5F3-S2-Q01',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G105',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'わたしは あたらしい カメラ（　　）ほしいです。',options:[{id:'a',text:'を'},{id:'b',text:'が'},{id:'c',text:'に'},{id:'d',text:'で'}],answerId:'b',explanation:{id:'Pola keinginan benda memakai N + がほしいです.',en:'N + がほしいです expresses wanting an object.'}},
  {id:'N5F3-S2-Q02',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G106',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'ひるごはんは ラーメン（　　）します。',options:[{id:'a',text:'を'},{id:'b',text:'が'},{id:'c',text:'に'},{id:'d',text:'で'}],answerId:'c',explanation:{id:'Pola memilih menu/opsi adalah N + にします ("Saya pilih ramen").',en:'N + にします states a selection (“I will have ramen”).'}},
  {id:'N5F3-S2-Q03',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G119',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'そうじをして、へやが きれい（　　）なりました。',options:[{id:'a',text:'く'},{id:'b',text:'な'},{id:'c',text:'に'},{id:'d',text:'で'}],answerId:'c',explanation:{id:'Kata sifat-na (きれい) sebelum なる memakai partikel に: きれいになりました.',en:'Na-adjectives take に before なる (きれいになりました).'}},
  {id:'N5F3-S2-Q04',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G079',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'にほんへ いく（　　）、カメラを かいました。',options:[{id:'a',text:'とき'},{id:'b',text:'あと'},{id:'c',text:'ながら'},{id:'d',text:'より'}],answerId:'a',explanation:{id:'いくとき berarti "saat hendak pergi ke Jepang".',en:'いくとき means “when going to Japan.”'}},
  {id:'N5F3-S2-Q05',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G121',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'この まちは しずか（　　）、とても すみやすいです。',options:[{id:'a',text:'くて'},{id:'b',text:'で'},{id:'c',text:'な'},{id:'d',text:'に'}],answerId:'b',explanation:{id:'Menyambung kata sifat-na (しずか) memakai で (しずかで、すみやすい).',en:'Na-adjectives connect using で (しずかで).'}},
  {id:'N5F3-S2-Q06',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G124',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'この レストランは ちょっと たかい（　　）、とても おいしいです。',options:[{id:'a',text:'から'},{id:'b',text:'が'},{id:'c',text:'ので'},{id:'d',text:'と'}],answerId:'b',explanation:{id:'Partikel が menyatakan pertentangan ("agak mahal, tetapi sangat enak").',en:'が links contrasting clauses (“a bit expensive, but very delicious”).'}},
  {id:'N5F3-S2-Q07',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G125',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'じかんが ないから、コーヒー（　　）のみます。',options:[{id:'a',text:'だけ'},{id:'b',text:'しか'},{id:'c',text:'まで'},{id:'d',text:'より'}],answerId:'a',explanation:{id:'だけ ("hanya") dipakai dengan kalimat positif のみます; しか membutuhkan bentuk negatif.',en:'だけ pairs with affirmative verbs (“I’ll just have coffee”).'}},
  {id:'N5F3-S2-Q08',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G131',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'きょうは にちようびですから、きょうしつには だれ（　　）いません。',options:[{id:'a',text:'か'},{id:'b',text:'も'},{id:'c',text:'が'},{id:'d',text:'を'}],answerId:'b',explanation:{id:'だれも + bentuk negatif (いません) berarti "tidak ada siapa pun".',en:'だれも + negative means “nobody is there.”'}},
  {id:'N5F3-S2-Q09',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G098',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'あねは いま おおさかに（　　）。',options:[{id:'a',text:'すみます'},{id:'b',text:'すんでいます'},{id:'c',text:'すみました'},{id:'d',text:'すまない'}],answerId:'b',explanation:{id:'Menyatakan status tinggal saat ini selalu memakai bentuk 〜ています (すんでいます).',en:'Current residence state uses 〜ています (すんでいます).'}},

  {id:'N5F3-S2-Q10',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G115',mondaiLabel:MONDAI_LABELS.starOrder,prompt:'★に入るものはどれですか。',starOrder:{before:'バスは',after:'やすいです。',starSlot:2},options:[{id:'a',text:'でんしゃ'},{id:'b',text:'より'},{id:'c',text:'ずっと'},{id:'d',text:'ねだんが'}],answerId:'d',correctOrder:['a','b','d','c'],explanation:{id:'Urutan: バスは でんしゃ(a) より(b) ねだんが(d★) ずっと(c) やすいです ("Bus harganya jauh lebih murah daripada kereta").',en:'Order: でんしゃ(a) より(b) ねだんが(d★) ずっと(c) やすいです.'}},
  {id:'N5F3-S2-Q11',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G083',mondaiLabel:MONDAI_LABELS.starOrder,prompt:'★に入るものはどれですか。',starOrder:{before:'ここは としょかんですから、',after:'ください。',starSlot:2},options:[{id:'a',text:'こえで'},{id:'b',text:'おおきい'},{id:'c',text:'はなさないで'},{id:'d',text:'ここで'}],answerId:'a',correctOrder:['d','b','a','c'],explanation:{id:'Urutan: ここで(d) おおきい(b) こえで(a★) はなさないで(c) ください ("Karena ini perpustakaan, jangan berbicara dengan suara keras di sini").',en:'Order: ここで(d) おおきい(b) こえで(a★) はなさないで(c) ください.'}},
  {id:'N5F3-S2-Q12',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G090',mondaiLabel:MONDAI_LABELS.starOrder,prompt:'★に入るものはどれですか。',starOrder:{before:'ぎんこうは',after:'あります。',starSlot:2},options:[{id:'a',text:'おおきい'},{id:'b',text:'びょういんの'},{id:'c',text:'となりに'},{id:'d',text:'あたらしい'}],answerId:'b',correctOrder:['a','d','b','c'],explanation:{id:'Urutan: おおきい(a) あたらしい(d) びょういんの(b★) となりに(c) あります ("Bank ada di sebelah rumah sakit yang besar dan baru").',en:'Order: おおきい(a) あたらしい(d) びょういんの(b★) となりに(c) あります.'}},
  {id:'N5F3-S2-Q13',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G101',mondaiLabel:MONDAI_LABELS.starOrder,prompt:'★に入るものはどれですか。',starOrder:{before:'ひるごはんは もう たべましたが、',after:'いません。',starSlot:1},options:[{id:'a',text:'まだ'},{id:'b',text:'コーヒーは'},{id:'c',text:'のんで'},{id:'d',text:'きょう'}],answerId:'b',correctOrder:['d','b','a','c'],explanation:{id:'Urutan: きょう(d) コーヒーは(b★) まだ(a) のんで(c) いません ("Makan siang sudah, tetapi hari ini saya belum minum kopi").',en:'Order: きょう(d) コーヒーは(b★) まだ(a) のんで(c) いません.'}},

  {id:'N5F3-S2-Q14',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N5-F03-CLZ1',blankNumber:1,grammarObjectiveId:'G122',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【1】に入る最もよいものはどれですか。',options:[{id:'a',text:'ことが'},{id:'b',text:'ものが'},{id:'c',text:'ときが'},{id:'d',text:'ほうが'}],answerId:'a',explanation:{id:'いったことがありません menyatakan belum pernah pergi.',en:'いったことがありません means “had never been.”'}},
  {id:'N5F3-S2-Q15',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N5-F03-CLZ1',blankNumber:2,grammarObjectiveId:'G078',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【2】に入る最もよいものはどれですか。',options:[{id:'a',text:'とって'},{id:'b',text:'とったり'},{id:'c',text:'とります'},{id:'d',text:'とる'}],answerId:'b',explanation:{id:'Berpasangan dengan あげたり (VたりVたりしました).',en:'Pairs with あげたり in the VたりVたりしました pattern.'}},
  {id:'N5F3-S2-Q16',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N5-F03-CLZ1',blankNumber:3,grammarObjectiveId:'G107',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【3】に入る最もよいものはどれですか。',options:[{id:'a',text:'から'},{id:'b',text:'より'},{id:'c',text:'まで'},{id:'d',text:'ほど'}],answerId:'a',explanation:{id:'おいしかったから menyatakan alasan ingin pergi lagi.',en:'おいしかったから gives the reason for wanting to return.'}},
  {id:'N5F3-S2-Q17',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N5-F03-CLZ1',blankNumber:4,grammarObjectiveId:'G118',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【4】に入る最もよいものはどれですか。',options:[{id:'a',text:'なりました'},{id:'b',text:'なった'},{id:'c',text:'なります'},{id:'d',text:'なって'}],answerId:'a',explanation:{id:'さむくなりましたから (karena menjadi dingin, bentuk sopan seragam dengan paragraf).',en:'さむくなりましたから matches the polite past narrative.'}},

  {id:'N5F3-S2-Q18',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N5-F03-RD1',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'あしたの れんしゅうは、どうして たいいくかんで しますか。',options:[{id:'a',text:'あめが ふるそうだから'},{id:'b',text:'そとが とても あついから'},{id:'c',text:'コートを べつの ひとが つかうから'},{id:'d',text:'いつも たいいくかんで するから'}],answerId:'a',evidenceSentenceIds:['s2'],explanation:{id:'Biasanya di lapangan luar, tetapi pindah ke gym karena besok diperkirakan hujan (あめがふるそうですから).',en:'Practice moved indoors because rain is expected tomorrow.'}},
  {id:'N5F3-S2-Q19',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N5-F03-RD2',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'リョウさんは サクラさんに 何[なに]を おねがいして いますか。',options:[{id:'a',text:'きょうの ノートを 貸[か]してほしい こと'},{id:'b',text:'いっしょに びょういんへ いってほしい こと'},{id:'c',text:'あしたの テストを やすむ こと'},{id:'d',text:'きょうしつを そうじする こと'}],answerId:'a',evidenceSentenceIds:['s2'],explanation:{id:'Ryo absen karena flu dan meminta meminjam catatan kelas hari ini untuk tes besok.',en:'Ryo asks to borrow today’s class notes for tomorrow’s test.'}},
  {id:'N5F3-S2-Q20',sectionIndex:1,kind:'reading',subSkill:'reading-medium',readingPassageId:'N5-F03-RD3',mondaiLabel:MONDAI_LABELS.readingMedium,prompt:'にんきの パンを かいたい ひとは、何時[なんじ]までに いくのが いいですか。',options:[{id:'a',text:'八時[はちじ]ごろより まえ'},{id:'b',text:'九時[くじ]ごろ'},{id:'c',text:'十時[じゅうじ]すぎ'},{id:'d',text:'ごご 一時[いちじ]'}],answerId:'a',evidenceSentenceIds:['s3'],explanation:{id:'Artikel menyebut roti populer sering habis sekitar pukul 8 pagi (八時ごろにぜんぶうりきれてしまう).',en:'Popular bread often sells out around 8:00 AM, so going before 8:00 is best.'}},
  {id:'N5F3-S2-Q21',sectionIndex:1,kind:'reading',subSkill:'reading-medium',readingPassageId:'N5-F03-RD3',mondaiLabel:MONDAI_LABELS.readingMedium,prompt:'らいしゅうの 日曜日[にちようび]の あさいちで、あたらしく できる ことは 何[なに]ですか。',options:[{id:'a',text:'パンを つくる こと'},{id:'b',text:'こどもが えを かく こと'},{id:'c',text:'やさいを むりょうで もらう こと'},{id:'d',text:'よるまで かいものする こと'}],answerId:'b',evidenceSentenceIds:['s4'],explanation:{id:'Minggu depan dibuka pojok menggambar untuk anak-anak (こどもたちがえをかくコーナーもできるそうです).',en:'Next Sunday adds a drawing corner for children.'}},
  {id:'N5F3-S2-Q22',sectionIndex:1,kind:'reading',subSkill:'reading-info',readingPassageId:'N5-F03-RD4',mondaiLabel:MONDAI_LABELS.readingInfo,prompt:'日曜日[にちようび]に、大人[おとな] 1人[ひとり]・15さいの 学生[がくせい] 1人[ひとり]・8さいの こども 1人[ひとり]で いきます。ぜんぶで いくらですか。',options:[{id:'a',text:'1,200円[えん]'},{id:'b',text:'1,500円[えん]'},{id:'c',text:'1,700円[えん]'},{id:'d',text:'2,000円[えん]'}],answerId:'b',evidenceSentenceIds:['r1','r2','r3'],explanation:{id:'Hari Minggu: dewasa 1.000 yen + pelajar 15 tahun 500 yen + anak 8 tahun 0 yen = 1.500 yen.',en:'Sunday rates: 1 adult (1,000) + 1 student age 15 (500) + 1 child age 8 (free) = 1,500 yen.'}},
  {id:'N5F3-S2-Q23',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N5-F03-RD2',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'リョウさんは あした、いつ どこで サクラさんを まっていますか。',options:[{id:'a',text:'あさ 八時[はちじ]に えき'},{id:'b',text:'あさ 八時[はちじ]半[はん]に きょうしつ'},{id:'c',text:'ひる 十二時[じゅうにじ]に としょかん'},{id:'d',text:'ゆうがた 五時[ごじ]に びょういん'}],answerId:'b',evidenceSentenceIds:['s3'],explanation:{id:'Pesan menulis: 八時半にきょうしつでまっています (menunggu jam 8:30 di ruang kelas).',en:'The message says Ryo will wait in the classroom at 8:30.'}},
  {id:'N5F3-S2-Q24',sectionIndex:1,kind:'reading',subSkill:'reading-medium',readingPassageId:'N5-F03-RD3',mondaiLabel:MONDAI_LABELS.readingMedium,prompt:'さくら公園[こうえん]の 「あさいち」は 何曜日[なんようび]に ひらかれていますか。',options:[{id:'a',text:'まいしゅう 月曜日[げつようび]'},{id:'b',text:'まいしゅう 水曜日[すいようび]'},{id:'c',text:'まいしゅう 土曜日[どようび]'},{id:'d',text:'まいしゅう 日曜日[にちようび]'}],answerId:'d',evidenceSentenceIds:['s1'],explanation:{id:'Artikel menyatakan pasar pagi digelar setiap hari Minggu pagi (まいしゅう日曜日のあさ).',en:'The article states the morning market is held every Sunday morning.'}},
  {id:'N5F3-S2-Q25',sectionIndex:1,kind:'reading',subSkill:'reading-info',readingPassageId:'N5-F03-RD4',mondaiLabel:MONDAI_LABELS.readingInfo,prompt:'あおぞら動物園[どうぶつえん]で してはいけない ことは 何[なに]ですか。',options:[{id:'a',text:'しゃしんを とる こと'},{id:'b',text:'グループで 入[はい]る こと'},{id:'c',text:'どうぶつに たべものを あげる こと'},{id:'d',text:'こどもと いっしょに 入[はい]る こと'}],answerId:'c',evidenceSentenceIds:['n2'],explanation:{id:'Pada kotak pengumuman tertulis: どうぶつにたべものをあげてはいけません (Dilarang memberi makan hewan).',en:'The notice box states: do not feed the animals.'}},

  // ===== SECTION 3: CHOUKAI (24 Q: 7 Task + 6 Point + 5 Utterance + 6 Response) =====
  {
   id:'N5F3-S3-Q01',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'男[おとこ]の人[ひと]と女[おんな]の人[ひと]は、日曜日[にちようび]に何[なに]をしますか。',
   options:[
    {id:'a',text:'テニスをする',visualId:'sports-tennis'},
    {id:'b',text:'サッカーをする',visualId:'sports-soccer'},
    {id:'c',text:'プールで泳[およ]ぐ',visualId:'sports-swim'},
    {id:'d',text:'山[やま]を歩[ある]く',visualId:'sports-walk'},
   ],
   answerId:'c',evidenceTurnIds:['t3','t4'],
   explanation:{id:'Hari Minggu diperkirakan hujan, sehingga tenis batal dan mereka memutuskan berenang di kolam renang dalam ruangan (プールで泳ぐ).',en:'Rain is forecast for Sunday, so they skip tennis and decide to swim at the indoor pool.'},
   listening:{mondai:'task',glossary:[{term:'泳ぐ',reading:'およぐ',meaning:{id:'berenang',en:'to swim'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'男[おとこ]の人[ひと]と女[おんな]の人[ひと]が日曜日[にちようび]の予定[よてい]を話[はな]しています。二人[ふたり]は何[なに]をしますか。',translation:{id:'Pria dan wanita membicarakan rencana Minggu. Apa yang akan mereka lakukan?',en:'A man and woman discuss Sunday plans. What will they do?'}},
    {id:'t2',role:'male',section:'dialogue',text:'日曜日[にちようび]、公園[こうえん]でテニスをしようよ。',translation:{id:'Hari Minggu ayo main tenis di taman.',en:'Let’s play tennis in the park on Sunday.'}},
    {id:'t3',role:'female',section:'dialogue',text:'天気予報[てんきよほう]によると、日曜日[にちようび]は雨[あめ]だって。建物[たてもの]の中[なか]のプールで泳[およ]がない？',translation:{id:'Menurut prakiraan cuaca hari Minggu hujan. Bagaimana kalau berenang di kolam renang dalam gedung?',en:'The forecast says rain on Sunday. Want to swim at the indoor pool instead?'}},
    {id:'t4',role:'male',section:'dialogue',text:'いいね、プールにしよう！',translation:{id:'Bagus, ke kolam renang saja!',en:'Sounds great, let’s go to the pool!'}},
    {id:'t5',role:'narrator',section:'question',text:'二人[ふたり]は日曜日[にちようび]に何[なに]をしますか。',translation:{id:'Apa yang akan mereka lakukan pada hari Minggu?',en:'What will they do on Sunday?'}},
   ]},
  },
  {
   id:'N5F3-S3-Q02',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'男[おとこ]の学生[がくせい]はこのあと、何[なに]をしますか。',
   options:[
    {id:'a',text:'まどを閉[し]める',visualId:'class-window'},
    {id:'b',text:'つくえを並[なら]べる',visualId:'class-desks'},
    {id:'c',text:'こくばんを消[け]す',visualId:'class-board'},
    {id:'d',text:'ゴミをすてる',visualId:'class-trash'},
   ],
   answerId:'d',evidenceTurnIds:['t3'],
   explanation:{id:'Papan tulis dan meja sudah selesai, jadi mahasiswi meminta mahasiswa membuang sampah (ゴミをすててきてくれる？).',en:'The board and desks are done, so she asks him to take out the trash.'},
   listening:{mondai:'task',glossary:[{term:'捨てる',reading:'すてる',meaning:{id:'membuang',en:'to throw away'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'教室[きょうしつ]で男[おとこ]の学生[がくせい]と女[おんな]の学生[がくせい]がそうじをしています。男[おとこ]の学生[がくせい]はこのあと何[なに]をしますか。',translation:{id:'Di kelas mahasiswa dan mahasiswi bersih-bersih. Apa yang akan dilakukan mahasiswa setelah ini?',en:'Students are cleaning a classroom. What will the male student do next?'}},
    {id:'t2',role:'male',section:'dialogue',text:'つくえは全部[ぜんぶ]並[なら]べたよ。次[つぎ]は黒板[こくばん]を消[け]そうか。',translation:{id:'Meja sudah kurapikan semua. Berikutnya kuhapus papan tulis?',en:'I lined up all the desks. Should I erase the board next?'}},
    {id:'t3',role:'female',section:'dialogue',text:'黒板[こくばん]は私[わたし]がやるから、あの袋[ふくろ]のゴミをすててきてくれる？',translation:{id:'Papan tulis biar aku saja, bisa tolong buangkan sampah di kantong itu?',en:'I’ll handle the board—could you take out that bag of trash?'}},
    {id:'t4',role:'male',section:'dialogue',text:'わかった、行[い]ってくるね。',translation:{id:'Oke, aku buang sekarang.',en:'Sure, on my way.'}},
    {id:'t5',role:'narrator',section:'question',text:'男[おとこ]の学生[がくせい]はこのあと何[なに]をしますか。',translation:{id:'Apa yang akan dilakukan mahasiswa setelah ini?',en:'What will the male student do next?'}},
   ]},
  },
  {
   id:'N5F3-S3-Q03',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'女[おんな]の学生[がくせい]は紙[かみ]に何[なに]を書[か]きますか。',
   options:[
    {id:'a',text:'名前[なまえ]と住所[じゅうしょ]',visualId:'lib-form-name-addr'},
    {id:'b',text:'名前[なまえ]と電話番号[でんわばんごう]',visualId:'lib-form-name-phone'},
    {id:'c',text:'写真[しゃしん]をはる',visualId:'lib-photo'},
    {id:'d',text:'本[ほん]のタイトル',visualId:'lib-borrow-book'},
   ],
   answerId:'b',evidenceTurnIds:['t3'],
   explanation:{id:'Petugas mengatakan alamat tidak perlu, cukup tulis nama dan nomor telepon (名前と電話番号だけでいいですよ).',en:'The clerk says no address is needed—just write her name and phone number.'},
   listening:{mondai:'task',glossary:[{term:'電話番号',reading:'でんわばんごう',meaning:{id:'nomor telepon',en:'phone number'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'図書館[としょかん]で女[おんな]の学生[がくせい]と図書館[としょかん]の人[ひと]が話[はな]しています。女[おんな]の学生[がくせい]は紙[かみ]に何[なに]を書[か]きますか。',translation:{id:'Di perpustakaan mahasiswi dan petugas berbicara. Apa yang ditulis mahasiswi di kertas?',en:'At a library, a student and clerk talk. What will the student write on the paper?'}},
    {id:'t2',role:'female',section:'dialogue',text:'この本[ほん]を予約[よやく]したいんですが、住所[じゅうしょ]も書[か]かなければなりませんか。',translation:{id:'Saya ingin memesan buku ini, apakah alamat juga harus ditulis?',en:'I’d like to reserve this book—do I need to write my address too?'}},
    {id:'t3',role:'male',section:'dialogue',text:'いいえ、住所[じゅうしょ]はいりません。お名前[なまえ]と電話番号[でんわばんごう]だけでいいですよ。',translation:{id:'Tidak, alamat tidak perlu. Cukup nama dan nomor telepon saja.',en:'No address needed. Just your name and phone number will do.'}},
    {id:'t4',role:'narrator',section:'question',text:'女[おんな]の学生[がくせい]は紙[かみ]に何[なに]を書[か]きますか。',translation:{id:'Apa yang ditulis mahasiswi di kertas?',en:'What will the student write on the paper?'}},
   ]},
  },
  {
   id:'N5F3-S3-Q04',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'男[おとこ]の人[ひと]は、まず何[なに]をしますか。',
   options:[{id:'a',text:'くつをぬぐ'},{id:'b',text:'手を洗[あら]う'},{id:'c',text:'コートをぬぐ'},{id:'d',text:'お茶[ちゃ]を飲[の]む'}],
   answerId:'a',evidenceTurnIds:['t2'],
   explanation:{id:'Tuan rumah meminta melepas sepatu di pintu masuk dulu lalu memakai sandal rumah.',en:'The host asks him to take off his shoes first at the entryway.'},
   listening:{mondai:'task',glossary:[{term:'脱ぐ',reading:'ぬぐ',meaning:{id:'melepas (sepatu/pakaian)',en:'to take off'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'友達[ともだち]の家[いえ]で女[おんな]の人[ひと]と男[おとこ]の人[ひと]が話[はな]しています。男[おとこ]の人[ひと]はまず何[なに]をしますか。',translation:{id:'Di rumah teman wanita dan pria berbicara. Apa yang dilakukan pria pertama kali?',en:'At a friend’s house a woman and man talk. What will the man do first?'}},
    {id:'t2',role:'female',section:'dialogue',text:'いらっしゃい。まずここで靴[くつ]をぬいで、スリッパをはいてね。コートは部屋[へや]に入[はい]ってからでいいよ。',translation:{id:'Selamat datang. Pertama lepas sepatu di sini lalu pakai sandal rumah ya. Mantelnya nanti setelah masuk kamar saja.',en:'Welcome! First take off your shoes here and put on slippers. You can take your coat off once inside.'}},
    {id:'t3',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]はまず何[なに]をしますか。',translation:{id:'Apa yang dilakukan pria pertama kali?',en:'What will the man do first?'}},
   ]},
  },
  {
   id:'N5F3-S3-Q05',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'女[おんな]の学生[がくせい]は、どの部屋[へや]へ行[い]きますか。',
   options:[{id:'a',text:'二階[にかい]の 201'},{id:'b',text:'二階[にかい]の 203'},{id:'c',text:'三階[さんがい]の 301'},{id:'d',text:'三階[さんがい]の 303'}],
   answerId:'c',evidenceTurnIds:['t3'],
   explanation:{id:'Biasanya ruang 203, tetapi hari ini kelas bahasa Jepang dipindah ke ruang 301 lantai 3.',en:'Usually room 203, but today’s class moved to room 301 on the 3rd floor.'},
   listening:{mondai:'task',glossary:[{term:'変わる',reading:'かわる',meaning:{id:'berubah / pindah',en:'to change'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'大学[だいがく]で女[おんな]の学生[がくせい]と男[おとこ]の学生[がくせい]が話[はな]しています。女[おんな]の学生[がくせい]はどの部屋[へや]へ行[い]きますか。',translation:{id:'Di kampus mahasiswi dan mahasiswa berbicara. Ke ruang mana mahasiswi akan pergi?',en:'At university two students talk. Which room will the female student go to?'}},
    {id:'t2',role:'female',section:'dialogue',text:'次[つぎ]の日本語[にほんご]の授業[じゅぎょう]、いつもの二階[にかい]の203だよね？',translation:{id:'Kelas bahasa Jepang berikutnya di ruang 203 lantai 2 seperti biasa kan?',en:'Next Japanese class is in 203 on the 2nd floor as usual, right?'}},
    {id:'t3',role:'male',section:'dialogue',text:'あ、今日[きょう]だけ三階[さんがい]の301に変[か]わったよ。さっき先生[せんせい]が言[い]っていたんだ。',translation:{id:'Oh, khusus hari ini pindah ke 301 lantai 3. Tadi guru baru bilang.',en:'Oh, just for today it moved to 301 on the 3rd floor. The teacher just said so.'}},
    {id:'t4',role:'narrator',section:'question',text:'女[おんな]の学生[がくせい]はどの部屋[へや]へ行[い]きますか。',translation:{id:'Ke ruang mana mahasiswi akan pergi?',en:'Which room will the female student go to?'}},
   ]},
  },
  {
   id:'N5F3-S3-Q06',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'男[おとこ]の人[ひと]は、あした何[なに]で空港[くうこう]へ行[い]きますか。',
   options:[{id:'a',text:'タクシー'},{id:'b',text:'バス'},{id:'c',text:'電車[でんしゃ]'},{id:'d',text:'友達[ともだち]の車[くるま]'}],
   answerId:'c',evidenceTurnIds:['t3'],
   explanation:{id:'Bus pagi sering macet dan taksi mahal, jadi ia memutuskan naik kereta (電車で行くことにします).',en:'Buses get stuck in morning traffic and taxis are expensive, so he takes the train.'},
   listening:{mondai:'task',glossary:[{term:'空港',reading:'くうこう',meaning:{id:'bandara',en:'airport'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'会社[かいしゃ]で女[おんな]の人[ひと]と男[おとこ]の人[ひと]が話[はな]しています。男[おとこ]の人[ひと]はあした何[なに]で空港[くうこう]へ行[い]きますか。',translation:{id:'Di kantor wanita dan pria berbicara. Naik apa pria pergi ke bandara besok?',en:'At work a woman and man talk. How will the man go to the airport tomorrow?'}},
    {id:'t2',role:'female',section:'dialogue',text:'あした空港[くうこう]までバスで行[い]きますか。荷物[にもつ]が多[おお]いならタクシーも便利[べんり]ですよ。',translation:{id:'Besok ke bandara naik bus? Kalau barang banyak taksi juga praktis lho.',en:'Taking the bus to the airport tomorrow? A taxi is handy if you have lots of bags.'}},
    {id:'t3',role:'male',section:'dialogue',text:'タクシーは高[たか]いですし、朝[あさ]のバスは道[みち]が込[こ]むので、電車[でんしゃ]で行[い]くことにします。',translation:{id:'Taksi mahal dan bus pagi macet, jadi saya putuskan naik kereta saja.',en:'Taxis are pricey and morning buses hit traffic, so I’ll take the train.'}},
    {id:'t4',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]はあした何[なに]で空港[くうこう]へ行[い]きますか。',translation:{id:'Naik apa pria pergi ke bandara besok?',en:'How will the man go to the airport tomorrow?'}},
   ]},
  },
  {
   id:'N5F3-S3-Q07',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'女[おんな]の人[ひと]は、切符[きっぷ]を何枚[なんまい]買[か]いますか。',
   options:[{id:'a',text:'二枚[にまい]'},{id:'b',text:'三枚[さんまい]'},{id:'c',text:'四枚[よんまい]'},{id:'d',text:'五枚[ごまい]'}],
   answerId:'b',evidenceTurnIds:['t3'],
   explanation:{id:'Awalnya 4 orang, tetapi satu teman mendadak tidak bisa datang sehingga hanya beli 3 tiket (三枚お願いします).',en:'Originally 4 people, but one friend canceled, so she buys 3 tickets.'},
   listening:{mondai:'task',glossary:[{term:'切符',reading:'きっぷ',meaning:{id:'tiket / karcis',en:'ticket'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'美術館[びじゅつかん]で女[おんな]の人[ひと]と係[かかり]の人[ひと]が話[はな]しています。女[おんな]の人[ひと]はチケットを何枚[なんまい]買[か]いますか。',translation:{id:'Di museum seni wanita dan petugas berbicara. Berapa lembar tiket yang dibeli wanita?',en:'At an art museum a woman talks to staff. How many tickets does she buy?'}},
    {id:'t2',role:'male',section:'dialogue',text:'いらっしゃいませ。何枚[なんまい]ですか。',translation:{id:'Selamat datang. Berapa lembar?',en:'Welcome. How many tickets?'}},
    {id:'t3',role:'female',section:'dialogue',text:'四人[よにん]で来[く]る予定[よてい]でしたが、一人[ひとり]来[こ]られなくなったので、三枚[さんまい]お願[ねが]いします。',translation:{id:'Tadinya rencana 4 orang, tapi 1 orang tidak bisa datang, jadi tolong 3 lembar.',en:'Four of us planned to come, but one couldn’t make it, so three tickets please.'}},
    {id:'t4',role:'narrator',section:'question',text:'女[おんな]の人[ひと]はチケットを何枚[なんまい]買[か]いますか。',translation:{id:'Berapa lembar tiket yang dibeli wanita?',en:'How many tickets does she buy?'}},
   ]},
  },

  // --- Mondai 2: Point (6 Q) ---
  {
   id:'N5F3-S3-Q08',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'お店[みせ]は今日[きょう]、何時[なんじ]に閉[し]まりますか。',
   options:[
    {id:'a',text:'9時[じ]',visualId:'clock-0900'},
    {id:'b',text:'9時[じ]半[はん]',visualId:'clock-0930'},
    {id:'c',text:'10時[じ]',visualId:'clock-1000'},
    {id:'d',text:'10時[じ]半[はん]',visualId:'clock-1030'},
   ],
   answerId:'b',evidenceTurnIds:['t2'],
   explanation:{id:'Biasanya tutup jam 10 malam, tetapi khusus hari Minggu tutup 30 menit lebih awal pukul 9:30.',en:'Usually closes at 10:00, but on Sundays it closes at 9:30.'},
   listening:{mondai:'point',glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'スーパーのアナウンスを聞[き]いています。今日[きょう]、お店[みせ]は何時[なんじ]に閉[し]まりますか。',translation:{id:'Anda mendengar pengumuman supermarket. Jam berapa toko tutup hari ini?',en:'You hear a supermarket announcement. What time does the store close today?'}},
    {id:'t2',role:'female',section:'dialogue',text:'本日[ほんじつ]もご来店[らいてん]ありがとうございます。いつもは夜[よる]十時[じゅうじ]までですが、日曜日[にちようび]は九時半[くじはん]に閉[し]まります。お気[き]をつけください。',translation:{id:'Terima kasih sudah berkunjung. Biasanya sampai jam 10 malam, tetapi hari Minggu tutup pukul 9:30. Harap diperhatikan.',en:'Thank you for shopping with us. Usually open until 10:00 PM, on Sundays we close at 9:30.'}},
    {id:'t3',role:'narrator',section:'question',text:'今日[きょう]、お店[みせ]は何時[なんじ]に閉[し]まりますか。',translation:{id:'Jam berapa toko tutup hari ini?',en:'What time does the store close today?'}},
   ]},
  },
  {
   id:'N5F3-S3-Q09',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'女[おんな]の人[ひと]が一番[いちばん]好[す]きな日本[にほん]料理[りょうり]は何[なん]ですか。',
   options:[{id:'a',text:'すし'},{id:'b',text:'てんぷら'},{id:'c',text:'ラーメン'},{id:'d',text:'うどん'}],
   answerId:'d',evidenceTurnIds:['t3'],
   explanation:{id:'Sushi dan ramen suka, tetapi yang paling ia sukai adalah udon (一番好きなのはうどんです).',en:'She likes sushi and ramen, but her favorite is udon.'},
   listening:{mondai:'point',glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'男[おとこ]の人[ひと]と女[おんな]の人[ひと]が日本[にほん]の食[た]べ物[もの]を話[はな]しています。女[おんな]の人[ひと]が一番[いちばん]好[す]きなものは何[なん]ですか。',translation:{id:'Pria dan wanita membicarakan makanan Jepang. Apa yang paling disukai wanita?',en:'A man and woman discuss Japanese food. What is the woman’s favorite?'}},
    {id:'t2',role:'male',section:'dialogue',text:'日本[にほん]料理[りょうり]で何[なに]が一番[いちばん]好[す]きですか。やっぱりすしですか。',translation:{id:'Dari masakan Jepang apa yang paling Anda suka? Sushi ya?',en:'What Japanese food do you like best? Sushi?'}},
    {id:'t3',role:'female',section:'dialogue',text:'すしもラーメンも好[す]きですが、一番[いちばん]好[す]きなのはあたたかいうどんです。週[しゅう]に三回[さんかい]は食[た]べますよ。',translation:{id:'Sushi dan ramen saya suka, tapi yang paling saya suka udon hangat. Seminggu bisa makan tiga kali.',en:'I like sushi and ramen, but warm udon is my favorite. I eat it three times a week.'}},
    {id:'t4',role:'narrator',section:'question',text:'女[おんな]の人[ひと]が一番[いちばん]好[す]きなものは何[なん]ですか。',translation:{id:'Apa yang paling disukai wanita?',en:'What is the woman’s favorite?'}},
   ]},
  },
  {
   id:'N5F3-S3-Q10',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'男[おとこ]の学生[がくせい]はどうして昨日[きのう]テストを休[やす]みましたか。',
   options:[{id:'a',text:'電車[でんしゃ]が止[と]まったから'},{id:'b',text:'ねぼうしたから'},{id:'c',text:'熱[ねつ]があったから'},{id:'d',text:'日[ひ]をまちがえたから'}],
   answerId:'c',evidenceTurnIds:['t3'],
   explanation:{id:'Ia demam sejak pagi kemarin (きのうの朝から熱があって) sehingga tidak masuk tes.',en:'He had a fever from yesterday morning and had to miss the test.'},
   listening:{mondai:'point',glossary:[{term:'熱',reading:'ねつ',meaning:{id:'demam',en:'fever'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'先生[せんせい]と男[おとこ]の学生[がくせい]が話[はな]しています。男[おとこ]の学生[がくせい]はどうして昨日[きのう]休[やす]みましたか。',translation:{id:'Guru dan mahasiswa berbicara. Mengapa mahasiswa absen kemarin?',en:'A teacher and student talk. Why was the student absent yesterday?'}},
    {id:'t2',role:'female',section:'dialogue',text:'きのうテストに来[こ]なかったですね。電車[でんしゃ]が遅[おく]れましたか。',translation:{id:'Kemarin tidak datang tes ya. Apakah kereta terlambat?',en:'You missed yesterday’s test. Was the train delayed?'}},
    {id:'t3',role:'male',section:'dialogue',text:'すみません、きのうの朝[あさ]から熱[ねつ]があって、病院[びょういん]へ行[い]ったんです。今日[きょう]はもう元気[げんき]です。',translation:{id:'Maaf, sejak kemarin pagi saya demam jadi pergi ke rumah sakit. Hari ini sudah sehat.',en:'Sorry, I had a fever yesterday morning and went to the hospital. I feel fine today.'}},
    {id:'t4',role:'narrator',section:'question',text:'男[おとこ]の学生[がくせい]はどうして昨日[きのう]休[やす]みましたか。',translation:{id:'Mengapa mahasiswa absen kemarin?',en:'Why was the student absent yesterday?'}},
   ]},
  },
  {
   id:'N5F3-S3-Q11',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'女[おんな]の人[ひと]は、休[やす]みの日[ひ]によく何[なに]をしますか。',
   options:[{id:'a',text:'映画[えいが]を見[み]る'},{id:'b',text:'料理[りょうり]をする'},{id:'c',text:'写真[しゃしん]を撮[と]る'},{id:'d',text:'テニスをする'}],
   answerId:'c',evidenceTurnIds:['t3'],
   explanation:{id:'Ia baru membeli kamera bulan lalu, sehingga akhir pekan sering pergi ke taman memotret bunga dan burung.',en:'She bought a camera last month and often takes photos at the park on days off.'},
   listening:{mondai:'point',glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'男[おとこ]の人[ひと]と女[おんな]の人[ひと]が趣味[しゅみ]について話[はな]しています。女[おんな]の人[ひと]は最近[さいきん]、休[やす]みの日[ひ]によく何[なに]をしますか。',translation:{id:'Pria dan wanita membahas hobi. Belakangan apa yang sering dilakukan wanita saat hari libur?',en:'A man and woman discuss hobbies. What does the woman often do on days off lately?'}},
    {id:'t2',role:'male',section:'dialogue',text:'休[やす]みの日[ひ]はいつも何[なに]をしていますか。映画[えいが]を見[み]に行[い]きますか。',translation:{id:'Hari libur biasanya melakukan apa? Pergi nonton film?',en:'What do you usually do on days off? Go to the movies?'}},
    {id:'t3',role:'female',section:'dialogue',text:'先月[せんげつ]カメラを買[か]ったので、最近[さいきん]は公園[こうえん]へ行[い]って花[はな]や鳥[とり]の写真[しゃしん]をよく撮[と]っています。',translation:{id:'Karena bulan lalu beli kamera, belakangan saya sering ke taman memotret bunga dan burung.',en:'I bought a camera last month, so lately I often go to the park to photograph flowers and birds.'}},
    {id:'t4',role:'narrator',section:'question',text:'女[おんな]の人[ひと]は最近[さいきん]、休[やす]みの日[ひ]によく何[なに]をしますか。',translation:{id:'Belakangan apa yang sering dilakukan wanita saat hari libur?',en:'What does the woman often do on days off lately?'}},
   ]},
  },
  {
   id:'N5F3-S3-Q12',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'男[おとこ]の人[ひと]の家族[かぞく]は何人[なんにん]ですか。',
   options:[{id:'a',text:'三人[さんにん]'},{id:'b',text:'四人[よにん]'},{id:'c',text:'五人[ごにん]'},{id:'d',text:'六人[ろくにん]'}],
   answerId:'c',evidenceTurnIds:['t3'],
   explanation:{id:'Ayah, ibu, kakak perempuan, adik laki-laki, dan dirinya sendiri = 5 orang (五人家族です).',en:'Father, mother, older sister, younger brother, and himself = 5 people.'},
   listening:{mondai:'point',glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'女[おんな]の人[ひと]と男[おとこ]の人[ひと]が家族[かぞく]について話[はな]しています。男[おとこ]の人[ひと]の家族[かぞく]は何人[なんにん]ですか。',translation:{id:'Wanita dan pria membicarakan keluarga. Ada berapa orang di keluarga pria?',en:'A woman and man talk about family. How many people are in the man’s family?'}},
    {id:'t2',role:'female',section:'dialogue',text:'ご家族[かぞく]は何人[なんにん]ですか。ご兄弟[きょうだい]はいますか。',translation:{id:'Keluarga Anda berapa orang? Punya saudara?',en:'How many people are in your family? Do you have siblings?'}},
    {id:'t3',role:'male',section:'dialogue',text:'両親[りょうしん]と、姉[あね]が一人[ひとり]、弟[おとうと]が一人[ひとり]います。私[わたし]を入[い]れて五人[ごにん]です。',translation:{id:'Ada kedua orang tua, satu kakak perempuan, dan satu adik laki-laki. Termasuk saya total lima orang.',en:'My parents, one older sister, and one younger brother. Including me, five people.'}},
    {id:'t4',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]の家族[かぞく]は何人[なんにん]ですか。',translation:{id:'Ada berapa orang di keluarga pria?',en:'How many people are in the man’s family?'}},
   ]},
  },
  {
   id:'N5F3-S3-Q13',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'この電車[でんしゃ]は、次[つぎ]にどの駅[えき]に止[と]まりますか。',
   options:[{id:'a',text:'さくら駅[えき]'},{id:'b',text:'みどり駅[えき]'},{id:'c',text:'やま駅[えき]'},{id:'d',text:'うみ駅[えき]'}],
   answerId:'b',evidenceTurnIds:['t2'],
   explanation:{id:'Kereta ekspres ini tidak berhenti di Stasiun Sakura, perhentian berikutnya adalah Stasiun Midori (次はみどり駅に止まります).',en:'This express skips Sakura Station; the next stop is Midori Station.'},
   listening:{mondai:'point',glossary:[{term:'急行',reading:'きゅうこう',meaning:{id:'kereta ekspres',en:'express train'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'電車[でんしゃ]のアナウンスを聞[き]いています。この電車[でんしゃ]は次[つぎ]にどの駅[えき]に止[と]まりますか。',translation:{id:'Anda mendengar pengumuman di kereta. Stasiun mana perhentian berikutnya?',en:'You hear a train announcement. Which station is the next stop?'}},
    {id:'t2',role:'male',section:'dialogue',text:'ご乗車[じょうしゃ]ありがとうございます。この急行[きゅうこう]は、さくら駅[えき]には止[と]まりません。次[つぎ]はみどり駅[えき]に止[と]まります。',translation:{id:'Terima kasih telah naik. Kereta ekspres ini tidak berhenti di Stasiun Sakura. Berikutnya berhenti di Stasiun Midori.',en:'Thank you for riding. This express does not stop at Sakura Station. The next stop is Midori Station.'}},
    {id:'t3',role:'narrator',section:'question',text:'この電車[でんしゃ]は次[つぎ]にどの駅[えき]に止[と]まりますか。',translation:{id:'Stasiun mana perhentian berikutnya?',en:'Which station is the next stop?'}},
   ]},
  },

  // --- Mondai 3: Utterance (5 Q with line-art scenes, balanced a/b/c) ---
  {
   id:'N5F3-S3-Q14',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。すみません、もう少[すこ]し大[おお]きいサイズはありますか。'},
    {id:'b',text:'２。すみません、もう少[すこ]し大[おお]きくしてください。'},
    {id:'c',text:'３。すみません、これは買[か]ってはいけません。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Menanyakan apakah ada ukuran baju yang lebih besar menggunakan 「もう少し大きいサイズはありますか」.',en:'Asking if a larger size is available uses 「もう少し大きいサイズはありますか」.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'服[ふく]の店[みせ]',speakerRole:'客[きゃく]',listenerRole:'店員[てんいん]',description:'見[み]ているシャツが少[すこ]し小[ちい]さいようです。もっと大[おお]きいサイズがあるか聞[き]きたいです。',descriptionTranslation:{id:'Kemeja yang Anda lihat tampak agak kecil. Anda ingin menanyakan apakah ada ukuran lebih besar.',en:'The shirt looks a little small and you want to ask for a bigger size.'},illustration:'shop-tryon'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'服[ふく]の店[みせ]でシャツが少[すこ]し小[ちい]さいです。大[おお]きいサイズがあるか聞[き]きたいです。店員[てんいん]に何[なん]と言[い]いますか。',translation:{id:'Di toko baju kemejanya agak kecil. Ingin tanya ukuran lebih besar. Apa yang kamu katakan?',en:'At a shop a shirt is too small. You want to ask for a bigger size. What do you say?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。すみません、もう少[すこ]し大[おお]きいサイズはありますか。',translation:{id:'1. Permisi, apakah ada ukuran yang sedikit lebih besar?',en:'1. Excuse me, do you have a slightly larger size?'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。すみません、もう少[すこ]し大[おお]きくしてください。',translation:{id:'2. Permisi, tolong besarkan sedikit.',en:'2. Excuse me, please make it bigger.'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。すみません、これは買[か]ってはいけません。',translation:{id:'3. Permisi, ini tidak boleh dibeli.',en:'3. Excuse me, this must not be bought.'}},
   ]},
  },
  {
   id:'N5F3-S3-Q15',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。すみません、もう帰[かえ]ってください。'},
    {id:'b',text:'２。すみません、お会計[かいけい]をお願[ねが]いします。'},
    {id:'c',text:'３。すみません、いただきます。'},
   ],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Setelah selesai makan dan ingin membayar tagihan di restoran, gunakan 「お会計をお願いします」.',en:'Asking for the check after a meal uses 「お会計をお願いします」.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'レストラン',speakerRole:'客[きゃく]',listenerRole:'店員[てんいん]',description:'食事[しょくじ]が終[お]わりました。お金[かね]を払[はら]いたいです。',descriptionTranslation:{id:'Anda sudah selesai makan dan ingin membayar.',en:'You finished eating and want to pay the bill.'},illustration:'restaurant-menu'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'レストランで食事[しょくじ]が終[お]わりました。お金[かね]を払[はら]いたいです。店員[てんいん]に何[なん]と言[い]いますか。',translation:{id:'Di restoran kamu selesai makan dan ingin membayar. Apa yang kamu katakan pada pelayan?',en:'You finished eating at a restaurant and want to pay. What do you say?'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。すみません、もう帰[かえ]ってください。',translation:{id:'1. Permisi, tolong pulang sekarang.',en:'1. Excuse me, please go home now.'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。すみません、お会計[かいけい]をお願[ねが]いします。',translation:{id:'2. Permisi, tolong bon/pembayarannya.',en:'2. Excuse me, the check please.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。すみません、いただきます。',translation:{id:'3. Permisi, selamat makan.',en:'3. Excuse me, thank you for the meal (before eating).'}},
   ]},
  },
  {
   id:'N5F3-S3-Q16',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。先生[せんせい]、黒板[こくばん]を消[け]さないでください。'},
    {id:'b',text:'２。先生[せんせい]、字[じ]が小[ちい]さすぎますよ。'},
    {id:'c',text:'３。すみません、ちょっと見[み]えないので、もう少[すこ]し大[おお]きく書[か]いていただけませんか。'},
   ],
   answerId:'c',evidenceTurnIds:['c3'],
   explanation:{id:'Mengawali dengan 「すみません、ちょっと見えないので」 lalu meminta menulis lebih besar terdengar paling sopan kepada guru.',en:'Explaining briefly that it is hard to see and politely asking the teacher to write larger is most appropriate.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'教室[きょうしつ]',speakerRole:'学生[がくせい]',listenerRole:'先生[せんせい]',description:'黒板[こくばん]の字[じ]が小[ちい]さくて後[うし]ろから見[み]えません。大[おお]きく書[か]いてほしいです。',descriptionTranslation:{id:'Tulisan di papan tulis terlalu kecil dari belakang. Anda ingin guru menulis lebih besar.',en:'The writing on the board is too small to read from the back; you want the teacher to write bigger.'},illustration:'classroom-fast'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'黒板[こくばん]の字[じ]が小[ちい]さくてよく見[み]えません。先生[せんせい]に大[おお]きく書[か]いてほしいとき、何[なん]と言[い]いますか。',translation:{id:'Tulisan di papan tulis terlalu kecil sehingga tidak terlihat. Apa yang kamu katakan pada guru?',en:'The handwriting on the board is too small to see. What do you say to the teacher?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。先生[せんせい]、黒板[こくばん]を消[け]さないでください。',translation:{id:'1. Guru, tolong jangan hapus papan tulis.',en:'1. Teacher, please don’t erase the board.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。先生[せんせい]、字[じ]が小[ちい]さすぎますよ。',translation:{id:'2. Guru, tulisannya kekecilan lho (terlalu langsung/kurang sopan).',en:'2. Teacher, your letters are way too small (too blunt).'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。すみません、ちょっと見[み]えないので、もう少[すこ]し大[おお]きく書[か]いていただけませんか。',translation:{id:'3. Maaf, agak kurang terlihat, maukah Anda menulis sedikit lebih besar?',en:'3. Excuse me, it’s a bit hard to see—could you write slightly larger?'}},
   ]},
  },
  {
   id:'N5F3-S3-Q17',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。すみません、ここは寒[さむ]いですから出[で]てください。'},
    {id:'b',text:'２。すみません、エアコンが強[つよ]くて少[すこ]し寒[さむ]いんですが。'},
    {id:'c',text:'３。すみません、もっと寒[さむ]くしてください。'},
   ],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Menyampaikan keluhan secara halus di restoran menggunakan 「少し寒いんですが」.',en:'Politely letting staff know the AC feels cold uses 「少し寒いんですが」.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'レストラン',speakerRole:'客[きゃく]',listenerRole:'店員[てんいん]',description:'店[みせ]の中[なか]のエアコンが強[つよ]くて寒[さむ]いです。店員[てんいん]に伝[つた]えたいです。',descriptionTranslation:{id:'AC di dalam restoran terlalu kencang sehingga dingin. Anda ingin memberi tahu pelayan.',en:'The AC inside the restaurant is too cold and you want to tell the server.'},illustration:'restaurant-cold'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'レストランの中[なか]がエアコンでとても寒[さむ]いです。店員[てんいん]に何[なん]と言[い]いますか。',translation:{id:'Di dalam restoran sangat dingin karena AC. Apa yang kamu katakan pada pelayan?',en:'It is very cold inside the restaurant because of the AC. What do you say to the server?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。すみません、ここは寒[さむ]いですから出[で]てください。',translation:{id:'1. Maaf, di sini dingin jadi tolong keluar.',en:'1. Excuse me, it’s cold here so please leave.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。すみません、エアコンが強[つよ]くて少[すこ]し寒[さむ]いんですが。',translation:{id:'2. Permisi, AC-nya kencang jadi agak dingin…',en:'2. Excuse me, the AC is strong so it’s a bit cold…'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。すみません、もっと寒[さむ]くしてください。',translation:{id:'3. Permisi, tolong buat lebih dingin lagi.',en:'3. Excuse me, please make it colder.'}},
   ]},
  },
  {
   id:'N5F3-S3-Q18',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。お先[さき]に失礼[しつれい]します。'},
    {id:'b',text:'２。おはようございます。'},
    {id:'c',text:'３。ただいま帰[かえ]りました。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Saat pulang lebih dulu dari rekan kerja yang masih di ruangan, ucapkan 「お先に失礼します」.',en:'When leaving work before colleagues, say 「お先に失礼します」.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'会社[かいしゃ]',speakerRole:'あなた',listenerRole:'同僚[どうりょう]',description:'自分[じぶん]の仕事[しごと]が終[お]わって、みんなより先[さき]に帰[かえ]ります。',descriptionTranslation:{id:'Pekerjaan Anda selesai dan Anda pulang lebih dulu daripada yang lain.',en:'Your work is done and you are leaving earlier than everyone else.'},illustration:'office-leave'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'会社[かいしゃ]で自分[じぶん]の仕事[しごと]が終[お]わりました。みんなより先[さき]に帰[かえ]るとき、何[なん]と言[い]いますか。',translation:{id:'Di kantor pekerjaanmu selesai dan kamu pulang lebih dulu. Apa yang kamu katakan?',en:'You finished work and are leaving before others. What do you say?'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。お先[さき]に失礼[しつれい]します。',translation:{id:'1. Permisi saya pulang duluan.',en:'1. Excuse me for leaving first.'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。おはようございます。',translation:{id:'2. Selamat pagi.',en:'2. Good morning.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。ただいま帰[かえ]りました。',translation:{id:'3. Saya sudah pulang (diucapkan saat tiba di rumah).',en:'3. I am home (said upon arriving home).'}},
   ]},
  },

  // --- Mondai 4: Response (6 Q, balanced a/b/c) ---
  {
   id:'N5F3-S3-Q19',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。いいえ、まだ乗[の]ったことがありません。'},{id:'b',text:'２。はい、きのう買[か]いました。'},{id:'c',text:'３。ええ、とても寒[さむ]かったです。'}],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Pertanyaan pengalaman (乗ったことがありますか) dijawab いいえ、まだ乗ったことがありません.',en:'“Have you ever ridden the Shinkansen?” is answered with “No, I haven’t ridden it yet.”'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'female',section:'dialogue',text:'新幹線[しんかんせん]に乗[の]ったことがありますか。',translation:{id:'Apakah kamu pernah naik Shinkansen?',en:'Have you ever ridden the Shinkansen?'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。いいえ、まだ乗[の]ったことがありません。',translation:{id:'1. Belum, saya belum pernah naik.',en:'1. No, I haven’t ridden it yet.'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。はい、きのう買[か]いました。',translation:{id:'2. Ya, saya beli kemarin.',en:'2. Yes, I bought it yesterday.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。ええ、とても寒[さむ]かったです。',translation:{id:'3. Ya, sangat dingin.',en:'3. Yes, it was very cold.'}},
   ]},
  },
  {
   id:'N5F3-S3-Q20',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。はい、ありがとうございます。'},{id:'b',text:'２。すみません、今[いま]ちょっと忙[いそが]しいんです。'},{id:'c',text:'３。いいえ、どういたしまして。'}],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Menjawab permintaan tolong saat sedang sibuk secara sopan: すみません、今ちょっと忙しいんです.',en:'Politely declining a request while busy uses すみません、今ちょっと忙しいんです.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'male',section:'dialogue',text:'すみません、今[いま]ちょっと手伝[てつだ]ってくれますか。',translation:{id:'Maaf, bisakah bantu saya sebentar sekarang?',en:'Excuse me, could you help me for a moment right now?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。はい、ありがとうございます。',translation:{id:'1. Ya, terima kasih.',en:'1. Yes, thank you.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。すみません、今[いま]ちょっと忙[いそが]しいんです。',translation:{id:'2. Maaf, sekarang saya agak sibuk.',en:'2. Sorry, I am a bit busy right now.'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。いいえ、どういたしまして。',translation:{id:'3. Tidak, sama-sama.',en:'3. No, you’re welcome.'}},
   ]},
  },
  {
   id:'N5F3-S3-Q21',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。はい、さようなら。'},{id:'b',text:'２。はい、わかりました。'},{id:'c',text:'３。いいえ、どういたしまして。'}],
   answerId:'c',evidenceTurnIds:['c3'],
   explanation:{id:'Membalas ucapan terima kasih atas bantuan (手伝ってくれてありがとう) dengan いいえ、どういたしまして.',en:'Replying to thanks for helping uses いいえ、どういたしまして.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'female',section:'dialogue',text:'きのうは手伝[てつだ]ってくれて、本当[ほんとう]にありがとうございました。',translation:{id:'Terima kasih banyak sudah membantu kemarin.',en:'Thank you so much for helping yesterday.'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。はい、さようなら。',translation:{id:'1. Ya, selamat tinggal.',en:'1. Yes, goodbye.'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。はい、わかりました。',translation:{id:'2. Ya, saya mengerti.',en:'2. Yes, understood.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。いいえ、どういたしまして。',translation:{id:'3. Sama-sama.',en:'3. Not at all, you’re welcome.'}},
   ]},
  },
  {
   id:'N5F3-S3-Q22',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。ううん、家[いえ]でゆっくりするつもりだよ。'},{id:'b',text:'２。うん、きのう行[い]ったよ。'},{id:'c',text:'３。はい、いただきます。'}],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Menjawab pertanyaan kasual tentang rencana akhir pekan (どこか行くの？) memakai ううん、家でゆっくりするつもりだよ.',en:'Replying to a casual weekend question uses ううん、家でゆっくりするつもりだよ.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'male',section:'dialogue',text:'今度[こんど]の休[やす]み、どこか行[い]くの？',translation:{id:'Liburan nanti mau pergi ke mana?',en:'Are you going anywhere on the upcoming break?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。ううん、家[いえ]でゆっくりするつもりだよ。',translation:{id:'1. Tidak, rencananya santai di rumah saja.',en:'1. No, I plan to relax at home.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。うん、きのう行[い]ったよ。',translation:{id:'2. Ya, kemarin pergi.',en:'2. Yes, I went yesterday.'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。はい、いただきます。',translation:{id:'3. Ya, selamat makan.',en:'3. Yes, thank you for the meal.'}},
   ]},
  },
  {
   id:'N5F3-S3-Q23',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。ええ、とても重[おも]いです。'},{id:'b',text:'２。コーヒーをお願[ねが]いします。'},{id:'c',text:'３。いいえ、まだ食[た]べていません。'}],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Pertanyaan pilihan dua minuman (コーヒーと紅茶、どちらがいいですか) dijawab コーヒーをお願いします.',en:'Choosing between coffee and tea is answered with コーヒーをお願いします.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'female',section:'dialogue',text:'コーヒーと紅茶[こうちゃ]、どちらがいいですか。',translation:{id:'Kopi atau teh hitam, mana yang Anda inginkan?',en:'Coffee or black tea, which would you prefer?'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。ええ、とても重[おも]いです。',translation:{id:'1. Ya, sangat berat.',en:'1. Yes, it is very heavy.'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。コーヒーをお願[ねが]いします。',translation:{id:'2. Tolong kopi.',en:'2. Coffee, please.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。いいえ、まだ食[た]べていません。',translation:{id:'3. Tidak, saya belum makan.',en:'3. No, I haven’t eaten yet.'}},
   ]},
  },
  {
   id:'N5F3-S3-Q24',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。はい、とても暑[あつ]いです。'},{id:'b',text:'２。いいえ、知[し]っています。'},{id:'c',text:'３。ええ、よくわかりました。'}],
   answerId:'c',evidenceTurnIds:['c3'],
   explanation:{id:'Menjawab pertanyaan guru apakah siswa sudah paham penjelasan (わかりましたか) dengan ええ、よくわかりました.',en:'Replying to “Did you understand?” uses ええ、よくわかりました.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'male',section:'dialogue',text:'今[いま]の説明[せつめい]、わかりましたか。',translation:{id:'Apakah penjelasan barusan sudah dipahami?',en:'Did you understand that explanation?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。はい、とても暑[あつ]いです。',translation:{id:'1. Ya, sangat panas.',en:'1. Yes, it is very hot.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。いいえ、知[し]っています。',translation:{id:'2. Tidak, saya tahu.',en:'2. No, I know.'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。ええ、よくわかりました。',translation:{id:'3. Ya, saya paham dengan baik.',en:'3. Yes, I understood clearly.'}},
   ]},
  },
 ],
};
