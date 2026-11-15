# Cangkang Grammar

Lingkup yang diminta pada 2026-11-15 adalah cangkang yang dapat dipakai ulang untuk tiap tipe grammar. Enam materi percontohan cukup untuk menunjukkan semuanya; penulisan ulang seluruh132 materi tidak termasuk pekerjaan ini.

| Kelompok grammar | Percontohan | Model konsep | Kegunaan cangkang |
|---|---|---|---|
| Demonstratives | G007 | `position` | Membandingkan posisi/acuan pembicara dan lawan bicara. |
| Particles | G033 | `focus` | Menyorot peran informasi atau unsur yang menjadi fokus. |
| Adjectives | G040 | `anatomy` | Memisahkan unsur sifat dan penutupnya. |
| Verb forms / syntax | G103 | `formation` | Tiga unsur pembentukan; tabel grup kata kerja serta variasi bentuk. |
| Sentence patterns | G115 | `frame` | Tiga slot perbandingan A, Bより dan sifat, dengan pasangan tanya/jawab. |
| Time & counters | G018 | `timeline` | Memperlihatkan urutan atau batas waktu. |

Kelompok kurikulum dan jenis model bukan hubungan wajib. Materi berikutnya memilih `visual.kind` dari konsep yang hendak dijelaskan; satu kelompok dapat memakai beberapa model. Model dasar memakai `src/GrammarConcept.tsx`, data `GrammarVisual` pada `src/learn-shared.ts`, dan gaya `src/grammar-revamp.css`. Varian referensi eksplisit di bawah menyesuaikan komposisi tiap tipe dan memakai kembali panel bersama. Tidak ada enam salinan halaman yang harus dipelihara terpisah.

## Tujuh bagian yang dapat diisi

| Bagian | Isi cangkang |
|---|---|
| Makna | Judul, pengantar dan model konsep; varian Demonstratives, Particles, Verb Forms dan Sentence Patterns mengikuti mockup masing-masing. |
| Pola | Formula, langkah pembentukan, tabel awal/hasil/catatan. |
| Contoh | Kalimat, percakapan, bacaan singkat; masing-masing konteks, terjemahan dan catatan. |
| Penggunaan | Pengantar, langkah memilih bentuk, situasi batas, pilihan dan alasan, nuansa. |
| Perbandingan | Dua bentuk yang dibandingkan melalui aspek; koreksi bentuk/konteks tetap terpisah. |
| Latihan | Empat soal tersimpan: konteks, nuansa, koreksi, penerapan; feedback sesuai jawaban yang tersimpan. |
| Ringkasan | Tiga poin, contoh pengingat, unsur produksi, tulisan mandiri, rubrik evaluasi, progres sebenarnya. |

Kontrak data lengkap ada di [grammar-v2-authoring-contract](superpowers/specs/2026-11-14-grammar-v2-authoring-contract.md). Gunakan enam berkas percontohan di `content/learn/grammar-v2/` sebagai contoh pengisian. `index.mjs` menentukan materi aktif secara eksplisit; berkas draft lainnya tidak otomatis dimuat. Isi placeholder tidak dipublikasikan. Anotasi `漢字[かな]` tetap diperlukan untuk Kanji/Kana; semua font dan materi tersedia offline.

Koreksi Makna G007 memakai `meaningPage: {layout:'demonstratives', example:{ja,translation}}`. Judul, pengantar dan tiga kartu berasal dari `heading`, `definition` dan `visual`; contoh Makna berdiri sendiri agar penyesuaian copy mockup tidak mengubah halaman Contoh atau soal. Tanpa `meaningPage`, renderer mempertahankan komposisi materi tersebut. Tujuan belajar, Situasinya, Apa maksud ucapan ini dan Fungsi tidak ditampilkan dalam Makna Demonstratives.

