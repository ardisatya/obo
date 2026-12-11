import {MONDAI_LABELS,makeSections} from '../shared.mjs';

export default {
 id:'N4-FULL-01',
 format:'full',
 title:{id:'Simulasi Penuh JLPT N4 · Paket 01',en:'JLPT N4 Full Mock Exam · Pack 01'},
 subtitle:{id:'Gladi bersih waktu resmi 115 menit (25 + 55 + 35 mnt · 56 soal)',en:'Official 115-minute rehearsal (25 + 55 + 35 min · 56 questions)'},
 summary:{
  id:'Simulasi penuh JLPT N4 berdurasi 115 menit resmi berisi 24 soal 文字・語彙, 24 soal 文法・読解 (★ susun kalimat, cloze 4 rumpang, bacaan pendek, menengah, dan info), serta 8 soal 聴解 di seluruh 4 Mondai resmi.',
  en:'Full 115-minute JLPT N4 mock exam featuring 24 Vocab/Kanji, 24 Grammar/Reading (★ star-order, 4-blank cloze, short/medium/info passages), and 8 Listening questions across all 4 official Mondai.',
 },
 sections:makeSections({mojiSec:25*60,bunpouSec:55*60,choukaiSec:35*60}),
 clozePassages:[
  {
   id:'N4-F01-CLZ1',
   title:'コラム：日本の電車とマナー',
   intro:'次の文章を読んで、【1】から【4】に入る最もよいものを選んでください。',
   paragraphs:[
    '日本[にほん]へ来[き]たばかりのころ、電車[でんしゃ]の中[なか]がとても静[しず]かなことに驚[おどろ]きました。込[こ]んでいる朝[あさ]の電車[でんしゃ]でも、大声[おおごえ]で話[はな]している人[ひと]はほとんど【1】。',
    '車内[しゃない]のアナウンスでも、「携帯電話[けいたいでんわ]はマナーモードにして、通話[つうわ]はご遠慮[えんりょ]ください」とよく【2】。最初[さいしょ]は少[すこ]し厳[きび]しいと感[かん]じましたが、今[いま]は静[しず]かに本[ほん]が読[よ]める【3】、とても快適[かいてき]だと思[おも]います。',
    '国[くに]によってマナーは違[ちが]いますが、みんなが気持[きも]ちよく過[す]ごす【4】の工夫[くふう]なのだとわかりました。',
   ],
   fullTranslation:{
    id:'Saat baru datang ke Jepang, saya terkejut melihat betapa tenangnya di dalam kereta. Bahkan di kereta pagi yang penuh sesak, hampir tidak ada orang yang berbicara keras. Di pengumuman kereta pun sering dikatakan "Harap aktifkan mode senyap ponsel dan hindari menelepon". Awalnya terasa agak ketat, tetapi sekarang karena bisa membaca buku dengan tenang, menurut saya sangat nyaman. Etika berbeda-beda di tiap negara, tetapi saya mengerti itu adalah cara agar semua orang dapat merasa nyaman.',
    en:'When I first came to Japan, I was surprised by how quiet it is inside trains. Even on crowded morning trains, hardly anyone talks loudly. In-train announcements often remind passengers to set phones to silent mode and refrain from calls. At first it felt strict, but now because I can read quietly, I find it very comfortable. Manners differ by country, yet I realized it is a way for everyone to share the space pleasantly.',
   },
  },
 ],
 readingPassages:[
  {
   id:'N4-F01-RD1',
   kind:'short',
   title:'ご案内：エレベーター点検[てんけん]のお知[し]らせ',
   documentLabel:'お知らせ',
   blocks:[
    {
     type:'notice-box',
     heading:'入居者[にゅうきょしゃ]のみなさまへ',
     sentences:[
      {id:'s1',ja:'来週[らいしゅう]の水曜日[すいようび]（6月14日）の午前[ごぜん]10時[じ]から12時[じ]まで、エレベーターの安全[あんぜん]点検[てんけん]を行[おこな]います。',translation:{id:'Rabu depan (14 Juni) pukul 10:00–12:00 akan dilakukan pemeriksaan keamanan lift.',en:'Next Wednesday (June 14) from 10:00 AM to 12:00 PM, elevator safety inspection will be conducted.'}},
      {id:'s2',ja:'その間[あいだ]、エレベーターは利用[りよう]できませんので、階段[かいだん]をお使[つか]いください。',translation:{id:'Selama waktu tersebut lift tidak dapat digunakan, jadi harap memakai tangga.',en:'During that time the elevator cannot be used, so please take the stairs.'}},
      {id:'s3',ja:'作業[さぎょう]が予定[よてい]より早[はや]く終[お]わった場合[ばあい]は、すぐにご利用[りよう]いただけます。',translation:{id:'Apabila pekerjaan selesai lebih awal dari jadwal, lift dapat segera digunakan kembali.',en:'If work finishes earlier than scheduled, the elevator will reopen immediately.'}},
     ],
    },
   ],
   glossary:[
    {term:'点検',reading:'てんけん',meaning:{id:'pemeriksaan teknis / inspeksi',en:'inspection / maintenance check'}},
    {term:'作業',reading:'さぎょう',meaning:{id:'pekerjaan teknis',en:'work / operation'}},
   ],
   fullTranslation:{
    id:'Kepada penghuni: Rabu depan 14 Juni pukul 10:00–12:00 ada inspeksi keamanan lift. Selama itu lift tidak bisa dipakai, silakan gunakan tangga. Jika selesai lebih awal, lift langsung bisa dipakai kembali.',
    en:'To residents: Next Wednesday June 14 from 10:00–12:00 there is an elevator safety inspection. Please use the stairs during that time. If work ends early, service resumes immediately.',
   },
  },
  {
   id:'N4-F01-RD2',
   kind:'short',
   title:'メール：レポート提出[ていしゅつ]のお詫[わ]びと相談[そうだん]',
   documentLabel:'メール',
   header:{from:'タン',to:'高橋[たかはし]先生[せんせい]',subject:'レポートの提出について'},
   blocks:[
    {
     type:'paragraph',
     sentences:[
      {id:'s1',ja:'高橋[たかはし]先生[せんせい]、お世話[せわ]になっております。水曜日[すいようび]の授業[じゅぎょう]を受[う]けているタンです。',translation:{id:'Profesor Takahashi, terima kasih atas bimbingannya. Saya Tan dari kelas hari Rabu.',en:'Professor Takahashi, thank you for your guidance. This is Tan from the Wednesday class.'}},
      {id:'s2',ja:'今度[こんど]の金曜日[きんようび]までにレポートを提出[ていしゅつ]する予定[よてい]でしたが、昨日[きのう]から高[たか]い熱[ねつ]が出[で]てしまい、まだ書[か]き終[お]わっておりません。',translation:{id:'Seharusnya saya mengumpulkan laporan paling lambat Jumat ini, tetapi sejak kemarin saya demam tinggi sehingga belum selesai menulis.',en:'I was supposed to submit the report by this Friday, but I have had a high fever since yesterday and have not finished writing it.'}},
      {id:'s3',ja:'大変[たいへん]申[もう]し訳[わけ]ありませんが、来週[らいしゅう]の月曜日[げつようび]まで提出[ていしゅつ]を待[ま]っていただけないでしょうか。',translation:{id:'Mohon maaf sekali, bisakah saya meminta perpanjangan pengumpulan sampai Senin depan?',en:'I am very sorry, but would it be possible to wait until next Monday for submission?'}},
     ],
    },
   ],
   glossary:[
    {term:'提出',reading:'ていしゅつ',meaning:{id:'pengumpulan (tugas/dokumen)',en:'submission'}},
    {term:'申し訳ありません',reading:'もうしわけありません',meaning:{id:'mohon maaf sebesar-besarnya',en:'I am terribly sorry'}},
   ],
   fullTranslation:{
    id:'Kepada Prof. Takahashi: Saya Tan dari kelas Rabu. Seharusnya saya mengumpulkan laporan paling lambat Jumat ini, tetapi sejak kemarin demam tinggi sehingga belum selesai. Mohon maaf, bisakah ditunggu sampai Senin depan?',
    en:'Dear Prof. Takahashi: This is Tan from Wednesday’s class. I was due to submit my report by Friday, but I came down with a high fever yesterday and could not finish. May I submit it by next Monday?',
   },
  },
  {
   id:'N4-F01-RD3',
   kind:'medium',
   title:'アルバイトで学[まな]んだこと',
   documentLabel:'エッセイ',
   blocks:[
    {
     type:'paragraph',
     sentences:[
      {id:'s1',ja:'私[わたし]は大学[だいがく]一年生[いちねんせい]のときから、駅[えき]の近[ちか]くにあるパン屋[や]さんでアルバイトをしています。',translation:{id:'Sejak tahun pertama kuliah, saya bekerja paruh waktu di toko roti dekat stasiun.',en:'Since my freshman year of university, I have worked part-time at a bakery near the station.'}},
      {id:'s2',ja:'初[はじ]めたころは、パンの名前[なまえ]や値段[ねだん]を覚[おぼ]えるのが大変[たいへん]で、レジで何度[なんど]も失敗[しっぱい]しました。',translation:{id:'Saat awal bekerja, menghafal nama dan harga roti sangat sulit sehingga saya berkali-kali salah di kasir.',en:'At first, memorizing bread names and prices was tough, and I made repeated mistakes at the register.'}},
     ],
    },
    {
     type:'paragraph',
     sentences:[
      {id:'s3',ja:'そんなとき、店長[てんちょう]が「失敗[しっぱい]を気[き]にしすぎなくていいよ。大事[だいじ]なのは、お客[きゃく]さまに笑顔[えがお]であいさつすることだから」と言[い]ってくれました。',translation:{id:'Saat itu, manajer toko berkata, "Tidak usah terlalu memikirkan kesalahan. Yang penting adalah menyapa pelanggan dengan senyuman."',en:'At that time, the store manager told me, "Don’t worry too much about mistakes. What matters is greeting customers with a smile."'}},
      {id:'s4',ja:'その言葉[ことば]を聞[き]いて気持[きも]ちが楽[らく]になり、仕事[しごと]がだんだん楽[たの]しくなりました。',translation:{id:'Mendengar ucapan itu hati saya jadi lega dan pekerjaan perlahan terasa menyenangkan.',en:'Hearing those words put me at ease, and work gradually became enjoyable.'}},
      {id:'s5',ja:'今[いま]では、常連[じょうれん]のお客[きゃく]さまとも気軽[きがる]に話[はな]せるようになり、このアルバイトを続[つづ]けて本当[ほんとう]によかったと思[おも]っています。',translation:{id:'Sekarang saya bahkan sudah bisa mengobrol santai dengan pelanggan tetap, dan merasa sangat bersyukur terus melanjutkan kerja paruh waktu ini.',en:'Now I can chat casually with regular customers, and I am truly glad I kept up this part-time job.'}},
     ],
    },
   ],
   glossary:[
    {term:'店長',reading:'てんちょう',meaning:{id:'manajer toko',en:'store manager'}},
    {term:'常連',reading:'じょうれん',meaning:{id:'pelanggan tetap / langganan',en:'regular customer'}},
   ],
   fullTranslation:{
    id:'Sejak tahun pertama kuliah saya kerja paruh waktu di toko roti dekat stasiun. Awalnya sulit menghafal nama dan harga roti sehingga sering salah di kasir. Manajer toko menyemangati bahwa yang terpenting adalah menyapa pelanggan dengan senyum. Hati saya menjadi lega, pekerjaan makin menyenangkan, dan kini saya bisa mengobrol akrab dengan pelanggan tetap.',
    en:'Since freshman year I have worked at a bakery near the station. Initially I struggled to memorize bread names and prices and made mistakes at the register. The manager reassured me that greeting customers with a smile mattered most. I felt relieved, came to enjoy work, and now chat comfortably with regulars.',
   },
  },
  {
   id:'N4-F01-RD4',
   kind:'info',
   title:'みなとスポーツクラブ・体験[たいけん]レッスン案内[あんない]',
   documentLabel:'案内',
   blocks:[
    {
     type:'table',
     caption:'体験[たいけん]コース一覧[いちらん]',
     headers:['コース','曜日[ようび]・時間[じかん]','体験料[たいけんりょう]','持[も]ち物[もの]'],
     rows:[
      {id:'r1',cells:['ヨガ入門[にゅうもん]','火[か]・木[もく] 18:30〜19:30','1,000円[えん]','動[うご]きやすい服[ふく]・タオル'],translation:{id:'Yoga Pemula: Sel/Kam 18:30–19:30 · 1.000 yen · Pakaian santai & handuk',en:'Intro Yoga: Tue/Thu 18:30–19:30 · 1,000 yen · Comfy clothes & towel'}},
      {id:'r2',cells:['水泳[すいえい]クラス','水[すい]・土[ど] 10:00〜11:00','1,500円[えん]','水着[みずぎ]・ぼうし・タオル'],translation:{id:'Kelas Renang: Rab/Sab 10:00–11:00 · 1.500 yen · Baju renang, topi, handuk',en:'Swimming: Wed/Sat 10:00–11:00 · 1,500 yen · Swimsuit, cap, towel'}},
      {id:'r3',cells:['ダンス初級[しょきゅう]','金[きん] 19:00〜20:15','1,200円[えん]','室内[しつない]シューズ・タオル'],translation:{id:'Tari Dasar: Jum 19:00–20:15 · 1.200 yen · Sepatu indoor & handuk',en:'Beginner Dance: Fri 19:00–20:15 · 1,200 yen · Indoor shoes & towel'}},
     ],
    },
    {
     type:'notice-box',
     heading:'ご注意[ちゅうい]',
     sentences:[
      {id:'n1',ja:'室内[しつない]シューズは受付[うけつけ]で300円[えん]で借[か]りることもできます。',translation:{id:'Sepatu indoor juga dapat disewa di resepsionis seharga 300 yen.',en:'Indoor shoes can also be rented at reception for 300 yen.'}},
      {id:'n2',ja:'体験[たいけん]当日[とうじつ]に入会[にゅうかい]すると、体験料[たいけんりょう]が無料[むりょう]になります。',translation:{id:'Jika mendaftar keanggotaan pada hari uji coba, biaya uji coba menjadi gratis.',en:'If you join on the day of your trial, the trial fee is waived.'}},
     ],
    },
   ],
   glossary:[
    {term:'体験',reading:'たいけん',meaning:{id:'uji coba / pengalaman langsung',en:'trial / hands-on experience'}},
    {term:'入会',reading:'にゅうかい',meaning:{id:'mendaftar jadi anggota',en:'joining a club / membership'}},
   ],
   fullTranslation:{
    id:'Klub Olahraga Minato: Yoga Pemula (Sel/Kam 18:30–19:30, 1.000 yen), Renang (Rab/Sab 10:00–11:00, 1.500 yen), Tari Dasar (Jum 19:00–20:15, 1.200 yen). Sepatu indoor bisa sewa 300 yen di resepsionis. Daftar anggota di hari uji coba menggratiskan biaya uji coba.',
    en:'Minato Sports Club Trials: Intro Yoga (Tue/Thu 18:30–19:30, 1,000 yen), Swimming (Wed/Sat 10:00–11:00, 1,500 yen), Beginner Dance (Fri 19:00–20:15, 1,200 yen). Indoor shoes can be rented for 300 yen. Joining on trial day waives the trial fee.',
   },
  },
 ],
 questions:[
  // ===== SECTION 1: MOJI/GOI (24) =====
  {id:'N4F1-S1-Q01',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'この工場では自動車の部品を作っています。',underlinedTarget:'工場',options:[{id:'a',text:'こうじょう'},{id:'b',text:'こうば'},{id:'c',text:'くうじょう'},{id:'d',text:'ごうじょう'}],answerId:'a',explanation:{id:'「工場」 dibaca こうじょう (pabrik).',en:'工場 is read こうじょう (factory).'}},
  {id:'N4F1-S1-Q02',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'出発の前に荷物を確認しました。',underlinedTarget:'出発',options:[{id:'a',text:'しゅつはつ'},{id:'b',text:'しゅっぱつ'},{id:'c',text:'しゅばつ'},{id:'d',text:'じゅっぱつ'}],answerId:'b',explanation:{id:'「出発」 dibaca しゅっぱつ (keberangkatan).',en:'出発 is read しゅっぱつ (departure).'}},
  {id:'N4F1-S1-Q03',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'新しい仕事の経験はとても役に立ちました。',underlinedTarget:'経験',options:[{id:'a',text:'けいけん'},{id:'b',text:'けいげん'},{id:'c',text:'きけん'},{id:'d',text:'けんけい'}],answerId:'a',explanation:{id:'「経験」 dibaca けいけん (pengalaman).',en:'経験 is read けいけん (experience).'}},
  {id:'N4F1-S1-Q04',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'静かな場所で少し休憩しましょう。',underlinedTarget:'休憩',options:[{id:'a',text:'きゅうけ'},{id:'b',text:'きゅけい'},{id:'c',text:'きゅうけい'},{id:'d',text:'きゅうがい'}],answerId:'c',explanation:{id:'「休憩」 dibaca きゅうけい (istirahat sejenak).',en:'休憩 is read きゅうけい (break/rest).'}},
  {id:'N4F1-S1-Q05',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'彼はいつも親切に教えてくれます。',underlinedTarget:'親切',options:[{id:'a',text:'しんせっ'},{id:'b',text:'しんせつ'},{id:'c',text:'しんぜつ'},{id:'d',text:'じんせつ'}],answerId:'b',explanation:{id:'「親切」 dibaca しんせつ (ramah/baik hati).',en:'親切 is read しんせつ (kind/helpful).'}},
  {id:'N4F1-S1-Q06',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'この図書館は市民ならだれでも利用できます。',underlinedTarget:'利用',options:[{id:'a',text:'りゆう'},{id:'b',text:'りよう'},{id:'c',text:'りょよう'},{id:'d',text:'りよ'}],answerId:'b',explanation:{id:'「利用」 dibaca りよう (pemanfaatan/penggunaan).',en:'利用 is read りよう (use/utilization).'}},
  {id:'N4F1-S1-Q07',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'あしたの天気は特別に寒いそうです。',underlinedTarget:'特別',options:[{id:'a',text:'とくべつ'},{id:'b',text:'どくべつ'},{id:'c',text:'とくへつ'},{id:'d',text:'とうべつ'}],answerId:'a',explanation:{id:'「特別」 dibaca とくべつ (khusus/spesial).',en:'特別 is read とくべつ (special).'}},
  {id:'N4F1-S1-Q08',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'意見があれば、自由に言ってください。',underlinedTarget:'意見',options:[{id:'a',text:'いみ'},{id:'b',text:'いけん'},{id:'c',text:'いげん'},{id:'d',text:'いかん'}],answerId:'b',explanation:{id:'「意見」 dibaca いけん (pendapat).',en:'意見 is read いけん (opinion).'}},
  {id:'N4F1-S1-Q09',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'かいしゃの近くに住んでいます。',underlinedTarget:'かいしゃ',options:[{id:'a',text:'会社'},{id:'b',text:'社会'},{id:'c',text:'会議'},{id:'d',text:'会場'}],answerId:'a',explanation:{id:'かいしゃ (perusahaan) ditulis 会社.',en:'かいしゃ (company) is written 会社.'}},
  {id:'N4F1-S1-Q10',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'友だちにでんわでれんらくしました。',underlinedTarget:'れんらく',options:[{id:'a',text:'練習'},{id:'b',text:'連続'},{id:'c',text:'連絡'},{id:'d',text:'旅行'}],answerId:'c',explanation:{id:'れんらく (menghubungi/kontak) ditulis 連絡.',en:'れんらく (contact) is written 連絡.'}},
  {id:'N4F1-S1-Q11',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'その話を聞いてとてもあんしんしました。',underlinedTarget:'あんしん',options:[{id:'a',text:'安全'},{id:'b',text:'安心'},{id:'c',text:'案内'},{id:'d',text:'安定'}],answerId:'b',explanation:{id:'あんしん (lega/tenang) ditulis 安心.',en:'あんしん (relief/peace of mind) is written 安心.'}},
  {id:'N4F1-S1-Q12',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'大切なやくそくをわすれてはいけません。',underlinedTarget:'やくそく',options:[{id:'a',text:'予約'},{id:'b',text:'約束'},{id:'c',text:'薬局'},{id:'d',text:'役所'}],answerId:'b',explanation:{id:'やくそく (janji) ditulis 約束.',en:'やくそく (promise/appointment) is written 約束.'}},
  {id:'N4F1-S1-Q13',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'この本はせかいじゅうで読まれています。',underlinedTarget:'せかい',options:[{id:'a',text:'生活'},{id:'b',text:'世界'},{id:'c',text:'世話'},{id:'d',text:'説明'}],answerId:'b',explanation:{id:'せかい (dunia) ditulis 世界.',en:'せかい (world) is written 世界.'}},
  {id:'N4F1-S1-Q14',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'この道[みち]はせまくて車[くるま]が多[おお]いので、とても（　　）です。',options:[{id:'a',text:'きけん'},{id:'b',text:'あんぜん'},{id:'c',text:'べんり'},{id:'d',text:'ていねい'}],answerId:'a',explanation:{id:'Jalan sempit dan banyak mobil → きけん (危険 = berbahaya).',en:'A narrow road with heavy traffic is きけん (dangerous).'}},
  {id:'N4F1-S1-Q15',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'大切[たいせつ]なファイルなので、まちがえて（　　）ように気[き]をつけてください。',options:[{id:'a',text:'けさない'},{id:'b',text:'わかない'},{id:'c',text:'かわかない'},{id:'d',text:'すべらない'}],answerId:'a',explanation:{id:'Menghapus file memakai 消す (けす) → けさないように.',en:'Deleting a file uses 消す (けす) → けさないように.'}},
  {id:'N4F1-S1-Q16',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'引[ひ]っ越[こ]しの荷造[にづく]りがようやく（　　）。',options:[{id:'a',text:'かたづいた'},{id:'b',text:'さめた'},{id:'c',text:'われた'},{id:'d',text:'やけた'}],answerId:'a',explanation:{id:'かたづく (片付く) berarti beres/rampung dirapikan.',en:'かたづく means to get tidied up / finished.'}},
  {id:'N4F1-S1-Q17',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'この薬[くすり]は食後[しょくご]三十分[さんじゅっぷん]（　　）に飲[の]んでください。',options:[{id:'a',text:'以内[いない]'},{id:'b',text:'以上[いじょう]'},{id:'c',text:'以外[いがい]'},{id:'d',text:'以後[いご]'}],answerId:'a',explanation:{id:'以内 (いない) berarti "dalam batas waktu maksimal ..." (dalam 30 menit sesudah makan).',en:'以内 means "within" (within 30 minutes after eating).'}},
  {id:'N4F1-S1-Q18',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'友達[ともだち]にすすめられた小説[しょうせつ]にすっかり（　　）が出[で]た。',options:[{id:'a',text:'興味[きょうみ]'},{id:'b',text:'習慣[しゅうかん]'},{id:'c',text:'天気[てんき]'},{id:'d',text:'住所[じゅうしょ]'}],answerId:'a',explanation:{id:'興味が出る berarti "timbul rasa tertarik/minat".',en:'興味が出る means "to become interested in".'}},
  {id:'N4F1-S1-Q19',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'強[つよ]い風[かぜ]で、庭[にわ]の木[き]の枝[えだ]が（　　）しまった。',options:[{id:'a',text:'折[お]れて'},{id:'b',text:'冷[ひ]えて'},{id:'c',text:'焼[や]けて'},{id:'d',text:'沸[わ]いて'}],answerId:'a',explanation:{id:'Ranting pohon patah karena angin kencang memakai 折れる (おれる).',en:'A tree branch snapping uses 折れる.'}},
  {id:'N4F1-S1-Q20',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'留学[りゅうがく]のために、毎日[まいにち]少しずつお金[かね]を（　　）います。',options:[{id:'a',text:'ためて'},{id:'b',text:'すてて'},{id:'c',text:'かえて'},{id:'d',text:'おとして'}],answerId:'a',explanation:{id:'Menabung/mengumpulkan uang memakai お金をためる (貯める).',en:'Saving money uses お金をためる (貯める).'}},
  {id:'N4F1-S1-Q21',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'最近[さいきん]、仕事[しごと]がたまっていてとても大変[たいへん]です。',underlinedTarget:'たまって',options:[{id:'a',text:'どんどん増[ふ]えて残[のこ]って'},{id:'b',text:'すぐ終[お]わって'},{id:'c',text:'とても簡単[かんたん]になって'},{id:'d',text:'なくなって'}],answerId:'a',explanation:{id:'仕事がたまる berarti pekerjaan menumpuk dan tersisa banyak.',en:'仕事がたまる means work piles up.'}},
  {id:'N4F1-S1-Q22',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'佐藤[さとう]さんはいつもきちんとした服装[ふくそう]をしています。',underlinedTarget:'きちんとした',options:[{id:'a',text:'きれいにととのった'},{id:'b',text:'よごれた'},{id:'c',text:'とても古[ふる]い'},{id:'d',text:'高[たか]すぎる'}],answerId:'a',explanation:{id:'きちんとした berarti rapi dan tertata baik.',en:'きちんとした means neat and proper.'}},
  {id:'N4F1-S1-Q23',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'今[いま]からすぐ出[で]かけますから、ちょっと待[ま]ってください。',underlinedTarget:'すぐ',options:[{id:'a',text:'ゆっくり'},{id:'b',text:'まもなく'},{id:'c',text:'きのう'},{id:'d',text:'ときどき'}],answerId:'b',explanation:{id:'すぐ (segera/sebentar lagi) sepadan dengan まもなく.',en:'すぐ (right away/soon) matches まもなく.'}},
  {id:'N4F1-S1-Q24',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'その映画[えいが]はとてもおもしろかったので、ぜひ見[み]てください。',underlinedTarget:'ぜひ',options:[{id:'a',text:'たいてい'},{id:'b',text:'かならず'},{id:'c',text:'あまり'},{id:'d',text:'たまに'}],answerId:'b',explanation:{id:'ぜひ〜てください (sungguh-sungguh/pasti tontonlah) paling dekat dengan かならず.',en:'ぜひ (by all means) is closest to かならず.'}},
  {id:'N4F1-S1-Q25',sectionIndex:0,kind:'mcq',subSkill:'word-usage',mondaiLabel:MONDAI_LABELS.wordUsage,prompt:'次[つぎ]の言葉[ことば]の使い方[つかいかた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。',underlinedTarget:'経験[けいけん]',options:[{id:'a',text:'日本[にほん]で働[はたら]いた経験[けいけん]があります。'},{id:'b',text:'このスープは経験[けいけん]のにおいがします。'},{id:'c',text:'駅[えき]まで経験[けいけん]に乗[の]って行[い]きました。'},{id:'d',text:'きのう店[みせ]で新[あたら]しい経験[けいけん]を三[みっ]つ買[か]いました。'}],answerId:'a',explanation:{id:'経験 (けいけん) berarti pengalaman; kolokasi alaminya adalah 〜した経験があります.',en:'経験 means experience; 働いた経験があります (have work experience) is the natural collocation.'}},
  {id:'N4F1-S1-Q26',sectionIndex:0,kind:'mcq',subSkill:'word-usage',mondaiLabel:MONDAI_LABELS.wordUsage,prompt:'次[つぎ]の言葉[ことば]の使い方[つかいかた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。',underlinedTarget:'そろそろ',options:[{id:'a',text:'この問題[もんだい]はそろそろむずかしいです。'},{id:'b',text:'暗[くら]くなってきたので、そろそろ帰[かえ]りましょう。'},{id:'c',text:'きのうはそろそろ雨[あめ]が降[ふ]りました。'},{id:'d',text:'かれはそろそろ日本語[にほんご]が上手[じょうず]です。'}],answerId:'b',explanation:{id:'そろそろ menandakan sudah saatnya/sebentar lagi melakukan sesuatu (そろそろ帰りましょう).',en:'そろそろ means “it is about time” (そろそろ帰りましょう = let us head home soon).'}},
  {id:'N4F1-S1-Q27',sectionIndex:0,kind:'mcq',subSkill:'word-usage',mondaiLabel:MONDAI_LABELS.wordUsage,prompt:'次[つぎ]の言葉[ことば]の使い方[つかいかた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。',underlinedTarget:'安心[あんしん]',options:[{id:'a',text:'重[おも]い荷物[にもつ]を安心[あんしん]に運[はこ]びました。'},{id:'b',text:'部屋[へや]を安心[あんしん]にそうじしました。'},{id:'c',text:'家族[かぞく]が元気[げんき]だと聞[き]いて、安心[あんしん]しました。'},{id:'d',text:'この料理[りょうり]はとても安心[あんしん]味[あじ]がします。'}],answerId:'c',explanation:{id:'安心する berarti merasa lega (mendengar keluarga sehat lalu merasa lega).',en:'安心する means to feel relieved (heard family is well and felt relieved).'}},
  {id:'N4F1-S1-Q28',sectionIndex:0,kind:'mcq',subSkill:'word-usage',mondaiLabel:MONDAI_LABELS.wordUsage,prompt:'次[つぎ]の言葉[ことば]の使い方[つかいかた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。',underlinedTarget:'届[とど]ける',options:[{id:'a',text:'バスが時間[じかん]どおりに駅[えき]へ届[とど]けました。'},{id:'b',text:'忘[わす]れ物[もの]を交番[こうばん]に届[とど]けました。'},{id:'c',text:'きょうは仕事[しごと]が早[はや]く届[とど]けました。'},{id:'d',text:'友達[ともだち]からメールが届[とど]けました。'}],answerId:'b',explanation:{id:'届ける (transitif) berarti mengantarkan/menyerahkan (barang tertinggal ke pos polisi). Untuk email/paket yang tiba dipakai 届く (intransitif).',en:'届ける is transitive (“to deliver/turn in a lost item to the police box”), whereas 届く is intransitive.'}},

  // ===== SECTION 2: BUNPOU & DOKKAI (24) =====
  {id:'N4F1-S2-Q01',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G043',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'駅[えき]に（　　）、すぐ電話[でんわ]をしてください。',options:[{id:'a',text:'着[つ]いたら'},{id:'b',text:'着[つ]くなら'},{id:'c',text:'着[つ]くのに'},{id:'d',text:'着[つ]いたまま'}],answerId:'a',explanation:{id:'Vたら ("kalau sudah sampai di stasiun, segera telepon") dipakai untuk urutan syarat temporal.',en:'Vたら ("once you arrive at the station") is natural for sequential timing.'}},
  {id:'N4F1-S2-Q02',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G049',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'いくら説明[せつめい]を（　　）、この機械[きかい]の使[つか]い方[かた]がわかりません。',options:[{id:'a',text:'聞[き]いても'},{id:'b',text:'聞[き]くから'},{id:'c',text:'聞[き]いてから'},{id:'d',text:'聞[き]きながら'}],answerId:'a',explanation:{id:'いくら〜ても berarti "sebanyak apa pun / walau sudah..., tetap tidak...".',en:'いくら〜ても means "no matter how much..., still...".'}},
  {id:'N4F1-S2-Q03',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G055',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'写真[しゃしん]はフラッシュを使[つか]わなければ、撮[と]って（　　）かまいません。',options:[{id:'a',text:'も'},{id:'b',text:'は'},{id:'c',text:'が'},{id:'d',text:'を'}],answerId:'a',explanation:{id:'Vてもかまいません menyatakan izin sopan ("tidak apa-apa / diperbolehkan").',en:'Vてもかまいません expresses polite permission ("it is fine to...").'}},
  {id:'N4F1-S2-Q04',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G061',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'あ、ちょうど今[いま]、昼[ひる]ごはんを食[た]べ終[お]わった（　　）です。',options:[{id:'a',text:'ところ'},{id:'b',text:'はず'},{id:'c',text:'まま'},{id:'d',text:'ため'}],answerId:'a',explanation:{id:'ちょうど今 + Vたところです berarti "baru saja selesai melakukan...".',en:'Vたところです means "just finished doing...".'}},
  {id:'N4F1-S2-Q05',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G067',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'後[うし]ろの席[せき]の人[ひと]にもよく聞[き]こえる（　　）、大[おお]きな声[こえ]で話[はな]しました。',options:[{id:'a',text:'ように'},{id:'b',text:'ために'},{id:'c',text:'ことに'},{id:'d',text:'そうに'}],answerId:'a',explanation:{id:'Dengan kata kerja potensial/non-volisional (聞こえる = terdengar), tujuan memakai ように ("agar terdengar jelas").',en:'With non-volitional verbs like 聞こえる, purpose takes ように.'}},
  {id:'N4F1-S2-Q06',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G085',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'北海道[ほっかいどう]へは一度[いちど]も（　　）ことがありません。',options:[{id:'a',text:'行[い]く'},{id:'b',text:'行[い]った'},{id:'c',text:'行[い]って'},{id:'d',text:'行[い]かない'}],answerId:'b',explanation:{id:'Pengalaman hidup ("belum pernah pergi") menggunakan Vたことがありません.',en:'Life experience ("have never been") uses Vたことがありません.'}},
  {id:'N4F1-S2-Q07',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G091',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'ゆうべ、電気[でんき]を（　　）まま寝[ね]てしまいました。',options:[{id:'a',text:'つけた'},{id:'b',text:'つける'},{id:'c',text:'つけて'},{id:'d',text:'つけない'}],answerId:'a',explanation:{id:'Vたまま berarti membiarkan kondisi tetap demikian ("tertidur dengan lampu tetap menyala").',en:'Vたまま means leaving a state unchanged ("fell asleep with the light on").'}},
  {id:'N4F1-S2-Q08',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G097',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'このバスは十五分[じゅうごふん]（　　）に駅[えき]から出発[しゅっぱつ]します。',options:[{id:'a',text:'ごと'},{id:'b',text:'だけ'},{id:'c',text:'しか'},{id:'d',text:'ほど'}],answerId:'a',explanation:{id:'〜ごとに menyatakan interval teratur ("setiap 15 menit sekali").',en:'〜ごとに indicates a regular interval ("every 15 minutes").'}},
  // Star-Order (4)
  {
   id:'N4F1-S2-Q09',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G025',
   mondaiLabel:MONDAI_LABELS.starOrder,prompt:'正しい順番に並べて、★に入るものを選んでください。',
   starOrder:{before:'先生[せんせい]に',after:'と思[おも]っています。',starSlot:2},
   options:[{id:'a',text:'直[なお]して'},{id:'b',text:'もらいたい'},{id:'c',text:'私[わたし]の'},{id:'d',text:'作文[さくぶん]を'}],
   correctOrder:['c','d','a','b'],answerId:'a',
   explanation:{id:'先生に 私の(c) 作文を(d) 直して(a★) もらいたい(b) と思っています (Saya ingin meminta guru mengoreksi karangan saya).',en:'先生に 私の(c) 作文を(d) 直して(a★) もらいたい(b) と思っています.'},
  },
  {
   id:'N4F1-S2-Q10',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G121',
   mondaiLabel:MONDAI_LABELS.starOrder,prompt:'正しい順番に並べて、★に入るものを選んでください。',
   starOrder:{before:'母[はは]は',after:'ました。',starSlot:1},
   options:[{id:'a',text:'買[か]い物[もの]に'},{id:'b',text:'弟[おとうと]を'},{id:'c',text:'スーパーへ'},{id:'d',text:'行[い]かせ'}],
   correctOrder:['b','c','a','d'],answerId:'c',
   explanation:{id:'母は 弟を(b) スーパーへ(c★) 買い物に(a) 行かせ(d) ました (Ibu menyuruh adik pergi berbelanja ke supermarket).',en:'母は 弟を(b) スーパーへ(c★) 買い物に(a) 行かせ(d) ました.'},
  },
  {
   id:'N4F1-S2-Q11',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G127',
   mondaiLabel:MONDAI_LABELS.starOrder,prompt:'正しい順番に並べて、★に入るものを選んでください。',
   starOrder:{before:'社長[しゃちょう]は',after:'そうです。',starSlot:2},
   options:[{id:'a',text:'大阪[おおさか]へ'},{id:'b',text:'来週[らいしゅう]'},{id:'c',text:'行[い]かれる'},{id:'d',text:'出張[しゅっちょう]で'}],
   correctOrder:['b','d','a','c'],answerId:'a',
   explanation:{id:'社長は 来週(b) 出張で(d) 大阪へ(a★) 行かれる(c) そうです (Katanya direktur akan pergi ke Osaka minggu depan untuk dinas).',en:'社長は 来週(b) 出張で(d) 大阪へ(a★) 行かれる(c) そうです.'},
  },
  {
   id:'N4F1-S2-Q12',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G007',
   mondaiLabel:MONDAI_LABELS.starOrder,prompt:'正しい順番に並べて、★に入るものを選んでください。',
   starOrder:{before:'今度[こんど]の休[やす]みに',after:'と思[おも]っています。',starSlot:1},
   options:[{id:'a',text:'作[つく]ろう'},{id:'b',text:'家[いえ]で'},{id:'c',text:'ゆっくり'},{id:'d',text:'お菓子[かし]を'}],
   correctOrder:['b','c','d','a'],answerId:'c',
   explanation:{id:'今度の休みに 家で(b) ゆっくり(c★) お菓子を(d) 作ろう(a) と思っています (Libur nanti saya berencana membuat kue santai di rumah).',en:'今度の休みに 家で(b) ゆっくり(c★) お菓子を(d) 作ろう(a) と思っています.'},
  },
  // Cloze (4)
  {id:'N4F1-S2-Q13',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N4-F01-CLZ1',blankNumber:1,grammarObjectiveId:'G103',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【1】に入る最もよいものはどれですか。',options:[{id:'a',text:'います'},{id:'b',text:'いませんでした'},{id:'c',text:'ありました'},{id:'d',text:'ありません'}],answerId:'b',explanation:{id:'ほとんど + bentuk negatif lampau untuk manusia (人) memakai いませんでした ("hampir tidak ada orang yang berbicara keras").',en:'ほとんど + negative past for people takes いませんでした.'}},
  {id:'N4F1-S2-Q14',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N4-F01-CLZ1',blankNumber:2,grammarObjectiveId:'G115',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【2】に入る最もよいものはどれですか。',options:[{id:'a',text:'言[い]われています'},{id:'b',text:'言[い]っています'},{id:'c',text:'言[い]われました'},{id:'d',text:'言[い]わせます'}],answerId:'a',explanation:{id:'Bentuk pasif kebiasaan umum ("sering diumumkan/dikatakan") memakai 言われています.',en:'General ongoing passive ("it is often announced") uses 言われています.'}},
  {id:'N4F1-S2-Q15',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N4-F01-CLZ1',blankNumber:3,grammarObjectiveId:'G043',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【3】に入る最もよいものはどれですか。',options:[{id:'a',text:'のに'},{id:'b',text:'ので'},{id:'c',text:'ても'},{id:'d',text:'なら'}],answerId:'b',explanation:{id:'Menyatakan alasan objektif ("karena bisa membaca buku dengan tenang, terasa nyaman") memakai ので.',en:'Objective reason ("because I can read quietly, it is comfortable") uses ので.'}},
  {id:'N4F1-S2-Q16',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N4-F01-CLZ1',blankNumber:4,grammarObjectiveId:'G067',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【4】に入る最もよいものはどれですか。',options:[{id:'a',text:'ため'},{id:'b',text:'まま'},{id:'c',text:'はず'},{id:'d',text:'ばかり'}],answerId:'a',explanation:{id:'Vる + ための + N menyatakan tujuan ("cara/upaya demi semua orang bisa nyaman").',en:'Vる + ための + N expresses purpose ("a way for everyone to stay comfortable").'}},
  // Reading Short 1 (2)
  {id:'N4F1-S2-Q17',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N4-F01-RD1',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'6月14日の午前11時に、入居者[にゅうきょしゃ]はどうしなければなりませんか。',options:[{id:'a',text:'エレベーターを使[つか]う'},{id:'b',text:'階段[かいだん]を使[つか]う'},{id:'c',text:'外出[がいしゅつ]しない'},{id:'d',text:'管理人[かんりにん]に電話[でんわ]する'}],answerId:'b',evidenceSentenceIds:['s1','s2'],explanation:{id:'Antara jam 10:00–12:00 lift sedang diperiksa, sehingga penghuni diminta memakai tangga (階段をお使いください).',en:'Between 10:00 and 12:00 the elevator is under inspection, so residents must use the stairs.'}},
  {id:'N4F1-S2-Q18',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N4-F01-RD1',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'作業[さぎょう]が午前11時30分に終[お]わったら、エレベーターはいつから使[つか]えますか。',options:[{id:'a',text:'すぐ使[つか]える'},{id:'b',text:'12時[じ]になってから使[つか]える'},{id:'c',text:'次[つぎ]の日[ひ]から使[つか]える'},{id:'d',text:'夕方[ゆうがた]から使[つか]える'}],answerId:'a',evidenceSentenceIds:['s3'],explanation:{id:'Kalimat 3: jika selesai lebih awal dari jadwal, lift dapat segera digunakan (すぐにご利用いただけます).',en:'Sentence 3: if finished early, it can be used immediately.'}},
  // Reading Short 2 (2)
  {id:'N4F1-S2-Q19',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N4-F01-RD2',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'タンさんはどうして先生[せんせい]にメールを送[おく]りましたか。',options:[{id:'a',text:'授業[じゅぎょう]を休[やす]む連絡[れんらく]をするため'},{id:'b',text:'レポートの提出日[ていしゅつび]を延[の]ばしてほしいと頼[たの]むため'},{id:'c',text:'レポートのテーマを質問[しつもん]するため'},{id:'d',text:'レポートを送[おく]り終[お]わったと報告[ほうこく]するため'}],answerId:'b',evidenceSentenceIds:['s2','s3'],explanation:{id:'Tan meminta agar pengumpulan laporan bisa ditunggu sampai Senin depan karena sedang demam tinggi.',en:'Tan asks to extend the report deadline until next Monday due to a high fever.'}},
  {id:'N4F1-S2-Q20',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N4-F01-RD2',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'もとのレポートの締[し]め切[き]りはいつでしたか。',options:[{id:'a',text:'昨日[きのう]'},{id:'b',text:'水曜日[すいようび]'},{id:'c',text:'今度[こんど]の金曜日[きんようび]'},{id:'d',text:'来週[らいしゅう]の月曜日[げつようび]'}],answerId:'c',evidenceSentenceIds:['s2'],explanation:{id:'Kalimat 2: 今度の金曜日までにレポートを提出する予定でした.',en:'Sentence 2: the original deadline was this Friday (今度の金曜日).'}},
  // Reading Medium (2)
  {id:'N4F1-S2-Q21',sectionIndex:1,kind:'reading',subSkill:'reading-medium',readingPassageId:'N4-F01-RD3',mondaiLabel:MONDAI_LABELS.readingMedium,prompt:'筆者[ひっしゃ]がアルバイトを始[はじ]めたころ、困[こま]っていたことは何[なに]ですか。',options:[{id:'a',text:'朝[あさ]早[はや]く起[お]きること'},{id:'b',text:'パンの名前[なまえ]や値段[ねだん]を覚[おぼ]えてレジをすること'},{id:'c',text:'店長[てんちょう]が厳[きび]しかったこと'},{id:'d',text:'お客[きゃく]さまが少[すく]なかったこと'}],answerId:'b',evidenceSentenceIds:['s2'],explanation:{id:'Paragraf 1: menghafal nama & harga roti sangat sulit dan ia sering salah di kasir.',en:'Paragraph 1: memorizing bread names/prices was hard and caused register mistakes.'}},
  {id:'N4F1-S2-Q22',sectionIndex:1,kind:'reading',subSkill:'reading-medium',readingPassageId:'N4-F01-RD3',mondaiLabel:MONDAI_LABELS.readingMedium,prompt:'店長[てんちょう]の言葉[ことば]を聞[き]いたあと、筆者[ひっしゃ]はどうなりましたか。',options:[{id:'a',text:'アルバイトをやめることにした'},{id:'b',text:'気持[きも]ちが楽[らく]になり、仕事[しごと]が楽[たの]しくなった'},{id:'c',text:'レジの仕事[しごと]をしなくなった'},{id:'d',text:'別[べつ]のパン屋[や]に移[うつ]った'}],answerId:'b',evidenceSentenceIds:['s4','s5'],explanation:{id:'Kalimat 4: mendengar ucapan manajer membuat hatinya lega dan pekerjaan makin menyenangkan.',en:'Sentence 4: the manager’s words put the writer at ease and made work enjoyable.'}},
  // Reading Info (2)
  {id:'N4F1-S2-Q23',sectionIndex:1,kind:'reading',subSkill:'reading-info',readingPassageId:'N4-F01-RD4',mondaiLabel:MONDAI_LABELS.readingInfo,prompt:'室内[しつない]シューズを持[も]っていない人[ひと]が、ダンス初級[しょきゅう]を体験[たいけん]だけします。ぜんぶでいくら払[はら]いますか。',options:[{id:'a',text:'1,200円[えん]'},{id:'b',text:'1,500円[えん]'},{id:'c',text:'300円[えん]'},{id:'d',text:'無料[むりょう]'}],answerId:'b',evidenceSentenceIds:['r3','n1'],explanation:{id:'Biaya uji coba Tari Dasar 1.200 yen + sewa sepatu indoor 300 yen = 1.500 yen.',en:'Beginner Dance trial 1,200 yen + indoor shoe rental 300 yen = 1,500 yen.'}},
  {id:'N4F1-S2-Q24',sectionIndex:1,kind:'reading',subSkill:'reading-info',readingPassageId:'N4-F01-RD4',mondaiLabel:MONDAI_LABELS.readingInfo,prompt:'ヨガ入門[にゅうもん]を体験[たいけん]した日[ひ]に、そのまま入会[にゅうかい]しました。体験料[たいけんりょう]はどうなりますか。',options:[{id:'a',text:'1,000円[えん]払[はら]う'},{id:'b',text:'半額[はんがく]になる'},{id:'c',text:'無料[むりょう]になる'},{id:'d',text:'300円[えん]払[はら]う'}],answerId:'c',evidenceSentenceIds:['n2'],explanation:{id:'Catatan 2: jika mendaftar keanggotaan pada hari uji coba, biaya uji coba menjadi gratis (体験料が無料になります).',en:'Note 2: joining on the trial day waives the trial fee (無料).'}},

  // ===== SECTION 3: CHOUKAI (8 questions: 2 per Mondai) =====
  {
   id:'N4F1-S3-Q01',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'女[おんな]の人[ひと]はパーティーの前[まえ]に何[なに]を買[か]っていきますか。',
   options:[{id:'a',text:'紙皿[かみざら]と紙コップ',visualId:'party-plates-cups'},{id:'b',text:'ジュースとお茶[ちゃ]',visualId:'party-drinks'},{id:'c',text:'ピザとサラダ',visualId:'party-pizza-salad'},{id:'d',text:'ケーキだけ',visualId:'party-cake'}],
   answerId:'a',evidenceTurnIds:['t3','t4'],
   explanation:{id:'Minuman dan pizza sudah dipesan, tetapi piring kertas dan gelas kertas kurang, jadi wanita diminta membelinya (紙皿と紙コップをお願いできる？).',en:'Drinks and pizza are ordered, so the man asks her to buy paper plates and cups.'},
   listening:{
    mondai:'task',glossary:[{term:'紙皿',reading:'かみざら',meaning:{id:'piring kertas',en:'paper plate'}}],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'電話[でんわ]で男[おとこ]の人[ひと]と女[おんな]の人[ひと]がパーティーの準備[じゅんび]について話[はな]しています。女[おんな]の人[ひと]はパーティーの前[まえ]に何[なに]を買[か]っていきますか。',translation:{id:'Lewat telepon, pria dan wanita membahas persiapan pesta. Apa yang akan dibeli wanita sebelum pesta?',en:'On the phone, a man and a woman discuss party preparations. What will the woman buy before the party?'}},
     {id:'t2',role:'female',section:'dialogue',text:'これからそっちに向[む]かうけど、飲[の]み物[もの]か何[なに]か買[か]っていこうか。',translation:{id:'Aku mau berangkat ke sana, perlu kubelikan minuman atau apa gitu?',en:'I am heading over now—should I buy drinks or anything?'}},
     {id:'t3',role:'male',section:'dialogue',text:'飲[の]み物[もの]とピザはもう届[とど]いてるよ。あ、でも人数[にんずう]が増[ふ]えて紙皿[かみざら]と紙コップが足[た]りなさそうだから、それを買[か]ってきてもらえる？',translation:{id:'Minuman dan pizza sudah datang. Oh, tapi pesertanya bertambah jadi piring kertas dan gelas kertas kayaknya kurang—bisa tolong belikan itu?',en:'Drinks and pizza already arrived. Oh, more people are coming so we might be short on paper plates and cups—could you pick those up?'}},
     {id:'t4',role:'female',section:'dialogue',text:'了解[りょうかい]、コンビニで買[か]っていくね。',translation:{id:'Siap, aku beli di minimarket ya.',en:'Got it, I will grab them at the convenience store.'}},
     {id:'t5',role:'narrator',section:'question',text:'女[おんな]の人[ひと]はパーティーの前[まえ]に何[なに]を買[か]っていきますか。',translation:{id:'Apa yang akan dibeli wanita sebelum pesta?',en:'What will the woman buy before the party?'}},
    ],
   },
  },
  {
   id:'N4F1-S3-Q02',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'男[おとこ]の学生[がくせい]はこれから何[なに]をしなければなりませんか。',
   options:[{id:'a',text:'図書館[としょかん]のカウンターに本[ほん]を返[かえ]す',visualId:'renew-counter'},{id:'b',text:'ホームページで貸出[かしだし]期間[きかん]を延[の]ばす',visualId:'renew-web'},{id:'c',text:'新[あたら]しい学生証[がくせいしょう]を作[つく]る',visualId:'renew-card'},{id:'d',text:'別[べつ]の本[ほん]を予約[よやく]する',visualId:'renew-reserve'}],
   answerId:'b',evidenceTurnIds:['t3','t4'],
   explanation:{id:'Petugas menjelaskan jika ingin memperpanjang pinjaman buku tidak perlu datang ke loket, cukup perpanjang lewat website hari ini (今日中にホームページから延長の手続きをしてください).',en:'The librarian explains he does not need to come to the counter; he should renew online today.'},
   listening:{
    mondai:'task',glossary:[{term:'延長',reading:'えんちょう',meaning:{id:'perpanjangan (waktu/pinjaman)',en:'extension / renewal'}}],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'大学[だいがく]の図書館[としょかん]で男[おとこ]の学生[がくせい]と職員[しょくいん]が話[はな]しています。男[おとこ]の学生[がくせい]はこれから何[なに]をしなければなりませんか。',translation:{id:'Di perpustakaan universitas, mahasiswa dan staf sedang berbicara. Apa yang harus dilakukan mahasiswa setelah ini?',en:'At the university library, a male student and staff member are talking. What must the student do next?'}},
     {id:'t2',role:'male',section:'dialogue',text:'すみません、今日[きょう]が返却日[へんきゃくび]の本[ほん]があるんですが、まだ読[よ]み終[お]わっていなくて。もう一週間[いっしゅうかん]借[か]りられますか。',translation:{id:'Maaf, ada buku yang jatuh tempo hari ini tapi saya belum selesai baca. Bisa pinjam seminggu lagi?',en:'Excuse me, I have a book due today that I haven’t finished reading. Can I borrow it another week?'}},
     {id:'t3',role:'female',section:'dialogue',text:'予約[よやく]している人[ひと]がいなければ大丈夫[だいじょうぶ]ですよ。カウンターに本[ほん]を持[も]ってこなくても、今日中[きょうじゅう]に図書館[としょかん]のホームページから延長[えんちょう]の手続[てつづ]きをしてください。',translation:{id:'Selama belum dipesan orang lain, bisa kok. Tanpa perlu membawa buku ke loket, silakan lakukan perpanjangan lewat website perpustakaan hari ini.',en:'As long as no one has reserved it, yes. Without bringing the book to the counter, please renew it on the library website today.'}},
     {id:'t4',role:'male',section:'dialogue',text:'そうなんですね。すぐスマホからやってみます。',translation:{id:'Begitu ya. Saya langsung coba lewat ponsel.',en:'I see. I will do it right away from my phone.'}},
     {id:'t5',role:'narrator',section:'question',text:'男[おとこ]の学生[がくせい]はこれから何[なに]をしなければなりませんか。',translation:{id:'Apa yang harus dilakukan mahasiswa setelah ini?',en:'What must the student do next?'}},
    ],
   },
  },
  {
   id:'N4F1-S3-Q03',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'男[おとこ]の人[ひと]はどうしてこの店[みせ]をよく利用[りよう]しますか。',
   options:[{id:'a',text:'値段[ねだん]がとても安[やす]いから'},{id:'b',text:'家[いえ]のすぐ近[ちか]くにあるから'},{id:'c',text:'夜[よる]遅[おそ]くまで開[あ]いていて便利[べんり]だから'},{id:'d',text:'種類[しゅるい]がとても多[おお]いから'}],
   answerId:'c',evidenceTurnIds:['t3'],
   explanation:{id:'Pria bilang harganya biasa saja dan agak jauh dari stasiun, tetapi buka sampai jam 11 malam sehingga sangat praktis sepulang kerja (夜十一時まで開いているから仕事帰りによれて便利なんだよ).',en:'He says it is not especially cheap or close, but stays open until 11 PM so it is convenient after work.'},
   listening:{
    mondai:'point',glossary:[{term:'仕事帰り',reading:'しごとがえり',meaning:{id:'dalam perjalanan pulang kerja',en:'on the way home from work'}}],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'女[おんな]の人[ひと]と男[おとこ]の人[ひと]がスーパーについて話[はな]しています。男[おとこ]の人[ひと]はどうしてこの店[みせ]をよく利用[りよう]しますか。',translation:{id:'Wanita dan pria membicarakan sebuah supermarket. Mengapa pria sering berbelanja di toko ini?',en:'A woman and a man are talking about a supermarket. Why does the man frequently use this store?'}},
     {id:'t2',role:'female',section:'dialogue',text:'駅[えき]の西側[にしがわ]のスーパー、よく行[い]ってるよね。野菜[やさい]が安[やす]いの？',translation:{id:'Kamu sering ke supermarket sisi barat stasiun ya. Sayurnya murah?',en:'You go to the supermarket west of the station often. Are vegetables cheap there?'}},
     {id:'t3',role:'male',section:'dialogue',text:'うーん、値段[ねだん]は普通[ふつう]かな。でも、夜[よる]十一時[じゅういちじ]まで開[あ]いているから、残業[ざんぎょう]した日[ひ]でも仕事帰[しごとがえ]りによれて便利[べんり]なんだよ。',translation:{id:'Hmm, harganya biasa saja. Tapi buka sampai jam 11 malam, jadi walau lembur tetap praktis mampir sepulang kerja.',en:'Hmm, prices are average. But it stays open until 11 PM, so it is handy to drop by even after overtime.'}},
     {id:'t4',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]はどうしてこの店[みせ]をよく利用[りよう]しますか。',translation:{id:'Mengapa pria sering berbelanja di toko ini?',en:'Why does the man frequently use this store?'}},
    ],
   },
  },
  {
   id:'N4F1-S3-Q04',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'女[おんな]の人[ひと]が旅行[りょこう]で一番[いちばん]印象[いんしょう]に残[のこ]ったことは何[なに]ですか。',
   options:[{id:'a',text:'温泉[おんせん]に入[はい]ったこと'},{id:'b',text:'旅館[りょかん]の朝[あさ]ごはん'},{id:'c',text:'地元[じもと]の人[ひと]が親切[しんせつ]に道[みち]を案内[あんない]してくれたこと'},{id:'d',text:'おみやげを買[か]ったこと'}],
   answerId:'c',evidenceTurnIds:['t3'],
   explanation:{id:'Walau pemandian air panas dan makanannya bagus, yang paling berkesan baginya adalah penduduk lokal yang ramah mengantar sampai halte saat ia tersesat.',en:'Although the hot spring and food were nice, what left the strongest impression was a kind local walking her to the bus stop when she got lost.'},
   listening:{
    mondai:'point',glossary:[{term:'印象に残る',reading:'いんしょうにのこる',meaning:{id:'membekas / sangat berkesan',en:'to leave an impression'}}],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'男[おとこ]の人[ひと]と女[おんな]の人[ひと]が旅行[りょこう]の話[はなし]をしています。女[おんな]の人[ひと]が一番[いちばん]印象[いんしょう]に残[のこ]ったことは何[なに]ですか。',translation:{id:'Pria dan wanita membicarakan perjalanan wisata. Hal apa yang paling berkesan bagi wanita?',en:'A man and a woman talk about a trip. What left the strongest impression on the woman?'}},
     {id:'t2',role:'male',section:'dialogue',text:'京都[きょうと]の旅行[りょこう]、どうだった？旅館[りょかん]のごはんや温泉[おんせん]、よかった？',translation:{id:'Wisata ke Kyoto bagaimana? Makanan ryokan dan onsennya enak?',en:'How was your Kyoto trip? Were the inn food and hot spring good?'}},
     {id:'t3',role:'female',section:'dialogue',text:'うん、どちらも最高[さいこう]だったよ。でも一番[いちばん]印象[いんしょう]に残[のこ]ったのは、道[みち]に迷[まよ]ったとき、地元[じもと]のおばあさんがバス停[てい]まで一緒[いっしょ]に案内[あんない]してくれたことかな。すごく温[あたた]かかったよ。',translation:{id:'Ya, keduanya luar biasa. Tapi yang paling berkesan adalah saat aku tersesat, seorang nenek setempat mengantarku sampai halte bus. Hangat sekali rasanya.',en:'Yes, both were great. Still, what impressed me most was when I got lost, a local grandmother walked me all the way to the bus stop. It felt so warm.'}},
     {id:'t4',role:'narrator',section:'question',text:'女[おんな]の人[ひと]が一番[いちばん]印象[いんしょう]に残[のこ]ったことは何[なに]ですか。',translation:{id:'Hal apa yang paling berkesan bagi wanita?',en:'What left the strongest impression on the woman?'}},
    ],
   },
  },
  {
   id:'N4F1-S3-Q05',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。すみません、こちらに座[すわ]ってもよろしいでしょうか。'},
    {id:'b',text:'２。すみません、こちらに座[すわ]らせてくださいませんか。'},
    {id:'c',text:'３。すみません、すぐ立[た]ってください。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Meminta izin sopan untuk duduk di kursi kosong sebelah orang lain di kafe/kereta → こちらに座ってもよろしいでしょうか.',en:'Politely asking to sit in an open seat next to someone uses こちらに座ってもよろしいでしょうか.'},
   listening:{
    mondai:'utterance',audioOnlyOptions:true,
    situationCard:{place:'カフェ',speakerRole:'客[きゃく]',listenerRole:'隣[となり]の客[きゃく]',description:'混[こ]んでいるカフェで、空[あ]いている席[せき]に座[すわ]りたいです。',descriptionTranslation:{id:'Di kafe yang ramai, kamu ingin duduk di kursi kosong di sebelah pelanggan lain.',en:'In a crowded cafe, you want to sit in an empty seat next to another customer.'},illustration:'cafe-seat'},
    glossary:[],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'混[こ]んでいるカフェで、空[あ]いている席[せき]に座[すわ]りたいです。隣[となり]の人[ひと]に何[なん]と言[い]いますか。',translation:{id:'Di kafe yang ramai, kamu ingin duduk di kursi kosong. Apa yang kamu katakan kepada orang di sebelahnya?',en:'In a crowded cafe, you want to sit in an open seat. What do you say to the person next to it?'}},
     {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。すみません、こちらに座[すわ]ってもよろしいでしょうか。',translation:{id:'1. Permisi, bolehkah saya duduk di sini?',en:'1. Excuse me, would it be alright if I sat here?'}},
     {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。すみません、こちらに座[すわ]らせてくださいませんか。',translation:{id:'2. Maaf, bisakah Anda membiarkan saya duduk di sini (kausatif tidak lazim untuk kursi kosong).',en:'2. Excuse me, won’t you let me sit here (unnatural causative).'}},
     {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。すみません、すぐ立[た]ってください。',translation:{id:'3. Maaf, tolong segera berdiri.',en:'3. Excuse me, please stand up immediately.'}},
    ],
   },
  },
  {
   id:'N4F1-S3-Q06',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。お気[き]をつけて。'},
    {id:'b',text:'２。お大事[だいじ]に。'},
    {id:'c',text:'３。ごちそうさまでした。'},
   ],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Mengucapkan semoga lekas sembuh kepada rekan yang sedang sakit/masuk angin adalah お大事に (おだいじに).',en:'Wishing a sick coworker a quick recovery uses お大事に.'},
   listening:{
    mondai:'utterance',audioOnlyOptions:true,
    situationCard:{place:'会社[かいしゃ]',speakerRole:'社員[しゃいん]',listenerRole:'体調[たいちょう]が悪い同僚[どうりょう]',description:'同僚[どうりょう]が風邪[かぜ]で早退[そうたい]することになりました。',descriptionTranslation:{id:'Rekan kerjamu pulang lebih awal karena sakit masuk angin.',en:'Your coworker is leaving early because they have a cold.'},illustration:'office-sick-coworker'},
    glossary:[{term:'早退',reading:'そうたい',meaning:{id:'pulang lebih awal (karena sakit/izin)',en:'leaving work/school early'}}],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'同僚[どうりょう]が風邪[かぜ]で早退[そうたい]することになりました。何[なん]と言[い]いますか。',translation:{id:'Rekan kerjamu pulang lebih awal karena masuk angin. Apa yang kamu ucapkan?',en:'Your coworker is leaving early due to a cold. What do you say?'}},
     {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。お気[き]をつけて。',translation:{id:'1. Hati-hati di jalan.',en:'1. Take care on your way.'}},
     {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。お大事[だいじ]に。',translation:{id:'2. Semoga lekas sembuh.',en:'2. Please take care of yourself / Get well soon.'}},
     {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。ごちそうさまでした。',translation:{id:'3. Terima kasih atas hidangannya.',en:'3. Thank you for the meal.'}},
    ],
   },
  },
  {
   id:'N4F1-S3-Q07',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[
    {id:'a',text:'１。すみません、すぐ確認[かくにん]して折[お]り返[かえ]します。'},
    {id:'b',text:'２。いいえ、とても元気[げんき]です。'},
    {id:'c',text:'３。はい、昨日[きのう]食[た]べました。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Diminta mengecek apakah email penawaran sudah sampai (届いているかどうか確認してもらえますか) → respons profesional adalah すみません、すぐ確認して折り返します.',en:'Asked to check whether an email arrived → すみません、すぐ確認して折り返します (Sorry, I will check right away and get back to you).'},
   listening:{
    mondai:'response',audioOnlyOptions:true,glossary:[{term:'折り返す',reading:'おりかえす',meaning:{id:'menghubungi kembali',en:'to call/get back to someone'}}],
    turns:[
     {id:'t1',role:'male',section:'dialogue',text:'さっき送[おく]った見積書[みつもりしょ]のメール、届[とど]いているかどうか確認[かくにん]してもらえますか。',translation:{id:'Bisa tolong cek apakah email penawaran yang barusan saya kirim sudah masuk?',en:'Could you check whether the estimate email I just sent arrived?'}},
     {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。すみません、すぐ確認[かくにん]して折[お]り返[かえ]します。',translation:{id:'1. Baik, saya segera cek dan hubungi kembali.',en:'1. Right away, I will check and get back to you.'}},
     {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。いいえ、とても元気[げんき]です。',translation:{id:'2. Tidak, saya sangat sehat.',en:'2. No, I am very healthy.'}},
     {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。はい、昨日[きのう]食[た]べました。',translation:{id:'3. Ya, kemarin sudah makan.',en:'3. Yes, I ate it yesterday.'}},
    ],
   },
  },
  {
   id:'N4F1-S3-Q08',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[
    {id:'a',text:'１。ええ、おかげさまでだいぶ良[よ]くなりました。'},
    {id:'b',text:'２。いいえ、こちらこそお願[ねが]いします。'},
    {id:'c',text:'３。じゃあ、あした貸[か]してあげるね。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Ditanya tentang kondisi kesehatan setelah sakit (体調、もう大丈夫？) → jawaban alami dan sopan adalah ええ、おかげさまでだいぶ良くなりました (Ya, berkat doamu sudah jauh membaik).',en:'Asked how you are feeling after being unwell → ええ、おかげさまでだいぶ良くなりました (Yes, thanks to you I am much better).'},
   listening:{
    mondai:'response',audioOnlyOptions:true,glossary:[{term:'おかげさまで',reading:'おかげさまで',meaning:{id:'berkat doa/bantuan Anda',en:'thanks to you / thankfully'}}],
    turns:[
     {id:'t1',role:'female',section:'dialogue',text:'先週[せんしゅう]は風邪[かぜ]で休[やす]んでいたって聞[き]いたけど、体調[たいちょう]はもう大丈夫[だいじょうぶ]？',translation:{id:'Kudengar minggu lalu kamu izin karena flu, sekarang kondisimu sudah baikan?',en:'I heard you were out with a cold last week—are you feeling alright now?'}},
     {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。ええ、おかげさまでだいぶ良[よ]くなりました。',translation:{id:'1. Ya, terima kasih, sudah jauh membaik.',en:'1. Yes, thankfully I am much better now.'}},
     {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。いいえ、こちらこそお願[ねが]いします。',translation:{id:'2. Tidak, sama-sama mohon bantuannya.',en:'2. No, likewise please.'}},
     {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。じゃあ、あした貸[か]してあげるね。',translation:{id:'3. Kalau begitu besok kupinjami ya.',en:'3. Then I will lend it to you tomorrow.'}},
    ],
   },
  },
  {
   id:'N4F1-S3-Q09',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'女[おんな]の人[ひと]はこのあと、まず何[なに]をしますか。',
   options:[
    {id:'a',text:'会議室[かいぎしつ]を予約[よやく]する',visualId:'room-booking'},
    {id:'b',text:'資料[しりょう]を印刷[いんさつ]する',visualId:'slide-print'},
    {id:'c',text:'お客[きゃく]さまに電話[でんわ]する',visualId:'client-call'},
    {id:'d',text:'メールで資料[しりょう]を送[おく]る',visualId:'trip-email'},
   ],
   answerId:'b',evidenceTurnIds:['t3'],
   explanation:{id:'Ruang rapat sudah dipesan dan telepon klien ditangani atasan; wanita diminta mencetak 10 salinan materi terlebih dahulu.',en:'The room is booked and the manager will call the client; she is asked to print 10 copies of the handout first.'},
   listening:{
    mondai:'task',glossary:[{term:'印刷',reading:'いんさつ',meaning:{id:'mencetak',en:'printing'}}],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'会社[かいしゃ]で男[おとこ]の人[ひと]と女[おんな]の人[ひと]が話[はな]しています。女[おんな]の人[ひと]はこのあと、まず何[なに]をしますか。',translation:{id:'Di kantor, pria dan wanita berbicara. Apa yang pertama kali dilakukan wanita setelah ini?',en:'At the office, a man and woman talk. What will the woman do first?'}},
     {id:'t2',role:'female',section:'dialogue',text:'午後[ごご]の打[う]ち合[あ]わせですが、会議室[かいぎしつ]の予約[よやく]をしましょうか。',translation:{id:'Untuk rapat siang ini, perlukah saya pesan ruang rapatnya?',en:'For this afternoon’s meeting, should I book the conference room?'}},
     {id:'t3',role:'male',section:'dialogue',text:'部屋[へや]はさっき予約[よやく]しておいたよ。お客[きゃく]さまへの連絡[れんらく]も私[わたし]がやるから、先[さき]に資料[しりょう]を十部[じゅうぶ]印刷[いんさつ]しておいてくれる？',translation:{id:'Ruangannya barusan sudah kupesan. Menghubungi klien juga biar aku yang urus, jadi tolong cetak dulu 10 rangkap materinya ya.',en:'I just booked the room and will call the client too. Could you print 10 copies of the handout first?'}},
     {id:'t4',role:'female',section:'dialogue',text:'わかりました。すぐ印刷[いんさつ]します。',translation:{id:'Baik, segera saya cetak.',en:'Understood. I will print them right away.'}},
     {id:'t5',role:'narrator',section:'question',text:'女[おんな]の人[ひと]はこのあと、まず何[なに]をしますか。',translation:{id:'Apa yang pertama kali dilakukan wanita setelah ini?',en:'What will the woman do first?'}},
    ],
   },
  },
  {
   id:'N4F1-S3-Q10',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'男[おとこ]の人[ひと]は荷物[にもつ]をいつ、どの方法[ほうほう]で送[おく]りますか。',
   options:[
    {id:'a',text:'木曜日[もくようび]・普通[ふつう]便[びん]',visualId:'ship-thu-std'},
    {id:'b',text:'木曜日[もくようび]・クール便[びん]',visualId:'ship-thu-cool'},
    {id:'c',text:'金曜日[きんようび]・普通[ふつう]便[びん]',visualId:'ship-fri-std'},
    {id:'d',text:'金曜日[きんようび]・クール便[びん]',visualId:'ship-fri-cool'},
   ],
   answerId:'b',evidenceTurnIds:['t3'],
   explanation:{id:'Karena kue harus sampai Jumat siang dalam kondisi dingin, petugas menyarankan kirim hari Kamis dengan layanan berpendingin (クール便).',en:'To arrive chilled by Friday noon, the clerk recommends shipping Thursday via refrigerated delivery.'},
   listening:{
    mondai:'task',glossary:[{term:'クール便',reading:'クールびん',meaning:{id:'pengiriman berpendingin',en:'refrigerated delivery'}}],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'宅配[たくはい]の受付[うけつけ]で男[おとこ]の人[ひと]が店員[てんいん]と話[はな]しています。男[おとこ]の人[ひと]は荷物[にもつ]をいつ、どの方法[ほうほう]で送[おく]りますか。',translation:{id:'Di loket ekspedisi, pria berbicara dengan petugas. Kapan dan dengan cara apa ia mengirim paket?',en:'At a delivery counter, a man talks to a clerk. When and how will he ship the parcel?'}},
     {id:'t2',role:'male',section:'dialogue',text:'このケーキを金曜日[きんようび]の昼[ひる]までに届[とど]けたいんですが、金曜日[きんようび]の朝[あさ]に出[だ]しても間[ま]に合[あ]いますか。',translation:{id:'Saya ingin kue ini sampai Jumat siang, apakah sempat jika dikirim Jumat pagi?',en:'I want this cake delivered by Friday noon—will sending it Friday morning make it?'}},
     {id:'t3',role:'female',section:'dialogue',text:'金曜日[きんようび]の朝[あさ]だと夕方[ゆうがた]になってしまいます。木曜日[もくようび]のうちにクール便[びん]でお出[だ]しください。',translation:{id:'Kalau Jumat pagi sampainya baru sore. Harap kirim di hari Kamis menggunakan layanan berpendingin.',en:'Friday morning would arrive in the evening. Please send it on Thursday via chilled delivery.'}},
     {id:'t4',role:'male',section:'dialogue',text:'わかりました。では木曜日[もくようび]にクール便[びん]でお願いします。',translation:{id:'Baik, kalau begitu hari Kamis dengan layanan berpendingin ya.',en:'Understood. Thursday via chilled delivery, please.'}},
     {id:'t5',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]は荷物[にもつ]をいつ、どの方法[ほうほう]で送[おく]りますか。',translation:{id:'Kapan dan dengan cara apa pria mengirim paket?',en:'When and how will the man ship the parcel?'}},
    ],
   },
  },
  {
   id:'N4F1-S3-Q11',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'女[おんな]の人[ひと]はどうして新[あたら]しいアパートに決[き]めましたか。',
   options:[
    {id:'a',text:'家賃[やちん]がとても安[やす]かったから'},
    {id:'b',text:'駅[えき]から歩[ある]いて近[ちか]かったから'},
    {id:'c',text:'部屋[へや]が広[ひろ]くて新[あたら]しかったから'},
    {id:'d',text:'近所[きんじょ]にスーパーがあったから'},
   ],
   answerId:'b',evidenceTurnIds:['t3'],
   explanation:{id:'Meski agak sempit dan sewanya standar, faktor penentunya adalah dekat sekali dari stasiun (駅から歩いて三分).',en:'Although a bit small, the decisive reason was being a 3-minute walk from the station.'},
   listening:{
    mondai:'point',glossary:[{term:'家賃',reading:'やちん',meaning:{id:'uang sewa bulanan',en:'monthly rent'}}],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'女[おんな]の人[ひと]と男[おとこ]の人[ひと]が引[ひ]っ越[こ]しについて話[はな]しています。女[おんな]の人[ひと]はどうしてそのアパートに決[き]めましたか。',translation:{id:'Wanita dan pria membicarakan pindahan rumah. Mengapa wanita memilih apartemen itu?',en:'A woman and man talk about moving. Why did the woman choose that apartment?'}},
     {id:'t2',role:'male',section:'dialogue',text:'新[あたら]しいアパート、決[き]まったんだって？広[ひろ]い部屋[へや]なの？',translation:{id:'Katanya sudah pilih apartemen baru ya? Kamarnya luas?',en:'I heard you picked a new apartment—is it spacious?'}},
     {id:'t3',role:'female',section:'dialogue',text:'ううん、部屋[へや]は少[すこ]しせまいし、家賃[やちん]もふつうなんだけど、駅[えき]から歩[ある]いて三分[さんぷん]なんだ。雨[あめ]の日[ひ]も楽[らく]だと思[おも]って決[き]めたよ。',translation:{id:'Tidak juga, kamarnya agak sempit dan sewanya biasa saja, tapi jalan kaki dari stasiun cuma 3 menit. Kupikir saat hujan pun praktis, jadi kupilih itu.',en:'Not really, it is a bit small and rent is average, but it is a 3-minute walk from the station. Easy on rainy days, so I chose it.'}},
     {id:'t4',role:'narrator',section:'question',text:'女[おんな]の人[ひと]はどうしてそのアパートに決[き]めましたか。',translation:{id:'Mengapa wanita memilih apartemen itu?',en:'Why did the woman choose that apartment?'}},
    ],
   },
  },
  {
   id:'N4F1-S3-Q12',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'バスツアーは日曜日[にちようび]の何時[なんじ]に駅[えき]の前[まえ]を出発[しゅっぱつ]しますか。',
   options:[
    {id:'a',text:'8時[じ]45分[ふん]',visualId:'clock-0845'},
    {id:'b',text:'9時[じ]',visualId:'clock-0900'},
    {id:'c',text:'9時[じ]15分[ふん]',visualId:'clock-0915'},
    {id:'d',text:'9時[じ]30分[ふん]',visualId:'clock-0930'},
   ],
   answerId:'c',evidenceTurnIds:['t2'],
   explanation:{id:'Kumpul pukul 9:00 dan bus berangkat 15 menit kemudian yaitu pukul 9:15 (九時十五分に出発します).',en:'Meeting is at 9:00 and the bus departs at 9:15.'},
   listening:{
    mondai:'point',glossary:[{term:'集合',reading:'しゅうごう',meaning:{id:'berkumpul',en:'gathering / meeting up'}}],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'旅行[りょこう]の案内[あんない]を聞[き]いています。バスは何時[なんじ]に出発[しゅっぱつ]しますか。',translation:{id:'Dengarkan pengumuman wisata. Pukul berapa bus berangkat?',en:'Listen to a tour announcement. What time does the bus depart?'}},
     {id:'t2',role:'male',section:'dialogue',text:'日曜日[にちようび]のバスツアーについてお知[し]らせします。朝[あさ]九時[くじ]に駅[えき]の北口[きたぐち]に集合[しゅうごう]していただき、バスは九時十五分[くじじゅうごふん]に出発[しゅっぱつ]します。',translation:{id:'Pengumuman tur bus hari Minggu. Peserta berkumpul di pintu utara stasiun pukul 9:00 pagi, dan bus berangkat pukul 9:15.',en:'Regarding Sunday’s bus tour: please gather at the station north exit at 9:00 AM; the bus departs at 9:15.'}},
     {id:'t3',role:'narrator',section:'question',text:'バスは何時[なんじ]に出発[しゅっぱつ]しますか。',translation:{id:'Pukul berapa bus berangkat?',en:'What time does the bus depart?'}},
    ],
   },
  },
  {
   id:'N4F1-S3-Q13',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。お先[さき]に失礼[しつれい]します。'},
    {id:'b',text:'２。いってらっしゃい。'},
    {id:'c',text:'３。おじゃましました。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Saat pulang kerja lebih dulu daripada rekan kantor yang masih bekerja, ungkapan resminya adalah お先に失礼します.',en:'When leaving work before colleagues who are still working, you say お先に失礼します.'},
   listening:{
    mondai:'utterance',audioOnlyOptions:true,
    situationCard:{
     place:'オフィス',speakerRole:'社員[しゃいん]',listenerRole:'同僚[どうりょう]',
     description:'仕事[しごと]が終[お]わって、まだ働[はたら]いている同僚[どうりょう]より先[さき]に帰[かえ]ります。',
     descriptionTranslation:{id:'Pekerjaanmu sudah selesai dan kamu pulang lebih dulu daripada rekan kerja yang masih bekerja.',en:'Your work is done and you are leaving earlier than coworkers still working.'},
     illustration:'office-leave',
    },
    glossary:[],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'仕事[しごと]が終[お]わって、まだ働[はたら]いている同僚[どうりょう]より先[さき]に帰[かえ]ります。何[なん]と言[い]いますか。',translation:{id:'Kamu pulang kerja lebih dulu dari rekan yang masih bekerja. Apa yang kamu katakan?',en:'You are leaving work before colleagues still working. What do you say?'}},
     {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。お先[さき]に失礼[しつれい]します。',translation:{id:'1. Permisi pulang duluan.',en:'1. Excuse me for leaving before you.'}},
     {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。いってらっしゃい。',translation:{id:'2. Hati-hati di jalan.',en:'2. Have a nice day / see you later.'}},
     {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。おじゃましました。',translation:{id:'3. Maaf telah mengganggu (saat pamit dari rumah orang).',en:'3. Thank you for having me (leaving someone’s home).'}},
    ],
   },
  },
  {
   id:'N4F1-S3-Q14',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。これ、試着[しちゃく]してもいいですか。'},
    {id:'b',text:'２。これ、作[つく]ってもいいですか。'},
    {id:'c',text:'３。これ、洗[あら]ってもいいですか。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Saat ingin mencoba pakaian di toko baju, ungkapan sopannya adalah 試着してもいいですか.',en:'When asking to try on clothes at a shop, say 試着してもいいですか.'},
   listening:{
    mondai:'utterance',audioOnlyOptions:true,
    situationCard:{
     place:'服屋[ふくや]',speakerRole:'客[きゃく]',listenerRole:'店員[てんいん]',
     description:'店[みせ]でジャケットを買[か]う前[まえ]に、サイズを合[あ]わせて着[き]てみたいです。',
     descriptionTranslation:{id:'Di toko baju, kamu ingin mencoba jaket untuk mengecek ukurannya sebelum membeli.',en:'At a clothing store, you want to try on a jacket before buying.'},
     illustration:'shop-tryon',
    },
    glossary:[{term:'試着',reading:'しちゃく',meaning:{id:'mencoba pakaian',en:'trying on clothes'}}],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'服[ふく]の店[みせ]でジャケットを着[き]てみたいです。店員[てんいん]に何[なん]と言[い]いますか。',translation:{id:'Di toko baju kamu ingin mencoba jaket. Apa yang kamu katakan kepada pelayan?',en:'At a clothing store you want to try on a jacket. What do you say to the clerk?'}},
     {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。これ、試着[しちゃく]してもいいですか。',translation:{id:'1. Bolehkah saya coba pakai ini?',en:'1. May I try this on?'}},
     {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。これ、作[つく]ってもいいですか。',translation:{id:'2. Bolehkah saya buat ini?',en:'2. May I make this?'}},
     {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。これ、洗[あら]ってもいいですか。',translation:{id:'3. Bolehkah saya cuci ini?',en:'3. May I wash this?'}},
    ],
   },
  },
  {
   id:'N4F1-S3-Q15',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[
    {id:'a',text:'１。ええ、ぜひお願[ねが]いします。'},
    {id:'b',text:'２。いいえ、どういたしまして。'},
    {id:'c',text:'３。はい、おやすみなさい。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Ditawari bantuan membawakan barang berat (持ちましょうか), jawaban menerima dengan sopan adalah ええ、ぜひお願いします.',en:'Offered help carrying heavy luggage (持ちましょうか), accepting politely uses ええ、ぜひお願いします.'},
   listening:{
    mondai:'response',audioOnlyOptions:true,glossary:[],
    turns:[
     {id:'t1',role:'male',section:'dialogue',text:'その荷物[にもつ]、重[おも]そうですね。駅[えき]まで持[も]ちましょうか。',translation:{id:'Barang itu tampak berat ya. Mau kubantu bawa sampai stasiun?',en:'That bag looks heavy. Shall I carry it to the station for you?'}},
     {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。ええ、ぜひお願[ねが]いします。',translation:{id:'1. Ya, tolong ya (dengan senang hati).',en:'1. Yes, please, that would be great.'}},
     {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。いいえ、どういたしまして。',translation:{id:'2. Tidak, sama-sama.',en:'2. No, you are welcome.'}},
     {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。はい、おやすみなさい。',translation:{id:'3. Ya, selamat tidur.',en:'3. Yes, good night.'}},
    ],
   },
  },
  {
   id:'N4F1-S3-Q16',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[
    {id:'a',text:'１。はい、もうすぐ着[つ]きます。'},
    {id:'b',text:'２。すみません、まだ読[よ]んでいないんです。'},
    {id:'c',text:'３。いいえ、きのう買[か]いました。'},
   ],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Ditanya apakah sudah membaca buku yang dipinjamkan minggu lalu (もう読みましたか), respons alami bila belum adalah すみません、まだ読んでいないんです.',en:'Asked whether you finished reading the borrowed book, すみません、まだ読んでいないんです (Sorry, I haven’t read it yet) fits naturally.'},
   listening:{
    mondai:'response',audioOnlyOptions:true,glossary:[],
    turns:[
     {id:'t1',role:'female',section:'dialogue',text:'先週[せんしゅう]貸[か]した本[ほん]、もう読[よ]み終[お]わった？',translation:{id:'Buku yang kupinjamkan minggu lalu, sudah selesai kamu baca?',en:'Have you finished reading the book I lent you last week?'}},
     {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。はい、もうすぐ着[つ]きます。',translation:{id:'1. Ya, sebentar lagi sampai.',en:'1. Yes, I will arrive soon.'}},
     {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。すみません、まだ読[よ]んでいないんです。',translation:{id:'2. Maaf, saya belum membacanya.',en:'2. Sorry, I haven’t read it yet.'}},
     {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。いいえ、きのう買[か]いました。',translation:{id:'3. Tidak, kemarin beli.',en:'3. No, I bought it yesterday.'}},
    ],
   },
  },
 ],
};
