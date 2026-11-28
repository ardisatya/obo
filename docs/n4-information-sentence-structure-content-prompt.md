# Prompt Konten Grammar N4 Information & Sentence Structure

Gunakan prompt ini untuk menulis **satu pola per permintaan**. Ganti `[GXXX]` dengan ID pilihanmu dari tabel di bawah. `G078` (`〜そうだ` untuk kesan) bisa dikerjakan setelah `G079` (`〜そうだ` untuk kabar), yang sudah tersedia di pratinjau Obo.

## Prompt siap disalin

```text
Kamu adalah penulis materi grammar JLPT N4 untuk Obo. Tulis satu pelajaran
bilingual untuk ID [GXXX] pada strand Information & Sentence Structure.
Pembaca sudah menyelesaikan N5. Bantu mereka mengenali dasar sebuah
pernyataan, sikap pembicara terhadapnya, atau fungsi klausa di dalam
kalimat. Fokuskan pelajaran pada fungsi kanonis pola yang dipilih.

SUMBER

- Ambil id, unitId, pattern, objectiveEn, dan strand dari baris ID tersebut
  di resources/syllabus/JLPT_N4_Canonical_Content_Inventory_N5_Format.xlsx.
  Jika workbook tidak bisa dibaca, minta pengguna memberikan barisnya.
- Pakai content/learn/n4/grammar/G079.mjs sebagai referensi struktur modul.
  Tujuh acuan visual Jejak Sumber ada di
  docs/mockups/n4-information-sentence-structure/01-jejak-sumber/.
  Gunakan pola pikir Jejak Sumber untuk menelusuri asal atau fungsi
  informasi. Pakai profil aplikasi sourceTrace sesuai ketentuan di bawah.

TUJUH HALAMAN

1. Makna. Mulai dari satu situasi dan satu kalimat Jepang yang segera
   memperlihatkan fungsi pola. Untuk kabar atau dugaan, jelaskan apa yang
   diketahui, dari mana atau melalui petunjuk apa, dan seberapa yakin
   pembicara dalam konteks itu. Untuk struktur kalimat, jelaskan bagian yang
   dimasukkan atau dihubungkan dan perannya dalam kalimat utuh. Contoh
   alur yang sesuai: sumber → isi → penanda, petunjuk → dugaan → tingkat
   keyakinan, atau pertanyaan → klausa tertanam → verba utama.

2. Pola. Jelaskan bentuk yang dipakai sebelum dan sesudah pola. Berikan
   setidaknya satu langkah dan dua baris contoh yang menunjukkan bentuk
   asal, bentuk jadi, serta maknanya. Pakai jenis kata dan variasi yang
   benar-benar didukung pola, misalnya afirmatif, negatif, atau nominal.
   Tandai batas klausa dan posisi penanda. Bila pola berada di awal kalimat
   atau di dalamnya, tunjukkan posisi tersebut pada contoh lengkap.

3. Contoh. Tulis tepat tiga contoh dalam urutan kalimat, dialog A/B, dan
   bacaan singkat. Setiap contoh punya konteks, terjemahan, dan catatan
   singkat yang menjelaskan fungsi pola. Awali ucapan dengan A: dan B:
   pada baris terpisah di ketiga bahasa. Variasikan situasi, misalnya
   percakapan, catatan, dan pengumuman. Untuk sumber berita atau kutipan
   penutur, pakai contoh situasi rekaan yang jelas dari konteksnya.

4. Penggunaan. Isi teaching.usage.when dengan petunjuk kapan memakai
   pola dan teaching.usage.nuance dengan batas pemakaiannya. Jelaskan dua
   situasi singkat yang membedakan pemakaian, misalnya sumber disebut
   atau sudah dipahami, dugaan berdasarkan bukti atau perkiraan, atau
   pertanyaan ya/tidak dibanding pertanyaan dengan kata tanya. Jika
   memakai sourceTrace, isi juga uses dengan dua atau tiga kasus.

5. Perbandingan. Pasangkan pola target dengan satu pola yang mudah
   tertukar. Gunakan topik sebanding dan jelaskan apa yang berubah pada
   sumber, bukti, tingkat kepastian, posisi penanda, atau jenis klausa.
   Isi teaching.contrast dengan dua kutipan, terjemahan, catatan, dan
   takeaway. Tambahkan satu kesalahan bentuk atau pemakaian, perbaikan,
   dan alasan spesifik di teaching.mistakes. Simpan ungkapan yang sah
   dengan fungsi berbeda di Perbandingan.

6. Latihan. Tulis empat soal bernomor 1–4 yang menguji bentuk, makna,
   pemakaian dalam konteks, dan perbedaan dengan pola serupa. Setiap soal
   punya empat opsi Jepang berbeda, satu jawaban benar, dan umpan balik
   khusus untuk semua opsi dalam bahasa Indonesia dan Inggris. Untuk
   soal makna, sebutkan sumber, petunjuk, maksud penutur, atau fungsi
   klausa yang diperlukan untuk membedakan opsi. Saat menerjemahkan
   ulang soal yang sudah dipakai, pertahankan nomor, urutan opsi, dan
   kunci. Tandai koreksi isi yang memang memerlukan perubahan kunci.

7. Ringkasan. Tulis tiga poin berbeda tentang fungsi, susunan, dan
   petunjuk memilih pola. Jika memakai sourceTrace, urutkan poin menurut
   label tampilan: Sumber, Isi kabar, Akhiran. Tambahkan satu tugas menulis
   dengan konteks baru, satu contoh jawaban Jepang, terjemahan bilingual,
   dan petunjuk pemeriksaan mandiri.

NUANSA PER ID

- G070 それでも. Nyatakan keadaan pada kalimat pertama, lalu tindakan atau
  hasil yang tetap berlaku walaupun keadaan itu bisa menghalanginya.
  Tunjukkan posisi penghubung di awal kalimat kedua. Bandingkan dengan
  〜のに yang menyambungkan klausa dalam satu kalimat.
- G078 〜そうだ (appearance). Tunjukkan tanda yang bisa diamati. Pada verba,
  gunakan pangkal bentuk ます, misalnya 降[ふ]りそうです. Jika memakai kata
  sifat い, jelaskan bagian yang dilepas dan bentuk khusus bila perlu.
  Bandingkan dengan klausa bentuk biasa + そうだ pada G079.
- G079 〜そうだ (hearsay). Tunjukkan sumber kabar dan isi yang diteruskan.
  Pakai klausa bentuk biasa. Untuk afirmatif nonlampau dengan predikat
  kata benda atau kata sifat な, pertahankan だ sebelum そうだ. Dalam
  contoh soal, bedakan kabar yang didapat dari kesan berdasarkan tanda.
- G080 〜ようだ. Pakai petunjuk yang mendukung kesimpulan pembicara. Bila
  relevan, tunjukkan N のようだ dan kata sifat な + なようだ. Bandingkan
  dengan G078 atau G081 memakai petunjuk konkret dan ragam yang wajar.
- G081 〜みたいだ. Tunjukkan kesan atau dugaan dalam percakapan sehari-hari.
  Bandingkan dengan ようだ melalui ragam dan bentuk sambungan yang benar.
- G082 〜らしい. Jika fokusnya kabar atau dugaan, sebutkan dasar yang
  tersedia. Jika menjelaskan N + らしい untuk sifat yang dianggap khas,
  beri situasi tersendiri dan jelaskan perubahan maknanya.
- G083 〜かもしれない. Tunjukkan kemungkinan yang belum pasti. Jangan
  menetapkan angka probabilitas. Bedakan dari keyakinan yang lebih kuat
  dalam konteks, misalnya ketika pembicara memakai きっと.
- G084 きっと〜. Pakai sebagai kata keterangan yang menunjukkan keyakinan
  pembicara terhadap dugaan atau prediksinya. Tunjukkan posisinya dalam
  kalimat. Periksa bahwa terjemahannya menjaga tingkat keyakinan tersebut.
- G106 〜と思う. Beri contoh pendapat atau dugaan dari pembicara dan tunjukkan
  batas isi yang diikuti と. Jelaskan だ sebelum と思う untuk predikat kata
  benda atau kata sifat な afirmatif nonlampau bila relevan.
- G107 〜と言う. Bedakan siapa yang berbicara dari isi ucapannya. Jika
  menggunakan kutipan langsung, gunakan 「」 dan jaga kata-katanya dalam
  cerita. Jika memakai kutipan tidak langsung, jaga maksud ucapannya.
- G108 〜と言っていた. Laporkan ucapan yang didengar sebelumnya. Beri
  petunjuk kapan ucapan asli dibuat dan apa yang berlaku saat itu.
  Bandingkan dengan pernyataan langsung atau laporan kabar memakai そうだ.
- G109 〜かどうか. Sematkan pertanyaan ya/tidak di dalam kalimat yang lebih
  besar, misalnya sebagai isi yang diperiksa atau belum diketahui.
  Pilih terjemahan seperti “apakah” atau “whether”.
- G110 Question word＋か. Pertahankan kata tanya dalam klausa tertanam dan
  tunjukkan batasnya pada か. Bandingkan dengan かどうか untuk pertanyaan
  ya/tidak. Terjemahkan sesuai kata tanya, misalnya “kapan” atau “when”.
- G111 〜という＋noun. Tunjukkan bagian yang memperkenalkan nama atau isi
  dan kata benda yang diterangkan. Bedakan fungsi ini dari 〜と言う
  sebagai predikat yang menyatakan tindakan berbicara.
- G112 〜ということ. Tunjukkan bagaimana isi proposisi menjadi satu unit,
  misalnya fakta, isi pesan, atau makna yang dijelaskan. Pilih terjemahan
  sesuai konteks dan pertahankan hubungan unit itu dengan predikat utama.
- G117 〜と言われている. Gunakan informasi yang beredar atau ucapan umum.
  Beri petunjuk atribusi sesuai konteks. Kalimat ini melaporkan apa yang
  dikatakan orang dan konteks tetap menentukan status faktanya.
- G134 〜はずだ. Beri alasan atau bukti yang membuat hasil patut diduga,
  misalnya jadwal yang diketahui. Bedakan dugaan beralasan dari kewajiban.
  Bila relevan, tunjukkan bentuk seperti N のはずだ dan kata sifat な + なはずだ.
- G135 〜はずがない. Beri fakta yang membuat penutur yakin suatu hal mustahil
  atau sangat tidak masuk akal. Perhatikan letak negasi saat dibandingkan
  dengan 〜ないはずだ. Pilih terjemahan yang menyatakan keyakinan,
  misalnya “tidak mungkin” atau “there’s no way”.
- G137 〜について. Tunjukkan topik yang dibahas, ditanya, atau diteliti.
  Letakkan setelah kata benda. Jika menambahkan bentuk についての, tunjukkan
  kata benda yang diterangkannya.
- G138 〜によると. Sebutkan sumber dalam frasa pembuka. Pisahkan sumber dari
  isi dan penanda kabar yang dapat muncul di akhir kalimat. Ajarkan fungsi
  pembukanya secara langsung, termasuk pada soal.

KAPAN MEMAKAI PROFIL SOURCETRACE

- Tambahkan sourceTrace hanya apabila alur Sumber → Isi kabar → Penanda
  memang sesuai dengan fungsi yang diajarkan dan seluruh contoh dapat
  memakai satu penanda tetap di akhir. G079 adalah contoh yang didukung.
  Untuk pola seperti G078, G109, dan G138, tulis materi lengkap memakai
  teaching dan questions. Obo memilih layout Jejak Sumber berdasarkan
  strand dan memakai konteks, contoh, dan bentuk yang tersedia di modul.
- Bila memakai profil ini, tulis tepat dua teaching.formation.steps.
  Langkah kedua dimulai dari hasil langkah pertama. Untuk setiap baris,
  formed harus persis base + marker + '。'. Simpan marker tanpa '。' dan
  buat formLabels bilingual yang seurut dengan teaching.formation.rows.
- Pada setiap uses, isi source dengan sumber yang ditampilkan, lead
  dengan frasa pembuka yang lengkap termasuk '、' jika diperlukan,
  dan clause dengan isi sebelum marker. Kutipan dibentuk dari
  lead + clause + marker + '。'. Isi translation untuk kalimat utuh.
  Kasus pertama menjadi kutipan di Makna dan Ringkasan.
- Isi practiceSources untuk semua empat soal, memakai key hasil kompilasi
  seperti G079-Q1 dan sumber Jepang berfurigana. Sumber harus sesuai
  dengan isi soal. Opsi yang benar harus berakhir persis dengan marker
  + '。'. Jika jawaban mencantumkan sumber, awali dengan teks yang sama
  persis dengan nilai practiceSources dan akhiri frasa sumber dengan
  tanda '、' sebelum isi.

BAHASA DAN FORMAT KELUARAN

- Tulis semua prosa lokal sebagai [Indonesia, English], termasuk konteks,
  judul, label, terjemahan, prompt soal, dan setiap umpan balik. Pertahankan
  sumber, waktu, sudut pandang, negasi, dan tingkat keyakinan yang sama.
- Bagikan string Jepang yang sama untuk kedua bahasa. Beri furigana pada
  setiap kanji dalam field Jepang, misalnya 見[み]る dan 天気予報[てんきよほう].
  Pertahankan pattern persis seperti metadata. Gunakan teks polos tanpa
  tag atau entitas HTML.
- Keluarkan satu blok JavaScript valid dengan satu export default untuk
  content/learn/n4/grammar/[GXXX].mjs. Isi field berikut dengan nilai nyata.
  Nama dalam tuple menunjukkan posisi field.

  id, unitId, pattern, objectiveEn, strand
  title, formation, explanation, pitfalls
  teaching: {
    goal, situation, meaning,
    formation: { steps: [[from, to, note]], rows: [[base, formed, note]], note },
    examples: [[ja, context, translation, note]],
    usage: { when, nuance },
    contrast: { title, left: [ja, translation, note],
                right: [ja, translation, note], takeaway },
    mistakes: [[wrong, right, reason]],
    summary,
    production: { prompt, sample, translation, note },
  },
  sourceTrace: {                     // opsional, jika memenuhi syarat di atas
    headings: { meaning, formation, examples, usage, practice, summary },
    marker,
    formLabels,
    uses: [{ label, source, lead, clause, translation }],
    practiceSources: { '[GXXX]-Q1': source, '[GXXX]-Q2': source,
                       '[GXXX]-Q3': source, '[GXXX]-Q4': source },
  },
  questions: [{ number, skill, stem, prompt,
                choices: [[ja, feedback]], correctOptionId }],

- Gunakan string Jepang untuk formation utama, ja, from, to, base, formed,
  sample, wrong, right pada mistakes, marker, source, lead, dan clause.
  Gunakan array pasangan prosa untuk pitfalls, teaching.summary, dan
  formLabels. Pada soal, isi stem dengan teks Jepang bila perlu atau
  string kosong. Pakai skill dari form, meaning, application, context,
  nuance, correction, atau exam. Empat opsi mengikuti urutan a, b, c, d.
  correctOptionId berisi huruf jawaban dalam urutan tersebut.
- Sebelum mengeluarkan hasil, periksa semua field bilingual, kealamian
  bahasa Jepang, atribusi, susunan klausa, serta kecocokan semua kunci.
```

