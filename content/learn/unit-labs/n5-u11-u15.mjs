import { buildUnitLabs } from './shared.mjs';

export const N5_U11_U15_LABS = buildUnitLabs([
  {
    unitId: 'U11',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 11', en: 'Reflex Drill · Unit 11' },
      subtitle: {
        id: 'Latih 7 kalimat cepat memakai bentuk biasa (kamus, ない, た, だ), tujuan pergi, dan urutan sebelum melakukan sesuatu.',
        en: 'Practice 7 quick sentences using plain forms (dictionary, ない, た, だ), purpose of going, and “before doing”.',
      },
      cards: [
        {
          id: 'N5-U11-S1', objectiveId: 'G068', pattern: 'Vる（辞書形）',
          context: { id: 'Santai · rencana besok ke teman dekat', en: 'Casual · tomorrow’s plan to a close friend' },
          prompt: { id: 'Besok aku beli tiket kereta.', en: 'Tomorrow I’ll buy the train ticket.' },
          wordHints: ['明日[あした]', '切符[きっぷ]', '買[か]う'],
          answerJa: '明日[あした]、切符[きっぷ]を==買[か]う==。',
        },
        {
          id: 'N5-U11-S2', objectiveId: 'G069', pattern: 'Vない（普通形）',
          context: { id: 'Santai · hal yang tidak dipakai besok', en: 'Casual · what you won’t use tomorrow' },
          prompt: { id: 'Besok aku tidak memakai tas besar.', en: 'Tomorrow I won’t use a big bag.' },
          wordHints: ['大[おお]きいかばん', '使[つか]う'],
          answerJa: '明日[あした]は大[おお]きいかばんを==使[つか]わない==。',
        },
        {
          id: 'N5-U11-S3', objectiveId: 'G070', pattern: 'N + に + 行く（目的）',
          context: { id: 'Sopan · rencana wisata', en: 'Polite · travel plan' },
          prompt: { id: 'Besok saya pergi berwisata ke Kyoto.', en: 'Tomorrow I am going on a trip to Kyoto.' },
          wordHints: ['京都[きょうと]', '旅行[りょこう]'],
          answerJa: '明日[あした]、京都[きょうと]へ==旅行[りょこう]に行[い]きます==。',
        },
        {
          id: 'N5-U11-S4', objectiveId: 'G071', pattern: 'Vる + 前に',
          context: { id: 'Sopan · kebiasaan sebelum tidur', en: 'Polite · habit before sleeping' },
          prompt: { id: 'Sebelum tidur, saya membaca buku.', en: 'Before going to bed, I read a book.' },
          wordHints: ['寝[ね]る', '本[ほん]'],
          answerJa: '==寝[ね]る前[まえ]に==、本[ほん]を読[よ]みます。',
        },
        {
          id: 'N5-U11-S5', objectiveId: 'G072', pattern: 'N + の + 前に',
          context: { id: 'Sopan · persiapan sebelum berangkat', en: 'Polite · before departure' },
          prompt: { id: 'Sebelum berangkat, saya minum kopi.', en: 'Before departure, I drink coffee.' },
          wordHints: ['出発[しゅっぱつ]', 'コーヒー'],
          answerJa: '==出発[しゅっぱつ]の前[まえ]に==、コーヒーを飲[の]みます。',
        },
        {
          id: 'N5-U11-S6', objectiveId: 'G073', pattern: 'Vた（普通形）',
          context: { id: 'Santai · kabar ke teman dekat', en: 'Casual · telling a close friend' },
          prompt: { id: 'Kemarin aku sudah memesan hotel.', en: 'Yesterday I booked the hotel.' },
          wordHints: ['ホテル', '予約[よやく]する'],
          answerJa: '昨日[きのう]、ホテルを==予約[よやく]した==。',
        },
        {
          id: 'N5-U11-S7', objectiveId: 'G074', pattern: 'N + だ（普通形）',
          context: { id: 'Santai · menyebut tujuan perjalanan', en: 'Casual · stating the destination' },
          prompt: { id: 'Tujuan perjalanan berikutnya adalah Kyoto.', en: 'The next travel destination is Kyoto.' },
          wordHints: ['次[つぎ]', '旅行[りょこう]', '京都[きょうと]'],
          answerJa: '次[つぎ]の旅行[りょこう]は==京都[きょうと]だ==。',
        },
      ],
    },
    scenario: {
      title: { id: 'Catatan Persiapan Perjalanan Akhir Pekan', en: 'Weekend Trip Preparation Memo' },
      format: 'memo',
      partner: { id: 'Diri sendiri / teman seperjalanan', en: 'Yourself / travel buddy' },
      register: { id: 'Sopan (ます) atau catatan biasa (る/た)', en: 'Polite (ます) or plain memo style (る/た)' },
      incoming: {
        speaker: 'Ken',
        ja: '来週[らいしゅう]の京都[きょうと]旅行[りょこう]、楽[たの]しみですね。出発[しゅっぱつ]の前[まえ]に、何[なに]をしますか。',
        translation: {
          id: 'Wisata Kyoto minggu depan seru ya! Sebelum berangkat, kamu akan melakukan apa?',
          en: 'Next week’s trip to Kyoto sounds fun! What will you do before leaving?',
        },
      },
      missions: [
        { id: 'Tulis tujuan atau maksud perjalananmu (pakai 〜に行きます).', en: 'State your travel destination or purpose (using 〜に行きます).' },
        { id: 'Tulis 1–2 hal yang dilakukan sebelum berangkat (pakai Vる前に atau Nの前に).', en: 'Write 1–2 things to do before leaving (using Vる前に or Nの前に).' },
      ],
      starterFrame: '来週[らいしゅう]、＿＿へ旅行[りょこう]に行[い]きます。出発[しゅっぱつ]の前[まえ]に＿＿ます。',
      modelReply: {
        ja: '来週[らいしゅう]、京都[きょうと]へ==旅行[りょこう]に行[い]きます==。==出発[しゅっぱつ]の前[まえ]に==、ホテルを予約[よやく]します。駅[えき]へ==行[い]く前[まえ]に==、地図[ちず]も見[み]ます。',
        translation: {
          id: 'Minggu depan saya pergi berwisata ke Kyoto. Sebelum berangkat, saya memesan hotel. Sebelum pergi ke stasiun, saya juga melihat peta.',
          en: 'Next week I am going on a trip to Kyoto. Before departure, I’ll book the hotel. Before going to the station, I’ll also check the map.',
        },
        patternsUsed: ['G070 · Nに行く', 'G071 · Vる前に', 'G072 · Nの前に'],
      },
      rubric: [
        { id: 'Sebelum 前に, kata kerja selalu memakai bentuk kamus (Vる), bukan bentuk た.', en: 'Before 前に, verbs always use dictionary form (Vる), never た-form.' },
        { id: 'Nomina sebelum 前に dihubungkan dengan の (出発の前に).', en: 'Nouns before 前に connect with の (出発の前に).' },
      ],
    },
  },
  {
    unitId: 'U12',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 12', en: 'Reflex Drill · Unit 12' },
      subtitle: {
        id: 'Latih 7 kalimat cepat menyambung kegiatan dengan bentuk て, たり〜たり, とき, ながら, dan menawarkan bantuan.',
        en: 'Practice 7 quick sentences chaining actions with て-form, たり〜たり, とき, ながら, and offering help.',
      },
      cards: [
        {
          id: 'N5-U12-S1', objectiveId: 'G075', pattern: 'Vて（て形）',
          context: { id: 'Sopan · menunggu lalu jalan bersama', en: 'Polite · waiting and walking together' },
          prompt: { id: 'Saya menunggu teman di depan stasiun, lalu berjalan bersama.', en: 'I wait for my friend in front of the station and walk together.' },
          wordHints: ['駅[えき]の前[まえ]', '待[ま]つ', '歩[ある]く'],
          answerJa: '駅[えき]の前[まえ]で友[とも]だちを==待[ま]って==、いっしょに歩[ある]きます。',
        },
        {
          id: 'N5-U12-S2', objectiveId: 'G076', pattern: 'Vて、Vます',
          context: { id: 'Sopan · urutan dua kegiatan kemarin', en: 'Polite · sequence of two past actions' },
          prompt: { id: 'Kemarin saya pergi ke perpustakaan dan meminjam buku.', en: 'Yesterday I went to the library and borrowed a book.' },
          wordHints: ['図書館[としょかん]', '借[か]りる'],
          answerJa: '昨日[きのう]、図書館[としょかん]へ==行[い]って、本[ほん]を借[か]りました==。',
        },
        {
          id: 'N5-U12-S3', objectiveId: 'G077', pattern: 'Vてから',
          context: { id: 'Sopan · urutan setelah makan malam', en: 'Polite · routine after dinner' },
          prompt: { id: 'Saya mengerjakan PR setelah makan malam.', en: 'I do my homework after eating dinner.' },
          wordHints: ['晩[ばん]ごはん', '宿題[しゅくだい]'],
          answerJa: '晩[ばん]ごはんを==食[た]べてから==、宿題[しゅくだい]をします。',
        },
        {
          id: 'N5-U12-S4', objectiveId: 'G078', pattern: 'VたりVたりする',
          context: { id: 'Sopan · contoh kegiatan hari Minggu', en: 'Polite · sample Sunday activities' },
          prompt: { id: 'Hari Minggu saya mendengarkan musik, membaca buku, dan sebagainya.', en: 'On Sundays I do things like listening to music and reading books.' },
          wordHints: ['音楽[おんがく]', '本[ほん]'],
          answerJa: '日曜日[にちようび]は音楽[おんがく]を==聞[き]いたり、本[ほん]を読[よ]んだりします==。',
        },
        {
          id: 'N5-U12-S5', objectiveId: 'G079', pattern: '〜とき（動詞）',
          context: { id: 'Sopan · kenangan saat datang ke Jepang', en: 'Polite · when arriving in Japan' },
          prompt: { id: 'Ketika datang ke Jepang, saya bertemu teman.', en: 'When I came to Japan, I met a friend.' },
          wordHints: ['日本[にほん]', '会[あ]う'],
          answerJa: '日本[にほん]へ==来[き]たとき==、友[とも]だちに会[あ]いました。',
        },
        {
          id: 'N5-U12-S6', objectiveId: 'G080', pattern: 'Vながら',
          context: { id: 'Sopan · dua kegiatan bersamaan', en: 'Polite · two actions at once' },
          prompt: { id: 'Saya berjalan di taman sambil mendengarkan musik.', en: 'I walk in the park while listening to music.' },
          wordHints: ['音楽[おんがく]', '公園[こうえん]', '歩[ある]く'],
          answerJa: '音楽[おんがく]を==聞[き]きながら==、公園[こうえん]を歩[ある]きます。',
        },
        {
          id: 'N5-U12-S7', objectiveId: 'G081', pattern: 'Vましょうか',
          context: { id: 'Sopan ramah · menawarkan bantuan', en: 'Polite helpful · offering to help' },
          prompt: { id: 'Bolehkah saya bawakan tas itu?', en: 'Shall I carry that bag for you?' },
          wordHints: ['そのかばん', '持[も]つ'],
          answerJa: 'そのかばんを==持[も]ちましょうか==。',
        },
      ],
    },
    scenario: {
      title: { id: 'Cerita Jadwal Hari Minggu & Menawarkan Bantuan', en: 'Sharing Sunday Plans & Offering to Help' },
      format: 'chat',
      partner: { id: 'Hana (teman sekelas)', en: 'Hana (classmate)' },
      register: { id: 'Sopan (ます)', en: 'Polite (ます)' },
      incoming: {
        speaker: 'Hana',
        ja: '日曜日[にちようび]はいつも何[なに]をしますか。あ、今度[こんど]のパーティーの荷物[にもつ]、重[おも]いですね。',
        translation: {
          id: 'Hari Minggu biasanya kamu melakukan apa? Oh ya, barang-barang untuk pesta nanti berat ya.',
          en: 'What do you usually do on Sundays? Oh, the bags for the upcoming party look heavy.',
        },
      },
      missions: [
        { id: 'Sebut 2 contoh kegiatan hari Minggumu (pakai 〜たり〜たりします atau Vてから).', en: 'Mention 2 Sunday activities (using 〜たり〜たりします or Vてから).' },
        { id: 'Tawarkan bantuan membawakan atau menyiapkan sesuatu (pakai Vましょうか).', en: 'Offer to carry or help prepare something (using Vましょうか).' },
      ],
      starterFrame: '日曜日[にちようび]は＿＿たり、＿＿たりします。荷物[にもつ]を＿＿ましょうか。',
      modelReply: {
        ja: '日曜日[にちようび]はカフェで本[ほん]を==読[よ]んだり==、友[とも]だちと買[か]い物[もの]を==したりします==。パーティーの荷物[にもつ]、いっしょに==持[も]ちましょうか==。',
        translation: {
          id: 'Hari Minggu saya melakukan hal-hal seperti membaca buku di kafe dan berbelanja bersama teman. Barang pestanya, bolehkah saya bantu bawakan bersama?',
          en: 'On Sundays I do things like reading at a cafe and shopping with friends. Shall I help carry the party bags together?',
        },
        patternsUsed: ['G078 · VたりVたりする', 'G081 · Vましょうか'],
      },
      rubric: [
        { id: 'Pola たり selalu ditutup dengan します / しました di akhir kalimat.', en: 'たり patterns always end with します / しました.' },
        { id: 'Tawaran bantuan memakai Vましょうか dengan nada ramah.', en: 'Offer of help uses Vましょうか naturally.' },
      ],
    },
  },
  {
    unitId: 'U13',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 13', en: 'Reflex Drill · Unit 13' },
      subtitle: {
        id: 'Latih 7 kalimat cepat tentang permintaan sopan, larangan, izin, dan kewajiban sehari-hari.',
        en: 'Practice 7 quick sentences for polite requests, prohibitions, permission, and obligations.',
      },
      cards: [
        {
          id: 'N5-U13-S1', objectiveId: 'G082', pattern: 'Vてください',
          context: { id: 'Sopan · meminta seseorang menulis nama', en: 'Polite · asking someone to write their name' },
          prompt: { id: 'Tolong tulis nama Anda di kertas ini.', en: 'Please write your name on this paper.' },
          wordHints: ['この紙[かみ]', '名前[なまえ]', '書[か]く'],
          answerJa: 'この紙[かみ]に名前[なまえ]を==書[か]いてください==。',
        },
        {
          id: 'N5-U13-S2', objectiveId: 'G083', pattern: 'Vないでください',
          context: { id: 'Sopan · melarang dengan halus di perpustakaan', en: 'Polite · gentle warning in a library' },
          prompt: { id: 'Tolong jangan berbicara dengan suara keras di sini.', en: 'Please do not speak loudly here.' },
          wordHints: ['大[おお]きい声[こえ]', '話[はな]す'],
          answerJa: 'ここで大[おお]きい声[こえ]で==話[はな]さないでください==。',
        },
        {
          id: 'N5-U13-S3', objectiveId: 'G084', pattern: 'Vてもいいです',
          context: { id: 'Sopan · memberi izin memotret', en: 'Polite · granting permission to take photos' },
          prompt: { id: 'Di ruangan ini boleh mengambil foto.', en: 'You may take photos in this room.' },
          wordHints: ['この部屋[へや]', '写真[しゃしん]', '撮[と]る'],
          answerJa: 'この部屋[へや]では写真[しゃしん]を==撮[と]ってもいいです==。',
        },
        {
          id: 'N5-U13-S4', objectiveId: 'G085', pattern: 'Vてもいいですか',
          context: { id: 'Sopan · meminta izin duduk', en: 'Polite · asking permission to sit' },
          prompt: { id: 'Permisi, bolehkah saya duduk di kursi ini?', en: 'Excuse me, may I sit in this chair?' },
          wordHints: ['この椅子[いす]', '座[すわ]る'],
          answerJa: 'すみません、この椅子[いす]に==座[すわ]ってもいいですか==。',
        },
        {
          id: 'N5-U13-S5', objectiveId: 'G086', pattern: 'Vてはいけません',
          context: { id: 'Sopan · aturan tidak boleh memakai sepatu', en: 'Polite · rule against wearing shoes inside' },
          prompt: { id: 'Tidak boleh masuk dengan memakai sepatu.', en: 'You must not enter with your shoes on.' },
          wordHints: ['靴[くつ]', '入[はい]る'],
          answerJa: '靴[くつ]のまま==入[はい]ってはいけません==。',
        },
        {
          id: 'N5-U13-S6', objectiveId: 'G087', pattern: 'Vなくてもいいです',
          context: { id: 'Sopan · tidak perlu melepas sepatu', en: 'Polite · saying it is not necessary' },
          prompt: { id: 'Di sini tidak perlu melepas sepatu.', en: 'You do not have to take off your shoes here.' },
          wordHints: ['靴[くつ]', '脱[ぬ]ぐ'],
          answerJa: 'ここでは靴[くつ]を==脱[ぬ]がなくてもいいです==。',
        },
        {
          id: 'N5-U13-S7', objectiveId: 'G088', pattern: 'Vなければなりません',
          context: { id: 'Sopan · kewajiban mengembalikan buku', en: 'Polite · obligation to return a book' },
          prompt: { id: 'Saya harus mengembalikan buku ini paling lambat hari Jumat.', en: 'I must return this book by Friday.' },
          wordHints: ['金曜日[きんようび]', '返[かえ]す'],
          answerJa: '金曜日[きんようび]までにこの本[ほん]を==返[かえ]さなければなりません==。',
        },
      ],
    },
    scenario: {
      title: { id: 'Bertanya Izin & Aturan Fasilitas Kos', en: 'Asking Permission & Dorm Facility Rules' },
      format: 'chat',
      partner: { id: 'Ibu Sato (pengelola asrama)', en: 'Ms. Sato (dorm manager)' },
      register: { id: 'Sopan (ます/ですか)', en: 'Polite (ます/ですか)' },
      incoming: {
        speaker: 'Sato-san',
        ja: 'ようこそ。寮[りょう]の使[つか]い方[かた]で分[わ]からないことがあったら、聞[き]いてくださいね。',
        translation: {
          id: 'Selamat datang. Kalau ada hal yang belum jelas soal aturan asrama, silakan tanyakan ya.',
          en: 'Welcome. If anything about using the dorm is unclear, please feel free to ask.',
        },
      },
      missions: [
        { id: 'Tanyakan izin memakai fasilitas tertentu (mis. mesin cuci/dapur, pakai Vてもいいですか).', en: 'Ask permission to use a facility (e.g. washing machine/kitchen, using Vてもいいですか).' },
        { id: 'Tanyakan 1 aturan yang harus dipatuhi atau tidak perlu dilakukan (pakai なければなりません / なくてもいいです).', en: 'Ask about 1 rule or requirement (using なければなりません / なくてもいいです).' },
      ],
      starterFrame: 'すみません、夜[よる]に＿＿てもいいですか。あと、＿＿なければなりませんか。',
      modelReply: {
        ja: 'すみません、夜[よる]九時[くじ]に洗濯機[せんたくき]を==使[つか]ってもいいですか==。ゴミは毎朝[まいあさ]==出[だ]さなければなりませんか==。',
        translation: {
          id: 'Permisi, bolehkah memakai mesin cuci pukul sembilan malam? Apakah sampah harus dibuang setiap pagi?',
          en: 'Excuse me, may I use the washing machine at 9 p.m.? Do I have to take out the trash every morning?',
        },
        patternsUsed: ['G085 · Vてもいいですか', 'G088 · Vなければなりません'],
      },
      rubric: [
        { id: 'Meminta izin sopan memakai Vてもいいですか.', en: 'Asking permission uses Vてもいいですか.' },
        { id: 'Kewajiban memakai akar bentuk ない + なければなりません.', en: 'Obligation uses ない-stem + なければなりません.' },
      ],
    },
  },
  {
    unitId: 'U14',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 14', en: 'Reflex Drill · Unit 14' },
      subtitle: {
        id: 'Latih 7 kalimat cepat menjelaskan posisi benda dan keberadaan orang di dalam rumah atau kota.',
        en: 'Practice 7 quick sentences describing object positions and where things or people are.',
      },
      cards: [
        {
          id: 'N5-U14-S1', objectiveId: 'G089', pattern: 'N + の + 上・下・中',
          context: { id: 'Sopan · letak kunci', en: 'Polite · where a key is' },
          prompt: { id: 'Ada kunci kecil di atas meja.', en: 'There is a small key on the desk.' },
          wordHints: ['机[つくえ]', '小[ちい]さい鍵[かぎ]'],
          answerJa: '==机[つくえ]の上[うえ]==に小[ちい]さい鍵[かぎ]があります。',
        },
        {
          id: 'N5-U14-S2', objectiveId: 'G090', pattern: 'N + の + 前・後ろ',
          context: { id: 'Sopan · lokasi kantor pos', en: 'Polite · post office location' },
          prompt: { id: 'Kantor pos ada di depan stasiun.', en: 'The post office is in front of the station.' },
          wordHints: ['郵便局[ゆうびんきょく]', '駅[えき]'],
          answerJa: '郵便局[ゆうびんきょく]は==駅[えき]の前[まえ]==にあります。',
        },
        {
          id: 'N5-U14-S3', objectiveId: 'G091', pattern: 'N + の + 右・左',
          context: { id: 'Sopan · posisi vas bunga', en: 'Polite · vase position' },
          prompt: { id: 'Vas bunga ada di sebelah kiri TV.', en: 'The vase is to the left of the TV.' },
          wordHints: ['花瓶[かびん]', 'テレビ'],
          answerJa: '花瓶[かびん]は==テレビの左[ひだり]==にあります。',
        },
        {
          id: 'N5-U14-S4', objectiveId: 'G092', pattern: 'N + の + 隣・近く',
          context: { id: 'Sopan · lokasi kedai kopi', en: 'Polite · coffee shop location' },
          prompt: { id: 'Kedai kopi ada di sebelah bank.', en: 'The coffee shop is next to the bank.' },
          wordHints: ['喫茶店[きっさてん]', '銀行[ぎんこう]'],
          answerJa: '喫茶店[きっさてん]は==銀行[ぎんこう]の隣[となり]==にあります。',
        },
        {
          id: 'N5-U14-S5', objectiveId: 'G093', pattern: '〜どこにありますか',
          context: { id: 'Sopan · bertanya lokasi toilet', en: 'Polite · asking where the restroom is' },
          prompt: { id: 'Permisi, toilet ada di mana?', en: 'Excuse me, where is the restroom?' },
          wordHints: ['お手洗[てあら]い'],
          answerJa: 'すみません、お手洗[てあら]いは==どこにありますか==。',
        },
        {
          id: 'N5-U14-S6', objectiveId: 'G094', pattern: 'N + は場所にあります',
          context: { id: 'Sopan · lokasi koran', en: 'Polite · where the newspaper is' },
          prompt: { id: 'Koran ada di atas meja.', en: 'The newspaper is on the table.' },
          wordHints: ['新聞[しんぶん]', 'テーブル'],
          answerJa: '新聞[しんぶん]==はテーブルの上[うえ]にあります==。',
        },
        {
          id: 'N5-U14-S7', objectiveId: 'G095', pattern: 'N + は場所にいます',
          context: { id: 'Sopan · keberadaan adik', en: 'Polite · where your brother is' },
          prompt: { id: 'Adik laki-laki saya ada di dalam kamar.', en: 'My younger brother is inside the room.' },
          wordHints: ['弟[おとうと]', '部屋[へや]'],
          answerJa: '弟[おとうと]==は部屋[へや]の中[なか]にいます==。',
        },
      ],
    },
    scenario: {
      title: { id: 'Memo Letak Barang di Kamar untuk Teman Sekamar', en: 'Memo Telling Your Roommate Where Items Are' },
      format: 'memo',
      partner: { id: 'Maya (teman sekamar)', en: 'Maya (roommate)' },
      register: { id: 'Sopan (あります / います)', en: 'Polite (あります / います)' },
      incoming: {
        speaker: 'Maya',
        ja: 'すみません、部屋[へや]の鍵[かぎ]と日本語[にほんご]の辞書[じしょ]はどこにありますか。',
        translation: {
          id: 'Permisi, kunci kamar dan kamus bahasa Jepang ada di mana ya?',
          en: 'Excuse me, where are the room key and the Japanese dictionary?',
        },
      },
      missions: [
        { id: 'Jelaskan posisi kunci kamar memakai kata posisi (上 / 下 / 中 / 隣).', en: 'Explain where the room key is using a position word (上 / 下 / 中 / 隣).' },
        { id: 'Jelaskan posisi kamus bahasa Jepang memakai 〜は〜にあります.', en: 'Explain where the Japanese dictionary is using 〜は〜にあります.' },
      ],
      starterFrame: '鍵[かぎ]は＿＿の上[うえ]にあります。辞書[じしょ]は＿＿の中[なか]にあります。',
      modelReply: {
        ja: '部屋[へや]の鍵[かぎ]==はテーブルの上[うえ]にあります==。日本語[にほんご]の辞書[じしょ]==はテレビの隣[となり]の箱[はこ]の中[なか]にあります==よ。',
        translation: {
          id: 'Kunci kamar ada di atas meja. Kamus bahasa Jepang ada di dalam kotak di sebelah TV loh.',
          en: 'The room key is on the table. The Japanese dictionary is inside the box next to the TV.',
        },
        patternsUsed: ['G089 · Nの上/中', 'G092 · Nの隣', 'G094 · Nは場所にあります'],
      },
      rubric: [
        { id: 'Kata benda acuan dan kata posisi dihubungkan dengan の (テーブルの上).', en: 'Reference noun and position word connect with の (テーブルの上).' },
        { id: 'Keberadaan benda mati memakai にあります.', en: 'Inanimate object location uses にあります.' },
      ],
    },
  },
  {
    unitId: 'U15',
    shunkan: {
      title: { id: 'Latihan Refleks · Unit 15', en: 'Reflex Drill · Unit 15' },
      subtitle: {
        id: 'Latih 7 kalimat cepat tentang kegiatan berlangsung, kebiasaan, hobi (〜のが好き), dan status もう / まだ.',
        en: 'Practice 7 quick sentences for ongoing actions, habits, hobbies (〜のが好き), and もう / まだ.',
      },
      cards: [
        {
          id: 'N5-U15-S1', objectiveId: 'G096', pattern: 'Vています（進行）',
          context: { id: 'Sopan · melaporkan situasi sekarang', en: 'Polite · reporting what is happening now' },
          prompt: { id: 'Ibu sekarang sedang memasak makan siang.', en: 'Mom is making lunch right now.' },
          wordHints: ['母[はは]', '今[いま]', '昼[ひる]ごはん'],
          answerJa: '母[はは]は今[いま]、昼[ひる]ごはんを==作[つく]っています==。',
        },
        {
          id: 'N5-U15-S2', objectiveId: 'G097', pattern: 'Vています（習慣）',
          context: { id: 'Sopan · kebiasaan rutin mingguan', en: 'Polite · weekly routine' },
          prompt: { id: 'Saya rutin berenang di kolam renang setiap minggu.', en: 'I swim at the pool every week.' },
          wordHints: ['毎週[まいしゅう]', 'プール', '泳[およ]ぐ'],
          answerJa: '毎週[まいしゅう]、プールで==泳[およ]いでいます==。',
        },
        {
          id: 'N5-U15-S3', objectiveId: 'G098', pattern: 'Vています（結果状態）',
          context: { id: 'Sopan · tempat tinggal kakak', en: 'Polite · where your sister lives' },
          prompt: { id: 'Kakak perempuan saya sekarang tinggal di Kyoto.', en: 'My older sister lives in Kyoto now.' },
          wordHints: ['姉[あね]', '京都[きょうと]', '住[す]む'],
          answerJa: '姉[あね]は今[いま]、京都[きょうと]に==住[す]んでいます==。',
        },
        {
          id: 'N5-U15-S4', objectiveId: 'G099', pattern: 'Vていません',
          context: { id: 'Sopan · kondisi cuaca saat ini', en: 'Polite · current weather' },
          prompt: { id: 'Sekarang di luar tidak sedang hujan.', en: 'It is not raining outside right now.' },
          wordHints: ['外[そと]', '雨[あめ]', '降[ふ]る'],
          answerJa: '今[いま]、外[そと]は雨[あめ]が==降[ふ]っていません==。',
        },
        {
          id: 'N5-U15-S5', objectiveId: 'G100', pattern: 'Vるのが好き',
          context: { id: 'Sopan · menyebut hobi aktif', en: 'Polite · stating an activity you like' },
          prompt: { id: 'Saya suka memasak.', en: 'I like cooking.' },
          wordHints: ['料理[りょうり]', '作[つく]る'],
          answerJa: 'わたしは料理[りょうり]を==作[つく]るのが好[す]き==です。',
        },
        {
          id: 'N5-U15-S6', objectiveId: 'G101', pattern: 'まだ～Vていません',
          context: { id: 'Sopan · status bus belum datang', en: 'Polite · bus hasn’t arrived yet' },
          prompt: { id: 'Busnya belum datang.', en: 'The bus has not arrived yet.' },
          wordHints: ['バス', '来[く]る'],
          answerJa: 'バスは==まだ来[き]ていません==。',
        },
        {
          id: 'N5-U15-S7', objectiveId: 'G102', pattern: 'もう～Vました',
          context: { id: 'Sopan · status PR sudah selesai', en: 'Polite · homework already done' },
          prompt: { id: 'PR hari ini sudah selesai.', en: 'Today’s homework is already finished.' },
          wordHints: ['宿題[しゅくだい]', '終[お]わる'],
          answerJa: '今日[きょう]の宿題[しゅくだい]は==もう終[お]わりました==。',
        },
      ],
    },
    scenario: {
      title: { id: 'Mengabari Aktivitas Sekarang & Status Tugas', en: 'Updating a Friend on Current Activity & Homework Status' },
      format: 'chat',
      partner: { id: 'Yuta (teman sekelas)', en: 'Yuta (classmate)' },
      register: { id: 'Sopan (ます)', en: 'Polite (ます)' },
      incoming: {
        speaker: 'Yuta',
        ja: '今[いま]、何[なに]をしていますか。今日[きょう]の日本語[にほんご]の宿題[しゅくだい]はもう終[お]わりましたか。',
        translation: {
          id: 'Sekarang kamu sedang apa? PR bahasa Jepang hari ini sudah selesai?',
          en: 'What are you doing right now? Have you finished today’s Japanese homework yet?',
        },
      },
      missions: [
        { id: 'Beri tahu apa yang sedang kamu lakukan sekarang (pakai Vています).', en: 'Say what you are doing right now (using Vています).' },
        { id: 'Jawab apakah PR sudah selesai atau belum (pakai もう〜ました atau まだ〜ていません).', en: 'Answer whether the homework is done or not yet (using もう〜ました or まだ〜ていません).' },
      ],
      starterFrame: '今[いま]、部屋[へや]で＿＿ています。宿題[しゅくだい]はもう＿＿ました／まだ＿＿ていません。',
      modelReply: {
        ja: '今[いま]、カフェで音楽[おんがく]を==聞[き]いています==。今日[きょう]の宿題[しゅくだい]は==まだ終[お]わっていません==。わたしはカフェで勉強[べんきょう]==するのが好[す]き==です。',
        translation: {
          id: 'Sekarang saya sedang mendengarkan musik di kafe. PR hari ini belum selesai. Saya suka belajar di kafe.',
          en: 'Right now I am listening to music at a cafe. Today’s homework isn’t finished yet. I like studying at cafes.',
        },
        patternsUsed: ['G096 · Vています', 'G100 · Vるのが好き', 'G101 · まだ〜ていません'],
      },
      rubric: [
        { id: 'Bentuk “belum” selalu berpasangan まだ + Vていません (bukan ませんでした).', en: '“Not yet” pairs まだ with Vていません (not ませんでした).' },
        { id: 'Sebelum のが好き, kata kerja memakai bentuk kamus.', en: 'Before のが好き, verbs use dictionary form.' },
      ],
    },
  },
]);
