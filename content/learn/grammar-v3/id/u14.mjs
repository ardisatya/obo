export default {
 G089:{
  id:'G089',
  strandLabel:'Posisi Ruang · Atas, Bawah, Dalam',
  meaning:{
   heading:'Menyebut posisi di atas, di bawah, dan di dalam dengan N の 上[うえ]・下[した]・中[なか].',
   lead:'Di bahasa Jepang, kata posisi seperti **上[うえ]** (atas), **下[した]** (bawah), dan **中[なか]** (dalam) adalah **kata benda**. Karena itu, urutannya dibalik dari bahasa Indonesia: sebut **bendanya dulu**, tambah **の**, baru kata posisinya (**机[つくえ]の上[うえ]** = atas meja).',
   beforeAfter:{
    beforeLabel:'Urutan Indonesia',
    beforeText:'Di ==atas== meja',
    beforeIsJapanese:false,
    beforeSub:'Posisi dulu, baru nama bendanya.',
    afterLabel:'Urutan Jepang (N の + Posisi + に)',
    afterJa:'==机[つくえ]の上[うえ]に==本[ほん]があります。',
    afterSub:'Di atas meja ada buku.',
   },
   breakdownTitle:'Bedah frasa · Benda + の + Posisi + に',
   tokens:[
    {ja:'机[つくえ]==の==',role:'Benda patokan',literal:'meja'},
    {ja:'==上[うえ]== / ==下[した]== / ==中[なか]==',role:'Kata posisi',literal:'atas / bawah / dalam',focus:true},
    {ja:'==に==',role:'Partikel lokasi',literal:'di',focus:true},
   ],
  },
  formation:{
   heading:'Rangkai N + の + 上[うえ]/下[した]/中[なか] + に (atau で bila ada aktivitas).',
   lead:'Begitu frasa **N の 上[うえ] / 下[した] / 中[なか]** terbentuk, ia bertindak seperti nama tempat biasa: pakai **に** untuk keberadaan (あります/います), dan pakai **で** untuk kegiatan (部屋[へや]の中[なか]==で==勉強[べんきょう]します).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Benda patokan (N)',label:'机[つくえ] / いす / かばん'},
    {form:'==の== + ==上[うえ]・下[した]・中[なか]==',label:'Posisi ruang',focus:true},
    {form:'に + あります / います',label:'Keberadaan'},
   ],
   workedParts:['かばん','==の中[なか]==','に財布[さいふ]があります。'],
   workedTranslation:'Di dalam tas ada dompet.',
   tables:[
    {
     heading:'Tiga kata posisi dasar: 上[うえ], 下[した], 中[なか]',
     headers:['Posisi','Contoh frasa','Contoh kalimat & arti'],
     rows:[
      {cells:['Di atas','机[つくえ]==の上[うえ]==','机[つくえ]==の上[うえ]に==パソコンがあります。（Di atas meja ada laptop.）'],jaCols:[1,2]},
      {cells:['Di bawah','ベッド==の下[した]==','ベッド==の下[した]に==猫[ねこ]がいます。（Di bawah tempat tidur ada kucing.）'],jaCols:[1,2]},
      {cells:['Di dalam','箱[はこ]==の中[なか]==','箱[はこ]==の中[なか]に==手紙[てがみ]があります。（Di dalam kotak ada surat.）'],jaCols:[1,2]},
      {cells:['Di luar (lawan 中[なか])','部屋[へや]==の外[そと]==','部屋[へや]==の外[そと]に==自転車[じてんしゃ]があります。（Di luar kamar ada sepeda.）'],jaCols:[1,2],badge:{text:'Bonus',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'かぎはどこにありますか。',translation:'Kuncinya ada di mana?'},
    {speaker:'B',ja:'かばん==の中[なか]に==ありますよ。',translation:'Ada di dalam tas kok.'},
   ],
  },
  examples:{
   heading:'Kunci untuk mencari barang yang terselip di rumah.',
   lead:'Kamu juga bisa menumpuk dua posisi sekaligus memakai の, seperti **棚[たな]の上[うえ]の箱[はこ]の中[なか]** (“di dalam kotak yang ada di atas rak”).',
   sentence:{
    label:'Kalimat · Mencari barang di rumah',
    ja:'テーブル==の下[した]に==スリッパがあります。',
    translation:'Di bawah meja ada sandal rumah.',
    note:'Perhatikan partikel に menempel di paling akhir frasa posisi.',
   },
   dialogue:{
    label:'Percakapan · Mencari paspor',
    turns:[
     {speaker:'A',ja:'あれ、パスポートはどこに置[お]きましたか。',translation:'Lho, paspornya tadi ditaruh di mana?'},
     {speaker:'B',ja:'机[つくえ]の引[ひ]き出[だ]し==の中[なか]に==ありますよ。',translation:'Ada di dalam laci meja kok.'},
    ],
    note:'引[ひ]き出[だ]しの中[なか]に = di dalam laci.',
   },
   reading:{
    label:'Bacaan singkat · Isi ruang tamu',
    ja:'テーブル==の上[うえ]に==花[はな]とカップがあります。いす==の下[した]に==白[しろ]い猫[ねこ]が寝[ね]ています。冷蔵庫[れいぞうこ]==の中[なか]に==冷[つめ]たいジュースがあります。',
    translation:'Di atas meja ada bunga dan cangkir. Di bawah kursi ada kucing putih yang sedang tidur. Di dalam kulkas ada jus dingin.',
    note:'Ketiga posisi dasar (上[うえ], 下[した], 中[なか]) membuat gambaran ruangan terasa sangat visual.',
   },
   comparison:{
    heading:'N の中[なか]に (keberadaan) vs N の中[なか]で (aktivitas)',
    leftLabel:'N の中[なか]に',
    rightLabel:'N の中[なか]で',
    rows:[
     {aspect:'Kata kerja',left:'Keberadaan (**あります / います**)',right:'Kegiatan aktif (**食[た]べる / 遊[あそ]ぶ / 話[はな]す**)'},
     {aspect:'Contoh',left:'部屋[へや]==の中[なか]に==犬[いぬ]がいます。',right:'部屋[へや]==の中[なか]で==遊[あそ]びます。',ja:true},
     {aspect:'Arti',left:'Di dalam kamar ada anjing.',right:'Bermain di dalam kamar.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Urutan terbalik',
     wrong:'上[うえ]の机[つくえ]に本[ほん]があります。',
     right:'==机[つくえ]の上[うえ]に==本[ほん]があります。',
     reason:'Nama benda patokan (机[つくえ]) selalu di depan **の**, sedangkan kata posisinya (上[うえ]) di belakang **の**.',
    },
    {
     kind:'error',
     badge:'Lupa partikel の',
     wrong:'かばん中[なか]に財布[さいふ]があります。',
     right:'かばん==の中[なか]に==財布[さいふ]があります。',
     reason:'Karena dua-duanya kata benda, wajib dihubungkan dengan **の** (**かばんの中[なか]に**).',
    },
   ],
  },
  writing:{
   heading:'Coba jelaskan letak dua barang di rumahmu.',
   prompt:'Tulis 2 kalimat memakai N の 上[うえ]・下[した]・中[なか] tentang barang yang ada di mejamu atau di dalam tasmu.',
   aids:[
    {ja:'机[つくえ]の上[うえ]に',meaning:'di atas meja'},
    {ja:'いすの下[した]に',meaning:'di bawah kursi'},
    {ja:'かばんの中[なか]に',meaning:'di dalam tas'},
    {ja:'があります / がいます',meaning:'ada (benda / makhluk hidup)'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Urutan selalu Benda + の + Posisi + に.',
    'Tidak menghilangkan partikel の di antara benda dan kata posisinya.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Di atas',value:'N + ==の上[うえ]に==',isJa:true},
    {key:'Di bawah',value:'N + ==の下[した]に==',isJa:true},
    {key:'Di dalam',value:'N + ==の中[なか]に==',isJa:true},
    {key:'Urutan',value:'Benda patokan dulu → ==の== → Posisi',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu taruh **bendanya dulu + の + kata posisi** (**机[つくえ]の上[うえ]に**, bukan 上[うえ]の机[つくえ]に).',
   reminder:{ja:'机[つくえ]==の上[うえ]に==本[ほん]があります。',translation:'Di atas meja ada buku.'},
   relatedTitle:'Kata posisi lainnya',
   related:[
    {ja:'N の前[まえ]・後[うし]ろ',meaning:'di depan / di belakang'},
    {ja:'N の右[みぎ]・左[ひだり]',meaning:'di kanan / di kiri'},
    {ja:'N の隣[となり]・近[ちか]く',meaning:'di sebelah / di dekat'},
   ],
  },
  practiceLead:'Perhatikan urutan Benda + の + 上[うえ]/下[した]/中[なか] dan pilih partikel に (keberadaan) vs で (aktivitas).',
 },

 G090:{
  id:'G090',
  strandLabel:'Posisi Ruang · Depan & Belakang',
  meaning:{
   heading:'Menyebut letak di depan dan di belakang dengan N の 前[まえ]・後[うし]ろ.',
   lead:'Untuk bilang **“di depan stasiun”** atau **“di belakang sekolah”**, gunakan pola yang sama: **Patokan + の + 前[まえ]** (depan) atau **後[うし]ろ** (belakang). Perhatikan bacaan khususnya: 後[うし]ろ dibaca **うしろ**!',
   beforeAfter:{
    beforeLabel:'Hanya menyebut gedungnya',
    beforeText:'駅[えき]で会[あ]いましょう。',
    beforeIsJapanese:true,
    beforeSub:'Ayo ketemu di stasiun. (Di bagian mana?)',
    afterLabel:'Perjelas titiknya dengan の前[まえ]',
    afterJa:'==駅[えき]の前[まえ]で==会[あ]いましょう。',
    afterSub:'Ayo ketemu di depan stasiun.',
   },
   breakdownTitle:'Bedah frasa · N の前[まえ] (depan) vs N の後[うし]ろ (belakang)',
   tokens:[
    {ja:'駅[えき]==の前[まえ]==',role:'Di depan (patokan)',literal:'depan stasiun',focus:true},
    {ja:'ビル==の後[うし]ろ==',role:'Di belakang (patokan)',literal:'belakang gedung',focus:true},
   ],
  },
  formation:{
   heading:'Hubungkan dengan の—dan waspadai beda 後[うし]ろ (ruang) vs 後[あと] (waktu)!',
   lead:'Kanjinya sama, tapi bacaannya beda jauh: untuk **tempat (“di belakang”)** dibaca **うしろ** (後[うし]ろ), sedangkan untuk **waktu (“sesudah”)** dibaca **あと** (後[あと]で).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Gedung / Orang (N)',label:'駅[えき] / 学校[がっこう] / 私[わたし]'},
    {form:'==の== + ==前[まえ]・後[うし]ろ==',label:'Depan / belakang',focus:true},
    {form:'に / で',label:'Keberadaan / aksi'},
   ],
   workedParts:['学校[がっこう]','==の後[うし]ろ==','に公園[こうえん]があります。'],
   workedTranslation:'Di belakang sekolah ada taman.',
   tables:[
    {
     heading:'Pemakaian N の前[まえ] dan N の後[うし]ろ',
     headers:['Posisi','Contoh kalimat','Arti'],
     rows:[
      {cells:['Depan bangunan','駅[えき]==の前[まえ]に==コンビニがあります。','Di depan stasiun ada minimarket.'],jaCols:[1]},
      {cells:['Belakang bangunan','郵便局[ゆうびんきょく]==の後[うし]ろに==駐車場[ちゅうしゃじょう]があります。','Di belakang kantor pos ada tempat parkir.'],jaCols:[1]},
      {cells:['Posisi orang di foto','田中[たなか]さん==の後[うし]ろに==妹[いもうと]がいます。','Di belakang Tanaka ada adik perempuan saya.'],jaCols:[1],badge:{text:'Foto',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'バス停[てい]はどこにありますか。',translation:'Halte bus ada di mana?'},
    {speaker:'B',ja:'デパート==の前[まえ]に==あります。',translation:'Ada di depan department store.'},
   ],
  },
  examples:{
   heading:'Sangat berguna untuk janjian ketemu dan menjelaskan foto.',
   lead:'Di Jepang, titik ketemuan paling klasik adalah **駅[えき]の前[まえ]** (“depan stasiun”) atau **改札[かいさつ]の前[まえ]** (“depan gerbang tiket”).',
   sentence:{
    label:'Kalimat · Janjian ketemuan',
    ja:'三時[さんじ]に本屋[ほんや]==の前[まえ]で==待[ま]っています。',
    translation:'Jam tiga saya menunggu di depan toko buku.',
    note:'Karena 待[ま]っています (“menunggu”) adalah aktivitas, gunakan partikel で setelah 前[まえ].',
   },
   dialogue:{
    label:'Percakapan · Mencari tempat parkir sepeda',
    turns:[
     {speaker:'A',ja:'すみません、自転車[じてんしゃ]はどこに止[と]めますか。',translation:'Permisi, sepeda diparkir di mana ya?'},
     {speaker:'B',ja:'ビル==の後[うし]ろに==置[お]き場[ば]がありますよ。',translation:'Di belakang gedung ada tempat parkirnya kok.'},
    ],
    note:'ビル (gedung) + の後[うし]ろに = di belakang gedung.',
   },
   reading:{
    label:'Bacaan singkat · Foto kelulusan',
    ja:'これはクラスの写真[しゃしん]です。先生[せんせい]==の後[うし]ろに==私[わたし]が立[た]っています。私[わたし]==の前[まえ]に==キムさんが座[すわ]っています。',
    translation:'Ini foto kelas kami. Di belakang guru saya berdiri. Di depan saya Kim duduk.',
    note:'前[まえ] dan 後[うし]ろ dipakai mulus untuk mendeskripsikan barisan orang maupun bangunan.',
   },
   comparison:{
    heading:'Dua bacaan kanji sama: 後[うし]ろ (ruang) vs 後[あと] (waktu)',
    leftLabel:'後[うし]ろ (Lokasi)',
    rightLabel:'後[あと] (Waktu)',
    rows:[
     {aspect:'Arti',left:'**Di belakang** (posisi ruang)',right:'**Sesudah / nanti** (urutan waktu)'},
     {aspect:'Contoh',left:'家[いえ]==の後[うし]ろに==庭[にわ]があります。',right:'仕事[しごと]==の後[あと]で==飲[の]みます。',ja:true},
     {aspect:'Terjemahan',left:'Di belakang rumah ada halaman.',right:'Setelah kerja saya pergi minum.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Salah baca 後 di lokasi',
     wrong:'駅[えき]の後[あと]に銀行[ぎんこう]があります。',
     right:'駅[えき]==の後[うし]ろに==銀行[ぎんこう]があります。',
     reason:'Untuk posisi ruang (“di belakang stasiun”), selalu tulis dan baca **後[うし]ろ** (うしろ), bukan あと.',
    },
    {
     kind:'boundary',
     badge:'Lupa huruf ろ pada 後ろ',
     wrong:'いすの後[うし]に猫[ねこ]がいます。',
     right:'いす==の後[うし]ろに==猫[ねこ]がいます。',
     reason:'Okurigana **ろ** wajib ditulis di belakang kanjinya → **後[うし]ろ**.',
    },
   ],
  },
  writing:{
   heading:'Coba jelaskan letak tempat di depan atau belakang suatu bangunan.',
   prompt:'Tulis 2 kalimat memakai N の前[まえ] dan N の後[うし]ろ tentang lingkungan sekitar rumah atau sekolahmu.',
   aids:[
    {ja:'駅[えき]の前[まえ]に',meaning:'di depan stasiun'},
    {ja:'学校[がっこう]の後[うし]ろに',meaning:'di belakang sekolah'},
    {ja:'コンビニ',meaning:'minimarket'},
    {ja:'があります',meaning:'ada'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menggunakan の前[まえ] dan の後[うし]ろ dengan bacaan serta huruf ろ yang tepat.',
    'Memilih に untuk keberadaan dan で untuk aktivitas.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Di depan',value:'N + ==の前[まえ]に==',isJa:true},
    {key:'Di belakang',value:'N + ==の後[うし]ろに==',isJa:true},
    {key:'Aktivitas',value:'駅[えき]==の前[まえ]で==会[あ]います (pakai で)',isJa:true},
    {key:'Bedakan',value:'後[うし]ろ (belakang) vs 後[あと] (sesudah)',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu sertakan okurigana **ろ** (**後[うし]ろ**, baca うしろ) untuk lokasi ruang, jangan tertukar dengan **後[あと]** (waktu).',
   reminder:{ja:'駅[えき]==の前[まえ]に==コンビニがあります。',translation:'Di depan stasiun ada minimarket.'},
   relatedTitle:'Kata posisi lainnya',
   related:[
    {ja:'N の上[うえ]・下[した]・中[なか]',meaning:'atas / bawah / dalam'},
    {ja:'N の右[みぎ]・左[ひだり]',meaning:'kanan / kiri'},
    {ja:'N の隣[となり]・近[ちか]く',meaning:'sebelah / dekat'},
   ],
  },
  practiceLead:'Perhatikan pasangan N の前[まえ] dan N の後[うし]ろ (bacaan うしろ) serta pilihan partikel に vs で.',
 },

 G091:{
  id:'G091',
  strandLabel:'Posisi Ruang · Kanan & Kiri',
  meaning:{
   heading:'Menunjukkan posisi kanan dan kiri dengan 右[みぎ] dan 左[ひだり].',
   lead:'Untuk menunjukkan benda atau tempat di sisi kanan (**右[みぎ]**) atau kiri (**左[ひだり]**) suatu patokan, pakai pola **N の右[みぎ]** dan **N の左[ひだり]**. Bisa juga ditambah **側[がわ]** (右側[みぎがわ] = sebelah kanan) untuk sisi jalan atau bangunan.',
   beforeAfter:{
    beforeLabel:'Belum jelas sebelah mana',
    beforeText:'銀行[ぎんこう]があります。',
    beforeIsJapanese:true,
    beforeSub:'Ada bank. (Di sebelah mana?)',
    afterLabel:'Perjelas dengan の右[みぎ] / の左[ひだり]',
    afterJa:'スーパー==の右[みぎ]に==銀行[ぎんこう]があります。',
    afterSub:'Di sebelah kanan supermarket ada bank.',
   },
   breakdownTitle:'Bedah frasa · N の右[みぎ] (kanan) & N の左[ひだり] (kiri)',
   tokens:[
    {ja:'本屋[ほんや]==の右[みぎ]==',role:'Sisi kanan',literal:'kanan toko buku',focus:true},
    {ja:'本屋[ほんや]==の左[ひだり]==',role:'Sisi kiri',literal:'kiri toko buku',focus:true},
   ],
  },
  formation:{
   heading:'Tambahkan の右[みぎ] atau の左[ひだり] setelah patokan.',
   lead:'Selain untuk lokasi (**N の右[みぎ]にあります**), **右[みぎ]** dan **左[ひだり]** juga langsung terpakai saat memberi arah jalan (**右[みぎ]へ曲[ま]がってください** = tolong belok kanan).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Patokan (N)',label:'銀行[ぎんこう] / 机[つくえ] / 私[わたし]'},
    {form:'==の== + ==右[みぎ]・左[ひだり]==',label:'Kanan / kiri',focus:true},
    {form:'に + あります / います',label:'Keberadaan'},
   ],
   workedParts:['ポスト','==の左[ひだり]==','に花屋[はなや]があります。'],
   workedTranslation:'Di sebelah kiri kotak pos ada toko bunga.',
   tables:[
    {
     heading:'Contoh lokasi dan petunjuk arah dengan 右[みぎ] & 左[ひだり]',
     headers:['Fungsi','Contoh kalimat','Arti'],
     rows:[
      {cells:['Letak benda','テレビ==の左[ひだり]に==本棚[ほんだな]があります。','Di sebelah kiri TV ada rak buku.'],jaCols:[1]},
      {cells:['Letak orang','先生[せんせい]==の右[みぎ]に==アリさんがいます。','Di sebelah kanan guru ada Ari.'],jaCols:[1]},
      {cells:['Belok arah','あそこを==右[みぎ]へ==曲[ま]がってください。','Tolong belok kanan di sana.'],jaCols:[1],badge:{text:'Arah',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'すみません、ATMはどこにありますか。',translation:'Permisi, ATM ada di mana?'},
    {speaker:'B',ja:'エレベーター==の左[ひだり]に==ありますよ。',translation:'Ada di sebelah kiri lift kok.'},
   ],
  },
  examples:{
   heading:'Sangat jelas saat memandu jalan atau menunjuk seseorang di foto.',
   lead:'Trik hafal kanji **右[みぎ]** vs **左[ひだり]**: di dalam 右[みぎ] ada komponen mulut (口[くち]) — tangan kanan biasa dipakai makan; di dalam 左[ひだり] ada komponen alat kerja (工[こう]) — ingat “kiri kerja”!',
   sentence:{
    label:'Kalimat · Menunjuk letak fasilitas',
    ja:'入口[いりぐち]==の右[みぎ]に==受付[うけつけ]があります。',
    translation:'Di sebelah kanan pintu masuk ada meja resepsionis.',
    note:'Sangat umum di gedung kantor, rumah sakit, dan hotel.',
   },
   dialogue:{
    label:'Percakapan · Menunjukkan arah di jalan',
    turns:[
     {speaker:'A',ja:'すみません、郵便局[ゆうびんきょく]はどこですか。',translation:'Permisi, kantor pos di mana ya?'},
     {speaker:'B',ja:'この道[みち]をまっすぐ行[い]くと、==左側[ひだりがわ]に==ありますよ。',translation:'Kalau jalan lurus di jalan ini, ada di sebelah kiri lho.'},
    ],
    note:'右側[みぎがわ] (“sisi kanan”) dan 左側[ひだりがわ] (“sisi kiri”) sangat alami saat memberi petunjuk di jalan.',
   },
   reading:{
    label:'Bacaan singkat · Denah kamarku',
    ja:'ドアを開[あ]けると、==右[みぎ]に==ベッドがあります。ベッド==の左[ひだり]に==勉強机[べんきょうづくえ]があります。机[つくえ]==の右[みぎ]に==小[ちい]さいゴミ箱[ばこ]を置[お]いています。',
    translation:'Begitu pintu dibuka, di sebelah kanan ada tempat tidur. Di sebelah kiri tempat tidur ada meja belajar. Di sebelah kanan meja saya menaruh tempat sampah kecil.',
    note:'Dengan 右[みぎ] dan 左[ひだり], denah seluruh ruangan bisa dijelaskan tanpa perlu gambar.',
   },
   comparison:{
    heading:'N の右[みぎ]・左[ひだり] vs N の隣[となり]',
    leftLabel:'N の右[みぎ] / の左[ひだり]',
    rightLabel:'N の隣[となり]',
    rows:[
     {aspect:'Ketepatan',left:'Menyebut **sisi kanan atau kiri** secara spesifik',right:'Menyebut **persis di sebelah** (bisa kanan/kiri)'},
     {aspect:'Contoh',left:'銀行[ぎんこう]==の右[みぎ]に==カフェがあります。',right:'銀行[ぎんこう]==の隣[となり]に==カフェがあります。',ja:true},
     {aspect:'Kapan pilih?',left:'Saat arah kanan/kiri penting (foto, peta)',right:'Saat cukup tahu bersebelahan langsung'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Tertukar kanji 右 dan 左',
     wrong:'左[みぎ]へ曲[ま]がります。',
     right:'==右[みぎ]==へ曲[ま]がります。',
     reason:'**右[みぎ]** (ada 口[くち] di bawah) = kanan; **左[ひだり]** (ada 工[こう] di bawah) = kiri. Jangan sampai terbalik!',
    },
    {
     kind:'boundary',
     badge:'Lupa の setelah patokan',
     wrong:'銀行[ぎんこう]右[みぎ]に店[みせ]があります。',
     right:'銀行[ぎんこう]==の右[みぎ]に==店[みせ]があります。',
     reason:'Wajib hubungkan patokan dengan 右[みぎ] / 左[ひだり] menggunakan **の**.',
    },
   ],
  },
  writing:{
   heading:'Coba jelaskan letak benda di kanan dan kirimu sekarang.',
   prompt:'Tulis 2 kalimat memakai N の右[みぎ] dan N の左[ひだり] tentang benda di ruanganmu atau bangunan di kotamu.',
   aids:[
    {ja:'〜の右[みぎ]に',meaning:'di sebelah kanan …'},
    {ja:'〜の左[ひだり]に',meaning:'di sebelah kiri …'},
    {ja:'右側[みぎがわ]・左側[ひだりがわ]',meaning:'sisi kanan / kiri'},
    {ja:'があります',meaning:'ada'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Membedakan kanji dan bacaan 右[みぎ] (kanan) serta 左[ひだり] (kiri) dengan benar.',
    'Menyertakan の sebelum 右[みぎ] / 左[ひだり] ketika ada patokan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Di kanan',value:'N + ==の右[みぎ]に==',isJa:true},
    {key:'Di kiri',value:'N + ==の左[ひだり]に==',isJa:true},
    {key:'Sisi jalan',value:'==右側[みぎがわ]== / ==左側[ひだりがわ]==',isJa:true},
    {key:'Belok',value:'==右[みぎ]へ== / ==左[ひだり]へ==曲[ま]がる',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Cek dua kanji mirip ini baik-baik: **右[みぎ]** (口[くち] = kanan) dan **左[ひだり]** (工[こう] = kiri), dan selalu pakai **の** setelah patokan.',
   reminder:{ja:'スーパー==の右[みぎ]に==銀行[ぎんこう]があります。',translation:'Di sebelah kanan supermarket ada bank.'},
   relatedTitle:'Kata posisi lainnya',
   related:[
    {ja:'N の隣[となり]',meaning:'persis di sebelah'},
    {ja:'N の前[まえ]・後[うし]ろ',meaning:'di depan / di belakang'},
    {ja:'A と B の間[あいだ]',meaning:'di antara A dan B'},
   ],
  },
  practiceLead:'Pastikan 右[みぎ] (kanan) dan 左[ひだり] (kiri) tidak tertukar dan selalu dihubungkan dengan の setelah patokan.',
 },

 G092:{
  id:'G092',
  strandLabel:'Posisi Ruang · Sebelah & Dekat',
  meaning:{
   heading:'Membedakan “persis di sebelah” (隣[となり]) dan “di sekitar / dekat” (近[ちか]く).',
   lead:'Dua kata ini sering dianggap sama, padahal jaraknya berbeda: **N の隣[となり]** berarti **persis bersebelahan** (seperti tetangga atau dua bangunan berdampingan), sedangkan **N の近[ちか]く** berarti **di sekitar / dekat** area itu.',
   beforeAfter:{
    beforeLabel:'Di area sekitar (近[ちか]く)',
    beforeText:'駅[えき]==の近[ちか]くに==カフェがあります。',
    beforeIsJapanese:true,
    beforeSub:'Di dekat stasiun ada kafe. (Dalam radius dekat)',
    afterLabel:'Persis berdampingan (隣[となり])',
    afterJa:'銀行[ぎんこう]==の隣[となり]に==カフェがあります。',
    afterSub:'Persis di sebelah bank ada kafe.',
   },
   breakdownTitle:'Bedah jarak · tepat menempel (隣[となり]) vs area sekitar (近[ちか]く)',
   tokens:[
    {ja:'銀行[ぎんこう]==の隣[となり]==',role:'Bersebelahan langsung',literal:'sebelah bank',focus:true},
    {ja:'駅[えき]==の近[ちか]く==',role:'Area sekitar / dekat',literal:'dekat stasiun',focus:true},
   ],
  },
  formation:{
   heading:'Keduanya memakai の: N の隣[となり]に dan N の近[ちか]くに.',
   lead:'Tips halus yang bikin bahasa Jepangmu terdengar seperti penutur asli: **隣[となり]** dipakai untuk dua hal yang **sejenis atau sejajar** (orang dengan orang, rumah dengan rumah, kursi dengan kursi). Kalau dua benda beda jenis (misalnya tas di samping meja), orang Jepang memakai **横[よこ]** atau **そば**!',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Patokan (N)',label:'駅[えき] / 銀行[ぎんこう] / 私[わたし]'},
    {form:'==の== + ==隣[となり]・近[ちか]く==',label:'Sebelah / dekat',focus:true},
    {form:'に / で',label:'Keberadaan / aktivitas'},
   ],
   workedParts:['私[わたし]の家[いえ]','==の近[ちか]く==','に大[おお]きい公園[こうえん]があります。'],
   workedTranslation:'Di dekat rumah saya ada taman besar.',
   tables:[
    {
     heading:'Memilih 隣[となり] vs 近[ちか]く sesuai situasi',
     headers:['Kata','Cakupan jarak','Contoh kalimat'],
     rows:[
      {cells:['==の隣[となり]==','Persis di sebelah (sejenis)','郵便局[ゆうびんきょく]==の隣[となり]に==病院[びょういん]があります。'],jaCols:[0,2],badge:{text:'Berdampingan',tone:'mint'}},
      {cells:['==の隣[となり]== (orang)','Duduk / tinggal bersebelahan','私[わたし]==の隣[となり]に==アリさんが座[すわ]っています。'],jaCols:[0,2]},
      {cells:['==の近[ちか]く==','Di sekitar / jarak dekat','学校[がっこう]==の近[ちか]くに==住[す]んでいます。'],jaCols:[0,2],badge:{text:'Sekitar',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'この辺[へん]にコンビニはありますか。',translation:'Di sekitar sini ada minimarket?'},
    {speaker:'B',ja:'はい、駅[えき]==の近[ちか]くに==あります。本屋[ほんや]==の隣[となり]==ですよ。',translation:'Ya, ada di dekat stasiun. Persis di sebelah toko buku lho.'},
   ],
  },
  examples:{
   heading:'Pasangan favorit saat menjelaskan alamat rumah atau arah toko.',
   lead:'Sering sekali kita menyebut area luasnya dulu dengan **近[ちか]く**, lalu mengunci titik persisnya dengan **隣[となり]**!',
   sentence:{
    label:'Kalimat · Menjelaskan tempat tinggal',
    ja:'私[わたし]は駅[えき]==の近[ちか]くに==住[す]んでいます。',
    translation:'Saya tinggal di dekat stasiun.',
    note:'住[す]んでいます (“tinggal”) berpasangan dengan に → 駅[えき]の近[ちか]くに住[す]んでいます.',
   },
   dialogue:{
    label:'Percakapan · Menanyakan letak kelas',
    turns:[
     {speaker:'A',ja:'すみません、会議室[かいぎしつ]はどこですか。',translation:'Permisi, ruang rapat di mana ya?'},
     {speaker:'B',ja:'受付[うけつけ]==の隣[となり]==です。すぐ分[わ]かりますよ。',translation:'Di sebelah meja resepsionis. Langsung ketemu kok.'},
    ],
    note:'Dua ruangan/bagian sejajar di lantai yang sama sangat pas memakai 隣[となり].',
   },
   reading:{
    label:'Bacaan singkat · Lingkungan tempat tinggalku',
    ja:'私[わたし]のアパートは大学[だいがく]==の近[ちか]くに==あります。アパート==の隣[となり]に==小[ちい]さいパン屋[や]があります。毎朝[まいあさ]、いいにおいがします。',
    translation:'Apartemen saya ada di dekat kampus. Persis di sebelah apartemen ada toko roti kecil. Setiap pagi tercium aroma sedap.',
    note:'Perhatikan kontras jaraknya: kampus di area sekitar (近[ちか]く), toko roti persis menempel di samping (隣[となり]).',
   },
   comparison:{
    heading:'N の隣[となり] vs N の近[ちか]く',
    leftLabel:'N の隣[となり]',
    rightLabel:'N の近[ちか]く',
    rows:[
     {aspect:'Jarak',left:'**Persis bersebelahan** (tanpa jeda di antara keduanya)',right:'**Di sekitar / tidak jauh** dari patokan'},
     {aspect:'Contoh',left:'銀行[ぎんこう]==の隣[となり]に==花屋[はなや]があります。',right:'駅[えき]==の近[ちか]くに==花屋[はなや]があります。',ja:true},
     {aspect:'Catatan',left:'Utamanya untuk benda/orang **sejenis**',right:'Berlaku untuk segala landmark atau area'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Tertukar kata sifat 近い dengan kata benda 近く',
     wrong:'駅[えき]の近[ちか]いに店[みせ]があります。',
     right:'駅[えき]==の近[ちか]くに==店[みせ]があります。',
     reason:'近[ちか]い adalah kata sifat (“dekat”). Setelah の untuk menyatakan lokasi (“di dekat …”), wajib berubah menjadi bentuk nomina **近[ちか]く**!',
    },
    {
     kind:'boundary',
     badge:'Jangan lupa の sebelum 隣 / 近く',
     wrong:'銀行[ぎんこう]隣[となり]にカフェがあります。',
     right:'銀行[ぎんこう]==の隣[となり]に==カフェがあります。',
     reason:'Selalu pasang **の** di antara nama tempat patokan dan 隣[となり] / 近[ちか]く.',
    },
   ],
  },
  writing:{
   heading:'Coba jelaskan lingkungan sekitar rumahmu.',
   prompt:'Tulis 2 kalimat: satu memakai N の近[ちか]く dan satu memakai N の隣[となり] tentang bangunan atau tempat duduk di sekitarmu.',
   aids:[
    {ja:'〜の近[ちか]くに',meaning:'di dekat …'},
    {ja:'〜の隣[となり]に',meaning:'di sebelah …'},
    {ja:'スーパー・公園[こうえん]',meaning:'supermarket / taman'},
    {ja:'があります / 住[す]んでいます',meaning:'ada / tinggal'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Memakai の近[ちか]く (bukan の近[ちか]い) untuk area sekitar.',
    'Memakai の隣[となり] untuk dua bangunan/ruangan/orang yang persis bersebelahan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Persis sebelah',value:'N + ==の隣[となり]に==',isJa:true},
    {key:'Di dekat / sekitar',value:'N + ==の近[ちか]くに== (bukan 近[ちか]い!)',isJa:true},
    {key:'Tinggal dekat',value:'駅[えき]==の近[ちか]くに==住[す]んでいます',isJa:true},
    {key:'Benda beda jenis',value:'Pakai N の==横[よこ]== / ==そば==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Setelah **の** selalu gunakan **近[ちか]く** (bukan 近[ちか]い!), dan gunakan **隣[となり]** untuk hal yang persis bersebelahan.',
   reminder:{ja:'銀行[ぎんこう]==の隣[となり]に==カフェがあります。',translation:'Di sebelah bank ada kafe.'},
   relatedTitle:'Kata posisi lainnya',
   related:[
    {ja:'N の右[みぎ]・左[ひだり]',meaning:'di kanan / di kiri'},
    {ja:'A と B の間[あいだ]',meaning:'di antara A dan B'},
    {ja:'N の前[まえ]・後[うし]ろ',meaning:'di depan / di belakang'},
   ],
  },
  practiceLead:'Bedakan jarak 隣[となり] (persis bersebelahan) dari 近[ちか]く (di dekat/sekitar), dan pastikan tidak memakai 近[ちか]い setelah の.',
 },

 G093:{
  id:'G093',
  strandLabel:'Keberadaan · Menanyakan Letak',
  meaning:{
   heading:'Menanyakan lokasi benda atau tempat dengan N はどこにありますか.',
   lead:'Saat kamu mencari benda, ruangan, atau bangunan—seperti **“Kunci ada di mana?”** atau **“Kantor pos ada di mana?”**—gunakan **N はどこにありますか** (dan untuk orang/hewan ganti jadi **どこにいますか**).',
   beforeAfter:{
    beforeLabel:'Versi sangat singkat (N はどこですか)',
    beforeText:'郵便局[ゆうびんきょく]はどこですか。',
    beforeIsJapanese:true,
    beforeSub:'Kantor pos di mana? (Ringkas & umum)',
    afterLabel:'Versi lengkap dengan ありますか',
    afterJa:'郵便局[ゆうびんきょく]は==どこにありますか==。',
    afterSub:'Kantor pos ada di mana?',
   },
   breakdownTitle:'Bedah kalimat · topik yang dicari (は) + どこにありますか',
   tokens:[
    {ja:'郵便局[ゆうびんきょく]は',role:'Benda / tempat dicari',literal:'kantor pos'},
    {ja:'==どこに==',role:'Menanyakan lokasi',literal:'di mana',focus:true},
    {ja:'==ありますか==',role:'Berada (benda/tempat)',literal:'ada?',focus:true},
   ],
  },
  formation:{
   heading:'Pakai あります untuk benda/tempat dan います untuk orang/hewan.',
   lead:'Jangan tertukar! Dengan **です**, kita tidak memakai に (**どこですか**). Tapi begitu memakai **あります / います**, partikel **に** wajib muncul (**どこにありますか** / **どこにいますか**).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Benda / Tempat + は',label:'Yang dicari letaknya'},
    {form:'==どこに==',label:'Di mana',focus:true},
    {form:'==ありますか==。',label:'Ada? (benda/tempat)',focus:true},
   ],
   workedParts:['すみません、本屋[ほんや]は','==どこに==','==ありますか==。'],
   workedTranslation:'Permisi, toko buku ada di mana?',
   tables:[
    {
     heading:'Tiga cara menanyakan lokasi di N5',
     headers:['Pola','Untuk apa?','Contoh'],
     rows:[
      {cells:['N は==どこにありますか==','Benda mati, toko, gedung, ruangan','はさみは==どこにありますか==。'],jaCols:[0,2],badge:{text:'Benda/Tempat',tone:'mint'}},
      {cells:['N は==どこにいますか==','Manusia dan hewan','田中[たなか]さんは==どこにいますか==。'],jaCols:[0,2],badge:{text:'Orang/Hewan',tone:'sand'}},
      {cells:['N は==どこですか==','Ringkas (benda, tempat, maupun orang)','トイレは==どこですか==。'],jaCols:[0,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'すみません、切符[きっぷ]売[う]り場[ば]は==どこにありますか==。',translation:'Permisi, tempat penjualan tiket ada di mana?'},
    {speaker:'B',ja:'あそこの階段[かいだん]の下[した]にありますよ。',translation:'Ada di bawah tangga di sana lho.'},
   ],
  },
  examples:{
   heading:'Kalimat penyelamat saat mencari barang di rumah atau fasilitas umum.',
   lead:'Di toko atau supermarket, kamu bisa langsung bertanya ke staf: **すみません、牛乳[ぎゅうにゅう]はどこにありますか** (“Permisi, susu ada di sebelah mana?”).',
   sentence:{
    label:'Kalimat · Mencari produk di supermarket',
    ja:'すみません、パンは==どこにありますか==。',
    translation:'Permisi, roti ada di mana ya?',
    note:'Sangat sopan dan langsung mengarahkan staf ke rak yang dicari.',
   },
   dialogue:{
    label:'Percakapan · Mencari barang di meja kerja',
    turns:[
     {speaker:'A',ja:'あれ、私[わたし]のメガネは==どこにありますか==。',translation:'Lho, kacamata saya ada di mana ya?'},
     {speaker:'B',ja:'テレビの上[うえ]にありますよ。',translation:'Ada di atas TV kok.'},
    ],
    note:'Pertanyaan dengan どこにありますか dijawab rapi dengan Lokasi + にあります.',
   },
   reading:{
    label:'Bacaan singkat · Pertama kali ke kampus baru',
    ja:'学生[がくせい]：「すみません、図書館[としょかん]は==どこにありますか==。」\n職員[しょくいん]：「このビルを出[で]て、右[みぎ]にあります。食堂[しょくどう]の隣[となり]ですよ。」',
    translation:'Mahasiswa: “Permisi, perpustakaan ada di mana?”\nStaf: “Keluar gedung ini, ada di sebelah kanan. Di sebelah kantin lho.”',
    note:'どこにありますか terdengar sangat rapi dan sopan saat bertanya kepada staf atau orang baru.',
   },
   comparison:{
    heading:'どこにありますか vs どこですか',
    leftLabel:'N はどこにありますか',
    rightLabel:'N はどこですか',
    rows:[
     {aspect:'Partikel に',left:'**Wajib ada に** (どこ==に==ありますか)',right:'**Tanpa に** (jangan tulis どこにですか)'},
     {aspect:'Untuk orang?',left:'Untuk orang ganti jadi **どこにいますか**',right:'Bisa untuk tempat, benda, maupun orang'},
     {aspect:'Nuansa',left:'Fokus keberadaan fisik (“terletak di mana”)',right:'Lebih ringkas & cepat'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Lupa に sebelum ありますか',
     wrong:'銀行[ぎんこう]はどこありますか。',
     right:'銀行[ぎんこう]は==どこにありますか==。',
     reason:'Bersama あります / います, kata tanya lokasi wajib diberi partikel **に** (**どこにありますか**).',
    },
    {
     kind:'error',
     badge:'Jangan pakai どこにありますか untuk orang',
     wrong:'山田[やまだ]さんはどこにありますか。',
     right:'山田[やまだ]さんは==どこにいますか==。',
     reason:'Untuk menanyakan keberadaan orang atau hewan, selalu pakai **いますか**, bukan ありますか.',
    },
   ],
  },
  writing:{
   heading:'Coba ajukan dua pertanyaan menanyakan letak.',
   prompt:'Tulis 2 pertanyaan memakai N はどこにありますか (misalnya mencari barang di toko atau fasilitas di stasiun).',
   aids:[
    {ja:'すみません、',meaning:'permisi,'},
    {ja:'どこにありますか',meaning:'ada di mana? (benda/tempat)'},
    {ja:'ATM・トイレ',meaning:'ATM / toilet'},
    {ja:'駅[えき]・本屋[ほんや]',meaning:'stasiun / toko buku'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menyertakan partikel に sebelum ありますか (どこにありますか).',
    'Hanya memakai ありますか untuk benda/tempat (bukan orang/hewan).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Benda / Tempat',value:'N は ==どこにありますか==',isJa:true},
    {key:'Orang / Hewan',value:'N は ==どこにいますか==',isJa:true},
    {key:'Ringkas',value:'N は ==どこですか== (tanpa に!)',isJa:true},
    {key:'Jawab dengan',value:'Lokasi + ==にあります==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Jangan lupa **に** sebelum ありますか (**どこにありますか**), dan ganti jadi **いますか** jika menanyakan orang atau hewan.',
   reminder:{ja:'すみません、郵便局[ゆうびんきょく]は==どこにありますか==。',translation:'Permisi, kantor pos ada di mana?'},
   relatedTitle:'Pasangan jawabannya',
   related:[
    {ja:'N は Lokasi にあります',meaning:'benda N ada di …'},
    {ja:'N は Lokasi にいます',meaning:'orang N ada di …'},
    {ja:'N の上[うえ]・下[した]・隣[となり]',meaning:'kata posisi ruang'},
   ],
  },
  practiceLead:'Pastikan partikel に muncul di depan ありますか, dan pilih ありますか (benda/tempat) vs いますか (orang/hewan).',
 },

 G094:{
  id:'G094',
  strandLabel:'Keberadaan · Menyatakan Letak Benda',
  meaning:{
   heading:'Menyatakan di mana letak suatu benda atau tempat dengan N は Lokasi にあります.',
   lead:'Kalau benda atau bangunannya sudah jelas dibahas (misalnya menjawab pertanyaan “ATM di mana?”), jadikan benda itu topik dengan **は**, lalu sebut letaknya dengan **Lokasi + にあります**.',
   beforeAfter:{
    beforeLabel:'Memperkenalkan apa yang ada di tempat X',
    beforeText:'駅[えき]の前[まえ]にATMがあります。',
    beforeIsJapanese:true,
    beforeSub:'Di depan stasiun ada ATM. (Fokus: apa yang ada di sana)',
    afterLabel:'Menjawab letak benda tertentu (N は Lokasi にあります)',
    afterJa:'ATM==は==駅[えき]の前[まえ]==にあります==。',
    afterSub:'ATM-nya ada di depan stasiun. (Fokus: letak ATM)',
   },
   breakdownTitle:'Bedah kalimat · benda yang ditanya (は) + lokasi (に) + あります',
   tokens:[
    {ja:'ATM==は==',role:'Benda/tempat topik',literal:'kalau ATM'},
    {ja:'駅[えき]の前[まえ]==に==',role:'Lokasi tepatnya',literal:'di depan stasiun',focus:true},
    {ja:'==あります==',role:'Berada (benda/tempat)',literal:'ada / terletak',focus:true},
   ],
  },
  formation:{
   heading:'Taruh topik benda + は di depan, lalu Lokasi + にあります di belakang.',
   lead:'Sangat pas dipakai untuk menjawab pertanyaan **N はどこにありますか** atau **N はどこですか**—bahkan kamu boleh menyingkat topik N は jika baru saja disebut lawan bicara (**二階[にかい]にあります** = ada di lantai dua).',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Benda / Tempat + ==は==',label:'Yang dijelaskan letaknya'},
    {form:'Lokasi + ==に==',label:'Di mana letaknya',focus:true},
    {form:'==あります==。',label:'Ada / terletak',focus:true},
   ],
   workedParts:['私[わたし]の辞書[じしょ]==は==','机[つくえ]の上[うえ]==に==','==あります==。'],
   workedTranslation:'Kamus saya ada di atas meja.',
   tables:[
    {
     heading:'Contoh N は Lokasi にあります dalam keseharian',
     headers:['Topik','Kalimat lengkap','Arti'],
     rows:[
      {cells:['Benda pribadi','パスポート==は==かばんの中[なか]==にあります==。','Paspor ada di dalam tas.'],jaCols:[1]},
      {cells:['Ruangan','会議室[かいぎしつ]==は==三階[さんがい]==にあります==。','Ruang rapat ada di lantai tiga.'],jaCols:[1]},
      {cells:['Tempat wisata','金閣寺[きんかくじ]==は==京都[きょうと]==にあります==。','Kuil Kinkakuji terletak di Kyoto.'],jaCols:[1],badge:{text:'Geografi',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'すみません、公衆電話[こうしゅうでんわ]はどこにありますか。',translation:'Permisi, telepon umum ada di mana?'},
    {speaker:'B',ja:'入口[いりぐち]の隣[となり]==にあります==よ。',translation:'Ada di sebelah pintu masuk kok.'},
   ],
  },
  examples:{
   heading:'Berlaku dari barang sekecil kunci sampai lokasi kota dan landmark.',
   lead:'Perhatikan betapa fleksibelnya pola ini: kamu bisa bilang **鍵[かぎ]はここにある** (letak kunci) hingga **東京[とうきょう]タワーは港区[みなとく]にあります** (letak Menara Tokyo).',
   sentence:{
    label:'Kalimat · Lokasi geografis',
    ja:'富士山[ふじさん]==は==山梨県[やまなしけん]と静岡県[しずおかけん]==にあります==。',
    translation:'Gunung Fuji terletak di Prefektur Yamanashi dan Shizuoka.',
    note:'Untuk menyebut “terletak di (kota/negara)”, selalu pakai N は Kota にあります.',
   },
   dialogue:{
    label:'Percakapan · Di dalam toko serba ada',
    turns:[
     {speaker:'A',ja:'すみません、文房具[ぶんぼうぐ]売[う]り場[ば]はどこですか。',translation:'Permisi, bagian alat tulis di mana?'},
     {speaker:'B',ja:'文房具[ぶんぼうぐ]売[う]り場[ば]==は==五階[ごかい]==にあります==。',translation:'Bagian alat tulis ada di lantai lima.'},
    ],
    note:'Sangat sopan dan jelas ketika menjelaskan lokasi lantai atau departemen.',
   },
   reading:{
    label:'Bacaan singkat · Panduan rumah tamu',
    ja:'タオル==は==洗面所[せんめんじょ]の棚[たな]==にあります==。コップ==は==キッチン==にあります==。Wi-Fiのパスワード==は==テーブルの上[うえ]の紙[かみ]==にあります==。',
    translation:'Handuk ada di rak kamar mandi. Gelas ada di dapur. Kata sandi Wi-Fi ada di kertas di atas meja.',
    note:'Saat menjelaskan letak satu per satu barang penting, N は Lokasi にあります adalah pola paling rapi.',
   },
   comparison:{
    heading:'N は Lokasi にあります vs Lokasi に N があります',
    leftLabel:'N は Lokasi にあります',
    rightLabel:'Lokasi に N があります',
    rows:[
     {aspect:'Benda N sudah dikenal?',left:'**Sudah dibahas / spesifik** (“kunci saya”, “toilet”)',right:'**Baru diperkenalkan** (“ada sebuah kafe”)'},
     {aspect:'Contoh',left:'本[ほん]==は==机[つくえ]の上[うえ]==にあります==。',right:'机[つくえ]の上[うえ]==に==本[ほん]==があります==。',ja:true},
     {aspect:'Arti',left:'Bukunya ada di atas meja.',right:'Di atas meja ada buku.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Pakai に, bukan で',
     wrong:'図書館[としょかん]は駅[えき]の近[ちか]くであります。',
     right:'図書館[としょかん]は駅[えき]の近[ちか]く==にあります==。',
     reason:'Menyatakan letak bangunan atau benda selalu memakai **にあります**, bukan であります.',
    },
    {
     kind:'boundary',
     badge:'Jangan lupa に sebelum あります',
     wrong:'傘[かさ]はここあります。',
     right:'傘[かさ]はここ==にあります==。',
     reason:'Walaupun ここ sudah kata lokasi, sebelum あります wajib tetap diberi partikel **に** (**ここにあります**).',
    },
   ],
  },
  writing:{
   heading:'Coba jelaskan letak dua benda atau tempat dengan N は Lokasi にあります.',
   prompt:'Tulis 2 kalimat memakai N は Lokasi にあります (misalnya letak barang pribadimu atau letak landmark kotamu).',
   aids:[
    {ja:'〜は〜にあります',meaning:'… ada di …'},
    {ja:'机[つくえ]の上[うえ]に',meaning:'di atas meja'},
    {ja:'駅[えき]の近[ちか]くに',meaning:'di dekat stasiun'},
    {ja:'二階[にかい]に',meaning:'di lantai dua'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Menandai benda/tempat yang ditanyakan letaknya dengan は.',
    'Menyertakan に sebelum あります (bukan で atau tanpa partikel).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'Benda / Tempat ==は== Lokasi ==にあります==',isJa:true},
    {key:'Negatif',value:'Benda ==は== Lokasi ==にはありません==',isJa:true},
    {key:'Dengan ここ/あそこ',value:'ここ==にあります== (wajib に!)',isJa:true},
    {key:'Geografi',value:'Tempat ==は== Kota/Negara ==にあります==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Wajib pakai **に** sebelum あります—termasuk sesudah **ここ・そこ・あそこ** (**ここにあります**, bukan ここあります).',
   reminder:{ja:'会議室[かいぎしつ]==は==三階[さんがい]==にあります==。',translation:'Ruang rapat ada di lantai tiga.'},
   relatedTitle:'Pasangan pola lokasi',
   related:[
    {ja:'N は Lokasi にいます',meaning:'letak orang & hewan'},
    {ja:'Lokasi に N があります',meaning:'di tempat X ada benda Y'},
    {ja:'N はどこにありますか',meaning:'menanyakan letak N'},
   ],
  },
  practiceLead:'Jadikan benda/tempat yang dicari sebagai topik (は), lalu sebut letaknya dengan Lokasi + にあります.',
 },

 G095:{
  id:'G095',
  strandLabel:'Keberadaan · Menyatakan Letak Orang & Hewan',
  meaning:{
   heading:'Menyatakan di mana seseorang atau hewan berada dengan N は Lokasi にいます.',
   lead:'Pasangan dari G094 khusus untuk **manusia dan hewan**: jadikan orang/hewannya sebagai topik dengan **は**, lalu sebut keberadaannya dengan **Lokasi + にいます** (“Pak Tanaka ada di ruang rapat”).',
   beforeAfter:{
    beforeLabel:'Memperkenalkan siapa di ruangan X',
    beforeText:'会議室[かいぎしつ]に田中[たなか]さんがいます。',
    beforeIsJapanese:true,
    beforeSub:'Di ruang rapat ada Pak Tanaka.',
    afterLabel:'Menjawab keberadaan orang tertentu (N は Lokasi にいます)',
    afterJa:'田中[たなか]さん==は==会議室[かいぎしつ]==にいます==。',
    afterSub:'Pak Tanaka ada di ruang rapat.',
   },
   breakdownTitle:'Bedah kalimat · orang/hewan (は) + lokasi (に) + います',
   tokens:[
    {ja:'田中[たなか]さん==は==',role:'Orang yang dicari',literal:'kalau Pak Tanaka'},
    {ja:'会議室[かいぎしつ]==に==',role:'Lokasinya sekarang',literal:'di ruang rapat',focus:true},
    {ja:'==います==',role:'Berada (makhluk hidup)',literal:'ada / berada',focus:true},
   ],
  },
  formation:{
   heading:'Orang / Hewan + は + Lokasi + にいます (negatif: いません).',
   lead:'Pola ini sangat sering dipakai di kantor, sekolah, maupun di rumah saat saling mencari keberadaan anggota keluarga, rekan kerja, atau hewan peliharaan.',
   chainTitle:'Formula & contoh sejajar',
   chainKind:'formula',
   steps:[
    {form:'Orang / Hewan + ==は==',label:'Siapa yang dicari'},
    {form:'Lokasi + ==に==',label:'Di mana berada',focus:true},
    {form:'==います / いません==。',label:'Ada / tidak ada',focus:true},
   ],
   workedParts:['猫[ねこ]==は==','いすの下[した]==に==','==います==。'],
   workedTranslation:'Kucingnya ada di bawah kursi.',
   tables:[
    {
     heading:'Contoh N は Lokasi にいます di kantor, sekolah, & rumah',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {cells:['Di kantor','山田[やまだ]さん==は==今[いま]、オフィス==にいます==。','Yamada sekarang ada di kantor.'],jaCols:[1]},
      {cells:['Di rumah','母[はは]==は==キッチン==にいます==。','Ibu ada di dapur.'],jaCols:[1]},
      {cells:['Di luar negeri','兄[あに]==は==今[いま]、日本[にほん]==にいます==。','Kakak laki-laki saya sekarang berada di Jepang.'],jaCols:[1],badge:{text:'Domisili',tone:'mint'}},
      {cells:['Sedang tidak ada','佐藤[さとう]さん==は==今日[きょう]、ここ==にはいません==。','Sato hari ini tidak ada di sini.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'すみません、ミラーさんはどこ==にいます==か。',translation:'Permisi, Pak Miller ada di mana?'},
    {speaker:'B',ja:'ミラーさん==は==食堂[しょくどう]==にいます==よ。',translation:'Pak Miller ada di kantin kok.'},
   ],
  },
  examples:{
   heading:'Kunci komunikasi kantor dan sehari-hari saat mencari seseorang.',
   lead:'Kalau seseorang bertanya lewat telepon atau di kantor “Apakah Pak X ada?” dan dia sedang di ruangan lain, langsung jawab **X さんは Ruangan にいます**.',
   sentence:{
    label:'Kalimat · Mencari teman di kampus',
    ja:'アリさん==は==図書館[としょかん]==にいます==よ。',
    translation:'Ari ada di perpustakaan lho.',
    note:'Kalau cuma menyebut keberadaannya di sana, pakai にいます (bukan でいます).',
   },
   dialogue:{
    label:'Percakapan · Di rumah mencari kucing',
    turns:[
     {speaker:'A',ja:'あれ、ポチはどこ==にいます==か。',translation:'Lho, Pochi ada di mana ya?'},
     {speaker:'B',ja:'庭[にわ]==にいます==よ。木[き]の下[した]==にいます==。',translation:'Ada di halaman kok. Di bawah pohon.'},
    ],
    note:'Hewan peliharaan selalu memakai います, sama seperti manusia.',
   },
   reading:{
    label:'Bacaan singkat · Keberadaan anggota keluarga sore ini',
    ja:'今[いま]、父[ちち]==は==会社[かいしゃ]==にいます==。母[はは]==は==スーパー==にいます==。妹[いもうと]==は==自分[じぶん]の部屋[へや]==にいます==。犬[いぬ]のモモ==は==玄関[げんかん]の前[まえ]==にいます==。',
    translation:'Sekarang ayah ada di kantor. Ibu ada di supermarket. Adik perempuan ada di kamarnya sendiri. Anjing kami, Momo, ada di depan pintu masuk.',
    note:'Semua anggota keluarga dan hewan peliharaan diceritakan keberadaannya secara paralel dengan N は Lokasi にいます.',
   },
   comparison:{
    heading:'N は Lokasi にいます vs N は Lokasi にあります',
    leftLabel:'N は Lokasi にいます',
    rightLabel:'N は Lokasi にあります',
    rows:[
     {aspect:'Subjeknya',left:'**Manusia & hewan**',right:'**Benda mati, tumbuhan, bangunan**'},
     {aspect:'Contoh',left:'妹[いもうと]==は==部屋[へや]==にいます==。',right:'机[つくえ]==は==部屋[へや]==にあります==。',ja:true},
     {aspect:'Negatif',left:'==いません==',right:'==ありません==',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Orang tidak pakai あります',
     wrong:'先生[せんせい]は教室[きょうしつ]にあります。',
     right:'先生[せんせい]は教室[きょうしつ]==にいます==。',
     reason:'Untuk manusia dan hewan, kata keberadaan selalu **います**, bukan あります.',
    },
    {
     kind:'error',
     badge:'Keberadaan pakai に, bukan で',
     wrong:'母[はは]はうちでいます。',
     right:'母[はは]はうち==にいます==。',
     reason:'Meskipun di rumah sedang ada banyak hal, kata kerja います semata-mata menyatakan lokasi keberadaan—wajib **にいます**.',
    },
   ],
  },
  writing:{
   heading:'Coba ceritakan di mana keluargamu atau temanmu sekarang.',
   prompt:'Tulis 2 kalimat memakai N は Lokasi にいます / にいません tentang orang atau hewan di sekitarmu.',
   aids:[
    {ja:'〜は〜にいます',meaning:'… ada di … (orang/hewan)'},
    {ja:'今[いま]',meaning:'sekarang'},
    {ja:'部屋[へや]に・会社[かいしゃ]に',meaning:'di kamar / di kantor'},
    {ja:'いません',meaning:'tidak ada'},
   ],
   placeholder:'Tulis kalimat Jepangmu di sini…',
   rubric:[
    'Memakai います / いません khusus untuk manusia atau hewan.',
    'Menandai lokasi keberadaan dengan に (bukan で).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positif',value:'Orang / Hewan ==は== Lokasi ==にいます==',isJa:true},
    {key:'Negatif',value:'Orang / Hewan ==は== Lokasi ==にいません==',isJa:true},
    {key:'Tanya',value:'Orang ==は== どこ==にいますか==',isJa:true},
    {key:'Kontras',value:'Benda / Tempat → pakai ==にあります==',isJa:true},
   ],
   exceptionTitle:'Ingat batasannya',
   exceptionBody:'Selalu pakai **にいます** (bukan でいます dan bukan にあります) saat menyatakan di mana orang atau hewan berada.',
   reminder:{ja:'田中[たなか]さん==は==会議室[かいぎしつ]==にいます==。',translation:'Pak Tanaka ada di ruang rapat.'},
   relatedTitle:'Pasangan pola lokasi',
   related:[
    {ja:'N は Lokasi にあります',meaning:'letak benda & bangunan'},
    {ja:'Lokasi に Orang がいます',meaning:'di tempat X ada orang Y'},
    {ja:'N はどこにいますか',meaning:'di mana orang N?'},
   ],
  },
  practiceLead:'Pastikan orang dan hewan memakai にいます (bukan でいます atau にあります) dengan topik N は.',
 },
};
