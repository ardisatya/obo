export default {
 G007:{
  id:'G007',
  strandLabel:'Bentuk Kata Kerja & Sintaksis · Bentuk Volisional (意向形)',
  meaning:{
   heading:'Mengajak teman secara santai atau memutuskan sesuatu dalam hati.',
   lead:'Di N5 kamu sudah memakai **〜ましょう** untuk mengajak secara sopan. Nah, ==意向形[いこうけい]== (bentuk volisional) adalah **versi santainya**! Saat berbicara dengan teman akrab, artinya **“Ayo kita…”**; saat bergumam pada diri sendiri, artinya **“Ah, aku mau… saja deh!”** Bentuk ini juga menjadi fondasi pola niat seperti 〜ようと思[おも]う.',
   beforeAfter:{
    beforeLabel:'Ajakan sopan (〜ましょう)',
    beforeText:'先[さき]に駅[えき]へ行[い]きましょう。',
    beforeIsJapanese:true,
    beforeSub:'Ayo kita pergi ke stasiun duluan. (Sopan)',
    afterLabel:'Ajakan akrab (意向形)',
    afterJa:'先[さき]に駅[えき]へ==行[い]こう==。',
    afterSub:'Yuk kita ke stasiun duluan! (Akrab ke teman)',
   },
   breakdownTitle:'Bedah peran kalimat · verba berubah langsung di akhir',
   tokens:[
    {ja:'先[さき]に',role:'Urutan',literal:'lebih dulu'},
    {ja:'駅[えき]へ',role:'Tujuan',literal:'ke stasiun'},
    {ja:'==行[い]こう==',role:'Volisional (行[い]く → 行[い]こう)',literal:'ayo pergi!',focus:true},
   ],
   contextSignals:['一緒[いっしょ]に〜よう','〜ようか (mau … nggak?)','よし、〜よう！(oke, aku mau…!)'],
  },
  formation:{
   heading:'Ubah akhiran kata kerja menjadi ～おう atau ～よう.',
   lead:'Hafalkan 3 jalur konjugasi di bawah ini sekali saja karena bentuk volisional akan terus kamu pakai di N4 dan N3. Perhatikan dua verba tak beraturan: **する →** ==しよう== dan **来[く]る →** ==来[こ]よう==!',
   chainTitle:'Konjugasi cepat Grup 1 (baris う → baris お + う)',
   chainKind:'transform',
   steps:[
    {form:'行[い]く',label:'Bentuk kamus (bunyi ku)'},
    {form:'行[い]こ',label:'Geser ke baris お (ko)'},
    {form:'==行[い]こう==',label:'Tambah う → ayo pergi',focus:true},
   ],
   tables:[
    {
     heading:'Tabel konjugasi lengkap 意向形[いこうけい] (Grup 1, 2, 3)',
     headers:['Grup','Aturan','Contoh perubahan','Arti'],
     rows:[
      {
       cells:['Grup 1','Baris う → baris お + ==う==','行[い]く → ==行[い]こう== · 飲[の]む → ==飲[の]もう== · 待[ま]つ → ==待[ま]とう==','ayo pergi / minum / tunggu'],
       jaCols:[2],
       badge:{text:'u → o + う',tone:'mint'},
      },
      {
       cells:['Grup 2','Buang る + ==よう==','食[た]べる → ==食[た]べよう== · 見[み]る → ==見[み]よう==','ayo makan / lihat'],
       jaCols:[2],
      },
      {
       cells:['Grup 3 (khusus)','Hafal langsung','する → ==しよう== · 来[く]る → ==来[こ]よう==','ayo lakukan / datang'],
       jaCols:[2],
       badge:{text:'Tak beraturan',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Bentuk volisional berdiri sendiri terasa **santai / akrab**. Kepada guru, atasan, atau orang yang baru dikenal, tetap pakai **〜ましょう** (atau **〜ましょうか** untuk menawarkan).',
   qa:[
    {speaker:'A',ja:'おなかすいたね。何[なに]==食[た]べようか==。',translation:'Lapar nih. Mau makan apa ya?'},
    {speaker:'B',ja:'駅前[えきまえ]のカレー屋[や]に==行[い]こう==よ！',translation:'Yuk ke kedai kari depan stasiun!'},
   ],
  },
  examples:{
   heading:'Dipakai untuk mengajak teman sebaya maupun menyemangati diri sendiri.',
   lead:'Tambahkan **か** di belakang (**休[やす]もうか** = “Istirahat dulu yuk?”) agar ajakan terdengar lebih lembut seperti bertanya pendapat teman.',
   sentence:{
    label:'Kalimat · Ajakan santai ke teman',
    ja:'疲[つか]れたね。あそこのカフェで少[すこ]し==休[やす]もう==。',
    translation:'Capek ya. Yuk istirahat sebentar di kafe sana.',
    note:'休[やす]む (Grup 1, mu → mo + う) menjadi 休[やす]もう.',
   },
   dialogue:{
    label:'Percakapan · Merencanakan akhir pekan bersama teman',
    turns:[
     {speaker:'A',ja:'日曜日[にちようび]、天気[てんき]がいいらしいよ。公園[こうえん]へ==行[い]こうか==。',translation:'Katanya hari Minggu cerah lho. Mau ke taman nggak?'},
     {speaker:'B',ja:'いいね！お弁当[べんとう]も==作[つく]って行[い]こう==。',translation:'Boleh tuh! Ayo sekalian bikin bekal buat dibawa.'},
    ],
    note:'行[い]こうか meminta persetujuan halus; 作[つく]って行[い]こう menyetujui sambil mengusulkan ide tambahan.',
   },
   reading:{
    label:'Bacaan singkat · Monolog Rina sebelum ujian',
    ja:'来週[らいしゅう]は日本語[にほんご]のテストだ。今日[きょう]はスマホを見[み]ないで、まず漢字[かんじ]を二十個[にじゅっこ]==覚[おぼ]えよう==。それが終[お]わったら、問題集[もんだいしゅう]も一[ひと]つ==解[と]こう==。よし、今[いま]すぐ==始[はじ]めよう==！',
    translation:'Minggu depan ada tes bahasa Jepang. Hari ini tanpa lihat ponsel, pertama aku mau hafalkan dua puluh kanji dulu. Setelah selesai, aku mau kerjakan satu paket soal juga. Oke, mulai sekarang!',
    note:'Dalam monolog/buku harian, 意向形[いこうけい] mengekspresikan keputusan spontan untuk menyemangati diri sendiri.',
   },
   comparison:{
    heading:'Perbandingan · 意向形[いこうけい] vs 〜ましょう vs 〜ませんか',
    columns:[
     {label:'意向形[いこうけい] (行[い]こう)',tone:'mint'},
     {label:'〜ましょう (行[い]きましょう)',tone:'sky'},
     {label:'〜ませんか (行[い]きませんか)',tone:'sand'},
    ],
    rows:[
     {aspect:'Tingkat kesopanan',cells:['**Santai / akrab** (teman, keluarga)','**Sopan** (umum, guru, rekan kerja)','**Sopan & sangat halus**']},
     {aspect:'Nuansa mengajak',cells:['Antusias, langsung mengajak','Mengajak bersama dengan ramah','Memberi ruang lawan untuk menolak']},
     {aspect:'Contoh',ja:true,cells:['一緒[いっしょ]に==行[い]こう==！','一緒[いっしょ]に==行[い]きましょう==。','一緒[いっしょ]に==行[い]きませんか==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan tempel よう pada Grup 1',
     wrong:'一緒[いっしょ]にコーヒーを飲[の]むよう。',
     right:'一緒[いっしょ]にコーヒーを==飲[の]もう==。',
     reason:'よう hanya untuk Grup 2 (食[た]べよう, 見[み]よう). Verba Grup 1 mengubah bunyi akhir ke baris お + う (飲[の]む → 飲[の]もう).',
    },
    {
     kind:'boundary',
     badge:'Terlalu santai ke atasan / guru',
     wrong:'先生[せんせい]、そろそろ会議[かいぎ]を始[はじ]めよう。',
     right:'先生[せんせい]、そろそろ会議[かいぎ]を==始[はじ]めましょう==。',
     reason:'Kepada guru atau atasan, bentuk volisional polos terasa kurang sopan; selalu gunakan **〜ましょう** (atau 〜ましょうか).',
    },
   ],
  },
  writing:{
   heading:'Ajak temanmu melakukan satu kegiatan seru atau tulis tekad singkatmu hari ini.',
   prompt:'Tulis 1–2 kalimat memakai bentuk volisional (〜おう / 〜よう / しよう) dalam gaya santai ke teman atau catatan diri.',
   starter:'今日[きょう]は（kegiatan）を（意向形[いこうけい]）！',
   aids:[
    {ja:'行[い]こう',meaning:'ayo pergi'},
    {ja:'食[た]べよう',meaning:'ayo makan'},
    {ja:'勉強[べんきょう]しよう',meaning:'ayo belajar'},
    {ja:'休[やす]もうか',meaning:'istirahat yuk?'},
    {ja:'よし',meaning:'oke / mantap!'},
   ],
   placeholder:'Tulis ajakan santai atau tekadmu di sini…',
   rubric:[
    'Mengubah Grup 1 ke baris お + う, Grup 2 ke よう, dan する→しよう / 来[く]る→来[こ]よう dengan tepat.',
    'Dipakai dalam konteks akrab ke teman atau monolog diri sendiri.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Grup 1',value:'Baris う → お + ==う== (行[い]こう)',isJa:true},
    {key:'Grup 2',value:'Buang る + ==よう== (見[み]よう)',isJa:true},
    {key:'Grup 3',value:'する→==しよう== · 来[く]る→==来[こ]よう==',isJa:true},
    {key:'Register',value:'Kasual / Monolog diri'},
   ],
   exceptionTitle:'Ingat batas kesopanan',
   exceptionBody:'Jangan pakai **意向形[いこうけい]** langsung ke atasan atau guru—ganti dengan **〜ましょう**.',
   reminder:{ja:'ちょっと休憩[きゅうけい]==しようか==。',translation:'Kita istirahat sebentar yuk?'},
   relatedTitle:'Pola yang memakai 意向形[いこうけい]',
   related:[
    {ja:'〜ようと思[おも]う',meaning:'berniat / terpikir mau'},
    {ja:'〜ましょう',meaning:'versi sopan'},
    {ja:'〜つもりだ',meaning:'niat pribadi mantap'},
   ],
  },
  practiceLead:'Ubah kata kerja ke bentuk volisional sesuai golongannya (Grup 1 baris お+う, Grup 2 +よう, する→しよう, 来[く]る→来[こ]よう).',
 },

 G008:{
  id:'G008',
  strandLabel:'Kemampuan, Rencana & Niat · Niat yang Dipikirkan (ようと思う)',
  meaning:{
   heading:'Menyatakan rencana atau niat yang sedang kamu pikirkan.',
   lead:'Belum 100% resmi seperti jadwal kantor, tapi kamu sudah **terpikir mau melakukan sesuatu**? Pasangkan **bentuk volisional** dengan ==と思[おも]う==! Di percakapan, **と思[おも]います** terasa seperti keputusan yang baru muncul saat bicara, sedangkan ==と思[おも]っています== menunjukkan niat yang sudah kamu pertimbangkan sebelumnya.',
   beforeAfter:{
    beforeLabel:'Ajakan / gumaman spontan (意向形)',
    beforeText:'受付[うけつけ]を手伝[てつだ]おう。',
    beforeIsJapanese:true,
    beforeSub:'Ah, aku bantu meja registrasi deh.',
    afterLabel:'Menyampaikan niat dengan sopan (ようと思う)',
    afterJa:'受付[うけつけ]を==手伝[てつだ]おうと思[おも]います==。',
    afterSub:'Saya berniat / berpikir untuk membantu di meja registrasi.',
   },
   breakdownTitle:'Bedah peran kalimat · bentuk volisional + と思う',
   tokens:[
    {ja:'受付[うけつけ]を',role:'Objek tindakan',literal:'meja registrasi'},
    {ja:'手伝[てつだ]おう',role:'Bentuk volisional (意向形[いこうけい])',literal:'mau membantu'},
    {ja:'==と思[おも]います==',role:'“Berpikir / berniat”',literal:'saya pikir (mau)',focus:true},
   ],
   contextSignals:['これから (mulai sekarang)','今度[こんど] (lain kali)','〜ようと思[おも]っている','将来[しょうらい] (di masa depan)'],
  },
  formation:{
   heading:'Tempelkan と思[おも]う tepat di belakang bentuk volisional.',
   lead:'Jangan menambah よう lagi kalau kata kerjanya sudah diubah ke bentuk volisional! Perhatikan bedanya **と思[おも]います** (niat baru muncul, khusus orang pertama) dan **と思[おも]っています** (niat yang sudah lama dipikirkan—dan **wajib dipakai** untuk niat orang ketiga!).',
   chainTitle:'Bentuk kamus → Volisional → + と思う',
   chainKind:'transform',
   steps:[
    {form:'手伝[てつだ]う / 受[う]ける',label:'Bentuk kamus'},
    {form:'手伝[てつだ]おう / 受[う]けよう',label:'Bentuk volisional'},
    {form:'==＋ と思[おも]います / っています==',label:'Niat baru / niat yang dipegang',focus:true},
   ],
   tables:[
    {
     heading:'Membedakan と思[おも]います dan と思[おも]っています',
     headers:['Bentuk','Kapan dipakai','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['〜ようと==思[おも]います==','Niat baru terpikir saat bicara (diri sendiri)','今日[きょう]は早[はや]く==帰[かえ]ろうと思[おも]います==。','Hari ini saya pikir mau pulang lebih cepat.'],
       jaCols:[2],
      },
      {
       cells:['〜ようと==思[おも]っています==','Niat yang sudah direncanakan sebelumnya','来年[らいねん]日本[にほん]へ==行[い]こうと思[おも]っています==。','Saya sedang berencana pergi ke Jepang tahun depan.'],
       jaCols:[2],
       badge:{text:'Sangat umum',tone:'mint'},
      },
      {
       cells:['Orang ketiga','Wajib pakai ==と思[おも]っています==','リナさんは車[くるま]を==買[か]おうと思[おも]っています==。','Rina sedang berniat membeli mobil.'],
       jaCols:[2],
       badge:{text:'Orang ke-3',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Untuk membicarakan **niat orang lain** (Rina, kakak, teman), **jangan** memakai と思[おも]います—gunakan **と思[おも]っている / と思[おも]っています** (atau と思[おも]っているそうです).',
   qa:[
    {speaker:'A',ja:'夏休[なつやす]みは何[なに]をする予定[よてい]ですか。',translation:'Libur musim panas rencananya mau ngapain?'},
    {speaker:'B',ja:'田舎[いなか]へ==帰[かえ]ろうと思[おも]っています==。',translation:'Saya sedang berencana pulang ke kampung halaman.'},
   ],
  },
  examples:{
   heading:'Cara paling lembut dan alami untuk membagikan rencana pribadi di Jepang.',
   lead:'Karena memakai 思[おも]う (“berpikir”), ungkapan ini terasa **tidak kaku** dan tetap menyisakan ruang jika rencana berubah.',
   sentence:{
    label:'Kalimat · Menawarkan kontribusi di acara',
    ja:'受付[うけつけ]を==手伝[てつだ]おうと思[おも]います==。',
    translation:'Saya berniat untuk membantu di meja registrasi.',
    note:'手伝[てつだ]う → 手伝[てつだ]おう + と思[おも]います; sopan dan tidak terkesan memaksa.',
   },
   dialogue:{
    label:'Percakapan · Rekan kerja menjelang jam pulang',
    turns:[
     {speaker:'A',ja:'この後[あと]、どこか寄[よ]って帰[かえ]りますか。',translation:'Setelah ini mau mampir ke mana dulu sebelum pulang?'},
     {speaker:'B',ja:'スーパーで夕飯[ゆうはん]の材料[ざいりょう]を==買[か]って帰[かえ]ろうと思[おも]います==。',translation:'Saya pikir mau mampir beli bahan makan malam di supermarket.'},
    ],
    note:'買[か]って帰[かえ]ろうと思[おも]います menyampaikan rencana ringan sore itu.',
   },
   reading:{
    label:'Bacaan singkat · Rencana tahun depan Ken',
    ja:'今年[ことし]の十二月[じゅうにがつ]にJLPTのN4を==受[う]けようと思[おも]っています==。そのために、来月[らいげつ]から毎日[まいにち]三十分[さんじゅっぷん]ずつ読解[どっかい]を==練習[れんしゅう]しようと思[おも]います==。合格[ごうかく]できたら、日本[にほん]の大学[だいがく]も調[しら]べるつもりです。',
    translation:'Bulan Desember tahun ini saya berencana mengikuti JLPT N4. Demi itu, mulai bulan depan saya berniat berlatih membaca 30 menit tiap hari. Kalau lulus, saya juga berniat mencari tahu tentang universitas di Jepang.',
    note:'受[う]けようと思[おも]っています = rencana yang sudah dipikirkan sejak lama; 練習[れんしゅう]しようと思[おも]います = tekad baru yang muncul saat menulis.',
   },
   comparison:{
    heading:'Peta Pilih Cepat · Skala Kepastian Rencana Unit 02',
    columns:[
     {label:'〜ようと思[おも]う',tone:'mint'},
     {label:'〜つもりだ',tone:'sky'},
     {label:'〜予定[よてい]だ',tone:'neutral'},
     {label:'〜ことにする',tone:'sand'},
    ],
    rows:[
     {aspect:'Kadar kepastian',cells:['**Sedang dipikirkan** (fleksibel)','**Niat pribadi mantap**','**Agenda / jadwal tersusun**','**Keputusan tegas dipilih**']},
     {aspect:'Fokus utama',cells:['Gagasan / niat di benak','Tekad pribadi pembicara','Waktu / rencana resmi','Momen menetapkan pilihan']},
     {aspect:'Contoh',ja:true,cells:['日本[にほん]へ==行[い]こうと思[おも]っています==。','日本[にほん]へ==行[い]くつもりです==。','来月[らいげつ]日本[にほん]へ==行[い]く予定[よてい]です==。','日本[にほん]へ==行[い]くことにしました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan tambah よう ganda pada Grup 1',
     wrong:'先生[せんせい]に聞[き]くようと思[おも]います。',
     right:'先生[せんせい]に==聞[き]こうと思[おも]います==。',
     reason:'聞[き]く (Grup 1) sudah berbentuk volisional **聞[き]こう**—jangan tempelkan よう pada bentuk kamus.',
    },
    {
     kind:'boundary',
     badge:'Gunakan と思っています untuk orang ketiga',
     wrong:'妹[いもうと]は来年[らいねん]留学[りゅうがく]しようと思[おも]います。',
     right:'妹[いもうと]は来年[らいねん]留学[りゅうがく]==しようと思[おも]っています==。',
     reason:'と思[おも]います hanya menyatakan isi pikiran pembicara sendiri. Untuk niat orang ketiga, pakai **と思[おも]っています**.',
    },
   ],
  },
  writing:{
   heading:'Bagikan satu rencana yang sedang kamu pikirkan untuk minggu atau bulan depan.',
   prompt:'Tulis 1–2 kalimat memakai V-volisional + と思[おも]っています (atau と思[おも]います).',
   starter:'来月[らいげつ]、（objek）を（意向形[いこうけい]）==と思[おも]っています==。',
   aids:[
    {ja:'行[い]こう',meaning:'mau pergi'},
    {ja:'始[はじ]めよう',meaning:'mau mulai'},
    {ja:'受[う]けよう',meaning:'mau ikut (ujian)'},
    {ja:'買[か]おう',meaning:'mau beli'},
    {ja:'思[おも]っています',meaning:'sedang berencana'},
   ],
   placeholder:'Tulis rencana yang sedang kamu pikirkan di sini…',
   rubric:[
    'Kata kerja sebelum と思[おも]う sudah berbentuk volisional yang benar.',
    'Memakai と思[おも]っています untuk rencana yang sudah dipikirkan atau niat orang ketiga.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Niat baru',value:'V (意向形[いこうけい]) + ==と思[おも]います==',isJa:true},
    {key:'Niat dipegang',value:'V (意向形[いこうけい]) + ==と思[おも]っています==',isJa:true},
    {key:'Orang ke-3',value:'Wajib pakai ==と思[おも]っています==',isJa:true},
    {key:'Register',value:'Lisan & Tulisan'},
   ],
   exceptionTitle:'Jangan pakai bentuk kamus + と思う',
   exceptionBody:'**行[い]くと思[おも]います** artinya “Saya kira (dia) akan pergi” (**dugaan**), sedangkan **行[い]こうと思[おも]います** artinya “Saya **berniat** pergi”!',
   reminder:{ja:'週末[しゅうまつ]は映画[えいが]を==見[み]ようと思[おも]っています==。',translation:'Akhir pekan ini saya berencana menonton film.'},
   relatedTitle:'Keluarga pola rencana & niat',
   related:[
    {ja:'〜つもりだ',meaning:'niat mantap'},
    {ja:'〜予定[よてい]だ',meaning:'jadwal tersusun'},
    {ja:'〜ことにする',meaning:'memutuskan sendiri'},
   ],
  },
  practiceLead:'Pastikan verba sebelum と思[おも]う berbentuk volisional (bukan kamus yang berarti dugaan) dan pilih と思[おも]います vs と思[おも]っています sesuai konteks.',
 },

 G009:{
  id:'G009',
  strandLabel:'Kemampuan, Rencana & Niat · Niat Pribadi (つもりだ)',
  meaning:{
   heading:'Menyatakan niat pribadi yang sudah cukup mantap.',
   lead:'Kalau rencana di benakmu sudah cukup bulat—lebih yakin daripada sekadar “terpikir” (`〜ようと思[おも]う`)—pakailah ==〜つもりだ== (**〜つもりです**)! Pola ini juga sangat enak dipakai dalam bentuk negatif (**行[い]かないつもりです** = “Saya berniat untuk tidak pergi”).',
   beforeAfter:{
    beforeLabel:'Sekadar terpikir (ようと思う)',
    beforeText:'ボランティアに参加[さんか]しようと思[おも]います。',
    beforeIsJapanese:true,
    beforeSub:'Saya terpikir mau ikut kegiatan sukarela.',
    afterLabel:'Niat pribadi lebih mantap (つもりです)',
    afterJa:'土曜日[どようび]のボランティアに==参加[さんか]するつもりです==。',
    afterSub:'Saya berniat (sudah berencana) ikut kegiatan sukarela hari Sabtu.',
   },
   breakdownTitle:'Bedah peran kalimat · V bentuk biasa + つもりです',
   tokens:[
    {ja:'土曜日[どようび]のボランティアに',role:'Target acara',literal:'pada kegiatan sukarela Sabtu'},
    {ja:'参加[さんか]する',role:'V kamus (bentuk biasa)',literal:'ikut serta'},
    {ja:'==つもりです==',role:'Niat mantap',literal:'berniat untuk',focus:true},
   ],
   contextSignals:['〜するつもりです','〜ないつもりです','そのつもりです (memang niatnya begitu)','〜つもりでした (tadinya berniat)'],
  },
  formation:{
   heading:'Sambungkan bentuk kamus atau bentuk ない ke つもりだ.',
   lead:'**つもり** berperilaku seperti nomina, sehingga penutup sopannya **つもりです** dan lampaunya **つもりでした** (“tadinya saya berniat…”, sering dipakai saat rencana batal!). Untuk menyangkal niat, lebih umum menaruh negatif di verbanya: **V-ない + つもりです**.',
   chainTitle:'Sambungan positif & negatif 〜つもりだ',
   chainKind:'transform',
   steps:[
    {form:'V 辞書形[じしょけい] / ない形[けい]',label:'参加[さんか]する · 買[か]わない'},
    {form:'＋ ==つもり==',label:'参加[さんか]するつもり · 買[か]わないつもり'},
    {form:'==です / でした==',label:'Niat kini / niat yang batal',focus:true},
   ],
   tables:[
    {
     heading:'Tiga bentuk penting 〜つもりだ',
     headers:['Maksud','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Niat melakukan','V kamus + ==つもりです==','大学[だいがく]を卒業[そつぎょう]したら、日本[にほん]で==働[はたら]くつもりです==。','Setelah lulus kuliah, saya berniat bekerja di Jepang.'],
       jaCols:[2],
       badge:{text:'Positif',tone:'mint'},
      },
      {
       cells:['Niat tidak melakukan','V-ない + ==つもりです==','今年[ことし]は新[あたら]しい服[ふく]を==買[か]わないつもりです==。','Tahun ini saya berniat tidak membeli baju baru.'],
       jaCols:[2],
       badge:{text:'Negatif',tone:'sand'},
      },
      {
       cells:['Tadinya berniat (batal)','V kamus + ==つもりでした==','早[はや]く起[お]きる==つもりでしたが==、寝坊[ねぼう]しました。','Tadinya saya berniat bangun pagi, tapi malah kesiangan.'],
       jaCols:[2],
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Hindari menanyakan rencana **atasan atau guru** secara langsung dengan **〜つもりですか** karena bisa terdengar seperti menginterogasi (“Memangnya Bapak berniat apa?”). Ke atasan, lebih sopan memakai **〜ご予定[よてい]ですか**.',
   qa:[
    {speaker:'A',ja:'連休[れんきゅう]はどこかへ行[い]く==つもりですか==。',translation:'Libur panjang nanti kamu berniat pergi ke suatu tempat?'},
    {speaker:'B',ja:'いいえ、どこへも==行[い]かないつもりです==。家[いえ]でゆっくりします。',translation:'Enggak, saya berniat tidak pergi ke mana-mana. Mau santai di rumah.'},
   ],
  },
  examples:{
   heading:'Jelas, lugas, dan sangat berguna saat menyatakan tekad maupun rencana yang batal.',
   lead:'Perhatikan bentuk lampau **〜つもりでした** di contoh bacaan—sangat sering keluar di percakapan maupun soal JLPT N4!',
   sentence:{
    label:'Kalimat · Niat ikut kegiatan',
    ja:'土曜日[どようび]のボランティア活動[かつどう]に==参加[さんか]するつもりです==。',
    translation:'Saya berniat ikut kegiatan sukarela hari Sabtu.',
    note:'参加[さんか]する (bentuk kamus) menempel langsung ke つもりです tanpa の.',
   },
   dialogue:{
    label:'Percakapan · Sesama teman tentang belajar',
    turns:[
     {speaker:'A',ja:'試験[しけん]が終[お]わったら、アルバイトを増[ふ]やしますか。',translation:'Kalau ujian selesai, mau tambah jam kerja paruh waktu?'},
     {speaker:'B',ja:'はい、貯金[ちょきん]したいので週[しゅう]に四日[よっか]==働[はたら]くつもりです==。',translation:'Iya, karena mau menabung, saya berniat kerja empat hari seminggu.'},
    ],
    note:'Sesama teman/rekan setara, bertanya dengan つもりですか tetap alami dan ramah.',
   },
   reading:{
    label:'Bacaan singkat · Rencana akhir pekan yang berubah',
    ja:'本当[ほんとう]は今日[きょう]、友達[ともだち]と山[やま]へ==行[い]くつもりでした==。でも、朝[あさ]から強[つよ]い雨[あめ]が降[ふ]っていたので、中止[ちゅうし]になりました。次[つぎ]の晴[は]れた日曜日[にちようび]にまた==行[い]くつもりです==。',
    translation:'Sebenarnya hari ini saya berniat pergi ke gunung bersama teman. Namun karena sejak pagi hujan deras, acaranya dibatalkan. Pada hari Minggu cerah berikutnya saya tetap berniat pergi lagi.',
    note:'行[い]くつもりでした = niat awal yang tidak terwujud; 行[い]くつもりです = niat baru ke depan.',
   },
   comparison:{
    heading:'Perbandingan · 〜つもりだ (niat pribadi) vs 〜予定[よてい]だ (jadwal tersusun)',
    columns:[
     {label:'〜つもりだ',tone:'mint'},
     {label:'〜予定[よてい]だ',tone:'sky'},
    ],
    rows:[
     {aspect:'Sumber rencana',cells:['**Kehendak / tekad pribadi** pembicara','**Jadwal / agenda** (bisa pribadi, tim, atau acara resmi)']},
     {aspect:'Sambungan dengan Nomina',cells:['Tidak bisa langsung `N のつもり` untuk jadwal','Bisa **`N の予定[よてい]だ`** (会議[かいぎ]の予定[よてい]です)']},
     {aspect:'Contoh',ja:true,cells:['明日[あした]は早[はや]く==起[お]きるつもりです==。','会議[かいぎ]は十時[じゅうじ]に==始[はじ]まる予定[よてい]です==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai bentuk ます sebelum つもり',
     wrong:'来週[らいしゅう]、祖母[そぼ]の家[いえ]へ行[い]きますつもりです。',
     right:'来週[らいしゅう]、祖母[そぼ]の家[いえ]へ==行[い]くつもりです==。',
     reason:'Kata kerja sebelum つもり harus **bentuk biasa** (kamus 行[い]く atau negatif 行[い]かない), bukan bentuk ます.',
    },
    {
     kind:'boundary',
     badge:'Jangan pakai untuk jadwal acara/kereta',
     wrong:'電車[でんしゃ]は三時[さんじ]に到着[とうちゃく]するつもりです。',
     right:'電車[でんしゃ]は三時[さんじ]に==到着[とうちゃく]する予定[よてい]です==。',
     reason:'Kereta tidak punya “niat pribadi”. Untuk jadwal acara, transportasi, atau agenda resmi, pakai **〜予定[よてい]です**.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu niat mantapmu (atau niat yang sengaja tidak ingin kamu lakukan) bulan ini.',
   prompt:'Tulis 1–2 kalimat memakai V kamus / V-ない + つもりです.',
   starter:'今月[こんげつ]は（objek）を（V kamus / V-ない）==つもりです==。',
   aids:[
    {ja:'参加[さんか]する',meaning:'ikut serta'},
    {ja:'貯金[ちょきん]する',meaning:'menabung'},
    {ja:'買[か]わない',meaning:'tidak membeli'},
    {ja:'つもりでした',meaning:'tadinya berniat'},
   ],
   placeholder:'Tulis niat pribadimu di sini…',
   rubric:[
    'Verba sebelum つもり memakai bentuk kamus atau bentuk ない biasa.',
    'Menyatakan niat pribadi pelaku yang bernyawa, bukan jadwal benda atau acara resmi.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positif',value:'V kamus + ==つもりです==',isJa:true},
    {key:'Negatif',value:'V-ない + ==つもりです==',isJa:true},
    {key:'Batal',value:'V kamus + ==つもりでした==',isJa:true},
    {key:'Register',value:'Lisan & Tulisan'},
   ],
   exceptionTitle:'Etiket bertanya',
   exceptionBody:'Hindari bertanya **〜つもりですか** langsung ke atasan/guru (terkesan menuntut); gunakan **ご予定[よてい]ですか**.',
   reminder:{ja:'来年[らいねん]はもっと本[ほん]を==読[よ]むつもりです==。',translation:'Tahun depan saya berniat membaca lebih banyak buku.'},
   relatedTitle:'Keluarga pola rencana & niat',
   related:[
    {ja:'〜ようと思[おも]う',meaning:'sedang terpikir'},
    {ja:'〜予定[よてい]だ',meaning:'jadwal tersusun'},
    {ja:'〜ことにする',meaning:'memutuskan sendiri'},
   ],
  },
  practiceLead:'Gunakan bentuk kamus atau bentuk ない sebelum つもり, dan bedakan niat pribadi (つもりだ) dari jadwal objektif (予定[よてい]だ).',
 },

 G010:{
  id:'G010',
  strandLabel:'Kemampuan, Rencana & Niat · Agenda Terjadwal (予定だ)',
  meaning:{
   heading:'Menyampaikan jadwal acara atau agenda yang sudah disusun secara objektif.',
   lead:'Saat mengumumkan **jam mulai rapat**, **jadwal keberangkatan pesawat**, atau **agenda perjalanan yang sudah tersusun rapi**, bahasa Jepang memakai ==〜予定[よてい]だ== (**〜予定[よてい]です**). Berbeda dari つもりだ yang personal, **予定[よてい]だ** terdengar **informatif, netral, dan siap dibagikan ke orang lain**.',
   beforeAfter:{
    beforeLabel:'Niat pribadi (つもりです)',
    beforeText:'九時[くじ]に準備[じゅんび]を始[はじ]めるつもりです。',
    beforeIsJapanese:true,
    beforeSub:'Saya berniat mulai persiapan jam sembilan. (Personal)',
    afterLabel:'Jadwal resmi / tersusun (予定です)',
    afterJa:'日曜日[にちようび]は午前[ごぜん]九時[くじ]に準備[じゅんび]を==始[はじ]める予定[よてい]です==。',
    afterSub:'Hari Minggu dijadwalkan mulai persiapan pukul sembilan pagi.',
   },
   breakdownTitle:'Bedah peran kalimat · V kamus / N の + 予定です',
   tokens:[
    {ja:'日曜日[にちようび]は午前[ごぜん]九時[くじ]に',role:'Slot waktu jadwal',literal:'hari Minggu jam 9 pagi'},
    {ja:'準備[じゅんび]を始[はじ]める',role:'Agenda (V kamus)',literal:'mulai persiapan'},
    {ja:'==予定[よてい]です==',role:'Penanda jadwal',literal:'dijadwalkan',focus:true},
   ],
   contextSignals:['〜時[じ]に (pada jam…)','来週[らいしゅう] / 来月[らいげつ]','出発[しゅっぱつ]の予定[よてい]','変更[へんこう]になる可能性[かのうせい]'],
  },
  formation:{
   heading:'Tempelkan 予定[よてい]だ pada kata kerja kamus atau nomina ditambah の.',
   lead:'Ini jebakan sambungan klasik JLPT N4: setelah **kata kerja** **TIDAK pakai の** (**始[はじ]める予定[よてい]です**), sedangkan setelah **kata benda** **WAJIB pakai の** (**出張[しゅっちょう]の予定[よてい]です** = “dijadwalkan dinas luar kota”).',
   chainTitle:'Dua jalur sambungan 〜予定だ',
   chainKind:'formula',
   steps:[
    {form:'V 辞書形[じしょけい] / ない形[けい]',label:'始[はじ]める · 休[やす]まない (tanpa の!)'},
    {form:'N + ==の==',label:'会議[かいぎ]の · 出張[しゅっちょう]の (pakai の!)'},
    {form:'==予定[よてい]です==',label:'Dijadwalkan …',focus:true},
   ],
   tables:[
    {
     heading:'Matriks sambungan 〜予定[よてい]だ (Verba vs Nomina)',
     headers:['Kelas kata','Aturan sambung','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Verba (positif)','V kamus + ==予定[よてい]です==','飛行機[ひこうき]は十時[じゅうじ]に==着[つ]く予定[よてい]です==。','Pesawat dijadwalkan tiba pukul sepuluh.'],
       jaCols:[2],
       badge:{text:'Tanpa の',tone:'mint'},
      },
      {
       cells:['Verba (negatif)','V-ない + ==予定[よてい]です==','明日[あした]は会議[かいぎ]を==開[ひら]かない予定[よてい]です==。','Besok dijadwalkan tidak mengadakan rapat.'],
       jaCols:[2],
      },
      {
       cells:['Nomina (acara/waktu)','N + ==の予定[よてい]です==','来週[らいしゅう]は大阪[おおさか]へ==出張[しゅっちょう]の予定[よてい]です==。','Minggu depan ada jadwal dinas ke Osaka.'],
       jaCols:[2],
       badge:{text:'Wajib の',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** **予定[よてい]だ** cocok untuk hal yang **bisa direncanakan/dijadwalkan** (rapat, perjalanan, pengumuman, kedatangan kereta). Jangan dipakai untuk cuaca atau kejadian alami yang tidak bisa dijadwalkan (“Besok dijadwalkan hujan” ✗).',
   qa:[
    {speaker:'A',ja:'イベントは何時[なんじ]に==終[お]わる予定[よてい]ですか==。',translation:'Acaranya dijadwalkan selesai jam berapa?'},
    {speaker:'B',ja:'午後[ごご]四時[よじ]ごろに==終[お]わる予定[よてい]です==。',translation:'Dijadwalkan selesai sekitar pukul empat sore.'},
   ],
  },
  examples:{
   heading:'Bahasa wajib untuk dunia kerja, perjalanan, pengumuman, dan koordinasi tim.',
   lead:'Perhatikan juga sapaan sopan **ご予定[よてい]** saat menanyakan jadwal atasan atau tamu.',
   sentence:{
    label:'Kalimat · Jadwal persiapan acara',
    ja:'日曜日[にちようび]は午前[ごぜん]九時[くじ]に準備[じゅんび]を==始[はじ]める予定[よてい]です==。',
    translation:'Hari Minggu persiapan dijadwalkan dimulai pukul sembilan pagi.',
    note:'始[はじ]める langsung diikuti 予定[よてい]です tanpa の.',
   },
   dialogue:{
    label:'Percakapan · Koordinasi kantor',
    turns:[
     {speaker:'A',ja:'来週[らいしゅう]の火曜日[かようび]、午後[ごご]は==ご予定[よてい]==がありますか。',translation:'Selasa depan siang apakah Anda ada jadwal?'},
     {speaker:'B',ja:'二時[にじ]からお客様[きゃくさま]と==打[う]ち合[あ]わせの予定[よてい]です==。',translation:'Dari jam dua ada jadwal rapat dengan klien.'},
    ],
    note:'打[う]ち合[あ]わせ adalah nomina sehingga membutuhkan の sebelum 予定[よてい]です.',
   },
   reading:{
    label:'Bacaan singkat · Rencana perjalanan ke Kyoto',
    ja:'今度[こんど]の週末[しゅうまつ]、一泊二日[いっぱくふつか]で京都[きょうと]へ==旅行[りょこう]する予定[よてい]です==。一日目[いちにちめ]はお寺[てら]を回[まわ]って、二日目[ふつかめ]は嵐山[あらしやま]へ==行[い]く予定[よてい]です==。夜[よる]八時[はちじ]の新幹線[しんかんせん]で帰[かえ]る==予定[よてい]==なので、お土産[みやげ]は夕方[ゆうがた]までに見[み]つけます。',
    translation:'Akhir pekan ini saya dijadwalkan berwisata ke Kyoto selama dua hari satu malam. Hari pertama berkeliling kuil, lalu hari kedua dijadwalkan pergi ke Arashiyama. Karena jadwal pulang dengan Shinkansen jam delapan malam, oleh-oleh akan saya cari sebelum sore.',
    note:'Di tengah kalimat sebelum なので, 予定[よてい]だ berubah menjadi 予定[よてい]なので (mengikuti pola nomina).',
   },
   comparison:{
    heading:'Perbandingan · 〜予定[よてい]だ vs 〜つもりだ vs 〜ことになる',
    columns:[
     {label:'〜予定[よてい]だ',tone:'mint'},
     {label:'〜つもりだ',tone:'sky'},
     {label:'〜ことになる',tone:'sand'},
    ],
    rows:[
     {aspect:'Fokus utama',cells:['**Susunan jadwal / agenda** objektif','**Niat / kehendak pribadi**','**Hasil ketetapan / aturan** baru']},
     {aspect:'Bisa untuk acara/kereta?',cells:['**Ya** (sangat alami)','**Tidak** (hanya makhluk bernyawa)','**Ya** (hasil keputusan panitia/situasi)']},
     {aspect:'Contoh',ja:true,cells:['三時[さんじ]に==出発[しゅっぱつ]する予定[よてい]です==。','三時[さんじ]に==出発[しゅっぱつ]するつもりです==。','三時[さんじ]に==出発[しゅっぱつ]することになりました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan sisipkan の setelah kata kerja',
     wrong:'九時[くじ]に駅[えき]へ集[あつ]まるの予定[よてい]です。',
     right:'九時[くじ]に駅[えき]へ==集[あつ]まる予定[よてい]です==。',
     reason:'Partikel **の** hanya dipakai setelah **nomina** (会議[かいぎ]の予定[よてい]です). Kata kerja menempel langsung ke 予定[よてい]です.',
    },
    {
     kind:'boundary',
     badge:'Jangan lupa の setelah nomina',
     wrong:'明日[あした]は出張[しゅっちょう]予定[よてい]です。',
     right:'明日[あした]は==出張[しゅっちょう]の予定[よてい]です==。',
     reason:'Dalam kalimat lengkap, hubungkan nomina acara (出張[しゅっちょう], 会議[かいぎ], 休[やす]み) dengan **の** sebelum 予定[よてい]です.',
    },
   ],
  },
  writing:{
   heading:'Tulis jadwal singkatmu untuk akhir pekan atau minggu depan.',
   prompt:'Tulis 1–2 kalimat dengan V kamus + 予定[よてい]です dan/atau N + の予定[よてい]です.',
   starter:'来週[らいしゅう]は（waktu）に（V kamus / N の）==予定[よてい]です==。',
   aids:[
    {ja:'出発[しゅっぱつ]する',meaning:'berangkat'},
    {ja:'会議[かいぎ]の予定[よてい]',meaning:'jadwal rapat'},
    {ja:'旅行[りょこう]の予定[よてい]',meaning:'jadwal wisata'},
    {ja:'終[お]わる予定[よてい]',meaning:'dijadwalkan selesai'},
   ],
   placeholder:'Tulis jadwal rencanamu di sini…',
   rubric:[
    'Tidak menyelipkan の setelah kata kerja (V kamus + 予定[よてい]です).',
    'Menyelipkan の setelah nomina (N の予定[よてい]です).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verba',value:'V kamus / V-ない + ==予定[よてい]です==',isJa:true},
    {key:'Nomina',value:'N + ==の予定[よてい]です==',isJa:true},
    {key:'Tanya sopan',value:'==ご予定[よてい]==はいかがですか',isJa:true},
    {key:'Register',value:'Sopan / Bisnis & Harian'},
   ],
   exceptionTitle:'Cek の setelah V vs N',
   exceptionBody:'**V + 予定[よてい]です** (tanpa の) vs **N + の予定[よてい]です** (wajib の). Jangan tertukar!',
   reminder:{ja:'飛行機[ひこうき]は五時[ごじ]に==着[つ]く予定[よてい]です==。',translation:'Pesawat dijadwalkan tiba pukul lima.'},
   relatedTitle:'Keluarga pola rencana & niat',
   related:[
    {ja:'〜つもりだ',meaning:'niat pribadi'},
    {ja:'〜ことにする',meaning:'memutuskan sendiri'},
    {ja:'〜ことになる',meaning:'hasil ketetapan'},
   ],
  },
  practiceLead:'Perhatikan sambungan V kamus (tanpa の) vs Nomina (pakai の) sebelum 予定[よてい]だ, dan bedakan jadwal tersusun dari niat pribadi.',
 },

 G011:{
  id:'G011',
  strandLabel:'Kemampuan, Rencana & Niat · Keputusan Sendiri (ことにする)',
  meaning:{
   heading:'Menyatakan keputusan yang kamu pilih dan tetapkan sendiri.',
   lead:'Setelah menimbang-nimbang beberapa pilihan lalu akhirnya kamu mantap memutuskan—“Oke, aku putuskan ambil kelas pagi!” atau “Aku putuskan tidak beli dulu”—pakailah ==〜ことにする==! Bentuk ==〜ことにしました== sangat sering dipakai untuk mengumumkan keputusan yang baru saja kamu ketok palu, meski pelaksanaannya masih besok atau bulan depan.',
   beforeAfter:{
    beforeLabel:'Masih mempertimbangkan (ようと思う)',
    beforeText:'受付[うけつけ]を手伝[てつだ]おうと思[おも]います。',
    beforeIsJapanese:true,
    beforeSub:'Saya terpikir mau bantu meja registrasi.',
    afterLabel:'Sudah diputuskan sendiri (ことにしました)',
    afterJa:'受付[うけつけ]を==手伝[てつだ]うことにしました==。',
    afterSub:'Saya memutuskan untuk membantu di meja registrasi.',
   },
   breakdownTitle:'Bedah peran kalimat · V bentuk biasa + ことにしました',
   tokens:[
    {ja:'受付[うけつけ]を',role:'Objek',literal:'meja registrasi'},
    {ja:'手伝[てつだ]う',role:'Pilihan aksi (V kamus)',literal:'membantu'},
    {ja:'==ことにしました==',role:'Keputusan aktif pelaku',literal:'saya putuskan',focus:true},
   ],
   contextSignals:['いろいろ考[かんが]えて','悩[なや]んだ結果[けっか]','〜ことにしました','〜ないことにしました'],
  },
  formation:{
   heading:'Sambungkan bentuk kamus atau bentuk ない ke ことにする.',
   lead:'Gunakan **〜ことにします** saat menetapkan pilihan tepat di momen berbicara (mis. memilih menu atau langkah sekarang), dan **〜ことにしました** untuk melaporkan keputusan yang **sudah kamu ambil** (termasuk keputusan baru saja).',
   chainTitle:'Sambungan keputusan positif & negatif',
   chainKind:'transform',
   steps:[
    {form:'V 辞書形[じしょけい] / ない形[けい]',label:'行[い]く · 買[か]わない'},
    {form:'＋ こと',label:'行[い]くこと · 買[か]わないこと'},
    {form:'==にします / にしました==',label:'Memutuskan / telah memutuskan',focus:true},
   ],
   tables:[
    {
     heading:'Tiga variasi penting 〜ことにする',
     headers:['Maksud','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Sudah diputuskan','V kamus + ==ことにしました==','来年[らいねん]日本[にほん]へ==留学[りゅうがく]することにしました==。','Saya memutuskan untuk kuliah di Jepang tahun depan.'],
       jaCols:[2],
       badge:{text:'Paling sering',tone:'mint'},
      },
      {
       cells:['Memutuskan tidak melakukan','V-ない + ==ことにしました==','高[たか]すぎるので、その時計[とけい]は==買[か]わないことにしました==。','Karena terlalu mahal, saya memutuskan tidak membeli jam itu.'],
       jaCols:[2],
       badge:{text:'Negatif',tone:'sand'},
      },
      {
       cells:['Menetapkan saat ini juga','V kamus + ==ことにします==','もう遅[おそ]いので、今日[きょう]はここで==帰[かえ]ることにします==。','Karena sudah malam, hari ini saya putuskan pulang sekarang saja.'],
       jaCols:[2],
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Untuk memilih **kata benda** (mis. memesan kopi di kafe), kamu tidak perlu こと—cukup pakai **N にします** (`コーヒーにします`). Pakai **V ことにする** khusus untuk memilih **tindakan (kata kerja)**.',
   qa:[
    {speaker:'A',ja:'夏休[なつやす]みの旅行[りょこう]、どこへ行[い]くか決[き]まりましたか。',translation:'Libur musim panas sudah diputuskan mau ke mana?'},
    {speaker:'B',ja:'はい、家族[かぞく]と話[はな]し合[あ]って北海道[ほっかいどう]へ==行[い]くことにしました==。',translation:'Iya, setelah berdiskusi dengan keluarga, kami memutuskan pergi ke Hokkaido.'},
   ],
  },
  examples:{
   heading:'Tegas namun alami saat membagikan keputusan pribadi maupun keputusan kelompokmu.',
   lead:'Perhatikan bahwa **ことにしました** (lampau) tidak berarti tindakannya sudah lewat—yang sudah lewat adalah **momen mengambil keputusannya**!',
   sentence:{
    label:'Kalimat · Mengambil peran di acara',
    ja:'受付[うけつけ]を==手伝[てつだ]うことにしました==。',
    translation:'Saya memutuskan untuk membantu di meja registrasi.',
    note:'Menegaskan bahwa keputusan itu lahir dari pilihan sadar pembicara sendiri.',
   },
   dialogue:{
    label:'Percakapan · Memutuskan pilihan saat belanja',
    turns:[
     {speaker:'A',ja:'さっき見[み]たスニーカー、買[か]いますか。',translation:'Sepatu kets yang kita lihat tadi jadi dibeli?'},
     {speaker:'B',ja:'うーん、サイズが少[すこ]しきつかったので、==買[か]わないことにしました==。',translation:'Hmm, karena ukurannya agak sempit, saya putuskan tidak jadi beli.'},
    ],
    note:'買[か]わないことにしました sangat natural untuk menyatakan batal memilih sesuatu.',
   },
   reading:{
    label:'Bacaan singkat · Memilih cara berangkat kerja',
    ja:'新[あたら]しい会社[かいしゃ]は家[いえ]から自転車[じてんしゃ]で二十分[にじゅっぷん]くらいです。最初[さいしょ]は電車[でんしゃ]で通[かよ]うつもりでしたが、駅[えき]がとても込[こ]むので、自転車[じてんしゃ]で==通[かよ]うことにしました==。雨[あめ]の日[ひ]だけはバスに==乗[の]ることにします==。',
    translation:'Kantor baru jaraknya sekitar dua puluh menit naik sepeda dari rumah. Awalnya saya berniat naik kereta, tetapi karena stasiun sangat padat, saya memutuskan berangkat naik sepeda. Khusus di hari hujan, saya putuskan naik bus saja.',
    note:'通[かよ]うことにしました = keputusan yang sudah ditetapkan; 乗[の]ることにします = pilihan situasional.',
   },
   comparison:{
    heading:'Perbandingan · 〜ことにする vs 〜ことになる',
    columns:[
     {label:'〜ことにする (aktif memilih)',tone:'mint'},
     {label:'〜ことになる (hasil ketetapan)',tone:'sky'},
    ],
    rows:[
     {aspect:'Siapa yang disorot?',cells:['**Pelaku sendiri** yang memilih / memutuskan','**Hasil ketetapan** (aturan luar, situasi, atau hasil rapat)']},
     {aspect:'Nuansa rasa',cells:['Tegas, proaktif (“Saya putuskan…”)','Objektif, sopan/rendah hati (“Akhirnya ditetapkan…”)']},
     {aspect:'Contoh',ja:true,cells:['来月[らいげつ]東京[とうきょう]へ==引[ひ]っ越[こ]すことにしました==。','来月[らいげつ]東京[とうきょう]へ==引[ひ]っ越[こ]すことになりました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai bentuk ます sebelum こと',
     wrong:'明日[あした]は家[いえ]で休[やす]みますことにしました。',
     right:'明日[あした]は家[いえ]で==休[やす]むことにしました==。',
     reason:'Sebelum こと wajib **bentuk biasa** (休[やす]む atau 休[やす]まない), bukan bentuk sopan ます.',
    },
    {
     kind:'boundary',
     badge:'Tertukar dengan keputusan perusahaan/luar (ことになる)',
     wrong:'会社[かいしゃ]の命令[めいれい]で、来月[らいげつ]大阪[おおさか]へ転勤[てんきん]することにしました。',
     right:'会社[かいしゃ]の命令[めいれい]で、来月[らいげつ]大阪[おおさか]へ==転勤[てんきん]することになりました==。',
     reason:'Karena mutasi berasal dari perintah perusahaan (bukan pilihan pribadi), pakai **ことになりました**.',
    },
   ],
  },
  writing:{
   heading:'Ceritakan satu keputusan yang baru kamu ambil minggu ini.',
   prompt:'Tulis 1–2 kalimat dengan V kamus / V-ない + ことにしました beserta alasan singkatnya.',
   starter:'（alasan）ので、（V kamus / V-ない）==ことにしました==。',
   aids:[
    {ja:'〜ので',meaning:'karena…'},
    {ja:'参加[さんか]する',meaning:'ikut serta'},
    {ja:'やめる',meaning:'berhenti / membatalkan'},
    {ja:'買[か]わない',meaning:'tidak membeli'},
    {ja:'通[かよ]う',meaning:'pulang-pergi / berangkat rutin'},
   ],
   placeholder:'Tulis keputusan yang kamu pilih di sini…',
   rubric:[
    'Menggunakan bentuk kamus atau bentuk ない biasa sebelum ことにしました.',
    'Keputusan tersebut merupakan pilihan aktif dari pembicara sendiri.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Putuskan ya',value:'V kamus + ==ことにしました==',isJa:true},
    {key:'Putuskan tidak',value:'V-ない + ==ことにしました==',isJa:true},
    {key:'Saat ini juga',value:'V kamus + ==ことにします==',isJa:true},
    {key:'Register',value:'Lisan & Tulisan'},
   ],
   exceptionTitle:'Memilih benda vs aksi',
   exceptionBody:'Untuk memilih benda/menu cukup **N にします**; untuk memilih tindakan (verba) pakai **V ことにします / ことにしました**.',
   reminder:{ja:'健康[けんこう]のために毎日[まいにち]==歩[ある]くことにしました==。',translation:'Demi kesehatan, saya memutuskan berjalan kaki setiap hari.'},
   relatedTitle:'Keluarga pola keputusan',
   related:[
    {ja:'〜ことになる',meaning:'hasil ketetapan / aturan'},
    {ja:'〜ことにしている',meaning:'aturan pribadi rutin'},
    {ja:'N にする',meaning:'memilih benda / menu'},
   ],
  },
  practiceLead:'Gunakan bentuk biasa (kamus atau ない) sebelum ことにする dan bedakan keputusan sendiri (ことにする) dari hasil ketetapan (ことになる).',
 },

 G012:{
  id:'G012',
  strandLabel:'Kemampuan, Rencana & Niat · Hasil Ketetapan (ことになる)',
  meaning:{
   heading:'Melaporkan keputusan yang ditetapkan oleh pihak luar, rapat, atau keadaan.',
   lead:'Saat mutasi kerja ditetapkan kantor, acara dipindah ke aula karena hujan, atau rapat menghasilkan kesepakatan bersama, pakailah ==〜ことになる== (**〜ことになりました**)! Bahkan saat kamu ikut berdiskusi, memakai **ことになりました** menyoroti **hasil ketetapannya** sehingga terdengar lebih objektif dan rendah hati dalam budaya Jepang.',
   beforeAfter:{
    beforeLabel:'Menonjolkan pilihan pribadi (ことにしました)',
    beforeText:'体育館[たいいくかん]で活動[かつどう]を行[おこな]うことにしました。',
    beforeIsJapanese:true,
    beforeSub:'Kami memutuskan mengadakan acara di aula. (Fokus memilih)',
    afterLabel:'Menyoroti hasil ketetapan / situasi (ことになりました)',
    afterJa:'雨[あめ]のため、体育館[たいいくかん]で活動[かつどう]を==行[おこな]うことになりました==。',
    afterSub:'Karena hujan, ditetapkan bahwa kegiatan diadakan di gedung olahraga.',
   },
   breakdownTitle:'Bedah peran kalimat · sebab + V kamus + ことになりました',
   tokens:[
    {ja:'雨[あめ]のため',role:'Alasan / situasi',literal:'karena hujan'},
    {ja:'体育館[たいいくかん]で活動[かつどう]を行[おこな]う',role:'Isi ketetapan (V kamus)',literal:'mengadakan kegiatan di aula'},
    {ja:'==ことになりました==',role:'Hasil ketetapan',literal:'telah ditetapkan',focus:true},
   ],
   contextSignals:['雨[あめ]のため (karena hujan)','急[きゅう]に (mendadak)','来月[らいげつ]から','〜ことになっています (aturan berlaku)'],
  },
  formation:{
   heading:'Sambungkan bentuk kamus atau bentuk ない ke ことになる.',
   lead:'Dua akhiran yang wajib dibedakan: ==〜ことになりました== untuk **mengumumkan ketetapan baru** (mis. baru diputuskan kemarin mau pindah ke Tokyo), sedangkan ==〜ことになっています== untuk **aturan atau jadwal resmi yang sudah berlaku sejak dulu** (mis. aturan asrama).',
   chainTitle:'Membedakan ketetapan baru vs aturan yang berlaku',
   chainKind:'transform',
   steps:[
    {form:'V 辞書形[じしょけい] / ない形[けい]',label:'行[おこな]う · 吸[す]わない'},
    {form:'＋ こと',label:'行[おこな]うこと · 吸[す]わないこと'},
    {form:'==になりました / になっています==',label:'Ketetapan baru / aturan berlaku',focus:true},
   ],
   tables:[
    {
     heading:'Tiga penggunaan utama 〜ことになる',
     headers:['Situasi','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Ketetapan / berita baru','V kamus + ==ことになりました==','来月[らいげつ]から東京[とうきょう]で==働[はたら]くことになりました==。','Ditetapkan bahwa mulai bulan depan saya bekerja di Tokyo.'],
       jaCols:[2],
       badge:{text:'Berita baru',tone:'mint'},
      },
      {
       cells:['Pembatalan / tidak jadi','V-ない + ==ことになりました==','台風[たいふう]で試合[しあい]は==行[おこな]わないことになりました==。','Karena topan, diputuskan pertandingan tidak diadakan.'],
       jaCols:[2],
       badge:{text:'Negatif',tone:'sand'},
      },
      {
       cells:['Aturan resmi berlaku','V + ==ことになっています==','この建物[たてもの]では靴[くつ]を==脱[ぬ]ぐことになっています==。','Di gedung ini aturannya harus melepas sepatu.'],
       jaCols:[2],
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Di Jepang, **〜ことになりました** sering dipakai juga saat mengumumkan kabar pribadi seperti pernikahan (`結婚[けっこん]することになりました`) agar terdengar lembut dan tidak terlalu menonjolkan ego.',
   qa:[
    {speaker:'A',ja:'来週[らいしゅう]の発表[はっぴょう]、誰[だれ]が担当[たんとう]しますか。',translation:'Presentasi minggu depan siapa yang bertanggung jawab?'},
    {speaker:'B',ja:'私[わたし]が最初[さいしょ]に==話[はな]すことになりました==。',translation:'Sudah ditetapkan bahwa saya yang berbicara pertama.'},
   ],
  },
  examples:{
   heading:'Sangat sering muncul di pengumuman kampus, kabar kantor, dan aturan fasilitas umum.',
   lead:'Perhatikan bedanya **ことになりました** (baru diputuskan) dan **ことになっています** (sudah menjadi aturan tetap).',
   sentence:{
    label:'Kalimat · Perubahan lokasi acara',
    ja:'雨[あめ]のため、体育館[たいいくかん]で活動[かつどう]を==行[おこな]うことになりました==。',
    translation:'Karena hujan, ditetapkan bahwa kegiatan diadakan di gedung olahraga.',
    note:'Fokus pada hasil pengaturan baru akibat cuaca.',
   },
   dialogue:{
    label:'Percakapan · Kabar mutasi rekan kerja',
    turns:[
     {speaker:'A',ja:'佐藤[さとう]さん、大阪[おおさか]へ==転勤[てんきん]することになった==そうですね。',translation:'Pak Sato, kabarnya ditetapkan pindah tugas ke Osaka ya?'},
     {speaker:'B',ja:'はい、急[きゅう]ですが来月[らいげつ]から==行[い]くことになりました==。',translation:'Iya, mendadak sekali, mulai bulan depan saya ditugaskan ke sana.'},
    ],
    note:'Dalam percakapan santai/sebelum そうです, bentuk biasanya adalah ことになった.',
   },
   reading:{
    label:'Bacaan singkat · Pengumuman aturan perpustakaan',
    ja:'来月[らいげつ]から図書館[としょかん]の開館時間[かいかんじかん]が少[すこ]し==変[か]わることになりました==。平日[へいじつ]は夜[よる]九時[くじ]まで==利用[りよう]できることになりました==。なお、閲覧室[えつらんしつ]では飲[の]み物[もの]を==飲[の]まないことになっています==ので、ご注意[ちゅうい]ください。',
    translation:'Mulai bulan depan ditetapkan bahwa jam buka perpustakaan sedikit berubah. Pada hari kerja ditetapkan dapat digunakan hingga pukul sembilan malam. Selain itu, di ruang baca aturannya tidak boleh minum, jadi harap diperhatikan.',
    note:'変[か]わることになりました = perubahan baru; 飲[の]まないことになっています = aturan tetap yang sudah berlaku.',
   },
   comparison:{
    heading:'Perbandingan · 〜ことになりました vs 〜ことになっています vs 〜ことにしました',
    columns:[
     {label:'〜ことになりました',tone:'mint'},
     {label:'〜ことになっています',tone:'sky'},
     {label:'〜ことにしました',tone:'sand'},
    ],
    rows:[
     {aspect:'Fokus waktu & sumber',cells:['**Ketetapan baru** (luar / hasil rapat)','**Aturan / jadwal tetap** yang sudah berlaku','**Pilihan aktif** pembicara sendiri']},
     {aspect:'Contoh umum',cells:['Mutasi, acara pindah tempat, nikah','Aturan gedung, jadwal rutin','Diet, beli/batal beli, pilih jurusan']},
     {aspect:'Contoh',ja:true,cells:['会議[かいぎ]は延期[えんき]==することになりました==。','ここでは禁煙[きんえん]==することになっています==。','明日[あした]から==走[はし]ることにしました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai bentuk て sebelum こと',
     wrong:'来週[らいしゅう]、京都[きょうと]へ出張[しゅっちょう]してことになりました。',
     right:'来週[らいしゅう]、京都[きょうと]へ==出張[しゅっちょう]することになりました==。',
     reason:'Sebelum こと wajib **bentuk kamus** atau **bentuk ない biasa**, bukan bentuk て maupun bentuk ます.',
    },
    {
     kind:'boundary',
     badge:'Tertukar aturan tetap vs ketetapan baru',
     wrong:'この寮[りょう]では十一時[じゅういちじ]に門[もん]が閉[し]まることになりました。',
     right:'この寮[りょう]では十一時[じゅういちじ]に門[もん]が==閉[し]まることになっています==。',
     reason:'Untuk menjelaskan aturan asrama yang memang sudah lama berlaku, pakai **ことになっています** (kecuali jika aturan itu baru saja berubah hari ini).',
    },
   ],
  },
  writing:{
   heading:'Umumkan satu perubahan rencana atau aturan di tempat belajar / kerjamu.',
   prompt:'Tulis 1–2 kalimat menggunakan V kamus / V-ない + ことになりました (untuk perubahan baru) atau ことになっています (untuk aturan).',
   starter:'（alasan / tempat）で、（V kamus / V-ない）==ことになりました==。',
   aids:[
    {ja:'雨[あめ]のため',meaning:'karena hujan'},
    {ja:'来月[らいげつ]から',meaning:'mulai bulan depan'},
    {ja:'行[おこな]う',meaning:'mengadakan'},
    {ja:'変更[へんこう]する',meaning:'mengubah'},
    {ja:'ことになっています',meaning:'aturannya…'},
   ],
   placeholder:'Tulis pengumuman ketetapan atau aturanmu di sini…',
   rubric:[
    'Memakai bentuk kamus atau bentuk ない biasa sebelum ことになる.',
    'Membedakan ことになりました (ketetapan baru) dan ことになっています (aturan yang berlaku).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Ketetapan baru',value:'V kamus / V-ない + ==ことになりました==',isJa:true},
    {key:'Aturan berlaku',value:'V kamus / V-ない + ==ことになっています==',isJa:true},
    {key:'Sifat',value:'Fokus pada hasil, bukan ego pemilih'},
    {key:'Register',value:'Lisan & Tulisan (Sopan / Bisnis)'},
   ],
   exceptionTitle:'Beda dengan ことにしました',
   exceptionBody:'**ことにしました** = saya yang memilih; **ことになりました** = akhirnya ditetapkan (oleh luar, rapat, atau situasi).',
   reminder:{ja:'来月[らいげつ]から日本[にほん]で==働[はたら]くことになりました==。',translation:'Sudah ditetapkan bahwa mulai bulan depan saya bekerja di Jepang.'},
   relatedTitle:'Keluarga pola keputusan',
   related:[
    {ja:'〜ことにする',meaning:'memutuskan sendiri'},
    {ja:'〜ことにしている',meaning:'aturan pribadi rutin'},
    {ja:'〜予定[よてい]だ',meaning:'agenda terjadwal'},
   ],
  },
  practiceLead:'Gunakan bentuk biasa sebelum こと, dan bedakan hasil ketetapan baru (ことになりました) dari aturan yang berlaku (ことになっています) serta pilihan sendiri (ことにしました).',
 },

 G013:{
  id:'G013',
  strandLabel:'Kemampuan, Rencana & Niat · Aturan Pribadi (ことにしている)',
  meaning:{
   heading:'Menyatakan aturan pribadi atau kebiasaan yang sengaja kamu jaga rutin.',
   lead:'Kamu pernah menetapkan prinsip sendiri—misalnya **“Setiap malam sebelum tidur saya wajib baca 5 halaman”** atau **“Saya pegang aturan tidak mengecek email kerja di hari libur”**? Itulah fungsi ==〜ことにしている== (**〜ことにしています**): keputusan pribadimu (`ことにする`) yang terus kamu pertahankan sebagai **kebiasaan berprinsip**.',
   beforeAfter:{
    beforeLabel:'Keputusan baru sekali (ことにしました)',
    beforeText:'前日[ぜんじつ]に必要[ひつよう]な物[もの]を用意[ようい]することにしました。',
    beforeIsJapanese:true,
    beforeSub:'Saya memutuskan menyiapkan barang yang diperlukan sehari sebelumnya.',
    afterLabel:'Aturan pribadi yang terus dijaga (ことにしています)',
    afterJa:'活動[かつどう]の前日[ぜんじつ]に必要[ひつよう]な物[もの]を==用意[ようい]することにしています==。',
    afterSub:'Saya memegang aturan pribadi untuk selalu menyiapkan barang sehari sebelum kegiatan.',
   },
   breakdownTitle:'Bedah peran kalimat · V bentuk biasa + ことにしています',
   tokens:[
    {ja:'活動[かつどう]の前日[ぜんじつ]に',role:'Kapan aturan berlaku',literal:'sehari sebelum kegiatan'},
    {ja:'必要[ひつよう]な物[もの]を用意[ようい]する',role:'Isi aturan (V kamus)',literal:'menyiapkan barang perlu'},
    {ja:'==ことにしています==',role:'Aturan pribadi rutin',literal:'saya jadikan aturan',focus:true},
   ],
   contextSignals:['いつも (selalu)','毎日[まいにち] / 毎週[まいしゅう]','必[かなら]ず (pasti)','〜ないことにしている'],
  },
  formation:{
   heading:'Sambungkan bentuk kamus atau bentuk ない ke ことにしている.',
   lead:'Bentuk sopan paling lazim adalah ==〜ことにしています== (positif maupun negatif dengan **V-ない**). Untuk kebiasaan pribadi di masa lalu yang dulu dipegang, pakai **〜ことにしていました**.',
   chainTitle:'Membentuk prinsip pribadi rutin',
   chainKind:'transform',
   steps:[
    {form:'V 辞書形[じしょけい] / ない形[けい]',label:'用意[ようい]する · 飲[の]まない'},
    {form:'＋ ことに',label:'用意[ようい]することに'},
    {form:'==しています==',label:'Aturan pribadi yang terus dijaga',focus:true},
   ],
   tables:[
    {
     heading:'Tiga variasi 〜ことにしている',
     headers:['Maksud','Pola','Contoh kalimat','Arti'],
     rows:[
      {
       cells:['Prinsip positif','V kamus + ==ことにしています==','朝[あさ]起[お]きたら、まず水[みず]を==飲[の]むことにしています==。','Saya memegang kebiasaan selalu minum air begitu bangun pagi.'],
       jaCols:[2],
       badge:{text:'Positif',tone:'mint'},
      },
      {
       cells:['Pantangan pribadi','V-ない + ==ことにしています==','休[やす]みの日[ひ]は仕事[しごと]のメールを==見[み]ないことにしています==。','Di hari libur saya memegang prinsip tidak membuka email kerja.'],
       jaCols:[2],
       badge:{text:'Negatif',tone:'sand'},
      },
      {
       cells:['Prinsip di masa lalu','V + ==ことにしていました==','学生[がくせい]のころは毎日[まいにち]自炊[じすい]==することにしていました==。','Waktu mahasiswa dulu saya selalu memegang aturan masak sendiri tiap hari.'],
       jaCols:[2],
      },
     ],
    },
   ],
   constraintNote:'**Aturan penting:** Bedakan **〜ことにしています** (aturan **buatan sendiri**) dari **〜ことになっています** (aturan **dari sekolah, kantor, atau masyarakat**)!',
   qa:[
    {speaker:'A',ja:'毎日[まいにち]元気[げんき]ですね。何[なに]か秘訣[ひけつ]がありますか。',translation:'Kamu bugar terus tiap hari ya. Ada rahasianya?'},
    {speaker:'B',ja:'どんなに忙[いそが]しくても、七時間[ななじかん]は==寝[ね]ることにしています==。',translation:'Sesibuk apa pun, saya pegang prinsip tidur minimal tujuh jam.'},
   ],
  },
  examples:{
   heading:'Menunjukkan disiplin diri, prinsip kerja, dan kebiasaan pribadi yang teratur.',
   lead:'Karena berasal dari **ことにする**, pola ini selalu mencerminkan **pilihan sadar pembicara**—terasa sedikit lebih tegas daripada ようにしています.',
   sentence:{
    label:'Kalimat · Kebiasaan persiapan rutin',
    ja:'ボランティア活動[かつどう]の前日[ぜんじつ]に、必要[ひつよう]な物[もの]を==用意[ようい]することにしています==。',
    translation:'Sehari sebelum kegiatan sukarela, saya selalu menyiapkan barang-barang yang diperlukan.',
    note:'用意[ようい]する + ことにしています menunjukkan disiplin pribadi setiap kali kegiatan berlangsung.',
   },
   dialogue:{
    label:'Percakapan · Rekan kerja saat makan siang',
    turns:[
     {speaker:'A',ja:'今日[きょう]もお弁当[べんとう]ですか。すごいですね！',translation:'Hari ini bawa bekal lagi? Hebat banget!'},
     {speaker:'B',ja:'節約[せつやく]のために、平日[へいじつ]はお弁当[べんとう]を==作[つく]ることにしています==。',translation:'Demi berhemat, hari kerja saya jadikan aturan pribadi untuk bikin bekal.'},
    ],
    note:'Lebih mantap daripada 作[つく]るようにしています karena sudah jadi aturan tetap pembicara.',
   },
   reading:{
    label:'Bacaan singkat · Cara Ari menjaga keseimbangan hidup',
    ja:'私[わたし]は毎日[まいにち]の生活[せいかつ]で二[ふた]つ大切[たいせつ]にしていることがあります。一[ひと]つ目[め]は、毎朝[まいあさ]三十分[さんじゅっぷん]散歩[さんぽ]==することにしています==。二[ふた]つ目[め]は、夜[よる]十時[じゅうじ]を過[す]ぎたら甘[あま]いものを==食[た]べないことにしています==。このルールのおかげで、体調[たいちょう]がとてもいいです。',
    translation:'Dalam hidup sehari-hari ada dua hal yang saya jaga. Pertama, setiap pagi saya memegang aturan jalan santai tiga puluh menit. Kedua, setelah lewat jam sepuluh malam saya berprinsip tidak makan makanan manis. Berkat aturan ini, kondisi tubuh saya sangat bugar.',
    note:'Memadukan aturan positif (散歩[さんぽ]する) dan pantangan pribadi (食[た]べない) dengan ことにしています.',
   },
   comparison:{
    heading:'Perbandingan · 〜ことにしています vs 〜ことになっています vs 〜ようにしています',
    columns:[
     {label:'〜ことにしています',tone:'mint'},
     {label:'〜ことになっています',tone:'sky'},
     {label:'〜ようにしています',tone:'sand'},
    ],
    rows:[
     {aspect:'Pembuat aturan',cells:['**Diri sendiri** (prinsip pribadi)','**Pihak luar** (kantor, sekolah, hukum)','**Diri sendiri** (upaya / ikhtiar)']},
     {aspect:'Kadar ketegasan',cells:['**Tegas** (“Saya jadikan aturan”)','**Resmi / objektif** (“Aturannya memang begitu”)','**Lembut** (“Saya usahakan sebisa mungkin”)']},
     {aspect:'Contoh',ja:true,cells:['毎日[まいにち]==走[はし]ることにしています==。','制服[せいふく]を==着[き]ることになっています==。','毎日[まいにち]==走[はし]るようにしています==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Jangan pakai ません sebelum こと',
     wrong:'平日[へいじつ]はお酒[さけ]を飲[の]みませんことにしています。',
     right:'平日[へいじつ]はお酒[さけ]を==飲[の]まないことにしています==。',
     reason:'Gunakan **bentuk ない biasa** (飲[の]まない) sebelum ことにしています, bukan bentuk sopan ません.',
    },
    {
     kind:'boundary',
     badge:'Tertukar aturan kantor vs aturan pribadi',
     wrong:'この会社[かいしゃ]では九時[くじ]に出社[しゅっしゃ]することにしています。',
     right:'この会社[かいしゃ]では九時[くじ]に==出社[しゅっしゃ]することになっています==。',
     reason:'Jam masuk kantor ditetapkan oleh perusahaan, bukan aturan pribadi—pakailah **ことになっています**.',
    },
   ],
  },
  writing:{
   heading:'Tulis satu aturan pribadi atau pantangan yang kamu pegang sendiri.',
   prompt:'Tulis 1–2 kalimat dengan V kamus / V-ない + ことにしています tentang kebiasaan belajar, belanja, atau istirahat.',
   starter:'私[わたし]は（waktu / situasi）は（V kamus / V-ない）==ことにしています==。',
   aids:[
    {ja:'毎日[まいにち]',meaning:'setiap hari'},
    {ja:'休[やす]みの日[ひ]は',meaning:'di hari libur'},
    {ja:'確認[かくにん]する',meaning:'mengecek'},
    {ja:'見[み]ない',meaning:'tidak melihat'},
    {ja:'節約[せつやく]のために',meaning:'demi berhemat'},
   ],
   placeholder:'Tulis aturan pribadimu di sini…',
   rubric:[
    'Menggunakan bentuk kamus atau bentuk ない biasa sebelum ことにしています.',
    'Menyatakan prinsip buatan sendiri, bukan aturan pihak luar (ことになっています).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Prinsip positif',value:'V kamus + ==ことにしています==',isJa:true},
    {key:'Pantangan',value:'V-ない + ==ことにしています==',isJa:true},
    {key:'Masa lalu',value:'V + ==ことにしていました==',isJa:true},
    {key:'Register',value:'Lisan & Tulisan'},
   ],
   exceptionTitle:'Aturan sendiri vs aturan luar',
   exceptionBody:'**ことにしています** = prinsip buatan sendiri; **ことになっています** = aturan resmi dari luar (kantor/sekolah).',
   reminder:{ja:'寝[ね]る前[まえ]に十分[じゅっぷん]本[ほん]を==読[よ]むことにしています==。',translation:'Saya memegang aturan pribadi membaca buku 10 menit sebelum tidur.'},
   relatedTitle:'Keluarga pola kebiasaan & keputusan',
   related:[
    {ja:'〜ことにする',meaning:'keputusan baru'},
    {ja:'〜ことになっている',meaning:'aturan dari luar'},
    {ja:'〜ようにしている',meaning:'upaya halus rutin'},
   ],
  },
  practiceLead:'Gunakan bentuk biasa sebelum ことにしています, dan bedakan aturan pribadi yang dijaga (ことにしています) dari keputusan awal (ことにしました) dan aturan luar (ことになっています).',
 },
};
