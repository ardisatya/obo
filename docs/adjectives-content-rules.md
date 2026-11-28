# Aturan Konten Strand Adjectives

Panduan ini menjelaskan pengisian materi Grammar v2 untuk strand **Adjectives** sesuai kontrak dan implementasi proyek saat ini. Gunakan bersama [aturan umum konten Grammar v2](grammar-content-rules.md).

Referensi implementasi strand ini adalah [G040.mjs](../content/learn/grammar-v2/G040.mjs). Panduan ini tidak mengubah materi, kurikulum, manifest, atau persetujuan editorial.

## 1. Daftar materi dan batas cakupan

Inventaris kurikulum mencatat 12 materi Adjectives berikut. Daftar ini menunjukkan tujuan materi; tidak berarti seluruh overlay v2 sudah dibuat, aktif, atau disetujui untuk rilis.

| ID | Unit | Pola kanonis | Cakupan materi |
| --- | --- | --- | --- |
| G040 | U07 | `い形容詞＋です` | Predikat positif sopan kata sifat い. |
| G041 | U07 | `い形容詞くないです` | Bentuk negatif kata sifat い. |
| G042 | U07 | `な形容詞＋です` | Predikat positif sopan kata sifat な. |
| G043 | U07 | `な形容詞じゃありません` | Bentuk negatif kata sifat な. |
| G065 | U10 | `い形容詞かったです` | Bentuk lampau kata sifat い. |
| G066 | U10 | `い形容詞くなかったです` | Bentuk negatif lampau kata sifat い. |
| G067 | U10 | `な形容詞でした` | Bentuk lampau kata sifat な. |
| G111 | U17 | `い形容詞＋N` | Kata sifat い yang menerangkan nomina. |
| G112 | U17 | `な形容詞な＋N` | Kata sifat な yang menerangkan nomina. |
| G118 | U18 | `い形容詞くなる` | Perubahan keadaan dengan kata sifat い. |
| G119 | U18 | `な形容詞になる` | Perubahan keadaan dengan kata sifat な. |
| G121 | U19 | `い形容詞くて・な形容詞で` | Menghubungkan deskripsi sifat. |

Pola dalam tabel disalin sebagai metadata kurikulum. Untuk kalimat dan kutipan Jepang yang ditulis di konten, tetap gunakan anotasi bacaan kanji.

- Pertahankan `id`, unit, pola, strand, track, dan prasyarat dari sumber dasar.
- Satu file membahas tujuan ID tersebut. Jangan menggabungkan seluruh perubahan kata sifat ke semua materi.
- Gunakan kosakata dan grammar yang sesuai tujuan serta prasyarat materi.
- Rujukan ke materi berikutnya boleh singkat, tetapi jangan mengajarkan atau menguji isinya sebelum waktunya.

## 2. Struktur file yang didukung

Simpan overlay sebagai `content/learn/grammar-v2/Gxxx.mjs` dan ekspor satu objek dengan `export default`. Tulis field berikut pada tingkat utama objek, bukan di dalam `teaching`.

| Field wajib | Aturan |
| --- | --- |
| `id` | Cocok dengan nama file dan ID dasar, misalnya `G040`. |
| `heading` | Judul konsep yang spesifik. |
| `definition` | Fungsi bentuk sifat dalam tujuan materi tersebut. |
| `indonesianContrast` | Penjelasan sumber kebingungan bagi penutur Indonesia. |
| `meaning` | Penjelasan Indonesia minimal 150 karakter; pisahkan paragraf dengan `\n\n`. |
| `visual` | `kind`, `caption`, dan minimal satu `items`, tanpa kuota maksimum. |
| `decisions` | Minimal satu `steps`; satu `borderline` dengan `situation`, `choice`, `reason`. |
| `comparison` | `title`, `leftLabel`, `rightLabel`; minimal satu `rows` berisi `aspect`, `left`, `right`. |
| `examples` | Tepat tiga contoh: `sentence`, `dialogue`, `reading`. |
| `production` | `prompt`, `given`, `rubric`, `sample`, `translation`, `note`. |
| `questions` | Tepat empat soal: konteks, nuansa, koreksi, penerapan. |

Semua teks wajib harus berupa string yang berisi teks. Hindari string kosong, spasi saja, HTML, romaji, placeholder, dan karakter rusak. `title` opsional, tetapi tidak boleh kosong jika disertakan.

### Bold pada penjelasan

Field penjelasan yang dirender melalui `LessonText` mendukung `**...**`, termasuk `definition`, `meaning`, catatan, keputusan, perbandingan, dan rubrik. Contoh:

```js
definition: 'Kata sifat い **tetap lengkap** sebelum です.'
```

