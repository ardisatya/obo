export default {
 id:'N5-R02',
 genre:'medium',
 format:'essay',
 unitRange:{from:'U01',to:'U05',label:{id:'Unit 01–05',en:'Units 01–05'}},
 title:{id:'Hari Minggu di Taman Midori',en:'Sunday at Midori Park'},
 subtitle:{id:'Catatan singkat akhir pekan bersama teman menggunakan kereta.',en:'A short diary entry about spending Sunday with a friend by train.'},
 estimatedMinutes:3,
 documentHeader:{
  badge:'日記[にっき]',
  title:'日曜日[にちようび]の公園[こうえん]',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {text:'先週[せんしゅう]の日曜日[にちようび]、私[わたし]は友達[ともだち]のケンさんとみどり公園[こうえん]へ行[い]きました。'},
    {id:'e1',text:'家[いえ]から駅[えき]まで歩[ある]いて十分[じゅっぷん]です。そこから電車[でんしゃ]で二十分[にじゅっぷん]ぐらい行[い]きました。'},
    {text:'公園[こうえん]は駅[えき]のすぐ近[ちか]くにあります。'},
   ],
   translation:{
    id:'Hari Minggu minggu lalu, saya pergi ke Taman Midori bersama teman saya, Ken. Dari rumah ke stasiun jalan kaki 10 menit. Dari sana naik kereta sekitar 20 menit. Tamannya berada tepat di dekat stasiun.',
    en:'Last Sunday, I went to Midori Park with my friend Ken. It is a 10-minute walk from home to the station. From there, we took the train for about 20 minutes. The park is right near the station.',
   },
  },
  {
   type:'paragraph',
   id:'p2',
   spans:[
    {id:'e2',text:'午前中[ごぜんちゅう]は公園[こうえん]を散歩[さんぽ]して、写真[しゃしん]をたくさん撮[と]りました。'},
    {text:'十二時[じゅうにじ]ごろ、公園[こうえん]の中[なか]の小[ちい]さいパン屋[や]でパンとコーヒーを買[か]いました。'},
    {id:'u1',text:'そこ'},
    {id:'e3',text:'のサンドイッチはとてもおいしかったです。私[わたし]たちはベンチで昼[ひる]ごはんを食[た]べました。'},
   ],
   translation:{
    id:'Pada pagi hari kami berjalan-jalan di taman dan mengambil banyak foto. Sekitar pukul 12, kami membeli roti dan kopi di toko roti kecil di dalam taman. Sandwich di sana sangat enak. Kami makan siang di bangku taman.',
    en:'In the morning we strolled through the park and took many photos. Around 12:00, we bought bread and coffee at a small bakery inside the park. The sandwiches there were very delicious. We ate lunch on a bench.',
   },
  },
  {
   type:'paragraph',
   id:'p3',
   spans:[
    {id:'e4',text:'午後[ごご]は三時[さんじ]まで本[ほん]を読[よ]んだり、話[はな]したりしました。四時[よじ]ごろ家[いえ]へ帰[かえ]りました。'},
    {text:'天気[てんき]もよくて、とても楽[たの]しい一日[いちにち]でした。'},
   ],
   translation:{
    id:'Pada sore hari sampai pukul 3 kami membaca buku dan mengobrol. Sekitar pukul 4 saya pulang ke rumah. Cuacanya juga bagus, sungguh hari yang sangat menyenangkan.',
    en:'In the afternoon until 3:00 we read books and chatted. Around 4:00 I went home. The weather was great too, and it was a very enjoyable day.',
   },
  },
 ],
 glossary:[
  {term:'散歩する',reading:'さんぽする',meaning:{id:'berjalan-jalan santai',en:'to take a walk'}},
  {term:'パン屋',reading:'パンや',meaning:{id:'toko roti',en:'bakery'}},
  {term:'ベンチ',reading:'ベンチ',meaning:{id:'bangku taman',en:'bench'}},
  {term:'一日',reading:'いちにち',meaning:{id:'seharian; satu hari',en:'one day; all day'}},
 ],
 grammarLinks:[
  {objectiveId:'G012',pattern:'ここ・そこ・あそこ・どこ',note:{id:'Kata tunjuk tempat yang merujuk kembali lokasi yang baru disebut (そこ = toko roti kecil di taman).',en:'Place demonstrative referring back to a just-mentioned location (there = the small bakery in the park).'}},
  {objectiveId:'G028',pattern:'乗り物で',note:{id:'Menunjukkan sarana transportasi (電車で = dengan kereta).',en:'Marks the mode of transport (by train).'}},
  {objectiveId:'G029',pattern:'N + と（一緒に）',note:{id:'Menyatakan orang yang melakukan kegiatan bersama (友達のケンさんと).',en:'Marks the companion you do an activity with (with my friend Ken).'}},
 ],
 questions:[
  {
   id:'N5-R02-Q1',
   skill:'reference',
   prompt:'下線部[かせんぶ]「そこ」はどこですか。',
   promptTranslation:{
    id:'Tempat manakah yang dirujuk oleh kata bergaris bawah 「そこ」?',
    en:'What place does the underlined word “そこ” refer to?',
   },
   underlineSpanIds:['u1'],
   options:[
    {id:'a',text:'駅[えき]の前[まえ]のカフェ'},
    {id:'b',text:'公園[こうえん]の中[なか]のパン屋[や]'},
    {id:'c',text:'ケンさんの家[いえ]'},
    {id:'d',text:'駅[えき]のレストラン'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['u1','e3'],
   explanation:{
    id:'Kalimat tepat sebelum 「そこ」 menyebut 「公園の中の小さいパン屋」 (toko roti kecil di dalam taman). Maka 「そこのサンドイッチ」 berarti sandwich dari toko roti tersebut.',
    en:'The sentence right before 「そこ」 mentions the small bakery inside the park, so 「そこのサンドイッチ」 means the sandwiches from that bakery.',
   },
   optionFeedback:{
    a:{id:'Tidak ada kafe di depan stasiun dalam teks ini.',en:'No cafe in front of the station is mentioned in this passage.'},
    b:{id:'Tepat! 「そこ」 merujuk langsung pada 「公園の中の小さいパン屋」 di kalimat sebelumnya.',en:'Correct! 「そこ」 refers directly to the small bakery inside the park mentioned in the previous sentence.'},
    c:{id:'Teks hanya menyebut rumah penulis saat berangkat ke stasiun, bukan rumah Ken.',en:'The passage only mentions the writer’s home on the way to the station, not Ken’s house.'},
    d:{id:'Tidak ada restoran di stasiun yang disebut di dalam bacaan.',en:'No station restaurant is mentioned in the text.'},
   },
  },
  {
   id:'N5-R02-Q2',
   skill:'detail',
   prompt:'私[わたし]たちはどこで昼[ひる]ごはんを食[た]べましたか。',
   promptTranslation:{
    id:'Di mana mereka makan siang?',
    en:'Where did they eat lunch?',
   },
   options:[
    {id:'a',text:'パン屋[や]の中[なか]'},
    {id:'b',text:'駅[えき]の近[ちか]く'},
    {id:'c',text:'公園[こうえん]のベンチ'},
    {id:'d',text:'私[わたし]の家[いえ]'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e3'],
   explanation:{
    id:'Mereka membeli roti di toko roti, lalu makan siang di bangku taman (ベンチで昼ごはんを食べました).',
    en:'They bought bread at the bakery, then ate lunch on a bench in the park.',
   },
   optionFeedback:{
    a:{id:'Di toko roti mereka hanya membeli roti dan kopi (買いました), bukan makan di dalamnya.',en:'At the bakery they only bought bread and coffee; they did not eat inside.'},
    b:{id:'Taman memang dekat stasiun, tetapi teks secara spesifik menyatakan mereka makan di bangku.',en:'The park is near the station, but the passage specifically says they ate on a bench.'},
    c:{id:'Tepat! Kalimat 「私たちはベンチで昼ごはんを食べました」 menjawab pertanyaan ini langsung.',en:'Correct! The text states directly that they ate lunch on a bench.'},
    d:{id:'Penulis baru pulang ke rumah sekitar pukul 4 sore.',en:'The writer did not go home until around 4:00 PM.'},
   },
  },
  {
   id:'N5-R02-Q3',
   skill:'match',
   prompt:'文章[ぶんしょう]の内容[ないよう]と合[あ]っているものはどれですか。',
   promptTranslation:{
    id:'Pernyataan manakah yang sesuai dengan isi bacaan?',
    en:'Which statement matches the content of the passage?',
   },
   options:[
    {id:'a',text:'家[いえ]から公園[こうえん]まで歩[ある]いて行[い]きました。'},
    {id:'b',text:'午前中[ごぜんちゅう]はベンチで本[ほん]を読[よ]みました。'},
    {id:'c',text:'一人[ひとり]でみどり公園[こうえん]へ行[い]きました。'},
    {id:'d',text:'午後[ごご]四時[よじ]ごろ家[いえ]へ帰[かえ]りました。'},
   ],
   correctOptionId:'d',
   evidenceSpanIds:['e1','e2','e4'],
   explanation:{
    id:'Hanya pilihan D yang sesuai dengan teks: penulis pulang sekitar pukul 4 sore (四時ごろ家へ帰りました).',
    en:'Only option D matches the text: the writer went home around 4:00 PM.',
   },
   optionFeedback:{
    a:{id:'Mereka berjalan kaki hanya dari rumah ke stasiun, lalu naik kereta sekitar 20 menit ke taman.',en:'They walked only to the station, then took the train for about 20 minutes.'},
    b:{id:'Waktu terbalik! Membaca buku dilakukan pada sore hari (午後), sedangkan pagi hari (午前中) jalan-jalan dan foto-foto.',en:'The time of day is swapped: reading was in the afternoon, while walking and taking photos were in the morning.'},
    c:{id:'Penulis pergi bersama temannya, Ken (友達のケンさんと), bukan sendirian.',en:'The writer went with their friend Ken, not alone.'},
    d:{id:'Tepat! Sesuai dengan kalimat 「四時ごろ家へ帰りました」 pada paragraf terakhir.',en:'Correct! This matches “I went home around 4:00” in the final paragraph.'},
   },
  },
 ],
};
