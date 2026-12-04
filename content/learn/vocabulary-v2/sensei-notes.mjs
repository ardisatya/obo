// Curated Sensei pedagogical database (bilingual ID & EN):
// - Transitive / Intransitive pairs (自動詞 ↔ 他動詞)
// - Tricky na-adjectives & Godan -iru/-eru traps
// - Nuance comparisons & Indonesian/English learner pitfalls
// - Tokyo pitch accents for key N5/N4 vocabulary & homonyms
// - Real idiomatic collocations & particle notes

export const PITCH_MAP = {
  // U02
  'これ': { pattern: 'これ', downstep: 0, label: 'Heiban [0]' },
  'それ': { pattern: 'それ', downstep: 0, label: 'Heiban [0]' },
  'あれ': { pattern: 'あれ', downstep: 0, label: 'Heiban [0]' },
  'ここ': { pattern: 'ここ', downstep: 0, label: 'Heiban [0]' },
  'そこ': { pattern: 'そこ', downstep: 0, label: 'Heiban [0]' },
  'あそこ': { pattern: 'あそこ', downstep: 0, label: 'Heiban [0]' },
  'どこ': { pattern: 'ど↓こ', downstep: 1, label: 'Atamadaka [1]' },
  'どれ': { pattern: 'ど↓れ', downstep: 1, label: 'Atamadaka [1]' },
  '本': { pattern: 'ほ↓ん', downstep: 1, label: 'Atamadaka [1]' },
  '辞書': { pattern: 'じ↓しょ', downstep: 1, label: 'Atamadaka [1]' },
  '教科書': { pattern: 'きょうか↓しょ', downstep: 3, label: 'Nakadaka [3]' },
  '鉛筆': { pattern: 'えんぴつ', downstep: 0, label: 'Heiban [0]' },
  '紙': { pattern: 'かみ↓', downstep: 2, label: 'Odaka [2]' },
  '机': { pattern: 'つくえ', downstep: 0, label: 'Heiban [0]' },
  '椅子': { pattern: 'いす', downstep: 0, label: 'Heiban [0]' },
  '鞄': { pattern: 'かばん', downstep: 0, label: 'Heiban [0]' },
  '時計': { pattern: 'とけい', downstep: 0, label: 'Heiban [0]' },
  '傘': { pattern: 'か↓さ', downstep: 1, label: 'Atamadaka [1]' },
  '鍵': { pattern: 'かぎ↓', downstep: 2, label: 'Odaka [2]' },
  '写真': { pattern: 'しゃしん', downstep: 0, label: 'Heiban [0]' },
  '地図': { pattern: 'ち↓ず', downstep: 1, label: 'Atamadaka [1]' },
  '教室': { pattern: 'きょうしつ', downstep: 0, label: 'Heiban [0]' },
  '窓': { pattern: 'ま↓ど', downstep: 1, label: 'Atamadaka [1]' },
  '入口': { pattern: 'いりぐち', downstep: 0, label: 'Heiban [0]' },
  '出口': { pattern: 'で↓ぐち', downstep: 1, label: 'Atamadaka [1]' },
  // U03
  '今日': { pattern: 'きょ↓う', downstep: 1, label: 'Atamadaka [1]' },
  '昨日': { pattern: 'きの↓う', downstep: 2, label: 'Odaka [2]' },
  '明日': { pattern: 'あした↓', downstep: 3, label: 'Odaka [3]' },
  '今': { pattern: 'い↓ま', downstep: 1, label: 'Atamadaka [1]' },
  '朝': { pattern: 'あ↓さ', downstep: 1, label: 'Atamadaka [1]' },
  '昼': { pattern: 'ひる↓', downstep: 2, label: 'Odaka [2]' },
  '夜': { pattern: 'よ↓る', downstep: 1, label: 'Atamadaka [1]' },
  '毎日': { pattern: 'ま↓いにち', downstep: 1, label: 'Atamadaka [1]' },
  'いつ': { pattern: 'い↓つ', downstep: 1, label: 'Atamadaka [1]' },
  // U04
  '起きる': { pattern: 'おき↓る', downstep: 2, label: 'Nakadaka [2]' },
  '寝る': { pattern: 'ねる', downstep: 0, label: 'Heiban [0]' },
  '食べる': { pattern: 'たべ↓る', downstep: 2, label: 'Nakadaka [2]' },
  '飲む': { pattern: 'の↓む', downstep: 1, label: 'Atamadaka [1]' },
  '見る': { pattern: 'み↓る', downstep: 1, label: 'Atamadaka [1]' },
  '聞く': { pattern: 'きく', downstep: 0, label: 'Heiban [0]' },
  '読む': { pattern: 'よ↓む', downstep: 1, label: 'Atamadaka [1]' },
  '書く': { pattern: 'か↓く', downstep: 1, label: 'Atamadaka [1]' },
  '話す': { pattern: 'はな↓す', downstep: 2, label: 'Nakadaka [2]' },
  '行く': { pattern: 'いく', downstep: 0, label: 'Heiban [0]' },
  '来る': { pattern: 'く↓る', downstep: 1, label: 'Atamadaka [1]' },
  '帰る': { pattern: 'か↓える', downstep: 1, label: 'Atamadaka [1]' },
  'する': { pattern: 'する', downstep: 0, label: 'Heiban [0]' },
  '着る': { pattern: 'きる', downstep: 0, label: 'Heiban [0]' },
  '歯': { pattern: 'は↓', downstep: 1, label: 'Atamadaka [1]' },
  '家': { pattern: 'いえ↓', downstep: 2, label: 'Odaka [2]' },
  '部屋': { pattern: 'へや↓', downstep: 2, label: 'Odaka [2]' },
  // U05
  '駅': { pattern: 'え↓き', downstep: 1, label: 'Atamadaka [1]' },
  '電車': { pattern: 'でんしゃ', downstep: 0, label: 'Heiban [0]' },
  '地下鉄': { pattern: 'ちかてつ', downstep: 0, label: 'Heiban [0]' },
  '自転車': { pattern: 'じてんしゃ', downstep: 0, label: 'Heiban [0]' },
  '車': { pattern: 'くるま', downstep: 0, label: 'Heiban [0]' },
  '飛行機': { pattern: 'ひこ↓うき', downstep: 2, label: 'Nakadaka [2]' },
  '船': { pattern: 'ふ↓ね', downstep: 1, label: 'Atamadaka [1]' },
  '道': { pattern: 'みち', downstep: 0, label: 'Heiban [0]' },
  '橋': { pattern: 'はし↓', downstep: 2, label: 'Odaka [2] (vs 箸 は↓し)' },
  '右': { pattern: 'みぎ', downstep: 0, label: 'Heiban [0]' },
  '左': { pattern: 'ひだり', downstep: 0, label: 'Heiban [0]' },
  '近い': { pattern: 'ちか↓い', downstep: 2, label: 'Nakadaka [2]' },
  '遠い': { pattern: 'とおい', downstep: 0, label: 'Heiban [0]' },
  '速い': { pattern: 'はや↓い', downstep: 2, label: 'Nakadaka [2]' },
  '遅い': { pattern: 'おそい', downstep: 0, label: 'Heiban [0]' },
  '乗る': { pattern: 'のる', downstep: 0, label: 'Heiban [0]' },
  '降りる': { pattern: 'おり↓る', downstep: 2, label: 'Nakadaka [2]' },
  '歩く': { pattern: 'ある↓く', downstep: 2, label: 'Nakadaka [2]' },
  '走る': { pattern: 'はし↓る', downstep: 2, label: 'Nakadaka [2]' },
  '入る': { pattern: 'は↓いる', downstep: 1, label: 'Atamadaka [1]' },
  '出る': { pattern: 'で↓る', downstep: 1, label: 'Atamadaka [1]' },
  '病院': { pattern: 'びょういん', downstep: 0, label: 'Heiban [0]' },
  '図書館': { pattern: 'としょ↓かん', downstep: 2, label: 'Nakadaka [2]' },
  // U06-U07
  '家族': { pattern: 'か↓ぞく', downstep: 1, label: 'Atamadaka [1]' },
  '父': { pattern: 'ちち↓', downstep: 2, label: 'Odaka [2]' },
  '母': { pattern: 'は↓は', downstep: 1, label: 'Atamadaka [1]' },
  'お父さん': { pattern: 'おと↓うさん', downstep: 2, label: 'Nakadaka [2]' },
  'お母さん': { pattern: 'おか↓あさん', downstep: 2, label: 'Nakadaka [2]' },
  'おじいさん': { pattern: 'おじ↓いさん', downstep: 2, label: 'Nakadaka [2]' },
  'おばあさん': { pattern: 'おば↓あさん', downstep: 2, label: 'Nakadaka [2]' },
  'いる': { pattern: 'いる', downstep: 0, label: 'Heiban [0]' },
  'ある': { pattern: 'あ↓る', downstep: 1, label: 'Atamadaka [1]' },
  '元気': { pattern: 'げ↓んき', downstep: 1, label: 'Atamadaka [1]' },
  '好き': { pattern: 'すき↓', downstep: 2, label: 'Odaka [2]' },
  '嫌い': { pattern: 'きらい', downstep: 0, label: 'Heiban [0]' },
  '上手': { pattern: 'じょうず↓', downstep: 3, label: 'Odaka [3]' },
  '下手': { pattern: 'へた↓', downstep: 2, label: 'Odaka [2]' },
  '便利': { pattern: 'べ↓んり', downstep: 1, label: 'Atamadaka [1]' },
  '不便': { pattern: 'ふ↓べん', downstep: 1, label: 'Atamadaka [1]' },
  '静か': { pattern: 'し↓ずか', downstep: 1, label: 'Atamadaka [1]' },
  '賑やか': { pattern: 'にぎ↓やか', downstep: 2, label: 'Nakadaka [2]' },
  '有名': { pattern: 'ゆうめい', downstep: 0, label: 'Heiban [0]' },
  'きれい': { pattern: 'き↓れい', downstep: 1, label: 'Atamadaka [1]' },
  '易しい': { pattern: 'やさしい', downstep: 0, label: 'Heiban [0]' },
  '優しい': { pattern: 'やさしい', downstep: 0, label: 'Heiban [0]' },
  '良い': { pattern: 'い↓い', downstep: 1, label: 'Atamadaka [1]' },
  // U08-U20 key homonyms & frequent words
  '水': { pattern: 'みず', downstep: 0, label: 'Heiban [0]' },
  'お茶': { pattern: 'おちゃ', downstep: 0, label: 'Heiban [0]' },
  '肉': { pattern: 'にく↓', downstep: 2, label: 'Odaka [2]' },
  '魚': { pattern: 'さかな', downstep: 0, label: 'Heiban [0]' },
  '野菜': { pattern: 'やさい', downstep: 0, label: 'Heiban [0]' },
  '果物': { pattern: 'くだ↓もの', downstep: 2, label: 'Nakadaka [2]' },
  '美味しい': { pattern: 'おいしい', downstep: 0, label: 'Heiban [0]' },
  '買う': { pattern: 'かう', downstep: 0, label: 'Heiban [0]' },
  '売る': { pattern: 'うる', downstep: 0, label: 'Heiban [0]' },
  'お金': { pattern: 'おかね', downstep: 0, label: 'Heiban [0]' },
  '店': { pattern: 'みせ↓', downstep: 2, label: 'Odaka [2]' },
  '靴': { pattern: 'くつ↓', downstep: 2, label: 'Odaka [2]' },
  '服': { pattern: 'ふく↓', downstep: 2, label: 'Odaka [2]' },
  '友達': { pattern: 'ともだち', downstep: 0, label: 'Heiban [0]' },
  '親友': { pattern: 'しんゆう', downstep: 0, label: 'Heiban [0]' },
  '仲間': { pattern: 'なかま↓', downstep: 3, label: 'Odaka [3]' },
  '海': { pattern: 'う↓み', downstep: 1, label: 'Atamadaka [1]' },
  '山': { pattern: 'やま↓', downstep: 2, label: 'Odaka [2]' },
  '川': { pattern: 'かわ↓', downstep: 2, label: 'Odaka [2]' },
  '空': { pattern: 'そ↓ら', downstep: 1, label: 'Atamadaka [1]' },
  '雨': { pattern: 'あ↓め', downstep: 1, label: 'Atamadaka [1] (vs 飴 あめ)' },
  '雪': { pattern: 'ゆき↓', downstep: 2, label: 'Odaka [2]' },
  '風': { pattern: 'かぜ', downstep: 0, label: 'Heiban [0]' },
  '花': { pattern: 'はな↓', downstep: 2, label: 'Odaka [2] (vs 鼻 はな)' },
  '鼻': { pattern: 'はな', downstep: 0, label: 'Heiban [0] (vs 花 はな↓)' },
  '暑い': { pattern: 'あつ↓い', downstep: 2, label: 'Nakadaka [2]' },
  '熱い': { pattern: 'あつ↓い', downstep: 2, label: 'Nakadaka [2]' },
  '寒い': { pattern: 'さむ↓い', downstep: 2, label: 'Nakadaka [2]' },
  '冷たい': { pattern: 'つめたい', downstep: 0, label: 'Heiban [0]' },
  '薬': { pattern: 'くすり', downstep: 0, label: 'Heiban [0]' },
  '風邪': { pattern: 'かぜ', downstep: 0, label: 'Heiban [0]' },
  '熱': { pattern: 'ねつ↓', downstep: 2, label: 'Odaka [2]' },
  '頭': { pattern: 'あたま↓', downstep: 3, label: 'Odaka [3]' },
  '目': { pattern: 'め↓', downstep: 1, label: 'Atamadaka [1]' },
  '手': { pattern: 'て↓', downstep: 1, label: 'Atamadaka [1]' },
  '足': { pattern: 'あし↓', downstep: 2, label: 'Odaka [2]' },
};

