// Obo • JLPT N5 • Unit 20. Structured as the supplied u01.mjs.
// Source IDs and readings: JLPT N5 Canonical Content Inventory v1.0.
// Indonesian explanations and exercises are newly authored; QA checks are structural.
const q=(prompt,stem,options,answer,feedback)=>({prompt,stem,options,answer,feedback});
const w=(id,meaning,usage,ja,translation,...questions)=>({id,meaning,usage,examples:[{ja,translation}],questions});
const k=(id,meaning,usage,examples,...questions)=>({id,meaning,usage,examples,questions});
export default {readyUnits:["U20"],vocabulary:[
  w("V761","pengumuman","Kata “pengumuman” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","学校[がっこう]からお知[し]らせがあります。","Ada pengumuman dari sekolah.",q("Apa makna kata atau ungkapan berikut?","お知[し]らせ",[
  "panduan; informasi",
  "pengumuman",
  "alamat",
  "nomor"
],1,[
  "“panduan; informasi” adalah makna 案内[あんない], bukan お知[し]らせ.",
  "Tepat. お知[し]らせ pada konteks ini berarti “pengumuman”.",
  "“alamat” adalah makna 住所[じゅうしょ], bukan お知[し]らせ.",
  "“nomor” adalah makna 番号[ばんごう], bukan お知[し]らせ."
]),q("Pilih kata yang tepat untuk makna “pengumuman” dalam kalimat berikut.","学校[がっこう]から（　）があります。",[
  "案内[あんない]",
  "住所[じゅうしょ]",
  "お知[し]らせ",
  "番号[ばんごう]"
],2,[
  "案内[あんない] bermakna “panduan; informasi”, bukan “pengumuman” yang diminta. Perhatikan konteks kalimat.",
  "住所[じゅうしょ] bermakna “alamat”, bukan “pengumuman” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan お知[し]らせ untuk menyampaikan “pengumuman” dalam konteks contoh: Ada pengumuman dari sekolah.",
  "番号[ばんごう] bermakna “nomor”, bukan “pengumuman” yang diminta. Perhatikan konteks kalimat."
])),
  w("V762","panduan; informasi","Kata “panduan; informasi” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","駅[えき]の案内[あんない]を読[よ]みます。","Saya membaca panduan di stasiun.",q("Apa makna kata atau ungkapan berikut?","案内[あんない]",[
  "pengumuman",
  "alamat",
  "panduan; informasi",
  "nomor"
],2,[
  "“pengumuman” adalah makna お知[し]らせ, bukan 案内[あんない].",
  "“alamat” adalah makna 住所[じゅうしょ], bukan 案内[あんない].",
  "Tepat. 案内[あんない] pada konteks ini berarti “panduan; informasi”.",
  "“nomor” adalah makna 番号[ばんごう], bukan 案内[あんない]."
]),q("Pilih kata yang tepat untuk makna “panduan; informasi” dalam kalimat berikut.","駅[えき]の（　）を読[よ]みます。",[
  "お知[し]らせ",
  "住所[じゅうしょ]",
  "番号[ばんごう]",
  "案内[あんない]"
],3,[
  "お知[し]らせ bermakna “pengumuman”, bukan “panduan; informasi” yang diminta. Perhatikan konteks kalimat.",
  "住所[じゅうしょ] bermakna “alamat”, bukan “panduan; informasi” yang diminta. Perhatikan konteks kalimat.",
  "番号[ばんごう] bermakna “nomor”, bukan “panduan; informasi” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 案内[あんない] untuk menyampaikan “panduan; informasi” dalam konteks contoh: Saya membaca panduan di stasiun."
])),
  w("V763","pusat informasi","Dalam tema pengumuman dan layanan umum, kata ini menunjuk pusat informasi. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","案内所[あんないじょ]はどこですか。","Di mana pusat informasi?",q("Apa makna kata atau ungkapan berikut?","案内所[あんないじょ]",[
  "tempat",
  "loket penerimaan",
  "panduan; informasi",
  "pusat informasi"
],3,[
  "“tempat” adalah makna 場所[ばしょ], bukan 案内所[あんないじょ].",
  "“loket penerimaan” adalah makna 受付[うけつけ], bukan 案内所[あんないじょ].",
  "“panduan; informasi” adalah makna 案内[あんない], bukan 案内所[あんないじょ].",
  "Tepat. 案内所[あんないじょ] pada konteks ini berarti “pusat informasi”."
]),q("Pilih kata yang tepat untuk makna “pusat informasi” dalam kalimat berikut.","（　）はどこですか。",[
  "案内所[あんないじょ]",
  "場所[ばしょ]",
  "受付[うけつけ]",
  "案内[あんない]"
],0,[
  "Tepat. Gunakan 案内所[あんないじょ] untuk menyampaikan “pusat informasi” dalam konteks contoh: Di mana pusat informasi?",
  "場所[ばしょ] bermakna “tempat”, bukan “pusat informasi” yang diminta. Perhatikan konteks kalimat.",
  "受付[うけつけ] bermakna “loket penerimaan”, bukan “pusat informasi” yang diminta. Perhatikan konteks kalimat.",
  "案内[あんない] bermakna “panduan; informasi”, bukan “pusat informasi” yang diminta. Perhatikan konteks kalimat."
])),
  w("V764","tempat","Dalam tema pengumuman dan layanan umum, kata ini menunjuk tempat. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","集合[しゅうごう]の場所[ばしょ]はここです。","Tempat berkumpulnya di sini.",q("Apa makna kata atau ungkapan berikut?","場所[ばしょ]",[
  "tempat",
  "pusat informasi",
  "loket penerimaan",
  "alamat"
],0,[
  "Tepat. 場所[ばしょ] pada konteks ini berarti “tempat”.",
  "“pusat informasi” adalah makna 案内所[あんないじょ], bukan 場所[ばしょ].",
  "“loket penerimaan” adalah makna 受付[うけつけ], bukan 場所[ばしょ].",
  "“alamat” adalah makna 住所[じゅうしょ], bukan 場所[ばしょ]."
]),q("Pilih kata yang tepat untuk makna “tempat” dalam kalimat berikut.","集合[しゅうごう]の（　）はここです。",[
  "案内所[あんないじょ]",
  "場所[ばしょ]",
  "受付[うけつけ]",
  "住所[じゅうしょ]"
],1,[
  "案内所[あんないじょ] bermakna “pusat informasi”, bukan “tempat” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 場所[ばしょ] untuk menyampaikan “tempat” dalam konteks contoh: Tempat berkumpulnya di sini.",
  "受付[うけつけ] bermakna “loket penerimaan”, bukan “tempat” yang diminta. Perhatikan konteks kalimat.",
  "住所[じゅうしょ] bermakna “alamat”, bukan “tempat” yang diminta. Perhatikan konteks kalimat."
])),
  w("V765","alamat","Kata “alamat” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","申込書[もうしこみしょ]に住所[じゅうしょ]を書[か]きます。","Saya menulis alamat di formulir pendaftaran.",q("Apa makna kata atau ungkapan berikut?","住所[じゅうしょ]",[
  "nomor",
  "alamat",
  "nomor telepon",
  "panduan; informasi"
],1,[
  "“nomor” adalah makna 番号[ばんごう], bukan 住所[じゅうしょ].",
  "Tepat. 住所[じゅうしょ] pada konteks ini berarti “alamat”.",
  "“nomor telepon” adalah makna 電話番号[でんわばんごう], bukan 住所[じゅうしょ].",
  "“panduan; informasi” adalah makna 案内[あんない], bukan 住所[じゅうしょ]."
]),q("Pilih kata yang tepat untuk makna “alamat” dalam kalimat berikut.","申込書[もうしこみしょ]に（　）を書[か]きます。",[
  "番号[ばんごう]",
  "電話番号[でんわばんごう]",
  "住所[じゅうしょ]",
  "案内[あんない]"
],2,[
  "番号[ばんごう] bermakna “nomor”, bukan “alamat” yang diminta. Perhatikan konteks kalimat.",
  "電話番号[でんわばんごう] bermakna “nomor telepon”, bukan “alamat” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 住所[じゅうしょ] untuk menyampaikan “alamat” dalam konteks contoh: Saya menulis alamat di formulir pendaftaran.",
  "案内[あんない] bermakna “panduan; informasi”, bukan “alamat” yang diminta. Perhatikan konteks kalimat."
])),
  w("V766","nomor","Kata “nomor” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","番号[ばんごう]を確認[かくにん]します。","Saya memeriksa nomor.",q("Apa makna kata atau ungkapan berikut?","番号[ばんごう]",[
  "alamat",
  "nomor telepon",
  "nomor",
  "rentang waktu"
],2,[
  "“alamat” adalah makna 住所[じゅうしょ], bukan 番号[ばんごう].",
  "“nomor telepon” adalah makna 電話番号[でんわばんごう], bukan 番号[ばんごう].",
  "Tepat. 番号[ばんごう] pada konteks ini berarti “nomor”.",
  "“rentang waktu” adalah makna 期間[きかん], bukan 番号[ばんごう]."
]),q("Pilih kata yang tepat untuk makna “nomor” dalam kalimat berikut.","（　）を確認[かくにん]します。",[
  "住所[じゅうしょ]",
  "電話番号[でんわばんごう]",
  "期間[きかん]",
  "番号[ばんごう]"
],3,[
  "住所[じゅうしょ] bermakna “alamat”, bukan “nomor” yang diminta. Perhatikan konteks kalimat.",
  "電話番号[でんわばんごう] bermakna “nomor telepon”, bukan “nomor” yang diminta. Perhatikan konteks kalimat.",
  "期間[きかん] bermakna “rentang waktu”, bukan “nomor” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 番号[ばんごう] untuk menyampaikan “nomor” dalam konteks contoh: Saya memeriksa nomor."
])),
  w("V767","nomor telepon","Kata “nomor telepon” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","電話番号[でんわばんごう]を教[おし]えてください。","Tolong beri tahu nomor teleponnya.",q("Apa makna kata atau ungkapan berikut?","電話番号[でんわばんごう]",[
  "nomor",
  "alamat",
  "rentang waktu",
  "nomor telepon"
],3,[
  "“nomor” adalah makna 番号[ばんごう], bukan 電話番号[でんわばんごう].",
  "“alamat” adalah makna 住所[じゅうしょ], bukan 電話番号[でんわばんごう].",
  "“rentang waktu” adalah makna 期間[きかん], bukan 電話番号[でんわばんごう].",
  "Tepat. 電話番号[でんわばんごう] pada konteks ini berarti “nomor telepon”."
]),q("Pilih kata yang tepat untuk makna “nomor telepon” dalam kalimat berikut.","（　）を教[おし]えてください。",[
  "電話番号[でんわばんごう]",
  "番号[ばんごう]",
  "住所[じゅうしょ]",
  "期間[きかん]"
],0,[
  "Tepat. Gunakan 電話番号[でんわばんごう] untuk menyampaikan “nomor telepon” dalam konteks contoh: Tolong beri tahu nomor teleponnya.",
  "番号[ばんごう] bermakna “nomor”, bukan “nomor telepon” yang diminta. Perhatikan konteks kalimat.",
  "住所[じゅうしょ] bermakna “alamat”, bukan “nomor telepon” yang diminta. Perhatikan konteks kalimat.",
  "期間[きかん] bermakna “rentang waktu”, bukan “nomor telepon” yang diminta. Perhatikan konteks kalimat."
])),
  w("V768","waktu; durasi","Keterangan waktu “waktu; durasi”. Bedakan keterangan waktu relatif dari jam tertentu; jam tertentu biasanya diikuti に dalam kalimat kegiatan.","集合時間[しゅうごうじかん]を確認[かくにん]します。","Saya memeriksa waktu berkumpul.",q("Apa makna kata atau ungkapan berikut?","時間[じかん]",[
  "waktu; durasi",
  "nomor telepon",
  "rentang waktu",
  "nomor"
],0,[
  "Tepat. 時間[じかん] pada konteks ini berarti “waktu; durasi”.",
  "“nomor telepon” adalah makna 電話番号[でんわばんごう], bukan 時間[じかん].",
  "“rentang waktu” adalah makna 期間[きかん], bukan 時間[じかん].",
  "“nomor” adalah makna 番号[ばんごう], bukan 時間[じかん]."
]),q("Pilih kata yang tepat untuk makna “waktu; durasi” dalam kalimat berikut.","明日[あした]の集合[しゅうごう]（　）は九時[くじ]です。",[
  "電話番号[でんわばんごう]",
  "時間[じかん]",
  "期間[きかん]",
  "番号[ばんごう]"
],1,[
  "電話番号[でんわばんごう] bermakna “nomor telepon”, bukan “waktu; durasi” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 時間[じかん] untuk menyampaikan “waktu; durasi” dalam kalimat ini: Waktu berkumpul besok adalah pukul sembilan.",
  "期間[きかん] bermakna “rentang waktu”, bukan “waktu; durasi” yang diminta. Perhatikan konteks kalimat.",
  "番号[ばんごう] bermakna “nomor”, bukan “waktu; durasi” yang diminta. Perhatikan konteks kalimat."
])),
  w("V769","rentang waktu","Kata “rentang waktu” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","申込期間[もうしこみきかん]は一週間[いっしゅうかん]です。","Masa pendaftaran adalah satu minggu.",q("Apa makna kata atau ungkapan berikut?","期間[きかん]",[
  "tanggal",
  "rentang waktu",
  "nomor telepon",
  "tabel jadwal"
],1,[
  "“tanggal” adalah makna 日付[ひづけ], bukan 期間[きかん].",
  "Tepat. 期間[きかん] pada konteks ini berarti “rentang waktu”.",
  "“nomor telepon” adalah makna 電話番号[でんわばんごう], bukan 期間[きかん].",
  "“tabel jadwal” adalah makna 予定表[よていひょう], bukan 期間[きかん]."
]),q("Pilih kata yang tepat untuk makna “rentang waktu” dalam kalimat berikut.","申込[もうしこみ]（　）は一週間[いっしゅうかん]です。",[
  "日付[ひづけ]",
  "電話番号[でんわばんごう]",
  "期間[きかん]",
  "予定表[よていひょう]"
],2,[
  "日付[ひづけ] bermakna “tanggal”, bukan “rentang waktu” yang diminta. Perhatikan konteks kalimat.",
  "電話番号[でんわばんごう] bermakna “nomor telepon”, bukan “rentang waktu” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 期間[きかん] untuk menyampaikan “rentang waktu” dalam konteks contoh: Masa pendaftaran adalah satu minggu.",
  "予定表[よていひょう] bermakna “tabel jadwal”, bukan “rentang waktu” yang diminta. Perhatikan konteks kalimat."
])),
  w("V770","tanggal","Kata “tanggal” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","日付[ひづけ]を書[か]いてください。","Tolong tulis tanggal.",q("Apa makna kata atau ungkapan berikut?","日付[ひづけ]",[
  "rentang waktu",
  "tabel jadwal",
  "tanggal",
  "berkumpul"
],2,[
  "“rentang waktu” adalah makna 期間[きかん], bukan 日付[ひづけ].",
  "“tabel jadwal” adalah makna 予定表[よていひょう], bukan 日付[ひづけ].",
  "Tepat. 日付[ひづけ] pada konteks ini berarti “tanggal”.",
  "“berkumpul” adalah makna 集合[しゅうごう], bukan 日付[ひづけ]."
]),q("Pilih kata yang tepat untuk makna “tanggal” dalam kalimat berikut.","（　）を書[か]いてください。",[
  "期間[きかん]",
  "予定表[よていひょう]",
  "集合[しゅうごう]",
  "日付[ひづけ]"
],3,[
  "期間[きかん] bermakna “rentang waktu”, bukan “tanggal” yang diminta. Perhatikan konteks kalimat.",
  "予定表[よていひょう] bermakna “tabel jadwal”, bukan “tanggal” yang diminta. Perhatikan konteks kalimat.",
  "集合[しゅうごう] bermakna “berkumpul”, bukan “tanggal” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 日付[ひづけ] untuk menyampaikan “tanggal” dalam konteks contoh: Tolong tulis tanggal."
])),
  w("V771","tabel jadwal","Kata “tabel jadwal” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","予定表[よていひょう]を見[み]てください。","Silakan lihat tabel jadwal.",q("Apa makna kata atau ungkapan berikut?","予定表[よていひょう]",[
  "tanggal",
  "berkumpul",
  "rentang waktu",
  "tabel jadwal"
],3,[
  "“tanggal” adalah makna 日付[ひづけ], bukan 予定表[よていひょう].",
  "“berkumpul” adalah makna 集合[しゅうごう], bukan 予定表[よていひょう].",
  "“rentang waktu” adalah makna 期間[きかん], bukan 予定表[よていひょう].",
  "Tepat. 予定表[よていひょう] pada konteks ini berarti “tabel jadwal”."
]),q("Pilih kata yang tepat untuk makna “tabel jadwal” dalam kalimat berikut.","（　）を見[み]てください。",[
  "予定表[よていひょう]",
  "日付[ひづけ]",
  "集合[しゅうごう]",
  "期間[きかん]"
],0,[
  "Tepat. Gunakan 予定表[よていひょう] untuk menyampaikan “tabel jadwal” dalam konteks contoh: Silakan lihat tabel jadwal.",
  "日付[ひづけ] bermakna “tanggal”, bukan “tabel jadwal” yang diminta. Perhatikan konteks kalimat.",
  "集合[しゅうごう] bermakna “berkumpul”, bukan “tabel jadwal” yang diminta. Perhatikan konteks kalimat.",
  "期間[きかん] bermakna “rentang waktu”, bukan “tabel jadwal” yang diminta. Perhatikan konteks kalimat."
])),
  w("V772","berkumpul","Kata “berkumpul” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","九時[くじ]に集合[しゅうごう]します。","Kita berkumpul pukul sembilan.",q("Apa makna kata atau ungkapan berikut?","集合[しゅうごう]",[
  "berkumpul",
  "tabel jadwal",
  "tempat berkumpul",
  "tanggal"
],0,[
  "Tepat. 集合[しゅうごう] pada konteks ini berarti “berkumpul”.",
  "“tabel jadwal” adalah makna 予定表[よていひょう], bukan 集合[しゅうごう].",
  "“tempat berkumpul” adalah makna 集合場所[しゅうごうばしょ], bukan 集合[しゅうごう].",
  "“tanggal” adalah makna 日付[ひづけ], bukan 集合[しゅうごう]."
]),q("Pilih kata yang tepat untuk makna “berkumpul” dalam kalimat berikut.","九時[くじ]に（　）します。",[
  "予定表[よていひょう]",
  "集合[しゅうごう]",
  "集合場所[しゅうごうばしょ]",
  "日付[ひづけ]"
],1,[
  "予定表[よていひょう] bermakna “tabel jadwal”, bukan “berkumpul” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 集合[しゅうごう] untuk menyampaikan “berkumpul” dalam konteks contoh: Kita berkumpul pukul sembilan.",
  "集合場所[しゅうごうばしょ] bermakna “tempat berkumpul”, bukan “berkumpul” yang diminta. Perhatikan konteks kalimat.",
  "日付[ひづけ] bermakna “tanggal”, bukan “berkumpul” yang diminta. Perhatikan konteks kalimat."
])),
  w("V773","tempat berkumpul","Kata “tempat berkumpul” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","集合場所[しゅうごうばしょ]は駅[えき]です。","Tempat berkumpulnya di stasiun.",q("Apa makna kata atau ungkapan berikut?","集合場所[しゅうごうばしょ]",[
  "berkumpul",
  "tempat berkumpul",
  "tabel jadwal",
  "tanggal"
],1,[
  "“berkumpul” adalah makna 集合[しゅうごう], bukan 集合場所[しゅうごうばしょ].",
  "Tepat. 集合場所[しゅうごうばしょ] pada konteks ini berarti “tempat berkumpul”.",
  "“tabel jadwal” adalah makna 予定表[よていひょう], bukan 集合場所[しゅうごうばしょ].",
  "“tanggal” adalah makna 日付[ひづけ], bukan 集合場所[しゅうごうばしょ]."
]),q("Pilih kata yang tepat untuk makna “tempat berkumpul” dalam kalimat berikut.","（　）は駅[えき]です。",[
  "集合[しゅうごう]",
  "予定表[よていひょう]",
  "集合場所[しゅうごうばしょ]",
  "日付[ひづけ]"
],2,[
  "集合[しゅうごう] bermakna “berkumpul”, bukan “tempat berkumpul” yang diminta. Perhatikan konteks kalimat.",
  "予定表[よていひょう] bermakna “tabel jadwal”, bukan “tempat berkumpul” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 集合場所[しゅうごうばしょ] untuk menyampaikan “tempat berkumpul” dalam konteks contoh: Tempat berkumpulnya di stasiun.",
  "日付[ひづけ] bermakna “tanggal”, bukan “tempat berkumpul” yang diminta. Perhatikan konteks kalimat."
])),
  w("V774","loket penerimaan","Dalam tema pengumuman dan layanan umum, kata ini menunjuk loket penerimaan. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","受付[うけつけ]はどこですか。","Di mana loket penerimaan?",q("Apa makna kata atau ungkapan berikut?","受付[うけつけ]",[
  "tempat",
  "pusat informasi",
  "loket penerimaan",
  "tempat berkumpul"
],2,[
  "“tempat” adalah makna 場所[ばしょ], bukan 受付[うけつけ].",
  "“pusat informasi” adalah makna 案内所[あんないじょ], bukan 受付[うけつけ].",
  "Tepat. 受付[うけつけ] pada konteks ini berarti “loket penerimaan”.",
  "“tempat berkumpul” adalah makna 集合場所[しゅうごうばしょ], bukan 受付[うけつけ]."
]),q("Pilih kata yang tepat untuk makna “loket penerimaan” dalam kalimat berikut.","（　）はどこですか。",[
  "場所[ばしょ]",
  "案内所[あんないじょ]",
  "集合場所[しゅうごうばしょ]",
  "受付[うけつけ]"
],3,[
  "場所[ばしょ] bermakna “tempat”, bukan “loket penerimaan” yang diminta. Perhatikan konteks kalimat.",
  "案内所[あんないじょ] bermakna “pusat informasi”, bukan “loket penerimaan” yang diminta. Perhatikan konteks kalimat.",
  "集合場所[しゅうごうばしょ] bermakna “tempat berkumpul”, bukan “loket penerimaan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 受付[うけつけ] untuk menyampaikan “loket penerimaan” dalam konteks contoh: Di mana loket penerimaan?"
])),
  w("V775","penanggung jawab","Sebutan “penanggung jawab” untuk orang. Pilih bentuk sapaan hormat bila menyebut atau menyapa anggota keluarga orang lain; pelajari bersama konteks.","担当者[たんとうしゃ]に聞[き]きます。","Saya bertanya kepada penanggung jawab.",q("Apa makna kata atau ungkapan berikut?","担当者[たんとうしゃ]",[
  "loket penerimaan",
  "keikutsertaan",
  "tempat berkumpul",
  "penanggung jawab"
],3,[
  "“loket penerimaan” adalah makna 受付[うけつけ], bukan 担当者[たんとうしゃ].",
  "“keikutsertaan” adalah makna 参加[さんか], bukan 担当者[たんとうしゃ].",
  "“tempat berkumpul” adalah makna 集合場所[しゅうごうばしょ], bukan 担当者[たんとうしゃ].",
  "Tepat. 担当者[たんとうしゃ] pada konteks ini berarti “penanggung jawab”."
]),q("Pilih kata yang tepat untuk makna “penanggung jawab” dalam kalimat berikut.","（　）に聞[き]きます。",[
  "担当者[たんとうしゃ]",
  "受付[うけつけ]",
  "参加[さんか]",
  "集合場所[しゅうごうばしょ]"
],0,[
  "Tepat. Gunakan 担当者[たんとうしゃ] untuk menyampaikan “penanggung jawab” dalam konteks contoh: Saya bertanya kepada penanggung jawab.",
  "受付[うけつけ] bermakna “loket penerimaan”, bukan “penanggung jawab” yang diminta. Perhatikan konteks kalimat.",
  "参加[さんか] bermakna “keikutsertaan”, bukan “penanggung jawab” yang diminta. Perhatikan konteks kalimat.",
  "集合場所[しゅうごうばしょ] bermakna “tempat berkumpul”, bukan “penanggung jawab” yang diminta. Perhatikan konteks kalimat."
])),
  w("V776","keikutsertaan","Kata “keikutsertaan” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","参加[さんか]は無料[むりょう]です。","Keikutsertaannya gratis.",q("Apa makna kata atau ungkapan berikut?","参加[さんか]",[
  "keikutsertaan",
  "pendaftaran",
  "tempat berkumpul",
  "formulir pendaftaran"
],0,[
  "Tepat. 参加[さんか] pada konteks ini berarti “keikutsertaan”.",
  "“pendaftaran” adalah makna 申[もう]し込[こ]み, bukan 参加[さんか].",
  "“tempat berkumpul” adalah makna 集合場所[しゅうごうばしょ], bukan 参加[さんか].",
  "“formulir pendaftaran” adalah makna 申込書[もうしこみしょ], bukan 参加[さんか]."
]),q("Pilih kata yang tepat untuk makna “keikutsertaan” dalam kalimat berikut.","（　）は無料[むりょう]です。",[
  "申[もう]し込[こ]み",
  "参加[さんか]",
  "集合場所[しゅうごうばしょ]",
  "申込書[もうしこみしょ]"
],1,[
  "申[もう]し込[こ]み bermakna “pendaftaran”, bukan “keikutsertaan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 参加[さんか] untuk menyampaikan “keikutsertaan” dalam konteks contoh: Keikutsertaannya gratis.",
  "集合場所[しゅうごうばしょ] bermakna “tempat berkumpul”, bukan “keikutsertaan” yang diminta. Perhatikan konteks kalimat.",
  "申込書[もうしこみしょ] bermakna “formulir pendaftaran”, bukan “keikutsertaan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V777","ikut serta","Kata kerja berunsur する. Bentuk sopannya memakai します, seperti dalam contoh; perhatikan kata yang menjadi objek atau keterangan.","明日[あした]のイベントに参加[さんか]します。","Saya ikut acara besok.",q("Apa makna kata atau ungkapan berikut?","参加[さんか]する",[
  "mengisi (formulir)",
  "ikut serta",
  "memeriksa; mengonfirmasi",
  "menghubungi"
],1,[
  "“mengisi (formulir)” adalah makna 記入[きにゅう]する, bukan 参加[さんか]する.",
  "Tepat. 参加[さんか]する pada konteks ini berarti “ikut serta”.",
  "“memeriksa; mengonfirmasi” adalah makna 確認[かくにん]する, bukan 参加[さんか]する.",
  "“menghubungi” adalah makna 連絡[れんらく]する, bukan 参加[さんか]する."
]),q("Pilih kata yang tepat untuk makna “ikut serta” dalam kalimat berikut.","明日[あした]のイベントに（　）。",[
  "記入[きにゅう]します",
  "確認[かくにん]します",
  "参加[さんか]します",
  "連絡[れんらく]します"
],2,[
  "記入[きにゅう]します bermakna “mengisi (formulir)”, bukan “ikut serta” yang diminta. Perhatikan konteks kalimat.",
  "確認[かくにん]します bermakna “memeriksa; mengonfirmasi”, bukan “ikut serta” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 参加[さんか]します untuk menyampaikan “ikut serta” dalam konteks contoh: Saya ikut acara besok.",
  "連絡[れんらく]します bermakna “menghubungi”, bukan “ikut serta” yang diminta. Perhatikan konteks kalimat."
])),
  w("V778","pendaftaran","Kata “pendaftaran” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","申[もう]し込[こ]みは明日[あした]までです。","Pendaftaran sampai besok.",q("Apa makna kata atau ungkapan berikut?","申[もう]し込[こ]み",[
  "formulir pendaftaran",
  "keikutsertaan",
  "pendaftaran",
  "nama lengkap"
],2,[
  "“formulir pendaftaran” adalah makna 申込書[もうしこみしょ], bukan 申[もう]し込[こ]み.",
  "“keikutsertaan” adalah makna 参加[さんか], bukan 申[もう]し込[こ]み.",
  "Tepat. 申[もう]し込[こ]み pada konteks ini berarti “pendaftaran”.",
  "“nama lengkap” adalah makna 氏名[しめい], bukan 申[もう]し込[こ]み."
]),q("Pilih kata yang tepat untuk makna “pendaftaran” dalam kalimat berikut.","（　）は明日[あした]までです。",[
  "申込書[もうしこみしょ]",
  "参加[さんか]",
  "氏名[しめい]",
  "申[もう]し込[こ]み"
],3,[
  "申込書[もうしこみしょ] bermakna “formulir pendaftaran”, bukan “pendaftaran” yang diminta. Perhatikan konteks kalimat.",
  "参加[さんか] bermakna “keikutsertaan”, bukan “pendaftaran” yang diminta. Perhatikan konteks kalimat.",
  "氏名[しめい] bermakna “nama lengkap”, bukan “pendaftaran” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 申[もう]し込[こ]み untuk menyampaikan “pendaftaran” dalam konteks contoh: Pendaftaran sampai besok."
])),
  w("V779","formulir pendaftaran","Kata “formulir pendaftaran” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","申込書[もうしこみしょ]を書[か]いてください。","Tolong isi formulir pendaftaran.",q("Apa makna kata atau ungkapan berikut?","申込書[もうしこみしょ]",[
  "pendaftaran",
  "nama lengkap",
  "pengisian",
  "formulir pendaftaran"
],3,[
  "“pendaftaran” adalah makna 申[もう]し込[こ]み, bukan 申込書[もうしこみしょ].",
  "“nama lengkap” adalah makna 氏名[しめい], bukan 申込書[もうしこみしょ].",
  "“pengisian” adalah makna 記入[きにゅう], bukan 申込書[もうしこみしょ].",
  "Tepat. 申込書[もうしこみしょ] pada konteks ini berarti “formulir pendaftaran”."
]),q("Pilih kata yang tepat untuk makna “formulir pendaftaran” dalam kalimat berikut.","（　）を書[か]いてください。",[
  "申込書[もうしこみしょ]",
  "申[もう]し込[こ]み",
  "氏名[しめい]",
  "記入[きにゅう]"
],0,[
  "Tepat. Gunakan 申込書[もうしこみしょ] untuk menyampaikan “formulir pendaftaran” dalam konteks contoh: Tolong isi formulir pendaftaran.",
  "申[もう]し込[こ]み bermakna “pendaftaran”, bukan “formulir pendaftaran” yang diminta. Perhatikan konteks kalimat.",
  "氏名[しめい] bermakna “nama lengkap”, bukan “formulir pendaftaran” yang diminta. Perhatikan konteks kalimat.",
  "記入[きにゅう] bermakna “pengisian”, bukan “formulir pendaftaran” yang diminta. Perhatikan konteks kalimat."
])),
  w("V780","nama lengkap","Kata “nama lengkap” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","氏名[しめい]を書[か]いてください。","Tolong tulis nama lengkap.",q("Apa makna kata atau ungkapan berikut?","氏名[しめい]",[
  "nama lengkap",
  "formulir pendaftaran",
  "pengisian",
  "pendaftaran"
],0,[
  "Tepat. 氏名[しめい] pada konteks ini berarti “nama lengkap”.",
  "“formulir pendaftaran” adalah makna 申込書[もうしこみしょ], bukan 氏名[しめい].",
  "“pengisian” adalah makna 記入[きにゅう], bukan 氏名[しめい].",
  "“pendaftaran” adalah makna 申[もう]し込[こ]み, bukan 氏名[しめい]."
]),q("Pilih kata yang tepat untuk makna “nama lengkap” dalam kalimat berikut.","（　）を書[か]いてください。",[
  "申込書[もうしこみしょ]",
  "氏名[しめい]",
  "記入[きにゅう]",
  "申[もう]し込[こ]み"
],1,[
  "申込書[もうしこみしょ] bermakna “formulir pendaftaran”, bukan “nama lengkap” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 氏名[しめい] untuk menyampaikan “nama lengkap” dalam konteks contoh: Tolong tulis nama lengkap.",
  "記入[きにゅう] bermakna “pengisian”, bukan “nama lengkap” yang diminta. Perhatikan konteks kalimat.",
  "申[もう]し込[こ]み bermakna “pendaftaran”, bukan “nama lengkap” yang diminta. Perhatikan konteks kalimat."
])),
  w("V781","pengisian","Kata “pengisian” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","記入[きにゅう]が必要[ひつよう]です。","Formulir harus diisi.",q("Apa makna kata atau ungkapan berikut?","記入[きにゅう]",[
  "nama lengkap",
  "pengisian",
  "formulir pendaftaran",
  "konfirmasi; pemeriksaan"
],1,[
  "“nama lengkap” adalah makna 氏名[しめい], bukan 記入[きにゅう].",
  "Tepat. 記入[きにゅう] pada konteks ini berarti “pengisian”.",
  "“formulir pendaftaran” adalah makna 申込書[もうしこみしょ], bukan 記入[きにゅう].",
  "“konfirmasi; pemeriksaan” adalah makna 確認[かくにん], bukan 記入[きにゅう]."
]),q("Pilih kata yang tepat untuk makna “pengisian” dalam kalimat berikut.","（　）が必要[ひつよう]です。",[
  "氏名[しめい]",
  "申込書[もうしこみしょ]",
  "記入[きにゅう]",
  "確認[かくにん]"
],2,[
  "氏名[しめい] bermakna “nama lengkap”, bukan “pengisian” yang diminta. Perhatikan konteks kalimat.",
  "申込書[もうしこみしょ] bermakna “formulir pendaftaran”, bukan “pengisian” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 記入[きにゅう] untuk menyampaikan “pengisian” dalam konteks contoh: Formulir harus diisi.",
  "確認[かくにん] bermakna “konfirmasi; pemeriksaan”, bukan “pengisian” yang diminta. Perhatikan konteks kalimat."
])),
  w("V782","mengisi (formulir)","Kata kerja berunsur する. Bentuk sopannya memakai します, seperti dalam contoh; perhatikan kata yang menjadi objek atau keterangan.","申込書[もうしこみしょ]に名前[なまえ]を記入[きにゅう]します。","Saya mengisi nama di formulir pendaftaran.",q("Apa makna kata atau ungkapan berikut?","記入[きにゅう]する",[
  "memeriksa; mengonfirmasi",
  "menghubungi",
  "mengisi (formulir)",
  "ikut serta"
],2,[
  "“memeriksa; mengonfirmasi” adalah makna 確認[かくにん]する, bukan 記入[きにゅう]する.",
  "“menghubungi” adalah makna 連絡[れんらく]する, bukan 記入[きにゅう]する.",
  "Tepat. 記入[きにゅう]する pada konteks ini berarti “mengisi (formulir)”.",
  "“ikut serta” adalah makna 参加[さんか]する, bukan 記入[きにゅう]する."
]),q("Pilih kata yang tepat untuk makna “mengisi (formulir)” dalam kalimat berikut.","申込書[もうしこみしょ]に名前[なまえ]を（　）。",[
  "確認[かくにん]します",
  "連絡[れんらく]します",
  "参加[さんか]します",
  "記入[きにゅう]します"
],3,[
  "確認[かくにん]します bermakna “memeriksa; mengonfirmasi”, bukan “mengisi (formulir)” yang diminta. Perhatikan konteks kalimat.",
  "連絡[れんらく]します bermakna “menghubungi”, bukan “mengisi (formulir)” yang diminta. Perhatikan konteks kalimat.",
  "参加[さんか]します bermakna “ikut serta”, bukan “mengisi (formulir)” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 記入[きにゅう]します untuk menyampaikan “mengisi (formulir)” dalam konteks contoh: Saya mengisi nama di formulir pendaftaran."
])),
  w("V783","konfirmasi; pemeriksaan","Kata “konfirmasi; pemeriksaan” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","内容[ないよう]の確認[かくにん]をお願[ねが]いします。","Mohon periksa isinya.",q("Apa makna kata atau ungkapan berikut?","確認[かくにん]",[
  "pengisian",
  "kontak; komunikasi",
  "nama lengkap",
  "konfirmasi; pemeriksaan"
],3,[
  "“pengisian” adalah makna 記入[きにゅう], bukan 確認[かくにん].",
  "“kontak; komunikasi” adalah makna 連絡[れんらく], bukan 確認[かくにん].",
  "“nama lengkap” adalah makna 氏名[しめい], bukan 確認[かくにん].",
  "Tepat. 確認[かくにん] pada konteks ini berarti “konfirmasi; pemeriksaan”."
]),q("Pilih kata yang tepat untuk makna “konfirmasi; pemeriksaan” dalam kalimat berikut.","内容[ないよう]の（　）をお願[ねが]いします。",[
  "確認[かくにん]",
  "記入[きにゅう]",
  "連絡[れんらく]",
  "氏名[しめい]"
],0,[
  "Tepat. Gunakan 確認[かくにん] untuk menyampaikan “konfirmasi; pemeriksaan” dalam konteks contoh: Mohon periksa isinya.",
  "記入[きにゅう] bermakna “pengisian”, bukan “konfirmasi; pemeriksaan” yang diminta. Perhatikan konteks kalimat.",
  "連絡[れんらく] bermakna “kontak; komunikasi”, bukan “konfirmasi; pemeriksaan” yang diminta. Perhatikan konteks kalimat.",
  "氏名[しめい] bermakna “nama lengkap”, bukan “konfirmasi; pemeriksaan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V784","memeriksa; mengonfirmasi","Kata kerja berunsur する. Bentuk sopannya memakai します, seperti dalam contoh; perhatikan kata yang menjadi objek atau keterangan.","集合時間[しゅうごうじかん]を確認[かくにん]します。","Saya mengonfirmasi waktu berkumpul.",q("Apa makna kata atau ungkapan berikut?","確認[かくにん]する",[
  "memeriksa; mengonfirmasi",
  "mengisi (formulir)",
  "menghubungi",
  "mengubah"
],0,[
  "Tepat. 確認[かくにん]する pada konteks ini berarti “memeriksa; mengonfirmasi”.",
  "“mengisi (formulir)” adalah makna 記入[きにゅう]する, bukan 確認[かくにん]する.",
  "“menghubungi” adalah makna 連絡[れんらく]する, bukan 確認[かくにん]する.",
  "“mengubah” adalah makna 変更[へんこう]する, bukan 確認[かくにん]する."
]),q("Pilih kata yang tepat untuk makna “memeriksa; mengonfirmasi” dalam kalimat berikut.","集合時間[しゅうごうじかん]を（　）。",[
  "記入[きにゅう]します",
  "確認[かくにん]します",
  "連絡[れんらく]します",
  "変更[へんこう]します"
],1,[
  "記入[きにゅう]します bermakna “mengisi (formulir)”, bukan “memeriksa; mengonfirmasi” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 確認[かくにん]します untuk menyampaikan “memeriksa; mengonfirmasi” dalam konteks contoh: Saya mengonfirmasi waktu berkumpul.",
  "連絡[れんらく]します bermakna “menghubungi”, bukan “memeriksa; mengonfirmasi” yang diminta. Perhatikan konteks kalimat.",
  "変更[へんこう]します bermakna “mengubah”, bukan “memeriksa; mengonfirmasi” yang diminta. Perhatikan konteks kalimat."
])),
  w("V785","kontak; komunikasi","Kata “kontak; komunikasi” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","連絡[れんらく]をお願[ねが]いします。","Mohon hubungi kami.",q("Apa makna kata atau ungkapan berikut?","連絡[れんらく]",[
  "konfirmasi; pemeriksaan",
  "kontak; komunikasi",
  "perubahan",
  "pengisian"
],1,[
  "“konfirmasi; pemeriksaan” adalah makna 確認[かくにん], bukan 連絡[れんらく].",
  "Tepat. 連絡[れんらく] pada konteks ini berarti “kontak; komunikasi”.",
  "“perubahan” adalah makna 変更[へんこう], bukan 連絡[れんらく].",
  "“pengisian” adalah makna 記入[きにゅう], bukan 連絡[れんらく]."
]),q("Pilih kata yang tepat untuk makna “kontak; komunikasi” dalam kalimat berikut.","（　）をお願[ねが]いします。",[
  "確認[かくにん]",
  "変更[へんこう]",
  "連絡[れんらく]",
  "記入[きにゅう]"
],2,[
  "確認[かくにん] bermakna “konfirmasi; pemeriksaan”, bukan “kontak; komunikasi” yang diminta. Perhatikan konteks kalimat.",
  "変更[へんこう] bermakna “perubahan”, bukan “kontak; komunikasi” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 連絡[れんらく] untuk menyampaikan “kontak; komunikasi” dalam konteks contoh: Mohon hubungi kami.",
  "記入[きにゅう] bermakna “pengisian”, bukan “kontak; komunikasi” yang diminta. Perhatikan konteks kalimat."
])),
  w("V786","menghubungi","Kata kerja berunsur する. Bentuk sopannya memakai します, seperti dalam contoh; perhatikan kata yang menjadi objek atau keterangan.","担当者[たんとうしゃ]に連絡[れんらく]します。","Saya menghubungi penanggung jawab.",q("Apa makna kata atau ungkapan berikut?","連絡[れんらく]する",[
  "memeriksa; mengonfirmasi",
  "mengubah",
  "menghubungi",
  "mengisi (formulir)"
],2,[
  "“memeriksa; mengonfirmasi” adalah makna 確認[かくにん]する, bukan 連絡[れんらく]する.",
  "“mengubah” adalah makna 変更[へんこう]する, bukan 連絡[れんらく]する.",
  "Tepat. 連絡[れんらく]する pada konteks ini berarti “menghubungi”.",
  "“mengisi (formulir)” adalah makna 記入[きにゅう]する, bukan 連絡[れんらく]する."
]),q("Pilih kata yang tepat untuk makna “menghubungi” dalam kalimat berikut.","担当者[たんとうしゃ]に（　）。",[
  "確認[かくにん]します",
  "変更[へんこう]します",
  "記入[きにゅう]します",
  "連絡[れんらく]します"
],3,[
  "確認[かくにん]します bermakna “memeriksa; mengonfirmasi”, bukan “menghubungi” yang diminta. Perhatikan konteks kalimat.",
  "変更[へんこう]します bermakna “mengubah”, bukan “menghubungi” yang diminta. Perhatikan konteks kalimat.",
  "記入[きにゅう]します bermakna “mengisi (formulir)”, bukan “menghubungi” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 連絡[れんらく]します untuk menyampaikan “menghubungi” dalam konteks contoh: Saya menghubungi penanggung jawab."
])),
  w("V787","perubahan","Kata “perubahan” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","予定[よてい]に変更[へんこう]があります。","Ada perubahan jadwal.",q("Apa makna kata atau ungkapan berikut?","変更[へんこう]",[
  "kontak; komunikasi",
  "pembatalan",
  "konfirmasi; pemeriksaan",
  "perubahan"
],3,[
  "“kontak; komunikasi” adalah makna 連絡[れんらく], bukan 変更[へんこう].",
  "“pembatalan” adalah makna 中止[ちゅうし], bukan 変更[へんこう].",
  "“konfirmasi; pemeriksaan” adalah makna 確認[かくにん], bukan 変更[へんこう].",
  "Tepat. 変更[へんこう] pada konteks ini berarti “perubahan”."
]),q("Pilih kata yang tepat untuk makna “perubahan” dalam kalimat berikut.","予定[よてい]に（　）があります。",[
  "変更[へんこう]",
  "連絡[れんらく]",
  "中止[ちゅうし]",
  "確認[かくにん]"
],0,[
  "Tepat. Gunakan 変更[へんこう] untuk menyampaikan “perubahan” dalam konteks contoh: Ada perubahan jadwal.",
  "連絡[れんらく] bermakna “kontak; komunikasi”, bukan “perubahan” yang diminta. Perhatikan konteks kalimat.",
  "中止[ちゅうし] bermakna “pembatalan”, bukan “perubahan” yang diminta. Perhatikan konteks kalimat.",
  "確認[かくにん] bermakna “konfirmasi; pemeriksaan”, bukan “perubahan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V788","mengubah","Kata kerja berunsur する. Bentuk sopannya memakai します, seperti dalam contoh; perhatikan kata yang menjadi objek atau keterangan.","予定[よてい]を変更[へんこう]します。","Saya mengubah jadwal.",q("Apa makna kata atau ungkapan berikut?","変更[へんこう]する",[
  "mengubah",
  "menghubungi",
  "membatalkan",
  "memeriksa; mengonfirmasi"
],0,[
  "Tepat. 変更[へんこう]する pada konteks ini berarti “mengubah”.",
  "“menghubungi” adalah makna 連絡[れんらく]する, bukan 変更[へんこう]する.",
  "“membatalkan” adalah makna 中止[ちゅうし]する, bukan 変更[へんこう]する.",
  "“memeriksa; mengonfirmasi” adalah makna 確認[かくにん]する, bukan 変更[へんこう]する."
]),q("Pilih kata yang tepat untuk makna “mengubah” dalam kalimat berikut.","予定[よてい]を（　）。",[
  "連絡[れんらく]します",
  "変更[へんこう]します",
  "中止[ちゅうし]します",
  "確認[かくにん]します"
],1,[
  "連絡[れんらく]します bermakna “menghubungi”, bukan “mengubah” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 変更[へんこう]します untuk menyampaikan “mengubah” dalam konteks contoh: Saya mengubah jadwal.",
  "中止[ちゅうし]します bermakna “membatalkan”, bukan “mengubah” yang diminta. Perhatikan konteks kalimat.",
  "確認[かくにん]します bermakna “memeriksa; mengonfirmasi”, bukan “mengubah” yang diminta. Perhatikan konteks kalimat."
])),
  w("V789","pembatalan","Kata “pembatalan” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","イベントの中止[ちゅうし]を知[し]りました。","Saya mengetahui pembatalan acara.",q("Apa makna kata atau ungkapan berikut?","中止[ちゅうし]",[
  "perubahan",
  "pembatalan",
  "gratis",
  "berbayar"
],1,[
  "“perubahan” adalah makna 変更[へんこう], bukan 中止[ちゅうし].",
  "Tepat. 中止[ちゅうし] pada konteks ini berarti “pembatalan”.",
  "“gratis” adalah makna 無料[むりょう], bukan 中止[ちゅうし].",
  "“berbayar” adalah makna 有料[ゆうりょう], bukan 中止[ちゅうし]."
]),q("Pilih kata yang tepat untuk makna “pembatalan” dalam kalimat berikut.","イベントの（　）を知[し]りました。",[
  "変更[へんこう]",
  "無料[むりょう]",
  "中止[ちゅうし]",
  "有料[ゆうりょう]"
],2,[
  "変更[へんこう] bermakna “perubahan”, bukan “pembatalan” yang diminta. Perhatikan konteks kalimat.",
  "無料[むりょう] bermakna “gratis”, bukan “pembatalan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 中止[ちゅうし] untuk menyampaikan “pembatalan” dalam konteks contoh: Saya mengetahui pembatalan acara.",
  "有料[ゆうりょう] bermakna “berbayar”, bukan “pembatalan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V790","membatalkan","Kata kerja berunsur する. Bentuk sopannya memakai します, seperti dalam contoh; perhatikan kata yang menjadi objek atau keterangan.","雨[あめ]でイベントを中止[ちゅうし]します。","Saya membatalkan acara karena hujan.",q("Apa makna kata atau ungkapan berikut?","中止[ちゅうし]する",[
  "mengubah",
  "menghubungi",
  "membatalkan",
  "memeriksa; mengonfirmasi"
],2,[
  "“mengubah” adalah makna 変更[へんこう]する, bukan 中止[ちゅうし]する.",
  "“menghubungi” adalah makna 連絡[れんらく]する, bukan 中止[ちゅうし]する.",
  "Tepat. 中止[ちゅうし]する pada konteks ini berarti “membatalkan”.",
  "“memeriksa; mengonfirmasi” adalah makna 確認[かくにん]する, bukan 中止[ちゅうし]する."
]),q("Pilih kata yang tepat untuk makna “membatalkan” dalam kalimat berikut.","雨[あめ]でイベントを（　）。",[
  "変更[へんこう]します",
  "連絡[れんらく]します",
  "確認[かくにん]します",
  "中止[ちゅうし]します"
],3,[
  "変更[へんこう]します bermakna “mengubah”, bukan “membatalkan” yang diminta. Perhatikan konteks kalimat.",
  "連絡[れんらく]します bermakna “menghubungi”, bukan “membatalkan” yang diminta. Perhatikan konteks kalimat.",
  "確認[かくにん]します bermakna “memeriksa; mengonfirmasi”, bukan “membatalkan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 中止[ちゅうし]します untuk menyampaikan “membatalkan” dalam konteks contoh: Saya membatalkan acara karena hujan."
])),
  w("V791","gratis","Kata “gratis” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","入場[にゅうじょう]は無料[むりょう]です。","Masuknya gratis.",q("Apa makna kata atau ungkapan berikut?","無料[むりょう]",[
  "berbayar",
  "pembatalan",
  "data wajib",
  "gratis"
],3,[
  "“berbayar” adalah makna 有料[ゆうりょう], bukan 無料[むりょう].",
  "“pembatalan” adalah makna 中止[ちゅうし], bukan 無料[むりょう].",
  "“data wajib” adalah makna 必要事項[ひつようじこう], bukan 無料[むりょう].",
  "Tepat. 無料[むりょう] pada konteks ini berarti “gratis”."
]),q("Pilih kata yang tepat untuk makna “gratis” dalam kalimat berikut.","入場[にゅうじょう]は（　）です。",[
  "無料[むりょう]",
  "有料[ゆうりょう]",
  "中止[ちゅうし]",
  "必要事項[ひつようじこう]"
],0,[
  "Tepat. Gunakan 無料[むりょう] untuk menyampaikan “gratis” dalam konteks contoh: Masuknya gratis.",
  "有料[ゆうりょう] bermakna “berbayar”, bukan “gratis” yang diminta. Perhatikan konteks kalimat.",
  "中止[ちゅうし] bermakna “pembatalan”, bukan “gratis” yang diminta. Perhatikan konteks kalimat.",
  "必要事項[ひつようじこう] bermakna “data wajib”, bukan “gratis” yang diminta. Perhatikan konteks kalimat."
])),
  w("V792","berbayar","Kata “berbayar” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","このイベントは有料[ゆうりょう]です。","Acara ini berbayar.",q("Apa makna kata atau ungkapan berikut?","有料[ゆうりょう]",[
  "berbayar",
  "gratis",
  "data wajib",
  "hal yang perlu diperhatikan"
],0,[
  "Tepat. 有料[ゆうりょう] pada konteks ini berarti “berbayar”.",
  "“gratis” adalah makna 無料[むりょう], bukan 有料[ゆうりょう].",
  "“data wajib” adalah makna 必要事項[ひつようじこう], bukan 有料[ゆうりょう].",
  "“hal yang perlu diperhatikan” adalah makna 注意事項[ちゅういじこう], bukan 有料[ゆうりょう]."
]),q("Pilih kata yang tepat untuk makna “berbayar” dalam kalimat berikut.","このイベントは（　）です。",[
  "無料[むりょう]",
  "有料[ゆうりょう]",
  "必要事項[ひつようじこう]",
  "注意事項[ちゅういじこう]"
],1,[
  "無料[むりょう] bermakna “gratis”, bukan “berbayar” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 有料[ゆうりょう] untuk menyampaikan “berbayar” dalam konteks contoh: Acara ini berbayar.",
  "必要事項[ひつようじこう] bermakna “data wajib”, bukan “berbayar” yang diminta. Perhatikan konteks kalimat.",
  "注意事項[ちゅういじこう] bermakna “hal yang perlu diperhatikan”, bukan “berbayar” yang diminta. Perhatikan konteks kalimat."
])),
  w("V793","data wajib","Kata “data wajib” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","必要事項[ひつようじこう]を書[か]いてください。","Silakan isi data yang diperlukan.",q("Apa makna kata atau ungkapan berikut?","必要事項[ひつようじこう]",[
  "berbayar",
  "data wajib",
  "hal yang perlu diperhatikan",
  "gratis"
],1,[
  "“berbayar” adalah makna 有料[ゆうりょう], bukan 必要事項[ひつようじこう].",
  "Tepat. 必要事項[ひつようじこう] pada konteks ini berarti “data wajib”.",
  "“hal yang perlu diperhatikan” adalah makna 注意事項[ちゅういじこう], bukan 必要事項[ひつようじこう].",
  "“gratis” adalah makna 無料[むりょう], bukan 必要事項[ひつようじこう]."
]),q("Pilih kata yang tepat untuk makna “data wajib” dalam kalimat berikut.","（　）を書[か]いてください。",[
  "有料[ゆうりょう]",
  "注意事項[ちゅういじこう]",
  "必要事項[ひつようじこう]",
  "無料[むりょう]"
],2,[
  "有料[ゆうりょう] bermakna “berbayar”, bukan “data wajib” yang diminta. Perhatikan konteks kalimat.",
  "注意事項[ちゅういじこう] bermakna “hal yang perlu diperhatikan”, bukan “data wajib” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 必要事項[ひつようじこう] untuk menyampaikan “data wajib” dalam konteks contoh: Silakan isi data yang diperlukan.",
  "無料[むりょう] bermakna “gratis”, bukan “data wajib” yang diminta. Perhatikan konteks kalimat."
])),
  w("V794","hal yang perlu diperhatikan","Kata “hal yang perlu diperhatikan” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","注意事項[ちゅういじこう]を読[よ]んでください。","Silakan baca hal-hal yang perlu diperhatikan.",q("Apa makna kata atau ungkapan berikut?","注意事項[ちゅういじこう]",[
  "data wajib",
  "jam operasional",
  "hal yang perlu diperhatikan",
  "berbayar"
],2,[
  "“data wajib” adalah makna 必要事項[ひつようじこう], bukan 注意事項[ちゅういじこう].",
  "“jam operasional” adalah makna 営業時間[えいぎょうじかん], bukan 注意事項[ちゅういじこう].",
  "Tepat. 注意事項[ちゅういじこう] pada konteks ini berarti “hal yang perlu diperhatikan”.",
  "“berbayar” adalah makna 有料[ゆうりょう], bukan 注意事項[ちゅういじこう]."
]),q("Pilih kata yang tepat untuk makna “hal yang perlu diperhatikan” dalam kalimat berikut.","（　）を読[よ]んでください。",[
  "必要事項[ひつようじこう]",
  "営業時間[えいぎょうじかん]",
  "有料[ゆうりょう]",
  "注意事項[ちゅういじこう]"
],3,[
  "必要事項[ひつようじこう] bermakna “data wajib”, bukan “hal yang perlu diperhatikan” yang diminta. Perhatikan konteks kalimat.",
  "営業時間[えいぎょうじかん] bermakna “jam operasional”, bukan “hal yang perlu diperhatikan” yang diminta. Perhatikan konteks kalimat.",
  "有料[ゆうりょう] bermakna “berbayar”, bukan “hal yang perlu diperhatikan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 注意事項[ちゅういじこう] untuk menyampaikan “hal yang perlu diperhatikan” dalam konteks contoh: Silakan baca hal-hal yang perlu diperhatikan."
])),
  w("V795","jam operasional","Kata “jam operasional” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","営業時間[えいぎょうじかん]は九時[くじ]からです。","Jam operasional dimulai pukul sembilan.",q("Apa makna kata atau ungkapan berikut?","営業時間[えいぎょうじかん]",[
  "hal yang perlu diperhatikan",
  "hari tutup rutin",
  "data wajib",
  "jam operasional"
],3,[
  "“hal yang perlu diperhatikan” adalah makna 注意事項[ちゅういじこう], bukan 営業時間[えいぎょうじかん].",
  "“hari tutup rutin” adalah makna 定休日[ていきゅうび], bukan 営業時間[えいぎょうじかん].",
  "“data wajib” adalah makna 必要事項[ひつようじこう], bukan 営業時間[えいぎょうじかん].",
  "Tepat. 営業時間[えいぎょうじかん] pada konteks ini berarti “jam operasional”."
]),q("Pilih kata yang tepat untuk makna “jam operasional” dalam kalimat berikut.","（　）は九時[くじ]からです。",[
  "営業時間[えいぎょうじかん]",
  "注意事項[ちゅういじこう]",
  "定休日[ていきゅうび]",
  "必要事項[ひつようじこう]"
],0,[
  "Tepat. Gunakan 営業時間[えいぎょうじかん] untuk menyampaikan “jam operasional” dalam konteks contoh: Jam operasional dimulai pukul sembilan.",
  "注意事項[ちゅういじこう] bermakna “hal yang perlu diperhatikan”, bukan “jam operasional” yang diminta. Perhatikan konteks kalimat.",
  "定休日[ていきゅうび] bermakna “hari tutup rutin”, bukan “jam operasional” yang diminta. Perhatikan konteks kalimat.",
  "必要事項[ひつようじこう] bermakna “data wajib”, bukan “jam operasional” yang diminta. Perhatikan konteks kalimat."
])),
  w("V796","hari tutup rutin","Kata “hari tutup rutin” digunakan dalam tema pengumuman dan layanan umum. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","月曜日[げつようび]は定休日[ていきゅうび]です。","Hari Senin adalah hari tutup rutin.",q("Apa makna kata atau ungkapan berikut?","定休日[ていきゅうび]",[
  "hari tutup rutin",
  "jam operasional",
  "hal yang perlu diperhatikan",
  "data wajib"
],0,[
  "Tepat. 定休日[ていきゅうび] pada konteks ini berarti “hari tutup rutin”.",
  "“jam operasional” adalah makna 営業時間[えいぎょうじかん], bukan 定休日[ていきゅうび].",
  "“hal yang perlu diperhatikan” adalah makna 注意事項[ちゅういじこう], bukan 定休日[ていきゅうび].",
  "“data wajib” adalah makna 必要事項[ひつようじこう], bukan 定休日[ていきゅうび]."
]),q("Pilih kata yang tepat untuk makna “hari tutup rutin” dalam kalimat berikut.","月曜日[げつようび]は（　）です。",[
  "営業時間[えいぎょうじかん]",
  "定休日[ていきゅうび]",
  "注意事項[ちゅういじこう]",
  "必要事項[ひつようじこう]"
],1,[
  "営業時間[えいぎょうじかん] bermakna “jam operasional”, bukan “hari tutup rutin” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 定休日[ていきゅうび] untuk menyampaikan “hari tutup rutin” dalam konteks contoh: Hari Senin adalah hari tutup rutin.",
  "注意事項[ちゅういじこう] bermakna “hal yang perlu diperhatikan”, bukan “hari tutup rutin” yang diminta. Perhatikan konteks kalimat.",
  "必要事項[ひつようじこう] bermakna “data wajib”, bukan “hari tutup rutin” yang diminta. Perhatikan konteks kalimat."
])),
  w("V797","terbuka (tanpa objek)","Kata kerja intransitif untuk sesuatu yang terbuka atau tertutup; benda yang mengalami perubahan biasanya ditandai が. Pada pasangan transitif 開[あ]ける／閉[し]める, benda yang dibuka atau ditutup menjadi objek bertanda を.","ドアが九時[くじ]に開[あ]きます。","Pintu terbuka pukul sembilan.",
q("Apa makna kata atau ungkapan berikut?","開[あ]く",["tertutup (tanpa objek)","terbuka (tanpa objek)","tepat waktu","membatalkan"],1,["“tertutup (tanpa objek)” adalah makna 閉[し]まる, bukan 開[あ]く.","Tepat. 開[あ]く pada konteks ini berarti “terbuka (tanpa objek)”.","“tepat waktu” adalah makna 間[ま]に合[あ]う, bukan 開[あ]く.","“membatalkan” adalah makna 中止[ちゅうし]する, bukan 開[あ]く."]),
q("Pilih kata yang tepat untuk makna “terbuka (tanpa objek)” dalam kalimat berikut.","ドアが九時[くじ]に（　）。",["閉[し]まります","間[ま]に合[あ]います","開[あ]きます","中止[ちゅうし]します"],2,["閉[し]まります bermakna “tertutup (tanpa objek)”, bukan “terbuka (tanpa objek)” yang diminta. Perhatikan konteks kalimat.","間[ま]に合[あ]います bermakna “tepat waktu”, bukan “terbuka (tanpa objek)” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 開[あ]きます untuk menyampaikan “terbuka (tanpa objek)” dalam konteks contoh: Pintu terbuka pukul sembilan.","中止[ちゅうし]します bermakna “membatalkan”, bukan “terbuka (tanpa objek)” yang diminta. Perhatikan konteks kalimat."])),
  w("V798","tertutup (tanpa objek)","Kata kerja intransitif untuk sesuatu yang terbuka atau tertutup; benda yang mengalami perubahan biasanya ditandai が. Pada pasangan transitif 開[あ]ける／閉[し]める, benda yang dibuka atau ditutup menjadi objek bertanda を.","店[みせ]が六時[ろくじ]に閉[し]まります。","Toko tutup pukul enam.",
q("Apa makna kata atau ungkapan berikut?","閉[し]まる",["terbuka (tanpa objek)","tepat waktu","tertutup (tanpa objek)","membatalkan"],2,["“terbuka (tanpa objek)” adalah makna 開[あ]く, bukan 閉[し]まる.","“tepat waktu” adalah makna 間[ま]に合[あ]う, bukan 閉[し]まる.","Tepat. 閉[し]まる pada konteks ini berarti “tertutup (tanpa objek)”.","“membatalkan” adalah makna 中止[ちゅうし]する, bukan 閉[し]まる."]),
q("Pilih kata yang tepat untuk makna “tertutup (tanpa objek)” dalam kalimat berikut.","店[みせ]が六時[ろくじ]に（　）。",["開[あ]きます","間[ま]に合[あ]います","中止[ちゅうし]します","閉[し]まります"],3,["開[あ]きます bermakna “terbuka (tanpa objek)”, bukan “tertutup (tanpa objek)” yang diminta. Perhatikan konteks kalimat.","間[ま]に合[あ]います bermakna “tepat waktu”, bukan “tertutup (tanpa objek)” yang diminta. Perhatikan konteks kalimat.","中止[ちゅうし]します bermakna “membatalkan”, bukan “tertutup (tanpa objek)” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 閉[し]まります untuk menyampaikan “tertutup (tanpa objek)” dalam konteks contoh: Toko tutup pukul enam."])),
  w("V799","tepat waktu","間[ま]に合[あ]う adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","電車[でんしゃ]に間[ま]に合[あ]います。","Saya sempat mengejar kereta.",q("Apa makna kata atau ungkapan berikut?","間[ま]に合[あ]う",[
  "tertutup (tanpa objek)",
  "terbuka (tanpa objek)",
  "membatalkan",
  "tepat waktu"
],3,[
  "“tertutup (tanpa objek)” adalah makna 閉[し]まる, bukan 間[ま]に合[あ]う.",
  "“terbuka (tanpa objek)” adalah makna 開[あ]く, bukan 間[ま]に合[あ]う.",
  "“membatalkan” adalah makna 中止[ちゅうし]する, bukan 間[ま]に合[あ]う.",
  "Tepat. 間[ま]に合[あ]う pada konteks ini berarti “tepat waktu”."
]),q("Pilih kata yang tepat untuk makna “tepat waktu” dalam kalimat berikut.","電車[でんしゃ]に（　）。",[
  "間[ま]に合[あ]います",
  "閉[し]まります",
  "開[あ]きます",
  "中止[ちゅうし]します"
],0,[
  "Tepat. Gunakan 間[ま]に合[あ]います untuk menyampaikan “tepat waktu” dalam konteks contoh: Saya sempat mengejar kereta.",
  "閉[し]まります bermakna “tertutup (tanpa objek)”, bukan “tepat waktu” yang diminta. Perhatikan konteks kalimat.",
  "開[あ]きます bermakna “terbuka (tanpa objek)”, bukan “tepat waktu” yang diminta. Perhatikan konteks kalimat.",
  "中止[ちゅうし]します bermakna “membatalkan”, bukan “tepat waktu” yang diminta. Perhatikan konteks kalimat."
])),
  w("V800","silakan","Dalam konteks pengumuman dan layanan umum, どうぞ memberi keterangan “silakan”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","どうぞ、お入[はい]りください。","Silakan masuk.",q("Apa makna kata atau ungkapan berikut?","どうぞ",[
  "silakan",
  "tepat waktu",
  "tertutup (tanpa objek)",
  "terbuka (tanpa objek)"
],0,[
  "Tepat. どうぞ pada konteks ini berarti “silakan”.",
  "“tepat waktu” adalah makna 間[ま]に合[あ]う, bukan どうぞ.",
  "“tertutup (tanpa objek)” adalah makna 閉[し]まる, bukan どうぞ.",
  "“terbuka (tanpa objek)” adalah makna 開[あ]く, bukan どうぞ."
]),q("Pilih kata yang tepat untuk makna “silakan” dalam kalimat berikut.","（　）、お入[はい]りください。",[
  "間[ま]に合[あ]う",
  "どうぞ",
  "閉[し]まる",
  "開[あ]く"
],1,[
  "間[ま]に合[あ]う bermakna “tepat waktu”, bukan “silakan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan どうぞ untuk menyampaikan “silakan” dalam konteks contoh: Silakan masuk.",
  "閉[し]まる bermakna “tertutup (tanpa objek)”, bukan “silakan” yang diminta. Perhatikan konteks kalimat.",
  "開[あ]く bermakna “terbuka (tanpa objek)”, bukan “silakan” yang diminta. Perhatikan konteks kalimat."
])),
],kanji:[
  k("K096","tanpa; tidak ada","Kanji 無 bermakna dasar “tanpa; tidak ada”. Bacaan on yang dicatat dalam inventaris: ム・ブ; kun: ない. Dalam 無料 digunakan bacaan むりょう; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "無料",
    "reading": "むりょう",
    "ja": "入場[にゅうじょう]は無料[むりょう]です。",
    "translation": "Masuknya gratis."
  },
  {
    "word": "無理",
    "reading": "むり",
    "ja": "無理[むり]をしないでください。",
    "translation": "Jangan memaksakan diri."
  }
],q("Apa makna dasar kanji ini?","無",[
  "tanpa; tidak ada",
  "antara; selang waktu",
  "jalan",
  "listrik"
],0,[
  "Tepat, makna dasar 無 adalah “tanpa; tidak ada”. Makna kata utuh tetap mengikuti konteks.",
  "“antara; selang waktu” lebih sesuai untuk kanji 間, bukan 無.",
  "“jalan” lebih sesuai untuk kanji 道, bukan 無.",
  "“listrik” lebih sesuai untuk kanji 電, bukan 無."
]),q("Pilih bacaan kata berikut.","無料",[
  "じかん",
  "むりょう",
  "みち",
  "でんわばんごう"
],1,[
  "Bacaan じかん dipakai untuk 時間 pada materi unit ini, bukan untuk 無料.",
  "Tepat. Kata 無料 dibaca むりょう. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan みち dipakai untuk 道 pada materi unit ini, bukan untuk 無料.",
  "Bacaan でんわばんごう dipakai untuk 電話番号 pada materi unit ini, bukan untuk 無料."
])),
  k("K097","antara; selang waktu","Kanji 間 bermakna dasar “antara; selang waktu”. Bacaan on yang dicatat dalam inventaris: カン・ケン; kun: あいだ. Dalam 時間 digunakan bacaan じかん; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "時間",
    "reading": "じかん",
    "ja": "集合時間[しゅうごうじかん]を確認[かくにん]します。",
    "translation": "Saya memeriksa waktu berkumpul."
  },
  {
    "word": "間に合う",
    "reading": "まにあう",
    "ja": "電車[でんしゃ]に間[ま]に合[あ]います。",
    "translation": "Saya sempat mengejar kereta."
  }
],q("Apa makna dasar kanji ini?","間",[
  "tanpa; tidak ada",
  "antara; selang waktu",
  "jalan",
  "listrik"
],1,[
  "“tanpa; tidak ada” lebih sesuai untuk kanji 無, bukan 間.",
  "Tepat, makna dasar 間 adalah “antara; selang waktu”. Makna kata utuh tetap mengikuti konteks.",
  "“jalan” lebih sesuai untuk kanji 道, bukan 間.",
  "“listrik” lebih sesuai untuk kanji 電, bukan 間."
]),q("Pilih bacaan kata berikut.","時間",[
  "むりょう",
  "みち",
  "じかん",
  "でんわばんごう"
],2,[
  "Bacaan むりょう dipakai untuk 無料 pada materi unit ini, bukan untuk 時間.",
  "Bacaan みち dipakai untuk 道 pada materi unit ini, bukan untuk 時間.",
  "Tepat. Kata 時間 dibaca じかん. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan でんわばんごう dipakai untuk 電話番号 pada materi unit ini, bukan untuk 時間."
])),
  k("K098","jalan","Kanji 道 bermakna dasar “jalan”. Bacaan on yang dicatat dalam inventaris: ドウ; kun: みち. Dalam 道 digunakan bacaan みち; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "道",
    "reading": "みち",
    "ja": "この道[みち]を真[ま]っ直[す]ぐ行[い]きます。",
    "translation": "Saya berjalan lurus di jalan ini."
  },
  {
    "word": "道",
    "reading": "みち",
    "ja": "この道[みち]を真[ま]っ直[す]ぐ行[い]きます。",
    "translation": "Saya berjalan lurus di jalan ini."
  }
],q("Apa makna dasar kanji ini?","道",[
  "tanpa; tidak ada",
  "antara; selang waktu",
  "jalan",
  "listrik"
],2,[
  "“tanpa; tidak ada” lebih sesuai untuk kanji 無, bukan 道.",
  "“antara; selang waktu” lebih sesuai untuk kanji 間, bukan 道.",
  "Tepat, makna dasar 道 adalah “jalan”. Makna kata utuh tetap mengikuti konteks.",
  "“listrik” lebih sesuai untuk kanji 電, bukan 道."
]),q("Pilih bacaan kata berikut.","道",[
  "むりょう",
  "じかん",
  "でんわばんごう",
  "みち"
],3,[
  "Bacaan むりょう dipakai untuk 無料 pada materi unit ini, bukan untuk 道.",
  "Bacaan じかん dipakai untuk 時間 pada materi unit ini, bukan untuk 道.",
  "Bacaan でんわばんごう dipakai untuk 電話番号 pada materi unit ini, bukan untuk 道.",
  "Tepat. Kata 道 dibaca みち. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu."
])),
  k("K099","listrik","Kanji 電 bermakna dasar “listrik”. Bacaan on yang dicatat dalam inventaris: デン; kun: —. Dalam 電話番号 digunakan bacaan でんわばんごう; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "電話番号",
    "reading": "でんわばんごう",
    "ja": "電話番号[でんわばんごう]を教[おし]えてください。",
    "translation": "Tolong beri tahu nomor teleponnya."
  },
  {
    "word": "電車",
    "reading": "でんしゃ",
    "ja": "電車[でんしゃ]に乗[の]ります。",
    "translation": "Saya naik kereta."
  }
],q("Apa makna dasar kanji ini?","電",[
  "tanpa; tidak ada",
  "antara; selang waktu",
  "jalan",
  "listrik"
],3,[
  "“tanpa; tidak ada” lebih sesuai untuk kanji 無, bukan 電.",
  "“antara; selang waktu” lebih sesuai untuk kanji 間, bukan 電.",
  "“jalan” lebih sesuai untuk kanji 道, bukan 電.",
  "Tepat, makna dasar 電 adalah “listrik”. Makna kata utuh tetap mengikuti konteks."
]),q("Pilih bacaan kata berikut.","電話番号",[
  "でんわばんごう",
  "むりょう",
  "じかん",
  "みち"
],0,[
  "Tepat. Kata 電話番号 dibaca でんわばんごう. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan むりょう dipakai untuk 無料 pada materi unit ini, bukan untuk 電話番号.",
  "Bacaan じかん dipakai untuk 時間 pada materi unit ini, bukan untuk 電話番号.",
  "Bacaan みち dipakai untuk 道 pada materi unit ini, bukan untuk 電話番号."
])),
  k("K100","sedikit","Kanji 少 bermakna dasar “sedikit”. Bacaan on yang dicatat dalam inventaris: ショウ; kun: すくない・すこし. Dalam 少ない digunakan bacaan すくない; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[
  {
    "word": "少ない",
    "reading": "すくない",
    "ja": "この店[みせ]はお客[きゃく]さんが少[すく]ないです。",
    "translation": "Di toko ini sedikit pelanggan."
  },
  {
    "word": "少し",
    "reading": "すこし",
    "ja": "少[すこ]し休[やす]みましょう。",
    "translation": "Mari istirahat sebentar."
  }
],q("Apa makna dasar kanji ini?","少",[
  "sedikit",
  "tanpa; tidak ada",
  "antara; selang waktu",
  "jalan"
],0,[
  "Tepat, makna dasar 少 adalah “sedikit”. Makna kata utuh tetap mengikuti konteks.",
  "“tanpa; tidak ada” lebih sesuai untuk kanji 無, bukan 少.",
  "“antara; selang waktu” lebih sesuai untuk kanji 間, bukan 少.",
  "“jalan” lebih sesuai untuk kanji 道, bukan 少."
]),q("Pilih bacaan kata berikut.","少ない",[
  "むりょう",
  "すくない",
  "じかん",
  "みち"
],1,[
  "Bacaan むりょう dipakai untuk 無料 pada materi unit ini, bukan untuk 少ない.",
  "Tepat. Kata 少ない dibaca すくない. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.",
  "Bacaan じかん dipakai untuk 時間 pada materi unit ini, bukan untuk 少ない.",
  "Bacaan みち dipakai untuk 道 pada materi unit ini, bukan untuk 少ない."
])),
]};
