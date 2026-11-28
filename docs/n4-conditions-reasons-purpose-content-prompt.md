# Prompt Konten Grammar N4 Conditions, Reasons & Purpose

Gunakan prompt ini untuk menulis **satu pola per permintaan**. Ganti `[GXXX]` dengan ID pilihanmu dari tabel di bawah. `G042` bisa dikerjakan pertama karena sudah menjadi pembanding bagi `G043` di pratinjau Obo.

## Prompt siap disalin

```text
Kamu adalah penulis materi grammar JLPT N4 untuk Obo. Tulis satu pelajaran
bilingual untuk ID [GXXX] dalam strand Conditions, Reasons & Purpose.
Pembaca sudah menyelesaikan N5. Setelah belajar, mereka perlu bisa membaca
fungsi dua bagian kalimat dan memakai pola dalam situasi sehari-hari.

SUMBER

- Ambil id, unitId, pattern, objectiveEn, dan strand dari baris untuk ID
  tersebut di resources/syllabus/JLPT_N4_Canonical_Content_Inventory_N5_Format.xlsx.
  Jika workbook tidak bisa dibaca, minta pengguna memberikan barisnya.
- Ikuti struktur modul content/learn/n4/grammar/G043.mjs dan tata letak
  Pasangan Klausa di docs/mockups/n4-conditions-reasons-purpose/02-pasangan-klausa-tab-kiri/.
  Tentukan sendiri isi dan label berdasarkan fungsi pola yang dipilih.

TUJUH HALAMAN

1. Makna. Buat satu situasi konkret. Tampilkan satu kalimat Jepang dalam dua
   bagian dengan label peran yang pendek. Gunakan peran yang cocok, misalnya
   Syarat → Respons, Alasan → Tindakan, Tujuan → Usaha, atau Keadaan → Hasil
   di luar dugaan. Pada pola tujuan, jelaskan bahwa bagian pertama menyebut
   tujuan yang diupayakan melalui tindakan pada bagian kedua. Isi teaching.situation,
   teaching.meaning, dan clausePairs.meaning. Gunakan kalimat yang sama pada
   contoh pertama dan jaga maknanya saat pasangan itu muncul di Ringkasan.

2. Pola. Tulis rumus serta langkah pembentukan. Isi teaching.formation.steps
   dan sekurangnya dua baris teaching.formation.rows. Isi pula clausePairs.forms
   dengan sekurangnya dua contoh bentuk. Gunakan base untuk bentuk awal,
   past untuk bentuk yang menerima sambungan sesuai pola, dan result untuk
   bentuk setelah disambung. Pada sambungan langsung, base dan past boleh
   berisi bentuk yang sama. Pilih kelas kata yang benar-benar relevan.
   Jika pola terbatas pada satu kelas, variasikan kata atau bentuk dalam
   kelas itu. Jelaskan sambungan yang sering tertukar serta batas penggunaannya.

3. Contoh. Tulis tepat tiga contoh berurutan di teaching.examples, yaitu satu
   kalimat, dialog singkat A/B, dan bacaan singkat. Berikan konteks, terjemahan,
   dan catatan untuk setiap contoh. Awali ucapan dengan A: dan B: pada baris
   terpisah di ketiga bahasa. Di clausePairs.examples, ambil tepat satu
   pasangan dari setiap contoh dalam urutan yang sama. Pasangan harus
   berasal dari kalimat yang benar-benar ada di contoh lengkap. Isi
   examplesNote dengan konteks yang diperlukan untuk memahami kutipan.

4. Penggunaan. Buat dua atau tiga kasus yang mengajarkan petunjuk berbeda,
   misalnya maksud pembicara, fakta yang sudah terjadi, konsekuensi yang
   diantisipasi, atau ragam bahasa. Setiap unsur clausePairs.uses berisi
   label situasi, dua bagian Jepang, dan terjemahan utuh. Isi teaching.usage.when
   dengan petunjuk kapan memakai pola dan teaching.usage.nuance dengan
   batas pemakaian yang penting.

5. Perbandingan. Pilih satu pola yang mudah tertukar. Buat dua kalimat yang
   memakai konteks sebanding agar jelas bagian mana yang mengubah makna.
   Simpan urutan kalimat yang sama di teaching.contrast dan clausePairs.comparison.
   Beri label tiap pasangan dan, jika perannya berbeda, isi roles khusus
   pada pasangan tersebut. Gunakan takeaway untuk menjelaskan petunjuk
   pemilihan. Tambahkan setidaknya satu kesalahan bentuk atau penggunaan,
   kalimat perbaikan, dan alasan yang menunjuk unsur yang menentukan.
   Simpan alternatif yang gramatikal dengan nuansa berbeda di Perbandingan.

6. Latihan. Buat empat soal bernomor 1–4 yang menguji bentuk, makna,
   pemakaian dalam konteks, dan perbedaan dengan pola serupa. Tentukan fakta,
   tujuan ucapan, atau ragam bahasa agar tepat satu opsi memenuhi soal.
   Beri empat opsi Jepang yang berbeda serta umpan balik spesifik untuk
   tiap opsi dalam bahasa Indonesia dan Inggris. Untuk opsi berupa dua
   klausa, letakkan 、 pertama tepat di batas kedua bagian agar ulasan
   setelah pengguna menjawab bisa memisahkannya dengan benar. Selaraskan
   peran kedua bagian pada opsi benar dengan clausePairs.roles. Bila
   menerjemahkan ulang soal yang sudah dipakai, pertahankan nomor, urutan
   opsi, dan kunci. Tandai koreksi isi yang memang memerlukan perubahan kunci.

7. Ringkasan. Tulis tiga petunjuk singkat yang mencakup makna, pembentukan,
   dan pemilihan pola. Berikan satu tugas menulis dalam konteks baru, satu
   contoh jawaban dengan terjemahan bilingual, dan satu petunjuk pemeriksaan
   mandiri. Gunakan clausePairs.writingHeading yang menyebut tugasnya.

NUANSA PER ID

- G042 〜と. Ajarkan pemicu dan hasil yang biasa, otomatis, atau dapat
  diprediksi, misalnya saat tombol ditekan. Bandingkan dengan たら yang
  dapat diikuti ajakan atau permintaan. Untuk latihan, beri konteks yang
  membedakan pelaporan hasil rutin dari instruksi kepada pendengar.
- G043 〜たら. Bedakan keadaan yang mungkin terjadi dari tindakan yang
  dilakukan sesudah sebuah kejadian. Bentuk た ikut membentuk たら dan
  syaratnya bisa berada di masa depan. Tunjukkan だったら untuk kata benda
  dan kata sifat な jika contoh menggunakannya.
- G044 〜なら. Gunakan premis yang disebut lawan bicara atau diandaikan;
  respons bisa berupa saran sebelum kejadian dalam premis. Buat konteks
  yang membuat sumber premis dan urutan tindakan jelas.
- G045 〜ば. Tunjukkan bentuk yang berlaku untuk jenis kata yang dipakai.
  Bedakan syarat yang mendukung hasil dari contoh たら yang mengutamakan
  urutan kejadian. Jika membahas ajakan atau perintah, jelaskan batasnya
  dengan contoh konkret dan pertimbangkan apakah syaratnya berupa keadaan.
- G046 〜ないと. Tunjukkan tindakan yang tidak dilakukan dan akibat yang
  dikhawatirkan. Jelaskan bagaimana ujaran yang berhenti di ないと dapat
  menyiratkan keharusan. Gunakan kalimat berakibat lengkap pada pasangan
  klausa utama agar kedua bagian bisa ditampilkan.
- G047 〜ば〜ほど. Tunjukkan peningkatan derajat pada tindakan atau sifat
  dan perubahan hasil yang mengikutinya. Peragakan bentuk ば dan ほど
  sebagai satu kesatuan sebelum memisahkannya dari bagian hasil.
- G049 〜ても. Ajarkan hasil yang tetap berlaku walaupun kondisi berubah,
  baik melalui kondisi yang diandaikan maupun keadaan yang benar terjadi
  sesuai konteks. Bedakan hubungan ini dari syarat yang menentukan hasil.
- G050 N＋でも. Fokus pada konsesi setelah kata benda, misalnya keadaan
  atau kategori orang yang mungkin dianggap sebagai pengecualian.
  Gunakan konteks yang menunjukkan bahwa hasil juga berlaku untuk N.
- G051 いくら〜ても. Tunjukkan derajat, jumlah, atau pengulangan yang
  tidak mengubah hasil. Bedakan maknanya dari 〜ても tanpa penekanan
  derajat. Dalam terjemahan, gunakan padanan seperti “seberapa pun” atau
  “berapa kali pun” yang cocok dengan verba dan konteks.
- G063 〜ので. Tunjukkan keadaan yang memberi alasan untuk tindakan atau
  keputusan. Sertakan sambungan なので untuk kata benda atau kata sifat
  な bila relevan. Bandingkan dengan から melalui konteks dan cara memberi
  alasan. Keduanya dapat muncul dalam ragam sopan.
- G064 〜のに. Buat konteks yang menunjukkan hasil yang berlawanan dengan
  harapan, terutama untuk kejadian yang diperlakukan sebagai fakta.
  Tunjukkan なのに untuk kata benda dan kata sifat な jika relevan.
  Buat perbedaan dengan konsesi ても terlihat dari fakta dan harapannya.
- G065 〜ために. Tunjukkan tujuan yang ingin dicapai dan tindakan yang
  sengaja dilakukan untuk mencapainya. Bedakan dari sebab pada G066 dan
  gunakan konteks yang menjelaskan siapa yang bertindak serta tujuannya.
- G066 〜ため. Tunjukkan sebab dan akibat yang dilaporkan, misalnya pada
  pengumuman. Fokus pada fungsi kausal dan ragam penjelasan yang cenderung
  formal. Dalam perbandingan dengan G065, jelaskan beda hubungan antarklausa
  karena bentuk ため sendiri dapat muncul dalam beberapa fungsi.
- G067 〜ように. Jelaskan keadaan yang diupayakan, misalnya agar mampu
  melakukan sesuatu atau agar gangguan tidak terjadi, serta tindakan
  untuk mencapainya. Bandingkan dengan ために memakai contoh yang menonjolkan
  tujuan tindakan dan keadaan yang diharapkan. Pertahankan negasi dalam
  terjemahan seperti “agar tidak” dan “so that ... does not”.
- G068 〜おかげで. Tunjukkan sumber bantuan atau sebab yang dinilai positif
  oleh pembicara. Pada contoh utama, buat manfaatnya jelas dari hasil.
  Jelaskan unsur penilaian itu saat membandingkan dengan ので atau せいで.
- G069 〜せいで. Tunjukkan sebab yang dipandang merugikan atau dipersalahkan
  oleh pembicara. Pada contoh utama, beri konsekuensi yang jelas dan jaga
  atribusi tersebut dalam kedua terjemahan.
- G136 〜場合は. Tunjukkan tindakan yang berlaku jika suatu keadaan terjadi,
  misalnya dalam panduan atau pengumuman. Jelaskan bentuk N の場合は jika
  dipakai. Bedakan fungsi menetapkan ketentuan dari instruksi percakapan
  dengan たら melalui situasi yang jelas.

BAHASA DAN DATA

- Tulis semua prosa lokal sebagai [Indonesia, English]. Ini mencakup judul,
  label peran, label bentuk, judul setiap halaman, konteks, catatan,
  terjemahan, prompt soal, dan umpan balik setiap opsi. Gunakan bahasa
  Inggris yang alami dan periksa apakah kedua bahasa menjaga urutan,
  hubungan sebab atau tujuan, negasi, dan maksud pembicara.
- Tulis bagian Jepang sebagai satu string bersama. Tambahkan furigana
  pada setiap kanji di field Jepang sesuai format sumber, misalnya
  雨[あめ]が降[ふ]ったら. Gunakan teks polos tanpa tag atau entitas HTML.
- Di setiap pasangan, left dan right mengikuti urutan Jepang. Simpan
  terjemahan utuh untuk keduanya. Terjemahan boleh menukar urutan klausa
  demi kealamian selama hubungan dan label perannya tetap jelas.
  Tetapkan roles default sesuai pola, dan isi kedua label jika menggunakan
  roles khusus pada satu pasangan. Simpan tanda pemisah di luar fragmen
  left dan right agar kalimat gabungan dapat memakai satu tanda 、.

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
  clausePairs: {
    headings: { meaning, formation, examples, usage, practice, summary },
    roles: { left, right },
    meaning: { left, right, translation, roles },
    forms: [{ label, base, past, result }],
    examples: [{ label, left, right, translation, roles }],
    examplesNote,
    uses: [{ label, left, right, translation, roles }],
    comparison: [{ label, left, right, translation, roles }],
    writingHeading,
  },
  questions: [{ number, skill, stem, prompt,
                choices: [[ja, feedback]], correctOptionId }],

- roles di dalam pasangan bersifat opsional. roles pada clausePairs wajib
  berisi dua label bilingual. left dan right pada pasangan adalah teks
  Jepang. formation utama, from, to, base, past, formed, result, sample,
  wrong, dan right pada mistakes juga berupa string Jepang.
- pitfalls dan teaching.summary berisi beberapa pasangan prosa. Untuk
  questions, isi stem dengan teks Jepang jika diperlukan atau string kosong.
  Gunakan skill dari form, meaning, application, context, nuance, correction,
  atau exam. Empat pilihan dipetakan ke a, b, c, d. correctOptionId menunjuk
  jawaban dalam urutan tersebut.
- Periksa semua field bilingual, kealamian contoh Jepang, keselarasan kedua
  peran, dan kecocokan semua kunci dengan soal dan umpan balik.
```

