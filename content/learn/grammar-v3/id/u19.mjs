export default {
 G121:{
  id:'G121',
  strandLabel:'Menyambung Deskripsi · くて & で',
  meaning:{
   heading:'Menyambung dua ciri atau sifat dalam satu kalimat dengan くて dan で.',
   lead:'Daripada memisah deskripsi jadi kalimat pendek (**“Toko ini murah. Enak.”**), sambungkan dengan halus! Aturannya persis dua jalur: **kata sifat い ganti い → くて**, sedangkan **kata sifat な dan nomina tambah で** (**安[やす]くておいしい** = murah dan enak; **静[しず]かできれい** = tenang dan bersih)!',
   beforeAfter:{
    beforeLabel:'Dua kalimat terputus',
    beforeText:'この店[みせ]は安[やす]いです。おいしいです。',
    beforeIsJapanese:true,
    beforeSub:'Toko ini murah. Rasanya enak.',
    afterLabel:'Disambung mulus dengan くて',
    afterJa:'この店[みせ]は==安[やす]くて==、おいしいです。',
    afterSub:'Toko ini murah dan enak.',
   },
   breakdownTitle:'Bedah aturan · bentuk sambung (bentuk て) untuk kata sifat & nomina',
   tokens:[
    {ja:'安[やす]==くて==',role:'Sifat い (い → くて)',literal:'murah dan…',focus:true},
    {ja:'静[しず]か==で==',role:'Sifat な (+ で)',literal:'tenang dan…',focus:true},
    {ja:'日本[にほん]人[じん]==で==',role:'Nomina (+ で)',literal:'orang Jepang dan…',focus:true},
   ],
  },
  formation:{
   heading:'Pakai くて untuk sifat い, dan で untuk sifat な serta nomina.',
   lead:'Satu catatan nuansa yang bikin kalimatmu jauh lebih alami: sambungkan dua ciri yang **senada** (sama-sama positif atau sama-sama negatif, seperti “murah dan enak”). Kalau cirinya **berlawanan** (“mahal tapi enak”), jangan pakai くて/で—pakailah **が** (“tetapi”)!',
   chainTitle:'Perubahan bentuk sambung sifat & nomina',
   chainKind:'transform',
   steps:[
    {form:'Sifat い',label:'広[ひろ]い → 広[ひろ]==くて== · いい → ==よくて=='},
    {form:'Sifat な',label:'親切[しんせつ] → 親切[しんせつ]==で=='},
    {form:'Nomina',label:'学生[がくせい] → 学生[がくせい]==で==',focus:true},
   ],
   tables:[
    {
     heading:'Contoh sambungan くて & で (termasuk kala lampau di akhir)',
     headers:['Jenis awal','Contoh kalimat','Arti'],
     rows:[
      {cells:['Sifat い → くて','この部屋[へや]は==広[ひろ]くて==、明[あか]るいです。','Kamar ini luas dan terang.'],jaCols:[1]},
      {cells:['いい → よくて','あの先生[せんせい]は頭[あたま]が==よくて==、優[やさ]しいです。','Guru itu pintar dan baik hati.'],jaCols:[1],badge:{text:'Khusus!',tone:'sand'}},
      {cells:['Sifat な → で','奈良[なら]は==静[しず]かで==、きれいな町[まち]です。','Nara adalah kota yang tenang dan indah.'],jaCols:[1],badge:{text:'な → で',tone:'mint'}},
      {cells:['Nomina → で','アリさんは==大学生[だいがくせい]で==、二十歳[はたち]です。','Ari adalah mahasiswa dan berusia 20 tahun.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'京都[きょうと]はどうでしたか。',translation:'Kyoto kemarin gimana?'},
    {speaker:'B',ja:'とても==きれいで==、楽[たの]しかったです。',translation:'Sangat indah dan menyenangkan.'},
   ],
  },
  examples:{
   heading:'Kala kalimat (sekarang / lampau) cukup ditaruh di kata sifat paling belakang!',
   lead:'Hebatnya lagi, kamu bebas **mencampur sifat い dan sifat な** dalam satu kalimat—cukup ikut jenis kata yang berdiri di depan (**安[やす]くて便利[べんり]です** = murah dan praktis; **親切[しんせつ]で優[やさ]しい人[ひと]** = orang yang ramah dan baik hati).',
   sentence:{
    label:'Kalimat · Memperkenalkan teman',
    ja:'ミラーさんは==元気[げんき]で==、とても面白[おもしろ]い人[ひと]です。',
    translation:'Pak Miller orang yang ceria dan sangat menyenangkan.',
    note:'元気[げんき] (sifat な) berubah jadi 元気[げんき]で sebelum disambung ke 面白[おもしろ]い人[ひと].',
   },
   dialogue:{
    label:'Percakapan · Rekomendasi tas baru',
    turns:[
     {speaker:'A',ja:'そのかばん、いいですね！',translation:'Tasmu bagus banget!'},
     {speaker:'B',ja:'ありがとう！==軽[かる]くて==、とても丈夫[じょうぶ]ですよ。',translation:'Makasih! Ringan dan kuat banget lho.'},
    ],
    note:'軽[かる]い (sifat い) → 軽[かる]くて + 丈夫[じょうぶ] (sifat な).',
   },
   reading:{
    label:'Bacaan singkat · Tentang kafe favoritku',
    ja:'駅[えき]の近[ちか]くに大好[だいす]きなカフェがあります。お店[みせ]は==静[しず]かで==、きれいです。コーヒーは==安[やす]くて==、とてもおいしいです。店員[てんいん]さんも==親切[しんせつ]で==、優[やさ]しいです。',
    translation:'Di dekat stasiun ada kafe favorit saya. Tempatnya tenang dan bersih. Kopinya murah dan sangat enak. Stafnya juga ramah dan baik hati.',
    note:'静[しず]かで, 安[やす]くて, 親切[しんせつ]で—tiga sambungan yang membuat deskripsi mengalir lancar.',
   },
   comparison:{
    heading:'Ciri senada (くて / で) vs Ciri kontras (が / でも)',
    leftLabel:'Senada → くて / で',
    rightLabel:'Berlawanan → が (“tetapi”)',
    rows:[
     {aspect:'Hubungan',left:'Positif + Positif, atau Negatif + Negatif',right:'**Positif ↔ Negatif** (kontras)'},
     {aspect:'Contoh',left:'==安[やす]くて==、おいしいです。',right:'高[たか]いです==が==、おいしいです。',ja:true},
     {aspect:'Arti',left:'Murah dan enak.',right:'Mahal, tetapi enak.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'きれい memakai きれいで, bukan きれくて',
     wrong:'この町[まち]はきれくて、静[しず]かです。',
     right:'この町[まち]は==きれいで==、静[しず]かです。',
     reason:'Karena **きれい** adalah kata sifat な, bentuk sambungnya wajib **きれいで**, bukan きれくて.',
    },
    {
     kind:'boundary',
     badge:'Ciri berlawanan pakai が, bukan くて',
     wrong:'高[たか]くておいしいです。',
     right:'高[たか]いです==が==、おいしいです。',
     reason:'Mahal (negatif) dan enak (positif) saling berkontras—hubungkan dengan **が** (“tetapi”), bukan くて.',
    },
   ],
  },
  writing:{
   heading:'Coba deskripsikan dua hal dengan sambungan くて dan で.',
   prompt:'Tulis 2 kalimat memakai い-adj くて dan な-adj / N で tentang tempat favorit atau orang yang kamu kenal.',
   aids:[
    {ja:'安[やす]くて',meaning:'murah dan…'},
    {ja:'広[ひろ]くて',meaning:'luas dan…'},
    {ja:'静[しず]かで',meaning:'tenang dan…'},
    {ja:'親切[しんせつ]で',meaning:'ramah dan…'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan くて untuk sifat い (いい → よくて) dan で untuk sifat な/nomina (きれい → きれいで).',
    'Menyambungkan dua ciri yang senada (memakai が bila kontras).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sifat い',value:'い → ==くて== (広[ひろ]==くて== · いい→==よくて==)',isJa:true},
    {key:'Sifat な',value:'akar + ==で== (静[しず]か==で== · きれい==で==)',isJa:true},
    {key:'Nomina',value:'N + ==で== (学生[がくせい]==で==)',isJa:true},
    {key:'Kalau kontras',value:'Ganti pakai ==が== (“tetapi”)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Hafalkan **いい → よくて** dan **きれい → きれいで**, serta pakai **が** (bukan くて/で) bila dua sifatnya saling bertentangan.',
   reminder:{ja:'この店[みせ]は==安[やす]くて==、とてもおいしいです。',translation:'Toko ini murah dan sangat enak.'},
   relatedTitle:'Pola penyambung lainnya',
   related:[
    {ja:'〜が (逆接[ぎゃくせつ])',meaning:'tetapi (untuk dua hal kontras)'},
    {ja:'V て、V ます',meaning:'menyambung dua kata kerja'},
    {ja:'い-adj + N / な-adj な + N',meaning:'kata sifat di depan nomina'},
   ],
  },
  practiceLead:'Pilih くて (sifat い, いい→よくて) vs で (sifat な & nomina, きれい→きれいで), dan pastikan kedua ciri senada.',
 },

 G122:{
  id:'G122',
  strandLabel:'Pengalaman Hidup · Pernah (たことがある)',
  meaning:{
   heading:'Menceritakan pengalaman (“pernah / belum pernah”) dengan V たことがあります.',
   lead:'Mau cerita **“Saya pernah ke Jepang”** atau bertanya **“Kamu pernah makan natto nggak?”**? Ambil **bentuk た** kata kerjamu lalu tempelkan **ことがあります** (“ada hal pernah dilakukan”)! Negatifnya tinggal ganti jadi **ことがありません** (“belum pernah”).',
   beforeAfter:{
    beforeLabel:'Kejadian lampau biasa (～ました)',
    beforeText:'日本[にほん]へ行[い]きました。',
    beforeIsJapanese:true,
    beforeSub:'Saya pergi ke Jepang. (Menyebut satu kejadian tertentu)',
    afterLabel:'Pengalaman hidup (V たことがあります)',
    afterJa:'日本[にほん]へ==行[い]ったことがあります==。',
    afterSub:'Saya pernah pergi ke Jepang.',
   },
   breakdownTitle:'Bedah kalimat · bentuk た + ことがあります (pernah)',
   tokens:[
    {ja:'富士山[ふじさん]に',role:'Objek pengalaman',literal:'ke Gunung Fuji'},
    {ja:'登[のぼ]==った==',role:'Bentuk た (wajib!)',literal:'mendaki'},
    {ja:'==ことがあります==',role:'“Pernah”',literal:'ada pengalaman',focus:true},
   ],
  },
  formation:{
   heading:'Tambahkan ことがあります setelah bentuk た.',
   lead:'Dua hal penting untuk pola ini: (1) kata kerjanya **wajib bentuk た**, bukan bentuk kamus (**V ることがあります** artinya jadi “kadang-kadang”, bukan “pernah”! ); (2) **あります** tetap sekarang (jangan diubah jadi ありました untuk bilang “pernah”)!',
   chainTitle:'Bentuk kamus → V たことがあります',
   chainKind:'transform',
   steps:[
    {form:'Bentuk kamus',label:'食[た]べる / 行[い]く'},
    {form:'Bentuk た',label:'食[た]べた / 行[い]った'},
    {form:'V ==たことがあります / ありません==',label:'食[た]べたことがあります / 行[い]ったことがありません',focus:true},
   ],
   tables:[
    {
     heading:'Tanya–jawab pengalaman dengan V たことがあります',
     headers:['Fungsi','Contoh kalimat','Arti'],
     rows:[
      {cells:['Pernah','すしを==作[つく]ったことがあります==。','Saya pernah membuat sushi.'],jaCols:[1]},
      {cells:['Dengan frekuensi','沖縄[おきなわ]へ二回[にかい]==行[い]ったことがあります==。','Saya pernah pergi ke Okinawa dua kali.'],jaCols:[1],badge:{text:'Frekuensi',tone:'mint'}},
      {cells:['Belum pernah','まだ雪[ゆき]を==見[み]たことがありません==。','Saya belum pernah melihat salju.'],jaCols:[1]},
      {cells:['Tidak pernah sama sekali','一度[いちど]も==乗[の]ったことがありません==。','Saya belum pernah naik sekali pun.'],jaCols:[1],badge:{text:'一度[いちど]も',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'納豆[なっとう]を==食[た]べたことがありますか==。',translation:'Kamu pernah makan natto belum?'},
    {speaker:'B',ja:'はい、一度[いちど]==食[た]べたことがあります==。',translation:'Ya, pernah makan satu kali.'},
   ],
  },
  examples:{
   heading:'Pembuka obrolan paling seru tentang perjalanan, kuliner, dan pengalaman unik.',
   lead:'Ingat cakupan waktunya: **V たことがあります** dipakai untuk **pengalaman dalam rentang hidup** (misalnya pernah ke luar negeri, pernah naik Shinkansen)—bukan untuk hal rutin baru kemarin (untuk kemarin, cukup pakai ました biasa)!',
   sentence:{
    label:'Kalimat · Cerita perjalanan',
    ja:'私[わたし]は北海道[ほっかいどう]へ==行[い]ったことがあります==。',
    translation:'Saya pernah pergi ke Hokkaido.',
    note:'行[い]く → 行[い]った + ことがあります.',
   },
   dialogue:{
    label:'Percakapan · Bertanya pengalaman menonton kabuki',
    turns:[
     {speaker:'A',ja:'歌舞伎[かぶき]を==見[み]たことがありますか==。',translation:'Apakah kamu pernah menonton kabuki?'},
     {speaker:'B',ja:'いいえ、まだ一度[いちど]も==見[み]たことがありません==。ぜひ見[み]てみたいです！',translation:'Belum, saya belum pernah menontonnya sekali pun. Pengin banget coba lihat!'},
    ],
    note:'一度[いちど]も + ことがありません (“belum pernah sekali pun”) terdengar sangat natural.',
   },
   reading:{
    label:'Bacaan singkat · Pengalaman kuliner Jepang',
    ja:'私[わたし]はすしもラーメンも==食[た]べたことがあります==。去年[きょねん]はたこ焼[や]きも自分[じぶん]で==作[つく]ったことがあります==。でも、まだふぐは==食[た]べたことがありません==。',
    translation:'Saya pernah makan sushi maupun ramen. Tahun lalu saya juga pernah membuat takoyaki sendiri. Tapi ikan fugu masih belum pernah saya coba.',
    note:'Semua pengalaman positif memakai たことがあります, sedangkan yang belum pernah memakai まだ〜たことがありません.',
   },
   comparison:{
    heading:'V たことがあります (“pernah”) vs V ることがあります (“kadang-kadang”)',
    leftLabel:'V たことがあります',
    rightLabel:'V ることがあります',
    rows:[
     {aspect:'Bentuk verba',left:'**Bentuk た** (行[い]った)',right:'**Bentuk kamus** (行[い]く)'},
     {aspect:'Makna',left:'**Pernah** mengalami (pengalaman hidup)',right:'**Kadang-kadang** terjadi (kebiasaan sesekali)'},
     {aspect:'Contoh',left:'東京[とうきょう]へ==行[い]ったことがあります==。',right:'たまに東京[とうきょう]へ==行[い]くことがあります==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai bentuk kamus untuk “pernah”',
     wrong:'馬[うま]に乗[の]ることがあります。',
     right:'馬[うま]に==乗[の]ったことがあります==。',
     reason:'Untuk menyatakan pengalaman hidup (“pernah menunggang kuda”), wajib memakai **bentuk た** (**乗[の]ったことがあります**).',
    },
    {
     kind:'error',
     badge:'Akhiran tetap あります, bukan ありました',
     wrong:'日本[にほん]へ行[い]ったことがありました。',
     right:'日本[にほん]へ==行[い]ったことがあります==。',
     reason:'Yang lampau cukup kata kerja di depan (行[い]った); penutupnya tetap **あります** karena pengalaman itu kamu miliki sekarang.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan satu hal yang pernah dan satu hal yang belum pernah kamu alami.',
   prompt:'Tulis 2 kalimat: satu dengan V たことがあります dan satu dengan V たことがありません.',
   aids:[
    {ja:'行[い]ったことがあります',meaning:'pernah pergi'},
    {ja:'食[た]べたことがあります',meaning:'pernah makan'},
    {ja:'見[み]たことがありません',meaning:'belum pernah melihat'},
    {ja:'一度[いちど]も〜ありません',meaning:'belum pernah sekali pun'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan bentuk た yang tepat sebelum ことがあります / ことがありません.',
    'Mempertahankan penutup あります / ありません (tidak mengubahnya ke ありました).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pernah',value:'V (bentuk た) + ==ことがあります==',isJa:true},
    {key:'Belum pernah',value:'V (bentuk た) + ==ことがありません==',isJa:true},
    {key:'Tanya',value:'V (bentuk た) + ==ことがありますか==',isJa:true},
    {key:'Sekali pun tidak',value:'一度[いちど]も V ==たことがありません==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Wajib pakai **bentuk た** (bukan kamus!) dan pertahankan penutup **あります / ありません** (jangan ありました).',
   reminder:{ja:'日本[にほん]へ==行[い]ったことがありますか==。',translation:'Apakah kamu pernah pergi ke Jepang?'},
   relatedTitle:'Pola dengan bentuk た',
   related:[
    {ja:'V た後[あと]で',meaning:'sesudah melakukan V'},
    {ja:'V た + N',meaning:'nomina dengan klausa lampau'},
    {ja:'V たり、V たりします',meaning:'menyebut contoh kegiatan'},
   ],
  },
  practiceLead:'Bentuk kata kerja ke bentuk た lalu sambung ke ことがあります / ことがありません (tanpa mengubah あります jadi lampau).',
 },

 G123:{
  id:'G123',
  strandLabel:'Urutan Waktu · Sesudah (V た後[あと]で)',
  meaning:{
   heading:'Menyatakan urutan “sesudah melakukan V₁, melakukan V₂” dengan V₁た後[あと]で.',
   lead:'Selain V てから (Unit 12), bahasa Jepang punya pasangan persis dari V る前[まえ]に (“sebelum”) yaitu **V た後[あと]で** (“sesudah”)! Kuncinya gampang diingat: sebelum pakai **bentuk kamus** (食[た]べる前[まえ]に), sesudah pakai **bentuk た** (**食[た]べた後[あと]で**), dan baca kanjinya **あとで**!',
   beforeAfter:{
    beforeLabel:'Sebelum melakukan V (V る前[まえ]に)',
    beforeText:'寝[ね]る前[まえ]に、歯[は]を磨[みが]きます。',
    beforeIsJapanese:true,
    beforeSub:'Sebelum tidur, saya menyikat gigi.',
    afterLabel:'Sesudah melakukan V (V た後[あと]で)',
    afterJa:'ご飯[はん]を==食[た]べた後[あと]で==、歯[は]を磨[みが]きます。',
    afterSub:'Sesudah makan, saya menyikat gigi.',
   },
   breakdownTitle:'Bedah kalimat · V₁ (bentuk た) + 後[あと]で + V₂',
   tokens:[
    {ja:'仕事[しごと]が終[お]わ==った==',role:'Aksi 1 (bentuk た)',literal:'pekerjaan selesai'},
    {ja:'==後[あと]で==、',role:'“Sesudah” (baca: あとで)',literal:'sesudah',focus:true},
    {ja:'友達[ともだち]と会[あ]います',role:'Aksi 2',literal:'bertemu teman'},
   ],
  },
  formation:{
   heading:'Gunakan bentuk た atau N の tepat sebelum 後[あと]で.',
   lead:'Sangat fleksibel: kalau depannya **kata kerja**, wajib **bentuk た** (**見[み]た後[あと]で**); kalau depannya **kata benda acara/kegiatan**, cukup tambah **の** (**授業[じゅぎょう]の後[あと]で** = sesudah kelas, **食事[しょくじ]の後[あと]で** = sesudah makan)!',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'V (bentuk た) / N の',label:'食[た]べた / 仕事[しごと]の'},
    {form:'==後[あと]で==、',label:'“Sesudah” (あとで)',focus:true},
    {form:'V₂ (aksi sesudahnya)',label:'薬[くすり]を飲[の]みます'},
   ],
   workedParts:['運動[うんどう]した','==後[あと]で==、','シャワーを浴[あ]びます。'],
   workedTranslation:'Sesudah berolahraga, saya mandi shower.',
   tables:[
    {
     heading:'Pemakaian V た後[あと]で & N の後[あと]で di keseharian',
     headers:['Bentuk depan','Contoh kalimat','Arti'],
     rows:[
      {cells:['V (bentuk た)','薬[くすり]はご飯[はん]を==食[た]べた後[あと]で==飲[の]んでください。','Obat tolong diminum sesudah makan.'],jaCols:[1],badge:{text:'Kesehatan',tone:'mint'}},
      {cells:['V (bentuk た) lampau','映画[えいが]を==見[み]た後[あと]で==、カフェへ行[い]きました。','Sesudah menonton film, kami pergi ke kafe.'],jaCols:[1]},
      {cells:['Nomina + の','==仕事[しごと]の後[あと]で==、一緒[いっしょ]に飲[の]みに行[い]きませんか。','Sesudah kerja, mau pergi minum bareng?'],jaCols:[1],badge:{text:'N の後[あと]で',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'いつこの薬[くすり]を飲[の]みますか。',translation:'Kapan saya minum obat ini?'},
    {speaker:'B',ja:'食事[しょくじ]を==した後[あと]で==、飲[の]んでください。',translation:'Tolong diminum sesudah makan ya.'},
   ],
  },
  examples:{
   heading:'Sangat jelas untuk jadwal obat, rencana sesudah kelas, dan cerita kronologis.',
   lead:'Perhatikan perbedaan bacaan kanji dari Unit 14: **後[うし]ろ** = di belakang (posisi ruang), sedangkan **後[あと]で** = sesudah (urutan waktu)!',
   sentence:{
    label:'Kalimat · Petunjuk dokter / apoteker',
    ja:'朝[あさ]ごはんを==食[た]べた後[あと]で==、この薬[くすり]を飲[の]んでください。',
    translation:'Sesudah sarapan, tolong minum obat ini.',
    note:'Sangat umum di instruksi kesehatan dan rutinitas harian.',
   },
   dialogue:{
    label:'Percakapan · Mengajak makan sepulang kelas',
    turns:[
     {speaker:'A',ja:'==授業[じゅぎょう]の後[あと]で==、ラーメンを食[た]べに行[い]きませんか。',translation:'Sesudah kelas, mau pergi makan ramen bareng?'},
     {speaker:'B',ja:'いいですね！図書館[としょかん]に本[ほん]を==返[かえ]した後[あと]で==、行[い]きましょう。',translation:'Asyik! Sesudah saya mengembalikan buku ke perpustakaan, ayo berangkat.'},
    ],
    note:'Menunjukkan kedua cara sambung berdampingan: 授業[じゅぎょう]の後[あと]で (nomina) dan 返[かえ]した後[あと]で (V た).',
   },
   reading:{
    label:'Bacaan singkat · Rutinitas sepulang kerja',
    ja:'毎日[まいにち]、==仕事[しごと]の後[あと]で==ジムへ行[い]きます。一時間[いちじかん]ぐらい==運動[うんどう]した後[あと]で==、うちへ帰[かえ]ります。お風呂[ふろ]に==入[はい]った後[あと]で==、晩[ばん]ごはんを食[た]べます。',
    translation:'Setiap hari sesudah kerja saya pergi ke gym. Sesudah berolahraga sekitar satu jam, saya pulang ke rumah. Sesudah mandi berendam, saya makan malam.',
    note:'Kala keseluruhan (sekarang/rutin) tetap ditentukan oleh kata kerja paling akhir (帰[かえ]ります, 食[た]べます), meski V₁ selalu berbentuk た!',
   },
   comparison:{
    heading:'V る前[まえ]に (“sebelum”) vs V た後[あと]で (“sesudah”)',
    leftLabel:'V る前[まえ]に',
    rightLabel:'V た後[あと]で',
    rows:[
     {aspect:'Bentuk verba',left:'**Bentuk kamus** (食[た]べる前[まえ]に)',right:'**Bentuk た** (食[た]べた後[あと]で)',ja:true},
     {aspect:'Partikel',left:'Selalu **に** (前[まえ]==に==)',right:'Selalu **で** (後[あと]==で==)',ja:true},
     {aspect:'Dengan nomina',left:'N の前[まえ]に (食事[しょくじ]の前[まえ]に)',right:'N の後[あと]で (食事[しょくじ]の後[あと]で)',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Sebelum 後で wajib bentuk た, bukan kamus',
     wrong:'ご飯[はん]を食[た]べる後[あと]で寝[ね]ます。',
     right:'ご飯[はん]を==食[た]べた後[あと]で==寝[ね]ます。',
     reason:'Berbeda dengan 前[まえ]に yang memakai bentuk kamus, **後[あと]で** wajib didahului **bentuk た** (**食[た]べた後[あと]で**).',
    },
    {
     kind:'error',
     badge:'Lupa の setelah nomina',
     wrong:'仕事[しごと]後[あと]で会[あ]いましょう。',
     right:'仕事[しごと]==の後[あと]で==会[あ]いましょう。',
     reason:'Setelah nomina (仕事[しごと], 授業[じゅぎょう], 会議[かいぎ]), wajib sisipkan **の** sebelum 後[あと]で.',
    },
   ],
  },
  writing:{
   heading:'Coba tulis dua rencana urutan kegiatanmu dengan V た後[あと]で / N の後[あと]で.',
   prompt:'Tulis 2 kalimat: satu dengan V た後[あと]で dan satu dengan N の後[あと]で.',
   aids:[
    {ja:'食[た]べた後[あと]で',meaning:'sesudah makan'},
    {ja:'終[お]わった後[あと]で',meaning:'sesudah selesai'},
    {ja:'仕事[しごと]の後[あと]で',meaning:'sesudah kerja'},
    {ja:'授業[じゅぎょう]の後[あと]で',meaning:'sesudah kelas'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan bentuk た (bukan kamus atau ます) sebelum 後[あと]で.',
    'Menyertakan の setelah nomina (N の後[あと]で) dan memakai partikel で.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Dengan verba',value:'V (bentuk た) + ==後[あと]で==',isJa:true},
    {key:'Dengan nomina',value:'N + ==の後[あと]で==',isJa:true},
    {key:'Bacaan kanji',value:'後[あと]で = ==あとで== (bukan うしろ!)',isJa:true},
    {key:'Kebalikan',value:'V (kamus) + ==前[まえ]に== (“sebelum”)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu pakai **bentuk た** (bukan kamus) sebelum **後[あと]で**, sertakan **の** setelah nomina, dan baca **あとで**.',
   reminder:{ja:'ご飯[はん]を==食[た]べた後[あと]で==、薬[くすり]を飲[の]んでください。',translation:'Sesudah makan, tolong minum obatnya.'},
   relatedTitle:'Pasangan urutan waktu',
   related:[
    {ja:'V る前[まえ]に',meaning:'sebelum melakukan V'},
    {ja:'V てから',meaning:'setelah selesai V₁, baru V₂'},
    {ja:'V て、V ます',meaning:'rangkaian kegiatan biasa'},
   ],
  },
  practiceLead:'Ubah kata kerja ke bentuk た sebelum 後[あと]で (atau N の後[あと]で), dan bedakan dari pasangan V る前[まえ]に.',
 },

 G124:{
  id:'G124',
  strandLabel:'Kontras & Pembuka · 〜が',
  meaning:{
   heading:'Menghubungkan dua hal yang berlawanan (“… tetapi …”) atau membuka permintaan sopan dengan 〜が.',
   lead:'**〜が** di tengah kalimat punya dua keajaiban besar: pertama, menyambung dua hal yang **berkontras** (**高[たか]いですが、おいしいです** = mahal tapi enak); kedua, sebagai **pembuka sopan** sebelum bertanya atau meminta tolong (**すみませんが、ちょっと…** = “Maaf, tapi bolehkah…”)!',
   beforeAfter:{
    beforeLabel:'Dua kalimat terputus dengan でも',
    beforeText:'この店[みせ]は高[たか]いです。でも、おいしいです。',
    beforeIsJapanese:true,
    beforeSub:'Toko ini mahal. Tapi enak.',
    afterLabel:'Menyatu mulus dalam satu kalimat dengan が',
    afterJa:'この店[みせ]は高[たか]いです==が==、おいしいです。',
    afterSub:'Toko ini mahal, tetapi enak.',
   },
   breakdownTitle:'Bedah kalimat · klausa 1 + が (“tetapi”) + klausa 2',
   tokens:[
    {ja:'日本語[にほんご]は難[むずか]しいです',role:'Klausa 1',literal:'bahasa Jepang sulit'},
    {ja:'==が==、',role:'Kontras “tetapi”',literal:'tetapi',focus:true},
    {ja:'とても面白[おもしろ]いです',role:'Klausa 2 (kontras)',literal:'sangat menarik'},
   ],
  },
  formation:{
   heading:'Tambahkan が di akhir klausa pertama sebelum klausa berikutnya.',
   lead:'Gaya di kedua sisi sebaiknya sejajar: jika belakangnya sopan (**ます/です**), depannya juga sopan (**〜ますが / 〜ですが**). Selain kontras, **すみませんが、…** dan **失礼[しつれい]ですが、…** (“Maaf lancang, tapi…”) adalah pembuka sopan paling berharga di Jepang!',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Klausa 1 (Sopan / Biasa)',label:'高[たか]いです / すみません'},
    {form:'==が==、',label:'“Tetapi” / pembuka lembut',focus:true},
    {form:'Klausa 2',label:'おいしいです / 質問[しつもん]があります'},
   ],
   workedParts:['少[すこ]し遠[とお]いです','==が==、','とてもきれいな公園[こうえん]です。'],
   workedTranslation:'Agak jauh, tetapi tamannya sangat indah.',
   tables:[
    {
     heading:'Dua peran utama 〜が dalam bahasa Jepang',
     headers:['Peran','Contoh kalimat','Arti'],
     rows:[
      {cells:['Kontras (tetapi)','体[からだ]は小[ちい]さいです==が==、とても元気[げんき]です。','Badannya kecil, tetapi sangat lincah.'],jaCols:[1]},
      {cells:['Pembuka sopan','==すみませんが==、駅[えき]はどこですか。','Permisi, stasiun ada di mana ya?'],jaCols:[1],badge:{text:'Sopan',tone:'mint'}},
      {cells:['Memperkenalkan topik','==失礼[しつれい]ですが==、お名前[なまえ]は何[なん]ですか。','Maaf bertanya, nama Anda siapa?'],jaCols:[1],badge:{text:'Halus',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'日本[にほん]の生活[せいかつ]はどうですか。',translation:'Kehidupan di Jepang gimana?'},
    {speaker:'B',ja:'まだ少[すこ]し大変[たいへん]です==が==、毎日[まいにち]楽[たの]しいです。',translation:'Masih agak berat, tapi setiap hari menyenangkan.'},
   ],
  },
  examples:{
   heading:'Jauh lebih halus daripada memutus kalimat—kunci percakapan sopan di Jepang.',
   lead:'Perhatikan juga: kadang orang Jepang menggantung kalimat di **〜が…** saat menolak secara halus (**行[い]きたいんですが…** = “Sebenarnya saya ingin pergi, tapi…”), membiarkan lawan bicara menangkap maksudnya tanpa terdengar kasar!',
   sentence:{
    label:'Kalimat · Pembuka sopan saat bertanya jalan',
    ja:'==すみませんが==、この漢字[かんじ]の読[よ]み方[かた]を教[おし]えてください。',
    translation:'Permisi, tolong beri tahu cara membaca kanji ini.',
    note:'すみませんが di depan membuat permintaan てください terdengar sangat halus dan hormat.',
   },
   dialogue:{
    label:'Percakapan · Menanyakan kabar & kondisi tubuh',
    turns:[
     {speaker:'A',ja:'熱[ねつ]はもう下[さ]がりましたか。',translation:'Demammu sudah turun?'},
     {speaker:'B',ja:'はい、熱[ねつ]は下[さ]がりました==が==、まだ少[すこ]しせきが出[で]ます。',translation:'Ya, demamnya sudah turun, tapi masih agak batuk.'},
    ],
    note:'Menyambung kemajuan positif dan keluhan yang tersisa secara rapi dengan が.',
   },
   reading:{
    label:'Bacaan singkat · Kesan pertama kota baruku',
    ja:'この町[まち]はとても静[しず]かです==が==、駅[えき]の近[ちか]くはにぎやかです。家賃[やちん]は少[すこ]し高[たか]いです==が==、部屋[へや]が広[ひろ]くて住[す]みやすいです。',
    translation:'Kota ini sangat tenang, tetapi dekat stasiun ramai. Uang sewanya agak mahal, tetapi kamarnya luas dan nyaman ditinggali.',
    note:'Perhatikan kontras jernih memakai が di kedua kalimat, dipadu dengan 広[ひろ]くて (senada) di akhir.',
   },
   comparison:{
    heading:'〜が (dalam satu kalimat) vs でも (awal kalimat baru)',
    leftLabel:'Klausa 1 + が、Klausa 2',
    rightLabel:'Kalimat 1。でも、Kalimat 2',
    rows:[
     {aspect:'Posisi',left:'**Di ujung klausa pertama** (satu kalimat)',right:'**Di awal kalimat kedua** (setelah titik)'},
     {aspect:'Nada',left:'Lebih rapi, mengalir, & cocok untuk pembuka sopan',right:'Lebih tegas & menonjolkan pembalikan'},
     {aspect:'Contoh',left:'高[たか]いです==が==、おいしいです。',right:'高[たか]いです。==でも==、おいしいです。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan dobel が dan でも sekaligus',
     wrong:'高[たか]いですが、でもおいしいです。',
     right:'高[たか]いです==が==、おいしいです。',
     reason:'**が** dan **でも** sama-sama berarti “tetapi”—pilih salah satu saja, jangan dipakai berbarengan!',
    },
    {
     kind:'error',
     badge:'Dalam bentuk biasa, nomina/な pakai だが (atau ですが)',
     wrong:'静[しず]かが、少[すこ]し遠[とお]いです。',
     right:'静[しず]か==ですが==、少[すこ]し遠[とお]いです。',
     reason:'Setelah kata sifat な atau nomina, wajib ada **です** (sopan) atau **だ** (biasa) sebelum が (**静[しず]かですが**).',
    },
   ],
  },
  writing:{
   heading:'Coba buat satu kalimat kontras dan satu pembuka sopan dengan 〜が.',
   prompt:'Tulis 2 kalimat memakai 〜が: satu kontras (“… tetapi …”) dan satu permintaan sopan diawali すみませんが.',
   aids:[
    {ja:'〜ですが、',meaning:'… tetapi,'},
    {ja:'〜ますが、',meaning:'… tetapi, (verba)'},
    {ja:'すみませんが、',meaning:'maaf/permisi, …'},
    {ja:'難[むずか]しいですが、面白[おもしろ]いです',meaning:'sulit tapi menarik'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menyertakan です/ます (atau bentuk biasa lengkap) tepat sebelum が.',
    'Tidak menggandakan が dengan でも dalam satu sambungan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Kontras',value:'Klausa 1 (です/ます) + ==が==、Klausa 2',isJa:true},
    {key:'Pembuka sopan',value:'==すみませんが==、… / ==失礼[しつれい]ですが==、…',isJa:true},
    {key:'Sifat な / N',value:'静[しず]か==ですが== / 雨[あめ]==ですが== (wajib です/だ)',isJa:true},
    {key:'Jangan dobel',value:'Pilih ==が== ATAU ==でも== (bukan keduanya!)'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan menggabungkan **が** dan **でも** sekaligus, dan jangan lupa **です / だ** setelah nomina atau kata sifat な sebelum が.',
   reminder:{ja:'日本語[にほんご]は難[むずか]しいです==が==、とても面白[おもしろ]いです。',translation:'Bahasa Jepang sulit, tetapi sangat menarik.'},
   relatedTitle:'Pola penghubung klausa',
   related:[
    {ja:'い-adj くて / な-adj で',meaning:'menyambung dua ciri senada'},
    {ja:'〜から (理由[りゆう])',meaning:'karena … (sebab-akibat)'},
    {ja:'V てください',meaning:'permintaan sopan setelah すみませんが'},
   ],
  },
  practiceLead:'Gunakan 〜が untuk kontras dalam satu kalimat maupun pembuka sopan (すみませんが), tanpa mendobelnya dengan でも.',
 },

 G125:{
  id:'G125',
  strandLabel:'Partikel Pembatas · Hanya (だけ)',
  meaning:{
   heading:'Membatasi jumlah atau pilihan (“hanya / cuma …”) dengan N / Angka + だけ.',
   lead:'Mau bilang **“Saya cuma punya 500 yen”**, **“Hari Minggu saja saya libur”**, atau **“Cukup lihat saja”**? Tempelkan **だけ** tepat di belakang benda, angka, atau kata kerjanya—dan kalimatnya tetap **positif** (berbeda dengan しか yang wajib negatif)!',
   beforeAfter:{
    beforeLabel:'Tanpa pembatasan',
    beforeText:'日曜日[にちようび]に休[やす]みます。',
    beforeIsJapanese:true,
    beforeSub:'Saya libur pada hari Minggu.',
    afterLabel:'Dibatasi dengan だけ (“hanya”)',
    afterJa:'日曜日[にちようび]==だけ==休[やす]みます。',
    afterSub:'Saya hanya libur pada hari Minggu.',
   },
   breakdownTitle:'Bedah kalimat · だけ menempel langsung di belakang hal yang dibatasi',
   tokens:[
    {ja:'水[みず]==だけ==',role:'Yang dibatasi (“hanya air”)',literal:'hanya air',focus:true},
    {ja:'飲[の]みました',role:'Predikat (positif!)',literal:'minum (lampau)'},
   ],
  },
  formation:{
   heading:'Tambahkan だけ setelah nomina, jumlah, atau verba.',
   lead:'Kabar gembira soal partikel: **だけ** sangat ramah! Setelah **だけ**, partikel **は, が, を** biasanya langsung digantikan atau boleh dihilangkan (**コーヒーだけ飲[の]みます**), sedangkan **に, で, から** biasa dipertahankan (**東京[とうきょう]だけに行[い]きました** atau **東京[とうきょう]にだけ行[い]きました**).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Nomina / Angka / V biasa',label:'一[ひと]つ / 野菜[やさい] / 見[み]る'},
    {form:'==だけ==',label:'“Hanya / cuma”',focus:true},
    {form:'Predikat positif',label:'食[た]べました / です'},
   ],
   workedParts:['時間[じかん]がありませんから、十分[じゅっぷん]','==だけ==','話[はな]しましょう。'],
   workedTranslation:'Karena tidak ada waktu, ayo kita bicara sepuluh menit saja.',
   tables:[
    {
     heading:'Berbagai pemakaian だけ di keseharian',
     headers:['Yang dibatasi','Contoh kalimat','Arti'],
     rows:[
      {cells:['Benda / menu','朝[あさ]はコーヒー==だけ==飲[の]みます。','Pagi saya cuma minum kopi.'],jaCols:[1]},
      {cells:['Jumlah / durasi','あと五分[ごふん]==だけ==待[ま]ってください。','Tolong tunggu lima menit lagi saja.'],jaCols:[1],badge:{text:'Durasi',tone:'mint'}},
      {cells:['Kata kerja','買[か]いません。見[み]る==だけ==です。','Tidak beli. Cuma melihat-lihat saja.'],jaCols:[1],badge:{text:'Belanja',tone:'sand'}},
      {cells:['Satu orang/hal','クラスでアリさん==だけ==車[くるま]を持[も]っています。','Di kelas cuma Ari yang punya mobil.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'いらっしゃいませ！何[なに]かお探[さが]しですか。',translation:'Selamat datang! Sedang mencari sesuatu?'},
    {speaker:'B',ja:'ありがとうございます。ちょっと見[み]る==だけ==です。',translation:'Terima kasih. Cuma lihat-lihat sebentar saja.'},
   ],
  },
  examples:{
   heading:'Ringkas dan netral—pas untuk belanja, diet, waktu terbatas, dan pengecualian.',
   lead:'Kalimat emas saat masuk toko di Jepang dan ingin melihat-lihat dengan tenang: **ちょっと見[み]るだけです** (“Cuma lihat-lihat sebentar saja”)!',
   sentence:{
    label:'Kalimat · Meminta sedikit tambahan waktu',
    ja:'すみません、もう少[すこ]し==だけ==待[ま]ってください。',
    translation:'Maaf, tolong tunggu sedikit lagi saja.',
    note:'少[すこ]しだけ (“sedikit saja”) terdengar sangat lembut dan sopan.',
   },
   dialogue:{
    label:'Percakapan · Saat kurang enak badan',
    turns:[
     {speaker:'A',ja:'おなかが痛[いた]いんですか。昼[ひる]ごはんは食[た]べましたか。',translation:'Perutmu sakit? Tadi makan siang nggak?'},
     {speaker:'B',ja:'はい、温[あたた]かいスープ==だけ==飲[の]みました。',translation:'Iya, saya cuma minum sup hangat saja.'},
    ],
    note:'スープだけ飲[の]みました = cuma minum sup (tanpa perlu menulis を).',
   },
   reading:{
    label:'Bacaan singkat · Berlibur singkat di akhir pekan',
    ja:'今週[こんしゅう]は仕事[しごと]が忙[いそが]しくて、日曜日[にちようび]==だけ==休[やす]みです。でも、一日[いちにち]==だけ==でも海[うみ]へ行[い]きたいです。写真[しゃしん]を少[すこ]し==だけ==撮[と]って帰[かえ]ります。',
    translation:'Minggu ini kerjaan sibuk, jadi hanya hari Minggu saja yang libur. Tapi meski satu hari saja, saya ingin pergi ke pantai. Saya akan mengambil sedikit foto saja lalu pulang.',
    note:'Lihat だけ bekerja mulus pada hari (日曜日[にちようび]だけ), durasi (一日[いちにち]だけ), dan jumlah (少[すこ]しだけ).',
   },
   comparison:{
    heading:'〜だけ (“hanya” · netral) vs 〜しか〜ない (“cuma” · terasa kurang)',
    leftLabel:'〜だけ (+ positif)',
    rightLabel:'〜しか (+ wajib negatif)',
    rows:[
     {aspect:'Bentuk verba',left:'**Positif** (atau negatif sesuai arti)',right:'**Wajib negatif** (〜ません / 〜ない)'},
     {aspect:'Nuansa',left:'Netral / objektif (“hanya ini saja”)',right:'Terasa **sedikit / kurang dari harapan**'},
     {aspect:'Contoh',left:'百円[ひゃくえん]==だけ==あります。',right:'百円[ひゃくえん]==しか==ありません。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan taruh だけ di depan benda',
     wrong:'だけコーヒーを飲[の]みます。',
     right:'コーヒー==だけ==飲[の]みます。',
     reason:'Dalam bahasa Jepang, **だけ** selalu ditaruh tepat **di belakang** kata yang dibatasi (**コーヒーだけ**), bukan di depannya!',
    },
    {
     kind:'boundary',
     badge:'だけ + positif berarti “hanya”; だけ + negatif berarti “tidak hanya / cuma itu yang tidak”',
     wrong:'水[みず]だけ飲[の]みません。',
     right:'水[みず]==だけ==飲[の]みます。',
     reason:'水[みず]だけ飲[の]みません artinya “hanya air yang tidak saya minum”! Untuk “cuma minum air”, tutup dengan positif **飲[の]みます**.',
    },
   ],
  },
  writing:{
   heading:'Coba tulis dua kalimat pembatasan memakai だけ.',
   prompt:'Tulis 2 kalimat memakai だけ (misalnya tentang hal yang kamu lakukan sebentar saja atau pilihan tertentu).',
   aids:[
    {ja:'〜だけ',meaning:'hanya / cuma …'},
    {ja:'少[すこ]しだけ',meaning:'sedikit saja'},
    {ja:'見[み]るだけです',meaning:'cuma melihat saja'},
    {ja:'日曜日[にちようび]だけ',meaning:'hanya hari Minggu'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Meletakkan だけ tepat di belakang kata/angka yang dibatasi (bukan di depannya).',
    'Memastikan polaritas positif/negatif predikat sesuai dengan makna yang dimaksud.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Benda / angka',value:'N / Angka + ==だけ==',isJa:true},
    {key:'Kata kerja',value:'V (biasa) + ==だけ==です (見[み]る==だけ==です)',isJa:true},
    {key:'Sedikit saja',value:'少[すこ]し==だけ== · ちょっと==だけ==',isJa:true},
    {key:'Predikat',value:'Tetap **positif** (bedakan dari しか〜ない!)'},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu taruh **だけ** **di belakang** kata yang dibatasi (**コーヒーだけ**), dan gunakan predikat **positif** untuk “hanya melakukan ini”.',
   reminder:{ja:'すみません、もう五分[ごふん]==だけ==待[ま]ってください。',translation:'Maaf, tolong tunggu lima menit lagi saja.'},
   relatedTitle:'Pola pembatas & negatif',
   related:[
    {ja:'何[なに]も〜ない',meaning:'tidak apa-apa sama sekali'},
    {ja:'あまり〜ない',meaning:'tidak terlalu'},
    {ja:'全然[ぜんぜん]〜ない',meaning:'sama sekali tidak'},
   ],
  },
  practiceLead:'Letakkan だけ tepat di belakang hal yang dibatasi dan pastikan predikatnya sesuai (positif untuk “hanya melakukan X”).',
 },

 G126:{
  id:'G126',
  strandLabel:'Kewajiban Lisan · V ないといけません',
  meaning:{
   heading:'Menyatakan keharusan sehari-hari dengan V ないといけません.',
   lead:'Di Unit 13 kamu belajar bentuk resmi **V なければなりません**. Dalam percakapan harian—saat ngobrol dengan dokter, teman, atau rekan kerja—orang Jepang jauh lebih sering memakai versi yang lebih singkat dan mengalir ini: **V ないといけません**!',
   beforeAfter:{
    beforeLabel:'Versi tertulis / resmi (Unit 13)',
    beforeText:'毎日[まいにち]、薬[くすり]を飲[の]まなければなりません。',
    beforeIsJapanese:true,
    beforeSub:'Harus minum obat setiap hari. (Agak formal/panjang)',
    afterLabel:'Versi lisan sopan alami (V ないといけません)',
    afterJa:'毎日[まいにち]、薬[くすり]を==飲[の]まないといけません==。',
    afterSub:'Harus minum obat setiap hari. (Sopan & alami)',
   },
   breakdownTitle:'Bedah bentuk · bentuk ない + といけません (“kalau tidak …, tidak boleh”)',
   tokens:[
    {ja:'もう',role:'Penegas waktu',literal:'sudah'},
    {ja:'帰[かえ]ら==ない==',role:'Bentuk ない (utuh!)',literal:'tidak pulang'},
    {ja:'==といけません==',role:'“Harus” (lisan sopan)',literal:'harus / wajib',focus:true},
   ],
  },
  formation:{
   heading:'Tambahkan といけません langsung setelah bentuk ない.',
   lead:'Ini alasan kenapa banyak pelajar langsung jatuh cinta pada **V ないといけません**: kamu tidak perlu memotong huruf い seperti なければ! Cukup ambil **bentuk ない utuh** lalu sambung **といけません** (lampau: **といけませんでした**; santai ke teman: **ないといけない** / **なきゃ**)!',
   chainTitle:'Bentuk kamus → V ないといけません',
   chainKind:'transform',
   steps:[
    {form:'Bentuk kamus',label:'休[やす]む / 飲[の]む'},
    {form:'Bentuk ない (utuh!)',label:'休[やす]まない / 飲[の]まない'},
    {form:'V ==ないといけません==',label:'休[やす]まないといけません / 飲[の]まないといけません',focus:true},
   ],
   tables:[
    {
     heading:'Contoh V ないといけません di kesehatan, jadwal, & bentuk lampau',
     headers:['Konteks','Contoh kalimat','Arti'],
     rows:[
      {cells:['Kesehatan','早[はや]く病院[びょういん]へ==行[い]かないといけません==。','Saya harus segera pergi ke rumah sakit.'],jaCols:[1],badge:{text:'Lisan sopan',tone:'mint'}},
      {cells:['Jadwal pulang','もう五時[ごじ]です。そろそろ==帰[かえ]らないといけません==。','Sudah jam lima. Saya sudah harus pulang nih.'],jaCols:[1]},
      {cells:['Lampau (harus tadi)','昨日[きのう]は遅[おそ]くまで==勉強[べんきょう]しないといけませんでした==。','Kemarin saya harus belajar sampai larut.'],jaCols:[1],badge:{text:'Lampau',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'風邪[かぜ]は大丈夫[だいじょうぶ]ですか。',translation:'Flumu nggak apa-apa?'},
    {speaker:'B',ja:'ありがとうございます。今日[きょう]は早[はや]く==寝[ね]ないといけません==。',translation:'Terima kasih. Hari ini saya harus tidur lebih awal.'},
   ],
  },
  examples:{
   heading:'Sopan, natural, dan jauh lebih mudah diucapkan dalam percakapan nyata.',
   lead:'Jawaban negatif kalau seseorang bertanya **“Haruskah saya …?”** (**〜ないといけませんか**) tetap sama persis seperti Unit 13: **いいえ、V なくてもいいです** (“Tidak, tidak perlu kok”)!',
   sentence:{
    label:'Kalimat · Mengingat kewajiban kesehatan',
    ja:'お水[みず]をもっと==飲[の]まないといけません==。',
    translation:'Saya harus minum air lebih banyak.',
    note:'飲[の]む → 飲[の]まない + といけません.',
   },
   dialogue:{
    label:'Percakapan · Di klinik bersama dokter',
    turns:[
     {speaker:'A',ja:'先生[せんせい]、明日[あした]も病院[びょういん]へ==来[こ]ないといけませんか==。',translation:'Dokter, apakah besok saya harus datang ke klinik lagi?'},
     {speaker:'B',ja:'いいえ、明日[あした]は来[こ]なくてもいいですよ。でも、薬[くすり]は全部[ぜんぶ]==飲[の]まないといけません==。',translation:'Tidak, besok tidak perlu datang kok. Tapi obatnya harus diminum sampai habis ya.'},
    ],
    note:'Perhatikan 来[く]る → 来[こ]ない + といけませんか (bukan きない!).',
   },
   reading:{
    label:'Bacaan singkat · Saat terserang flu',
    ja:'今朝[けさ]からのどが痛[いた]いです。今日[きょう]は暖[あたた]かくして==休[やす]まないといけません==。会社[かいしゃ]にも==連絡[れんらく]しないといけません==。明日[あした]までに元気[げんき]になりたいです。',
    translation:'Sejak pagi tenggorokan saya sakit. Hari ini saya harus menghangatkan diri dan beristirahat. Saya juga harus mengabari kantor. Saya ingin sembuh sebelum besok.',
    note:'休[やす]まないといけません dan 連絡[れんらく]しないといけません mengalir sangat wajar seperti pikiran sehari-hari.',
   },
   comparison:{
    heading:'V ないといけません (lisan alami) vs V なければなりません (lebih resmi)',
    leftLabel:'V ないといけません',
    rightLabel:'V なければなりません',
    rows:[
     {aspect:'Makna',left:'**Sama: “harus …”**',right:'**Sama: “harus …”**'},
     {aspect:'Gaya pakai',left:'**Percakapan sehari-hari**, sopan & ringan',right:'**Tulisan, aturan resmi, pidato**'},
     {aspect:'Bentuk depan',left:'**Bentuk ない utuh** + といけません',right:'**ない (い→ければ)** + なりません'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan lupa huruf と sebelum いけません',
     wrong:'早[はや]く行[い]かないいけません。',
     right:'早[はや]く==行[い]かないといけません==。',
     reason:'Wajib menyertakan **と** (“jika”) di antara bentuk ない dan いけません (**ないといけません**).',
    },
    {
     kind:'error',
     badge:'Bentuk lampau memakai いけませんでした',
     wrong:'昨日[きのう]行[い]かないといけました。',
     right:'昨日[きのう]==行[い]かないといけませんでした==。',
     reason:'Karena いけません adalah bentuk negatif, bentuk lampaunya wajib **いけませんでした**.',
    },
   ],
  },
  writing:{
   heading:'Coba tulis dua hal yang harus kamu lakukan hari ini dengan V ないといけません.',
   prompt:'Tulis 2 kalimat memakai V ないといけません (atau bentuk lampau V ないといけませんでした).',
   aids:[
    {ja:'飲[の]まないといけません',meaning:'harus minum'},
    {ja:'休[やす]まないといけません',meaning:'harus istirahat'},
    {ja:'帰[かえ]らないといけません',meaning:'harus pulang'},
    {ja:'連絡[れんらく]しないといけません',meaning:'harus menghubungi'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Mempertahankan bentuk ない utuh diikuti といけません secara lengkap.',
    'Jika memakai bentuk lampau, menutupnya dengan いけませんでした.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V (bentuk ない) + ==といけません==',isJa:true},
    {key:'Lampau',value:'V (bentuk ない) + ==といけませんでした==',isJa:true},
    {key:'Santai',value:'V ==ないといけない== / V ==なきゃ==',isJa:true},
    {key:'Jawab “tidak harus”',value:'いいえ、V ==なくてもいいです==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Pertahankan **bentuk ない utuh** + **と** + **いけません** (lampau: **いけませんでした**), dan ingat **来[こ]ないといけません**!',
   reminder:{ja:'毎日[まいにち]、薬[くすり]を==飲[の]まないといけません==。',translation:'Setiap hari saya harus minum obat.'},
   relatedTitle:'Keluarga kewajiban & aturan',
   related:[
    {ja:'V なければなりません',meaning:'harus … (versi lebih formal)'},
    {ja:'V なくてもいいです',meaning:'tidak perlu / tidak wajib'},
    {ja:'V てはいけません',meaning:'tidak boleh / dilarang'},
   ],
  },
  practiceLead:'Pasangkan bentuk ない utuh dengan といけません (lampau: といけませんでした) untuk kewajiban sehari-hari yang alami.',
 },
};
