import {MONDAI_LABELS,makeSections} from '../shared.mjs';

export default {
 id:'N4-FULL-03',
 format:'full',
 title:{id:'Simulasi Penuh JLPT N4 · Paket 03',en:'JLPT N4 Full Mock Exam · Pack 03'},
 subtitle:{id:'Format & jumlah soal persis JLPT N4 resmi incl. 用法 (115 menit · 85 soal · 28+29+28)',en:'Exact official JLPT N4 structure & counts incl. 用法 (115 min · 85 questions · 28+29+28)'},
 summary:{
  id:'Paket ujian penuh JLPT N4 ketiga berjumlah tepat 85 soal sesuai standar resmi: 28 文字・語彙 (termasuk 4 言い換え類義 kalimat utuh + 4 用法 Word Usage), 29 文法・読解 dengan bacaan budaya & fasilitas kota, serta 28 聴解 lengkap audio offline.',
  en:'Third full JLPT N4 mock exam matching exact official counts (85 questions): 28 Vocabulary/Kanji (full-sentence paraphrases + 4 用法 Word Usage), 29 Grammar/Reading with authentic articles & notices, and 28 Listening with offline audio.',
 },
 sections:makeSections({mojiSec:25*60,bunpouSec:55*60,choukaiSec:35*60}),
 clozePassages:[
  {
   id:'N4-F03-CLZ1',
   title:'エッセイ：はじめての 地域[ちいき]清掃[せいそう]',
   intro:'次の文章を読んで、【1】から【4】に入る最もよいものを選んでください。',
   paragraphs:[
    '先月[せんげつ]の 日曜日[にちようび]、私[わたし]は 住[す]んでいる 町[まち]の 川[かわ]を 掃除[そうじ]する イベントに 初[はじ]めて 参加[さんか]した。',
    '朝[あさ]八時[はちじ]に 集[あつ]まるのは 少[すこ]し 早[はや]くて 眠[ねむ]かった【1】、会場[かいじょう]へ 行[い]くと、子[こ]どもから お年寄[としよ]りまで 五十人[ごじゅうにん]以上[いじょう]が 集[あつ]まっていた。',
    'みんなで ごみを 拾[ひろ]っている【2】、隣[となり]で 作業[さぎょう]していた おばあさんと 仲良[なかよ]くなり、近所[きんじょ]の おいしい パン屋[や]さんを 教[おし]えてもらった。二時間[にじかん]ほど 働[はたら]いて 川[かわ]の 周[まわ]りが きれいになった とき、とても 気持[きも]ちが よかった。一人[ひとり]では 難[むずか]しい ことでも、みんなで 力[ちから]を 合[あ]わせれば できる【3】と 感[かん]じた。来月[らいげつ]も ぜひ 参加[さんか]しようと【4】。',
   ],
   fullTranslation:{
    id:'Hari Minggu bulan lalu, untuk pertama kalinya saya ikut acara bersih-bersih sungai di kota tempat tinggal saya. Berkumpul jam delapan pagi memang agak kepagian dan mengantuk, namun sesampainya di lokasi, lebih dari 50 orang dari anak-anak hingga lansia sudah berkumpul. Selagi memungut sampah bersama, saya menjadi akrab dengan nenek yang bekerja di sebelah saya dan diberi tahu toko roti enak di lingkungan sekitar. Setelah bekerja sekitar dua jam hingga tepi sungai menjadi bersih, perasaan saya sangat lega. Saya merasa hal yang sulit dilakukan sendirian pun ternyata bisa dilakukan jika bekerja sama. Saya berniat ikut lagi bulan depan.',
    en:'Last month on Sunday, I joined my town’s river-cleanup event for the first time. Gathering at 8 AM was early and sleepy, yet over 50 people from kids to seniors were already there. While picking up trash together, I befriended an elderly neighbor who recommended a great local bakery. After two hours of work, seeing the riverbank spotless felt wonderful. I felt that even tasks hard alone become possible when everyone works together. I decided I will definitely join again next month.',
   },
  },
 ],
 readingPassages:[
  {
   id:'N4-F03-RD1',
   kind:'short',
   title:'お知らせ：駐輪場[ちゅうりんじょう]の 利用[りよう]ルール変更[へんこう]',
   documentLabel:'掲示',
   blocks:[
    {
     type:'paragraph',
     sentences:[
      {id:'s1',ja:'駅[えき]の 北口[きたぐち]駐輪場[ちゅうりんじょう]は、来月[らいげつ]から 二時間[にじかん]まで 無料[むりょう]で とめられるようになります。',translation:{id:'Tempat parkir sepeda pintu utara stasiun mulai bulan depan dapat digunakan gratis hingga 2 jam.',en:'Starting next month, the North Exit bike parking will be free for up to 2 hours.'}},
      {id:'s2',ja:'二時間[にじかん]を 過[す]ぎると、一日[いちにち]百円[ひゃくえん]が かかりますので、長[なが]く とめる 方[かた]は 機械[きかい]で 精算[せいさん]してください。',translation:{id:'Jika melebihi 2 jam akan dikenakan 100 yen per hari, jadi bagi yang parkir lama harap membayar di mesin.',en:'Parking past 2 hours costs 100 yen per day; long-term users should pay at the machine.'}},
     ],
    },
   ],
   glossary:[{term:'精算',reading:'せいさん',meaning:{id:'pembayaran / pelunasan tarif',en:'fare settlement'}}],
   fullTranslation:{
    id:'Pengumuman Parkir Sepeda Pintu Utara: Mulai bulan depan gratis hingga 2 jam. Lewat 2 jam dikenakan 100 yen/hari dan dibayar di mesin.',
    en:'North Exit Bike Parking Notice: Free for up to 2 hours starting next month. Beyond 2 hours costs 100 yen/day via the payment machine.',
   },
  },
  {
   id:'N4-F03-RD2',
   kind:'short',
   title:'メール：会議[かいぎ]の 時間[じかん]変更[へんこう]について',
   documentLabel:'メール',
   header:{to:'営業部[えいぎょうぶ]の みなさま',from:'森[もり]',subject:'金曜日[きんようび]の 会議[かいぎ]について'},
   blocks:[
    {
     type:'paragraph',
     sentences:[
      {id:'s1',ja:'お疲[つか]れさまです。今週[こんしゅう]の 金曜日[きんようび]に 予定[よてい]していた 会議[かいぎ]ですが、部長[ぶちょう]が 急[きゅう]に 出張[しゅっちょう]することになりました。',translation:{id:'Terima kasih kerja kerasnya. Terkait rapat yang dijadwalkan hari Jumat minggu ini, kepala bagian mendadak harus dinas luar kota.',en:'Good work everyone. Regarding this Friday’s scheduled meeting, our department head suddenly has to go on a business trip.'}},
      {id:'s2',ja:'そのため、時間[じかん]を 午後[ごご]二時[にじ]から 午前[ごぜん]十時[じゅうじ]に 変更[へんこう]いたします。',translation:{id:'Oleh karena itu, waktunya kami ubah dari pukul 14:00 menjadi pukul 10:00 pagi.',en:'Therefore, we are changing the time from 2:00 PM to 10:00 AM.'}},
      {id:'s3',ja:'場所[ばしょ]は 同[おな]じ 三階[さんがい]の 会議室[かいぎしつ]です。資料[しりょう]は 当日[とうじつ] お配[くば]りしますので、準備[じゅんび]は 必要[ひつよう]ありません。',translation:{id:'Tempatnya tetap ruang rapat lantai 3. Materi akan dibagikan pada hari-H sehingga tidak perlu menyiapkan sendiri.',en:'The venue remains the 3rd-floor conference room. Handouts will be distributed on the day, so no preparation is needed.'}},
     ],
    },
   ],
   glossary:[{term:'出張',reading:'しゅっちょう',meaning:{id:'perjalanan dinas',en:'business trip'}}],
   fullTranslation:{
    id:'Kepada Tim Penjualan (dari Mori): Karena kepala bagian mendadak dinas, rapat Jumat diubah dari pukul 14:00 menjadi pukul 10:00 pagi. Ruang tetap lantai 3 dan materi dibagikan pada hari-H.',
    en:'To Sales Dept (from Mori): Due to the department head’s sudden business trip, Friday’s meeting moves from 2:00 PM to 10:00 AM. Same 3rd-floor room; handouts provided on the day.',
   },
  },
  {
   id:'N4-F03-RD3',
   kind:'short',
   title:'案内[あんない]：カフェ「木[こ]もれび」の 朝[あさ]サービス',
   documentLabel:'店舗案内',
   blocks:[
    {
     type:'paragraph',
     sentences:[
      {id:'s1',ja:'午前[ごぜん]七時[しちじ]から 十時[じゅうじ]までに コーヒーを 注文[ちゅうもん]された お客[きゃく]さまには、焼[や]きたての トーストを 一枚[いちまい] 無料[むりょう]で お付[つ]けします。',translation:{id:'Bagi pelanggan yang memesan kopi antara pukul 07:00 hingga 10:00 pagi, kami berikan satu lembar roti panggang hangat gratis.',en:'Customers ordering coffee between 7:00 and 10:00 AM receive one slice of freshly baked toast free of charge.'}},
      {id:'s2',ja:'なお、お持[も]ち帰[かえ]りの 場合[ばあい]は トーストが 付[つ]きませんので ご注意[ちゅうい]ください。',translation:{id:'Harap diperhatikan bahwa untuk pesanan dibawa pulang (takeout), roti panggang tidak termasuk.',en:'Please note that takeout orders do not include the complimentary toast.'}},
     ],
    },
   ],
   glossary:[{term:'持ち帰り',reading:'もちかえり',meaning:{id:'dibawa pulang / takeout',en:'takeout'}}],
   fullTranslation:{
    id:'Kafe Komorebi: Pesan kopi pukul 07:00–10:00 pagi gratis 1 lembar roti panggang hangat (khusus makan di tempat; tidak berlaku untuk takeout).',
    en:'Cafe Komorebi: Order coffee 7:00–10:00 AM and get one free fresh toast (dine-in only; not included with takeout).',
   },
  },
  {
   id:'N4-F03-RD4',
   kind:'medium',
   title:'雑誌[ざっし]記事[きじ]：夜[よる]に 開[あ]く パン屋[や]さん',
   documentLabel:'雑誌記事',
   header:{date:'11月号[がつごう]・まちの 話題[わだい]'},
   blocks:[
    {
     type:'paragraph',
     sentences:[
      {id:'s1',ja:'普通[ふつう]、パン屋[や]さんといえば 朝[あさ] 早[はや]くから 開[あ]いている イメージが あるだろう。',translation:{id:'Biasanya, kalau menyebut toko roti, kesannya pasti buka sejak pagi buta.',en:'Normally, bakeries bring to mind shops opening early in the morning.'}},
      {id:'s2',ja:'しかし、さくら駅[えき]の 近[ちか]くに、夕方[ゆうがた]六時[ろくじ]から 夜[よる]十一時[じゅういちじ]までしか 営業[えいぎょう]しない 珍[めずら]しい パン屋[や]さんが ある。',translation:{id:'Namun dekat Stasiun Sakura, ada toko roti unik yang hanya buka dari pukul 18:00 sore hingga 23:00 malam.',en:'Yet near Sakura Station, there is an unusual bakery open only from 6:00 PM to 11:00 PM.'}},
     ],
    },
    {
     type:'paragraph',
     sentences:[
      {id:'s3',ja:'店主[てんしゅ]の 中村[なかむら]さんは「仕事[しごと]で 帰[かえ]りが 遅[おそ]くなる 人[ひと]にも、焼[や]きたての おいしい パンを 買[か]ってほしい」と 話[はな]す。',translation:{id:'Pemilik toko, Pak Nakamura, mengatakan ingin orang-orang yang pulang kerja larut malam pun bisa membeli roti panggang hangat yang lezat.',en:'Owner Nakamura says he wants people returning late from work to enjoy freshly baked bread too.'}},
      {id:'s4',ja:'夜[よる]に 売[う]れるのは 翌朝[よくあさ]の 朝[あさ]ごはん用[よう]の 食[しょく]パンや、軽[かる]い 夕食[ゆうしょく]に なる 野菜[やさい]の サンドイッチが 多[おお]いそうだ。',translation:{id:'Kabarnya yang paling laku malam hari adalah roti tawar untuk sarapan esok pagi dan roti lapis sayur untuk makan malam ringan.',en:'Top evening sellers are reportedly loaf bread for the next morning’s breakfast and vegetable sandwiches for a light dinner.'}},
     ],
    },
    {
     type:'paragraph',
     sentences:[
      {id:'s5',ja:'毎晩[まいばん] 駅[えき]から 帰[かえ]る 途中[とちゅう]に 寄[よ]る 会社員[かいしゃいん]は「店[みせ]の 明[あ]かりと いい 香[かお]りを 感[かん]じると、一日[いちにち]の 疲[つか]れが とれる」と 笑顔[えがお]で 語[かた]った。',translation:{id:'Seorang karyawan yang mampir setiap malam sepulang dari stasiun berkata sambil tersenyum, "Melihat lampu toko dan mencium aroma sedapnya langsung menghilangkan lelah seharian."',en:'An office worker who stops by nightly on the way home smiled and said, “Seeing the shop’s warm lights and smelling the fresh bread washes away the day’s fatigue.”'}},
     ],
    },
   ],
   glossary:[
    {term:'翌朝',reading:'よくあさ',meaning:{id:'keesokan paginya',en:'the next morning'}},
    {term:'香り',reading:'かおり',meaning:{id:'aroma / wangi',en:'aroma / scent'}},
   ],
   fullTranslation:{
    id:'Artikel Majalah: Dekat Stasiun Sakura ada toko roti unik yang hanya buka pukul 18:00–23:00. Pemiliknya, Pak Nakamura, ingin pekerja yang pulang malam tetap bisa membeli roti hangat. Yang laris adalah roti tawar untuk sarapan esok hari dan sandwich sayur untuk makan malam ringan. Karyawan pelanggan tetap merasa cahaya toko dan aromanya menghilangkan lelah seharian.',
    en:'Magazine Article: Near Sakura Station, a unique bakery operates solely from 6:00 to 11:00 PM so late-working commuters can buy fresh bread. Popular items are loaf bread for the next morning and veggie sandwiches for a light dinner. Regular commuters say the warm lights and aroma melt away the day’s tiredness.',
   },
  },
  {
   id:'N4-F03-RD5',
   kind:'info',
   title:'市民[しみん]プール・水泳[すいえい]教室[きょうしつ]の ご案内[あんない]',
   documentLabel:'教室案内',
   blocks:[
    {
     type:'table',
     headers:['コース','対象[たいしょう]','曜日[ようび]・時間[じかん]','参加費[さんかひ]（月[つき]4回[かい]）'],
     rows:[
      {id:'r1',cells:['初級[しょきゅう]コース','25m 泳[およ]げない 人[ひと]','火曜[かよう] 10:00〜11:00','3,200円[えん]'],translation:{id:'Kelas Dasar: belum bisa berenang 25m · Selasa 10:00–11:00 · 3.200 yen',en:'Beginner Course: cannot swim 25m · Tue 10:00–11:00 · 3,200 yen'}},
      {id:'r2',cells:['中級[ちゅうきゅう]コース','25m 以上[いじょう] 泳[およ]げる 人[ひと]','木曜[もくよう] 19:00〜20:00','3,600円[えん]'],translation:{id:'Kelas Menengah: bisa berenang 25m ke atas · Kamis 19:00–20:00 · 3.600 yen',en:'Intermediate Course: can swim 25m+ · Thu 19:00–20:00 · 3,600 yen'}},
      {id:'r3',cells:['水中[すいちゅう]ウォーキング','年齢[ねんれい]・経験[けいけん] 問[と]わず','土曜[どよう] 10:30〜11:30','2,800円[えん]'],translation:{id:'Jalan Air: bebas usia & pengalaman · Sabtu 10:30–11:30 · 2.800 yen',en:'Aqua Walking: any age & experience · Sat 10:30–11:30 · 2,800 yen'}},
     ],
    },
    {
     type:'bullet-list',
     sentences:[
      {id:'n1',ja:'市内[しない]に 住[す]んでいる 方[かた] 以外[いがい]は、どの コースも 参加費[さんかひ]が プラス 500円[えん]に なります。',translation:{id:'Bagi peserta yang tinggal di luar kota, biaya tiap kursus ditambah 500 yen.',en:'Non-residents pay an additional 500 yen for any course.'}},
      {id:'n2',ja:'水着[みずぎ]と 帽子[ぼうし]は 各自[かくじ] 持[も]って きて ください（帽子[ぼうし]のみ 受付[うけつけ]で 200円[えん]で 借[か]りられます）。',translation:{id:'Baju renang dan topi renang harap bawa sendiri (hanya topi yang bisa disewa di resepsionis seharga 200 yen).',en:'Bring your own swimsuit and cap (only caps can be rented at reception for 200 yen).'}},
     ],
    },
   ],
   glossary:[{term:'問わず',reading:'とわず',meaning:{id:'tanpa memandang / bebas',en:'regardless of'}}],
   fullTranslation:{
    id:'Kursus Renang Kolam Renang Kota: Dasar (belum bisa 25m, Selasa 10:00–11:00, 3.200 yen), Menengah (bisa 25m+, Kamis 19:00–20:00, 3.600 yen), Jalan Air (semua usia/pengalaman, Sabtu 10:30–11:30, 2.800 yen). Non-warga kota +500 yen. Baju renang & topi bawa sendiri (hanya topi bisa sewa 200 yen).',
    en:'City Pool Swim Classes: Beginner (cannot swim 25m, Tue 10–11 AM, 3,200 yen), Intermediate (25m+, Thu 7–8 PM, 3,600 yen), Aqua Walking (any age/level, Sat 10:30–11:30 AM, 2,800 yen). Non-residents +500 yen. Bring own swimsuit & cap (only caps rent for 200 yen).',
   },
  },
 ],
 questions:[
  // ===== SECTION 1: MOJI & GOI (28 Q: 7 Kanji Reading + 5 Orthography + 8 Context + 4 Paraphrase + 4 Word Usage) =====
  {id:'N4F3-S1-Q01',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'この図書館は静かで勉強しやすいです。',underlinedTarget:'図書館',options:[{id:'a',text:'としょかん'},{id:'b',text:'としょうかん'},{id:'c',text:'ずしょかん'},{id:'d',text:'とうしょかん'}],answerId:'a',explanation:{id:'図書館 (perpustakaan) dibaca としょかん (tanpa bunyi panjang pada しょ).',en:'図書館 (library) is read としょかん.'}},
  {id:'N4F3-S1-Q02',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'料理の味を少し確かめました。',underlinedTarget:'味',options:[{id:'a',text:'あじ'},{id:'b',text:'におい'},{id:'c',text:'いろ'},{id:'d',text:'かたち'}],answerId:'a',explanation:{id:'味 (rasa) dibaca あじ.',en:'味 (taste/flavor) is read あじ.'}},
  {id:'N4F3-S1-Q03',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'日曜日は家族で動物園へ行きました。',underlinedTarget:'動物園',options:[{id:'a',text:'どうぶつえん'},{id:'b',text:'どぶつえん'},{id:'c',text:'とうぶつえん'},{id:'d',text:'どうぶつおん'}],answerId:'a',explanation:{id:'動物園 (kebun binatang) dibaca どうぶつえん.',en:'動物園 (zoo) is read どうぶつえん.'}},
  {id:'N4F3-S1-Q04',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'重い荷物を運ぶのを手伝ってください。',underlinedTarget:'重い',options:[{id:'a',text:'かるい'},{id:'b',text:'おもい'},{id:'c',text:'はやい'},{id:'d',text:'つよい'}],answerId:'b',explanation:{id:'重い (berat) dibaca おもい.',en:'重い (heavy) is read おもい.'}},
  {id:'N4F3-S1-Q05',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'交差点の近くに大きな病院があります。',underlinedTarget:'交差点',options:[{id:'a',text:'こうさてん'},{id:'b',text:'こさてん'},{id:'c',text:'こうざてん'},{id:'d',text:'こうしゃてん'}],answerId:'a',explanation:{id:'交差点 (persimpangan jalan) dibaca こうさてん.',en:'交差点 (intersection) is read こうさてん.'}},
  {id:'N4F3-S1-Q06',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'この町は夏になると祭りでにぎやかです。',underlinedTarget:'祭り',options:[{id:'a',text:'くすり'},{id:'b',text:'おわり'},{id:'c',text:'まつり'},{id:'d',text:'かざり'}],answerId:'c',explanation:{id:'祭り (festival) dibaca まつり.',en:'祭り (festival) is read まつり.'}},
  {id:'N4F3-S1-Q07',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'会議の資料を全員に配りました。',underlinedTarget:'配りました',options:[{id:'a',text:'おくりました'},{id:'b',text:'とりました'},{id:'c',text:'やりました'},{id:'d',text:'くばりました'}],answerId:'d',explanation:{id:'配る (membagikan) dibaca くばる → くばりました.',en:'配りました (distributed) is read くばりました.'}},

  {id:'N4F3-S1-Q08',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'日本のれきしを勉強しています。',underlinedTarget:'れきし',options:[{id:'a',text:'歴氏'},{id:'b',text:'歴史'},{id:'c',text:'暦史'},{id:'d',text:'歴使'}],answerId:'b',explanation:{id:'れきし (sejarah) ditulis 歴史.',en:'れきし (history) is written 歴史.'}},
  {id:'N4F3-S1-Q09',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'新しいきょうしつは三階にあります。',underlinedTarget:'きょうしつ',options:[{id:'a',text:'教屋'},{id:'b',text:'校室'},{id:'c',text:'教室'},{id:'d',text:'共室'}],answerId:'c',explanation:{id:'きょうしつ (ruang kelas) ditulis 教室.',en:'きょうしつ (classroom) is written 教室.'}},
  {id:'N4F3-S1-Q10',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'しゅみは写真を撮ることです。',underlinedTarget:'しゅみ',options:[{id:'a',text:'趣見'},{id:'b',text:'主味'},{id:'c',text:'種味'},{id:'d',text:'趣味'}],answerId:'d',explanation:{id:'しゅみ (hobi) ditulis 趣味.',en:'しゅみ (hobby) is written 趣味.'}},
  {id:'N4F3-S1-Q11',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'あしたの天気はくもりの予定です。',underlinedTarget:'くもり',options:[{id:'a',text:'曇り'},{id:'b',text:'雲り'},{id:'c',text:'雪り'},{id:'d',text:'電り'}],answerId:'a',explanation:{id:'くもり (mendung/berawan) ditulis 曇り (雲 adalah awan くも).',en:'くもり (cloudy weather) is written 曇り.'}},
  {id:'N4F3-S1-Q12',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'この橋をわたるとすぐ駅です。',underlinedTarget:'わたる',options:[{id:'a',text:'通る'},{id:'b',text:'渡る'},{id:'c',text:'回る'},{id:'d',text:'登る'}],answerId:'b',explanation:{id:'わたる (menyeberangi jembatan/jalan) ditulis 渡る.',en:'わたる (to cross a bridge/road) is written 渡る.'}},

  {id:'N4F3-S1-Q13',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'このかばんはポケットがたくさんあって、とても（　　）です。',options:[{id:'a',text:'不便[ふべん]'},{id:'b',text:'危険[きけん]'},{id:'c',text:'便利[べんり]'},{id:'d',text:'無理[むり]'}],answerId:'c',explanation:{id:'Tas dengan banyak saku terasa praktis (便利).',en:'A bag with many pockets is convenient (便利).'}},
  {id:'N4F3-S1-Q14',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'台風[たいふう]が近[ちか]づいているので、窓[まど]を（　　）閉[し]めておきました。',options:[{id:'a',text:'ゆっくり'},{id:'b',text:'うっかり'},{id:'c',text:'すっきり'},{id:'d',text:'しっかり'}],answerId:'d',explanation:{id:'しっかり閉める berarti menutup dengan rapat/erat menghadapi topan.',en:'しっかり閉める means closing tightly/firmly.'}},
  {id:'N4F3-S1-Q15',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'大切[たいせつ]な書類[しょるい]なので、名前[なまえ]に間違[まちが]いがないか（　　）ください。',options:[{id:'a',text:'確認[かくにん]して'},{id:'b',text:'相談[そうだん]して'},{id:'c',text:'案内[あんない]して'},{id:'d',text:'説明[せつめい]して'}],answerId:'a',explanation:{id:'確認する berarti memeriksa/memastikan apakah ada kesalahan nama.',en:'確認する means to check/verify for errors.'}},
  {id:'N4F3-S1-Q16',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'駅[えき]の前[まえ]に新[あたら]しい店[みせ]ができて、前[まえ]より（　　）なりました。',options:[{id:'a',text:'さびしく'},{id:'b',text:'にぎやかに'},{id:'c',text:'すずしく'},{id:'d',text:'うるさく'}],answerId:'b',explanation:{id:'にぎやかになる berarti menjadi semakin ramai dan hidup.',en:'にぎやかになる means becoming lively and bustling.'}},
  {id:'N4F3-S1-Q17',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'この部屋[へや]は日[ひ]がよく当[あ]たるので、冬[ふゆ]でも（　　）です。',options:[{id:'a',text:'冷[つめ]たい'},{id:'b',text:'暗[くら]い'},{id:'c',text:'暖[あたた]かい'},{id:'d',text:'涼[すず]しい'}],answerId:'c',explanation:{id:'Kamar yang terkena banyak sinar matahari tetap hangat (暖かい) di musim dingin.',en:'A sunny room stays warm (暖かい) even in winter.'}},
  {id:'N4F3-S1-Q18',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'道[みち]に迷[まよ]ったとき、近[ちか]くの店員[てんいん]が（　　）教[おし]えてくれました。',options:[{id:'a',text:'厳[きび]しく'},{id:'b',text:'急[いそ]いで'},{id:'c',text:'勝手[かって]に'},{id:'d',text:'親切[しんせつ]に'}],answerId:'d',explanation:{id:'親切に教えてくれました berarti memberitahu arah dengan ramah/baik hati.',en:'親切に means kindly/helpfully.'}},
  {id:'N4F3-S1-Q19',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'留学[りゅうがく]の（　　）は、将来[しょうらい]にきっと役[やく]に立[た]つと思[おも]います。',options:[{id:'a',text:'経験[けいけん]'},{id:'b',text:'意見[いけん]'},{id:'c',text:'気分[きぶん]'},{id:'d',text:'都合[つごう]'}],answerId:'a',explanation:{id:'留学の経験 berarti pengalaman belajar di luar negeri.',en:'留学の経験 means study-abroad experience.'}},
  {id:'N4F3-S1-Q20',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'電車[でんしゃ]が（　　）いたので、十分[じゅっぷん]遅[おく]れて着[つ]きました。',options:[{id:'a',text:'空[す]いて'},{id:'b',text:'遅[おく]れて'},{id:'c',text:'進[すす]んで'},{id:'d',text:'晴[は]れて'}],answerId:'b',explanation:{id:'電車が遅れる berarti kereta terlambat.',en:'電車が遅れる means the train is delayed.'}},

  {id:'N4F3-S1-Q21',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'この問題[もんだい]は、だれにでも簡単[かんたん]に解[と]けます。',underlinedTarget:'簡単[かんたん]に',options:[
   {id:'a',text:'この問題[もんだい]は、だれにも解[と]けません。'},
   {id:'b',text:'この問題[もんだい]は、解[と]くのに長[なが]い時間[じかん]がかかります。'},
   {id:'c',text:'この問題[もんだい]は、だれでもすぐ楽[らく]に解[と]けます。'},
   {id:'d',text:'この問題[もんだい]は、先生[せんせい]にしか解[と]けません。'},
  ],answerId:'c',explanation:{id:'簡単に解ける (dapat dipecahkan dengan mudah) bermakna sama dengan 楽に解ける.',en:'簡単に解ける (easily solved) matches 楽に解ける.'}},
  {id:'N4F3-S1-Q22',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'きのう買[か]ったコップをうっかり落[お]として壊[こわ]してしまいました。',underlinedTarget:'うっかり',options:[
   {id:'a',text:'きのう買[か]ったコップをわざと落[お]として壊[こわ]しました。'},
   {id:'b',text:'きのう買[か]ったコップを大切[たいせつ]にしまっておきました。'},
   {id:'c',text:'きのう買[か]ったコップを友達[ともだち]にあげてしまいました。'},
   {id:'d',text:'きのう買[か]ったコップを気[き]がつかずに落[お]として壊[こわ]してしまいました。'},
  ],answerId:'d',explanation:{id:'うっかり berarti tidak sengaja/lengah (気がつかずに).',en:'うっかり (carelessly/accidentally) matches 気がつかずに.'}},
  {id:'N4F3-S1-Q23',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'田中[たなか]さんは毎日[まいにち]欠[か]かさずジョギングをしています。',underlinedTarget:'欠[か]かさず',options:[
   {id:'a',text:'田中[たなか]さんは一日[いちにち]も休[やす]まずにジョギングをしています。'},
   {id:'b',text:'田中[たなか]さんは天気[てんき]がいい日[ひ]だけジョギングをしています。'},
   {id:'c',text:'田中[たなか]さんはもうジョギングをやめてしまいました。'},
   {id:'d',text:'田中[たなか]さんは週[しゅう]に一回[いっかい]ジョギングをしています。'},
  ],answerId:'a',explanation:{id:'毎日欠かさず berarti rutin tanpa absen satu hari pun (一日も休まずに).',en:'毎日欠かさず (without fail every day) matches 一日も休まずに.'}},
  {id:'N4F3-S1-Q24',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'会議[かいぎ]の資料[しりょう]は、さっき机[つくえ]の上[うえ]に置[お]いておきました。',underlinedTarget:'さっき',options:[
   {id:'a',text:'会議[かいぎ]の資料[しりょう]は、来週[らいしゅう]机[つくえ]の上[うえ]に置[お]きます。'},
   {id:'b',text:'会議[かいぎ]の資料[しりょう]は、少[すこ]し前[まえ]に机[つくえ]の上[うえ]に置[お]いておきました。'},
   {id:'c',text:'会議[かいぎ]の資料[しりょう]は、去年[きょねん]机[つくえ]の上[うえ]に置[お]きました。'},
   {id:'d',text:'会議[かいぎ]の資料[しりょう]は、まだ机[つくえ]の上[うえ]に置[お]いていません。'},
  ],answerId:'b',explanation:{id:'さっき berarti baru saja / beberapa saat lalu (少し前に).',en:'さっき (just a moment ago) matches 少し前に.'}},

  {id:'N4F3-S1-Q25',sectionIndex:0,kind:'mcq',subSkill:'word-usage',mondaiLabel:MONDAI_LABELS.wordUsage,prompt:'つぎの言葉[ことば]の使[つか]い方[かた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。',underlinedTarget:'せっかく',options:[
   {id:'a',text:'この道[みち]はせっかく右[みぎ]に曲[ま]がっています。'},
   {id:'b',text:'机[つくえ]の上[うえ]にせっかくえんぴつが二本[にほん]あります。'},
   {id:'c',text:'せっかく作[つく]ってくれたので、全部[ぜんぶ]おいしくいただきました。'},
   {id:'d',text:'あしたはせっかく月曜日[げつようび]です。'},
  ],answerId:'c',explanation:{id:'せっかく menghargai usaha orang lain ("mumpung sudah susah payah dibuatkan, saya makan semuanya dengan lahap").',en:'せっかく appreciates someone’s effort (“since you went to the trouble of making it, I ate it all”).'}},
  {id:'N4F3-S1-Q26',sectionIndex:0,kind:'mcq',subSkill:'word-usage',mondaiLabel:MONDAI_LABELS.wordUsage,prompt:'つぎの言葉[ことば]の使[つか]い方[かた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。',underlinedTarget:'相談[そうだん]',options:[
   {id:'a',text:'あしたの天気[てんき]を傘[かさ]に相談[そうだん]しました。'},
   {id:'b',text:'スーパーで安[やす]い野菜[やさい]を相談[そうだん]しました。'},
   {id:'c',text:'この部屋[へや]はとても相談[そうだん]で広[ひろ]いです。'},
   {id:'d',text:'将来[しょうらい]の仕事[しごと]について、先生[せんせい]に相談[そうだん]しました。'},
  ],answerId:'d',explanation:{id:'相談する berarti berkonsultasi/berdiskusi dengan seseorang mengenai keputusan atau masalah.',en:'相談する means consulting someone about a matter or decision.'}},
  {id:'N4F3-S1-Q27',sectionIndex:0,kind:'mcq',subSkill:'word-usage',mondaiLabel:MONDAI_LABELS.wordUsage,prompt:'つぎの言葉[ことば]の使[つか]い方[かた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。',underlinedTarget:'ほとんど',options:[
   {id:'a',text:'日本[にほん]へ来[き]たばかりなので、漢字[かんじ]はまだほとんど読[よ]めません。'},
   {id:'b',text:'ほとんど九時[くじ]きっかりに電車[でんしゃ]が出[で]ました。'},
   {id:'c',text:'きのう駅[えき]でほとんどりんごを買[か]いました。'},
   {id:'d',text:'この犬[いぬ]はほとんど白[しろ]くて小[ちい]さい名前[なまえ]です。'},
  ],answerId:'a',explanation:{id:'ほとんど＋negatif berarti "hampir tidak ..." (漢字はまだほとんど読めません).',en:'ほとんど + negative means “hardly / almost not at all.”'}},
  {id:'N4F3-S1-Q28',sectionIndex:0,kind:'mcq',subSkill:'word-usage',mondaiLabel:MONDAI_LABELS.wordUsage,prompt:'つぎの言葉[ことば]の使[つか]い方[かた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。',underlinedTarget:'片付[かたづ]ける',options:[
   {id:'a',text:'毎日[まいにち]朝[あさ]六時[ろくじ]にベッドから片付[かたづ]けます。'},
   {id:'b',text:'お客[きゃく]さんが来[く]る前[まえ]に、部屋[へや]をきれいに片付[かたづ]けました。'},
   {id:'c',text:'おいしいケーキを一口[ひとくち]で片付[かたづ]けました。'},
   {id:'d',text:'友達[ともだち]にメールで天気[てんき]を片付[かたづ]けました。'},
  ],answerId:'b',explanation:{id:'片付ける berarti membereskan/merapikan ruangan atau barang (部屋をきれいに片付けました).',en:'片付ける means tidying up / putting things away.'}},

  // ===== SECTION 2: BUNPOU & DOKKAI (29 Q: 13 + 4 + 4 + 3 + 3 + 2) =====
  {id:'N4F3-S2-Q01',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G080',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'あのレストランの前[まえ]に長[なが]い列[れつ]ができていますよ。とてもおいし（　　）ですね。',options:[{id:'a',text:'よう'},{id:'b',text:'らしい'},{id:'c',text:'そう'},{id:'d',text:'はず'}],answerId:'c',explanation:{id:'Kesan visual langsung (kelihatannya enak) memakai bentuk stem + そうです (おいしそうです).',en:'Direct appearance (“looks delicious”) uses stem + そうです.'}},
  {id:'N4F3-S2-Q02',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G084',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'日本[にほん]の習慣[しゅうかん]にだんだん慣[な]れて（　　）。',options:[{id:'a',text:'おきました'},{id:'b',text:'ありました'},{id:'c',text:'いきました'},{id:'d',text:'きました'}],answerId:'d',explanation:{id:'Vてきました menyatakan perubahan bertahap dari masa lalu hingga sekarang ("mulai terbiasa").',en:'Vてきました expresses gradual change up to the present.'}},
  {id:'N4F3-S2-Q03',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G099',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'お客[きゃく]さんが来[く]る前[まえ]に、冷[つめ]たいお茶[ちゃ]を用意[ようい]して（　　）。',options:[{id:'a',text:'おきます'},{id:'b',text:'しまいます'},{id:'c',text:'みます'},{id:'d',text:'きます'}],answerId:'a',explanation:{id:'Vておきます menyatakan persiapan terlebih dahulu sebelum tamu datang.',en:'Vておきます expresses advance preparation.'}},
  {id:'N4F3-S2-Q04',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G076',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'この漢字[かんじ]は画数[かくすう]が多[おお]くて、とても覚[おぼ]え（　　）です。',options:[{id:'a',text:'やすい'},{id:'b',text:'にくい'},{id:'c',text:'ほしい'},{id:'d',text:'すぎる'}],answerId:'b',explanation:{id:'Vます-stem + にくい berarti sulit dilakukan (覚えにくい = sulit dihafal).',en:'V-stem + にくい means “hard to memorize.”'}},
  {id:'N4F3-S2-Q05',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G104',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'駅[えき]の近[ちか]くに新[あたら]しいビルが建[た]て（　　）そうです。',options:[{id:'a',text:'させる'},{id:'b',text:'ている'},{id:'c',text:'られる'},{id:'d',text:'ておく'}],answerId:'c',explanation:{id:'Bentuk pasif 建てられる ("akan dibangun") + そうです (kabarnya).',en:'Passive 建てられる means “will be built.”'}},
  {id:'N4F3-S2-Q06',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G111',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'あした天気[てんき]が（　　）、みんなで海[うみ]へ行[い]きましょう。',options:[{id:'a',text:'よくて'},{id:'b',text:'よいと'},{id:'c',text:'よいのに'},{id:'d',text:'よければ'}],answerId:'d',explanation:{id:'Bentuk syarat adjektiva いい → よければ ("jika besok cuacanya bagus").',en:'Conditional of いい is よければ (“if the weather is good”).'}},
  {id:'N4F3-S2-Q07',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G113',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'薬[くすり]を飲[の]んだ（　　）、まだ熱[ねつ]が下[さ]がりません。',options:[{id:'a',text:'のに'},{id:'b',text:'ので'},{id:'c',text:'から'},{id:'d',text:'ため'}],answerId:'a',explanation:{id:'〜のに menyatakan hasil yang berlawanan dengan harapan ("padahal sudah minum obat, demam belum turun").',en:'〜のに expresses an unexpected contrast (“even though I took medicine…”).'}},
  {id:'N4F3-S2-Q08',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G093',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'日本語[にほんご]が上手[じょうず]になる（　　）、毎日[まいにち]日記[にっき]を書[か]いています。',options:[{id:'a',text:'ままに'},{id:'b',text:'ように'},{id:'c',text:'ばかり'},{id:'d',text:'はずで'}],answerId:'b',explanation:{id:'Tujuan non-volisional (menjadi mahir: 上手になる) memakai 〜ように.',en:'Non-volitional goal (“so that I become good at Japanese”) uses 〜ように.'}},
  {id:'N4F3-S2-Q09',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G129',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'先生[せんせい]、このレポートを明日[あした]までにお届[とど]け（　　）。',options:[{id:'a',text:'になります'},{id:'b',text:'くださいます'},{id:'c',text:'いたします'},{id:'d',text:'いらっしゃいます'}],answerId:'c',explanation:{id:'Pola kenjōgo merendah untuk tindakan sendiri kepada guru: お + Vます-stem + いたします (お届けいたします).',en:'Humble pattern for one’s own action: お＋stem＋いたします.'}},
  {id:'N4F3-S2-Q10',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G090',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'この映画[えいが]は先週[せんしゅう]見[み]た（　　）なので、内容[ないよう]をよく覚[おぼ]えています。',options:[{id:'a',text:'ところ'},{id:'b',text:'はず'},{id:'c',text:'まま'},{id:'d',text:'ばかり'}],answerId:'d',explanation:{id:'Vたばかり menyatakan peristiwa yang baru saja terjadi menurut rasa pembicara (meski minggu lalu).',en:'Vたばかり expresses something that feels very recent (even last week).'}},
  {id:'N4F3-S2-Q11',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G078',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'昨夜[さくや]はコーヒーを飲[の]み（　　）、なかなか眠[ねむ]れませんでした。',options:[{id:'a',text:'すぎて'},{id:'b',text:'ながら'},{id:'c',text:'やすくて'},{id:'d',text:'はじめて'}],answerId:'a',explanation:{id:'Vます-stem + すぎて berarti terlalu banyak melakukan sesuatu ("terlalu banyak minum kopi").',en:'V-stem + すぎて means doing something excessively.'}},
  {id:'N4F3-S2-Q12',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G122',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'この図書館[としょかん]では、本[ほん]を二週間[にしゅうかん]（　　）ことができます。',options:[{id:'a',text:'貸[か]す'},{id:'b',text:'借[か]りる'},{id:'c',text:'借[か]りた'},{id:'d',text:'借[か]りて'}],answerId:'b',explanation:{id:'Bentuk kamus + ことができる berarti "dapat (meminjam buku selama 2 minggu)".',en:'Dictionary form + ことができる expresses permission/ability (“can borrow”).'}},
  {id:'N4F3-S2-Q13',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G107',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'来月[らいげつ]から新[あたら]しい部署[ぶしょ]で働[はたら]く（　　）なりました。',options:[{id:'a',text:'そうに'},{id:'b',text:'はずで'},{id:'c',text:'ことに'},{id:'d',text:'ように'}],answerId:'c',explanation:{id:'Vることになりました menyatakan keputusan organisasi/pihak luar ("ditetapkan bekerja di divisi baru").',en:'Vることになりました reports an external/organizational decision.'}},

  {id:'N4F3-S2-Q14',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G110',mondaiLabel:MONDAI_LABELS.starOrder,prompt:'★に入るものはどれですか。',starOrder:{before:'その 店[みせ]が 明日[あした]',after:'調[しら]べてみます。',starSlot:2},options:[{id:'a',text:'開[あ]いているか'},{id:'b',text:'どうか'},{id:'c',text:'インターネットで'},{id:'d',text:'今[いま]から'}],answerId:'d',correctOrder:['a','b','d','c'],explanation:{id:'Urutan: 開いているか(a) どうか(b) 今から(d★) インターネットで(c) 調べてみます ("Saya akan cek lewat internet sekarang apakah toko itu buka besok").',en:'Order: 開いているか(a) どうか(b) 今から(d★) インターネットで(c) 調べてみます.'}},
  {id:'N4F3-S2-Q15',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G093',mondaiLabel:MONDAI_LABELS.starOrder,prompt:'★に入るものはどれですか。',starOrder:{before:'後[うし]ろの 席[せき]の 人[ひと]にも',after:'話[はな]してください。',starSlot:1},options:[{id:'a',text:'よく'},{id:'b',text:'聞[き]こえるように'},{id:'c',text:'大[おお]きな'},{id:'d',text:'声[こえ]で'}],answerId:'b',correctOrder:['a','b','c','d'],explanation:{id:'Urutan: よく(a) 聞こえるように(b★) 大きな(c) 声で(d) 話してください ("Bicaralah dengan suara keras agar terdengar jelas hingga kursi belakang").',en:'Order: よく(a) 聞こえるように(b★) 大きな(c) 声で(d) 話してください.'}},
  {id:'N4F3-S2-Q16',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G124',mondaiLabel:MONDAI_LABELS.starOrder,prompt:'★に入るものはどれですか。',starOrder:{before:'急[きゅう]に 雨[あめ]が 降[ふ]ってきたので、',after:'駅[えき]まで 送[おく]ってもらいました。',starSlot:2},options:[{id:'a',text:'父[ちち]に'},{id:'b',text:'車[くるま]で'},{id:'c',text:'近[ちか]くの'},{id:'d',text:'わざわざ'}],answerId:'b',correctOrder:['a','d','b','c'],explanation:{id:'Urutan: 父に(a) わざわざ(d) 車で(b★) 近くの(c) 駅まで 送ってもらいました.',en:'Order: 父に(a) わざわざ(d) 車で(b★) 近くの(c) 駅まで 送ってもらいました.'}},
  {id:'N4F3-S2-Q17',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G102',mondaiLabel:MONDAI_LABELS.starOrder,prompt:'★に入るものはどれですか。',starOrder:{before:'京都[きょうと]へ 行[い]くなら、',after:'いいですよ。',starSlot:1},options:[{id:'a',text:'秋[あき]の'},{id:'b',text:'季節[きせつ]が'},{id:'c',text:'いちばん'},{id:'d',text:'紅葉[こうよう]の'}],answerId:'d',correctOrder:['a','d','b','c'],explanation:{id:'Urutan: 秋の(a) 紅葉の(d★) 季節が(b) いちばん(c) いいですよ ("Kalau ke Kyoto, musim dedaunan gugur di musim gugur paling indah").',en:'Order: 秋の(a) 紅葉の(d★) 季節が(b) いちばん(c) いいですよ.'}},

  {id:'N4F3-S2-Q18',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N4-F03-CLZ1',blankNumber:1,grammarObjectiveId:'G065',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【1】に入る最もよいものはどれですか。',options:[{id:'a',text:'ので'},{id:'b',text:'から'},{id:'c',text:'が'},{id:'d',text:'ため'}],answerId:'c',explanation:{id:'Kontras antara "agak kepagian dan mengantuk" dengan "ternyata sudah lebih dari 50 orang berkumpul" dihubungkan oleh が.',en:'が contrasts feeling sleepy early in the morning with finding over 50 volunteers already gathered.'}},
  {id:'N4F3-S2-Q19',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N4-F03-CLZ1',blankNumber:2,grammarObjectiveId:'G097',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【2】に入る最もよいものはどれですか。',options:[{id:'a',text:'まま'},{id:'b',text:'うちに'},{id:'c',text:'はずで'},{id:'d',text:'ばかり'}],answerId:'b',explanation:{id:'Vているうちに berarti "selagi melakukan X, tanpa sadar terjadi perubahan Y (menjadi akrab dengan nenek di sebelah)".',en:'Vているうちに expresses something naturally happening while doing an activity.'}},
  {id:'N4F3-S2-Q20',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N4-F03-CLZ1',blankNumber:3,grammarObjectiveId:'G087',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【3】に入る最もよいものはどれですか。',options:[{id:'a',text:'ものだ'},{id:'b',text:'つもりだ'},{id:'c',text:'ばかりだ'},{id:'d',text:'べきだ'}],answerId:'a',explanation:{id:'できるものだと感じた menyatakan kesadaran/kesan mendalam tentang kebenaran umum ("ternyata bisa dilakukan bersama").',en:'ものだ conveys a heartfelt realization about a general truth.'}},
  {id:'N4F3-S2-Q21',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N4-F03-CLZ1',blankNumber:4,grammarObjectiveId:'G074',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【4】に入る最もよいものはどれですか。',options:[{id:'a',text:'思[おも]われた'},{id:'b',text:'思[おも]わせた'},{id:'c',text:'思[おも]ってある'},{id:'d',text:'思[おも]っている'}],answerId:'d',explanation:{id:'Vようと思っている menyatakan niat yang sudah diputuskan pembicara ("berniat ikut lagi bulan depan").',en:'Vようと思っている expresses an ongoing intention to participate again.'}},

  {id:'N4F3-S2-Q22',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N4-F03-RD1',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'来月[らいげつ]から、北口[きたぐち]駐輪場[ちゅうりんじょう]に 一時間[いちじかん]半[はん] 自転車[じてんしゃ]を とめた 場合[ばあい]、料金[りょうきん]は いくらですか。',options:[{id:'a',text:'無料[むりょう]'},{id:'b',text:'100円[えん]'},{id:'c',text:'150円[えん]'},{id:'d',text:'200円[えん]'}],answerId:'a',evidenceSentenceIds:['s1'],explanation:{id:'Mulai bulan depan parkir hingga 2 jam gratis (二時間まで無料), jadi 1,5 jam gratis.',en:'Up to 2 hours is free starting next month, so 1.5 hours is free.'}},
  {id:'N4F3-S2-Q23',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N4-F03-RD2',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'金曜日[きんようび]の 会議[かいぎ]について、正[ただ]しいものは どれですか。',options:[{id:'a',text:'会議[かいぎ]は 来週[らいしゅう]に 延期[えんき]になった'},{id:'b',text:'開始[かいし]時間[じかん]が 午前[ごぜん]十時[じゅうじ]に 変[か]わった'},{id:'c',text:'会議室[かいぎしつ]が 二階[にかい]に 変[か]わった'},{id:'d',text:'各自[かくじ]で 資料[しりょう]を 印刷[いんさつ]して 持[も]っていく 必要[ひつよう]が ある'}],answerId:'b',evidenceSentenceIds:['s2'],explanation:{id:'Waktu rapat diubah dari pukul 14:00 menjadi pukul 10:00 pagi (午前十時に変更いたします).',en:'The meeting start time moved from 2:00 PM to 10:00 AM.'}},
  {id:'N4F3-S2-Q24',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N4-F03-RD3',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'無料[むりょう]の トーストが もらえるのは どの 場合[ばあい]ですか。',options:[{id:'a',text:'午前[ごぜん]八時[はちじ]に コーヒーを 買[か]って 家[いえ]へ 持[も]ち帰[かえ]る 場合[ばあい]'},{id:'b',text:'午前[ごぜん]十一時[じゅういちじ]に 店[みせ]の 中[なか]で コーヒーを 飲[の]む 場合[ばあい]'},{id:'c',text:'午前[ごぜん]九時[くじ]に 店[みせ]の 中[なか]で コーヒーを 注文[ちゅうもん]する 場合[ばあい]'},{id:'d',text:'夕方[ゆうがた]に ケーキと コーヒーを 注文[ちゅうもん]する 場合[ばあい]'}],answerId:'c',evidenceSentenceIds:['s1','s2'],explanation:{id:'Gratis roti panggang berlaku pukul 07:00–10:00 khusus makan di tempat (takeout tidak mendapat roti).',en:'Free toast applies 7:00–10:00 AM for dine-in orders only.'}},

  {id:'N4F3-S2-Q25',sectionIndex:1,kind:'reading',subSkill:'reading-medium',readingPassageId:'N4-F03-RD4',mondaiLabel:MONDAI_LABELS.readingMedium,prompt:'さくら駅[えき]の 近[ちか]くの パン屋[や]さんが 珍[めずら]しい 理由[りゆう]は 何[なん]ですか。',options:[{id:'a',text:'朝[あさ]五時[ごじ]から 開[あ]いているから'},{id:'b',text:'二十四時間[にじゅうよじかん] 営業[えいぎょう]しているから'},{id:'c',text:'パンを 無料[むりょう]で 配[くば]っているから'},{id:'d',text:'夕方[ゆうがた]から 夜[よる]遅[おそ]くまでしか 開[あ]いていないから'}],answerId:'d',evidenceSentenceIds:['s2'],explanation:{id:'Keunikannya adalah hanya buka dari pukul 18:00 sore hingga 23:00 malam.',en:'Its unusual trait is operating exclusively from 6:00 PM to 11:00 PM.'}},
  {id:'N4F3-S2-Q26',sectionIndex:1,kind:'reading',subSkill:'reading-medium',readingPassageId:'N4-F03-RD4',mondaiLabel:MONDAI_LABELS.readingMedium,prompt:'店主[てんしゅ]の 中村[なかむら]さんは、なぜ この 時間[じかん]に 店[みせ]を 開[あ]けていますか。',options:[{id:'a',text:'帰[かえ]りが 遅[おそ]い 人[ひと]にも 焼[や]きたての パンを 買[か]ってほしいから'},{id:'b',text:'朝[あさ] 早[はや]く 起[お]きるのが 苦手[にがて]だから'},{id:'c',text:'昼間[ひるま]は ほかのお店[みせ]で 働[はたら]いているから'},{id:'d',text:'夜[よる]のほうが 電気代[でんきだい]が 安[やす]いから'}],answerId:'a',evidenceSentenceIds:['s3'],explanation:{id:'Nakamura ingin para pekerja yang pulang larut malam tetap bisa membeli roti panggang hangat.',en:'Nakamura wants late-returning workers to be able to buy freshly baked bread.'}},
  {id:'N4F3-S2-Q27',sectionIndex:1,kind:'reading',subSkill:'reading-medium',readingPassageId:'N4-F03-RD4',mondaiLabel:MONDAI_LABELS.readingMedium,prompt:'毎晩[まいばん] この 店[みせ]に 寄[よ]る 会社員[かいしゃいん]は、どう 感[かん]じていますか。',options:[{id:'a',text:'パンの 値段[ねだん]が 少[すこ]し 高[たか]いと 思[おも]っている'},{id:'b',text:'店[みせ]の 明[あ]かりと 香[かお]りで 一日[いちにち]の 疲[つか]れが とれると 感[かん]じている'},{id:'c',text:'朝[あさ]も 開[あ]けてほしいと 頼[たの]んでいる'},{id:'d',text:'野菜[やさい]サンドイッチが すぐ 売[う]り切[き]れて 困[こま]っている'}],answerId:'b',evidenceSentenceIds:['s5'],explanation:{id:'Karyawan itu merasa cahaya toko dan aroma roti menghilangkan lelah seharian.',en:'The commuter feels the shop’s warm lights and aroma relieve the day’s fatigue.'}},

  {id:'N4F3-S2-Q28',sectionIndex:1,kind:'reading',subSkill:'reading-info',readingPassageId:'N4-F03-RD5',mondaiLabel:MONDAI_LABELS.readingInfo,prompt:'市外[しがい]に 住[す]んでいて、50m 泳[およ]げる 人[ひと]が 中級[ちゅうきゅう]コースに 参加[さんか]する 場合[ばあい]、一か月[いっかげつ]の 参加費[さんかひ]は いくらですか。',options:[{id:'a',text:'3,200円[えん]'},{id:'b',text:'3,600円[えん]'},{id:'c',text:'4,100円[えん]'},{id:'d',text:'3,300円[えん]'}],answerId:'c',evidenceSentenceIds:['r2','n1'],explanation:{id:'Kelas Menengah 3.600 yen + biaya non-warga kota 500 yen = 4.100 yen.',en:'Intermediate class (3,600 yen) + non-resident surcharge (500 yen) = 4,100 yen.'}},
  {id:'N4F3-S2-Q29',sectionIndex:1,kind:'reading',subSkill:'reading-info',readingPassageId:'N4-F03-RD5',mondaiLabel:MONDAI_LABELS.readingInfo,prompt:'受付[うけつけ]で 借[か]りられる ものは どれですか。',options:[{id:'a',text:'水着[みずぎ]と 帽子[ぼうし]'},{id:'b',text:'水着[みずぎ]だけ'},{id:'c',text:'タオルと 帽子[ぼうし]'},{id:'d',text:'帽子[ぼうし]だけ'}],answerId:'d',evidenceSentenceIds:['n2'],explanation:{id:'Catatan menyatakan hanya topi renang yang bisa disewa di resepsionis seharga 200 yen (帽子のみ受付で200円で借りられます).',en:'Only swim caps can be rented at reception (200 yen).'}},

  // ===== SECTION 3: CHOUKAI (28 Q: 8 Task + 7 Point + 5 Utterance + 8 Response) =====
  // --- Mondai 1: Task (8 Q) ---
  {
   id:'N4F3-S3-Q01',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'男[おとこ]の人[ひと]は、このあと まず 何[なに]を しますか。',
   options:[{id:'a',text:'会議室[かいぎしつ]の 鍵[かぎ]を 借[か]りに 行[い]く',visualId:'room-booking'},{id:'b',text:'パソコンを プロジェクターに つなぐ',visualId:'prep-proj-copy'},{id:'c',text:'資料[しりょう]を 十部[じゅうぶ] コピーする',visualId:'prep-copy-proj'},{id:'d',text:'お茶[ちゃ]を 用意[ようい]する',visualId:'prep-water-proj'}],
   answerId:'c',evidenceTurnIds:['t3'],
   explanation:{id:'Rekan wanita sudah memegang kunci dan akan menyiapkan proyektor; ia meminta pria terlebih dahulu memfotokopi materi 10 rangkap.',en:'The woman already has the key and will set up the projector; she asks the man to copy 10 sets of handouts first.'},
   listening:{mondai:'task',glossary:[{term:'部',reading:'ぶ',meaning:{id:'rangkap / eksemplar',en:'copy (counter)'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'会社[かいしゃ]で、男[おとこ]の人[ひと]と 女[おんな]の人[ひと]が 会議[かいぎ]の 準備[じゅんび]を 話[はな]しています。男[おとこ]の人[ひと]は、このあと まず 何[なに]を しますか。',translation:{id:'Di kantor, pria dan wanita membahas persiapan rapat. Apa yang pertama kali dilakukan pria?',en:'At work, a man and woman discuss meeting prep. What will the man do first?'}},
    {id:'t2',role:'male',section:'dialogue',text:'そろそろ 会議室[かいぎしつ]の 準備[じゅんび]を しましょうか。鍵[かぎ]を 借[か]りに 行[い]ってきますね。',translation:{id:'Ayo mulai siapkan ruang rapat? Saya ambil kuncinya ya.',en:'Shall we prep the meeting room? I’ll go get the key.'}},
    {id:'t3',role:'female',section:'dialogue',text:'あ、鍵[かぎ]は もう 借[か]りて あります。プロジェクターは 私[わたし]が つなぎますから、すみませんが、先[さき]に 資料[しりょう]を 十部[じゅうぶ] コピーして もらえますか。',translation:{id:'Oh, kuncinya sudah saya pinjam. Proyektor biar saya yang pasang, jadi maaf tolong fotokopi materi 10 rangkap dulu ya.',en:'Oh, I already got the key and will hook up the projector. Could you copy 10 sets of handouts first?'}},
    {id:'t4',role:'male',section:'dialogue',text:'分[わ]かりました。すぐ コピーして 会議室[かいぎしつ]へ 持[も]って行[い]きます。',translation:{id:'Baik. Saya langsung fotokopi lalu bawa ke ruang rapat.',en:'Got it. I’ll copy them right away and bring them to the room.'}},
    {id:'t5',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]は、このあと まず 何[なに]を しますか。',translation:{id:'Apa yang pertama kali dilakukan pria setelah ini?',en:'What will the man do first?'}},
   ]},
  },
  {
   id:'N4F3-S3-Q02',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'女[おんな]の人[ひと]は、明日[あした] 何[なに]を 持[も]って行[い]かなければ なりませんか。',
   options:[{id:'a',text:'タオルと 運動靴[うんどうぐつ]',visualId:'gym-shoes-towel'},{id:'b',text:'昼[ひる]ごはんと 飲[の]み物[もの]',visualId:'picnic-sandwich-drinks'},{id:'c',text:'雨具[あまぐ]と 運動靴[うんどうぐつ]',visualId:'gym-shoes-only'},{id:'d',text:'飲[の]み物[もの]と タオル',visualId:'gym-towel-drink'}],
   answerId:'d',evidenceTurnIds:['t3'],
   explanation:{id:'Sepatu olahraga & jas hujan sudah disiapkan panitia (atau tidak perlu); peserta wajib membawa minuman dan handuk sendiri.',en:'Lunch is provided and no rain is forecast, so she must bring drinks and a towel.'},
   listening:{mondai:'task',glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'ボランティアの 説明会[せつめいかい]で、係[かかり]の人[ひと]が 話[はな]しています。明日[あした] 参加[さんか]する 人[ひと]は 何[なに]を 持[も]って行[い]きますか。',translation:{id:'Di briefing relawan, panitia berbicara. Apa yang harus dibawa peserta besok?',en:'At a volunteer briefing, a staff member speaks. What must participants bring tomorrow?'}},
    {id:'t2',role:'male',section:'dialogue',text:'明日[あした]の 公園[こうえん]清掃[せいそう]について お伝[つた]えします。手袋[てぶくろ]と お弁当[べんとう]は こちらで 用意[ようい]しますので、持[も]ってこなくて 結構[けっこう]です。',translation:{id:'Mengenai bersih-bersih taman besok, sarung tangan dan bento sudah kami siapkan sehingga tidak perlu bawa.',en:'Regarding tomorrow’s park cleanup, gloves and lunch boxes are provided, so no need to bring them.'}},
    {id:'t3',role:'male',section:'dialogue',text:'ただ、明日[あした]は 暑[あつ]くなりそうですから、飲[の]み物[もの]と 汗[あせ]を ふく タオルを 必[かなら]ず 持[も]ってきて ください。',translation:{id:'Namun besok tampaknya akan panas, jadi harap wajib membawa minuman dan handuk untuk mengelap keringat.',en:'However, it will be hot tomorrow, so be sure to bring a drink and a towel for sweat.'}},
    {id:'t4',role:'narrator',section:'question',text:'参加[さんか]する 人[ひと]は、明日[あした] 何[なに]を 持[も]って行[い]かなければ なりませんか。',translation:{id:'Apa yang wajib dibawa peserta besok?',en:'What must participants bring tomorrow?'}},
   ]},
  },
  {
   id:'N4F3-S3-Q03',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'女[おんな]の人[ひと]は、このあと どうしますか。',
   options:[{id:'a',text:'三番[さんばん]窓口[まどぐち]で 書類[しょるい]を 出[だ]す',visualId:'renew-counter'},{id:'b',text:'机[つくえ]で 申請書[しんせいしょ]に 住所[じゅうしょ]を 書[か]く',visualId:'lib-form-name-addr'},{id:'c',text:'一階[いっかい]で 証明[しょうめい]写真[しゃしん]を 撮[と]る',visualId:'lib-photo'},{id:'d',text:'一度[いちど] 家[いえ]へ 帰[かえ]る',visualId:'renew-card'}],
   answerId:'a',evidenceTurnIds:['t3'],
   explanation:{id:'Formulir sudah lengkap diisi dan foto tidak diperlukan untuk perpanjangan kartu; ia langsung diminta menyerahkan ke loket nomor 3.',en:'Her form is complete and no photo is needed, so she goes straight to Counter 3.'},
   listening:{mondai:'task',glossary:[{term:'窓口',reading:'まどぐち',meaning:{id:'loket pelayanan',en:'service counter'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'市役所[しやくしょ]で、女[おんな]の人[ひと]が 係[かかり]の人[ひと]と 話[はな]しています。女[おんな]の人[ひと]は このあと どうしますか。',translation:{id:'Di balai kota, wanita berbicara dengan petugas. Apa yang dilakukan wanita setelah ini?',en:'At city hall, a woman speaks with a clerk. What will she do next?'}},
    {id:'t2',role:'female',section:'dialogue',text:'すみません、図書館[としょかん]カードの 更新[こうしん]なんですが、申請書[しんせいしょ]は 全部[ぜんぶ] 書[か]きました。写真[しゃしん]も 必要[ひつよう]ですか。',translation:{id:'Permisi, untuk perpanjangan kartu perpustakaan, formulirnya sudah saya isi semua. Apakah perlu foto juga?',en:'Excuse me, for renewing my library card, I filled out the entire form. Do I need a photo too?'}},
    {id:'t3',role:'male',section:'dialogue',text:'いいえ、更新[こうしん]でしたら 写真[しゃしん]は いりませんよ。そのまま あちらの 三番[さんばん]窓口[まどぐち]へ 出[だ]して ください。',translation:{id:'Tidak, untuk perpanjangan tidak perlu foto. Langsung serahkan saja ke loket nomor 3 di sebelah sana.',en:'No, renewals don’t require a photo. Just submit it as-is at Counter 3 over there.'}},
    {id:'t4',role:'narrator',section:'question',text:'女[おんな]の人[ひと]は このあと どうしますか。',translation:{id:'Apa yang dilakukan wanita setelah ini?',en:'What will the woman do next?'}},
   ]},
  },
  {
   id:'N4F3-S3-Q04',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'男[おとこ]の人[ひと]は、まず 何[なに]を 買[か]いますか。',
   options:[{id:'a',text:'しょうゆと 砂糖[さとう]'},{id:'b',text:'たまねぎと にんじん'},{id:'c',text:'鶏肉[とりにく]と たまねぎ'},{id:'d',text:'じゃがいもと 鶏肉[とりにく]'}],
   answerId:'b',evidenceTurnIds:['t3'],
   explanation:{id:'Daging ayam dan kecap masih ada di kulkas; yang habis hanya bawang bombay dan wortel.',en:'Chicken and soy sauce are already at home; only onions and carrots are needed.'},
   listening:{mondai:'task',glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'家[いえ]で、夫[おっと]と 妻[つま]が 今晩[こんばん]の 料理[りょうり]について 話[はな]しています。夫[おっと]は 何[なに]を 買[か]ってきますか。',translation:{id:'Di rumah, suami dan istri membahas masakan malam ini. Apa yang dibeli suami?',en:'At home, a husband and wife discuss tonight’s dinner. What will the husband buy?'}},
    {id:'t2',role:'male',section:'dialogue',text:'今晩[こんばん]は カレーだったよね。帰[かえ]りに スーパーへ 寄[よ]るけど、何[なに]か 買[か]うもの ある？',translation:{id:'Malam ini kari kan? Aku mampir supermarket sepulang kerja, ada yang perlu dibeli?',en:'Tonight is curry, right? I’ll stop by the supermarket on the way back—need anything?'}},
    {id:'t3',role:'female',section:'dialogue',text:'ありがとう！鶏肉[とりにく]と じゃがいもは 冷蔵庫[れいぞうこ]に あるから 大丈夫[だいじょうぶ]。たまねぎと にんじんが もう ないので、お願[ねが]い できる？',translation:{id:'Makasih! Daging ayam dan kentang masih ada di kulkas jadi aman. Bawang bombay dan wortel sudah habis, boleh tolong belikan?',en:'Thanks! We have chicken and potatoes in the fridge. We’re out of onions and carrots—could you grab those?'}},
    {id:'t4',role:'male',section:'dialogue',text:'了解[りょうかい]。たまねぎと にんじんだね。',translation:{id:'Siap. Bawang bombay dan wortel ya.',en:'Got it. Onions and carrots.'}},
    {id:'t5',role:'narrator',section:'question',text:'夫[おっと]は 何[なに]を 買[か]ってきますか。',translation:{id:'Apa yang akan dibeli suami?',en:'What will the husband buy?'}},
   ]},
  },
  {
   id:'N4F3-S3-Q05',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'女[おんな]の人[ひと]は、荷物[にもつ]を どうやって 送[おく]りますか。',
   options:[{id:'a',text:'普通[ふつう]の 郵便[ゆうびん]で 送[おく]る'},{id:'b',text:'一番[いちばん] 安[やす]い 船便[ふなびん]で 送[おく]る'},{id:'c',text:'明日[あした] 届[とど]く 速達[そくたつ]で 送[おく]る'},{id:'d',text:'自分[じぶん]で 直接[ちょくせつ] 届[とど]ける'}],
   answerId:'c',evidenceTurnIds:['t4'],
   explanation:{id:'Karena dokumen harus sampai besok pagi, wanita memilih pengiriman kilat (速達) meski biayanya lebih mahal.',en:'Because the documents must arrive tomorrow morning, she chooses express mail (速達).'},
   listening:{mondai:'task',glossary:[{term:'速達',reading:'そくたつ',meaning:{id:'pos kilat / ekspres',en:'express mail'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'郵便局[ゆうびんきょく]で、女[おんな]の人[ひと]が 係[かかり]の人[ひと]と 話[はな]しています。女[おんな]の人[ひと]は どうやって 送[おく]りますか。',translation:{id:'Di kantor pos, wanita berbicara dengan petugas. Bagaimana ia mengirim paketnya?',en:'At the post office, a woman talks to a clerk. How will she send the parcel?'}},
    {id:'t2',role:'female',section:'dialogue',text:'この 書類[しょるい]を 大阪[おおさか]まで 送[おく]りたいんですが、普通[ふつう]だと いつ 着[つ]きますか。',translation:{id:'Saya mau kirim dokumen ini ke Osaka, kalau pos biasa kapan sampainya?',en:'I’d like to send these documents to Osaka—when would regular mail arrive?'}},
    {id:'t3',role:'male',section:'dialogue',text:'普通[ふつう]郵便[ゆうびん]だと あさってに なります。明日[あした]中[じゅう]に 届[とど]けたい 場合[ばあい]は、速達[そくたつ]を お使[つか]い ください。',translation:{id:'Pos biasa sampai lusa. Jika ingin sampai besok, silakan gunakan pos kilat.',en:'Regular mail arrives the day after tomorrow. If you need it delivered tomorrow, please use express mail.'}},
    {id:'t4',role:'female',section:'dialogue',text:'明日[あした]の 会議[かいぎ]で 使[つか]うので、速達[そくたつ]で お願[ねが]いします。',translation:{id:'Karena dipakai di rapat besok, tolong pakai pos kilat.',en:'It’s for tomorrow’s meeting, so express mail please.'}},
    {id:'t5',role:'narrator',section:'question',text:'女[おんな]の人[ひと]は どうやって 送[おく]りますか。',translation:{id:'Bagaimana wanita mengirim dokumennya?',en:'How will the woman send it?'}},
   ]},
  },
  {
   id:'N4F3-S3-Q06',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'学生[がくせい]は、レポートを いつまでに 出[だ]さなければ なりませんか。',
   options:[{id:'a',text:'今週[こんしゅう]の 水曜日[すいようび]'},{id:'b',text:'今週[こんしゅう]の 金曜日[きんようび]'},{id:'c',text:'来週[らいしゅう]の 火曜日[かようび]'},{id:'d',text:'来週[らいしゅう]の 月曜日[げつようび]'}],
   answerId:'d',evidenceTurnIds:['t3'],
   explanation:{id:'Semula tenggatnya Jumat minggu ini, tetapi karena hari Jumat libur nasional, dosen memundurkannya menjadi Senin minggu depan.',en:'Originally due Friday, but because Friday is a holiday, the professor extends it to next Monday.'},
   listening:{mondai:'task',glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'大学[だいがく]の 教室[きょうしつ]で、先生[せんせい]が 話[はな]しています。学生[がくせい]は レポートを いつまでに 出[だ]しますか。',translation:{id:'Di kelas universitas, dosen berbicara. Kapan batas pengumpulan laporan mahasiswa?',en:'In a university classroom, a professor speaks. When is the report due?'}},
    {id:'t2',role:'male',section:'dialogue',text:'今日[きょう]の 授業[じゅぎょう]は ここまでです。レポートの 締[し]め切[き]りについて 連絡[れんらく]します。',translation:{id:'Kuliah hari ini sampai di sini. Saya umumkan soal tenggat laporan.',en:'That’s all for today’s class. One announcement about the report deadline.'}},
    {id:'t3',role:'male',section:'dialogue',text:'最初[さいしょ]は 今週[こんしゅう]の 金曜日[きんようび]までと 伝[つた]えましたが、金曜日[きんようび]は 祝日[しゅくじつ]で 学校[がっこう]が 休[やす]みなので、来週[らいしゅう]の 月曜日[げつようび]までに 変更[へんこう]します。',translation:{id:'Awalnya saya bilang Jumat minggu ini, tapi karena Jumat libur nasional dan kampus tutup, saya ubah menjadi paling lambat Senin minggu depan.',en:'I first said this Friday, but Friday is a national holiday and campus is closed, so I’m moving it to next Monday.'}},
    {id:'t4',role:'narrator',section:'question',text:'学生[がくせい]は レポートを いつまでに 出[だ]さなければ なりませんか。',translation:{id:'Paling lambat kapan mahasiswa harus mengumpulkan laporan?',en:'When must students submit the report?'}},
   ]},
  },
  {
   id:'N4F3-S3-Q07',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'男[おとこ]の人[ひと]は、壊[こわ]れた パソコンを どうしますか。',
   options:[{id:'a',text:'メーカーの 修理[しゅうり]センターへ 送[おく]る'},{id:'b',text:'自分[じぶん]で 開[あ]けて 直[なお]す'},{id:'c',text:'あした 店[みせ]へ 持[も]って行[い]く'},{id:'d',text:'新[あたら]しい パソコンを 買[か]う'}],
   answerId:'a',evidenceTurnIds:['t3'],
   explanation:{id:'Staf toko menyarankan mengirim langsung ke pusat servis pabrikan agar lebih cepat karena masih masa garansi.',en:'The clerk recommends shipping it directly to the manufacturer’s repair center for faster warranty service.'},
   listening:{mondai:'task',glossary:[{term:'修理',reading:'しゅうり',meaning:{id:'perbaikan / servis',en:'repair'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'電話[でんわ]で、男[おとこ]の人[ひと]が 電気屋[でんきや]の 店員[てんいん]と 話[はな]しています。男[おとこ]の人[ひと]は パソコンを どうしますか。',translation:{id:'Lewat telepon, pria berbicara dengan pegawai toko elektronik. Apa yang akan ia lakukan dengan laptopnya?',en:'By phone, a man talks to an electronics store clerk. What will he do with his laptop?'}},
    {id:'t2',role:'male',section:'dialogue',text:'先月[せんげつ] そちらで 買[か]った パソコンの 電源[でんげん]が 入[はい]らなくなってしまって。明日[あした] お店[みせ]へ 持[も]って行[い]ったほうが いいですか。',translation:{id:'Laptop yang saya beli bulan lalu di toko Anda tidak mau menyala. Sebaiknya besok saya bawa ke toko?',en:'The laptop I bought last month won’t power on. Should I bring it to the store tomorrow?'}},
    {id:'t3',role:'female',section:'dialogue',text:'保証[ほしょう]期間[きかん]中[ちゅう]ですので 無料[むりょう]で 直[なお]せますよ。ただ、お店[みせ]より メーカーの 修理[しゅうり]センターへ 直接[ちょくせつ] 送[おく]って いただいたほうが 早[はや]いです。',translation:{id:'Masih masa garansi jadi gratis diperbaiki. Namun akan lebih cepat jika Anda kirim langsung ke pusat servis pabrikan daripada lewat toko.',en:'It’s under warranty so repair is free. However, shipping it directly to the manufacturer’s repair center is faster than bringing it to the store.'}},
    {id:'t4',role:'male',section:'dialogue',text:'そうですか。じゃあ 住所[じゅうしょ]を 教[おし]えて ください。すぐ 送[おく]ります。',translation:{id:'Begitu ya. Kalau begitu tolong beri tahu alamatnya. Saya kirim segera.',en:'I see. Please tell me the address and I’ll ship it right away.'}},
    {id:'t5',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]は パソコンを どうしますか。',translation:{id:'Apa yang akan dilakukan pria terhadap laptopnya?',en:'What will the man do with his laptop?'}},
   ]},
  },
  {
   id:'N4F3-S3-Q08',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'二人[ふたり]は、どこで 待[ま]ち合[あ]わせますか。',
   options:[{id:'a',text:'映画館[えいがかん]の 入口[いりぐち]の 前[まえ]'},{id:'b',text:'駅[えき]の 南口[みなみぐち]の 本屋[ほんや]の 前[まえ]'},{id:'c',text:'駅[えき]の 北口[きたぐち]の カフェの 中[なか]'},{id:'d',text:'改札[かいさつ]の すぐ 横[よこ]'}],
   answerId:'b',evidenceTurnIds:['t3'],
   explanation:{id:'Karena gerbang tiket dan bioskop bakal penuh, mereka sepakat bertemu di depan toko buku di Pintu Selatan stasiun.',en:'Since the ticket gate and theater will be crowded, they agree to meet in front of the bookstore at the South Exit.'},
   listening:{mondai:'task',glossary:[{term:'待ち合わせる',reading:'まちあわせる',meaning:{id:'bertemu / janjian di suatu tempat',en:'to meet up'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'男[おとこ]の人[ひと]と 女[おんな]の人[ひと]が 電話[でんわ]で 話[はな]しています。二人[ふたり]は どこで 会[あ]いますか。',translation:{id:'Pria dan wanita menelepon. Di mana mereka akan bertemu?',en:'A man and woman talk on the phone. Where will they meet?'}},
    {id:'t2',role:'male',section:'dialogue',text:'明日[あした]の 映画[えいが]、駅[えき]の 改札[かいさつ]の 横[よこ]で 待[ま]ち合[あ]わせようか。',translation:{id:'Film besok, kita ketemuan di samping gerbang tiket stasiun?',en:'For tomorrow’s movie, shall we meet by the station ticket gate?'}},
    {id:'t3',role:'female',section:'dialogue',text:'日曜日[にちようび]の 改札[かいさつ]は 人[ひと]が 多[おお]くて 見[み]つけにくいよ。駅[えき]の 南口[みなみぐち]を 出[で]て すぐの 本屋[ほんや]の 前[まえ]は どう？',translation:{id:'Hari Minggu gerbang tiket ramai sekali jadi susah saling cari. Bagaimana kalau di depan toko buku tepat keluar Pintu Selatan stasiun?',en:'The ticket gate is too crowded on Sundays. How about in front of the bookstore right outside the South Exit?'}},
    {id:'t4',role:'male',section:'dialogue',text:'あ、あそこなら 分[わ]かりやすいね。じゃあ 二時[にじ]に 本屋[ほんや]の 前[まえ]で。',translation:{id:'Ah, di sana mudah dikenali. Kalau begitu jam 2 di depan toko buku ya.',en:'Oh, that’s easy to spot. Two o’clock in front of the bookstore then.'}},
    {id:'t5',role:'narrator',section:'question',text:'二人[ふたり]は どこで 待[ま]ち合[あ]わせますか。',translation:{id:'Di mana mereka akan bertemu?',en:'Where will the two meet?'}},
   ]},
  },

  // --- Mondai 2: Point (7 Q) ---
  {
   id:'N4F3-S3-Q09',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'男[おとこ]の人[ひと]は、なぜ 車[くるま]ではなく 電車[でんしゃ]で 通勤[つうきん]するようになりましたか。',
   options:[{id:'a',text:'車[くるま]が 故障[こしょう]したから'},{id:'b',text:'ガソリン代[だい]が 高[たか]くなったから'},{id:'c',text:'朝[あさ]の 道[みち]が 込[こ]んで 時間[じかん]が 読[よ]めないから'},{id:'d',text:'会社[かいしゃ]に 駐車場[ちゅうしゃじょう]が なくなったから'}],
   answerId:'c',evidenceTurnIds:['t3'],
   explanation:{id:'Pria beralih ke kereta karena jalan pagi hari selalu macet sehingga waktu tempuh tidak bisa diprediksi (時間が読めない).',en:'He switched to the train because morning traffic jams made travel times unpredictable.'},
   listening:{mondai:'point',glossary:[{term:'通勤',reading:'つうきん',meaning:{id:'perjalanan pergi-pulang kerja',en:'commuting to work'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'会社[かいしゃ]で、女[おんな]の人[ひと]と 男[おとこ]の人[ひと]が 話[はな]しています。男[おとこ]の人[ひと]は なぜ 電車[でんしゃ]で 来[く]るようになりましたか。',translation:{id:'Di kantor, wanita dan pria berbincang. Mengapa pria kini naik kereta ke kantor?',en:'At work, a woman and man chat. Why did the man start commuting by train?'}},
    {id:'t2',role:'female',section:'dialogue',text:'佐藤[さとう]さん、最近[さいきん] 電車[でんしゃ]で 通勤[つうきん]してるんですね。車[くるま]は やめたんですか。',translation:{id:'Pak Sato, akhir-akhir ini berangkat kerja naik kereta ya. Sudah berhenti naik mobil?',en:'Mr. Sato, you’ve been commuting by train lately. Did you stop driving?'}},
    {id:'t3',role:'male',section:'dialogue',text:'ええ。先月[せんげつ]から 駅前[えきまえ]の 工事[こうじ]が 始[はじ]まって、朝[あさ]の 道[みち]が すごく 込[こ]むんですよ。電車[でんしゃ]のほうが 時間[じかん]が 正確[せいかく]なので 切[き]り替[か]えました。',translation:{id:'Ya. Sejak bulan lalu ada perbaikan jalan di depan stasiun, pagi hari macet parah. Kereta waktunya lebih pasti jadi saya pindah.',en:'Yes. Roadwork near the station began last month and morning traffic is awful. Trains keep exact schedules so I switched.'}},
    {id:'t4',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]は なぜ 電車[でんしゃ]で 通勤[つうきん]するようになりましたか。',translation:{id:'Mengapa pria beralih naik kereta?',en:'Why did the man switch to commuting by train?'}},
   ]},
  },
  {
   id:'N4F3-S3-Q10',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'女[おんな]の人[ひと]は、どうして 新[あたら]しい アパートを 決[き]めましたか。',
   options:[{id:'a',text:'家賃[やちん]が 一番[いちばん] 安[やす]かったから'},{id:'b',text:'部屋[へや]が 広[ひろ]かったから'},{id:'c',text:'ペットが 飼[か]えるから'},{id:'d',text:'スーパーと 駅[えき]に 近[ちか]くて 便利[べんり]だから'}],
   answerId:'d',evidenceTurnIds:['t3'],
   explanation:{id:'Meski kamarnya sedikit kecil, wanita memilih apartemen itu karena sangat dekat dengan stasiun dan supermarket.',en:'Although slightly small, she chose the apartment because it is close to the station and supermarket.'},
   listening:{mondai:'point',glossary:[{term:'家賃',reading:'やちん',meaning:{id:'uang sewa rumah',en:'monthly rent'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'男[おとこ]の人[ひと]と 女[おんな]の人[ひと]が 引[ひ]っ越[こ]しについて 話[はな]しています。女[おんな]の人[ひと]は どうして その アパートに 決[き]めましたか。',translation:{id:'Pria dan wanita membahas pindahan. Mengapa wanita memilih apartemen itu?',en:'A man and woman discuss moving. Why did she choose that apartment?'}},
    {id:'t2',role:'male',section:'dialogue',text:'新[あたら]しい アパート、もう 決[き]まったんですか。広[ひろ]い 部屋[へや]に したんですか。',translation:{id:'Apartemen barunya sudah ditentukan? Pilih kamar yang luas?',en:'Did you pick your new apartment? A spacious one?'}},
    {id:'t3',role:'female',section:'dialogue',text:'それが、部屋[へや]は 少[すこ]し 狭[せま]いんです。でも、駅[えき]まで 歩[ある]いて 三分[さんぷん]だし、すぐ 隣[となり]に スーパーが あって すごく 便利[べんり]なので そこに しました。',translation:{id:'Sebenarnya kamarnya agak sempit. Tapi cuma jalan 3 menit ke stasiun dan persis di sebelah ada supermarket sehingga super praktis, jadi saya pilih itu.',en:'Actually it’s a bit small. Still, it’s a 3-minute walk to the station with a supermarket right next door, so I chose it for convenience.'}},
    {id:'t4',role:'narrator',section:'question',text:'女[おんな]の人[ひと]は どうして その アパートに 決[き]めましたか。',translation:{id:'Mengapa wanita memilih apartemen tersebut?',en:'Why did the woman choose that apartment?'}},
   ]},
  },
  {
   id:'N4F3-S3-Q11',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'男[おとこ]の人[ひと]は、京都[きょうと]旅行[りょこう]で 一番[いちばん] よかったのは 何[なん]だと 言[い]っていますか。',
   options:[{id:'a',text:'早朝[そうちょう]に 静[しず]かな お寺[てら]を 歩[ある]いたこと'},{id:'b',text:'有名[ゆうめい]な 抹茶[まっちゃ]パフェを 食[た]べたこと'},{id:'c',text:'お土産[みやげ]を たくさん 買[か]ったこと'},{id:'d',text:'着物[きもの]を 借[か]りて 写真[しゃしん]を 撮[と]ったこと'}],
   answerId:'a',evidenceTurnIds:['t3'],
   explanation:{id:'Pria paling terkesan berjalan-jalan di kuil yang masih sepi saat pagi-pagi sekali sebelum wisatawan ramai.',en:'His favorite memory was walking through a quiet temple early in the morning before crowds arrived.'},
   listening:{mondai:'point',glossary:[{term:'早朝',reading:'そうちょう',meaning:{id:'pagi-pagi sekali / dini hari',en:'early morning'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'女[おんな]の人[ひと]と 男[おとこ]の人[ひと]が 旅行[りょこう]の 話[はなし]を しています。男[おとこ]の人[ひと]は 京都[きょうと]で 一番[いちばん] よかったのは 何[なん]だと 言[い]っていますか。',translation:{id:'Wanita dan pria membicarakan liburan. Menurut pria, apa hal terbaik di Kyoto?',en:'A woman and man talk about a trip. What did the man say was the best part of Kyoto?'}},
    {id:'t2',role:'female',section:'dialogue',text:'京都[きょうと]旅行[りょこう]、どうでしたか。おいしい 抹茶[まっちゃ]スイーツとか 食[た]べましたか。',translation:{id:'Liburan ke Kyoto bagaimana? Makan dessert matcha enak?',en:'How was Kyoto? Did you try delicious matcha sweets?'}},
    {id:'t3',role:'male',section:'dialogue',text:'もちろん 食[た]べましたよ。でも 一番[いちばん] 印象[いんしょう]に 残[のこ]ったのは、朝[あさ] 六時[ろくじ]に 起[お]きて 誰[だれ]も いない 静[しず]かな お寺[てら]を 散歩[さんぽ]した ことです。本当[ほんとう]に きれいでした。',translation:{id:'Tentu saya makan. Tapi yang paling berkesan adalah bangun jam 6 pagi dan jalan-jalan di kuil yang sepi tanpa orang. Benar-benar indah.',en:'Sure did. Yet what impressed me most was waking at 6 AM to stroll through an empty, peaceful temple. It was truly breathtaking.'}},
    {id:'t4',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]は 京都[きょうと]で 一番[いちばん] よかったのは 何[なん]だと 言[い]っていますか。',translation:{id:'Apa hal terbaik di Kyoto menurut pria?',en:'What did the man say was the best part of Kyoto?'}},
   ]},
  },
  {
   id:'N4F3-S3-Q12',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'女[おんな]の人[ひと]は、なぜ ギター教室[きょうしつ]を 休[やす]みましたか。',
   options:[{id:'a',text:'風邪[かぜ]を ひいて 熱[ねつ]が 出[で]たから'},{id:'b',text:'仕事[しごと]の 残業[ざんぎょう]が 長引[ながび]いたから'},{id:'c',text:'ギターの 弦[げん]が 切[き]れたから'},{id:'d',text:'友達[ともだち]の 結婚式[けっこんしき]が あったから'}],
   answerId:'b',evidenceTurnIds:['t3'],
   explanation:{id:'Wanita absen dari kelas gitar bukan karena sakit, melainkan karena ada pekerjaan mendadak yang membuatnya lembur hingga malam.',en:'She missed guitar class not from illness, but because urgent work kept her working overtime.'},
   listening:{mondai:'point',glossary:[{term:'残業',reading:'ざんぎょう',meaning:{id:'kerja lembur',en:'overtime work'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'男[おとこ]の人[ひと]と 女[おんな]の人[ひと]が 話[はな]しています。女[おんな]の人[ひと]は なぜ ギター教室[きょうしつ]を 休[やす]みましたか。',translation:{id:'Pria dan wanita berbincang. Mengapa wanita absen dari kelas gitar?',en:'A man and woman talk. Why did the woman miss guitar class?'}},
    {id:'t2',role:'male',section:'dialogue',text:'きのう ギター教室[きょうしつ]に 来[き]ませんでしたね。また 風邪[かぜ]でも ひいたんですか。',translation:{id:'Kemarin tidak datang ke kelas gitar ya. Masuk angin lagi?',en:'You didn’t come to guitar class yesterday. Did you catch a cold again?'}},
    {id:'t3',role:'female',section:'dialogue',text:'いえ、元気[げんき]ですよ。夕方[ゆうがた]に 急[きゅう]な 仕事[しごと]が 入[はい]って、残業[ざんぎょう]で 八時[はちじ]すぎまで 会社[かいしゃ]を 出[で]られなかったんです。',translation:{id:'Tidak, saya sehat kok. Sorenya ada kerjaan mendadak sehingga lembur sampai lewat jam 8 malam dan tidak bisa keluar kantor.',en:'No, I’m fine. An urgent task came in late afternoon and overtime kept me at the office past 8 PM.'}},
    {id:'t4',role:'narrator',section:'question',text:'女[おんな]の人[ひと]は なぜ ギター教室[きょうしつ]を 休[やす]みましたか。',translation:{id:'Mengapa wanita tidak hadir di kelas gitar?',en:'Why did the woman miss guitar class?'}},
   ]},
  },
  {
   id:'N4F3-S3-Q13',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'男[おとこ]の人[ひと]は、この 店[みせ]の ラーメンについて どう 言[い]っていますか。',
   options:[{id:'a',text:'スープが 少[すこ]し 辛[から]すぎる'},{id:'b',text:'値段[ねだん]が 高[たか]くて 驚[おどろ]いた'},{id:'c',text:'野菜[やさい]が たっぷりで あっさりして おいしい'},{id:'d',text:'麺[めん]が 少[すく]なくて もの足[た]りない'}],
   answerId:'c',evidenceTurnIds:['t3'],
   explanation:{id:'Pria memuji ramennya penuh sayur dan kuahnya ringan (あっさり) sehingga enak sekali.',en:'The man praises the ramen for its generous vegetables and light, delicious broth.'},
   listening:{mondai:'point',glossary:[{term:'あっさり',reading:'あっさり',meaning:{id:'ringan / tidak terlalu berminyak',en:'light (flavor)'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'レストランで、女[おんな]の人[ひと]と 男[おとこ]の人[ひと]が 話[はな]しています。男[おとこ]の人[ひと]は ラーメンについて どう 言[い]っていますか。',translation:{id:'Di restoran, wanita dan pria berbincang. Apa pendapat pria tentang ramennya?',en:'At a restaurant, a woman and man chat. What does the man say about the ramen?'}},
    {id:'t2',role:'female',section:'dialogue',text:'新[あたら]しく できた ラーメン屋[や]、どうでしたか。こってりした 味[あじ]でした？',translation:{id:'Kedai ramen yang baru buka gimana? Rasanya kental/berminyak?',en:'How was the new ramen shop? Was the broth heavy?'}},
    {id:'t3',role:'male',section:'dialogue',text:'いいえ、思[おも]ったより あっさりしていて 食[た]べやすかったですよ。野菜[やさい]も たっぷり 入[はい]っていて、すごく おいしかったです。',translation:{id:'Tidak, lebih ringan dari dugaan dan mudah dimakan. Sayurnya juga banyak sekali, enak banget.',en:'No, it was lighter than expected and easy to eat. Lots of vegetables too—really tasty.'}},
    {id:'t4',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]は ラーメンについて どう 言[い]っていますか。',translation:{id:'Bagaimana pendapat pria tentang ramennya?',en:'What does the man say about the ramen?'}},
   ]},
  },
  {
   id:'N4F3-S3-Q14',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'女[おんな]の人[ひと]は、来月[らいげつ]の 連休[れんきゅう]に 何[なに]を する 予定[よてい]ですか。',
   options:[{id:'a',text:'海外[かいがい]旅行[りょこう]へ 行[い]く'},{id:'b',text:'家[いえ]で ゆっくり 映画[えいが]を 見[み]る'},{id:'c',text:'会社[かいしゃ]で 仕事[しごと]を する'},{id:'d',text:'姉[あね]の 家[いえ]へ 遊[あそ]びに 行[い]く'}],
   answerId:'d',evidenceTurnIds:['t3'],
   explanation:{id:'Awalnya ingin ke luar negeri tetapi tiket mahal, jadi ia memutuskan berkunjung ke rumah kakak perempuannya.',en:'Overseas tickets were expensive, so she plans to visit her older sister’s house instead.'},
   listening:{mondai:'point',glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'男[おとこ]の人[ひと]と 女[おんな]の人[ひと]が 連休[れんきゅう]の 予定[よてい]を 話[はな]しています。女[おんな]の人[ひと]は 何[なに]を しますか。',translation:{id:'Pria dan wanita membahas rencana libur panjang. Apa yang akan dilakukan wanita?',en:'A man and woman discuss long-weekend plans. What will the woman do?'}},
    {id:'t2',role:'male',section:'dialogue',text:'来月[らいげつ]の 連休[れんきゅう]、海外[かいがい]へ 行[い]くって 言[い]ってませんでしたか。',translation:{id:'Bukannya bilang libur panjang bulan depan mau ke luar negeri?',en:'Didn’t you say you were traveling abroad next long weekend?'}},
    {id:'t3',role:'female',section:'dialogue',text:'その つもりだったんですが、飛行機[ひこうき]の チケットが 高[たか]くて あきらめました。代[か]わりに、名古屋[なごや]に 住[す]んでいる 姉[あね]の 家[いえ]へ 遊[あそ]びに 行[い]く ことに したんです。',translation:{id:'Tadinya memang begitu, tapi tiket pesawat mahal jadi saya batalkan. Sebagai gantinya, saya memutuskan main ke rumah kakak perempuan di Nagoya.',en:'I planned to, but flights were too expensive so I gave up. Instead, I decided to visit my older sister in Nagoya.'}},
    {id:'t4',role:'narrator',section:'question',text:'女[おんな]の人[ひと]は 来月[らいげつ]の 連休[れんきゅう]に 何[なに]を しますか。',translation:{id:'Apa rencana wanita untuk libur panjang bulan depan?',en:'What will the woman do on the long weekend?'}},
   ]},
  },
  {
   id:'N4F3-S3-Q15',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'男[おとこ]の人[ひと]は、なぜ 日本語[にほんご]の ニュースを 毎朝[まいあさ] 聞[き]いていますか。',
   options:[{id:'a',text:'聴解[ちょうかい]の 力[ちから]を 伸[の]ばして 試験[しけん]に 合格[ごうかく]したいから'},{id:'b',text:'アナウンサーに なりたいから'},{id:'c',text:'会社[かいしゃ]の 上司[じょうし]に 頼[たの]まれたから'},{id:'d',text:'天気予報[てんきよほう]だけ 知[し]りたいから'}],
   answerId:'a',evidenceTurnIds:['t3'],
   explanation:{id:'Pria mendengarkan berita setiap pagi agar terbiasa dengan kecepatan bicara alami dan lulus ujian JLPT bulan Desember.',en:'He listens every morning to build listening speed and pass the December JLPT.'},
   listening:{mondai:'point',glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'女[おんな]の人[ひと]と 男[おとこ]の人[ひと]が 日本語[にほんご]の 勉強[べんきょう]について 話[はな]しています。男[おとこ]の人[ひと]は なぜ 毎朝[まいあさ] ニュースを 聞[き]いていますか。',translation:{id:'Wanita dan pria membicarakan belajar bahasa Jepang. Mengapa pria mendengarkan berita setiap pagi?',en:'A woman and man talk about Japanese study. Why does the man listen to the news every morning?'}},
    {id:'t2',role:'female',section:'dialogue',text:'毎朝[まいあさ] ラジオで 日本語[にほんご]の ニュースを 聞[き]いているんですって？すごいですね。',translation:{id:'Katanya tiap pagi mendengarkan berita bahasa Jepang di radio? Hebat ya.',en:'I hear you listen to Japanese radio news every morning? Impressive.'}},
    {id:'t3',role:'male',section:'dialogue',text:'十二月[じゅうにがつ]の 試験[しけん]に 合格[ごうかく]したくて。聴解[ちょうかい]が まだ 苦手[にがて]なので、自然[しぜん]な スピードに 慣[な]れようと 思[おも]って 続[つづ]けています。',translation:{id:'Karena ingin lulus ujian bulan Desember. Saya masih lemah di choukai, jadi saya rutin mendengarkan supaya terbiasa dengan kecepatan alaminya.',en:'I want to pass the December exam. Listening is still my weak point, so I keep at it to get used to natural speed.'}},
    {id:'t4',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]は なぜ 毎朝[まいあさ] ニュースを 聞[き]いていますか。',translation:{id:'Mengapa pria mendengarkan berita tiap pagi?',en:'Why does the man listen to news every morning?'}},
   ]},
  },

  // --- Mondai 3: Utterance (5 Q with distinct line-art scenes, balanced a/b/c) ---
  {
   id:'N4F3-S3-Q16',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。すみません、電車[でんしゃ]が 遅[おく]れて しまって 遅[おく]れました。入[はい]っても よろしいでしょうか。'},
    {id:'b',text:'２。すみません、先生[せんせい]が 遅[おく]れて しまいましたね。'},
    {id:'c',text:'３。すみません、今日[きょう]は もう 帰[かえ]っても いいですか。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Terlambat masuk kelas karena kereta telat: meminta maaf singkat dan memohon izin masuk dengan sopan (入ってもよろしいでしょうか).',en:'Arriving late due to a train delay calls for apologizing and politely asking permission to enter.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'教室[きょうしつ]の 入口[いりぐち]',speakerRole:'学生[がくせい]',listenerRole:'先生[せんせい]',description:'電車[でんしゃ]が 遅[おく]れて 授業[じゅぎょう]に 遅刻[ちこく]しました。教室[きょうしつ]に 入[はい]りたいです。',descriptionTranslation:{id:'Kereta terlambat sehingga kamu telat masuk kuliah. Kamu ingin meminta izin masuk kelas.',en:'Your train was delayed and you arrived late. You want to ask permission to enter the classroom.'},illustration:'classroom-late'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'電車[でんしゃ]が 遅[おく]れて、授業[じゅぎょう]に 遅[おく]れて しまいました。教室[きょうしつ]に 入[はい]るとき、先生[せんせい]に 何[なん]と 言[い]いますか。',translation:{id:'Kamu terlambat masuk kelas karena kereta terlambat. Apa yang kamu katakan kepada guru?',en:'You are late to class because of a train delay. What do you say to the teacher?'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。すみません、電車[でんしゃ]が 遅[おく]れて しまって 遅[おく]れました。入[はい]っても よろしいでしょうか。',translation:{id:'1. Maaf, kereta terlambat sehingga saya telat. Bolehkah saya masuk?',en:'1. Excuse me, my train was delayed so I’m late. May I come in?'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。すみません、先生[せんせい]が 遅[おく]れて しまいましたね。',translation:{id:'2. Maaf, guru yang terlambat ya.',en:'2. Excuse me, you were late, teacher.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。すみません、今日[きょう]は もう 帰[かえ]っても いいですか。',translation:{id:'3. Maaf, apakah hari ini saya boleh langsung pulang?',en:'3. Excuse me, may I go home already today?'}},
   ]},
  },
  {
   id:'N4F3-S3-Q17',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。先生[せんせい]、もっと 速[はや]く 話[はな]してください。'},
    {id:'b',text:'２。すみません、少[すこ]し 速[はや]くて 聞[き]き取[と]れなかったので、もう 一度[いちど] ゆっくり お願[ねが]いできますか。'},
    {id:'c',text:'３。すみません、私[わたし]が 説明[せつめい]して さしあげます。'},
   ],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Meminta guru mengulang penjelasan lebih pelan memakai ungkapan sopan もう一度ゆっくりお願いできますか.',en:'Politely asking a teacher to repeat more slowly uses もう一度ゆっくりお願いできますか.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'教室[きょうしつ]',speakerRole:'学生[がくせい]',listenerRole:'先生[せんせい]',description:'先生[せんせい]の 説明[せつめい]が 少[すこ]し 速[はや]くて 分[わ]かりませんでした。もう 一度[いちど] ゆっくり 言[い]ってほしいです。',descriptionTranslation:{id:'Penjelasan guru agak terlalu cepat sehingga kurang tertangkap. Kamu ingin meminta beliau mengulang lebih pelan.',en:'The teacher’s explanation was a bit too fast to follow. You want to ask them to repeat slowly.'},illustration:'classroom-fast'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'先生[せんせい]の 説明[せつめい]が 少[すこ]し 速[はや]くて 聞[き]き取[と]れませんでした。もう 一度[いちど] ゆっくり 話[はな]してほしいとき、何[なん]と 言[い]いますか。',translation:{id:'Penjelasan guru terlalu cepat dan kurang tertangkap. Apa yang kamu katakan agar diulang lebih pelan?',en:'The teacher spoke too fast to catch. What do you say to ask them to repeat slowly?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。先生[せんせい]、もっと 速[はや]く 話[はな]してください。',translation:{id:'1. Guru, tolong bicara lebih cepat lagi.',en:'1. Teacher, please speak even faster.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。すみません、少[すこ]し 速[はや]くて 聞[き]き取[と]れなかったので、もう 一度[いちど] ゆっくり お願[ねが]いできますか。',translation:{id:'2. Maaf, agak cepat sehingga saya tidak menangkapnya, bisakah diulang sekali lagi dengan pelan?',en:'2. Excuse me, it was a bit fast for me to catch—could you say it once more slowly?'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。すみません、私[わたし]が 説明[せつめい]して さしあげます。',translation:{id:'3. Maaf, saya yang akan menjelaskannya untuk Anda.',en:'3. Excuse me, I will explain it for you.'}},
   ]},
  },
  {
   id:'N4F3-S3-Q18',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。すみません、これを 買[か]わないで ください。'},
    {id:'b',text:'２。すみません、店員[てんいん]さんも 着[き]て みませんか。'},
    {id:'c',text:'３。すみません、こちらを 試着[しちゃく]して みても いいですか。'},
   ],
   answerId:'c',evidenceTurnIds:['c3'],
   explanation:{id:'Meminta izin mencoba pakaian di toko menggunakan 試着してみてもいいですか.',en:'Asking to try on clothes at a shop uses 試着してみてもいいですか.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'服[ふく]の 店[みせ]',speakerRole:'客[きゃく]',listenerRole:'店員[てんいん]',description:'気[き]に 入[い]った ジャケットを 見[み]つけました。サイズが 合[あ]うか 着[き]て みたいです。',descriptionTranslation:{id:'Kamu menemukan jaket yang kamu suka dan ingin mencobanya untuk mengecek ukuran.',en:'You found a jacket you like and want to try it on to check the size.'},illustration:'shop-tryon'},glossary:[{term:'試着',reading:'しちゃく',meaning:{id:'mencoba pakaian',en:'trying on clothes'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'服[ふく]の 店[みせ]で 気[き]に 入[い]った ジャケットを 見[み]つけました。着[き]て みたいとき、店員[てんいん]に 何[なん]と 言[い]いますか。',translation:{id:'Di toko baju kamu menemukan jaket bagus dan ingin mencobanya. Apa yang kamu katakan kepada pelayan?',en:'At a clothing store you find a jacket you like and want to try it on. What do you say?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。すみません、これを 買[か]わないで ください。',translation:{id:'1. Permisi, tolong jangan beli ini.',en:'1. Excuse me, please don’t buy this.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。すみません、店員[てんいん]さんも 着[き]て みませんか。',translation:{id:'2. Permisi, pelayan juga tidak mau coba pakai?',en:'2. Excuse me, won’t you try it on too?'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。すみません、こちらを 試着[しちゃく]して みても いいですか。',translation:{id:'3. Permisi, bolehkah saya mencoba memakai yang ini?',en:'3. Excuse me, may I try this on?'}},
   ]},
  },
  {
   id:'N4F3-S3-Q19',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。すみません、こちら、空[あ]いていますか。'},
    {id:'b',text:'２。すみません、私[わたし]の 席[せき]から 出[で]て ください。'},
    {id:'c',text:'３。すみません、もう 座[すわ]りました。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Menanyakan apakah kursi di samping seseorang di kafe masih kosong memakai こちら、空いていますか.',en:'Asking if a seat at a cafe is open uses こちら、空いていますか.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'カフェ',speakerRole:'客[きゃく]',listenerRole:'隣[となり]の 客[きゃく]',description:'混[こ]んでいる カフェで 空[あ]いていそうな 席[せき]を 見[み]つけました。座[すわ]って いいか 聞[き]きたいです。',descriptionTranslation:{id:'Di kafe yang ramai kamu melihat kursi yang tampaknya kosong dan ingin menanyakan apakah boleh duduk di situ.',en:'In a crowded cafe you spot an open-looking seat and want to ask if it is available.'},illustration:'cafe-seat'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'カフェが 混[こ]んでいます。隣[となり]の 席[せき]が 空[あ]いているか 確認[かくにん]したいとき、何[なん]と 言[い]いますか。',translation:{id:'Kafe sedang ramai. Saat ingin memastikan apakah kursi di sebelah kosong, apa yang kamu katakan?',en:'The cafe is crowded. What do you say to check if the adjacent seat is free?'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。すみません、こちら、空[あ]いていますか。',translation:{id:'1. Permisi, apakah kursi ini kosong?',en:'1. Excuse me, is this seat free?'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。すみません、私[わたし]の 席[せき]から 出[で]て ください。',translation:{id:'2. Permisi, tolong keluar dari kursi saya.',en:'2. Excuse me, please leave my seat.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。すみません、もう 座[すわ]りました。',translation:{id:'3. Permisi, saya sudah duduk.',en:'3. Excuse me, I already sat down.'}},
   ]},
  },
  {
   id:'N4F3-S3-Q20',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。すみません、メニューを 片付[かたづ]けて ください。'},
    {id:'b',text:'２。すみません、英語[えいご]の メニューは ありますか。'},
    {id:'c',text:'３。すみません、今日[きょう]は 閉[し]まっていますか。'},
   ],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Menanyakan ketersediaan menu bahasa Inggris kepada pelayan restoran memakai 英語のメニューはありますか.',en:'Asking a restaurant server for an English menu uses 英語のメニューはありますか.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'レストラン',speakerRole:'客[きゃく]',listenerRole:'店員[てんいん]',description:'日本語[にほんご]の メニューが 難[むずか]しいので、英語[えいご]の メニューが あるか 聞[き]きたいです。',descriptionTranslation:{id:'Menu bahasa Jepangnya agak sulit dibaca, sehingga kamu ingin menanyakan apakah tersedia menu bahasa Inggris.',en:'The Japanese menu is difficult to read, so you want to ask if an English menu is available.'},illustration:'restaurant-menu'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'レストランで 英語[えいご]の メニューが あるか 聞[き]きたいです。店員[てんいん]に 何[なん]と 言[い]いますか。',translation:{id:'Di restoran kamu ingin bertanya apakah ada menu bahasa Inggris. Apa yang dikatakan kepada pelayan?',en:'At a restaurant you want to ask if there is an English menu. What do you say?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。すみません、メニューを 片付[かたづ]けて ください。',translation:{id:'1. Permisi, tolong bereskan menunya.',en:'1. Excuse me, please clear away the menu.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。すみません、英語[えいご]の メニューは ありますか。',translation:{id:'2. Permisi, apakah ada menu bahasa Inggris?',en:'2. Excuse me, do you have an English menu?'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。すみません、今日[きょう]は 閉[し]まっていますか。',translation:{id:'3. Permisi, apakah hari ini tutup?',en:'3. Excuse me, are you closed today?'}},
   ]},
  },

  // --- Mondai 4: Response (8 Q, balanced a/b/c) ---
  {
   id:'N4F3-S3-Q21',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。ええ、とても 助[たす]かります。お願[ねが]いします。'},{id:'b',text:'２。ええ、私[わたし]が 手伝[てつだ]って さしあげます。'},{id:'c',text:'３。いいえ、重[おも]くありませんでした。'}],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Menerima tawaran bantuan membawa barang berat (重そうですね、持ちましょうか) secara ramah dan sopan: ええ、とても助かります。お願いします.',en:'Graciously accepting an offer to help carry heavy bags uses とても助かります。お願いします.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'male',section:'dialogue',text:'その 荷物[にもつ]、重[おも]そうですね。一[ひと]つ 持[も]ちましょうか。',translation:{id:'Barang bawaan itu tampak berat ya. Mau saya bantu bawakan satu?',en:'Those bags look heavy. Shall I carry one for you?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。ええ、とても 助[たす]かります。お願[ねが]いします。',translation:{id:'1. Ya, sangat terbantu. Tolong ya.',en:'1. Yes, that would be a big help. Thank you.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。ええ、私[わたし]が 手伝[てつだ]って さしあげます。',translation:{id:'2. Ya, saya bantu untuk Anda (terbalik).',en:'2. Yes, I will help you (reversed).'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。いいえ、重[おも]くありませんでした。',translation:{id:'3. Tidak, tadi tidak berat (tense kurang tepat).',en:'3. No, it wasn’t heavy (wrong tense).'}},
   ]},
  },
  {
   id:'N4F3-S3-Q22',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。はい、私[わたし]が 召[め]し上[あ]がります。'},{id:'b',text:'２。はい、ぜひ いただきます。'},{id:'c',text:'３。はい、どうぞ ご遠慮[えんりょ]ください。'}],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Ditawari kue oleh tuan rumah (お菓子を召し上がってください), diri sendiri menjawab dengan kenjōgo いただきます (bukan sonkeigo 召し上がります).',en:'Accepting offered sweets uses humble いただきます (not respectful 召し上がります for oneself).'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'female',section:'dialogue',text:'おいしい ケーキを 買[か]ってきたんですよ。どうぞ 召[め]し上[あ]がって ください。',translation:{id:'Saya beli kue enak lho. Silakan dinikmati.',en:'I bought some delicious cake. Please help yourself.'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。はい、私[わたし]が 召[め]し上[あ]がります。',translation:{id:'1. Ya, saya menikmati (salah memakai sonkeigo untuk diri sendiri).',en:'1. Yes, I will respectfully partake (misused honorific).'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。はい、ぜひ いただきます。',translation:{id:'2. Ya, dengan senang hati saya terima/nikmati.',en:'2. Yes, thank you very much, I’d love some.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。はい、どうぞ ご遠慮[えんりょ]ください。',translation:{id:'3. Ya, silakan Anda sungkan/menahan diri.',en:'3. Yes, please refrain.'}},
   ]},
  },
  {
   id:'N4F3-S3-Q23',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。はい、もう 届[とど]いて しまいました。'},{id:'b',text:'２。いいえ、まだ 送[おく]って ください。'},{id:'c',text:'３。あ、すみません。今[いま] すぐ お送[おく]りします。'}],
   answerId:'c',evidenceTurnIds:['c3'],
   explanation:{id:'Saat diingatkan bahwa berkas belum terkirim, respons kerja yang tepat adalah segera meminta maaf dan mengirimkannya (今すぐお送りします).',en:'When reminded a file hasn’t been sent yet, apologizing and sending it right away (今すぐお送りします) is natural.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'male',section:'dialogue',text:'森[もり]さん、さっき お願[ねが]いした メール、まだ 届[とど]いて いないんですが。',translation:{id:'Mori, email yang saya minta tadi belum masuk nih.',en:'Mori, the email I asked for earlier hasn’t arrived yet.'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。はい、もう 届[とど]いて しまいました。',translation:{id:'1. Ya, sudah terlanjur sampai.',en:'1. Yes, it unfortunately arrived.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。いいえ、まだ 送[おく]って ください。',translation:{id:'2. Tidak, tolong masih kirim.',en:'2. No, please still send.'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。あ、すみません。今[いま] すぐ お送[おく]りします。',translation:{id:'3. Oh maaf! Saya kirimkan sekarang juga.',en:'3. Oh, I’m sorry! I’ll send it right away.'}},
   ]},
  },
  {
   id:'N4F3-S3-Q24',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。それは 残念[ざんねん]ですね。また 今度[こんど] ぜひ。'},{id:'b',text:'２。おめでとうございます。楽[たの]しみですね。'},{id:'c',text:'３。どういたしまして。気[き]に しないで ください。'}],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Merespons teman yang batal ikut makan malam karena urusan mendadak: それは残念ですね。また今度ぜひ (Sayang sekali ya, lain kali pasti ya).',en:'Responding to a friend who must cancel dinner plans uses それは残念ですね。また今度ぜひ.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'female',section:'dialogue',text:'ごめんなさい、今夜[こんや] 急[きゅう]な 用事[ようじ]が できて、食事会[しょくじかい]に 行[い]けなくなりました。',translation:{id:'Maaf ya, malam ini ada urusan mendadak jadi tidak bisa ikut acara makan malam.',en:'I’m sorry, an urgent errand came up tonight and I can’t make it to dinner.'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。それは 残念[ざんねん]ですね。また 今度[こんど] ぜひ。',translation:{id:'1. Sayang sekali ya. Lain kali pasti ikut ya.',en:'1. That’s too bad. Definitely next time.'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。おめでとうございます。楽[たの]しみですね。',translation:{id:'2. Selamat ya. Tidak sabar menantikannya.',en:'2. Congratulations. Looking forward to it.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。どういたしまして。気[き]に しないで ください。',translation:{id:'3. Sama-sama. Tidak usah dipikirkan.',en:'3. You’re welcome. Don’t worry.'}},
   ]},
  },
  {
   id:'N4F3-S3-Q25',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。はい、あちらに いらっしゃいます。'},{id:'b',text:'２。すみません、今[いま] 席[せき]を 外[はず]して おります。'},{id:'c',text:'３。はい、私[わたし]が 申[もう]しました。'}],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Dalam telepon bisnis, saat rekan/atasan sedang tidak di meja kerjanya digunakan ungkapan baku 今席を外しております.',en:'In Japanese business phone etiquette, “stepped away from their desk” is 今席を外しております.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[{term:'席を外す',reading:'せきをはずす',meaning:{id:'sedang meninggalkan tempat duduk',en:'to step away from one’s desk'}}],turns:[
    {id:'t1',role:'male',section:'dialogue',text:'もしもし、営業部[えいぎょうぶ]の 高橋[たかはし]さんを お願[ねが]いできますか。',translation:{id:'Halo, bisakah saya berbicara dengan Pak Takahashi dari divisi penjualan?',en:'Hello, may I speak with Mr. Takahashi in Sales?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。はい、あちらに いらっしゃいます。',translation:{id:'1. Ya, beliau di sebelah sana (tidak cocok untuk telepon bisnis & sonkeigo untuk internal).',en:'1. Yes, he is over there (wrong phone/keigo etiquette).'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。すみません、今[いま] 席[せき]を 外[はず]して おります。',translation:{id:'2. Mohon maaf, saat ini beliau sedang meninggalkan mejanya.',en:'2. I’m sorry, he has stepped away from his desk at the moment.'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。はい、私[わたし]が 申[もう]しました。',translation:{id:'3. Ya, saya yang mengatakannya.',en:'3. Yes, I said so.'}},
   ]},
  },
  {
   id:'N4F3-S3-Q26',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。はい、もう 済[す]みましたから 結構[けっこう]です。'},{id:'b',text:'２。いいえ、まだ 買[か]いませんでした。'},{id:'c',text:'３。ありがとうございます。おかげさまで すっかり 良[よ]くなりました。'}],
   answerId:'c',evidenceTurnIds:['c3'],
   explanation:{id:'Ditanya kabar kesehatan setelah sakit (お体の方はもう大丈夫ですか), jawaban sopan yang alami adalah おかげさまですっかり良くなりました.',en:'Responding to concern about recovery naturally uses おかげさまですっかり良くなりました.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'female',section:'dialogue',text:'先週[せんしゅう] お休[やす]みだったそうですが、お体[からだ]の 調子[ちょうし]は もう 大丈夫[だいじょうぶ]ですか。',translation:{id:'Kabarnya minggu lalu izin sakit ya, apakah kondisi badan Anda sudah baik-baik saja sekarang?',en:'I heard you were out sick last week—are you feeling better now?'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。はい、もう 済[す]みましたから 結構[けっこう]です。',translation:{id:'1. Ya, sudah selesai jadi cukup.',en:'1. Yes, it’s finished so no thank you.'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。いいえ、まだ 買[か]いませんでした。',translation:{id:'2. Tidak, belum saya beli.',en:'2. No, I haven’t bought it yet.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。ありがとうございます。おかげさまで すっかり 良[よ]くなりました。',translation:{id:'3. Terima kasih. Berkat doa Anda saya sudah sembuh total.',en:'3. Thank you. Thankfully I have completely recovered.'}},
   ]},
  },
  {
   id:'N4F3-S3-Q27',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。はい、ぜひ よろしく お願[ねが]いします。'},{id:'b',text:'２。いいえ、そんな ことは ありません。'},{id:'c',text:'３。はい、お疲[つか]れさまでした。'}],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Saat seseorang menawarkan menyampaikan salam atau mengirimkan info (後でメールで送りましょうか), jawaban sopan menerima adalah はい、ぜひよろしくお願いします.',en:'Accepting an offer to email details uses はい、ぜひよろしくお願いします.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'male',section:'dialogue',text:'今日[きょう] 撮[と]った 写真[しゃしん]、あとで メールで お送[おく]りしましょうか。',translation:{id:'Foto-foto yang kita ambil hari ini, mau saya kirimkan lewat email nanti?',en:'Shall I email you the photos we took today later?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。はい、ぜひ よろしく お願[ねが]いします。',translation:{id:'1. Ya, tentu, terima kasih banyak sebelumnya.',en:'1. Yes, please—I’d love that.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。いいえ、そんな ことは ありません。',translation:{id:'2. Tidak, sama sekali tidak begitu (untuk pujian).',en:'2. No, not at all (used for compliments).'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。はい、お疲[つか]れさまでした。',translation:{id:'3. Ya, terima kasih kerja kerasnya.',en:'3. Yes, good work today.'}},
   ]},
  },
  {
   id:'N4F3-S3-Q28',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。はい、今[いま] すぐ 行[い]って まいります。'},{id:'b',text:'２。はい、承知[しょうち]いたしました。すぐ 確認[かくにん]いたします。'},{id:'c',text:'３。いいえ、よく 分[わ]かりました。'}],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Menerima instruksi kerja dari atasan untuk mengecek dokumen secara profesional menggunakan 承知いたしました (Baik, saya mengerti).',en:'Professionally acknowledging a manager’s request to check a document uses 承知いたしました.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[{term:'承知する',reading:'しょうちする',meaning:{id:'mengerti / siap melaksanakan (formal)',en:'to acknowledge / understood (formal)'}}],turns:[
    {id:'t1',role:'female',section:'dialogue',text:'すみませんが、この 見積書[みつもりしょ]の 数字[すうじ]、もう 一度[いちど] 確認[かくにん]して いただけますか。',translation:{id:'Maaf, bisakah Anda mengecek sekali lagi angka di surat penawaran ini?',en:'Excuse me, could you double-check the figures on this estimate?'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。はい、今[いま] すぐ 行[い]って まいります。',translation:{id:'1. Ya, saya segera pergi dan kembali (tidak nyambung dengan mengecek angka).',en:'1. Yes, I’ll go right now (doesn’t match checking figures).'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。はい、承知[しょうち]いたしました。すぐ 確認[かくにん]いたします。',translation:{id:'2. Baik, siap saya laksanakan. Akan segera saya periksa.',en:'2. Certainly. I will check it right away.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。いいえ、よく 分[わ]かりました。',translation:{id:'3. Tidak, saya paham sekali (bertentangan).',en:'3. No, I understood well (contradictory).'}},
   ]},
  },
 ],
};
