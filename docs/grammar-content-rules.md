# Aturan Konten Grammar v2

Panduan ini berlaku untuk materi di `content/learn/grammar-v2/Gxxx.mjs`. Isinya merangkum kontrak authoring dan validator proyek agar konten dapat dimuat pada preview lokal dan disiapkan untuk review editorial.

Lulus validasi struktur tidak otomatis berarti bahasa, penjelasan, atau kunci jawaban sudah benar dan disetujui untuk rilis.

Jumlah isi penjelasan sekarang fleksibel: tidak ada kuota tetap atau batas maksimum item. Daftar yang diperlukan minimal satu item; variasi, grup kata kerja, koreksi, dan unsur bantuan boleh kosong jika tidak relevan. Tujuh halaman, tiga jenis contoh utama, serta empat soal dengan empat pilihan/feedback tetap dipertahankan. Dialog dan bacaan minimal dua giliran/kalimat.

## 1. Identitas dan pendaftaran file

- Nama file mengikuti bentuk `G003.mjs`: huruf `G`, tiga digit, lalu `.mjs`.
- Setiap file menggunakan `export default` untuk satu objek materi.
- Nilai `id` harus cocok dengan nama file, misalnya `id: 'G003'`.
- ID harus sudah ada dalam kurikulum dasar. Overlay v2 memperbarui materi yang ada; menambahkan ID baru memerlukan perubahan kurikulum tersendiri.
- Daftarkan file yang ingin diaktifkan di `lessonFiles` dalam `content/learn/grammar-v2/index.mjs`, tanpa duplikasi.
- File yang tidak terdaftar tidak dimuat oleh preview maupun publikasi v2.
- Pertahankan identitas kurikulum: `unitId`, `pattern`, `strand`, `track`, dan `prerequisite`. Jika disertakan dalam overlay, nilainya harus sama dengan sumber dasar.

Contoh penambahan file ke manifest:

```js
export const lessonFiles = [
  'G003.mjs',
  'G007.mjs',
  'G018.mjs',
  'G033.mjs',
  'G040.mjs',
  'G103.mjs',
  'G115.mjs',
];
```

Pertahankan file aktif lain yang sudah ada saat mengedit daftar tersebut.

## 2. Field utama yang wajib diisi

Field berikut ditulis pada tingkat utama objek yang diekspor, bukan dibungkus dalam objek `teaching`. Composer akan membentuk `teaching` secara otomatis.

| Field | Ketentuan |
| --- | --- |
| `id` | Sesuai nama file dan ID kurikulum dasar. |
| `heading` | Judul konsep yang spesifik. |
| `definition` | Definisi fungsi grammar. |
| `indonesianContrast` | Penjelasan perbedaan atau sumber kebingungan bagi penutur Indonesia. |
| `meaning` | Penjelasan materi minimal 150 karakter; gunakan `\n\n` untuk memisahkan paragraf. |
| `visual` | Model konsep, caption, dan minimal satu item. |
| `decisions` | Minimal satu langkah keputusan dan satu kasus batas. |
| `comparison` | Judul, dua label pembanding, dan minimal satu baris perbandingan. |
| `examples` | Tepat tiga contoh berbeda dengan urutan yang ditentukan. |
| `production` | Tugas produksi beserta bantuan, rubrik, contoh jawaban, terjemahan, dan catatan. |
| `questions` | Tepat empat soal dengan empat pilihan dan empat feedback per soal. |

Field teks wajib harus berupa string yang berisi teks. Jangan menghilangkannya, mengisinya dengan `''`, atau memakai spasi saja.

`title` bersifat opsional. Jika disertakan, nilainya harus berupa teks yang tidak kosong.

## 3. Aturan teks dan anotasi Jepang