Enam bagian berikutnya memakai payload opsional `demonstrativePages`: `formation`, `examples`, `usage`, `comparison`, `practice`, dan `summary`. G007 mengisinya dengan struktur/teks mockup: tabel pemakaian, tiga situasi dengan dialog dua gelembung, tiga langkah, tabel pembanding dan tiga koreksi, pengantar latihan, serta tiga poin ringkasan dan prompt jam tangan. Komponen ada di `src/DemonstrativePanels.tsx`. Ringkasan mempertahankan tulisan mandiri dan menghilangkan tombol contoh jawaban sesuai konfirmasi pengguna. Selesai hanya aktif untuk progres selesai yang sebenarnya dan kembali ke unit tanpa menandai belajar. Materi tanpa payload ini tetap memakai cangkang semula.

Particles G033 memakai `meaningPage.layout: 'particles'` dengan dua contoh kontekstual dan catatan, serta payload `particlePages`. Makna dan Penggunaan mempunyai komponen khusus di `src/ParticlePanels.tsx`; lima bagian lain memakai kembali panel referensi bersama. Pola dapat memberi `formation.explanation` sebelum catatan kuning; Penggunaan memuat empat langkah, dua kasus batas dan catatan penutup. Judul/teks sementara mengikuti mockup `particles-strand`. Mode Kana, latihan mandiri, empat soal tersimpan dan Selesai tetap memakai perilaku aplikasi yang sebenarnya.

Verb Forms G103 memakai `meaningPage.layout: 'verb-forms'` dengan tiga bagian `parts` (form/label/note opsional), caption dan contoh terpisah; payload `verbPages` mengisi enam bagian berikutnya. `src/VerbPanels.tsx` menyusun model masu stem + たい + です dan dua tabel Pola: `groups` untuk grup/kata kerja/stem/hasil, `variants` untuk negatif/lampau/objek. Bagian lain memakai panel referensi bersama: tiga situasi, empat langkah dengan kasus orang ketiga, perbandingan ～たい/～ほしい dengan penjelasan, latihan sebenarnya dan ringkasan/tulisan mandiri. Struktur dan teks sementara mengikuti ketujuh mockup `verb-forms-strand`; tombol contoh jawaban tetap dihapus.

Navigasi bagian, tombol kembali/lanjut, mode Kana, fokus keyboard, layout kompak serta tema terang/gelap berasal dari renderer bersama `src/LearnLesson.tsx`. Membaca bagian atau menulis evaluasi mandiri tidak menyelesaikan materi. Percobaan lama tetap memakai snapshot dan jumlah soal aslinya; materi lama tanpa payload v2 tetap memakai cangkang sebelumnya.

Sentence Patterns G115 memakai `meaningPage.layout: 'sentence-patterns'` dengan visual `frame` tiga slot dan contoh tersendiri, serta `sentencePages` bertipe `DemonstrativePages`. Ketujuh bagian mengikuti teks dan struktur mockup `sentence-patterns-strand/` (Ringkasan bernama `sifat.png`). Panel bersama menyediakan tabel pola dan variasi tanya, tiga situasi dan dialog どちら/のほうが, empat keputusan, perbandingan より/ほうが, latihan sebenarnya dan ringkasan/tulisan mandiri. Gaya khusus Makna berada di `src/sentence-pages.css`; mode Kana dan perilaku belajar tetap memakai renderer bersama. Tombol contoh jawaban tetap dihapus.

## Membuka dan membangun

- `npm start` atau `npm run dev`: menyiapkan preview lokal, termasuk enam cangkang percontohan.
- `npm run build:local`: membangun kode aplikasi beserta preview draft lokal.
- `npm run build`: membangun aplikasi dengan sumber materi dasar yang sudah disetujui; persetujuan editorial sumber dasar tetap diperiksa.
- `npm run learn:publish:grammar`: penerbitan v2 secara eksplisit, hanya setelah laporan independen cocok dengan sumber, dependensi, workbook dan pipeline. Cangkang selesai tidak berarti draft bahasanya telah disetujui untuk rilis.

Preview ditulis ke `.obo-preview/learn/n5.json`, terpisah dari `resources/learn/n5.json`. Tidak ada installer baru dalam lingkup ini. Pemeriksaan dan hasil akhir dicatat pada [rencana pekerjaan](superpowers/plans/2026-11-14-grammar-revamp.md).
