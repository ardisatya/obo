/** JLPT N3 Reading — Part 2: 5 Medium Passages (中文 · N3-R05 .. N3-R09) */
export const MEDIUM_PASSAGES = [
  {
    id: 'N3-R05',
    genre: 'medium',
    format: 'essay',
    unitRange: { from: 'U01', to: 'U05' },
    title: {
      id: 'Menjauhkan Ponsel Sebelum Tidur dan Perubahan Ritme Pagi',
      en: 'Keeping the Phone Away Before Bed and Changing Morning Rhythms',
    },
    subtitle: {
      id: 'Esai pengalaman pribadi tentang kebiasaan mengecek ponsel malam hari dan dampaknya pada tidur.',
      en: 'Personal essay on late-night phone habits and how changing them restored morning energy.',
    },
    estimatedMinutes: 5,
    documentHeader: {
      badge: 'エッセイ',
      title: '寝[ね]る前[まえ]のスマホをやめてみたら',
    },
    blocks: [
      {
        type: 'paragraph',
        id: 'p1',
        spans: [
          {
            id: 'e1',
            text: '以前[いぜん]の私[わたし]は、布団[ふとん]に入[はい]ってからスマートフォンを見[み]るたびに、ついつい一時間[いちじかん]以上[いじょう]も動画[どうが]やニュースを見[み]続[つづ]けてしまっていた。',
          },
          {
            id: 'e2',
            text: '寝不足[ねぶそく]のせいか、朝[あさ]はいつも頭[あたま]が重[おも]く、大切[たいせつ]な会議[かいぎ]の最中[さいちゅう]にさえ集中[しゅうちゅう]が途切[とぎ]れがちだった。最近[さいきん]は少[すこ]し疲[つか]れ気味[ぎみ]で、休[やす]みの日[ひ]も昼過[ひるす]ぎまで寝[ね]てしまうことが多[おお]かった。',
          },
        ],
        translation: {
          id: 'Dulu, setiap kali saya melihat ponsel setelah masuk ke selimut, tanpa sadar saya terus menonton video atau berita selama lebih dari satu jam. Entah karena kurang tidur, setiap pagi kepala selalu terasa berat dan bahkan di tengah rapat penting pun konsentrasi cenderung mudah buyar. Belakangan saya merasa agak kelelahan, dan di hari libur pun sering tidur sampai lewat tengah hari.',
          en: 'In the past, every time I checked my smartphone after getting into bed, I would unintentionally keep watching videos and news for over an hour. Perhaps due to lack of sleep, my head always felt heavy in the morning and my concentration tended to break even in the middle of important meetings. Lately I felt somewhat fatigued and often slept past noon on days off.',
        },
      },
      {
        type: 'paragraph',
        id: 'p2',
        spans: [
          {
            id: 'e3',
            text: 'このままではよくないと思[おも]い、先月[せんげつ]から充電器[じゅうでんき]を寝室[しんしつ]ではなくリビングに置[お]くことにした。',
          },
          {
            text: '最初[さいしょ]の数日[すうじつ]は、手元[てもと]にスマホがないと落[お]ち着[つ]かず、通知[つうち]が気[き]になってたまらなかった。',
          },
          {
            id: 'e4',
            text: 'しかし、一週間[いっしゅうかん]ほど続[つづ]けると、代[か]わりに紙[かみ]の小説[しょうせつ]を数[すう]ページ読[よ]んでから眠[ねむ]る習慣[しゅうかん]が自然[しぜん]と身[み]についた。',
          },
        ],
        translation: {
          id: 'Merasa kondisi ini tidak baik jika dibiarkan, sejak bulan lalu saya memutuskan menaruh pengisi daya di ruang keluarga, bukan di kamar tidur. Beberapa hari pertama saya merasa gelisah tanpa ponsel di dekat tangan dan sangat penasaran dengan notifikasi. Namun setelah berjalan sekitar satu minggu, sebagai gantinya secara alami terbentuk kebiasaan membaca beberapa halaman novel cetak lalu tidur.',
          en: 'Thinking it was unhealthy to continue like that, I decided last month to place my charger in the living room instead of the bedroom. For the first few days I felt restless without my phone nearby and could not stop wondering about notifications. Yet after about a week, I naturally developed the habit of reading a few pages of a paper novel before falling asleep.',
        },
      },
      {
        type: 'paragraph',
        id: 'p3',
        spans: [
          {
            id: 'e5',
            text: 'そのおかげか、最近[さいきん]は目覚[めざ]まし時計[どけい]が鳴[な]る前[まえ]に自然[しぜん]と目[め]が覚[さ]める日[ひ]が増[ふ]え、朝[あさ]ごはんをゆっくり食[た]べる余裕[よゆう]も生[う]まれた。',
          },
          {
            id: 'u1',
            text: 'たった一[ひと]つの小[ちい]さな配置[はいち]換[が]え',
          },
          {
            text: 'だが、夜[よる]の過[す]ごし方[かた]と朝[あさ]の気分[きぶん]は思[おも]った以上[いじょう]に大[おお]きく変[か]わるものだと実感[じっかん]している。',
          },
        ],
        translation: {
          id: 'Mungkin berkat itu, belakangan ini hari-hari saat saya terbangun secara alami sebelum alarm berbunyi semakin bertambah, dan muncul kelonggaran untuk sarapan dengan tenang. Meski hanyalah satu perubahan penempatan kecil, saya merasakan betul bahwa cara menghabiskan malam dan suasana hati pagi bisa berubah jauh lebih besar dari yang dibayangkan.',
          en: 'Perhaps thanks to that, lately there are more days when I wake up naturally before my alarm rings, giving me time to enjoy breakfast calmly. It is just one small change in placement, yet I truly feel that one’s evening routine and morning mood can transform far more than expected.',
        },
      },
    ],
    glossary: [
      { term: '寝不足', reading: 'ねぶそく', meaning: { id: 'kurang tidur', en: 'lack of sleep' } },
      { term: '途切れる', reading: 'とぎれる', meaning: { id: 'terputus; buyar', en: 'to break off; to be interrupted' } },
      { term: '通知', reading: 'つうち', meaning: { id: 'notifikasi / pemberitahuan', en: 'notification' } },
      { term: '余裕', reading: 'よゆう', meaning: { id: 'kelonggaran waktu/ruang', en: 'margin; room to spare' } },
      { term: '配置換え', reading: 'はいちがえ', meaning: { id: 'perubahan letak/penempatan', en: 'rearrangement; moving placement' } },
      { term: '実感する', reading: 'じっかんする', meaning: { id: 'merasakan secara nyata', en: 'to truly realize / feel firsthand' } },
    ],
    grammarLinks: [
      {
        objectiveId: 'G001',
        pattern: '〜たびに',
        note: {
          id: 'Menunjukkan pola berulang setiap kali melihat ponsel di tempat tidur.',
          en: 'Expresses the repeated pattern every time the author checked their phone in bed.',
        },
      },
      {
        objectiveId: 'G004',
        pattern: '〜最中に',
        note: {
          id: 'Menyoroti buyarnya fokus tepat di tengah rapat penting (会議の最中に).',
          en: 'Highlights losing focus right in the middle of an important meeting.',
        },
      },
      {
        objectiveId: 'G022',
        pattern: '〜がち',
        note: {
          id: 'Menggambarkan kecenderungan negatif: konsentrasi mudah buyar (途切れがち).',
          en: 'Describes a negative tendency: concentration tended to break.',
        },
      },
      {
        objectiveId: 'G023',
        pattern: '〜気味（ぎみ）',
        note: {
          id: 'Menunjukkan gejala ringan kelelahan fisik (少し疲れ気味).',
          en: 'Conveys feeling a slight touch of fatigue.',
        },
      },
      {
        objectiveId: 'G025',
        pattern: '〜せいか',
        note: {
          id: 'Menebak penyebab negatif secara tidak pasti: entah karena kurang tidur.',
          en: 'Speculates on a negative cause: perhaps due to sleep deprivation.',
        },
      },
      {
        objectiveId: 'G028',
        pattern: '〜てたまらない',
        note: {
          id: 'Menekankan rasa penasaran tak tertahankan pada notifikasi ponsel di hari-hari awal.',
          en: 'Emphasizes unbearable curiosity about phone notifications at first.',
        },
      },
      {
        objectiveId: 'G026',
        pattern: '〜おかげか',
        note: {
          id: 'Menebak penyebab hasil positif: mungkin berkat kebiasaan baru tersebut.',
          en: 'Speculates on a positive cause: perhaps thanks to the new routine.',
        },
      },
    ],
    questions: [
      {
        id: 'N3-R05-Q1',
        skill: 'detail',
        prompt: '筆者[ひっしゃ]が充電器[じゅうでんき]をリビングに置[お]くことにした直接[ちょくせつ]のきっかけは何[なん]ですか。',
        promptTranslation: {
          id: 'Apa pemicu langsung penulis memutuskan menaruh pengisi daya di ruang keluarga?',
          en: 'What directly prompted the author to place the charger in the living room?',
        },
        options: [
          { id: 'a', text: '寝室[しんしつ]のコンセントが壊[こわ]れてしまったから' },
          { id: 'b', text: '紙[かみ]の小説[しょうせつ]を毎日[まいにち]一冊[いっさつ]読[よ]み終[お]えたかったから' },
          { id: 'c', text: '目覚[めざ]まし時計[どけい]の音[おと]が小[ちい]さくて聞[き]こえなかったから' },
          { id: 'd', text: '寝[ね]る前[まえ]のスマホのせいで朝[あさ]がつらく、集中[しゅうちゅう]しにくかったから' },
        ],
        correctOptionId: 'd',
        evidenceSpanIds: ['e1', 'e2', 'e3'],
        explanation: {
          id: 'Penulis selalu menghabiskan lebih dari satu jam bermain ponsel di tempat tidur sehingga pagi terasa berat dan sulit fokus saat rapat, lalu memutuskan memindahkan charger.',
          en: 'Late-night phone use left the author heavy-headed and unfocused during meetings, prompting the move of the charger.',
        },
        optionFeedback: {
          a: { id: 'Stopkontak rusak tidak pernah disebut dalam teks.', en: 'A broken outlet is never mentioned.' },
          b: { id: 'Membaca beberapa halaman novel muncul sebagai pengganti sesudahnya, bukan target 1 buku per hari.', en: 'Reading a few pages of a novel came later as a replacement habit.' },
          c: { id: 'Alarm justru disebut berbunyi setelah penulis kini bangun alami lebih dulu.', en: 'The alarm is only mentioned to show the author now wakes before it.' },
          d: { id: 'Tepat! Merangkum paragraf pertama yang menjadi pemicu keputusan di paragraf kedua.', en: 'Correct! Summarizes paragraph 1 leading to the decision in paragraph 2.' },
        },
      },
      {
        id: 'N3-R05-Q2',
        skill: 'reference',
        prompt: '下線部[かせんぶ]「たった一[ひと]つの小[ちい]さな配置[はいち]換[が]え」とは何[なに]を指[さ]していますか。',
        promptTranslation: {
          id: 'Apakah yang dimaksud dengan bagian bergaris bawah "hanya satu perubahan penempatan kecil"?',
          en: 'What does the underlined phrase "just one small change in placement" refer to?',
        },
        options: [
          { id: 'a', text: '布団[ふとん]の位置[いち]をリビングへ移[うつ]したこと' },
          { id: 'b', text: '小説[しょうせつ]の本棚[ほんだな]を寝室[しんしつ]に買[か]い足[た]したこと' },
          { id: 'c', text: 'スマホの充電器[じゅうでんき]を寝室[しんしつ]からリビングへ移[うつ]したこと' },
          { id: 'd', text: '目覚[めざ]まし時計[どけい]を新[あたら]しいものに買[か]い換[か]えたこと' },
        ],
        underlineSpanIds: ['u1'],
        correctOptionId: 'c',
        evidenceSpanIds: ['e3', 'u1'],
        explanation: {
          id: 'Perubahan penempatan kecil yang dilakukan penulis adalah memindahkan charger ponsel dari kamar tidur ke ruang keluarga.',
          en: 'The single small rearrangement refers to moving the smartphone charger from the bedroom to the living room.',
        },
        optionFeedback: {
          a: { id: 'Yang dipindahkan adalah charger ponsel, bukan tempat tidur.', en: 'The charger was moved, not the futon.' },
          b: { id: 'Penulis tidak membeli rak buku baru.', en: 'No new bookshelf is mentioned.' },
          c: { id: 'Tepat! Merujuk langsung pada 「充電器を寝室ではなくリビングに置くことにした」.', en: 'Correct! Directly refers to putting the charger in the living room.' },
          d: { id: 'Jam alarm tidak diganti.', en: 'The alarm clock was not replaced.' },
        },
      },
      {
        id: 'N3-R05-Q3',
        skill: 'match',
        prompt: '筆者[ひっしゃ]の現在[げんざい]の様子[ようす]と合[あ]っているものはどれですか。',
        promptTranslation: {
          id: 'Pernyataan manakah yang sesuai dengan kondisi penulis saat ini?',
          en: 'Which statement matches the author’s current situation?',
        },
        options: [
          { id: 'a', text: '夜[よる]は紙[かみ]の小説[しょうせつ]を少[すこ]し読[よ]み、朝[あさ]は目覚[めざ]めが良[よ]くなった。' },
          { id: 'b', text: '今[いま]でもスマホが手元[てもと]にないと眠[ねむ]れず、落[お]ち着[つ]かない。' },
          { id: 'c', text: '変化[へんか]はほとんど感[かん]じられないが、念[ねん]のため続[つづ]けている。' },
          { id: 'd', text: '一週間[いっしゅうかん]試[ため]したあとで、元[もと]の習慣[しゅうかん]に戻[もど]した。' },
        ],
        correctOptionId: 'a',
        evidenceSpanIds: ['e4', 'e5'],
        explanation: {
          id: 'Setelah seminggu, penulis terbiasa membaca beberapa halaman novel cetak sebelum tidur dan makin sering terbangun alami sebelum alarm dengan waktu luang untuk sarapan.',
          en: 'After a week, the author now reads a few pages of a paper novel and wakes up naturally before the alarm.',
        },
        optionFeedback: {
          a: { id: 'Tepat! Menggabungkan kebiasaan baru (e4) dan kualitas bangun pagi yang membaik (e5).', en: 'Correct! Combines the new reading habit and improved morning wake-up.' },
          b: { id: 'Rasa gelisah itu hanya terjadi pada beberapa hari pertama (最初の数日).', en: 'Restlessness only occurred during the first few days.' },
          c: { id: 'Justru penulis merasakan perubahan yang lebih besar dari dugaan (思った以上に大きく変わる).', en: 'The author felt a much bigger change than expected.' },
          d: { id: 'Penulis tidak kembali ke kebiasaan lama.', en: 'The author did not revert to the old habit.' },
        },
      },
    ],
  },
  {
    id: 'N3-R06',
    genre: 'medium',
    format: 'article',
    unitRange: { from: 'U06', to: 'U10' },
    title: {
      id: 'Kerja Hibrida di Kota Besar: Praktis, tapi Tidak Selalu Mudah',
      en: 'Hybrid Work in Big Cities: Convenient, Yet Not Always Easy',
    },
    subtitle: {
      id: 'Artikel tentang kelebihan kerja dari rumah sekaligus tantangan komunikasi santai antar rekan.',
      en: 'Article examining the benefits of remote work alongside the hidden loss of casual office chats.',
    },
    estimatedMinutes: 5,
    documentHeader: {
      badge: '記事[きじ]',
      title: '在宅[ざいたく]勤務[きんむ]と出社[しゅっしゃ]のバランス',
    },
    blocks: [
      {
        type: 'paragraph',
        id: 'p1',
        spans: [
          {
            id: 'e1',
            text: 'ここ数年[すうねん]、都市部[としぶ]の企業[きぎょう]において、在宅[ざいたく]勤務[きんむ]と出社[しゅっしゃ]を組[く]み合[あ]わせる働[はたら]き方[かた]が急速[きゅうそく]に広[ひろ]がっている。',
          },
          {
            id: 'e2',
            text: '通勤[つうきん]時間[じかん]が短[みじか]くなったものの、自宅[じたく]で働[はたら]けば必[かなら]ず生産性[せいさんせい]が上[あ]がるとは限[かぎ]らないという声[こえ]も多[おお]い。',
          },
        ],
        translation: {
          id: 'Beberapa tahun terakhir, di perusahaan-perusahaan wilayah perkotaan, cara kerja yang menggabungkan kerja dari rumah dan masuk kantor menyebar dengan cepat. Meskipun waktu komuter berkurang, banyak juga pendapat bahwa bekerja di rumah belum tentu selalu menaikkan produktivitas.',
          en: 'In recent years, among urban companies, working styles combining remote work and office attendance have spread rapidly. Although commuting time has decreased, many note that working from home does not necessarily guarantee higher productivity.',
        },
      },
      {
        type: 'paragraph',
        id: 'p2',
        spans: [
          {
            id: 'e3',
            text: 'オンライン会議[かいぎ]を通[つう]じて必要[ひつよう]な報告[ほうこく]は問題[もんだい]なくできるが、席[せき]の近[ちか]くでちょっと質問[しつもん]したり、雑談[ざつだん]から新[あたら]しいアイデアが生[う]まれたりする機会[きかい]が減[へ]ったためだ。',
          },
          {
            id: 'e4',
            text: '特[とく]に新入[しんにゅう]社員[しゃいん]にとっては、先輩[せんぱい]の忙[いそが]しさが画面[がめん]越[ご]しに見[み]えにくく、相手[あいて]に対[たい]して遠慮[えんりょ]して相談[そうだん]しづらいという課題[かだい]がある。',
          },
        ],
        translation: {
          id: 'Sebab meski laporan yang diperlukan bisa berjalan tanpa masalah lewat rapat daring, kesempatan untuk bertanya singkat di dekat meja atau melahirkan ide baru dari obrolan santai menjadi berkurang. Khususnya bagi karyawan baru, tingkat kesibukan senior sulit terlihat lewat layar sehingga mereka cenderung sungkan dan sulit berkonsultasi kepada lawan bicara.',
          en: 'This is because while required reports go smoothly through online meetings, opportunities to ask a quick question near one’s desk or spark new ideas through casual chat have shrunk. Especially for new employees, a senior’s workload is hard to gauge through a screen, making them hesitate and find it hard to reach out.',
        },
      },
      {
        type: 'paragraph',
        id: 'p3',
        spans: [
          {
            id: 'e5',
            text: 'そこで最近[さいきん]は、個人[こじん]で集中[しゅうちゅう]する作業[さぎょう]は自宅[じたく]で行[おこな]い、チームでの議論[ぎろん]や相談[そうだん]は出社日[しゅっしゃび]にまとめる企業[きぎょう]が増[ふ]えている。',
          },
          {
            id: 'e6',
            text: '場所[ばしょ]そのものより、仕事[しごと]の内容[ないよう]に合[あ]わせて働[はたら]く環境[かんきょう]を選[えら]ぶ工夫[くふう]が求[もと]められている。',
          },
        ],
        translation: {
          id: 'Karena itu belakangan ini makin banyak perusahaan yang memisahkan: pekerjaan fokus individu dilakukan di rumah, sedangkan diskusi dan konsultasi tim dikumpulkan pada hari masuk kantor. Dibanding tempatnya itu sendiri, kreativitas memilih lingkungan kerja sesuai sifat tugaslah yang kini dibutuhkan.',
          en: 'Therefore, more companies lately assign solo focus tasks to home days while grouping team discussions and consultations on in-office days. More than the location itself, tailoring the work environment to the nature of the task is what is needed.',
        },
      },
    ],
    glossary: [
      { term: '急速に', reading: 'きゅうそくに', meaning: { id: 'dengan cepat / pesat', en: 'rapidly' } },
      { term: '生産性', reading: 'せいさんせい', meaning: { id: 'produktivitas', en: 'productivity' } },
      { term: '雑談', reading: 'ざつだん', meaning: { id: 'obrolan ringan / santai', en: 'casual small talk' } },
      { term: '画面越し', reading: 'がめんごし', meaning: { id: 'melalui/di balik layar', en: 'through a screen' } },
      { term: '遠慮する', reading: 'えんりょする', meaning: { id: 'sungkan; menahan diri', en: 'to hold back / hesitate politely' } },
      { term: '議論', reading: 'ぎろん', meaning: { id: 'diskusi; perdebatan konstruktif', en: 'discussion' } },
    ],
    grammarLinks: [
      {
        objectiveId: 'G070',
        pattern: '〜において',
        note: {
          id: 'Menentukan ranah formal tempat tren berlangsung (都市部の企業において).',
          en: 'Specifies the formal domain where the trend occurs (urban companies).',
        },
      },
      {
        objectiveId: 'G057',
        pattern: '〜ものの',
        note: {
          id: 'Kontras tertulis: meski waktu komuter berkurang, tetap ada sisi yang tak sesederhana itu.',
          en: 'Written concession: although commuting dropped, challenges remain.',
        },
      },
      {
        objectiveId: 'G047',
        pattern: '〜とは限らない',
        note: {
          id: 'Menolak generalisasi mutlak: kerja di rumah belum tentu selalu lebih produktif.',
          en: 'Rejects an absolute generalization: remote work does not always boost productivity.',
        },
      },
      {
        objectiveId: 'G065',
        pattern: '〜を通じて',
        note: {
          id: 'Menunjukkan sarana media komunikasi (オンライン会議を通じて).',
          en: 'Marks the medium used for reporting (through online meetings).',
        },
      },
      {
        objectiveId: 'G013',
        pattern: '〜にとって',
        note: {
          id: 'Menyoroti sudut pandang khusus karyawan baru (新入社員にとっては).',
          en: 'Highlights the specific perspective of new employees.',
        },
      },
      {
        objectiveId: 'G014',
        pattern: '〜に対して',
        note: {
          id: 'Menunjukkan arah sikap sungkan kepada rekan/senior (相手に対して).',
          en: 'Marks the target of hesitation toward coworkers/seniors.',
        },
      },
      {
        objectiveId: 'G085',
        pattern: '〜づらい',
        note: {
          id: 'Menyatakan kesulitan psikologis untuk berkonsultasi (相談しづらい).',
          en: 'Expresses psychological difficulty in reaching out for advice.',
        },
      },
    ],
    questions: [
      {
        id: 'N3-R06-Q1',
        skill: 'detail',
        prompt: '在宅[ざいたく]勤務[きんむ]で生産性[せいさんせい]が必[かなら]ずしも上[あ]がらない理由[りゆう]として挙[あ]げられているのはどれですか。',
        promptTranslation: {
          id: 'Manakah yang disebut sebagai alasan mengapa kerja dari rumah belum tentu menaikkan produktivitas?',
          en: 'Which is cited as a reason why remote work does not always raise productivity?',
        },
        options: [
          { id: 'a', text: 'オンライン会議[かいぎ]では必要[ひつよう]な報告[ほうこく]が全[まった]くできないから' },
          { id: 'b', text: '気軽[きがる]な質問[しつもん]や雑談[ざつだん]の機会[きかい]が減[へ]ったから' },
          { id: 'c', text: '自宅[じたく]のほうが通勤[つうきん]時間[じかん]が長[なが]くなるから' },
          { id: 'd', text: '新入[しんにゅう]社員[しゃいん]が会議[かいぎ]に参加[さんか]できなくなったから' },
        ],
        correctOptionId: 'b',
        evidenceSpanIds: ['e2', 'e3'],
        explanation: {
          id: 'Paragraf kedua menjelaskan bahwa laporan daring memang lancar, tetapi kesempatan bertanya santai di dekat meja dan obrolan ringan yang memicu ide baru berkurang.',
          en: 'Paragraph 2 explains that while online reports work fine, quick desk questions and idea-sparking small talk declined.',
        },
        optionFeedback: {
          a: { id: 'Sebaliknya, laporan lewat rapat daring disebut berjalan tanpa masalah (問題なくできる).', en: 'On the contrary, online reporting is said to go smoothly.' },
          b: { id: 'Tepat! Merangkum langsung kalimat pertama paragraf kedua.', en: 'Correct! Directly matches the first sentence of paragraph 2.' },
          c: { id: 'Kerja di rumah justru memperpendek waktu komuter.', en: 'Working from home reduces commuting time.' },
          d: { id: 'Karyawan baru kesulitan melihat kesibukan senior saat ingin berkonsultasi, bukan dilarang ikut rapat.', en: 'New hires struggle with gauging when to consult, not meeting access.' },
        },
      },
      {
        id: 'N3-R06-Q2',
        skill: 'inference',
        prompt: '在宅[ざいたく]勤務[きんむ]において、特[とく]に新入[しんにゅう]社員[しゃいん]が困[こま]りやすいのはなぜだと考[かんが]えられますか。',
        promptTranslation: {
          id: 'Mengapa khususnya karyawan baru mudah mengalami kesulitan dalam kerja jarak jauh?',
          en: 'Why can it be inferred that new employees in particular struggle with remote work?',
        },
        options: [
          { id: 'a', text: 'オンライン会議[かいぎ]の操作[そうさ]方法[ほうほう]を全[まった]く教[おそ]わっていないから' },
          { id: 'b', text: '個人[こじん]の集中[しゅうちゅう]作業[さぎょう]を任[まか]されすぎるから' },
          { id: 'c', text: '出社日[しゅっしゃび]に雑談[ざつだん]することが禁止[きんし]されているから' },
          { id: 'd', text: '先輩[せんぱい]の忙[いそが]しさが分[わ]かりにくく、声[こえ]をかけるタイミングをつかみにくいから' },
        ],
        correctOptionId: 'd',
        evidenceSpanIds: ['e4'],
        explanation: {
          id: 'Karena lewat layar sulit melihat seberapa sibuk senior, karyawan baru merasa sungkan dan sulit memperkirakan momen tepat untuk bertanya atau berkonsultasi.',
          en: 'Because a senior’s busyness is hard to gauge through a screen, new hires hesitate and struggle to judge when it is okay to ask.',
        },
        optionFeedback: {
          a: { id: 'Cara mengoperasikan rapat daring tidak pernah disebut sebagai kendala.', en: 'Software operation is never cited as the issue.' },
          b: { id: 'Teks tidak menyebut beban tugas individu terlalu banyak.', en: 'Excessive solo workload is not mentioned.' },
          c: { id: 'Obrolan santai tidak dilarang, justru dipandang bermanfaat.', en: 'Small talk is valued, not forbidden.' },
          d: { id: 'Tepat! Merangkum langsung penyebab rasa sungkan karyawan baru pada e4.', en: 'Correct! Accurately captures why new hires hesitate in e4.' },
        },
      },
      {
        id: 'N3-R06-Q3',
        skill: 'main-idea',
        prompt: 'この記事[きじ]で筆者[ひっしゃ]が最[もっと]も言[い]いたいことは何[なん]ですか。',
        promptTranslation: {
          id: 'Apa gagasan utama yang paling ingin disampaikan penulis dalam artikel ini?',
          en: 'What is the main point the author wants to convey in this article?',
        },
        options: [
          { id: 'a', text: '仕事[しごと]の内容[ないよう]に応[おう]じて働[はたら]く場所[ばしょ]を使[つか]い分[わ]けることが大切[たいせつ]だ。' },
          { id: 'b', text: '在宅[ざいたく]勤務[きんむ]は欠点[けってん]が多[おお]いのでやめるべきだ。' },
          { id: 'c', text: '雑談[ざつだん]は仕事[しごと]の邪魔[じゃま]になるので減[へ]らしたほうがよい。' },
          { id: 'd', text: '通勤[つうきん]時間[じかん]さえ短[みじか]くなれば、職場[しょくば]の課題[かだい]はすべて解決[かいけつ]する。' },
        ],
        correctOptionId: 'a',
        evidenceSpanIds: ['e5', 'e6'],
        explanation: {
          id: 'Kalimat penutup merangkum tesis utama: yang paling dibutuhkan adalah memilih lingkungan kerja sesuai isi pekerjaan, bukan memperdebatkan tempatnya semata.',
          en: 'The closing sentence states the main takeaway: choosing the right environment for each task matters most.',
        },
        optionFeedback: {
          a: { id: 'Tepat! Parafrase langsung dari kalimat terakhir artikel.', en: 'Correct! Directly paraphrases the concluding statement.' },
          b: { id: 'Terlalu ekstrem; penulis mendukung pemaduan bijak, bukan penghapusan WFH.', en: 'Too extreme; the author favors smart balance, not abolishing remote work.' },
          c: { id: 'Obrolan santai justru disebut sumber ide baru.', en: 'Small talk is praised as a source of new ideas.' },
          d: { id: 'Bertentangan dengan paragraf 1 bahwa komuter pendek belum tentu menaikkan produktivitas.', en: 'Contradicts paragraph 1.' },
        },
      },
    ],
  },
  {
    id: 'N3-R07',
    genre: 'medium',
    format: 'essay',
    unitRange: { from: 'U05', to: 'U12' },
    title: {
      id: 'Daya Tarik Kota Pelabuhan Kecil bagi Wisatawan Santai',
      en: 'The Quiet Appeal of a Small Port Town for Slow Travelers',
    },
    subtitle: {
      id: 'Esai perjalanan mengenai perkembangan kota wisata berbasis pengalaman lokal.',
      en: 'Travel essay describing how a small coastal town grew by focusing on authentic local walks.',
    },
    estimatedMinutes: 5,
    documentHeader: {
      badge: 'エッセイ',
      title: '急[いそ]がない旅[たび]に似合[にあ]う港町[みなとまち]',
    },
    blocks: [
      {
        type: 'paragraph',
        id: 'p1',
        spans: [
          {
            id: 'e1',
            text: '先日[せんじつ]訪[おとず]れた南[みなみ]の港町[みなとまち]は、派手[はで]なテーマパークこそないが、静[しず]かに街[まち]を歩[ある]きたい人[ひと]向[む]きの場所[ばしょ]だった。',
          },
          {
            id: 'e2',
            text: '大都市[だいとし]の観光地[かんこうち]に比[くら]べて人通[ひとどお]りは少[すく]ないが、古[ふる]い商店街[しょうてんがい]を中心[ちゅうしん]に、地元[じもと]の食材[しょくざい]を使[つか]ったカフェや小[ちい]さな工房[こうぼう]が並[なら]んでいる。',
          },
        ],
        translation: {
          id: 'Kota pelabuhan di selatan yang saya kunjungi beberapa hari lalu memang tidak memiliki taman hiburan megah, tetapi sangat cocok bagi orang yang ingin berjalan santai menyusuri kota. Dibanding destinasi wisata kota besar lalu-lalang orang lebih sedikit, namun berpusat di distrik pertokoan tua berjajar kafe berbahan lokal dan sanggar kerajinan kecil.',
          en: 'The southern port town I visited recently has no flashy theme park, yet it is naturally suited for people who want to stroll quietly. Compared with big-city tourist hubs, foot traffic is light, while cafes using local ingredients and small craft studios line the old shopping arcade at its center.',
        },
      },
      {
        type: 'paragraph',
        id: 'p2',
        spans: [
          {
            id: 'e3',
            text: '町[まち]の観光[かんこう]協会[きょうかい]がSNSで路地[ろじ]の魅力[みりょく]を発信[はっしん]し始[はじ]めたことにつれて、週末[しゅうまつ]に一人[ひとり]で訪[おとず]れる旅行者[りょこうしゃ]が少[すこ]しずつ増[ふ]えてきたという。',
          },
          {
            id: 'u1',
            text: '長年[ながねん]漁業[ぎょぎょう]で栄[さか]えてきた町[まち]だけあって',
          },
          {
            id: 'e4',
            text: '、朝市[あさいち]で食[た]べる焼[や]き魚[ざかな]定食[ていしょく]の味[あじ]は格別[かくべつ]だった。期待[きたい]していただけに、海[うみ]の幸[さち]の新鮮[しんせん]さには大[おお]きく満足[まんぞく]した。',
          },
        ],
        translation: {
          id: 'Kabarnya, seiring asosiasi pariwisata kota mulai membagikan pesona gang-gang kecil di media sosial, wisatawan solo yang datang di akhir pekan bertambah sedikit demi sedikit. Sesuai reputasinya sebagai kota yang lama makmur dari perikanan, rasa paket ikan bakar di pasar pagi benar-benar istimewa. Justru karena sudah sangat menantikannya, kesegaran hasil lautnya benar-benar memuaskan.',
          en: 'As the town’s tourism association began sharing the charm of its backstreets on social media, solo weekend travelers have gradually increased. True to a town that has thrived on fishing for decades, the grilled fish set meal at the morning market tasted extraordinary. Precisely because my expectations were high, the freshness of the seafood deeply satisfied me.',
        },
      },
      {
        type: 'paragraph',
        id: 'p3',
        spans: [
          {
            text: '有名[ゆうめい]な観光地[かんこうち]を次々[つぎつぎ]と回[まわ]る旅[たび]も楽[たの]しいが、時計[とけい]を見[み]ずに海辺[うみべ]の風[かぜ]を感[かん]じながら、',
          },
          {
            id: 'e5',
            text: '店[みせ]の人[ひと]とゆっくり話[はな]しながら過[す]ごす時間[じかん]こそ、この町[まち]の一番[いちばん]の魅力[みりょく]だと感[かん]じた。次[つぎ]の休[やす]みにも、また必[かなら]ず訪[おとず]れたいと思[おも]っている。',
          },
        ],
        translation: {
          id: 'Perjalanan mengunjungi tempat wisata terkenal satu per satu memang menyenangkan, tetapi tanpa melirik jam sambil merasakan angin tepi laut, waktu yang dihabiskan berbincang santai dengan pemilik toko itulah yang saya rasa menjadi daya tarik utama kota ini. Pada liburan berikutnya pun saya pasti ingin berkunjung kembali.',
          en: 'Hopping between famous landmarks is fun too, yet without checking the clock while feeling the sea breeze, spending unhurried time chatting with shopkeepers felt like this town’s greatest charm. On my next vacation, I definitely want to visit again.',
        },
      },
    ],
    glossary: [
      { term: '人通り', reading: 'ひとどおり', meaning: { id: 'lalu-lalang pejalan kaki', en: 'pedestrian foot traffic' } },
      { term: '商店街', reading: 'しょうてんがい', meaning: { id: 'distrik / lorong pertokoan lokal', en: 'local shopping street' } },
      { term: '工房', reading: 'こうぼう', meaning: { id: 'sanggar / bengkel kerajinan', en: 'craft workshop / studio' } },
      { term: '朝市', reading: 'あさいち', meaning: { id: 'pasar pagi', en: 'morning market' } },
      { term: '海の幸', reading: 'うみのさち', meaning: { id: 'hasil laut segar', en: 'bounty of the sea; fresh seafood' } },
      { term: '格別', reading: 'かくべつ', meaning: { id: 'istimewa; luar biasa', en: 'exceptional; special' } },
    ],
    grammarLinks: [
      {
        objectiveId: 'G034',
        pattern: '〜向き（むき）',
        note: {
          id: 'Menyatakan kecocokan alami kota ini bagi wisatawan yang suka berjalan santai.',
          en: 'Expresses natural suitability for travelers who enjoy quiet walks.',
        },
      },
      {
        objectiveId: 'G083',
        pattern: '〜に比べて',
        note: {
          id: 'Membandingkan suasana tenang kota pelabuhan dengan destinasi wisata kota besar.',
          en: 'Compares the quiet port town with bustling major-city destinations.',
        },
      },
      {
        objectiveId: 'G068',
        pattern: '〜を中心に（して）',
        note: {
          id: 'Menunjukkan distrik pertokoan tua sebagai titik pusat area kafe dan sanggar.',
          en: 'Shows the old shopping arcade as the geographic center of local shops.',
        },
      },
      {
        objectiveId: 'G078',
        pattern: '〜につれて',
        note: {
          id: 'Menunjukkan peningkatan bertahap jumlah wisatawan seiring promosi media sosial.',
          en: 'Expresses gradual growth in visitors alongside social media outreach.',
        },
      },
      {
        objectiveId: 'G090',
        pattern: '〜だけあって',
        note: {
          id: 'Pujian yang wajar & sesuai reputasi: sebagai kota nelayan lama, ikannya istimewa.',
          en: 'Gives well-earned praise: true to its fishing heritage, the fish meal was exceptional.',
        },
      },
      {
        objectiveId: 'G091',
        pattern: '〜だけに',
        note: {
          id: 'Menekankan kepuasan mendalam sebanding dengan ekspektasi awal (期待していただけに).',
          en: 'Emphasizes satisfaction heightened by prior anticipation.',
        },
      },
      {
        objectiveId: 'G119',
        pattern: '〜こそ',
        note: {
          id: 'Menyoroti secara tegas daya tarik paling utama kota pelabuhan ini.',
          en: 'Emphatically singles out the town’s foremost charm.',
        },
      },
    ],
    questions: [
      {
        id: 'N3-R07-Q1',
        skill: 'detail',
        prompt: 'この港町[みなとまち]に一人[ひとり]旅[たび]の客[きゃく]が増[ふ]えてきたきっかけは何[なん]ですか。',
        promptTranslation: {
          id: 'Apa pemicu bertambahnya wisatawan solo ke kota pelabuhan ini?',
          en: 'What sparked the increase in solo travelers visiting this port town?',
        },
        options: [
          { id: 'a', text: '大[おお]きなテーマパークが新[あたら]しくオープンしたこと' },
          { id: 'b', text: '新幹線[しんかんせん]の駅[えき]が商店街[しょうてんがい]のすぐ横[よこ]にできたこと' },
          { id: 'c', text: '観光[かんこう]協会[きょうかい]がSNSで路地[ろじ]の魅力[みりょく]を紹介[しょうかい]し始[はじ]めたこと' },
          { id: 'd', text: '朝市[あさいち]の定食[ていしょく]が無料[むりょう]で配[くば]られたこと' },
        ],
        correctOptionId: 'c',
        evidenceSpanIds: ['e3'],
        explanation: {
          id: 'Paragraf kedua menyebut wisatawan solo bertambah bertahap seiring asosiasi pariwisata mempromosikan pesona gang-gang kecil lewat media sosial.',
          en: 'Paragraph 2 credits the tourism association sharing backstreet charm on social media.',
        },
        optionFeedback: {
          a: { id: 'Paragraf 1 justru menegaskan kota ini TIDAK punya taman hiburan megah.', en: 'Paragraph 1 explicitly states there is no flashy theme park.' },
          b: { id: 'Stasiun Shinkansen tidak disebut dalam esai.', en: 'A Shinkansen station is never mentioned.' },
          c: { id: 'Tepat! Sesuai kalimat pertama paragraf kedua.', en: 'Correct! Matches paragraph 2 directly.' },
          d: { id: 'Ikan bakar di pasar pagi sangat lezat, bukan dibagikan gratis.', en: 'The fish meal was delicious, not free.' },
        },
      },
      {
        id: 'N3-R07-Q2',
        skill: 'reference',
        prompt: '下線部[かせんぶ]「長年[ながねん]漁業[ぎょぎょう]で栄[さか]えてきた町[まち]だけあって」が示[しめ]しているのはどんなことですか。',
        promptTranslation: {
          id: 'Apa yang ditunjukkan oleh bagian bergaris bawah "sesuai reputasinya sebagai kota yang lama makmur dari perikanan"?',
          en: 'What does the underlined phrase "true to a town that has long thrived on fishing" imply?',
        },
        underlineSpanIds: ['u1'],
        options: [
          { id: 'a', text: '有名[ゆうめい]な料理人[りょうりにん]が都会[とかい]から移住[いじゅう]してきたこと' },
          { id: 'b', text: '観光客[かんこうきゃく]向[む]けに高価[こうか]な魚[さかな]を輸入[ゆにゅう]していること' },
          { id: 'c', text: '夜[よる]おそくまで朝市[あさいち]が営業[えいぎょう]していること' },
          { id: 'd', text: '漁業[ぎょぎょう]の歴史[れきし]がある町[まち]にふさわしく、新鮮[しんせん]でおいしい魚[さかな]が食[た]べられたこと' },
        ],
        correctOptionId: 'd',
        evidenceSpanIds: ['u1', 'e4'],
        explanation: {
          id: 'Pola 「〜だけあって」 menunjukkan pujian yang wajar dan sesuai latar belakang: karena sejarah perikanannya yang panjang, hidangan ikan bakarnya memang sangat segar dan istimewa.',
          en: 'The pattern 〜だけあって expresses well-earned praise: befitting its fishing heritage, the fresh fish meal was truly delicious.',
        },
        optionFeedback: {
          a: { id: 'Koki dari kota besar tidak disebut.', en: 'Famous chefs moving from cities are not mentioned.' },
          b: { id: 'Bahan makanan di kota ini adalah bahan lokal (地元の食材), bukan impor.', en: 'The town uses local ingredients, not imported fish.' },
          c: { id: 'Pasar pagi (朝市) buka di pagi hari, bukan larut malam.', en: 'It is a morning market, not a late-night venue.' },
          d: { id: 'Tepat! Menjelaskan makna pujian 「〜だけあって」 yang menghubungkan sejarah kota dengan kualitas ikannya.', en: 'Correct! Captures the exact nuance of 〜だけあって.' },
        },
      },
      {
        id: 'N3-R07-Q3',
        skill: 'main-idea',
        prompt: '筆者[ひっしゃ]がこの町[まち]の一番[いちばん]の魅力[みりょく]だと感[かん]じたのは何[なん]ですか。',
        promptTranslation: {
          id: 'Apa yang dirasakan penulis sebagai daya tarik paling utama kota ini?',
          en: 'What did the author feel was the town’s greatest charm?',
        },
        options: [
          { id: 'a', text: '短[みじか]い時間[じかん]で有名[ゆうめい]な名所[めいしょ]をたくさん回[まわ]れること' },
          { id: 'b', text: '店[みせ]の人[ひと]とゆっくり話[はな]しながら穏[おだ]やかに過[す]ごせること' },
          { id: 'c', text: 'SNSに載[の]せる写真[しゃしん]がたくさん撮[と]れること' },
          { id: 'd', text: 'お土産[みやげ]の値段[ねだん]がどこよりも安[やす]いこと' },
        ],
        correctOptionId: 'b',
        evidenceSpanIds: ['e5'],
        explanation: {
          id: 'Kalimat penutup dengan tegas menyoroti dengan 「〜こそ」 bahwa waktu berbincang santai bersama pemilik toko adalah daya tarik nomor satu.',
          en: 'The final sentence emphasizes with 〜こそ that unhurried conversations with shopkeepers are the town’s top charm.',
        },
        optionFeedback: {
          a: { id: 'Itu justru jenis wisata pembanding, bukan daya tarik utama kota pelabuhan ini.', en: 'That is the contrasting travel style, not this town’s main appeal.' },
          b: { id: 'Tepat! Sesuai kalimat terakhir 「店の人とゆっくり話しながら過ごす時間こそ、この町の一番の魅力」.', en: 'Correct! Matches the final sentence directly.' },
          c: { id: 'Media sosial hanya disebut sebagai cara asosiasi wisata memperkenalkan kota.', en: 'Social media was only mentioned as the tourism association’s outreach channel.' },
          d: { id: 'Harga suvenir tidak dibahas.', en: 'Souvenir prices are not discussed.' },
        },
      },
    ],
  },
  {
    id: 'N3-R08',
    genre: 'medium',
    format: 'article',
    unitRange: { from: 'U11', to: 'U15' },
    title: {
      id: 'Aplikasi Terjemahan Canggih dan Makna Belajar Bahasa Asing',
      en: 'Advanced Translation Apps and Why Learning Languages Still Matters',
    },
    subtitle: {
      id: 'Artikel tentang dua sisi teknologi terjemahan otomatis dalam komunikasi lintas budaya.',
      en: 'Article weighing the convenience of instant translation against subtle nuance and human trust.',
    },
    estimatedMinutes: 5,
    documentHeader: {
      badge: 'コラム',
      title: '翻訳[ほんやく]アプリ時代[じだい]の語学[ごがく]学習[がくしゅう]',
    },
    blocks: [
      {
        type: 'paragraph',
        id: 'p1',
        spans: [
          {
            id: 'e1',
            text: '現在[げんざい]の翻訳[ほんやく]アプリは、文字[もじ]だけでなく音声[おんせい]や看板[かんばん]の写真[しゃしん]まで瞬時[しゅんじ]に訳[やく]してくれる。今後[こんご]も精度[せいど]はますます高[たか]まるにちがいない。',
          },
          {
            id: 'e2',
            text: '海外[かいがい]旅行[りょこう]や簡単[かんたん]な案内[あんない]で非常[ひじょう]に役[やく]に立[た]つ一方[いっぽう]で、言葉[ことば]の細[こま]かいニュアンスまでは十分[じゅうぶん]に伝[つた]わらないこともある。',
          },
        ],
        translation: {
          id: 'Aplikasi terjemahan masa kini tidak hanya menerjemahkan tulisan, tetapi juga suara hingga foto papan petunjuk dalam sekejap. Ke depan akurasinya pasti akan semakin meningkat. Di satu sisi sangat membantu saat wisata luar negeri atau panduan sederhana, namun di sisi lain nuansa halus bahasa terkadang tidak tersampaikan dengan utuh.',
          en: 'Modern translation apps instantly translate not only text, but also speech and photos of signs. Their accuracy will undoubtedly keep improving. While they are enormously helpful for overseas travel and simple guidance, on the other hand subtle linguistic nuances sometimes fail to come across fully.',
        },
      },
      {
        type: 'paragraph',
        id: 'p2',
        spans: [
          {
            id: 'e3',
            text: '特[とく]にビジネス交渉[こうしょう]や友人[ゆうじん]との深[ふか]い会話[かいわ]では、相手[あいて]の表情[ひょうじょう]や声[こえ]の調子[ちょうし]に合[あ]わせて表現[ひょうげん]を選[えら]ぶ必要[ひつよう]があり、機械[きかい]訳[やく]だけでは誤解[ごかい]が生[しょう]じ得[う]る。',
          },
          {
            id: 'e4',
            text: '便利[べんり]である反面[はんめん]、自分[じぶん]の言葉[ことば]で考[かんが]えて伝[つた]える力[ちから]を磨[みが]く機会[きかい]が減[へ]るという指摘[してき]もある。',
          },
        ],
        translation: {
          id: 'Khususnya dalam negosiasi bisnis atau percakapan mendalam bersama teman, kita perlu memilih ungkapan sesuai ekspresi wajah dan nada suara lawan bicara, sehingga terjemahan mesin saja berpotensi menimbulkan salah paham. Di balik kepraktisannya, ada pula sorotan bahwa kesempatan mengasah kemampuan berpikir dan menyampaikan dengan kata-kata sendiri jadi berkurang.',
          en: 'Especially in business negotiations or deep conversations with friends, one must choose expressions suited to the other person’s facial expression and tone of voice, so machine translation alone can cause misunderstandings. Alongside its convenience, some point out that opportunities to hone the skill of thinking and speaking in one’s own words are shrinking.',
        },
      },
      {
        type: 'paragraph',
        id: 'p3',
        spans: [
          {
            id: 'e5',
            text: 'だからこそ、技術[ぎじゅつ]に任[まか]せきりにせず、翻訳[ほんやく]アプリを補助[ほじょ]ツールとして上手[じょうず]に活用[かつよう]しつつ、相手[あいて]の文化[ぶんか]や言葉[ことば]を自分[じぶん]でも学[まな]ぶことだ。その姿勢[しせい]はこれからも価値[かち]を失[うしな]わないだろう。',
          },
        ],
        translation: {
          id: 'Justru karena itulah, kita sebaiknya tidak menyerahkan segalanya pada teknologi, melainkan sambil memanfaatkan aplikasi terjemahan secara cerdas sebagai alat bantu, tetap mempelajari sendiri budaya dan bahasa lawan bicara. Sikap itu niscaya tidak akan kehilangan nilainya di masa depan.',
          en: 'Precisely for that reason, rather than leaving everything to technology, we should skillfully use translation apps as a supporting tool while learning the other person’s language and culture ourselves. That attitude will surely never lose its value.',
        },
      },
    ],
    glossary: [
      { term: '瞬時に', reading: 'しゅんじに', meaning: { id: 'dalam sekejap; seketika', en: 'instantly; in a flash' } },
      { term: '精度', reading: 'せいど', meaning: { id: 'akurasi; ketepatan', en: 'accuracy; precision' } },
      { term: '交渉', reading: 'こうしょう', meaning: { id: 'negosiasi', en: 'negotiation' } },
      { term: '指摘', reading: 'してき', meaning: { id: 'catatan kritis; sorotan', en: 'pointing out; critique' } },
      { term: '補助ツール', reading: 'ほじょツール', meaning: { id: 'alat bantu pendukung', en: 'supporting tool' } },
    ],
    grammarLinks: [
      {
        objectiveId: 'G071',
        pattern: '〜だけでなく',
        note: {
          id: 'Menambahkan fitur suara dan foto di luar terjemahan teks biasa.',
          en: 'Adds speech and sign photos beyond standard text translation.',
        },
      },
      {
        objectiveId: 'G045',
        pattern: '〜にちがいない',
        note: {
          id: 'Menyatakan keyakinan kuat bahwa akurasi aplikasi akan terus meningkat.',
          en: 'Expresses strong certainty that translation accuracy will continue to rise.',
        },
      },
      {
        objectiveId: 'G094',
        pattern: '〜一方で',
        note: {
          id: 'Membandingkan dua sisi berlawanan: sangat membantu di wisata, tetapi nuansa halus kurang sampai.',
          en: 'Contrasts two sides: useful for travel, yet subtle nuance may be lost.',
        },
      },
      {
        objectiveId: 'G087',
        pattern: '〜得る（うる）',
        note: {
          id: 'Menyatakan kemungkinan objektif terjadinya kesalahpahaman (誤解が生じ得る).',
          en: 'Expresses the objective possibility that misunderstandings can arise.',
        },
      },
      {
        objectiveId: 'G095',
        pattern: '〜反面',
        note: {
          id: 'Menunjukkan sisi balik dari kepraktisan aplikasi terjemahan.',
          en: 'Presents the flip side of translation app convenience.',
        },
      },
      {
        objectiveId: 'G118',
        pattern: '〜からこそ',
        note: {
          id: 'Menekankan bahwa justru karena adanya keterbatasan itu, belajar bahasa sendiri tetap penting.',
          en: 'Emphasizes that precisely for those limitations, learning languages matters.',
        },
      },
      {
        objectiveId: 'G136',
        pattern: '〜ことだ',
        note: {
          id: 'Memberikan anjuran penting di penutup kolom (自分でも学ぶことだ).',
          en: 'Delivers clear practical advice in the conclusion.',
        },
      },
    ],
    questions: [
      {
        id: 'N3-R08-Q1',
        skill: 'detail',
        prompt: '機械[きかい]訳[やく]だけでは誤解[ごかい]が起[お]こりやすい場面[ばめん]として挙[あ]げられているのはどれですか。',
        promptTranslation: {
          id: 'Situasi manakah yang disebut rawan salah paham jika hanya mengandalkan terjemahan mesin?',
          en: 'Which situation is cited as prone to misunderstanding when relying solely on machine translation?',
        },
        options: [
          { id: 'a', text: 'ビジネス交渉[こうしょう]や友人[ゆうじん]との深[ふか]い会話[かいわ]' },
          { id: 'b', text: '駅[えき]の看板[かんばん]やメニューを読[よ]むとき' },
          { id: 'c', text: '海外[かいがい]旅行[りょこう]で道[みち]を尋[たず]ねるとき' },
          { id: 'd', text: '単語[たんご]の綴[つづ]りを辞書[じしょ]で調[しら]べるとき' },
        ],
        correctOptionId: 'a',
        evidenceSpanIds: ['e3'],
        explanation: {
          id: 'Paragraf kedua menyebut negosiasi bisnis dan percakapan mendalam dengan teman membutuhkan penyesuaian ekspresi dan nada suara sehingga rawan salah paham jika hanya mengandalkan terjemahan mesin.',
          en: 'Paragraph 2 singles out business negotiations and deep talks with friends as prone to misunderstanding with machine translation alone.',
        },
        optionFeedback: {
          a: { id: 'Tepat! Sesuai langsung dengan awal paragraf kedua.', en: 'Correct! Directly matches the start of paragraph 2.' },
          b: { id: 'Foto papan petunjuk justru disebut sebagai keunggulan aplikasi di paragraf 1.', en: 'Translating signs is cited as an app strength in paragraph 1.' },
          c: { id: 'Wisata dan panduan singkat termasuk situasi di mana aplikasi sangat berguna.', en: 'Travel and simple guidance are listed as helpful uses.' },
          d: { id: 'Mengecek ejaan kamus tidak dibahas.', en: 'Checking dictionary spelling is not mentioned.' },
        },
      },
      {
        id: 'N3-R08-Q2',
        skill: 'inference',
        prompt: '翻訳[ほんやく]アプリが便利[べんり]であることの反面[はんめん]、どのような課題[かだい]が指摘[してき]されていますか。',
        promptTranslation: {
          id: 'Di balik kepraktisan aplikasi terjemahan, tantangan apakah yang disoroti?',
          en: 'Alongside the convenience of translation apps, what drawback is pointed out?',
        },
        options: [
          { id: 'a', text: 'アプリの料金[りょうきん]が年々[ねんねん]高[たか]くなっていること' },
          { id: 'b', text: '海外[かいがい]旅行[りょこう]に行[い]く人[ひと]が減[へ]ってしまうこと' },
          { id: 'c', text: '音声[おんせい]の翻訳[ほんやく]に時間[じかん]がかかりすぎること' },
          { id: 'd', text: '自分[じぶん]の言葉[ことば]で考[かんが]えて伝[つた]える力[ちから]を鍛[きた]える機会[きかい]が減[へ]ること' },
        ],
        correctOptionId: 'd',
        evidenceSpanIds: ['e4'],
        explanation: {
          id: 'Kalimat kedua paragraf 2 menyebut kekhawatiran berkurangnya kesempatan melatih kemampuan berpikir dan menyampaikan dengan kata-kata sendiri.',
          en: 'The second sentence of paragraph 2 notes the concern that people get fewer chances to practice expressing themselves in their own words.',
        },
        optionFeedback: {
          a: { id: 'Biaya aplikasi tidak pernah disinggung.', en: 'App pricing is never mentioned.' },
          b: { id: 'Jumlah wisatawan tidak disebut menurun.', en: 'No drop in overseas travel is mentioned.' },
          c: { id: 'Terjemahan suara justru disebut berlangsung dalam sekejap (瞬時に).', en: 'Speech translation is described as instant.' },
          d: { id: 'Tepat! 「磨く」 (mengasah) diparafrase secara alami menjadi 「鍛える」 (melatih).', en: 'Correct! "Hone" is paraphrased naturally as "train".' },
        },
      },
      {
        id: 'N3-R08-Q3',
        skill: 'main-idea',
        prompt: '筆者[ひっしゃ]は翻訳[ほんやく]アプリと語学[ごがく]学習[がくしゅう]の関係[かんけい]をどう考[かんが]えていますか。',
        promptTranslation: {
          id: 'Bagaimana pandangan penulis mengenai hubungan antara aplikasi terjemahan dan belajar bahasa?',
          en: 'How does the author view the relationship between translation apps and language learning?',
        },
        options: [
          { id: 'a', text: 'アプリがあれば、今後[こんご]は外国語[がいこくご]を学[まな]ぶ必要[ひつよう]はない。' },
          { id: 'b', text: '語学[ごがく]学習[がくしゅう]の邪魔[じゃま]になるので、アプリは使[つか]わないほうがよい。' },
          { id: 'c', text: 'アプリを補助[ほじょ]として活[い]かしながら、自分[じぶん]でも言葉[ことば]を学[まな]び続[つづ]けるべきだ。' },
          { id: 'd', text: 'ビジネスではアプリだけを使[つか]い、旅行[りょこう]では自分[じぶん]で話[はな]すべきだ。' },
        ],
        correctOptionId: 'c',
        evidenceSpanIds: ['e5'],
        explanation: {
          id: 'Paragraf penutup menganjurkan pemanfaatan aplikasi sebagai alat bantu sambil tetap mempertahankan sikap belajar bahasa dan budaya sendiri.',
          en: 'The conclusion advocates using apps as a helper while continuing to learn the language and culture personally.',
        },
        optionFeedback: {
          a: { id: 'Bertentangan dengan kesimpulan bahwa belajar bahasa tidak akan kehilangan nilainya.', en: 'Contradicts the conclusion that language learning keeps its value.' },
          b: { id: 'Penulis justru menyarankan memanfaatkan aplikasi secara cerdas sebagai alat bantu.', en: 'The author recommends using apps smartly as a supporting tool.' },
          c: { id: 'Tepat! Merangkum paragraf ketiga secara utuh.', en: 'Correct! Captures the third paragraph faithfully.' },
          d: { id: 'Terbalik! Di bisnis justru terjemahan mesin saja rawan salah paham.', en: 'Reversed! Business negotiations are where machine translation alone risks misunderstanding.' },
        },
      },
    ],
  },
  {
    id: 'N3-R09',
    genre: 'medium',
    format: 'essay',
    unitRange: { from: 'U15', to: 'U20' },
    title: {
      id: 'Belajar Mendengarkan Tanpa Langsung Memberi Nasihat',
      en: 'Learning to Listen Without Immediately Giving Advice',
    },
    subtitle: {
      id: 'Refleksi penulis setelah memahami arti mendengarkan curhat rekan secara utuh.',
      en: 'Reflection on how pausing advice and listening fully deepened a workplace relationship.',
    },
    estimatedMinutes: 5,
    documentHeader: {
      badge: 'エッセイ',
      title: '「聞[き]くだけ」の難[むずか]しさと大切[たいせつ]さ',
    },
    blocks: [
      {
        type: 'paragraph',
        id: 'p1',
        spans: [
          {
            text: '後輩[こうはい]から仕事[しごと]の悩[なや]みを相談[そうだん]されると、以前[いぜん]の私[わたし]はすぐ解決策[かいけつさく]を並[なら]べていた。',
          },
          {
            id: 'e1',
            text: '「こうすればいいよ」と答[こた]えることこそ、先輩[せんぱい]らしい親切[しんせつ]だと思[おも]い込[こ]んでいたわけだ。',
          },
          {
            text: 'しかし、アドバイスをしたあと、後輩[こうはい]の表情[ひょうじょう]がどこか晴[は]れないのが気[き]になってしかたがなかった。',
          },
        ],
        translation: {
          id: 'Ketika junior berkonsultasi soal masalah kerja, dulu saya langsung menderetkan solusi. Rupanya saya telanjur meyakini bahwa menjawab "lakukan saja begini" itulah kebaikan sejati seorang senior. Namun setelah memberi nasihat, ekspresi junior yang entah mengapa tetap belum cerah terus saja mengganjal di pikiran saya.',
          en: 'When a junior colleague came to me with work worries, I used to rattle off solutions right away. I had simply convinced myself that saying "just do it this way" was the kindest thing a senior could offer. Yet after giving advice, I could not stop noticing that my junior’s expression never quite brightened.',
        },
      },
      {
        type: 'paragraph',
        id: 'p2',
        spans: [
          {
            id: 'e2',
            text: 'ところが、ある日[ひ]、私[わたし]自身[じしん]が大[おお]きな失敗[しっぱい]をして落[お]ち込[こ]んだとき、同僚[どうりょう]は何[なに]も助言[じょげん]せず、ただ「大変[たいへん]だったね」と最後[さいご]まで話[はな]を聞[き]いてくれた。',
          },
          {
            id: 'e3',
            text: 'その経験[けいけん]をして初[はじ]めて、人[ひと]は答[こた]えが欲[ほ]しいときばかりではなく、気持[きも]ちを受[う]け止[と]めてもらうだけで救[すく]われることがあると知[し]った。',
          },
        ],
        translation: {
          id: 'Namun suatu hari, ketika saya sendiri membuat kesalahan besar dan terpukul, seorang rekan tidak memberi nasihat apa pun dan hanya mendengarkan cerita saya sampai selesai sambil berkata "berat sekali ya". Baru setelah mengalami itu saya menyadari bahwa orang tidak selalu mencari jawaban, melainkan terkadang merasa tertolong cukup dengan perasaannya diterima.',
          en: 'One day, however, when I made a big mistake myself and felt down, a coworker offered no advice and simply listened until the end, saying "that must have been tough." Only after experiencing that did I realize people do not always want answers; sometimes simply having their feelings acknowledged brings relief.',
        },
      },
      {
        type: 'paragraph',
        id: 'p3',
        spans: [
          {
            id: 'e4',
            text: '相手[あいて]の立場[たちば]に立[た]ったからこそ、話[はな]の途中[とちゅう]で結論[けつろん]を急[いそ]ぐべきではないと気[き]づけた。',
          },
          {
            id: 'e5',
            text: '今[いま]では、まず相手[あいて]が話[はな]し終[お]えるまで黙[だま]って耳[みみ]を傾[かたむ]けるようにしている。',
          },
          {
            id: 'u1',
            text: '話[はな]すうちに、本人[ほんにん]の中[なか]で気持[きも]ちが自然[しぜん]と整理[せいり]されていくものだ。',
          },
        ],
        translation: {
          id: 'Justru karena pernah berada di posisi lawan bicara, saya menyadari kita tidak seharusnya terburu-buru menyimpulkan di tengah cerita. Kini saya berusaha menyimak diam-diam dulu sampai lawan bicara selesai bercerita. Sambil berbicara, perasaan dalam diri orang itu sendiri biasanya akan tertata secara alami.',
          en: 'Precisely because I stood in the other person’s shoes, I realized one should not rush to conclusions mid-story. Now I try to listen quietly until the other person finishes speaking. As people talk, their feelings naturally sort themselves out.',
        },
      },
    ],
    glossary: [
      { term: '解決策', reading: 'かいけつさく', meaning: { id: 'solusi; jalan keluar', en: 'solution' } },
      { term: '思い込む', reading: 'おもいこむ', meaning: { id: 'terlanjur yakin; mengira kuat', en: 'to be convinced / assume' } },
      { term: '助言', reading: 'じょげん', meaning: { id: 'nasihat; saran', en: 'advice' } },
      { term: '受け止める', reading: 'うけとめる', meaning: { id: 'menerima/memahami dengan tulus', en: 'to accept / take to heart' } },
      { term: '耳を傾ける', reading: 'みみをかたむける', meaning: { id: 'menyimak dengan penuh perhatian', en: 'to listen attentively' } },
    ],
    grammarLinks: [
      {
        objectiveId: 'G032',
        pattern: '〜込む（こむ）',
        note: {
          id: 'Kata kerja majemuk 思い込む / 落ち込む menunjukkan keterlibatan batin yang dalam.',
          en: 'Compound verbs 思い込む (be deeply convinced) and 落ち込む (feel deeply down).',
        },
      },
      {
        objectiveId: 'G020',
        pattern: '〜わけだ',
        note: {
          id: 'Menjelaskan kesimpulan reflektif mengenai pola pikir penulis di masa lalu.',
          en: 'Explains the logical realization behind the author’s past mindset.',
        },
      },
      {
        objectiveId: 'G039',
        pattern: '〜てしかたがない',
        note: {
          id: 'Mengungkapkan rasa mengganjal yang tak tertahankan melihat ekspresi junior.',
          en: 'Expresses uncontrollable concern seeing the junior’s troubled expression.',
        },
      },
      {
        objectiveId: 'G126',
        pattern: '〜て初めて',
        note: {
          id: 'Menandai kesadaran yang baru muncul setelah mengalami sendiri posisi terpuruk.',
          en: 'Marks an insight realized only after personally going through the experience.',
        },
      },
      {
        objectiveId: 'G043',
        pattern: '〜べきではない',
        note: {
          id: 'Menyatakan pelajaran sikap: tidak semestinya memotong dan tergesa memberi kesimpulan.',
          en: 'States a guiding principle: one should not rush to conclusions mid-conversation.',
        },
      },
      {
        objectiveId: 'G134',
        pattern: '〜ものだ',
        note: {
          id: 'Menyatakan kebenaran umum yang dirasakan penulis tentang proses menata perasaan.',
          en: 'Expresses a general human truth about sorting out feelings while talking.',
        },
      },
    ],
    questions: [
      {
        id: 'N3-R09-Q1',
        skill: 'detail',
        prompt: '以前[いぜん]の筆者[ひっしゃ]は、後輩[こうはい]から相談[そうだん]されたときどうしていましたか。',
        promptTranslation: {
          id: 'Apa yang dilakukan penulis di masa lalu saat junior berkonsultasi?',
          en: 'What did the author used to do when a junior came for advice?',
        },
        options: [
          { id: 'a', text: '何[なに]も言[い]わずに最後[さいご]まで黙[だま]って聞[き]いていた。' },
          { id: 'b', text: 'すぐに解決策[かいけつさく]をいくつも伝[つた]えていた。' },
          { id: 'c', text: '同僚[どうりょう]に相談[そうだん]するよう勧[すす]めていた。' },
          { id: 'd', text: '忙[いそが]しいのであとにしてほしいと断[ことわ]っていた。' },
        ],
        correctOptionId: 'b',
        evidenceSpanIds: ['e1'],
        explanation: {
          id: 'Di paragraf 1, penulis mengaku dulu selalu langsung menderetkan solusi karena menganggap itulah kebaikan seorang senior.',
          en: 'In paragraph 1, the author states they used to immediately list solutions.',
        },
        optionFeedback: {
          a: { id: 'Itu adalah sikap penulis SEKARANG (dan sikap rekannya dulu), bukan sikap penulis dulu.', en: 'That is what the author does NOW, not previously.' },
          b: { id: 'Tepat! 「すぐ解決策を並べていた」 menyatakan langsung menderetkan solusi.', en: 'Correct! Directly matches paragraph 1.' },
          c: { id: 'Tidak disebut dalam teks.', en: 'Not mentioned in the essay.' },
          d: { id: 'Penulis tidak menolak, melainkan terlalu cepat memberi solusi.', en: 'The author did not refuse; they gave advice too quickly.' },
        },
      },
      {
        id: 'N3-R09-Q2',
        skill: 'inference',
        prompt: '筆者[ひっしゃ]が大[おお]きな失敗[しっぱい]をしたとき、同僚[どうりょう]のどんな対応[たいおう]に救[すく]われましたか。',
        promptTranslation: {
          id: 'Saat penulis membuat kesalahan besar, sikap rekan yang seperti apa yang membuatnya merasa tertolong?',
          en: 'When the author made a major mistake, what kind of response from a coworker brought relief?',
        },
        options: [
          { id: 'a', text: '助言[じょげん]を急[いそ]がず、気持[きも]ちを受[う]け止[と]めながら最後[さいご]まで話[はな]を聞[き]いてくれたこと' },
          { id: 'b', text: '後輩[こうはい]の前[まえ]で厳[きび]しく原因[げんいん]を指摘[してき]してくれたこと' },
          { id: 'c', text: '会社[かいしゃ]の研修[けんしゅう]で聞[き]き方[かた]のルールを教[おそ]わったこと' },
          { id: 'd', text: 'すぐ新[あたら]しい解決策[かいけつさく]を五[いつ]つ提案[ていあん]してくれたこと' },
        ],
        correctOptionId: 'a',
        evidenceSpanIds: ['e2', 'e3'],
        explanation: {
          id: 'Rekan tersebut tidak memberi nasihat tergesa-gesa melainkan menerima perasaan penulis dan menyimak sampai selesai, sehingga penulis merasa sangat tertolong.',
          en: 'The coworker refrained from rushing advice, acknowledged the author’s feelings, and listened to the end.',
        },
        optionFeedback: {
          a: { id: 'Tepat! Sesuai paragraf kedua (e2–e3).', en: 'Correct! Matches paragraph 2 directly.' },
          b: { id: 'Rekan tidak memarahi atau menyalahkan penulis.', en: 'The coworker did not criticize the author.' },
          c: { id: 'Pelatihan kantor tidak disebutkan.', en: 'Company training is not mentioned.' },
          d: { id: 'Justru rekan itu TIDAK memberi nasihat apa pun (何も助言せず).', en: 'The coworker specifically offered no advice.' },
        },
      },
      {
        id: 'N3-R09-Q3',
        skill: 'reference',
        prompt: '下線部[かせんぶ]「話[はな]すうちに、本人[ほんにん]の中[なか]で気持[きも]ちが自然[しぜん]と整理[せいり]されていくものだ」から、現在[げんざい]の筆者[ひっしゃ]の考[かんが]えと合[あ]うものはどれですか。',
        promptTranslation: {
          id: 'Berdasarkan kalimat bergaris bawah, pernyataan manakah yang sesuai dengan pandangan penulis saat ini?',
          en: 'Based on the underlined sentence, which statement aligns with the author’s current thinking?',
        },
        underlineSpanIds: ['u1'],
        options: [
          { id: 'a', text: 'どんなときでも、先輩[せんぱい]は絶対[ぜったい]に助言[じょげん]をしてはいけない。' },
          { id: 'b', text: '相談[そうだん]では、まず相手[あいて]が話[はな]し終[お]えるまで静[しず]かに耳[みみ]を傾[かたむ]けることが大切[たいせつ]だ。' },
          { id: 'c', text: '話[はな]を聞[き]くだけでは、相手[あいて]の気持[きも]ちは決[けっ]して整理[せいり]されない。' },
          { id: 'd', text: '仕事[しごと]の悩[なや]みは他人[たにん]に話[はな]さないほうが早[はや]く解決[かいけつ]する。' },
        ],
        correctOptionId: 'b',
        evidenceSpanIds: ['e4', 'e5', 'u1'],
        explanation: {
          id: 'Karena proses berbicara sendiri membantu lawan bicara menata perasaannya, sekarang penulis berusaha diam-diam menyimak dulu sampai selesai tanpa memotong dengan nasihat.',
          en: 'Because talking naturally helps speakers sort out their feelings, the author now listens quietly until they finish.',
        },
        optionFeedback: {
          a: { id: 'Terlalu ekstrem; penulis mendahulukan mendengar (まず), bukan melarang nasihat selamanya.', en: 'Too absolute; the author prioritizes listening first rather than banning advice forever.' },
          b: { id: 'Tepat! Sesuai paragraf penutup (e5–u1).', en: 'Correct! Directly matches the closing paragraph.' },
          c: { id: 'Bertentangan dengan kalimat bergaris bawah bahwa perasaan justru tertata sambil bercerita.', en: 'Contradicts the underlined sentence.' },
          d: { id: 'Bertentangan dengan pengalaman penulis yang justru tertolong saat didengarkan.', en: 'Contradicts the author’s own experience of feeling helped.' },
        },
      },
    ],
  },
];
