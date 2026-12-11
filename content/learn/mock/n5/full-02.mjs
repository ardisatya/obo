import {MONDAI_LABELS,makeSections} from '../shared.mjs';

export default {
 id:'N5-FULL-02',
 format:'full',
 title:{id:'Simulasi Penuh JLPT N5 · Paket 02',en:'JLPT N5 Full Mock Exam · Pack 02'},
 subtitle:{id:'Format & jumlah soal persis JLPT N5 resmi (90 menit · 67 soal · 21+22+24)',en:'Exact official JLPT N5 structure & counts (90 min · 67 questions · 21+22+24)'},
 summary:{
  id:'Simulasi penuh JLPT N5 berjumlah tepat 67 soal sesuai ujian resmi Japan Foundation/JEES: 21 文字・語彙 (termasuk 言い換え類義 4 kalimat utuh), 22 文法・読解, dan 24 聴解 lengkap audio offline ElevenLabs.',
  en:'Full JLPT N5 mock exam matching exact official Japan Foundation/JEES counts (67 questions): 21 Vocabulary/Kanji (full-sentence paraphrases), 22 Grammar/Reading, and 24 Listening with offline ElevenLabs audio.',
 },
 sections:makeSections({mojiSec:20*60,bunpouSec:40*60,choukaiSec:30*60}),
 clozePassages:[
  {
   id:'N5-F02-CLZ1',
   title:'エッセイ：わたしのまいあさ',
   intro:'次の文章を読んで、【1】から【4】に入る最もよいものを選んでください。',
   paragraphs:[
    'わたしは まいあさ ろくじはんに おきます。おきて【1】、まず かおを あらって、あさごはんを たべます。',
    'あさごはんは いつも パンと たまごです。ときどき コーヒー【2】 のみます。しちじはんに いえを でて、えきまで あるきます。えきから だいがくまで でんしゃで にじゅっぷんぐらい かかります。',
    'でんしゃの なかでは、いつも にほんごの ほんを【3】 おんがくを きいたり します。あさの でんしゃは ひとが おおい【4】、すわることが できません。でも、まいにち べんきょうできて たのしいです。',
   ],
   fullTranslation:{
    id:'Saya bangun setiap pagi pukul 6:30. Setelah bangun, pertama saya mencuci muka lalu makan sarapan. Sarapan saya selalu roti dan telur. Kadang-kadang saya juga minum kopi. Pukul 7:30 saya keluar rumah dan berjalan ke stasiun. Dari stasiun ke kampus naik kereta memakan waktu sekitar 20 menit. Di dalam kereta saya selalu membaca buku bahasa Jepang, mendengarkan musik, dan sebagainya. Karena kereta pagi ramai orang, saya tidak bisa duduk. Namun, setiap hari bisa belajar jadi menyenangkan.',
    en:'I wake up every morning at 6:30. After waking up, I wash my face and eat breakfast. Breakfast is always bread and eggs. Sometimes I drink coffee too. I leave home at 7:30 and walk to the station. From the station to university takes about 20 minutes by train. On the train I always read Japanese books, listen to music, and so on. Because morning trains are crowded, I cannot sit. Still, being able to study every day is fun.',
   },
  },
 ],
 readingPassages:[
  {
   id:'N5-F02-RD1',
   kind:'short',
   title:'メモ：かぎの ばしょ',
   documentLabel:'メモ',
   header:{to:'アキラくんへ',from:'姉[あね]より'},
   blocks:[
    {
     type:'paragraph',
     sentences:[
      {id:'s1',ja:'きょうは ともだちと ばんごはんを たべてから かえります。',translation:{id:'Hari ini kakak pulang setelah makan malam bersama teman.',en:'Today I will come home after eating dinner with a friend.'}},
      {id:'s2',ja:'いえの かぎは いつも げんかんの たなに おきますが、きょうは わたしの つくえの うえに あります。',translation:{id:'Kunci rumah biasanya ditaruh di rak pintu masuk, tetapi hari ini ada di atas meja kakak.',en:'The house key is usually on the entryway shelf, but today it is on my desk.'}},
      {id:'s3',ja:'でかける とき、わすれないで もって いってくださいね。',translation:{id:'Saat keluar nanti, jangan lupa dibawa ya.',en:'Please do not forget to take it when you go out.'}},
     ],
    },
   ],
   glossary:[{term:'玄関',reading:'げんかん',meaning:{id:'pintu masuk rumah (genkan)',en:'entryway'}}],
   fullTranslation:{
    id:'Untuk Akira (dari Kakak): Hari ini kakak pulang setelah makan malam dengan teman. Kunci rumah biasa ditaruh di rak pintu masuk, tapi hari ini ada di atas meja kakak. Jangan lupa dibawa saat keluar ya.',
    en:'To Akira (from older sister): Today I am coming home after dinner with a friend. The house key is usually on the entryway shelf, but today it is on my desk. Do not forget to take it when going out.',
   },
  },
  {
   id:'N5-F02-RD2',
   kind:'short',
   title:'お知[し]らせ：図書館[としょかん]のパソコンコーナー',
   documentLabel:'お知らせ',
   blocks:[
    {
     type:'paragraph',
     sentences:[
      {id:'s1',ja:'あした（金曜日[きんようび]）は 機械[きかい]の チェックのため、午前中[ごぜんちゅう] パソコンを つかうことが できません。',translation:{id:'Besok (Jumat) karena pengecekan mesin, pagi hari komputer tidak dapat digunakan.',en:'Tomorrow (Friday), due to equipment checks, computers cannot be used in the morning.'}},
      {id:'s2',ja:'午後[ごご]一時[いちじ]から いつもどおり つかうことが できます。',translation:{id:'Mulai pukul 1 siang dapat digunakan seperti biasa.',en:'From 1:00 PM they can be used as usual.'}},
      {id:'s3',ja:'なお、本[ほん]を よんだり かりたり することは、朝[あさ]九時[くじ]から できます。',translation:{id:'Adapun membaca dan meminjam buku tetap bisa sejak pukul 9 pagi.',en:'Reading and borrowing books remain available from 9:00 AM.'}},
     ],
    },
   ],
   glossary:[{term:'午前中',reading:'ごぜんちゅう',meaning:{id:'sepanjang pagi (sebelum jam 12)',en:'during the morning'}}],
   fullTranslation:{
    id:'Pengumuman Pojok Komputer Perpustakaan: Besok (Jumat) karena pengecekan mesin, komputer tidak bisa dipakai pada pagi hari. Mulai pukul 13:00 bisa dipakai seperti biasa. Membaca dan meminjam buku tetap buka sejak pukul 09:00.',
    en:'Library PC Corner Notice: Tomorrow (Friday) PCs are unavailable in the morning due to maintenance. Regular use resumes at 1:00 PM. Reading and borrowing books are available from 9:00 AM.',
   },
  },
  {
   id:'N5-F02-RD3',
   kind:'medium',
   title:'手紙[てがみ]：きょねんの ふゆやすみ',
   documentLabel:'手紙',
   header:{to:'マリアさんへ',from:'ハルカより',date:'1月[がつ]10日[とおか]'},
   blocks:[
    {
     type:'paragraph',
     sentences:[
      {id:'s1',ja:'マリアさん、おげんきですか。わたしは ふゆやすみに かぞくと おじいさんの いえへ いきました。',translation:{id:'Maria, apa kabar? Saat liburan musim dingin saya pergi ke rumah kakek bersama keluarga.',en:'Maria, how are you? Over winter break I went to my grandfather’s house with my family.'}},
      {id:'s2',ja:'おじいさんの いえは やまの ちかくに あって、とても さむいですが、ゆきが たくさん ふって きれいでした。',translation:{id:'Rumah kakek ada di dekat gunung dan sangat dingin, tetapi salju turun lebat sekali dan indah.',en:'Grandfather’s house is near the mountains and very cold, but lots of snow fell and it was beautiful.'}},
     ],
    },
    {
     type:'paragraph',
     sentences:[
      {id:'s3',ja:'おとうとと にわで ゆきだるまを つくったり、あたたかい おんせんに はいったり しました。',translation:{id:'Bersama adik laki-laki saya membuat boneka salju di halaman, berendam di pemandian air panas, dan lain-lain.',en:'With my younger brother I built a snowman in the yard, soaked in a warm hot spring, and more.'}},
      {id:'s4',ja:'よるは おばあさんが つくってくれた なべりょうりを たべました。やさいが たくさん はいっていて、とても おいしかったです。',translation:{id:'Malamnya kami makan masakan nabe buatan nenek. Banyak sayurannya dan sangat lezat.',en:'At night we ate hot pot made by Grandmother. It had lots of vegetables and was delicious.'}},
      {id:'s5',ja:'こんど しゃしんを みせますね。また がっこうで あいましょう。',translation:{id:'Lain kali saya tunjukkan fotonya ya. Sampai jumpa lagi di sekolah.',en:'I will show you the photos next time. See you at school.'}},
     ],
    },
   ],
   glossary:[
    {term:'雪だるま',reading:'ゆきだるま',meaning:{id:'boneka salju',en:'snowman'}},
    {term:'鍋料理',reading:'なべりょうり',meaning:{id:'masakan hot pot (nabe)',en:'hot pot dish'}},
   ],
   fullTranslation:{
    id:'Untuk Maria (dari Haruka, 10 Jan): Maria apa kabar? Libur musim dingin lalu saya ke rumah kakek bersama keluarga. Rumahnya dekat gunung, dingin tapi saljunya indah. Bersama adik saya membuat boneka salju dan berendam di onsen. Malamnya makan nabe buatan nenek yang penuh sayur dan enak sekali. Nanti kutunjukkan fotonya di sekolah ya.',
    en:'To Maria (from Haruka, Jan 10): How are you? Over winter break I visited Grandfather’s house with my family. Near the mountains it was cold, but the heavy snow was lovely. My little brother and I built a snowman and enjoyed a hot spring. At night we ate Grandmother’s vegetable hot pot. I will show you the photos at school.',
   },
  },
  {
   id:'N5-F02-RD4',
   kind:'info',
   title:'さくら市[し] 日本語[にほんご]きょうしつ',
   documentLabel:'パンフレット',
   blocks:[
    {
     type:'table',
     caption:'クラスと 時間[じかん]',
     headers:['クラス','曜日[ようび]','時間[じかん]','おかね（一[いっ]か月[げつ]）'],
     rows:[
      {id:'r1',cells:['あさクラス','火[か]・木[もく]','10:00〜11:30','1,000円[えん]'],translation:{id:'Kelas Pagi: Sel & Kam 10:00–11:30, 1.000 yen/bulan',en:'Morning Class: Tue & Thu 10:00–11:30, 1,000 yen/mo'}},
      {id:'r2',cells:['よるクラス','水[すい]・金[きん]','19:00〜20:30','1,500円[えん]'],translation:{id:'Kelas Malam: Rab & Jum 19:00–20:30, 1.500 yen/bulan',en:'Evening Class: Wed & Fri 19:00–20:30, 1,500 yen/mo'}},
      {id:'r3',cells:['どようクラス','土[ど]','14:00〜16:00','1,200円[えん]'],translation:{id:'Kelas Sabtu: Sab 14:00–16:00, 1.200 yen/bulan',en:'Saturday Class: Sat 14:00–16:00, 1,200 yen/mo'}},
     ],
    },
    {
     type:'notice-box',
     heading:'お知[し]らせ',
     sentences:[
      {id:'n1',ja:'テキスト代[だい]は べつに 500円[えん] かかります（さいしょの つきだけ）。',translation:{id:'Biaya buku teks terpisah 500 yen (hanya bulan pertama).',en:'Textbook costs an extra 500 yen (first month only).'}},
      {id:'n2',ja:'学生[がくせい]は まい月[つき]の おかねが 200円[えん] やすくなります。',translation:{id:'Pelajar mendapat potongan biaya bulanan 200 yen.',en:'Students receive a 200-yen monthly discount.'}},
     ],
    },
   ],
   glossary:[{term:'テキスト代',reading:'テキストだい',meaning:{id:'biaya buku pelajaran',en:'textbook fee'}}],
   fullTranslation:{
    id:'Kelas Bahasa Jepang Kota Sakura: Kelas Pagi Sel/Kam 10:00–11:30 (1.000 yen), Kelas Malam Rab/Jum 19:00–20:30 (1.500 yen), Kelas Sabtu Sab 14:00–16:00 (1.200 yen). Buku teks 500 yen (bulan pertama saja). Pelajar diskon 200 yen per bulan.',
    en:'Sakura City Japanese Classes: Morning Tue/Thu 10:00–11:30 (1,000 yen), Evening Wed/Fri 19:00–20:30 (1,500 yen), Saturday Sat 14:00–16:00 (1,200 yen). Textbook 500 yen (first month only). Students get 200 yen off monthly tuition.',
   },
  },
 ],
 questions:[
  // ===== SECTION 1: MOJI/GOI (21 Q: 7 + 5 + 6 + 3) =====
  {id:'N5F2-S1-Q01',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'この図書館は月曜日が休みです。',underlinedTarget:'休み',options:[{id:'a',text:'やすみ'},{id:'b',text:'たのみ'},{id:'c',text:'のみ'},{id:'d',text:'よみ'}],answerId:'a',explanation:{id:'「休み」 dibaca やすみ (libur/tutup).',en:'休み is read やすみ (closed/holiday).'}},
  {id:'N5F2-S1-Q02',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'あした友達に手紙を書きます。',underlinedTarget:'書きます',options:[{id:'a',text:'ききます'},{id:'b',text:'かきます'},{id:'c',text:'いきます'},{id:'d',text:'よみます'}],answerId:'b',explanation:{id:'「書きます」 dibaca かきます (menulis).',en:'書きます is read かきます (to write).'}},
  {id:'N5F2-S1-Q03',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'テーブルの上にりんごが三つあります。',underlinedTarget:'三つ',options:[{id:'a',text:'ふたつ'},{id:'b',text:'みっつ'},{id:'c',text:'よっつ'},{id:'d',text:'いつつ'}],answerId:'b',explanation:{id:'「三つ」 (3 buah) dibaca みっつ.',en:'三つ (three items) is read みっつ.'}},
  {id:'N5F2-S1-Q04',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'ここから右へ曲がってください。',underlinedTarget:'右',options:[{id:'a',text:'ひだり'},{id:'b',text:'まえ'},{id:'c',text:'みぎ'},{id:'d',text:'うしろ'}],answerId:'c',explanation:{id:'「右」 dibaca みぎ (kanan). 左 = ひだり.',en:'右 is read みぎ (right).'}},
  {id:'N5F2-S1-Q05',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'姉は東京の会社で働いています。',underlinedTarget:'会社',options:[{id:'a',text:'かいしゃ'},{id:'b',text:'がいしゃ'},{id:'c',text:'かしゃ'},{id:'d',text:'かいさ'}],answerId:'a',explanation:{id:'「会社」 dibaca かいしゃ (perusahaan).',en:'会社 is read かいしゃ (company).'}},
  {id:'N5F2-S1-Q06',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'父は毎週日曜日に新聞を読みます。',underlinedTarget:'毎週',options:[{id:'a',text:'まいにち'},{id:'b',text:'まいつき'},{id:'c',text:'まいとし'},{id:'d',text:'まいしゅう'}],answerId:'d',explanation:{id:'「毎週」 dibaca まいしゅう (setiap minggu).',en:'毎週 is read まいしゅう (every week).'}},
  {id:'N5F2-S1-Q07',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'このかばんは少し重いです。',underlinedTarget:'少し',options:[{id:'a',text:'すこし'},{id:'b',text:'おおい'},{id:'c',text:'ちいさい'},{id:'d',text:'はやい'}],answerId:'a',explanation:{id:'「少し」 dibaca すこし (sedikit).',en:'少し is read すこし (a little).'}},

  {id:'N5F2-S1-Q08',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'きのう、あたらしいくつをかいました。',underlinedTarget:'かいました',options:[{id:'a',text:'書いました'},{id:'b',text:'買いました'},{id:'c',text:'聞いました'},{id:'d',text:'見いました'}],answerId:'b',explanation:{id:'かいました (membeli) ditulis 買いました.',en:'かいました (bought) is written 買いました.'}},
  {id:'N5F2-S1-Q09',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'あめがふっていますから、まどをしめてください。',underlinedTarget:'あめ',options:[{id:'a',text:'雪'},{id:'b',text:'電'},{id:'c',text:'雨'},{id:'d',text:'雲'}],answerId:'c',explanation:{id:'あめ (hujan) ditulis 雨.',en:'あめ (rain) is written 雨.'}},
  {id:'N5F2-S1-Q10',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'ごご三時にえきで会いましょう。',underlinedTarget:'ごご',options:[{id:'a',text:'午前'},{id:'b',text:'午後'},{id:'c',text:'牛後'},{id:'d',text:'午外'}],answerId:'b',explanation:{id:'ごご (sore / PM) ditulis 午後. 午前 = ごぜん (AM).',en:'ごご (PM/afternoon) is written 午後.'}},
  {id:'N5F2-S1-Q11',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'わたしはまいあさこーひーを飲みます。',underlinedTarget:'こーひー',options:[{id:'a',text:'コヒー'},{id:'b',text:'コーヒ'},{id:'c',text:'コーヒー'},{id:'d',text:'ゴーヒー'}],answerId:'c',explanation:{id:'Kata serapan coffee ditulis コーヒー (keduanya memakai tanda panjang ー).',en:'“Coffee” is written コーヒー in katakana.'}},
  {id:'N5F2-S1-Q12',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'おとうとはせがたかいです。',underlinedTarget:'たかい',options:[{id:'a',text:'安い'},{id:'b',text:'長い'},{id:'c',text:'高い'},{id:'d',text:'広い'}],answerId:'c',explanation:{id:'たかい (tinggi/mahal) ditulis 高い.',en:'たかい (tall/high) is written 高い.'}},

  {id:'N5F2-S1-Q13',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'あついですから、（　　）を あけて ください。',options:[{id:'a',text:'まど'},{id:'b',text:'でんき'},{id:'c',text:'テレビ'},{id:'d',text:'かぎ'}],answerId:'a',explanation:{id:'Karena panas, kita membuka jendela (まどをあける).',en:'Because it is hot, open the window (まどをあける).'}},
  {id:'N5F2-S1-Q14',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'この じしょは とても（　　）ですから、まいにち つかっています。',options:[{id:'a',text:'べんり'},{id:'b',text:'へた'},{id:'c',text:'にぎやか'},{id:'d',text:'ひま'}],answerId:'a',explanation:{id:'べんり (praktis) sesuai dengan alasan dipakai setiap hari.',en:'べんり (convenient) fits using a dictionary every day.'}},
  {id:'N5F2-S1-Q15',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'えきの まえで バスに（　　）、びょういんへ いきました。',options:[{id:'a',text:'のって'},{id:'b',text:'おりて'},{id:'c',text:'はいって'},{id:'d',text:'でて'}],answerId:'a',explanation:{id:'Naik kendaraan memakai partikel に + のる (バスにのる).',en:'Boarding a bus uses にのる (バスにのって).'}},
  {id:'N5F2-S1-Q16',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'おなかが すきましたから、（　　）で パンを かいました。',options:[{id:'a',text:'ゆうびんきょく'},{id:'b',text:'パンや'},{id:'c',text:'びょういん'},{id:'d',text:'ぎんこう'}],answerId:'b',explanation:{id:'Tempat membeli roti adalah パンや (toko roti).',en:'パンや (bakery) is where you buy bread.'}},
  {id:'N5F2-S1-Q17',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'せんせい、すみません。もう いちど（　　）はなして ください。',options:[{id:'a',text:'ゆっくり'},{id:'b',text:'まっすぐ'},{id:'c',text:'ちょうど'},{id:'d',text:'たぶん'}],answerId:'a',explanation:{id:'ゆっくり berarti pelan-pelan ("tolong bicara pelan sekali lagi").',en:'ゆっくり means slowly (“please speak slowly once more”).'}},
  {id:'N5F2-S1-Q18',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'ふゆは そとが さむいですから、あたたかい（　　）を きます。',options:[{id:'a',text:'コート'},{id:'b',text:'くつした'},{id:'c',text:'めがね'},{id:'d',text:'かさ'}],answerId:'a',explanation:{id:'Kata kerja きます (memakai pakaian atasan) berpasangan dengan コート (mantel).',en:'きます (to wear on upper body) pairs with コート (coat).'}},

  {id:'N5F2-S1-Q19',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'この へやは いつも きれいです。',underlinedTarget:'きれい',options:[
   {id:'a',text:'この へやは いつも きたなく ありません。'},
   {id:'b',text:'この へやは いつも くらくて せまいです。'},
   {id:'c',text:'この へやは いつも ひとが おおいです。'},
   {id:'d',text:'この へやは いつも あついです。'},
  ],answerId:'a',explanation:{id:'きれい (bersih) bermakna sama dengan きたなくありません (tidak kotor).',en:'きれい (clean) matches きたなくありません (not dirty).'}},
  {id:'N5F2-S1-Q20',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'たなかさんは まいにち じぶんで りょうりを つくります。',underlinedTarget:'じぶんで りょうりを つくります',options:[
   {id:'a',text:'たなかさんは まいにち レストランで たべます。'},
   {id:'b',text:'たなかさんは まいにち おべんとうを かいます。'},
   {id:'c',text:'たなかさんは まいにち うちで ごはんを つくります。'},
   {id:'d',text:'たなかさんは まいにち ははの りょうりを たべます。'},
  ],answerId:'c',explanation:{id:'じぶんでりょうりをつくります (memasak sendiri) paling dekat dengan うちでごはんをつくります.',en:'Cooking by oneself matches making meals at home.'}},
  {id:'N5F2-S1-Q21',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'ゆうべ わたしは じゅうじに ねました。',underlinedTarget:'ゆうべ',options:[
   {id:'a',text:'きのうの あさ わたしは じゅうじに ねました。'},
   {id:'b',text:'きのうの よる わたしは じゅうじに ねました。'},
   {id:'c',text:'きょうの あさ わたしは じゅうじに ねました。'},
   {id:'d',text:'あしたの よる わたしは じゅうじに ねます。'},
  ],answerId:'b',explanation:{id:'ゆうべ berarti tadi malam / kemarin malam (きのうのよる).',en:'ゆうべ means last night (きのうのよる).'}},

  // ===== SECTION 2: BUNPOU & DOKKAI (22 Q: 9 + 4 + 4 + 2 + 2 + 1) =====
  {id:'N5F2-S2-Q01',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G021',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'まいあさ こうえん（　　）さんぽします。',options:[{id:'a',text:'に'},{id:'b',text:'を'},{id:'c',text:'へ'},{id:'d',text:'と'}],answerId:'b',explanation:{id:'Kata kerja pergerakan melewati area seperti さんぽする memakai partikel を (こうえんをさんぽします).',en:'Walking through a place uses を (こうえんをさんぽします).'}},
  {id:'N5F2-S2-Q02',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G086',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'ここは びょういんですから、おおきい こえで はなして（　　）いけません。',options:[{id:'a',text:'も'},{id:'b',text:'が'},{id:'c',text:'は'},{id:'d',text:'を'}],answerId:'c',explanation:{id:'Pola larangan adalah Vてはいけません ("tidak boleh berbicara keras").',en:'Vてはいけません expresses prohibition (“must not speak loudly”).'}},
  {id:'N5F2-S2-Q03',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G088',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'あした テストが ありますから、こんや べんきょう（　　）なりません。',options:[{id:'a',text:'して'},{id:'b',text:'しなくて'},{id:'c',text:'しなければ'},{id:'d',text:'しない'}],answerId:'c',explanation:{id:'Pola keharusan "harus ..." adalah Vなければなりません (べんきょうしなければなりません).',en:'Vなければなりません expresses obligation (“must study tonight”).'}},
  {id:'N5F2-S2-Q04',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G116',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'コーヒーと こうちゃと（　　）が すきですか。',options:[{id:'a',text:'どれ'},{id:'b',text:'どちら'},{id:'c',text:'どこ'},{id:'d',text:'だれ'}],answerId:'b',explanation:{id:'Memilih antara 2 benda (A と B と) menggunakan kata tanya どちら.',en:'Choosing between two items uses どちら.'}},
  {id:'N5F2-S2-Q05',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G118',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'はるに なって、だんだん あたたか（　　）なりました。',options:[{id:'a',text:'く'},{id:'b',text:'に'},{id:'c',text:'い'},{id:'d',text:'で'}],answerId:'a',explanation:{id:'Kata sifat-i (あたたかい) berubah menjadi 〜くなります (あたたかくなりました).',en:'I-adjectives take く before なる (あたたかくなりました).'}},
  {id:'N5F2-S2-Q06',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G103',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'なつやすみに ほっかいどうへ（　　）たいです。',options:[{id:'a',text:'いく'},{id:'b',text:'いって'},{id:'c',text:'いき'},{id:'d',text:'いった'}],answerId:'c',explanation:{id:'Pola keinginan 〜たい menempel pada pangkal bentuk ます: いきます → いきたいです.',en:'〜たい attaches to the masu-stem: いき + たいです.'}},
  {id:'N5F2-S2-Q07',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G080',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'おんがくを（　　）ながら、りょうりを つくります。',options:[{id:'a',text:'きく'},{id:'b',text:'きいて'},{id:'c',text:'きき'},{id:'d',text:'きいた'}],answerId:'c',explanation:{id:'〜ながら ("sambil ...") menempel pada pangkal bentuk ます: ききます → ききながら.',en:'〜ながら (“while doing”) attaches to the masu-stem: ききながら.'}},
  {id:'N5F2-S2-Q08',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G123',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'しごとが おわった（　　）、ともだちと ごはんを たべます。',options:[{id:'a',text:'まえに'},{id:'b',text:'あとで'},{id:'c',text:'から'},{id:'d',text:'まで'}],answerId:'b',explanation:{id:'Vた + あとで berarti "setelah ...": setelah pekerjaan selesai, makan dengan teman.',en:'Vた + あとで means “after work finishes.”'}},
  {id:'N5F2-S2-Q09',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G128',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'わたしは からい りょうりが あまり（　　）。',options:[{id:'a',text:'すきです'},{id:'b',text:'すきでした'},{id:'c',text:'すきじゃ ありません'},{id:'d',text:'すきに なりました'}],answerId:'c',explanation:{id:'あまり ("tidak begitu ...") wajib diikuti bentuk negatif: すきじゃありません.',en:'あまり requires a negative predicate: すきじゃありません.'}},

  {id:'N5F2-S2-Q10',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G070',mondaiLabel:MONDAI_LABELS.starOrder,prompt:'★に入るものはどれですか。',starOrder:{before:'きょうの ごご、デパートへ',after:'いきます。',starSlot:2},options:[{id:'a',text:'あたらしい'},{id:'b',text:'くつを'},{id:'c',text:'かいに'},{id:'d',text:'ははと'}],answerId:'b',correctOrder:['d','a','b','c'],explanation:{id:'Urutan: ははと(d) あたらしい(a) くつを(b★) かいに(c) いきます ("pergi ke mal bersama ibu untuk membeli sepatu baru").',en:'Order: ははと(d) あたらしい(a) くつを(b★) かいに(c) いきます.'}},
  {id:'N5F2-S2-Q11',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G117',mondaiLabel:MONDAI_LABELS.starOrder,prompt:'★に入るものはどれですか。',starOrder:{before:'にほんの',after:'すきです。',starSlot:2},options:[{id:'a',text:'きせつの'},{id:'b',text:'なかで'},{id:'c',text:'はるが'},{id:'d',text:'いちばん'}],answerId:'c',correctOrder:['a','b','c','d'],explanation:{id:'Urutan: にほんの きせつの(a) なかで(b) はるが(c★) いちばん(d) すきです ("Di antara musim di Jepang, saya paling suka musim semi").',en:'Order: にほんの きせつの(a) なかで(b) はるが(c★) いちばん(d) すきです.'}},
  {id:'N5F2-S2-Q12',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G110',mondaiLabel:MONDAI_LABELS.starOrder,prompt:'★に入るものはどれですか。',starOrder:{before:'これは きのう',after:'ほん です。',starSlot:2},options:[{id:'a',text:'えきの'},{id:'b',text:'ほんやで'},{id:'c',text:'かった'},{id:'d',text:'ちかくの'}],answerId:'b',correctOrder:['a','d','b','c'],explanation:{id:'Urutan: えきの(a) ちかくの(d) ほんやで(b★) かった(c) ほんです ("buku yang kubeli kemarin di toko buku dekat stasiun").',en:'Order: えきの(a) ちかくの(d) ほんやで(b★) かった(c) ほんです.'}},
  {id:'N5F2-S2-Q13',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G087',mondaiLabel:MONDAI_LABELS.starOrder,prompt:'★に入るものはどれですか。',starOrder:{before:'あしたは やすみですから、',after:'いいです。',starSlot:2},options:[{id:'a',text:'はやく'},{id:'b',text:'あさ'},{id:'c',text:'おきなくても'},{id:'d',text:'あまり'}],answerId:'a',correctOrder:['b','d','a','c'],explanation:{id:'Urutan: あさ(b) あまり(d) はやく(a★) おきなくても(c) いいです ("Karena besok libur, tidak perlu bangun terlalu pagi").',en:'Order: あさ(b) あまり(d) はやく(a★) おきなくても(c) いいです.'}},

  {id:'N5F2-S2-Q14',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N5-F02-CLZ1',blankNumber:1,grammarObjectiveId:'G077',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【1】に入る最もよいものはどれですか。',options:[{id:'a',text:'から'},{id:'b',text:'まで'},{id:'c',text:'より'},{id:'d',text:'でも'}],answerId:'a',explanation:{id:'おきてから berarti "setelah bangun tidur" (Vてから).',en:'おきてから means “after waking up.”'}},
  {id:'N5F2-S2-Q15',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N5-F02-CLZ1',blankNumber:2,grammarObjectiveId:'G024',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【2】に入る最もよいものはどれですか。',options:[{id:'a',text:'は'},{id:'b',text:'も'},{id:'c',text:'が'},{id:'d',text:'に'}],answerId:'b',explanation:{id:'Selain roti dan telur, kadang minum kopi juga (コーヒーものみます).',en:'も adds “also drink coffee sometimes.”'}},
  {id:'N5F2-S2-Q16',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N5-F02-CLZ1',blankNumber:3,grammarObjectiveId:'G078',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【3】に入る最もよいものはどれですか。',options:[{id:'a',text:'よんで'},{id:'b',text:'よむ'},{id:'c',text:'よんだり'},{id:'d',text:'よみます'}],answerId:'c',explanation:{id:'Diikuti おんがくをきいたりします, sehingga harus berpasangan VたりVたりします (よんだり).',en:'Pairs with きいたりします in the VたりVたりします pattern.'}},
  {id:'N5F2-S2-Q17',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N5-F02-CLZ1',blankNumber:4,grammarObjectiveId:'G107',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【4】に入る最もよいものはどれですか。',options:[{id:'a',text:'から'},{id:'b',text:'が'},{id:'c',text:'のに'},{id:'d',text:'より'}],answerId:'a',explanation:{id:'ひとがおおいから menyatakan alasan tidak bisa duduk ("karena ramai orang").',en:'ひとがおおいから gives the reason for not being able to sit.'}},

  {id:'N5F2-S2-Q18',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N5-F02-RD1',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'きょう、いえの かぎは どこに ありますか。',options:[{id:'a',text:'げんかんの たな'},{id:'b',text:'あねの つくえの うえ'},{id:'c',text:'アキラくんの かばん'},{id:'d',text:'テーブルの うえ'}],answerId:'b',evidenceSentenceIds:['s2'],explanation:{id:'Biasanya di rak pintu masuk, tetapi hari ini di atas meja kakak (きょうはわたしのつくえのうえにあります).',en:'Normally on the entryway shelf, but today it is on the sister’s desk.'}},
  {id:'N5F2-S2-Q19',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N5-F02-RD2',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'あしたの 午前十時[ごぜんじゅうじ]に、図書館[としょかん]で できる ことは どれですか。',options:[{id:'a',text:'パソコンを つかう こと'},{id:'b',text:'本[ほん]を かりる こと'},{id:'c',text:'パソコンで 映画[えいが]を みる こと'},{id:'d',text:'なにも できません'}],answerId:'b',evidenceSentenceIds:['s1','s3'],explanation:{id:'Pagi hari komputer tidak bisa dipakai sampai jam 1 siang, tetapi membaca dan meminjam buku bisa sejak pukul 9 pagi.',en:'PCs are closed until 1:00 PM, but reading and borrowing books are open from 9:00 AM.'}},
  {id:'N5F2-S2-Q20',sectionIndex:1,kind:'reading',subSkill:'reading-medium',readingPassageId:'N5-F02-RD3',mondaiLabel:MONDAI_LABELS.readingMedium,prompt:'ハルカさんは おじいさんの いえで、おとうとと 何[なに]を しましたか。',options:[{id:'a',text:'なべりょうりを つくりました'},{id:'b',text:'がっこうへ いきました'},{id:'c',text:'ゆきだるまを つくりました'},{id:'d',text:'てがみを かきました'}],answerId:'c',evidenceSentenceIds:['s3'],explanation:{id:'Surat menulis: おとうととにわでゆきだるまをつくったり (membuat boneka salju di halaman bersama adik).',en:'She made a snowman in the yard with her younger brother.'}},
  {id:'N5F2-S2-Q21',sectionIndex:1,kind:'reading',subSkill:'reading-medium',readingPassageId:'N5-F02-RD3',mondaiLabel:MONDAI_LABELS.readingMedium,prompt:'よるに たべた りょうりは どうでしたか。',options:[{id:'a',text:'やさいが おおくて、おいしかったです'},{id:'b',text:'すこし からくて、たべられませんでした'},{id:'c',text:'つめたくて、あまり おいしくありませんでした'},{id:'d',text:'ハルカさんが じぶんで つくりました'}],answerId:'a',evidenceSentenceIds:['s4'],explanation:{id:'Nabe buatan nenek berisi banyak sayuran dan sangat lezat (やさいがたくさん入っていて、とてもおいしかったです).',en:'Grandmother’s hot pot had lots of vegetables and was very delicious.'}},
  {id:'N5F2-S2-Q22',sectionIndex:1,kind:'reading',subSkill:'reading-info',readingPassageId:'N5-F02-RD4',mondaiLabel:MONDAI_LABELS.readingInfo,prompt:'学生[がくせい]の ケンさんは、よるクラスに はいります。さいしょの つきは ぜんぶで いくら はらいますか。',options:[{id:'a',text:'1,300円[えん]'},{id:'b',text:'1,500円[えん]'},{id:'c',text:'1,800円[えん]'},{id:'d',text:'2,000円[えん]'}],answerId:'c',evidenceSentenceIds:['r2','n1','n2'],explanation:{id:'Kelas malam 1.500 yen − diskon pelajar 200 yen = 1.300 yen, ditambah biaya buku bulan pertama 500 yen = 1.800 yen.',en:'Evening class 1,500 − 200 student discount = 1,300 + 500 textbook (first month) = 1,800 yen.'}},
  {id:'N5F2-S2-Q23',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N5-F02-RD2',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'あした、図書館[としょかん]で パソコンを つかうことが できるのは 何時[なんじ]からですか。',options:[{id:'a',text:'朝[あさ]九時[くじ]から'},{id:'b',text:'午前[ごぜん]十時[じゅうじ]から'},{id:'c',text:'午後[ごご]一時[いちじ]から'},{id:'d',text:'一日中[いちにちじゅう] つかえません'}],answerId:'c',evidenceSentenceIds:['s2'],explanation:{id:'Pengumuman menyatakan komputer kembali bisa dipakai mulai pukul 1 siang (午後一時からいつもどおりつかうことができます).',en:'The notice states PCs can be used as usual from 1:00 PM.'}},
  {id:'N5F2-S2-Q24',sectionIndex:1,kind:'reading',subSkill:'reading-medium',readingPassageId:'N5-F02-RD3',mondaiLabel:MONDAI_LABELS.readingMedium,prompt:'おじいさんの いえは どんな ところですか。',options:[{id:'a',text:'うみの ちかくで あたたかい'},{id:'b',text:'やまの ちかくで さむい'},{id:'c',text:'えきの ちかくで にぎやか'},{id:'d',text:'あめが おおくて くらい'}],answerId:'b',evidenceSentenceIds:['s2'],explanation:{id:'Surat menyebut rumah kakek dekat gunung dan sangat dingin (やまのちかくにあって、とてもさむい).',en:'The letter says Grandfather’s house is near the mountains and very cold.'}},
  {id:'N5F2-S2-Q25',sectionIndex:1,kind:'reading',subSkill:'reading-info',readingPassageId:'N5-F02-RD4',mondaiLabel:MONDAI_LABELS.readingInfo,prompt:'土曜日[どようび]だけ ひまな 人[ひと]は、どの クラスに はいることが できますか。',options:[{id:'a',text:'あさクラス（火・木）'},{id:'b',text:'よるクラス（水・金）'},{id:'c',text:'どようクラス（14:00〜16:00）'},{id:'d',text:'どの クラスも ありません'}],answerId:'c',evidenceSentenceIds:['r3'],explanation:{id:'Pada tabel, どようクラス berlangsung hari Sabtu pukul 14:00–16:00.',en:'According to the table, the Saturday class runs Saturdays 14:00–16:00.'}},

  // ===== SECTION 3: CHOUKAI (24 Q: 7 Task + 6 Point + 5 Utterance + 6 Response) =====
  // --- Mondai 1: Task (7 Q) ---
  {
   id:'N5F2-S3-Q01',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'女[おんな]の人[ひと]は明日[あした]、何[なに]を持[も]って行[い]きますか。',
   options:[
    {id:'a',text:'サンドイッチと飲[の]み物[もの]',visualId:'picnic-sandwich-drinks'},
    {id:'b',text:'サンドイッチとお菓子[かし]',visualId:'picnic-sandwich-snacks'},
    {id:'c',text:'飲[の]み物[もの]とお菓子[かし]',visualId:'picnic-drinks-snacks'},
    {id:'d',text:'飲[の]み物[もの]だけ',visualId:'picnic-drinks-only'},
   ],
   answerId:'b',evidenceTurnIds:['t3','t4'],
   explanation:{id:'Pria sudah membeli minuman, sehingga meminta wanita membawa sandwich dan camilan (サンドイッチとお菓子をお願い).',en:'The man already bought drinks and asks the woman to bring sandwiches and snacks.'},
   listening:{mondai:'task',glossary:[{term:'お菓子',reading:'おかし',meaning:{id:'camilan/kue',en:'snacks'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'男[おとこ]の人[ひと]と女[おんな]の人[ひと]がピクニックの準備[じゅんび]を話[はな]しています。女[おんな]の人[ひと]は明日[あした]、何[なに]を持[も]って行[い]きますか。',translation:{id:'Pria dan wanita membicarakan persiapan piknik. Apa yang dibawa wanita besok?',en:'A man and woman discuss picnic prep. What will the woman bring tomorrow?'}},
    {id:'t2',role:'female',section:'dialogue',text:'あしたのピクニック、私[わたし]は飲[の]み物[もの]とお菓子[かし]を買[か]っていこうか。',translation:{id:'Untuk piknik besok, aku beli minuman dan camilan ya?',en:'For tomorrow’s picnic, should I buy drinks and snacks?'}},
    {id:'t3',role:'male',section:'dialogue',text:'あ、飲[の]み物[もの]はもうぼくが買[か]っておいたよ。だから、サンドイッチとお菓子[かし]をお願[ねが]いできる？',translation:{id:'Oh, minuman sudah kubeli. Jadi bisa tolong bawa sandwich dan camilan?',en:'Oh, I already bought drinks. So could you handle sandwiches and snacks?'}},
    {id:'t4',role:'female',section:'dialogue',text:'わかった！サンドイッチとお菓子[かし]ね。',translation:{id:'Oke! Sandwich dan camilan ya.',en:'Got it! Sandwiches and snacks.'}},
    {id:'t5',role:'narrator',section:'question',text:'女[おんな]の人[ひと]は明日[あした]、何[なに]を持[も]って行[い]きますか。',translation:{id:'Apa yang dibawa wanita besok?',en:'What will the woman bring tomorrow?'}},
   ]},
  },
  {
   id:'N5F2-S3-Q02',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'男[おとこ]の学生[がくせい]は明日[あした]、何[なに]を持[も]って行[い]かなければなりませんか。',
   options:[
    {id:'a',text:'上履[うわば]きとタオル',visualId:'gym-shoes-towel'},
    {id:'b',text:'上履[うわば]きと飲[の]み物[もの]',visualId:'gym-shoes-drink'},
    {id:'c',text:'タオルと飲[の]み物[もの]',visualId:'gym-towel-drink'},
    {id:'d',text:'上履[うわば]きだけ',visualId:'gym-shoes-only'},
   ],
   answerId:'b',evidenceTurnIds:['t3'],
   explanation:{id:'Handuk disediakan gratis di ruang olahraga, tetapi sepatu dalam ruangan dan minuman wajib dibawa sendiri.',en:'Towels are lent for free, so he must bring indoor shoes and a drink.'},
   listening:{mondai:'task',glossary:[{term:'上履き',reading:'うわばき',meaning:{id:'sepatu dalam ruangan',en:'indoor shoes'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'スポーツセンターで女[おんな]の人[ひと]と男[おとこ]の学生[がくせい]が話[はな]しています。男[おとこ]の学生[がくせい]は明日[あした]、何[なに]を持[も]って行[い]かなければなりませんか。',translation:{id:'Di pusat olahraga seorang petugas dan mahasiswa berbicara. Apa yang harus dibawa mahasiswa besok?',en:'At a sports center, staff and a student talk. What must the student bring tomorrow?'}},
    {id:'t2',role:'male',section:'dialogue',text:'あしたの教室[きょうしつ]、タオルも持[も]ってきたほうがいいですか。',translation:{id:'Untuk kelas besok, apakah sebaiknya bawa handuk juga?',en:'Should I bring a towel to tomorrow’s class too?'}},
    {id:'t3',role:'female',section:'dialogue',text:'タオルはこちらで貸[か]しますから、いりませんよ。上履[うわば]きと飲[の]み物[もの]を必[かなら]ず持[も]ってきてください。',translation:{id:'Handuk kami pinjamkan di sini, jadi tidak perlu. Tolong pasti bawa sepatu dalam ruangan dan minuman.',en:'We lend towels here so you don’t need one. Please definitely bring indoor shoes and a drink.'}},
    {id:'t4',role:'narrator',section:'question',text:'男[おとこ]の学生[がくせい]は明日[あした]、何[なに]を持[も]って行[い]かなければなりませんか。',translation:{id:'Apa yang harus dibawa mahasiswa besok?',en:'What must the student bring tomorrow?'}},
   ]},
  },
  {
   id:'N5F2-S3-Q03',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'二人[ふたり]はどこで待[ま]ち合[あ]わせをしますか。',
   options:[
    {id:'a',text:'北口[きたぐち]の本屋[ほんや]',visualId:'meetup-north-book'},
    {id:'b',text:'北口[きたぐち]のカフェ',visualId:'meetup-north-cafe'},
    {id:'c',text:'南口[みなみぐち]の本屋[ほんや]',visualId:'meetup-south-book'},
    {id:'d',text:'南口[みなみぐち]のカフェ',visualId:'meetup-south-cafe'},
   ],
   answerId:'d',evidenceTurnIds:['t3','t4'],
   explanation:{id:'Pintu utara sedang macet, jadi mereka sepakat bertemu di kafe pintu selatan (南口のカフェ).',en:'The north exit is crowded, so they agree on the south exit cafe.'},
   listening:{mondai:'task',glossary:[{term:'待ち合わせ',reading:'まちあわせ',meaning:{id:'janji bertemu',en:'meeting up'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'男[おとこ]の人[ひと]と女[おんな]の人[ひと]が電話[でんわ]で話[はな]しています。二人[ふたり]はどこで待[ま]ち合[あ]わせをしますか。',translation:{id:'Pria dan wanita berbicara lewat telepon. Di mana mereka janjian bertemu?',en:'A man and woman talk on the phone. Where will they meet up?'}},
    {id:'t2',role:'female',section:'dialogue',text:'南口[みなみぐち]の本屋[ほんや]の前[まえ]にしようか。',translation:{id:'Di depan toko buku pintu selatan saja?',en:'Shall we meet in front of the south exit bookstore?'}},
    {id:'t3',role:'male',section:'dialogue',text:'そとが暑[あつ]いから、南口[みなみぐち]のカフェの中[なか]で待[ま]とうよ。',translation:{id:'Di luar panas, kita tunggu di dalam kafe pintu selatan saja yuk.',en:'It’s hot outside—let’s wait inside the south exit cafe.'}},
    {id:'t4',role:'female',section:'dialogue',text:'そうだね、南口[みなみぐち]のカフェにするね。',translation:{id:'Benar juga, di kafe pintu selatan ya.',en:'Good idea, the south exit cafe then.'}},
    {id:'t5',role:'narrator',section:'question',text:'二人[ふたり]はどこで待[ま]ち合[あ]わせをしますか。',translation:{id:'Di mana mereka janjian bertemu?',en:'Where will they meet up?'}},
   ]},
  },
  {
   id:'N5F2-S3-Q04',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'男[おとこ]の学生[がくせい]はこのあと、まず何[なに]をしますか。',
   options:[{id:'a',text:'紙[かみ]に名前[なまえ]を書[か]く'},{id:'b',text:'テストをうける'},{id:'c',text:'先生[せんせい]に電話[でんわ]する'},{id:'d',text:'教室[きょうしつ]を出[で]る'}],
   answerId:'a',evidenceTurnIds:['t2'],
   explanation:{id:'Guru meminta menulis nama dan nomor di kertas dulu sebelum memulai tes (まず紙に名前と番号を書いてください).',en:'The teacher asks students to write their name and number first before starting.'},
   listening:{mondai:'task',glossary:[{term:'番号',reading:'ばんごう',meaning:{id:'nomor',en:'number'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'教室[きょうしつ]で先生[せんせい]が学生[がくせい]に話[はな]しています。学生[がくせい]はこのあと、まず何[なに]をしますか。',translation:{id:'Di kelas guru berbicara kepada siswa. Apa yang dilakukan siswa pertama kali?',en:'In class, a teacher speaks to students. What should the students do first?'}},
    {id:'t2',role:'female',section:'dialogue',text:'これからテストを始[はじ]めますが、まだ問題[もんだい]を見[み]ないでください。まず、紙[かみ]の上[うえ]に名前[なまえ]と番号[ばんごう]を書[か]いてください。',translation:{id:'Sebentar lagi tes dimulai, tapi jangan lihat soal dulu. Pertama, tulis nama dan nomor di bagian atas kertas.',en:'We are about to begin the test, so don’t look at the questions yet. First, write your name and number at the top.'}},
    {id:'t3',role:'narrator',section:'question',text:'学生[がくせい]はこのあと、まず何[なに]をしますか。',translation:{id:'Apa yang dilakukan siswa pertama kali?',en:'What should the students do first?'}},
   ]},
  },
  {
   id:'N5F2-S3-Q05',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'女[おんな]の人[ひと]はこのあと、どこへ行[い]きますか。',
   options:[{id:'a',text:'郵便局[ゆうびんきょく]'},{id:'b',text:'銀行[ぎんこう]'},{id:'c',text:'スーパー'},{id:'d',text:'図書館[としょかん]'}],
   answerId:'b',evidenceTurnIds:['t3'],
   explanation:{id:'Kantor pos baru selesai nanti, ia harus ke bank dulu karena bank tutup pukul 3 (銀行は三時までだから、先に行ってくる).',en:'The bank closes at 3:00, so she goes to the bank first.'},
   listening:{mondai:'task',glossary:[{term:'閉まる',reading:'しまる',meaning:{id:'tutup',en:'to close'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'うちで男[おとこ]の人[ひと]と女[おんな]の人[ひと]が話[はな]しています。女[おんな]の人[ひと]はこのあと、まずどこへ行[い]きますか。',translation:{id:'Di rumah pria dan wanita berbicara. Ke mana wanita akan pergi pertama kali?',en:'At home a man and woman talk. Where will the woman go first?'}},
    {id:'t2',role:'male',section:'dialogue',text:'スーパーへ行[い]くついでに、郵便局[ゆうびんきょく]で切手[きって]も買[か]ってきてくれる？',translation:{id:'Sekalian ke supermarket, bisa beli perangko di kantor pos?',en:'On your way to the supermarket, could you buy stamps at the post office?'}},
    {id:'t3',role:'female',section:'dialogue',text:'うん、いいよ。でも銀行[ぎんこう]が三時[さんじ]に閉[し]まるから、まず銀行[ぎんこう]へ行[い]ってから郵便局[ゆうびんきょく]とスーパーへ行[い]くね。',translation:{id:'Boleh. Tapi bank tutup jam 3, jadi aku ke bank dulu baru ke kantor pos dan supermarket.',en:'Sure. The bank closes at 3:00, so I will go to the bank first, then the post office and supermarket.'}},
    {id:'t4',role:'narrator',section:'question',text:'女[おんな]の人[ひと]はこのあと、まずどこへ行[い]きますか。',translation:{id:'Ke mana wanita akan pergi pertama kali?',en:'Where will the woman go first?'}},
   ]},
  },
  {
   id:'N5F2-S3-Q06',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'男[おとこ]の人[ひと]は、シャツのどの色[いろ]を買[か]いますか。',
   options:[{id:'a',text:'白[しろ]'},{id:'b',text:'青[あお]'},{id:'c',text:'黒[くろ]'},{id:'d',text:'赤[あか]'}],
   answerId:'b',evidenceTurnIds:['t3','t4'],
   explanation:{id:'Warna putih ukuran M habis, sehingga ia memutuskan membeli warna biru (じゃあ、青にします).',en:'White in size M is sold out, so he decides on blue.'},
   listening:{mondai:'task',glossary:[{term:'サイズ',reading:'サイズ',meaning:{id:'ukuran',en:'size'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'お店[みせ]で男[おとこ]の人[ひと]と店員[てんいん]が話[はな]しています。男[おとこ]の人[ひと]は何色[なにいろ]のシャツを買[か]いますか。',translation:{id:'Di toko seorang pria dan pegawai berbicara. Warna kemeja apa yang dibeli pria?',en:'At a shop, a man and clerk talk. Which color shirt will the man buy?'}},
    {id:'t2',role:'male',section:'dialogue',text:'すみません、この白[しろ]いシャツのMサイズはありますか。',translation:{id:'Permisi, apakah kemeja putih ini ada ukuran M?',en:'Excuse me, do you have this white shirt in size M?'}},
    {id:'t3',role:'female',section:'dialogue',text:'申[もう]し訳[わけ]ありません、白[しろ]は売[う]り切[き]れです。青[あお]と黒[くろ]ならMがございます。',translation:{id:'Mohon maaf, warna putih habis. Untuk biru dan hitam ukuran M tersedia.',en:'Sorry, white is sold out. We have blue and black in M.'}},
    {id:'t4',role:'male',section:'dialogue',text:'そうですか。じゃあ、明[あか]るい色[いろ]がいいので、青[あお]にします。',translation:{id:'Begitu ya. Kalau begitu karena saya suka warna cerah, saya ambil yang biru.',en:'I see. I prefer a bright color, so I will take blue.'}},
    {id:'t5',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]は何色[なにいろ]のシャツを買[か]いますか。',translation:{id:'Warna kemeja apa yang dibeli pria?',en:'Which color shirt will the man buy?'}},
   ]},
  },
  {
   id:'N5F2-S3-Q07',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'女[おんな]の人[ひと]は、どれを注文[ちゅうもん]しますか。',
   options:[{id:'a',text:'ホットコーヒーとケーキ'},{id:'b',text:'アイスコーヒーとケーキ'},{id:'c',text:'紅茶[こうちゃ]とサンドイッチ'},{id:'d',text:'ホットコーヒーだけ'}],
   answerId:'a',evidenceTurnIds:['t3','t4'],
   explanation:{id:'Karena AC dingin, ia mengganti dari es kopi menjadi kopi panas dan memesan kue (ホットコーヒーとケーキをお願いします).',en:'Because it feels chilly, she switches from iced coffee to hot coffee with cake.'},
   listening:{mondai:'task',glossary:[{term:'注文',reading:'ちゅうもん',meaning:{id:'pesanan',en:'order'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'カフェで女[おんな]の人[ひと]と店員[てんいん]が話[はな]しています。女[おんな]の人[ひと]は何[なに]を注文[ちゅうもん]しますか。',translation:{id:'Di kafe seorang wanita dan pelayan berbicara. Apa yang dipesan wanita itu?',en:'At a cafe, a woman orders from a clerk. What does she order?'}},
    {id:'t2',role:'male',section:'dialogue',text:'ご注文[ちゅうもん]はお決[き]まりですか。',translation:{id:'Apakah sudah menentukan pesanan?',en:'Are you ready to order?'}},
    {id:'t3',role:'female',section:'dialogue',text:'アイスコーヒーとケーキをお願[ねが]いします。あ、やっぱり少[すこ]し寒[さむ]いので、ホットコーヒーに変[か]えてください。',translation:{id:'Tolong es kopi dan kue. Eh, ternyata agak dingin, tolong ganti jadi kopi panas saja.',en:'Iced coffee and cake, please. Oh, actually it’s a bit chilly, so please make it hot coffee instead.'}},
    {id:'t4',role:'male',section:'dialogue',text:'かしこまりました。ホットコーヒーとケーキですね。',translation:{id:'Baik, kopi panas dan kue ya.',en:'Certainly—hot coffee and cake.'}},
    {id:'t5',role:'narrator',section:'question',text:'女[おんな]の人[ひと]は何[なに]を注文[ちゅうもん]しますか。',translation:{id:'Apa yang dipesan wanita itu?',en:'What does she order?'}},
   ]},
  },

  // --- Mondai 2: Point (6 Q) ---
  {
   id:'N5F2-S3-Q08',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'病院[びょういん]の受付[うけつけ]は何時[なんじ]からですか。',
   options:[
    {id:'a',text:'8時[じ]45分[ふん]',visualId:'clock-0845'},
    {id:'b',text:'9時[じ]',visualId:'clock-0900'},
    {id:'c',text:'9時[じ]15分[ふん]',visualId:'clock-0915'},
    {id:'d',text:'9時[じ]半[はん]',visualId:'clock-0930'},
   ],
   answerId:'a',evidenceTurnIds:['t2'],
   explanation:{id:'Pemeriksaan mulai jam 9:00, sedangkan pendaftaran (受付) dibuka 15 menit sebelumnya yaitu 8:45.',en:'Examinations start at 9:00, and reception opens at 8:45.'},
   listening:{mondai:'point',glossary:[{term:'受付',reading:'うけつけ',meaning:{id:'pendaftaran/resepsionis',en:'reception'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'病院[びょういん]で女[おんな]の人[ひと]と男[おとこ]の人[ひと]が話[はな]しています。受付[うけつけ]は何時[なんじ]から始[はじ]まりますか。',translation:{id:'Di rumah sakit wanita dan pria berbicara. Pukul berapa pendaftaran dibuka?',en:'At a hospital, a woman and man talk. What time does reception open?'}},
    {id:'t2',role:'female',section:'dialogue',text:'診察[しんさつ]は九時[くじ]からですが、受付[うけつけ]は八時[はちじ]四十五分[よんじゅうごふん]から開[あ]いていますよ。',translation:{id:'Pemeriksaan mulai jam 9:00, tetapi pendaftaran buka sejak jam 8:45 lho.',en:'Consultations start at 9:00, but reception opens from 8:45.'}},
    {id:'t3',role:'male',section:'dialogue',text:'わかりました。じゃあ早[はや]めに来[き]ます。',translation:{id:'Mengerti. Kalau begitu saya datang lebih awal.',en:'Got it. I will come early then.'}},
    {id:'t4',role:'narrator',section:'question',text:'受付[うけつけ]は何時[なんじ]から始[はじ]まりますか。',translation:{id:'Pukul berapa pendaftaran dibuka?',en:'What time does reception open?'}},
   ]},
  },
  {
   id:'N5F2-S3-Q09',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'男[おとこ]の人[ひと]は日曜日[にちようび]、何[なに]をしましたか。',
   options:[{id:'a',text:'海[うみ]へ泳[およ]ぎに行[い]った'},{id:'b',text:'家[いえ]で本[ほん]を読[よ]んだ'},{id:'c',text:'山[やま]へ登[のぼ]った'},{id:'d',text:'会社[かいしゃ]で仕事[しごと]をした'}],
   answerId:'b',evidenceTurnIds:['t3'],
   explanation:{id:'Rencana ke laut batal karena hujan, jadi ia membaca buku di rumah (家でゆっくり本を読んでいました).',en:'The beach trip was canceled due to rain, so he read books at home.'},
   listening:{mondai:'point',glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'会社[かいしゃ]で女[おんな]の人[ひと]と男[おとこ]の人[ひと]が話[はな]しています。男[おとこ]の人[ひと]は日曜日[にちようび]、何[なに]をしましたか。',translation:{id:'Di kantor wanita dan pria berbicara. Apa yang dilakukan pria pada hari Minggu?',en:'At work, a woman and man talk. What did the man do on Sunday?'}},
    {id:'t2',role:'female',section:'dialogue',text:'日曜日[にちようび]、海[うみ]へ行[い]くって言[い]っていましたよね。どうでしたか。',translation:{id:'Hari Minggu katanya mau ke laut ya. Bagaimana?',en:'You said you were going to the beach on Sunday. How was it?'}},
    {id:'t3',role:'male',section:'dialogue',text:'朝[あさ]から雨[あめ]だったので行[い]けませんでした。ずっと家[いえ]でゆっくり本[ほん]を読[よ]んでいましたよ。',translation:{id:'Karena hujan sejak pagi jadi tidak bisa pergi. Saya santai membaca buku di rumah seharian.',en:'It rained from morning so I couldn’t go. I relaxed at home reading books all day.'}},
    {id:'t4',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]は日曜日[にちようび]、何[なに]をしましたか。',translation:{id:'Apa yang dilakukan pria pada hari Minggu?',en:'What did the man do on Sunday?'}},
   ]},
  },
  {
   id:'N5F2-S3-Q10',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'女[おんな]の人[ひと]は、どうしてこのアパートに決[き]めましたか。',
   options:[{id:'a',text:'とても広[ひろ]いから'},{id:'b',text:'新[あたら]しいから'},{id:'c',text:'駅[えき]から近[ちか]いから'},{id:'d',text:'家賃[やちん]が安[やす]いから'}],
   answerId:'c',evidenceTurnIds:['t3'],
   explanation:{id:'Apartemennya agak kecil dan tua, tetapi ia memilihnya karena hanya 3 menit jalan kaki dari stasiun.',en:'It is slightly small and old, but she picked it because it is a 3-minute walk from the station.'},
   listening:{mondai:'point',glossary:[{term:'アパート',reading:'アパート',meaning:{id:'apartemen',en:'apartment'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'男[おとこ]の人[ひと]と女[おんな]の人[ひと]がアパートについて話[はな]しています。女[おんな]の人[ひと]はどうしてこのアパートに決[き]めましたか。',translation:{id:'Pria dan wanita membicarakan apartemen. Mengapa wanita memilih apartemen ini?',en:'A man and woman talk about an apartment. Why did she choose this apartment?'}},
    {id:'t2',role:'male',section:'dialogue',text:'新[あたら]しいアパート、広[ひろ]いですか。',translation:{id:'Apartemen barunya luas?',en:'Is your new apartment spacious?'}},
    {id:'t3',role:'female',section:'dialogue',text:'いえ、ちょっとせまいし、古[ふる]いです。でも、駅[えき]から歩[ある]いて三分[さんぷん]なので、それに決[き]めました。',translation:{id:'Tidak, agak sempit dan tua. Tapi karena cuma 3 menit jalan kaki dari stasiun, saya pilih yang itu.',en:'No, it’s a bit small and old. But it’s a 3-minute walk from the station, so I chose it.'}},
    {id:'t4',role:'narrator',section:'question',text:'女[おんな]の人[ひと]はどうしてこのアパートに決[き]めましたか。',translation:{id:'Mengapa wanita memilih apartemen ini?',en:'Why did she choose this apartment?'}},
   ]},
  },
  {
   id:'N5F2-S3-Q11',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'男[おとこ]の人[ひと]は、どこで日本語[にほんご]を勉強[べんきょう]していますか。',
   options:[{id:'a',text:'日本語[にほんご]学校[がっこう]'},{id:'b',text:'大学[だいがく]'},{id:'c',text:'インターネットのクラス'},{id:'d',text:'会社[かいしゃ]'}],
   answerId:'c',evidenceTurnIds:['t3'],
   explanation:{id:'Dulu belajar di sekolah bahasa, sekarang sibuk bekerja sehingga belajar lewat kelas internet di rumah.',en:'He used to attend a language school, but now studies via an online class at home.'},
   listening:{mondai:'point',glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'女[おんな]の人[ひと]と男[おとこ]の人[ひと]が話[はな]しています。男[おとこ]の人[ひと]は今[いま]、どこで日本語[にほんご]を勉強[べんきょう]していますか。',translation:{id:'Wanita dan pria berbicara. Di mana pria belajar bahasa Jepang sekarang?',en:'A woman and man talk. Where is the man studying Japanese now?'}},
    {id:'t2',role:'female',section:'dialogue',text:'日本語[にほんご]、上手[じょうず]ですね。日本語[にほんご]学校[がっこう]に通[かよ]っていますか。',translation:{id:'Bahasa Jepang Anda pintar ya. Apakah kursus di sekolah bahasa?',en:'Your Japanese is great. Do you attend a language school?'}},
    {id:'t3',role:'male',section:'dialogue',text:'去年[きょねん]まで通[かよ]っていましたが、今[いま]は仕事[しごと]が忙[いそが]しいので、家[いえ]でインターネットのクラスを受[う]けています。',translation:{id:'Sampai tahun lalu iya, tapi sekarang sibuk kerja jadi ikut kelas internet di rumah.',en:'I went until last year, but work is busy now so I take an online class at home.'}},
    {id:'t4',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]は今[いま]、どこで日本語[にほんご]を勉強[べんきょう]していますか。',translation:{id:'Di mana pria belajar bahasa Jepang sekarang?',en:'Where is the man studying Japanese now?'}},
   ]},
  },
  {
   id:'N5F2-S3-Q12',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'デパートの何階[なんがい]で、かばんを安[やす]く売[う]っていますか。',
   options:[{id:'a',text:'一階[いっかい]'},{id:'b',text:'二階[にかい]'},{id:'c',text:'三階[さんがい]'},{id:'d',text:'五階[ごかい]'}],
   answerId:'c',evidenceTurnIds:['t2'],
   explanation:{id:'Pengumuman menyebut diskon tas diadakan di lantai 3 (三階でかばんのセールを行っております).',en:'The announcement says the bag sale is on the 3rd floor.'},
   listening:{mondai:'point',glossary:[{term:'セール',reading:'セール',meaning:{id:'obral / diskon',en:'sale'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'デパートのアナウンスを聞[き]いています。何階[なんがい]でかばんを安[やす]く売[う]っていますか。',translation:{id:'Anda mendengar pengumuman mal. Di lantai berapa tas dijual murah?',en:'You hear a department store announcement. Which floor has bags on sale?'}},
    {id:'t2',role:'female',section:'dialogue',text:'本日[ほんじつ]、三階[さんがい]でかばんのセールを行[おこな]っております。また、五階[ごかい]のレストランでは新[あたら]しいメニューもご用意[ようい]しております。ぜひお立[た]ち寄[よ]りください。',translation:{id:'Hari ini di lantai 3 diadakan obral tas. Selain itu di restoran lantai 5 juga tersedia menu baru. Silakan mampir.',en:'Today we are holding a bag sale on the 3rd floor. Also, new menu items await at the 5th-floor restaurant.'}},
    {id:'t3',role:'narrator',section:'question',text:'何階[なんがい]でかばんを安[やす]く売[う]っていますか。',translation:{id:'Di lantai berapa tas dijual murah?',en:'Which floor has bags on sale?'}},
   ]},
  },
  {
   id:'N5F2-S3-Q13',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'女[おんな]の人[ひと]は、お母[かあ]さんの誕生日[たんじょうび]に何[なに]をあげますか。',
   options:[{id:'a',text:'花[はな]'},{id:'b',text:'ケーキ'},{id:'c',text:'ハンカチ'},{id:'d',text:'時計[とけい]'}],
   answerId:'c',evidenceTurnIds:['t3'],
   explanation:{id:'Tahun lalu sudah memberi bunga, jadi tahun ini memberi saputangan cantik (今年はきれいなハンカチをあげるつもりです).',en:'She gave flowers last year, so this year she plans to give a nice handkerchief.'},
   listening:{mondai:'point',glossary:[{term:'ハンカチ',reading:'ハンカチ',meaning:{id:'saputangan',en:'handkerchief'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'男[おとこ]の人[ひと]と女[おんな]の人[ひと]がプレゼントについて話[はな]しています。女[おんな]の人[ひと]は今年[ことし]、お母[かあ]さんに何[なに]をあげますか。',translation:{id:'Pria dan wanita membicarakan hadiah. Apa yang akan diberikan wanita kepada ibunya tahun ini?',en:'A man and woman talk about gifts. What will the woman give her mother this year?'}},
    {id:'t2',role:'male',section:'dialogue',text:'来週[らいしゅう]、お母[かあ]さんの誕生日[たんじょうび]ですね。お花[はな]をあげますか。',translation:{id:'Minggu depan ulang tahun ibu ya. Mau beri bunga?',en:'Next week is your mom’s birthday. Will you give flowers?'}},
    {id:'t3',role:'female',section:'dialogue',text:'去年[きょねん]お花[はな]をあげたので、今年[ことし]はきれいなハンカチをあげるつもりです。',translation:{id:'Karena tahun lalu sudah beri bunga, tahun ini saya berniat memberi saputangan yang cantik.',en:'I gave flowers last year, so this year I plan to give her a pretty handkerchief.'}},
    {id:'t4',role:'narrator',section:'question',text:'女[おんな]の人[ひと]は今年[ことし]、お母[かあ]さんに何[なに]をあげますか。',translation:{id:'Apa yang akan diberikan wanita kepada ibunya tahun ini?',en:'What will the woman give her mother this year?'}},
   ]},
  },

  // --- Mondai 3: Utterance (5 Q with line-art scenes) ---
  {
   id:'N5F2-S3-Q14',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。すみません、遅[おく]れました。入[はい]ってもいいですか。'},
    {id:'b',text:'２。すみません、早[はや]く帰[かえ]ってください。'},
    {id:'c',text:'３。先生[せんせい]、お休[やす]みなさい。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Meminta maaf karena terlambat lalu meminta izin masuk kelas kepada guru.',en:'Apologize for being late and ask permission to enter the classroom.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'教室[きょうしつ]',speakerRole:'学生[がくせい]',listenerRole:'先生[せんせい]',description:'バスが遅[おく]れて授業[じゅぎょう]に間[ま]に合[あ]いませんでした。教室[きょうしつ]に入[はい]りたいです。',descriptionTranslation:{id:'Bus terlambat sehingga Anda telat masuk kelas. Anda ingin masuk ke ruangan.',en:'The bus was late and you missed the start of class. You want to enter.'},illustration:'classroom-late'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'バスが遅[おく]れて授業[じゅぎょう]に遅[おく]れました。教室[きょうしつ]に入[はい]りたいです。先生[せんせい]に何[なん]と言[い]いますか。',translation:{id:'Bus terlambat sehingga kamu telat kelas. Ingin masuk ruangan. Apa yang kamu katakan pada guru?',en:'Your bus was late and you want to enter class. What do you say to the teacher?'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。すみません、遅[おく]れました。入[はい]ってもいいですか。',translation:{id:'1. Maaf, saya terlambat. Bolehkah saya masuk?',en:'1. Sorry I am late. May I come in?'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。すみません、早[はや]く帰[かえ]ってください。',translation:{id:'2. Maaf, tolong pulang cepat.',en:'2. Sorry, please go home early.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。先生[せんせい]、お休[やす]みなさい。',translation:{id:'3. Guru, selamat tidur.',en:'3. Teacher, good night.'}},
   ]},
  },
  {
   id:'N5F2-S3-Q15',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。このシャツ、着[き]てみてもいいですか。'},
    {id:'b',text:'２。このシャツ、洗[あら]ってください。'},
    {id:'c',text:'３。このシャツ、着[き]てはいけません。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Di toko baju, meminta izin mencoba pakaian menggunakan 「着てみてもいいですか」.',en:'Asking to try on a shirt uses 「着てみてもいいですか」.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'服[ふく]の店[みせ]',speakerRole:'客[きゃく]',listenerRole:'店員[てんいん]',description:'気[き]に入[い]ったシャツを見[み]つけたので、サイズを確[たし]かめるために着[き]てみたいです。',descriptionTranslation:{id:'Anda menemukan kemeja yang disukai dan ingin mencobanya untuk cek ukuran.',en:'You found a shirt you like and want to try it on to check the size.'},illustration:'shop-tryon'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'服[ふく]の店[みせ]でシャツを着[き]てみたいです。店員[てんいん]に何[なん]と言[い]いますか。',translation:{id:'Di toko baju kamu ingin mencoba kemeja. Apa yang kamu katakan pada pegawai?',en:'At a clothing shop you want to try on a shirt. What do you say to the clerk?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。このシャツ、着[き]てみてもいいですか。',translation:{id:'1. Bolehkah saya coba pakai kemeja ini?',en:'1. May I try this shirt on?'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。このシャツ、洗[あら]ってください。',translation:{id:'2. Tolong cuci kemeja ini.',en:'2. Please wash this shirt.'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。このシャツ、着[き]てはいけません。',translation:{id:'3. Tidak boleh memakai kemeja ini.',en:'3. You must not wear this shirt.'}},
   ]},
  },
  {
   id:'N5F2-S3-Q16',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。すみません、メニューをください。'},
    {id:'b',text:'２。すみません、もう帰[かえ]りましょう。'},
    {id:'c',text:'３。ごちそうさまでした。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Saat duduk di restoran dan belum ada daftar menu di meja, kita meminta menu dengan 「メニューをください」.',en:'When seated without a menu, ask the staff with 「メニューをください」.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'レストラン',speakerRole:'客[きゃく]',listenerRole:'店員[てんいん]',description:'席[せき]に座[すわ]りましたが、テーブルにメニューがありません。メニューを見[み]たいです。',descriptionTranslation:{id:'Anda sudah duduk tetapi tidak ada buku menu di meja. Anda ingin melihat menu.',en:'You sat down but there is no menu on the table. You want to see a menu.'},illustration:'restaurant-menu'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'レストランで席[せき]に座[すわ]りましたが、メニューがありません。店員[てんいん]に何[なん]と言[い]いますか。',translation:{id:'Di restoran kamu sudah duduk tapi tidak ada menu. Apa yang kamu katakan pada pelayan?',en:'At a restaurant there is no menu at your table. What do you say to the server?'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。すみません、メニューをください。',translation:{id:'1. Permisi, tolong berikan menunya.',en:'1. Excuse me, a menu please.'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。すみません、もう帰[かえ]りましょう。',translation:{id:'2. Permisi, mari kita pulang saja.',en:'2. Excuse me, let’s go home now.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。ごちそうさまでした。',translation:{id:'3. Terima kasih atas makanannya (setelah makan).',en:'3. Thank you for the meal (after eating).'}},
   ]},
  },
  {
   id:'N5F2-S3-Q17',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。ここ、だれか来[き]ますか。'},
    {id:'b',text:'２。すみません、この椅子[いす]、空[あ]いていますか。'},
    {id:'c',text:'３。その椅子[いす]、持[も]っていってもいいですか。'},
   ],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Memastikan kursi kosong di kafe memakai ungkapan 「すみません、この椅子、空いていますか」.',en:'Checking if an empty chair is free uses 「この椅子、空いていますか」.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'カフェ',speakerRole:'客[きゃく]',listenerRole:'隣[となり]の客[きゃく]',description:'カフェで隣[となり]の椅子[いす]が空[あ]いています。座[すわ]れるかどうか聞[き]きたいです。',descriptionTranslation:{id:'Di kafe kursi sebelah kosong. Anda ingin bertanya apakah bisa diduduki.',en:'The chair next to someone in a cafe is empty. You want to ask if it is free.'},illustration:'cafe-seat'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'カフェで人[ひと]の隣[となり]の椅子[いす]が空[あ]いています。座[すわ]れるかどうか聞[き]きたいです。何[なん]と言[い]いますか。',translation:{id:'Di kafe kursi sebelah seseorang kosong. Kamu ingin bertanya apakah boleh duduk. Apa yang kamu katakan?',en:'A chair next to someone in a cafe is empty. You want to ask if it’s available. What do you say?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。ここ、だれか来[き]ますか。',translation:{id:'1. Apakah ada orang datang ke sini?',en:'1. Is someone coming here?'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。すみません、この椅子[いす]、空[あ]いていますか。',translation:{id:'2. Permisi, apakah kursi ini kosong?',en:'2. Excuse me, is this chair free?'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。その椅子[いす]、持[も]っていってもいいですか。',translation:{id:'3. Bolehkah kursi itu saya bawa pergi?',en:'3. May I carry that chair away?'}},
   ]},
  },
  {
   id:'N5F2-S3-Q18',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。すみません、もういちど言[い]ってください。'},
    {id:'b',text:'２。すみません、もういちど見[み]ないでください。'},
    {id:'c',text:'３。先生[せんせい]、よくわかりました。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Karena kurang jelas mendengar penjelasan guru, kita meminta mengulang dengan 「もういちど言ってください」.',en:'When you miss what the teacher said, politely ask them to repeat with 「もういちど言ってください」.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'教室[きょうしつ]',speakerRole:'学生[がくせい]',listenerRole:'先生[せんせい]',description:'先生[せんせい]が言[い]った単語[たんご]がよく聞[き]こえませんでした。もう一回[いっかい]言[い]ってほしいです。',descriptionTranslation:{id:'Kata yang diucapkan guru tidak terdengar jelas. Anda ingin guru mengucapkannya sekali lagi.',en:'You could not hear the word the teacher said clearly and want them to repeat it.'},illustration:'classroom-fast'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'教室[きょうしつ]で先生[せんせい]が言[い]ったことばがよく聞[き]こえませんでした。もう一回[いっかい]言[い]ってほしいです。何[なん]と言[い]いますか。',translation:{id:'Di kelas kata yang diucapkan guru kurang jelas terdengar. Ingin guru mengulanginya. Apa yang kamu katakan?',en:'You did not clearly hear what the teacher said in class. What do you say?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。すみません、もういちど言[い]ってください。',translation:{id:'1. Maaf, tolong ucapkan sekali lagi.',en:'1. Excuse me, please say that one more time.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。すみません、もういちど見[み]ないでください。',translation:{id:'2. Maaf, jangan dilihat lagi.',en:'2. Excuse me, please do not look again.'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。先生[せんせい]、よくわかりました。',translation:{id:'3. Guru, saya sangat paham.',en:'3. Teacher, I understood well.'}},
   ]},
  },

  // --- Mondai 4: Response (6 Q) ---
  {
   id:'N5F2-S3-Q19',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。ええ、とても楽[たの]しかったです。'},{id:'b',text:'２。はい、あした行[い]きます。'},{id:'c',text:'３。いいえ、まだ食[た]べていません。'}],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Pertanyaan menanyakan kesan perjalanan minggu lalu (どうでしたか) → dijawab bentuk lampau とても楽しかったです.',en:'Asking how last week’s trip was requires a past-tense impression: とても楽しかったです.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'female',section:'dialogue',text:'先週[せんしゅう]の京都[きょうと]旅行[りょこう]、どうでしたか。',translation:{id:'Bagaimana perjalanan ke Kyoto minggu lalu?',en:'How was your trip to Kyoto last week?'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。ええ、とても楽[たの]しかったです。',translation:{id:'1. Ya, sangat menyenangkan.',en:'1. Yes, it was very fun.'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。はい、あした行[い]きます。',translation:{id:'2. Ya, besok saya pergi.',en:'2. Yes, I will go tomorrow.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。いいえ、まだ食[た]べていません。',translation:{id:'3. Tidak, saya belum makan.',en:'3. No, I haven’t eaten yet.'}},
   ]},
  },
  {
   id:'N5F2-S3-Q20',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。はい、きのうです。'},{id:'b',text:'２。いいえ、まだです。'},{id:'c',text:'３。ええ、おいしいですよ。'}],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Pertanyaan 「もう宿題をしましたか」 (Apakah sudah mengerjakan PR?) dijawab 「いいえ、まだです」 (Belum).',en:'“Have you done your homework yet?” is naturally answered with 「いいえ、まだです」 (Not yet).'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'male',section:'dialogue',text:'もう宿題[しゅくだい]をしましたか。',translation:{id:'Apakah sudah mengerjakan PR?',en:'Have you done the homework yet?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。はい、きのうです。',translation:{id:'1. Ya, kemarin.',en:'1. Yes, yesterday.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。いいえ、まだです。',translation:{id:'2. Belum.',en:'2. No, not yet.'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。ええ、おいしいですよ。',translation:{id:'3. Ya, enak lho.',en:'3. Yes, it is delicious.'}},
   ]},
  },
  {
   id:'N5F2-S3-Q21',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。はい、どういたしまして。'},{id:'b',text:'２。いいえ、いりません。'},{id:'c',text:'３。はい、ありがとうございます。'}],
   answerId:'c',evidenceTurnIds:['c3'],
   explanation:{id:'Saat ditawari bantuan membawa barang berat (持ちましょうか), jawaban sopan saat menerima adalah はい、ありがとうございます.',en:'Accepting an offer to help carry luggage is はい、ありがとうございます.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'male',section:'dialogue',text:'重[おも]そうですね。荷物[にもつ]を持[も]ちましょうか。',translation:{id:'Kelihatannya berat ya. Mau saya bantu bawakan barangnya?',en:'That looks heavy. Shall I carry your bag?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。はい、どういたしまして。',translation:{id:'1. Ya, sama-sama.',en:'1. Yes, you’re welcome.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。いいえ、いりません。',translation:{id:'2. Tidak, tidak perlu.',en:'2. No, I don’t need it.'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。はい、ありがとうございます。',translation:{id:'3. Ya, terima kasih banyak.',en:'3. Yes, thank you very much.'}},
   ]},
  },
  {
   id:'N5F2-S3-Q22',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。はい、知[し]りません。'},{id:'b',text:'２。はい、そうしましょう。'},{id:'c',text:'３。いいえ、きのう休[やす]みました。'}],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Menyetujui ajakan beristirahat (少し休みませんか) dengan alami memakai はい、そうしましょう.',en:'Agreeing to an invitation to take a short break uses はい、そうしましょう.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'female',section:'dialogue',text:'少[すこ]し疲[つか]れましたね。あそこで少[すこ]し休[やす]みませんか。',translation:{id:'Agak lelah ya. Bagaimana kalau istirahat sebentar di sana?',en:'We’re a bit tired, aren’t we? Shall we rest a little over there?'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。はい、知[し]りません。',translation:{id:'1. Ya, saya tidak tahu.',en:'1. Yes, I don’t know.'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。はい、そうしましょう。',translation:{id:'2. Ya, ayo kita lakukan itu.',en:'2. Yes, let’s do that.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。いいえ、きのう休[やす]みました。',translation:{id:'3. Tidak, kemarin saya libur.',en:'3. No, I rested yesterday.'}},
   ]},
  },
  {
   id:'N5F2-S3-Q23',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。はい、とても安[やす]いです。'},{id:'b',text:'２。いいえ、三時[さんじ]までです。'},{id:'c',text:'３。はい、あちらにございます。'}],
   answerId:'c',evidenceTurnIds:['c3'],
   explanation:{id:'Pertanyaan menanyakan letak toilet (トイレはどこですか) dijawab dengan petunjuk arah はい、あちらにございます.',en:'Asking where the restroom is gets a directional answer: はい、あちらにございます.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'male',section:'dialogue',text:'すみません、トイレはどこですか。',translation:{id:'Permisi, di manakah toiletnya?',en:'Excuse me, where is the restroom?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。はい、とても安[やす]いです。',translation:{id:'1. Ya, sangat murah.',en:'1. Yes, it is very cheap.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。いいえ、三時[さんじ]までです。',translation:{id:'2. Tidak, sampai jam 3.',en:'2. No, it’s until 3:00.'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。はい、あちらにございます。',translation:{id:'3. Ya, ada di sebelah sana.',en:'3. Yes, it is right over there.'}},
   ]},
  },
  {
   id:'N5F2-S3-Q24',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。いいえ、だいじょうぶですよ。'},{id:'b',text:'２。はい、おめでとうございます。'},{id:'c',text:'３。はい、いただきます。'}],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Menjawab permintaan maaf karena terlambat (おそくなってすみません) secara ramah memakai いいえ、だいじょうぶですよ (Tidak apa-apa kok).',en:'Responding kindly to an apology for being late is いいえ、だいじょうぶですよ.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'female',section:'dialogue',text:'おそくなってすみません！',translation:{id:'Maaf saya terlambat!',en:'I am sorry for being late!'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。いいえ、だいじょうぶですよ。',translation:{id:'1. Tidak apa-apa kok.',en:'1. Not at all, it’s totally fine.'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。はい、おめでとうございます。',translation:{id:'2. Ya, selamat ya.',en:'2. Yes, congratulations.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。はい、いただきます。',translation:{id:'3. Ya, selamat makan.',en:'3. Yes, thank you for the meal.'}},
   ]},
  },
 ],
};
