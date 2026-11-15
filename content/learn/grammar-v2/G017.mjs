export default {
  id: 'G017',
  title: 'Menyatakan rentang waktu dengan ～から～まで',
  heading: 'から … まで: satu gerbang buka, satu gerbang tutup.',
  definition: 'Bahasa Indonesia memakai “dari ... sampai ...”. Bahasa Jepang memakai pasangan yang sama: から membuka rentang, まで menutupnya. Bab ini menggabungkan G015 dan G016 menjadi satu konstruksi utuh — rentang waktu yang lengkap dengan awal dan akhir.',
  meaningPage: { layout: 'particles', examples: [
    { label: 'から … まで', description: 'Rentang lengkap: awal dan akhir.', ja: '授業[じゅぎょう]は9時[じ]から12時[じ]までです。', translation: 'Pelajaran dari pukul 9 sampai pukul 12.' },
    { label: 'から saja', description: 'Awal saja, ujungnya tidak disebut.', ja: '授業[じゅぎょう]は9時[じ]からです。', translation: 'Pelajaran dari pukul 9. (G015)' }
  ], note: 'から … まで adalah satu konstruksi: dua partikel, satu rentang. Jangan menukar urutannya — awal selalu から, akhir selalu まで.' },
  particlePages: {
    formation: { heading: 'Awal dengan から, akhir dengan まで.', pattern: 'Waktu1 ＋ から ＋ Waktu2 ＋ まで', rows: [
      { use: 'Jam', ja: '9時[じ]から12時[じ]までです。', translation: 'Dari pukul 9 sampai pukul 12.' },
      { use: 'Hari', ja: '月曜日[げつようび]から金曜日[きんようび]までです。', translation: 'Dari hari Senin sampai hari Jumat.' },
      { use: 'Tanggal', ja: '3日[にち]から5日[にち]までです。', translation: 'Dari tanggal 3 sampai tanggal 5.' }
    ], explanation: 'Yang tidak boleh dilakukan: jangan menukar urutan — 12時[じ]まで9時[じ]から salah. Jangan juga memakai から … から atau まで … まで. Dan jangan mencampur waktu dengan tempat dalam satu rentang: 9時[じ]から学校[がっこう]まで tidak membentuk rentang yang sejenis.', note: 'Catatan unit: pola ini memakai kata kerja ます sebagai pembawa di beberapa contoh; kata kerjanya sendiri dipelajari di U04. Di bab ini, fokuslah pada pasangan から … まで.' },
    examples: { heading: 'Tiga situasi rentang.',
      sentence: { label: '1 · Kalimat tunggal — jam perpustakaan', ja: '図書館[としょかん]は9時[じ]から5時[じ]までです。', translation: 'Perpustakaan (buka) dari pukul 9 sampai pukul 5.' },
      dialogue: { label: '2 · Dialog — bertanya rentang', turns: [
        { ja: 'A：授業[じゅぎょう]は何時[なんじ]から何時[なんじ]までですか。', translation: 'Pelajaran dari jam berapa sampai jam berapa?' },
        { ja: 'B：9時[じ]から12時[じ]までです。', translation: 'Dari jam 9 sampai jam 12.' }
      ], note: 'Pertanyaan rentang mengulang dua kata tanya: 何時[なんじ]から (awal) dan 何時[なんじ]まで (akhir). Jawabannya mengulang pasangan yang sama.' },
      reading: { label: '3 · Bacaan singkat — jadwal ujian', ja: '試験[しけん]は月曜日[げつようび]から金曜日[きんようび]までです。毎日[まいにち]9時[じ]から12時[じ]までです。', translation: 'Ujian dari hari Senin sampai hari Jumat. Setiap hari dari pukul 9 sampai pukul 12. Dua rentang: rentang hari dan rentang jam.' }
    },
    usage: { heading: 'Cara menyusunnya dalam 4 langkah.', steps: [
      'Tentukan titik awalnya — taruh sebelum から.',
      'Tentukan titik akhirnya — taruh sebelum まで.',
      'Pastikan awal lebih dulu daripada akhir: 9時[じ]から12時[じ]まで, bukan sebaliknya.',
      'Pastikan keduanya sejenis: jam dengan jam, hari dengan hari.'
    ], borderlineTitle: 'Kasus batas yang wajib dikenali', cases: [
      { ja: '9時[じ]から12時[じ]までです。', description: 'Rentang lengkap: awal dan akhir disebut.' },
      { ja: '9時[じ]からです。', description: 'Hanya awal yang disebut — ujungnya dianggap sudah diketahui. Tetap benar, tetapi bukan konstruksi lengkap bab ini.' }
    ], note: 'Rentang yang lengkap selalu punya dua ujung. Kalau hanya satu ujung yang disebut, pendengar mengisi ujung lainnya dari konteks — bukan dari kalimat.' },
    comparison: { heading: 'から … まで vs に — rentang vs satu titik.', leftLabel: 'から … まで', rightLabel: 'に (G014)', rows: [
      { aspect: 'Peran', left: 'Rentang dengan awal dan akhir', right: 'Satu titik kejadian' },
      { aspect: 'Jumlah titik', left: 'Dua titik', right: 'Satu titik' },
      { aspect: 'Contoh', left: '9時[じ]から12時[じ]までです。', right: '9時[じ]に始[はじ]まります。' },
      { aspect: 'Pertanyaan', left: '何時[なんじ]から何時[なんじ]まで？', right: '何時[なんじ]に？' }
    ], mistakesHeading: 'Kesalahan yang paling sering muncul', mistakes: [
      { wrong: '12時[じ]まで9時[じ]からです。', right: '9時[じ]から12時[じ]までです。', reason: 'Urutan terbalik: awal (から) selalu disebut dulu, akhir (まで) belakangan.' },
      { wrong: '9時[じ]から12時[じ]です。', right: '9時[じ]から12時[じ]までです。', reason: 'Ujung rentang wajib ditutup dengan まで. Tanpa まで, rentangnya tidak tertutup.' },
      { wrong: '9時[じ]から学校[がっこう]までです。', right: '9時[じ]から12時[じ]までです。', reason: 'Awal dan akhir harus sejenis: jam dengan jam. Mencampur waktu dan tempat tidak membentuk satu rentang.' }
    ] },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: { heading: 'Yang perlu diingat.', points: [
      'から … まで adalah satu konstruksi: awal dengan から, akhir dengan まで.',
      'Urutan tidak bisa ditukar, dan awal-akhir harus sejenis.',
      'Satu titik kejadian tanpa rentang memakai に (G014).'
    ], production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan pelajaranmu dari pukul 9 sampai pukul 12.' } }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “dari ... sampai ...” sebagai satu frasa yang sudah menyatu. Bahasa Jepang memakai dua partikel yang masing-masing sudah dipelajari terpisah (から di G015, まで di G016) dan digabungkan di sini. Kalau satu bagiannya salah, rentangnya ikut salah.',
  meaning: 'Bayangkan garis waktu dengan dua gerbang: gerbang pertama dibuka dengan から, gerbang kedua ditutup dengan まで. Semua yang berada di antara kedua gerbang itu adalah rentangnya: 9時[じ]から12時[じ]までです berarti pelajaran mengisi waktu di antara kedua gerbang itu.\n\nKarena itu urutannya tidak bisa ditukar dan jenisnya harus sama. 12時[じ]まで9時[じ]から menaruh gerbang tutup sebelum gerbang buka — tidak masuk akal. 9時[じ]から学校[がっこう]まで mencampur jam dengan tempat — gerbangnya tidak berada di garis yang sama.\n\nRentang juga bisa dibuat dari hari atau tanggal, bukan hanya jam: 月曜日[げつようび]から金曜日[きんようび]までです. Aturannya sama: awal dulu, akhir belakangan, sejenis dengan sejenis.',
  visual: { kind: 'focus', caption: 'Dua gerbang, satu rentang: から membukanya, まで menutupnya — dan keduanya harus berada di garis waktu yang sama.', items: [
    { label: 'GERBANG BUKA', form: '9時[じ]から', description: 'titik awal rentang' },
    { label: 'GERBANG TUTUP', form: '12時[じ]まで', description: 'titik akhir rentang' }
  ] },
  decisions: { steps: [
    'Tentukan titik awalnya dan taruh sebelum から.',
    'Tentukan titik akhirnya dan taruh sebelum まで.',
    'Periksa urutannya: awal dulu, akhir belakangan.',
    'Periksa jenisnya: jam dengan jam, hari dengan hari.'
  ], borderline: { situation: 'Kamu hanya tahu pelajaran berakhir jam 12, tetapi tidak tahu jam mulainya.', choice: '授業[じゅぎょう]は12時[じ]までです。', reason: 'Kalau awalnya tidak diketahui, jangan mengarang rentang lengkap. Pakai まで saja (G016). Konstruksi から … まで hanya dipakai kalau kedua ujungnya diketahui.' } },
  comparison: { title: 'Rentang lengkap atau satu titik', leftLabel: '9時[じ]から12時[じ]までです。', rightLabel: '9時[じ]に始[はじ]まります。', rows: [
    { aspect: 'Informasi', left: 'Awal dan akhir rentang.', right: 'Satu titik mulai.' },
    { aspect: 'Partikel', left: 'Dua: から dan まで.', right: 'Satu: に.' },
    { aspect: 'Dipakai saat', left: 'Jadwal atau durasi perlu dijelaskan.', right: 'Hanya titik kejadiannya yang penting.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu melihat jam buka perpustakaan di papan pengumuman.', ja: '図書館[としょかん]は9時[じ]から5時[じ]までです。', translation: 'Perpustakaan (buka) dari pukul 9 sampai pukul 5.', note: 'Rentang lengkap: awal 9時[じ]から, akhir 5時[じ]まで.' },
    { kind: 'dialogue', context: 'Teman menanyakan rentang ujian minggu ini.', ja: 'A：試験[しけん]は何時[なんじ]から何時[なんじ]までですか。\nB：9時[じ]から12時[じ]までです。', translation: 'A: Ujian dari jam berapa sampai jam berapa?\nB: Dari jam 9 sampai jam 12.', note: 'Pertanyaan dan jawaban sama-sama memakai pasangan から … まで.' },
    { kind: 'reading', context: 'Kamu menulis jadwal ujian di buku catatan.', ja: '試験[しけん]は月曜日[げつようび]から金曜日[きんようび]までです。毎日[まいにち]9時[じ]から12時[じ]までです。', translation: 'Ujian dari hari Senin sampai hari Jumat. Setiap hari dari pukul 9 sampai pukul 12.', note: 'Kalimat pertama merentang hari; kalimat kedua merentang jam. Keduanya memakai konstruksi yang sama.' }
  ],
  production: { prompt: 'Katakan pelajaranmu dari pukul 9 sampai pukul 12.', given: ['授業[じゅぎょう] — pelajaran', '9時[じ] — pukul 9', '12時[じ] — pukul 12'], rubric: ['Awal memakai から, akhir memakai まで.', 'Urutan: awal dulu, akhir belakangan.', 'Kalimat memakai です sebagai penutup.'], sample: '授業[じゅぎょう]は9時[じ]から12時[じ]までです。', translation: 'Pelajaran dari pukul 9 sampai pukul 12.', note: 'Jangan menukar urutan atau menghilangkan まで — rentang yang tidak ditutup terasa belum selesai.' },
  questions: [
    { prompt: 'Pelajaran dari pukul 9 sampai pukul 12. Lengkapi kalimat jadwalmu.', stem: '授業[じゅぎょう]は9時[じ]＿＿12時[じ]＿＿です。', options: ['に／に', 'から／まで', 'まで／から', 'で／で'], answer: 1, feedback: ['に menandai satu titik, bukan rentang.', 'Tepat. Awal dengan から, akhir dengan まで.', 'Urutannya terbalik: から untuk awal, まで untuk akhir.', 'で tidak menandai awal atau akhir waktu.'] },
    { prompt: 'Apa yang salah pada kalimat berikut?', stem: '12時[じ]まで9時[じ]からです。', options: ['Partikelnya tertukar urutannya.', 'Jamnya harus ditulis dengan kanji.', 'です harus diganti ではありません.', 'Kalimat ini benar dan tidak perlu diperbaiki.'], answer: 0, feedback: ['Tepat. Awal (から) selalu disebut dulu, akhir (まで) belakangan.', 'Penulisan jamnya sudah benar.', 'です sudah benar untuk pernyataan jadwal.', 'Kalimat ini salah urutan: gerbang tutup tidak boleh disebut sebelum gerbang buka.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah untuk maksud “dari jam 9 sampai jam 12”. Pilih perbaikannya.', stem: '9時[じ]から12時[じ]です。', options: ['9時[じ]から12時[じ]までです。', '9時[じ]に12時[じ]までです。', '9時[じ]まで12時[じ]からです。', '9時[じ]から12時[じ]にです。'], answer: 0, feedback: ['Tepat. Ujung rentang ditutup dengan まで.', 'に tidak membuka rentang.', 'Urutannya terbalik.', 'に tidak menutup rentang.'] },
    { prompt: 'Lihat jadwal ujian: Senin sampai Jumat, tiap hari jam 9 sampai jam 12. Pilih kalimat yang sesuai untuk rentang harinya.', stem: '', options: ['試験[しけん]は月曜日[げつようび]に金曜日[きんようび]です。', '試験[しけん]は月曜日[げつようび]から金曜日[きんようび]までです。', '試験[しけん]は金曜日[きんようび]から月曜日[げつようび]までです。', '試験[しけん]は月曜日[げつようび]で金曜日[きんようび]です。'], answer: 1, feedback: ['に tidak membentuk rentang hari.', 'Tepat. Awal Senin dengan から, akhir Jumat dengan まで.', 'Urutannya terbalik: Senin lebih dulu daripada Jumat.', 'で tidak membentuk rentang waktu.'] }
  ],
  summary: ['から … まで adalah satu konstruksi: awal dengan から, akhir dengan まで.', 'Urutan tidak bisa ditukar, dan awal-akhir harus sejenis.', 'Satu titik kejadian tanpa rentang memakai に (G014).']
};