// Transitive / Intransitive pair registry (applies across both N5 & N4!)
export const TRANSITIVITY_PAIRS = {
  '始まる': { transitivity: 'intransitive', pairTerm: '始める', pairReading: 'はじめる', pairRole: 'transitive', idNote: '～を始[はじ]める = pelaku memulai acara/kegiatan.', enNote: '～を始[はじ]める = someone starts an activity.' },
  '始める': { transitivity: 'transitive', pairTerm: '始まる', pairReading: 'はじまる', pairRole: 'intransitive', idNote: '～が始[はじ]まる = acara/kelas dimulai sendiri.', enNote: '～が始[はじ]まる = an event begins on its own.' },
  '終わる': { transitivity: 'intransitive', pairTerm: '終える', pairReading: 'おえる', pairRole: 'transitive', idNote: '～を終[お]える = pelaku menuntaskan pekerjaan.', enNote: '～を終[お]える = someone finishes a task.' },
  '終える': { transitivity: 'transitive', pairTerm: '終わる', pairReading: 'おわる', pairRole: 'intransitive', idNote: '～が終[お]わる = acara/pekerjaan berakhir.', enNote: '～が終[お]わる = an event ends.' },
  '出る': { transitivity: 'intransitive', pairTerm: '出す', pairReading: 'だす', pairRole: 'transitive', idNote: '～を出[だ]す = mengeluarkan/mengirimkan sesuatu.', enNote: '～を出[だ]す = to take out / submit something.' },
  '出す': { transitivity: 'transitive', pairTerm: '出る', pairReading: 'でる', pairRole: 'intransitive', idNote: '～が出[で]る / ～を出[で]る = keluar dengan sendirinya.', enNote: '～が出[で]る = to come out / leave.' },
  '入る': { transitivity: 'intransitive', pairTerm: '入れる', pairReading: 'いれる', pairRole: 'transitive', idNote: '～を入[い]れる = memasukkan sesuatu ke dalam.', enNote: '～を入[い]れる = to put something in.' },
  '入れる': { transitivity: 'transitive', pairTerm: '入る', pairReading: 'はいる', pairRole: 'intransitive', idNote: '～に入[はい]る = masuk sendiri ke suatu tempat.', enNote: '～に入[はい]る = to enter.' },
  '止まる': { transitivity: 'intransitive', pairTerm: '止める', pairReading: 'とめる', pairRole: 'transitive', idNote: '～を止[と]める = seseorang menghentikan kendaraan/mesin.', enNote: '～を止[と]める = someone stops something.' },
  '止める': { transitivity: 'transitive', pairTerm: '止まる', pairReading: 'とまる', pairRole: 'intransitive', idNote: '～が止[と]まる = kendaraan/mesin berhenti sendiri.', enNote: '～が止[と]まる = something comes to a stop.' },
  '開く': { transitivity: 'intransitive', pairTerm: '開ける', pairReading: 'あける', pairRole: 'transitive', idNote: '～を開[あ]ける = seseorang membuka pintu/toko.', enNote: '～を開[あ]ける = someone opens something.' },
  '開ける': { transitivity: 'transitive', pairTerm: '開く', pairReading: 'あく', pairRole: 'intransitive', idNote: '～が開[あ]く = pintu/toko terbuka.', enNote: '～が開[あ]く = something opens by itself.' },
  '閉まる': { transitivity: 'intransitive', pairTerm: '閉める', pairReading: 'しめる', pairRole: 'transitive', idNote: '～を閉[し]める = seseorang menutup pintu/jendela.', enNote: '～を閉[し]める = someone closes something.' },
  '閉める': { transitivity: 'transitive', pairTerm: '閉まる', pairReading: 'しまる', pairRole: 'intransitive', idNote: '～が閉[し]まる = pintu/toko tertutup.', enNote: '～が閉[し]まる = something closes on its own.' },
  '付ける': { transitivity: 'transitive', pairTerm: '付く', pairReading: 'つく', pairRole: 'intransitive', idNote: '～が付[つ]く = lampu menyala / sesuatu menempel.', enNote: '～が付[つ]く = a light turns on / attaches.' },
  '付く': { transitivity: 'intransitive', pairTerm: '付ける', pairReading: 'つける', pairRole: 'transitive', idNote: '～を付[つ]ける = menyalakan lampu/AC atau menempelkan.', enNote: '～を付[つ]ける = to turn on / attach something.' },
  '消す': { transitivity: 'transitive', pairTerm: '消える', pairReading: 'きえる', pairRole: 'intransitive', idNote: '～が消[き]える = lampu/api padam dengan sendirinya.', enNote: '～が消[き]える = a light/fire goes out.' },
  '消える': { transitivity: 'intransitive', pairTerm: '消す', pairReading: 'けす', pairRole: 'transitive', idNote: '～を消[け]す = mematikan lampu/menghapus tulisan.', enNote: '～を消[け]す = to turn off / erase.' },
  '集める': { transitivity: 'transitive', pairTerm: '集まる', pairReading: 'あつまる', pairRole: 'intransitive', idNote: '～が集[あつ]まる = orang/benda berkumpul sendiri.', enNote: '～が集[あつ]まる = people/things gather.' },
  '集まる': { transitivity: 'intransitive', pairTerm: '集める', pairReading: 'あつめる', pairRole: 'transitive', idNote: '～を集[あつ]める = mengumpulkan sesuatu.', enNote: '～を集[あつ]める = to collect/gather something.' },
  '決める': { transitivity: 'transitive', pairTerm: '決まる', pairReading: 'きまる', pairRole: 'intransitive', idNote: '～が決[き]まる = jadwal/keputusan telah ditetapkan.', enNote: '～が決[き]まる = a decision/schedule is settled.' },
  '決まる': { transitivity: 'intransitive', pairTerm: '決める', pairReading: 'きめる', pairRole: 'transitive', idNote: '～を決[き]める = seseorang memutuskan sesuatu.', enNote: '～を決[き]める = someone decides something.' },
  '続ける': { transitivity: 'transitive', pairTerm: '続く', pairReading: 'つづく', pairRole: 'intransitive', idNote: '～が続[つづ]く = keadaan/cuaca berlanjut sendiri.', enNote: '～が続[つづ]く = a state/event continues.' },
  '続く': { transitivity: 'intransitive', pairTerm: '続ける', pairReading: 'つづける', pairRole: 'transitive', idNote: '～を続[つづ]ける = seseorang meneruskan kegiatan.', enNote: '～を続[つづ]ける = someone keeps doing something.' },
  '治る': { transitivity: 'intransitive', pairTerm: '治す', pairReading: 'なおす', pairRole: 'transitive', idNote: '～を治[なお]す = dokter/obat menyembuhkan penyakit.', enNote: '～を治[なお]す = to cure an illness.' },
  '治す': { transitivity: 'transitive', pairTerm: '治る', pairReading: 'なおる', pairRole: 'intransitive', idNote: '～が治[なお]る = penyakit/luka sembuh sendiri.', enNote: '～が治[なお]る = an illness/injury heals.' },
  '直る': { transitivity: 'intransitive', pairTerm: '直す', pairReading: 'なおす', pairRole: 'transitive', idNote: '～を直[なお]す = seseorang memperbaiki barang rusak.', enNote: '～を直[なお]す = someone repairs something.' },
  '直す': { transitivity: 'transitive', pairTerm: '直る', pairReading: 'なおる', pairRole: 'intransitive', idNote: '～が直[なお]る = barang kembali normal/berfungsi.', enNote: '～が直[なお]る = something gets fixed.' },
  '片付ける': { transitivity: 'transitive', pairTerm: '片付く', pairReading: 'かたづく', pairRole: 'intransitive', idNote: '～が片付[かたづ]く = ruangan/urusan beres dan rapi.', enNote: '～が片付[かたづ]く = a room/matter gets tidied up.' },
  '片付く': { transitivity: 'intransitive', pairTerm: '片付ける', pairReading: 'かたづける', pairRole: 'transitive', idNote: '～を片付[かたづ]ける = membereskan kamar/barang.', enNote: '～を片付[かたづ]ける = to tidy up something.' },
  '乾く': { transitivity: 'intransitive', pairTerm: '乾かす', pairReading: 'かわかす', pairRole: 'transitive', idNote: '～を乾[かわ]かす = mengeringkan rambut/pakaian.', enNote: '～を乾[かわ]かす = to dry something.' },
  '乾かす': { transitivity: 'transitive', pairTerm: '乾く', pairReading: 'かわく', pairRole: 'intransitive', idNote: '～が乾[かわ]く = cucian/tanah mengering sendiri.', enNote: '～が乾[かわ]く = something dries.' },
  '見つかる': { transitivity: 'intransitive', pairTerm: '見つける', pairReading: 'みつける', pairRole: 'transitive', idNote: '～を見[み]つける = seseorang menemukan barang.', enNote: '～を見[み]つける = someone finds something.' },
  '見つける': { transitivity: 'transitive', pairTerm: '見つかる', pairReading: 'みつかる', pairRole: 'intransitive', idNote: '～が見[み]つかる = barang ketemu/ditemukan.', enNote: '～が見[み]つかる = something turns up / is found.' },
  '並ぶ': { transitivity: 'intransitive', pairTerm: '並べる', pairReading: 'ならべる', pairRole: 'transitive', idNote: '～を並[なら]べる = menata/menjajarkan barang.', enNote: '～を並[なら]べる = to line things up.' },
  '並べる': { transitivity: 'transitive', pairTerm: '並ぶ', pairReading: 'ならぶ', pairRole: 'intransitive', idNote: '～が並[なら]ぶ = orang/barang berjejer/antre.', enNote: '～が並[なら]ぶ = people/things stand in a line.' },
  '壊れる': { transitivity: 'intransitive', pairTerm: '壊す', pairReading: 'こわす', pairRole: 'transitive', idNote: '～を壊[こわ]す = seseorang merusak sesuatu.', enNote: '～を壊[こわ]す = someone breaks something.' },
  '壊す': { transitivity: 'transitive', pairTerm: '壊れる', pairReading: 'こわれる', pairRole: 'intransitive', idNote: '～が壊[こわ]れる = barang rusak sendiri.', enNote: '～が壊[こわ]れる = something breaks.' },
  '落ちる': { transitivity: 'intransitive', pairTerm: '落とす', pairReading: 'おとす', pairRole: 'transitive', idNote: '～を落[お]とす = menjatuhkan barang.', enNote: '～を落[お]とす = to drop something.' },
  '落とす': { transitivity: 'transitive', pairTerm: '落ちる', pairReading: 'おちる', pairRole: 'intransitive', idNote: '～が落[お]ちる = benda jatuh sendiri.', enNote: '～が落[お]ちる = something falls.' },
  '届く': { transitivity: 'intransitive', pairTerm: '届ける', pairReading: 'とどける', pairRole: 'transitive', idNote: '～を届[とど]ける = mengantarkan paket/pesan.', enNote: '～を届[とど]ける = to deliver something.' },
  '届ける': { transitivity: 'transitive', pairTerm: '届く', pairReading: 'とどく', pairRole: 'intransitive', idNote: '～が届[とど]く = paket/surat sampai.', enNote: '～が届[とど]く = a parcel/message arrives.' },
  '残る': { transitivity: 'intransitive', pairTerm: '残す', pairReading: 'のこす', pairRole: 'transitive', idNote: '～を残[のこ]す = menyisakan makanan/pesan.', enNote: '～を残[のこ]す = to leave something behind.' },
  '残す': { transitivity: 'transitive', pairTerm: '残る', pairReading: 'のこる', pairRole: 'intransitive', idNote: '～が残[のこ]る = sesuatu masih tersisa.', enNote: '～が残[のこ]る = something remains.' },
  '割れる': { transitivity: 'intransitive', pairTerm: '割る', pairReading: 'わる', pairRole: 'transitive', idNote: '～を割[わ]る = memecahkan gelas/telur.', enNote: '～を割[わ]る = to break/crack something.' },
  '割る': { transitivity: 'transitive', pairTerm: '割れる', pairReading: 'われる', pairRole: 'intransitive', idNote: '～が割[わ]れる = gelas/kaca pecah sendiri.', enNote: '～が割[わ]れる = glass/cup breaks.' },
  '折れる': { transitivity: 'intransitive', pairTerm: '折る', pairReading: 'おる', pairRole: 'transitive', idNote: '～を折[お]る = mematahkan/melipat kertas.', enNote: '～を折[お]る = to fold/snap something.' },
  '折る': { transitivity: 'transitive', pairTerm: '折れる', pairReading: 'おれる', pairRole: 'intransitive', idNote: '～が折[お]れる = dahan/tulang patah.', enNote: '～が折[お]れる = a branch/bone snaps.' },
  '汚れる': { transitivity: 'intransitive', pairTerm: '汚す', pairReading: 'よごす', pairRole: 'transitive', idNote: '～を汚[よご]す = mengotori baju/lantai.', enNote: '～を汚[よご]す = to get something dirty.' },
  '汚す': { transitivity: 'transitive', pairTerm: '汚れる', pairReading: 'よごれる', pairRole: 'intransitive', idNote: '～が汚[よご]れる = baju/lantai menjadi kotor.', enNote: '～が汚[よご]れる = something gets dirty.' },
  '冷える': { transitivity: 'intransitive', pairTerm: '冷やす', pairReading: 'ひやす', pairRole: 'transitive', idNote: '～を冷[ひ]やす = mendinginkan minuman.', enNote: '～を冷[ひ]やす = to chill/cool something.' },
  '冷やす': { transitivity: 'transitive', pairTerm: '冷える', pairReading: 'ひえる', pairRole: 'intransitive', idNote: '～が冷[ひ]える = udara/tubuh menjadi dingin.', enNote: '～が冷[ひ]える = air/body gets chilly.' },
  '温まる': { transitivity: 'intransitive', pairTerm: '温める', pairReading: 'あたためる', pairRole: 'transitive', idNote: '～を温[あたた]める = menghangatkan makanan.', enNote: '～を温[あたた]める = to warm something up.' },
  '温める': { transitivity: 'transitive', pairTerm: '温まる', pairReading: 'あたたまる', pairRole: 'intransitive', idNote: '～が温[あたた]まる = ruangan/badan menjadi hangat.', enNote: '～が温[あたた]まる = room/body warms up.' },
  '増える': { transitivity: 'intransitive', pairTerm: '増やす', pairReading: 'ふやす', pairRole: 'transitive', idNote: '～を増[ふ]やす = seseorang menambah jumlah.', enNote: '～を増[ふ]やす = someone increases an amount.' },
  '増やす': { transitivity: 'transitive', pairTerm: '増える', pairReading: 'ふえる', pairRole: 'intransitive', idNote: '～が増[ふ]える = jumlahnya bertambah sendiri.', enNote: '～が増[ふ]える = an amount grows by itself.' },
  '減る': { transitivity: 'intransitive', pairTerm: '減らす', pairReading: 'へらす', pairRole: 'transitive', idNote: '～を減[へ]らす = seseorang mengurangi jumlah.', enNote: '～を減[へ]らす = someone reduces an amount.' },
  '減らす': { transitivity: 'transitive', pairTerm: '減る', pairReading: 'へる', pairRole: 'intransitive', idNote: '～が減[へ]る = jumlahnya berkurang sendiri.', enNote: '～が減[へ]る = an amount drops by itself.' },
  '変わる': { transitivity: 'intransitive', pairTerm: '変える', pairReading: 'かえる', pairRole: 'transitive', idNote: '～を変[か]える = seseorang mengubah sesuatu.', enNote: '～を変[か]える = someone changes something.' },
  '変える': { transitivity: 'transitive', pairTerm: '変わる', pairReading: 'かわる', pairRole: 'intransitive', idNote: '～が変[か]わる = sesuatu berubah sendiri.', enNote: '～が変[か]わる = something changes on its own.' },
  '動く': { transitivity: 'intransitive', pairTerm: '動かす', pairReading: 'うごかす', pairRole: 'transitive', idNote: '～を動[うご]かす = seseorang menggerakkan sesuatu.', enNote: '～を動[うご]かす = someone moves something.' },
  '動かす': { transitivity: 'transitive', pairTerm: '動く', pairReading: 'うごく', pairRole: 'intransitive', idNote: '～が動[うご]く = benda/mesin bergerak sendiri.', enNote: '～が動[うご]く = something moves by itself.' },
  '進む': { transitivity: 'intransitive', pairTerm: '進める', pairReading: 'すすめる', pairRole: 'transitive', idNote: '～を進[すす]める = memajukan rencana/proyek.', enNote: '～を進[すす]める = to move a project forward.' },
  '進める': { transitivity: 'transitive', pairTerm: '進む', pairReading: 'すすむ', pairRole: 'intransitive', idNote: '～が進[すす]む = rencana berjalan maju.', enNote: '～が進[すす]む = plans progress.' },
};

