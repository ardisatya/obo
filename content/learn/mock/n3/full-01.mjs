import { MONDAI_LABELS, makeSections } from '../shared.mjs';

export default {
  id: 'N3-FULL-01',
  format: 'full',
  title: { id: 'Simulasi Penuh JLPT N3 · Paket 01', en: 'JLPT N3 Full Mock Exam · Pack 01' },
  subtitle: {
    id: 'Format resmi JLPT N3 · 140 menit (30 + 70 + 40 mnt) · 64 soal',
    en: 'Official JLPT N3 format · 140 min (30 + 70 + 40 min) · 64 questions',
  },
  summary: {
    id: 'Ujian penuh JLPT N3 berdurasi resmi 140 menit dengan skoring 3 komponen (Pengetahuan Bahasa 60 · Membaca 60 · Mendengarkan 60; minimal 19 per komponen, lulus total ≥ 95/180).',
    en: 'Official 140-minute JLPT N3 full mock exam using the 3-component scoring scale (Language Knowledge 60 · Reading 60 · Listening 60; minimum 19 each, pass total ≥ 95/180).',
  },
  sections: makeSections({ mojiSec: 30 * 60, bunpouSec: 70 * 60, choukaiSec: 40 * 60, level: 'N3' }),
  clozePassages: [
    {
      id: 'N3-F01-CLZ1',
      title: 'エッセイ：図書館[としょかん]の静[しず]かな変化[へんか]',
      intro: '次の文章を読んで、【1】から【4】の中に入る最もよいものを一つ選んでください。',
      paragraphs: [
        '昔[むかし]の図書館[としょかん]といえば、声[こえ]を出[だ]してはいけない静[しず]かな場所[ばしょ]という印象[いんしょう]が強[つよ]かった。しかし近年[きんねん]、その役割[やくわり]は大[おお]きく変[か]わり【1】。',
        '例[たと]えば、コーヒーを飲[の]みながら本[ほん]が読[よ]めるスペースや、グループで相談[そうだん]できる部屋[へや]を設[もう]ける図書館[としょかん]が増[ふ]えている。本[ほん]を借[か]りる人[ひと]【2】、仕事[しごと]や勉強[べんきょう]の場[ば]として訪[おとず]れる人[ひと]も多[おお]い。',
        '「うるさくなるのではないか」という意見[いけん]もある【3】、エリアを分[わ]ける工夫[くふう]によって、静[しず]かに集中[しゅうちゅう]したい人[ひと]も快適[かいてき]に過[す]ごせるようになっている。時代[じだい]の変化[へんか]【4】、図書館[としょかん]も進化[しんか]し続[つづ]けているのだ。',
      ],
      fullTranslation: {
        id: 'Dulu perpustakaan identik dengan tempat sunyi yang melarang suara. Namun belakangan perannya mulai berubah besar. Makin banyak perpustakaan menyediakan ruang membaca sambil minum kopi atau ruang diskusi kelompok. Tidak hanya peminjam buku, banyak juga yang datang untuk bekerja dan belajar. Meski ada pendapat khawatir menjadi berisik, pemisahan zona membuat orang yang butuh ketenangan tetap nyaman. Seiring perubahan zaman, perpustakaan pun terus berevolusi.',
        en: 'Libraries used to be known strictly as silent places. Recently, however, their role has been changing greatly. More libraries offer cafe reading areas and group study rooms. Not only book borrowers, but workers and students visit regularly. Although some worry about noise, zoning lets quiet readers stay comfortable. Along with changing times, libraries keep evolving.',
      },
    },
  ],
  readingPassages: [
    {
      id: 'N3-F01-RD1',
      kind: 'short',
      title: 'お知らせ：マンションのエレベーター点検[てんけん]',
      documentLabel: '掲示板',
      header: { date: '6月[がつ]3日[みっか]', from: 'さくらハイツ管理組合[かんりくみあい]' },
      blocks: [
        {
          type: 'paragraph',
          sentences: [
            { id: 's1', ja: '安全[あんぜん]確保[かくほ]のため、来週[らいしゅう]の水曜日[すいようび]（6月[がつ]11日[じゅういちにち]）午前[ごぜん]10時[じ]から正午[しょうご]まで、エレベーターの定期[ていき]点検[てんけん]を行[おこな]います。', translation: { id: 'Demi keselamatan, Rabu depan (11 Juni) pukul 10:00–12:00 akan dilakukan inspeksi rutin lift.', en: 'For safety, routine elevator inspection will take place next Wednesday (June 11) from 10:00 AM to noon.' } },
            { id: 's2', ja: '作業[さぎょう]中[ちゅう]はエレベーターが完全[かんぜん]に停止[ていし]しますので、非常[ひじょう]階段[かいだん]をご利用[りよう]ください。', translation: { id: 'Selama pekerjaan berlangsung lift berhenti total, jadi harap gunakan tangga darurat.', en: 'Elevators will be completely stopped during inspection; please use the emergency stairs.' } },
            { id: 's3', ja: 'なお、点検[てんけん]が予定[よてい]より早[はや]く終[お]わった場合[ばあい]は、確認[かくにん]が済[す]み次第[しだい]運転[うんてん]を再開[さいかい]いたします。', translation: { id: 'Bila inspeksi selesai lebih awal, operasional akan segera dibuka kembali begitu pengecekan beres.', en: 'If inspection finishes early, service will resume as soon as checks are complete.' } },
          ],
        },
      ],
      glossary: [
        { term: '定期点検', reading: 'ていきてんけん', meaning: { id: 'inspeksi berkala', en: 'periodic inspection' } },
        { term: '再開', reading: 'さいかい', meaning: { id: 'membuka kembali / melanjutkan', en: 'resumption' } },
      ],
      fullTranslation: {
        id: 'Inspeksi lift rutin Rabu 11 Juni pukul 10:00–12:00. Lift berhenti total, harap pakai tangga darurat. Jika selesai lebih cepat, operasional langsung dilanjutkan.',
        en: 'Routine elevator check Wed June 11, 10:00–12:00. Elevators will stop completely; use stairs. Service resumes early if inspection finishes ahead of schedule.',
      },
    },
    {
      id: 'N3-F01-RD2',
      kind: 'short',
      title: 'メール：インターンシップ面談[めんだん]のご案内[あんない]',
      documentLabel: 'メール',
      header: { to: '佐藤[さとう]様[さま]', from: '株式会社[かぶしきがいしゃ]アオバ 人事部[じんじぶ]' },
      blocks: [
        {
          type: 'paragraph',
          sentences: [
            { id: 's1', ja: 'このたびは当社[とうしゃ]の夏季[かき]インターンシップにご応募[おうぼ]いただき、誠[まこと]にありがとうございます。', translation: { id: 'Terima kasih banyak telah melamar magang musim panas perusahaan kami.', en: 'Thank you very much for applying to our summer internship.' } },
            { id: 's2', ja: 'オンライン面談[めんだん]の日程[にってい]につきまして、7月[がつ]4日[よっか]（金[きん]）14:00または7月[がつ]7日[なのか]（月[げつ]）10:30のどちらがご都合[つごう]よろしいでしょうか。', translation: { id: 'Untuk jadwal wawancara daring, apakah Anda berkenan pada Jumat 4 Juli 14:00 atau Senin 7 Juli 10:30?', en: 'For the online interview, would Friday July 4 at 14:00 or Monday July 7 at 10:30 work better?' } },
            { id: 's3', ja: '恐[おそ]れ入[い]りますが、7月[がつ]1日[ついたち]までにこのメールへご返信[へんしん]ください。参加[さんか]用[よう]URLは日程[にってい]確定[かくてい]後[ご]にお送[おく]りします。', translation: { id: 'Mohon balas email ini paling lambat 1 Juli. Tautan rapat akan dikirim setelah jadwal dikonfirmasi.', en: 'Please reply by July 1. The meeting URL will be sent after the schedule is finalized.' } },
          ],
        },
      ],
      glossary: [{ term: '都合', reading: 'つごう', meaning: { id: 'kesesuaian waktu / kenyamanan', en: 'convenience / availability' } }],
      fullTranslation: {
        id: 'Undangan wawancara daring magang musim panas: pilih 4 Juli 14:00 atau 7 Juli 10:30, balas paling lambat 1 Juli. URL dikirim setelah jadwal pasti.',
        en: 'Summer internship online interview: pick July 4 14:00 or July 7 10:30 and reply by July 1. Meeting link follows confirmation.',
      },
    },
    {
      id: 'N3-F01-RD3',
      kind: 'medium',
      title: 'コラム：「もったいない」から生[う]まれた服[ふく]の交換会[こうかんかい]',
      documentLabel: 'コラム',
      blocks: [
        {
          type: 'paragraph',
          sentences: [
            { id: 's1', ja: 'サイズが合[あ]わなくなったり、好[この]みが変[か]わったりして、まだ着[き]られるのにタンスの奥[おく]に眠[ねむ]っている服[ふく]はだれにでもある。', translation: { id: 'Setiap orang pasti punya pakaian yang masih layak pakai tetapi tersimpan di dasar lemari karena ukuran tak muat atau selera berubah.', en: 'Everyone has wearable clothes sitting unused in the back of the closet due to size or taste changes.' } },
            { id: 's2', ja: 'そこで最近[さいきん]、若[わか]い世代[せだい]を中心[ちゅうしん]に、持[も]ち寄[よ]った服[ふく]を交換[こうかん]するイベントが各地[かくち]で人気[にんき]を集[あつ]めている。', translation: { id: 'Maka belakangan, terutama di kalangan generasi muda, acara tukar pakaian yang dibawa sendiri makin populer di berbagai daerah.', en: 'Recently, clothing-swap events where participants trade garments they bring have gained popularity, especially among younger people.' } },
          ],
        },
        {
          type: 'paragraph',
          sentences: [
            { id: 's3', ja: '参加者[さんかしゃ]は、きれいだが着[き]なくなった服[ふく]を最大[さいだい]五着[ごちゃく]まで持参[じさん]し、その枚数[まいすう]の分[ぶん]だけ会場[かいじょう]の好[す]きな服[ふく]を選[えら]んで持[も]ち帰[かえ]れる。', translation: { id: 'Peserta membawa maksimal lima potong baju bersih yang tak lagi dipakai, lalu boleh memilih dan membawa pulang jumlah yang sama dari lokasi.', en: 'Participants bring up to five clean unwanted garments and take home the same number of items they like.' } },
            { id: 's4', ja: 'お金[かね]をかけずに新[あたら]しいファッションを楽[たの]しめるうえ、「次[つぎ]に着[き]てくれる人[ひと]の顔[かお]が見[み]えてうれしい」という感想[かんそう]も多[おお]い。', translation: { id: 'Selain menikmati gaya baru tanpa keluar biaya, banyak yang senang karena bisa melihat langsung wajah orang yang akan memakainya berikutnya.', en: 'Besides refreshing their wardrobe for free, many enjoy seeing the person who will wear their clothes next.' } },
          ],
        },
      ],
      glossary: [{ term: '持参する', reading: 'じさんする', meaning: { id: 'membawa sendiri', en: 'to bring along' } }],
      fullTranslation: {
        id: 'Acara tukar baju populer di kalangan anak muda: bawa maksimal 5 baju bersih yang tak terpakai lalu tukar dengan jumlah yang sama. Hemat biaya sekaligus menyenangkan melihat penerus baju tersebut.',
        en: 'Clothing swaps let attendees bring up to 5 clean garments and exchange them one-for-one, saving money and creating warm connections.',
      },
    },
    {
      id: 'N3-F01-RD4',
      kind: 'long',
      title: '論説[ろんせつ]：失敗[しっぱい]を語[かた]れる職場[しょくば]の強[つよ]さ',
      documentLabel: '長文記事',
      blocks: [
        {
          type: 'paragraph',
          sentences: [
            { id: 's1', ja: '仕事[しごと]でミスをしたとき、「怒[おこ]られるのではないか」と恐[おそ]れて報告[ほうこく]が遅[おく]れてしまった経験[けいけん]はないだろうか。', translation: { id: 'Pernahkah Anda menunda melapor saat berbuat salah di kantor karena takut dimarahi?', en: 'Have you ever delayed reporting a work mistake out of fear of being scolded?' } },
            { id: 's2', ja: 'しかし、小[ちい]さなミスを隠[かく]したままにしておくと、後[のち]に取[と]り返[かえ]しのつかない大[おお]きな問題[もんだい]へ発展[はってん]することが少[すく]なくない。', translation: { id: 'Padahal, menyembunyikan kesalahan kecil sering berkembang menjadi masalah besar yang sulit diperbaiki kemudian.', en: 'Yet hiding small mistakes often allows them to snowball into irreversible major problems.' } },
          ],
        },
        {
          type: 'paragraph',
          sentences: [
            { id: 's3', ja: 'ある製造[せいぞう]企業[きぎょう]では、数年前[すうねんまえ]から「ひやり体験[たいけん]共有会[きょうゆうかい]」を毎月[まいつき]開[ひら]いている。', translation: { id: 'Sebuah perusahaan manufaktur sejak beberapa tahun lalu mengadakan forum bulanan berbagi pengalaman nyaris keliru.', en: 'One manufacturing company started holding monthly “near-miss sharing sessions” several years ago.' } },
            { id: 's4', ja: 'そこでは、事故[じこ]には至[いた]らなかったが危[あぶ]なかった出来事[できごと]を社員[しゃいん]が自由[じゆう]に発表[はっぴょう]し、誰[だれ]も個人[こじん]を責[せ]めないというルールを徹底[てってい]している。', translation: { id: 'Di sana karyawan bebas menceritakan kejadian nyaris celaka dengan aturan ketat bahwa tidak seorang pun boleh menyalahkan individu.', en: 'Employees freely share close calls under a strict rule that nobody blames individuals.' } },
            { id: 's5', ja: '発表[はっぴょう]された事例[じれい]をもとに作業[さぎょう]手順[てじゅん]を見直[みなお]した結果[けっか]、一年[いちねん]で不良品[ふりょうひん]の発生率[はっせいりつ]が約[やく]四割[よんわり]も減[へ]ったという。', translation: { id: 'Hasil meninjau ulang prosedur kerja berdasarkan kasus tersebut menurunkan angka produk cacat sekitar 40% dalam setahun.', en: 'Revising procedures based on shared cases cut defect rates by about 40% within a year.' } },
          ],
        },
        {
          type: 'paragraph',
          sentences: [
            { id: 's6', ja: 'ミスをゼロにすることは人間[にんげん]には不可能[ふかのう]だ。大切[たいせつ]なのは失敗[しっぱい]を責[せ]めることではなく、早[はや]めに共有[きょうゆう]して組織[そしき]全体[ぜんたい]の学[まな]びに変[か]える空気[くうき]を作[つく]ることなのである。', translation: { id: 'Manusia mustahil bebas total dari kesalahan. Yang terpenting bukanlah menyalahkan, melainkan membangun suasana yang mendorong berbagi sejak dini agar menjadi pembelajaran organisasi.', en: 'Zero human error is impossible; what matters is not blaming mistakes, but fostering an atmosphere where early sharing turns them into collective learning.' } },
          ],
        },
      ],
      glossary: [
        { term: '徹底する', reading: 'てっていする', meaning: { id: 'menerapkan secara konsisten/ketat', en: 'to enforce thoroughly' } },
        { term: '不良品', reading: 'ふりょうひん', meaning: { id: 'produk cacat', en: 'defective product' } },
      ],
      fullTranslation: {
        id: 'Menyembunyikan kesalahan kecil berisiko memicu masalah besar. Sebuah pabrik mengadakan forum bulanan berbagi kejadian nyaris salah tanpa menyalahkan individu, lalu memperbaiki prosedur hingga produk cacat turun 40%. Kuncinya adalah menciptakan budaya berbagi kesalahan sebagai pelajaran bersama.',
        en: 'Hiding minor mistakes risks major crises. A factory’s blame-free monthly near-miss forum led to procedural improvements and a 40% drop in defects. Building a safe culture to share mistakes early turns errors into organizational learning.',
      },
    },
    {
      id: 'N3-F01-RD5',
      kind: 'info',
      title: 'あおぞら美術館[びじゅつかん]・特別展[とくべつてん]のご案内[あんない]',
      documentLabel: '案内チラシ',
      blocks: [
        {
          type: 'table',
          caption: '入館料[にゅうかんりょう]と割引[わりびき]',
          headers: ['区分[くぶん]', '当日券[とうじつけん]', '前売[まえう]り券[けん]', '夜間[やかん]割[わり]（金曜[きんよう]17時[じ]〜）'],
          rows: [
            { id: 'r1', cells: ['一般[いっぱん]', '1,600円[えん]', '1,400円[えん]', '1,200円[えん]'], translation: { id: 'Umum: hari-H 1.600, prajual 1.400, malam Jumat 1.200 yen', en: 'General: Door 1,600 / Advance 1,400 / Fri Eve 1,200 yen' } },
            { id: 'r2', cells: ['大学生[だいがくせい]', '1,000円[えん]', '800円[えん]', '700円[えん]'], translation: { id: 'Mahasiswa: hari-H 1.000, prajual 800, malam Jumat 700 yen', en: 'University: Door 1,000 / Advance 800 / Fri Eve 700 yen' } },
            { id: 'r3', cells: ['高校生[こうこうせい]以下[いか]', '無料[むりょう]', '無料[むりょう]', '無料[むりょう]'], translation: { id: 'SMA ke bawah: Gratis', en: 'High school & under: Free' } },
          ],
        },
        {
          type: 'notice-box',
          heading: '開館[かいかん]時間[じかん]・注意事項[ちゅういじこう]',
          sentences: [
            { id: 'n1', ja: '開館[かいかん]：9:30〜17:30（金曜日[きんようび]のみ20:00まで・最終[さいしゅう]入館[にゅうかん]は閉館[へいかん]30分[ぷん]前[まえ]）。月曜[げつよう]休館[きゅうかん]。', translation: { id: 'Buka 09:30–17:30 (khusus Jumat sampai 20:00; masuk terakhir 30 mnt sebelum tutup). Tutup Senin.', en: 'Open 9:30–17:30 (Fri until 20:00; last entry 30 min prior). Closed Mon.' } },
            { id: 'n2', ja: '音声[おんせい]ガイドの貸[か]し出[だ]しは1台[だい]600円[えん]です（前売[まえう]り券[けん]をお持ち[もち]の方[かた]は100円[えん]引[び]き）。', translation: { id: 'Sewa panduan audio 600 yen per unit (pemegang tiket prajual diskon 100 yen).', en: 'Audio guide rental 600 yen (100 yen off with advance ticket).' } },
          ],
        },
      ],
      glossary: [{ term: '前売り券', reading: 'まえうりけん', meaning: { id: 'tiket prajual (advance ticket)', en: 'advance ticket' } }],
      fullTranslation: {
        id: 'Pameran Khusus Museum Aozora: Umum 1.600/1.400/1.200 yen, Mahasiswa 1.000/800/700 yen, SMA ke bawah gratis. Buka 09:30–17:30 (Jumat hingga 20:00, masuk terakhir 30 mnt sebelum tutup), tutup Senin. Panduan audio 600 yen (diskon 100 yen dengan tiket prajual).',
        en: 'Aozora Museum Special Exhibition: General 1,600/1,400/1,200 yen, Univ 1,000/800/700, High School & under free. Open 9:30–17:30 (Fri til 20:00, last entry 30m before), closed Mon. Audio guide 600 yen (100 yen off with advance ticket).',
      },
    },
  ],
  questions: [
    // ===== SECTION 1: MOJI/GOI (22 Q: 6 Kanji + 5 Ortho + 5 Context + 3 Paraphrase + 3 Word Usage) =====
    { id: 'N3F1-S1-Q01', sectionIndex: 0, kind: 'mcq', subSkill: 'kanji-reading', noFurigana: true, mondaiLabel: MONDAI_LABELS.kanjiReading, prompt: '会議の結論はまだ出ていない。', underlinedTarget: '結論', options: [{ id: 'a', text: 'けつろん' }, { id: 'b', text: 'けっろん' }, { id: 'c', text: 'きつろん' }, { id: 'd', text: 'けつるん' }], answerId: 'a', explanation: { id: '「結論」 (kesimpulan) dibaca けつろん.', en: '結論 (conclusion) is read けつろん.' } },
    { id: 'N3F1-S1-Q02', sectionIndex: 0, kind: 'mcq', subSkill: 'kanji-reading', noFurigana: true, mondaiLabel: MONDAI_LABELS.kanjiReading, prompt: '健康のため、規則正しい生活を心がけている。', underlinedTarget: '規則', options: [{ id: 'a', text: 'きそく' }, { id: 'b', text: 'ぎそく' }, { id: 'c', text: 'きぞく' }, { id: 'd', text: 'けいそく' }], answerId: 'a', explanation: { id: '「規則」 (aturan/keteraturan) dibaca きそく.', en: '規則 (rule/regularity) is read きそく.' } },
    { id: 'N3F1-S1-Q03', sectionIndex: 0, kind: 'mcq', subSkill: 'kanji-reading', noFurigana: true, mondaiLabel: MONDAI_LABELS.kanjiReading, prompt: '海外旅行の費用を少しずつ貯めている。', underlinedTarget: '費用', options: [{ id: 'a', text: 'ひよ' }, { id: 'b', text: 'ひよう' }, { id: 'c', text: 'びよう' }, { id: 'd', text: 'ふよう' }], answerId: 'b', explanation: { id: '「費用」 (biaya) dibaca ひよう.', en: '費用 (cost/expense) is read ひよう.' } },
    { id: 'N3F1-S1-Q04', sectionIndex: 0, kind: 'mcq', subSkill: 'kanji-reading', noFurigana: true, mondaiLabel: MONDAI_LABELS.kanjiReading, prompt: 'この辺りは交通がとても便利だ。', underlinedTarget: '辺り', options: [{ id: 'a', text: 'まわり' }, { id: 'b', text: 'となり' }, { id: 'c', text: 'あたり' }, { id: 'd', text: 'ちかく' }], answerId: 'c', explanation: { id: '「辺り」 (sekitar area) dibaca あたり.', en: '辺り (vicinity/around here) is read あたり.' } },
    { id: 'N3F1-S1-Q05', sectionIndex: 0, kind: 'mcq', subSkill: 'kanji-reading', noFurigana: true, mondaiLabel: MONDAI_LABELS.kanjiReading, prompt: '突然の雷に驚いて立ち止まった。', underlinedTarget: '突然', options: [{ id: 'a', text: 'とぜん' }, { id: 'b', text: 'とっぜん' }, { id: 'c', text: 'どつぜん' }, { id: 'd', text: 'とつぜん' }], answerId: 'd', explanation: { id: '「突然」 (tiba-tiba/mendadak) dibaca とつぜん.', en: '突然 (suddenly) is read とつぜん.' } },
    { id: 'N3F1-S1-Q06', sectionIndex: 0, kind: 'mcq', subSkill: 'kanji-reading', noFurigana: true, mondaiLabel: MONDAI_LABELS.kanjiReading, prompt: '友人から温かい励ましの手紙が届いた。', underlinedTarget: '届いた', options: [{ id: 'a', text: 'とどいた' }, { id: 'b', text: 'つづいた' }, { id: 'c', text: 'ひらいた' }, { id: 'd', text: 'うごいた' }], answerId: 'a', explanation: { id: '「届いた」 (tiba/sampai) dibaca とどいた.', en: '届いた (arrived) is read とどいた.' } },

    { id: 'N3F1-S1-Q07', sectionIndex: 0, kind: 'mcq', subSkill: 'orthography', noFurigana: true, mondaiLabel: MONDAI_LABELS.orthography, prompt: 'この機械のそうさはとても簡単です。', underlinedTarget: 'そうさ', options: [{ id: 'a', text: '操作' }, { id: 'b', text: '早作' }, { id: 'c', text: '操左' }, { id: 'd', text: '相作' }], answerId: 'a', explanation: { id: 'そうさ (pengoperasian) ditulis 操作.', en: 'そうさ (operation) is written 操作.' } },
    { id: 'N3F1-S1-Q08', sectionIndex: 0, kind: 'mcq', subSkill: 'orthography', noFurigana: true, mondaiLabel: MONDAI_LABELS.orthography, prompt: '部長にしりょうを提出した。', underlinedTarget: 'しりょう', options: [{ id: 'a', text: '私料' }, { id: 'b', text: '資料' }, { id: 'c', text: '史量' }, { id: 'd', text: '資量' }], answerId: 'b', explanation: { id: 'しりょう (materi/dokumen data) ditulis 資料.', en: 'しりょう (materials/data) is written 資料.' } },
    { id: 'N3F1-S1-Q09', sectionIndex: 0, kind: 'mcq', subSkill: 'orthography', noFurigana: true, mondaiLabel: MONDAI_LABELS.orthography, prompt: '試合の結果にとてもまんぞくしている。', underlinedTarget: 'まんぞく', options: [{ id: 'a', text: '満続' }, { id: 'b', text: '万足' }, { id: 'c', text: '満足' }, { id: 'd', text: '満束' }], answerId: 'c', explanation: { id: 'まんぞく (puas) ditulis 満足.', en: 'まんぞく (satisfaction) is written 満足.' } },
    { id: 'N3F1-S1-Q10', sectionIndex: 0, kind: 'mcq', subSkill: 'orthography', noFurigana: true, mondaiLabel: MONDAI_LABELS.orthography, prompt: '来月から新しいプロジェクトにさんかする予定だ。', underlinedTarget: 'さんか', options: [{ id: 'a', text: '参可' }, { id: 'b', text: '三加' }, { id: 'c', text: '産加' }, { id: 'd', text: '参加' }], answerId: 'd', explanation: { id: 'さんか (berpartisipasi) ditulis 参加.', en: 'さんか (participation) is written 参加.' } },
    { id: 'N3F1-S1-Q11', sectionIndex: 0, kind: 'mcq', subSkill: 'orthography', noFurigana: true, mondaiLabel: MONDAI_LABELS.orthography, prompt: '道にまよってしまい、集合に遅れた。', underlinedTarget: 'まよって', options: [{ id: 'a', text: '迷って' }, { id: 'b', text: '送って' }, { id: 'c', text: '逃げて' }, { id: 'd', text: '追って' }], answerId: 'a', explanation: { id: '道に迷う (tersesat) ditulis 迷って.', en: 'まよって (getting lost) is written 迷って.' } },

    { id: 'N3F1-S1-Q12', sectionIndex: 0, kind: 'mcq', subSkill: 'context-vocab', mondaiLabel: MONDAI_LABELS.contextVocab, prompt: 'この地域[ちいき]は自然[しぜん]が（　　）で、空気[くうき]がおいしい。', options: [{ id: 'a', text: '豊[ゆた]か' }, { id: 'b', text: '盛[さか]ん' }, { id: 'c', text: '細[こま]か' }, { id: 'd', text: '穏[おだ]やか' }], answerId: 'a', explanation: { id: '自然が豊か (kaya akan alam) adalah pasangan kata paling alami.', en: '自然が豊か (rich in nature) is the standard collocation.' } },
    { id: 'N3F1-S1-Q13', sectionIndex: 0, kind: 'mcq', subSkill: 'context-vocab', mondaiLabel: MONDAI_LABELS.contextVocab, prompt: '会議[かいぎ]の進行[しんこう]が予定[よてい]より（　　）遅[おく]れている。', options: [{ id: 'a', text: 'だいぶ' }, { id: 'b', text: 'ぜひ' }, { id: 'c', text: 'めったに' }, { id: 'd', text: 'かならず' }], answerId: 'a', explanation: { id: 'だいぶ berarti cukup banyak/lumayan (terlambat cukup jauh dari jadwal).', en: 'だいぶ means considerably (running considerably behind schedule).' } },
    { id: 'N3F1-S1-Q14', sectionIndex: 0, kind: 'mcq', subSkill: 'context-vocab', mondaiLabel: MONDAI_LABELS.contextVocab, prompt: '環境[かんきょう]を守[まも]るため、ゴミの量[りょう]を（　　）努力[どりょく]が必要[ひつよう]だ。', options: [{ id: 'a', text: '減[へ]らす' }, { id: 'b', text: '冷[ひ]やす' }, { id: 'c', text: '崩[くず]す' }, { id: 'd', text: '逃[に]がす' }], answerId: 'a', explanation: { id: 'ゴミの量を減らす berarti mengurangi jumlah sampah.', en: 'ゴミの量を減らす means to reduce the amount of garbage.' } },
    { id: 'N3F1-S1-Q15', sectionIndex: 0, kind: 'mcq', subSkill: 'context-vocab', mondaiLabel: MONDAI_LABELS.contextVocab, prompt: '急[きゅう]な雨[あめ]に降[ふ]られて、服[ふく]が（　　）にぬれてしまった。', options: [{ id: 'a', text: 'びっしょり' }, { id: 'b', text: 'すっきり' }, { id: 'c', text: 'ぴったり' }, { id: 'd', text: 'うっかり' }], answerId: 'a', explanation: { id: 'びっしょり menggambarkan basah kuyup akibat hujan atau keringat.', en: 'びっしょり describes being soaked through.' } },
    { id: 'N3F1-S1-Q16', sectionIndex: 0, kind: 'mcq', subSkill: 'context-vocab', mondaiLabel: MONDAI_LABELS.contextVocab, prompt: 'このアプリは初心者[しょしんしゃ]でも直感的[ちょっかんてき]に扱[あつか]えるように（　　）されている。', options: [{ id: 'a', text: '設計[せっけい]' }, { id: 'b', text: '発見[はっけん]' }, { id: 'c', text: '反省[はんせい]' }, { id: 'd', text: '節約[せつやく]' }], answerId: 'a', explanation: { id: '設計されている berarti dirancang/didesain.', en: '設計されている means designed.' } },

    { id: 'N3F1-S1-Q17', sectionIndex: 0, kind: 'mcq', subSkill: 'paraphrase', mondaiLabel: MONDAI_LABELS.paraphrase, prompt: 'この計画[けいかく]はすぐには実現[じつげん]しそうにない。', underlinedTarget: '実現しそうにない', options: [{ id: 'a', text: '難[むずか]しくてすぐにはできそうにない' }, { id: 'b', text: '誰[だれ]も内容[ないよう]を知[し]らない' }, { id: 'c', text: 'すでにもう終[お]わっている' }, { id: 'd', text: 'とても安[やす]く作[つく]れそうだ' }], answerId: 'a', explanation: { id: '実現しそうにない berarti tampaknya tidak akan segera terwujud.', en: '実現しそうにない means unlikely to be realized soon.' } },
    { id: 'N3F1-S1-Q18', sectionIndex: 0, kind: 'mcq', subSkill: 'paraphrase', mondaiLabel: MONDAI_LABELS.paraphrase, prompt: '彼[かれ]はいつも冷静[れいせい]に判断[はんだん]する人[ひと]だ。', underlinedTarget: '冷静に', options: [{ id: 'a', text: '落[お]ち着[つ]いて' }, { id: 'b', text: 'あわてて' }, { id: 'c', text: '怒[おこ]りながら' }, { id: 'd', text: '適当[てきとう]に' }], answerId: 'a', explanation: { id: '冷静に (dengan kepala dingin/tenang) sama dengan 落ち着いて.', en: '冷静に (calmly) matches 落ち着いて.' } },
    { id: 'N3F1-S1-Q19', sectionIndex: 0, kind: 'mcq', subSkill: 'paraphrase', mondaiLabel: MONDAI_LABELS.paraphrase, prompt: '会議[かいぎ]の出席者[しゅっせきしゃ]はおよそ三十人[さんじゅうにん]だった。', underlinedTarget: 'およそ', options: [{ id: 'a', text: 'だいたい' }, { id: 'b', text: 'ちょうど' }, { id: 'c', text: 'まったく' }, { id: 'd', text: 'やっと' }], answerId: 'a', explanation: { id: 'およそ (kira-kira/sekitar) bersinonim dengan だいたい.', en: 'およそ (approximately) is synonymous with だいたい.' } },

    { id: 'N3F1-S1-Q20', sectionIndex: 0, kind: 'mcq', subSkill: 'word-usage', mondaiLabel: MONDAI_LABELS.wordUsage, prompt: '次[つぎ]の言葉[ことば]の使い方[つかいかた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。', underlinedTarget: '工夫[くふう]', options: [{ id: 'a', text: '狭[せま]い部屋[へや]を広[ひろ]く使[つか]うために、家具[かぐ]の配置[はいち]を工夫[くふう]した。' }, { id: 'b', text: '駅[えき]の売店[ばいてん]で新[あたら]しい工夫[くふう]を一[ひと]つ買[か]った。' }, { id: 'c', text: 'きのうは天気[てんき]がとても工夫[くふう]だった。' }, { id: 'd', text: '電車[でんしゃ]が時間[じかん]どおりに工夫[くふう]した。' }], answerId: 'a', explanation: { id: '工夫する berarti mencari akal/cara kreatif untuk memecahkan masalah atau memperbaiki sesuatu.', en: '工夫する means to devise a clever way (arranged furniture creatively to maximize space).' } },
    { id: 'N3F1-S1-Q21', sectionIndex: 0, kind: 'mcq', subSkill: 'word-usage', mondaiLabel: MONDAI_LABELS.wordUsage, prompt: '次[つぎ]の言葉[ことば]の使い方[つかいかた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。', underlinedTarget: 'たまたま', options: [{ id: 'a', text: '旅行先[りょこうさき]で、たまたま大学[だいがく]時代[じだい]の友人[ゆうじん]に会[あ]った。' }, { id: 'b', text: '明日[あした]の会議[かいぎ]にたまたま出席[しゅっせき]する予定[よてい]です。' }, { id: 'c', text: 'このリンゴはたまたま甘[あま]くておいしい。' }, { id: 'd', text: '毎日[まいにち]たまたま七時[しちじ]に起[お]きています。' }], answerId: 'a', explanation: { id: 'たまたま berarti kebetulan tanpa direncanakan (tidak dipakai untuk jadwal/kebiasaan).', en: 'たまたま means by chance / coincidentally.' } },
    { id: 'N3F1-S1-Q22', sectionIndex: 0, kind: 'mcq', subSkill: 'word-usage', mondaiLabel: MONDAI_LABELS.wordUsage, prompt: '次[つぎ]の言葉[ことば]の使い方[つかいかた]として最[もっと]もよいものを一[ひと]つ選[えら]んでください。', underlinedTarget: '調整[ちょうせい]', options: [{ id: 'a', text: '参加者[さんかしゃ]全員[ぜんいん]が出席[しゅっせき]できるよう、会議[かいぎ]の日程[にってい]を調整[ちょうせい]した。' }, { id: 'b', text: 'おなかがすいたので、レストランでカレーを調整[ちょうせい]した。' }, { id: 'c', text: 'きのうの映画[えいが]はとても調整[ちょうせい]で感動[かんどう]した。' }, { id: 'd', text: '雨[あめ]が降[ふ]ってきたので傘[かさ]を調整[ちょうせい]して歩[ある]いた。' }], answerId: 'a', explanation: { id: '日程を調整する berarti menyelaraskan/mengatur jadwal agar cocok semua pihak.', en: '日程を調整する means to coordinate/adjust a schedule.' } },

    // ===== SECTION 2: BUNPOU & DOKKAI (26 Q: 9 Grammar + 4 Star + 4 Cloze + 9 Reading [2 Short + 2 Med + 3 Long + 2 Info]) =====
    { id: 'N3F1-S2-Q01', sectionIndex: 1, kind: 'mcq', subSkill: 'grammar-mcq', grammarObjectiveId: 'G001', mondaiLabel: MONDAI_LABELS.grammarMcq, prompt: 'この曲[きょく]を聞[き]く（　　）、学生[がくせい]時代[じだい]の夏[なつ]を思[おも]い出[だ]す。', options: [{ id: 'a', text: 'たびに' }, { id: 'b', text: 'うちに' }, { id: 'c', text: '最中[さいちゅう]に' }, { id: 'd', text: 'まま' }], answerId: 'a', explanation: { id: '〜たびに menyatakan reaksi yang selalu terulang setiap kali suatu hal terjadi.', en: '〜たびに means “every time I hear this song, I remember...”' } },
    { id: 'N3F1-S2-Q02', sectionIndex: 1, kind: 'mcq', subSkill: 'grammar-mcq', grammarObjectiveId: 'G008', mondaiLabel: MONDAI_LABELS.grammarMcq, prompt: '説明書[せつめいしょ]に書[か]いてある（　　）組[く]み立[た]てたら、うまく動[うご]いた。', options: [{ id: 'a', text: 'とおりに' }, { id: 'b', text: 'かわりに' }, { id: 'c', text: 'せいで' }, { id: 'd', text: 'わりに' }], answerId: 'a', explanation: { id: '〜とおりに berarti "persis sesuai dengan petunjuk yang tertulis".', en: '〜とおりに means “exactly as written in the manual.”' } },
    { id: 'N3F1-S2-Q03', sectionIndex: 1, kind: 'mcq', subSkill: 'grammar-mcq', grammarObjectiveId: 'G021', mondaiLabel: MONDAI_LABELS.grammarMcq, prompt: '甘[あま]いものが嫌[きら]いな（　　）が、健康[けんこう]のために控[ひか]えている。', options: [{ id: 'a', text: 'わけではない' }, { id: 'b', text: 'にちがいない' }, { id: 'c', text: 'べきだ' }, { id: 'd', text: 'ばかりだ' }], answerId: 'a', explanation: { id: '〜わけではない meluruskan anggapan ("bukannya benci makanan manis, melainkan...").', en: '〜わけではない clarifies “it is not that I dislike sweets, but...”' } },
    { id: 'N3F1-S2-Q04', sectionIndex: 1, kind: 'mcq', subSkill: 'grammar-mcq', grammarObjectiveId: 'G022', mondaiLabel: MONDAI_LABELS.grammarMcq, prompt: '忙[いそが]しい時期[じき]は、どうしても睡眠[すいみん]が不足[ふそく]し（　　）だ。', options: [{ id: 'a', text: 'がち' }, { id: 'b', text: 'たて' }, { id: 'c', text: 'だらけ' }, { id: 'd', text: '向き' }], answerId: 'a', explanation: { id: 'Vます-stem + がち menyatakan kecenderungan yang sering terjadi ke arah kurang baik.', en: 'V-stem + がち expresses an undesirable tendency (“tend to lack sleep”).' } },
    { id: 'N3F1-S2-Q05', sectionIndex: 1, kind: 'mcq', subSkill: 'grammar-mcq', grammarObjectiveId: 'G045', mondaiLabel: MONDAI_LABELS.grammarMcq, prompt: 'あんなに毎晩[まいばん]遅[おそ]くまで練習[れんしゅう]していたのだから、彼[かれ]は合格[ごうかく]する（　　）。', options: [{ id: 'a', text: 'にちがいない' }, { id: 'b', text: 'わけがない' }, { id: 'c', text: 'とは限[かぎ]らない' }, { id: 'd', text: 'わけではない' }], answerId: 'a', explanation: { id: '〜にちがいない menyatakan keyakinan kuat pembicara ("pasti lulus").', en: '〜にちがいない expresses strong conviction (“must surely pass”).' } },
    { id: 'N3F1-S2-Q06', sectionIndex: 1, kind: 'mcq', subSkill: 'grammar-mcq', grammarObjectiveId: 'G054', mondaiLabel: MONDAI_LABELS.grammarMcq, prompt: '今朝[けさ]は寝坊[ねぼう]して、朝[あさ]ごはんを食[た]べ（　　）家[いえ]を出[で]た。', options: [{ id: 'a', text: 'ずに' }, { id: 'b', text: 'ないと' }, { id: 'c', text: 'なく' }, { id: 'd', text: 'ないでい' }], answerId: 'a', explanation: { id: 'Vずに (tanpa melakukan V) adalah padanan agak formal dari Vないで.', en: 'Vずに means “without doing V” (left home without eating breakfast).' } },
    { id: 'N3F1-S2-Q07', sectionIndex: 1, kind: 'mcq', subSkill: 'grammar-mcq', grammarObjectiveId: 'G059', mondaiLabel: MONDAI_LABELS.grammarMcq, prompt: 'このカメラは値段[ねだん]が安[やす]い（　　）、写真[しゃしん]がとてもきれいに撮[と]れる。', options: [{ id: 'a', text: 'わりには' }, { id: 'b', text: 'おかげで' }, { id: 'c', text: 'たびに' }, { id: 'd', text: 'ほど' }], answerId: 'a', explanation: { id: '〜わりには berarti "dibandingkan dengan ... ternyata di luar dugaan (murah tapi hasil foto sangat bagus)".', en: '〜わりには means “for its low price, it takes surprisingly great photos.”' } },
    { id: 'N3F1-S2-Q08', sectionIndex: 1, kind: 'mcq', subSkill: 'grammar-mcq', grammarObjectiveId: 'G067', mondaiLabel: MONDAI_LABELS.grammarMcq, prompt: 'この映画[えいが]は、実際[じっさい]にあった出来事[できごと]を（　　）作[つく]られた。', options: [{ id: 'a', text: 'もとに' }, { id: 'b', text: 'はじめ' }, { id: 'c', text: '通[とお]して' }, { id: 'd', text: 'めぐって' }], answerId: 'a', explanation: { id: 'Nをもとに(して) berarti "berdasarkan / diangkat dari...".', en: 'Nをもとに means “based on real events.”' } },
    { id: 'N3F1-S2-Q09', sectionIndex: 1, kind: 'mcq', subSkill: 'grammar-mcq', grammarObjectiveId: 'G078', mondaiLabel: MONDAI_LABELS.grammarMcq, prompt: '山[やま]の高[たか]い所[ところ]へ登[のぼ]る（　　）、気温[きおん]がどんどん下[さ]がってきた。', options: [{ id: 'a', text: 'につれて' }, { id: 'b', text: 'かわりに' }, { id: 'c', text: 'にとって' }, { id: 'd', text: 'ばかりか' }], answerId: 'a', explanation: { id: '〜につれて menyatakan perubahan proporsional yang menyertai perubahan lain ("seiring mendaki makin tinggi, suhu makin turun").', en: '〜につれて expresses proportional change (“as we climbed higher, the temperature dropped”).' } },

    { id: 'N3F1-S2-Q10', sectionIndex: 1, kind: 'star-order', subSkill: 'star-order', grammarObjectiveId: 'G012', mondaiLabel: MONDAI_LABELS.starOrder, prompt: '正しい順番に並べて、★に入るものを選んでください。', starOrder: { before: '体調[たいちょう]を崩[くず]した山田[やまだ]さんの', after: '発表[はっぴょう]することになった。', starSlot: 2 }, options: [{ id: 'a', text: 'かわりに' }, { id: 'b', text: '私[わたし]が' }, { id: 'c', text: '急[きゅう]きょ' }, { id: 'd', text: '会議[かいぎ]で' }], correctOrder: ['a', 'c', 'b', 'd'], answerId: 'b', explanation: { id: 'Urutan: 山田さんの かわりに(a) 急きょ(c) 私が(b★) 会議で(d) 発表することになった.', en: 'Order: かわりに(a) 急きょ(c) 私が(b★) 会議で(d) 発表することになった.' } },
    { id: 'N3F1-S2-Q11', sectionIndex: 1, kind: 'star-order', subSkill: 'star-order', grammarObjectiveId: 'G043', mondaiLabel: MONDAI_LABELS.starOrder, prompt: '正しい順番に並べて、★に入るものを選んでください。', starOrder: { before: '大切[たいせつ]な契約[けいやく]なのだから、', after: 'サインすべきだ。', starSlot: 1 }, options: [{ id: 'a', text: 'よく' }, { id: 'b', text: '内容[ないよう]を' }, { id: 'c', text: '確認[かくにん]してから' }, { id: 'd', text: '最後[さいご]まで' }], correctOrder: ['b', 'd', 'a', 'c'], answerId: 'd', explanation: { id: 'Urutan: 内容を(b) 最後まで(d★) よく(a) 確認してから(c) サインすべきだ.', en: 'Order: 内容を(b) 最後まで(d★) よく(a) 確認してから(c) サインすべきだ.' } },
    { id: 'N3F1-S2-Q12', sectionIndex: 1, kind: 'star-order', subSkill: 'star-order', grammarObjectiveId: 'G014', mondaiLabel: MONDAI_LABELS.starOrder, prompt: '正しい順番に並べて、★に入るものを選んでください。', starOrder: { before: '新[あたら]しい計画[けいかく]', after: '多[おお]くの意見[いけん]が出[だ]された。', starSlot: 2 }, options: [{ id: 'a', text: 'に対[たい]して' }, { id: 'b', text: '住民[じゅうみん]' }, { id: 'c', text: 'から' }, { id: 'd', text: '地域[ちいき]の' }], correctOrder: ['a', 'd', 'b', 'c'], answerId: 'b', explanation: { id: 'Urutan: 新しい計画 に対して(a) 地域の(d) 住民(b★) から(c) 多くの意見が出された.', en: 'Order: に対して(a) 地域の(d) 住民(b★) から(c) 多くの意見が出された.' } },
    { id: 'N3F1-S2-Q13', sectionIndex: 1, kind: 'star-order', subSkill: 'star-order', grammarObjectiveId: 'G071', mondaiLabel: MONDAI_LABELS.starOrder, prompt: '正しい順番に並べて、★に入るものを選んでください。', starOrder: { before: 'この辞書[じしょ]は', after: 'とても使[つか]いやすい。', starSlot: 2 }, options: [{ id: 'a', text: '例文[れいぶん]も' }, { id: 'b', text: '見[み]やすい' }, { id: 'c', text: 'だけでなく' }, { id: 'd', text: '豊富[ほうふ]で' }], correctOrder: ['b', 'c', 'a', 'd'], answerId: 'a', explanation: { id: 'Urutan: 見やすい(b) だけでなく(c) 例文も(a★) 豊富で(d) とても使いやすい.', en: 'Order: 見やすい(b) だけでなく(c) 例文も(a★) 豊富で(d) とても使いやすい.' } },

    { id: 'N3F1-S2-Q14', sectionIndex: 1, kind: 'cloze', subSkill: 'cloze', clozePassageId: 'N3-F01-CLZ1', blankNumber: 1, grammarObjectiveId: 'G007', mondaiLabel: MONDAI_LABELS.cloze, prompt: '【1】に入る最もよいものはどれですか。', options: [{ id: 'a', text: 'つつある' }, { id: 'b', text: 'っぱなしだ' }, { id: 'c', text: 'わけがない' }, { id: 'd', text: 'くせに' }], answerId: 'a', explanation: { id: '変わりつつある menyatakan proses perubahan yang sedang berlangsung secara bertahap.', en: '変わりつつある means “is gradually changing.”' } },
    { id: 'N3F1-S2-Q15', sectionIndex: 1, kind: 'cloze', subSkill: 'cloze', clozePassageId: 'N3-F01-CLZ1', blankNumber: 2, grammarObjectiveId: 'G071', mondaiLabel: MONDAI_LABELS.cloze, prompt: '【2】に入る最もよいものはどれですか。', options: [{ id: 'a', text: 'だけでなく' }, { id: 'b', text: 'のかわりに' }, { id: 'c', text: 'のせいで' }, { id: 'd', text: 'とおりに' }], answerId: 'a', explanation: { id: 'だけでなく〜も多い berarti "tidak hanya peminjam buku, banyak juga yang datang untuk bekerja/belajar".', en: 'だけでなく〜も多い means “not only borrowers, but also many who work/study.”' } },
    { id: 'N3F1-S2-Q16', sectionIndex: 1, kind: 'cloze', subSkill: 'cloze', clozePassageId: 'N3-F01-CLZ1', blankNumber: 3, grammarObjectiveId: 'G057', mondaiLabel: MONDAI_LABELS.cloze, prompt: '【3】に入る最もよいものはどれですか。', options: [{ id: 'a', text: 'ものの' }, { id: 'b', text: 'おかげで' }, { id: 'c', text: 'たびに' }, { id: 'd', text: '最中[さいちゅう]に' }], answerId: 'a', explanation: { id: '意見もあるものの ("meskipun ada pendapat demikian, berkat pembagian zona...").', en: '意見もあるものの (“although there are such concerns, through zoning...”).' } },
    { id: 'N3F1-S2-Q17', sectionIndex: 1, kind: 'cloze', subSkill: 'cloze', clozePassageId: 'N3-F01-CLZ1', blankNumber: 4, grammarObjectiveId: 'G080', mondaiLabel: MONDAI_LABELS.cloze, prompt: '【4】に入る最もよいものはどれですか。', options: [{ id: 'a', text: 'とともに' }, { id: 'b', text: 'わけには' }, { id: 'c', text: 'だらけで' }, { id: 'd', text: 'ばかりに' }], answerId: 'a', explanation: { id: '時代の変化とともに berarti "seiring dengan perubahan zaman".', en: '時代の変化とともに means “together with changing times.”' } },

    { id: 'N3F1-S2-Q18', sectionIndex: 1, kind: 'reading', subSkill: 'reading-short', readingPassageId: 'N3-F01-RD1', mondaiLabel: MONDAI_LABELS.readingShort, prompt: 'このお知らせの内容[ないよう]と合[あ]っているものはどれか。', options: [{ id: 'a', text: '点検[てんけん]中[ちゅう]も一階[いっかい]から三階[さんがい]まではエレベーターが動[うご]く' }, { id: 'b', text: '点検[てんけん]が早[はや]く終[お]われば、正午[しょうご]前[まえ]でもエレベーターが動[うご]く' }, { id: 'c', text: '作業[さぎょう]中[ちゅう]は非常[ひじょう]階段[かいだん]も通[とお]れない' }, { id: 'd', text: '点検[てんけん]は午後[ごご]二時[にじ]まで行[おこな]われる' }], answerId: 'b', evidenceSentenceIds: ['s3'], explanation: { id: 'Kalimat s3 menyebut jika inspeksi selesai lebih cepat, operasional dibuka kembali begitu pengecekan selesai.', en: 'Sentence s3 notes elevator service resumes as soon as early inspection finishes.' } },
    { id: 'N3F1-S2-Q19', sectionIndex: 1, kind: 'reading', subSkill: 'reading-short', readingPassageId: 'N3-F01-RD2', mondaiLabel: MONDAI_LABELS.readingShort, prompt: '佐藤[さとう]さんが7月[がつ]1日[ついたち]までにしなければならないことは何[なに]か。', options: [{ id: 'a', text: 'インターンシップの応募[おうぼ]書類[しょるい]を郵送[ゆうそう]する' }, { id: 'b', text: 'オンライン面談[めんだん]のURLを人事部[じんじぶ]へ送[おく]る' }, { id: 'c', text: '都合[つごう]のよい面談[めんだん]日程[にってい]をメールで返信[へんしん]する' }, { id: 'd', text: '会社[かいしゃ]へ直接[ちょくせつ]行[い]って面談[めんだん]を受[う]ける' }], answerId: 'c', evidenceSentenceIds: ['s2', 's3'], explanation: { id: 'HR meminta Sato membalas email paling lambat 1 Juli untuk memilih salah satu dari dua jadwal wawancara.', en: 'HR asks Sato to reply by July 1 with his preferred interview time.' } },
    { id: 'N3F1-S2-Q20', sectionIndex: 1, kind: 'reading', subSkill: 'reading-medium', readingPassageId: 'N3-F01-RD3', mondaiLabel: MONDAI_LABELS.readingMedium, prompt: '服[ふく]の交換会[こうかんかい]のルールとして正[ただ]しいものはどれか。', options: [{ id: 'a', text: '服[ふく]を持[も]っていかなくても五着[ごちゃく]まで無料[むりょう]でもらえる' }, { id: 'b', text: '持参[じさん]した服[ふく]の枚数[まいすう]と同[おな]じ数[かず]だけ会場[かいじょう]の服[ふく]を持[も]ち帰[かえ]れる' }, { id: 'c', text: '新品[しんぴん]のタグがついた服[ふく]しか交換[こうかん]できない' }, { id: 'd', text: '一着[いっちゃく]につき千円[せんえん]の参加費[さんかひ]がかかる' }], answerId: 'b', evidenceSentenceIds: ['s3'], explanation: { id: 'Peserta membawa hingga 5 potong baju bersih dan boleh membawa pulang sesuai jumlah yang dibawa.', en: 'Participants can take home the exact number of garments they brought (up to five).' } },
    { id: 'N3F1-S2-Q21', sectionIndex: 1, kind: 'reading', subSkill: 'reading-medium', readingPassageId: 'N3-F01-RD3', mondaiLabel: MONDAI_LABELS.readingMedium, prompt: '参加者[さんかしゃ]がこのイベントを喜[よろこ]んでいる点[てん]に含[ふく]まれるのはどれか。', options: [{ id: 'a', text: '高[たか]く売[う]ってお金[かね]を稼[かせ]げること' }, { id: 'b', text: '次[つぎ]に着[き]てくれる人[ひと]の顔[かお]が見[み]えること' }, { id: 'c', text: '有名[ゆうめい]デザイナーに服[ふく]を直[なお]してもらえること' }, { id: 'd', text: '自宅[じたく]まで宅配[たくはい]で届[とど]けてもらえること' }], answerId: 'b', evidenceSentenceIds: ['s4'], explanation: { id: 'Kalimat s4 menyebut peserta senang dapat melihat langsung wajah orang yang akan memakai baju mereka berikutnya.', en: 'Sentence s4 highlights the joy of seeing who will wear their clothes next.' } },
    { id: 'N3F1-S2-Q22', sectionIndex: 1, kind: 'reading', subSkill: 'reading-long', readingPassageId: 'N3-F01-RD4', mondaiLabel: MONDAI_LABELS.readingLong, prompt: '小[ちい]さなミスを隠[かく]したままにすると、どのような危険[きけん]があると書[か]かれているか。', options: [{ id: 'a', text: '仕事[しごと]のスピードが速[はや]くなりすぎる' }, { id: 'b', text: '後[のち]に取[と]り返[かえ]しのつかない大[おお]きな問題[もんだい]に発展[はってん]することがある' }, { id: 'c', text: '毎月[まいつき]の共有会[きょうゆうかい]に参加[さんか]できなくなる' }, { id: 'd', text: '製品[せいひん]の価格[かかく]が下[さ]がってしまう' }], answerId: 'b', evidenceSentenceIds: ['s2'], explanation: { id: 'Kalimat s2 menyatakan menyembunyikan kesalahan kecil kerap berkembang menjadi masalah besar yang tak bisa diperbaiki.', en: 'Sentence s2 notes hidden minor mistakes often grow into major irreversible problems.' } },
    { id: 'N3F1-S2-Q23', sectionIndex: 1, kind: 'reading', subSkill: 'reading-long', readingPassageId: 'N3-F01-RD4', mondaiLabel: MONDAI_LABELS.readingLong, prompt: 'ある製造[せいぞう]企業[きぎょう]の「ひやり体験[たいけん]共有会[きょうゆうかい]」で徹底[てってい]されているルールは何[なに]か。', options: [{ id: 'a', text: 'ミスをした社員[しゃいん]に反省文[はんせいぶん]を書[か]かせること' }, { id: 'b', text: '誰[だれ]も個人[こじん]を責[せ]めないこと' }, { id: 'c', text: '管理職[かんりしょく]だけが発表[はっぴょう]すること' }, { id: 'd', text: '重大[じゅうだい]な事故[じこ]だけを報告[ほうこく]すること' }], answerId: 'b', evidenceSentenceIds: ['s4'], explanation: { id: 'Kalimat s4 menekankan aturan ketat bahwa tidak seorang pun boleh menyalahkan individu (誰も個人を責めない).', en: 'Sentence s4 states the strict rule is that nobody blames individuals.' } },
    { id: 'N3F1-S2-Q24', sectionIndex: 1, kind: 'reading', subSkill: 'reading-long', readingPassageId: 'N3-F01-RD4', mondaiLabel: MONDAI_LABELS.readingLong, prompt: '筆者[ひっしゃ]の主張[しゅちょう]に最[もっと]も近[ちか]いものはどれか。', options: [{ id: 'a', text: '厳[きび]しい罰則[ばっそく]を作[つく]ればミスはゼロにできる' }, { id: 'b', text: 'ミスを早[はや]めに共有[きょうゆう]し、組織[そしき]の学[まな]びに生[い]かせる環境[かんきょう]が大切[たいせつ]だ' }, { id: 'c', text: '小さなミスならわざわざ報告[ほうこく]する必要[ひつよう]はない' }, { id: 'd', text: '製造業[せいぞうぎょう]以外[いがい]では共有会[きょうゆうかい]は意味[いみ]がない' }], answerId: 'b', evidenceSentenceIds: ['s6'], explanation: { id: 'Kalimat penutup menegaskan pentingnya budaya berbagi kesalahan secara dini demi pembelajaran organisasi.', en: 'The closing sentence stresses fostering a culture where early sharing turns errors into team learning.' } },
    { id: 'N3F1-S2-Q25', sectionIndex: 1, kind: 'reading', subSkill: 'reading-info', readingPassageId: 'N3-F01-RD5', mondaiLabel: MONDAI_LABELS.readingInfoN3, prompt: '大学生[だいがくせい]の健太[けんた]さんが前売[まえう]り券[けん]を買[か]い、音声[おんせい]ガイドも借[か]りる場合[ばあい]、合計[ごうけい]いくらかかるか。', options: [{ id: 'a', text: '1,200円[えん]' }, { id: 'b', text: '1,300円[えん]' }, { id: 'c', text: '1,400円[えん]' }, { id: 'd', text: '1,600円[えん]' }], answerId: 'b', evidenceSentenceIds: ['r2', 'n2'], explanation: { id: 'Tiket prajual mahasiswa 800 yen + panduan audio 600 yen − diskon 100 yen untuk pemegang tiket prajual = 1.300 yen.', en: 'University advance ticket 800 + audio guide 600 − 100 advance discount = 1,300 yen.' } },
    { id: 'N3F1-S2-Q26', sectionIndex: 1, kind: 'reading', subSkill: 'reading-info', readingPassageId: 'N3-F01-RD5', mondaiLabel: MONDAI_LABELS.readingInfoN3, prompt: '金曜日[きんようび]に仕事[しごと]を終[お]えてから行[い]く場合[ばあい]、何時[なんじ]までに美術館[びじゅつかん]に入[はい]らなければならないか。', options: [{ id: 'a', text: '17:00' }, { id: 'b', text: '17:30' }, { id: 'c', text: '19:30' }, { id: 'd', text: '20:00' }], answerId: 'c', evidenceSentenceIds: ['n1'], explanation: { id: 'Hari Jumat tutup pukul 20:00, dan masuk terakhir adalah 30 menit sebelumnya (19:30).', en: 'Fridays close at 20:00 with last entry 30 minutes prior (19:30).' } },

    // ===== SECTION 3: CHOUKAI (16 Q: 4 Task + 3 Point + 3 Gist + 3 Utterance + 3 Response) =====
    {
      id: 'N3F1-S3-Q01', sectionIndex: 2, kind: 'listening', subSkill: 'listening-task', mondaiLabel: MONDAI_LABELS.listeningTask,
      prompt: '女[おんな]の人[ひと]は会場[かいじょう]で、まず何[なに]を準備[じゅんび]しますか。',
      options: [
        { id: 'a', text: '机[つくえ]といすを並[なら]べる', visualId: 'table-setup' },
        { id: 'b', text: 'パンフレットを束[たば]ねる', visualId: 'brochure-stack' },
        { id: 'c', text: '名札[なふだ]を並[なら]べる', visualId: 'name-badge' },
        { id: 'd', text: '入口[いりぐち]の看板[かんばん]を出[だ]す', visualId: 'entrance-sign' },
      ],
      answerId: 'c', evidenceTurnIds: ['t3'],
      explanation: { id: 'Meja dan brosur sudah beres, papan pintu dipasang nanti; wanita diminta menata tanda nama peserta (名札) di meja resepsionis terlebih dahulu.', en: 'Tables and brochures are done and the sign goes out later; she is asked to arrange the name badges first.' },
      listening: {
        mondai: 'task', glossary: [{ term: '名札', reading: 'なふだ', meaning: { id: 'tanda nama (name badge)', en: 'name badge' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: 'セミナー会場[かいじょう]で男[おとこ]の人[ひと]と女[おんな]の人[ひと]が準備[じゅんび]をしています。女[おんな]の人[ひと]はまず何[なに]をしますか。', translation: { id: 'Di aula seminar, pria dan wanita sedang bersiap. Apa yang pertama kali dilakukan wanita?', en: 'At a seminar hall, a man and woman are setting up. What will the woman do first?' } },
          { id: 't2', role: 'female', section: 'dialogue', text: '机[つくえ]といすは並[なら]び終[お]わりましたね。パンフレットを配[くば]りましょうか。', translation: { id: 'Meja dan kursi sudah selesai ditata ya. Perlu saya susun brosurnya?', en: 'Tables and chairs are set up. Shall I stack the brochures?' } },
          { id: 't3', role: 'male', section: 'dialogue', text: 'パンフレットはもう机[つくえ]に置[お]いたよ。入口[いりぐち]の看板[かんばん]は開場[かいじょう]直前[ちょくぜん]でいいから、まず受付[うけつけ]に名札[なふだ]を五十音順[ごじゅうおんじゅん]で並[なら]べてくれる？', translation: { id: 'Brosur sudah ditaruh di meja. Papan pintu nanti saja menjelang buka, jadi tolong tata tanda nama sesuai urutan abjad di meja resepsionis dulu ya.', en: 'Brochures are already on the desks and the entrance sign can wait. First, could you lay out the name badges alphabetically at reception?' } },
          { id: 't4', role: 'narrator', section: 'question', text: '女[おんな]の人[ひと]はまず何[なに]をしますか。', translation: { id: 'Apa yang pertama kali dilakukan wanita?', en: 'What will the woman do first?' } },
        ],
      },
    },
    {
      id: 'N3F1-S3-Q02', sectionIndex: 2, kind: 'listening', subSkill: 'listening-task', mondaiLabel: MONDAI_LABELS.listeningTask,
      prompt: '女[おんな]の人[ひと]は陶芸[とうげい]教室[きょうしつ]の参加費[さんかひ]をどうやって払[はら]いますか。',
      options: [
        { id: 'a', text: '事前[じぜん]に銀行[ぎんこう]振込[ふりこみ]', visualId: 'bank-transfer' },
        { id: 'b', text: '当日[とうじつ]に受付[うけつけ]で現金[げんきん]', visualId: 'cash-counter' },
        { id: 'c', text: '申込書[もうしこみしょ]と身分証[みぶんしょう]だけ出[だ]す', visualId: 'form-id-card' },
        { id: 'd', text: '道具[どうぐ]を買[か]って持参[じさん]する', visualId: 'pottery-tools' },
      ],
      answerId: 'b', evidenceTurnIds: ['t3'],
      explanation: { id: 'Staf menjelaskan tidak perlu transfer bank sebelumnya; biaya dibayar tunai di loket resepsionis pada hari pelaksanaan.', en: 'Staff explains no advance bank transfer is needed; pay cash at the reception counter on the day.' },
      listening: {
        mondai: 'task', glossary: [{ term: '銀行振込', reading: 'ぎんこうふりこみ', meaning: { id: 'transfer bank', en: 'bank transfer' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '女[おんな]の人[ひと]が陶芸[とうげい]教室[きょうしつ]に電話[でんわ]しています。女[おんな]の人[ひと]は参加費[さんかひ]をどうやって払[はら]いますか。', translation: { id: 'Wanita menelepon kelas tembikar. Bagaimana ia membayar biaya pendaftaran?', en: 'A woman calls a pottery workshop. How will she pay the fee?' } },
          { id: 't2', role: 'female', section: 'dialogue', text: '今度[こんど]の日曜日[にちようび]の体験[たいけん]コースに申[もう]し込[こ]んだんですが、参加費[さんかひ]は事前[じぜん]に銀行[ぎんこう]振込[ふりこみ]ですか。', translation: { id: 'Saya mendaftar kursus percobaan Minggu ini, apakah biayanya lewat transfer bank sebelumnya?', en: 'I signed up for Sunday’s trial workshop—do I pay by bank transfer beforehand?' } },
          { id: 't3', role: 'male', section: 'dialogue', text: 'いいえ、道具[どうぐ]もこちらでご用意[ようい]しますし、参加費[さんかひ]は当日[とうじつ]受付[うけつけ]にて現金[げんきん]でお支払[しはら]いください。', translation: { id: 'Tidak, peralatan kami siapkan dan biaya cukup dibayar tunai di loket pada hari-H.', en: 'No, tools are provided and you simply pay cash at the reception counter on the day.' } },
          { id: 't4', role: 'narrator', section: 'question', text: '女[おんな]の人[ひと]は参加費[さんかひ]をどうやって払[はら]いますか。', translation: { id: 'Bagaimana wanita membayar biaya kelas?', en: 'How will the woman pay the workshop fee?' } },
        ],
      },
    },
    {
      id: 'N3F1-S3-Q03', sectionIndex: 2, kind: 'listening', subSkill: 'listening-task', mondaiLabel: MONDAI_LABELS.listeningTask,
      prompt: '男[おとこ]の人[ひと]は会議[かいぎ]の日程[にってい]変更[へんこう]について、まず誰[だれ]に連絡[れんらく]しますか。',
      options: [
        { id: 'a', text: '取引先[とりひきさき]の担当者[たんとうしゃ]', visualId: 'client-call' },
        { id: 'b', text: '会議室[かいぎしつ]の予約[よやく]係[がかり]', visualId: 'room-booking' },
        { id: 'c', text: '営業[えいぎょう]部長[ぶちょう]', visualId: 'sales-manager' },
        { id: 'd', text: '開発[かいはつ]チームの担当者[たんとうしゃ]', visualId: 'engineer-schedule' },
      ],
      answerId: 'd', evidenceTurnIds: ['t3'],
      explanation: { id: 'Sebelum menelepon klien, rekan kerja menyarankan mengecek jadwal insinyur tim pengembangan (開発チーム) terlebih dulu.', en: 'Before calling the client, his coworker advises checking the development team engineer’s schedule first.' },
      listening: {
        mondai: 'task', glossary: [{ term: '日程変更', reading: 'にっていへんこう', meaning: { id: 'perubahan jadwal', en: 'rescheduling' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '会社[かいしゃ]で男[おとこ]の人[ひと]と女[おんな]の人[ひと]が話[はな]しています。男[おとこ]の人[ひと]はまず誰[だれ]に連絡[れんらく]しますか。', translation: { id: 'Di kantor pria dan wanita berbicara. Siapa yang pertama kali dihubungi pria?', en: 'At work, a man and woman talk. Who will the man contact first?' } },
          { id: 't2', role: 'male', section: 'dialogue', text: '来週[らいしゅう]の打[う]ち合[あ]わせ、営業[えいぎょう]部長[ぶちょう]が急[きゅう]に出張[しゅっちょう]になったんだ。すぐ取引先[とりひきさき]に電話[でんわ]しようか。', translation: { id: 'Rapat minggu depan, kepala penjualan mendadak dinas. Langsung kutelepon klien?', en: 'The sales manager got a sudden business trip for next week’s meeting. Should I call the client right away?' } },
          { id: 't3', role: 'female', section: 'dialogue', text: '代[か]わりの候補日[こうほび]を出[だ]せるように、先[さき]に開発[かいはつ]チームの担当者[たんとうしゃ]の予定[よてい]を確[たし]かめた方[ほう]がいいよ。会議室[かいぎしつ]はその後[あと]で押[お]さえれば大丈夫[だいじょうぶ]。', translation: { id: 'Supaya bisa ajukan tanggal pengganti, cek dulu jadwal penanggung jawab tim pengembang. Ruang rapat bisa dipesan belakangan.', en: 'Check the development engineer’s schedule first so you can propose alternative dates; we can book the room afterward.' } },
          { id: 't4', role: 'narrator', section: 'question', text: '男[おとこ]の人[ひと]はまず誰[だれ]に連絡[れんらく]しますか。', translation: { id: 'Siapa yang pertama kali dihubungi pria?', en: 'Who will the man contact first?' } },
        ],
      },
    },
    {
      id: 'N3F1-S3-Q04', sectionIndex: 2, kind: 'listening', subSkill: 'listening-task', mondaiLabel: MONDAI_LABELS.listeningTask,
      prompt: '会場[かいじょう]の机[つくえ]はどの形[かたち]に並[なら]べますか。',
      options: [
        { id: 'a', text: 'スクール形式[けいしき]（縦[たて]並び）', visualId: 'hall-rows' },
        { id: 'b', text: '島型[しまがた]（グループ）', visualId: 'hall-island' },
        { id: 'c', text: 'コの字[じ]型[がた]', visualId: 'hall-u-shape' },
        { id: 'd', text: '円形[えんけい]（丸[まる]く囲[かこ]む）', visualId: 'hall-circle' },
      ],
      answerId: 'b', evidenceTurnIds: ['t3'],
      explanation: { id: 'Karena sesi utama kali ini adalah diskusi kelompok kecil, panitia memilih susunan pulau/kelompok (島型).', en: 'Because the main activity is small-group discussion, they choose island clusters (島型).' },
      listening: {
        mondai: 'task', glossary: [{ term: '島型', reading: 'しまがた', meaning: { id: 'susunan kelompok / pulau', en: 'island / cluster layout' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '研修[けんしゅう]の担当[たんとう]者[しゃ]が会場[かいじょう]の机[つくえ]の並[なら]べ方[かた]を相談[そうだん]しています。机[つくえ]はどの形[かたち]に並[なら]べますか。', translation: { id: 'Panitia pelatihan membahas tata letak meja. Bentuk apa yang dipilih?', en: 'Training organizers discuss table layout. Which shape will they arrange?' } },
          { id: 't2', role: 'male', section: 'dialogue', text: 'いつもどおり、前[まえ]を向[む]く縦[たて]並[なら]びでいいですか。', translation: { id: 'Seperti biasa, berbaris menghadap depan saja?', en: 'Shall we use regular forward-facing rows as usual?' } },
          { id: 't3', role: 'female', section: 'dialogue', text: '今回[こんかい]は四人[よにん]ずつのグループワークが中心[ちゅうしん]なので、話[はな]しやすい島型[しまがた]にしてください。', translation: { id: 'Kali ini fokusnya kerja kelompok berempat, jadi tolong atur model pulau/kelompok agar mudah berdiskusi.', en: 'This session centers on 4-person group work, so please set up island clusters for easy discussion.' } },
          { id: 't4', role: 'narrator', section: 'question', text: '机[つくえ]はどの形[かたち]に並[なら]べますか。', translation: { id: 'Bentuk susunan meja apa yang dipilih?', en: 'Which layout will they use?' } },
        ],
      },
    },

    {
      id: 'N3F1-S3-Q05', sectionIndex: 2, kind: 'listening', subSkill: 'listening-point', mondaiLabel: MONDAI_LABELS.listeningPoint,
      prompt: '男[おとこ]の学生[がくせい]はどうしてアルバイト先[さき]を変[か]えることにしましたか。',
      options: [{ id: 'a', text: '時給[じきゅう]が低[ひく]かったから' }, { id: 'b', text: '店長[てんちょう]と合[あ]わなかったから' }, { id: 'c', text: '授業[じゅぎょう]のスケジュールと合[あ]わなくなったから' }, { id: 'd', text: '店[みせ]が閉店[へいてん]することになったから' }],
      answerId: 'c', evidenceTurnIds: ['t3'],
      explanation: { id: 'Suasana kerja dan gajinya baik, tetapi semester baru jadwal praktikum malam bentrok dengan shift kerjanya.', en: 'The pay and workplace are great, but his new semester evening labs conflict with his shifts.' },
      listening: {
        mondai: 'point', glossary: [{ term: 'シフト', reading: 'シフト', meaning: { id: 'jadwal giliran kerja', en: 'work shift' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '大学[だいがく]で男[おとこ]の学生[がくせい]と女[おんな]の学生[がくせい]が話[はな]しています。男[おとこ]の学生[がくせい]はどうしてバイトを変[か]えますか。', translation: { id: 'Di kampus dua mahasiswa berbicara. Mengapa mahasiswa pria pindah kerja paruh waktu?', en: 'On campus two students talk. Why is the male student changing part-time jobs?' } },
          { id: 't2', role: 'female', section: 'dialogue', text: 'レストランのバイト、辞[や]めるんだって？時給[じきゅう]もいいって言[い]ってたのに。', translation: { id: 'Katanya mau berhenti kerja di restoran? Padahal gajinya bagus.', en: 'You are quitting the restaurant job? Even though you said the pay was good?' } },
          { id: 't3', role: 'male', section: 'dialogue', text: 'うん、店長[てんちょう]も優[やさ]しいし続[つづ]けたかったんだけど、今学期[こんがっき]から夕方[ゆうがた]の実験[じっけん]が増[ふ]えて、シフトに入[はい]れなくなっちゃってね。', translation: { id: 'Iya, manajernya baik dan aku ingin lanjut, tapi semester ini praktikum sore bertambah sehingga tak bisa masuk shift.', en: 'Yes, the manager is kind and I wanted to stay, but evening lab classes increased this term so I cannot fit the shifts.' } },
          { id: 't4', role: 'narrator', section: 'question', text: '男[おとこ]の学生[がくせい]はどうしてアルバイト先[さき]を変[か]えますか。', translation: { id: 'Mengapa mahasiswa pria pindah kerja paruh waktu?', en: 'Why is the male student changing jobs?' } },
        ],
      },
    },
    {
      id: 'N3F1-S3-Q06', sectionIndex: 2, kind: 'listening', subSkill: 'listening-point', mondaiLabel: MONDAI_LABELS.listeningPoint,
      prompt: '新[あたら]しいスマートフォンを選[えら]ぶとき、女[おんな]の人[ひと]が一番[いちばん]重視[じゅうし]していることは何[なに]ですか。',
      options: [{ id: 'a', text: '画面[がめん]の大[おお]きさ' }, { id: 'b', text: 'バッテリーの持[も]ちの良[よ]さ' }, { id: 'c', text: '本体[ほんたい]の色[いろ]のデザイン' }, { id: 'd', text: 'カメラのレンズの数[かず]' }],
      answerId: 'b', evidenceTurnIds: ['t3'],
      explanation: { id: 'Ia sering dinas luar sehingga yang paling utama adalah daya tahan baterai seharian penuh (バッテリーが一日中持つこと).', en: 'Because she is often out on business, all-day battery life is her top priority.' },
      listening: {
        mondai: 'point', glossary: [{ term: '重視する', reading: 'じゅうしする', meaning: { id: 'memprioritaskan / mengutamakan', en: 'to prioritize' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '家電[かでん]量販店[りょうはんてん]で女[おんな]の人[ひと]が店員[てんいん]と話[はな]しています。女[おんな]の人[ひと]が一番[いちばん]重視[じゅうし]していることは何[なに]ですか。', translation: { id: 'Di toko elektronik wanita berbicara dengan staf. Apa yang paling ia prioritaskan?', en: 'At an electronics store a woman talks to a clerk. What does she prioritize most?' } },
          { id: 't2', role: 'male', section: 'dialogue', text: 'こちらの最新[さいしん]機種[きしゅ]はカメラ性能[せいのう]がとても高[たか]く、画面[がめん]も大[おお]きいですよ。', translation: { id: 'Model terbaru ini kameranya sangat canggih dan layarnya lebar.', en: 'This latest model has an excellent camera and large screen.' } },
          { id: 't3', role: 'female', section: 'dialogue', text: '写真[しゃしん]はあまり撮[と]らないんです。外回[そとまわ]りの仕事[しごと]が多[おお]いので、何[なに]よりバッテリーが一日中[いちにちじゅう]しっかり持[も]つものがいいです。', translation: { id: 'Saya jarang memotret. Karena sering kerja lapangan, yang terpenting baterainya tahan kuat seharian penuh.', en: 'I rarely take photos. I am out on client visits a lot, so above all I need a battery that easily lasts all day.' } },
          { id: 't4', role: 'narrator', section: 'question', text: '女[おんな]の人[ひと]が一番[いちばん]重視[じゅうし]していることは何[なに]ですか。', translation: { id: 'Apa yang paling diprioritaskan wanita?', en: 'What does the woman prioritize most?' } },
        ],
      },
    },
    {
      id: 'N3F1-S3-Q07', sectionIndex: 2, kind: 'listening', subSkill: 'listening-point', mondaiLabel: MONDAI_LABELS.listeningPoint,
      prompt: '図書館[としょかん]の特別[とくべつ]講演会[こうえんかい]に参加[さんか]するには、何[なに]が必要[ひつよう]ですか。',
      options: [{ id: 'a', text: '参加費[さんかひ]千円[せんえん]を当日[とうじつ]払[はら]うこと' }, { id: 'b', text: 'ウェブサイトで事前[じぜん]に予約[よやく]すること' }, { id: 'c', text: '市内[しない]在住[ざいじゅう]の証明書[しょうめいしょ]を持[も]ってくること' }, { id: 'd', text: '著者[ちょしゃ]の本[ほん]を会場[かいじょう]で買[か]うこと' }],
      answerId: 'b', evidenceTurnIds: ['t2'],
      explanation: { id: 'Acara gratis dan terbuka untuk siapa saja, tetapi wajib reservasi dulu lewat situs web perpustakaan.', en: 'Admission is free and open to all, but advance registration on the website is required.' },
      listening: {
        mondai: 'point', glossary: [{ term: '事前予約', reading: 'じぜんよやく', meaning: { id: 'reservasi sebelumnya', en: 'advance booking' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '図書館[としょかん]の館内[かんない]放送[ほうそう]を聞[き]いています。講演会[こうえんかい]に参加[さんか]するには何[なに]が必要[ひつよう]ですか。', translation: { id: 'Dengarkan pengumuman perpustakaan. Apa syarat mengikuti seminar?', en: 'Listen to the library announcement. What is needed to attend the lecture?' } },
          { id: 't2', role: 'female', section: 'dialogue', text: '来月[らいげつ]十日[とおか]の作家[さっか]講演会[こうえんかい]は、参加費[さんかひ]無料[むりょう]でどなたでもご参加[さんか]いただけます。ただし、席数[せきすう]に限[かぎ]りがございますので、図書館[としょかん]のウェブサイトから事前[じぜん]にご予約[よやく]ください。', translation: { id: 'Seminar penulis tanggal 10 bulan depan gratis dan terbuka untuk umum. Namun kursi terbatas, jadi harap reservasi sebelumnya melalui situs web perpustakaan.', en: 'Next month’s author talk on the 10th is free and open to everyone, but seating is limited, so please reserve in advance via our website.' } },
          { id: 't3', role: 'narrator', section: 'question', text: '講演会[こうえんかい]に参加[さんか]するには何[なに]が必要[ひつよう]ですか。', translation: { id: 'Apa syarat mengikuti seminar?', en: 'What is required to attend the lecture?' } },
        ],
      },
    },

    // --- Mondai 3: Gist (3 Q, audioOnlyQuestion + audioOnlyOptions) ---
    {
      id: 'N3F1-S3-Q08', sectionIndex: 2, kind: 'listening', subSkill: 'listening-gist', mondaiLabel: MONDAI_LABELS.listeningGist,
      prompt: '店[みせ]の店長[てんちょう]は何[なに]について説明[せつめい]していますか。',
      options: [{ id: 'a', text: '新[あたら]しいメニューの価格[かかく]改定[かいてい]' }, { id: 'b', text: 'マイボトル持参[じさん]による割引[わりびき]サービス' }, { id: 'c', text: '新店舗[しんてんぽ]のオープン日程[にってい]' }, { id: 'd', text: 'アルバイトスタッフの募集[ぼしゅう]条件[じょうけん]' }],
      answerId: 'b', evidenceTurnIds: ['t2', 't3'],
      explanation: { id: 'Manajer kafe menjelaskan program pengurangan gelas plastik dengan diskon 50 yen bagi pelanggan yang membawa tumbler sendiri (マイボトル).', en: 'The cafe manager explains a 50-yen discount program for customers who bring reusable bottles.' },
      listening: {
        mondai: 'gist', audioOnlyQuestion: true, audioOnlyOptions: true,
        glossary: [{ term: 'マイボトル', reading: 'マイボトル', meaning: { id: 'botol minum pribadi / tumbler', en: 'reusable personal bottle' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: 'カフェの店長[てんちょう]がインタビューで話[はな]しています。', translation: { id: 'Manajer kafe berbicara dalam sebuah wawancara.', en: 'A cafe manager speaks in an interview.' } },
          { id: 't2', role: 'male', section: 'dialogue', text: '当店[とうてん]ではプラスチックごみを減[へ]らすため、先月[せんげつ]からマイボトルを持[も]ってきてくださったお客[きゃく]さまに、飲[の]み物[もの]を五十円[ごじゅうえん]引[び]きにする取[と]り組[く]みを始[はじ]めました。', translation: { id: 'Untuk mengurangi sampah plastik, sejak bulan lalu kami memberi diskon 50 yen bagi pelanggan yang membawa botol minum sendiri.', en: 'To reduce plastic waste, last month we started offering 50 yen off drinks when customers bring their own bottles.' } },
          { id: 't3', role: 'male', section: 'dialogue', text: '思[おも]った以上[いじょう]に好評[こうひょう]で、毎日[まいにち]通[かよ]う常連[じょうれん]さんの多[おお]くが利用[りよう]してくださっています。', translation: { id: 'Sambutannya di luar dugaan sangat baik, banyak pelanggan tetap yang memanfaatkannya setiap hari.', en: 'It has been even more popular than expected, with many regulars using it daily.' } },
          { id: 't4', role: 'narrator', section: 'question', text: '店長[てんちょう]は何[なに]について説明[せつめい]していますか。', translation: { id: 'Tentang apakah manajer kafe menjelaskan?', en: 'What is the cafe manager explaining?' } },
        ],
      },
    },
    {
      id: 'N3F1-S3-Q09', sectionIndex: 2, kind: 'listening', subSkill: 'listening-gist', mondaiLabel: MONDAI_LABELS.listeningGist,
      prompt: '先生[せんせい]が学生[がくせい]たちに伝[つた]えたいテーマは何[なに]ですか。',
      options: [{ id: 'a', text: '辞書[じしょ]を使[つか]わずに新聞[しんぶん]を読[よ]む禁止[きんし]事項[じこう]' }, { id: 'b', text: '語学[ごがく]学習[がくしゅう]では完璧[かんぺき]を目指[めざ]さず声[こえ]に出[だ]すことが大切[たいせつ]だ' }, { id: 'c', text: '文法[ぶんぽう]の試験[しけん]対策[たいさく]だけで十分[じゅうぶん]だ' }, { id: 'd', text: '留学[りゅうがく]しないと外国語[がいこくご]は話[はな]せない' }],
      answerId: 'b', evidenceTurnIds: ['t2', 't3'],
      explanation: { id: 'Guru menekankan agar tidak takut membuat kesalahan tata bahasa dan membiasakan diri berbicara lantang setiap hari.', en: 'The teacher stresses not fearing mistakes and practicing speaking aloud consistently.' },
      listening: {
        mondai: 'gist', audioOnlyQuestion: true, audioOnlyOptions: true,
        glossary: [{ term: '完璧', reading: 'かんぺき', meaning: { id: 'sempurna', en: 'perfection' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '語学[ごがく]の授業[じゅぎょう]で先生[せんせい]が話[はな]しています。', translation: { id: 'Di kelas bahasa, seorang guru berbicara.', en: 'A teacher speaks in a language class.' } },
          { id: 't2', role: 'female', section: 'dialogue', text: '外国語[がいこくご]を話[はな]すとき、「間違[まちが]えたら恥[は]ずかしい」と思[おも]って口[くち]を閉[と]じてしまう人[ひと]が多[おお]いですよね。でも、最初[さいしょ]から完璧[かんぺき]に話[はな]せる人[ひと]はいません。', translation: { id: 'Saat berbicara bahasa asing, banyak orang terdiam karena malu salah. Padahal tidak ada yang langsung sempurna sejak awal.', en: 'Many learners stay quiet out of embarrassment over mistakes, yet nobody speaks perfectly from the start.' } },
          { id: 't3', role: 'female', section: 'dialogue', text: '短[みじか]い一言[ひとこと]でもいいので、毎日[まいにち]声[こえ]に出[だ]して使[つか]うことで自然[しぜん]に身[み]についていきます。', translation: { id: 'Walau hanya satu kalimat pendek, mengucapkan dan menggunakannya tiap hari akan membuatnya melekat secara alami.', en: 'Even one short phrase spoken aloud daily helps it sink in naturally.' } },
          { id: 't4', role: 'narrator', section: 'question', text: '先生[せんせい]が伝[つた]えたいことは何[なに]ですか。', translation: { id: 'Apa pesan utama guru tersebut?', en: 'What is the teacher’s main message?' } },
        ],
      },
    },
    {
      id: 'N3F1-S3-Q10', sectionIndex: 2, kind: 'listening', subSkill: 'listening-gist', mondaiLabel: MONDAI_LABELS.listeningGist,
      prompt: 'ニュースはどんな問題[もんだい]とその対策[たいさく]を報[ほう]じていますか。',
      options: [{ id: 'a', text: '夏[なつ]の電力[でんりょく]不足[ぶそく]と節電[せつでん]キャンペーン' }, { id: 'b', text: '観光地[かんこうち]の混雑[こんざつ]と事前[じぜん]予約制[よやくせい]の導入[どうにゅう]' }, { id: 'c', text: '新[あたら]しい高速[こうそく]道路[どうろ]の建設[けんせつ]中止[ちゅうし]' }, { id: 'd', text: '農業[のうぎょう]の収穫[しゅうかく]量[りょう]の増加[ぞうか]' }],
      answerId: 'b', evidenceTurnIds: ['t2', 't3'],
      explanation: { id: 'Berita membahas kepadatan ekstrem di objek wisata bersejarah dan penerapan sistem reservasi slot waktu (時間帯予約制).', en: 'The report covers severe tourist congestion at a historic site and the introduction of timed-entry reservations.' },
      listening: {
        mondai: 'gist', audioOnlyQuestion: true, audioOnlyOptions: true,
        glossary: [{ term: '導入', reading: 'どうにゅう', meaning: { id: 'penerapan / pengenalan sistem', en: 'introduction / adoption' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: 'テレビのニュースを聞[き]いています。', translation: { id: 'Dengarkan berita televisi berikut.', en: 'Listen to a TV news report.' } },
          { id: 't2', role: 'male', section: 'dialogue', text: '人気[にんき]の観光地[かんこうち]である古都[こと]エリアでは、休日[きゅうじつ]を中心[ちゅうしん]に深刻[しんこく]な混雑[こんざつ]が課題[かだい]となっていました。', translation: { id: 'Di kawasan wisata kota tua yang populer, kepadatan parah terutama di hari libur menjadi masalah serius.', en: 'At a popular historic tourist district, severe weekend overcrowding had become a serious challenge.' } },
          { id: 't3', role: 'male', section: 'dialogue', text: 'そこで市[し]は来月[らいげつ]から、主要[しゅよう]施設[しせつ]に時間帯[じかんたい]ごとの事前[じぜん]予約制[よやくせい]を導入[どうにゅう]し、ゆったり見学[けんがく]できる環境[かんきょう]を整[ととの]えることにしました。', translation: { id: 'Maka mulai bulan depan pemerintah kota menerapkan sistem reservasi per slot waktu pada fasilitas utama agar pengunjung bisa menikmati wisata dengan nyaman.', en: 'Next month the city will introduce timed advance reservations at major sites so visitors can tour comfortably.' } },
          { id: 't4', role: 'narrator', section: 'question', text: 'このニュースは何[なに]について伝[つた]えていますか。', translation: { id: 'Tentang apakah berita ini?', en: 'What is this news report about?' } },
        ],
      },
    },

    // --- Mondai 4: Utterance Expressions (3 Q with situationCard) ---
    {
      id: 'N3F1-S3-Q11', sectionIndex: 2, kind: 'listening', subSkill: 'listening-utterance', mondaiLabel: MONDAI_LABELS.listeningUtteranceN3,
      prompt: '絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
      options: [
        { id: 'a', text: '１。すみません、サイズを交換[こうかん]していただけますか。' },
        { id: 'b', text: '２。すみません、サイズを交換[こうかん]してあげます。' },
        { id: 'c', text: '３。すみません、サイズを売[う]ってください。' },
      ],
      answerId: 'a', evidenceTurnIds: ['c1'],
      explanation: { id: 'Meminta menukar ukuran baju di toko dengan sopan menggunakan 交換していただけますか.', en: 'Politely requesting a size exchange at a store uses 交換していただけますか.' },
      listening: {
        mondai: 'utterance', audioOnlyOptions: true,
        situationCard: {
          place: '服[ふく]の店[みせ]', speakerRole: '客[きゃく]（あなた）', listenerRole: '店員[てんいん]',
          description: '昨日[きのう]買[か]ったシャツのサイズが合[あ]わなかったので、別[べつ]のサイズに換[か]えてもらいたいです。',
          descriptionTranslation: { id: 'Kemeja yang dibeli kemarin ukurannya tidak pas, kamu ingin menukarnya ke ukuran lain di kasir.', en: 'The shirt you bought yesterday does not fit, and you want to exchange it for another size.' },
          illustration: 'retail-return-counter',
        },
        glossary: [{ term: '交換', reading: 'こうかん', meaning: { id: 'penukaran', en: 'exchange' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '買[か]ったシャツのサイズが合[あ]わなかったので、換[か]えてもらいたいです。店員[てんいん]に何[なん]と言[い]いますか。', translation: { id: 'Ukuran kemeja yang dibeli tidak pas dan ingin menukarnya. Apa yang kamu katakan kepada pelayan?', en: 'The shirt size does not fit and you want to exchange it. What do you say to the clerk?' } },
          { id: 'c1', role: 'female', section: 'choice', choiceOptionId: 'a', text: '１。すみません、サイズを交換[こうかん]していただけますか。', translation: { id: '1. Permisi, bisakah saya tukar ukurannya?', en: '1. Excuse me, could I exchange the size?' } },
          { id: 'c2', role: 'female', section: 'choice', choiceOptionId: 'b', text: '２。すみません、サイズを交換[こうかん]してあげます。', translation: { id: '2. Permisi, saya tukarkan ukurannya untuk Anda.', en: '2. Excuse me, I will exchange the size for you.' } },
          { id: 'c3', role: 'female', section: 'choice', choiceOptionId: 'c', text: '３。すみません、サイズを売[う]ってください。', translation: { id: '3. Permisi, tolong jual ukurannya.', en: '3. Excuse me, please sell the size.' } },
        ],
      },
    },
    {
      id: 'N3F1-S3-Q12', sectionIndex: 2, kind: 'listening', subSkill: 'listening-utterance', mondaiLabel: MONDAI_LABELS.listeningUtteranceN3,
      prompt: '絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
      options: [
        { id: 'a', text: '１。重[おも]そうですね、一[ひと]つ持[も]ちましょうか。' },
        { id: 'b', text: '２。重[おも]そうですね、全部[ぜんぶ]持[も]ってください。' },
        { id: 'c', text: '３。重[おも]そうですね、そこに置[お]かないでください。' },
      ],
      answerId: 'a', evidenceTurnIds: ['c1'],
      explanation: { id: 'Menawarkan bantuan membawakan kotak berat pada rekan kerja di lorong menggunakan 一つ持ちましょうか.', en: 'Offering to help carry one of a colleague’s heavy boxes uses 一つ持ちましょうか.' },
      listening: {
        mondai: 'utterance', audioOnlyOptions: true,
        situationCard: {
          place: '会社[かいしゃ]の廊下[ろうか]', speakerRole: 'あなた', listenerRole: '同僚[どうりょう]',
          description: '同僚[どうりょう]が重[おも]そうな箱[はこ]を二[ふた]つ抱[かか]えて歩[ある]いています。手伝[てつだ]いたいです。',
          descriptionTranslation: { id: 'Rekan kerjamu berjalan membawa dua kardus berat di lorong; kamu ingin menawarkan bantuan.', en: 'A coworker is carrying two heavy boxes in the hallway; you want to offer help.' },
          illustration: 'hallway-heavy-box',
        },
        glossary: [],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '同僚[どうりょう]が重[おも]そうな箱[はこ]を二[ふた]つ持[も]っています。手伝[てつだ]いたいとき、何[なん]と言[い]いますか。', translation: { id: 'Rekan membawa dua kardus berat. Apa yang kamu katakan untuk membantu?', en: 'A coworker carries two heavy boxes. What do you say to offer help?' } },
          { id: 'c1', role: 'male', section: 'choice', choiceOptionId: 'a', text: '１。重[おも]そうですね、一[ひと]つ持[も]ちましょうか。', translation: { id: '1. Kelihatannya berat ya, mau kubantu bawakan satu?', en: '1. That looks heavy—shall I carry one?' } },
          { id: 'c2', role: 'male', section: 'choice', choiceOptionId: 'b', text: '２。重[おも]そうですね、全部[ぜんぶ]持[も]ってください。', translation: { id: '2. Kelihatannya berat ya, tolong bawa semuanya.', en: '2. That looks heavy—please carry all of them.' } },
          { id: 'c3', role: 'male', section: 'choice', choiceOptionId: 'c', text: '３。重[おも]そうですね、そこに置[お]かないでください。', translation: { id: '3. Kelihatannya berat ya, jangan taruh di situ.', en: '3. That looks heavy—please do not put it there.' } },
        ],
      },
    },
    {
      id: 'N3F1-S3-Q13', sectionIndex: 2, kind: 'listening', subSkill: 'listening-utterance', mondaiLabel: MONDAI_LABELS.listeningUtteranceN3,
      prompt: '絵[え]と状況[じょうきょう]を見[み]て、何[なん]と言[い]いますか。',
      options: [
        { id: 'a', text: '１。あちらでお掛[か]けになってお待[ま]ちください。' },
        { id: 'b', text: '２。あちらに座[すわ]らないでください。' },
        { id: 'c', text: '３。あちらへ帰[かえ]ってお待[ま]ちください。' },
      ],
      answerId: 'a', evidenceTurnIds: ['c1'],
      explanation: { id: 'Mempersilakan tamu duduk menunggu di lobi dengan bahasa hormat adalah お掛けになってお待ちください.', en: 'Politely inviting a visitor to sit and wait uses お掛けになってお待ちください.' },
      listening: {
        mondai: 'utterance', audioOnlyOptions: true,
        situationCard: {
          place: '会社[かいしゃ]の受付[うけつけ]', speakerRole: '受付[うけつけ]（あなた）', listenerRole: 'お客[きゃく]さま',
          description: '来客[らいきゃく]にロビーのソファで座[すわ]って待[ま]ってもらいたいです。',
          descriptionTranslation: { id: 'Sebagai resepsionis, kamu mempersilakan tamu duduk menunggu di sofa lobi.', en: 'As a receptionist, you invite a guest to have a seat on the lobby sofa while waiting.' },
          illustration: 'lobby-reception-seat',
        },
        glossary: [{ term: 'お掛けになる', reading: 'おかけになる', meaning: { id: 'duduk (bahasa hormat)', en: 'to sit down (honorific)' } }],
        turns: [
          { id: 't1', role: 'narrator', section: 'intro', text: '受付[うけつけ]でお客[きゃく]さまにソファで待[ま]ってもらいたいです。何[なん]と言[い]いますか。', translation: { id: 'Di meja resepsionis kamu ingin mempersilakan tamu duduk menunggu. Apa yang kamu katakan?', en: 'At reception, you want to invite a visitor to wait on the sofa. What do you say?' } },
          { id: 'c1', role: 'female', section: 'choice', choiceOptionId: 'a', text: '１。あちらでお掛[か]けになってお待[ま]ちください。', translation: { id: '1. Silakan duduk menunggu di sebelah sana.', en: '1. Please have a seat over there while you wait.' } },
          { id: 'c2', role: 'female', section: 'choice', choiceOptionId: 'b', text: '２。あちらに座[すわ]らないでください。', translation: { id: '2. Tolong jangan duduk di sana.', en: '2. Please do not sit over there.' } },
          { id: 'c3', role: 'female', section: 'choice', choiceOptionId: 'c', text: '３。あちらへ帰[かえ]ってお待[ま]ちください。', translation: { id: '3. Silakan pulang menunggu di sana.', en: '3. Please go home and wait over there.' } },
        ],
      },
    },

    // --- Mondai 5: Quick Response (3 Q, audioOnlyOptions) ---
    {
      id: 'N3F1-S3-Q14', sectionIndex: 2, kind: 'listening', subSkill: 'listening-response', mondaiLabel: MONDAI_LABELS.listeningResponseN3,
      prompt: '話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
      options: [
        { id: 'a', text: '１。ええ、せっかくですからいただきます。' },
        { id: 'b', text: '２。いいえ、まだ着[つ]いていません。' },
        { id: 'c', text: '３。はい、お待[ま]たせしました。' },
      ],
      answerId: 'a', evidenceTurnIds: ['c1'],
      explanation: { id: 'Ditawari oleh-oleh kue lokal oleh rekan kerja, menerima dengan ramah memakai せっかくですからいただきます.', en: 'Offered a local souvenir sweet, graciously accepting uses せっかくですからいただきます.' },
      listening: {
        mondai: 'response', audioOnlyOptions: true, glossary: [],
        turns: [
          { id: 't1', role: 'female', section: 'dialogue', text: '実家[じっか]からおいしいお菓子[かし]が届[とど]いたんです。よろしければ一[ひと]ついかがですか。', translation: { id: 'Saya dikirimi kue enak dari kampung halaman. Kalau berkenan, mau satu?', en: 'I received delicious sweets from home. Would you like one?' } },
          { id: 'c1', role: 'male', section: 'choice', choiceOptionId: 'a', text: '１。ええ、せっかくですからいただきます。', translation: { id: '1. Wah, mumpung ditawari, terima kasih saya ambil.', en: '1. Yes, since you kindly offered, I will gladly have one.' } },
          { id: 'c2', role: 'male', section: 'choice', choiceOptionId: 'b', text: '２。いいえ、まだ着[つ]いていません。', translation: { id: '2. Tidak, belum sampai.', en: '2. No, it has not arrived yet.' } },
          { id: 'c3', role: 'male', section: 'choice', choiceOptionId: 'c', text: '３。はい、お待[ま]たせしました。', translation: { id: '3. Ya, maaf membuat menunggu.', en: '3. Yes, sorry to keep you waiting.' } },
        ],
      },
    },
    {
      id: 'N3F1-S3-Q15', sectionIndex: 2, kind: 'listening', subSkill: 'listening-response', mondaiLabel: MONDAI_LABELS.listeningResponseN3,
      prompt: '話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
      options: [
        { id: 'a', text: '１。そうですね、念[ねん]のためもう一度[いちど]確[たし]かめましょう。' },
        { id: 'b', text: '２。いいえ、とても軽[かる]かったですよ。' },
        { id: 'c', text: '３。はい、明日[あした]の天気[てんき]は晴[は]れです。' },
      ],
      answerId: 'a', evidenceTurnIds: ['c1'],
      explanation: { id: 'Ditanya apakah alamat pengiriman sudah benar, menyetujui pengecekan ulang memakai 念のためもう一度確かめましょう (untuk jaga-jaga mari kita cek sekali lagi).', en: 'Asked whether the delivery address is right, agreeing to double-check uses 念のためもう一度確かめましょう.' },
      listening: {
        mondai: 'response', audioOnlyOptions: true, glossary: [{ term: '念のため', reading: 'ねんのため', meaning: { id: 'untuk berjaga-jaga', en: 'just to be sure' } }],
        turns: [
          { id: 't1', role: 'male', section: 'dialogue', text: 'この送付先[そうふさき]の住所[じゅうしょ]、番地[ばんち]に間違[まちが]いはないかな。', translation: { id: 'Alamat pengiriman ini, nomor rumahnya tidak salah kan ya?', en: 'Are we sure there is no mistake in the street number of this shipping address?' } },
          { id: 'c1', role: 'female', section: 'choice', choiceOptionId: 'a', text: '１。そうですね、念[ねん]のためもう一度[いちど]確[たし]かめましょう。', translation: { id: '1. Benar juga, untuk jaga-jaga mari kita cek sekali lagi.', en: '1. Good point—let us check once more just to be sure.' } },
          { id: 'c2', role: 'female', section: 'choice', choiceOptionId: 'b', text: '２。いいえ、とても軽[かる]かったですよ。', translation: { id: '2. Tidak, sangat ringan kok.', en: '2. No, it was very light.' } },
          { id: 'c3', role: 'female', section: 'choice', choiceOptionId: 'c', text: '３。はい、明日[あした]の天気[てんき]は晴[は]れです。', translation: { id: '3. Ya, cuaca besok cerah.', en: '3. Yes, tomorrow’s weather is sunny.' } },
        ],
      },
    },
    {
      id: 'N3F1-S3-Q16', sectionIndex: 2, kind: 'listening', subSkill: 'listening-response', mondaiLabel: MONDAI_LABELS.listeningResponseN3,
      prompt: '話[はなし]を聞[き]いて、正[ただ]しい返事[へんじ]を１つ選[えら]んでください。',
      options: [
        { id: 'a', text: '１。こちらこそ、いろいろとお世話[せわ]になりました。' },
        { id: 'b', text: '２。いいえ、それは来週[らいしゅう]の予定[よてい]です。' },
        { id: 'c', text: '３。はい、すぐ買[か]ってきます。' },
      ],
      answerId: 'a', evidenceTurnIds: ['c1'],
      explanation: { id: 'Ketika proyek selesai dan rekan berterima kasih atas kerja keras kita, balasan sopan alami adalah こちらこそ、いろいろとお世話になりました.', en: 'When thanked at the end of a project, the polite reciprocal reply is こちらこそ、いろいろとお世話になりました.' },
      listening: {
        mondai: 'response', audioOnlyOptions: true, glossary: [],
        turns: [
          { id: 't1', role: 'female', section: 'dialogue', text: '今回[こんかい]のプロジェクト、本当[ほんとう]にお疲[つか]れさまでした。助[たす]かりました。', translation: { id: 'Terima kasih banyak atas kerja kerasnya di proyek ini. Sangat terbantu.', en: 'Thank you for all your hard work on this project. You were a big help.' } },
          { id: 'c1', role: 'male', section: 'choice', choiceOptionId: 'a', text: '１。こちらこそ、いろいろとお世話[せわ]になりました。', translation: { id: '1. Sama-sama, saya justru banyak dibantu oleh Anda.', en: '1. Likewise, thank you for all your support.' } },
          { id: 'c2', role: 'male', section: 'choice', choiceOptionId: 'b', text: '２。いいえ、それは来週[らいしゅう]の予定[よてい]です。', translation: { id: '2. Tidak, itu rencana minggu depan.', en: '2. No, that is scheduled for next week.' } },
          { id: 'c3', role: 'male', section: 'choice', choiceOptionId: 'c', text: '３。はい、すぐ買[か]ってきます。', translation: { id: '3. Ya, segera saya beli.', en: '3. Yes, I will go buy it right away.' } },
        ],
      },
    },
  ],
};