- Penjelasan ditulis dalam bahasa Indonesia yang spesifik untuk materi tersebut.
- Gunakan anotasi `漢字[かな]` untuk setiap rangkaian kanji dalam teks Jepang.
- Bacaan dalam kurung siku menggunakan kana, bukan romaji.
- Anotasi berlaku untuk kalimat contoh, bentuk visual, stem dan pilihan soal berbahasa Jepang, contoh produksi, serta kutipan Jepang dalam penjelasan.
- Validator panel khusus juga memeriksa anotasi secara rekursif pada semua teks yang mengandung kanji.
- Jangan menggunakan HTML atau anotasi kurung siku yang tidak lengkap.
- Jangan menyertakan romaji, placeholder seperti `TODO`, `PLACEHOLDER`, atau `lorem ipsum`, karakter pengganti rusak `�`, maupun dua tanda tanya berurutan (`??`).

Contoh anotasi yang benar:

```js
ja: '田中[たなか]さんは先生[せんせい]です。'
```

### Bold pada penjelasan

Gunakan pasangan `**...**` untuk menebalkan bagian teks pada field penjelasan yang ditampilkan melalui `LessonText`, misalnya `definition`, `meaning`, `indonesianContrast`, catatan `note`, langkah keputusan, isi perbandingan, dan rubrik produksi.

```js
definition: 'Kata sifat い **tetap lengkap** sebelum です.'
```

Teks Jepang dapat berada di dalam bold. Letakkan anotasi bacaan lengkap di dalam pasangan yang sama:

```js
note: 'Pertahankan **面白[おもしろ]い** sebelum penutup sopan.'
```

- Gunakan tepat dua bintang pembuka dan dua bintang penutup, dengan isi yang tidak kosong.
- Tempelkan penanda pada teks: gunakan `**teks**`, bukan `** teks **`.
- Satu pasangan bold tidak melintasi pergantian baris. Tutup bold sebelum `\n`; untuk paragraf berikutnya, buka pasangan baru.
- Beberapa pasangan bold dalam satu penjelasan diperbolehkan.
- Untuk kutipan Jepang yang berkesinambungan, sebaiknya lingkupi seluruh frasa beserta akhirannya, misalnya `**面白[おもしろ]いです**`. Jika bold memotong rangkaian Jepang, setiap potongan diproses terpisah sehingga spasi pemisah kata Kana pada batas bold dapat berbeda; bacaan anotasinya tetap dipertahankan.
- Penanda yang tidak lengkap, isi berupa spasi saja, dan tiga bintang tetap ditampilkan sebagai teks biasa.
- Dukungan ini terbatas pada bold inline; italic, tautan, heading Markdown, dan HTML tidak diaktifkan.
- Simpan bentuk sumber Jepang, pola, stem, dan pilihan jawaban sebagai teks biasa; field yang ditampilkan langsung oleh `Japanese` tidak mengurai bold. Teks yang ditampilkan langsung sebagai string juga tidak mengurai bold.
- Gunakan bold secukupnya untuk poin penting. Aturan isi, anotasi, review, dan publikasi tetap berlaku.

## 4. Visual konsep

`visual.kind` harus salah satu dari:

```text
position, focus, anatomy, formation, frame, timeline
```

`visual` wajib mempunyai:

- `kind`: jenis model konsep.
- `caption`: penjelasan model yang tidak kosong.
- `items`: minimal satu item, masing-masing memiliki `label`, `form`, dan `description`.

`form` harus berisi teks dan menggunakan anotasi kanji yang lengkap. Pilih model berdasarkan konsep yang dijelaskan; kelompok kurikulum tidak menentukan satu jenis visual secara mutlak.

## 5. Keputusan dan perbandingan

`decisions` wajib memiliki:

- `steps`: minimal satu langkah yang bermakna, tanpa batas maksimum.
- `borderline`: satu objek dengan `situation`, `choice`, dan `reason` yang tidak kosong.

Kasus batas sebaiknya berupa situasi baru yang menjelaskan alasan pemilihan bentuk serta mengakui alternatif yang valid.

`comparison` wajib memiliki:

- `title`, `leftLabel`, dan `rightLabel`.
- `rows`: minimal satu baris, masing-masing dengan `aspect`, `left`, dan `right`.

Bandingkan aspek yang berguna. Jangan mengarang perbedaan atau menyebut bentuk yang valid sebagai salah hanya untuk memenuhi tabel.

