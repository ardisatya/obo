export default {
 id:'N5-R07',
 genre:'short',
 format:'guide',
 unitRange:{from:'U11',to:'U15',label:{id:'Unit 11–15',en:'Units 11–15'}},
 title:{id:'Panduan Penggunaan Ruang Olahraga Kampus',en:'Campus Sports Room Usage Guide'},
 subtitle:{id:'Aturan izin, larangan, dan urutan pemakaian fasilitas olahraga mahasiswa.',en:'Usage rules covering permissions, prohibitions, and step-by-step gym etiquette.'},
 estimatedMinutes:3,
 documentHeader:{
  badge:'ご利用[りよう]案内[あんない]',
  title:'大学[だいがく]スポーツ室[しつ]のルール',
  date:'学生[がくせい]のみなさんへ',
 },
 blocks:[
  {
   type:'paragraph',
   id:'p1',
   spans:[
    {id:'e1',text:'スポーツ室[しつ]を使[つか]う前[まえ]に、入口[いりぐち]の受付[うけつけ]で学生証[がくせいしょう]を見[み]せてから入[はい]ってください。'},
    {id:'e2',text:'中[なか]では運動靴[うんどうぐつ]をはかなければなりませんが、靴[くつ]を忘[わす]れた人[ひと]は受付[うけつけ]で借[か]りることができます。'},
   ],
   translation:{
    id:'Sebelum menggunakan ruang olahraga, tunjukkan kartu mahasiswa di resepsionis pintu masuk terlebih dahulu baru masuk. Di dalam wajib memakai sepatu olahraga, tetapi bagi yang lupa membawa sepatu dapat meminjam di resepsionis.',
    en:'Before using the sports room, please show your student ID at the entrance desk and then go in. You must wear athletic shoes inside, though anyone who forgot their shoes can borrow a pair at the desk.',
   },
  },
  {
   type:'paragraph',
   id:'p2',
   spans:[
    {id:'e3',text:'水[みず]やお茶[ちゃ]は飲[の]んでもいいですが、食[た]べ物[もの]を持[も]ち込[こ]んではいけません。'},
    {id:'e4',text:'また、他[ほか]の人[ひと]が待[ま]っているので、同[おな]じ機械[きかい]を三十分[さんじゅっぷん]以上[いじょう]使[つか]わないでください。'},
    {id:'e5',text:'使[つか]い終[お]わったあとは、タオルで機械[きかい]をふいてから次[つぎ]の人[ひと]にわたしましょう。'},
   ],
   translation:{
    id:'Air putih atau teh boleh diminum, tetapi dilarang membawa masuk makanan. Selain itu, karena ada orang lain yang menunggu, jangan memakai mesin yang sama lebih dari 30 menit. Setelah selesai memakai, lap mesin dengan handuk terlebih dulu sebelum menyerahkannya ke pengguna berikutnya.',
    en:'You may drink water or tea, but you must not bring food inside. Also, since others are waiting, please do not use the same machine for more than 30 minutes. After finishing, wipe down the machine with a towel before passing it to the next person.',
   },
  },
 ],
 glossary:[
  {term:'学生証',reading:'がくせいしょう',meaning:{id:'kartu tanda mahasiswa',en:'student ID card'}},
  {term:'運動靴',reading:'うんどうぐつ',meaning:{id:'sepatu olahraga',en:'athletic shoes; sneakers'}},
  {term:'持ち込む',reading:'もちこむ',meaning:{id:'membawa masuk ke dalam ruangan',en:'to bring in (from outside)'}},
  {term:'機械',reading:'きかい',meaning:{id:'mesin; alat olahraga',en:'machine; gym equipment'}},
 ],
 grammarLinks:[
  {objectiveId:'G077',pattern:'Vてから',note:{id:'Urutan tindakan wajib: tunjukkan kartu dulu baru masuk (見せてから入ってください), lap dulu baru serahkan (ふいてから).',en:'Required sequence of actions: show ID before entering; wipe before handing over.'}},
  {objectiveId:'G084',pattern:'Vてもいいです',note:{id:'Menyatakan hal yang diizinkan di ruangan (水やお茶は飲んでもいいです).',en:'States what is permitted inside (you may drink water or tea).'}},
  {objectiveId:'G086',pattern:'Vてはいけません',note:{id:'Larangan tegas membawa makanan masuk (持ち込んではいけません).',en:'Clear prohibition against bringing food inside.'}},
  {objectiveId:'G088',pattern:'Vなければなりません',note:{id:'Kewajiban memakai sepatu olahraga (はかなければなりません).',en:'Obligation to wear athletic shoes.'}},
 ],
 questions:[
  {
   id:'N5-R07-Q1',
   skill:'detail',
   prompt:'スポーツ室[しつ]の中[なか]でしてもいいことはどれですか。',
   promptTranslation:{id:'Manakah hal yang boleh dilakukan di dalam ruang olahraga?',en:'Which of the following is allowed inside the sports room?'},
   options:[
    {id:'a',text:'パンを食[た]べながら休[やす]むこと'},
    {id:'b',text:'持[も]ってきたお茶[ちゃ]を飲[の]むこと'},
    {id:'c',text:'同[おな]じ機械[きかい]を一時間[いちじかん]使[つか]うこと'},
    {id:'d',text:'ふだんの靴[くつ]のまま運動[うんどう]すること'},
   ],
   correctOptionId:'b',
   evidenceSpanIds:['e3'],
   explanation:{
    id:'Teks menyatakan air dan teh boleh diminum (水やお茶は飲んでもいいです), sedangkan makanan, memakai mesin lebih dari 30 menit, dan tidak memakai sepatu olahraga dilarang.',
    en:'The guide states that water and tea are allowed, while food, using one machine over 30 minutes, and skipping athletic shoes are not permitted.',
   },
   optionFeedback:{
    a:{id:'Makanan dilarang dibawa masuk (食べ物を持ち込んではいけません).',en:'Bringing food inside is prohibited.'},
    b:{id:'Tepat! Minum air putih atau teh secara jelas diperbolehkan.',en:'Correct! Drinking water or tea is explicitly permitted.'},
    c:{id:'Pemakaian satu mesin dibatasi tidak lebih dari 30 menit (三十分以上使わないでください).',en:'One machine may not be used for more than 30 minutes.'},
    d:{id:'Wajib memakai sepatu olahraga; jika lupa, harus meminjam di resepsionis.',en:'Athletic shoes are required; if forgotten, you can borrow a pair at the desk.'},
   },
  },
  {
   id:'N5-R07-Q2',
   skill:'match',
   prompt:'この案内[あんない]の内容[ないよう]と合[あ]っているものはどれですか。',
   promptTranslation:{id:'Manakah pernyataan yang sesuai dengan isi panduan ini?',en:'Which statement matches the contents of this guide?'},
   options:[
    {id:'a',text:'運動靴[うんどうぐつ]を忘[わす]れた日[ひ]は、スポーツ室[しつ]に入[はい]れない。'},
    {id:'b',text:'学生証[がくせいしょう]は運動[うんどう]が終[お]わったあとで見[み]せる。'},
    {id:'c',text:'受付[うけつけ]で学生証[がくせいしょう]を見[み]せれば、靴[くつ]を忘[わす]れても借[か]りて使[つか]える。'},
    {id:'d',text:'機械[きかい]を使[つか]い終[お]わったら、次[つぎ]の人[ひと]がタオルでふく。'},
   ],
   correctOptionId:'c',
   evidenceSpanIds:['e1','e2'],
   explanation:{
    id:'Gabungan kalimat pertama dan kedua: tunjukkan kartu mahasiswa di resepsionis sebelum masuk, dan jika lupa sepatu olahraga bisa meminjam di resepsionis.',
    en:'Combining the first two sentences: show your student ID at the desk before entering, and if you forgot sneakers you can borrow a pair there.',
   },
   optionFeedback:{
    a:{id:'Tidak benar. Orang yang lupa sepatu olahraga bisa meminjam di resepsionis (受付で借りることができます).',en:'False. Anyone who forgot athletic shoes can borrow them at the desk.'},
    b:{id:'Terbalik waktunya! Kartu mahasiswa ditunjukkan SEBELUM masuk (使う前に…見せてから入ってください).',en:'Wrong timing! You show your student ID BEFORE entering.'},
    c:{id:'Tepat! Dua syarat di paragraf 1 cocok sepenuhnya dengan pernyataan ini.',en:'Correct! Both rules in paragraph 1 align with this statement.'},
    d:{id:'Terbalik pelakunya! Pengguna yang baru selesai memakai yang wajib mengelap mesin sebelum menyerahkannya.',en:'Wrong actor! The person finishing must wipe the machine before handing it over.'},
   },
  },
 ],
};
