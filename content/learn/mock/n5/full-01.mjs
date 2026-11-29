import {MONDAI_LABELS,makeSections} from '../shared.mjs';

export default {
 id:'N5-FULL-01',
 format:'full',
 title:{id:'Simulasi Penuh JLPT N5 · Paket 01',en:'JLPT N5 Full Mock Exam · Pack 01'},
 subtitle:{id:'Gladi bersih waktu resmi 90 menit (20 + 40 + 30 mnt · 56 soal)',en:'Official 90-minute rehearsal (20 + 40 + 30 min · 56 questions)'},
 summary:{
  id:'Simulasi ujian JLPT N5 lengkap berdurasi 90 menit resmi mencakup 24 soal 文字・語彙, 24 soal 文法・読解 (termasuk ★ susun kalimat, cloze 4 rumpang, bacaan pendek, menengah, dan info), serta 8 soal 聴解 di 4 Mondai resmi.',
  en:'Full 90-minute JLPT N5 mock exam covering 24 Vocabulary/Kanji, 24 Grammar/Reading (★ star-order, 4-blank cloze, short/medium/info passages), and 8 Listening questions across all 4 official Mondai.',
 },
 sections:makeSections({mojiSec:20*60,bunpouSec:40*60,choukaiSec:30*60}),
 clozePassages:[
  {
   id:'N5-F01-CLZ1',
   title:'作文：日本の春',
   intro:'次の文章を読んで、【1】から【4】に入る最もよいものを選んでください。',
   paragraphs:[
    '日本[にほん]の春[はる]はとてもきれいですね。私[わたし]は今年[ことし]、初[はじ]めて日本[にほん]で桜[さくら]を見[み]ました。先週[せんしゅう]の日曜日[にちようび]、クラスの友達[ともだち]と公園[こうえん]へ【1】。',
    '公園[こうえん]には人[ひと]がたくさんいました。みんな桜[さくら]の下[した]でお弁当[べんとう]を食[た]べたり、歌[うた]を【2】していました。私[わたし]たちは写真[しゃしん]をたくさんとりました。',
    'でも、夕方[ゆうがた]から風[かぜ]がつよくなって、少[すこ]し寒[さむ]く【3】。だから、早[はや]くうちへ帰[かえ]りました。来年[らいねん]もまたみんなと桜[さくら]を【4】と思[おも]います。',
   ],
   fullTranslation:{
    id:'Musim semi di Jepang sangat indah ya. Tahun ini, untuk pertama kalinya saya melihat bunga sakura di Jepang. Hari Minggu lalu, saya pergi ke taman bersama teman-teman sekelas. Di taman ada banyak orang. Semua orang makan bekal dan bernyanyi di bawah pohon sakura. Kami mengambil banyak foto. Namun, sejak sore angin bertiup kencang dan menjadi agak dingin. Oleh karena itu, kami pulang cepat ke rumah. Tahun depan saya ingin melihat sakura lagi bersama semua orang.',
    en:'Spring in Japan is very beautiful. This year, I saw cherry blossoms in Japan for the first time. Last Sunday, I went to the park with my classmates. There were many people in the park. Everyone was eating bento and singing under the cherry trees. We took lots of photos. However, from evening the wind grew strong and it became a bit cold. So we went home early. Next year too, I want to see cherry blossoms with everyone again.',
   },
  },
 ],
 readingPassages:[
  {
   id:'N5-F01-RD1',
   kind:'short',
   title:'メール：あしたのクラスパーティー',
   documentLabel:'メール',
   header:{from:'リー',to:'クラスのみなさん',subject:'あしたのパーティーについて'},
   blocks:[
    {
     type:'paragraph',
     sentences:[
      {id:'s1',ja:'あしたの午後[ごご]三時[さんじ]から、三階[さんがい]の教室[きょうしつ]でパーティーをします。',translation:{id:'Besok mulai pukul 15:00 kita akan mengadakan pesta di ruang kelas lantai 3.',en:'Tomorrow from 3:00 PM we will have a party in the 3rd-floor classroom.'}},
      {id:'s2',ja:'飲み物[のみもの]は学校[がっこう]が用意[ようい]してくれますから、持[も]ってこなくてもいいです。',translation:{id:'Minuman disiapkan oleh sekolah, jadi tidak perlu membawanya.',en:'Drinks are prepared by the school, so you do not need to bring any.'}},
      {id:'s3',ja:'お菓子[かし]かくだものを一[ひと]つ持[も]ってきてください。',translation:{id:'Tolong bawa satu jenis camilan atau buah-buahan.',en:'Please bring one snack or fruit.'}},
     ],
    },
   ],
   glossary:[{term:'用意',reading:'ようい',meaning:{id:'persiapan / menyediakan',en:'preparation / to provide'}}],
   fullTranslation:{
    id:'Besok jam 15:00 kita pesta di kelas lantai 3. Minuman disediakan sekolah jadi tidak perlu dibawa. Tolong bawa satu camilan atau buah.',
    en:'Tomorrow at 3 PM we have a party in the 3rd-floor classroom. Drinks are provided by the school, so no need to bring them. Please bring one snack or fruit.',
   },
  },
  {
   id:'N5-F01-RD2',
   kind:'short',
   title:'お知[し]らせ：図書館[としょかん]のパソコンコーナー',
   documentLabel:'お知らせ',
   blocks:[
    {
     type:'notice-box',
     heading:'ご利用[りよう]のルール',
     sentences:[
      {id:'s1',ja:'パソコンは一日[いちにち]に一時間[いちじかん]まで使[つか]えます。',translation:{id:'Komputer dapat digunakan maksimal 1 jam per hari.',en:'Computers may be used for up to one hour per day.'}},
      {id:'s2',ja:'使[つか]う前[まえ]に、受付[うけつけ]で名前[なまえ]と時間[じかん]を書[か]いてください。',translation:{id:'Sebelum menggunakan, tulis nama dan jam di meja resepsionis.',en:'Before using, write your name and time at reception.'}},
      {id:'s3',ja:'パソコンコーナーでは食[た]べたり飲[の]んだりしないでください。',translation:{id:'Dilarang makan atau minum di area komputer.',en:'Please do not eat or drink in the computer corner.'}},
     ],
    },
   ],
   glossary:[{term:'受付',reading:'うけつけ',meaning:{id:'resepsionis',en:'reception desk'}}],
   fullTranslation:{
    id:'Komputer dapat dipakai maksimal 1 jam sehari. Tulis nama dan jam di resepsionis sebelum memakai. Jangan makan atau minum di area komputer.',
    en:'Computers may be used up to 1 hour per day. Write your name and time at reception before using. Do not eat or drink in the computer corner.',
   },
  },
  {
   id:'N5-F01-RD3',
   kind:'medium',
   title:'私[わたし]の週末[しゅうまつ]の楽[たの]しみ',
   documentLabel:'作文',
   blocks:[
    {
     type:'paragraph',
     sentences:[
      {id:'s1',ja:'私[わたし]は平日[へいじつ]、朝[あさ]九時[くじ]から夕方[ゆうがた]五時[ごじ]まで会社[かいしゃ]で働[はたら]いています。',translation:{id:'Pada hari kerja, saya bekerja di perusahaan dari jam 9 pagi sampai 5 sore.',en:'On weekdays, I work at a company from 9 AM to 5 PM.'}},
      {id:'s2',ja:'仕事[しごと]は少[すこ]し忙[いそが]しいですが、週末[しゅうまつ]は好[す]きなことをして休[やす]みます。',translation:{id:'Pekerjaan agak sibuk, tetapi di akhir pekan saya beristirahat melakukan hal favorit.',en:'Work is a bit busy, but on weekends I rest doing what I enjoy.'}},
     ],
    },
    {
     type:'paragraph',
     sentences:[
      {id:'s3',ja:'土曜日[どようび]の午前[ごぜん]は、いつも家[いえ]の近[ちか]くのパン屋[や]さんで焼[や]きたてのパンを買[か]います。',translation:{id:'Sabtu pagi, saya selalu membeli roti hangat di toko roti dekat rumah.',en:'On Saturday mornings, I always buy freshly baked bread at the nearby bakery.'}},
      {id:'s4',ja:'それから、コーヒーをいれてゆっくり朝[あさ]ごはんを食[た]べます。',translation:{id:'Setelah itu, saya menyeduh kopi dan sarapan dengan santai.',en:'Then I brew coffee and eat breakfast leisurely.'}},
      {id:'s5',ja:'日曜日[にちようび]は天気[てんき]がいいとき、自転車[じてんしゃ]で川[かわ]の近[ちか]くを走[はし]ります。',translation:{id:'Pada hari Minggu saat cuaca cerah, saya bersepeda di dekat sungai.',en:'On sunny Sundays I ride my bicycle near the river.'}},
      {id:'s6',ja:'雨[あめ]の日[ひ]は外[そと]へ出[で]ないで、家[いえ]で日本[にほん]の映画[えいが]を見[み]たり料理[りょうり]を作[つく]ったりします。',translation:{id:'Saat hari hujan, saya tidak keluar rumah, melainkan menonton film Jepang atau memasak di rumah.',en:'On rainy days I stay home to watch Japanese movies or cook.'}},
     ],
    },
   ],
   glossary:[
    {term:'焼きたて',reading:'やきたて',meaning:{id:'baru saja dipanggang',en:'freshly baked'}},
    {term:'平日',reading:'へいじつ',meaning:{id:'hari kerja (Senin–Jumat)',en:'weekdays'}},
   ],
   fullTranslation:{
    id:'Pada hari kerja saya bekerja jam 9–5 sore. Sabtu pagi saya beli roti baru dipanggang lalu sarapan dengan kopi. Hari Minggu cerah saya bersepeda dekat sungai; jika hujan saya di rumah menonton film Jepang atau memasak.',
    en:'On weekdays I work 9–5. Saturday mornings I buy freshly baked bread and have coffee. On sunny Sundays I bike by the river; on rainy days I stay home watching Japanese movies or cooking.',
   },
  },
  {
   id:'N5-F01-RD4',
   kind:'info',
   title:'みどり日本語[にほんご]教室[きょうしつ]・新[あたら]しいクラス案内[あんない]',
   documentLabel:'案内',
   blocks:[
    {
     type:'table',
     caption:'クラス一覧[いちらん]',
     headers:['クラス','曜日[ようび]','時間[じかん]','お金[かね]（1か月[げつ]）'],
     rows:[
      {id:'r1',cells:['A：ひらがな','火[か]・木[もく]','10:00〜11:30','2,000円[えん]'],translation:{id:'Kelas A (Hiragana): Sel/Kam 10:00–11:30 · 2.000 yen/bln',en:'Class A (Hiragana): Tue/Thu 10:00–11:30 · 2,000 yen/mo'}},
      {id:'r2',cells:['B：かんたんな会話[かいわ]','水[すい]・金[きん]','19:00〜20:30','3,000円[えん]'],translation:{id:'Kelas B (Percakapan): Rab/Jum 19:00–20:30 · 3.000 yen/bln',en:'Class B (Conversation): Wed/Fri 19:00–20:30 · 3,000 yen/mo'}},
      {id:'r3',cells:['C：漢字[かんじ]入門[にゅうもん]','土曜日[どようび]','14:00〜16:00','2,500円[えん]'],translation:{id:'Kelas C (Kanji): Sabtu 14:00–16:00 · 2.500 yen/bln',en:'Class C (Kanji): Sat 14:00–16:00 · 2,500 yen/mo'}},
     ],
    },
    {
     type:'notice-box',
     heading:'申[もう]し込[こ]みについて',
     sentences:[
      {id:'n1',ja:'教科書[きょうかしょ]のお金[かね]は別[べつ]に1,000円[えん]かかります。',translation:{id:'Biaya buku teks terpisah sebesar 1.000 yen.',en:'Textbook fee is an additional 1,000 yen.'}},
      {id:'n2',ja:'申[もう]し込[こ]みは電話[でんわ]かメールでお願[ねが]いします。',translation:{id:'Pendaftaran lewat telepon atau email.',en:'Please register by phone or email.'}},
     ],
    },
   ],
   glossary:[
    {term:'入門',reading:'にゅうもん',meaning:{id:'pengantar / tingkat pemula',en:'introductory level'}},
    {term:'別に',reading:'べつに',meaning:{id:'secara terpisah / tambahan',en:'separately / additionally'}},
   ],
   fullTranslation:{
    id:'Kelas Bahasa Jepang Midori: A Hiragana (Sel/Kam 10:00–11:30, 2.000 yen), B Percakapan (Rab/Jum 19:00–20:30, 3.000 yen), C Pengantar Kanji (Sabtu 14:00–16:00, 2.500 yen). Buku teks 1.000 yen terpisah. Daftar via telepon atau email.',
    en:'Midori Japanese Classes: A Hiragana (Tue/Thu 10:00–11:30, 2,000 yen), B Conversation (Wed/Fri 19:00–20:30, 3,000 yen), C Intro Kanji (Sat 14:00–16:00, 2,500 yen). Textbook 1,000 yen extra. Register by phone or email.',
   },
  },
 ],
 questions:[
  // ===== SECTION 1: MOJI/GOI (24) =====
  {id:'N5F1-S1-Q01',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'今月の十日にテストがあります。',underlinedTarget:'十日',options:[{id:'a',text:'とおか'},{id:'b',text:'じゅうか'},{id:'c',text:'とうか'},{id:'d',text:'じゅうにち'}],answerId:'a',explanation:{id:'「十日」 (tanggal 10) dibaca とおか.',en:'十日 (10th of the month) is read とおか.'}},
  {id:'N5F1-S1-Q02',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'外は少し寒いですから、コートを着てください。',underlinedTarget:'外',options:[{id:'a',text:'なか'},{id:'b',text:'そと'},{id:'c',text:'まえ'},{id:'d',text:'うしろ'}],answerId:'b',explanation:{id:'「外」 dibaca そと (di luar).',en:'外 is read そと (outside).'}},
  {id:'N5F1-S1-Q03',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'右の手にペンを持っています。',underlinedTarget:'右',options:[{id:'a',text:'ひだり'},{id:'b',text:'うえ'},{id:'c',text:'みぎ'},{id:'d',text:'した'}],answerId:'c',explanation:{id:'「右」 dibaca みぎ (kanan).',en:'右 is read みぎ (right).'}},
  {id:'N5F1-S1-Q04',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'きのう、雨がたくさん降りました。',underlinedTarget:'雨',options:[{id:'a',text:'ゆき'},{id:'b',text:'かぜ'},{id:'c',text:'くも'},{id:'d',text:'あめ'}],answerId:'d',explanation:{id:'「雨」 dibaca あめ (hujan).',en:'雨 is read あめ (rain).'}},
  {id:'N5F1-S1-Q05',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'このりんごは一つ百円です。',underlinedTarget:'百円',options:[{id:'a',text:'ひゃくえん'},{id:'b',text:'びゃくえん'},{id:'c',text:'せんえん'},{id:'d',text:'じゅうえん'}],answerId:'a',explanation:{id:'「百円」 dibaca ひゃくえん (100 yen).',en:'百円 is read ひゃくえん (100 yen).'}},
  {id:'N5F1-S1-Q06',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'教室に学生が三人います。',underlinedTarget:'三人',options:[{id:'a',text:'みったり'},{id:'b',text:'さんにん'},{id:'c',text:'さんじん'},{id:'d',text:'みっにん'}],answerId:'b',explanation:{id:'「三人」 dibaca さんにん (tiga orang).',en:'三人 (three people) is read さんにん.'}},
  {id:'N5F1-S1-Q07',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'来週、友達と旅行に行きます。',underlinedTarget:'来週',options:[{id:'a',text:'せんしゅう'},{id:'b',text:'こんしゅう'},{id:'c',text:'らいしゅう'},{id:'d',text:'まいしゅう'}],answerId:'c',explanation:{id:'「来週」 dibaca らいしゅう (minggu depan).',en:'来週 is read らいしゅう (next week).'}},
  {id:'N5F1-S1-Q08',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'きれいな花がたくさんさいています。',underlinedTarget:'花',options:[{id:'a',text:'き'},{id:'b',text:'くさ'},{id:'c',text:'もり'},{id:'d',text:'はな'}],answerId:'d',explanation:{id:'「花」 dibaca はな (bunga).',en:'花 is read はな (flower).'}},
  {id:'N5F1-S1-Q09',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'まいあさ、新聞をよみます。',underlinedTarget:'よみます',options:[{id:'a',text:'書きます'},{id:'b',text:'読みます'},{id:'c',text:'見ます'},{id:'d',text:'聞きます'}],answerId:'b',explanation:{id:'よみます (membaca) ditulis 読みます.',en:'よみます (read) is written 読みます.'}},
  {id:'N5F1-S1-Q10',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'このかばんは少しおもいです。',underlinedTarget:'おもい',options:[{id:'a',text:'重い'},{id:'b',text:'軽い'},{id:'c',text:'長い'},{id:'d',text:'高い'}],answerId:'a',explanation:{id:'おもい (berat) ditulis 重い.',en:'おもい (heavy) is written 重い.'}},
  {id:'N5F1-S1-Q11',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'にちようびに公園へ行きます。',underlinedTarget:'にちようび',options:[{id:'a',text:'月曜日'},{id:'b',text:'火曜日'},{id:'c',text:'日曜日'},{id:'d',text:'土曜日'}],answerId:'c',explanation:{id:'にちようび (Minggu) ditulis 日曜日.',en:'にちようび (Sunday) is written 日曜日.'}},
  {id:'N5F1-S1-Q12',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'しろいシャツを着ています。',underlinedTarget:'しろい',options:[{id:'a',text:'黒い'},{id:'b',text:'赤い'},{id:'c',text:'青い'},{id:'d',text:'白い'}],answerId:'d',explanation:{id:'しろい (putih) ditulis 白い.',en:'しろい (white) is written 白い.'}},
  {id:'N5F1-S1-Q13',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'あしたはやすみですから、うれしいです。',underlinedTarget:'やすみ',options:[{id:'a',text:'休み'},{id:'b',text:'体み'},{id:'c',text:'本み'},{id:'d',text:'木み'}],answerId:'a',explanation:{id:'やすみ (libur) ditulis 休み.',en:'やすみ (day off) is written 休み.'}},
  {id:'N5F1-S1-Q14',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'あさ、おきてすぐかおを（　　）。',options:[{id:'a',text:'あらいます'},{id:'b',text:'のぼります'},{id:'c',text:'はらいます'},{id:'d',text:'ならびます'}],answerId:'a',explanation:{id:'Mencuci wajah memakai 顔を洗います (あらいます).',en:'Washing one’s face uses 顔を洗います (あらいます).'}},
  {id:'N5F1-S1-Q15',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'この道[みち]をまっすぐ行[い]くと、左[ひだり]に（　　）があります。',options:[{id:'a',text:'ポスト'},{id:'b',text:'フォーク'},{id:'c',text:'スプーン'},{id:'d',text:'ネクタイ'}],answerId:'a',explanation:{id:'Penunjuk lokasi di pinggir jalan yang tepat adalah ポスト (kotak pos).',en:'A street landmark is ポスト (mailbox).'}},
  {id:'N5F1-S1-Q16',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'へやがくらいですから、でんきを（　　）ください。',options:[{id:'a',text:'きって'},{id:'b',text:'つけて'},{id:'c',text:'とめて'},{id:'d',text:'おいて'}],answerId:'b',explanation:{id:'Menyalakan lampu memakai でんきをつけてください.',en:'Turning on the light uses でんきをつけてください.'}},
  {id:'N5F1-S1-Q17',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'テストが終[お]わりましたから、えんぴつを（　　）ください。',options:[{id:'a',text:'おいて'},{id:'b',text:'きて'},{id:'c',text:'はいて'},{id:'d',text:'かぶって'}],answerId:'a',explanation:{id:'Meletakkan pensil saat ujian selesai adalah えんぴつをおいてください.',en:'Putting down a pencil is えんぴつをおいてください.'}},
  {id:'N5F1-S1-Q18',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'このレストランのりょうりは安[やす]くて（　　）です。',options:[{id:'a',text:'あぶない'},{id:'b',text:'おいしい'},{id:'c',text:'ねむい'},{id:'d',text:'うるさい'}],answerId:'b',explanation:{id:'Makanan yang murah dan enak menggunakan 安くておいしいです.',en:'Food that is cheap and tasty uses 安くておいしいです.'}},
  {id:'N5F1-S1-Q19',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'雨[あめ]がふっていますから、（　　）をさして歩[ある]きます。',options:[{id:'a',text:'めがね'},{id:'b',text:'とけい'},{id:'c',text:'かさ'},{id:'d',text:'ぼうし'}],answerId:'c',explanation:{id:'さす berpasangan dengan かさ (membuka payung).',en:'さす pairs with かさ (holding an umbrella).'}},
  {id:'N5F1-S1-Q20',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'ゆうびんきょくで（　　）を買[か]って、手紙[てがみ]を出[だ]しました。',options:[{id:'a',text:'きっぷ'},{id:'b',text:'きって'},{id:'c',text:'ざっし'},{id:'d',text:'ちず'}],answerId:'b',explanation:{id:'Untuk mengirim surat kita membeli perangko: きって (切手).',en:'To mail a letter you buy stamps: きって (切手).'}},
  {id:'N5F1-S1-Q21',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'ここはとてもにぎやかです。',underlinedTarget:'にぎやか',options:[{id:'a',text:'人[ひと]がたくさんいて、たのしそうです'},{id:'b',text:'人[ひと]がぜんぜんいません'},{id:'c',text:'とてもせまいです'},{id:'d',text:'とてもくらいです'}],answerId:'a',explanation:{id:'にぎやか berarti ramai dan meriah.',en:'にぎやか means lively and bustling.'}},
  {id:'N5F1-S1-Q22',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'あしたはひまですから、あそびましょう。',underlinedTarget:'ひま',options:[{id:'a',text:'いそがしい'},{id:'b',text:'じかんがある'},{id:'c',text:'ねむい'},{id:'d',text:'さむい'}],answerId:'b',explanation:{id:'ひま artinya punya waktu luang (じかんがある).',en:'ひま means having free time (じかんがある).'}},
  {id:'N5F1-S1-Q23',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'もうすぐバスがきますよ。',underlinedTarget:'もうすぐ',options:[{id:'a',text:'きのう'},{id:'b',text:'あとすこしで'},{id:'c',text:'まいにち'},{id:'d',text:'ときどき'}],answerId:'b',explanation:{id:'もうすぐ (sebentar lagi) = あとすこしで.',en:'もうすぐ (soon) = あとすこしで.'}},
  {id:'N5F1-S1-Q24',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'この問題[もんだい]はぜんぜんわかりません。',underlinedTarget:'ぜんぜん',options:[{id:'a',text:'よく'},{id:'b',text:'すこし'},{id:'c',text:'すこしも'},{id:'d',text:'いつも'}],answerId:'c',explanation:{id:'ぜんぜん〜ません sepadan dengan すこしも〜ません (sedikit pun tidak).',en:'ぜんぜん〜ません matches すこしも〜ません.'}},

  // ===== SECTION 2: BUNPOU & DOKKAI (24) =====
  {id:'N5F1-S2-Q01',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G019',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'毎朝[まいあさ]、駅[えき]（　　）新聞[しんぶん]を買[か]います。',options:[{id:'a',text:'に'},{id:'b',text:'で'},{id:'c',text:'へ'},{id:'d',text:'と'}],answerId:'b',explanation:{id:'Tempat melakukan aksi (membeli) memakai partikel で.',en:'Action location is marked with で.'}},
  {id:'N5F1-S2-Q02',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G031',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'家[いえ]から会社[かいしゃ]（　　）バスで三十分[さんじゅっぷん]かかります。',options:[{id:'a',text:'まで'},{id:'b',text:'より'},{id:'c',text:'を'},{id:'d',text:'が'}],answerId:'a',explanation:{id:'Dari A sampai B memakai から〜まで.',en:'From A to B uses から〜まで.'}},
  {id:'N5F1-S2-Q03',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G043',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'この図書館[としょかん]はあまり（　　）じゃありません。',options:[{id:'a',text:'しずかな'},{id:'b',text:'しずか'},{id:'c',text:'しずかに'},{id:'d',text:'しずかで'}],answerId:'b',explanation:{id:'Negatif kata sifat-な membuang な sebelum じゃありません.',en:'Negative な-adjective drops な before じゃありません.'}},
  {id:'N5F1-S2-Q04',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G079',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'うちへ帰[かえ]る（　　）、スーパーで牛乳[ぎゅうにゅう]を買[か]いました。',options:[{id:'a',text:'まえ'},{id:'b',text:'とき'},{id:'c',text:'あと'},{id:'d',text:'ごろ'}],answerId:'b',explanation:{id:'Vる + とき menyatakan "ketika dalam perjalanan pulang".',en:'Vる + とき means "when going home".'}},
  {id:'N5F1-S2-Q05',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G109',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'きのう母[はは]が（　　）ケーキはとてもおいしかったです。',options:[{id:'a',text:'作[つく]る'},{id:'b',text:'作[つく]って'},{id:'c',text:'作[つく]った'},{id:'d',text:'作[つく]ります'}],answerId:'c',explanation:{id:'Modifikasi nomina bentuk lampau memakai Vた + N: 作ったケーキ.',en:'Past noun modification uses Vた + N: 作ったケーキ.'}},
  {id:'N5F1-S2-Q06',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G121',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'この部屋[へや]は（　　）あかるいです。',options:[{id:'a',text:'ひろい'},{id:'b',text:'ひろく'},{id:'c',text:'ひろくて'},{id:'d',text:'ひろいで'}],answerId:'c',explanation:{id:'Menyambung dua kata sifat-い memakai 〜くて: ひろくてあかるい.',en:'Linking two い-adjectives uses 〜くて.'}},
  {id:'N5F1-S2-Q07',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G067',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'きのうの天気[てんき]は（　　）でした。',options:[{id:'a',text:'いい'},{id:'b',text:'よかった'},{id:'c',text:'はれ'},{id:'d',text:'くもる'}],answerId:'c',explanation:{id:'Predikat kata benda (はれ = cerah) diikuti でした untuk lampau.',en:'Noun predicate (はれ = sunny) takes でした.'}},
  {id:'N5F1-S2-Q08',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G055',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'すみません、りんごとバナナを（　　）ください。',options:[{id:'a',text:'二[ふた]つずつ'},{id:'b',text:'二[ふた]りずつ'},{id:'c',text:'二[に]回[かい]'},{id:'d',text:'二[に]階[かい]'}],answerId:'a',explanation:{id:'Buah memakai satuan つ; ずつ artinya masing-masing.',en:'Fruit uses つ; ずつ means "each".'}},
  // Star-Order (4)
  {
   id:'N5F1-S2-Q09',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G091',
   mondaiLabel:MONDAI_LABELS.starOrder,prompt:'正しい順番に並べて、★に入るものを選んでください。',
   starOrder:{before:'ぎんこうは',after:'あります。',starSlot:2},
   options:[{id:'a',text:'となりに'},{id:'b',text:'駅[えき]の'},{id:'c',text:'ビルの'},{id:'d',text:'前[まえ]の'}],
   correctOrder:['b','d','c','a'],answerId:'c',
   explanation:{id:'ぎんこうは 駅の(b) 前の(d) ビルの(c★) となりに(a) あります (Bank ada di sebelah gedung di depan stasiun).',en:'ぎんこうは 駅の(b) 前の(d) ビルの(c★) となりに(a) あります.'},
  },
  {
   id:'N5F1-S2-Q10',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G103',
   mondaiLabel:MONDAI_LABELS.starOrder,prompt:'正しい順番に並べて、★に入るものを選んでください。',
   starOrder:{before:'私[わたし]は',after:'です。',starSlot:1},
   options:[{id:'a',text:'買[か]いたい'},{id:'b',text:'カメラが'},{id:'c',text:'新[あたら]しい'},{id:'d',text:'とても'}],
   correctOrder:['c','b','d','a'],answerId:'b',
   explanation:{id:'私は 新しい(c) カメラが(b★) とても(d) 買いたい(a) です (Saya sangat ingin membeli kamera baru).',en:'私は 新しい(c) カメラが(b★) とても(d) 買いたい(a) です.'},
  },
  {
   id:'N5F1-S2-Q11',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G115',
   mondaiLabel:MONDAI_LABELS.starOrder,prompt:'正しい順番に並べて、★に入るものを選んでください。',
   starOrder:{before:'東京[とうきょう]は',after:'です。',starSlot:2},
   options:[{id:'a',text:'ずっと'},{id:'b',text:'私[わたし]の'},{id:'c',text:'にぎやか'},{id:'d',text:'町[まち]より'}],
   correctOrder:['b','d','a','c'],answerId:'a',
   explanation:{id:'東京は 私の(b) 町より(d) ずっと(a★) にぎやか(c) です (Tokyo jauh lebih ramai daripada kota saya).',en:'東京は 私の(b) 町より(d) ずっと(a★) にぎやか(c) です.'},
  },
  {
   id:'N5F1-S2-Q12',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G085',
   mondaiLabel:MONDAI_LABELS.starOrder,prompt:'正しい順番に並べて、★に入るものを選んでください。',
   starOrder:{before:'すみません、',after:'か。',starSlot:1},
   options:[{id:'a',text:'使[つか]っても'},{id:'b',text:'いいです'},{id:'c',text:'この'},{id:'d',text:'じしょを'}],
   correctOrder:['c','d','a','b'],answerId:'d',
   explanation:{id:'すみません、この(c) じしょを(d★) 使っても(a) いいです(b) か (Maaf, bolehkah saya memakai kamus ini?).',en:'すみません、この(c) じしょを(d★) 使っても(a) いいです(b) か.'},
  },
  // Cloze (4)
  {id:'N5F1-S2-Q13',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N5-F01-CLZ1',blankNumber:1,grammarObjectiveId:'G061',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【1】に入る最もよいものはどれですか。',options:[{id:'a',text:'行[い]きました'},{id:'b',text:'行[い]きます'},{id:'c',text:'行[い]かない'},{id:'d',text:'行[い]きましょう'}],answerId:'a',explanation:{id:'先週の日曜日 (Minggu lalu) membutuhkan bentuk lampau 行きました.',en:'先週の日曜日 (last Sunday) takes past tense 行きました.'}},
  {id:'N5F1-S2-Q14',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N5-F01-CLZ1',blankNumber:2,grammarObjectiveId:'G073',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【2】に入る最もよいものはどれですか。',options:[{id:'a',text:'うたって'},{id:'b',text:'うたったり'},{id:'c',text:'うたう'},{id:'d',text:'うたい'}],answerId:'b',explanation:{id:'Pasangan dari 〜たり〜たりします: お弁当を食べたり、歌をうたったりしていました.',en:'Pairs with 食べたり in 〜たり〜たりする: うたったり.'}},
  {id:'N5F1-S2-Q15',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N5-F01-CLZ1',blankNumber:3,grammarObjectiveId:'G061',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【3】に入る最もよいものはどれですか。',options:[{id:'a',text:'なります'},{id:'b',text:'なりました'},{id:'c',text:'します'},{id:'d',text:'しました'}],answerId:'b',explanation:{id:'Perubahan cuaca lampau ("menjadi agak dingin") memakai 寒くなりました.',en:'Past change of state ("became cold") uses 寒くなりました.'}},
  {id:'N5F1-S2-Q16',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N5-F01-CLZ1',blankNumber:4,grammarObjectiveId:'G103',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【4】に入る最もよいものはどれですか。',options:[{id:'a',text:'見[み]たい'},{id:'b',text:'見[み]ます'},{id:'c',text:'見[み]て'},{id:'d',text:'見[み]た'}],answerId:'a',explanation:{id:'Sebelum と思います untuk harapan tahun depan dipakai bentuk biasa keinginan: 見たいと思います.',en:'Before と思います for next year’s wish, plain desire form 見たい fits.'}},
  // Reading Short 1 (2)
  {id:'N5F1-S2-Q17',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N5-F01-RD1',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'パーティーはいつ始[はじ]まりますか。',options:[{id:'a',text:'あしたの午前[ごぜん]3時[じ]'},{id:'b',text:'あしたの午後[ごご]3時[じ]'},{id:'c',text:'きょうの午後[ごご]3時[じ]'},{id:'d',text:'あしたの午後[ごご]5時[じ]'}],answerId:'b',evidenceSentenceIds:['s1'],explanation:{id:'Email menyatakan あしたの午後三時から (besok mulai jam 3 sore).',en:'The email states あしたの午後三時から (tomorrow from 3:00 PM).'}},
  {id:'N5F1-S2-Q18',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N5-F01-RD1',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'学生[がくせい]は何[なに]を持[も]っていきますか。',options:[{id:'a',text:'飲[の]み物[もの]'},{id:'b',text:'お弁当[べんとう]'},{id:'c',text:'お菓子[かし]かくだもの'},{id:'d',text:'何[なに]もいりません'}],answerId:'c',evidenceSentenceIds:['s2','s3'],explanation:{id:'Minuman disediakan sekolah; siswa diminta membawa camilan atau buah (お菓子かくだものを一つ).',en:'Drinks are provided; students should bring one snack or fruit.'}},
  // Reading Short 2 (2)
  {id:'N5F1-S2-Q19',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N5-F01-RD2',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'パソコンを使[つか]う前[まえ]に何[なに]をしますか。',options:[{id:'a',text:'お金[かね]をはらいます'},{id:'b',text:'受付[うけつけ]で名前[なまえ]と時間[じかん]を書[か]きます'},{id:'c',text:'本[ほん]を借[か]ります'},{id:'d',text:'電話[でんわ]をかけます'}],answerId:'b',evidenceSentenceIds:['s2'],explanation:{id:'Aturan kedua: 使う前に、受付で名前と時間を書いてください.',en:'Rule 2: Write your name and time at reception before using.'}},
  {id:'N5F1-S2-Q20',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N5-F01-RD2',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'パソコンコーナーでしてはいけないことは何[なに]ですか。',options:[{id:'a',text:'一時間[いちじかん]使[つか]うこと'},{id:'b',text:'メモを書[か]くこと'},{id:'c',text:'食[た]べたり飲[の]んだりすること'},{id:'d',text:'静[しず]かにすること'}],answerId:'c',evidenceSentenceIds:['s3'],explanation:{id:'Aturan ketiga melarang makan dan minum di area komputer.',en:'Rule 3 prohibits eating or drinking in the computer corner.'}},
  // Reading Medium (2)
  {id:'N5F1-S2-Q21',sectionIndex:1,kind:'reading',subSkill:'reading-medium',readingPassageId:'N5-F01-RD3',mondaiLabel:MONDAI_LABELS.readingMedium,prompt:'この人[ひと]は土曜日[どようび]の午前[ごぜん]、いつも何[なに]をしますか。',options:[{id:'a',text:'会社[かいしゃ]で働[はたら]きます'},{id:'b',text:'自転車[じてんしゃ]で川[かわ]へ行[い]きます'},{id:'c',text:'近[ちか]くのパン屋[や]でパンを買[か]います'},{id:'d',text:'映画館[えいがかん]へ行[い]きます'}],answerId:'c',evidenceSentenceIds:['s3'],explanation:{id:'Paragraf 2: 土曜日の午前は、いつも家の近くのパン屋さんで焼きたてのパンを買います.',en:'Saturday mornings, the writer always buys freshly baked bread at the nearby bakery.'}},
  {id:'N5F1-S2-Q22',sectionIndex:1,kind:'reading',subSkill:'reading-medium',readingPassageId:'N5-F01-RD3',mondaiLabel:MONDAI_LABELS.readingMedium,prompt:'雨[あめ]の日曜日[にちようび]には何[なに]をしますか。',options:[{id:'a',text:'川[かわ]の近[ちか]くを走[はし]ります'},{id:'b',text:'家[いえ]で映画[えいが]を見[み]たり料理[りょうり]をします'},{id:'c',text:'友達[ともだち]と買[か]い物[もの]に行[い]きます'},{id:'d',text:'会社[かいしゃ]へ行[い]きます'}],answerId:'b',evidenceSentenceIds:['s6'],explanation:{id:'Kalimat terakhir: 雨の日は外へ出ないで、家で日本の映画を見たり料理を作ったりします.',en:'On rainy days the writer stays home to watch Japanese movies or cook.'}},
  // Reading Info (2)
  {id:'N5F1-S2-Q23',sectionIndex:1,kind:'reading',subSkill:'reading-info',readingPassageId:'N5-F01-RD4',mondaiLabel:MONDAI_LABELS.readingInfo,prompt:'夜[よる]に勉強[べんきょう]したい人[ひと]は、どのクラスがいいですか。',options:[{id:'a',text:'Aクラス'},{id:'b',text:'Bクラス'},{id:'c',text:'Cクラス'},{id:'d',text:'どのクラスもできません'}],answerId:'b',evidenceSentenceIds:['r2'],explanation:{id:'Hanya kelas B yang berlangsung malam hari (19:00〜20:30).',en:'Only Class B is held in the evening (19:00–20:30).'}},
  {id:'N5F1-S2-Q24',sectionIndex:1,kind:'reading',subSkill:'reading-info',readingPassageId:'N5-F01-RD4',mondaiLabel:MONDAI_LABELS.readingInfo,prompt:'Cクラスに１か月[げつ]行[い]きます。教科書[きょうかしょ]も買[か]います。ぜんぶでいくらですか。',options:[{id:'a',text:'2,500円[えん]'},{id:'b',text:'3,000円[えん]'},{id:'c',text:'3,500円[えん]'},{id:'d',text:'4,000円[えん]'}],answerId:'c',evidenceSentenceIds:['r3','n1'],explanation:{id:'Biaya kelas C 2.500 yen + buku teks 1.000 yen = 3.500 yen.',en:'Class C 2,500 yen + textbook 1,000 yen = 3,500 yen.'}},

  // ===== SECTION 3: CHOUKAI (8 questions: 2 per Mondai) =====
  {
   id:'N5F1-S3-Q01',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'男[おとこ]の人[ひと]はこのあと、何[なに]を買[か]いますか。',
   options:[{id:'a',text:'牛乳[ぎゅうにゅう]だけ',visualId:'shop-milk'},{id:'b',text:'卵[たまご]と牛乳[ぎゅうにゅう]',visualId:'shop-eggs-milk'},{id:'c',text:'卵[たまご]とパン',visualId:'shop-eggs-bread'},{id:'d',text:'パンだけ',visualId:'shop-bread'}],
   answerId:'b',evidenceTurnIds:['t3','t4'],
   explanation:{id:'Roti masih ada di rumah, jadi wanita meminta pria membeli telur dan susu (卵と牛乳をお願い).',en:'They still have bread, so the woman asks for eggs and milk (卵と牛乳).'},
   listening:{
    mondai:'task',glossary:[],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'家[いえ]で男[おとこ]の人[ひと]と女[おんな]の人[ひと]が話[はな]しています。男[おとこ]の人[ひと]はこのあと、何[なに]を買[か]いますか。',translation:{id:'Di rumah, seorang pria dan wanita sedang berbicara. Apa yang akan dibeli pria setelah ini?',en:'At home, a man and a woman are talking. What will the man buy after this?'}},
     {id:'t2',role:'male',section:'dialogue',text:'これからスーパーへ行[い]くけど、何[なに]か買[か]ってくるものある？パンは？',translation:{id:'Aku mau ke supermarket, ada yang perlu kubelikan? Roti?',en:'I am going to the supermarket—need anything? Bread?'}},
     {id:'t3',role:'female',section:'dialogue',text:'パンはまだあるよ。卵[たまご]と牛乳[ぎゅうにゅう]がなくなったから、その二[ふた]つをお願[ねが]い。',translation:{id:'Roti masih ada. Telur dan susu habis, jadi tolong beli dua itu ya.',en:'We still have bread. We ran out of eggs and milk, so please get those two.'}},
     {id:'t4',role:'male',section:'dialogue',text:'わかった、卵[たまご]と牛乳[ぎゅうにゅう]だね。行[い]ってくるよ。',translation:{id:'Oke, telur dan susu ya. Aku berangkat.',en:'Got it, eggs and milk. Heading out now.'}},
     {id:'t5',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]はこのあと、何[なに]を買[か]いますか。',translation:{id:'Apa yang akan dibeli pria setelah ini?',en:'What will the man buy after this?'}},
    ],
   },
  },
  {
   id:'N5F1-S3-Q02',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'女[おんな]の学生[がくせい]はあした、何[なに]を持[も]っていきますか。',
   options:[{id:'a',text:'辞書[じしょ]だけ',visualId:'sports-dict'},{id:'b',text:'ノートとペン',visualId:'sports-note-pen'},{id:'c',text:'カメラと辞書[じしょ]',visualId:'sports-cam-dict'},{id:'d',text:'水[みず]とタオル',visualId:'sports-water-towel'}],
   answerId:'d',evidenceTurnIds:['t2','t3'],
   explanation:{id:'Guru mengatakan karena besok jalan-jalan di taman olahraga, buku dan kamus tidak perlu; cukup bawa air minum dan handuk (水とタオルだけ持ってきてください).',en:'The teacher says no books or dictionary are needed; just bring water and a towel.'},
   listening:{
    mondai:'task',glossary:[],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'学校[がっこう]で先生[せんせい]と女[おんな]の学生[がくせい]が話[はな]しています。女[おんな]の学生[がくせい]はあした、何[なに]を持[も]っていきますか。',translation:{id:'Di sekolah, guru dan siswi sedang berbicara. Apa yang akan dibawa siswi besok?',en:'At school, a teacher and a female student are talking. What will the student bring tomorrow?'}},
     {id:'t2',role:'male',section:'dialogue',text:'あしたのスポーツの日[ひ]は、辞書[じしょ]もノートもいりませんよ。あつくなりますから、水[みず]とタオルだけ持[も]ってきてください。',translation:{id:'Besok saat hari olahraga, kamus maupun buku catatan tidak perlu. Karena akan panas, bawalah air minum dan handuk saja.',en:'For tomorrow’s sports day, no dictionary or notebook is needed. Since it will be hot, please bring only water and a towel.'}},
     {id:'t3',role:'female',section:'dialogue',text:'はい、わかりました。水[みず]とタオルですね。',translation:{id:'Baik, mengerti. Air dan handuk ya.',en:'Yes, understood. Water and a towel.'}},
     {id:'t4',role:'narrator',section:'question',text:'女[おんな]の学生[がくせい]はあした、何[なに]を持[も]っていきますか。',translation:{id:'Apa yang akan dibawa siswi besok?',en:'What will the female student bring tomorrow?'}},
    ],
   },
  },
  {
   id:'N5F1-S3-Q03',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'男[おとこ]の人[ひと]はどうして今日[きょう]自転車[じてんしゃ]で来[き]ませんでしたか。',
   options:[{id:'a',text:'雨[あめ]がふったから'},{id:'b',text:'自転車[じてんしゃ]がこわれたから'},{id:'c',text:'足[あし]がいたいから'},{id:'d',text:'時間[じかん]がなかったから'}],
   answerId:'b',evidenceTurnIds:['t3'],
   explanation:{id:'Pria menjelaskan sepedanya rusak kemarin (きのう、自転車がこわれてしまって) sehingga hari ini naik bus.',en:'The man explains his bicycle broke yesterday (自転車がこわれてしまって), so he took the bus.'},
   listening:{
    mondai:'point',glossary:[{term:'壊れる',reading:'こわれる',meaning:{id:'rusak',en:'to break down'}}],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'会社[かいしゃ]で女[おんな]の人[ひと]と男[おとこ]の人[ひと]が話[はな]しています。男[おとこ]の人[ひと]はどうして今日[きょう]自転車[じてんしゃ]で来[き]ませんでしたか。',translation:{id:'Di kantor, wanita dan pria sedang berbicara. Mengapa pria hari ini tidak datang naik sepeda?',en:'At the office, a woman and a man are talking. Why did the man not come by bicycle today?'}},
     {id:'t2',role:'female',section:'dialogue',text:'あれ、今日[きょう]はバスで来[き]たんですか。いい天気[てんき]なのに。',translation:{id:'Lho, hari ini datang naik bus? Padahal cuacanya cerah.',en:'Oh, you came by bus today? Even though the weather is nice.'}},
     {id:'t3',role:'male',section:'dialogue',text:'ええ、きのう自転車[じてんしゃ]がこわれてしまって、今[いま]お店[みせ]にあるんです。',translation:{id:'Ya, kemarin sepedaku rusak, sekarang sedang di bengkel.',en:'Yeah, my bike broke yesterday, so it is at the repair shop now.'}},
     {id:'t4',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]はどうして今日[きょう]自転車[じてんしゃ]で来[き]ませんでしたか。',translation:{id:'Mengapa pria hari ini tidak datang naik sepeda?',en:'Why did the man not come by bicycle today?'}},
    ],
   },
  },
  {
   id:'N5F1-S3-Q04',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'女[おんな]の人[ひと]が一番[いちばん]好[す]きな季節[きせつ]はいつですか。',
   options:[{id:'a',text:'春[はる]'},{id:'b',text:'夏[なつ]'},{id:'c',text:'秋[あき]'},{id:'d',text:'冬[ふゆ]'}],
   answerId:'c',evidenceTurnIds:['t3'],
   explanation:{id:'Wanita bilang musim semi juga bagus, tetapi ia paling suka musim gugur (でも、涼しくて食べものがおいしい秋が一番好きです).',en:'She likes spring too, but likes autumn best because it is cool and food is delicious.'},
   listening:{
    mondai:'point',glossary:[],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'男[おとこ]の人[ひと]と女[おんな]の人[ひと]が話[はな]しています。女[おんな]の人[ひと]が一番[いちばん]好[す]きな季節[きせつ]はいつですか。',translation:{id:'Pria dan wanita sedang berbicara. Musim apa yang paling disukai wanita?',en:'A man and a woman are talking. Which season does the woman like best?'}},
     {id:'t2',role:'male',section:'dialogue',text:'日本[にほん]の季節[きせつ]でいつが一番[いちばん]好[す]きですか。桜[さくら]の春[はる]ですか。',translation:{id:'Di antara musim di Jepang, mana yang paling kamu suka? Musim semi sakura?',en:'Which season in Japan do you like best? Spring with cherry blossoms?'}},
     {id:'t3',role:'female',section:'dialogue',text:'春[はる]もきれいですが、私[わたし]はすずしくて食[た]べものがおいしい秋[あき]が一番[いちばん]好[す]きです。',translation:{id:'Musim semi juga indah, tapi saya paling suka musim gugur yang sejuk dan makanannya enak.',en:'Spring is pretty too, but I like autumn best because it is cool and the food is delicious.'}},
     {id:'t4',role:'narrator',section:'question',text:'女[おんな]の人[ひと]が一番[いちばん]好[す]きな季節[きせつ]はいつですか。',translation:{id:'Musim apa yang paling disukai wanita?',en:'Which season does the woman like best?'}},
    ],
   },
  },
  {
   id:'N5F1-S3-Q05',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。すみません、ここは何[なん]という駅[えき]ですか。'},
    {id:'b',text:'２。すみません、このシャツを試着[しちゃく]してもいいですか。'},
    {id:'c',text:'３。すみません、このシャツを洗[あら]ってください。'},
   ],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Ingin mencoba kemeja di toko pakaian → 試着してもいいですか (Bolehkah saya mencobanya?).',en:'To try on a shirt at a clothing shop, say 試着してもいいですか.'},
   listening:{
    mondai:'utterance',audioOnlyOptions:true,
    situationCard:{place:'服[ふく]の店[みせ]',speakerRole:'客[きゃく]',listenerRole:'店員[てんいん]',description:'店[みせ]でシャツを着[き]てみたいです。',descriptionTranslation:{id:'Kamu ingin mencoba memakai kemeja di toko pakaian.',en:'You want to try on a shirt at a clothing store.'},illustration:'shop-tryon'},
    glossary:[{term:'試着',reading:'しちゃく',meaning:{id:'mencoba pakaian',en:'trying on clothes'}}],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'服[ふく]の店[みせ]でシャツを着[き]てみたいです。店員[てんいん]に何[なん]と言[い]いますか。',translation:{id:'Di toko baju, kamu ingin mencoba kemeja. Apa yang kamu katakan kepada pelayan?',en:'At a clothing store, you want to try on a shirt. What do you say to the clerk?'}},
     {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。すみません、ここは何[なん]という駅[えき]ですか。',translation:{id:'1. Maaf, ini stasiun apa?',en:'1. Excuse me, what station is this?'}},
     {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。すみません、このシャツを試着[しちゃく]してもいいですか。',translation:{id:'2. Maaf, bolehkah saya mencoba kemeja ini?',en:'2. Excuse me, may I try on this shirt?'}},
     {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。すみません、このシャツを洗[あら]ってください。',translation:{id:'3. Maaf, tolong cuci kemeja ini.',en:'3. Excuse me, please wash this shirt.'}},
    ],
   },
  },
  {
   id:'N5F1-S3-Q06',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。おさきに失礼[しつれい]します。'},
    {id:'b',text:'２。いってらっしゃい。'},
    {id:'c',text:'３。おかえりなさい。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Pulang kantor lebih dulu saat rekan masih bekerja mengucapkan おさきに失礼します (Permisi saya pulang duluan).',en:'When leaving work before colleagues, say おさきに失礼します.'},
   listening:{
    mondai:'utterance',audioOnlyOptions:true,
    situationCard:{place:'会社[かいしゃ]',speakerRole:'社員[しゃいん]',listenerRole:'同僚[どうりょう]',description:'仕事[しごと]が終[お]わって、みんなより早[はや]く帰[かえ]ります。',descriptionTranslation:{id:'Pekerjaanmu sudah selesai dan kamu pulang lebih dulu dari rekan-rekan.',en:'Your work is done and you are leaving earlier than your coworkers.'},illustration:'office-leave'},
    glossary:[],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'会社[かいしゃ]で仕事[しごと]が終[お]わって、みんなより早[はや]く帰[かえ]ります。何[なん]と言[い]いますか。',translation:{id:'Di kantor, pekerjaanmu selesai dan kamu pulang lebih dulu dari yang lain. Apa yang kamu ucapkan?',en:'At the office, you finish work and leave before everyone else. What do you say?'}},
     {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。おさきに失礼[しつれい]します。',translation:{id:'1. Permisi, saya pulang duluan.',en:'1. Excuse me for leaving first.'}},
     {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。いってらっしゃい。',translation:{id:'2. Hati-hati di jalan.',en:'2. Have a safe trip out.'}},
     {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。おかえりなさい。',translation:{id:'3. Selamat datang kembali.',en:'3. Welcome home.'}},
    ],
   },
  },
  {
   id:'N5F1-S3-Q07',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[
    {id:'a',text:'１。はい、五分[ごふん]ぐらいです。'},
    {id:'b',text:'２。いいえ、五百円[ごひゃくえん]です。'},
    {id:'c',text:'３。ええ、五人[ごにん]います。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'どのくらいかかりますか menanyakan lama waktu tempuh → 五分ぐらいです (sekitar 5 menit).',en:'どのくらいかかりますか asks how long it takes → 五分ぐらいです (about 5 minutes).'},
   listening:{
    mondai:'response',audioOnlyOptions:true,glossary:[],
    turns:[
     {id:'t1',role:'male',section:'dialogue',text:'ここから駅[えき]まで歩[ある]いてどのくらいかかりますか。',translation:{id:'Dari sini ke stasiun jalan kaki butuh berapa lama?',en:'About how long does it take to walk from here to the station?'}},
     {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。はい、五分[ごふん]ぐらいです。',translation:{id:'1. Ya, sekitar 5 menit.',en:'1. Yes, about 5 minutes.'}},
     {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。いいえ、五百円[ごひゃくえん]です。',translation:{id:'2. Tidak, 500 yen.',en:'2. No, it is 500 yen.'}},
     {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。ええ、五人[ごにん]います。',translation:{id:'3. Ya, ada 5 orang.',en:'3. Yes, there are 5 people.'}},
    ],
   },
  },
  {
   id:'N5F1-S3-Q08',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[
    {id:'a',text:'１。ごめんください。'},
    {id:'b',text:'２。どういたしまして。'},
    {id:'c',text:'３。おめでとうございます。'},
   ],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Balasan sopan atas ucapan terima kasih (手伝ってくれてありがとう) adalah どういたしまして (sama-sama).',en:'The polite reply to "Thank you for helping" is どういたしまして (You are welcome).'},
   listening:{
    mondai:'response',audioOnlyOptions:true,glossary:[],
    turns:[
     {id:'t1',role:'female',section:'dialogue',text:'きょうは手伝[てつだ]ってくれて、本当[ほんとう]にありがとうございました。',translation:{id:'Terima kasih banyak sudah membantu hari ini.',en:'Thank you so much for helping today.'}},
     {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。ごめんください。',translation:{id:'1. Permisi (saat bertamu).',en:'1. Excuse me (visiting a house).'}},
     {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。どういたしまして。',translation:{id:'2. Sama-sama.',en:'2. You are welcome.'}},
     {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。おめでとうございます。',translation:{id:'3. Selamat.',en:'3. Congratulations.'}},
    ],
   },
  },
 ],
};