## ID dalam strand

| ID | Unit | Pola | Objective |
| --- | --- | --- | --- |
| G042 | U07 | `〜と` | Natural or predictable results |
| G043 | U07 | `〜たら` | If / when something happens |
| G044 | U07 | `〜なら` | If that is the case ... |
| G045 | U07 | `〜ば` | Conditional form |
| G046 | U07 | `〜ないと` | If not ... (warning or necessity) |
| G047 | U07 | `〜ば〜ほど` | The more ..., the more ... (enrichment) |
| G049 | U08 | `〜ても` | Even if / although |
| G050 | U08 | `N＋でも` | Even if it is N / even N |
| G051 | U08 | `いくら〜ても` | No matter how much / many times |
| G063 | U10 | `〜ので` | Because / since (explanatory reason) |
| G064 | U10 | `〜のに` | Although / despite / even though |
| G065 | U10 | `〜ために` | In order to / for the purpose of |
| G066 | U10 | `〜ため` | Due to / because of (formal cause) |
| G067 | U10 | `〜ように` | So that / in order that |
| G068 | U10 | `〜おかげで` | Thanks to ... |
| G069 | U10 | `〜せいで` | Because of ... (unfavorable cause) |
| G136 | U20 | `〜場合は` | In the event that / when |

Saat mengintegrasikan materi baru, daftarkan modul di `content/learn/n4/grammar.mjs`, tambahkan ID ke `previewObjectives` di `scripts/build-n4.mjs`, dan jalankan `npm run learn:preview`. Beberapa label Pola dan instruksi di `src/ClausePairPanels.tsx` masih khusus untuk `G043`, termasuk rujukan ke bentuk た dan contoh bel. Saat menambahkan pola lain, sesuaikan teks tampilan dengan fungsi pola dan bentuk yang diisikan pada `clausePairs.forms`.
