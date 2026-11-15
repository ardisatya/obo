// Obo • JLPT N5 • Unit 18. Structured as the supplied u01.mjs.
// Source IDs and readings: JLPT N5 Canonical Content Inventory v1.0.
// Indonesian explanations and exercises are newly authored; QA checks are structural.
const q=(prompt,stem,options,answer,feedback)=>({prompt,stem,options,answer,feedback});
const w=(id,meaning,usage,ja,translation,...questions)=>({id,meaning,usage,examples:[{ja,translation}],questions});
const k=(id,meaning,usage,examples,...questions)=>({id,meaning,usage,examples,questions});
export default {readyUnits:["U18"],vocabulary:[
  w("V681","musim","Kata “musim” digunakan dalam tema musim, cuaca, dan perbandingan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","日本[にほん]には四[よっ]つの季節[きせつ]があります。","Di Jepang ada empat musim.",q("Apa makna kata atau ungkapan berikut?","季節[きせつ]",[
  "musim semi",
  "musim",
  "musim panas",
  "musim gugur"
],1,[
  "“musim semi” adalah makna 春[はる], bukan 季節[きせつ].",
  "Tepat. 季節[きせつ] pada konteks ini berarti “musim”.",
  "“musim panas” adalah makna 夏[なつ], bukan 季節[きせつ].",
  "“musim gugur” adalah makna 秋[あき], bukan 季節[きせつ]."
]),q("Pilih kata yang tepat untuk makna “musim” dalam kalimat berikut.","日本[にほん]には四[よっ]つの（　）があります。",[
  "春[はる]",
  "夏[なつ]",
  "季節[きせつ]",
  "秋[あき]"
],2,[
  "春[はる] bermakna “musim semi”, bukan “musim” yang diminta. Perhatikan konteks kalimat.",
  "夏[なつ] bermakna “musim panas”, bukan “musim” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 季節[きせつ] untuk menyampaikan “musim” dalam konteks contoh: Di Jepang ada empat musim.",
  "秋[あき] bermakna “musim gugur”, bukan “musim” yang diminta. Perhatikan konteks kalimat."
])),
  w("V682","musim semi","Kata “musim semi” digunakan dalam tema musim, cuaca, dan perbandingan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","春[はる]は暖[あたた]かいです。","Musim semi hangat.",q("Apa makna kata atau ungkapan berikut?","春[はる]",[
  "musim",
  "musim panas",
  "musim semi",
  "musim gugur"
],2,[
  "“musim” adalah makna 季節[きせつ], bukan 春[はる].",
  "“musim panas” adalah makna 夏[なつ], bukan 春[はる].",
  "Tepat. 春[はる] pada konteks ini berarti “musim semi”.",
  "“musim gugur” adalah makna 秋[あき], bukan 春[はる]."
]),q("Pilih kata yang tepat untuk makna “musim semi” dalam kalimat berikut.","（　）は暖[あたた]かいです。",[
  "季節[きせつ]",
  "夏[なつ]",
  "秋[あき]",
  "春[はる]"
],3,[
  "季節[きせつ] bermakna “musim”, bukan “musim semi” yang diminta. Perhatikan konteks kalimat.",
  "夏[なつ] bermakna “musim panas”, bukan “musim semi” yang diminta. Perhatikan konteks kalimat.",
  "秋[あき] bermakna “musim gugur”, bukan “musim semi” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 春[はる] untuk menyampaikan “musim semi” dalam konteks contoh: Musim semi hangat."
])),
  w("V683","musim panas","Kata “musim panas” digunakan dalam tema musim, cuaca, dan perbandingan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","夏[なつ]は暑[あつ]いです。","Musim panas terasa panas.",q("Apa makna kata atau ungkapan berikut?","夏[なつ]",[
  "musim semi",
  "musim gugur",
  "musim",
  "musim panas"
],3,[
  "“musim semi” adalah makna 春[はる], bukan 夏[なつ].",
  "“musim gugur” adalah makna 秋[あき], bukan 夏[なつ].",
  "“musim” adalah makna 季節[きせつ], bukan 夏[なつ].",
  "Tepat. 夏[なつ] pada konteks ini berarti “musim panas”."
]),q("Pilih kata yang tepat untuk makna “musim panas” dalam kalimat berikut.","（　）は暑[あつ]いです。",[
  "夏[なつ]",
  "春[はる]",
  "秋[あき]",
  "季節[きせつ]"
],0,[
  "Tepat. Gunakan 夏[なつ] untuk menyampaikan “musim panas” dalam konteks contoh: Musim panas terasa panas.",
  "春[はる] bermakna “musim semi”, bukan “musim panas” yang diminta. Perhatikan konteks kalimat.",
  "秋[あき] bermakna “musim gugur”, bukan “musim panas” yang diminta. Perhatikan konteks kalimat.",
  "季節[きせつ] bermakna “musim”, bukan “musim panas” yang diminta. Perhatikan konteks kalimat."
])),
  w("V684","musim gugur","Kata “musim gugur” digunakan dalam tema musim, cuaca, dan perbandingan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","秋[あき]は涼[すず]しいです。","Musim gugur sejuk.",q("Apa makna kata atau ungkapan berikut?","秋[あき]",[
  "musim gugur",
  "musim panas",
  "musim dingin",
  "musim semi"
],0,[
  "Tepat. 秋[あき] pada konteks ini berarti “musim gugur”.",
  "“musim panas” adalah makna 夏[なつ], bukan 秋[あき].",
  "“musim dingin” adalah makna 冬[ふゆ], bukan 秋[あき].",
  "“musim semi” adalah makna 春[はる], bukan 秋[あき]."
]),q("Pilih kata yang tepat untuk makna “musim gugur” dalam kalimat berikut.","（　）は涼[すず]しいです。",[
  "夏[なつ]",
  "秋[あき]",
  "冬[ふゆ]",
  "春[はる]"
],1,[
  "夏[なつ] bermakna “musim panas”, bukan “musim gugur” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 秋[あき] untuk menyampaikan “musim gugur” dalam konteks contoh: Musim gugur sejuk.",
  "冬[ふゆ] bermakna “musim dingin”, bukan “musim gugur” yang diminta. Perhatikan konteks kalimat.",
  "春[はる] bermakna “musim semi”, bukan “musim gugur” yang diminta. Perhatikan konteks kalimat."
])),
  w("V685","musim dingin","Kata “musim dingin” digunakan dalam tema musim, cuaca, dan perbandingan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","冬[ふゆ]は寒[さむ]いです。","Musim dingin terasa dingin.",q("Apa makna kata atau ungkapan berikut?","冬[ふゆ]",[
  "musim gugur",
  "musim dingin",
  "cuaca cerah",
  "musim panas"
],1,[
  "“musim gugur” adalah makna 秋[あき], bukan 冬[ふゆ].",
  "Tepat. 冬[ふゆ] pada konteks ini berarti “musim dingin”.",
  "“cuaca cerah” adalah makna 晴[は]れ, bukan 冬[ふゆ].",
  "“musim panas” adalah makna 夏[なつ], bukan 冬[ふゆ]."
]),q("Pilih kata yang tepat untuk makna “musim dingin” dalam kalimat berikut.","（　）は寒[さむ]いです。",[
  "秋[あき]",
  "晴[は]れ",
  "冬[ふゆ]",
  "夏[なつ]"
],2,[
  "秋[あき] bermakna “musim gugur”, bukan “musim dingin” yang diminta. Perhatikan konteks kalimat.",
  "晴[は]れ bermakna “cuaca cerah”, bukan “musim dingin” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 冬[ふゆ] untuk menyampaikan “musim dingin” dalam konteks contoh: Musim dingin terasa dingin.",
  "夏[なつ] bermakna “musim panas”, bukan “musim dingin” yang diminta. Perhatikan konteks kalimat."
])),
  w("V686","cuaca cerah","Kata “cuaca cerah” digunakan dalam tema musim, cuaca, dan perbandingan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","今日[きょう]は晴[は]れです。","Hari ini cerah.",q("Apa makna kata atau ungkapan berikut?","晴[は]れ",[
  "musim dingin",
  "cuaca berawan",
  "cuaca cerah",
  "musim gugur"
],2,[
  "“musim dingin” adalah makna 冬[ふゆ], bukan 晴[は]れ.",
  "“cuaca berawan” adalah makna 曇[くも]り, bukan 晴[は]れ.",
  "Tepat. 晴[は]れ pada konteks ini berarti “cuaca cerah”.",
  "“musim gugur” adalah makna 秋[あき], bukan 晴[は]れ."
]),q("Pilih kata yang tepat untuk makna “cuaca cerah” dalam kalimat berikut.","今日[きょう]は（　）です。",[
  "冬[ふゆ]",
  "曇[くも]り",
  "秋[あき]",
  "晴[は]れ"
],3,[
  "冬[ふゆ] bermakna “musim dingin”, bukan “cuaca cerah” yang diminta. Perhatikan konteks kalimat.",
  "曇[くも]り bermakna “cuaca berawan”, bukan “cuaca cerah” yang diminta. Perhatikan konteks kalimat.",
  "秋[あき] bermakna “musim gugur”, bukan “cuaca cerah” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 晴[は]れ untuk menyampaikan “cuaca cerah” dalam konteks contoh: Hari ini cerah."
])),
  w("V687","cuaca berawan","Kata “cuaca berawan” digunakan dalam tema musim, cuaca, dan perbandingan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","明日[あした]は曇[くも]りです。","Besok cuaca berawan.",q("Apa makna kata atau ungkapan berikut?","曇[くも]り",[
  "cuaca cerah",
  "hujan",
  "musim dingin",
  "cuaca berawan"
],3,[
  "“cuaca cerah” adalah makna 晴[は]れ, bukan 曇[くも]り.",
  "“hujan” adalah makna 雨[あめ], bukan 曇[くも]り.",
  "“musim dingin” adalah makna 冬[ふゆ], bukan 曇[くも]り.",
  "Tepat. 曇[くも]り pada konteks ini berarti “cuaca berawan”."
]),q("Pilih kata yang tepat untuk makna “cuaca berawan” dalam kalimat berikut.","明日[あした]は（　）です。",[
  "曇[くも]り",
  "晴[は]れ",
  "雨[あめ]",
  "冬[ふゆ]"
],0,[
  "Tepat. Gunakan 曇[くも]り untuk menyampaikan “cuaca berawan” dalam konteks contoh: Besok cuaca berawan.",
  "晴[は]れ bermakna “cuaca cerah”, bukan “cuaca berawan” yang diminta. Perhatikan konteks kalimat.",
  "雨[あめ] bermakna “hujan”, bukan “cuaca berawan” yang diminta. Perhatikan konteks kalimat.",
  "冬[ふゆ] bermakna “musim dingin”, bukan “cuaca berawan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V688","hujan","Kata “hujan” digunakan dalam tema musim, cuaca, dan perbandingan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","今日[きょう]は雨[あめ]です。","Hari ini hujan.",q("Apa makna kata atau ungkapan berikut?","雨[あめ]",[
  "hujan",
  "cuaca berawan",
  "salju",
  "cuaca cerah"
],0,[
  "Tepat. 雨[あめ] pada konteks ini berarti “hujan”.",
  "“cuaca berawan” adalah makna 曇[くも]り, bukan 雨[あめ].",
  "“salju” adalah makna 雪[ゆき], bukan 雨[あめ].",
  "“cuaca cerah” adalah makna 晴[は]れ, bukan 雨[あめ]."
]),q("Pilih kata yang tepat untuk makna “hujan” dalam kalimat berikut.","今日[きょう]は（　）です。",[
  "曇[くも]り",
  "雨[あめ]",
  "雪[ゆき]",
  "晴[は]れ"
],1,[
  "曇[くも]り bermakna “cuaca berawan”, bukan “hujan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 雨[あめ] untuk menyampaikan “hujan” dalam konteks contoh: Hari ini hujan.",
  "雪[ゆき] bermakna “salju”, bukan “hujan” yang diminta. Perhatikan konteks kalimat.",
  "晴[は]れ bermakna “cuaca cerah”, bukan “hujan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V689","salju","Kata “salju” digunakan dalam tema musim, cuaca, dan perbandingan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","冬[ふゆ]は雪[ゆき]が降[ふ]ります。","Pada musim dingin turun salju.",q("Apa makna kata atau ungkapan berikut?","雪[ゆき]",[
  "hujan",
  "salju",
  "angin",
  "cuaca berawan"
],1,[
  "“hujan” adalah makna 雨[あめ], bukan 雪[ゆき].",
  "Tepat. 雪[ゆき] pada konteks ini berarti “salju”.",
  "“angin” adalah makna 風[かぜ], bukan 雪[ゆき].",
  "“cuaca berawan” adalah makna 曇[くも]り, bukan 雪[ゆき]."
]),q("Pilih kata yang tepat untuk makna “salju” dalam kalimat berikut.","冬[ふゆ]は（　）が降[ふ]ります。",[
  "雨[あめ]",
  "風[かぜ]",
  "雪[ゆき]",
  "曇[くも]り"
],2,[
  "雨[あめ] bermakna “hujan”, bukan “salju” yang diminta. Perhatikan konteks kalimat.",
  "風[かぜ] bermakna “angin”, bukan “salju” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 雪[ゆき] untuk menyampaikan “salju” dalam konteks contoh: Pada musim dingin turun salju.",
  "曇[くも]り bermakna “cuaca berawan”, bukan “salju” yang diminta. Perhatikan konteks kalimat."
])),
  w("V690","angin","Kata “angin” digunakan dalam tema musim, cuaca, dan perbandingan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","風[かぜ]が強[つよ]いです。","Anginnya kencang.",q("Apa makna kata atau ungkapan berikut?","風[かぜ]",[
  "salju",
  "awan",
  "angin",
  "hujan"
],2,[
  "“salju” adalah makna 雪[ゆき], bukan 風[かぜ].",
  "“awan” adalah makna 雲[くも], bukan 風[かぜ].",
  "Tepat. 風[かぜ] pada konteks ini berarti “angin”.",
  "“hujan” adalah makna 雨[あめ], bukan 風[かぜ]."
]),q("Pilih kata yang tepat untuk makna “angin” dalam kalimat berikut.","（　）が強[つよ]いです。",[
  "雪[ゆき]",
  "雲[くも]",
  "雨[あめ]",
  "風[かぜ]"
],3,[
  "雪[ゆき] bermakna “salju”, bukan “angin” yang diminta. Perhatikan konteks kalimat.",
  "雲[くも] bermakna “awan”, bukan “angin” yang diminta. Perhatikan konteks kalimat.",
  "雨[あめ] bermakna “hujan”, bukan “angin” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 風[かぜ] untuk menyampaikan “angin” dalam konteks contoh: Anginnya kencang."
])),
  w("V691","awan","Kata “awan” digunakan dalam tema musim, cuaca, dan perbandingan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","空[そら]に雲[くも]があります。","Ada awan di langit.",q("Apa makna kata atau ungkapan berikut?","雲[くも]",[
  "angin",
  "matahari",
  "salju",
  "awan"
],3,[
  "“angin” adalah makna 風[かぜ], bukan 雲[くも].",
  "“matahari” adalah makna 太陽[たいよう], bukan 雲[くも].",
  "“salju” adalah makna 雪[ゆき], bukan 雲[くも].",
  "Tepat. 雲[くも] pada konteks ini berarti “awan”."
]),q("Pilih kata yang tepat untuk makna “awan” dalam kalimat berikut.","空[そら]に（　）があります。",[
  "雲[くも]",
  "風[かぜ]",
  "太陽[たいよう]",
  "雪[ゆき]"
],0,[
  "Tepat. Gunakan 雲[くも] untuk menyampaikan “awan” dalam konteks contoh: Ada awan di langit.",
  "風[かぜ] bermakna “angin”, bukan “awan” yang diminta. Perhatikan konteks kalimat.",
  "太陽[たいよう] bermakna “matahari”, bukan “awan” yang diminta. Perhatikan konteks kalimat.",
  "雪[ゆき] bermakna “salju”, bukan “awan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V692","matahari","Kata “matahari” digunakan dalam tema musim, cuaca, dan perbandingan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","太陽[たいよう]が見[み]えます。","Matahari terlihat.",q("Apa makna kata atau ungkapan berikut?","太陽[たいよう]",[
  "matahari",
  "awan",
  "bulan",
  "angin"
],0,[
  "Tepat. 太陽[たいよう] pada konteks ini berarti “matahari”.",
  "“awan” adalah makna 雲[くも], bukan 太陽[たいよう].",
  "“bulan” adalah makna 月[つき], bukan 太陽[たいよう].",
  "“angin” adalah makna 風[かぜ], bukan 太陽[たいよう]."
]),q("Pilih kata yang tepat untuk makna “matahari” dalam kalimat berikut.","（　）が見[み]えます。",[
  "雲[くも]",
  "太陽[たいよう]",
  "月[つき]",
  "風[かぜ]"
],1,[
  "雲[くも] bermakna “awan”, bukan “matahari” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 太陽[たいよう] untuk menyampaikan “matahari” dalam konteks contoh: Matahari terlihat.",
  "月[つき] bermakna “bulan”, bukan “matahari” yang diminta. Perhatikan konteks kalimat.",
  "風[かぜ] bermakna “angin”, bukan “matahari” yang diminta. Perhatikan konteks kalimat."
])),
  w("V693","bulan","Kata “bulan” digunakan dalam tema musim, cuaca, dan perbandingan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","夜[よる]、月[つき]が見[み]えます。","Pada malam hari bulan terlihat.",q("Apa makna kata atau ungkapan berikut?","月[つき]",[
  "matahari",
  "bulan",
  "bintang",
  "awan"
],1,[
  "“matahari” adalah makna 太陽[たいよう], bukan 月[つき].",
  "Tepat. 月[つき] pada konteks ini berarti “bulan”.",
  "“bintang” adalah makna 星[ほし], bukan 月[つき].",
  "“awan” adalah makna 雲[くも], bukan 月[つき]."
]),q("Pilih kata yang tepat untuk makna “bulan” dalam kalimat berikut.","夜[よる]、（　）が見[み]えます。",[
  "太陽[たいよう]",
  "星[ほし]",
  "月[つき]",
  "雲[くも]"
],2,[
  "太陽[たいよう] bermakna “matahari”, bukan “bulan” yang diminta. Perhatikan konteks kalimat.",
  "星[ほし] bermakna “bintang”, bukan “bulan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 月[つき] untuk menyampaikan “bulan” dalam konteks contoh: Pada malam hari bulan terlihat.",
  "雲[くも] bermakna “awan”, bukan “bulan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V694","bintang","Kata “bintang” digunakan dalam tema musim, cuaca, dan perbandingan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","空[そら]に星[ほし]が見[み]えます。","Bintang terlihat di langit.",q("Apa makna kata atau ungkapan berikut?","星[ほし]",[
  "bulan",
  "matahari",
  "bintang",
  "awan"
],2,[
  "“bulan” adalah makna 月[つき], bukan 星[ほし].",
  "“matahari” adalah makna 太陽[たいよう], bukan 星[ほし].",
  "Tepat. 星[ほし] pada konteks ini berarti “bintang”.",
  "“awan” adalah makna 雲[くも], bukan 星[ほし]."
]),q("Pilih kata yang tepat untuk makna “bintang” dalam kalimat berikut.","空[そら]に（　）が見[み]えます。",[
  "月[つき]",
  "太陽[たいよう]",
  "雲[くも]",
  "星[ほし]"
],3,[
  "月[つき] bermakna “bulan”, bukan “bintang” yang diminta. Perhatikan konteks kalimat.",
  "太陽[たいよう] bermakna “matahari”, bukan “bintang” yang diminta. Perhatikan konteks kalimat.",
  "雲[くも] bermakna “awan”, bukan “bintang” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 星[ほし] untuk menyampaikan “bintang” dalam konteks contoh: Bintang terlihat di langit."
])),
  w("V695","panas (cuaca)","暑[あつ]い menerangkan sifat atau keadaan. Dalam predikat sopan Nは暑[あつ]いです, kata sifat い tidak kehilangan akhiran い.","今日[きょう]は暑[あつ]いです。","Hari ini panas (cuaca).",q("Apa makna kata atau ungkapan berikut?","暑[あつ]い",[
  "dingin (cuaca)",
  "hangat",
  "sejuk",
  "panas (cuaca)"
],3,[
  "“dingin (cuaca)” adalah makna 寒[さむ]い, bukan 暑[あつ]い.",
  "“hangat” adalah makna 暖[あたた]かい, bukan 暑[あつ]い.",
  "“sejuk” adalah makna 涼[すず]しい, bukan 暑[あつ]い.",
  "Tepat. 暑[あつ]い pada konteks ini berarti “panas (cuaca)”."
]),q("Pilih kata yang tepat untuk makna “panas (cuaca)” dalam kalimat berikut.","今日[きょう]は（　）です。",[
  "暑[あつ]い",
  "寒[さむ]い",
  "暖[あたた]かい",
  "涼[すず]しい"
],0,[
  "Tepat. Gunakan 暑[あつ]い untuk menyampaikan “panas (cuaca)” dalam konteks contoh: Hari ini panas (cuaca).",
  "寒[さむ]い bermakna “dingin (cuaca)”, bukan “panas (cuaca)” yang diminta. Perhatikan konteks kalimat.",
  "暖[あたた]かい bermakna “hangat”, bukan “panas (cuaca)” yang diminta. Perhatikan konteks kalimat.",
  "涼[すず]しい bermakna “sejuk”, bukan “panas (cuaca)” yang diminta. Perhatikan konteks kalimat."
])),
  w("V696","dingin (cuaca)","寒[さむ]い menerangkan sifat atau keadaan. Dalam predikat sopan Nは寒[さむ]いです, kata sifat い tidak kehilangan akhiran い.","今日[きょう]は寒[さむ]いです。","Hari ini dingin (cuaca).",q("Apa makna kata atau ungkapan berikut?","寒[さむ]い",[
  "dingin (cuaca)",
  "panas (cuaca)",
  "hangat",
  "sejuk"
],0,[
  "Tepat. 寒[さむ]い pada konteks ini berarti “dingin (cuaca)”.",
  "“panas (cuaca)” adalah makna 暑[あつ]い, bukan 寒[さむ]い.",
  "“hangat” adalah makna 暖[あたた]かい, bukan 寒[さむ]い.",
  "“sejuk” adalah makna 涼[すず]しい, bukan 寒[さむ]い."
]),q("Pilih kata yang tepat untuk makna “dingin (cuaca)” dalam kalimat berikut.","今日[きょう]は（　）です。",[
  "暑[あつ]い",
  "寒[さむ]い",
  "暖[あたた]かい",
  "涼[すず]しい"
],1,[
  "暑[あつ]い bermakna “panas (cuaca)”, bukan “dingin (cuaca)” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 寒[さむ]い untuk menyampaikan “dingin (cuaca)” dalam konteks contoh: Hari ini dingin (cuaca).",
  "暖[あたた]かい bermakna “hangat”, bukan “dingin (cuaca)” yang diminta. Perhatikan konteks kalimat.",
  "涼[すず]しい bermakna “sejuk”, bukan “dingin (cuaca)” yang diminta. Perhatikan konteks kalimat."
])),
  w("V697","hangat","暖[あたた]かい menerangkan sifat atau keadaan. Dalam predikat sopan Nは暖[あたた]かいです, kata sifat い tidak kehilangan akhiran い.","今日[きょう]は暖[あたた]かいです。","Hari ini hangat.",q("Apa makna kata atau ungkapan berikut?","暖[あたた]かい",[
  "dingin (cuaca)",
  "hangat",
  "sejuk",
  "panas (cuaca)"
],1,[
  "“dingin (cuaca)” adalah makna 寒[さむ]い, bukan 暖[あたた]かい.",
  "Tepat. 暖[あたた]かい pada konteks ini berarti “hangat”.",
  "“sejuk” adalah makna 涼[すず]しい, bukan 暖[あたた]かい.",
  "“panas (cuaca)” adalah makna 暑[あつ]い, bukan 暖[あたた]かい."
]),q("Pilih kata yang tepat untuk makna “hangat” dalam kalimat berikut.","今日[きょう]は（　）です。",[
  "寒[さむ]い",
  "涼[すず]しい",
  "暖[あたた]かい",
  "暑[あつ]い"
],2,[
  "寒[さむ]い bermakna “dingin (cuaca)”, bukan “hangat” yang diminta. Perhatikan konteks kalimat.",
  "涼[すず]しい bermakna “sejuk”, bukan “hangat” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 暖[あたた]かい untuk menyampaikan “hangat” dalam konteks contoh: Hari ini hangat.",
  "暑[あつ]い bermakna “panas (cuaca)”, bukan “hangat” yang diminta. Perhatikan konteks kalimat."
])),
  w("V698","sejuk","涼[すず]しい menerangkan sifat atau keadaan. Dalam predikat sopan Nは涼[すず]しいです, kata sifat い tidak kehilangan akhiran い.","今日[きょう]は涼[すず]しいです。","Hari ini sejuk.",q("Apa makna kata atau ungkapan berikut?","涼[すず]しい",[
  "hangat",
  "panas (sentuhan)",
  "sejuk",
  "dingin (cuaca)"
],2,[
  "“hangat” adalah makna 暖[あたた]かい, bukan 涼[すず]しい.",
  "“panas (sentuhan)” adalah makna 熱[あつ]い, bukan 涼[すず]しい.",
  "Tepat. 涼[すず]しい pada konteks ini berarti “sejuk”.",
  "“dingin (cuaca)” adalah makna 寒[さむ]い, bukan 涼[すず]しい."
]),q("Pilih kata yang tepat untuk makna “sejuk” dalam kalimat berikut.","今日[きょう]は（　）です。",[
  "暖[あたた]かい",
  "熱[あつ]い",
  "寒[さむ]い",
  "涼[すず]しい"
],3,[
  "暖[あたた]かい bermakna “hangat”, bukan “sejuk” yang diminta. Perhatikan konteks kalimat.",
  "熱[あつ]い bermakna “panas (sentuhan)”, bukan “sejuk” yang diminta. Perhatikan konteks kalimat.",
  "寒[さむ]い bermakna “dingin (cuaca)”, bukan “sejuk” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 涼[すず]しい untuk menyampaikan “sejuk” dalam konteks contoh: Hari ini sejuk."
])),
  w("V699","panas (sentuhan)","熱[あつ]い menerangkan sifat atau keadaan. Dalam predikat sopan Nは熱[あつ]いです, kata sifat い tidak kehilangan akhiran い.","このお茶[ちゃ]は熱[あつ]いです。","Teh ini panas (sentuhan).",q("Apa makna kata atau ungkapan berikut?","熱[あつ]い",[
  "sejuk",
  "dingin (sentuhan)",
  "hangat",
  "panas (sentuhan)"
],3,[
  "“sejuk” adalah makna 涼[すず]しい, bukan 熱[あつ]い.",
  "“dingin (sentuhan)” adalah makna 冷[つめ]たい, bukan 熱[あつ]い.",
  "“hangat” adalah makna 暖[あたた]かい, bukan 熱[あつ]い.",
  "Tepat. 熱[あつ]い pada konteks ini berarti “panas (sentuhan)”."
]),q("Pilih kata yang tepat untuk makna “panas (sentuhan)” dalam kalimat berikut.","このお茶[ちゃ]は（　）です。",[
  "熱[あつ]い",
  "涼[すず]しい",
  "冷[つめ]たい",
  "暖[あたた]かい"
],0,[
  "Tepat. Gunakan 熱[あつ]い untuk menyampaikan “panas (sentuhan)” dalam konteks contoh: Teh ini panas (sentuhan).",
  "涼[すず]しい bermakna “sejuk”, bukan “panas (sentuhan)” yang diminta. Perhatikan konteks kalimat.",
  "冷[つめ]たい bermakna “dingin (sentuhan)”, bukan “panas (sentuhan)” yang diminta. Perhatikan konteks kalimat.",
  "暖[あたた]かい bermakna “hangat”, bukan “panas (sentuhan)” yang diminta. Perhatikan konteks kalimat."
])),
  w("V700","dingin (sentuhan)","冷[つめ]たい menerangkan sifat atau keadaan. Dalam predikat sopan Nは冷[つめ]たいです, kata sifat い tidak kehilangan akhiran い.","この水[みず]は冷[つめ]たいです。","Air ini dingin (sentuhan).",q("Apa makna kata atau ungkapan berikut?","冷[つめ]たい",[
  "dingin (sentuhan)",
  "panas (sentuhan)",
  "terang",
  "sejuk"
],0,[
  "Tepat. 冷[つめ]たい pada konteks ini berarti “dingin (sentuhan)”.",
  "“panas (sentuhan)” adalah makna 熱[あつ]い, bukan 冷[つめ]たい.",
  "“terang” adalah makna 明[あか]るい, bukan 冷[つめ]たい.",
  "“sejuk” adalah makna 涼[すず]しい, bukan 冷[つめ]たい."
]),q("Pilih kata yang tepat untuk makna “dingin (sentuhan)” dalam kalimat berikut.","この水[みず]は（　）です。",[
  "熱[あつ]い",
  "冷[つめ]たい",
  "明[あか]るい",
  "涼[すず]しい"
],1,[
  "熱[あつ]い bermakna “panas (sentuhan)”, bukan “dingin (sentuhan)” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 冷[つめ]たい untuk menyampaikan “dingin (sentuhan)” dalam konteks contoh: Air ini dingin (sentuhan).",
  "明[あか]るい bermakna “terang”, bukan “dingin (sentuhan)” yang diminta. Perhatikan konteks kalimat.",
  "涼[すず]しい bermakna “sejuk”, bukan “dingin (sentuhan)” yang diminta. Perhatikan konteks kalimat."
])),
  w("V701","terang","明[あか]るい menerangkan sifat atau keadaan. Dalam predikat sopan Nは明[あか]るいです, kata sifat い tidak kehilangan akhiran い.","この部屋[へや]は明[あか]るいです。","Kamar ini terang.",q("Apa makna kata atau ungkapan berikut?","明[あか]るい",[
  "dingin (sentuhan)",
  "terang",
  "gelap",
  "panas (sentuhan)"
],1,[
  "“dingin (sentuhan)” adalah makna 冷[つめ]たい, bukan 明[あか]るい.",
  "Tepat. 明[あか]るい pada konteks ini berarti “terang”.",
  "“gelap” adalah makna 暗[くら]い, bukan 明[あか]るい.",
  "“panas (sentuhan)” adalah makna 熱[あつ]い, bukan 明[あか]るい."
]),q("Pilih kata yang tepat untuk makna “terang” dalam kalimat berikut.","この部屋[へや]は（　）です。",[
  "冷[つめ]たい",
  "暗[くら]い",
  "明[あか]るい",
  "熱[あつ]い"
],2,[
  "冷[つめ]たい bermakna “dingin (sentuhan)”, bukan “terang” yang diminta. Perhatikan konteks kalimat.",
  "暗[くら]い bermakna “gelap”, bukan “terang” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 明[あか]るい untuk menyampaikan “terang” dalam konteks contoh: Kamar ini terang.",
  "熱[あつ]い bermakna “panas (sentuhan)”, bukan “terang” yang diminta. Perhatikan konteks kalimat."
])),
  w("V702","gelap","暗[くら]い menerangkan sifat atau keadaan. Dalam predikat sopan Nは暗[くら]いです, kata sifat い tidak kehilangan akhiran い.","この部屋[へや]は暗[くら]いです。","Kamar ini gelap.",q("Apa makna kata atau ungkapan berikut?","暗[くら]い",[
  "terang",
  "kuat",
  "gelap",
  "dingin (sentuhan)"
],2,[
  "“terang” adalah makna 明[あか]るい, bukan 暗[くら]い.",
  "“kuat” adalah makna 強[つよ]い, bukan 暗[くら]い.",
  "Tepat. 暗[くら]い pada konteks ini berarti “gelap”.",
  "“dingin (sentuhan)” adalah makna 冷[つめ]たい, bukan 暗[くら]い."
]),q("Pilih kata yang tepat untuk makna “gelap” dalam kalimat berikut.","この部屋[へや]は（　）です。",[
  "明[あか]るい",
  "強[つよ]い",
  "冷[つめ]たい",
  "暗[くら]い"
],3,[
  "明[あか]るい bermakna “terang”, bukan “gelap” yang diminta. Perhatikan konteks kalimat.",
  "強[つよ]い bermakna “kuat”, bukan “gelap” yang diminta. Perhatikan konteks kalimat.",
  "冷[つめ]たい bermakna “dingin (sentuhan)”, bukan “gelap” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 暗[くら]い untuk menyampaikan “gelap” dalam konteks contoh: Kamar ini gelap."
])),
  w("V703","kuat","強[つよ]い menerangkan sifat atau keadaan. Dalam predikat sopan Nは強[つよ]いです, kata sifat い tidak kehilangan akhiran い.","その人[ひと]は強[つよ]いです。","Orang itu kuat.",q("Apa makna kata atau ungkapan berikut?","強[つよ]い",[
  "gelap",
  "lemah",
  "terang",
  "kuat"
],3,[
  "“gelap” adalah makna 暗[くら]い, bukan 強[つよ]い.",
  "“lemah” adalah makna 弱[よわ]い, bukan 強[つよ]い.",
  "“terang” adalah makna 明[あか]るい, bukan 強[つよ]い.",
  "Tepat. 強[つよ]い pada konteks ini berarti “kuat”."
]),q("Pilih kata yang tepat untuk makna “kuat” dalam kalimat berikut.","その人[ひと]は（　）です。",[
  "強[つよ]い",
  "暗[くら]い",
  "弱[よわ]い",
  "明[あか]るい"
],0,[
  "Tepat. Gunakan 強[つよ]い untuk menyampaikan “kuat” dalam konteks contoh: Orang itu kuat.",
  "暗[くら]い bermakna “gelap”, bukan “kuat” yang diminta. Perhatikan konteks kalimat.",
  "弱[よわ]い bermakna “lemah”, bukan “kuat” yang diminta. Perhatikan konteks kalimat.",
  "明[あか]るい bermakna “terang”, bukan “kuat” yang diminta. Perhatikan konteks kalimat."
])),
  w("V704","lemah","弱[よわ]い menerangkan sifat atau keadaan. Dalam predikat sopan Nは弱[よわ]いです, kata sifat い tidak kehilangan akhiran い.","この風[かぜ]は弱[よわ]いです。","Angin ini lemah.",q("Apa makna kata atau ungkapan berikut?","弱[よわ]い",[
  "lemah",
  "kuat",
  "berat",
  "gelap"
],0,[
  "Tepat. 弱[よわ]い pada konteks ini berarti “lemah”.",
  "“kuat” adalah makna 強[つよ]い, bukan 弱[よわ]い.",
  "“berat” adalah makna 重[おも]い, bukan 弱[よわ]い.",
  "“gelap” adalah makna 暗[くら]い, bukan 弱[よわ]い."
]),q("Pilih kata yang tepat untuk makna “lemah” dalam kalimat berikut.","この風[かぜ]は（　）です。",[
  "強[つよ]い",
  "弱[よわ]い",
  "重[おも]い",
  "暗[くら]い"
],1,[
  "強[つよ]い bermakna “kuat”, bukan “lemah” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 弱[よわ]い untuk menyampaikan “lemah” dalam konteks contoh: Angin ini lemah.",
  "重[おも]い bermakna “berat”, bukan “lemah” yang diminta. Perhatikan konteks kalimat.",
  "暗[くら]い bermakna “gelap”, bukan “lemah” yang diminta. Perhatikan konteks kalimat."
])),
  w("V705","berat","重[おも]い menerangkan sifat atau keadaan. Dalam predikat sopan Nは重[おも]いです, kata sifat い tidak kehilangan akhiran い.","この鞄[かばん]は重[おも]いです。","Tas ini berat.",q("Apa makna kata atau ungkapan berikut?","重[おも]い",[
  "lemah",
  "berat",
  "ringan (berat)",
  "kuat"
],1,[
  "“lemah” adalah makna 弱[よわ]い, bukan 重[おも]い.",
  "Tepat. 重[おも]い pada konteks ini berarti “berat”.",
  "“ringan (berat)” adalah makna 軽[かる]い, bukan 重[おも]い.",
  "“kuat” adalah makna 強[つよ]い, bukan 重[おも]い."
]),q("Pilih kata yang tepat untuk makna “berat” dalam kalimat berikut.","この鞄[かばん]は（　）です。",[
  "弱[よわ]い",
  "軽[かる]い",
  "重[おも]い",
  "強[つよ]い"
],2,[
  "弱[よわ]い bermakna “lemah”, bukan “berat” yang diminta. Perhatikan konteks kalimat.",
  "軽[かる]い bermakna “ringan (berat)”, bukan “berat” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 重[おも]い untuk menyampaikan “berat” dalam konteks contoh: Tas ini berat.",
  "強[つよ]い bermakna “kuat”, bukan “berat” yang diminta. Perhatikan konteks kalimat."
])),
  w("V706","ringan (berat)","軽[かる]い menerangkan sifat atau keadaan. Dalam predikat sopan Nは軽[かる]いです, kata sifat い tidak kehilangan akhiran い.","この箱[はこ]は軽[かる]いです。","Kotak ini ringan (berat).",q("Apa makna kata atau ungkapan berikut?","軽[かる]い",[
  "berat",
  "luas",
  "ringan (berat)",
  "lemah"
],2,[
  "“berat” adalah makna 重[おも]い, bukan 軽[かる]い.",
  "“luas” adalah makna 広[ひろ]い, bukan 軽[かる]い.",
  "Tepat. 軽[かる]い pada konteks ini berarti “ringan (berat)”.",
  "“lemah” adalah makna 弱[よわ]い, bukan 軽[かる]い."
]),q("Pilih kata yang tepat untuk makna “ringan (berat)” dalam kalimat berikut.","この箱[はこ]は（　）です。",[
  "重[おも]い",
  "広[ひろ]い",
  "弱[よわ]い",
  "軽[かる]い"
],3,[
  "重[おも]い bermakna “berat”, bukan “ringan (berat)” yang diminta. Perhatikan konteks kalimat.",
  "広[ひろ]い bermakna “luas”, bukan “ringan (berat)” yang diminta. Perhatikan konteks kalimat.",
  "弱[よわ]い bermakna “lemah”, bukan “ringan (berat)” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 軽[かる]い untuk menyampaikan “ringan (berat)” dalam konteks contoh: Kotak ini ringan (berat)."
])),
  w("V707","luas","広[ひろ]い menerangkan sifat atau keadaan. Dalam predikat sopan Nは広[ひろ]いです, kata sifat い tidak kehilangan akhiran い.","この部屋[へや]は広[ひろ]いです。","Kamar ini luas.",q("Apa makna kata atau ungkapan berikut?","広[ひろ]い",[
  "ringan (berat)",
  "sempit",
  "berat",
  "luas"
],3,[
  "“ringan (berat)” adalah makna 軽[かる]い, bukan 広[ひろ]い.",
  "“sempit” adalah makna 狭[せま]い, bukan 広[ひろ]い.",
  "“berat” adalah makna 重[おも]い, bukan 広[ひろ]い.",
  "Tepat. 広[ひろ]い pada konteks ini berarti “luas”."
]),q("Pilih kata yang tepat untuk makna “luas” dalam kalimat berikut.","この部屋[へや]は（　）です。",[
  "広[ひろ]い",
  "軽[かる]い",
  "狭[せま]い",
  "重[おも]い"
],0,[
  "Tepat. Gunakan 広[ひろ]い untuk menyampaikan “luas” dalam konteks contoh: Kamar ini luas.",
  "軽[かる]い bermakna “ringan (berat)”, bukan “luas” yang diminta. Perhatikan konteks kalimat.",
  "狭[せま]い bermakna “sempit”, bukan “luas” yang diminta. Perhatikan konteks kalimat.",
  "重[おも]い bermakna “berat”, bukan “luas” yang diminta. Perhatikan konteks kalimat."
])),
  w("V708","sempit","狭[せま]い menerangkan sifat atau keadaan. Dalam predikat sopan Nは狭[せま]いです, kata sifat い tidak kehilangan akhiran い.","この部屋[へや]は狭[せま]いです。","Kamar ini sempit.",q("Apa makna kata atau ungkapan berikut?","狭[せま]い",[
  "sempit",
  "luas",
  "biru",
  "ringan (berat)"
],0,[
  "Tepat. 狭[せま]い pada konteks ini berarti “sempit”.",
  "“luas” adalah makna 広[ひろ]い, bukan 狭[せま]い.",
  "“biru” adalah makna 青[あお]い, bukan 狭[せま]い.",
  "“ringan (berat)” adalah makna 軽[かる]い, bukan 狭[せま]い."
]),q("Pilih kata yang tepat untuk makna “sempit” dalam kalimat berikut.","この部屋[へや]は（　）です。",[
  "広[ひろ]い",
  "狭[せま]い",
  "青[あお]い",
  "軽[かる]い"
],1,[
  "広[ひろ]い bermakna “luas”, bukan “sempit” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 狭[せま]い untuk menyampaikan “sempit” dalam konteks contoh: Kamar ini sempit.",
  "青[あお]い bermakna “biru”, bukan “sempit” yang diminta. Perhatikan konteks kalimat.",
  "軽[かる]い bermakna “ringan (berat)”, bukan “sempit” yang diminta. Perhatikan konteks kalimat."
])),
  w("V709","biru","青[あお]い menerangkan sifat atau keadaan. Dalam predikat sopan Nは青[あお]いです, kata sifat い tidak kehilangan akhiran い.","この空[そら]は青[あお]いです。","Langit ini biru.",q("Apa makna kata atau ungkapan berikut?","青[あお]い",[
  "sempit",
  "biru",
  "merah",
  "luas"
],1,[
  "“sempit” adalah makna 狭[せま]い, bukan 青[あお]い.",
  "Tepat. 青[あお]い pada konteks ini berarti “biru”.",
  "“merah” adalah makna 赤[あか]い, bukan 青[あお]い.",
  "“luas” adalah makna 広[ひろ]い, bukan 青[あお]い."
]),q("Pilih kata yang tepat untuk makna “biru” dalam kalimat berikut.","この空[そら]は（　）です。",[
  "狭[せま]い",
  "赤[あか]い",
  "青[あお]い",
  "広[ひろ]い"
],2,[
  "狭[せま]い bermakna “sempit”, bukan “biru” yang diminta. Perhatikan konteks kalimat.",
  "赤[あか]い bermakna “merah”, bukan “biru” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 青[あお]い untuk menyampaikan “biru” dalam konteks contoh: Langit ini biru.",
  "広[ひろ]い bermakna “luas”, bukan “biru” yang diminta. Perhatikan konteks kalimat."
])),
  w("V710","merah","赤[あか]い menerangkan sifat atau keadaan. Dalam predikat sopan Nは赤[あか]いです, kata sifat い tidak kehilangan akhiran い.","この花[はな]は赤[あか]いです。","Bunga ini merah.",q("Apa makna kata atau ungkapan berikut?","赤[あか]い",[
  "biru",
  "putih",
  "merah",
  "sempit"
],2,[
  "“biru” adalah makna 青[あお]い, bukan 赤[あか]い.",
  "“putih” adalah makna 白[しろ]い, bukan 赤[あか]い.",
  "Tepat. 赤[あか]い pada konteks ini berarti “merah”.",
  "“sempit” adalah makna 狭[せま]い, bukan 赤[あか]い."
]),q("Pilih kata yang tepat untuk makna “merah” dalam kalimat berikut.","この花[はな]は（　）です。",[
  "青[あお]い",
  "白[しろ]い",
  "狭[せま]い",
  "赤[あか]い"
],3,[
  "青[あお]い bermakna “biru”, bukan “merah” yang diminta. Perhatikan konteks kalimat.",
  "白[しろ]い bermakna “putih”, bukan “merah” yang diminta. Perhatikan konteks kalimat.",
  "狭[せま]い bermakna “sempit”, bukan “merah” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 赤[あか]い untuk menyampaikan “merah” dalam konteks contoh: Bunga ini merah."
])),
  w("V711","putih","白[しろ]い menerangkan sifat atau keadaan. Dalam predikat sopan Nは白[しろ]いです, kata sifat い tidak kehilangan akhiran い.","このシャツは白[しろ]いです。","Kemeja ini putih.",q("Apa makna kata atau ungkapan berikut?","白[しろ]い",[
  "merah",
  "hitam",
  "biru",
  "putih"
],3,[
  "“merah” adalah makna 赤[あか]い, bukan 白[しろ]い.",
  "“hitam” adalah makna 黒[くろ]い, bukan 白[しろ]い.",
  "“biru” adalah makna 青[あお]い, bukan 白[しろ]い.",
  "Tepat. 白[しろ]い pada konteks ini berarti “putih”."
]),q("Pilih kata yang tepat untuk makna “putih” dalam kalimat berikut.","このシャツは（　）です。",[
  "白[しろ]い",
  "赤[あか]い",
  "黒[くろ]い",
  "青[あお]い"
],0,[
  "Tepat. Gunakan 白[しろ]い untuk menyampaikan “putih” dalam konteks contoh: Kemeja ini putih.",
  "赤[あか]い bermakna “merah”, bukan “putih” yang diminta. Perhatikan konteks kalimat.",
  "黒[くろ]い bermakna “hitam”, bukan “putih” yang diminta. Perhatikan konteks kalimat.",
  "青[あお]い bermakna “biru”, bukan “putih” yang diminta. Perhatikan konteks kalimat."
])),
  w("V712","hitam","黒[くろ]い menerangkan sifat atau keadaan. Dalam predikat sopan Nは黒[くろ]いです, kata sifat い tidak kehilangan akhiran い.","この鞄[かばん]は黒[くろ]いです。","Tas ini hitam.",q("Apa makna kata atau ungkapan berikut?","黒[くろ]い",[
  "hitam",
  "putih",
  "kuning",
  "merah"
],0,[
  "Tepat. 黒[くろ]い pada konteks ini berarti “hitam”.",
  "“putih” adalah makna 白[しろ]い, bukan 黒[くろ]い.",
  "“kuning” adalah makna 黄色[きいろ]い, bukan 黒[くろ]い.",
  "“merah” adalah makna 赤[あか]い, bukan 黒[くろ]い."
]),q("Pilih kata yang tepat untuk makna “hitam” dalam kalimat berikut.","この鞄[かばん]は（　）です。",[
  "白[しろ]い",
  "黒[くろ]い",
  "黄色[きいろ]い",
  "赤[あか]い"
],1,[
  "白[しろ]い bermakna “putih”, bukan “hitam” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 黒[くろ]い untuk menyampaikan “hitam” dalam konteks contoh: Tas ini hitam.",
  "黄色[きいろ]い bermakna “kuning”, bukan “hitam” yang diminta. Perhatikan konteks kalimat.",
  "赤[あか]い bermakna “merah”, bukan “hitam” yang diminta. Perhatikan konteks kalimat."
])),
  w("V713","kuning","黄色[きいろ]い menerangkan sifat atau keadaan. Dalam predikat sopan Nは黄色[きいろ]いです, kata sifat い tidak kehilangan akhiran い.","この花[はな]は黄色[きいろ]いです。","Bunga ini kuning.",q("Apa makna kata atau ungkapan berikut?","黄色[きいろ]い",[
  "hitam",
  "kuning",
  "putih",
  "merah"
],1,[
  "“hitam” adalah makna 黒[くろ]い, bukan 黄色[きいろ]い.",
  "Tepat. 黄色[きいろ]い pada konteks ini berarti “kuning”.",
  "“putih” adalah makna 白[しろ]い, bukan 黄色[きいろ]い.",
  "“merah” adalah makna 赤[あか]い, bukan 黄色[きいろ]い."
]),q("Pilih kata yang tepat untuk makna “kuning” dalam kalimat berikut.","この花[はな]は（　）です。",[
  "黒[くろ]い",
  "白[しろ]い",
  "黄色[きいろ]い",
  "赤[あか]い"
],2,[
  "黒[くろ]い bermakna “hitam”, bukan “kuning” yang diminta. Perhatikan konteks kalimat.",
  "白[しろ]い bermakna “putih”, bukan “kuning” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 黄色[きいろ]い untuk menyampaikan “kuning” dalam konteks contoh: Bunga ini kuning.",
  "赤[あか]い bermakna “merah”, bukan “kuning” yang diminta. Perhatikan konteks kalimat."
])),
  w("V714","cokelat","Kata “cokelat” digunakan dalam tema musim, cuaca, dan perbandingan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","茶色[ちゃいろ]の鞄[かばん]を買[か]いました。","Saya membeli tas cokelat.",q("Apa makna kata atau ungkapan berikut?","茶色[ちゃいろ]",[
  "hijau",
  "ungu",
  "cokelat",
  "bintang"
],2,[
  "“hijau” adalah makna 緑[みどり], bukan 茶色[ちゃいろ].",
  "“ungu” adalah makna 紫[むらさき], bukan 茶色[ちゃいろ].",
  "Tepat. 茶色[ちゃいろ] pada konteks ini berarti “cokelat”.",
  "“bintang” adalah makna 星[ほし], bukan 茶色[ちゃいろ]."
]),q("Pilih kata yang tepat untuk makna “cokelat” dalam kalimat berikut.","（　）の鞄[かばん]を買[か]いました。",[
  "緑[みどり]",
  "紫[むらさき]",
  "星[ほし]",
  "茶色[ちゃいろ]"
],3,[
  "緑[みどり] bermakna “hijau”, bukan “cokelat” yang diminta. Perhatikan konteks kalimat.",
  "紫[むらさき] bermakna “ungu”, bukan “cokelat” yang diminta. Perhatikan konteks kalimat.",
  "星[ほし] bermakna “bintang”, bukan “cokelat” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 茶色[ちゃいろ] untuk menyampaikan “cokelat” dalam konteks contoh: Saya membeli tas cokelat."
])),
  w("V715","hijau","Kata “hijau” digunakan dalam tema musim, cuaca, dan perbandingan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","緑[みどり]のシャツが好[す]きです。","Saya suka kemeja hijau.",q("Apa makna kata atau ungkapan berikut?","緑[みどり]",[
  "cokelat",
  "ungu",
  "bintang",
  "hijau"
],3,[
  "“cokelat” adalah makna 茶色[ちゃいろ], bukan 緑[みどり].",
  "“ungu” adalah makna 紫[むらさき], bukan 緑[みどり].",
  "“bintang” adalah makna 星[ほし], bukan 緑[みどり].",
  "Tepat. 緑[みどり] pada konteks ini berarti “hijau”."
]),q("Pilih kata yang tepat untuk makna “hijau” dalam kalimat berikut.","（　）のシャツが好[す]きです。",[
  "緑[みどり]",
  "茶色[ちゃいろ]",
  "紫[むらさき]",
  "星[ほし]"
],0,[
  "Tepat. Gunakan 緑[みどり] untuk menyampaikan “hijau” dalam konteks contoh: Saya suka kemeja hijau.",
  "茶色[ちゃいろ] bermakna “cokelat”, bukan “hijau” yang diminta. Perhatikan konteks kalimat.",
  "紫[むらさき] bermakna “ungu”, bukan “hijau” yang diminta. Perhatikan konteks kalimat.",
  "星[ほし] bermakna “bintang”, bukan “hijau” yang diminta. Perhatikan konteks kalimat."
])),
  w("V716","ungu","Kata “ungu” digunakan dalam tema musim, cuaca, dan perbandingan. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","紫[むらさき]の花[はな]があります。","Ada bunga ungu.",q("Apa makna kata atau ungkapan berikut?","紫[むらさき]",[
  "ungu",
  "hijau",
  "cokelat",
  "bintang"
],0,[
  "Tepat. 紫[むらさき] pada konteks ini berarti “ungu”.",
  "“hijau” adalah makna 緑[みどり], bukan 紫[むらさき].",
  "“cokelat” adalah makna 茶色[ちゃいろ], bukan 紫[むらさき].",
  "“bintang” adalah makna 星[ほし], bukan 紫[むらさき]."
]),q("Pilih kata yang tepat untuk makna “ungu” dalam kalimat berikut.","（　）の花[はな]があります。",[
  "緑[みどり]",
  "紫[むらさき]",
  "茶色[ちゃいろ]",
  "星[ほし]"
],1,[
  "緑[みどり] bermakna “hijau”, bukan “ungu” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 紫[むらさき] untuk menyampaikan “ungu” dalam konteks contoh: Ada bunga ungu.",
  "茶色[ちゃいろ] bermakna “cokelat”, bukan “ungu” yang diminta. Perhatikan konteks kalimat.",
  "星[ほし] bermakna “bintang”, bukan “ungu” yang diminta. Perhatikan konteks kalimat."
])),
  w("V717","paling","Dalam konteks musim, cuaca, dan perbandingan, 一番[いちばん] memberi keterangan “paling”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","この本[ほん]が一番[いちばん]面白[おもしろ]いです。","Buku ini paling menarik.",q("Apa makna kata atau ungkapan berikut?","一番[いちばん]",[
  "yang mana dari dua pilihan",
  "paling",
  "yang mana (santai)",
  "barangkali"
],1,[
  "“yang mana dari dua pilihan” adalah makna どちら, bukan 一番[いちばん].",
  "Tepat. 一番[いちばん] pada konteks ini berarti “paling”.",
  "“yang mana (santai)” adalah makna どっち, bukan 一番[いちばん].",
  "“barangkali” adalah makna たぶん, bukan 一番[いちばん]."
]),q("Pilih kata yang tepat untuk makna “paling” dalam kalimat berikut.","この本[ほん]が（　）面白[おもしろ]いです。",[
  "どちら",
  "どっち",
  "一番[いちばん]",
  "たぶん"
],2,[
  "どちら bermakna “yang mana dari dua pilihan”, bukan “paling” yang diminta. Perhatikan konteks kalimat.",
  "どっち bermakna “yang mana (santai)”, bukan “paling” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 一番[いちばん] untuk menyampaikan “paling” dalam konteks contoh: Buku ini paling menarik.",
  "たぶん bermakna “barangkali”, bukan “paling” yang diminta. Perhatikan konteks kalimat."
])),
  w("V718","yang mana dari dua pilihan","どちら menanyakan pilihan di antara dua alternatif dengan lebih sopan; どっち adalah padanan yang lebih santai.","どちらが好[す]きですか。","Yang mana dari keduanya yang kamu suka?",
q("Apa makna kata atau ungkapan berikut?","どちら",["paling","suatu hari","yang mana dari dua pilihan","barangkali"],2,["“paling” adalah makna 一番[いちばん], bukan どちら.","“suatu hari” adalah makna いつか, bukan どちら.","Tepat. どちら pada konteks ini berarti “yang mana dari dua pilihan”.","“barangkali” adalah makna たぶん, bukan どちら."]),
q("Pilih kata yang tepat untuk makna “yang mana dari dua pilihan” dalam kalimat berikut.","（　）が好[す]きですか。",["一番[いちばん]","いつか","たぶん","どちら"],3,["一番[いちばん] bermakna “paling”, bukan “yang mana dari dua pilihan” yang diminta. Perhatikan konteks kalimat.","いつか bermakna “suatu hari”, bukan “yang mana dari dua pilihan” yang diminta. Perhatikan konteks kalimat.","たぶん bermakna “barangkali”, bukan “yang mana dari dua pilihan” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan どちら untuk menyampaikan “yang mana dari dua pilihan” dalam konteks contoh: Yang mana dari keduanya yang kamu suka?"])),
  w("V719","yang mana (santai)","どちら menanyakan pilihan di antara dua alternatif dengan lebih sopan; どっち adalah padanan yang lebih santai.","どっちがいいですか。","Yang mana yang lebih bagus?",
q("Apa makna kata atau ungkapan berikut?","どっち",["suatu hari","barangkali","paling","yang mana (santai)"],3,["“suatu hari” adalah makna いつか, bukan どっち.","“barangkali” adalah makna たぶん, bukan どっち.","“paling” adalah makna 一番[いちばん], bukan どっち.","Tepat. どっち pada konteks ini berarti “yang mana (santai)”."]),
q("Pilih kata yang tepat untuk makna “yang mana (santai)” dalam kalimat berikut.","（　）がいいですか。",["どっち","いつか","たぶん","一番[いちばん]"],0,["Tepat. Gunakan どっち untuk menyampaikan “yang mana (santai)” dalam konteks contoh: Yang mana yang lebih bagus?","いつか bermakna “suatu hari”, bukan “yang mana (santai)” yang diminta. Perhatikan konteks kalimat.","たぶん bermakna “barangkali”, bukan “yang mana (santai)” yang diminta. Perhatikan konteks kalimat.","一番[いちばん] bermakna “paling”, bukan “yang mana (santai)” yang diminta. Perhatikan konteks kalimat."])),
  w("V720","barangkali","Dalam konteks musim, cuaca, dan perbandingan, たぶん memberi keterangan “barangkali”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","たぶん明日[あした]行[い]きます。","Mungkin besok saya pergi.",q("Apa makna kata atau ungkapan berikut?","たぶん",[
  "barangkali",
  "yang mana (santai)",
  "yang mana dari dua pilihan",
  "paling"
],0,[
  "Tepat. たぶん pada konteks ini berarti “barangkali”.",
  "“yang mana (santai)” adalah makna どっち, bukan たぶん.",
  "“yang mana dari dua pilihan” adalah makna どちら, bukan たぶん.",
  "“paling” adalah makna 一番[いちばん], bukan たぶん."
]),q("Pilih kata yang tepat untuk makna “barangkali” dalam kalimat berikut.","（　）明日[あした]行[い]きます。",[
  "どっち",
  "たぶん",
  "どちら",
  "一番[いちばん]"
],1,[
  "どっち bermakna “yang mana (santai)”, bukan “barangkali” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan たぶん untuk menyampaikan “barangkali” dalam konteks contoh: Mungkin besok saya pergi.",
  "どちら bermakna “yang mana dari dua pilihan”, bukan “barangkali” yang diminta. Perhatikan konteks kalimat.",
  "一番[いちばん] bermakna “paling”, bukan “barangkali” yang diminta. Perhatikan konteks kalimat."
])),
],kanji:[
  k("K086","langit; surga","Kanji 天 bermakna dasar “langit; surga”. Bacaan on yang dicatat dalam inventaris: テン; kun: あめ. Dalam 天気 digunakan bacaan てんき; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[{"word":"天気","reading":"てんき","ja":"今日[きょう]の天気[てんき]はいいです。","translation":"Cuaca hari ini bagus."},{"word":"天気","reading":"てんき","ja":"明日[あした]の天気[てんき]を調[しら]べます。","translation":"Saya mencari informasi cuaca besok."}],
q("Apa makna dasar kanji ini?","天",["udara; suasana","hujan","langit; surga","putih"],2,["“udara; suasana” lebih sesuai untuk kanji 気, bukan 天.","“hujan” lebih sesuai untuk kanji 雨, bukan 天.","Tepat, makna dasar 天 adalah “langit; surga”. Makna kata utuh tetap mengikuti konteks.","“putih” lebih sesuai untuk kanji 白, bukan 天."]),
q("Pilih bacaan kata berikut.","天気",["げんき","あめ","しろい","てんき"],3,["Bacaan げんき dipakai untuk 元気 pada materi unit ini, bukan untuk 天気.","Bacaan あめ dipakai untuk 雨 pada materi unit ini, bukan untuk 天気.","Bacaan しろい dipakai untuk 白い pada materi unit ini, bukan untuk 天気.","Tepat. Kata 天気 dibaca てんき. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu."])),
  k("K087","udara; suasana","Kanji 気 bermakna dasar “udara; suasana”. Bacaan on yang dicatat dalam inventaris: キ; kun: いき. Dalam 元気 digunakan bacaan げんき; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "元気",
    "reading": "げんき",
    "ja": "母[はは]は元気[げんき]です。",
    "translation": "Ibu saya sehat."
  },
  {
    "word": "病気",
    "reading": "びょうき",
    "ja": "今日[きょう]は病気[びょうき]で休[やす]みます。",
    "translation": "Hari ini saya beristirahat karena sakit."
  }
],q("Apa makna dasar kanji ini?","気",[
  "langit; surga",
  "hujan",
  "putih",
  "udara; suasana"
],3,[
  "“langit; surga” lebih sesuai untuk kanji 天, bukan 気.",
  "“hujan” lebih sesuai untuk kanji 雨, bukan 気.",
  "“putih” lebih sesuai untuk kanji 白, bukan 気.",
  "Tepat, makna dasar 気 adalah “udara; suasana”. Makna kata utuh tetap mengikuti konteks."
]),q("Pilih bacaan kata berikut.","元気",[
  "げんき",
  "てんき",
  "あめ",
  "しろい"
],0,[
  "Tepat. Kata 元気 dibaca げんき. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan てんき dipakai untuk 天気 pada materi unit ini, bukan untuk 元気.",
  "Bacaan あめ dipakai untuk 雨 pada materi unit ini, bukan untuk 元気.",
  "Bacaan しろい dipakai untuk 白い pada materi unit ini, bukan untuk 元気."
])),
  k("K088","hujan","Kanji 雨 bermakna dasar “hujan”. Bacaan on yang dicatat dalam inventaris: ウ; kun: あめ. Dalam 雨 digunakan bacaan あめ; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "雨",
    "reading": "あめ",
    "ja": "今日[きょう]は雨[あめ]です。",
    "translation": "Hari ini hujan."
  },
  {
    "word": "雨",
    "reading": "あめ",
    "ja": "今日[きょう]は雨[あめ]です。",
    "translation": "Hari ini hujan."
  }
],q("Apa makna dasar kanji ini?","雨",[
  "hujan",
  "langit; surga",
  "udara; suasana",
  "putih"
],0,[
  "Tepat, makna dasar 雨 adalah “hujan”. Makna kata utuh tetap mengikuti konteks.",
  "“langit; surga” lebih sesuai untuk kanji 天, bukan 雨.",
  "“udara; suasana” lebih sesuai untuk kanji 気, bukan 雨.",
  "“putih” lebih sesuai untuk kanji 白, bukan 雨."
]),q("Pilih bacaan kata berikut.","雨",[
  "てんき",
  "あめ",
  "げんき",
  "しろい"
],1,[
  "Bacaan てんき dipakai untuk 天気 pada materi unit ini, bukan untuk 雨.",
  "Tepat. Kata 雨 dibaca あめ. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan げんき dipakai untuk 元気 pada materi unit ini, bukan untuk 雨.",
  "Bacaan しろい dipakai untuk 白い pada materi unit ini, bukan untuk 雨."
])),
  k("K089","putih","Kanji 白 bermakna dasar “putih”. Bacaan on yang dicatat dalam inventaris: ハク; kun: しろ. Dalam 白い digunakan bacaan しろい; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "白い",
    "reading": "しろい",
    "ja": "このシャツは白[しろ]いです。",
    "translation": "Kemeja ini putih."
  },
  {
    "word": "白板",
    "reading": "はくばん",
    "ja": "白板[はくばん]を使[つか]います。",
    "translation": "Saya memakai papan tulis putih."
  }
],q("Apa makna dasar kanji ini?","白",[
  "langit; surga",
  "putih",
  "udara; suasana",
  "hujan"
],1,[
  "“langit; surga” lebih sesuai untuk kanji 天, bukan 白.",
  "Tepat, makna dasar 白 adalah “putih”. Makna kata utuh tetap mengikuti konteks.",
  "“udara; suasana” lebih sesuai untuk kanji 気, bukan 白.",
  "“hujan” lebih sesuai untuk kanji 雨, bukan 白."
]),q("Pilih bacaan kata berikut.","白い",[
  "てんき",
  "げんき",
  "しろい",
  "あめ"
],2,[
  "Bacaan てんき dipakai untuk 天気 pada materi unit ini, bukan untuk 白い.",
  "Bacaan げんき dipakai untuk 元気 pada materi unit ini, bukan untuk 白い.",
  "Tepat. Kata 白い dibaca しろい. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan あめ dipakai untuk 雨 pada materi unit ini, bukan untuk 白い."
])),
  k("K090","merah","Kanji 赤 bermakna dasar “merah”. Bacaan on yang dicatat dalam inventaris: セキ; kun: あか. Dalam 赤い digunakan bacaan あかい; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "赤い",
    "reading": "あかい",
    "ja": "この花[はな]は赤[あか]いです。",
    "translation": "Bunga ini merah."
  },
  {
    "word": "赤",
    "reading": "あか",
    "ja": "私[わたし]は赤[あか]が好[す]きです。",
    "translation": "Saya suka warna merah."
  }
],q("Apa makna dasar kanji ini?","赤",[
  "langit; surga",
  "udara; suasana",
  "merah",
  "hujan"
],2,[
  "“langit; surga” lebih sesuai untuk kanji 天, bukan 赤.",
  "“udara; suasana” lebih sesuai untuk kanji 気, bukan 赤.",
  "Tepat, makna dasar 赤 adalah “merah”. Makna kata utuh tetap mengikuti konteks.",
  "“hujan” lebih sesuai untuk kanji 雨, bukan 赤."
]),q("Pilih bacaan kata berikut.","赤い",[
  "てんき",
  "げんき",
  "あめ",
  "あかい"
],3,[
  "Bacaan てんき dipakai untuk 天気 pada materi unit ini, bukan untuk 赤い.",
  "Bacaan げんき dipakai untuk 元気 pada materi unit ini, bukan untuk 赤い.",
  "Bacaan あめ dipakai untuk 雨 pada materi unit ini, bukan untuk 赤い.",
  "Tepat. Kata 赤い dibaca あかい. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu."
])),
]};
