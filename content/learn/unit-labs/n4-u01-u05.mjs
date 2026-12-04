import { buildUnitLabs } from './shared.mjs';

export const N4_U01_U05_LABS = buildUnitLabs([
  {
    unitId: 'U01',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 01', en: 'Reflex Drill · Unit 01' },
      subtitle: {
        id: 'Latih 8 kalimat spontan tentang perubahan kemampuan, kebiasaan baru, dan tahap kegiatan.',
        en: 'Practice 8 spontaneous sentences covering ability changes, habits, and action stages.',
      },
      cards: [
        {
          id: 'N4-U01-S1', objectiveId: 'G001', pattern: '〜ようになる',
          context: { id: 'Sopan · bercerita ke teman', en: 'Polite · chatting with a friend' },
          prompt: { id: 'Sejak tinggal di Jepang, saya jadi bisa makan natto.', en: 'Since living in Japan, I have become able to eat natto.' },
          wordHints: ['住[す]む', '納豆[なっとう]'],
          answerJa: '日本[にほん]に住[す]んでから、納豆[なっとう]が==食[た]べられるようになりました==。',
        },
        {
          id: 'N4-U01-S2', objectiveId: 'G002', pattern: '〜ようにする',
          context: { id: 'Sopan · kebiasaan sehat', en: 'Polite · healthy routine' },
          prompt: { id: 'Demi kesehatan, saya berusaha tidak tidur terlalu malam.', en: 'For my health, I try not to go to bed too late.' },
          wordHints: ['健康[けんこう]', '遅[おそ]く寝[ね]る'],
          answerJa: '健康[けんこう]のために、あまり遅[おそ]く寝[ね]==ないようにしています==。',
        },
        {
          id: 'N4-U01-S3', objectiveId: 'G003', pattern: 'Vます-stem ＋ 始める',
          context: { id: 'Sopan · menceritakan awal hobi', en: 'Polite · starting a hobby' },
          prompt: { id: 'Sejak bulan lalu saya mulai belajar memasak.', en: 'I started learning to cook last month.' },
          wordHints: ['先月[せんげつ]', '料理[りょうり]'],
          answerJa: '先月[せんげつ]から料理[りょうり]を==習[なら]い始[はじ]めました==。',
          alternatives: ['先月[せんげつ]から料理[りょうり]を勉強[べんきょう]し始[はじ]めました。'],
        },
        {
          id: 'N4-U01-S4', objectiveId: 'G004', pattern: 'Vます-stem ＋ 続ける',
          context: { id: 'Sopan · menceritakan cuaca kemarin', en: 'Polite · talking about yesterday’s weather' },
          prompt: { id: 'Kemarin hujan turun terus-menerus dari pagi sampai sore.', en: 'Yesterday it kept raining from morning until evening.' },
          wordHints: ['夕方[ゆうがた]', '雨[あめ]が降[ふ]る'],
          answerJa: '昨日[きのう]は朝[あさ]から夕方[ゆうがた]まで雨[あめ]が==降[ふ]り続[つづ]けました==。',
        },
        {
          id: 'N4-U01-S5', objectiveId: 'G005', pattern: 'Vます-stem ＋ 終わる',
          context: { id: 'Sopan · melapor tugas selesai', en: 'Polite · reporting completion' },
          prompt: { id: 'Akhirnya saya selesai menulis laporan itu.', en: 'I finally finished writing that report.' },
          wordHints: ['レポート', '書[か]く'],
          answerJa: 'やっとそのレポートを==書[か]き終[お]わりました==。',
        },
        {
          id: 'N4-U01-S6', objectiveId: 'G006', pattern: 'Vます-stem ＋ 出す',
          context: { id: 'Sopan · kejadian mendadak', en: 'Polite · sudden event' },
          prompt: { id: 'Saat saya keluar stasiun, tiba-tiba mulai turun hujan.', en: 'When I left the station, it suddenly started raining.' },
          wordHints: ['駅[えき]を出[で]る', '急[きゅう]に'],
          answerJa: '駅[えき]を出[で]たら、急[きゅう]に雨[あめ]が==降[ふ]り出[だ]しました==。',
        },
        {
          id: 'N4-U01-S7', objectiveId: 'G001', pattern: '〜ようになる',
          context: { id: 'Sopan · kebiasaan yang berhenti', en: 'Polite · habit that stopped' },
          prompt: { id: 'Akhir-akhir ini saya sudah jadi tidak minum kopi pada malam hari.', en: 'Lately I have stopped drinking coffee at night.' },
          wordHints: ['最近[さいきん]', '夜[よる]'],
          answerJa: '最近[さいきん]、夜[よる]はコーヒーを==飲[の]まないようになりました==。',
        },
        {
          id: 'N4-U01-S8', objectiveId: 'G002', pattern: '〜ようにする',
          context: { id: 'Sopan · upaya belajar harian', en: 'Polite · daily study effort' },
          prompt: { id: 'Saya berusaha membaca berita bahasa Jepang sedikit setiap hari.', en: 'I try to read Japanese news a little every day.' },
          wordHints: ['ニュース', '少[すこ]しずつ'],
          answerJa: '毎日[まいにち]少[すこ]しずつ日本語[にほんご]のニュースを==読[よ]むようにしています==。',
        },
      ],
    },
    scenario: {
      title: { id: 'Cerita Kebiasaan Baru ke Teman Lama', en: 'Catching Up About New Habits with a Friend' },
      format: 'chat',
      partner: { id: 'Mika (teman dekat yang akrab)', en: 'Mika (close friend)' },
      register: { id: 'Sopan ringan (です/ます) atau santai konsisten', en: 'Friendly polite (です/ます) or consistent casual' },
      incoming: {
        speaker: 'Mika',
        ja: '久[ひさ]しぶり！日本[にほん]での生活[せいかつ]はどう？もう慣[な]れた？最近[さいきん]、毎日[まいにち]どんな感[かん]じ？',
        translation: {
          id: 'Lama tidak jumpa! Bagaimana kehidupan di Jepang? Sudah terbiasa? Akhir-akhir ini keseharianmu seperti apa?',
          en: 'Long time no see! How’s life in Japan? Have you gotten used to it? What are your days like lately?',
        },
      },
      missions: [
        { id: 'Ceritakan 1 hal yang sekarang sudah jadi bisa kamu lakukan sejak di Jepang.', en: 'Share 1 thing you have become able to do since moving to Japan.' },
        { id: 'Ceritakan 1 kebiasaan baru yang sedang kamu usahakan setiap hari.', en: 'Share 1 new habit you are consciously trying to keep every day.' },
        { id: 'Tambahkan 1 kegiatan yang baru kamu mulai atau masih terus kamu tekuni.', en: 'Add 1 activity you recently started or have been keeping up.' },
      ],
      modelReply: {
        ja: '久[ひさ]しぶりです！日本[にほん]の生活[せいかつ]にも慣[な]れて、最近[さいきん]は駅[えき]のアナウンスが==聞[き]き取[と]れるようになりました==。健康[けんこう]のために毎日[まいにち]野菜[やさい]を==食[た]べるようにしています==。先月[せんげつ]から日本語[にほんご]で日記[にっき]も==書[か]き始[はじ]めました==よ。',
        translation: {
          id: 'Lama tidak jumpa! Saya sudah terbiasa dengan hidup di Jepang, dan akhir-akhir ini jadi bisa menangkap pengumuman stasiun. Demi kesehatan saya berusaha makan sayur setiap hari. Sejak bulan lalu saya juga mulai menulis buku harian dalam bahasa Jepang loh.',
          en: 'Long time no see! I’ve gotten used to life in Japan, and lately I’ve become able to catch station announcements. For my health I try to eat vegetables every day. Since last month I also started writing a diary in Japanese.',
        },
        patternsUsed: ['G001 · 〜ようになる', 'G002 · 〜ようにする', 'G003 · 〜始める'],
      },
      rubric: [
        { id: 'Membedakan dengan tepat perubahan hasil (〜ようになる) vs upaya sadar (〜ようにする).', en: 'Clearly distinguishes gained ability/change (〜ようになる) from deliberate effort (〜ようにする).' },
        { id: 'Memakai bentuk biasa sebelum ようになる / ようにする.', en: 'Uses plain form before ようになる / ようにする.' },
        { id: 'Tingkat kesopanan konsisten dari kalimat pertama sampai akhir.', en: 'Keeps politeness level consistent from start to finish.' },
      ],
    },
  },
  {
    unitId: 'U02',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 02', en: 'Reflex Drill · Unit 02' },
      subtitle: {
        id: 'Latih 7 kalimat spontan membedakan ajakan santai, rencana, niat tegas, jadwal, dan keputusan.',
        en: 'Practice 7 spontaneous lines distinguishing casual suggestions, plans, firm intentions, schedules, and decisions.',
      },
      cards: [
        {
          id: 'N4-U02-S1', objectiveId: 'G007', pattern: '意向形',
          context: { id: 'Santai · mengajak teman makan', en: 'Casual · suggesting ramen to a friend' },
          prompt: { id: 'Lapar ya. Ayo makan ramen di depan stasiun.', en: 'I’m hungry. Let’s eat ramen in front of the station.' },
          wordHints: ['駅前[えきまえ]', 'ラーメン'],
          answerJa: 'おなかすいたね。駅前[えきまえ]でラーメンを==食[た]べよう==。',
        },
        {
          id: 'N4-U02-S2', objectiveId: 'G008', pattern: '〜ようと思う',
          context: { id: 'Sopan · rencana yang masih dipertimbangkan', en: 'Polite · plan you’re thinking about' },
          prompt: { id: 'Akhir pekan ini saya berencana pergi ke museum.', en: 'This weekend I’m thinking of going to the museum.' },
          wordHints: ['週末[しゅうまつ]', '美術館[びじゅつかん]'],
          answerJa: '週末[しゅうまつ]は美術館[びじゅつかん]へ==行[い]こうと思[おも]っています==。',
        },
        {
          id: 'N4-U02-S3', objectiveId: 'G009', pattern: '〜つもりだ',
          context: { id: 'Sopan · niat tegas setelah lulus', en: 'Polite · firm intention after graduation' },
          prompt: { id: 'Setelah lulus, saya berniat bekerja di Jepang.', en: 'After graduating, I intend to work in Japan.' },
          wordHints: ['卒業[そつぎょう]', '働[はたら]く'],
          answerJa: '卒業[そつぎょう]したら、日本[にほん]で==働[はたら]くつもりです==。',
        },
        {
          id: 'N4-U02-S4', objectiveId: 'G010', pattern: '〜予定だ',
          context: { id: 'Sopan · menyampaikan jadwal rapat', en: 'Polite · stating a schedule' },
          prompt: { id: 'Rapat hari ini dijadwalkan selesai pukul empat.', en: 'Today’s meeting is scheduled to end at four.' },
          wordHints: ['会議[かいぎ]', '四時[よじ]', '終[お]わる'],
          answerJa: '今日[きょう]の会議[かいぎ]は四時[よじ]に==終[お]わる予定[よてい]です==。',
        },
        {
          id: 'N4-U02-S5', objectiveId: 'G011', pattern: '〜ことにする',
          context: { id: 'Sopan · keputusan pribadi', en: 'Polite · personal decision' },
          prompt: { id: 'Saya memutuskan untuk ikut ujian JLPT N4 bulan depan.', en: 'I decided to take the JLPT N4 exam next month.' },
          wordHints: ['来月[らいげつ]', '受[う]ける'],
          answerJa: '来月[らいげつ]、Ｎ４の試験[しけん]を==受[う]けることにしました==。',
        },
        {
          id: 'N4-U02-S6', objectiveId: 'G012', pattern: '〜ことになる',
          context: { id: 'Sopan · keputusan dari kantor/pihak luar', en: 'Polite · external decision' },
          prompt: { id: 'Diputuskan saya pindah tugas ke Osaka bulan depan.', en: 'It has been decided that I will transfer to Osaka next month.' },
          wordHints: ['大阪[おおさか]', '転勤[てんきん]する'],
          answerJa: '来月[らいげつ]、大阪[おおさか]へ==転勤[てんきん]することになりました==。',
        },
        {
          id: 'N4-U02-S7', objectiveId: 'G013', pattern: '〜ことにしている',
          context: { id: 'Sopan · aturan pribadi harian', en: 'Polite · personal daily rule' },
          prompt: { id: 'Demi berhemat, saya membiasakan diri memasak sendiri.', en: 'To save money, I make it a rule to cook for myself.' },
          wordHints: ['節約[せつやく]', '自分[じぶん]で作[つく]る'],
          answerJa: '節約[せつやく]のために、毎日[まいにち]自分[じぶん]で==作[つく]ることにしています==。',
        },
      ],
    },
    scenario: {
      title: { id: 'Mengabari Rencana Semester Depan & Keputusan Baru', en: 'Updating a Friend on Next Semester Plans & Decisions' },
      format: 'chat',
      partner: { id: 'Ken (teman dekat di kampus)', en: 'Ken (close campus friend)' },
      register: { id: 'Sopan akrab (です/ます)', en: 'Friendly polite (です/ます)' },
      incoming: {
        speaker: 'Ken',
        ja: '次[つぎ]の学期[がっき]の予定[よてい]は決[き]まりましたか。アルバイトや勉強[べんきょう]はどうするつもりですか。',
        translation: {
          id: 'Jadwal semester depan sudah diputuskan? Kerja paruh waktu dan belajarmu rencananya bagaimana?',
          en: 'Have your plans for next semester been decided? What are you planning for your part-time job and studies?',
        },
      },
      missions: [
        { id: 'Sampaikan 1 rencana atau niat pribadimu (pakai 〜ようと思っています atau 〜つもりです).', en: 'Share 1 personal plan or intention (using 〜ようと思っています or 〜つもりです).' },
        { id: 'Sampaikan 1 keputusan pribadi atau keputusan dari pihak kampus/kantor (pakai 〜ことにしました atau 〜ことになりました).', en: 'Share 1 personal or external decision (using 〜ことにしました or 〜ことになりました).' },
        { id: 'Tambahkan 1 aturan rutin yang mulai kamu terapkan (pakai 〜ことにしています) atau jadwal (〜予定です).', en: 'Add 1 personal rule you follow (using 〜ことにしています) or a schedule (〜予定です).' },
      ],
      modelReply: {
        ja: '来月[らいげつ]から新[あたら]しいアルバイトを始[はじ]める==ことになりました==。試験[しけん]も受[う]ける==つもりです==。毎日[まいにち]夜[よる]一時間[いちじかん]は必[かなら]ず勉強[べんきょう]する==ことにしています==よ。',
        translation: {
          id: 'Mulai bulan depan diputuskan saya mulai kerja paruh waktu baru. Saya juga berniat ikut ujian. Saya membiasakan diri wajib belajar satu jam setiap malam loh.',
          en: 'It was decided that I’ll start a new part-time job next month. I also intend to take the exam. I make it a rule to study at least one hour every night.',
        },
        patternsUsed: ['G009 · 〜つもりです', 'G012 · 〜ことになりました', 'G013 · 〜ことにしています'],
      },
      rubric: [
        { id: 'Membedakan keputusan sendiri (ことにする) vs keputusan luar (ことになる).', en: 'Distinguishes own decision (ことにする) from external decision (ことになる).' },
        { id: 'Bentuk biasa dipakai tepat sebelum つもり / 予定 / こと.', en: 'Plain form is used accurately before つもり / 予定 / こと.' },
      ],
    },
  },
  {
    unitId: 'U03',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 03', en: 'Reflex Drill · Unit 03' },
      subtitle: {
        id: 'Latih 7 kalimat spontan tentang bentuk potensial, terlihat/terdengar alami, cara melakukan, dan mudah/sulit.',
        en: 'Practice 7 spontaneous sentences for potential form, spontaneous sight/sound, “how to”, and easy/hard.',
      },
      cards: [
        {
          id: 'N4-U03-S1', objectiveId: 'G014', pattern: '可能形',
          context: { id: 'Sopan · menjelaskan aturan perpustakaan', en: 'Polite · explaining library rules' },
          prompt: { id: 'Di perpustakaan ini bisa meminjam hingga lima buku.', en: 'At this library you can borrow up to five books.' },
          wordHints: ['五冊[ごさつ]まで', '借[か]りる'],
          answerJa: 'この図書館[としょかん]では本[ほん]が五冊[ごさつ]まで==借[か]りられます==。',
        },
        {
          id: 'N4-U03-S2', objectiveId: 'G015', pattern: '〜ことができる',
          context: { id: 'Sopan · menjelaskan cara bayar di toko', en: 'Polite · explaining payment method' },
          prompt: { id: 'Di toko ini bisa membayar dengan kartu.', en: 'At this shop you can pay by card.' },
          wordHints: ['カード', '払[はら]う'],
          answerJa: 'この店[みせ]ではカードで==払[はら]うことができます==。',
        },
        {
          id: 'N4-U03-S3', objectiveId: 'G016', pattern: '〜が見える',
          context: { id: 'Sopan · pemandangan dari kamar', en: 'Polite · view from the window' },
          prompt: { id: 'Pada hari cerah, Gunung Fuji terlihat dari jendela.', en: 'On sunny days, Mount Fuji is visible from the window.' },
          wordHints: ['晴[は]れた日[ひ]', '窓[まど]', '富士山[ふじさん]'],
          answerJa: '晴[は]れた日[ひ]には窓[まど]から富士山[ふじさん]==が見[み]えます==。',
        },
        {
          id: 'N4-U03-S4', objectiveId: 'G017', pattern: '〜が聞こえる',
          context: { id: 'Sopan · suasana malam di hotel', en: 'Polite · sound at night' },
          prompt: { id: 'Pada malam hari, suara ombak terdengar dari kamar.', en: 'At night, the sound of waves can be heard from the room.' },
          wordHints: ['波[なみ]の音[おと]', '部屋[へや]'],
          answerJa: '夜[よる]になると、部屋[へや]から波[なみ]の音[おと]==が聞[き]こえます==。',
        },
        {
          id: 'N4-U03-S5', objectiveId: 'G018', pattern: 'Vます-stem + 方',
          context: { id: 'Sopan · meminta diajari cara pakai mesin', en: 'Polite · asking how to use a machine' },
          prompt: { id: 'Permisi, tolong ajari cara memakai mesin fotokopi ini.', en: 'Excuse me, please teach me how to use this copy machine.' },
          wordHints: ['コピー機[き]', '使[つか]う'],
          answerJa: 'すみません、このコピー機[き]の==使[つか]い方[かた]==を教[おし]えてください。',
        },
        {
          id: 'N4-U03-S6', objectiveId: 'G019', pattern: 'Vます-stem + やすい',
          context: { id: 'Sopan · memuji pena', en: 'Polite · praising a pen' },
          prompt: { id: 'Pena ini ringan dan sangat enak dipakai menulis.', en: 'This pen is light and very easy to write with.' },
          wordHints: ['軽[かる]い', '書[か]く'],
          answerJa: 'このペンは軽[かる]くてとても==書[か]きやすいです==。',
        },
        {
          id: 'N4-U03-S7', objectiveId: 'G020', pattern: 'Vます-stem + にくい',
          context: { id: 'Sopan · mengomentari jalan sempit', en: 'Polite · commenting on a narrow road' },
          prompt: { id: 'Jalan itu sempit sehingga sulit dilalui mobil.', en: 'That road is narrow and hard for cars to pass.' },
          wordHints: ['狭[せま]い', '通[とお]る'],
          answerJa: 'あの道[みち]は狭[せま]くて車[くるま]が==通[とお]りにくいです==。',
        },
      ],
    },
    scenario: {
      title: { id: 'Memo Panduan Kamar & Alat untuk Penghuni Baru', en: 'Quick Guide Memo for a New Dorm Resident' },
      format: 'memo',
      partner: { id: 'Andi (penghuni baru di kamar sebelah)', en: 'Andi (new neighbor in the dorm)' },
      register: { id: 'Sopan ramah (です/ます)', en: 'Friendly polite (です/ます)' },
      incoming: {
        speaker: 'Andi',
        ja: '今日[きょう]引[ひ]っ越[こ]してきました！この寮[りょう]の洗濯機[せんたくき]や部屋[へや]の使[つか]い心地[ごこち]、どうですか。',
        translation: {
          id: 'Hari ini aku baru pindah! Bagaimana kenyamanan kamar dan mesin cuci di asrama ini?',
          en: 'I moved in today! What are the rooms and washing machine like in this dorm?',
        },
      },
      missions: [
        { id: 'Jelaskan 1 hal yang bisa dilakukan di asrama/kamar (pakai 可能形 atau 〜ことができる).', en: 'Mention 1 thing you can do in the dorm/room (using potential form or 〜ことができる).' },
        { id: 'Sebut 1 hal yang terlihat/terdengar dari kamar ATAU tawarkan bantuan soal cara pakai alat (見える / 聞こえる / 〜方).', en: 'Mention something visible/audible from the room OR offer help on how to use an appliance (見える / 聞こえる / 〜方).' },
        { id: 'Beri 1 kesan kemudahan atau kesulitan alat/lingkungan (pakai 〜やすい / 〜にくい).', en: 'Give 1 impression of ease or difficulty (using 〜やすい / 〜にくい).' },
      ],
      modelReply: {
        ja: 'ようこそ！この寮[りょう]の洗濯機[せんたくき]はボタンが少[すく]なくてとても==使[つか]いやすいです==よ。もし==使[つか]い方[かた]==が分[わ]からなかったら、いつでも聞[き]いてください。晴[は]れた日[ひ]は窓[まど]からきれいなお寺[てら]==が見[み]えます==し、Wi-Fiも無料[むりょう]で==使[つか]うことができます==。',
        translation: {
          id: 'Selamat datang! Mesin cuci asrama ini tombolnya sedikit jadi sangat mudah dipakai loh. Kalau tidak tahu cara pakainya, tanya kapan saja. Pada hari cerah kuil yang indah terlihat dari jendela, dan Wi-Fi juga bisa dipakai gratis.',
          en: 'Welcome! The dorm washing machine has few buttons so it’s very easy to use. If you don’t know how to use it, ask anytime. On sunny days a lovely temple is visible from the window, and you can use Wi-Fi for free too.',
        },
        patternsUsed: ['G015 · 〜ことができる', 'G016 · 〜が見える', 'G018 · 〜方', 'G019 · 〜やすい'],
      },
      rubric: [
        { id: '〜方 / 〜やすい / 〜にくい ditempelkan langsung ke akar ます.', en: '〜方 / 〜やすい / 〜にくい attach directly to the ます-stem.' },
        { id: 'Objek 見える / 聞こえる dan bentuk potensial memakai partikel が.', en: 'Objects of 見える / 聞こえる and potential forms use が.' },
      ],
    },
  },
  {
    unitId: 'U04',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 04', en: 'Reflex Drill · Unit 04' },
      subtitle: {
        id: 'Latih 7 kalimat spontan menjaga arah sudut pandang memberi & menerima bantuan (あげる・くれる・もらう).',
        en: 'Practice 7 spontaneous sentences mastering the perspective of giving and receiving favors.',
      },
      cards: [
        {
          id: 'N4-U04-S1', objectiveId: 'G021', pattern: '〜てあげる',
          context: { id: 'Sopan · cerita membantu adik', en: 'Polite · helping your younger brother' },
          prompt: { id: 'Kemarin saya mengajari adik laki-laki saya matematika.', en: 'Yesterday I taught my younger brother math.' },
          wordHints: ['弟[おとうと]', '数学[すうがく]', '教[おし]える'],
          answerJa: '昨日[きのう]、弟[おとうと]に数学[すうがく]を==教[おし]えてあげました==。',
        },
        {
          id: 'N4-U04-S2', objectiveId: 'G022', pattern: '〜てくれる',
          context: { id: 'Sopan · cerita dibantu teman saat hujan', en: 'Polite · friend lending you an umbrella' },
          prompt: { id: 'Teman meminjamkan payungnya kepada saya.', en: 'My friend lent me an umbrella.' },
          wordHints: ['傘[かさ]', '貸[か]す'],
          answerJa: '友[とも]だちが私[わたし]に傘[かさ]を==貸[か]してくれました==。',
        },
        {
          id: 'N4-U04-S3', objectiveId: 'G023', pattern: '〜てもらう',
          context: { id: 'Sopan · cerita sepeda diperbaiki kakak', en: 'Polite · having your brother fix your bike' },
          prompt: { id: 'Saya meminta kakak memperbaiki sepeda lama saya.', en: 'I had my older brother fix my old bicycle.' },
          wordHints: ['兄[あに]', '自転車[じてんしゃ]', '直[なお]す'],
          answerJa: 'わたしは兄[あに]に古[ふる]い自転車[じてんしゃ]を==直[なお]してもらいました==。',
        },
        {
          id: 'N4-U04-S4', objectiveId: 'G024', pattern: '〜てもらえる',
          context: { id: 'Sopan · meminta tolong membukakan pintu', en: 'Polite · asking someone to open the door' },
          prompt: { id: 'Permisi, bisakah kamu membukakan pintu itu?', en: 'Excuse me, could you open that door for me?' },
          wordHints: ['ドア', '開[あ]ける'],
          answerJa: 'すみません、そのドアを==開[あ]けてもらえませんか==。',
        },
        {
          id: 'N4-U04-S5', objectiveId: 'G025', pattern: '〜てもらいたい',
          context: { id: 'Sopan · ingin guru memeriksa laporan', en: 'Polite · wanting the teacher to check a report' },
          prompt: { id: 'Sebelum dikumpulkan, saya ingin guru memeriksa laporan saya.', en: 'Before submitting it, I want the teacher to check my report.' },
          wordHints: ['提出[ていしゅつ]', '先生[せんせい]', 'レポート'],
          answerJa: '提出[ていしゅつ]する前[まえ]に、先生[せんせい]にレポートを==見[み]てもらいたいです==。',
        },
        {
          id: 'N4-U04-S6', objectiveId: 'G026', pattern: '〜てくれてありがとう',
          context: { id: 'Sopan ramah · berterima kasih dijemput', en: 'Warm · thanking for a pickup' },
          prompt: { id: 'Terima kasih sudah datang menjemput ke stasiun.', en: 'Thank you for coming to the station to pick me up.' },
          wordHints: ['駅[えき]', '迎[むか]えに来[く]る'],
          answerJa: '駅[えき]まで迎[むか]えに==来[き]てくれてありがとう==。',
          alternatives: ['駅[えき]まで迎[むか]えに来[き]てくれてありがとうございます。'],
        },
        {
          id: 'N4-U04-S7', objectiveId: 'G022', pattern: '〜てくれる',
          context: { id: 'Sopan · bercerita tentang foto yang diambilkan teman', en: 'Polite · friend taking a photo for you' },
          prompt: { id: 'Teman mengambilkan foto saya di depan kuil.', en: 'My friend took a photo of me in front of the temple.' },
          wordHints: ['お寺[てら]', '写真[しゃしん]', '撮[と]る'],
          answerJa: '友[とも]だちがお寺[てら]の前[まえ]で写真[しゃしん]を==撮[と]ってくれました==。',
        },
      ],
    },
    scenario: {
      title: { id: 'Berterima Kasih Atas Bantuan & Minta Tolong Kecil', en: 'Thanking a Friend & Asking a Small Favor' },
      format: 'chat',
      partner: { id: 'Yui (teman sekelas yang kemarin membantu pindahan)', en: 'Yui (classmate who helped you move)' },
      register: { id: 'Sopan akrab (ます)', en: 'Friendly polite (ます)' },
      incoming: {
        speaker: 'Yui',
        ja: '引[ひ]っ越[こ]しおつかれさま！新[あたら]しい部屋[へや]は片付[かたづ]きましたか。何[なに]か困[こま]っていることはありませんか。',
        translation: {
          id: 'Kerja bagus untuk pindahannya! Kamar barunya sudah beres? Ada hal yang menyulitkan tidak?',
          en: 'Good job on the move! Is your new room settled? Is there anything you need help with?',
        },
      },
      missions: [
        { id: 'Ucapkan terima kasih spesifik atas bantuan Yui kemarin (pakai 〜てくれてありがとう).', en: 'Thank Yui specifically for yesterday’s help (using 〜てくれてありがとう).' },
        { id: 'Ceritakan 1 bantuan lain yang kamu terima (pakai 〜てくれました atau 〜てもらいました).', en: 'Mention 1 other help you received (using 〜てくれました or 〜てもらいました).' },
        { id: 'Minta tolong 1 hal kecil secara sopan (pakai 〜てもらえませんか).', en: 'Ask 1 small favor politely (using 〜てもらえませんか).' },
      ],
      modelReply: {
        ja: '昨日[きのう]は重[おも]い荷物[にもつ]を==運[はこ]んでくれてありがとう==ございます！お兄[にい]さんにも自転車[じてんしゃ]を==直[なお]してもらいました==。今度[こんど]、近[ちか]くのスーパーの場所[ばしょ]を==教[おし]えてもらえませんか==。',
        translation: {
          id: 'Terima kasih banyak kemarin sudah membawakan barang-barang berat! Kakak laki-laki juga membantu memperbaiki sepeda saya. Lain kali bisakah tolong beri tahu lokasi supermarket terdekat?',
          en: 'Thank you so much for carrying the heavy bags yesterday! I also had my brother fix my bicycle. Next time, could you tell me where the nearby supermarket is?',
        },
        patternsUsed: ['G023 · 〜てもらう', 'G024 · 〜てもらえませんか', 'G026 · 〜てくれてありがとう'],
      },
      rubric: [
        { id: 'Arah pemberi → penerima sudah tepat (tidak tertukar くれる vs もらう).', en: 'Perspective direction is accurate (no mix-up between くれる and もらう).' },
        { id: 'Permintaan tolong memakai 〜てもらえませんか secara sopan.', en: 'Favor request uses 〜てもらえませんか politely.' },
      ],
    },
  },
  {
    unitId: 'U05',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 05', en: 'Reflex Drill · Unit 05' },
      subtitle: {
        id: 'Latih 8 kalimat spontan tentang kewajiban, tidak perlu, larangan, instruksi guru, hingga perintah tegas.',
        en: 'Practice 8 spontaneous sentences for obligations, non-necessity, prohibitions, instructions, and commands.',
      },
      cards: [
        {
          id: 'N4-U05-S1', objectiveId: 'G027', pattern: '〜なければならない',
          context: { id: 'Sopan resmi · aturan perpustakaan', en: 'Formal polite · library rule' },
          prompt: { id: 'Buku perpustakaan wajib dikembalikan paling lambat Jumat.', en: 'Library books must be returned by Friday.' },
          wordHints: ['金曜日[きんようび]', '必[かなら]ず', '返[かえ]す'],
          answerJa: '図書館[としょかん]の本[ほん]は金曜日[きんようび]までに必[かなら]ず==返[かえ]さなければなりません==。',
        },
        {
          id: 'N4-U05-S2', objectiveId: 'G028', pattern: '〜なければいけない',
          context: { id: 'Sopan harian · jadwal besok pagi', en: 'Everyday polite · tomorrow morning' },
          prompt: { id: 'Besok saya harus bangun pukul lima.', en: 'Tomorrow I have to wake up at five.' },
          wordHints: ['五時[ごじ]', '起[お]きる'],
          answerJa: '明日[あした]は五時[ごじ]に==起[お]きなければいけません==。',
        },
        {
          id: 'N4-U05-S3', objectiveId: 'G029', pattern: '〜なくてはいけない',
          context: { id: 'Sopan percakapan · kado ulang tahun', en: 'Conversational polite · birthday gift' },
          prompt: { id: 'Hari ini saya harus beli kado untuk adik.', en: 'Today I have to buy a present for my younger sister.' },
          wordHints: ['妹[いもうと]', 'プレゼント', '買[か]う'],
          answerJa: '今日[きょう]、妹[いもうと]にプレゼントを==買[か]わなくてはいけません==。',
        },
        {
          id: 'N4-U05-S4', objectiveId: 'G030', pattern: '〜なくてもいい',
          context: { id: 'Sopan · hari libur', en: 'Polite · day off' },
          prompt: { id: 'Karena hari Minggu libur, tidak perlu bangun pagi-pagi.', en: 'Because Sunday is a day off, you don’t have to wake up early.' },
          wordHints: ['休[やす]み', '早[はや]く起[お]きる'],
          answerJa: '日曜日[にちようび]は休[やす]みなので、早[はや]く==起[お]きなくてもいいです==。',
        },
        {
          id: 'N4-U05-S5', objectiveId: 'G031', pattern: '〜てはいけない',
          context: { id: 'Sopan · aturan museum', en: 'Polite · museum rule' },
          prompt: { id: 'Di dalam museum tidak boleh memotret dengan lampu kilat.', en: 'You must not take flash photos inside the museum.' },
          wordHints: ['美術館[びじゅつかん]', 'フラッシュ', '写真[しゃしん]を撮[と]る'],
          answerJa: '美術館[びじゅつかん]の中[なか]でフラッシュで写真[しゃしん]を==撮[と]ってはいけません==。',
        },
        {
          id: 'N4-U05-S6', objectiveId: 'G032', pattern: '〜なさい',
          context: { id: 'Instruksi guru saat ujian', en: 'Teacher instruction during exam' },
          prompt: { id: 'Bacalah soal dengan teliti.', en: 'Read the questions carefully.' },
          wordHints: ['問題文[もんだいぶん]', 'よく読[よ]む'],
          answerJa: '問題文[もんだいぶん]をよく==読[よ]みなさい==。',
        },
        {
          id: 'N4-U05-S7', objectiveId: 'G033', pattern: '命令形',
          context: { id: 'Sorakan semangat di lomba lari', en: 'Cheering at a race' },
          prompt: { id: 'Larilah lebih cepat sampai garis finis!', en: 'Run faster to the finish line!' },
          wordHints: ['ゴール', '速[はや]く走[はし]る'],
          answerJa: 'ゴールまでもっと速[はや]く==走[はし]れ==！',
        },
        {
          id: 'N4-U05-S8', objectiveId: 'G034', pattern: 'Dictionary form + な',
          context: { id: 'Peringatan tegas area berbahaya', en: 'Strict warning sign' },
          prompt: { id: 'Jangan sekali-kali masuk ke dalam sini!', en: 'Never enter in here!' },
          wordHints: ['絶対[ぜったい]', '入[はい]る'],
          answerJa: 'この中[なか]へ絶対[ぜったい]に==入[はい]るな==！',
        },
      ],
    },
    scenario: {
      title: { id: 'Memo Ringkas Aturan Ruang Klub untuk Anggota Baru', en: 'Quick Clubroom Rules Memo for New Members' },
      format: 'memo',
      partner: { id: 'Anggota baru klub foto/musik', en: 'New club members' },
      register: { id: 'Sopan informatif (ます/です)', en: 'Informative polite (ます/です)' },
      incoming: {
        speaker: 'Pengurus Klub',
        ja: '新入部員[しんにゅうぶいん]のために、部室[ぶしつ]の使[つか]い方[かた]のメモを三[みっ]つほど書[か]いてもらえますか。',
        translation: {
          id: 'Untuk anggota baru, bisakah kamu menuliskan sekitar tiga catatan aturan pemakaian ruang klub?',
          en: 'Could you write a short memo with about three rules for using the clubroom for new members?',
        },
      },
      missions: [
        { id: 'Tulis 1 hal yang wajib dilakukan sebelum pulang (pakai 〜なければなりません).', en: 'Write 1 thing members must do before leaving (using 〜なければなりません).' },
        { id: 'Tulis 1 hal yang dilarang di dalam ruangan (pakai 〜てはいけません).', en: 'Write 1 thing prohibited inside the room (using 〜てはいけません).' },
        { id: 'Tulis 1 hal yang tidak perlu dibawa/dilakukan agar anggota baru tenang (pakai 〜なくてもいいです).', en: 'Write 1 thing they don’t need to worry about/bring (using 〜なくてもいいです).' },
      ],
      modelReply: {
        ja: '部室[ぶしつ]を出[で]るときは、必[かなら]ず電気[でんき]を==消[け]さなければなりません==。この部屋[へや]では、食[た]べ物[もの]を==食[た]べてはいけません==。カメラは部室[ぶしつ]にあるので、自分[じぶん]のカメラは==持[も]ってこなくてもいいです==よ。',
        translation: {
          id: 'Saat keluar dari ruang klub, lampu wajib dimatikan. Di ruangan ini tidak boleh makan. Karena kamera tersedia di ruang klub, tidak perlu membawa kamera sendiri ya.',
          en: 'When leaving the clubroom, you must turn off the lights. You must not eat food in this room. Since we have cameras here, you do not have to bring your own.',
        },
        patternsUsed: ['G027 · 〜なければなりません', 'G030 · 〜なくてもいいです', 'G031 · 〜てはいけません'],
      },
      rubric: [
        { id: 'Kewajiban, larangan, dan ketidakwajiban seluruhnya memakai ragam sopan yang ramah bagi anggota baru.', en: 'Obligation, prohibition, and exemption all keep a clear polite tone (not harsh 命令形).' },
        { id: 'Konjugasi bentuk ない sebelum なければなりません / なくてもいい sudah akurat.', en: 'ない-form conjugations before なければなりません / なくてもいい are accurate.' },
      ],
    },
  },
]);