## 6. Tiga contoh wajib

Array `examples` utama harus berisi tepat tiga contoh dalam urutan ini:

| Urutan | `kind` | Ketentuan |
| --- | --- | --- |
| 1 | `sentence` | Kalimat tunggal dalam konteks yang jelas. |
| 2 | `dialogue` | Minimal dua giliran; gunakan penanda pembicara pada awal baris, termasuk `A:` dan `B:`. |
| 3 | `reading` | Bacaan koheren minimal dua kalimat. |

Setiap contoh wajib memiliki `kind`, `context`, `ja`, `translation`, dan `note`. Nilai `ja` ketiga contoh harus berbeda.

Contoh satu objek yang lengkap:

```js
{
  kind: 'sentence',
  context: 'Perkenalan pertama di kelas.',
  ja: '私[わたし]は学生[がくせい]です。',
  translation: 'Saya seorang pelajar.',
  note: 'は menandai topik yang sedang dibicarakan.',
}
```

Untuk dialog, pisahkan giliran dengan `\n`:

```js
ja: 'A：あなたは学生[がくせい]ですか。\nB：はい、学生[がくせい]です。'
```

Validator menghitung kalimat bacaan menggunakan tanda `。`, `！`, dan `？`. Gunakan tanda akhir kalimat Jepang agar jumlahnya dikenali dengan benar.

### Contoh utama dan contoh panel adalah data terpisah

`examples` utama berbeda dari `particlePages.examples`, `demonstrativePages.examples`, `verbPages.examples`, atau `sentencePages.examples`.

Mengisi `note` di panel khusus tidak memenuhi kewajiban `note` pada `examples` utama. Error `G003 teaching example note kosong`, misalnya, berarti ada contoh utama G003 yang tidak memiliki catatan berisi teks.

## 7. Empat soal tersimpan

Urutan soal harus mengikuti kemampuan berikut:

| Urutan | Kemampuan | ID yang dibuat composer |
| --- | --- | --- |
| 1 | Konteks (`context`) | `Gxxx-Q4` |
| 2 | Makna atau nuansa (`nuance`) | `Gxxx-Q5` |
| 3 | Koreksi (`correction`) | `Gxxx-Q6` |
| 4 | Penerapan bergaya JLPT (`exam`) | `Gxxx-Q7` |

Setiap soal ditulis dengan struktur berikut:

```js
{
  prompt: 'Lengkapi perkenalan diri berikut.',
  stem: '私[わたし]＿＿アニです。',
  options: ['は', 'を', 'に', 'の'],
  answer: 0,
  feedback: [
    'Tepat. は membuka topik saya dalam perkenalan ini.',
    'を menandai objek tindakan, bukan topik dalam perkenalan ini.',
    'に tidak menandai topik dalam pola identitas ini.',
    'の menghubungkan kata benda dan tidak melengkapi pola ini.',
  ],
}
```

Ketentuannya:

- `prompt` wajib berisi instruksi.
- `stem` wajib berupa string; boleh `''` jika tidak diperlukan.
- `options` berisi tepat empat teks berbeda yang tidak kosong.
- `answer` berupa bilangan bulat 0–3: `0` berarti pilihan pertama.
- `feedback` berisi tepat empat teks berbeda yang tidak kosong, sesuai urutan pilihan.
- Jangan memuji pilihan salah dengan awalan `Tepat.` atau `Benar.`.
- Jelaskan alasan untuk setiap pilihan yang sebenarnya, termasuk pengecohnya.
- Jangan menyebut huruf pilihan dalam feedback karena pilihan dapat diacak.
- Pastikan hanya ada satu jawaban yang jelas dalam konteks soal.
- Jangan membocorkan pola jawaban dalam instruksi soal.

Jangan menaruh metadata penilaian seperti `correctOptionId`, `optionFeedback`, atau `questionFeedback` di dalam konten pengajaran. Composer membuat metadata penilaian dari array `questions`.

## 8. Tugas produksi

`production` wajib memiliki:

