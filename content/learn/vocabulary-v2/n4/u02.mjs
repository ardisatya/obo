// JLPT N4 Unit 02 — Rencana dan keputusan (Plans and Decisions)
// Single-source bilingual authored module (35 items: V036–V070).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V036',
    meaning: ['prospek; perkiraan ke depan', 'outlook; prospects'],
    usage: [
      'Menyatakan gambaran atau perkiraan arah suatu hal di masa depan (proyek, ekonomi, cuaca). Sering berpasangan dengan 見通しが立つ (prospeknya sudah jelas) atau 見通しが明るい (prospeknya cerah).',
      'Describes an outlook or forecast of how a project, situation, or trend will unfold. Commonly pairs with 見通しが立つ (prospects become clear) or 見通しが明るい (bright outlook).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '見通[みとお]しが立[た]つ', translation: ['prospeknya sudah mulai jelas', 'prospects become clear'] },
        { ja: '見通[みとお]しが明[あか]るい', translation: ['prospeknya cerah', 'the outlook is bright'] },
      ],
      kanjiLinks: [
        { character: '見', meaning: ['melihat', 'see'] },
        { character: '通', meaning: ['menembus; melewati', 'pass through'] },
      ],
    },
    examples: [
      {
        context: ['Rapat tim', 'Team meeting'],
        ja: '新[あたら]しい計画[けいかく]は、ようやく完成[かんせい]の見通[みとお]しが立[た]ちました。',
        translation: ['Rencana baru ini akhirnya sudah memiliki perkiraan waktu selesai yang jelas.', 'The new plan finally has a clear outlook for completion.'],
      },
      {
        context: ['Keselamatan jalan', 'Road safety'],
        ja: 'この交差点[こうさてん]は見通[みとお]しが悪[わる]いので、気[き]をつけてください。',
        translation: ['Persimpangan ini jarak pandangnya buruk, jadi harap berhati-hati.', 'Visibility at this intersection is poor, so please be careful.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 見通[みとお]し.', 'Choose the correct reading for 見通[みとお]し.'],
        '見通[みとお]し',
        [
          ['みとおし', 'みとおし'],
          ['けんつうし', 'けんつうし'],
          ['みどうし', 'みどうし'],
          ['みとおり', 'みとおり'],
        ],
        0,
        [
          ['Benar! 見通し dibaca みとおし.', 'Correct! 見通し is read みとおし.'],
          ['Kata ini memakai bacaan kun み・とおし.', 'This compound uses kun readings み・とおし.'],
          ['Tidak ada rendaku pada とおし di kata ini.', 'There is no rendaku on とおし here.'],
          ['Akhiran kata ini adalah し, bukan り.', 'The ending is し, not り.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Lengkapi laporan tentang kejelasan jadwal perbaikan berikut.', 'Complete this update about having a clear timeline for repairs.'],
        '修理[しゅうり]がいつ終[お]わるか、まだ（　）が立[た]っていません。',
        [
          ['見通[みとお]し', '見通[みとお]し'],
          ['契約[けいやく]', '契約[けいやく]'],
          ['希望[きぼう]', '希望[きぼう]'],
          ['予定表[よていひょう]', '予定表[よていひょう]'],
        ],
        0,
        [
          ['Tepat! 見通しが立つ berarti perkiraan/prospeknya sudah terlihat jelas.', 'Right! 見通しが立つ means a clear outlook has formed.'],
          ['契約 berarti kontrak.', '契約 means contract.'],
          ['希望 berarti harapan atau preferensi.', '希望 means hope or preference.'],
          ['予定表 berarti tabel jadwal.', '予定表 means schedule chart.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V037',
    meaning: ['rencana; merencanakan', 'plan; to plan'],
    usage: [
      'Merujuk pada rencana yang disusun secara terstruktur dan lebih besar daripada sekadar jadwal harian (予定). Sering dipakai dengan 計画を立てる (menyusun rencana) atau 計画する.',
      'Refers to a structured, deliberate plan—typically larger in scope than a routine schedule (予定). Frequently used as 計画を立てる (to draw up a plan) or 計画する.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '計画[けいかく]を立[た]てる', translation: ['menyusun rencana', 'to make a plan'] },
        { ja: '旅行[りょこう]の計画[けいかく]', translation: ['rencana perjalanan', 'travel plan'] },
      ],
      nuance: [
        {
          compareTerm: '予定[よてい]',
          compareReading: 'よてい',
          diff: [
            '予定[よてい] adalah jadwal/agenda kegiatan sehari-hari, sedangkan 計画[けいかく] adalah rencana terperinci yang dirancang langkah demi langkah.',
            '予定[よてい] is a routine schedule or appointment, while 計画[けいかく] is a deliberate, step-by-step plan.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '計', meaning: ['mengukur; merencanakan', 'measure; plan'] },
        { character: '画', meaning: ['gambar; rancangan', 'stroke; plan'] },
      ],
    },
    examples: [
      {
        context: ['Liburan musim panas', 'Summer holiday'],
        ja: '夏休[なつやす]みに北海道[ほっかいどう]へ行[い]く計画[けいかく]を立[た]てています。',
        translation: ['Saya sedang menyusun rencana pergi ke Hokkaido pada liburan musim panas.', 'I am drawing up a plan to visit Hokkaido during summer break.'],
      },
      {
        context: ['Proyek kantor', 'Office project'],
        ja: '予算[よさん]が足[た]りなくて、その計画[けいかく]は中止[ちゅうし]になりました。',
        translation: ['Karena anggaran tidak cukup, rencana itu dibatalkan.', 'Because the budget was insufficient, that plan was canceled.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 計画[けいかく].', 'Choose the right meaning for 計画[けいかく].'],
        '計画[けいかく]',
        [
          ['rencana terstruktur', 'structured plan'],
          ['keputusan akhir', 'final decision'],
          ['perjanjian kontrak', 'contract agreement'],
          ['penyesuaian jadwal', 'schedule adjustment'],
        ],
        0,
        [
          ['Benar! 計画[けいかく] berarti rencana atau perancangan.', 'Correct! 計画[けいかく] means a plan.'],
          ['Keputusan adalah 決定[けってい].', 'Decision is 決定[けってい].'],
          ['Kontrak adalah 契約[けいやく].', 'Contract is 契約[けいやく].'],
          ['Penyesuaian adalah 調整[ちょうせい].', 'Adjustment is 調整[ちょうせい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menyusun rencana belajar untuk ujian berikut.', 'Complete this sentence about making a study plan for an exam.'],
        '試験[しけん]に向[む]けて、無理[むり]のない勉強[べんきょう]の（　）を立[た]てましょう。',
        [
          ['計画[けいかく]', '計画[けいかく]'],
          ['変更[へんこう]', '変更[へんこう]'],
          ['欠席[けっせき]', '欠席[けっせき]'],
          ['仮予約[かりよやく]', '仮予約[かりよやく]'],
        ],
        0,
        [
          ['Tepat! 計画を立てる adalah kolokasi alami untuk menyusun rencana.', 'Right! 計画を立てる is the natural collocation for making a plan.'],
          ['変更 berarti perubahan.', '変更 means change or modification.'],
          ['欠席 berarti ketidakhadiran.', '欠席 means absence.'],
          ['仮予約 berarti reservasi sementara.', '仮予約 means provisional reservation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V038',
    meaning: ['kontrak; perjanjian resmi', 'contract; formal agreement'],
    usage: [
      'Menyatakan perjanjian resmi yang mengikat secara hukum atau bisnis, seperti sewa apartemen, ponsel, atau pekerjaan. Umum dipasangkan dengan 契約を結ぶ (menandatangani kontrak) atau 契約する.',
      'Refers to a legally or commercially binding agreement such as a lease, phone plan, or job contract. Commonly used with 契約を結ぶ (to conclude a contract) or 契約する.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '契約[けいやく]を結[むす]ぶ', translation: ['menjalin / menandatangani kontrak', 'to conclude a contract'] },
        { ja: '契約[けいやく]を更新[こうしん]する', translation: ['memperpanjang kontrak', 'to renew a contract'] },
      ],
      kanjiLinks: [
        { character: '契', meaning: ['mengikat janji', 'pledge'] },
        { character: '約', meaning: ['janji', 'promise'] },
      ],
    },
    examples: [
      {
        context: ['Menyewa apartemen', 'Renting an apartment'],
        ja: '来月[らいげつ]から住[す]むアパートの契約[けいやく]を昨日[きのう]済[す]ませました。',
        translation: ['Kemarin saya sudah menyelesaikan kontrak apartemen yang akan ditempati bulan depan.', 'Yesterday I finalized the contract for the apartment I will move into next month.'],
      },
      {
        context: ['Kontrak kerja', 'Employment contract'],
        ja: '契約[けいやく]の内容[ないよう]をよく読[よ]んでからサインしてください。',
        translation: ['Harap baca isi kontrak baik-baik sebelum menandatangani.', 'Please read the terms of the contract carefully before signing.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 契約[けいやく].', 'Choose the correct reading for 契約[けいやく].'],
        '契約[けいやく]',
        [
          ['けいやく', 'けいやく'],
          ['けつやく', 'けつやく'],
          ['きやく', 'きやく'],
          ['けいかく', 'けいかく'],
        ],
        0,
        [
          ['Benar! 契約 dibaca けいやく.', 'Correct! 契約 is read けいやく.'],
          ['契 dibaca けい, bukan けつ.', '契 is read けい, not けつ.'],
          ['規約 (peraturan/statuta) dibaca きやく, bukan 契約.', '規約 (bylaws) is read きやく, not 契約.'],
          ['けいかく adalah 計画 (rencana).', 'けいかく is 計画 (plan).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menandatangani paket ponsel baru di gerai. Pilih kata yang pas.', 'You are signing up for a new mobile phone contract at a shop. Pick the right word.'],
        '携帯[けいたい]電話[でんわ]の新[あたら]しいプランを（　）しました。',
        [
          ['契約[けいやく]', '契約[けいやく]'],
          ['目標[もくひょう]', '目標[もくひょう]'],
          ['見通[みとお]し', '見通[みとお]し'],
          ['日程[にってい]', '日程[にってい]'],
        ],
        0,
        [
          ['Tepat! 契約する dipakai untuk menandatangani kontrak layanan.', 'Right! 契約する is used for entering into a service contract.'],
          ['目標 berarti target.', '目標 means goal or target.'],
          ['見通し berarti prospek.', '見通し means outlook.'],
          ['日程 berarti jadwal kegiatan.', '日程 means itinerary or dates.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V039',
    meaning: ['reservasi sementara', 'provisional reservation; tentative booking'],
    usage: [
      'Pemesanan tempat atau kamar yang bersifat sementara sebelum konfirmasi akhir. Awalan 仮[かり] berarti “sementara/tentatif” (seperti 仮免許 = SIM sementara).',
      'A tentative booking made before final confirmation. The prefix 仮[かり] means “provisional/temporary” (as in 仮免許 = learner’s permit).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '会議室[かいぎしつ]を仮予約[かりよやく]する', translation: ['memesan sementara ruang rapat', 'to tentatively reserve a meeting room'] },
        { ja: '仮予約[かりよやく]をキャンセルする', translation: ['membatalkan reservasi sementara', 'to cancel a provisional booking'] },
      ],
      kanjiLinks: [
        { character: '仮', meaning: ['sementara', 'provisional'] },
        { character: '予', meaning: ['sebelumnya', 'in advance'] },
        { character: '約', meaning: ['janji', 'promise'] },
      ],
    },
    examples: [
      {
        context: ['Mengatur acara kantor', 'Organizing an office event'],
        ja: '人数[にんずう]がまだ決[き]まらないので、会場[かいじょう]だけ仮予約[かりよやく]しておきました。',
        translation: ['Karena jumlah pesertanya belum pasti, saya baru memesan sementara tempatnya saja.', 'Since the headcount is not settled yet, I made a provisional booking for the venue first.'],
      },
      {
        context: ['Konfirmasi hotel', 'Hotel confirmation'],
        ja: '仮予約[かりよやく]の期限[きげん]は今週[こんしゅう]の金曜日[きんようび]までです。',
        translation: ['Batas waktu reservasi sementara adalah sampai hari Jumat minggu ini.', 'The deadline for the provisional reservation is this Friday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 仮予約[かりよやく].', 'Choose the correct reading for 仮予約[かりよやく].'],
        '仮予約[かりよやく]',
        [
          ['かりよやく', 'かりよやく'],
          ['かよやく', 'かよやく'],
          ['けよやく', 'けよやく'],
          ['かりけいやく', 'かりけいやく'],
        ],
        0,
        [
          ['Benar! 仮 di sini dibaca かり, sehingga menjadi かりよやく.', 'Correct! 仮 is read かり here, giving かりよやく.'],
          ['Untuk “sementara” di depan kata benda, 仮 dibaca かり.', 'As a “provisional” prefix, 仮 is read かり.'],
          ['仮 dibaca かり, bukan け.', '仮 is read かり, not け.'],
          ['予約 dibaca よやく, bukan けいやく.', '予約 is read よやく, not けいやく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Panitia belum final, jadi Anda menahan ruang dulu agar tidak diambil orang lain. Lengkapi kalimatnya.', 'The committee has not finalized plans, so you hold the hall tentatively. Complete the sentence.'],
        '正式[せいしき]に決[き]まる前[まえ]に、まずホテルを（　）しました。',
        [
          ['仮予約[かりよやく]', '仮予約[かりよやく]'],
          ['決定[けってい]', '決定[けってい]'],
          ['欠席[けっせき]', '欠席[けっせき]'],
          ['目的[もくてき]', '目的[もくてき]'],
        ],
        0,
        [
          ['Tepat! 仮予約する berarti memesan sementara sebelum keputusan resmi.', 'Right! 仮予約する means making a tentative reservation before official confirmation.'],
          ['決定 berarti keputusan resmi.', '決定 means official decision.'],
          ['欠席 berarti absen.', '欠席 means absence.'],
          ['目的 berarti tujuan.', '目的 means purpose.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V040',
    meaning: ['keputusan; penetapan', 'decision; determination'],
    usage: [
      'Menyatakan keputusan yang bersifat resmi atau final, misalnya hasil rapat, jadwal acara, atau penetapan pemenang. Lebih formal daripada kata kerja 決める/決まる.',
      'Expresses an official or final decision, such as a meeting outcome, event schedule, or selection result. More formal than the everyday verbs 決める/決まる.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '正式[せいしき]に決定[けってい]する', translation: ['memutuskan secara resmi', 'to decide officially'] },
        { ja: '最終[さいしゅう]決定[けってい]', translation: ['keputusan akhir', 'final decision'] },
      ],
      nuance: [
        {
          compareTerm: '決[き]める',
          compareReading: 'きめる',
          diff: [
            '決[き]める dipakai untuk keputusan sehari-hari (menu makan, pakaian), sedangkan 決定[けってい] untuk keputusan resmi/organisasi.',
            '決[き]める is used for everyday choices (meals, outfits), while 決定[けってい] fits formal or organizational decisions.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '決', meaning: ['memutuskan', 'decide'] },
        { character: '定', meaning: ['menetapkan', 'establish; fix'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman acara', 'Event announcement'],
        ja: '次[つぎ]のイベントの日程[にってい]が正式[せいしき]に決定[けってい]しました。',
        translation: ['Tanggal acara berikutnya telah ditetapkan secara resmi.', 'The dates for the next event have been officially decided.'],
      },
      {
        context: ['Rapat pengurus', 'Committee meeting'],
        ja: '重要[じゅうよう]な決定[けってい]なので、全員[ぜんいん]の意見[いけん]を聞[き]きたいです。',
        translation: ['Karena ini keputusan penting, saya ingin mendengar pendapat semua orang.', 'Since this is an important decision, I want to hear everyone’s opinion.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 決定[けってい].', 'Choose the correct reading for 決定[けってい].'],
        '決定[けってい]',
        [
          ['けってい', 'けってい'],
          ['きってい', 'きってい'],
          ['けつじょう', 'けつじょう'],
          ['けいてい', 'けいてい'],
        ],
        0,
        [
          ['Benar! 決定 dibaca けってい dengan bunyi konsonan ganda っ.', 'Correct! 決定 is read けってい with a double consonant っ.'],
          ['決 dibaca けっ, bukan きっ.', '決 is read けっ, not きっ.'],
          ['定 di kata ini dibaca てい.', '定 is read てい in this compound.'],
          ['Perhatikan adanya bunyi kecil っ (けってい).', 'Notice the small っ in けってい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Hasil seleksi beasiswa sudah ditetapkan. Pilih kata yang tepat.', 'The scholarship selection has been finalized. Choose the right word.'],
        '会議[かいぎ]の結果[けっか]、来月[らいげつ]から新[あたら]しいルールを始[はじ]めることに（　）しました。',
        [
          ['決定[けってい]', '決定[けってい]'],
          ['調整[ちょうせい]', '調整[ちょうせい]'],
          ['用意[ようい]', '用意[ようい]'],
          ['見通[みとお]し', '見通[みとお]し'],
        ],
        0,
        [
          ['Tepat! 決定する menyatakan penetapan keputusan resmi hasil rapat.', 'Right! 決定する expresses formally finalizing a meeting decision.'],
          ['調整 berarti penyesuaian.', '調整 means coordination or adjustment.'],
          ['用意 berarti persiapan barang.', '用意 means getting things ready.'],
          ['見通し berarti prospek.', '見通し means outlook.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V041',
    meaning: ['perubahan; modifikasi', 'change; modification'],
    usage: [
      'Menyatakan perubahan resmi pada jadwal, rencana, alamat, atau reservasi. Lebih formal daripada 変える dan sering muncul di formulir atau pengumuman.',
      'Refers to a formal change or modification to a schedule, plan, address, or reservation. More formal than 変える and common on forms and notices.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '予定[よてい]を変更[へんこう]する', translation: ['mengubah jadwal', 'to change a schedule'] },
        { ja: '住所[じゅうしょ]変更[へんこう]', translation: ['perubahan alamat', 'change of address'] },
      ],
      kanjiLinks: [
        { character: '変', meaning: ['berubah', 'change'] },
        { character: '更', meaning: ['memperbarui; mengganti', 'renew; alter'] },
      ],
    },
    examples: [
      {
        context: ['Pemberitahuan kelas', 'Class notice'],
        ja: '明日[あした]の教室[きょうしつ]が三階[さんがい]に変更[へんこう]になりました。',
        translation: ['Ruang kelas untuk besok diubah ke lantai tiga.', 'Tomorrow’s classroom has been changed to the third floor.'],
      },
      {
        context: ['Resepsionis hotel', 'Hotel reception'],
        ja: 'チェックインの時間[じかん]を変更[へんこう]してもよろしいでしょうか。',
        translation: ['Bolehkah saya mengubah waktu check-in?', 'Would it be alright if I changed my check-in time?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 変更[へんこう].', 'Choose the right meaning for 変更[へんこう].'],
        '変更[へんこう]',
        [
          ['perubahan; modifikasi', 'change; modification'],
          ['pendaftaran resmi', 'formal application'],
          ['persiapan awal', 'initial preparation'],
          ['tujuan akhir', 'final purpose'],
        ],
        0,
        [
          ['Benar! 変更[へんこう] berarti perubahan atau modifikasi resmi.', 'Correct! 変更[へんこう] means change or modification.'],
          ['Pendaftaran adalah 申し込み.', 'Application is 申し込み.'],
          ['Persiapan adalah 準備[じゅんび].', 'Preparation is 準備[じゅんび].'],
          ['Tujuan adalah 目的[もくてき].', 'Purpose is 目的[もくてき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Karena hujan deras, lokasi upacara dipindahkan ke aula. Lengkapi kalimatnya.', 'Due to heavy rain, the ceremony venue was changed to the hall. Complete the sentence.'],
        '雨[あめ]のため、会場[かいじょう]を体育館[たいいくかん]に（　）しました。',
        [
          ['変更[へんこう]', '変更[へんこう]'],
          ['契約[けいやく]', '契約[けいやく]'],
          ['出席[しゅっせき]', '出席[しゅっせき]'],
          ['参加[さんか]', '参加[さんか]'],
        ],
        0,
        [
          ['Tepat! ～に変更する berarti mengubah ke pilihan/lokasi baru.', 'Right! ～に変更する means changing to a new option or venue.'],
          ['契約 berarti kontrak.', '契約 means contract.'],
          ['出席 berarti hadir.', '出席 means attendance.'],
          ['参加 berarti berpartisipasi.', '参加 means participation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V042',
    meaning: ['harapan; keinginan; preferensi', 'hope; wish; preference'],
    usage: [
      'Memiliki dua nuansa utama: harapan terhadap masa depan (希望を持つ) serta preferensi/permintaan pilihan pada formulir kerja, kursus, atau pemesanan (希望の時間).',
      'Carries two main senses: hope for the future (希望を持つ) and a stated preference on applications or bookings (希望の時間 = preferred time).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '希望[きぼう]の曜日[ようび]', translation: ['hari yang diinginkan', 'preferred day of the week'] },
        { ja: '将来[しょうらい]への希望[きぼう]', translation: ['harapan untuk masa depan', 'hope for the future'] },
      ],
      kanjiLinks: [
        { character: '希', meaning: ['mengharapkan', 'hope; rare'] },
        { character: '望', meaning: ['berharap; memandang jauh', 'wish; gaze'] },
      ],
    },
    examples: [
      {
        context: ['Formulir wawancara', 'Interview form'],
        ja: '面接[めんせつ]の希望[きぼう]日時[にちじ]を三[みっ]つ書[か]いてください。',
        translation: ['Silakan tulis tiga pilihan tanggal dan waktu wawancara yang Anda inginkan.', 'Please write three preferred dates and times for your interview.'],
      },
      {
        context: ['Memilih tempat duduk', 'Choosing a seat'],
        ja: '窓側[まどがわ]の席[せき]を希望[きぼう]しています。',
        translation: ['Saya menginginkan kursi dekat jendela.', 'I would prefer a window seat.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 希望[きぼう].', 'Choose the correct reading for 希望[きぼう].'],
        '希望[きぼう]',
        [
          ['きぼう', 'きぼう'],
          ['きもう', 'きもう'],
          ['けいぼう', 'けいぼう'],
          ['きぼ', 'きぼ'],
        ],
        0,
        [
          ['Benar! 希望 dibaca きぼう dengan vokal panjang ぼう.', 'Correct! 希望 is read きぼう with a long ぼう.'],
          ['望 di sini dibaca ぼう, bukan もう.', '望 is read ぼう here, not もう.'],
          ['希 dibaca き.', '希 is read き.'],
          ['きぼ adalah 規模 (skala), bukan 希望.', 'きぼ is 規模 (scale), not 希望.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Formulir pendaftaran menanyakan jadwal kelas yang Anda inginkan. Pilih kata yang pas.', 'The registration form asks for your preferred class time. Choose the right word.'],
        'ご（　）のクラスに丸[まる]をつけてください。',
        [
          ['希望[きぼう]', '希望[きぼう]'],
          ['目標[もくひょう]', '目標[もくひょう]'],
          ['契約[けいやく]', '契約[けいやく]'],
          ['決定[けってい]', '決定[けってい]'],
        ],
        0,
        [
          ['Tepat! ご希望のクラス berarti kelas yang Anda inginkan/pilih.', 'Right! ご希望のクラス means your preferred class.'],
          ['目標 berarti target pencapaian.', '目標 means goal or target.'],
          ['契約 berarti kontrak.', '契約 means contract.'],
          ['決定 berarti keputusan resmi.', '決定 means official decision.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V043',
    meaning: ['target; sasaran', 'goal; target'],
    usage: [
      'Menunjukkan tolok ukur konkret yang ingin dicapai, seperti skor ujian, target penjualan, atau jumlah kata per hari. Berbeda dari 目的 yang lebih merujuk pada “alasan/tujuan besar”.',
      'Points to a concrete milestone or benchmark you aim to hit, such as an exam score, sales target, or daily study count. Distinct from 目的, which refers to the broader reason or objective.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '目標[もくひょう]を達成[たっせい]する', translation: ['mencapai target', 'to achieve a goal'] },
        { ja: '今年[ことし]の目標[もくひょう]', translation: ['target tahun ini', 'this year’s goal'] },
      ],
      nuance: [
        {
          compareTerm: '目的[もくてき]',
          compareReading: 'もくてき',
          diff: [
            '目的[もくてき] menjawab “untuk apa?” (tujuan berkunjung ke Jepang), sedangkan 目標[もくひょう] menjawab “sampai titik mana?” (lulus N4 tahun ini).',
            '目的[もくてき] answers “for what purpose?” (purpose of a trip), while 目標[もくひょう] answers “what milestone?” (passing N4 this year).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '目', meaning: ['mata; sasaran', 'eye; aim'] },
        { character: '標', meaning: ['tanda; patokan', 'mark; benchmark'] },
      ],
    },
    examples: [
      {
        context: ['Target belajar', 'Study goal'],
        ja: '今年[ことし]の目標[もくひょう]はJLPTのN4に合格[ごうかく]することです。',
        translation: ['Target saya tahun ini adalah lulus JLPT N4.', 'My goal this year is to pass JLPT N4.'],
      },
      {
        context: ['Olahraga rutin', 'Daily exercise'],
        ja: '毎日[まいにち]八千[はっせん]歩[ぽ]歩[ある]くのを目標[もくひょう]にしています。',
        translation: ['Saya memasang target berjalan delapan ribu langkah setiap hari.', 'I set a target of walking 8,000 steps every day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 目標[もくひょう].', 'Choose the correct reading for 目標[もくひょう].'],
        '目標[もくひょう]',
        [
          ['もくひょう', 'もくひょう'],
          ['もくてき', 'もくてき'],
          ['めひょう', 'めひょう'],
          ['もくびょう', 'もくびょう'],
        ],
        0,
        [
          ['Benar! 目標 dibaca もくひょう.', 'Correct! 目標 is read もくひょう.'],
          ['もくてき adalah 目的 (tujuan).', 'もくてき is 目的 (purpose).'],
          ['目 memakai bacaan on もく di kata ini.', '目 uses its on reading もく here.'],
          ['標 dibaca ひょう tanpa rendaku.', '標 is read ひょう without rendaku.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pilih kata yang tepat untuk target konkret “menabung 100 ribu yen dalam setahun”.', 'Choose the right word for a concrete milestone: saving 100,000 yen in a year.'],
        '一年[いちねん]で十万円[じゅうまんえん]ためる（　）を達成[たっせい]しました。',
        [
          ['目標[もくひょう]', '目標[もくひょう]'],
          ['日程[にってい]', '日程[にってい]'],
          ['調整[ちょうせい]', '調整[ちょうせい]'],
          ['変更[へんこう]', '変更[へんこう]'],
        ],
        0,
        [
          ['Tepat! 目標を達成する berarti mencapai target yang ditetapkan.', 'Right! 目標を達成する means achieving a set target.'],
          ['日程 berarti jadwal tanggal.', '日程 means schedule or itinerary.'],
          ['調整 berarti penyesuaian.', '調整 means adjustment.'],
          ['変更 berarti perubahan.', '変更 means modification.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V044',
    meaning: ['tujuan; maksud', 'purpose; objective'],
    usage: [
      'Menyatakan alasan atau maksud di balik suatu tindakan, perjalanan, atau pertemuan. Sangat sering muncul di imigrasi (滞在の目的 = tujuan tinggal) dan rapat (会議の目的).',
      'States the reason or objective behind an action, trip, or meeting. Frequently appears at immigration (滞在の目的 = purpose of stay) and in meetings (会議の目的).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '旅行[りょこう]の目的[もくてき]', translation: ['tujuan perjalanan', 'purpose of travel'] },
        { ja: '目的[もくてき]地[ち]', translation: ['tempat tujuan / destinasi', 'destination'] },
      ],
      nuance: [
        {
          compareTerm: '目標[もくひょう]',
          compareReading: 'もくひょう',
          diff: [
            '目的[もくてき] adalah alasan/maksud utama (mis. berwisata), sedangkan 目標[もくひょう] adalah target terukur untuk mencapainya.',
            '目的[もくてき] is the overarching purpose (e.g., sightseeing), whereas 目標[もくひょう] is a measurable milestone.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '目', meaning: ['mata; fokus', 'eye; focus'] },
        { character: '的', meaning: ['sasaran', 'target; bullseye'] },
      ],
    },
    examples: [
      {
        context: ['Di imigrasi bandara', 'At airport immigration'],
        ja: '日本[にほん]へ来[き]た目的[もくてき]は観光[かんこう]と留学[りゅうがく]の下見[したみ]です。',
        translation: ['Tujuan saya datang ke Jepang adalah berwisata dan survei untuk studi lanjut.', 'My purpose for coming to Japan is sightseeing and scoping out study-abroad options.'],
      },
      {
        context: ['Pembukaan rapat', 'Opening a meeting'],
        ja: 'まず、今日[きょう]の会議[かいぎ]の目的[もくてき]を確認[かくにん]しましょう。',
        translation: ['Pertama-tama, mari kita pastikan tujuan rapat hari ini.', 'First, let us confirm the objective of today’s meeting.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 目的[もくてき].', 'Choose the right meaning for 目的[もくてき].'],
        '目的[もくてき]',
        [
          ['tujuan; maksud', 'purpose; objective'],
          ['jadwal sementara', 'tentative schedule'],
          ['persiapan barang', 'preparing supplies'],
          ['keputusan rapat', 'meeting decision'],
        ],
        0,
        [
          ['Benar! 目的[もくてき] berarti tujuan atau maksud suatu tindakan.', 'Correct! 目的[もくてき] means purpose or objective.'],
          ['Jadwal sementara bukan arti 目的.', 'Tentative schedule is not the meaning of 目的.'],
          ['Persiapan adalah 用意 atau 準備.', 'Preparation is 用意 or 準備.'],
          ['Keputusan adalah 決定.', 'Decision is 決定.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Petugas bandara menanyakan maksud kedatangan Anda. Lengkapi pertanyaannya.', 'An airport officer asks the reason for your visit. Complete the question.'],
        '今回[こんかい]の日本[にほん]滞在[たいざい]の（　）は何[なん]ですか。',
        [
          ['目的[もくてき]', '目的[もくてき]'],
          ['見通[みとお]し', '見通[みとお]し'],
          ['予定表[よていひょう]', '予定表[よていひょう]'],
          ['仮予約[かりよやく]', '仮予約[かりよやく]'],
        ],
        0,
        [
          ['Tepat! 滞在の目的 berarti tujuan tinggal/berkunjung.', 'Right! 滞在の目的 means purpose of stay.'],
          ['見通し berarti prospek.', '見通し means outlook.'],
          ['予定表 berarti tabel jadwal.', '予定表 means timetable.'],
          ['仮予約 berarti reservasi sementara.', '仮予約 means provisional reservation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V045',
    meaning: ['persiapan; bersiap-siap', 'preparation; to prepare'],
    usage: [
      'Menyatakan proses persiapan secara menyeluruh—baik fisik, mental, maupun langkah-langkah sebelum acara atau aktivitas (seperti 準備運動 = pemanasan, 旅行の準備).',
      'Covers overall preparation—physical, mental, or procedural—before an event or activity (e.g., 準備運動 = warm-up exercises, 旅行の準備 = trip preparation).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '出発[しゅっぱつ]の準備[じゅんび]をする', translation: ['bersiap untuk berangkat', 'to prepare for departure'] },
        { ja: '準備[じゅんび]ができる', translation: ['persiapannya selesai / sudah siap', 'to be ready'] },
      ],
      nuance: [
        {
          compareTerm: '用意[ようい]',
          compareReading: 'ようい',
          diff: [
            '準備[じゅんび] mencakup kesiapan situasi dan proses keseluruhan, sedangkan 用意[ようい] lebih fokus pada menyiapkan benda atau perlengkapan konkret.',
            '準備[じゅんび] covers overall readiness and setup, while 用意[ようい] focuses more specifically on gathering concrete items or materials.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '準', meaning: ['menyesuaikan; standar', 'standard; prepare'] },
        { character: '備', meaning: ['melengkapi; menyediakan', 'equip; provide'] },
      ],
    },
    examples: [
      {
        context: ['Sebelum berangkat', 'Before leaving'],
        ja: '明日[あした]は朝[あさ]早[はや]いので、今夜[こんや]のうちに準備[じゅんび]を済[す]ませます。',
        translation: ['Karena besok pagi berangkat awal, saya akan menyelesaikan persiapan malam ini.', 'Since I leave early tomorrow morning, I will finish preparing tonight.'],
      },
      {
        context: ['Sebelum presentasi', 'Before a presentation'],
        ja: '発表[はっぴょう]の準備[じゅんび]はもうできましたか。',
        translation: ['Apakah persiapan presentasinya sudah selesai?', 'Are you all set for the presentation?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 準備[じゅんび].', 'Choose the correct reading for 準備[じゅんび].'],
        '準備[じゅんび]',
        [
          ['じゅんび', 'じゅんび'],
          ['じゅんぴ', 'じゅんぴ'],
          ['しゅんび', 'しゅんび'],
          ['じゅび', 'じゅび'],
        ],
        0,
        [
          ['Benar! 準備 dibaca じゅんび.', 'Correct! 準備 is read じゅんび.'],
          ['備 dibaca び, bukan ぴ.', '備 is read び, not ぴ.'],
          ['準 dibaca bersuara じゅん.', '準 is voiced: じゅん.'],
          ['Jangan hilangkan ん di じゅんび.', 'Do not drop ん in じゅんび.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebelum berenang, guru mengajak melakukan pemanasan. Lengkapi kalimatnya.', 'Before swimming, the coach leads warm-up exercises. Complete the sentence.'],
        'プールに入[はい]る前[まえ]に、しっかり（　）運動[うんどう]をしてください。',
        [
          ['準備[じゅんび]', '準備[じゅんび]'],
          ['契約[けいやく]', '契約[けいやく]'],
          ['決定[けってい]', '決定[けってい]'],
          ['希望[きぼう]', '希望[きぼう]'],
        ],
        0,
        [
          ['Tepat! 準備運動 berarti olahraga pemanasan.', 'Right! 準備運動 means warm-up exercises.'],
          ['契約運動 tidak lazim.', '契約運動 is not a real compound.'],
          ['決定 berarti keputusan.', '決定 means decision.'],
          ['希望 berarti harapan.', '希望 means hope.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V046',
    meaning: ['menyediakan; persiapan perlengkapan', 'preparation (items); to get ready'],
    usage: [
      'Menekankan penyediaan barang, bahan, kursi, atau uang yang dibutuhkan agar siap dipakai (お釣りの用意 = menyiapkan uang kembalian). Juga sering muncul pada instruksi ujian.',
      'Emphasizes having specific items, materials, seats, or funds ready for use (e.g., お釣りの用意 = having change ready). Also common in test instructions.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '資料[しりょう]を用意[ようい]する', translation: ['menyiapkan materi/dokumen', 'to prepare handouts/materials'] },
        { ja: 'お席[せき]を用意[ようい]する', translation: ['menyediakan tempat duduk', 'to prepare a seat'] },
      ],
      nuance: [
        {
          compareTerm: '準備[じゅんび]',
          compareReading: 'じゅんび',
          diff: [
            '用意[ようい] fokus pada benda/perlengkapan yang disediakan (mis. kursi, makanan, dokumen), sedangkan 準備[じゅんび] juga bisa untuk kesiapan mental atau pemanasan.',
            '用意[ようい] focuses on tangible items provided (seats, food, documents), whereas 準備[じゅんび] also covers mental or physical readiness.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '用', meaning: ['keperluan; memakai', 'use; business'] },
        { character: '意', meaning: ['pikiran; maksud', 'mind; intent'] },
      ],
    },
    examples: [
      {
        context: ['Di restoran', 'At a restaurant'],
        ja: '予約[よやく]されたお客様[きゃくさま]のために、奥[おく]の席[せき]を用意[ようい]しました。',
        translation: ['Kami telah menyediakan meja di bagian dalam untuk tamu yang sudah memesan.', 'We prepared a table in the back for the guests with a reservation.'],
      },
      {
        context: ['Pendaftaran kelas', 'Class enrollment'],
        ja: '筆記[ひっき]用具[ようぐ]とノートを各自[かくじ]で用意[ようい]してください。',
        translation: ['Harap masing-masing menyiapkan alat tulis dan buku catatan.', 'Please each bring your own writing utensils and notebook.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 用意[ようい].', 'Choose the correct reading for 用意[ようい].'],
        '用意[ようい]',
        [
          ['ようい', 'ようい'],
          ['よい', 'よい'],
          ['ゆうい', 'ゆうい'],
          ['ようき', 'ようき'],
        ],
        0,
        [
          ['Benar! 用意 dibaca ようい.', 'Correct! 用意 is read ようい.'],
          ['Perhatikan vokal panjang よう.', 'Note the long vowel よう.'],
          ['用 dibaca よう, bukan ゆう.', '用 is read よう, not ゆう.'],
          ['意 dibaca い, bukan き.', '意 is read い, not き.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Tuan rumah sudah menyediakan teh dan kue untuk para tamu. Pilih kata yang paling pas.', 'The host has prepared tea and sweets for the guests. Pick the most fitting word.'],
        'お客様[きゃくさま]のために、冷[つめ]たいお茶[ちゃ]とお菓子[かし]を（　）しておきました。',
        [
          ['用意[ようい]', '用意[ようい]'],
          ['計画[けいかく]', '計画[けいかく]'],
          ['調整[ちょうせい]', '調整[ちょうせい]'],
          ['欠席[けっせき]', '欠席[けっせき]'],
        ],
        0,
        [
          ['Tepat! 用意する sangat alami untuk menyediakan barang/sajian.', 'Right! 用意する is ideal for preparing concrete items or refreshments.'],
          ['計画 berarti merencanakan.', '計画 means to plan.'],
          ['調整 berarti menyelaraskan/mengatur.', '調整 means to adjust.'],
          ['欠席 berarti tidak hadir.', '欠席 means to be absent.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V047',
    meaning: ['berpikir; mempertimbangkan', 'to think; to consider'],
    usage: [
      'Menyatakan proses berpikir secara aktif dengan akal, mempertimbangkan pilihan, atau mencari solusi. Berbeda dengan 思う yang spontan/emosional.',
      'Expresses active, deliberate thinking, weighing options, or working out ideas—unlike 思う, which expresses spontaneous feelings or impressions.',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      collocations: [
        { ja: 'よく考[かんが]える', translation: ['berpikir matang-matang', 'to think carefully'] },
        { ja: '解決策[かいけつさく]を考[かんが]える', translation: ['memikirkan solusi', 'to think of a solution'] },
      ],
      nuance: [
        {
          compareTerm: '思[おも]う',
          compareReading: 'おもう',
          diff: [
            '思[おも]う adalah kesan atau perasaan spontan (“kurasa enak”), sedangkan 考[かんが]える adalah pemikiran sadar dan analitis (“sedang mempertimbangkan pindah kerja”).',
            '思[おも]う is a spontaneous impression or feeling, whereas 考[かんが]える is deliberate, analytical thought.',
          ],
        },
      ],
      kanjiLinks: [{ character: '考', meaning: ['berpikir; menimbang', 'think; consider'] }],
    },
    examples: [
      {
        context: ['Keputusan besar', 'Big decision'],
        ja: '転職[てんしょく]するかどうか、家族[かぞく]とよく考[かんが]えてから決[き]めます。',
        translation: ['Saya akan mempertimbangkannya matang-matang bersama keluarga sebelum memutuskan pindah kerja.', 'I will think it over carefully with my family before deciding whether to change jobs.'],
      },
      {
        context: ['Saat berdiskusi', 'During a discussion'],
        ja: 'もう少[すこ]しいい方法[ほうほう]がないか、みんなで考[かんが]えましょう。',
        translation: ['Mari kita pikirkan bersama apakah ada cara yang sedikit lebih baik.', 'Let us brainstorm together to see if there is a slightly better way.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk sopan (-ます) yang tepat dari 考[かんが]える.', 'Choose the correct polite (-ます) form of 考[かんが]える.'],
        '考[かんが]える',
        [
          ['考[かんが]えます', '考[かんが]えます'],
          ['考[かんが]えります', '考[かんが]えります'],
          ['考[かんが]います', '考[かんが]います'],
          ['考[かんが]っています', '考[かんが]っています'],
        ],
        0,
        [
          ['Benar! 考える adalah verba Golongan 2 (一段), jadi る diganti ます → 考えます.', 'Correct! 考える is an Ichidan (Group 2) verb: drop る and add ます → 考えます.'],
          ['Jangan konjugasikan seperti verba Golongan 1.', 'Do not conjugate it like a Group 1 verb.'],
          ['Vokal batangnya え, bukan い.', 'The stem vowel is え, not い.'],
          ['Itu bentuk -ている (sedang berpikir), bukan bentuk -ます dasar.', 'That is the -ている progressive form, not the base polite form.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Teman memberi tawaran kerja, dan Anda meminta waktu untuk menimbangnya dulu. Lengkapi kalimatnya.', 'A friend offers a job and you ask for time to weigh it carefully. Complete the sentence.'],
        '大切[たいせつ]な話[はなし]なので、一週間[いっしゅうかん]（　）時間[じかん]をください。',
        [
          ['考[かんが]える', '考[かんが]える'],
          ['決[き]まる', '決[き]まる'],
          ['選[えら]ばれる', '選[えら]ばれる'],
          ['欠席[けっせき]する', '欠席[けっせき]する'],
        ],
        0,
        [
          ['Tepat! 考える時間 berarti waktu untuk berpikir/mempertimbangkan.', 'Right! 考える時間 means time to think it over.'],
          ['決まる berarti diputuskan (intransitif).', '決まる means to be decided (intransitive).'],
          ['選ばれる berarti dipilih (pasif).', '選ばれる means to be chosen (passive).'],
          ['欠席する berarti tidak hadir.', '欠席する means to be absent.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V048',
    meaning: ['memilih', 'to choose; to select'],
    usage: [
      'Menyatakan tindakan memilih satu atau beberapa hal dari sejumlah pilihan (hadiah, jawaban soal, jurusan, menu). Objek yang dipilih memakai partikel を.',
      'Describes selecting one or more items from a set of options (a gift, exam answer, major, or dish). Marks the selected item with を.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: 'プレゼントを選[えら]ぶ', translation: ['memilih hadiah', 'to pick out a present'] },
        { ja: '正[ただ]しい答[こた]えを選[えら]ぶ', translation: ['memilih jawaban yang benar', 'to select the right answer'] },
      ],
      kanjiLinks: [{ character: '選', meaning: ['memilih', 'choose; elect'] }],
    },
    examples: [
      {
        context: ['Instruksi ujian', 'Exam instruction'],
        ja: '次[つぎ]の四[よっ]つの中[なか]から、一番[いちばん]いい答[こた]えを一[ひと]つ選[えら]んでください。',
        translation: ['Dari empat pilihan berikut, pilihlah satu jawaban yang paling tepat.', 'From the following four options, please select the single best answer.'],
      },
      {
        context: ['Belanja kado', 'Gift shopping'],
        ja: '母[はは]の誕生日[たんじょうび]に、どの花束[はなたば]を選[えら]ぶか迷[まよ]っています。',
        translation: ['Saya bingung memilih buket bunga yang mana untuk ulang tahun ibu.', 'I am undecided about which bouquet to choose for my mother’s birthday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk -て yang tepat dari 選[えら]ぶ.', 'Choose the correct te-form of 選[えら]ぶ.'],
        '選[えら]ぶ',
        [
          ['選[えら]んで', '選[えら]んで'],
          ['選[えら]って', '選[えら]って'],
          ['選[えら]いで', '選[えら]いで'],
          ['選[えら]びて', '選[えら]びて'],
        ],
        0,
        [
          ['Benar! Verba berakhiran ぶ berubah menjadi んで → 選んで.', 'Correct! Verbs ending in ぶ take んで → 選んで.'],
          ['って dipakai untuk akhiran う/つ/る.', 'って is for う/つ/る endings.'],
          ['いで dipakai untuk akhiran ぐ.', 'いで is for ぐ endings.'],
          ['ぶ mengalami perubahan bunyi menjadi んで.', 'ぶ undergoes sound change to んで.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Anda sedang memilih warna jaket di toko pakaian. Lengkapi kalimatnya.', 'You are picking a jacket color at a clothing shop. Complete the sentence.'],
        '黒[くろ]と紺[こん]を比[くら]べて、結局[けっきょく]紺[こん]のジャケットを（　）。',
        [
          ['選[えら]びました', '選[えら]びました'],
          ['迷[まよ]いました', '迷[まよ]いました'],
          ['決[き]まりました', '決[き]まりました'],
          ['相談[そうだん]しました', '相談[そうだん]しました'],
        ],
        0,
        [
          ['Tepat! ジャケットを選びました berarti memilih jaket tersebut.', 'Right! ジャケットを選びました means you chose that jacket.'],
          ['迷いました tidak memakai objek langsung dengan を.', '迷いました does not take a direct object with を.'],
          ['決まりました adalah intransitif (pakai が).', '決まりました is intransitive (takes が).'],
          ['相談しました berarti berkonsultasi.', '相談しました means consulted.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V049',
    meaning: ['memutuskan (sesuatu)', 'to decide (something)'],
    usage: [
      'Verba transitif (他動詞) ketika subjek secara aktif mengambil keputusan. Pola yang sangat umum adalah ～を決める (memutuskan X) atau ～ことに決める (memutuskan untuk melakukan X).',
      'Transitive verb (他動詞) used when a person actively makes a decision. Key patterns include ～を決める (decide X) and ～ことに決める (decide to do X).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      register: 'neutral',
      pair: {
        itemId: 'V050',
        term: '決まる',
        reading: 'きまる',
        role: 'intransitive',
        note: [
          'Pasangan intransitifnya adalah 決[き]まる (sudah diputuskan/pasti, pakai が).',
          'Its intransitive counterpart is 決[き]まる (to be decided/settled, takes が).',
        ],
      },
      collocations: [
        { ja: '進路[しんろ]を決[き]める', translation: ['memutuskan jalur studi/karier', 'to decide one’s future path'] },
        { ja: '行[い]くことに決[き]める', translation: ['memutuskan untuk pergi', 'to decide to go'] },
      ],
      kanjiLinks: [{ character: '決', meaning: ['memutuskan', 'decide'] }],
    },
    examples: [
      {
        context: ['Memesan makanan', 'Ordering food'],
        ja: 'メニューを見[み]て、何[なに]を食[た]べるか早[はや]く決[き]めましょう。',
        translation: ['Ayo lihat menu dan cepat putuskan mau makan apa.', 'Let us look at the menu and decide quickly what to eat.'],
      },
      {
        context: ['Rencana studi', 'Study plan'],
        ja: '来年[らいねん]の春[はる]から日本[にほん]へ留学[りゅうがく]することに決[き]めました。',
        translation: ['Saya memutuskan untuk belajar ke Jepang mulai musim semi tahun depan.', 'I decided to study abroad in Japan starting next spring.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih pasangan transitif yang tepat untuk melengkapi kalimat dengan partikel を.', 'Choose the right transitive verb to pair with the particle を.'],
        'みんなで話し合[はなしあ]って、旅行[りょこう]の日程[にってい]を（　）。',
        [
          ['決[き]めました', '決[き]めました'],
          ['決[き]まりました', '決[き]まりました'],
          ['迷[まよ]いました', '迷[まよ]いました'],
          ['参加[さんか]しました', '参加[さんか]しました'],
        ],
        0,
        [
          ['Tepat! Karena ada objek 日程を, gunakan verba transitif 決めました.', 'Right! With the direct object 日程を, use transitive 決めました.'],
          ['決まりました adalah intransitif (memakai が, bukan を).', '決まりました is intransitive (uses が, not を).'],
          ['迷いました berarti ragu-ragu.', '迷いました means hesitated.'],
          ['参加しました memakai partikel に.', '参加しました takes the particle に.'],
        ],
        { skill: 'context' },
      ),
      bilingualQ(
        ['Pilih arti yang tepat untuk kalimat 日本[にほん]で働[はたら]くことに決[き]めた.', 'Choose the right meaning for 日本[にほん]で働[はたら]くことに決[き]めた.'],
        '日本[にほん]で働[はたら]くことに決[き]めた',
        [
          ['memutuskan untuk bekerja di Jepang', 'decided to work in Japan'],
          ['ragu apakah akan bekerja di Jepang', 'hesitated about working in Japan'],
          ['sudah berhenti bekerja di Jepang', 'quit working in Japan'],
          ['mencari teman kerja di Jepang', 'looked for coworkers in Japan'],
        ],
        0,
        [
          ['Benar! ～ことに決める berarti memutuskan untuk melakukan suatu hal.', 'Correct! ～ことに決める means deciding to do something.'],
          ['Ragu adalah 迷う.', 'Hesitating is 迷う.'],
          ['Berhenti bekerja adalah 辞める.', 'Quitting work is 辞める.'],
          ['Mencari adalah 探す.', 'Looking for is 探す.'],
        ],
        { skill: 'meaning' },
      ),
    ],
  },
  {
    id: 'V050',
    meaning: ['diputuskan; sudah pasti', 'to be decided; to be settled'],
    usage: [
      'Verba intransitif (自動詞) yang menyatakan sesuatu telah ditetapkan atau mendapat kepastian (pekerjaan diterima, jadwal final, lokasi sudah fix). Subjeknya memakai が.',
      'Intransitive verb (自動詞) indicating that something has been settled or confirmed (a job offer, final date, or venue). Marks the settled matter with が.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      register: 'neutral',
      pair: {
        itemId: 'V049',
        term: '決める',
        reading: 'きめる',
        role: 'transitive',
        note: [
          'Pasangan transitifnya adalah 決[き]める (memutuskan sesuatu secara aktif, pakai を).',
          'Its transitive counterpart is 決[き]める (to actively decide something, takes を).',
        ],
      },
      collocations: [
        { ja: '就職[しゅうしょく]が決[き]まる', translation: ['mendapat kepastian kerja', 'to land a job / have employment settled'] },
        { ja: '場所[ばしょ]が決[き]まる', translation: ['tempatnya sudah ditetapkan', 'the venue is decided'] },
      ],
      trap: {
        wrong: ['就職[しゅうしょく]を決[き]まりました', '就職[しゅうしょく]を決[き]まりました'],
        right: ['就職[しゅうしょく]が決[き]まりました', '就職[しゅうしょく]が決[き]まりました'],
        note: [
          '決[き]まる adalah intransitif, sehingga selalu memakai が (bukan を) untuk hal yang sudah diputuskan.',
          '決[き]まる is intransitive, so it always takes が (never を) for whatever has been settled.',
        ],
      },
      kanjiLinks: [{ character: '決', meaning: ['memutuskan', 'decide'] }],
    },
    examples: [
      {
        context: ['Kabar gembira', 'Good news'],
        ja: 'ようやく希望[きぼう]していた会社[かいしゃ]への就職[しゅうしょく]が決[き]まりました。',
        translation: ['Akhirnya pekerjaan saya di perusahaan yang diimpikan sudah pasti diterima.', 'My job at the company I hoped for has finally been finalized.'],
      },
      {
        context: ['Jadwal pertemuan', 'Meeting schedule'],
        ja: '次[つぎ]の練習日[れんしゅうび]がまだ決[き]まっていません。',
        translation: ['Hari latihan berikutnya belum ditentukan.', 'The next practice day has not been decided yet.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk -て yang tepat dari 決[き]まる.', 'Choose the correct te-form of 決[き]まる.'],
        '決[き]まる',
        [
          ['決[き]まって', '決[き]まって'],
          ['決[き]めて', '決[き]めて'],
          ['決[き]まて', '決[き]まて'],
          ['決[き]まんで', '決[き]まんで'],
        ],
        0,
        [
          ['Benar! 決まる adalah verba Golongan 1 (ある/まる), sehingga bentuk -て adalah 決まって.', 'Correct! 決まる is a Group 1 verb ending in る, so its te-form is 決まって.'],
          ['決めて adalah bentuk -て dari verba transitif 決める.', '決めて is the te-form of transitive 決める.'],
          ['Perlu konsonan ganda っ untuk Golongan 1 berakhiran る.', 'Group 1 る verbs take double consonant っ.'],
          ['んで untuk akhiran ぬ/ぶ/む.', 'んで is for ぬ/ぶ/む endings.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Tanggal keberangkatan akhirnya sudah ditetapkan. Lengkapi kalimatnya.', 'The departure date has finally been set. Complete the sentence.'],
        '出発日[しゅっぱつび]が来週[らいしゅう]の水曜日[すいようび]に（　）。',
        [
          ['決[き]まりました', '決[き]まりました'],
          ['決[き]めました', '決[き]めました'],
          ['選[えら]びました', '選[えら]びました'],
          ['考[かんが]えました', '考[かんが]えました'],
        ],
        0,
        [
          ['Tepat! Subjek 出発日が diikuti verba intransitif 決まりました.', 'Right! The subject 出発日が pairs with intransitive 決まりました.'],
          ['決めました memerlukan objek dengan を.', '決めました requires a direct object with を.'],
          ['選びました adalah verba transitif (pakai を).', '選びました is transitive (takes を).'],
          ['考えました berarti memikirkan.', '考えました means thought about.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V051',
    meaning: ['ragu; bimbang; tersesat', 'to hesitate; to be undecided; to get lost'],
    usage: [
      'Memiliki dua pemakaian utama: bimbang memilih (どちらにするか迷う) dan tersesat di jalan (道に迷う). Keduanya menggambarkan kondisi belum tahu harus melangkah ke mana.',
      'Has two core uses: being torn between choices (どちらにするか迷う) and losing one’s way (道に迷う). Both convey uncertainty about which direction to take.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '道[みち]に迷[まよ]う', translation: ['tersesat di jalan', 'to lose one’s way'] },
        { ja: 'どちらにするか迷[まよ]う', translation: ['bingung memilih yang mana', 'to be torn on which to choose'] },
      ],
      trap: {
        wrong: ['道[みち]を迷[まよ]う', '道[みち]を迷[まよ]う'],
        right: ['道[みち]に迷[まよ]う', '道[みち]に迷[まよ]う'],
        note: [
          'Untuk “tersesat di jalan”, gunakan partikel に (道に迷う), bukan を.',
          'For “to get lost,” use the particle に (道に迷う), not を.',
        ],
      },
      kanjiLinks: [{ character: '迷', meaning: ['tersesat; bimbang', 'astray; perplexed'] }],
    },
    examples: [
      {
        context: ['Memilih jurusan', 'Choosing a major'],
        ja: '大学[だいがく]で経済[けいざい]を学[まな]ぶか文学[ぶんがく]を学[まな]ぶか迷[まよ]っています。',
        translation: ['Saya sedang bimbang antara belajar ekonomi atau sastra di universitas.', 'I am torn between studying economics or literature at university.'],
      },
      {
        context: ['Di kota baru', 'In a new city'],
        ja: '駅[えき]の出口[でぐち]がたくさんあって、少[すこ]し道[みち]に迷[まよ]いました。',
        translation: ['Karena pintu keluar stasiunnya banyak sekali, saya sempat sedikit tersesat.', 'There were so many station exits that I got a little lost.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 迷[まよ]う.', 'Choose the correct reading for 迷[まよ]う.'],
        '迷[まよ]う',
        [
          ['まよう', 'まよう'],
          ['めいう', 'めいう'],
          ['まおう', 'まおう'],
          ['なやむ', 'なやむ'],
        ],
        0,
        [
          ['Benar! 迷う dibaca まよう.', 'Correct! 迷う is read まよう.'],
          ['めい adalah bacaan on pada 迷惑 atau 迷子.', 'めい is the on reading in 迷惑 or 迷子.'],
          ['Konsonan tengahnya よ, bukan お.', 'The middle syllable is よ, not お.'],
          ['なやむ ditulis 悩む (khawatir/gelisah berat).', 'なやむ is written 悩む (to agonize/worry).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda bingung memilih antara membeli laptop baru atau memperbaiki yang lama. Lengkapi kalimatnya.', 'You are torn between buying a new laptop or repairing your old one. Complete the sentence.'],
        '新[あたら]しく買[か]うか修理[しゅうり]するか、まだ（　）います。',
        [
          ['迷[まよ]って', '迷[まよ]って'],
          ['決[き]めて', '決[き]めて'],
          ['申[もう]し込[こ]んで', '申[もう]し込[こ]んで'],
          ['出席[しゅっせき]して', '出席[しゅっせき]して'],
        ],
        0,
        [
          ['Tepat! ～か～か迷っている berarti sedang bimbang antara dua pilihan.', 'Right! ～か～か迷っている means being undecided between two choices.'],
          ['決めて berarti sudah memutuskan.', '決めて means having decided.'],
          ['申し込んで berarti mendaftar.', '申し込んで means applying.'],
          ['出席して berarti menghadiri.', '出席して means attending.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V052',
    meaning: ['berkonsultasi; berdiskusi', 'to consult; to discuss'],
    usage: [
      'Menyatakan tindakan meminta pendapat, nasihat, atau berembuk dengan orang lain. Orang yang diajak berkonsultasi ditandai dengan partikel に atau と (先生に相談する).',
      'Means seeking advice or talking a matter over with someone. Mark the person you consult with に or と (e.g., 先生に相談する).',
    ],
    guide: {
      pos: 'verb-3',
      register: 'neutral',
      collocations: [
        { ja: '先生[せんせい]に相談[そうだん]する', translation: ['berkonsultasi dengan guru', 'to consult a teacher'] },
        { ja: '相談[そうだん]に乗[の]る', translation: ['mendengarkan curhat / memberi nasihat', 'to lend an ear / give advice'] },
      ],
      trap: {
        wrong: ['先生[せんせい]を相談[そうだん]する', '先生[せんせい]を相談[そうだん]する'],
        right: ['先生[せんせい]に相談[そうだん]する', '先生[せんせい]に相談[そうだん]する'],
        note: [
          'Lawan bicara konsultasi memakai に (atau と), sedangkan topik masalahnya memakai を atau について.',
          'The person you consult takes に (or と); the topic being discussed takes を or について.',
        ],
      },
      kanjiLinks: [
        { character: '相', meaning: ['saling', 'mutual'] },
        { character: '談', meaning: ['berbicara; berbincang', 'talk; discuss'] },
      ],
    },
    examples: [
      {
        context: ['Di sekolah', 'At school'],
        ja: '困[こま]ったことがあったら、いつでも担任[たんにん]の先生[せんせい]に相談[そうだん]してください。',
        translation: ['Jika ada kesulitan, silakan berkonsultasi dengan wali kelas kapan saja.', 'If you run into trouble, please consult your homeroom teacher anytime.'],
      },
      {
        context: ['Bersama pasangan', 'With a partner'],
        ja: '引[ひ]っ越[こ]しの時期[じき]について、妻[つま]と相談[そうだん]しているところです。',
        translation: ['Saya sedang berdiskusi dengan istri mengenai waktu pindahan.', 'I am currently talking over the timing of our move with my wife.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 相談[そうだん]する.', 'Choose the correct reading for 相談[そうだん]する.'],
        '相談[そうだん]する',
        [
          ['そうだんする', 'そうだんする'],
          ['あいたんする', 'あいたんする'],
          ['しょうだんする', 'しょうだんする'],
          ['そだんする', 'そだんする'],
        ],
        0,
        [
          ['Benar! 相談する dibaca そうだんする.', 'Correct! 相談する is read そうだんする.'],
          ['相 memakai bacaan on そう di sini.', '相 uses the on reading そう here.'],
          ['しょうだん adalah 商談 (negosiasi bisnis).', 'しょうだん is 商談 (business negotiation).'],
          ['Perhatikan vokal panjang そう.', 'Note the long vowel そう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda ingin menanyakan pendapat senior sebelum mengirim lamaran. Lengkapi kalimatnya.', 'You want to ask a senior for advice before applying. Complete the sentence.'],
        '応募[おうぼ]する前[まえ]に、先輩[せんぱい]に一度[いちど]（　）つもりです。',
        [
          ['相談[そうだん]する', '相談[そうだん]する'],
          ['欠席[けっせき]する', '欠席[けっせき]する'],
          ['契約[けいやく]する', '契約[けいやく]する'],
          ['変更[へんこう]する', '変更[へんこう]する'],
        ],
        0,
        [
          ['Tepat! 先輩に相談する berarti berkonsultasi dengan senior.', 'Right! 先輩に相談する means consulting a senior.'],
          ['欠席する berarti tidak hadir.', '欠席する means being absent.'],
          ['契約する berarti menandatangani kontrak.', '契約する means signing a contract.'],
          ['変更する berarti mengubah.', '変更する means modifying.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V053',
    meaning: ['mendaftar; mengajukan permohonan', 'to apply; to sign up'],
    usage: [
      'Verba majemuk Golongan 1 untuk mendaftar kursus, ujian, tur, atau layanan. Hal yang didaftarkan memakai partikel に atau を (試験に申し込む / ツアーを申し込む).',
      'Group 1 compound verb used to sign up or apply for an exam, course, tour, or service. Takes に or を (試験に申し込む / ツアーを申し込む).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '試験[しけん]に申[もう]し込[こ]む', translation: ['mendaftar ujian', 'to register for an exam'] },
        { ja: 'ネットから申[もう]し込[こ]む', translation: ['mendaftar lewat internet', 'to apply online'] },
      ],
      kanjiLinks: [
        { character: '申', meaning: ['menyatakan; mengajukan', 'state; apply'] },
        { character: '込', meaning: ['masuk ke dalam', 'into; include'] },
      ],
    },
    examples: [
      {
        context: ['Pendaftaran ujian', 'Exam registration'],
        ja: '締[し]め切[き]りの前日[ぜんじつ]に、やっと試験[しけん]に申[もう]し込[こ]みました。',
        translation: ['Sehari sebelum tenggat waktu, akhirnya saya mendaftar ujian.', 'The day before the deadline, I finally registered for the exam.'],
      },
      {
        context: ['Kursus memasak', 'Cooking workshop'],
        ja: '料理[りょうり]教室[きょうしつ]はホームページから申[もう]し込[こ]めます。',
        translation: ['Kelas memasak bisa didaftarkan melalui situs web.', 'You can sign up for the cooking class through the website.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk -て yang tepat dari 申[もう]し込[こ]む.', 'Choose the correct te-form of 申[もう]し込[こ]む.'],
        '申[もう]し込[こ]む',
        [
          ['申[もう]し込[こ]んで', '申[もう]し込[こ]んで'],
          ['申[もう]し込[こ]って', '申[もう]し込[こ]って'],
          ['申[もう]し込[こ]いて', '申[もう]し込[こ]いて'],
          ['申[もう]し込[こ]みて', '申[もう]し込[こ]みて'],
        ],
        0,
        [
          ['Benar! Verba Golongan 1 berakhiran む berubah menjadi んで → 申し込んで.', 'Correct! Group 1 む verbs take んで → 申し込んで.'],
          ['って untuk akhiran う/つ/る.', 'って is for う/つ/る endings.'],
          ['いて untuk akhiran く.', 'いて is for く endings.'],
          ['む berubah menjadi んで, bukan みて.', 'む changes to んで, not みて.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Anda mendaftar tur wisata sehari melalui agen perjalanan. Lengkapi kalimatnya.', 'You sign up for a day tour through a travel agency. Complete the sentence.'],
        '旅行[りょこう]会社[がいしゃ]で日帰[ひがえ]りツアーに（　）。',
        [
          ['申[もう]し込[こ]みました', '申[もう]し込[こ]みました'],
          ['決[き]まりました', '決[き]まりました'],
          ['迷[まよ]いました', '迷[まよ]いました'],
          ['欠席[けっせき]しました', '欠席[けっせき]しました'],
        ],
        0,
        [
          ['Tepat! ツアーに申し込む berarti mendaftar ikut tur.', 'Right! ツアーに申し込む means signing up for a tour.'],
          ['決まりました berarti telah ditetapkan.', '決まりました means was decided.'],
          ['迷いました berarti bimbang/tersesat.', '迷いました means hesitated or got lost.'],
          ['欠席しました berarti absen.', '欠席しました means was absent.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V054',
    meaning: ['ikut serta; berpartisipasi', 'to participate; to take part'],
    usage: [
      'Menyatakan keikutsertaan secara aktif dalam acara, lomba, relawan, pesta, atau diskusi. Acara yang diikuti ditandai dengan partikel に (イベントに参加する).',
      'Expresses active participation in an event, contest, volunteer drive, party, or discussion. Marks the activity with に (イベントに参加する).',
    ],
    guide: {
      pos: 'verb-3',
      register: 'neutral',
      collocations: [
        { ja: 'イベントに参加[さんか]する', translation: ['ikut serta dalam acara', 'to take part in an event'] },
        { ja: 'ボランティアに参加[さんか]する', translation: ['ikut kegiatan sukarela', 'to participate in volunteering'] },
      ],
      nuance: [
        {
          compareTerm: '出席[しゅっせき]する',
          compareReading: 'しゅっせきする',
          diff: [
            '参加[さんか]する menekankan ikut terlibat dalam kegiatan/acara, sedangkan 出席[しゅっせき]する fokus pada kehadiran resmi di kelas, rapat, atau upacara.',
            '参加[さんか]する emphasizes taking part in an activity or event, while 出席[しゅっせき]する focuses on formal attendance at a class, meeting, or ceremony.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '参', meaning: ['turut hadir', 'participate'] },
        { character: '加', meaning: ['menambah; bergabung', 'add; join'] },
      ],
    },
    examples: [
      {
        context: ['Kegiatan kampus', 'Campus activity'],
        ja: '今週[こんしゅう]の日曜日[にちようび]、地域[ちいき]の清掃[せいそう]ボランティアに参加[さんか]します。',
        translation: ['Hari Minggu ini saya akan ikut kegiatan relawan kebersihan lingkungan.', 'This Sunday I will join a local neighborhood cleanup volunteer event.'],
      },
      {
        context: ['Undangan pesta', 'Party invitation'],
        ja: '歓迎会[かんげいかい]には二十人[にじゅうにん]ほど参加[さんか]する予定[よてい]です。',
        translation: ['Sekitar dua puluh orang dijadwalkan ikut pesta penyambutan.', 'Around twenty people are scheduled to take part in the welcome party.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 参加[さんか]する.', 'Choose the correct reading for 参加[さんか]する.'],
        '参加[さんか]する',
        [
          ['さんかする', 'さんかする'],
          ['しんかする', 'しんかする'],
          ['さんくする', 'さんくする'],
          ['ざんかする', 'ざんかする'],
        ],
        0,
        [
          ['Benar! 参加する dibaca さんかする.', 'Correct! 参加する is read さんかする.'],
          ['しんかする adalah 進化する (berevolusi).', 'しんかする is 進化する (to evolve).'],
          ['加 dibaca か, bukan く.', '加 is read か, not く.'],
          ['参 tidak bersuara (さん).', '参 is unvoiced (さん).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda mendaftar dan ikut berlari di lomba maraton kota. Pilih kata yang paling pas.', 'You join and run in the city marathon. Choose the best verb.'],
        '来年[らいねん]の市民[しみん]マラソンに、初[はじ]めて（　）つもりです。',
        [
          ['参加[さんか]する', '参加[さんか]する'],
          ['決定[けってい]する', '決定[けってい]する'],
          ['変更[へんこう]する', '変更[へんこう]する'],
          ['調整[ちょうせい]する', '調整[ちょうせい]する'],
        ],
        0,
        [
          ['Tepat! マラソンに参加する berarti berpartisipasi dalam lomba maraton.', 'Right! マラソンに参加する means taking part in a marathon.'],
          ['決定する berarti memutuskan.', '決定する means deciding.'],
          ['変更する berarti mengubah.', '変更する means changing.'],
          ['調整する berarti menyesuaikan.', '調整する means adjusting.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V055',
    meaning: ['hadir (rapat, kelas, upacara)', 'to attend'],
    usage: [
      'Menyatakan kehadiran pada pertemuan resmi seperti kelas, rapat, seminar, atau upacara pernikahan. Lawan katanya adalah 欠席する (tidak hadir). Memakai partikel に.',
      'Denotes formal attendance at a class, meeting, lecture, or wedding ceremony. Its antonym is 欠席する (to be absent). Takes the particle に.',
    ],
    guide: {
      pos: 'verb-3',
      register: 'formal',
      collocations: [
        { ja: '会議[かいぎ]に出席[しゅっせき]する', translation: ['menghadiri rapat', 'to attend a meeting'] },
        { ja: '結婚式[けっこんしき]に出席[しゅっせき]する', translation: ['menghadiri upacara pernikahan', 'to attend a wedding'] },
      ],
      nuance: [
        {
          compareTerm: '参加[さんか]する',
          compareReading: 'さんかする',
          diff: [
            '出席[しゅっせき]する dipakai untuk duduk hadir di acara formal (kelas, rapat, upacara), sedangkan 参加[さんか]する untuk ikut aktif dalam lomba/pesta/kegiatan.',
            '出席[しゅっせき]する is for formal attendance (classes, meetings, ceremonies), while 参加[さんか]する is for joining activities, contests, or parties.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '出', meaning: ['keluar; hadir', 'appear; attend'] },
        { character: '席', meaning: ['tempat duduk', 'seat'] },
      ],
    },
    examples: [
      {
        context: ['Jadwal kerja', 'Work schedule'],
        ja: '午後[ごご]二時[にじ]から部長[ぶちょう]と会議[かいぎ]に出席[しゅっせき]しなければなりません。',
        translation: ['Mulai pukul dua siang saya harus menghadiri rapat bersama kepala divisi.', 'From 2:00 p.m., I have to attend a meeting with the department manager.'],
      },
      {
        context: ['Undangan teman', 'Friend’s invitation'],
        ja: '親友[しんゆう]の結婚式[けっこんしき]に出席[しゅっせき]するため、大阪[おおさか]へ帰[かえ]ります。',
        translation: ['Saya pulang ke Osaka untuk menghadiri pernikahan sahabat saya.', 'I am going back to Osaka to attend my best friend’s wedding.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 出席[しゅっせき]する.', 'Choose the correct reading for 出席[しゅっせき]する.'],
        '出席[しゅっせき]する',
        [
          ['しゅっせきする', 'しゅっせきする'],
          ['でせきする', 'でせきする'],
          ['しゅせきする', 'しゅせきする'],
          ['けっせきする', 'けっせきする'],
        ],
        0,
        [
          ['Benar! 出席する dibaca しゅっせきする.', 'Correct! 出席する is read しゅっせきする.'],
          ['出 memakai bacaan on しゅっ di kata ini.', '出 uses the on reading しゅっ here.'],
          ['Perhatikan bunyi konsonan ganda っ (しゅっせき).', 'Note the small っ in しゅっせき.'],
          ['けっせきする adalah 欠席する (tidak hadir).', 'けっせきする is 欠席する (to be absent).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Semua mahasiswa wajib hadir pada upacara kelulusan. Lengkapi kalimatnya.', 'All students are required to attend the graduation ceremony. Complete the sentence.'],
        '卒業式[そつぎょうしき]には保護者[ほごしゃ]も（　）ことができます。',
        [
          ['出席[しゅっせき]する', '出席[しゅっせき]する'],
          ['欠席[けっせき]する', '欠席[けっせき]する'],
          ['相談[そうだん]する', '相談[そうだん]する'],
          ['調整[ちょうせい]する', '調整[ちょうせい]する'],
        ],
        0,
        [
          ['Tepat! 卒業式に出席する berarti menghadiri upacara kelulusan.', 'Right! 卒業式に出席する means attending the graduation ceremony.'],
          ['欠席する berarti tidak hadir.', '欠席する means being absent.'],
          ['相談する berarti berkonsultasi.', '相談する means consulting.'],
          ['調整する berarti menyesuaikan.', '調整する means adjusting.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V056',
    meaning: ['tidak hadir; absen', 'to be absent'],
    usage: [
      'Lawan kata 出席する, digunakan saat tidak menghadiri kelas, rapat, atau acara resmi. Lebih formal daripada 休む. Memakai partikel を atau に (授業を欠席する).',
      'Antonym of 出席する, used for being absent from a class, meeting, or formal event. More formal than 休む. Usually takes を (授業を欠席する).',
    ],
    guide: {
      pos: 'verb-3',
      register: 'formal',
      collocations: [
        { ja: '授業[じゅぎょう]を欠席[けっせき]する', translation: ['tidak masuk kelas', 'to be absent from class'] },
        { ja: '欠席[けっせき]の連絡[れんらく]', translation: ['pemberitahuan ketidakhadiran', 'absence notice'] },
      ],
      kanjiLinks: [
        { character: '欠', meaning: ['kurang; absen', 'lack; absent'] },
        { character: '席', meaning: ['tempat duduk', 'seat'] },
      ],
    },
    examples: [
      {
        context: ['Izin sakit', 'Calling in sick'],
        ja: '熱[ねつ]があるため、本日[ほんじつ]のゼミを欠席[けっせき]させていただきます。',
        translation: ['Karena demam, saya mohon izin tidak hadir pada seminar hari ini.', 'Because I have a fever, please allow me to be absent from today’s seminar.'],
      },
      {
        context: ['Konfirmasi rapat', 'Meeting RSVP'],
        ja: '出張[しゅっちょう]と重[かさ]なったので、来週[らいしゅう]の会議[かいぎ]は欠席[けっせき]します。',
        translation: ['Karena bentrok dengan dinas luar, saya tidak bisa hadir pada rapat minggu depan.', 'It overlaps with a business trip, so I will miss next week’s meeting.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 欠席[けっせき]する.', 'Choose the right meaning for 欠席[けっせき]する.'],
        '欠席[けっせき]する',
        [
          ['tidak hadir; absen', 'to be absent'],
          ['hadir tepat waktu', 'to attend on time'],
          ['mendaftar lebih awal', 'to apply early'],
          ['mengubah jadwal', 'to change a schedule'],
        ],
        0,
        [
          ['Benar! 欠席する adalah lawan kata dari 出席する (hadir).', 'Correct! 欠席する is the antonym of 出席する (to attend).'],
          ['Hadir adalah 出席する.', 'To attend is 出席する.'],
          ['Mendaftar adalah 申し込む.', 'To apply is 申し込む.'],
          ['Mengubah adalah 変更する.', 'To change is 変更する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Jika tidak bisa mengikuti pelatihan besok, harap hubungi panitia sebelumnya. Lengkapi kalimatnya.', 'If you will be absent from tomorrow’s training, notify the organizer in advance. Complete the sentence.'],
        'やむを得[え]ず研修[けんしゅう]を（　）場合[ばあい]は、前日[ぜんじつ]までにご連絡[れんらく]ください。',
        [
          ['欠席[けっせき]する', '欠席[けっせき]する'],
          ['出席[しゅっせき]する', '出席[しゅっせき]する'],
          ['参加[さんか]する', '参加[さんか]する'],
          ['契約[けいやく]する', '契約[けいやく]する'],
        ],
        0,
        [
          ['Tepat! 研修を欠席する場合 berarti jika tidak hadir pada pelatihan.', 'Right! 研修を欠席する場合 means if you are absent from the training.'],
          ['出席する berarti hadir.', '出席する means to attend.'],
          ['参加する berarti berpartisipasi.', '参加する means to participate.'],
          ['契約する berarti membuat kontrak.', '契約する means to sign a contract.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V057',
    meaning: ['tabel jadwal; jadwal tertulis', 'schedule; timetable'],
    usage: [
      'Merujuk pada jadwal yang disajikan dalam bentuk tabel, bagan, atau lembar cetak (seperti jadwal proyek, papan jadwal kantor, atau jadwal acara sekolah).',
      'Refers specifically to a written schedule laid out in a chart, table, or printed sheet (such as a project timeline, office board, or school calendar).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '予定表[よていひょう]を確認[かくにん]する', translation: ['memeriksa tabel jadwal', 'to check the schedule chart'] },
        { ja: '今月[こんげつ]の予定表[よていひょう]', translation: ['tabel jadwal bulan ini', 'this month’s schedule'] },
      ],
      kanjiLinks: [
        { character: '予', meaning: ['sebelumnya', 'beforehand'] },
        { character: '定', meaning: ['tetap', 'fixed'] },
        { character: '表', meaning: ['tabel; daftar', 'table; chart'] },
      ],
    },
    examples: [
      {
        context: ['Di ruang guru', 'In the teachers’ room'],
        ja: '今月[こんげつ]の行事[ぎょうじ]予定表[よていひょう]を掲示板[けいじばん]に貼[は]りました。',
        translation: ['Saya sudah menempel tabel jadwal acara bulan ini di papan pengumuman.', 'I posted this month’s event schedule on the bulletin board.'],
      },
      {
        context: ['Di kantor', 'At the office'],
        ja: '来週[らいしゅう]の予定表[よていひょう]を見[み]ると、水曜日[すいようび]が一番[いちばん]忙[いそが]しそうです。',
        translation: ['Kalau melihat tabel jadwal minggu depan, hari Rabu tampak paling sibuk.', 'Looking at next week’s schedule, Wednesday looks the busiest.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 予定表[よていひょう].', 'Choose the correct reading for 予定表[よていひょう].'],
        '予定表[よていひょう]',
        [
          ['よていひょう', 'よていひょう'],
          ['よじょうひょう', 'よじょうひょう'],
          ['よていおもて', 'よていおもて'],
          ['よていびょう', 'よていびょう'],
        ],
        0,
        [
          ['Benar! 予定表 dibaca よていひょう.', 'Correct! 予定表 is read よていひょう.'],
          ['予定 dibaca よてい.', '予定 is read よてい.'],
          ['表 sebagai “tabel” dibaca ひょう, bukan おもて.', '表 meaning “table/chart” is read ひょう, not おもて.'],
          ['Tidak ada rendaku pada ひょう di sini.', 'There is no rendaku on ひょう here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda membagikan lembar tabel jadwal kegiatan kepada seluruh anggota tim. Lengkapi kalimatnya.', 'You hand out the printed activity schedule to every team member. Complete the sentence.'],
        '合宿[がっしゅく]の（　）を全員[ぜんいん]に配[くば]りました。',
        [
          ['予定表[よていひょう]', '予定表[よていひょう]'],
          ['見通[みとお]し', '見通[みとお]し'],
          ['希望[きぼう]', '希望[きぼう]'],
          ['目的[もくてき]', '目的[もくてき]'],
        ],
        0,
        [
          ['Tepat! 予定表 adalah tabel jadwal tertulis yang bisa dibagikan.', 'Right! 予定表 is a printed schedule sheet that can be handed out.'],
          ['見通し berarti prospek.', '見通し means outlook.'],
          ['希望 berarti harapan.', '希望 means hope or preference.'],
          ['目的 berarti tujuan.', '目的 means purpose.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V058',
    meaning: ['jadwal tanggal; agenda perjalanan', 'schedule; itinerary; dates'],
    usage: [
      'Menyatakan susunan tanggal atau hari pelaksanaan untuk perjalanan, ujian, konferensi, atau rapat (日程を調整する = menyelaraskan tanggal).',
      'Refers to the calendar dates or multi-day itinerary for a trip, exam, conference, or meeting (e.g., 日程を調整する = to coordinate dates).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '日程[にってい]を調整[ちょうせい]する', translation: ['menyelaraskan tanggal', 'to coordinate dates'] },
        { ja: 'ハードな日程[にってい]', translation: ['jadwal yang padat', 'a tight itinerary'] },
      ],
      kanjiLinks: [
        { character: '日', meaning: ['hari', 'day'] },
        { character: '程', meaning: ['tahap; rentang', 'course; extent'] },
      ],
    },
    examples: [
      {
        context: ['Koordinasi rapat', 'Coordinating a meeting'],
        ja: '参加者[さんかしゃ]の都合[つごう]を聞[き]いて、会議[かいぎ]の日程[にってい]を決[き]めます。',
        translation: ['Saya akan menanyakan ketersediaan peserta lalu menentukan tanggal rapatnya.', 'I will check participants’ availability and set the meeting dates.'],
      },
      {
        context: ['Rencana dinas', 'Business trip itinerary'],
        ja: '三日間[みっかかん]の出張[しゅっちょう]ですが、かなり詰[つ]まった日程[にってい]です。',
        translation: ['Ini dinas luar tiga hari, tetapi agendanya cukup padat.', 'It is a three-day business trip, and the itinerary is quite packed.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 日程[にってい].', 'Choose the correct reading for 日程[にってい].'],
        '日程[にってい]',
        [
          ['にってい', 'にってい'],
          ['にちてい', 'にちてい'],
          ['ひほど', 'ひほど'],
          ['にっていよう', 'にっていよう'],
        ],
        0,
        [
          ['Benar! 日程 dibaca にってい dengan bunyi konsonan ganda っ.', 'Correct! 日程 is read にってい with a double consonant っ.'],
          ['にち + てい mengalami pemendekan menjadi にってい.', 'にち + てい contracts to にってい.'],
          ['Kata ini memakai bacaan on にっ・てい.', 'This compound uses on readings にっ・てい.'],
          ['Tidak ada akhiran よう.', 'There is no よう ending.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Ujian nasional akan diadakan dalam dua hari berturut-turut. Lengkapi kalimat tentang agenda tanggalnya.', 'The national exam spans two consecutive days. Complete the sentence about the dates.'],
        '試験[しけん]の（　）はホームページで発表[はっぴょう]されます。',
        [
          ['日程[にってい]', '日程[にってい]'],
          ['用意[ようい]', '用意[ようい]'],
          ['契約[けいやく]', '契約[けいやく]'],
          ['目標[もくひょう]', '目標[もくひょう]'],
        ],
        0,
        [
          ['Tepat! 試験の日程 berarti jadwal tanggal ujian.', 'Right! 試験の日程 means the exam dates/schedule.'],
          ['用意 berarti persiapan barang.', '用意 means preparing items.'],
          ['契約 berarti kontrak.', '契約 means contract.'],
          ['目標 berarti target.', '目標 means goal.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V059',
    meaning: ['penyesuaian; koordinasi', 'adjustment; coordination'],
    usage: [
      'Dipakai untuk menyelaraskan jadwal antarorang (日程を調整する), menyetel alat/suhu/volume (温度を調整する), atau menyeimbangkan kondisi agar pas.',
      'Used for coordinating schedules across people (日程を調整する), fine-tuning equipment/temperature/volume (温度を調整する), or balancing conditions.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '時間[じかん]を調整[ちょうせい]する', translation: ['menyesuaikan waktu', 'to coordinate times'] },
        { ja: '音量[おんりょう]を調整[ちょうせい]する', translation: ['mengatur volume suara', 'to adjust the volume'] },
      ],
      kanjiLinks: [
        { character: '調', meaning: ['menyelaraskan; nada', 'tune; arrange'] },
        { character: '整', meaning: ['merapikan; menata', 'put in order'] },
      ],
    },
    examples: [
      {
        context: ['Mengatur jadwal tim', 'Scheduling with a team'],
        ja: 'メンバー全員[ぜんいん]が出[で]られるように、会議[かいぎ]の時間[じかん]を調整[ちょうせい]しました。',
        translation: ['Saya menyesuaikan jam rapat supaya semua anggota tim bisa hadir.', 'I adjusted the meeting time so that every team member could attend.'],
      },
      {
        context: ['Mengatur ruangan', 'Adjusting the room'],
        ja: 'エアコンの温度[おんど]をちょうどいい暑[あつ]さに調整[ちょうせい]してください。',
        translation: ['Tolong atur suhu AC supaya pas dan nyaman.', 'Please adjust the air conditioner temperature to a comfortable level.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 調整[ちょうせい].', 'Choose the right meaning for 調整[ちょうせい].'],
        '調整[ちょうせい]',
        [
          ['penyesuaian; koordinasi', 'adjustment; coordination'],
          ['pembatalan mendadak', 'sudden cancellation'],
          ['persiapan awal', 'initial preparation'],
          ['keputusan sepihak', 'unilateral decision'],
        ],
        0,
        [
          ['Benar! 調整[ちょうせい] berarti menyelaraskan jadwal atau menyetel pengaturan.', 'Correct! 調整[ちょうせい] means coordinating schedules or fine-tuning settings.'],
          ['Pembatalan adalah 中止 atau キャンセル.', 'Cancellation is 中止 or キャンセル.'],
          ['Persiapan adalah 準備.', 'Preparation is 準備.'],
          ['Keputusan adalah 決定.', 'Decision is 決定.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Anda menyelaraskan jadwal pertemuan antara dua divisi. Lengkapi kalimatnya.', 'You coordinate a meeting schedule between two departments. Complete the sentence.'],
        '相手[あいて]の会社[かいしゃ]と打[う]ち合[あ]わせの日[ひ]を（　）しています。',
        [
          ['調整[ちょうせい]', '調整[ちょうせい]'],
          ['契約[けいやく]', '契約[けいやく]'],
          ['欠席[けっせき]', '欠席[けっせき]'],
          ['希望[きぼう]', '希望[きぼう]'],
        ],
        0,
        [
          ['Tepat! 日を調整する berarti menyelaraskan/mengoordinasikan tanggal.', 'Right! 日を調整する means coordinating a date.'],
          ['契約 berarti kontrak.', '契約 means contract.'],
          ['欠席 berarti tidak hadir.', '欠席 means absence.'],
          ['希望 berarti harapan.', '希望 means hope or preference.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V060',
    meaning: ['suatu hari nanti; suatu saat', 'someday; sometime'],
    usage: [
      'Menunjukkan waktu yang belum ditentukan di masa depan (impian/harapan: いつか日本に住みたい) atau di masa lampau yang samar (いつか話した人).',
      'Refers to an unspecified point in the future (a dream or wish: いつか日本に住みたい) or a vague point in the past (いつか話した人).',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'いつか行[い]ってみたい', translation: ['ingin mencoba pergi suatu hari nanti', 'want to visit someday'] },
        { ja: 'いつかきっと', translation: ['suatu saat pasti', 'someday surely'] },
      ],
      nuance: [
        {
          compareTerm: 'そのうち',
          compareReading: 'そのうち',
          diff: [
            'いつか bisa merujuk ke masa depan yang masih jauh (impian), sedangkan そのうち berarti “tidak lama lagi / lambat laun dalam waktu dekat”.',
            'いつか can point to a distant, indefinite future (a dream), whereas そのうち means “before long / fairly soon.”',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Impian pribadi', 'Personal dream'],
        ja: 'いつか自分[じぶん]の小[ちい]さなカフェを開[ひら]きたいと思[おも]っています。',
        translation: ['Suatu hari nanti saya ingin membuka kafe kecil milik sendiri.', 'Someday I want to open a small café of my own.'],
      },
      {
        context: ['Berpamitan', 'Saying goodbye'],
        ja: 'またいつかゆっくり食事[しょくじ]でもしましょうね。',
        translation: ['Lain kali kapan-kapan mari kita makan bersama santai lagi, ya.', 'Let us have a relaxed meal together again sometime.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk いつか.', 'Choose the right meaning for いつか.'],
        'いつか',
        [
          ['suatu hari nanti', 'someday; sometime'],
          ['lebih dulu', 'first; ahead'],
          ['sebisa mungkin', 'as much as possible'],
          ['dengan rapi', 'neatly; properly'],
        ],
        0,
        [
          ['Benar! いつか berarti suatu hari / suatu saat yang belum pasti.', 'Correct! いつか means someday or sometime.'],
          ['Lebih dulu adalah 先に.', 'First / ahead is 先に.'],
          ['Sebisa mungkin adalah なるべく / できるだけ.', 'As much as possible is なるべく / できるだけ.'],
          ['Dengan rapi adalah きちんと.', 'Properly / neatly is きちんと.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Anda bercerita tentang impian menonton salju di Hokkaido di masa depan. Lengkapi kalimatnya.', 'You share a dream of seeing snow in Hokkaido someday. Complete the sentence.'],
        '（　）冬[ふゆ]の北海道[ほっかいどう]で本物[ほんもの]の雪[ゆき]を見[み]てみたいです。',
        [
          ['いつか', 'いつか'],
          ['後[のち]ほど', '後[のち]ほど'],
          ['先[さき]に', '先[さき]に'],
          ['きちんと', 'きちんと'],
        ],
        0,
        [
          ['Tepat! いつか cocok untuk impian masa depan yang belum dijadwalkan.', 'Right! いつか fits an unscheduled future wish.'],
          ['後ほど berarti nanti (sopan, pada hari yang sama).', '後ほど means later today (polite).'],
          ['先に berarti lebih dulu.', '先に means first / ahead.'],
          ['きちんと berarti dengan rapi.', 'きちんと means properly / neatly.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V061',
    meaning: ['tidak lama lagi; lama-kelamaan', 'before long; eventually; soon'],
    usage: [
      'Menyatakan sesuatu akan terjadi dalam waktu yang tidak terlalu jauh atau secara alami seiring berjalannya waktu (そのうち慣れる = lama-lama akan terbiasa).',
      'Indicates that something will happen before too long or naturally over time (e.g., そのうち慣れる = you will get used to it before long).',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'そのうち慣[な]れる', translation: ['lama-kelamaan akan terbiasa', 'to get used to it before long'] },
        { ja: 'そのうち雨[あめ]がやむ', translation: ['tidak lama lagi hujannya reda', 'the rain will stop soon enough'] },
      ],
      nuance: [
        {
          compareTerm: 'いつか',
          compareReading: 'いつか',
          diff: [
            'そのうち mengisyaratkan waktu dekat atau perkembangan alami tanpa perlu dipaksa, sedangkan いつか waktunya lebih luas dan belum tentu dekat.',
            'そのうち implies “before long / naturally in due course,” while いつか is broader and can refer to the distant future.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Menyemangati teman baru', 'Encouraging a newcomer'],
        ja: '最初[さいしょ]は難[むずか]しくても、毎日[まいにち]続[つづ]ければそのうち慣[な]れますよ。',
        translation: ['Walau awalnya sulit, jika dilanjutkan tiap hari lama-kelamaan pasti terbiasa kok.', 'Even if it feels hard at first, if you keep at it daily you will get used to it before long.'],
      },
      {
        context: ['Menunggu cuaca', 'Waiting out the weather'],
        ja: '雲[くも]が薄[うす]くなってきたから、そのうち晴[は]れるでしょう。',
        translation: ['Awannya mulai menipis, jadi tidak lama lagi mungkin akan cerah.', 'The clouds are thinning out, so it will probably clear up soon enough.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk そのうち.', 'Choose the right meaning for そのうち.'],
        'そのうち',
        [
          ['tidak lama lagi; lama-kelamaan', 'before long; eventually'],
          ['tepat sesuai jadwal', 'right on schedule'],
          ['tanpa gagal; pasti', 'without fail'],
          ['secara langsung', 'directly'],
        ],
        0,
        [
          ['Benar! そのうち berarti tidak lama lagi atau lambat laun.', 'Correct! そのうち means before long or eventually.'],
          ['Sesuai jadwal adalah 予定通り.', 'As scheduled is 予定通り.'],
          ['Tanpa gagal adalah 必ず.', 'Without fail is 必ず.'],
          ['Secara langsung adalah 直接.', 'Directly is 直接.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Teman khawatir belum hafal nama rekan kerja baru. Anda menenangkannya bahwa lama-lama akan hafal. Lengkapi kalimatnya.', 'A friend worries about memorizing coworkers’ names. You reassure them they will remember soon enough.'],
        '心配[しんぱい]しなくても、みんなの名前[なまえ]は（　）覚[おぼ]えられますよ。',
        [
          ['そのうち', 'そのうち'],
          ['ぜひ', 'ぜひ'],
          ['先[さき]に', '先[さき]に'],
          ['予定通[よていどお]り', '予定通[よていどお]り'],
        ],
        0,
        [
          ['Tepat! そのうち memberi nuansa “lama-lama / tidak lama lagi pasti bisa”.', 'Right! そのうち conveys “before long / in due course.”'],
          ['ぜひ dipakai untuk ajakan atau keinginan kuat.', 'ぜひ is used for invitations or strong wishes.'],
          ['先に berarti lebih dulu.', '先に means first / ahead.'],
          ['予定通り berarti sesuai jadwal.', '予定通り means as scheduled.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V062',
    meaning: ['lebih dulu; di depan', 'first; ahead'],
    usage: [
      'Menyatakan urutan melakukan sesuatu mendahului orang lain atau hal lain. Sangat sering dipakai dalam ungkapan kantor お先に失礼します (permisi pulang duluan).',
      'Expresses doing something ahead of someone or before something else. Appears daily in the office farewell お先に失礼します (excuse me for leaving first).',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'お先[さき]に失礼[しつれい]します', translation: ['permisi pulang lebih dulu', 'excuse me for leaving ahead of you'] },
        { ja: '先[さき]に食[た]べる', translation: ['makan lebih dulu', 'to eat first'] },
      ],
      kanjiLinks: [{ character: '先', meaning: ['depan; duluan', 'ahead; previous'] }],
    },
    examples: [
      {
        context: ['Pulang kantor', 'Leaving the office'],
        ja: '今日[きょう]の仕事[しごと]が終[お]わりましたので、お先[さき]に失礼[しつれい]します。',
        translation: ['Karena pekerjaan hari ini sudah selesai, saya permisi pulang lebih dulu.', 'I have finished today’s work, so excuse me for leaving ahead of you.'],
      },
      {
        context: ['Berjanji bertemu', 'Meeting up'],
        ja: '少[すこ]し遅[おく]れそうなので、先[さき]にお店[みせ]に入[はい]っていてください。',
        translation: ['Sepertinya saya agak terlambat, jadi silakan masuk ke tokonya lebih dulu.', 'I might be a little late, so please go into the shop ahead of me.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 先[さき]に.', 'Choose the correct reading for 先[さき]に.'],
        '先[さき]に',
        [
          ['さきに', 'さきに'],
          ['せんに', 'せんに'],
          ['まえに', 'まえに'],
          ['はやに', 'はやに'],
        ],
        0,
        [
          ['Benar! 先に dibaca さきに.', 'Correct! 先に is read さきに.'],
          ['せん adalah bacaan on pada 先生 atau 先週.', 'せん is the on reading in 先生 or 先週.'],
          ['まえに ditulis 前に.', 'まえに is written 前に.'],
          ['先 tidak dibaca はや.', '先 is not read はや.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda meminta teman mengerjakan soal yang mudah lebih dulu. Lengkapi kalimatnya.', 'You advise a friend to solve the easy questions first. Complete the sentence.'],
        '時間[じかん]が限[かぎ]られているので、簡単[かんたん]な問題[もんだい]から（　）解[と]きましょう。',
        [
          ['先[さき]に', '先[さき]に'],
          ['後[のち]ほど', '後[のち]ほど'],
          ['いつか', 'いつか'],
          ['そのうち', 'そのうち'],
        ],
        0,
        [
          ['Tepat! 先に解く berarti mengerjakan lebih dulu.', 'Right! 先に解く means solving them first.'],
          ['後ほど berarti nanti (sopan).', '後ほど means later (polite).'],
          ['いつか berarti suatu hari nanti.', 'いつか means someday.'],
          ['そのうち berarti tidak lama lagi.', 'そのうち means before long.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V063',
    meaning: ['nanti (sopan/formal)', 'later; shortly (polite)'],
    usage: [
      'Bentuk sopan dan formal dari 後で (nanti). Sangat sering dipakai di lingkungan kerja, email bisnis, atau layanan pelanggan (後ほどご連絡いたします = kami akan menghubungi Anda nanti).',
      'Polite, formal equivalent of 後で (later). Standard in workplaces, business emails, and customer service (e.g., 後ほどご連絡いたします = I will contact you shortly).',
    ],
    guide: {
      pos: 'adverb',
      register: 'polite',
      collocations: [
        { ja: '後[のち]ほどご連絡[れんらく]します', translation: ['nanti akan saya hubungi', 'I will contact you later'] },
        { ja: '後[のち]ほど改[あらた]めて', translation: ['nanti sekali lagi (sopan)', 'again a little later'] },
      ],
      nuance: [
        {
          compareTerm: '後[あと]で',
          compareReading: 'あとで',
          diff: [
            '後[あと]で dipakai dalam obrolan biasa bersama teman/keluarga, sedangkan 後[のち]ほど dipakai kepada atasan, klien, atau pelanggan.',
            '後[あと]で is for everyday conversation with friends/family, while 後[のち]ほど is for superiors, clients, or customers.',
          ],
        },
      ],
      kanjiLinks: [{ character: '後', meaning: ['nanti; belakang', 'later; behind'] }],
    },
    examples: [
      {
        context: ['Email bisnis', 'Business email'],
        ja: '詳[くわ]しい資料[しりょう]は、後[のち]ほどメールでお送[おく]りいたします。',
        translation: ['Dokumen rincinya akan saya kirimkan nanti melalui email.', 'I will send you the detailed documents by email shortly.'],
      },
      {
        context: ['Di telepon kantor', 'On a work phone call'],
        ja: '担当者[たんとうしゃ]が戻[もど]り次第[しだい]、後[のち]ほど折[お]り返[かえ]しお電話[でんわ]します。',
        translation: ['Begitu penanggung jawab kembali, nanti kami akan menelepon Anda kembali.', 'As soon as the person in charge returns, we will call you back later.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 後[のち]ほど.', 'Choose the correct reading for 後[のち]ほど.'],
        '後[のち]ほど',
        [
          ['のちほど', 'のちほど'],
          ['あとほど', 'あとほど'],
          ['ごほど', 'ごほど'],
          ['うしろほど', 'うしろほど'],
        ],
        0,
        [
          ['Benar! 後ほど dibaca のちほど.', 'Correct! 後ほど is read のちほど.'],
          ['後 di kata ini dibaca のち, bukan あと.', '後 is read のち here, not あと.'],
          ['ご adalah bacaan on pada 午後.', 'ご is the on reading in 午後.'],
          ['うしろ berarti di belakang (posisi fisik).', 'うしろ refers to physical space behind.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Resepsionis memberi tahu tamu bahwa kunci kamar akan diantar nanti. Pilih ungkapan sopan yang tepat.', 'A receptionist tells a guest the room key will be brought shortly. Pick the polite expression.'],
        'お部屋[へや]の準備[じゅんび]ができ次第[しだい]、（　）ご案内[あんない]いたします。',
        [
          ['後[のち]ほど', '後[のち]ほど'],
          ['ちゃんと', 'ちゃんと'],
          ['いつか', 'いつか'],
          ['そのうち', 'そのうち'],
        ],
        0,
        [
          ['Tepat! 後ほど sangat sopan dan profesional untuk tamu/klien.', 'Right! 後ほど is appropriately polite for guests and clients.'],
          ['ちゃんと terlalu kasual untuk pelayanan tamu.', 'ちゃんと is too casual for customer service.'],
          ['いつか berarti suatu hari yang tak pasti.', 'いつか means someday indefinitely.'],
          ['そのうち kurang formal untuk resepsionis.', 'そのうち sounds too casual for a receptionist.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V064',
    meaning: ['sebisa mungkin; sedapat mungkin', 'as much as possible'],
    usage: [
      'Menyatakan harapan atau upaya agar sesuatu dilakukan mendekati kondisi ideal tanpa memaksa secara ekstrem (なるべく早く = secepat mungkin / kalau bisa cepat).',
      'Expresses aiming for an ideal condition as closely as reasonably possible (e.g., なるべく早く = as early as possible). Slightly softer than できるだけ.',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'なるべく早[はや]く', translation: ['secepat mungkin', 'as soon as possible'] },
        { ja: 'なるべく休[やす]まない', translation: ['sebisa mungkin tidak absen', 'to avoid being absent if possible'] },
      ],
      nuance: [
        {
          compareTerm: 'できるだけ',
          compareReading: 'できるだけ',
          diff: [
            'なるべく bernuansa lebih ringan (“kalau bisa / sedapatnya”), sedangkan できるだけ menekankan usaha maksimal sesuai batas kemampuan.',
            'なるべく has a lighter “if possible” tone, whereas できるだけ emphasizes pushing to the limit of one’s ability.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Saran dokter', 'Doctor’s advice'],
        ja: '今週[こんしゅう]はなるべく無理[むり]をしないで、早[はや]めに寝[ね]てください。',
        translation: ['Minggu ini sebisa mungkin jangan memaksakan diri dan tidurlah lebih awal.', 'This week, try not to overdo it as much as possible and go to bed early.'],
      },
      {
        context: ['Pesan ke teman', 'Message to a friend'],
        ja: '返事[へんじ]はなるべく金曜日[きんようび]までにお願[ねが]いします。',
        translation: ['Mohon balasannya sedapat mungkin sebelum hari Jumat.', 'Please reply by Friday if possible.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk なるべく.', 'Choose the right meaning for なるべく.'],
        'なるべく',
        [
          ['sebisa mungkin; sedapatnya', 'as much as possible'],
          ['suatu hari nanti', 'someday'],
          ['sesuai jadwal', 'as scheduled'],
          ['dengan rapi', 'neatly'],
        ],
        0,
        [
          ['Benar! なるべく berarti sebisa mungkin / sedapatnya.', 'Correct! なるべく means as much as possible.'],
          ['Suatu hari nanti adalah いつか.', 'Someday is いつか.'],
          ['Sesuai jadwal adalah 予定通り.', 'As scheduled is 予定通り.'],
          ['Dengan rapi adalah きちんと.', 'Neatly is きちんと.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Anda berusaha mengurangi plastik sekali pakai sebisa mungkin. Lengkapi kalimatnya.', 'You try to reduce single-use plastic as much as possible. Complete the sentence.'],
        '買[か]い物[もの]のときは、（　）マイバッグを使[つか]うようにしています。',
        [
          ['なるべく', 'なるべく'],
          ['後[のち]ほど', '後[のち]ほど'],
          ['ぜひ', 'ぜひ'],
          ['先[さき]に', '先[さき]に'],
        ],
        0,
        [
          ['Tepat! なるべく～ようにしている berarti berusaha sedapat mungkin melakukan sesuatu.', 'Right! なるべく～ようにしている means trying to do something as much as possible.'],
          ['後ほど berarti nanti (sopan).', '後ほど means later (polite).'],
          ['ぜひ dipakai untuk ajakan atau keinginan kuat, bukan kebiasaan sehari-hari.', 'ぜひ is for invitations or strong wishes, not everyday habits.'],
          ['先に berarti lebih dulu.', '先に means first / ahead.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V065',
    meaning: ['sebisa mungkin; semaksimal mungkin', 'as much as possible; to the utmost'],
    usage: [
      'Menekankan usaha maksimal hingga batas kemampuan (“sebanyak/sejauh yang bisa dilakukan”). Bisa juga dipakai dengan kata benda atau bilangan: できるだけ多くの人.',
      'Stresses doing all one is capable of (“as much as one can”). Also modifies quantities easily, as in できるだけ多くの人 (as many people as possible).',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'できるだけ多[おお]くの人[ひと]', translation: ['sebanyak mungkin orang', 'as many people as possible'] },
        { ja: 'できるだけ努力[どりょく]する', translation: ['berusaha semaksimal mungkin', 'to try as hard as possible'] },
      ],
      nuance: [
        {
          compareTerm: 'なるべく',
          compareReading: 'なるべく',
          diff: [
            'できるだけ menonjolkan upaya maksimal sesuai kemampuan, sedangkan なるべく lebih lembut seperti “kalau bisa”.',
            'できるだけ highlights maximum effort within one’s capacity, while なるべく feels softer (“if possible”).',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Belajar bahasa', 'Language study'],
        ja: '日本[にほん]にいる間[あいだ]は、できるだけ日本語[にほんご]だけで話[はな]したいです。',
        translation: ['Selama di Jepang, saya ingin berbicara sebisa mungkin hanya dalam bahasa Jepang.', 'While I am in Japan, I want to speak in Japanese alone as much as possible.'],
      },
      {
        context: ['Bekerja sama', 'Working together'],
        ja: '締[し]め切[き]りに間[ま]に合[あ]うように、できるだけ急[いそ]いで仕上[しあ]げます。',
        translation: ['Agar sempat sebelum tenggat, saya akan menyelesaikannya secepat mungkin.', 'I will finish it as quickly as I possibly can to make the deadline.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih ungkapan Jepang yang berarti “sebanyak mungkin orang”.', 'Choose the Japanese phrase meaning “as many people as possible.”'],
        'sebanyak mungkin orang',
        [
          ['できるだけ多[おお]くの人[ひと]', 'できるだけ多[おお]くの人[ひと]'],
          ['いつか多[おお]くの人[ひと]', 'いつか多[おお]くの人[ひと]'],
          ['先[さき]に多[おお]くの人[ひと]', '先[さき]に多[おお]くの人[ひと]'],
          ['ちゃんと多[おお]くの人[ひと]', 'ちゃんと多[おお]くの人[ひと]'],
        ],
        0,
        [
          ['Benar! できるだけ多くの人 berarti sebanyak mungkin orang.', 'Correct! できるだけ多くの人 means as many people as possible.'],
          ['いつか berarti suatu hari nanti.', 'いつか means someday.'],
          ['先に berarti lebih dulu.', '先に means ahead / first.'],
          ['ちゃんと berarti dengan benar/rapi.', 'ちゃんと means properly.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Anda berusaha menekan biaya perjalanan seminimal mungkin. Lengkapi kalimatnya.', 'You try to keep travel costs as low as possible. Complete the sentence.'],
        '予算[よさん]が少[すく]ないので、（　）安[やす]いホテルを探[さが]しています。',
        [
          ['できるだけ', 'できるだけ'],
          ['後[のち]ほど', '後[のち]ほど'],
          ['そのうち', 'そのうち'],
          ['予定通[よていどお]り', '予定通[よていどお]り'],
        ],
        0,
        [
          ['Tepat! できるだけ安いホテル berarti hotel yang semurah mungkin.', 'Right! できるだけ安いホテル means the cheapest hotel possible.'],
          ['後ほど berarti nanti (sopan).', '後ほど means later (polite).'],
          ['そのうち berarti tidak lama lagi.', 'そのうち means before long.'],
          ['予定通り berarti sesuai jadwal.', '予定通り means as scheduled.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V066',
    meaning: ['sungguh-sungguh; pastikan; sangat ingin', 'by all means; definitely'],
    usage: [
      'Menegaskan keinginan kuat, ajakan hangat, atau permohonan yang tulus. Selalu berpasangan dengan bentuk keinginan (～たい), ajakan (～てください), atau harapan—bukan kalimat fakta biasa.',
      'Intensifies a strong wish, warm invitation, or sincere request. Always pairs with desire (～たい), requests/invitations (～てください), or hopes—never plain factual statements.',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'ぜひ来[き]てください', translation: ['pastikan datang ya!', 'please do come by all means!'] },
        { ja: 'ぜひ参加[さんか]したい', translation: ['sangat ingin ikut serta', 'definitely want to join'] },
      ],
      trap: {
        wrong: ['明日[あした]ぜひ雨[あめ]が降[ふ]ります', '明日[あした]ぜひ雨[あめ]が降[ふ]ります'],
        right: ['明日[あした]必[かなら]ず雨[あめ]が降[ふ]ります', '明日[あした]必[かなら]ず雨[あめ]が降[ふ]ります'],
        note: [
          'ぜひ hanya untuk keinginan, permintaan, atau ajakan (～たい / ～てください). Untuk kepastian fakta, gunakan 必[かなら]ず.',
          'ぜひ only works with wishes, requests, or invitations (～たい / ～てください). For factual certainty, use 必[かなら]ず.',
        ],
      },
    },
    examples: [
      {
        context: ['Mengundang teman', 'Inviting a friend'],
        ja: '今度[こんど]の日曜日[にちようび]、うちのホームパーティーにぜひ来[き]てください。',
        translation: ['Hari Minggu ini, pastikan datang ke pesta rumah kami ya!', 'Please definitely come to our house party this Sunday!'],
      },
      {
        context: ['Antusias mendaftar', 'Eager to apply'],
        ja: '面白[おもしろ]そうな講座[こうざ]なので、ぜひ申[もう]し込[こ]みたいです。',
        translation: ['Karena kursusnya tampak menarik, saya sangat ingin mendaftar.', 'That course looks fascinating, so I would definitely love to sign up.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kalimat yang memakai ぜひ secara tepat.', 'Choose the sentence that uses ぜひ correctly.'],
        'ぜひ',
        [
          ['日本[にほん]へ来[き]たら、ぜひ連絡[れんらく]してください。', '日本[にほん]へ来[き]たら、ぜひ連絡[れんらく]してください。'],
          ['昨日[きのう]、ぜひ図書館[としょかん]へ行[い]きました。', '昨日[きのう]、ぜひ図書館[としょかん]へ行[い]きました。'],
          ['あの映画[えいが]はぜひ長[なが]かったです。', 'あの映画[えいが]はぜひ長[なが]かったです。'],
          ['駅[えき]までぜひ十分[じゅっぷん]かかります。', '駅[えき]までぜひ十分[じゅっぷん]かかります。'],
        ],
        0,
        [
          ['Benar! ぜひ sangat pas dipasangkan dengan ajakan hangat ～てください.', 'Correct! ぜひ pairs naturally with a warm invitation ～てください.'],
          ['ぜひ tidak dipakai untuk fakta lampau biasa.', 'ぜひ cannot be used for plain past facts.'],
          ['ぜひ tidak menerangkan sifat objektif seperti 長い.', 'ぜひ does not modify objective adjectives like 長い.'],
          ['ぜひ tidak menyatakan durasi faktual.', 'ぜひ is not used for factual durations.'],
        ],
        { skill: 'nuance' },
      ),
      bilingualQ(
        ['Anda sangat ingin mencoba ramen terkenal saat berkunjung ke Fukuoka. Lengkapi kalimatnya.', 'You really want to try famous ramen when visiting Fukuoka. Complete the sentence.'],
        '福岡[ふくおか]へ行[い]ったら、（　）本場[ほんば]のラーメンを食[た]べてみたいです。',
        [
          ['ぜひ', 'ぜひ'],
          ['後[のち]ほど', '後[のち]ほど'],
          ['きちんと', 'きちんと'],
          ['そのうち', 'そのうち'],
        ],
        0,
        [
          ['Tepat! ぜひ～てみたいです mengungkapkan keinginan yang antusias.', 'Right! ぜひ～てみたいです expresses an enthusiastic wish.'],
          ['後ほど berarti nanti (sopan).', '後ほど means later (polite).'],
          ['きちんと berarti dengan rapi.', 'きちんと means neatly.'],
          ['そのうち berarti tidak lama lagi.', 'そのうち means before long.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V067',
    meaning: ['dengan rapi; dengan benar dan teratur', 'properly; neatly; thoroughly'],
    usage: [
      'Menyatakan tindakan yang dilakukan secara tertib, rapi, tepat waktu, atau sesuai aturan tanpa asal-asalan. Lebih netral/rapi dibanding ちゃんと sehingga aman dipakai di kantor.',
      'Describes doing something thoroughly, neatly, punctually, or according to standards. More neutral/polished than ちゃんと, making it natural at work.',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'きちんと片付[かたづ]ける', translation: ['merapikan dengan tertib', 'to tidy up neatly'] },
        { ja: 'きちんと説明[せつめい]する', translation: ['menjelaskan dengan runtut dan jelas', 'to explain properly'] },
      ],
      nuance: [
        {
          compareTerm: 'ちゃんと',
          compareReading: 'ちゃんと',
          diff: [
            'きちんと lebih rapi/netral (cocok di lingkungan kerja maupun tulisan), sedangkan ちゃんと lebih santai untuk percakapan akrab sehari-hari.',
            'きちんと is neater and more neutral (suitable for work and writing), while ちゃんと is casual and conversational.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Di tempat kerja', 'At the workplace'],
        ja: '提出[ていしゅつ]する前[まえ]に、数字[すうじ]に間違[まちが]いがないかきちんと確認[かくにん]しました。',
        translation: ['Sebelum menyerahkan, saya memeriksa angka-angkanya dengan teliti agar tidak ada kesalahan.', 'Before submitting, I checked the numbers thoroughly to make sure there were no errors.'],
      },
      {
        context: ['Kebiasaan sehari-hari', 'Daily habit'],
        ja: '脱[ぬ]いだ靴[くつ]は玄関[げんかん]にきちんと並[なら]べてください。',
        translation: ['Tolong tata sepatu yang sudah dilepas dengan rapi di pintu masuk.', 'Please line up the shoes you took off neatly in the entryway.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk きちんと.', 'Choose the right meaning for きちんと.'],
        'きちんと',
        [
          ['dengan rapi; dengan teratur', 'properly; neatly'],
          ['sebisa mungkin', 'as much as possible'],
          ['tidak lama lagi', 'before long'],
          ['dengan tergesa-gesa', 'in a rush'],
        ],
        0,
        [
          ['Benar! きちんと berarti secara rapi, tertib, atau semestinya.', 'Correct! きちんと means properly or neatly.'],
          ['Sebisa mungkin adalah なるべく / できるだけ.', 'As much as possible is なるべく / できるだけ.'],
          ['Tidak lama lagi adalah そのうち.', 'Before long is そのうち.'],
          ['Tergesa-gesa adalah 急いで.', 'In a rush is 急いで.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Atasan meminta laporan disusun dengan tertib sesuai format sebelum rapat. Lengkapi kalimatnya.', 'Your manager asks you to prepare the report properly before the meeting. Complete the sentence.'],
        'お客様[きゃくさま]には、理由[りゆう]を（　）説明[せつめい]することが大切[たいせつ]です。',
        [
          ['きちんと', 'きちんと'],
          ['いつか', 'いつか'],
          ['ぜひ', 'ぜひ'],
          ['先[さき]に', '先[さき]に'],
        ],
        0,
        [
          ['Tepat! きちんと説明する berarti menjelaskan secara jelas, tertib, dan bertanggung jawab.', 'Right! きちんと説明する means explaining clearly and properly.'],
          ['いつか berarti suatu hari nanti.', 'いつか means someday.'],
          ['ぜひ dipakai untuk ajakan/keinginan.', 'ぜひ is for invitations/wishes.'],
          ['先に berarti lebih dulu.', '先に means first.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V068',
    meaning: ['dengan benar; beres (kasual)', 'properly; reliably (casual)'],
    usage: [
      'Versi percakapan akrab dari きちんと. Sangat sering dipakai bersama teman atau keluarga (ちゃんと食べた？ = sudah makan dengan benar belum?). Hindari saat berbicara formal kepada atasan/klien.',
      'Conversational counterpart of きちんと. Very frequent with friends and family (e.g., ちゃんと食べた？ = Did you eat properly?). Avoid in formal speech to superiors or clients.',
    ],
    guide: {
      pos: 'adverb',
      register: 'casual',
      collocations: [
        { ja: 'ちゃんと寝[ね]る', translation: ['tidur dengan cukup/benar', 'to get proper sleep'] },
        { ja: 'ちゃんと話[はな]す', translation: ['berbicara dengan sungguh-sungguh', 'to talk things through properly'] },
      ],
      nuance: [
        {
          compareTerm: 'きちんと',
          compareReading: 'きちんと',
          diff: [
            'ちゃんと bernuansa kasual dan akrab (cocok dengan teman/keluarga), sedangkan きちんと lebih sopan untuk situasi formal atau bisnis.',
            'ちゃんと is casual and warm (friends/family), while きちんと is more polished for formal or business contexts.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Pesan orang tua', 'Message from a parent'],
        ja: '忙[いそが]しくても、朝[あさ]ごはんはちゃんと食[た]べてね。',
        translation: ['Meskipun sibuk, tetap makan sarapan dengan benar ya.', 'Even if you are busy, make sure you eat breakfast properly, okay?'],
      },
      {
        context: ['Obrolan teman', 'Chatting with a friend'],
        ja: '出[で]かける前[まえ]に、窓[まど]の鍵[かぎ]をちゃんと閉[し]めた？',
        translation: ['Sebelum keluar tadi, kamu sudah mengunci jendela dengan benar belum?', 'Did you lock the window properly before heading out?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Manakah pernyataan yang tepat tentang perbedaan ちゃんと dan きちんと?', 'Which statement accurately describes ちゃんと vs. きちんと?'],
        'ちゃんと vs. きちんと',
        [
          ['ちゃんと lebih kasual untuk obrolan akrab; きちんと lebih rapi untuk situasi formal', 'ちゃんと is more casual for everyday chat; きちんと is neater for formal settings'],
          ['ちゃんと hanya untuk makanan; きちんと hanya untuk pakaian', 'ちゃんと is only for food; きちんと is only for clothes'],
          ['ちゃんと bermakna negatif; きちんと bermakna positif', 'ちゃんと is negative; きちんと is positive'],
          ['ちゃんと hanya dipakai di surat bisnis resmi', 'ちゃんと is only used in formal business letters'],
        ],
        0,
        [
          ['Benar! Keduanya bermakna “dengan benar/rapi”, tetapi berbeda tingkat keformalannya.', 'Correct! Both mean “properly,” differing primarily in formality.'],
          ['Keduanya bisa dipakai untuk berbagai tindakan.', 'Both can be used with many kinds of actions.'],
          ['Keduanya bermakna positif (melakukan dengan benar).', 'Both carry a positive meaning of doing something properly.'],
          ['Justru きちんと yang lebih sesuai untuk surat bisnis.', 'It is きちんと that suits business writing.'],
        ],
        { skill: 'nuance' },
      ),
      bilingualQ(
        ['Anda mengingatkan adik agar mendengarkan penjelasan guru baik-baik. Lengkapi kalimatnya.', 'You remind your younger sibling to listen carefully to the teacher. Complete the sentence.'],
        '先生[せんせい]の話[はなし]は（　）聞[き]いたほうがいいよ。',
        [
          ['ちゃんと', 'ちゃんと'],
          ['後[のち]ほど', '後[のち]ほど'],
          ['いつか', 'いつか'],
          ['予定通[よていどお]り', '予定通[よていどお]り'],
        ],
        0,
        [
          ['Tepat! ちゃんと聞く sangat alami dalam obrolan akrab untuk “mendengarkan baik-baik”.', 'Right! ちゃんと聞く is natural in casual speech for “listening properly.”'],
          ['後ほど terlalu formal dan berarti “nanti”.', '後ほど is too formal and means “later.”'],
          ['いつか berarti suatu hari nanti.', 'いつか means someday.'],
          ['予定通り berarti sesuai jadwal.', '予定通り means as scheduled.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V069',
    meaning: ['sesuai jadwal; sesuai rencana', 'as scheduled; according to plan'],
    usage: [
      'Menyatakan suatu kegiatan, kereta, atau proyek berjalan persis seperti yang direncanakan tanpa penundaan. Perhatikan bunyi rendaku どおり (bukan とおり).',
      'States that an event, train, or project proceeds exactly as planned without delay. Note the rendaku reading どおり (not とおり).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '予定通[よていどお]りに進[すす]む', translation: ['berjalan sesuai jadwal', 'to proceed as scheduled'] },
        { ja: '予定通[よていどお]り開催[かいさい]する', translation: ['mengadakan sesuai jadwal', 'to hold as planned'] },
      ],
      trap: {
        wrong: ['よていとおり', 'よていとおり'],
        right: ['よていどおり', 'よていどおり'],
        note: [
          'Akhiran ～通り setelah kata benda mengalami rendaku menjadi ～どおり (予定通[よていどお]り, 計画通[けいかくどお]り).',
          'The suffix ～通り undergoes rendaku after nouns to ～どおり (予定通[よていどお]り, 計画通[けいかくどお]り).',
        ],
      },
      kanjiLinks: [
        { character: '予', meaning: ['sebelumnya', 'in advance'] },
        { character: '定', meaning: ['tetap', 'fixed'] },
        { character: '通', meaning: ['sesuai; melewati', 'according to; pass'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman acara', 'Event announcement'],
        ja: '少[すこ]し曇[くも]っていますが、運動会[うんどうかい]は予定通[よていどお]り行[おこな]います。',
        translation: ['Meski agak mendung, hari olahraga tetap dilaksanakan sesuai jadwal.', 'Although it is a bit cloudy, the sports day will be held as scheduled.'],
      },
      {
        context: ['Laporan proyek', 'Project update'],
        ja: '工事[こうじ]は予定通[よていどお]り来月末[らいげつまつ]に終[お]わる見込[みこ]みです。',
        translation: ['Pembangunan diperkirakan selesai akhir bulan depan sesuai jadwal.', 'Construction is expected to finish at the end of next month as scheduled.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 予定通[よていどお]り.', 'Choose the correct reading for 予定通[よていどお]り.'],
        '予定通[よていどお]り',
        [
          ['よていどおり', 'よていどおり'],
          ['よていとおり', 'よていとおり'],
          ['よていつうり', 'よていつうり'],
          ['よていどうり', 'よていどうり'],
        ],
        0,
        [
          ['Benar! 通り mengalami rendaku menjadi どおり (dengan お, bukan う).', 'Correct! 通り voices to どおり (spelled with お, not う).'],
          ['Perhatikan rendaku: とおり berubah menjadi どおり.', 'Watch for rendaku: とおり voices to どおり.'],
          ['通 di sini memakai bacaan kun どおり.', '通 uses the kun reading どおり here.'],
          ['Ejaan kana yang baku adalah どおり, bukan どうり.', 'The standard kana spelling is どおり, not どうり.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pesawat berangkat tepat waktu tanpa penundaan. Lengkapi kalimatnya.', 'The flight departed on time with no delays. Complete the sentence.'],
        '飛行機[ひこうき]は（　）午前[ごぜん]十時[じゅうじ]に出発[しゅっぱつ]しました。',
        [
          ['予定通[よていどお]り', '予定通[よていどお]り'],
          ['なるべく', 'なるべく'],
          ['いつか', 'いつか'],
          ['そのうち', 'そのうち'],
        ],
        0,
        [
          ['Tepat! 予定通り出発する berarti berangkat sesuai jadwal.', 'Right! 予定通り出発する means departing as scheduled.'],
          ['なるべく berarti sebisa mungkin.', 'なるべく means as much as possible.'],
          ['いつか berarti suatu hari nanti.', 'いつか means someday.'],
          ['そのうち berarti tidak lama lagi.', 'そのうち means before long.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V070',
    meaning: ['ada waktu luang; waktunya cocok', 'to be available; for a schedule to work out'],
    usage: [
      'Ungkapan idiomatis untuk menyatakan seseorang bisa meluangkan waktu atau jadwalnya cocok untuk suatu janji. Bentuk negatifnya 都合がつかない berarti tidak bisa meluangkan waktu (jadwal bentrok).',
      'Idiomatic expression meaning someone can free up time or make a schedule work. Its negative 都合がつかない means one’s schedule does not allow it.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      conjugations: {
        masu: '都合[つごう]がつきます',
        te: '都合[つごう]がついて',
        nai: '都合[つごう]がつかない',
      },
      collocations: [
        { ja: '都合[つごう]がつかない', translation: ['tidak ada waktu / jadwal bentrok', 'cannot make the schedule work'] },
        { ja: 'ご都合[つごう]のいい日[ひ]', translation: ['hari yang cocok bagi Anda', 'a day convenient for you'] },
      ],
      trap: {
        wrong: ['都合[つごう]があります (saat bermaksud bilang “saya luang”)', '都合[つごう]があります (when trying to say “I am free”)'],
        right: ['都合[つごう]がつきます / 都合[つごう]がいいです', '都合[つごう]がつきます / 都合[つごう]がいいです'],
        note: [
          '都合[つごう]がある justru sering bermakna “ada urusan (jadi tidak bisa ikut)”. Untuk “bisa meluangkan waktu”, pakai 都合がつく atau 都合がいい.',
          '都合[つごう]がある often means “I have prior plans (so I cannot attend).” Use 都合がつく or 都合がいい to say you are available.',
        ],
      },
      kanjiLinks: [
        { character: '都', meaning: ['kondisi; ibu kota', 'circumstances; capital'] },
        { character: '合', meaning: ['cocok; pas', 'fit; match'] },
      ],
    },
    examples: [
      {
        context: ['Mengatur pertemuan', 'Arranging a meetup'],
        ja: 'もし来週[らいしゅう]の土曜日[どようび]に都合[つごう]がついたら、一緒[いっしょ]に食事[しょくじ]しませんか。',
        translation: ['Kalau Sabtu depan kamu ada waktu luang, mau makan bersama?', 'If your schedule works out next Saturday, would you like to grab a meal together?'],
      },
      {
        context: ['Menolak undangan dengan sopan', 'Politely declining an invitation'],
        ja: 'せっかくお誘[さそ]いいただいたのに、どうしても都合[つごう]がつかなくて残念[ざんねん]です。',
        translation: ['Sayang sekali padahal sudah Anda undang, tetapi jadwal saya benar-benar tidak bisa disesuaikan.', 'It is a shame after your kind invitation, but I really cannot free up my schedule.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 都合[つごう]がつく.', 'Choose the correct reading for 都合[つごう]がつく.'],
        '都合[つごう]がつく',
        [
          ['つごうがつく', 'つごうがつく'],
          ['とごうがつく', 'とごうがつく'],
          ['つあいがつく', 'つあいがつく'],
          ['ずごうがつく', 'ずごうがつく'],
        ],
        0,
        [
          ['Benar! 都合がつく dibaca つごうがつく.', 'Correct! 都合がつく is read つごうがつく.'],
          ['都 di kata ini dibaca つ, bukan と.', '都 is read つ here, not と.'],
          ['合 dibaca ごう di kata ini.', '合 is read ごう here.'],
          ['都 tidak bersuara (つ).', '都 is unvoiced (つ).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menanyakan apakah rekan bisa meluangkan waktu untuk rapat besok sore. Lengkapi kalimatnya.', 'You ask a colleague if they can free up time for a meeting tomorrow afternoon. Complete the sentence.'],
        '明日[あした]の夕方[ゆうがた]、三十分[さんじゅっぷん]ほど（　）でしょうか。',
        [
          ['都合[つごう]がつきます', '都合[つごう]がつきます'],
          ['決定[けってい]します', '決定[けってい]します'],
          ['欠席[けっせき]します', '欠席[けっせき]します'],
          ['契約[けいやく]します', '契約[けいやく]します'],
        ],
        0,
        [
          ['Tepat! 都合がつきますか berarti apakah jadwalnya memungkinkan/luang.', 'Right! 都合がつきますか asks whether their schedule works out.'],
          ['決定します berarti menetapkan keputusan.', '決定します means to decide officially.'],
          ['欠席します berarti absen.', '欠席します means to be absent.'],
          ['契約します berarti menandatangani kontrak.', '契約します means to sign a contract.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
