export default {
 G099:{
  id:'G099',
  strandLabel:'Waktu, Aspek & Perubahan · Menyiapkan Lebih Dulu (ておく)',
  meaning:{
   heading:'Melakukan sesuatu lebih dulu sebagai persiapan untuk kebutuhan mendatang.',
   lead:'Tamu bakal datang sore nanti, jadi kamu merapikan ruang tamu **dari sekarang supaya nanti siap dipakai**? Itulah jiwa dari ==V-ておく== (**ておきます**)! Kata `おく` secara harfiah berarti “meletakkan”—jadi kamu melakukan sebuah tindakan sekarang dan “meletakkan hasilnya” agar berguna untuk langkah berikutnya.',
   beforeAfter:{
    beforeLabel:'Melaporkan tindakan biasa (tanpa nuansa persiapan)',
    beforeText:'会議室[かいぎしつ]を片付[かたづ]けます。',
    beforeIsJapanese:true,
    beforeSub:'Saya merapikan ruang rapat.',
    afterLabel:'Menyoroti persiapan sebelum rapat dimulai (ておきます)',
    afterJa:'会議[かいぎ]の前[まえ]に、会議室[かいぎしつ]を==片付[かたづ]けておきます==。',
    afterSub:'Sebelum rapat, saya rapikan ruang rapatnya terlebih dulu (supaya nanti siap dipakai).',
   },
   breakdownTitle:'Bedah peran kalimat · V-て (tindakan) + おく (disiapkan untuk nanti)',
   tokens:[
    {ja:'会議[かいぎ]の前[まえ]に、',role:'Tujuan ke depan',literal:'sebelum rapat'},
    {ja:'会議室[かいぎしつ]を片付[かたづ]け==て==',role:'Tindakan persiapan (V-て)',literal:'merapikan ruang rapat'},
    {ja:'==おきます==',role:'Disiapkan lebih dulu',literal:'simpan/siapkan hasilnya',focus:true},
   ],
   contextSignals:['〜前[まえ]に〜ておく','準備[じゅんび]しておく (menyiapkan dulu)','予約[よやく]しておく (memesan dulu)','そのままにしておく (biarkan dulu)'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk て, lalu tambahkan おく.',
   lead:'Rumusnya seragam: **V-て / V-で + **==おく== (`買[か]っておく`, `読[よ]んでおく`, `調[しら]べておく`). Di percakapan santai sehari-hari, **ておく** sangat sering melebur jadi ==とく==, dan **でおく** melebur jadi ==どく== (`買[か]っとく`, `飲[の]んどく`, `やっとく`)—sangat penting dikenali untuk listening N4!',
   chainTitle:'V kamus → V-て / V-で → + おく / おきます (santai: とく / どく)',
   chainKind:'transform',
   steps:[
    {form:'予約[よやく]する · 買[か]う · 読[よ]む',label:'Verba tindakan sengaja'},
    {form:'予約[よやく]して · 買[か]って · 読[よ]んで',label:'Bentuk て / で'},
    {form:'==予約[よやく]しておく · 読[よ]んでおきます==',label:'Menyiapkan lebih dulu (santai: 予約[よやく]しとく)',focus:true},
   ],
   tables:[
    {
     heading:'Tiga pemakaian inti 〜ておく di JLPT N4',
     headers:['Fungsi','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['1. Persiapan sebelumnya','旅行[りょこう]の前[まえ]に、ホテルを==予約[よやく]しておきました==。','Sebelum berwisata, saya sudah memesan hotel lebih dulu.'],
       jaCols:[1],
       badge:{text:'Persiapan',tone:'mint'},
      },
      {
       cells:['2. Membereskan setelah dipakai','使[つか]った道具[どうぐ]は元[もと]の場所[ばしょ]に==戻[もど]しておいて==ください。','Tolong kembalikan alat yang sudah dipakai ke tempat semula (biar nanti gampang dicari).'],
       jaCols:[1],
       badge:{text:'Untuk nanti',tone:'sky'},
      },
      {
       cells:['3. Membiarkan tetap begitu dulu','窓[まど]は暑[あつ]いので、==開[あ]けておいて==ください。','Karena panas, tolong biarkan jendelanya tetap terbuka dulu.'],
       jaCols:[1],
       badge:{text:'Biarkan dulu',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Wajib verba sengaja!** Karena **〜ておく** bermakna “menyiapkan dengan tujuan”, verba yang dipakai haruslah tindakan yang bisa kamu kendalikan (`買[か]っておく`, `調[しら]べておく`), bukan kejadian alam yang tak sengaja (`雨[あめ]が降[ふ]っておく` ×). Dan ingat pasangan dekatnya: **〜ておく** menyoroti **tindakan menyiapkan**, sedangkan **〜てある** (G100) menyoroti **keadaan hasil yang sudah terlihat sekarang**!',
   qa:[
    {speaker:'A',ja:'明日[あした]のプレゼンの資料[しりょう]、もうできているんですか。',translation:'Materi presentasi besok sudah jadi?'},
    {speaker:'B',ja:'はい、朝[あさ]あわてないように、今日[きょう]のうちに==印刷[いんさつ]しておきました==。',translation:'Sudah, supaya besok pagi tidak terburu-buru, sudah saya cetak terlebih dulu hari ini.'},
   ],
  },
  examples:{
   heading:'Sangat akrab di lingkungan kerja, persiapan perjalanan, memasak, dan memberi instruksi sopan.',
   lead:'Perhatikan bentuk perintah sopan **〜ておいてください** (“tolong siapkan/lakukan dulu ya”)—sering sekali dipakai atasan, guru, atau panitia acara!',
   sentence:{
    label:'Kalimat · Persiapan menerima tamu',
    ja:'お客様[きゃくさま]が来[く]る前[まえ]に、冷[つめ]たいお茶[ちゃ]を==用意[ようい]しておきました==。',
    translation:'Sebelum tamu datang, saya sudah menyiapkan teh dingin terlebih dulu.',
    note:'用意[ようい]する → 用意[ようい]して + おきました (tindakan antisipasi sebelum tamu tiba).',
   },
   dialogue:{
    label:'Percakapan · Saling membantu sebelum kelas dimulai',
    turns:[
     {speaker:'A',ja:'次[つぎ]の授業[じゅぎょう]で使[つか]うプリント、机[つくえ]の上[うえ]に==置[お]いておきます==ね。',translation:'Lembar kerja untuk pelajaran berikutnya saya taruh dulu di atas meja ya.'},
     {speaker:'B',ja:'ありがとうございます。助[たす]かります！窓[まど]も少[すこ]し==開[あ]けておきましょう==か。',translation:'Terima kasih, sangat terbantu! Jendelanya juga kita buka dulu sedikit?'},
    ],
    note:'置[お]いておきます (taruh dulu untuk nanti) dan 開[あ]けておきましょう (ajakan menyiapkan kondisi).',
   },
   reading:{
    label:'Bacaan singkat · Kebiasaan malam sebelum hari kerja sibuk',
    ja:'明日[あした]は朝[あさ]早[はや]く出張[しゅっちょう]に出[で]かける予定[よてい]です。寝坊[ねぼう]しても大丈夫[だいじょうぶ]なように、今夜[こんや]のうちに荷物[にもつ]をかばんに==入[い]れておきました==。駅[えき]までの電車[でんしゃ]の時間[じかん]も==調[しら]べておいた==ので、安心[あんしん]して眠[ねむ]れます。',
    translation:'Besok saya dijadwalkan berangkat dinas pagi-pagi sekali. Supaya tetap aman walau kesiangan, malam ini barang-barang sudah saya masukkan dulu ke dalam tas. Jadwal kereta ke stasiun juga sudah saya cek terlebih dulu, jadi saya bisa tidur tenang.',
    note:'入[い]れておきました dan 調[しら]べておいた menunjukkan persiapan konkret demi ketenangan besok pagi.',
   },
   comparison:{
    heading:'Perbandingan · 〜ておく (G099) vs 〜てある (G100)',
    columns:[
     {label:'〜ておく (Menyiapkan dulu)',tone:'mint'},
     {label:'〜てある (Keadaan sudah siap)',tone:'sky'},
    ],
    rows:[
     {aspect:'Fokus cerita',cells:['**Tindakan pelaku** menyiapkan untuk nanti','**Keadaan benda** yang terlihat sekarang akibat persiapan itu']},
     {aspect:'Partikel objek',cells:['Memakai **を** (`いすを並[なら]べておく`)','Memakai **が / は** (`いすが並[なら]べてある`)']},
     {aspect:'Contoh',ja:true,cells:['会議[かいぎ]の前[まえ]に資料[しりょう]を==コピーしておきます==。','机[つくえ]の上[うえ]に資料[しりょう]が==コピーしてあります==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Pertahankan bunyi で pada verba bentuk で (読んでおく)!',
     wrong:'授業[じゅぎょう]の前[まえ]に、教科書[きょうかしょ]を読[よ]んておきます。',
     right:'授業[じゅぎょう]の前[まえ]に、教科書[きょうかしょ]を==読[よ]んでおきます==。',
     reason:'Bentuk sambung 読[よ]む adalah **読[よ]んで**, sehingga menjadi **読[よ]んでおきます** (bukan 読[よ]んておきます).',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai 〜ておく untuk kejadian tak sengaja!',
     wrong:'うっかり財布[さいふ]を忘[わす]れておきました。',
     right:'うっかり財布[さいふ]を==忘[わす]れてしまいました==。',
     reason:'**〜ておく** hanya untuk tindakan **sengaja/persiapan**. Kalau lupa atau salah tanpa sengaja, pakai **〜てしまいました** (G102)!',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu hal yang biasa kamu siapkan lebih dulu sebelum ujian, rapat, atau liburan memakai 〜ておきます / 〜ておきました!',
   prompt:'Tulis 1–2 kalimat memakai 〜前[まえ]に + V-ておく.',
   starter:'（acara）の前[まえ]に、（objek）を（V-て）==おきます / おきました==。',
   aids:[
    {ja:'予約[よやく]しておく',meaning:'memesan lebih dulu'},
    {ja:'調[しら]べておく',meaning:'mengecek/mencari tahu dulu'},
    {ja:'買[か]っておく',meaning:'membeli lebih dulu'},
    {ja:'片付[かたづ]けておく',meaning:'merapikan lebih dulu'},
    {ja:'読[よ]んでおく',meaning:'membaca terlebih dulu'},
   ],
   placeholder:'Tulis kebiasaan persiapanmu dengan 〜ておく di sini…',
   rubric:[
    'Mengubah verba tindakan sengaja ke bentuk て/で sebelum おく.',
    'Menunjukkan tujuan persiapan untuk kebutuhan yang akan datang (atau membiarkan suatu kondisi).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V-て / V-で + ==おく / おきます==',isJa:true},
    {key:'Persiapan',value:'〜前[まえ]に〜==ておく== (siapkan dulu)',isJa:true},
    {key:'Biarkan dulu',value:'そのままに==しておく== / 開[あ]けておく',isJa:true},
    {key:'Santai lisan',value:'ておく → ==とく== · でおく → ==どく==',isJa:true},
   ],
   exceptionTitle:'Harus tindakan sengaja!',
   exceptionBody:'Pakai **〜ておく** untuk persiapan sadar (objek memakai **を**). Untuk keadaan hasil yang terlihat sekarang, pakai **〜てある** (G100).',
   reminder:{ja:'旅行[りょこう]の前[まえ]に切符[きっぷ]を==買[か]っておきます==。',translation:'Sebelum berwisata, saya membeli tiketnya terlebih dulu.'},
   relatedTitle:'Keluarga persiapan & keadaan hasil',
   related:[
    {ja:'〜てある',meaning:'keadaan hasil yang sudah disiapkan'},
    {ja:'〜てしまう',meaning:'menuntaskan / tak sengaja'},
    {ja:'〜てみる',meaning:'mencoba melakukan'},
   ],
  },
  practiceLead:'Gunakan V-て/V-で + おく untuk tindakan persiapan demi kebutuhan mendatang atau membiarkan keadaan tetap berguna, dan kenali bentuk santainya とく/どく.',
 },

 G100:{
  id:'G100',
  strandLabel:'Waktu, Aspek & Perubahan · Keadaan Hasil Disengaja (てある)',
  meaning:{
   heading:'Melaporkan keadaan suatu benda yang sengaja disiapkan sebelumnya dan masih berlaku.',
   lead:'Kamu membuka pintu ruang rapat lalu melihat kursi-kursi sudah rapi berjejer dan minuman sudah tersusun di meja—seseorang jelas **sengaja menatanya lebih dulu**, dan hasilnya masih terlihat di depan matamu! Untuk menggambarkan keadaan hasil yang disengaja seperti ini, pakailah ==Nが / は + 他動詞[たどうし]て形[けい] + ある== (**てあります**)!',
   beforeAfter:{
    beforeLabel:'Melaporkan tindakan seseorang di masa lalu',
    beforeText:'スタッフがいすを並[なら]べました。',
    beforeIsJapanese:true,
    beforeSub:'Staf menata kursi-kursinya.',
    afterLabel:'Melaporkan keadaan hasil yang terlihat sekarang (てあります)',
    afterJa:'部屋[へや]にいすがきれいに==並[なら]べてあります==。',
    afterSub:'Di ruangan, kursi-kursi sudah tertata rapi (hasil seseorang menyiapkannya).',
   },
   breakdownTitle:'Bedah peran kalimat · Nが (benda) + V transitif-て + あります',
   tokens:[
    {ja:'部屋[へや]に',role:'Lokasi benda',literal:'di ruangan'},
    {ja:'いすが',role:'Benda yang jadi fokus (が!)',literal:'kursi-kursi'},
    {ja:'きれいに並[なら]べ==てあります==',role:'Keadaan hasil disengaja',literal:'sudah tertata rapi',focus:true},
   ],
   contextSignals:['Nが＋他動詞[たどうし]てある','書[か]いてある (tertulis)','並[なら]べてある (sudah ditata)','用意[ようい]してある (sudah disiapkan)'],
  },
  formation:{
   heading:'Tandai benda dengan が atau は, lalu sambungkan verba transitif bentuk て ke ある.',
   lead:'Ada dua ciri wajib ==〜てある== yang selalu diuji JLPT N4: **(1)** Verbanya harus **transitif (他動詞[たどうし])**—verba yang normalnya butuh objek `を` (`開[あ]ける`, `並[なら]べる`, `書[か]く`, `飾[かざ]る`, `入[い]れる`); **(2)** Partikel `を` pada benda berubah menjadi ==が== (atau ==は== jika topik sudah dikenal): `机[つくえ]を拭[ふ]く → 机[つくえ]==が==拭[ふ]いてある`!',
   chainTitle:'Nを + V transitif → Nが / は + V transitif-て + ある',
   chainKind:'transform',
   steps:[
    {form:'窓[まど]を開[あ]ける · 名前[なまえ]を書[か]く',label:'Verba transitif (他動詞[たどうし]) + を'},
    {form:'窓[まど]が + 開[あ]けて · 名前[なまえ]が + 書[か]いて',label:'Ubah を → が + bentuk て'},
    {form:'==窓[まど]が開[あ]けてある · 名前[なまえ]が書[か]いてある==',label:'Keadaan hasil yang sengaja dibuat',focus:true},
   ],
   tables:[
    {
     heading:'Pasangan wajib N4 · 〜てある (Transitif + niat) vs 〜ている (Intransitif + kondisi netral)',
     headers:['〜てある (sengaja disiapkan)','〜ている (hanya melihat kondisi)','Bedanya rasa'],
     rows:[
      {
       cells:['窓[まど]が==開[あ]けてあります==。','窓[まど]が==開[あ]いています==。','`開[あ]けてある` terasa seseorang sengaja membukanya (mis. biar segar); `開[あ]いている` netral saja (bisa lupa ditutup atau tertiup angin).'],
       jaCols:[0,1],
       badge:{text:'開ける vs 開く',tone:'mint'},
      },
      {
       cells:['電気[でんき]が==つけてあります==。','電気[でんき]が==ついています==。','`つけてある` = sengaja dinyalakan lebih dulu (mis. menyambut tamu); `ついている` = sekadar dalam keadaan menyala.'],
       jaCols:[0,1],
       badge:{text:'つける vs つく',tone:'sky'},
      },
      {
       cells:['いすが==並[なら]べてあります==。','いすが==並[なら]んでいます==。','`並[なら]べてある` = hasil penataan seseorang; `並[なら]んでいる` = deskripsi visual kursi yang berjajar.'],
       jaCols:[0,1],
       badge:{text:'並べる vs 並ぶ',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Pengecualian partikel を yang sering muncul di bacaan:** Jika kalimat tetap menyebut **persiapan yang sudah beres untuk kegiatan nanti** (`ホテルはもう==予約[よやく]してあります==`, atau `ビールを冷蔵庫[れいぞうこ]に==冷[ひ]やしてあります==`), partikel **を** sesekali dipertahankan oleh penutur asli—namun dalam soal tata bahasa standar N4 untuk menggambarkan benda di suatu tempat (`壁[かべ]にカレンダー==が==かけてあります`), pilihan paling aman dan baku adalah **が / は**!',
   qa:[
    {speaker:'A',ja:'会議室[かいぎしつ]の準備[じゅんび]、もう誰[だれ]かやってくれましたか。',translation:'Persiapan ruang rapat sudah ada yang mengerjakan?'},
    {speaker:'B',ja:'はい、さっき見[み]たら、資料[しりょう]も飲[の]み物[もの]もきれいに==並[なら]べてありました==よ。',translation:'Sudah, barusan saya cek, dokumen dan minumannya sudah tertata rapi lho.'},
   ],
  },
  examples:{
   heading:'Sangat sering muncul untuk membaca papan pengumuman, mendeskripsikan ruangan, dan mengecek kesiapan acara.',
   lead:'Salah satu frasa paling sering kamu temui di Jepang: **「〜」と**==書[か]いてあります== (“Tertulis ‘…’”)—karena tulisan di papan pasti sengaja ditulis seseorang!',
   sentence:{
    label:'Kalimat · Membaca tulisan pada papan informasi',
    ja:'入口[いりぐち]の看板[かんばん]に「土足[どそく]厳禁[げんきん]」と==書[か]いてあります==。',
    translation:'Di papan pintu masuk tertulis “Dilarang masuk dengan sepatu”.',
    note:'書[か]く (transitif) → 書[か]いて + あります melaporkan isi tulisan yang masih terpasang.',
   },
   dialogue:{
    label:'Percakapan · Mengecek isi kulkas di rumah',
    turns:[
     {speaker:'A',ja:'ただいま！あー、暑[あつ]かった！',translation:'Aku pulang! Duh, panas banget!'},
     {speaker:'B',ja:'おかえり！冷蔵庫[れいぞうこ]に麦茶[むぎちゃ]が==冷[ひ]やしてある==から、飲[の]んでね。',translation:'Selamat pulang! Di kulkas sudah ada teh jelai yang didinginkan, minum ya.'},
    ],
    note:'冷[ひ]やす (transitif: mendinginkan) → 冷[ひ]やしてある (sudah sengaja didinginkan dan siap diminum).',
   },
   reading:{
    label:'Bacaan singkat · Mengunjungi kelas sebelum acara penyambutan',
    ja:'新入生[しんにゅうせい]の歓迎会[かんげいかい]の会場[かいじょう]に入[はい]ると、準備[じゅんび]はもう終[お]わっていました。黒板[こくばん]には「ようこそ」と大[おお]きく==書[か]いてあり==、壁[かべ]にはきれいな花[はな]の写真[しゃしん]が==飾[かざ]ってありました==。テーブルの上[うえ]にお菓子[かし]も==用意[ようい]してあった==ので、すぐ始[はじ]められました。',
    translation:'Begitu masuk ke ruang pesta penyambutan siswa baru, persiapannya sudah selesai. Di papan tulis tertulis besar-besar “Selamat Datang”, dan di dinding terpasang hiasan foto-foto bunga yang indah. Di atas meja camilan pun sudah disiapkan, jadi acara bisa langsung dimulai.',
    note:'書[か]いてあり, 飾[かざ]ってありました, dan 用意[ようい]してあった semuanya menggambarkan hasil persiapan yang masih tampak.',
   },
   comparison:{
    heading:'Perbandingan · 〜てある (Transitif) vs 〜ている (Intransitif)',
    columns:[
     {label:'Nが＋他動詞[たどうし]てある',tone:'mint'},
     {label:'Nが＋自動詞[じどうし]ている',tone:'sky'},
    ],
    rows:[
     {aspect:'Jenis verba',cells:['**Verba transitif** (`開[あ]ける`, `消[け]す`, `並[なら]べる`)','**Verba intransitif** (`開[あ]く`, `消[き]える`, `並[なら]ぶ`)']},
     {aspect:'Nuansa niat',cells:['Jelas ada **orang yang sengaja** melakukannya','**Netral** — hanya melukiskan kondisi yang terlihat']},
     {aspect:'Contoh',ja:true,cells:['窓[まど]が==開[あ]けてあります==。','窓[まど]が==開[あ]いています==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai verba INTRANSITIF sebelum てある!',
     wrong:'部屋[へや]の電気[でんき]がついてあります。',
     right:'部屋[へや]の電気[でんき]が==つけてあります==。',
     reason:'`つく` adalah intransitif (dipakai dengan **ついています**). Untuk **〜てあります**, wajib pakai pasangannya yang transitif (**つける → つけてあります**)!',
    },
    {
     kind:'boundary',
     badge:'Saat mendeskripsikan benda di ruangan, gunakan が/は (bukan を)!',
     wrong:'壁[かべ]に世界[せかい]地図[ちず]を貼[は]ってあります。',
     right:'壁[かべ]に世界[せかい]地図[ちず]==が==貼[は]ってあります。',
     reason:'Di pola **〜てあります**, benda yang keadaannya sedang diamati (`世界[せかい]地図[ちず]`) ditandai dengan **が** (atau **は**), bukan を.',
    },
   ],
  },
  writing:{
   heading:'Amati sekeliling kamarmu atau ruang belajar sekarang, lalu laporkan 1–2 hal yang sudah sengaja ditata/diletakkan memakai 〜てあります!',
   prompt:'Tulis 1–2 kalimat memakai （tempat）に（benda）が + V transitif-て + あります.',
   starter:'（tempat）に（benda）が（V transitif-て）==あります==。',
   aids:[
    {ja:'書[か]いてあります',meaning:'tertulis'},
    {ja:'置[お]いてあります',meaning:'sudah diletakkan'},
    {ja:'貼[は]ってあります',meaning:'sudah ditempelkan'},
    {ja:'並[なら]べてあります',meaning:'sudah ditata rapi'},
    {ja:'用意[ようい]してあります',meaning:'sudah disiapkan'},
   ],
   placeholder:'Tulis keadaan hasil persiapan dengan 〜てあります di sini…',
   rubric:[
    'Memilih verba transitif (他動詞[たどうし]) bentuk て/で sebelum あります.',
    'Menandai benda yang diamati dengan が atau は dan melaporkan keadaan yang masih berlaku.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'Nが / は + 他動詞[たどうし]て形[けい] + ==ある / あります==',isJa:true},
    {key:'Verba wajib',value:'Transitif (`開[あ]ける` · `並[なら]べる` · `書[か]く` · `飾[かざ]る`)',isJa:true},
    {key:'Frasa wajib',value:'「〜」と==書[か]いてあります== (tertulis “…”)',isJa:true},
    {key:'Beda ている',value:'==てある== = sengaja disiapkan · ている = kondisi netral'},
   ],
   exceptionTitle:'Cek transitif vs intransitif!',
   exceptionBody:'`開[あ]いてある` × → **開[あ]けてある** ✓ (`開[あ]ける` = transitif). Kalau mau pakai intransitif `開[あ]く`, gunakan **開[あ]いている**!',
   reminder:{ja:'テーブルの上[うえ]にお茶[ちゃ]が==用意[ようい]してあります==。',translation:'Di atas meja sudah disiapkan teh.'},
   relatedTitle:'Keluarga keadaan & persiapan',
   related:[
    {ja:'〜ておく',meaning:'menyiapkan lebih dulu (fokus aksi)'},
    {ja:'〜ている',meaning:'kondisi netral (dengan intransitif)'},
    {ja:'〜まま',meaning:'dibiarkan tetap dalam keadaan semula'},
   ],
  },
  practiceLead:'Gunakan Nが/は + verba transitif bentuk て + ある untuk melaporkan keadaan hasil tindakan sengaja yang masih tampak sekarang.',
 },

 G101:{
  id:'G101',
  strandLabel:'Waktu, Aspek & Perubahan · Menuntaskan Sepenuhnya (てしまう)',
  meaning:{
   heading:'Menekankan suatu pekerjaan atau tindakan dilakukan sampai tuntas sepenuhnya.',
   lead:'Bukan sekadar “membaca buku”, melainkan **melahapnya habis sampai halaman terakhir**, atau ingin **membereskan semua laporan hari ini juga biar lega**! Rasa tuntas sampai titik penghabisan itulah makna pertama ==V-てしまう== (**てしまいます**)—asalnya dari kata `しまう` yang berarti “menutup/menyelesaikan rapi”.',
   beforeAfter:{
    beforeLabel:'Melaporkan tindakan biasa',
    beforeText:'その小説[しょうせつ]を読[よ]みました。',
    beforeIsJapanese:true,
    beforeSub:'Saya membaca novel itu.',
    afterLabel:'Menekankan habis tuntas sampai selesai (てしまいました)',
    afterJa:'面白[おもしろ]かったので、その小説[しょうせつ]を一日[いちにち]で==読[よ]んでしまいました==。',
    afterSub:'Karena seru, novel itu saya lahap habis tuntas dalam sehari!',
   },
   breakdownTitle:'Bedah peran kalimat · V-て / V-で + しまう (sampai tuntas)',
   tokens:[
    {ja:'一日[いちにち]で',role:'Rentang penyelesaian',literal:'dalam satu hari'},
    {ja:'読[よ]ん==で==',role:'Tindakan (V-で)',literal:'membaca'},
    {ja:'==しまいました==',role:'Tuntas sampai habis',literal:'selesai seluruhnya',focus:true},
   ],
   contextSignals:['全部[ぜんぶ]〜てしまう (habis semua)','今日[きょう]のうちに〜てしまう (tuntas hari ini)','〜てしまおう (ayo bereskan!)','〜ちゃう / 〜じゃう (santai)'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk て, lalu tambahkan しまう.',
   lead:'Aturan sambungannya persis seperti `ておく`: **V-て / V-で + **==しまう== (`食[た]べてしまう`, `書[か]いてしまう`, `飲[の]んでしまう`). Di percakapan akrab sehari-hari, **てしまう** melebur jadi ==ちゃう== (`食[た]べちゃう`, `やっちゃう`) dan **でしまう** melebur jadi ==じゃう== (`読[よ]んじゃう`, `飲[の]んじゃう`)!',
   chainTitle:'V kamus → V-て / V-で → + しまう / しまいます (santai: ちゃう / じゃう)',
   chainKind:'transform',
   steps:[
    {form:'食[た]べる · 書[か]く · 読[よ]む',label:'Verba yang bisa tuntas'},
    {form:'食[た]べて · 書[か]いて · 読[よ]んで',label:'Bentuk て / で'},
    {form:'==食[た]べてしまう · 読[よ]んでしまいました==',label:'Habis tuntas (santai: 読[よ]んじゃった)',focus:true},
   ],
   tables:[
    {
     heading:'Dua pola waktu favorit untuk 〜てしまう (makna tuntas)',
     headers:['Bentuk','Contoh kalimat','Nuansa'],
     rows:[
      {
       cells:['Lampau (==〜てしまった==)','宿題[しゅくだい]はもう全部[ぜんぶ]==やってしまいました==！','**Lega sudah tuntas!** (“PR-nya sudah saya bereskan semua!”)'],
       jaCols:[1],
       badge:{text:'Sudah beres!',tone:'mint'},
      },
      {
       cells:['Tekad / Ajakan (==〜てしまおう / ましょう==)','疲[つか]れる前[まえ]に、このレポートを==書[か]いてしまいましょう==。','**Ayo selesaikan sekalian** sebelum capek!'],
       jaCols:[1],
       badge:{text:'Ayo tuntaskan!',tone:'sky'},
      },
      {
       cells:['Santai lisan (==ちゃう / じゃう==)','ケーキ、おいしくて全部[ぜんぶ]==食[た]べちゃった==！','Sama persis maknanya, sangat umum di percakapan akrab!'],
       jaCols:[1],
       badge:{text:'ちゃう / じゃう',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Pembeda G101 vs G102:** Bentuknya 100% identik (`V-てしまう`), jadi **konteks dan niat penutur** yang menentukan! Jika hasilnya **sesuai keinginan / bikin lega** (`全部[ぜんぶ]終[お]わらせてしまった`, `一日[いちにち]で読[よ]んでしまった`) → makna **tuntas (G101)**. Jika hasilnya **tak diinginkan / bikin menyesal** (`財布[さいふ]を忘[わす]れてしまった`) → makna **sesal/keliru (G102)**!',
   qa:[
    {speaker:'A',ja:'今週[こんしゅう]のレポート、まだ残[のこ]っていますか。',translation:'Laporan minggu ini masih ada sisanya?'},
    {speaker:'B',ja:'いいえ、昨日[きのう]のうちに全部[ぜんぶ]==書[か]いてしまいました==。もうすっきりです！',translation:'Tidak, kemarin sudah saya tulis tuntas semuanya. Sekarang sudah lega!'},
   ],
  },
  examples:{
   heading:'Sangat hidup saat kamu ingin mengekspresikan rasa lega setelah pekerjaan besar atau buku tebal selesai tuntas.',
   lead:'Kata penguat yang sering menemani makna tuntas adalah **全部[ぜんぶ]** (“semuanya”), **もう** (“sudah”), dan **〜のうちに** (“selagi masih…”).',
   sentence:{
    label:'Kalimat · Membereskan meja sebelum pulang',
    ja:'帰[かえ]る前[まえ]に、机[つくえ]の上[うえ]の書類[しょるい]を全部[ぜんぶ]==片付[かたづ]けてしまいました==。',
    translation:'Sebelum pulang, saya sudah membereskan habis semua dokumen di atas meja.',
    note:'全部[ぜんぶ] + 片付[かたづ]けてしまいました menonjolkan bahwa tidak ada satu pun yang tersisa.',
   },
   dialogue:{
    label:'Percakapan · Menyemangati diri menyelesaikan tugas sebelum akhir pekan',
    turns:[
     {speaker:'A',ja:'このデータ入力[にゅうりょく]、あと少[すこ]しで終[お]わりそうだね。',translation:'Input data ini kayaknya dikit lagi kelar ya.'},
     {speaker:'B',ja:'うん、今日[きょう]のうちに==やってしまおう==！そうすれば明日[あした]はゆっくり休[やす]めるよ。',translation:'Iya, ayo kita tuntaskan hari ini juga! Dengan begitu besok bisa istirahat santai.'},
    ],
    note:'やってしまおう (volisional santai dari やってしまう) = ajakan menuntaskan pekerjaan sekalian.',
   },
   reading:{
    label:'Bacaan singkat · Menghabiskan novel favorit di hari libur',
    ja:'図書館[としょかん]で借[か]りたミステリー小説[しょうせつ]は三百[さんびゃく]ページもありましたが、最初[さいしょ]からわくわくする展開[てんかい]でした。休[やす]みの日[ひ]の午後[ごご]に読[よ]み始[はじ]めたら止[と]まらなくなって、夕方[ゆうがた]までに==読[よ]んでしまいました==。来週[らいしゅう]は続[つづ]きの巻[まき]を借[か]りるつもりです。',
    translation:'Novel misteri yang kupinjam di perpustakaan tebalnya sampai tiga ratus halaman, tapi alurnya seru sejak awal. Begitu mulai kubaca siang hari libur, aku tak bisa berhenti hingga melahapnya tuntas sebelum sore. Minggu depan rencananya aku mau meminjam jilid lanjutannya.',
    note:'読[よ]んでしまいました menekankan 300 halaman itu selesai 100% tanpa bersisa.',
   },
   comparison:{
    heading:'Perbandingan · 〜てしまう (Tuntas · G101) vs 〜てしまう (Sesal · G102)',
    columns:[
     {label:'〜てしまう (Tuntas · G101)',tone:'mint'},
     {label:'〜てしまう (Sesal · G102)',tone:'sky'},
    ],
    rows:[
     {aspect:'Niat & perasaan',cells:['**Sengaja / sesuai tujuan** → rasa lega atau tuntas','**Tak diinginkan / keliru** → rasa menyesal atau kaget']},
     {aspect:'Kata petunjuk',cells:['`全部[ぜんぶ]` · `今日[きょう]のうちに` · `〜てしまおう`','`うっかり` · `間違[まちが]えて` · `忘[わす]れて`']},
     {aspect:'Contoh',ja:true,cells:['宿題[しゅくだい]を全部[ぜんぶ]==やってしまいました==。','傘[かさ]を電車[でんしゃ]に==忘[わす]れてしまいました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jaga bentuk で pada verba akhiran む・ぶ・ぬ・ぐ (読んでしまう)!',
     wrong:'買[か]った本[ほん]を一晩[ひとばん]で読[よ]んてしまいました。',
     right:'買[か]った本[ほん]を一晩[ひとばん]で==読[よ]んでしまいました==。',
     reason:'Bentuk sambung 読[よ]む adalah **読[よ]んで** (bukan 読[よ]んて), dan bentuk santainya menjadi **読[よ]んじゃった**!',
    },
    {
     kind:'boundary',
     badge:'Pastikan konteksnya memang sesuai tujuan jika bermaksud “tuntas”!',
     wrong:'まだ半分[はんぶん]しか読[よ]んでいませんが、全部[ぜんぶ]読[よ]んでしまいました。',
     right:'きのうの夜[よる]、最後[さいご]のページまで==読[よ]んでしまいました==。',
     reason:'**〜てしまいました** (makna tuntas) menyatakan tindakan benar-benar selesai 100% sampai akhir—tidak cocok bila baru separuh jalan.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu tugas, buku, atau proyek yang baru kamu tuntaskan sampai habis (atau ingin segera kamu bereskan) memakai 〜てしまいました / 〜てしまおう!',
   prompt:'Tulis 1–2 kalimat memakai 全部[ぜんぶ] / 今日[きょう]のうちに + V-てしまう.',
   starter:'（waktu）に、（objek）を全部[ぜんぶ]（V-て）==しまいました / しまいたいです==。',
   aids:[
    {ja:'全部[ぜんぶ]',meaning:'semuanya'},
    {ja:'今日[きょう]のうちに',meaning:'selagi masih hari ini'},
    {ja:'やってしまいました',meaning:'sudah dibereskan tuntas'},
    {ja:'読[よ]んでしまいました',meaning:'sudah selesai dibaca habis'},
    {ja:'片付[かたづ]けてしまいましょう',meaning:'ayo bereskan tuntas'},
   ],
   placeholder:'Tulis pencapaian tuntasmu dengan 〜てしまう di sini…',
   rubric:[
    'Mengubah verba ke bentuk て/で yang tepat sebelum しまう.',
    'Menunjukkan penyelesaian penuh atas suatu tugas atau niat menuntaskannya.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V-て / V-で + ==しまう / しまいます==',isJa:true},
    {key:'Tuntas',value:'全部[ぜんぶ]〜==てしまいました== (habis / kelar 100%)',isJa:true},
    {key:'Ajakan',value:'今日[きょう]のうちに〜==てしまおう== (ayo bereskan!)',isJa:true},
    {key:'Santai lisan',value:'てしまう → ==ちゃう== · でしまう → ==じゃう==',isJa:true},
   ],
   exceptionTitle:'Cek konteks: tuntas atau sesal?',
   exceptionBody:'Bentuknya sama persis dengan G102. Kata seperti **全部[ぜんぶ]** dan tujuan yang tercapai menandakan makna **tuntas**!',
   reminder:{ja:'難[むずか]しい本[ほん]を最後[さいご]まで==読[よ]んでしまいました==。',translation:'Saya berhasil membaca tuntas buku yang sulit itu sampai akhir.'},
   relatedTitle:'Keluarga aspek hasil & penyelesaian',
   related:[
    {ja:'〜てしまう (sesal)',meaning:'keliru / tak diinginkan (G102)'},
    {ja:'〜ておく',meaning:'menyiapkan lebih dulu'},
    {ja:'〜終[お]わる',meaning:'selesai melakukan (netral)'},
   ],
  },
  practiceLead:'Gunakan V-て/V-で + しまう untuk menekankan penyelesaian tuntas suatu pekerjaan (atau tekad menuntaskannya), dan kenali bentuk lisan ちゃう/じゃう.',
 },

 G102:{
  id:'G102',
  strandLabel:'Waktu, Aspek & Perubahan · Keliru & Menyesal (てしまう)',
  meaning:{
   heading:'Menyampaikan kesalahan tak sengaja, kejadian tak diinginkan, atau hasil yang disesali.',
   lead:'Payung ketinggalan di kereta, salah kirim email, atau HP jatuh sampai retak? Dalam bahasa Jepang, cukup tambahkan ==V-てしまう== (**〜てしまいました**): `電車[でんしゃ]に傘[かさ]を==忘[わす]れてしまいました==`! Tanpa perlu menambah kata “duh, sayang banget”, akhiran ini langsung memancarkan rasa **“aduh, terlanjur / nggak sengaja / nyesel banget!”**.',
   beforeAfter:{
    beforeLabel:'Melaporkan fakta dingin tanpa emosi',
    beforeText:'電車[でんしゃ]に傘[かさ]を忘[わす]れました。',
    beforeIsJapanese:true,
    beforeSub:'Saya melupakan payung di kereta.',
    afterLabel:'Memancarkan rasa menyesal / tak sengaja (てしまいました)',
    afterJa:'急[いそ]いでいたので、電車[でんしゃ]に傘[かさ]を==忘[わす]れてしまいました==。',
    afterSub:'Karena terburu-buru, payungku malah ketinggalan di kereta (duh!).',
   },
   breakdownTitle:'Bedah peran kalimat · V-て / V-で + しまいました (terlanjur / menyesal)',
   tokens:[
    {ja:'急[いそ]いでいたので、',role:'Pemicu kesalahan',literal:'karena terburu-buru'},
    {ja:'傘[かさ]を忘[わす]れ==て==',role:'Kejadian tak diinginkan (V-て)',literal:'melupakan payung'},
    {ja:'==しまいました==',role:'Rasa menyesal / tak sengaja',literal:'terlanjur terjadi',focus:true},
   ],
   contextSignals:['うっかり〜てしまった (tak sengaja)','間違[まちが]えて〜てしまった (salah…)','忘[わす]れてしまった (terlanjur lupa)','〜ちゃった / 〜じゃった (santai)'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk て, lalu tambahkan しまう atau しまいました.',
   lead:'Secara bentuk sama persis dengan G101: **V-て / V-で + **==しまう== (`落[お]としてしまった`, `壊[こわ]してしまった`, `飲[の]んでしまった`). Di percakapan akrab, **〜てしまった → **==〜ちゃった== (`忘[わす]れちゃった！` = “Aduh, kelupaan!”) dan **〜でしまった → **==〜じゃった== (`死[し]んじゃった` / `飲[の]んじゃった`) adalah bentuk yang paling sering keluar dari mulut penutur asli!',
   chainTitle:'V kamus → V-て / V-で → + しまった / しまいました (santai: ちゃった / じゃった)',
   chainKind:'transform',
   steps:[
    {form:'忘[わす]れる · 間違[まちが]える · 飲[の]む',label:'Kejadian keliru / tak diinginkan'},
    {form:'忘[わす]れて · 間違[まちが]えて · 飲[の]んで',label:'Bentuk て / で'},
    {form:'==忘[わす]れてしまった · 飲[の]んでしまいました==',label:'Terlanjur / menyesal (santai: 忘[わす]れちゃった)',focus:true},
   ],
   tables:[
    {
     heading:'Situasi klasik 〜てしまう (keliru & sesal) di JLPT N4',
     headers:['Situasi','Contoh kalimat','Nuansa'],
     rows:[
      {
       cells:['Kesalahan tak sengaja','すみません、名前[なまえ]を==間違[まちが]えてしまいました==。','Meminta maaf terasa jauh lebih tulus daripada hanya `間違[まちが]えました`.'],
       jaCols:[1],
       badge:{text:'Minta maaf!',tone:'mint'},
      },
      {
       cells:['Kejadian di luar kendali','大切[たいせつ]なカップを落[お]として==割[わ]ってしまいました==。','Bukan sekadar fakta pecah, tapi terasa sayang dan kaget.'],
       jaCols:[1],
       badge:{text:'Menyesal',tone:'sky'},
      },
      {
       cells:['Khawatir terjadi nanti','走[はし]らないと、終電[しゅうでん]に==乗[の]り遅[おく]れてしまいます==よ！','Bisa juga non-lampau: “Kalau tidak lari, nanti keburu ketinggalan kereta terakhir lho!”'],
       jaCols:[1],
       badge:{text:'Peringatan!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Rahasia kesopanan Jepang:** Ketika kamu melakukan kesalahan kecil di kantor atau kampus (`遅[おく]れる`, `忘[わす]れる`, `間違[まちが]える`), menambahkan **〜てしまいました** (`遅[おく]れてしまってすみません`) jauh lebih lembut dan penuh empati daripada laporan kering `遅[おく]れました`, karena lawan bicara langsung menangkap bahwa kamu benar-benar menyesal!',
   qa:[
    {speaker:'A',ja:'あれ、パソコンが動[うご]かなくなったんですか。',translation:'Eh, komputernya jadi nggak mau jalan?'},
    {speaker:'B',ja:'そうなんです。コーヒーをこぼして、==壊[こわ]してしまった==かもしれません…。',translation:'Iya nih. Aku menumpahkan kopi, jangan-jangan malah jadi rusak…. '},
   ],
  },
  examples:{
   heading:'Salah satu pola paling ekspresif di JLPT N4—sering hadir dalam permintaan maaf, keluhan ringan, dan peringatan.',
   lead:'Perhatikan juga pemakaian non-lampau (`〜ないと、〜てしまいます` = “kalau tidak…, nanti malah…”): ini cara paling alami memperingatkan akibat buruk!',
   sentence:{
    label:'Kalimat · Salah mengambil barang orang lain',
    ja:'よく見[み]なかったので、友達[ともだち]のお茶[ちゃ]を==飲[の]んでしまいました==。',
    translation:'Karena tidak melihat baik-baik, saya malah tidak sengaja meminum teh teman saya.',
    note:'飲[の]む → 飲[の]んで + しまいました (bentuk で + rasa bersalah/kaget).',
   },
   dialogue:{
    label:'Percakapan · Telat bangun pagi di hari libur',
    turns:[
     {speaker:'A',ja:'おはよう！目覚[めざ]ましが鳴[な]ったのに、また==寝[ね]てしまった==よ。',translation:'Pagi! Padahal alarm sudah bunyi, aku malah ketiduran lagi.'},
     {speaker:'B',ja:'あはは、疲[つか]れていたんだね。でもまだ約束[やくそく]には間[ま]に合[あ]うから大丈夫[だいじょうぶ]だよ！',translation:'Haha, capek ya. Tapi masih sempat buat janjian kok, tenang aja!'},
    ],
    note:'寝[ね]てしまった mengungkapkan “nggak niat tidur lagi, eh malah kebablasan”.',
   },
   reading:{
    label:'Bacaan singkat · Pelajaran berharga dari salah naik kereta',
    ja:'今朝[けさ]、急[いそ]いで駅[えき]に向[む]かい、ホームに止[と]まっていた電車[でんしゃ]に飛[と]び乗[の]りました。ところが、行[い]き先[さき]をよく確認[かくにん]しなかったせいで、反対[はんたい]方向[ほうこう]の電車[でんしゃ]に==乗[の]ってしまいました==。次[つぎ]の駅[えき]で乗[の]り換[か]えましたが、会議[かいぎ]に五分[ごふん]==遅[おく]れてしまい==、上司[じょうし]に謝[あやま]りました。',
    translation:'Pagi ini saya bergegas ke stasiun lalu langsung melompat naik kereta yang berhenti di peron. Namun karena tidak memeriksa tujuan dengan teliti, saya malah salah naik kereta arah berlawanan. Meski langsung pindah di stasiun berikutnya, saya tetap telat lima menit ke rapat dan meminta maaf kepada atasan.',
    note:'乗[の]ってしまいました dan 遅[おく]れてしまい membangun nada penyesalan yang sangat alami dalam cerita.',
   },
   comparison:{
    heading:'Perbandingan · V-てしまいました (Menyesal · G102) vs V-ました (Fakta netral)',
    columns:[
     {label:'V-てしまいました (G102)',tone:'mint'},
     {label:'V-ました (Fakta netral)',tone:'sky'},
    ],
    rows:[
     {aspect:'Emosi penutur',cells:['**Jelas menyesal / tak sengaja / kaget**','**Netral** — hanya menyampaikan data kejadian']},
     {aspect:'Kesan saat minta maaf',cells:['Terdengar **tulus dan merasa bersalah**','Bisa terdengar terlalu dingin/kaku untuk kesalahan sendiri']},
     {aspect:'Contoh',ja:true,cells:['すみません、==遅[おく]れてしまいました==。','五分[ごふん]==遅[おく]れました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Gunakan bentuk で untuk verba akhiran む・ぶ・ぬ・ぐ (飲んでしまう)!',
     wrong:'間違[まちが]えて妹[いもうと]のジュースを飲[の]んてしまいました。',
     right:'間違[まちが]えて妹[いもうと]のジュースを==飲[の]んでしまいました==。',
     reason:'`飲[の]む` berubah menjadi **飲[の]んで**, sehingga harus **飲[の]んでしまいました** (santai: `飲[の]んじゃった`).',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai 〜てしまいました untuk hal membahagiakan tanpa makna tuntas!',
     wrong:'テストに合格[ごうかく]してしまいました！うれしいです！',
     right:'テストに==合格[ごうかく]しました==！うれしいです！',
     reason:'`合格[ごうかく]してしまいました` terdengar seperti “duh, malah lulus…” (seolah menyesal)! Untuk kabar bahagia, cukup pakai bentuk lampau biasa `合格[ごうかく]しました`.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu kesalahan kocak atau kejadian tak sengaja yang pernah kamu alami memakai 〜てしまいました!',
   prompt:'Tulis 1–2 kalimat memakai うっかり / 間違[まちが]えて + V-てしまいました.',
   starter:'（sebab）ので、（objek）を（V-て）==しまいました==。',
   aids:[
    {ja:'うっかり',meaning:'tidak sengaja / lengah'},
    {ja:'間違[まちが]えて',meaning:'karena keliru'},
    {ja:'忘[わす]れてしまいました',meaning:'terlanjur kelupaan'},
    {ja:'落[お]としてしまいました',meaning:'tak sengaja menjatuhkan'},
    {ja:'寝過[ねす]ごしてしまいました',meaning:'malah ketiduran / kesiangan'},
   ],
   placeholder:'Tulis kejadian tak sengaja/sesal dengan 〜てしまいました di sini…',
   rubric:[
    'Menggunakan bentuk V-て/V-で + しまう dengan tepat.',
    'Menyampaikan kejadian yang tidak diinginkan, keliru, atau disesali (atau peringatan akibat buruk).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V-て / V-で + ==しまう / しまいました==',isJa:true},
    {key:'Sesal',value:'うっかり / 間違[まちが]えて〜==てしまいました==',isJa:true},
    {key:'Peringatan',value:'〜ないと、〜==てしまいます==よ',isJa:true},
    {key:'Santai lisan',value:'てしまった → ==ちゃった== · でしまった → ==じゃった==',isJa:true},
   ],
   exceptionTitle:'Jangan dipakai untuk kabar bahagia!',
   exceptionBody:'Hindari `合格[ごうかく]してしまいました` (terdengar menyesal lulus!). Gunakan untuk keliru, kehilangan, keterlambatan, atau akibat tak diinginkan.',
   reminder:{ja:'すみません、約束[やくそく]の時間[じかん]に==遅[おく]れてしまいました==。',translation:'Maaf, saya malah terlambat dari waktu janjian.'},
   relatedTitle:'Keluarga aspek emosi & kejadian',
   related:[
    {ja:'〜てしまう (tuntas)',meaning:'menuntaskan habis 100% (G101)'},
    {ja:'〜てよかった',meaning:'untunglah / lega telah…'},
    {ja:'〜ておく',meaning:'menyiapkan sengaja lebih dulu'},
   ],
  },
  practiceLead:'Gunakan V-て/V-で + しまう untuk kesalahan tak sengaja, hasil yang disesali, atau peringatan akibat buruk, dan kenali bentuk santai ちゃった/じゃった.',
 },

 G103:{
  id:'G103',
  strandLabel:'Waktu, Aspek & Perubahan · Sedang Berlangsung di Masa Lalu (ていた)',
  meaning:{
   heading:'Menggambarkan tindakan yang sedang berlangsung, keadaan, atau kebiasaan di masa lalu.',
   lead:'“Kemarin jam 8 malam kamu **lagi ngapain**?” — Dalam bahasa Jepang, bedakan antara kejadian satu kali (`本[ほん]を読[よ]みました` = “membaca buku”) dan gambaran suasana yang **sedang berjalan atau sedang berlaku pada titik masa lalu itu**: ==V-ていた== (**ていました**)!',
   beforeAfter:{
    beforeLabel:'Kejadian tunggal di masa lalu (V-ました)',
    beforeText:'昨日[きのう]の夜[よる]、本[ほん]を読[よ]みました。',
    beforeIsJapanese:true,
    beforeSub:'Semalam saya membaca buku.',
    afterLabel:'Aksi yang sedang berlangsung pada titik waktu itu (ていました)',
    afterJa:'友達[ともだち]から電話[でんわ]があったとき、本[ほん]を==読[よ]んでいました==。',
    afterSub:'Saat ada telepon dari teman, saya sedang membaca buku.',
   },
   breakdownTitle:'Bedah peran kalimat · titik acuan lampau + V-て + いました',
   tokens:[
    {ja:'電話[でんわ]があったとき、',role:'Titik acuan lampau',literal:'saat ada telepon'},
    {ja:'本[ほん]を読[よ]ん==で==',role:'Aktivitas / keadaan (V-で)',literal:'membaca buku'},
    {ja:'==いました==',role:'Sedang berlangsung saat itu',literal:'sedang berada (lampau)',focus:true},
   ],
   contextSignals:['〜とき、〜ていた (saat…, sedang…)','昨日[きのう]の八時[はちじ]は〜ていた','昔[むかし]は〜ていた (dulu biasa…)','住[す]んでいた / 知[し]っていた'],
  },
  formation:{
   heading:'Pertahankan bentuk て pada kata kerja utama, lalu ubah いる menjadi いた.',
   lead:'Persis seperti bentuk lampau dari **〜ている** yang kamu kenal sejak N5: **V-て / V-で + **==いた / いました== (`話[はな]していました`, `降[ふ]っていました`, `住[す]んでいました`). Di N4, penting sekali mengenali **tiga wajah 〜ていた** agar tidak salah menangkap makna bacaan!',
   chainTitle:'V-ている → ubah いる ke lampau → V-ていた / V-ていました',
   chainKind:'transform',
   steps:[
    {form:'読[よ]む · 開[あ]く · 住[す]む',label:'Verba aksi / keadaan / kebiasaan'},
    {form:'読[よ]んでいる · 開[あ]いている · 住[す]んでいる',label:'Bentuk ている (kini)'},
    {form:'==読[よ]んでいた · 開[あ]いていた · 住[す]んでいました==',label:'Berlangsung / berlaku di masa lalu',focus:true},
   ],
   tables:[
    {
     heading:'Tiga wajah utama 〜ていた di JLPT N4',
     headers:['Wajah makna','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['1. Sedang berlangsung saat itu','朝[あさ]七時[しちじ]に家[いえ]を出[で]たとき、雨[あめ]が==降[ふ]っていました==。','Saat keluar rumah jam 7 pagi, hujan **sedang turun**.'],
       jaCols:[1],
       badge:{text:'Sedang terjadi',tone:'mint'},
      },
      {
       cells:['2. Keadaan hasil saat itu','部屋[へや]に戻[もど]ったら、窓[まど]が==開[あ]いていました==。','Begitu kembali ke kamar, jendelanya **dalam keadaan terbuka**.'],
       jaCols:[1],
       badge:{text:'Keadaan saat itu',tone:'sky'},
      },
      {
       cells:['3. Kebiasaan / status dulu','高校[こうこう]のころ、毎日[まいにち]テニスを==していました==。','Waktu SMA dulu, saya **rutin bermain** tenis setiap hari.'],
       jaCols:[1],
       badge:{text:'Kebiasaan dulu',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Wajib ingat verba status (`住[す]む`, `知[し]る`, `持[も]つ`, `結婚[けっこん]する`):** Untuk menyatakan kondisi dulu seperti “Dulu saya tinggal di Osaka” atau “Saya sudah tahu berita itu”, bahasa Jepang memakai **〜ていました** (`大阪[おおさか]に==住[す]んでいました==`, `そのニュースは==知[し]っていました==`), bukan `住[す]みました` atau `知[し]りました`!',
   qa:[
    {speaker:'A',ja:'昨日[きのう]の夕方[ゆうがた]、電話[でんわ]したのに出[で]ませんでしたね。',translation:'Kemarin sore aku menelepon tapi nggak diangkat ya.'},
    {speaker:'B',ja:'ごめんなさい！その時間[じかん]、ちょうどシャワーを==浴[あ]びていました==。',translation:'Maaf banget! Jam segitu saya pas lagi mandi.'},
   ],
  },
  examples:{
   heading:'Tulang punggung cerita masa lalu dalam bahasa Jepang—menghidupkan latar adegan seperti kamera film.',
   lead:'Perhatikan kombinasi emas cerita: **「Aとき、B**==ていた==**」** (“Saat kejadian A masuk, B sedang berlangsung”) atau **「Aたら、B**==ていた==**」** (“Begitu melakukan A, ternyata B dalam keadaan…”).',
   sentence:{
    label:'Kalimat · Menggambarkan latar saat kejadian lain terjadi',
    ja:'駅[えき]に着[つ]いたとき、友達[ともだち]はもう改札[かいさつ]の前[まえ]で==待[ま]っていました==。',
    translation:'Saat saya tiba di stasiun, teman saya ternyata sudah sedang menunggu di depan gerbang tiket.',
    note:'待[ま]つ → 待[ま]って + いました menggambarkan aksi yang sudah berjalan pada momen ketibaan.',
   },
   dialogue:{
    label:'Percakapan · Mengenang masa kuliah',
    turns:[
     {speaker:'A',ja:'大学[だいがく]のとき、どんなアルバイトをしていたんですか。',translation:'Waktu kuliah dulu kamu kerja paruh waktu apa?'},
     {speaker:'B',ja:'駅[えき]の近[ちか]くの本屋[ほんや]で==働[はたら]いていました==よ。本[ほん]が好[す]きだったので楽[たの]しかったです。',translation:'Saya dulu bekerja di toko buku dekat stasiun lho. Karena suka buku, rasanya seru.'},
    ],
    note:'働[はたら]いていました menunjukkan rutinitas/pekerjaan yang berlangsung selama periode kuliah.',
   },
   reading:{
    label:'Bacaan singkat · Kembali ke kantor setelah jam makan siang',
    ja:'一時[いちじ]にオフィスへ戻[もど]ったとき、会議室[かいぎしつ]の電気[でんき]がもう==ついていました==。中[なか]をのぞくと、田中[たなか]さんが一人[ひとり]でスライドの最終[さいしゅう]チェックを==していました==。「早[はや]いですね」と声[こえ]をかけると、笑顔[えがお]でうなずきました。',
    translation:'Saat kembali ke kantor pukul satu, lampu ruang rapat ternyata sudah menyala. Ketika mengintip ke dalam, Tanaka-san sedang mengecek ulang slide sendirian. Begitu saya menyapa “Cepat sekali ya”, ia mengangguk sambil tersenyum.',
    note:'ついていました (keadaan berlaku saat itu) dan していました (aksi yang sedang berlangsung saat itu).',
   },
   comparison:{
    heading:'Perbandingan · V-ていました (Berlangsung/Keadaan) vs V-ました (Kejadian selesai)',
    columns:[
     {label:'V-ていました (G103)',tone:'mint'},
     {label:'V-ました (Lampau biasa)',tone:'sky'},
    ],
    rows:[
     {aspect:'Gambaran waktu',cells:['**Sedang berjalan / berlaku** pada titik lampau itu','**Satu kejadian utuh** yang terjadi & selesai']},
     {aspect:'Cocok untuk',cells:['Latar adegan, kondisi benda saat itu, kebiasaan dulu','Urutan peristiwa (`起[お]きて、ごはんを食[た]べました`)']},
     {aspect:'Contoh',ja:true,cells:['八時[はちじ]にはごはんを==食[た]べていました==。','八時[はちじ]にごはんを==食[た]べました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Pertahankan bentuk て/で sebelum いました, jangan pakai V-ます!',
     wrong:'その時間[じかん]、会議[かいぎ]の資料[しりょう]を作[つく]りますいました。',
     right:'その時間[じかん]、会議[かいぎ]の資料[しりょう]を==作[つく]っていました==。',
     reason:'Verba utama wajib tetap dalam **bentuk て/で** (`作[つく]って`), lalu bentuk lampau sopan ada pada **いました**.',
    },
    {
     kind:'boundary',
     badge:'Gunakan 住んでいました (bukan 住みました) untuk tempat tinggal dulu!',
     wrong:'三年[さんねん]前[まえ]まで、京都[きょうと]に住[す]みました。',
     right:'三年[さんねん]前[まえ]まで、京都[きょうと]に==住[す]んでいました==。',
     reason:'Status yang berlangsung dalam suatu rentang di masa lalu (`住[す]む`, `働[はたら]く`, `通[かよ]う`) wajib memakai **〜ていました**.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan apa yang sedang kamu lakukan kemarin jam 8 malam, atau satu kebiasaan rutinmu saat sekolah dulu memakai 〜ていました!',
   prompt:'Tulis 1–2 kalimat memakai 昨日[きのう]の〜時[じ]は / 子[こ]どものころは + V-ていました.',
   starter:'（titik waktu / masa dulu）、（kegiatan V-て）==いました==。',
   aids:[
    {ja:'勉強[べんきょう]していました',meaning:'sedang belajar'},
    {ja:'雨[あめ]が降[ふ]っていました',meaning:'hujan sedang turun'},
    {ja:'住[す]んでいました',meaning:'dulu tinggal'},
    {ja:'知[し]っていました',meaning:'sudah tahu saat itu'},
    {ja:'待[ま]っていました',meaning:'sedang menunggu'},
   ],
   placeholder:'Tulis latar atau kebiasaan masa lalu dengan 〜ていました di sini…',
   rubric:[
    'Mempertahankan bentuk て/で pada verba utama sebelum いた / いました.',
    'Menggambarkan aksi yang sedang berlangsung, keadaan saat itu, atau kebiasaan masa lalu.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V-て / V-で + ==いた / いました==',isJa:true},
    {key:'Berlangsung',value:'〜とき、〜==ていた== (saat itu sedang…)',isJa:true},
    {key:'Keadaan',value:'窓[まど]が==開[あ]いていた== (saat itu terbuka)',isJa:true},
    {key:'Kebiasaan/Status',value:'昔[むかし]〜==ていた== · 大阪[おおさか]に==住[す]んでいた==',isJa:true},
   ],
   exceptionTitle:'Cek verba status masa lalu!',
   exceptionBody:'Untuk “dulu tinggal / dulu kerja / saat itu sudah tahu”, pakai **住[す]んでいた · 働[はたら]いていた · 知[し]っていた**, bukan lampau tunggal!',
   reminder:{ja:'電話[でんわ]が鳴[な]ったとき、ちょうど料理[りょうり]を==していました==。',translation:'Saat telepon berdering, saya pas sedang memasak.'},
   relatedTitle:'Keluarga aspek waktu lampau',
   related:[
    {ja:'〜ていなかった',meaning:'tidak sedang berlangsung / belum berlaku (G104)'},
    {ja:'〜たばかり',meaning:'baru saja selesai'},
    {ja:'〜てばかりいる',meaning:'melakukan itu melulu'},
   ],
  },
  practiceLead:'Pertahankan bentuk て/で lalu ubah いる menjadi いた/いました untuk melukiskan aksi yang sedang berjalan, keadaan yang berlaku, atau kebiasaan pada masa lalu.',
 },

 G104:{
  id:'G104',
  strandLabel:'Waktu, Aspek & Perubahan · Tidak Sedang / Belum Berlaku (ていなかった)',
  meaning:{
   heading:'Menyatakan kegiatan tidak sedang berlangsung atau keadaan belum berlaku saat itu.',
   lead:'Pasangan negatif langsung dari G103 (`〜ていた`)! Saat tamu datang, komputer **masih belum menyala**; saat guru masuk, lampu **tidak menyala**; atau sampai kemarin kamu **belum tahu** kabar itu—semua kondisi negatif pada satu titik lampau itu dinyatakan dengan ==V-ていなかった== (**ていませんでした**)!',
   beforeAfter:{
    beforeLabel:'Keadaan berlaku pada saat tamu datang (ていました)',
    beforeText:'お客様[きゃくさま]が来[き]たとき、パソコンはついていました。',
    beforeIsJapanese:true,
    beforeSub:'Saat tamu datang, komputernya sedang menyala.',
    afterLabel:'Keadaan belum / tidak berlaku pada titik waktu itu (ていませんでした)',
    afterJa:'お客様[きゃくさま]が来[き]たとき、パソコンはまだ==ついていませんでした==。',
    afterSub:'Saat tamu datang, komputernya masih belum menyala.',
   },
   breakdownTitle:'Bedah peran kalimat · titik acuan lampau + V-て + いなかった / いませんでした',
   tokens:[
    {ja:'お客様[きゃくさま]が来[き]たとき、',role:'Titik acuan lampau',literal:'saat tamu datang'},
    {ja:'パソコンはまだつい==て==',role:'Keadaan yang diamati (V-て)',literal:'menyala'},
    {ja:'==いませんでした==',role:'Tidak / belum berlaku saat itu',literal:'tidak sedang berada (lampau)',focus:true},
   ],
   contextSignals:['まだ〜ていなかった (saat itu belum…)','〜とき、〜ていませんでした','知[し]らなかった (pengecualian!)','見[み]ていなかった / 聞[き]いていなかった'],
  },
  formation:{
   heading:'Pertahankan bentuk て pada kata kerja utama, lalu ubah いた menjadi いなかった.',
   lead:'Negasi dan kala lampau seluruhnya ditanggung oleh bagian akhir ==いなかった== (santai) atau ==いませんでした== (sopan): `降[ふ]っていた → 降[ふ]って==いなかった==`, `開[あ]いていました → 開[あ]いて==いませんでした==`. Sangat sering ditemani kata **まだ** (“masih belum”) untuk menunjukkan sesuatu belum terjadi pada titik masa lalu itu!',
   chainTitle:'V-ていた → ubah いた ke negatif lampau → V-ていなかった / V-ていませんでした',
   chainKind:'transform',
   steps:[
    {form:'つく · 降[ふ]る · 届[とど]く',label:'Verba aksi / keadaan'},
    {form:'ついて · 降[ふ]って · 届[とど]いて',label:'Pertahankan bentuk て / で'},
    {form:'==ついていなかった · 届[とど]いていませんでした==',label:'Tidak sedang / belum berlaku saat itu',focus:true},
   ],
   tables:[
    {
     heading:'Tiga situasi inti 〜ていなかった di JLPT N4',
     headers:['Situasi','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['1. Tidak sedang melakukan','すみません、今[いま]よく==聞[き]いていませんでした==。','Maaf, barusan saya sedang tidak menyimak baik-baik.'],
       jaCols:[1],
       badge:{text:'Tidak sedang',tone:'mint'},
      },
      {
       cells:['2. Belum terjadi pada titik itu','八時[はちじ]に店[みせ]へ行[い]きましたが、まだ==開[あ]いていませんでした==。','Jam delapan saya ke toko, tapi saat itu masih belum buka.'],
       jaCols:[1],
       badge:{text:'まだ＋ていなかった',tone:'sky'},
      },
      {
       cells:['3. Pengecualian emas: 知[し]る!','その予定[よてい]が変[か]わったことを、私[わたし]は==知[し]りませんでした==。','Untuk `知[し]る` (“tidak tahu”), bentuk bakunya adalah **知[し]らなかった / 知[し]りませんでした** (bukan 知[し]っていなかった)!'],
       jaCols:[1],
       badge:{text:'Perhatian 知る!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Pengecualian paling terkenal di JLPT N4 (`知[し]る`):** Bentuk positif “sudah tahu” adalah **知[し]っていました**, TETAPI bentuk negatif “tidak tahu” yang alami dan baku adalah **知[し]りませんでした / 知[し]らなかった** (BUKAN `知[し]っていませんでした`)! Catat pasangan asimetris ini baik-baik!',
   qa:[
    {speaker:'A',ja:'さっき届[とど]いたメール、もう読[よ]みましたか。',translation:'Email yang baru masuk tadi sudah dibaca?'},
    {speaker:'B',ja:'あ、すみません。会議中[かいぎちゅう]だったので、まだパソコンを==見[み]ていませんでした==。すぐ確認[かくにん]します！',translation:'Oh, maaf. Karena tadi sedang rapat, saya belum sempat melihat komputer. Saya cek sekarang!'},
   ],
  },
  examples:{
   heading:'Sangat berguna untuk menjelaskan kesalahpahaman kecil, melaporkan toko yang belum buka, atau mengecek status tugas di titik lampau.',
   lead:'Perhatikan bedanya dari `V-なかった` (lampau negatif biasa): **まだ〜ていなかった** menekankan bahwa **pada momen pengamatan di masa lalu itu, hasilnya belum muncul** (walaupun mungkin sesudahnya sudah).',
   sentence:{
    label:'Kalimat · Memeriksa keadaan sebelum memulai kelas',
    ja:'教室[きょうしつ]に入[はい]ったとき、エアコンはまだ==ついていませんでした==。',
    translation:'Saat saya masuk ke ruang kelas, AC-nya masih belum menyala.',
    note:'つく (intransitif: menyala) → ついて + いませんでした (kondisi negatif pada saat masuk kelas).',
   },
   dialogue:{
    label:'Percakapan · Menanyakan cuaca saat teman berangkat kerja',
    turns:[
     {speaker:'A',ja:'今朝[けさ]、家[いえ]を出[で]たとき雨[あめ]は降[ふ]っていた？',translation:'Tadi pagi pas kamu keluar rumah hujan turun nggak?'},
     {speaker:'B',ja:'ううん、そのときはまだ==降[ふ]っていなかった==よ。駅[えき]に着[つ]いてから降[ふ]り出[だ]したんだ。',translation:'Nggak, waktu itu masih belum turun kok. Baru mulai turun sesudah aku sampai stasiun.'},
    ],
    note:'降[ふ]っていなかった menggambarkan kondisi langit pada momen berangkat (sebelum hujan mulai).',
   },
   reading:{
    label:'Bacaan singkat · Pengalaman datang kepagian ke toko roti',
    ja:'昨日[きのう]の朝[あさ]、人気[にんき]のパン屋[や]さんへ行[い]きました。八時[はちじ]に着[つ]きましたが、シャッターが閉[し]まっていて、お店[みせ]はまだ==開[あ]いていませんでした==。看板[かんばん]をよく見[み]ると九時[くじ]開店[かいてん]でした。時間[じかん]をよく==調[しら]べていなかった==ので、近[ちか]くの公園[こうえん]で少[すこ]し散歩[さんぽ]して待[ま]ちました。',
    translation:'Kemarin pagi saya pergi ke toko roti yang populer. Saya tiba pukul delapan, tapi rolling door-nya tertutup dan tokonya masih belum buka. Saat melihat papan dengan teliti, ternyata buka pukul sembilan. Karena saya belum mengecek jam bukanya dengan baik, saya berjalan-jalan sebentar di taman dekat situ sambil menunggu.',
    note:'開[あ]いていませんでした (keadaan toko saat jam 8) dan 調[しら]べていなかった (belum mengecek sebelumnya).',
   },
   comparison:{
    heading:'Perbandingan · V-ていなかった (Belum/tidak sedang saat itu) vs V-なかった (Tidak melakukan)',
    columns:[
     {label:'V-ていなかった (G104)',tone:'mint'},
     {label:'V-なかった (Negatif lampau)',tone:'sky'},
    ],
    rows:[
     {aspect:'Fokus makna',cells:['**Tidak sedang berjalan / belum berlaku** di titik acuan lampau','**Tidak melakukan** kejadian itu (fakta tunggal)']},
     {aspect:'Kata pendamping khas',cells:['`まだ〜ていなかった` · `そのとき〜ていなかった`','`昨日[きのう]〜なかった` · `全然[ぜんぜん]〜なかった`']},
     {aspect:'Contoh',ja:true,cells:['八時[はちじ]にはまだ店[みせ]が==開[あ]いていなかった==。','昨日[きのう]、その店[みせ]へ==行[い]かなかった==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Negasi lampau dari 知っている adalah 知らなかった (bukan 知っていなかった)!',
     wrong:'明日[あした]が休[やす]みだということを知[し]っていませんでした。',
     right:'明日[あした]が休[やす]みだということを==知[し]りませんでした==。',
     reason:'Khusus `知[し]る`, bentuk positifnya `知[し]っていました`, tetapi bentuk negatif bakunya wajib **知[し]りませんでした / 知[し]らなかった**!',
    },
    {
     kind:'boundary',
     badge:'Jangan hilangkan bagian て/で sebelum いなかった!',
     wrong:'電話[でんわ]が鳴[な]ったとき、私[わたし]はまだ寝[ね]いなかった。',
     right:'電話[でんわ]が鳴[な]ったとき、私[わたし]はまだ==寝[ね]ていませんでした==。',
     reason:'Verba depan wajib tetap memakai **bentuk て/で** (`寝[ね]て`), baru diikuti **いませんでした / いなかった**.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu momen saat kamu tiba di suatu tempat atau mengecek sesuatu, lalu hal itu belum terjadi / tidak sedang berlangsung memakai 〜ていませんでした!',
   prompt:'Tulis 1–2 kalimat memakai 〜とき、まだ + V-ていませんでした.',
   starter:'（kejadian lampau）とき、（subjek）はまだ（V-て）==いませんでした==。',
   aids:[
    {ja:'まだ〜ていませんでした',meaning:'saat itu masih belum…'},
    {ja:'開[あ]いていませんでした',meaning:'masih belum buka'},
    {ja:'降[ふ]っていませんでした',meaning:'masih belum turun (hujan)'},
    {ja:'聞[き]いていませんでした',meaning:'sedang tidak mendengarkan'},
    {ja:'届[とど]いていませんでした',meaning:'masih belum sampai'},
   ],
   placeholder:'Tulis keadaan negatif di titik lampau dengan 〜ていませんでした di sini…',
   rubric:[
    'Mempertahankan bentuk て/で sebelum いなかった / いませんでした.',
    'Menunjukkan titik acuan masa lalu ketika kegiatan/keadaan itu tidak atau belum berlaku.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Sopan',value:'V-て / V-で + ==いませんでした==',isJa:true},
    {key:'Santai',value:'V-て / V-で + ==いなかった==',isJa:true},
    {key:'Belum saat itu',value:'〜とき、まだ〜==ていませんでした==',isJa:true},
    {key:'Pengecualian',value:'知[し]っていた ↔ ==知[し]らなかった / 知[し]りませんでした==',isJa:true},
   ],
   exceptionTitle:'Ingat pasangan asimetris 知る!',
   exceptionBody:'Positif: **知[し]っていました** (“sudah tahu”). Negatif: **知[し]りませんでした** (“tidak tahu”), BUKAN `知[し]っていませんでした`!',
   reminder:{ja:'駅[えき]に着[つ]いたとき、雨[あめ]はまだ==降[ふ]っていませんでした==。',translation:'Saat tiba di stasiun, hujan masih belum turun.'},
   relatedTitle:'Keluarga aspek waktu lampau',
   related:[
    {ja:'〜ていた',meaning:'sedang berlangsung / berlaku (G103)'},
    {ja:'〜てある',meaning:'keadaan hasil yang sengaja disiapkan'},
    {ja:'〜たところ',meaning:'baru persis selesai'},
   ],
  },
  practiceLead:'Pertahankan bentuk て/で sebelum いなかった/いませんでした untuk menyatakan kegiatan tidak berlangsung atau keadaan belum berlaku di titik lampau (ingat pengecualian 知[し]りませんでした!).',
 },

 G105:{
  id:'G105',
  strandLabel:'Waktu, Aspek & Perubahan · Melulu Melakukan Satu Hal (てばかりいる)',
  meaning:{
   heading:'Menyatakan seseorang melakukan satu hal berulang kali sampai terasa berlebihan.',
   lead:'Adikmu pulang sekolah langsung main game **melulu** sampai PR-nya lupa, atau kamu sendiri sadar akhir-akhir ini **makan manis melulu**? Pakailah ==V-てばかりいる== (**てばかりいます**)! Bukan berarti orang itu 100% tidak pernah melakukan hal lain—melainkan menurut penilaian penutur, satu kegiatan itu **terlalu mendominasi** sampai agak bikin geleng-geleng kepala!',
   beforeAfter:{
    beforeLabel:'Menyatakan kebiasaan netral',
    beforeText:'弟[おとうと]は毎日[まいにち]ゲームをします。',
    beforeIsJapanese:true,
    beforeSub:'Adik laki-laki saya main game setiap hari.',
    afterLabel:'Menyoroti berlebihan / main game melulu (てばかりいます)',
    afterJa:'弟[おとうと]は勉強[べんきょう]もしないで、ゲームを==してばかりいます==。',
    afterSub:'Adik saya nggak belajar-belajar, kerjaannya main game melulu.',
   },
   breakdownTitle:'Bedah peran kalimat · V-て (aksi) + ばかり (melulu) + いる (keadaan)',
   tokens:[
    {ja:'勉強[べんきょう]もしないで、',role:'Hal yang diabaikan',literal:'tanpa belajar pun'},
    {ja:'ゲームをし==て==',role:'Aksi dominan (V-て)',literal:'bermain game'},
    {ja:'==ばかりいます==',role:'Terus-terusan / melulu',literal:'melakukan itu melulu',focus:true},
   ],
   contextSignals:['V-てばかりいる','遊[あそ]んでばかりいる (main melulu)','スマホを見[み]てばかりいる','〜ないで〜てばかりいる'],
  },
  formation:{
   heading:'Ubah kata kerja ke bentuk て, lalu tambahkan ばかりいる.',
   lead:'Hati-hati dengan **dua bentuk kembar** yang sering menjebak di JLPT N4: ==V-てばかりいる== (bentuk **て** = “melakukan itu melulu!”) vs ==V-たばかり== (G088, bentuk **た** = “baru saja melakukan”)! Beda satu huruf (`て` vs `た`), artinya langsung berubah total!',
   chainTitle:'V kamus → V-て / V-で → + ばかりいる / ばかりいます',
   chainKind:'transform',
   steps:[
    {form:'見[み]る · 遊[あそ]ぶ · 寝[ね]る',label:'Kegiatan yang terasa terlalu dominan'},
    {form:'見[み]て · 遊[あそ]んで · 寝[ね]て',label:'WAJIB bentuk て / で (bukan た!)'},
    {form:'==見[み]てばかりいる · 遊[あそ]んでばかりいます==',label:'Melakukan itu melulu',focus:true},
   ],
   tables:[
    {
     heading:'Variasi 〜てばかりいる & kembarannya Nばかり',
     headers:['Bentuk','Contoh kalimat','Nuansa'],
     rows:[
      {
       cells:['V-て + ==ばかりいる==','最近[さいきん]、仕事[しごと]でミスを==してばかりいます==。','Bisa dipakai untuk **kritik diri sendiri** (“Belakangan aku bikin salah melulu…”).'],
       jaCols:[1],
       badge:{text:'Verba (V-て)',tone:'mint'},
      },
      {
       cells:['Lampau (==〜てばかりいた==)','夏休[なつやす]みは家[いえ]でごろごろ==してばかりいました==。','Mengenang masa lalu: “Waktu libur musim panas kerjaanku rebahan melulu.”'],
       jaCols:[1],
       badge:{text:'Lampau',tone:'sky'},
      },
      {
       cells:['Nomina + ==ばかり== (N4 bonus!)','うちの子[こ]は野菜[やさい]を食[た]べないで、==お肉[にく]ばかり==食[た]べます。','Jika menempel pada nomina, pakai **Nばかり** (“makan daging melulu”)!'],
       jaCols:[1],
       badge:{text:'Nばかり',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Nuansa kritik / keluhan halus:** Karena **〜てばかりいる** mengandung penilaian subjektif bahwa sesuatu itu “terlalu banyak / kurang seimbang”, **hindari memakainya untuk memuji atasan atau orang lain secara tulus** (`部長[ぶちょう]は働[はたら]いてばかりいます` terdengar seperti mengeluh atasan gila kerja!). Biasanya dipakai untuk mengeluh ringan, menegur akrab, atau menertawakan kebiasaan diri sendiri.',
   qa:[
    {speaker:'A',ja:'週末[しゅうまつ]、どこかへ出[で]かけましたか。',translation:'Akhir pekan kemarin pergi jalan-jalan ke mana?'},
    {speaker:'B',ja:'いいえ、ずっと雨[あめ]だったので、部屋[へや]で動画[どうが]を==見[み]てばかりいました==。',translation:'Nggak, karena hujan terus, aku di kamar kerjaannya nonton video melulu.'},
   ],
  },
  examples:{
   heading:'Sangat ekspresif untuk curhat kebiasaan buruk, menegur adik/anak secara ringan, atau refleksi diri.',
   lead:'Sering sekali berpasangan dengan **〜ないで** (“tanpa melakukan X, malah Y melulu”), misalnya `宿題[しゅくだい]をしないで、スマホを見[み]てばかりいる`!',
   sentence:{
    label:'Kalimat · Keluhan tentang kebiasaan menatap ponsel',
    ja:'最近[さいきん]、夜[よる]遅[おそ]くまでスマホを==見[み]てばかりいます==。',
    translation:'Belakangan ini saya kerjaannya menatap ponsel melulu sampai larut malam.',
    note:'見[み]る → 見[み]て + ばかりいます (refleksi diri tentang kebiasaan yang berlebihan).',
   },
   dialogue:{
    label:'Percakapan · Orang tua mengobrol tentang kebiasaan anaknya',
    turns:[
     {speaker:'A',ja:'ケンくん、試験[しけん]の前[まえ]なのに勉強[べんきょう]してる？',translation:'Ken belajar nggak? Padahal kan bentar lagi ujian.'},
     {speaker:'B',ja:'それが全然[ぜんぜん]！部屋[へや]でマンガを==読[よ]んでばかりいる==んだよ。',translation:'Justru sama sekali nggak! Di kamar kerjaannya baca komik melulu.'},
    ],
    note:'読[よ]む → 読[よ]んで + ばかりいる (bentuk で + rasa kesal ringan).',
   },
   reading:{
    label:'Bacaan singkat · Resolusi mengurangi rebahan di hari libur',
    ja:'先月[せんげつ]まで、私[わたし]は休[やす]みの日[ひ]になると昼[ひる]まで==寝[ね]てばかりいました==。午後[ごご]はソファで甘[あま]いものを==食[た]べてばかりいた==ので、体[からだ]が重[おも]くなってしまいました。今月[こんげつ]からは朝[あさ]早[はや]く起[お]きて、少[すこ]しずつ散歩[さんぽ]をするようにしています。',
    translation:'Sampai bulan lalu, tiap hari libur kerjaan saya tidur melulu sampai siang. Siangnya saya makan makanan manis melulu di sofa, sampai badan terasa berat. Mulai bulan ini saya berusaha bangun pagi dan sedikit demi sedikit berjalan kaki.',
    note:'寝[ね]てばかりいました dan 食[た]べてばかりいた menekankan kebiasaan yang terasa berlebihan dan ingin diubah.',
   },
   comparison:{
    heading:'Perbandingan · V-てばかりいる (Melulu · G105) vs V-たばかり (Baru saja · G088)',
    columns:[
     {label:'V-てばかりいる (G105)',tone:'mint'},
     {label:'V-たばかり (G088)',tone:'sky'},
    ],
    rows:[
     {aspect:'Bentuk verba',cells:['**Bentuk て / で** (`遊[あそ]んでばかりいる`)','**Bentuk た / だ** (`食[た]べたばかり`)']},
     {aspect:'Arti inti',cells:['**Terus-terusan / melulu** melakukan satu hal (nada keluhan)','**Baru saja** selesai dilakukan (menurut rasa penutur)']},
     {aspect:'Contoh',ja:true,cells:['マンガを==読[よ]んでばかりいます==。','マンガを==読[よ]んだばかりです==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Gunakan bentuk て (bukan た!) untuk arti “melulu”!',
     wrong:'弟[おとうと]は毎日[まいにち]ゲームをしたばかりいます。',
     right:'弟[おとうと]は毎日[まいにち]ゲームを==してばかりいます==。',
     reason:'`したばかり` berarti “baru saja main” (dan tidak diikuti `います`). Untuk “main melulu”, wajib **bentuk て + ばかりいます**!',
    },
    {
     kind:'boundary',
     badge:'Pertahankan bentuk で pada verba akhiran む・ぶ・ぬ・ぐ (遊んでばかりいる)!',
     wrong:'テストの前[まえ]なのに、遊[あそ]んてばかりいてはいけません。',
     right:'テストの前[まえ]なのに、==遊[あそ]んでばかり==いてはいけません。',
     reason:'Bentuk sambung `遊[あそ]ぶ` adalah **遊[あそ]んで**, sehingga menjadi **遊[あそ]んでばかりいる**.',
    },
   ],
  },
  writing:{
   heading:'Akui satu kebiasaan kecil yang belakangan sering kamu lakukan melulu (seperti scroll HP, ngemil, atau begadang) memakai 〜てばかりいます!',
   prompt:'Tulis 1–2 kalimat memakai 最近[さいきん] / 休[やす]みの日[ひ]は + V-てばかりいます.',
   starter:'最近[さいきん]、（hal yang diabaikan）ないで、（kegiatan V-て）==ばかりいます==。',
   aids:[
    {ja:'スマホを見[み]てばかりいます',meaning:'menatap HP melulu'},
    {ja:'寝[ね]てばかりいます',meaning:'tidur melulu'},
    {ja:'遊[あそ]んでばかりいます',meaning:'bermain melulu'},
    {ja:'動画[どうが]を見[み]てばかりいます',meaning:'nonton video melulu'},
    {ja:'文句[もんく]を言[い]ってばかりいます',meaning:'mengeluh melulu'},
   ],
   placeholder:'Tulis kebiasaan berlebihanmu dengan 〜てばかりいます di sini…',
   rubric:[
    'Menggunakan bentuk て/で (bukan た) sebelum ばかりいる.',
    'Menyampaikan satu aktivitas yang terasa terlalu mendominasi waktu atau perhatian.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pola',value:'V-て / V-で + ==ばかりいる / ばかりいます==',isJa:true},
    {key:'Lampau',value:'V-て / V-で + ==ばかりいた / ばかりいました==',isJa:true},
    {key:'Pasangan khas',value:'〜ないで、〜==てばかりいる== (nggak X, malah Y melulu)',isJa:true},
    {key:'Awas kembar!',value:'==てばかりいる== (melulu) vs たばかり (baru saja · G088)',isJa:true},
   ],
   exceptionTitle:'Beda satu huruf: て vs た!',
   exceptionBody:'`読[よ]んでばかりいる` = baca itu melulu. `読[よ]んだばかり` = baru saja selesai baca. Juga hindari untuk pujian tulus karena bernuansa keluhan!',
   reminder:{ja:'勉強[べんきょう]しないで、ゲームを==してばかりいます==。',translation:'Tanpa belajar, kerjaannya main game melulu.'},
   relatedTitle:'Keluarga aspek & frekuensi',
   related:[
    {ja:'〜たばかり',meaning:'baru saja selesai (G088)'},
    {ja:'〜ている',meaning:'sedang berlangsung / kebiasaan netral'},
    {ja:'〜てしまう',meaning:'terlanjur / menyesal'},
   ],
  },
  practiceLead:'Gunakan V-て/V-で + ばかりいる untuk kegiatan yang terasa dilakukan melulu sampai mendominasi, dan jangan tertukar dengan V-たばかり (G088).',
 },
};