| Field | Ketentuan |
| --- | --- |
| `prompt` | Instruksi menulis yang tidak kosong. |
| `given` | Unsur bantuan secukupnya; boleh array kosong. Setiap unsur yang ada berisi teks. |
| `rubric` | Minimal satu poin evaluasi yang berisi teks. |
| `sample` | Contoh jawaban Jepang dengan anotasi lengkap. |
| `translation` | Terjemahan contoh jawaban. |
| `note` | Catatan untuk tugas atau contoh jawaban. |

`sample` menjadi bukti editorial. UI saat ini tidak menyediakan tombol contoh jawaban; tulisan mandiri tetap tidak dinilai otomatis.

## 9. Field yang diwarisi dari materi dasar

Overlay v2 mewarisi field pengajaran dasar yang tidak diganti, termasuk `goal`, `situation`, `formation`, `usage`, `mistakes`, `contrast`, dan `summary`.

Composer mendukung penggantian eksplisit untuk `goal`, `situation`, `formation`, `mistakes`, dan `summary`. Jika tidak perlu diubah, field tersebut boleh tidak ditulis pada overlay.

Jika diganti, aturan berikut tetap berlaku:

- `goal` dan `situation` harus berisi teks.
- `formation.note` harus berisi teks.
- `formation.steps` minimal satu item, masing-masing memiliki `from`, `to`, dan `note`.
- `formation.rows` minimal satu item, masing-masing memiliki `base`, `formed`, dan `note`.
- Bentuk Jepang pada langkah dan tabel harus memiliki anotasi lengkap.
- `mistakes` boleh kosong; setiap item yang ada memiliki `wrong`, `right`, dan `reason`; `wrong` tidak boleh sama dengan `right`.
- `summary` minimal satu poin; semua poin harus berbeda dan tidak kosong.

`formationPattern` dapat mengganti string pola pembentukan tingkat materi. Field ini berbeda dari objek `formation` yang berisi langkah dan tabel.

## 10. Layout dan panel khusus

`meaningPage` dan payload panel khusus bersifat opsional. Jika disertakan, layout dan visualnya harus cocok:

| `meaningPage.layout` | `visual.kind` | Payload panel yang sesuai |
| --- | --- | --- |
| `demonstratives` | `position` | `demonstrativePages` |
| `particles` | `focus` | `particlePages` |
| `verb-forms` | `formation` | `verbPages` |
| `sentence-patterns` | `frame` | `sentencePages` |
| `adjectives` | `anatomy` | `adjectivePages` |
| `time-counters` | `timeline` | `timeCounterPages` |

Aturan Makna khusus:

- Demonstratives, Sentence Patterns, Adjectives dan Time & Counters memerlukan `example` dengan `ja` dan `translation`.
- Particles memerlukan minimal satu `examples`, masing-masing memiliki `label`, `description`, `ja`, dan `translation`, serta `note` pada `meaningPage`.
- Verb Forms memerlukan minimal satu `parts` dengan `form` dan `label`, `caption`, serta `example` dengan `ja` dan `translation`. `part.note` opsional, tetapi tidak boleh kosong jika disertakan.

Payload seperti `particlePages` tidak wajib hanya karena `meaningPage` dipakai. Namun, jika payload panel disertakan, keenam bagiannya harus lengkap:

| Bagian | Field dan jumlah |
| --- | --- |
| `formation` | `heading`, `pattern`, `note`, serta minimal satu `rows` dengan `use`, `ja`, `translation`. `explanation` opsional dan harus berisi teks jika ada. |
| `examples` | `heading`; `sentence` dan `reading` dengan `label`, `ja`, `translation`; `dialogue` dengan `label`, `note`, dan minimal dua `turns` berisi `ja`, `translation`. |
| `usage` | `heading`, `borderlineTitle`, minimal satu `steps`, serta `borderline` berisi teks. |
| `comparison` | `heading`, `leftLabel`, `rightLabel`, `mistakesHeading`; minimal satu `rows` dengan `aspect`, `left`, `right`; `mistakes` boleh kosong, setiap item memiliki `wrong`, `right`, `reason`. `note` opsional dan tidak boleh kosong jika ada. |
| `practice` | `heading` dan `intro`. Soal tersimpan tetap berasal dari `questions` utama. |
| `summary` | `heading`, minimal satu `points`, dan `production` dengan `heading`, `prompt`. |

