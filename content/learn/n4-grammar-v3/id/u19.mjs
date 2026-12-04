export default {
 G127:{
  id:'G127',
  strandLabel:'Interaksi & Kesopanan · Bentuk Hormat Ringan (〜(ら)れる)',
  meaning:{
   heading:'Menghormati pelaku tindakan dengan bentuk hormat yang ringan dan serbaguna.',
   lead:'Memasuki dunia **Keigo (敬語[けいご])**! Bentuk hormat (尊敬語[そんけいご]) yang paling praktis dan bisa dipakai hampir ke semua kata kerja adalah ==〜(ら)れる== (`帰[かえ]られます`, `見[み]られます`, `されます`, `来[こ]られます`)! Cara membentuknya **100% identik dengan pasif (G113)**, tetapi maknanya tetap **AKTIF**—kita hanya menaikkan derajat orang yang dihormati sebagai pelakunya!',
   visual:{
    mode:'perspective',
    actorRole:'Pihak dihormati ↑ (guru / atasan / tamu)',
    actorJa:'先生[せんせい]は',
    actorSub:'Pelaku aktif yang dinaikkan derajatnya',
    actionJa:'もう==帰[かえ]られました==',
    actionLabel:'尊敬語[そんけいご] 〜(ら)れる (makna aktif!)',
    targetRole:'Sudut pandang pembicara',
    targetJa:'私[わたし]（聞[き]き手[て]へ報告[ほうこく]）',
    targetSub:'Menghormati tindakan pihak lain (BUKAN diri sendiri!)',
   },
   breakdownTitle:'Bedah peran kalimat · Orang dihormati + V-(ら)れる (aktif hormat!)',
   tokens:[
    {ja:'先生[せんせい]は',role:'Pelaku yang dihormati ↑',literal:'guru'},
    {ja:'さっき',role:'Keterangan waktu',literal:'barusan'},
    {ja:'==帰[かえ]られました==',role:'Hormat 〜(ら)れる (bukan pasif!)',literal:'sudah pulang (hormat)',focus:true},
   ],
   contextSignals:['先生[せんせい]・部長[ぶちょう]＋V-(ら)れる','Bentuk = Pasif, Makna = Aktif!','HANYA untuk orang lain dihormati!','Anti 二重敬語[にじゅうけいご]!'],
  },
  formation:{
   heading:'Ubah kata kerja menjadi ～れる atau ～られる dengan makna tetap aktif.',
   lead:'Ikuti rumus pasif G113 tanpa perubahan apa pun: **Gol. 1** `帰[かえ]る → ==帰[かえ]られる==`, `話[はな]す → ==話[はな]される==`, `使[つか]う → ==使[つか]われる==`; **Gol. 2** `見[み]る → ==見[み]られる==`, `出[で]る → ==出[で]られる==`; **Gol. 3** `する → ==される==`, `来[く]る → ==来[こ]られる==`! Keunggulannya dibandingkan `お〜になる` (G128): pola ini lebih ringan, cocok untuk berita/biografi tokoh, dan **tetap bisa dipakai untuk verba pendek seperti 出[で]る atau 来[く]る**!',
   chainTitle:'V kamus → Ubah seperti 受身形 → 尊敬語 〜(ら)れる (aktif hormat)',
   chainKind:'transform',
   steps:[
    {form:'帰[かえ]る · 出席[しゅっせき]する · 来[く]る',label:'Tindakan guru / atasan / tamu'},
    {form:'帰[かえ]られる · 出席[しゅっせき]される · 来[こ]られる',label:'Bentuk hormat 〜(ら)れる'},
    {form:'==帰[かえ]られました · 出席[しゅっせき]されます · 来[こ]られます==',label:'Menghormati pelaku secara halus',focus:true},
   ],
   tables:[
    {
     heading:'Tiga makna dari satu bentuk 〜(ら)れる — cara cepat membedakannya!',
     headers:['Makna','Contoh kalimat','Ciri penentu di kalimat'],
     rows:[
      {
       cells:['1. Hormat (尊敬語[そんけいご] · G127)','社長[しゃちょう]は明日[あした]大阪[おおさか]へ==行[い]かれます==。','Subjek = **orang dihormati** (`社長[しゃちょう]・先生[せんせい]`), tidak ada pelaku `Bに`!'],
       jaCols:[1],
       badge:{text:'Hormat ↑',tone:'mint'},
      },
      {
       cells:['2. Pasif (受身[うけみ] · G114)','私[わたし]は先生[せんせい]に==ほめられました==。','Ada pelaku **Bに** yang melakukan aksi kepada subjek!'],
       jaCols:[1],
       badge:{text:'Pasif',tone:'sky'},
      },
      {
       cells:['3. Potensial (可能[かのう] · Gol. 2/来[く]る)','このアプリで漢字[かんじ]が==覚[おぼ]えられます==。','Membahas **kemampuan** (sering memakai `が` pada objek)!'],
       jaCols:[1],
       badge:{text:'Potensial',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Dua pantangan besar Keigo:** **(1) Jangan pernah dipakai untuk DIRI SENDIRI (`私[わたし]`) atau pihak dalam (`ウチ` — keluarga/rekan sekantor) saat berbicara kepada pihak luar (`ソト`)!** **(2) Hindari 二重敬語[にじゅうけいご] (hormat ganda):** jangan menumpuk `られる` di atas bentuk hormat lain (`お読[よ]みになられる` ×, `いらっしゃられる` × → cukup **お読[よ]みになる** atau **いらっしゃる**)!',
   qa:[
    {speaker:'A',ja:'すみません、山田[やまだ]先生[せんせい]はいらっしゃいますか。',translation:'Permisi, apakah Pak/Bu Yamada ada?'},
    {speaker:'B',ja:'あ、先生[せんせい]は十分[じゅっぷん]ほど前[まえ]に==帰[かえ]られました==よ。',translation:'Oh, beliau baru saja pulang sekitar sepuluh menit yang lalu.'},
   ],
  },
  examples:{
   heading:'Sangat luwes untuk percakapan kantor sehari-hari, melaporkan jadwal atasan di dalam tim, hingga berita televisi.',
   lead:'Perhatikan betapa nyamannya **〜されます** untuk kata kerja suru-nomina (`出席[しゅっせき]されます`, `発表[はっぴょう]されます`, `参加[さんか]されます`)—jauh lebih ringkas daripada `ご出席[しゅっせき]になります`!',
   sentence:{
    label:'Kalimat · Melaporkan jadwal pembicara tamu',
    ja:'鈴木[すずき]教授[きょうじゅ]は、午後[ごご]二時[にじ]の講演[こうえん]に==出席[しゅっせき]されます==。',
    translation:'Profesor Suzuki akan menghadiri kuliah umum pukul dua siang.',
    note:'出席[しゅっせき]する → 出席[しゅっせき]されます (hormat ringan dan rapi untuk tokoh/profesor).',
   },
   dialogue:{
    label:'Percakapan · Bertanya tentang jadwal kunjungan tamu di resepsionis',
    turns:[
     {speaker:'A',ja:'お客様[きゃくさま]は何時[なんじ]ごろこちらへ==来[こ]られます==か。',translation:'Kira-kira jam berapa tamu akan datang ke sini?'},
     {speaker:'B',ja:'三時[さんじ]ごろ==到着[とうちゃく]される==予定[よてい]です。会議室[かいぎしつ]を準備[じゅんび]しておきましょう。',translation:'Dijadwalkan tiba sekitar pukul tiga. Mari kita siapkan ruang rapatnya dulu.'},
    ],
    note:'来[く]る → 来[こ]られます dan 到着[とうちゃく]する → 到着[とうちゃく]される menghormati tamu secara aktif.',
   },
   reading:{
    label:'Bacaan singkat · Pengumuman jadwal kuliah umum kampus',
    ja:'来週[らいしゅう]の金曜日[きんようび]、有名[ゆうめい]な小説家[しょうせつか]の佐藤[さとう]先生[せんせい]が本学[ほんがく]を==訪[おとず]れられます==。会場[かいじょう]では新[あたら]しい作品[さくひん]について==話[はな]され==、最後[さいご]に学生[がくせい]からの質問[しつもん]にも==答[こた]えられます==。興味[きょうみ]のある方[かた]はぜひご参加[さんか]ください。',
    translation:'Hari Jumat minggu depan, novelis terkenal Sato-sensei akan mengunjungi kampus kita. Di aula beliau akan berbicara tentang karya terbarunya, dan di akhir akan menjawab pertanyaan dari mahasiswa. Bagi yang berminat silakan ikut hadir.',
    note:'訪[おとず]れられます, 話[はな]され, dan 答[こた]えられます menjaga rasa hormat tetap konsisten namun tidak terlalu berat.',
   },
   comparison:{
    heading:'Perbandingan · 〜(ら)れる (G127) vs お＋Vます-stem＋になる (G128)',
    columns:[
     {label:'〜(ら)れる (G127)',tone:'mint'},
     {label:'お〜になる (G128)',tone:'sky'},
    ],
    rows:[
     {aspect:'Tingkat hormat',cells:['**Hormat ringan / serbaguna** (berita, kantor, rapat)','**Lebih tinggi & halus** (tamu VIP, atasan, pelanggan)']},
     {aspect:'Jangkauan verba',cells:['Hampir **semua verba** (termasuk `出[で]る`, `来[く]る`, `〜する`)','Terbatas (tidak untuk 1-mora seperti `見[み]る・出[で]る`, `する`, `来[く]る`)']},
     {aspect:'Contoh',ja:true,cells:['先生[せんせい]が==読[よ]まれました==。','先生[せんせい]が==お読[よ]みになりました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'JANGAN pernah memakai bentuk hormat 〜(ら)れる untuk diri sendiri (私)!',
     wrong:'私[わたし]は明日[あした]の会議[かいぎ]に出席[しゅっせき]されます。',
     right:'私[わたし]は明日[あした]の会議[かいぎ]に==出席[しゅっせき]します==。',
     reason:'尊敬語[そんけいご] meninggikan pelakunya—memakainya untuk diri sendiri terdengar seolah-olah meninggikan diri sendiri! Untuk diri sendiri gunakan bentuk sopan biasa atau rendah hati (`出席[しゅっせき]いたします`).',
    },
    {
     kind:'boundary',
     badge:'Hindari 二重敬語 (menumpuk られる di atas verba hormat lain)!',
     wrong:'社長[しゃちょう]はもう資料[しりょう]をお読[よ]みになられましたか。',
     right:'社長[しゃちょう]はもう資料[しりょう]を==お読[よ]みになりました==か。',
     reason:'`お読[よ]みになる` sudah merupakan bentuk hormat penuh—menambahkan `られる` lagi (`お読[よ]みになられる`) adalah **hormat ganda** yang keliru! Pilih salah satu: **お読[よ]みになりましたか** atau **読[よ]まれましたか**.',
    },
   ],
  },
  writing:{
   heading:'Tulis 1–2 kalimat tentang jadwal atau tindakan guru, atasan, atau tamu memakai bentuk hormat 〜(ら)れる!',
   prompt:'Tulis 1–2 kalimat memakai （先生[せんせい] / 部長[ぶちょう] / お客様[きゃくさま]）は + V-(ら)れます / V-(ら)れました.',
   starter:'（orang dihormati）は（waktu / tempat）で（V-(ら)れ）==ます / ました==。',
   aids:[
    {ja:'帰[かえ]られました',meaning:'telah pulang (hormat)'},
    {ja:'来[こ]られます',meaning:'akan datang (hormat)'},
    {ja:'出席[しゅっせき]されます',meaning:'akan menghadiri (hormat)'},
    {ja:'話[はな]されました',meaning:'telah berbicara (hormat)'},
    {ja:'作[つく]られました',meaning:'telah membuat (hormat)'},
   ],
   placeholder:'Tulis kalimat hormat 〜(ら)れる di sini…',
   rubric:[
    'Membentuk 〜(ら)れる secara tepat dan hanya memakainya untuk orang lain yang dihormati (bukan diri sendiri).',
    'Tidak menumpuk bentuk hormat ganda (二重敬語[にじゅうけいご]).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Bentuk',value:'Sama persis dengan 受身形[うけみけい] (`帰[かえ]られる` · `される` · `来[こ]られる`)',isJa:true},
    {key:'Makna',value:'**AKTIF hormat ↑** untuk tindakan guru, atasan, tamu, tokoh'},
    {key:'Pantangan 1',value:'**JANGAN** untuk diri sendiri (`私[わたし]`) atau pihak `ウチ` ke `ソト`!'},
    {key:'Pantangan 2',value:'**JANGAN** 二重敬語[にじゅうけいご] (`お読[よ]みになられる` × · `いらっしゃられる` ×)',isJa:true},
   ],
   exceptionTitle:'Cek siapa pelakunya: Hormat vs Pasif!',
   exceptionBody:'Tanpa pelaku `Bに` dan subjeknya orang dihormati (`先生[せんせい]は帰[かえ]られました`) → **Hormat (aktif)**! Jangan pernah dipakai untuk diri sendiri!',
   reminder:{ja:'先生[せんせい]はもう==帰[かえ]られました==。',translation:'Guru sudah pulang (hormat).'},
   relatedTitle:'Keluarga bentuk hormat (尊敬語[そんけいご])',
   related:[
    {ja:'お＋Vます-stem＋になる',meaning:'hormat lebih tinggi (G128)'},
    {ja:'Verba hormat khusus',meaning:'いらっしゃる · おっしゃる · なさる (G130)'},
    {ja:'お／ご〜する',meaning:'rendah hati untuk diri sendiri (G131)'},
   ],
  },
  practiceLead:'Gunakan bentuk 〜(ら)れる (sama bentuk dengan pasif, bermakna aktif) untuk menghormati tindakan orang lain yang berkedudukan lebih tinggi, tanpa 二重敬語[にじゅうけいご] dan tidak pernah untuk diri sendiri.',
 },

 G128:{
  id:'G128',
  strandLabel:'Interaksi & Kesopanan · Bentuk Hormat Tinggi (お〜になる)',
  meaning:{
   heading:'Menghormati tindakan guru, atasan, atau tamu pada tingkat yang lebih halus.',
   lead:'Ingin berbicara lebih lembut dan berwibawa saat menanyakan apakah tamu sudah membaca brosur, atau apakah atasan sudah pulang? Bungkus akar bentuk ます dengan ==お + Vます-stem + になる== (`==お帰[かえ]りになります==`, `==お読[よ]みになりましたか==`)—atau untuk nomina serapan Tionghoa (`利用[りよう]`, `到着[とうちゃく]`), pakai ==ご + 漢語[かんご]名詞[めいし] + になる== (`==ご利用[りよう]になります==`)!',
   visual:{
    mode:'perspective',
    actorRole:'Pihak dihormati ↑ (tamu / guru / atasan)',
    actorJa:'お客様[きゃくさま]・先生[せんせい]',
    actorSub:'Pelaku tindakan yang dihormati tinggi',
    actionJa:'もう==お帰[かえ]りになりました==',
    actionLabel:'お + Vます-stem + になる (尊敬語[そんけいご] ↑↑)',
    targetRole:'Pembicara',
    targetJa:'私[わたし]',
    targetSub:'Melaporkan / bertanya dengan penuh hormat',
   },
   breakdownTitle:'Bedah rumus · お + Vます-stem (tanpa ます!) + になる',
   tokens:[
    {ja:'==お==',role:'Awalan hormat (ご untuk 漢語[かんご])',literal:'(hormat)',focus:true},
    {ja:'帰[かえ]り',role:'Akar bentuk ます (帰[かえ]ります → 帰[かえ]り)',literal:'pulang'},
    {ja:'==になりました==',role:'Penutup hormat tinggi (bukan になられました!)',literal:'telah (hormat)',focus:true},
   ],
   contextSignals:['お＋Vます-stem＋になる','ご＋漢語[かんご]＋になる','Bukan untuk 1-mora / する / 来[く]る!','Bukan untuk diri sendiri!'],
  },
  formation:{
   heading:'Apit akar bentuk ます dengan お～になる, atau nomina 漢語[かんご] dengan ご～になる.',
   lead:'Ambil bentuk ます lalu buang `ます`, kemudian pasang ==お + … + になる==: `読[よ]みます → ==お読[よ]みになる==`, `待[ま]ちます → ==お待[ま]ちになる==`, `休[やす]みます → ==お休[やす]みになる==`. Untuk kata kerja majemuk kanji (`利用[りよう]する`, `出発[しゅっぱつ]する`), buang `する` lalu pasang ==ご + … + になる== (`==ご利用[りよう]になる==`). Namun ingat: **verba berakar 1 mora (`見[み]る`, `寝[ね]る`, `着[き]る`, `出[で]る`, `いる`), `する`, dan `来[く]る` TIDAK memakai `お〜になる`**!',
   chainTitle:'Vます → buang ます → お + Vます-stem + になる（漢語する → ご + N + になる）',
   chainKind:'transform',
   steps:[
    {form:'読[よ]みます · 帰[かえ]ります · 利用[りよう]します',label:'Bentuk sopan biasa'},
    {form:'読[よ]み · 帰[かえ]り · 利用[りよう]',label:'Ambil akar ます / nomina 漢語[かんご]'},
    {form:'==お読[よ]みになる · お帰[かえ]りになる · ご利用[りよう]になる==',label:'Hormat tingkat tinggi (尊敬語[そんけいご])',focus:true},
   ],
   tables:[
    {
     heading:'Bisa masuk お〜になる vs Wajib ganti bentuk khusus (G130)!',
     headers:['Verba','Benar (✓)','Kenapa?'],
     rows:[
      {
       cells:['帰[かえ]る · 読[よ]む · 話[はな]す','==お帰[かえ]りになる== · ==お読[よ]みになる==','Akar ます 2+ mora → masuk `お〜になる` dengan sempurna!'],
       jaCols:[0,1],
       badge:{text:'お〜になる ✓',tone:'mint'},
      },
      {
       cells:['利用[りよう]する · 到着[とうちゃく]する','==ご利用[りよう]になる== · ==ご到着[とうちゃく]になる==','Nomina serapan kanji (`漢語[かんご]`) → pakai **ご〜になる**!'],
       jaCols:[0,1],
       badge:{text:'ご〜になる ✓',tone:'sky'},
      },
      {
       cells:['見[み]る · 寝[ね]る · する · 来[く]る','==ご覧[らん]になる== · ==お休[やす]みになる== · ==なさる== · ==いらっしゃる==','Akar 1 mora / Gol. 3 → **TIDAK** pakai `お見[み]になる` ×! Pakai bentuk khusus (G130)!'],
       jaCols:[0,1],
       badge:{text:'Ganti khusus!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Cek ulang 2 kesalahan fatal:** **(1)** Jangan pernah menulis `私[わたし]はお帰[かえ]りになりました`—**お〜になる** HANYA untuk pihak luar/atasan/guru yang dihormati! **(2)** Jangan mencampur `お〜になる` + `れる` menjadi **お帰[かえ]りになられました** (二重敬語[にじゅうけいご]!)—cukup **お帰[かえ]りになりました**!',
   qa:[
    {speaker:'A',ja:'お客様[きゃくさま]、もうパンフレットは==お読[よ]みになりました==か。',translation:'Tuan/Nyonya, apakah Anda sudah membaca brosurnya?'},
    {speaker:'B',ja:'はい、先[さき]ほど目[め]を通[とお]しましたよ。',translation:'Ya, barusan saya sudah membacanya sekilas.'},
   ],
  },
  examples:{
   heading:'Sangat dihargai di hotel, layanan pelanggan, wawancara, dan saat berbicara dengan guru atau atasan senior.',
   lead:'Perhatikan: untuk bertanya “Apakah Anda sedang menunggu?” dengan halus, cukup ubah ujungnya menjadi **〜になっていますか** (`こちらで==お待[ま]ちになっています==か`)!',
   sentence:{
    label:'Kalimat · Menanyakan waktu kepulangan atasan',
    ja:'部長[ぶちょう]は今日[きょう]、何時[なんじ]ごろ==お帰[かえ]りになります==か。',
    translation:'Pak/Bu Kepala Bagian, hari ini kira-kira pulang jam berapa?',
    note:'帰[かえ]ります → お + 帰[かえ]り + になります (tingkat hormat halus dan sopan).',
   },
   dialogue:{
    label:'Percakapan · Staf hotel menyambut tamu yang akan menggunakan fasilitas',
    turns:[
     {speaker:'A',ja:'今夜[こんや]、ホテルの温泉[おんせん]を==ご利用[りよう]になります==か。',translation:'Malam ini apakah Anda akan menggunakan pemandian air panas hotel?'},
     {speaker:'B',ja:'ええ、夕食[ゆうしょく]の後[あと]で行[い]くつもりです。',translation:'Iya, rencananya mau ke sana setelah makan malam.'},
    ],
    note:'利用[りよう]する (漢語[かんご]) → ご + 利用[りよう] + になります.',
   },
   reading:{
    label:'Bacaan singkat · Menyiapkan kunjungan profesor tamu',
    ja:'明日[あした]の午後[ごご]、京都[きょうと]から高橋[たかはし]先生[せんせい]が==ご到着[とうちゃく]になります==。先生[せんせい]は長[なが]い旅[たび]でお疲[つか]れでしょうから、まず控室[ひかえしつ]で少[すこ]し==お休[やす]みになって==から、会場[かいじょう]へご案内[あんない]する予定[よてい]です。新[あたら]しい資料[しりょう]もすでに==お持[も]ちになっています==。',
    translation:'Besok siang, Profesor Takahashi akan tiba dari Kyoto. Karena beliau pasti lelah dari perjalanan jauh, rencananya beliau akan beristirahat sebentar di ruang tunggu terlebih dulu sebelum kami antar ke aula. Beliau juga sudah membawa materi yang baru.',
    note:'ご到着[とうちゃく]になります, お休[やす]みになって, dan お持[も]ちになっています menunjukkan keanggunan `お/ご〜になる`.',
   },
   comparison:{
    heading:'Perbandingan · お〜になる (Hormat · G128) vs お〜する (Rendah hati · G131)',
    columns:[
     {label:'お〜になる (尊敬語[そんけいご] · G128)',tone:'mint'},
     {label:'お〜する (謙譲語[けんじょうご] · G131)',tone:'sky'},
    ],
    rows:[
     {aspect:'Siapa pelakunya?',cells:['**Orang dihormati ↑** (`先生[せんせい]`, `お客様[きゃくさま]`)','**Diri sendiri / staf kita ↓** (demi orang dihormati)']},
     {aspect:'Arah hormat',cells:['Meninggikan tindakan **lawan bicara / atasan**','Merendahkan tindakan **diri sendiri**']},
     {aspect:'Contoh 持[も]つ',ja:true,cells:['お客様[きゃくさま]が==お持[も]ちになります==。','私[わたし]が==お持[も]ちします==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Verba 1-mora (見る・寝る・着る) TIDAK bisa memakai お〜になる!',
     wrong:'先生[せんせい]はもうその映画[えいが]をお見[み]になりましたか。',
     right:'先生[せんせい]はもうその映画[えいが]を==ご覧[らん]になりました==か。',
     reason:'`見[み]る` berakar satu mora (`み`), jadi **tidak** membentuk `お見[み]になる`—pakailah bentuk hormat khususnya **ご覧[らん]になる** (atau `見[み]られましたか`)!',
    },
    {
     kind:'boundary',
     badge:'JANGAN pernah memakai お〜になる untuk diri sendiri atau menumpuk られる!',
     wrong:'私[わたし]は昨日[きのう]その本[ほん]をお読[よ]みになりました。',
     right:'私[わたし]は昨日[きのう]その本[ほん]を==読[よ]みました==。',
     reason:'**お〜になる** eksklusif meninggikan tindakan orang lain yang dihormati—untuk tindakan sendiri cukup `読[よ]みました` (atau `拝見[はいけん]しました` untuk dokumen milik atasan/klien)!',
    },
   ],
  },
  writing:{
   heading:'Tulis 1–2 kalimat sopan tentang tindakan tamu, guru, atau atasan memakai お＋Vます-stem＋になる (atau ご＋漢語[かんご]＋になる)!',
   prompt:'Tulis 1–2 kalimat memakai お〜になります / になりました (pastikan bukan verba 1-mora & bukan untuk diri sendiri!).',
   starter:'（orang dihormati）は（objek / waktu）を==お==（Vます-stem）==になります / になりました==。',
   aids:[
    {ja:'お帰[かえ]りになりました',meaning:'telah pulang (hormat)'},
    {ja:'お読[よ]みになりましたか',meaning:'apakah sudah membaca?'},
    {ja:'お待[ま]ちになっています',meaning:'sedang menunggu (hormat)'},
    {ja:'お休[やす]みになりました',meaning:'telah beristirahat/tidur'},
    {ja:'ご利用[りよう]になりますか',meaning:'apakah akan menggunakan?'},
   ],
   placeholder:'Tulis kalimat hormat tinggi お〜になる di sini…',
   rubric:[
    'Menggunakan akar ます (atau 漢語[かんご] dengan ご) di antara お/ご dan になる tanpa 二重敬語[にじゅうけいご].',
    'Hanya dipakai untuk orang lain yang dihormati dan tidak diterapkan pada verba 1-mora/する/来[く]る.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba Jepang',value:'==お== + Vます-stem + ==になる== (`お読[よ]みになる` · `お帰[かえ]りになる`)',isJa:true},
    {key:'漢語する',value:'==ご== + 漢語[かんご]名詞[めいし] + ==になる== (`ご利用[りよう]になる`)',isJa:true},
    {key:'Tidak boleh!',value:'1-mora (`見[み]る・寝[ね]る・着[き]る・出[で]る・いる`) · `する` · `来[く]る`',isJa:true},
    {key:'Anti ganda!',value:'`お帰[かえ]りになられました` × → ==お帰[かえ]りになりました== ✓',isJa:true},
   ],
   exceptionTitle:'Hanya untuk orang lain, jangan 1-mora!',
   exceptionBody:'Jangan pakai untuk diri sendiri (`私[わたし]`)! Untuk `見[み]る` pakai **ご覧[らん]になる**, untuk `する` pakai **なさる**, untuk `来[く]る` pakai **いらっしゃる**.',
   reminder:{ja:'先生[せんせい]はもう==お帰[かえ]りになりました==。',translation:'Guru sudah pulang (hormat tinggi).'},
   relatedTitle:'Keluarga bentuk hormat (尊敬語[そんけいご])',
   related:[
    {ja:'〜(ら)れる (hormat)',meaning:'hormat ringan serbaguna (G127)'},
    {ja:'お／ご〜ください',meaning:'permintaan hormat (G129)'},
    {ja:'Verba hormat khusus',meaning:'いらっしゃる · ご覧[らん]になる (G130)'},
   ],
  },
  practiceLead:'Apit akar ます dengan お〜になる (atau ご〜になる untuk 漢語[かんご]) untuk menghormati tindakan orang lain—hindari verba 1-mora, diri sendiri, dan 二重敬語[にじゅうけいご].',
 },

 G129:{
  id:'G129',
  strandLabel:'Interaksi & Kesopanan · Permintaan & Panduan Hormat (お／ご〜ください)',
  meaning:{
   heading:'Meminta, memandu, atau mempersilakan lawan bicara secara sopan dan hormat.',
   lead:'Masuk ke toko, hotel, stasiun, atau kantor di Jepang, kalimat pertama yang kamu dengar hampir selalu ==お＋Vます-stem＋ください== (`少々[しょうしょう]==お待[ま]ちください==`, `どうぞ==お座[すわ]りください==`) atau ==ご＋漢語[かんご]名詞[めいし]＋ください== (`==ご確認[かくにん]ください==`, `==ご注意[ちゅうい]ください==`)! Jauh lebih lembut dan menghormati daripada `〜てください`!',
   beforeAfter:{
    beforeLabel:'Permintaan sopan biasa (〜てください)',
    beforeText:'こちらで少[すこ]し待[ま]ってください。',
    beforeIsJapanese:true,
    beforeSub:'Tolong tunggu sebentar di sini.',
    afterLabel:'Permintaan / panduan hormat standar pelayanan (お〜ください)',
    afterJa:'こちらで少々[しょうしょう]==お待[ま]ちください==。',
    afterSub:'Silakan menunggu sebentar di sebelah sini (penuh hormat).',
   },
   breakdownTitle:'Bedah rumus · お + Vます-stem + ください ／ ご + 漢語 + ください',
   tokens:[
    {ja:'==お== / ==ご==',role:'お (verba asli) · ご (漢語[かんご])',literal:'(hormat)',focus:true},
    {ja:'待[ま]ち · 確認[かくにん]',role:'Akar ます (bukan て!) · Nomina 漢語[かんご]',literal:'menunggu · memeriksa'},
    {ja:'==ください==',role:'Mempersilakan / memohon',literal:'silakan / mohon',focus:true},
   ],
   contextSignals:['お待[ま]ちください (silakan tunggu)','お座[すわ]りください (silakan duduk)','ご確認[かくにん]ください (mohon periksa)','ご注意[ちゅうい]ください (harap berhati-hati)'],
  },
  formation:{
   heading:'Gunakan お dengan akar ます ditambah ください, atau ご dengan 漢語[かんご] ditambah ください.',
   lead:'Dua pola pasangan yang langsung bikin bahasa Jepangmu terdengar seperti staf profesional di Jepang: **(1) Verba asli Jepang (`和語[わご]`):** buang `ます` → ==お + Vます-stem + ください== (`待[ま]ちます → ==お待[ま]ちください==`, `入[はい]ります → ==お入[はい]りください==`); **(2) Kata kerja majemuk kanji (`漢語[かんご]する`):** buang `する` → ==ご + 漢語[かんご] + ください== (`確認[かくにん]する → ==ご確認[かくにん]ください==`, `利用[りよう]する → ==ご利用[りよう]ください==`)!',
   chainTitle:'Vます → buang ます → お + stem + ください ／ 漢語する → buang する → ご + N + ください',
   chainKind:'transform',
   steps:[
    {form:'待[ま]ちます · 座[すわ]ります · 確認[かくにん]します',label:'Verba sopan biasa'},
    {form:'待[ま]ち · 座[すわ]り · 確認[かくにん]',label:'Akar ます / nomina 漢語[かんご]'},
    {form:'==お待[ま]ちください · お座[すわ]りください · ご確認[かくにん]ください==',label:'Permintaan / panduan hormat!',focus:true},
   ],
   tables:[
    {
     heading:'Frasa emas お／ご〜ください di tempat umum & email bisnis',
     headers:['Awalan','Contoh frasa wajib','Situasi nyata'],
     rows:[
      {
       cells:['==お== + Vます-stem','==お待[ま]ちください== · ==おかけください== · ==お入[はい]りください==','Resepsionis, toko, mempersilakan tamu masuk/duduk.'],
       jaCols:[1],
       badge:{text:'Verba asli (お)',tone:'mint'},
      },
      {
       cells:['==ご== + 漢語[かんご]','==ご確認[かくにん]ください== · ==ご連絡[れんらく]ください== · ==ご注意[ちゅうい]ください==','Email kerja, stasiun kereta, papan peringatan.'],
       jaCols:[1],
       badge:{text:'漢語[かんご] (ご)',tone:'sky'},
      },
      {
       cells:['Pengecualian kecil (お + 漢語[かんご])','==お電話[でんわ]ください== · ==お返事[へんじ]ください==','Beberapa kata harian seperti `電話[でんわ]` dan `返事[へんじ]` tetap memakai **お**!'],
       jaCols:[1],
       badge:{text:'Pengecualian!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Jangan tertukar 3 saudara kembar berawalan お!** **(1) `お待[ま]ちください`** (G129) = **mempersilakan Anda** menunggu; **(2) `お待[ま]ちになる`** (G128) = **melaporkan Anda** sedang menunggu; **(3) `お待[ま]ちします`** (G131) = **SAYA** yang menunggu Anda! Satu akhiran menentukan seluruh arah kalimat!',
   qa:[
    {speaker:'A',ja:'すみません、田中[たなか]と申[もう]しますが、佐藤[さとう]部長[ぶちょう]はいらっしゃいますか。',translation:'Permisi, nama saya Tanaka, apakah Pak Kepala Bagian Sato ada?'},
    {speaker:'B',ja:'はい、すぐお呼[よ]びいたします。どうぞあちらのいすに==おかけください==。',translation:'Baik, akan segera saya panggilkan. Silakan duduk di kursi sebelah sana.'},
   ],
  },
  examples:{
   heading:'Salah satu pola yang paling sering kamu lihat dan dengar langsung di stasiun, restoran, hotel, dan email Jepang.',
   lead:'Untuk menaikkan kesopanannya satu tingkat lagi (misalnya di email bisnis yang sangat resmi), kamu juga akan melihat **〜くださいませ** (`どうぞごゆっくり==お過[す]ごしくださいませ==`).',
   sentence:{
    label:'Kalimat · Penutup email bisnis meminta pengecekan lampiran',
    ja:'資料[しりょう]を添付[てんぷ]いたしましたので、==ご確認[かくにん]ください==。',
    translation:'Saya telah melampirkan dokumennya, mohon kesediaan Anda memeriksanya.',
    note:'確認[かくにん]する (漢語[かんご]) → ご + 確認[かくにん] + ください (buang する!).',
   },
   dialogue:{
    label:'Percakapan · Pengumuman di stasiun dan kereta',
    turns:[
     {speaker:'A',ja:'まもなく一番線[いちばんせん]に電車[でんしゃ]が参[まい]ります。黄色[きいろ]い線[せん]の内側[うちがわ]まで==お下[さ]がりください==。',translation:'Sebentar lagi kereta tiba di jalur satu. Silakan mundur ke belakang garis kuning.'},
     {speaker:'B',ja:'お降[お]りの際[さい]は、お忘[わす]れ物[もの]のないよう==ご注意[ちゅうい]ください==。',translation:'Saat turun, harap berhati-hati agar tidak ada barang yang tertinggal.'},
    ],
    note:'お下[さ]がりください (verba asli) dan ご注意[ちゅうい]ください (漢語[かんご]) terdengar di seluruh stasiun Jepang!',
   },
   reading:{
    label:'Bacaan singkat · Pesan sambutan di meja resepsionis museum',
    ja:'本日[ほんじつ]は当[とう]美術館[びじゅつかん]へお越[こ]しいただき、ありがとうございます。館内[かんない]では写真[しゃしん]撮影[さつえい]をご遠慮[えんりょ]いただいております。大[おお]きなお荷物[にもつ]は一階[いっかい]のロッカーを==ご利用[りよう]ください==。ご不明[ふめい]な点[てん]がございましたら、スタッフまでお気軽[きがる]に==お声[こえ]かけください==。',
    translation:'Terima kasih telah berkunjung ke museum seni kami hari ini. Di dalam gedung dimohon tidak mengambil foto. Untuk barang bawaan besar, silakan gunakan loker di lantai satu. Jika ada hal yang kurang jelas, silakan hubungi staf kami dengan leluasa.',
    note:'ご利用[りよう]ください dan お声[こえ]かけください memandu pengunjung dengan hangat dan sopan.',
   },
   comparison:{
    heading:'Perbandingan · 3 Saudara Kembar Berawalan お (`待[ま]つ`)',
    columns:[
     {label:'お待[ま]ちください (G129)',tone:'mint'},
     {label:'お待[ま]ちになる (G128)',tone:'sky'},
     {label:'お待[ま]ちします (G131)',tone:'sand'},
    ],
    rows:[
     {aspect:'Fungsi',cells:['**Mempersilakan Anda** menunggu','**Melaporkan Anda** menunggu','**Saya** menunggu Anda (rendah hati)']},
     {aspect:'Arti',cells:['Silakan menunggu.','Anda sedang menunggu.','Saya akan menunggu Anda.']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Setelah お wajib akar ます (お待ちください), BUKAN bentuk て (お待ってください)!',
     wrong:'こちらで少々[しょうしょう]お待[ま]ってください。',
     right:'こちらで少々[しょうしょう]==お待[ま]ちください==。',
     reason:'Jangan mencampur `〜てください` dengan `お〜ください`! Setelah `お`, wajib pakai **akar ます** (`待[ま]ち`, `座[すわ]り`, `入[はい]り`) + `ください`!',
    },
    {
     kind:'boundary',
     badge:'Gunakan ご (bukan お!) dan buang する untuk verba 漢語 (ご確認ください)!',
     wrong:'明日[あした]までにメールをお確認[かくにん]してください。',
     right:'明日[あした]までにメールを==ご確認[かくにん]ください==。',
     reason:'`確認[かくにん]する` adalah nomina serapan kanji (`漢語[かんご]`) → pakai **ご** dan lepas `する` menjadi **ご確認[かくにん]ください**!',
    },
   ],
  },
  writing:{
   heading:'Tulis 1–2 kalimat panduan sopan untuk tamu, pelanggan, atau email kerja memakai お＋Vます-stem＋ください atau ご＋漢語[かんご]＋ください!',
   prompt:'Tulis 1–2 kalimat memakai お〜ください dan/atau ご〜ください (cek akar ます & buang する!).',
   starter:'どうぞ（objek / tempat）を==お==（Vます-stem）==ください==。／==ご==（漢語[かんご]）==ください==。',
   aids:[
    {ja:'お待[ま]ちください',meaning:'silakan menunggu'},
    {ja:'お座[すわ]りください',meaning:'silakan duduk'},
    {ja:'ご確認[かくにん]ください',meaning:'mohon diperiksa'},
    {ja:'ご利用[りよう]ください',meaning:'silakan gunakan'},
    {ja:'ご連絡[れんらく]ください',meaning:'silakan hubungi'},
   ],
   placeholder:'Tulis permintaan hormat お／ご〜ください di sini…',
   rubric:[
    'Memakai akar bentuk ます (bukan bentuk て) setelah お, dan ご + nomina tanpa する untuk 漢語[かんご].',
    'Sesuai dengan konteks mempersilakan atau memandu lawan bicara secara hormat.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba asli',value:'==お== + Vます-stem + ==ください== (`お待[ま]ちください`)',isJa:true},
    {key:'漢語する',value:'==ご== + 漢語[かんご] + ==ください== (`ご確認[かくにん]ください`)',isJa:true},
    {key:'Pengecualian',value:'==お電話[でんわ]ください== · ==お返事[へんじ]ください== (pakai お!)',isJa:true},
    {key:'Bukan て!',value:'`お待[ま]ってください` × → ==お待[ま]ちください== ✓',isJa:true},
   ],
   exceptionTitle:'Cek お vs ご & jangan pakai bentuk て!',
   exceptionBody:'Selalu buang `ます` (`お座[すわ]りください`) atau buang `する` (`ご連絡[れんらく]ください`)! Jangan campur jadi `お座[すわ]ってください`!',
   reminder:{ja:'少々[しょうしょう]==お待[ま]ちください==。',translation:'Silakan menunggu sebentar.'},
   relatedTitle:'Keluarga permintaan hormat',
   related:[
    {ja:'お〜になる',meaning:'melaporkan aksi hormat (G128)'},
    {ja:'お／ご〜する',meaning:'rendah hati aksi sendiri (G131)'},
    {ja:'〜てくださいませんか',meaning:'memohon bantuan halus (G140)'},
   ],
  },
  practiceLead:'Gunakan お＋Vます-stem＋ください (bukan bentuk て!) untuk verba asli dan ご＋漢語[かんご]＋ください (buang する!) untuk memandu atau mempersilakan lawan bicara dengan hormat.',
 },

 G130:{
  id:'G130',
  strandLabel:'Interaksi & Kesopanan · Verba Hormat Khusus (いらっしゃる・おっしゃる)',
  meaning:{
   heading:'Menghormati tindakan inti orang lain dengan kata kerja hormat khusus.',
   lead:'Beberapa kata kerja paling sering di dunia—seperti `行[い]く・来[く]る・いる`, `する`, `言[い]う`, `見[み]る`, `食[た]べる`, dan `くれる`—tidak diubah lewat `お〜になる`, melainkan **diganti seluruhnya dengan verba hormat khusus**: ==いらっしゃる==, ==なさる==, ==おっしゃる==, ==くださる==, ==ご覧[らん]になる==, dan ==召[め]し上[あ]がる==! Hafalkan daftar inti ini—langsung melesatkan nilai listening dan bacaan N4-mu!',
   beforeAfter:{
    beforeLabel:'Bentuk sopan biasa (kurang hormat untuk tamu/guru)',
    beforeText:'先生[せんせい]はそう言[い]いました。',
    beforeIsJapanese:true,
    beforeSub:'Guru berkata begitu.',
    afterLabel:'Verba hormat khusus (尊敬語 · おっしゃる)',
    afterJa:'先生[せんせい]はそう==おっしゃいました==。',
    afterSub:'Beliau (guru) bertutur/berkata demikian.',
   },
   breakdownTitle:'Empat verba emas yang bunyi r-nya luruh sebelum ます!',
   tokens:[
    {ja:'いらっしゃる → ==いらっしゃいます==',role:'行[い]く · 来[く]る · いる (3-in-1!)',literal:'pergi · datang · ada',focus:true},
    {ja:'なさる → ==なさいます== · くださる → ==くださいます==',role:'する · くれる (buang r!)',literal:'melakukan · memberi',focus:true},
    {ja:'おっしゃる → ==おっしゃいます==',role:'言[い]う (buang r!)',literal:'berkata',focus:true},
   ],
   contextSignals:['いらっしゃいます (行[い]く/来[く]る/いる)','なさいます (する) · くださいます (くれる)','おっしゃいます (言[い]う)','ご覧[らん]になる (見[み]る) · 召[め]し上[あ]がる (食[た]べる)'],
  },
  formation:{
   heading:'Ganti kata kerja sehari-hari dengan pasangan hormat khususnya seperti いらっしゃる dan おっしゃる.',
   lead:'Kejutan kecil yang sering menjebak di ujian: empat verba hormat berakhiran `る` (**いらっしゃる, なさる, くださる, おっしゃる**) **TIDAK** berubah menjadi `〜ります`, melainkan **bunyi `r`-nya luruh menjadi **==〜います==: `いらっしゃる → ==いらっしゃいます==`, `なさる → ==なさいます==`, `くださる → ==くださいます==`, `おっしゃる → ==おっしゃいます==`! (Tetapi bentuk て/た-nya normal Gol. 1: `いらっしゃって`, `おっしゃった`!)',
   chainTitle:'Verba sehari-hari → Ganti ke verba hormat khusus → Bentuk ます luruh r (〜います!)',
   chainKind:'transform',
   steps:[
    {form:'行[い]く · 来[く]る · いる · する · 言[い]う · くれる',label:'Verba sehari-hari (tindakan orang dihormati)'},
    {form:'いらっしゃる · なさる · おっしゃる · くださる',label:'Verba hormat khusus (尊敬語[そんけいご])'},
    {form:'==いらっしゃいます · なさいます · おっしゃいます · くださいます==',label:'Bentuk sopan (tanpa bunyi r!)',focus:true},
   ],
   tables:[
    {
     heading:'7 Pasangan Verba Hormat Khusus Wajib Hafal di JLPT N4',
     headers:['Verba biasa','Verba hormat (尊敬語[そんけいご])','Contoh kalimat'],
     rows:[
      {
       cells:['行[い]く / 来[く]る / いる','==いらっしゃる==（いらっしゃいます）','先生[せんせい]は職員室[しょくいんしつ]に==いらっしゃいます==。'],
       jaCols:[0,1,2],
       badge:{text:'3-in-1!',tone:'mint'},
      },
      {
       cells:['する','==なさる==（なさいます）','週末[しゅうまつ]はゴルフを==なさいます==か。'],
       jaCols:[0,1,2],
       badge:{text:'Luruh r!',tone:'sky'},
      },
      {
       cells:['言[い]う','==おっしゃる==（おっしゃいます）','部長[ぶちょう]は何[なん]と==おっしゃいました==か。'],
       jaCols:[0,1,2],
       badge:{text:'Luruh r!',tone:'sky'},
      },
      {
       cells:['くれる','==くださる==（くださいます）','先生[せんせい]がこの本[ほん]を==くださいました==。'],
       jaCols:[0,1,2],
       badge:{text:'Luruh r!',tone:'sky'},
      },
      {
       cells:['見[み]る','==ご覧[らん]になる==','もう資料[しりょう]は==ご覧[らん]になりました==か。'],
       jaCols:[0,1,2],
       badge:{text:'Bukan お見[み]になる!',tone:'sand'},
      },
      {
       cells:['食[た]べる / 飲[の]む','==召[め]し上[あ]がる==','どうぞ温[あたた]かいうちに==召[め]し上[あ]がって==ください。'],
       jaCols:[0,1,2],
      },
      {
       cells:['知[し]っている','==ご存[ぞん]じだ==','田中[たなか]先生[せんせい]を==ご存[ぞん]じです==か。'],
       jaCols:[0,1,2],
      },
     ],
    },
   ],
   constraintNote:'**Cara cepat menebak arti 3-in-1 `いらっしゃる`!** Karena `いらっしゃる` berarti `行[い]く`, `来[く]る`, sekaligus `いる`, cek partikel tempatnya: **tempat + に + いらっしゃる** = **ada / berada** (`お部屋[へや]にいらっしゃいます`); **tempat + へ + いらっしゃる** = **pergi / datang** (`東京[とうきょう]へいらっしゃいます`)! Dan ingat: **JANGAN pernah pakai untuk diri sendiri** (`私[わたし]は参[まい]ります`, G132)!',
   qa:[
    {speaker:'A',ja:'佐藤[さとう]先生[せんせい]は、このニュースをもう==ご存[ぞん]じです==か。',translation:'Apakah Pak/Bu Sato sudah mengetahui berita ini?'},
    {speaker:'B',ja:'ええ、今朝[けさ]新聞[しんぶん]で==ご覧[らん]になった==と==おっしゃっていました==よ。',translation:'Iya, beliau tadi berkata sudah membacanya/melihatnya di koran pagi ini.'},
   ],
  },
  examples:{
   heading:'Jantung dari percakapan formal Jepang—selalu muncul di bagian listening N4, hotel, restoran, dan situasi kantor!',
   lead:'Kenali juga bentuk sapaan populer di toko Jepang: **いらっしゃいませ！**—berasal langsung dari verba hormat `いらっしゃる` (“Selamat datang!”).',
   sentence:{
    label:'Kalimat · Bertanya sopan tentang rencana atasan/tamu',
    ja:'課長[かちょう]は明日[あした]、何時[なんじ]ごろこちらへ==いらっしゃいます==か。',
    translation:'Pak/Bu Kepala Seksi, besok kira-kira pukul berapa Anda datang ke sini?',
    note:'こちらへ + いらっしゃいます (dengan へ = datang ke sini, luruh bunyi r!).',
   },
   dialogue:{
    label:'Percakapan · Menjamu tamu di rumah atau kantor',
    turns:[
     {speaker:'A',ja:'お飲[の]み物[もの]は何[なに]になさいますか。コーヒーとお茶[ちゃ]がございます。',translation:'Untuk minumannya Anda ingin apa? Kami menyediakan kopi dan teh.'},
     {speaker:'B',ja:'ありがとうございます。では、お茶[ちゃ]をいただきます。',translation:'Terima kasih. Kalau begitu, saya pilih teh.'},
    ],
    note:'何[なに]になさいますか (“Anda memilih apa?”) dari `何[なに]にしますか` adalah frasa standar restoran dan kantor!',
   },
   reading:{
    label:'Bacaan singkat · Menyambut guru tamu dari luar kota',
    ja:'今日[きょう]、大学[だいがく]の恩師[おんし]が東京[とうきょう]へ==いらっしゃいました==。駅[えき]でお迎[むか]えして、一緒[いっしょ]に和食[わしょく]の店[みせ]へ行[い]きました。先生[せんせい]はおいしいと==おっしゃって==、季節[きせつ]の料理[りょうり]を楽[たの]しそうに==召[め]し上[あ]がりました==。帰[かえ]り際[ぎわ]に、すてきなおみやげまで==くださいました==。',
    translation:'Hari ini guru pembimbing kuliah saya datang ke Tokyo. Saya menjemput beliau di stasiun lalu pergi bersama ke restoran Jepang. Beliau berkata masakannya enak dan menyantap hidangan musiman dengan gembira. Saat hendak pulang, beliau bahkan memberi saya oleh-oleh yang indah.',
    note:'いらっしゃいました, おっしゃって, 召[め]し上[あ]がりました, dan くださいました tampil mulus dalam satu cerita hangat!',
   },
   comparison:{
    heading:'Perbandingan · Verba Hormat Khusus (G130 · Orang lain ↑) vs Verba Rendah Hati Khusus (G132 · Diri sendiri ↓)',
    columns:[
     {label:'Hormat Khusus (G130 ↑)',tone:'mint'},
     {label:'Rendah Hati Khusus (G132 ↓)',tone:'sky'},
    ],
    rows:[
     {aspect:'行[い]く / 来[く]る',ja:true,cells:['==いらっしゃる==','==参[まい]る== · ==伺[うかが]う==']},
     {aspect:'言[い]う',ja:true,cells:['==おっしゃる==','==申[もう]す==']},
     {aspect:'見[み]る',ja:true,cells:['==ご覧[らん]になる==','==拝見[はいけん]する==']},
     {aspect:'する',ja:true,cells:['==なさる==','==いたす==']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Bentuk ます dari いらっしゃる・おっしゃる・なさる・くださる luruh bunyi r (〜います)!',
     wrong:'先生[せんせい]は教室[きょうしつ]にいらっしゃります。',
     right:'先生[せんせい]は教室[きょうしつ]に==いらっしゃいます==。',
     reason:'Keempat verba ini punya konjugasi ます khusus tanpa bunyi `r`: **いらっしゃいます, おっしゃいます, なさいます, くださいます**!',
    },
    {
     kind:'boundary',
     badge:'JANGAN pernah memakai verba hormat khusus untuk diri sendiri atau keluarga sendiri ke orang luar!',
     wrong:'私[わたし]は明日[あした]十時[じゅうじ]にそちらへいらっしゃいます。',
     right:'私[わたし]は明日[あした]十時[じゅうじ]にそちらへ==伺[うかが]います==。',
     reason:'`いらっしゃいます` meninggikan pelakunya—untuk diri sendiri yang berkunjung, gunakan verba rendah hati **伺[うかが]います** atau **参[まい]ります** (G132)!',
    },
   ],
  },
  writing:{
   heading:'Tulis 1–2 kalimat tentang tindakan guru, atasan, atau tamu memakai verba hormat khusus (いらっしゃいます / おっしゃいました / ご覧[らん]になる / 召[め]し上[あ]がる)!',
   prompt:'Tulis 1–2 kalimat—pastikan bunyi r luruh pada bentuk ます dan hanya dipakai untuk orang lain yang dihormati!',
   starter:'（先生[せんせい] / お客様[きゃくさま]）は（detail）==いらっしゃいます / おっしゃいました / ご覧[らん]になりました==。',
   aids:[
    {ja:'いらっしゃいます',meaning:'ada / pergi / datang (hormat)'},
    {ja:'おっしゃいました',meaning:'telah berkata (hormat)'},
    {ja:'なさいますか',meaning:'apakah Anda melakukan…?'},
    {ja:'ご覧[らん]になりましたか',meaning:'apakah sudah melihat?'},
    {ja:'召[め]し上[あ]がってください',meaning:'silakan dinikmati (makan/minum)'},
   ],
   placeholder:'Tulis kalimat verba hormat khusus di sini…',
   rubric:[
    'Memilih verba hormat khusus yang tepat dan memakai bentuk ます tanpa r (〜います).',
    'Hanya memakainya untuk pihak yang dihormati (tidak pernah untuk diri sendiri).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'行く/来る/いる',value:'==いらっしゃる== → ==いらっしゃいます==',isJa:true},
    {key:'する / 言う / くれる',value:'==なさいます== · ==おっしゃいます== · ==くださいます==',isJa:true},
    {key:'見る / 食べる',value:'==ご覧[らん]になる== · ==召[め]し上[あ]がる==',isJa:true},
    {key:'知っている',value:'==ご存[ぞん]じです== (tidak perlu ご存[ぞん]じしています!)',isJa:true},
   ],
   exceptionTitle:'Luruh bunyi r pada ます & JANGAN untuk 私!',
   exceptionBody:'Selalu `いらっしゃいます · おっしゃいます · なさいます · くださいます` (bukan `〜ります`!), dan hanya untuk orang lain yang dihormati!',
   reminder:{ja:'先生[せんせい]は今[いま]、研究室[けんきゅうしつ]に==いらっしゃいます==。',translation:'Guru sekarang berada di ruang kerjanya.'},
   relatedTitle:'Keluarga verba Keigo',
   related:[
    {ja:'お〜になる',meaning:'pola hormat umum (G128)'},
    {ja:'Verba rendah hati khusus',meaning:'参[まい]る · 伺[うかが]う · 申[もう]す (G132)'},
    {ja:'Ungkapan sopan resmi',meaning:'ございます · おります (G133)'},
   ],
  },
  practiceLead:'Gunakan verba hormat khusus (dengan bentuk ます luruh r: 〜います) untuk tindakan guru, atasan, atau tamu, dan bedakan tiga arti いらっしゃる lewat partikel tempat.',
 },

 G131:{
  id:'G131',
  strandLabel:'Interaksi & Kesopanan · Merendahkan Aksi Sendiri (お／ご〜する)',
  meaning:{
   heading:'Merendahkan tindakan sendiri ketika ditujukan kepada pihak yang dihormati.',
   lead:'Sekarang kita balik kameranya ke **謙譲語[けんじょうご] (bahasa rendah hati)**! Ketika kamu membawakan tas tamu, mengantar pengunjung ke ruang rapat, atau mengirim email ke klien, bungkus aksimu dengan ==お + Vます-stem + する== (`お荷物[にもつ]を==お持[も]ちします==`) atau ==ご + 漢語[かんご] + する== (`会議室[かいぎしつ]へ==ご案内[あんない]します==`)! Dengan merendahkan posisi aksimu ↓, kamu secara halus **meninggikan pihak penerima layanan ↑**!',
   visual:{
    mode:'perspective',
    actorRole:'Pembicara / Staf kita ↓ (rendah hati)',
    actorJa:'私[わたし]が',
    actorSub:'Merendahkan tindakan sendiri (謙譲語[けんじょうご])',
    actionJa:'お荷物[にもつ]を==お持[も]ちします==',
    actionLabel:'お + Vます-stem + する (ditujukan ke pihak dihormati)',
    targetRole:'Penerima layanan ↑ (tamu / guru / klien)',
    targetJa:'お客様[きゃくさま]・先生[せんせい]',
    targetSub:'Dihormati secara tidak langsung lewat layanan kita',
   },
   breakdownTitle:'Bedah rumus · お + Vます-stem + する ／ ご + 漢語 + する',
   tokens:[
    {ja:'==お== / ==ご==',role:'お (verba asli) · ご (漢語[かんご])',literal:'(rendah hati)',focus:true},
    {ja:'持[も]ち · 案内[あんない]',role:'Akar ます (bukan kamus!) · 漢語[かんご]',literal:'membawa · memandu'},
    {ja:'==します==（いたします）',role:'Tindakan pembicara sendiri ↓',literal:'saya lakukan',focus:true},
   ],
   contextSignals:['お持[も]ちします (biar saya bawakan)','お届[とど]けします (akan saya antar)','ご案内[あんない]します (akan saya pandu)','ご連絡[れんらく]します (akan saya hubungi)'],
  },
  formation:{
   heading:'Apit akar bentuk ます dengan お～する, atau nomina 漢語[かんご] dengan ご～する.',
   lead:'Sama persis pembagian `お` dan `ご` seperti G129: **(1) Verba asli:** ambil akar ます (BUKAN kamus!) lalu apit dengan ==お〜します== (`届[とど]けます → ==お届[とど]けします==`, `手伝[てつだ]います → ==お手伝[てつだ]いします==`, `呼[よ]びます → ==お呼[よ]びします==`); **(2) Nomina serapan kanji (`漢語[かんご]`):** ==ご〜します== (`案内[あんない]する → ==ご案内[あんない]します==`, `説明[せつめい]する → ==ご説明[せつめい]します==`, `連絡[れんらく]する → ==ご連絡[れんらく]します==`)! Untuk lebih resmi lagi, ganti `します` menjadi ==いたします== (`ご案内[あんない]いたします`)!',
   chainTitle:'Vます → buang ます → お + stem + します（漢語 → ご + N + します / いたします）',
   chainKind:'transform',
   steps:[
    {form:'持[も]ちます · 届[とど]けます · 案内[あんない]します',label:'Tindakan SAYA kepada tamu/atasan'},
    {form:'持[も]ち · 届[とど]け · 案内[あんない]',label:'Akar ます / nomina 漢語[かんご]'},
    {form:'==お持[も]ちします · お届[とど]けします · ご案内[あんない]します==',label:'Rendah hati (謙譲語[けんじょうご])!',focus:true},
   ],
   tables:[
    {
     heading:'Frasa layanan & email wajib memakai お／ご〜する',
     headers:['Jenis','Contoh kalimat','Makna'],
     rows:[
      {
       cells:['==お== + Vます-stem + する','重[おも]そうですね。私[わたし]が==お持[も]ちします==。','Kelihatannya berat ya. Biar saya yang membawakannya.'],
       jaCols:[1],
       badge:{text:'Verba asli (お)',tone:'mint'},
      },
      {
       cells:['==ご== + 漢語[かんご] + する','ただいま会議室[かいぎしつ]へ==ご案内[あんない]します==。','Sekarang saya akan memandu Anda ke ruang rapat.'],
       jaCols:[1],
       badge:{text:'漢語[かんご] (ご)',tone:'sky'},
      },
      {
       cells:['Lebih resmi (+ ==いたします==)','詳細[しょうさい]は明日[あした]メールで==ご連絡[れんらく]いたします==。','Detailnya akan saya hubungi lewat email besok (sangat sopan).'],
       jaCols:[1],
       badge:{text:'〜いたします',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Syarat wajib: HARUS ada penerima yang dihormati!** Kamu bisa bilang `お客様[きゃくさま]を駅[えき]まで==お送[おく]りします==` (ada tamu sebagai penerima), tetapi **TIDAK boleh** memakainya untuk kegiatan pribadi tanpa penerima (`今朝[けさ]七時[しちじ]にお起[お]きしました` × — siapa yang dihormati dari bangun tidurmu?!)!',
   qa:[
    {speaker:'A',ja:'すみません、新[あたら]しいカタログはどこにありますか。',translation:'Permisi, katalog yang baru ada di mana ya?'},
    {speaker:'B',ja:'ただいまこちらへ==お持[も]ちします==ので、少々[しょうしょう]お待[ま]ちください。',translation:'Akan segera saya bawakan ke sini, silakan menunggu sebentar.'},
   ],
  },
  examples:{
   heading:'Sangat dihargai saat menawarkan bantuan kepada guru/tamu, melayani pelanggan, dan menulis email bisnis Jepang.',
   lead:'Tips cepat anti-tertukar dengan G128 (`お〜になる`): akhiran **する / します** selalu berarti **SAYA yang melakukan** (`お送[おく]りします` = saya kirimkan ke Anda), sedangkan **になる** berarti **ANDA yang melakukan**!',
   sentence:{
    label:'Kalimat · Menawarkan bantuan kepada guru/tamu',
    ja:'資料[しりょう]がたくさんありますね。教室[きょうしつ]まで==お運[はこ]びします==。',
    translation:'Dokumennya banyak sekali ya. Biar saya bantu membawanya sampai ruang kelas.',
    note:'運[はこ]びます → お + 運[はこ]び + します (aksi pembicara yang ditujukan kepada guru).',
   },
   dialogue:{
    label:'Percakapan · Resepsionis mengantar tamu perusahaan',
    turns:[
     {speaker:'A',ja:'お待[ま]たせいたしました。応接室[おうせつしつ]へ==ご案内[あんない]いたします==。',translation:'Maaf telah membuat Anda menunggu. Mari saya antar ke ruang tamu.'},
     {speaker:'B',ja:'ありがとうございます。よろしくお願[ねが]いします。',translation:'Terima kasih. Mohon bantuannya.'},
    ],
    note:'ご案内[あんない]いたします menaikkan kesopanan ご案内[あんない]します ke level kantor/hotel resmi.',
   },
   reading:{
    label:'Bacaan singkat · Pesan balasan staf toko online kepada pelanggan',
    ja:'このたびはご注文[ちゅうもん]いただき、ありがとうございます。ご注文[ちゅうもん]の商品[しょうひん]は、明日[あした]の午前中[ごぜんちゅう]にお宅[たく]へ==お届[とど]けします==。発送[はっそう]が終[お]わりましたら、改[あらた]めてメールで==ご連絡[れんらく]いたします==。今後[こんご]ともよろしくお願[ねが]いいたします。',
    translation:'Terima kasih atas pesanan Anda kali ini. Produk pesanan Anda akan kami antarkan ke rumah Anda besok pagi. Setelah pengiriman selesai, kami akan menghubungi Anda kembali melalui email. Terima kasih atas kepercayaan Anda seterusnya.',
    note:'お届[とど]けします (verba asli) dan ご連絡[れんらく]いたします (漢語[かんご]) adalah standar emas layanan pelanggan Jepang.',
   },
   comparison:{
    heading:'Perbandingan · お／ご〜する (G131 · Diri sendiri ↓) vs お／ご〜になる (G128 · Orang lain ↑)',
    columns:[
     {label:'お／ご〜する (謙譲語[けんじょうご] · G131)',tone:'mint'},
     {label:'お／ご〜になる (尊敬語[そんけいご] · G128)',tone:'sky'},
    ],
    rows:[
     {aspect:'Pelaku',cells:['**Saya / Pihak kita ↓**','**Tamu / Guru / Atasan ↑**']},
     {aspect:'Syarat khusus',cells:['Aksi **harus mengarah ke pihak dihormati**','Hanya untuk orang lain (bukan 1-mora/する/来[く]る)']},
     {aspect:'Contoh 送[おく]る',ja:true,cells:['私[わたし]がメールを==お送[おく]りします==。','先生[せんせい]がメールを==お送[おく]りになりました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Setelah お wajib akar ます (お届けします), BUKAN bentuk kamus (お届けるします)!',
     wrong:'明日[あした]までに資料[しりょう]をお届[とど]けるします。',
     right:'明日[あした]までに資料[しりょう]を==お届[とど]けします==。',
     reason:'`届[とど]ける` akar bentuk ます-nya adalah **届[とど]け**—selalu pakai **お届[とど]けします**, jangan pernah menyisakan `る`!',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai お〜する untuk tindakan pribadi yang tidak melibatkan penerima!',
     wrong:'きのうの夜[よる]、早[はや]くお帰[かえ]りしました。',
     right:'きのうの夜[よる]、早[はや]く==帰[かえ]りました==。',
     reason:'Pulang ke rumah sendiri tidak ditujukan untuk melayani siapa pun—memakai `お帰[かえ]りしました` justru keliru! Cukup `帰[かえ]りました` (atau `失礼[しつれい]しました` saat pamit).',
    },
   ],
  },
  writing:{
   heading:'Tulis 1–2 kalimat menawarkan bantuan atau layanan kepada tamu, guru, atau klien memakai お＋Vます-stem＋します atau ご＋漢語[かんご]＋します!',
   prompt:'Tulis 1–2 kalimat—pastikan tindakanmu ditujukan kepada orang yang dihormati!',
   starter:'（objek / tempat）を==お==（Vます-stem）==します==。／==ご==（漢語[かんご]）==します==。',
   aids:[
    {ja:'お持[も]ちします',meaning:'biar saya bawakan'},
    {ja:'お届[とど]けします',meaning:'akan saya antarkan'},
    {ja:'お手伝[てつだ]いします',meaning:'biar saya bantu'},
    {ja:'ご案内[あんない]します',meaning:'akan saya pandu'},
    {ja:'ご連絡[れんらく]します',meaning:'akan saya hubungi'},
   ],
   placeholder:'Tulis kalimat rendah hati お／ご〜する di sini…',
   rubric:[
    'Memakai akar ます setelah お dan ご (tanpa する ganda) untuk 漢語[かんご] sebelum します / いたします.',
    'Tindakan pembicara jelas ditujukan kepada penerima yang dihormati.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba asli',value:'==お== + Vます-stem + ==する / します== (`お持[も]ちします`)',isJa:true},
    {key:'漢語',value:'==ご== + 漢語[かんご] + ==する / します== (`ご案内[あんない]します`)',isJa:true},
    {key:'Lebih resmi',value:'Ganti します → ==いたします== (`ご連絡[れんらく]いたします`)',isJa:true},
    {key:'Syarat wajib',value:'Aksi **SAYA** yang diarahkan ke **penerima dihormati**!'},
   ],
   exceptionTitle:'Harus ada penerima & cek お vs ご!',
   exceptionBody:'Jangan dipakai untuk kegiatan pribadi (`お起[お]きしました` ×)! Pakai `お` untuk verba asli (`お送[おく]りします`) dan `ご` untuk 漢語[かんご] (`ご説明[せつめい]します`).',
   reminder:{ja:'会場[かいじょう]まで私[わたし]が==ご案内[あんない]します==。',translation:'Saya akan memandu Anda sampai ke tempat acara.'},
   relatedTitle:'Keluarga rendah hati (謙譲語[けんじょうご])',
   related:[
    {ja:'Verba rendah hati khusus',meaning:'参[まい]る · 伺[うかが]う · 拝見[はいけん]する (G132)'},
    {ja:'お〜になる',meaning:'hormat untuk orang lain (G128)'},
    {ja:'〜させていただく',meaning:'rendah hati atas izin (G125)'},
   ],
  },
  practiceLead:'Gunakan お＋Vます-stem＋する (verba asli) atau ご＋漢語[かんご]＋する untuk merendahkan tindakanmu sendiri yang ditujukan kepada orang yang dihormati.',
 },

 G132:{
  id:'G132',
  strandLabel:'Interaksi & Kesopanan · Verba Rendah Hati Khusus (参る・伺う・申す)',
  meaning:{
   heading:'Merendahkan tindakan sendiri dengan kata kerja rendah hati khusus.',
   lead:'Pasangan cermin langsung dari G130! Saat **KAMU** (bukan tamu!) yang pergi, berkunjung, bertanya, menyebut nama, membaca dokumen milik atasan, atau menerima sesuatu, ganti verba sehari-hari dengan 6 verba rendah hati khusus (謙譲語[けんじょうご]): ==参[まい]る==, ==伺[うかが]う==, ==申[もう]す==, ==拝見[はいけん]する==, ==いたす==, dan ==いただく==!',
   visual:{
    mode:'perspective',
    actorRole:'Diri sendiri / Pihak kita ↓',
    actorJa:'私[わたし]は（こちらから）',
    actorSub:'HANYA untuk tindakan sendiri / pihak perusahaan sendiri!',
    actionJa:'明日[あした]==伺[うかが]います== · ==拝見[はいけん]しました==',
    actionLabel:'Verba rendah hati khusus (謙譲語[けんじょうご] ↓)',
    targetRole:'Pihak yang dihormati ↑',
    targetJa:'先生[せんせい]・お客様[きゃくさま]・御社[おんしゃ]',
    targetSub:'Tujuan kunjungan, pertanyaan, atau pemilik dokumen',
   },
   breakdownTitle:'6 Verba Rendah Hati Khusus Wajib Hafal (HANYA untuk diri sendiri ↓)',
   tokens:[
    {ja:'==参[まい]る== · ==伺[うかが]う==',role:'行[い]く / 来[く]る · 訪[たず]ねる / 聞[き]く',literal:'pergi/datang · berkunjung/bertanya',focus:true},
    {ja:'==申[もう]す== · ==拝見[はいけん]する==',role:'言[い]う · 見[み]る',literal:'bernama/berkata · melihat/membaca',focus:true},
    {ja:'==いたす== · ==いただく==',role:'する · もらう / 食[た]べる / 飲[の]む',literal:'melakukan · menerima/menyantap',focus:true},
   ],
   contextSignals:['〜と申[もう]します (nama saya…)','明日[あした]伺[うかが]います (berkunjung)','拝見[はいけん]しました (sudah saya baca/lihat)','いたします (melakukan) · いただきます'],
  },
  formation:{
   heading:'Ganti kata kerja sehari-hari dengan padanan rendah hatinya seperti 参[まい]る dan 伺[うかが]う.',
   lead:'Perhatikan perbedaan dua verba “pergi” yang sering ditanyakan di JLPT N4: ==参[まい]ります== adalah bentuk rendah hati umum untuk **pergi/datang ke mana saja** (`今[いま]すぐ参[まい]ります`, `東京[とうきょう]から参[まい]りました`), sedangkan ==伺[うかが]います== khusus dipakai ketika **berkunjung ke tempat orang yang dihormati** (`明日[あした]、御社[おんしゃ]に伺[うかが]います`) ATAU **bertanya / mendengar dari orang yang dihormati** (`少[すこ]し伺[うかが]いたいことがあります`)!',
   chainTitle:'Verba sehari-hari (tindakan SAYA ↓) → Ganti langsung ke verba rendah hati khusus',
   chainKind:'transform',
   steps:[
    {form:'行[い]く/来[く]る · 聞[き]く/訪[たず]ねる · 言[い]う',label:'Tindakan sendiri (biasa)'},
    {form:'見[み]る · する · もらう/食[た]べる',label:'Tindakan sendiri (biasa)'},
    {form:'==参[まい]る · 伺[うかが]う · 申[もう]す · 拝見[はいけん]する · いたす · いただく==',label:'Verba rendah hati khusus (謙譲語[けんじょうご])',focus:true},
   ],
   tables:[
    {
     heading:'6 Pasangan Verba Rendah Hati Khusus Wajib Hafal di JLPT N4',
     headers:['Verba biasa','Rendah hati (謙譲語[けんじょうご])','Contoh kalimat'],
     rows:[
      {
       cells:['行[い]く / 来[く]る','==参[まい]る==（参[まい]ります）','はじめまして。大阪[おおさか]から==参[まい]りました==。'],
       jaCols:[0,1,2],
       badge:{text:'Pergi/Datang',tone:'mint'},
      },
      {
       cells:['訪[たず]ねる / 聞[き]く','==伺[うかが]う==（伺[うかが]います）','明日[あした]十時[じゅうじ]に御社[おんしゃ]へ==伺[うかが]います==。'],
       jaCols:[0,1,2],
       badge:{text:'Berkunjung/Tanya',tone:'sky'},
      },
      {
       cells:['言[い]う','==申[もう]す==（申[もう]します）','私[わたし]、田中[たなか]と==申[もう]します==。'],
       jaCols:[0,1,2],
       badge:{text:'Perkenalan!',tone:'mint'},
      },
      {
       cells:['見[み]る','==拝見[はいけん]する==（拝見[はいけん]します）','いただいた資料[しりょう]を==拝見[はいけん]しました==。'],
       jaCols:[0,1,2],
       badge:{text:'Bukan お見[み]する!',tone:'sand'},
      },
      {
       cells:['する','==いたす==（いたします）','すぐ準備[じゅんび]==いたします==。'],
       jaCols:[0,1,2],
      },
      {
       cells:['もらう / 食[た]べる / 飲[の]む','==いただく==（いただきます）','おいしく==いただきました==。'],
       jaCols:[0,1,2],
      },
     ],
    },
   ],
   constraintNote:'**Arah hormat TIDAK BOLEH TERBALIK!** Memakai `参[まい]る`, `申[もう]す`, atau `拝見[はいけん]する` untuk tindakan **guru, atasan, atau tamu** (`先生[せんせい]が申[もう]しました` ×) adalah kesalahan besar karena malah merendahkan mereka! Untuk mereka, gunakan verba hormat khusus di G130 (`先生[せんせい]が==おっしゃいました==`)! Dan jangan membuat `お見[み]する`—pakai **拝見[はいけん]する**!',
   qa:[
    {speaker:'A',ja:'はじめまして。山田[やまだ]と==申[もう]します==。京都[きょうと]から==参[まい]りました==。',translation:'Perkenalkan, nama saya Yamada. Saya datang dari Kyoto.'},
    {speaker:'B',ja:'遠[とお]くからありがとうございます。お送[おく]りいただいたメール、先[さき]ほど==拝見[はいけん]いたしました==。',translation:'Terima kasih sudah datang dari jauh. Email yang Anda kirimkan barusan sudah saya baca.'},
   ],
  },
  examples:{
   heading:'Kunci perkenalan diri wawancara kerja, kunjungan bisnis, telepon kantor, dan membalas email dengan elegan.',
   lead:'Perhatikan: saat mengonfirmasi sesuatu dengan sopan di awal pertanyaan, frasa **少[すこ]し**==伺[うかが]いたい==**のですが…** (“Ada sedikit hal yang ingin saya tanyakan…”) terdengar sangat santun dan terdidik!',
   sentence:{
    label:'Kalimat · Mengabari sudah membaca email atau dokumen klien',
    ja:'先[さき]ほどお送[おく]りいただいた資料[しりょう]を、さっそく==拝見[はいけん]しました==。',
    translation:'Dokumen yang baru saja Anda kirimkan sudah segera saya baca.',
    note:'見[み]る / 読[よ]む untuk milik orang dihormati → 拝見[はいけん]しました (bukan お見[み]しました!).',
   },
   dialogue:{
    label:'Percakapan · Menjadwalkan kunjungan ke kantor klien lewat telepon',
    turns:[
     {speaker:'A',ja:'明日[あした]の午後[ごご]二時[にじ]に、そちらへ==伺[うかが]っても==よろしいでしょうか。',translation:'Apakah tidak apa-apa jika besok pukul dua siang saya berkunjung ke kantor Anda?'},
     {speaker:'B',ja:'はい、お待[ま]ちしております。気[き]をつけてお越[こ]しください。',translation:'Baik, kami tunggu kedatangan Anda. Hati-hati di jalan.'},
    ],
    note:'伺[うかが]う (berkunjung ke tempat klien) berpadu manis dengan お待[ま]ちしております (kami menunggu).',
   },
   reading:{
    label:'Bacaan singkat · Contoh email resmi menjawab undangan wawancara',
    ja:'人事部[じんじぶ]の佐藤[さとう]様[さま]。いつもお世話[せわ]になっております。鈴木[すずき]と==申[もう]します==。面接[めんせつ]のご連絡[れんらく]を==いただき==、ありがとうございます。ご指定[してい]の日時[にちじ]に、必[かなら]ず御社[おんしゃ]へ==伺[うかが]います==。当日[とうじつ]はよろしくお願[ねが]い==いたします==。',
    translation:'Yth. Bapak/Ibu Sato dari Bagian HRD. Terima kasih atas bantuannya selama ini. Nama saya Suzuki. Terima kasih banyak telah menerima kabar mengenai jadwal wawancara. Pada hari dan jam yang ditentukan, saya pasti akan berkunjung ke perusahaan Anda. Mohon bimbingannya pada hari tersebut.',
    note:'申[もう]します, いただき, 伺[うかが]います, dan いたします membentuk email bisnis Jepang yang 100% autentik!',
   },
   comparison:{
    heading:'Perbandingan · 参[まい]る (Pergi/Datang umum) vs 伺[うかが]う (Berkunjung/Bertanya ke pihak dihormati)',
    columns:[
     {label:'参[まい]る (Umum)',tone:'mint'},
     {label:'伺[うかが]う (Ke pihak dihormati)',tone:'sky'},
    ],
    rows:[
     {aspect:'Fungsi',cells:['Pergi / datang rendah hati **ke mana saja** (termasuk pengumuman kereta!)','**Berkunjung ke rumah/kantor** orang dihormati, atau **bertanya/mendengar** darinya']},
     {aspect:'Contoh',ja:true,cells:['大阪[おおさか]から==参[まい]りました==。','先生[せんせい]のお宅[たく]へ==伺[うかが]います==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'JANGAN pernah memakai 申す・参る・拝見する untuk tindakan guru atau tamu!',
     wrong:'先生[せんせい]は来週[らいしゅう]アメリカへ参[まい]ります。',
     right:'先生[せんせい]は来週[らいしゅう]アメリカへ==いらっしゃいます==。',
     reason:'`参[まい]る` merendahkan pelakunya—kalau dipakai untuk guru, artinya malah tidak sopan! Untuk tindakan guru/tamu, wajib pakai verba hormat **いらっしゃいます** (G130)!',
    },
    {
     kind:'boundary',
     badge:'Jangan membuat お見する—gunakan verba rendah hati khusus 拝見する!',
     wrong:'先生[せんせい]の新[あたら]しい本[ほん]をお見[み]しました。',
     right:'先生[せんせい]の新[あたら]しい本[ほん]を==拝見[はいけん]しました==。',
     reason:'Karena `見[み]る` punya verba rendah hati khusus, gunakan **拝見[はいけん]しました** (bukan `お見[み]しました`, yang keliru secara tata bahasa)!',
    },
   ],
  },
  writing:{
   heading:'Tulis 2 kalimat perkenalan diri atau pesan kunjungan kerja/kampus memakai verba rendah hati khusus (申[もう]します / 参[まい]りました / 伺[うかが]います / 拝見[はいけん]しました)!',
   prompt:'Tulis 1–2 kalimat—pastikan HANYA untuk tindakan dirimu sendiri (bukan guru/tamu)!',
   starter:'（nama）と==申[もう]します==。（detail）==伺[うかが]います / 拝見[はいけん]しました==。',
   aids:[
    {ja:'〜と申[もう]します',meaning:'nama saya…'},
    {ja:'〜から参[まい]りました',meaning:'saya datang dari…'},
    {ja:'明日[あした]伺[うかが]います',meaning:'besok saya berkunjung'},
    {ja:'拝見[はいけん]しました',meaning:'sudah saya lihat/baca'},
    {ja:'よろしくお願[ねが]いいたします',meaning:'mohon kerja samanya'},
   ],
   placeholder:'Tulis kalimat verba rendah hati khusus di sini…',
   rubric:[
    'Memilih verba rendah hati khusus yang tepat (参[まい]る vs 伺[うかが]う, 拝見[はいけん]する, 申[もう]す, いたす, いただく).',
    'Hanya dipakai untuk tindakan pembicara sendiri atau pihaknya sendiri.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'行く/来る',value:'==参[まい]る== (umum) · ==伺[うかが]う== (berkunjung ke pihak dihormati)',isJa:true},
    {key:'聞く / 言う',value:'==伺[うかが]う== (tanya/dengar) · ==申[もう]す== (bernama/berkata)',isJa:true},
    {key:'見る / する',value:'==拝見[はいけん]する== (bukan お見[み]する!) · ==いたす==',isJa:true},
    {key:'もらう/食べる',value:'==いただく== (`いただきました`)',isJa:true},
   ],
   exceptionTitle:'Arah hormat jangan sampai terbalik!',
   exceptionBody:'Verba ini HANYA untuk **dirimu sendiri / perusahaanmu ↓**. Untuk tindakan guru, atasan, atau tamu, pakai **いらっしゃいます · おっしゃいます · ご覧[らん]になる** (G130)!',
   reminder:{ja:'はじめまして、田中[たなか]と==申[もう]します==。明日[あした]十時[じゅうじ]に==伺[うかが]います==。',translation:'Perkenalkan, nama saya Tanaka. Besok pukul sepuluh saya akan berkunjung.'},
   relatedTitle:'Keluarga verba Keigo',
   related:[
    {ja:'Verba hormat khusus',meaning:'いらっしゃる · おっしゃる (G130)'},
    {ja:'お／ご〜する',meaning:'pola rendah hati umum (G131)'},
    {ja:'Ungkapan sopan resmi',meaning:'ございます · でございます · おります (G133)'},
   ],
  },
  practiceLead:'Gunakan 参[まい]る, 伺[うかが]う, 申[もう]す, 拝見[はいけん]する, いたす, dan いただく khusus untuk merendahkan tindakanmu sendiri, dan jangan pernah memakainya untuk tindakan pihak yang dihormati.',
 },

 G133:{
  id:'G133',
  strandLabel:'Interaksi & Kesopanan · Ungkapan Sopan Resmi (ございます・おります)',
  meaning:{
   heading:'Menaikkan ungkapan sopan harian ke ragam resmi untuk layanan dan kantor.',
   lead:'Saat menelepon kantor, masuk hotel, atau menerima layanan di toko Jepang, kamu langsung mendengar bahasa super rapi: `あります` naik menjadi ==ございます==, `〜です` menjadi ==〜でございます==, `います` (untuk pihak sendiri) menjadi ==おります==, dan `いいですか` menjadi ==よろしいでしょうか==! Menguasai 5 bentuk inti ini bikin percakapan resmimu langsung terdengar luwes dan terpercaya!',
   beforeAfter:{
    beforeLabel:'Bahasa sopan harian (です / あります / います)',
    beforeText:'お問[と]い合[あ]わせの部屋[へや]は二階[にかい]にあります。',
    beforeIsJapanese:true,
    beforeSub:'Ruangan yang Anda tanyakan ada di lantai dua.',
    afterLabel:'Bahasa sopan resmi standar resepsi & bisnis (ございます)',
    afterJa:'お問[と]い合[あ]わせの部屋[へや]は二階[にかい]に==ございます==。',
    afterSub:'Ruangan yang Anda tanyakan berada di lantai dua (sopan resmi).',
   },
   breakdownTitle:'Peta 5 peningkatan sopan resmi (丁重語・丁寧語)',
   tokens:[
    {ja:'ある → ==ございます== · です → ==でございます==',role:'Keberadaan benda · Identifikasi',literal:'ada · adalah',focus:true},
    {ja:'いる（pihak sendiri） → ==おります==',role:'Keberadaan diri / staf kita ↓',literal:'berada / sedang…',focus:true},
    {ja:'いいですか → ==よろしいでしょうか==',role:'Konfirmasi super halus',literal:'apakah berkenan?',focus:true},
   ],
   contextSignals:['Nがございます (ada N)','Nでございます (adalah N)','おります (HANYA pihak sendiri!)','よろしいでしょうか (apakah berkenan?)'],
  },
  formation:{
   heading:'Ganti ある, です, いる, dan いいですか dengan ございます, でございます, おります, dan よろしいでしょうか.',
   lead:'Di permukaan kelihatannya mirip, tapi perannya tajam: **(1) **==Nがございます== = “**ada** N” (padanan `あります` untuk benda, ruang, waktu, pertanyaan); **(2) **==Nでございます== = “**adalah** N” (padanan `です` untuk memperkenalkan diri, perusahaan, atau barang); **(3) **==おります== = padanan rendah hati dari `います` **khusus untuk dirimu sendiri atau pihak perusahaanmu** (juga dipakai untuk `〜ております` = sedang melakukan!).',
   chainTitle:'ある → ございます · です → でございます · いる（sendiri）→ おります · いいですか → よろしいでしょうか',
   chainKind:'transform',
   steps:[
    {form:'あります · です · います（sendiri）',label:'Sopan sehari-hari'},
    {form:'します · いいですか',label:'Sopan sehari-hari'},
    {form:'==ございます · でございます · おります · いたします · よろしいでしょうか==',label:'Sopan resmi (resepsi / hotel / kantor)!',focus:true},
   ],
   tables:[
    {
     heading:'Tabel 5 ungkapan sopan resmi wajib hafal di JLPT N4',
     headers:['Harian → Resmi','Peran tegas','Contoh kalimat'],
     rows:[
      {
       cells:['ある → ==ございます==','Keberadaan benda / hal abstrak','お手洗[てあら]いは突[つ]き当[あ]たりに==ございます==。'],
       jaCols:[0,2],
       badge:{text:'Ada (ある)',tone:'mint'},
      },
      {
       cells:['です → ==でございます==','Identifikasi / memperkenalkan','はい、さくらホテル==でございます==。'],
       jaCols:[0,2],
       badge:{text:'Adalah (です)',tone:'sky'},
      },
      {
       cells:['いる → ==おります==','Keberadaan **pihak sendiri** (`〜ております`)','田中[たなか]はただいま席[せき]を外[はず]して==おります==。'],
       jaCols:[0,2],
       badge:{text:'Hanya pihak kita!',tone:'sand'},
      },
      {
       cells:['する → ==いたします==','Tindakan sendiri secara resmi','こちらで準備[じゅんび]==いたします==。'],
       jaCols:[0,2],
       badge:{text:'Aksi kita',tone:'mint'},
      },
      {
       cells:['いいですか → ==よろしいでしょうか==','Konfirmasi / izin sangat halus','お会計[かいけい]はご一緒[いっしょ]で==よろしいでしょうか==。'],
       jaCols:[0,2],
       badge:{text:'Konfirmasi halus',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Jebakan #1 di telepon & resepsi (`おります` vs `いらっしゃいます`):** **おります** HANYA untuk **dirimu sendiri atau staf sekantormu (`ウチ`)** saat bicara ke orang luar! Untuk menanyakan keberadaan **tamu, klien, atau atasan di pihak luar**, WAJIB memakai **いらっしゃいますか** (`佐藤[さとう]様[さま]はいらっしゃいますか` ✓, BUKAN `おりますか` ×)!',
   qa:[
    {speaker:'A',ja:'お電話[でんわ]ありがとうございます。青空[あおぞら]旅行[りょこう]==でございます==。',translation:'Terima kasih telah menelepon. Ini Aozora Travel.'},
    {speaker:'B',ja:'お世話[せわ]になって==おります==。予約[よやく]の件[けん]で少[すこ]し確認[かくにん]したいことが==ございます==。',translation:'Terima kasih atas bantuannya selama ini. Ada sedikit hal yang ingin saya konfirmasi soal reservasi.'},
   ],
  },
  examples:{
   heading:'Kunci memahami pengumuman toko, hotel, penerbangan, resepsionis, dan percakapan telepon bisnis Jepang.',
   lead:'Hafalkan kalimat emas yang paling sering kamu dengar di kasir Jepang: **ポイントカードはお持[も]ちでしょうか** / **レジ袋[ぶくろ]はご利用[りよう]でしょうか** / **以上[いじょう]で**==よろしいでしょうか== (“Apakah ini saja sudah cukup?”)!',
   sentence:{
    label:'Kalimat · Menanyakan pertanyaan tambahan di akhir presentasi',
    ja:'ここまでで、何[なに]かご質問[しつもん]は==ございます==か。',
    translation:'Sampai di sini, apakah ada pertanyaan?',
    note:'質問[しつもん]がありますか → ご質問[しつもん]はございますか (sopan resmi untuk hal abstrak).',
   },
   dialogue:{
    label:'Percakapan · Menerima pesanan di restoran atau kafe berkelas',
    turns:[
     {speaker:'A',ja:'ご注文[ちゅうもん]はホットコーヒーお一[ひと]つで==よろしいでしょうか==。',translation:'Apakah pesanan Anda satu kopi panas saja sudah sesuai?'},
     {speaker:'B',ja:'はい、それでお願[ねが]いします。あと、お手洗[てあら]いはどちらに==ございます==か。',translation:'Ya, itu saja. Lalu, toilet ada di sebelah mana ya?'},
    ],
    note:'よろしいでしょうか (konfirmasi pesanan) dan どちらにございますか (menanyakan lokasi dengan sopan).',
   },
   reading:{
    label:'Bacaan singkat · Pesan staf meja informasi di department store',
    ja:'いらっしゃいませ。こちらが三階[さんがい]の案内[あんない]カウンター==でございます==。お探[さが]しの時計[とけい]売[う]り場[ば]は、エスカレーターを上[あ]がって右手[みぎて]に==ございます==。担当[たんとう]のスタッフも売[う]り場[ば]に==おります==ので、どうぞお気軽[きがる]にお尋[たず]ねください。他[ほか]に何[なに]かご用件[ようけん]は==ございます==か。',
    translation:'Selamat datang. Ini adalah meja informasi lantai tiga. Bagian jam tangan yang Anda cari berada di sebelah kanan setelah naik eskalator. Staf penanggung jawab kami juga berada di bagian tersebut, jadi silakan bertanya dengan leluasa. Apakah ada keperluan lain yang bisa kami bantu?',
    note:'Membedakan rapi でございます (identifikasi), ございます (lokasi/keperluan), dan おります (staf pihak kami!).',
   },
   comparison:{
    heading:'Perbandingan · Nがございます vs Nでございます vs おります',
    columns:[
     {label:'Nがございます',tone:'mint'},
     {label:'Nでございます',tone:'sky'},
     {label:'おります',tone:'sand'},
    ],
    rows:[
     {aspect:'Padanan harian',cells:['**Nがあります** (ada N)','**Nです** (adalah N)','**います** (pihak sendiri berada)']},
     {aspect:'Contoh',ja:true,cells:['駐車場[ちゅうしゃじょう]が==ございます==。','こちらが入口[いりぐち]==でございます==。','私[わたし]は東京[とうきょう]に住[す]んで==おります==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'JANGAN memakai おります untuk tamu atau klien—pakailah いらっしゃいます!',
     wrong:'お客様[きゃくさま]、もう会議室[かいぎしつ]におりますか。',
     right:'お客様[きゃくさま]、もう会議室[かいぎしつ]に==いらっしゃいます==か。',
     reason:'`おります` adalah bentuk rendah hati untuk **pihak sendiri** (`私[わたし]` / staf kantor kita). Keberadaan tamu wajib memakai **いらっしゃいます**!',
    },
    {
     kind:'boundary',
     badge:'Bedakan Nがございます (“ada N”) vs Nでございます (“adalah N”)!',
     wrong:'もしもし、私[わたし]、田中[たなか]がございます。',
     right:'もしもし、私[わたし]、田中[たなか]==でございます==。',
     reason:'`田中[たなか]がございます` berarti “ada benda bernama Tanaka”! Untuk memperkenalkan nama atau identitas (`田中[たなか]です`), wajib pakai **でございます**!',
    },
   ],
  },
  writing:{
   heading:'Tulis 2 kalimat bergaya resepsionis atau telepon kantor memakai ございます, でございます, おります, atau よろしいでしょうか!',
   prompt:'Tulis 1–2 kalimat—bedakan tepat antara ございます (ada), でございます (adalah), dan おります (pihak sendiri!).',
   starter:'（nama / tempat）==でございます==。（benda）は（lokasi）に==ございます==。',
   aids:[
    {ja:'〜でございます',meaning:'adalah… (sopan resmi)'},
    {ja:'〜にございます',meaning:'berada/ada di… (benda)'},
    {ja:'お待[ま]ちしております',meaning:'kami sedang menunggu Anda'},
    {ja:'〜いたします',meaning:'akan saya lakukan'},
    {ja:'よろしいでしょうか',meaning:'apakah berkenan / sesuai?'},
   ],
   placeholder:'Tulis ungkapan sopan resmi di sini…',
   rubric:[
    'Membedakan Nがございます (keberadaan benda) dari Nでございます (identifikasi).',
    'Hanya memakai おります untuk pihak sendiri dan よろしいでしょうか untuk konfirmasi halus.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'ある → Ada',value:'Nが==ございます== (`駐車場[ちゅうしゃじょう]がございます`)',isJa:true},
    {key:'です → Adalah',value:'N==でございます== (`田中[たなか]でございます`)',isJa:true},
    {key:'いる (sendiri)',value:'==おります== · `〜ております` (JANGAN untuk tamu!)',isJa:true},
    {key:'する / いい?',value:'==いたします== · ==よろしいでしょうか==',isJa:true},
   ],
   exceptionTitle:'Cek ございます vs でございます & おります vs いらっしゃいます!',
   exceptionBody:'`ございます` = ada (`ある`), `でございます` = adalah (`です`), `おります` = staf kita (`いる`), `いらっしゃいます` = tamu (`いる`)!',
   reminder:{ja:'ご不明[ふめい]な点[てん]は==ございます==か。こちらで==よろしいでしょうか==。',translation:'Apakah ada hal yang kurang jelas? Apakah ini sudah sesuai?'},
   relatedTitle:'Keluarga Keigo & kesopanan resmi',
   related:[
    {ja:'Verba hormat khusus',meaning:'いらっしゃる · おっしゃる (G130)'},
    {ja:'Verba rendah hati khusus',meaning:'参[まい]る · 伺[うかが]う · 申[もう]す (G132)'},
    {ja:'〜ていただけませんか',meaning:'meminta bantuan sopan (G139)'},
   ],
  },
  practiceLead:'Bedakan peran tegas ございます (ada), でございます (adalah), おります (keberadaan pihak sendiri), いたします (aksi sendiri), dan よろしいでしょうか (konfirmasi halus).',
 },
};
