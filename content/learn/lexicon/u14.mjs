// Obo • JLPT N5 • Unit 14. Structured as the supplied u01.mjs.
// Source IDs and readings: JLPT N5 Canonical Content Inventory v1.0.
// Indonesian explanations and exercises are newly authored; QA checks are structural.
const q=(prompt,stem,options,answer,feedback)=>({prompt,stem,options,answer,feedback});
const w=(id,meaning,usage,ja,translation,...questions)=>({id,meaning,usage,examples:[{ja,translation}],questions});
const k=(id,meaning,usage,examples,...questions)=>({id,meaning,usage,examples,questions});
export default {readyUnits:["U14"],vocabulary:[
  w("V521","dapur","Dalam tema rumah dan letak benda, kata ini menunjuk dapur. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","台所[だいどころ]で料理[りょうり]をします。","Saya memasak di dapur.",q("Apa makna kata atau ungkapan berikut?","台所[だいどころ]",[
  "genkan; ruang masuk rumah",
  "dapur",
  "ruang keluarga",
  "kamar tidur"
],1,[
  "“genkan; ruang masuk rumah” adalah makna 玄関[げんかん], bukan 台所[だいどころ].",
  "Tepat. 台所[だいどころ] pada konteks ini berarti “dapur”.",
  "“ruang keluarga” adalah makna 居間[いま], bukan 台所[だいどころ].",
  "“kamar tidur” adalah makna 寝室[しんしつ], bukan 台所[だいどころ]."
]),q("Pilih kata yang tepat untuk makna “dapur” dalam kalimat berikut.","（　）で料理[りょうり]をします。",[
  "玄関[げんかん]",
  "居間[いま]",
  "台所[だいどころ]",
  "寝室[しんしつ]"
],2,[
  "玄関[げんかん] bermakna “genkan; ruang masuk rumah”, bukan “dapur” yang diminta. Perhatikan konteks kalimat.",
  "居間[いま] bermakna “ruang keluarga”, bukan “dapur” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 台所[だいどころ] untuk menyampaikan “dapur” dalam konteks contoh: Saya memasak di dapur.",
  "寝室[しんしつ] bermakna “kamar tidur”, bukan “dapur” yang diminta. Perhatikan konteks kalimat."
])),
  w("V522","genkan; ruang masuk rumah","Dalam tema rumah dan letak benda, kata ini menunjuk genkan; ruang masuk rumah. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","玄関[げんかん]で靴[くつ]を脱[ぬ]ぎます。","Saya melepas sepatu di genkan.",q("Apa makna kata atau ungkapan berikut?","玄関[げんかん]",[
  "dapur",
  "ruang keluarga",
  "genkan; ruang masuk rumah",
  "kamar tidur"
],2,[
  "“dapur” adalah makna 台所[だいどころ], bukan 玄関[げんかん].",
  "“ruang keluarga” adalah makna 居間[いま], bukan 玄関[げんかん].",
  "Tepat. 玄関[げんかん] pada konteks ini berarti “genkan; ruang masuk rumah”.",
  "“kamar tidur” adalah makna 寝室[しんしつ], bukan 玄関[げんかん]."
]),q("Pilih kata yang tepat untuk makna “genkan; ruang masuk rumah” dalam kalimat berikut.","（　）で靴[くつ]を脱[ぬ]ぎます。",[
  "台所[だいどころ]",
  "居間[いま]",
  "寝室[しんしつ]",
  "玄関[げんかん]"
],3,[
  "台所[だいどころ] bermakna “dapur”, bukan “genkan; ruang masuk rumah” yang diminta. Perhatikan konteks kalimat.",
  "居間[いま] bermakna “ruang keluarga”, bukan “genkan; ruang masuk rumah” yang diminta. Perhatikan konteks kalimat.",
  "寝室[しんしつ] bermakna “kamar tidur”, bukan “genkan; ruang masuk rumah” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 玄関[げんかん] untuk menyampaikan “genkan; ruang masuk rumah” dalam konteks contoh: Saya melepas sepatu di genkan."
])),
  w("V523","ruang keluarga","Dalam tema rumah dan letak benda, kata ini menunjuk ruang keluarga. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","居間[いま]で家族[かぞく]と話[はな]します。","Saya berbicara bersama keluarga di ruang keluarga.",q("Apa makna kata atau ungkapan berikut?","居間[いま]",[
  "genkan; ruang masuk rumah",
  "kamar tidur",
  "dapur",
  "ruang keluarga"
],3,[
  "“genkan; ruang masuk rumah” adalah makna 玄関[げんかん], bukan 居間[いま].",
  "“kamar tidur” adalah makna 寝室[しんしつ], bukan 居間[いま].",
  "“dapur” adalah makna 台所[だいどころ], bukan 居間[いま].",
  "Tepat. 居間[いま] pada konteks ini berarti “ruang keluarga”."
]),q("Pilih kata yang tepat untuk makna “ruang keluarga” dalam kalimat berikut.","（　）で家族[かぞく]と話[はな]します。",[
  "居間[いま]",
  "玄関[げんかん]",
  "寝室[しんしつ]",
  "台所[だいどころ]"
],0,[
  "Tepat. Gunakan 居間[いま] untuk menyampaikan “ruang keluarga” dalam konteks contoh: Saya berbicara bersama keluarga di ruang keluarga.",
  "玄関[げんかん] bermakna “genkan; ruang masuk rumah”, bukan “ruang keluarga” yang diminta. Perhatikan konteks kalimat.",
  "寝室[しんしつ] bermakna “kamar tidur”, bukan “ruang keluarga” yang diminta. Perhatikan konteks kalimat.",
  "台所[だいどころ] bermakna “dapur”, bukan “ruang keluarga” yang diminta. Perhatikan konteks kalimat."
])),
  w("V524","kamar tidur","Dalam tema rumah dan letak benda, kata ini menunjuk kamar tidur. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","寝室[しんしつ]で寝[ね]ます。","Saya tidur di kamar tidur.",q("Apa makna kata atau ungkapan berikut?","寝室[しんしつ]",[
  "kamar tidur",
  "ruang keluarga",
  "halaman; kebun",
  "genkan; ruang masuk rumah"
],0,[
  "Tepat. 寝室[しんしつ] pada konteks ini berarti “kamar tidur”.",
  "“ruang keluarga” adalah makna 居間[いま], bukan 寝室[しんしつ].",
  "“halaman; kebun” adalah makna 庭[にわ], bukan 寝室[しんしつ].",
  "“genkan; ruang masuk rumah” adalah makna 玄関[げんかん], bukan 寝室[しんしつ]."
]),q("Pilih kata yang tepat untuk makna “kamar tidur” dalam kalimat berikut.","（　）で寝[ね]ます。",[
  "居間[いま]",
  "寝室[しんしつ]",
  "庭[にわ]",
  "玄関[げんかん]"
],1,[
  "居間[いま] bermakna “ruang keluarga”, bukan “kamar tidur” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 寝室[しんしつ] untuk menyampaikan “kamar tidur” dalam konteks contoh: Saya tidur di kamar tidur.",
  "庭[にわ] bermakna “halaman; kebun”, bukan “kamar tidur” yang diminta. Perhatikan konteks kalimat.",
  "玄関[げんかん] bermakna “genkan; ruang masuk rumah”, bukan “kamar tidur” yang diminta. Perhatikan konteks kalimat."
])),
  w("V525","halaman; kebun","Dalam tema rumah dan letak benda, kata ini menunjuk halaman; kebun. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","庭[にわ]に花[はな]があります。","Ada bunga di halaman.",q("Apa makna kata atau ungkapan berikut?","庭[にわ]",[
  "kamar tidur",
  "halaman; kebun",
  "kamar mandi",
  "ruang keluarga"
],1,[
  "“kamar tidur” adalah makna 寝室[しんしつ], bukan 庭[にわ].",
  "Tepat. 庭[にわ] pada konteks ini berarti “halaman; kebun”.",
  "“kamar mandi” adalah makna 浴室[よくしつ], bukan 庭[にわ].",
  "“ruang keluarga” adalah makna 居間[いま], bukan 庭[にわ]."
]),q("Pilih kata yang tepat untuk makna “halaman; kebun” dalam kalimat berikut.","（　）に花[はな]があります。",[
  "寝室[しんしつ]",
  "浴室[よくしつ]",
  "庭[にわ]",
  "居間[いま]"
],2,[
  "寝室[しんしつ] bermakna “kamar tidur”, bukan “halaman; kebun” yang diminta. Perhatikan konteks kalimat.",
  "浴室[よくしつ] bermakna “kamar mandi”, bukan “halaman; kebun” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 庭[にわ] untuk menyampaikan “halaman; kebun” dalam konteks contoh: Ada bunga di halaman.",
  "居間[いま] bermakna “ruang keluarga”, bukan “halaman; kebun” yang diminta. Perhatikan konteks kalimat."
])),
  w("V526","kamar mandi","Dalam tema rumah dan letak benda, kata ini menunjuk kamar mandi. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","浴室[よくしつ]を掃除[そうじ]します。","Saya membersihkan kamar mandi.",q("Apa makna kata atau ungkapan berikut?","浴室[よくしつ]",[
  "halaman; kebun",
  "ruang cuci muka",
  "kamar mandi",
  "kamar tidur"
],2,[
  "“halaman; kebun” adalah makna 庭[にわ], bukan 浴室[よくしつ].",
  "“ruang cuci muka” adalah makna 洗面所[せんめんじょ], bukan 浴室[よくしつ].",
  "Tepat. 浴室[よくしつ] pada konteks ini berarti “kamar mandi”.",
  "“kamar tidur” adalah makna 寝室[しんしつ], bukan 浴室[よくしつ]."
]),q("Pilih kata yang tepat untuk makna “kamar mandi” dalam kalimat berikut.","（　）を掃除[そうじ]します。",[
  "庭[にわ]",
  "洗面所[せんめんじょ]",
  "寝室[しんしつ]",
  "浴室[よくしつ]"
],3,[
  "庭[にわ] bermakna “halaman; kebun”, bukan “kamar mandi” yang diminta. Perhatikan konteks kalimat.",
  "洗面所[せんめんじょ] bermakna “ruang cuci muka”, bukan “kamar mandi” yang diminta. Perhatikan konteks kalimat.",
  "寝室[しんしつ] bermakna “kamar tidur”, bukan “kamar mandi” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 浴室[よくしつ] untuk menyampaikan “kamar mandi” dalam konteks contoh: Saya membersihkan kamar mandi."
])),
  w("V527","ruang cuci muka","Dalam tema rumah dan letak benda, kata ini menunjuk ruang cuci muka. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","洗面所[せんめんじょ]で顔[かお]を洗[あら]います。","Saya mencuci muka di tempat cuci muka.",q("Apa makna kata atau ungkapan berikut?","洗面所[せんめんじょ]",[
  "kamar mandi",
  "balkon",
  "halaman; kebun",
  "ruang cuci muka"
],3,[
  "“kamar mandi” adalah makna 浴室[よくしつ], bukan 洗面所[せんめんじょ].",
  "“balkon” adalah makna ベランダ, bukan 洗面所[せんめんじょ].",
  "“halaman; kebun” adalah makna 庭[にわ], bukan 洗面所[せんめんじょ].",
  "Tepat. 洗面所[せんめんじょ] pada konteks ini berarti “ruang cuci muka”."
]),q("Pilih kata yang tepat untuk makna “ruang cuci muka” dalam kalimat berikut.","（　）で顔[かお]を洗[あら]います。",[
  "洗面所[せんめんじょ]",
  "浴室[よくしつ]",
  "ベランダ",
  "庭[にわ]"
],0,[
  "Tepat. Gunakan 洗面所[せんめんじょ] untuk menyampaikan “ruang cuci muka” dalam konteks contoh: Saya mencuci muka di tempat cuci muka.",
  "浴室[よくしつ] bermakna “kamar mandi”, bukan “ruang cuci muka” yang diminta. Perhatikan konteks kalimat.",
  "ベランダ bermakna “balkon”, bukan “ruang cuci muka” yang diminta. Perhatikan konteks kalimat.",
  "庭[にわ] bermakna “halaman; kebun”, bukan “ruang cuci muka” yang diminta. Perhatikan konteks kalimat."
])),
  w("V528","balkon","Dalam tema rumah dan letak benda, kata ini menunjuk balkon. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","ベランダから山[やま]が見[み]えます。","Gunung terlihat dari balkon.",q("Apa makna kata atau ungkapan berikut?","ベランダ",[
  "balkon",
  "ruang cuci muka",
  "kamar mandi",
  "halaman; kebun"
],0,[
  "Tepat. ベランダ pada konteks ini berarti “balkon”.",
  "“ruang cuci muka” adalah makna 洗面所[せんめんじょ], bukan ベランダ.",
  "“kamar mandi” adalah makna 浴室[よくしつ], bukan ベランダ.",
  "“halaman; kebun” adalah makna 庭[にわ], bukan ベランダ."
]),q("Pilih kata yang tepat untuk makna “balkon” dalam kalimat berikut.","（　）から山[やま]が見[み]えます。",[
  "洗面所[せんめんじょ]",
  "ベランダ",
  "浴室[よくしつ]",
  "庭[にわ]"
],1,[
  "洗面所[せんめんじょ] bermakna “ruang cuci muka”, bukan “balkon” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan ベランダ untuk menyampaikan “balkon” dalam konteks contoh: Gunung terlihat dari balkon.",
  "浴室[よくしつ] bermakna “kamar mandi”, bukan “balkon” yang diminta. Perhatikan konteks kalimat.",
  "庭[にわ] bermakna “halaman; kebun”, bukan “balkon” yang diminta. Perhatikan konteks kalimat."
])),
  w("V529","selatan","Kata “selatan” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","窓[まど]は南[みなみ]にあります。","Jendela berada di sisi selatan.",
q("Apa makna kata atau ungkapan berikut?","南[みなみ]",["lantai","selatan","dinding","rak"],1,["“lantai” adalah makna 床[ゆか], bukan 南[みなみ].","Tepat. 南[みなみ] pada konteks ini berarti “selatan”.","“dinding” adalah makna 壁[かべ], bukan 南[みなみ].","“rak” adalah makna 棚[たな], bukan 南[みなみ]."]),
q("Pilih kata yang tepat untuk makna “selatan” dalam kalimat berikut.","窓[まど]は（　）にあります。",["床[ゆか]","壁[かべ]","南[みなみ]","棚[たな]"],2,["床[ゆか] bermakna “lantai”, bukan “selatan” yang diminta. Perhatikan konteks kalimat.","壁[かべ] bermakna “dinding”, bukan “selatan” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 南[みなみ] untuk menyampaikan “selatan” dalam konteks contoh: Jendela berada di sisi selatan.","棚[たな] bermakna “rak”, bukan “selatan” yang diminta. Perhatikan konteks kalimat."])),
  w("V530","lantai","Kata “lantai” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","床[ゆか]を掃除[そうじ]します。","Saya membersihkan lantai.",q("Apa makna kata atau ungkapan berikut?","床[ゆか]",[
  "selatan",
  "dinding",
  "lantai",
  "rak"
],2,[
  "“selatan” adalah makna 南[みなみ], bukan 床[ゆか].",
  "“dinding” adalah makna 壁[かべ], bukan 床[ゆか].",
  "Tepat. 床[ゆか] pada konteks ini berarti “lantai”.",
  "“rak” adalah makna 棚[たな], bukan 床[ゆか]."
]),q("Pilih kata yang tepat untuk makna “lantai” dalam kalimat berikut.","（　）を掃除[そうじ]します。",[
  "南[みなみ]",
  "壁[かべ]",
  "棚[たな]",
  "床[ゆか]"
],3,[
  "南[みなみ] bermakna “selatan”, bukan “lantai” yang diminta. Perhatikan konteks kalimat.",
  "壁[かべ] bermakna “dinding”, bukan “lantai” yang diminta. Perhatikan konteks kalimat.",
  "棚[たな] bermakna “rak”, bukan “lantai” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 床[ゆか] untuk menyampaikan “lantai” dalam konteks contoh: Saya membersihkan lantai."
])),
  w("V531","dinding","Kata “dinding” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","壁[かべ]に写真[しゃしん]があります。","Ada foto di dinding.",q("Apa makna kata atau ungkapan berikut?","壁[かべ]",[
  "lantai",
  "rak",
  "selatan",
  "dinding"
],3,[
  "“lantai” adalah makna 床[ゆか], bukan 壁[かべ].",
  "“rak” adalah makna 棚[たな], bukan 壁[かべ].",
  "“selatan” adalah makna 南[みなみ], bukan 壁[かべ].",
  "Tepat. 壁[かべ] pada konteks ini berarti “dinding”."
]),q("Pilih kata yang tepat untuk makna “dinding” dalam kalimat berikut.","（　）に写真[しゃしん]があります。",[
  "壁[かべ]",
  "床[ゆか]",
  "棚[たな]",
  "南[みなみ]"
],0,[
  "Tepat. Gunakan 壁[かべ] untuk menyampaikan “dinding” dalam konteks contoh: Ada foto di dinding.",
  "床[ゆか] bermakna “lantai”, bukan “dinding” yang diminta. Perhatikan konteks kalimat.",
  "棚[たな] bermakna “rak”, bukan “dinding” yang diminta. Perhatikan konteks kalimat.",
  "南[みなみ] bermakna “selatan”, bukan “dinding” yang diminta. Perhatikan konteks kalimat."
])),
  w("V532","rak","Kata “rak” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","棚[たな]の上[うえ]に本[ほん]があります。","Ada buku di atas rak.",q("Apa makna kata atau ungkapan berikut?","棚[たな]",[
  "rak",
  "dinding",
  "laci",
  "lantai"
],0,[
  "Tepat. 棚[たな] pada konteks ini berarti “rak”.",
  "“dinding” adalah makna 壁[かべ], bukan 棚[たな].",
  "“laci” adalah makna 引[ひ]き出[だ]し, bukan 棚[たな].",
  "“lantai” adalah makna 床[ゆか], bukan 棚[たな]."
]),q("Pilih kata yang tepat untuk makna “rak” dalam kalimat berikut.","（　）の上[うえ]に本[ほん]があります。",[
  "壁[かべ]",
  "棚[たな]",
  "引[ひ]き出[だ]し",
  "床[ゆか]"
],1,[
  "壁[かべ] bermakna “dinding”, bukan “rak” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 棚[たな] untuk menyampaikan “rak” dalam konteks contoh: Ada buku di atas rak.",
  "引[ひ]き出[だ]し bermakna “laci”, bukan “rak” yang diminta. Perhatikan konteks kalimat.",
  "床[ゆか] bermakna “lantai”, bukan “rak” yang diminta. Perhatikan konteks kalimat."
])),
  w("V533","laci","Kata “laci” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","引[ひ]き出[だ]しに鍵[かぎ]があります。","Ada kunci di dalam laci.",q("Apa makna kata atau ungkapan berikut?","引[ひ]き出[だ]し",[
  "rak",
  "laci",
  "kotak",
  "dinding"
],1,[
  "“rak” adalah makna 棚[たな], bukan 引[ひ]き出[だ]し.",
  "Tepat. 引[ひ]き出[だ]し pada konteks ini berarti “laci”.",
  "“kotak” adalah makna 箱[はこ], bukan 引[ひ]き出[だ]し.",
  "“dinding” adalah makna 壁[かべ], bukan 引[ひ]き出[だ]し."
]),q("Pilih kata yang tepat untuk makna “laci” dalam kalimat berikut.","（　）に鍵[かぎ]があります。",[
  "棚[たな]",
  "箱[はこ]",
  "引[ひ]き出[だ]し",
  "壁[かべ]"
],2,[
  "棚[たな] bermakna “rak”, bukan “laci” yang diminta. Perhatikan konteks kalimat.",
  "箱[はこ] bermakna “kotak”, bukan “laci” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 引[ひ]き出[だ]し untuk menyampaikan “laci” dalam konteks contoh: Ada kunci di dalam laci.",
  "壁[かべ] bermakna “dinding”, bukan “laci” yang diminta. Perhatikan konteks kalimat."
])),
  w("V534","kotak","Kata “kotak” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","ここに箱[はこ]があります。","Di sini ada kotak.",q("Apa makna kata atau ungkapan berikut?","箱[はこ]",[
  "laci",
  "meja",
  "kotak",
  "rak"
],2,[
  "“laci” adalah makna 引[ひ]き出[だ]し, bukan 箱[はこ].",
  "“meja” adalah makna テーブル, bukan 箱[はこ].",
  "Tepat. 箱[はこ] pada konteks ini berarti “kotak”.",
  "“rak” adalah makna 棚[たな], bukan 箱[はこ]."
]),q("Pilih kata yang tepat untuk makna “kotak” dalam kalimat berikut.","ここに（　）があります。",[
  "引[ひ]き出[だ]し",
  "テーブル",
  "棚[たな]",
  "箱[はこ]"
],3,[
  "引[ひ]き出[だ]し bermakna “laci”, bukan “kotak” yang diminta. Perhatikan konteks kalimat.",
  "テーブル bermakna “meja”, bukan “kotak” yang diminta. Perhatikan konteks kalimat.",
  "棚[たな] bermakna “rak”, bukan “kotak” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 箱[はこ] untuk menyampaikan “kotak” dalam konteks contoh: Di sini ada kotak."
])),
  w("V535","meja","Kata “meja” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","テーブルの上[うえ]に本[ほん]があります。","Ada buku di atas meja.",q("Apa makna kata atau ungkapan berikut?","テーブル",[
  "kotak",
  "tempat tidur",
  "laci",
  "meja"
],3,[
  "“kotak” adalah makna 箱[はこ], bukan テーブル.",
  "“tempat tidur” adalah makna ベッド, bukan テーブル.",
  "“laci” adalah makna 引[ひ]き出[だ]し, bukan テーブル.",
  "Tepat. テーブル pada konteks ini berarti “meja”."
]),q("Pilih kata yang tepat untuk makna “meja” dalam kalimat berikut.","（　）の上[うえ]に本[ほん]があります。",[
  "テーブル",
  "箱[はこ]",
  "ベッド",
  "引[ひ]き出[だ]し"
],0,[
  "Tepat. Gunakan テーブル untuk menyampaikan “meja” dalam konteks contoh: Ada buku di atas meja.",
  "箱[はこ] bermakna “kotak”, bukan “meja” yang diminta. Perhatikan konteks kalimat.",
  "ベッド bermakna “tempat tidur”, bukan “meja” yang diminta. Perhatikan konteks kalimat.",
  "引[ひ]き出[だ]し bermakna “laci”, bukan “meja” yang diminta. Perhatikan konteks kalimat."
])),
  w("V536","tempat tidur","Kata “tempat tidur” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","これはベッドです。","Ini tempat tidur.",q("Apa makna kata atau ungkapan berikut?","ベッド",[
  "tempat tidur",
  "meja",
  "futon; alas tidur",
  "kotak"
],0,[
  "Tepat. ベッド pada konteks ini berarti “tempat tidur”.",
  "“meja” adalah makna テーブル, bukan ベッド.",
  "“futon; alas tidur” adalah makna 布団[ふとん], bukan ベッド.",
  "“kotak” adalah makna 箱[はこ], bukan ベッド."
]),q("Pilih kata yang tepat untuk makna “tempat tidur” dalam kalimat berikut.","これは（　）です。",[
  "テーブル",
  "ベッド",
  "布団[ふとん]",
  "箱[はこ]"
],1,[
  "テーブル bermakna “meja”, bukan “tempat tidur” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan ベッド untuk menyampaikan “tempat tidur” dalam konteks contoh: Ini tempat tidur.",
  "布団[ふとん] bermakna “futon; alas tidur”, bukan “tempat tidur” yang diminta. Perhatikan konteks kalimat.",
  "箱[はこ] bermakna “kotak”, bukan “tempat tidur” yang diminta. Perhatikan konteks kalimat."
])),
  w("V537","futon; alas tidur","Kata “futon; alas tidur” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","夜[よる]は布団[ふとん]で寝[ね]ます。","Saya tidur menggunakan futon pada malam hari.",q("Apa makna kata atau ungkapan berikut?","布団[ふとん]",[
  "tempat tidur",
  "futon; alas tidur",
  "bantal",
  "meja"
],1,[
  "“tempat tidur” adalah makna ベッド, bukan 布団[ふとん].",
  "Tepat. 布団[ふとん] pada konteks ini berarti “futon; alas tidur”.",
  "“bantal” adalah makna 枕[まくら], bukan 布団[ふとん].",
  "“meja” adalah makna テーブル, bukan 布団[ふとん]."
]),q("Pilih kata yang tepat untuk makna “futon; alas tidur” dalam kalimat berikut.","夜[よる]は（　）で寝[ね]ます。",[
  "ベッド",
  "枕[まくら]",
  "布団[ふとん]",
  "テーブル"
],2,[
  "ベッド bermakna “tempat tidur”, bukan “futon; alas tidur” yang diminta. Perhatikan konteks kalimat.",
  "枕[まくら] bermakna “bantal”, bukan “futon; alas tidur” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 布団[ふとん] untuk menyampaikan “futon; alas tidur” dalam konteks contoh: Saya tidur menggunakan futon pada malam hari.",
  "テーブル bermakna “meja”, bukan “futon; alas tidur” yang diminta. Perhatikan konteks kalimat."
])),
  w("V538","bantal","Kata “bantal” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","ここに枕[まくら]があります。","Di sini ada bantal.",q("Apa makna kata atau ungkapan berikut?","枕[まくら]",[
  "futon; alas tidur",
  "selimut",
  "bantal",
  "tempat tidur"
],2,[
  "“futon; alas tidur” adalah makna 布団[ふとん], bukan 枕[まくら].",
  "“selimut” adalah makna 毛布[もうふ], bukan 枕[まくら].",
  "Tepat. 枕[まくら] pada konteks ini berarti “bantal”.",
  "“tempat tidur” adalah makna ベッド, bukan 枕[まくら]."
]),q("Pilih kata yang tepat untuk makna “bantal” dalam kalimat berikut.","ここに（　）があります。",[
  "布団[ふとん]",
  "毛布[もうふ]",
  "ベッド",
  "枕[まくら]"
],3,[
  "布団[ふとん] bermakna “futon; alas tidur”, bukan “bantal” yang diminta. Perhatikan konteks kalimat.",
  "毛布[もうふ] bermakna “selimut”, bukan “bantal” yang diminta. Perhatikan konteks kalimat.",
  "ベッド bermakna “tempat tidur”, bukan “bantal” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 枕[まくら] untuk menyampaikan “bantal” dalam konteks contoh: Di sini ada bantal."
])),
  w("V539","selimut","Kata “selimut” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","寒[さむ]いので毛布[もうふ]を使[つか]います。","Karena dingin, saya menggunakan selimut.",q("Apa makna kata atau ungkapan berikut?","毛布[もうふ]",[
  "bantal",
  "kulkas",
  "futon; alas tidur",
  "selimut"
],3,[
  "“bantal” adalah makna 枕[まくら], bukan 毛布[もうふ].",
  "“kulkas” adalah makna 冷蔵庫[れいぞうこ], bukan 毛布[もうふ].",
  "“futon; alas tidur” adalah makna 布団[ふとん], bukan 毛布[もうふ].",
  "Tepat. 毛布[もうふ] pada konteks ini berarti “selimut”."
]),q("Pilih kata yang tepat untuk makna “selimut” dalam kalimat berikut.","寒[さむ]いので（　）を使[つか]います。",[
  "毛布[もうふ]",
  "枕[まくら]",
  "冷蔵庫[れいぞうこ]",
  "布団[ふとん]"
],0,[
  "Tepat. Gunakan 毛布[もうふ] untuk menyampaikan “selimut” dalam konteks contoh: Karena dingin, saya menggunakan selimut.",
  "枕[まくら] bermakna “bantal”, bukan “selimut” yang diminta. Perhatikan konteks kalimat.",
  "冷蔵庫[れいぞうこ] bermakna “kulkas”, bukan “selimut” yang diminta. Perhatikan konteks kalimat.",
  "布団[ふとん] bermakna “futon; alas tidur”, bukan “selimut” yang diminta. Perhatikan konteks kalimat."
])),
  w("V540","kulkas","Kata “kulkas” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","これは冷蔵庫[れいぞうこ]です。","Ini kulkas.",q("Apa makna kata atau ungkapan berikut?","冷蔵庫[れいぞうこ]",[
  "kulkas",
  "selimut",
  "microwave",
  "bantal"
],0,[
  "Tepat. 冷蔵庫[れいぞうこ] pada konteks ini berarti “kulkas”.",
  "“selimut” adalah makna 毛布[もうふ], bukan 冷蔵庫[れいぞうこ].",
  "“microwave” adalah makna 電子[でんし]レンジ, bukan 冷蔵庫[れいぞうこ].",
  "“bantal” adalah makna 枕[まくら], bukan 冷蔵庫[れいぞうこ]."
]),q("Pilih kata yang tepat untuk makna “kulkas” dalam kalimat berikut.","これは（　）です。",[
  "毛布[もうふ]",
  "冷蔵庫[れいぞうこ]",
  "電子[でんし]レンジ",
  "枕[まくら]"
],1,[
  "毛布[もうふ] bermakna “selimut”, bukan “kulkas” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 冷蔵庫[れいぞうこ] untuk menyampaikan “kulkas” dalam konteks contoh: Ini kulkas.",
  "電子[でんし]レンジ bermakna “microwave”, bukan “kulkas” yang diminta. Perhatikan konteks kalimat.",
  "枕[まくら] bermakna “bantal”, bukan “kulkas” yang diminta. Perhatikan konteks kalimat."
])),
  w("V541","microwave","Kata “microwave” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","電子[でんし]レンジでご飯[はん]を温[あたた]めます。","Saya menghangatkan nasi di microwave.",q("Apa makna kata atau ungkapan berikut?","電子[でんし]レンジ",[
  "kulkas",
  "microwave",
  "mesin cuci",
  "selimut"
],1,[
  "“kulkas” adalah makna 冷蔵庫[れいぞうこ], bukan 電子[でんし]レンジ.",
  "Tepat. 電子[でんし]レンジ pada konteks ini berarti “microwave”.",
  "“mesin cuci” adalah makna 洗濯機[せんたくき], bukan 電子[でんし]レンジ.",
  "“selimut” adalah makna 毛布[もうふ], bukan 電子[でんし]レンジ."
]),q("Pilih kata yang tepat untuk makna “microwave” dalam kalimat berikut.","（　）でご飯[はん]を温[あたた]めます。",[
  "冷蔵庫[れいぞうこ]",
  "洗濯機[せんたくき]",
  "電子[でんし]レンジ",
  "毛布[もうふ]"
],2,[
  "冷蔵庫[れいぞうこ] bermakna “kulkas”, bukan “microwave” yang diminta. Perhatikan konteks kalimat.",
  "洗濯機[せんたくき] bermakna “mesin cuci”, bukan “microwave” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 電子[でんし]レンジ untuk menyampaikan “microwave” dalam konteks contoh: Saya menghangatkan nasi di microwave.",
  "毛布[もうふ] bermakna “selimut”, bukan “microwave” yang diminta. Perhatikan konteks kalimat."
])),
  w("V542","mesin cuci","Kata “mesin cuci” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","ここに洗濯機[せんたくき]があります。","Di sini ada mesin cuci.",q("Apa makna kata atau ungkapan berikut?","洗濯機[せんたくき]",[
  "microwave",
  "AC",
  "mesin cuci",
  "kulkas"
],2,[
  "“microwave” adalah makna 電子[でんし]レンジ, bukan 洗濯機[せんたくき].",
  "“AC” adalah makna エアコン, bukan 洗濯機[せんたくき].",
  "Tepat. 洗濯機[せんたくき] pada konteks ini berarti “mesin cuci”.",
  "“kulkas” adalah makna 冷蔵庫[れいぞうこ], bukan 洗濯機[せんたくき]."
]),q("Pilih kata yang tepat untuk makna “mesin cuci” dalam kalimat berikut.","ここに（　）があります。",[
  "電子[でんし]レンジ",
  "エアコン",
  "冷蔵庫[れいぞうこ]",
  "洗濯機[せんたくき]"
],3,[
  "電子[でんし]レンジ bermakna “microwave”, bukan “mesin cuci” yang diminta. Perhatikan konteks kalimat.",
  "エアコン bermakna “AC”, bukan “mesin cuci” yang diminta. Perhatikan konteks kalimat.",
  "冷蔵庫[れいぞうこ] bermakna “kulkas”, bukan “mesin cuci” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 洗濯機[せんたくき] untuk menyampaikan “mesin cuci” dalam konteks contoh: Di sini ada mesin cuci."
])),
  w("V543","AC","Kata “AC” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","暑[あつ]いのでエアコンをつけます。","Karena panas, saya menyalakan AC.",q("Apa makna kata atau ungkapan berikut?","エアコン",[
  "mesin cuci",
  "listrik; lampu",
  "microwave",
  "AC"
],3,[
  "“mesin cuci” adalah makna 洗濯機[せんたくき], bukan エアコン.",
  "“listrik; lampu” adalah makna 電気[でんき], bukan エアコン.",
  "“microwave” adalah makna 電子[でんし]レンジ, bukan エアコン.",
  "Tepat. エアコン pada konteks ini berarti “AC”."
]),q("Pilih kata yang tepat untuk makna “AC” dalam kalimat berikut.","暑[あつ]いので（　）をつけます。",[
  "エアコン",
  "洗濯機[せんたくき]",
  "電気[でんき]",
  "電子[でんし]レンジ"
],0,[
  "Tepat. Gunakan エアコン untuk menyampaikan “AC” dalam konteks contoh: Karena panas, saya menyalakan AC.",
  "洗濯機[せんたくき] bermakna “mesin cuci”, bukan “AC” yang diminta. Perhatikan konteks kalimat.",
  "電気[でんき] bermakna “listrik; lampu”, bukan “AC” yang diminta. Perhatikan konteks kalimat.",
  "電子[でんし]レンジ bermakna “microwave”, bukan “AC” yang diminta. Perhatikan konteks kalimat."
])),
  w("V544","listrik; lampu","Kata “listrik; lampu” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","電気[でんき]をつけます。","Saya menyalakan lampu.",
q("Apa makna kata atau ungkapan berikut?","電気[でんき]",["listrik; lampu","AC","jendela","mesin cuci"],0,["Tepat. 電気[でんき] pada konteks ini berarti “listrik; lampu”.","“AC” adalah makna エアコン, bukan 電気[でんき].","“jendela” adalah makna 窓[まど], bukan 電気[でんき].","“mesin cuci” adalah makna 洗濯機[せんたくき], bukan 電気[でんき]."]),
q("Pilih kata yang tepat untuk makna “listrik; lampu” dalam kalimat berikut.","（　）をつけます。",["エアコン","電気[でんき]","窓[まど]","洗濯機[せんたくき]"],1,["エアコン bermakna “AC”, bukan “listrik; lampu” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 電気[でんき] untuk menyampaikan “listrik; lampu” dalam konteks contoh: Saya menyalakan lampu.","窓[まど] bermakna “jendela”, bukan “listrik; lampu” yang diminta. Perhatikan konteks kalimat.","洗濯機[せんたくき] bermakna “mesin cuci”, bukan “listrik; lampu” yang diminta. Perhatikan konteks kalimat."])),
  w("V545","lampu listrik","Kata “lampu listrik” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","電灯[でんとう]をつけます。","Saya menyalakan lampu listrik.",
q("Apa makna kata atau ungkapan berikut?","電灯[でんとう]",["jendela","lampu listrik","bunga","AC"],1,["“jendela” adalah makna 窓[まど], bukan 電灯[でんとう].","Tepat. 電灯[でんとう] pada konteks ini berarti “lampu listrik”.","“bunga” adalah makna 花[はな], bukan 電灯[でんとう].","“AC” adalah makna エアコン, bukan 電灯[でんとう]."]),
q("Pilih kata yang tepat untuk makna “lampu listrik” dalam kalimat berikut.","（　）をつけます。",["窓[まど]","花[はな]","電灯[でんとう]","エアコン"],2,["窓[まど] bermakna “jendela”, bukan “lampu listrik” yang diminta. Perhatikan konteks kalimat.","花[はな] bermakna “bunga”, bukan “lampu listrik” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 電灯[でんとう] untuk menyampaikan “lampu listrik” dalam konteks contoh: Saya menyalakan lampu listrik.","エアコン bermakna “AC”, bukan “lampu listrik” yang diminta. Perhatikan konteks kalimat."])),
  w("V546","bunga","Kata “bunga” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","ここに花[はな]があります。","Di sini ada bunga.",q("Apa makna kata atau ungkapan berikut?","花[はな]",[
  "lampu listrik",
  "pohon",
  "bunga",
  "listrik; lampu"
],2,[
  "“lampu listrik” adalah makna 電灯[でんとう], bukan 花[はな].",
  "“pohon” adalah makna 木[き], bukan 花[はな].",
  "Tepat. 花[はな] pada konteks ini berarti “bunga”.",
  "“listrik; lampu” adalah makna 電気[でんき], bukan 花[はな]."
]),q("Pilih kata yang tepat untuk makna “bunga” dalam kalimat berikut.","ここに（　）があります。",[
  "電灯[でんとう]",
  "木[き]",
  "電気[でんき]",
  "花[はな]"
],3,[
  "電灯[でんとう] bermakna “lampu listrik”, bukan “bunga” yang diminta. Perhatikan konteks kalimat.",
  "木[き] bermakna “pohon”, bukan “bunga” yang diminta. Perhatikan konteks kalimat.",
  "電気[でんき] bermakna “listrik; lampu”, bukan “bunga” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 花[はな] untuk menyampaikan “bunga” dalam konteks contoh: Di sini ada bunga."
])),
  w("V547","pohon","Kata “pohon” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","庭[にわ]に木[き]があります。","Ada pohon di halaman.",q("Apa makna kata atau ungkapan berikut?","木[き]",[
  "bunga",
  "kucing",
  "lampu listrik",
  "pohon"
],3,[
  "“bunga” adalah makna 花[はな], bukan 木[き].",
  "“kucing” adalah makna 猫[ねこ], bukan 木[き].",
  "“lampu listrik” adalah makna 電灯[でんとう], bukan 木[き].",
  "Tepat. 木[き] pada konteks ini berarti “pohon”."
]),q("Pilih kata yang tepat untuk makna “pohon” dalam kalimat berikut.","庭[にわ]に（　）があります。",[
  "木[き]",
  "花[はな]",
  "猫[ねこ]",
  "電灯[でんとう]"
],0,[
  "Tepat. Gunakan 木[き] untuk menyampaikan “pohon” dalam konteks contoh: Ada pohon di halaman.",
  "花[はな] bermakna “bunga”, bukan “pohon” yang diminta. Perhatikan konteks kalimat.",
  "猫[ねこ] bermakna “kucing”, bukan “pohon” yang diminta. Perhatikan konteks kalimat.",
  "電灯[でんとう] bermakna “lampu listrik”, bukan “pohon” yang diminta. Perhatikan konteks kalimat."
])),
  w("V548","kucing","Kata “kucing” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","庭[にわ]に猫[ねこ]がいます。","Ada kucing di halaman.",q("Apa makna kata atau ungkapan berikut?","猫[ねこ]",[
  "kucing",
  "pohon",
  "anjing",
  "bunga"
],0,[
  "Tepat. 猫[ねこ] pada konteks ini berarti “kucing”.",
  "“pohon” adalah makna 木[き], bukan 猫[ねこ].",
  "“anjing” adalah makna 犬[いぬ], bukan 猫[ねこ].",
  "“bunga” adalah makna 花[はな], bukan 猫[ねこ]."
]),q("Pilih kata yang tepat untuk makna “kucing” dalam kalimat berikut.","庭[にわ]に（　）がいます。",[
  "木[き]",
  "猫[ねこ]",
  "犬[いぬ]",
  "花[はな]"
],1,[
  "木[き] bermakna “pohon”, bukan “kucing” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 猫[ねこ] untuk menyampaikan “kucing” dalam konteks contoh: Ada kucing di halaman.",
  "犬[いぬ] bermakna “anjing”, bukan “kucing” yang diminta. Perhatikan konteks kalimat.",
  "花[はな] bermakna “bunga”, bukan “kucing” yang diminta. Perhatikan konteks kalimat."
])),
  w("V549","anjing","Kata “anjing” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","私[わたし]の犬[いぬ]です。","Ini anjing milik saya.",q("Apa makna kata atau ungkapan berikut?","犬[いぬ]",[
  "kucing",
  "anjing",
  "burung",
  "pohon"
],1,[
  "“kucing” adalah makna 猫[ねこ], bukan 犬[いぬ].",
  "Tepat. 犬[いぬ] pada konteks ini berarti “anjing”.",
  "“burung” adalah makna 鳥[とり], bukan 犬[いぬ].",
  "“pohon” adalah makna 木[き], bukan 犬[いぬ]."
]),q("Pilih kata yang tepat untuk makna “anjing” dalam kalimat berikut.","私[わたし]の（　）です。",[
  "猫[ねこ]",
  "鳥[とり]",
  "犬[いぬ]",
  "木[き]"
],2,[
  "猫[ねこ] bermakna “kucing”, bukan “anjing” yang diminta. Perhatikan konteks kalimat.",
  "鳥[とり] bermakna “burung”, bukan “anjing” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 犬[いぬ] untuk menyampaikan “anjing” dalam konteks contoh: Ini anjing milik saya.",
  "木[き] bermakna “pohon”, bukan “anjing” yang diminta. Perhatikan konteks kalimat."
])),
  w("V550","burung","Kata “burung” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","庭[にわ]に鳥[とり]がいます。","Ada burung di halaman.",q("Apa makna kata atau ungkapan berikut?","鳥[とり]",[
  "anjing",
  "atas",
  "burung",
  "kucing"
],2,[
  "“anjing” adalah makna 犬[いぬ], bukan 鳥[とり].",
  "“atas” adalah makna 上[うえ], bukan 鳥[とり].",
  "Tepat. 鳥[とり] pada konteks ini berarti “burung”.",
  "“kucing” adalah makna 猫[ねこ], bukan 鳥[とり]."
]),q("Pilih kata yang tepat untuk makna “burung” dalam kalimat berikut.","庭[にわ]に（　）がいます。",[
  "犬[いぬ]",
  "上[うえ]",
  "猫[ねこ]",
  "鳥[とり]"
],3,[
  "犬[いぬ] bermakna “anjing”, bukan “burung” yang diminta. Perhatikan konteks kalimat.",
  "上[うえ] bermakna “atas”, bukan “burung” yang diminta. Perhatikan konteks kalimat.",
  "猫[ねこ] bermakna “kucing”, bukan “burung” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 鳥[とり] untuk menyampaikan “burung” dalam konteks contoh: Ada burung di halaman."
])),
  w("V551","atas","Kata “atas” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","机[つくえ]の上[うえ]に本[ほん]があります。","Ada buku di atas meja.",q("Apa makna kata atau ungkapan berikut?","上[うえ]",[
  "burung",
  "bawah",
  "anjing",
  "atas"
],3,[
  "“burung” adalah makna 鳥[とり], bukan 上[うえ].",
  "“bawah” adalah makna 下[した], bukan 上[うえ].",
  "“anjing” adalah makna 犬[いぬ], bukan 上[うえ].",
  "Tepat. 上[うえ] pada konteks ini berarti “atas”."
]),q("Pilih kata yang tepat untuk makna “atas” dalam kalimat berikut.","机[つくえ]の（　）に本[ほん]があります。",[
  "上[うえ]",
  "鳥[とり]",
  "下[した]",
  "犬[いぬ]"
],0,[
  "Tepat. Gunakan 上[うえ] untuk menyampaikan “atas” dalam konteks contoh: Ada buku di atas meja.",
  "鳥[とり] bermakna “burung”, bukan “atas” yang diminta. Perhatikan konteks kalimat.",
  "下[した] bermakna “bawah”, bukan “atas” yang diminta. Perhatikan konteks kalimat.",
  "犬[いぬ] bermakna “anjing”, bukan “atas” yang diminta. Perhatikan konteks kalimat."
])),
  w("V552","bawah","Kata “bawah” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","机[つくえ]の下[した]に猫[ねこ]がいます。","Ada kucing di bawah meja.",q("Apa makna kata atau ungkapan berikut?","下[した]",[
  "bawah",
  "atas",
  "dalam",
  "burung"
],0,[
  "Tepat. 下[した] pada konteks ini berarti “bawah”.",
  "“atas” adalah makna 上[うえ], bukan 下[した].",
  "“dalam” adalah makna 中[なか], bukan 下[した].",
  "“burung” adalah makna 鳥[とり], bukan 下[した]."
]),q("Pilih kata yang tepat untuk makna “bawah” dalam kalimat berikut.","机[つくえ]の（　）に猫[ねこ]がいます。",[
  "上[うえ]",
  "下[した]",
  "中[なか]",
  "鳥[とり]"
],1,[
  "上[うえ] bermakna “atas”, bukan “bawah” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 下[した] untuk menyampaikan “bawah” dalam konteks contoh: Ada kucing di bawah meja.",
  "中[なか] bermakna “dalam”, bukan “bawah” yang diminta. Perhatikan konteks kalimat.",
  "鳥[とり] bermakna “burung”, bukan “bawah” yang diminta. Perhatikan konteks kalimat."
])),
  w("V553","dalam","Kata “dalam” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","箱[はこ]の中[なか]に鍵[かぎ]があります。","Ada kunci di dalam kotak.",q("Apa makna kata atau ungkapan berikut?","中[なか]",[
  "bawah",
  "dalam",
  "luar",
  "atas"
],1,[
  "“bawah” adalah makna 下[した], bukan 中[なか].",
  "Tepat. 中[なか] pada konteks ini berarti “dalam”.",
  "“luar” adalah makna 外[そと], bukan 中[なか].",
  "“atas” adalah makna 上[うえ], bukan 中[なか]."
]),q("Pilih kata yang tepat untuk makna “dalam” dalam kalimat berikut.","箱[はこ]の（　）に鍵[かぎ]があります。",[
  "下[した]",
  "外[そと]",
  "中[なか]",
  "上[うえ]"
],2,[
  "下[した] bermakna “bawah”, bukan “dalam” yang diminta. Perhatikan konteks kalimat.",
  "外[そと] bermakna “luar”, bukan “dalam” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 中[なか] untuk menyampaikan “dalam” dalam konteks contoh: Ada kunci di dalam kotak.",
  "上[うえ] bermakna “atas”, bukan “dalam” yang diminta. Perhatikan konteks kalimat."
])),
  w("V554","luar","Kata “luar” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","家[いえ]の外[そと]に犬[いぬ]がいます。","Ada anjing di luar rumah.",q("Apa makna kata atau ungkapan berikut?","外[そと]",[
  "dalam",
  "depan; sebelum",
  "luar",
  "bawah"
],2,[
  "“dalam” adalah makna 中[なか], bukan 外[そと].",
  "“depan; sebelum” adalah makna 前[まえ], bukan 外[そと].",
  "Tepat. 外[そと] pada konteks ini berarti “luar”.",
  "“bawah” adalah makna 下[した], bukan 外[そと]."
]),q("Pilih kata yang tepat untuk makna “luar” dalam kalimat berikut.","家[いえ]の（　）に犬[いぬ]がいます。",[
  "中[なか]",
  "前[まえ]",
  "下[した]",
  "外[そと]"
],3,[
  "中[なか] bermakna “dalam”, bukan “luar” yang diminta. Perhatikan konteks kalimat.",
  "前[まえ] bermakna “depan; sebelum”, bukan “luar” yang diminta. Perhatikan konteks kalimat.",
  "下[した] bermakna “bawah”, bukan “luar” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 外[そと] untuk menyampaikan “luar” dalam konteks contoh: Ada anjing di luar rumah."
])),
  w("V555","depan; sebelum","Kata “depan; sebelum” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","学校[がっこう]の前[まえ]で待[ま]ちます。","Saya menunggu di depan sekolah.",q("Apa makna kata atau ungkapan berikut?","前[まえ]",[
  "luar",
  "belakang",
  "dalam",
  "depan; sebelum"
],3,[
  "“luar” adalah makna 外[そと], bukan 前[まえ].",
  "“belakang” adalah makna 後[うし]ろ, bukan 前[まえ].",
  "“dalam” adalah makna 中[なか], bukan 前[まえ].",
  "Tepat. 前[まえ] pada konteks ini berarti “depan; sebelum”."
]),q("Pilih kata yang tepat untuk makna “depan; sebelum” dalam kalimat berikut.","学校[がっこう]の（　）で待[ま]ちます。",[
  "前[まえ]",
  "外[そと]",
  "後[うし]ろ",
  "中[なか]"
],0,[
  "Tepat. Gunakan 前[まえ] untuk menyampaikan “depan; sebelum” dalam konteks contoh: Saya menunggu di depan sekolah.",
  "外[そと] bermakna “luar”, bukan “depan; sebelum” yang diminta. Perhatikan konteks kalimat.",
  "後[うし]ろ bermakna “belakang”, bukan “depan; sebelum” yang diminta. Perhatikan konteks kalimat.",
  "中[なか] bermakna “dalam”, bukan “depan; sebelum” yang diminta. Perhatikan konteks kalimat."
])),
  w("V556","belakang","Kata “belakang” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","家[いえ]の後[うし]ろに庭[にわ]があります。","Ada taman di belakang rumah.",q("Apa makna kata atau ungkapan berikut?","後[うし]ろ",[
  "belakang",
  "depan; sebelum",
  "di sebelah",
  "luar"
],0,[
  "Tepat. 後[うし]ろ pada konteks ini berarti “belakang”.",
  "“depan; sebelum” adalah makna 前[まえ], bukan 後[うし]ろ.",
  "“di sebelah” adalah makna 隣[となり], bukan 後[うし]ろ.",
  "“luar” adalah makna 外[そと], bukan 後[うし]ろ."
]),q("Pilih kata yang tepat untuk makna “belakang” dalam kalimat berikut.","家[いえ]の（　）に庭[にわ]があります。",[
  "前[まえ]",
  "後[うし]ろ",
  "隣[となり]",
  "外[そと]"
],1,[
  "前[まえ] bermakna “depan; sebelum”, bukan “belakang” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 後[うし]ろ untuk menyampaikan “belakang” dalam konteks contoh: Ada taman di belakang rumah.",
  "隣[となり] bermakna “di sebelah”, bukan “belakang” yang diminta. Perhatikan konteks kalimat.",
  "外[そと] bermakna “luar”, bukan “belakang” yang diminta. Perhatikan konteks kalimat."
])),
  w("V557","di sebelah","Kata “di sebelah” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","銀行[ぎんこう]の隣[となり]に店[みせ]があります。","Ada toko di sebelah bank.",q("Apa makna kata atau ungkapan berikut?","隣[となり]",[
  "belakang",
  "di sebelah",
  "dekat",
  "depan; sebelum"
],1,[
  "“belakang” adalah makna 後[うし]ろ, bukan 隣[となり].",
  "Tepat. 隣[となり] pada konteks ini berarti “di sebelah”.",
  "“dekat” adalah makna 近[ちか]く, bukan 隣[となり].",
  "“depan; sebelum” adalah makna 前[まえ], bukan 隣[となり]."
]),q("Pilih kata yang tepat untuk makna “di sebelah” dalam kalimat berikut.","銀行[ぎんこう]の（　）に店[みせ]があります。",[
  "後[うし]ろ",
  "近[ちか]く",
  "隣[となり]",
  "前[まえ]"
],2,[
  "後[うし]ろ bermakna “belakang”, bukan “di sebelah” yang diminta. Perhatikan konteks kalimat.",
  "近[ちか]く bermakna “dekat”, bukan “di sebelah” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 隣[となり] untuk menyampaikan “di sebelah” dalam konteks contoh: Ada toko di sebelah bank.",
  "前[まえ] bermakna “depan; sebelum”, bukan “di sebelah” yang diminta. Perhatikan konteks kalimat."
])),
  w("V558","dekat","Kata “dekat” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","駅[えき]の近[ちか]くに住[す]んでいます。","Saya tinggal dekat stasiun.",q("Apa makna kata atau ungkapan berikut?","近[ちか]く",[
  "di sebelah",
  "di antara",
  "dekat",
  "belakang"
],2,[
  "“di sebelah” adalah makna 隣[となり], bukan 近[ちか]く.",
  "“di antara” adalah makna 間[あいだ], bukan 近[ちか]く.",
  "Tepat. 近[ちか]く pada konteks ini berarti “dekat”.",
  "“belakang” adalah makna 後[うし]ろ, bukan 近[ちか]く."
]),q("Pilih kata yang tepat untuk makna “dekat” dalam kalimat berikut.","駅[えき]の（　）に住[す]んでいます。",[
  "隣[となり]",
  "間[あいだ]",
  "後[うし]ろ",
  "近[ちか]く"
],3,[
  "隣[となり] bermakna “di sebelah”, bukan “dekat” yang diminta. Perhatikan konteks kalimat.",
  "間[あいだ] bermakna “di antara”, bukan “dekat” yang diminta. Perhatikan konteks kalimat.",
  "後[うし]ろ bermakna “belakang”, bukan “dekat” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 近[ちか]く untuk menyampaikan “dekat” dalam konteks contoh: Saya tinggal dekat stasiun."
])),
  w("V559","di antara","Kata “di antara” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","二[ふた]つの建物[たてもの]の間[あいだ]に道[みち]があります。","Ada jalan di antara dua bangunan.",q("Apa makna kata atau ungkapan berikut?","間[あいだ]",[
  "dekat",
  "utara",
  "di sebelah",
  "di antara"
],3,[
  "“dekat” adalah makna 近[ちか]く, bukan 間[あいだ].",
  "“utara” adalah makna 北[きた], bukan 間[あいだ].",
  "“di sebelah” adalah makna 隣[となり], bukan 間[あいだ].",
  "Tepat. 間[あいだ] pada konteks ini berarti “di antara”."
]),q("Pilih kata yang tepat untuk makna “di antara” dalam kalimat berikut.","二[ふた]つの建物[たてもの]の（　）に道[みち]があります。",[
  "間[あいだ]",
  "近[ちか]く",
  "北[きた]",
  "隣[となり]"
],0,[
  "Tepat. Gunakan 間[あいだ] untuk menyampaikan “di antara” dalam konteks contoh: Ada jalan di antara dua bangunan.",
  "近[ちか]く bermakna “dekat”, bukan “di antara” yang diminta. Perhatikan konteks kalimat.",
  "北[きた] bermakna “utara”, bukan “di antara” yang diminta. Perhatikan konteks kalimat.",
  "隣[となり] bermakna “di sebelah”, bukan “di antara” yang diminta. Perhatikan konteks kalimat."
])),
  w("V560","utara","Kata “utara” digunakan dalam tema rumah dan letak benda. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","駅[えき]は北[きた]にあります。","Stasiun berada di utara.",q("Apa makna kata atau ungkapan berikut?","北[きた]",[
  "utara",
  "di antara",
  "dekat",
  "di sebelah"
],0,[
  "Tepat. 北[きた] pada konteks ini berarti “utara”.",
  "“di antara” adalah makna 間[あいだ], bukan 北[きた].",
  "“dekat” adalah makna 近[ちか]く, bukan 北[きた].",
  "“di sebelah” adalah makna 隣[となり], bukan 北[きた]."
]),q("Pilih kata yang tepat untuk makna “utara” dalam kalimat berikut.","駅[えき]は（　）にあります。",[
  "間[あいだ]",
  "北[きた]",
  "近[ちか]く",
  "隣[となり]"
],1,[
  "間[あいだ] bermakna “di antara”, bukan “utara” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 北[きた] untuk menyampaikan “utara” dalam konteks contoh: Stasiun berada di utara.",
  "近[ちか]く bermakna “dekat”, bukan “utara” yang diminta. Perhatikan konteks kalimat.",
  "隣[となり] bermakna “di sebelah”, bukan “utara” yang diminta. Perhatikan konteks kalimat."
])),
],kanji:[
  k("K066","atas","Kanji 上 bermakna dasar “atas”. Bacaan on yang dicatat dalam inventaris: ジョウ; kun: うえ. Dalam 上 digunakan bacaan うえ; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "上",
    "reading": "うえ",
    "ja": "机[つくえ]の上[うえ]に本[ほん]があります。",
    "translation": "Ada buku di atas meja."
  },
  {
    "word": "上手",
    "reading": "じょうず",
    "ja": "姉[あね]は料理[りょうり]が上手[じょうず]です。",
    "translation": "Kakak perempuan saya pandai memasak."
  }
],q("Apa makna dasar kanji ini?","上",[
  "bawah",
  "dalam; tengah",
  "atas",
  "luar"
],2,[
  "“bawah” lebih sesuai untuk kanji 下, bukan 上.",
  "“dalam; tengah” lebih sesuai untuk kanji 中, bukan 上.",
  "Tepat, makna dasar 上 adalah “atas”. Makna kata utuh tetap mengikuti konteks.",
  "“luar” lebih sesuai untuk kanji 外, bukan 上."
]),q("Pilih bacaan kata berikut.","上",[
  "した",
  "なか",
  "そと",
  "うえ"
],3,[
  "Bacaan した dipakai untuk 下 pada materi unit ini, bukan untuk 上.",
  "Bacaan なか dipakai untuk 中 pada materi unit ini, bukan untuk 上.",
  "Bacaan そと dipakai untuk 外 pada materi unit ini, bukan untuk 上.",
  "Tepat. Kata 上 dibaca うえ. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu."
])),
  k("K067","bawah","Kanji 下 bermakna dasar “bawah”. Bacaan on yang dicatat dalam inventaris: カ・ゲ; kun: した. Dalam 下 digunakan bacaan した; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "下",
    "reading": "した",
    "ja": "机[つくえ]の下[した]に猫[ねこ]がいます。",
    "translation": "Ada kucing di bawah meja."
  },
  {
    "word": "廊下",
    "reading": "ろうか",
    "ja": "廊下[ろうか]を走[はし]らないでください。",
    "translation": "Jangan berlari di lorong."
  }
],q("Apa makna dasar kanji ini?","下",[
  "atas",
  "dalam; tengah",
  "luar",
  "bawah"
],3,[
  "“atas” lebih sesuai untuk kanji 上, bukan 下.",
  "“dalam; tengah” lebih sesuai untuk kanji 中, bukan 下.",
  "“luar” lebih sesuai untuk kanji 外, bukan 下.",
  "Tepat, makna dasar 下 adalah “bawah”. Makna kata utuh tetap mengikuti konteks."
]),q("Pilih bacaan kata berikut.","下",[
  "した",
  "うえ",
  "なか",
  "そと"
],0,[
  "Tepat. Kata 下 dibaca した. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan うえ dipakai untuk 上 pada materi unit ini, bukan untuk 下.",
  "Bacaan なか dipakai untuk 中 pada materi unit ini, bukan untuk 下.",
  "Bacaan そと dipakai untuk 外 pada materi unit ini, bukan untuk 下."
])),
  k("K068","dalam; tengah","Kanji 中 bermakna dasar “dalam; tengah”. Bacaan on yang dicatat dalam inventaris: チュウ; kun: なか. Dalam 中 digunakan bacaan なか; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "中",
    "reading": "なか",
    "ja": "箱[はこ]の中[なか]に鍵[かぎ]があります。",
    "translation": "Ada kunci di dalam kotak."
  },
  {
    "word": "勉強中",
    "reading": "べんきょうちゅう",
    "ja": "今[いま]、勉強中[べんきょうちゅう]です。",
    "translation": "Sekarang saya sedang belajar."
  }
],q("Apa makna dasar kanji ini?","中",[
  "dalam; tengah",
  "atas",
  "bawah",
  "luar"
],0,[
  "Tepat, makna dasar 中 adalah “dalam; tengah”. Makna kata utuh tetap mengikuti konteks.",
  "“atas” lebih sesuai untuk kanji 上, bukan 中.",
  "“bawah” lebih sesuai untuk kanji 下, bukan 中.",
  "“luar” lebih sesuai untuk kanji 外, bukan 中."
]),q("Pilih bacaan kata berikut.","中",[
  "うえ",
  "なか",
  "した",
  "そと"
],1,[
  "Bacaan うえ dipakai untuk 上 pada materi unit ini, bukan untuk 中.",
  "Tepat. Kata 中 dibaca なか. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan した dipakai untuk 下 pada materi unit ini, bukan untuk 中.",
  "Bacaan そと dipakai untuk 外 pada materi unit ini, bukan untuk 中."
])),
  k("K069","luar","Kanji 外 bermakna dasar “luar”. Bacaan on yang dicatat dalam inventaris: ガイ; kun: そと. Dalam 外 digunakan bacaan そと; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "外",
    "reading": "そと",
    "ja": "家[いえ]の外[そと]に犬[いぬ]がいます。",
    "translation": "Ada anjing di luar rumah."
  },
  {
    "word": "外国",
    "reading": "がいこく",
    "ja": "外国[がいこく]に行[い]きたいです。",
    "translation": "Saya ingin pergi ke negara asing."
  }
],q("Apa makna dasar kanji ini?","外",[
  "atas",
  "luar",
  "bawah",
  "dalam; tengah"
],1,[
  "“atas” lebih sesuai untuk kanji 上, bukan 外.",
  "Tepat, makna dasar 外 adalah “luar”. Makna kata utuh tetap mengikuti konteks.",
  "“bawah” lebih sesuai untuk kanji 下, bukan 外.",
  "“dalam; tengah” lebih sesuai untuk kanji 中, bukan 外."
]),q("Pilih bacaan kata berikut.","外",[
  "うえ",
  "した",
  "そと",
  "なか"
],2,[
  "Bacaan うえ dipakai untuk 上 pada materi unit ini, bukan untuk 外.",
  "Bacaan した dipakai untuk 下 pada materi unit ini, bukan untuk 外.",
  "Tepat. Kata 外 dibaca そと. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan なか dipakai untuk 中 pada materi unit ini, bukan untuk 外."
])),
  k("K070","utara","Kanji 北 bermakna dasar “utara”. Bacaan on yang dicatat dalam inventaris: ホク; kun: きた. Dalam 北 digunakan bacaan きた; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "北",
    "reading": "きた",
    "ja": "駅[えき]は北[きた]にあります。",
    "translation": "Stasiun berada di utara."
  },
  {
    "word": "北",
    "reading": "きた",
    "ja": "駅[えき]は北[きた]にあります。",
    "translation": "Stasiun berada di utara."
  }
],q("Apa makna dasar kanji ini?","北",[
  "atas",
  "bawah",
  "utara",
  "dalam; tengah"
],2,[
  "“atas” lebih sesuai untuk kanji 上, bukan 北.",
  "“bawah” lebih sesuai untuk kanji 下, bukan 北.",
  "Tepat, makna dasar 北 adalah “utara”. Makna kata utuh tetap mengikuti konteks.",
  "“dalam; tengah” lebih sesuai untuk kanji 中, bukan 北."
]),q("Pilih bacaan kata berikut.","北",[
  "うえ",
  "した",
  "なか",
  "きた"
],3,[
  "Bacaan うえ dipakai untuk 上 pada materi unit ini, bukan untuk 北.",
  "Bacaan した dipakai untuk 下 pada materi unit ini, bukan untuk 北.",
  "Bacaan なか dipakai untuk 中 pada materi unit ini, bukan untuk 北.",
  "Tepat. Kata 北 dibaca きた. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu."
])),
]};