Pengecualian per varian:

- Pada Particles, `usage.borderline` diganti dengan minimal satu `cases` berisi `ja` dan `description`, serta `usage.note`.
- Pada Verb Forms, `formation.rows` diganti dengan `groups` berisi `group`, `verb`, `stem`, `result`, dan `variants` berisi `use`, `ja`, `translation`. Keduanya boleh kosong atau berisi item sesuai materi, tanpa kuota tiga/empat entri.
- Pada `verbPages.tutor`, `formation.worked`, `formation.rows`, `usage.titles`, dan `summary.rubric` minimal satu item tanpa batas maksimum. Jumlah `usage.titles` harus sama dengan `verbPages.usage.steps`. `usage.examples`, `summary.given`, dan `practice.headings` boleh kosong; referensi judul soal tetap harus menunjuk ID soal aktif yang unik.
- Pada Verb Forms, header tabel pembentukan dapat ditentukan lewat `formation.headers` atau `tutor.formation.headers`, masing-masing `{verb,stem,result}`. Default-nya netral: Bentuk awal, Pangkal, Hasil. Jangan memasukkan label ～たいです ke materi lain.
- Sentence Patterns juga mendukung `sentencePages.tutor`. Bagian umum sama dengan tutor Verb Forms (makna, catatan contoh, judul langkah, contoh penggunaan, konteks pembanding, judul soal, bantuan menulis/rubrik). `formation` khusus kalimat memuat `intro`, `parts` (`form`,`label`), `worked` (`parts` berupa string dan `translation`), `rowsHeading`, `typeNote`, `questionHeading`, `turns` (`label`,`ja`,`translation`), dan `noteHeading`. Daftar wajib minimal satu item tanpa kuota tetap. Tabel contoh memakai `sentencePages.formation.rows`.
- Particles mendukung `particlePages.tutor` untuk tujuh halaman. Bagian umum mengikuti tutor Verb Forms; `summary.reminder: {ja,translation}` memberi contoh pengingat. `meaning` opsional memuat `explanation`, `conclusion`, `note: {heading,body}`, `example: {ja,translation}`, dan `contrast: {heading,body}`; model unsur berasal dari `visual.items`. `formation` opsional memuat `intro`, `parts`, `worked`, `rowsHeading`, `questionHeading`, `turns`, dan `noteHeading`, seperti model kalimat. Header kolom jenis memakai `typeHeading` opsional; `typeNote` muncul setelah tabel predikat, `answerNote` setelah tanya–jawab. Jumlah `worked.parts` harus cocok dengan `parts` agar kolom sejajar; jumlahnya fleksibel. `usage.titles` harus cocok jumlahnya dengan `particlePages.usage.steps`; contoh penggunaan, unsur bantuan dan judul soal boleh kosong. Payload tanpa tutor maupun tutor lama tanpa Makna/Pola tetap valid.
- Adjectives memakai `adjectivePages` dengan `tutor` lengkap. `tutor.meaning` mengikuti model frame Particles (`example`, `explanation`, `conclusion`, `note`, `contrast`), dengan unsur pada `visual.items`. `tutor.formation` mengikuti model frame dengan jumlah `parts` dan `worked.parts` yang cocok. Header tabel frame dapat memakai `headers: {type,example,translation}`; semua nilai wajib berisi teks sah jika header disertakan. Daftar penjelasan tetap fleksibel. `tutor.comparison.closingHeading` opsional menjadikan penutup sebagai catatan sand. Judul langkah harus cocok jumlahnya dengan `usage.steps`, dan judul soal harus menunjuk ID aktif yang unik. Tanpa `adjectivePages`, materi tetap memakai renderer sebelumnya.
- Demonstratives mendukung `demonstrativePages.tutor` opsional yang lengkap seperti tutor frame Adjectives. Pada Makna, `visual.items` menjadi pilihan acuan posisi, sehingga UI tidak menambahkan tanda tambah. Pada Pola, jumlah `parts` harus cocok dengan `worked.parts`; `questionContext` opsional menjelaskan situasi sebelum tanya–jawab. Semua daftar penjelasan tetap fleksibel, jumlah `usage.titles` mengikuti `usage.steps`, dan `practice.headings` hanya boleh menunjuk ID soal aktif yang unik. Payload tanpa tutor tetap valid dan memakai renderer lama.
- Time & Counters mendukung `meaningPage: {layout:'time-counters',example:{ja,translation}}` dengan visual `timeline`, serta `timeCounterPages` opsional yang memiliki enam bagian panel dan `tutor` lengkap. `tutor.meaning` mengikuti frame Makna, ditambah `timeline: {start,duration,end}`; setiap peran berisi `{ja,translation}`. Ketiga peran struktural ini membedakan titik pada jam dari rentang durasi, bukan tiga unsur kalimat yang dijumlahkan. Angka, satuan, kutipan dan terjemahan harus konsisten. `conclusion` menjadi caption diagram.
- Pada `timeCounterPages.tutor.formation`, isi `intro`, minimal satu `frames`, `rowsHeading`, `headers: {type,example,translation}`, `noteHeading`, dan `closing`. Setiap frame memiliki `heading`, `base`, `marker`, `example: {base,marker}`, serta `translation`. Daftar frame/rows tetap fleksibel; pasangan basis + penanda memiliki kolom yang sama pada rumus dan contoh. `summary.reminder: {ja,translation}` menentukan contoh pengingat terpisah; unsur bantuan/rubrik dan referensi ID soal mengikuti aturan tutor umum.
- `tutor.comparison.closing` opsional pada semua tutor. Jika disertakan, isinya tidak boleh kosong; `closingHeading` membutuhkan `closing` yang sah. Tanpa keduanya, panel berakhir setelah tabel/koreksi. Kalimat yang tetap gramatikal seperti 四時[よじ]ぐらい memakai `kind:'alternative'` tanpa coretan; kesalahan durasi seperti 三時間[さんじかん]ごろ memakai `kind:'form'`.
- Tutor frame mendukung `formation.questionContext` opsional berisi teks sah. Pada semua tutor, `comparison.closingExamples` opsional berisi nol atau lebih pasangan `{ja,translation}`. Contoh ditampilkan setelah penutup, di dalam catatan sand jika `closingHeading` disertakan. Daftar kosong tidak menampilkan contoh. Beri anotasi pada semua kanji, termasuk konteks tanya–jawab dan contoh penutup ini.
- Konteks contoh opsional berada di `tutor.examples.sentenceContext`, `dialogueContext`, dan `readingContext`; konteks penggunaan/perbandingan berada di `tutor.usage.context` dan `tutor.comparison.context`. Jika disertakan, teks harus berisi dan semua kanji harus beranotasi. Setiap koreksi panel boleh menambahkan `label`, `context`, dan `kind: 'form' | 'context' | 'alternative'`. Gunakan `form` untuk kesalahan bentuk, `context` untuk kalimat yang tidak sesuai data, dan `alternative` untuk kalimat awal gramatikal yang dialihkan ke tujuan percakapan lain. Tutor menampilkan `alternative` secara netral tanpa coretan merah.
- UI menyembunyikan tabel/kelompok koreksi/contoh bantuan yang kosong. Judul/data teks wajib yang tetap disertakan harus berisi teks sah, meskipun bagian opsionalnya tidak ditampilkan.
- Slot rumus, model makna dan transformasi verba tidak perlu dipotong atau dihapus demi batas kolom. Pada Makna/Pola semua strand kecuali Time & counters, UI mempertahankan satu baris dengan merapatkan jarak, padding dan font sesuai lebar area; jika ukuran minimum yang masih terbaca tidak muat, area model dapat digeser mendatar dengan keyboard. Contoh kerja tetap melekat pada slot yang sesuai. Jangan memecah ulang konten yang benar hanya untuk mengejar tiga/lima kotak.
- Lebar setiap kotak mengikuti panjang bentuk, label dan contoh pasangannya. Bentuk pendek mendapat kotak lebih sempit; kalimat panjang mendapat ruang lebih besar. Konten tetap ditulis secara utuh, tanpa menambahkan spasi manual atau memendekkan kalimat demi menyamakan lebar kotak.
- Semua teks bersarang pada payload panel harus berisi teks yang sah dan memenuhi aturan anotasi jika mengandung kanji.