Untuk kutipan Jepang, sertakan seluruh anotasi dalam pasangan bold, misalnya `**面白[おもしろ]い**`. Tutup pasangan sebelum pergantian baris. Bentuk Jepang, pola, stem, dan pilihan jawaban yang dirender oleh `Japanese` tetap berupa teks biasa. Detail batas sintaks ada pada [aturan umum](grammar-content-rules.md).

Jika kutipan Jepang berlanjut langsung ke akhiran, sebaiknya bold seluruh frasa seperti `**面白[おもしろ]いです**` agar pemisahan kata Kana tetap diproses sebagai satu rangkaian.

### Status layout Adjectives

G040 kini mengikuti tujuh halaman tutor seimbang dengan `meaningPage: {layout:'adjectives',example:{ja,translation}}`, `visual.kind: 'anatomy'`, dan `adjectivePages` yang memiliki `tutor` lengkap. Nama field yang benar adalah `adjectivePages`, bukan `adjectivesPages`. Materi tanpa payload tambahan mempertahankan renderer sebelumnya.

Payload ini tidak menggantikan field umum. Keenam bagian `adjectivePages` adalah `formation`, `examples`, `usage`, `comparison`, `practice`, dan `summary`, ditambah `tutor` lengkap untuk tujuh halaman. `tutor.meaning` memakai model frame dengan contoh, penjelasan, kesimpulan, catatan dan pembanding. `tutor.formation.parts` serta `worked.parts` harus sama banyak dan berurutan; jumlahnya fleksibel. Tabel contoh mengambil `adjectivePages.formation.rows`, dengan header opsional `{type,example,translation}`. Judul langkah tutor harus sama banyak dengan `usage.steps`, dan judul soal harus menunjuk ID aktif yang unik. Contoh pengingat Ringkasan berasal dari `meaningPage.example`.

Daftar penjelasan wajib minimal satu item tanpa maksimum; contoh tambahan penggunaan, koreksi, unsur bantuan dan judul soal boleh kosong. Penutup perbandingan opsional; `closingHeading` membutuhkan `closing` yang berisi teks dan menampilkannya sebagai catatan sand. `closingExamples` opsional berisi pasangan `{ja,translation}`. Semua teks bersarang yang mengandung kanji diperiksa anotasinya. Struktur lengkap tersedia pada [aturan umum](grammar-content-rules.md) dan [prompt authoring Adjectives](adjectives-content-prompt.md).

Strand Adjectives tidak mewajibkan semua materi memakai `anatomy`. Validator menerima `position`, `focus`, `anatomy`, `formation`, `frame`, dan `timeline`. Pilih berdasarkan konsep; gunakan `anatomy` saat perlu memisahkan unsur sifat dan penutupnya seperti G040.

## 3. Visual anatomy

Setiap item memiliki `label`, `form`, dan `description`. `caption` menjelaskan makna keseluruhan visual, bukan sekadar mengulang nama model.

Contoh visual dari pola G040:

```js
visual: {
  kind: 'anatomy',
  caption: 'Kata sifat tetap lengkap; です menambahkan kesopanan.',
  items: [
    {
      label: 'Yang dibicarakan',
      form: 'この本[ほん]は',
      description: 'Buku ini menjadi topik deskripsi.',
    },
    {
      label: 'Sifat lengkap',
      form: '面白[おもしろ]い',
      description: 'Makna menarik, termasuk い terakhir.',
    },
    {
      label: 'Penutup sopan',
      form: 'です。',
      description: 'Mengakhiri pernyataan dengan sopan.',
    },
  ],
},
```

Validator menerima minimal satu item tanpa batas maksimum. Tiga item pada contoh merupakan pilihan penyajian G040, bukan kuota seluruh strand. Pada model rumus berurutan, unsur harus membentuk satu contoh yang konsisten.

## 4. Makna, keputusan, dan perbandingan

Pisahkan aturan teknis yang diperiksa validator dari kebenaran bahasa yang diperiksa reviewer. Validator memeriksa keberadaan field, jumlah item, dan anotasi; reviewer tetap harus memastikan isi penjelasan benar.

Untuk materi seperti G040:

- Jelaskan bahwa kata sifat い tetap lengkap sebelum `です` dalam predikat positif nonlampau yang sedang dipelajari.
- Bedakan fungsi sifat dari penanda kesopanan. Jangan memperlakukan `ます` sebagai akhiran umum untuk semua jenis predikat.
- Jangan mengklasifikasikan semua kata berakhiran bunyi い sebagai kata sifat い; G040 memberi rujukan singkat pada `きれい` sebagai kata sifat な.
- Batasi pembahasan negatif, lampau, dan atributif sesuai ID-nya. Catatan batas cakupan tidak perlu menjadi pelajaran tambahan.
- Berikan konteks ketika arti kata bergantung pada situasi. G040 membedakan makna mahal atau tinggi pada `高[たか]い`.
- Akui bentuk valid yang berbeda ragam. Misalnya, perbandingan G040 menjelaskan bentuk sopan dan bentuk biasa, tanpa menyatakan bentuk biasa selalu salah.

