import { buildUnitLabs } from './shared.mjs';

export const N5_U01_U05_LABS = buildUnitLabs([
  {
    unitId: 'U01',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 01', en: 'Reflex Drill · Unit 01' },
      subtitle: {
        id: 'Ubah 6 kalimat perkenalan singkat menjadi bahasa Jepang secara spontan tanpa melihat rumus.',
        en: 'Turn 6 short self-introduction lines into Japanese spontaneously without peeking at formulas.',
      },
      cards: [
        {
          id: 'N5-U01-S1', objectiveId: 'G001', pattern: 'N + です',
          context: { id: 'Sopan · memperkenalkan status', en: 'Polite · stating your role' },
          prompt: { id: 'Saya adalah mahasiswa.', en: 'I am a student.' },
          wordHints: ['わたし', '学生[がくせい]'],
          answerJa: 'わたしは==学生[がくせい]です==。',
        },
        {
          id: 'N5-U01-S2', objectiveId: 'G002', pattern: 'N + ではありません',
          context: { id: 'Sopan · meluruskan salah paham', en: 'Polite · clarifying politely' },
          prompt: { id: 'Saya bukan guru.', en: 'I am not a teacher.' },
          wordHints: ['先生[せんせい]'],
          answerJa: 'わたしは==先生[せんせい]ではありません==。',
          alternatives: ['わたしは先生[せんせい]じゃありません。'],
        },
        {
          id: 'N5-U01-S3', objectiveId: 'G003', pattern: 'N + は + N + です',
          context: { id: 'Sopan · mengenalkan teman', en: 'Polite · introducing someone' },
          prompt: { id: 'Pak Tanaka adalah pegawai perusahaan.', en: 'Mr. Tanaka is a company employee.' },
          wordHints: ['田中[たなか]さん', '会社員[かいしゃいん]'],
          answerJa: '==田中[たなか]さんは==会社員[かいしゃいん]です。',
        },
        {
          id: 'N5-U01-S4', objectiveId: 'G004', pattern: '〜か',
          context: { id: 'Sopan · bertanya ke kenalan baru', en: 'Polite · asking a new acquaintance' },
          prompt: { id: 'Apakah kamu orang Jepang?', en: 'Are you Japanese?' },
          wordHints: ['日本人[にほんじん]'],
          answerJa: '日本人[にほんじん]です==か==。',
        },
        {
          id: 'N5-U01-S5', objectiveId: 'G005', pattern: 'N + の + N',
          context: { id: 'Sopan · menyebut afiliasi kampus', en: 'Polite · stating affiliation' },
          prompt: { id: 'Saya adalah mahasiswa Universitas Sakura.', en: 'I am a student at Sakura University.' },
          wordHints: ['さくら大学[だいがく]', '学生[がくせい]'],
          answerJa: 'わたしはさくら==大学[だいがく]の学生[がくせい]==です。',
        },
        {
          id: 'N5-U01-S6', objectiveId: 'G006', pattern: '〜も',
          context: { id: 'Sopan · menimpali teman yang juga pelajar', en: 'Polite · replying to another student' },
          prompt: { id: 'Saya juga mahasiswa.', en: 'I am a student too.' },
          wordHints: ['わたし', '学生[がくせい]'],
          answerJa: '==わたしも==学生[がくせい]です。',
        },
      ],
    },
    scenario: {
      title: { id: 'Perkenalan di Grup Chat Kelas Baru', en: 'Introducing Yourself in a New Class Chat' },
      format: 'chat',
      partner: { id: 'Pak/Bu Yamada (Guru) & teman sekelas baru', en: 'Yamada-sensei & new classmates' },
      register: { id: 'Sopan (です)', en: 'Polite (です)' },
      incoming: {
        speaker: 'Yamada-sensei',
        ja: 'みなさん、こんにちは。日本語[にほんご]クラスの山田[やまだ]です。新[あたら]しいメンバーは、かんたんに自己紹介[じこしょうかい]をお願[ねが]いします。',
        translation: {
          id: 'Halo semuanya. Saya Yamada dari kelas bahasa Jepang. Anggota baru silakan memperkenalkan diri secara singkat ya.',
          en: 'Hello everyone. I am Yamada from the Japanese class. New members, please give a brief self-introduction.',
        },
      },
      missions: [
        { id: 'Ucapkan salam kenal yang ramah (はじめまして).', en: 'Open with a friendly greeting (はじめまして).' },
        { id: 'Sebut namamu dan statusmu saat ini (pelajar / pegawai).', en: 'State your name and current role (student / employee).' },
        { id: 'Sebut asal negaramu atau afiliasi sekolah/kantormu (pakai の).', en: 'Mention your country or school/company using の.' },
      ],
      starterFrame: 'はじめまして。＿＿です。＿＿の＿＿です。',
      modelReply: {
        ja: 'はじめまして。リナ==です==。インドネシア==の==学生[がくせい]==です==。どうぞよろしくお願[ねが]いします。',
        translation: {
          id: 'Salam kenal. Saya Rina. Saya mahasiswa dari Indonesia. Mohon bimbingannya.',
          en: 'Nice to meet you. I am Rina. I am a student from Indonesia. Pleased to meet you.',
        },
        patternsUsed: ['G001 · Nです', 'G005 · NのN'],
      },
      rubric: [
        { id: 'Setiap kalimat identitas ditutup sopan dengan です.', en: 'Each identity statement ends politely with です.' },
        { id: 'Nama dan asal/afiliasi sudah tersampaikan dengan jelas.', en: 'Your name and country/affiliation are clear.' },
        { id: 'Jika menandai topik, partikel は dipakai dengan benar.', en: 'Topic marker は (if used) is placed accurately.' },
      ],
    },
  },
  {
    unitId: 'U02',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 02', en: 'Reflex Drill · Unit 02' },
      subtitle: {
        id: 'Latih 6 kalimat cepat menunjuk benda, menanyakan kepemilikan, dan menanyakan tempat.',
        en: 'Practice 6 quick lines pointing to objects, asking ownership, and asking where things are.',
      },
      cards: [
        {
          id: 'N5-U02-S1', objectiveId: 'G007', pattern: 'これ・それ・あれ',
          context: { id: 'Sopan · menunjuk benda di tanganmu', en: 'Polite · pointing to something you hold' },
          prompt: { id: 'Ini adalah kamus bahasa Jepang.', en: 'This is a Japanese dictionary.' },
          wordHints: ['日本語[にほんご]', '辞書[じしょ]'],
          answerJa: '==これ==は日本語[にほんご]の辞書[じしょ]です。',
        },
        {
          id: 'N5-U02-S2', objectiveId: 'G008', pattern: 'この・その・あの＋N',
          context: { id: 'Sopan · menanyakan pemilik tas di dekatmu', en: 'Polite · asking about a bag near you' },
          prompt: { id: 'Tas ini adalah milik saya.', en: 'This bag is mine.' },
          wordHints: ['かばん', '私[わたし]'],
          answerJa: '==このかばん==は私[わたし]のです。',
        },
        {
          id: 'N5-U02-S3', objectiveId: 'G009', pattern: 'どれ',
          context: { id: 'Sopan · memilih di antara beberapa payung', en: 'Polite · asking among several umbrellas' },
          prompt: { id: 'Payung Ken yang mana?', en: 'Which one is Ken’s umbrella?' },
          wordHints: ['傘[かさ]'],
          answerJa: 'ケンさんの傘[かさ]は==どれ==ですか。',
        },
        {
          id: 'N5-U02-S4', objectiveId: 'G010', pattern: 'どの＋N',
          context: { id: 'Sopan · menanyakan buku catatan milik teman', en: 'Polite · asking which notebook belongs to a friend' },
          prompt: { id: 'Buku catatan yang mana milik Ani?', en: 'Which notebook is Ani’s?' },
          wordHints: ['ノート'],
          answerJa: '==どのノート==がアニさんのですか。',
        },
        {
          id: 'N5-U02-S5', objectiveId: 'G011', pattern: '〜ですか、〜ですか',
          context: { id: 'Sopan · menanyakan dua pilihan minuman', en: 'Polite · asking between two drinks' },
          prompt: { id: 'Itu kopi atau teh hitam?', en: 'Is that coffee or black tea?' },
          wordHints: ['コーヒー', '紅茶[こうちゃ]'],
          answerJa: 'それは==コーヒーですか、紅茶[こうちゃ]ですか==。',
        },
        {
          id: 'N5-U02-S6', objectiveId: 'G012', pattern: 'ここ・そこ・あそこ・どこ',
          context: { id: 'Sopan · bertanya lokasi perpustakaan', en: 'Polite · asking where the library is' },
          prompt: { id: 'Permisi, perpustakaan ada di mana?', en: 'Excuse me, where is the library?' },
          wordHints: ['図書館[としょかん]'],
          answerJa: 'すみません、図書館[としょかん]は==どこ==ですか。',
        },
      ],
    },
    scenario: {
      title: { id: 'Menanyakan Barang Tertinggal di Kelas', en: 'Checking a Left-Behind Item in Class' },
      format: 'chat',
      partner: { id: 'Ani (teman sekelas)', en: 'Ani (classmate)' },
      register: { id: 'Sopan (です)', en: 'Polite (です)' },
      incoming: {
        speaker: 'Ani',
        ja: 'すみません、教室[きょうしつ]に黒[くろ]いノートがありました。これはリナさんのノートですか。',
        translation: {
          id: 'Permisi, ada buku catatan hitam di kelas. Apakah ini buku catatan milik Rina?',
          en: 'Excuse me, there was a black notebook in the classroom. Is this your notebook, Rina?',
        },
      },
      missions: [
        { id: 'Konfirmasi apakah buku catatan itu milikmu atau bukan (pakai それ / そのノート).', en: 'Confirm whether that notebook is yours or not (using それ / そのノート).' },
        { id: 'Tanyakan di mana lokasi ruang/tempat mengambilnya (pakai どこ).', en: 'Ask where the room or pickup spot is (using どこ).' },
      ],
      starterFrame: 'はい、そのノートは＿＿のです。いま、＿＿はどこですか。',
      modelReply: {
        ja: 'はい、==そのノート==は私[わたし]のです。ありがとう。今[いま]、アニさんは==どこ==ですか。',
        translation: {
          id: 'Ya, buku catatan itu milik saya. Terima kasih. Sekarang Ani ada di mana?',
          en: 'Yes, that notebook is mine. Thank you. Where are you right now, Ani?',
        },
        patternsUsed: ['G008 · その＋N', 'G012 · どこ'],
      },
      rubric: [
        { id: 'Memakai それ/その dengan tepat untuk barang yang dipegang lawan bicara.', en: 'Uses それ/その accurately for the item the other person holds.' },
        { id: 'Kepemilikan ditulis wajar (私のです / 私のノートです).', en: 'Ownership is phrased naturally (私のです / 私のノートです).' },
        { id: 'Pertanyaan lokasi memakai どこですか.', en: 'Location question uses どこですか.' },
      ],
    },
  },
  {
    unitId: 'U03',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 03', en: 'Reflex Drill · Unit 03' },
      subtitle: {
        id: 'Latih 6 kalimat cepat menyebutkan jam, jam buka-tutup, dan perkiraan waktu.',
        en: 'Practice 6 quick sentences stating clock times, opening hours, and approximate durations.',
      },
      cards: [
        {
          id: 'N5-U03-S1', objectiveId: 'G013', pattern: '〜時・〜分',
          context: { id: 'Sopan · memberi tahu jam sekarang', en: 'Polite · telling the current time' },
          prompt: { id: 'Sekarang pukul 9.30 pagi.', en: 'It is 9:30 a.m. now.' },
          wordHints: ['今[いま]', '午前[ごぜん]'],
          answerJa: '今[いま]は午前[ごぜん]==九時[くじ]三十分[さんじゅっぷん]==です。',
          alternatives: ['今[いま]は午前[ごぜん]九時[くじ]半[はん]です。'],
        },
        {
          id: 'N5-U03-S2', objectiveId: 'G014', pattern: '〜に（時点）',
          context: { id: 'Sopan · jam bangun harian', en: 'Polite · daily wake-up time' },
          prompt: { id: 'Saya bangun pukul enam setiap pagi.', en: 'I wake up at six every morning.' },
          wordHints: ['毎朝[まいあさ]', '起[お]きます'],
          answerJa: '毎朝[まいあさ]==六時[ろくじ]に==起[お]きます。',
        },
        {
          id: 'N5-U03-S3', objectiveId: 'G015', pattern: '〜から',
          context: { id: 'Sopan · jam mulai toko', en: 'Polite · shop opening time' },
          prompt: { id: 'Toko ini buka mulai pukul sepuluh.', en: 'This shop opens from ten o’clock.' },
          wordHints: ['この店[みせ]', '十時[じゅうじ]'],
          answerJa: 'この店[みせ]は==十時[じゅうじ]から==です。',
        },
        {
          id: 'N5-U03-S4', objectiveId: 'G016', pattern: '〜まで',
          context: { id: 'Sopan · jam tutup perpustakaan', en: 'Polite · library closing time' },
          prompt: { id: 'Perpustakaan buka sampai pukul delapan.', en: 'The library is open until eight o’clock.' },
          wordHints: ['図書館[としょかん]', '八時[はちじ]'],
          answerJa: '図書館[としょかん]は==八時[はちじ]まで==です。',
        },
        {
          id: 'N5-U03-S5', objectiveId: 'G017', pattern: '〜から〜まで',
          context: { id: 'Sopan · jam layanan bank', en: 'Polite · bank business hours' },
          prompt: { id: 'Bank buka dari pukul sembilan sampai pukul tiga.', en: 'The bank is open from nine to three.' },
          wordHints: ['銀行[ぎんこう]'],
          answerJa: '銀行[ぎんこう]は==九時[くじ]から三時[さんじ]まで==です。',
        },
        {
          id: 'N5-U03-S6', objectiveId: 'G018', pattern: '〜ぐらい・〜ごろ',
          context: { id: 'Sopan · durasi belajar malam', en: 'Polite · evening study duration' },
          prompt: { id: 'Saya belajar sekitar dua jam setiap malam.', en: 'I study for about two hours every night.' },
          wordHints: ['毎晩[まいばん]', '勉強[べんきょう]します'],
          answerJa: '毎晩[まいばん]==二時間[にじかん]ぐらい==勉強[べんきょう]します。',
        },
      ],
    },
    scenario: {
      title: { id: 'Memo Jam Buka & Jadwal Belajar', en: 'Quick Memo of Opening Hours & Study Schedule' },
      format: 'memo',
      partner: { id: 'Yuki (teman sekamar yang baru datang)', en: 'Yuki (new roommate)' },
      register: { id: 'Sopan (です/ます)', en: 'Polite (です/ます)' },
      incoming: {
        speaker: 'Yuki',
        ja: 'すみません、大学[だいがく]の図書館[としょかん]は何時[なんじ]から何時[なんじ]までですか。いつも何時[なんじ]ごろ行[い]きますか。',
        translation: {
          id: 'Permisi, perpustakaan kampus buka dari pukul berapa sampai pukul berapa? Biasanya kamu pergi sekitar pukul berapa?',
          en: 'Excuse me, what are the university library’s hours? Around what time do you usually go?',
        },
      },
      missions: [
        { id: 'Tulis jam buka-tutup perpustakaan (pakai 〜から〜まで).', en: 'Write the library’s opening and closing hours (using 〜から〜まで).' },
        { id: 'Beri tahu jam berapa kamu biasanya pergi atau berapa lama belajar (pakai 〜ごろ / 〜ぐらい).', en: 'Say around what time you go or about how long you study (using 〜ごろ / 〜ぐらい).' },
      ],
      starterFrame: '図書館[としょかん]は＿＿から＿＿までです。わたしは＿＿ごろ行[い]きます。',
      modelReply: {
        ja: '大学[だいがく]の図書館[としょかん]は==九時[くじ]から八時[はちじ]まで==です。わたしはいつも四時[よじ]==ごろ==行[い]って、二時間[にじかん]==ぐらい==勉強[べんきょう]します。',
        translation: {
          id: 'Perpustakaan kampus buka dari pukul sembilan sampai pukul delapan. Saya biasanya pergi sekitar pukul empat dan belajar sekitar dua jam.',
          en: 'The university library is open from nine to eight. I usually go around four and study for about two hours.',
        },
        patternsUsed: ['G017 · 〜から〜まで', 'G018 · 〜ごろ / 〜ぐらい'],
      },
      rubric: [
        { id: 'Rentang jam memakai 〜から〜まで dengan benar.', en: 'Time range uses 〜から〜まで accurately.' },
        { id: 'Membedakan ごろ (titik jam) dan ぐらい (lama durasi).', en: 'Distinguishes ごろ (clock point) from ぐらい (duration).' },
      ],
    },
  },
  {
    unitId: 'U04',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 04', en: 'Reflex Drill · Unit 04' },
      subtitle: {
        id: 'Latih 7 kalimat cepat tentang rutinitas harian, objek, tempat kegiatan, dan frekuensi.',
        en: 'Practice 7 quick sentences about daily routines, objects, activity places, and frequency.',
      },
      cards: [
        {
          id: 'N5-U04-S1', objectiveId: 'G019', pattern: 'V ます',
          context: { id: 'Sopan · kebiasaan pagi', en: 'Polite · morning routine' },
          prompt: { id: 'Saya minum kopi setiap pagi.', en: 'I drink coffee every morning.' },
          wordHints: ['毎朝[まいあさ]', 'コーヒー'],
          answerJa: '毎朝[まいあさ]コーヒーを==飲[の]みます==。',
        },
        {
          id: 'N5-U04-S2', objectiveId: 'G020', pattern: 'V ません',
          context: { id: 'Sopan · hal yang tidak dilakukan malam', en: 'Polite · evening habit' },
          prompt: { id: 'Saya tidak menonton TV pada malam hari.', en: 'I do not watch TV at night.' },
          wordHints: ['夜[よる]', 'テレビ'],
          answerJa: '夜[よる]はテレビを==見[み]ません==。',
        },
        {
          id: 'N5-U04-S3', objectiveId: 'G021', pattern: 'N + を + V',
          context: { id: 'Sopan · kebiasaan santai', en: 'Polite · relaxing habit' },
          prompt: { id: 'Saya selalu mendengarkan musik.', en: 'I always listen to music.' },
          wordHints: ['いつも', '音楽[おんがく]'],
          answerJa: 'いつも==音楽[おんがく]を==聞[き]きます。',
        },
        {
          id: 'N5-U04-S4', objectiveId: 'G022', pattern: 'N + で + V',
          context: { id: 'Sopan · lokasi aktivitas', en: 'Polite · place of activity' },
          prompt: { id: 'Saya belajar bahasa Jepang di perpustakaan.', en: 'I study Japanese at the library.' },
          wordHints: ['図書館[としょかん]', '日本語[にほんご]'],
          answerJa: '==図書館[としょかん]で==日本語[にほんご]を勉強[べんきょう]します。',
        },
        {
          id: 'N5-U04-S5', objectiveId: 'G023', pattern: 'N + に（間接目的語）',
          context: { id: 'Sopan · penerima pesan', en: 'Polite · recipient of a message' },
          prompt: { id: 'Saya mengirim email kepada guru.', en: 'I send an email to the teacher.' },
          wordHints: ['先生[せんせい]', 'メール', '送[おく]ります'],
          answerJa: '==先生[せんせい]に==メールを送[おく]ります。',
        },
        {
          id: 'N5-U04-S6', objectiveId: 'G024', pattern: 'N + に（頻度）',
          context: { id: 'Sopan · frekuensi olahraga', en: 'Polite · exercise frequency' },
          prompt: { id: 'Saya berolahraga tiga kali dalam seminggu.', en: 'I exercise three times a week.' },
          wordHints: ['一週間[いっしゅうかん]', '三回[さんかい]', '運動[うんどう]します'],
          answerJa: '==一週間[いっしゅうかん]に==三回[さんかい]運動[うんどう]します。',
        },
        {
          id: 'N5-U04-S7', objectiveId: 'G025', pattern: '〜いつ・何時',
          context: { id: 'Sopan · menanyakan jadwal rapat', en: 'Polite · asking meeting time' },
          prompt: { id: 'Rapat mulai pukul berapa?', en: 'What time does the meeting start?' },
          wordHints: ['会議[かいぎ]', '始[はじ]まります'],
          answerJa: '会議[かいぎ]は==何時[なんじ]に==始[はじ]まりますか。',
        },
      ],
    },
    scenario: {
      title: { id: 'Berbagi Rutinitas Harian ke Teman', en: 'Sharing Your Daily Routine with a Friend' },
      format: 'chat',
      partner: { id: 'Sora (teman baru dari Jepang)', en: 'Sora (new Japanese friend)' },
      register: { id: 'Sopan (ます/ません)', en: 'Polite (ます/ません)' },
      incoming: {
        speaker: 'Sora',
        ja: '毎日[まいにち]どこで日本語[にほんご]を勉強[べんきょう]しますか。休[やす]みの日[ひ]はどんなことをしますか。',
        translation: {
          id: 'Setiap hari kamu belajar bahasa Jepang di mana? Saat hari libur biasanya melakukan apa?',
          en: 'Where do you study Japanese every day? What do you do on days off?',
        },
      },
      missions: [
        { id: 'Sebut di mana kamu biasa belajar bahasa Jepang (pakai で).', en: 'Say where you usually study Japanese (using で).' },
        { id: 'Sebut 1 kegiatan rutin dan seberapa sering kamu melakukannya (pakai 〜に〜回 atau ません).', en: 'Mention 1 routine activity and its frequency (using 〜に〜回 or ません).' },
      ],
      starterFrame: '毎日[まいにち]＿＿で日本語[にほんご]を勉強[べんきょう]します。一週間[いっしゅうかん]に＿＿回[かい]＿＿ます。',
      modelReply: {
        ja: '毎日[まいにち]部屋[へや]==で==日本語[にほんご]を勉強[べんきょう]します。一週間[いっしゅうかん]==に==二回[にかい]図書館[としょかん]で本[ほん]==を==読[よ]みます。夜[よる]はあまりテレビを見[み]==ません==。',
        translation: {
          id: 'Setiap hari saya belajar bahasa Jepang di kamar. Dua kali seminggu saya membaca buku di perpustakaan. Malam hari saya jarang menonton TV.',
          en: 'Every day I study Japanese in my room. Twice a week I read books at the library. At night I don’t watch TV much.',
        },
        patternsUsed: ['G022 · NでV', 'G024 · Nに頻度', 'G020 · Vません'],
      },
      rubric: [
        { id: 'Tempat beraktivitas ditandai dengan partikel で (bukan に).', en: 'Place of action uses で (not に).' },
        { id: 'Objek langsung kata kerja ditandai dengan を.', en: 'Direct object uses を.' },
      ],
    },
  },
  {
    unitId: 'U05',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 05', en: 'Reflex Drill · Unit 05' },
      subtitle: {
        id: 'Latih 7 kalimat cepat tentang tujuan pergi, alat transportasi, teman jalan, dan rute.',
        en: 'Practice 7 quick sentences about destinations, transportation, companions, and routes.',
      },
      cards: [
        {
          id: 'N5-U05-S1', objectiveId: 'G026', pattern: 'N + へ + 行く・来る・帰る',
          context: { id: 'Sopan · rencana besok', en: 'Polite · tomorrow’s plan' },
          prompt: { id: 'Besok saya pergi ke pantai.', en: 'Tomorrow I am going to the beach.' },
          wordHints: ['あした', '海[うみ]'],
          answerJa: 'あした==海[うみ]へ==行[い]きます。',
        },
        {
          id: 'N5-U05-S2', objectiveId: 'G027', pattern: 'N + に + 行く・来る',
          context: { id: 'Sopan · jadwal datang', en: 'Polite · arrival plan' },
          prompt: { id: 'Minggu depan ibu saya datang ke Jepang.', en: 'Next week my mother is coming to Japan.' },
          wordHints: ['来週[らいしゅう]', '母[はは]', '日本[にほん]'],
          answerJa: '来週[らいしゅう]、母[はは]が==日本[にほん]に==来[き]ます。',
        },
        {
          id: 'N5-U05-S3', objectiveId: 'G028', pattern: '乗り物で',
          context: { id: 'Sopan · alat transportasi harian', en: 'Polite · daily commute' },
          prompt: { id: 'Saya pergi ke kantor naik kereta.', en: 'I go to the office by train.' },
          wordHints: ['電車[でんしゃ]', '会社[かいしゃ]'],
          answerJa: '==電車[でんしゃ]で==会社[かいしゃ]へ行[い]きます。',
        },
        {
          id: 'N5-U05-S4', objectiveId: 'G029', pattern: 'N + と（一緒に）',
          context: { id: 'Sopan · pergi bersama teman', en: 'Polite · going with a friend' },
          prompt: { id: 'Hari Minggu saya pergi ke museum bersama teman.', en: 'On Sunday I go to the art museum with a friend.' },
          wordHints: ['日曜日[にちようび]', '友[とも]だち', '美術館[びじゅつかん]'],
          answerJa: '日曜日[にちようび]、==友[とも]だちと==美術館[びじゅつかん]へ行[い]きます。',
        },
        {
          id: 'N5-U05-S5', objectiveId: 'G030', pattern: '〜から（起点）',
          context: { id: 'Sopan · titik berangkat', en: 'Polite · starting point' },
          prompt: { id: 'Saya pergi dari rumah naik sepeda.', en: 'I go from home by bicycle.' },
          wordHints: ['うち', '自転車[じてんしゃ]'],
          answerJa: '==うちから==自転車[じてんしゃ]で行[い]きます。',
        },
        {
          id: 'N5-U05-S6', objectiveId: 'G031', pattern: '〜まで（到達点）',
          context: { id: 'Sopan · rute sampai bandara', en: 'Polite · route to the airport' },
          prompt: { id: 'Saya pergi dari stasiun sampai bandara naik bus.', en: 'I go from the station to the airport by bus.' },
          wordHints: ['駅[えき]', '空港[くうこう]', 'バス'],
          answerJa: '駅[えき]から==空港[くうこう]まで==バスで行[い]きます。',
        },
        {
          id: 'N5-U05-S7', objectiveId: 'G032', pattern: '〜どうやって',
          context: { id: 'Sopan · menanyakan cara ke suatu tempat', en: 'Polite · asking how to get somewhere' },
          prompt: { id: 'Permisi, bagaimana cara pergi ke museum seni?', en: 'Excuse me, how do I get to the art museum?' },
          wordHints: ['美術館[びじゅつかん]'],
          answerJa: 'すみません、美術館[びじゅつかん]まで==どうやって==行[い]きますか。',
        },
      ],
    },
    scenario: {
      title: { id: 'Menjelaskan Cara ke Tempat Janjian', en: 'Explaining How to Get to the Meeting Spot' },
      format: 'chat',
      partner: { id: 'Haru (teman yang baru pertama kali ke kampusmu)', en: 'Haru (friend visiting your campus for the first time)' },
      register: { id: 'Sopan (ます)', en: 'Polite (ます)' },
      incoming: {
        speaker: 'Haru',
        ja: 'あした、駅[えき]からさくら大学[だいがく]までどうやって行[い]きますか。だれと行[い]きますか。',
        translation: {
          id: 'Besok bagaimana cara pergi dari stasiun ke Universitas Sakura? Kamu pergi bersama siapa?',
          en: 'Tomorrow, how do I get from the station to Sakura University? Who are you going with?',
        },
      },
      missions: [
        { id: 'Jelaskan rute dari stasiun ke kampus dan alat transportasinya (から・まで・で).', en: 'Explain the route and transport from the station to campus (から・まで・で).' },
        { id: 'Beri tahu bersama siapa kamu pergi (pakai と).', en: 'Say who you are going with (using と).' },
      ],
      starterFrame: '駅[えき]から大学[だいがく]まで＿＿で行[い]きます。わたしは＿＿と行[い]きます。',
      modelReply: {
        ja: '駅[えき]==から==さくら大学[だいがく]==まで==バス==で==行[い]きます。あした、わたしはケンさん==と==大学[だいがく]==へ==行[い]きますよ。',
        translation: {
          id: 'Dari stasiun sampai Universitas Sakura naik bus. Besok saya pergi ke kampus bersama Ken loh.',
          en: 'You go from the station to Sakura University by bus. Tomorrow I’m going to campus with Ken.',
        },
        patternsUsed: ['G028 · 乗り物で', 'G029 · Nと', 'G030–G031 · から〜まで'],
      },
      rubric: [
        { id: 'Alat transportasi memakai で (mis. バスで / 電車で).', en: 'Transport uses で (e.g., バスで / 電車で).' },
        { id: 'Teman perjalanan ditandai dengan と.', en: 'Companion uses と.' },
      ],
    },
  },
]);
