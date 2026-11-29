import {MONDAI_LABELS,makeSections} from '../shared.mjs';

export default {
 id:'N4-FULL-02',
 format:'full',
 title:{id:'Simulasi Penuh JLPT N4 · Paket 02',en:'JLPT N4 Full Mock Exam · Pack 02'},
 subtitle:{id:'Format & jumlah soal persis JLPT N4 resmi incl. 用法 (115 menit · 85 soal · 28+29+28)',en:'Exact official JLPT N4 structure & counts incl. 用法 (115 min · 85 questions · 28+29+28)'},
 summary:{
  id:'Simulasi penuh JLPT N4 berjumlah tepat 85 soal sesuai ujian resmi Japan Foundation/JEES: 28 文字・語彙 (termasuk 4 言い換え類義 kalimat utuh + 4 用法 Word Usage), 29 文法・読解, dan 28 聴解 lengkap audio offline.',
  en:'Full JLPT N4 mock exam matching exact official Japan Foundation/JEES counts (85 questions): 28 Vocabulary/Kanji (full-sentence paraphrases + 4 用法 Word Usage), 29 Grammar/Reading, and 28 Listening with offline audio.',
 },
 sections:makeSections({mojiSec:25*60,bunpouSec:55*60,choukaiSec:35*60}),
 clozePassages:[
  {
   id:'N4-F02-CLZ1',
   title:'コラム：町[まち]の古本屋[ふるほんや]',
   intro:'次の文章を読んで、【1】から【4】に入る最もよいものを選んでください。',
   paragraphs:[
    '最近[さいきん]、インターネットで本[ほん]を買[か]う人[ひと]が増[ふ]えているが、私[わたし]は駅[えき]の近[ちか]くにある小[ちい]さな古本屋[ふるほんや]に通[かよ]うのが好[す]きだ。',
    'その店[みせ]は三十年[さんじゅうねん]以上[いじょう]前[まえ]に開[ひら]かれた【1】、棚[たな]には昔[むかし]の小説[しょうせつ]や写真集[しゃしんしゅう]がぎっしり並[なら]んでいる。探[さが]していた本[ほん]だけでなく、思[おも]いがけない面白[おもしろ]い本[ほん]に出会[であ]う【2】もある。',
    '先日[せんじつ]も、雨[あめ]の日[ひ]にふらっと立[た]ち寄[よ]った【3】、ずっと読[よ]みたかった旅行記[りょこうき]を見[み]つけた。店主[てんしゅ]のおじいさんに「いい本[ほん]を選[えら]んだね」と声[こえ]をかけられて、うれしくなった。これからもこの店[みせ]がずっと続[つづ]いて【4】と思[おも]っている。',
   ],
   fullTranslation:{
    id:'Belakangan makin banyak orang membeli buku lewat internet, tetapi saya suka mengunjungi toko buku bekas kecil dekat stasiun. Konon toko itu dibuka lebih dari 30 tahun lalu, dan di raknya berjajar penuh novel lama dan buku foto. Tidak hanya buku yang dicari, ada kalanya juga bertemu buku menarik yang tak terduga. Beberapa hari lalu pun, ketika saya mampir sepintas di hari hujan, saya menemukan buku catatan perjalanan yang sejak lama ingin saya baca. Disapa oleh kakek pemilik toko, "Pilihan bukumu bagus," membuat saya senang. Saya berharap toko ini terus berlanjut ke depannya.',
    en:'Lately more people buy books online, yet I love visiting a small used bookstore near the station. Apparently it opened over 30 years ago, and its shelves are packed with classic novels and photo books. Sometimes you even stumble across unexpected treasures. The other day, when I stopped by on a rainy day, I found a travelogue I had long wanted to read. The elderly owner told me I made a great choice, which made me happy. I hope this shop continues for years to come.',
   },
  },
 ],
 readingPassages:[
  {
   id:'N4-F02-RD1',
   kind:'short',
   title:'お知らせ：社員[しゃいん]食堂[しょくどう]のメニュー変更[へんこう]',
   documentLabel:'社内通知',
   blocks:[
    {
     type:'paragraph',
     sentences:[
      {id:'s1',ja:'来月[らいげつ]一日[ついたち]から、社員[しゃいん]食堂[しょくどう]の昼食[ちゅうしょく]に「野菜[やさい]たっぷり定食[ていしょく]」が加[くわ]わります。',translation:{id:'Mulai tanggal 1 bulan depan, "Paket Penuh Sayur" akan ditambahkan ke menu makan siang kantin kantor.',en:'Starting the 1st of next month, a “Veggie-Rich Set Meal” joins the cafeteria lunch menu.'}},
      {id:'s2',ja:'また、これまで通[どお]り毎日[まいにち]午後[ごご]一時[いちじ]半[はん]まで営業[えいぎょう]しますが、新[あたら]しい定食[ていしょく]は一日[いちにち]三十食[さんじゅっしょく]限定[げんてい]ですので、早[はや]めにご利用[りよう]ください。',translation:{id:'Selain itu jam buka tetap sampai 13:30 setiap hari, namun paket baru dibatasi 30 porsi per hari sehingga harap datang lebih awal.',en:'Hours remain until 1:30 PM daily, but the new set is limited to 30 servings per day, so please come early.'}},
     ],
    },
   ],
   glossary:[{term:'限定',reading:'げんてい',meaning:{id:'terbatas',en:'limited'}}],
   fullTranslation:{
    id:'Pemberitahuan Kantin Kantor: Mulai tanggal 1 bulan depan hadir menu baru "Paket Penuh Sayur" terbatas 30 porsi per hari. Jam buka tetap sampai pukul 13:30.',
    en:'Cafeteria Notice: A new “Veggie-Rich Set Meal” launches on the 1st of next month, limited to 30 servings/day. Closing time remains 1:30 PM.',
   },
  },
  {
   id:'N4-F02-RD2',
   kind:'short',
   title:'メール：見学[けんがく]のお礼[れい]',
   documentLabel:'メール',
   header:{to:'青木[あおき]様[さま]',from:'林[はやし]',subject:'昨日[きのう]のお礼[れい]'},
   blocks:[
    {
     type:'paragraph',
     sentences:[
      {id:'s1',ja:'昨日[きのう]はお忙[いそが]しい中[なか]、工場[こうじょう]をご案内[あんない]いただき、誠[まこと]にありがとうございました。',translation:{id:'Terima kasih banyak telah memandu kami berkeliling pabrik kemarin di tengah kesibukan Anda.',en:'Thank you very much for guiding us around the factory yesterday despite your busy schedule.'}},
      {id:'s2',ja:'実際[じっさい]に作[つく]っている様子[ようす]を拝見[はいけん]でき、大変[たいへん]勉強[べんきょう]になりました。',translation:{id:'Dapat melihat langsung proses pembuatannya menjadi pembelajaran yang sangat berharga.',en:'Being able to observe the actual production process was hugely educational.'}},
      {id:'s3',ja:'昨日[きのう]撮[と]らせていただいた写真[しゃしん]は、社内[しゃない]の報告書[ほうこくしょ]にだけ使[つか]わせていただきます。',translation:{id:'Foto yang telah diizinkan saya ambil kemarin hanya akan saya gunakan untuk laporan internal perusahaan.',en:'The photos you allowed me to take yesterday will be used strictly for our internal report.'}},
     ],
    },
   ],
   glossary:[{term:'拝見する',reading:'はいけんする',meaning:{id:'melihat (bentuk merendah kenjōgo)',en:'to view (humble)'}}],
   fullTranslation:{
    id:'Kepada Pak Aoki (dari Hayashi): Terima kasih banyak telah memandu kami di pabrik kemarin. Melihat proses produksi langsung sangat bermanfaat. Foto yang diizinkan kami ambil hanya akan digunakan untuk laporan internal perusahaan.',
    en:'To Mr. Aoki (from Hayashi): Thank you for touring us through the factory yesterday. Seeing production firsthand was very informative. The photos we took will be used solely in our internal report.',
   },
  },
  {
   id:'N4-F02-RD3',
   kind:'short',
   title:'掲示[けいじ]：マンションのエレベーター点検[てんけん]',
   documentLabel:'お知らせ',
   blocks:[
    {
     type:'paragraph',
     sentences:[
      {id:'s1',ja:'来週[らいしゅう]の水曜日[すいようび]、午前[ごぜん]十時[じゅうじ]から正午[しょうご]まで、エレベーターの安全[あんぜん]点検[てんけん]を行[おこな]います。',translation:{id:'Rabu minggu depan pukul 10:00 sampai 12:00 siang akan dilakukan pemeriksaan keamanan lift.',en:'Elevator safety inspection will take place next Wednesday from 10:00 AM to noon.'}},
      {id:'s2',ja:'その間[あいだ]はエレベーターが止[と]まりますので、階段[かいだん]をご利用[りよう]ください。',translation:{id:'Selama waktu tersebut lift berhenti, jadi harap gunakan tangga.',en:'Elevators will be out of service during that time; please use the stairs.'}},
      {id:'s3',ja:'作業[さぎょう]が早[はや]く終[お]わった場合[ばあい]は、正午[しょうご]前[まえ]でも運転[うんてん]を再開[さいかい]します。',translation:{id:'Jika pekerjaan selesai lebih cepat, operasional akan dilanjutkan kembali meski sebelum pukul 12:00.',en:'If work finishes early, service will resume even before noon.'}},
     ],
    },
   ],
   glossary:[{term:'再開',reading:'さいかい',meaning:{id:'memulai kembali',en:'resumption'}}],
   fullTranslation:{
    id:'Pengumuman Apartemen: Rabu depan pukul 10:00–12:00 ada pemeriksaan lift. Selama itu lift berhenti, silakan pakai tangga. Jika selesai lebih cepat, lift langsung dioperasikan lagi sebelum jam 12.',
    en:'Apartment Notice: Elevator inspection next Wednesday 10:00 AM–12:00 PM. Use stairs during maintenance. Service resumes early if work completes ahead of schedule.',
   },
  },
  {
   id:'N4-F02-RD4',
   kind:'medium',
   title:'新聞[しんぶん]記事[きじ]：小学生[しょうがくせい]が教[おし]えるスマホ教室[きょうしつ]',
   documentLabel:'新聞記事',
   header:{date:'10月[がつ]18日[じゅうはちにち]・地域面[ちいきめん]'},
   blocks:[
    {
     type:'paragraph',
     sentences:[
      {id:'s1',ja:'みどり市[し]の公民館[こうみんかん]で、毎月[まいつき]一回[いっかい]、お年寄[としよ]り向[む]けのスマートフォン教室[きょうしつ]が開[ひら]かれている。',translation:{id:'Di balai warga Kota Midori, sebulan sekali digelar kelas smartphone untuk lansia.',en:'Once a month at Midori City Community Center, a smartphone class is held for seniors.'}},
      {id:'s2',ja:'珍[めずら]しいのは、先生[せんせい]役[やく]を地元[じもと]の小学生[しょうがくせい]たちが務[つと]めていることだ。',translation:{id:'Yang unik adalah peran gurunya dijalankan oleh anak-anak SD setempat.',en:'What makes it unusual is that local elementary students serve as the teachers.'}},
     ],
    },
    {
     type:'paragraph',
     sentences:[
      {id:'s3',ja:'この教室[きょうしつ]は二年前[にねんまえ]、「家族[かぞく]に聞[き]くとすぐ怒[おこ]られてしまう」というお年寄[としよ]りの声[こえ]をきっかけに始[はじ]められた。',translation:{id:'Kelas ini dimulai dua tahun lalu dipicu keluhan para lansia yang sering dimarahi jika bertanya kepada keluarga sendiri.',en:'The class began two years ago after seniors remarked that asking their own family often led to frustration.'}},
      {id:'s4',ja:'子どもたちは写真[しゃしん]の送[おく]り方[かた]や地図[ちず]の見方[みかた]を、何度[なんど]聞[き]かれても笑顔[えがお]で丁寧[ていねい]に教[おし]えてくれるという。',translation:{id:'Konon anak-anak itu selalu tersenyum dan mengajari cara mengirim foto atau melihat peta dengan sabar meski ditanya berkali-kali.',en:'The children patiently teach how to send photos and read maps with a smile, no matter how many times they are asked.'}},
     ],
    },
    {
     type:'paragraph',
     sentences:[
      {id:'s5',ja:'参加[さんか]した七十代[ななじゅうだい]の女性[じょせい]は「スマホが使[つか]えるようになっただけでなく、子どもたちと話[はな]すのが毎月[まいつき]の楽[たの]しみになった」と話[はな]していた。',translation:{id:'Seorang peserta wanita berusia 70-an berkata, "Bukan hanya jadi bisa memakai smartphone, mengobrol dengan anak-anak pun jadi hal yang dinantikan tiap bulan."',en:'A participant in her 70s said, “Not only did I learn to use my smartphone, chatting with the children has become something I look forward to every month.”'}},
     ],
    },
   ],
   glossary:[
    {term:'公民館',reading:'こうみんかん',meaning:{id:'balai warga / pusat komunitas',en:'community center'}},
    {term:'きっかけ',reading:'きっかけ',meaning:{id:'pemicu / awal mula',en:'trigger / catalyst'}},
   ],
   fullTranslation:{
    id:'Berita Koran (18 Okt): Di balai warga Kota Midori sebulan sekali dibuka kelas smartphone untuk lansia dengan guru anak-anak SD setempat. Kelas ini berawal 2 tahun lalu karena banyak lansia merasa dimarahi saat bertanya ke keluarga. Anak-anak dengan sabar mengajari kirim foto dan peta. Peserta lansia senang bukan hanya bisa memakai smartphone tetapi juga menantikan obrolan bulanan dengan anak-anak.',
    en:'Local News (Oct 18): Midori City holds a monthly senior smartphone class taught by local elementary students. Started two years ago because seniors felt scolded when asking family, the kids patiently teach photo sharing and maps. Seniors enjoy both the new skills and chatting with the kids.',
   },
  },
  {
   id:'N4-F02-RD5',
   kind:'info',
   title:'山川[やまかわ]温泉[おんせん] 日帰[ひがえ]りプラン案内[あんない]',
   documentLabel:'パンフレット',
   blocks:[
    {
     type:'table',
     caption:'日帰[ひがえ]り入浴[にゅうよく]プラン',
     headers:['プラン','内容[ないよう]','平日[へいじつ]','土日祝[どにちしゅく]'],
     rows:[
      {id:'r1',cells:['A 温泉[おんせん]のみ','入浴[にゅうよく]＋タオル貸出[かしだし]','1,000円[えん]','1,300円[えん]'],translation:{id:'Plan A (Onsen saja): Mandi + pinjam handuk · Hari biasa 1.000 / Akhir pekan 1.300 yen',en:'Plan A (Bath only): Bath + towel rental · Weekday 1,000 / Weekend 1,300 yen'}},
      {id:'r2',cells:['B 食事[しょくじ]付[つ]き','入浴[にゅうよく]＋昼食[ちゅうしょく]＋タオル','2,400円[えん]','2,800円[えん]'],translation:{id:'Plan B (Dengan makan): Mandi + makan siang + handuk · Hari biasa 2.400 / Akhir pekan 2.800 yen',en:'Plan B (With lunch): Bath + lunch + towel · Weekday 2,400 / Weekend 2,800 yen'}},
      {id:'r3',cells:['C 個室[こしつ]付[つ]き','入浴[にゅうよく]＋昼食[ちゅうしょく]＋個室[こしつ](3時間[じかん])','4,000円[えん]','4,600円[えん]'],translation:{id:'Plan C (Ruang pribadi): Mandi + makan siang + ruang pribadi 3 jam · 4.000 / 4.600 yen',en:'Plan C (Private room): Bath + lunch + 3h private room · 4,000 / 4,600 yen'}},
     ],
    },
    {
     type:'notice-box',
     heading:'ご予約[よやく]・送迎[そうげい]バス',
     sentences:[
      {id:'n1',ja:'プランBとCは前日[ぜんじつ]の午後[ごご]五時[ごじ]までに予約[よやく]が必要[ひつよう]です（プランAは予約[よやく]不要[ふよう]）。',translation:{id:'Plan B dan C wajib reservasi paling lambat pukul 17:00 sehari sebelumnya (Plan A tidak perlu reservasi).',en:'Plans B and C require booking by 5:00 PM the day before (Plan A needs no reservation).'}},
      {id:'n2',ja:'山川[やまかわ]駅[えき]からの無料[むりょう]送迎[そうげい]バスは、予約[よやく]した方[かた]のみ利用[りよう]できます。',translation:{id:'Bus antar-jemput gratis dari Stasiun Yamakawa hanya dapat digunakan oleh peserta yang telah melakukan reservasi.',en:'The free shuttle bus from Yamakawa Station is only for guests with reservations.'}},
     ],
    },
   ],
   glossary:[{term:'日帰り',reading:'ひがえり',meaning:{id:'perjalanan pulang-hari (tanpa menginap)',en:'day trip'}}],
   fullTranslation:{
    id:'Panduan Wisata Pulang-Hari Onsen Yamakawa: Plan A (mandi+handuk) 1.000/1.300 yen (tanpa reservasi); Plan B (mandi+makan siang+handuk) 2.400/2.800 yen; Plan C (+ruang pribadi 3 jam) 4.000/4.600 yen. Plan B & C wajib reservasi sebelum jam 17:00 H-1. Bus antar-jemput gratis dari stasiun hanya untuk yang reservasi.',
    en:'Yamakawa Onsen Day Plans: Plan A (bath+towel) 1,000/1,300 yen (no booking); Plan B (+lunch) 2,400/2,800; Plan C (+3h private room) 4,000/4,600. Plans B & C require booking by 5:00 PM the day prior. Free station shuttle is for booked guests only.',
   },
  },
 ],
 questions:[
  // ===== SECTION 1: MOJI/GOI (28 Q: 7 + 5 + 8 + 4 + 4 word-usage) =====
  {id:'N4F2-S1-Q01',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'この図書館では特別な展覧会が開かれています。',underlinedTarget:'特別',options:[{id:'a',text:'とくべつ'},{id:'b',text:'どくべつ'},{id:'c',text:'とくへつ'},{id:'d',text:'とうべつ'}],answerId:'a',explanation:{id:'「特別」 (istimewa/khusus) dibaca とくべつ.',en:'特別 (special) is read とくべつ.'}},
  {id:'N4F2-S1-Q02',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'日本での生活はとても楽しい経験になりました。',underlinedTarget:'経験',options:[{id:'a',text:'けいげん'},{id:'b',text:'けいけん'},{id:'c',text:'きょうけん'},{id:'d',text:'けけん'}],answerId:'b',explanation:{id:'「経験」 (pengalaman) dibaca けいけん.',en:'経験 (experience) is read けいけん.'}},
  {id:'N4F2-S1-Q03',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'道が分からないので、地図を確かめました。',underlinedTarget:'確かめ',options:[{id:'a',text:'たしかめ'},{id:'b',text:'きかめ'},{id:'c',text:'あきらめ'},{id:'d',text:'あつめ'}],answerId:'a',explanation:{id:'「確かめる」 (memastikan) dibaca たしかめる.',en:'確かめる (to confirm/verify) is read たしかめる.'}},
  {id:'N4F2-S1-Q04',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'急な用事ができて出席できなくなりました。',underlinedTarget:'用事',options:[{id:'a',text:'ようじ'},{id:'b',text:'ゆうじ'},{id:'c',text:'ようこと'},{id:'d',text:'よじ'}],answerId:'a',explanation:{id:'「用事」 (urusan/keperluan) dibaca ようじ.',en:'用事 (errand/business) is read ようじ.'}},
  {id:'N4F2-S1-Q05',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'この地方は冬になると雪がたくさん降ります。',underlinedTarget:'地方',options:[{id:'a',text:'ちかた'},{id:'b',text:'ちほう'},{id:'c',text:'じほう'},{id:'d',text:'ちぽう'}],answerId:'b',explanation:{id:'「地方」 (daerah/wilayah) dibaca ちほう.',en:'地方 (region/district) is read ちほう.'}},
  {id:'N4F2-S1-Q06',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'兄は大学で経済の研究をしています。',underlinedTarget:'研究',options:[{id:'a',text:'けんくう'},{id:'b',text:'げんきゅう'},{id:'c',text:'けんきゅう'},{id:'d',text:'けんきゅ'}],answerId:'c',explanation:{id:'「研究」 (penelitian) dibaca けんきゅう.',en:'研究 (research) is read けんきゅう.'}},
  {id:'N4F2-S1-Q07',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'この橋は石で造られた丈夫な橋です。',underlinedTarget:'丈夫',options:[{id:'a',text:'じょうふ'},{id:'b',text:'しょうぶ'},{id:'c',text:'じょぶ'},{id:'d',text:'じょうぶ'}],answerId:'d',explanation:{id:'「丈夫」 (kuat/kokoh) dibaca じょうぶ.',en:'丈夫 (sturdy/durable) is read じょうぶ.'}},

  {id:'N4F2-S1-Q08',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'かいぎのばしょが決まりました。',underlinedTarget:'ばしょ',options:[{id:'a',text:'場所'},{id:'b',text:'場戸'},{id:'c',text:'揚所'},{id:'d',text:'湯所'}],answerId:'a',explanation:{id:'ばしょ (tempat/lokasi) ditulis 場所.',en:'ばしょ (place) is written 場所.'}},
  {id:'N4F2-S1-Q09',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'ちかくのスーパーでやさいを買いました。',underlinedTarget:'やさい',options:[{id:'a',text:'野採'},{id:'b',text:'野菜'},{id:'c',text:'屋菜'},{id:'d',text:'夜菜'}],answerId:'b',explanation:{id:'やさい (sayuran) ditulis 野菜.',en:'やさい (vegetables) is written 野菜.'}},
  {id:'N4F2-S1-Q10',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'そのもんだいは少しむずかしいです。',underlinedTarget:'もんだい',options:[{id:'a',text:'問代'},{id:'b',text:'聞題'},{id:'c',text:'問題'},{id:'d',text:'門題'}],answerId:'c',explanation:{id:'もんだい (masalah/soal) ditulis 問題.',en:'もんだい (question/problem) is written 問題.'}},
  {id:'N4F2-S1-Q11',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'ゆうがたに雨がやみました。',underlinedTarget:'ゆうがた',options:[{id:'a',text:'夕方'},{id:'b',text:'夕形'},{id:'c',text:'多方'},{id:'d',text:'名方'}],answerId:'a',explanation:{id:'ゆうがた (senja/sore) ditulis 夕方.',en:'ゆうがた (evening) is written 夕方.'}},
  {id:'N4F2-S1-Q12',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'新しいくうこうはとても広いです。',underlinedTarget:'くうこう',options:[{id:'a',text:'空校'},{id:'b',text:'空港'},{id:'c',text:'空工'},{id:'d',text:'公港'}],answerId:'b',explanation:{id:'くうこう (bandara) ditulis 空港.',en:'くうこう (airport) is written 空港.'}},

  {id:'N4F2-S1-Q13',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'この靴は軽くて歩きやすいので、旅行に（　　）です。',options:[{id:'a',text:'ぴったり'},{id:'b',text:'びっくり'},{id:'c',text:'がっかり'},{id:'d',text:'さっぱり'}],answerId:'a',explanation:{id:'ぴったり berarti "pas/cocok sekali" untuk perjalanan.',en:'ぴったり means “a perfect fit/ideal” for travel.'}},
  {id:'N4F2-S1-Q14',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'試合に負けてしまって、本当に（　　）です。',options:[{id:'a',text:'安心'},{id:'b',text:'残念'},{id:'c',text:'丁寧'},{id:'d',text:'親切'}],answerId:'b',explanation:{id:'残念 (disayangkan/kecewa) cocok untuk perasaan kalah bertanding.',en:'残念 (regrettable/disappointing) fits losing a match.'}},
  {id:'N4F2-S1-Q15',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'大切な約束を（　　）ように、手帳に書いておきます。',options:[{id:'a',text:'守る'},{id:'b',text:'破る'},{id:'c',text:'落とす'},{id:'d',text:'直す'}],answerId:'a',explanation:{id:'Menepati janji dalam bahasa Jepang adalah 約束を守る.',en:'Keeping a promise is 約束を守る.'}},
  {id:'N4F2-S1-Q16',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'駅まで走る（　　）がなかったので、タクシーに乗りました。',options:[{id:'a',text:'予定'},{id:'b',text:'余裕'},{id:'c',text:'習慣'},{id:'d',text:'理由'}],answerId:'b',explanation:{id:'余裕がない berarti tidak ada kelonggaran (waktu/tenaga).',en:'余裕がない means having no margin/room to spare.'}},
  {id:'N4F2-S1-Q17',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'この機械はボタンを一つ押すだけで（　　）に動きます。',options:[{id:'a',text:'自動'},{id:'b',text:'自由'},{id:'c',text:'自分'},{id:'d',text:'自然'}],answerId:'a',explanation:{id:'自動に動く berarti bergerak secara otomatis.',en:'自動 means automatic.'}},
  {id:'N4F2-S1-Q18',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'テストの結果が（　　）で、昨夜はよく眠れませんでした。',options:[{id:'a',text:'心配'},{id:'b',text:'安心'},{id:'c',text:'熱心'},{id:'d',text:'感心'}],answerId:'a',explanation:{id:'心配 (khawatir) sesuai dengan tidak bisa tidur memikirkan hasil ujian.',en:'心配 (worried) explains not sleeping well over test results.'}},
  {id:'N4F2-S1-Q19',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'会議が始まる前に、全員の意見を（　　）おきましょう。',options:[{id:'a',text:'集めて'},{id:'b',text:'捨てて'},{id:'c',text:'壊して'},{id:'d',text:'倒して'}],answerId:'a',explanation:{id:'Mengumpulkan pendapat peserta adalah 意見を集める.',en:'Collecting everyone’s opinions is 意見を集める.'}},
  {id:'N4F2-S1-Q20',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'風邪をひかないように、毎日（　　）睡眠をとっています。',options:[{id:'a',text:'十分'},{id:'b',text:'半分'},{id:'c',text:'自分'},{id:'d',text:'気分'}],answerId:'a',explanation:{id:'十分な睡眠 berarti tidur yang cukup.',en:'十分 means sufficient/adequate sleep.'}},

  {id:'N4F2-S1-Q21',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'このレストランは、いつも客[きゃく]でいっぱいです。',underlinedTarget:'いっぱい',options:[
   {id:'a',text:'このレストランは、いつも席[せき]がたくさん空[あ]いています。'},
   {id:'b',text:'このレストランは、いつもとても込[こ]んでいます。'},
   {id:'c',text:'このレストランは、いつも静[しず]かです。'},
   {id:'d',text:'このレストランは、いつも早[はや]く閉[し]まります。'},
  ],answerId:'b',explanation:{id:'客でいっぱい (penuh dengan tamu) bermakna sama dengan とても込んでいます (sangat ramai/penuh).',en:'Full of customers matches とても込んでいます (very crowded).'}},
  {id:'N4F2-S1-Q22',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'山田[やまだ]さんは、もうすぐ会社[かいしゃ]を辞[や]めるそうです。',underlinedTarget:'もうすぐ',options:[
   {id:'a',text:'山田[やまだ]さんは、ずっと前[まえ]に会社[かいしゃ]を辞[や]めたそうです。'},
   {id:'b',text:'山田[やまだ]さんは、まもなく会社[かいしゃ]を辞[や]めるそうです。'},
   {id:'c',text:'山田[やまだ]さんは、絶対[ぜったい]に会社[かいしゃ]を辞[や]めないそうです。'},
   {id:'d',text:'山田[やまだ]さんは、ときどき会社[かいしゃ]を休[やす]むそうです。'},
  ],answerId:'b',explanation:{id:'もうすぐ (sebentar lagi) sinonim langsung dengan まもなく.',en:'もうすぐ (soon) is synonymous with まもなく.'}},
  {id:'N4F2-S1-Q23',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'あしたの遠足[えんそく]は雨[あめ]のため中止[ちゅうし]になりました。',underlinedTarget:'中止[ちゅうし]になりました',options:[
   {id:'a',text:'あしたの遠足[えんそく]は時間[じかん]が早[はや]くなりました。'},
   {id:'b',text:'あしたの遠足[えんそく]は行[おこな]われないことになりました。'},
   {id:'c',text:'あしたの遠足[えんそく]は場所[ばしょ]が変[か]わりました。'},
   {id:'d',text:'あしたの遠足[えんそく]は予定[よてい]どおり行[おこな]われます。'},
  ],answerId:'b',explanation:{id:'中止になる (dibatalkan) berarti tidak jadi diselenggarakan (行われないことになる).',en:'中止になる (canceled) means it will not be held.'}},
  {id:'N4F2-S1-Q24',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'この荷物[にもつ]を二階[にかい]まで運[はこ]ぶのを手伝[てつだ]ってください。',underlinedTarget:'運[はこ]ぶ',options:[
   {id:'a',text:'この荷物[にもつ]を二階[にかい]まで持[も]って行[い]くのを手伝[てつだ]ってください。'},
   {id:'b',text:'この荷物[にもつ]を二階[にかい]で開[あ]けるのを手伝[てつだ]ってください。'},
   {id:'c',text:'この荷物[にもつ]を二階[にかい]で買[か]うのを手伝[てつだ]ってください。'},
   {id:'d',text:'この荷物[にもつ]を二階[にかい]で洗[あら]うのを手伝[てつだ]ってください。'},
  ],answerId:'a',explanation:{id:'運ぶ (mengangkut/membawa ke tempat lain) bermakna sama dengan 持って行く.',en:'運ぶ (carry/transport) matches 持って行く.'}},

  {id:'N4F2-S1-Q25',sectionIndex:0,kind:'mcq',subSkill:'word-usage',mondaiLabel:MONDAI_LABELS.wordUsage,prompt:'つぎの言葉[ことば]の使[つか]い方[かた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。',underlinedTarget:'だいたい',options:[
   {id:'a',text:'駅[えき]からうちまで、歩[ある]いてだいたい十分[じゅっぷん]かかります。'},
   {id:'b',text:'きのうはだいたい雨が降[ふ]りませんでした。'},
   {id:'c',text:'このくつはだいたい右[みぎ]の足[あし]です。'},
   {id:'d',text:'あしただいたいテストがありますか。'},
  ],answerId:'a',explanation:{id:'だいたい berarti "kira-kira / kurang lebih" saat memperkirakan durasi, jumlah, atau pemahaman (だいたい十分かかります).',en:'だいたい means “roughly / approximately” (takes roughly 10 minutes).'}},
  {id:'N4F2-S1-Q26',sectionIndex:0,kind:'mcq',subSkill:'word-usage',mondaiLabel:MONDAI_LABELS.wordUsage,prompt:'つぎの言葉[ことば]の使[つか]い方[かた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。',underlinedTarget:'間に合[まにあ]う',options:[
   {id:'a',text:'急[いそ]いで駅[えき]まで走[はし]ったので、九時[くじ]の電車[でんしゃ]に間に合[まにあ]いました。'},
   {id:'b',text:'このシャツはサイズが大[おお]きくて私[わたし]に間に合[まにあ]います。'},
   {id:'c',text:'日曜日[にちようび]に友達[ともだち]と映画[えいが]を見[み]に間に合[まにあ]いました。'},
   {id:'d',text:'おいしいケーキをたくさん食[た]べて間に合[まにあ]いました。'},
  ],answerId:'a',explanation:{id:'間に合う berarti "sempat / tepat waktu" sebelum batas waktu atau jadwal kereta (九時の電車に間に合いました).',en:'間に合う means “to make it in time” (caught the 9:00 train in time).'}},
  {id:'N4F2-S1-Q27',sectionIndex:0,kind:'mcq',subSkill:'word-usage',mondaiLabel:MONDAI_LABELS.wordUsage,prompt:'つぎの言葉[ことば]の使[つか]い方[かた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。',underlinedTarget:'習慣[しゅうかん]',options:[
   {id:'a',text:'毎朝[まいあさ]コップ一杯[いっぱい]の水[みず]を飲[の]むのが私[わたし]の習慣[しゅうかん]です。'},
   {id:'b',text:'きのう駅[えき]でとても珍しい習慣[しゅうかん]を買[か]いました。'},
   {id:'c',text:'この部屋[へや]は習慣[しゅうかん]が広[ひろ]くて明[あか]るいです。'},
   {id:'d',text:'あしたの天気[てんき]は習慣[しゅうかん]になるでしょう。'},
  ],answerId:'a',explanation:{id:'習慣 berarti "kebiasaan / adat" yang dilakukan rutin (毎朝水を飲むのが私の習慣です).',en:'習慣 means “habit / custom” (drinking water every morning is my habit).'}},
  {id:'N4F2-S1-Q28',sectionIndex:0,kind:'mcq',subSkill:'word-usage',mondaiLabel:MONDAI_LABELS.wordUsage,prompt:'つぎの言葉[ことば]の使[つか]い方[かた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。',underlinedTarget:'せっかく',options:[
   {id:'a',text:'せっかく日本[にほん]へ来[き]たのだから、いろいろな町[まち]へ行[い]ってみたい。'},
   {id:'b',text:'このりんごはせっかく赤[あか]くて丸[まる]いです。'},
   {id:'c',text:'机[つくえ]の上[うえ]にせっかくノートが三冊[さんさつ]あります。'},
   {id:'d',text:'毎日[まいにち]せっかく歯[は]をみがきます。'},
  ],answerId:'a',explanation:{id:'せっかく dipakai untuk memanfaatkan kesempatan langka atau usaha yang sudah dilakukan (せっかく日本へ来たのだから…).',en:'せっかく emphasizes making the most of a rare opportunity (“since I came all the way to Japan…”).'}},

  // ===== SECTION 2: BUNPOU & DOKKAI (29 Q: 13 + 4 + 4 + 3 + 3 + 2) =====
  {id:'N4F2-S2-Q01',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G080',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'外[そと]の道[みち]がぬれていますから、夜[よる]のうちに雨[あめ]が降[ふ]った（　　）です。',options:[{id:'a',text:'そう'},{id:'b',text:'よう'},{id:'c',text:'ため'},{id:'d',text:'はず'}],answerId:'b',explanation:{id:'Vたようです menyatakan dugaan berdasarkan bukti yang dilihat langsung (jalan basah → sepertinya semalam hujan).',en:'Vたようです expresses inference from direct visual evidence.'}},
  {id:'N4F2-S2-Q02',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G091',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'電気[でんき]をつけ（　　）寝[ね]てしまいました。',options:[{id:'a',text:'たまま'},{id:'b',text:'ながら'},{id:'c',text:'てから'},{id:'d',text:'たばかり'}],answerId:'a',explanation:{id:'Vたまま menyatakan keadaan yang dibiarkan tidak berubah ("tertidur dalam keadaan lampu menyala").',en:'Vたまま means leaving a state unchanged (fell asleep with the light on).'}},
  {id:'N4F2-S2-Q03',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G101',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'電車[でんしゃ]の中[なか]に傘[かさ]を忘[わす]れて（　　）。',options:[{id:'a',text:'おきました'},{id:'b',text:'ありました'},{id:'c',text:'しまいました'},{id:'d',text:'みました'}],answerId:'c',explanation:{id:'Vてしまいました menyatakan penyesalan atas kejadian tak disengaja ("payung tertinggal di kereta").',en:'Vてしまいました expresses regret over an unintended mistake.'}},
  {id:'N4F2-S2-Q04',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G100',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'会議室[かいぎしつ]の机[つくえ]の上[うえ]に、資料[しりょう]が並[なら]べて（　　）。',options:[{id:'a',text:'います'},{id:'b',text:'あります'},{id:'c',text:'おきます'},{id:'d',text:'きます'}],answerId:'b',explanation:{id:'Objek + が + verba transitif Vてあります menyatakan hasil tindakan yang sengaja disiapkan ("dokumen sudah ditata").',en:'Transitive Vてあります describes a purposefully prepared state.'}},
  {id:'N4F2-S2-Q05',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G116',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'このお寺[てら]は三百年[さんびゃくねん]前[まえ]に有名[ゆうめい]な大工[だいく]（　　）建[た]てられました。',options:[{id:'a',text:'によって'},{id:'b',text:'について'},{id:'c',text:'によると'},{id:'d',text:'のために'}],answerId:'a',explanation:{id:'Pencipta/pembangun karya sejarah dalam kalimat pasif ditandai dengan 〜によって.',en:'〜によって marks the creator in passive historical statements.'}},
  {id:'N4F2-S2-Q06',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G121',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'母[はは]は弟[おとうと]に毎日[まいにち]野菜[やさい]を（　　）。',options:[{id:'a',text:'食[た]べられます'},{id:'b',text:'食[た]べさせます'},{id:'c',text:'食[た]べられますか'},{id:'d',text:'食[た]べてあります'}],answerId:'b',explanation:{id:'Bentuk kausatif (使役形): Ibu menyuruh/membuat adik makan sayur setiap hari (食べさせます).',en:'Causative 食べさせます means “makes her younger son eat vegetables.”'}},
  {id:'N4F2-S2-Q07',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G128',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'社長[しゃちょう]はもうお帰[かえ]りに（　　）ました。',options:[{id:'a',text:'し'},{id:'b',text:'なり'},{id:'c',text:'あり'},{id:'d',text:'いき'}],answerId:'b',explanation:{id:'Pola sonkeigo hormat untuk atasan: お + Vます-stem + になる (お帰りになりました).',en:'Respectful pattern: お＋stem＋になる (お帰りになりました).'}},
  {id:'N4F2-S2-Q08',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G138',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'天気予報[てんきよほう]（　　）、明日[あした]の午後[ごご]から晴[は]れるそうです。',options:[{id:'a',text:'によると'},{id:'b',text:'について'},{id:'c',text:'によって'},{id:'d',text:'に対して'}],answerId:'a',explanation:{id:'〜によると ("menurut ...") berpasangan dengan sumber berita dan 〜そうです di akhir kalimat.',en:'〜によると (“according to”) pairs with 〜そうです.'}},
  {id:'N4F2-S2-Q09',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G136',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'雨[あめ]が降[ふ]った（　　）、試合[しあい]は体育館[たいいくかん]で行[おこな]います。',options:[{id:'a',text:'場合は'},{id:'b',text:'ばかりは'},{id:'c',text:'はずは'},{id:'d',text:'ままは'}],answerId:'a',explanation:{id:'Vた場合は berarti "apabila terjadi ..." dalam pengumuman/aturan.',en:'Vた場合は means “in the event that it rains.”'}},
  {id:'N4F2-S2-Q10',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G089',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'今[いま]ちょうど駅[えき]に着[つ]いた（　　）です。',options:[{id:'a',text:'ところ'},{id:'b',text:'はず'},{id:'c',text:'こと'},{id:'d',text:'ため'}],answerId:'a',explanation:{id:'今ちょうど + Vたところです berarti "baru saja tepat selesai (tiba di stasiun)".',en:'Vたところです with 今ちょうど means “just arrived this very moment.”'}},
  {id:'N4F2-S2-Q11',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G096',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'このバスは十五分[じゅうごふん]（　　）出[で]ています。',options:[{id:'a',text:'おきに'},{id:'b',text:'ながら'},{id:'c',text:'ついでに'},{id:'d',text:'ばかり'}],answerId:'a',explanation:{id:'〜おきに menyatakan interval waktu teratur ("berangkat setiap 15 menit sekali").',en:'〜おきに expresses regular intervals (“every 15 minutes”).'}},
  {id:'N4F2-S2-Q12',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G075',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'両親[りょうしん]にはいつまでも元気[げんき]でいて（　　）。',options:[{id:'a',text:'たいです'},{id:'b',text:'ほしいです'},{id:'c',text:'たがります'},{id:'d',text:'そうです'}],answerId:'b',explanation:{id:'Menyatakan harapan agar orang lain melakukan/berada dalam kondisi tertentu memakai Vてほしいです.',en:'Vてほしい expresses wanting someone else to stay healthy.'}},
  {id:'N4F2-S2-Q13',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G135',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'まじめな鈴木[すずき]さんが約束[やくそく]を忘[わす]れる（　　）ありません。',options:[{id:'a',text:'はずが'},{id:'b',text:'ことが'},{id:'c',text:'ほうが'},{id:'d',text:'つもりが'}],answerId:'a',explanation:{id:'〜はずがありません berarti "tidak mungkin ..." berdasarkan keyakinan kuat terhadap sifat Suzuki.',en:'〜はずがありません means “there is no way Suzuki would forget.”'}},

  {id:'N4F2-S2-Q14',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G139',mondaiLabel:MONDAI_LABELS.starOrder,prompt:'★に入るものはどれですか。',starOrder:{before:'すみません、この 漢字[かんじ]の',after:'いただけませんか。',starSlot:2},options:[{id:'a',text:'読[よ]み方[かた]を'},{id:'b',text:'教[おし]えて'},{id:'c',text:'私[わたし]に'},{id:'d',text:'少[すこ]し'}],answerId:'a',correctOrder:['c','d','a','b'],explanation:{id:'Urutan: 私に(c) 少し(d) 読み方を(a★) 教えて(b) いただけませんか.',en:'Order: 私に(c) 少し(d) 読み方を(a★) 教えて(b) いただけませんか.'}},
  {id:'N4F2-S2-Q15',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G110',mondaiLabel:MONDAI_LABELS.starOrder,prompt:'★に入るものはどれですか。',starOrder:{before:'あしたの 発表[はっぴょう]が',after:'教[おし]えてください。',starSlot:1},options:[{id:'a',text:'何時[なんじ]から'},{id:'b',text:'始[はじ]まるか'},{id:'c',text:'分[わ]かったら'},{id:'d',text:'すぐ'}],answerId:'b',correctOrder:['a','b','c','d'],explanation:{id:'Urutan: 何時から(a) 始まるか(b★) 分かったら(c) すぐ(d) 教えてください ("Begitu tahu mulai jam berapa, segera beri tahu").',en:'Order: 何時から(a) 始まるか(b★) 分かったら(c) すぐ(d) 教えてください.'}},
  {id:'N4F2-S2-Q16',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G098',mondaiLabel:MONDAI_LABELS.starOrder,prompt:'★に入るものはどれですか。',starOrder:{before:'銀行[ぎんこう]へ',after:'買[か]ってきました。',starSlot:2},options:[{id:'a',text:'行[い]く'},{id:'b',text:'ついでに'},{id:'c',text:'郵便局[ゆうびんきょく]で'},{id:'d',text:'切手[きって]を'}],answerId:'c',correctOrder:['a','b','c','d'],explanation:{id:'Urutan: 行く(a) ついでに(b) 郵便局で(c★) 切手を(d) 買ってきました ("Sekalian pergi ke bank, saya beli perangko di kantor pos").',en:'Order: 行く(a) ついでに(b) 郵便局で(c★) 切手を(d) 買ってきました.'}},
  {id:'N4F2-S2-Q17',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G125',mondaiLabel:MONDAI_LABELS.starOrder,prompt:'★に入るものはどれですか。',starOrder:{before:'来週[らいしゅう]の 会議[かいぎ]は',after:'いただきます。',starSlot:1},options:[{id:'a',text:'私[わたし]から'},{id:'b',text:'説明[せつめい]'},{id:'c',text:'させて'},{id:'d',text:'詳[くわ]しく'}],answerId:'d',correctOrder:['a','d','b','c'],explanation:{id:'Urutan: 私から(a) 詳しく(d★) 説明(b) させて(c) いただきます ("Izinkan saya menjelaskan secara rinci").',en:'Order: 私から(a) 詳しく(d★) 説明(b) させて(c) いただきます.'}},

  {id:'N4F2-S2-Q18',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N4-F02-CLZ1',blankNumber:1,grammarObjectiveId:'G082',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【1】に入る最もよいものはどれですか。',options:[{id:'a',text:'らしく'},{id:'b',text:'ように'},{id:'c',text:'ために'},{id:'d',text:'まま'}],answerId:'a',explanation:{id:'開かれたらしく ("konon/kabarnya dibuka lebih dari 30 tahun lalu, dan ...") memakai bentuk sambung らしく.',en:'開かれたらしく connects hearsay (“apparently opened over 30 years ago, and…”).'}},
  {id:'N4F2-S2-Q19',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N4-F02-CLZ1',blankNumber:2,grammarObjectiveId:'G086',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【2】に入る最もよいものはどれですか。',options:[{id:'a',text:'はず'},{id:'b',text:'こと'},{id:'c',text:'ところ'},{id:'d',text:'ばかり'}],answerId:'b',explanation:{id:'Vることもある berarti "ada kalanya juga (menemukan buku menarik tak terduga)".',en:'Vることもある means “there are times when…”'}},
  {id:'N4F2-S2-Q20',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N4-F02-CLZ1',blankNumber:3,grammarObjectiveId:'G089',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【3】に入る最もよいものはどれですか。',options:[{id:'a',text:'ところ'},{id:'b',text:'はず'},{id:'c',text:'ため'},{id:'d',text:'ように'}],answerId:'a',explanation:{id:'Vたところ menyatakan "ketika saya melakukan X, ternyata terjadi hasil Y (menemukan buku yang dicari)".',en:'Vたところ introduces an unexpected discovery resulting from an action.'}},
  {id:'N4F2-S2-Q21',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N4-F02-CLZ1',blankNumber:4,grammarObjectiveId:'G075',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【4】に入る最もよいものはどれですか。',options:[{id:'a',text:'ほしい'},{id:'b',text:'たい'},{id:'c',text:'みる'},{id:'d',text:'おく'}],answerId:'a',explanation:{id:'Mengharapkan toko terus berlanjut memakai Vてほしい (続いてほしいと思っている).',en:'続いてほしい expresses hoping the bookstore continues.'}},

  {id:'N4F2-S2-Q22',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N4-F02-RD1',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'新[あたら]しい定食[ていしょく]について、正[ただ]しいものはどれですか。',options:[{id:'a',text:'午後[ごご]一時[いちじ]半[はん]まで何食[なんしょく]でも注文[ちゅうもん]できる'},{id:'b',text:'一日[いちにち]の数[かず]が決[き]まっているので早[はや]めに行[い]くほうがよい'},{id:'c',text:'来月[らいげつ]から営業時間[えいぎょうじかん]が短[みじか]くなる'},{id:'d',text:'今月[こんげつ]中[ちゅう]だけ食[た]べることができる'}],answerId:'b',evidenceSentenceIds:['s2'],explanation:{id:'Menu baru dibatasi 30 porsi per hari (一日三十食限定) sehingga dianjurkan datang lebih awal.',en:'The new set is limited to 30 servings per day, so coming early is advised.'}},
  {id:'N4F2-S2-Q23',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N4-F02-RD2',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'林[はやし]さんは、工場[こうじょう]で撮[と]った写真[しゃしん]をどうすると書[か]いていますか。',options:[{id:'a',text:'ホームページに載[の]せる'},{id:'b',text:'青木[あおき]さんにメールで送[おく]る'},{id:'c',text:'会社[かいしゃ]の中[なか]の報告書[ほうこくしょ]にだけ使[つか]う'},{id:'d',text:'すぐ消[け]してしまう'}],answerId:'c',evidenceSentenceIds:['s3'],explanation:{id:'Hayashi menegaskan foto hanya akan dipakai untuk laporan internal perusahaan (社内の報告書にだけ使わせていただきます).',en:'Hayashi states the photos will be used only in the internal company report.'}},
  {id:'N4F2-S2-Q24',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N4-F02-RD3',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'エレベーターの点検[てんけん]について、お知らせの内容[ないよう]と合[あ]っているものはどれですか。',options:[{id:'a',text:'作業[さぎょう]が早[はや]く終[お]わっても正午[しょうご]まで動[うご]かない'},{id:'b',text:'点検[てんけん]が早[はや]く終[お]われば、正午[しょうご]前[まえ]でも使[つか]えるようになる'},{id:'c',text:'点検[てんけん]の日[ひ]は一日中[いちにちじゅう]階段[かいだん]を使[つか]わなければならない'},{id:'d',text:'今週[こんしゅう]の水曜日[すいようび]に点検[てんけん]が行[おこな]われる'}],answerId:'b',evidenceSentenceIds:['s3'],explanation:{id:'Pengumuman menyatakan jika pekerjaan selesai lebih cepat, lift langsung dijalankan lagi sebelum jam 12 siang.',en:'The notice says service will resume before noon if maintenance finishes early.'}},

  {id:'N4F2-S2-Q25',sectionIndex:1,kind:'reading',subSkill:'reading-medium',readingPassageId:'N4-F02-RD4',mondaiLabel:MONDAI_LABELS.readingMedium,prompt:'このスマホ教室[きょうしつ]が珍[めずら]しいのは、どんな点[てん]ですか。',options:[{id:'a',text:'毎日[まいにち]開[ひら]かれている点[てん]'},{id:'b',text:'地元[じもと]の小学生[しょうがくせい]が先生[せんせい]役[やく]をしている点[てん]'},{id:'c',text:'スマートフォンを無料[むりょう]でもらえる点[てん]'},{id:'d',text:'外国語[がいこくご]で教[おし]えている点[てん]'}],answerId:'b',evidenceSentenceIds:['s2'],explanation:{id:'Keunikannya adalah peran pengajarnya dijalankan oleh anak-anak SD setempat (先生役を地元の小学生たちが務めている).',en:'Its unique feature is that local elementary students act as the instructors.'}},
  {id:'N4F2-S2-Q26',sectionIndex:1,kind:'reading',subSkill:'reading-medium',readingPassageId:'N4-F02-RD4',mondaiLabel:MONDAI_LABELS.readingMedium,prompt:'この教室[きょうしつ]が始[はじ]められたきっかけは何[なん]ですか。',options:[{id:'a',text:'小学校[しょうがっこう]の宿題[しゅくだい]だったから'},{id:'b',text:'お年寄[としよ]りが家族[かぞく]に聞[き]きにくいと感[かん]じていたから'},{id:'c',text:'公民館[こうみんかん]が新[あたら]しく建[た]てられたから'},{id:'d',text:'市[し]の地図[ちず]が新しくなったから'}],answerId:'b',evidenceSentenceIds:['s3'],explanation:{id:'Dipicu keluhan para lansia yang merasa dimarahi saat bertanya kepada keluarga sendiri.',en:'It started because seniors felt scolded when asking their own families.'}},
  {id:'N4F2-S2-Q27',sectionIndex:1,kind:'reading',subSkill:'reading-medium',readingPassageId:'N4-F02-RD4',mondaiLabel:MONDAI_LABELS.readingMedium,prompt:'参加[さんか]した七十代[ななじゅうだい]の女性[じょせい]は、どんなことを喜[よろこ]んでいますか。',options:[{id:'a',text:'スマホの使[つか]い方[かた]が分かり、子どもたちとの交流[こうりゅう]も楽[たの]しいこと'},{id:'b',text:'家族[かぞく]と毎日[まいにち]電話[でんわ]できるようになったこと'},{id:'c',text:'新[あたら]しいスマートフォンを安[やす]く買[か]えたこと'},{id:'d',text:'自分[じぶん]も先生[せんせい]として教[おし]えられるようになったこと'}],answerId:'a',evidenceSentenceIds:['s5'],explanation:{id:'Ia senang bukan hanya jadi bisa memakai smartphone, melainkan juga menantikan obrolan bulanan bersama anak-anak.',en:'She enjoys both learning to use her phone and chatting with the children each month.'}},

  {id:'N4F2-S2-Q28',sectionIndex:1,kind:'reading',subSkill:'reading-info',readingPassageId:'N4-F02-RD5',mondaiLabel:MONDAI_LABELS.readingInfo,prompt:'土曜日[どようび]に予約[よやく]なしで山川[やまかわ]温泉[おんせん]へ行[い]く場合[ばあい]、利用できるものはどれですか。',options:[{id:'a',text:'プランAのみ（送迎[そうげい]バスは使[つか]えない）'},{id:'b',text:'プランAと無料[むりょう]送迎[そうげい]バス'},{id:'c',text:'プランBと無料[むりょう]送迎[そうげい]バス'},{id:'d',text:'どのプランも予約[よやく]なしでは利用[りよう]できない'}],answerId:'a',evidenceSentenceIds:['n1','n2'],explanation:{id:'Tanpa reservasi hanya bisa Plan A (予約不要), sedangkan bus antar-jemput gratis khusus tamu yang melakukan reservasi.',en:'Without booking only Plan A is available, and the free shuttle is strictly for booked guests.'}},
  {id:'N4F2-S2-Q29',sectionIndex:1,kind:'reading',subSkill:'reading-info',readingPassageId:'N4-F02-RD5',mondaiLabel:MONDAI_LABELS.readingInfo,prompt:'平日[へいじつ]に二人[ふたり]でプランBを予約[よやく]します。二人[ふたり]でいくらですか。',options:[{id:'a',text:'2,000円[えん]'},{id:'b',text:'4,800円[えん]'},{id:'c',text:'5,600円[えん]'},{id:'d',text:'8,000円[えん]'}],answerId:'b',evidenceSentenceIds:['r2'],explanation:{id:'Plan B hari biasa = 2.400 yen × 2 orang = 4.800 yen.',en:'Plan B on a weekday is 2,400 yen × 2 people = 4,800 yen.'}},

  // ===== SECTION 3: CHOUKAI (28 Q: 8 Task + 7 Point + 5 Utterance + 8 Response) =====
  // --- Mondai 1: Task (8 Q) ---
  {
   id:'N4F2-S3-Q01',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'二人[ふたり]は、会場[かいじょう]の机[つくえ]をどのように並[なら]べますか。',
   options:[
    {id:'a',text:'コの字[じ]型[がた]',visualId:'hall-u-shape'},
    {id:'b',text:'二列[にれつ]に並[なら]べる',visualId:'hall-rows'},
    {id:'c',text:'グループに分[わ]ける',visualId:'hall-island'},
    {id:'d',text:'椅子[いす]だけ丸[まる]く並[なら]べる',visualId:'hall-circle'},
   ],
   answerId:'c',evidenceTurnIds:['t3','t4'],
   explanation:{id:'Acara hari ini kerja kelompok 4 orang per tim, jadi mereka menata meja menjadi pulau-pulau kelompok kecil (グループに分けて並べる).',en:'Today’s workshop uses small teams, so they arrange desks into group islands.'},
   listening:{mondai:'task',glossary:[{term:'グループワーク',reading:'グループワーク',meaning:{id:'kerja kelompok',en:'group work'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'会場[かいじょう]で男[おとこ]の人[ひと]と女[おんな]の人[ひと]が準備[じゅんび]をしています。机[つくえ]をどのように並[なら]べますか。',translation:{id:'Di aula pria dan wanita bersiap-siap. Bagaimana mereka menata meja?',en:'A man and woman prepare a hall. How will they arrange the desks?'}},
    {id:'t2',role:'male',section:'dialogue',text:'今日[きょう]はコの字[じ]型[がた]に並[なら]べておけばいいですか。',translation:{id:'Hari ini ditata bentuk U saja?',en:'Should we set them up in a U-shape today?'}},
    {id:'t3',role:'female',section:'dialogue',text:'あ、今日[きょう]は四人[よにん]ずつのグループワークをするので、小[ちい]さい島[しま]のようにグループに分[わ]けて並[なら]べてください。',translation:{id:'Oh, hari ini ada kerja kelompok berempat, jadi tolong tata terpisah menjadi kelompok kecil seperti pulau.',en:'Oh, today we have 4-person group work, so please arrange them into small group islands.'}},
    {id:'t4',role:'male',section:'dialogue',text:'わかりました。グループごとに並[なら]べますね。',translation:{id:'Mengerti, saya tata per kelompok ya.',en:'Understood, I’ll group them into islands.'}},
    {id:'t5',role:'narrator',section:'question',text:'机[つくえ]をどのように並[なら]べますか。',translation:{id:'Bagaimana mereka menata meja?',en:'How will they arrange the desks?'}},
   ]},
  },
  {
   id:'N4F2-S3-Q02',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'男[おとこ]の学生[がくせい]は本[ほん]の期間[きかん]を延[の]ばすために、何[なに]をしますか。',
   options:[
    {id:'a',text:'カウンターへ本[ほん]を持[も]って行[い]く',visualId:'renew-counter'},
    {id:'b',text:'スマホのサイトから手続[てつづ]きする',visualId:'renew-web'},
    {id:'c',text:'学生証[がくせいしょう]を見[み]せる',visualId:'renew-card'},
    {id:'d',text:'新[あたら]しく予約[よやく]する',visualId:'renew-reserve'},
   ],
   answerId:'b',evidenceTurnIds:['t3'],
   explanation:{id:'Tidak perlu membawa buku ke konter, perpanjangan cukup dilakukan lewat situs perpustakaan di smartphone.',en:'No need to bring the book to the counter; he can renew it on the library website via smartphone.'},
   listening:{mondai:'task',glossary:[{term:'延長',reading:'えんちょう',meaning:{id:'perpanjangan',en:'extension/renewal'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'男[おとこ]の学生[がくせい]が図書館[としょかん]に電話[でんわ]しています。男[おとこ]の学生[がくせい]はこのあと何[なに]をしますか。',translation:{id:'Mahasiswa menelepon perpustakaan. Apa yang akan ia lakukan setelah ini?',en:'A student calls the library. What will he do next?'}},
    {id:'t2',role:'male',section:'dialogue',text:'借[か]りている本[ほん]をもう一週間[いっしゅうかん]延[の]ばしたいんですが、本[ほん]を持[も]って行[い]かなければなりませんか。',translation:{id:'Saya ingin memperpanjang pinjaman buku seminggu lagi, apakah harus membawa bukunya ke sana?',en:'I’d like to extend my borrowed book another week—do I have to bring it in?'}},
    {id:'t3',role:'female',section:'dialogue',text:'いいえ、次[つぎ]の予約[よやく]が入[はい]っていなければ、スマホから図書館[としょかん]のサイトで手続[てつづ]きできますよ。',translation:{id:'Tidak, asalkan belum ada pemesan berikutnya, Anda bisa mengurusnya lewat situs perpustakaan di smartphone.',en:'No, if no one else has reserved it, you can renew it on the library site from your phone.'}},
    {id:'t4',role:'narrator',section:'question',text:'男[おとこ]の学生[がくせい]はこのあと何[なに]をしますか。',translation:{id:'Apa yang akan ia lakukan setelah ini?',en:'What will he do next?'}},
   ]},
  },
  {
   id:'N4F2-S3-Q03',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'女[おんな]の社員[しゃいん]はこのあと、どの順番[じゅんばん]で準備[じゅんび]をしますか。',
   options:[
    {id:'a',text:'資料[しりょう]のコピー → プロジェクター',visualId:'prep-copy-proj'},
    {id:'b',text:'プロジェクター → 資料[しりょう]のコピー',visualId:'prep-proj-copy'},
    {id:'c',text:'資料[しりょう]のコピー → お茶[ちゃ]',visualId:'prep-copy-water'},
    {id:'d',text:'お茶[ちゃ] → プロジェクター',visualId:'prep-water-proj'},
   ],
   answerId:'c',evidenceTurnIds:['t3'],
   explanation:{id:'Proyektor tidak dipakai hari ini; atasan meminta fotokopi dokumen dulu baru menyiapkan teh untuk tamu.',en:'No projector is needed today; copy the handouts first, then prepare tea.'},
   listening:{mondai:'task',glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'会社[かいしゃ]で課長[かちょう]と女[おんな]の社員[しゃいん]が話[はな]しています。女[おんな]の社員[しゃいん]はこのあとどの順番[じゅんばん]で準備[じゅんび]をしますか。',translation:{id:'Di kantor kepala seksi dan karyawati berbicara. Dengan urutan apa ia menyiapkan rapat?',en:'At work a manager and female employee talk. In what order will she prepare?'}},
    {id:'t2',role:'female',section:'dialogue',text:'お客様[きゃくさま]がいらっしゃる前[まえ]に、プロジェクターを出[だ]しておきましょうか。',translation:{id:'Sebelum tamu datang, apakah saya siapkan proyektor?',en:'Shall I set up the projector before the guests arrive?'}},
    {id:'t3',role:'male',section:'dialogue',text:'今日[きょう]は紙[かみ]の資料[しりょう]だけで進[すす]めるから、プロジェクターはいらないよ。先に資料[しりょう]を五部[ごぶ]コピーして、そのあとでお茶[ちゃ]を用意[ようい]してくれる？',translation:{id:'Hari ini cukup pakai dokumen kertas, proyektor tidak perlu. Fotokopi dokumen 5 rangkap dulu, setelah itu siapkan teh ya.',en:'We’re only using paper handouts today, so skip the projector. Copy 5 sets first, then prepare tea.'}},
    {id:'t4',role:'narrator',section:'question',text:'女[おんな]の社員[しゃいん]はこのあとどの順番[じゅんばん]で準備[じゅんび]をしますか。',translation:{id:'Dengan urutan apa ia menyiapkan rapat?',en:'In what order will she prepare?'}},
   ]},
  },
  {
   id:'N4F2-S3-Q04',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'男[おとこ]の人[ひと]は、まず何[なに]をしますか。',
   options:[{id:'a',text:'申込書[もうしこみしょ]をメールで送[おく]る'},{id:'b',text:'参加費[さんかひ]を銀行[ぎんこう]で払[はら]う'},{id:'c',text:'会場[かいじょう]へ直接[ちょくせつ]行[い]く'},{id:'d',text:'電話[でんわ]でキャンセルする'}],
   answerId:'a',evidenceTurnIds:['t3'],
   explanation:{id:'Pembayaran dilakukan pada hari acara di lokasi; hal pertama yang harus dilakukan sekarang adalah mengirim formulir lewat email.',en:'Payment is at the venue on the day; first, he must email the application form.'},
   listening:{mondai:'task',glossary:[{term:'申込書',reading:'もうしこみしょ',meaning:{id:'formulir pendaftaran',en:'application form'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'男[おとこ]の人[ひと]がセミナーの受付[うけつけ]に電話[でんわ]しています。男[おとこ]の人[ひと]はまず何[なに]をしますか。',translation:{id:'Seorang pria menelepon pendaftaran seminar. Apa yang harus ia lakukan pertama kali?',en:'A man calls seminar registration. What should he do first?'}},
    {id:'t2',role:'male',section:'dialogue',text:'来週[らいしゅう]のセミナーに申し込[もうしこ]みたいんですが、参加費[さんかひ]は先[さき]に銀行[ぎんこう]で払[はら]うんですか。',translation:{id:'Saya ingin daftar seminar minggu depan, apakah biaya dibayar dulu di bank?',en:'I’d like to register for next week’s seminar—do I pay at the bank first?'}},
    {id:'t3',role:'female',section:'dialogue',text:'いえ、参加費[さんかひ]は当日[とうじつ]会場[かいじょう]でお払[はら]いいただきます。まず、ホームページにある申込書[もうしこみしょ]をメールで送[おく]ってください。',translation:{id:'Tidak, biaya dibayar di tempat pada hari H. Pertama, tolong kirim formulir dari situs lewat email.',en:'No, you pay at the venue on the day. First, please email the application form from our website.'}},
    {id:'t4',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]はまず何[なに]をしますか。',translation:{id:'Apa yang harus ia lakukan pertama kali?',en:'What should he do first?'}},
   ]},
  },
  {
   id:'N4F2-S3-Q05',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'女[おんな]の人[ひと]は、このあと何[なに]をしますか。',
   options:[{id:'a',text:'レシートを見[み]せて新[あたら]しいものと交換[こうかん]してもらう'},{id:'b',text:'お店[みせ]で修理[しゅうり]を待[ま]つ'},{id:'c',text:'別[べつ]の店[みせ]で買い直[かいなお]す'},{id:'d',text:'電話[でんわ]だけして家[いえ]で待[ま]つ'}],
   answerId:'a',evidenceTurnIds:['t3'],
   explanation:{id:'Staf meminta membawa barang dan struk pembelian ke toko untuk langsung ditukar barang baru.',en:'The clerk asks her to bring the item and receipt to the store for a replacement.'},
   listening:{mondai:'task',glossary:[{term:'交換',reading:'こうかん',meaning:{id:'penukaran',en:'exchange'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'女[おんな]の人[ひと]が電気屋[でんきや]に電話[でんわ]しています。女[おんな]の人[ひと]はこのあと何[なに]をしますか。',translation:{id:'Seorang wanita menelepon toko elektronik. Apa yang akan ia lakukan?',en:'A woman calls an electronics store. What will she do next?'}},
    {id:'t2',role:'female',section:'dialogue',text:'昨日[きのう]こちらで買[か]ったドライヤーなんですが、スイッチを入[い]れても動[うご]かないんです。',translation:{id:'Pengering rambut yang saya beli kemarin tidak menyala walau sakelar ditekan.',en:'The hair dryer I bought here yesterday won’t turn on.'}},
    {id:'t3',role:'male',section:'dialogue',text:'申[もう]し訳[わけ]ございません。レシートと商品[しょうひん]をお店[みせ]までお持[も]ちいただければ、すぐに新[あたら]しいものと交換[こうかん]いたします。',translation:{id:'Mohon maaf sekali. Jika Anda membawa struk dan barangnya ke toko, kami langsung menukarnya dengan yang baru.',en:'We are very sorry. If you bring the receipt and product to the store, we will exchange it for a new one right away.'}},
    {id:'t4',role:'narrator',section:'question',text:'女[おんな]の人[ひと]はこのあと何[なに]をしますか。',translation:{id:'Apa yang akan ia lakukan?',en:'What will she do next?'}},
   ]},
  },
  {
   id:'N4F2-S3-Q06',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'男[おとこ]の人[ひと]は、レポートをいつまでに提出[ていしゅつ]しますか。',
   options:[{id:'a',text:'水曜日[すいようび]の夕方[ゆうがた]'},{id:'b',text:'木曜日[もくようび]の午前[ごぜん]'},{id:'c',text:'金曜日[きんようび]の夕方[ゆうがた]'},{id:'d',text:'来週[らいしゅう]の月曜日[げつようび]'}],
   answerId:'c',evidenceTurnIds:['t3'],
   explanation:{id:'Batas resmi Senin depan, tetapi guru menyarankan mengumpulkan paling lambat Jumat sore jika ingin dicek dulu.',en:'Official deadline is next Monday, so to get feedback first he will submit by Friday evening.'},
   listening:{mondai:'task',glossary:[{term:'提出',reading:'ていしゅつ',meaning:{id:'pengumpulan/penyerahan',en:'submission'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'大学[だいがく]で先生[せんせい]と男[おとこ]の学生[がくせい]が話[はな]しています。男[おとこ]の学生[がくせい]はレポートをいつまでに提出[ていしゅつ]しますか。',translation:{id:'Di kampus guru dan mahasiswa berbicara. Paling lambat kapan mahasiswa mengumpulkan laporan?',en:'At university a professor and student talk. By when will the student submit his report?'}},
    {id:'t2',role:'male',section:'dialogue',text:'先生[せんせい]、レポートの締[し]め切[き]りは来週[らいしゅう]の月曜日[げつようび]ですが、先[さき]に見[み]ていただくことはできますか。',translation:{id:'Pak, tenggat laporannya Senin depan, bisakah Bapak periksa terlebih dulu?',en:'Professor, the report is due next Monday—could you review a draft beforehand?'}},
    {id:'t3',role:'female',section:'dialogue',text:'ええ、いいですよ。その場合[ばあい]は金曜日[きんようび]の夕方[ゆうがた]までにメールで送[おく]ってください。週末[しゅうまつ]に読[よ]んでおきます。',translation:{id:'Ya, boleh. Kalau begitu kirim lewat email paling lambat Jumat sore ya. Akan saya baca akhir pekan.',en:'Sure. In that case, email it by Friday evening so I can read it over the weekend.'}},
    {id:'t4',role:'male',section:'dialogue',text:'ありがとうございます。必[かなら]ず金曜日[きんようび]の夕方[ゆうがた]までに出[だ]します。',translation:{id:'Terima kasih. Pasti saya kumpulkan sebelum Jumat sore.',en:'Thank you! I will definitely submit it by Friday evening.'}},
    {id:'t5',role:'narrator',section:'question',text:'男[おとこ]の学生[がくせい]はレポートをいつまでに提出[ていしゅつ]しますか。',translation:{id:'Paling lambat kapan mahasiswa mengumpulkan laporan?',en:'By when will the student submit his report?'}},
   ]},
  },
  {
   id:'N4F2-S3-Q07',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'女[おんな]の人[ひと]はこのあと、誰[だれ]に連絡[れんらく]しますか。',
   options:[{id:'a',text:'部長[ぶちょう]'},{id:'b',text:'レストラン'},{id:'c',text:'新入社員[しんにゅうしゃいん]'},{id:'d',text:'タクシー会社[がいしゃ]'}],
   answerId:'b',evidenceTurnIds:['t3'],
   explanation:{id:'Pria mengabari kepala bagian, sedangkan wanita bertugas menelepon restoran untuk menambah jumlah kursi.',en:'The man contacts the manager while the woman calls the restaurant to add seats.'},
   listening:{mondai:'task',glossary:[{term:'歓迎会',reading:'かんげいかい',meaning:{id:'pesta penyambutan',en:'welcome party'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'会社[かいしゃ]で男[おとこ]の人[ひと]と女[おんな]の人[ひと]が歓迎会[かんげいかい]について話[はな]しています。女[おんな]の人[ひと]はこのあと誰[だれ]に連絡[れんらく]しますか。',translation:{id:'Di kantor pria dan wanita membicarakan pesta penyambutan. Siapa yang akan dihubungi wanita setelah ini?',en:'At work a man and woman discuss a welcome party. Who will the woman contact next?'}},
    {id:'t2',role:'male',section:'dialogue',text:'今夜[こんや]の歓迎会[かんげいかい]、急[きゅう]に二人[ふたり]増[ふ]えたんだって。',translation:{id:'Katanya peserta pesta penyambutan malam ini mendadak bertambah dua orang.',en:'I heard two more people joined tonight’s welcome party at the last minute.'}},
    {id:'t3',role:'female',section:'dialogue',text:'そうなんだ！じゃあ部長[ぶちょう]への報告[ほうこく]はお願[ねが]いしていい？私[わたし]はすぐレストランに電話[でんわ]して席[せき]を増[ふ]やしてもらうね。',translation:{id:'Oh ya! Kalau begitu laporan ke kepala bagian boleh kamu urus? Aku langsung telepon restoran minta tambah kursi.',en:'Really! Could you update the manager? I’ll call the restaurant right away to add seats.'}},
    {id:'t4',role:'narrator',section:'question',text:'女[おんな]の人[ひと]はこのあとどこに連絡[れんらく]しますか。',translation:{id:'Ke mana wanita akan menghubungi setelah ini?',en:'Who will the woman contact next?'}},
   ]},
  },
  {
   id:'N4F2-S3-Q08',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'男[おとこ]の人[ひと]は薬[くすり]をいつ飲[の]みますか。',
   options:[{id:'a',text:'毎食[まいしょく]前[まえ]（一日[いちにち]三回[さんかい]）'},{id:'b',text:'毎食[まいしょく]後[ご]（一日[いちにち]三回[さんかい]）'},{id:'c',text:'朝[あさ]と夜[よる]の食後[しょくご]（一日[いちにち]二回[にかい]）'},{id:'d',text:'寝[ね]る前[まえ]だけ（一日[いちにち]一回[いっかい]）'}],
   answerId:'c',evidenceTurnIds:['t2'],
   explanation:{id:'Apoteker menjelaskan obat ini diminum 2 kali sehari setelah makan pagi dan makan malam (昼は飲まなくていい).',en:'The pharmacist instructs taking it twice a day after breakfast and dinner, skipping lunch.'},
   listening:{mondai:'task',glossary:[{term:'食後',reading:'しょくご',meaning:{id:'setelah makan',en:'after meals'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'薬局[やっきょく]で女[おんな]の人[ひと]が男[おとこ]の人[ひと]に薬[くすり]の説明[せつめい]をしています。男[おとこ]の人[ひと]は薬[くすり]をいつ飲[の]みますか。',translation:{id:'Di apotek petugas menjelaskan obat kepada pria. Kapan pria harus minum obat?',en:'At a pharmacy, staff explains medicine to a man. When should he take it?'}},
    {id:'t2',role:'female',section:'dialogue',text:'この薬[くすり]は朝[あさ]と夜[よる]の一日[いちにち]二回[にかい]、ご飯[はん]を食[た]べたあとで飲[の]んでください。お昼[ひる]は飲[の]まなくて大丈夫[だいじょうぶ]です。',translation:{id:'Obat ini diminum dua kali sehari pagi dan malam sesudah makan. Siang hari tidak perlu diminum.',en:'Take this medicine twice a day—morning and evening—after meals. You do not need to take it at lunch.'}},
    {id:'t3',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]は薬[くすり]をいつ飲[の]みますか。',translation:{id:'Kapan pria harus minum obat?',en:'When should he take the medicine?'}},
   ]},
  },

  // --- Mondai 2: Point (7 Q) ---
  {
   id:'N4F2-S3-Q09',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'女[おんな]の人[ひと]はどうして新[あたら]しい仕事[しごと]に転職[てんしょく]しましたか。',
   options:[{id:'a',text:'給料[きゅうりょう]が前[まえ]より高[たか]かったから'},{id:'b',text:'家[いえ]から近[ちか]かったから'},{id:'c',text:'自分[じぶん]の専門[せんもん]を生[い]かせる仕事[しごと]だったから'},{id:'d',text:'前[まえ]の会社[かいしゃ]がなくなったから'}],
   answerId:'c',evidenceTurnIds:['t3'],
   explanation:{id:'Meski gaji sedikit turun dan lebih jauh, ia pindah kerja karena bisa menerapkan keahlian desain yang ia pelajari (デザインの経験を生かせる).',en:'Even though pay was slightly lower and the commute longer, she switched to use her design expertise.'},
   listening:{mondai:'point',glossary:[{term:'生かす',reading:'いかす',meaning:{id:'memanfaatkan (keahlian/pengalaman)',en:'to put to use'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'男[おとこ]の人[ひと]と女[おんな]の人[ひと]が仕事[しごと]について話[はな]しています。女[おんな]の人[ひと]はどうして今[いま]の会社[かいしゃ]に決[き]めましたか。',translation:{id:'Pria dan wanita membicarakan pekerjaan. Mengapa wanita memilih perusahaannya sekarang?',en:'A man and woman talk about work. Why did she choose her current company?'}},
    {id:'t2',role:'male',section:'dialogue',text:'新[あたら]しい会社[かいしゃ]、前[まえ]より給料[きゅうりょう]がいいんですか。',translation:{id:'Perusahaan barunya gajinya lebih tinggi dari sebelumnya?',en:'Does your new company pay better than the last one?'}},
    {id:'t3',role:'female',section:'dialogue',text:'いえ、少[すこ]し下[さ]がりましたし、家[いえ]からも遠[とお]くなりました。でも、大学[だいがく]で学[まな]んだデザインの経験[けいけん]を生[い]かせるので、ここに決[き]めたんです。',translation:{id:'Tidak, justru sedikit turun dan lebih jauh dari rumah. Tapi karena bisa memanfaatkan ilmu desain yang saya pelajari di kampus, saya pilih di sini.',en:'No, pay is slightly lower and it’s farther from home. Still, I can apply the design skills I studied in college, so I chose it.'}},
    {id:'t4',role:'narrator',section:'question',text:'女[おんな]の人[ひと]はどうして今[いま]の会社[かいしゃ]に決[き]めましたか。',translation:{id:'Mengapa wanita memilih perusahaannya sekarang?',en:'Why did she choose her current company?'}},
   ]},
  },
  {
   id:'N4F2-S3-Q10',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'男[おとこ]の人[ひと]は、どうして昨日[きのう]の飲み会[のみかい]に行[い]けませんでしたか。',
   options:[{id:'a',text:'残業[ざんぎょう]が長引[ながび]いたから'},{id:'b',text:'風邪[かぜ]をひいたから'},{id:'c',text:'財布[さいふ]を忘[わす]れたから'},{id:'d',text:'場所[ばしょ]をまちがえたから'}],
   answerId:'a',evidenceTurnIds:['t3'],
   explanation:{id:'Ia mendadak harus lembur menyelesaikan dokumen untuk klien sampai pukul 9 malam (急な残業が入って).',en:'Unexpected overtime kept him at the office until 9:00 PM.'},
   listening:{mondai:'point',glossary:[{term:'残業',reading:'ざんぎょう',meaning:{id:'lembur',en:'overtime work'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'会社[かいしゃ]で女[おんな]の人[ひと]と男[おとこ]の人[ひと]が話[はな]しています。男[おとこ]の人[ひと]はどうして昨日[きのう]の飲み会[のみかい]に行[い]けませんでしたか。',translation:{id:'Di kantor wanita dan pria berbicara. Mengapa pria tidak bisa datang ke acara minum kemarin?',en:'At work a woman and man talk. Why did the man miss yesterday’s gathering?'}},
    {id:'t2',role:'female',section:'dialogue',text:'きのうの飲み会[のみかい]、来[こ]られなくて残念[ざんねん]でしたね。具合[ぐあい]でも悪[わる]かったんですか。',translation:{id:'Sayang sekali kemarin tidak bisa datang. Apakah sedang kurang enak badan?',en:'Too bad you couldn’t make it yesterday. Were you feeling unwell?'}},
    {id:'t3',role:'male',section:'dialogue',text:'いえ、元気[げんき]なんですが、夕方[ゆうがた]に急[きゅう]な仕事[しごと]が入[はい]って九時[くじ]まで残業[ざんぎょう]になってしまったんです。',translation:{id:'Tidak, saya sehat, tapi sore hari mendadak ada pekerjaan sehingga lembur sampai jam 9.',en:'No, I’m fine—urgent work came in late afternoon and I ended up working overtime until 9.'}},
    {id:'t4',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]はどうして昨日[きのう]の飲み会[のみかい]に行[い]けませんでしたか。',translation:{id:'Mengapa pria tidak bisa datang kemarin?',en:'Why did the man miss yesterday’s gathering?'}},
   ]},
  },
  {
   id:'N4F2-S3-Q11',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'駅[えき]のアナウンスによると、急[いそ]ぐ人[ひと]はどうすればいいですか。',
   options:[{id:'a',text:'三番線[さんばんせん]の普通[ふつう]電車[でんしゃ]に乗[の]る'},{id:'b',text:'四番線[よんばんせん]の快速[かいそく]電車[でんしゃ]に乗[の]る'},{id:'c',text:'駅前[えきまえ]のバスを待[ま]つ'},{id:'d',text:'一時間[いちじかん]ホームで待[ま]つ'}],
   answerId:'b',evidenceTurnIds:['t2'],
   explanation:{id:'Pengumuman menyebut kereta cepat jalur 4 berangkat 5 menit kemudian tetapi tiba lebih dulu di Stasiun Pusat.',en:'The rapid train on Track 4 departs later but arrives sooner at Central Station.'},
   listening:{mondai:'point',glossary:[{term:'快速',reading:'かいそく',meaning:{id:'kereta cepat',en:'rapid train'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'駅[えき]のアナウンスを聞[き]いています。中央[ちゅうおう]駅[えき]へ早[はや]く着[つ]きたい人[ひと]はどうすればいいですか。',translation:{id:'Anda mendengar pengumuman stasiun. Yang ingin cepat sampai Stasiun Pusat harus bagaimana?',en:'You hear a station announcement. What should passengers hurrying to Central Station do?'}},
    {id:'t2',role:'male',section:'dialogue',text:'三番線[さんばんせん]の普通[ふつう]電車[でんしゃ]が先[さき]に出発[しゅっぱつ]しますが、中央[ちゅうおう]駅[えき]には五分[ごふん]後[ご]に四番線[よんばんせん]から出[で]る快速[かいそく]電車[でんしゃ]のほうが早[はや]く着[つ]きます。お急[いそ]ぎの方は四番線[よんばんせん]をご利用[りよう]ください。',translation:{id:'Kereta biasa jalur 3 berangkat duluan, tetapi ke Stasiun Pusat kereta cepat jalur 4 yang berangkat 5 menit kemudian tiba lebih cepat. Yang terburu-buru silakan naik jalur 4.',en:'The local train on Track 3 leaves first, but the rapid train leaving Track 4 five minutes later reaches Central Station sooner. Those in a hurry should take Track 4.'}},
    {id:'t3',role:'narrator',section:'question',text:'中央[ちゅうおう]駅[えき]へ早[はや]く着[つ]きたい人[ひと]はどうすればいいですか。',translation:{id:'Yang ingin cepat sampai Stasiun Pusat harus bagaimana?',en:'What should passengers hurrying to Central Station do?'}},
   ]},
  },
  {
   id:'N4F2-S3-Q12',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'女[おんな]の人[ひと]は、どうして毎日[まいにち]歩[ある]いて通勤[つうきん]していますか。',
   options:[{id:'a',text:'バス代[だい]を節約[せつやく]したいから'},{id:'b',text:'運動[うんどう]不足[ぶそく]を解消[かいしょう]したいから'},{id:'c',text:'近[ちか]くにバス停[てい]がないから'},{id:'d',text:'会社[かいしゃ]にそう言[い]われたから'}],
   answerId:'b',evidenceTurnIds:['t3'],
   explanation:{id:'Karena kerja di kantor kebanyakan duduk dan kurang gerak, ia mulai jalan kaki 30 menit tiap pagi untuk kesehatan.',en:'Because desk work left her lacking exercise, she started walking 30 minutes each morning for health.'},
   listening:{mondai:'point',glossary:[{term:'運動不足',reading:'うんどうぶそく',meaning:{id:'kurang olahraga',en:'lack of exercise'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'男[おとこ]の人[ひと]と女[おんな]の人[ひと]が話[はな]しています。女[おんな]の人[ひと]はどうして歩[ある]いて会社[かいしゃ]へ通[かよ]っていますか。',translation:{id:'Pria dan wanita berbicara. Mengapa wanita berjalan kaki ke kantor?',en:'A man and woman talk. Why does the woman walk to work?'}},
    {id:'t2',role:'male',section:'dialogue',text:'毎朝[まいあさ]三十分[さんじゅっぷん]も歩[ある]いて来[く]るんですか。バス停[てい]が遠[とお]いんですか。',translation:{id:'Tiap pagi jalan kaki 30 menit? Apakah halte busnya jauh?',en:'You walk 30 minutes every morning? Is the bus stop far?'}},
    {id:'t3',role:'female',section:'dialogue',text:'いえ、家[いえ]の前[まえ]にバス停[てい]はあるんですが、デスクワークばかりで運動[うんどう]不足[ぶそく]なので、健康[けんこう]のために歩[ある]くことにしたんです。',translation:{id:'Tidak, depan rumah ada halte, tapi karena kerja duduk terus dan kurang olahraga, demi kesehatan saya putuskan jalan kaki.',en:'No, there’s a stop right outside, but desk work left me lacking exercise so I decided to walk for my health.'}},
    {id:'t4',role:'narrator',section:'question',text:'女[おんな]の人[ひと]はどうして歩[ある]いて会社[かいしゃ]へ通[かよ]っていますか。',translation:{id:'Mengapa wanita berjalan kaki ke kantor?',en:'Why does the woman walk to work?'}},
   ]},
  },
  {
   id:'N4F2-S3-Q13',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'二人[ふたり]は、お祝[いわ]いに何[なに]を贈[おく]ることにしましたか。',
   options:[{id:'a',text:'コーヒーカップのセット'},{id:'b',text:'大[おお]きな花束[はなたば]'},{id:'c',text:'お皿[さら]のセット'},{id:'d',text:'商品券[しょうひんけん]'}],
   answerId:'d',evidenceTurnIds:['t3','t4'],
   explanation:{id:'Cangkir dan piring mungkin sudah punya, jadi mereka sepakat memberi voucher belanja agar penerima bebas memilih sendiri.',en:'They worry about duplicating dishes, so they agree on gift vouchers so the recipient can choose.'},
   listening:{mondai:'point',glossary:[{term:'商品券',reading:'しょうひんけん',meaning:{id:'voucher belanja',en:'gift certificate'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'男[おとこ]の人[ひと]と女[おんな]の人[ひと]が結婚[けっこん]のお祝[いわ]いについて話[はな]しています。二人[ふたり]は何[なに]を贈[おく]ることにしましたか。',translation:{id:'Pria dan wanita membicarakan hadiah pernikahan. Apa yang mereka putuskan untuk diberikan?',en:'A man and woman discuss a wedding gift. What do they decide to give?'}},
    {id:'t2',role:'male',section:'dialogue',text:'お祝[いわ]い、コーヒーカップかお皿[さら]のセットはどうかな。',translation:{id:'Hadiahnya, bagaimana kalau set cangkir kopi atau piring?',en:'For the gift, how about a coffee cup or plate set?'}},
    {id:'t3',role:'female',section:'dialogue',text:'食器[しょっき]はほかの人[ひと]からもらうかもしれないし、自分[じぶん]で好[す]きなものを買[か]えるように商品券[しょうひんけん]にしない？',translation:{id:'Peralatan makan mungkin sudah dapat dari orang lain, bagaimana kalau voucher belanja supaya mereka bisa beli barang yang disukai sendiri?',en:'They might get tableware from others—why not gift certificates so they can buy what they want?'}},
    {id:'t4',role:'male',section:'dialogue',text:'たしかに、それが一番[いちばん]喜[よろこ]ばれそうだね。',translation:{id:'Benar juga, sepertinya itu yang paling disukai.',en:'True, they’ll probably appreciate that most.'}},
    {id:'t5',role:'narrator',section:'question',text:'二人[ふたり]は何[なに]を贈[おく]ることにしましたか。',translation:{id:'Apa yang mereka putuskan untuk diberikan?',en:'What do they decide to give?'}},
   ]},
  },
  {
   id:'N4F2-S3-Q14',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'男[おとこ]の人[ひと]は、この小説[しょうせつ]についてどう思[おも]っていますか。',
   options:[{id:'a',text:'最初[さいしょ]から最後[さいご]まで退屈[たいくつ]だった'},{id:'b',text:'最初[さいしょ]は少し難[むずか]しかったが、最後[さいご]はとても感動[かんどう]した'},{id:'c',text:'長[なが]すぎて途中[とちゅう]で読むのをやめた'},{id:'d',text:'映画[えいが]のほうが面白[おもしろ]かった'}],
   answerId:'b',evidenceTurnIds:['t3'],
   explanation:{id:'Awalnya banyak tokoh sehingga agak membingungkan, tetapi bagian akhirnya sangat menyentuh hingga membuatnya terharu.',en:'The start had many characters and felt tricky, but the ending deeply moved him.'},
   listening:{mondai:'point',glossary:[{term:'感動する',reading:'かんどうする',meaning:{id:'terharu / terkesan mendalam',en:'to be deeply moved'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'女[おんな]の人[ひと]と男[おとこ]の人[ひと]が本[ほん]の感想[かんそう]を話[はな]しています。男[おとこ]の人[ひと]はその小説[しょうせつ]をどう思[おも]いましたか。',translation:{id:'Wanita dan pria membicarakan kesan buku. Bagaimana pendapat pria tentang novel itu?',en:'A woman and man discuss a book. What did the man think of the novel?'}},
    {id:'t2',role:'female',section:'dialogue',text:'先日[せんじつ]貸[か]した小説[しょうせつ]、もう読[よ]み終[お]わりましたか。',translation:{id:'Novel yang saya pinjamkan kemarin sudah selesai dibaca?',en:'Have you finished the novel I lent you?'}},
    {id:'t3',role:'male',section:'dialogue',text:'はい！最初[さいしょ]は登場[とうじょう]人物[じんぶつ]が多[おお]くて少し難[むずか]しかったんですが、最後[さいご]の場面[ばめん]は本当[ほんとう]に感動[かんどう]しました。',translation:{id:'Sudah! Awalnya tokohnya banyak jadi agak sulit, tapi adegan akhirnya benar-benar menyentuh hati.',en:'Yes! At first there were lots of characters so it was tricky, but the final scene really moved me.'}},
    {id:'t4',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]はその小説[しょうせつ]をどう思[おも]いましたか。',translation:{id:'Bagaimana pendapat pria tentang novel itu?',en:'What did the man think of the novel?'}},
   ]},
  },
  {
   id:'N4F2-S3-Q15',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'女[おんな]の人[ひと]は、今週末[こんしゅうまつ]どう過[す]ごしますか。',
   options:[{id:'a',text:'実家[じっか]へ帰[かえ]る'},{id:'b',text:'友達[ともだち]の引[ひ]っ越[こ]しを手伝[てつだ]う'},{id:'c',text:'一人[ひとり]で温泉[おんせん]へ行[い]く'},{id:'d',text:'会社[かいしゃ]で休日[きゅうじつ]出勤[しゅっきん]する'}],
   answerId:'b',evidenceTurnIds:['t3'],
   explanation:{id:'Rencana pulang ke rumah orang tua digeser bulan depan karena akhir pekan ini sudah berjanji membantu pindahan teman.',en:'She postponed visiting her parents to next month because she promised to help a friend move.'},
   listening:{mondai:'point',glossary:[{term:'実家',reading:'じっか',meaning:{id:'rumah orang tua',en:'parents’ home'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'男[おとこ]の人[ひと]と女[おんな]の人[ひと]が週末[しゅうまつ]の予定[よてい]を話[はな]しています。女[おんな]の人[ひと]は今週末[こんしゅうまつ]何[なに]をしますか。',translation:{id:'Pria dan wanita membicarakan rencana akhir pekan. Apa yang dilakukan wanita akhir pekan ini?',en:'A man and woman discuss weekend plans. What will the woman do this weekend?'}},
    {id:'t2',role:'male',section:'dialogue',text:'三連休[さんれんきゅう]、実家[じっか]へ帰[かえ]るんですか。',translation:{id:'Libur tiga hari ini mau pulang ke rumah orang tua?',en:'Heading to your parents’ place for the long weekend?'}},
    {id:'t3',role:'female',section:'dialogue',text:'実家[じっか]は来月[らいげつ]にすることにしました。今週末[こんしゅうまつ]は友達[ともだち]の引[ひ]っ越[こ]しを手伝[てつだ]う約束[やくそく]をしているんです。',translation:{id:'Pulang ke rumah orang tua saya geser bulan depan. Akhir pekan ini saya sudah janji membantu pindahan teman.',en:'I moved the visit home to next month. This weekend I promised to help a friend move.'}},
    {id:'t4',role:'narrator',section:'question',text:'女[おんな]の人[ひと]は今週末[こんしゅうまつ]何[なに]をしますか。',translation:{id:'Apa yang dilakukan wanita akhir pekan ini?',en:'What will the woman do this weekend?'}},
   ]},
  },

  // --- Mondai 3: Utterance (5 Q with line-art scenes, balanced a/b/c) ---
  {
   id:'N4F2-S3-Q16',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。お先[さき]に失礼[しつれい]します。'},
    {id:'b',text:'２。いらっしゃいませ。'},
    {id:'c',text:'３。おじゃましました。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Pamit pulang duluan saat rekan kantor masih bekerja memakai 「お先に失礼します」.',en:'Leaving the office ahead of working coworkers uses 「お先に失礼します」.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'オフィス',speakerRole:'社員[しゃいん]',listenerRole:'同僚[どうりょう]',description:'自分[じぶん]の担当[たんとう]が終[お]わったので、他[ほか]の人[ひと]より先[さき]に退社[たいしゃ]します。',descriptionTranslation:{id:'Tugasmu sudah selesai sehingga kamu pulang kantor lebih dulu daripada rekan lain.',en:'Your tasks are done and you are leaving the office ahead of your coworkers.'},illustration:'office-leave'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'自分[じぶん]の仕事[しごと]が終[お]わりました。他[ほか]の同僚[どうりょう]より先[さき]に帰[かえ]るとき、何[なん]と言[い]いますか。',translation:{id:'Pekerjaan selesai dan pulang lebih dulu dari rekan kerja. Apa yang dikatakan?',en:'Your work is done and you leave ahead of colleagues. What do you say?'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。お先[さき]に失礼[しつれい]します。',translation:{id:'1. Permisi saya pulang duluan.',en:'1. Excuse me for leaving first.'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。いらっしゃいませ。',translation:{id:'2. Selamat datang.',en:'2. Welcome.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。おじゃましました。',translation:{id:'3. Maaf telah mengganggu (saat pamit dari rumah orang lain).',en:'3. Thank you for having me (leaving someone’s home).'}},
   ]},
  },
  {
   id:'N4F2-S3-Q17',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。少[すこ]し寒[さむ]いので、窓[まど]を開[あ]けてください。'},
    {id:'b',text:'２。すみません、エアコンが少[すこ]し強[つよ]いようなので、弱[よわ]くしていただけませんか。'},
    {id:'c',text:'３。すみません、もっと強[つよ]くしてさしあげましょうか。'},
   ],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Meminta staf melemahkan AC dengan lembut memakai 「弱くしていただけませんか」.',en:'Politely asking staff to lower the AC strength uses 「弱くしていただけませんか」.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'レストラン',speakerRole:'客[きゃく]',listenerRole:'店員[てんいん]',description:'冷房[れいぼう]の風[かぜ]が強[つよ]くて寒[さむ]いので、風[かぜ]を弱[よわ]くしてほしいです。',descriptionTranslation:{id:'Angin AC terlalu kencang dan dingin sehingga kamu ingin meminta pelayan melemahkannya.',en:'The air conditioning breeze is too cold and you want the server to turn it down.'},illustration:'restaurant-cold'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'レストランで冷房[れいぼう]が強[つよ]くて寒[さむ]いです。店員[てんいん]に弱[よわ]くしてほしいとき、何[なん]と言[い]いますか。',translation:{id:'Di restoran AC terlalu kencang dan dingin. Apa yang dikatakan kepada pelayan?',en:'At a restaurant the AC is too strong and cold. What do you say to the server?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。少[すこ]し寒[さむ]いので、窓[まど]を開[あ]けてください。',translation:{id:'1. Agak dingin, tolong buka jendela.',en:'1. It’s chilly, please open the window.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。すみません、エアコンが少[すこ]し強[つよ]いようなので、弱[よわ]くしていただけませんか。',translation:{id:'2. Permisi, sepertinya AC-nya agak kencang, maukah dikecilkan sedikit?',en:'2. Excuse me, the AC feels a bit strong; could you turn it down slightly?'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。すみません、もっと強[つよ]くしてさしあげましょうか。',translation:{id:'3. Permisi, mau saya kencangkan lagi untuk Anda?',en:'3. Excuse me, shall I turn it up for you?'}},
   ]},
  },
  {
   id:'N4F2-S3-Q18',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。お大事[だいじ]に。残[のこ]りの仕事[しごと]は私[わたし]に任[まか]せてください。'},
    {id:'b',text:'２。おめでとうございます。残[のこ]りの仕事[しごと]をお願[ねが]いします。'},
    {id:'c',text:'３。具合[ぐあい]が悪[わる]いなら、私[わたし]の仕事[しごと]を手伝[てつだ]ってください。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Menunjukkan perhatian kepada rekan yang kurang sehat dan menawarkan mengambil alih sisa pekerjaannya.',en:'Wishing a sick coworker well and offering to take over their remaining work is ideal.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'オフィス',speakerRole:'あなた',listenerRole:'同僚[どうりょう]',description:'具合[ぐあい]が悪[わる]そうな同僚[どうりょう]に、心配[しんぱい]しなくていいと伝[つた]えたいです。',descriptionTranslation:{id:'Rekan kerjamu tampak kurang sehat dan kamu ingin meyakinkannya bahwa ia tidak perlu khawatir soal pekerjaannya.',en:'A coworker looks unwell and you want to reassure them not to worry about the remaining work.'},illustration:'office-sick-coworker'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'同僚[どうりょう]の具合[ぐあい]が悪[わる]そうです。仕事[しごと]を代[か]わってあげたいとき、何[なん]と言[い]いますか。',translation:{id:'Rekan kerja tampak kurang sehat dan kamu ingin menggantikan pekerjaannya. Apa yang dikatakan?',en:'A coworker looks unwell and you want to cover their work. What do you say?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。お大事[だいじ]に。残[のこ]りの仕事[しごと]は私[わたし]に任[まか]せてください。',translation:{id:'1. Semoga lekas sembuh. Sisa pekerjaannya serahkan pada saya saja.',en:'1. Take care. Leave the rest of the work to me.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。おめでとうございます。残[のこ]りの仕事[しごと]をお願[ねが]いします。',translation:{id:'2. Selamat ya. Tolong sisa pekerjaannya.',en:'2. Congratulations. Please do the rest of the work.'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。具合[ぐあい]が悪[わる]いなら、私[わたし]の仕事[しごと]を手伝[てつだ]ってください。',translation:{id:'3. Kalau kurang sehat, tolong bantu pekerjaan saya.',en:'3. If you feel sick, please help with my work.'}},
   ]},
  },
  {
   id:'N4F2-S3-Q19',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。すみません、病院[びょういん]へ来[き]てください。'},
    {id:'b',text:'２。すみません、予約[よやく]していませんでしたが、今日[きょう]診[み]ていただけますか。'},
    {id:'c',text:'３。すみません、私[わたし]が診[み]てさしあげます。'},
   ],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Menanyakan dengan sopan apakah bisa diperiksa hari ini tanpa reservasi memakai 「診ていただけますか」.',en:'Politely asking if you can be seen today without an appointment uses 「診ていただけますか」.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'クリニックの受付[うけつけ]',speakerRole:'患者[かんじゃ]',listenerRole:'受付[うけつけ]',description:'予約[よやく]をしていませんが、今日[きょう]診察[しんさつ]を受[う]けられるか聞[き]きたいです。',descriptionTranslation:{id:'Kamu belum membuat reservasi, namun ingin menanyakan apakah bisa diperiksa hari ini.',en:'You do not have an appointment, and you want to ask if you can be seen today.'},illustration:'clinic-reschedule'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'予約[よやく]をせずにクリニックへ来[き]ました。今日[きょう]診[み]てもらえるか聞[き]きたいとき、何[なん]と言[い]いますか。',translation:{id:'Datang ke klinik tanpa reservasi dan ingin tanya apakah bisa diperiksa hari ini. Apa yang dikatakan?',en:'You arrive at a clinic without an appointment and want to ask if you can be seen today. What do you say?'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。すみません、病院[びょういん]へ来[き]てください。',translation:{id:'1. Permisi, tolong datang ke rumah sakit.',en:'1. Excuse me, please come to the hospital.'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。すみません、予約[よやく]していませんでしたが、今日[きょう]診[み]ていただけますか。',translation:{id:'2. Permisi, saya belum reservasi, apakah hari ini bisa diperiksa?',en:'2. Excuse me, I don’t have an appointment—could I be seen today?'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。すみません、私[わたし]が診[み]てさしあげます。',translation:{id:'3. Permisi, saya yang akan memeriksa Anda.',en:'3. Excuse me, I will examine you.'}},
   ]},
  },
  {
   id:'N4F2-S3-Q20',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。課長[かちょう]、今日[きょう]は休[やす]んでください。'},
    {id:'b',text:'２。課長[かちょう]、病院[びょういん]へ行[い]ったほうがいいですよ。'},
    {id:'c',text:'３。すみません、急[きゅう]に体調[たいちょう]が悪[わる]くなったので、午後[ごご]休[やす]ませていただけませんか。'},
   ],
   answerId:'c',evidenceTurnIds:['c3'],
   explanation:{id:'Meminta izin cuti setengah hari kepada atasan memakai bentuk kausatif sopan 「休ませていただけませんか」.',en:'Requesting half-day sick leave from a manager uses 「休ませていただけませんか」.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'会社[かいしゃ]',speakerRole:'社員[しゃいん]',listenerRole:'課長[かちょう]',description:'急[きゅう]に体調[たいちょう]が悪[わる]くなったので、午後[ごご]休[やす]みたいと課長[かちょう]に伝[つた]えたいです。',descriptionTranslation:{id:'Kondisi badanmu mendadak memburuk sehingga kamu ingin meminta izin libur siang kepada kepala seksi.',en:'You suddenly feel unwell and want to ask your manager for the afternoon off.'},illustration:'office-fever'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'会社[かいしゃ]で急[きゅう]に体調[たいちょう]が悪[わる]くなりました。午後[ごご]休[やす]みたいとき、課長[かちょう]に何[なん]と言[い]いますか。',translation:{id:'Di kantor mendadak tidak enak badan dan ingin izin istirahat siang ini. Apa yang dikatakan pada kepala seksi?',en:'You suddenly feel sick at work and want the afternoon off. What do you say to your manager?'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。課長[かちょう]、今日[きょう]は休[やす]んでください。',translation:{id:'1. Kepala Seksi, hari ini tolong istirahat.',en:'1. Manager, please take today off.'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。課長[かちょう]、病院[びょういん]へ行[い]ったほうがいいですよ。',translation:{id:'2. Kepala Seksi, sebaiknya Anda ke rumah sakit.',en:'2. Manager, you should go to the hospital.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。すみません、急[きゅう]に体調[たいちょう]が悪[わる]くなったので、午後[ごご]休[やす]ませていただけませんか。',translation:{id:'3. Maaf, mendadak badan saya kurang sehat, bolehkah saya izin libur siang ini?',en:'3. Excuse me, I suddenly feel unwell—might I take the afternoon off?'}},
   ]},
  },

  // --- Mondai 4: Response (8 Q, balanced a/b/c) ---
  {
   id:'N4F2-S3-Q21',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。ええ、ぜひ拝見[はいけん]させてください。'},{id:'b',text:'２。ええ、ぜひご覧[らん]ください。'},{id:'c',text:'３。いいえ、まだ見[み]ていません。'}],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Atasan/rekan menawarkan melihat album foto baru (ご覧になりますか). Diri sendiri menjawab dengan kenjōgo 拝見させてください (izinkan saya melihatnya).',en:'Accepting an offer to view photos uses humble 拝見させてください (not respectful ご覧ください for yourself).'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'female',section:'dialogue',text:'旅行[りょこう]の写真[しゃしん]ができたんですが、ご覧[らん]になりますか。',translation:{id:'Foto-foto perjalanannya sudah jadi, apakah Anda berkenan melihatnya?',en:'My travel photos are ready—would you care to take a look?'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。ええ、ぜひ拝見[はいけん]させてください。',translation:{id:'1. Ya, tentu, izinkan saya melihatnya.',en:'1. Yes, I would love to see them.'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。ええ、ぜひご覧[らん]ください。',translation:{id:'2. Ya, silakan Anda lihat (salah arah).',en:'2. Yes, please look at them (wrong direction).'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。いいえ、まだ見[み]ていません。',translation:{id:'3. Tidak, saya belum melihat.',en:'3. No, I haven’t seen them yet.'}},
   ]},
  },
  {
   id:'N4F2-S3-Q22',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。はい、もうすぐ出発[しゅっぱつ]します。'},{id:'b',text:'２。あ、私[わたし]が代[か]わりに電話[でんわ]しておきましょうか。'},{id:'c',text:'３。いいえ、どういたしまして。'}],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Mendengar rekan bingung tidak sempat menelepon, menawarkan bantuan dengan 「代わりに電話しておきましょうか」 sangat alami.',en:'Offering to make the call on their behalf is natural and helpful.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'male',section:'dialogue',text:'困[こま]ったな、これから会議[かいぎ]なのに、業者[ぎょうしゃ]に連絡[れんらく]する時間[じかん]がないや。',translation:{id:'Gawat nih, sebentar lagi rapat tapi tidak ada waktu menghubungi vendor.',en:'Oh no, I have a meeting now and no time to call the vendor.'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。はい、もうすぐ出発[しゅっぱつ]します。',translation:{id:'1. Ya, sebentar lagi berangkat.',en:'1. Yes, departing soon.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。あ、私[わたし]が代[か]わりに電話[でんわ]しておきましょうか。',translation:{id:'2. Oh, mau saya teleponkan sebagai gantinya?',en:'2. Oh, shall I call them for you instead?'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。いいえ、どういたしまして。',translation:{id:'3. Tidak, sama-sama.',en:'3. No, you’re welcome.'}},
   ]},
  },
  {
   id:'N4F2-S3-Q23',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。はい、とても広[ひろ]い部屋[へや]ですよ。'},{id:'b',text:'２。いいえ、まだ着[つ]いていません。'},{id:'c',text:'３。すみません、すぐ消[け]してきます。'}],
   answerId:'c',evidenceTurnIds:['c3'],
   explanation:{id:'Diberi tahu bahwa lampu ruang rapat masih menyala (つけっぱなし), respons tepat adalah minta maaf dan segera mematikannya.',en:'When told the meeting room light was left on, apologizing and going to turn it off fits.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'female',section:'dialogue',text:'会議室[かいぎしつ]の電気[でんき]、ついたままになっていましたよ。',translation:{id:'Lampu ruang rapatnya masih menyala terus lho.',en:'The meeting room lights were left on.'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。はい、とても広[ひろ]い部屋[へや]ですよ。',translation:{id:'1. Ya, ruangannya sangat luas.',en:'1. Yes, it is a spacious room.'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。いいえ、まだ着[つ]いていません。',translation:{id:'2. Tidak, belum sampai.',en:'2. No, not arrived yet.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。すみません、すぐ消[け]してきます。',translation:{id:'3. Maaf, segera saya matikan.',en:'3. Sorry, I’ll go turn them off right away.'}},
   ]},
  },
  {
   id:'N4F2-S3-Q24',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。そうらしいですね。楽[たの]しみですね。'},{id:'b',text:'２。いいえ、まだ食[た]べたことがありません。'},{id:'c',text:'３。はい、お気[き]をつけて。'}],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Menanggapi kabar baru (新しいカフェができるそうですよ) dengan antusias memakai そうらしいですね。楽しみですね.',en:'Responding to news about a new cafe opening uses そうらしいですね。楽しみですね.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'male',section:'dialogue',text:'来月[らいげつ]、駅前[えきまえ]に新[あたら]しいパン屋[や]ができるそうですよ。',translation:{id:'Katanya bulan depan akan buka toko roti baru di depan stasiun lho.',en:'I heard a new bakery is opening in front of the station next month.'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。そうらしいですね。楽[たの]しみですね。',translation:{id:'1. Kabarnya begitu ya. Menyenangkan sekali ya.',en:'1. So I heard! That sounds exciting.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。いいえ、まだ食[た]べたことがありません。',translation:{id:'2. Tidak, saya belum pernah makan.',en:'2. No, I’ve never eaten it.'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。はい、お気[き]をつけて。',translation:{id:'3. Ya, hati-hati di jalan.',en:'3. Yes, take care.'}},
   ]},
  },
  {
   id:'N4F2-S3-Q25',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。いいえ、もっと強[つよ]くしてください。'},{id:'b',text:'２。ええ、おかげさまでだいぶよくなりました。'},{id:'c',text:'３。はい、おめでとうございます。'}],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Menjawab pertanyaan kabar kesehatan setelah sakit (もう大丈夫ですか) secara sopan memakai ええ、おかげさまでだいぶよくなりました.',en:'Replying to concern about recovering from a cold uses ええ、おかげさまでだいぶよくなりました.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'female',section:'dialogue',text:'風邪[かぜ]をひいたと聞[き]きましたが、もう大丈夫[だいじょうぶ]ですか。',translation:{id:'Saya dengar Anda masuk angin, apakah sekarang sudah membaik?',en:'I heard you caught a cold—are you feeling better now?'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。いいえ、もっと強[つよ]くしてください。',translation:{id:'1. Tidak, tolong buat lebih kuat.',en:'1. No, please make it stronger.'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。ええ、おかげさまでだいぶよくなりました。',translation:{id:'2. Ya, berkat doa Anda sudah jauh membaik.',en:'2. Yes, thanks to you I’m much better.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。はい、おめでとうございます。',translation:{id:'3. Ya, selamat ya.',en:'3. Yes, congratulations.'}},
   ]},
  },
  {
   id:'N4F2-S3-Q26',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。はい、いただきます。'},{id:'b',text:'２。いいえ、ちがいますよ。'},{id:'c',text:'３。ええ、ぜひよろしくお願[ねが]いします。'}],
   answerId:'c',evidenceTurnIds:['c3'],
   explanation:{id:'Menerima tawaran baik untuk mengirim bahan lewat email (後でメールでお送りしましょうか) memakai ぜひよろしくお願いします.',en:'Accepting an offer to email materials uses ええ、ぜひよろしくお願いします.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'male',section:'dialogue',text:'今日[きょう]の資料[しりょう]、後[あと]でメールでもお送[おく]りしましょうか。',translation:{id:'Materi hari ini, apakah saya kirimkan juga lewat email nanti?',en:'Shall I also email you today’s materials later?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。はい、いただきます。',translation:{id:'1. Ya, selamat makan.',en:'1. Yes, thank you for the meal.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。いいえ、ちがいますよ。',translation:{id:'2. Tidak, salah lho.',en:'2. No, that’s wrong.'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。ええ、ぜひよろしくお願[ねが]いします。',translation:{id:'3. Ya, mohon bantuannya ya.',en:'3. Yes, please do—thank you!.'}},
   ]},
  },
  {
   id:'N4F2-S3-Q27',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。いえ、どうぞお構[かま]いなく。'},{id:'b',text:'２。はい、もうすぐ帰[かえ]ります。'},{id:'c',text:'３。ええ、とても寒[さむ]いですね。'}],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Menjawab tawaran tuan rumah yang terlalu repot (お茶でも入れましょうか) dengan sopan memakai いえ、どうぞお構いなく (Tidak usah repot-repot).',en:'Politely telling a host not to go to any trouble uses いえ、どうぞお構いなく.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'female',section:'dialogue',text:'今[いま]すぐお茶[ちゃ]とお菓子[かし]を用意[ようい]しますから、少[すこ]しお待[ま]ちくださいね。',translation:{id:'Sebentar lagi saya siapkan teh dan kue, silakan tunggu sebentar ya.',en:'I will prepare tea and sweets right away, so please wait a moment.'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。いえ、どうぞお構[かま]いなく。',translation:{id:'1. Tidak usah, jangan repot-repot.',en:'1. Oh no, please don’t go to any trouble.'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。はい、もうすぐ帰[かえ]ります。',translation:{id:'2. Ya, sebentar lagi saya pulang.',en:'2. Yes, I’m leaving soon.'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。ええ、とても寒[さむ]いですね。',translation:{id:'3. Ya, sangat dingin ya.',en:'3. Yes, it is very cold.'}},
   ]},
  },
  {
   id:'N4F2-S3-Q28',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。いいえ、まだ買[か]いませんでした。'},{id:'b',text:'２。はい、かしこまりました。すぐ伝[つた]えます。'},{id:'c',text:'３。はい、お疲[つか]れさまでした。'}],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Menjawab permintaan menitipkan pesan kepada rekan (田中さんに伝えていただけますか) secara sopan: はい、かしこまりました。すぐ伝えます.',en:'Accepting a request to pass on a message uses はい、かしこまりました。すぐ伝えます.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'male',section:'dialogue',text:'すみません、田中[たなか]さんが戻[もど]ったら、私[わたし]に電話[でんわ]するよう伝[つた]えていただけますか。',translation:{id:'Permisi, kalau Pak Tanaka kembali, tolong sampaikan agar menelepon saya.',en:'Excuse me, when Tanaka gets back, could you tell him to call me?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。いいえ、まだ買[か]いませんでした。',translation:{id:'1. Tidak, belum beli.',en:'1. No, I haven’t bought it yet.'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。はい、かしこまりました。すぐ伝[つた]えます。',translation:{id:'2. Baik, segera saya sampaikan.',en:'2. Certainly, I will tell him right away.'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。はい、お疲[つか]れさまでした。',translation:{id:'3. Ya, terima kasih kerja kerasnya.',en:'3. Yes, good work today.'}},
   ]},
  },
 ],
};
