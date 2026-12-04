import { buildUnitLabs } from './shared.mjs';

export const N4_U06_U10_LABS = buildUnitLabs([
  {
    unitId: 'U06',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 06', en: 'Reflex Drill · Unit 06' },
      subtitle: {
        id: 'Latih 7 kalimat spontan tentang perbandingan, batas ほど〜ない, berlebihan すぎる, mengubah keadaan, だけ, dan しか〜ない.',
        en: 'Practice 7 spontaneous sentences for comparisons, ほど〜ない, excess すぎる, making changes, だけ, and しか〜ない.',
      },
      cards: [
        {
          id: 'N4-U06-S1', objectiveId: 'G035', pattern: '〜より〜のほうが',
          context: { id: 'Sopan · belanja saat sibuk', en: 'Polite · shopping when busy' },
          prompt: { id: 'Belanja daring jauh lebih praktis daripada ke toko.', en: 'Online shopping is much more convenient than going to a store.' },
          wordHints: ['ネット', '店[みせ]', '便利[べんり]'],
          answerJa: '店[みせ]==より==ネット==のほうが==ずっと便利[べんり]です。',
        },
        {
          id: 'N4-U06-S2', objectiveId: 'G036', pattern: '〜ほど〜ない',
          context: { id: 'Sopan · mengomentari suhu hari ini', en: 'Polite · comparing today’s temperature' },
          prompt: { id: 'Hari ini tidak sedingin kemarin.', en: 'Today is not as cold as yesterday.' },
          wordHints: ['昨日[きのう]', '寒[さむ]い'],
          answerJa: '今日[きょう]は昨日[きのう]==ほど寒[さむ]くないです==。',
        },
        {
          id: 'N4-U06-S3', objectiveId: 'G037', pattern: '〜すぎる',
          context: { id: 'Sopan · menyesal kebanyakan makan', en: 'Polite · regretting overeating' },
          prompt: { id: 'Semalam saya makan kue terlalu banyak.', en: 'Last night I ate too much cake.' },
          wordHints: ['ケーキ', '食[た]べる'],
          answerJa: '昨日[きのう]の夜[よる]、ケーキを==食[た]べすぎました==。',
        },
        {
          id: 'N4-U06-S4', objectiveId: 'G038', pattern: '〜くする / 〜にする',
          context: { id: 'Sopan · meminta volume dikecilkan', en: 'Polite · asking to lower volume' },
          prompt: { id: 'Tolong kecilkan sedikit suara TV-nya.', en: 'Please turn the TV volume down a little.' },
          wordHints: ['音[おと]', '小[ちい]さい'],
          answerJa: 'テレビの音[おと]を少[すこ]し==小[ちい]さくしてください==。',
        },
        {
          id: 'N4-U06-S5', objectiveId: 'G039', pattern: 'N＋にする',
          context: { id: 'Sopan · memutuskan pilihan jaket', en: 'Polite · choosing a jacket' },
          prompt: { id: 'Saya pilih jaket biru ini.', en: 'I will go with this blue jacket.' },
          wordHints: ['青[あお]いジャケット'],
          answerJa: 'この青[あお]いジャケット==にします==。',
        },
        {
          id: 'N4-U06-S6', objectiveId: 'G040', pattern: '〜だけで',
          context: { id: 'Sopan · kemudahan bayar di toko', en: 'Polite · paying with phone only' },
          prompt: { id: 'Di toko ini bisa bayar hanya dengan ponsel.', en: 'At this shop you can pay with just a smartphone.' },
          wordHints: ['スマホ', '払[はら]える'],
          answerJa: 'この店[みせ]ではスマホ==だけで==払[はら]えます。',
        },
        {
          id: 'N4-U06-S7', objectiveId: 'G041', pattern: '〜しか〜ない',
          context: { id: 'Sopan · uang di dompet tinggal sedikit', en: 'Polite · little money left in wallet' },
          prompt: { id: 'Di dalam dompet hanya ada lima ratus yen.', en: 'There are only five hundred yen left in my wallet.' },
          wordHints: ['財布[さいふ]', '五百円[ごひゃくえん]'],
          answerJa: '財布[さいふ]の中[なか]に五百円[ごひゃくえん]==しかありません==。',
        },
      ],
    },
    scenario: {
      title: { id: 'Memberi Saran Belanja Jaket ke Teman', en: 'Helping a Friend Decide Which Jacket to Buy' },
      format: 'chat',
      partner: { id: 'Haru (teman yang bingung memilih dua jaket)', en: 'Haru (friend choosing between two jackets)' },
      register: { id: 'Sopan akrab (です/ます)', en: 'Friendly polite (です/ます)' },
      incoming: {
        speaker: 'Haru',
        ja: '黒[くろ]いジャケットと青[あお]いジャケットで迷[まよ]っています。黒[くろ]いのはちょっと高[たか]いんです。どっちがいいと思[おも]いますか。',
        translation: {
          id: 'Aku bingung antara jaket hitam dan biru. Yang hitam agak mahal. Menurutmu mana yang bagus?',
          en: 'I’m torn between a black jacket and a blue one. The black one is a bit pricey. Which do you think is better?',
        },
      },
      missions: [
        { id: 'Bandingkan kedua jaket (pakai 〜より〜のほうが atau 〜ほど〜ない).', en: 'Compare the two jackets (using 〜より〜のほうが or 〜ほど〜ない).' },
        { id: 'Komentari salah satu kelemahan/batasan (pakai 〜すぎる atau 〜しか〜ない).', en: 'Point out a drawback or budget limit (using 〜すぎる or 〜しか〜ない).' },
        { id: 'Berikan rekomendasi pilihan akhir (pakai Nにする).', en: 'Recommend a final choice (using Nにする).' },
      ],
      modelReply: {
        ja: '黒[くろ]いのは少[すこ]し==高[たか]すぎます==ね。青[あお]いのは黒[くろ]いの==ほど高[たか]くない==し、軽[かる]くて着[き]やすそうです。私[わたし]なら、青[あお]いジャケット==にします==よ！',
        translation: {
          id: 'Yang hitam agak terlalu mahal ya. Yang biru tidak semahal yang hitam, dan kelihatannya ringan serta nyaman dipakai. Kalau saya, saya pilih jaket biru loh!',
          en: 'The black one is a bit too expensive. The blue one isn’t as expensive as the black one, and looks light and easy to wear. If it were me, I’d go with the blue jacket!',
        },
        patternsUsed: ['G036 · 〜ほど〜ない', 'G037 · 〜すぎる', 'G039 · Nにする'],
      },
      rubric: [
        { id: 'ほど selalu berpasangan dengan bentuk negatif di akhir klausa.', en: 'ほど always pairs with a negative predicate.' },
        { id: 'Jika memakai しか, predikat di akhir wajib negatif (しか〜ない).', en: 'If using しか, the predicate must be negative.' },
      ],
    },
  },
  {
    unitId: 'U07',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 07', en: 'Reflex Drill · Unit 07' },
      subtitle: {
        id: 'Latih 7 kalimat spontan membedakan empat syarat utama N4 (と・たら・なら・ば), ないと, ば〜ほど, dan とき.',
        en: 'Practice 7 spontaneous sentences choosing among the four conditionals (と・たら・なら・ば), ないと, ば〜ほど, and とき.',
      },
      cards: [
        {
          id: 'N4-U07-S1', objectiveId: 'G042', pattern: '〜と',
          context: { id: 'Sopan · petunjuk arah pasti', en: 'Polite · giving clear directions' },
          prompt: { id: 'Begitu belok kanan di sudut itu, langsung ada bank.', en: 'If you turn right at that corner, there is a bank right away.' },
          wordHints: ['角[かど]', '右[みぎ]へ曲[ま]がる', '銀行[ぎんこう]'],
          answerJa: 'あの角[かど]を右[みぎ]へ==曲[ま]がると==、すぐ銀行[ぎんこう]があります。',
        },
        {
          id: 'N4-U07-S2', objectiveId: 'G043', pattern: '〜たら',
          context: { id: 'Santai · janji mengabari setelah sampai', en: 'Casual · promising to call upon arrival' },
          prompt: { id: 'Begitu sampai rumah, aku langsung telepon ya.', en: 'Once I get home, I’ll call you right away.' },
          wordHints: ['家[いえ]に着[つ]く', '電話[でんわ]する'],
          answerJa: '家[いえ]に==着[つ]いたら==、すぐ電話[でんわ]するね。',
        },
        {
          id: 'N4-U07-S3', objectiveId: 'G044', pattern: '〜なら',
          context: { id: 'Sopan · saran merespons topik lawan bicara', en: 'Polite · advising based on listener’s topic' },
          prompt: { id: 'Kalau mau beli kamera, toko di depan stasiun murah loh.', en: 'If you are buying a camera, the shop in front of the station is cheap.' },
          wordHints: ['カメラ', '駅前[えきまえ]', '安[やす]い'],
          answerJa: 'カメラを==買[か]うなら==、駅前[えきまえ]の店[みせ]が安[やす]いですよ。',
        },
        {
          id: 'N4-U07-S4', objectiveId: 'G045', pattern: '〜ば',
          context: { id: 'Sopan · syarat umum keberhasilan', en: 'Polite · general condition for progress' },
          prompt: { id: 'Bahasa Jepang pasti mahir asalkan dilatih setiap hari.', en: 'If you practice Japanese every day, you will surely improve.' },
          wordHints: ['練習[れんしゅう]する', '上手[じょうず]になる'],
          answerJa: '日本語[にほんご]は毎日[まいにち]==練習[れんしゅう]すれば==、きっと上手[じょうず]になります。',
        },
        {
          id: 'N4-U07-S5', objectiveId: 'G046', pattern: '〜ないと',
          context: { id: 'Santai · terburu-buru mengejar kereta', en: 'Casual · rushing for a train' },
          prompt: { id: 'Kalau tidak cepat, tidak akan sempat naik kereta berikutnya loh.', en: 'If we don’t hurry, we’ll miss the next train.' },
          wordHints: ['急[いそ]ぐ', '乗[の]れない'],
          answerJa: '==急[いそ]がないと==、次[つぎ]の電車[でんしゃ]に乗[の]れないよ。',
        },
        {
          id: 'N4-U07-S6', objectiveId: 'G047', pattern: '〜ば〜ほど',
          context: { id: 'Sopan · manfaat membaca rutin', en: 'Polite · proportional growth' },
          prompt: { id: 'Buku bahasa Jepang makin banyak dibaca, kosakata makin bertambah.', en: 'The more Japanese books you read, the more your vocabulary grows.' },
          wordHints: ['読[よ]む', '語彙[ごい]', '増[ふ]える'],
          answerJa: '日本語[にほんご]の本[ほん]は==読[よ]めば読[よ]むほど==語彙[ごい]が増[ふ]えます。',
        },
        {
          id: 'N4-U07-S7', objectiveId: 'G048', pattern: '〜とき',
          context: { id: 'Sopan · lupa payung tadi pagi', en: 'Polite · forgetting umbrella this morning' },
          prompt: { id: 'Tadi pagi, ketika keluar rumah, saya lupa membawa payung.', en: 'This morning, when leaving the house, I forgot my umbrella.' },
          wordHints: ['家[いえ]を出[で]る', '傘[かさ]', '忘[わす]れる'],
          answerJa: '今朝[けさ]、家[いえ]を==出[で]るとき==、傘[かさ]を忘[わす]れました。',
        },
      ],
    },
    scenario: {
      title: { id: 'Memberi Petunjuk Arah & Saran Kunjungan ke Teman', en: 'Giving Directions & Visiting Tips to a Friend' },
      format: 'chat',
      partner: { id: 'Sora (teman yang mau berkunjung ke kotamu)', en: 'Sora (friend planning to visit your town)' },
      register: { id: 'Sopan akrab (です/ます)', en: 'Friendly polite (です/ます)' },
      incoming: {
        speaker: 'Sora',
        ja: '今度[こんど]の日曜日[にちようび]、そちらへ遊[あそ]びに行[い]きたいです！駅[えき]からどうやって行[い]けばいいですか。おすすめのお店[みせ]もありますか。',
        translation: {
          id: 'Hari Minggu nanti aku mau main ke tempatmu! Dari stasiun sebaiknya lewat mana? Ada rekomendasi toko juga?',
          en: 'I want to visit your town this Sunday! How should I go from the station? Any shop recommendations?',
        },
      },
      missions: [
        { id: 'Berikan 1 petunjuk arah yang jelas (pakai 〜と).', en: 'Give 1 clear step of directions (using 〜と).' },
        { id: 'Minta Sora mengabari begitu tiba di stasiun (pakai 〜たら).', en: 'Ask Sora to message once arriving at the station (using 〜たら).' },
        { id: 'Berikan 1 rekomendasi tempat berdasarkan topiknya (pakai 〜なら).', en: 'Give 1 tailored recommendation (using 〜なら).' },
      ],
      modelReply: {
        ja: 'ぜひ来[き]てください！駅[えき]の北口[きたぐち]を出[で]て左[ひだり]へ==曲[ま]がると==、すぐ大[おお]きい公園[こうえん]があります。駅[えき]に==着[つ]いたら==、メッセージしてくださいね。お昼[ひる]を==食[た]べるなら==、公園[こうえん]の前[まえ]のパン屋[や]がおすすめですよ。',
        translation: {
          id: 'Ayo datang! Begitu keluar pintu utara stasiun dan belok kiri, langsung ada taman besar. Begitu tiba di stasiun, kirim pesan ya. Kalau mau makan siang, toko roti di depan taman sangat direkomendasikan loh.',
          en: 'Please come! If you exit the north exit and turn left, there is a big park right away. Once you arrive at the station, message me. If you’re having lunch, the bakery in front of the park is recommended!',
        },
        patternsUsed: ['G042 · 〜と', 'G043 · 〜たら', 'G044 · 〜なら'],
      },
      rubric: [
        { id: 'Tidak memakai ajakan/permintaan setelah 〜と (ajakan/permintaan memakai 〜たら).', en: 'Avoids requests/invitations after 〜と (uses 〜たら for requests).' },
        { id: '〜なら dipakai tepat untuk merespons keinginan/topik lawan bicara.', en: '〜なら accurately responds to the listener’s topic.' },
      ],
    },
  },
  {
    unitId: 'U08',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 08', en: 'Reflex Drill · Unit 08' },
      subtitle: {
        id: 'Latih 7 kalimat spontan tentang “meskipun” (ても / でも / いくら〜ても), saran, penyesalan, harapan, dan izin.',
        en: 'Practice 7 spontaneous sentences for “even if” (ても / でも / いくら〜ても), advice, regrets, hopes, and permission.',
      },
      cards: [
        {
          id: 'N4-U08-S1', objectiveId: 'G049', pattern: '〜ても',
          context: { id: 'Sopan · jadwal pertandingan', en: 'Polite · match schedule' },
          prompt: { id: 'Besok meskipun hujan turun, pertandingan tetap dilaksanakan.', en: 'Even if it rains tomorrow, the match will still be held.' },
          wordHints: ['雨[あめ]が降[ふ]る', '試合[しあい]', '行[おこな]う'],
          answerJa: '明日[あした]、雨[あめ]が==降[ふ]っても==、試合[しあい]は行[おこな]います。',
        },
        {
          id: 'N4-U08-S2', objectiveId: 'G050', pattern: 'N＋でも',
          context: { id: 'Sopan · memuji aplikasi yang ramah', en: 'Polite · praising an easy app' },
          prompt: { id: 'Aplikasi ini bahkan anak-anak pun bisa memakainya.', en: 'Even children can use this app.' },
          wordHints: ['アプリ', '子[こ]ども', '簡単[かんたん]に'],
          answerJa: 'このアプリは==子[こ]どもでも==簡単[かんたん]に使[つか]えます。',
        },
        {
          id: 'N4-U08-S3', objectiveId: 'G051', pattern: 'いくら〜ても',
          context: { id: 'Sopan · kunci hilang di kamar', en: 'Polite · lost key' },
          prompt: { id: 'Sebanyak apa pun saya cari, kuncinya tetap tidak ketemu.', en: 'No matter how much I search, I can’t find the key.' },
          wordHints: ['探[さが]す', 'かぎ', '見[み]つからない'],
          answerJa: '==いくら探[さが]しても==、かぎが見[み]つかりません。',
        },
        {
          id: 'N4-U08-S4', objectiveId: 'G052', pattern: '〜たらどうですか',
          context: { id: 'Sopan · memberi saran ke teman yang demam', en: 'Polite · advising a sick friend' },
          prompt: { id: 'Kalau demam, bagaimana kalau segera pergi ke rumah sakit?', en: 'If you have a fever, how about going to the hospital soon?' },
          wordHints: ['熱[ねつ]', '病院[びょういん]'],
          answerJa: '熱[ねつ]があるなら、早[はや]く病院[びょういん]へ==行[い]ったらどうですか==。',
        },
        {
          id: 'N4-U08-S5', objectiveId: 'G053', pattern: '〜ばよかった',
          context: { id: 'Santai · menyesal tidak bawa payung', en: 'Casual · regretting forgetting an umbrella' },
          prompt: { id: 'Andai tadi pagi aku membawa payung.', en: 'I wish I had brought an umbrella this morning.' },
          wordHints: ['傘[かさ]', '持[も]ってくる'],
          answerJa: '朝[あさ]、傘[かさ]を==持[も]ってくればよかった==。',
        },
        {
          id: 'N4-U08-S6', objectiveId: 'G054', pattern: '〜といい',
          context: { id: 'Sopan · berharap besok cerah', en: 'Polite · hoping for sunny weather' },
          prompt: { id: 'Semoga besok cuacanya cerah ya.', en: 'I hope it is sunny tomorrow.' },
          wordHints: ['晴[は]れる'],
          answerJa: '明日[あした]は==晴[は]れるといいですね==。',
        },
        {
          id: 'N4-U08-S7', objectiveId: 'G055', pattern: '〜てもかまわない',
          context: { id: 'Sopan · memberi izin memakai foto', en: 'Polite · granting permission' },
          prompt: { id: 'Tidak apa-apa memakai foto ini untuk bahan presentasi.', en: 'You may use this photo for the presentation.' },
          wordHints: ['資料[しりょう]', '写真[しゃしん]', '使[つか]う'],
          answerJa: '発表[はっぴょう]の資料[しりょう]にこの写真[しゃしん]を==使[つか]ってもかまいません==。',
        },
      ],
    },
    scenario: {
      title: { id: 'Menenangkan Teman Sebelum Acara & Memberi Saran', en: 'Reassuring a Friend Before an Event & Giving Advice' },
      format: 'chat',
      partner: { id: 'Yuta (teman panitia acara piknik)', en: 'Yuta (friend organizing a picnic)' },
      register: { id: 'Sopan akrab (です/ます)', en: 'Friendly polite (です/ます)' },
      incoming: {
        speaker: 'Yuta',
        ja: '明日[あした]のイベント、雨[あめ]が降[ふ]ったらどうしましょうか。それに、私[わたし]のカメラを使[つか]ってもいいですか。',
        translation: {
          id: 'Acara besok kalau turun hujan bagaimana ya? Selain itu, apakah kameraku boleh dipakai?',
          en: 'What should we do if it rains for tomorrow’s event? Also, is it okay to use my camera?',
        },
      },
      missions: [
        { id: 'Tenangkan Yuta bahwa acara tetap jalan atau tetap seru meski hujan (pakai 〜ても).', en: 'Reassure Yuta about the plan even if it rains (using 〜ても).' },
        { id: 'Sampaikan 1 harapan baik untuk besok (pakai 〜といいですね) atau saran persiapan (〜たらどうですか).', en: 'Express 1 hope for tomorrow (using 〜といいですね) or a practical suggestion (〜たらどうですか).' },
        { id: 'Berikan izin atau tanggapi soal kamera/peralatan (pakai 〜てもかまいません).', en: 'Respond with permission regarding the camera/gear (using 〜てもかまいません).' },
      ],
      modelReply: {
        ja: '明日[あした]は==晴[は]れるといいですね==。もし雨[あめ]が==降[ふ]っても==、室内[しつない]で楽[たの]しめますよ。念[ねん]のため、タオルを持[も]って==行[い]ったらどうですか==。写真[しゃしん]はスマホで==撮[と]ってもかまいません==よ！',
        translation: {
          id: 'Semoga besok cerah ya. Kalaupun turun hujan, kita tetap bisa bersenang-senang di dalam ruangan kok. Untuk jaga-jaga, bagaimana kalau membawa handuk? Foto pakai ponsel juga tidak apa-apa kok!',
          en: 'I hope it’s sunny tomorrow. Even if it rains, we can still have fun indoors. Just in case, how about bringing a towel? Taking photos on a smartphone is totally fine too!',
        },
        patternsUsed: ['G049 · 〜ても', 'G052 · 〜たらどうですか', 'G054 · 〜といいですね', 'G055 · 〜てもかまいません'],
      },
      rubric: [
        { id: 'Saran 〜たらどうですか bernada ramah dan tidak menggurui.', en: 'Suggestion 〜たらどうですか stays friendly and helpful.' },
        { id: 'Harapan 〜といいですね memakai bentuk kamus/biasa sebelumnya.', en: 'Wish 〜といいですね uses plain form before と.' },
      ],
    },
  },
  {
    unitId: 'U09',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 09', en: 'Reflex Drill · Unit 09' },
      subtitle: {
        id: 'Latih 7 kalimat spontan membedakan 間 vs 間に, 後で / 前に, tenggat までに, dan momen tepat ところだ.',
        en: 'Practice 7 spontaneous sentences distinguishing 間 vs 間に, 後で / 前に, deadline までに, and exact moment ところだ.',
      },
      cards: [
        {
          id: 'N4-U09-S1', objectiveId: 'G056', pattern: '〜間',
          context: { id: 'Sopan · keadaan sepanjang ujian', en: 'Polite · throughout the exam' },
          prompt: { id: 'Selama ujian berlangsung, suasananya terus hening.', en: 'Throughout the entire exam, it stayed quiet.' },
          wordHints: ['試験[しけん]', 'ずっと静[しず]か'],
          answerJa: '試験[しけん]の==間[あいだ]==、ずっと静[しず]かでした。',
        },
        {
          id: 'N4-U09-S2', objectiveId: 'G057', pattern: '〜間に',
          context: { id: 'Sopan · menyelesaikan cucian saat bayi tidur', en: 'Polite · finishing laundry while baby sleeps' },
          prompt: { id: 'Selagi bayi tidur, saya menyelesaikan cucian.', en: 'While the baby was sleeping, I finished the laundry.' },
          wordHints: ['赤[あか]ちゃん', '寝[ね]る', '洗濯[せんたく]'],
          answerJa: '赤[あか]ちゃんが寝[ね]ている==間[あいだ]に==、洗濯[せんたく]を済[す]ませました。',
        },
        {
          id: 'N4-U09-S3', objectiveId: 'G058', pattern: '〜後で',
          context: { id: 'Sopan · kegiatan setelah kelas', en: 'Polite · after class ended' },
          prompt: { id: 'Setelah kelas selesai, saya pergi ke kafe bersama teman.', en: 'After class ended, I went to a cafe with a friend.' },
          wordHints: ['授業[じゅぎょう]', '終[お]わる'],
          answerJa: '授業[じゅぎょう]が==終[お]わった後[あと]で==、友[とも]だちとカフェへ行[い]きました。',
        },
        {
          id: 'N4-U09-S4', objectiveId: 'G059', pattern: '〜前に',
          context: { id: 'Sopan · persiapan sebelum ke Jepang', en: 'Polite · before coming to Japan' },
          prompt: { id: 'Sebelum datang ke Jepang, saya menghafal hiragana.', en: 'Before coming to Japan, I memorized hiragana.' },
          wordHints: ['日本[にほん]へ来[く]る', '覚[おぼ]える'],
          answerJa: '日本[にほん]へ==来[く]る前[まえ]に==、ひらがなを覚[おぼ]えました。',
        },
        {
          id: 'N4-U09-S5', objectiveId: 'G060', pattern: '〜までに',
          context: { id: 'Sopan · batas pengumpulan laporan', en: 'Polite · report deadline' },
          prompt: { id: 'Tolong kirim laporan ini paling lambat Senin depan.', en: 'Please submit this report by next Monday.' },
          wordHints: ['レポート', '来週[らいしゅう]の月曜日[げつようび]', '出[だ]す'],
          answerJa: 'このレポートは来週[らいしゅう]の月曜日[げつようび]==までに==出[だ]してください。',
        },
        {
          id: 'N4-U09-S6', objectiveId: 'G061', pattern: '〜ところだ',
          context: { id: 'Sopan · baru saja mau makan siang', en: 'Polite · just about to eat lunch' },
          prompt: { id: 'Saya baru saja mau makan siang sekarang.', en: 'I am just about to eat lunch now.' },
          wordHints: ['これから', '昼[ひる]ごはん'],
          answerJa: 'これから昼[ひる]ごはんを==食[た]べるところです==。',
        },
        {
          id: 'N4-U09-S7', objectiveId: 'G062', pattern: '〜ているところだ',
          context: { id: 'Sopan · persis sedang memeriksa email', en: 'Polite · right in the middle of checking email' },
          prompt: { id: 'Maaf, saya persis sedang memeriksa email sekarang.', en: 'Sorry, I am right in the middle of checking my email now.' },
          wordHints: ['ちょうど', 'メール', '確認[かくにん]する'],
          answerJa: 'すみません、今[いま]ちょうどメールを==確認[かくにん]しているところです==。',
        },
      ],
    },
    scenario: {
      title: { id: 'Mengabari Progres Tugas & Waktu Pengiriman', en: 'Updating a Teammate on Assignment Progress & Deadline' },
      format: 'chat',
      partner: { id: 'Tanaka (rekan satu kelompok presentasi)', en: 'Tanaka (presentation partner)' },
      register: { id: 'Sopan (です/ます)', en: 'Polite (です/ます)' },
      incoming: {
        speaker: 'Tanaka',
        ja: 'お疲[つか]れさまです！発表[はっぴょう]のスライド、今[いま]どのくらい進[すす]んでいますか。いつまでに送[おく]れますか。',
        translation: {
          id: 'Terima kasih kerja kerasnya! Slide presentasi sekarang sudah sampai mana? Bisa dikirim paling lambat kapan?',
          en: 'Good work! How far along are the presentation slides? By when can you send them?',
        },
      },
      missions: [
        { id: 'Kabari apa yang persis sedang kamu kerjakan atau baru mau kamu lakukan sekarang (pakai 〜ているところです atau 〜ところです).', en: 'Say what you are right in the middle of doing or about to do (using 〜ているところです or 〜ところです).' },
        { id: 'Sebutkan urutan langkah berikutnya (pakai 〜後で atau 〜前に).', en: 'State the next step in sequence (using 〜後で or 〜前に).' },
        { id: 'Berikan batas waktu pasti pengiriman (pakai 〜までに).', en: 'Give a firm delivery deadline (using 〜までに).' },
      ],
      modelReply: {
        ja: 'お疲[つか]れさまです！今[いま]ちょうど最後[さいご]のページを==作[つく]っているところです==。内容[ないよう]を確認[かくにん]==した後[あと]で==、すぐメールします。今夜[こんや]九時[くじ]==までに==必[かなら]ず送[おく]りますね。',
        translation: {
          id: 'Terima kasih kerja kerasnya! Sekarang saya persis sedang membuat halaman terakhir. Setelah memeriksa isinya, saya langsung kirim email. Saya pasti kirim paling lambat pukul sembilan malam ini ya.',
          en: 'Good work! I am right in the middle of making the last page now. After checking the contents, I’ll email it right away. I’ll definitely send it by 9 p.m. tonight.',
        },
        patternsUsed: ['G058 · 〜後で', 'G060 · 〜までに', 'G062 · 〜ているところです'],
      },
      rubric: [
        { id: 'Tenggat memakai までに (bukan まで saja).', en: 'Deadlines use までに (not まで alone).' },
        { id: 'Urutan memakai Vた後で (lampau) atau Vる前に (kamus).', en: 'Sequences use Vた後で (past) or Vる前に (dictionary form).' },
      ],
    },
  },
  {
    unitId: 'U10',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 10', en: 'Reflex Drill · Unit 10' },
      subtitle: {
        id: 'Latih 8 kalimat spontan memilih alasan, kontras harapan, tujuan, syukur, dan keluhan.',
        en: 'Practice 8 spontaneous sentences choosing reasons, contrasts, goals, gratitude, and blame.',
      },
      cards: [
        {
          id: 'N4-U10-S1', objectiveId: 'G063', pattern: '〜ので',
          context: { id: 'Sopan · menjelaskan alasan ke senior', en: 'Polite · explaining a reason softly' },
          prompt: { id: 'Karena besok ada ujian, hari ini saya pulang lebih awal.', en: 'Because there is an exam tomorrow, I am going home early today.' },
          wordHints: ['試験[しけん]', '早[はや]く帰[かえ]る'],
          answerJa: '明日[あした]は試験[しけん]がある==ので==、今日[きょう]は早[はや]く帰[かえ]ります。',
        },
        {
          id: 'N4-U10-S2', objectiveId: 'G064', pattern: '〜のに',
          context: { id: 'Sopan · kecewa ringan', en: 'Polite · mild disappointment' },
          prompt: { id: 'Padahal sudah antre lama, ramennya sudah habis.', en: 'Even though I lined up for a long time, the ramen was sold out.' },
          wordHints: ['長[なが]く並[なら]ぶ', '売[う]り切[き]れる'],
          answerJa: '長[なが]く並[なら]んだ==のに==、ラーメンは売[う]り切[き]れていました。',
        },
        {
          id: 'N4-U10-S3', objectiveId: 'G065', pattern: '〜ために',
          context: { id: 'Sopan · tujuan pribadi', en: 'Polite · personal goal' },
          prompt: { id: 'Demi berwisata ke Jepang, saya menabung setiap bulan.', en: 'In order to travel to Japan, I save money every month.' },
          wordHints: ['旅行[りょこう]', '貯金[ちょきん]する'],
          answerJa: '日本[にほん]へ旅行[りょこう]する==ために==、毎月[まいつき]貯金[ちょきん]しています。',
        },
        {
          id: 'N4-U10-S4', objectiveId: 'G066', pattern: '〜ため',
          context: { id: 'Resmi · pengumuman kereta', en: 'Formal · train announcement' },
          prompt: { id: 'Karena angin kencang, kereta mengalami keterlambatan.', en: 'Due to strong winds, the train is delayed.' },
          wordHints: ['強[つよ]い風[かぜ]', '遅[おく]れる'],
          answerJa: '強[つよ]い風[かぜ]の==ため==、電車[でんしゃ]が遅[おく]れています。',
        },
        {
          id: 'N4-U10-S5', objectiveId: 'G067', pattern: '〜ように',
          context: { id: 'Sopan · target kemampuan', en: 'Polite · skill target' },
          prompt: { id: 'Supaya bisa membaca kanji, saya berlatih setiap pagi.', en: 'So that I can read kanji, I practice every morning.' },
          wordHints: ['漢字[かんじ]', '読[よ]める'],
          answerJa: '漢字[かんじ]が読[よ]める==ように==、毎朝[まいあさ]練習[れんしゅう]しています。',
        },
        {
          id: 'N4-U10-S6', objectiveId: 'G068', pattern: '〜おかげで',
          context: { id: 'Sopan · berterima kasih', en: 'Polite · expressing gratitude' },
          prompt: { id: 'Berkat bantuan teman, saya bisa lulus ujian.', en: 'Thanks to my friend helping me, I was able to pass the exam.' },
          wordHints: ['手伝[てつだ]う', '合格[ごうかく]する'],
          answerJa: '友[とも]だちが手伝[てつだ]ってくれた==おかげで==、試験[しけん]に合格[ごうかく]できました。',
        },
        {
          id: 'N4-U10-S7', objectiveId: 'G069', pattern: '〜せいで',
          context: { id: 'Sopan · mengeluhkan sebab', en: 'Polite · complaining about a cause' },
          prompt: { id: 'Gara-gara bangun kesiangan, saya ketinggalan bus.', en: 'Because I overslept, I ended up missing the bus.' },
          wordHints: ['寝坊[ねぼう]する', '乗[の]り遅[おく]れる'],
          answerJa: '寝坊[ねぼう]した==せいで==、バスに乗[の]り遅[おく]れてしまいました。',
        },
        {
          id: 'N4-U10-S8', objectiveId: 'G070', pattern: 'それでも',
          context: { id: 'Sopan · tetap maju meski ada hambatan', en: 'Polite · persisting despite difficulty' },
          prompt: { id: 'Bahasa Jepang itu sulit. Meski begitu, saya tidak akan menyerah.', en: 'Japanese is difficult. Even so, I won’t give up.' },
          wordHints: ['難[むずか]しい', 'あきらめない'],
          answerJa: '日本語[にほんご]は難[むずか]しいです。==それでも==、あきらめません。',
        },
      ],
    },
    scenario: {
      title: { id: 'Mengabari Senior Klub Soal Keterlambatan', en: 'Messaging Your Club Senior About Running Late' },
      format: 'chat',
      partner: { id: 'Sato-senpai (Senior klub olahraga)', en: 'Sato-senpai (club senior)' },
      register: { id: 'Sopan (です/ます)', en: 'Polite (です/ます)' },
      incoming: {
        speaker: 'Sato-senpai',
        ja: '今日[きょう]の練習[れんしゅう]、五時[ごじ]から始[はじ]まりますよ。時間[じかん]どおりに来[こ]られますか。',
        translation: {
          id: 'Latihan hari ini mulai pukul lima ya. Bisa datang tepat waktu?',
          en: 'Today’s practice starts at five. Will you be able to make it on time?',
        },
      },
      missions: [
        { id: 'Minta maaf dan beri tahu bahwa kamu mungkin agak terlambat.', en: 'Apologize and let them know you will likely be a bit late.' },
        { id: 'Jelaskan alasannya dengan halus dan sopan (mis. kelas tambahan atau kereta terlambat).', en: 'Explain the reason politely and softly (e.g., class running long or a train delay).' },
        { id: 'Sampaikan tekad atau usahamu supaya tetap siap untuk pertandingan/acara minggu depan.', en: 'State your effort or goal so you stay ready for next week’s match/event.' },
      ],
      modelReply: {
        ja: 'すみません、今日[きょう]は授業[じゅぎょう]が長引[ながび]いている==ので==、少[すこ]し遅[おく]れてしまいそうです。来週[らいしゅう]の試合[しあい]に出[で]られる==ように==、終[お]わったらすぐ向[む]かいます。',
        translation: {
          id: 'Maaf, karena kelas hari ini agak molor, sepertinya saya akan sedikit terlambat. Supaya bisa ikut bertanding minggu depan, begitu selesai saya langsung menuju ke sana.',
          en: 'I’m sorry, because my class is running long today, it looks like I’ll be a bit late. So that I can play in next week’s match, I’ll head right over as soon as it ends.',
        },
        patternsUsed: ['G063 · 〜ので', 'G067 · 〜ように'],
      },
      rubric: [
        { id: 'Alasan ke senior disampaikan secara halus (lebih pas memakai 〜ので daripada 〜から yang terlalu lugas).', en: 'Uses a soft, objective reason connector (〜ので) suited to speaking with a senior.' },
        { id: 'Tujuan yang di luar kendali penuh / berupa kemampuan memakai 〜ように (atau tujuan sadar memakai 〜ために).', en: 'Uses 〜ように for a desired outcome/ability (or 〜ために for a deliberate target).' },
        { id: 'Nada sopan (です/ます) terjaga tanpa keceplosan bentuk kasual.', en: 'Maintains polite です/ます tone consistently.' },
      ],
    },
  },
]);
