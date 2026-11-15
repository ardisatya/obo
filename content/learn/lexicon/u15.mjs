// Obo • JLPT N5 • Unit 15. Structured as the supplied u01.mjs.
// Source IDs and readings: JLPT N5 Canonical Content Inventory v1.0.
// Indonesian explanations and exercises are newly authored; QA checks are structural.
const q=(prompt,stem,options,answer,feedback)=>({prompt,stem,options,answer,feedback});
const w=(id,meaning,usage,ja,translation,...questions)=>({id,meaning,usage,examples:[{ja,translation}],questions});
const k=(id,meaning,usage,examples,...questions)=>({id,meaning,usage,examples,questions});
export default {readyUnits:["U15"],vocabulary:[
  w("V561","hobi","Kata “hobi” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","趣味[しゅみ]について話[はな]します。","Saya membicarakan hobi.",q("Apa makna kata atau ungkapan berikut?","趣味[しゅみ]",[
  "gambar; lukisan",
  "hobi",
  "menggambar",
  "album foto"
],1,[
  "“gambar; lukisan” adalah makna 絵[え], bukan 趣味[しゅみ].",
  "Tepat. 趣味[しゅみ] pada konteks ini berarti “hobi”.",
  "“menggambar” adalah makna 絵[え]を描[か]く, bukan 趣味[しゅみ].",
  "“album foto” adalah makna 写真集[しゃしんしゅう], bukan 趣味[しゅみ]."
]),q("Pilih kata yang tepat untuk makna “hobi” dalam kalimat berikut.","（　）について話[はな]します。",[
  "絵[え]",
  "絵[え]を描[か]く",
  "趣味[しゅみ]",
  "写真集[しゃしんしゅう]"
],2,[
  "絵[え] bermakna “gambar; lukisan”, bukan “hobi” yang diminta. Perhatikan konteks kalimat.",
  "絵[え]を描[か]く bermakna “menggambar”, bukan “hobi” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 趣味[しゅみ] untuk menyampaikan “hobi” dalam konteks contoh: Saya membicarakan hobi.",
  "写真集[しゃしんしゅう] bermakna “album foto”, bukan “hobi” yang diminta. Perhatikan konteks kalimat."
])),
  w("V562","gambar; lukisan","Kata “gambar; lukisan” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","ここに絵[え]があります。","Di sini ada gambar; lukisan.",q("Apa makna kata atau ungkapan berikut?","絵[え]",[
  "hobi",
  "menggambar",
  "gambar; lukisan",
  "album foto"
],2,[
  "“hobi” adalah makna 趣味[しゅみ], bukan 絵[え].",
  "“menggambar” adalah makna 絵[え]を描[か]く, bukan 絵[え].",
  "Tepat. 絵[え] pada konteks ini berarti “gambar; lukisan”.",
  "“album foto” adalah makna 写真集[しゃしんしゅう], bukan 絵[え]."
]),q("Pilih kata yang tepat untuk makna “gambar; lukisan” dalam kalimat berikut.","ここに（　）があります。",[
  "趣味[しゅみ]",
  "絵[え]を描[か]く",
  "写真集[しゃしんしゅう]",
  "絵[え]"
],3,[
  "趣味[しゅみ] bermakna “hobi”, bukan “gambar; lukisan” yang diminta. Perhatikan konteks kalimat.",
  "絵[え]を描[か]く bermakna “menggambar”, bukan “gambar; lukisan” yang diminta. Perhatikan konteks kalimat.",
  "写真集[しゃしんしゅう] bermakna “album foto”, bukan “gambar; lukisan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 絵[え] untuk menyampaikan “gambar; lukisan” dalam konteks contoh: Di sini ada gambar; lukisan."
])),
  w("V563","menggambar","Kata “menggambar” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","休[やす]みの日[ひ]に絵[え]を描[か]きます。","Saya menggambar saat hari libur.",q("Apa makna kata atau ungkapan berikut?","絵[え]を描[か]く",[
  "gambar; lukisan",
  "album foto",
  "hobi",
  "menggambar"
],3,[
  "“gambar; lukisan” adalah makna 絵[え], bukan 絵[え]を描[か]く.",
  "“album foto” adalah makna 写真集[しゃしんしゅう], bukan 絵[え]を描[か]く.",
  "“hobi” adalah makna 趣味[しゅみ], bukan 絵[え]を描[か]く.",
  "Tepat. 絵[え]を描[か]く pada konteks ini berarti “menggambar”."
]),q("Pilih kata yang tepat untuk makna “menggambar” dalam kalimat berikut.","休[やす]みの日[ひ]に（　）ことが好[す]きです。",[
  "絵[え]を描[か]く",
  "絵[え]",
  "写真集[しゃしんしゅう]",
  "趣味[しゅみ]"
],0,[
  "Tepat. Gunakan 絵[え]を描[か]く untuk menyampaikan “menggambar” dalam kalimat ini: Saya suka menggambar pada hari libur.",
  "絵[え] bermakna “gambar; lukisan”, bukan “menggambar” yang diminta. Perhatikan konteks kalimat.",
  "写真集[しゃしんしゅう] bermakna “album foto”, bukan “menggambar” yang diminta. Perhatikan konteks kalimat.",
  "趣味[しゅみ] bermakna “hobi”, bukan “menggambar” yang diminta. Perhatikan konteks kalimat."
])),
  w("V564","album foto","Kata “album foto” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","これは写真集[しゃしんしゅう]です。","Ini album foto.",q("Apa makna kata atau ungkapan berikut?","写真集[しゃしんしゅう]",[
  "album foto",
  "menggambar",
  "majalah",
  "gambar; lukisan"
],0,[
  "Tepat. 写真集[しゃしんしゅう] pada konteks ini berarti “album foto”.",
  "“menggambar” adalah makna 絵[え]を描[か]く, bukan 写真集[しゃしんしゅう].",
  "“majalah” adalah makna 雑誌[ざっし], bukan 写真集[しゃしんしゅう].",
  "“gambar; lukisan” adalah makna 絵[え], bukan 写真集[しゃしんしゅう]."
]),q("Pilih kata yang tepat untuk makna “album foto” dalam kalimat berikut.","これは（　）です。",[
  "絵[え]を描[か]く",
  "写真集[しゃしんしゅう]",
  "雑誌[ざっし]",
  "絵[え]"
],1,[
  "絵[え]を描[か]く bermakna “menggambar”, bukan “album foto” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 写真集[しゃしんしゅう] untuk menyampaikan “album foto” dalam konteks contoh: Ini album foto.",
  "雑誌[ざっし] bermakna “majalah”, bukan “album foto” yang diminta. Perhatikan konteks kalimat.",
  "絵[え] bermakna “gambar; lukisan”, bukan “album foto” yang diminta. Perhatikan konteks kalimat."
])),
  w("V565","majalah","Kata “majalah” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","私[わたし]の雑誌[ざっし]です。","Ini majalah milik saya.",q("Apa makna kata atau ungkapan berikut?","雑誌[ざっし]",[
  "album foto",
  "majalah",
  "novel",
  "menggambar"
],1,[
  "“album foto” adalah makna 写真集[しゃしんしゅう], bukan 雑誌[ざっし].",
  "Tepat. 雑誌[ざっし] pada konteks ini berarti “majalah”.",
  "“novel” adalah makna 小説[しょうせつ], bukan 雑誌[ざっし].",
  "“menggambar” adalah makna 絵[え]を描[か]く, bukan 雑誌[ざっし]."
]),q("Pilih kata yang tepat untuk makna “majalah” dalam kalimat berikut.","私[わたし]の（　）です。",[
  "写真集[しゃしんしゅう]",
  "小説[しょうせつ]",
  "雑誌[ざっし]",
  "絵[え]を描[か]く"
],2,[
  "写真集[しゃしんしゅう] bermakna “album foto”, bukan “majalah” yang diminta. Perhatikan konteks kalimat.",
  "小説[しょうせつ] bermakna “novel”, bukan “majalah” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 雑誌[ざっし] untuk menyampaikan “majalah” dalam konteks contoh: Ini majalah milik saya.",
  "絵[え]を描[か]く bermakna “menggambar”, bukan “majalah” yang diminta. Perhatikan konteks kalimat."
])),
  w("V566","novel","Kata “novel” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","ここに小説[しょうせつ]があります。","Di sini ada novel.",q("Apa makna kata atau ungkapan berikut?","小説[しょうせつ]",[
  "majalah",
  "manga",
  "novel",
  "album foto"
],2,[
  "“majalah” adalah makna 雑誌[ざっし], bukan 小説[しょうせつ].",
  "“manga” adalah makna 漫画[まんが], bukan 小説[しょうせつ].",
  "Tepat. 小説[しょうせつ] pada konteks ini berarti “novel”.",
  "“album foto” adalah makna 写真集[しゃしんしゅう], bukan 小説[しょうせつ]."
]),q("Pilih kata yang tepat untuk makna “novel” dalam kalimat berikut.","ここに（　）があります。",[
  "雑誌[ざっし]",
  "漫画[まんが]",
  "写真集[しゃしんしゅう]",
  "小説[しょうせつ]"
],3,[
  "雑誌[ざっし] bermakna “majalah”, bukan “novel” yang diminta. Perhatikan konteks kalimat.",
  "漫画[まんが] bermakna “manga”, bukan “novel” yang diminta. Perhatikan konteks kalimat.",
  "写真集[しゃしんしゅう] bermakna “album foto”, bukan “novel” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 小説[しょうせつ] untuk menyampaikan “novel” dalam konteks contoh: Di sini ada novel."
])),
  w("V567","manga","Kata “manga” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","漫画[まんが]を読[よ]みます。","Saya membaca manga.",q("Apa makna kata atau ungkapan berikut?","漫画[まんが]",[
  "novel",
  "anime",
  "majalah",
  "manga"
],3,[
  "“novel” adalah makna 小説[しょうせつ], bukan 漫画[まんが].",
  "“anime” adalah makna アニメ, bukan 漫画[まんが].",
  "“majalah” adalah makna 雑誌[ざっし], bukan 漫画[まんが].",
  "Tepat. 漫画[まんが] pada konteks ini berarti “manga”."
]),q("Pilih kata yang tepat untuk makna “manga” dalam kalimat berikut.","（　）を読[よ]みます。",[
  "漫画[まんが]",
  "小説[しょうせつ]",
  "アニメ",
  "雑誌[ざっし]"
],0,[
  "Tepat. Gunakan 漫画[まんが] untuk menyampaikan “manga” dalam konteks contoh: Saya membaca manga.",
  "小説[しょうせつ] bermakna “novel”, bukan “manga” yang diminta. Perhatikan konteks kalimat.",
  "アニメ bermakna “anime”, bukan “manga” yang diminta. Perhatikan konteks kalimat.",
  "雑誌[ざっし] bermakna “majalah”, bukan “manga” yang diminta. Perhatikan konteks kalimat."
])),
  w("V568","anime","Kata “anime” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","これはアニメです。","Ini anime.",q("Apa makna kata atau ungkapan berikut?","アニメ",[
  "anime",
  "manga",
  "permainan",
  "novel"
],0,[
  "Tepat. アニメ pada konteks ini berarti “anime”.",
  "“manga” adalah makna 漫画[まんが], bukan アニメ.",
  "“permainan” adalah makna ゲーム, bukan アニメ.",
  "“novel” adalah makna 小説[しょうせつ], bukan アニメ."
]),q("Pilih kata yang tepat untuk makna “anime” dalam kalimat berikut.","これは（　）です。",[
  "漫画[まんが]",
  "アニメ",
  "ゲーム",
  "小説[しょうせつ]"
],1,[
  "漫画[まんが] bermakna “manga”, bukan “anime” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan アニメ untuk menyampaikan “anime” dalam konteks contoh: Ini anime.",
  "ゲーム bermakna “permainan”, bukan “anime” yang diminta. Perhatikan konteks kalimat.",
  "小説[しょうせつ] bermakna “novel”, bukan “anime” yang diminta. Perhatikan konteks kalimat."
])),
  w("V569","permainan","Kata “permainan” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","私[わたし]のゲームです。","Ini permainan milik saya.",q("Apa makna kata atau ungkapan berikut?","ゲーム",[
  "anime",
  "permainan",
  "gitar",
  "manga"
],1,[
  "“anime” adalah makna アニメ, bukan ゲーム.",
  "Tepat. ゲーム pada konteks ini berarti “permainan”.",
  "“gitar” adalah makna ギター, bukan ゲーム.",
  "“manga” adalah makna 漫画[まんが], bukan ゲーム."
]),q("Pilih kata yang tepat untuk makna “permainan” dalam kalimat berikut.","私[わたし]の（　）です。",[
  "アニメ",
  "ギター",
  "ゲーム",
  "漫画[まんが]"
],2,[
  "アニメ bermakna “anime”, bukan “permainan” yang diminta. Perhatikan konteks kalimat.",
  "ギター bermakna “gitar”, bukan “permainan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan ゲーム untuk menyampaikan “permainan” dalam konteks contoh: Ini permainan milik saya.",
  "漫画[まんが] bermakna “manga”, bukan “permainan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V570","gitar","Kata “gitar” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","ここにギターがあります。","Di sini ada gitar.",q("Apa makna kata atau ungkapan berikut?","ギター",[
  "permainan",
  "piano",
  "gitar",
  "anime"
],2,[
  "“permainan” adalah makna ゲーム, bukan ギター.",
  "“piano” adalah makna ピアノ, bukan ギター.",
  "Tepat. ギター pada konteks ini berarti “gitar”.",
  "“anime” adalah makna アニメ, bukan ギター."
]),q("Pilih kata yang tepat untuk makna “gitar” dalam kalimat berikut.","ここに（　）があります。",[
  "ゲーム",
  "ピアノ",
  "アニメ",
  "ギター"
],3,[
  "ゲーム bermakna “permainan”, bukan “gitar” yang diminta. Perhatikan konteks kalimat.",
  "ピアノ bermakna “piano”, bukan “gitar” yang diminta. Perhatikan konteks kalimat.",
  "アニメ bermakna “anime”, bukan “gitar” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan ギター untuk menyampaikan “gitar” dalam konteks contoh: Di sini ada gitar."
])),
  w("V571","piano","Kata “piano” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","ピアノを弾[ひ]きます。","Saya memainkan piano.",q("Apa makna kata atau ungkapan berikut?","ピアノ",[
  "gitar",
  "alat musik",
  "permainan",
  "piano"
],3,[
  "“gitar” adalah makna ギター, bukan ピアノ.",
  "“alat musik” adalah makna 楽器[がっき], bukan ピアノ.",
  "“permainan” adalah makna ゲーム, bukan ピアノ.",
  "Tepat. ピアノ pada konteks ini berarti “piano”."
]),q("Pilih kata yang tepat untuk makna “piano” dalam kalimat berikut.","（　）を弾[ひ]きます。",[
  "ピアノ",
  "ギター",
  "楽器[がっき]",
  "ゲーム"
],0,[
  "Tepat. Gunakan ピアノ untuk menyampaikan “piano” dalam konteks contoh: Saya memainkan piano.",
  "ギター bermakna “gitar”, bukan “piano” yang diminta. Perhatikan konteks kalimat.",
  "楽器[がっき] bermakna “alat musik”, bukan “piano” yang diminta. Perhatikan konteks kalimat.",
  "ゲーム bermakna “permainan”, bukan “piano” yang diminta. Perhatikan konteks kalimat."
])),
  w("V572","alat musik","Kata “alat musik” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","これは楽器[がっき]です。","Ini alat musik.",q("Apa makna kata atau ungkapan berikut?","楽器[がっき]",[
  "alat musik",
  "piano",
  "lagu",
  "gitar"
],0,[
  "Tepat. 楽器[がっき] pada konteks ini berarti “alat musik”.",
  "“piano” adalah makna ピアノ, bukan 楽器[がっき].",
  "“lagu” adalah makna 歌[うた], bukan 楽器[がっき].",
  "“gitar” adalah makna ギター, bukan 楽器[がっき]."
]),q("Pilih kata yang tepat untuk makna “alat musik” dalam kalimat berikut.","これは（　）です。",[
  "ピアノ",
  "楽器[がっき]",
  "歌[うた]",
  "ギター"
],1,[
  "ピアノ bermakna “piano”, bukan “alat musik” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 楽器[がっき] untuk menyampaikan “alat musik” dalam konteks contoh: Ini alat musik.",
  "歌[うた] bermakna “lagu”, bukan “alat musik” yang diminta. Perhatikan konteks kalimat.",
  "ギター bermakna “gitar”, bukan “alat musik” yang diminta. Perhatikan konteks kalimat."
])),
  w("V573","lagu","Kata “lagu” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","歌[うた]を歌[うた]います。","Saya menyanyikan lagu.",q("Apa makna kata atau ungkapan berikut?","歌[うた]",[
  "alat musik",
  "lagu",
  "tarian",
  "piano"
],1,[
  "“alat musik” adalah makna 楽器[がっき], bukan 歌[うた].",
  "Tepat. 歌[うた] pada konteks ini berarti “lagu”.",
  "“tarian” adalah makna ダンス, bukan 歌[うた].",
  "“piano” adalah makna ピアノ, bukan 歌[うた]."
]),q("Pilih kata yang tepat untuk makna “lagu” dalam kalimat berikut.","（　）を歌[うた]います。",[
  "楽器[がっき]",
  "ダンス",
  "歌[うた]",
  "ピアノ"
],2,[
  "楽器[がっき] bermakna “alat musik”, bukan “lagu” yang diminta. Perhatikan konteks kalimat.",
  "ダンス bermakna “tarian”, bukan “lagu” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 歌[うた] untuk menyampaikan “lagu” dalam konteks contoh: Saya menyanyikan lagu.",
  "ピアノ bermakna “piano”, bukan “lagu” yang diminta. Perhatikan konteks kalimat."
])),
  w("V574","tarian","Kata “tarian” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","毎週[まいしゅう]、ダンスを練習[れんしゅう]します。","Saya berlatih tari setiap minggu.",q("Apa makna kata atau ungkapan berikut?","ダンス",[
  "lagu",
  "latihan",
  "tarian",
  "alat musik"
],2,[
  "“lagu” adalah makna 歌[うた], bukan ダンス.",
  "“latihan” adalah makna 練習[れんしゅう], bukan ダンス.",
  "Tepat. ダンス pada konteks ini berarti “tarian”.",
  "“alat musik” adalah makna 楽器[がっき], bukan ダンス."
]),q("Pilih kata yang tepat untuk makna “tarian” dalam kalimat berikut.","毎週[まいしゅう]、（　）を練習[れんしゅう]します。",[
  "歌[うた]",
  "練習[れんしゅう]",
  "楽器[がっき]",
  "ダンス"
],3,[
  "歌[うた] bermakna “lagu”, bukan “tarian” yang diminta. Perhatikan konteks kalimat.",
  "練習[れんしゅう] bermakna “latihan”, bukan “tarian” yang diminta. Perhatikan konteks kalimat.",
  "楽器[がっき] bermakna “alat musik”, bukan “tarian” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan ダンス untuk menyampaikan “tarian” dalam konteks contoh: Saya berlatih tari setiap minggu."
])),
  w("V575","latihan","Kata “latihan” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","練習[れんしゅう]について話[はな]します。","Saya membicarakan latihan.",q("Apa makna kata atau ungkapan berikut?","練習[れんしゅう]",[
  "tarian",
  "pertandingan",
  "lagu",
  "latihan"
],3,[
  "“tarian” adalah makna ダンス, bukan 練習[れんしゅう].",
  "“pertandingan” adalah makna 試合[しあい], bukan 練習[れんしゅう].",
  "“lagu” adalah makna 歌[うた], bukan 練習[れんしゅう].",
  "Tepat. 練習[れんしゅう] pada konteks ini berarti “latihan”."
]),q("Pilih kata yang tepat untuk makna “latihan” dalam kalimat berikut.","（　）について話[はな]します。",[
  "練習[れんしゅう]",
  "ダンス",
  "試合[しあい]",
  "歌[うた]"
],0,[
  "Tepat. Gunakan 練習[れんしゅう] untuk menyampaikan “latihan” dalam konteks contoh: Saya membicarakan latihan.",
  "ダンス bermakna “tarian”, bukan “latihan” yang diminta. Perhatikan konteks kalimat.",
  "試合[しあい] bermakna “pertandingan”, bukan “latihan” yang diminta. Perhatikan konteks kalimat.",
  "歌[うた] bermakna “lagu”, bukan “latihan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V576","pertandingan","Kata “pertandingan” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","試合[しあい]について話[はな]します。","Saya membicarakan pertandingan.",q("Apa makna kata atau ungkapan berikut?","試合[しあい]",[
  "pertandingan",
  "latihan",
  "olahraga fisik",
  "tarian"
],0,[
  "Tepat. 試合[しあい] pada konteks ini berarti “pertandingan”.",
  "“latihan” adalah makna 練習[れんしゅう], bukan 試合[しあい].",
  "“olahraga fisik” adalah makna 運動[うんどう], bukan 試合[しあい].",
  "“tarian” adalah makna ダンス, bukan 試合[しあい]."
]),q("Pilih kata yang tepat untuk makna “pertandingan” dalam kalimat berikut.","（　）について話[はな]します。",[
  "練習[れんしゅう]",
  "試合[しあい]",
  "運動[うんどう]",
  "ダンス"
],1,[
  "練習[れんしゅう] bermakna “latihan”, bukan “pertandingan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 試合[しあい] untuk menyampaikan “pertandingan” dalam konteks contoh: Saya membicarakan pertandingan.",
  "運動[うんどう] bermakna “olahraga fisik”, bukan “pertandingan” yang diminta. Perhatikan konteks kalimat.",
  "ダンス bermakna “tarian”, bukan “pertandingan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V577","olahraga fisik","Kata “olahraga fisik” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","運動[うんどう]について話[はな]します。","Saya membicarakan olahraga fisik.",q("Apa makna kata atau ungkapan berikut?","運動[うんどう]",[
  "pertandingan",
  "olahraga fisik",
  "jogging",
  "latihan"
],1,[
  "“pertandingan” adalah makna 試合[しあい], bukan 運動[うんどう].",
  "Tepat. 運動[うんどう] pada konteks ini berarti “olahraga fisik”.",
  "“jogging” adalah makna ジョギング, bukan 運動[うんどう].",
  "“latihan” adalah makna 練習[れんしゅう], bukan 運動[うんどう]."
]),q("Pilih kata yang tepat untuk makna “olahraga fisik” dalam kalimat berikut.","（　）について話[はな]します。",[
  "試合[しあい]",
  "ジョギング",
  "運動[うんどう]",
  "練習[れんしゅう]"
],2,[
  "試合[しあい] bermakna “pertandingan”, bukan “olahraga fisik” yang diminta. Perhatikan konteks kalimat.",
  "ジョギング bermakna “jogging”, bukan “olahraga fisik” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 運動[うんどう] untuk menyampaikan “olahraga fisik” dalam konteks contoh: Saya membicarakan olahraga fisik.",
  "練習[れんしゅう] bermakna “latihan”, bukan “olahraga fisik” yang diminta. Perhatikan konteks kalimat."
])),
  w("V578","jogging","Kata “jogging” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","朝[あさ]、公園[こうえん]でジョギングをします。","Saya joging di taman pada pagi hari.",q("Apa makna kata atau ungkapan berikut?","ジョギング",[
  "olahraga fisik",
  "mendaki santai",
  "jogging",
  "pertandingan"
],2,[
  "“olahraga fisik” adalah makna 運動[うんどう], bukan ジョギング.",
  "“mendaki santai” adalah makna ハイキング, bukan ジョギング.",
  "Tepat. ジョギング pada konteks ini berarti “jogging”.",
  "“pertandingan” adalah makna 試合[しあい], bukan ジョギング."
]),q("Pilih kata yang tepat untuk makna “jogging” dalam kalimat berikut.","朝[あさ]、公園[こうえん]で（　）をします。",[
  "運動[うんどう]",
  "ハイキング",
  "試合[しあい]",
  "ジョギング"
],3,[
  "運動[うんどう] bermakna “olahraga fisik”, bukan “jogging” yang diminta. Perhatikan konteks kalimat.",
  "ハイキング bermakna “mendaki santai”, bukan “jogging” yang diminta. Perhatikan konteks kalimat.",
  "試合[しあい] bermakna “pertandingan”, bukan “jogging” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan ジョギング untuk menyampaikan “jogging” dalam konteks contoh: Saya joging di taman pada pagi hari."
])),
  w("V579","mendaki santai","Kata “mendaki santai” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","週末[しゅうまつ]にハイキングをします。","Saya pergi mendaki santai saat akhir pekan.",q("Apa makna kata atau ungkapan berikut?","ハイキング",[
  "jogging",
  "memancing",
  "olahraga fisik",
  "mendaki santai"
],3,[
  "“jogging” adalah makna ジョギング, bukan ハイキング.",
  "“memancing” adalah makna 釣[つ]り, bukan ハイキング.",
  "“olahraga fisik” adalah makna 運動[うんどう], bukan ハイキング.",
  "Tepat. ハイキング pada konteks ini berarti “mendaki santai”."
]),q("Pilih kata yang tepat untuk makna “mendaki santai” dalam kalimat berikut.","週末[しゅうまつ]に（　）をします。",[
  "ハイキング",
  "ジョギング",
  "釣[つ]り",
  "運動[うんどう]"
],0,[
  "Tepat. Gunakan ハイキング untuk menyampaikan “mendaki santai” dalam konteks contoh: Saya pergi mendaki santai saat akhir pekan.",
  "ジョギング bermakna “jogging”, bukan “mendaki santai” yang diminta. Perhatikan konteks kalimat.",
  "釣[つ]り bermakna “memancing”, bukan “mendaki santai” yang diminta. Perhatikan konteks kalimat.",
  "運動[うんどう] bermakna “olahraga fisik”, bukan “mendaki santai” yang diminta. Perhatikan konteks kalimat."
])),
  w("V580","memancing","Kata “memancing” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","これは釣[つ]りです。","Ini memancing.",q("Apa makna kata atau ungkapan berikut?","釣[つ]り",[
  "memancing",
  "mendaki santai",
  "hewan peliharaan",
  "jogging"
],0,[
  "Tepat. 釣[つ]り pada konteks ini berarti “memancing”.",
  "“mendaki santai” adalah makna ハイキング, bukan 釣[つ]り.",
  "“hewan peliharaan” adalah makna ペット, bukan 釣[つ]り.",
  "“jogging” adalah makna ジョギング, bukan 釣[つ]り."
]),q("Pilih kata yang tepat untuk makna “memancing” dalam kalimat berikut.","これは（　）です。",[
  "ハイキング",
  "釣[つ]り",
  "ペット",
  "ジョギング"
],1,[
  "ハイキング bermakna “mendaki santai”, bukan “memancing” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 釣[つ]り untuk menyampaikan “memancing” dalam konteks contoh: Ini memancing.",
  "ペット bermakna “hewan peliharaan”, bukan “memancing” yang diminta. Perhatikan konteks kalimat.",
  "ジョギング bermakna “jogging”, bukan “memancing” yang diminta. Perhatikan konteks kalimat."
])),
  w("V581","hewan peliharaan","Kata “hewan peliharaan” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","私[わたし]のペットです。","Ini hewan peliharaan milik saya.",q("Apa makna kata atau ungkapan berikut?","ペット",[
  "memancing",
  "hewan peliharaan",
  "tanaman",
  "mendaki santai"
],1,[
  "“memancing” adalah makna 釣[つ]り, bukan ペット.",
  "Tepat. ペット pada konteks ini berarti “hewan peliharaan”.",
  "“tanaman” adalah makna 植物[しょくぶつ], bukan ペット.",
  "“mendaki santai” adalah makna ハイキング, bukan ペット."
]),q("Pilih kata yang tepat untuk makna “hewan peliharaan” dalam kalimat berikut.","私[わたし]の（　）です。",[
  "釣[つ]り",
  "植物[しょくぶつ]",
  "ペット",
  "ハイキング"
],2,[
  "釣[つ]り bermakna “memancing”, bukan “hewan peliharaan” yang diminta. Perhatikan konteks kalimat.",
  "植物[しょくぶつ] bermakna “tanaman”, bukan “hewan peliharaan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan ペット untuk menyampaikan “hewan peliharaan” dalam konteks contoh: Ini hewan peliharaan milik saya.",
  "ハイキング bermakna “mendaki santai”, bukan “hewan peliharaan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V582","tanaman","Kata “tanaman” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","ここに植物[しょくぶつ]があります。","Di sini ada tanaman.",q("Apa makna kata atau ungkapan berikut?","植物[しょくぶつ]",[
  "hewan peliharaan",
  "memancing",
  "tanaman",
  "mendaki santai"
],2,[
  "“hewan peliharaan” adalah makna ペット, bukan 植物[しょくぶつ].",
  "“memancing” adalah makna 釣[つ]り, bukan 植物[しょくぶつ].",
  "Tepat. 植物[しょくぶつ] pada konteks ini berarti “tanaman”.",
  "“mendaki santai” adalah makna ハイキング, bukan 植物[しょくぶつ]."
]),q("Pilih kata yang tepat untuk makna “tanaman” dalam kalimat berikut.","ここに（　）があります。",[
  "ペット",
  "釣[つ]り",
  "ハイキング",
  "植物[しょくぶつ]"
],3,[
  "ペット bermakna “hewan peliharaan”, bukan “tanaman” yang diminta. Perhatikan konteks kalimat.",
  "釣[つ]り bermakna “memancing”, bukan “tanaman” yang diminta. Perhatikan konteks kalimat.",
  "ハイキング bermakna “mendaki santai”, bukan “tanaman” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 植物[しょくぶつ] untuk menyampaikan “tanaman” dalam konteks contoh: Di sini ada tanaman."
])),
  w("V583","mengumpulkan","集[あつ]める adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","切手[きって]を集[あつ]めます。","Saya mengumpulkan perangko.",
q("Apa makna kata atau ungkapan berikut?","集[あつ]める",["memainkan alat musik berdawai atau bertuts","menggambar; melukis","berlatih","mengumpulkan"],3,["“memainkan alat musik berdawai atau bertuts” adalah makna 弾[ひ]く, bukan 集[あつ]める.","“menggambar; melukis” adalah makna 描[か]く, bukan 集[あつ]める.","“berlatih” adalah makna 練習[れんしゅう]する, bukan 集[あつ]める.","Tepat. 集[あつ]める pada konteks ini berarti “mengumpulkan”."]),
q("Pilih kata yang tepat untuk makna “mengumpulkan” dalam kalimat berikut.","切手[きって]を（　）。",["集[あつ]めます","弾[ひ]きます","描[か]きます","練習[れんしゅう]します"],0,["Tepat. Gunakan 集[あつ]めます untuk menyampaikan “mengumpulkan” dalam konteks contoh: Saya mengumpulkan perangko.","弾[ひ]きます bermakna “memainkan alat musik berdawai atau bertuts”, bukan “mengumpulkan” yang diminta. Perhatikan konteks kalimat.","描[か]きます bermakna “menggambar; melukis”, bukan “mengumpulkan” yang diminta. Perhatikan konteks kalimat.","練習[れんしゅう]します bermakna “berlatih”, bukan “mengumpulkan” yang diminta. Perhatikan konteks kalimat."])),
  w("V584","memainkan alat musik berdawai atau bertuts","弾[ひ]く digunakan untuk memainkan alat musik berdawai atau bertuts, misalnya ギターを弾[ひ]く dan ピアノを弾[ひ]く. Bentuk sopannya ialah 弾[ひ]きます.","ギターを弾[ひ]きます。","Saya memainkan gitar.",
q("Apa makna kata atau ungkapan berikut?","弾[ひ]く",["memainkan alat musik berdawai atau bertuts","mengumpulkan","menggambar; melukis","berlatih"],0,["Tepat. 弾[ひ]く pada konteks ini berarti “memainkan alat musik berdawai atau bertuts”.","“mengumpulkan” adalah makna 集[あつ]める, bukan 弾[ひ]く.","“menggambar; melukis” adalah makna 描[か]く, bukan 弾[ひ]く.","“berlatih” adalah makna 練習[れんしゅう]する, bukan 弾[ひ]く."]),
q("Pilih kata yang tepat untuk makna “memainkan alat musik berdawai atau bertuts” dalam kalimat berikut.","ギターを（　）。",["集[あつ]めます","弾[ひ]きます","描[か]きます","練習[れんしゅう]します"],1,["集[あつ]めます bermakna “mengumpulkan”, bukan “memainkan alat musik berdawai atau bertuts” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 弾[ひ]きます untuk menyampaikan “memainkan alat musik berdawai atau bertuts” dalam konteks contoh: Saya memainkan gitar.","描[か]きます bermakna “menggambar; melukis”, bukan “memainkan alat musik berdawai atau bertuts” yang diminta. Perhatikan konteks kalimat.","練習[れんしゅう]します bermakna “berlatih”, bukan “memainkan alat musik berdawai atau bertuts” yang diminta. Perhatikan konteks kalimat."])),
  w("V585","menggambar; melukis","描[か]く adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","絵[え]を描[か]きます。","Saya menggambar.",
q("Apa makna kata atau ungkapan berikut?","描[か]く",["memainkan alat musik berdawai atau bertuts","menggambar; melukis","berlatih","mengumpulkan"],1,["“memainkan alat musik berdawai atau bertuts” adalah makna 弾[ひ]く, bukan 描[か]く.","Tepat. 描[か]く pada konteks ini berarti “menggambar; melukis”.","“berlatih” adalah makna 練習[れんしゅう]する, bukan 描[か]く.","“mengumpulkan” adalah makna 集[あつ]める, bukan 描[か]く."]),
q("Pilih kata yang tepat untuk makna “menggambar; melukis” dalam kalimat berikut.","絵[え]を（　）。",["弾[ひ]きます","練習[れんしゅう]します","描[か]きます","集[あつ]めます"],2,["弾[ひ]きます bermakna “memainkan alat musik berdawai atau bertuts”, bukan “menggambar; melukis” yang diminta. Perhatikan konteks kalimat.","練習[れんしゅう]します bermakna “berlatih”, bukan “menggambar; melukis” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 描[か]きます untuk menyampaikan “menggambar; melukis” dalam konteks contoh: Saya menggambar.","集[あつ]めます bermakna “mengumpulkan”, bukan “menggambar; melukis” yang diminta. Perhatikan konteks kalimat."])),
  w("V586","berlatih","Kata kerja berunsur する. Bentuk sopannya memakai します, seperti dalam contoh; perhatikan kata yang menjadi objek atau keterangan.","毎日[まいにち]ピアノを練習[れんしゅう]します。","Saya berlatih piano setiap hari.",
q("Apa makna kata atau ungkapan berikut?","練習[れんしゅう]する",["menggambar; melukis","berolahraga","berlatih","memainkan alat musik berdawai atau bertuts"],2,["“menggambar; melukis” adalah makna 描[か]く, bukan 練習[れんしゅう]する.","“berolahraga” adalah makna 運動[うんどう]する, bukan 練習[れんしゅう]する.","Tepat. 練習[れんしゅう]する pada konteks ini berarti “berlatih”.","“memainkan alat musik berdawai atau bertuts” adalah makna 弾[ひ]く, bukan 練習[れんしゅう]する."]),
q("Pilih kata yang tepat untuk makna “berlatih” dalam kalimat berikut.","毎日[まいにち]ピアノを（　）。",["描[か]きます","運動[うんどう]します","弾[ひ]きます","練習[れんしゅう]します"],3,["描[か]きます bermakna “menggambar; melukis”, bukan “berlatih” yang diminta. Perhatikan konteks kalimat.","運動[うんどう]します bermakna “berolahraga”, bukan “berlatih” yang diminta. Perhatikan konteks kalimat.","弾[ひ]きます bermakna “memainkan alat musik berdawai atau bertuts”, bukan “berlatih” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 練習[れんしゅう]します untuk menyampaikan “berlatih” dalam konteks contoh: Saya berlatih piano setiap hari."])),
  w("V587","berolahraga","Kata kerja berunsur する. Bentuk sopannya memakai します, seperti dalam contoh; perhatikan kata yang menjadi objek atau keterangan.","毎朝[まいあさ]運動[うんどう]します。","Saya berolahraga setiap pagi.",q("Apa makna kata atau ungkapan berikut?","運動[うんどう]する",[
  "berlatih",
  "berjalan-jalan",
  "menggambar; melukis",
  "berolahraga"
],3,[
  "“berlatih” adalah makna 練習[れんしゅう]する, bukan 運動[うんどう]する.",
  "“berjalan-jalan” adalah makna 散歩[さんぽ]する, bukan 運動[うんどう]する.",
  "“menggambar; melukis” adalah makna 描[か]く, bukan 運動[うんどう]する.",
  "Tepat. 運動[うんどう]する pada konteks ini berarti “berolahraga”."
]),q("Pilih kata yang tepat untuk makna “berolahraga” dalam kalimat berikut.","毎朝[まいあさ]（　）。",[
  "運動[うんどう]します",
  "練習[れんしゅう]します",
  "散歩[さんぽ]します",
  "描[か]きます"
],0,[
  "Tepat. Gunakan 運動[うんどう]します untuk menyampaikan “berolahraga” dalam konteks contoh: Saya berolahraga setiap pagi.",
  "練習[れんしゅう]します bermakna “berlatih”, bukan “berolahraga” yang diminta. Perhatikan konteks kalimat.",
  "散歩[さんぽ]します bermakna “berjalan-jalan”, bukan “berolahraga” yang diminta. Perhatikan konteks kalimat.",
  "描[か]きます bermakna “menggambar; melukis”, bukan “berolahraga” yang diminta. Perhatikan konteks kalimat."
])),
  w("V588","berjalan-jalan","Kata kerja berunsur する. Bentuk sopannya memakai します, seperti dalam contoh; perhatikan kata yang menjadi objek atau keterangan.","週末[しゅうまつ]に公園[こうえん]を散歩[さんぽ]します。","Saya berjalan-jalan di taman saat akhir pekan.",q("Apa makna kata atau ungkapan berikut?","散歩[さんぽ]する",[
  "berjalan-jalan",
  "berolahraga",
  "berlatih",
  "menggambar; melukis"
],0,[
  "Tepat. 散歩[さんぽ]する pada konteks ini berarti “berjalan-jalan”.",
  "“berolahraga” adalah makna 運動[うんどう]する, bukan 散歩[さんぽ]する.",
  "“berlatih” adalah makna 練習[れんしゅう]する, bukan 散歩[さんぽ]する.",
  "“menggambar; melukis” adalah makna 描[か]く, bukan 散歩[さんぽ]する."
]),q("Pilih kata yang tepat untuk makna “berjalan-jalan” dalam kalimat berikut.","週末[しゅうまつ]に公園[こうえん]を（　）。",[
  "運動[うんどう]します",
  "散歩[さんぽ]します",
  "練習[れんしゅう]します",
  "描[か]きます"
],1,[
  "運動[うんどう]します bermakna “berolahraga”, bukan “berjalan-jalan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 散歩[さんぽ]します untuk menyampaikan “berjalan-jalan” dalam konteks contoh: Saya berjalan-jalan di taman saat akhir pekan.",
  "練習[れんしゅう]します bermakna “berlatih”, bukan “berjalan-jalan” yang diminta. Perhatikan konteks kalimat.",
  "描[か]きます bermakna “menggambar; melukis”, bukan “berjalan-jalan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V589","sedang belajar","Kata “sedang belajar” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","今[いま]、勉強中[べんきょうちゅう]です。","Sekarang saya sedang belajar.",q("Apa makna kata atau ungkapan berikut?","勉強中[べんきょうちゅう]",[
  "sedang bekerja",
  "sedang belajar",
  "tanaman",
  "hewan peliharaan"
],1,[
  "“sedang bekerja” adalah makna 仕事中[しごとちゅう], bukan 勉強中[べんきょうちゅう].",
  "Tepat. 勉強中[べんきょうちゅう] pada konteks ini berarti “sedang belajar”.",
  "“tanaman” adalah makna 植物[しょくぶつ], bukan 勉強中[べんきょうちゅう].",
  "“hewan peliharaan” adalah makna ペット, bukan 勉強中[べんきょうちゅう]."
]),q("Pilih kata yang tepat untuk makna “sedang belajar” dalam kalimat berikut.","今[いま]、（　）です。",[
  "仕事中[しごとちゅう]",
  "植物[しょくぶつ]",
  "勉強中[べんきょうちゅう]",
  "ペット"
],2,[
  "仕事中[しごとちゅう] bermakna “sedang bekerja”, bukan “sedang belajar” yang diminta. Perhatikan konteks kalimat.",
  "植物[しょくぶつ] bermakna “tanaman”, bukan “sedang belajar” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 勉強中[べんきょうちゅう] untuk menyampaikan “sedang belajar” dalam konteks contoh: Sekarang saya sedang belajar.",
  "ペット bermakna “hewan peliharaan”, bukan “sedang belajar” yang diminta. Perhatikan konteks kalimat."
])),
  w("V590","sedang bekerja","Kata “sedang bekerja” digunakan dalam tema hobi dan kegiatan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","父[ちち]は今[いま]、仕事中[しごとちゅう]です。","Ayah saya sedang bekerja sekarang.",q("Apa makna kata atau ungkapan berikut?","仕事中[しごとちゅう]",[
  "sedang belajar",
  "tanaman",
  "sedang bekerja",
  "hewan peliharaan"
],2,[
  "“sedang belajar” adalah makna 勉強中[べんきょうちゅう], bukan 仕事中[しごとちゅう].",
  "“tanaman” adalah makna 植物[しょくぶつ], bukan 仕事中[しごとちゅう].",
  "Tepat. 仕事中[しごとちゅう] pada konteks ini berarti “sedang bekerja”.",
  "“hewan peliharaan” adalah makna ペット, bukan 仕事中[しごとちゅう]."
]),q("Pilih kata yang tepat untuk makna “sedang bekerja” dalam kalimat berikut.","父[ちち]は今[いま]、（　）です。",[
  "勉強中[べんきょうちゅう]",
  "植物[しょくぶつ]",
  "ペット",
  "仕事中[しごとちゅう]"
],3,[
  "勉強中[べんきょうちゅう] bermakna “sedang belajar”, bukan “sedang bekerja” yang diminta. Perhatikan konteks kalimat.",
  "植物[しょくぶつ] bermakna “tanaman”, bukan “sedang bekerja” yang diminta. Perhatikan konteks kalimat.",
  "ペット bermakna “hewan peliharaan”, bukan “sedang bekerja” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 仕事中[しごとちゅう] untuk menyampaikan “sedang bekerja” dalam konteks contoh: Ayah saya sedang bekerja sekarang."
])),
  w("V591","malam ini","Dalam konteks hobi dan kegiatan, 今夜[こんや] memberi keterangan “malam ini”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","今夜[こんや]、映画[えいが]を見[み]ます。","Malam ini saya menonton film.",q("Apa makna kata atau ungkapan berikut?","今夜[こんや]",[
  "akhir-akhir ini",
  "setiap minggu",
  "biasanya",
  "malam ini"
],3,[
  "“akhir-akhir ini” adalah makna 最近[さいきん], bukan 今夜[こんや].",
  "“setiap minggu” adalah makna 毎週[まいしゅう], bukan 今夜[こんや].",
  "“biasanya” adalah makna たいてい, bukan 今夜[こんや].",
  "Tepat. 今夜[こんや] pada konteks ini berarti “malam ini”."
]),q("Pilih kata yang tepat untuk makna “malam ini” dalam kalimat berikut.","（　）、映画[えいが]を見[み]ます。",[
  "今夜[こんや]",
  "最近[さいきん]",
  "毎週[まいしゅう]",
  "たいてい"
],0,[
  "Tepat. Gunakan 今夜[こんや] untuk menyampaikan “malam ini” dalam konteks contoh: Malam ini saya menonton film.",
  "最近[さいきん] bermakna “akhir-akhir ini”, bukan “malam ini” yang diminta. Perhatikan konteks kalimat.",
  "毎週[まいしゅう] bermakna “setiap minggu”, bukan “malam ini” yang diminta. Perhatikan konteks kalimat.",
  "たいてい bermakna “biasanya”, bukan “malam ini” yang diminta. Perhatikan konteks kalimat."
])),
  w("V592","akhir-akhir ini","Dalam konteks hobi dan kegiatan, 最近[さいきん] memberi keterangan “akhir-akhir ini”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","最近[さいきん]、忙[いそが]しいです。","Akhir-akhir ini saya sibuk.",q("Apa makna kata atau ungkapan berikut?","最近[さいきん]",[
  "akhir-akhir ini",
  "malam ini",
  "setiap minggu",
  "biasanya"
],0,[
  "Tepat. 最近[さいきん] pada konteks ini berarti “akhir-akhir ini”.",
  "“malam ini” adalah makna 今夜[こんや], bukan 最近[さいきん].",
  "“setiap minggu” adalah makna 毎週[まいしゅう], bukan 最近[さいきん].",
  "“biasanya” adalah makna たいてい, bukan 最近[さいきん]."
]),q("Pilih kata yang tepat untuk makna “akhir-akhir ini” dalam kalimat berikut.","（　）、忙[いそが]しいです。",[
  "今夜[こんや]",
  "最近[さいきん]",
  "毎週[まいしゅう]",
  "たいてい"
],1,[
  "今夜[こんや] bermakna “malam ini”, bukan “akhir-akhir ini” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 最近[さいきん] untuk menyampaikan “akhir-akhir ini” dalam konteks contoh: Akhir-akhir ini saya sibuk.",
  "毎週[まいしゅう] bermakna “setiap minggu”, bukan “akhir-akhir ini” yang diminta. Perhatikan konteks kalimat.",
  "たいてい bermakna “biasanya”, bukan “akhir-akhir ini” yang diminta. Perhatikan konteks kalimat."
])),
  w("V593","setiap minggu","Dalam konteks hobi dan kegiatan, 毎週[まいしゅう] memberi keterangan “setiap minggu”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","毎週[まいしゅう]テニスをします。","Saya bermain tenis setiap minggu.",q("Apa makna kata atau ungkapan berikut?","毎週[まいしゅう]",[
  "akhir-akhir ini",
  "setiap minggu",
  "biasanya",
  "malam ini"
],1,[
  "“akhir-akhir ini” adalah makna 最近[さいきん], bukan 毎週[まいしゅう].",
  "Tepat. 毎週[まいしゅう] pada konteks ini berarti “setiap minggu”.",
  "“biasanya” adalah makna たいてい, bukan 毎週[まいしゅう].",
  "“malam ini” adalah makna 今夜[こんや], bukan 毎週[まいしゅう]."
]),q("Pilih kata yang tepat untuk makna “setiap minggu” dalam kalimat berikut.","（　）テニスをします。",[
  "最近[さいきん]",
  "たいてい",
  "毎週[まいしゅう]",
  "今夜[こんや]"
],2,[
  "最近[さいきん] bermakna “akhir-akhir ini”, bukan “setiap minggu” yang diminta. Perhatikan konteks kalimat.",
  "たいてい bermakna “biasanya”, bukan “setiap minggu” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 毎週[まいしゅう] untuk menyampaikan “setiap minggu” dalam konteks contoh: Saya bermain tenis setiap minggu.",
  "今夜[こんや] bermakna “malam ini”, bukan “setiap minggu” yang diminta. Perhatikan konteks kalimat."
])),
  w("V594","biasanya","Dalam konteks hobi dan kegiatan, たいてい memberi keterangan “biasanya”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","たいてい六時[ろくじ]に起[お]きます。","Saya biasanya bangun pukul enam.",
q("Apa makna kata atau ungkapan berikut?","たいてい",["setiap minggu","malam ini","biasanya","akhir-akhir ini"],2,["“setiap minggu” adalah makna 毎週[まいしゅう], bukan たいてい.","“malam ini” adalah makna 今夜[こんや], bukan たいてい.","Tepat. たいてい pada konteks ini berarti “biasanya”.","“akhir-akhir ini” adalah makna 最近[さいきん], bukan たいてい."]),
q("Pilih kata yang tepat untuk makna “biasanya” dalam kalimat berikut.","（　）六時[ろくじ]に起[お]きます。",["毎週[まいしゅう]","今夜[こんや]","最近[さいきん]","たいてい"],3,["毎週[まいしゅう] bermakna “setiap minggu”, bukan “biasanya” yang diminta. Perhatikan konteks kalimat.","今夜[こんや] bermakna “malam ini”, bukan “biasanya” yang diminta. Perhatikan konteks kalimat.","最近[さいきん] bermakna “akhir-akhir ini”, bukan “biasanya” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan たいてい untuk menyampaikan “biasanya” dalam konteks contoh: Saya biasanya bangun pukul enam."])),
  w("V595","biasanya; sehari-hari","Dalam konteks hobi dan kegiatan, 普段[ふだん] memberi keterangan “biasanya; sehari-hari”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","普段[ふだん]は自転車[じてんしゃ]で行[い]きます。","Biasanya saya pergi naik sepeda.",
q("Apa makna kata atau ungkapan berikut?","普段[ふだん]",["malam ini","setiap minggu","akhir-akhir ini","biasanya; sehari-hari"],3,["“malam ini” adalah makna 今夜[こんや], bukan 普段[ふだん].","“setiap minggu” adalah makna 毎週[まいしゅう], bukan 普段[ふだん].","“akhir-akhir ini” adalah makna 最近[さいきん], bukan 普段[ふだん].","Tepat. 普段[ふだん] pada konteks ini berarti “biasanya; sehari-hari”."]),
q("Pilih kata yang tepat untuk makna “biasanya; sehari-hari” dalam kalimat berikut.","（　）は自転車[じてんしゃ]で行[い]きます。",["普段[ふだん]","今夜[こんや]","毎週[まいしゅう]","最近[さいきん]"],0,["Tepat. Gunakan 普段[ふだん] untuk menyampaikan “biasanya; sehari-hari” dalam konteks contoh: Biasanya saya pergi naik sepeda.","今夜[こんや] bermakna “malam ini”, bukan “biasanya; sehari-hari” yang diminta. Perhatikan konteks kalimat.","毎週[まいしゅう] bermakna “setiap minggu”, bukan “biasanya; sehari-hari” yang diminta. Perhatikan konteks kalimat.","最近[さいきん] bermakna “akhir-akhir ini”, bukan “biasanya; sehari-hari” yang diminta. Perhatikan konteks kalimat."])),
  w("V596","rajin; antusias","Untuk menerangkan kata benda secara langsung, gunakan 熱心[ねっしん]な + N bila termasuk な-adjektiva. Sebagai predikat sopan, gunakan 熱心[ねっしん]です.","その学生[がくせい]は熱心[ねっしん]です。","Pelajar itu rajin.",q("Apa makna kata atau ungkapan berikut?","熱心[ねっしん]",[
  "rajin; antusias",
  "biasanya; sehari-hari",
  "hebat",
  "biasanya"
],0,[
  "Tepat. 熱心[ねっしん] pada konteks ini berarti “rajin; antusias”.",
  "“biasanya; sehari-hari” adalah makna 普段[ふだん], bukan 熱心[ねっしん].",
  "“hebat” adalah makna すごい, bukan 熱心[ねっしん].",
  "“biasanya” adalah makna たいてい, bukan 熱心[ねっしん]."
]),q("Pilih kata yang tepat untuk makna “rajin; antusias” dalam kalimat berikut.","その学生[がくせい]は（　）です。",[
  "普段[ふだん]",
  "熱心[ねっしん]",
  "すごい",
  "たいてい"
],1,[
  "普段[ふだん] bermakna “biasanya; sehari-hari”, bukan “rajin; antusias” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 熱心[ねっしん] untuk menyampaikan “rajin; antusias” dalam konteks contoh: Pelajar itu rajin.",
  "すごい bermakna “hebat”, bukan “rajin; antusias” yang diminta. Perhatikan konteks kalimat.",
  "たいてい bermakna “biasanya”, bukan “rajin; antusias” yang diminta. Perhatikan konteks kalimat."
])),
  w("V597","hebat","すごい menerangkan sifat atau keadaan. Dalam predikat sopan Nはすごいです, kata sifat い tidak kehilangan akhiran い.","この絵[え]はすごいです。","Gambar ini hebat.",q("Apa makna kata atau ungkapan berikut?","すごい",[
  "rajin; antusias",
  "hebat",
  "lebih banyak",
  "biasanya; sehari-hari"
],1,[
  "“rajin; antusias” adalah makna 熱心[ねっしん], bukan すごい.",
  "Tepat. すごい pada konteks ini berarti “hebat”.",
  "“lebih banyak” adalah makna もっと, bukan すごい.",
  "“biasanya; sehari-hari” adalah makna 普段[ふだん], bukan すごい."
]),q("Pilih kata yang tepat untuk makna “hebat” dalam kalimat berikut.","この絵[え]は（　）です。",[
  "熱心[ねっしん]",
  "もっと",
  "すごい",
  "普段[ふだん]"
],2,[
  "熱心[ねっしん] bermakna “rajin; antusias”, bukan “hebat” yang diminta. Perhatikan konteks kalimat.",
  "もっと bermakna “lebih banyak”, bukan “hebat” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan すごい untuk menyampaikan “hebat” dalam konteks contoh: Gambar ini hebat.",
  "普段[ふだん] bermakna “biasanya; sehari-hari”, bukan “hebat” yang diminta. Perhatikan konteks kalimat."
])),
  w("V598","lebih banyak","Dalam konteks hobi dan kegiatan, もっと memberi keterangan “lebih banyak”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","もっと日本語[にほんご]を話[はな]したいです。","Saya ingin lebih banyak berbicara bahasa Jepang.",q("Apa makna kata atau ungkapan berikut?","もっと",[
  "sedikit",
  "banyak",
  "lebih banyak",
  "biasanya; sehari-hari"
],2,[
  "“sedikit” adalah makna 少[すこ]し, bukan もっと.",
  "“banyak” adalah makna たくさん, bukan もっと.",
  "Tepat. もっと pada konteks ini berarti “lebih banyak”.",
  "“biasanya; sehari-hari” adalah makna 普段[ふだん], bukan もっと."
]),q("Pilih kata yang tepat untuk makna “lebih banyak” dalam kalimat berikut.","（　）日本語[にほんご]を話[はな]したいです。",[
  "少[すこ]し",
  "たくさん",
  "普段[ふだん]",
  "もっと"
],3,[
  "少[すこ]し bermakna “sedikit”, bukan “lebih banyak” yang diminta. Perhatikan konteks kalimat.",
  "たくさん bermakna “banyak”, bukan “lebih banyak” yang diminta. Perhatikan konteks kalimat.",
  "普段[ふだん] bermakna “biasanya; sehari-hari”, bukan “lebih banyak” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan もっと untuk menyampaikan “lebih banyak” dalam konteks contoh: Saya ingin lebih banyak berbicara bahasa Jepang."
])),
  w("V599","sedikit","Dalam konteks hobi dan kegiatan, 少[すこ]し memberi keterangan “sedikit”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","少[すこ]し休[やす]みましょう。","Mari istirahat sebentar.",q("Apa makna kata atau ungkapan berikut?","少[すこ]し",[
  "lebih banyak",
  "banyak",
  "biasanya; sehari-hari",
  "sedikit"
],3,[
  "“lebih banyak” adalah makna もっと, bukan 少[すこ]し.",
  "“banyak” adalah makna たくさん, bukan 少[すこ]し.",
  "“biasanya; sehari-hari” adalah makna 普段[ふだん], bukan 少[すこ]し.",
  "Tepat. 少[すこ]し pada konteks ini berarti “sedikit”."
]),q("Pilih kata yang tepat untuk makna “sedikit” dalam kalimat berikut.","（　）休[やす]みましょう。",[
  "少[すこ]し",
  "もっと",
  "たくさん",
  "普段[ふだん]"
],0,[
  "Tepat. Gunakan 少[すこ]し untuk menyampaikan “sedikit” dalam konteks contoh: Mari istirahat sebentar.",
  "もっと bermakna “lebih banyak”, bukan “sedikit” yang diminta. Perhatikan konteks kalimat.",
  "たくさん bermakna “banyak”, bukan “sedikit” yang diminta. Perhatikan konteks kalimat.",
  "普段[ふだん] bermakna “biasanya; sehari-hari”, bukan “sedikit” yang diminta. Perhatikan konteks kalimat."
])),
  w("V600","banyak","Dalam konteks hobi dan kegiatan, たくさん memberi keterangan “banyak”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","本[ほん]がたくさんあります。","Ada banyak buku.",q("Apa makna kata atau ungkapan berikut?","たくさん",[
  "banyak",
  "sedikit",
  "lebih banyak",
  "biasanya; sehari-hari"
],0,[
  "Tepat. たくさん pada konteks ini berarti “banyak”.",
  "“sedikit” adalah makna 少[すこ]し, bukan たくさん.",
  "“lebih banyak” adalah makna もっと, bukan たくさん.",
  "“biasanya; sehari-hari” adalah makna 普段[ふだん], bukan たくさん."
]),q("Pilih kata yang tepat untuk makna “banyak” dalam kalimat berikut.","本[ほん]が（　）あります。",[
  "少[すこ]し",
  "たくさん",
  "もっと",
  "普段[ふだん]"
],1,[
  "少[すこ]し bermakna “sedikit”, bukan “banyak” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan たくさん untuk menyampaikan “banyak” dalam konteks contoh: Ada banyak buku.",
  "もっと bermakna “lebih banyak”, bukan “banyak” yang diminta. Perhatikan konteks kalimat.",
  "普段[ふだん] bermakna “biasanya; sehari-hari”, bukan “banyak” yang diminta. Perhatikan konteks kalimat."
])),
],kanji:[
  k("K071","kanan","Kanji 右 bermakna dasar “kanan”. Bacaan on yang dicatat dalam inventaris: ウ・ユウ; kun: みぎ. Dalam 右 digunakan bacaan みぎ; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "右",
    "reading": "みぎ",
    "ja": "次[つぎ]の角[かど]を右[みぎ]に曲[ま]がります。",
    "translation": "Belok kanan di sudut berikutnya."
  },
  {
    "word": "右",
    "reading": "みぎ",
    "ja": "次[つぎ]の角[かど]を右[みぎ]に曲[ま]がります。",
    "translation": "Belok kanan di sudut berikutnya."
  }
],q("Apa makna dasar kanji ini?","右",[
  "depan; sebelum",
  "belakang; sesudah",
  "kiri",
  "kanan"
],3,[
  "“depan; sebelum” lebih sesuai untuk kanji 前, bukan 右.",
  "“belakang; sesudah” lebih sesuai untuk kanji 後, bukan 右.",
  "“kiri” lebih sesuai untuk kanji 左, bukan 右.",
  "Tepat, makna dasar 右 adalah “kanan”. Makna kata utuh tetap mengikuti konteks."
]),q("Pilih bacaan kata berikut.","右",[
  "みぎ",
  "なまえ",
  "ごご",
  "ひだり"
],0,[
  "Tepat. Kata 右 dibaca みぎ. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan なまえ dipakai untuk 名前 pada materi unit ini, bukan untuk 右.",
  "Bacaan ごご dipakai untuk 午後 pada materi unit ini, bukan untuk 右.",
  "Bacaan ひだり dipakai untuk 左 pada materi unit ini, bukan untuk 右."
])),
  k("K072","depan; sebelum","Kanji 前 bermakna dasar “depan; sebelum”. Bacaan on yang dicatat dalam inventaris: ゼン; kun: まえ. Dalam 名前 digunakan bacaan なまえ; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "名前",
    "reading": "なまえ",
    "ja": "名前[なまえ]を書[か]きます。",
    "translation": "Saya menulis nama."
  },
  {
    "word": "前",
    "reading": "まえ",
    "ja": "学校[がっこう]の前[まえ]で待[ま]ちます。",
    "translation": "Saya menunggu di depan sekolah."
  }
],q("Apa makna dasar kanji ini?","前",[
  "depan; sebelum",
  "kanan",
  "belakang; sesudah",
  "kiri"
],0,[
  "Tepat, makna dasar 前 adalah “depan; sebelum”. Makna kata utuh tetap mengikuti konteks.",
  "“kanan” lebih sesuai untuk kanji 右, bukan 前.",
  "“belakang; sesudah” lebih sesuai untuk kanji 後, bukan 前.",
  "“kiri” lebih sesuai untuk kanji 左, bukan 前."
]),q("Pilih bacaan kata berikut.","名前",[
  "みぎ",
  "なまえ",
  "ごご",
  "ひだり"
],1,[
  "Bacaan みぎ dipakai untuk 右 pada materi unit ini, bukan untuk 名前.",
  "Tepat. Kata 名前 dibaca なまえ. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan ごご dipakai untuk 午後 pada materi unit ini, bukan untuk 名前.",
  "Bacaan ひだり dipakai untuk 左 pada materi unit ini, bukan untuk 名前."
])),
  k("K073","belakang; sesudah","Kanji 後 bermakna dasar “belakang; sesudah”. Bacaan on yang dicatat dalam inventaris: ゴ・コウ; kun: うしろ. Dalam 午後 digunakan bacaan ごご; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "午後",
    "reading": "ごご",
    "ja": "午後[ごご]三時[さんじ]に帰[かえ]ります。",
    "translation": "Saya pulang pukul tiga sore."
  },
  {
    "word": "後ろ",
    "reading": "うしろ",
    "ja": "家[いえ]の後[うし]ろに庭[にわ]があります。",
    "translation": "Ada taman di belakang rumah."
  }
],q("Apa makna dasar kanji ini?","後",[
  "kanan",
  "belakang; sesudah",
  "depan; sebelum",
  "kiri"
],1,[
  "“kanan” lebih sesuai untuk kanji 右, bukan 後.",
  "Tepat, makna dasar 後 adalah “belakang; sesudah”. Makna kata utuh tetap mengikuti konteks.",
  "“depan; sebelum” lebih sesuai untuk kanji 前, bukan 後.",
  "“kiri” lebih sesuai untuk kanji 左, bukan 後."
]),q("Pilih bacaan kata berikut.","午後",[
  "みぎ",
  "なまえ",
  "ごご",
  "ひだり"
],2,[
  "Bacaan みぎ dipakai untuk 右 pada materi unit ini, bukan untuk 午後.",
  "Bacaan なまえ dipakai untuk 名前 pada materi unit ini, bukan untuk 午後.",
  "Tepat. Kata 午後 dibaca ごご. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan ひだり dipakai untuk 左 pada materi unit ini, bukan untuk 午後."
])),
  k("K074","kiri","Kanji 左 bermakna dasar “kiri”. Bacaan on yang dicatat dalam inventaris: サ; kun: ひだり. Dalam 左 digunakan bacaan ひだり; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "左",
    "reading": "ひだり",
    "ja": "交差点[こうさてん]を左[ひだり]に曲[ま]がります。",
    "translation": "Belok kiri di persimpangan."
  },
  {
    "word": "左",
    "reading": "ひだり",
    "ja": "交差点[こうさてん]を左[ひだり]に曲[ま]がります。",
    "translation": "Belok kiri di persimpangan."
  }
],q("Apa makna dasar kanji ini?","左",[
  "kanan",
  "depan; sebelum",
  "kiri",
  "belakang; sesudah"
],2,[
  "“kanan” lebih sesuai untuk kanji 右, bukan 左.",
  "“depan; sebelum” lebih sesuai untuk kanji 前, bukan 左.",
  "Tepat, makna dasar 左 adalah “kiri”. Makna kata utuh tetap mengikuti konteks.",
  "“belakang; sesudah” lebih sesuai untuk kanji 後, bukan 左."
]),q("Pilih bacaan kata berikut.","左",[
  "みぎ",
  "なまえ",
  "ごご",
  "ひだり"
],3,[
  "Bacaan みぎ dipakai untuk 右 pada materi unit ini, bukan untuk 左.",
  "Bacaan なまえ dipakai untuk 名前 pada materi unit ini, bukan untuk 左.",
  "Bacaan ごご dipakai untuk 午後 pada materi unit ini, bukan untuk 左.",
  "Tepat. Kata 左 dibaca ひだり. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu."
])),
  k("K075","selatan","Kanji 南 bermakna dasar “selatan”. Bacaan on yang dicatat dalam inventaris: ナン; kun: みなみ. Dalam 南 digunakan bacaan みなみ; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[{"word":"南","reading":"みなみ","ja":"窓[まど]は南[みなみ]にあります。","translation":"Jendela berada di sisi selatan."},{"word":"南","reading":"みなみ","ja":"窓[まど]は南[みなみ]にあります。","translation":"Jendela berada di sisi selatan."}],
q("Apa makna dasar kanji ini?","南",["kanan","depan; sebelum","belakang; sesudah","selatan"],3,["“kanan” lebih sesuai untuk kanji 右, bukan 南.","“depan; sebelum” lebih sesuai untuk kanji 前, bukan 南.","“belakang; sesudah” lebih sesuai untuk kanji 後, bukan 南.","Tepat, makna dasar 南 adalah “selatan”. Makna kata utuh tetap mengikuti konteks."]),
q("Pilih bacaan kata berikut.","南",["みなみ","みぎ","なまえ","ごご"],0,["Tepat. Kata 南 dibaca みなみ. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.","Bacaan みぎ dipakai untuk 右 pada materi unit ini, bukan untuk 南.","Bacaan なまえ dipakai untuk 名前 pada materi unit ini, bukan untuk 南.","Bacaan ごご dipakai untuk 午後 pada materi unit ini, bukan untuk 南."])),
]};
