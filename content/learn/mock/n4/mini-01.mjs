import {MONDAI_LABELS,makeSections} from '../shared.mjs';

export default {
 id:'N4-MINI-01',
 format:'mini',
 title:{id:'Simulasi Ringkas JLPT N4 · Paket 01',en:'JLPT N4 Mini Mock Exam · Pack 01'},
 subtitle:{id:'Gladi bersih cepat 3 seksi (~30 menit · 28 soal)',en:'Compact 3-section rehearsal (~30 min · 28 questions)'},
 summary:{
  id:'Simulasi ringkas tingkat N4 berisi 28 soal ujian baru (12 文字・語彙, 12 文法・読解 dengan ★ susun kalimat & cloze, dan 4 聴解 across 4 Mondai) dengan batas lulus resmi N4 (90/180, seksi ≥38 & ≥19).',
  en:'Compact JLPT N4 mock exam with 28 original questions (12 Vocab/Kanji, 12 Grammar/Reading with ★ star-order & cloze, and 4 Listening across all 4 Mondai) using official N4 thresholds (90/180, sectional ≥38 & ≥19).',
 },
 sections:makeSections({mojiSec:8*60,bunpouSec:14*60,choukaiSec:8*60}),
 clozePassages:[
  {
   id:'N4-M01-CLZ1',
   title:'メモ：新しい習慣',
   intro:'次の文章を読んで、【1】と【2】に入る最もよいものを選んでください。',
   paragraphs:[
    '最近[さいきん]、運動不足[うんどうぶそく]だと感[かん]じたので、毎日[まいにち]仕事[しごと]の前[まえ]に三十分[さんじゅっぷん]歩[ある]く【1】。',
    '初[はじ]めは朝[あさ]早[はや]く起[お]きるのが大変[たいへん]でしたが、一か月[いっかげつ]続[つづ]けたら、だんだん体[からだ]が軽[かる]く感[かん]じる【2】。',
   ],
   fullTranslation:{
    id:'Akhir-akhir ini saya merasa kurang olahraga, jadi saya membiasakan diri berjalan kaki 30 menit setiap hari sebelum bekerja. Awalnya bangun pagi terasa berat, tetapi setelah melanjutkannya selama sebulan, perlahan tubuh mulai terasa lebih ringan.',
    en:'Lately I felt I was not getting enough exercise, so I have made it a habit to walk 30 minutes every day before work. At first waking up early was tough, but after keeping it up for a month, my body gradually started to feel lighter.',
   },
  },
 ],
 readingPassages:[
  {
   id:'N4-M01-RD1',
   kind:'short',
   title:'お知らせ：会議室[かいぎしつ]の変更[へんこう]',
   documentLabel:'メール',
   header:{from:'総務部[そうむぶ] 佐藤[さとう]',to:'営業部[えいぎょうぶ]のみなさま',subject:'本日の会議室変更について'},
   blocks:[
    {
     type:'paragraph',
     sentences:[
      {id:'s1',ja:'本日[ほんじつ]十四時[じゅうよじ]からの会議[かいぎ]は、三階[さんがい]の第一[だいいち]会議室[かいぎしつ]で行[おこな]う予定[よてい]でしたが、エアコンが故障[こしょう]してしまいました。',translation:{id:'Rapat hari ini pukul 14:00 semula dijadwalkan di Ruang Rapat 1 lantai 3, tetapi AC-nya rusak.',en:'Today’s 2:00 PM meeting was scheduled for Conference Room 1 on the 3rd floor, but the air conditioner broke down.'}},
      {id:'s2',ja:'そのため、場所[ばしょ]を五階[ごかい]の第二[だいに]会議室[かいぎしつ]に変更[へんこう]します。',translation:{id:'Oleh karena itu, lokasi dipindahkan ke Ruang Rapat 2 lantai 5.',en:'Therefore, we are moving the venue to Conference Room 2 on the 5th floor.'}},
      {id:'s3',ja:'時間[じかん]は変[か]わりません。資料[しりょう]は会議室[かいぎしつ]に用意[ようい]してありますので、筆記用具[ひっきようぐ]だけお持[も]ちください。',translation:{id:'Jam tidak berubah. Materi sudah disiapkan di ruang rapat, jadi bawa alat tulis saja.',en:'The time is unchanged. Handouts are ready in the room, so please bring only writing utensils.'}},
     ],
    },
   ],
   glossary:[
    {term:'故障',reading:'こしょう',meaning:{id:'kerusakan mesin/perangkat',en:'breakdown / malfunction'}},
    {term:'筆記用具',reading:'ひっきようぐ',meaning:{id:'alat tulis',en:'writing utensils'}},
   ],
   fullTranslation:{
    id:'Rapat hari ini jam 14:00 yang semula di Ruang Rapat 1 lantai 3 dipindah ke Ruang Rapat 2 lantai 5 karena AC rusak. Jam tetap sama. Materi sudah disiapkan, cukup bawa alat tulis.',
    en:'Today’s 2 PM meeting originally in Room 1 (3F) is moved to Room 2 (5F) due to a broken AC. Time is unchanged. Handouts are ready; bring writing utensils only.',
   },
  },
  {
   id:'N4-M01-RD2',
   kind:'info',
   title:'あおぞら図書館[としょかん]・特別[とくべつ]講演会[こうえんかい]',
   documentLabel:'お知らせ',
   blocks:[
    {
     type:'table',
     caption:'開催[かいさい]スケジュール',
     headers:['回[かい]','日時[にちじ]','テーマ','定員[ていいん]'],
     rows:[
      {id:'r1',cells:['第1回','5月12日（土）13:30〜15:00','日本[にほん]の昔話[むかしばなし]','40名[めい]'],translation:{id:'Sesi 1: Sab 12 Mei 13:30–15:00 · Dongeng Jepang · 40 orang',en:'Session 1: Sat May 12 13:30–15:00 · Japanese Folktales · 40 seats'}},
      {id:'r2',cells:['第2回','5月19日（土）10:00〜11:30','わかりやすい写真[しゃしん]の撮[と]り方[かた]','25名[めい]'],translation:{id:'Sesi 2: Sab 19 Mei 10:00–11:30 · Cara Mudah Memotret · 25 orang',en:'Session 2: Sat May 19 10:00–11:30 · Easy Photography · 25 seats'}},
     ],
    },
    {
     type:'notice-box',
     heading:'参加[さんか]方法[ほうほう]',
     sentences:[
      {id:'n1',ja:'参加費[さんかひ]は無料[むりょう]ですが、事前[じぜん]にホームページか受付[うけつけ]で予約[よやく]が必要[ひつよう]です。',translation:{id:'Biaya gratis, tetapi wajib reservasi sebelumnya lewat website atau resepsionis.',en:'Admission is free, but advance reservation online or at reception is required.'}},
      {id:'n2',ja:'第2回に参加[さんか]する方[かた]は、カメラかスマートフォンをご持参[じさん]ください。',translation:{id:'Peserta Sesi 2 harap membawa kamera atau smartphone.',en:'Participants in Session 2 should bring a camera or smartphone.'}},
     ],
    },
   ],
   glossary:[
    {term:'定員',reading:'ていいん',meaning:{id:'kapasitas peserta',en:'capacity / seat limit'}},
    {term:'持参',reading:'じさん',meaning:{id:'membawa sendiri',en:'bringing along'}},
   ],
   fullTranslation:{
    id:'Ceramah Khusus Perpustakaan Aozora: Sesi 1 (Sab 12 Mei 13:30–15:00, Dongeng Jepang, 40 orang), Sesi 2 (Sab 19 Mei 10:00–11:30, Cara Mudah Memotret, 25 orang). Gratis tapi wajib reservasi via website/resepsionis. Peserta Sesi 2 harap membawa kamera atau smartphone.',
    en:'Aozora Library Special Talks: Session 1 (Sat May 12 13:30–15:00, Japanese Folktales, 40 seats), Session 2 (Sat May 19 10:00–11:30, Easy Photography, 25 seats). Free with advance reservation online or at reception. Session 2 attendees should bring a camera or smartphone.',
   },
  },
 ],
 questions:[
  // ===== SECTION 1: MOJI/GOI (12) =====
  {id:'N4M1-S1-Q01',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'荷物を運ぶのを手伝ってください。',underlinedTarget:'運ぶ',options:[{id:'a',text:'はこぶ'},{id:'b',text:'えらぶ'},{id:'c',text:'ならぶ'},{id:'d',text:'あそぶ'}],answerId:'a',explanation:{id:'「運ぶ」 dibaca はこぶ (mengangkut/membawa barang).',en:'運ぶ is read はこぶ (to carry/transport).'}},
  {id:'N4M1-S1-Q02',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'この美術館には有名な絵があります。',underlinedTarget:'美術館',options:[{id:'a',text:'びしゅつかん'},{id:'b',text:'びじゅつかん'},{id:'c',text:'みじゅつかん'},{id:'d',text:'びじゅかん'}],answerId:'b',explanation:{id:'「美術館」 dibaca びじゅつかん (museum seni).',en:'美術館 is read びじゅつかん (art museum).'}},
  {id:'N4M1-S1-Q03',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'急いで駅へ向かいました。',underlinedTarget:'急いで',options:[{id:'a',text:'およいで'},{id:'b',text:'さわいで'},{id:'c',text:'いそいで'},{id:'d',text:'はこんで'}],answerId:'c',explanation:{id:'「急いで」 dibaca いそいで (dengan tergesa-gesa).',en:'急いで is read いそいで (in a hurry).'}},
  {id:'N4M1-S1-Q04',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'来月の予定をカレンダーに書きました。',underlinedTarget:'予定',options:[{id:'a',text:'よてい'},{id:'b',text:'ゆてい'},{id:'c',text:'よでい'},{id:'d',text:'よてん'}],answerId:'a',explanation:{id:'「予定」 dibaca よてい (rencana/jadwal).',en:'予定 is read よてい (schedule/plan).'}},
  {id:'N4M1-S1-Q05',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'田中さんにけっこんのお祝いを送りました。',underlinedTarget:'けっこん',options:[{id:'a',text:'結婚'},{id:'b',text:'結果'},{id:'c',text:'計画'},{id:'d',text:'経験'}],answerId:'a',explanation:{id:'けっこん (pernikahan) ditulis 結婚.',en:'けっこん (marriage) is written 結婚.'}},
  {id:'N4M1-S1-Q06',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'この問題のりゆうを説明してください。',underlinedTarget:'りゆう',options:[{id:'a',text:'利用'},{id:'b',text:'理由'},{id:'c',text:'旅行'},{id:'d',text:'料理'}],answerId:'b',explanation:{id:'りゆう (alasan) ditulis 理由. 利用 = りよう (pemanfaatan).',en:'りゆう (reason) is written 理由.'}},
  {id:'N4M1-S1-Q07',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'しゅうりのために店へ行きました。',underlinedTarget:'しゅうり',options:[{id:'a',text:'習慣'},{id:'b',text:'準備'},{id:'c',text:'修理'},{id:'d',text:'出席'}],answerId:'c',explanation:{id:'しゅうり (perbaikan/servis) ditulis 修理.',en:'しゅうり (repair) is written 修理.'}},
  {id:'N4M1-S1-Q08',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'このくつは軽[かる]くて（　　）です。',options:[{id:'a',text:'じょうぶ'},{id:'b',text:'ねっしん'},{id:'c',text:'ていねい'},{id:'d',text:'しんせつ'}],answerId:'a',explanation:{id:'Untuk sepatu yang ringan dan awet/kuat dipakai じょうぶ (丈夫).',en:'Shoes that are light and sturdy use じょうぶ (丈夫).'}},
  {id:'N4M1-S1-Q09',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'約束[やくそく]の時間[じかん]に（　　）ように、早[はや]めに家[いえ]を出[で]ました。',options:[{id:'a',text:'まにあう'},{id:'b',text:'みつかる'},{id:'c',text:'かわく'},{id:'d',text:'かたづく'}],answerId:'a',explanation:{id:'間に合う (まにあう) berarti "sempat / tepat waktu" untuk janji.',en:'間に合う (まにあう) means to make it on time.'}},
  {id:'N4M1-S1-Q10',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'この図書館[としょかん]では、新[あたら]しい雑誌[ざっし]も（　　）できます。',options:[{id:'a',text:'予約[よやく]'},{id:'b',text:'反対[はんたい]'},{id:'c',text:'失敗[しっぱい]'},{id:'d',text:'心配[しんぱい]'}],answerId:'a',explanation:{id:'Di perpustakaan, majalah baru pun dapat dipesan terlebih dulu: 予約できます.',en:'At a library, you can reserve (予約できます) new magazines.'}},
  {id:'N4M1-S1-Q11',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'もうすぐ会議[かいぎ]が始[はじ]まるので、急[いそ]いで準備[じゅんび]しましょう。',underlinedTarget:'準備',options:[{id:'a',text:'片付[かたづ]け'},{id:'b',text:'用意[ようい]'},{id:'c',text:'連絡[れんらく]'},{id:'d',text:'相談[そうだん]'}],answerId:'b',explanation:{id:'準備 (persiapan) bersinonim erat dengan 用意 (ようい).',en:'準備 (preparation) is closely synonymous with 用意.'}},
  {id:'N4M1-S1-Q12',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'この道[みち]は夜[よる]になると、かなり暗[くら]くなります。',underlinedTarget:'かなり',options:[{id:'a',text:'すこしも'},{id:'b',text:'まったく'},{id:'c',text:'ずいぶん'},{id:'d',text:'めったに'}],answerId:'c',explanation:{id:'かなり (cukup/lumayan banyak) sepadan dengan ずいぶん.',en:'かなり (quite/considerably) is similar to ずいぶん.'}},
  {id:'N4M1-S1-Q13',sectionIndex:0,kind:'mcq',subSkill:'word-usage',mondaiLabel:MONDAI_LABELS.wordUsage,prompt:'次[つぎ]の言葉[ことば]の使い方[つかいかた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。',underlinedTarget:'しっかり',options:[{id:'a',text:'あしたのテストのために、しっかり勉強[べんきょう]しました。'},{id:'b',text:'今朝[けさ]はしっかり雨[あめ]が降[ふ]っています。'},{id:'c',text:'このりんごはとてもしっかり甘[あま]いです。'},{id:'d',text:'駅[えき]までしっかり歩[ある]くと五分[ごふん]です。'}],answerId:'a',explanation:{id:'しっかり dipakai untuk melakukan sesuatu dengan sungguh-sungguh/mantap (しっかり勉強する).',en:'しっかり means firmly/thoroughly (しっかり勉強しました = studied thoroughly).'}},
  {id:'N4M1-S1-Q14',sectionIndex:0,kind:'mcq',subSkill:'word-usage',mondaiLabel:MONDAI_LABELS.wordUsage,prompt:'次[つぎ]の言葉[ことば]の使い方[つかいかた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。',underlinedTarget:'予定[よてい]',options:[{id:'a',text:'きのうの夜[よる]、たくさん予定[よてい]を食[た]べました。'},{id:'b',text:'来週[らいしゅう]の日曜日[にちようび]は、友達[ともだち]と会[あ]う予定[よてい]があります。'},{id:'c',text:'このかばんはとても予定[よてい]で軽[かる]いです。'},{id:'d',text:'外[そと]は寒[さむ]いので、予定[よてい]を閉[し]めてください。'}],answerId:'b',explanation:{id:'予定 (よてい) berarti rencana/jadwal, alami digunakan dalam 会う予定があります (ada rencana bertemu).',en:'予定 means plan/schedule (会う予定があります = have plans to meet).'}},

  // ===== SECTION 2: BUNPOU & DOKKAI (12) =====
  {id:'N4M1-S2-Q01',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G019',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'このペンは細[ほそ]くてとても（　　）です。',options:[{id:'a',text:'書[か]きやすい'},{id:'b',text:'書[か]くやすい'},{id:'c',text:'書[か]いてやすい'},{id:'d',text:'書[か]いたやすい'}],answerId:'a',explanation:{id:'Vます-stem + やすい berarti "mudah untuk di-...": 書きます → 書きやすい.',en:'Vます-stem + やすい means "easy to ...": 書きやすい.'}},
  {id:'N4M1-S2-Q02',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G037',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'きのうケーキを（　　）しまって、おなかが痛[いた]いです。',options:[{id:'a',text:'食[た]べてすぎて'},{id:'b',text:'食[た]べすぎて'},{id:'c',text:'食[た]べるすぎて'},{id:'d',text:'食[た]べたすぎて'}],answerId:'b',explanation:{id:'Vます-stem + すぎる ("terlalu banyak..."): 食べます → 食べすぎて.',en:'Vます-stem + すぎる ("too much"): 食べすぎて.'}},
  {id:'N4M1-S2-Q03',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G079',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'天気予報[てんきよほう]によると、あしたは雪[ゆき]が（　　）そうです。',options:[{id:'a',text:'降[ふ]り'},{id:'b',text:'降[ふ]る'},{id:'c',text:'降[ふ]って'},{id:'d',text:'降[ふ]ろう'}],answerId:'b',explanation:{id:'〜によると…普通形 + そうです menyatakan kabar/informasi yang didengar ("katanya akan turun salju"): 降るそうです.',en:'Hearsay そうです ("I heard that...") takes plain form: 降るそうです.'}},
  {id:'N4M1-S2-Q04',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G109',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'あしたのパーティーに山田[やまだ]さんが（　　）まだわかりません。',options:[{id:'a',text:'来[く]るかどうか'},{id:'b',text:'来[き]てかどうか'},{id:'c',text:'来[く]るのに'},{id:'d',text:'来[き]たばかり'}],answerId:'a',explanation:{id:'普通形 + かどうか berarti "apakah ... atau tidak": 来るかどうかまだわかりません.',en:'Plain form + かどうか means "whether or not": 来るかどうか.'}},
  {
   id:'N4M1-S2-Q05',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G115',
   mondaiLabel:MONDAI_LABELS.starOrder,prompt:'正しい順番に並べて、★に入るものを選んでください。',
   starOrder:{before:'電車[でんしゃ]の中[なか]で',after:'しまいました。',starSlot:2},
   options:[{id:'a',text:'足[あし]を'},{id:'b',text:'知[し]らない人[ひと]に'},{id:'c',text:'踏[ふ]まれて'},{id:'d',text:'強[つよ]く'}],
   correctOrder:['b','a','d','c'],answerId:'d',
   explanation:{id:'電車の中で 知らない人に(b) 足を(a) 強く(d★) 踏まれて(c) しまいました (Di dalam kereta kaki saya terinjak keras oleh orang asing).',en:'電車の中で 知らない人に(b) 足を(a) 強く(d★) 踏まれて(c) しまいました.'},
  },
  {
   id:'N4M1-S2-Q06',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G139',
   mondaiLabel:MONDAI_LABELS.starOrder,prompt:'正しい順番に並べて、★に入るものを選んでください。',
   starOrder:{before:'すみません、',after:'か。',starSlot:1},
   options:[{id:'a',text:'いただけません'},{id:'b',text:'この書類[しょるい]を'},{id:'c',text:'チェックして'},{id:'d',text:'もう一度[いちど]'}],
   correctOrder:['b','d','c','a'],answerId:'d',
   explanation:{id:'すみません、この書類を(b) もう一度(d★) チェックして(c) いただけません(a) か (Maaf, sudikah Anda mengecek dokumen ini sekali lagi?).',en:'すみません、この書類を(b) もう一度(d★) チェックして(c) いただけません(a) か.'},
  },
  {id:'N4M1-S2-Q07',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N4-M01-CLZ1',blankNumber:1,grammarObjectiveId:'G013',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【1】に入る最もよいものはどれですか。',options:[{id:'a',text:'ことにしています'},{id:'b',text:'ことがあります'},{id:'c',text:'ばかりです'},{id:'d',text:'ところです'}],answerId:'a',explanation:{id:'Vる + ことにしています menyatakan kebiasaan yang sengaja diputuskan ("saya membiasakan berjalan 30 menit setiap hari").',en:'Vる + ことにしています expresses a self-decided habit.'}},
  {id:'N4M1-S2-Q08',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N4-M01-CLZ1',blankNumber:2,grammarObjectiveId:'G001',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【2】に入る最もよいものはどれですか。',options:[{id:'a',text:'ようになりました'},{id:'b',text:'はずです'},{id:'c',text:'みたいです'},{id:'d',text:'つもりです'}],answerId:'a',explanation:{id:'Vる + ようになりました menyatakan perubahan keadaan/kemampuan bertahap ("perlahan mulai terasa lebih ringan").',en:'Vる + ようになりました indicates a gradual change in state.'}},
  {id:'N4M1-S2-Q09',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N4-M01-RD1',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'どうして会議[かいぎ]の場所[ばしょ]が変[か]わりましたか。',options:[{id:'a',text:'部屋[へや]がせまいから'},{id:'b',text:'エアコンが故障[こしょう]したから'},{id:'c',text:'時間[じかん]が変[か]わったから'},{id:'d',text:'資料[しりょう]が足[た]りないから'}],answerId:'b',evidenceSentenceIds:['s1','s2'],explanation:{id:'Kalimat 1 menjelaskan AC di Ruang Rapat 1 rusak (エアコンが故障してしまいました).',en:'Sentence 1 explains the AC in Room 1 broke down.'}},
  {id:'N4M1-S2-Q10',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N4-M01-RD1',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'会議[かいぎ]に参加[さんか]する人[ひと]は何[なに]を持[も]っていきますか。',options:[{id:'a',text:'資料[しりょう]とパソコン'},{id:'b',text:'飲[の]み物[もの]'},{id:'c',text:'筆記用具[ひっきようぐ]だけ'},{id:'d',text:'何[なに]もいりません'}],answerId:'c',evidenceSentenceIds:['s3'],explanation:{id:'Materi sudah tersedia di ruangan, jadi peserta cukup membawa alat tulis saja (筆記用具だけお持ちください).',en:'Handouts are ready; bring writing utensils only.'}},
  {id:'N4M1-S2-Q11',sectionIndex:1,kind:'reading',subSkill:'reading-info',readingPassageId:'N4-M01-RD2',mondaiLabel:MONDAI_LABELS.readingInfo,prompt:'第2回の講演会[こうえんかい]に参加[さんか]したい人[ひと]が、必[かなら]ずしなければならないことは何[なに]ですか。',options:[{id:'a',text:'参加費[さんかひ]を払[はら]うこと'},{id:'b',text:'事前[じぜん]に予約[よやく]して、カメラかスマホを持[も]っていくこと'},{id:'c',text:'図書館[としょかん]で本[ほん]を借[か]りること'},{id:'d',text:'午後[ごご]1時[じ]半[はん]に会場[かいじょう]へ行[い]くこと'}],answerId:'b',evidenceSentenceIds:['n1','n2'],explanation:{id:'Acara gratis, wajib reservasi sebelumnya, dan khusus Sesi 2 wajib membawa kamera atau smartphone.',en:'It is free, requires advance reservation, and Session 2 requires a camera or smartphone.'}},
  {id:'N4M1-S2-Q12',sectionIndex:1,kind:'reading',subSkill:'reading-info',readingPassageId:'N4-M01-RD2',mondaiLabel:MONDAI_LABELS.readingInfo,prompt:'5月12日（土）の講演会[こうえんかい]について、正[ただ]しいものはどれですか。',options:[{id:'a',text:'午前[ごぜん]10時[じ]から始[はじ]まる'},{id:'b',text:'定員[ていいん]は25名[めい]である'},{id:'c',text:'午後[ごご]1時[じ]半[はん]から始[はじ]まり、定員[ていいん]は40名[めい]である'},{id:'d',text:'予約[よやく]なしで参加[さんか]できる'}],answerId:'c',evidenceSentenceIds:['r1'],explanation:{id:'Baris 1 tabel: 5月12日（土）13:30〜15:00, kapasitas 40 orang.',en:'Row 1: Sat May 12 13:30–15:00, capacity 40 seats.'}},

  // ===== SECTION 3: CHOUKAI (4 questions, 1 per official Mondai) =====
  {
   id:'N4M1-S3-Q01',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'男[おとこ]の人[ひと]はこのあと、まず何[なに]をしますか。',
   options:[{id:'a',text:'ホテルに電話[でんわ]する',visualId:'trip-call-hotel'},{id:'b',text:'新幹線[しんかんせん]の切符[きっぷ]を買[か]う',visualId:'trip-shinkansen'},{id:'c',text:'部長[ぶちょう]にメールを送[おく]る',visualId:'trip-email'},{id:'d',text:'資料[しりょう]を印刷[いんさつ]する',visualId:'trip-print'}],
   answerId:'a',evidenceTurnIds:['t3','t4'],
   explanation:{id:'Wanita mengatakan tiket Shinkansen sudah dipesannya, tetapi hotel belum diubah tanggalnya, jadi ia meminta pria menelepon hotel dulu (まずホテルに電話してもらえる？).',en:'The woman says she already booked the Shinkansen tickets, and asks the man to call the hotel first to change the date.'},
   listening:{
    mondai:'task',glossary:[{term:'出張',reading:'しゅっちょう',meaning:{id:'perjalanan dinas',en:'business trip'}}],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'会社[かいしゃ]で女[おんな]の人[ひと]と男[おとこ]の人[ひと]が出張[しゅっちょう]の準備[じゅんび]について話[はな]しています。男[おとこ]の人[ひと]はこのあと、まず何[なに]をしますか。',translation:{id:'Di kantor, wanita dan pria membahas persiapan perjalanan dinas. Apa yang akan dilakukan pria pertama kali setelah ini?',en:'At the office, a woman and a man discuss business trip preparations. What will the man do first after this?'}},
     {id:'t2',role:'male',section:'dialogue',text:'来週[らいしゅう]の名古屋[なごや]出張[しゅっちょう]ですが、新幹線[しんかんせん]の切符[きっぷ]を予約[よやく]しておきましょうか。',translation:{id:'Untuk dinas ke Nagoya minggu depan, apakah saya pesan tiket Shinkansen sekarang?',en:'For next week’s Nagoya trip, should I reserve the Shinkansen tickets?'}},
     {id:'t3',role:'female',section:'dialogue',text:'切符[きっぷ]はさっき私[わたし]が予約[よやく]しておいたよ。それより、ホテルの日程[にってい]が一日[いちにち]ずれたから、まずホテルに電話[でんわ]して変更[へんこう]してもらえる？資料[しりょう]の印刷[いんさつ]はそのあとでいいわ。',translation:{id:'Tiket sudah kupesan barusan. Yang lebih penting, tanggal hotel bergeser sehari, jadi bisa telepon hotel dulu untuk ubah jadwal? Cetak materi bisa belakangan.',en:'I just booked the tickets. More importantly, our hotel dates shifted by a day, so could you call the hotel first to change them? Printing handouts can wait.'}},
     {id:'t4',role:'male',section:'dialogue',text:'承知[しょうち]しました。すぐホテルに電話[でんわ]します。',translation:{id:'Baik, saya segera menelepon hotel.',en:'Understood. I will call the hotel right away.'}},
     {id:'t5',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]はこのあと、まず何[なに]をしますか。',translation:{id:'Apa yang akan dilakukan pria pertama kali setelah ini?',en:'What will the man do first after this?'}},
    ],
   },
  },
  {
   id:'N4M1-S3-Q02',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'女[おんな]の人[ひと]はどうして新[あたら]しいパソコンを買[か]うことにしましたか。',
   options:[{id:'a',text:'画面[がめん]が割[わ]れたから'},{id:'b',text:'重[おも]くて持[も]ち歩[ある]きにくいから'},{id:'c',text:'古[ふる]くなって動[うご]きがとても遅[おそ]いから'},{id:'d',text:'安[やす]いセールをやっていたから'}],
   answerId:'c',evidenceTurnIds:['t3'],
   explanation:{id:'Wanita bilang laptopnya belum rusak total dan layarnya baik-baik saja, tetapi sudah 6 tahun dipakai sehingga kerjanya sangat lambat (動きがすごく遅くなってしまって).',en:'She says the screen is fine, but after 6 years it has become extremely slow.'},
   listening:{
    mondai:'point',glossary:[{term:'画面',reading:'がめん',meaning:{id:'layar',en:'screen'}}],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'カフェで男[おとこ]の人[ひと]と女[おんな]の人[ひと]が話[はな]しています。女[おんな]の人[ひと]はどうして新[あたら]しいパソコンを買[か]うことにしましたか。',translation:{id:'Di kafe, pria dan wanita sedang mengobrol. Mengapa wanita memutuskan membeli laptop baru?',en:'At a cafe, a man and a woman are talking. Why did the woman decide to buy a new computer?'}},
     {id:'t2',role:'male',section:'dialogue',text:'パソコンを買い替[か]えるんだって？落[お]として画面[がめん]でも割[わ]っちゃったの？',translation:{id:'Katanya mau ganti laptop? Jatuh sampai layarnya retak ya?',en:'I heard you are replacing your laptop? Did you drop it and crack the screen?'}},
     {id:'t3',role:'female',section:'dialogue',text:'ううん、画面[がめん]は大丈夫[だいじょうぶ]なんだけど、もう六年[ろくねん]も使[つか]っていて、最近[さいきん]動[うご]きがすごく遅[おそ]くなってしまって。仕事[しごと]が進[すす]まないのよ。',translation:{id:'Enggak, layarnya baik-baik saja, cuma sudah kupakai 6 tahun dan belakangan jadi lambat banget. Kerjaanku jadi terhambat.',en:'No, the screen is fine, but I have used it for 6 years and lately it got super slow. I cannot get work done.'}},
     {id:'t4',role:'narrator',section:'question',text:'女[おんな]の人[ひと]はどうして新[あたら]しいパソコンを買[か]うことにしましたか。',translation:{id:'Mengapa wanita memutuskan membeli laptop baru?',en:'Why did the woman decide to buy a new computer?'}},
    ],
   },
  },
  {
   id:'N4M1-S3-Q03',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。すみません、エアコンの温度[おんど]を上[あ]げていただけませんか。'},
    {id:'b',text:'２。すみません、エアコンの温度[おんど]を下[さ]げてあげます。'},
    {id:'c',text:'３。すみません、エアコンを消[け]してもかまいません。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Ruangan terasa terlalu dingin dan kamu ingin meminta petugas menaikkan suhu AC secara sopan → 温度を上げていただけませんか.',en:'To politely ask staff to raise the AC temperature because it is too cold, say 温度を上げていただけませんか.'},
   listening:{
    mondai:'utterance',audioOnlyOptions:true,
    situationCard:{place:'レストラン',speakerRole:'客[きゃく]',listenerRole:'店員[てんいん]',description:'店内[てんない]のエアコンが寒[さむ]すぎます。少[すこ]し暖[あたた]かくしてほしいです。',descriptionTranslation:{id:'AC di dalam restoran terlalu dingin. Kamu ingin meminta suhunya dinaikkan sedikit.',en:'The AC inside the restaurant is too cold. You want to ask them to make it a bit warmer.'},illustration:'restaurant-cold'},
    glossary:[{term:'温度',reading:'おんど',meaning:{id:'suhu / temperatur',en:'temperature'}}],
    turns:[
     {id:'t1',role:'narrator',section:'intro',text:'レストランのエアコンが寒[さむ]すぎます。少[すこ]し暖[あたた]かくしてほしいです。店員[てんいん]に何[なん]と言[い]いますか。',translation:{id:'AC restoran terlalu dingin dan kamu ingin agak dihangatkan. Apa yang kamu katakan kepada pelayan?',en:'The restaurant AC is too cold and you want it slightly warmer. What do you say to the server?'}},
     {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。すみません、エアコンの温度[おんど]を上[あ]げていただけませんか。',translation:{id:'1. Maaf, bisakah suhu AC-nya dinaikkan sedikit?',en:'1. Excuse me, could you raise the AC temperature?'}},
     {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。すみません、エアコンの温度[おんど]を下[さ]げてあげます。',translation:{id:'2. Maaf, saya akan menurunkan suhu AC untuk Anda.',en:'2. Excuse me, I will lower the AC temperature for you.'}},
     {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。すみません、エアコンを消[け]してもかまいません。',translation:{id:'3. Maaf, tidak apa-apa jika saya matikan AC-nya.',en:'3. Excuse me, I do not mind turning off the AC.'}},
    ],
   },
  },
  {
   id:'N4M1-S3-Q04',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[
    {id:'a',text:'１。うん、もう済[す]ませたよ。心配[しんぱい]しないで。'},
    {id:'b',text:'２。ええ、すごくおいしかったよ。'},
    {id:'c',text:'３。じゃあ、今度[こんど]誘[さそ]ってね。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Lawan bicara menanyakan apakah formulir lamaran sudah dikirim (もう出した？) → jawaban tepat adalah うん、もう済ませたよ (Ya, sudah beres kok).',en:'The speaker asks if you already submitted the form (もう出した？) → うん、もう済ませたよ (Yes, already done).'},
   listening:{
    mondai:'response',audioOnlyOptions:true,glossary:[{term:'済ませる',reading:'すませる',meaning:{id:'menyelesaikan / membereskan',en:'to finish / get done'}}],
    turns:[
     {id:'t1',role:'female',section:'dialogue',text:'ね、来週[らいしゅう]のゼミの発表[はっぴょう]資料[しりょう]、先生[せんせい]にもう送[おく]った？',translation:{id:'Eh, bahan presentasi seminar minggu depan sudah kamu kirim ke dosen?',en:'Hey, did you already send the presentation slides for next week’s seminar to the professor?'}},
     {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。うん、もう済[す]ませたよ。心配[しんぱい]しないで。',translation:{id:'1. Ya, sudah kuberessin kok. Jangan khawatir.',en:'1. Yeah, I already took care of it. Don’t worry.'}},
     {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。ええ、すごくおいしかったよ。',translation:{id:'2. Ya, enak banget.',en:'2. Yes, it was super delicious.'}},
     {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。じゃあ、今度[こんど]誘[さそ]ってね。',translation:{id:'3. Kalau begitu lain kali ajak aku ya.',en:'3. Then invite me next time.'}},
    ],
   },
  },
 ],
};
