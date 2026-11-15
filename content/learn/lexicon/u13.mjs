// Obo • JLPT N5 • Unit 13. Structured as the supplied u01.mjs.
// Source IDs and readings: JLPT N5 Canonical Content Inventory v1.0.
// Indonesian explanations and exercises are newly authored; QA checks are structural.
const q=(prompt,stem,options,answer,feedback)=>({prompt,stem,options,answer,feedback});
const w=(id,meaning,usage,ja,translation,...questions)=>({id,meaning,usage,examples:[{ja,translation}],questions});
const k=(id,meaning,usage,examples,...questions)=>({id,meaning,usage,examples,questions});
export default {readyUnits:["U13"],vocabulary:[
  w("V481","aturan","Kata “aturan” digunakan dalam tema aturan dan fasilitas umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","学校[がっこう]の規則[きそく]を守[まも]ります。","Saya menaati peraturan sekolah.",q("Apa makna kata atau ungkapan berikut?","規則[きそく]",[
  "larangan",
  "aturan",
  "perhatian; peringatan",
  "keselamatan"
],1,[
  "“larangan” adalah makna 禁止[きんし], bukan 規則[きそく].",
  "Tepat. 規則[きそく] pada konteks ini berarti “aturan”.",
  "“perhatian; peringatan” adalah makna 注意[ちゅうい], bukan 規則[きそく].",
  "“keselamatan” adalah makna 安全[あんぜん], bukan 規則[きそく]."
]),q("Pilih kata yang tepat untuk makna “aturan” dalam kalimat berikut.","学校[がっこう]の（　）を守[まも]ります。",[
  "禁止[きんし]",
  "注意[ちゅうい]",
  "規則[きそく]",
  "安全[あんぜん]"
],2,[
  "禁止[きんし] bermakna “larangan”, bukan “aturan” yang diminta. Perhatikan konteks kalimat.",
  "注意[ちゅうい] bermakna “perhatian; peringatan”, bukan “aturan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 規則[きそく] untuk menyampaikan “aturan” dalam konteks contoh: Saya menaati peraturan sekolah.",
  "安全[あんぜん] bermakna “keselamatan”, bukan “aturan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V482","larangan","Kata “larangan” digunakan dalam tema aturan dan fasilitas umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","ここは撮影[さつえい]禁止[きんし]です。","Di sini dilarang memotret.",q("Apa makna kata atau ungkapan berikut?","禁止[きんし]",[
  "aturan",
  "perhatian; peringatan",
  "larangan",
  "keselamatan"
],2,[
  "“aturan” adalah makna 規則[きそく], bukan 禁止[きんし].",
  "“perhatian; peringatan” adalah makna 注意[ちゅうい], bukan 禁止[きんし].",
  "Tepat. 禁止[きんし] pada konteks ini berarti “larangan”.",
  "“keselamatan” adalah makna 安全[あんぜん], bukan 禁止[きんし]."
]),q("Pilih kata yang tepat untuk makna “larangan” dalam kalimat berikut.","ここは撮影[さつえい]（　）です。",[
  "規則[きそく]",
  "注意[ちゅうい]",
  "安全[あんぜん]",
  "禁止[きんし]"
],3,[
  "規則[きそく] bermakna “aturan”, bukan “larangan” yang diminta. Perhatikan konteks kalimat.",
  "注意[ちゅうい] bermakna “perhatian; peringatan”, bukan “larangan” yang diminta. Perhatikan konteks kalimat.",
  "安全[あんぜん] bermakna “keselamatan”, bukan “larangan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 禁止[きんし] untuk menyampaikan “larangan” dalam konteks contoh: Di sini dilarang memotret."
])),
  w("V483","perhatian; peringatan","Kata “perhatian; peringatan” digunakan dalam tema aturan dan fasilitas umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","車[くるま]に注意[ちゅうい]してください。","Harap berhati-hati terhadap mobil.",q("Apa makna kata atau ungkapan berikut?","注意[ちゅうい]",[
  "larangan",
  "keselamatan",
  "aturan",
  "perhatian; peringatan"
],3,[
  "“larangan” adalah makna 禁止[きんし], bukan 注意[ちゅうい].",
  "“keselamatan” adalah makna 安全[あんぜん], bukan 注意[ちゅうい].",
  "“aturan” adalah makna 規則[きそく], bukan 注意[ちゅうい].",
  "Tepat. 注意[ちゅうい] pada konteks ini berarti “perhatian; peringatan”."
]),q("Pilih kata yang tepat untuk makna “perhatian; peringatan” dalam kalimat berikut.","車[くるま]に（　）してください。",[
  "注意[ちゅうい]",
  "禁止[きんし]",
  "安全[あんぜん]",
  "規則[きそく]"
],0,[
  "Tepat. Gunakan 注意[ちゅうい] untuk menyampaikan “perhatian; peringatan” dalam konteks contoh: Harap berhati-hati terhadap mobil.",
  "禁止[きんし] bermakna “larangan”, bukan “perhatian; peringatan” yang diminta. Perhatikan konteks kalimat.",
  "安全[あんぜん] bermakna “keselamatan”, bukan “perhatian; peringatan” yang diminta. Perhatikan konteks kalimat.",
  "規則[きそく] bermakna “aturan”, bukan “perhatian; peringatan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V484","keselamatan","Kata “keselamatan” digunakan dalam tema aturan dan fasilitas umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","安全[あんぜん]が大切[たいせつ]です。","Keselamatan itu penting.",q("Apa makna kata atau ungkapan berikut?","安全[あんぜん]",[
  "keselamatan",
  "perhatian; peringatan",
  "bahaya; berbahaya",
  "larangan"
],0,[
  "Tepat. 安全[あんぜん] pada konteks ini berarti “keselamatan”.",
  "“perhatian; peringatan” adalah makna 注意[ちゅうい], bukan 安全[あんぜん].",
  "“bahaya; berbahaya” adalah makna 危険[きけん], bukan 安全[あんぜん].",
  "“larangan” adalah makna 禁止[きんし], bukan 安全[あんぜん]."
]),q("Pilih kata yang tepat untuk makna “keselamatan” dalam kalimat berikut.","（　）が大切[たいせつ]です。",[
  "注意[ちゅうい]",
  "安全[あんぜん]",
  "危険[きけん]",
  "禁止[きんし]"
],1,[
  "注意[ちゅうい] bermakna “perhatian; peringatan”, bukan “keselamatan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 安全[あんぜん] untuk menyampaikan “keselamatan” dalam konteks contoh: Keselamatan itu penting.",
  "危険[きけん] bermakna “bahaya; berbahaya”, bukan “keselamatan” yang diminta. Perhatikan konteks kalimat.",
  "禁止[きんし] bermakna “larangan”, bukan “keselamatan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V485","bahaya; berbahaya","Kata “bahaya; berbahaya” digunakan dalam tema aturan dan fasilitas umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","ここは危険[きけん]です。","Tempat ini berbahaya.",q("Apa makna kata atau ungkapan berikut?","危険[きけん]",[
  "keselamatan",
  "bahaya; berbahaya",
  "perhatian; peringatan",
  "izin"
],1,[
  "“keselamatan” adalah makna 安全[あんぜん], bukan 危険[きけん].",
  "Tepat. 危険[きけん] pada konteks ini berarti “bahaya; berbahaya”.",
  "“perhatian; peringatan” adalah makna 注意[ちゅうい], bukan 危険[きけん].",
  "“izin” adalah makna 許可[きょか], bukan 危険[きけん]."
]),q("Pilih kata yang tepat untuk makna “bahaya; berbahaya” dalam kalimat berikut.","ここは（　）です。",[
  "安全[あんぜん]",
  "注意[ちゅうい]",
  "危険[きけん]",
  "許可[きょか]"
],2,[
  "安全[あんぜん] bermakna “keselamatan”, bukan “bahaya; berbahaya” yang diminta. Perhatikan konteks kalimat.",
  "注意[ちゅうい] bermakna “perhatian; peringatan”, bukan “bahaya; berbahaya” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 危険[きけん] untuk menyampaikan “bahaya; berbahaya” dalam konteks contoh: Tempat ini berbahaya.",
  "許可[きょか] bermakna “izin”, bukan “bahaya; berbahaya” yang diminta. Perhatikan konteks kalimat."
])),
  w("V486","kebebasan; bebas","Untuk menerangkan kata benda secara langsung, gunakan 自由[じゆう]な + N bila termasuk な-adjektiva. Sebagai predikat sopan, gunakan 自由[じゆう]です.","今日[きょう]は自由[じゆう]です。","Hari ini bebas.",q("Apa makna kata atau ungkapan berikut?","自由[じゆう]",[
  "bahaya; berbahaya",
  "izin",
  "kebebasan; bebas",
  "keselamatan"
],2,[
  "“bahaya; berbahaya” adalah makna 危険[きけん], bukan 自由[じゆう].",
  "“izin” adalah makna 許可[きょか], bukan 自由[じゆう].",
  "Tepat. 自由[じゆう] pada konteks ini berarti “kebebasan; bebas”.",
  "“keselamatan” adalah makna 安全[あんぜん], bukan 自由[じゆう]."
]),q("Pilih kata yang tepat untuk makna “kebebasan; bebas” dalam kalimat berikut.","今日[きょう]は（　）です。",[
  "危険[きけん]",
  "許可[きょか]",
  "安全[あんぜん]",
  "自由[じゆう]"
],3,[
  "危険[きけん] bermakna “bahaya; berbahaya”, bukan “kebebasan; bebas” yang diminta. Perhatikan konteks kalimat.",
  "許可[きょか] bermakna “izin”, bukan “kebebasan; bebas” yang diminta. Perhatikan konteks kalimat.",
  "安全[あんぜん] bermakna “keselamatan”, bukan “kebebasan; bebas” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 自由[じゆう] untuk menyampaikan “kebebasan; bebas” dalam konteks contoh: Hari ini bebas."
])),
  w("V487","izin","Kata “izin” digunakan dalam tema aturan dan fasilitas umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","先生[せんせい]の許可[きょか]が必要[ひつよう]です。","Izin guru diperlukan.",q("Apa makna kata atau ungkapan berikut?","許可[きょか]",[
  "pengambilan foto",
  "bahaya; berbahaya",
  "pemotretan",
  "izin"
],3,[
  "“pengambilan foto” adalah makna 写真撮影[しゃしんさつえい], bukan 許可[きょか].",
  "“bahaya; berbahaya” adalah makna 危険[きけん], bukan 許可[きょか].",
  "“pemotretan” adalah makna 撮影[さつえい], bukan 許可[きょか].",
  "Tepat. 許可[きょか] pada konteks ini berarti “izin”."
]),q("Pilih kata yang tepat untuk makna “izin” dalam kalimat berikut.","先生[せんせい]の（　）が必要[ひつよう]です。",[
  "許可[きょか]",
  "写真撮影[しゃしんさつえい]",
  "危険[きけん]",
  "撮影[さつえい]"
],0,[
  "Tepat. Gunakan 許可[きょか] untuk menyampaikan “izin” dalam konteks contoh: Izin guru diperlukan.",
  "写真撮影[しゃしんさつえい] bermakna “pengambilan foto”, bukan “izin” yang diminta. Perhatikan konteks kalimat.",
  "危険[きけん] bermakna “bahaya; berbahaya”, bukan “izin” yang diminta. Perhatikan konteks kalimat.",
  "撮影[さつえい] bermakna “pemotretan”, bukan “izin” yang diminta. Perhatikan konteks kalimat."
])),
  w("V488","pengambilan foto","Kata “pengambilan foto” digunakan dalam tema aturan dan fasilitas umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","ここで写真撮影[しゃしんさつえい]はできません。","Dilarang mengambil foto di sini.",
q("Apa makna kata atau ungkapan berikut?","写真撮影[しゃしんさつえい]",["pengambilan foto","izin","perhatian; peringatan","sampah"],0,["Tepat. 写真撮影[しゃしんさつえい] pada konteks ini berarti “pengambilan foto”.","“izin” adalah makna 許可[きょか], bukan 写真撮影[しゃしんさつえい].","“perhatian; peringatan” adalah makna 注意[ちゅうい], bukan 写真撮影[しゃしんさつえい].","“sampah” adalah makna ゴミ, bukan 写真撮影[しゃしんさつえい]."]),
q("Pilih kata yang tepat untuk makna “pengambilan foto” dalam kalimat berikut.","ここで（　）はできません。",["許可[きょか]","写真撮影[しゃしんさつえい]","注意[ちゅうい]","ゴミ"],1,["許可[きょか] bermakna “izin”, bukan “pengambilan foto” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 写真撮影[しゃしんさつえい] untuk menyampaikan “pengambilan foto” dalam konteks contoh: Dilarang mengambil foto di sini.","注意[ちゅうい] bermakna “perhatian; peringatan”, bukan “pengambilan foto” yang diminta. Perhatikan konteks kalimat.","ゴミ bermakna “sampah”, bukan “pengambilan foto” yang diminta. Perhatikan konteks kalimat."])),
  w("V489","pemotretan","Kata “pemotretan” digunakan dalam tema aturan dan fasilitas umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","撮影[さつえい]は無料[むりょう]です。","Pengambilan foto gratis.",
q("Apa makna kata atau ungkapan berikut?","撮影[さつえい]",["perhatian; peringatan","pemotretan","sampah","izin"],1,["“perhatian; peringatan” adalah makna 注意[ちゅうい], bukan 撮影[さつえい].","Tepat. 撮影[さつえい] pada konteks ini berarti “pemotretan”.","“sampah” adalah makna ゴミ, bukan 撮影[さつえい].","“izin” adalah makna 許可[きょか], bukan 撮影[さつえい]."]),
q("Pilih kata yang tepat untuk makna “pemotretan” dalam kalimat berikut.","（　）は無料[むりょう]です。",["注意[ちゅうい]","ゴミ","撮影[さつえい]","許可[きょか]"],2,["注意[ちゅうい] bermakna “perhatian; peringatan”, bukan “pemotretan” yang diminta. Perhatikan konteks kalimat.","ゴミ bermakna “sampah”, bukan “pemotretan” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 撮影[さつえい] untuk menyampaikan “pemotretan” dalam konteks contoh: Pengambilan foto gratis.","許可[きょか] bermakna “izin”, bukan “pemotretan” yang diminta. Perhatikan konteks kalimat."])),
  w("V490","sampah","Kata “sampah” digunakan dalam tema aturan dan fasilitas umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","ゴミを捨[す]てないでください。","Jangan membuang sampah.",q("Apa makna kata atau ungkapan berikut?","ゴミ",[
  "pemotretan",
  "tempat sampah",
  "sampah",
  "pengambilan foto"
],2,[
  "“pemotretan” adalah makna 撮影[さつえい], bukan ゴミ.",
  "“tempat sampah” adalah makna ごみ箱[ばこ], bukan ゴミ.",
  "Tepat. ゴミ pada konteks ini berarti “sampah”.",
  "“pengambilan foto” adalah makna 写真撮影[しゃしんさつえい], bukan ゴミ."
]),q("Pilih kata yang tepat untuk makna “sampah” dalam kalimat berikut.","（　）を捨[す]てないでください。",[
  "撮影[さつえい]",
  "ごみ箱[ばこ]",
  "写真撮影[しゃしんさつえい]",
  "ゴミ"
],3,[
  "撮影[さつえい] bermakna “pemotretan”, bukan “sampah” yang diminta. Perhatikan konteks kalimat.",
  "ごみ箱[ばこ] bermakna “tempat sampah”, bukan “sampah” yang diminta. Perhatikan konteks kalimat.",
  "写真撮影[しゃしんさつえい] bermakna “pengambilan foto”, bukan “sampah” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan ゴミ untuk menyampaikan “sampah” dalam konteks contoh: Jangan membuang sampah."
])),
  w("V491","tempat sampah","Kata “tempat sampah” digunakan dalam tema aturan dan fasilitas umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","ゴミはごみ箱[ばこ]に捨[す]てます。","Sampah dibuang ke tempat sampah.",q("Apa makna kata atau ungkapan berikut?","ごみ箱[ばこ]",[
  "sampah",
  "dekat pintu masuk",
  "pemotretan",
  "tempat sampah"
],3,[
  "“sampah” adalah makna ゴミ, bukan ごみ箱[ばこ].",
  "“dekat pintu masuk” adalah makna 入口付近[いりぐちふきん], bukan ごみ箱[ばこ].",
  "“pemotretan” adalah makna 撮影[さつえい], bukan ごみ箱[ばこ].",
  "Tepat. ごみ箱[ばこ] pada konteks ini berarti “tempat sampah”."
]),q("Pilih kata yang tepat untuk makna “tempat sampah” dalam kalimat berikut.","ゴミは（　）に捨[す]てます。",[
  "ごみ箱[ばこ]",
  "ゴミ",
  "入口付近[いりぐちふきん]",
  "撮影[さつえい]"
],0,[
  "Tepat. Gunakan ごみ箱[ばこ] untuk menyampaikan “tempat sampah” dalam konteks contoh: Sampah dibuang ke tempat sampah.",
  "ゴミ bermakna “sampah”, bukan “tempat sampah” yang diminta. Perhatikan konteks kalimat.",
  "入口付近[いりぐちふきん] bermakna “dekat pintu masuk”, bukan “tempat sampah” yang diminta. Perhatikan konteks kalimat.",
  "撮影[さつえい] bermakna “pemotretan”, bukan “tempat sampah” yang diminta. Perhatikan konteks kalimat."
])),
  w("V492","dekat pintu masuk","Kata “dekat pintu masuk” digunakan dalam tema aturan dan fasilitas umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","入口付近[いりぐちふきん]で待[ま]ってください。","Harap menunggu dekat pintu masuk.",q("Apa makna kata atau ungkapan berikut?","入口付近[いりぐちふきん]",[
  "dekat pintu masuk",
  "tempat sampah",
  "sampah",
  "pemotretan"
],0,[
  "Tepat. 入口付近[いりぐちふきん] pada konteks ini berarti “dekat pintu masuk”.",
  "“tempat sampah” adalah makna ごみ箱[ばこ], bukan 入口付近[いりぐちふきん].",
  "“sampah” adalah makna ゴミ, bukan 入口付近[いりぐちふきん].",
  "“pemotretan” adalah makna 撮影[さつえい], bukan 入口付近[いりぐちふきん]."
]),q("Pilih kata yang tepat untuk makna “dekat pintu masuk” dalam kalimat berikut.","（　）で待[ま]ってください。",[
  "ごみ箱[ばこ]",
  "入口付近[いりぐちふきん]",
  "ゴミ",
  "撮影[さつえい]"
],1,[
  "ごみ箱[ばこ] bermakna “tempat sampah”, bukan “dekat pintu masuk” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 入口付近[いりぐちふきん] untuk menyampaikan “dekat pintu masuk” dalam konteks contoh: Harap menunggu dekat pintu masuk.",
  "ゴミ bermakna “sampah”, bukan “dekat pintu masuk” yang diminta. Perhatikan konteks kalimat.",
  "撮影[さつえい] bermakna “pemotretan”, bukan “dekat pintu masuk” yang diminta. Perhatikan konteks kalimat."
])),
  w("V493","tempat parkir","Dalam tema aturan dan fasilitas umum, kata ini menunjuk tempat parkir. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","駐車場[ちゅうしゃじょう]はどこですか。","Di mana tempat parkir?",q("Apa makna kata atau ungkapan berikut?","駐車場[ちゅうしゃじょう]",[
  "mesin penjual otomatis",
  "tempat parkir",
  "tangga",
  "lift"
],1,[
  "“mesin penjual otomatis” adalah makna 自動販売機[じどうはんばいき], bukan 駐車場[ちゅうしゃじょう].",
  "Tepat. 駐車場[ちゅうしゃじょう] pada konteks ini berarti “tempat parkir”.",
  "“tangga” adalah makna 階段[かいだん], bukan 駐車場[ちゅうしゃじょう].",
  "“lift” adalah makna エレベーター, bukan 駐車場[ちゅうしゃじょう]."
]),q("Pilih kata yang tepat untuk makna “tempat parkir” dalam kalimat berikut.","（　）はどこですか。",[
  "自動販売機[じどうはんばいき]",
  "階段[かいだん]",
  "駐車場[ちゅうしゃじょう]",
  "エレベーター"
],2,[
  "自動販売機[じどうはんばいき] bermakna “mesin penjual otomatis”, bukan “tempat parkir” yang diminta. Perhatikan konteks kalimat.",
  "階段[かいだん] bermakna “tangga”, bukan “tempat parkir” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 駐車場[ちゅうしゃじょう] untuk menyampaikan “tempat parkir” dalam konteks contoh: Di mana tempat parkir?",
  "エレベーター bermakna “lift”, bukan “tempat parkir” yang diminta. Perhatikan konteks kalimat."
])),
  w("V494","mesin penjual otomatis","Dalam tema aturan dan fasilitas umum, kata ini menunjuk mesin penjual otomatis. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","自動販売機[じどうはんばいき]で水[みず]を買[か]いました。","Saya membeli air dari mesin penjual otomatis.",q("Apa makna kata atau ungkapan berikut?","自動販売機[じどうはんばいき]",[
  "tempat parkir",
  "tangga",
  "mesin penjual otomatis",
  "lift"
],2,[
  "“tempat parkir” adalah makna 駐車場[ちゅうしゃじょう], bukan 自動販売機[じどうはんばいき].",
  "“tangga” adalah makna 階段[かいだん], bukan 自動販売機[じどうはんばいき].",
  "Tepat. 自動販売機[じどうはんばいき] pada konteks ini berarti “mesin penjual otomatis”.",
  "“lift” adalah makna エレベーター, bukan 自動販売機[じどうはんばいき]."
]),q("Pilih kata yang tepat untuk makna “mesin penjual otomatis” dalam kalimat berikut.","（　）で水[みず]を買[か]いました。",[
  "駐車場[ちゅうしゃじょう]",
  "階段[かいだん]",
  "エレベーター",
  "自動販売機[じどうはんばいき]"
],3,[
  "駐車場[ちゅうしゃじょう] bermakna “tempat parkir”, bukan “mesin penjual otomatis” yang diminta. Perhatikan konteks kalimat.",
  "階段[かいだん] bermakna “tangga”, bukan “mesin penjual otomatis” yang diminta. Perhatikan konteks kalimat.",
  "エレベーター bermakna “lift”, bukan “mesin penjual otomatis” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 自動販売機[じどうはんばいき] untuk menyampaikan “mesin penjual otomatis” dalam konteks contoh: Saya membeli air dari mesin penjual otomatis."
])),
  w("V495","tangga","Dalam tema aturan dan fasilitas umum, kata ini menunjuk tangga. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","階段[かいだん]を上[あ]がります。","Saya naik tangga.",q("Apa makna kata atau ungkapan berikut?","階段[かいだん]",[
  "mesin penjual otomatis",
  "lift",
  "tempat parkir",
  "tangga"
],3,[
  "“mesin penjual otomatis” adalah makna 自動販売機[じどうはんばいき], bukan 階段[かいだん].",
  "“lift” adalah makna エレベーター, bukan 階段[かいだん].",
  "“tempat parkir” adalah makna 駐車場[ちゅうしゃじょう], bukan 階段[かいだん].",
  "Tepat. 階段[かいだん] pada konteks ini berarti “tangga”."
]),q("Pilih kata yang tepat untuk makna “tangga” dalam kalimat berikut.","（　）を上[あ]がります。",[
  "階段[かいだん]",
  "自動販売機[じどうはんばいき]",
  "エレベーター",
  "駐車場[ちゅうしゃじょう]"
],0,[
  "Tepat. Gunakan 階段[かいだん] untuk menyampaikan “tangga” dalam konteks contoh: Saya naik tangga.",
  "自動販売機[じどうはんばいき] bermakna “mesin penjual otomatis”, bukan “tangga” yang diminta. Perhatikan konteks kalimat.",
  "エレベーター bermakna “lift”, bukan “tangga” yang diminta. Perhatikan konteks kalimat.",
  "駐車場[ちゅうしゃじょう] bermakna “tempat parkir”, bukan “tangga” yang diminta. Perhatikan konteks kalimat."
])),
  w("V496","lift","Dalam tema aturan dan fasilitas umum, kata ini menunjuk lift. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","エレベーターに乗[の]ります。","Saya naik lift.",q("Apa makna kata atau ungkapan berikut?","エレベーター",[
  "lift",
  "tangga",
  "eskalator",
  "mesin penjual otomatis"
],0,[
  "Tepat. エレベーター pada konteks ini berarti “lift”.",
  "“tangga” adalah makna 階段[かいだん], bukan エレベーター.",
  "“eskalator” adalah makna エスカレーター, bukan エレベーター.",
  "“mesin penjual otomatis” adalah makna 自動販売機[じどうはんばいき], bukan エレベーター."
]),q("Pilih kata yang tepat untuk makna “lift” dalam kalimat berikut.","（　）に乗[の]ります。",[
  "階段[かいだん]",
  "エレベーター",
  "エスカレーター",
  "自動販売機[じどうはんばいき]"
],1,[
  "階段[かいだん] bermakna “tangga”, bukan “lift” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan エレベーター untuk menyampaikan “lift” dalam konteks contoh: Saya naik lift.",
  "エスカレーター bermakna “eskalator”, bukan “lift” yang diminta. Perhatikan konteks kalimat.",
  "自動販売機[じどうはんばいき] bermakna “mesin penjual otomatis”, bukan “lift” yang diminta. Perhatikan konteks kalimat."
])),
  w("V497","eskalator","Dalam tema aturan dan fasilitas umum, kata ini menunjuk eskalator. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","エスカレーターを使[つか]います。","Saya menggunakan eskalator.",q("Apa makna kata atau ungkapan berikut?","エスカレーター",[
  "lift",
  "eskalator",
  "lorong",
  "tangga"
],1,[
  "“lift” adalah makna エレベーター, bukan エスカレーター.",
  "Tepat. エスカレーター pada konteks ini berarti “eskalator”.",
  "“lorong” adalah makna 廊下[ろうか], bukan エスカレーター.",
  "“tangga” adalah makna 階段[かいだん], bukan エスカレーター."
]),q("Pilih kata yang tepat untuk makna “eskalator” dalam kalimat berikut.","（　）を使[つか]います。",[
  "エレベーター",
  "廊下[ろうか]",
  "エスカレーター",
  "階段[かいだん]"
],2,[
  "エレベーター bermakna “lift”, bukan “eskalator” yang diminta. Perhatikan konteks kalimat.",
  "廊下[ろうか] bermakna “lorong”, bukan “eskalator” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan エスカレーター untuk menyampaikan “eskalator” dalam konteks contoh: Saya menggunakan eskalator.",
  "階段[かいだん] bermakna “tangga”, bukan “eskalator” yang diminta. Perhatikan konteks kalimat."
])),
  w("V498","lorong","Dalam tema aturan dan fasilitas umum, kata ini menunjuk lorong. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","廊下[ろうか]を走[はし]らないでください。","Jangan berlari di lorong.",q("Apa makna kata atau ungkapan berikut?","廊下[ろうか]",[
  "eskalator",
  "toilet",
  "lorong",
  "lift"
],2,[
  "“eskalator” adalah makna エスカレーター, bukan 廊下[ろうか].",
  "“toilet” adalah makna トイレ, bukan 廊下[ろうか].",
  "Tepat. 廊下[ろうか] pada konteks ini berarti “lorong”.",
  "“lift” adalah makna エレベーター, bukan 廊下[ろうか]."
]),q("Pilih kata yang tepat untuk makna “lorong” dalam kalimat berikut.","（　）を走[はし]らないでください。",[
  "エスカレーター",
  "トイレ",
  "エレベーター",
  "廊下[ろうか]"
],3,[
  "エスカレーター bermakna “eskalator”, bukan “lorong” yang diminta. Perhatikan konteks kalimat.",
  "トイレ bermakna “toilet”, bukan “lorong” yang diminta. Perhatikan konteks kalimat.",
  "エレベーター bermakna “lift”, bukan “lorong” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 廊下[ろうか] untuk menyampaikan “lorong” dalam konteks contoh: Jangan berlari di lorong."
])),
  w("V499","toilet","Dalam tema aturan dan fasilitas umum, kata ini menunjuk toilet. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","トイレはどこですか。","Di mana toilet?",q("Apa makna kata atau ungkapan berikut?","トイレ",[
  "lorong",
  "eskalator",
  "lift",
  "toilet"
],3,[
  "“lorong” adalah makna 廊下[ろうか], bukan トイレ.",
  "“eskalator” adalah makna エスカレーター, bukan トイレ.",
  "“lift” adalah makna エレベーター, bukan トイレ.",
  "Tepat. トイレ pada konteks ini berarti “toilet”."
]),q("Pilih kata yang tepat untuk makna “toilet” dalam kalimat berikut.","（　）はどこですか。",[
  "トイレ",
  "廊下[ろうか]",
  "エスカレーター",
  "エレベーター"
],0,[
  "Tepat. Gunakan トイレ untuk menyampaikan “toilet” dalam konteks contoh: Di mana toilet?",
  "廊下[ろうか] bermakna “lorong”, bukan “toilet” yang diminta. Perhatikan konteks kalimat.",
  "エスカレーター bermakna “eskalator”, bukan “toilet” yang diminta. Perhatikan konteks kalimat.",
  "エレベーター bermakna “lift”, bukan “toilet” yang diminta. Perhatikan konteks kalimat."
])),
  w("V500","dilarang merokok","Kata “dilarang merokok” digunakan dalam tema aturan dan fasilitas umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","ここは禁煙[きんえん]です。","Di sini dilarang merokok.",q("Apa makna kata atau ungkapan berikut?","禁煙[きんえん]",[
  "dilarang merokok",
  "merokok",
  "dekat pintu masuk",
  "tempat sampah"
],0,[
  "Tepat. 禁煙[きんえん] pada konteks ini berarti “dilarang merokok”.",
  "“merokok” adalah makna 喫煙[きつえん], bukan 禁煙[きんえん].",
  "“dekat pintu masuk” adalah makna 入口付近[いりぐちふきん], bukan 禁煙[きんえん].",
  "“tempat sampah” adalah makna ごみ箱[ばこ], bukan 禁煙[きんえん]."
]),q("Pilih kata yang tepat untuk makna “dilarang merokok” dalam kalimat berikut.","ここは（　）です。",[
  "喫煙[きつえん]",
  "禁煙[きんえん]",
  "入口付近[いりぐちふきん]",
  "ごみ箱[ばこ]"
],1,[
  "喫煙[きつえん] bermakna “merokok”, bukan “dilarang merokok” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 禁煙[きんえん] untuk menyampaikan “dilarang merokok” dalam konteks contoh: Di sini dilarang merokok.",
  "入口付近[いりぐちふきん] bermakna “dekat pintu masuk”, bukan “dilarang merokok” yang diminta. Perhatikan konteks kalimat.",
  "ごみ箱[ばこ] bermakna “tempat sampah”, bukan “dilarang merokok” yang diminta. Perhatikan konteks kalimat."
])),
  w("V501","merokok","Kata “merokok” digunakan dalam tema aturan dan fasilitas umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","ここで喫煙[きつえん]できますか。","Bolehkah merokok di sini?",q("Apa makna kata atau ungkapan berikut?","喫煙[きつえん]",[
  "dilarang merokok",
  "merokok",
  "dekat pintu masuk",
  "tempat sampah"
],1,[
  "“dilarang merokok” adalah makna 禁煙[きんえん], bukan 喫煙[きつえん].",
  "Tepat. 喫煙[きつえん] pada konteks ini berarti “merokok”.",
  "“dekat pintu masuk” adalah makna 入口付近[いりぐちふきん], bukan 喫煙[きつえん].",
  "“tempat sampah” adalah makna ごみ箱[ばこ], bukan 喫煙[きつえん]."
]),q("Pilih kata yang tepat untuk makna “merokok” dalam kalimat berikut.","ここで（　）できますか。",[
  "禁煙[きんえん]",
  "入口付近[いりぐちふきん]",
  "喫煙[きつえん]",
  "ごみ箱[ばこ]"
],2,[
  "禁煙[きんえん] bermakna “dilarang merokok”, bukan “merokok” yang diminta. Perhatikan konteks kalimat.",
  "入口付近[いりぐちふきん] bermakna “dekat pintu masuk”, bukan “merokok” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 喫煙[きつえん] untuk menyampaikan “merokok” dalam konteks contoh: Bolehkah merokok di sini?",
  "ごみ箱[ばこ] bermakna “tempat sampah”, bukan “merokok” yang diminta. Perhatikan konteks kalimat."
])),
  w("V502","menggunakan","使[つか]う adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","このパソコンを使[つか]います。","Saya menggunakan komputer ini.",q("Apa makna kata atau ungkapan berikut?","使[つか]う",[
  "menyentuh",
  "membuka (sesuatu)",
  "menggunakan",
  "menutup (sesuatu)"
],2,[
  "“menyentuh” adalah makna 触[さわ]る, bukan 使[つか]う.",
  "“membuka (sesuatu)” adalah makna 開[あ]ける, bukan 使[つか]う.",
  "Tepat. 使[つか]う pada konteks ini berarti “menggunakan”.",
  "“menutup (sesuatu)” adalah makna 閉[し]める, bukan 使[つか]う."
]),q("Pilih kata yang tepat untuk makna “menggunakan” dalam kalimat berikut.","このパソコンを（　）。",[
  "触[さわ]ります",
  "開[あ]けます",
  "閉[し]めます",
  "使[つか]います"
],3,[
  "触[さわ]ります bermakna “menyentuh”, bukan “menggunakan” yang diminta. Perhatikan konteks kalimat.",
  "開[あ]けます bermakna “membuka (sesuatu)”, bukan “menggunakan” yang diminta. Perhatikan konteks kalimat.",
  "閉[し]めます bermakna “menutup (sesuatu)”, bukan “menggunakan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 使[つか]います untuk menyampaikan “menggunakan” dalam konteks contoh: Saya menggunakan komputer ini."
])),
  w("V503","menyentuh","触[さわ]る adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","展示物[てんじぶつ]に触[さわ]ります。","Saya menyentuh benda pameran.",q("Apa makna kata atau ungkapan berikut?","触[さわ]る",[
  "menggunakan",
  "membuka (sesuatu)",
  "menutup (sesuatu)",
  "menyentuh"
],3,[
  "“menggunakan” adalah makna 使[つか]う, bukan 触[さわ]る.",
  "“membuka (sesuatu)” adalah makna 開[あ]ける, bukan 触[さわ]る.",
  "“menutup (sesuatu)” adalah makna 閉[し]める, bukan 触[さわ]る.",
  "Tepat. 触[さわ]る pada konteks ini berarti “menyentuh”."
]),q("Pilih kata yang tepat untuk makna “menyentuh” dalam kalimat berikut.","展示物[てんじぶつ]に（　）。",[
  "触[さわ]ります",
  "使[つか]います",
  "開[あ]けます",
  "閉[し]めます"
],0,[
  "Tepat. Gunakan 触[さわ]ります untuk menyampaikan “menyentuh” dalam konteks contoh: Saya menyentuh benda pameran.",
  "使[つか]います bermakna “menggunakan”, bukan “menyentuh” yang diminta. Perhatikan konteks kalimat.",
  "開[あ]けます bermakna “membuka (sesuatu)”, bukan “menyentuh” yang diminta. Perhatikan konteks kalimat.",
  "閉[し]めます bermakna “menutup (sesuatu)”, bukan “menyentuh” yang diminta. Perhatikan konteks kalimat."
])),
  w("V504","membuka (sesuatu)","開[あ]ける adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","窓[まど]を開[あ]けます。","Saya membuka jendela.",q("Apa makna kata atau ungkapan berikut?","開[あ]ける",[
  "membuka (sesuatu)",
  "menyentuh",
  "menutup (sesuatu)",
  "menggunakan"
],0,[
  "Tepat. 開[あ]ける pada konteks ini berarti “membuka (sesuatu)”.",
  "“menyentuh” adalah makna 触[さわ]る, bukan 開[あ]ける.",
  "“menutup (sesuatu)” adalah makna 閉[し]める, bukan 開[あ]ける.",
  "“menggunakan” adalah makna 使[つか]う, bukan 開[あ]ける."
]),q("Pilih kata yang tepat untuk makna “membuka (sesuatu)” dalam kalimat berikut.","窓[まど]を（　）。",[
  "触[さわ]ります",
  "開[あ]けます",
  "閉[し]めます",
  "使[つか]います"
],1,[
  "触[さわ]ります bermakna “menyentuh”, bukan “membuka (sesuatu)” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 開[あ]けます untuk menyampaikan “membuka (sesuatu)” dalam konteks contoh: Saya membuka jendela.",
  "閉[し]めます bermakna “menutup (sesuatu)”, bukan “membuka (sesuatu)” yang diminta. Perhatikan konteks kalimat.",
  "使[つか]います bermakna “menggunakan”, bukan “membuka (sesuatu)” yang diminta. Perhatikan konteks kalimat."
])),
  w("V505","menutup (sesuatu)","閉[し]める adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","ドアを閉[し]めます。","Saya menutup pintu.",q("Apa makna kata atau ungkapan berikut?","閉[し]める",[
  "membuka (sesuatu)",
  "menutup (sesuatu)",
  "mendorong",
  "menyentuh"
],1,[
  "“membuka (sesuatu)” adalah makna 開[あ]ける, bukan 閉[し]める.",
  "Tepat. 閉[し]める pada konteks ini berarti “menutup (sesuatu)”.",
  "“mendorong” adalah makna 押[お]す, bukan 閉[し]める.",
  "“menyentuh” adalah makna 触[さわ]る, bukan 閉[し]める."
]),q("Pilih kata yang tepat untuk makna “menutup (sesuatu)” dalam kalimat berikut.","ドアを（　）。",[
  "開[あ]けます",
  "押[お]します",
  "閉[し]めます",
  "触[さわ]ります"
],2,[
  "開[あ]けます bermakna “membuka (sesuatu)”, bukan “menutup (sesuatu)” yang diminta. Perhatikan konteks kalimat.",
  "押[お]します bermakna “mendorong”, bukan “menutup (sesuatu)” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 閉[し]めます untuk menyampaikan “menutup (sesuatu)” dalam konteks contoh: Saya menutup pintu.",
  "触[さわ]ります bermakna “menyentuh”, bukan “menutup (sesuatu)” yang diminta. Perhatikan konteks kalimat."
])),
  w("V506","mendorong","押[お]す adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","このボタンを押[お]します。","Saya menekan tombol ini.",q("Apa makna kata atau ungkapan berikut?","押[お]す",[
  "menutup (sesuatu)",
  "menarik",
  "mendorong",
  "membuka (sesuatu)"
],2,[
  "“menutup (sesuatu)” adalah makna 閉[し]める, bukan 押[お]す.",
  "“menarik” adalah makna 引[ひ]く, bukan 押[お]す.",
  "Tepat. 押[お]す pada konteks ini berarti “mendorong”.",
  "“membuka (sesuatu)” adalah makna 開[あ]ける, bukan 押[お]す."
]),q("Pilih kata yang tepat untuk makna “mendorong” dalam kalimat berikut.","このボタンを（　）。",[
  "閉[し]めます",
  "引[ひ]きます",
  "開[あ]けます",
  "押[お]します"
],3,[
  "閉[し]めます bermakna “menutup (sesuatu)”, bukan “mendorong” yang diminta. Perhatikan konteks kalimat.",
  "引[ひ]きます bermakna “menarik”, bukan “mendorong” yang diminta. Perhatikan konteks kalimat.",
  "開[あ]けます bermakna “membuka (sesuatu)”, bukan “mendorong” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 押[お]します untuk menyampaikan “mendorong” dalam konteks contoh: Saya menekan tombol ini."
])),
  w("V507","menarik","引[ひ]く adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","このドアを引[ひ]きます。","Saya menarik pintu ini.",q("Apa makna kata atau ungkapan berikut?","引[ひ]く",[
  "mendorong",
  "membuang",
  "menutup (sesuatu)",
  "menarik"
],3,[
  "“mendorong” adalah makna 押[お]す, bukan 引[ひ]く.",
  "“membuang” adalah makna 捨[す]てる, bukan 引[ひ]く.",
  "“menutup (sesuatu)” adalah makna 閉[し]める, bukan 引[ひ]く.",
  "Tepat. 引[ひ]く pada konteks ini berarti “menarik”."
]),q("Pilih kata yang tepat untuk makna “menarik” dalam kalimat berikut.","このドアを（　）。",[
  "引[ひ]きます",
  "押[お]します",
  "捨[す]てます",
  "閉[し]めます"
],0,[
  "Tepat. Gunakan 引[ひ]きます untuk menyampaikan “menarik” dalam konteks contoh: Saya menarik pintu ini.",
  "押[お]します bermakna “mendorong”, bukan “menarik” yang diminta. Perhatikan konteks kalimat.",
  "捨[す]てます bermakna “membuang”, bukan “menarik” yang diminta. Perhatikan konteks kalimat.",
  "閉[し]めます bermakna “menutup (sesuatu)”, bukan “menarik” yang diminta. Perhatikan konteks kalimat."
])),
  w("V508","membuang","捨[す]てる adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","ゴミを捨[す]てます。","Saya membuang sampah.",q("Apa makna kata atau ungkapan berikut?","捨[す]てる",[
  "membuang",
  "menarik",
  "menghapus; mematikan",
  "mendorong"
],0,[
  "Tepat. 捨[す]てる pada konteks ini berarti “membuang”.",
  "“menarik” adalah makna 引[ひ]く, bukan 捨[す]てる.",
  "“menghapus; mematikan” adalah makna 消[け]す, bukan 捨[す]てる.",
  "“mendorong” adalah makna 押[お]す, bukan 捨[す]てる."
]),q("Pilih kata yang tepat untuk makna “membuang” dalam kalimat berikut.","ゴミを（　）。",[
  "引[ひ]きます",
  "捨[す]てます",
  "消[け]します",
  "押[お]します"
],1,[
  "引[ひ]きます bermakna “menarik”, bukan “membuang” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 捨[す]てます untuk menyampaikan “membuang” dalam konteks contoh: Saya membuang sampah.",
  "消[け]します bermakna “menghapus; mematikan”, bukan “membuang” yang diminta. Perhatikan konteks kalimat.",
  "押[お]します bermakna “mendorong”, bukan “membuang” yang diminta. Perhatikan konteks kalimat."
])),
  w("V509","menghapus; mematikan","消[け]す adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","電気[でんき]を消[け]します。","Saya mematikan lampu.",q("Apa makna kata atau ungkapan berikut?","消[け]す",[
  "membuang",
  "menghapus; mematikan",
  "menyalakan; memasang",
  "menarik"
],1,[
  "“membuang” adalah makna 捨[す]てる, bukan 消[け]す.",
  "Tepat. 消[け]す pada konteks ini berarti “menghapus; mematikan”.",
  "“menyalakan; memasang” adalah makna 付[つ]ける, bukan 消[け]す.",
  "“menarik” adalah makna 引[ひ]く, bukan 消[け]す."
]),q("Pilih kata yang tepat untuk makna “menghapus; mematikan” dalam kalimat berikut.","電気[でんき]を（　）。",[
  "捨[す]てます",
  "付[つ]けます",
  "消[け]します",
  "引[ひ]きます"
],2,[
  "捨[す]てます bermakna “membuang”, bukan “menghapus; mematikan” yang diminta. Perhatikan konteks kalimat.",
  "付[つ]けます bermakna “menyalakan; memasang”, bukan “menghapus; mematikan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 消[け]します untuk menyampaikan “menghapus; mematikan” dalam konteks contoh: Saya mematikan lampu.",
  "引[ひ]きます bermakna “menarik”, bukan “menghapus; mematikan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V510","menyalakan; memasang","付[つ]ける adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","電気[でんき]を付[つ]けます。","Saya menyalakan lampu.",q("Apa makna kata atau ungkapan berikut?","付[つ]ける",[
  "menghapus; mematikan",
  "menghentikan (sesuatu)",
  "menyalakan; memasang",
  "membuang"
],2,[
  "“menghapus; mematikan” adalah makna 消[け]す, bukan 付[つ]ける.",
  "“menghentikan (sesuatu)” adalah makna 止[と]める, bukan 付[つ]ける.",
  "Tepat. 付[つ]ける pada konteks ini berarti “menyalakan; memasang”.",
  "“membuang” adalah makna 捨[す]てる, bukan 付[つ]ける."
]),q("Pilih kata yang tepat untuk makna “menyalakan; memasang” dalam kalimat berikut.","電気[でんき]を（　）。",[
  "消[け]します",
  "止[と]めます",
  "捨[す]てます",
  "付[つ]けます"
],3,[
  "消[け]します bermakna “menghapus; mematikan”, bukan “menyalakan; memasang” yang diminta. Perhatikan konteks kalimat.",
  "止[と]めます bermakna “menghentikan (sesuatu)”, bukan “menyalakan; memasang” yang diminta. Perhatikan konteks kalimat.",
  "捨[す]てます bermakna “membuang”, bukan “menyalakan; memasang” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 付[つ]けます untuk menyampaikan “menyalakan; memasang” dalam konteks contoh: Saya menyalakan lampu."
])),
  w("V511","menghentikan (sesuatu)","止[と]める adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","車[くるま]を止[と]めます。","Saya menghentikan mobil.",q("Apa makna kata atau ungkapan berikut?","止[と]める",[
  "menyalakan; memasang",
  "menaati; melindungi",
  "menghapus; mematikan",
  "menghentikan (sesuatu)"
],3,[
  "“menyalakan; memasang” adalah makna 付[つ]ける, bukan 止[と]める.",
  "“menaati; melindungi” adalah makna 守[まも]る, bukan 止[と]める.",
  "“menghapus; mematikan” adalah makna 消[け]す, bukan 止[と]める.",
  "Tepat. 止[と]める pada konteks ini berarti “menghentikan (sesuatu)”."
]),q("Pilih kata yang tepat untuk makna “menghentikan (sesuatu)” dalam kalimat berikut.","車[くるま]を（　）。",[
  "止[と]めます",
  "付[つ]けます",
  "守[まも]ります",
  "消[け]します"
],0,[
  "Tepat. Gunakan 止[と]めます untuk menyampaikan “menghentikan (sesuatu)” dalam konteks contoh: Saya menghentikan mobil.",
  "付[つ]けます bermakna “menyalakan; memasang”, bukan “menghentikan (sesuatu)” yang diminta. Perhatikan konteks kalimat.",
  "守[まも]ります bermakna “menaati; melindungi”, bukan “menghentikan (sesuatu)” yang diminta. Perhatikan konteks kalimat.",
  "消[け]します bermakna “menghapus; mematikan”, bukan “menghentikan (sesuatu)” yang diminta. Perhatikan konteks kalimat."
])),
  w("V512","menaati; melindungi","守[まも]る adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","規則[きそく]を守[まも]ります。","Saya menaati peraturan.",q("Apa makna kata atau ungkapan berikut?","守[まも]る",[
  "menaati; melindungi",
  "menghentikan (sesuatu)",
  "memasukkan",
  "menyalakan; memasang"
],0,[
  "Tepat. 守[まも]る pada konteks ini berarti “menaati; melindungi”.",
  "“menghentikan (sesuatu)” adalah makna 止[と]める, bukan 守[まも]る.",
  "“memasukkan” adalah makna 入[い]れる, bukan 守[まも]る.",
  "“menyalakan; memasang” adalah makna 付[つ]ける, bukan 守[まも]る."
]),q("Pilih kata yang tepat untuk makna “menaati; melindungi” dalam kalimat berikut.","規則[きそく]を（　）。",[
  "止[と]めます",
  "守[まも]ります",
  "入[い]れます",
  "付[つ]けます"
],1,[
  "止[と]めます bermakna “menghentikan (sesuatu)”, bukan “menaati; melindungi” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 守[まも]ります untuk menyampaikan “menaati; melindungi” dalam konteks contoh: Saya menaati peraturan.",
  "入[い]れます bermakna “memasukkan”, bukan “menaati; melindungi” yang diminta. Perhatikan konteks kalimat.",
  "付[つ]けます bermakna “menyalakan; memasang”, bukan “menaati; melindungi” yang diminta. Perhatikan konteks kalimat."
])),
  w("V513","memasukkan","入[い]れる adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","鞄[かばん]に本[ほん]を入[い]れます。","Saya memasukkan buku ke tas.",q("Apa makna kata atau ungkapan berikut?","入[い]れる",[
  "menaati; melindungi",
  "memasukkan",
  "mengeluarkan; menyerahkan",
  "menghentikan (sesuatu)"
],1,[
  "“menaati; melindungi” adalah makna 守[まも]る, bukan 入[い]れる.",
  "Tepat. 入[い]れる pada konteks ini berarti “memasukkan”.",
  "“mengeluarkan; menyerahkan” adalah makna 出[だ]す, bukan 入[い]れる.",
  "“menghentikan (sesuatu)” adalah makna 止[と]める, bukan 入[い]れる."
]),q("Pilih kata yang tepat untuk makna “memasukkan” dalam kalimat berikut.","鞄[かばん]に本[ほん]を（　）。",[
  "守[まも]ります",
  "出[だ]します",
  "入[い]れます",
  "止[と]めます"
],2,[
  "守[まも]ります bermakna “menaati; melindungi”, bukan “memasukkan” yang diminta. Perhatikan konteks kalimat.",
  "出[だ]します bermakna “mengeluarkan; menyerahkan”, bukan “memasukkan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 入[い]れます untuk menyampaikan “memasukkan” dalam konteks contoh: Saya memasukkan buku ke tas.",
  "止[と]めます bermakna “menghentikan (sesuatu)”, bukan “memasukkan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V514","mengeluarkan; menyerahkan","出[だ]す adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","鞄[かばん]から本[ほん]を出[だ]します。","Saya mengeluarkan buku dari tas.",q("Apa makna kata atau ungkapan berikut?","出[だ]す",[
  "memasukkan",
  "duduk",
  "mengeluarkan; menyerahkan",
  "menaati; melindungi"
],2,[
  "“memasukkan” adalah makna 入[い]れる, bukan 出[だ]す.",
  "“duduk” adalah makna 座[すわ]る, bukan 出[だ]す.",
  "Tepat. 出[だ]す pada konteks ini berarti “mengeluarkan; menyerahkan”.",
  "“menaati; melindungi” adalah makna 守[まも]る, bukan 出[だ]す."
]),q("Pilih kata yang tepat untuk makna “mengeluarkan; menyerahkan” dalam kalimat berikut.","鞄[かばん]から本[ほん]を（　）。",[
  "入[い]れます",
  "座[すわ]ります",
  "守[まも]ります",
  "出[だ]します"
],3,[
  "入[い]れます bermakna “memasukkan”, bukan “mengeluarkan; menyerahkan” yang diminta. Perhatikan konteks kalimat.",
  "座[すわ]ります bermakna “duduk”, bukan “mengeluarkan; menyerahkan” yang diminta. Perhatikan konteks kalimat.",
  "守[まも]ります bermakna “menaati; melindungi”, bukan “mengeluarkan; menyerahkan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 出[だ]します untuk menyampaikan “mengeluarkan; menyerahkan” dalam konteks contoh: Saya mengeluarkan buku dari tas."
])),
  w("V515","duduk","座[すわ]る adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","椅子[いす]に座[すわ]ります。","Saya duduk di kursi.",q("Apa makna kata atau ungkapan berikut?","座[すわ]る",[
  "mengeluarkan; menyerahkan",
  "berdiri",
  "memasukkan",
  "duduk"
],3,[
  "“mengeluarkan; menyerahkan” adalah makna 出[だ]す, bukan 座[すわ]る.",
  "“berdiri” adalah makna 立[た]つ, bukan 座[すわ]る.",
  "“memasukkan” adalah makna 入[い]れる, bukan 座[すわ]る.",
  "Tepat. 座[すわ]る pada konteks ini berarti “duduk”."
]),q("Pilih kata yang tepat untuk makna “duduk” dalam kalimat berikut.","椅子[いす]に（　）。",[
  "座[すわ]ります",
  "出[だ]します",
  "立[た]ちます",
  "入[い]れます"
],0,[
  "Tepat. Gunakan 座[すわ]ります untuk menyampaikan “duduk” dalam konteks contoh: Saya duduk di kursi.",
  "出[だ]します bermakna “mengeluarkan; menyerahkan”, bukan “duduk” yang diminta. Perhatikan konteks kalimat.",
  "立[た]ちます bermakna “berdiri”, bukan “duduk” yang diminta. Perhatikan konteks kalimat.",
  "入[い]れます bermakna “memasukkan”, bukan “duduk” yang diminta. Perhatikan konteks kalimat."
])),
  w("V516","berdiri","立[た]つ adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","入口[いりぐち]で立[た]ちます。","Saya berdiri di dekat pintu masuk.",q("Apa makna kata atau ungkapan berikut?","立[た]つ",[
  "berdiri",
  "duduk",
  "mengeluarkan; menyerahkan",
  "memasukkan"
],0,[
  "Tepat. 立[た]つ pada konteks ini berarti “berdiri”.",
  "“duduk” adalah makna 座[すわ]る, bukan 立[た]つ.",
  "“mengeluarkan; menyerahkan” adalah makna 出[だ]す, bukan 立[た]つ.",
  "“memasukkan” adalah makna 入[い]れる, bukan 立[た]つ."
]),q("Pilih kata yang tepat untuk makna “berdiri” dalam kalimat berikut.","入口[いりぐち]で（　）。",[
  "座[すわ]ります",
  "立[た]ちます",
  "出[だ]します",
  "入[い]れます"
],1,[
  "座[すわ]ります bermakna “duduk”, bukan “berdiri” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 立[た]ちます untuk menyampaikan “berdiri” dalam konteks contoh: Saya berdiri di dekat pintu masuk.",
  "出[だ]します bermakna “mengeluarkan; menyerahkan”, bukan “berdiri” yang diminta. Perhatikan konteks kalimat.",
  "入[い]れます bermakna “memasukkan”, bukan “berdiri” yang diminta. Perhatikan konteks kalimat."
])),
  w("V517","dengan tenang","Dalam konteks aturan dan fasilitas umum, 静[しず]かに memberi keterangan “dengan tenang”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","静[しず]かにしてください。","Tolong tenang.",q("Apa makna kata atau ungkapan berikut?","静[しず]かに",[
  "terima kasih; sangat",
  "dengan tenang",
  "segera",
  "sedikit; sebentar"
],1,[
  "“terima kasih; sangat” adalah makna どうも, bukan 静[しず]かに.",
  "Tepat. 静[しず]かに pada konteks ini berarti “dengan tenang”.",
  "“segera” adalah makna すぐ, bukan 静[しず]かに.",
  "“sedikit; sebentar” adalah makna ちょっと, bukan 静[しず]かに."
]),q("Pilih kata yang tepat untuk makna “dengan tenang” dalam kalimat berikut.","（　）してください。",[
  "どうも",
  "すぐ",
  "静[しず]かに",
  "ちょっと"
],2,[
  "どうも bermakna “terima kasih; sangat”, bukan “dengan tenang” yang diminta. Perhatikan konteks kalimat.",
  "すぐ bermakna “segera”, bukan “dengan tenang” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 静[しず]かに untuk menyampaikan “dengan tenang” dalam konteks contoh: Tolong tenang.",
  "ちょっと bermakna “sedikit; sebentar”, bukan “dengan tenang” yang diminta. Perhatikan konteks kalimat."
])),
  w("V518","terima kasih; sangat","Dalam konteks aturan dan fasilitas umum, どうも memberi keterangan “terima kasih; sangat”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","どうもありがとうございます。","Terima kasih banyak.",q("Apa makna kata atau ungkapan berikut?","どうも",[
  "dengan tenang",
  "segera",
  "terima kasih; sangat",
  "sedikit; sebentar"
],2,[
  "“dengan tenang” adalah makna 静[しず]かに, bukan どうも.",
  "“segera” adalah makna すぐ, bukan どうも.",
  "Tepat. どうも pada konteks ini berarti “terima kasih; sangat”.",
  "“sedikit; sebentar” adalah makna ちょっと, bukan どうも."
]),q("Pilih kata yang tepat untuk makna “terima kasih; sangat” dalam kalimat berikut.","（　）ありがとうございます。",[
  "静[しず]かに",
  "すぐ",
  "ちょっと",
  "どうも"
],3,[
  "静[しず]かに bermakna “dengan tenang”, bukan “terima kasih; sangat” yang diminta. Perhatikan konteks kalimat.",
  "すぐ bermakna “segera”, bukan “terima kasih; sangat” yang diminta. Perhatikan konteks kalimat.",
  "ちょっと bermakna “sedikit; sebentar”, bukan “terima kasih; sangat” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan どうも untuk menyampaikan “terima kasih; sangat” dalam konteks contoh: Terima kasih banyak."
])),
  w("V519","segera","Dalam konteks aturan dan fasilitas umum, すぐ memberi keterangan “segera”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","すぐ行[い]きます。","Saya segera pergi.",q("Apa makna kata atau ungkapan berikut?","すぐ",[
  "terima kasih; sangat",
  "sedikit; sebentar",
  "dengan tenang",
  "segera"
],3,[
  "“terima kasih; sangat” adalah makna どうも, bukan すぐ.",
  "“sedikit; sebentar” adalah makna ちょっと, bukan すぐ.",
  "“dengan tenang” adalah makna 静[しず]かに, bukan すぐ.",
  "Tepat. すぐ pada konteks ini berarti “segera”."
]),q("Pilih kata yang tepat untuk makna “segera” dalam kalimat berikut.","（　）行[い]きます。",[
  "すぐ",
  "どうも",
  "ちょっと",
  "静[しず]かに"
],0,[
  "Tepat. Gunakan すぐ untuk menyampaikan “segera” dalam konteks contoh: Saya segera pergi.",
  "どうも bermakna “terima kasih; sangat”, bukan “segera” yang diminta. Perhatikan konteks kalimat.",
  "ちょっと bermakna “sedikit; sebentar”, bukan “segera” yang diminta. Perhatikan konteks kalimat.",
  "静[しず]かに bermakna “dengan tenang”, bukan “segera” yang diminta. Perhatikan konteks kalimat."
])),
  w("V520","sedikit; sebentar","Dalam konteks aturan dan fasilitas umum, ちょっと memberi keterangan “sedikit; sebentar”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","ちょっと待[ま]ってください。","Tolong tunggu sebentar.",q("Apa makna kata atau ungkapan berikut?","ちょっと",[
  "sedikit; sebentar",
  "segera",
  "terima kasih; sangat",
  "dengan tenang"
],0,[
  "Tepat. ちょっと pada konteks ini berarti “sedikit; sebentar”.",
  "“segera” adalah makna すぐ, bukan ちょっと.",
  "“terima kasih; sangat” adalah makna どうも, bukan ちょっと.",
  "“dengan tenang” adalah makna 静[しず]かに, bukan ちょっと."
]),q("Pilih kata yang tepat untuk makna “sedikit; sebentar” dalam kalimat berikut.","（　）待[ま]ってください。",[
  "すぐ",
  "ちょっと",
  "どうも",
  "静[しず]かに"
],1,[
  "すぐ bermakna “segera”, bukan “sedikit; sebentar” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan ちょっと untuk menyampaikan “sedikit; sebentar” dalam konteks contoh: Tolong tunggu sebentar.",
  "どうも bermakna “terima kasih; sangat”, bukan “sedikit; sebentar” yang diminta. Perhatikan konteks kalimat.",
  "静[しず]かに bermakna “dengan tenang”, bukan “sedikit; sebentar” yang diminta. Perhatikan konteks kalimat."
])),
],kanji:[
  k("K061","melihat","Kanji 見 bermakna dasar “melihat”. Bacaan on yang dicatat dalam inventaris: ケン; kun: みる. Dalam 見る digunakan bacaan みる; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[{"word":"見る","reading":"みる","ja":"映画[えいが]を見[み]ます。","translation":"Saya menonton film."},{"word":"見学","reading":"けんがく","ja":"学校[がっこう]を見学[けんがく]します。","translation":"Saya mengunjungi sekolah untuk melihat kegiatannya."}],
q("Apa makna dasar kanji ini?","見",["menulis","melihat","masuk","keluar"],1,["“menulis” lebih sesuai untuk kanji 書, bukan 見.","Tepat, makna dasar 見 adalah “melihat”. Makna kata utuh tetap mengikuti konteks.","“masuk” lebih sesuai untuk kanji 入, bukan 見.","“keluar” lebih sesuai untuk kanji 出, bukan 見."]),
q("Pilih bacaan kata berikut.","見る",["きょうかしょ","いりぐちふきん","みる","だす"],2,["Bacaan きょうかしょ dipakai untuk 教科書 pada materi unit ini, bukan untuk 見る.","Bacaan いりぐちふきん dipakai untuk 入口付近 pada materi unit ini, bukan untuk 見る.","Tepat. Kata 見る dibaca みる. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.","Bacaan だす dipakai untuk 出す pada materi unit ini, bukan untuk 見る."])),
  k("K062","menulis","Kanji 書 bermakna dasar “menulis”. Bacaan on yang dicatat dalam inventaris: ショ; kun: かく. Dalam 教科書 digunakan bacaan きょうかしょ; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "教科書",
    "reading": "きょうかしょ",
    "ja": "教科書[きょうかしょ]を使[つか]います。",
    "translation": "Saya memakai buku pelajaran."
  },
  {
    "word": "書き取り",
    "reading": "かきとり",
    "ja": "書[か]き取[と]りを練習[れんしゅう]します。",
    "translation": "Saya berlatih dikte."
  }
],q("Apa makna dasar kanji ini?","書",[
  "melihat",
  "masuk",
  "menulis",
  "keluar"
],2,[
  "“melihat” lebih sesuai untuk kanji 見, bukan 書.",
  "“masuk” lebih sesuai untuk kanji 入, bukan 書.",
  "Tepat, makna dasar 書 adalah “menulis”. Makna kata utuh tetap mengikuti konteks.",
  "“keluar” lebih sesuai untuk kanji 出, bukan 書."
]),q("Pilih bacaan kata berikut.","教科書",[
  "みる",
  "いりぐちふきん",
  "だす",
  "きょうかしょ"
],3,[
  "Bacaan みる dipakai untuk 見る pada materi unit ini, bukan untuk 教科書.",
  "Bacaan いりぐちふきん dipakai untuk 入口付近 pada materi unit ini, bukan untuk 教科書.",
  "Bacaan だす dipakai untuk 出す pada materi unit ini, bukan untuk 教科書.",
  "Tepat. Kata 教科書 dibaca きょうかしょ. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu."
])),
  k("K063","masuk","Kanji 入 bermakna dasar “masuk”. Bacaan on yang dicatat dalam inventaris: ニュウ; kun: はいる. Dalam 入口付近 digunakan bacaan いりぐちふきん; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "入口付近",
    "reading": "いりぐちふきん",
    "ja": "入口付近[いりぐちふきん]で待[ま]ってください。",
    "translation": "Harap menunggu dekat pintu masuk."
  },
  {
    "word": "入れる",
    "reading": "いれる",
    "ja": "鞄[かばん]に本[ほん]を入[い]れます。",
    "translation": "Saya memasukkan buku ke tas."
  }
],q("Apa makna dasar kanji ini?","入",[
  "melihat",
  "menulis",
  "keluar",
  "masuk"
],3,[
  "“melihat” lebih sesuai untuk kanji 見, bukan 入.",
  "“menulis” lebih sesuai untuk kanji 書, bukan 入.",
  "“keluar” lebih sesuai untuk kanji 出, bukan 入.",
  "Tepat, makna dasar 入 adalah “masuk”. Makna kata utuh tetap mengikuti konteks."
]),q("Pilih bacaan kata berikut.","入口付近",[
  "いりぐちふきん",
  "みる",
  "きょうかしょ",
  "だす"
],0,[
  "Tepat. Kata 入口付近 dibaca いりぐちふきん. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan みる dipakai untuk 見る pada materi unit ini, bukan untuk 入口付近.",
  "Bacaan きょうかしょ dipakai untuk 教科書 pada materi unit ini, bukan untuk 入口付近.",
  "Bacaan だす dipakai untuk 出す pada materi unit ini, bukan untuk 入口付近."
])),
  k("K064","keluar","Kanji 出 bermakna dasar “keluar”. Bacaan on yang dicatat dalam inventaris: シュツ; kun: でる. Dalam 出す digunakan bacaan だす; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "出す",
    "reading": "だす",
    "ja": "鞄[かばん]から本[ほん]を出[だ]します。",
    "translation": "Saya mengeluarkan buku dari tas."
  },
  {
    "word": "引き出し",
    "reading": "ひきだし",
    "ja": "引[ひ]き出[だ]しに鍵[かぎ]があります。",
    "translation": "Ada kunci di dalam laci."
  }
],q("Apa makna dasar kanji ini?","出",[
  "keluar",
  "melihat",
  "menulis",
  "masuk"
],0,[
  "Tepat, makna dasar 出 adalah “keluar”. Makna kata utuh tetap mengikuti konteks.",
  "“melihat” lebih sesuai untuk kanji 見, bukan 出.",
  "“menulis” lebih sesuai untuk kanji 書, bukan 出.",
  "“masuk” lebih sesuai untuk kanji 入, bukan 出."
]),q("Pilih bacaan kata berikut.","出す",[
  "みる",
  "だす",
  "きょうかしょ",
  "いりぐちふきん"
],1,[
  "Bacaan みる dipakai untuk 見る pada materi unit ini, bukan untuk 出す.",
  "Tepat. Kata 出す dibaca だす. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan きょうかしょ dipakai untuk 教科書 pada materi unit ini, bukan untuk 出す.",
  "Bacaan いりぐちふきん dipakai untuk 入口付近 pada materi unit ini, bukan untuk 出す."
])),
  k("K065","beristirahat","Kanji 休 bermakna dasar “beristirahat”. Bacaan on yang dicatat dalam inventaris: キュウ; kun: やすむ. Dalam 休む digunakan bacaan やすむ; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "休む",
    "reading": "やすむ",
    "ja": "日曜日[にちようび]に休[やす]みます。",
    "translation": "Saya beristirahat pada hari Minggu."
  },
  {
    "word": "休み",
    "reading": "やすみ",
    "ja": "明日[あした]は休[やす]みです。",
    "translation": "Besok libur."
  }
],q("Apa makna dasar kanji ini?","休",[
  "melihat",
  "beristirahat",
  "menulis",
  "masuk"
],1,[
  "“melihat” lebih sesuai untuk kanji 見, bukan 休.",
  "Tepat, makna dasar 休 adalah “beristirahat”. Makna kata utuh tetap mengikuti konteks.",
  "“menulis” lebih sesuai untuk kanji 書, bukan 休.",
  "“masuk” lebih sesuai untuk kanji 入, bukan 休."
]),q("Pilih bacaan kata berikut.","休む",[
  "みる",
  "きょうかしょ",
  "やすむ",
  "いりぐちふきん"
],2,[
  "Bacaan みる dipakai untuk 見る pada materi unit ini, bukan untuk 休む.",
  "Bacaan きょうかしょ dipakai untuk 教科書 pada materi unit ini, bukan untuk 休む.",
  "Tepat. Kata 休む dibaca やすむ. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan いりぐちふきん dipakai untuk 入口付近 pada materi unit ini, bukan untuk 休む."
])),
]};
