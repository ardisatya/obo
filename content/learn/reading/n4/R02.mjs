export default {
 id:'N4-R02',
 genre:'medium',
 format:'essay',
 unitRange:{from:'U01',to:'U10',label:{id:'Unit 01–10',en:'Units 01–10'}},
 title:{id:'Tinggal di Apartemen yang Jauh dari Stasiun',en:'Living in an Apartment Far from the Station'},
 subtitle:{id:'Esai singkat tentang perubahan kebiasaan setelah pindah ke lingkungan yang tenang.',en:'A short essay about how moving to a quiet neighborhood changed daily habits.'},
 estimatedMinutes:4,
 documentHeader:{
  badge:'エッセイ',
  title:'新[あたら]しいアパートの生活[せいかつ]',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {text:'三か月[さんかげつ]前[まえ]に、今[いま]のアパートへ引[ひ]っ越[こ]しました。'},
    {id:'e1',text:'前[まえ]のアパートは駅[えき]から歩[ある]いて三分[さんぷん]でとても便利[べんり]だったのに、夜[よる]おそくまで車[くるま]の音[おと]がうるさくて、よく眠[ねむ]れませんでした。'},
    {text:'それで、少[すこ]し遠[とお]くても静[しず]かな所[ところ]に住[す]みたいと思[おも]ったのです。'},
   ],
   translation:{
    id:'Tiga bulan lalu saya pindah ke apartemen sekarang. Padahal apartemen sebelumnya hanya 3 menit jalan kaki dari stasiun dan sangat praktis, suara mobil berisik sampai larut malam sehingga saya tidak bisa tidur nyenyak. Karena itu, saya ingin tinggal di tempat yang tenang walaupun agak jauh.',
    en:'Three months ago, I moved to my current apartment. Even though my previous apartment was a 3-minute walk from the station and very convenient, car noise was loud late into the night and I could not sleep well. So I decided I wanted to live somewhere quiet even if it was a little far.',
   },
  },
  {
   type:'paragraph',
   id:'p2',
   spans:[
    {text:'新[あたら]しいアパートは公園[こうえん]の近[ちか]くにあって、夜[よる]はとても静[しず]かです。'},
    {id:'e2',text:'しかし、駅[えき]まで歩[ある]くと二十分[にじゅっぷん]もかかります。最初[さいしょ]は遠[とお]いせいで、朝[あさ]早[はや]く起[お]きなければならなくて大変[たいへん]でした。'},
    {id:'e3',text:'そこで、先月[せんげつ]から駅[えき]まで自転車[じてんしゃ]で行[い]くことにしました。自転車[じてんしゃ]なら七分[ななふん]ぐらいで着[つ]きます。'},
   ],
   translation:{
    id:'Apartemen baru berada di dekat taman dan sangat tenang di malam hari. Namun, kalau berjalan kaki ke stasiun memakan waktu sampai 20 menit. Awalnya karena jauh, saya harus bangun pagi-pagi sehingga terasa berat. Oleh karena itu, sejak bulan lalu saya memutuskan pergi ke stasiun naik sepeda. Kalau naik sepeda, sampai dalam sekitar 7 menit.',
    en:'The new apartment is near a park and very quiet at night. However, walking to the station takes a full 20 minutes. At first, because of the distance, I had to wake up early and it was tough. So from last month I decided to bike to the station. By bicycle, it takes about 7 minutes.',
   },
  },
  {
   type:'paragraph',
   id:'p3',
   spans:[
    {id:'e4',text:'毎日[まいにち]自転車[じてんしゃ]に乗[の]るおかげで、最近[さいきん]は体[からだ]の調子[ちょうし]がよくなりました。'},
    {id:'u1',text:'前[まえ]よりずっと元気[げんき]になったと思[おも]います。'},
    {id:'e5',text:'雨[あめ]の日[ひ]は少[すこ]し困[こま]りますが、このアパートに引[ひ]っ越[こ]して本当[ほんとう]によかったです。'},
   ],
   translation:{
    id:'Berkat naik sepeda setiap hari, belakangan ini kondisi tubuh saya menjadi lebih baik. Saya merasa jauh lebih bugar dibanding sebelumnya. Hari hujan memang agak merepotkan, tetapi saya benar-benar senang sudah pindah ke apartemen ini.',
    en:'Thanks to riding a bicycle every day, my physical condition has improved lately. I feel much healthier than before. Rainy days are a bit troublesome, but I am truly glad I moved to this apartment.',
   },
  },
 ],
 glossary:[
  {term:'引っ越す',reading:'ひっこす',meaning:{id:'pindah rumah/apartemen',en:'to move (residence)'}},
  {term:'眠れる',reading:'ねむれる',meaning:{id:'bisa tidur (bentuk potensial dari 眠る)',en:'can sleep (potential of 眠る)'}},
  {term:'体の調子',reading:'からだのちょうし',meaning:{id:'kondisi fisik/kesehatan',en:'physical condition'}},
  {term:'困る',reading:'こまる',meaning:{id:'kerepotan; mengalami kesulitan',en:'to be troubled; inconvenienced'}},
 ],
 grammarLinks:[
  {objectiveId:'G064',pattern:'〜のに',note:{id:'Kontras bernuansa kecewa: padahal praktis dekat stasiun, tetap berisik (便利だったのに).',en:'Expresses disappointing contrast: convenient near the station, yet noisy.'}},
  {objectiveId:'G069',pattern:'〜せいで',note:{id:'Menyatakan penyebab hasil yang kurang menyenangkan (遠いせいで = gara-gara jauh).',en:'Attributes an unwanted outcome to a cause (because it was far).'}},
  {objectiveId:'G068',pattern:'〜おかげで',note:{id:'Menyatakan penyebab hasil yang positif/disyukuri (乗るおかげで = berkat naik sepeda).',en:'Attributes a positive result to a cause (thanks to cycling).'}},
  {objectiveId:'G011',pattern:'〜ことにする',note:{id:'Menyatakan keputusan sadar pembicara (自転車で行くことにしました).',en:'Expresses a conscious personal decision (decided to go by bike).'}},
 ],
 questions:[
  {
   id:'N4-R02-Q1',
   skill:'detail',
   prompt:'筆者[ひっしゃ]はなぜ前[まえ]のアパートから引[ひ]っ越[こ]しましたか。',
   options:[
    {id:'a',text:'駅[えき]から遠[とお]くて不便[ふべん]だったから'},
    {id:'b',text:'夜[よる]うるさくてよく眠[ねむ]れなかったから'},
    {id:'c',text:'近[ちか]くに公園[こうえん]がなかったから'},
    {id:'d',text:'家賃[やちん]が高[たか]すぎたから'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['e1'],
   explanation:{
    id:'Apartemen lama sebenarnya sangat dekat stasiun (3 menit), tetapi berisik oleh suara mobil sampai larut malam sehingga penulis tidak bisa tidur nyenyak.',
    en:'The old apartment was very close to the station, but car noise late at night kept the writer from sleeping well.',
   },
   optionFeedback:{
    a:{id:'Terbalik! Apartemen LAMA justru hanya 3 menit dari stasiun; yang jauh adalah apartemen baru.',en:'Reversed! The OLD apartment was only 3 minutes from the station; the new one is farther.'},
    b:{id:'Tepat! Kalimat 「夜おそくまで車の音がうるさくて、よく眠れませんでした」 adalah alasan langsung kepindahan.',en:'Correct! Car noise late at night preventing good sleep is the direct reason for moving.'},
    c:{id:'Apartemen baru memang dekat taman, tetapi tidak disebut bahwa tidak adanya taman adalah alasan pindah.',en:'The new apartment is near a park, but lacking a park is not given as the reason for moving.'},
    d:{id:'Harga sewa (家賃) sama sekali tidak disinggung dalam esai.',en:'Rent is never mentioned in the essay.'},
   },
  },
  {
   id:'N4-R02-Q2',
   skill:'detail',
   prompt:'筆者[ひっしゃ]は今[いま]、どうやって駅[えき]まで行[い]っていますか。',
   options:[
    {id:'a',text:'歩[ある]いて二十分[にじゅっぷん]かけて行[い]く'},
    {id:'b',text:'バスで七分[ななふん]ぐらいで行[い]く'},
    {id:'c',text:'自転車[じてんしゃ]で七分[ななふん]ぐらいで行[い]く'},
    {id:'d',text:'歩[ある]いて三分[さんぷん]で行[い]く'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e3'],
   explanation:{
    id:'Sejak bulan lalu penulis memutuskan naik sepeda ke stasiun (自転車で行くことにしました), dan memakan waktu sekitar 7 menit.',
    en:'Since last month, the writer decided to go to the station by bicycle, which takes about 7 minutes.',
   },
   optionFeedback:{
    a:{id:'Itu hanya pada awalnya (最初は). Sejak bulan lalu penulis sudah beralih ke sepeda.',en:'That was only at first. Since last month, the writer switched to cycling.'},
    b:{id:'Teks tidak menyebut bus; kendaraan yang dipakai adalah sepeda (自転車).',en:'A bus is not mentioned; the writer uses a bicycle.'},
    c:{id:'Tepat! 「先月から駅まで自転車で行くことにしました。自転車なら七分ぐらいで着きます」.',en:'Correct! Cycling takes about 7 minutes and has been the routine since last month.'},
    d:{id:'Jalan kaki 3 menit adalah jarak dari apartemen LAMA, bukan yang sekarang.',en:'A 3-minute walk was from the previous apartment, not the current one.'},
   },
  },
  {
   id:'N4-R02-Q3',
   skill:'inference',
   prompt:'下線部[かせんぶ]「前[まえ]よりずっと元気[げんき]になったと思[おも]います」とありますが、どうしてそう思[おも]っていますか。',
   underlineSpanIds:['u1'],
   options:[
    {id:'a',text:'公園[こうえん]で毎日[まいにち]走[はし]っているから'},
    {id:'b',text:'毎日[まいにち]自転車[じてんしゃ]に乗[の]るようになったから'},
    {id:'c',text:'朝[あさ]おそくまで寝[ね]られるようになったから'},
    {id:'d',text:'雨[あめ]の日[ひ]に休[やす]めるようになったから'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['e4','u1'],
   explanation:{
    id:'Kalimat tepat sebelumnya menggunakan 〜おかげで: 「毎日自転車に乗るおかげで、最近は体の調子がよくなりました」 — berkat rutin naik sepeda setiap hari, kondisi tubuh membaik.',
    en:'The sentence right before uses 〜おかげで: thanks to riding a bicycle every day, the writer’s physical condition improved.',
   },
   optionFeedback:{
    a:{id:'Taman memang dekat, tetapi penulis tidak menyebut berlari di taman.',en:'The park is nearby, but the writer never mentions jogging there.'},
    b:{id:'Tepat! Pola 「毎日自転車に乗るおかげで」 menunjukkan sebab langsung peningkatan kebugaran penulis.',en:'Correct! “Thanks to riding a bicycle every day” directly explains the improved health.'},
    c:{id:'Justru awalnya penulis harus bangun lebih pagi karena jauh; yang membuat bugar adalah bersepeda tiap hari.',en:'The passage does not attribute better health to sleeping in; it credits daily cycling.'},
    d:{id:'Hari hujan justru disebut sedikit merepotkan (少し困りますが), bukan sumber kebugaran.',en:'Rainy days are described as slightly inconvenient, not a reason for feeling healthier.'},
   },
  },
  {
   id:'N4-R02-Q4',
   skill:'match',
   prompt:'筆者[ひっしゃ]の考[かんが]えと合[あ]っているものはどれですか。',
   options:[
    {id:'a',text:'雨[あめ]の日[ひ]が大変[たいへん]なので、また駅[えき]の近[ちか]くへ引[ひ]っ越[こ]したい。'},
    {id:'b',text:'駅[えき]から遠[とお]いアパートは良[よ]いところが全[まった]くない。'},
    {id:'c',text:'少[すこ]し不便[ふべん]な日[ひ]もあるが、今[いま]のアパートに満足[まんぞく]している。'},
    {id:'d',text:'前[まえ]のアパートのほうが静[しず]かで住[す]みやすかった。'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e5'],
   explanation:{
    id:'Meskipun hari hujan agak merepotkan, penulis menutup esai dengan 「このアパートに引っ越して本当によかったです」 yang menunjukkan kepuasan kuat.',
    en:'Although rainy days are a bit inconvenient, the writer concludes “I am truly glad I moved to this apartment.”',
   },
   optionFeedback:{
    a:{id:'Penulis memang menyebut hari hujan agak merepotkan, tetapi tidak berniat pindah lagi.',en:'The writer mentions rainy days are a bit troublesome, but has no wish to move back.'},
    b:{id:'Bertentangan dengan teks: apartemen baru tenang di malam hari dan kebiasaan bersepeda membuat tubuh lebih sehat.',en:'Contradicts the essay: the new place is quiet at night and cycling improved the writer’s health.'},
    c:{id:'Tepat! Merangkum tepat kalimat terakhir: ada sedikit kerepotan saat hujan, namun sangat puas pindah ke sini.',en:'Correct! Captures the conclusion accurately: minor trouble on rainy days, yet truly glad to have moved.'},
    d:{id:'Terbalik: apartemen lama justru berisik sampai malam.',en:'Reversed: the previous apartment was the noisy one.'},
   },
  },
 ],
};
