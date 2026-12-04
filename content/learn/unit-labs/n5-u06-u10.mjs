import { buildUnitLabs } from './shared.mjs';

export const N5_U06_U10_LABS = buildUnitLabs([
  {
    unitId: 'U06',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 06', en: 'Reflex Drill · Unit 06' },
      subtitle: {
        id: 'Latih 7 kalimat cepat tentang keberadaan orang/benda, kepemilikan, dan jumlah orang.',
        en: 'Practice 7 quick sentences about existence of people/things, listing examples, and counting people.',
      },
      cards: [
        {
          id: 'N5-U06-S1', objectiveId: 'G033', pattern: '〜が（主語）',
          context: { id: 'Sopan · menyebut siapa yang memasak hari ini', en: 'Polite · identifying who is cooking today' },
          prompt: { id: 'Hari ini ibu yang memasak.', en: 'Today my mother is making the meal.' },
          wordHints: ['今日[きょう]', '母[はは]', '料理[りょうり]'],
          answerJa: '今日[きょう]は==母[はは]が==料理[りょうり]を作[つく]ります。',
        },
        {
          id: 'N5-U06-S2', objectiveId: 'G034', pattern: 'N + がいます',
          context: { id: 'Sopan · cerita tentang teman', en: 'Polite · talking about friends' },
          prompt: { id: 'Saya punya teman orang Jepang.', en: 'I have a Japanese friend.' },
          wordHints: ['日本[にほん]', '友[とも]だち'],
          answerJa: 'わたしは日本[にほん]の友[とも]だち==がいます==。',
        },
        {
          id: 'N5-U06-S3', objectiveId: 'G035', pattern: 'N + があります',
          context: { id: 'Sopan · kepemilikan benda', en: 'Polite · owning an object' },
          prompt: { id: 'Saya punya kamus bahasa Inggris.', en: 'I have an English dictionary.' },
          wordHints: ['英語[えいご]', '辞書[じしょ]'],
          answerJa: 'わたしは英語[えいご]の辞書[じしょ]==があります==。',
        },
        {
          id: 'N5-U06-S4', objectiveId: 'G036', pattern: 'N + に + N + がいます',
          context: { id: 'Sopan · hewan di halaman', en: 'Polite · pet in the yard' },
          prompt: { id: 'Ada anjing di halaman.', en: 'There is a dog in the yard.' },
          wordHints: ['庭[にわ]', '犬[いぬ]'],
          answerJa: '==庭[にわ]に犬[いぬ]がいます==。',
        },
        {
          id: 'N5-U06-S5', objectiveId: 'G037', pattern: 'N + に + N + があります',
          context: { id: 'Sopan · benda di atas meja', en: 'Polite · object on a desk' },
          prompt: { id: 'Ada buku di atas meja.', en: 'There is a book on the desk.' },
          wordHints: ['机[つくえ]の上[うえ]', '本[ほん]'],
          answerJa: '==机[つくえ]の上[うえ]に本[ほん]があります==。',
        },
        {
          id: 'N5-U06-S6', objectiveId: 'G038', pattern: 'N + や + N（など）',
          context: { id: 'Sopan · menyebut sebagian isi kamar', en: 'Polite · listing sample items in a room' },
          prompt: { id: 'Di kamar ada tempat tidur, meja, dan lain-lain.', en: 'In the room there are a bed, a desk, and so on.' },
          wordHints: ['部屋[へや]', 'ベッド', '机[つくえ]'],
          answerJa: '部屋[へや]に==ベッドや机[つくえ]など==があります。',
        },
        {
          id: 'N5-U06-S7', objectiveId: 'G039', pattern: '〜何人・〜人',
          context: { id: 'Sopan · menyebut jumlah siswa di kelas', en: 'Polite · counting students in class' },
          prompt: { id: 'Di kelas ada tiga orang siswa.', en: 'There are three students in the classroom.' },
          wordHints: ['教室[きょうしつ]', '学生[がくせい]', '三人[さんにん]'],
          answerJa: '教室[きょうしつ]に学生[がくせい]が==三人[さんにん]==います。',
        },
      ],
    },
    scenario: {
      title: { id: 'Bercerita Tentang Keluarga & Kamar Barumu', en: 'Telling a Friend About Your Family & Room' },
      format: 'chat',
      partner: { id: 'Yui (teman klub bahasa)', en: 'Yui (language club friend)' },
      register: { id: 'Sopan (ます/です)', en: 'Polite (ます/です)' },
      incoming: {
        speaker: 'Yui',
        ja: 'リナさんの家族[かぞく]は何人[なんにん]ですか。新[あたら]しい部屋[へや]には何[なに]がありますか。',
        translation: {
          id: 'Keluarga Rina ada berapa orang? Di kamar barumu ada apa saja?',
          en: 'How many people are in your family, Rina? What is in your new room?',
        },
      },
      missions: [
        { id: 'Sebut jumlah anggota keluarga atau saudara yang kamu punya (pakai 〜人 / がいます).', en: 'State how many people are in your family or siblings you have (using 〜人 / がいます).' },
        { id: 'Sebut 2 contoh barang yang ada di kamarmu (pakai 〜や〜など + があります).', en: 'List 2 sample items in your room (using 〜や〜など + があります).' },
      ],
      starterFrame: 'わたしは＿＿がいます。部屋[へや]に＿＿や＿＿などがあります。',
      modelReply: {
        ja: '家族[かぞく]は四人[よにん]です。妹[いもうと]==が一人[ひとり]います==。新[あたら]しい部屋[へや]にベッド==や==机[つくえ]==などがあります==。',
        translation: {
          id: 'Keluarga saya berempat. Saya punya satu adik perempuan. Di kamar baru ada tempat tidur, meja, dan lain-lain.',
          en: 'There are four people in my family. I have one younger sister. In my new room there are a bed, a desk, and so on.',
        },
        patternsUsed: ['G034 · Nがいます', 'G038 · NやNなど', 'G039 · 〜人'],
      },
      rubric: [
        { id: 'Memakai います untuk orang/hewan dan あります untuk benda mati.', en: 'Uses います for people/animals and あります for objects.' },
        { id: 'Lokasi keberadaan ditandai dengan に.', en: 'Location of existence uses に.' },
      ],
    },
  },
  {
    unitId: 'U07',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 07', en: 'Reflex Drill · Unit 07' },
      subtitle: {
        id: 'Latih 7 kalimat cepat mendeskripsikan benda/tempat dan menyatakan suka atau tidak suka.',
        en: 'Practice 7 quick sentences describing things/places and expressing likes and dislikes.',
      },
      cards: [
        {
          id: 'N5-U07-S1', objectiveId: 'G040', pattern: 'い形容詞＋です',
          context: { id: 'Sopan · memuji buku', en: 'Polite · praising a book' },
          prompt: { id: 'Buku ini sangat menarik.', en: 'This book is very interesting.' },
          wordHints: ['この本[ほん]', 'とても', '面白[おもしろ]い'],
          answerJa: 'この本[ほん]はとても==面白[おもしろ]いです==。',
        },
        {
          id: 'N5-U07-S2', objectiveId: 'G041', pattern: 'い形容詞くないです',
          context: { id: 'Sopan · mengomentari cuaca hari ini', en: 'Polite · commenting on today’s weather' },
          prompt: { id: 'Hari ini tidak terlalu dingin.', en: 'Today is not very cold.' },
          wordHints: ['今日[きょう]', 'あまり', '寒[さむ]い'],
          answerJa: '今日[きょう]はあまり==寒[さむ]くないです==。',
        },
        {
          id: 'N5-U07-S3', objectiveId: 'G042', pattern: 'な形容詞＋です',
          context: { id: 'Sopan · menggambarkan lingkungan rumah', en: 'Polite · describing a neighborhood' },
          prompt: { id: 'Kota ini sangat tenang.', en: 'This town is very quiet.' },
          wordHints: ['この町[まち]', '静[しず]か'],
          answerJa: 'この町[まち]はとても==静[しず]かです==。',
        },
        {
          id: 'N5-U07-S4', objectiveId: 'G043', pattern: 'な形容詞じゃありません',
          context: { id: 'Sopan · menilai akses tempat', en: 'Polite · evaluating convenience' },
          prompt: { id: 'Tempat ini tidak terlalu praktis.', en: 'This place is not very convenient.' },
          wordHints: ['ここ', '便利[べんり]'],
          answerJa: 'ここはあまり==便利[べんり]じゃありません==。',
          alternatives: ['ここはあまり便利[べんり]ではありません。'],
        },
        {
          id: 'N5-U07-S5', objectiveId: 'G044', pattern: 'N + が + 好きです',
          context: { id: 'Sopan · menyebut hobi', en: 'Polite · sharing a preference' },
          prompt: { id: 'Saya suka musik Jepang.', en: 'I like Japanese music.' },
          wordHints: ['音楽[おんがく]', '好[す]き'],
          answerJa: 'わたしは日本[にほん]の音楽[おんがく]==が好[す]きです==。',
        },
        {
          id: 'N5-U07-S6', objectiveId: 'G045', pattern: 'N + が + 嫌いです',
          context: { id: 'Sopan · menyebut hal yang tidak disukai', en: 'Polite · stating a dislike' },
          prompt: { id: 'Saya tidak suka hujan.', en: 'I dislike rain.' },
          wordHints: ['雨[あめ]', '嫌[きら]い'],
          answerJa: 'わたしは雨[あめ]==が嫌[きら]いです==。',
        },
        {
          id: 'N5-U07-S7', objectiveId: 'G046', pattern: '〜どんな + N',
          context: { id: 'Sopan · bertanya selera teman', en: 'Polite · asking a friend’s taste' },
          prompt: { id: 'Ken suka film yang seperti apa?', en: 'What kind of movies does Ken like?' },
          wordHints: ['映画[えいが]'],
          answerJa: 'ケンさんは==どんな映画[えいが]==が好[す]きですか。',
        },
      ],
    },
    scenario: {
      title: { id: 'Berbagi Kesan Kota & Selera Musik ke Teman Baru', en: 'Sharing Impressions of Your Town & Taste in Music' },
      format: 'chat',
      partner: { id: 'Mika (teman baru di kampus)', en: 'Mika (new friend on campus)' },
      register: { id: 'Sopan (です)', en: 'Polite (です)' },
      incoming: {
        speaker: 'Mika',
        ja: 'リナさんの町[まち]はどんな町[まち]ですか。あと、どんな音楽[おんがく]や映画[えいが]が好[す]きですか。',
        translation: {
          id: 'Kota tempat tinggal Rina seperti apa? Lalu, kamu suka musik atau film yang seperti apa?',
          en: 'What kind of town do you live in, Rina? Also, what kind of music or movies do you like?',
        },
      },
      missions: [
        { id: 'Gambarkan kotamu dengan 1 kata sifat い atau な (boleh juga bentuk negatif).', en: 'Describe your town with 1 い- or な-adjective (positive or negative).' },
        { id: 'Sebut 1 jenis musik/film yang kamu suka (pakai が好きです).', en: 'Mention 1 type of music/movie you like (using が好きです).' },
      ],
      starterFrame: 'わたしの町[まち]はとても＿＿です。わたしは＿＿が好[す]きです。',
      modelReply: {
        ja: 'わたしの町[まち]はとても==静[しず]かです==。あまり大[おお]==きくないです==が、きれい==です==。わたしは日本[にほん]のアニメ==が好[す]きです==。',
        translation: {
          id: 'Kota saya sangat tenang. Tidak terlalu besar, tetapi indah. Saya suka anime Jepang.',
          en: 'My town is very quiet. It is not very big, but it is pretty. I like Japanese anime.',
        },
        patternsUsed: ['G041 · い-adjくないです', 'G042 · な-adjです', 'G044 · Nが好きです'],
      },
      rubric: [
        { id: 'Sifat い negatif berubah menjadi 〜くないです; sifat な tidak memakai な sebelum です.', en: 'Negative い-adjectives use 〜くないです; な-adjectives drop な before です.' },
        { id: 'Objek 好きです ditandai dengan partikel が (bukan を).', en: 'The target of 好きです uses が (not を).' },
      ],
    },
  },
  {
    unitId: 'U08',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 08', en: 'Reflex Drill · Unit 08' },
      subtitle: {
        id: 'Latih 7 kalimat cepat memesan makanan, mengajak teman, dan memberi komentar di restoran.',
        en: 'Practice 7 quick restaurant and invitation lines spontaneously.',
      },
      cards: [
        {
          id: 'N5-U08-S1', objectiveId: 'G047', pattern: '〜をください',
          context: { id: 'Sopan · memesan ke pelayan', en: 'Polite · ordering from staff' },
          prompt: { id: 'Permisi, tolong beri saya teh dingin.', en: 'Excuse me, cold tea please.' },
          wordHints: ['冷[つめ]たい', 'お茶[ちゃ]'],
          answerJa: 'すみません、冷[つめ]たいお茶[ちゃ]==をください==。',
        },
        {
          id: 'N5-U08-S2', objectiveId: 'G048', pattern: 'V ましょう',
          context: { id: 'Sopan akrab · mengajak makan siang', en: 'Friendly polite · suggesting lunch' },
          prompt: { id: 'Ayo makan siang di restoran itu.', en: 'Let’s eat lunch at that restaurant.' },
          wordHints: ['レストラン', '昼[ひる]ごはん'],
          answerJa: 'あのレストランで昼[ひる]ごはんを==食[た]べましょう==。',
        },
        {
          id: 'N5-U08-S3', objectiveId: 'G049', pattern: 'V ませんか',
          context: { id: 'Sopan lembut · mengajak minum kopi', en: 'Gentle polite · inviting for coffee' },
          prompt: { id: 'Maukah minum kopi bersama?', en: 'Would you like to have coffee together?' },
          wordHints: ['いっしょに', 'コーヒー'],
          answerJa: 'いっしょにコーヒーを==飲[の]みませんか==。',
        },
        {
          id: 'N5-U08-S4', objectiveId: 'G050', pattern: 'N + と + N',
          context: { id: 'Sopan · memesan dua menu sekaligus', en: 'Polite · ordering two items' },
          prompt: { id: 'Tolong nasi kari dan salad.', en: 'Curry and salad, please.' },
          wordHints: ['カレー', 'サラダ'],
          answerJa: '==カレーとサラダ==をください。',
        },
        {
          id: 'N5-U08-S5', objectiveId: 'G051', pattern: '〜か（選択）',
          context: { id: 'Sopan · menyebutkan dua pilihan', en: 'Polite · stating two alternatives' },
          prompt: { id: 'Pagi hari saya makan roti atau nasi.', en: 'In the morning I eat bread or rice.' },
          wordHints: ['朝[あさ]', 'パン', 'ごはん'],
          answerJa: '朝[あさ]は==パンかごはん==を食[た]べます。',
        },
        {
          id: 'N5-U08-S6', objectiveId: 'G052', pattern: '〜ね（同意）',
          context: { id: 'Sopan · berbagi kesan enak bersama teman', en: 'Polite · sharing agreement' },
          prompt: { id: 'Ramen di toko ini enak sekali ya.', en: 'The ramen at this shop is really delicious, isn’t it?' },
          wordHints: ['この店[みせ]', 'ラーメン', 'おいしい'],
          answerJa: 'この店[みせ]のラーメンはおいしいです==ね==。',
        },
        {
          id: 'N5-U08-S7', objectiveId: 'G053', pattern: '〜よ（新情報）',
          context: { id: 'Sopan · memberi tahu rekomendasi ke teman', en: 'Polite · sharing a recommendation' },
          prompt: { id: 'Kari di kafe itu enak loh.', en: 'The curry at that cafe is delicious, you know.' },
          wordHints: ['あのカフェ', 'カレー', 'おいしい'],
          answerJa: 'あのカフェのカレーはおいしいです==よ==。',
        },
      ],
    },
    scenario: {
      title: { id: 'Mengajak Teman Makan Siang di Istirahat', en: 'Inviting a Classmate for Lunch' },
      format: 'chat',
      partner: { id: 'Ken (teman sekelas)', en: 'Ken (classmate)' },
      register: { id: 'Sopan akrab (ます / ましょう / ませんか)', en: 'Friendly polite (ます / ましょう / ませんか)' },
      incoming: {
        speaker: 'Ken',
        ja: 'もう十二時[じゅうにじ]ですね。おなかがすきました。今日[きょう]の昼[ひる]ごはん、どうしますか。',
        translation: {
          id: 'Sudah pukul dua belas ya. Perutku lapar. Makan siang hari ini bagaimana?',
          en: 'It’s already twelve o’clock. I’m hungry. What should we do for lunch today?',
        },
      },
      missions: [
        { id: 'Ajak Ken makan siang bersama di restoran/kafe/kantin (pakai 〜ませんか atau 〜ましょう).', en: 'Invite Ken to eat lunch together at a restaurant/cafe/cafeteria (〜ませんか or 〜ましょう).' },
        { id: 'Rekomendasikan 1–2 makanan atau minuman enak di tempat itu (pakai と / よ / ね).', en: 'Recommend 1–2 tasty dishes or drinks there (using と / よ / ね).' },
      ],
      starterFrame: 'いっしょに＿＿で昼[ひる]ごはんを＿＿ませんか。あの店[みせ]は＿＿がおいしいですよ。',
      modelReply: {
        ja: 'いっしょに駅[えき]の前[まえ]のカフェで昼[ひる]ごはんを==食[た]べませんか==。あの店[みせ]はカレー==と==サラダがおいしいです==よ==。',
        translation: {
          id: 'Maukah makan siang bersama di kafe depan stasiun? Kari dan salad di toko itu enak loh.',
          en: 'Would you like to eat lunch together at the cafe in front of the station? Their curry and salad are delicious, you know.',
        },
        patternsUsed: ['G049 · Vませんか', 'G050 · NとN', 'G053 · 〜よ'],
      },
      rubric: [
        { id: 'Ada kalimat ajakan sopan (〜ませんか atau 〜ましょう).', en: 'Includes a polite invitation (〜ませんか or 〜ましょう).' },
        { id: 'Menyebut menu atau tempat dengan partikel yang tepat (で / と).', en: 'Mentions a place or dishes with accurate particles (で / と).' },
        { id: 'Ada nada ramah saat berbagi rekomendasi (〜よ atau 〜ね).', en: 'Uses a natural conversational ending (〜よ or 〜ね).' },
      ],
    },
  },
  {
    unitId: 'U09',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 09', en: 'Reflex Drill · Unit 09' },
      subtitle: {
        id: 'Latih 7 kalimat cepat menanyakan harga, memakai kata bantu bilangan, dan membandingkan.',
        en: 'Practice 7 quick sentences asking prices, using counters, and comparing two items.',
      },
      cards: [
        {
          id: 'N5-U09-S1', objectiveId: 'G054', pattern: '〜いくら',
          context: { id: 'Sopan · bertanya harga topi', en: 'Polite · asking the price of a hat' },
          prompt: { id: 'Permisi, topi ini harganya berapa?', en: 'Excuse me, how much is this hat?' },
          wordHints: ['この帽子[ぼうし]'],
          answerJa: 'すみません、この帽子[ぼうし]は==いくら==ですか。',
        },
        {
          id: 'N5-U09-S2', objectiveId: 'G055', pattern: 'これを一つください',
          context: { id: 'Sopan · membeli di toko roti', en: 'Polite · buying at a bakery' },
          prompt: { id: 'Tolong yang ini dua buah.', en: 'Two of these, please.' },
          wordHints: ['これ', '二[ふた]つ'],
          answerJa: '==これを二[ふた]つください==。',
        },
        {
          id: 'N5-U09-S3', objectiveId: 'G056', pattern: '〜枚',
          context: { id: 'Sopan · membeli prangko', en: 'Polite · buying stamps' },
          prompt: { id: 'Tolong tiga lembar prangko.', en: 'Three stamps, please.' },
          wordHints: ['切手[きって]', '三枚[さんまい]'],
          answerJa: '切手[きって]を==三枚[さんまい]==ください。',
        },
        {
          id: 'N5-U09-S4', objectiveId: 'G057', pattern: '〜本（助数詞）',
          context: { id: 'Sopan · membeli payung', en: 'Polite · buying an umbrella' },
          prompt: { id: 'Tolong satu buah payung.', en: 'One umbrella, please.' },
          wordHints: ['傘[かさ]', '一本[いっぽん]'],
          answerJa: '傘[かさ]を==一本[いっぽん]==ください。',
        },
        {
          id: 'N5-U09-S5', objectiveId: 'G058', pattern: '〜個',
          context: { id: 'Sopan · membeli buah di supermarket', en: 'Polite · buying fruit at a supermarket' },
          prompt: { id: 'Saya membeli dua buah apel.', en: 'I buy two apples.' },
          wordHints: ['りんご', '二個[にこ]', '買[か]います'],
          answerJa: 'りんごを==二個[にこ]==買[か]います。',
        },
        {
          id: 'N5-U09-S6', objectiveId: 'G059', pattern: '〜のほうが〜',
          context: { id: 'Sopan · memilih di antara dua pilihan', en: 'Polite · stating preference between two' },
          prompt: { id: 'Saya lebih suka teh.', en: 'I prefer tea.' },
          wordHints: ['お茶[ちゃ]', '好[す]き'],
          answerJa: 'わたしはお茶[ちゃ]==のほうが==好[す]きです。',
        },
        {
          id: 'N5-U09-S7', objectiveId: 'G060', pattern: '〜より',
          context: { id: 'Sopan · membandingkan harga dua jam', en: 'Polite · comparing two watches' },
          prompt: { id: 'Jam ini lebih mahal daripada jam itu.', en: 'This watch is more expensive than that watch.' },
          wordHints: ['時計[とけい]', '高[たか]い'],
          answerJa: 'この時計[とけい]はあの時計[とけい]==より==高[たか]いです。',
        },
      ],
    },
    scenario: {
      title: { id: 'Titip Belanja & Memilih Barang ke Teman', en: 'Asking a Friend to Pick Up Items & Comparing Options' },
      format: 'chat',
      partner: { id: 'Rina (teman sekamar yang sedang di supermarket)', en: 'Rina (roommate at the supermarket)' },
      register: { id: 'Sopan akrab (ます/ください)', en: 'Friendly polite (ます/ください)' },
      incoming: {
        speaker: 'Rina',
        ja: '今[いま]スーパーにいます。何[なに]か買[か]いましょうか。りんごは赤[あか]いのと青[あお]いのがありますよ。',
        translation: {
          id: 'Aku sedang di supermarket sekarang. Mau dibelikan sesuatu? Apelnya ada yang merah dan yang hijau loh.',
          en: 'I’m at the supermarket right now. Shall I buy anything? They have red and green apples.',
        },
      },
      missions: [
        { id: 'Sebut mana yang lebih kamu suka/murah di antara dua pilihan (pakai 〜のほうが atau 〜より).', en: 'Say which option you prefer or compare them (using 〜のほうが or 〜より).' },
        { id: 'Minta tolong dibelikan dengan kata bantu bilangan yang tepat (個 / 本 / 枚 / 一つ).', en: 'Specify the quantity with the right counter (個 / 本 / 枚 / 一つ).' },
      ],
      starterFrame: '赤[あか]いりんごのほうが好[す]きです。りんごを＿＿個[こ]お願[ねが]いします。',
      modelReply: {
        ja: 'ありがとう！青[あお]いの==より==赤[あか]いりんご==のほうが==好[す]きです。りんごを==二個[にこ]==と、お水[みず]を==一本[いっぽん]==お願[ねが]いします。',
        translation: {
          id: 'Terima kasih! Saya lebih suka apel merah daripada yang hijau. Tolong dua buah apel dan satu botol air ya.',
          en: 'Thanks! I like red apples better than green ones. Two apples and one bottle of water, please.',
        },
        patternsUsed: ['G059 · 〜のほうが', 'G060 · 〜より', 'G057–G058 · 〜本 / 〜個'],
      },
      rubric: [
        { id: 'Kata bantu bilangan diletakkan setelah partikel を (りんごを二個).', en: 'Counter is placed after を (りんごを二個).' },
        { id: 'Perbandingan memakai 〜のほうが atau 〜より dengan tepat.', en: 'Comparison uses 〜のほうが or 〜より accurately.' },
      ],
    },
  },
  {
    unitId: 'U10',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 10', en: 'Reflex Drill · Unit 10' },
      subtitle: {
        id: 'Latih 7 kalimat cepat menceritakan kejadian lampau untuk kata kerja, nomina, dan kata sifat.',
        en: 'Practice 7 quick sentences describing past events across verbs, nouns, and adjectives.',
      },
      cards: [
        {
          id: 'N5-U10-S1', objectiveId: 'G061', pattern: 'Vました',
          context: { id: 'Sopan · cerita kemarin', en: 'Polite · talking about yesterday' },
          prompt: { id: 'Kemarin saya menonton film bersama teman.', en: 'Yesterday I watched a movie with a friend.' },
          wordHints: ['昨日[きのう]', '映画[えいが]'],
          answerJa: '昨日[きのう]、友[とも]だちと映画[えいが]を==見[み]ました==。',
        },
        {
          id: 'N5-U10-S2', objectiveId: 'G062', pattern: 'Vませんでした',
          context: { id: 'Sopan · kegiatan yang tidak dilakukan', en: 'Polite · something you didn’t do' },
          prompt: { id: 'Tadi pagi saya tidak minum kopi.', en: 'This morning I did not drink coffee.' },
          wordHints: ['今朝[けさ]', 'コーヒー'],
          answerJa: '今朝[けさ]はコーヒーを==飲[の]みませんでした==。',
        },
        {
          id: 'N5-U10-S3', objectiveId: 'G063', pattern: 'N + でした',
          context: { id: 'Sopan · cuaca akhir pekan', en: 'Polite · weekend weather' },
          prompt: { id: 'Sabtu minggu lalu cuacanya cerah.', en: 'Last Saturday the weather was nice.' },
          wordHints: ['先週[せんしゅう]の土曜日[どようび]', '天気[てんき]'],
          answerJa: '先週[せんしゅう]の土曜日[どようび]はいい天気[てんき]==でした==。',
        },
        {
          id: 'N5-U10-S4', objectiveId: 'G064', pattern: 'N + じゃありませんでした',
          context: { id: 'Sopan · cuaca tidak hujan', en: 'Polite · saying it didn’t rain' },
          prompt: { id: 'Minggu lalu tidak hujan.', en: 'Last Sunday it was not rainy.' },
          wordHints: ['先週[せんしゅう]の日曜日[にちようび]', '雨[あめ]'],
          answerJa: '先週[せんしゅう]の日曜日[にちようび]は雨[あめ]==じゃありませんでした==。',
          alternatives: ['先週[せんしゅう]の日曜日[にちようび]は雨[あめ]ではありませんでした。'],
        },
        {
          id: 'N5-U10-S5', objectiveId: 'G065', pattern: 'い形容詞かったです',
          context: { id: 'Sopan · kesan film', en: 'Polite · movie impression' },
          prompt: { id: 'Film kemarin sangat menarik.', en: 'Yesterday’s movie was very interesting.' },
          wordHints: ['昨日[きのう]', '面白[おもしろ]い'],
          answerJa: '昨日[きのう]の映画[えいが]はとても==面白[おもしろ]かったです==。',
        },
        {
          id: 'N5-U10-S6', objectiveId: 'G066', pattern: 'い形容詞くなかったです',
          context: { id: 'Sopan · kesan suhu akhir pekan', en: 'Polite · weekend temperature' },
          prompt: { id: 'Akhir pekan lalu tidak terlalu panas.', en: 'Last weekend was not very hot.' },
          wordHints: ['先週[せんしゅう]の週末[しゅうまつ]', '暑[あつ]い'],
          answerJa: '先週[せんしゅう]の週末[しゅうまつ]はあまり==暑[あつ]くなかったです==。',
        },
        {
          id: 'N5-U10-S7', objectiveId: 'G067', pattern: 'な形容詞でした',
          context: { id: 'Sopan · kesan taman', en: 'Polite · impression of a park' },
          prompt: { id: 'Taman pada hari Minggu sangat indah.', en: 'The park on Sunday was very pretty.' },
          wordHints: ['公園[こうえん]', 'きれい'],
          answerJa: '日曜日[にちようび]の公園[こうえん]はとても==きれいでした==。',
        },
      ],
    },
    scenario: {
      title: { id: 'Menceritakan Akhir Pekan Kemarin ke Teman', en: 'Telling a Friend About Last Weekend' },
      format: 'chat',
      partner: { id: 'Sora (teman sekelas)', en: 'Sora (classmate)' },
      register: { id: 'Sopan (ました / でした / かったです)', en: 'Polite (ました / でした / かったです)' },
      incoming: {
        speaker: 'Sora',
        ja: 'おはよう！先週[せんしゅう]の週末[しゅうまつ]は何[なに]をしましたか。天気[てんき]はどうでしたか。',
        translation: {
          id: 'Selamat pagi! Akhir pekan lalu kamu melakukan apa? Cuacanya bagaimana?',
          en: 'Good morning! What did you do last weekend? How was the weather?',
        },
      },
      missions: [
        { id: 'Ceritakan 1 kegiatan yang kamu lakukan akhir pekan lalu (pakai ました).', en: 'Share 1 thing you did last weekend (using ました).' },
        { id: 'Ceritakan bagaimana cuaca atau kesan tempat/makanannya (pakai でした atau 〜かったです).', en: 'Describe the weather or how the place/food was (using でした or 〜かったです).' },
      ],
      starterFrame: '土曜日[どようび]に＿＿へ行[い]きました。天気[てんき]は＿＿でした。とても＿＿かったです。',
      modelReply: {
        ja: 'おはよう！土曜日[どようび]に友[とも]だちと公園[こうえん]へ行[い]き==ました==。雨[あめ]==じゃありませんでした==。公園[こうえん]はとてもきれい==でした==し、とても楽[たの]==しかったです==。',
        translation: {
          id: 'Selamat pagi! Hari Sabtu saya pergi ke taman bersama teman. Tidak hujan. Tamannya sangat indah dan sangat menyenangkan.',
          en: 'Good morning! On Saturday I went to the park with a friend. It didn’t rain. The park was very pretty and it was lots of fun.',
        },
        patternsUsed: ['G061 · Vました', 'G064 · Nじゃありませんでした', 'G065 · い-adjかったです', 'G067 · な-adjでした'],
      },
      rubric: [
        { id: 'Semua kegiatan masa lalu memakai bentuk lampau (ました / ませんでした).', en: 'Past actions use past tense (ました / ませんでした).' },
        { id: 'Kata sifat い lampau memakai 〜かったです / 〜くなかったです.', en: 'Past い-adjectives use 〜かったです / 〜くなかったです.' },
      ],
    },
  },
]);