Untuk ID lain, sesuaikan keputusan dan perbandingan dengan tujuan dalam inventaris. Jangan menyalin kesimpulan G040 ke materi yang membahas bentuk berbeda.

## 5. Contoh dan anotasi

`examples` utama wajib berisi tepat tiga contoh berbeda dalam urutan berikut:

| Urutan | `kind` | Ketentuan |
| --- | --- | --- |
| 1 | `sentence` | Satu kalimat dengan konteks jelas. |
| 2 | `dialogue` | Minimal dua giliran, penanda pembicara di awal baris, termasuk `A:` dan `B:`. |
| 3 | `reading` | Minimal dua kalimat koheren; gunakan pemisah akhir kalimat `。`, `！`, atau `？`. |

Masing-masing wajib memiliki `kind`, `context`, `ja`, `translation`, dan `note`. Ketiga teks `ja` harus berbeda. Terjemahan tidak menggantikan kewajiban catatan.

Contoh satu objek lengkap:

```js
{
  kind: 'sentence',
  context: 'Kamu memberi kesan tentang buku kepada petugas perpustakaan.',
  ja: 'この本[ほん]は面白[おもしろ]いです。',
  translation: 'Buku ini menarik.',
  note: '面白[おもしろ]い tetap lengkap sebelum です.',
}
```

Gunakan `\n` untuk memisahkan giliran dialog. Setiap rangkaian kanji pada konten Jepang harus memiliki `[bacaan kana]`, termasuk bentuk visual, stem, pilihan jawaban, contoh produksi, dan kutipan dalam penjelasan.

Kurung siku dalam data dicadangkan untuk furigana yang melekat pada kanji. Label rumus seperti kata sifat atau nomina memakai kurung biasa, misalnya `(kata sifat)` dan `(nomina)`, atau simbol yang dijelaskan. `[kata sifat]` dapat memicu error furigana saat teks diperiksa. Anotasi yang benar seperti `面白[おもしろ]い` tetap memakai kurung siku.

Jangan menyertakan `TODO`, `PLACEHOLDER`, `lorem ipsum`, karakter rusak `�`, atau dua tanda tanya berurutan (`??`).

## 6. Empat soal dan feedback

Urutan soal ditentukan oleh composer:

1. Konteks (`context`, `Gxxx-Q4`).
2. Makna atau nuansa (`nuance`, `Gxxx-Q5`).
3. Koreksi (`correction`, `Gxxx-Q6`).
4. Penerapan bergaya JLPT (`exam`, `Gxxx-Q7`).

Setiap objek soal wajib memiliki `prompt`, `stem`, `options`, `answer`, dan `feedback`.

- `prompt` berisi instruksi; jangan membocorkan jawaban melalui nama pola yang harus dipilih.
- `stem` berupa string; boleh `''` jika tidak diperlukan.
- `options` berisi tepat empat teks berbeda yang tidak kosong.
- `answer` berupa bilangan bulat 0–3, sesuai indeks jawaban benar.
- `feedback` berisi tepat empat teks berbeda yang tidak kosong, sesuai urutan pilihan.
- Jangan menyebut huruf pilihan dalam feedback karena pilihan dapat diacak.
- Jangan memuji jawaban salah dengan awalan `Tepat.` atau `Benar.`.
- Jangan menulis metadata penilaian seperti `correctOptionId`, `optionFeedback`, atau `questionFeedback` di dalam konten pengajaran.

Review soal Adjectives harus membedakan kesalahan bentuk, ketidaksesuaian makna, dan perbedaan ragam. Contohnya, jika konteks meminta deskripsi harga murah, bentuk yang menyatakan mahal bisa gramatikal tetapi tidak sesuai informasi soal.

Pastikan hanya ada satu jawaban yang jelas berdasarkan konteks. Jika menggunakan bentuk salah sebagai pengecoh, feedback harus menerangkan kesalahannya secara spesifik dan sesuai cakupan materi.

## 7. Produksi dan field warisan

`production` wajib memiliki:

- `prompt`: tugas menulis dengan konteks jelas.
- `given`: nol atau lebih unsur bantuan; setiap item yang disertakan harus berisi teks.
- `rubric`: minimal satu poin evaluasi yang tidak kosong, tanpa maksimum.
- `sample`: contoh jawaban Jepang dengan anotasi lengkap.
- `translation`: terjemahan contoh jawaban.
- `note`: catatan yang tidak kosong.