## ID dalam strand

| ID | Unit | Pola | Objective |
| --- | --- | --- | --- |
| G070 | U10 | `それでも` | Even so / nevertheless |
| G078 | U12 | `〜そうだ (appearance)` | It looks as though ... |
| G079 | U12 | `〜そうだ (hearsay)` | They say that ... |
| G080 | U12 | `〜ようだ` | It seems that ... (inference) |
| G081 | U12 | `〜みたいだ` | It seems / looks like ... |
| G082 | U12 | `〜らしい` | Apparently / typical of ... |
| G083 | U12 | `〜かもしれない` | Might / may be ... |
| G084 | U12 | `きっと〜` | Surely / almost certainly |
| G106 | U16 | `〜と思う` | Stating what you think |
| G107 | U16 | `〜と言う` | Quoting what someone says |
| G108 | U16 | `〜と言っていた` | Reporting what was said earlier |
| G109 | U16 | `〜かどうか` | Whether or not |
| G110 | U16 | `Question word＋か` | An embedded question |
| G111 | U16 | `〜という＋noun` | Called / described as |
| G112 | U16 | `〜ということ` | The fact / meaning that |
| G117 | U17 | `〜と言われている` | It is said that |
| G134 | U20 | `〜はずだ` | Reasonable expectation from evidence |
| G135 | U20 | `〜はずがない` | A strong negative expectation |
| G137 | U20 | `〜について` | About; concerning a topic |
| G138 | U20 | `〜によると` | According to a source |

Untuk memperbarui pratinjau setelah menulis materi, jalankan `npm run learn:preview`. `src/SourceTracePanels.tsx` memilih petunjuk, isi, dan penanda untuk Jejak Sumber pada Makna. Saat mengganti contoh pertama, cocokkan potongan yang ditampilkan dengan kalimat baru. Profil laporan `G079` memiliki label khusus untuk konteks prakiraan.
