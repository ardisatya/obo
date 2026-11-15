// Obo • JLPT N5 • Unit 19. Structured as the supplied u01.mjs.
// Source IDs and readings: JLPT N5 Canonical Content Inventory v1.0.
// Indonesian explanations and exercises are newly authored; QA checks are structural.
const q=(prompt,stem,options,answer,feedback)=>({prompt,stem,options,answer,feedback});
const w=(id,meaning,usage,ja,translation,...questions)=>({id,meaning,usage,examples:[{ja,translation}],questions});
const k=(id,meaning,usage,examples,...questions)=>({id,meaning,usage,examples,questions});
export default {readyUnits:["U19"],vocabulary:[
  w("V721","tubuh","Nama anggota tubuh “tubuh”. Saat menyatakan rasa sakit, pola yang biasa ialah anggota tubuh + が痛いです.","体[からだ]が痛[いた]いです。","Tubuh saya sakit.",q("Apa makna kata atau ungkapan berikut?","体[からだ]",[
  "kepala",
  "tubuh",
  "wajah",
  "mata"
],1,[
  "“kepala” adalah makna 頭[あたま], bukan 体[からだ].",
  "Tepat. 体[からだ] pada konteks ini berarti “tubuh”.",
  "“wajah” adalah makna 顔[かお], bukan 体[からだ].",
  "“mata” adalah makna 目[め], bukan 体[からだ]."
]),q("Pilih kata yang tepat untuk makna “tubuh” dalam kalimat berikut.","（　）が痛[いた]いです。",[
  "頭[あたま]",
  "顔[かお]",
  "体[からだ]",
  "目[め]"
],2,[
  "頭[あたま] bermakna “kepala”, bukan “tubuh” yang diminta. Perhatikan konteks kalimat.",
  "顔[かお] bermakna “wajah”, bukan “tubuh” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 体[からだ] untuk menyampaikan “tubuh” dalam konteks contoh: Tubuh saya sakit.",
  "目[め] bermakna “mata”, bukan “tubuh” yang diminta. Perhatikan konteks kalimat."
])),
  w("V722","kepala","Nama anggota tubuh “kepala”. Saat menyatakan rasa sakit, pola yang biasa ialah anggota tubuh + が痛いです.","頭[あたま]が痛[いた]いです。","Kepala saya sakit.",q("Apa makna kata atau ungkapan berikut?","頭[あたま]",[
  "tubuh",
  "wajah",
  "kepala",
  "mata"
],2,[
  "“tubuh” adalah makna 体[からだ], bukan 頭[あたま].",
  "“wajah” adalah makna 顔[かお], bukan 頭[あたま].",
  "Tepat. 頭[あたま] pada konteks ini berarti “kepala”.",
  "“mata” adalah makna 目[め], bukan 頭[あたま]."
]),q("Pilih kata yang tepat untuk makna “kepala” dalam kalimat berikut.","（　）が痛[いた]いです。",[
  "体[からだ]",
  "顔[かお]",
  "目[め]",
  "頭[あたま]"
],3,[
  "体[からだ] bermakna “tubuh”, bukan “kepala” yang diminta. Perhatikan konteks kalimat.",
  "顔[かお] bermakna “wajah”, bukan “kepala” yang diminta. Perhatikan konteks kalimat.",
  "目[め] bermakna “mata”, bukan “kepala” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 頭[あたま] untuk menyampaikan “kepala” dalam konteks contoh: Kepala saya sakit."
])),
  w("V723","wajah","Nama anggota tubuh “wajah”. Saat menyatakan rasa sakit, pola yang biasa ialah anggota tubuh + が痛いです.","顔[かお]が痛[いた]いです。","Wajah saya sakit.",q("Apa makna kata atau ungkapan berikut?","顔[かお]",[
  "kepala",
  "mata",
  "tubuh",
  "wajah"
],3,[
  "“kepala” adalah makna 頭[あたま], bukan 顔[かお].",
  "“mata” adalah makna 目[め], bukan 顔[かお].",
  "“tubuh” adalah makna 体[からだ], bukan 顔[かお].",
  "Tepat. 顔[かお] pada konteks ini berarti “wajah”."
]),q("Pilih kata yang tepat untuk makna “wajah” dalam kalimat berikut.","（　）が痛[いた]いです。",[
  "顔[かお]",
  "頭[あたま]",
  "目[め]",
  "体[からだ]"
],0,[
  "Tepat. Gunakan 顔[かお] untuk menyampaikan “wajah” dalam konteks contoh: Wajah saya sakit.",
  "頭[あたま] bermakna “kepala”, bukan “wajah” yang diminta. Perhatikan konteks kalimat.",
  "目[め] bermakna “mata”, bukan “wajah” yang diminta. Perhatikan konteks kalimat.",
  "体[からだ] bermakna “tubuh”, bukan “wajah” yang diminta. Perhatikan konteks kalimat."
])),
  w("V724","mata","Nama anggota tubuh “mata”. Saat menyatakan rasa sakit, pola yang biasa ialah anggota tubuh + が痛いです.","目[め]が痛[いた]いです。","Mata saya sakit.",q("Apa makna kata atau ungkapan berikut?","目[め]",[
  "mata",
  "wajah",
  "telinga",
  "kepala"
],0,[
  "Tepat. 目[め] pada konteks ini berarti “mata”.",
  "“wajah” adalah makna 顔[かお], bukan 目[め].",
  "“telinga” adalah makna 耳[みみ], bukan 目[め].",
  "“kepala” adalah makna 頭[あたま], bukan 目[め]."
]),q("Pilih kata yang tepat untuk makna “mata” dalam kalimat berikut.","（　）が痛[いた]いです。",[
  "顔[かお]",
  "目[め]",
  "耳[みみ]",
  "頭[あたま]"
],1,[
  "顔[かお] bermakna “wajah”, bukan “mata” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 目[め] untuk menyampaikan “mata” dalam konteks contoh: Mata saya sakit.",
  "耳[みみ] bermakna “telinga”, bukan “mata” yang diminta. Perhatikan konteks kalimat.",
  "頭[あたま] bermakna “kepala”, bukan “mata” yang diminta. Perhatikan konteks kalimat."
])),
  w("V725","telinga","Nama anggota tubuh “telinga”. Saat menyatakan rasa sakit, pola yang biasa ialah anggota tubuh + が痛いです.","耳[みみ]が痛[いた]いです。","Telinga saya sakit.",q("Apa makna kata atau ungkapan berikut?","耳[みみ]",[
  "mata",
  "telinga",
  "mulut",
  "wajah"
],1,[
  "“mata” adalah makna 目[め], bukan 耳[みみ].",
  "Tepat. 耳[みみ] pada konteks ini berarti “telinga”.",
  "“mulut” adalah makna 口[くち], bukan 耳[みみ].",
  "“wajah” adalah makna 顔[かお], bukan 耳[みみ]."
]),q("Pilih kata yang tepat untuk makna “telinga” dalam kalimat berikut.","（　）が痛[いた]いです。",[
  "目[め]",
  "口[くち]",
  "耳[みみ]",
  "顔[かお]"
],2,[
  "目[め] bermakna “mata”, bukan “telinga” yang diminta. Perhatikan konteks kalimat.",
  "口[くち] bermakna “mulut”, bukan “telinga” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 耳[みみ] untuk menyampaikan “telinga” dalam konteks contoh: Telinga saya sakit.",
  "顔[かお] bermakna “wajah”, bukan “telinga” yang diminta. Perhatikan konteks kalimat."
])),
  w("V726","mulut","Nama anggota tubuh “mulut”. Saat menyatakan rasa sakit, pola yang biasa ialah anggota tubuh + が痛いです.","口[くち]が痛[いた]いです。","Mulut saya sakit.",q("Apa makna kata atau ungkapan berikut?","口[くち]",[
  "telinga",
  "hidung",
  "mulut",
  "mata"
],2,[
  "“telinga” adalah makna 耳[みみ], bukan 口[くち].",
  "“hidung” adalah makna 鼻[はな], bukan 口[くち].",
  "Tepat. 口[くち] pada konteks ini berarti “mulut”.",
  "“mata” adalah makna 目[め], bukan 口[くち]."
]),q("Pilih kata yang tepat untuk makna “mulut” dalam kalimat berikut.","（　）が痛[いた]いです。",[
  "耳[みみ]",
  "鼻[はな]",
  "目[め]",
  "口[くち]"
],3,[
  "耳[みみ] bermakna “telinga”, bukan “mulut” yang diminta. Perhatikan konteks kalimat.",
  "鼻[はな] bermakna “hidung”, bukan “mulut” yang diminta. Perhatikan konteks kalimat.",
  "目[め] bermakna “mata”, bukan “mulut” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 口[くち] untuk menyampaikan “mulut” dalam konteks contoh: Mulut saya sakit."
])),
  w("V727","hidung","Nama anggota tubuh “hidung”. Saat menyatakan rasa sakit, pola yang biasa ialah anggota tubuh + が痛いです.","鼻[はな]が痛[いた]いです。","Hidung saya sakit.",q("Apa makna kata atau ungkapan berikut?","鼻[はな]",[
  "mulut",
  "leher",
  "telinga",
  "hidung"
],3,[
  "“mulut” adalah makna 口[くち], bukan 鼻[はな].",
  "“leher” adalah makna 首[くび], bukan 鼻[はな].",
  "“telinga” adalah makna 耳[みみ], bukan 鼻[はな].",
  "Tepat. 鼻[はな] pada konteks ini berarti “hidung”."
]),q("Pilih kata yang tepat untuk makna “hidung” dalam kalimat berikut.","（　）が痛[いた]いです。",[
  "鼻[はな]",
  "口[くち]",
  "首[くび]",
  "耳[みみ]"
],0,[
  "Tepat. Gunakan 鼻[はな] untuk menyampaikan “hidung” dalam konteks contoh: Hidung saya sakit.",
  "口[くち] bermakna “mulut”, bukan “hidung” yang diminta. Perhatikan konteks kalimat.",
  "首[くび] bermakna “leher”, bukan “hidung” yang diminta. Perhatikan konteks kalimat.",
  "耳[みみ] bermakna “telinga”, bukan “hidung” yang diminta. Perhatikan konteks kalimat."
])),
  w("V728","leher","Nama anggota tubuh “leher”. Saat menyatakan rasa sakit, pola yang biasa ialah anggota tubuh + が痛いです.","首[くび]が痛[いた]いです。","Leher saya sakit.",q("Apa makna kata atau ungkapan berikut?","首[くび]",[
  "leher",
  "hidung",
  "bahu",
  "mulut"
],0,[
  "Tepat. 首[くび] pada konteks ini berarti “leher”.",
  "“hidung” adalah makna 鼻[はな], bukan 首[くび].",
  "“bahu” adalah makna 肩[かた], bukan 首[くび].",
  "“mulut” adalah makna 口[くち], bukan 首[くび]."
]),q("Pilih kata yang tepat untuk makna “leher” dalam kalimat berikut.","（　）が痛[いた]いです。",[
  "鼻[はな]",
  "首[くび]",
  "肩[かた]",
  "口[くち]"
],1,[
  "鼻[はな] bermakna “hidung”, bukan “leher” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 首[くび] untuk menyampaikan “leher” dalam konteks contoh: Leher saya sakit.",
  "肩[かた] bermakna “bahu”, bukan “leher” yang diminta. Perhatikan konteks kalimat.",
  "口[くち] bermakna “mulut”, bukan “leher” yang diminta. Perhatikan konteks kalimat."
])),
  w("V729","bahu","Nama anggota tubuh “bahu”. Saat menyatakan rasa sakit, pola yang biasa ialah anggota tubuh + が痛いです.","肩[かた]が痛[いた]いです。","Bahu saya sakit.",q("Apa makna kata atau ungkapan berikut?","肩[かた]",[
  "leher",
  "bahu",
  "lengan",
  "hidung"
],1,[
  "“leher” adalah makna 首[くび], bukan 肩[かた].",
  "Tepat. 肩[かた] pada konteks ini berarti “bahu”.",
  "“lengan” adalah makna 腕[うで], bukan 肩[かた].",
  "“hidung” adalah makna 鼻[はな], bukan 肩[かた]."
]),q("Pilih kata yang tepat untuk makna “bahu” dalam kalimat berikut.","（　）が痛[いた]いです。",[
  "首[くび]",
  "腕[うで]",
  "肩[かた]",
  "鼻[はな]"
],2,[
  "首[くび] bermakna “leher”, bukan “bahu” yang diminta. Perhatikan konteks kalimat.",
  "腕[うで] bermakna “lengan”, bukan “bahu” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 肩[かた] untuk menyampaikan “bahu” dalam konteks contoh: Bahu saya sakit.",
  "鼻[はな] bermakna “hidung”, bukan “bahu” yang diminta. Perhatikan konteks kalimat."
])),
  w("V730","lengan","Nama anggota tubuh “lengan”. Saat menyatakan rasa sakit, pola yang biasa ialah anggota tubuh + が痛いです.","腕[うで]が痛[いた]いです。","Lengan saya sakit.",q("Apa makna kata atau ungkapan berikut?","腕[うで]",[
  "bahu",
  "tangan",
  "lengan",
  "leher"
],2,[
  "“bahu” adalah makna 肩[かた], bukan 腕[うで].",
  "“tangan” adalah makna 手[て], bukan 腕[うで].",
  "Tepat. 腕[うで] pada konteks ini berarti “lengan”.",
  "“leher” adalah makna 首[くび], bukan 腕[うで]."
]),q("Pilih kata yang tepat untuk makna “lengan” dalam kalimat berikut.","（　）が痛[いた]いです。",[
  "肩[かた]",
  "手[て]",
  "首[くび]",
  "腕[うで]"
],3,[
  "肩[かた] bermakna “bahu”, bukan “lengan” yang diminta. Perhatikan konteks kalimat.",
  "手[て] bermakna “tangan”, bukan “lengan” yang diminta. Perhatikan konteks kalimat.",
  "首[くび] bermakna “leher”, bukan “lengan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 腕[うで] untuk menyampaikan “lengan” dalam konteks contoh: Lengan saya sakit."
])),
  w("V731","tangan","Nama anggota tubuh “tangan”. Saat menyatakan rasa sakit, pola yang biasa ialah anggota tubuh + が痛いです.","手[て]が痛[いた]いです。","Tangan saya sakit.",q("Apa makna kata atau ungkapan berikut?","手[て]",[
  "lengan",
  "jari",
  "bahu",
  "tangan"
],3,[
  "“lengan” adalah makna 腕[うで], bukan 手[て].",
  "“jari” adalah makna 指[ゆび], bukan 手[て].",
  "“bahu” adalah makna 肩[かた], bukan 手[て].",
  "Tepat. 手[て] pada konteks ini berarti “tangan”."
]),q("Pilih kata yang tepat untuk makna “tangan” dalam kalimat berikut.","（　）が痛[いた]いです。",[
  "手[て]",
  "腕[うで]",
  "指[ゆび]",
  "肩[かた]"
],0,[
  "Tepat. Gunakan 手[て] untuk menyampaikan “tangan” dalam konteks contoh: Tangan saya sakit.",
  "腕[うで] bermakna “lengan”, bukan “tangan” yang diminta. Perhatikan konteks kalimat.",
  "指[ゆび] bermakna “jari”, bukan “tangan” yang diminta. Perhatikan konteks kalimat.",
  "肩[かた] bermakna “bahu”, bukan “tangan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V732","jari","Nama anggota tubuh “jari”. Saat menyatakan rasa sakit, pola yang biasa ialah anggota tubuh + が痛いです.","指[ゆび]が痛[いた]いです。","Jari saya sakit.",q("Apa makna kata atau ungkapan berikut?","指[ゆび]",[
  "jari",
  "tangan",
  "kaki",
  "lengan"
],0,[
  "Tepat. 指[ゆび] pada konteks ini berarti “jari”.",
  "“tangan” adalah makna 手[て], bukan 指[ゆび].",
  "“kaki” adalah makna 足[あし], bukan 指[ゆび].",
  "“lengan” adalah makna 腕[うで], bukan 指[ゆび]."
]),q("Pilih kata yang tepat untuk makna “jari” dalam kalimat berikut.","（　）が痛[いた]いです。",[
  "手[て]",
  "指[ゆび]",
  "足[あし]",
  "腕[うで]"
],1,[
  "手[て] bermakna “tangan”, bukan “jari” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 指[ゆび] untuk menyampaikan “jari” dalam konteks contoh: Jari saya sakit.",
  "足[あし] bermakna “kaki”, bukan “jari” yang diminta. Perhatikan konteks kalimat.",
  "腕[うで] bermakna “lengan”, bukan “jari” yang diminta. Perhatikan konteks kalimat."
])),
  w("V733","kaki","Nama anggota tubuh “kaki”. Saat menyatakan rasa sakit, pola yang biasa ialah anggota tubuh + が痛いです.","足[あし]が痛[いた]いです。","Kaki saya sakit.",q("Apa makna kata atau ungkapan berikut?","足[あし]",[
  "jari",
  "kaki",
  "punggung",
  "tangan"
],1,[
  "“jari” adalah makna 指[ゆび], bukan 足[あし].",
  "Tepat. 足[あし] pada konteks ini berarti “kaki”.",
  "“punggung” adalah makna 背中[せなか], bukan 足[あし].",
  "“tangan” adalah makna 手[て], bukan 足[あし]."
]),q("Pilih kata yang tepat untuk makna “kaki” dalam kalimat berikut.","（　）が痛[いた]いです。",[
  "指[ゆび]",
  "背中[せなか]",
  "足[あし]",
  "手[て]"
],2,[
  "指[ゆび] bermakna “jari”, bukan “kaki” yang diminta. Perhatikan konteks kalimat.",
  "背中[せなか] bermakna “punggung”, bukan “kaki” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 足[あし] untuk menyampaikan “kaki” dalam konteks contoh: Kaki saya sakit.",
  "手[て] bermakna “tangan”, bukan “kaki” yang diminta. Perhatikan konteks kalimat."
])),
  w("V734","punggung","Nama anggota tubuh “punggung”. Saat menyatakan rasa sakit, pola yang biasa ialah anggota tubuh + が痛いです.","背中[せなか]が痛[いた]いです。","Punggung saya sakit.",q("Apa makna kata atau ungkapan berikut?","背中[せなか]",[
  "kaki",
  "jari",
  "punggung",
  "tangan"
],2,[
  "“kaki” adalah makna 足[あし], bukan 背中[せなか].",
  "“jari” adalah makna 指[ゆび], bukan 背中[せなか].",
  "Tepat. 背中[せなか] pada konteks ini berarti “punggung”.",
  "“tangan” adalah makna 手[て], bukan 背中[せなか]."
]),q("Pilih kata yang tepat untuk makna “punggung” dalam kalimat berikut.","（　）が痛[いた]いです。",[
  "足[あし]",
  "指[ゆび]",
  "手[て]",
  "背中[せなか]"
],3,[
  "足[あし] bermakna “kaki”, bukan “punggung” yang diminta. Perhatikan konteks kalimat.",
  "指[ゆび] bermakna “jari”, bukan “punggung” yang diminta. Perhatikan konteks kalimat.",
  "手[て] bermakna “tangan”, bukan “punggung” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 背中[せなか] untuk menyampaikan “punggung” dalam konteks contoh: Punggung saya sakit."
])),
  w("V735","sakit; nyeri","痛[いた]い menerangkan sifat atau keadaan. Dalam predikat sopan Nは痛[いた]いです, kata sifat い tidak kehilangan akhiran い.","頭[あたま]が痛[いた]いです。","Kepala saya sakit.",q("Apa makna kata atau ungkapan berikut?","痛[いた]い",[
  "mengantuk",
  "punggung",
  "penyakit",
  "sakit; nyeri"
],3,[
  "“mengantuk” adalah makna 眠[ねむ]い, bukan 痛[いた]い.",
  "“punggung” adalah makna 背中[せなか], bukan 痛[いた]い.",
  "“penyakit” adalah makna 病気[びょうき], bukan 痛[いた]い.",
  "Tepat. 痛[いた]い pada konteks ini berarti “sakit; nyeri”."
]),q("Pilih kata yang tepat untuk makna “sakit; nyeri” dalam kalimat berikut.","頭[あたま]が（　）です。",[
  "痛[いた]い",
  "眠[ねむ]い",
  "背中[せなか]",
  "病気[びょうき]"
],0,[
  "Tepat. Gunakan 痛[いた]い untuk menyampaikan “sakit; nyeri” dalam konteks contoh: Kepala saya sakit.",
  "眠[ねむ]い bermakna “mengantuk”, bukan “sakit; nyeri” yang diminta. Perhatikan konteks kalimat.",
  "背中[せなか] bermakna “punggung”, bukan “sakit; nyeri” yang diminta. Perhatikan konteks kalimat.",
  "病気[びょうき] bermakna “penyakit”, bukan “sakit; nyeri” yang diminta. Perhatikan konteks kalimat."
])),
  w("V736","penyakit","Kata “penyakit” digunakan dalam tema kesehatan dan tubuh. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","今日[きょう]は病気[びょうき]で休[やす]みます。","Hari ini saya beristirahat karena sakit.",q("Apa makna kata atau ungkapan berikut?","病気[びょうき]",[
  "penyakit",
  "pilek",
  "demam",
  "batuk"
],0,[
  "Tepat. 病気[びょうき] pada konteks ini berarti “penyakit”.",
  "“pilek” adalah makna 風邪[かぜ], bukan 病気[びょうき].",
  "“demam” adalah makna 熱[ねつ], bukan 病気[びょうき].",
  "“batuk” adalah makna 咳[せき], bukan 病気[びょうき]."
]),q("Pilih kata yang tepat untuk makna “penyakit” dalam kalimat berikut.","今日[きょう]は（　）で休[やす]みます。",[
  "風邪[かぜ]",
  "病気[びょうき]",
  "熱[ねつ]",
  "咳[せき]"
],1,[
  "風邪[かぜ] bermakna “pilek”, bukan “penyakit” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 病気[びょうき] untuk menyampaikan “penyakit” dalam konteks contoh: Hari ini saya beristirahat karena sakit.",
  "熱[ねつ] bermakna “demam”, bukan “penyakit” yang diminta. Perhatikan konteks kalimat.",
  "咳[せき] bermakna “batuk”, bukan “penyakit” yang diminta. Perhatikan konteks kalimat."
])),
  w("V737","pilek","Kata “pilek” digunakan dalam tema kesehatan dan tubuh. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","風邪[かぜ]を引[ひ]きました。","Saya terkena pilek.",q("Apa makna kata atau ungkapan berikut?","風邪[かぜ]",[
  "penyakit",
  "pilek",
  "demam",
  "batuk"
],1,[
  "“penyakit” adalah makna 病気[びょうき], bukan 風邪[かぜ].",
  "Tepat. 風邪[かぜ] pada konteks ini berarti “pilek”.",
  "“demam” adalah makna 熱[ねつ], bukan 風邪[かぜ].",
  "“batuk” adalah makna 咳[せき], bukan 風邪[かぜ]."
]),q("Pilih kata yang tepat untuk makna “pilek” dalam kalimat berikut.","（　）を引[ひ]きました。",[
  "病気[びょうき]",
  "熱[ねつ]",
  "風邪[かぜ]",
  "咳[せき]"
],2,[
  "病気[びょうき] bermakna “penyakit”, bukan “pilek” yang diminta. Perhatikan konteks kalimat.",
  "熱[ねつ] bermakna “demam”, bukan “pilek” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 風邪[かぜ] untuk menyampaikan “pilek” dalam konteks contoh: Saya terkena pilek.",
  "咳[せき] bermakna “batuk”, bukan “pilek” yang diminta. Perhatikan konteks kalimat."
])),
  w("V738","demam","Kata “demam” digunakan dalam tema kesehatan dan tubuh. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","熱[ねつ]があります。","Saya demam.",q("Apa makna kata atau ungkapan berikut?","熱[ねつ]",[
  "pilek",
  "batuk",
  "demam",
  "penyakit"
],2,[
  "“pilek” adalah makna 風邪[かぜ], bukan 熱[ねつ].",
  "“batuk” adalah makna 咳[せき], bukan 熱[ねつ].",
  "Tepat. 熱[ねつ] pada konteks ini berarti “demam”.",
  "“penyakit” adalah makna 病気[びょうき], bukan 熱[ねつ]."
]),q("Pilih kata yang tepat untuk makna “demam” dalam kalimat berikut.","（　）があります。",[
  "風邪[かぜ]",
  "咳[せき]",
  "病気[びょうき]",
  "熱[ねつ]"
],3,[
  "風邪[かぜ] bermakna “pilek”, bukan “demam” yang diminta. Perhatikan konteks kalimat.",
  "咳[せき] bermakna “batuk”, bukan “demam” yang diminta. Perhatikan konteks kalimat.",
  "病気[びょうき] bermakna “penyakit”, bukan “demam” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 熱[ねつ] untuk menyampaikan “demam” dalam konteks contoh: Saya demam."
])),
  w("V739","batuk","Kata “batuk” digunakan dalam tema kesehatan dan tubuh. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","咳[せき]が出[で]ます。","Saya batuk.",q("Apa makna kata atau ungkapan berikut?","咳[せき]",[
  "demam",
  "obat",
  "pilek",
  "batuk"
],3,[
  "“demam” adalah makna 熱[ねつ], bukan 咳[せき].",
  "“obat” adalah makna 薬[くすり], bukan 咳[せき].",
  "“pilek” adalah makna 風邪[かぜ], bukan 咳[せき].",
  "Tepat. 咳[せき] pada konteks ini berarti “batuk”."
]),q("Pilih kata yang tepat untuk makna “batuk” dalam kalimat berikut.","（　）が出[で]ます。",[
  "咳[せき]",
  "熱[ねつ]",
  "薬[くすり]",
  "風邪[かぜ]"
],0,[
  "Tepat. Gunakan 咳[せき] untuk menyampaikan “batuk” dalam konteks contoh: Saya batuk.",
  "熱[ねつ] bermakna “demam”, bukan “batuk” yang diminta. Perhatikan konteks kalimat.",
  "薬[くすり] bermakna “obat”, bukan “batuk” yang diminta. Perhatikan konteks kalimat.",
  "風邪[かぜ] bermakna “pilek”, bukan “batuk” yang diminta. Perhatikan konteks kalimat."
])),
  w("V740","obat","Kata “obat” digunakan dalam tema kesehatan dan tubuh. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","薬[くすり]を飲[の]みます。","Saya minum obat.",
q("Apa makna kata atau ungkapan berikut?","薬[くすり]",["obat","batuk","istirahat","demam"],0,["Tepat. 薬[くすり] pada konteks ini berarti “obat”.","“batuk” adalah makna 咳[せき], bukan 薬[くすり].","“istirahat” adalah makna 休憩[きゅうけい], bukan 薬[くすり].","“demam” adalah makna 熱[ねつ], bukan 薬[くすり]."]),
q("Pilih kata yang tepat untuk makna “obat” dalam kalimat berikut.","（　）を飲[の]みます。",["咳[せき]","薬[くすり]","休憩[きゅうけい]","熱[ねつ]"],1,["咳[せき] bermakna “batuk”, bukan “obat” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 薬[くすり] untuk menyampaikan “obat” dalam konteks contoh: Saya minum obat.","休憩[きゅうけい] bermakna “istirahat”, bukan “obat” yang diminta. Perhatikan konteks kalimat.","熱[ねつ] bermakna “demam”, bukan “obat” yang diminta. Perhatikan konteks kalimat."])),
  w("V741","produk obat","Kata “produk obat” digunakan dalam tema kesehatan dan tubuh. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","医薬品[いやくひん]は薬局[やっきょく]で買[か]えます。","Produk obat dapat dibeli di apotek.",
q("Apa makna kata atau ungkapan berikut?","医薬品[いやくひん]",["istirahat","produk obat","layanan medis","batuk"],1,["“istirahat” adalah makna 休憩[きゅうけい], bukan 医薬品[いやくひん].","Tepat. 医薬品[いやくひん] pada konteks ini berarti “produk obat”.","“layanan medis” adalah makna 医療[いりょう], bukan 医薬品[いやくひん].","“batuk” adalah makna 咳[せき], bukan 医薬品[いやくひん]."]),
q("Pilih kata yang tepat untuk makna “produk obat” dalam kalimat berikut.","（　）は薬局[やっきょく]で買[か]えます。",["休憩[きゅうけい]","医療[いりょう]","医薬品[いやくひん]","咳[せき]"],2,["休憩[きゅうけい] bermakna “istirahat”, bukan “produk obat” yang diminta. Perhatikan konteks kalimat.","医療[いりょう] bermakna “layanan medis”, bukan “produk obat” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan 医薬品[いやくひん] untuk menyampaikan “produk obat” dalam konteks contoh: Produk obat dapat dibeli di apotek.","咳[せき] bermakna “batuk”, bukan “produk obat” yang diminta. Perhatikan konteks kalimat."])),
  w("V742","layanan medis","Kata “layanan medis” digunakan dalam tema kesehatan dan tubuh. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","医療[いりょう]は大切[たいせつ]です。","Layanan medis itu penting.",q("Apa makna kata atau ungkapan berikut?","医療[いりょう]",[
  "produk obat",
  "obat",
  "layanan medis",
  "batuk"
],2,[
  "“produk obat” adalah makna 医薬品[いやくひん], bukan 医療[いりょう].",
  "“obat” adalah makna 薬[くすり], bukan 医療[いりょう].",
  "Tepat. 医療[いりょう] pada konteks ini berarti “layanan medis”.",
  "“batuk” adalah makna 咳[せき], bukan 医療[いりょう]."
]),q("Pilih kata yang tepat untuk makna “layanan medis” dalam kalimat berikut.","（　）は大切[たいせつ]です。",[
  "医薬品[いやくひん]",
  "薬[くすり]",
  "咳[せき]",
  "医療[いりょう]"
],3,[
  "医薬品[いやくひん] bermakna “produk obat”, bukan “layanan medis” yang diminta. Perhatikan konteks kalimat.",
  "薬[くすり] bermakna “obat”, bukan “layanan medis” yang diminta. Perhatikan konteks kalimat.",
  "咳[せき] bermakna “batuk”, bukan “layanan medis” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 医療[いりょう] untuk menyampaikan “layanan medis” dalam konteks contoh: Layanan medis itu penting."
])),
  w("V743","dokter","Sebutan “dokter” untuk orang. Pilih bentuk sapaan hormat bila menyebut atau menyapa anggota keluarga orang lain; pelajari bersama konteks.","医師[いし]に聞[き]きます。","Saya bertanya kepada dokter.",q("Apa makna kata atau ungkapan berikut?","医師[いし]",[
  "dokter gigi",
  "layanan medis",
  "produk obat",
  "dokter"
],3,[
  "“dokter gigi” adalah makna 歯医者[はいしゃ], bukan 医師[いし].",
  "“layanan medis” adalah makna 医療[いりょう], bukan 医師[いし].",
  "“produk obat” adalah makna 医薬品[いやくひん], bukan 医師[いし].",
  "Tepat. 医師[いし] pada konteks ini berarti “dokter”."
]),q("Pilih kata yang tepat untuk makna “dokter” dalam kalimat berikut.","（　）に聞[き]きます。",[
  "医師[いし]",
  "歯医者[はいしゃ]",
  "医療[いりょう]",
  "医薬品[いやくひん]"
],0,[
  "Tepat. Gunakan 医師[いし] untuk menyampaikan “dokter” dalam konteks contoh: Saya bertanya kepada dokter.",
  "歯医者[はいしゃ] bermakna “dokter gigi”, bukan “dokter” yang diminta. Perhatikan konteks kalimat.",
  "医療[いりょう] bermakna “layanan medis”, bukan “dokter” yang diminta. Perhatikan konteks kalimat.",
  "医薬品[いやくひん] bermakna “produk obat”, bukan “dokter” yang diminta. Perhatikan konteks kalimat."
])),
  w("V744","dokter gigi","Sebutan “dokter gigi” untuk orang. Pilih bentuk sapaan hormat bila menyebut atau menyapa anggota keluarga orang lain; pelajari bersama konteks.","歯医者[はいしゃ]に聞[き]きます。","Saya bertanya kepada dokter gigi.",q("Apa makna kata atau ungkapan berikut?","歯医者[はいしゃ]",[
  "dokter gigi",
  "dokter",
  "apotek",
  "layanan medis"
],0,[
  "Tepat. 歯医者[はいしゃ] pada konteks ini berarti “dokter gigi”.",
  "“dokter” adalah makna 医師[いし], bukan 歯医者[はいしゃ].",
  "“apotek” adalah makna 薬局[やっきょく], bukan 歯医者[はいしゃ].",
  "“layanan medis” adalah makna 医療[いりょう], bukan 歯医者[はいしゃ]."
]),q("Pilih kata yang tepat untuk makna “dokter gigi” dalam kalimat berikut.","（　）に聞[き]きます。",[
  "医師[いし]",
  "歯医者[はいしゃ]",
  "薬局[やっきょく]",
  "医療[いりょう]"
],1,[
  "医師[いし] bermakna “dokter”, bukan “dokter gigi” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 歯医者[はいしゃ] untuk menyampaikan “dokter gigi” dalam konteks contoh: Saya bertanya kepada dokter gigi.",
  "薬局[やっきょく] bermakna “apotek”, bukan “dokter gigi” yang diminta. Perhatikan konteks kalimat.",
  "医療[いりょう] bermakna “layanan medis”, bukan “dokter gigi” yang diminta. Perhatikan konteks kalimat."
])),
  w("V745","apotek","Dalam tema kesehatan dan tubuh, kata ini menunjuk apotek. Gunakan partikel に atau へ untuk tujuan, dan で untuk tempat aktivitas.","薬局[やっきょく]はどこですか。","Di mana apotek?",q("Apa makna kata atau ungkapan berikut?","薬局[やっきょく]",[
  "dokter gigi",
  "apotek",
  "pemeriksaan medis",
  "dokter"
],1,[
  "“dokter gigi” adalah makna 歯医者[はいしゃ], bukan 薬局[やっきょく].",
  "Tepat. 薬局[やっきょく] pada konteks ini berarti “apotek”.",
  "“pemeriksaan medis” adalah makna 診察[しんさつ], bukan 薬局[やっきょく].",
  "“dokter” adalah makna 医師[いし], bukan 薬局[やっきょく]."
]),q("Pilih kata yang tepat untuk makna “apotek” dalam kalimat berikut.","（　）はどこですか。",[
  "歯医者[はいしゃ]",
  "診察[しんさつ]",
  "薬局[やっきょく]",
  "医師[いし]"
],2,[
  "歯医者[はいしゃ] bermakna “dokter gigi”, bukan “apotek” yang diminta. Perhatikan konteks kalimat.",
  "診察[しんさつ] bermakna “pemeriksaan medis”, bukan “apotek” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 薬局[やっきょく] untuk menyampaikan “apotek” dalam konteks contoh: Di mana apotek?",
  "医師[いし] bermakna “dokter”, bukan “apotek” yang diminta. Perhatikan konteks kalimat."
])),
  w("V746","pemeriksaan medis","Kata “pemeriksaan medis” digunakan dalam tema kesehatan dan tubuh. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","病院[びょういん]で診察[しんさつ]を受[う]けます。","Saya menjalani pemeriksaan di rumah sakit.",q("Apa makna kata atau ungkapan berikut?","診察[しんさつ]",[
  "layanan medis",
  "kelelahan",
  "pemeriksaan medis",
  "produk obat"
],2,[
  "“layanan medis” adalah makna 医療[いりょう], bukan 診察[しんさつ].",
  "“kelelahan” adalah makna 疲[つか]れ, bukan 診察[しんさつ].",
  "Tepat. 診察[しんさつ] pada konteks ini berarti “pemeriksaan medis”.",
  "“produk obat” adalah makna 医薬品[いやくひん], bukan 診察[しんさつ]."
]),q("Pilih kata yang tepat untuk makna “pemeriksaan medis” dalam kalimat berikut.","病院[びょういん]で（　）を受[う]けます。",[
  "医療[いりょう]",
  "疲[つか]れ",
  "医薬品[いやくひん]",
  "診察[しんさつ]"
],3,[
  "医療[いりょう] bermakna “layanan medis”, bukan “pemeriksaan medis” yang diminta. Perhatikan konteks kalimat.",
  "疲[つか]れ bermakna “kelelahan”, bukan “pemeriksaan medis” yang diminta. Perhatikan konteks kalimat.",
  "医薬品[いやくひん] bermakna “produk obat”, bukan “pemeriksaan medis” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 診察[しんさつ] untuk menyampaikan “pemeriksaan medis” dalam konteks contoh: Saya menjalani pemeriksaan di rumah sakit."
])),
  w("V747","berat; merepotkan","Untuk menerangkan kata benda secara langsung, gunakan 大変[たいへん]な + N bila termasuk な-adjektiva. Sebagai predikat sopan, gunakan 大変[たいへん]です.","今日[きょう]は大変[たいへん]でした。","Hari ini berat sekali.",q("Apa makna kata atau ungkapan berikut?","大変[たいへん]",[
  "khawatir",
  "pemeriksaan medis",
  "apotek",
  "berat; merepotkan"
],3,[
  "“khawatir” adalah makna 心配[しんぱい], bukan 大変[たいへん].",
  "“pemeriksaan medis” adalah makna 診察[しんさつ], bukan 大変[たいへん].",
  "“apotek” adalah makna 薬局[やっきょく], bukan 大変[たいへん].",
  "Tepat. 大変[たいへん] pada konteks ini berarti “berat; merepotkan”."
]),q("Pilih kata yang tepat untuk makna “berat; merepotkan” dalam kalimat berikut.","今日[きょう]は（　）でした。",[
  "大変[たいへん]",
  "心配[しんぱい]",
  "診察[しんさつ]",
  "薬局[やっきょく]"
],0,[
  "Tepat. Gunakan 大変[たいへん] untuk menyampaikan “berat; merepotkan” dalam konteks contoh: Hari ini berat sekali.",
  "心配[しんぱい] bermakna “khawatir”, bukan “berat; merepotkan” yang diminta. Perhatikan konteks kalimat.",
  "診察[しんさつ] bermakna “pemeriksaan medis”, bukan “berat; merepotkan” yang diminta. Perhatikan konteks kalimat.",
  "薬局[やっきょく] bermakna “apotek”, bukan “berat; merepotkan” yang diminta. Perhatikan konteks kalimat."
])),
  w("V748","khawatir","Untuk menerangkan kata benda secara langsung, gunakan 心配[しんぱい]な + N bila termasuk な-adjektiva. Sebagai predikat sopan, gunakan 心配[しんぱい]です.","母[はは]が心配[しんぱい]です。","Saya mengkhawatirkan ibu.",q("Apa makna kata atau ungkapan berikut?","心配[しんぱい]",[
  "khawatir",
  "berat; merepotkan",
  "mengantuk",
  "pemeriksaan medis"
],0,[
  "Tepat. 心配[しんぱい] pada konteks ini berarti “khawatir”.",
  "“berat; merepotkan” adalah makna 大変[たいへん], bukan 心配[しんぱい].",
  "“mengantuk” adalah makna 眠[ねむ]い, bukan 心配[しんぱい].",
  "“pemeriksaan medis” adalah makna 診察[しんさつ], bukan 心配[しんぱい]."
]),q("Pilih kata yang tepat untuk makna “khawatir” dalam kalimat berikut.","母[はは]が（　）です。",[
  "大変[たいへん]",
  "心配[しんぱい]",
  "眠[ねむ]い",
  "診察[しんさつ]"
],1,[
  "大変[たいへん] bermakna “berat; merepotkan”, bukan “khawatir” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 心配[しんぱい] untuk menyampaikan “khawatir” dalam konteks contoh: Saya mengkhawatirkan ibu.",
  "眠[ねむ]い bermakna “mengantuk”, bukan “khawatir” yang diminta. Perhatikan konteks kalimat.",
  "診察[しんさつ] bermakna “pemeriksaan medis”, bukan “khawatir” yang diminta. Perhatikan konteks kalimat."
])),
  w("V749","mengantuk","眠[ねむ]い menerangkan sifat atau keadaan. Dalam predikat sopan Nは眠[ねむ]いです, kata sifat い tidak kehilangan akhiran い.","今日[きょう]は眠[ねむ]いです。","Hari ini saya mengantuk.",q("Apa makna kata atau ungkapan berikut?","眠[ねむ]い",[
  "sakit; nyeri",
  "mengantuk",
  "khawatir",
  "kelelahan"
],1,[
  "“sakit; nyeri” adalah makna 痛[いた]い, bukan 眠[ねむ]い.",
  "Tepat. 眠[ねむ]い pada konteks ini berarti “mengantuk”.",
  "“khawatir” adalah makna 心配[しんぱい], bukan 眠[ねむ]い.",
  "“kelelahan” adalah makna 疲[つか]れ, bukan 眠[ねむ]い."
]),q("Pilih kata yang tepat untuk makna “mengantuk” dalam kalimat berikut.","今日[きょう]は（　）です。",[
  "痛[いた]い",
  "心配[しんぱい]",
  "眠[ねむ]い",
  "疲[つか]れ"
],2,[
  "痛[いた]い bermakna “sakit; nyeri”, bukan “mengantuk” yang diminta. Perhatikan konteks kalimat.",
  "心配[しんぱい] bermakna “khawatir”, bukan “mengantuk” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 眠[ねむ]い untuk menyampaikan “mengantuk” dalam konteks contoh: Hari ini saya mengantuk.",
  "疲[つか]れ bermakna “kelelahan”, bukan “mengantuk” yang diminta. Perhatikan konteks kalimat."
])),
  w("V750","kelelahan","Kata “kelelahan” digunakan dalam tema kesehatan dan tubuh. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","疲[つか]れがたまっています。","Saya sedang mengalami kelelahan.",q("Apa makna kata atau ungkapan berikut?","疲[つか]れ",[
  "pemeriksaan medis",
  "obat minum",
  "kelelahan",
  "istirahat"
],2,[
  "“pemeriksaan medis” adalah makna 診察[しんさつ], bukan 疲[つか]れ.",
  "“obat minum” adalah makna 飲[の]み薬[ぐすり], bukan 疲[つか]れ.",
  "Tepat. 疲[つか]れ pada konteks ini berarti “kelelahan”.",
  "“istirahat” adalah makna 休憩[きゅうけい], bukan 疲[つか]れ."
]),q("Pilih kata yang tepat untuk makna “kelelahan” dalam kalimat berikut.","（　）がたまっています。",[
  "診察[しんさつ]",
  "飲[の]み薬[ぐすり]",
  "休憩[きゅうけい]",
  "疲[つか]れ"
],3,[
  "診察[しんさつ] bermakna “pemeriksaan medis”, bukan “kelelahan” yang diminta. Perhatikan konteks kalimat.",
  "飲[の]み薬[ぐすり] bermakna “obat minum”, bukan “kelelahan” yang diminta. Perhatikan konteks kalimat.",
  "休憩[きゅうけい] bermakna “istirahat”, bukan “kelelahan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 疲[つか]れ untuk menyampaikan “kelelahan” dalam konteks contoh: Saya sedang mengalami kelelahan."
])),
  w("V751","terasa sakit","痛[いた]む adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","お腹[なか]が痛[いた]みます。","Perut saya terasa sakit.",q("Apa makna kata atau ungkapan berikut?","痛[いた]む",[
  "bersin",
  "sembuh",
  "berhati-hati",
  "terasa sakit"
],3,[
  "“bersin” adalah makna くしゃみ, bukan 痛[いた]む.",
  "“sembuh” adalah makna 治[なお]る, bukan 痛[いた]む.",
  "“berhati-hati” adalah makna 気[き]をつける, bukan 痛[いた]む.",
  "Tepat. 痛[いた]む pada konteks ini berarti “terasa sakit”."
]),q("Pilih kata yang tepat untuk makna “terasa sakit” dalam kalimat berikut.","お腹[なか]が（　）。",[
  "痛[いた]みます",
  "くしゃみ",
  "治[なお]ります",
  "気[き]をつけます"
],0,[
  "Tepat. Gunakan 痛[いた]みます untuk menyampaikan “terasa sakit” dalam konteks contoh: Perut saya terasa sakit.",
  "くしゃみ bermakna “bersin”, bukan “terasa sakit” yang diminta. Perhatikan konteks kalimat.",
  "治[なお]ります bermakna “sembuh”, bukan “terasa sakit” yang diminta. Perhatikan konteks kalimat.",
  "気[き]をつけます bermakna “berhati-hati”, bukan “terasa sakit” yang diminta. Perhatikan konteks kalimat."
])),
  w("V752","bersin","くしゃみ adalah kata benda yang berarti bersin. Gunakan くしゃみが出[で]ます atau くしゃみをします untuk menyatakan bahwa seseorang bersin; くしゃみ sendiri bukan bentuk kamus kata kerja.","くしゃみが出[で]ます。","Saya bersin.",
q("Apa makna kata atau ungkapan berikut?","くしゃみ",["bersin","terasa sakit","sembuh","berhati-hati"],0,["Tepat. くしゃみ pada konteks ini berarti “bersin”.","“terasa sakit” adalah makna 痛[いた]む, bukan くしゃみ.","“sembuh” adalah makna 治[なお]る, bukan くしゃみ.","“berhati-hati” adalah makna 気[き]をつける, bukan くしゃみ."]),
q("Pilih kata yang tepat untuk makna “bersin” dalam kalimat berikut.","（　）が出[で]ます。",["痛[いた]みます","くしゃみ","治[なお]ります","気[き]をつけます"],1,["痛[いた]みます bermakna “terasa sakit”, bukan “bersin” yang diminta. Perhatikan konteks kalimat.","Tepat. Gunakan くしゃみ untuk menyampaikan “bersin” dalam konteks contoh: Saya bersin.","治[なお]ります bermakna “sembuh”, bukan “bersin” yang diminta. Perhatikan konteks kalimat.","気[き]をつけます bermakna “berhati-hati”, bukan “bersin” yang diminta. Perhatikan konteks kalimat."])),
  w("V753","sembuh","治[なお]る adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","風邪[かぜ]が治[なお]ります。","Pilek saya sembuh.",q("Apa makna kata atau ungkapan berikut?","治[なお]る",[
  "bersin",
  "sembuh",
  "terasa sakit",
  "berhati-hati"
],1,[
  "“bersin” adalah makna くしゃみ, bukan 治[なお]る.",
  "Tepat. 治[なお]る pada konteks ini berarti “sembuh”.",
  "“terasa sakit” adalah makna 痛[いた]む, bukan 治[なお]る.",
  "“berhati-hati” adalah makna 気[き]をつける, bukan 治[なお]る."
]),q("Pilih kata yang tepat untuk makna “sembuh” dalam kalimat berikut.","風邪[かぜ]が（　）。",[
  "くしゃみ",
  "痛[いた]みます",
  "治[なお]ります",
  "気[き]をつけます"
],2,[
  "くしゃみ bermakna “bersin”, bukan “sembuh” yang diminta. Perhatikan konteks kalimat.",
  "痛[いた]みます bermakna “terasa sakit”, bukan “sembuh” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 治[なお]ります untuk menyampaikan “sembuh” dalam konteks contoh: Pilek saya sembuh.",
  "気[き]をつけます bermakna “berhati-hati”, bukan “sembuh” yang diminta. Perhatikan konteks kalimat."
])),
  w("V754","obat minum","Kata “obat minum” digunakan dalam tema kesehatan dan tubuh. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","飲[の]み薬[ぐすり]を飲[の]みます。","Saya minum obat oral.",q("Apa makna kata atau ungkapan berikut?","飲[の]み薬[ぐすり]",[
  "istirahat",
  "kelelahan",
  "obat minum",
  "pemeriksaan medis"
],2,[
  "“istirahat” adalah makna 休憩[きゅうけい], bukan 飲[の]み薬[ぐすり].",
  "“kelelahan” adalah makna 疲[つか]れ, bukan 飲[の]み薬[ぐすり].",
  "Tepat. 飲[の]み薬[ぐすり] pada konteks ini berarti “obat minum”.",
  "“pemeriksaan medis” adalah makna 診察[しんさつ], bukan 飲[の]み薬[ぐすり]."
]),q("Pilih kata yang tepat untuk makna “obat minum” dalam kalimat berikut.","（　）を飲[の]みます。",[
  "休憩[きゅうけい]",
  "疲[つか]れ",
  "診察[しんさつ]",
  "飲[の]み薬[ぐすり]"
],3,[
  "休憩[きゅうけい] bermakna “istirahat”, bukan “obat minum” yang diminta. Perhatikan konteks kalimat.",
  "疲[つか]れ bermakna “kelelahan”, bukan “obat minum” yang diminta. Perhatikan konteks kalimat.",
  "診察[しんさつ] bermakna “pemeriksaan medis”, bukan “obat minum” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 飲[の]み薬[ぐすり] untuk menyampaikan “obat minum” dalam konteks contoh: Saya minum obat oral."
])),
  w("V755","istirahat","Kata “istirahat” digunakan dalam tema kesehatan dan tubuh. Perhatikan fungsi kata dan partikel dalam contoh; jangan menerjemahkan susunan bahasa Jepang secara kata per kata.","少[すこ]し休憩[きゅうけい]しましょう。","Mari istirahat sebentar.",q("Apa makna kata atau ungkapan berikut?","休憩[きゅうけい]",[
  "obat minum",
  "kelelahan",
  "pemeriksaan medis",
  "istirahat"
],3,[
  "“obat minum” adalah makna 飲[の]み薬[ぐすり], bukan 休憩[きゅうけい].",
  "“kelelahan” adalah makna 疲[つか]れ, bukan 休憩[きゅうけい].",
  "“pemeriksaan medis” adalah makna 診察[しんさつ], bukan 休憩[きゅうけい].",
  "Tepat. 休憩[きゅうけい] pada konteks ini berarti “istirahat”."
]),q("Pilih kata yang tepat untuk makna “istirahat” dalam kalimat berikut.","少[すこ]し（　）しましょう。",[
  "休憩[きゅうけい]",
  "飲[の]み薬[ぐすり]",
  "疲[つか]れ",
  "診察[しんさつ]"
],0,[
  "Tepat. Gunakan 休憩[きゅうけい] untuk menyampaikan “istirahat” dalam konteks contoh: Mari istirahat sebentar.",
  "飲[の]み薬[ぐすり] bermakna “obat minum”, bukan “istirahat” yang diminta. Perhatikan konteks kalimat.",
  "疲[つか]れ bermakna “kelelahan”, bukan “istirahat” yang diminta. Perhatikan konteks kalimat.",
  "診察[しんさつ] bermakna “pemeriksaan medis”, bukan “istirahat” yang diminta. Perhatikan konteks kalimat."
])),
  w("V756","perlahan; santai","Dalam konteks kesehatan dan tubuh, ゆっくり memberi keterangan “perlahan; santai”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","ゆっくり休[やす]んでください。","Silakan istirahat dengan tenang.",q("Apa makna kata atau ungkapan berikut?","ゆっくり",[
  "perlahan; santai",
  "lebih awal; cepat",
  "istirahat",
  "obat minum"
],0,[
  "Tepat. ゆっくり pada konteks ini berarti “perlahan; santai”.",
  "“lebih awal; cepat” adalah makna 早[はや]く, bukan ゆっくり.",
  "“istirahat” adalah makna 休憩[きゅうけい], bukan ゆっくり.",
  "“obat minum” adalah makna 飲[の]み薬[ぐすり], bukan ゆっくり."
]),q("Pilih kata yang tepat untuk makna “perlahan; santai” dalam kalimat berikut.","（　）休[やす]んでください。",[
  "早[はや]く",
  "ゆっくり",
  "休憩[きゅうけい]",
  "飲[の]み薬[ぐすり]"
],1,[
  "早[はや]く bermakna “lebih awal; cepat”, bukan “perlahan; santai” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan ゆっくり untuk menyampaikan “perlahan; santai” dalam konteks contoh: Silakan istirahat dengan tenang.",
  "休憩[きゅうけい] bermakna “istirahat”, bukan “perlahan; santai” yang diminta. Perhatikan konteks kalimat.",
  "飲[の]み薬[ぐすり] bermakna “obat minum”, bukan “perlahan; santai” yang diminta. Perhatikan konteks kalimat."
])),
  w("V757","lebih awal; cepat","Dalam konteks kesehatan dan tubuh, 早[はや]く memberi keterangan “lebih awal; cepat”. Tempatkan sesuai unsur yang diterangkan; perhatikan pola contoh.","明日[あした]は早[はや]く来[き]てください。","Besok datanglah lebih awal.",q("Apa makna kata atau ungkapan berikut?","早[はや]く",[
  "perlahan; santai",
  "lebih awal; cepat",
  "berhati-hati",
  "istirahat"
],1,[
  "“perlahan; santai” adalah makna ゆっくり, bukan 早[はや]く.",
  "Tepat. 早[はや]く pada konteks ini berarti “lebih awal; cepat”.",
  "“berhati-hati” adalah makna 気[き]をつける, bukan 早[はや]く.",
  "“istirahat” adalah makna 休憩[きゅうけい], bukan 早[はや]く."
]),q("Pilih kata yang tepat untuk makna “lebih awal; cepat” dalam kalimat berikut.","明日[あした]は（　）来[き]てください。",[
  "ゆっくり",
  "気[き]をつける",
  "早[はや]く",
  "休憩[きゅうけい]"
],2,[
  "ゆっくり bermakna “perlahan; santai”, bukan “lebih awal; cepat” yang diminta. Perhatikan konteks kalimat.",
  "気[き]をつける bermakna “berhati-hati”, bukan “lebih awal; cepat” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 早[はや]く untuk menyampaikan “lebih awal; cepat” dalam konteks contoh: Besok datanglah lebih awal.",
  "休憩[きゅうけい] bermakna “istirahat”, bukan “lebih awal; cepat” yang diminta. Perhatikan konteks kalimat."
])),
  w("V758","berhati-hati","気[き]をつける adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","交通[こうつう]に気[き]をつけます。","Saya berhati-hati di jalan.",q("Apa makna kata atau ungkapan berikut?","気[き]をつける",[
  "menolong",
  "kesulitan",
  "berhati-hati",
  "sembuh"
],2,[
  "“menolong” adalah makna 助[たす]ける, bukan 気[き]をつける.",
  "“kesulitan” adalah makna 困[こま]る, bukan 気[き]をつける.",
  "Tepat. 気[き]をつける pada konteks ini berarti “berhati-hati”.",
  "“sembuh” adalah makna 治[なお]る, bukan 気[き]をつける."
]),q("Pilih kata yang tepat untuk makna “berhati-hati” dalam kalimat berikut.","交通[こうつう]に（　）。",[
  "助[たす]けます",
  "困[こま]ります",
  "治[なお]ります",
  "気[き]をつけます"
],3,[
  "助[たす]けます bermakna “menolong”, bukan “berhati-hati” yang diminta. Perhatikan konteks kalimat.",
  "困[こま]ります bermakna “kesulitan”, bukan “berhati-hati” yang diminta. Perhatikan konteks kalimat.",
  "治[なお]ります bermakna “sembuh”, bukan “berhati-hati” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 気[き]をつけます untuk menyampaikan “berhati-hati” dalam konteks contoh: Saya berhati-hati di jalan."
])),
  w("V759","menolong","助[たす]ける adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","困[こま]っている人[ひと]を助[たす]けます。","Saya menolong orang yang sedang kesulitan.",q("Apa makna kata atau ungkapan berikut?","助[たす]ける",[
  "berhati-hati",
  "kesulitan",
  "sembuh",
  "menolong"
],3,[
  "“berhati-hati” adalah makna 気[き]をつける, bukan 助[たす]ける.",
  "“kesulitan” adalah makna 困[こま]る, bukan 助[たす]ける.",
  "“sembuh” adalah makna 治[なお]る, bukan 助[たす]ける.",
  "Tepat. 助[たす]ける pada konteks ini berarti “menolong”."
]),q("Pilih kata yang tepat untuk makna “menolong” dalam kalimat berikut.","困[こま]っている人[ひと]を（　）。",[
  "助[たす]けます",
  "気[き]をつけます",
  "困[こま]ります",
  "治[なお]ります"
],0,[
  "Tepat. Gunakan 助[たす]けます untuk menyampaikan “menolong” dalam konteks contoh: Saya menolong orang yang sedang kesulitan.",
  "気[き]をつけます bermakna “berhati-hati”, bukan “menolong” yang diminta. Perhatikan konteks kalimat.",
  "困[こま]ります bermakna “kesulitan”, bukan “menolong” yang diminta. Perhatikan konteks kalimat.",
  "治[なお]ります bermakna “sembuh”, bukan “menolong” yang diminta. Perhatikan konteks kalimat."
])),
  w("V760","kesulitan","困[こま]る adalah bentuk kamus kata kerja. Dalam contoh digunakan bentuk sopan; perhatikan pasangan partikel serta objek atau tujuan yang mengikutinya.","道[みち]が分[わ]からなくて困[こま]っています。","Saya kesulitan karena tidak tahu jalan.",q("Apa makna kata atau ungkapan berikut?","困[こま]る",[
  "kesulitan",
  "menolong",
  "berhati-hati",
  "sembuh"
],0,[
  "Tepat. 困[こま]る pada konteks ini berarti “kesulitan”.",
  "“menolong” adalah makna 助[たす]ける, bukan 困[こま]る.",
  "“berhati-hati” adalah makna 気[き]をつける, bukan 困[こま]る.",
  "“sembuh” adalah makna 治[なお]る, bukan 困[こま]る."
]),q("Pilih kata yang tepat untuk makna “kesulitan” dalam kalimat berikut.","道[みち]が分[わ]からなくて（　）。",[
  "助[たす]けます",
  "困[こま]ります",
  "気[き]をつけます",
  "治[なお]ります"
],1,[
  "助[たす]けます bermakna “menolong”, bukan “kesulitan” yang diminta. Perhatikan konteks kalimat.",
  "Tepat. Gunakan 困[こま]ります untuk menyampaikan “kesulitan” dalam konteks contoh: Saya kesulitan karena tidak tahu jalan.",
  "気[き]をつけます bermakna “berhati-hati”, bukan “kesulitan” yang diminta. Perhatikan konteks kalimat.",
  "治[なお]ります bermakna “sembuh”, bukan “kesulitan” yang diminta. Perhatikan konteks kalimat."
])),
],kanji:[
  k("K091","biru","Kanji 青 bermakna dasar “biru”. Bacaan on yang dicatat dalam inventaris: セイ; kun: あお. Dalam 青い digunakan bacaan あおい; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[{"word":"青い","reading":"あおい","ja":"この空[そら]は青[あお]いです。","translation":"Langit ini biru."},{"word":"青","reading":"あお","ja":"私[わたし]は青[あお]が好[す]きです。","translation":"Saya suka warna biru."}],
q("Apa makna dasar kanji ini?","青",["panjang","baru","lama; tua","biru"],3,["“panjang” lebih sesuai untuk kanji 長, bukan 青.","“baru” lebih sesuai untuk kanji 新, bukan 青.","“lama; tua” lebih sesuai untuk kanji 古, bukan 青.","Tepat, makna dasar 青 adalah “biru”. Makna kata utuh tetap mengikuti konteks."]),
q("Pilih bacaan kata berikut.","青い",["あおい","ながい","あたらしい","ふるい"],0,["Tepat. Kata 青い dibaca あおい. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.","Bacaan ながい dipakai untuk 長い pada materi unit ini, bukan untuk 青い.","Bacaan あたらしい dipakai untuk 新しい pada materi unit ini, bukan untuk 青い.","Bacaan ふるい dipakai untuk 古い pada materi unit ini, bukan untuk 青い."])),
  k("K092","panjang","Kanji 長 bermakna dasar “panjang”. Bacaan on yang dicatat dalam inventaris: チョウ; kun: ながい. Dalam 長い digunakan bacaan ながい; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[{"word":"長い","reading":"ながい","ja":"この道[みち]は長[なが]いです。","translation":"Jalan ini panjang."},{"word":"長い","reading":"ながい","ja":"兄[あに]の足[あし]は長[なが]いです。","translation":"Kaki kakak laki-laki saya panjang."}],
q("Apa makna dasar kanji ini?","長",["panjang","biru","baru","lama; tua"],0,["Tepat, makna dasar 長 adalah “panjang”. Makna kata utuh tetap mengikuti konteks.","“biru” lebih sesuai untuk kanji 青, bukan 長.","“baru” lebih sesuai untuk kanji 新, bukan 長.","“lama; tua” lebih sesuai untuk kanji 古, bukan 長."]),
q("Pilih bacaan kata berikut.","長い",["あおい","ながい","あたらしい","ふるい"],1,["Bacaan あおい dipakai untuk 青い pada materi unit ini, bukan untuk 長い.","Tepat. Kata 長い dibaca ながい. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.","Bacaan あたらしい dipakai untuk 新しい pada materi unit ini, bukan untuk 長い.","Bacaan ふるい dipakai untuk 古い pada materi unit ini, bukan untuk 長い."])),
  k("K093","baru","Kanji 新 bermakna dasar “baru”. Bacaan on yang dicatat dalam inventaris: シン; kun: あたらしい. Dalam 新しい digunakan bacaan あたらしい; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[{"word":"新しい","reading":"あたらしい","ja":"このスマートフォンは新[あたら]しいです。","translation":"Ponsel ini baru."},{"word":"新しい","reading":"あたらしい","ja":"新[あたら]しい本[ほん]を買[か]いました。","translation":"Saya membeli buku baru."}],
q("Apa makna dasar kanji ini?","新",["biru","baru","panjang","lama; tua"],1,["“biru” lebih sesuai untuk kanji 青, bukan 新.","Tepat, makna dasar 新 adalah “baru”. Makna kata utuh tetap mengikuti konteks.","“panjang” lebih sesuai untuk kanji 長, bukan 新.","“lama; tua” lebih sesuai untuk kanji 古, bukan 新."]),
q("Pilih bacaan kata berikut.","新しい",["あおい","ながい","あたらしい","ふるい"],2,["Bacaan あおい dipakai untuk 青い pada materi unit ini, bukan untuk 新しい.","Bacaan ながい dipakai untuk 長い pada materi unit ini, bukan untuk 新しい.","Tepat. Kata 新しい dibaca あたらしい. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.","Bacaan ふるい dipakai untuk 古い pada materi unit ini, bukan untuk 新しい."])),
  k("K094","lama; tua","Kanji 古 bermakna dasar “lama; tua”. Bacaan on yang dicatat dalam inventaris: コ; kun: ふるい. Dalam 古い digunakan bacaan ふるい; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[{"word":"古い","reading":"ふるい","ja":"その時計[とけい]は古[ふる]いです。","translation":"Jam itu lama."},{"word":"古い","reading":"ふるい","ja":"この建物[たてもの]は古[ふる]いです。","translation":"Bangunan ini tua."}],
q("Apa makna dasar kanji ini?","古",["biru","panjang","lama; tua","baru"],2,["“biru” lebih sesuai untuk kanji 青, bukan 古.","“panjang” lebih sesuai untuk kanji 長, bukan 古.","Tepat, makna dasar 古 adalah “lama; tua”. Makna kata utuh tetap mengikuti konteks.","“baru” lebih sesuai untuk kanji 新, bukan 古."]),
q("Pilih bacaan kata berikut.","古い",["あおい","ながい","あたらしい","ふるい"],3,["Bacaan あおい dipakai untuk 青い pada materi unit ini, bukan untuk 古い.","Bacaan ながい dipakai untuk 長い pada materi unit ini, bukan untuk 古い.","Bacaan あたらしい dipakai untuk 新しい pada materi unit ini, bukan untuk 古い.","Tepat. Kata 古い dibaca ふるい. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu."])),
  k("K095","banyak","Kanji 多 bermakna dasar “banyak”. Bacaan on yang dicatat dalam inventaris: タ; kun: おおい. Dalam 多い digunakan bacaan おおい; pelajari bacaan kata utuh, bukan membaca kanji secara terpisah.",[{"word":"多い","reading":"おおい","ja":"この町[まち]には人[ひと]が多[おお]いです。","translation":"Di kota ini banyak orang."},{"word":"多い","reading":"おおい","ja":"今日[きょう]は宿題[しゅくだい]が多[おお]いです。","translation":"Hari ini banyak pekerjaan rumah dari sekolah."}],
q("Apa makna dasar kanji ini?","多",["biru","panjang","baru","banyak"],3,["“biru” lebih sesuai untuk kanji 青, bukan 多.","“panjang” lebih sesuai untuk kanji 長, bukan 多.","“baru” lebih sesuai untuk kanji 新, bukan 多.","Tepat, makna dasar 多 adalah “banyak”. Makna kata utuh tetap mengikuti konteks."]),
q("Pilih bacaan kata berikut.","多い",["おおい","あおい","ながい","あたらしい"],0,["Tepat. Kata 多い dibaca おおい. Bacaan kanji perlu dilihat sebagai bagian kata, bukan diterka satu per satu.","Bacaan あおい dipakai untuk 青い pada materi unit ini, bukan untuk 多い.","Bacaan ながい dipakai untuk 長い pada materi unit ini, bukan untuk 多い.","Bacaan あたらしい dipakai untuk 新しい pada materi unit ini, bukan untuk 多い."])),
]};
