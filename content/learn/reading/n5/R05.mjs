export default {
 id:'N5-R05',
 genre:'medium',
 format:'story',
 unitRange:{from:'U06',to:'U10',label:{id:'Unit 06–10',en:'Units 06–10'}},
 title:{id:'Surat Musim Gugur dari Kyoto',en:'Autumn Letter from Kyoto'},
 subtitle:{id:'Surat teman yang bercerita tentang suasana musim gugur di Kyoto dan ajakan bertemu.',en:'A friend’s letter describing autumn scenery in Kyoto and inviting a visit.'},
 estimatedMinutes:3,
 documentHeader:{
  badge:'手紙[てがみ]',
  to:'ミカさんへ',
  from:'さくらより',
  date:'11月[じゅういちがつ]5日[いつか]',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {text:'ミカさん、お元気[げんき]ですか。京都[きょうと]は最近[さいきん]ずいぶん涼[すず]しくなりました。'},
    {id:'e1',text:'先週[せんしゅう]の土曜日[どようび]、母[はは]と東[ひがし]のお寺[てら]へ行[い]きました。山[やま]の木[き]が赤[あか]や黄色[きいろ]になって、とてもきれいでした。'},
   ],
   translation:{
    id:'Mika, apa kabar? Di Kyoto belakangan ini sudah menjadi cukup sejuk. Sabtu minggu lalu saya pergi ke kuil di sebelah timur bersama ibu. Pepohonan di gunung berubah merah dan kuning, sangat indah.',
    en:'Mika, how are you? Kyoto has become quite cool lately. Last Saturday I went to a temple in the east with my mother. The mountain trees had turned red and yellow and were very beautiful.',
   },
  },
  {
   type:'paragraph',
   id:'p2',
   spans:[
    {text:'お寺[てら]の近[ちか]くに古[ふる]い喫茶店[きっさてん]がありました。'},
    {id:'u1',text:'その店[みせ]'},
    {id:'e2',text:'は静[しず]かで、庭[にわ]を見[み]ながらお茶[ちゃ]を飲[の]むことができます。私[わたし]は抹茶[まっちゃ]のケーキを食[た]べました。甘[あま]すぎなくておいしかったです。'},
   ],
   translation:{
    id:'Di dekat kuil ada kedai kopi tua. Toko itu tenang dan kita bisa minum teh sambil memandang taman. Saya makan kue matcha. Tidak terlalu manis dan enak.',
    en:'Near the temple there was an old cafe. That shop is quiet, and you can drink tea while looking at the garden. I ate matcha cake. It was not too sweet and delicious.',
   },
  },
  {
   type:'paragraph',
   id:'p3',
   spans:[
    {id:'e3',text:'ミカさんは京都[きょうと]の秋[あき]が好[す]きですね。来週[らいしゅう]の日曜日[にちようび]、もし時間[じかん]があったら、いっしょに行[い]きませんか。'},
    {id:'e4',text:'駅[えき]の北口[きたぐち]で午前[ごぜん]十時[じゅうじ]に待[ま]っています。返事[へんじ]を待[ま]っていますね。'},
   ],
   translation:{
    id:'Mika suka musim gugur di Kyoto, kan. Minggu depan hari Minggu, kalau ada waktu, maukah pergi bersama? Saya tunggu di pintu utara stasiun pukul 10 pagi. Saya tunggu balasannya ya.',
    en:'You like autumn in Kyoto, don’t you, Mika? Next Sunday, if you have time, won’t you go together with me? I’ll wait at the station’s north exit at 10:00 AM. Looking forward to your reply.',
   },
  },
 ],
 glossary:[
  {term:'涼しい',reading:'すずしい',meaning:{id:'sejuk',en:'cool (weather)'}},
  {term:'喫茶店',reading:'きっさてん',meaning:{id:'kedai kopi/teh tradisional',en:'traditional coffee shop / cafe'}},
  {term:'抹茶',reading:'まっちゃ',meaning:{id:'matcha (teh hijau bubuk)',en:'matcha green tea'}},
  {term:'返事',reading:'へんじ',meaning:{id:'balasan (surat/pesan)',en:'reply; response'}},
 ],
 grammarLinks:[
  {objectiveId:'G044',pattern:'N + が + 好きです',note:{id:'Menyatakan kesukaan terhadap sesuatu (京都の秋が好きですね).',en:'Expresses liking something (you like Kyoto’s autumn).'}},
  {objectiveId:'G049',pattern:'V ませんか',note:{id:'Mengajak dengan sopan (いっしょに行きませんか).',en:'Makes a polite invitation (won’t you go together?).'}},
  {objectiveId:'G065',pattern:'い形容詞かったです',note:{id:'Bentuk lampau kata sifat-i (おいしかったです).',en:'Past tense of i-adjectives (it was delicious).'}},
 ],
 questions:[
  {
   id:'N5-R05-Q1',
   skill:'reference',
   prompt:'下線部[かせんぶ]「その店[みせ]」はどんな店[みせ]ですか。',
   promptTranslation:{
    id:'Seperti apakah toko yang dimaksud oleh bagian bergaris bawah 「その店」?',
    en:'What kind of shop is “その店” (underlined)?',
   },
   underlineSpanIds:['u1'],
   options:[
    {id:'a',text:'駅[えき]の北口[きたぐち]にある新[あたら]しいカフェ'},
    {id:'b',text:'お寺[てら]の近[ちか]くにある古[ふる]い喫茶店[きっさてん]'},
    {id:'c',text:'山[やま]の上[うえ]にあるレストラン'},
    {id:'d',text:'ミカさんの家[いえ]の近[ちか]くのケーキ屋[や]'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['u1','e2'],
   explanation:{
    id:'Kalimat tepat sebelumnya menyebut 「お寺の近くに古い喫茶店がありました」 sehingga 「その店」 merujuk pada kedai kopi tua di dekat kuil tersebut.',
    en:'The sentence right before mentions an old cafe near the temple, which is what 「その店」 refers to.',
   },
   optionFeedback:{
    a:{id:'Pintu utara stasiun adalah tempat janji bertemu minggu depan, bukan lokasi kedai kopi.',en:'The station north exit is the meeting spot for next week, not the cafe’s location.'},
    b:{id:'Tepat! 「その店」 merujuk langsung pada 「お寺の近くに古い喫茶店」.',en:'Correct! It refers directly to the old cafe near the temple.'},
    c:{id:'Di gunung hanya disebut pepohonan yang memerah dan menguning, bukan restoran.',en:'Only red and yellow trees are mentioned on the mountain, not a restaurant.'},
    d:{id:'Kue matcha dimakan di kedai dekat kuil, bukan di toko kue dekat rumah Mika.',en:'The matcha cake was eaten at the cafe near the temple, not near Mika’s house.'},
   },
  },
  {
   id:'N5-R05-Q2',
   skill:'detail',
   prompt:'さくらさんは先週[せんしゅう]の土曜日[どようび]、だれとお寺[てら]へ行[い]きましたか。',
   promptTranslation:{
    id:'Bersama siapakah Sakura pergi ke kuil pada hari Sabtu minggu lalu?',
    en:'Who did Sakura go to the temple with last Saturday?',
   },
   options:[
    {id:'a',text:'ミカさん'},
    {id:'b',text:'一人[ひとり]'},
    {id:'c',text:'さくらさんの母[はは]'},
    {id:'d',text:'京都[きょうと]の友達[ともだち]'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e1'],
   explanation:{
    id:'Pada paragraf pertama tertulis 「先週の土曜日、母と東のお寺へ行きました」 — Sakura pergi bersama ibunya.',
    en:'The first paragraph says she went to the eastern temple with her mother last Saturday.',
   },
   optionFeedback:{
    a:{id:'Mika adalah teman yang baru diajak untuk pergi Minggu depan (来週の日曜日).',en:'Mika is being invited for next Sunday, not last Saturday.'},
    b:{id:'Sakura tidak pergi sendiri, melainkan bersama ibunya (母と).',en:'Sakura did not go alone; she went with her mother.'},
    c:{id:'Tepat! Sesuai dengan kalimat 「母と東のお寺へ行きました」.',en:'Correct! Matches “I went to the eastern temple with my mother.”'},
    d:{id:'Teks tidak menyebut teman lain di Kyoto.',en:'No other Kyoto friends are mentioned.'},
   },
  },
  {
   id:'N5-R05-Q3',
   skill:'match',
   prompt:'手紙[てがみ]の内容[ないよう]と合[あ]っているものはどれですか。',
   promptTranslation:{
    id:'Pernyataan manakah yang sesuai dengan isi surat ini?',
    en:'Which statement matches the content of this letter?',
   },
   options:[
    {id:'a',text:'抹茶[まっちゃ]のケーキはとても甘[あま]かったです。'},
    {id:'b',text:'さくらさんは来週[らいしゅう]の日曜日[にちようび]にミカさんを誘[さそ]っています。'},
    {id:'c',text:'京都[きょうと]は今[いま]もとても暑[あつ]いです。'},
    {id:'d',text:'二[ふた]人[り]は午後[ごご]十時[じゅうじ]に駅[えき]で会[あ]う予定[よてい]です。'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['e2','e3','e4'],
   explanation:{
    id:'Sakura mengajak Mika pergi bersama pada hari Minggu minggu depan pukul 10 pagi di pintu utara stasiun.',
    en:'Sakura invites Mika to go together next Sunday, meeting at 10:00 AM at the north exit.',
   },
   optionFeedback:{
    a:{id:'Bertentangan dengan teks: 「甘すぎなくておいしかったです」 berarti tidak terlalu manis.',en:'Contradicts the text: it says the cake was not too sweet.'},
    b:{id:'Tepat! Kalimat 「来週の日曜日、もし時間があったら、いっしょに行きませんか」 adalah ajakan untuk Minggu depan.',en:'Correct! The letter invites Mika to go together next Sunday.'},
    c:{id:'Paragraf pertama menyebut Kyoto sudah cukup sejuk (ずいぶん涼しくなりました), bukan panas.',en:'The first paragraph says Kyoto has become quite cool, not hot.'},
    d:{id:'Jebakan pagi/malam: waktu janjian adalah 午前十時 (10 pagi), bukan 午後十時 (10 malam).',en:'AM/PM trap: the meeting time is 10:00 AM (午前十時), not 10:00 PM.'},
   },
  },
 ],
};
