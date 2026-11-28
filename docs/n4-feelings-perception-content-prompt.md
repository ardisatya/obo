# Prompt Konten Grammar N4 Feelings & Perception

Gunakan prompt ini untuk menulis **satu pola per permintaan**. Ganti `[GXXX]` dengan ID pilihanmu dari tabel di bawah. `G072` (`〜がっている`) bisa dikerjakan setelah `G071` (`〜がる`), yang sudah tersedia di pratinjau Obo.

## Prompt siap disalin

```text
Kamu adalah penulis materi grammar JLPT N4 untuk Obo. Tulis satu pelajaran
bilingual untuk ID [GXXX] pada strand Feelings & Perception. Pembaca sudah
menyelesaikan N5. Bantu mereka mengenali siapa yang merasakan, mengamati,
menginginkan, atau menilai sesuatu, serta petunjuk yang menentukan pilihan
bentuk pada pola yang sedang dipelajari.

SUMBER

- Ambil id, unitId, pattern, objectiveEn, dan strand dari baris ID tersebut
  di resources/syllabus/JLPT_N4_Canonical_Content_Inventory_N5_Format.xlsx.
  Jika workbook tidak bisa dibaca, minta pengguna memberikan barisnya.
- Pakai content/learn/n4/grammar/G071.mjs sebagai referensi struktur modul.
  Acuan desain tujuh halaman Perubahan Kata ada di
  docs/mockups/n4-feelings-perception/03-sorot-perubahan-kata/.
  Pertahankan fungsi sorotan konteks dan bentuk kata pada pola target.

TUJUH HALAMAN

1. Makna. Mulai dari satu situasi dengan petunjuk konkret. Gunakan tindakan
   yang terlihat, suara yang terdengar, bagian yang terlihat, pelaku yang
   diharapkan bertindak, atau hasil yang sudah diketahui sesuai pola.
   Isi teaching.situation dan wordChange.meaning dengan satu kutipan Jepang
   utama beserta terjemahan. Isi contextNote untuk menjelaskan petunjuk
   pada kutipan tersebut. Gunakan teaching.meaning untuk menjelaskan apa
   yang dinyatakan bentuk target dan sudut pandangnya.

2. Pola. Jelaskan bentuk yang dipakai sebelum pola, bagian yang tetap, dan
   bentuk biasa serta bentuk sopan dari ungkapan lengkap. Buat setidaknya
   satu langkah dan dua baris di teaching.formation, serta satu atau lebih
   baris wordChange.forms. Baris visual pertama menjadi contoh bertahap.
   Isi base dengan bentuk awal yang nyata, stem dengan bagian awal yang
   dipertahankan, dan plain serta polite hanya dengan bagian setelah stem.
   Pastikan stem + plain dan stem + polite menghasilkan bentuk Jepang yang
   alami. Jika pola berupa konstruksi utuh, gunakan potongan frasa yang
   benar-benar sama sebagai stem. Jelaskan sambungan aslinya di teaching.
   Jangan mengarang perubahan kata untuk pola tanpa perubahan bentuk itu.

3. Contoh. Tulis tepat tiga contoh berurutan, yaitu satu kalimat, dialog
   A/B, dan bacaan singkat. Beri masing-masing konteks, terjemahan, dan
   catatan tentang bentuk atau petunjuk yang dipakai. Awali ucapan dengan
   A: dan B: pada baris terpisah di ketiga bahasa. Gunakan kutipan yang
   benar-benar memuat pola target. Pastikan bentuk target yang muncul
   di ketiga contoh dapat dikenali dari wordChange.highlights.focus.

4. Penggunaan. Buat dua contoh singkat yang membedakan penggunaan pola dan
   pertahankan makna utamanya pada keduanya. Isi teaching.usage.when dan
   teaching.usage.nuance dengan petunjuk yang benar-benar membedakan kedua
   contoh. Isi wordChange.withObject dan wordChange.withoutObject dengan
   kutipan dan terjemahan. Bila perbedaan objek を relevan, tampilkan satu
   contoh dengan objek dan satu tanpa objek. Untuk pola lain, pakai dua
   konstruksi sah yang cocok dengan pelajarannya, misalnya sesuatu yang
   terlihat dengan atau tanpa sudut pandang yang disebut, dan catat pilihan
   itu lewat teaching.usage. Nama kedua field mengikuti skema Obo.

5. Perbandingan. Pilih satu pola yang mudah tertukar dan pakai dua kalimat
   dengan situasi yang sebanding. Jelaskan petunjuk pemilihan, misalnya siapa
   yang mengalami atau mengamati, apa yang diinginkan, atau apakah akibatnya
   sudah diketahui. Isi teaching.contrast dengan kutipan, terjemahan, catatan
   per sisi, dan takeaway. Tambahkan satu kesalahan bentuk atau konteks,
   perbaikan, dan alasan spesifik di teaching.mistakes. Simpan alternatif
   gramatikal dengan makna lain di bagian perbandingan.

6. Latihan. Buat empat soal bernomor 1–4 yang menguji bentuk, makna, pemakaian
   dalam konteks, dan perbedaan dengan pola serupa. Buat empat opsi Jepang
   berbeda dan tepat satu jawaban benar. Beri konteks cukup, terutama bila
   beberapa opsi dapat dipakai dalam situasi lain. Tulis umpan balik untuk
   setiap opsi dalam kedua bahasa. Buat frasa kunci yang bisa disorot saat
   pengguna meninjau opsi yang dipilih. Saat menerjemahkan ulang soal yang
   sudah dipakai, pertahankan nomor, urutan opsi, dan kunci. Tandai koreksi
   isi yang memerlukan perubahan kunci.

7. Ringkasan. Isi wordChange.summaryForm dengan indeks baris yang paling
   mewakili perubahan bentuk, dihitung dari 0. Tulis tiga butir berbeda
   pada wordChange.checklist yang memeriksa petunjuk, pilihan bentuk, dan
   kecocokan makna. Ringkas juga tiga gagasan berbeda di teaching.summary.
   Buat tugas menulis dalam situasi baru, contoh jawaban, terjemahan
   bilingual, dan satu petunjuk untuk memeriksa jawaban sendiri.

NUANSA PER ID

- G016 〜が見える. Gunakan situasi ketika sesuatu terlihat dari suatu tempat
  atau dalam kondisi tertentu. Tandai yang terlihat dengan が. Bedakan
  keterlihatan dari tindakan sengaja melihat dengan 見る dan kemampuan atau
  kesempatan melihat dengan 見られる lewat contoh yang jelas.
- G017 〜が聞こえる. Gunakan situasi ketika bunyi sampai ke telinga, misalnya
  musik dari ruangan sebelah. Tandai bunyinya dengan が. Bandingkan dengan
  mendengarkan secara sengaja memakai 聞く, atau dengan konteks yang menyoroti
  kemampuan dan kesempatan lewat 聞ける.
- G025 〜てもらいたい. Nyatakan bantuan atau tindakan yang ingin diterima
  pembicara. Jika pelakunya disebut, pakai に pada contoh utama. Dalam
  perbandingan dengan 〜てほしい, tunjukkan bagaimana もらう menempatkan
  pembicara sebagai penerima tindakan. Jelaskan fungsi ujaran sesuai konteks.
- G053 〜ばよかった. Gunakan situasi setelah hasil diketahui. Tunjukkan tindakan
  yang sekarang diharapkan sudah dilakukan, atau bentuk 〜なければよかった
  untuk tindakan yang disesali telah dilakukan. Jaga arah penyesalan
  dalam terjemahan, misalnya “seharusnya tadi” atau “I should have”.
- G054 〜といい. Ajarkan harapan untuk hasil yang belum pasti. Jika memberi
  contoh saran, tunjukkan petunjuk konteks atau penutup kalimat yang
  mendukung pembacaan itu. Terjemahkan harapan dan saran secara berbeda.
- G071 〜がる. Pilih kata perasaan yang lazim memakai がる. Berikan perilaku
  yang dapat diamati sebagai dasar. Bedakan pengamatan dari pernyataan
  langsung tentang perasaan sendiri. Konteks seperti よく memperjelas
  pembacaan berulang. Hindari memperlakukan setiap kata sifat sebagai dasar.
- G072 〜がっている. Tunjukkan tanda reaksi yang sedang terlihat dalam
  situasi konkret. Bandingkan dengan がる menggunakan penanda waktu,
  misalnya 今 dan よく. Bentuk biasa がっている berpadanan dengan bentuk
  sopan がっています untuk reaksi yang sama. Contoh satu baris visual
  adalah base 寒[さむ]がる, stem 寒[さむ]が, plain っている, polite っています.
- G073 〜たがる. Tunjukkan tanda keinginan seseorang untuk melakukan tindakan,
  misalnya sering meminta pergi atau berulang kali mencoba sesuatu.
  Bentuk dari pangkal kata kerja sebelum ます + たがる. Bandingkan dengan
  たい untuk keinginan yang disampaikan langsung oleh pembicara.
- G074 〜たがっている. Fokus pada tanda keinginan yang sedang tampak,
  misalnya seseorang terus menunjuk permainan yang ingin dicobanya.
  Bandingkan dengan たがる dalam konteks kebiasaan dan tunjukkan
  hubungan bentuk たがっている dan たがっています.
- G075 〜てほしい. Nyatakan tindakan yang diharapkan dari orang lain.
  Jika pelakunya disebut dengan に, jelaskan siapa yang melakukan tindakan.
  Bandingkan dengan 〜がほしい untuk benda yang diinginkan. Dalam dialog,
  buat hubungan pembicara dan lawan bicara mendukung cara menyampaikannya.
- G076 〜がほしい. Tandai benda yang diinginkan dengan が dan jelaskan
  siapa yang menginginkannya. Bandingkan dengan たい untuk tindakan sendiri
  dan てほしい untuk tindakan orang lain. Utamakan contoh dari sudut
  pandang pembicara atau pertanyaan kepada lawan bicara.
- G077 〜がする. Pakai kata benda yang lazim untuk bunyi, bau, atau sensasi.
  Berikan petunjuk tentang apa yang tertangkap dan bagaimana hal itu
  dirasakan atau dikenali. Gunakan 聞こえる sebagai pembanding jika konteksnya
  bunyi dan jelaskan perbedaan fokus tanpa membuat pemisahan mutlak.
- G090 〜てよかった. Tunjukkan rasa lega atau senang setelah tindakan atau
  hasil diketahui. Gunakan 〜なくてよかった bila rasa lega berasal dari
  sesuatu yang tidak dilakukan atau tidak terjadi. Bandingkan dengan
  〜ばよかった melalui perbedaan hasil aktual dan penilaian pembicara.

SOROTAN DAN BAHASA

- Isi highlights.context dan highlights.focus dengan potongan Jepang
  yang sama persis dengan teks, termasuk anotasi furigana. Kutipan utama
  harus punya setidaknya satu sorotan konteks dan satu sorotan bentuk
  kata yang terlihat terpisah. Buat semua potongan unik di kedua daftar.
  Pilih batas yang tidak memotong kanji dan anotasi bacaannya. Gunakan
  sorotan konteks untuk petunjuk seperti waktu, objek, atau sumber persepsi,
  dan sorotan fokus untuk bentuk yang sedang dipelajari atau dibandingkan.
- Tulis semua prosa lokal sebagai [Indonesia, English], termasuk judul,
  label, konteks, terjemahan, glos, prompt latihan, dan umpan balik tiap opsi.
  Kedua bahasa harus menyampaikan sudut pandang, waktu, harapan, dan negasi
  yang sama. Jika kalimat melaporkan pengamatan, pertahankan nuansa
  seperti “terlihat” atau “shows signs of” saat dibutuhkan.
- Tulis contoh dan pilihan jawaban sebagai string Jepang yang sama untuk
  kedua bahasa. Tambahkan furigana pada setiap kanji pada field Jepang,
  misalnya 聞[き]こえる. Gunakan teks polos tanpa tag atau entitas HTML.

FORMAT KELUARAN

Keluarkan satu blok JavaScript valid dengan satu export default untuk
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
  wordChange: {
    headings: { meaning, formation, examples, usage, practice, summary },
    meaning: { ja, translation },
    contextNote,
    highlights: { context: [ja], focus: [ja] },
    forms: [{ label, base, stem, plain, polite, gloss }],
    withObject: { ja, translation },
    withoutObject: { ja, translation },
    checklist: [{ label, note }],
    summaryForm,
  },
  questions: [{ number, skill, stem, prompt,
                choices: [[ja, feedback]], correctOptionId }],

- Gunakan string Jepang untuk formation utama, ja, from, to, base, formed,
  stem pada wordChange.forms, plain, polite, sample, wrong, dan right pada
  mistakes. Setiap base harus diawali persis oleh stem yang tidak kosong
  dan masih punya bagian tambahan. Buat base berbeda pada tiap baris.
  Pilih summaryForm yang menunjuk baris yang tersedia. Gunakan pasangan
  prosa untuk setiap butir pitfalls dan teaching.summary.
- Pada soal, isi stem dengan teks Jepang bila perlu, atau string kosong.
  Gunakan skill form, meaning, application, context, nuance, correction,
  atau exam. Empat opsi mengikuti urutan a, b, c, d. correctOptionId
  berisi huruf yang menunjuk jawaban benar.
- Periksa semua field bilingual, kealamian contoh Jepang, kecocokan setiap
  sorotan dengan kutipan, bentuk hasil, dan semua kunci sebelum menjawab.
```

