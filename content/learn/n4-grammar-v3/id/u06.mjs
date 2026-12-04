export default {
 G035:{
  id:'G035',
  strandLabel:'Perbandingan & Jumlah · Perbandingan Dua Hal (より〜のほうが)',
  meaning:{
   heading:'Membandingkan dua hal untuk menyebut mana yang lebih unggul.',
   lead:'Saat menimbang dua jaket, dua kota, atau dua pilihan, pakai ==AよりBのほうが==! Kuncinya sangat mudah diingat: **より** menempel pada **acuan pembanding (“daripada A”)**, sedangkan **のほうが** menempel pada **pemenangnya (“B lebih …”)**.',
   beforeAfter:{
    beforeLabel:'Menilai satu benda saja',
    beforeText:'Bのジャケットは高[たか]いです。',
    beforeIsJapanese:true,
    beforeSub:'Jaket B mahal.',
    afterLabel:'Membandingkan dua benda (より〜のほうが)',
    afterJa:'Aのジャケット==より==Bのジャケット==のほうが==高[たか]いです。',
    afterSub:'Dibanding jaket A, jaket B lebih mahal.',
   },
   breakdownTitle:'Bedah peran kalimat · acuan (より) vs pemenang (のほうが)',
   tokens:[
    {ja:'Aのジャケット==より==',role:'Acuan pembanding',literal:'daripada jaket A',focus:true},
    {ja:'Bのジャケット==のほうが==',role:'Hal yang lebih unggul',literal:'pihak jaket B yang lebih',focus:true},
    {ja:'高[たか]いです',role:'Aspek penilaian',literal:'mahal'},
   ],
   contextSignals:['AよりBのほうが〜','〜よりずっと〜 (jauh lebih)','どちらのほうが〜ですか','BのほうがAより〜'],
  },
  formation:{
   heading:'Tempelkan より pada acuan dan のほうが pada pilihan yang lebih unggul.',
   lead:'Urutannya boleh dibalik menjadi **BのほうがAより〜** tanpa mengubah makna, asalkan **より** selalu menempel pada acuan dan **のほうが** menempel pada pihak yang menang! Kalau yang dibandingkan adalah tindakan (verba), pakai **V辞書形[じしょけい] + の** atau langsung **V辞書形[じしょけい] + ほうが**.',
   chainTitle:'A (acuan) + より + B (pemenang) + のほうが + Sifat',
   chainKind:'formula',
   steps:[
    {form:'A + ==より==',label:'“daripada A”'},
    {form:'B + ==のほうが==',label:'“B lebih …”',focus:true},
    {form:'イ形[けい] / ナ形[けい] / V',label:'高[たか]い · 静[しず]か · 便利[べんり]'},
   ],
   tables:[
    {
     heading:'Pola sambungan 〜より〜のほうが untuk benda & aktivitas',
     headers:['Yang dibandingkan','Pola kalimat','Contoh','Arti'],
     rows:[
      {
       cells:['Nomina (N)','N1==より==N2==のほうが==〜','バス==より==電車[でんしゃ]==のほうが==速[はや]いです。','Dibanding bus, kereta lebih cepat.'],
       jaCols:[1,2],
       badge:{text:'Paling sering',tone:'mint'},
      },
      {
       cells:['Urutan dibalik','N2==のほうが==N1==より==〜','電車[でんしゃ]==のほうが==バス==より==速[はや]いです。','Kereta lebih cepat daripada bus.'],
       jaCols:[1,2],
      },
      {
       cells:['Aktivitas (V)','V1==より==V2==ほうが==〜','買[か]う==より==作[つく]る==ほうが==安[やす]いです。','Daripada membeli, membuat sendiri lebih murah.'],
       jaCols:[1,2],
       badge:{text:'Verba tanpa の',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Perbandingan relatif (**より〜のほうが**) tidak otomatis berarti “terlalu mahal” atau “paling bagus”. Kalau kedua jaket sama-sama murah (misalnya 3.000 yen vs 3.500 yen), jaket B tetap boleh disebut **Aより高[たか]い**!',
   qa:[
    {speaker:'A',ja:'夏[なつ]と冬[ふゆ]と、どちら==のほうが==好[す]きですか。',translation:'Antara musim panas dan musim dingin, mana yang lebih kamu suka?'},
    {speaker:'B',ja:'夏[なつ]==より==冬[ふゆ]==のほうが==好[す]きです。涼[すず]しいですから。',translation:'Dibanding musim panas, saya lebih suka musim dingin. Karena sejuk.'},
   ],
  },
  examples:{
   heading:'Dipakai untuk membandingkan harga, berat, waktu tempuh, hingga pilihan sehari-hari.',
   lead:'Tambahkan kata **ずっと** (“jauh lebih”) sebelum kata sifat bila selisih perbandingannya sangat mencolok.',
   sentence:{
    label:'Kalimat · Membandingkan dua jaket di toko',
    ja:'Aのジャケット==より==Bのジャケット==のほうが==高[たか]いです。',
    translation:'Jaket B lebih mahal daripada jaket A.',
    note:'A = acuan (より), B = pihak yang lebih mahal (のほうが).',
   },
   dialogue:{
    label:'Percakapan · Memilih rute menuju bandara',
    turns:[
     {speaker:'A',ja:'空港[くうこう]へはタクシーと電車[でんしゃ]と、どちら==のほうが==早[はや]いですか。',translation:'Ke bandara, antara taksi dan kereta, mana yang lebih cepat?'},
     {speaker:'B',ja:'夕方[ゆうがた]は道[みち]が混[こ]むので、タクシー==より==電車[でんしゃ]==のほうが==ずっと早[はや]いですよ。',translation:'Sore hari jalanan macet, jadi dibanding taksi, kereta jauh lebih cepat lho.'},
    ],
    note:'ずっと mempertegas selisihnya (“jauh lebih cepat”).',
   },
   reading:{
    label:'Bacaan singkat · Memilih kamar sewa baru',
    ja:'今[いま]、二[ふた]つのアパートで迷[まよ]っています。駅[えき]の近[ちか]くの部屋[へや]==より==、公園[こうえん]の近[ちか]くの部屋[へや]==のほうが==広[ひろ]くて静[しず]かです。でも、通勤[つうきん]には駅[えき]の近[ちか]く==のほうが==便利[べんり]なので、もう少[すこ]し考[かんが]えます。',
    translation:'Sekarang saya bimbang antara dua apartemen. Dibanding kamar dekat stasiun, kamar dekat taman lebih luas dan tenang. Namun, untuk perjalanan kerja, yang dekat stasiun lebih praktis, jadi saya pikirkan sebentar lagi.',
    note:'Jika acuannya sudah jelas dari kalimat sebelumnya, bagian Aより boleh dihilangkan (駅[えき]の近[ちか]くのほうが便利[べんり]).',
   },
   comparison:{
    heading:'Perbandingan · AよりBのほうが vs AはBほど〜ない',
    columns:[
     {label:'AよりBのほうが〜',tone:'mint'},
     {label:'AはBほど〜ない',tone:'sky'},
    ],
    rows:[
     {aspect:'Sudut pandang',cells:['Menyorot **yang lebih unggul (B)**','Menyorot **yang belum setara (A)**']},
     {aspect:'Bentuk predikat',cells:['**Positif** (`高[たか]いです`)','**Negatif** (`高[たか]くありません`)']},
     {aspect:'Contoh setara',ja:true,cells:['A==より==B==のほうが==軽[かる]いです。','AはB==ほど==軽[かる]==くありません==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan balik posisi A dan B!',
     wrong:'A（五千円[ごせんえん]）のほうが高[たか]いです。B（八千円[はっせんえん]）より。',
     right:'A（五千円[ごせんえん]）==より==B（八千円[はっせんえん]）==のほうが==高[たか]いです。',
     reason:'**のほうが** selalu menempel pada pihak yang **lebih tinggi** sifatnya (B = 8.000 yen), sedangkan **より** menempel pada pembandingnya (A = 5.000 yen).',
    },
    {
     kind:'boundary',
     badge:'“Lebih mahal” (より) ≠ “terlalu mahal” (すぎる)',
     wrong:'このシャツはあれより高[たか]すぎます。',
     right:'このシャツはあれ==より==少[すこ]し高[たか]いです。',
     reason:'**より** membandingkan dua hal secara relatif (“lebih mahal sedikit”), sedangkan **すぎる** menilai bahwa sesuatu melampaui batas wajar/anggaran.',
    },
   ],
  },
  writing:{
   heading:'Bandingkan dua benda, makanan, atau alat transportasi yang sering kamu pakai.',
   prompt:'Tulis 1–2 kalimat memakai AよりBのほうが〜 dan sebutkan satu sifat pembedanya.',
   starter:'（A）==より==（B）==のほうが==（kata sifat）です。',
   aids:[
    {ja:'ずっと',meaning:'jauh lebih'},
    {ja:'便利[べんり]',meaning:'praktis'},
    {ja:'軽[かる]い',meaning:'ringan'},
    {ja:'静[しず]か',meaning:'tenang'},
    {ja:'安[やす]い',meaning:'murah'},
   ],
   placeholder:'Tulis perbandingan dua halmu di sini…',
   rubric:[
    'Menempelkan より pada acuan dan のほうが pada pihak yang lebih unggul.',
    'Predikat cocok secara logis dengan kedua hal yang dibandingkan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Benda',value:'A==より== B==のほうが== 〜',isJa:true},
    {key:'Aktivitas',value:'V1==より== V2==ほうが== 〜',isJa:true},
    {key:'Penekanan',value:'AよりBのほうが==ずっと==〜',isJa:true},
    {key:'Register',value:'Lisan & Tulisan'},
   ],
   exceptionTitle:'Pemenang selalu pakai のほうが!',
   exceptionBody:'Entah urutannya **AよりBのほうが** atau **BのほうがAより**, pihak yang lebih unggul selalu ditandai **のほうが**.',
   reminder:{ja:'車[くるま]==より==電車[でんしゃ]==のほうが==速[はや]いです。',translation:'Dibanding mobil, kereta lebih cepat.'},
   relatedTitle:'Keluarga perbandingan',
   related:[
    {ja:'〜ほど〜ない',meaning:'tidak se…'},
    {ja:'〜すぎる',meaning:'terlalu…'},
    {ja:'一番[いちばん]',meaning:'paling… (3+ hal)'},
   ],
  },
  practiceLead:'Pastikan より menempel pada acuan dan のほうが pada pihak yang lebih unggul, serta jaga kecocokan arah kata sifat dengan data yang diberikan.',
 },

 G036:{
  id:'G036',
  strandLabel:'Perbandingan & Jumlah · Tidak Se… (ほど〜ない)',
  meaning:{
   heading:'Menyatakan suatu hal tidak mencapai tingkat sifat pembandingnya.',
   lead:'Kalau mau membandingkan dengan nada yang lebih halus—misalnya **“Hari ini tidak sedingin kemarin”** atau **“Jaket A tidak seringan jaket B”**—pakai ==AはBほど〜ない==! Di sini **B** menjadi **patokan tertinggi**, lalu predikat negatif di belakang menunjukkan bahwa A berada di bawah patokan tersebut.',
   beforeAfter:{
    beforeLabel:'Menyangkal sifat secara mutlak',
    beforeText:'Aのジャケットは軽[かる]くありません。',
    beforeIsJapanese:true,
    beforeSub:'Jaket A tidak ringan (berat).',
    afterLabel:'Membandingkan dengan patokan (ほど〜ない)',
    afterJa:'AのジャケットはBのジャケット==ほど==軽[かる]==くありません==。',
    afterSub:'Jaket A tidak seringan jaket B.',
   },
   breakdownTitle:'Bedah peran kalimat · topik (は) + patokan (ほど) + predikat negatif',
   tokens:[
    {ja:'Aのジャケットは',role:'Hal yang dinilai',literal:'jaket A'},
    {ja:'Bのジャケット==ほど==',role:'Patokan pembanding',literal:'setingkat jaket B',focus:true},
    {ja:'軽[かる]==くありません==',role:'Predikat negatif',literal:'tidak ringan',focus:true},
   ],
   contextSignals:['AはBほど〜ない','思[おも]ったほど〜ない (tak se… yang dikira)','今年[ことし]は去年[きょねん]ほど〜ない','〜ほど〜くありません / ではありません'],
  },
  formation:{
   heading:'Pasang ほど di belakang pembanding, lalu tutup dengan bentuk negatif.',
   lead:'Kuncinya ada pada bentuk negatif predikat di akhir kalimat: kata sifat い berubah menjadi ==〜くない / 〜くありません==, kata sifat な menjadi ==〜じゃない / 〜ではありません==, dan verba menjadi ==V-ない / V-ません==.',
   chainTitle:'A は + B ほど + Predikat Negatif',
   chainKind:'formula',
   steps:[
    {form:'A は',label:'Hal yang dinilai'},
    {form:'B ==ほど==',label:'Patokan pembanding'},
    {form:'==〜くない / じゃない / V-ない==',label:'Wajib negatif!',focus:true},
   ],
   tables:[
    {
     heading:'Bentuk negatif penutup 〜ほど〜ない untuk tiap kelas kata',
     headers:['Predikat','Bentuk negatif penutup','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Kata sifat い','〜==くありません== / 〜くない','今日[きょう]は昨日[きのう]==ほど==寒[さむ]==くありません==。','Hari ini tidak sedingin kemarin.'],
       jaCols:[1,2],
       badge:{text:'い → く',tone:'mint'},
      },
      {
       cells:['Kata sifat な','〜==ではありません== / じゃない','この町[まち]は東京[とうきょう]==ほど==にぎやか==ではありません==。','Kota ini tidak seramai Tokyo.'],
       jaCols:[1,2],
      },
      {
       cells:['Kata kerja (V)','V-==ません== / V-ない','今年[ことし]は去年[きょねん]==ほど==雪[ゆき]が==降[ふ]りませんでした==。','Tahun ini tidak turun salju sebanyak tahun lalu.'],
       jaCols:[1,2],
      },
      {
       cells:['Frasa wajib tahu','思[おも]った==ほど==〜ない','テストは思[おも]った==ほど==難[むずか]==しくなかった==です。','Tesnya tidak sesulit yang saya kira.'],
       jaCols:[1,2],
       badge:{text:'Sering keluar!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** **AはBほど高[たか]くありません** berarti **“A tidak semahal B”**—bukan berarti A murah! Bisa saja A tetap mahal, hanya saja B jauh lebih mahal lagi.',
   qa:[
    {speaker:'A',ja:'北海道[ほっかいどう]の夏[なつ]は暑[あつ]いですか。',translation:'Apakah musim panas di Hokkaido panas?'},
    {speaker:'B',ja:'いいえ、東京[とうきょう]==ほど==暑[あつ]==くありません==よ。過[す]ごしやすいです。',translation:'Tidak, tidak sepanas Tokyo kok. Nyaman untuk ditinggali.'},
   ],
  },
  examples:{
   heading:'Sangat luwes untuk membandingkan cuaca, harga, kota, atau meluruskan perkiraan awal.',
   lead:'Ungkapan **思[おも]ったほど〜ない** (“tidak se… yang dibayangkan”) adalah salah satu kalimat paling berguna di percakapan Jepang sehari-hari.',
   sentence:{
    label:'Kalimat · Membandingkan berat dua jaket',
    ja:'AのジャケットはBのジャケット==ほど==軽[かる]==くありません==。',
    translation:'Jaket A tidak seringan jaket B.',
    note:'Artinya jaket B lebih ringan daripada jaket A (setara dengan AよりBのほうが軽[かる]い).',
   },
   dialogue:{
    label:'Percakapan · Kesan setelah menonton film horor',
    turns:[
     {speaker:'A',ja:'昨日[きのう]見[み]たホラー映画[えいが]、怖[こわ]かった？',translation:'Film horor yang kamu tonton kemarin, serem nggak?'},
     {speaker:'B',ja:'ううん、予告[よこく]で見[み]た==ほど==怖[こわ]==くなかった==よ。',translation:'Enggak kok, tidak seseram yang kulihat di trailernya.'},
    ],
    note:'ほど juga bisa menempel pada klausa V-た seperti 見[み]たほど / 思[おも]ったほど.',
   },
   reading:{
    label:'Bacaan singkat · Pengalaman pindah ke kota kecil',
    ja:'先月[せんげつ]、大[おお]きな都会[とかい]から海[うみ]の近[ちか]くの町[まち]へ引[ひ]っ越[こ]しました。ここは前[まえ]の町[まち]==ほど==お店[みせ]が多[おお]==くありません==が、思[おも]った==ほど==不便[ふべん]==ではありません==。空気[くうき]もきれいで、とても気[き]に入[い]っています。',
    translation:'Bulan lalu saya pindah dari kota besar ke kota kecil dekat laut. Di sini tokonya tidak sebanyak kota sebelumnya, tetapi tidak serepot yang saya bayangkan. Udaranya juga bersih, saya sangat menyukainya.',
    note:'Perhatikan kontras kata sifat い (多[おお]くありません) dan kata sifat な (不便[ふべん]ではありません).',
   },
   comparison:{
    heading:'Perbandingan · AはBほど〜ない vs AよりBのほうが〜',
    columns:[
     {label:'AはBほど〜ない',tone:'mint'},
     {label:'AよりBのほうが〜',tone:'sky'},
    ],
    rows:[
     {aspect:'Pihak yang lebih tinggi sifatnya',cells:['**B** (yang ditempeli ほど)','**B** (yang ditempeli のほうが)']},
     {aspect:'Bentuk akhir kalimat',cells:['**Wajib negatif**','**Positif**']},
     {aspect:'Contoh (B lebih tinggi)',ja:true,cells:['弟[おとうと]は兄[あに]==ほど==背[せ]が高[たか]==くない==。','弟[おとうと]==より==兄[あに]==のほうが==背[せ]が高[たか]い。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Kata sifat な pakai ではありません, bukan くありません',
     wrong:'このホテルは駅[えき]のホテルほど静[しず]かくありません。',
     right:'このホテルは駅[えき]のホテル==ほど==静[しず]か==ではありません==。',
     reason:'静[しず]か adalah kata sifat な, sehingga negatifnya **静[しず]かではありません / 静[しず]かじゃないです** (bukan くありません).',
    },
    {
     kind:'boundary',
     badge:'Awas salah balik A dan B!',
     wrong:'富士山[ふじさん]は高尾山[たかおさん]ほど高[たか]くありません。',
     right:'高尾山[たかおさん]は富士山[ふじさん]==ほど==高[たか]==くありません==。',
     reason:'Yang **lebih rendah** (Gunung Takao) ditaruh di posisi **A (は)**, sedangkan patokan yang **lebih tinggi** (Gunung Fuji) di posisi **B (ほど)**.',
    },
   ],
  },
  writing:{
   heading:'Bandingkan kota, cuaca, atau pengalaman belajarmu memakai 〜ほど〜ない.',
   prompt:'Tulis 1–2 kalimat memakai AはBほど〜ない atau 思[おも]ったほど〜ない.',
   starter:'（A）は（B / 思[おも]った）==ほど==（kata sifat bentuk negatif）。',
   aids:[
    {ja:'思[おも]ったほど',meaning:'se… yang dikira'},
    {ja:'高[たか]くありません',meaning:'tidak semahal'},
    {ja:'難[むずか]しくありません',meaning:'tidak sesulit'},
    {ja:'不便[ふべん]ではありません',meaning:'tidak serepot'},
    {ja:'寒[さむ]くありません',meaning:'tidak sedingin'},
   ],
   placeholder:'Tulis perbandinganmu dengan ほど〜ない di sini…',
   rubric:[
    'Menempatkan hal yang lebih rendah di A (は) dan patokan yang lebih tinggi di B (ほど).',
    'Menutup kalimat dengan bentuk negatif yang tepat (くありません / ではありません / ません).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sifat い',value:'AはB==ほど== 〜==くない / くありません==',isJa:true},
    {key:'Sifat な',value:'AはB==ほど== 〜==じゃない / ではありません==',isJa:true},
    {key:'Verba',value:'AはB==ほど== V-==ない / ません==',isJa:true},
    {key:'Frasa kunci',value:'思[おも]った==ほど==〜ない (tak se… yg dikira)',isJa:true},
   ],
   exceptionTitle:'B adalah yang LEBIH tinggi!',
   exceptionBody:'Di **AはBほど高[たか]くない**, **B** lebih mahal daripada **A**—dan bukan berarti A murah, hanya belum setinggi B.',
   reminder:{ja:'日本語[にほんご]は思[おも]った==ほど==難[むずか]==しくありません==。',translation:'Bahasa Jepang tidak sesulit yang saya kira.'},
   relatedTitle:'Keluarga perbandingan',
   related:[
    {ja:'〜より〜のほうが',meaning:'lebih … daripada'},
    {ja:'〜ば〜ほど',meaning:'semakin …, semakin …'},
    {ja:'〜すぎる',meaning:'terlalu …'},
   ],
  },
  practiceLead:'Perhatikan arah A (lebih rendah) vs B (patokan lebih tinggi), dan cocokkan akhiran negatif untuk kata sifat い, kata sifat な, serta verba.',
 },

 G037:{
  id:'G037',
  strandLabel:'Perbandingan & Jumlah · Berlebihan (すぎる)',
  meaning:{
   heading:'Menyatakan tindakan atau sifat melampaui batas wajar.',
   lead:'Mau mengeluh karena baju **terlalu mahal**, ruangan **terlalu sepi**, atau kamu baru saja **kebanyakan makan**? Tempelkan ==〜すぎる== (**〜すぎます**) di belakang akar kata kerja atau kata sifat! Setelah bergabung, seluruh kata berubah menjadi **verba Grup 2** yang bebas dikonjugasikan (`すぎます`, `すぎました`, `すぎない`).',
   beforeAfter:{
    beforeLabel:'Menyatakan sifat biasa',
    beforeText:'Aのジャケットは高[たか]いです。',
    beforeIsJapanese:true,
    beforeSub:'Jaket A mahal.',
    afterLabel:'Melampaui batas wajar / anggaran (すぎる)',
    afterJa:'Aのジャケットは==高[たか]すぎます==。',
    afterSub:'Jaket A terlalu mahal.',
   },
   breakdownTitle:'Bedah peran kalimat · akar sifat/verba + すぎる',
   tokens:[
    {ja:'Aのジャケットは',role:'Topik',literal:'jaket A'},
    {ja:'高[たか]',role:'Akar sifat い (buang い)',literal:'mahal'},
    {ja:'==すぎます==',role:'Berlebihan (V Grup 2)',literal:'terlalu!',focus:true},
   ],
   contextSignals:['高[たか]すぎる / 安[やす]すぎる','食[た]べすぎる / 飲[の]みすぎる','働[はたら]きすぎる','ちょっと〜すぎます'],
  },
  formation:{
   heading:'Buang akhiran ます, い, atau な, lalu tempelkan すぎる.',
   lead:'Aturannya satu prinsip: **ambil akar murninya** (tanpa ます, tanpa い, tanpa な) lalu tambah ==すぎる==. Hanya ada **dua pengecualian wajib hafal**: **いい → **==よすぎる== (terlalu bagus) dan **ない → **==なさすぎる== (terlalu sedikit / tak ada sama sekali)!',
   chainTitle:'Akar murni (V / い / な) + すぎる',
   chainKind:'transform',
   steps:[
    {form:'食[た]べます · 高[たか]い · 静[しず]かな',label:'Bentuk asal'},
    {form:'Buang ます / い / な',label:'食[た]べ · 高[たか] · 静[しず]か'},
    {form:'==＋ すぎる / すぎます==',label:'食[た]べすぎる · 高[たか]すぎる · 静[しず]かすぎる',focus:true},
   ],
   tables:[
    {
     heading:'Tabel sambungan 〜すぎる lintas kelas kata',
     headers:['Kelas kata','Aturan','Contoh','Arti'],
     rows:[
      {
       cells:['Kata kerja (V)','V ます-stem + ==すぎる==','食[た]べ==すぎる== · 働[はたら]き==すぎる==','kebanyakan makan / terlalu keras bekerja'],
       jaCols:[1,2],
      },
      {
       cells:['Kata sifat い','Buang い + ==すぎる==','高[たか]==すぎる== · 暑[あつ]==すぎる==','terlalu mahal / terlalu panas'],
       jaCols:[1,2],
      },
      {
       cells:['Kata sifat な','Buang な + ==すぎる==','静[しず]か==すぎる== · 簡単[かんたん]==すぎる==','terlalu sepi / terlalu mudah'],
       jaCols:[1,2],
      },
      {
       cells:['Pengecualian','Hafal khusus!','いい → ==よすぎる== · ない → ==なさすぎる==','terlalu bagus / terlalu sedikit'],
       jaCols:[2],
       badge:{text:'Wajib hafal!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** **〜すぎる** tidak selalu berarti “besar” secara angka—**安[やす]すぎる** (“terlalu murah sampai mencurigakan”) atau **小[ちい]さすぎる** (“terlalu kecil”) juga memakai すぎる karena sama-sama melampaui batas pas menurut konteks pembicara.',
   qa:[
    {speaker:'A',ja:'おなか、大丈夫[だいじょうぶ]ですか。顔色[かおいろ]が悪[わる]いですよ。',translation:'Perutmu tidak apa-apa? Wajahmu kelihatan pucat lho.'},
    {speaker:'B',ja:'すみません、昼[ひる]ごはんを==食[た]べすぎました==。',translation:'Maaf, tadi siang saya kebanyakan makan.'},
   ],
  },
  examples:{
   heading:'Super produktif untuk belanja, makanan, rasa, cuaca, hingga kelelahan kerja.',
   lead:'Karena すぎる adalah verba Grup 2, kamu bisa langsung memakainya dalam bentuk lampau (`すぎました`), bentuk て (`すぎて`), maupun bentuk ない (`すぎないでください` = “Jangan terlalu…”).',
   sentence:{
    label:'Kalimat · Menilai harga saat belanja',
    ja:'Aのジャケットは==高[たか]すぎます==。',
    translation:'Jaket A terlalu mahal.',
    note:'高[たか]い → buang い → 高[たか]すぎます.',
   },
   dialogue:{
    label:'Percakapan · Rekan kerja mengingatkan jaga kesehatan',
    turns:[
     {speaker:'A',ja:'最近[さいきん]、毎日[まいにち]夜[よる]十時[じゅうじ]まで会社[かいしゃ]にいますね。',translation:'Akhir-akhir ini tiap hari kamu di kantor sampai jam sepuluh malam ya.'},
     {speaker:'B',ja:'はい、少[すこ]し==働[はたら]きすぎている==かもしれません。今週末[こんしゅうまつ]はしっかり休[やす]みます。',translation:'Iya, mungkin saya agak terlalu banyak bekerja. Akhir pekan ini saya mau istirahat cukup.'},
    ],
    note:'働[はたら]きすぎている memakai bentuk ている untuk kondisi kelelahan yang sedang berlangsung.',
   },
   reading:{
    label:'Bacaan singkat · Salah memilih ukuran sepatu daring',
    ja:'昨日[きのう]、インターネットで買[か]ったスニーカーが届[とど]きました。デザインはとてもよかったのですが、履[は]いてみたら少[すこ]し==小[ちい]さすぎました==。かといって一[ひと]つ上[うえ]のサイズは==大[おお]きすぎる==気[き]がします。お店[みせ]に相談[そうだん]してみようと思[おも]います。',
    translation:'Kemarin sepatu kets yang saya beli online tiba. Desainnya sangat bagus, tetapi pas dicoba ternyata agak kekecilan. Di sisi lain, ukuran satu tingkat di atasnya rasanya bakal kebesaran. Saya mau coba berkonsultasi ke tokonya.',
    note:'小[ちい]さすぎました dan 大[おお]きすぎる: buang い sebelum すぎる.',
   },
   comparison:{
    heading:'Perbandingan · とても〜 vs 〜すぎる',
    columns:[
     {label:'とても + Kata sifat',tone:'mint'},
     {label:'Akar + すぎる',tone:'sky'},
    ],
    rows:[
     {aspect:'Nuansa penilaian',cells:['**Sangat …** (netral / sering positif)','**Terlalu …** (melampaui batas / jadi masalah)']},
     {aspect:'Contoh',ja:true,cells:['このケーキはとても甘[あま]くておいしいです。','このケーキは==甘[あま]すぎて==食[た]べられません。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan biarkan い atau な tersisa!',
     wrong:'この問題[もんだい]は難[むずか]しいすぎます。',
     right:'この問題[もんだい]は==難[むずか]しすぎます==。',
     reason:'Wajib hapus **い** terakhir pada kata sifat い (**難[むずか]しすぎます**) dan hapus **な** pada kata sifat な (**簡単[かんたん]すぎます**).',
    },
    {
     kind:'boundary',
     badge:'Jangan salah ubah いい dan ない',
     wrong:'この条件[じょうけん]はいいすぎます。',
     right:'この条件[じょうけん]は==よすぎます==。',
     reason:'**いい** selalu berubah menjadi **よすぎる** (bukan いいすぎる), dan **ない** menjadi **なさすぎる**.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu hal yang menurutmu terlalu berlebihan minggu ini (harga, cuaca, pekerjaan, atau makan).',
   prompt:'Tulis 1–2 kalimat memakai 〜すぎます / 〜すぎました (boleh verba atau kata sifat).',
   starter:'（topik）はちょっと（akar V / い / な）==すぎます==。',
   aids:[
    {ja:'食[た]べすぎました',meaning:'kebanyakan makan'},
    {ja:'高[たか]すぎます',meaning:'terlalu mahal'},
    {ja:'暑[あつ]すぎます',meaning:'terlalu panas'},
    {ja:'頑張[がんば]りすぎないで',meaning:'jangan terlalu memaksakan diri'},
    {ja:'よすぎます',meaning:'terlalu bagus'},
   ],
   placeholder:'Tulis kalimat 〜すぎる milikmu di sini…',
   rubric:[
    'Membuang ます / い / な sebelum menempelkan すぎる (serta いい → よすぎる).',
    'Menyatakan kelebihan batas yang wajar sesuai konteks.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba',value:'V ます-stem + ==すぎる== (食[た]べすぎる)',isJa:true},
    {key:'Sifat い',value:'Buang い + ==すぎる== (高[たか]すぎる)',isJa:true},
    {key:'Sifat な',value:'Buang な + ==すぎる== (静[しず]かすぎる)',isJa:true},
    {key:'Khusus',value:'いい→==よすぎる== · ない→==なさすぎる==',isJa:true},
   ],
   exceptionTitle:'Hafalkan duo pengecualian!',
   exceptionBody:'Jangan pernah tulis いいすぎる atau ないすぎる—bentuk bakunya adalah **よすぎる** dan **なさすぎる**.',
   reminder:{ja:'昨日[きのう]はケーキを==食[た]べすぎました==。',translation:'Kemarin saya kebanyakan makan kue.'},
   relatedTitle:'Keluarga kadar & perbandingan',
   related:[
    {ja:'〜より〜のほうが',meaning:'lebih … daripada'},
    {ja:'〜ほど〜ない',meaning:'tidak se…'},
    {ja:'〜やすい / にくい',meaning:'mudah / sulit untuk …'},
   ],
  },
  practiceLead:'Buang ます / い / な sebelum menempelkan すぎる, ingat pengecualian よすぎる dan なさすぎる, lalu pastikan makna “melampaui batas wajar”.',
 },

 G038:{
  id:'G038',
  strandLabel:'Waktu, Aspek & Perubahan · Mengubah Keadaan (くする / にする)',
  meaning:{
   heading:'Menyatakan perubahan suatu benda atau keadaan secara sengaja.',
   lead:'Di N5 kamu sudah mengenal **〜くなる / 〜になる** (“menjadi …” secara alami). Nah, begitu ada **pelaku yang sengaja mengubahnya**—seperti petugas **memperbesar** tulisan label harga, kamu **mengecilkan** volume TV, atau **membersihkan** kamar—ganti `なる` dengan ==する== dan tandai benda yang diubah dengan ==を==!',
   beforeAfter:{
    beforeLabel:'Perubahan alami (〜くなる / 〜になる)',
    beforeText:'値札[ねふだ]の文字[もじ]が大[おお]きくなりました。',
    beforeIsJapanese:true,
    beforeSub:'Tulisan label harga menjadi besar (fokus pada hasilnya saja).',
    afterLabel:'Sengaja diubah oleh pelaku (〜を〜くする)',
    afterJa:'店員[てんいん]は値札[ねふだ]の文字[もじ]を==大[おお]きくしました==。',
    afterSub:'Pegawai toko sengaja memperbesar tulisan label harganya.',
   },
   breakdownTitle:'Bedah peran kalimat · pelaku (は) + objek (を) + keadaan hasil (く/に) + する',
   tokens:[
    {ja:'店員[てんいん]は',role:'Pelaku pengubah',literal:'pegawai toko'},
    {ja:'値札[ねふだ]の文字[もじ]を',role:'Objek yang diubah (を)',literal:'tulisan label harga'},
    {ja:'==大[おお]きくしました==',role:'Sengaja dibuat besar',literal:'memperbesar',focus:true},
   ],
   contextSignals:['音[おと]を小[ちい]さくする','部屋[へや]をきれいにする','値段[ねだん]を安[やす]くする','〜を〜く / にします'],
  },
  formation:{
   heading:'Ubah sifat い menjadi くする; sifat な dan nomina ditambah にする.',
   lead:'Aturannya kembar persis dengan 〜くなる / 〜になる: **い-adj → **==くする== (安[やす]い → 安[やす]くする), **な-adj / N → **==にする== (きれい → きれいにする, 半分[はんぶん] → 半分[はんぶん]にする). Selalu tandai objek yang diubah dengan partikel **を**!',
   chainTitle:'Objek + を + (Sifat い→く / Sifat な・N→に) + する',
   chainKind:'transform',
   steps:[
    {form:'大[おお]きい / きれい',label:'Keadaan target'},
    {form:'い→==く== / な→==に==',label:'大[おお]きく · きれいに'},
    {form:'==＋ する / します==',label:'大[おお]きくする · きれいにする',focus:true},
   ],
   tables:[
    {
     heading:'Matriks sambungan 〜くする / 〜にする',
     headers:['Kelas kata','Aturan','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Kata sifat い','い → ==くする==','テレビの音[おと]を==小[ちい]さくしました==。','Saya mengecilkan suara TV.'],
       jaCols:[1,2],
       badge:{text:'い → く',tone:'mint'},
      },
      {
       cells:['Kata sifat な','Akar + ==にする==','お客[きゃく]さんが来[く]るので、部屋[へや]を==きれいにしました==。','Karena tamu mau datang, saya membersihkan kamar.'],
       jaCols:[1,2],
       badge:{text:'きれい = な!',tone:'sand'},
      },
      {
       cells:['Nomina (N)','N + ==にする==','ケーキを==半分[はんぶん]にして==、二人[ふたり]で分[わ]けました。','Saya membagi kue jadi separuh lalu kami bagi berdua.'],
       jaCols:[1,2],
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Hati-hati kata sifat な yang berakhiran bunyi i seperti **きれい** dan **有名[ゆうめい]**! Bentuknya **きれいにする** (bukan `きれいくする`). Cek juga partikel objeknya: **〜を〜くする** (pelaku mengubah), bukan `〜が〜くする`.',
   qa:[
    {speaker:'A',ja:'すみません、エアコンの温度[おんど]をもう少[すこ]し==高[たか]くして==もいいですか。',translation:'Permisi, bolehkah saya menaikkan suhu AC sedikit lagi?'},
    {speaker:'B',ja:'ええ、どうぞ。寒[さむ]かったら==暖[あたた]かくして==くださいね。',translation:'Iya, silakan. Kalau dingin, hangatkan saja ya.'},
   ],
  },
  examples:{
   heading:'Sangat sering muncul saat mengatur suhu, suara, harga promo, ukuran teks, dan beres-beres.',
   lead:'Perhatikan betapa jelasnya perbedaan **〜が〜くなる** (berubah sendiri / fokus hasil) vs **〜を〜くする** (ada pelaku yang sengaja mengubah).',
   sentence:{
    label:'Kalimat · Penyesuaian di toko',
    ja:'店員[てんいん]は値札[ねふだ]の文字[もじ]を==大[おお]きくしました==。',
    translation:'Pegawai toko memperbesar tulisan pada label harga.',
    note:'大[おお]きい → 大[おお]きく + しました; objek yang diubah ditandai を.',
   },
   dialogue:{
    label:'Percakapan · Di ruang rapat',
    turns:[
     {speaker:'A',ja:'後[うし]ろの席[せき]からスライドが見[み]えにくいんですが……。',translation:'Dari kursi belakang, slidenya agak susah terlihat nih…'},
     {speaker:'B',ja:'すみません！すぐ文字[もじ]を==大[おお]きくします==ね。部屋[へや]も少[すこ]し==暗[くら]くしましょう==か。',translation:'Maaf! Saya langsung perbesar hurufnya ya. Ruangannya mau digelapkan sedikit juga?'},
    ],
    note:'Kedua kalimat memakai 〜くする karena pembicara yang langsung melakukan penyesuaian.',
   },
   reading:{
    label:'Bacaan singkat · Persiapan obral akhir pekan',
    ja:'今週末[こんしゅうまつ]のセールに向[む]けて、お店[みせ]のスタッフみんなで準備[じゅんび]をしました。まず、人気[にんき]のジャケットの値段[ねだん]を二割引[にわりびき]に==安[やす]くしました==。それから、入口[いりぐち]の周[まわ]りを==きれいにして==、照明[しょうめい]も==明[あか]るくしました==。',
    translation:'Menjelang obral akhir pekan ini, seluruh staf toko bersiap bersama. Pertama, kami menurunkan harga jaket populer sebanyak 20%. Lalu, kami membersihkan sekitar pintu masuk dan membuat pencahayaannya lebih terang.',
    note:'安[やす]くしました (い), きれいにして (な), 明[あか]るくしました (い) semua menandai aksi sadar para staf.',
   },
   comparison:{
    heading:'Perbandingan · 〜くする / にする vs 〜くなる / になる',
    columns:[
     {label:'Nを 〜くする / にする',tone:'mint'},
     {label:'Nが 〜くなる / になる',tone:'sky'},
    ],
    rows:[
     {aspect:'Peran pelaku',cells:['**Sengaja diubah** oleh pelaku','**Berubah alami** atau menyorot hasil saja']},
     {aspect:'Partikel benda',cells:['**を** (`部屋[へや]をきれいにする`)','**が / は** (`部屋[へや]がきれいになる`)']},
     {aspect:'Contoh',ja:true,cells:['音[おと]==を==小[ちい]==さくしました==。','音[おと]==が==小[ちい]==さくなりました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'きれい adalah kata sifat な (pakai にする)',
     wrong:'来客[らいきゃく]の前[まえ]に机[つくえ]の上[うえ]をきれいくしました。',
     right:'来客[らいきゃく]の前[まえ]に机[つくえ]の上[うえ]を==きれいにしました==。',
     reason:'きれい tergolong kata sifat な, jadi wajib memakai **きれいにする**, bukan `きれいくする`.',
    },
    {
     kind:'boundary',
     badge:'Objek yang diubah ditandai を, bukan が',
     wrong:'夜[よる]なので、音楽[おんがく]が小[ちい]さくしてください。',
     right:'夜[よる]なので、音楽[おんがく]==を小[ちい]さくしてください==。',
     reason:'Karena meminta seseorang **sengaja mengecilkan** musik, tandai objeknya dengan **を** (`音楽[おんがく]を小[ちい]さくして`).',
    },
   ],
  },
  writing:{
   heading:'Tulis satu penyesuaian yang pernah kamu lakukan (suhu ruangan, volume, kamar, atau ukuran tulisan).',
   prompt:'Tulis 1–2 kalimat memakai Nを + 〜くします / 〜にします.',
   starter:'（objek）を（い→く / な→に）==しました==。',
   aids:[
    {ja:'音[おと]を小[ちい]さくする',meaning:'mengecilkan suara'},
    {ja:'部屋[へや]をきれいにする',meaning:'membersihkan kamar'},
    {ja:'文字[もじ]を大[おお]きくする',meaning:'memperbesar huruf'},
    {ja:'静[しず]かにする',meaning:'menenangkan / diam'},
    {ja:'明[あか]るくする',meaning:'menerangkan'},
   ],
   placeholder:'Tulis perubahan yang kamu buat di sini…',
   rubric:[
    'Memakai くする untuk kata sifat い dan にする untuk kata sifat な (termasuk きれいにする).',
    'Menandai hal yang diubah dengan partikel を.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sifat い',value:'Nを + い→==くする== (安[やす]くする)',isJa:true},
    {key:'Sifat な',value:'Nを + ==にする== (きれいにする)',isJa:true},
    {key:'Nomina',value:'N1を + N2==にする== (半分[はんぶん]にする)',isJa:true},
    {key:'Lawan alami',value:'Nが〜くなる / になる',isJa:true},
   ],
   exceptionTitle:'きれい → きれいにする!',
   exceptionBody:'Jangan terkecoh akhiran い pada **きれい** atau **嫌[きら]い**—keduanya kata sifat な, jadi pakai **にする**.',
   reminder:{ja:'部屋[へや]を==きれいにしました==。',translation:'Saya sudah membersihkan kamar.'},
   relatedTitle:'Keluarga perubahan & pilihan',
   related:[
    {ja:'〜くなる / になる',meaning:'menjadi (alami)'},
    {ja:'N＋にする',meaning:'memilih satu opsi'},
    {ja:'〜ようにする',meaning:'berusaha agar…'},
   ],
  },
  practiceLead:'Bedakan kata sifat い (くする) dan な (にする, termasuk きれい), lalu tandai benda yang diubah dengan partikel を.',
 },

 G039:{
  id:'G039',
  strandLabel:'Kemampuan, Rencana & Niat · Memilih Opsi (N＋にする)',
  meaning:{
   heading:'Menyatakan keputusan memilih satu opsi dari beberapa pilihan.',
   lead:'Masuk kafe di Jepang dan pelayan bertanya kamu mau pesan apa? Orang Jepang tidak selalu bilang `コーヒーを注文[ちゅうもん]します`, melainkan cukup bilang ==コーヒーにします== (“Saya pilih kopi saja”)! Pola ==N＋にする== dipakai setiap kali kamu **menentukan satu pilihan** di antara beberapa alternatif.',
   beforeAfter:{
    beforeLabel:'Baru melihat / menimbang',
    beforeText:'このレインコートを買[か]おうと思[おも]っています。',
    beforeIsJapanese:true,
    beforeSub:'Saya sedang berpikir mau membeli jas hujan ini.',
    afterLabel:'Mantap memilih satu opsi (N＋にします)',
    afterJa:'二[ふた]つのレインコートを比[くら]べて、==このレインコートにします==。',
    afterSub:'Setelah membandingkan dua jas hujan, saya pilih jas hujan ini.',
   },
   breakdownTitle:'Bedah peran kalimat · opsi terpilih (N) + にします',
   tokens:[
    {ja:'二[ふた]つのレインコートを比[くら]べて',role:'Proses menimbang',literal:'membandingkan dua jas hujan'},
    {ja:'このレインコート',role:'Opsi yang dipilih (N)',literal:'jas hujan ini'},
    {ja:'==にします==',role:'Keputusan memilih',literal:'saya pilih ini',focus:true},
   ],
   contextSignals:['何[なに]にしますか (Mau pilih apa?)','これにしよう！ (Pilih ini yuk!)','〜サイズにします','カードにします (Bayar pakai kartu)'],
  },
  formation:{
   heading:'Tempelkan にします langsung di belakang nomina pilihanmu.',
   lead:'Strukturnya sangat ringkas: **Nomina + **==にします== (keputusan sekarang), ==にしました== (sudah diputuskan), atau ==にしましょう== (“Yuk kita pilih … saja!”). Ingat, **jangan pernah mengganti に dengan を**—`コーヒーをします` salah besar!',
   chainTitle:'Nomina pilihan + に + する',
   chainKind:'formula',
   steps:[
    {form:'Nomina opsi',label:'コーヒー · Mサイズ · 土曜日[どようび]'},
    {form:'＋ ==に==',label:'Partikel pilihan (bukan を!)'},
    {form:'==します / しました / しよう==',label:'Memutuskan pilihan',focus:true},
   ],
   tables:[
    {
     heading:'Situasi harian yang paling sering memakai N＋にする',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Pesan makanan / minuman','私[わたし]は==アイスコーヒーにします==。','Saya pesan es kopi saja.'],
       jaCols:[1],
       badge:{text:'Restoran',tone:'mint'},
      },
      {
       cells:['Belanja ukuran / warna','黒[くろ]と青[あお]なら、==青[あお]のMサイズにします==。','Kalau antara hitam dan biru, saya pilih biru ukuran M.'],
       jaCols:[1],
      },
      {
       cells:['Menentukan jadwal / cara','会議[かいぎ]は==来週[らいしゅう]の火曜日[かようび]にしましょう==。','Rapatnya kita pilih Selasa minggu depan saja yuk.'],
       jaCols:[1],
       badge:{text:'Jadwal',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Bedakan dua pola bermiripan! **Mサイズにします** (tanpa を) = **memilih** ukuran M yang sudah ada di rak. **サイズを小[ちい]さくします** (dengan を) = **mengubah** ukuran barangnya (misalnya mengecilkan celana).',
   qa:[
    {speaker:'A',ja:'お飲[の]み物[もの]は==何[なに]にしますか==。',translation:'Minumannya mau pesan apa?'},
    {speaker:'B',ja:'じゃあ、==緑茶[りょくちゃ]にします==。',translation:'Kalau begitu, saya pilih teh hijau saja.'},
   ],
  },
  examples:{
   heading:'Ungkapan paling alami di restoran, kasir, toko baju, dan diskusi jadwal.',
   lead:'Perhatikan bahwa **N＋にする** juga dipakai untuk memilih **metode pembayaran** (`カードにします`) atau **hadiah** (`花[はな]にしました`).',
   sentence:{
    label:'Kalimat · Memutuskan barang belanjaan',
    ja:'二[ふた]つのレインコートを比[くら]べて、==このレインコートにします==。',
    translation:'Setelah membandingkan dua jas hujan, saya pilih jas hujan yang ini.',
    note:'Partikel に menandai opsi yang ditetapkan.',
   },
   dialogue:{
    label:'Percakapan · Di toko baju',
    turns:[
     {speaker:'A',ja:'こちらのシャツ、SサイズとMサイズがありますが、どちらがよろしいですか。',translation:'Kemeja ini ada ukuran S dan M, mana yang Anda inginkan?'},
     {speaker:'B',ja:'少[すこ]しゆったり着[き]たいので、==Mサイズにします==。',translation:'Saya ingin memakainya agak longgar, jadi saya pilih ukuran M.'},
    ],
    note:'Mサイズにします terdengar sangat alami saat berbicara dengan pramuniaga.',
   },
   reading:{
    label:'Bacaan singkat · Memilih kado ulang tahun teman',
    ja:'友達[ともだち]の誕生日[たんじょうび]プレゼントを買[か]いにデパートへ行[い]きました。最初[さいしょ]はマグカップにしようと思[おも]っていましたが、きれいなタオルを見[み]つけたので、==タオルにしました==。ラッピングは==青[あお]いリボンにしました==。',
    translation:'Saya pergi ke department store untuk membeli kado ulang tahun teman. Awalnya saya berniat memilih mug, tetapi karena menemukan handuk yang cantik, akhirnya saya pilih handuk. Untuk bungkus kadonya saya pilih pita biru.',
    note:'マグカップにしよう (niat awal) → タオルにしました (keputusan final).',
   },
   comparison:{
    heading:'Perbandingan · N＋にする vs Nを〜く/にする vs Vことにする',
    columns:[
     {label:'N＋にする',tone:'mint'},
     {label:'Nを〜く/にする',tone:'sky'},
     {label:'V辞書形[じしょけい]＋ことにする',tone:'sand'},
    ],
    rows:[
     {aspect:'Fungsi',cells:['**Memilih satu opsi** yang ada','**Mengubah sifat** suatu benda','**Memutuskan suatu tindakan**']},
     {aspect:'Ciri struktur',cells:['`N + にする` (tanpa を)','`Nを + sifat + く/にする`','`V kamus / V-ない + ことにする`']},
     {aspect:'Contoh',ja:true,cells:['==カレーにします==。','味[あじ]を==辛[から]くします==。','今日[きょう]は==早[はや]く寝[ね]ることにします==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Wajib partikel に, bukan を!',
     wrong:'昼[ひる]ごはんはラーメンをします。',
     right:'昼[ひる]ごはんは==ラーメンにします==。',
     reason:'Untuk menyatakan pilihan dari menu/opsi, gunakan **Nにします** (`ラーメンにします`), tidak pernah `ラーメンをします`.',
    },
    {
     kind:'boundary',
     badge:'Tertukar memilih opsi vs mengubah sifat',
     wrong:'音[おと]を静[しず]かにします（ketika maksudnya memilih kamar yang tenang）。',
     right:'==静[しず]かな部屋[へや]にします==。',
     reason:'Jika memilih kamar yang memang sudah tenang dari beberapa pilihan, pakai **静[しず]かな部屋[へや]にします**.',
    },
   ],
  },
  writing:{
   heading:'Bayangkan kamu sedang di kafe atau toko—pilih menu atau barang favoritmu!',
   prompt:'Tulis 1–2 kalimat memakai Nにします / Nにしました beserta alasan singkatnya.',
   starter:'（alasan）ので、（pilihan N）==にします==。',
   aids:[
    {ja:'コーヒーにします',meaning:'pilih kopi'},
    {ja:'これにします',meaning:'pilih yang ini'},
    {ja:'Mサイズにします',meaning:'pilih ukuran M'},
    {ja:'日曜日[にちようび]にしましょう',meaning:'pilih hari Minggu yuk'},
    {ja:'カードにします',meaning:'bayar pakai kartu'},
   ],
   placeholder:'Tulis pilihanmu dengan Nにします di sini…',
   rubric:[
    'Menggunakan partikel に (bukan を) di belakang nomina pilihan.',
    'Menyatakan pemilihan satu opsi dari alternatif yang ada.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pilih sekarang',value:'N + ==にします==',isJa:true},
    {key:'Sudah dipilih',value:'N + ==にしました==',isJa:true},
    {key:'Mengajak pilih',value:'N + ==にしましょう==',isJa:true},
    {key:'Bertanya',value:'==何[なに]にしますか==',isJa:true},
   ],
   exceptionTitle:'Selalu に, jangan を!',
   exceptionBody:'Memilih menu/opsi memakai **Nにします** (`これにします`). Jika memutuskan **tindakan** (verba), tambahkan こと: **Vことにします**.',
   reminder:{ja:'お飲[の]み物[もの]は==紅茶[こうちゃ]にします==。',translation:'Untuk minumannya saya pilih teh hitam.'},
   relatedTitle:'Keluarga keputusan & pilihan',
   related:[
    {ja:'〜ことにする',meaning:'memutuskan tindakan (V)'},
    {ja:'〜くする / にする',meaning:'mengubah keadaan benda'},
    {ja:'〜ことにしている',meaning:'menjadikan kebiasaan'},
   ],
  },
  practiceLead:'Gunakan partikel に (bukan を) setelah nomina pilihan, dan bedakan memilih opsi yang tersedia (Nにします) dari mengubah sifat benda (Nを〜く/にします).',
 },

 G040:{
  id:'G040',
  strandLabel:'Perbandingan & Jumlah · Kecukupan (だけで)',
  meaning:{
   heading:'Menyatakan jumlah atau tindakan sederhana saja sudah cukup memberi hasil.',
   lead:'Bukan sekadar “hanya” biasa! Ketika **だけ** (pembatasan) bergabung dengan **で** (sarana/cara) lalu diikuti **hasil positif** di belakangnya, ==〜だけで== memancarkan rasa kagum atau lega: **“Cukup dengan … saja, sudah bisa …!”**',
   beforeAfter:{
    beforeLabel:'Hanya menyebut jumlah biasa',
    beforeText:'8,000円[えん]でこのジャケットが買[か]えます。',
    beforeIsJapanese:true,
    beforeSub:'Dengan 8.000 yen jaket ini bisa dibeli.',
    afterLabel:'Menekankan kecukupan dengan unsur itu saja (だけで)',
    afterJa:'8,000円[えん]==だけで==このジャケットが買[か]えます。',
    afterSub:'Hanya dengan 8.000 yen saja, jaket ini sudah bisa dibeli!',
   },
   breakdownTitle:'Bedah peran kalimat · sarana terbatas (だけで) + hasil yang tercapai',
   tokens:[
    {ja:'8,000円[えん]',role:'Jumlah / sarana',literal:'8.000 yen'},
    {ja:'==だけで==',role:'“Cukup dengan … saja”',literal:'hanya dengan itu',focus:true},
    {ja:'このジャケットが買[か]えます',role:'Hasil yang tercapai',literal:'jaket ini bisa dibeli'},
   ],
   contextSignals:['〜だけで〜できる / 買[か]える','見[み]るだけで (hanya dengan melihat)','ボタンを押[お]すだけで','スマホ一[ひと]つだけで'],
  },
  formation:{
   heading:'Tempelkan だけで di belakang nomina, jumlah, atau kata kerja kamus.',
   lead:'Perhatikan sambungan verba: **selalu pakai bentuk kamus (`V辞書形[じしょけい]`)** sebelum ==だけで== (`見[み]るだけで`, `押[お]すだけで`), jangan pernah memakai bentuk ます (`見[み]ますだけで` ×)! Berbeda dari しか〜ない, predikat belakang **だけで** umumnya **positif** (sering bentuk potensial).',
   chainTitle:'(Nomina / Jumlah / V kamus) + だけで + Hasil',
   chainKind:'formula',
   steps:[
    {form:'N / Jumlah / V kamus',label:'8,000円[えん] · 見[み]る · 押[お]す'},
    {form:'＋ ==だけで==',label:'“hanya dengan … saja”',focus:true},
    {form:'Hasil (sering potensial)',label:'買[か]えます · 分[わ]かります · できます'},
   ],
   tables:[
    {
     heading:'Pola sambungan 〜だけで untuk jumlah, alat, dan tindakan',
     headers:['Unsur depan','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Jumlah / Biaya','==五分[ごふん]だけで==駅[えき]まで行[い]けます。','Hanya dengan 5 menit saja sudah bisa sampai ke stasiun.'],
       jaCols:[1],
       badge:{text:'Jumlah',tone:'mint'},
      },
      {
       cells:['Sarana / Benda','==スマートフォンだけで==チケットが買[か]えます。','Hanya dengan ponsel saja tiket sudah bisa dibeli.'],
       jaCols:[1],
      },
      {
       cells:['Tindakan (V kamus)','写真[しゃしん]を==見[み]るだけで==元気[げんき]になります。','Hanya dengan melihat fotonya saja saya sudah semangat lagi.'],
       jaCols:[1],
       badge:{text:'V kamus!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Makna “cukup” muncul dari **hubungan sarana + hasil**, bukan dari kata だけで sendirian! Selain itu, bila memakai verba, bentuknya wajib **V kamus** (`聞[き]くだけで`, bukan `聞[き]きますだけで`).',
   qa:[
    {speaker:'A',ja:'このコーヒーメーカー、使[つか]い方[かた]は難[むずか]しいですか。',translation:'Mesin kopi ini cara pakainya susah nggak?'},
    {speaker:'B',ja:'いいえ、水[みず]と粉[こな]を入[い]れてボタンを==押[お]すだけで==おいしいコーヒーができますよ。',translation:'Enggak, cukup masukkan air dan bubuk lalu tekan tombol saja, kopi enak langsung jadi kok.'},
   ],
  },
  examples:{
   heading:'Sangat efektif untuk menjelaskan kepraktisan alat, promo harga, dan efek emosional ringan.',
   lead:'Lihat perbedaannya dengan **しか〜ない**: di sini fokusnya adalah **betapa mudah atau cukupnya** syarat yang dibutuhkan untuk mencapai hasil.',
   sentence:{
    label:'Kalimat · Harga terjangkau saat belanja',
    ja:'8,000円[えん]==だけで==このジャケットが買[か]えます。',
    translation:'Hanya dengan 8.000 yen saja jaket ini bisa dibeli.',
    note:'8,000円[えん]だけで (sarana cukup) + 買[か]えます (hasil tercapai).',
   },
   dialogue:{
    label:'Percakapan · Rekomendasi aplikasi belajar kanji',
    turns:[
     {speaker:'A',ja:'毎日[まいにち]忙[いそが]しくて、漢字[かんじ]を勉強[べんきょう]する時間[じかん]がないんです。',translation:'Tiap hari sibuk sampai tidak punya waktu belajar kanji nih.'},
     {speaker:'B',ja:'このアプリなら、一日[いちにち]==十分[じゅっぷん]だけで==復習[ふくしゅう]ができますよ。',translation:'Kalau pakai aplikasi ini, cukup sepuluh menit sehari saja sudah bisa mengulang materi lho.'},
    ],
    note:'Menekankan betapa ringannya syarat waktu yang diperlukan.',
   },
   reading:{
    label:'Bacaan singkat · Sistem check-in otomatis hotel',
    ja:'最近[さいきん]のホテルはとても便利[べんり]になりました。受付[うけつけ]でQRコードを==見[み]せるだけで==チェックインが終[お]わります。大[おお]きな荷物[にもつ]があっても、==三分[さんぷん]だけで==部屋[へや]のカギを受[う]け取[と]れるので助[たす]かります。',
    translation:'Hotel zaman sekarang jadi sangat praktis. Cukup menunjukkan kode QR di meja resepsionis saja, check-in langsung selesai. Meski membawa koper besar, hanya dalam tiga menit saja kita sudah bisa menerima kunci kamar, jadi sangat terbantu.',
    note:'見[み]せるだけで (V kamus + だけで) dan 三分[さんぷん]だけで (jumlah + だけで).',
   },
   comparison:{
    heading:'Perbandingan · 〜だけで (cukup / positif) vs 〜しか〜ない (terbatas / negatif)',
    columns:[
     {label:'〜だけで + Positif',tone:'mint'},
     {label:'〜しか + Negatif',tone:'sky'},
    ],
    rows:[
     {aspect:'Fokus perasaan',cells:['**Sudah cukup / praktis** hanya dengan itu','**Terbatas / sedikit** (cuma segitu)']},
     {aspect:'Predikat belakang',cells:['Umumnya **positif** (`買[か]えます`, `できます`)','**Wajib negatif** (`ありません`, `買[か]えません`)']},
     {aspect:'Contoh',ja:true,cells:['千円[せんえん]==だけで==買[か]えます。','千円[せんえん]==しか==持[も]っていません。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Sebelum だけで wajib bentuk kamus, bukan ます',
     wrong:'このアプリは名前[なまえ]を入力[にゅうりょく]しますだけで登録[とうろく]できます。',
     right:'このアプリは名前[なまえ]を==入力[にゅうりょく]するだけで==登録[とうろく]できます。',
     reason:'Kata kerja sebelum だけで selalu memakai **bentuk kamus** (`入力[にゅうりょく]するだけで`), bukan bentuk ます.',
    },
    {
     kind:'boundary',
     badge:'Pastikan hasil di belakang masuk akal secara logika',
     wrong:'8,000円[えん]だけで10,000円[えん]のジャケットが買[か]えます。',
     right:'割引[わりびき]を使[つか]えば、8,000円[えん]==だけで==このジャケットが買[か]えます。',
     reason:'Kecukupan harus cocok dengan situasi nyata—tanpa diskon, 8.000 yen belum cukup untuk barang 10.000 yen.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu hal yang cukup dilakukan dengan cara sederhana, waktu singkat, atau biaya murah.',
   prompt:'Tulis 1–2 kalimat memakai N/jumlah + だけで atau V kamus + だけで.',
   starter:'（alat / waktu / V kamus）==だけで==、（hasil yang bisa dicapai）。',
   aids:[
    {ja:'見[み]るだけで',meaning:'hanya dengan melihat'},
    {ja:'押[お]すだけで',meaning:'hanya dengan menekan'},
    {ja:'スマホだけで',meaning:'hanya dengan ponsel'},
    {ja:'五分[ごふん]だけで',meaning:'hanya dalam 5 menit'},
    {ja:'〜ができます',meaning:'bisa …'},
   ],
   placeholder:'Tulis kalimat kecukupan 〜だけで di sini…',
   rubric:[
    'Menggunakan nomina/jumlah atau V bentuk kamus (bukan V ます) sebelum だけで.',
    'Menyebutkan hasil yang tercapai di klausa belakang.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Nomina/Jumlah',value:'N / Jumlah + ==だけで== + Hasil',isJa:true},
    {key:'Verba',value:'V kamus + ==だけで== + Hasil',isJa:true},
    {key:'Predikat',value:'Umumnya positif (potensial / hasil)'},
    {key:'Register',value:'Lisan & Tulisan'},
   ],
   exceptionTitle:'Selalu bentuk kamus!',
   exceptionBody:'Jangan menyelipkan ます sebelum だけで (`見[み]るだけで`, bukan `見[み]ますだけで`).',
   reminder:{ja:'このボタンを押[お]す==だけで==お湯[ゆ]がわきます。',translation:'Hanya dengan menekan tombol ini saja air langsung mendidih.'},
   relatedTitle:'Keluarga pembatasan',
   related:[
    {ja:'〜しか〜ない',meaning:'hanya (wajib negatif)'},
    {ja:'〜だけ',meaning:'hanya (netral)'},
    {ja:'〜ばかり',meaning:'melulu / terus-menerus'},
   ],
  },
  practiceLead:'Gunakan bentuk kamus untuk verba sebelum だけで, lalu hubungkan sarana yang sederhana itu dengan hasil yang tercapai.',
 },

 G041:{
  id:'G041',
  strandLabel:'Perbandingan & Jumlah · Pembatasan (しか〜ない)',
  meaning:{
   heading:'Membatasi jumlah atau pilihan dengan nada kurang atau hanya tersisa itu.',
   lead:'Mau bilang **“Di dompetku cuma ada 8.000 yen”** atau **“Di toko ini cuma tersisa warna biru”**? Pakai ==〜しか〜ない==! Meski akhir kalimatnya **wajib negatif**, artinya **BUKAN “tidak ada”**, melainkan **“hanya ada segitu (tidak ada selebihnya)”**.',
   beforeAfter:{
    beforeLabel:'Menyebut jumlah secara netral (だけ)',
    beforeText:'今[いま]、8,000円[えん]だけ持[も]っています。',
    beforeIsJapanese:true,
    beforeSub:'Sekarang saya membawa 8.000 yen saja (netral).',
    afterLabel:'Menekankan keterbatasan (しか〜ない)',
    afterJa:'今[いま]、8,000円[えん]==しか==持[も]==っていません==。',
    afterSub:'Sekarang saya cuma punya 8.000 yen (tidak punya lebih dari itu).',
   },
   breakdownTitle:'Bedah peran kalimat · unsur terbatas (しか) + wajib negatif (ない)',
   tokens:[
    {ja:'今[いま]、',role:'Waktu',literal:'sekarang'},
    {ja:'8,000円[えん]==しか==',role:'Batas jumlah',literal:'hanya 8.000 yen',focus:true},
    {ja:'持[も]==っていません==',role:'Wajib bentuk negatif',literal:'tidak membawa (lebih)',focus:true},
   ],
   contextSignals:['〜しかありません','〜しかいません','〜しかできない','〜でしか買[か]えない'],
  },
  formation:{
   heading:'Pasang しか setelah nomina atau jumlah, lalu tutup dengan bentuk negatif.',
   lead:'Aturan partikelnya sangat rapi: **しか menggantikan は・が・を** (jadi langsung `水[みず]しか飲[の]みません`, bukan `水[みず]をしか`), tetapi **menempel di belakang partikel lain** seperti `で`, `に`, `から`, `と` (`この店[みせ]==でしか==買[か]えません`).',
   chainTitle:'N / Jumlah + しか + Predikat Negatif',
   chainKind:'formula',
   steps:[
    {form:'N / Jumlah',label:'8,000円[えん] · 三人[さんにん] · 青[あお]'},
    {form:'＋ ==しか==',label:'Gantikan が / を; ikuti で / に'},
    {form:'==Predikat Negatif==',label:'ありません · いません · 買[か]えません',focus:true},
   ],
   tables:[
    {
     heading:'Aturan partikel bersama 〜しか〜ない',
     headers:['Partikel asal','Gabungan dengan しか','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['が / を (hilang)','N + ==しか== + Negatif','冷蔵庫[れいぞうこ]に牛乳[ぎゅうにゅう]==しかありません==。','Di kulkas cuma ada susu.'],
       jaCols:[1,2],
       badge:{text:'Hapus が / を',tone:'mint'},
      },
      {
       cells:['で / に / から (tetap)','N + で==しか== + Negatif','このお菓子[かし]は京都[きょうと]==でしか買[か]えません==。','Camilan ini hanya bisa dibeli di Kyoto.'],
       jaCols:[1,2],
       badge:{text:'Pertahankan で/に',tone:'sand'},
      },
      {
       cells:['Jumlah orang / waktu','Jumlah + ==しか== + Negatif','会議[かいぎ]に三人[さんにん]==しか来[き]ませんでした==。','Yang datang ke rapat cuma tiga orang.'],
       jaCols:[1,2],
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** **三人[さんにん]しかいません** berarti **ada 3 orang** (bukan “3 orang tidak ada”!). Selain itu, しか〜ない hanya menyatakan pembatasan—apakah 8.000 yen cukup atau kurang bergantung pada harga barangnya.',
   qa:[
    {speaker:'A',ja:'もうすぐ発表[はっぴょう]ですね。時間[じかん]はどのくらい残[のこ]っていますか。',translation:'Sebentar lagi presentasi ya. Waktunya tinggal berapa lama lagi?'},
    {speaker:'B',ja:'あと五分[ごふん]==しかありません==。急[いそ]いで準備[じゅんび]しましょう！',translation:'Tinggal lima menit lagi nih. Ayo buruan bersiap!'},
   ],
  },
  examples:{
   heading:'Sangat hidup untuk menyebut keterbatasan uang, waktu, stok warna, atau lokasi khusus.',
   lead:'Perhatikan bahwa **〜でしか〜ない** (“hanya bisa di …”) adalah pola favorit di iklan kuliner, oleh-oleh daerah, dan soal bacaan JLPT N4.',
   sentence:{
    label:'Kalimat · Mengecek isi dompet',
    ja:'今[いま]、8,000円[えん]==しか==持[も]==っていません==。',
    translation:'Sekarang saya hanya membawa 8.000 yen.',
    note:'しか menggantikan を (8,000円[えん]を持[も]っている → 8,000円[えん]しか持[も]っていない).',
   },
   dialogue:{
    label:'Percakapan · Menanyakan stok warna baju di toko',
    turns:[
     {speaker:'A',ja:'すみません、このセーターの白[しろ]はありますか。',translation:'Permisi, sweter ini apakah ada yang warna putih?'},
     {speaker:'B',ja:'申[もう]し訳[わけ]ありません。今[いま]は青[あお]==しか残[のこ]っていません==。',translation:'Mohon maaf. Sekarang hanya tersisa warna biru saja.'},
    ],
    note:'しか tidak terbatas pada angka—bisa membatasi warna, jenis, atau pilihan.',
   },
   reading:{
    label:'Bacaan singkat · Oleh-oleh khas stasiun lokal',
    ja:'旅行[りょこう]の帰[かえ]りに、駅[えき]の売店[ばいてん]でりんごのジャムを買[か]いました。店員[てんいん]さんによると、このジャムはこの町[まち]==でしか作[つく]っていない==そうです。季節[きせつ]限定[げんてい]なので、秋[あき]==しか買[か]えません==。いいお土産[みやげ]が見[み]つかりました。',
    translation:'Sepulang liburan, saya membeli selai apel di kios stasiun. Kata pegawainya, selai ini hanya dibuat di kota ini saja. Karena edisi musiman, hanya bisa dibeli pada musim gugur. Saya menemukan oleh-oleh yang bagus.',
    note:'この町[まち]でしか (mempertahankan で) dan 秋[あき]しか (membatasi musim).',
   },
   comparison:{
    heading:'Perbandingan · 〜しか〜ない vs 〜だけ',
    columns:[
     {label:'〜しか + Negatif',tone:'mint'},
     {label:'〜だけ + Positif / Negatif',tone:'sky'},
    ],
    rows:[
     {aspect:'Rasa kalimat',cells:['Menekankan **sedikit / terbatas / eksklusif**','**Netral** (sekadar menyebut batas)']},
     {aspect:'Aturan predikat',cells:['**WAJIB negatif** (`ありません`, `飲[の]みません`)','Bebas positif atau negatif (`あります`, `ありません`)']},
     {aspect:'Contoh',ja:true,cells:['水[みず]==しか飲[の]みません==。','水[みず]==だけ飲[の]みます==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'しか WAJIB ditutup predikat negatif!',
     wrong:'財布[さいふ]に千円[せんえん]しかあります。',
     right:'財布[さいふ]に千円[せんえん]==しかありません==。',
     reason:'Tidak pernah boleh memakai predikat positif setelah しか. Ubah あります menjadi **ありません**.',
    },
    {
     kind:'boundary',
     badge:'Jangan hilangkan partikel で / に sebelum しか',
     wrong:'この切符[きっぷ]は窓口[まどぐち]しか買[か]えません。',
     right:'この切符[きっぷ]は窓口[まどぐち]==でしか買[か]えません==。',
     reason:'しか hanya menggantikan が dan を. Untuk lokasi tindakan, tetap pertahankan **で** menjadi **窓口[まどぐち]でしか**.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu keterbatasan waktu, barang, atau tempat eksklusif memakai 〜しか〜ない.',
   prompt:'Tulis 1–2 kalimat memakai N/jumlah + しか + predikat negatif (boleh juga 〜でしか〜ない).',
   starter:'（waktu / tempat）は（N / jumlah）==しか==（predikat negatif）。',
   aids:[
    {ja:'〜しかありません',meaning:'cuma ada …'},
    {ja:'〜しかいません',meaning:'cuma ada … (orang/hewan)'},
    {ja:'〜しか持[も]っていません',meaning:'cuma punya / bawa …'},
    {ja:'〜でしか買[か]えません',meaning:'hanya bisa dibeli di …'},
    {ja:'〜しかできません',meaning:'cuma bisa …'},
   ],
   placeholder:'Tulis kalimat 〜しか〜ない milikmu di sini…',
   rubric:[
    'Menutup kalimat dengan bentuk negatif (ありません / いません / V-ません).',
    'Menghapus が/を sebelum しか, tetapi mempertahankan で/に jika diperlukan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'N / Jumlah + ==しか== + ==Negatif==',isJa:true},
    {key:'が / を',value:'Hilang (`水[みず]しか飲[の]まない`)',isJa:true},
    {key:'で / に',value:'Tetap ada (`ここ==でしか==買[か]えない`)',isJa:true},
    {key:'Makna',value:'“Hanya ada segitu” (bukan nol!)'},
   ],
   exceptionTitle:'Negatif ≠ Tidak ada!',
   exceptionBody:'**五人[ごにん]しか来[き]ませんでした** artinya **5 orang datang** (tapi cuma 5 orang), bukan 5 orang tidak datang!',
   reminder:{ja:'時間[じかん]があと十分[じゅっぷん]==しかありません==。',translation:'Waktunya tinggal sepuluh menit lagi.'},
   relatedTitle:'Keluarga pembatasan',
   related:[
    {ja:'〜だけで',meaning:'cukup dengan … saja'},
    {ja:'〜だけ',meaning:'hanya (netral)'},
    {ja:'〜ばかり',meaning:'melulu / penuh dengan'},
   ],
  },
  practiceLead:'Selalu pasangkan しか dengan predikat negatif, hapus が/を tetapi pertahankan で/に, dan ingat maknanya adalah “hanya segitu”, bukan ketiadaan.',
 },
};
