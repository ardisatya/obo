# Adjectives G040 — tutor seimbang

Tujuh mockup PNG untuk G040, **Mendeskripsikan dengan kata sifat い**, dibuat memakai built-in ImageGen. Gaya Airy Focus mengikuti paket particles terbaru: toolbar mengambang, navigasi tujuh bagian, font UI/Jepang yang konsisten, kutipan sky, catatan mint, dan tombol charcoal.

Materi berfokus pada predikat positif nonlampau kata sifat い + です, sesuai [sumber G040](../../../../content/learn/grammar-v2/G040.mjs). Catatan きれい membantu mengenali kelompok kata; makna 高い dijelaskan melalui konteks harga/tinggi. Negatif dan lampau tetap dibahas terpisah.

1. [Makna](01-makna-g040.png): situasi buku perpustakaan, contoh deskripsi sopan, tiga unsur kalimat, dan alasan mempertahankan い. [Prompt](01-makna-g040.prompt.md).
2. [Pola](02-pola-g040.png): rumus dan contoh tiga unsur, empat kata sifat, tanya–jawab, serta catatan な/ます. [Prompt](02-pola-g040.prompt.md).
3. [Contoh](03-contoh-g040.png): kalimat tentang buku, dialog harga jam, dan bacaan rumah/jendela/kamar, masing-masing dengan catatan tutor. [Prompt](03-contoh-g040.prompt.md).
4. [Penggunaan](04-penggunaan-g040.png): empat keputusan dan dua makna 高い dalam konteks. [Prompt](04-penggunaan-g040.prompt.md).
5. [Perbandingan](05-perbandingan-g040.png): sopan vs akrab yang sama-sama gramatikal, dua perbaikan bentuk, dan batas kelompok きれい. [Prompt](05-perbandingan-g040.prompt.md).
6. [Latihan](06-latihan-g040.png): soal pertama G040 tentang harga tas, empat pilihan netral, tanpa pembahasan sebelum menjawab. Soal berikutnya nonaktif. [Prompt](06-latihan-g040.prompt.md).
7. [Ringkasan](07-ringkasan-g040.png): tiga pengingat, contoh buku, tugas dua deskripsi rumah/jendela, bantuan kosakata, textarea kosong, dan pemeriksaan mandiri. Selesai nonaktif pada keadaan belum selesai. [Prompt](07-ringkasan-g040.prompt.md).

Referensi gaya: [Makna particles](../particles/01-makna-g033.png), [Pola particles](../particles/02-pola-g033.png), dan halaman particles terkait yang dicatat dalam setiap prompt. Seluruh prompt awal dan penyempurnaan disimpan persis. Berkas asli hasil generasi tetap dipertahankan di direktori generated_images; PNG pilihan disalin ke folder ini dengan pemeriksaan SHA256.

Pemeriksaan visual mencakup judul/ID G040, bagian aktif, teks Jepang/Indonesia, isi footer, pilihan latihan netral, serta penulisan mandiri tanpa jawaban contoh. Judul header Makna diperbaiki setelah pemeriksaan. Pada implementasi, baris rumus dan contoh Pola harus memakai satu grid dengan batas kolom yang identik.

Ketujuh halaman sudah diterapkan pada pratinjau lokal G040 melalui `meaningPage.layout: 'adjectives'` dan `adjectivePages`. Buka ulang dengan `npm start`, lalu Learn → Grammar → G040. Soal, Kana, draf menulis selama materi terbuka dan penyelesaian mengikuti keadaan pengguna sebenarnya. Lihat [rencana implementasi dan verifikasi](../../../superpowers/plans/2026-11-16-adjectives-balanced-tutor.md).

PNG merupakan artefak desain. Angka/bagian aktif pada gambar menggambarkan keadaan contoh, bukan progres pengguna sebenarnya atau persetujuan publikasi konten.