Gunakan materi aktif yang relevan sebagai referensi struktur: G007, G033, G040, G103, atau G115. Sesuaikan isi dengan tujuan materi baru.

## 11. Kualitas materi dan review

Selain lolos validator, konten harus memenuhi ketentuan editorial berikut:

- Kosakata dan grammar sesuai tujuan materi serta prasyaratnya.
- Rujukan ke ID yang dipelajari kemudian hanya berupa rujukan singkat; jangan mengajarkan atau menguji materi lanjutan tersebut.
- Bedakan kesalahan tata bahasa dari bentuk yang valid tetapi kurang sesuai konteks.
- Hindari klaim mutlak yang tidak benar, perbandingan buatan, dan feedback generik.
- Tulis penjelasan akhir secara spesifik; jangan menghasilkan prosa akhir dengan loop atau template generik.
- Reviewer independen harus membaca materi gabungan secara lengkap, termasuk field warisan dan seluruh feedback pilihan jawaban.
- Jangan mengubah catatan persetujuan atau hash untuk membuat sumber terlihat telah disetujui tanpa review yang sebenarnya.

## 12. Validasi dan membuka preview

Jalankan dari direktori utama proyek:

```powershell
npm run learn:preview
```

Perintah ini memvalidasi materi aktif dan menulis data preview ke `.obo-preview/learn/n5.json`. Jika validasi gagal, perbaiki error pada sumber; validator dapat berhenti pada kesalahan pertama sehingga kesalahan lain baru terlihat pada percobaan berikutnya.

