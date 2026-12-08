export default {
  G001: {
    id: 'G001',
    strandLabel: 'Waktu, Urutan & Aspek',
    meaning: {
      heading: 'Setiap kali A terjadi, B selalu ikut muncul.',
      lead: 'Kata ==度[たび]== berarti “kali” atau “kesempatan”. Dengan ==〜たびに==, kamu menekankan bahwa tiap kali suatu kejadian atau momen A terulang, reaksi, perasaan, atau perubahan B selalu muncul kembali.',
      paraphrase: {
        label: 'いいかえ · Bahasa Jepang Sederhana',
        ja: 'Aをするとき、いつもかならずBになる。',
        translation: 'Setiap kali melakukan A, selalu pasti terjadi B.',
      },
      beforeAfter: {
        beforeLabel: 'Versi biasa (sekadar kebiasaan)',
        beforeText: '引[ひ]っ越[こ]しをするとき、いつも手続[てつづ]きに時間[じかん]がかかる。',
        beforeIsJapanese: true,
        beforeSub: 'Sekadar menyebutkan kebiasaan umum dengan 〜とき、いつも.',
        afterLabel: 'Dengan 〜たびに (terulang tiap momen)',
        afterJa: '引[ひ]っ越[こ]しの==たびに==、市役所[しやくしょ]での手続[てつづ]きに時間[じかん]がかかる。',
        afterSub: 'Menegaskan bahwa tiap kali pindahan datang, kerepotan yang sama selalu terulang lagi.',
      },
      breakdownTitle: 'Bedah peran kalimat · cukup 3 blok',
      tokens: [
        {
          ja: '近所[きんじょ]の商店街[しょうてんがい]を歩[ある]く',
          role: 'Kejadian pemicu (V-kamus)',
          literal: 'berjalan di kawasan pertokoan dekat rumah',
        },
        {
          ja: '==たびに==',
          role: 'Penanda pengulangan',
          literal: 'setiap kali',
          focus: true,
        },
        {
          ja: '新[あたら]しい店[みせ]を見[み]つける',
          role: 'Hasil yang selalu berulang',
          literal: 'menemukan toko baru',
        },
      ],
      contextSignals: [
        '思[おも]い出[だ]す (teringat)',
        '増[ふ]える (bertambah)',
        '慣[な]れる (makin terbiasa)',
        '安心[あんしん]する (merasa lega)',
      ],
    },
    formation: {
      heading: 'Gunakan ==V-kamus== atau ==kata benda kejadian + の== sebelum たびに.',
      lead: 'Walau ceritanya di masa lalu atau berakhir sopan, bentuk tepat sebelum ==たびに== tidak pernah berubah menjadi lampau (V-た) maupun bentuk ます.',
      chainTitle: 'Alur sambungan & contoh kalimat',
      chainKind: 'formula',
      steps: [
        { form: 'V-kamus ／ Nの', label: 'Kejadian pemicu (bukan V-た)' },
        { form: '==たびに==', label: 'Setiap kali', focus: true },
        { form: '結果[けっか]・変化[へんか]', label: 'Hasil, perasaan, atau perubahan yang berulang' },
      ],
      workedParts: [
        '近所[きんじょ]の商店街[しょうてんがい]を歩[ある]く',
        '==たびに==、',
        '新[あたら]しい店[みせ]を見[み]つける。',
      ],
      workedTranslation: 'Setiap kali berjalan di kawasan pertokoan dekat rumah, aku selalu menemukan toko baru.',
      tables: [
        {
          heading: 'Aturan sambungan 〜たびに',
          headers: ['Kelas Kata', 'Rumus', 'Contoh', 'Catatan'],
          rows: [
            {
              cells: ['Kata Kerja', 'V-kamus + ==たびに==', '大家[おおや]さんに会[あ]う==たびに==', 'Tetap bentuk kamus walau akhir kalimat lampau'],
              jaCols: [2],
              badge: { text: 'Paling sering', tone: 'mint' },
            },
            {
              cells: ['Kata Benda (kejadian)', 'N + の==たびに==', '引[ひ]っ越[こ]しの==たびに==', 'Harus berupa kejadian atau kegiatan (旅行[りょこう], 連絡[れんらく], 手続[てつづ]き)'],
              jaCols: [2],
              badge: { text: 'Wajib の', tone: 'sand' },
            },
            {
              cells: ['Kata Sifat / Selang waktu', 'Tidak dipakai', '三日[みっか]ごとに', 'Untuk selang waktu tetap, gunakan 〜ごとに'],
              jaCols: [2],
            },
          ],
        },
      ],
      constraintNote: '**Batas pakai (Penting):** Jangan memakai 〜たびに untuk **rutinitas harian otomatis** (× 毎朝[まいあさ]起[お]きるたびに、歯[は]をみがく → ○ 毎朝[まいあさ]起[お]きたら), **kejadian sekali saja** di masa lalu, atau **kalimat perintah**. Bagian belakang kalimat idealnya berupa reaksi alami, kebiasaan yang muncul, atau perubahan bertahap.',
      qa: [
        {
          speaker: 'A',
          ja: '過去[かこ]の話[はなし]でも、前[まえ]は「見[み]た==たびに==」ではなく「見[み]る==たびに==」ですか。',
          translation: 'Kalau bercerita tentang masa lalu pun, bagian depannya tetap 見るたびに bukan 見たたびに?',
        },
        {
          speaker: 'B',
          ja: 'はい。前[まえ]はいつも辞書形[じしょけい]で、最後[さいご]だけ過去形[かこけい]にします。例[たと]えば「会[あ]う==たびに==、よく話[はな]した」です。',
          translation: 'Iya. Bagian depannya selalu bentuk kamus; cukup akhir kalimatnya saja yang dibuat lampau, misalnya 会うたびに、よく話した.',
        },
      ],
    },
    examples: {
      heading: 'Dipakai untuk momen berulang, perasaan, dan perubahan bertahap.',
      lead: 'Perhatikan bagaimana ==〜たびに== secara alami berpasangan dengan reaksi perasaan dan perubahan kecil yang makin terasa dari waktu ke waktu.',
      sentence: {
        label: 'Kalimat · Reaksi perasaan',
        ja: '家族[かぞく]から宅配便[たくはいびん]が届[とど]く==たびに==、一人暮[ひとりぐ]らしでも頑張[がんば]ろうと思[おも]う。',
        translation: 'Setiap kali paket dari keluarga datang, aku jadi bertekad tetap semangat meski tinggal sendiri.',
        note: 'Datangnya paket bukan jadwal rutin harian; setiap kali terjadi, rasa semangat yang sama selalu muncul lagi.',
      },
      dialogue: {
        label: 'Percakapan · Apartemen baru',
        turns: [
          {
            speaker: 'A',
            ja: '新[あたら]しいアパートの居心地[いごこち]はどう？',
            translation: 'Apartemen barumu nyaman nggak?',
          },
          {
            speaker: 'B',
            ja: 'すごくいいよ。近所[きんじょ]の商店街[しょうてんがい]に寄[よ]る==たびに==、大家[おおや]さんのおすすめの店[みせ]が増[ふ]えていくんだ。',
            translation: 'Nyaman banget. Setiap kali mampir ke kawasan pertokoan dekat rumah, daftar toko rekomendasi pemilik kos jadi makin banyak.',
          },
        ],
        note: 'Sangat alami dalam percakapan sehari-hari saat dipadukan dengan perubahan bertahap seperti 増[ふ]えていく.',
      },
      reading: {
        label: 'Bacaan singkat · 3 bulan di kota baru',
        ja: 'この町[まち]に引[ひ]っ越[こ]してから、もう三[さん]か月[げつ]になる。最初[さいしょ]はゴミ出[だ]しのルールや市役所[しやくしょ]の手続[てつづ]きでよく困[こま]っていた。でも、近所[きんじょ]の人[ひと]と話[はな]す==たびに==、ここでの暮[く]らしの居心地[いごこち]がよくなっていく気[き]がする。',
        translation: 'Sudah tiga bulan sejak aku pindah ke kota ini. Awalnya aku sering bingung dengan aturan buang sampah dan urusan administrasi di balai kota. Tapi setiap kali mengobrol dengan tetangga, rasanya tinggal di sini jadi makin nyaman.',
        note: 'Dalam bacaan pendek, 〜たびに sering dipakai untuk menggambarkan rasa akrab atau perubahan sikap yang tumbuh sedikit demi sedikit.',
      },
      comparison: {
        heading: 'Perbandingan · 〜たびに vs 〜ごとに vs 〜とき、いつも',
        columns: [
          { label: '〜たびに', tone: 'mint' },
          { label: '〜ごとに', tone: 'sky' },
          { label: '〜とき、いつも', tone: 'neutral' },
        ],
        rows: [
          {
            aspect: 'Fokus makna',
            cells: [
              'Momen atau kejadian berulang yang memicu reaksi / perubahan',
              'Selang waktu tetap, ukuran, atau pembagian per satuan',
              'Kebiasaan sehari-hari secara umum (paling netral)',
            ],
          },
          {
            aspect: 'Selang waktu (3 hari)',
            cells: [
              '× 三日[みっか]たびに',
              '○ 三日[みっか]ごとに',
              '— (pakai 三日[みっか]に一回[いっかい])',
            ],
            ja: true,
          },
          {
            aspect: 'Rutinitas bangun pagi',
            cells: [
              '× 毎朝[まいあさ]起[お]きるたびに',
              '× 毎朝[まいあさ]起[お]きるごとに',
              '○ 毎朝[まいあさ]起[お]きるとき、いつも',
            ],
            ja: true,
          },
          {
            aspect: 'Contoh paling pas',
            cells: [
              '会[あ]う==たびに==仲[なか]がよくなる',
              '駅[えき]ごとに雰囲気[ふんいき]が違[ちが]う',
              '出[で]かけるとき、いつも鍵[かぎ]を確認[かくにん]する',
            ],
            ja: true,
          },
        ],
      },
      traps: [
        {
          kind: 'error',
          badge: 'Salah bentuk sambungan',
          wrong: '写真[しゃしん]を見[み]たたびに、引[ひ]っ越[こ]した日[ひ]を思[おも]い出[だ]す。',
          right: '写真[しゃしん]を見[み]る==たびに==、引[ひ]っ越[こ]した日[ひ]を思[おも]い出[だ]す。',
          reason: 'Sebelum たびに wajib memakai bentuk kamus (見[み]る), tidak pernah bentuk lampau V-た. Untuk kata benda kejadian juga wajib diberi の (引[ひ]っ越[こ]しのたびに).',
          stacked: true,
        },
        {
          kind: 'boundary',
          badge: 'Bukan untuk selang waktu tetap',
          wrong: '一週間[いっしゅうかん]のたびに、生活費[せいかつひ]を計算[けいさん]する。',
          right: '一週間[いっしゅうかん]ごとに、生活費[せいかつひ]を計算[けいさん]する。',
          reason: 'Selang waktu tetap seperti 一週間[いっしゅうかん] atau 三日[みっか] lebih tepat memakai 〜ごとに, bukan 〜たびに.',
          stacked: true,
        },
      ],
    },
    writing: {
      heading: 'Ceritakan satu kebiasaan atau momen yang selalu berulang di keseharianmu.',
      prompt: 'Tulis satu kalimat tentang hal di lingkungan rumah atau aktivitasmu yang selalu memunculkan perasaan atau hasil yang sama setiap kali terjadi.',
      starter: '（出来事[できごと]：V-kamus / Nの）==たびに==、（いつも起[お]きること・気持[きも]ち）。',
      aids: [
        { ja: '近所[きんじょ]', meaning: 'lingkungan sekitar' },
        { ja: '商店街[しょうてんがい]', meaning: 'kawasan pertokoan lokal' },
        { ja: '大家[おおや]さん', meaning: 'pemilik kos' },
        { ja: '宅配便[たくはいびん]', meaning: 'paket kurir' },
        { ja: '手続[てつづ]き', meaning: 'urusan administrasi' },
      ],
      placeholder: 'Contoh: 近所の商店街を歩くたびに、新しい店を見つけます。',
      rubric: [
        'Bagian sebelum ==たびに== memakai **V-kamus** atau **kata benda kejadian + の** (bukan V-た dan bukan selang waktu tetap).',
        'Bagian depan bukan rutinitas harian otomatis seperti bangun tidur tiap pagi.',
        'Bagian belakang menyatakan hasil, perasaan, atau perubahan yang selalu muncul kembali.',
      ],
    },
    cheatSheet: {
      rules: [
        { key: 'Rumus', value: 'V-kamus ／ Nの + ==たびに==', isJa: false },
        { key: 'いいかえ', value: '〜するとき、いつもかならず〜になる', isJa: true },
        { key: 'Register', value: 'Netral (lisan & tulisan)' },
        { key: 'Pola sejenis', value: '〜とき、いつも ／ 〜ごとに' },
      ],
      exceptionTitle: 'Jangan sampai tertukar',
      exceptionBody: 'Selang waktu tetap (**三日[みっか]〜**, **一時間[いちじかん]〜**) atau per satuan (**駅[えき]〜**) wajib memakai **〜ごとに**, bukan 〜たびに. Hindari juga untuk rutinitas otomatis seperti bangun pagi.',
      reminder: {
        ja: '会[あ]う==たびに==、少[すこ]しずつ仲[なか]がよくなる。',
        translation: 'Setiap kali bertemu, pelan-pelan jadi makin akrab.',
      },
      relatedTitle: 'Pola terkait lainnya',
      related: [
        { ja: '〜ごとに', meaning: 'selang waktu tetap / per satuan' },
        { ja: '〜につれて', meaning: 'seiring A berubah, B ikut berubah' },
        { ja: '〜うちに', meaning: 'selagi keadaan masih berlangsung' },
      ],
    },
    practiceLead: 'Latih ketepatan sambungan bentuk, beda 〜たびに vs 〜ごとに, susunan kalimat ★, hingga membuat kalimat sendiri.',
  },
};