// High-impact curated Sensei notes (usage override, trap, nuance, collocations, fixed examples)
export const SENSEI_SPECIALS = {
  // Demonstratives (U02)
  'これ': {
    id: {
      usage: 'Kata ganti penunjuk benda yang dekat dengan pembicara ("ini"). Berdiri sendiri sebagai kata benda — jangan langsung diikuti kata benda tanpa の.',
      trap: { wrong: 'これ本[ほん]', right: 'この本[ほん]', note: 'これ berdiri sendiri; jika langsung diikuti kata benda gunakan この.' },
      nuance: [{ compareTerm: 'この', diff: 'これ = "ini" (berdiri sendiri), この + N = "N ini" (wajib diikuti kata benda).' }],
      collocations: [{ ja: 'これは何[なん]ですか', translation: 'apa ini?' }, { ja: 'これをください', translation: 'saya mau yang ini' }],
    },
    en: {
      usage: 'Demonstrative pronoun for an object close to the speaker ("this one"). Stands alone as a noun — never place a noun directly after it.',
      trap: { wrong: 'これ本[ほん]', right: 'この本[ほん]', note: 'これ stands alone; use この before a noun.' },
      nuance: [{ compareTerm: 'この', diff: 'これ = "this one" (standalone), この + N = "this N" (requires a noun).' }],
      collocations: [{ ja: 'これは何[なん]ですか', translation: 'what is this?' }, { ja: 'これをください', translation: 'this one, please' }],
    },
  },
  'それ': {
    id: {
      usage: 'Menunjuk benda yang dekat dengan lawan bicara ("itu"). Berdiri sendiri sebagai kata benda.',
      trap: { wrong: 'それ辞書[じしょ]', right: 'その辞書[じしょ]', note: 'Jika langsung diikuti kata benda, pakai その, bukan それ.' },
      collocations: [{ ja: 'それは私[わたし]のです', translation: 'itu milik saya' }, { ja: 'それを見[み]せてください', translation: 'tolong perlihatkan itu' }],
    },
    en: {
      usage: 'Demonstrative pronoun for an object near the listener ("that one"). Stands alone as a noun.',
      trap: { wrong: 'それ辞書[じしょ]', right: 'その辞書[じしょ]', note: 'Use その directly before a noun, not それ.' },
      collocations: [{ ja: 'それは私[わたし]のです', translation: 'that one is mine' }, { ja: 'それを見[み]せてください', translation: 'please show me that' }],
    },
  },
  'あれ': {
    id: {
      usage: 'Menunjuk benda yang jauh dari pembicara maupun lawan bicara ("yang di sana itu"). Berdiri sendiri sebagai kata benda.',
      trap: { wrong: 'あれ建物[たてもの]', right: 'あの建物[たてもの]', note: 'Untuk menerangkan kata benda langsung, gunakan あの.' },
      collocations: [{ ja: 'あれは何[なん]ですか', translation: 'apa itu di sana?' }, { ja: 'あれを見[み]てください', translation: 'lihat yang di sana itu' }],
    },
    en: {
      usage: 'Demonstrative pronoun for an object far from both speaker and listener ("that one over there").',
      trap: { wrong: 'あれ建物[たてもの]', right: 'あの建物[たてもの]', note: 'Use あの before a noun, not あれ.' },
      collocations: [{ ja: 'あれは何[なん]ですか', translation: 'what is that over there?' }, { ja: 'あれを見[み]てください', translation: 'look at that over there' }],
    },
  },
  'この': {
    id: {
      usage: 'Kata penunjuk "ini" yang wajib langsung diikuti kata benda (この + N) untuk menunjuk sesuatu yang dekat dengan pembicara.',
      trap: { wrong: 'このは本[ほん]です。', right: 'これは本[ほん]です。 / この本[ほん]は面白[おもしろ]いです。', note: 'この tidak bisa berdiri sendiri sebelum は; harus selalu memeluk kata benda.' },
      collocations: [{ ja: 'この本[ほん]', translation: 'buku ini' }, { ja: 'この部屋[へや]', translation: 'ruangan ini' }],
    },
    en: {
      usage: 'Prenominal demonstrative "this" that must directly precede a noun (この + N) for something near the speaker.',
      trap: { wrong: 'このは本[ほん]です。', right: 'これは本[ほん]です。 / この本[ほん]は面白[おもしろ]いです。', note: 'この cannot stand alone before は; it always modifies a following noun.' },
      collocations: [{ ja: 'この本[ほん]', translation: 'this book' }, { ja: 'この部屋[へや]', translation: 'this room' }],
    },
  },
  // Tricky Godan -iru/-eru verbs
  '帰る': {
    id: {
      usage: 'Pulang ke tempat asal (rumah, asrama, kampung halaman, atau negara asal). Meski berakhiran -eru, 帰[かえ]る adalah **Verba Golongan 1 (五段)**.',
      trap: { wrong: '帰[かえ]ます / 帰[かえ]て', right: '帰[かえ]ります / 帰[かえ]って', note: 'Hati-hati! 帰[かえ]る adalah verba Golongan 1 pengecualian, bukan Golongan 2.' },
      nuance: [{ compareTerm: '行[い]く', diff: '行[い]く = pergi ke luar; 帰[かえ]る = pulang kembali ke rumah atau tanah air.' }],
      collocations: [{ ja: '家[いえ]に帰[かえ]る', translation: 'pulang ke rumah' }, { ja: '国[くに]へ帰[かえ]る', translation: 'pulang ke tanah air' }],
    },
    en: {
      usage: 'To return home (to one’s house, dorm, hometown, or home country). Despite ending in -eru, 帰[かえ]る is a **Group 1 (Godan)** verb.',
      trap: { wrong: '帰[かえ]ます / 帰[かえ]て', right: '帰[かえ]ります / 帰[かえ]って', note: 'Watch out! 帰[かえ]る is a tricky Group 1 (Godan) verb, not Group 2.' },
      nuance: [{ compareTerm: '行[い]く', diff: '行[い]く = go away/out; 帰[かえ]る = return to one’s home or country.' }],
      collocations: [{ ja: '家[いえ]に帰[かえ]る', translation: 'to go home' }, { ja: '国[くに]へ帰[かえ]る', translation: 'to return to one’s country' }],
    },
  },
  '走る': {
    id: {
      usage: 'Berlari (orang/hewan) atau melaju (kendaraan di jalan). Termasuk **Verba Golongan 1 (五段)** meski berakhiran -iru.',
      trap: { wrong: '走[はし]ます / 走[はし]て', right: '走[はし]ります / 走[はし]って', note: '走[はし]る adalah Golongan 1 pengecualian! Bentuk sopannya 走[はし]ります.' },
      collocations: [{ ja: '公園[こうえん]を走[はし]る', translation: 'berlari melintasi taman' }, { ja: '速[はや]く走[はし]る', translation: 'berlari cepat' }],
    },
    en: {
      usage: 'To run (person/animal) or travel along a road (vehicle). A **Group 1 (Godan)** verb despite ending in -iru.',
      trap: { wrong: '走[はし]ます / 走[はし]て', right: '走[はし]ります / 走[はし]って', note: '走[はし]る is a Group 1 exception — conjugate as 走[はし]ります / 走[はし]って.' },
      collocations: [{ ja: '公園[こうえん]を走[はし]る', translation: 'to run through the park' }, { ja: '速[はや]く走[はし]る', translation: 'to run fast' }],
    },
  },
  '入る': {
    id: {
      usage: 'Masuk ke suatu ruangan, gedung, sekolah, atau bak mandi. Tempat yang dimasuki ditandai partikel に. Termasuk **Verba Golongan 1 (五段)**.',
      trap: { wrong: '入[はい]ます / 部屋[へや]を入[はい]る', right: '入[はい]ります / 部屋[へや]に入[はい]る', note: 'Dua jebakan sekaligus: Golongan 1 (入[はい]ります) dan wajib memakai partikel に.' },
      collocations: [{ ja: '教室[きょうしつ]に入[はい]る', translation: 'masuk ruang kelas' }, { ja: 'お風呂[ふろ]に入[はい]る', translation: 'berendam/mandi di bak' }],
    },
    en: {
      usage: 'To enter a room, building, school, or bath. Marks the destination with particle に. A **Group 1 (Godan)** verb.',
      trap: { wrong: '入[はい]ます / 部屋[へや]を入[はい]る', right: '入[はい]ります / 部屋[へや]に入[はい]る', note: 'Double trap: Group 1 conjugation (入[はい]ります) and particle に (not を).' },
      collocations: [{ ja: '教室[きょうしつ]に入[はい]る', translation: 'to enter the classroom' }, { ja: 'お風呂[ふろ]に入[はい]る', translation: 'to take a bath' }],
    },
  },
  '要る': {
    id: {
      usage: 'Memerlukan/membutuhkan sesuatu (intransitif Golongan 1). Hal yang dibutuhkan ditandai partikel **が**, bukan を. Bedakan dengan いる (ada makhluk hidup, Golongan 2)!',
      trap: { wrong: 'お金[かね]を要[い]ります / 要[い]ます', right: 'お金[かね]が要[い]ります', note: '要[い]る adalah Golongan 1 (要[い]ります/要[い]らない) dan selalu memakai partikel が.' },
      nuance: [{ compareTerm: 'いる（居る）', diff: 'いる (ada) adalah Golongan 2 (います/いない); 要[い]る (perlu) adalah Golongan 1 (いります/いらない).' }],
      collocations: [{ ja: 'パスポートが要[い]る', translation: 'memerlukan paspor' }, { ja: '時間[じかん]が要[い]る', translation: 'membutuhkan waktu' }],
    },
    en: {
      usage: 'To need/require something (Group 1 intransitive). Marks what is needed with **が**, not を. Distinct from いる (to exist, Group 2).',
      trap: { wrong: 'お金[かね]を要[い]ります / 要[い]ます', right: 'お金[かね]が要[い]ります', note: '要[い]る is Group 1 (要[い]ります/要[い]らない) and takes particle が.' },
      nuance: [{ compareTerm: 'いる', diff: 'いる (exist) is Group 2 (います/いない); 要[い]る (need) is Group 1 (いります/いらない).' }],
      collocations: [{ ja: 'パスポートが要[い]る', translation: 'to need a passport' }, { ja: '時間[じかん]が要[い]る', translation: 'to require time' }],
    },
  },
  '知る': {
    id: {
      usage: 'Mengetahui suatu fakta/informasi atau mengenal seseorang (Golongan 1). Untuk menyatakan "saya tahu/kenal sekarang", pakai bentuk keadaan 知[し]っています, tetapi negatifnya cukup 知[し]りません!',
      trap: { wrong: '知[し]っていません（saat menjawab "tidak tahu"）', right: '知[し]りません', note: 'Afirmatif = 知[し]っています (tahu), tetapi negatif alami untuk "tidak tahu" adalah 知[し]りません!' },
      nuance: [{ compareTerm: '分[わ]かる', diff: '知[し]る = tahu informasi/kenal orang (pakai を); 分[わ]かる = paham/mengerti maknanya (pakai が).' }],
      collocations: [{ ja: '番号[ばんごう]を知[し]っている', translation: 'tahu nomornya' }, { ja: 'よく知[し]りません', translation: 'saya kurang tahu' }],
    },
    en: {
      usage: 'To know a fact or be acquainted with someone (Group 1). Say 知[し]っています for "I know", but use 知[し]りません for "I don’t know"!',
      trap: { wrong: '知[し]っていません（for "I don’t know"）', right: '知[し]りません', note: 'Affirmative uses 知[し]っています, while the natural negative is 知[し]りません.' },
      nuance: [{ compareTerm: '分[わ]かる', diff: '知[し]る = know info/people (takes を); 分[わ]かる = understand/comprehend (takes が).' }],
      collocations: [{ ja: '番号[ばんごう]を知[し]っている', translation: 'to know the number' }, { ja: 'よく知[し]りません', translation: 'I don’t really know' }],
    },
  },
  '分かる': {
    id: {
      usage: 'Mengerti atau memahami sesuatu (Golongan 1 intransitif). Hal yang dimengerti ditandai partikel **が**, bukan を.',
      trap: { wrong: '日本語[にほんご]を分[わ]かります。', right: '日本語[にほんご]が分[わ]かります。', note: '分[わ]かる selalu memakai partikel が untuk hal yang dipahami.' },
      nuance: [{ compareTerm: '知[し]る', diff: '分[わ]かる = paham konsep/bahasa (pakai が); 知[し]る = tahu informasi/kenal orang (pakai を).' }],
      collocations: [{ ja: '意味[いみ]が分[わ]かる', translation: 'mengerti artinya' }, { ja: 'よく分[わ]かりました', translation: 'saya mengerti dengan jelas' }],
    },
    en: {
      usage: 'To understand or comprehend (Group 1 intransitive). Marks what is understood with **が**, never を.',
      trap: { wrong: '日本語[にほんご]を分[わ]かります。', right: '日本語[にほんご]が分[わ]かります。', note: '分[わ]かる always takes particle が for the thing understood.' },
      nuance: [{ compareTerm: '知[し]る', diff: '分[わ]かる = understand a concept/language (takes が); 知[し]る = know info/people (takes を).' }],
      collocations: [{ ja: '意味[いみ]が分[わ]かる', translation: 'to understand the meaning' }, { ja: 'よく分[わ]かりました', translation: 'understood clearly' }],
    },
  },
  '乗る': {
    id: {
      usage: 'Menaiki kendaraan (kereta, bus, taksi, sepeda, pesawat). Kendaraan yang dinaiki ditandai partikel **に** (電車[でんしゃ]に乗[の]る), bukan を.',
      trap: { wrong: '電車[でんしゃ]を乗[の]ります。', right: '電車[でんしゃ]に乗[の]ります。', note: 'Naik kendaraan memakai に (乗[の]る), sedangkan turun kendaraan memakai を (電車[でんしゃ]を降[お]りる) atau で untuk stasiun.' },
      collocations: [{ ja: '電車[でんしゃ]に乗[の]る', translation: 'naik kereta' }, { ja: 'バスに乗[の]り換[か]える', translation: 'ganti/transit bus' }],
    },
    en: {
      usage: 'To board or ride a vehicle (train, bus, taxi, bicycle). Marks the vehicle with particle **に** (電車[でんしゃ]に乗[の]る), not を.',
      trap: { wrong: '電車[でんしゃ]を乗[の]ります。', right: '電車[でんしゃ]に乗[の]ります。', note: 'Boarding uses に (乗[の]る), whereas getting off uses を for the vehicle (電車[でんしゃ]を降[お]りる).' },
      collocations: [{ ja: '電車[でんしゃ]に乗[の]る', translation: 'to board a train' }, { ja: '自転車[じてんしゃ]に乗[の]る', translation: 'to ride a bicycle' }],
    },
  },
  '橋': {
    id: {
      usage: 'Jembatan untuk menyeberangi sungai atau jalan. Biasa berpasangan dengan verba 渡[わた]る menggunakan partikel を (橋[はし]を渡[わた]る).',
      trap: { wrong: 'は↓し（sumpit 箸）', right: 'はし↓（jembatan 橋）', note: 'Perhatikan aksen nada! 橋 (jembatan) = はし↓ (naik di akhir), sedangkan 箸 (sumpit) = は↓し (turun setelah は).' },
      collocations: [{ ja: '橋[はし]を渡[わた]る', translation: 'menyeberangi jembatan' }, { ja: '長[なが]い橋[はし]', translation: 'jembatan panjang' }],
    },
    en: {
      usage: 'A bridge crossing a river or road. Commonly paired with を渡[わた]る (to cross a bridge).',
      trap: { wrong: 'は↓し（chopsticks 箸）', right: 'はし↓（bridge 橋）', note: 'Watch pitch accent! 橋 (bridge) is Odaka はし↓, whereas 箸 (chopsticks) is Atamadaka は↓し.' },
      collocations: [{ ja: '橋[はし]を渡[わた]る', translation: 'to cross a bridge' }, { ja: '長[なが]い橋[はし]', translation: 'a long bridge' }],
    },
  },
  '着る': {
    id: {
      usage: 'Memakai pakaian bagian atas (kemeja, jaket, mantel, kimono). Dalam bahasa Jepang, kata "memakai" dibedakan menurut bagian tubuh!',
      trap: { wrong: '靴[くつ]を着[き]る / 帽子[ぼうし]を着[き]る', right: '靴[くつ]を履[は]く / 帽子[ぼうし]をかぶる', note: '着[き]る khusus atasan; sepatu/celana memakai 履[は]く, topi memakai かぶる, kacamata memakai かける.' },
      collocations: [{ ja: '服[ふく]を着[き]る', translation: 'memakai baju' }, { ja: 'コートを着[き]る', translation: 'memakai mantel' }],
    },
    en: {
      usage: 'To put on / wear upper-body clothing (shirt, jacket, coat, dress). Japanese uses different verbs for wearing depending on body area.',
      trap: { wrong: '靴[くつ]を着[き]る / 帽子[ぼうし]を着[き]る', right: '靴[くつ]を履[は]く / 帽子[ぼうし]をかぶる', note: '着[き]る is for tops/coats; lower-body/shoes use 履[は]く, hats use かぶる, glasses use かける.' },
      collocations: [{ ja: '服[ふく]を着[き]る', translation: 'to wear clothes' }, { ja: 'コートを着[き]る', translation: 'to put on a coat' }],
    },
  },
  // Tricky na-adjectives
  'きれい': {
    id: {
      usage: 'Berarti "indah/cantik" (pemandangan, bunga, orang) sekaligus "bersih/rapi" (kamar, meja). Meski berakhir dengan huruf い, kata ini adalah **Kata Sifat-な**!',
      trap: { wrong: 'きれくない / きれい部屋[へや]', right: 'きれいじゃない / きれいな部屋[へや]', note: 'Jebakan paling terkenal di N5! きれい adalah な-adjektiva, bukan い-adjektiva.' },
      collocations: [{ ja: 'きれいな花[はな]', translation: 'bunga yang indah' }, { ja: '部屋[へや]をきれいにする', translation: 'membersihkan ruangan' }],
    },
    en: {
      usage: 'Means both "pretty/beautiful" (scenery, flowers) and "clean/tidy" (room, desk). Despite ending in い, it is a **na-adjective**!',
      trap: { wrong: 'きれくない / きれい部屋[へや]', right: 'きれいじゃない / きれいな部屋[へや]', note: 'Classic N5 trap! きれい is a na-adjective, never an i-adjective.' },
      collocations: [{ ja: 'きれいな花[はな]', translation: 'beautiful flowers' }, { ja: '部屋[へや]をきれいにする', translation: 'to clean a room' }],
    },
  },
  '嫌い': {
    id: {
      usage: 'Tidak suka / benci (Kata Sifat-な). Meski berakhiran い, kata ini adalah **Kata Sifat-な**, dan objek yang tidak disukai ditandai partikel **が**.',
      trap: { wrong: '嫌[きら]くない / 野菜[やさい]を嫌[きら]いです', right: '嫌[きら]いじゃない / 野菜[やさい]が嫌[きら]いです', note: '嫌[きら]い adalah な-adjektiva (negatif: 嫌[きら]いじゃない) dan selalu memakai partikel が.' },
      collocations: [{ ja: '虫[むし]が嫌[きら]いです', translation: 'tidak suka serangga' }, { ja: '嫌[きら]いな食[た]べ物[もの]', translation: 'makanan yang tidak disukai' }],
    },
    en: {
      usage: 'Disliked / hate (**na-adjective**). Despite ending in い, it conjugates as a na-adjective and marks the disliked item with **が**.',
      trap: { wrong: '嫌[きら]くない / 野菜[やさい]を嫌[きら]いです', right: '嫌[きら]いじゃない / 野菜[やさい]が嫌[きら]いです', note: '嫌[きら]い is a na-adjective (negative: 嫌[きら]いじゃない) and takes particle が.' },
      collocations: [{ ja: '虫[むし]が嫌[きら]いです', translation: 'I dislike insects' }, { ja: '嫌[きら]いな食[た]べ物[もの]', translation: 'food one dislikes' }],
    },
  },
  '好き': {
    id: {
      usage: 'Suka / digemari (**Kata Sifat-な**). Di bahasa Jepang, hal yang disukai ditandai partikel **が** (音楽[おんがく]が好[す]きです), bukan を.',
      trap: { wrong: '音楽[おんがく]を好[す]きです。', right: '音楽[おんがく]が好[す]きです。', note: '好[す]き adalah kata sifat-な (bukan kata kerja), sehingga objeknya wajib memakai partikel が.' },
      collocations: [{ ja: '音楽[おんがく]が好[す]きです', translation: 'suka musik' }, { ja: '好[す]きな色[いろ]', translation: 'warna kesukaan' }],
    },
    en: {
      usage: 'Liked / favorite (**na-adjective**). Marks what you like with particle **が** (音楽[おんがく]が好[す]きです), never を.',
      trap: { wrong: '音楽[おんがく]を好[す]きです。', right: '音楽[おんがく]が好[す]きです。', note: '好[す]き is a na-adjective (not a verb), so it takes particle が.' },
      collocations: [{ ja: '音楽[おんがく]が好[す]きです', translation: 'to like music' }, { ja: '好[す]きな色[いろ]', translation: 'favorite color' }],
    },
  },
  '上手': {
    id: {
      usage: 'Pandai / mahir (**Kata Sifat-な**). Bidang keahlian ditandai partikel が (日本語[にほんご]が上手[じょうず]です). Hindari memuji diri sendiri dengan 上手[じょうず]; gunakan untuk memuji orang lain.',
      trap: { wrong: '私[わたし]は料理[りょうり]が上手[じょうず]です。', right: '田中[たなか]さんは料理[りょうり]が上手[じょうず]です。', note: 'Memuji diri sendiri dengan 上手[じょうず] terdengar sombong; untuk diri sendiri pakai 得意[とくい] atau 少[すこ]しできます.' },
      nuance: [{ compareTerm: '得意[とくい]', diff: '得意[とくい] lebih aman untuk menyebut bidang yang dikuasai diri sendiri.' }],
      collocations: [{ ja: '日本語[にほんご]が上手[じょうず]ですね', translation: 'bahasa Jepang Anda pintar ya' }, { ja: '歌[うた]が上手[じょうず]な人[ひと]', translation: 'orang yang pandai bernyanyi' }],
    },
    en: {
      usage: 'Skillful / good at (**na-adjective**). Marks the skill with が. Use it to praise others rather than yourself.',
      trap: { wrong: '私[わたし]は料理[りょうり]が上手[じょうず]です。', right: '田中[たなか]さんは料理[りょうり]が上手[じょうず]です。', note: 'Calling yourself 上手[じょうず] sounds boastful; use 得意[とくい] for your own strong point.' },
      nuance: [{ compareTerm: '得意[とくい]', diff: '得意[とくい] is safer for describing your own strengths.' }],
      collocations: [{ ja: '日本語[にほんご]が上手[じょうず]ですね', translation: 'your Japanese is so good' }, { ja: '歌[うた]が上手[じょうず]な人[ひと]', translation: 'a good singer' }],
    },
  },
  '下手': {
    id: {
      usage: 'Kurang mahir / tidak pandai (**Kata Sifat-な**), lawan kata 上手[じょうず]. Memakai partikel が. Gunakan terutama untuk merendah tentang diri sendiri; untuk orang lain lebih halus memakai 苦手[にがて].',
      trap: { wrong: 'ピアノを下手[へた]です。', right: 'ピアノが下手[へた]です。', note: 'Seperti 好[す]き dan 上手[じょうず], 下手[へた] memakai partikel が dan berpola 下手[へた]な + N.' },
      collocations: [{ ja: '絵[え]が下手[へた]です', translation: 'saya tidak pandai menggambar' }, { ja: '歌[うた]が下手[へた]', translation: 'tidak jago menyanyi' }],
    },
    en: {
      usage: 'Unskillful / poor at (**na-adjective**), opposite of 上手[じょうず]. Takes particle が. Best used modestly about yourself.',
      trap: { wrong: 'ピアノを下手[へた]です。', right: 'ピアノが下手[へた]です。', note: 'Takes particle が and links to nouns with な (下手[へた]な + N).' },
      collocations: [{ ja: '絵[え]が下手[へた]です', translation: 'I am bad at drawing' }, { ja: '歌[うた]が下手[へた]', translation: 'poor at singing' }],
    },
  },
  '有名': {
    id: {
      usage: 'Terkenal (**Kata Sifat-な**). Berakhiran konsonan ん (ゆうめい — berakhiran bunyi い dalam ejaan!) sehingga sering disangka い-adjektiva.',
      trap: { wrong: '有名[ゆうめい]い店[みせ] / 有名[ゆうめい]くない', right: '有名[ゆうめい]な店[みせ] / 有名[ゆうめい]じゃない', note: '有名[ゆうめい] adalah Kata Sifat-な! Wajib menambahkan な sebelum kata benda.' },
      collocations: [{ ja: '有名[ゆうめい]なレストラン', translation: 'restoran terkenal' }, { ja: '世界[せかい]で有名[ゆうめい]', translation: 'terkenal di dunia' }],
    },
    en: {
      usage: 'Famous (**na-adjective**). Ends in い in kana (ゆうめい), making it a classic trap for beginners.',
      trap: { wrong: '有名[ゆうめい]い店[みせ] / 有名[ゆうめい]くない', right: '有名[ゆうめい]な店[みせ] / 有名[ゆうめい]じゃない', note: '有名[ゆうめい] is a na-adjective — always link to nouns with な.' },
      collocations: [{ ja: '有名[ゆうめい]なレストラン', translation: 'a famous restaurant' }, { ja: '世界[せかい]で有名[ゆうめい]', translation: 'world-famous' }],
    },
  },
  '静か': {
    id: {
      usage: 'Tenang / sepi (**Kata Sifat-な**). Sebelum kata benda wajib memakai な (静[しず]かな町[まち]); untuk keterangan cara menjadi 静[しず]かに (dengan tenang).',
      trap: { wrong: '静[しず]か部屋[へや]', right: '静[しず]かな部屋[へや]', note: 'Jangan lupa menyisipkan な saat menerangkan kata benda.' },
      collocations: [{ ja: '静[しず]かな図書館[としょかん]', translation: 'perpustakaan yang tenang' }, { ja: '静[しず]かにしてください', translation: 'harap tenang' }],
    },
    en: {
      usage: 'Quiet / peaceful (**na-adjective**). Requires な before nouns (静[しず]かな町[まち]) and takes に as an adverb (静[しず]かに).',
      trap: { wrong: '静[しず]か部屋[へや]', right: '静[しず]かな部屋[へや]', note: 'Always insert な when modifying a noun.' },
      collocations: [{ ja: '静[しず]かな図書館[としょかん]', translation: 'a quiet library' }, { ja: '静[しず]かにしてください', translation: 'please be quiet' }],
    },
  },
  '元気': {
    id: {
      usage: 'Sehat, bugar, dan bersemangat (**Kata Sifat-な**). Sering muncul dalam sapaan menanyakan kabar: お元気[げんき]ですか.',
      trap: { wrong: '元気[げんき]子供[こども]', right: '元気[げんき]な子供[こども]', note: '元気[げんき] adalah Kata Sifat-な, jadi butuh な sebelum kata benda.' },
      collocations: [{ ja: 'お元気[げんき]ですか', translation: 'apa kabar?' }, { ja: '元気[げんき]な声[こえ]', translation: 'suara yang bersemangat' }],
    },
    en: {
      usage: 'Healthy, energetic, in good spirits (**na-adjective**). Familiar from the greeting お元気[げんき]ですか (How are you?).',
      trap: { wrong: '元気[げんき]子供[こども]', right: '元気[げんき]な子供[こども]', note: '元気[げんき] is a na-adjective and requires な before nouns.' },
      collocations: [{ ja: 'お元気[げんき]ですか', translation: 'how are you?' }, { ja: '元気[げんき]な声[こえ]', translation: 'a lively voice' }],
    },
  },
  '便利': {
    id: {
      usage: 'Praktis / mudah dijangkau / nyaman digunakan (**Kata Sifat-な**). Lawan katanya 不便[ふべん].',
      trap: { wrong: '便利[べんり]駅[えき]', right: '便利[べんり]な駅[えき]', note: '便利[べんり] adalah Kata Sifat-な — tambahkan な sebelum kata benda.' },
      collocations: [{ ja: '便利[べんり]な場所[ばしょ]', translation: 'lokasi yang strategis/praktis' }, { ja: '生活[せいかつ]に便利[べんり]', translation: 'praktis untuk kehidupan sehari-hari' }],
    },
    en: {
      usage: 'Convenient / handy (**na-adjective**). Opposite of 不便[ふべん].',
      trap: { wrong: '便利[べんり]駅[えき]', right: '便利[べんり]な駅[えき]', note: '便利[べんり] is a na-adjective — use な before nouns.' },
      collocations: [{ ja: '便利[べんり]な場所[ばしょ]', translation: 'a convenient location' }, { ja: '生活[せいかつ]に便利[べんり]', translation: 'convenient for daily life' }],
    },
  },
  '良い': {
    id: {
      usage: 'Baik / bagus (Kata Sifat-い tidak beraturan). Dalam bentuk dasar diucapkan いい, tetapi **semua konjugasinya kembali ke pangkal よ**: よくない (negatif), よかった (lampau), よくなかった (negatif lampau).',
      trap: { wrong: 'いくない / いかった', right: 'よくない / よかった', note: 'Pangkal いい TIDAK pernah dikonjugasikan! Selalu gunakan よ untuk negatif & lampau.' },
      collocations: [{ ja: 'いい天気[てんき]', translation: 'cuaca yang bagus' }, { ja: '体[からだ]にいい', translation: 'baik bagi kesehatan tubuh' }],
    },
    en: {
      usage: 'Good (irregular i-adjective). Spoken as いい in plain non-past, but **all inflected forms revert to よ**: よくない, よかった, よくなかった.',
      trap: { wrong: 'いくない / いかった', right: 'よくない / よかった', note: 'Never conjugate いい! Always switch to the よ stem for negative and past forms.' },
      collocations: [{ ja: 'いい天気[てんき]', translation: 'nice weather' }, { ja: '体[からだ]にいい', translation: 'good for your health' }],
    },
  },
  // U12 Friends fix (replacing leaked family template + semicolon translations!)
  '友達': {
    id: {
      usage: 'Sebutan umum dan paling lazim untuk "teman" (baik teman sekolah, kuliah, maupun bermain).',
      nuance: [
        { compareTerm: '親友[しんゆう]', diff: '親友[しんゆう] jauh lebih dekat ("sahabat karib").' },
        { compareTerm: '仲間[なかま]', diff: '仲間[なかま] menekankan kebersamaan dalam satu tim, klub, atau tujuan bersama.' },
      ],
      collocations: [{ ja: '友達[ともだち]と遊[あそ]ぶ', translation: 'bermain bersama teman' }, { ja: '友達[ともだち]ができる', translation: 'mendapat teman baru' }],
      fixedEx0: { context: 'Sehari-hari', ja: '週末[しゅうまつ]に友達[ともだち]と映画[えいが]を見[み]に行[い]きます。', translation: 'Akhir pekan saya pergi menonton film bersama teman.' },
    },
    en: {
      usage: 'The standard everyday word for "friend" (school, college, or personal friends).',
      nuance: [
        { compareTerm: '親友[しんゆう]', diff: '親友[しんゆう] means a much closer "best friend / confidant".' },
        { compareTerm: '仲間[なかま]', diff: '仲間[なかま] emphasizes teammates or companions sharing a group/goal.' },
      ],
      collocations: [{ ja: '友達[ともだち]と遊[あそ]ぶ', translation: 'to hang out with friends' }, { ja: '友達[ともだち]ができる', translation: 'to make friends' }],
      fixedEx0: { context: 'Everyday', ja: '週末[しゅうまつ]に友達[ともだち]と映画[えいが]を見[み]に行[い]きます。', translation: 'I am going to see a movie with a friend this weekend.' },
    },
  },
  '親友': {
    id: {
      usage: 'Sahabat dekat / sahabat karib yang sangat dipercaya dan sudah saling mengenal mendalam (親 akrab + 友 teman).',
      nuance: [{ compareTerm: '友達[ともだち]', diff: '友達[ともだち] mencakup semua teman biasa, sedangkan 親友[しんゆう] khusus sahabat terbaik.' }],
      collocations: [{ ja: '一番[いちばん]の親友[しんゆう]', translation: 'sahabat terbaik' }, { ja: '親友[しんゆう]に相談[そうだん]する', translation: 'curhat/berkonsultasi dengan sahabat' }],
      fixedEx0: { context: 'Hubungan dekat', ja: '困[こま]った時[とき]はいつも親友[しんゆう]に相談[そうだん]します。', translation: 'Saat kesulitan, saya selalu berkonsultasi dengan sahabat saya.' },
    },
    en: {
      usage: 'A close friend or best friend whom you deeply trust (親 close + 友 friend).',
      nuance: [{ compareTerm: '友達[ともだち]', diff: '友達[ともだち] covers all friends, whereas 親友[しんゆう] is reserved for your closest friend.' }],
      collocations: [{ ja: '一番[いちばん]の親友[しんゆう]', translation: 'closest friend' }, { ja: '親友[しんゆう]に相談[そうだん]する', translation: 'to confide in a best friend' }],
      fixedEx0: { context: 'Close bond', ja: '困[こま]った時[とき]はいつも親友[しんゆう]に相談[そうだん]します。', translation: 'Whenever I am in trouble, I always talk to my best friend.' },
    },
  },
  '仲間': {
    id: {
      usage: 'Rekan satu kelompok, satu tim, atau teman seperjuangan yang berbagi aktivitas, hobi, atau tujuan yang sama.',
      nuance: [{ compareTerm: '友達[ともだち]', diff: '仲間[なかま] menyoroti keanggotaan dalam kelompok/tim yang sama (mis. tim olahraga, rekan kerja).' }],
      collocations: [{ ja: 'チームの仲間[なかま]', translation: 'rekan satu tim' }, { ja: '仲間[なかま]に入[はい]る', translation: 'bergabung ke dalam kelompok' }],
      fixedEx0: { context: 'Tim & klub', ja: 'サッカーの仲間[なかま]と毎週[まいしゅう]練習[れんしゅう]しています。', translation: 'Saya berlatih setiap minggu bersama rekan-rekan tim sepak bola.' },
    },
    en: {
      usage: 'Companion, teammate, or fellow member sharing the same club, team, or purpose.',
      nuance: [{ compareTerm: '友達[ともだち]', diff: '仲間[なかま] highlights belonging to the same team, circle, or shared pursuit.' }],
      collocations: [{ ja: 'チームの仲間[なかま]', translation: 'teammates' }, { ja: '仲間[なかま]に入[はい]る', translation: 'to join the group' }],
      fixedEx0: { context: 'Team & club', ja: 'サッカーの仲間[なかま]と毎週[まいしゅう]練習[れんしゅう]しています。', translation: 'I practice every week with my soccer teammates.' },
    },
  },
  '予定': {
    id: {
      usage: 'Rencana atau jadwal kegiatan yang sudah ditentukan sebelumnya.',
      collocations: [{ ja: '週末[しゅうまつ]の予定[よてい]', translation: 'rencana akhir pekan' }, { ja: '予定[よてい]を立[た]てる', translation: 'menyusun jadwal' }],
      fixedEx0: { context: 'Jadwal', ja: '来週[らいしゅう]の予定[よてい]を手帳[てちょう]に書[か]きます。', translation: 'Saya mencatat jadwal minggu depan di buku agenda.' },
    },
    en: {
      usage: 'Schedule or plan arranged in advance.',
      collocations: [{ ja: '週末[しゅうまつ]の予定[よてい]', translation: 'weekend plans' }, { ja: '予定[よてい]を立[た]てる', translation: 'to make a schedule' }],
      fixedEx0: { context: 'Schedule', ja: '来週[らいしゅう]の予定[よてい]を手帳[てちょう]に書[か]きます。', translation: 'I write next week’s schedule in my planner.' },
    },
  },
  '絵': {
    id: {
      usage: 'Gambar atau lukisan. Kata kerja pasangannya adalah 描[か]く (menggambar/melukis): 絵[え]を描[か]く.',
      collocations: [{ ja: '絵[え]を描[か]く', translation: 'menggambar / melukis' }, { ja: 'きれいな絵[え]', translation: 'lukisan yang indah' }],
      fixedEx0: { context: 'Seni', ja: '壁[かべ]にきれいなお花[はな]の絵[え]がかかっています。', translation: 'Di dinding tergantung lukisan bunga yang indah.' },
    },
    en: {
      usage: 'Picture, drawing, or painting. Pairs with 描[か]く (to draw/paint): 絵[え]を描[か]く.',
      collocations: [{ ja: '絵[え]を描[か]く', translation: 'to draw/paint a picture' }, { ja: 'きれいな絵[え]', translation: 'a beautiful painting' }],
      fixedEx0: { context: 'Art', ja: '壁[かべ]にきれいなお花[はな]の絵[え]がかかっています。', translation: 'A lovely flower painting hangs on the wall.' },
    },
  },
  // High-value false friends & key contrasts
  '速い': {
    id: {
      usage: 'Cepat dalam hal kecepatan gerak (kereta, mobil, lari, mengetik). Bedakan kanjinya dengan 早[はや]い yang berarti dini/awal secara waktu!',
      nuance: [{ compareTerm: '早[はや]い', diff: '速[はや]い = cepat (kecepatan); 早[はや]い = pagi-pagi/awal (waktu).' }],
      collocations: [{ ja: '足[あし]が速[はや]い', translation: 'larinya cepat' }, { ja: '速[はや]い電車[でんしゃ]', translation: 'kereta yang cepat' }],
    },
    en: {
      usage: 'Fast in terms of speed (trains, running, typing). Distinguish from homonym 早[はや]い (early in time).',
      nuance: [{ compareTerm: '早[はや]い', diff: '速[はや]い = fast (speed); 早[はや]い = early (time).' }],
      collocations: [{ ja: '足[あし]が速[はや]い', translation: 'a fast runner' }, { ja: '速[はや]い電車[でんしゃ]', translation: 'a fast train' }],
    },
  },
  '暑い': {
    id: {
      usage: 'Panas khusus untuk cuaca, udara, atau suhu ruangan. Untuk benda atau minuman panas yang disentuh, gunakan 热/熱[あつ]い!',
      nuance: [{ compareTerm: '熱[あつ]い', diff: '暑[あつ]い = cuaca panas; 熱[あつ]い = benda/air panas saat disentuh.' }],
      collocations: [{ ja: '暑[あつ]い夏[なつ]', translation: 'musim panas yang terik' }, { ja: '今日[きょう]は暑[あつ]い', translation: 'hari ini panas' }],
    },
    en: {
      usage: 'Hot specifically for weather, air, or room temperature. For hot objects or drinks, use 熱[あつ]い.',
      nuance: [{ compareTerm: '熱[あつ]い', diff: '暑[あつ]い = hot weather; 熱[あつ]い = hot to the touch.' }],
      collocations: [{ ja: '暑[あつ]い夏[なつ]', translation: 'a hot summer' }, { ja: '今日[きょう]は暑[あつ]い', translation: 'it is hot today' }],
    },
  },
  '熱い': {
    id: {
      usage: 'Panas untuk benda, makanan, atau minuman yang disentuh/diminum (kopi panas, sup panas). Untuk cuaca gunakan 暑[あつ]い.',
      nuance: [{ compareTerm: '暑[あつ]い', diff: '熱[あつ]い = benda/makanan panas; 暑[あつ]い = cuaca panas.' }],
      collocations: [{ ja: '熱[あつ]いお茶[ちゃ]', translation: 'teh panas' }, { ja: '熱[あつ]いスープ', translation: 'sup panas' }],
    },
    en: {
      usage: 'Hot to the touch (hot coffee, soup, bath water). For weather, use 暑[あつ]い.',
      nuance: [{ compareTerm: '暑[あつ]い', diff: '熱[あつ]い = hot object/drink; 暑[あつ]い = hot weather.' }],
      collocations: [{ ja: '熱[あつ]いお茶[ちゃ]', translation: 'hot tea' }, { ja: '熱[あつ]いスープ', translation: 'hot soup' }],
    },
  },
  '寒い': {
    id: {
      usage: 'Dingin khusus untuk cuaca atau suhu udara. Untuk benda atau minuman dingin saat disentuh, gunakan 冷[つめ]たい.',
      nuance: [{ compareTerm: '冷[つめ]たい', diff: '寒[さむ]い = cuaca/udara dingin; 冷[つめ]たい = benda/minuman dingin.' }],
      collocations: [{ ja: '寒[さむ]い冬[ふゆ]', translation: 'musim dingin yang dingin' }, { ja: '朝[あさ]は寒[さむ]い', translation: 'pagi hari dingin' }],
    },
    en: {
      usage: 'Cold specifically for weather or air temperature. For cold objects or drinks, use 冷[つめ]たい.',
      nuance: [{ compareTerm: '冷[つめ]たい', diff: '寒[さむ]い = cold weather; 冷[つめ]たい = cold to the touch.' }],
      collocations: [{ ja: '寒[さむ]い冬[ふゆ]', translation: 'a cold winter' }, { ja: '朝[あさ]は寒[さむ]い', translation: 'mornings are cold' }],
    },
  },
  '冷たい': {
    id: {
      usage: 'Dingin untuk benda, air, atau minuman yang disentuh (es teh, tangan dingin). Untuk cuaca gunakan 寒[さむ]い.',
      nuance: [{ compareTerm: '寒[さむ]い', diff: '冷[つめ]たい = dingin saat disentuh; 寒[さむ]い = dingin secara cuaca.' }],
      collocations: [{ ja: '冷[つめ]たい水[みず]', translation: 'air dingin' }, { ja: '冷[つめ]たい風[かぜ]', translation: 'angin dingin yang terasa di kulit' }],
    },
    en: {
      usage: 'Cold to the touch (iced water, cold hands). For weather, use 寒[さむ]い.',
      nuance: [{ compareTerm: '寒[さむ]い', diff: '冷[つめ]たい = cold to touch; 寒[さむ]い = cold weather.' }],
      collocations: [{ ja: '冷[つめ]たい水[みず]', translation: 'cold water' }, { ja: '冷[つめ]たいジュース', translation: 'cold juice' }],
    },
  },
  '易しい': {
    id: {
      usage: 'Mudah / gampang (soal, buku, penjelasan). Bacaannya sama persis dengan 優[やさ]しい (baik hati) — bedakan lewat kanji dan konteks!',
      nuance: [{ compareTerm: '優[やさ]しい', diff: '易[やさ]しい = mudah (lawan 難[むずか]しい); 優[やさ]しい = ramah/baik hati (untuk sifat orang).' }],
      collocations: [{ ja: '易[やさ]しい問題[もんだい]', translation: 'soal yang mudah' }, { ja: '易[やさ]しい日本語[にほんご]', translation: 'bahasa Jepang sederhana' }],
    },
    en: {
      usage: 'Easy / simple (tests, books, explanations). Homonym of 優[やさ]しい (kind) — tell them apart by kanji and context.',
      nuance: [{ compareTerm: '優[やさ]しい', diff: '易[やさ]しい = easy (opposite of 難[むずか]しい); 優[やさ]しい = kind/gentle (personality).' }],
      collocations: [{ ja: '易[やさ]しい問題[もんだい]', translation: 'an easy question' }, { ja: '易[やさ]しい日本語[にほんご]', translation: 'simple Japanese' }],
    },
  },
  '優しい': {
    id: {
      usage: 'Baik hati, lembut, dan perhatian terhadap orang lain. Bacaannya sama dengan 易[やさ]しい (mudah), tetapi kanjinya berbeda.',
      nuance: [{ compareTerm: '易[やさ]しい', diff: '優[やさ]しい = baik hati (sifat orang); 易[やさ]しい = mudah (tingkat kesulitan).' }],
      collocations: [{ ja: '優[やさ]しい先生[せんせい]', translation: 'guru yang baik hati' }, { ja: '人[ひと]に優[やさ]しい', translation: 'ramah kepada orang lain' }],
    },
    en: {
      usage: 'Kind, gentle, and caring toward others. Same reading やさしい as 易[やさ]しい (easy), different kanji.',
      nuance: [{ compareTerm: '易[やさ]しい', diff: '優[やさ]しい = kind (people); 易[やさ]しい = easy (difficulty).' }],
      collocations: [{ ja: '優[やさ]しい先生[せんせい]', translation: 'a kind teacher' }, { ja: '人[ひと]に優[やさ]しい', translation: 'kind to others' }],
    },
  },
  'いる': {
    id: {
      usage: 'Ada / berada khusus untuk **makhluk hidup** (manusia dan hewan). Untuk benda mati dan tumbuhan gunakan ある.',
      nuance: [{ compareTerm: 'ある', diff: 'いる = makhluk hidup (orang/hewan); ある = benda mati/tempat/jadwal.' }],
      collocations: [{ ja: '部屋[へや]に猫[ねこ]がいる', translation: 'di kamar ada kucing' }, { ja: '兄[あに]が一人[ひとり]いる', translation: 'punya satu kakak laki-laki' }],
    },
    en: {
      usage: 'To exist / be located — used specifically for **animate beings** (people and animals). For inanimate things, use ある.',
      nuance: [{ compareTerm: 'ある', diff: 'いる = people & animals; ある = inanimate objects, places, & events.' }],
      collocations: [{ ja: '部屋[へや]に猫[ねこ]がいる', translation: 'there is a cat in the room' }, { ja: '兄[あに]が一人[ひとり]いる', translation: 'to have one older brother' }],
    },
  },
  'ある': {
    id: {
      usage: 'Ada / memiliki khusus untuk **benda mati, tempat, tanaman, atau jadwal**. Negatif bentuk biasa tidak beraturan: ない (bukan あらない!).',
      trap: { wrong: 'あらない', right: 'ない（sopan: ありません）', note: 'Bentuk negatif biasa dari ある adalah ない.' },
      nuance: [{ compareTerm: 'いる', diff: 'ある = benda mati/acara; いる = manusia & hewan.' }],
      collocations: [{ ja: '机[つくえ]の上[うえ]に本[ほん]がある', translation: 'di atas meja ada buku' }, { ja: '時間[じかん]がある', translation: 'punya waktu' }],
    },
    en: {
      usage: 'To exist / have — used for **inanimate objects, places, plants, and events**. Irregular plain negative: ない (never あらない).',
      trap: { wrong: 'あらない', right: 'ない（polite: ありません）', note: 'The plain negative of ある is uniquely ない.' },
      nuance: [{ compareTerm: 'いる', diff: 'ある = objects & events; いる = people & animals.' }],
      collocations: [{ ja: '机[つくえ]の上[うえ]に本[ほん]がある', translation: 'there is a book on the desk' }, { ja: '時間[じかん]がある', translation: 'to have time' }],
    },
  },
  '借りる': {
    id: {
      usage: 'Meminjam sesuatu dari orang lain (Golongan 2: 借[か]ります / 借[か]りて). Pemberi pinjaman ditandai partikel に atau から. Lawan katanya 貸[か]す (meminjamkan).',
      nuance: [{ compareTerm: '貸[か]す', diff: '借[か]りる = meminjam (menerima); 貸[か]す = meminjamkan (memberi).' }],
      collocations: [{ ja: '図書館[としょかん]で本[ほん]を借[か]りる', translation: 'meminjam buku di perpustakaan' }, { ja: '友達[ともだち]に傘[かさ]を借[か]りる', translation: 'meminjam payung dari teman' }],
    },
    en: {
      usage: 'To borrow something (Group 2: 借[か]ります / 借[か]りて). Marks the lender with に or から. Opposite of 貸[か]す (to lend).',
      nuance: [{ compareTerm: '貸[か]す', diff: '借[か]りる = borrow (receive); 貸[か]す = lend (give).' }],
      collocations: [{ ja: '図書館[としょかん]で本[ほん]を借[か]りる', translation: 'to borrow a book from the library' }, { ja: '友達[ともだち]に傘[かさ]を借[か]りる', translation: 'to borrow an umbrella from a friend' }],
    },
  },
  '貸す': {
    id: {
      usage: 'Meminjamkan sesuatu kepada orang lain (Golongan 1: 貸[か]します / 貸[か]して). Penerima ditandai partikel に. Lawan katanya 借[か]りる.',
      nuance: [{ compareTerm: '借[か]りる', diff: '貸[か]す = meminjamkan kepada orang lain; 借[か]りる = meminjam dari orang lain.' }],
      collocations: [{ ja: '友達[ともだち]にペンを貸[か]す', translation: 'meminjamkan pena ke teman' }, { ja: '本[ほん]を貸[か]してください', translation: 'tolong pinjamkan buku' }],
    },
    en: {
      usage: 'To lend something to someone (Group 1: 貸[か]します / 貸[か]して). Marks the recipient with に. Opposite of 借[か]りる.',
      nuance: [{ compareTerm: '借[か]りる', diff: '貸[か]す = lend to someone; 借[か]りる = borrow from someone.' }],
      collocations: [{ ja: '友達[ともだち]にペンを貸[か]す', translation: 'to lend a pen to a friend' }, { ja: '本[ほん]を貸[か]してください', translation: 'please lend me the book' }],
    },
  },
  'あまり': {
    id: {
      usage: 'Adverbia "tidak terlalu / jarang" yang **wajib berpasangan dengan predikat negatif** (あまり〜ない / あまり〜ません).',
      trap: { wrong: 'あまりテレビを見[み]ます。', right: 'あまりテレビを見[み]ません。', note: 'Di level N5, あまり selalu ditutup bentuk negatif (〜ません / 〜くない / 〜じゃない).' },
      collocations: [{ ja: 'あまり高[たか]くない', translation: 'tidak terlalu mahal' }, { ja: 'あまり食[た]べません', translation: 'tidak terlalu banyak makan' }],
    },
    en: {
      usage: 'Adverb meaning "not very / not often" that **must pair with a negative predicate** (あまり〜ない / あまり〜ません).',
      trap: { wrong: 'あまりテレビを見[み]ます。', right: 'あまりテレビを見[み]ません。', note: 'At N5 level, あまり always closes with a negative verb or adjective.' },
      collocations: [{ ja: 'あまり高[たか]くない', translation: 'not very expensive' }, { ja: 'あまり食[た]べません', translation: 'do not eat much' }],
    },
  },
  '全然': {
    id: {
      usage: 'Adverbia penguat "sama sekali tidak" yang dalam kaidah baku **wajib berpasangan dengan bentuk negatif** (全然[ぜんぜん]〜ない).',
      trap: { wrong: '全然[ぜんぜん]わかります。', right: '全然[ぜんぜん]わかりません。', note: 'Dalam bahasa Jepang baku dan ujian JLPT, 全然[ぜんぜん] selalu diikuti predikat negatif.' },
      collocations: [{ ja: '全然[ぜんぜん]分[わ]かりません', translation: 'sama sekali tidak mengerti' }, { ja: '全然[ぜんぜん]寒[さむ]くない', translation: 'sama sekali tidak dingin' }],
    },
    en: {
      usage: 'Emphatic adverb meaning "not at all" that **pairs with a negative predicate** in standard Japanese and JLPT exams.',
      trap: { wrong: '全然[ぜんぜん]わかります。', right: '全然[ぜんぜん]わかりません。', note: 'In standard usage and JLPT tests, always pair 全然[ぜんぜん] with a negative ending.' },
      collocations: [{ ja: '全然[ぜんぜん]分[わ]かりません', translation: 'do not understand at all' }, { ja: '全然[ぜんぜん]寒[さむ]くない', translation: 'not cold at all' }],
    },
  },
  '薬': {
    id: {
      usage: 'Obat. Dalam bahasa Jepang, kata kerja untuk mengonsumsi obat adalah **飲[の]む (minum)**, bahkan untuk tablet/pil!',
      trap: { wrong: '薬[くすり]を食[た]べます。', right: '薬[くすり]を飲[の]みます。', note: 'Obat selalu menggunakan 飲[の]む, tidak pernah 食[た]べる.' },
      collocations: [{ ja: '薬[くすり]を飲[の]む', translation: 'minum obat' }, { ja: '風邪[かぜ]の薬[くすり]', translation: 'obat flu' }],
    },
    en: {
      usage: 'Medicine. Japanese always pairs medicine with **飲[の]む (to drink/take)**, even for tablets or pills.',
      trap: { wrong: '薬[くすり]を食[た]べます。', right: '薬[くすり]を飲[の]みます。', note: 'Always say 薬[くすり]を飲[の]む, never 食[た]べる.' },
      collocations: [{ ja: '薬[くすり]を飲[の]む', translation: 'to take medicine' }, { ja: '風邪[かぜ]の薬[くすり]', translation: 'cold medicine' }],
    },
  },
  // Family Uchi-Soto pairs (U06)
  '父': {
    id: {
      usage: 'Ayah saya sendiri (sebutan rendah hati saat berbicara kepada orang di luar keluarga). Untuk menyebut ayah orang lain atau memanggil ayah langsung, gunakan お父[とう]さん.',
      nuance: [{ compareTerm: 'お父[とう]さん', diff: '父[ちち] = ayah sendiri ke orang luar; お父[とう]さん = ayah orang lain atau panggilan langsung.' }],
      collocations: [{ ja: '父[ちち]は会社員[かいしゃいん]です', translation: 'ayah saya pegawai perusahaan' }],
    },
    en: {
      usage: 'My own father (humble in-group term when speaking to outsiders). Use お父[とう]さん for someone else’s father or when calling your dad.',
      nuance: [{ compareTerm: 'お父[とう]さん', diff: '父[ちち] = own father to outsiders; お父[とう]さん = someone else’s father or direct address.' }],
      collocations: [{ ja: '父[ちち]は会社員[かいしゃいん]です', translation: 'my father is a company employee' }],
    },
  },
  '母': {
    id: {
      usage: 'Ibu saya sendiri (sebutan rendah hati ke orang luar). Untuk ibu orang lain atau panggilan langsung di rumah gunakan お母[かあ]さん.',
      nuance: [{ compareTerm: 'お母[かあ]さん', diff: '母[はは] = ibu sendiri ke orang luar; お母[かあ]さん = ibu orang lain atau panggilan langsung.' }],
      collocations: [{ ja: '母[はは]の料理[りょうり]', translation: 'masakan ibu saya' }],
    },
    en: {
      usage: 'My own mother (humble in-group term to outsiders). Use お母[かあ]さん for another’s mother or when calling your mom.',
      nuance: [{ compareTerm: 'お母[かあ]さん', diff: '母[はは] = own mother to outsiders; お母[かあ]さん = someone else’s mother or direct address.' }],
      collocations: [{ ja: '母[はは]の料理[りょうり]', translation: 'my mother’s cooking' }],
    },
  },
  'お父さん': {
    id: {
      usage: 'Ayah orang lain (sebutan hormat) atau panggilan langsung kepada ayah sendiri di rumah. Saat memperkenalkan ayah sendiri ke orang luar, ganti dengan 父[ちち].',
      nuance: [{ compareTerm: '父[ちち]', diff: 'Gunakan 父[ちち] saat membicarakan ayah sendiri di hadapan orang luar/resmi.' }],
      collocations: [{ ja: '田中[たなか]さんのお父[とう]さん', translation: 'ayahnya Tanaka' }],
    },
    en: {
      usage: 'Someone else’s father (polite) or direct address to your own dad. Switch to 父[ちち] when talking about your father to outsiders.',
      nuance: [{ compareTerm: '父[ちち]', diff: 'Use 父[ちち] when referring to your own father in polite/formal speech.' }],
      collocations: [{ ja: '田中[たなか]さんのお父[とう]さん', translation: 'Tanaka’s father' }],
    },
  },
  'お母さん': {
    id: {
      usage: 'Ibu orang lain (sebutan hormat) atau panggilan langsung kepada ibu sendiri. Saat menyebut ibu sendiri ke orang luar, gunakan 母[はは].',
      nuance: [{ compareTerm: '母[はは]', diff: 'Gunakan 母[はは] saat menyebut ibu sendiri kepada orang lain.' }],
      collocations: [{ ja: 'リナさんのお母[かあ]さん', translation: 'ibunya Rina' }],
    },
    en: {
      usage: 'Someone else’s mother (polite) or direct address to your own mom. Switch to 母[はは] when referring to your mother to outsiders.',
      nuance: [{ compareTerm: '母[はは]', diff: 'Use 母[はは] when speaking about your own mother to outsiders.' }],
      collocations: [{ ja: 'リナさんのお母[かあ]さん', translation: 'Rina’s mother' }],
    },
  },
  'おじいさん': {
    id: {
      usage: 'Kakek (orang lain atau panggilan langsung) maupun pria lanjut usia. Perhatikan vokal panjang い — jangan tertukar dengan おじさん (paman)!',
      trap: { wrong: 'おじさん（paman）', right: 'おじいさん（kakek）', note: 'Satu huruf い tambahan mengubah arti dari "paman" (おじさん) menjadi "kakek" (おじいさん)!' },
      collocations: [{ ja: '優[やさ]しいおじいさん', translation: 'kakek yang baik hati' }],
    },
    en: {
      usage: 'Grandfather (someone else’s or direct address) or elderly man. Watch the long vowel い so you do not confuse it with おじさん (uncle).',
      trap: { wrong: 'おじさん（uncle）', right: 'おじいさん（grandfather）', note: 'One extra い turns "uncle" (おじさん) into "grandfather" (おじいさん)!' },
      collocations: [{ ja: '優[やさ]しいおじいさん', translation: 'a kind grandfather' }],
    },
  },
  'おばあさん': {
    id: {
      usage: 'Nenek (orang lain atau panggilan langsung) maupun wanita lanjut usia. Perhatikan vokal panjang あ — jangan tertukar dengan おばさん (bibi)!',
      trap: { wrong: 'おばさん（bibi）', right: 'おばあさん（nenek）', note: 'Satu huruf あ tambahan mengubah arti dari "bibi" (おばさん) menjadi "nenek" (おばあさん)!' },
      collocations: [{ ja: '元気[げんき]なおばあさん', translation: 'nenek yang bugar' }],
    },
    en: {
      usage: 'Grandmother (someone else’s or direct address) or elderly woman. Watch the long vowel あ so you do not confuse it with おばさん (aunt).',
      trap: { wrong: 'おばさん（aunt）', right: 'おばあさん（grandmother）', note: 'One extra あ turns "aunt" (おばさん) into "grandmother" (おばあさん)!' },
      collocations: [{ ja: '元気[げんき]なおばあさん', translation: 'an energetic grandmother' }],
    },
  },
  // High-value N4 contrasts
  'おかげ': {
    id: {
      usage: 'Menyatakan sebab yang membawa **hasil positif/rasa syukur** ("berkat ~"). Berlawanan langsung dengan せい ("gara-gara ~" untuk hasil buruk).',
      nuance: [{ compareTerm: 'せい', diff: 'おかげで = berkat (hasil baik); せいで = gara-gara (hasil buruk).' }],
      collocations: [{ ja: '先生[せんせい]のおかげで', translation: 'berkat guru' }, { ja: 'おかげさまで', translation: 'berkat doa/bantuan Anda (puji syukur)' }],
    },
    en: {
      usage: 'Credits a cause for a **positive outcome** ("thanks to ~"). Direct opposite of せい ("because of / fault of ~" for negative outcomes).',
      nuance: [{ compareTerm: 'せい', diff: 'おかげで = thanks to (good result); せいで = due to / fault of (bad result).' }],
      collocations: [{ ja: '先生[せんせい]のおかげで', translation: 'thanks to the teacher' }, { ja: 'おかげさまで', translation: 'thanks to you (doing well)' }],
    },
  },
  'せい': {
    id: {
      usage: 'Menyatakan penyebab **hasil buruk/tidak diinginkan** ("gara-gara ~"). Lawan dari おかげ.',
      trap: { wrong: '先生[せんせい]のせいで合格[ごうかく]しました。', right: '先生[せんせい]のおかげで合格[ごうかく]しました。', note: 'Jangan memakai せい untuk hasil baik atau ucapan terima kasih!' },
      nuance: [{ compareTerm: 'おかげ', diff: 'せい = menyalahkan penyebab hasil buruk; おかげ = berterima kasih atas hasil baik.' }],
      collocations: [{ ja: '雨[あめ]のせいで', translation: 'gara-gara hujan' }, { ja: '寝坊[ねぼう]したせいで', translation: 'gara-gara kesiangan' }],
    },
    en: {
      usage: 'Blames a cause for an **unwelcome outcome** ("because of / fault of ~"). Opposite of おかげ.',
      trap: { wrong: '先生[せんせい]のせいで合格[ごうかく]しました。', right: '先生[せんせい]のおかげで合格[ごうかく]しました。', note: 'Never use せい for positive results or gratitude — use おかげ.' },
      nuance: [{ compareTerm: 'おかげ', diff: 'せい = negative blame; おかげ = positive gratitude.' }],
      collocations: [{ ja: '雨[あめ]のせいで', translation: 'because of the rain' }, { ja: '寝坊[ねぼう]したせいで', translation: 'because of oversleeping' }],
    },
  },
  'きちんと': {
    id: {
      usage: 'Melakukan sesuatu dengan rapi, tertib, dan sesuai aturan. Sedikit lebih sopan dan baku dibanding ちゃんと.',
      nuance: [{ compareTerm: 'ちゃんと', diff: 'Maknanya sangat dekat; ちゃんと lebih akrab dalam percakapan santai, sedangkan きちんと lebih rapi/formal.' }],
      collocations: [{ ja: 'きちんと並[なら]べる', translation: 'menata dengan rapi' }, { ja: 'きちんと挨拶[あいさつ]する', translation: 'menyapa dengan sopan dan benar' }],
    },
    en: {
      usage: 'Neatly, properly, and in good order. Slightly more formal and polite than ちゃんと.',
      nuance: [{ compareTerm: 'ちゃんと', diff: 'Closely overlapping; ちゃんと feels casual/conversational while きちんと sounds neater and more formal.' }],
      collocations: [{ ja: 'きちんと並[なら]べる', translation: 'to arrange neatly' }, { ja: 'きちんと挨拶[あいさつ]する', translation: 'to greet properly' }],
    },
  },
  'ちゃんと': {
    id: {
      usage: 'Dengan benar, beres, atau sungguh-sungguh dalam percakapan sehari-hari yang akrab.',
      nuance: [{ compareTerm: 'きちんと', diff: 'ちゃんと akrab/lisan; di situasi resmi atau ke atasan gunakan きちんと.' }],
      collocations: [{ ja: 'ちゃんと確認[かくにん]する', translation: 'memastikan dengan benar' }, { ja: 'ちゃんと食[た]べる', translation: 'makan dengan benar/teratur' }],
    },
    en: {
      usage: 'Properly, thoroughly, or reliably in warm everyday conversation.',
      nuance: [{ compareTerm: 'きちんと', diff: 'ちゃんと is conversational; switch to きちんと in formal settings.' }],
      collocations: [{ ja: 'ちゃんと確認[かくにん]する', translation: 'to check properly' }, { ja: 'ちゃんと食[た]べる', translation: 'to eat properly' }],
    },
  },
};
