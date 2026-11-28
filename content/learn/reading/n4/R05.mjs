export default {
 id:'N4-R05',
 genre:'medium',
 format:'essay',
 unitRange:{from:'U11',to:'U15',label:{id:'Unit 11–15',en:'Units 11–15'}},
 title:{id:'Toko Buku Lokal vs Belanja Online',en:'Local Bookstores vs. Online Shopping'},
 subtitle:{id:'Esai perbandingan pengalaman membeli buku secara daring dan di toko buku fisik.',en:'A comparison essay on buying books online versus browsing a local bookstore.'},
 estimatedMinutes:4,
 documentHeader:{
  badge:'エッセイ',
  title:'インターネットと本屋[ほんや]',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {text:'最近[さいきん]、インターネットで本[ほん]を買[か]う人[ひと]が増[ふ]えています。'},
    {id:'e1',text:'私[わたし]も忙[いそが]しいときは、家[いえ]にいながら注文[ちゅうもん]できるので、よくネットを利用[りよう]します。欲[ほ]しい本[ほん]の名前[なまえ]がわかっているときは、すぐに探[さが]せてとても便利[べんり]です。'},
   ],
   translation:{
    id:'Belakangan ini semakin banyak orang membeli buku lewat internet. Saya pun saat sibuk sering memakainya karena bisa memesan sambil tetap di rumah. Ketika sudah tahu judul buku yang diinginkan, bisa langsung dicari dan sangat praktis.',
    en:'Lately more people buy books online. When I am busy, I also often use the internet because I can order while staying at home. When I already know the title I want, it is quick to find and very convenient.',
   },
  },
  {
   type:'paragraph',
   id:'p2',
   spans:[
    {id:'e2',text:'しかし、休[やす]みの日[ひ]には、なるべく駅[えき]の近[ちか]くの本屋[ほんや]へ行[い]くようにしています。'},
    {id:'e3',text:'本屋[ほんや]では、棚[たな]を歩[ある]きながら、表紙[ひょうし]を見[み]たり少[すこ]し読[よ]んだりしているうちに、最初[さいしょ]は買[か]うつもりじゃなかった面白[おもしろ]い本[ほん]に出会[であ]うことがあるからです。'},
    {id:'u1',text:'こういう偶然[ぐうぜん]の出会[であ]い'},
    {text:'は、ネットではなかなか経験[けいけん]できません。'},
   ],
   translation:{
    id:'Namun pada hari libur, saya berusaha sebisa mungkin pergi ke toko buku dekat stasiun. Sebab di toko buku, sambil berjalan menyusuri rak, melihat sampul dan membaca sedikit, terkadang saya bertemu buku menarik yang awalnya tidak berniat saya beli. Pertemuan kebetulan seperti ini jarang bisa dialami di internet.',
    en:'However, on days off, I try as much as possible to go to the bookstore near the station. That is because while walking along the shelves, looking at covers and reading a little, I sometimes come across interesting books I never originally intended to buy. This kind of chance encounter is hard to experience online.',
   },
  },
  {
   type:'paragraph',
   id:'p3',
   spans:[
    {id:'e4',text:'ネットにはネットの良[よ]さがあり、本屋[ほんや]には本屋[ほんや]の楽[たの]しみがあります。'},
    {id:'e5',text:'これからも、時間[じかん]がないときはネットを使[つか]い、ゆっくり選[えら]びたいときは本屋[ほんや]へ行[い]くつもりです。'},
   ],
   translation:{
    id:'Internet punya kelebihannya sendiri, dan toko buku punya keseruannya sendiri. Ke depannya pun, saat tidak ada waktu saya berencana memakai internet, dan saat ingin memilih dengan santai saya akan pergi ke toko buku.',
    en:'The internet has its own strengths, and bookstores have their own joys. Going forward too, I plan to use the internet when short on time and visit the bookstore when I want to browse leisurely.',
   },
  },
 ],
 glossary:[
  {term:'注文する',reading:'ちゅうもんする',meaning:{id:'memesan (barang)',en:'to order'}},
  {term:'表紙',reading:'ひょうし',meaning:{id:'sampul buku',en:'book cover'}},
  {term:'偶然',reading:'ぐうぜん',meaning:{id:'kebetulan; tak terduga',en:'coincidence; by chance'}},
  {term:'出会う',reading:'であう',meaning:{id:'bertemu; menemukan secara tak terduga',en:'to encounter; come across'}},
 ],
 grammarLinks:[
  {objectiveId:'G095',pattern:'〜ながら',note:{id:'Melakukan dua tindakan bersamaan (家にいながら注文できる, 棚を歩きながら).',en:'Two simultaneous actions (ordering while at home; walking along shelves).'}},
  {objectiveId:'G086',pattern:'〜ことがある',note:{id:'Menyatakan hal yang kadang-kadang terjadi (面白い本に出会うことがある).',en:'Expresses something that occasionally happens (sometimes come across).'}},
  {objectiveId:'G002',pattern:'〜ようにする',note:{id:'Menyatakan kebiasaan yang diusahakan secara sadar (本屋へ行くようにしています).',en:'Expresses a habit one makes an effort to keep.'}},
 ],
 questions:[
  {
   id:'N4-R05-Q1',
   skill:'detail',
   prompt:'筆者[ひっしゃ]はどんなときにインターネットで本[ほん]を買[か]いますか。',
   options:[
    {id:'a',text:'休[やす]みの日[ひ]にゆっくり本[ほん]を選[えら]びたいとき'},
    {id:'b',text:'忙[いそが]しくて時間[じかん]がないときや、欲[ほ]しい本[ほん]が決[き]まっているとき'},
    {id:'c',text:'表紙[ひょうし]を見[み]て面白[おもしろ]そうな本[ほん]を探[さが]したいとき'},
    {id:'d',text:'駅[えき]の近[ちか]くの本屋[ほんや]が休[やす]みのときだけ'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['e1','e5'],
   explanation:{
    id:'Penulis memakai internet ketika sibuk/tidak ada waktu dan saat sudah tahu judul buku yang diinginkan.',
    en:'The writer uses the internet when busy/short on time and when they already know the title they want.',
   },
   optionFeedback:{
    a:{id:'Saat hari libur dan ingin memilih santai, penulis justru pergi ke toko buku fisik.',en:'On days off when browsing leisurely, the writer goes to the bookstore.'},
    b:{id:'Tepat! Sesuai paragraf 1 (忙しいとき・欲しい本の名前がわかっているとき) dan paragraf 3 (時間がないとき).',en:'Correct! Matches paragraph 1 and paragraph 3.'},
    c:{id:'Melihat sampul dan menemukan buku tak terduga adalah alasan penulis pergi ke toko buku fisik.',en:'Browsing covers is what the writer does at a physical bookstore.'},
    d:{id:'Teks tidak menyebut toko buku tutup sebagai alasan membeli online.',en:'The essay never mentions the bookstore being closed.'},
   },
  },
  {
   id:'N4-R05-Q2',
   skill:'reference',
   prompt:'下線部[かせんぶ]「こういう偶然[ぐうぜん]の出会[であ]い」とはどんなことですか。',
   underlineSpanIds:['u1'],
   options:[
    {id:'a',text:'本屋[ほんや]で昔[むかし]の友達[ともだち]にばったり会[あ]うこと'},
    {id:'b',text:'インターネットで安[やす]い本[ほん]を見[み]つけること'},
    {id:'c',text:'買[か]うつもりじゃなかった面白[おもしろ]い本[ほん]を本屋[ほんや]で見[み]つけること'},
    {id:'d',text:'探[さが]していた有名[ゆうめい]な本[ほん]をすぐ注文[ちゅうもん]できること'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e3','u1'],
   explanation:{
    id:'Kalimat tepat sebelumnya menjelaskan menemukan buku menarik yang awalnya tidak berniat dibeli saat menyusuri rak di toko buku.',
    en:'The preceding sentence describes discovering interesting books you did not originally plan to buy while browsing shelves.',
   },
   optionFeedback:{
    a:{id:'「出会い」 di sini bermakna bertemu/menemukan BUKU baru, bukan bertemu teman lama.',en:'Here 「出会い」 refers to encountering a book, not running into a friend.'},
    b:{id:'Penulis justru mengatakan pertemuan kebetulan ini jarang dialami di internet.',en:'The writer explicitly says this rarely happens online.'},
    c:{id:'Tepat! Merujuk langsung pada 「最初は買うつもりじゃなかった面白い本に出会うこと」.',en:'Correct! Directly refers to finding an unexpected interesting book.'},
    d:{id:'Mencari buku yang sudah diketahui judulnya bukan pertemuan kebetulan.',en:'Ordering a book you already knew is planned, not a chance encounter.'},
   },
  },
  {
   id:'N4-R05-Q3',
   skill:'inference',
   prompt:'筆者[ひっしゃ]が休[やす]みの日[ひ]に本屋[ほんや]へ行[い]く一番[いちばん]の理由[りゆう]は何[なん]ですか。',
   options:[
    {id:'a',text:'インターネットより値段[ねだん]が安[やす]いから'},
    {id:'b',text:'実際[じっさい]に見[み]て選[えら]ぶことで思[おも]いがけない本[ほん]に出会[であ]えるから'},
    {id:'c',text:'家[いえ]にインターネットがないから'},
    {id:'d',text:'駅[えき]まで散歩[さんぽ]して運動[うんどう]したいから'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['e2','e3'],
   explanation:{
    id:'Paragraf kedua menjelaskan dengan 「〜からです」 bahwa melihat sampul dan membaca sekilas di rak memungkinkan bertemu buku menarik yang tidak diduga sebelumnya.',
    en:'Paragraph 2 explains with 「〜からです」 that browsing covers and skimming at the shelves leads to unexpected book discoveries.',
   },
   optionFeedback:{
    a:{id:'Harga buku tidak pernah dibandingkan dalam esai.',en:'Prices are never compared in the essay.'},
    b:{id:'Tepat! Pengalaman melihat rak secara langsung menghadirkan penemuan buku tak terduga.',en:'Correct! Browsing shelves in person enables unexpected discoveries.'},
    c:{id:'Paragraf pertama jelas menyebut penulis sering memesan lewat internet dari rumah.',en:'Paragraph 1 says the writer often orders online from home.'},
    d:{id:'Tidak ada pembahasan soal olahraga atau jalan kaki ke stasiun.',en:'Exercise or walking is not mentioned.'},
   },
  },
  {
   id:'N4-R05-Q4',
   skill:'match',
   prompt:'筆者[ひっしゃ]の考[かんが]えと合[あ]っているものはどれですか。',
   options:[
    {id:'a',text:'これからはインターネットだけで本[ほん]を買[か]いたい。'},
    {id:'b',text:'ネットは不便[ふべん]なので、本屋[ほんや]だけで買[か]うべきだ。'},
    {id:'c',text:'ネットと本屋[ほんや]にはそれぞれ良[よ]いところがあるので、状況[じょうきょう]に合[あ]わせて使[つか]い分[わ]けたい。'},
    {id:'d',text:'本屋[ほんや]では欲[ほ]しい本[ほん]が絶対[ぜったい]に見[み]つからない。'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e4','e5'],
   explanation:{
    id:'Paragraf terakhir menyimpulkan keduanya memiliki kelebihan masing-masing sehingga penulis berencana memakainya sesuai situasi (sibuk vs santai).',
    en:'The final paragraph concludes each has its own value, so the writer plans to use each depending on the situation.',
   },
   optionFeedback:{
    a:{id:'Terlalu ekstrem; penulis masih rutin ke toko buku pada hari libur.',en:'Too extreme; the writer still visits bookstores on days off.'},
    b:{id:'Penulis menyebut internet justru sangat praktis saat sibuk.',en:'The writer calls online shopping very convenient when busy.'},
    c:{id:'Tepat! Merangkum paragraf penutup tentang memanfaatkan kelebihan keduanya sesuai waktu dan kebutuhan.',en:'Correct! Summarizes the balanced conclusion accurately.'},
    d:{id:'Tidak ada pernyataan seperti ini dalam teks.',en:'No such claim appears in the essay.'},
   },
  },
 ],
};
