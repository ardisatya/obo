import { MONDAI_LABELS, makeSections } from '../shared.mjs';

export default {
  id: 'N3-FULL-02',
  format: 'full',
  title: { id: 'Simulasi Penuh JLPT N3 · Paket 02', en: 'JLPT N3 Full Mock Exam · Pack 02' },
  subtitle: {
    id: 'Format resmi JLPT N3 · 140 menit (30 + 70 + 40 mnt) · 64 soal',
    en: 'Official JLPT N3 format · 140 min (30 + 70 + 40 min) · 64 questions',
  },
  summary: {
    id: 'Paket ujian penuh kedua JLPT N3 berdurasi 140 menit dengan tema kerja jarak jauh, budaya kota, sains populer, serta 5 Mondai 聴解 resmi termasuk 概要理解 dan 発話表現.',
    en: 'Second official 140-minute JLPT N3 full mock exam featuring remote work, urban life, popular science passages, and all 5 official Listening Mondai including Gist and Utterance Expressions.',
  },
  sections: makeSections({ mojiSec: 30 * 60, bunpouSec: 70 * 60, choukaiSec: 40 * 60, level: 'N3' }),
  clozePassages: [
    {
      id: 'N3-F02-CLZ1',
      title: 'コラム：在宅[ざいたく]勤務[きんむ]と休憩[きゅうけい]の取[と]り方[かた]',
      intro: '次の文章を読んで、【1】から【4】の中に入る最もよいものを一つ選んでください。',
      paragraphs: [
        '在宅[ざいたく]勤務[きんむ]が広[ひろ]がり、通勤[つうきん]時間[じかん]がなくなった分[ぶん]、朝[あさ]のゆとりが生[う]まれた人[ひと]は多[おお]い。しかし、自宅[じたく]で働[はたら]く場合[ばあい]、仕事[しごと]と休[やす]みの区別[くべつ]がつきにくく、つい長[なが]く働[はたら]きすぎて【1】。',
        '会社[かいしゃ]にいれば、同僚[どうりょう]と昼食[ちゅうしょく]に出[で]かけたり、移動[いどう]中[ちゅう]に気分[きぶん]を変[か]えたりできる。それ【2】、家[いえ]ではパソコンの前[まえ]に座[すわ]ったまま何時間[なんじかん]も過[す]ごしてしまうことが少[すく]なくない。',
        'そこで専門[せんもん]家[か]は、一時間[いちじかん]ごと【3】タイマーをかけ、数分[すうふん]だけでも立[た]ち上[あ]がって背伸[せの]びをすることを勧[すす]めている。短[みじか]い休憩[きゅうけい]を意識的[いしきてき]に入[い]れる【4】、かえって集中力[しゅうちゅうりょく]が長続[ながつづ]きするそうだ。',
      ],
      fullTranslation: {
        id: 'Kerja dari rumah memberi kelonggaran pagi tanpa komuter, tetapi batas kerja dan istirahat sering kabur sehingga orang cenderung bekerja terlalu lama. Di kantor kita bisa makan siang bersama rekan atau berganti suasana saat berpindah tempat; sebaliknya di rumah banyak yang duduk berjam-jam di depan laptop. Karena itu pakar menyarankan menyetel timer tiap jam untuk berdiri dan meregangkan badan sejenak. Dengan menyisipkan jeda singkat secara sadar, konsentrasi justru bertahan lebih lama.',
        en: 'Remote work saves commuting time, yet blurring work and rest makes people prone to overworking. At an office you go to lunch with coworkers or change scenery, whereas at home many stay glued to a screen for hours. Experts therefore recommend setting an hourly timer to stand up and stretch briefly. Taking intentional short breaks actually sustains focus longer.',
      },
    },
  ],
  readingPassages: [
    {
      id: 'N3-F02-RD1',
      kind: 'short',
      title: 'お知らせ：駅[えき]コインロッカーの利用[りよう]停止[ていし]について',
      documentLabel: '駅掲示',
      header: { from: 'ひかり駅[えき] 駅長[えきちょう]', date: '9月[がつ]1日[ついたち]' },
      blocks: [
        {
          type: 'paragraph',
          sentences: [
            { id: 's1', ja: '改修[かいしゅう]工事[こうじ]のため、東口[ひがしぐち]のコインロッカーは9月[がつ]15日[じゅうごにち]から9月[がつ]20日[はつか]まで利用[りよう]できません。', translation: { id: 'Karena renovasi, loker koin Pintu Timur tidak dapat digunakan mulai 15 hingga 20 September.', en: 'Due to renovation, East Exit coin lockers are unavailable from September 15 to 20.' } },
            { id: 's2', ja: 'すでにお荷物[にもつ]を預[あず]けている方[かた]は、9月[がつ]14日[じゅうよっか]午後[ごご]9時[じ]までに必[かなら]ずお引[ひ]き取[と]りください。', translation: { id: 'Bagi yang sudah menitipkan barang, harap ambil paling lambat 14 September pukul 21:00.', en: 'If you have items stored, please retrieve them by 9:00 PM on September 14.' } },
            { id: 's3', ja: '工事[こうじ]期間[きかん]中[ちゅう]は、西口[にしぐち]のロッカーまたは改札[かいさつ]横[よこ]の手荷物[てにもつ]一時[いちじ]預[あず]かり所[じょ]をご利用[りよう]ください。', translation: { id: 'Selama masa renovasi, harap gunakan loker Pintu Barat atau penitipan barang sementara di samping gerbang tiket.', en: 'During the work, please use West Exit lockers or the temporary baggage counter next to the ticket gate.' } },
          ],
        },
      ],
      glossary: [{ term: '引き取る', reading: 'ひきとる', meaning: { id: 'mengambil kembali barang titipan', en: 'to pick up / reclaim' } }],
      fullTranslation: {
        id: 'Loker koin Pintu Timur tutup 15–20 September karena renovasi. Barang yang sudah dititipkan wajib diambil sebelum 14 September pukul 21:00. Selama renovasi gunakan loker Pintu Barat atau penitipan dekat gerbang tiket.',
        en: 'East Exit lockers closed Sep 15–20 for renovation. Reclaim stored items by Sep 14 at 9:00 PM. Use West Exit lockers or the baggage counter beside the ticket gate meanwhile.',
      },
    },
    {
      id: 'N3-F02-RD2',
      kind: 'short',
      title: 'メール：資料[しりょう]の修正[しゅうせい]依頼[いらい]',
      documentLabel: 'メール',
      header: { to: '中村[なかむら]さん', from: '企画課[きかくか] 高橋[たかはし]' },
      blocks: [
        {
          type: 'paragraph',
          sentences: [
            { id: 's1', ja: '先[さき]ほど送[おく]っていただいた新商品[しんしょうひん]のパンフレット案[あん]、さっそく拝見[はいけん]しました。', translation: { id: 'Draf brosur produk baru yang baru saja Anda kirim sudah segera saya lihat.', en: 'I reviewed the new product brochure draft you just sent.' } },
            { id: 's2', ja: '全体的[ぜんたいてき]に写真[しゃしん]も明[あか]るく見[み]やすいのですが、3ページ目[め]の発売[はつばい]日[び]が「10月[がつ]5日[いつか]」になっていました。正[ただ]しくは「10月[がつ]12日[じゅうににち]」ですので修正[しゅうせい]をお願[ねが]いします。', translation: { id: 'Secara keseluruhan foto cerah dan mudah dibaca, tetapi tanggal rilis di halaman 3 tertulis 5 Oktober. Yang benar adalah 12 Oktober, mohon diperbaiki.', en: 'Overall the photos are bright and clear, but page 3 lists the launch date as Oct 5; please correct it to Oct 12.' } },
            { id: 's3', ja: '印刷[いんさつ]会社[がいしゃ]への入稿[にゅうこう]が明日[あした]の夕方[ゆうがた]なので、明日[あした]の正午[しょうご]までに最終版[さいしゅうばん]を送[おく]っていただけると助[たす]かります。', translation: { id: 'Karena pengiriman ke percetakan besok sore, mohon kirim versi final paling lambat besok pukul 12:00 siang.', en: 'Since we submit to the printer tomorrow evening, please send the final version by noon tomorrow.' } },
          ],
        },
      ],
      glossary: [{ term: '入稿', reading: 'にゅうこう', meaning: { id: 'menyerahkan naskah/file final ke percetakan', en: 'submitting copy to the printer' } }],
      fullTranslation: {
        id: 'Draf brosur sudah bagus, namun tanggal rilis halaman 3 salah (tertulis 5 Okt, seharusnya 12 Okt). Mohon kirim versi final besok sebelum jam 12:00 siang karena masuk percetakan besok sore.',
        en: 'Brochure draft looks great, except page 3 says Oct 5 instead of Oct 12. Please send the corrected final version by noon tomorrow before printer submission.',
      },
    },
    {
      id: 'N3-F02-RD3',
      kind: 'medium',
      title: 'エッセイ：雨[あめ]の音[おと]と集中力[しゅうちゅうりょく]',
      documentLabel: 'エッセイ',
      blocks: [
        {
          type: 'paragraph',
          sentences: [
            { id: 's1', ja: '雨[あめ]の日[ひ]は外出[がいしゅつ]するのがおっくうになりがちだが、私[わたし]は実[じつ]は雨[あめ]の午後[ごご]に勉強[べんきょう]するのが好[す]きだ。', translation: { id: 'Hari hujan sering membuat malas keluar rumah, tetapi saya sebenarnya suka belajar pada sore hari yang hujan.', en: 'Rainy days often make going out feel bothersome, yet I actually love studying on rainy afternoons.' } },
            { id: 's2', ja: '窓[まど]をたたく一定[いってい]のリズムの雨音[あまおと]が、外[そと]の車[くるま]の音[おと]や人[ひと]の話し声[はなしごえ]をやわらかく包[つつ]み込[こ]んでくれるからだ。', translation: { id: 'Karena irama teratur bunyi hujan di jendela menyamarkan suara mobil dan obrolan di luar dengan lembut.', en: 'The steady rhythm of rain tapping the window gently masks traffic noise and voices outside.' } },
          ],
        },
        {
          type: 'paragraph',
          sentences: [
            { id: 's3', ja: '完全[かんぜん]な無音[むおん]の部屋[へや]だと、かえって時計[とけい]の針[はり]の音[おと]や少[すこ]しの物音[ものおと]が気[き]になることがある。', translation: { id: 'Di ruangan yang hening total, justru bunyi jarum jam atau suara kecil mudah mengganggu perhatian.', en: 'In a completely silent room, even a ticking clock or slight rustle can become distracting.' } },
            { id: 's4', ja: '程[ほど]よい自然[しぜん]の音[おと]があることで、心[こころ]が落[お]ち着[つ]き、本[ほん]の世界[せかい]へ自然[しぜん]に入[はい]り込[こ]めるのだと思[おも]う。', translation: { id: 'Keberadaan suara alam yang pas membuat hati tenang sehingga mudah larut dalam bacaan.', en: 'Having gentle natural background sound calms the mind and makes it easy to immerse in reading.' } },
          ],
        },
      ],
      glossary: [{ term: '無音', reading: 'むおん', meaning: { id: 'tanpa suara / hening total', en: 'complete silence' } }],
      fullTranslation: {
        id: 'Penulis menyukai belajar saat sore hujan karena irama hujan meredam kebisingan luar. Berbeda dengan ruangan hening total yang membuat suara kecil terasa mengganggu, suara alam yang pas membantu hati tenang dan fokus membaca.',
        en: 'The writer enjoys studying on rainy afternoons because steady rainfall softens outside noise, calming the mind better than absolute silence where tiny sounds distract.',
      },
    },
    {
      id: 'N3-F02-RD4',
      kind: 'long',
      title: '論説[ろんせつ]：駅前[えきまえ]の「歩[ある]ける広場[ひろば]」が町[まち]を変[か]える',
      documentLabel: '長文記事',
      blocks: [
        {
          type: 'paragraph',
          sentences: [
            { id: 's1', ja: 'かつて多[おお]くの地方[ちほう]都市[とし]では、車[くるま]の利便性[りべんせい]を高[たか]めるために、駅前[えきまえ]の道路[どうろ]を広[ひろ]げて駐車場[ちゅうしゃじょう]を増[ふ]やす整備[せいび]が優先[ゆうせん]されてきた。', translation: { id: 'Dahulu di banyak kota daerah, pembangunan memprioritaskan pelebaran jalan dan penambahan lahan parkir demi kemudahan mobil.', en: 'In the past, many regional cities prioritized widening roads and adding parking lots around stations for car convenience.' } },
            { id: 's2', ja: 'ところが近年[きんねん]、車[くるま]の通行[つうこう]を制限[せいげん]し、ベンチや緑[みどり]を配置[はいち]した「歩[ある]ける広場[ひろば]」へ作り変[かえ]える動[うご]きが全国[ぜんこく]で広[ひろ]がっている。', translation: { id: 'Namun akhir-akhir ini meluas gerakan membatasi kendaraan dan mengubah area depan stasiun menjadi alun-alun pejalan kaki dengan bangku dan pepohonan.', en: 'Recently, however, a movement has spread nationwide to restrict cars and transform station fronts into walkable plazas with benches and greenery.' } },
          ],
        },
        {
          type: 'paragraph',
          sentences: [
            { id: 's3', ja: '最初[さいしょ]は地元[じもと]の商店主[しょうてんしゅ]から「車[くるま]で来[く]る客[きゃく]が減[へ]るのではないか」という不安[ふあん]の声[こえ]も上[あ]がった。', translation: { id: 'Awalnya pemilik toko lokal khawatir jumlah pembeli bermobil akan menurun.', en: 'At first, local shopkeepers worried that customers arriving by car would decline.' } },
            { id: 's4', ja: 'しかし実際[じっさい]に広場[ひろば]を開[ひら]いてみると、親子連[おやこづ]れや高齢者[こうれいしゃ]が安心[あんしん]して立[た]ち寄[よ]るようになり、周辺[しゅうへん]の店[みせ]に滞在[たいざい]する時間[じかん]が長[なが]くなった結果[けっか]、売[う]り上[あ]げが伸[の]びた地域[ちいき]が多[おお]い。', translation: { id: 'Namun setelah alun-alun dibuka, keluarga dan lansia merasa aman singgah sehingga durasi kunjungan di toko sekitar bertambah dan omzet justru naik di banyak daerah.', en: 'Yet once opened, families and seniors felt safe lingering, increasing time spent at nearby shops and boosting sales in many districts.' } },
          ],
        },
        {
          type: 'paragraph',
          sentences: [
            { id: 's5', ja: '単[たん]に通過[つうか]するだけの場所[ばしょ]から、人[ひと]が足[あし]を止[と]めて語[かた]らう場所[ばしょ]へ。町[まち]のにぎわいは、車[くるま]の台数[だいすう]ではなく人[ひと]の居心地[いごこち]の良[よ]さから生[う]まれることを、この取[と]り組[く]みは示[しめ]している。', translation: { id: 'Dari sekadar tempat melintas menjadi tempat berhenti dan berbincang. Upaya ini menunjukkan bahwa keramaian kota lahir dari kenyamanan manusia, bukan jumlah mobil.', en: 'Shifting from a mere transit corridor to a place to pause and converse shows that urban vitality grows from human comfort rather than car volume.' } },
          ],
        },
      ],
      glossary: [{ term: '居心地の良さ', reading: 'いごこちのよさ', meaning: { id: 'rasa nyaman saat berada di suatu tempat', en: 'comfort / coziness of a space' } }],
      fullTranslation: {
        id: 'Banyak kota daerah kini mengubah jalan stasiun menjadi alun-alun pejalan kaki. Meski pedagang sempat cemas kehilangan pembeli bermobil, kenyamanan bagi keluarga dan lansia justru memperpanjang waktu singgah dan menaikkan penjualan. Keramaian kota tumbuh dari kenyamanan manusia.',
        en: 'Regional cities are turning car-heavy station fronts into walkable plazas. Despite shopkeepers’ early fears, safer green spaces encouraged longer visits and lifted sales, proving urban vitality stems from human comfort.',
      },
    },
    {
      id: 'N3-F02-RD5',
      kind: 'info',
      title: 'わかくさスポーツセンター：プール利用[りよう]案内[あんない]',
      documentLabel: '利用案内',
      blocks: [
        {
          type: 'table',
          caption: '区分[くぶん]・料金[りょうきん]（2時間[じかん]まで）',
          headers: ['区分[くぶん]', '平日[へいじつ]', '土日祝[どにちしゅく]', '延長[えんちょう]（30分[ぷん]ごと）'],
          rows: [
            { id: 'r1', cells: ['大人[おとな]（高校生[こうこうせい]以上[いじょう]）', '500円[えん]', '600円[えん]', '150円[えん]'], translation: { id: 'Dewasa (SMA+): hari kerja 500, akhir pekan 600, perpanjangan 150 yen/30 mnt', en: 'Adult (HS+): Weekday 500 / Weekend 600 / Extra 150 yen per 30m' } },
            { id: 'r2', cells: ['小中学生[しょうちゅうがくせい]', '250円[えん]', '300円[えん]', '100円[えん]'], translation: { id: 'SD/SMP: hari kerja 250, akhir pekan 300, perpanjangan 100 yen/30 mnt', en: 'Elem/JH: Weekday 250 / Weekend 300 / Extra 100 yen per 30m' } },
          ],
        },
        {
          type: 'notice-box',
          heading: 'ご注意[ちゅうい]',
          sentences: [
            { id: 'n1', ja: '水泳[すいえい]キャップの着用[ちゃくよう]が必須[ひっす]です（フロントにて100円[えん]でレンタル可[か]）。', translation: { id: 'Topi renang wajib dipakai (tersedia sewa di resepsionis seharga 100 yen).', en: 'Swim cap is mandatory (available to rent at reception for 100 yen).' } },
            { id: 'n2', ja: '毎週[まいしゅう]火曜日[かようび]は設備[せつび]点検[てんけん]のため休館[きゅうかん]です（祝日[しゅくじつ]の場合[ばあい]は翌[よく]水曜日[すいようび]休館[きゅうかん]）。', translation: { id: 'Tutup tiap Selasa untuk perawatan (jika hari libur nasional, tutup di hari Rabu berikutnya).', en: 'Closed Tuesdays for maintenance (if a holiday, closed the following Wednesday).' } },
          ],
        },
      ],
      glossary: [{ term: '着用', reading: 'ちゃくよう', meaning: { id: 'pemakaian / mengenakan', en: 'wearing' } }],
      fullTranslation: {
        id: 'Kolam Renang Wakakusa (2 jam): Dewasa 500 yen hari kerja / 600 yen akhir pekan (perpanjangan 150 yen/30 mnt); SD/SMP 250/300 yen (perpanjangan 100 yen). Wajib topi renang (sewa 100 yen). Tutup Selasa (jika tanggal merah, tutup Rabu).',
        en: 'Wakakusa Pool (up to 2h): Adults 500 weekday / 600 weekend (+150/30m); Elem/JH 250/300 (+100/30m). Swim cap required (100 yen rental). Closed Tuesdays (or Wednesday if Tuesday is a holiday).',
      },
    },
  ],
  questions: [
    // ===== SECTION 1: MOJI/GOI (22 Q) =====
    { id: 'N3F2-S1-Q01', sectionIndex: 0, kind: 'mcq', subSkill: 'kanji-reading', noFurigana: true, mondaiLabel: MONDAI_LABELS.kanjiReading, prompt: 'この地域の人口は毎年増加している。', underlinedTarget: '増加', options: [{ id: 'a', text: 'ぞうか' }, { id: 'b', text: 'そうか' }, { id: 'c', text: 'ぞうが' }, { id: 'd', text: 'じょうか' }], answerId: 'a', explanation: { id: '「増加」 (peningkatan/pertambahan) dibaca ぞうか.', en: '増加 (increase) is read ぞうか.' } },
    { id: 'N3F2-S1-Q02', sectionIndex: 0, kind: 'mcq', subSkill: 'kanji-reading', noFurigana: true, mondaiLabel: MONDAI_LABELS.kanjiReading, prompt: '自分の意見を率直に表現するのは大切だ。', underlinedTarget: '表現', options: [{ id: 'a', text: 'ひょげん' }, { id: 'b', text: 'ひょうげん' }, { id: 'c', text: 'びょうげん' }, { id: 'd', text: 'ひょうけん' }], answerId: 'b', explanation: { id: '「表現」 (ekspresi/ungkapan) dibaca ひょうげん.', en: '表現 (expression) is read ひょうげん.' } },
    { id: 'N3F2-S1-Q03', sectionIndex: 0, kind: 'mcq', subSkill: 'kanji-reading', noFurigana: true, mondaiLabel: MONDAI_LABELS.kanjiReading, prompt: 'この建物は歴史的な価値が高い。', underlinedTarget: '価値', options: [{ id: 'a', text: 'かち' }, { id: 'b', text: 'がち' }, { id: 'c', text: 'かじ' }, { id: 'd', text: 'かたい' }], answerId: 'a', explanation: { id: '「価値」 (nilai/value) dibaca かち.', en: '価値 (value/worth) is read かち.' } },
    { id: 'N3F2-S1-Q04', sectionIndex: 0, kind: 'mcq', subSkill: 'kanji-reading', noFurigana: true, mondaiLabel: MONDAI_LABELS.kanjiReading, prompt: '部長の許可を得てから進めてください。', underlinedTarget: '許可', options: [{ id: 'a', text: 'きょか' }, { id: 'b', text: 'きょうか' }, { id: 'c', text: 'こか' }, { id: 'd', text: 'きょが' }], answerId: 'a', explanation: { id: '「許可」 (izin/persetujuan) dibaca きょか.', en: '許可 (permission) is read きょか.' } },
    { id: 'N3F2-S1-Q05', sectionIndex: 0, kind: 'mcq', subSkill: 'kanji-reading', noFurigana: true, mondaiLabel: MONDAI_LABELS.kanjiReading, prompt: '風邪を予防するため、手洗いを欠かさない。', underlinedTarget: '予防', options: [{ id: 'a', text: 'よほ' }, { id: 'b', text: 'よぼう' }, { id: 'c', text: 'ようぼう' }, { id: 'd', text: 'よほう' }], answerId: 'b', explanation: { id: '「予防」 (pencegahan) dibaca よぼう. 予報 = よほう (ramalan cuaca).', en: '予防 (prevention) is read よぼう.' } },
    { id: 'N3F2-S1-Q06', sectionIndex: 0, kind: 'mcq', subSkill: 'kanji-reading', noFurigana: true, mondaiLabel: MONDAI_LABELS.kanjiReading, prompt: '彼女はどんな仕事も正確にこなす。', underlinedTarget: '正確', options: [{ id: 'a', text: 'せいかく' }, { id: 'b', text: 'せいがく' }, { id: 'c', text: 'しょうかく' }, { id: 'd', text: 'さいかく' }], answerId: 'a', explanation: { id: '「正確」 (tepat/akurat) dibaca せいかく.', en: '正確 (accurate/exact) is read せいかく.' } },

    { id: 'N3F2-S1-Q07', sectionIndex: 0, kind: 'mcq', subSkill: 'orthography', noFurigana: true, mondaiLabel: MONDAI_LABELS.orthography, prompt: '今回のイベントはだいせいこうだった。', underlinedTarget: 'せいこう', options: [{ id: 'a', text: '成行' }, { id: 'b', text: '成功' }, { id: 'c', text: '正功' }, { id: 'd', text: '成工' }], answerId: 'b', explanation: { id: 'せいこう (berhasil/sukses) ditulis 成功.', en: 'せいこう (success) is written 成功.' } },
    { id: 'N3F2-S1-Q08', sectionIndex: 0, kind: 'mcq', subSkill: 'orthography', noFurigana: true, mondaiLabel: MONDAI_LABELS.orthography, prompt: '健康のために食生活のかいぜんを始めた。', underlinedTarget: 'かいぜん', options: [{ id: 'a', text: '改前' }, { id: 'b', text: '開善' }, { id: 'c', text: '改善' }, { id: 'd', text: '解善' }], answerId: 'c', explanation: { id: 'かいぜん (perbaikan/peningkatan) ditulis 改善.', en: 'かいぜん (improvement) is written 改善.' } },
    { id: 'N3F2-S1-Q09', sectionIndex: 0, kind: 'mcq', subSkill: 'orthography', noFurigana: true, mondaiLabel: MONDAI_LABELS.orthography, prompt: '会議の内容をかんけつにまとめた。', underlinedTarget: 'かんけつ', options: [{ id: 'a', text: '簡潔' }, { id: 'b', text: '間決' }, { id: 'c', text: '感潔' }, { id: 'd', text: '完決' }], answerId: 'a', explanation: { id: 'かんけつ (ringkas & jelas) ditulis 簡潔.', en: 'かんけつ (concise) is written 簡潔.' } },
    { id: 'N3F2-S1-Q10', sectionIndex: 0, kind: 'mcq', subSkill: 'orthography', noFurigana: true, mondaiLabel: MONDAI_LABELS.orthography, prompt: 'チーム全員のきょうりょくが必要だ。', underlinedTarget: 'きょうりょく', options: [{ id: 'a', text: '強力' }, { id: 'b', text: '教力' }, { id: 'c', text: '協力' }, { id: 'd', text: '共力' }], answerId: 'c', explanation: { id: 'きょうりょく (kerja sama) ditulis 協力.', en: 'きょうりょく (cooperation) is written 協力.' } },
    { id: 'N3F2-S1-Q11', sectionIndex: 0, kind: 'mcq', subSkill: 'orthography', noFurigana: true, mondaiLabel: MONDAI_LABELS.orthography, prompt: '明日の遠足はあめでちゅうしになった。', underlinedTarget: 'ちゅうし', options: [{ id: 'a', text: '中死' }, { id: 'b', text: '注止' }, { id: 'c', text: '中市' }, { id: 'd', text: '中止' }], answerId: 'd', explanation: { id: 'ちゅうし (dibatalkan/dihentikan) ditulis 中止.', en: 'ちゅうし (cancellation) is written 中止.' } },

    { id: 'N3F2-S1-Q12', sectionIndex: 0, kind: 'mcq', subSkill: 'context-vocab', mondaiLabel: MONDAI_LABELS.contextVocab, prompt: 'この問題[もんだい]は複雑[ふくざつ]なので、もう少し[すこし]時間[じかん]をかけて（　　）したい。', options: [{ id: 'a', text: '検討[けんとう]' }, { id: 'b', text: '収穫[しゅうかく]' }, { id: 'c', text: '配達[はいたつ]' }, { id: 'd', text: '彫刻[ちょうこく]' }], answerId: 'a', explanation: { id: '検討する (けんとうする) berarti mengkaji/mempertimbangkan secara matang.', en: '検討する means to examine/consider carefully.' } },
    { id: 'N3F2-S1-Q13', sectionIndex: 0, kind: 'mcq', subSkill: 'context-vocab', mondaiLabel: MONDAI_LABELS.contextVocab, prompt: '久[ひさ]しぶりに温泉[おんせん]に入[はい]って、体[からだ]の疲[つか]れが（　　）取[と]れた。', options: [{ id: 'a', text: 'すっきり' }, { id: 'b', text: 'ぐっすり' }, { id: 'c', text: 'がっかり' }, { id: 'd', text: 'ぼんやり' }], answerId: 'a', explanation: { id: 'すっきり menggambarkan rasa segar/plong saat kelelahan hilang total.', en: 'すっきり describes feeling completely refreshed.' } },
    { id: 'N3F2-S1-Q14', sectionIndex: 0, kind: 'mcq', subSkill: 'context-vocab', mondaiLabel: MONDAI_LABELS.contextVocab, prompt: '予算[よさん]が限[かぎ]られているので、無駄[むだ]な出費[しゅっぴ]を（　　）必要がある。', options: [{ id: 'a', text: '抑[おさ]える' }, { id: 'b', text: '飾[かざ]る' }, { id: 'c', text: '祝[いわ]う' }, { id: 'd', text: '招[まね]く' }], answerId: 'a', explanation: { id: '出費を抑える berarti menekan/membatasi pengeluaran.', en: '出費を抑える means to curb/keep down spending.' } },
    { id: 'N3F2-S1-Q15', sectionIndex: 0, kind: 'mcq', subSkill: 'context-vocab', mondaiLabel: MONDAI_LABELS.contextVocab, prompt: '新[あたら]しい部署[ぶしょ]に配属[はいぞく]され、毎日[まいにち]がとても（　　）だ。', options: [{ id: 'a', text: '新鮮[しんせん]' }, { id: 'b', text: '貧乏[びんぼう]' }, { id: 'c', text: '乱暴[らんぼう]' }, { id: 'd', text: '生意気[なまいき]' }], answerId: 'a', explanation: { id: '新鮮 (しんせん) dipakai juga untuk pengalaman atau suasana baru yang terasa segar.', en: '新鮮 means fresh/novel (a new department feels fresh every day).' } },
    { id: 'N3F2-S1-Q16', sectionIndex: 0, kind: 'mcq', subSkill: 'context-vocab', mondaiLabel: MONDAI_LABELS.contextVocab, prompt: '大切[たいせつ]なファイルなので、消[き]えないようにバックアップを（　　）おこう。', options: [{ id: 'a', text: '取って' }, { id: 'b', text: '割って' }, { id: 'c', text: '縫って' }, { id: 'd', text: '掘って' }], answerId: 'a', explanation: { id: 'バックアップを取る adalah pasangan kata baku untuk "membuat cadangan data".', en: 'バックアップを取る is the standard collocation for “to back up data.”' } },

    { id: 'N3F2-S1-Q17', sectionIndex: 0, kind: 'mcq', subSkill: 'paraphrase', mondaiLabel: MONDAI_LABELS.paraphrase, prompt: 'この商品[しょうひん]はわずかな傷[きず]があるだけで、使用[しよう]に問題[もんだい]はない。', underlinedTarget: 'わずかな', options: [{ id: 'a', text: 'ほんの少[すこ]しの' }, { id: 'b', text: 'とても大[おお]きな' }, { id: 'c', text: 'たくさんの' }, { id: 'd', text: '目立[めだ]つ' }], answerId: 'a', explanation: { id: 'わずかな berarti sangat sedikit/kecil (ほんの少しの).', en: 'わずかな (slight/tiny) matches ほんの少しの.' } },
    { id: 'N3F2-S1-Q18', sectionIndex: 0, kind: 'mcq', subSkill: 'paraphrase', mondaiLabel: MONDAI_LABELS.paraphrase, prompt: '出発[しゅっぱつ]の前[まえ]に、パスポートを忘[わす]れていないか再三[さいさん]確[たし]かめた。', underlinedTarget: '再三', options: [{ id: 'a', text: '何度[なんど]も' }, { id: 'b', text: '一度[いちど]だけ' }, { id: 'c', text: 'あとから' }, { id: 'd', text: 'だれにも言[い]わずに' }], answerId: 'a', explanation: { id: '再三 (さいさん) berarti berulang kali (何度も).', en: '再三 (repeatedly) matches 何度も.' } },
    { id: 'N3F2-S1-Q19', sectionIndex: 0, kind: 'mcq', subSkill: 'paraphrase', mondaiLabel: MONDAI_LABELS.paraphrase, prompt: '駅[えき]の再開発[さいかいはつ]によって、町[まち]の様子[ようす]が一変[いっぺん]した。', underlinedTarget: '一変した', options: [{ id: 'a', text: 'すっかり変[か]わった' }, { id: 'b', text: '少[すこ]しも変[か]わらなかった' }, { id: 'c', text: '元[もと]に戻[もど]った' }, { id: 'd', text: '静[しず]かになりすぎた' }], answerId: 'a', explanation: { id: '一変する berarti berubah drastis/sama sekali (すっかり変わった).', en: '一変した means changed completely (すっかり変わった).' } },

    { id: 'N3F2-S1-Q20', sectionIndex: 0, kind: 'mcq', subSkill: 'word-usage', mondaiLabel: MONDAI_LABELS.wordUsage, prompt: '次[つぎ]の言葉[ことば]の使い方[つかいかた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。', underlinedTarget: 'きっかけ', options: [{ id: 'a', text: '日本[にほん]のアニメを見[み]たことがきっかけで、日本語[にほんご]の勉強[べんきょう]を始[はじ]めた。' }, { id: 'b', text: '駅[えき]の前[まえ]に新[あたら]しいきっかけが建[た]った。' }, { id: 'c', text: 'このパンはとてもきっかけでおいしい。' }, { id: 'd', text: '財布[さいふ]のきっかけをポケットに入[い]れた。' }], answerId: 'a', explanation: { id: 'きっかけ berarti pemicu/awal mula suatu keputusan atau kejadian.', en: 'きっかけ means trigger/opportunity that started something.' } },
    { id: 'N3F2-S1-Q21', sectionIndex: 0, kind: 'mcq', subSkill: 'word-usage', mondaiLabel: MONDAI_LABELS.wordUsage, prompt: '次[つぎ]の言葉[ことば]の使い方[つかいかた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。', underlinedTarget: 'わざわざ', options: [{ id: 'a', text: '遠[とお]いところからわざわざ来[き]てくださって、ありがとうございます。' }, { id: 'b', text: 'きのうはわざわざ雨[あめ]が降[ふ]って困[こま]った。' }, { id: 'c', text: 'うっかりわざわざ鍵[かぎ]を忘[わす]れてしまった。' }, { id: 'd', text: 'この時計[とけい]はわざわざ高[たか]い。' }], answerId: 'a', explanation: { id: 'わざわざ berarti menyempatkan diri / bersusah payah secara khusus demi sesuatu.', en: 'わざわざ means going out of one’s way to do something.' } },
    { id: 'N3F2-S1-Q22', sectionIndex: 0, kind: 'mcq', subSkill: 'word-usage', mondaiLabel: MONDAI_LABELS.wordUsage, prompt: '次[つぎ]の言葉[ことば]の使い方[つかいかた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。', underlinedTarget: '節約[せつやく]', options: [{ id: 'a', text: '電気代[でんきだい]を節約[せつやく]するために、使[つか]わない部屋[へや]の照明[しょうめい]を消[け]している。' }, { id: 'b', text: '友達[ともだち]と約束[やくそく]の時間を節約[せつやく]した。' }, { id: 'c', text: 'きのうの夜[よる]、たくさん節約[せつやく]を飲[の]んだ。' }, { id: 'd', text: 'この本[ほん]はとても節約[せつやく]に書[か]かれている。' }], answerId: 'a', explanation: { id: '節約する berarti menghemat (uang, listrik, air, dsb.).', en: '節約する means to save/economize (saving on electricity bills).' } },

    // ===== SECTION 2: BUNPOU & DOKKAI (26 Q) =====
    { id: 'N3F2-S2-Q01', sectionIndex: 1, kind: 'mcq', subSkill: 'grammar-mcq', grammarObjectiveId: 'G003', mondaiLabel: MONDAI_LABELS.grammarMcq, prompt: '忘[わす]れ（　　）、今日[きょう]のメモをノートに写[うつ]しておこう。', options: [{ id: 'a', text: 'ないうちに' }, { id: 'b', text: 'たばかりに' }, { id: 'c', text: 'たせいで' }, { id: 'd', text: 'るわりに' }], answerId: 'a', explanation: { id: 'Vないうちに berarti "selagi belum / sebelum terjadi sesuatu (selagi belum lupa)".', en: 'Vないうちに means “before forgetting.”' } },
    { id: 'N3F2-S2-Q02', sectionIndex: 1, kind: 'mcq', subSkill: 'grammar-mcq', grammarObjectiveId: 'G015', mondaiLabel: MONDAI_LABELS.grammarMcq, prompt: '新[あたら]しい勤務[きんむ]制度[せいど]（　　）、社員[しゃいん]向[む]けの説明会[せつめいかい]が開[ひら]かれた。', options: [{ id: 'a', text: 'に関[かん]して' }, { id: 'b', text: 'にかわって' }, { id: 'c', text: 'にくらべて' }, { id: 'd', text: 'にとって' }], answerId: 'a', explanation: { id: '〜に関して berarti "mengenai / berkaitan dengan" secara formal.', en: '〜に関して means “regarding / concerning.”' } },
    { id: 'N3F2-S2-Q03', sectionIndex: 1, kind: 'mcq', subSkill: 'grammar-mcq', grammarObjectiveId: 'G023', mondaiLabel: MONDAI_LABELS.grammarMcq, prompt: '最近[さいきん]、少[すこ]し風邪[かぜ]（　　）なので、早[はや]めに寝[ね]ることにした。', options: [{ id: 'a', text: '気味[ぎみ]' }, { id: 'b', text: 'だらけ' }, { id: 'c', text: 'たて' }, { id: 'd', text: 'っぱなし' }], answerId: 'a', explanation: { id: '風邪気味 (かぜぎみ) menyatakan gejala ringan mulai terasa agak flu.', en: '風邪気味 means “having a touch of a cold.”' } },
    { id: 'N3F2-S2-Q04', sectionIndex: 1, kind: 'mcq', subSkill: 'grammar-mcq', grammarObjectiveId: 'G044', mondaiLabel: MONDAI_LABELS.grammarMcq, prompt: 'まじめな田中[たなか]さんが、連絡[れんらく]もせずに休[やす]む（　　）。', options: [{ id: 'a', text: 'わけがない' }, { id: 'b', text: 'にちがいない' }, { id: 'c', text: 'べきだ' }, { id: 'd', text: 'ことになっている' }], answerId: 'a', explanation: { id: '〜わけがない menyatakan penyangkalan logis kuat ("mustahil/tidak mungkin").', en: '〜わけがない expresses strong logical disbelief (“there is no way Tanaka would skip without notice”).' } },
    { id: 'N3F2-S2-Q05', sectionIndex: 1, kind: 'mcq', subSkill: 'grammar-mcq', grammarObjectiveId: 'G056', mondaiLabel: MONDAI_LABELS.grammarMcq, prompt: '大雨[おおあめ]が続[つづ]けば、川[かわ]の水[みず]があふれる（　　）。', options: [{ id: 'a', text: '恐[おそ]れがある' }, { id: 'b', text: 'おかげだ' }, { id: 'c', text: 'とおりだ' }, { id: 'd', text: 'ばかりだ' }], answerId: 'a', explanation: { id: '〜恐れがある menyatakan kemungkinan terjadinya risiko buruk ("ada kekhawatiran/risiko meluap").', en: '〜恐れがある expresses the risk of an adverse outcome (“risk of overflowing”).' } },
    { id: 'N3F2-S2-Q06', sectionIndex: 1, kind: 'mcq', subSkill: 'grammar-mcq', grammarObjectiveId: 'G060', mondaiLabel: MONDAI_LABELS.grammarMcq, prompt: '彼[かれ]は日本[にほん]に住[す]み始[はじ]めて半年[はんとし]（　　）、日本語[にほんご]がとても自然[しぜん]だ。', options: [{ id: 'a', text: 'にしては' }, { id: 'b', text: 'にとって' }, { id: 'c', text: 'において' }, { id: 'd', text: 'を通じて' }], answerId: 'a', explanation: { id: '〜にしては berarti "untuk ukuran (baru 6 bulan tinggal), ternyata jauh melampaui dugaan".', en: '〜にしては means “for someone who has only lived in Japan six months...”' } },
    { id: 'N3F2-S2-Q07', sectionIndex: 1, kind: 'mcq', subSkill: 'grammar-mcq', grammarObjectiveId: 'G070', mondaiLabel: MONDAI_LABELS.grammarMcq, prompt: '国際[こくさい]会議[かいぎ]は、東京[とうきょう]のホテル（　　）開催[かいさい]される予定[よてい]だ。', options: [{ id: 'a', text: 'において' }, { id: 'b', text: 'に対して' }, { id: 'c', text: 'とともに' }, { id: 'd', text: 'をもとに' }], answerId: 'a', explanation: { id: '〜において adalah padanan formal dari partikel tempat/waktu で.', en: '〜において is the formal equivalent of で for location/setting.' } },
    { id: 'N3F2-S2-Q08', sectionIndex: 1, kind: 'mcq', subSkill: 'grammar-mcq', grammarObjectiveId: 'G074', mondaiLabel: MONDAI_LABELS.grammarMcq, prompt: 'この公園[こうえん]は春[はる]の桜[さくら]（　　）、秋[あき]の紅葉[こうよう]も美[うつく]しい。', options: [{ id: 'a', text: 'はもちろん' }, { id: 'b', text: 'のかわりに' }, { id: 'c', text: 'のせいで' }, { id: 'd', text: 'にもかかわらず' }], answerId: 'a', explanation: { id: 'AはもちろんBも berarti "bukan hanya A (sudah pasti), B pun juga...".', en: 'AはもちろんBも means “not to mention A, B is also...”' } },
    { id: 'N3F2-S2-Q09', sectionIndex: 1, kind: 'mcq', subSkill: 'grammar-mcq', grammarObjectiveId: 'G069', mondaiLabel: MONDAI_LABELS.grammarMcq, prompt: 'この祭[まつ]りには、市長[しちょう]（　　）多[おお]くの地域[ちいき]住民[じゅうみん]が参加[さんか]した。', options: [{ id: 'a', text: 'をはじめ' }, { id: 'b', text: 'のとおり' }, { id: 'c', text: 'につれて' }, { id: 'd', text: 'くせに' }], answerId: 'a', explanation: { id: 'Nをはじめ(として) menyorot contoh perwakilan utama ("dimulai dari wali kota hingga banyak warga").', en: 'Nをはじめ means “starting with the mayor, and many local residents.”' } },

    { id: 'N3F2-S2-Q10', sectionIndex: 1, kind: 'star-order', subSkill: 'star-order', grammarObjectiveId: 'G011', mondaiLabel: MONDAI_LABELS.starOrder, prompt: '正しい順番に並べて、★に入るものを選んでください。', starOrder: { before: '全員[ぜんいん]の意見[いけん]を', after: '決[き]められない。', starSlot: 2 }, options: [{ id: 'a', text: '聞いて' }, { id: 'b', text: 'からでないと' }, { id: 'c', text: '結論[けつろん]は' }, { id: 'd', text: 'きちんと' }], correctOrder: ['d', 'a', 'b', 'c'], answerId: 'b', explanation: { id: 'Urutan: きちんと(d) 聞いて(a) からでないと(b★) 結論は(c) 決められない.', en: 'Order: きちんと(d) 聞いて(a) からでないと(b★) 結論は(c) 決められない.' } },
    { id: 'N3F2-S2-Q11', sectionIndex: 1, kind: 'star-order', subSkill: 'star-order', grammarObjectiveId: 'G068', mondaiLabel: MONDAI_LABELS.starOrder, prompt: '正しい順番に並べて、★に入るものを選んでください。', starOrder: { before: 'この活動[かつどう]は', after: '続[つづ]けられている。', starSlot: 1 }, options: [{ id: 'a', text: '大学生[だいがくせい]を' }, { id: 'b', text: '中心[ちゅうしん]に' }, { id: 'c', text: '十年[じゅうねん]以上[いじょう]' }, { id: 'd', text: '地元[じもと]の' }], correctOrder: ['d', 'a', 'b', 'c'], answerId: 'a', explanation: { id: 'Urutan: 地元の(d) 大学生を(a★) 中心に(b) 十年以上(c) 続けられている.', en: 'Order: 地元の(d) 大学生を(a★) 中心に(b) 十年以上(c) 続けられている.' } },
    { id: 'N3F2-S2-Q12', sectionIndex: 1, kind: 'star-order', subSkill: 'star-order', grammarObjectiveId: 'G079', mondaiLabel: MONDAI_LABELS.starOrder, prompt: '正しい順番に並べて、★に入るものを選んでください。', starOrder: { before: '技術[ぎじゅつ]が', after: '便利[べんり]になってきた。', starSlot: 2 }, options: [{ id: 'a', text: '進歩[しんぽ]する' }, { id: 'b', text: 'にしたがって' }, { id: 'c', text: '私[わたし]たちの' }, { id: 'd', text: '生活[せいかつ]は' }], correctOrder: ['a', 'b', 'c', 'd'], answerId: 'c', explanation: { id: 'Urutan: 進歩する(a) にしたがって(b) 私たちの(c★) 生活は(d) 便利になってきた.', en: 'Order: 進歩する(a) にしたがって(b) 私たちの(c★) 生活は(d) 便利になってきた.' } },
    { id: 'N3F2-S2-Q13', sectionIndex: 1, kind: 'star-order', subSkill: 'star-order', grammarObjectiveId: 'G055', mondaiLabel: MONDAI_LABELS.starOrder, prompt: '正しい順番に並べて、★に入るものを選んでください。', starOrder: { before: 'オンラインで申請[しんせい]できたので、', after: '済[す]んだ。', starSlot: 2 }, options: [{ id: 'a', text: 'わざわざ' }, { id: 'b', text: '市役所[しやくしょ]へ' }, { id: 'c', text: '行[い]かずに' }, { id: 'd', text: '雨[あめ]の中[なか]' }], correctOrder: ['d', 'a', 'b', 'c'], answerId: 'b', explanation: { id: 'Urutan: 雨の中(d) わざわざ(a) 市役所へ(b★) 行かずに(c) 済んだ.', en: 'Order: 雨の中(d) わざわざ(a) 市役所へ(b★) 行かずに(c) 済んだ.' } },

    { id: 'N3F2-S2-Q14', sectionIndex: 1, kind: 'cloze', subSkill: 'cloze', clozePassageId: 'N3-F02-CLZ1', blankNumber: 1, grammarObjectiveId: 'G022', mondaiLabel: MONDAI_LABELS.cloze, prompt: '【1】に入る最もよいものはどれですか。', options: [{ id: 'a', text: 'しまいがちだ' }, { id: 'b', text: 'わけがない' }, { id: 'c', text: 'べきではない' }, { id: 'd', text: 'たばかりだ' }], answerId: 'a', explanation: { id: '働きすぎてしまいがちだ menyatakan kecenderungan tak disengaja bekerja berlebihan.', en: 'しまいがちだ expresses the tendency to end up overworking.' } },
    { id: 'N3F2-S2-Q15', sectionIndex: 1, kind: 'cloze', subSkill: 'cloze', clozePassageId: 'N3-F02-CLZ1', blankNumber: 2, grammarObjectiveId: 'G014', mondaiLabel: MONDAI_LABELS.cloze, prompt: '【2】に入る最もよいものはどれですか。', options: [{ id: 'a', text: 'に対[たい]して' }, { id: 'b', text: 'のおかげで' }, { id: 'c', text: 'をもとに' }, { id: 'd', text: 'をきっかけに' }], answerId: 'a', explanation: { id: 'それに対して mempertentangkan kondisi bekerja di kantor dengan kondisi di rumah.', en: 'それに対して contrasts office life with working from home.' } },
    { id: 'N3F2-S2-Q16', sectionIndex: 1, kind: 'cloze', subSkill: 'cloze', clozePassageId: 'N3-F02-CLZ1', blankNumber: 3, grammarObjectiveId: 'G001', mondaiLabel: MONDAI_LABELS.cloze, prompt: '【3】に入る最もよいものはどれですか。', options: [{ id: 'a', text: 'に' }, { id: 'b', text: 'を' }, { id: 'c', text: 'より' }, { id: 'd', text: 'しか' }], answerId: 'a', explanation: { id: '一時間ごとに menyatakan interval berulang "setiap satu jam sekali".', en: '一時間ごとに means “every one hour.”' } },
    { id: 'N3F2-S2-Q17', sectionIndex: 1, kind: 'cloze', subSkill: 'cloze', clozePassageId: 'N3-F02-CLZ1', blankNumber: 4, grammarObjectiveId: 'G016', mondaiLabel: MONDAI_LABELS.cloze, prompt: '【4】に入る最もよいものはどれですか。', options: [{ id: 'a', text: 'ことによって' }, { id: 'b', text: 'にもかかわらず' }, { id: 'c', text: 'かわりに' }, { id: 'd', text: 'くせに' }], answerId: 'a', explanation: { id: 'Vることによって menyatakan cara/sarana ("dengan menyisipkan jeda singkat, konsentrasi bertahan lama").', en: 'Vることによって expresses means (“by taking short breaks, concentration lasts longer”).' } },

    { id: 'N3F2-S2-Q18', sectionIndex: 1, kind: 'reading', subSkill: 'reading-short', readingPassageId: 'N3-F02-RD1', mondaiLabel: MONDAI_LABELS.readingShort, prompt: '9月[がつ]16日[じゅうろくにち]にひかり駅[えき]で荷物[にもつ]を預[あず]けたい人[ひと]はどうすればよいか。', options: [{ id: 'a', text: '東口[ひがしぐち]のコインロッカーを使[つか]う' }, { id: 'b', text: '西口[にしぐち]のロッカーか改札[かいさつ]横[よこ]の一時[いちじ]預[あず]かり所[じょ]を使[つか]う' }, { id: 'c', text: '9月[がつ]20日[はつか]まで待[ま]たなければならない' }, { id: 'd', text: '駅長室[えきちょうしつ]に荷物[にもつ]を届[とど]ける' }], answerId: 'b', evidenceSentenceIds: ['s1', 's3'], explanation: { id: 'Tanggal 16 berada dalam masa renovasi 15–20 Sept sehingga diarahkan ke loker Pintu Barat atau penitipan di samping gerbang tiket.', en: 'Sept 16 falls during the Sep 15–20 closure, so users are directed to West Exit lockers or the baggage counter.' } },
    { id: 'N3F2-S2-Q19', sectionIndex: 1, kind: 'reading', subSkill: 'reading-short', readingPassageId: 'N3-F02-RD2', mondaiLabel: MONDAI_LABELS.readingShort, prompt: '高橋[たかはし]さんが中村[なかむら]さんにお願[ねが]いしていることは何[なに]か。', options: [{ id: 'a', text: '3ページ目[め]の写真[しゃしん]をすべて差[さ]し替[か]えること' }, { id: 'b', text: '発売[はつばい]日[び]を10月[がつ]12日[じゅうににち]に直[なお]して明日[あした]の正午[しょうご]までに送[おく]ること' }, { id: 'c', text: '明日[あした]の夕方[ゆうがた]に印刷[いんさつ]会社[がいしゃ]へ直接[ちょくせつ]届[とど]けること' }, { id: 'd', text: '発売[はつばい]日[び]を10月[がつ]5日[いつか]に変更[へんこう]すること' }], answerId: 'b', evidenceSentenceIds: ['s2', 's3'], explanation: { id: 'Takahashi meminta tanggal rilis di halaman 3 diperbaiki menjadi 12 Oktober dan versi final dikirim besok sebelum pukul 12:00 siang.', en: 'Takahashi asks Nakamura to fix the launch date to Oct 12 and send the final version by noon tomorrow.' } },
    { id: 'N3F2-S2-Q20', sectionIndex: 1, kind: 'reading', subSkill: 'reading-medium', readingPassageId: 'N3-F02-RD3', mondaiLabel: MONDAI_LABELS.readingMedium, prompt: '筆者[ひっしゃ]が雨[あめ]の午後[ごご]の勉強[べんきょう]を好[す]きな理由[りゆう]はどれか。', options: [{ id: 'a', text: '雨[あめ]の日[ひ]は部屋[へや]が完全[かんぜん]な無音[むおん]になるから' }, { id: 'b', text: '一定[いってい]のリズムの雨音[あまおと]が外[そと]の雑音[ざつおん]をやわらげてくれるから' }, { id: 'c', text: '外出[がいしゅつ]できないので無理[むり]やり勉強[べんきょう]するから' }, { id: 'd', text: '時計[とけい]の針[はり]の音[おと]がはっきり聞[き]こえるから' }], answerId: 'b', evidenceSentenceIds: ['s2'], explanation: { id: 'Kalimat s2 menyebut irama teratur bunyi hujan menyamarkan kebisingan lalu lintas dan suara orang di luar.', en: 'Sentence s2 explains that the steady rhythm of rain softens outside traffic and voices.' } },
    { id: 'N3F2-S2-Q21', sectionIndex: 1, kind: 'reading', subSkill: 'reading-medium', readingPassageId: 'N3-F02-RD3', mondaiLabel: MONDAI_LABELS.readingMedium, prompt: '完全[かんぜん]な無音[むおん]の部屋[へや]について、筆者[ひっしゃ]はどう感[かん]じているか。', options: [{ id: 'a', text: '最[もっと]も集中[しゅうちゅう]しやすい理想[りそう]の環境[かんきょう]だ' }, { id: 'b', text: 'かえって小[ちい]さな物音[ものおと]が気[き]になることがある' }, { id: 'c', text: 'すぐ眠[ねむ]くなってしまう' }, { id: 'd', text: '本[ほん]の世界[せかい]に入[はい]り込[こ]みやすい' }], answerId: 'b', evidenceSentenceIds: ['s3'], explanation: { id: 'Kalimat s3 menyebut di ruangan hening total justru suara jarum jam atau suara kecil mudah mengganggu.', en: 'Sentence s3 notes that tiny sounds like a ticking clock become distracting in total silence.' } },
    { id: 'N3F2-S2-Q22', sectionIndex: 1, kind: 'reading', subSkill: 'reading-long', readingPassageId: 'N3-F02-RD4', mondaiLabel: MONDAI_LABELS.readingLong, prompt: '駅前[えきまえ]を「歩[ある]ける広場[ひろば]」に変[か]える前[まえ]に、地元[じもと]の商店主[しょうてんしゅ]が不安[ふあん]に思[おも]っていたことは何[なに]か。', options: [{ id: 'a', text: 'ベンチの維持[いじ]費[ひ]が高[たか]くなりすぎること' }, { id: 'b', text: '車[くるま]で来[く]る客[きゃく]が減[へ]るのではないかということ' }, { id: 'c', text: '電車[でんしゃ]の本数[ほんすう]が減[へ]ること' }, { id: 'd', text: '高齢者[こうれいしゃ]が駅[えき]に来[こ]られなくなること' }], answerId: 'b', evidenceSentenceIds: ['s3'], explanation: { id: 'Kalimat s3 menyebut pemilik toko awalnya khawatir pelanggan bermobil akan berkurang.', en: 'Sentence s3 notes shopkeepers initially worried car-driving customers would decrease.' } },
    { id: 'N3F2-S2-Q23', sectionIndex: 1, kind: 'reading', subSkill: 'reading-long', readingPassageId: 'N3-F02-RD4', mondaiLabel: MONDAI_LABELS.readingLong, prompt: '実際[じっさい]に広場[ひろば]を開[ひら]いた結果[けっか]、多[おお]くの地域[ちいき]でどのような変化[へんか]が起[お]きたか。', options: [{ id: 'a', text: '周辺[しゅうへん]の店[みせ]への滞在[たいざい]時間[じかん]が長[なが]くなり、売[う]り上[あ]げが伸[の]びた' }, { id: 'b', text: '駐車場[ちゅうしゃじょう]が不足[ふそく]して客[きゃく]が半減[はんげん]した' }, { id: 'c', text: '人[ひと]が通過[つうか]するだけの場所[ばしょ]になった' }, { id: 'd', text: '車[くるま]の通行[つうこう]量[りょう]が以前[いぜん]より増[ふ]えた' }], answerId: 'a', evidenceSentenceIds: ['s4'], explanation: { id: 'Kalimat s4 menyebut keluarga & lansia merasa aman singgah, waktu kunjung bertambah, dan omzet toko sekitar meningkat.', en: 'Sentence s4 reports longer dwell times at nearby shops and higher sales.' } },
    { id: 'N3F2-S2-Q24', sectionIndex: 1, kind: 'reading', subSkill: 'reading-long', readingPassageId: 'N3-F02-RD4', mondaiLabel: MONDAI_LABELS.readingLong, prompt: 'この文章[ぶんしょう]の結論[けつろん]として最[もっと]も適切[てきせつ]なものはどれか。', options: [{ id: 'a', text: '町[まち]のにぎわいは車[くるま]の台数[だいすう]より人[ひと]の居心地[いごこち]の良[よ]さから生[う]まれる' }, { id: 'b', text: '駅前[えきまえ]にはできるだけ多[おお]くの駐車場[ちゅうしゃじょう]を作[つく]るべきだ' }, { id: 'c', text: '地方[ちほう]都市[とし]では車[くるま]の通行[つうこう]を完全[かんぜん]に禁止[きんし]すべきだ' }, { id: 'd', text: '商店街[しょうてんがい]より大型[おおがた]スーパーを増[ふ]やす方[ほう]がよい' }], answerId: 'a', evidenceSentenceIds: ['s5'], explanation: { id: 'Kalimat s5 menegaskan keramaian kota lahir dari kenyamanan manusia, bukan jumlah mobil.', en: 'Sentence s5 concludes that urban vitality grows from human comfort rather than car numbers.' } },
    { id: 'N3F2-S2-Q25', sectionIndex: 1, kind: 'reading', subSkill: 'reading-info', readingPassageId: 'N3-F02-RD5', mondaiLabel: MONDAI_LABELS.readingInfoN3, prompt: '大人[おとな]一[ひと]人が土曜日[どようび]に2時間[じかん]半[はん]プールを利用[りよう]し、キャップをレンタルした場合[ばあい]、合計[ごうけい]いくらか。', options: [{ id: 'a', text: '700円[えん]' }, { id: 'b', text: '750円[えん]' }, { id: 'c', text: '850円[えん]' }, { id: 'd', text: '900円[えん]' }], answerId: 'c', evidenceSentenceIds: ['r1', 'n1'], explanation: { id: 'Dewasa akhir pekan 2 jam = 600 yen + perpanjangan 30 menit = 150 yen + sewa topi renang = 100 yen -> total 850 yen.', en: 'Adult weekend 2h (600) + 30m extension (150) + cap rental (100) = 850 yen.' } },
    { id: 'N3F2-S2-Q26', sectionIndex: 1, kind: 'reading', subSkill: 'reading-info', readingPassageId: 'N3-F02-RD5', mondaiLabel: MONDAI_LABELS.readingInfoN3, prompt: '火曜日[かようび]が祝日[しゅくじつ]の週[しゅう]、プールが休館[きゅうかん]になるのは何曜日[なんようび]か。', options: [{ id: 'a', text: '月曜日[げつようび]' }, { id: 'b', text: '火曜日[かようび]' }, { id: 'c', text: '水曜日[すいようび]' }, { id: 'd', text: '休館[きゅうかん]なし' }], answerId: 'c', evidenceSentenceIds: ['n2'], explanation: { id: 'Catatan n2 menyatakan jika Selasa adalah hari libur nasional, libur perawatan digeser ke Rabu berikutnya (翌水曜日休館).', en: 'Note n2 specifies that if Tuesday is a national holiday, the pool closes the following Wednesday.' } },

    // ===== SECTION 3: CHOUKAI (16 Q: 4 Task + 3 Point + 3 Gist + 3 Utterance + 3 Response) =====
    {
      id: 'N3F2-S3-Q01', sectionIndex: 2, kind: 'listening', subSkill: 'listening-task', mondaiLabel: MONDAI_LABELS.listeningTask,
      prompt: '男[おとこ]の人[ひと]はこのあと、出張[しゅっちょう]の準備[じゅんび]としてまず何[なに]をしますか。',
      options: [
        { id: 'a', text: 'ホテルに電話[でんわ]する', visualId: 'trip-call-hotel' },
        { id: 'b', text: '取引先[とりひきさき]にメールを送[おく]る', visualId: 'trip-email' },
        { id: 'c', text: '資料[しりょう]を印刷[いんさつ]する', visualId: 'trip-print' },
        { id: 'd', text: '新幹線[しんかんせん]の切符[きっぷ]を買[か]う', visualId: 'trip-shinkansen' },
      ],
      answerId: 'a', evidenceTurnIds: ['t3'],
      explanation: { id: 'Tiket kereta dan email klien sudah beres; karena jadwal tiba menjadi malam hari, ia harus menelepon hotel terlebih dulu untuk memberi tahu check-in terlambat.', en: 'Train tickets and client email are done; since arrival is now late at night, he must call the hotel first about late check-in.' },
      listening: {
        mondai: 'task', glossary: [{ term: 'チェックイン', reading: 'チェックイン', meaning: { id: 'registrasi masuk hotel', en: 'hotel check-in' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '会社[かいしゃ]で男[おとこ]の人[ひと]と女[おんな]の人[ひと]が出張[しゅっちょう]の打[う]ち合[あ]わせをしています。男[おとこ]の人[ひと]はまず何[なに]をしますか。', translation: { id: 'Di kantor, pria dan wanita membahas persiapan dinas. Apa yang pertama kali dilakukan pria?', en: 'At work, a man and woman discuss a business trip. What will the man do first?' } },
          { id: 't2', role: 'male', section: 'dialogue', text: '新幹線[しんかんせん]の切符[きっぷ]も買[か]ったし、取引先[とりひきさき]への確認[かくにん]メールも送[おく]ったよ。あと、資料[しりょう]を印刷[いんさつ]しようかな。', translation: { id: 'Tiket Shinkansen sudah kubeli dan email konfirmasi ke klien sudah kukirim. Selanjutnya kucetak materinya ya?', en: 'I bought the Shinkansen ticket and emailed the client. Shall I print the handouts next?' } },
          { id: 't3', role: 'female', section: 'dialogue', text: 'あ、到着[とうちゃく]が夜[よる]十時[じゅうじ]すぎになるんでしょう？キャンセル扱[あつか]いにならないよう、先[さき]にホテルへ電話[でんわ]して遅[おそ]くなることを伝[つた]えた方[ほう]がいいよ。', translation: { id: 'Oh, tibanya lewat jam 10 malam kan? Agar tidak dianggap batal, lebih baik telepon hotel dulu untuk kabari datang terlambat.', en: 'Since you arrive past 10 PM, call the hotel first to let them know you will check in late so they do not cancel your room.' } },
          { id: 't4', role: 'narrator', section: 'question', text: '男[おとこ]の人[ひと]はまず何[なに]をしますか。', translation: { id: 'Apa yang pertama kali dilakukan pria?', en: 'What will the man do first?' } },
        ],
      },
    },
    {
      id: 'N3F2-S3-Q02', sectionIndex: 2, kind: 'listening', subSkill: 'listening-task', mondaiLabel: MONDAI_LABELS.listeningTask,
      prompt: '女[おんな]の人[ひと]は本[ほん]の貸出[かしだし]期間[きかん]をどうやって延長[えんちょう]しますか。',
      options: [
        { id: 'a', text: '利用者[りようしゃ]カードを作[つく]り直[なお]す', visualId: 'renew-card' },
        { id: 'b', text: 'カウンターへ直接[ちょくせつ]行[い]く', visualId: 'renew-counter' },
        { id: 'c', text: '別[べつ]の本[ほん]を予約[よやく]する', visualId: 'renew-reserve' },
        { id: 'd', text: '図書館[としょかん]のウェブサイトから手続[てつづ]きする', visualId: 'renew-web' },
      ],
      answerId: 'd', evidenceTurnIds: ['t3'],
      explanation: { id: 'Karena belum ada pemesan berikutnya, petugas menjelaskan perpanjangan cukup dilakukan lewat situs web perpustakaan tanpa datang ke loket.', en: 'Since nobody else has reserved it, the librarian says she can renew online via the website without visiting the counter.' },
      listening: {
        mondai: 'task', glossary: [{ term: '延長', reading: 'えんちょう', meaning: { id: 'perpanjangan', en: 'extension / renewal' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '女[おんな]の人[ひと]が図書館[としょかん]に電話[でんわ]しています。女[おんな]の人[ひと]はどうやって期間[きかん]を延長[えんちょう]しますか。', translation: { id: 'Wanita menelepon perpustakaan. Bagaimana ia memperpanjang masa pinjam?', en: 'A woman calls the library. How will she renew her book?' } },
          { id: 't2', role: 'female', section: 'dialogue', text: '今[いま]借[か]りている本[ほん]をもう一週間[いっしゅうかん]延長[えんちょう]したいんですが、カウンターまで本[ほん]を持[も]って行[い]く必要[ひつよう]がありますか。', translation: { id: 'Saya ingin memperpanjang buku yang sedang dipinjam seminggu lagi, apakah harus membawanya ke loket?', en: 'I want to extend my borrowed book by a week—do I need to bring it to the counter?' } },
          { id: 't3', role: 'male', section: 'dialogue', text: '次[つぎ]の予約[よやく]が入[はい]っていなければ、ご自宅[じたく]から図書館[としょかん]のウェブサイトにログインして簡単[かんたん]に延長[えんちょう]できますよ。', translation: { id: 'Jika tidak ada antrean reservasi, Anda cukup masuk ke situs web perpustakaan dari rumah untuk memperpanjang dengan mudah.', en: 'If there is no waitlist, you can easily renew it from home by logging into the library website.' } },
          { id: 't4', role: 'narrator', section: 'question', text: '女[おんな]の人[ひと]はどうやって期間[きかん]を延長[えんちょう]しますか。', translation: { id: 'Bagaimana wanita memperpanjang masa pinjam buku?', en: 'How will the woman extend the loan?' } },
        ],
      },
    },
    {
      id: 'N3F2-S3-Q03', sectionIndex: 2, kind: 'listening', subSkill: 'listening-task', mondaiLabel: MONDAI_LABELS.listeningTask,
      prompt: '男[おとこ]の人[ひと]はパーティーのために何[なに]を買[か]っていきますか。',
      options: [
        { id: 'a', text: 'ケーキ', visualId: 'party-cake' },
        { id: 'b', text: '飲[の]み物[もの]', visualId: 'party-drinks' },
        { id: 'c', text: 'ピザとサラダ', visualId: 'party-pizza-salad' },
        { id: 'd', text: '紙皿[かみざら]と紙[かみ]コップ', visualId: 'party-plates-cups' },
      ],
      answerId: 'd', evidenceTurnIds: ['t3'],
      explanation: { id: 'Makanan, kue, dan minuman sudah diurus teman lain; pria diminta membeli piring kertas dan gelas kertas (紙皿と紙コップ).', en: 'Food, cake, and drinks are covered by others; he is asked to buy paper plates and cups.' },
      listening: {
        mondai: 'task', glossary: [{ term: '紙皿', reading: 'かみざら', meaning: { id: 'piring kertas', en: 'paper plates' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '女[おんな]の人[ひと]と男[おとこ]の人[ひと]が歓迎会[かんげいかい]の準備[じゅんび]を話[はな]しています。男[おとこ]の人[ひと]は何[なに]を買[か]いますか。', translation: { id: 'Wanita dan pria membahas persiapan pesta penyambutan. Apa yang dibeli pria?', en: 'A woman and man plan a welcome party. What will the man buy?' } },
          { id: 't2', role: 'male', section: 'dialogue', text: '今夜[こんや]の歓迎会[かんげいかい]、僕[ぼく]は飲[の]み物[もの]かケーキを買[か]っていこうか。', translation: { id: 'Untuk pesta malam ini, kubelikan minuman atau kue?', en: 'For tonight’s party, should I buy drinks or cake?' } },
          { id: 't3', role: 'female', section: 'dialogue', text: 'ピザと飲[の]み物[もの]は注文[ちゅうもん]済[ず]みで、ケーキは佐藤[さとう]さんが持[も]ってくるよ。紙皿[かみざら]と紙[かみ]コップが足[た]りないから、それをお願い[ねが]いできる？', translation: { id: 'Pizza dan minuman sudah dipesan, kue dibawa Sato. Piring dan gelas kertas kurang, bisa tolong belikan itu?', en: 'Pizza and drinks are ordered and Sato is bringing cake. We are short on paper plates and cups—could you pick those up?' } },
          { id: 't4', role: 'narrator', section: 'question', text: '男[おとこ]の人[ひと]は何[なに]を買[か]っていきますか。', translation: { id: 'Apa yang akan dibeli pria?', en: 'What will the man buy?' } },
        ],
      },
    },
    {
      id: 'N3F2-S3-Q04', sectionIndex: 2, kind: 'listening', subSkill: 'listening-task', mondaiLabel: MONDAI_LABELS.listeningTask,
      prompt: '男[おとこ]の学生[がくせい]はゼミの合宿[がっしゅく]に何[なに]を必[かなら]ず持[も]っていきますか。',
      options: [
        { id: 'a', text: 'カメラと辞書[じしょ]', visualId: 'sports-cam-dict' },
        { id: 'b', text: 'ノートと筆記[ひっき]用具[ようぐ]', visualId: 'sports-note-pen' },
        { id: 'c', text: '水筒[すいとう]とタオル', visualId: 'sports-water-towel' },
        { id: 'd', text: '電子[でんし]辞書[じしょ]だけ', visualId: 'sports-dict' },
      ],
      answerId: 'b', evidenceTurnIds: ['t2'],
      explanation: { id: 'Dosen menjelaskan materi cetak disediakan di lokasi, tetapi mahasiswa wajib membawa buku catatan dan alat tulis (ノートと筆記用具).', en: 'The professor says printed handouts are provided, but students must bring notebooks and writing utensils.' },
      listening: {
        mondai: 'task', glossary: [{ term: '筆記用具', reading: 'ひっきようぐ', meaning: { id: 'alat tulis', en: 'writing utensils' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '大学[だいがく]で先生[せんせい]がゼミ合宿[がっしゅく]について説明[せつめい]しています。学生[がくせい]は何[なに]を必[かなら]ず持[も]っていきますか。', translation: { id: 'Di kampus dosen menjelaskan kemah seminar. Apa yang wajib dibawa mahasiswa?', en: 'At university a professor briefs students on a seminar camp. What must students bring?' } },
          { id: 't2', role: 'male', section: 'dialogue', text: '来週[らいしゅう]のゼミ合宿[がっしゅく]ですが、発表[はっぴょう]資料[しりょう]やタオルは宿泊先[しゅくはくさき]で用意[ようい]されています。ただし、グループ討議[とうぎ]で使[つか]いますので、ノートと筆記[ひっき]用具[ようぐ]は必[かなら]ず各自[かくじ]で持参[じさん]してください。', translation: { id: 'Untuk kemah seminar minggu depan, materi dan handuk disiapkan penginapan. Namun buku catatan dan alat tulis wajib dibawa masing-masing untuk diskusi kelompok.', en: 'For next week’s camp, handouts and towels are provided at the lodge, but everyone must bring a notebook and writing utensils for group discussions.' } },
          { id: 't3', role: 'narrator', section: 'question', text: '学生[がくせい]は何[なに]を必[かなら]ず持[も]っていきますか。', translation: { id: 'Apa yang wajib dibawa mahasiswa?', en: 'What must students be sure to bring?' } },
        ],
      },
    },

    {
      id: 'N3F2-S3-Q05', sectionIndex: 2, kind: 'listening', subSkill: 'listening-point', mondaiLabel: MONDAI_LABELS.listeningPoint,
      prompt: '女[おんな]の人[ひと]はどうして新[あたら]しいパン屋[や]によく通[かよ]っていますか。',
      options: [{ id: 'a', text: '24時間[じかん]営業[えいぎょう]しているから' }, { id: 'b', text: '国産[こくさん]小麦[こむぎ]を使[つか]っていて味[あじ]がいいから' }, { id: 'c', text: '家[いえ]のすぐ隣[となり]にあるから' }, { id: 'd', text: 'どのパンも百円[ひゃくえん]均一[きんいつ]だから' }],
      answerId: 'b', evidenceTurnIds: ['t3'],
      explanation: { id: 'Walau agak jauh dari rumah dan tidak murah, ia sering datang karena memakai gandum lokal dengan aroma dan rasa yang lezat.', en: 'Though slightly far and not cheap, she goes often because they use domestic wheat and the flavor is wonderful.' },
      listening: {
        mondai: 'point', glossary: [{ term: '国産', reading: 'こくさん', meaning: { id: 'produksi dalam negeri', en: 'domestically produced' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '女[おんな]の人[ひと]と男[おとこ]の人[ひと]がパン屋[や]について話[はな]しています。女[おんな]の人[ひと]はどうしてその店[みせ]によく通[かよ]っていますか。', translation: { id: 'Wanita dan pria membicarakan toko roti. Mengapa wanita sering datang ke toko itu?', en: 'A woman and man talk about a bakery. Why does she visit it often?' } },
          { id: 't2', role: 'male', section: 'dialogue', text: '駅前[えきまえ]にできたパン屋[や]、よく行[い]ってるんだって？安[やす]いの？', translation: { id: 'Katanya kamu sering ke toko roti baru depan stasiun? Murah ya?', en: 'Heard you go to the new station bakery often—is it cheap?' } },
          { id: 't3', role: 'female', section: 'dialogue', text: '値段[ねだん]は少[すこ]し高[たか]めなんだけど、国産[こくさん]小麦[こむぎ]にこだわっていて、焼[や]き立[た]ての香[かお]りと味[あじ]が全然[ぜんぜん]違[ちが]うの。多少[たしょう]歩[ある]いても買[か]いたくなるよ。', translation: { id: 'Harganya agak mahal, tapi mereka memakai gandum lokal sehingga aroma dan rasa roti hangatnya beda jauh. Walau jalan sedikit tetap ingin beli.', en: 'Prices are a bit high, but they insist on domestic wheat and the fresh aroma and flavor are on another level.' } },
          { id: 't4', role: 'narrator', section: 'question', text: '女[おんな]の人[ひと]はどうしてその店[みせ]によく通[かよ]っていますか。', translation: { id: 'Mengapa wanita sering datang ke toko itu?', en: 'Why does the woman visit that bakery often?' } },
        ],
      },
    },
    {
      id: 'N3F2-S3-Q06', sectionIndex: 2, kind: 'listening', subSkill: 'listening-point', mondaiLabel: MONDAI_LABELS.listeningPoint,
      prompt: '男[おとこ]の人[ひと]が旅行[りょこう]の移動[いどう]手段[しゅだん]に夜行[やこう]バスではなく新幹線[しんかんせん]を選[えら]んだ理由[りゆう]は何[なに]ですか。',
      options: [{ id: 'a', text: '夜行[やこう]バスが満席[まんせき]だったから' }, { id: 'b', text: '現地[げんち]に着[つ]いたあと疲[つか]れを残[のこ]したくないから' }, { id: 'c', text: '新幹線[しんかんせん]の方[ほう]が運賃[うんちん]が安[やす]かったから' }, { id: 'd', text: '駅[えき]の弁当[べんとう]を食[た]べたかったから' }],
      answerId: 'b', evidenceTurnIds: ['t3'],
      explanation: { id: 'Karena jadwal wisata padat sejak pagi, ia memilih Shinkansen agar tidak kelelahan saat tiba di lokasi.', en: 'With a packed sightseeing schedule starting early, he picked the Shinkansen so he would not arrive exhausted.' },
      listening: {
        mondai: 'point', glossary: [{ term: '夜行バス', reading: 'やこうバス', meaning: { id: 'bus malam', en: 'overnight bus' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '男[おとこ]の人[ひと]と女[おんな]の人[ひと]が旅行[りょこう]の計画[けいかく]を話[はな]しています。男[おとこ]の人[ひと]はどうして新幹線[しんかんせん]を選[えら]びましたか。', translation: { id: 'Pria dan wanita membahas rencana liburan. Mengapa pria memilih Shinkansen?', en: 'A man and woman discuss travel plans. Why did the man choose the Shinkansen?' } },
          { id: 't2', role: 'female', section: 'dialogue', text: '京都[きょうと]旅行[りょこう]、安[やす]い夜行[やこう]バスで行[い]くって言[い]ってなかった？', translation: { id: 'Bukannya kemarin bilang ke Kyoto naik bus malam yang murah?', en: 'Didn’t you say you were taking the cheap overnight bus to Kyoto?' } },
          { id: 't3', role: 'male', section: 'dialogue', text: '迷[まよ]ったんだけど、バスだとあまり眠[ねむ]れなくて翌日[よくじつ]つらいんだよね。せっかくの休[やす]みだし、着[つ]いてすぐ元氣[げんき]に動[うご]けるよう新幹線[しんかんせん]にしたよ。', translation: { id: 'Sempat ragu, tapi di bus sulit tidur sehingga besoknya lelah. Mumpung liburan, aku pilih Shinkansen supaya langsung bugar begitu sampai.', en: 'I debated it, but I sleep poorly on buses and feel worn out the next day, so I chose the Shinkansen to arrive energized.' } },
          { id: 't4', role: 'narrator', section: 'question', text: '男[おとこ]の人[ひと]はどうして新幹線[しんかんせん]を選[えら]びましたか。', translation: { id: 'Mengapa pria memilih Shinkansen?', en: 'Why did the man choose the Shinkansen?' } },
        ],
      },
    },
    {
      id: 'N3F2-S3-Q07', sectionIndex: 2, kind: 'listening', subSkill: 'listening-point', mondaiLabel: MONDAI_LABELS.listeningPoint,
      prompt: '新[あたら]しいアプリで最[もっと]も好評[こうひょう]な機能[きのう]はどれですか。',
      options: [{ id: 'a', text: '友達[ともだち]と写真[しゃしん]を共有[きょうゆう]する機能[きのう]' }, { id: 'b', text: 'オフラインでも単語帳[たんごちょう]を復習[ふくしゅう]できる機能[きのう]' }, { id: 'c', text: '毎日[まいにち]の歩数[ほすう]を記録[きろく]する機能[きのう]' }, { id: 'd', text: '自動[じどう]で天気[てんき]予報[よほう]を知[し]らせる機能[きのう]' }],
      answerId: 'b', evidenceTurnIds: ['t2'],
      explanation: { id: 'Berdasarkan survei pengguna, fitur yang paling disukai adalah ulasan kartu kosakata secara luring (offline) saat di kereta bawah tanah.', en: 'According to user surveys, the most praised feature is reviewing vocabulary flashcards offline on the subway.' },
      listening: {
        mondai: 'point', glossary: [{ term: '好評', reading: 'こうひょう', meaning: { id: 'mendapat ulasan positif / populer', en: 'well-received / favorable reviews' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: 'ラジオでアプリ開発者[かいはつしゃ]が話[はな]しています。最[もっと]も好評[こうひょう]な機能[きのう]はどれですか。', translation: { id: 'Di radio, pengembang aplikasi berbicara. Fitur apa yang paling disukai?', en: 'An app developer speaks on the radio. Which feature is most popular?' } },
          { id: 't2', role: 'female', section: 'dialogue', text: '私[わたし]たちが作[つく]った語学[ごがく]アプリでは、利用者[りようしゃ]アンケートで「地下鉄[ちかてつ]など電波[でんぱ]の届[とど]かない場所[ばしょ]でも単語帳[たんごちょう]をオフラインで復習[ふくしゅう]できる点[てん]が一番[いちばん]便利[べんり]」という声[こえ]を最[もっと]も多[おお]くいただきました。', translation: { id: 'Pada survei pengguna aplikasi bahasa kami, suara terbanyak memuji fitur mengulas kosakata secara offline di tempat tanpa sinyal seperti kereta bawah tanah.', en: 'In user surveys for our language app, the top praise was for being able to review vocabulary decks offline even in subways with no signal.' } },
          { id: 't3', role: 'narrator', section: 'question', text: '最[もっと]も好評[こうひょう]な機能[きのう]はどれですか。', translation: { id: 'Fitur apa yang paling mendapat sambutan baik?', en: 'Which feature received the best feedback?' } },
        ],
      },
    },

    // --- Mondai 3: Gist (3 Q, audioOnlyQuestion + audioOnlyOptions) ---
    {
      id: 'N3F2-S3-Q08', sectionIndex: 2, kind: 'listening', subSkill: 'listening-gist', mondaiLabel: MONDAI_LABELS.listeningGist,
      prompt: '女[おんな]の人[ひと]は何[なに]を勧[すす]めていますか。',
      options: [{ id: 'a', text: '毎朝[まいあさ]十[じゅう]キロ走[はし]ること' }, { id: 'b', text: 'ベランダで手軽[てがる]にハーブを育[そだ]てること' }, { id: 'c', text: '高価[こうか]な観葉[かんよう]植物[しょくぶつ]を買[か]うこと' }, { id: 'd', text: '毎日[まいにち]スーパーで有機[ゆうき]野菜[やさい]を買[か]うこと' }],
      answerId: 'b', evidenceTurnIds: ['t2', 't3'],
      explanation: { id: 'Pembicara menyarankan menanam herba seperti basil atau mint secara mudah di balkon untuk menyegarkan suasana sekaligus dipakai memasak.', en: 'The speaker recommends easily growing herbs like basil or mint on a balcony for cooking and refreshment.' },
      listening: {
        mondai: 'gist', audioOnlyQuestion: true, audioOnlyOptions: true,
        glossary: [{ term: '手軽', reading: 'てがる', meaning: { id: 'mudah / praktis', en: 'simple / handy' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '生活[せいかつ]情報[じょうほう]番組[ばんぐみ]で女[おんな]の人[ひと]が話[はな]しています。', translation: { id: 'Di acara gaya hidup seorang wanita berbicara.', en: 'A woman speaks on a lifestyle show.' } },
          { id: 't2', role: 'female', section: 'dialogue', text: 'マンション住[ず]まいで庭[にわ]がなくても、ベランダの小[ちい]さなスペースでバジルやミントなどのハーブを育[そだ]ててみませんか。', translation: { id: 'Meski tinggal di apartemen tanpa halaman, bagaimana kalau mencoba menanam basil atau mint di sudut kecil balkon?', en: 'Even without a yard in an apartment, why not try growing herbs like basil or mint in a small balcony corner?' } },
          { id: 't3', role: 'female', section: 'dialogue', text: '水[みず]やりだけで手軽[てがる]に育[そだ]ち、料理[りょうり]に少[すこ]し添[そ]えるだけで毎日[まいにち]の食卓[しょくたく]が華[はな]やかになりますよ。', translation: { id: 'Cukup disiram mudah tumbuh, dan menambahkan sedikit ke masakan membuat meja makan sehari-hari makin segar.', en: 'They grow easily with simple watering and brighten up everyday meals with just a pinch.' } },
          { id: 't4', role: 'narrator', section: 'question', text: '女[おんな]の人[ひと]は何[なに]を勧[すす]めていますか。', translation: { id: 'Apa yang disarankan pembicara wanita?', en: 'What is the woman recommending?' } },
        ],
      },
    },
    {
      id: 'N3F2-S3-Q09', sectionIndex: 2, kind: 'listening', subSkill: 'listening-gist', mondaiLabel: MONDAI_LABELS.listeningGist,
      prompt: '男[おとこ]の人[ひと]はなぜ「買[か]い物[もの]リスト」を作[つく]るのが良[よ]いと言[い]っていますか。',
      options: [{ id: 'a', text: 'レジの並[なら]ぶ時間[じかん]が長[なが]くなるから' }, { id: 'b', text: '買[か]い忘[わす]れと衝動[しょうどう]買[が]いの両方[りょうほう]を防[ふせ]げるから' }, { id: 'c', text: '店[みせ]のポイントが二倍[にばい]になるから' }, { id: 'd', text: '家族[かぞく]の好[す]き嫌[きら]いが減[へ]るから' }],
      answerId: 'b', evidenceTurnIds: ['t2', 't3'],
      explanation: { id: 'Membuat daftar belanja sebelum ke supermarket mencegah lupa membeli barang penting sekaligus menahan pembelian impulsif.', en: 'Writing a shopping list prevents both forgetting essentials and impulse buying.' },
      listening: {
        mondai: 'gist', audioOnlyQuestion: true, audioOnlyOptions: true,
        glossary: [{ term: '衝動買い', reading: 'しょうどうがい', meaning: { id: 'belanja impulsif', en: 'impulse buying' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '家計[かけい]アドバイザーの男[おとこ]の人[ひと]が話[はな]しています。', translation: { id: 'Seorang penasihat keuangan keluarga berbicara.', en: 'A household finance advisor is speaking.' } },
          { id: 't2', role: 'male', section: 'dialogue', text: '食費[しょくひ]を無理[むり]なく抑[おさ]えるコツは、スーパーへ行[い]く前[まえ]に冷蔵庫[れいぞうこ]の中[なか]を確認[かくにん]して買[か]い物[もの]リストを作[つく]ることです。', translation: { id: 'Tips hemat belanja makan tanpa tertekan adalah mengecek isi kulkas lalu membuat daftar belanja sebelum ke supermarket.', en: 'The key to trimming grocery bills effortlessly is checking the fridge and making a shopping list beforehand.' } },
          { id: 't3', role: 'male', section: 'dialogue', text: 'メモを見[み]ながら回[まわ]れば、必要[ひつよう]なものの買[か]い忘[わす]れを防[ふせ]げるだけでなく、ついお菓子[かし]などを買[か]ってしまう衝動[しょうどう]買[が]いもぐっと減[へ]ります。', translation: { id: 'Berbelanja mengikuti catatan bukan hanya mencegah lupa beli barang penting, tetapi juga menekan jauh pembelian impulsif.', en: 'Shopping from a list prevents forgetting necessities while sharply reducing impulse purchases.' } },
          { id: 't4', role: 'narrator', section: 'question', text: '男[おとこ]の人[ひと]は買[か]い物[もの]リストのどんな効果[こうか]を挙[あ]げていますか。', translation: { id: 'Manfaat apa dari daftar belanja yang disebutkan pembicara?', en: 'What benefits of a shopping list does the speaker mention?' } },
        ],
      },
    },
    {
      id: 'N3F2-S3-Q10', sectionIndex: 2, kind: 'listening', subSkill: 'listening-gist', mondaiLabel: MONDAI_LABELS.listeningGist,
      prompt: 'この放送[ほうそう]のテーマは何[なに]ですか。',
      options: [{ id: 'a', text: '災害[さいがい]に備[そな]えた非常[ひじょう]食[しょく]のローリングストック法[ほう]' }, { id: 'b', text: '新[あたら]しい缶詰[かんづめ]工場[こうじょう]の見学[けんがく]ツアー' }, { id: 'c', text: '地震[じしん]予知[よち]アプリのダウンロード方法[ほうほう]' }, { id: 'd', text: 'キャンプ料理[りょうり]のコンテスト結果[けっか]' }],
      answerId: 'a', evidenceTurnIds: ['t2', 't3'],
      explanation: { id: 'Siaran menjelaskan metode rolling stock (memakan stok makanan darurat dalam keseharian lalu menggantinya agar selalu baru tanpa kedaluwarsa).', en: 'The broadcast explains the rolling-stock method of rotating emergency food in daily meals so supplies stay fresh.' },
      listening: {
        mondai: 'gist', audioOnlyQuestion: true, audioOnlyOptions: true,
        glossary: [{ term: '賞味期限', reading: 'しょうみきげん', meaning: { id: 'tanggal kedaluwarsa terbaik', en: 'best-before date' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '防災[ぼうさい]番組[ばんぐみ]でアナウンサーが話[はな]しています。', translation: { id: 'Di acara kesiapsiagaan bencana, penyiar berbicara.', en: 'An announcer speaks on a disaster-preparedness program.' } },
          { id: 't2', role: 'female', section: 'dialogue', text: '災害[さいがい]用[よう]の非常[ひじょう]食[しょく]、気づいたら賞味[しょうみ]期限[きげん]が切[き]れていたことはありませんか。そこで注目[ちゅうもく]されているのが「ローリングストック」という方法[ほうほう]です。', translation: { id: 'Pernahkah stok makanan darurat ternyata sudah kedaluwarsa? Maka kini dikenal metode "rolling stock".', en: 'Ever noticed your emergency food expired? A method called “rolling stock” is gaining attention.' } },
          { id: 't3', role: 'female', section: 'dialogue', text: '普段[ふだん]から缶詰[かんづめ]やレトルト食品[しょくひん]を多[おお]めに買[か]って日常[にちじょう]で食[た]べ、減[へ]った分[ぶん]を買[か]い足[た]すことで、常[つね]に新[あたら]しい備[そな]えを保[たも]てます。', translation: { id: 'Dengan membeli makanan kaleng sedikit lebih banyak untuk dimakan sehari-hari lalu membeli gantinya, stok darurat selalu terjaga baru.', en: 'By buying extra canned and retort foods, eating them normally, and replenishing what you use, your emergency supply stays fresh.' } },
          { id: 't4', role: 'narrator', section: 'question', text: 'この放送[ほうそう]のテーマは何[なに]ですか。', translation: { id: 'Apakah tema siaran ini?', en: 'What is the theme of this broadcast?' } },
        ],
      },
    },

    // --- Mondai 4: Utterance Expressions (3 Q with situationCard) ---
    {
      id: 'N3F2-S3-Q11', sectionIndex: 2, kind: 'listening', subSkill: 'listening-utterance', mondaiLabel: MONDAI_LABELS.listeningUtteranceN3,
      prompt: '絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
      options: [
        { id: 'a', text: '１。在庫[ざいこ]を確認[かくにん]して、後[のち]ほど折[お]り返[かえ]しご連絡[れんらく]いたします。' },
        { id: 'b', text: '２。在庫[ざいこ]は自分で調べてください。' },
        { id: 'c', text: '３。もう電話[でんわ]を切[き]りますね。' },
      ],
      answerId: 'a', evidenceTurnIds: ['c1'],
      explanation: { id: 'Saat pelanggan menelepon menanyakan stok dan butuh dicek dulu, jawaban keigo profesional adalah 在庫を確認して、後ほど折り返しご連絡いたします.', en: 'When checking stock for a calling customer, the polite business response is 在庫を確認して、後ほど折り返しご連絡いたします.' },
      listening: {
        mondai: 'utterance', audioOnlyOptions: true,
        situationCard: {
          place: '店舗[てんぽ]・電話[でんわ]', speakerRole: '店員[てんいん]（あなた）', listenerRole: 'お客[きゃく]さま',
          description: '電話[でんわ]で商品[しょうひん]の在庫[ざいこ]を聞[き]かれましたが、確認[かくにん]に少[すこ]し時間[じかん]がかかります。かけ直[なお]すと伝[つた]えたいです。',
          descriptionTranslation: { id: 'Pelanggan menanyakan stok barang lewat telepon, tetapi butuh waktu mengecek sehingga kamu ingin menyampaikan akan menelepon balik.', en: 'A caller asks about item stock, which takes a moment to check; you want to say you will call back.' },
          illustration: 'phone-stock-callback',
        },
        glossary: [{ term: '折り返し', reading: 'おりかえし', meaning: { id: 'menelepon / menghubungi balik', en: 'calling back / by return' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: 'お客[きゃく]さまから電話[でんわ]で在庫[ざいこ]を聞[き]かれましたが、確認[かくにん]に時間[じかん]がかかります。何[なん]と言[い]いますか。', translation: { id: 'Pelanggan menanyakan stok lewat telepon dan perlu dicek dulu. Apa yang kamu katakan?', en: 'A customer asks about stock by phone and it takes time to verify. What do you say?' } },
          { id: 'c1', role: 'female', section: 'choice', choiceOptionId: 'a', text: '１。在庫[ざいこ]を確認[かくにん]して、後[のち]ほど折[お]り返[かえ]しご連絡[れんらく]いたします。', translation: { id: '1. Kami cek stoknya dulu lalu segera menghubungi Anda kembali.', en: '1. I will check our stock and call you back shortly.' } },
          { id: 'c2', role: 'female', section: 'choice', choiceOptionId: 'b', text: '２。在庫[ざいこ]は自分[じぶん]で調[しら]べてください。', translation: { id: '2. Silakan cek stoknya sendiri.', en: '2. Please check the stock yourself.' } },
          { id: 'c3', role: 'female', section: 'choice', choiceOptionId: 'c', text: '３。もう電話[でんわ]を切[き]りますね。', translation: { id: '3. Saya tutup teleponnya sekarang ya.', en: '3. I am hanging up now.' } },
        ],
      },
    },
    {
      id: 'N3F2-S3-Q12', sectionIndex: 2, kind: 'listening', subSkill: 'listening-utterance', mondaiLabel: MONDAI_LABELS.listeningUtteranceN3,
      prompt: '絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
      options: [
        { id: 'a', text: '１。病院[びょういん]の予約[よやく]を来週[らいしゅう]に変更[へんこう]していただけますか。' },
        { id: 'b', text: '２。病院[びょういん]の予約[よやく]をキャンセルしてあげます。' },
        { id: 'c', text: '３。病院[びょういん]に来週[らいしゅう]来[こ]ないでください。' },
      ],
      answerId: 'a', evidenceTurnIds: ['c1'],
      explanation: { id: 'Meminta staf klinik memindahkan jadwal janji temu ke minggu depan memakai 変更していただけますか.', en: 'Politely requesting a clinic appointment reschedule uses 変更していただけますか.' },
      listening: {
        mondai: 'utterance', audioOnlyOptions: true,
        situationCard: {
          place: 'クリニック（電話[でんわ]）', speakerRole: '患者[かんじゃ]（あなた）', listenerRole: '受付[うけつけ]',
          description: '急[きゅう]な仕事[しごと]が入[はい]り、明日[あした]の歯医者[はいしゃ]の予約[よやく]を来週[らいしゅう]に変[か]えてもらいたいです。',
          descriptionTranslation: { id: 'Ada urusan kerja mendadak, kamu menelepon klinik gigi untuk memindahkan janji besok ke minggu depan.', en: 'Urgent work came up, so you call the dental clinic to move tomorrow’s appointment to next week.' },
          illustration: 'clinic-reschedule',
        },
        glossary: [],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '急[きゅう]な仕事[しごと]が入[はい]ったので、歯医者[はいしゃ]の予約[よやく]を来週[らいしゅう]に変[か]えてもらいたいです。何[なん]と言[い]いますか。', translation: { id: 'Kamu ingin memindahkan jadwal dokter gigi ke minggu depan. Apa yang kamu katakan?', en: 'You need to reschedule your dentist appointment to next week. What do you say?' } },
          { id: 'c1', role: 'male', section: 'choice', choiceOptionId: 'a', text: '１。明日[あした]の予約[よやく]を来週[らいしゅう]に変更[へんこう]していただけますか。', translation: { id: '1. Bisakah jadwal besok diubah ke minggu depan?', en: '1. Could I reschedule tomorrow’s appointment to next week?' } },
          { id: 'c2', role: 'male', section: 'choice', choiceOptionId: 'b', text: '２。明日[あした]の予約[よやく]をキャンセルしてあげます。', translation: { id: '2. Saya batalkan jadwal besok untuk Anda.', en: '2. I will cancel tomorrow’s appointment for you.' } },
          { id: 'c3', role: 'male', section: 'choice', choiceOptionId: 'c', text: '３。病院[びょういん]に来週[らいしゅう]来[こ]ないでください。', translation: { id: '3. Tolong jangan datang ke klinik minggu depan.', en: '3. Please do not come to the clinic next week.' } },
        ],
      },
    },
    {
      id: 'N3F2-S3-Q13', sectionIndex: 2, kind: 'listening', subSkill: 'listening-utterance', mondaiLabel: MONDAI_LABELS.listeningUtteranceN3,
      prompt: '絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
      options: [
        { id: 'a', text: '１。顔色[かおいろ]が悪[わる]いですね、無理[むり]をしないで早[はや]く休[やす]んだ方[ほう]がいいですよ。' },
        { id: 'b', text: '２。顔色[かおいろ]が悪[わる]いですね、もっと残業[ざんぎょう]してください。' },
        { id: 'c', text: '３。顔色[かおいろ]が悪[わる]いですね、おめでとうございます。' },
      ],
      answerId: 'a', evidenceTurnIds: ['c1'],
      explanation: { id: 'Melihat rekan kerja tampak pucat kurang sehat, ungkapan perhatian yang tepat adalah 無理をしないで早く休んだ方がいいですよ.', en: 'Seeing a pale, unwell coworker, showing concern uses 無理をしないで早く休んだ方がいいですよ.' },
      listening: {
        mondai: 'utterance', audioOnlyOptions: true,
        situationCard: {
          place: 'オフィス', speakerRole: 'あなた', listenerRole: '同僚[どうりょう]',
          description: '同僚[どうりょう]の顔色[かおいろ]が悪[わる]く、体調[たいちょう]が悪[わる]そうです。心配[しんぱい]して声[こえ]をかけます。',
          descriptionTranslation: { id: 'Rekan kerjamu tampak pucat dan kurang enak badan; kamu menyapanya dengan penuh perhatian.', en: 'Your coworker looks pale and unwell; you speak to them with concern.' },
          illustration: 'office-sick-coworker',
        },
        glossary: [{ term: '顔色', reading: 'かおいろ', meaning: { id: 'rona wajah / ekspresi pucat', en: 'complexion' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '同僚[どうりょう]の顔色[かおいろ]が悪[わる]くて、つらそうです。何[なん]と声[こえ]をかけますか。', translation: { id: 'Rekan kerjamu terlihat pucat dan lemas. Apa yang kamu katakan?', en: 'Your coworker looks pale and unwell. What do you say?' } },
          { id: 'c1', role: 'female', section: 'choice', choiceOptionId: 'a', text: '１。顔色[かおいろ]が悪[わる]いですね、無理[むり]をしないで早[はや]く休[やす]んだ方[ほう]がいいですよ。', translation: { id: '1. Wajahmu pucat, jangan memaksakan diri, sebaiknya cepat istirahat.', en: '1. You look pale—do not push yourself, you should rest early.' } },
          { id: 'c2', role: 'female', section: 'choice', choiceOptionId: 'b', text: '２。顔色[かおいろ]が悪[わる]いですね、もっと残業[ざんぎょう]してください。', translation: { id: '2. Wajahmu pucat, tolong lembur lebih lama.', en: '2. You look pale—please work more overtime.' } },
          { id: 'c3', role: 'female', section: 'choice', choiceOptionId: 'c', text: '３。顔色[かおいろ]が悪[わる]いですね、おめでとうございます。', translation: { id: '3. Wajahmu pucat, selamat ya.', en: '3. You look pale—congratulations.' } },
        ],
      },
    },

    // --- Mondai 5: Quick Response (3 Q, audioOnlyOptions) ---
    {
      id: 'N3F2-S3-Q14', sectionIndex: 2, kind: 'listening', subSkill: 'listening-response', mondaiLabel: MONDAI_LABELS.listeningResponseN3,
      prompt: '話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
      options: [
        { id: 'a', text: '１。いえいえ、大[たい]したことないですよ。' },
        { id: 'b', text: '２。はい、きのう降[ふ]りました。' },
        { id: 'c', text: '３。いいえ、三階[さんがい]にあります。' },
      ],
      answerId: 'a', evidenceTurnIds: ['c1'],
      explanation: { id: 'Saat dipuji rekan kerja atas presentasi yang bagus, balasan rendah hati yang alami adalah いえいえ、大したことないですよ.', en: 'When complimented on a great presentation, a natural modest reply is いえいえ、大したことないですよ.' },
      listening: {
        mondai: 'response', audioOnlyOptions: true, glossary: [],
        turns: [
          { id: 't1', role: 'male', section: 'dialogue', text: 'さっきのプレゼン、すごく分[わ]かりやすかったよ。さすがだね。', translation: { id: 'Presentasi tadi mudah sekali dipahami. Hebat deh.', en: 'Your presentation earlier was super clear. Impressive as always.' } },
          { id: 'c1', role: 'female', section: 'choice', choiceOptionId: 'a', text: '１。いえいえ、大[たい]したことないですよ。', translation: { id: '1. Tidak kok, bukan hal besar.', en: '1. Not at all, it was nothing special.' } },
          { id: 'c2', role: 'female', section: 'choice', choiceOptionId: 'b', text: '２。はい、きのう降[ふ]りました。', translation: { id: '2. Ya, kemarin turun hujan.', en: '2. Yes, it rained yesterday.' } },
          { id: 'c3', role: 'female', section: 'choice', choiceOptionId: 'c', text: '３。いいえ、三階[さんがい]にあります。', translation: { id: '3. Tidak, ada di lantai tiga.', en: '3. No, it is on the third floor.' } },
        ],
      },
    },
    {
      id: 'N3F2-S3-Q15', sectionIndex: 2, kind: 'listening', subSkill: 'listening-response', mondaiLabel: MONDAI_LABELS.listeningResponseN3,
      prompt: '話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
      options: [
        { id: 'a', text: '１。すみません、急[きゅう]に用事[ようじ]ができて行[い]けなくなってしまったんです。' },
        { id: 'b', text: '２。はい、とても甘[あま]くておいしいです。' },
        { id: 'c', text: '３。いいえ、まだ買[か]っていません。' },
      ],
      answerId: 'a', evidenceTurnIds: ['c1'],
      explanation: { id: 'Ditanya apakah ikut pesta makan malam Jumat ini, menolak sopan karena ada urusan mendadak memakai すみません、急に用事ができて行けなくなってしまったんです.', en: 'Asked if you are joining Friday’s dinner, politely declining due to a sudden errand fits naturally.' },
      listening: {
        mondai: 'response', audioOnlyOptions: true, glossary: [],
        turns: [
          { id: 't1', role: 'female', section: 'dialogue', text: '今週[こんしゅう]の金曜日[きんようび]の食事会[しょくじかい]、山田[やまだ]さんも参加[さんか]されますよね？', translation: { id: 'Untuk makan bersama Jumat minggu ini, Yamada-san juga ikut kan?', en: 'You are joining this Friday’s dinner gathering too, right Yamada?' } },
          { id: 'c1', role: 'male', section: 'choice', choiceOptionId: 'a', text: '１。すみません、急[きゅう]に用事[ようじ]ができて行[い]けなくなってしまったんです。', translation: { id: '1. Maaf, ada urusan mendadak jadi tidak bisa hadir.', en: '1. Sorry, something urgent came up and I cannot make it.' } },
          { id: 'c2', role: 'male', section: 'choice', choiceOptionId: 'b', text: '２。はい、とても甘[あま]くておいしいです。', translation: { id: '2. Ya, sangat manis dan enak.', en: '2. Yes, it is very sweet and delicious.' } },
          { id: 'c3', role: 'male', section: 'choice', choiceOptionId: 'c', text: '３。いいえ、まだ買[か]っていません。', translation: { id: '3. Tidak, belum beli.', en: '3. No, I have not bought it yet.' } },
        ],
      },
    },
    {
      id: 'N3F2-S3-Q16', sectionIndex: 2, kind: 'listening', subSkill: 'listening-response', mondaiLabel: MONDAI_LABELS.listeningResponseN3,
      prompt: '話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
      options: [
        { id: 'a', text: '１。ええ、遠慮[えんりょ]なくどうぞ。' },
        { id: 'b', text: '２。いいえ、お先[さき]に失礼[しつれい]します。' },
        { id: 'c', text: '３。はい、お大事[だいじ]に。' },
      ],
      answerId: 'a', evidenceTurnIds: ['c1'],
      explanation: { id: 'Ketika orang lain meminta izin membuka jendela (窓を開けてもいいですか), mempersilakan dengan ramah adalah ええ、遠慮なくどうぞ.', en: 'When someone asks permission to open the window, warmly granting it uses ええ、遠慮なくどうぞ.' },
      listening: {
        mondai: 'response', audioOnlyOptions: true, glossary: [{ term: '遠慮なく', reading: 'えんりょなく', meaning: { id: 'tanpa sungkan', en: 'without hesitation' } }],
        turns: [
          { id: 't1', role: 'male', section: 'dialogue', text: '部屋[へや]が少[すこ]し暑[あつ]いので、窓[まど]を開[あ]けてもよろしいでしょうか。', translation: { id: 'Ruangannya agak panas, bolehkah saya membuka jendela?', en: 'The room is a bit warm—may I open the window?' } },
          { id: 'c1', role: 'female', section: 'choice', choiceOptionId: 'a', text: '１。ええ、遠慮[えんりょ]なくどうぞ。', translation: { id: '1. Ya, silakan tanpa sungkan.', en: '1. Yes, please go right ahead.' } },
          { id: 'c2', role: 'female', section: 'choice', choiceOptionId: 'b', text: '２。いいえ、お先[さき]に失礼[しつれい]します。', translation: { id: '2. Tidak, permisi pulang duluan.', en: '2. No, excuse me for leaving first.' } },
          { id: 'c3', role: 'female', section: 'choice', choiceOptionId: 'c', text: '３。はい、お大事[だいじ]に。', translation: { id: '3. Ya, semoga lekas sembuh.', en: '3. Yes, take care / get well soon.' } },
        ],
      },
    },
  ],
};