Untuk membuka UI dengan konten terbaru, tutup aplikasi lokal lalu jalankan:

```powershell
npm start
```

`npm start` dan `npm run dev` membangun ulang preview sebelum membuka aplikasi. Menyimpan file saja tidak memperbarui materi yang sudah dimuat oleh proses aplikasi.

Jika kode aplikasi juga berubah dan perlu dibangun ulang:

```powershell
npm run build:local
npm start
```

Perbedaan perintah:

| Perintah | Fungsi |
| --- | --- |
| `npm run learn:preview` | Memvalidasi dan membuat data preview lokal dari materi aktif. |
| `npm start` / `npm run dev` | Menyiapkan preview terbaru dan membuka aplikasi lokal. |
| `npm run build:local` | Membangun kode aplikasi dengan preview lokal. |
| `npm run learn:check` | Memeriksa sumber dasar; bukan pengganti validasi overlay v2 melalui preview. |
| `npm run build` | Membangun aplikasi dengan konten dasar yang disetujui. |
| `npm run learn:publish:grammar` | Menerbitkan overlay v2 ke resource setelah review independen cocok dengan sumber dan dependensinya. |

Installer lama membaca resource terpasangnya dan tidak membaca file authoring proyek. Preview lokal tidak menimpa `resources/learn/n5.json` dan tidak memberikan persetujuan editorial.

## Referensi

- [Aturan khusus strand Adjectives](adjectives-content-rules.md)
- [Kontrak authoring Grammar v2](superpowers/specs/2026-11-14-grammar-v2-authoring-contract.md)
- [Cangkang dan panel Grammar](grammar-shells.md)
- [Alur konten Learn](learn-content.md)
- [Manifest materi aktif](../content/learn/grammar-v2/index.mjs)
- [Composer Grammar v2](../scripts/grammar-v2.mjs)
- [Validator Grammar v2](../scripts/grammar-v2-validate.mjs)
- [Validator konten dasar dan kompilasi](../scripts/learn-content.mjs)
