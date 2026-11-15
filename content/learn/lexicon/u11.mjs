// Obo • JLPT N5 • Unit 11. Structured as the supplied u01.mjs.
// Source IDs and readings: JLPT N5 Canonical Content Inventory v1.0.
// Indonesian explanations and exercises are newly authored; QA checks are structural.
const q=(prompt,stem,options,answer,feedback)=>({prompt,stem,options,answer,feedback});
const w=(id,meaning,usage,ja,translation,...questions)=>({id,meaning,usage,examples:[{ja,translation}],questions});
const k=(id,meaning,usage,examples,...questions)=>({id,meaning,usage,examples,questions});
export default {readyUnits:["U11"],vocabulary:[
  w("V401","perjalanan","Kata “perjalanan” digunakan dalam tema perjalanan dan persiapan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","旅[たび]について話[はな]します。","Saya membicarakan perjalanan.",q("Apa makna kata atau ungkapan berikut?","旅[たび]",[
  "reservasi",
  "perjalanan",
  "tiket",
  "paspor"
],1,[
  "“reservasi” adalah makna 予約[よやく], bukan 旅[たび].",
  "Tepat. 旅[たび] pada konteks ini berarti “perjalanan”.",
  "“tiket” adalah makna 切符[きっぷ], bukan 旅[たび].",
  "“paspor” adalah makna パスポート, bukan 旅[たび]."
]),q("Pilih kata yang tepat untuk makna “perjalanan” dalam kalimat berikut.","（　）について話[はな]します。",[
  "予約[よやく]",
  "切符[きっぷ]",
  "旅[たび]",
  "パスポート"
],2,[
  "予約[よやく] bermakna “reservasi”, bukan “perjalanan” yang diminta. Perhatikan konteks kalimat.",
  "切符[きっぷ] bermakna “tiket”, bukan “perjalanan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 旅[たび] untuk menyampaikan “perjalanan” dalam konteks contoh: Saya membicarakan perjalanan.",
  "パスポート bermakna “paspor”, bukan “perjalanan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V402","penginapan tradisional Jepang","Dalam tema perjalanan dan persiapan, kata ini menunjuk penginapan tradisional Jepang. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","旅館[りょかん]に行[い]きたいです。","Saya ingin pergi ke penginapan tradisional Jepang.",q("Apa makna kata atau ungkapan berikut?","旅館[りょかん]",[
  "hotel",
  "tujuan wisata",
  "penginapan tradisional Jepang",
  "pemandian air panas"
],2,[
  "“hotel” adalah makna ホテル, bukan 旅館[りょかん].",
  "“tujuan wisata” adalah makna 観光地[かんこうち], bukan 旅館[りょかん].",
  "Tepat. 旅館[りょかん] pada konteks ini berarti “penginapan tradisional Jepang”.",
  "“pemandian air panas” adalah makna 温泉[おんせん], bukan 旅館[りょかん]."
]),q("Pilih kata yang tepat untuk makna “penginapan tradisional Jepang” dalam kalimat berikut.","（　）に行[い]きたいです。",[
  "ホテル",
  "観光地[かんこうち]",
  "温泉[おんせん]",
  "旅館[りょかん]"
],3,[
  "ホテル bermakna “hotel”, bukan “penginapan tradisional Jepang” yang diminta. Perhatikan konteks kalimat.",
  "観光地[かんこうち] bermakna “tujuan wisata”, bukan “penginapan tradisional Jepang” yang diminta. Perhatikan konteks kalimat.",
  "温泉[おんせん] bermakna “pemandian air panas”, bukan “penginapan tradisional Jepang” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 旅館[りょかん] untuk menyampaikan “penginapan tradisional Jepang” dalam konteks contoh: Saya ingin pergi ke penginapan tradisional Jepang."
])),
  w("V403","hotel","Dalam tema perjalanan dan persiapan, kata ini menunjuk hotel. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","ホテルはどこですか。","Di mana hotel?",q("Apa makna kata atau ungkapan berikut?","ホテル",[
  "penginapan tradisional Jepang",
  "tujuan wisata",
  "pemandian air panas",
  "hotel"
],3,[
  "“penginapan tradisional Jepang” adalah makna 旅館[りょかん], bukan ホテル.",
  "“tujuan wisata” adalah makna 観光地[かんこうち], bukan ホテル.",
  "“pemandian air panas” adalah makna 温泉[おんせん], bukan ホテル.",
  "Tepat. ホテル pada konteks ini berarti “hotel”."
]),q("Pilih kata yang tepat untuk makna “hotel” dalam kalimat berikut.","（　）はどこですか。",[
  "ホテル",
  "旅館[りょかん]",
  "観光地[かんこうち]",
  "温泉[おんせん]"
],0,[
  "Tepat. Gunakan ホテル untuk menyampaikan “hotel” dalam konteks contoh: Di mana hotel?",
  "旅館[りょかん] bermakna “penginapan tradisional Jepang”, bukan “hotel” yang diminta. Perhatikan konteks kalimat.",
  "観光地[かんこうち] bermakna “tujuan wisata”, bukan “hotel” yang diminta. Perhatikan konteks kalimat.",
  "温泉[おんせん] bermakna “pemandian air panas”, bukan “hotel” yang diminta. Perhatikan konteks kalimat."
])),
  w("V404","reservasi","Kata “reservasi” digunakan dalam tema perjalanan dan persiapan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","ホテルを予約[よやく]しました。","Saya memesan kamar hotel.",q("Apa makna kata atau ungkapan berikut?","予約[よやく]",[
  "reservasi",
  "tiket",
  "paspor",
  "perjalanan"
],0,[
  "Tepat. 予約[よやく] pada konteks ini berarti “reservasi”.",
  "“tiket” adalah makna 切符[きっぷ], bukan 予約[よやく].",
  "“paspor” adalah makna パスポート, bukan 予約[よやく].",
  "“perjalanan” adalah makna 旅[たび], bukan 予約[よやく]."
]),q("Pilih kata yang tepat untuk makna “reservasi” dalam kalimat berikut.","ホテルを（　）しました。",[
  "切符[きっぷ]",
  "予約[よやく]",
  "パスポート",
  "旅[たび]"
],1,[
  "切符[きっぷ] bermakna “tiket”, bukan “reservasi” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 予約[よやく] untuk menyampaikan “reservasi” dalam konteks contoh: Saya memesan kamar hotel.",
  "パスポート bermakna “paspor”, bukan “reservasi” yang diminta. Perhatikan konteks kalimat.",
  "旅[たび] bermakna “perjalanan”, bukan “reservasi” yang diminta. Perhatikan konteks kalimat."
])),
  w("V405","tiket","Kata “tiket” digunakan dalam tema perjalanan dan persiapan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","私[わたし]の切符[きっぷ]です。","Ini tiket milik saya.",q("Apa makna kata atau ungkapan berikut?","切符[きっぷ]",[
  "reservasi",
  "tiket",
  "paspor",
  "barang bawaan"
],1,[
  "“reservasi” adalah makna 予約[よやく], bukan 切符[きっぷ].",
  "Tepat. 切符[きっぷ] pada konteks ini berarti “tiket”.",
  "“paspor” adalah makna パスポート, bukan 切符[きっぷ].",
  "“barang bawaan” adalah makna 荷物[にもつ], bukan 切符[きっぷ]."
]),q("Pilih kata yang tepat untuk makna “tiket” dalam kalimat berikut.","私[わたし]の（　）です。",[
  "予約[よやく]",
  "パスポート",
  "切符[きっぷ]",
  "荷物[にもつ]"
],2,[
  "予約[よやく] bermakna “reservasi”, bukan “tiket” yang diminta. Perhatikan konteks kalimat.",
  "パスポート bermakna “paspor”, bukan “tiket” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 切符[きっぷ] untuk menyampaikan “tiket” dalam konteks contoh: Ini tiket milik saya.",
  "荷物[にもつ] bermakna “barang bawaan”, bukan “tiket” yang diminta. Perhatikan konteks kalimat."
])),
  w("V406","paspor","Kata “paspor” digunakan dalam tema perjalanan dan persiapan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","パスポートを持[も]っています。","Saya membawa paspor.",q("Apa makna kata atau ungkapan berikut?","パスポート",[
  "tiket",
  "barang bawaan",
  "paspor",
  "reservasi"
],2,[
  "“tiket” adalah makna 切符[きっぷ], bukan パスポート.",
  "“barang bawaan” adalah makna 荷物[にもつ], bukan パスポート.",
  "Tepat. パスポート pada konteks ini berarti “paspor”.",
  "“reservasi” adalah makna 予約[よやく], bukan パスポート."
]),q("Pilih kata yang tepat untuk makna “paspor” dalam kalimat berikut.","（　）を持[も]っています。",[
  "切符[きっぷ]",
  "荷物[にもつ]",
  "予約[よやく]",
  "パスポート"
],3,[
  "切符[きっぷ] bermakna “tiket”, bukan “paspor” yang diminta. Perhatikan konteks kalimat.",
  "荷物[にもつ] bermakna “barang bawaan”, bukan “paspor” yang diminta. Perhatikan konteks kalimat.",
  "予約[よやく] bermakna “reservasi”, bukan “paspor” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan パスポート untuk menyampaikan “paspor” dalam konteks contoh: Saya membawa paspor."
])),
  w("V407","barang bawaan","Kata “barang bawaan” digunakan dalam tema perjalanan dan persiapan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","荷物[にもつ]はここです。","Barang bawaan saya di sini.",q("Apa makna kata atau ungkapan berikut?","荷物[にもつ]",[
  "paspor",
  "koper",
  "tiket",
  "barang bawaan"
],3,[
  "“paspor” adalah makna パスポート, bukan 荷物[にもつ].",
  "“koper” adalah makna スーツケース, bukan 荷物[にもつ].",
  "“tiket” adalah makna 切符[きっぷ], bukan 荷物[にもつ].",
  "Tepat. 荷物[にもつ] pada konteks ini berarti “barang bawaan”."
]),q("Pilih kata yang tepat untuk makna “barang bawaan” dalam kalimat berikut.","（　）はここです。",[
  "荷物[にもつ]",
  "パスポート",
  "スーツケース",
  "切符[きっぷ]"
],0,[
  "Tepat. Gunakan 荷物[にもつ] untuk menyampaikan “barang bawaan” dalam konteks contoh: Barang bawaan saya di sini.",
  "パスポート bermakna “paspor”, bukan “barang bawaan” yang diminta. Perhatikan konteks kalimat.",
  "スーツケース bermakna “koper”, bukan “barang bawaan” yang diminta. Perhatikan konteks kalimat.",
  "切符[きっぷ] bermakna “tiket”, bukan “barang bawaan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V408","koper","Kata “koper” digunakan dalam tema perjalanan dan persiapan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","スーツケースに服[ふく]を入[い]れます。","Saya memasukkan pakaian ke dalam koper.",q("Apa makna kata atau ungkapan berikut?","スーツケース",[
  "koper",
  "barang bawaan",
  "dompet",
  "paspor"
],0,[
  "Tepat. スーツケース pada konteks ini berarti “koper”.",
  "“barang bawaan” adalah makna 荷物[にもつ], bukan スーツケース.",
  "“dompet” adalah makna 財布[さいふ], bukan スーツケース.",
  "“paspor” adalah makna パスポート, bukan スーツケース."
]),q("Pilih kata yang tepat untuk makna “koper” dalam kalimat berikut.","（　）に服[ふく]を入[い]れます。",[
  "荷物[にもつ]",
  "スーツケース",
  "財布[さいふ]",
  "パスポート"
],1,[
  "荷物[にもつ] bermakna “barang bawaan”, bukan “koper” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan スーツケース untuk menyampaikan “koper” dalam konteks contoh: Saya memasukkan pakaian ke dalam koper.",
  "財布[さいふ] bermakna “dompet”, bukan “koper” yang diminta. Perhatikan konteks kalimat.",
  "パスポート bermakna “paspor”, bukan “koper” yang diminta. Perhatikan konteks kalimat."
])),
  w("V409","dompet","Kata “dompet” digunakan dalam tema perjalanan dan persiapan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","私[わたし]の財布[さいふ]です。","Ini dompet milik saya.",q("Apa makna kata atau ungkapan berikut?","財布[さいふ]",[
  "koper",
  "dompet",
  "pelancong",
  "barang bawaan"
],1,[
  "“koper” adalah makna スーツケース, bukan 財布[さいふ].",
  "Tepat. 財布[さいふ] pada konteks ini berarti “dompet”.",
  "“pelancong” adalah makna 旅行者[りょこうしゃ], bukan 財布[さいふ].",
  "“barang bawaan” adalah makna 荷物[にもつ], bukan 財布[さいふ]."
]),q("Pilih kata yang tepat untuk makna “dompet” dalam kalimat berikut.","私[わたし]の（　）です。",[
  "スーツケース",
  "旅行者[りょこうしゃ]",
  "財布[さいふ]",
  "荷物[にもつ]"
],2,[
  "スーツケース bermakna “koper”, bukan “dompet” yang diminta. Perhatikan konteks kalimat.",
  "旅行者[りょこうしゃ] bermakna “pelancong”, bukan “dompet” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 財布[さいふ] untuk menyampaikan “dompet” dalam konteks contoh: Ini dompet milik saya.",
  "荷物[にもつ] bermakna “barang bawaan”, bukan “dompet” yang diminta. Perhatikan konteks kalimat."
])),
  w("V410","pelancong","Kata “pelancong” digunakan dalam tema perjalanan dan persiapan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","旅行者[りょこうしゃ]が駅[えき]にいます。","Ada wisatawan di stasiun.",q("Apa makna kata atau ungkapan berikut?","旅行者[りょこうしゃ]",[
  "dompet",
  "wisata",
  "pelancong",
  "koper"
],2,[
  "“dompet” adalah makna 財布[さいふ], bukan 旅行者[りょこうしゃ].",
  "“wisata” adalah makna 観光[かんこう], bukan 旅行者[りょこうしゃ].",
  "Tepat. 旅行者[りょこうしゃ] pada konteks ini berarti “pelancong”.",
  "“koper” adalah makna スーツケース, bukan 旅行者[りょこうしゃ]."
]),q("Pilih kata yang tepat untuk makna “pelancong” dalam kalimat berikut.","（　）が駅[えき]にいます。",[
  "財布[さいふ]",
  "観光[かんこう]",
  "スーツケース",
  "旅行者[りょこうしゃ]"
],3,[
  "財布[さいふ] bermakna “dompet”, bukan “pelancong” yang diminta. Perhatikan konteks kalimat.",
  "観光[かんこう] bermakna “wisata”, bukan “pelancong” yang diminta. Perhatikan konteks kalimat.",
  "スーツケース bermakna “koper”, bukan “pelancong” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 旅行者[りょこうしゃ] untuk menyampaikan “pelancong” dalam konteks contoh: Ada wisatawan di stasiun."
])),
  w("V411","wisata","Kata “wisata” digunakan dalam tema perjalanan dan persiapan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","京都[きょうと]を観光[かんこう]します。","Saya berwisata di Kyoto.",q("Apa makna kata atau ungkapan berikut?","観光[かんこう]",[
  "pelancong",
  "dompet",
  "koper",
  "wisata"
],3,[
  "“pelancong” adalah makna 旅行者[りょこうしゃ], bukan 観光[かんこう].",
  "“dompet” adalah makna 財布[さいふ], bukan 観光[かんこう].",
  "“koper” adalah makna スーツケース, bukan 観光[かんこう].",
  "Tepat. 観光[かんこう] pada konteks ini berarti “wisata”."
]),q("Pilih kata yang tepat untuk makna “wisata” dalam kalimat berikut.","京都[きょうと]を（　）します。",[
  "観光[かんこう]",
  "旅行者[りょこうしゃ]",
  "財布[さいふ]",
  "スーツケース"
],0,[
  "Tepat. Gunakan 観光[かんこう] untuk menyampaikan “wisata” dalam konteks contoh: Saya berwisata di Kyoto.",
  "旅行者[りょこうしゃ] bermakna “pelancong”, bukan “wisata” yang diminta. Perhatikan konteks kalimat.",
  "財布[さいふ] bermakna “dompet”, bukan “wisata” yang diminta. Perhatikan konteks kalimat.",
  "スーツケース bermakna “koper”, bukan “wisata” yang diminta. Perhatikan konteks kalimat."
])),
  w("V412","tujuan wisata","Dalam tema perjalanan dan persiapan, kata ini menunjuk tujuan wisata. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","観光地[かんこうち]に行[い]きたいです。","Saya ingin pergi ke tujuan wisata.",q("Apa makna kata atau ungkapan berikut?","観光地[かんこうち]",[
  "tujuan wisata",
  "pemandian air panas",
  "laut",
  "gunung"
],0,[
  "Tepat. 観光地[かんこうち] pada konteks ini berarti “tujuan wisata”.",
  "“pemandian air panas” adalah makna 温泉[おんせん], bukan 観光地[かんこうち].",
  "“laut” adalah makna 海[うみ], bukan 観光地[かんこうち].",
  "“gunung” adalah makna 山[やま], bukan 観光地[かんこうち]."
]),q("Pilih kata yang tepat untuk makna “tujuan wisata” dalam kalimat berikut.","（　）に行[い]きたいです。",[
  "温泉[おんせん]",
  "観光地[かんこうち]",
  "海[うみ]",
  "山[やま]"
],1,[
  "温泉[おんせん] bermakna “pemandian air panas”, bukan “tujuan wisata” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 観光地[かんこうち] untuk menyampaikan “tujuan wisata” dalam konteks contoh: Saya ingin pergi ke tujuan wisata.",
  "海[うみ] bermakna “laut”, bukan “tujuan wisata” yang diminta. Perhatikan konteks kalimat.",
  "山[やま] bermakna “gunung”, bukan “tujuan wisata” yang diminta. Perhatikan konteks kalimat."
])),
  w("V413","pemandian air panas","Dalam tema perjalanan dan persiapan, kata ini menunjuk pemandian air panas. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","温泉[おんせん]に行[い]きたいです。","Saya ingin pergi ke pemandian air panas.",q("Apa makna kata atau ungkapan berikut?","温泉[おんせん]",[
  "tujuan wisata",
  "pemandian air panas",
  "laut",
  "gunung"
],1,[
  "“tujuan wisata” adalah makna 観光地[かんこうち], bukan 温泉[おんせん].",
  "Tepat. 温泉[おんせん] pada konteks ini berarti “pemandian air panas”.",
  "“laut” adalah makna 海[うみ], bukan 温泉[おんせん].",
  "“gunung” adalah makna 山[やま], bukan 温泉[おんせん]."
]),q("Pilih kata yang tepat untuk makna “pemandian air panas” dalam kalimat berikut.","（　）に行[い]きたいです。",[
  "観光地[かんこうち]",
  "海[うみ]",
  "温泉[おんせん]",
  "山[やま]"
],2,[
  "観光地[かんこうち] bermakna “tujuan wisata”, bukan “pemandian air panas” yang diminta. Perhatikan konteks kalimat.",
  "海[うみ] bermakna “laut”, bukan “pemandian air panas” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 温泉[おんせん] untuk menyampaikan “pemandian air panas” dalam konteks contoh: Saya ingin pergi ke pemandian air panas.",
  "山[やま] bermakna “gunung”, bukan “pemandian air panas” yang diminta. Perhatikan konteks kalimat."
])),
  w("V414","laut","Dalam tema perjalanan dan persiapan, kata ini menunjuk laut. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","海[うみ]に行[い]きたいです。","Saya ingin pergi ke laut.",q("Apa makna kata atau ungkapan berikut?","海[うみ]",[
  "pemandian air panas",
  "gunung",
  "laut",
  "tujuan wisata"
],2,[
  "“pemandian air panas” adalah makna 温泉[おんせん], bukan 海[うみ].",
  "“gunung” adalah makna 山[やま], bukan 海[うみ].",
  "Tepat. 海[うみ] pada konteks ini berarti “laut”.",
  "“tujuan wisata” adalah makna 観光地[かんこうち], bukan 海[うみ]."
]),q("Pilih kata yang tepat untuk makna “laut” dalam kalimat berikut.","（　）に行[い]きたいです。",[
  "温泉[おんせん]",
  "山[やま]",
  "観光地[かんこうち]",
  "海[うみ]"
],3,[
  "温泉[おんせん] bermakna “pemandian air panas”, bukan “laut” yang diminta. Perhatikan konteks kalimat.",
  "山[やま] bermakna “gunung”, bukan “laut” yang diminta. Perhatikan konteks kalimat.",
  "観光地[かんこうち] bermakna “tujuan wisata”, bukan “laut” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 海[うみ] untuk menyampaikan “laut” dalam konteks contoh: Saya ingin pergi ke laut."
])),
  w("V415","gunung","Dalam tema perjalanan dan persiapan, kata ini menunjuk gunung. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","山[やま]に行[い]きたいです。","Saya ingin pergi ke gunung.",q("Apa makna kata atau ungkapan berikut?","山[やま]",[
  "laut",
  "sungai",
  "pemandian air panas",
  "gunung"
],3,[
  "“laut” adalah makna 海[うみ], bukan 山[やま].",
  "“sungai” adalah makna 川[かわ], bukan 山[やま].",
  "“pemandian air panas” adalah makna 温泉[おんせん], bukan 山[やま].",
  "Tepat. 山[やま] pada konteks ini berarti “gunung”."
]),q("Pilih kata yang tepat untuk makna “gunung” dalam kalimat berikut.","（　）に行[い]きたいです。",[
  "山[やま]",
  "海[うみ]",
  "川[かわ]",
  "温泉[おんせん]"
],0,[
  "Tepat. Gunakan 山[やま] untuk menyampaikan “gunung” dalam konteks contoh: Saya ingin pergi ke gunung.",
  "海[うみ] bermakna “laut”, bukan “gunung” yang diminta. Perhatikan konteks kalimat.",
  "川[かわ] bermakna “sungai”, bukan “gunung” yang diminta. Perhatikan konteks kalimat.",
  "温泉[おんせん] bermakna “pemandian air panas”, bukan “gunung” yang diminta. Perhatikan konteks kalimat."
])),
  w("V416","sungai","Dalam tema perjalanan dan persiapan, kata ini menunjuk sungai. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","川[かわ]に行[い]きたいです。","Saya ingin pergi ke sungai.",q("Apa makna kata atau ungkapan berikut?","川[かわ]",[
  "sungai",
  "gunung",
  "danau",
  "laut"
],0,[
  "Tepat. 川[かわ] pada konteks ini berarti “sungai”.",
  "“gunung” adalah makna 山[やま], bukan 川[かわ].",
  "“danau” adalah makna 湖[みずうみ], bukan 川[かわ].",
  "“laut” adalah makna 海[うみ], bukan 川[かわ]."
]),q("Pilih kata yang tepat untuk makna “sungai” dalam kalimat berikut.","（　）に行[い]きたいです。",[
  "山[やま]",
  "川[かわ]",
  "湖[みずうみ]",
  "海[うみ]"
],1,[
  "山[やま] bermakna “gunung”, bukan “sungai” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 川[かわ] untuk menyampaikan “sungai” dalam konteks contoh: Saya ingin pergi ke sungai.",
  "湖[みずうみ] bermakna “danau”, bukan “sungai” yang diminta. Perhatikan konteks kalimat.",
  "海[うみ] bermakna “laut”, bukan “sungai” yang diminta. Perhatikan konteks kalimat."
])),
  w("V417","danau","Dalam tema perjalanan dan persiapan, kata ini menunjuk danau. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","湖[みずうみ]に行[い]きたいです。","Saya ingin pergi ke danau.",q("Apa makna kata atau ungkapan berikut?","湖[みずうみ]",[
  "sungai",
  "danau",
  "pulau",
  "gunung"
],1,[
  "“sungai” adalah makna 川[かわ], bukan 湖[みずうみ].",
  "Tepat. 湖[みずうみ] pada konteks ini berarti “danau”.",
  "“pulau” adalah makna 島[しま], bukan 湖[みずうみ].",
  "“gunung” adalah makna 山[やま], bukan 湖[みずうみ]."
]),q("Pilih kata yang tepat untuk makna “danau” dalam kalimat berikut.","（　）に行[い]きたいです。",[
  "川[かわ]",
  "島[しま]",
  "湖[みずうみ]",
  "山[やま]"
],2,[
  "川[かわ] bermakna “sungai”, bukan “danau” yang diminta. Perhatikan konteks kalimat.",
  "島[しま] bermakna “pulau”, bukan “danau” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 湖[みずうみ] untuk menyampaikan “danau” dalam konteks contoh: Saya ingin pergi ke danau.",
  "山[やま] bermakna “gunung”, bukan “danau” yang diminta. Perhatikan konteks kalimat."
])),
  w("V418","pulau","Dalam tema perjalanan dan persiapan, kata ini menunjuk pulau. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","島[しま]に行[い]きたいです。","Saya ingin pergi ke pulau.",q("Apa makna kata atau ungkapan berikut?","島[しま]",[
  "danau",
  "hutan",
  "pulau",
  "sungai"
],2,[
  "“danau” adalah makna 湖[みずうみ], bukan 島[しま].",
  "“hutan” adalah makna 森[もり], bukan 島[しま].",
  "Tepat. 島[しま] pada konteks ini berarti “pulau”.",
  "“sungai” adalah makna 川[かわ], bukan 島[しま]."
]),q("Pilih kata yang tepat untuk makna “pulau” dalam kalimat berikut.","（　）に行[い]きたいです。",[
  "湖[みずうみ]",
  "森[もり]",
  "川[かわ]",
  "島[しま]"
],3,[
  "湖[みずうみ] bermakna “danau”, bukan “pulau” yang diminta. Perhatikan konteks kalimat.",
  "森[もり] bermakna “hutan”, bukan “pulau” yang diminta. Perhatikan konteks kalimat.",
  "川[かわ] bermakna “sungai”, bukan “pulau” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 島[しま] untuk menyampaikan “pulau” dalam konteks contoh: Saya ingin pergi ke pulau."
])),
  w("V419","hutan","Dalam tema perjalanan dan persiapan, kata ini menunjuk hutan. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","森[もり]に行[い]きたいです。","Saya ingin pergi ke hutan.",q("Apa makna kata atau ungkapan berikut?","森[もり]",[
  "pulau",
  "danau",
  "sungai",
  "hutan"
],3,[
  "“pulau” adalah makna 島[しま], bukan 森[もり].",
  "“danau” adalah makna 湖[みずうみ], bukan 森[もり].",
  "“sungai” adalah makna 川[かわ], bukan 森[もり].",
  "Tepat. 森[もり] pada konteks ini berarti “hutan”."
]),q("Pilih kata yang tepat untuk makna “hutan” dalam kalimat berikut.","（　）に行[い]きたいです。",[
  "森[もり]",
  "島[しま]",
  "湖[みずうみ]",
  "川[かわ]"
],0,[
  "Tepat. Gunakan 森[もり] untuk menyampaikan “hutan” dalam konteks contoh: Saya ingin pergi ke hutan.",
  "島[しま] bermakna “pulau”, bukan “hutan” yang diminta. Perhatikan konteks kalimat.",
  "湖[みずうみ] bermakna “danau”, bukan “hutan” yang diminta. Perhatikan konteks kalimat.",
  "川[かわ] bermakna “sungai”, bukan “hutan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V420","pemandangan","Kata “pemandangan” digunakan dalam tema perjalanan dan persiapan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","山[やま]の景色[けしき]がきれいです。","Pemandangan gunung indah.",q("Apa makna kata atau ungkapan berikut?","景色[けしき]",[
  "pemandangan",
  "langit",
  "udara",
  "cuaca"
],0,[
  "Tepat. 景色[けしき] pada konteks ini berarti “pemandangan”.",
  "“langit” adalah makna 空[そら], bukan 景色[けしき].",
  "“udara” adalah makna 空気[くうき], bukan 景色[けしき].",
  "“cuaca” adalah makna 天気[てんき], bukan 景色[けしき]."
]),q("Pilih kata yang tepat untuk makna “pemandangan” dalam kalimat berikut.","山[やま]の（　）がきれいです。",[
  "空[そら]",
  "景色[けしき]",
  "空気[くうき]",
  "天気[てんき]"
],1,[
  "空[そら] bermakna “langit”, bukan “pemandangan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 景色[けしき] untuk menyampaikan “pemandangan” dalam konteks contoh: Pemandangan gunung indah.",
  "空気[くうき] bermakna “udara”, bukan “pemandangan” yang diminta. Perhatikan konteks kalimat.",
  "天気[てんき] bermakna “cuaca”, bukan “pemandangan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V421","langit","Kata “langit” digunakan dalam tema perjalanan dan persiapan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","空[そら]が青[あお]いです。","Langit biru.",q("Apa makna kata atau ungkapan berikut?","空[そら]",[
  "pemandangan",
  "langit",
  "udara",
  "cuaca"
],1,[
  "“pemandangan” adalah makna 景色[けしき], bukan 空[そら].",
  "Tepat. 空[そら] pada konteks ini berarti “langit”.",
  "“udara” adalah makna 空気[くうき], bukan 空[そら].",
  "“cuaca” adalah makna 天気[てんき], bukan 空[そら]."
]),q("Pilih kata yang tepat untuk makna “langit” dalam kalimat berikut.","（　）が青[あお]いです。",[
  "景色[けしき]",
  "空気[くうき]",
  "空[そら]",
  "天気[てんき]"
],2,[
  "景色[けしき] bermakna “pemandangan”, bukan “langit” yang diminta. Perhatikan konteks kalimat.",
  "空気[くうき] bermakna “udara”, bukan “langit” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 空[そら] untuk menyampaikan “langit” dalam konteks contoh: Langit biru.",
  "天気[てんき] bermakna “cuaca”, bukan “langit” yang diminta. Perhatikan konteks kalimat."
])),
  w("V422","udara","Kata “udara” digunakan dalam tema perjalanan dan persiapan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","山[やま]の空気[くうき]はきれいです。","Udara di gunung bersih.",q("Apa makna kata atau ungkapan berikut?","空気[くうき]",[
  "langit",
  "cuaca",
  "udara",
  "pemandangan"
],2,[
  "“langit” adalah makna 空[そら], bukan 空気[くうき].",
  "“cuaca” adalah makna 天気[てんき], bukan 空気[くうき].",
  "Tepat. 空気[くうき] pada konteks ini berarti “udara”.",
  "“pemandangan” adalah makna 景色[けしき], bukan 空気[くうき]."
]),q("Pilih kata yang tepat untuk makna “udara” dalam kalimat berikut.","山[やま]の（　）はきれいです。",[
  "空[そら]",
  "天気[てんき]",
  "景色[けしき]",
  "空気[くうき]"
],3,[
  "空[そら] bermakna “langit”, bukan “udara” yang diminta. Perhatikan konteks kalimat.",
  "天気[てんき] bermakna “cuaca”, bukan “udara” yang diminta. Perhatikan konteks kalimat.",
  "景色[けしき] bermakna “pemandangan”, bukan “udara” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 空気[くうき] untuk menyampaikan “udara” dalam konteks contoh: Udara di gunung bersih."
])),
  w("V423","cuaca","Kata “cuaca” digunakan dalam tema perjalanan dan persiapan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","今日[きょう]の天気[てんき]はいいです。","Cuaca hari ini bagus.",q("Apa makna kata atau ungkapan berikut?","天気[てんき]",[
  "udara",
  "langit",
  "pemandangan",
  "cuaca"
],3,[
  "“udara” adalah makna 空気[くうき], bukan 天気[てんき].",
  "“langit” adalah makna 空[そら], bukan 天気[てんき].",
  "“pemandangan” adalah makna 景色[けしき], bukan 天気[てんき].",
  "Tepat. 天気[てんき] pada konteks ini berarti “cuaca”."
]),q("Pilih kata yang tepat untuk makna “cuaca” dalam kalimat berikut.","今日[きょう]の（　）はいいです。",[
  "天気[てんき]",
  "空気[くうき]",
  "空[そら]",
  "景色[けしき]"
],0,[
  "Tepat. Gunakan 天気[てんき] untuk menyampaikan “cuaca” dalam konteks contoh: Cuaca hari ini bagus.",
  "空気[くうき] bermakna “udara”, bukan “cuaca” yang diminta. Perhatikan konteks kalimat.",
  "空[そら] bermakna “langit”, bukan “cuaca” yang diminta. Perhatikan konteks kalimat.",
  "景色[けしき] bermakna “pemandangan”, bukan “cuaca” yang diminta. Perhatikan konteks kalimat."
])),
  w("V424","keluar rumah; bepergian","出[で]かける adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","週末[しゅうまつ]に出[で]かけます。","Saya pergi keluar saat akhir pekan.",q("Apa makna kata atau ungkapan berikut?","出[で]かける",[
  "keluar rumah; bepergian",
  "memegang; membawa",
  "membawa pergi",
  "mempersiapkan"
],0,[
  "Tepat. 出[で]かける pada konteks ini berarti “keluar rumah; bepergian”.",
  "“memegang; membawa” adalah makna 持[も]つ, bukan 出[で]かける.",
  "“membawa pergi” adalah makna 持[も]って行[い]く, bukan 出[で]かける.",
  "“mempersiapkan” adalah makna 準備[じゅんび]する, bukan 出[で]かける."
]),q("Pilih kata yang tepat untuk makna “keluar rumah; bepergian” dalam kalimat berikut.","週末[しゅうまつ]に（　）。",[
  "持[も]ちます",
  "出[で]かけます",
  "持[も]って行[い]きます",
  "準備[じゅんび]します"
],1,[
  "持[も]ちます bermakna “memegang; membawa”, bukan “keluar rumah; bepergian” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 出[で]かけます untuk menyampaikan “keluar rumah; bepergian” dalam konteks contoh: Saya pergi keluar saat akhir pekan.",
  "持[も]って行[い]きます bermakna “membawa pergi”, bukan “keluar rumah; bepergian” yang diminta. Perhatikan konteks kalimat.",
  "準備[じゅんび]します bermakna “mempersiapkan”, bukan “keluar rumah; bepergian” yang diminta. Perhatikan konteks kalimat."
])),
  w("V425","memegang; membawa","持[も]つ adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","旅行[りょこう]に鞄[かばん]を持[も]ちます。","Saya membawa tas saat bepergian.",
q("Apa makna kata atau ungkapan berikut?","持[も]つ",["keluar rumah; bepergian","memegang; membawa","lupa","mempersiapkan"],1,["“keluar rumah; bepergian” adalah makna 出[で]かける, bukan 持[も]つ.","Tepat. 持[も]つ pada konteks ini berarti “memegang; membawa”.","“lupa” adalah makna 忘[わす]れる, bukan 持[も]つ.","“mempersiapkan” adalah makna 準備[じゅんび]する, bukan 持[も]つ."]),
q("Pilih kata yang tepat untuk makna “memegang; membawa” dalam kalimat berikut.","旅行[りょこう]に鞄[かばん]を（　）。",["出[で]かけます","忘[わす]れます","持[も]ちます","準備[じゅんび]します"],2,["出[で]かけます bermakna “keluar rumah; bepergian”, bukan “memegang; membawa” yang diminta. Perhatikan konteks kalimat.","忘[わす]れます bermakna “lupa”, bukan “memegang; membawa” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 持[も]ちます untuk menyampaikan “memegang; membawa” dalam konteks contoh: Saya membawa tas saat bepergian.","準備[じゅんび]します bermakna “mempersiapkan”, bukan “memegang; membawa” yang diminta. Perhatikan konteks kalimat."])),
  w("V426","membawa pergi","持[も]って行[い]く adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","旅行[りょこう]にパスポートを持[も]って行[い]きます。","Saya membawa paspor dalam perjalanan.",
q("Apa makna kata atau ungkapan berikut?","持[も]って行[い]く",["lupa","mempersiapkan","membawa pergi","keluar rumah; bepergian"],2,["“lupa” adalah makna 忘[わす]れる, bukan 持[も]って行[い]く.","“mempersiapkan” adalah makna 準備[じゅんび]する, bukan 持[も]って行[い]く.","Tepat. 持[も]って行[い]く pada konteks ini berarti “membawa pergi”.","“keluar rumah; bepergian” adalah makna 出[で]かける, bukan 持[も]って行[い]く."]),
q("Pilih kata yang tepat untuk makna “membawa pergi” dalam kalimat berikut.","旅行[りょこう]にパスポートを（　）。",["忘[わす]れます","準備[じゅんび]します","出[で]かけます","持[も]って行[い]きます"],3,["忘[わす]れます bermakna “lupa”, bukan “membawa pergi” yang diminta. Perhatikan konteks kalimat.","準備[じゅんび]します bermakna “mempersiapkan”, bukan “membawa pergi” yang diminta. Perhatikan konteks kalimat.","出[で]かけます bermakna “keluar rumah; bepergian”, bukan “membawa pergi” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 持[も]って行[い]きます untuk menyampaikan “membawa pergi” dalam konteks contoh: Saya membawa paspor dalam perjalanan."])),
  w("V427","mempersiapkan","Kata kerja berunsur する. Bentuk sopannya memakai します, seperti dalam contoh; perhatikan kata yang menjadi objek atau keterangan.","旅行[りょこう]の荷物[にもつ]を準備[じゅんび]します。","Saya menyiapkan barang untuk perjalanan.",q("Apa makna kata atau ungkapan berikut?","準備[じゅんび]する",[
  "membawa pergi",
  "lupa",
  "memegang; membawa",
  "mempersiapkan"
],3,[
  "“membawa pergi” adalah makna 持[も]って行[い]く, bukan 準備[じゅんび]する.",
  "“lupa” adalah makna 忘[わす]れる, bukan 準備[じゅんび]する.",
  "“memegang; membawa” adalah makna 持[も]つ, bukan 準備[じゅんび]する.",
  "Tepat. 準備[じゅんび]する pada konteks ini berarti “mempersiapkan”."
]),q("Pilih kata yang tepat untuk makna “mempersiapkan” dalam kalimat berikut.","旅行[りょこう]の荷物[にもつ]を（　）。",[
  "準備[じゅんび]します",
  "持[も]って行[い]きます",
  "忘[わす]れます",
  "持[も]ちます"
],0,[
  "Tepat. Gunakan 準備[じゅんび]します untuk menyampaikan “mempersiapkan” dalam konteks contoh: Saya menyiapkan barang untuk perjalanan.",
  "持[も]って行[い]きます bermakna “membawa pergi”, bukan “mempersiapkan” yang diminta. Perhatikan konteks kalimat.",
  "忘[わす]れます bermakna “lupa”, bukan “mempersiapkan” yang diminta. Perhatikan konteks kalimat.",
  "持[も]ちます bermakna “memegang; membawa”, bukan “mempersiapkan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V428","lupa","忘[わす]れる adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","時々[ときどき]鍵[かぎ]を忘[わす]れます。","Saya kadang-kadang lupa membawa kunci.",q("Apa makna kata atau ungkapan berikut?","忘[わす]れる",[
  "lupa",
  "mempersiapkan",
  "mengingat",
  "membawa pergi"
],0,[
  "Tepat. 忘[わす]れる pada konteks ini berarti “lupa”.",
  "“mempersiapkan” adalah makna 準備[じゅんび]する, bukan 忘[わす]れる.",
  "“mengingat” adalah makna 覚[おぼ]える, bukan 忘[わす]れる.",
  "“membawa pergi” adalah makna 持[も]って行[い]く, bukan 忘[わす]れる."
]),q("Pilih kata yang tepat untuk makna “lupa” dalam kalimat berikut.","時々[ときどき]鍵[かぎ]を（　）。",[
  "準備[じゅんび]します",
  "忘[わす]れます",
  "覚[おぼ]えます",
  "持[も]って行[い]きます"
],1,[
  "準備[じゅんび]します bermakna “mempersiapkan”, bukan “lupa” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 忘[わす]れます untuk menyampaikan “lupa” dalam konteks contoh: Saya kadang-kadang lupa membawa kunci.",
  "覚[おぼ]えます bermakna “mengingat”, bukan “lupa” yang diminta. Perhatikan konteks kalimat.",
  "持[も]って行[い]きます bermakna “membawa pergi”, bukan “lupa” yang diminta. Perhatikan konteks kalimat."
])),
  w("V429","mengingat","覚[おぼ]える adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","新[あたら]しい単語[たんご]を覚[おぼ]えます。","Saya menghafal kosakata baru.",q("Apa makna kata atau ungkapan berikut?","覚[おぼ]える",[
  "lupa",
  "mengingat",
  "mencari",
  "mempersiapkan"
],1,[
  "“lupa” adalah makna 忘[わす]れる, bukan 覚[おぼ]える.",
  "Tepat. 覚[おぼ]える pada konteks ini berarti “mengingat”.",
  "“mencari” adalah makna 探[さが]す, bukan 覚[おぼ]える.",
  "“mempersiapkan” adalah makna 準備[じゅんび]する, bukan 覚[おぼ]える."
]),q("Pilih kata yang tepat untuk makna “mengingat” dalam kalimat berikut.","新[あたら]しい単語[たんご]を（　）。",[
  "忘[わす]れます",
  "探[さが]します",
  "覚[おぼ]えます",
  "準備[じゅんび]します"
],2,[
  "忘[わす]れます bermakna “lupa”, bukan “mengingat” yang diminta. Perhatikan konteks kalimat.",
  "探[さが]します bermakna “mencari”, bukan “mengingat” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 覚[おぼ]えます untuk menyampaikan “mengingat” dalam konteks contoh: Saya menghafal kosakata baru.",
  "準備[じゅんび]します bermakna “mempersiapkan”, bukan “mengingat” yang diminta. Perhatikan konteks kalimat."
])),
  w("V430","mencari","探[さが]す adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","財布[さいふ]を探[さが]します。","Saya mencari dompet.",q("Apa makna kata atau ungkapan berikut?","探[さが]す",[
  "mengingat",
  "memeriksa; mencari informasi",
  "mencari",
  "lupa"
],2,[
  "“mengingat” adalah makna 覚[おぼ]える, bukan 探[さが]す.",
  "“memeriksa; mencari informasi” adalah makna 調[しら]べる, bukan 探[さが]す.",
  "Tepat. 探[さが]す pada konteks ini berarti “mencari”.",
  "“lupa” adalah makna 忘[わす]れる, bukan 探[さが]す."
]),q("Pilih kata yang tepat untuk makna “mencari” dalam kalimat berikut.","財布[さいふ]を（　）。",[
  "覚[おぼ]えます",
  "調[しら]べます",
  "忘[わす]れます",
  "探[さが]します"
],3,[
  "覚[おぼ]えます bermakna “mengingat”, bukan “mencari” yang diminta. Perhatikan konteks kalimat.",
  "調[しら]べます bermakna “memeriksa; mencari informasi”, bukan “mencari” yang diminta. Perhatikan konteks kalimat.",
  "忘[わす]れます bermakna “lupa”, bukan “mencari” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 探[さが]します untuk menyampaikan “mencari” dalam konteks contoh: Saya mencari dompet."
])),
  w("V431","memeriksa; mencari informasi","調[しら]べる adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","地図[ちず]で道[みち]を調[しら]べます。","Saya mencari informasi jalan di peta.",q("Apa makna kata atau ungkapan berikut?","調[しら]べる",[
  "mencari",
  "memerlukan (benda)",
  "mengingat",
  "memeriksa; mencari informasi"
],3,[
  "“mencari” adalah makna 探[さが]す, bukan 調[しら]べる.",
  "“memerlukan (benda)” adalah makna 要[い]る, bukan 調[しら]べる.",
  "“mengingat” adalah makna 覚[おぼ]える, bukan 調[しら]べる.",
  "Tepat. 調[しら]べる pada konteks ini berarti “memeriksa; mencari informasi”."
]),q("Pilih kata yang tepat untuk makna “memeriksa; mencari informasi” dalam kalimat berikut.","地図[ちず]で道[みち]を（　）。",[
  "調[しら]べます",
  "探[さが]します",
  "要[い]ります",
  "覚[おぼ]えます"
],0,[
  "Tepat. Gunakan 調[しら]べます untuk menyampaikan “memeriksa; mencari informasi” dalam konteks contoh: Saya mencari informasi jalan di peta.",
  "探[さが]します bermakna “mencari”, bukan “memeriksa; mencari informasi” yang diminta. Perhatikan konteks kalimat.",
  "要[い]ります bermakna “memerlukan (benda)”, bukan “memeriksa; mencari informasi” yang diminta. Perhatikan konteks kalimat.",
  "覚[おぼ]えます bermakna “mengingat”, bukan “memeriksa; mencari informasi” yang diminta. Perhatikan konteks kalimat."
])),
  w("V432","memerlukan (benda)","要[い]る adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","旅行[りょこう]にはパスポートが要[い]ります。","Perjalanan membutuhkan paspor.",q("Apa makna kata atau ungkapan berikut?","要[い]る",[
  "memerlukan (benda)",
  "memeriksa; mencari informasi",
  "mencari",
  "mengingat"
],0,[
  "Tepat. 要[い]る pada konteks ini berarti “memerlukan (benda)”.",
  "“memeriksa; mencari informasi” adalah makna 調[しら]べる, bukan 要[い]る.",
  "“mencari” adalah makna 探[さが]す, bukan 要[い]る.",
  "“mengingat” adalah makna 覚[おぼ]える, bukan 要[い]る."
]),q("Pilih kata yang tepat untuk makna “memerlukan (benda)” dalam kalimat berikut.","旅行[りょこう]にはパスポートが（　）。",[
  "調[しら]べます",
  "要[い]ります",
  "探[さが]します",
  "覚[おぼ]えます"
],1,[
  "調[しら]べます bermakna “memeriksa; mencari informasi”, bukan “memerlukan (benda)” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 要[い]ります untuk menyampaikan “memerlukan (benda)” dalam konteks contoh: Perjalanan membutuhkan paspor.",
  "探[さが]します bermakna “mencari”, bukan “memerlukan (benda)” yang diminta. Perhatikan konteks kalimat.",
  "覚[おぼ]えます bermakna “mengingat”, bukan “memerlukan (benda)” yang diminta. Perhatikan konteks kalimat."
])),
  w("V433","perlu","Untuk menerangkan kata benda secara langsung, gunakan 必要[ひつよう]な + N bila termasuk な-adjektiva. Sebagai predikat sopan, gunakan 必要[ひつよう]です.","パスポートが必要[ひつよう]です。","Paspor diperlukan.",q("Apa makna kata atau ungkapan berikut?","必要[ひつよう]",[
  "tidak masalah; aman",
  "perlu",
  "memerlukan (benda)",
  "memeriksa; mencari informasi"
],1,[
  "“tidak masalah; aman” adalah makna 大丈夫[だいじょうぶ], bukan 必要[ひつよう].",
  "Tepat. 必要[ひつよう] pada konteks ini berarti “perlu”.",
  "“memerlukan (benda)” adalah makna 要[い]る, bukan 必要[ひつよう].",
  "“memeriksa; mencari informasi” adalah makna 調[しら]べる, bukan 必要[ひつよう]."
]),q("Pilih kata yang tepat untuk makna “perlu” dalam kalimat berikut.","パスポートが（　）です。",[
  "大丈夫[だいじょうぶ]",
  "要[い]る",
  "必要[ひつよう]",
  "調[しら]べる"
],2,[
  "大丈夫[だいじょうぶ] bermakna “tidak masalah; aman”, bukan “perlu” yang diminta. Perhatikan konteks kalimat.",
  "要[い]る bermakna “memerlukan (benda)”, bukan “perlu” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 必要[ひつよう] untuk menyampaikan “perlu” dalam konteks contoh: Paspor diperlukan.",
  "調[しら]べる bermakna “memeriksa; mencari informasi”, bukan “perlu” yang diminta. Perhatikan konteks kalimat."
])),
  w("V434","tidak masalah; aman","Untuk menerangkan kata benda secara langsung, gunakan 大丈夫[だいじょうぶ]な + N bila termasuk な-adjektiva. Sebagai predikat sopan, gunakan 大丈夫[だいじょうぶ]です.","大丈夫[だいじょうぶ]ですか。","Apakah kamu baik-baik saja?",q("Apa makna kata atau ungkapan berikut?","大丈夫[だいじょうぶ]",[
  "perlu",
  "tentu saja",
  "tidak masalah; aman",
  "memerlukan (benda)"
],2,[
  "“perlu” adalah makna 必要[ひつよう], bukan 大丈夫[だいじょうぶ].",
  "“tentu saja” adalah makna もちろん, bukan 大丈夫[だいじょうぶ].",
  "Tepat. 大丈夫[だいじょうぶ] pada konteks ini berarti “tidak masalah; aman”.",
  "“memerlukan (benda)” adalah makna 要[い]る, bukan 大丈夫[だいじょうぶ]."
]),q("Pilih kata yang tepat untuk makna “tidak masalah; aman” dalam kalimat berikut.","（　）ですか。",[
  "必要[ひつよう]",
  "もちろん",
  "要[い]る",
  "大丈夫[だいじょうぶ]"
],3,[
  "必要[ひつよう] bermakna “perlu”, bukan “tidak masalah; aman” yang diminta. Perhatikan konteks kalimat.",
  "もちろん bermakna “tentu saja”, bukan “tidak masalah; aman” yang diminta. Perhatikan konteks kalimat.",
  "要[い]る bermakna “memerlukan (benda)”, bukan “tidak masalah; aman” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 大丈夫[だいじょうぶ] untuk menyampaikan “tidak masalah; aman” dalam konteks contoh: Apakah kamu baik-baik saja?"
])),
  w("V435","tentu saja","Dalam konteks perjalanan dan persiapan, もちろん memberi keterangan “tentu saja”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","はい、もちろんです。","Ya, tentu saja.",q("Apa makna kata atau ungkapan berikut?","もちろん",[
  "belum; masih",
  "sudah; lagi",
  "pertama-tama",
  "tentu saja"
],3,[
  "“belum; masih” adalah makna まだ, bukan もちろん.",
  "“sudah; lagi” adalah makna もう, bukan もちろん.",
  "“pertama-tama” adalah makna まず, bukan もちろん.",
  "Tepat. もちろん pada konteks ini berarti “tentu saja”."
]),q("Pilih kata yang tepat untuk makna “tentu saja” dalam kalimat berikut.","はい、（　）です。",[
  "もちろん",
  "まだ",
  "もう",
  "まず"
],0,[
  "Tepat. Gunakan もちろん untuk menyampaikan “tentu saja” dalam konteks contoh: Ya, tentu saja.",
  "まだ bermakna “belum; masih”, bukan “tentu saja” yang diminta. Perhatikan konteks kalimat.",
  "もう bermakna “sudah; lagi”, bukan “tentu saja” yang diminta. Perhatikan konteks kalimat.",
  "まず bermakna “pertama-tama”, bukan “tentu saja” yang diminta. Perhatikan konteks kalimat."
])),
  w("V436","belum; masih","Dalam konteks perjalanan dan persiapan, まだ memberi keterangan “belum; masih”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","まだ宿題[しゅくだい]が終[お]わっていません。","Pekerjaan rumah saya belum selesai.",q("Apa makna kata atau ungkapan berikut?","まだ",[
  "belum; masih",
  "tentu saja",
  "sudah; lagi",
  "pertama-tama"
],0,[
  "Tepat. まだ pada konteks ini berarti “belum; masih”.",
  "“tentu saja” adalah makna もちろん, bukan まだ.",
  "“sudah; lagi” adalah makna もう, bukan まだ.",
  "“pertama-tama” adalah makna まず, bukan まだ."
]),q("Pilih kata yang tepat untuk makna “belum; masih” dalam kalimat berikut.","（　）宿題[しゅくだい]が終[お]わっていません。",[
  "もちろん",
  "まだ",
  "もう",
  "まず"
],1,[
  "もちろん bermakna “tentu saja”, bukan “belum; masih” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan まだ untuk menyampaikan “belum; masih” dalam konteks contoh: Pekerjaan rumah saya belum selesai.",
  "もう bermakna “sudah; lagi”, bukan “belum; masih” yang diminta. Perhatikan konteks kalimat.",
  "まず bermakna “pertama-tama”, bukan “belum; masih” yang diminta. Perhatikan konteks kalimat."
])),
  w("V437","sudah; lagi","Dalam konteks perjalanan dan persiapan, もう memberi keterangan “sudah; lagi”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","もう準備[じゅんび]しました。","Saya sudah bersiap.",q("Apa makna kata atau ungkapan berikut?","もう",[
  "belum; masih",
  "sudah; lagi",
  "pertama-tama",
  "tentu saja"
],1,[
  "“belum; masih” adalah makna まだ, bukan もう.",
  "Tepat. もう pada konteks ini berarti “sudah; lagi”.",
  "“pertama-tama” adalah makna まず, bukan もう.",
  "“tentu saja” adalah makna もちろん, bukan もう."
]),q("Pilih kata yang tepat untuk makna “sudah; lagi” dalam kalimat berikut.","（　）準備[じゅんび]しました。",[
  "まだ",
  "まず",
  "もう",
  "もちろん"
],2,[
  "まだ bermakna “belum; masih”, bukan “sudah; lagi” yang diminta. Perhatikan konteks kalimat.",
  "まず bermakna “pertama-tama”, bukan “sudah; lagi” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan もう untuk menyampaikan “sudah; lagi” dalam konteks contoh: Saya sudah bersiap.",
  "もちろん bermakna “tentu saja”, bukan “sudah; lagi” yang diminta. Perhatikan konteks kalimat."
])),
  w("V438","pertama-tama","Dalam konteks perjalanan dan persiapan, まず memberi keterangan “pertama-tama”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","まず地図[ちず]を見[み]ます。","Pertama-tama saya melihat peta.",q("Apa makna kata atau ungkapan berikut?","まず",[
  "sudah; lagi",
  "berikutnya",
  "pertama-tama",
  "belum; masih"
],2,[
  "“sudah; lagi” adalah makna もう, bukan まず.",
  "“berikutnya” adalah makna 次[つぎ], bukan まず.",
  "Tepat. まず pada konteks ini berarti “pertama-tama”.",
  "“belum; masih” adalah makna まだ, bukan まず."
]),q("Pilih kata yang tepat untuk makna “pertama-tama” dalam kalimat berikut.","（　）地図[ちず]を見[み]ます。",[
  "もう",
  "次[つぎ]",
  "まだ",
  "まず"
],3,[
  "もう bermakna “sudah; lagi”, bukan “pertama-tama” yang diminta. Perhatikan konteks kalimat.",
  "次[つぎ] bermakna “berikutnya”, bukan “pertama-tama” yang diminta. Perhatikan konteks kalimat.",
  "まだ bermakna “belum; masih”, bukan “pertama-tama” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan まず untuk menyampaikan “pertama-tama” dalam konteks contoh: Pertama-tama saya melihat peta."
])),
  w("V439","berikutnya","Dalam konteks perjalanan dan persiapan, 次[つぎ] memberi keterangan “berikutnya”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","次[つぎ]はどこへ行[い]きますか。","Berikutnya kita pergi ke mana?",q("Apa makna kata atau ungkapan berikut?","次[つぎ]",[
  "pertama-tama",
  "sudah; lagi",
  "belum; masih",
  "berikutnya"
],3,[
  "“pertama-tama” adalah makna まず, bukan 次[つぎ].",
  "“sudah; lagi” adalah makna もう, bukan 次[つぎ].",
  "“belum; masih” adalah makna まだ, bukan 次[つぎ].",
  "Tepat. 次[つぎ] pada konteks ini berarti “berikutnya”."
]),q("Pilih kata yang tepat untuk makna “berikutnya” dalam kalimat berikut.","（　）はどこへ行[い]きますか。",[
  "次[つぎ]",
  "まず",
  "もう",
  "まだ"
],0,[
  "Tepat. Gunakan 次[つぎ] untuk menyampaikan “berikutnya” dalam konteks contoh: Berikutnya kita pergi ke mana?",
  "まず bermakna “pertama-tama”, bukan “berikutnya” yang diminta. Perhatikan konteks kalimat.",
  "もう bermakna “sudah; lagi”, bukan “berikutnya” yang diminta. Perhatikan konteks kalimat.",
  "まだ bermakna “belum; masih”, bukan “berikutnya” yang diminta. Perhatikan konteks kalimat."
])),
  w("V440","terakhir; akhir","Kata “terakhir; akhir” digunakan dalam tema perjalanan dan persiapan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","最後[さいご]に写真[しゃしん]を撮[と]ります。","Terakhir, kita memotret.",q("Apa makna kata atau ungkapan berikut?","最後[さいご]",[
  "terakhir; akhir",
  "cuaca",
  "udara",
  "langit"
],0,[
  "Tepat. 最後[さいご] pada konteks ini berarti “terakhir; akhir”.",
  "“cuaca” adalah makna 天気[てんき], bukan 最後[さいご].",
  "“udara” adalah makna 空気[くうき], bukan 最後[さいご].",
  "“langit” adalah makna 空[そら], bukan 最後[さいご]."
]),q("Pilih kata yang tepat untuk makna “terakhir; akhir” dalam kalimat berikut.","（　）に写真[しゃしん]を撮[と]ります。",[
  "天気[てんき]",
  "最後[さいご]",
  "空気[くうき]",
  "空[そら]"
],1,[
  "天気[てんき] bermakna “cuaca”, bukan “terakhir; akhir” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 最後[さいご] untuk menyampaikan “terakhir; akhir” dalam konteks contoh: Terakhir, kita memotret.",
  "空気[くうき] bermakna “udara”, bukan “terakhir; akhir” yang diminta. Perhatikan konteks kalimat.",
  "空[そら] bermakna “langit”, bukan “terakhir; akhir” yang diminta. Perhatikan konteks kalimat."
])),
],kanji:[
  k("K051","tahun","Kanji 年 bermakna dasar “tahun”. Bacaan on yang dicatat dalam inventaris: ネン; kun: とし. Dalam 年上 digunakan bacaan としうえ; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "年上",
    "reading": "としうえ",
    "ja": "兄[あに]は私[わたし]より年上[としうえ]です。",
    "translation": "Kakak laki-laki saya lebih tua daripada saya."
  },
  {
    "word": "去年",
    "reading": "きょねん",
    "ja": "去年[きょねん]、日本[にほん]へ行[い]きました。",
    "translation": "Tahun lalu saya pergi ke Jepang."
  }
],q("Apa makna dasar kanji ini?","年",[
  "sekarang",
  "gunung",
  "sungai",
  "tahun"
],3,[
  "“sekarang” lebih sesuai untuk kanji 今, bukan 年.",
  "“gunung” lebih sesuai untuk kanji 山, bukan 年.",
  "“sungai” lebih sesuai untuk kanji 川, bukan 年.",
  "Tepat, makna dasar 年 adalah “tahun”. Makna kata utuh tetap mengikuti konteks."
]),q("Pilih bacaan kata berikut.","年上",[
  "としうえ",
  "きょう",
  "やま",
  "かわ"
],0,[
  "Tepat. Kata 年上 dibaca としうえ. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan きょう dipakai untuk 今日 pada materi unit ini, bukan untuk 年上.",
  "Bacaan やま dipakai untuk 山 pada materi unit ini, bukan untuk 年上.",
  "Bacaan かわ dipakai untuk 川 pada materi unit ini, bukan untuk 年上."
])),
  k("K052","sekarang","Kanji 今 bermakna dasar “sekarang”. Bacaan on yang dicatat dalam inventaris: コン; kun: いま. Dalam 今日 digunakan bacaan きょう; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "今日",
    "reading": "きょう",
    "ja": "今日[きょう]、図書館[としょかん]へ行[い]きます。",
    "translation": "Hari ini, saya pergi ke perpustakaan."
  },
  {
    "word": "今月",
    "reading": "こんげつ",
    "ja": "今月[こんげつ]は忙[いそが]しいです。",
    "translation": "Bulan ini saya sibuk."
  }
],q("Apa makna dasar kanji ini?","今",[
  "sekarang",
  "tahun",
  "gunung",
  "sungai"
],0,[
  "Tepat, makna dasar 今 adalah “sekarang”. Makna kata utuh tetap mengikuti konteks.",
  "“tahun” lebih sesuai untuk kanji 年, bukan 今.",
  "“gunung” lebih sesuai untuk kanji 山, bukan 今.",
  "“sungai” lebih sesuai untuk kanji 川, bukan 今."
]),q("Pilih bacaan kata berikut.","今日",[
  "としうえ",
  "きょう",
  "やま",
  "かわ"
],1,[
  "Bacaan としうえ dipakai untuk 年上 pada materi unit ini, bukan untuk 今日.",
  "Tepat. Kata 今日 dibaca きょう. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan やま dipakai untuk 山 pada materi unit ini, bukan untuk 今日.",
  "Bacaan かわ dipakai untuk 川 pada materi unit ini, bukan untuk 今日."
])),
  k("K053","gunung","Kanji 山 bermakna dasar “gunung”. Bacaan on yang dicatat dalam inventaris: サン; kun: やま. Dalam 山 digunakan bacaan やま; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "山",
    "reading": "やま",
    "ja": "山[やま]に行[い]きたいです。",
    "translation": "Saya ingin pergi ke gunung."
  },
  {
    "word": "山",
    "reading": "やま",
    "ja": "山[やま]に行[い]きたいです。",
    "translation": "Saya ingin pergi ke gunung."
  }
],q("Apa makna dasar kanji ini?","山",[
  "tahun",
  "gunung",
  "sekarang",
  "sungai"
],1,[
  "“tahun” lebih sesuai untuk kanji 年, bukan 山.",
  "Tepat, makna dasar 山 adalah “gunung”. Makna kata utuh tetap mengikuti konteks.",
  "“sekarang” lebih sesuai untuk kanji 今, bukan 山.",
  "“sungai” lebih sesuai untuk kanji 川, bukan 山."
]),q("Pilih bacaan kata berikut.","山",[
  "としうえ",
  "きょう",
  "やま",
  "かわ"
],2,[
  "Bacaan としうえ dipakai untuk 年上 pada materi unit ini, bukan untuk 山.",
  "Bacaan きょう dipakai untuk 今日 pada materi unit ini, bukan untuk 山.",
  "Tepat. Kata 山 dibaca やま. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan かわ dipakai untuk 川 pada materi unit ini, bukan untuk 山."
])),
  k("K054","sungai","Kanji 川 bermakna dasar “sungai”. Bacaan on yang dicatat dalam inventaris: セン; kun: かわ. Dalam 川 digunakan bacaan かわ; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "川",
    "reading": "かわ",
    "ja": "川[かわ]に行[い]きたいです。",
    "translation": "Saya ingin pergi ke sungai."
  },
  {
    "word": "川",
    "reading": "かわ",
    "ja": "川[かわ]に行[い]きたいです。",
    "translation": "Saya ingin pergi ke sungai."
  }
],q("Apa makna dasar kanji ini?","川",[
  "tahun",
  "sekarang",
  "sungai",
  "gunung"
],2,[
  "“tahun” lebih sesuai untuk kanji 年, bukan 川.",
  "“sekarang” lebih sesuai untuk kanji 今, bukan 川.",
  "Tepat, makna dasar 川 adalah “sungai”. Makna kata utuh tetap mengikuti konteks.",
  "“gunung” lebih sesuai untuk kanji 山, bukan 川."
]),q("Pilih bacaan kata berikut.","川",[
  "としうえ",
  "きょう",
  "やま",
  "かわ"
],3,[
  "Bacaan としうえ dipakai untuk 年上 pada materi unit ini, bukan untuk 川.",
  "Bacaan きょう dipakai untuk 今日 pada materi unit ini, bukan untuk 川.",
  "Bacaan やま dipakai untuk 山 pada materi unit ini, bukan untuk 川.",
  "Tepat. Kata 川 dibaca かわ. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu."
])),
  k("K055","sebelum; di depan","Kanji 先 bermakna dasar “sebelum; di depan”. Bacaan on yang dicatat dalam inventaris: セン; kun: さき. Dalam 先生 digunakan bacaan せんせい; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "先生",
    "reading": "せんせい",
    "ja": "先生[せんせい]が来[き]ます。",
    "translation": "Guru datang."
  },
  {
    "word": "先月",
    "reading": "せんげつ",
    "ja": "先月[せんげつ]、大阪[おおさか]へ行[い]きました。",
    "translation": "Bulan lalu saya pergi ke Osaka."
  }
],q("Apa makna dasar kanji ini?","先",[
  "tahun",
  "sekarang",
  "gunung",
  "sebelum; di depan"
],3,[
  "“tahun” lebih sesuai untuk kanji 年, bukan 先.",
  "“sekarang” lebih sesuai untuk kanji 今, bukan 先.",
  "“gunung” lebih sesuai untuk kanji 山, bukan 先.",
  "Tepat, makna dasar 先 adalah “sebelum; di depan”. Makna kata utuh tetap mengikuti konteks."
]),q("Pilih bacaan kata berikut.","先生",[
  "せんせい",
  "としうえ",
  "きょう",
  "やま"
],0,[
  "Tepat. Kata 先生 dibaca せんせい. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan としうえ dipakai untuk 年上 pada materi unit ini, bukan untuk 先生.",
  "Bacaan きょう dipakai untuk 今日 pada materi unit ini, bukan untuk 先生.",
  "Bacaan やま dipakai untuk 山 pada materi unit ini, bukan untuk 先生."
])),
]};
