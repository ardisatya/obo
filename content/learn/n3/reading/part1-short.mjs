/** JLPT N3 Reading — Part 1: 4 Short Passages (短文 · N3-R01 .. N3-R04) */
export const SHORT_PASSAGES = [
  {
    id: 'N3-R01',
    genre: 'short',
    format: 'email',
    unitRange: { from: 'U01', to: 'U04' },
    title: {
      id: 'Email Revisi Jadwal Peluncuran Aplikasi Internal',
      en: 'Internal Email: Revised App Launch Schedule',
    },
    subtitle: {
      id: 'Email tim pengembang mengenai penundaan peluncuran dan syarat pengujian sebelum rilis.',
      en: 'Engineering team email explaining a launch postponement and pre-release testing requirements.',
    },
    estimatedMinutes: 3,
    documentHeader: {
      badge: 'メール',
      from: '開発部[かいはつぶ] 佐々木[ささき]',
      to: 'プロジェクトメンバー各位[かくい]',
      date: '11月[じゅういちがつ]5日[いつか]（火[か]）',
      subject: '社内[しゃない]アプリの公開日[こうかいび]変更[へんこう]について',
    },
    blocks: [
      {
        type: 'paragraph',
        id: 'p1',
        spans: [
          { text: 'お疲[つか]れ様[さま]です。佐々木[ささき]です。' },
          {
            id: 'e1',
            text: '今月[こんげつ]十日[とおか]に予定[よてい]していた社内[しゃない]アプリの公開[こうかい]ですが、セキュリティ担当[たんとう]の最終[さいしゅう]確認[かくにん]が間[ま]に合[あ]わないとのことなので、公開日[こうかいび]を十五日[じゅうごにち]に延期[えんき]することになりました。',
          },
          {
            text: '急[きゅう]な変更[へんこう]でご迷惑[めいわく]をおかけしますが、ご理解[りかい]ください。',
          },
        ],
        translation: {
          id: 'Terima kasih atas kerja kerasnya. Saya Sasaki. Mengenai peluncuran aplikasi internal yang dijadwalkan tanggal 10 bulan ini, kabarnya pemeriksaan akhir dari penanggung jawab keamanan tidak akan terkejar, sehingga tanggal peluncurannya diputuskan mundur ke tanggal 15. Mohon maaf atas perubahan mendadak ini dan terima kasih atas pengertiannya.',
          en: 'Thank you for your hard work. This is Sasaki. Regarding the internal app launch scheduled for the 10th of this month, we were informed that the security team’s final verification will not finish in time, so it has been decided to postpone the launch to the 15th. We apologize for the sudden change and appreciate your understanding.',
        },
      },
      {
        type: 'paragraph',
        id: 'p2',
        spans: [
          {
            id: 'e2',
            text: 'このシステムは、全部[ぜんぶ]のテストが終[お]わってからでないと公開[こうかい]できないことになっています。',
          },
          {
            id: 'e3',
            text: '部長[ぶちょう]からも各[かく]画面[がめん]を丁寧[ていねい]に見直[みなお]すように言[い]われていますので、忘[わす]れないうちに自分[じぶん]の担当[たんとう]画面[がめん]の動作[どうさ]をもう一度[いちど]確認[かくにん]しておいてください。',
          },
          {
            id: 'e4',
            text: 'もし問題[もんだい]が見[み]つかった場合[ばあい]は、十二日[じゅうににち]の正午[しょうご]までに共有[きょうゆう]シートへ記入[きにゅう]をお願[ねが]いします。',
          },
        ],
        translation: {
          id: 'Sistem ini ditetapkan tidak boleh diluncurkan sebelum seluruh pengujian selesai. Kepala bagian juga meminta agar tiap layar ditinjau ulang dengan teliti, jadi selagi belum lupa, harap periksa kembali kinerja layar yang menjadi tanggung jawab masing-masing. Jika ditemukan masalah, mohon catat di lembar bersama paling lambat tanggal 12 pukul 12 siang.',
          en: 'Under our rules, this system cannot be released until all tests are completed. The department head has also asked us to carefully review each screen, so before it slips your mind, please recheck the behavior of your assigned screens once more. If you find any issues, please log them in the shared sheet by noon on the 12th.',
        },
      },
    ],
    glossary: [
      { term: '公開', reading: 'こうかい', meaning: { id: 'peluncuran; publikasi', en: 'release; launch' } },
      { term: '延期する', reading: 'えんきする', meaning: { id: 'menunda jadwal', en: 'to postpone' } },
      { term: '見直す', reading: 'みなおす', meaning: { id: 'meninjau ulang dengan cermat', en: 'to review / re-examine' } },
      { term: '動作', reading: 'どうさ', meaning: { id: 'kinerja; cara kerja sistem', en: 'operation; behavior' } },
      { term: '正午', reading: 'しょうご', meaning: { id: 'pukul 12.00 siang', en: 'noon' } },
    ],
    grammarLinks: [
      {
        objectiveId: 'G017',
        pattern: '〜とのことだ',
        note: {
          id: 'Menyampaikan kabar resmi dari pihak keamanan bahwa pemeriksaan akhir tidak terkejar.',
          en: 'Reports official information from the security team that final verification will not finish in time.',
        },
      },
      {
        objectiveId: 'G011',
        pattern: '〜てからでないと',
        note: {
          id: 'Menegaskan syarat mutlak: tidak bisa dirilis sebelum seluruh tes selesai.',
          en: 'States a strict prerequisite: release cannot happen until all tests finish.',
        },
      },
      {
        objectiveId: 'G009',
        pattern: '〜ことになっている',
        note: {
          id: 'Menyatakan aturan atau ketentuan yang sudah berlaku di perusahaan.',
          en: 'Expresses an established company rule or policy.',
        },
      },
      {
        objectiveId: 'G010',
        pattern: '〜ように言う / 〜ように頼む',
        note: {
          id: 'Menyampaikan instruksi tidak langsung dari kepala bagian (丁寧に見直すように言われています).',
          en: 'Relays the department head’s indirect instruction to review screens carefully.',
        },
      },
      {
        objectiveId: 'G030',
        pattern: '〜なおす',
        note: {
          id: 'Kata kerja majemuk 見直す berarti meninjau atau mengecek ulang dari awal.',
          en: 'Compound verb 見直す means to check over again thoroughly.',
        },
      },
      {
        objectiveId: 'G003',
        pattern: '〜ないうちに',
        note: {
          id: 'Mengingatkan anggota tim memeriksa layar selagi belum lupa.',
          en: 'Reminds team members to double-check their screens before they forget.',
        },
      },
    ],
    questions: [
      {
        id: 'N3-R01-Q1',
        skill: 'detail',
        prompt: 'アプリの公開日[こうかいび]が延期[えんき]された理由[りゆう]は何[なん]ですか。',
        promptTranslation: {
          id: 'Apa alasan tanggal peluncuran aplikasi ditunda?',
          en: 'Why was the app launch date postponed?',
        },
        options: [
          { id: 'a', text: '共有[きょうゆう]シートに多[おお]くの問題[もんだい]が見[み]つかったから' },
          { id: 'b', text: '佐々木[ささき]さんが十日[とおか]に会議[かいぎ]で忙[いそが]しいから' },
          { id: 'c', text: 'メンバーが自分[じぶん]の担当[たんとう]画面[がめん]を忘[わす]れていたから' },
          { id: 'd', text: 'セキュリティ担当[たんとう]の最終[さいしゅう]確認[かくにん]が間[ま]に合[あ]わないから' },
        ],
        correctOptionId: 'd',
        evidenceSpanIds: ['e1'],
        explanation: {
          id: 'Alasan penundaan dinyatakan langsung pada kalimat kedua: pemeriksaan akhir dari penanggung jawab keamanan tidak terkejar untuk tanggal 10.',
          en: 'The second sentence directly states the reason: the security team’s final verification will not be ready in time.',
        },
        optionFeedback: {
          a: { id: 'Lembar bersama baru diminta diisi jika nanti ditemukan masalah hingga tanggal 12.', en: 'The shared sheet is for logging any issues found during rechecks up to the 12th.' },
          b: { id: 'Jadwal rapat Sasaki tidak pernah disebut dalam email.', en: 'Sasaki’s meeting schedule is never mentioned.' },
          c: { id: 'Frasa 「忘れないうちに」 adalah imbauan memeriksa ulang, bukan penyebab penundaan.', en: '"Before you forget" is a proactive reminder, not the cause of the delay.' },
          d: { id: 'Tepat! 「セキュリティ担当の最終確認が間に合わないとのことなので」 menjelaskan penyebab penundaan.', en: 'Correct! It directly cites the delayed security final verification.' },
        },
      },
      {
        id: 'N3-R01-Q2',
        skill: 'match',
        prompt: 'このメールの内容[ないよう]と合[あ]っているものはどれですか。',
        promptTranslation: {
          id: 'Pernyataan manakah yang sesuai dengan isi email ini?',
          en: 'Which statement matches the content of this email?',
        },
        options: [
          { id: 'a', text: 'テストが一部[いちぶ]残[のこ]っていても、十五日[じゅうごにち]には必[かなら]ず公開[こうかい]する。' },
          { id: 'b', text: '問題[もんだい]がなくても、全員[ぜんいん]が共有[きょうゆう]シートに記入[きにゅう]しなければならない。' },
          { id: 'c', text: '担当[たんとう]画面[がめん]に不具合[ふぐあい]があれば、十二日[じゅうににち]の昼[ひる]十二時[じゅうにじ]までに報告[ほうこく]する。' },
          { id: 'd', text: '公開日[こうかいび]は十二日[じゅうににち]の正午[しょうご]に変更[へんこう]された。' },
        ],
        correctOptionId: 'c',
        evidenceSpanIds: ['e2', 'e4'],
        explanation: {
          id: 'Jika ditemukan masalah saat memeriksa ulang layar, anggota diminta mencatatnya di lembar bersama paling lambat tanggal 12 pukul 12.00 siang (正午).',
          en: 'If any problem is found, team members must report it in the shared sheet by noon (12:00) on the 12th.',
        },
        optionFeedback: {
          a: { id: 'Salah! Aturan 「全部のテストが終わってからでないと公開できない」 melarang rilis jika tes belum tuntas.', en: 'Incorrect! The rule forbids releasing before all tests are finished.' },
          b: { id: 'Hanya jika ditemukan masalah (問題が見つかった場合は) yang perlu dicatat.', en: 'Only when an issue is found should it be recorded.' },
          c: { id: 'Tepat! 「正午」 berarti pukul 12 siang, dan 「問題」 diparafrase menjadi 「不具合」.', en: 'Correct! "Noon" matches 12:00 PM and "issues" is paraphrased as defects.' },
          d: { id: 'Tanggal 12 siang adalah tenggat pelaporan masalah; tanggal rilis barunya adalah 15.', en: 'Noon on the 12th is the issue-reporting deadline; the new launch date is the 15th.' },
        },
      },
    ],
  },
  {
    id: 'N3-R02',
    genre: 'short',
    format: 'notice',
    unitRange: { from: 'U05', to: 'U08' },
    title: {
      id: 'Pengumuman Renovasi Ruang Baca Perpustakaan Kota',
      en: 'City Library Reading Room Renovation Notice',
    },
    subtitle: {
      id: 'Pemberitahuan penutupan sebagian lantai, layanan peminjaman tanpa masuk gedung, dan risiko kebisingan.',
      en: 'Notice detailing partial floor closures, pick-up services without entering, and noise warnings.',
    },
    estimatedMinutes: 3,
    documentHeader: {
      badge: 'お知[し]らせ',
      title: '中央[ちゅうおう]図書館[としょかん]・二階[にかい]工事[こうじ]のご案内[あんない]',
      date: '4月[しがつ]10日[とおか]〜4月[しがつ]25日[にじゅうごにち]',
    },
    blocks: [
      {
        type: 'paragraph',
        id: 'p1',
        spans: [
          {
            id: 'e1',
            text: 'いつも中央[ちゅうおう]図書館[としょかん]をご利用[りよう]いただき、ありがとうございます。空調[くうちょう]設備[せつび]の交換[こうかん]工事[こうじ]のため、上記[じょうき]の期間[きかん]、二階[にかい]の学習室[がくしゅうしつ]は利用[りよう]できません。',
          },
          {
            id: 'e2',
            text: '工事中[こうじちゅう]にもかかわらず、一階[いっかい]の貸出[かしだし]カウンターと子[こ]ども向[む]けの絵本[えほん]コーナーは通常[つうじょう]どおり開館[かいかん]いたします。',
          },
          {
            text: '二階[にかい]が使[つか]えない代[か]わりに、一階[いっかい]奥[おく]の会議室[かいぎしつ]を臨時[りんじ]の読書[どくしょ]スペースとして開放[かいほう]します。',
          },
        ],
        translation: {
          id: 'Terima kasih telah selalu menggunakan Perpustakaan Pusat. Karena pekerjaan penggantian fasilitas AC, selama periode di atas ruang belajar di lantai 2 tidak dapat digunakan. Meskipun sedang dalam perbaikan, loket peminjaman lantai 1 dan pojok buku bergambar khusus anak tetap buka seperti biasa. Sebagai pengganti lantai 2 yang tidak bisa dipakai, ruang rapat di bagian dalam lantai 1 dibuka sebagai ruang baca sementara.',
          en: 'Thank you for using Central Library. Due to air-conditioning replacement work, the 2nd-floor study room will be unavailable during the period above. Despite the construction, the 1st-floor lending desk and the children’s picture book corner will remain open as usual. In place of the closed 2nd floor, the back meeting room on the 1st floor will open as a temporary reading area.',
        },
      },
      {
        type: 'paragraph',
        id: 'p2',
        spans: [
          {
            id: 'e3',
            text: 'ただし、午前中[ごぜんちゅう]は工事[こうじ]による大[おお]きな音[おと]が出[で]る恐[おそ]れがありますので、静[しず]かに読書[どくしょ]をしたい方[かた]は午後[ごご]のご来館[らいかん]をおすすめします。',
          },
          {
            id: 'e4',
            text: 'なお、本[ほん]を返却[へんきゃく]するだけの方[かた]は、建物[たてもの]の中[なか]に入[はい]らずに正面[しょうめん]入口[いりぐち]横[よこ]の返却[へんきゃく]ポストをご利用[りよう]いただけます。',
          },
        ],
        translation: {
          id: 'Namun, pada pagi hari ada kemungkinan timbul suara bising keras akibat pekerjaan perbaikan, sehingga bagi yang ingin membaca dengan tenang kami sarankan berkunjung pada siang/sore hari. Selain itu, bagi yang hanya ingin mengembalikan buku, Anda dapat memakai kotak pengembalian di samping pintu masuk utama tanpa perlu masuk ke dalam gedung.',
          en: 'However, loud construction noise may occur in the morning, so visitors wishing to read quietly are advised to come in the afternoon. Additionally, those who only wish to return books may use the drop box next to the main entrance without entering the building.',
        },
      },
    ],
    glossary: [
      { term: '空調設備', reading: 'くうちょうせつび', meaning: { id: 'fasilitas pendingin udara (AC)', en: 'air-conditioning equipment' } },
      { term: '通常どおり', reading: 'つうじょうどおり', meaning: { id: 'seperti biasa; sesuai jadwal normal', en: 'as usual' } },
      { term: '臨時', reading: 'りんじ', meaning: { id: 'sementara; darurat/khusus', en: 'temporary; special' } },
      { term: '開放する', reading: 'かいほうする', meaning: { id: 'membuka akses untuk umum', en: 'to open to the public' } },
      { term: '返却ポスト', reading: 'へんきゃくポスト', meaning: { id: 'kotak pengembalian buku', en: 'book return drop box' } },
    ],
    grammarLinks: [
      {
        objectiveId: 'G058',
        pattern: '〜にもかかわらず',
        note: {
          id: 'Menekankan bahwa lantai 1 tetap buka meski ada renovasi besar.',
          en: 'Highlights that the 1st floor stays open despite the ongoing construction.',
        },
      },
      {
        objectiveId: 'G008',
        pattern: '〜とおりに / 〜どおりに',
        note: {
          id: 'Menyatakan jam operasional berjalan sesuai jadwal normal (通常どおり).',
          en: 'Indicates operations continue exactly as usual.',
        },
      },
      {
        objectiveId: 'G033',
        pattern: '〜向け（むけ）',
        note: {
          id: 'Menunjukkan pojok buku yang memang dirancang khusus untuk anak-anak (子ども向け).',
          en: 'Indicates the picture book corner specifically designed for children.',
        },
      },
      {
        objectiveId: 'G012',
        pattern: '〜かわりに',
        note: {
          id: 'Menawarkan ruang rapat lantai 1 sebagai pengganti ruang belajar lantai 2.',
          en: 'Offers the 1st-floor meeting room in place of the closed 2nd floor.',
        },
      },
      {
        objectiveId: 'G056',
        pattern: '〜恐れがある',
        note: {
          id: 'Memberikan peringatan resmi adanya risiko suara bising di pagi hari.',
          en: 'Gives a formal warning about the risk of loud noise during the morning.',
        },
      },
      {
        objectiveId: 'G054',
        pattern: '〜ずに',
        note: {
          id: 'Menjelaskan pengembalian buku tanpa harus masuk ke gedung (中に入らずに).',
          en: 'Explains returning books without entering the library building.',
        },
      },
    ],
    questions: [
      {
        id: 'N3-R02-Q1',
        skill: 'detail',
        prompt: '工事[こうじ]の期間中[きかんちゅう]、利用[りよう]できない場所[ばしょ]はどこですか。',
        promptTranslation: {
          id: 'Tempat manakah yang tidak dapat digunakan selama masa renovasi?',
          en: 'Which area is unavailable during the renovation period?',
        },
        options: [
          { id: 'a', text: '二階[にかい]の学習室[がくしゅうしつ]' },
          { id: 'b', text: '一階[いっかい]の貸出[かしだし]カウンター' },
          { id: 'c', text: '一階[いっかい]奥[おく]の臨時[りんじ]読書[どくしょ]スペース' },
          { id: 'd', text: '子[こ]ども向[む]けの絵本[えほん]コーナー' },
        ],
        correctOptionId: 'a',
        evidenceSpanIds: ['e1', 'e2'],
        explanation: {
          id: 'Hanya ruang belajar di lantai 2 yang ditutup selama penggantian AC; loket peminjaman lantai 1, pojok buku anak, dan ruang baca sementara lantai 1 tetap tersedia.',
          en: 'Only the 2nd-floor study room is closed during the AC work; the 1st-floor desk, children’s corner, and temporary reading space remain open.',
        },
        optionFeedback: {
          a: { id: 'Tepat! Kalimat kedua menyatakan 「二階の学習室は利用できません」.', en: 'Correct! The notice specifies the 2nd-floor study room is closed.' },
          b: { id: 'Loket peminjaman lantai 1 tetap buka seperti biasa (通常どおり開館).', en: 'The 1st-floor lending desk stays open as usual.' },
          c: { id: 'Ruang rapat lantai 1 justru dibuka sebagai pengganti lantai 2.', en: 'The 1st-floor room is specifically opened as a replacement.' },
          d: { id: 'Pojok buku bergambar anak di lantai 1 tetap buka seperti biasa.', en: 'The children’s picture book corner remains open.' },
        },
      },
      {
        id: 'N3-R02-Q2',
        skill: 'inference',
        prompt: 'このお知[し]らせから、静[しず]かに本[ほん]を読[よ]みたい利用者[りようしゃ]が気[き]をつけるべきことは何[なん]だと分[わ]かりますか。',
        promptTranslation: {
          id: 'Dari pengumuman ini, apa yang dapat disimpulkan perlu diperhatikan oleh pengunjung yang ingin membaca dengan tenang?',
          en: 'From this notice, what can be inferred that visitors seeking quiet reading should keep in mind?',
        },
        options: [
          { id: 'a', text: '工事[こうじ]期間中[きかんちゅう]は全館[ぜんかん]休館[きゅうかん]なので、別[べつ]の図書館[としょかん]へ行[い]くしかない。' },
          { id: 'b', text: '本[ほん]を返[かえ]すだけでも必[かなら]ず一階[いっかい]カウンターへ並[なら]ばなければならない。' },
          { id: 'c', text: '午前中[ごぜんちゅう]のほうが静[しず]かなので、朝[あさ]早[はや]く来館[らいかん]するほうがよい。' },
          { id: 'd', text: '午前中[ごぜんちゅう]は工事[こうじ]の音[おと]で落[お]ち着[つ]けない可能性[かのうせい]があるため、午後[ごご]に一階[いっかい]の臨時[りんじ]スペースを使[つか]うとよい。' },
        ],
        correctOptionId: 'd',
        evidenceSpanIds: ['e3', 'e4'],
        explanation: {
          id: 'Karena pagi hari berisiko bising oleh suara renovasi dan lantai 2 tutup, pengunjung yang ingin tenang sebaiknya datang siang/sore hari memakai ruang baca sementara di lantai 1.',
          en: 'Because mornings carry a risk of loud construction noise and the 2nd floor is closed, quiet readers are best served coming in the afternoon to the temporary 1st-floor room.',
        },
        optionFeedback: {
          a: { id: 'Perpustakaan tidak tutup total; lantai 1 tetap buka normal.', en: 'The library is not fully closed; the 1st floor stays open.' },
          b: { id: 'Pengembalian buku bisa lewat kotak luar tanpa perlu masuk gedung (中に入らずに).', en: 'Books can be returned via the outside drop box without entering.' },
          c: { id: 'Terbalik! Pagi hari justru berisiko bising, sehingga disarankan datang SIANG/SORE (午後).', en: 'Reversed! Morning may be noisy, so afternoons are recommended.' },
          d: { id: 'Tepat! Menggabungkan peringatan kebisingan pagi dan pembukaan ruang baca sementara di lantai 1.', en: 'Correct! Combines the morning noise warning with the temporary 1st-floor space.' },
        },
      },
    ],
  },
  {
    id: 'N3-R03',
    genre: 'short',
    format: 'memo',
    unitRange: { from: 'U11', to: 'U16' },
    title: {
      id: 'Memo Serah Terima Tugas Sebelum Dinas Luar',
      en: 'Handover Memo Before a Business Trip',
    },
    subtitle: {
      id: 'Catatan sopan rekan kerja mengenai batasan kewenangan dan permintaan bantuan sementara.',
      en: 'Polite colleague memo outlining temporary coverage requests and decision boundaries.',
    },
    estimatedMinutes: 3,
    documentHeader: {
      badge: '社内[しゃない]メモ',
      from: '企画課[きかくか] 中村[なかむら]',
      to: '伊藤[いとう]さん',
      date: '6月[ろくがつ]18日[じゅうはちにち]',
    },
    blocks: [
      {
        type: 'paragraph',
        id: 'p1',
        spans: [
          {
            text: '伊藤[いとう]さん、いつも助[たす]けていただきありがとうございます。',
          },
          {
            id: 'e1',
            text: '来週[らいしゅう]の大阪[おおさか]出張[しゅっちょう]にあたり、火曜日[かようび]と水曜日[すいようび]の窓口[まどぐち]対応[たいおう]をお願[ねが]いしていただけないでしょうか。',
          },
          {
            text: '担当[たんとう]案件[あんけん]の連絡先[れんらくさき]に関[かん]しては、共有[きょうゆう]フォルダにまとめておきました。',
          },
        ],
        translation: {
          id: 'Pak/Bu Ito, terima kasih selalu membantu saya. Sehubungan dengan perjalanan dinas ke Osaka minggu depan, bolehkah saya meminta bantuan Anda menangani loket/kontak hari Selasa dan Rabu? Mengenai daftar kontak proyek yang saya pegang, sudah saya rangkum di folder bersama.',
          en: 'Ito-san, thank you for always helping me out. On the occasion of my business trip to Osaka next week, could I ask you to cover the inquiry desk on Tuesday and Wednesday? Regarding contact details for my accounts, I have organized them in the shared folder.',
        },
      },
      {
        type: 'paragraph',
        id: 'p2',
        spans: [
          {
            id: 'e2',
            text: '基本[きほん]的[てき]な質問[しつもん]への返答[へんとう]はもちろん、見積[みつも]り書[しょ]の送付[そうふ]もフォルダの雛形[ひながた]を使[つか]って進[すす]めていただいて構[かま]いません。',
          },
          {
            id: 'u1',
            text: 'ただし、特別[とくべつ]な割引[わりびき]の相談[そうだん]については現場[げんば]だけで判断[はんだん]しかねますので',
          },
          {
            id: 'e3',
            text: '、独断[どくだん]で返事[へんじ]をするわけにはいきません。私[わたし]が戻[もど]る木曜日[もくようび]まで待[ま]っていただくよう伝[つた]えてください。',
          },
        ],
        translation: {
          id: 'Menjawab pertanyaan dasar tentu saja boleh, dan pengiriman surat penawaran harga pun silakan dijalankan memakai templat di folder. Akan tetapi, mengenai permintaan diskon khusus, kami sulit memutuskannya di tempat saja, sehingga tidak boleh dijawab secara sepihak. Tolong sampaikan agar menunggu sampai hari Kamis saat saya kembali.',
          en: 'Handling basic inquiries goes without saying, and you may also send out quotes using the template in the folder. However, since we cannot decide on special discount requests on the spot, we cannot answer on our own authority. Please ask clients to wait until Thursday when I return.',
        },
      },
    ],
    glossary: [
      { term: '窓口対応', reading: 'まどぐちたいおう', meaning: { id: 'penanganan kontak/layanan klien', en: 'front-desk / client inquiry handling' } },
      { term: '案件', reading: 'あんけん', meaning: { id: 'proyek; urusan klien', en: 'project; client account' } },
      { term: '見積り書', reading: 'みつもりしょ', meaning: { id: 'surat penawaran harga (quotation)', en: 'price quotation' } },
      { term: '雛形', reading: 'ひながた', meaning: { id: 'templat dokumen', en: 'template' } },
      { term: '独断', reading: 'どくだん', meaning: { id: 'keputusan sepihak tanpa izin', en: 'one’s own arbitrary judgment' } },
    ],
    grammarLinks: [
      {
        objectiveId: 'G112',
        pattern: '〜にあたり',
        note: {
          id: 'Menandai momen khusus menjelang perjalanan dinas minggu depan (出張にあたり).',
          en: 'Marks the formal occasion of the upcoming business trip.',
        },
      },
      {
        objectiveId: 'G108',
        pattern: '〜ていただけないでしょうか',
        note: {
          id: 'Permintaan bantuan kerja yang sangat halus dan profesional kepada rekan.',
          en: 'Makes a highly polite, professional favor request to a colleague.',
        },
      },
      {
        objectiveId: 'G015',
        pattern: '〜に関して',
        note: {
          id: 'Menentukan topik dokumen kontak proyek secara resmi (連絡先に関しては).',
          en: 'Introduces the formal topic of project contact information.',
        },
      },
      {
        objectiveId: 'G074',
        pattern: '〜はもちろん',
        note: {
          id: 'Menyatakan bahwa selain menjawab pertanyaan dasar, mengirim penawaran juga boleh dilakukan.',
          en: 'Adds sending quotes on top of basic inquiries that go without saying.',
        },
      },
      {
        objectiveId: 'G106',
        pattern: '〜ていただく',
        note: {
          id: 'Mengungkapkan izin/permintaan sopan agar rekan menjalankan tugas (進めていただいて).',
          en: 'Humble/polite phrasing for asking a colleague to proceed with tasks.',
        },
      },
      {
        objectiveId: 'G111',
        pattern: '〜かねる',
        note: {
          id: 'Menolak/membatasi secara halus keputusan diskon khusus karena keterbatasan wewenang.',
          en: 'Politely expresses inability to decide on special discounts immediately.',
        },
      },
      {
        objectiveId: 'G048',
        pattern: '〜わけにはいかない',
        note: {
          id: 'Menegaskan batasan tanggung jawab: tidak bisa menjawab sepihak soal diskon khusus.',
          en: 'States a professional boundary against answering unilaterally.',
        },
      },
    ],
    questions: [
      {
        id: 'N3-R03-Q1',
        skill: 'detail',
        prompt: '伊藤[いとう]さんが火曜日[かようび]と水曜日[すいようび]に自分[じぶん]で進[すす]めてもよい仕事[しごと]はどれですか。',
        promptTranslation: {
          id: 'Pekerjaan manakah yang boleh dijalankan sendiri oleh Ito pada hari Selasa dan Rabu?',
          en: 'Which task is Ito allowed to handle independently on Tuesday and Wednesday?',
        },
        options: [
          { id: 'a', text: '特別[とくべつ]な割引[わりびき]の金額[きんがく]を決[き]めること' },
          { id: 'b', text: '大阪[おおさか]へ出張[しゅっちょう]して顧客[こきゃく]に会[あ]うこと' },
          { id: 'c', text: '雛形[ひながた]を使[つか]って見積[みつも]り書[しょ]を送[おく]ること' },
          { id: 'd', text: '木曜日[もくようび]まで一切[いっさい]の返答[へんとう]を止[と]めること' },
        ],
        correctOptionId: 'c',
        evidenceSpanIds: ['e2'],
        explanation: {
          id: 'Ito diizinkan menjawab pertanyaan dasar serta mengirim surat penawaran harga menggunakan templat di folder.',
          en: 'Ito is allowed to answer basic questions and send out quotations using the folder template.',
        },
        optionFeedback: {
          a: { id: 'Diskon khusus tidak boleh diputuskan sendiri; harus menunggu Nakamura kembali hari Kamis.', en: 'Special discounts cannot be decided on the spot and must wait until Thursday.' },
          b: { id: 'Yang berangkat dinas ke Osaka adalah Nakamura, bukan Ito.', en: 'Nakamura is the one going on the business trip, not Ito.' },
          c: { id: 'Tepat! 「見積り書の送付もフォルダの雛形を使って進めていただいて構いません」.', en: 'Correct! Sending quotes with the template is explicitly permitted.' },
          d: { id: 'Pertanyaan dasar tetap harus dijawab; hanya permintaan diskon khusus yang menunggu Kamis.', en: 'Basic inquiries should still be answered; only special discounts wait.' },
        },
      },
      {
        id: 'N3-R03-Q2',
        skill: 'reference',
        prompt: '下線部[かせんぶ]「現場[げんば]だけで判断[はんだん]しかねますので」について、特別[とくべつ]な割引[わりびき]の相談[そうだん]が来[き]たら伊藤[いとう]さんはどうしますか。',
        promptTranslation: {
          id: 'Terkait bagian bergaris bawah, apa yang harus dilakukan Ito jika ada permintaan diskon khusus?',
          en: 'Regarding the underlined portion, what should Ito do if a special discount request comes in?',
        },
        underlineSpanIds: ['u1'],
        options: [
          { id: 'a', text: '大阪[おおさか]にいる中村[なかむら]さんへすぐ電話[でんわ]する。' },
          { id: 'b', text: '独断[どくだん]で答[こた]えず、中村[なかむら]さんが戻[もど]る木曜日[もくようび]まで待[ま]ってもらうよう伝[つた]える。' },
          { id: 'c', text: '雛形[ひながた]どおりに割引[わりびき]を認[みと]める。' },
          { id: 'd', text: 'その場[ば]で割引[わりびき]はできないと断[ことわ]る。' },
        ],
        correctOptionId: 'b',
        evidenceSpanIds: ['u1', 'e3'],
        explanation: {
          id: 'Karena staf operasional tidak dapat memutuskan diskon khusus sendiri (判断しかねる), Ito tidak boleh menjawab sepihak dan harus meminta klien menunggu hingga Kamis saat Nakamura kembali.',
          en: 'Since on-site staff cannot decide special discounts alone, Ito must not answer unilaterally and should ask the client to wait until Thursday when Nakamura returns.',
        },
        optionFeedback: {
          a: { id: 'Memo tidak meminta menelepon Nakamura di Osaka.', en: 'The memo does not ask Ito to call Nakamura in Osaka.' },
          b: { id: 'Tepat! Sesuai kalimat bergaris bawah dan kelanjutannya di e3.', en: 'Correct! Matches the underlined boundary and final instruction.' },
          c: { id: 'Templat hanya untuk penawaran harga standar, bukan diskon khusus.', en: 'The template is for standard quotes, not special discounts.' },
          d: { id: 'Bukan langsung ditolak permanen, melainkan diminta menunggu keputusan hari Kamis.', en: 'It is not an outright refusal; clients are asked to wait until Thursday.' },
        },
      },
    ],
  },
  {
    id: 'N3-R04',
    genre: 'short',
    format: 'notice',
    unitRange: { from: 'U16', to: 'U20' },
    title: {
      id: 'Panduan Penukaran Barang & Pengiriman Ulang Toko Daring',
      en: 'Online Store Exchange & Reshipment Policy',
    },
    subtitle: {
      id: 'Aturan penggantian barang rusak, batas waktu konfirmasi, dan syarat tanpa perlu mengembalikan kotak.',
      en: 'Guidelines for replacing damaged items, confirmation deadlines, and hassle-free returns.',
    },
    estimatedMinutes: 3,
    documentHeader: {
      badge: 'サポート案内[あんない]',
      title: '商品[しょうひん]の破損[はそん]・交換[こうかん]のお手続[てつづ]き',
    },
    blocks: [
      {
        type: 'paragraph',
        id: 'p1',
        spans: [
          {
            id: 'e1',
            text: '届[とど]いた商品[しょうひん]に傷[きず]や破損[はそん]があった場合[ばあい]は、到着[とうちゃく]から七日[なのか]以内[いない]にお問[と]い合[あ]わせフォームよりご連絡[れんらく]願[ねが]います。',
          },
          {
            id: 'e2',
            text: 'その際[さい]、状態[じょうたい]が分[わ]かる写真[しゃしん]を添付[てんぷ]していただくということになっております。写真[しゃしん]の確認[かくにん]が終[お]わり次第[しだい]、新[あたら]しい商品[しょうひん]を無料[むりょう]で発送[はっそう]いたします。',
          },
        ],
        translation: {
          id: 'Jika barang yang tiba memiliki goresan atau kerusakan, mohon hubungi kami melalui formulir kontak dalam 7 hari sejak kedatangan. Pada saat itu, ketentuannya adalah melampirkan foto yang memperlihatkan kondisinya. Begitu pemeriksaan foto selesai, kami akan segera mengirimkan barang baru secara gratis.',
          en: 'If your delivered item arrives scratched or damaged, please contact us via the inquiry form within 7 days of delivery. When doing so, our policy requires attaching a photo showing the condition. As soon as photo verification is complete, we will ship a replacement free of charge.',
        },
      },
      {
        type: 'paragraph',
        id: 'p2',
        spans: [
          {
            id: 'e3',
            text: 'なお、破損[はそん]品[ひん]をこちらへ送[おく]り返[かえ]さずに済[す]みますので、わざわざ梱包[こんぽう]し直[なお]すことはありません。',
          },
          {
            id: 'e4',
            text: 'ただし、連休[れんきゅう]前[まえ]は注文[ちゅうもん]が集中[しゅうちゅう]するため、交換品[こうかんひん]を金曜日[きんようび]までには受[う]け取[と]りたい場合[ばあい]、火曜日[かようび]の夕方[ゆうがた]までにご申請[しんせい]ください。',
          },
        ],
        translation: {
          id: 'Selain itu, Anda tidak perlu repot mengirim balik barang yang rusak ke kami, jadi tidak usah bersusah payah mengemasnya ulang. Namun, karena pesanan menumpuk sebelum libur panjang, jika Anda ingin menerima barang pengganti paling lambat hari Jumat, harap ajukan permohonan sebelum Selasa sore.',
          en: 'Furthermore, you can avoid shipping the damaged item back to us, so there is no need to go out of your way to repack it. However, because orders surge before long holidays, please submit your request by Tuesday evening if you wish to receive the replacement by Friday.',
        },
      },
    ],
    glossary: [
      { term: '破損', reading: 'はそん', meaning: { id: 'kerusakan; pecah/rusak', en: 'damage; breakage' } },
      { term: '添付する', reading: 'てんぷする', meaning: { id: 'melampirkan (file/foto)', en: 'to attach (a photo/file)' } },
      { term: '梱包する', reading: 'こんぽうする', meaning: { id: 'mengemas paket', en: 'to pack / wrap a parcel' } },
      { term: '集中する', reading: 'しゅうちゅうする', meaning: { id: 'menumpuk; terkonsentrasi', en: 'to concentrate / surge' } },
      { term: '申請する', reading: 'しんせいする', meaning: { id: 'mengajukan permohonan', en: 'to apply / submit a request' } },
    ],
    grammarLinks: [
      {
        objectiveId: 'G109',
        pattern: 'お／ご〜願います',
        note: {
          id: 'Ungkapan permohonan tertulis yang sangat formal pada layanan pelanggan (ご連絡願います).',
          en: 'Formal written request expression used in customer support notices.',
        },
      },
      {
        objectiveId: 'G018',
        pattern: '〜ということだ',
        note: {
          id: 'Menjelaskan ketentuan prosedural melampirkan foto kondisi barang.',
          en: 'Clarifies the procedural policy requiring photo attachment.',
        },
      },
      {
        objectiveId: 'G122',
        pattern: '〜次第',
        note: {
          id: 'Menyatakan pengiriman langsung dilakukan segera setelah foto selesai diverifikasi.',
          en: 'Indicates immediate shipment as soon as the photo check finishes.',
        },
      },
      {
        objectiveId: 'G055',
        pattern: '〜ずに済む',
        note: {
          id: 'Menekankan kemudahan: pelanggan bebas dari keharusan mengirim balik barang rusak.',
          en: 'Highlights convenience: customers avoid returning the damaged product.',
        },
      },
      {
        objectiveId: 'G137',
        pattern: '〜ことはない',
        note: {
          id: 'Menenangkan pelanggan bahwa tidak perlu repot mengemas ulang barang rusak.',
          en: 'Reassures customers that there is no need to repack the damaged item.',
        },
      },
      {
        objectiveId: 'G124',
        pattern: '〜までには',
        note: {
          id: 'Menegaskan target batas waktu paling lambat tiba sebelum akhir pekan (金曜日までには).',
          en: 'Emphasizes the latest target arrival deadline before the weekend.',
        },
      },
    ],
    questions: [
      {
        id: 'N3-R04-Q1',
        skill: 'detail',
        prompt: '破損[はそん]した商品[しょうひん]について、購入者[こうにゅうしゃ]がしなければならないことは何[なん]ですか。',
        promptTranslation: {
          id: 'Apa yang harus dilakukan pembeli terkait barang yang rusak?',
          en: 'What must the buyer do regarding a damaged item?',
        },
        options: [
          { id: 'a', text: '届[とど]いてから七日[なのか]以内[いない]に、写真[しゃしん]を添[そ]えてフォームから連絡[れんらく]する。' },
          { id: 'b', text: '破損[はそん]品[ひん]をきれいに入[い]れ直[なお]して店[みせ]へ送[おく]り返[かえ]す。' },
          { id: 'c', text: '新[あたら]しい商品[しょうひん]の送料[そうりょう]を銀行[ぎんこう]で払[はら]う。' },
          { id: 'd', text: '電話[でんわ]で在庫[ざいこ]を確認[かくにん]してから申請[しんせい]する。' },
        ],
        correctOptionId: 'a',
        evidenceSpanIds: ['e1', 'e2', 'e3'],
        explanation: {
          id: 'Pembeli cukup menghubungi lewat formulir kontak disertai foto dalam 7 hari sejak barang tiba; tidak perlu mengirim balik barang rusak dan pengiriman pengganti gratis.',
          en: 'Buyers only need to submit the inquiry form with a photo within 7 days of delivery; no return shipment or shipping fee is needed.',
        },
        optionFeedback: {
          a: { id: 'Tepat! Sesuai kalimat pertama dan kedua: melapor lewat formulir dengan foto dalam 7 hari.', en: 'Correct! Matches sentences 1–2 directly.' },
          b: { id: 'Pengembalian dan pengemasan ulang secara tegas tidak diperlukan (送り返さずに済みます).', en: 'Returning and repacking are explicitly unnecessary.' },
          c: { id: 'Barang pengganti dikirim gratis (無料で発送いたします).', en: 'Replacement shipping is free of charge.' },
          d: { id: 'Prosedur menggunakan formulir kontak daring, bukan telepon.', en: 'The procedure uses the online inquiry form, not phone calls.' },
        },
      },
      {
        id: 'N3-R04-Q2',
        skill: 'inference',
        prompt: '連休[れんきゅう]前[まえ]の交換[こうかん]手続[てつづ]きについて、この案内[あんない]から読[よ]み取[と]れることはどれですか。',
        promptTranslation: {
          id: 'Apa yang dapat disimpulkan dari panduan ini mengenai prosedur penukaran menjelang libur panjang?',
          en: 'What can be inferred from this policy about exchanges right before a long holiday?',
        },
        options: [
          { id: 'a', text: '連休[れんきゅう]前[まえ]は交換[こうかん]の受付[うけつけ]自体[じたい]を停止[ていし]している。' },
          { id: 'b', text: '水曜日[すいようび]以降[いこう]に申請[しんせい]すると、金曜日[きんようび]までに交換品[こうかんひん]が届[とど]かない可能性[かのうせい]が高[たか]い。' },
          { id: 'c', text: '火曜日[かようび]に申請[しんせい]しても、写真[しゃしん]の確認[かくにん]は連休[れんきゅう]後[ご]になる。' },
          { id: 'd', text: '金曜日[きんようび]の夕方[ゆうがた]に申請[しんせい]すれば、当日[とうじつ]に届[とど]く。' },
        ],
        correctOptionId: 'b',
        evidenceSpanIds: ['e4'],
        explanation: {
          id: 'Karena pesanan menumpuk sebelum libur panjang dan batas pengajuan agar sampai Jumat adalah Selasa sore, dapat disimpulkan bahwa pengajuan mulai Rabu berisiko tidak sampai pada hari Jumat.',
          en: 'Because orders surge before holidays and requests must be filed by Tuesday evening for Friday delivery, submitting on Wednesday or later risks missing Friday.',
        },
        optionFeedback: {
          a: { id: 'Penukaran tetap diterima, hanya perlu diajukan lebih awal.', en: 'Exchanges are still accepted; they just need to be requested earlier.' },
          b: { id: 'Tepat! Merupakan simpulan logis dari batas pengajuan Selasa sore untuk penerimaan hari Jumat.', en: 'Correct! Logically follows from the Tuesday evening cutoff for Friday delivery.' },
          c: { id: 'Jika diajukan paling lambat Selasa sore, barang bisa diterima paling lambat Jumat (sebelum libur).', en: 'Submitting by Tuesday evening allows receipt by Friday.' },
          d: { id: 'Hari terbalik: tenggat pengajuan adalah Selasa sore untuk penerimaan hari Jumat.', en: 'The days are reversed: Tuesday evening is the application deadline for Friday delivery.' },
        },
      },
    ],
  },
];
