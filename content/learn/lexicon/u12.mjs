// Obo • JLPT N5 • Unit 12. Structured as the supplied u01.mjs.
// Source IDs and readings: JLPT N5 Canonical Content Inventory v1.0.
// Indonesian explanations and exercises are newly authored; QA checks are structural.
const q=(prompt,stem,options,answer,feedback)=>({prompt,stem,options,answer,feedback});
const w=(id,meaning,usage,ja,translation,...questions)=>({id,meaning,usage,examples:[{ja,translation}],questions});
const k=(id,meaning,usage,examples,...questions)=>({id,meaning,usage,examples,questions});
export default {readyUnits:["U12"],vocabulary:[
  w("V441","teman","Sebutan “teman” untuk orang. Pilih bentuk sapaan hormat bila menyebut atau menyapa anggota keluarga orang lain; pelajari bersama konteks.","友達[ともだち]が来[き]ます。","Teman datang.",q("Apa makna kata atau ungkapan berikut?","友達[ともだち]",[
  "sahabat dekat",
  "teman",
  "rekan; teman sekelompok",
  "janji; perjanjian"
],1,[
  "“sahabat dekat” adalah makna 親友[しんゆう], bukan 友達[ともだち].",
  "Tepat. 友達[ともだち] pada konteks ini berarti “teman”.",
  "“rekan; teman sekelompok” adalah makna 仲間[なかま], bukan 友達[ともだち].",
  "“janji; perjanjian” adalah makna 約束[やくそく], bukan 友達[ともだち]."
]),q("Pilih kata yang tepat untuk makna “teman” dalam kalimat berikut.","（　）が来[き]ます。",[
  "親友[しんゆう]",
  "仲間[なかま]",
  "友達[ともだち]",
  "約束[やくそく]"
],2,[
  "親友[しんゆう] bermakna “sahabat dekat”, bukan “teman” yang diminta. Perhatikan konteks kalimat.",
  "仲間[なかま] bermakna “rekan; teman sekelompok”, bukan “teman” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 友達[ともだち] untuk menyampaikan “teman” dalam konteks contoh: Teman datang.",
  "約束[やくそく] bermakna “janji; perjanjian”, bukan “teman” yang diminta. Perhatikan konteks kalimat."
])),
  w("V442","sahabat dekat","Sebutan “sahabat dekat” untuk orang. Pilih bentuk sapaan hormat bila menyebut atau menyapa anggota keluarga orang lain; pelajari bersama konteks.","親友[しんゆう]が来[き]ます。","Sahabat dekat datang.",q("Apa makna kata atau ungkapan berikut?","親友[しんゆう]",[
  "teman",
  "rekan; teman sekelompok",
  "sahabat dekat",
  "janji; perjanjian"
],2,[
  "“teman” adalah makna 友達[ともだち], bukan 親友[しんゆう].",
  "“rekan; teman sekelompok” adalah makna 仲間[なかま], bukan 親友[しんゆう].",
  "Tepat. 親友[しんゆう] pada konteks ini berarti “sahabat dekat”.",
  "“janji; perjanjian” adalah makna 約束[やくそく], bukan 親友[しんゆう]."
]),q("Pilih kata yang tepat untuk makna “sahabat dekat” dalam kalimat berikut.","（　）が来[き]ます。",[
  "友達[ともだち]",
  "仲間[なかま]",
  "約束[やくそく]",
  "親友[しんゆう]"
],3,[
  "友達[ともだち] bermakna “teman”, bukan “sahabat dekat” yang diminta. Perhatikan konteks kalimat.",
  "仲間[なかま] bermakna “rekan; teman sekelompok”, bukan “sahabat dekat” yang diminta. Perhatikan konteks kalimat.",
  "約束[やくそく] bermakna “janji; perjanjian”, bukan “sahabat dekat” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 親友[しんゆう] untuk menyampaikan “sahabat dekat” dalam konteks contoh: Sahabat dekat datang."
])),
  w("V443","rekan; teman sekelompok","Sebutan “rekan; teman sekelompok” untuk orang. Pilih bentuk sapaan hormat bila menyebut atau menyapa anggota keluarga orang lain; pelajari bersama konteks.","仲間[なかま]が来[き]ます。","Rekan; teman sekelompok datang.",q("Apa makna kata atau ungkapan berikut?","仲間[なかま]",[
  "sahabat dekat",
  "teman",
  "janji; perjanjian",
  "rekan; teman sekelompok"
],3,[
  "“sahabat dekat” adalah makna 親友[しんゆう], bukan 仲間[なかま].",
  "“teman” adalah makna 友達[ともだち], bukan 仲間[なかま].",
  "“janji; perjanjian” adalah makna 約束[やくそく], bukan 仲間[なかま].",
  "Tepat. 仲間[なかま] pada konteks ini berarti “rekan; teman sekelompok”."
]),q("Pilih kata yang tepat untuk makna “rekan; teman sekelompok” dalam kalimat berikut.","（　）が来[き]ます。",[
  "仲間[なかま]",
  "親友[しんゆう]",
  "友達[ともだち]",
  "約束[やくそく]"
],0,[
  "Tepat. Gunakan 仲間[なかま] untuk menyampaikan “rekan; teman sekelompok” dalam konteks contoh: Rekan; teman sekelompok datang.",
  "親友[しんゆう] bermakna “sahabat dekat”, bukan “rekan; teman sekelompok” yang diminta. Perhatikan konteks kalimat.",
  "友達[ともだち] bermakna “teman”, bukan “rekan; teman sekelompok” yang diminta. Perhatikan konteks kalimat.",
  "約束[やくそく] bermakna “janji; perjanjian”, bukan “rekan; teman sekelompok” yang diminta. Perhatikan konteks kalimat."
])),
  w("V444","janji; perjanjian","Kata “janji; perjanjian” digunakan dalam tema teman dan komunikasi. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","友達[ともだち]と約束[やくそく]があります。","Saya punya janji dengan teman.",q("Apa makna kata atau ungkapan berikut?","約束[やくそく]",[
  "janji; perjanjian",
  "rencana; jadwal",
  "pesta",
  "ulang tahun"
],0,[
  "Tepat. 約束[やくそく] pada konteks ini berarti “janji; perjanjian”.",
  "“rencana; jadwal” adalah makna 予定[よてい], bukan 約束[やくそく].",
  "“pesta” adalah makna パーティー, bukan 約束[やくそく].",
  "“ulang tahun” adalah makna 誕生日[たんじょうび], bukan 約束[やくそく]."
]),q("Pilih kata yang tepat untuk makna “janji; perjanjian” dalam kalimat berikut.","友達[ともだち]と（　）があります。",[
  "予定[よてい]",
  "約束[やくそく]",
  "パーティー",
  "誕生日[たんじょうび]"
],1,[
  "予定[よてい] bermakna “rencana; jadwal”, bukan “janji; perjanjian” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 約束[やくそく] untuk menyampaikan “janji; perjanjian” dalam konteks contoh: Saya punya janji dengan teman.",
  "パーティー bermakna “pesta”, bukan “janji; perjanjian” yang diminta. Perhatikan konteks kalimat.",
  "誕生日[たんじょうび] bermakna “ulang tahun”, bukan “janji; perjanjian” yang diminta. Perhatikan konteks kalimat."
])),
  w("V445","rencana; jadwal","Kata “rencana; jadwal” digunakan dalam tema teman dan komunikasi. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","予定[よてい]について話[はな]します。","Saya membicarakan rencana; jadwal.",q("Apa makna kata atau ungkapan berikut?","予定[よてい]",[
  "janji; perjanjian",
  "rencana; jadwal",
  "pesta",
  "ulang tahun"
],1,[
  "“janji; perjanjian” adalah makna 約束[やくそく], bukan 予定[よてい].",
  "Tepat. 予定[よてい] pada konteks ini berarti “rencana; jadwal”.",
  "“pesta” adalah makna パーティー, bukan 予定[よてい].",
  "“ulang tahun” adalah makna 誕生日[たんじょうび], bukan 予定[よてい]."
]),q("Pilih kata yang tepat untuk makna “rencana; jadwal” dalam kalimat berikut.","（　）について話[はな]します。",[
  "約束[やくそく]",
  "パーティー",
  "予定[よてい]",
  "誕生日[たんじょうび]"
],2,[
  "約束[やくそく] bermakna “janji; perjanjian”, bukan “rencana; jadwal” yang diminta. Perhatikan konteks kalimat.",
  "パーティー bermakna “pesta”, bukan “rencana; jadwal” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 予定[よてい] untuk menyampaikan “rencana; jadwal” dalam konteks contoh: Saya membicarakan rencana; jadwal.",
  "誕生日[たんじょうび] bermakna “ulang tahun”, bukan “rencana; jadwal” yang diminta. Perhatikan konteks kalimat."
])),
  w("V446","pesta","Kata “pesta” digunakan dalam tema teman dan komunikasi. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","パーティーについて話[はな]します。","Saya membicarakan pesta.",q("Apa makna kata atau ungkapan berikut?","パーティー",[
  "rencana; jadwal",
  "ulang tahun",
  "pesta",
  "janji; perjanjian"
],2,[
  "“rencana; jadwal” adalah makna 予定[よてい], bukan パーティー.",
  "“ulang tahun” adalah makna 誕生日[たんじょうび], bukan パーティー.",
  "Tepat. パーティー pada konteks ini berarti “pesta”.",
  "“janji; perjanjian” adalah makna 約束[やくそく], bukan パーティー."
]),q("Pilih kata yang tepat untuk makna “pesta” dalam kalimat berikut.","（　）について話[はな]します。",[
  "予定[よてい]",
  "誕生日[たんじょうび]",
  "約束[やくそく]",
  "パーティー"
],3,[
  "予定[よてい] bermakna “rencana; jadwal”, bukan “pesta” yang diminta. Perhatikan konteks kalimat.",
  "誕生日[たんじょうび] bermakna “ulang tahun”, bukan “pesta” yang diminta. Perhatikan konteks kalimat.",
  "約束[やくそく] bermakna “janji; perjanjian”, bukan “pesta” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan パーティー untuk menyampaikan “pesta” dalam konteks contoh: Saya membicarakan pesta."
])),
  w("V447","ulang tahun","Kata “ulang tahun” digunakan dalam tema teman dan komunikasi. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","誕生日[たんじょうび]について話[はな]します。","Saya membicarakan ulang tahun.",q("Apa makna kata atau ungkapan berikut?","誕生日[たんじょうび]",[
  "pesta",
  "hadiah",
  "rencana; jadwal",
  "ulang tahun"
],3,[
  "“pesta” adalah makna パーティー, bukan 誕生日[たんじょうび].",
  "“hadiah” adalah makna プレゼント, bukan 誕生日[たんじょうび].",
  "“rencana; jadwal” adalah makna 予定[よてい], bukan 誕生日[たんじょうび].",
  "Tepat. 誕生日[たんじょうび] pada konteks ini berarti “ulang tahun”."
]),q("Pilih kata yang tepat untuk makna “ulang tahun” dalam kalimat berikut.","（　）について話[はな]します。",[
  "誕生日[たんじょうび]",
  "パーティー",
  "プレゼント",
  "予定[よてい]"
],0,[
  "Tepat. Gunakan 誕生日[たんじょうび] untuk menyampaikan “ulang tahun” dalam konteks contoh: Saya membicarakan ulang tahun.",
  "パーティー bermakna “pesta”, bukan “ulang tahun” yang diminta. Perhatikan konteks kalimat.",
  "プレゼント bermakna “hadiah”, bukan “ulang tahun” yang diminta. Perhatikan konteks kalimat.",
  "予定[よてい] bermakna “rencana; jadwal”, bukan “ulang tahun” yang diminta. Perhatikan konteks kalimat."
])),
  w("V448","hadiah","Kata “hadiah” digunakan dalam tema teman dan komunikasi. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","誕生日[たんじょうび]にプレゼントをあげます。","Saya memberi hadiah saat ulang tahun.",q("Apa makna kata atau ungkapan berikut?","プレゼント",[
  "hadiah",
  "ulang tahun",
  "undangan",
  "pesta"
],0,[
  "Tepat. プレゼント pada konteks ini berarti “hadiah”.",
  "“ulang tahun” adalah makna 誕生日[たんじょうび], bukan プレゼント.",
  "“undangan” adalah makna 招待[しょうたい], bukan プレゼント.",
  "“pesta” adalah makna パーティー, bukan プレゼント."
]),q("Pilih kata yang tepat untuk makna “hadiah” dalam kalimat berikut.","誕生日[たんじょうび]に（　）をあげます。",[
  "誕生日[たんじょうび]",
  "プレゼント",
  "招待[しょうたい]",
  "パーティー"
],1,[
  "誕生日[たんじょうび] bermakna “ulang tahun”, bukan “hadiah” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan プレゼント untuk menyampaikan “hadiah” dalam konteks contoh: Saya memberi hadiah saat ulang tahun.",
  "招待[しょうたい] bermakna “undangan”, bukan “hadiah” yang diminta. Perhatikan konteks kalimat.",
  "パーティー bermakna “pesta”, bukan “hadiah” yang diminta. Perhatikan konteks kalimat."
])),
  w("V449","undangan","Kata “undangan” digunakan dalam tema teman dan komunikasi. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","招待[しょうたい]について話[はな]します。","Saya membicarakan undangan.",q("Apa makna kata atau ungkapan berikut?","招待[しょうたい]",[
  "hadiah",
  "undangan",
  "perayaan",
  "ulang tahun"
],1,[
  "“hadiah” adalah makna プレゼント, bukan 招待[しょうたい].",
  "Tepat. 招待[しょうたい] pada konteks ini berarti “undangan”.",
  "“perayaan” adalah makna お祝[いわ]い, bukan 招待[しょうたい].",
  "“ulang tahun” adalah makna 誕生日[たんじょうび], bukan 招待[しょうたい]."
]),q("Pilih kata yang tepat untuk makna “undangan” dalam kalimat berikut.","（　）について話[はな]します。",[
  "プレゼント",
  "お祝[いわ]い",
  "招待[しょうたい]",
  "誕生日[たんじょうび]"
],2,[
  "プレゼント bermakna “hadiah”, bukan “undangan” yang diminta. Perhatikan konteks kalimat.",
  "お祝[いわ]い bermakna “perayaan”, bukan “undangan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 招待[しょうたい] untuk menyampaikan “undangan” dalam konteks contoh: Saya membicarakan undangan.",
  "誕生日[たんじょうび] bermakna “ulang tahun”, bukan “undangan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V450","perayaan","Kata “perayaan” digunakan dalam tema teman dan komunikasi. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","お祝[いわ]いについて話[はな]します。","Saya membicarakan perayaan.",q("Apa makna kata atau ungkapan berikut?","お祝[いわ]い",[
  "undangan",
  "telepon",
  "perayaan",
  "hadiah"
],2,[
  "“undangan” adalah makna 招待[しょうたい], bukan お祝[いわ]い.",
  "“telepon” adalah makna 電話[でんわ], bukan お祝[いわ]い.",
  "Tepat. お祝[いわ]い pada konteks ini berarti “perayaan”.",
  "“hadiah” adalah makna プレゼント, bukan お祝[いわ]い."
]),q("Pilih kata yang tepat untuk makna “perayaan” dalam kalimat berikut.","（　）について話[はな]します。",[
  "招待[しょうたい]",
  "電話[でんわ]",
  "プレゼント",
  "お祝[いわ]い"
],3,[
  "招待[しょうたい] bermakna “undangan”, bukan “perayaan” yang diminta. Perhatikan konteks kalimat.",
  "電話[でんわ] bermakna “telepon”, bukan “perayaan” yang diminta. Perhatikan konteks kalimat.",
  "プレゼント bermakna “hadiah”, bukan “perayaan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan お祝[いわ]い untuk menyampaikan “perayaan” dalam konteks contoh: Saya membicarakan perayaan."
])),
  w("V451","telepon","Kata “telepon” digunakan dalam tema teman dan komunikasi. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","電話[でんわ]で話[はな]します。","Saya berbicara lewat telepon.",q("Apa makna kata atau ungkapan berikut?","電話[でんわ]",[
  "perayaan",
  "email",
  "undangan",
  "telepon"
],3,[
  "“perayaan” adalah makna お祝[いわ]い, bukan 電話[でんわ].",
  "“email” adalah makna メール, bukan 電話[でんわ].",
  "“undangan” adalah makna 招待[しょうたい], bukan 電話[でんわ].",
  "Tepat. 電話[でんわ] pada konteks ini berarti “telepon”."
]),q("Pilih kata yang tepat untuk makna “telepon” dalam kalimat berikut.","（　）で話[はな]します。",[
  "電話[でんわ]",
  "お祝[いわ]い",
  "メール",
  "招待[しょうたい]"
],0,[
  "Tepat. Gunakan 電話[でんわ] untuk menyampaikan “telepon” dalam konteks contoh: Saya berbicara lewat telepon.",
  "お祝[いわ]い bermakna “perayaan”, bukan “telepon” yang diminta. Perhatikan konteks kalimat.",
  "メール bermakna “email”, bukan “telepon” yang diminta. Perhatikan konteks kalimat.",
  "招待[しょうたい] bermakna “undangan”, bukan “telepon” yang diminta. Perhatikan konteks kalimat."
])),
  w("V452","email","Kata “email” digunakan dalam tema teman dan komunikasi. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","メールを送[おく]ります。","Saya mengirim email.",q("Apa makna kata atau ungkapan berikut?","メール",[
  "email",
  "telepon",
  "pesan",
  "perayaan"
],0,[
  "Tepat. メール pada konteks ini berarti “email”.",
  "“telepon” adalah makna 電話[でんわ], bukan メール.",
  "“pesan” adalah makna メッセージ, bukan メール.",
  "“perayaan” adalah makna お祝[いわ]い, bukan メール."
]),q("Pilih kata yang tepat untuk makna “email” dalam kalimat berikut.","（　）を送[おく]ります。",[
  "電話[でんわ]",
  "メール",
  "メッセージ",
  "お祝[いわ]い"
],1,[
  "電話[でんわ] bermakna “telepon”, bukan “email” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan メール untuk menyampaikan “email” dalam konteks contoh: Saya mengirim email.",
  "メッセージ bermakna “pesan”, bukan “email” yang diminta. Perhatikan konteks kalimat.",
  "お祝[いわ]い bermakna “perayaan”, bukan “email” yang diminta. Perhatikan konteks kalimat."
])),
  w("V453","pesan","Kata “pesan” digunakan dalam tema teman dan komunikasi. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","友達[ともだち]にメッセージを送[おく]ります。","Saya mengirim pesan kepada teman.",q("Apa makna kata atau ungkapan berikut?","メッセージ",[
  "email",
  "pesan",
  "balasan",
  "telepon"
],1,[
  "“email” adalah makna メール, bukan メッセージ.",
  "Tepat. メッセージ pada konteks ini berarti “pesan”.",
  "“balasan” adalah makna 返事[へんじ], bukan メッセージ.",
  "“telepon” adalah makna 電話[でんわ], bukan メッセージ."
]),q("Pilih kata yang tepat untuk makna “pesan” dalam kalimat berikut.","友達[ともだち]に（　）を送[おく]ります。",[
  "メール",
  "返事[へんじ]",
  "メッセージ",
  "電話[でんわ]"
],2,[
  "メール bermakna “email”, bukan “pesan” yang diminta. Perhatikan konteks kalimat.",
  "返事[へんじ] bermakna “balasan”, bukan “pesan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan メッセージ untuk menyampaikan “pesan” dalam konteks contoh: Saya mengirim pesan kepada teman.",
  "電話[でんわ] bermakna “telepon”, bukan “pesan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V454","balasan","Kata “balasan” digunakan dalam tema teman dan komunikasi. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","友達[ともだち]から返事[へんじ]が来[き]ました。","Saya mendapat balasan dari teman.",q("Apa makna kata atau ungkapan berikut?","返事[へんじ]",[
  "pesan",
  "cerita; pembicaraan",
  "balasan",
  "email"
],2,[
  "“pesan” adalah makna メッセージ, bukan 返事[へんじ].",
  "“cerita; pembicaraan” adalah makna 話[はなし], bukan 返事[へんじ].",
  "Tepat. 返事[へんじ] pada konteks ini berarti “balasan”.",
  "“email” adalah makna メール, bukan 返事[へんじ]."
]),q("Pilih kata yang tepat untuk makna “balasan” dalam kalimat berikut.","友達[ともだち]から（　）が来[き]ました。",[
  "メッセージ",
  "話[はなし]",
  "メール",
  "返事[へんじ]"
],3,[
  "メッセージ bermakna “pesan”, bukan “balasan” yang diminta. Perhatikan konteks kalimat.",
  "話[はなし] bermakna “cerita; pembicaraan”, bukan “balasan” yang diminta. Perhatikan konteks kalimat.",
  "メール bermakna “email”, bukan “balasan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 返事[へんじ] untuk menyampaikan “balasan” dalam konteks contoh: Saya mendapat balasan dari teman."
])),
  w("V455","cerita; pembicaraan","Kata “cerita; pembicaraan” digunakan dalam tema teman dan komunikasi. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","面白[おもしろ]い話[はなし]を聞[き]きました。","Saya mendengar cerita menarik.",q("Apa makna kata atau ungkapan berikut?","話[はなし]",[
  "balasan",
  "konsultasi",
  "pesan",
  "cerita; pembicaraan"
],3,[
  "“balasan” adalah makna 返事[へんじ], bukan 話[はなし].",
  "“konsultasi” adalah makna 相談[そうだん], bukan 話[はなし].",
  "“pesan” adalah makna メッセージ, bukan 話[はなし].",
  "Tepat. 話[はなし] pada konteks ini berarti “cerita; pembicaraan”."
]),q("Pilih kata yang tepat untuk makna “cerita; pembicaraan” dalam kalimat berikut.","面白[おもしろ]い（　）を聞[き]きました。",[
  "話[はなし]",
  "返事[へんじ]",
  "相談[そうだん]",
  "メッセージ"
],0,[
  "Tepat. Gunakan 話[はなし] untuk menyampaikan “cerita; pembicaraan” dalam konteks contoh: Saya mendengar cerita menarik.",
  "返事[へんじ] bermakna “balasan”, bukan “cerita; pembicaraan” yang diminta. Perhatikan konteks kalimat.",
  "相談[そうだん] bermakna “konsultasi”, bukan “cerita; pembicaraan” yang diminta. Perhatikan konteks kalimat.",
  "メッセージ bermakna “pesan”, bukan “cerita; pembicaraan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V456","konsultasi","Kata “konsultasi” digunakan dalam tema teman dan komunikasi. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","先生[せんせい]に相談[そうだん]します。","Saya berkonsultasi dengan guru.",q("Apa makna kata atau ungkapan berikut?","相談[そうだん]",[
  "konsultasi",
  "cerita; pembicaraan",
  "balasan",
  "pesan"
],0,[
  "Tepat. 相談[そうだん] pada konteks ini berarti “konsultasi”.",
  "“cerita; pembicaraan” adalah makna 話[はなし], bukan 相談[そうだん].",
  "“balasan” adalah makna 返事[へんじ], bukan 相談[そうだん].",
  "“pesan” adalah makna メッセージ, bukan 相談[そうだん]."
]),q("Pilih kata yang tepat untuk makna “konsultasi” dalam kalimat berikut.","先生[せんせい]に（　）します。",[
  "話[はなし]",
  "相談[そうだん]",
  "返事[へんじ]",
  "メッセージ"
],1,[
  "話[はなし] bermakna “cerita; pembicaraan”, bukan “konsultasi” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 相談[そうだん] untuk menyampaikan “konsultasi” dalam konteks contoh: Saya berkonsultasi dengan guru.",
  "返事[へんじ] bermakna “balasan”, bukan “konsultasi” yang diminta. Perhatikan konteks kalimat.",
  "メッセージ bermakna “pesan”, bukan “konsultasi” yang diminta. Perhatikan konteks kalimat."
])),
  w("V457","bersama","Dalam konteks teman dan komunikasi, 一緒[いっしょ]に memberi keterangan “bersama”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","一緒[いっしょ]に行[い]きましょう。","Mari pergi bersama.",q("Apa makna kata atau ungkapan berikut?","一緒[いっしょ]に",[
  "secara terpisah",
  "bersama",
  "setelah itu",
  "kemudian; dan"
],1,[
  "“secara terpisah” adalah makna 別々[べつべつ]に, bukan 一緒[いっしょ]に.",
  "Tepat. 一緒[いっしょ]に pada konteks ini berarti “bersama”.",
  "“setelah itu” adalah makna それから, bukan 一緒[いっしょ]に.",
  "“kemudian; dan” adalah makna そして, bukan 一緒[いっしょ]に."
]),q("Pilih kata yang tepat untuk makna “bersama” dalam kalimat berikut.","（　）行[い]きましょう。",[
  "別々[べつべつ]に",
  "それから",
  "一緒[いっしょ]に",
  "そして"
],2,[
  "別々[べつべつ]に bermakna “secara terpisah”, bukan “bersama” yang diminta. Perhatikan konteks kalimat.",
  "それから bermakna “setelah itu”, bukan “bersama” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 一緒[いっしょ]に untuk menyampaikan “bersama” dalam konteks contoh: Mari pergi bersama.",
  "そして bermakna “kemudian; dan”, bukan “bersama” yang diminta. Perhatikan konteks kalimat."
])),
  w("V458","secara terpisah","Dalam konteks teman dan komunikasi, 別々[べつべつ]に memberi keterangan “secara terpisah”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","今日[きょう]は別々[べつべつ]に帰[かえ]ります。","Hari ini kita pulang secara terpisah.",q("Apa makna kata atau ungkapan berikut?","別々[べつべつ]に",[
  "bersama",
  "setelah itu",
  "secara terpisah",
  "kemudian; dan"
],2,[
  "“bersama” adalah makna 一緒[いっしょ]に, bukan 別々[べつべつ]に.",
  "“setelah itu” adalah makna それから, bukan 別々[べつべつ]に.",
  "Tepat. 別々[べつべつ]に pada konteks ini berarti “secara terpisah”.",
  "“kemudian; dan” adalah makna そして, bukan 別々[べつべつ]に."
]),q("Pilih kata yang tepat untuk makna “secara terpisah” dalam kalimat berikut.","今日[きょう]は（　）帰[かえ]ります。",[
  "一緒[いっしょ]に",
  "それから",
  "そして",
  "別々[べつべつ]に"
],3,[
  "一緒[いっしょ]に bermakna “bersama”, bukan “secara terpisah” yang diminta. Perhatikan konteks kalimat.",
  "それから bermakna “setelah itu”, bukan “secara terpisah” yang diminta. Perhatikan konteks kalimat.",
  "そして bermakna “kemudian; dan”, bukan “secara terpisah” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 別々[べつべつ]に untuk menyampaikan “secara terpisah” dalam konteks contoh: Hari ini kita pulang secara terpisah."
])),
  w("V459","menunggu","待[ま]つ adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","駅[えき]で友達[ともだち]を待[ま]ちます。","Saya menunggu teman di stasiun.",q("Apa makna kata atau ungkapan berikut?","待[ま]つ",[
  "memanggil",
  "mengajak",
  "menyampaikan",
  "menunggu"
],3,[
  "“memanggil” adalah makna 呼[よ]ぶ, bukan 待[ま]つ.",
  "“mengajak” adalah makna 誘[さそ]う, bukan 待[ま]つ.",
  "“menyampaikan” adalah makna 伝[つた]える, bukan 待[ま]つ.",
  "Tepat. 待[ま]つ pada konteks ini berarti “menunggu”."
]),q("Pilih kata yang tepat untuk makna “menunggu” dalam kalimat berikut.","駅[えき]で友達[ともだち]を（　）。",[
  "待[ま]ちます",
  "呼[よ]びます",
  "誘[さそ]います",
  "伝[つた]えます"
],0,[
  "Tepat. Gunakan 待[ま]ちます untuk menyampaikan “menunggu” dalam konteks contoh: Saya menunggu teman di stasiun.",
  "呼[よ]びます bermakna “memanggil”, bukan “menunggu” yang diminta. Perhatikan konteks kalimat.",
  "誘[さそ]います bermakna “mengajak”, bukan “menunggu” yang diminta. Perhatikan konteks kalimat.",
  "伝[つた]えます bermakna “menyampaikan”, bukan “menunggu” yang diminta. Perhatikan konteks kalimat."
])),
  w("V460","memanggil","呼[よ]ぶ adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","先生[せんせい]を呼[よ]びます。","Saya memanggil guru.",q("Apa makna kata atau ungkapan berikut?","呼[よ]ぶ",[
  "memanggil",
  "menunggu",
  "mengajak",
  "menyampaikan"
],0,[
  "Tepat. 呼[よ]ぶ pada konteks ini berarti “memanggil”.",
  "“menunggu” adalah makna 待[ま]つ, bukan 呼[よ]ぶ.",
  "“mengajak” adalah makna 誘[さそ]う, bukan 呼[よ]ぶ.",
  "“menyampaikan” adalah makna 伝[つた]える, bukan 呼[よ]ぶ."
]),q("Pilih kata yang tepat untuk makna “memanggil” dalam kalimat berikut.","先生[せんせい]を（　）。",[
  "待[ま]ちます",
  "呼[よ]びます",
  "誘[さそ]います",
  "伝[つた]えます"
],1,[
  "待[ま]ちます bermakna “menunggu”, bukan “memanggil” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 呼[よ]びます untuk menyampaikan “memanggil” dalam konteks contoh: Saya memanggil guru.",
  "誘[さそ]います bermakna “mengajak”, bukan “memanggil” yang diminta. Perhatikan konteks kalimat.",
  "伝[つた]えます bermakna “menyampaikan”, bukan “memanggil” yang diminta. Perhatikan konteks kalimat."
])),
  w("V461","mengajak","誘[さそ]う adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","友達[ともだち]を映画[えいが]に誘[さそ]います。","Saya mengajak teman menonton film.",q("Apa makna kata atau ungkapan berikut?","誘[さそ]う",[
  "memanggil",
  "mengajak",
  "menyampaikan",
  "menunggu"
],1,[
  "“memanggil” adalah makna 呼[よ]ぶ, bukan 誘[さそ]う.",
  "Tepat. 誘[さそ]う pada konteks ini berarti “mengajak”.",
  "“menyampaikan” adalah makna 伝[つた]える, bukan 誘[さそ]う.",
  "“menunggu” adalah makna 待[ま]つ, bukan 誘[さそ]う."
]),q("Pilih kata yang tepat untuk makna “mengajak” dalam kalimat berikut.","友達[ともだち]を映画[えいが]に（　）。",[
  "呼[よ]びます",
  "伝[つた]えます",
  "誘[さそ]います",
  "待[ま]ちます"
],2,[
  "呼[よ]びます bermakna “memanggil”, bukan “mengajak” yang diminta. Perhatikan konteks kalimat.",
  "伝[つた]えます bermakna “menyampaikan”, bukan “mengajak” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 誘[さそ]います untuk menyampaikan “mengajak” dalam konteks contoh: Saya mengajak teman menonton film.",
  "待[ま]ちます bermakna “menunggu”, bukan “mengajak” yang diminta. Perhatikan konteks kalimat."
])),
  w("V462","menyampaikan","伝[つた]える adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","先生[せんせい]に予定[よてい]を伝[つた]えます。","Saya menyampaikan jadwal kepada guru.",q("Apa makna kata atau ungkapan berikut?","伝[つた]える",[
  "mengajak",
  "mengajarkan; memberi tahu",
  "menyampaikan",
  "memanggil"
],2,[
  "“mengajak” adalah makna 誘[さそ]う, bukan 伝[つた]える.",
  "“mengajarkan; memberi tahu” adalah makna 教[おし]える, bukan 伝[つた]える.",
  "Tepat. 伝[つた]える pada konteks ini berarti “menyampaikan”.",
  "“memanggil” adalah makna 呼[よ]ぶ, bukan 伝[つた]える."
]),q("Pilih kata yang tepat untuk makna “menyampaikan” dalam kalimat berikut.","先生[せんせい]に予定[よてい]を（　）。",[
  "誘[さそ]います",
  "教[おし]えます",
  "呼[よ]びます",
  "伝[つた]えます"
],3,[
  "誘[さそ]います bermakna “mengajak”, bukan “menyampaikan” yang diminta. Perhatikan konteks kalimat.",
  "教[おし]えます bermakna “mengajarkan; memberi tahu”, bukan “menyampaikan” yang diminta. Perhatikan konteks kalimat.",
  "呼[よ]びます bermakna “memanggil”, bukan “menyampaikan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 伝[つた]えます untuk menyampaikan “menyampaikan” dalam konteks contoh: Saya menyampaikan jadwal kepada guru."
])),
  w("V463","mengajarkan; memberi tahu","教[おし]える adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","友達[ともだち]に日本語[にほんご]を教[おし]えます。","Saya mengajarkan bahasa Jepang kepada teman.",q("Apa makna kata atau ungkapan berikut?","教[おし]える",[
  "menyampaikan",
  "membantu",
  "mengajak",
  "mengajarkan; memberi tahu"
],3,[
  "“menyampaikan” adalah makna 伝[つた]える, bukan 教[おし]える.",
  "“membantu” adalah makna 手伝[てつだ]う, bukan 教[おし]える.",
  "“mengajak” adalah makna 誘[さそ]う, bukan 教[おし]える.",
  "Tepat. 教[おし]える pada konteks ini berarti “mengajarkan; memberi tahu”."
]),q("Pilih kata yang tepat untuk makna “mengajarkan; memberi tahu” dalam kalimat berikut.","友達[ともだち]に日本語[にほんご]を（　）。",[
  "教[おし]えます",
  "伝[つた]えます",
  "手伝[てつだ]います",
  "誘[さそ]います"
],0,[
  "Tepat. Gunakan 教[おし]えます untuk menyampaikan “mengajarkan; memberi tahu” dalam konteks contoh: Saya mengajarkan bahasa Jepang kepada teman.",
  "伝[つた]えます bermakna “menyampaikan”, bukan “mengajarkan; memberi tahu” yang diminta. Perhatikan konteks kalimat.",
  "手伝[てつだ]います bermakna “membantu”, bukan “mengajarkan; memberi tahu” yang diminta. Perhatikan konteks kalimat.",
  "誘[さそ]います bermakna “mengajak”, bukan “mengajarkan; memberi tahu” yang diminta. Perhatikan konteks kalimat."
])),
  w("V464","membantu","手伝[てつだ]う adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","母[はは]の仕事[しごと]を手伝[てつだ]います。","Saya membantu pekerjaan ibu.",q("Apa makna kata atau ungkapan berikut?","手伝[てつだ]う",[
  "membantu",
  "mengajarkan; memberi tahu",
  "mengirim",
  "menyampaikan"
],0,[
  "Tepat. 手伝[てつだ]う pada konteks ini berarti “membantu”.",
  "“mengajarkan; memberi tahu” adalah makna 教[おし]える, bukan 手伝[てつだ]う.",
  "“mengirim” adalah makna 送[おく]る, bukan 手伝[てつだ]う.",
  "“menyampaikan” adalah makna 伝[つた]える, bukan 手伝[てつだ]う."
]),q("Pilih kata yang tepat untuk makna “membantu” dalam kalimat berikut.","母[はは]の仕事[しごと]を（　）。",[
  "教[おし]えます",
  "手伝[てつだ]います",
  "送[おく]ります",
  "伝[つた]えます"
],1,[
  "教[おし]えます bermakna “mengajarkan; memberi tahu”, bukan “membantu” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 手伝[てつだ]います untuk menyampaikan “membantu” dalam konteks contoh: Saya membantu pekerjaan ibu.",
  "送[おく]ります bermakna “mengirim”, bukan “membantu” yang diminta. Perhatikan konteks kalimat.",
  "伝[つた]えます bermakna “menyampaikan”, bukan “membantu” yang diminta. Perhatikan konteks kalimat."
])),
  w("V465","mengirim","送[おく]る adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","友達[ともだち]にメールを送[おく]ります。","Saya mengirim email kepada teman.",q("Apa makna kata atau ungkapan berikut?","送[おく]る",[
  "membantu",
  "mengirim",
  "menerima",
  "mengajarkan; memberi tahu"
],1,[
  "“membantu” adalah makna 手伝[てつだ]う, bukan 送[おく]る.",
  "Tepat. 送[おく]る pada konteks ini berarti “mengirim”.",
  "“menerima” adalah makna 受[う]け取[と]る, bukan 送[おく]る.",
  "“mengajarkan; memberi tahu” adalah makna 教[おし]える, bukan 送[おく]る."
]),q("Pilih kata yang tepat untuk makna “mengirim” dalam kalimat berikut.","友達[ともだち]にメールを（　）。",[
  "手伝[てつだ]います",
  "受[う]け取[と]ります",
  "送[おく]ります",
  "教[おし]えます"
],2,[
  "手伝[てつだ]います bermakna “membantu”, bukan “mengirim” yang diminta. Perhatikan konteks kalimat.",
  "受[う]け取[と]ります bermakna “menerima”, bukan “mengirim” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 送[おく]ります untuk menyampaikan “mengirim” dalam konteks contoh: Saya mengirim email kepada teman.",
  "教[おし]えます bermakna “mengajarkan; memberi tahu”, bukan “mengirim” yang diminta. Perhatikan konteks kalimat."
])),
  w("V466","menerima","受[う]け取[と]る adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","友達[ともだち]からプレゼントを受[う]け取[と]ります。","Saya menerima hadiah dari teman.",q("Apa makna kata atau ungkapan berikut?","受[う]け取[と]る",[
  "mengirim",
  "menyerahkan",
  "menerima",
  "membantu"
],2,[
  "“mengirim” adalah makna 送[おく]る, bukan 受[う]け取[と]る.",
  "“menyerahkan” adalah makna 渡[わた]す, bukan 受[う]け取[と]る.",
  "Tepat. 受[う]け取[と]る pada konteks ini berarti “menerima”.",
  "“membantu” adalah makna 手伝[てつだ]う, bukan 受[う]け取[と]る."
]),q("Pilih kata yang tepat untuk makna “menerima” dalam kalimat berikut.","友達[ともだち]からプレゼントを（　）。",[
  "送[おく]ります",
  "渡[わた]します",
  "手伝[てつだ]います",
  "受[う]け取[と]ります"
],3,[
  "送[おく]ります bermakna “mengirim”, bukan “menerima” yang diminta. Perhatikan konteks kalimat.",
  "渡[わた]します bermakna “menyerahkan”, bukan “menerima” yang diminta. Perhatikan konteks kalimat.",
  "手伝[てつだ]います bermakna “membantu”, bukan “menerima” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 受[う]け取[と]ります untuk menyampaikan “menerima” dalam konteks contoh: Saya menerima hadiah dari teman."
])),
  w("V467","menyerahkan","渡[わた]す adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","先生[せんせい]に書類[しょるい]を渡[わた]します。","Saya menyerahkan dokumen kepada guru.",q("Apa makna kata atau ungkapan berikut?","渡[わた]す",[
  "menerima",
  "tertawa; tersenyum",
  "mengirim",
  "menyerahkan"
],3,[
  "“menerima” adalah makna 受[う]け取[と]る, bukan 渡[わた]す.",
  "“tertawa; tersenyum” adalah makna 笑[わら]う, bukan 渡[わた]す.",
  "“mengirim” adalah makna 送[おく]る, bukan 渡[わた]す.",
  "Tepat. 渡[わた]す pada konteks ini berarti “menyerahkan”."
]),q("Pilih kata yang tepat untuk makna “menyerahkan” dalam kalimat berikut.","先生[せんせい]に書類[しょるい]を（　）。",[
  "渡[わた]します",
  "受[う]け取[と]ります",
  "笑[わら]います",
  "送[おく]ります"
],0,[
  "Tepat. Gunakan 渡[わた]します untuk menyampaikan “menyerahkan” dalam konteks contoh: Saya menyerahkan dokumen kepada guru.",
  "受[う]け取[と]ります bermakna “menerima”, bukan “menyerahkan” yang diminta. Perhatikan konteks kalimat.",
  "笑[わら]います bermakna “tertawa; tersenyum”, bukan “menyerahkan” yang diminta. Perhatikan konteks kalimat.",
  "送[おく]ります bermakna “mengirim”, bukan “menyerahkan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V468","tertawa; tersenyum","笑[わら]う adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","子供[こども]が笑[わら]います。","Anak itu tertawa.",q("Apa makna kata atau ungkapan berikut?","笑[わら]う",[
  "tertawa; tersenyum",
  "menyerahkan",
  "menangis",
  "menerima"
],0,[
  "Tepat. 笑[わら]う pada konteks ini berarti “tertawa; tersenyum”.",
  "“menyerahkan” adalah makna 渡[わた]す, bukan 笑[わら]う.",
  "“menangis” adalah makna 泣[な]く, bukan 笑[わら]う.",
  "“menerima” adalah makna 受[う]け取[と]る, bukan 笑[わら]う."
]),q("Pilih kata yang tepat untuk makna “tertawa; tersenyum” dalam kalimat berikut.","子供[こども]が（　）。",[
  "渡[わた]します",
  "笑[わら]います",
  "泣[な]きます",
  "受[う]け取[と]ります"
],1,[
  "渡[わた]します bermakna “menyerahkan”, bukan “tertawa; tersenyum” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 笑[わら]います untuk menyampaikan “tertawa; tersenyum” dalam konteks contoh: Anak itu tertawa.",
  "泣[な]きます bermakna “menangis”, bukan “tertawa; tersenyum” yang diminta. Perhatikan konteks kalimat.",
  "受[う]け取[と]ります bermakna “menerima”, bukan “tertawa; tersenyum” yang diminta. Perhatikan konteks kalimat."
])),
  w("V469","menangis","泣[な]く adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","赤[あか]ちゃんが泣[な]きます。","Bayi itu menangis.",q("Apa makna kata atau ungkapan berikut?","泣[な]く",[
  "tertawa; tersenyum",
  "menangis",
  "gembira",
  "menyerahkan"
],1,[
  "“tertawa; tersenyum” adalah makna 笑[わら]う, bukan 泣[な]く.",
  "Tepat. 泣[な]く pada konteks ini berarti “menangis”.",
  "“gembira” adalah makna 喜[よろこ]ぶ, bukan 泣[な]く.",
  "“menyerahkan” adalah makna 渡[わた]す, bukan 泣[な]く."
]),q("Pilih kata yang tepat untuk makna “menangis” dalam kalimat berikut.","赤[あか]ちゃんが（　）。",[
  "笑[わら]います",
  "喜[よろこ]びます",
  "泣[な]きます",
  "渡[わた]します"
],2,[
  "笑[わら]います bermakna “tertawa; tersenyum”, bukan “menangis” yang diminta. Perhatikan konteks kalimat.",
  "喜[よろこ]びます bermakna “gembira”, bukan “menangis” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 泣[な]きます untuk menyampaikan “menangis” dalam konteks contoh: Bayi itu menangis.",
  "渡[わた]します bermakna “menyerahkan”, bukan “menangis” yang diminta. Perhatikan konteks kalimat."
])),
  w("V470","gembira","喜[よろこ]ぶ adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","友達[ともだち]が喜[よろこ]びます。","Teman saya gembira.",q("Apa makna kata atau ungkapan berikut?","喜[よろこ]ぶ",[
  "menangis",
  "berdiskusi",
  "gembira",
  "tertawa; tersenyum"
],2,[
  "“menangis” adalah makna 泣[な]く, bukan 喜[よろこ]ぶ.",
  "“berdiskusi” adalah makna 話[はな]し合[あ]う, bukan 喜[よろこ]ぶ.",
  "Tepat. 喜[よろこ]ぶ pada konteks ini berarti “gembira”.",
  "“tertawa; tersenyum” adalah makna 笑[わら]う, bukan 喜[よろこ]ぶ."
]),q("Pilih kata yang tepat untuk makna “gembira” dalam kalimat berikut.","友達[ともだち]が（　）。",[
  "泣[な]きます",
  "話[はな]し合[あ]います",
  "笑[わら]います",
  "喜[よろこ]びます"
],3,[
  "泣[な]きます bermakna “menangis”, bukan “gembira” yang diminta. Perhatikan konteks kalimat.",
  "話[はな]し合[あ]います bermakna “berdiskusi”, bukan “gembira” yang diminta. Perhatikan konteks kalimat.",
  "笑[わら]います bermakna “tertawa; tersenyum”, bukan “gembira” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 喜[よろこ]びます untuk menyampaikan “gembira” dalam konteks contoh: Teman saya gembira."
])),
  w("V471","berdiskusi","話[はな]し合[あ]う adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","友達[ともだち]と予定[よてい]を話[はな]し合[あ]います。","Saya mendiskusikan rencana dengan teman.",q("Apa makna kata atau ungkapan berikut?","話[はな]し合[あ]う",[
  "gembira",
  "mengetahui",
  "menangis",
  "berdiskusi"
],3,[
  "“gembira” adalah makna 喜[よろこ]ぶ, bukan 話[はな]し合[あ]う.",
  "“mengetahui” adalah makna 知[し]る, bukan 話[はな]し合[あ]う.",
  "“menangis” adalah makna 泣[な]く, bukan 話[はな]し合[あ]う.",
  "Tepat. 話[はな]し合[あ]う pada konteks ini berarti “berdiskusi”."
]),q("Pilih kata yang tepat untuk makna “berdiskusi” dalam kalimat berikut.","友達[ともだち]と予定[よてい]を（　）。",[
  "話[はな]し合[あ]います",
  "喜[よろこ]びます",
  "知[し]ります",
  "泣[な]きます"
],0,[
  "Tepat. Gunakan 話[はな]し合[あ]います untuk menyampaikan “berdiskusi” dalam konteks contoh: Saya mendiskusikan rencana dengan teman.",
  "喜[よろこ]びます bermakna “gembira”, bukan “berdiskusi” yang diminta. Perhatikan konteks kalimat.",
  "知[し]ります bermakna “mengetahui”, bukan “berdiskusi” yang diminta. Perhatikan konteks kalimat.",
  "泣[な]きます bermakna “menangis”, bukan “berdiskusi” yang diminta. Perhatikan konteks kalimat."
])),
  w("V472","mengetahui","知[し]る adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","今日[きょう]、そのニュースを知[し]ります。","Saya mengetahui berita itu hari ini.",q("Apa makna kata atau ungkapan berikut?","知[し]る",[
  "mengetahui",
  "berdiskusi",
  "mengerti",
  "gembira"
],0,[
  "Tepat. 知[し]る pada konteks ini berarti “mengetahui”.",
  "“berdiskusi” adalah makna 話[はな]し合[あ]う, bukan 知[し]る.",
  "“mengerti” adalah makna 分[わ]かる, bukan 知[し]る.",
  "“gembira” adalah makna 喜[よろこ]ぶ, bukan 知[し]る."
]),q("Pilih kata yang tepat untuk makna “mengetahui” dalam kalimat berikut.","今日[きょう]、そのニュースを（　）。",[
  "話[はな]し合[あ]います",
  "知[し]ります",
  "分[わ]かります",
  "喜[よろこ]びます"
],1,[
  "話[はな]し合[あ]います bermakna “berdiskusi”, bukan “mengetahui” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 知[し]ります untuk menyampaikan “mengetahui” dalam konteks contoh: Saya mengetahui berita itu hari ini.",
  "分[わ]かります bermakna “mengerti”, bukan “mengetahui” yang diminta. Perhatikan konteks kalimat.",
  "喜[よろこ]びます bermakna “gembira”, bukan “mengetahui” yang diminta. Perhatikan konteks kalimat."
])),
  w("V473","mengerti","分[わ]かる adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","この問題[もんだい]が分[わ]かります。","Saya mengerti soal ini.",q("Apa makna kata atau ungkapan berikut?","分[わ]かる",[
  "mengetahui",
  "mengerti",
  "berkata",
  "berdiskusi"
],1,[
  "“mengetahui” adalah makna 知[し]る, bukan 分[わ]かる.",
  "Tepat. 分[わ]かる pada konteks ini berarti “mengerti”.",
  "“berkata” adalah makna 言[い]う, bukan 分[わ]かる.",
  "“berdiskusi” adalah makna 話[はな]し合[あ]う, bukan 分[わ]かる."
]),q("Pilih kata yang tepat untuk makna “mengerti” dalam kalimat berikut.","この問題[もんだい]が（　）。",[
  "知[し]ります",
  "言[い]います",
  "分[わ]かります",
  "話[はな]し合[あ]います"
],2,[
  "知[し]ります bermakna “mengetahui”, bukan “mengerti” yang diminta. Perhatikan konteks kalimat.",
  "言[い]います bermakna “berkata”, bukan “mengerti” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 分[わ]かります untuk menyampaikan “mengerti” dalam konteks contoh: Saya mengerti soal ini.",
  "話[はな]し合[あ]います bermakna “berdiskusi”, bukan “mengerti” yang diminta. Perhatikan konteks kalimat."
])),
  w("V474","berkata","言[い]う adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","名前[なまえ]を言[い]います。","Saya menyebutkan nama.",q("Apa makna kata atau ungkapan berikut?","言[い]う",[
  "mengerti",
  "mengetahui",
  "berkata",
  "berdiskusi"
],2,[
  "“mengerti” adalah makna 分[わ]かる, bukan 言[い]う.",
  "“mengetahui” adalah makna 知[し]る, bukan 言[い]う.",
  "Tepat. 言[い]う pada konteks ini berarti “berkata”.",
  "“berdiskusi” adalah makna 話[はな]し合[あ]う, bukan 言[い]う."
]),q("Pilih kata yang tepat untuk makna “berkata” dalam kalimat berikut.","名前[なまえ]を（　）。",[
  "分[わ]かります",
  "知[し]ります",
  "話[はな]し合[あ]います",
  "言[い]います"
],3,[
  "分[わ]かります bermakna “mengerti”, bukan “berkata” yang diminta. Perhatikan konteks kalimat.",
  "知[し]ります bermakna “mengetahui”, bukan “berkata” yang diminta. Perhatikan konteks kalimat.",
  "話[はな]し合[あ]います bermakna “berdiskusi”, bukan “berkata” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 言[い]います untuk menyampaikan “berkata” dalam konteks contoh: Saya menyebutkan nama."
])),
  w("V475","pertanyaan","Kata “pertanyaan” digunakan dalam tema teman dan komunikasi. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","先生[せんせい]に質問[しつもん]があります。","Saya punya pertanyaan untuk guru.",q("Apa makna kata atau ungkapan berikut?","質問[しつもん]",[
  "jawaban",
  "konsultasi",
  "cerita; pembicaraan",
  "pertanyaan"
],3,[
  "“jawaban” adalah makna 答[こた]え, bukan 質問[しつもん].",
  "“konsultasi” adalah makna 相談[そうだん], bukan 質問[しつもん].",
  "“cerita; pembicaraan” adalah makna 話[はなし], bukan 質問[しつもん].",
  "Tepat. 質問[しつもん] pada konteks ini berarti “pertanyaan”."
]),q("Pilih kata yang tepat untuk makna “pertanyaan” dalam kalimat berikut.","先生[せんせい]に（　）があります。",[
  "質問[しつもん]",
  "答[こた]え",
  "相談[そうだん]",
  "話[はなし]"
],0,[
  "Tepat. Gunakan 質問[しつもん] untuk menyampaikan “pertanyaan” dalam konteks contoh: Saya punya pertanyaan untuk guru.",
  "答[こた]え bermakna “jawaban”, bukan “pertanyaan” yang diminta. Perhatikan konteks kalimat.",
  "相談[そうだん] bermakna “konsultasi”, bukan “pertanyaan” yang diminta. Perhatikan konteks kalimat.",
  "話[はなし] bermakna “cerita; pembicaraan”, bukan “pertanyaan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V476","jawaban","Kata “jawaban” digunakan dalam tema teman dan komunikasi. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","答[こた]えを書[か]きます。","Saya menulis jawaban.",q("Apa makna kata atau ungkapan berikut?","答[こた]え",[
  "jawaban",
  "pertanyaan",
  "konsultasi",
  "cerita; pembicaraan"
],0,[
  "Tepat. 答[こた]え pada konteks ini berarti “jawaban”.",
  "“pertanyaan” adalah makna 質問[しつもん], bukan 答[こた]え.",
  "“konsultasi” adalah makna 相談[そうだん], bukan 答[こた]え.",
  "“cerita; pembicaraan” adalah makna 話[はなし], bukan 答[こた]え."
]),q("Pilih kata yang tepat untuk makna “jawaban” dalam kalimat berikut.","（　）を書[か]きます。",[
  "質問[しつもん]",
  "答[こた]え",
  "相談[そうだん]",
  "話[はなし]"
],1,[
  "質問[しつもん] bermakna “pertanyaan”, bukan “jawaban” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 答[こた]え untuk menyampaikan “jawaban” dalam konteks contoh: Saya menulis jawaban.",
  "相談[そうだん] bermakna “konsultasi”, bukan “jawaban” yang diminta. Perhatikan konteks kalimat.",
  "話[はなし] bermakna “cerita; pembicaraan”, bukan “jawaban” yang diminta. Perhatikan konteks kalimat."
])),
  w("V477","setelah itu","Dalam konteks teman dan komunikasi, それから memberi keterangan “setelah itu”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","それから、家[いえ]に帰[かえ]ります。","Setelah itu, saya pulang.",
q("Apa makna kata atau ungkapan berikut?","それから",["pertama-tama","setelah itu","tetapi","oleh karena itu"],1,["“pertama-tama” adalah makna まず, bukan それから.","Tepat. それから pada konteks ini berarti “setelah itu”.","“tetapi” adalah makna でも, bukan それから.","“oleh karena itu” adalah makna だから, bukan それから."]),
q("Pilih kata yang tepat untuk makna “setelah itu” dalam kalimat berikut.","（　）、家[いえ]に帰[かえ]ります。",["まず","でも","それから","だから"],2,["まず bermakna “pertama-tama”, bukan “setelah itu” yang diminta. Perhatikan konteks kalimat.","でも bermakna “tetapi”, bukan “setelah itu” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan それから untuk menyampaikan “setelah itu” dalam konteks contoh: Setelah itu, saya pulang.","だから bermakna “oleh karena itu”, bukan “setelah itu” yang diminta. Perhatikan konteks kalimat."])),
  w("V478","kemudian; dan","Dalam konteks teman dan komunikasi, そして memberi keterangan “kemudian; dan”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","朝[あさ]ご飯[はん]を食[た]べます。そして、学校[がっこう]に行[い]きます。","Saya sarapan. Kemudian pergi ke sekolah.",
q("Apa makna kata atau ungkapan berikut?","そして",["pertama-tama","tetapi","kemudian; dan","oleh karena itu"],2,["“pertama-tama” adalah makna まず, bukan そして.","“tetapi” adalah makna でも, bukan そして.","Tepat. そして pada konteks ini berarti “kemudian; dan”.","“oleh karena itu” adalah makna だから, bukan そして."]),
q("Pilih kata yang tepat untuk makna “kemudian; dan” dalam kalimat berikut.","朝[あさ]ご飯[はん]を食[た]べます。（　）、学校[がっこう]に行[い]きます。",["まず","でも","だから","そして"],3,["まず bermakna “pertama-tama”, bukan “kemudian; dan” yang diminta. Perhatikan konteks kalimat.","でも bermakna “tetapi”, bukan “kemudian; dan” yang diminta. Perhatikan konteks kalimat.","だから bermakna “oleh karena itu”, bukan “kemudian; dan” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan そして untuk menyampaikan “kemudian; dan” dalam konteks contoh: Saya sarapan. Kemudian pergi ke sekolah."])),
  w("V479","tetapi","Dalam konteks teman dan komunikasi, でも memberi keterangan “tetapi”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","行[い]きたいです。でも、時間[じかん]がありません。","Saya ingin pergi, tetapi tidak punya waktu.",q("Apa makna kata atau ungkapan berikut?","でも",[
  "kemudian; dan",
  "oleh karena itu",
  "setelah itu",
  "tetapi"
],3,[
  "“kemudian; dan” adalah makna そして, bukan でも.",
  "“oleh karena itu” adalah makna だから, bukan でも.",
  "“setelah itu” adalah makna それから, bukan でも.",
  "Tepat. でも pada konteks ini berarti “tetapi”."
]),q("Pilih kata yang tepat untuk makna “tetapi” dalam kalimat berikut.","行[い]きたいです。（　）、時間[じかん]がありません。",[
  "でも",
  "そして",
  "だから",
  "それから"
],0,[
  "Tepat. Gunakan でも untuk menyampaikan “tetapi” dalam konteks contoh: Saya ingin pergi, tetapi tidak punya waktu.",
  "そして bermakna “kemudian; dan”, bukan “tetapi” yang diminta. Perhatikan konteks kalimat.",
  "だから bermakna “oleh karena itu”, bukan “tetapi” yang diminta. Perhatikan konteks kalimat.",
  "それから bermakna “setelah itu”, bukan “tetapi” yang diminta. Perhatikan konteks kalimat."
])),
  w("V480","oleh karena itu","Dalam konteks teman dan komunikasi, だから memberi keterangan “oleh karena itu”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","雨[あめ]です。だから、行[い]きません。","Sedang hujan. Karena itu, saya tidak pergi.",q("Apa makna kata atau ungkapan berikut?","だから",[
  "oleh karena itu",
  "tetapi",
  "kemudian; dan",
  "setelah itu"
],0,[
  "Tepat. だから pada konteks ini berarti “oleh karena itu”.",
  "“tetapi” adalah makna でも, bukan だから.",
  "“kemudian; dan” adalah makna そして, bukan だから.",
  "“setelah itu” adalah makna それから, bukan だから."
]),q("Pilih kata yang tepat untuk makna “oleh karena itu” dalam kalimat berikut.","雨[あめ]です。（　）、行[い]きません。",[
  "でも",
  "だから",
  "そして",
  "それから"
],1,[
  "でも bermakna “tetapi”, bukan “oleh karena itu” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan だから untuk menyampaikan “oleh karena itu” dalam konteks contoh: Sedang hujan. Karena itu, saya tidak pergi.",
  "そして bermakna “kemudian; dan”, bukan “oleh karena itu” yang diminta. Perhatikan konteks kalimat.",
  "それから bermakna “setelah itu”, bukan “oleh karena itu” yang diminta. Perhatikan konteks kalimat."
])),
],kanji:[
  k("K056","teman","Kanji 友 bermakna dasar “teman”. Bacaan on yang dicatat dalam inventaris: ユウ; kun: とも. Dalam 友達 digunakan bacaan ともだち; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "友達",
    "reading": "ともだち",
    "ja": "友達[ともだち]が来[き]ます。",
    "translation": "Teman datang."
  },
  {
    "word": "親友",
    "reading": "しんゆう",
    "ja": "親友[しんゆう]が来[き]ます。",
    "translation": "Sahabat dekat datang."
  }
],q("Apa makna dasar kanji ini?","友",[
  "teman",
  "bertemu",
  "berbicara",
  "mendengar"
],0,[
  "Tepat, makna dasar 友 adalah “teman”. Makna kata utuh tetap mengikuti konteks.",
  "“bertemu” lebih sesuai untuk kanji 会, bukan 友.",
  "“berbicara” lebih sesuai untuk kanji 話, bukan 友.",
  "“mendengar” lebih sesuai untuk kanji 聞, bukan 友."
]),q("Pilih bacaan kata berikut.","友達",[
  "かいしゃいん",
  "ともだち",
  "でんわ",
  "きく"
],1,[
  "Bacaan かいしゃいん dipakai untuk 会社員 pada materi unit ini, bukan untuk 友達.",
  "Tepat. Kata 友達 dibaca ともだち. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan でんわ dipakai untuk 電話 pada materi unit ini, bukan untuk 友達.",
  "Bacaan きく dipakai untuk 聞く pada materi unit ini, bukan untuk 友達."
])),
  k("K057","bertemu","Kanji 会 bermakna dasar “bertemu”. Bacaan on yang dicatat dalam inventaris: カイ; kun: あう. Dalam 会社員 digunakan bacaan かいしゃいん; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "会社員",
    "reading": "かいしゃいん",
    "ja": "父[ちち]は会社員[かいしゃいん]です。",
    "translation": "Ayah saya pegawai perusahaan."
  },
  {
    "word": "会う",
    "reading": "あう",
    "ja": "駅[えき]で友達[ともだち]に会[あ]います。",
    "translation": "Saya bertemu teman di stasiun."
  }
],q("Apa makna dasar kanji ini?","会",[
  "teman",
  "bertemu",
  "berbicara",
  "mendengar"
],1,[
  "“teman” lebih sesuai untuk kanji 友, bukan 会.",
  "Tepat, makna dasar 会 adalah “bertemu”. Makna kata utuh tetap mengikuti konteks.",
  "“berbicara” lebih sesuai untuk kanji 話, bukan 会.",
  "“mendengar” lebih sesuai untuk kanji 聞, bukan 会."
]),q("Pilih bacaan kata berikut.","会社員",[
  "ともだち",
  "でんわ",
  "かいしゃいん",
  "きく"
],2,[
  "Bacaan ともだち dipakai untuk 友達 pada materi unit ini, bukan untuk 会社員.",
  "Bacaan でんわ dipakai untuk 電話 pada materi unit ini, bukan untuk 会社員.",
  "Tepat. Kata 会社員 dibaca かいしゃいん. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan きく dipakai untuk 聞く pada materi unit ini, bukan untuk 会社員."
])),
  k("K058","berbicara","Kanji 話 bermakna dasar “berbicara”. Bacaan on yang dicatat dalam inventaris: ワ; kun: はなす. Dalam 電話 digunakan bacaan でんわ; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "電話",
    "reading": "でんわ",
    "ja": "電話[でんわ]で話[はな]します。",
    "translation": "Saya berbicara lewat telepon."
  },
  {
    "word": "話",
    "reading": "はなし",
    "ja": "面白[おもしろ]い話[はなし]を聞[き]きました。",
    "translation": "Saya mendengar cerita menarik."
  }
],q("Apa makna dasar kanji ini?","話",[
  "teman",
  "bertemu",
  "berbicara",
  "mendengar"
],2,[
  "“teman” lebih sesuai untuk kanji 友, bukan 話.",
  "“bertemu” lebih sesuai untuk kanji 会, bukan 話.",
  "Tepat, makna dasar 話 adalah “berbicara”. Makna kata utuh tetap mengikuti konteks.",
  "“mendengar” lebih sesuai untuk kanji 聞, bukan 話."
]),q("Pilih bacaan kata berikut.","電話",[
  "ともだち",
  "かいしゃいん",
  "きく",
  "でんわ"
],3,[
  "Bacaan ともだち dipakai untuk 友達 pada materi unit ini, bukan untuk 電話.",
  "Bacaan かいしゃいん dipakai untuk 会社員 pada materi unit ini, bukan untuk 電話.",
  "Bacaan きく dipakai untuk 聞く pada materi unit ini, bukan untuk 電話.",
  "Tepat. Kata 電話 dibaca でんわ. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu."
])),
  k("K059","mendengar","Kanji 聞 bermakna dasar “mendengar”. Bacaan on yang dicatat dalam inventaris: ブン・モン; kun: きく. Dalam 聞く digunakan bacaan きく; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "聞く",
    "reading": "きく",
    "ja": "音楽[おんがく]を聞[き]きます。",
    "translation": "Saya mendengarkan musik."
  },
  {
    "word": "聞き取り",
    "reading": "ききとり",
    "ja": "聞[き]き取[と]りの練習[れんしゅう]をします。",
    "translation": "Saya melakukan latihan menyimak."
  }
],q("Apa makna dasar kanji ini?","聞",[
  "teman",
  "bertemu",
  "berbicara",
  "mendengar"
],3,[
  "“teman” lebih sesuai untuk kanji 友, bukan 聞.",
  "“bertemu” lebih sesuai untuk kanji 会, bukan 聞.",
  "“berbicara” lebih sesuai untuk kanji 話, bukan 聞.",
  "Tepat, makna dasar 聞 adalah “mendengar”. Makna kata utuh tetap mengikuti konteks."
]),q("Pilih bacaan kata berikut.","聞く",[
  "きく",
  "ともだち",
  "かいしゃいん",
  "でんわ"
],0,[
  "Tepat. Kata 聞く dibaca きく. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan ともだち dipakai untuk 友達 pada materi unit ini, bukan untuk 聞く.",
  "Bacaan かいしゃいん dipakai untuk 会社員 pada materi unit ini, bukan untuk 聞く.",
  "Bacaan でんわ dipakai untuk 電話 pada materi unit ini, bukan untuk 聞く."
])),
  k("K060","membaca","Kanji 読 bermakna dasar “membaca”. Bacaan on yang dicatat dalam inventaris: ドク; kun: よむ. Dalam 読む digunakan bacaan よむ; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "読む",
    "reading": "よむ",
    "ja": "本[ほん]を読[よ]みます。",
    "translation": "Saya membaca buku."
  },
  {
    "word": "音読",
    "reading": "おんどく",
    "ja": "毎日[まいにち]音読[おんどく]をします。",
    "translation": "Saya membaca nyaring setiap hari."
  }
],q("Apa makna dasar kanji ini?","読",[
  "membaca",
  "teman",
  "bertemu",
  "berbicara"
],0,[
  "Tepat, makna dasar 読 adalah “membaca”. Makna kata utuh tetap mengikuti konteks.",
  "“teman” lebih sesuai untuk kanji 友, bukan 読.",
  "“bertemu” lebih sesuai untuk kanji 会, bukan 読.",
  "“berbicara” lebih sesuai untuk kanji 話, bukan 読."
]),q("Pilih bacaan kata berikut.","読む",[
  "ともだち",
  "よむ",
  "かいしゃいん",
  "でんわ"
],1,[
  "Bacaan ともだち dipakai untuk 友達 pada materi unit ini, bukan untuk 読む.",
  "Tepat. Kata 読む dibaca よむ. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan かいしゃいん dipakai untuk 会社員 pada materi unit ini, bukan untuk 読む.",
  "Bacaan でんわ dipakai untuk 電話 pada materi unit ini, bukan untuk 読む."
])),
]};