## ID dalam strand

| ID | Unit | Pola | Objective |
| --- | --- | --- | --- |
| G016 | U03 | `〜が見える` | What naturally comes into view |
| G017 | U03 | `〜が聞こえる` | What naturally reaches your ears |
| G025 | U04 | `〜てもらいたい` | Saying whose help you would like |
| G053 | U08 | `〜ばよかった` | I should have ... (regret) |
| G054 | U08 | `〜といい` | I hope ... / it would be good if ... |
| G071 | U11 | `〜がる` | Showing signs of a feeling |
| G072 | U11 | `〜がっている` | Appearing to feel something now |
| G073 | U11 | `〜たがる` | Showing a desire to do something |
| G074 | U11 | `〜たがっている` | Currently appearing to want to ... |
| G075 | U11 | `〜てほしい` | Wanting another person to do something |
| G076 | U11 | `〜がほしい` | Wanting a thing |
| G077 | U11 | `〜がする` | Perceiving a sound, smell, or feeling |
| G090 | U13 | `〜てよかった` | I am glad that ... |

Saat mengintegrasikan materi baru, daftarkan modul di `content/learn/n4/grammar.mjs`, tambahkan ID ke `previewObjectives` di `scripts/build-n4.mjs`, dan jalankan `npm run learn:preview`. Sebagian label di `src/WordChangePanels.tsx` masih mengikuti `G071`, termasuk label **Fungsi を**, **Reaksi berulang**, dan **Reaksi saat ini**. Sesuaikan label dan langkah visual dengan bentuk yang benar-benar dipelajari saat mengintegrasikan pola yang punya fungsi lain.
