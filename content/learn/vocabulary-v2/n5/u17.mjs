// JLPT N5 Unit 17 — Keseharian di sekolah (Daily Life at School)
// Single-source bilingual authored module (40 items: V641–V680).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V641',
    meaning: ['pelajaran; kelas', 'class; lesson'],
    usage: [
      'Menyebut jam pelajaran atau sesi kuliah di sekolah maupun universitas. Umum berpasangan dengan 授業を受ける (mengikuti kelas) dan 授業が始まる (kelas dimulai).',
      'Refers to a school class or university lecture session. Commonly pairs with 授業を受ける (to take a class) and 授業が始まる (class begins).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '授業[じゅぎょう]を受[う]ける', translation: ['mengikuti pelajaran', 'to attend a class'] },
        { ja: '日本語[にほんご]の授業[じゅぎょう]', translation: ['kelas bahasa Jepang', 'Japanese class'] },
      ],
      kanjiLinks: [
        { character: '授', meaning: ['mengajarkan; memberikan', 'impart; teach'] },
        { character: '業', meaning: ['pekerjaan; studi', 'work; study'] },
      ],
    },
    examples: [
      {
        context: ['Jadwal di kampus', 'Campus schedule'],
        ja: '今日[きょう]は午前中[ごぜんちゅう]に日本語[にほんご]の授業[じゅぎょう]が二[ふた]つあります。',
        translation: ['Hari ini saya punya dua kelas bahasa Jepang pada pagi hari.', 'Today I have two Japanese classes in the morning.'],
      },
      {
        context: ['Memberi kabar ke teman', 'Texting a classmate'],
        ja: '授業[じゅぎょう]が終[お]わったら、図書館[としょかん]で会[あ]いましょう。',
        translation: ['Setelah pelajaran selesai, ayo bertemu di perpustakaan.', 'Let us meet at the library after class finishes.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 授業[じゅぎょう].', 'Choose the right meaning for 授業[じゅぎょう].'],
        '授業[じゅぎょう]',
        [
          ['pelajaran; kelas', 'class; lesson'],
          ['pekerjaan rumah', 'homework'],
          ['jadwal pelajaran', 'class schedule'],
          ['ujian akhir', 'final exam'],
        ],
        0,
        [
          ['Benar! 授業[じゅぎょう] berarti pelajaran atau sesi kelas.', 'Correct! 授業[じゅぎょう] means a class or lesson.'],
          ['Pekerjaan rumah adalah 宿題[しゅくだい].', 'Homework is 宿題[しゅくだい].'],
          ['Jadwal pelajaran adalah 時間割[じかんわり].', 'Class schedule is 時間割[じかんわり].'],
          ['Ujian adalah 試験[しけん].', 'Exam is 試験[しけん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menghadiri kelas berikut.', 'Complete this sentence about attending class.'],
        '毎日[まいにち]、九時[くじ]から大学[だいがく]の（　）を受[う]けています。',
        [
          ['授業[じゅぎょう]', '授業[じゅぎょう]'],
          ['黒板[こくばん]', '黒板[こくばん]'],
          ['昼休[ひるやす]み', '昼休[ひるやす]み'],
          ['ロッカー', 'ロッカー'],
        ],
        0,
        [
          ['Tepat! 授業を受ける adalah ungkapan alami untuk mengikuti kelas.', 'Correct! 授業を受ける is the natural expression for taking a class.'],
          ['黒板 berarti papan tulis hitam.', '黒板 means blackboard.'],
          ['昼休み berarti jam istirahat makan siang.', '昼休み means lunch break.'],
          ['ロッカー berarti loker.', 'ロッカー means locker.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V642',
    meaning: ['belajar; studi', 'study; studying'],
    usage: [
      'Kata benda untuk aktivitas belajar; menjadi kata kerja 勉強する dengan objek bertanda を (日本語を勉強する).',
      'Noun for studying; turns into the verb 勉強する taking を for the subject studied (日本語を勉強する).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '日本語[にほんご]を勉強[べんきょう]する', translation: ['belajar bahasa Jepang', 'to study Japanese'] },
        { ja: '試験[しけん]の勉強[べんきょう]', translation: ['belajar untuk ujian', 'studying for an exam'] },
      ],
      kanjiLinks: [
        { character: '勉', meaning: ['berusaha keras', 'exertion; strive'] },
        { character: '強', meaning: ['kuat', 'strong'] },
      ],
    },
    examples: [
      {
        context: ['Kebiasaan malam', 'Evening routine'],
        ja: '毎晩[まいばん]、一時間[いちじかん]ぐらい漢字[かんじ]の勉強[べんきょう]をしています。',
        translation: ['Setiap malam saya belajar kanji sekitar satu jam.', 'Every evening I study kanji for about an hour.'],
      },
      {
        context: ['Persiapan ujian', 'Exam preparation'],
        ja: '図書館[としょかん]は静[しず]かで、勉強[べんきょう]しやすい場所[ばしょ]です。',
        translation: ['Perpustakaan tenang sehingga nyaman untuk belajar.', 'The library is quiet and an easy place to study.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 勉強[べんきょう].', 'Choose the right meaning for 勉強[べんきょう].'],
        '勉強[べんきょう]',
        [
          ['belajar; studi', 'study; studying'],
          ['mengulang pelajaran', 'reviewing lessons'],
          ['membaca nyaring', 'reading aloud'],
          ['penjelasan', 'explanation'],
        ],
        0,
        [
          ['Benar! 勉強[べんきょう] berarti belajar atau studi.', 'Correct! 勉強[べんきょう] means study or studying.'],
          ['Mengulang pelajaran adalah 復習[ふくしゅう].', 'Reviewing lessons is 復習[ふくしゅう].'],
          ['Membaca nyaring adalah 音読[おんどく].', 'Reading aloud is 音読[おんどく].'],
          ['Penjelasan adalah 説明[せつめい].', 'Explanation is 説明[せつめい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata yang tepat untuk melengkapi percakapan ini.', 'Choose the right word to complete this conversation.'],
        '週末[しゅうまつ]はカフェで英語[えいご]の（　）をするつもりです。',
        [
          ['勉強[べんきょう]', '勉強[べんきょう]'],
          ['間違[まちが]い', '間違[まちが]い'],
          ['白板[はくばん]', '白板[はくばん]'],
          ['教科[きょうか]', '教科[きょうか]'],
        ],
        0,
        [
          ['Tepat! 英語の勉強をする berarti belajar bahasa Inggris.', 'Correct! 英語の勉強をする means to study English.'],
          ['間違い berarti kesalahan.', '間違い means mistake.'],
          ['白板 berarti papan tulis putih.', '白板 means whiteboard.'],
          ['教科 berarti mata pelajaran.', '教科 means school subject.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V643',
    meaning: ['pekerjaan rumah; PR', 'homework'],
    usage: [
      'Tugas sekolah yang dikerjakan di rumah. Kata kerja pasangan yang alami adalah 宿題をする (mengerjakan PR) dan 宿題を出す (mengumpulkan PR / memberikan PR).',
      'School assignments done at home. Natural verb pairs include 宿題をする (to do homework) and 宿題を出す (to turn in / assign homework).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '宿題[しゅくだい]をする', translation: ['mengerjakan PR', 'to do homework'] },
        { ja: '宿題[しゅくだい]を出[だ]す', translation: ['mengumpulkan / memberi PR', 'to submit / assign homework'] },
      ],
      kanjiLinks: [
        { character: '宿', meaning: ['menginap; rumah', 'lodging; home'] },
        { character: '題', meaning: ['topik; soal', 'topic; problem'] },
      ],
    },
    examples: [
      {
        context: ['Sebelum bermain', 'Before going out'],
        ja: '晩[ばん]ごはんの前[まえ]に、きょうの宿題[しゅくだい]を全部[ぜんぶ]終[お]わらせました。',
        translation: ['Sebelum makan malam, saya menyelesaikan semua PR hari ini.', 'Before dinner, I finished all of today’s homework.'],
      },
      {
        context: ['Di kelas', 'In the classroom'],
        ja: 'すみません、ノートを忘[わす]れて宿題[しゅくだい]を出[だ]せませんでした。',
        translation: ['Maaf, saya lupa membawa buku catatan sehingga tidak bisa mengumpulkan PR.', 'Excuse me, I forgot my notebook and could not hand in my homework.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 宿題[しゅくだい].', 'Choose the right meaning for 宿題[しゅくだい].'],
        '宿題[しゅくだい]',
        [
          ['pekerjaan rumah; PR', 'homework'],
          ['soal latihan', 'practice questions'],
          ['karangan', 'essay'],
          ['buku teks', 'textbook'],
        ],
        0,
        [
          ['Benar! 宿題[しゅくだい] berarti pekerjaan rumah (PR).', 'Correct! 宿題[しゅくだい] means homework.'],
          ['Soal latihan adalah 練習問題[れんしゅうもんだい].', 'Practice questions are 練習問題[れんしゅうもんだい].'],
          ['Karangan adalah 作文[さくぶん].', 'Essay is 作文[さくぶん].'],
          ['Buku teks adalah 教科書[きょうかしょ].', 'Textbook is 教科書[きょうかしょ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Kata mana yang paling tepat untuk kalimat guru di akhir kelas?', 'Which word fits best in the teacher’s closing remark?'],
        '明日[あした]までに、三十[さんじゅう]ページの（　）を出[だ]してください。',
        [
          ['宿題[しゅくだい]', '宿題[しゅくだい]'],
          ['休[やす]み時間[じかん]', '休[やす]み時間[じかん]'],
          ['体育[たいいく]', '体育[たいいく]'],
          ['発音[はつおん]', '発音[はつおん]'],
        ],
        0,
        [
          ['Benar! 宿題を出す dipakai untuk mengumpulkan PR.', 'Correct! 宿題を出す is used for turning in homework.'],
          ['休み時間 berarti jam istirahat.', '休み時間 means break time.'],
          ['体育 berarti pendidikan jasmani.', '体育 means physical education.'],
          ['発音 berarti pelafalan.', '発音 means pronunciation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V644',
    meaning: ['ujian', 'exam; examination'],
    usage: [
      'Ujian resmi seperti ujian masuk, ujian semester, atau JLPT (日本語能力試験). Pasangannya adalah 試験を受ける (mengikuti ujian) dan 試験に合格する (lulus ujian).',
      'Formal examinations such as entrance exams, term exams, or the JLPT (日本語能力試験). Pairs with 試験を受ける (to take an exam) and 試験に合格する (to pass an exam).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '試験[しけん]を受[う]ける', translation: ['mengikuti ujian', 'to take an exam'] },
        { ja: '日本語[にほんご]の試験[しけん]', translation: ['ujian bahasa Jepang', 'Japanese exam'] },
      ],
      nuance: [
        {
          compareTerm: 'テスト',
          diff: [
            '試験 terdengar lebih resmi (ujian semester, ujian masuk, sertifikasi), sedangkan テスト dipakai juga untuk ulangan harian singkat di kelas.',
            '試験 sounds more formal (term exams, entrance exams, certifications), whereas テスト is also used for short classroom quizzes.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '試', meaning: ['mencoba; menguji', 'try; test'] },
        { character: '験', meaning: ['menguji; pengalaman', 'verify; test'] },
      ],
    },
    examples: [
      {
        context: ['Target bulan depan', 'Next month’s goal'],
        ja: '来月[らいげつ]の日本語[にほんご]の試験[しけん]を受[う]ける予定[よてい]です。',
        translation: ['Bulan depan saya berencana mengikuti ujian bahasa Jepang.', 'I plan to take the Japanese exam next month.'],
      },
      {
        context: ['Seusai ujian', 'After the exam'],
        ja: '今日[きょう]の試験[しけん]は漢字[かんじ]が多[おお]くて、少[すこ]し難[むずか]しかったです。',
        translation: ['Ujian hari ini banyak kanjinya sehingga agak sulit.', 'Today’s exam had a lot of kanji and was a bit difficult.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 試験[しけん].', 'Choose the right meaning for 試験[しけん].'],
        '試験[しけん]',
        [
          ['ujian', 'exam'],
          ['penjelasan', 'explanation'],
          ['pelajaran', 'class'],
          ['diagram', 'diagram'],
        ],
        0,
        [
          ['Benar! 試験[しけん] berarti ujian.', 'Correct! 試験[しけん] means exam.'],
          ['Penjelasan adalah 説明[せつめい].', 'Explanation is 説明[せつめい].'],
          ['Pelajaran adalah 授業[じゅぎょう].', 'Class is 授業[じゅぎょう].'],
          ['Diagram adalah 図[ず].', 'Diagram is 図[ず].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengikuti ujian resmi berikut.', 'Complete this sentence about taking an official exam.'],
        '十二月[じゅうにがつ]に大学[だいがく]の入学[にゅうがく]（　）を受[う]けます。',
        [
          ['試験[しけん]', '試験[しけん]'],
          ['表[ひょう]', '表[ひょう]'],
          ['行[ぎょう]', '行[ぎょう]'],
          ['黒板[こくばん]', '黒板[こくばん]'],
        ],
        0,
        [
          ['Tepat! 入学試験 berarti ujian masuk.', 'Correct! 入学試験 means entrance exam.'],
          ['表 berarti tabel atau bagan.', '表 means table or chart.'],
          ['行 berarti baris teks.', '行 means line of text.'],
          ['黒板 berarti papan tulis hitam.', '黒板 means blackboard.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V645',
    meaning: ['tes; ulangan', 'test; quiz'],
    usage: [
      'Dipakai luas di sekolah untuk ulangan harian (小テスト), ulangan kosakata (単語テスト), atau uji coba singkat.',
      'Widely used at school for classroom quizzes (小テスト), vocabulary tests (単語テスト), or quick checks.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '単語[たんご]テスト', translation: ['ulangan kosakata', 'vocabulary test'] },
        { ja: 'テストの結果[けっか]', translation: ['hasil tes', 'test results'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman guru', 'Teacher’s announcement'],
        ja: '毎週[まいしゅう]金曜日[きんようび]に漢字[かんじ]のテストがあります。',
        translation: ['Setiap hari Jumat ada tes kanji.', 'There is a kanji test every Friday.'],
      },
      {
        context: ['Melihat nilai', 'Checking scores'],
        ja: 'きのうの数学[すうがく]のテストで九十点[きゅうじゅってん]をとりました。',
        translation: ['Saya mendapat nilai 90 pada tes matematika kemarin.', 'I scored 90 on yesterday’s math test.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk テスト.', 'Choose the right meaning for テスト.'],
        'テスト',
        [
          ['tes; ulangan', 'test; quiz'],
          ['halaman', 'page'],
          ['loker', 'locker'],
          ['baris', 'line'],
        ],
        0,
        [
          ['Benar! テスト berarti tes atau ulangan.', 'Correct! テスト means test or quiz.'],
          ['Halaman adalah ページ.', 'Page is ページ.'],
          ['Loker adalah ロッカー.', 'Locker is ロッカー.'],
          ['Baris adalah 行[ぎょう].', 'Line is 行[ぎょう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang ulangan mingguan di kelas.', 'Complete this sentence about a weekly class quiz.'],
        '来週[らいしゅう]の月曜日[げつようび]に、文法[ぶんぽう]の（　）を行[おこな]います。',
        [
          ['テスト', 'テスト'],
          ['ロッカー', 'ロッカー'],
          ['ページ', 'ページ'],
          ['白板[はくばん]', '白板[はくばん]'],
        ],
        0,
        [
          ['Tepat! 文法のテスト berarti tes tata bahasa.', 'Correct! 文法のテスト means grammar test.'],
          ['ロッカー berarti loker.', 'ロッカー means locker.'],
          ['ページ berarti halaman.', 'ページ means page.'],
          ['白板 berarti papan tulis putih.', '白板 means whiteboard.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V646',
    meaning: ['soal; masalah', 'question (on a test); problem'],
    usage: [
      'Memiliki dua arti utama: butir soal ujian/latihan (問題を解く = mengerjakan soal) dan persoalan/kendala (問題がある = ada masalah).',
      'Has two main meanings: an exam or exercise question (問題を解く = to solve a question) and an issue or trouble (問題がある = there is a problem).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '問題[もんだい]を解[と]く', translation: ['mengerjakan / memecahkan soal', 'to solve a question/problem'] },
        { ja: '問題[もんだい]ない', translation: ['tidak ada masalah', 'no problem'] },
      ],
      kanjiLinks: [
        { character: '問', meaning: ['bertanya; soal', 'question; ask'] },
        { character: '題', meaning: ['topik; judul; soal', 'topic; problem'] },
      ],
    },
    examples: [
      {
        context: ['Mengerjakan ujian', 'During an exam'],
        ja: '三番[さんばん]の問題[もんだい]がよく分[わ]かりませんでした。',
        translation: ['Saya kurang mengerti soal nomor tiga.', 'I did not quite understand question number three.'],
      },
      {
        context: ['Memastikan kesiapan', 'Checking readiness'],
        ja: '明日[あした]の発表[はっぴょう]の準備[じゅんび]は問題[もんだい]ありません。',
        translation: ['Persiapan presentasi besok tidak ada masalah.', 'There is no problem with the preparation for tomorrow’s presentation.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 問題[もんだい].', 'Choose the right meaning for 問題[もんだい].'],
        '問題[もんだい]',
        [
          ['soal; masalah', 'question; problem'],
          ['jawaban', 'answer'],
          ['kesalahan', 'mistake'],
          ['tata bahasa', 'grammar'],
        ],
        0,
        [
          ['Benar! 問題[もんだい] berarti soal latihan/ujian atau masalah.', 'Correct! 問題[もんだい] means a test question or problem.'],
          ['Jawaban adalah 答[こた]え.', 'Answer is 答[こた]え.'],
          ['Kesalahan adalah 間違[まちが]い.', 'Mistake is 間違[まちが]い.'],
          ['Tata bahasa adalah 文法[ぶんぽう].', 'Grammar is 文法[ぶんぽう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi instruksi guru saat membagikan lembar soal.', 'Complete the teacher’s instruction when handing out a worksheet.'],
        'まず一番[いちばん]から五番[ごばん]までの（　）を読[よ]んでください。',
        [
          ['問題[もんだい]', '問題[もんだい]'],
          ['昼休[ひるやす]み', '昼休[ひるやす]み'],
          ['歴史[れきし]', '歴史[れきし]'],
          ['音読[おんどく]', '音読[おんどく]'],
        ],
        0,
        [
          ['Benar! 一番から五番までの問題 berarti soal nomor 1 sampai 5.', 'Correct! 一番から五番までの問題 means questions 1 through 5.'],
          ['昼休み berarti istirahat siang.', '昼休み means lunch break.'],
          ['歴史 berarti sejarah.', '歴史 means history.'],
          ['音読 berarti membaca nyaring.', '音読 means reading aloud.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V647',
    meaning: ['menjawab', 'to answer; to reply'],
    usage: [
      'Kata kerja golongan 2 (ichidan). Objek pertanyaan yang dijawab ditandai dengan partikel に (質問に答える), bukan を.',
      'Ichidan (Group 2) verb. The question being answered is marked with the particle に (質問に答える), not を.',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      conjugations: { masu: '答[こた]えます', te: '答[こた]えて', nai: '答[こた]えない' },
      collocations: [
        { ja: '質問[しつもん]に答[こた]える', translation: ['menjawab pertanyaan', 'to answer a question'] },
        { ja: '日本語[にほんご]で答[こた]える', translation: ['menjawab dalam bahasa Jepang', 'to answer in Japanese'] },
      ],
      trap: {
        wrong: '質問を答える',
        right: '質問に答える',
        note: [
          'Selalu gunakan partikel に untuk menandai pertanyaan atau soal yang dijawab dengan 答える.',
          'Always use the particle に to mark the question or prompt answered with 答える.',
        ],
      },
      kanjiLinks: [{ character: '答', meaning: ['menjawab; jawaban', 'answer; reply'] }],
    },
    examples: [
      {
        context: ['Tanya jawab di kelas', 'Q&A in class'],
        ja: '先生[せんせい]の質問[しつもん]に日本語[にほんご]で答[こた]えました。',
        translation: ['Saya menjawab pertanyaan guru dalam bahasa Jepang.', 'I answered the teacher’s question in Japanese.'],
      },
      {
        context: ['Instruksi latihan', 'Exercise instructions'],
        ja: '次[つぎ]の文章[ぶんしょう]を読[よ]んで、質問[しつもん]に答[こた]えてください。',
        translation: ['Bacalah teks berikut lalu jawablah pertanyaannya.', 'Please read the following passage and answer the questions.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 答[こた]える.', 'Choose the right meaning for 答[こた]える.'],
        '答[こた]える',
        [
          ['menjawab', 'to answer'],
          ['bertanya', 'to ask'],
          ['menjelaskan', 'to explain'],
          ['mengulang', 'to review'],
        ],
        0,
        [
          ['Benar! 答[こた]える berarti menjawab.', 'Correct! 答[こた]える means to answer.'],
          ['Bertanya adalah 質問[しつもん]する.', 'To ask is 質問[しつもん]する.'],
          ['Menjelaskan adalah 説明[せつめい]する.', 'To explain is 説明[せつめい]する.'],
          ['Mengulang pelajaran adalah 復習[ふくしゅう]する.', 'To review is 復習[ふくしゅう]する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk dan partikel yang tepat untuk kalimat ini.', 'Choose the right particle and verb for this sentence.'],
        'アンケート（　）答[こた]えてくれて、ありがとうございます。',
        [
          ['に', 'に'],
          ['を', 'を'],
          ['で', 'で'],
          ['から', 'から'],
        ],
        0,
        [
          ['Tepat! Kata kerja 答える selalu memakai partikel に untuk hal yang dijawab.', 'Correct! 答える takes the particle に for what is being answered.'],
          ['Jangan pakai を sebelum 答える.', 'Do not use を before 答える.'],
          ['で dipakai untuk bahasa atau alat (misalnya 日本語で答える).', 'で marks the language or means (e.g., 日本語で答える).'],
          ['から tidak dipakai untuk objek jawaban.', 'から does not mark the target of 答える.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V648',
    meaning: ['bertanya; mengajukan pertanyaan', 'to ask a question'],
    usage: [
      'Kata kerja suru (golongan 3). Orang yang ditanya ditandai dengan に (先生に質問する), dan topiknya dengan について.',
      'Suru verb (Group 3). The person asked is marked with に (先生に質問する), and the topic with について.',
    ],
    guide: {
      pos: 'verb-3',
      register: 'neutral',
      conjugations: { masu: '質問[しつもん]します', te: '質問[しつもん]して', nai: '質問[しつもん]しない' },
      collocations: [
        { ja: '先生[せんせい]に質問[しつもん]する', translation: ['bertanya kepada guru', 'to ask the teacher a question'] },
        { ja: '手[て]を上[あ]げて質問[しつもん]する', translation: ['mengangkat tangan lalu bertanya', 'to raise one’s hand and ask'] },
      ],
      kanjiLinks: [
        { character: '質', meaning: ['kualitas; menanyakan', 'quality; inquire'] },
        { character: '問', meaning: ['bertanya', 'question; ask'] },
      ],
    },
    examples: [
      {
        context: ['Ketika kurang paham', 'When unsure in class'],
        ja: '分[わ]からないことがあれば、いつでも先生[せんせい]に質問[しつもん]してください。',
        translation: ['Kalau ada yang tidak dimengerti, silakan bertanya kepada guru kapan saja.', 'If there is anything you do not understand, please ask the teacher anytime.'],
      },
      {
        context: ['Sesi presentasi', 'During a presentation'],
        ja: '発表[はっぴょう]のあとで、クラスメートに二[ふた]つ質問[しつもん]しました。',
        translation: ['Setelah presentasi, saya mengajukan dua pertanyaan kepada teman sekelas.', 'After the presentation, I asked my classmate two questions.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 質問[しつもん]する.', 'Choose the right meaning for 質問[しつもん]する.'],
        '質問[しつもん]する',
        [
          ['bertanya', 'to ask a question'],
          ['menjelaskan', 'to explain'],
          ['menjawab', 'to answer'],
          ['mengarang', 'to write an essay'],
        ],
        0,
        [
          ['Benar! 質問[しつもん]する berarti bertanya atau mengajukan pertanyaan.', 'Correct! 質問[しつもん]する means to ask a question.'],
          ['Menjelaskan adalah 説明[せつめい]する.', 'To explain is 説明[せつめい]する.'],
          ['Menjawab adalah 答[こた]える.', 'To answer is 答[こた]える.'],
          ['Mengarang adalah 作文[さくぶん]を書[か]く.', 'Writing an essay is 作文[さくぶん]を書[か]く.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat siswa yang kebingungan saat belajar.', 'Complete what a student does when stuck on a grammar point.'],
        '文法[ぶんぽう]の意味[いみ]が分[わ]からなかったので、授業[じゅぎょう]の後[あと]で先生[せんせい]に（　）。',
        [
          ['質問[しつもん]しました', '質問[しつもん]しました'],
          ['答[こた]えました', '答[こた]えました'],
          ['説明[せつめい]しました', '説明[せつめい]しました'],
          ['音読[おんどく]しました', '音読[おんどく]しました'],
        ],
        0,
        [
          ['Tepat! Murid bertanya (質問する) kepada guru saat tidak paham.', 'Correct! The student asks (質問する) the teacher when unsure.'],
          ['答える berarti menjawab, bukan bertanya.', '答える means to answer, not ask.'],
          ['説明する berarti menjelaskan.', '説明する means to explain.'],
          ['音読する berarti membaca nyaring.', '音読する means to read aloud.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V649',
    meaning: ['penjelasan', 'explanation'],
    usage: [
      'Kata benda untuk keterangan lisan maupun tertulis mengenai cara kerja, aturan, atau materi pelajaran. Sering dipakai dalam 説明を聞く (mendengarkan penjelasan).',
      'Noun for a spoken or written explanation of how something works, rules, or lesson content. Often used in 説明を聞く (to listen to an explanation).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '説明[せつめい]を聞[き]く', translation: ['mendengarkan penjelasan', 'to listen to an explanation'] },
        { ja: '分[わ]かりやすい説明[せつめい]', translation: ['penjelasan yang mudah dipahami', 'an easy-to-understand explanation'] },
      ],
      kanjiLinks: [
        { character: '説', meaning: ['menerangkan; teori', 'explain; theory'] },
        { character: '明', meaning: ['jelas; terang', 'clear; bright'] },
      ],
    },
    examples: [
      {
        context: ['Memuji guru', 'Praising a teacher'],
        ja: '山田[やまだ]先生[せんせい]の説明[せつめい]はとても分[わ]かりやすいです。',
        translation: ['Penjelasan Pak/Bu Yamada sangat mudah dipahami.', 'Teacher Yamada’s explanations are very easy to understand.'],
      },
      {
        context: ['Sebelum praktikum', 'Before a lab activity'],
        ja: '実験[じっけん]を始[はじ]める前[まえ]に、よく説明[せつめい]を聞[き]いてください。',
        translation: ['Sebelum memulai percobaan, dengarkan penjelasannya baik-baik.', 'Please listen carefully to the explanation before starting the experiment.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 説明[せつめい].', 'Choose the right meaning for 説明[せつめい].'],
        '説明[せつめい]',
        [
          ['penjelasan', 'explanation'],
          ['pelafalan', 'pronunciation'],
          ['kesalahan', 'mistake'],
          ['latihan menyimak', 'listening practice'],
        ],
        0,
        [
          ['Benar! 説明[せつめい] berarti penjelasan.', 'Correct! 説明[せつめい] means explanation.'],
          ['Pelafalan adalah 発音[はつおん].', 'Pronunciation is 発音[はつおん].'],
          ['Kesalahan adalah 間違[まちが]い.', 'Mistake is 間違[まちが]い.'],
          ['Latihan menyimak adalah 聞[き]き取[と]り.', 'Listening practice is 聞[き]き取[と]り.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang buku petunjuk berikut.', 'Complete this sentence about an instruction guide.'],
        'この本[ほん]の（　）は短[みじか]くて、初心者[しょしんしゃ]でもすぐ分[わ]かります。',
        [
          ['説明[せつめい]', '説明[せつめい]'],
          ['宿題[しゅくだい]', '宿題[しゅくだい]'],
          ['時間割[じかんわり]', '時間割[じかんわり]'],
          ['黒板[こくばん]', '黒板[こくばん]'],
        ],
        0,
        [
          ['Tepat! 本の説明 berarti penjelasan di dalam buku.', 'Correct! 本の説明 means the explanation in the book.'],
          ['宿題 berarti PR.', '宿題 means homework.'],
          ['時間割 berarti jadwal pelajaran.', '時間割 means class schedule.'],
          ['黒板 berarti papan tulis hitam.', '黒板 means blackboard.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V650',
    meaning: ['menjelaskan', 'to explain'],
    usage: [
      'Kata kerja suru dari 説明. Hal yang dijelaskan memakai partikel を (ルールを説明する), sedangkan pendengarnya memakai に.',
      'Suru verb form of 説明. Marks what is explained with を (ルールを説明する) and the listener with に.',
    ],
    guide: {
      pos: 'verb-3',
      register: 'neutral',
      conjugations: { masu: '説明[せつめい]します', te: '説明[せつめい]して', nai: '説明[せつめい]しない' },
      collocations: [
        { ja: '意味[いみ]を説明[せつめい]する', translation: ['menjelaskan artinya', 'to explain the meaning'] },
        { ja: 'もう一度[いちど]説明[せつめい]する', translation: ['menjelaskan sekali lagi', 'to explain once more'] },
      ],
      kanjiLinks: [
        { character: '説', meaning: ['menerangkan', 'explain'] },
        { character: '明', meaning: ['jelas; terang', 'clear; bright'] },
      ],
    },
    examples: [
      {
        context: ['Di depan papan tulis', 'At the board'],
        ja: '先生[せんせい]が図[ず]を使[つか]って新[あたら]しい文法[ぶんぽう]を説明[せつめい]してくれました。',
        translation: ['Guru menjelaskan tata bahasa baru menggunakan diagram.', 'The teacher explained the new grammar using a diagram.'],
      },
      {
        context: ['Meminta pengulangan', 'Asking for clarification'],
        ja: 'すみません、そこのところをもう一度[いちど]説明[せつめい]していただけますか。',
        translation: ['Maaf, bisakah Anda menjelaskan bagian itu sekali lagi?', 'Excuse me, could you explain that part one more time?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 説明[せつめい]する.', 'Choose the right meaning for 説明[せつめい]する.'],
        '説明[せつめい]する',
        [
          ['menjelaskan', 'to explain'],
          ['bertanya', 'to ask'],
          ['menjawab', 'to answer'],
          ['menerjemahkan', 'to translate'],
        ],
        0,
        [
          ['Benar! 説明[せつめい]する berarti menjelaskan.', 'Correct! 説明[せつめい]する means to explain.'],
          ['Bertanya adalah 質問[しつもん]する.', 'To ask is 質問[しつもん]する.'],
          ['Menjawab adalah 答[こた]える.', 'To answer is 答[こた]える.'],
          ['Menerjemahkan adalah 翻訳[ほんやく]する.', 'To translate is 翻訳[ほんやく]する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mempresentasikan hasil riset.', 'Complete this sentence about presenting research findings.'],
        'これから、私[わたし]たちのグループの計画[けいかく]を（　）。',
        [
          ['説明[せつめい]します', '説明[せつめい]します'],
          ['答[こた]えます', '答[こた]えます'],
          ['質問[しつもん]します', '質問[しつもん]します'],
          ['休[やす]みます', '休[やす]みます'],
        ],
        0,
        [
          ['Benar! 計画を説明します berarti saya akan menjelaskan rencananya.', 'Correct! 計画を説明します means I will explain the plan.'],
          ['答えます membutuhkan partikel に, bukan を.', '答えます takes に, not を.'],
          ['質問します berarti bertanya.', '質問します means to ask a question.'],
          ['休みます berarti beristirahat atau libur.', '休みます means to rest or be absent.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V651',
    meaning: ['soal latihan', 'practice questions; exercises'],
    usage: [
      'Gabungan 練習 (latihan) + 問題 (soal). Merujuk pada kumpulan soal latihan di buku teks atau buku persiapan JLPT.',
      'Compound of 練習 (practice) + 問題 (question). Refers to practice exercises in textbooks or JLPT prep books.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '練習問題[れんしゅうもんだい]を解[と]く', translation: ['mengerjakan soal latihan', 'to do practice exercises'] },
        { ja: '漢字[かんじ]の練習問題[れんしゅうもんだい]', translation: ['soal latihan kanji', 'kanji practice exercises'] },
      ],
      kanjiLinks: [
        { character: '練', meaning: ['melatih', 'practice'] },
        { character: '習', meaning: ['mempelajari', 'learn'] },
        { character: '問', meaning: ['soal; tanya', 'question'] },
        { character: '題', meaning: ['topik; soal', 'problem'] },
      ],
    },
    examples: [
      {
        context: ['Belajar mandiri', 'Self-study'],
        ja: '試験[しけん]の前[まえ]に、テキストの練習問題[れんしゅうもんだい]を全部[ぜんぶ]解[と]きました。',
        translation: ['Sebelum ujian, saya mengerjakan semua soal latihan di buku teks.', 'Before the exam, I worked through all the practice questions in the textbook.'],
      },
      {
        context: ['Instruksi tugas', 'Homework instructions'],
        ja: '次[つぎ]のページの練習問題[れんしゅうもんだい]を家[いえ]でやってきてください。',
        translation: ['Silakan kerjakan soal latihan di halaman berikutnya di rumah.', 'Please do the practice exercises on the next page at home.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 練習問題[れんしゅうもんだい].', 'Choose the right meaning for 練習問題[れんしゅうもんだい].'],
        '練習問題[れんしゅうもんだい]',
        [
          ['soal latihan', 'practice questions; exercises'],
          ['jadwal pelajaran', 'class schedule'],
          ['jam istirahat', 'break time'],
          ['mata pelajaran', 'school subject'],
        ],
        0,
        [
          ['Benar! 練習問題[れんしゅうもんだい] berarti soal latihan.', 'Correct! 練習問題[れんしゅうもんだい] means practice questions or exercises.'],
          ['Jadwal pelajaran adalah 時間割[じかんわり].', 'Class schedule is 時間割[じかんわり].'],
          ['Jam istirahat adalah 休[やす]み時間[じかん].', 'Break time is 休[やす]み時間[じかん].'],
          ['Mata pelajaran adalah 教科[きょうか].', 'School subject is 教科[きょうか].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang memperkuat pemahaman tata bahasa.', 'Complete this sentence about reinforcing grammar understanding.'],
        '文法[ぶんぽう]を覚[おぼ]えたら、たくさん（　）をやってみましょう。',
        [
          ['練習問題[れんしゅうもんだい]', '練習問題[れんしゅうもんだい]'],
          ['ロッカー', 'ロッカー'],
          ['昼休[ひるやす]み', '昼休[ひるやす]み'],
          ['白板[はくばん]', '白板[はくばん]'],
        ],
        0,
        [
          ['Tepat! 練習問題をやる berarti mengerjakan soal latihan.', 'Correct! 練習問題をやる means to work on practice exercises.'],
          ['ロッカー berarti loker.', 'ロッカー means locker.'],
          ['昼休み berarti istirahat makan siang.', '昼休み means lunch break.'],
          ['白板 berarti papan tulis putih.', '白板 means whiteboard.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V652',
    meaning: ['pelafalan; pengucapan', 'pronunciation'],
    usage: [
      'Cara melafalkan bunyi, kata, atau aksen dalam bahasa. Umum dipakai dengan 発音を練習する (melatih pelafalan) dan 発音がきれい (pelafalannya bagus/jelas).',
      'How sounds, words, or accents are spoken. Commonly used with 発音を練習する (to practice pronunciation) and 発音がきれい (to have clear/natural pronunciation).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '発音[はつおん]を練習[れんしゅう]する', translation: ['melatih pelafalan', 'to practice pronunciation'] },
        { ja: '発音[はつおん]がきれい', translation: ['pelafalannya bagus', 'clear pronunciation'] },
      ],
      kanjiLinks: [
        { character: '発', meaning: ['mengeluarkan; memancarkan', 'emit; utter'] },
        { character: '音', meaning: ['bunyi; suara', 'sound'] },
      ],
    },
    examples: [
      {
        context: ['Latihan berbicara', 'Speaking practice'],
        ja: '音声[おんせい]を聞[き]きながら、毎日[まいにち]発音[はつおん]を練習[れんしゅう]しています。',
        translation: ['Saya melatih pelafalan setiap hari sambil mendengarkan audio.', 'I practice pronunciation every day while listening to the audio.'],
      },
      {
        context: ['Pujian dari penutur asli', 'Compliment from a native speaker'],
        ja: 'リナさんは日本語[にほんご]の発音[はつおん]がとても自然[しぜん]ですね。',
        translation: ['Pelafalan bahasa Jepang Rina sangat alami ya.', 'Rina, your Japanese pronunciation is very natural.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 発音[はつおん].', 'Choose the right meaning for 発音[はつおん].'],
        '発音[はつおん]',
        [
          ['pelafalan', 'pronunciation'],
          ['tata bahasa', 'grammar'],
          ['kosakata', 'vocabulary'],
          ['karangan', 'essay'],
        ],
        0,
        [
          ['Benar! 発音[はつおん] berarti pelafalan atau pengucapan.', 'Correct! 発音[はつおん] means pronunciation.'],
          ['Tata bahasa adalah 文法[ぶんぽう].', 'Grammar is 文法[ぶんぽう].'],
          ['Kosakata adalah 単語[たんご].', 'Vocabulary is 単語[たんご].'],
          ['Karangan adalah 作文[さくぶん].', 'Essay is 作文[さくぶん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi komentar tentang bunyi vokal panjang bahasa Jepang.', 'Complete this remark about Japanese long vowels.'],
        '「おばさん」と「おばあさん」は（　）に気[き]をつけてください。',
        [
          ['発音[はつおん]', '発音[はつおん]'],
          ['漢字[かんじ]', '漢字[かんじ]'],
          ['時間割[じかんわり]', '時間割[じかんわり]'],
          ['体育[たいいく]', '体育[たいいく]'],
        ],
        0,
        [
          ['Benar! Panjang-pendek bunyi berkaitan langsung dengan 発音 (pelafalan).', 'Correct! Vowel length directly concerns 発音 (pronunciation).'],
          ['Kedua kata itu biasanya ditulis dengan hiragana, bukan masalah kanji.', 'Those words are usually written in hiragana rather than kanji.'],
          ['時間割 berarti jadwal pelajaran.', '時間割 means class schedule.'],
          ['体育 berarti pendidikan jasmani.', '体育 means physical education.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V653',
    meaning: ['tata bahasa', 'grammar'],
    usage: [
      'Aturan penyusunan kalimat dan pola gramatika suatu bahasa (日本語の文法).',
      'The rules of sentence structure and grammatical patterns in a language (日本語の文法).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '日本語[にほんご]の文法[ぶんぽう]', translation: ['tata bahasa Jepang', 'Japanese grammar'] },
        { ja: '文法[ぶんぽう]の間違[まちが]い', translation: ['kesalahan tata bahasa', 'grammar mistake'] },
      ],
      kanjiLinks: [
        { character: '文', meaning: ['kalimat; tulisan', 'sentence; writing'] },
        { character: '法', meaning: ['aturan; hukum', 'rule; law'] },
      ],
    },
    examples: [
      {
        context: ['Review kelas', 'Class review'],
        ja: '今日[きょう]の授業[じゅぎょう]で新[あたら]しい文法[ぶんぽう]を三[みっ]つ習[なら]いました。',
        translation: ['Di kelas hari ini kami mempelajari tiga pola tata bahasa baru.', 'In today’s class we learned three new grammar patterns.'],
      },
      {
        context: ['Koreksi karangan', 'Essay correction'],
        ja: '作文[さくぶん]の文法[ぶんぽう]を先生[せんせい]に直[なお]してもらいました。',
        translation: ['Saya meminta guru memperbaiki tata bahasa di karangan saya.', 'I had the teacher correct the grammar in my essay.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 文法[ぶんぽう].', 'Choose the right meaning for 文法[ぶんぽう].'],
        '文法[ぶんぽう]',
        [
          ['tata bahasa', 'grammar'],
          ['pelafalan', 'pronunciation'],
          ['kosakata', 'vocabulary'],
          ['bacaan tertulis', 'written passage'],
        ],
        0,
        [
          ['Benar! 文法[ぶんぽう] berarti tata bahasa.', 'Correct! 文法[ぶんぽう] means grammar.'],
          ['Pelafalan adalah 発音[はつおん].', 'Pronunciation is 発音[はつおん].'],
          ['Kosakata adalah 単語[たんご].', 'Vocabulary is 単語[たんご].'],
          ['Bacaan tertulis adalah 文章[ぶんしょう].', 'Written passage is 文章[ぶんしょう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Kata mana yang cocok untuk buku referensi pola kalimat?', 'Which word fits a reference book on sentence patterns?'],
        'N5の基本[きほん]的[てき]な（　）をまとめた本[ほん]を買[か]いました。',
        [
          ['文法[ぶんぽう]', '文法[ぶんぽう]'],
          ['黒板[こくばん]', '黒板[こくばん]'],
          ['理科[りか]', '理科[りか]'],
          ['昼休[ひるやす]み', '昼休[ひるやす]み'],
        ],
        0,
        [
          ['Tepat! 基本的な文法 berarti tata bahasa dasar.', 'Correct! 基本的な文法 means basic grammar.'],
          ['黒板 berarti papan tulis hitam.', '黒板 means blackboard.'],
          ['理科 berarti IPA.', '理科 means natural science.'],
          ['昼休み berarti istirahat makan siang.', '昼休み means lunch break.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V654',
    meaning: ['kosakata; kata satuan', 'word; vocabulary'],
    usage: [
      'Merujuk pada satu kata lepas atau daftar kata yang dihafalkan saat belajar bahasa (単語帳 = buku/kartu kosakata).',
      'Refers to individual words or vocabulary items studied in language learning (単語帳 = vocabulary notebook/flashcards).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '新[あたら]しい単語[たんご]を覚[おぼ]える', translation: ['menghafal kosakata baru', 'to memorize new vocabulary'] },
        { ja: '単語[たんご]カード', translation: ['kartu kosakata', 'vocabulary flashcards'] },
      ],
      kanjiLinks: [
        { character: '単', meaning: ['tunggal; satu', 'single'] },
        { character: '語', meaning: ['kata; bahasa', 'word; language'] },
      ],
    },
    examples: [
      {
        context: ['Target harian', 'Daily study goal'],
        ja: '毎朝[まいあさ]、電車[でんしゃ]の中[なか]で二十[にじゅう]個[こ]ずつ単語[たんご]を覚[おぼ]えています。',
        translation: ['Setiap pagi di dalam kereta saya menghafal 20 kosakata.', 'Every morning on the train I memorize 20 words at a time.'],
      },
      {
        context: ['Membaca teks', 'Reading a text'],
        ja: '知[し]らない単語[たんご]が出[で]てきたら、辞書[じしょ]で調[しら]べます。',
        translation: ['Kalau muncul kata yang belum dikenal, saya mencarinya di kamus.', 'Whenever an unfamiliar word comes up, I look it up in the dictionary.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 単語[たんご].', 'Choose the right meaning for 単語[たんご].'],
        '単語[たんご]',
        [
          ['kosakata; kata', 'word; vocabulary'],
          ['karangan', 'essay'],
          ['tata bahasa', 'grammar'],
          ['halaman', 'page'],
        ],
        0,
        [
          ['Benar! 単語[たんご] berarti kata atau kosakata.', 'Correct! 単語[たんご] means word or vocabulary.'],
          ['Karangan adalah 作文[さくぶん].', 'Essay is 作文[さくぶん].'],
          ['Tata bahasa adalah 文法[ぶんぽう].', 'Grammar is 文法[ぶんぽう].'],
          ['Halaman adalah ページ.', 'Page is ページ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mencatat kata baru di buku catatan.', 'Complete this sentence about noting down new words.'],
        'ノートに今日[きょう]習[なら]った（　）とその意味[いみ]を書[か]きました。',
        [
          ['単語[たんご]', '単語[たんご]'],
          ['図[ず]', '図[ず]'],
          ['表[ひょう]', '表[ひょう]'],
          ['ロッカー', 'ロッカー'],
        ],
        0,
        [
          ['Tepat! 単語とその意味 berarti kosakata beserta artinya.', 'Correct! 単語とその意味 means words and their meanings.'],
          ['図 berarti diagram.', '図 means diagram.'],
          ['表 berarti tabel.', '表 means table.'],
          ['ロッカー berarti loker.', 'ロッカー means locker.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V655',
    meaning: ['kanji', 'kanji (Chinese characters)'],
    usage: [
      'Aksara logografis dari Tiongkok yang digunakan bersama hiragana dan katakana dalam tulisan bahasa Jepang. Sebagian besar kanji punya bacaan onyomi dan kunyomi.',
      'Logographic characters used alongside hiragana and katakana in Japanese writing. Most kanji have both onyomi and kunyomi readings.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '漢字[かんじ]を読[よ]む', translation: ['membaca kanji', 'to read kanji'] },
        { ja: '漢字[かんじ]の書[か]き順[じゅん]', translation: ['urutan goresan kanji', 'kanji stroke order'] },
      ],
      kanjiLinks: [
        { character: '漢', meaning: ['Han; Tiongkok', 'Han; China'] },
        { character: '字', meaning: ['huruf; aksara', 'character; letter'] },
      ],
    },
    examples: [
      {
        context: ['Belajar menulis', 'Writing practice'],
        ja: 'この漢字[かんじ]は画数[かくすう]が多[おお]くて、書[か]くのが難[むずか]しいです。',
        translation: ['Kanji ini jumlah goresannya banyak sehingga sulit ditulis.', 'This kanji has many strokes and is hard to write.'],
      },
      {
        context: ['Menanyakan cara baca', 'Asking a reading'],
        ja: 'すみません、この漢字[かんじ]は何[なん]と読[よ]みますか。',
        translation: ['Permisi, kanji ini dibaca apa?', 'Excuse me, how do you read this kanji?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 漢字[かんじ].', 'Choose the right meaning for 漢字[かんじ].'],
        '漢字[かんじ]',
        [
          ['kanji', 'kanji'],
          ['hiragana', 'hiragana'],
          ['katakana', 'katakana'],
          ['pelafalan', 'pronunciation'],
        ],
        0,
        [
          ['Benar! 漢字[かんじ] adalah aksara kanji.', 'Correct! 漢字[かんじ] means kanji.'],
          ['Hiragana adalah 平仮名[ひらがな].', 'Hiragana is 平仮名[ひらがな].'],
          ['Katakana adalah 片仮名[カタカナ].', 'Katakana is 片仮名[カタカナ].'],
          ['Pelafalan adalah 発音[はつおん].', 'Pronunciation is 発音[はつおん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang membaca koran Jepang.', 'Complete this sentence about reading a Japanese newspaper.'],
        '新聞[しんぶん]には難[むずか]しい（　）がたくさん使[つか]われています。',
        [
          ['漢字[かんじ]', '漢字[かんじ]'],
          ['体育[たいいく]', '体育[たいいく]'],
          ['休[やす]み時間[じかん]', '休[やす]み時間[じかん]'],
          ['テスト', 'テスト'],
        ],
        0,
        [
          ['Tepat! Koran memakai banyak 漢字 yang sulit.', 'Correct! Newspapers use many difficult 漢字.'],
          ['体育 berarti pendidikan jasmani.', '体育 means physical education.'],
          ['休み時間 berarti jam istirahat.', '休み時間 means break time.'],
          ['テスト berarti tes.', 'テスト means test.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V656',
    meaning: ['hiragana', 'hiragana'],
    usage: [
      'Aksara fonetis melengkung dasar bahasa Jepang untuk partikel, akhiran kata kerja/sifat, dan kata asli Jepang. Dalam keseharian sering ditulis ひらがな.',
      'The rounded phonetic syllabary of Japanese used for particles, verb/adjective endings, and native words. Commonly written ひらがな in daily life.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '平仮名[ひらがな]で書[か]く', translation: ['menulis dengan hiragana', 'to write in hiragana'] },
        { ja: '平仮名[ひらがな]の表[ひょう]', translation: ['tabel hiragana', 'hiragana chart'] },
      ],
      kanjiLinks: [
        { character: '平', meaning: ['datar; biasa', 'flat; plain'] },
        { character: '仮', meaning: ['sementara; pinjaman', 'temporary; borrowed'] },
        { character: '名', meaning: ['nama; huruf', 'name; letter'] },
      ],
    },
    examples: [
      {
        context: ['Langkah pertama belajar', 'First step in learning'],
        ja: '日本語[にほんご]を始[はじ]めたとき、まず平仮名[ひらがな]を全部[ぜんぶ]覚[おぼ]えました。',
        translation: ['Saat mulai belajar bahasa Jepang, pertama-tama saya menghafal semua hiragana.', 'When I started learning Japanese, I memorized all the hiragana first.'],
      },
      {
        context: ['Mengisi formulir', 'Filling in a form'],
        ja: '漢字[かんじ]が分[わ]からないときは、平仮名[ひらがな]で書[か]いてもいいです。',
        translation: ['Kalau tidak tahu kanjinya, boleh ditulis dengan hiragana.', 'If you do not know the kanji, you may write it in hiragana.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 平仮名[ひらがな].', 'Choose the right meaning for 平仮名[ひらがな].'],
        '平仮名[ひらがな]',
        [
          ['hiragana', 'hiragana'],
          ['katakana', 'katakana'],
          ['kanji', 'kanji'],
          ['karangan', 'essay'],
        ],
        0,
        [
          ['Benar! 平仮名[ひらがな] adalah hiragana.', 'Correct! 平仮名[ひらがな] is hiragana.'],
          ['Katakana adalah 片仮名[カタカナ].', 'Katakana is 片仮名[カタカナ].'],
          ['Kanji adalah 漢字[かんじ].', 'Kanji is 漢字[かんじ].'],
          ['Karangan adalah 作文[さくぶん].', 'Essay is 作文[さくぶん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang buku cerita anak-anak di Jepang.', 'Complete this sentence about Japanese children’s picture books.'],
        '子[こ]ども向[む]けの絵本[えほん]は、ほとんど（　）で書[か]かれています。',
        [
          ['平仮名[ひらがな]', '平仮名[ひらがな]'],
          ['数学[すうがく]', '数学[すうがく]'],
          ['歴史[れきし]', '歴史[れきし]'],
          ['宿題[しゅくだい]', '宿題[しゅくだい]'],
        ],
        0,
        [
          ['Benar! Buku bergambar anak hampir seluruhnya ditulis dengan 平仮名 (hiragana).', 'Correct! Children’s picture books are written mostly in 平仮名 (hiragana).'],
          ['数学 berarti matematika.', '数学 means mathematics.'],
          ['歴史 berarti sejarah.', '歴史 means history.'],
          ['宿題 berarti PR.', '宿題 means homework.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V657',
    meaning: ['katakana', 'katakana'],
    usage: [
      'Aksara fonetis bersudut tegas yang dipakai untuk kata serapan asing (コーヒー, テスト), nama asing, dan onomatope. Dalam keseharian sering ditulis カタカナ.',
      'The angular phonetic syllabary used for foreign loanwords (コーヒー, テスト), foreign names, and onomatopoeia. Commonly written カタカナ in daily life.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '片仮名[カタカナ]で書[か]く', translation: ['menulis dengan katakana', 'to write in katakana'] },
        { ja: '片仮名[カタカナ]の単語[たんご]', translation: ['kata serapan katakana', 'katakana words'] },
      ],
      kanjiLinks: [
        { character: '片', meaning: ['sebelah; bagian', 'one side; fragment'] },
        { character: '仮', meaning: ['sementara; pinjaman', 'temporary'] },
        { character: '名', meaning: ['nama; huruf', 'name'] },
      ],
    },
    examples: [
      {
        context: ['Menulis nama sendiri', 'Writing one’s name'],
        ja: '外国[がいこく]の人[ひと]の名前[なまえ]はふつう片仮名[カタカナ]で書[か]きます。',
        translation: ['Nama orang asing biasanya ditulis dengan katakana.', 'Foreign names are usually written in katakana.'],
      },
      {
        context: ['Menu kafe', 'Café menu'],
        ja: 'カフェのメニューは片仮名[カタカナ]が多[おお]くて、少[すこ]し読[よ]みにくいです。',
        translation: ['Menu kafe banyak memakai katakana sehingga agak sulit dibaca.', 'Café menus have a lot of katakana, making them a bit hard to read.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 片仮名[カタカナ].', 'Choose the right meaning for 片仮名[カタカナ].'],
        '片仮名[カタカナ]',
        [
          ['katakana', 'katakana'],
          ['hiragana', 'hiragana'],
          ['kanji', 'kanji'],
          ['bacaan tertulis', 'written text'],
        ],
        0,
        [
          ['Benar! 片仮名[カタカナ] adalah aksara katakana.', 'Correct! 片仮名[カタカナ] is katakana.'],
          ['Hiragana adalah 平仮名[ひらがな].', 'Hiragana is 平仮名[ひらがな].'],
          ['Kanji adalah 漢字[かんじ].', 'Kanji is 漢字[かんじ].'],
          ['Bacaan tertulis adalah 文章[ぶんしょう].', 'Written text is 文章[ぶんしょう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menulis kata serapan bahasa asing.', 'Complete this sentence about writing foreign loanwords.'],
        '「パソコン」や「ノート」のような外来語[がいらいご]は（　）を使[つか]います。',
        [
          ['片仮名[カタカナ]', '片仮名[カタカナ]'],
          ['音読[おんどく]', '音読[おんどく]'],
          ['復習[ふくしゅう]', '復習[ふくしゅう]'],
          ['黒板[こくばん]', '黒板[こくばん]'],
        ],
        0,
        [
          ['Tepat! Kata serapan asing ditulis memakai 片仮名 (katakana).', 'Correct! Foreign loanwords use 片仮名 (katakana).'],
          ['音読 berarti membaca nyaring.', '音読 means reading aloud.'],
          ['復習 berarti mengulang pelajaran.', '復習 means review.'],
          ['黒板 berarti papan tulis hitam.', '黒板 means blackboard.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V658',
    meaning: ['bacaan tertulis; paragraf; teks', 'passage; text; sentence'],
    usage: [
      'Menyebut rangkaian kalimat atau bacaan tertulis, misalnya teks bacaan ujian (短い文章を読む) atau kalimat yang ditulis siswa.',
      'Refers to a written passage, paragraph, or block of text, such as a reading comprehension passage (短い文章を読む).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '短[みじか]い文章[ぶんしょう]を読[よ]む', translation: ['membaca teks pendek', 'to read a short passage'] },
        { ja: '文章[ぶんしょう]を書[か]く', translation: ['menulis teks / paragraf', 'to write a text'] },
      ],
      kanjiLinks: [
        { character: '文', meaning: ['kalimat; teks', 'sentence; text'] },
        { character: '章', meaning: ['bab; bagian tulisan', 'chapter; section'] },
      ],
    },
    examples: [
      {
        context: ['Latihan membaca', 'Reading exercise'],
        ja: '次[つぎ]の文章[ぶんしょう]をよく読[よ]んで、正[ただ]しい答[こた]えを選[えら]んでください。',
        translation: ['Bacalah teks berikut dengan saksama lalu pilih jawaban yang benar.', 'Read the following passage carefully and choose the correct answer.'],
      },
      {
        context: ['Pujian guru', 'Teacher’s feedback'],
        ja: 'とても分[わ]かりやすい文章[ぶんしょう]を書[か]けるようになりましたね。',
        translation: ['Kamu sudah bisa menulis teks yang sangat mudah dipahami ya.', 'You have become able to write very clear passages.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 文章[ぶんしょう].', 'Choose the right meaning for 文章[ぶんしょう].'],
        '文章[ぶんしょう]',
        [
          ['bacaan tertulis; teks', 'passage; text'],
          ['kata satuan', 'single word'],
          ['diagram', 'diagram'],
          ['baris', 'line'],
        ],
        0,
        [
          ['Benar! 文章[ぶんしょう] berarti bacaan tertulis, teks, atau rangkaian kalimat.', 'Correct! 文章[ぶんしょう] means a written passage or text.'],
          ['Kata satuan adalah 単語[たんご].', 'Single word is 単語[たんご].'],
          ['Diagram adalah 図[ず].', 'Diagram is 図[ず].'],
          ['Baris adalah 行[ぎょう].', 'Line is 行[ぎょう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang isi bagian membaca di ujian JLPT.', 'Complete this sentence about the reading section of a test.'],
        '試験[しけん]の最後[さいご]に、長[なが]い（　）を読[よ]む問題[もんだい]がありました。',
        [
          ['文章[ぶんしょう]', '文章[ぶんしょう]'],
          ['ロッカー', 'ロッカー'],
          ['体育[たいいく]', '体育[たいいく]'],
          ['白板[はくばん]', '白板[はくばん]'],
        ],
        0,
        [
          ['Benar! 長い文章を読む berarti membaca teks bacaan yang panjang.', 'Correct! 長い文章を読む means to read a long passage.'],
          ['ロッカー berarti loker.', 'ロッカー means locker.'],
          ['体育 berarti pendidikan jasmani.', '体育 means physical education.'],
          ['白板 berarti papan tulis putih.', '白板 means whiteboard.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V659',
    meaning: ['karangan; esai', 'composition; essay'],
    usage: [
      'Tulisan karangan yang dibuat sebagai tugas sekolah atau latihan menulis. Biasanya berpasangan dengan 作文を書く (menulis karangan).',
      'An essay or written composition assigned at school or for writing practice. Typically pairs with 作文を書く (to write an essay).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '作文[さくぶん]を書[か]く', translation: ['menulis karangan', 'to write an essay'] },
        { ja: '日本語[にほんご]の作文[さくぶん]', translation: ['karangan bahasa Jepang', 'Japanese composition'] },
      ],
      kanjiLinks: [
        { character: '作', meaning: ['membuat', 'make; compose'] },
        { character: '文', meaning: ['kalimat; tulisan', 'sentence; writing'] },
      ],
    },
    examples: [
      {
        context: ['Tugas menulis', 'Writing assignment'],
        ja: '夏休[なつやす]みの思[おも]い出[で]について、短[みじか]い作文[さくぶん]を書[か]きました。',
        translation: ['Saya menulis karangan singkat tentang kenangan liburan musim panas.', 'I wrote a short essay about my summer vacation memories.'],
      },
      {
        context: ['Minta koreksi', 'Asking for review'],
        ja: '先生[せんせい]、この作文[さくぶん]をチェックしていただけますか。',
        translation: ['Pak/Bu Guru, bisakah Anda memeriksa karangan ini?', 'Teacher, could you please check this essay?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 作文[さくぶん].', 'Choose the right meaning for 作文[さくぶん].'],
        '作文[さくぶん]',
        [
          ['karangan; esai', 'composition; essay'],
          ['dikte', 'dictation'],
          ['ujian', 'exam'],
          ['tata bahasa', 'grammar'],
        ],
        0,
        [
          ['Benar! 作文[さくぶん] berarti karangan atau esai.', 'Correct! 作文[さくぶん] means composition or essay.'],
          ['Dikte adalah 書[か]き取[と]り.', 'Dictation is 書[か]き取[と]り.'],
          ['Ujian adalah 試験[しけん].', 'Exam is 試験[しけん].'],
          ['Tata bahasa adalah 文法[ぶんぽう].', 'Grammar is 文法[ぶんぽう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi tugas akhir pekan di kelas menulis berikut.', 'Complete this weekend writing-class assignment.'],
        '「私[わたし]のふるさと」というテーマで、四百字[よんひゃくじ]の（　）を書[か]きます。',
        [
          ['作文[さくぶん]', '作文[さくぶん]'],
          ['表[ひょう]', '表[ひょう]'],
          ['時間割[じかんわり]', '時間割[じかんわり]'],
          ['休[やす]み時間[じかん]', '休[やす]み時間[じかん]'],
        ],
        0,
        [
          ['Benar! 四百字の作文を書く berarti menulis karangan sepanjang 400 karakter.', 'Correct! 四百字の作文を書く means to write a 400-character essay.'],
          ['表 berarti tabel.', '表 means table.'],
          ['時間割 berarti jadwal pelajaran.', '時間割 means class schedule.'],
          ['休み時間 berarti jam istirahat.', '休み時間 means break time.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V660',
    meaning: ['mata pelajaran', 'school subject'],
    usage: [
      'Menyebut bidang pelajaran di sekolah (seperti 数学, 理科, 歴史, 体育). Juga membentuk kata 教科書 (buku teks pelajaran).',
      'Refers to a school subject (such as 数学, 理科, 歴史, 体育). Also forms the word 教科書 (textbook).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '好[す]きな教科[きょうか]', translation: ['mata pelajaran favorit', 'favorite school subject'] },
        { ja: '得意[とくい]な教科[きょうか]', translation: ['mata pelajaran yang dikuasai', 'subject one is good at'] },
      ],
      kanjiLinks: [
        { character: '教', meaning: ['mengajar', 'teach'] },
        { character: '科', meaning: ['bidang; jurusan', 'subject; branch'] },
      ],
    },
    examples: [
      {
        context: ['Obrolan siswa', 'Students chatting'],
        ja: '学校[がっこう]の教科[きょうか]の中[なか]で、歴史[れきし]が一番[いちばん]好[す]きです。',
        translation: ['Di antara semua mata pelajaran di sekolah, saya paling suka sejarah.', 'Among all school subjects, I like history the best.'],
      },
      {
        context: ['Mempersiapkan ujian', 'Preparing for exams'],
        ja: '明日[あした]の試験[しけん]は五[いつ]つの教科[きょうか]があります。',
        translation: ['Ujian besok mencakup lima mata pelajaran.', 'Tomorrow’s exam covers five subjects.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 教科[きょうか].', 'Choose the right meaning for 教科[きょうか].'],
        '教科[きょうか]',
        [
          ['mata pelajaran', 'school subject'],
          ['jam istirahat', 'break time'],
          ['soal latihan', 'practice questions'],
          ['kesalahan', 'mistake'],
        ],
        0,
        [
          ['Benar! 教科[きょうか] berarti mata pelajaran.', 'Correct! 教科[きょうか] means school subject.'],
          ['Jam istirahat adalah 休[やす]み時間[じかん].', 'Break time is 休[やす]み時間[じかん].'],
          ['Soal latihan adalah 練習問題[れんしゅうもんだい].', 'Practice questions are 練習問題[れんしゅうもんだい].'],
          ['Kesalahan adalah 間違[まちが]い.', 'Mistake is 間違[まちが]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan tentang pelajaran yang disukai di sekolah.', 'Complete this question about favorite classes at school.'],
        '高校[こうこう]のとき、どの（　）が一番[いちばん]得意[とくい]でしたか。',
        [
          ['教科[きょうか]', '教科[きょうか]'],
          ['黒板[こくばん]', '黒板[こくばん]'],
          ['行[ぎょう]', '行[ぎょう]'],
          ['ページ', 'ページ'],
        ],
        0,
        [
          ['Tepat! どの教科 berarti mata pelajaran yang mana.', 'Correct! どの教科 means which school subject.'],
          ['黒板 berarti papan tulis hitam.', '黒板 means blackboard.'],
          ['行 berarti baris.', '行 means line.'],
          ['ページ berarti halaman.', 'ページ means page.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V661',
    meaning: ['matematika', 'mathematics; math'],
    usage: [
      'Mata pelajaran matematika mulai tingkat SMP, SMA, hingga universitas. (Di SD biasanya disebut 算数 さんすう.)',
      'Mathematics as a subject from junior high school onward. (In elementary school it is called 算数 さんすう.)',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '数学[すうがく]の授業[じゅぎょう]', translation: ['pelajaran matematika', 'math class'] },
        { ja: '数学[すうがく]の問題[もんだい]', translation: ['soal matematika', 'math problem'] },
      ],
      kanjiLinks: [
        { character: '数', meaning: ['angka; jumlah', 'number'] },
        { character: '学', meaning: ['ilmu; belajar', 'study; science'] },
      ],
    },
    examples: [
      {
        context: ['Belajar kelompok', 'Study group'],
        ja: '数学[すうがく]の宿題[しゅくだい]が難[むずか]しくて、友達[ともだち]に教[おし]えてもらいました。',
        translation: ['PR matematika sulit, jadi saya minta diajari teman.', 'The math homework was hard, so I had a friend teach me.'],
      },
      {
        context: ['Bakat akademik', 'Academic strength'],
        ja: '兄[あに]は数学[すうがく]が得意[とくい]で、大学[だいがく]でも研究[けんきゅう]しています。',
        translation: ['Kakak laki-laki saya jago matematika dan juga menelitinya di universitas.', 'My older brother is good at math and studies it at university too.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 数学[すうがく].', 'Choose the right meaning for 数学[すうがく].'],
        '数学[すうがく]',
        [
          ['matematika', 'mathematics'],
          ['sejarah', 'history'],
          ['IPA', 'natural science'],
          ['pendidikan jasmani', 'physical education'],
        ],
        0,
        [
          ['Benar! 数学[すうがく] berarti matematika.', 'Correct! 数学[すうがく] means mathematics.'],
          ['Sejarah adalah 歴史[れきし].', 'History is 歴史[れきし].'],
          ['IPA adalah 理科[りか].', 'Natural science is 理科[りか].'],
          ['Pendidikan jasmani adalah 体育[たいいく].', 'Physical education is 体育[たいいく].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menghitung rumus di kelas.', 'Complete this sentence about calculating formulas in class.'],
        '計算[けいさん]が好[す]きなので、（　）の時間[じかん]がいつも楽[たの]しみです。',
        [
          ['数学[すうがく]', '数学[すうがく]'],
          ['歴史[れきし]', '歴史[れきし]'],
          ['体育[たいいく]', '体育[たいいく]'],
          ['作文[さくぶん]', '作文[さくぶん]'],
        ],
        0,
        [
          ['Tepat! 計算 (berhitung) paling erat kaitannya dengan 数学 (matematika).', 'Correct! 計算 (calculation) is tied to 数学 (mathematics).'],
          ['歴史 berarti sejarah.', '歴史 means history.'],
          ['体育 berarti olahraga/penjaskes.', '体育 means physical education.'],
          ['作文 berarti karangan.', '作文 means essay.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V662',
    meaning: ['sejarah', 'history'],
    usage: [
      'Menyebut mata pelajaran sejarah maupun sejarah suatu negara, kota, atau budaya (日本の歴史 = sejarah Jepang).',
      'Refers both to history as a school subject and the history of a country, city, or culture (日本の歴史 = Japanese history).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '日本[にほん]の歴史[れきし]', translation: ['sejarah Jepang', 'Japanese history'] },
        { ja: '歴史[れきし]の本[ほん]', translation: ['buku sejarah', 'history book'] },
      ],
      kanjiLinks: [
        { character: '歴', meaning: ['perjalanan waktu', 'chronicle; pass through'] },
        { character: '史', meaning: ['catatan sejarah', 'history; record'] },
      ],
    },
    examples: [
      {
        context: ['Kunjungan ke Kyoto', 'Visiting Kyoto'],
        ja: '京都[きょうと]には歴史[れきし]のあるお寺[てら]がたくさん残[のこ]っています。',
        translation: ['Di Kyoto masih banyak kuil bersejarah yang tersisa.', 'Many historic temples remain in Kyoto.'],
      },
      {
        context: ['Minat belajar', 'Study interest'],
        ja: '世界[せかい]の歴史[れきし]を勉強[べんきょう]するのが好[す]きです。',
        translation: ['Saya suka mempelajari sejarah dunia.', 'I enjoy studying world history.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 歴史[れきし].', 'Choose the right meaning for 歴史[れきし].'],
        '歴史[れきし]',
        [
          ['sejarah', 'history'],
          ['matematika', 'mathematics'],
          ['IPA', 'natural science'],
          ['tata bahasa', 'grammar'],
        ],
        0,
        [
          ['Benar! 歴史[れきし] berarti sejarah.', 'Correct! 歴史[れきし] means history.'],
          ['Matematika adalah 数学[すうがく].', 'Mathematics is 数学[すうがく].'],
          ['IPA adalah 理科[りか].', 'Natural science is 理科[りか].'],
          ['Tata bahasa adalah 文法[ぶんぽう].', 'Grammar is 文法[ぶんぽう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengunjungi museum sejarah.', 'Complete this sentence about visiting a historical museum.'],
        'この博物館[はくぶつかん]では、江戸時代[えどじだい]の（　）について学[まな]べます。',
        [
          ['歴史[れきし]', '歴史[れきし]'],
          ['数学[すうがく]', '数学[すうがく]'],
          ['体育[たいいく]', '体育[たいいく]'],
          ['発音[はつおん]', '発音[はつおん]'],
        ],
        0,
        [
          ['Benar! 江戸時代の歴史 berarti sejarah zaman Edo.', 'Correct! 江戸時代の歴史 means the history of the Edo period.'],
          ['数学 berarti matematika.', '数学 means mathematics.'],
          ['体育 berarti pendidikan jasmani.', '体育 means physical education.'],
          ['発音 berarti pelafalan.', '発音 means pronunciation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V663',
    meaning: ['IPA; ilmu pengetahuan alam', 'natural science (school subject)'],
    usage: [
      'Mata pelajaran ilmu pengetahuan alam di sekolah (mencakup fisika, kimia, biologi, dan kebumian dasar).',
      'The school subject of natural science (covering basic physics, chemistry, biology, and earth science).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '理科[りか]の実験[じっけん]', translation: ['percobaan IPA', 'science experiment'] },
        { ja: '理科室[りかしつ]', translation: ['ruang laboratorium IPA', 'science lab'] },
      ],
      kanjiLinks: [
        { character: '理', meaning: ['nalar; prinsip alam', 'logic; natural principle'] },
        { character: '科', meaning: ['bidang studi', 'subject; department'] },
      ],
    },
    examples: [
      {
        context: ['Praktikum sekolah', 'School lab'],
        ja: '今日[きょう]の理科[りか]の授業[じゅぎょう]で、植物[しょくぶつ]を観察[かんさつ]しました。',
        translation: ['Di pelajaran IPA hari ini kami mengamati tumbuhan.', 'In today’s science class we observed plants.'],
      },
      {
        context: ['Ruang belajar', 'Moving classrooms'],
        ja: '次[つぎ]は理科[りか]なので、三階[さんがい]の理科室[りかしつ]へ行[い]きましょう。',
        translation: ['Berikutnya pelajaran IPA, jadi ayo ke ruang lab IPA di lantai tiga.', 'Next is science, so let us head to the science room on the third floor.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 理科[りか].', 'Choose the right meaning for 理科[りか].'],
        '理科[りか]',
        [
          ['IPA; ilmu pengetahuan alam', 'natural science (school subject)'],
          ['sejarah', 'history'],
          ['pendidikan jasmani', 'physical education'],
          ['matematika', 'mathematics'],
        ],
        0,
        [
          ['Benar! 理科[りか] adalah mata pelajaran IPA.', 'Correct! 理科[りか] is the school subject natural science.'],
          ['Sejarah adalah 歴史[れきし].', 'History is 歴史[れきし].'],
          ['Pendidikan jasmani adalah 体育[たいいく].', 'Physical education is 体育[たいいく].'],
          ['Matematika adalah 数学[すうがく].', 'Mathematics is 数学[すうがく].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang melakukan eksperimen sains di sekolah.', 'Complete this sentence about doing experiments at school.'],
        '実験[じっけん]がおもしろいので、（　）が一番[いちばん]好[す]きな教科[きょうか]です。',
        [
          ['理科[りか]', '理科[りか]'],
          ['歴史[れきし]', '歴史[れきし]'],
          ['文法[ぶんぽう]', '文法[ぶんぽう]'],
          ['作文[さくぶん]', '作文[さくぶん]'],
        ],
        0,
        [
          ['Tepat! 実験 (eksperimen) dilakukan pada pelajaran 理科 (IPA).', 'Correct! 実験 (experiments) belong to 理科 (science).'],
          ['歴史 berarti sejarah.', '歴史 means history.'],
          ['文法 berarti tata bahasa.', '文法 means grammar.'],
          ['作文 berarti karangan.', '作文 means essay.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V664',
    meaning: ['pendidikan jasmani; olahraga sekolah', 'physical education (PE)'],
    usage: [
      'Mata pelajaran olahraga di sekolah. Sering dijumpai pula dalam kata 体育館 (gedung olahraga sekolah).',
      'Physical education as a school subject. Also appears in 体育館 (school gymnasium).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '体育[たいいく]の授業[じゅぎょう]', translation: ['pelajaran olahraga', 'PE class'] },
        { ja: '体育館[たいいくかん]', translation: ['gedung olahraga', 'gymnasium'] },
      ],
      kanjiLinks: [
        { character: '体', meaning: ['tubuh', 'body'] },
        { character: '育', meaning: ['membina; menumbuhkan', 'raise; educate'] },
      ],
    },
    examples: [
      {
        context: ['Hari hujan di sekolah', 'Rainy day at school'],
        ja: '雨[あめ]が降[ふ]っているので、今日[きょう]の体育[たいいく]は体育館[たいいくかん]で行[おこな]います。',
        translation: ['Karena sedang hujan, pelajaran olahraga hari ini diadakan di gedung olahraga.', 'Since it is raining, today’s PE class will be held in the gym.'],
      },
      {
        context: ['Menyiapkan perlengkapan', 'Packing school gear'],
        ja: '明日[あした]は体育[たいいく]があるから、運動靴[うんどうぐつ]を忘[わす]れないでね。',
        translation: ['Besok ada pelajaran olahraga, jadi jangan lupa sepatu olahraga ya.', 'We have PE tomorrow, so do not forget your sneakers.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 体育[たいいく].', 'Choose the right meaning for 体育[たいいく].'],
        '体育[たいいく]',
        [
          ['pendidikan jasmani', 'physical education'],
          ['IPA', 'natural science'],
          ['matematika', 'mathematics'],
          ['sejarah', 'history'],
        ],
        0,
        [
          ['Benar! 体育[たいいく] berarti pendidikan jasmani (PE).', 'Correct! 体育[たいいく] means physical education.'],
          ['IPA adalah 理科[りか].', 'Natural science is 理科[りか].'],
          ['Matematika adalah 数学[すうがく].', 'Mathematics is 数学[すうがく].'],
          ['Sejarah adalah 歴史[れきし].', 'History is 歴史[れきし].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang bermain basket saat pelajaran sekolah.', 'Complete this sentence about playing basketball in school class.'],
        '午後[ごご]の（　）の時間[じかん]に、クラスのみんなでバスケットボールをしました。',
        [
          ['体育[たいいく]', '体育[たいいく]'],
          ['数学[すうがく]', '数学[すうがく]'],
          ['音読[おんどく]', '音読[おんどく]'],
          ['書[か]き取[と]り', '書[か]き取[と]り'],
        ],
        0,
        [
          ['Tepat! Bermain basket di jam sekolah berlangsung saat 体育 (penjaskes).', 'Correct! Playing basketball in class takes place during 体育 (PE).'],
          ['数学 berarti matematika.', '数学 means mathematics.'],
          ['音読 berarti membaca nyaring.', '音読 means reading aloud.'],
          ['書き取り berarti dikte.', '書き取り means dictation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V665',
    meaning: ['membaca nyaring', 'reading aloud'],
    usage: [
      'Teknik membaca teks dengan bersuara (音 = suara + 読 = membaca) untuk melatih pelafalan dan kelancaran. Dapat dipakai dengan する (音読する).',
      'Reading a text out loud (音 = sound + 読 = read) to build pronunciation and fluency. Can take する (音読する).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '文章[ぶんしょう]を音読[おんどく]する', translation: ['membaca teks dengan nyaring', 'to read a passage aloud'] },
        { ja: '毎日[まいにち]の音読[おんどく]', translation: ['latihan membaca nyaring harian', 'daily reading aloud'] },
      ],
      kanjiLinks: [
        { character: '音', meaning: ['suara; bunyi', 'sound'] },
        { character: '読', meaning: ['membaca', 'read'] },
      ],
    },
    examples: [
      {
        context: ['Instruksi di kelas bahasa', 'Language class instruction'],
        ja: 'では、全員[ぜんいん]で一緒[いっしょ]にこの会話[かいわ]を音読[おんどく]しましょう。',
        translation: ['Baiklah, mari kita semua membaca dialog ini dengan nyaring bersama-sama.', 'Now let us all read this dialogue aloud together.'],
      },
      {
        context: ['Tips belajar berbicara', 'Speaking study tip'],
        ja: '声[こえ]に出[だ]して音読[おんどく]すると、表現[ひょうげん]が覚[おぼ]えやすくなります。',
        translation: ['Jika membaca nyaring dengan bersuara, ungkapan jadi lebih mudah diingat.', 'Reading aloud makes expressions easier to remember.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 音読[おんどく].', 'Choose the right meaning for 音読[おんどく].'],
        '音読[おんどく]',
        [
          ['membaca nyaring', 'reading aloud'],
          ['dikte', 'dictation'],
          ['latihan menyimak', 'listening practice'],
          ['mengulang pelajaran', 'reviewing lessons'],
        ],
        0,
        [
          ['Benar! 音読[おんどく] berarti membaca nyaring.', 'Correct! 音読[おんどく] means reading aloud.'],
          ['Dikte adalah 書[か]き取[と]り.', 'Dictation is 書[か]き取[と]り.'],
          ['Latihan menyimak adalah 聞[き]き取[と]り.', 'Listening practice is 聞[き]き取[と]り.'],
          ['Mengulang pelajaran adalah 復習[ふくしゅう].', 'Reviewing lessons is 復習[ふくしゅう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang tugas membaca bersuara di rumah.', 'Complete this sentence about an aloud-reading homework task.'],
        '発音[はつおん]を良[よ]くするために、教科書[きょうかしょ]を三回[さんかい]（　）しました。',
        [
          ['音読[おんどく]', '音読[おんどく]'],
          ['黒板[こくばん]', '黒板[こくばん]'],
          ['ロッカー', 'ロッカー'],
          ['時間割[じかんわり]', '時間割[じかんわり]'],
        ],
        0,
        [
          ['Benar! 教科書を三回音読しました berarti membaca buku teks dengan nyaring tiga kali.', 'Correct! 教科書を三回音読しました means read the textbook aloud three times.'],
          ['黒板 berarti papan tulis hitam.', '黒板 means blackboard.'],
          ['ロッカー berarti loker.', 'ロッカー means locker.'],
          ['時間割 berarti jadwal pelajaran.', '時間割 means class schedule.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V666',
    meaning: ['papan tulis hitam', 'blackboard; chalkboard'],
    usage: [
      'Papan tulis kapur berwarna hitam atau hijau tua yang umum di ruang kelas Jepang. Pasangan alaminya: 黒板に書く (menulis di papan tulis) dan 黒板を消す (menghapus papan tulis).',
      'Chalkboard (black or dark green) common in Japanese classrooms. Natural pairs: 黒板に書く (to write on the board) and 黒板を消す (to erase the board).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '黒板[こくばん]に書[か]く', translation: ['menulis di papan tulis hitam', 'to write on the blackboard'] },
        { ja: '黒板[こくばん]を消[け]す', translation: ['menghapus papan tulis hitam', 'to erase the blackboard'] },
      ],
      kanjiLinks: [
        { character: '黒', meaning: ['hitam', 'black'] },
        { character: '板', meaning: ['papan', 'board'] },
      ],
    },
    examples: [
      {
        context: ['Mencatat di kelas', 'Taking notes in class'],
        ja: '先生[せんせい]が黒板[こくばん]に書[か]いた例文[れいぶん]をノートに写[うつ]しました。',
        translation: ['Saya menyalin kalimat contoh yang ditulis guru di papan tulis ke buku catatan.', 'I copied the example sentence the teacher wrote on the blackboard into my notebook.'],
      },
      {
        context: ['Piket kelas', 'Classroom duty'],
        ja: '授業[じゅぎょう]が終[お]わったら、黒板[こくばん]をきれいに消[け]しましょう。',
        translation: ['Setelah kelas selesai, mari hapus papan tulis sampai bersih.', 'Let us erase the blackboard cleanly after class ends.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 黒板[こくばん].', 'Choose the right meaning for 黒板[こくばん].'],
        '黒板[こくばん]',
        [
          ['papan tulis hitam', 'blackboard; chalkboard'],
          ['papan tulis putih', 'whiteboard'],
          ['loker', 'locker'],
          ['tabel', 'table'],
        ],
        0,
        [
          ['Benar! 黒板[こくばん] berarti papan tulis hitam (kapur).', 'Correct! 黒板[こくばん] means blackboard or chalkboard.'],
          ['Papan tulis putih adalah 白板[はくばん] atau ホワイトボード.', 'Whiteboard is 白板[はくばん] or ホワイトボード.'],
          ['Loker adalah ロッカー.', 'Locker is ロッカー.'],
          ['Tabel adalah 表[ひょう].', 'Table is 表[ひょう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat siswa yang duduk di barisan belakang.', 'Complete this sentence from a student sitting in the back row.'],
        '後[うし]ろの席[せき]からだと、（　）の字[じ]が少[すこ]し見[み]えにくいです。',
        [
          ['黒板[こくばん]', '黒板[こくばん]'],
          ['昼休[ひるやす]み', '昼休[ひるやす]み'],
          ['宿題[しゅくだい]', '宿題[しゅくだい]'],
          ['発音[はつおん]', '発音[はつおん]'],
        ],
        0,
        [
          ['Tepat! 黒板の字 berarti tulisan di papan tulis hitam.', 'Correct! 黒板の字 means the writing on the blackboard.'],
          ['昼休み berarti istirahat makan siang.', '昼休み means lunch break.'],
          ['宿題 berarti PR.', '宿題 means homework.'],
          ['発音 berarti pelafalan.', '発音 means pronunciation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V667',
    meaning: ['papan tulis putih', 'whiteboard'],
    usage: [
      'Papan tulis putih untuk spidol yang sering dipakai di ruang rapat, les, atau kelas modern. Dalam percakapan sehari-hari, kata serapan ホワイトボード juga sangat umum.',
      'Whiteboard used with markers in meeting rooms, language schools, and modern classrooms. In everyday speech, the loanword ホワイトボード is also very common.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '白板[はくばん]に書[か]く', translation: ['menulis di papan tulis putih', 'to write on the whiteboard'] },
        { ja: '白板[はくばん]のペン', translation: ['spidol papan tulis putih', 'whiteboard marker'] },
      ],
      nuance: [
        {
          compareTerm: 'ホワイトボード',
          diff: [
            '白板 adalah istilah kanji resmi untuk papan tulis putih; dalam percakapan sehari-hari di kantor dan sekolah modern, ホワイトボード lebih sering terdengar.',
            '白板 is the kanji term for whiteboard; in modern everyday office and classroom speech, ホワイトボード is heard even more frequently.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '白', meaning: ['putih', 'white'] },
        { character: '板', meaning: ['papan', 'board'] },
      ],
    },
    examples: [
      {
        context: ['Diskusi kelompok', 'Group discussion'],
        ja: 'グループの意見[いけん]を白板[はくばん]にまとめて書[か]きました。',
        translation: ['Kami merangkum dan menuliskan pendapat kelompok di papan tulis putih.', 'We summarized and wrote the group’s ideas on the whiteboard.'],
      },
      {
        context: ['Persiapan kelas', 'Setting up the room'],
        ja: '白板[はくばん]用[よう]の赤[あか]いペンを二本[にほん]用意[ようい]しました。',
        translation: ['Saya menyiapkan dua spidol merah khusus papan tulis putih.', 'I prepared two red markers for the whiteboard.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 白板[はくばん].', 'Choose the right meaning for 白板[はくばん].'],
        '白板[はくばん]',
        [
          ['papan tulis putih', 'whiteboard'],
          ['papan tulis hitam', 'blackboard'],
          ['halaman', 'page'],
          ['diagram', 'diagram'],
        ],
        0,
        [
          ['Benar! 白板[はくばん] berarti papan tulis putih.', 'Correct! 白板[はくばん] means whiteboard.'],
          ['Papan tulis hitam adalah 黒板[こくばん].', 'Blackboard is 黒板[こくばん].'],
          ['Halaman adalah ページ.', 'Page is ページ.'],
          ['Diagram adalah 図[ず].', 'Diagram is 図[ず].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menulis jadwal dengan spidol.', 'Complete this sentence about writing a schedule with a marker.'],
        '会議室[かいぎしつ]の（　）に、今日[きょう]の予定[よてい]がマーカーで書[か]いてあります。',
        [
          ['白板[はくばん]', '白板[はくばん]'],
          ['作文[さくぶん]', '作文[さくぶん]'],
          ['歴史[れきし]', '歴史[れきし]'],
          ['数学[すうがく]', '数学[すうがく]'],
        ],
        0,
        [
          ['Tepat! マーカー (spidol) dipakai pada 白板 (papan tulis putih).', 'Correct! A marker is used on a 白板 (whiteboard).'],
          ['作文 berarti karangan.', '作文 means essay.'],
          ['歴史 berarti sejarah.', '歴史 means history.'],
          ['数学 berarti matematika.', '数学 means mathematics.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V668',
    meaning: ['loker', 'locker'],
    usage: [
      'Lemari kecil berkunci untuk menyimpan tas, buku, atau barang pribadi di sekolah, gym, maupun stasiun (コインロッカー = loker koin).',
      'Small lockable cabinet for storing bags, books, or belongings at school, gyms, or stations (コインロッカー = coin locker).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'ロッカーに入[い]れる', translation: ['memasukkan ke loker', 'to put into a locker'] },
        { ja: 'コインロッカー', translation: ['loker koin (di stasiun)', 'coin locker'] },
      ],
    },
    examples: [
      {
        context: ['Di sekolah', 'At school'],
        ja: '重[おも]い辞書[じしょ]は学校[がっこう]のロッカーに置[お]いておきます。',
        translation: ['Kamus yang berat saya simpan di loker sekolah.', 'I keep my heavy dictionary in my school locker.'],
      },
      {
        context: ['Saat berwisata', 'While sightseeing'],
        ja: '大[おお]きいスーツケースを駅[えき]のロッカーに入[い]れました。',
        translation: ['Saya memasukkan koper besar ke loker stasiun.', 'I put my large suitcase into a station locker.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk ロッカー.', 'Choose the right meaning for ロッカー.'],
        'ロッカー',
        [
          ['loker', 'locker'],
          ['halaman', 'page'],
          ['tes', 'test'],
          ['papan tulis', 'board'],
        ],
        0,
        [
          ['Benar! ロッカー berarti loker.', 'Correct! ロッカー means locker.'],
          ['Halaman adalah ページ.', 'Page is ページ.'],
          ['Tes adalah テスト.', 'Test is テスト.'],
          ['Papan tulis adalah 黒板[こくばん] atau 白板[はくばん].', 'Board is 黒板[こくばん] or 白板[はくばん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengambil perlengkapan olahraga di kelas.', 'Complete this sentence about grabbing gym gear at school.'],
        '体育[たいいく]の服[ふく]を（　）から取[と]り出[だ]しました。',
        [
          ['ロッカー', 'ロッカー'],
          ['テスト', 'テスト'],
          ['ページ', 'ページ'],
          ['図[ず]', '図[ず]'],
        ],
        0,
        [
          ['Tepat! 体育の服をロッカーから取り出す berarti mengambil baju olahraga dari loker.', 'Correct! Taking gym clothes out of a ロッカー (locker) fits naturally.'],
          ['テスト berarti tes.', 'テスト means test.'],
          ['ページ berarti halaman.', 'ページ means page.'],
          ['図 berarti diagram.', '図 means diagram.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V669',
    meaning: ['jadwal pelajaran', 'class schedule; timetable'],
    usage: [
      'Susunan jadwal mata pelajaran mingguan di sekolah atau kuliah (時間割を確認する = mengecek jadwal pelajaran).',
      'Weekly timetable of classes at school or university (時間割を確認する = to check the class schedule).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '時間割[じかんわり]を見[み]る', translation: ['melihat jadwal pelajaran', 'to look at the timetable'] },
        { ja: '時間割[じかんわり]を確[たし]かめる', translation: ['mengecek jadwal pelajaran', 'to check the class schedule'] },
      ],
      kanjiLinks: [
        { character: '時', meaning: ['waktu; jam', 'time; hour'] },
        { character: '間', meaning: ['rentang; jeda', 'interval'] },
        { character: '割', meaning: ['membagi', 'divide; allocate'] },
      ],
    },
    examples: [
      {
        context: ['Malam sebelum sekolah', 'Night before school'],
        ja: '寝[ね]る前[まえ]に、明日[あした]の時間割[じかんわり]を見[み]て教科書[きょうかしょ]を用意[ようい]します。',
        translation: ['Sebelum tidur, saya melihat jadwal besok lalu menyiapkan buku teks.', 'Before going to bed, I check tomorrow’s timetable and pack my textbooks.'],
      },
      {
        context: ['Awal semester', 'Start of semester'],
        ja: '新[あたら]しい学期[がっき]の時間割[じかんわり]が教室[きょうしつ]に貼[は]ってあります。',
        translation: ['Jadwal pelajaran semester baru ditempel di ruang kelas.', 'The new semester’s class schedule is posted in the classroom.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 時間割[じかんわり].', 'Choose the right meaning for 時間割[じかんわり].'],
        '時間割[じかんわり]',
        [
          ['jadwal pelajaran', 'class schedule; timetable'],
          ['jam istirahat', 'break time'],
          ['istirahat makan siang', 'lunch break'],
          ['mata pelajaran', 'school subject'],
        ],
        0,
        [
          ['Benar! 時間割[じかんわり] berarti jadwal pelajaran.', 'Correct! 時間割[じかんわり] means class schedule or timetable.'],
          ['Jam istirahat adalah 休[やす]み時間[じかん].', 'Break time is 休[やす]み時間[じかん].'],
          ['Istirahat makan siang adalah 昼休[ひるやす]み.', 'Lunch break is 昼休[ひるやす]み.'],
          ['Mata pelajaran adalah 教科[きょうか].', 'School subject is 教科[きょうか].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat mahasiswa di awal semester baru.', 'Complete this sentence from a student at the start of a new term.'],
        '火曜日[かようび]の二時間目[にじかんめ]に何[なに]があるか、（　）で確認[かくにん]しました。',
        [
          ['時間割[じかんわり]', '時間割[じかんわり]'],
          ['作文[さくぶん]', '作文[さくぶん]'],
          ['音読[おんどく]', '音読[おんどく]'],
          ['間違[まちが]い', '間違[まちが]い'],
        ],
        0,
        [
          ['Tepat! Untuk mengecek pelajaran jam kedua hari Selasa, kita melihat 時間割.', 'Correct! To check what class is on Tuesday period 2, you check the 時間割.'],
          ['作文 berarti karangan.', '作文 means essay.'],
          ['音読 berarti membaca nyaring.', '音読 means reading aloud.'],
          ['間違い berarti kesalahan.', '間違い means mistake.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V670',
    meaning: ['jam istirahat', 'break time; recess'],
    usage: [
      'Waktu jeda singkat di antara dua jam pelajaran atau sesi kerja (10–15 menit).',
      'A short break or recess between classes or work sessions (usually 10–15 minutes).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '休[やす]み時間[じかん]に話[はな]す', translation: ['mengobrol saat jam istirahat', 'to chat during break time'] },
        { ja: '十分間[じゅっぷんかん]の休[やす]み時間[じかん]', translation: ['jam istirahat 10 menit', 'a 10-minute break'] },
      ],
      kanjiLinks: [
        { character: '休', meaning: ['beristirahat', 'rest'] },
        { character: '時', meaning: ['waktu', 'time'] },
        { character: '間', meaning: ['selang; durasi', 'interval'] },
      ],
    },
    examples: [
      {
        context: ['Di sela pelajaran', 'Between classes'],
        ja: '休[やす]み時間[じかん]に自販機[じはんき]で冷[つめ]たいお茶[ちゃ]を買[か]いました。',
        translation: ['Pada jam istirahat saya membeli teh dingin di mesin penjual otomatis.', 'During break time I bought cold tea from the vending machine.'],
      },
      {
        context: ['Obrolan kelas', 'Classroom break'],
        ja: '休[やす]み時間[じかん]は十分[じゅっぷん]しかないので、早[はや]く教室[きょうしつ]に戻[もど]りましょう。',
        translation: ['Jam istirahatnya cuma sepuluh menit, jadi ayo cepat kembali ke kelas.', 'Break time is only ten minutes, so let us head back to the classroom quickly.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 休[やす]み時間[じかん].', 'Choose the right meaning for 休[やす]み時間[じかん].'],
        '休[やす]み時間[じかん]',
        [
          ['jam istirahat', 'break time; recess'],
          ['jadwal pelajaran', 'class schedule'],
          ['pelajaran', 'class'],
          ['ujian', 'exam'],
        ],
        0,
        [
          ['Benar! 休[やす]み時間[じかん] berarti jam istirahat.', 'Correct! 休[やす]み時間[じかん] means break time or recess.'],
          ['Jadwal pelajaran adalah 時間割[じかんわり].', 'Class schedule is 時間割[じかんわり].'],
          ['Pelajaran adalah 授業[じゅぎょう].', 'Class is 授業[じゅぎょう].'],
          ['Ujian adalah 試験[しけん].', 'Exam is 試験[しけん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat guru sebelum memberi jeda kelas.', 'Complete the teacher’s remark before giving a short break.'],
        '少[すこ]し疲[つか]れましたね。これから十五分[じゅうごふん]の（　）にします。',
        [
          ['休[やす]み時間[じかん]', '休[やす]み時間[じかん]'],
          ['宿題[しゅくだい]', '宿題[しゅくだい]'],
          ['復習[ふくしゅう]', '復習[ふくしゅう]'],
          ['聞[き]き取[と]り', '聞[き]き取[と]り'],
        ],
        0,
        [
          ['Tepat! 十五分の休み時間 berarti jam istirahat selama 15 menit.', 'Correct! 十五分の休み時間 means a 15-minute break.'],
          ['宿題 berarti PR.', '宿題 means homework.'],
          ['復習 berarti mengulang pelajaran.', '復習 means review.'],
          ['聞き取り berarti latihan menyimak.', '聞き取り means listening practice.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V671',
    meaning: ['istirahat makan siang', 'lunch break'],
    usage: [
      'Waktu istirahat siang di sekolah maupun kantor (biasanya sekitar pukul 12.00–13.00).',
      'Midday lunch break at school or work (typically around 12:00–13:00).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '昼休[ひるやす]みに食[た]べる', translation: ['makan saat istirahat siang', 'to eat during lunch break'] },
        { ja: '昼休[ひるやす]みの時間[じかん]', translation: ['waktu istirahat siang', 'lunch break period'] },
      ],
      kanjiLinks: [
        { character: '昼', meaning: ['siang hari', 'noon; daytime'] },
        { character: '休', meaning: ['istirahat', 'rest'] },
      ],
    },
    examples: [
      {
        context: ['Di kantin sekolah', 'At the school cafeteria'],
        ja: '昼休[ひるやす]みに食堂[しょくどう]で友達[ともだち]とカレーを食[た]べました。',
        translation: ['Saat istirahat makan siang saya makan kari bersama teman di kantin.', 'During lunch break I ate curry with my friends at the cafeteria.'],
      },
      {
        context: ['Rutinitas kantor', 'Office routine'],
        ja: '昼休[ひるやす]みは十二時[じゅうにじ]から一時[いちじ]までの一時間[いちじかん]です。',
        translation: ['Istirahat makan siang berlangsung satu jam dari pukul 12 sampai pukul 1.', 'Lunch break is one hour, from twelve to one.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 昼休[ひるやす]み.', 'Choose the right meaning for 昼休[ひるやす]み.'],
        '昼休[ひるやす]み',
        [
          ['istirahat makan siang', 'lunch break'],
          ['jadwal pelajaran', 'class schedule'],
          ['pelajaran siang', 'afternoon class'],
          ['libur akhir pekan', 'weekend holiday'],
        ],
        0,
        [
          ['Benar! 昼休[ひるやす]み berarti istirahat makan siang.', 'Correct! 昼休[ひるやす]み means lunch break.'],
          ['Jadwal pelajaran adalah 時間割[じかんわり].', 'Class schedule is 時間割[じかんわり].'],
          ['Pelajaran siang adalah 午後[ごご]の授業[じゅぎょう].', 'Afternoon class is 午後[ごご]の授業[じゅぎょう].'],
          ['Libur akhir pekan adalah 週末[しゅうまつ]の休[やす]み.', 'Weekend break is 週末[しゅうまつ]の休[やす]み.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang membawa bekal ke sekolah.', 'Complete this sentence about eating a bento at school.'],
        '（　）になったら、庭[にわ]のベンチでお弁当[べんとう]を食[た]べましょう。',
        [
          ['昼休[ひるやす]み', '昼休[ひるやす]み'],
          ['黒板[こくばん]', '黒板[こくばん]'],
          ['テスト', 'テスト'],
          ['書[か]き取[と]り', '書[か]き取[と]り'],
        ],
        0,
        [
          ['Benar! Makan bekal (お弁当) dilakukan saat 昼休み (istirahat makan siang).', 'Correct! Eating a bento takes place during 昼休み (lunch break).'],
          ['黒板 berarti papan tulis hitam.', '黒板 means blackboard.'],
          ['テスト berarti tes.', 'テスト means test.'],
          ['書き取り berarti dikte.', '書き取り means dictation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V672',
    meaning: ['diagram; gambar skema', 'diagram; figure; illustration'],
    usage: [
      'Gambar bagan, peta kecil, atau ilustrasi penjelas di buku teks dan soal ujian (図を見る = melihat diagram).',
      'A schematic figure, chart, or explanatory illustration in textbooks and exam questions (図を見る = to look at the diagram).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '図[ず]を見[み]る', translation: ['melihat diagram', 'to look at a diagram'] },
        { ja: '図[ず]で説明[せつめい]する', translation: ['menjelaskan dengan diagram', 'to explain with a diagram'] },
      ],
      nuance: [
        {
          compareTerm: '表',
          compareReading: 'ひょう',
          diff: [
            '図 merujuk pada gambar visual, skema, atau denah, sedangkan 表 merujuk pada tabel berkolom dan berbaris.',
            '図 refers to visual figures, schematics, or diagrams, while 表 refers to tables with rows and columns.',
          ],
        },
      ],
      kanjiLinks: [{ character: '図', meaning: ['gambar; bagan; rencana', 'diagram; drawing'] }],
    },
    examples: [
      {
        context: ['Soal matematika/IPA', 'Math or science problem'],
        ja: '下[した]の図[ず]を見[み]て、AからBまでの距離[きょり]を答[こた]えてください。',
        translation: ['Lihat diagram di bawah lalu jawab jarak dari A ke B.', 'Look at the diagram below and give the distance from A to B.'],
      },
      {
        context: ['Penjelasan di papan', 'Board explanation'],
        ja: '言葉[ことば]だけより、図[ず]をかいた方[ほう]が分[わ]かりやすいです。',
        translation: ['Daripada kata-kata saja, menggambar diagram membuatnya lebih mudah dipahami.', 'Drawing a diagram is easier to understand than using words alone.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 図[ず].', 'Choose the right meaning for 図[ず].'],
        '図[ず]',
        [
          ['diagram; gambar skema', 'diagram; figure'],
          ['tabel', 'table'],
          ['baris', 'line'],
          ['halaman', 'page'],
        ],
        0,
        [
          ['Benar! 図[ず] berarti diagram atau gambar skema.', 'Correct! 図[ず] means diagram or figure.'],
          ['Tabel adalah 表[ひょう].', 'Table is 表[ひょう].'],
          ['Baris adalah 行[ぎょう].', 'Line is 行[ぎょう].'],
          ['Halaman adalah ページ.', 'Page is ページ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang petunjuk arah di buku panduan.', 'Complete this sentence about an illustrated map in a guidebook.'],
        '駅[えき]からの道[みち]は、右[みぎ]の（　）にわかりやすくかいてあります。',
        [
          ['図[ず]', '図[ず]'],
          ['発音[はつおん]', '発音[はつおん]'],
          ['宿題[しゅくだい]', '宿題[しゅくだい]'],
          ['復習[ふくしゅう]', '復習[ふくしゅう]'],
        ],
        0,
        [
          ['Tepat! 右の図 berarti diagram/skema di sebelah kanan.', 'Correct! 右の図 means the diagram on the right.'],
          ['発音 berarti pelafalan.', '発音 means pronunciation.'],
          ['宿題 berarti PR.', '宿題 means homework.'],
          ['復習 berarti mengulang pelajaran.', '復習 means review.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V673',
    meaning: ['tabel; bagan', 'table; chart'],
    usage: [
      'Daftar data yang tersusun rapi dalam baris dan kolom (misalnya tabel konjugasi, tabel jadwal, tabel hiragana). Hati-hati: kanji 表 juga dibaca おもて bila berarti "permukaan/bagian depan".',
      'Data arranged neatly in rows and columns (e.g. conjugation table, timetable, hiragana chart). Watch out: the same kanji 表 is read おもて when meaning "front surface".',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '表[ひょう]にまとめる', translation: ['merangkum ke dalam tabel', 'to summarize in a table'] },
        { ja: '平仮名[ひらがな]の表[ひょう]', translation: ['tabel hiragana', 'hiragana chart'] },
      ],
      trap: {
        wrong: 'おもてにまとめる (untuk arti tabel)',
        right: 'ひょうにまとめる',
        note: [
          'Untuk arti "tabel/bagan", 表 dibaca ひょう (bukan おもて yang berarti bagian depan/luar).',
          'For "table/chart", read 表 as ひょう (not おもて, which means front/surface).',
        ],
      },
      kanjiLinks: [{ character: '表', meaning: ['tabel; permukaan; menyatakan', 'table; surface; express'] }],
    },
    examples: [
      {
        context: ['Merapikan catatan', 'Organizing notes'],
        ja: '動詞[どうし]の形[かたち]をノートに表[ひょう]にしてまとめました。',
        translation: ['Saya merangkum bentuk-bentuk kata kerja menjadi tabel di buku catatan.', 'I organized the verb forms into a table in my notebook.'],
      },
      {
        context: ['Membaca data', 'Reading data'],
        ja: 'この表[ひょう]を見[み]ると、季節[きせつ]ごとの気温[きおん]がよく分[わ]かります。',
        translation: ['Jika melihat tabel ini, suhu setiap musim terlihat dengan jelas.', 'Looking at this table, you can clearly see the temperature for each season.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 表[ひょう].', 'Choose the right meaning for 表[ひょう].'],
        '表[ひょう]',
        [
          ['tabel; bagan', 'table; chart'],
          ['baris', 'line'],
          ['karangan', 'essay'],
          ['kesalahan', 'mistake'],
        ],
        0,
        [
          ['Benar! 表[ひょう] berarti tabel atau bagan.', 'Correct! 表[ひょう] means table or chart.'],
          ['Baris adalah 行[ぎょう].', 'Line is 行[ぎょう].'],
          ['Karangan adalah 作文[さくぶん].', 'Essay is 作文[さくぶん].'],
          ['Kesalahan adalah 間違[まちが]い.', 'Mistake is 間違[まちが]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang membandingkan hasil survei kelas.', 'Complete this sentence about comparing class survey results.'],
        'クラスのアンケート結果[けっか]をわかりやすい（　）に作[つく]りました。',
        [
          ['表[ひょう]', '表[ひょう]'],
          ['ロッカー', 'ロッカー'],
          ['体育[たいいく]', '体育[たいいく]'],
          ['昼休[ひるやす]み', '昼休[ひるやす]み'],
        ],
        0,
        [
          ['Tepat! Hasil survei cocok disajikan dalam 表 (tabel/bagan).', 'Correct! Survey results fit neatly in a 表 (table/chart).'],
          ['ロッカー berarti loker.', 'ロッカー means locker.'],
          ['体育 berarti pendidikan jasmani.', '体育 means physical education.'],
          ['昼休み berarti istirahat makan siang.', '昼休み means lunch break.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V674',
    meaning: ['baris (teks)', 'line (of text)'],
    usage: [
      'Menghitung atau menunjuk baris tulisan di buku, teks bacaan, atau tabel (三行目 = baris ketiga; あ行 = baris "a" pada tabel kana).',
      'Counts or points to lines of text in a book, passage, or kana table (三行目 = the third line; あ行 = the "a" row of the kana chart).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '三行目[さんぎょうめ]', translation: ['baris ketiga', 'the third line'] },
        { ja: '一行[いちぎょう]ずつ読[よ]む', translation: ['membaca satu baris demi satu baris', 'to read line by line'] },
      ],
      kanjiLinks: [{ character: '行', meaning: ['baris; pergi', 'line; row; go'] }],
    },
    examples: [
      {
        context: ['Menunjuk bagian teks', 'Pointing to a text'],
        ja: '上[うえ]から三行目[さんぎょうめ]の言葉[ことば]に線[せん]を引[ひ]いてください。',
        translation: ['Silakan garis bawahi kata di baris ketiga dari atas.', 'Please underline the word on the third line from the top.'],
      },
      {
        context: ['Menulis rangkuman', 'Writing a summary'],
        ja: '今日[きょう]の日記[にっき]は日本語[にほんご]で五行[ごぎょう]書[か]きました。',
        translation: ['Hari ini saya menulis lima baris buku harian dalam bahasa Jepang.', 'Today I wrote five lines in my diary in Japanese.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 行[ぎょう].', 'Choose the right meaning for 行[ぎょう].'],
        '行[ぎょう]',
        [
          ['baris (teks)', 'line (of text)'],
          ['halaman', 'page'],
          ['diagram', 'diagram'],
          ['kosakata', 'vocabulary'],
        ],
        0,
        [
          ['Benar! 行[ぎょう] berarti baris teks.', 'Correct! 行[ぎょう] means line of text.'],
          ['Halaman adalah ページ.', 'Page is ページ.'],
          ['Diagram adalah 図[ず].', 'Diagram is 図[ず].'],
          ['Kosakata adalah 単語[たんご].', 'Vocabulary is 単語[たんご].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi instruksi guru saat membaca teks bersama.', 'Complete the teacher’s instruction during group reading.'],
        'まず、最初[さいしょ]の二（　）だけ声[こえ]に出[だ]して読[よ]みましょう。',
        [
          ['行[ぎょう]', '行[ぎょう]'],
          ['表[ひょう]', '表[ひょう]'],
          ['図[ず]', '図[ず]'],
          ['教科[きょうか]', '教科[きょうか]'],
        ],
        0,
        [
          ['Tepat! 最初の二行 berarti dua baris pertama.', 'Correct! 最初の二行 means the first two lines.'],
          ['表 berarti tabel.', '表 means table.'],
          ['図 berarti diagram.', '図 means diagram.'],
          ['教科 berarti mata pelajaran.', '教科 means school subject.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V675',
    meaning: ['halaman', 'page'],
    usage: [
      'Menyebut atau menghitung halaman buku, majalah, maupun situs web. Menempel langsung setelah angka (二十ページ = halaman 20).',
      'Refers to or counts pages of a book, magazine, or webpage. Attaches directly after a number (二十ページ = page 20).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '十[じゅっ]ページを開[ひら]く', translation: ['membuka halaman 10', 'to open to page 10'] },
        { ja: '次[つぎ]のページ', translation: ['halaman berikutnya', 'the next page'] },
      ],
    },
    examples: [
      {
        context: ['Memulai pelajaran', 'Starting the lesson'],
        ja: '教科書[きょうかしょ]の四十二[よんじゅうに]ページを開[ひら]いてください。',
        translation: ['Silakan buka buku teks halaman 42.', 'Please open your textbook to page 42.'],
      },
      {
        context: ['Membaca novel', 'Reading a novel'],
        ja: '毎晩[まいばん]、寝[ね]る前[まえ]に十[じゅっ]ページずつ本[ほん]を読[よ]みます。',
        translation: ['Setiap malam sebelum tidur saya membaca buku sepuluh halaman.', 'Every night before bed I read ten pages of a book.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk ページ.', 'Choose the right meaning for ページ.'],
        'ページ',
        [
          ['halaman', 'page'],
          ['loker', 'locker'],
          ['tes', 'test'],
          ['baris', 'line'],
        ],
        0,
        [
          ['Benar! ページ berarti halaman.', 'Correct! ページ means page.'],
          ['Loker adalah ロッカー.', 'Locker is ロッカー.'],
          ['Tes adalah テスト.', 'Test is テスト.'],
          ['Baris adalah 行[ぎょう].', 'Line is 行[ぎょう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan murid yang terlambat masuk kelas.', 'Complete this question from a student who arrived late.'],
        'すみません、今[いま]テキストの何[なん]（　）をやっていますか。',
        [
          ['ページ', 'ページ'],
          ['ロッカー', 'ロッカー'],
          ['テスト', 'テスト'],
          ['教科[きょうか]', '教科[きょうか]'],
        ],
        0,
        [
          ['Tepat! 何ページ berarti halaman berapa.', 'Correct! 何ページ means which page.'],
          ['ロッカー berarti loker.', 'ロッカー means locker.'],
          ['テスト berarti tes.', 'テスト means test.'],
          ['教科 berarti mata pelajaran.', '教科 means school subject.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V676',
    meaning: ['latihan menyimak; pemahaman dengar', 'listening practice; listening comprehension'],
    usage: [
      'Kemampuan atau latihan menangkap informasi dari audio/percakapan (聞き取りテスト = tes menyimak). Dalam ujian JLPT, bagian menyimak juga disebut 聴解 (ちょうかい).',
      'Skill or practice of catching information from spoken audio (聞き取りテスト = listening test). On the JLPT, the listening section is also called 聴解 (ちょうかい).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '聞[き]き取[と]りの練習[れんしゅう]', translation: ['latihan menyimak', 'listening practice'] },
        { ja: '聞[き]き取[と]りテスト', translation: ['tes menyimak', 'listening test'] },
      ],
      kanjiLinks: [
        { character: '聞', meaning: ['mendengar', 'listen; hear'] },
        { character: '取', meaning: ['mengambil; menangkap', 'take; catch'] },
      ],
    },
    examples: [
      {
        context: ['Latihan audio', 'Audio practice'],
        ja: '速[はや]い会話[かいわ]の聞[き]き取[と]りがまだ難[むずか]しいです。',
        translation: ['Menyimak percakapan yang cepat masih sulit bagi saya.', 'Listening comprehension of fast conversations is still hard for me.'],
      },
      {
        context: ['Jadwal belajar', 'Study plan'],
        ja: '毎朝[まいあさ]ニュースを聞[き]いて、聞[き]き取[と]りの力[ちから]をつけています。',
        translation: ['Saya mendengarkan berita setiap pagi untuk melatih kemampuan menyimak.', 'I listen to the news every morning to build my listening skills.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 聞[き]き取[と]り.', 'Choose the right meaning for 聞[き]き取[と]り.'],
        '聞[き]き取[と]り',
        [
          ['latihan menyimak', 'listening practice'],
          ['dikte', 'dictation'],
          ['membaca nyaring', 'reading aloud'],
          ['mengulang pelajaran', 'review'],
        ],
        0,
        [
          ['Benar! 聞[き]き取[と]り berarti menyimak atau latihan mendengarkan.', 'Correct! 聞[き]き取[と]り means listening comprehension/practice.'],
          ['Dikte adalah 書[か]き取[と]り.', 'Dictation is 書[か]き取[と]り.'],
          ['Membaca nyaring adalah 音読[おんどく].', 'Reading aloud is 音読[おんどく].'],
          ['Mengulang pelajaran adalah 復習[ふくしゅう].', 'Review is 復習[ふくしゅう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat guru saat memutar rekaman suara di kelas.', 'Complete the teacher’s remark when playing an audio track in class.'],
        'これからCDを流[なが]しますので、（　）の問題[もんだい]をやってみましょう。',
        [
          ['聞[き]き取[と]り', '聞[き]き取[と]り'],
          ['作文[さくぶん]', '作文[さくぶん]'],
          ['体育[たいいく]', '体育[たいいく]'],
          ['黒板[こくばん]', '黒板[こくばん]'],
        ],
        0,
        [
          ['Benar! Memutar CD dipakai untuk soal 聞き取り (menyimak).', 'Correct! Playing a CD goes with 聞き取り (listening) questions.'],
          ['作文 berarti karangan.', '作文 means essay.'],
          ['体育 berarti pendidikan jasmani.', '体育 means physical education.'],
          ['黒板 berarti papan tulis hitam.', '黒板 means blackboard.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V677',
    meaning: ['dikte; latihan menulis kanji/kata', 'dictation; writing practice'],
    usage: [
      'Latihan menuliskan kembali apa yang didengar atau mengubah bacaan hiragana menjadi kanji (漢字の書き取り). Pasangan alami dari 聞き取り.',
      'Dictation or writing down what is heard, or writing kanji from kana prompts (漢字の書き取り). Natural counterpart to 聞き取り.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '漢字[かんじ]の書[か]き取[と]り', translation: ['latihan menulis kanji', 'kanji writing practice'] },
        { ja: '書[か]き取[と]りテスト', translation: ['tes dikte', 'dictation test'] },
      ],
      kanjiLinks: [
        { character: '書', meaning: ['menulis', 'write'] },
        { character: '取', meaning: ['mengambil; mencatat', 'take; record'] },
      ],
    },
    examples: [
      {
        context: ['Latihan kanji', 'Kanji drill'],
        ja: '毎週[まいしゅう]、漢字[かんじ]の書[か]き取[と]りテストがあります。',
        translation: ['Setiap minggu ada tes menulis kanji (dikte).', 'Every week there is a kanji writing/dictation test.'],
      },
      {
        context: ['Belajar di rumah', 'Studying at home'],
        ja: '音[おと]を聞[き]きながら書[か]き取[と]りをすると、正[ただ]しいつづりが覚[おぼ]えられます。',
        translation: ['Dengan berlatih dikte sambil mendengar audio, ejaan yang benar jadi mudah dihafal.', 'Doing dictation while listening to audio helps you memorize accurate spelling.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 書[か]き取[と]り.', 'Choose the right meaning for 書[か]き取[と]り.'],
        '書[か]き取[と]り',
        [
          ['dikte; latihan menulis', 'dictation; writing practice'],
          ['latihan menyimak', 'listening practice'],
          ['membaca nyaring', 'reading aloud'],
          ['penjelasan', 'explanation'],
        ],
        0,
        [
          ['Benar! 書[か]き取[と]り berarti dikte atau latihan menuliskan kanji/kata.', 'Correct! 書[か]き取[と]り means dictation or writing practice.'],
          ['Latihan menyimak adalah 聞[き]き取[と]り.', 'Listening practice is 聞[き]き取[と]り.'],
          ['Membaca nyaring adalah 音読[おんどく].', 'Reading aloud is 音読[おんどく].'],
          ['Penjelasan adalah 説明[せつめい].', 'Explanation is 説明[せつめい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat siswa yang pandai membaca kanji tetapi kesulitan menulisnya.', 'Complete this sentence from a student who can read kanji but struggles to write them.'],
        '漢字[かんじ]は読[よ]めますが、（　）がまだ苦手[にがて]です。',
        [
          ['書[か]き取[と]り', '書[か]き取[と]り'],
          ['休[やす]み時間[じかん]', '休[やす]み時間[じかん]'],
          ['時間割[じかんわり]', '時間割[じかんわり]'],
          ['ロッカー', 'ロッカー'],
        ],
        0,
        [
          ['Tepat! Bisa membaca kanji (読める) namun lemah pada 書き取り (menuliskan kanji).', 'Correct! Being able to read kanji while struggling with 書き取り (writing them from recall) makes complete sense.'],
          ['休み時間 berarti jam istirahat.', '休み時間 means break time.'],
          ['時間割 berarti jadwal pelajaran.', '時間割 means class schedule.'],
          ['ロッカー berarti loker.', 'ロッカー means locker.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V678',
    meaning: ['benar; tepat', 'correct; right; proper'],
    usage: [
      'Kata sifat -i untuk jawaban yang tepat (正しい答え), cara yang benar (正しい使い方), atau perilaku yang patut. Lawan katanya adalah 間違い (kata benda) atau 間違っている.',
      'An i-adjective for a right answer (正しい答え), proper usage (正しい使い方), or proper conduct. Contrasts with 間違い (noun) or 間違っている.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '正[ただ]しい答[こた]え', translation: ['jawaban yang benar', 'the correct answer'] },
        { ja: '正[ただ]しい使[つか]い方[かた]', translation: ['cara pemakaian yang benar', 'proper usage'] },
      ],
      kanjiLinks: [{ character: '正', meaning: ['benar; lurus; tepat', 'correct; right'] }],
    },
    examples: [
      {
        context: ['Petunjuk kuis', 'Quiz directions'],
        ja: '四[よっ]つの中[なか]から正[ただ]しい答[こた]えを一[ひと]つ選[えら]んでください。',
        translation: ['Pilihlah satu jawaban yang benar dari empat pilihan.', 'Please choose one correct answer from the four options.'],
      },
      {
        context: ['Belajar kanji', 'Learning kanji'],
        ja: '正[ただ]しい書[か]き順[じゅん]で漢字[かんじ]を書[か]くと、字[じ]がきれいに見[み]えます。',
        translation: ['Jika menulis kanji dengan urutan goresan yang benar, tulisannya tampak rapi.', 'Writing kanji with the proper stroke order makes your handwriting look neat.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 正[ただ]しい.', 'Choose the right meaning for 正[ただ]しい.'],
        '正[ただ]しい',
        [
          ['benar; tepat', 'correct; right'],
          ['salah', 'wrong'],
          ['sulit', 'difficult'],
          ['singkat', 'short'],
        ],
        0,
        [
          ['Benar! 正[ただ]しい berarti benar atau tepat.', 'Correct! 正[ただ]しい means correct or right.'],
          ['Salah adalah 間違[まちが]い / 違[ちが]う.', 'Wrong is 間違[まちが]い / 違[ちが]う.'],
          ['Sulit adalah 難[むずか]しい.', 'Difficult is 難[むずか]しい.'],
          ['Singkat adalah 短[みじか]い.', 'Short is 短[みじか]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang memeriksa pelafalan di kamus.', 'Complete this sentence about checking pronunciation in a dictionary.'],
        '辞書[じしょ]で、この言葉[ことば]の（　）発音[はつおん]を調[しら]べました。',
        [
          ['正[ただ]しい', '正[ただ]しい'],
          ['間違[まちが]い', '間違[まちが]い'],
          ['復習[ふくしゅう]', '復習[ふくしゅう]'],
          ['宿題[しゅくだい]', '宿題[しゅくだい]'],
        ],
        0,
        [
          ['Benar! 正しい発音 berarti pelafalan yang tepat.', 'Correct! 正しい発音 means the correct pronunciation.'],
          ['間違い adalah kata benda, tidak langsung menerangkan 発音 tanpa の.', '間違い is a noun and cannot directly modify 発音 without の.'],
          ['復習 adalah kata benda (mengulang pelajaran).', '復習 is a noun (review).'],
          ['宿題 adalah kata benda (PR).', '宿題 is a noun (homework).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V679',
    meaning: ['kesalahan; kekeliruan', 'mistake; error'],
    usage: [
      'Kata benda dari kata kerja 間違う / 間違える. Sering dipakai dalam 間違いを探す (mencari kesalahan) dan 間違いを直す (memperbaiki kesalahan).',
      'Noun derived from 間違う / 間違える. Commonly used in 間違いを探す (to find a mistake) and 間違いを直す (to correct a mistake).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '間違[まちが]いを直[なお]す', translation: ['memperbaiki kesalahan', 'to correct a mistake'] },
        { ja: '漢字[かんじ]の間違[まちが]い', translation: ['kesalahan kanji', 'a kanji mistake'] },
      ],
      kanjiLinks: [
        { character: '間', meaning: ['antara; selang', 'between'] },
        { character: '違', meaning: ['berbeda; keliru', 'differ; err'] },
      ],
    },
    examples: [
      {
        context: ['Mengecek jawaban', 'Checking answers'],
        ja: 'テストを出[だ]す前[まえ]に、間違[まちが]いがないか見直[みなお]しました。',
        translation: ['Sebelum mengumpulkan tes, saya memeriksa ulang apakah ada kesalahan.', 'Before handing in the test, I reviewed it to make sure there were no mistakes.'],
      },
      {
        context: ['Belajar dari keliru', 'Learning from errors'],
        ja: '間違[まちが]いを直[なお]しながら勉強[べんきょう]すると、力[ちから]がつきます。',
        translation: ['Jika belajar sambil memperbaiki kesalahan, kemampuan akan meningkat.', 'Studying while correcting your mistakes builds real skill.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 間違[まちが]い.', 'Choose the right meaning for 間違[まちが]い.'],
        '間違[まちが]い',
        [
          ['kesalahan', 'mistake; error'],
          ['jawaban benar', 'right answer'],
          ['penjelasan', 'explanation'],
          ['pelajaran', 'lesson'],
        ],
        0,
        [
          ['Benar! 間違[まちが]い berarti kesalahan atau kekeliruan.', 'Correct! 間違[まちが]い means mistake or error.'],
          ['Jawaban benar adalah 正[ただ]しい答[こた]え.', 'Right answer is 正[ただ]しい答[こた]え.'],
          ['Penjelasan adalah 説明[せつめい].', 'Explanation is 説明[せつめい].'],
          ['Pelajaran adalah 授業[じゅぎょう].', 'Lesson is 授業[じゅぎょう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat guru yang memberi semangat kepada murid.', 'Complete this encouraging remark from a teacher.'],
        '（　）を恐[おそ]れずに、どんどん日本語[にほんご]で話[はな]してみてください。',
        [
          ['間違[まちが]い', '間違[まちが]い'],
          ['時間割[じかんわり]', '時間割[じかんわり]'],
          ['昼休[ひるやす]み', '昼休[ひるやす]み'],
          ['ロッカー', 'ロッカー'],
        ],
        0,
        [
          ['Tepat! 間違いを恐れずに berarti tanpa takut membuat kesalahan.', 'Correct! 間違いを恐れずに means without fearing mistakes.'],
          ['時間割 berarti jadwal pelajaran.', '時間割 means class schedule.'],
          ['昼休み berarti istirahat makan siang.', '昼休み means lunch break.'],
          ['ロッカー berarti loker.', 'ロッカー means locker.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V680',
    meaning: ['mengulang pelajaran; ulasan', 'review (of a lesson)'],
    usage: [
      'Mempelajari kembali materi yang sudah diajarkan di kelas agar melekat kuat (復習する). Pasangannya adalah 予習 (よしゅう = belajar persiapan sebelum kelas).',
      'Studying previously taught material again so it sticks (復習する). Its counterpart is 予習 (よしゅう = previewing before class).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '授業[じゅぎょう]の復習[ふくしゅう]をする', translation: ['mengulang pelajaran kelas', 'to review the lesson'] },
        { ja: 'テスト前[まえ]の復習[ふくしゅう]', translation: ['ulasan sebelum tes', 'pre-test review'] },
      ],
      nuance: [
        {
          compareTerm: '予習',
          compareReading: 'よしゅう',
          diff: [
            '復習 dilakukan SETELAH kelas untuk mengulang materi yang sudah dipelajari; 予習 dilakukan SEBELUM kelas untuk mempersiapkan materi baru.',
            '復習 is done AFTER class to review learned material; 予習 is done BEFORE class to preview upcoming material.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '復', meaning: ['kembali; mengulang', 'return; repeat'] },
        { character: '習', meaning: ['belajar; berlatih', 'learn; practice'] },
      ],
    },
    examples: [
      {
        context: ['Pulang sekolah', 'After coming home'],
        ja: '家[いえ]に帰[かえ]ったら、今日[きょう]習[なら]った単語[たんご]の復習[ふくしゅう]をします。',
        translation: ['Setelah pulang ke rumah, saya mengulang kosakata yang dipelajari hari ini.', 'Once I get home, I review the vocabulary we learned today.'],
      },
      {
        context: ['Persiapan ujian', 'Before an exam'],
        ja: '週末[しゅうまつ]はこれまでの文法[ぶんぽう]を全部[ぜんぶ]復習[ふくしゅう]しました。',
        translation: ['Akhir pekan ini saya mengulang semua tata bahasa yang sudah dipelajari sejauh ini.', 'Over the weekend I reviewed all the grammar we have covered so far.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 復習[ふくしゅう].', 'Choose the right meaning for 復習[ふくしゅう].'],
        '復習[ふくしゅう]',
        [
          ['mengulang pelajaran', 'review (of a lesson)'],
          ['pekerjaan rumah', 'homework'],
          ['membaca nyaring', 'reading aloud'],
          ['dikte', 'dictation'],
        ],
        0,
        [
          ['Benar! 復習[ふくしゅう] berarti mengulang kembali pelajaran yang telah dipelajari.', 'Correct! 復習[ふくしゅう] means reviewing previously learned lessons.'],
          ['Pekerjaan rumah adalah 宿題[しゅくだい].', 'Homework is 宿題[しゅくだい].'],
          ['Membaca nyaring adalah 音読[おんどく].', 'Reading aloud is 音読[おんどく].'],
          ['Dikte adalah 書[か]き取[と]り.', 'Dictation is 書[か]き取[と]り.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi nasihat guru agar materi kelas tidak cepat lupa.', 'Complete the teacher’s advice for retaining lesson material.'],
        '習[なら]ったことを忘[わす]れないように、その日[ひ]のうちに（　）しましょう。',
        [
          ['復習[ふくしゅう]', '復習[ふくしゅう]'],
          ['黒板[こくばん]', '黒板[こくばん]'],
          ['ロッカー', 'ロッカー'],
          ['体育[たいいく]', '体育[たいいく]'],
        ],
        0,
        [
          ['Tepat! その日のうちに復習しましょう berarti mari mengulang pelajaran pada hari yang sama.', 'Correct! その日のうちに復習しましょう means let us review on the same day.'],
          ['黒板 berarti papan tulis hitam.', '黒板 means blackboard.'],
          ['ロッカー berarti loker.', 'ロッカー means locker.'],
          ['体育 berarti pendidikan jasmani.', '体育 means physical education.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