Untuk G040, rubrik memeriksa kecocokan sifat dengan benda, keutuhan い, dan penggunaan `です`. Untuk ID lain, tulis rubrik berdasarkan bentuk yang benar-benar dipelajari.

Contoh jawaban menjadi bukti editorial. Tulisan mandiri tetap tidak dinilai otomatis dan UI tidak menyediakan tombol contoh jawaban.

G040 mewarisi field dasar seperti tujuan, situasi, pola pembentukan, kesalahan umum, dan ringkasan. Composer mendukung penggantian `goal`, `situation`, `formation`, `mistakes`, dan `summary` jika diperlukan:

- `goal` dan `situation` tidak boleh kosong.
- `formation` memiliki `note`, minimal satu `steps` dengan `from`, `to`, `note`, dan minimal satu `rows` dengan `base`, `formed`, `note`.
- `mistakes` boleh kosong; jika disertakan, setiap item memiliki `wrong`, `right`, `reason` dan kedua bentuk tidak identik. Alternatif gramatikal pada panel perbandingan memakai `kind:'alternative'` agar tampil netral tanpa coretan.
- `summary` minimal satu poin berbeda yang tidak kosong, tanpa maksimum.
- `formationPattern` dapat mengganti string pola pembentukan tingkat materi; field ini berbeda dari objek `formation`.

Periksa hasil gabungan overlay dan field warisan agar seluruh tujuh bagian tetap konsisten dengan tujuan materi. Jangan menganggap penggantian teks Makna otomatis memperbarui bagian lain.

## 8. Aktivasi, validasi, dan preview

1. Buat atau perbarui file untuk ID Adjectives yang dituju.
2. Cocokkan nama file dengan `id`.
3. Tambahkan nama file ke `lessonFiles` di [index.mjs](../content/learn/grammar-v2/index.mjs), tanpa menghapus file aktif lainnya atau membuat duplikasi.
4. Jalankan validasi preview dari direktori utama proyek:

   ```powershell
   npm run learn:preview
   ```

5. Jika berhasil, tutup aplikasi lokal lalu buka kembali:

   ```powershell
   npm start
   ```

Preview memeriksa seluruh materi aktif. Kesalahan pada materi strand lain juga dapat menghentikan proses. Validator dapat berhenti pada kesalahan pertama; perbaiki sumber dan ulangi sampai tidak ada error.

Data preview berada di `.obo-preview/learn/n5.json`. Menyimpan file saja tidak memperbarui materi dalam proses aplikasi yang sedang berjalan. Installer lama tidak membaca sumber authoring proyek.

`npm run build` tetap memakai sumber dasar yang disetujui. Publikasi overlay menggunakan `npm run learn:publish:grammar` dan memerlukan review independen yang sesuai dengan sumber, dependensi, workbook, dan pipeline. Jangan memperbarui catatan persetujuan tanpa review yang sebenarnya.

## 9. Checklist sebelum review

- [ ] ID, nama file, dan tujuan materi sesuai inventaris.
- [ ] File terdaftar satu kali dalam manifest jika akan diaktifkan.
- [ ] Semua field utama lengkap dan tidak kosong.
- [ ] Visual dipilih berdasarkan konsep dan memiliki minimal satu item tanpa pengisi untuk mengejar kuota.
- [ ] Jika memakai tutor Adjectives, layout `adjectives`, visual `anatomy`, `adjectivePages` dan `tutor` lengkap saling cocok; slot contoh/judul langkah/ID soal konsisten.
- [ ] Contoh berurutan sentence/dialogue/reading, semuanya memiliki `note`.
- [ ] Anotasi kanji lengkap dan jumlah giliran/kalimat sesuai.
- [ ] Empat soal mempunyai empat pilihan dan empat feedback yang berbeda.
- [ ] Kunci jawaban sesuai konteks, dengan alasan untuk semua pilihan.
- [ ] Produksi, rubrik, dan field warisan konsisten dengan cakupan ID.
- [ ] Bentuk yang valid tidak ditandai salah hanya karena berbeda ragam atau konteks.
- [ ] Preview berhasil dan materi diperiksa di UI lokal.
- [ ] Review editorial dilakukan terhadap materi gabungan dan semua feedback sebelum publikasi.

## Referensi

- [Aturan umum Grammar v2](grammar-content-rules.md)
- [Inventaris kurikulum](../content/learn/n5/inventory.json)
- [Materi percontohan G040](../content/learn/grammar-v2/G040.mjs)
- [Cangkang Grammar](grammar-shells.md)
- [Kontrak authoring Grammar v2](superpowers/specs/2026-11-14-grammar-v2-authoring-contract.md)
- [Composer Grammar v2](../scripts/grammar-v2.mjs)
- [Validator Grammar v2](../scripts/grammar-v2-validate.mjs)
- [Validator konten dasar](../scripts/learn-content.mjs)
