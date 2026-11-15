// Obo • JLPT N5 • Unit 17. Structured as the supplied u01.mjs.
// Source IDs and readings: JLPT N5 Canonical Content Inventory v1.0.
// Indonesian explanations and exercises are newly authored; QA checks are structural.
const q=(prompt,stem,options,answer,feedback)=>({prompt,stem,options,answer,feedback});
const w=(id,meaning,usage,ja,translation,...questions)=>({id,meaning,usage,examples:[{ja,translation}],questions});
const k=(id,meaning,usage,examples,...questions)=>({id,meaning,usage,examples,questions});
export default {readyUnits:["U17"],vocabulary:[
  w("V641","pelajaran","Kata “pelajaran” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","今日[きょう]の授業[じゅぎょう]は面白[おもしろ]いです。","Pelajaran hari ini menarik.",q("Apa makna kata atau ungkapan berikut?","授業[じゅぎょう]",[
  "belajar",
  "pelajaran",
  "pekerjaan rumah",
  "ujian"
],1,[
  "“belajar” adalah makna 勉強[べんきょう], bukan 授業[じゅぎょう].",
  "Tepat. 授業[じゅぎょう] pada konteks ini berarti “pelajaran”.",
  "“pekerjaan rumah” adalah makna 宿題[しゅくだい], bukan 授業[じゅぎょう].",
  "“ujian” adalah makna 試験[しけん], bukan 授業[じゅぎょう]."
]),q("Pilih kata yang tepat untuk makna “pelajaran” dalam kalimat berikut.","今日[きょう]の（　）は面白[おもしろ]いです。",[
  "勉強[べんきょう]",
  "宿題[しゅくだい]",
  "授業[じゅぎょう]",
  "試験[しけん]"
],2,[
  "勉強[べんきょう] bermakna “belajar”, bukan “pelajaran” yang diminta. Perhatikan konteks kalimat.",
  "宿題[しゅくだい] bermakna “pekerjaan rumah”, bukan “pelajaran” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 授業[じゅぎょう] untuk menyampaikan “pelajaran” dalam konteks contoh: Pelajaran hari ini menarik.",
  "試験[しけん] bermakna “ujian”, bukan “pelajaran” yang diminta. Perhatikan konteks kalimat."
])),
  w("V642","belajar","Kata “belajar” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","毎日[まいにち]勉強[べんきょう]します。","Saya belajar setiap hari.",q("Apa makna kata atau ungkapan berikut?","勉強[べんきょう]",[
  "pelajaran",
  "pekerjaan rumah",
  "belajar",
  "ujian"
],2,[
  "“pelajaran” adalah makna 授業[じゅぎょう], bukan 勉強[べんきょう].",
  "“pekerjaan rumah” adalah makna 宿題[しゅくだい], bukan 勉強[べんきょう].",
  "Tepat. 勉強[べんきょう] pada konteks ini berarti “belajar”.",
  "“ujian” adalah makna 試験[しけん], bukan 勉強[べんきょう]."
]),q("Pilih kata yang tepat untuk makna “belajar” dalam kalimat berikut.","毎日[まいにち]（　）します。",[
  "授業[じゅぎょう]",
  "宿題[しゅくだい]",
  "試験[しけん]",
  "勉強[べんきょう]"
],3,[
  "授業[じゅぎょう] bermakna “pelajaran”, bukan “belajar” yang diminta. Perhatikan konteks kalimat.",
  "宿題[しゅくだい] bermakna “pekerjaan rumah”, bukan “belajar” yang diminta. Perhatikan konteks kalimat.",
  "試験[しけん] bermakna “ujian”, bukan “belajar” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 勉強[べんきょう] untuk menyampaikan “belajar” dalam konteks contoh: Saya belajar setiap hari."
])),
  w("V643","pekerjaan rumah","Kata “pekerjaan rumah” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","宿題[しゅくだい]をします。","Saya mengerjakan pekerjaan rumah.",q("Apa makna kata atau ungkapan berikut?","宿題[しゅくだい]",[
  "belajar",
  "ujian",
  "pelajaran",
  "pekerjaan rumah"
],3,[
  "“belajar” adalah makna 勉強[べんきょう], bukan 宿題[しゅくだい].",
  "“ujian” adalah makna 試験[しけん], bukan 宿題[しゅくだい].",
  "“pelajaran” adalah makna 授業[じゅぎょう], bukan 宿題[しゅくだい].",
  "Tepat. 宿題[しゅくだい] pada konteks ini berarti “pekerjaan rumah”."
]),q("Pilih kata yang tepat untuk makna “pekerjaan rumah” dalam kalimat berikut.","（　）をします。",[
  "宿題[しゅくだい]",
  "勉強[べんきょう]",
  "試験[しけん]",
  "授業[じゅぎょう]"
],0,[
  "Tepat. Gunakan 宿題[しゅくだい] untuk menyampaikan “pekerjaan rumah” dalam konteks contoh: Saya mengerjakan pekerjaan rumah.",
  "勉強[べんきょう] bermakna “belajar”, bukan “pekerjaan rumah” yang diminta. Perhatikan konteks kalimat.",
  "試験[しけん] bermakna “ujian”, bukan “pekerjaan rumah” yang diminta. Perhatikan konteks kalimat.",
  "授業[じゅぎょう] bermakna “pelajaran”, bukan “pekerjaan rumah” yang diminta. Perhatikan konteks kalimat."
])),
  w("V644","ujian","Kata “ujian” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","明日[あした]、試験[しけん]があります。","Besok ada ujian.",
q("Apa makna kata atau ungkapan berikut?","試験[しけん]",["ujian","pekerjaan rumah","tata bahasa","belajar"],0,["Tepat. 試験[しけん] pada konteks ini berarti “ujian”.","“pekerjaan rumah” adalah makna 宿題[しゅくだい], bukan 試験[しけん].","“tata bahasa” adalah makna 文法[ぶんぽう], bukan 試験[しけん].","“belajar” adalah makna 勉強[べんきょう], bukan 試験[しけん]."]),
q("Pilih kata yang tepat untuk makna “ujian” dalam kalimat berikut.","明日[あした]、（　）があります。",["宿題[しゅくだい]","試験[しけん]","文法[ぶんぽう]","勉強[べんきょう]"],1,["宿題[しゅくだい] bermakna “pekerjaan rumah”, bukan “ujian” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 試験[しけん] untuk menyampaikan “ujian” dalam konteks contoh: Besok ada ujian.","文法[ぶんぽう] bermakna “tata bahasa”, bukan “ujian” yang diminta. Perhatikan konteks kalimat.","勉強[べんきょう] bermakna “belajar”, bukan “ujian” yang diminta. Perhatikan konteks kalimat."])),
  w("V645","tes","Kata “tes” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","今日[きょう]はテストがあります。","Hari ini ada tes.",
q("Apa makna kata atau ungkapan berikut?","テスト",["tata bahasa","tes","soal; masalah","pekerjaan rumah"],1,["“tata bahasa” adalah makna 文法[ぶんぽう], bukan テスト.","Tepat. テスト pada konteks ini berarti “tes”.","“soal; masalah” adalah makna 問題[もんだい], bukan テスト.","“pekerjaan rumah” adalah makna 宿題[しゅくだい], bukan テスト."]),
q("Pilih kata yang tepat untuk makna “tes” dalam kalimat berikut.","今日[きょう]は（　）があります。",["文法[ぶんぽう]","問題[もんだい]","テスト","宿題[しゅくだい]"],2,["文法[ぶんぽう] bermakna “tata bahasa”, bukan “tes” yang diminta. Perhatikan konteks kalimat.","問題[もんだい] bermakna “soal; masalah”, bukan “tes” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan テスト untuk menyampaikan “tes” dalam konteks contoh: Hari ini ada tes.","宿題[しゅくだい] bermakna “pekerjaan rumah”, bukan “tes” yang diminta. Perhatikan konteks kalimat."])),
  w("V646","soal; masalah","Kata “soal; masalah” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","この問題[もんだい]は難[むずか]しいです。","Soal ini sulit.",q("Apa makna kata atau ungkapan berikut?","問題[もんだい]",[
  "tes",
  "ujian",
  "soal; masalah",
  "pekerjaan rumah"
],2,[
  "“tes” adalah makna テスト, bukan 問題[もんだい].",
  "“ujian” adalah makna 試験[しけん], bukan 問題[もんだい].",
  "Tepat. 問題[もんだい] pada konteks ini berarti “soal; masalah”.",
  "“pekerjaan rumah” adalah makna 宿題[しゅくだい], bukan 問題[もんだい]."
]),q("Pilih kata yang tepat untuk makna “soal; masalah” dalam kalimat berikut.","この（　）は難[むずか]しいです。",[
  "テスト",
  "試験[しけん]",
  "宿題[しゅくだい]",
  "問題[もんだい]"
],3,[
  "テスト bermakna “tes”, bukan “soal; masalah” yang diminta. Perhatikan konteks kalimat.",
  "試験[しけん] bermakna “ujian”, bukan “soal; masalah” yang diminta. Perhatikan konteks kalimat.",
  "宿題[しゅくだい] bermakna “pekerjaan rumah”, bukan “soal; masalah” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 問題[もんだい] untuk menyampaikan “soal; masalah” dalam konteks contoh: Soal ini sulit."
])),
  w("V647","menjawab","答[こた]える adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","質問[しつもん]に答[こた]えます。","Saya menjawab pertanyaan.",q("Apa makna kata atau ungkapan berikut?","答[こた]える",[
  "bertanya",
  "menjelaskan",
  "soal; masalah",
  "menjawab"
],3,[
  "“bertanya” adalah makna 質問[しつもん]する, bukan 答[こた]える.",
  "“menjelaskan” adalah makna 説明[せつめい]する, bukan 答[こた]える.",
  "“soal; masalah” adalah makna 問題[もんだい], bukan 答[こた]える.",
  "Tepat. 答[こた]える pada konteks ini berarti “menjawab”."
]),q("Pilih kata yang tepat untuk makna “menjawab” dalam kalimat berikut.","質問[しつもん]に（　）。",[
  "答[こた]えます",
  "質問[しつもん]します",
  "説明[せつめい]します",
  "問題[もんだい]"
],0,[
  "Tepat. Gunakan 答[こた]えます untuk menyampaikan “menjawab” dalam konteks contoh: Saya menjawab pertanyaan.",
  "質問[しつもん]します bermakna “bertanya”, bukan “menjawab” yang diminta. Perhatikan konteks kalimat.",
  "説明[せつめい]します bermakna “menjelaskan”, bukan “menjawab” yang diminta. Perhatikan konteks kalimat.",
  "問題[もんだい] bermakna “soal; masalah”, bukan “menjawab” yang diminta. Perhatikan konteks kalimat."
])),
  w("V648","bertanya","Kata kerja berunsur する. Bentuk sopannya memakai します, seperti dalam contoh; perhatikan kata yang menjadi objek atau keterangan.","授業[じゅぎょう]で先生[せんせい]に質問[しつもん]します。","Saya bertanya kepada guru di kelas.",q("Apa makna kata atau ungkapan berikut?","質問[しつもん]する",[
  "bertanya",
  "menjawab",
  "menjelaskan",
  "penjelasan"
],0,[
  "Tepat. 質問[しつもん]する pada konteks ini berarti “bertanya”.",
  "“menjawab” adalah makna 答[こた]える, bukan 質問[しつもん]する.",
  "“menjelaskan” adalah makna 説明[せつめい]する, bukan 質問[しつもん]する.",
  "“penjelasan” adalah makna 説明[せつめい], bukan 質問[しつもん]する."
]),q("Pilih kata yang tepat untuk makna “bertanya” dalam kalimat berikut.","授業[じゅぎょう]で先生[せんせい]に（　）。",[
  "答[こた]えます",
  "質問[しつもん]します",
  "説明[せつめい]します",
  "説明[せつめい]"
],1,[
  "答[こた]えます bermakna “menjawab”, bukan “bertanya” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 質問[しつもん]します untuk menyampaikan “bertanya” dalam konteks contoh: Saya bertanya kepada guru di kelas.",
  "説明[せつめい]します bermakna “menjelaskan”, bukan “bertanya” yang diminta. Perhatikan konteks kalimat.",
  "説明[せつめい] bermakna “penjelasan”, bukan “bertanya” yang diminta. Perhatikan konteks kalimat."
])),
  w("V649","penjelasan","Kata “penjelasan” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","先生[せんせい]の説明[せつめい]は分[わ]かりやすいです。","Penjelasan guru mudah dipahami.",q("Apa makna kata atau ungkapan berikut?","説明[せつめい]",[
  "soal latihan",
  "penjelasan",
  "soal; masalah",
  "pelafalan"
],1,[
  "“soal latihan” adalah makna 練習問題[れんしゅうもんだい], bukan 説明[せつめい].",
  "Tepat. 説明[せつめい] pada konteks ini berarti “penjelasan”.",
  "“soal; masalah” adalah makna 問題[もんだい], bukan 説明[せつめい].",
  "“pelafalan” adalah makna 発音[はつおん], bukan 説明[せつめい]."
]),q("Pilih kata yang tepat untuk makna “penjelasan” dalam kalimat berikut.","先生[せんせい]の（　）は分[わ]かりやすいです。",[
  "練習問題[れんしゅうもんだい]",
  "問題[もんだい]",
  "説明[せつめい]",
  "発音[はつおん]"
],2,[
  "練習問題[れんしゅうもんだい] bermakna “soal latihan”, bukan “penjelasan” yang diminta. Perhatikan konteks kalimat.",
  "問題[もんだい] bermakna “soal; masalah”, bukan “penjelasan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 説明[せつめい] untuk menyampaikan “penjelasan” dalam konteks contoh: Penjelasan guru mudah dipahami.",
  "発音[はつおん] bermakna “pelafalan”, bukan “penjelasan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V650","menjelaskan","Kata kerja berunsur する. Bentuk sopannya memakai します, seperti dalam contoh; perhatikan kata yang menjadi objek atau keterangan.","先生[せんせい]が文法[ぶんぽう]を説明[せつめい]します。","Guru menjelaskan tata bahasa.",q("Apa makna kata atau ungkapan berikut?","説明[せつめい]する",[
  "bertanya",
  "menjawab",
  "menjelaskan",
  "penjelasan"
],2,[
  "“bertanya” adalah makna 質問[しつもん]する, bukan 説明[せつめい]する.",
  "“menjawab” adalah makna 答[こた]える, bukan 説明[せつめい]する.",
  "Tepat. 説明[せつめい]する pada konteks ini berarti “menjelaskan”.",
  "“penjelasan” adalah makna 説明[せつめい], bukan 説明[せつめい]する."
]),q("Pilih kata yang tepat untuk makna “menjelaskan” dalam kalimat berikut.","先生[せんせい]が文法[ぶんぽう]を（　）。",[
  "質問[しつもん]します",
  "答[こた]えます",
  "説明[せつめい]",
  "説明[せつめい]します"
],3,[
  "質問[しつもん]します bermakna “bertanya”, bukan “menjelaskan” yang diminta. Perhatikan konteks kalimat.",
  "答[こた]えます bermakna “menjawab”, bukan “menjelaskan” yang diminta. Perhatikan konteks kalimat.",
  "説明[せつめい] bermakna “penjelasan”, bukan “menjelaskan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 説明[せつめい]します untuk menyampaikan “menjelaskan” dalam konteks contoh: Guru menjelaskan tata bahasa."
])),
  w("V651","soal latihan","Kata “soal latihan” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","練習問題[れんしゅうもんだい]を解[と]きます。","Saya mengerjakan soal latihan.",q("Apa makna kata atau ungkapan berikut?","練習問題[れんしゅうもんだい]",[
  "pelafalan",
  "penjelasan",
  "tata bahasa",
  "soal latihan"
],3,[
  "“pelafalan” adalah makna 発音[はつおん], bukan 練習問題[れんしゅうもんだい].",
  "“penjelasan” adalah makna 説明[せつめい], bukan 練習問題[れんしゅうもんだい].",
  "“tata bahasa” adalah makna 文法[ぶんぽう], bukan 練習問題[れんしゅうもんだい].",
  "Tepat. 練習問題[れんしゅうもんだい] pada konteks ini berarti “soal latihan”."
]),q("Pilih kata yang tepat untuk makna “soal latihan” dalam kalimat berikut.","（　）を解[と]きます。",[
  "練習問題[れんしゅうもんだい]",
  "発音[はつおん]",
  "説明[せつめい]",
  "文法[ぶんぽう]"
],0,[
  "Tepat. Gunakan 練習問題[れんしゅうもんだい] untuk menyampaikan “soal latihan” dalam konteks contoh: Saya mengerjakan soal latihan.",
  "発音[はつおん] bermakna “pelafalan”, bukan “soal latihan” yang diminta. Perhatikan konteks kalimat.",
  "説明[せつめい] bermakna “penjelasan”, bukan “soal latihan” yang diminta. Perhatikan konteks kalimat.",
  "文法[ぶんぽう] bermakna “tata bahasa”, bukan “soal latihan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V652","pelafalan","Kata “pelafalan” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","日本語[にほんご]の発音[はつおん]を練習[れんしゅう]します。","Saya berlatih pelafalan bahasa Jepang.",q("Apa makna kata atau ungkapan berikut?","発音[はつおん]",[
  "pelafalan",
  "soal latihan",
  "tata bahasa",
  "kosakata"
],0,[
  "Tepat. 発音[はつおん] pada konteks ini berarti “pelafalan”.",
  "“soal latihan” adalah makna 練習問題[れんしゅうもんだい], bukan 発音[はつおん].",
  "“tata bahasa” adalah makna 文法[ぶんぽう], bukan 発音[はつおん].",
  "“kosakata” adalah makna 単語[たんご], bukan 発音[はつおん]."
]),q("Pilih kata yang tepat untuk makna “pelafalan” dalam kalimat berikut.","日本語[にほんご]の（　）を練習[れんしゅう]します。",[
  "練習問題[れんしゅうもんだい]",
  "発音[はつおん]",
  "文法[ぶんぽう]",
  "単語[たんご]"
],1,[
  "練習問題[れんしゅうもんだい] bermakna “soal latihan”, bukan “pelafalan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 発音[はつおん] untuk menyampaikan “pelafalan” dalam konteks contoh: Saya berlatih pelafalan bahasa Jepang.",
  "文法[ぶんぽう] bermakna “tata bahasa”, bukan “pelafalan” yang diminta. Perhatikan konteks kalimat.",
  "単語[たんご] bermakna “kosakata”, bukan “pelafalan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V653","tata bahasa","Kata “tata bahasa” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","文法[ぶんぽう]を勉強[べんきょう]します。","Saya belajar tata bahasa.",q("Apa makna kata atau ungkapan berikut?","文法[ぶんぽう]",[
  "pelafalan",
  "tata bahasa",
  "kosakata",
  "soal latihan"
],1,[
  "“pelafalan” adalah makna 発音[はつおん], bukan 文法[ぶんぽう].",
  "Tepat. 文法[ぶんぽう] pada konteks ini berarti “tata bahasa”.",
  "“kosakata” adalah makna 単語[たんご], bukan 文法[ぶんぽう].",
  "“soal latihan” adalah makna 練習問題[れんしゅうもんだい], bukan 文法[ぶんぽう]."
]),q("Pilih kata yang tepat untuk makna “tata bahasa” dalam kalimat berikut.","（　）を勉強[べんきょう]します。",[
  "発音[はつおん]",
  "単語[たんご]",
  "文法[ぶんぽう]",
  "練習問題[れんしゅうもんだい]"
],2,[
  "発音[はつおん] bermakna “pelafalan”, bukan “tata bahasa” yang diminta. Perhatikan konteks kalimat.",
  "単語[たんご] bermakna “kosakata”, bukan “tata bahasa” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 文法[ぶんぽう] untuk menyampaikan “tata bahasa” dalam konteks contoh: Saya belajar tata bahasa.",
  "練習問題[れんしゅうもんだい] bermakna “soal latihan”, bukan “tata bahasa” yang diminta. Perhatikan konteks kalimat."
])),
  w("V654","kosakata","Kata “kosakata” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","新[あたら]しい単語[たんご]を覚[おぼ]えます。","Saya menghafal kosakata baru.",q("Apa makna kata atau ungkapan berikut?","単語[たんご]",[
  "tata bahasa",
  "kanji",
  "kosakata",
  "pelafalan"
],2,[
  "“tata bahasa” adalah makna 文法[ぶんぽう], bukan 単語[たんご].",
  "“kanji” adalah makna 漢字[かんじ], bukan 単語[たんご].",
  "Tepat. 単語[たんご] pada konteks ini berarti “kosakata”.",
  "“pelafalan” adalah makna 発音[はつおん], bukan 単語[たんご]."
]),q("Pilih kata yang tepat untuk makna “kosakata” dalam kalimat berikut.","新[あたら]しい（　）を覚[おぼ]えます。",[
  "文法[ぶんぽう]",
  "漢字[かんじ]",
  "発音[はつおん]",
  "単語[たんご]"
],3,[
  "文法[ぶんぽう] bermakna “tata bahasa”, bukan “kosakata” yang diminta. Perhatikan konteks kalimat.",
  "漢字[かんじ] bermakna “kanji”, bukan “kosakata” yang diminta. Perhatikan konteks kalimat.",
  "発音[はつおん] bermakna “pelafalan”, bukan “kosakata” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 単語[たんご] untuk menyampaikan “kosakata” dalam konteks contoh: Saya menghafal kosakata baru."
])),
  w("V655","kanji","Kata “kanji” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","漢字[かんじ]を読[よ]みます。","Saya membaca kanji.",q("Apa makna kata atau ungkapan berikut?","漢字[かんじ]",[
  "kosakata",
  "hiragana",
  "tata bahasa",
  "kanji"
],3,[
  "“kosakata” adalah makna 単語[たんご], bukan 漢字[かんじ].",
  "“hiragana” adalah makna 平仮名[ひらがな], bukan 漢字[かんじ].",
  "“tata bahasa” adalah makna 文法[ぶんぽう], bukan 漢字[かんじ].",
  "Tepat. 漢字[かんじ] pada konteks ini berarti “kanji”."
]),q("Pilih kata yang tepat untuk makna “kanji” dalam kalimat berikut.","（　）を読[よ]みます。",[
  "漢字[かんじ]",
  "単語[たんご]",
  "平仮名[ひらがな]",
  "文法[ぶんぽう]"
],0,[
  "Tepat. Gunakan 漢字[かんじ] untuk menyampaikan “kanji” dalam konteks contoh: Saya membaca kanji.",
  "単語[たんご] bermakna “kosakata”, bukan “kanji” yang diminta. Perhatikan konteks kalimat.",
  "平仮名[ひらがな] bermakna “hiragana”, bukan “kanji” yang diminta. Perhatikan konteks kalimat.",
  "文法[ぶんぽう] bermakna “tata bahasa”, bukan “kanji” yang diminta. Perhatikan konteks kalimat."
])),
  w("V656","hiragana","Kata “hiragana” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","平仮名[ひらがな]を書[か]きます。","Saya menulis hiragana.",q("Apa makna kata atau ungkapan berikut?","平仮名[ひらがな]",[
  "hiragana",
  "kanji",
  "katakana",
  "kosakata"
],0,[
  "Tepat. 平仮名[ひらがな] pada konteks ini berarti “hiragana”.",
  "“kanji” adalah makna 漢字[かんじ], bukan 平仮名[ひらがな].",
  "“katakana” adalah makna 片仮名[カタカナ], bukan 平仮名[ひらがな].",
  "“kosakata” adalah makna 単語[たんご], bukan 平仮名[ひらがな]."
]),q("Pilih kata yang tepat untuk makna “hiragana” dalam kalimat berikut.","（　）を書[か]きます。",[
  "漢字[かんじ]",
  "平仮名[ひらがな]",
  "片仮名[カタカナ]",
  "単語[たんご]"
],1,[
  "漢字[かんじ] bermakna “kanji”, bukan “hiragana” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 平仮名[ひらがな] untuk menyampaikan “hiragana” dalam konteks contoh: Saya menulis hiragana.",
  "片仮名[カタカナ] bermakna “katakana”, bukan “hiragana” yang diminta. Perhatikan konteks kalimat.",
  "単語[たんご] bermakna “kosakata”, bukan “hiragana” yang diminta. Perhatikan konteks kalimat."
])),
  w("V657","katakana","Kata “katakana” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","片仮名[カタカナ]を練習[れんしゅう]します。","Saya berlatih katakana.",q("Apa makna kata atau ungkapan berikut?","片仮名[カタカナ]",[
  "hiragana",
  "katakana",
  "bacaan tertulis",
  "kanji"
],1,[
  "“hiragana” adalah makna 平仮名[ひらがな], bukan 片仮名[カタカナ].",
  "Tepat. 片仮名[カタカナ] pada konteks ini berarti “katakana”.",
  "“bacaan tertulis” adalah makna 文章[ぶんしょう], bukan 片仮名[カタカナ].",
  "“kanji” adalah makna 漢字[かんじ], bukan 片仮名[カタカナ]."
]),q("Pilih kata yang tepat untuk makna “katakana” dalam kalimat berikut.","（　）を練習[れんしゅう]します。",[
  "平仮名[ひらがな]",
  "文章[ぶんしょう]",
  "片仮名[カタカナ]",
  "漢字[かんじ]"
],2,[
  "平仮名[ひらがな] bermakna “hiragana”, bukan “katakana” yang diminta. Perhatikan konteks kalimat.",
  "文章[ぶんしょう] bermakna “bacaan tertulis”, bukan “katakana” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 片仮名[カタカナ] untuk menyampaikan “katakana” dalam konteks contoh: Saya berlatih katakana.",
  "漢字[かんじ] bermakna “kanji”, bukan “katakana” yang diminta. Perhatikan konteks kalimat."
])),
  w("V658","bacaan tertulis","Kata “bacaan tertulis” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","短[みじか]い文章[ぶんしょう]を読[よ]みます。","Saya membaca bacaan pendek.",q("Apa makna kata atau ungkapan berikut?","文章[ぶんしょう]",[
  "katakana",
  "karangan",
  "bacaan tertulis",
  "hiragana"
],2,[
  "“katakana” adalah makna 片仮名[カタカナ], bukan 文章[ぶんしょう].",
  "“karangan” adalah makna 作文[さくぶん], bukan 文章[ぶんしょう].",
  "Tepat. 文章[ぶんしょう] pada konteks ini berarti “bacaan tertulis”.",
  "“hiragana” adalah makna 平仮名[ひらがな], bukan 文章[ぶんしょう]."
]),q("Pilih kata yang tepat untuk makna “bacaan tertulis” dalam kalimat berikut.","短[みじか]い（　）を読[よ]みます。",[
  "片仮名[カタカナ]",
  "作文[さくぶん]",
  "平仮名[ひらがな]",
  "文章[ぶんしょう]"
],3,[
  "片仮名[カタカナ] bermakna “katakana”, bukan “bacaan tertulis” yang diminta. Perhatikan konteks kalimat.",
  "作文[さくぶん] bermakna “karangan”, bukan “bacaan tertulis” yang diminta. Perhatikan konteks kalimat.",
  "平仮名[ひらがな] bermakna “hiragana”, bukan “bacaan tertulis” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 文章[ぶんしょう] untuk menyampaikan “bacaan tertulis” dalam konteks contoh: Saya membaca bacaan pendek."
])),
  w("V659","karangan","Kata “karangan” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","日本語[にほんご]で作文[さくぶん]を書[か]きます。","Saya menulis karangan dalam bahasa Jepang.",q("Apa makna kata atau ungkapan berikut?","作文[さくぶん]",[
  "bacaan tertulis",
  "mata pelajaran",
  "katakana",
  "karangan"
],3,[
  "“bacaan tertulis” adalah makna 文章[ぶんしょう], bukan 作文[さくぶん].",
  "“mata pelajaran” adalah makna 教科[きょうか], bukan 作文[さくぶん].",
  "“katakana” adalah makna 片仮名[カタカナ], bukan 作文[さくぶん].",
  "Tepat. 作文[さくぶん] pada konteks ini berarti “karangan”."
]),q("Pilih kata yang tepat untuk makna “karangan” dalam kalimat berikut.","日本語[にほんご]で（　）を書[か]きます。",[
  "作文[さくぶん]",
  "文章[ぶんしょう]",
  "教科[きょうか]",
  "片仮名[カタカナ]"
],0,[
  "Tepat. Gunakan 作文[さくぶん] untuk menyampaikan “karangan” dalam konteks contoh: Saya menulis karangan dalam bahasa Jepang.",
  "文章[ぶんしょう] bermakna “bacaan tertulis”, bukan “karangan” yang diminta. Perhatikan konteks kalimat.",
  "教科[きょうか] bermakna “mata pelajaran”, bukan “karangan” yang diminta. Perhatikan konteks kalimat.",
  "片仮名[カタカナ] bermakna “katakana”, bukan “karangan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V660","mata pelajaran","Kata “mata pelajaran” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","好[す]きな教科[きょうか]は数学[すうがく]です。","Mata pelajaran favorit saya matematika.",q("Apa makna kata atau ungkapan berikut?","教科[きょうか]",[
  "mata pelajaran",
  "karangan",
  "matematika",
  "bacaan tertulis"
],0,[
  "Tepat. 教科[きょうか] pada konteks ini berarti “mata pelajaran”.",
  "“karangan” adalah makna 作文[さくぶん], bukan 教科[きょうか].",
  "“matematika” adalah makna 数学[すうがく], bukan 教科[きょうか].",
  "“bacaan tertulis” adalah makna 文章[ぶんしょう], bukan 教科[きょうか]."
]),q("Pilih kata yang tepat untuk makna “mata pelajaran” dalam kalimat berikut.","好[す]きな（　）は数学[すうがく]です。",[
  "作文[さくぶん]",
  "教科[きょうか]",
  "数学[すうがく]",
  "文章[ぶんしょう]"
],1,[
  "作文[さくぶん] bermakna “karangan”, bukan “mata pelajaran” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 教科[きょうか] untuk menyampaikan “mata pelajaran” dalam konteks contoh: Mata pelajaran favorit saya matematika.",
  "数学[すうがく] bermakna “matematika”, bukan “mata pelajaran” yang diminta. Perhatikan konteks kalimat.",
  "文章[ぶんしょう] bermakna “bacaan tertulis”, bukan “mata pelajaran” yang diminta. Perhatikan konteks kalimat."
])),
  w("V661","matematika","Kata “matematika” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","数学[すうがく]が好[す]きです。","Saya suka matematika.",q("Apa makna kata atau ungkapan berikut?","数学[すうがく]",[
  "mata pelajaran",
  "matematika",
  "sejarah",
  "karangan"
],1,[
  "“mata pelajaran” adalah makna 教科[きょうか], bukan 数学[すうがく].",
  "Tepat. 数学[すうがく] pada konteks ini berarti “matematika”.",
  "“sejarah” adalah makna 歴史[れきし], bukan 数学[すうがく].",
  "“karangan” adalah makna 作文[さくぶん], bukan 数学[すうがく]."
]),q("Pilih kata yang tepat untuk makna “matematika” dalam kalimat berikut.","（　）が好[す]きです。",[
  "教科[きょうか]",
  "歴史[れきし]",
  "数学[すうがく]",
  "作文[さくぶん]"
],2,[
  "教科[きょうか] bermakna “mata pelajaran”, bukan “matematika” yang diminta. Perhatikan konteks kalimat.",
  "歴史[れきし] bermakna “sejarah”, bukan “matematika” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 数学[すうがく] untuk menyampaikan “matematika” dalam konteks contoh: Saya suka matematika.",
  "作文[さくぶん] bermakna “karangan”, bukan “matematika” yang diminta. Perhatikan konteks kalimat."
])),
  w("V662","sejarah","Kata “sejarah” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","歴史[れきし]を勉強[べんきょう]します。","Saya belajar sejarah.",q("Apa makna kata atau ungkapan berikut?","歴史[れきし]",[
  "matematika",
  "IPA; ilmu pengetahuan alam",
  "sejarah",
  "mata pelajaran"
],2,[
  "“matematika” adalah makna 数学[すうがく], bukan 歴史[れきし].",
  "“IPA; ilmu pengetahuan alam” adalah makna 理科[りか], bukan 歴史[れきし].",
  "Tepat. 歴史[れきし] pada konteks ini berarti “sejarah”.",
  "“mata pelajaran” adalah makna 教科[きょうか], bukan 歴史[れきし]."
]),q("Pilih kata yang tepat untuk makna “sejarah” dalam kalimat berikut.","（　）を勉強[べんきょう]します。",[
  "数学[すうがく]",
  "理科[りか]",
  "教科[きょうか]",
  "歴史[れきし]"
],3,[
  "数学[すうがく] bermakna “matematika”, bukan “sejarah” yang diminta. Perhatikan konteks kalimat.",
  "理科[りか] bermakna “IPA; ilmu pengetahuan alam”, bukan “sejarah” yang diminta. Perhatikan konteks kalimat.",
  "教科[きょうか] bermakna “mata pelajaran”, bukan “sejarah” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 歴史[れきし] untuk menyampaikan “sejarah” dalam konteks contoh: Saya belajar sejarah."
])),
  w("V663","IPA; ilmu pengetahuan alam","Kata “IPA; ilmu pengetahuan alam” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","理科[りか]の授業[じゅぎょう]があります。","Ada pelajaran IPA.",q("Apa makna kata atau ungkapan berikut?","理科[りか]",[
  "sejarah",
  "pendidikan jasmani",
  "matematika",
  "IPA; ilmu pengetahuan alam"
],3,[
  "“sejarah” adalah makna 歴史[れきし], bukan 理科[りか].",
  "“pendidikan jasmani” adalah makna 体育[たいいく], bukan 理科[りか].",
  "“matematika” adalah makna 数学[すうがく], bukan 理科[りか].",
  "Tepat. 理科[りか] pada konteks ini berarti “IPA; ilmu pengetahuan alam”."
]),q("Pilih kata yang tepat untuk makna “IPA; ilmu pengetahuan alam” dalam kalimat berikut.","（　）の授業[じゅぎょう]があります。",[
  "理科[りか]",
  "歴史[れきし]",
  "体育[たいいく]",
  "数学[すうがく]"
],0,[
  "Tepat. Gunakan 理科[りか] untuk menyampaikan “IPA; ilmu pengetahuan alam” dalam konteks contoh: Ada pelajaran IPA.",
  "歴史[れきし] bermakna “sejarah”, bukan “IPA; ilmu pengetahuan alam” yang diminta. Perhatikan konteks kalimat.",
  "体育[たいいく] bermakna “pendidikan jasmani”, bukan “IPA; ilmu pengetahuan alam” yang diminta. Perhatikan konteks kalimat.",
  "数学[すうがく] bermakna “matematika”, bukan “IPA; ilmu pengetahuan alam” yang diminta. Perhatikan konteks kalimat."
])),
  w("V664","pendidikan jasmani","Kata “pendidikan jasmani” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","今日[きょう]は体育[たいいく]の授業[じゅぎょう]です。","Hari ini ada pelajaran olahraga.",q("Apa makna kata atau ungkapan berikut?","体育[たいいく]",[
  "pendidikan jasmani",
  "IPA; ilmu pengetahuan alam",
  "membaca nyaring",
  "sejarah"
],0,[
  "Tepat. 体育[たいいく] pada konteks ini berarti “pendidikan jasmani”.",
  "“IPA; ilmu pengetahuan alam” adalah makna 理科[りか], bukan 体育[たいいく].",
  "“membaca nyaring” adalah makna 音読[おんどく], bukan 体育[たいいく].",
  "“sejarah” adalah makna 歴史[れきし], bukan 体育[たいいく]."
]),q("Pilih kata yang tepat untuk makna “pendidikan jasmani” dalam kalimat berikut.","今日[きょう]は（　）の授業[じゅぎょう]です。",[
  "理科[りか]",
  "体育[たいいく]",
  "音読[おんどく]",
  "歴史[れきし]"
],1,[
  "理科[りか] bermakna “IPA; ilmu pengetahuan alam”, bukan “pendidikan jasmani” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 体育[たいいく] untuk menyampaikan “pendidikan jasmani” dalam konteks contoh: Hari ini ada pelajaran olahraga.",
  "音読[おんどく] bermakna “membaca nyaring”, bukan “pendidikan jasmani” yang diminta. Perhatikan konteks kalimat.",
  "歴史[れきし] bermakna “sejarah”, bukan “pendidikan jasmani” yang diminta. Perhatikan konteks kalimat."
])),
  w("V665","membaca nyaring","Kata “membaca nyaring” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","毎日[まいにち]音読[おんどく]をします。","Saya membaca nyaring setiap hari.",q("Apa makna kata atau ungkapan berikut?","音読[おんどく]",[
  "pendidikan jasmani",
  "membaca nyaring",
  "papan tulis hitam",
  "IPA; ilmu pengetahuan alam"
],1,[
  "“pendidikan jasmani” adalah makna 体育[たいいく], bukan 音読[おんどく].",
  "Tepat. 音読[おんどく] pada konteks ini berarti “membaca nyaring”.",
  "“papan tulis hitam” adalah makna 黒板[こくばん], bukan 音読[おんどく].",
  "“IPA; ilmu pengetahuan alam” adalah makna 理科[りか], bukan 音読[おんどく]."
]),q("Pilih kata yang tepat untuk makna “membaca nyaring” dalam kalimat berikut.","毎日[まいにち]（　）をします。",[
  "体育[たいいく]",
  "黒板[こくばん]",
  "音読[おんどく]",
  "理科[りか]"
],2,[
  "体育[たいいく] bermakna “pendidikan jasmani”, bukan “membaca nyaring” yang diminta. Perhatikan konteks kalimat.",
  "黒板[こくばん] bermakna “papan tulis hitam”, bukan “membaca nyaring” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 音読[おんどく] untuk menyampaikan “membaca nyaring” dalam konteks contoh: Saya membaca nyaring setiap hari.",
  "理科[りか] bermakna “IPA; ilmu pengetahuan alam”, bukan “membaca nyaring” yang diminta. Perhatikan konteks kalimat."
])),
  w("V666","papan tulis hitam","Kata “papan tulis hitam” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","ここに黒板[こくばん]があります。","Di sini ada papan tulis hitam.",q("Apa makna kata atau ungkapan berikut?","黒板[こくばん]",[
  "membaca nyaring",
  "papan tulis putih",
  "papan tulis hitam",
  "pendidikan jasmani"
],2,[
  "“membaca nyaring” adalah makna 音読[おんどく], bukan 黒板[こくばん].",
  "“papan tulis putih” adalah makna 白板[はくばん], bukan 黒板[こくばん].",
  "Tepat. 黒板[こくばん] pada konteks ini berarti “papan tulis hitam”.",
  "“pendidikan jasmani” adalah makna 体育[たいいく], bukan 黒板[こくばん]."
]),q("Pilih kata yang tepat untuk makna “papan tulis hitam” dalam kalimat berikut.","ここに（　）があります。",[
  "音読[おんどく]",
  "白板[はくばん]",
  "体育[たいいく]",
  "黒板[こくばん]"
],3,[
  "音読[おんどく] bermakna “membaca nyaring”, bukan “papan tulis hitam” yang diminta. Perhatikan konteks kalimat.",
  "白板[はくばん] bermakna “papan tulis putih”, bukan “papan tulis hitam” yang diminta. Perhatikan konteks kalimat.",
  "体育[たいいく] bermakna “pendidikan jasmani”, bukan “papan tulis hitam” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 黒板[こくばん] untuk menyampaikan “papan tulis hitam” dalam konteks contoh: Di sini ada papan tulis hitam."
])),
  w("V667","papan tulis putih","Kata “papan tulis putih” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","白板[はくばん]を使[つか]います。","Saya memakai papan tulis putih.",q("Apa makna kata atau ungkapan berikut?","白板[はくばん]",[
  "papan tulis hitam",
  "membaca nyaring",
  "jadwal pelajaran",
  "papan tulis putih"
],3,[
  "“papan tulis hitam” adalah makna 黒板[こくばん], bukan 白板[はくばん].",
  "“membaca nyaring” adalah makna 音読[おんどく], bukan 白板[はくばん].",
  "“jadwal pelajaran” adalah makna 時間割[じかんわり], bukan 白板[はくばん].",
  "Tepat. 白板[はくばん] pada konteks ini berarti “papan tulis putih”."
]),q("Pilih kata yang tepat untuk makna “papan tulis putih” dalam kalimat berikut.","（　）を使[つか]います。",[
  "白板[はくばん]",
  "黒板[こくばん]",
  "音読[おんどく]",
  "時間割[じかんわり]"
],0,[
  "Tepat. Gunakan 白板[はくばん] untuk menyampaikan “papan tulis putih” dalam konteks contoh: Saya memakai papan tulis putih.",
  "黒板[こくばん] bermakna “papan tulis hitam”, bukan “papan tulis putih” yang diminta. Perhatikan konteks kalimat.",
  "音読[おんどく] bermakna “membaca nyaring”, bukan “papan tulis putih” yang diminta. Perhatikan konteks kalimat.",
  "時間割[じかんわり] bermakna “jadwal pelajaran”, bukan “papan tulis putih” yang diminta. Perhatikan konteks kalimat."
])),
  w("V668","loker","Dalam tema sekolah dan pembelajaran, kata ini menunjuk loker. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","ロッカーはどこですか。","Di mana loker?",q("Apa makna kata atau ungkapan berikut?","ロッカー",[
  "loker",
  "papan tulis putih",
  "jadwal pelajaran",
  "papan tulis hitam"
],0,[
  "Tepat. ロッカー pada konteks ini berarti “loker”.",
  "“papan tulis putih” adalah makna 白板[はくばん], bukan ロッカー.",
  "“jadwal pelajaran” adalah makna 時間割[じかんわり], bukan ロッカー.",
  "“papan tulis hitam” adalah makna 黒板[こくばん], bukan ロッカー."
]),q("Pilih kata yang tepat untuk makna “loker” dalam kalimat berikut.","（　）はどこですか。",[
  "白板[はくばん]",
  "ロッカー",
  "時間割[じかんわり]",
  "黒板[こくばん]"
],1,[
  "白板[はくばん] bermakna “papan tulis putih”, bukan “loker” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan ロッカー untuk menyampaikan “loker” dalam konteks contoh: Di mana loker?",
  "時間割[じかんわり] bermakna “jadwal pelajaran”, bukan “loker” yang diminta. Perhatikan konteks kalimat.",
  "黒板[こくばん] bermakna “papan tulis hitam”, bukan “loker” yang diminta. Perhatikan konteks kalimat."
])),
  w("V669","jadwal pelajaran","Kata “jadwal pelajaran” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","時間割[じかんわり]を確認[かくにん]します。","Saya memeriksa jadwal pelajaran.",q("Apa makna kata atau ungkapan berikut?","時間割[じかんわり]",[
  "jam istirahat",
  "jadwal pelajaran",
  "papan tulis putih",
  "istirahat makan siang"
],1,[
  "“jam istirahat” adalah makna 休[やす]み時間[じかん], bukan 時間割[じかんわり].",
  "Tepat. 時間割[じかんわり] pada konteks ini berarti “jadwal pelajaran”.",
  "“papan tulis putih” adalah makna 白板[はくばん], bukan 時間割[じかんわり].",
  "“istirahat makan siang” adalah makna 昼休[ひるやす]み, bukan 時間割[じかんわり]."
]),q("Pilih kata yang tepat untuk makna “jadwal pelajaran” dalam kalimat berikut.","（　）を確認[かくにん]します。",[
  "休[やす]み時間[じかん]",
  "白板[はくばん]",
  "時間割[じかんわり]",
  "昼休[ひるやす]み"
],2,[
  "休[やす]み時間[じかん] bermakna “jam istirahat”, bukan “jadwal pelajaran” yang diminta. Perhatikan konteks kalimat.",
  "白板[はくばん] bermakna “papan tulis putih”, bukan “jadwal pelajaran” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 時間割[じかんわり] untuk menyampaikan “jadwal pelajaran” dalam konteks contoh: Saya memeriksa jadwal pelajaran.",
  "昼休[ひるやす]み bermakna “istirahat makan siang”, bukan “jadwal pelajaran” yang diminta. Perhatikan konteks kalimat."
])),
  w("V670","jam istirahat","Kata “jam istirahat” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","休[やす]み時間[じかん]に本[ほん]を読[よ]みます。","Saya membaca buku saat jam istirahat.",q("Apa makna kata atau ungkapan berikut?","休[やす]み時間[じかん]",[
  "jadwal pelajaran",
  "istirahat makan siang",
  "jam istirahat",
  "diagram"
],2,[
  "“jadwal pelajaran” adalah makna 時間割[じかんわり], bukan 休[やす]み時間[じかん].",
  "“istirahat makan siang” adalah makna 昼休[ひるやす]み, bukan 休[やす]み時間[じかん].",
  "Tepat. 休[やす]み時間[じかん] pada konteks ini berarti “jam istirahat”.",
  "“diagram” adalah makna 図[ず], bukan 休[やす]み時間[じかん]."
]),q("Pilih kata yang tepat untuk makna “jam istirahat” dalam kalimat berikut.","（　）に本[ほん]を読[よ]みます。",[
  "時間割[じかんわり]",
  "昼休[ひるやす]み",
  "図[ず]",
  "休[やす]み時間[じかん]"
],3,[
  "時間割[じかんわり] bermakna “jadwal pelajaran”, bukan “jam istirahat” yang diminta. Perhatikan konteks kalimat.",
  "昼休[ひるやす]み bermakna “istirahat makan siang”, bukan “jam istirahat” yang diminta. Perhatikan konteks kalimat.",
  "図[ず] bermakna “diagram”, bukan “jam istirahat” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 休[やす]み時間[じかん] untuk menyampaikan “jam istirahat” dalam konteks contoh: Saya membaca buku saat jam istirahat."
])),
  w("V671","istirahat makan siang","Kata “istirahat makan siang” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","昼休[ひるやす]みにご飯[はん]を食[た]べます。","Saya makan saat istirahat siang.",q("Apa makna kata atau ungkapan berikut?","昼休[ひるやす]み",[
  "jam istirahat",
  "diagram",
  "jadwal pelajaran",
  "istirahat makan siang"
],3,[
  "“jam istirahat” adalah makna 休[やす]み時間[じかん], bukan 昼休[ひるやす]み.",
  "“diagram” adalah makna 図[ず], bukan 昼休[ひるやす]み.",
  "“jadwal pelajaran” adalah makna 時間割[じかんわり], bukan 昼休[ひるやす]み.",
  "Tepat. 昼休[ひるやす]み pada konteks ini berarti “istirahat makan siang”."
]),q("Pilih kata yang tepat untuk makna “istirahat makan siang” dalam kalimat berikut.","（　）にご飯[はん]を食[た]べます。",[
  "昼休[ひるやす]み",
  "休[やす]み時間[じかん]",
  "図[ず]",
  "時間割[じかんわり]"
],0,[
  "Tepat. Gunakan 昼休[ひるやす]み untuk menyampaikan “istirahat makan siang” dalam konteks contoh: Saya makan saat istirahat siang.",
  "休[やす]み時間[じかん] bermakna “jam istirahat”, bukan “istirahat makan siang” yang diminta. Perhatikan konteks kalimat.",
  "図[ず] bermakna “diagram”, bukan “istirahat makan siang” yang diminta. Perhatikan konteks kalimat.",
  "時間割[じかんわり] bermakna “jadwal pelajaran”, bukan “istirahat makan siang” yang diminta. Perhatikan konteks kalimat."
])),
  w("V672","diagram","Kata “diagram” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","図[ず]を見[み]てください。","Silakan lihat diagram.",
q("Apa makna kata atau ungkapan berikut?","図[ず]",["diagram","istirahat makan siang","papan tulis hitam","jam istirahat"],0,["Tepat. 図[ず] pada konteks ini berarti “diagram”.","“istirahat makan siang” adalah makna 昼休[ひるやす]み, bukan 図[ず].","“papan tulis hitam” adalah makna 黒板[こくばん], bukan 図[ず].","“jam istirahat” adalah makna 休[やす]み時間[じかん], bukan 図[ず]."]),
q("Pilih kata yang tepat untuk makna “diagram” dalam kalimat berikut.","（　）を見[み]てください。",["昼休[ひるやす]み","図[ず]","黒板[こくばん]","休[やす]み時間[じかん]"],1,["昼休[ひるやす]み bermakna “istirahat makan siang”, bukan “diagram” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 図[ず] untuk menyampaikan “diagram” dalam konteks contoh: Silakan lihat diagram.","黒板[こくばん] bermakna “papan tulis hitam”, bukan “diagram” yang diminta. Perhatikan konteks kalimat.","休[やす]み時間[じかん] bermakna “jam istirahat”, bukan “diagram” yang diminta. Perhatikan konteks kalimat."])),
  w("V673","tabel; bagan","Kata “tabel; bagan” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","この表[ひょう]を見[み]てください。","Silakan lihat tabel ini.",
q("Apa makna kata atau ungkapan berikut?","表[ひょう]",["papan tulis hitam","tabel; bagan","baris","istirahat makan siang"],1,["“papan tulis hitam” adalah makna 黒板[こくばん], bukan 表[ひょう].","Tepat. 表[ひょう] pada konteks ini berarti “tabel; bagan”.","“baris” adalah makna 行[ぎょう], bukan 表[ひょう].","“istirahat makan siang” adalah makna 昼休[ひるやす]み, bukan 表[ひょう]."]),
q("Pilih kata yang tepat untuk makna “tabel; bagan” dalam kalimat berikut.","この（　）を見[み]てください。",["黒板[こくばん]","行[ぎょう]","表[ひょう]","昼休[ひるやす]み"],2,["黒板[こくばん] bermakna “papan tulis hitam”, bukan “tabel; bagan” yang diminta. Perhatikan konteks kalimat.","行[ぎょう] bermakna “baris”, bukan “tabel; bagan” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 表[ひょう] untuk menyampaikan “tabel; bagan” dalam konteks contoh: Silakan lihat tabel ini.","昼休[ひるやす]み bermakna “istirahat makan siang”, bukan “tabel; bagan” yang diminta. Perhatikan konteks kalimat."])),
  w("V674","baris","Kata “baris” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","三行目[さんぎょうめ]を読[よ]んでください。","Silakan baca baris ketiga.",q("Apa makna kata atau ungkapan berikut?","行[ぎょう]",[
  "tabel; bagan",
  "halaman",
  "baris",
  "diagram"
],2,[
  "“tabel; bagan” adalah makna 表[ひょう], bukan 行[ぎょう].",
  "“halaman” adalah makna ページ, bukan 行[ぎょう].",
  "Tepat. 行[ぎょう] pada konteks ini berarti “baris”.",
  "“diagram” adalah makna 図[ず], bukan 行[ぎょう]."
]),q("Pilih kata yang tepat untuk makna “baris” dalam kalimat berikut.","教科書[きょうかしょ]の一（　）目[め]を読[よ]んでください。",[
  "表[ひょう]",
  "ページ",
  "図[ず]",
  "行[ぎょう]"
],3,[
  "表[ひょう] bermakna “tabel; bagan”, bukan “baris” yang diminta. Perhatikan konteks kalimat.",
  "ページ bermakna “halaman”, bukan “baris” yang diminta. Perhatikan konteks kalimat.",
  "図[ず] bermakna “diagram”, bukan “baris” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 行[ぎょう] untuk menyampaikan “baris” dalam kalimat ini: Silakan baca baris pertama buku pelajaran."
])),
  w("V675","halaman","Kata “halaman” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","十[じゅう]ページを開[ひら]いてください。","Silakan buka halaman sepuluh.",q("Apa makna kata atau ungkapan berikut?","ページ",[
  "baris",
  "latihan menyimak",
  "tabel; bagan",
  "halaman"
],3,[
  "“baris” adalah makna 行[ぎょう], bukan ページ.",
  "“latihan menyimak” adalah makna 聞[き]き取[と]り, bukan ページ.",
  "“tabel; bagan” adalah makna 表[ひょう], bukan ページ.",
  "Tepat. ページ pada konteks ini berarti “halaman”."
]),q("Pilih kata yang tepat untuk makna “halaman” dalam kalimat berikut.","十[じゅう]（　）を開[ひら]いてください。",[
  "ページ",
  "行[ぎょう]",
  "聞[き]き取[と]り",
  "表[ひょう]"
],0,[
  "Tepat. Gunakan ページ untuk menyampaikan “halaman” dalam konteks contoh: Silakan buka halaman sepuluh.",
  "行[ぎょう] bermakna “baris”, bukan “halaman” yang diminta. Perhatikan konteks kalimat.",
  "聞[き]き取[と]り bermakna “latihan menyimak”, bukan “halaman” yang diminta. Perhatikan konteks kalimat.",
  "表[ひょう] bermakna “tabel; bagan”, bukan “halaman” yang diminta. Perhatikan konteks kalimat."
])),
  w("V676","latihan menyimak","Kata “latihan menyimak” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","聞[き]き取[と]りの練習[れんしゅう]をします。","Saya melakukan latihan menyimak.",q("Apa makna kata atau ungkapan berikut?","聞[き]き取[と]り",[
  "latihan menyimak",
  "halaman",
  "dikte",
  "baris"
],0,[
  "Tepat. 聞[き]き取[と]り pada konteks ini berarti “latihan menyimak”.",
  "“halaman” adalah makna ページ, bukan 聞[き]き取[と]り.",
  "“dikte” adalah makna 書[か]き取[と]り, bukan 聞[き]き取[と]り.",
  "“baris” adalah makna 行[ぎょう], bukan 聞[き]き取[と]り."
]),q("Pilih kata yang tepat untuk makna “latihan menyimak” dalam kalimat berikut.","（　）の練習[れんしゅう]をします。",[
  "ページ",
  "聞[き]き取[と]り",
  "書[か]き取[と]り",
  "行[ぎょう]"
],1,[
  "ページ bermakna “halaman”, bukan “latihan menyimak” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 聞[き]き取[と]り untuk menyampaikan “latihan menyimak” dalam konteks contoh: Saya melakukan latihan menyimak.",
  "書[か]き取[と]り bermakna “dikte”, bukan “latihan menyimak” yang diminta. Perhatikan konteks kalimat.",
  "行[ぎょう] bermakna “baris”, bukan “latihan menyimak” yang diminta. Perhatikan konteks kalimat."
])),
  w("V677","dikte","Kata “dikte” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","書[か]き取[と]りを練習[れんしゅう]します。","Saya berlatih dikte.",q("Apa makna kata atau ungkapan berikut?","書[か]き取[と]り",[
  "latihan menyimak",
  "dikte",
  "halaman",
  "kesalahan"
],1,[
  "“latihan menyimak” adalah makna 聞[き]き取[と]り, bukan 書[か]き取[と]り.",
  "Tepat. 書[か]き取[と]り pada konteks ini berarti “dikte”.",
  "“halaman” adalah makna ページ, bukan 書[か]き取[と]り.",
  "“kesalahan” adalah makna 間違[まちが]い, bukan 書[か]き取[と]り."
]),q("Pilih kata yang tepat untuk makna “dikte” dalam kalimat berikut.","（　）を練習[れんしゅう]します。",[
  "聞[き]き取[と]り",
  "ページ",
  "書[か]き取[と]り",
  "間違[まちが]い"
],2,[
  "聞[き]き取[と]り bermakna “latihan menyimak”, bukan “dikte” yang diminta. Perhatikan konteks kalimat.",
  "ページ bermakna “halaman”, bukan “dikte” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 書[か]き取[と]り untuk menyampaikan “dikte” dalam konteks contoh: Saya berlatih dikte.",
  "間違[まちが]い bermakna “kesalahan”, bukan “dikte” yang diminta. Perhatikan konteks kalimat."
])),
  w("V678","benar","正[ただ]しい menerangkan sifat atau keadaan. Dalam predikat sopan Nは正[ただ]しいです, kata sifat い tidak kehilangan akhiran い.","正[ただ]しい答[こた]えを選[えら]んでください。","Silakan pilih jawaban yang benar.",q("Apa makna kata atau ungkapan berikut?","正[ただ]しい",[
  "dikte",
  "kesalahan",
  "benar",
  "latihan menyimak"
],2,[
  "“dikte” adalah makna 書[か]き取[と]り, bukan 正[ただ]しい.",
  "“kesalahan” adalah makna 間違[まちが]い, bukan 正[ただ]しい.",
  "Tepat. 正[ただ]しい pada konteks ini berarti “benar”.",
  "“latihan menyimak” adalah makna 聞[き]き取[と]り, bukan 正[ただ]しい."
]),q("Pilih kata yang tepat untuk makna “benar” dalam kalimat berikut.","（　）答[こた]えを選[えら]んでください。",[
  "書[か]き取[と]り",
  "間違[まちが]い",
  "聞[き]き取[と]り",
  "正[ただ]しい"
],3,[
  "書[か]き取[と]り bermakna “dikte”, bukan “benar” yang diminta. Perhatikan konteks kalimat.",
  "間違[まちが]い bermakna “kesalahan”, bukan “benar” yang diminta. Perhatikan konteks kalimat.",
  "聞[き]き取[と]り bermakna “latihan menyimak”, bukan “benar” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 正[ただ]しい untuk menyampaikan “benar” dalam konteks contoh: Silakan pilih jawaban yang benar."
])),
  w("V679","kesalahan","Kata “kesalahan” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","この答[こた]えには間違[まちが]いがあります。","Ada kesalahan pada jawaban ini.",q("Apa makna kata atau ungkapan berikut?","間違[まちが]い",[
  "mengulang pelajaran",
  "dikte",
  "latihan menyimak",
  "kesalahan"
],3,[
  "“mengulang pelajaran” adalah makna 復習[ふくしゅう], bukan 間違[まちが]い.",
  "“dikte” adalah makna 書[か]き取[と]り, bukan 間違[まちが]い.",
  "“latihan menyimak” adalah makna 聞[き]き取[と]り, bukan 間違[まちが]い.",
  "Tepat. 間違[まちが]い pada konteks ini berarti “kesalahan”."
]),q("Pilih kata yang tepat untuk makna “kesalahan” dalam kalimat berikut.","この答[こた]えには（　）があります。",[
  "間違[まちが]い",
  "復習[ふくしゅう]",
  "書[か]き取[と]り",
  "聞[き]き取[と]り"
],0,[
  "Tepat. Gunakan 間違[まちが]い untuk menyampaikan “kesalahan” dalam konteks contoh: Ada kesalahan pada jawaban ini.",
  "復習[ふくしゅう] bermakna “mengulang pelajaran”, bukan “kesalahan” yang diminta. Perhatikan konteks kalimat.",
  "書[か]き取[と]り bermakna “dikte”, bukan “kesalahan” yang diminta. Perhatikan konteks kalimat.",
  "聞[き]き取[と]り bermakna “latihan menyimak”, bukan “kesalahan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V680","mengulang pelajaran","Kata “mengulang pelajaran” digunakan dalam tema sekolah dan pembelajaran. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","授業[じゅぎょう]の後[あと]で復習[ふくしゅう]します。","Saya mengulang pelajaran setelah kelas.",q("Apa makna kata atau ungkapan berikut?","復習[ふくしゅう]",[
  "mengulang pelajaran",
  "kesalahan",
  "dikte",
  "latihan menyimak"
],0,[
  "Tepat. 復習[ふくしゅう] pada konteks ini berarti “mengulang pelajaran”.",
  "“kesalahan” adalah makna 間違[まちが]い, bukan 復習[ふくしゅう].",
  "“dikte” adalah makna 書[か]き取[と]り, bukan 復習[ふくしゅう].",
  "“latihan menyimak” adalah makna 聞[き]き取[と]り, bukan 復習[ふくしゅう]."
]),q("Pilih kata yang tepat untuk makna “mengulang pelajaran” dalam kalimat berikut.","授業[じゅぎょう]の後[あと]で（　）します。",[
  "間違[まちが]い",
  "復習[ふくしゅう]",
  "書[か]き取[と]り",
  "聞[き]き取[と]り"
],1,[
  "間違[まちが]い bermakna “kesalahan”, bukan “mengulang pelajaran” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 復習[ふくしゅう] untuk menyampaikan “mengulang pelajaran” dalam konteks contoh: Saya mengulang pelajaran setelah kelas.",
  "書[か]き取[と]り bermakna “dikte”, bukan “mengulang pelajaran” yang diminta. Perhatikan konteks kalimat.",
  "聞[き]き取[と]り bermakna “latihan menyimak”, bukan “mengulang pelajaran” yang diminta. Perhatikan konteks kalimat."
])),
],kanji:[
  k("K081","sekolah","Kanji 校 bermakna dasar “sekolah”. Bacaan on yang dicatat dalam inventaris: コウ; kun: —. Dalam 学校 digunakan bacaan がっこう; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "学校",
    "reading": "がっこう",
    "ja": "学校[がっこう]へ行[い]きます。",
    "translation": "Saya pergi ke sekolah."
  },
  {
    "word": "学校",
    "reading": "がっこう",
    "ja": "学校[がっこう]は駅[えき]の近[ちか]くにあります。",
    "translation": "Sekolahnya berada di dekat stasiun."
  }
],q("Apa makna dasar kanji ini?","校",[
  "berdiri",
  "sekolah",
  "toko",
  "perusahaan"
],1,[
  "“berdiri” lebih sesuai untuk kanji 立, bukan 校.",
  "Tepat, makna dasar 校 adalah “sekolah”. Makna kata utuh tetap mengikuti konteks.",
  "“toko” lebih sesuai untuk kanji 店, bukan 校.",
  "“perusahaan” lebih sesuai untuk kanji 社, bukan 校."
]),q("Pilih bacaan kata berikut.","学校",[
  "たつ",
  "みせ",
  "がっこう",
  "かいしゃいん"
],2,[
  "Bacaan たつ dipakai untuk 立つ pada materi unit ini, bukan untuk 学校.",
  "Bacaan みせ dipakai untuk 店 pada materi unit ini, bukan untuk 学校.",
  "Tepat. Kata 学校 dibaca がっこう. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan かいしゃいん dipakai untuk 会社員 pada materi unit ini, bukan untuk 学校."
])),
  k("K082","berdiri","Kanji 立 bermakna dasar “berdiri”. Bacaan on yang dicatat dalam inventaris: リツ; kun: たつ. Dalam 立つ digunakan bacaan たつ; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "立つ",
    "reading": "たつ",
    "ja": "入口[いりぐち]で立[た]ちます。",
    "translation": "Saya berdiri di dekat pintu masuk."
  },
  {
    "word": "立ちます",
    "reading": "たちます",
    "ja": "ここに立[た]ちます。",
    "translation": "Saya berdiri di sini."
  }
],q("Apa makna dasar kanji ini?","立",[
  "sekolah",
  "toko",
  "berdiri",
  "perusahaan"
],2,[
  "“sekolah” lebih sesuai untuk kanji 校, bukan 立.",
  "“toko” lebih sesuai untuk kanji 店, bukan 立.",
  "Tepat, makna dasar 立 adalah “berdiri”. Makna kata utuh tetap mengikuti konteks.",
  "“perusahaan” lebih sesuai untuk kanji 社, bukan 立."
]),q("Pilih bacaan kata berikut.","立つ",[
  "がっこう",
  "みせ",
  "かいしゃいん",
  "たつ"
],3,[
  "Bacaan がっこう dipakai untuk 学校 pada materi unit ini, bukan untuk 立つ.",
  "Bacaan みせ dipakai untuk 店 pada materi unit ini, bukan untuk 立つ.",
  "Bacaan かいしゃいん dipakai untuk 会社員 pada materi unit ini, bukan untuk 立つ.",
  "Tepat. Kata 立つ dibaca たつ. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu."
])),
  k("K083","toko","Kanji 店 bermakna dasar “toko”. Bacaan on yang dicatat dalam inventaris: テン; kun: みせ. Dalam 店 digunakan bacaan みせ; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "店",
    "reading": "みせ",
    "ja": "あの店[みせ]で本[ほん]を買[か]いました。",
    "translation": "Saya membeli buku di toko itu."
  },
  {
    "word": "店員",
    "reading": "てんいん",
    "ja": "あの人[ひと]は店員[てんいん]です。",
    "translation": "Orang itu pegawai toko."
  }
],q("Apa makna dasar kanji ini?","店",[
  "sekolah",
  "berdiri",
  "perusahaan",
  "toko"
],3,[
  "“sekolah” lebih sesuai untuk kanji 校, bukan 店.",
  "“berdiri” lebih sesuai untuk kanji 立, bukan 店.",
  "“perusahaan” lebih sesuai untuk kanji 社, bukan 店.",
  "Tepat, makna dasar 店 adalah “toko”. Makna kata utuh tetap mengikuti konteks."
]),q("Pilih bacaan kata berikut.","店",[
  "みせ",
  "がっこう",
  "たつ",
  "かいしゃいん"
],0,[
  "Tepat. Kata 店 dibaca みせ. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan がっこう dipakai untuk 学校 pada materi unit ini, bukan untuk 店.",
  "Bacaan たつ dipakai untuk 立つ pada materi unit ini, bukan untuk 店.",
  "Bacaan かいしゃいん dipakai untuk 会社員 pada materi unit ini, bukan untuk 店."
])),
  k("K084","perusahaan","Kanji 社 bermakna dasar “perusahaan”. Bacaan on yang dicatat dalam inventaris: シャ; kun: やしろ. Dalam 会社員 digunakan bacaan かいしゃいん; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "会社員",
    "reading": "かいしゃいん",
    "ja": "父[ちち]は会社員[かいしゃいん]です。",
    "translation": "Ayah saya pegawai perusahaan."
  },
  {
    "word": "社会人",
    "reading": "しゃかいじん",
    "ja": "姉[あね]は社会人[しゃかいじん]です。",
    "translation": "Kakak perempuan saya sudah bekerja."
  }
],q("Apa makna dasar kanji ini?","社",[
  "perusahaan",
  "sekolah",
  "berdiri",
  "toko"
],0,[
  "Tepat, makna dasar 社 adalah “perusahaan”. Makna kata utuh tetap mengikuti konteks.",
  "“sekolah” lebih sesuai untuk kanji 校, bukan 社.",
  "“berdiri” lebih sesuai untuk kanji 立, bukan 社.",
  "“toko” lebih sesuai untuk kanji 店, bukan 社."
]),q("Pilih bacaan kata berikut.","会社員",[
  "がっこう",
  "かいしゃいん",
  "たつ",
  "みせ"
],1,[
  "Bacaan がっこう dipakai untuk 学校 pada materi unit ini, bukan untuk 会社員.",
  "Tepat. Kata 会社員 dibaca かいしゃいん. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan たつ dipakai untuk 立つ pada materi unit ini, bukan untuk 会社員.",
  "Bacaan みせ dipakai untuk 店 pada materi unit ini, bukan untuk 会社員."
])),
  k("K085","kalimat; tulisan","Kanji 文 bermakna dasar “kalimat; tulisan”. Bacaan on yang dicatat dalam inventaris: ブン; kun: ふみ. Dalam 文法 digunakan bacaan ぶんぽう; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "文法",
    "reading": "ぶんぽう",
    "ja": "文法[ぶんぽう]を勉強[べんきょう]します。",
    "translation": "Saya belajar tata bahasa."
  },
  {
    "word": "文章",
    "reading": "ぶんしょう",
    "ja": "短[みじか]い文章[ぶんしょう]を読[よ]みます。",
    "translation": "Saya membaca bacaan pendek."
  }
],q("Apa makna dasar kanji ini?","文",[
  "sekolah",
  "kalimat; tulisan",
  "berdiri",
  "toko"
],1,[
  "“sekolah” lebih sesuai untuk kanji 校, bukan 文.",
  "Tepat, makna dasar 文 adalah “kalimat; tulisan”. Makna kata utuh tetap mengikuti konteks.",
  "“berdiri” lebih sesuai untuk kanji 立, bukan 文.",
  "“toko” lebih sesuai untuk kanji 店, bukan 文."
]),q("Pilih bacaan kata berikut.","文法",[
  "がっこう",
  "たつ",
  "ぶんぽう",
  "みせ"
],2,[
  "Bacaan がっこう dipakai untuk 学校 pada materi unit ini, bukan untuk 文法.",
  "Bacaan たつ dipakai untuk 立つ pada materi unit ini, bukan untuk 文法.",
  "Tepat. Kata 文法 dibaca ぶんぽう. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan みせ dipakai untuk 店 pada materi unit ini, bukan untuk 文法."
])),
]};
