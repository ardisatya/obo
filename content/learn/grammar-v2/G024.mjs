export default {
  id: 'G024',
  title: 'Menandai frekuensi dengan ～に',
  heading: 'に membagi waktu: “seminggu tiga kali.”',
  definition: 'Bahasa Indonesia memakai “seminggu tiga kali” tanpa partikel penghubung. Bahasa Jepang memakai に untuk membagi: periode (seminggu) ＋ に ＋ jumlah kejadian (tiga kali). に di sini bukan titik waktu (G014) — ia menandai “per” suatu periode.',
  meaningPage: { layout: 'particles', examples: [
    { label: 'に (frekuensi)', description: 'Jumlah kejadian per periode.', ja: '週[しゅう]に3回[かい]泳[およ]ぎます。', translation: 'Berenang tiga kali seminggu.' },
    { label: 'に (titik waktu)', description: 'Satu titik kejadian.', ja: '月曜日[げつようび]に泳[およ]ぎます。', translation: 'Berenang pada hari Senin. (G014)' }
  ], note: 'Bentuknya sama-sama に, tetapi yang dihitung berbeda: frekuensi menghitung “berapa kali per periode”, titik waktu menandai “kapan”.' },
  particlePages: {
    formation: { heading: 'Periode, lalu に, lalu jumlahnya.', pattern: '期間[きかん] ＋ に ＋ 回数[かいすう] ＋ Vます', rows: [
      { use: 'Seminggu', ja: '週[しゅう]に3回[かい]泳[およ]ぎます。', translation: 'Berenang tiga kali seminggu.' },
      { use: 'Sebulan', ja: '月[つき]に2回[かい]映画[えいが]を見[み]ます。', translation: 'Menonton film dua kali sebulan.' },
      { use: 'Setahun', ja: '年[とし]に1回[かい]日本[にほん]へ行[い]きます。', translation: 'Pergi ke Jepang sekali setahun.' }
    ], explanation: 'Yang tidak boleh dilakukan: jangan menaruh に setelah jumlahnya. 週[しゅう]3回[かい]に泳[およ]ぎます salah — に menempel pada periodenya (週[しゅう]), bukan pada jumlahnya. Dan jangan memakai で: 週[しゅう]で3回[かい] salah.', note: '回[かい] dibaca “kai” dan berarti “kali”. Pola ini hanya untuk kejadian yang berulang — bukan untuk satu kejadian.' },
    examples: { heading: 'Tiga situasi frekuensi.',
      sentence: { label: '1 · Kalimat tunggal — olahraga', ja: '週[しゅう]に3回[かい]泳[およ]ぎます。', translation: 'Saya berenang tiga kali seminggu.' },
      dialogue: { label: '2 · Dialog — bertanya frekuensi', turns: [
        { ja: 'A：週[しゅう]に何回[なんかい]泳[およ]ぎますか。', translation: 'Seminggu kamu berenang berapa kali?' },
        { ja: 'B：3回[かい]泳[およ]ぎます。', translation: 'Saya berenang tiga kali.' }
      ], note: 'Bertanya jumlah memakai 何回[なんかい] — “berapa kali”. Jawabannya cukup menyebut jumlahnya.' },
      reading: { label: '3 · Bacaan singkat — tiga kebiasaan', ja: '週[しゅう]に3回[かい]泳[およ]ぎます。月[つき]に2回[かい]映画[えいが]を見[み]ます。年[とし]に1回[かい]日本[にほん]へ行[い]きます。', translation: 'Saya berenang tiga kali seminggu. Menonton film dua kali sebulan. Pergi ke Jepang sekali setahun. Tiga periode yang berbeda, polanya sama.' }
    },
    usage: { heading: 'Cara menyusunnya dalam 4 langkah.', steps: [
      'Tentukan periodenya: 週[しゅう] (seminggu), 月[つき] (sebulan), 年[とし] (setahun).',
      'Taruh に setelah periode itu.',
      'Sebutkan jumlahnya dengan 回[かい]: 1回[かい], 2回[かい], 3回[かい].',
      'Tutup dengan kata kerjanya. Tanpa jumlah, polanya tidak lengkap.'
    ], borderlineTitle: 'Kasus batas yang wajib dikenali', cases: [
      { ja: '週[しゅう]に3回[かい]泳[およ]ぎます。', description: 'Frekuensi: tiga kali per minggu — pakai に setelah periode.' },
      { ja: '月曜日[げつようび]に泳[およ]ぎます。', description: 'Titik waktu: hari Senin — pakai に setelah hari (G014). Bentuknya sama, fungsinya beda.' }
    ], note: 'Keduanya memakai に, tetapi yang dihitung berbeda: frekuensi menghitung pengulangan, titik waktu menandai kapan.' },
    comparison: { heading: 'に frekuensi vs に titik waktu (G014).', leftLabel: 'に (frekuensi)', rightLabel: 'に (titik waktu)', rows: [
      { aspect: 'Menempel ke', left: 'Periode (週[しゅう]・月[つき]・年[とし])', right: 'Titik (jam / hari / tanggal)' },
      { aspect: 'Yang dihitung', left: 'Berapa kali per periode', right: 'Kapan kejadiannya' },
      { aspect: 'Wajib ada', left: 'Jumlah dengan 回[かい]', right: 'Tidak perlu jumlah' },
      { aspect: 'Contoh', left: '週[しゅう]に3回[かい]泳[およ]ぎます。', right: '月曜日[げつようび]に泳[およ]ぎます。' }
    ], mistakesHeading: 'Kesalahan yang paling sering muncul', mistakes: [
      { wrong: '週[しゅう]3回[かい]に泳[およ]ぎます。', right: '週[しゅう]に3回[かい]泳[およ]ぎます。', reason: 'に menempel pada periodenya (週[しゅう]), bukan pada jumlahnya (3回[かい]).' },
      { wrong: '週[しゅう]で3回[かい]泳[およ]ぎます。', right: '週[しゅう]に3回[かい]泳[およ]ぎます。', reason: 'Frekuensi memakai に, bukan で. で menandai tempat atau alat.' },
      { wrong: '週[しゅう]に泳[およ]ぎます — untuk maksud “tiga kali seminggu”', right: '週[しゅう]に3回[かい]泳[およ]ぎます。', reason: 'Tanpa jumlah, kalimatnya hanya berarti “berenang dalam seminggu” — frekuensinya hilang.' }
    ] },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: { heading: 'Yang perlu diingat.', points: [
      'に frekuensi: periode ＋ に ＋ jumlah (回[かい]) ＋ kata kerja.',
      'に menempel pada periode, bukan pada jumlah.',
      'Jangan campur dengan に titik waktu (G014) — bentuk sama, fungsi beda.'
    ], production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan kamu berenang tiga kali seminggu.' } }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “seminggu tiga kali” tanpa partikel: periode dan jumlahnya hanya berdampingan. Bahasa Jepang menyisipkan に di antara keduanya — dan に itu menempel pada periode, bukan pada jumlah. “Tiga kali” tanpa periode tidak membentuk frekuensi.',
  meaning: 'Bayangkan satu minggu sebagai wadah. に membagi wadah itu: 週[しゅう]に3回[かい] berarti “di dalam satu minggu, tiga kali”. Jumlahnya (3回[かい]) mengisi wadah itu, dan kata kerjanya menyatakan apa yang diulang.\n\nKarena itu polanya selalu lengkap: periode ＋ に ＋ jumlah ＋ kata kerja. Menghilangkan jumlahnya — 週[しゅう]に泳[およ]ぎます — membuat kalimatnya kehilangan frekuensi: hanya “berenang dalam seminggu”, entah berapa kali.\n\nJangan campur に frekuensi dengan に titik waktu (G014). 月曜日[げつようび]に泳[およ]ぎます menandai kapan (hari Senin). 週[しゅう]に3回[かい]泳[およ]ぎます menghitung berapa kali per minggu. Kata yang ditempeli に yang membedakan: hari tertentu vs periode.',
  visual: { kind: 'focus', caption: 'に membagi wadah waktu: satu minggu diisi tiga kali berenang.', items: [
    { label: 'WADAH', form: '週[しゅう]に', description: 'periode yang dibagi — seminggu, sebulan, setahun' },
    { label: 'ISINYA', form: '3回[かい]', description: 'jumlah kejadian di dalam periode itu' }
  ] },
  decisions: { steps: [
    'Tentukan periodenya: 週[しゅう], 月[つき], atau 年[とし].',
    'Taruh に setelah periode itu.',
    'Sebutkan jumlahnya dengan 回[かい].',
    'Periksa: kalau yang disebut hari tertentu (月曜日[げつようび]), itu titik waktu (G014), bukan frekuensi.'
  ], borderline: { situation: 'Kamu berenang setiap hari Senin — satu kali dalam seminggu, selalu hari Senin.', choice: '月曜日[げつようび]に泳[およ]ぎます。', reason: 'Yang ditekankan harinya (titik waktu), bukan jumlah per periode. Kalau yang ditekankan jumlahnya — “seminggu sekali” — barulah 週[しゅう]に1回[かい]泳[およ]ぎます.' } },
  comparison: { title: 'Frekuensi atau titik waktu', leftLabel: '週[しゅう]に3回[かい]泳[およ]ぎます。', rightLabel: '月曜日[げつようび]に泳[およ]ぎます。', rows: [
    { aspect: 'Yang dihitung', left: 'Berapa kali per minggu.', right: 'Hari apa kejadiannya.' },
    { aspect: 'に menempel ke', left: 'Periode (週[しゅう]).', right: 'Hari (月曜日[げつようび]).' },
    { aspect: 'Wajib ada', left: 'Jumlah dengan 回[かい].', right: 'Tidak perlu jumlah.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan rutinitas olahragamu.', ja: '週[しゅう]に3回[かい]泳[およ]ぎます。', translation: 'Saya berenang tiga kali seminggu.', note: '週[しゅう]に periode; 3回[かい] jumlahnya.' },
    { kind: 'dialogue', context: 'Teman menanyakan frekuensi kamu menonton film.', ja: 'A：月[つき]に何回[なんかい]映画[えいが]を見[み]ますか。\nB：2回[かい]見[み]ます。', translation: 'A: Sebulan kamu menonton film berapa kali?\nB: Saya menonton dua kali.', note: '何回[なんかい] menanyakan jumlah; jawabannya cukup menyebut jumlahnya.' },
    { kind: 'reading', context: 'Kamu menulis tiga kebiasaan dengan frekuensi berbeda.', ja: '週[しゅう]に3回[かい]泳[およ]ぎます。月[つき]に2回[かい]映画[えいが]を見[み]ます。年[とし]に1回[かい]日本[にほん]へ行[い]きます。', translation: 'Saya berenang tiga kali seminggu. Menonton film dua kali sebulan. Pergi ke Jepang sekali setahun.', note: 'Tiga periode — minggu, bulan, tahun — polanya sama.' }
  ],
  production: { prompt: 'Katakan kamu berenang tiga kali seminggu.', given: ['週[しゅう] — seminggu', '3回[かい] — tiga kali', '泳[およ]ぎます — berenang'], rubric: ['に menempel pada periode 週[しゅう].', 'Jumlah 3回[かい] disebut sebelum kata kerja.', 'Kalimat memakai ます sebagai penutup.'], sample: '週[しゅう]に3回[かい]泳[およ]ぎます。', translation: 'Saya berenang tiga kali seminggu.', note: 'Jangan menaruh に setelah 3回[かい] — に menempel pada periodenya.' },
  questions: [
    { prompt: 'Kamu berenang tiga kali seminggu. Lengkapi kalimatmu.', stem: '週[しゅう]＿＿3回[かい]泳[およ]ぎます。', options: ['で', 'を', 'に', 'へ'], answer: 2, feedback: ['で menandai tempat atau alat, bukan periode.', 'を menandai objek; periode bukan objek.', 'Tepat. に menempel pada periode 週[しゅう] dan membagi frekuensinya.', 'へ menandai arah perpindahan, bukan periode.'] },
    { prompt: 'Apa perbedaan utama kedua kalimat berikut?', stem: '週[しゅう]に3回[かい]泳[およ]ぎます。／ 月曜日[げつようび]に泳[およ]ぎます。', options: ['Kalimat pertama salah tata bahasa.', 'Kalimat pertama menghitung frekuensi, kalimat kedua menandai hari.', 'Kalimat kedua berarti tiga kali seminggu.', 'Kedua kalimat berarti hal yang sama.'], answer: 1, feedback: ['Kalimat pertama gramatikal.', 'Tepat. Frekuensi vs titik waktu — bentuk に-nya sama, fungsinya beda.', 'Kalimat kedua tidak menyebut jumlah.', 'Yang satu menghitung, yang satu menandai hari.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '週[しゅう]3回[かい]に泳[およ]ぎます。', options: ['週[しゅう]に3回[かい]泳[およ]ぎます。', '週[しゅう]で3回[かい]泳[およ]ぎます。', '週[しゅう]を3回[かい]泳[およ]ぎます。', '週[しゅう]へ3回[かい]泳[およ]ぎます。'], answer: 0, feedback: ['Tepat. に menempel pada periode 週[しゅう], bukan pada jumlah.', 'で tidak menandai periode frekuensi.', 'を menandai objek; periode bukan objek.', 'へ menandai arah perpindahan.'] },
    { prompt: 'Lihat jadwal Ani: ia menonton film dua kali sebulan. Pilih kalimat yang sesuai.', stem: '', options: ['アニさんは月[つき]に2回[かい]映画[えいが]を見[み]ます。', 'アニさんは月[つき]2回[かい]に映画[えいが]を見[み]ます。', 'アニさんは月曜日[げつようび]に2回[かい]映画[えいが]を見[み]ます。', 'アニさんは月[つき]で2回[かい]映画[えいが]を見[み]ます。'], answer: 0, feedback: ['Tepat. Periode 月[つき] ＋ に ＋ jumlah 2回[かい].', 'に salah tempat: ia menempel pada periode, bukan jumlah.', '月曜日[げつようび] adalah hari tertentu — itu titik waktu (G014), bukan frekuensi sebulan.', 'で tidak menandai periode frekuensi.'] }
  ],
  summary: ['に frekuensi: periode ＋ に ＋ jumlah (回[かい]) ＋ kata kerja.', 'に menempel pada periode, bukan pada jumlah.', 'Jangan campur dengan に titik waktu (G014) — bentuk sama, fungsi beda.']
};
