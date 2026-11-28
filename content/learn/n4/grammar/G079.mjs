const marker = 'そうです';
const report = clause => clause + marker + '。';
const forecast = {
  label: ['Prakiraan cuaca', 'Weather forecast'],
  source: '天気予報[てんきよほう]',
  lead: '天気予報[てんきよほう]によると、',
  clause: '午後[ごご]は雨[あめ]が降[ふ]る',
  translation: ['Menurut prakiraan cuaca, hujan akan turun sore ini.', 'According to the forecast, it will rain this afternoon.'],
};
const news = {
  label: ['Berita', 'News report'],
  source: 'ニュース',
  lead: 'ニュースによると、',
  clause: '新[あたら]しい図書館[としょかん]は来月[らいげつ]開[ひら]く',
  translation: ['Menurut berita, perpustakaan baru akan buka bulan depan.', 'According to the news, the new library will open next month.'],
};
const friend = {
  label: ['Percakapan dengan Yui', 'Conversation with Yui'],
  source: 'ユイさん',
  lead: 'ユイさんの話[はなし]では、',
  clause: '明日[あした]は休[やす]みだ',
  translation: ['Menurut Yui, tokonya tutup besok.', 'According to Yui, the shop is closed tomorrow.'],
};
const announcement = {
  source: '学校[がっこう]のお知[し]らせ',
  lead: '学校[がっこう]のお知[し]らせによると、',
  clause: '明日[あした]の授業[じゅぎょう]はオンラインだ',
  translation: ['Menurut pengumuman sekolah, kelas besok akan diadakan secara daring.', 'According to the school announcement, tomorrow’s class will be online.'],
};
const quote = ({lead,clause}) => lead + report(clause);
const situation = [
  'Mika membaca prakiraan cuaca untuk sore ini, lalu meneruskan kabarnya kepada Ken.',
  'Mika reads the forecast for this afternoon and passes the news on to Ken.',
];
const negative = '明日[あした]は雨[あめ]が降[ふ]らない';
const appearance = 'もうすぐ雨[あめ]が降[ふ]りそうです。';
const forms = [
  [['Kata kerja', 'Verb'], forecast.clause, ['Kabarnya sore ini akan hujan.', 'They say it will rain this afternoon.']],
  [['Kata kerja negatif', 'Negative verb'], negative, ['Kabarnya besok tidak akan hujan.', 'They say it won’t rain tomorrow.']],
  [['Kata sifat い', 'い-adjective'], '駅[えき]から近[ちか]い', ['Kabarnya dekat dari stasiun.', 'They say it’s near the station.']],
  [['Kata sifat な', 'な-adjective'], '図書館[としょかん]は静[しず]かだ', ['Kabarnya perpustakaannya tenang.', 'They say the library is quiet.']],
  [['Kata benda', 'Noun'], friend.clause, ['Kabarnya besok libur.', 'They say tomorrow is a day off.']],
];
const formationNote = [
  'Tambahkan そうです setelah klausa bentuk biasa. Pertahankan だ pada bentuk afirmatif nonlampau untuk kata benda dan kata sifat な.',
  'Add そうです after a plain-form clause. Keep だ with nouns and な-adjectives in the affirmative nonpast.',
];
const summary = [
  ['Sebutkan asal kabarnya jika perlu.', 'Name the source when it helps the listener.'],
  ['Gunakan klausa bentuk biasa.', 'Use a plain-form clause.'],
  ['Tambahkan そうです untuk menyampaikan kembali kabar itu.', 'Add そうです to pass on the information.'],
];

