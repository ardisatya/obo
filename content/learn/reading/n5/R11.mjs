export default {
 id:'N5-R11',
 genre:'medium',
 format:'letter',
 unitRange:{from:'U16',to:'U20',label:{id:'Unit 16–20',en:'Units 16–20'}},
 title:{id:'Surat Cerita: Pengalaman Pertama ke Hokkaido',en:'Letter: My First Trip to Hokkaido'},
 subtitle:{id:'Surat kepada teman tentang liburan musim panas, klausa pewatas nomina, dan pengalaman baru.',en:'A letter to a friend recounting a summer trip with relative clauses and first-time experiences.'},
 estimatedMinutes:5,
 documentHeader:{
  badge:'手紙[てがみ]',
  to:'リナさん',
  from:'ケンタ',
  date:'8月[はちがつ]25日[にじゅうごにち]',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {text:'リナさん、お元気[げんき]ですか。'},
    {id:'e1',text:'先週[せんしゅう]、大学[だいがく]の友[とも]だちと三日間[みっかかん]北海道[ほっかいどう]へ旅行[りょこう]に行[い]ってきました。私[わたし]は北海道[ほっかいどう]へ行[い]ったことがなかったので、出発[しゅっぱつ]の前[まえ]からとても楽[たの]しみでした。'},
   ],
   translation:{
    id:'Rina, apa kabar? Minggu lalu saya pergi berwisata selama 3 hari ke Hokkaido bersama teman kuliah. Karena saya belum pernah pergi ke Hokkaido sebelumnya, saya sangat antusias sejak sebelum berangkat.',
    en:'Hi Rina, how are you? Last week I went on a three-day trip to Hokkaido with a college friend. Since I had never been to Hokkaido before, I was really looking forward to it even before leaving.',
   },
  },
  {
   type:'paragraph',
   id:'p2',
   spans:[
    {id:'e2',text:'一日目[いちにちめ]は札幌[さっぽろ]の町[まち]を歩[ある]いたり、有名[ゆうめい]なラーメン屋[や]で晩[ばん]ごはんを食[た]べたりしました。'},
    {id:'e3',text:'二日目[ふつかめ]は電車[でんしゃ]で小樽[おたる]へ行[い]って、古[ふる]いガラスの店[みせ]を見[み]ました。そこで買[か]った青[あお]いコップは今[いま]も毎日[まいにち]使[つか]っています。'},
   ],
   translation:{
    id:'Pada hari pertama, kami berjalan-jalan di kota Sapporo dan makan malam di kedai ramen terkenal. Pada hari kedua, kami naik kereta ke Otaru dan melihat toko kaca tua. Gelas biru yang saya beli di sana masih saya pakai setiap hari hingga sekarang.',
    en:'On day one, we walked around Sapporo and had dinner at a famous ramen shop. On day two, we took the train to Otaru and visited an old glass shop. I still use the blue glass I bought there every day.',
   },
  },
  {
   type:'paragraph',
   id:'p3',
   spans:[
    {id:'e4',text:'一番[いちばん]心[こころ]に残[のこ]ったのは、三日目[みっかめ]に見[み]た広[ひろ]い花畑[はなばたけ]です。'},
    {text:'東京[とうきょう]は八月[はちがつ]にとても暑[あつ]いですが、北海道[ほっかいどう]は風[かぜ]が涼[すず]しくて、本当[ほんとう]に気持[きも]ちがよかったです。'},
    {id:'u1',text:'そのとき撮[と]った写真[しゃしん]'},
    {id:'e5',text:'を同封[どうふう]したので、よかったら見[み]てください。次[つぎ]は冬[ふゆ]の雪[ゆき]祭[まつ]りにも行[い]ってみたいです。'},
   ],
   translation:{
    id:'Hal yang paling berkesan adalah ladang bunga yang luas yang kami lihat pada hari ketiga. Di Tokyo bulan Agustus sangat panas, tetapi di Hokkaido anginnya sejuk dan benar-benar nyaman. Foto yang saya ambil waktu itu saya lampirkan, jadi silakan lihat kalau berkenan. Lain kali saya juga ingin mencoba pergi ke festival salju musim dingin.',
    en:'What left the deepest impression was the wide flower field we saw on day three. Tokyo is very hot in August, but in Hokkaido the breeze was cool and truly pleasant. I enclosed a photo I took then, so please take a look. Next time I would like to visit the winter snow festival too.',
   },
  },
 ],
 glossary:[
  {term:'心に残る',reading:'こころにのこる',meaning:{id:'berkesan mendalam; tak terlupakan',en:'to leave a lasting impression'}},
  {term:'花畑',reading:'はなばたけ',meaning:{id:'ladang bunga',en:'flower field'}},
  {term:'同封する',reading:'どうふうする',meaning:{id:'melampirkan di dalam amplop surat',en:'to enclose (in a letter)'}},
  {term:'雪祭り',reading:'ゆきまつり',meaning:{id:'festival salju',en:'snow festival'}},
 ],
 grammarLinks:[
  {objectiveId:'G122',pattern:'Vたことがあります',note:{id:'Menyatakan pengalaman belum pernah ke Hokkaido (行ったことがなかった).',en:'Expresses past life experience (had never been to Hokkaido).'}},
  {objectiveId:'G110',pattern:'Vた＋N',note:{id:'Klausa pewatas nomina lampau (そこで買った青いコップ / そのとき撮った写真).',en:'Past relative clause modifying a noun (the blue glass bought there / photo taken then).'}},
  {objectiveId:'G117',pattern:'〜が一番〜',note:{id:'Menyatakan kenangan paling berkesan (一番心に残ったのは…).',en:'Superlative highlighting the most memorable part.'}},
  {objectiveId:'G124',pattern:'〜が（逆接）',note:{id:'Mengontraskan suhu panas Tokyo dengan sejuknya Hokkaido.',en:'Contrasts Tokyo’s summer heat with Hokkaido’s cool breeze.'}},
 ],
 questions:[
  {
   id:'N5-R11-Q1',
   skill:'reference',
   prompt:'下線部[かせんぶ]「そのとき撮[と]った写真[しゃしん]」とは、いつどこで撮[と]った写真[しゃしん]ですか。',
   promptTranslation:{id:'Foto yang dimaksud pada bagian bergaris bawah "そのとき撮った写真" diambil kapan dan di mana?',en:'When and where was the underlined "photo taken then" shot?'},
   underlineSpanIds:['u1'],
   options:[
    {id:'a',text:'一日目[いちにちめ]に札幌[さっぽろ]のラーメン屋[や]で撮[と]った写真[しゃしん]'},
    {id:'b',text:'二日目[ふつかめ]に小樽[おたる]のガラスの店[みせ]で撮[と]った写真[しゃしん]'},
    {id:'c',text:'三日目[みっかめ]に北海道[ほっかいどう]の花畑[はなばたけ]で撮[と]った写真[しゃしん]'},
    {id:'d',text:'去年[きょねん]の冬[ふゆ]の雪[ゆき]祭[まつ]りで撮[と]った写真[しゃしん]'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e4','u1'],
   explanation:{
    id:'「そのとき」 merujuk langsung pada kalimat pembuka paragraf 3 mengenai ladang bunga luas yang dilihat pada hari ketiga (三日目に見た広い花畑).',
    en:'"そのとき" refers back to the opening sentence of paragraph 3 about the wide flower field seen on day three.',
   },
   optionFeedback:{
    a:{id:'Sapporo dan kedai ramen adalah kegiatan hari pertama di paragraf 2, bukan konteks 「そのとき」 di paragraf 3.',en:'Sapporo and ramen were day one in paragraph 2, not the context of paragraph 3.'},
    b:{id:'Toko kaca Otaru adalah kegiatan hari kedua di paragraf 2.',en:'The Otaru glass shop was day two in paragraph 2.'},
    c:{id:'Tepat! Paragraf 3 membicarakan ladang bunga pada hari ketiga tepat sebelum 「そのとき撮った写真」.',en:'Correct! Paragraph 3 describes the day-three flower field right before the underlined phrase.'},
    d:{id:'Festival salju baru merupakan rencana/keinginan di masa depan (次は…行ってみたいです), bukan perjalanan yang sudah dilakukan.',en:'The snow festival is only a future wish, not a past trip.'},
   },
  },
  {
   id:'N5-R11-Q2',
   skill:'detail',
   prompt:'ケンタさんが小樽[おたる]で買[か]ったものは何[なん]ですか。',
   promptTranslation:{id:'Apa yang dibeli Kenta di Otaru?',en:'What did Kenta buy in Otaru?'},
   options:[
    {id:'a',text:'おみやげのラーメン'},
    {id:'b',text:'青[あお]いガラスのコップ'},
    {id:'c',text:'花畑[はなばたけ]の絵[え]はがき'},
    {id:'d',text:'冬[ふゆ]のコート'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['e3'],
   explanation:{
    id:'Paragraf 2 menyebutkan di Otaru ia melihat toko kaca tua dan membeli gelas biru (そこで買った青いコップ) yang masih dipakai setiap hari.',
    en:'Paragraph 2 says in Otaru he visited an old glass shop and bought a blue glass that he still uses daily.',
   },
   optionFeedback:{
    a:{id:'Ramen dimakan saat makan malam di Sapporo, bukan dibeli di Otaru.',en:'Ramen was eaten for dinner in Sapporo, not bought in Otaru.'},
    b:{id:'Tepat! 「そこで買った青いコップ」 merujuk ke gelas biru dari toko kaca di Otaru.',en:'Correct! Refers directly to the blue glass bought at the Otaru glass shop.'},
    c:{id:'Kartu pos tidak disebutkan; yang dilampirkan di surat adalah foto pribadi.',en:'Postcards are not mentioned; he enclosed his own photo.'},
    d:{id:'Mantel musim dingin tidak pernah disebut dalam surat.',en:'A winter coat is never mentioned.'},
   },
  },
  {
   id:'N5-R11-Q3',
   skill:'match',
   prompt:'この手紙[てがみ]の内容[ないよう]と合[あ]っているものはどれですか。',
   promptTranslation:{id:'Manakah pernyataan yang sesuai dengan isi surat ini?',en:'Which statement matches the contents of this letter?'},
   options:[
    {id:'a',text:'ケンタさんは前[まえ]にも北海道[ほっかいどう]の雪[ゆき]祭[まつ]りへ行[い]ったことがある。'},
    {id:'b',text:'ケンタさんは一人[ひとり]で一週間[いっしゅうかん]北海道[ほっかいどう]を旅行[りょこう]した。'},
    {id:'c',text:'八月[はちがつ]の北海道[ほっかいどう]は東京[とうきょう]より涼[すず]しくて過[す]ごしやすかった。'},
    {id:'d',text:'ケンタさんはリナさんといっしょに小樽[おたる]へ電車[でんしゃ]で行[い]った。'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e1','e4','e5'],
   explanation:{
    id:'Paragraf 3 mengontraskan bulan Agustus Tokyo yang sangat panas dengan Hokkaido yang berangin sejuk dan nyaman (風が涼しくて、本当に気持ちがよかったです).',
    en:'Paragraph 3 contrasts Tokyo’s August heat with Hokkaido’s cool, pleasant breeze.',
   },
   optionFeedback:{
    a:{id:'Salah. Ini kunjungan pertama Kenta ke Hokkaido (行ったことがなかった), dan festival salju baru keinginannya untuk kunjungan berikutnya.',en:'False. This was his first time in Hokkaido, and the snow festival is a future wish.'},
    b:{id:'Salah dua hal: ia pergi bersama teman kuliah (大学の友だちと), selama 3 hari (三日間), bukan sendiri seminggu.',en:'Wrong on both counts: he went with a college friend for 3 days, not solo for a week.'},
    c:{id:'Tepat! Parafrase langsung dari kontras suhu Tokyo vs Hokkaido di paragraf 3.',en:'Correct! Directly paraphrases the Tokyo vs. Hokkaido weather contrast in paragraph 3.'},
    d:{id:'Salah. Rina adalah penerima surat yang tidak ikut perjalanan; Kenta pergi bersama teman kuliahnya.',en:'False. Rina is the letter recipient; Kenta went with his college friend.'},
   },
  },
 ],
};
