import {MONDAI_LABELS,makeSections} from '../shared.mjs';

export default {
 id:'N4-MINI-02',
 format:'mini',
 title:{id:'Simulasi Ringkas JLPT N4 · Paket 02',en:'JLPT N4 Mini Mock Exam · Pack 02'},
 subtitle:{id:'Gladi bersih 3 seksi lengkap 用法 (35 menit · 30 soal · 11+11+8)',en:'Compact 3-section rehearsal with 用法 (35 min · 30 questions · 11+11+8)'},
 summary:{
  id:'Paket simulasi ringkas N4 kedua yang telah menyertakan seluruh 5 Mondai 文字・語彙 resmi N4 (termasuk 用法 / Word Usage & 言い換え類義 kalimat utuh), 文法・読解, serta 8 soal 聴解 audio offline.',
  en:'Second compact N4 mock exam covering all 5 official Vocabulary/Kanji Mondai (including 用法 Word Usage and full-sentence paraphrases), Grammar/Reading, and 8 listening questions with offline audio.',
 },
 sections:makeSections({mojiSec:9*60,bunpouSec:16*60,choukaiSec:10*60}),
 clozePassages:[
  {
   id:'N4-M02-CLZ1',
   title:'エッセイ：早起[はやお]きの習慣[しゅうかん]',
   intro:'次の文章を読んで、【1】と【2】に入る最もよいものを選んでください。',
   paragraphs:[
    '以前[いぜん]の私[わたし]は朝[あさ]が弱[よわ]く、いつも家[いえ]を出[で]る直前[ちょくぜん]まで寝[ね]ていました。しかし、三か月前[さんかげつまえ]から一時間[いちじかん]早[はや]く起[お]きる【1】にしました。',
    '最初[さいしょ]は眠[ねむ]くて大変[たいへん]でしたが、慣[な]れてくると朝[あさ]の静[しず]かな時間[じかん]に勉強[べんきょう]できるようになり、本当[ほんとう]に始[はじ]めて【2】と思[おも]っています。',
   ],
   fullTranslation:{
    id:'Dahulu saya lemah di pagi hari dan selalu tidur sampai sesaat sebelum berangkat. Namun, sejak tiga bulan lalu saya memutuskan untuk bangun satu jam lebih awal. Awalnya mengantuk dan berat, tetapi setelah terbiasa saya bisa belajar di waktu pagi yang tenang, dan saya benar-benar senang sudah memulainya.',
    en:'Previously I was bad at mornings and slept until right before leaving home. Three months ago, however, I decided to wake up an hour earlier. At first it was sleepy and tough, but once used to it I could study in the quiet morning hours, and I am truly glad I started.',
   },
  },
 ],
 readingPassages:[
  {
   id:'N4-M02-RD1',
   kind:'short',
   title:'メール：会議[かいぎ]の日程[にってい]変更[へんこう]について',
   documentLabel:'ビジネスメール',
   header:{to:'山本[やまもと]様[さま]',from:'山田[やまだ]',subject:'木曜日[もくようび]の打ち合[うちあ]わせについて'},
   blocks:[
    {
     type:'paragraph',
     sentences:[
      {id:'s1',ja:'いつもお世話[せわ]になっております。さくら商事[しょうじ]の山田[やまだ]でございます。',translation:{id:'Terima kasih atas kerja samanya selama ini. Saya Yamada dari Sakura Trading.',en:'Thank you for your continued support. This is Yamada from Sakura Trading.'}},
      {id:'s2',ja:'木曜日[もくようび]の午後[ごご]二時[にじ]から予定[よてい]しておりました打ち合[うちあ]わせですが、急[きゅう]な出張[しゅっちょう]が入[はい]ってしまったため、金曜日[きんようび]の午前[ごぜん]十時[じゅうじ]に変更[へんこう]していただけないでしょうか。',translation:{id:'Mengenai rapat yang dijadwalkan Kamis pukul 14:00, karena ada perjalanan dinas mendadak, maukah Anda mengubahnya ke Jumat pukul 10:00?',en:'Regarding our meeting scheduled for Thursday at 2:00 PM, an urgent business trip came up; could we possibly move it to Friday at 10:00 AM?'}},
      {id:'s3',ja:'ご都合[つごう]が悪[わる]い場合[ばあい]は、来週[らいしゅう]の月曜日[げつようび]でも構[かま]いません。お返事[へんじ]をお待[ま]ちしております。',translation:{id:'Jika jadwal tersebut kurang sesuai, Senin minggu depan pun tidak masalah. Saya menunggu balasan Anda.',en:'If that is inconvenient, next Monday works as well. I look forward to your reply.'}},
     ],
    },
   ],
   glossary:[
    {term:'出張',reading:'しゅっちょう',meaning:{id:'perjalanan dinas',en:'business trip'}},
    {term:'都合',reading:'つごう',meaning:{id:'kelonggaran jadwal / keadaan',en:'convenience / schedule'}},
   ],
   fullTranslation:{
    id:'Kepada Pak Yamamoto (dari Yamada, Sakura Trading): Mengenai rapat yang dijadwalkan Kamis pukul 14:00, karena ada perjalanan dinas mendadak, bisakah diubah ke Jumat pukul 10:00? Jika kurang sesuai, Senin minggu depan pun tidak masalah.',
    en:'To Mr. Yamamoto (from Yamada, Sakura Trading): Because of a sudden business trip, could we move Thursday’s 2:00 PM meeting to Friday at 10:00 AM? If inconvenient, next Monday is also fine.',
   },
  },
  {
   id:'N4-M02-RD2',
   kind:'info',
   title:'市民[しみん]料理[りょうり]教室[きょうしつ] 申込[もうしこみ]案内[あんない]',
   documentLabel:'ご案内',
   blocks:[
    {
     type:'table',
     caption:'コース一覧[いちらん]',
     headers:['コース','日程[にってい]','定員[ていいん]','参加費[さんかひ]'],
     rows:[
      {id:'r1',cells:['和食[わしょく]コース','毎月[まいつき]第[だい]2土曜[どよう]','12名[めい]','2,500円[えん]'],translation:{id:'Kursus Masakan Jepang: Sabtu ke-2 tiap bulan, kuota 12 orang, 2.500 yen',en:'Japanese Cuisine: 2nd Sat monthly, cap 12, 2,500 yen'}},
      {id:'r2',cells:['パン作[づく]りコース','毎月[まいつき]第[だい]4日曜[にちよう]','10名[めい]','3,000円[えん]'],translation:{id:'Kursus Membuat Roti: Minggu ke-4 tiap bulan, kuota 10 orang, 3.000 yen',en:'Bread Making: 4th Sun monthly, cap 10, 3,000 yen'}},
     ],
    },
    {
     type:'notice-box',
     heading:'キャンセルと持[も]ち物[もの]',
     sentences:[
      {id:'n1',ja:'開催日[かいさいび]の三日前[みっかまえ]までに連絡[れんらく]すれば、参加費[さんかひ]は全額[ぜんがく]返金[へんきん]されます。',translation:{id:'Jika menghubungi paling lambat 3 hari sebelum acara, biaya dikembalikan penuh.',en:'Full refund if you notify us at least 3 days before the class.'}},
      {id:'n2',ja:'二日前[ふつかまえ]以降[いこう]のキャンセルは、材料[ざいりょう]を準備[じゅんび]しているため返金[へんきん]できません。エプロンをご持参[じさん]ください。',translation:{id:'Pembatalan 2 hari sebelum atau sesudahnya tidak dapat dikembalikan karena bahan sudah disiapkan. Harap bawa celemek.',en:'No refunds within 2 days as ingredients are purchased. Please bring an apron.'}},
     ],
    },
   ],
   glossary:[{term:'全額返金',reading:'ぜんがくへんきん',meaning:{id:'pengembalian dana penuh',en:'full refund'}}],
   fullTranslation:{
    id:'Panduan Pendaftaran Kursus Memasak Warga: Masakan Jepang (Sabtu ke-2, 12 orang, 2.500 yen), Membuat Roti (Minggu ke-4, 10 orang, 3.000 yen). Batal minimal 3 hari sebelumnya uang kembali 100%; mulai 2 hari sebelumnya tidak bisa refund. Bawa celemek sendiri.',
    en:'Civic Cooking Class Guide: Japanese Cuisine (2nd Sat, 12 spots, 2,500 yen), Bread Making (4th Sun, 10 spots, 3,000 yen). Full refund if canceled 3+ days ahead; no refunds within 2 days. Bring an apron.',
   },
  },
 ],
 questions:[
  // ===== SECTION 1: MOJI/GOI (11 Q: 3 + 2 + 2 + 2 + 2 word-usage) =====
  {id:'N4M2-S1-Q01',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'会議の資料を準備しておきました。',underlinedTarget:'準備',options:[{id:'a',text:'じゅんび'},{id:'b',text:'しゅんび'},{id:'c',text:'じゅんぴ'},{id:'d',text:'じゅび'}],answerId:'a',explanation:{id:'「準備」 (persiapan) dibaca じゅんび.',en:'準備 (preparation) is read じゅんび.'}},
  {id:'N4M2-S1-Q02',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'この説明書をよく読んでから使ってください。',underlinedTarget:'説明',options:[{id:'a',text:'せつめい'},{id:'b',text:'せつみょう'},{id:'c',text:'ぜつめい'},{id:'d',text:'せめい'}],answerId:'a',explanation:{id:'「説明」 (penjelasan) dibaca せつめい.',en:'説明 (explanation) is read せつめい.'}},
  {id:'N4M2-S1-Q03',sectionIndex:0,kind:'mcq',subSkill:'kanji-reading',noFurigana:true,mondaiLabel:MONDAI_LABELS.kanjiReading,prompt:'駅から工場までバスで二十分かかります。',underlinedTarget:'工場',options:[{id:'a',text:'こうば'},{id:'b',text:'こうじょう'},{id:'c',text:'くうじょう'},{id:'d',text:'ごうじょう'}],answerId:'b',explanation:{id:'「工場」 (pabrik) dibaca こうじょう.',en:'工場 (factory) is read こうじょう.'}},

  {id:'N4M2-S1-Q04',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'れきしの本を読むのが好きです。',underlinedTarget:'れきし',options:[{id:'a',text:'歴史'},{id:'b',text:'歴使'},{id:'c',text:'暦史'},{id:'d',text:'列史'}],answerId:'a',explanation:{id:'れきし (sejarah) ditulis 歴史.',en:'れきし (history) is written 歴史.'}},
  {id:'N4M2-S1-Q05',sectionIndex:0,kind:'mcq',subSkill:'orthography',noFurigana:true,mondaiLabel:MONDAI_LABELS.orthography,prompt:'あしたまでにへんじをください。',underlinedTarget:'へんじ',options:[{id:'a',text:'返事'},{id:'b',text:'返時'},{id:'c',text:'変事'},{id:'d',text:'辺事'}],answerId:'a',explanation:{id:'へんじ (balasan/jawaban) ditulis 返事.',en:'へんじ (reply) is written 返事.'}},

  {id:'N4M2-S1-Q06',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'大切な約束を（　　）忘れないようにメモしました。',options:[{id:'a',text:'うっかり'},{id:'b',text:'しっかり'},{id:'c',text:'ゆっくり'},{id:'d',text:'はっきり'}],answerId:'a',explanation:{id:'うっかり berarti "tanpa sengaja/lengah" (sering berpasangan dengan 忘れる).',en:'うっかり (“carelessly/inadvertently”) naturally pairs with 忘れる.'}},
  {id:'N4M2-S1-Q07',sectionIndex:0,kind:'mcq',subSkill:'context-vocab',mondaiLabel:MONDAI_LABELS.contextVocab,prompt:'この道は夜になると暗いので、（　　）ですよ。',options:[{id:'a',text:'安全'},{id:'b',text:'危険'},{id:'c',text:'安心'},{id:'d',text:'丁寧'}],answerId:'b',explanation:{id:'Jalan yang gelap di malam hari itu 危険 (berbahaya).',en:'A dark street at night is 危険 (dangerous).'}},

  {id:'N4M2-S1-Q08',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'急[きゅう]に雨[あめ]が降[ふ]り出[だ]しました。',underlinedTarget:'急[きゅう]に',options:[
   {id:'a',text:'さっきからずっと雨[あめ]が降[ふ]っています。'},
   {id:'b',text:'思[おも]いがけずすぐ雨[あめ]が降[ふ]り始[はじ]めました。'},
   {id:'c',text:'少[すこ]しずつ雨[あめ]がやみました。'},
   {id:'d',text:'弱[よわ]い雨[あめ]が一日中[いちにちじゅう]降[ふ]りました。'},
  ],answerId:'b',explanation:{id:'急に降り出す berarti mendadak/tiba-tiba mulai turun hujan.',en:'急に降り出す means rain suddenly began falling unexpectedly.'}},
  {id:'N4M2-S1-Q09',sectionIndex:0,kind:'mcq',subSkill:'paraphrase',mondaiLabel:MONDAI_LABELS.paraphrase,prompt:'この荷物[にもつ]はこわれやすいので気[き]をつけてください。',underlinedTarget:'こわれやすい',options:[
   {id:'a',text:'この荷物[にもつ]はすぐこわれてしまうかもしれません。'},
   {id:'b',text:'この荷物[にもつ]はとても丈夫[じょうぶ]です。'},
   {id:'c',text:'この荷物[にもつ]は重[おも]くて持[も]てません。'},
   {id:'d',text:'この荷物[にもつ]はもう古[ふる]くて使[つか]えません。'},
  ],answerId:'a',explanation:{id:'こわれやすい (mudah pecah/rusak) paling dekat maknanya dengan すぐこわれてしまうかもしれません.',en:'こわれやすい (fragile/easily broken) matches “might easily break.”'}},

  {id:'N4M2-S1-Q10',sectionIndex:0,kind:'mcq',subSkill:'word-usage',mondaiLabel:MONDAI_LABELS.wordUsage,prompt:'つぎの言葉[ことば]の使[つか]い方[かた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。',underlinedTarget:'片[かた]づける',options:[
   {id:'a',text:'食事[しょくじ]が終[お]わったので、テーブルの上[うえ]のお皿[さら]を片[かた]づけました。'},
   {id:'b',text:'朝[あさ]起[お]きたら、冷[つめ]たい水[みず]で顔[かお]を片[かた]づけました。'},
   {id:'c',text:'友達[ともだち]に誕生日[たんじょうび]のプレゼントを片[かた]づけました。'},
   {id:'d',text:'図書館[としょかん]で面白[おもしろ]い小説[しょうせつ]を片[かた]づけました。'},
  ],answerId:'a',explanation:{id:'片づける berarti membereskan/merapikan barang atau piring setelah makan (テーブルの上のお皿を片づけました).',en:'片づける means to tidy up or clear away (clearing dishes off the table).'}},
  {id:'N4M2-S1-Q11',sectionIndex:0,kind:'mcq',subSkill:'word-usage',mondaiLabel:MONDAI_LABELS.wordUsage,prompt:'つぎの言葉[ことば]の使[つか]い方[かた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。',underlinedTarget:'せっかく',options:[
   {id:'a',text:'せっかく作[つく]ったケーキを落[お]としてしまって残念[ざんねん]だ。'},
   {id:'b',text:'毎日[まいにち]せっかく七時[しちじ]に学校[がっこう]へ行[い]きます。'},
   {id:'c',text:'このりんごはせっかく甘[あま]くておいしいです。'},
   {id:'d',text:'あしたはせっかく雨[あめ]が降[ふ]るでしょう。'},
  ],answerId:'a',explanation:{id:'せっかく dipakai untuk sesuatu yang telah diusahakan dengan susah payah (sering diikuti rasa sayang/kecewa atau dorongan memanfaatkannya).',en:'せっかく highlights something done with effort, often followed by regret when wasted.'}},

  // ===== SECTION 2: BUNPOU & DOKKAI (11 Q: 4 + 2 + 2 + 2 + 1) =====
  {id:'N4M2-S2-Q01',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G114',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'きのう、満員[まんいん]電車[でんしゃ]で隣[となり]の人[ひと]に足[あし]を（　　）。',options:[{id:'a',text:'ふみました'},{id:'b',text:'ふまれました'},{id:'c',text:'ふませました'},{id:'d',text:'ふめました'}],answerId:'b',explanation:{id:'Bentuk pasif merugikan: 隣の人に足をふまれました ("Kaki saya terinjak orang sebelah").',en:'Adversative passive: 足をふまれました (“had my foot stepped on”).'}},
  {id:'N4M2-S2-Q02',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G099',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'旅行[りょこう]の前[まえ]に、ホテルを予約[よやく]して（　　）つもりです。',options:[{id:'a',text:'ある'},{id:'b',text:'みる'},{id:'c',text:'おく'},{id:'d',text:'しまう'}],answerId:'c',explanation:{id:'Vておく menyatakan tindakan persiapan sebelumnya ("berniat memesan hotel terlebih dulu").',en:'Vておく expresses advance preparation.'}},
  {id:'N4M2-S2-Q03',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G134',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'田中[たなか]さんは毎日[まいにち]練習[れんしゅう]していたから、きっと合格[ごうかく]する（　　）だ。',options:[{id:'a',text:'はず'},{id:'b',text:'ため'},{id:'c',text:'まま'},{id:'d',text:'ばかり'}],answerId:'a',explanation:{id:'〜はずだ menyatakan keyakinan logis berdasarkan alasan kuat (pasti lulus karena berlatih setiap hari).',en:'〜はずだ expresses logical expectation based on strong grounds.'}},
  {id:'N4M2-S2-Q04',sectionIndex:1,kind:'mcq',subSkill:'grammar-mcq',grammarObjectiveId:'G131',mondaiLabel:MONDAI_LABELS.grammarMcq,prompt:'ただいま係[かかり]の者[もの]が会議室[かいぎしつ]までお（　　）します。',options:[{id:'a',text:'連[つ]れ'},{id:'b',text:'案内[あんない]'},{id:'c',text:'見[み]'},{id:'d',text:'行[い]き'}],answerId:'a',explanation:{id:'Pola kenjōgo お + Vます-stem + する: お連れします (memandu/mengantar tamu dengan merendah). 案内 memakai ご案内します.',en:'Humble お＋stem＋する takes お連れします (案内 takes ご案内します).'}},

  {id:'N4M2-S2-Q05',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G109',mondaiLabel:MONDAI_LABELS.starOrder,prompt:'★に入るものはどれですか。',starOrder:{before:'あしたの 会議[かいぎ]に',after:'わかりません。',starSlot:2},options:[{id:'a',text:'社長[しゃちょう]が'},{id:'b',text:'出席[しゅっせき]する'},{id:'c',text:'かどうか'},{id:'d',text:'まだ'}],answerId:'c',correctOrder:['a','b','c','d'],explanation:{id:'Urutan: 社長が(a) 出席する(b) かどうか(c★) まだ(d) わかりません ("Belum tahu apakah direktur akan hadir").',en:'Order: 社長が(a) 出席する(b) かどうか(c★) まだ(d) わかりません.'}},
  {id:'N4M2-S2-Q06',sectionIndex:1,kind:'star-order',subSkill:'star-order',grammarObjectiveId:'G088',mondaiLabel:MONDAI_LABELS.starOrder,prompt:'★に入るものはどれですか。',starOrder:{before:'この お店[みせ]は',after:'とても きれいです。',starSlot:1},options:[{id:'a',text:'先月[せんげつ]'},{id:'b',text:'オープンした'},{id:'c',text:'ばかり'},{id:'d',text:'なので'}],answerId:'b',correctOrder:['a','b','c','d'],explanation:{id:'Urutan: 先月(a) オープンした(b★) ばかり(c) なので(d) とてもきれいです ("Karena baru saja buka bulan lalu, sangat bersih").',en:'Order: 先月(a) オープンした(b★) ばかり(c) なので(d) とてもきれいです.'}},

  {id:'N4M2-S2-Q07',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N4-M02-CLZ1',blankNumber:1,grammarObjectiveId:'G050',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【1】に入る最もよいものはどれですか。',options:[{id:'a',text:'こと'},{id:'b',text:'もの'},{id:'c',text:'ところ'},{id:'d',text:'はず'}],answerId:'a',explanation:{id:'Vることにしました menyatakan keputusan pribadi ("memutuskan untuk bangun 1 jam lebih awal").',en:'Vることにしました expresses a personal decision.'}},
  {id:'N4M2-S2-Q08',sectionIndex:1,kind:'cloze',subSkill:'cloze',clozePassageId:'N4-M02-CLZ1',blankNumber:2,grammarObjectiveId:'G090',mondaiLabel:MONDAI_LABELS.cloze,prompt:'【2】に入る最もよいものはどれですか。',options:[{id:'a',text:'よかった'},{id:'b',text:'ほしかった'},{id:'c',text:'みたかった'},{id:'d',text:'ちがった'}],answerId:'a',explanation:{id:'Vてよかった menyatakan rasa syukur/senang telah melakukan sesuatu ("benar-benar senang sudah memulainya").',en:'Vてよかった expresses being glad to have done something.'}},

  {id:'N4M2-S2-Q09',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N4-M02-RD1',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'山田[やまだ]さんは、どうして打ち合[うちあ]わせの日[ひ]を変[か]えたいと言[い]っていますか。',options:[{id:'a',text:'体調[たいちょう]が悪[わる]くなったから'},{id:'b',text:'急[きゅう]な出張[しゅっちょう]が入[はい]ったから'},{id:'c',text:'資料[しりょう]が間[ま]に合[あ]わないから'},{id:'d',text:'山本[やまもと]さんが休[やす]みだから'}],answerId:'b',evidenceSentenceIds:['s2'],explanation:{id:'Email menyebut alasan perubahan jadwal adalah perjalanan dinas mendadak (急な出張が入ってしまったため).',en:'The email explains an urgent business trip came up.'}},
  {id:'N4M2-S2-Q10',sectionIndex:1,kind:'reading',subSkill:'reading-short',readingPassageId:'N4-M02-RD1',mondaiLabel:MONDAI_LABELS.readingShort,prompt:'山田[やまだ]さんが最初[さいしょ]に希望[きぼう]している新[あたら]しい日時[にちじ]はいつですか。',options:[{id:'a',text:'木曜日[もくようび]の午後[ごご]二時[にじ]'},{id:'b',text:'金曜日[きんようび]の午前[ごぜん]十時[じゅうじ]'},{id:'c',text:'金曜日[きんようび]の午後[ごご]二時[にじ]'},{id:'d',text:'月曜日[げつようび]の午後[ごご]十時[じゅうじ]'}],answerId:'b',evidenceSentenceIds:['s2'],explanation:{id:'Yamada mengusulkan memindahkan rapat ke Jumat pukul 10:00 pagi (金曜日の午前十時に変更していただけないでしょうか).',en:'Yamada first requests Friday at 10:00 AM.'}},
  {id:'N4M2-S2-Q11',sectionIndex:1,kind:'reading',subSkill:'reading-info',readingPassageId:'N4-M02-RD2',mondaiLabel:MONDAI_LABELS.readingInfo,prompt:'パン作[づく]りコースを申し込[もうしこ]んだ人[ひと]が、開催日[かいさいび]の前日[ぜんじつ]にキャンセルすると、参加費[さんかひ]はどうなりますか。',options:[{id:'a',text:'全額[ぜんがく]返金[へんきん]される'},{id:'b',text:'半分[はんぶん]だけ返金[へんきん]される'},{id:'c',text:'返金[へんきん]されない'},{id:'d',text:'来月[らいげつ]のコースに自動[じどう]で変更[へんこう]される'}],answerId:'c',evidenceSentenceIds:['n2'],explanation:{id:'Pembatalan mulai 2 hari sebelumnya (termasuk H-1 / 前日) tidak mendapat pengembalian dana karena bahan sudah disiapkan.',en:'Cancelations within 2 days (including the day before) are non-refundable.'}},

  // ===== SECTION 3: CHOUKAI (8 Q: 2 per Mondai) =====
  {
   id:'N4M2-S3-Q01',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'男[おとこ]の社員[しゃいん]はこのあと、どの順番[じゅんばん]で準備[じゅんび]をしますか。',
   options:[
    {id:'a',text:'資料[しりょう]のコピー → プロジェクター',visualId:'prep-copy-proj'},
    {id:'b',text:'プロジェクター → 資料[しりょう]のコピー',visualId:'prep-proj-copy'},
    {id:'c',text:'資料[しりょう]のコピー → お茶[ちゃ]',visualId:'prep-copy-water'},
    {id:'d',text:'お茶[ちゃ] → プロジェクター',visualId:'prep-water-proj'},
   ],
   answerId:'b',evidenceTurnIds:['t3'],
   explanation:{id:'Senior meminta menyambungkan proyektor lebih dulu karena klien sudah hampir datang, baru mencetak dokumen.',en:'The senior asks him to set up the projector first before printing the handouts.'},
   listening:{mondai:'task',glossary:[{term:'接続',reading:'せつぞく',meaning:{id:'menyambungkan',en:'connection'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'会社[かいしゃ]で女[おんな]の先輩[せんぱい]と男[おとこ]の社員[しゃいん]が会議[かいぎ]の準備[じゅんび]を話[はな]しています。男[おとこ]の社員[しゃいん]はどの順番[じゅんばん]で準備[じゅんび]をしますか。',translation:{id:'Di kantor senior dan karyawan membicarakan persiapan rapat. Dengan urutan manakah karyawan menyiapkannya?',en:'At work a senior and staffer discuss meeting prep. In what order will he prepare?'}},
    {id:'t2',role:'male',section:'dialogue',text:'資料[しりょう]をコピーしてからプロジェクターをつなぎましょうか。',translation:{id:'Apakah saya fotokopi dokumen dulu baru pasang proyektor?',en:'Should I copy the handouts before connecting the projector?'}},
    {id:'t3',role:'female',section:'dialogue',text:'資料[しりょう]は部長[ぶちょう]が今[いま]直[なお]しているから、先[さき]にプロジェクターをつないでおいて。それが終[お]わったらコピーをお願[ねが]い。',translation:{id:'Dokumennya sedang direvisi kepala bagian, jadi pasang proyektor dulu. Setelah itu baru fotokopi ya.',en:'The manager is still editing the handouts, so connect the projector first, then copy them.'}},
    {id:'t4',role:'narrator',section:'question',text:'男[おとこ]の社員[しゃいん]はどの順番[じゅんばん]で準備[じゅんび]をしますか。',translation:{id:'Dengan urutan manakah karyawan menyiapkannya?',en:'In what order will he prepare?'}},
   ]},
  },
  {
   id:'N4M2-S3-Q02',sectionIndex:2,kind:'listening',subSkill:'listening-task',mondaiLabel:MONDAI_LABELS.listeningTask,
   prompt:'女[おんな]の人[ひと]は荷物[にもつ]をいつ、どの方法[ほうほう]で送[おく]りますか。',
   options:[
    {id:'a',text:'木曜日[もくようび]・クール便[びん]',visualId:'ship-thu-cool'},
    {id:'b',text:'木曜日[もくようび]・普通便[ふつうびん]',visualId:'ship-thu-std'},
    {id:'c',text:'金曜日[きんようび]・クール便[びん]',visualId:'ship-fri-cool'},
    {id:'d',text:'金曜日[きんようび]・普通便[ふつうびん]',visualId:'ship-fri-std'},
   ],
   answerId:'c',evidenceTurnIds:['t3'],
   explanation:{id:'Isinya buah segar sehingga perlu pengiriman berpendingin (クール便), dan cukup dikirim Jumat karena besoknya Sabtu langsung sampai.',en:'Fresh fruit requires chilled delivery, and sending Friday arrives by Saturday.'},
   listening:{mondai:'task',glossary:[{term:'クール便',reading:'クールびん',meaning:{id:'pengiriman berpendingin',en:'chilled delivery'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'お店[みせ]で女[おんな]の人[ひと]と店員[てんいん]が話[はな]しています。女[おんな]の人[ひと]はいつ、どの方法[ほうほう]で送[おく]りますか。',translation:{id:'Di toko wanita dan pegawai berbicara. Kapan dan dengan cara apa ia mengirim paket?',en:'At a shop a woman talks with staff. When and how will she ship the parcel?'}},
    {id:'t2',role:'female',section:'dialogue',text:'このぶどうを土曜日[どようび]に着[つ]くように送[おく]りたいんですが、木曜日[もくようび]に出[だ]したほうがいいですか。',translation:{id:'Saya ingin mengirim anggur ini agar tiba Sabtu, lebih baik dikirim Kamis?',en:'I want these grapes to arrive Saturday—should I send them Thursday?'}},
    {id:'t3',role:'male',section:'dialogue',text:'お隣[となり]の県[けん]なら翌日[よくじつ]に届[とど]きますので、金曜日[きんようび]で大丈夫[だいじょうぶ]ですよ。ただ、果物[くだもの]ですのでクール便[びん]でお送[おく]りしますね。',translation:{id:'Kalau ke prefektur sebelah sampai besoknya, jadi hari Jumat cukup. Hanya saja karena buah, kami kirim memakai layanan berpendingin ya.',en:'To the neighboring prefecture it arrives next day, so Friday is fine. Since it’s fruit, we’ll use chilled delivery.'}},
    {id:'t4',role:'narrator',section:'question',text:'女[おんな]の人[ひと]はいつ、どの方法[ほうほう]で送[おく]りますか。',translation:{id:'Kapan dan dengan cara apa ia mengirim paket?',en:'When and how will she ship the parcel?'}},
   ]},
  },
  {
   id:'N4M2-S3-Q03',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'男[おとこ]の人[ひと]はどうして新[あたら]しいパソコンを買[か]いませんでしたか。',
   options:[{id:'a',text:'値段[ねだん]が高[たか]すぎたから'},{id:'b',text:'ほしかった色[いろ]が売[う]り切[き]れだったから'},{id:'c',text:'古[ふる]いパソコンが直[なお]ったから'},{id:'d',text:'店[みせ]が休[やす]みだったから'}],
   answerId:'c',evidenceTurnIds:['t3'],
   explanation:{id:'Komputer lamanya ternyata bisa diperbaiki oleh teman kantor sehingga belum jadi membeli yang baru.',en:'A coworker managed to fix his old laptop, so he didn’t buy a new one.'},
   listening:{mondai:'point',glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'会社[かいしゃ]で女[おんな]の人[ひと]と男[おとこ]の人[ひと]が話[はな]しています。男[おとこ]の人[ひと]はどうして新[あたら]しいパソコンを買[か]いませんでしたか。',translation:{id:'Di kantor wanita dan pria berbicara. Mengapa pria tidak jadi membeli komputer baru?',en:'At work a woman and man talk. Why didn’t the man buy a new computer?'}},
    {id:'t2',role:'female',section:'dialogue',text:'週末[しゅうまつ]に新[あたら]しいパソコンを買[か]うって言[い]ってませんでしたか。どうでした？',translation:{id:'Bukankah akhir pekan mau beli komputer baru? Bagaimana?',en:'Didn’t you say you were buying a new laptop this weekend? How did it go?'}},
    {id:'t3',role:'male',section:'dialogue',text:'それが、詳[くわ]しい同僚[どうりょう]に見[み]てもらったら、古[ふる]いパソコンがすぐ直[なお]ってしまったんですよ。だからしばらくこのまま使[つか]うことにしました。',translation:{id:'Ternyata setelah dilihat rekan yang ahli, komputer lama saya langsung beres lagi. Jadi saya putuskan pakai yang ini dulu.',en:'Actually, a tech-savvy coworker looked at it and fixed my old one right away, so I decided to keep using it.'}},
    {id:'t4',role:'narrator',section:'question',text:'男[おとこ]の人[ひと]はどうして新[あたら]しいパソコンを買[か]いませんでしたか。',translation:{id:'Mengapa pria tidak jadi membeli komputer baru?',en:'Why didn’t the man buy a new computer?'}},
   ]},
  },
  {
   id:'N4M2-S3-Q04',sectionIndex:2,kind:'listening',subSkill:'listening-point',mondaiLabel:MONDAI_LABELS.listeningPoint,
   prompt:'美術館[びじゅつかん]のアナウンスによると、何[なに]をしてはいけませんか。',
   options:[{id:'a',text:'メモを書[か]くこと'},{id:'b',text:'フラッシュを使[つか]って写真[しゃしん]を撮[と]ること'},{id:'c',text:'ロビーで水[みず]を飲[の]むこと'},{id:'d',text:'展示室[てんじしつ]に入[はい]ること'}],
   answerId:'b',evidenceTurnIds:['t2'],
   explanation:{id:'Pengumuman membolehkan foto tanpa flash di ruang pameran, tetapi melarang penggunaan flash (フラッシュはご遠慮ください).',en:'Photos without flash are allowed, but flash photography is prohibited.'},
   listening:{mondai:'point',glossary:[{term:'遠慮する',reading:'えんりょする',meaning:{id:'menahan diri / dilarang halus',en:'to refrain from'}}],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'美術館[びじゅつかん]のアナウンスを聞[き]いています。何[なに]をしてはいけませんか。',translation:{id:'Anda mendengar pengumuman museum. Apa yang dilarang?',en:'You hear a museum announcement. What is prohibited?'}},
    {id:'t2',role:'female',section:'dialogue',text:'お客様[きゃくさま]にご案内[あんない]いたします。本日[ほんじつ]の展示室[てんじしつ]では写真[しゃしん]撮影[さつえい]が可能[かのう]ですが、作品[さくひん]を守[まも]るため、フラッシュのご使用[しよう]はご遠慮[えんりょ]ください。',translation:{id:'Pengumuman kepada pengunjung. Di ruang pameran hari ini diperbolehkan memotret, tetapi demi menjaga karya, harap tidak menggunakan lampu kilat (flash).',en:'Attention visitors: photography is permitted in today’s gallery, but to protect the artwork, please refrain from using flash.'}},
    {id:'t3',role:'narrator',section:'question',text:'何[なに]をしてはいけませんか。',translation:{id:'Apa yang dilarang?',en:'What is prohibited?'}},
   ]},
  },
  {
   id:'N4M2-S3-Q05',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。すみません、予約[よやく]の日[ひ]を変[か]えていただけませんか。'},
    {id:'b',text:'２。すみません、今日[きょう]はもう予約[よやく]しました。'},
    {id:'c',text:'３。すみません、病院[びょういん]を休[やす]んでください。'},
   ],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Meminta staf klinik mengganti tanggal janji temu secara sopan: 予約の日を変えていただけませんか.',en:'Politely asking clinic staff to reschedule uses 予約の日を変えていただけませんか.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'クリニックの受付[うけつけ]',speakerRole:'患者[かんじゃ]',listenerRole:'受付[うけつけ]の人[ひと]',description:'急[きゅう]な用事[ようじ]ができて、次[つぎ]の予約[よやく]の日[ひ]を変更[へんこう]してほしいです。',descriptionTranslation:{id:'Ada urusan mendadak sehingga kamu ingin mengubah tanggal reservasi berikutnya.',en:'An urgent errand came up and you want to reschedule your next appointment.'},illustration:'clinic-reschedule'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'急[きゅう]な用事[ようじ]ができたので、病院[びょういん]の予約[よやく]の日[ひ]を変更[へんこう]したいです。受付[うけつけ]の人[ひと]に何[なん]と言[い]いますか。',translation:{id:'Ada urusan mendadak sehingga ingin mengubah jadwal reservasi klinik. Apa yang kamu katakan?',en:'An urgent errand came up and you want to change your clinic appointment. What do you say?'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。すみません、予約[よやく]の日[ひ]を変[か]えていただけませんか。',translation:{id:'1. Permisi, maukah Anda mengubah tanggal reservasi saya?',en:'1. Excuse me, could you change my appointment date?'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。すみません、今日[きょう]はもう予約[よやく]しました。',translation:{id:'2. Permisi, hari ini saya sudah reservasi.',en:'2. Excuse me, I already booked today.'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。すみません、病院[びょういん]を休[やす]んでください。',translation:{id:'3. Permisi, tolong liburkan rumah sakit.',en:'3. Excuse me, please close the hospital.'}},
   ]},
  },
  {
   id:'N4M2-S3-Q06',sectionIndex:2,kind:'listening',subSkill:'listening-utterance',mondaiLabel:MONDAI_LABELS.listeningUtterance,
   prompt:'絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
   options:[
    {id:'a',text:'１。お疲[つか]れさまでした。明日[あした]は来[こ]ないでください。'},
    {id:'b',text:'２。熱[ねつ]があるようなので、今日[きょう]は早[はや]く帰[かえ]らせていただけませんか。'},
    {id:'c',text:'３。熱[ねつ]があるそうですから、課長[かちょう]も帰[かえ]ってください。'},
   ],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Meminta izin pulang lebih awal kepada atasan karena demam memakai kausatif sopan 帰らせていただけませんか.',en:'Politely asking a manager for permission to leave early uses 帰らせていただけませんか.'},
   listening:{mondai:'utterance',audioOnlyOptions:true,situationCard:{place:'会社[かいしゃ]',speakerRole:'社員[しゃいん]',listenerRole:'課長[かちょう]',description:'午後[ごご]から熱[ねつ]が出[で]てつらいので、早退[そうたい]したいと思[おも]っています。',descriptionTranslation:{id:'Sejak siang demam dan merasa tidak enak badan, sehingga ingin pulang lebih awal.',en:'You developed a fever this afternoon and want to leave work early.'},illustration:'office-fever'},glossary:[],turns:[
    {id:'t1',role:'narrator',section:'intro',text:'会社[かいしゃ]で急[きゅう]に熱[ねつ]が出[で]てつらいです。早[はや]く帰[かえ]りたいとき、課長[かちょう]に何[なん]と言[い]いますか。',translation:{id:'Di kantor mendadak demam dan tidak enak badan. Ingin pulang cepat, apa yang dikatakan kepada kepala seksi?',en:'You suddenly get a fever at work and want to go home early. What do you say to your manager?'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。お疲[つか]れさまでした。明日[あした]は来[こ]ないでください。',translation:{id:'1. Terima kasih kerja kerasnya. Besok jangan datang.',en:'1. Good work. Please don’t come tomorrow.'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。熱[ねつ]があるようなので、今日[きょう]は早[はや]く帰[かえ]らせていただけませんか。',translation:{id:'2. Sepertinya saya demam, bolehkah hari ini saya diizinkan pulang lebih awal?',en:'2. I seem to have a fever; might I be permitted to leave early today?'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。熱[ねつ]があるそうですから、課長[かちょう]も帰[かえ]ってください。',translation:{id:'3. Katanya ada demam, jadi Pak Kepala Seksi juga silakan pulang.',en:'3. I hear there’s a fever, so please go home too, Manager.'}},
   ]},
  },
  {
   id:'N4M2-S3-Q07',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。はい、もうすぐいらっしゃいます。'},{id:'b',text:'２。はい、もうすぐ伺[うかが]います。'},{id:'c',text:'３。はい、もうすぐ申[もう]します。'}],
   answerId:'a',evidenceTurnIds:['c1'],
   explanation:{id:'Pertanyaan menanyakan kedatangan Profesor Tanaka (田中先生はもうお見えですか). Untuk menghormati guru, gunakan sonkeigo いらっしゃいます (bukan kenjōgo 伺います).',en:'Respectful いらっしゃいます is required for Professor Tanaka’s arrival (not humble 伺います).'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'female',section:'dialogue',text:'田中[たなか]先生[せんせい]はもうお見[み]えになりましたか。',translation:{id:'Apakah Profesor Tanaka sudah tiba?',en:'Has Professor Tanaka arrived yet?'}},
    {id:'c1',role:'male',section:'choice',choiceOptionId:'a',text:'１。はい、もうすぐいらっしゃいます。',translation:{id:'1. Ya, sebentar lagi beliau tiba.',en:'1. Yes, he will arrive very soon.'}},
    {id:'c2',role:'male',section:'choice',choiceOptionId:'b',text:'２。はい、もうすぐ伺[うかが]います。',translation:{id:'2. Ya, sebentar lagi saya berkunjung (salah arah keigo).',en:'2. Yes, I will visit soon (wrong keigo direction).'}},
    {id:'c3',role:'male',section:'choice',choiceOptionId:'c',text:'３。はい、もうすぐ申[もう]します。',translation:{id:'3. Ya, sebentar lagi saya berkata.',en:'3. Yes, I will say soon.'}},
   ]},
  },
  {
   id:'N4M2-S3-Q08',sectionIndex:2,kind:'listening',subSkill:'listening-response',mondaiLabel:MONDAI_LABELS.listeningResponse,
   prompt:'話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
   options:[{id:'a',text:'１。ええ、きっと降[ふ]らないはずですよ。'},{id:'b',text:'２。そうですね、傘[かさ]を持[も]っていったほうがよさそうですね。'},{id:'c',text:'３。いいえ、きのうはとても晴[は]れていました。'}],
   answerId:'b',evidenceTurnIds:['c2'],
   explanation:{id:'Merespons komentar langit mendung mau hujan (雨が降りそうですね) secara alami dengan saran membawa payung.',en:'Responding naturally to “It looks like it’s going to rain” suggests taking an umbrella.'},
   listening:{mondai:'response',audioOnlyOptions:true,glossary:[],turns:[
    {id:'t1',role:'male',section:'dialogue',text:'空[そら]が暗[くら]くなってきましたね。今[いま]にも雨[あめ]が降[ふ]りそうですね。',translation:{id:'Langit mulai gelap ya. Kelihatannya sebentar lagi hujan.',en:'The sky is getting dark. It looks like it could rain any minute.'}},
    {id:'c1',role:'female',section:'choice',choiceOptionId:'a',text:'１。ええ、きっと降[ふ]らないはずですよ。',translation:{id:'1. Ya, seharusnya pasti tidak hujan (bertentangan dengan ええ).',en:'1. Yes, it shouldn’t rain (contradicts ええ).'}},
    {id:'c2',role:'female',section:'choice',choiceOptionId:'b',text:'２。そうですね、傘[かさ]を持[も]っていったほうがよさそうですね。',translation:{id:'2. Benar juga, kelihatannya sebaiknya kita bawa payung.',en:'2. Indeed, it looks like we’d better bring an umbrella.'}},
    {id:'c3',role:'female',section:'choice',choiceOptionId:'c',text:'３。いいえ、きのうはとても晴[は]れていました。',translation:{id:'3. Tidak, kemarin sangat cerah.',en:'3. No, yesterday was very sunny.'}},
   ]},
  },
 ],
};