export default {
  id: 'G079',
  unitId: 'U12',
  pattern: '〜そうだ (hearsay)',
  objectiveEn: 'They say that ...',
  strand: 'Information & Sentence Structure',
  title: ['Menyampaikan kabar dari sumber lain', 'Passing on information from another source'],
  formation: '午後[ごご]は雨[あめ]が降[ふ]る ＋ そうです',
  explanation: [
    'Gunakan klausa bentuk biasa + そうだ atau そうです untuk menyampaikan informasi yang kamu dapat dari orang lain, berita, atau sumber tertulis.',
    'Use a plain-form clause + そうだ or そうです to pass on information from another person, a news report, or a written source.',
  ],
  pitfalls: [
    ['Pertahankan だ pada bentuk afirmatif nonlampau kata benda dan kata sifat な, misalnya 休[やす]みだそうです.', 'Keep だ in the affirmative nonpast forms of nouns and な-adjectives, as in 休[やす]みだそうです.'],
    ['Untuk melaporkan prakiraan hujan, gunakan 降[ふ]るそうです. 降[ふ]りそうです menyatakan kesan dari tanda yang terlihat.', 'Use 降[ふ]るそうです to report a rain forecast. 降[ふ]りそうです expresses an impression based on what you see.'],
  ],
  teaching: {
    goal: ['Periksa tiga bagian sebelum meneruskan kabar kepada teman.', 'Check the three parts before passing on information to a friend.'],
    situation,
    meaning: ['天気予報[てんきよほう]によると menyebut sumbernya. そうです menandai bahwa Mika sedang meneruskan kabar.',
      '天気予報[てんきよほう]によると names the source. そうです marks what Mika is passing on.'],
    formation: {
      steps: [
        ['午後[ごご]は雨[あめ]が降[ふ]ります。', forecast.clause, ['Ubah predikat ke bentuk biasa.', 'Put the predicate in its plain form.']],
        [forecast.clause, report(forecast.clause), ['Tambahkan penanda kabar そうです.', 'Add the reporting ending そうです.']],
      ],
      rows: forms.map(([,clause,translation])=>[clause,report(clause),translation]),
      note: formationNote,
    },
    examples: [
      [quote(news), ['Berita pembukaan perpustakaan', 'News of a library opening'], news.translation,
        ['ニュースによると menyebut sumber yang dibaca atau didengar.', 'ニュースによると identifies the news as the source.']],
      [`A：明日[あした]もこの店[みせ]は開[あ]いていますか。\nB：${quote(friend)}`,
        ['Menanyakan jadwal toko', 'Asking about shop hours'],
        ['A: Apakah toko ini juga buka besok?\nB: Menurut Yui, tokonya tutup besok.',
          'A: Is this shop open tomorrow too?\nB: According to Yui, it’s closed tomorrow.'],
        ['B menyampaikan informasi dari Yui dan mempertahankan だ pada 休[やす]みだ.', 'B passes on Yui’s information and keeps だ in 休[やす]みだ.']],
      [`${quote(announcement)}\nリンクは明日[あした]の朝[あさ]、学校[がっこう]から届[とど]きます。`,
        ['Catatan tentang jadwal kelas', 'A note about the class schedule'],
        [announcement.translation[0] + '\nTautannya akan dikirim oleh sekolah besok pagi.',
          announcement.translation[1] + '\nThe school will send the link tomorrow morning.'],
        ['Kalimat pertama meneruskan kabar tentang kelas. Kalimat kedua menyebut kapan tautan akan tiba.', 'The first sentence passes on the news about class. The second says when the link will arrive.']],
    ],
    usage: {
      when: ['Awali dengan sumber agar pendengar tahu dari mana kabar itu berasal.', 'Name the source first when the listener needs to know where the information came from.'],
      nuance: ['Saat percakapan sudah membahas prakiraan, Mika bisa mengatakan 午後[ごご]は雨[あめ]が降[ふ]るそうです。 tanpa mengulang sumbernya.',
        'When the forecast is already the topic, Mika can say 午後[ごご]は雨[あめ]が降[ふ]るそうです。 without repeating the source.'],
    },
    contrast: {
      title: ['Telusuri dasar pernyataan tentang hujan', 'Trace the basis for each statement about the rain'],
      left: [quote(forecast), forecast.translation, ['Mika membaca prakiraan yang menyebut hujan pada sore hari.', 'Mika reads a forecast that predicts afternoon rain.']],
      right: [appearance, ['Sepertinya hujan akan segera turun.', 'It looks like it will rain soon.'],
        ['Mika melihat langit makin gelap dan menduga hujan akan segera turun.', 'Mika sees the sky get darker and thinks it will rain soon.']],
      takeaway: ['降[ふ]るそうです memakai klausa bentuk biasa untuk meneruskan kabar. 降[ふ]りそうです memakai pangkal bentuk ます untuk menyatakan kesan.',
        '降[ふ]るそうです takes a plain-form clause to report information. 降[ふ]りそうです uses the ます-stem to express an impression.'],
    },
    mistakes: [
      ['午後[ごご]は雨[あめ]が降[ふ]りますそうです。', report(forecast.clause), ['Gunakan 降[ふ]る sebelum penanda kabar そうです.', 'Use 降[ふ]る before the reporting ending そうです.']],
    ],
    summary,
    production: {
      prompt: ['Kamu membaca pengumuman bahwa perpustakaan tutup besok. Sampaikan kabarnya kepada teman.',
        'You read a notice saying the library is closed tomorrow. Pass the news on to a friend.'],
      sample: 'お知[し]らせによると、明日[あした]、図書館[としょかん]は休[やす]みだそうです。',
      translation: ['Menurut pengumuman, perpustakaan tutup besok.', 'According to the notice, the library is closed tomorrow.'],
      note: ['Sebut sumber jika perlu, lalu akhiri klausa bentuk biasa dengan そうです.', 'Name the source if needed, then add そうです to a plain-form clause.'],
    },
  },
  sourceTrace: {
    headings: {
      meaning: ['Ikuti kabar dari sumber ke pendengar', 'Follow the information from source to listener'],
      formation: ['Ambil isi kabar, lalu tambahkan penandanya', 'Take the information and add the reporting ending'],
      examples: ['Temukan asal kabar di setiap contoh', 'Find the source in each example'],
      usage: ['Sebut sumber saat pendengar membutuhkannya', 'Name the source when the listener needs it'],
      practice: ['Pilih ucapan yang menjaga asal informasi', 'Choose the wording that preserves the source'],
      summary: ['Buat satu laporan singkat', 'Write a short report'],
    },
    marker,
    formLabels: forms.map(([label])=>label),
    uses: [forecast,news,friend],
    practiceSources: {'G079-Q1':forecast.source,'G079-Q2':friend.source,'G079-Q3':forecast.source,'G079-Q4':announcement.source},
  },
  questions: [
    {
      number: 1, skill: 'meaning', correctOptionId: 'b', stem: '',
      prompt: [
        situation[0] + '\n\nPilih kalimat yang meneruskan kabar bahwa sore ini akan turun hujan.',
        situation[1] + '\n\nChoose the sentence that reports it will rain this afternoon.',
      ],
      choices: [
        ['午後[ごご]は雨[あめ]が降[ふ]りそうです。', ['降[ふ]りそうです menyatakan kesan. Gunakan bentuk biasa 降[ふ]る untuk meneruskan isi prakiraan.', '降[ふ]りそうです expresses an impression. Use the plain form 降[ふ]る to report the forecast.']],
        [report(forecast.clause), ['降[ふ]る adalah bentuk biasa yang diikuti そうです untuk menyampaikan kabar dari prakiraan.', 'The plain form 降[ふ]る comes before そうです to report the forecast.']],
        ['午後[ごご]は雨[あめ]が降[ふ]りました。', ['降[ふ]りました menceritakan hujan yang sudah turun.', '降[ふ]りました describes rain that already fell.']],
        ['午後[ごご]は雨[あめ]が降[ふ]るかもしれません。', ['かもしれません menyatakan kemungkinan. Di sini Mika sedang meneruskan kabar dari prakiraan.', 'かもしれません expresses a possibility. Here Mika is passing on what the forecast says.']],
      ],
    },
    {
      number: 2, skill: 'form', correctOptionId: 'd', stem: '',
      prompt: ['Yui berkata bahwa tokonya tutup besok. Pilih bentuk yang meneruskan kabar itu.', 'Yui says the shop is closed tomorrow. Choose the form that passes on her news.'],
      choices: [
        ['明日[あした]は休[やす]みそうです。', ['Untuk meneruskan kabar dengan kata benda, pertahankan だ setelah 休[やす]み.', 'To report information with the noun 休[やす]み, keep だ before そうです.']],
        ['明日[あした]は休[やす]みですそうです。', ['Gunakan bentuk biasa 休[やす]みだ sebelum そうです.', 'Use the plain form 休[やす]みだ before そうです.']],
        ['明日[あした]は休[やす]みではないそうです。', ['ではない menyampaikan bahwa besok bukan hari libur bagi toko.', 'ではない reports that tomorrow is not a day off for the shop.']],
        [report(friend.clause), ['休[やす]みだ adalah bentuk biasa dari klausa kata benda yang dilaporkan.', '休[やす]みだ is the plain form of the noun clause being reported.']],
      ],
    },
    {
      number: 3, skill: 'application', correctOptionId: 'a', stem: '',
      prompt: ['Prakiraan menyebutkan besok tidak akan hujan. Pilih cara menyampaikan kembali informasi itu.', 'The forecast says it won’t rain tomorrow. Choose how to pass on that information.'],
      choices: [
        [report(negative), ['降[ふ]らない mempertahankan isi negatif dari prakiraan sebelum そうです.', '降[ふ]らない keeps the forecast’s negative meaning before そうです.']],
        ['明日[あした]は雨[あめ]が降[ふ]らなそうです。', ['降[ふ]らなそうです menyampaikan kesan. Gunakan 降[ふ]らない + そうです untuk meneruskan prakiraan.', '降[ふ]らなそうです expresses an impression. Use 降[ふ]らない + そうです to report the forecast.']],
        ['明日[あした]は雨[あめ]が降[ふ]るそうです。', ['降[ふ]る menyampaikan kabar bahwa hujan akan turun.', '降[ふ]る reports that it will rain.']],
        ['明日[あした]は雨[あめ]が降[ふ]らないと思[おも]います。', ['と思[おも]います menunjukkan pendapat pembicara. Di sini isi informasi berasal dari prakiraan.', 'と思[おも]います expresses the speaker’s opinion. Here the information comes from the forecast.']],
      ],
    },
    {
      number: 4, skill: 'context', correctOptionId: 'c', stem: '',
      prompt: ['Pengumuman sekolah mengatakan bahwa kelas besok akan diadakan secara daring. Pilih kalimat yang menyebut sumber sekaligus meneruskan isi kabarnya.',
        'A school announcement says tomorrow’s class will be online. Choose the sentence that names the source and passes on the information.'],
      choices: [
        [announcement.clause + 'と思[おも]います。', ['と思[おも]います menyatakan pendapat pembicara dan kalimat ini tidak menyebut pengumuman.', 'と思[おも]います expresses the speaker’s opinion, and this sentence does not name the announcement.']],
        [report(announcement.clause), ['Informasinya sesuai, tetapi sumber belum disebut. Soal meminta kamu menyebut pengumumannya.', 'The information is accurate, but the source is missing. The question asks you to name the announcement.']],
        [quote(announcement), ['お知[し]らせによると menyebut sumbernya. オンラインだそうです menyampaikan kabar bahwa kelas akan berlangsung secara daring.', 'お知[し]らせによると names the source. オンラインだそうです reports that the class will be online.']],
        [announcement.lead + '明日[あした]の授業[じゅぎょう]は休[やす]みだそうです。', ['Sumbernya sesuai, tetapi 休[やす]みだ menyampaikan bahwa kelas ditiadakan.', 'The source fits, but 休[やす]みだ reports that the class is off.']],
      ],
    },
  ],
};
