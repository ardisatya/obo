import { buildUnitLabs } from './shared.mjs';

export const N5_U16_U20_LABS = buildUnitLabs([
  {
    unitId: 'U16',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 16', en: 'Reflex Drill · Unit 16' },
      subtitle: {
        id: 'Latih 6 kalimat cepat tentang keinginan (たい / ほしい), memutuskan pilihan, dan menyebut alasan.',
        en: 'Practice 6 quick sentences for desires (たい / ほしい), choosing an option, and giving reasons.',
      },
      cards: [
        {
          id: 'N5-U16-S1', objectiveId: 'G103', pattern: 'Vたいです',
          context: { id: 'Sopan · impian wisata', en: 'Polite · travel wish' },
          prompt: { id: 'Suatu saat saya ingin makan ramen di Hokkaido.', en: 'Someday I want to eat ramen in Hokkaido.' },
          wordHints: ['いつか', '北海道[ほっかいどう]', 'ラーメン'],
          answerJa: 'いつか北海道[ほっかいどう]でラーメンを==食[た]べたいです==。',
        },
        {
          id: 'N5-U16-S2', objectiveId: 'G104', pattern: 'Vたくないです',
          context: { id: 'Sopan · malas keluar saat hujan', en: 'Polite · not wanting to go out' },
          prompt: { id: 'Hari ini saya tidak ingin keluar rumah.', en: 'Today I do not want to go outside.' },
          wordHints: ['外[そと]', '出[で]る'],
          answerJa: '今日[きょう]は外[そと]へ==出[で]たくないです==。',
        },
        {
          id: 'N5-U16-S3', objectiveId: 'G105', pattern: 'N + がほしいです',
          context: { id: 'Sopan · barang yang diinginkan', en: 'Polite · wanting an item' },
          prompt: { id: 'Saya menginginkan kamus baru.', en: 'I want a new dictionary.' },
          wordHints: ['新[あたら]しい', '辞書[じしょ]'],
          answerJa: 'わたしは新[あたら]しい辞書[じしょ]==がほしいです==。',
        },
        {
          id: 'N5-U16-S4', objectiveId: 'G106', pattern: 'N + にする（選択）',
          context: { id: 'Sopan · memilih minuman saat memesan', en: 'Polite · choosing a drink' },
          prompt: { id: 'Untuk minumannya, saya pilih teh dingin.', en: 'For my drink, I’ll have cold tea.' },
          wordHints: ['飲[の]み物[もの]', '冷[つめ]たいお茶[ちゃ]'],
          answerJa: '飲[の]み物[もの]は冷[つめ]たいお茶[ちゃ]==にします==。',
        },
        {
          id: 'N5-U16-S5', objectiveId: 'G107', pattern: '〜から（理由）',
          context: { id: 'Sopan · alasan belajar malam ini', en: 'Polite · reason for studying tonight' },
          prompt: { id: 'Karena besok ada ujian, malam ini saya belajar.', en: 'Because there is a test tomorrow, I will study tonight.' },
          wordHints: ['テスト', '今夜[こんや]'],
          answerJa: '明日[あした]はテストがある==から==、今夜[こんや]勉強[べんきょう]します。',
          alternatives: ['明日[あした]はテストがありますから、今夜[こんや]勉強[べんきょう]します。'],
        },
        {
          id: 'N5-U16-S6', objectiveId: 'G108', pattern: '〜どうして・なぜ',
          context: { id: 'Sopan · menanyakan alasan teman', en: 'Polite · asking a friend why' },
          prompt: { id: 'Mengapa pagi hari kamu tidak makan roti?', en: 'Why don’t you eat bread in the morning?' },
          wordHints: ['朝[あさ]', 'パン'],
          answerJa: '==どうして==朝[あさ]はパンを食[た]べませんか。',
        },
      ],
    },
    scenario: {
      title: { id: 'Berbagi Rencana Liburan & Alasan Pilihanmu', en: 'Sharing Holiday Wishes & Your Reason' },
      format: 'chat',
      partner: { id: 'Ken (teman sekelas)', en: 'Ken (classmate)' },
      register: { id: 'Sopan (です/ます)', en: 'Polite (です/ます)' },
      incoming: {
        speaker: 'Ken',
        ja: '次[つぎ]の休[やす]み、どこへ行[い]きたいですか。どうしてそこへ行[い]きたいですか。',
        translation: {
          id: 'Liburan berikutnya kamu ingin pergi ke mana? Kenapa ingin pergi ke sana?',
          en: 'Where do you want to go next holiday? Why do you want to go there?',
        },
      },
      missions: [
        { id: 'Sebut tempat atau makanan yang ingin kamu kunjungi/coba (pakai Vたいです atau Nがほしいです).', en: 'Say where you want to go or what you want to eat/have (using Vたいです or Nがほしいです).' },
        { id: 'Berikan alasannya secara singkat (pakai 〜から).', en: 'Give a short reason (using 〜から).' },
      ],
      starterFrame: '次[つぎ]の休[やす]みは＿＿へ行[い]きたいです。＿＿から、＿＿たいです。',
      modelReply: {
        ja: '次[つぎ]の休[やす]みは北海道[ほっかいどう]へ==行[い]きたいです==。ラーメンが好[す]き==から==、おいしいラーメンを==食[た]べたいです==。お土産[みやげ]はチョコレート==にします==。',
        translation: {
          id: 'Liburan berikutnya saya ingin pergi ke Hokkaido. Karena suka ramen, saya ingin makan ramen yang enak. Oleh-olehnya saya pilih cokelat.',
          en: 'Next holiday I want to go to Hokkaido. Because I like ramen, I want to eat delicious ramen. For souvenirs, I’ll go with chocolate.',
        },
        patternsUsed: ['G103 · Vたいです', 'G106 · Nにします', 'G107 · 〜から'],
      },
      rubric: [
        { id: 'Keinginan melakukan sesuatu memakai akar ます + たいです; menginginkan benda memakai がほしいです.', en: 'Actions use ます-stem + たいです; objects use がほしいです.' },
        { id: 'Alasan diletakkan di klausa sebelum から.', en: 'Reason comes before から.' },
      ],
    },
  },
  {
    unitId: 'U17',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 17', en: 'Reflex Drill · Unit 17' },
      subtitle: {
        id: 'Latih 6 kalimat cepat memodifikasi kata benda (dengan verba & adjektiva) serta menyebut keahlian.',
        en: 'Practice 6 quick sentences modifying nouns (with verbs & adjectives) and talking about skills.',
      },
      cards: [
        {
          id: 'N5-U17-S1', objectiveId: 'G109', pattern: 'Vる＋N',
          context: { id: 'Sopan · mengenali guru baru', en: 'Polite · pointing out a new teacher' },
          prompt: { id: 'Orang yang mengajar bahasa Inggris adalah guru baru.', en: 'The person who teaches English is the new teacher.' },
          wordHints: ['英語[えいご]', '教[おし]える', '人[ひと]'],
          answerJa: '==英語[えいご]を教[おし]える人[ひと]==は新[あたら]しい先生[せんせい]です。',
        },
        {
          id: 'N5-U17-S2', objectiveId: 'G110', pattern: 'Vた＋N',
          context: { id: 'Sopan · menunjukkan foto kenangan', en: 'Polite · showing a photo' },
          prompt: { id: 'Ini adalah foto yang saya ambil di Jepang.', en: 'This is a photo I took in Japan.' },
          wordHints: ['日本[にほん]', '撮[と]る', '写真[しゃしん]'],
          answerJa: 'これは私[わたし]が日本[にほん]で==撮[と]った写真[しゃしん]==です。',
        },
        {
          id: 'N5-U17-S3', objectiveId: 'G111', pattern: 'い形容詞＋N',
          context: { id: 'Sopan · cerita kemarin di perpustakaan', en: 'Polite · book read yesterday' },
          prompt: { id: 'Kemarin saya membaca buku yang menarik.', en: 'Yesterday I read an interesting book.' },
          wordHints: ['面白[おもしろ]い', '本[ほん]'],
          answerJa: '昨日[きのう]、==面白[おもしろ]い本[ほん]==を読[よ]みました。',
        },
        {
          id: 'N5-U17-S4', objectiveId: 'G112', pattern: 'な形容詞な＋N',
          context: { id: 'Sopan · mengenalkan taman di kotamu', en: 'Polite · introducing a park' },
          prompt: { id: 'Di kota ini ada taman yang sangat terkenal.', en: 'There is a very famous park in this town.' },
          wordHints: ['有名[ゆうめい]', '公園[こうえん]'],
          answerJa: 'この町[まち]にとても==有名[ゆうめい]な公園[こうえん]==があります。',
        },
        {
          id: 'N5-U17-S5', objectiveId: 'G113', pattern: '〜が上手です',
          context: { id: 'Sopan · memuji teman', en: 'Polite · complimenting a friend' },
          prompt: { id: 'Yui sangat pandai memasak.', en: 'Yui is very good at cooking.' },
          wordHints: ['料理[りょうり]', '上手[じょうず]'],
          answerJa: 'ユイさんは料理[りょうり]==が上手[じょうず]です==。',
        },
        {
          id: 'N5-U17-S6', objectiveId: 'G114', pattern: '〜が下手です',
          context: { id: 'Sopan merendah · tentang diri sendiri', en: 'Polite modest · about yourself' },
          prompt: { id: 'Saya agak kurang pandai bernyanyi.', en: 'I am a bit poor at singing.' },
          wordHints: ['歌[うた]', 'ちょっと', '下手[へた]'],
          answerJa: 'わたしは歌[うた]==がちょっと下手[へた]です==。',
        },
      ],
    },
    scenario: {
      title: { id: 'Mengenalkan Guru & Teman Sekelas ke Sahabatmu', en: 'Introducing a Teacher & Classmate to Your Friend' },
      format: 'chat',
      partner: { id: 'Adi (teman di kampung halaman)', en: 'Adi (friend back home)' },
      register: { id: 'Sopan (です/ます)', en: 'Polite (です/ます)' },
      incoming: {
        speaker: 'Adi',
        ja: '日本[にほん]の学校[がっこう]の先生[せんせい]やクラスメートはどんな人[ひと]ですか。',
        translation: {
          id: 'Guru dan teman sekelas di sekolahmu di Jepang orangnya seperti apa?',
          en: 'What are your teachers and classmates in Japan like?',
        },
      },
      missions: [
        { id: 'Kenalkan guru atau teman memakai frasa penerang nomina (Vる＋人 / い・な形容詞＋人).', en: 'Describe a teacher or classmate using a noun modifier (Vる＋人 / adj＋人).' },
        { id: 'Sebut 1 keahlian temanmu atau dirimu (pakai 〜が上手です / 〜が下手です).', en: 'Mention 1 skill of your classmate or yourself (using 〜が上手です / 〜が下手です).' },
      ],
      starterFrame: '日本語[にほんご]を教[おし]える先生[せんせい]はとても＿＿人[ひと]です。友[とも]だちは＿＿が上手[じょうず]です。',
      modelReply: {
        ja: '日本語[にほんご]を==教[おし]える先生[せんせい]==はとても==親切[しんせつ]な人[ひと]==です。クラスメートのユイさんは料理[りょうり]==が上手[じょうず]です==よ。わたしは歌[うた]==がちょっと下手[へた]です==。',
        translation: {
          id: 'Guru yang mengajar bahasa Jepang orang yang sangat ramah. Teman sekelas saya, Yui, pandai memasak loh. Kalau saya agak kurang pandai bernyanyi.',
          en: 'The teacher who teaches Japanese is a very kind person. My classmate Yui is good at cooking. I’m a bit poor at singing.',
        },
        patternsUsed: ['G109 · Vる＋N', 'G112 · な-adjな＋N', 'G113–G114 · が上手/下手です'],
      },
      rubric: [
        { id: 'Sifat な wajib memakai な saat menerangkan nomina (親切な人).', en: 'な-adjectives keep な before a noun (親切な人).' },
        { id: 'Keahlian memakai partikel が sebelum 上手です / 下手です.', en: 'Skills use が before 上手です / 下手です.' },
      ],
    },
  },
  {
    unitId: 'U18',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 18', en: 'Reflex Drill · Unit 18' },
      subtitle: {
        id: 'Latih 6 kalimat cepat tentang perbandingan, pilihan terbaik (一番), perubahan keadaan, dan perkiraan cuaca.',
        en: 'Practice 6 quick sentences for comparisons, superlatives (一番), state changes, and forecasts.',
      },
      cards: [
        {
          id: 'N5-U18-S1', objectiveId: 'G115', pattern: 'A + は + B + より〜',
          context: { id: 'Sopan · membandingkan kereta dan bus', en: 'Polite · comparing train and bus' },
          prompt: { id: 'Kereta jauh lebih cepat daripada bus.', en: 'The train is much faster than the bus.' },
          wordHints: ['電車[でんしゃ]', 'バス', 'ずっと速[はや]い'],
          answerJa: '電車[でんしゃ]==はバスより==ずっと速[はや]いです。',
        },
        {
          id: 'N5-U18-S2', objectiveId: 'G116', pattern: '～と～とどちらが〜',
          context: { id: 'Sopan · menanyakan pilihan teman', en: 'Polite · asking between two options' },
          prompt: { id: 'Antara teh dan kopi, mana yang lebih kamu suka?', en: 'Between tea and coffee, which do you like better?' },
          wordHints: ['お茶[ちゃ]', 'コーヒー'],
          answerJa: 'お茶[ちゃ]==と==コーヒー==とどちらが==好[す]きですか。',
        },
        {
          id: 'N5-U18-S3', objectiveId: 'G117', pattern: '〜が一番〜',
          context: { id: 'Sopan · musim favorit dalam setahun', en: 'Polite · favorite season' },
          prompt: { id: 'Dalam setahun, saya paling suka musim gugur.', en: 'Of the whole year, I like autumn the best.' },
          wordHints: ['一年[いちねん]', '秋[あき]'],
          answerJa: '一年[いちねん]で秋[あき]==が一番[いちばん]==好[す]きです。',
        },
        {
          id: 'N5-U18-S4', objectiveId: 'G118', pattern: 'い形容詞くなる',
          context: { id: 'Sopan · perubahan suhu bulan November', en: 'Polite · weather getting colder' },
          prompt: { id: 'Bulan November setiap hari menjadi dingin.', en: 'In November it gets cold every day.' },
          wordHints: ['十一月[じゅういちがつ]', '寒[さむ]い'],
          answerJa: '十一月[じゅういちがつ]は毎日[まいにち]==寒[さむ]くなります==。',
        },
        {
          id: 'N5-U18-S5', objectiveId: 'G119', pattern: 'な形容詞になる',
          context: { id: 'Sopan · hasil membersihkan kamar', en: 'Polite · room becoming clean' },
          prompt: { id: 'Kamarnya menjadi sangat bersih.', en: 'The room became very clean.' },
          wordHints: ['部屋[へや]', 'きれい'],
          answerJa: '部屋[へや]がとても==きれいになりました==。',
        },
        {
          id: 'N5-U18-S6', objectiveId: 'G120', pattern: '〜でしょう（推量）',
          context: { id: 'Sopan · memperkirakan cuaca besok', en: 'Polite · predicting tomorrow’s weather' },
          prompt: { id: 'Besok kemungkinan akan turun salju.', en: 'It will probably snow tomorrow.' },
          wordHints: ['明日[あした]', '雪[ゆき]', '降[ふ]る'],
          answerJa: '明日[あした]は雪[ゆき]が==降[ふ]るでしょう==。',
        },
      ],
    },
    scenario: {
      title: { id: 'Membahas Musim Favorit & Perkiraan Cuaca Besok', en: 'Chatting About Your Favorite Season & Tomorrow’s Weather' },
      format: 'chat',
      partner: { id: 'Mika (teman sekelas)', en: 'Mika (classmate)' },
      register: { id: 'Sopan (です/ます)', en: 'Polite (です/ます)' },
      incoming: {
        speaker: 'Mika',
        ja: '最近[さいきん]、だんだん寒[さむ]くなりましたね。一年[いちねん]でどの季節[きせつ]が一番[いちばん]好[す]きですか。明日[あした]の天気[てんき]はどうでしょうか。',
        translation: {
          id: 'Akhir-akhir ini makin dingin ya. Dalam setahun, musim apa yang paling kamu suka? Kira-kira cuaca besok bagaimana ya?',
          en: 'It’s been getting colder lately, hasn’t it? Which season do you like best? How do you think tomorrow’s weather will be?',
        },
      },
      missions: [
        { id: 'Sebut musim yang paling kamu suka (pakai 〜が一番好きです).', en: 'Name your favorite season (using 〜が一番好きです).' },
        { id: 'Beri alasan perubahan cuacanya atau perkiraan besok (pakai 〜くなる / になる atau 〜でしょう).', en: 'Add a weather change or tomorrow’s forecast (using 〜くなる / になる or 〜でしょう).' },
      ],
      starterFrame: '一年[いちねん]で＿＿が一番[いちばん]好[す]きです。明日[あした]は＿＿でしょう。',
      modelReply: {
        ja: '一年[いちねん]で秋[あき]==が一番[いちばん]==好[す]きです。夏[なつ]より涼[すず]==しくなります==からね。天気[てんき]予報[よほう]によると、明日[あした]は晴[は]==れるでしょう==。',
        translation: {
          id: 'Dalam setahun, saya paling suka musim gugur. Karena menjadi lebih sejuk daripada musim panas. Menurut prakiraan cuaca, besok kemungkinan akan cerah.',
          en: 'I like autumn best of the year. Because it gets cooler than summer. According to the forecast, tomorrow will probably be sunny.',
        },
        patternsUsed: ['G117 · 〜が一番', 'G118 · い-adjくなる', 'G120 · 〜でしょう'],
      },
      rubric: [
        { id: 'Perubahan sifat い memakai 〜くなる (buang い + くなる).', en: 'い-adjective changes use 〜くなる.' },
        { id: 'Perkiraan sopan memakai bentuk biasa + でしょう.', en: 'Polite predictions use plain form + でしょう.' },
      ],
    },
  },
  {
    unitId: 'U19',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 19', en: 'Reflex Drill · Unit 19' },
      subtitle: {
        id: 'Latih 6 kalimat cepat tentang kesehatan, pengalaman pernah, urutan setelah, kontras が, dan だけ.',
        en: 'Practice 6 quick sentences about health, past experiences, “after doing”, contrast が, and だけ.',
      },
      cards: [
        {
          id: 'N5-U19-S1', objectiveId: 'G121', pattern: 'い形容詞くて・な形容詞で',
          context: { id: 'Sopan · memuji apotek dekat stasiun', en: 'Polite · praising a nearby pharmacy' },
          prompt: { id: 'Apotek itu dekat dan sangat praktis.', en: 'That pharmacy is close and very convenient.' },
          wordHints: ['薬局[やっきょく]', '近[ちか]い', '便利[べんり]'],
          answerJa: 'あの薬局[やっきょく]は==近[ちか]くて==とても便利[べんり]です。',
        },
        {
          id: 'N5-U19-S2', objectiveId: 'G122', pattern: 'Vたことがあります',
          context: { id: 'Sopan · pengalaman di Jepang', en: 'Polite · past experience in Japan' },
          prompt: { id: 'Saya pernah pergi ke rumah sakit di Jepang.', en: 'I have been to a hospital in Japan.' },
          wordHints: ['日本[にほん]', '病院[びょういん]'],
          answerJa: 'わたしは日本[にほん]の病院[びょういん]へ==行[い]ったことがあります==。',
        },
        {
          id: 'N5-U19-S3', objectiveId: 'G123', pattern: 'Vた後で',
          context: { id: 'Sopan · aturan minum obat', en: 'Polite · medicine routine' },
          prompt: { id: 'Setelah makan, saya minum obat.', en: 'After eating, I take medicine.' },
          wordHints: ['ごはん', '薬[くすり]'],
          answerJa: 'ごはんを==食[た]べた後[あと]で==、薬[くすり]を飲[の]みます。',
        },
        {
          id: 'N5-U19-S4', objectiveId: 'G124', pattern: '〜が（逆接）',
          context: { id: 'Sopan · kondisi demam belum turun', en: 'Polite · fever hasn’t gone down' },
          prompt: { id: 'Saya sudah minum obat, tetapi demamnya belum turun.', en: 'I took medicine, but my fever has not gone down yet.' },
          wordHints: ['薬[くすり]', '熱[ねつ]', '下[さ]がる'],
          answerJa: '薬[くすり]を飲[の]みました==が==、まだ熱[ねつ]が下[さ]がりません。',
        },
        {
          id: 'N5-U19-S5', objectiveId: 'G125', pattern: '〜だけ',
          context: { id: 'Sopan · makan sedikit saat sakit', en: 'Polite · eating lightly when sick' },
          prompt: { id: 'Tadi pagi saya hanya makan roti.', en: 'This morning I ate only bread.' },
          wordHints: ['今朝[けさ]', 'パン'],
          answerJa: '今朝[けさ]はパン==だけ==食[た]べました。',
        },
        {
          id: 'N5-U19-S6', objectiveId: 'G126', pattern: '〜ないといけません',
          context: { id: 'Sopan · dosis obat harian', en: 'Polite · daily medicine requirement' },
          prompt: { id: 'Saya harus minum obat ini tiga kali sehari.', en: 'I have to take this medicine three times a day.' },
          wordHints: ['一日[いちにち]に三回[さんかい]', '薬[くすり]'],
          answerJa: 'この薬[くすり]は一日[いちにち]に三回[さんかい]==飲[の]まないといけません==。',
        },
      ],
    },
    scenario: {
      title: { id: 'Mengabari Teman Saat Sedang Kurang Enak Badan', en: 'Updating a Friend When Feeling Under the Weather' },
      format: 'chat',
      partner: { id: 'Yui (teman sekelas yang khawatir)', en: 'Yui (concerned classmate)' },
      register: { id: 'Sopan (ます/です)', en: 'Polite (ます/です)' },
      incoming: {
        speaker: 'Yui',
        ja: '大丈夫[だいじょうぶ]ですか。今日[きょう]は学校[がっこう]を休[やす]みましたね。病院[びょういん]へ行[い]きましたか。',
        translation: {
          id: 'Kamu baik-baik saja? Hari ini tidak masuk sekolah ya. Sudah pergi ke rumah sakit?',
          en: 'Are you okay? You missed school today. Did you go to the hospital?',
        },
      },
      missions: [
        { id: 'Jelaskan kondisimu saat ini (boleh memakai 〜が untuk kontras atau 〜だけ).', en: 'Explain how you feel now (using 〜が for contrast or 〜だけ).' },
        { id: 'Ceritakan aturan minum obat atau istirahatmu (pakai Vた後で atau 〜ないといけません).', en: 'Mention your medicine or rest routine (using Vた後で or 〜ないといけません).' },
      ],
      starterFrame: 'ありがとう。今朝[けさ]薬[くすり]を飲[の]みましたが、＿＿。ごはんを食[た]べた後[あと]で＿＿ないといけません。',
      modelReply: {
        ja: 'ご心配[しんぱい]ありがとう。今朝[けさ]はパン==だけ==食[た]べました。病院[びょういん]へ行[い]きました==が==、まだ少[すこ]し熱[ねつ]があります。ごはんを==食[た]べた後[あと]で==薬[くすり]を==飲[の]まないといけません==。',
        translation: {
          id: 'Terima kasih sudah khawatir. Tadi pagi saya hanya makan roti. Saya sudah ke rumah sakit, tetapi masih agak demam. Setelah makan saya harus minum obat.',
          en: 'Thanks for worrying. This morning I only ate bread. I went to the hospital, but I still have a slight fever. After eating I have to take medicine.',
        },
        patternsUsed: ['G123 · Vた後で', 'G124 · 〜が', 'G125 · 〜だけ', 'G126 · 〜ないといけません'],
      },
      rubric: [
        { id: 'Sebelum 後で, kata kerja memakai bentuk lampau (Vた後で).', en: 'Before 後で, verbs use past form (Vた後で).' },
        { id: 'Kewajiban memakai akar bentuk ない + ないといけません.', en: 'Obligation uses ない-form + といけません.' },
      ],
    },
  },
  {
    unitId: 'U20',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 20', en: 'Reflex Drill · Unit 20' },
      subtitle: {
        id: 'Latih 6 kalimat penutup N5: tanya santai, あまり/全然＋negatif, 何か/何も, dan memperkenalkan nama dengan という.',
        en: 'Practice 6 N5 capstone lines: casual questions, あまり/全然 + negative, 何か/何も, and naming with という.',
      },
      cards: [
        {
          id: 'N5-U20-S1', objectiveId: 'G127', pattern: '普通形の疑問文',
          context: { id: 'Santai · bertanya jadwal ke teman dekat', en: 'Casual · asking a close friend' },
          prompt: { id: 'Hei, besok sore senggang?', en: 'Hey, are you free tomorrow afternoon?' },
          wordHints: ['明日[あした]の午後[ごご]', '暇[ひま]'],
          answerJa: 'ねえ、明日[あした]の午後[ごご]、==暇[ひま]？==',
        },
        {
          id: 'N5-U20-S2', objectiveId: 'G128', pattern: '〜あまり〜ない',
          context: { id: 'Sopan · kebiasaan menonton TV', en: 'Polite · TV habit' },
          prompt: { id: 'Akhir-akhir ini saya jarang menonton TV.', en: 'Lately I don’t watch TV much.' },
          wordHints: ['最近[さいきん]', 'テレビ'],
          answerJa: '最近[さいきん]、==あまり==テレビを==見[み]ません==。',
        },
        {
          id: 'N5-U20-S3', objectiveId: 'G129', pattern: '〜全然〜ない',
          context: { id: 'Sopan · semalam tidak bisa tidur', en: 'Polite · couldn’t sleep at all' },
          prompt: { id: 'Semalam saya sama sekali tidak bisa tidur.', en: 'Last night I couldn’t sleep at all.' },
          wordHints: ['昨日[きのう]の夜[よる]', '眠[ねむ]れる'],
          answerJa: '昨日[きのう]の夜[よる]は==全然[ぜんぜん]==眠[ねむ]==れませんでした==。',
        },
        {
          id: 'N5-U20-S4', objectiveId: 'G130', pattern: '〜何か・誰か・どこか',
          context: { id: 'Sopan · mengecek isi kulkas', en: 'Polite · checking the fridge' },
          prompt: { id: 'Apakah ada minuman dingin di kulkas?', en: 'Is there something cold to drink in the fridge?' },
          wordHints: ['冷蔵庫[れいぞうこ]', '冷[つめ]たい飲[の]み物[もの]'],
          answerJa: '冷蔵庫[れいぞうこ]に==何[なに]か==冷[つめ]たい飲[の]み物[もの]がありますか。',
        },
        {
          id: 'N5-U20-S5', objectiveId: 'G131', pattern: '〜何も・誰も＋否定',
          context: { id: 'Sopan · cerita hari Minggu di rumah', en: 'Polite · staying home on Sunday' },
          prompt: { id: 'Hari Minggu saya tidak pergi ke mana pun.', en: 'On Sunday I didn’t go anywhere.' },
          wordHints: ['日曜日[にちようび]', '行[い]く'],
          answerJa: '日曜日[にちようび]は==どこへも行[い]きませんでした==。',
        },
        {
          id: 'N5-U20-S6', objectiveId: 'G132', pattern: '〜という（名前）',
          context: { id: 'Sopan · merekomendasikan restoran', en: 'Polite · recommending a restaurant' },
          prompt: { id: 'Di dekat stasiun ada restoran bernama “Sakura”.', en: 'Near the station there is a restaurant called “Sakura”.' },
          wordHints: ['駅[えき]の近[ちか]く', 'さくら', 'レストラン'],
          answerJa: '駅[えき]の近[ちか]くに「さくら」==という==レストランがあります。',
        },
      ],
    },
    scenario: {
      title: { id: 'Ngobrol Akhir Hari & Merekomendasikan Kafe Favorit', en: 'Evening Chat & Recommending a Favorite Cafe' },
      format: 'chat',
      partner: { id: 'Haru (teman dekat)', en: 'Haru (close friend)' },
      register: { id: 'Sopan akrab (ます) atau santai konsisten', en: 'Friendly polite (ます) or consistent casual' },
      incoming: {
        speaker: 'Haru',
        ja: '今日[きょう]はどこかへ行[い]った？今度[こんど]、駅[えき]の近[ちか]くでおいしいカフェに行[い]きたいね。',
        translation: {
          id: 'Hari ini kamu pergi ke suatu tempat? Lain kali ayo pergi ke kafe enak dekat stasiun ya.',
          en: 'Did you go anywhere today? Let’s go to a nice cafe near the station sometime.',
        },
      },
      missions: [
        { id: 'Jawab apakah kamu pergi ke suatu tempat hari ini atau tidak ke mana pun (pakai どこか atau どこへも〜ない).', en: 'Reply whether you went somewhere or nowhere today (using どこか or どこへも〜ない).' },
        { id: 'Rekomendasikan 1 kafe/restoran dengan menyebut namanya (pakai 「…」という).', en: 'Recommend 1 cafe/restaurant by name (using 「…」という).' },
      ],
      starterFrame: '今日[きょう]はどこへも行[い]きませんでした。駅[えき]の近[ちか]くに「＿＿」というカフェがありますよ。',
      modelReply: {
        ja: '今日[きょう]はずっと家[いえ]にいて、==どこへも行[い]きませんでした==。最近[さいきん]は==あまり==外[そと]へ==出[で]ません==。駅[えき]の近[ちか]くに「ひかり」==という==カフェがありますよ。今度[こんど]いっしょに行[い]きましょう！',
        translation: {
          id: 'Hari ini saya terus di rumah dan tidak pergi ke mana pun. Akhir-akhir ini jarang keluar. Di dekat stasiun ada kafe bernama “Hikari” loh. Lain kali ayo pergi bersama!',
          en: 'Today I stayed home and didn’t go anywhere. Lately I haven’t been going out much. There’s a cafe called “Hikari” near the station. Let’s go together sometime!',
        },
        patternsUsed: ['G128 · あまり〜ない', 'G131 · どこへも〜ない', 'G132 · 〜という'],
      },
      rubric: [
        { id: 'あまり / 全然 / 何も / どこへも selalu dipasangkan dengan bentuk negatif.', en: 'あまり / 全然 / 何も / どこへも always pair with a negative verb.' },
        { id: 'Nama tempat yang baru dikenalkan memakai 「Nama」という＋N.', en: 'Unfamiliar place names use 「Name」という＋N.' },
      ],
    },
  },
]);
