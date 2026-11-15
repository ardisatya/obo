// Obo • JLPT N5 • Unit 16. Structured as the supplied u01.mjs.
// Source IDs and readings: JLPT N5 Canonical Content Inventory v1.0.
// Indonesian explanations and exercises are newly authored; QA checks are structural.
const q=(prompt,stem,options,answer,feedback)=>({prompt,stem,options,answer,feedback});
const w=(id,meaning,usage,ja,translation,...questions)=>({id,meaning,usage,examples:[{ja,translation}],questions});
const k=(id,meaning,usage,examples,...questions)=>({id,meaning,usage,examples,questions});
export default {readyUnits:["U16"],vocabulary:[
  w("V601","impian","Kata “impian” digunakan dalam tema harapan serta rencana masa depan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","私[わたし]の夢[ゆめ]は教師[きょうし]になることです。","Impian saya adalah menjadi guru.",q("Apa makna kata atau ungkapan berikut?","夢[ゆめ]",[
  "harapan",
  "impian",
  "tujuan",
  "alasan"
],1,[
  "“harapan” adalah makna 希望[きぼう], bukan 夢[ゆめ].",
  "Tepat. 夢[ゆめ] pada konteks ini berarti “impian”.",
  "“tujuan” adalah makna 目標[もくひょう], bukan 夢[ゆめ].",
  "“alasan” adalah makna 理由[りゆう], bukan 夢[ゆめ]."
]),q("Pilih kata yang tepat untuk makna “impian” dalam kalimat berikut.","私[わたし]の（　）は教師[きょうし]になることです。",[
  "希望[きぼう]",
  "目標[もくひょう]",
  "夢[ゆめ]",
  "理由[りゆう]"
],2,[
  "希望[きぼう] bermakna “harapan”, bukan “impian” yang diminta. Perhatikan konteks kalimat.",
  "目標[もくひょう] bermakna “tujuan”, bukan “impian” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 夢[ゆめ] untuk menyampaikan “impian” dalam konteks contoh: Impian saya adalah menjadi guru.",
  "理由[りゆう] bermakna “alasan”, bukan “impian” yang diminta. Perhatikan konteks kalimat."
])),
  w("V602","harapan","Kata “harapan” digunakan dalam tema harapan serta rencana masa depan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","希望[きぼう]について話[はな]します。","Saya membicarakan harapan.",q("Apa makna kata atau ungkapan berikut?","希望[きぼう]",[
  "impian",
  "tujuan",
  "harapan",
  "alasan"
],2,[
  "“impian” adalah makna 夢[ゆめ], bukan 希望[きぼう].",
  "“tujuan” adalah makna 目標[もくひょう], bukan 希望[きぼう].",
  "Tepat. 希望[きぼう] pada konteks ini berarti “harapan”.",
  "“alasan” adalah makna 理由[りゆう], bukan 希望[きぼう]."
]),q("Pilih kata yang tepat untuk makna “harapan” dalam kalimat berikut.","（　）について話[はな]します。",[
  "夢[ゆめ]",
  "目標[もくひょう]",
  "理由[りゆう]",
  "希望[きぼう]"
],3,[
  "夢[ゆめ] bermakna “impian”, bukan “harapan” yang diminta. Perhatikan konteks kalimat.",
  "目標[もくひょう] bermakna “tujuan”, bukan “harapan” yang diminta. Perhatikan konteks kalimat.",
  "理由[りゆう] bermakna “alasan”, bukan “harapan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 希望[きぼう] untuk menyampaikan “harapan” dalam konteks contoh: Saya membicarakan harapan."
])),
  w("V603","tujuan","Kata “tujuan” digunakan dalam tema harapan serta rencana masa depan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","目標[もくひょう]について話[はな]します。","Saya membicarakan tujuan.",q("Apa makna kata atau ungkapan berikut?","目標[もくひょう]",[
  "harapan",
  "alasan",
  "impian",
  "tujuan"
],3,[
  "“harapan” adalah makna 希望[きぼう], bukan 目標[もくひょう].",
  "“alasan” adalah makna 理由[りゆう], bukan 目標[もくひょう].",
  "“impian” adalah makna 夢[ゆめ], bukan 目標[もくひょう].",
  "Tepat. 目標[もくひょう] pada konteks ini berarti “tujuan”."
]),q("Pilih kata yang tepat untuk makna “tujuan” dalam kalimat berikut.","（　）について話[はな]します。",[
  "目標[もくひょう]",
  "希望[きぼう]",
  "理由[りゆう]",
  "夢[ゆめ]"
],0,[
  "Tepat. Gunakan 目標[もくひょう] untuk menyampaikan “tujuan” dalam konteks contoh: Saya membicarakan tujuan.",
  "希望[きぼう] bermakna “harapan”, bukan “tujuan” yang diminta. Perhatikan konteks kalimat.",
  "理由[りゆう] bermakna “alasan”, bukan “tujuan” yang diminta. Perhatikan konteks kalimat.",
  "夢[ゆめ] bermakna “impian”, bukan “tujuan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V604","alasan","Kata “alasan” digunakan dalam tema harapan serta rencana masa depan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","理由[りゆう]について話[はな]します。","Saya membicarakan alasan.",q("Apa makna kata atau ungkapan berikut?","理由[りゆう]",[
  "alasan",
  "tujuan",
  "masa depan",
  "harapan"
],0,[
  "Tepat. 理由[りゆう] pada konteks ini berarti “alasan”.",
  "“tujuan” adalah makna 目標[もくひょう], bukan 理由[りゆう].",
  "“masa depan” adalah makna 将来[しょうらい], bukan 理由[りゆう].",
  "“harapan” adalah makna 希望[きぼう], bukan 理由[りゆう]."
]),q("Pilih kata yang tepat untuk makna “alasan” dalam kalimat berikut.","（　）について話[はな]します。",[
  "目標[もくひょう]",
  "理由[りゆう]",
  "将来[しょうらい]",
  "希望[きぼう]"
],1,[
  "目標[もくひょう] bermakna “tujuan”, bukan “alasan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 理由[りゆう] untuk menyampaikan “alasan” dalam konteks contoh: Saya membicarakan alasan.",
  "将来[しょうらい] bermakna “masa depan”, bukan “alasan” yang diminta. Perhatikan konteks kalimat.",
  "希望[きぼう] bermakna “harapan”, bukan “alasan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V605","masa depan","Kata “masa depan” digunakan dalam tema harapan serta rencana masa depan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","将来[しょうらい]について話[はな]します。","Saya membicarakan masa depan.",
q("Apa makna kata atau ungkapan berikut?","将来[しょうらい]",["alasan","masa depan","kehidupan","tujuan"],1,["“alasan” adalah makna 理由[りゆう], bukan 将来[しょうらい].","Tepat. 将来[しょうらい] pada konteks ini berarti “masa depan”.","“kehidupan” adalah makna 生活[せいかつ], bukan 将来[しょうらい].","“tujuan” adalah makna 目標[もくひょう], bukan 将来[しょうらい]."]),
q("Pilih kata yang tepat untuk makna “masa depan” dalam kalimat berikut.","（　）について話[はな]します。",["理由[りゆう]","生活[せいかつ]","将来[しょうらい]","目標[もくひょう]"],2,["理由[りゆう] bermakna “alasan”, bukan “masa depan” yang diminta. Perhatikan konteks kalimat.","生活[せいかつ] bermakna “kehidupan”, bukan “masa depan” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 将来[しょうらい] untuk menyampaikan “masa depan” dalam konteks contoh: Saya membicarakan masa depan.","目標[もくひょう] bermakna “tujuan”, bukan “masa depan” yang diminta. Perhatikan konteks kalimat."])),
  w("V606","masa depan kelak","Kata “masa depan kelak” digunakan dalam tema harapan serta rencana masa depan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","未来[みらい]について話[はな]します。","Saya membicarakan masa depan kelak.",
q("Apa makna kata atau ungkapan berikut?","未来[みらい]",["kehidupan","bahasa Jepang","masa depan kelak","alasan"],2,["“kehidupan” adalah makna 生活[せいかつ], bukan 未来[みらい].","“bahasa Jepang” adalah makna 日本語[にほんご], bukan 未来[みらい].","Tepat. 未来[みらい] pada konteks ini berarti “masa depan kelak”.","“alasan” adalah makna 理由[りゆう], bukan 未来[みらい]."]),
q("Pilih kata yang tepat untuk makna “masa depan kelak” dalam kalimat berikut.","（　）について話[はな]します。",["生活[せいかつ]","日本語[にほんご]","理由[りゆう]","未来[みらい]"],3,["生活[せいかつ] bermakna “kehidupan”, bukan “masa depan kelak” yang diminta. Perhatikan konteks kalimat.","日本語[にほんご] bermakna “bahasa Jepang”, bukan “masa depan kelak” yang diminta. Perhatikan konteks kalimat.","理由[りゆう] bermakna “alasan”, bukan “masa depan kelak” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 未来[みらい] untuk menyampaikan “masa depan kelak” dalam konteks contoh: Saya membicarakan masa depan kelak."])),
  w("V607","bahasa Jepang","Kata “bahasa Jepang” digunakan dalam tema harapan serta rencana masa depan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","日本語[にほんご]を勉強[べんきょう]しています。","Saya sedang belajar bahasa Jepang.",q("Apa makna kata atau ungkapan berikut?","日本語[にほんご]",[
  "masa depan kelak",
  "bahasa Inggris",
  "masa depan",
  "bahasa Jepang"
],3,[
  "“masa depan kelak” adalah makna 未来[みらい], bukan 日本語[にほんご].",
  "“bahasa Inggris” adalah makna 英語[えいご], bukan 日本語[にほんご].",
  "“masa depan” adalah makna 将来[しょうらい], bukan 日本語[にほんご].",
  "Tepat. 日本語[にほんご] pada konteks ini berarti “bahasa Jepang”."
]),q("Pilih kata yang tepat untuk makna “bahasa Jepang” dalam kalimat berikut.","（　）を勉強[べんきょう]しています。",[
  "日本語[にほんご]",
  "未来[みらい]",
  "英語[えいご]",
  "将来[しょうらい]"
],0,[
  "Tepat. Gunakan 日本語[にほんご] untuk menyampaikan “bahasa Jepang” dalam konteks contoh: Saya sedang belajar bahasa Jepang.",
  "未来[みらい] bermakna “masa depan kelak”, bukan “bahasa Jepang” yang diminta. Perhatikan konteks kalimat.",
  "英語[えいご] bermakna “bahasa Inggris”, bukan “bahasa Jepang” yang diminta. Perhatikan konteks kalimat.",
  "将来[しょうらい] bermakna “masa depan”, bukan “bahasa Jepang” yang diminta. Perhatikan konteks kalimat."
])),
  w("V608","bahasa Inggris","Kata “bahasa Inggris” digunakan dalam tema harapan serta rencana masa depan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","英語[えいご]を話[はな]します。","Saya berbicara bahasa Inggris.",q("Apa makna kata atau ungkapan berikut?","英語[えいご]",[
  "bahasa Inggris",
  "bahasa Jepang",
  "bahasa Mandarin",
  "masa depan kelak"
],0,[
  "Tepat. 英語[えいご] pada konteks ini berarti “bahasa Inggris”.",
  "“bahasa Jepang” adalah makna 日本語[にほんご], bukan 英語[えいご].",
  "“bahasa Mandarin” adalah makna 中国語[ちゅうごくご], bukan 英語[えいご].",
  "“masa depan kelak” adalah makna 未来[みらい], bukan 英語[えいご]."
]),q("Pilih kata yang tepat untuk makna “bahasa Inggris” dalam kalimat berikut.","（　）を話[はな]します。",[
  "日本語[にほんご]",
  "英語[えいご]",
  "中国語[ちゅうごくご]",
  "未来[みらい]"
],1,[
  "日本語[にほんご] bermakna “bahasa Jepang”, bukan “bahasa Inggris” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 英語[えいご] untuk menyampaikan “bahasa Inggris” dalam konteks contoh: Saya berbicara bahasa Inggris.",
  "中国語[ちゅうごくご] bermakna “bahasa Mandarin”, bukan “bahasa Inggris” yang diminta. Perhatikan konteks kalimat.",
  "未来[みらい] bermakna “masa depan kelak”, bukan “bahasa Inggris” yang diminta. Perhatikan konteks kalimat."
])),
  w("V609","bahasa Mandarin","Kata “bahasa Mandarin” digunakan dalam tema harapan serta rencana masa depan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","中国語[ちゅうごくご]を勉強[べんきょう]します。","Saya belajar bahasa Mandarin.",q("Apa makna kata atau ungkapan berikut?","中国語[ちゅうごくご]",[
  "bahasa Inggris",
  "bahasa Mandarin",
  "bahasa Jepang",
  "bahasa asing"
],1,[
  "“bahasa Inggris” adalah makna 英語[えいご], bukan 中国語[ちゅうごくご].",
  "Tepat. 中国語[ちゅうごくご] pada konteks ini berarti “bahasa Mandarin”.",
  "“bahasa Jepang” adalah makna 日本語[にほんご], bukan 中国語[ちゅうごくご].",
  "“bahasa asing” adalah makna 外国語[がいこくご], bukan 中国語[ちゅうごくご]."
]),q("Pilih kata yang tepat untuk makna “bahasa Mandarin” dalam kalimat berikut.","（　）を勉強[べんきょう]します。",[
  "英語[えいご]",
  "日本語[にほんご]",
  "中国語[ちゅうごくご]",
  "外国語[がいこくご]"
],2,[
  "英語[えいご] bermakna “bahasa Inggris”, bukan “bahasa Mandarin” yang diminta. Perhatikan konteks kalimat.",
  "日本語[にほんご] bermakna “bahasa Jepang”, bukan “bahasa Mandarin” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 中国語[ちゅうごくご] untuk menyampaikan “bahasa Mandarin” dalam konteks contoh: Saya belajar bahasa Mandarin.",
  "外国語[がいこくご] bermakna “bahasa asing”, bukan “bahasa Mandarin” yang diminta. Perhatikan konteks kalimat."
])),
  w("V610","negara asing","Dalam tema harapan serta rencana masa depan, kata ini menunjuk negara asing. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","外国[がいこく]に行[い]きたいです。","Saya ingin pergi ke negara asing.",q("Apa makna kata atau ungkapan berikut?","外国[がいこく]",[
  "bahasa Mandarin",
  "bahasa asing",
  "negara asing",
  "bahasa Inggris"
],2,[
  "“bahasa Mandarin” adalah makna 中国語[ちゅうごくご], bukan 外国[がいこく].",
  "“bahasa asing” adalah makna 外国語[がいこくご], bukan 外国[がいこく].",
  "Tepat. 外国[がいこく] pada konteks ini berarti “negara asing”.",
  "“bahasa Inggris” adalah makna 英語[えいご], bukan 外国[がいこく]."
]),q("Pilih kata yang tepat untuk makna “negara asing” dalam kalimat berikut.","（　）に行[い]きたいです。",[
  "中国語[ちゅうごくご]",
  "外国語[がいこくご]",
  "英語[えいご]",
  "外国[がいこく]"
],3,[
  "中国語[ちゅうごくご] bermakna “bahasa Mandarin”, bukan “negara asing” yang diminta. Perhatikan konteks kalimat.",
  "外国語[がいこくご] bermakna “bahasa asing”, bukan “negara asing” yang diminta. Perhatikan konteks kalimat.",
  "英語[えいご] bermakna “bahasa Inggris”, bukan “negara asing” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 外国[がいこく] untuk menyampaikan “negara asing” dalam konteks contoh: Saya ingin pergi ke negara asing."
])),
  w("V611","bahasa asing","Kata “bahasa asing” digunakan dalam tema harapan serta rencana masa depan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","外国語[がいこくご]を学[まな]びます。","Saya belajar bahasa asing.",q("Apa makna kata atau ungkapan berikut?","外国語[がいこくご]",[
  "budaya",
  "bahasa Mandarin",
  "kebiasaan",
  "bahasa asing"
],3,[
  "“budaya” adalah makna 文化[ぶんか], bukan 外国語[がいこくご].",
  "“bahasa Mandarin” adalah makna 中国語[ちゅうごくご], bukan 外国語[がいこくご].",
  "“kebiasaan” adalah makna 習慣[しゅうかん], bukan 外国語[がいこくご].",
  "Tepat. 外国語[がいこくご] pada konteks ini berarti “bahasa asing”."
]),q("Pilih kata yang tepat untuk makna “bahasa asing” dalam kalimat berikut.","（　）を学[まな]びます。",[
  "外国語[がいこくご]",
  "文化[ぶんか]",
  "中国語[ちゅうごくご]",
  "習慣[しゅうかん]"
],0,[
  "Tepat. Gunakan 外国語[がいこくご] untuk menyampaikan “bahasa asing” dalam konteks contoh: Saya belajar bahasa asing.",
  "文化[ぶんか] bermakna “budaya”, bukan “bahasa asing” yang diminta. Perhatikan konteks kalimat.",
  "中国語[ちゅうごくご] bermakna “bahasa Mandarin”, bukan “bahasa asing” yang diminta. Perhatikan konteks kalimat.",
  "習慣[しゅうかん] bermakna “kebiasaan”, bukan “bahasa asing” yang diminta. Perhatikan konteks kalimat."
])),
  w("V612","budaya","Kata “budaya” digunakan dalam tema harapan serta rencana masa depan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","日本[にほん]の文化[ぶんか]が好[す]きです。","Saya menyukai budaya Jepang.",q("Apa makna kata atau ungkapan berikut?","文化[ぶんか]",[
  "budaya",
  "bahasa asing",
  "kebiasaan",
  "kehidupan"
],0,[
  "Tepat. 文化[ぶんか] pada konteks ini berarti “budaya”.",
  "“bahasa asing” adalah makna 外国語[がいこくご], bukan 文化[ぶんか].",
  "“kebiasaan” adalah makna 習慣[しゅうかん], bukan 文化[ぶんか].",
  "“kehidupan” adalah makna 生活[せいかつ], bukan 文化[ぶんか]."
]),q("Pilih kata yang tepat untuk makna “budaya” dalam kalimat berikut.","日本[にほん]の（　）が好[す]きです。",[
  "外国語[がいこくご]",
  "文化[ぶんか]",
  "習慣[しゅうかん]",
  "生活[せいかつ]"
],1,[
  "外国語[がいこくご] bermakna “bahasa asing”, bukan “budaya” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 文化[ぶんか] untuk menyampaikan “budaya” dalam konteks contoh: Saya menyukai budaya Jepang.",
  "習慣[しゅうかん] bermakna “kebiasaan”, bukan “budaya” yang diminta. Perhatikan konteks kalimat.",
  "生活[せいかつ] bermakna “kehidupan”, bukan “budaya” yang diminta. Perhatikan konteks kalimat."
])),
  w("V613","kebiasaan","Kata “kebiasaan” digunakan dalam tema harapan serta rencana masa depan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","習慣[しゅうかん]について話[はな]します。","Saya membicarakan kebiasaan.",q("Apa makna kata atau ungkapan berikut?","習慣[しゅうかん]",[
  "budaya",
  "kebiasaan",
  "kehidupan",
  "bahasa asing"
],1,[
  "“budaya” adalah makna 文化[ぶんか], bukan 習慣[しゅうかん].",
  "Tepat. 習慣[しゅうかん] pada konteks ini berarti “kebiasaan”.",
  "“kehidupan” adalah makna 生活[せいかつ], bukan 習慣[しゅうかん].",
  "“bahasa asing” adalah makna 外国語[がいこくご], bukan 習慣[しゅうかん]."
]),q("Pilih kata yang tepat untuk makna “kebiasaan” dalam kalimat berikut.","（　）について話[はな]します。",[
  "文化[ぶんか]",
  "生活[せいかつ]",
  "習慣[しゅうかん]",
  "外国語[がいこくご]"
],2,[
  "文化[ぶんか] bermakna “budaya”, bukan “kebiasaan” yang diminta. Perhatikan konteks kalimat.",
  "生活[せいかつ] bermakna “kehidupan”, bukan “kebiasaan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 習慣[しゅうかん] untuk menyampaikan “kebiasaan” dalam konteks contoh: Saya membicarakan kebiasaan.",
  "外国語[がいこくご] bermakna “bahasa asing”, bukan “kebiasaan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V614","kehidupan","Kata “kehidupan” digunakan dalam tema harapan serta rencana masa depan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","生活[せいかつ]について話[はな]します。","Saya membicarakan kehidupan.",q("Apa makna kata atau ungkapan berikut?","生活[せいかつ]",[
  "kebiasaan",
  "studi di luar negeri",
  "kehidupan",
  "budaya"
],2,[
  "“kebiasaan” adalah makna 習慣[しゅうかん], bukan 生活[せいかつ].",
  "“studi di luar negeri” adalah makna 留学[りゅうがく], bukan 生活[せいかつ].",
  "Tepat. 生活[せいかつ] pada konteks ini berarti “kehidupan”.",
  "“budaya” adalah makna 文化[ぶんか], bukan 生活[せいかつ]."
]),q("Pilih kata yang tepat untuk makna “kehidupan” dalam kalimat berikut.","（　）について話[はな]します。",[
  "習慣[しゅうかん]",
  "留学[りゅうがく]",
  "文化[ぶんか]",
  "生活[せいかつ]"
],3,[
  "習慣[しゅうかん] bermakna “kebiasaan”, bukan “kehidupan” yang diminta. Perhatikan konteks kalimat.",
  "留学[りゅうがく] bermakna “studi di luar negeri”, bukan “kehidupan” yang diminta. Perhatikan konteks kalimat.",
  "文化[ぶんか] bermakna “budaya”, bukan “kehidupan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 生活[せいかつ] untuk menyampaikan “kehidupan” dalam konteks contoh: Saya membicarakan kehidupan."
])),
  w("V615","studi di luar negeri","Kata “studi di luar negeri” digunakan dalam tema harapan serta rencana masa depan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","留学[りゅうがく]について話[はな]します。","Saya membicarakan studi di luar negeri.",q("Apa makna kata atau ungkapan berikut?","留学[りゅうがく]",[
  "kehidupan",
  "mendapat pekerjaan",
  "kebiasaan",
  "studi di luar negeri"
],3,[
  "“kehidupan” adalah makna 生活[せいかつ], bukan 留学[りゅうがく].",
  "“mendapat pekerjaan” adalah makna 就職[しゅうしょく], bukan 留学[りゅうがく].",
  "“kebiasaan” adalah makna 習慣[しゅうかん], bukan 留学[りゅうがく].",
  "Tepat. 留学[りゅうがく] pada konteks ini berarti “studi di luar negeri”."
]),q("Pilih kata yang tepat untuk makna “studi di luar negeri” dalam kalimat berikut.","（　）について話[はな]します。",[
  "留学[りゅうがく]",
  "生活[せいかつ]",
  "就職[しゅうしょく]",
  "習慣[しゅうかん]"
],0,[
  "Tepat. Gunakan 留学[りゅうがく] untuk menyampaikan “studi di luar negeri” dalam konteks contoh: Saya membicarakan studi di luar negeri.",
  "生活[せいかつ] bermakna “kehidupan”, bukan “studi di luar negeri” yang diminta. Perhatikan konteks kalimat.",
  "就職[しゅうしょく] bermakna “mendapat pekerjaan”, bukan “studi di luar negeri” yang diminta. Perhatikan konteks kalimat.",
  "習慣[しゅうかん] bermakna “kebiasaan”, bukan “studi di luar negeri” yang diminta. Perhatikan konteks kalimat."
])),
  w("V616","mendapat pekerjaan","Kata “mendapat pekerjaan” digunakan dalam tema harapan serta rencana masa depan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","就職[しゅうしょく]について話[はな]します。","Saya membicarakan mendapat pekerjaan.",q("Apa makna kata atau ungkapan berikut?","就職[しゅうしょく]",[
  "mendapat pekerjaan",
  "studi di luar negeri",
  "kehidupan",
  "kebiasaan"
],0,[
  "Tepat. 就職[しゅうしょく] pada konteks ini berarti “mendapat pekerjaan”.",
  "“studi di luar negeri” adalah makna 留学[りゅうがく], bukan 就職[しゅうしょく].",
  "“kehidupan” adalah makna 生活[せいかつ], bukan 就職[しゅうしょく].",
  "“kebiasaan” adalah makna 習慣[しゅうかん], bukan 就職[しゅうしょく]."
]),q("Pilih kata yang tepat untuk makna “mendapat pekerjaan” dalam kalimat berikut.","（　）について話[はな]します。",[
  "留学[りゅうがく]",
  "就職[しゅうしょく]",
  "生活[せいかつ]",
  "習慣[しゅうかん]"
],1,[
  "留学[りゅうがく] bermakna “studi di luar negeri”, bukan “mendapat pekerjaan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 就職[しゅうしょく] untuk menyampaikan “mendapat pekerjaan” dalam konteks contoh: Saya membicarakan mendapat pekerjaan.",
  "生活[せいかつ] bermakna “kehidupan”, bukan “mendapat pekerjaan” yang diminta. Perhatikan konteks kalimat.",
  "習慣[しゅうかん] bermakna “kebiasaan”, bukan “mendapat pekerjaan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V617","mahasiswa","Sebutan “mahasiswa” untuk orang. Pilih bentuk sapaan hormat bila menyebut atau menyapa anggota keluarga orang lain; pelajari bersama konteks.","兄[あに]は大学生[だいがくせい]です。","Kakak laki-laki saya mahasiswa.",q("Apa makna kata atau ungkapan berikut?","大学生[だいがくせい]",[
  "orang yang sudah bekerja",
  "mahasiswa",
  "dia laki-laki; pacar laki-laki",
  "dia perempuan; pacar perempuan"
],1,[
  "“orang yang sudah bekerja” adalah makna 社会人[しゃかいじん], bukan 大学生[だいがくせい].",
  "Tepat. 大学生[だいがくせい] pada konteks ini berarti “mahasiswa”.",
  "“dia laki-laki; pacar laki-laki” adalah makna 彼[かれ], bukan 大学生[だいがくせい].",
  "“dia perempuan; pacar perempuan” adalah makna 彼女[かのじょ], bukan 大学生[だいがくせい]."
]),q("Pilih kata yang tepat untuk makna “mahasiswa” dalam kalimat berikut.","兄[あに]は（　）です。",[
  "社会人[しゃかいじん]",
  "彼[かれ]",
  "大学生[だいがくせい]",
  "彼女[かのじょ]"
],2,[
  "社会人[しゃかいじん] bermakna “orang yang sudah bekerja”, bukan “mahasiswa” yang diminta. Perhatikan konteks kalimat.",
  "彼[かれ] bermakna “dia laki-laki; pacar laki-laki”, bukan “mahasiswa” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 大学生[だいがくせい] untuk menyampaikan “mahasiswa” dalam konteks contoh: Kakak laki-laki saya mahasiswa.",
  "彼女[かのじょ] bermakna “dia perempuan; pacar perempuan”, bukan “mahasiswa” yang diminta. Perhatikan konteks kalimat."
])),
  w("V618","orang yang sudah bekerja","Sebutan “orang yang sudah bekerja” untuk orang. Pilih bentuk sapaan hormat bila menyebut atau menyapa anggota keluarga orang lain; pelajari bersama konteks.","姉[あね]は社会人[しゃかいじん]です。","Kakak perempuan saya sudah bekerja.",q("Apa makna kata atau ungkapan berikut?","社会人[しゃかいじん]",[
  "mahasiswa",
  "dia laki-laki; pacar laki-laki",
  "orang yang sudah bekerja",
  "dia perempuan; pacar perempuan"
],2,[
  "“mahasiswa” adalah makna 大学生[だいがくせい], bukan 社会人[しゃかいじん].",
  "“dia laki-laki; pacar laki-laki” adalah makna 彼[かれ], bukan 社会人[しゃかいじん].",
  "Tepat. 社会人[しゃかいじん] pada konteks ini berarti “orang yang sudah bekerja”.",
  "“dia perempuan; pacar perempuan” adalah makna 彼女[かのじょ], bukan 社会人[しゃかいじん]."
]),q("Pilih kata yang tepat untuk makna “orang yang sudah bekerja” dalam kalimat berikut.","姉[あね]は（　）です。",[
  "大学生[だいがくせい]",
  "彼[かれ]",
  "彼女[かのじょ]",
  "社会人[しゃかいじん]"
],3,[
  "大学生[だいがくせい] bermakna “mahasiswa”, bukan “orang yang sudah bekerja” yang diminta. Perhatikan konteks kalimat.",
  "彼[かれ] bermakna “dia laki-laki; pacar laki-laki”, bukan “orang yang sudah bekerja” yang diminta. Perhatikan konteks kalimat.",
  "彼女[かのじょ] bermakna “dia perempuan; pacar perempuan”, bukan “orang yang sudah bekerja” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 社会人[しゃかいじん] untuk menyampaikan “orang yang sudah bekerja” dalam konteks contoh: Kakak perempuan saya sudah bekerja."
])),
  w("V619","satu hari penuh","Keterangan waktu “satu hari penuh”. Bedakan keterangan waktu relatif dari jam tertentu; jam tertentu biasanya diikuti に dalam kalimat kegiatan.","一日[いちにち]勉強[べんきょう]します。","Saya belajar selama satu hari penuh.",
q("Apa makna kata atau ungkapan berikut?","一日[いちにち]",["orang yang sudah bekerja","pekerjaan rumah tangga","mahasiswa","satu hari penuh"],3,["“orang yang sudah bekerja” adalah makna 社会人[しゃかいじん], bukan 一日[いちにち].","“pekerjaan rumah tangga” adalah makna 家事[かじ], bukan 一日[いちにち].","“mahasiswa” adalah makna 大学生[だいがくせい], bukan 一日[いちにち].","Tepat. 一日[いちにち] pada konteks ini berarti “satu hari penuh”."]),
q("Pilih kata yang tepat untuk makna “satu hari penuh” dalam kalimat berikut.","（　）勉強[べんきょう]します。",["一日[いちにち]","社会人[しゃかいじん]","家事[かじ]","大学生[だいがくせい]"],0,["Tepat. Gunakan 一日[いちにち] untuk menyampaikan “satu hari penuh” dalam konteks contoh: Saya belajar selama satu hari penuh.","社会人[しゃかいじん] bermakna “orang yang sudah bekerja”, bukan “satu hari penuh” yang diminta. Perhatikan konteks kalimat.","家事[かじ] bermakna “pekerjaan rumah tangga”, bukan “satu hari penuh” yang diminta. Perhatikan konteks kalimat.","大学生[だいがくせい] bermakna “mahasiswa”, bukan “satu hari penuh” yang diminta. Perhatikan konteks kalimat."])),
  w("V620","pekerjaan rumah tangga","Kata “pekerjaan rumah tangga” digunakan dalam tema harapan serta rencana masa depan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","週末[しゅうまつ]は家事[かじ]をします。","Saya mengerjakan pekerjaan rumah tangga saat akhir pekan.",
q("Apa makna kata atau ungkapan berikut?","家事[かじ]",["pekerjaan rumah tangga","mendapat pekerjaan","studi di luar negeri","dunia"],0,["Tepat. 家事[かじ] pada konteks ini berarti “pekerjaan rumah tangga”.","“mendapat pekerjaan” adalah makna 就職[しゅうしょく], bukan 家事[かじ].","“studi di luar negeri” adalah makna 留学[りゅうがく], bukan 家事[かじ].","“dunia” adalah makna 世界[せかい], bukan 家事[かじ]."]),
q("Pilih kata yang tepat untuk makna “pekerjaan rumah tangga” dalam kalimat berikut.","週末[しゅうまつ]は（　）をします。",["就職[しゅうしょく]","家事[かじ]","留学[りゅうがく]","世界[せかい]"],1,["就職[しゅうしょく] bermakna “mendapat pekerjaan”, bukan “pekerjaan rumah tangga” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 家事[かじ] untuk menyampaikan “pekerjaan rumah tangga” dalam konteks contoh: Saya mengerjakan pekerjaan rumah tangga saat akhir pekan.","留学[りゅうがく] bermakna “studi di luar negeri”, bukan “pekerjaan rumah tangga” yang diminta. Perhatikan konteks kalimat.","世界[せかい] bermakna “dunia”, bukan “pekerjaan rumah tangga” yang diminta. Perhatikan konteks kalimat."])),
  w("V621","dia laki-laki; pacar laki-laki","Sebutan “dia laki-laki; pacar laki-laki” untuk orang. Pilih bentuk sapaan hormat bila menyebut atau menyapa anggota keluarga orang lain; pelajari bersama konteks.","彼[かれ]は大学生[だいがくせい]です。","Dia laki-laki seorang mahasiswa.",q("Apa makna kata atau ungkapan berikut?","彼[かれ]",[
  "dia perempuan; pacar perempuan",
  "dia laki-laki; pacar laki-laki",
  "kami; kita",
  "orang yang sudah bekerja"
],1,[
  "“dia perempuan; pacar perempuan” adalah makna 彼女[かのじょ], bukan 彼[かれ].",
  "Tepat. 彼[かれ] pada konteks ini berarti “dia laki-laki; pacar laki-laki”.",
  "“kami; kita” adalah makna 私[わたし]たち, bukan 彼[かれ].",
  "“orang yang sudah bekerja” adalah makna 社会人[しゃかいじん], bukan 彼[かれ]."
]),q("Pilih kata yang tepat untuk makna “dia laki-laki; pacar laki-laki” dalam kalimat berikut.","（　）は大学生[だいがくせい]です。",[
  "彼女[かのじょ]",
  "私[わたし]たち",
  "彼[かれ]",
  "社会人[しゃかいじん]"
],2,[
  "彼女[かのじょ] bermakna “dia perempuan; pacar perempuan”, bukan “dia laki-laki; pacar laki-laki” yang diminta. Perhatikan konteks kalimat.",
  "私[わたし]たち bermakna “kami; kita”, bukan “dia laki-laki; pacar laki-laki” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 彼[かれ] untuk menyampaikan “dia laki-laki; pacar laki-laki” dalam konteks contoh: Dia laki-laki seorang mahasiswa.",
  "社会人[しゃかいじん] bermakna “orang yang sudah bekerja”, bukan “dia laki-laki; pacar laki-laki” yang diminta. Perhatikan konteks kalimat."
])),
  w("V622","dia perempuan; pacar perempuan","Sebutan “dia perempuan; pacar perempuan” untuk orang. Pilih bentuk sapaan hormat bila menyebut atau menyapa anggota keluarga orang lain; pelajari bersama konteks.","彼女[かのじょ]は日本語[にほんご]を勉強[べんきょう]しています。","Dia perempuan sedang belajar bahasa Jepang.",q("Apa makna kata atau ungkapan berikut?","彼女[かのじょ]",[
  "dia laki-laki; pacar laki-laki",
  "kami; kita",
  "dia perempuan; pacar perempuan",
  "semuanya"
],2,[
  "“dia laki-laki; pacar laki-laki” adalah makna 彼[かれ], bukan 彼女[かのじょ].",
  "“kami; kita” adalah makna 私[わたし]たち, bukan 彼女[かのじょ].",
  "Tepat. 彼女[かのじょ] pada konteks ini berarti “dia perempuan; pacar perempuan”.",
  "“semuanya” adalah makna みんな, bukan 彼女[かのじょ]."
]),q("Pilih kata yang tepat untuk makna “dia perempuan; pacar perempuan” dalam kalimat berikut.","（　）は日本語[にほんご]を勉強[べんきょう]しています。",[
  "彼[かれ]",
  "私[わたし]たち",
  "みんな",
  "彼女[かのじょ]"
],3,[
  "彼[かれ] bermakna “dia laki-laki; pacar laki-laki”, bukan “dia perempuan; pacar perempuan” yang diminta. Perhatikan konteks kalimat.",
  "私[わたし]たち bermakna “kami; kita”, bukan “dia perempuan; pacar perempuan” yang diminta. Perhatikan konteks kalimat.",
  "みんな bermakna “semuanya”, bukan “dia perempuan; pacar perempuan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 彼女[かのじょ] untuk menyampaikan “dia perempuan; pacar perempuan” dalam konteks contoh: Dia perempuan sedang belajar bahasa Jepang."
])),
  w("V623","kami; kita","Sebutan “kami; kita” untuk orang. Pilih bentuk sapaan hormat bila menyebut atau menyapa anggota keluarga orang lain; pelajari bersama konteks.","私[わたし]たちは友達[ともだち]です。","Kami berteman.",q("Apa makna kata atau ungkapan berikut?","私[わたし]たち",[
  "dia perempuan; pacar perempuan",
  "semuanya",
  "dia laki-laki; pacar laki-laki",
  "kami; kita"
],3,[
  "“dia perempuan; pacar perempuan” adalah makna 彼女[かのじょ], bukan 私[わたし]たち.",
  "“semuanya” adalah makna みんな, bukan 私[わたし]たち.",
  "“dia laki-laki; pacar laki-laki” adalah makna 彼[かれ], bukan 私[わたし]たち.",
  "Tepat. 私[わたし]たち pada konteks ini berarti “kami; kita”."
]),q("Pilih kata yang tepat untuk makna “kami; kita” dalam kalimat berikut.","（　）は友達[ともだち]です。",[
  "私[わたし]たち",
  "彼女[かのじょ]",
  "みんな",
  "彼[かれ]"
],0,[
  "Tepat. Gunakan 私[わたし]たち untuk menyampaikan “kami; kita” dalam konteks contoh: Kami berteman.",
  "彼女[かのじょ] bermakna “dia perempuan; pacar perempuan”, bukan “kami; kita” yang diminta. Perhatikan konteks kalimat.",
  "みんな bermakna “semuanya”, bukan “kami; kita” yang diminta. Perhatikan konteks kalimat.",
  "彼[かれ] bermakna “dia laki-laki; pacar laki-laki”, bukan “kami; kita” yang diminta. Perhatikan konteks kalimat."
])),
  w("V624","semuanya","Sebutan “semuanya” untuk orang. Pilih bentuk sapaan hormat bila menyebut atau menyapa anggota keluarga orang lain; pelajari bersama konteks.","みんなで勉強[べんきょう]します。","Kami semua belajar bersama.",q("Apa makna kata atau ungkapan berikut?","みんな",[
  "semuanya",
  "kami; kita",
  "dia perempuan; pacar perempuan",
  "dia laki-laki; pacar laki-laki"
],0,[
  "Tepat. みんな pada konteks ini berarti “semuanya”.",
  "“kami; kita” adalah makna 私[わたし]たち, bukan みんな.",
  "“dia perempuan; pacar perempuan” adalah makna 彼女[かのじょ], bukan みんな.",
  "“dia laki-laki; pacar laki-laki” adalah makna 彼[かれ], bukan みんな."
]),q("Pilih kata yang tepat untuk makna “semuanya” dalam kalimat berikut.","（　）で勉強[べんきょう]します。",[
  "私[わたし]たち",
  "みんな",
  "彼女[かのじょ]",
  "彼[かれ]"
],1,[
  "私[わたし]たち bermakna “kami; kita”, bukan “semuanya” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan みんな untuk menyampaikan “semuanya” dalam konteks contoh: Kami semua belajar bersama.",
  "彼女[かのじょ] bermakna “dia perempuan; pacar perempuan”, bukan “semuanya” yang diminta. Perhatikan konteks kalimat.",
  "彼[かれ] bermakna “dia laki-laki; pacar laki-laki”, bukan “semuanya” yang diminta. Perhatikan konteks kalimat."
])),
  w("V625","dunia","Kata “dunia” digunakan dalam tema harapan serta rencana masa depan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","世界[せかい]を旅行[りょこう]したいです。","Saya ingin berkeliling dunia.",q("Apa makna kata atau ungkapan berikut?","世界[せかい]",[
  "ingin (benda)",
  "dunia",
  "ingin melakukan",
  "ingin menjadi"
],1,[
  "“ingin (benda)” adalah makna 欲[ほ]しい, bukan 世界[せかい].",
  "Tepat. 世界[せかい] pada konteks ini berarti “dunia”.",
  "“ingin melakukan” adalah makna やりたい, bukan 世界[せかい].",
  "“ingin menjadi” adalah makna なりたい, bukan 世界[せかい]."
]),q("Pilih kata yang tepat untuk makna “dunia” dalam kalimat berikut.","（　）を旅行[りょこう]したいです。",[
  "欲[ほ]しい",
  "やりたい",
  "世界[せかい]",
  "なりたい"
],2,[
  "欲[ほ]しい bermakna “ingin (benda)”, bukan “dunia” yang diminta. Perhatikan konteks kalimat.",
  "やりたい bermakna “ingin melakukan”, bukan “dunia” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 世界[せかい] untuk menyampaikan “dunia” dalam konteks contoh: Saya ingin berkeliling dunia.",
  "なりたい bermakna “ingin menjadi”, bukan “dunia” yang diminta. Perhatikan konteks kalimat."
])),
  w("V626","ingin (benda)","Kata “ingin (benda)” digunakan dalam tema harapan serta rencana masa depan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","新[あたら]しい本[ほん]が欲[ほ]しいです。","Saya ingin buku baru.",q("Apa makna kata atau ungkapan berikut?","欲[ほ]しい",[
  "dunia",
  "ingin melakukan",
  "ingin (benda)",
  "ingin menjadi"
],2,[
  "“dunia” adalah makna 世界[せかい], bukan 欲[ほ]しい.",
  "“ingin melakukan” adalah makna やりたい, bukan 欲[ほ]しい.",
  "Tepat. 欲[ほ]しい pada konteks ini berarti “ingin (benda)”.",
  "“ingin menjadi” adalah makna なりたい, bukan 欲[ほ]しい."
]),q("Pilih kata yang tepat untuk makna “ingin (benda)” dalam kalimat berikut.","新[あたら]しい本[ほん]が（　）です。",[
  "世界[せかい]",
  "やりたい",
  "なりたい",
  "欲[ほ]しい"
],3,[
  "世界[せかい] bermakna “dunia”, bukan “ingin (benda)” yang diminta. Perhatikan konteks kalimat.",
  "やりたい bermakna “ingin melakukan”, bukan “ingin (benda)” yang diminta. Perhatikan konteks kalimat.",
  "なりたい bermakna “ingin menjadi”, bukan “ingin (benda)” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 欲[ほ]しい untuk menyampaikan “ingin (benda)” dalam konteks contoh: Saya ingin buku baru."
])),
  w("V627","ingin melakukan","Bentuk 〜たい mengungkapkan keinginan pembicara. やりたい adalah ingin melakukan sesuatu; なりたい adalah ingin menjadi suatu status atau profesi.","週末[しゅうまつ]にやりたいことがあります。","Ada sesuatu yang ingin saya lakukan saat akhir pekan.",q("Apa makna kata atau ungkapan berikut?","やりたい",[
  "ingin (benda)",
  "ingin menjadi",
  "dunia",
  "ingin melakukan"
],3,[
  "“ingin (benda)” adalah makna 欲[ほ]しい, bukan やりたい.",
  "“ingin menjadi” adalah makna なりたい, bukan やりたい.",
  "“dunia” adalah makna 世界[せかい], bukan やりたい.",
  "Tepat. やりたい pada konteks ini berarti “ingin melakukan”."
]),q("Pilih kata yang tepat untuk makna “ingin melakukan” dalam kalimat berikut.","週末[しゅうまつ]に（　）ことがあります。",[
  "やりたい",
  "欲[ほ]しい",
  "なりたい",
  "世界[せかい]"
],0,[
  "Tepat. Gunakan やりたい untuk menyampaikan “ingin melakukan” dalam konteks contoh: Ada sesuatu yang ingin saya lakukan saat akhir pekan.",
  "欲[ほ]しい bermakna “ingin (benda)”, bukan “ingin melakukan” yang diminta. Perhatikan konteks kalimat.",
  "なりたい bermakna “ingin menjadi”, bukan “ingin melakukan” yang diminta. Perhatikan konteks kalimat.",
  "世界[せかい] bermakna “dunia”, bukan “ingin melakukan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V628","ingin menjadi","Bentuk 〜たい mengungkapkan keinginan pembicara. やりたい adalah ingin melakukan sesuatu; なりたい adalah ingin menjadi suatu status atau profesi.","将来[しょうらい]、教師[きょうし]になりたいです。","Saya ingin menjadi guru kelak.",q("Apa makna kata atau ungkapan berikut?","なりたい",[
  "ingin menjadi",
  "ingin melakukan",
  "ingin (benda)",
  "dunia"
],0,[
  "Tepat. なりたい pada konteks ini berarti “ingin menjadi”.",
  "“ingin melakukan” adalah makna やりたい, bukan なりたい.",
  "“ingin (benda)” adalah makna 欲[ほ]しい, bukan なりたい.",
  "“dunia” adalah makna 世界[せかい], bukan なりたい."
]),q("Pilih kata yang tepat untuk makna “ingin menjadi” dalam kalimat berikut.","将来[しょうらい]、教師[きょうし]に（　）です。",[
  "やりたい",
  "なりたい",
  "欲[ほ]しい",
  "世界[せかい]"
],1,[
  "やりたい bermakna “ingin melakukan”, bukan “ingin menjadi” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan なりたい untuk menyampaikan “ingin menjadi” dalam konteks contoh: Saya ingin menjadi guru kelak.",
  "欲[ほ]しい bermakna “ingin (benda)”, bukan “ingin menjadi” yang diminta. Perhatikan konteks kalimat.",
  "世界[せかい] bermakna “dunia”, bukan “ingin menjadi” yang diminta. Perhatikan konteks kalimat."
])),
  w("V629","berusaha sebaik mungkin","頑張[がんば]る adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","試験[しけん]のために頑張[がんば]ります。","Saya berusaha keras demi ujian.",q("Apa makna kata atau ungkapan berikut?","頑張[がんば]る",[
  "melanjutkan",
  "berusaha sebaik mungkin",
  "memilih",
  "memutuskan"
],1,[
  "“melanjutkan” adalah makna 続[つづ]ける, bukan 頑張[がんば]る.",
  "Tepat. 頑張[がんば]る pada konteks ini berarti “berusaha sebaik mungkin”.",
  "“memilih” adalah makna 選[えら]ぶ, bukan 頑張[がんば]る.",
  "“memutuskan” adalah makna 決[き]める, bukan 頑張[がんば]る."
]),q("Pilih kata yang tepat untuk makna “berusaha sebaik mungkin” dalam kalimat berikut.","試験[しけん]のために（　）。",[
  "続[つづ]けます",
  "選[えら]びます",
  "頑張[がんば]ります",
  "決[き]めます"
],2,[
  "続[つづ]けます bermakna “melanjutkan”, bukan “berusaha sebaik mungkin” yang diminta. Perhatikan konteks kalimat.",
  "選[えら]びます bermakna “memilih”, bukan “berusaha sebaik mungkin” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 頑張[がんば]ります untuk menyampaikan “berusaha sebaik mungkin” dalam konteks contoh: Saya berusaha keras demi ujian.",
  "決[き]めます bermakna “memutuskan”, bukan “berusaha sebaik mungkin” yang diminta. Perhatikan konteks kalimat."
])),
  w("V630","melanjutkan","続[つづ]ける adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","日本語[にほんご]の勉強[べんきょう]を続[つづ]けます。","Saya melanjutkan belajar bahasa Jepang.",q("Apa makna kata atau ungkapan berikut?","続[つづ]ける",[
  "berusaha sebaik mungkin",
  "memilih",
  "melanjutkan",
  "memutuskan"
],2,[
  "“berusaha sebaik mungkin” adalah makna 頑張[がんば]る, bukan 続[つづ]ける.",
  "“memilih” adalah makna 選[えら]ぶ, bukan 続[つづ]ける.",
  "Tepat. 続[つづ]ける pada konteks ini berarti “melanjutkan”.",
  "“memutuskan” adalah makna 決[き]める, bukan 続[つづ]ける."
]),q("Pilih kata yang tepat untuk makna “melanjutkan” dalam kalimat berikut.","日本語[にほんご]の勉強[べんきょう]を（　）。",[
  "頑張[がんば]ります",
  "選[えら]びます",
  "決[き]めます",
  "続[つづ]けます"
],3,[
  "頑張[がんば]ります bermakna “berusaha sebaik mungkin”, bukan “melanjutkan” yang diminta. Perhatikan konteks kalimat.",
  "選[えら]びます bermakna “memilih”, bukan “melanjutkan” yang diminta. Perhatikan konteks kalimat.",
  "決[き]めます bermakna “memutuskan”, bukan “melanjutkan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 続[つづ]けます untuk menyampaikan “melanjutkan” dalam konteks contoh: Saya melanjutkan belajar bahasa Jepang."
])),
  w("V631","memilih","選[えら]ぶ adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","新[あたら]しい本[ほん]を選[えら]びます。","Saya memilih buku baru.",q("Apa makna kata atau ungkapan berikut?","選[えら]ぶ",[
  "melanjutkan",
  "memutuskan",
  "berusaha sebaik mungkin",
  "memilih"
],3,[
  "“melanjutkan” adalah makna 続[つづ]ける, bukan 選[えら]ぶ.",
  "“memutuskan” adalah makna 決[き]める, bukan 選[えら]ぶ.",
  "“berusaha sebaik mungkin” adalah makna 頑張[がんば]る, bukan 選[えら]ぶ.",
  "Tepat. 選[えら]ぶ pada konteks ini berarti “memilih”."
]),q("Pilih kata yang tepat untuk makna “memilih” dalam kalimat berikut.","新[あたら]しい本[ほん]を（　）。",[
  "選[えら]びます",
  "続[つづ]けます",
  "決[き]めます",
  "頑張[がんば]ります"
],0,[
  "Tepat. Gunakan 選[えら]びます untuk menyampaikan “memilih” dalam konteks contoh: Saya memilih buku baru.",
  "続[つづ]けます bermakna “melanjutkan”, bukan “memilih” yang diminta. Perhatikan konteks kalimat.",
  "決[き]めます bermakna “memutuskan”, bukan “memilih” yang diminta. Perhatikan konteks kalimat.",
  "頑張[がんば]ります bermakna “berusaha sebaik mungkin”, bukan “memilih” yang diminta. Perhatikan konteks kalimat."
])),
  w("V632","memutuskan","決[き]める adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","旅行[りょこう]の日[ひ]を決[き]めます。","Saya memutuskan tanggal perjalanan.",q("Apa makna kata atau ungkapan berikut?","決[き]める",[
  "memutuskan",
  "memilih",
  "mempertimbangkan",
  "melanjutkan"
],0,[
  "Tepat. 決[き]める pada konteks ini berarti “memutuskan”.",
  "“memilih” adalah makna 選[えら]ぶ, bukan 決[き]める.",
  "“mempertimbangkan” adalah makna 考[かんが]える, bukan 決[き]める.",
  "“melanjutkan” adalah makna 続[つづ]ける, bukan 決[き]める."
]),q("Pilih kata yang tepat untuk makna “memutuskan” dalam kalimat berikut.","旅行[りょこう]の日[ひ]を（　）。",[
  "選[えら]びます",
  "決[き]めます",
  "考[かんが]えます",
  "続[つづ]けます"
],1,[
  "選[えら]びます bermakna “memilih”, bukan “memutuskan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 決[き]めます untuk menyampaikan “memutuskan” dalam konteks contoh: Saya memutuskan tanggal perjalanan.",
  "考[かんが]えます bermakna “mempertimbangkan”, bukan “memutuskan” yang diminta. Perhatikan konteks kalimat.",
  "続[つづ]けます bermakna “melanjutkan”, bukan “memutuskan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V633","mempertimbangkan","考[かんが]える adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","将来[しょうらい]について考[かんが]えます。","Saya memikirkan masa depan.",
q("Apa makna kata atau ungkapan berikut?","考[かんが]える",["memutuskan","mempertimbangkan","melanjutkan","memilih"],1,["“memutuskan” adalah makna 決[き]める, bukan 考[かんが]える.","Tepat. 考[かんが]える pada konteks ini berarti “mempertimbangkan”.","“melanjutkan” adalah makna 続[つづ]ける, bukan 考[かんが]える.","“memilih” adalah makna 選[えら]ぶ, bukan 考[かんが]える."]),
q("Pilih kata yang tepat untuk makna “mempertimbangkan” dalam kalimat berikut.","将来[しょうらい]について（　）。",["決[き]めます","続[つづ]けます","考[かんが]えます","選[えら]びます"],2,["決[き]めます bermakna “memutuskan”, bukan “mempertimbangkan” yang diminta. Perhatikan konteks kalimat.","続[つづ]けます bermakna “melanjutkan”, bukan “mempertimbangkan” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 考[かんが]えます untuk menyampaikan “mempertimbangkan” dalam konteks contoh: Saya memikirkan masa depan.","選[えら]びます bermakna “memilih”, bukan “mempertimbangkan” yang diminta. Perhatikan konteks kalimat."])),
  w("V634","berpikir; merasa","思[おも]う adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","そう思[おも]います。","Saya berpikir demikian.",
q("Apa makna kata atau ungkapan berikut?","思[おも]う",["melanjutkan","berharap","berpikir; merasa","memutuskan"],2,["“melanjutkan” adalah makna 続[つづ]ける, bukan 思[おも]う.","“berharap” adalah makna 願[ねが]う, bukan 思[おも]う.","Tepat. 思[おも]う pada konteks ini berarti “berpikir; merasa”.","“memutuskan” adalah makna 決[き]める, bukan 思[おも]う."]),
q("Pilih kata yang tepat untuk makna “berpikir; merasa” dalam kalimat berikut.","そう（　）。",["続[つづ]けます","願[ねが]います","決[き]めます","思[おも]います"],3,["続[つづ]けます bermakna “melanjutkan”, bukan “berpikir; merasa” yang diminta. Perhatikan konteks kalimat.","願[ねが]います bermakna “berharap”, bukan “berpikir; merasa” yang diminta. Perhatikan konteks kalimat.","決[き]めます bermakna “memutuskan”, bukan “berpikir; merasa” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 思[おも]います untuk menyampaikan “berpikir; merasa” dalam konteks contoh: Saya berpikir demikian."])),
  w("V635","berharap","願[ねが]う adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","家族[かぞく]の幸[しあわ]せを願[ねが]います。","Saya mengharapkan kebahagiaan keluarga.",q("Apa makna kata atau ungkapan berikut?","願[ねが]う",[
  "berpikir; merasa",
  "bisa",
  "mempertimbangkan",
  "berharap"
],3,[
  "“berpikir; merasa” adalah makna 思[おも]う, bukan 願[ねが]う.",
  "“bisa” adalah makna できる, bukan 願[ねが]う.",
  "“mempertimbangkan” adalah makna 考[かんが]える, bukan 願[ねが]う.",
  "Tepat. 願[ねが]う pada konteks ini berarti “berharap”."
]),q("Pilih kata yang tepat untuk makna “berharap” dalam kalimat berikut.","家族[かぞく]の幸[しあわ]せを（　）。",[
  "願[ねが]います",
  "思[おも]います",
  "できます",
  "考[かんが]えます"
],0,[
  "Tepat. Gunakan 願[ねが]います untuk menyampaikan “berharap” dalam konteks contoh: Saya mengharapkan kebahagiaan keluarga.",
  "思[おも]います bermakna “berpikir; merasa”, bukan “berharap” yang diminta. Perhatikan konteks kalimat.",
  "できます bermakna “bisa”, bukan “berharap” yang diminta. Perhatikan konteks kalimat.",
  "考[かんが]えます bermakna “mempertimbangkan”, bukan “berharap” yang diminta. Perhatikan konteks kalimat."
])),
  w("V636","bisa","できる adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","日本語[にほんご]が少[すこ]しできます。","Saya bisa sedikit bahasa Jepang.",q("Apa makna kata atau ungkapan berikut?","できる",[
  "bisa",
  "berharap",
  "berpikir; merasa",
  "mempertimbangkan"
],0,[
  "Tepat. できる pada konteks ini berarti “bisa”.",
  "“berharap” adalah makna 願[ねが]う, bukan できる.",
  "“berpikir; merasa” adalah makna 思[おも]う, bukan できる.",
  "“mempertimbangkan” adalah makna 考[かんが]える, bukan できる."
]),q("Pilih kata yang tepat untuk makna “bisa” dalam kalimat berikut.","日本語[にほんご]が少[すこ]し（　）。",[
  "願[ねが]います",
  "できます",
  "思[おも]います",
  "考[かんが]えます"
],1,[
  "願[ねが]います bermakna “berharap”, bukan “bisa” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan できます untuk menyampaikan “bisa” dalam konteks contoh: Saya bisa sedikit bahasa Jepang.",
  "思[おも]います bermakna “berpikir; merasa”, bukan “bisa” yang diminta. Perhatikan konteks kalimat.",
  "考[かんが]えます bermakna “mempertimbangkan”, bukan “bisa” yang diminta. Perhatikan konteks kalimat."
])),
  w("V637","mengapa","Dalam konteks harapan serta rencana masa depan, どうして memberi keterangan “mengapa”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","どうして日本語[にほんご]を勉強[べんきょう]しますか。","Mengapa kamu belajar bahasa Jepang?",
q("Apa makna kata atau ungkapan berikut?","どうして",["pertama-tama","mengapa","pasti","suatu hari"],1,["“pertama-tama” adalah makna まず, bukan どうして.","Tepat. どうして pada konteks ini berarti “mengapa”.","“pasti” adalah makna きっと, bukan どうして.","“suatu hari” adalah makna いつか, bukan どうして."]),
q("Pilih kata yang tepat untuk makna “mengapa” dalam kalimat berikut.","（　）日本語[にほんご]を勉強[べんきょう]しますか。",["まず","きっと","どうして","いつか"],2,["まず bermakna “pertama-tama”, bukan “mengapa” yang diminta. Perhatikan konteks kalimat.","きっと bermakna “pasti”, bukan “mengapa” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan どうして untuk menyampaikan “mengapa” dalam konteks contoh: Mengapa kamu belajar bahasa Jepang?","いつか bermakna “suatu hari”, bukan “mengapa” yang diminta. Perhatikan konteks kalimat."])),
  w("V638","mengapa (lebih formal)","Dalam konteks harapan serta rencana masa depan, なぜ memberi keterangan “mengapa (lebih formal)”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","なぜ遅[おく]れましたか。","Mengapa kamu terlambat?",
q("Apa makna kata atau ungkapan berikut?","なぜ",["pertama-tama","pasti","mengapa (lebih formal)","suatu hari"],2,["“pertama-tama” adalah makna まず, bukan なぜ.","“pasti” adalah makna きっと, bukan なぜ.","Tepat. なぜ pada konteks ini berarti “mengapa (lebih formal)”.","“suatu hari” adalah makna いつか, bukan なぜ."]),
q("Pilih kata yang tepat untuk makna “mengapa (lebih formal)” dalam kalimat berikut.","（　）遅[おく]れましたか。",["まず","きっと","いつか","なぜ"],3,["まず bermakna “pertama-tama”, bukan “mengapa (lebih formal)” yang diminta. Perhatikan konteks kalimat.","きっと bermakna “pasti”, bukan “mengapa (lebih formal)” yang diminta. Perhatikan konteks kalimat.","いつか bermakna “suatu hari”, bukan “mengapa (lebih formal)” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan なぜ untuk menyampaikan “mengapa (lebih formal)” dalam konteks contoh: Mengapa kamu terlambat?"])),
  w("V639","pasti","Dalam konteks harapan serta rencana masa depan, きっと memberi keterangan “pasti”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","きっと合格[ごうかく]します。","Saya pasti lulus.",q("Apa makna kata atau ungkapan berikut?","きっと",[
  "mengapa (lebih formal)",
  "suatu hari",
  "mengapa",
  "pasti"
],3,[
  "“mengapa (lebih formal)” adalah makna なぜ, bukan きっと.",
  "“suatu hari” adalah makna いつか, bukan きっと.",
  "“mengapa” adalah makna どうして, bukan きっと.",
  "Tepat. きっと pada konteks ini berarti “pasti”."
]),q("Pilih kata yang tepat untuk makna “pasti” dalam kalimat berikut.","（　）合格[ごうかく]します。",[
  "きっと",
  "なぜ",
  "いつか",
  "どうして"
],0,[
  "Tepat. Gunakan きっと untuk menyampaikan “pasti” dalam konteks contoh: Saya pasti lulus.",
  "なぜ bermakna “mengapa (lebih formal)”, bukan “pasti” yang diminta. Perhatikan konteks kalimat.",
  "いつか bermakna “suatu hari”, bukan “pasti” yang diminta. Perhatikan konteks kalimat.",
  "どうして bermakna “mengapa”, bukan “pasti” yang diminta. Perhatikan konteks kalimat."
])),
  w("V640","suatu hari","Dalam konteks harapan serta rencana masa depan, いつか memberi keterangan “suatu hari”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","いつか日本[にほん]で働[はたら]きたいです。","Suatu hari saya ingin bekerja di Jepang.",q("Apa makna kata atau ungkapan berikut?","いつか",[
  "suatu hari",
  "pasti",
  "mengapa (lebih formal)",
  "mengapa"
],0,[
  "Tepat. いつか pada konteks ini berarti “suatu hari”.",
  "“pasti” adalah makna きっと, bukan いつか.",
  "“mengapa (lebih formal)” adalah makna なぜ, bukan いつか.",
  "“mengapa” adalah makna どうして, bukan いつか."
]),q("Pilih kata yang tepat untuk makna “suatu hari” dalam kalimat berikut.","（　）日本[にほん]で働[はたら]きたいです。",[
  "きっと",
  "いつか",
  "なぜ",
  "どうして"
],1,[
  "きっと bermakna “pasti”, bukan “suatu hari” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan いつか untuk menyampaikan “suatu hari” dalam konteks contoh: Suatu hari saya ingin bekerja di Jepang.",
  "なぜ bermakna “mengapa (lebih formal)”, bukan “suatu hari” yang diminta. Perhatikan konteks kalimat.",
  "どうして bermakna “mengapa”, bukan “suatu hari” yang diminta. Perhatikan konteks kalimat."
])),
],kanji:[
  k("K076","negara","Kanji 国 bermakna dasar “negara”. Bacaan on yang dicatat dalam inventaris: コク; kun: くに. Dalam 中国語 digunakan bacaan ちゅうごくご; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "中国語",
    "reading": "ちゅうごくご",
    "ja": "中国語[ちゅうごくご]を勉強[べんきょう]します。",
    "translation": "Saya belajar bahasa Mandarin."
  },
  {
    "word": "外国",
    "reading": "がいこく",
    "ja": "外国[がいこく]に行[い]きたいです。",
    "translation": "Saya ingin pergi ke negara asing."
  }
],q("Apa makna dasar kanji ini?","国",[
  "negara",
  "bahasa; kata",
  "saya; pribadi",
  "apa"
],0,[
  "Tepat, makna dasar 国 adalah “negara”. Makna kata utuh tetap mengikuti konteks.",
  "“bahasa; kata” lebih sesuai untuk kanji 語, bukan 国.",
  "“saya; pribadi” lebih sesuai untuk kanji 私, bukan 国.",
  "“apa” lebih sesuai untuk kanji 何, bukan 国."
]),q("Pilih bacaan kata berikut.","中国語",[
  "にほんご",
  "ちゅうごくご",
  "わたしたち",
  "なん"
],1,[
  "Bacaan にほんご dipakai untuk 日本語 pada materi unit ini, bukan untuk 中国語.",
  "Tepat. Kata 中国語 dibaca ちゅうごくご. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan わたしたち dipakai untuk 私たち pada materi unit ini, bukan untuk 中国語.",
  "Bacaan なん dipakai untuk 何 pada materi unit ini, bukan untuk 中国語."
])),
  k("K077","bahasa; kata","Kanji 語 bermakna dasar “bahasa; kata”. Bacaan on yang dicatat dalam inventaris: ゴ; kun: かたる. Dalam 日本語 digunakan bacaan にほんご; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "日本語",
    "reading": "にほんご",
    "ja": "日本語[にほんご]を勉強[べんきょう]しています。",
    "translation": "Saya sedang belajar bahasa Jepang."
  },
  {
    "word": "英語",
    "reading": "えいご",
    "ja": "英語[えいご]を話[はな]します。",
    "translation": "Saya berbicara bahasa Inggris."
  }
],q("Apa makna dasar kanji ini?","語",[
  "negara",
  "bahasa; kata",
  "saya; pribadi",
  "apa"
],1,[
  "“negara” lebih sesuai untuk kanji 国, bukan 語.",
  "Tepat, makna dasar 語 adalah “bahasa; kata”. Makna kata utuh tetap mengikuti konteks.",
  "“saya; pribadi” lebih sesuai untuk kanji 私, bukan 語.",
  "“apa” lebih sesuai untuk kanji 何, bukan 語."
]),q("Pilih bacaan kata berikut.","日本語",[
  "ちゅうごくご",
  "わたしたち",
  "にほんご",
  "なん"
],2,[
  "Bacaan ちゅうごくご dipakai untuk 中国語 pada materi unit ini, bukan untuk 日本語.",
  "Bacaan わたしたち dipakai untuk 私たち pada materi unit ini, bukan untuk 日本語.",
  "Tepat. Kata 日本語 dibaca にほんご. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan なん dipakai untuk 何 pada materi unit ini, bukan untuk 日本語."
])),
  k("K078","saya; pribadi","Kanji 私 bermakna dasar “saya; pribadi”. Bacaan on yang dicatat dalam inventaris: シ; kun: わたし. Dalam 私たち digunakan bacaan わたしたち; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[{"word":"私たち","reading":"わたしたち","ja":"私[わたし]たちは友達[ともだち]です。","translation":"Kami berteman."},{"word":"私","reading":"わたし","ja":"これは私[わたし]の本[ほん]です。","translation":"Ini buku saya."}],
q("Apa makna dasar kanji ini?","私",["negara","bahasa; kata","saya; pribadi","apa"],2,["“negara” lebih sesuai untuk kanji 国, bukan 私.","“bahasa; kata” lebih sesuai untuk kanji 語, bukan 私.","Tepat, makna dasar 私 adalah “saya; pribadi”. Makna kata utuh tetap mengikuti konteks.","“apa” lebih sesuai untuk kanji 何, bukan 私."]),
q("Pilih bacaan kata berikut.","私たち",["ちゅうごくご","にほんご","なん","わたしたち"],3,["Bacaan ちゅうごくご dipakai untuk 中国語 pada materi unit ini, bukan untuk 私たち.","Bacaan にほんご dipakai untuk 日本語 pada materi unit ini, bukan untuk 私たち.","Bacaan なん dipakai untuk 何 pada materi unit ini, bukan untuk 私たち.","Tepat. Kata 私たち dibaca わたしたち. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu."])),
  k("K079","apa","Kanji 何 bermakna dasar “apa”. Bacaan on yang dicatat dalam inventaris: カ; kun: なに・なん. Sebelum です dalam これは何[なん]ですか, baca 何 sebagai なん. Dalam 何人[なんにん] untuk menanyakan jumlah orang, baca kata utuh sebagai なんにん.",[{"word":"何","reading":"なん","ja":"これは何[なん]ですか。","translation":"Apa ini?"},{"word":"何人","reading":"なんにん","ja":"教室[きょうしつ]に何人[なんにん]いますか。","translation":"Ada berapa orang di ruang kelas?"}],
q("Apa makna dasar kanji ini?","何",["negara","bahasa; kata","saya; pribadi","apa"],3,["“negara” lebih sesuai untuk kanji 国, bukan 何.","“bahasa; kata” lebih sesuai untuk kanji 語, bukan 何.","“saya; pribadi” lebih sesuai untuk kanji 私, bukan 何.","Tepat, makna dasar 何 adalah “apa”. Makna kata utuh tetap mengikuti konteks."]),
q("Pilih bacaan kata berikut.","何",["なん","ちゅうごくご","にほんご","わたしたち"],0,["Tepat. Kata 何 dibaca なん. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.","Bacaan ちゅうごくご dipakai untuk 中国語 pada materi unit ini, bukan untuk 何.","Bacaan にほんご dipakai untuk 日本語 pada materi unit ini, bukan untuk 何.","Bacaan わたしたち dipakai untuk 私たち pada materi unit ini, bukan untuk 何."])),
  k("K080","hidup; lahir","Kanji 生 bermakna dasar “hidup; lahir”. Bacaan on yang dicatat dalam inventaris: セイ; kun: いきる・うまれる. Dalam 生活 digunakan bacaan せいかつ; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "生活",
    "reading": "せいかつ",
    "ja": "生活[せいかつ]について話[はな]します。",
    "translation": "Saya membicarakan kehidupan."
  },
  {
    "word": "大学生",
    "reading": "だいがくせい",
    "ja": "兄[あに]は大学生[だいがくせい]です。",
    "translation": "Kakak laki-laki saya mahasiswa."
  }
],q("Apa makna dasar kanji ini?","生",[
  "hidup; lahir",
  "negara",
  "bahasa; kata",
  "saya; pribadi"
],0,[
  "Tepat, makna dasar 生 adalah “hidup; lahir”. Makna kata utuh tetap mengikuti konteks.",
  "“negara” lebih sesuai untuk kanji 国, bukan 生.",
  "“bahasa; kata” lebih sesuai untuk kanji 語, bukan 生.",
  "“saya; pribadi” lebih sesuai untuk kanji 私, bukan 生."
]),q("Pilih bacaan kata berikut.","生活",[
  "ちゅうごくご",
  "せいかつ",
  "にほんご",
  "わたしたち"
],1,[
  "Bacaan ちゅうごくご dipakai untuk 中国語 pada materi unit ini, bukan untuk 生活.",
  "Tepat. Kata 生活 dibaca せいかつ. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan にほんご dipakai untuk 日本語 pada materi unit ini, bukan untuk 生活.",
  "Bacaan わたしたち dipakai untuk 私たち pada materi unit ini, bukan untuk 生活."
])),
]};
