# Silabus Kanonik JLPT N3 — Obo (`v1.0` · LOCKED)

> **Status:** `LOCKED` (disetujui pemilik pada `2026-12-03`)  
> **Artefak terkunci:** [JLPT_N3_Canonical_Content_Inventory_v1_0.xlsx](../resources/syllabus/JLPT_N3_Canonical_Content_Inventory_v1_0.xlsx) (`188.907 bytes`)  
> **SHA-256:** `7cc91d5d7c8206fd211a100abfa69a48e6b38840c774f06d7253bf24c855396d`  
> **Aturan kunci:** ID kanonik (`U01–U20`, `G001–G140`, `V0001–V1200`, `K001–K350`, `CR01–CR04`) bersifat tetap untuk seluruh tahap authoring Obo.

Dokumen ini mendefinisikan **Silabus Kanonik JLPT N3** untuk Obo yang selaras 100% dengan arsitektur Obo N5 & N4 (20 unit, sesi 5 item, 4 *cumulative review*, bilingual ID + EN) dan diverifikasi otomatis dengan **0% overlap** terhadap katalog Obo N5 & N4.

## 1. Ringkasan Target & Tangga Kurikulum Obo

| Level Obo | Unit | Grammar | Kosakata (Sesi × 5) | Kanji (Sesi × 5) | Cumulative Review |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **JLPT N5** | 20 | 132 (6–7/unit) | 800 (40/unit · 8×5) | 100 (5/unit · 1×5) | 4 |
| **JLPT N4** | 20 | 140 (6–8/unit) | 700 (35/unit · 7×5) | 200 (8–12/unit · ~2×5) | 4 |
| **JLPT N3 (Baru)** | **20** | **140 (7/unit)** | **1.200 (60/unit · 12×5)** | **350 (15–20/unit · 3–4×5)** | **4** |
| **Kumulatif N5–N3** | **60** | **412** | **2.700 entri unik** | **650 karakter** | **12** |

### Verifikasi QA Otomatis
- **0 duplikat internal** di seluruh 140 Grammar, 350 Kanji (+ 350 contoh kata unik), dan 1.200 Kosakata.
- **0% overlap** dengan Obo N5 (132 G / 800 V / 100 K) dan Obo N4 (140 G / 700 V / 200 K).
- **100% terverifikasi terhadap `resources/jmdict.json`** (1.200/1.200 bacaan & kelas kata kosakata + 350/350 contoh kata kanji).
- **Cakupan Kanji pada Kosakata N3:** 650 kanji kumulatif Obo (N5+N4+N3) mencakup **1609/1942 (82.9%)** kemunculan kanji pada 1.200 kosakata N3.

## 2. Peta 20 Unit (`U01`–`U20`)

| Unit | Jilid | Judul (JA) | Tema (ID) | Grammar | Vocab | Kanji | Fokus Capaian |
| :---: | :---: | :--- | :--- | :---: | :---: | :---: | :--- |
| **U01** | Jilid 1 | 新生活とリズム | Kehidupan Baru & Ritme Harian | 7 | 60 | 15 | Describe recurring habits, time windows, actions left undone, and freshly completed states. |
| **U02** | Jilid 1 | 仕事とルール | Pekerjaan, Aturan & Tanggung Jawab | 7 | 60 | 15 | Follow instructions accurately, express rules and prerequisites, and state viewpoints or trade-offs. |
| **U03** | Jilid 1 | ニュースと情報源 | Berita, Media & Sumber Informasi | 7 | 60 | 15 | Cite formal reports, frame definitions, and draw or qualify logical conclusions. |
| **U04** | Jilid 1 | 健康と体調管理 | Kesehatan, Kebiasaan & Kondisi Tubuh | 7 | 60 | 15 | Express negative tendencies, slight symptoms, uncertain causes, and intense reactions. |
| **U05** | Jilid 1 | 旅行と街歩き | Perjalanan, Wisata & Eksplorasi Budaya | 7 | 60 | 15 | Use N3 compound verbs, express suitability for audiences, and describe cluttered or abundant states. |
| **CR01** | Review | 総合復習 1 | **Cumulative Review 1 (U01–U05)** | +35 kum. | +300 kum. | +75 kum. | Konsolidasi tanpa item baru |
| **U06** | Jilid 1 | 人間関係と気持ち | Relasi Sosial, Sikap & Empati | 7 | 60 | 15 | Express pretense, sharp criticism, determination, emotional urgency, and gut feelings. |
| **U07** | Jilid 1 | 判断と決断 | Pertimbangan, Keyakinan & Keputusan | 7 | 60 | 15 | State obligations, firm convictions, counter-assumptions, and social impossibilities. |
| **U08** | Jilid 1 | 原因と結果・条件 | Sebab-Akibat, Syarat & Risiko | 7 | 60 | 15 | Connect outcomes to facts, set minimal conditions, describe doing without, and flag risks. |
| **U09** | Jilid 1 | 逆接と評価 | Pertentangan, Konsesi & Evaluasi | 7 | 60 | 15 | Express formal and spoken concessions, relative evaluation, and hypothetical acceptance. |
| **U10** | Jilid 1 | 都市と社会 | Kehidupan Urban & Dinamika Masyarakat | 7 | 60 | 15 | Specify time/space spans, channels, foundations, focal points, and representative examples. |
| **CR02** | Review | 総合復習 2 | **Cumulative Review 2 (U01–U10)** | +70 kum. | +600 kum. | +150 kum. | Konsolidasi tanpa item baru |
| **U11** | Jilid 2 | 教育と研究 | Pendidikan, Riset & Penjelasan Akademik | 7 | 60 | 20 | Layer additional facts, broaden scope beyond examples, and introduce illustrative lists. |
| **U12** | Jilid 2 | 経済と消費 | Ekonomi, Tren & Perbandingan | 7 | 60 | 20 | Describe parallel progression, unidirectional trends, and nuanced comparisons or preferences. |
| **U13** | Jilid 2 | 科学とテクノロジー | Sains, Teknologi & Proses Kerja | 7 | 60 | 20 | Express psychological difficulty, lack of means, theoretical possibility, and proportionality. |
| **U14** | Jilid 2 | 自然と環境 | Alam, Iklim & Perubahan Global | 7 | 60 | 20 | Report broad tendencies, contrast two sides, and cite standards or spans of impact. |
| **U15** | Jilid 2 | 芸術と趣味 | Seni, Hiburan, Emosi & Pengalaman | 7 | 60 | 20 | Express extreme degree, lasting cutoff states, emphatic comparisons, and figurative likeness. |
| **CR03** | Review | 総合復習 3 | **Cumulative Review 3 (U01–U15)** | +105 kum. | +900 kum. | +250 kum. | Konsolidasi tanpa item baru |
| **U16** | Jilid 2 | ビジネス敬語と依頼 | Komunikasi Bisnis, Keigo Lanjut & Permintaan | 7 | 60 | 20 | Apply advanced honorific giving/receiving, indirect business requests, and polite refusals. |
| **U17** | Jilid 2 | 意見と議論 | Argumentasi, Opini & Sanggahan | 7 | 60 | 20 | Contrast extremes, frame debate topics, assume premises, and emphasize true reasons. |
| **U18** | Jilid 2 | 時間と展開 | Kronologi, Batas Waktu & Perubahan Seketika | 7 | 60 | 20 | Describe instantaneous sequences, deadlines, durations since a milestone, and hard-won outcomes. |
| **U19** | Jilid 2 | 自然な会話表現 | Percakapan Kasual, Kontraksi & Nuansa Lisan | 7 | 60 | 20 | Understand and use everyday spoken contractions, casual quotation, and wistful regrets. |
| **U20** | Jilid 2 | JLPT N3 総合仕上げ | Sintesis & Strategi JLPT N3 | 7 | 60 | 20 | Express general truths, moral advice, non-necessity, strict limits, and best-choice recommendations. |
| **CR04** | Review | 総合復習 4 | **Cumulative Review 4 (U01–U20)** | +140 kum. | +1200 kum. | +350 kum. | Konsolidasi tanpa item baru |

## 3. Inventori Lengkap 140 Pola Grammar JLPT N3 (`G001`–`G140`)

### U01 · 新生活とリズム — Kehidupan Baru & Ritme Harian

| ID | Pola | Rumus | Arti / Fokus (ID) | Strand | Track |
| :---: | :--- | :--- | :--- | :--- | :---: |
| G001 | `〜たびに` | V-kamus / Nの + たびに | Setiap kali ... (selalu terjadi hal yang sama) | Time, Sequence & Aspect | N3 course core |
| G002 | `〜うちに` | V-kamus・V-ている / いAdj / なAdjな / Nの + うちに | Selagi / mumpung (sebelum kondisi berubah) | Time, Sequence & Aspect | N3 course core |
| G003 | `〜ないうちに` | V-ない + うちに | Sebelum sempat terjadi ... | Time, Sequence & Aspect | N3 course core |
| G004 | `〜最中に` | V-ている / Nの + 最中に（最中だ） | Tepat di tengah-tengah berlangsungnya ... | Time, Sequence & Aspect | N3 course core |
| G005 | `〜っぱなし` | V-ますstem + っぱなし（だ・にする） | Dibiarkan begitu saja tanpa dibereskan | Time, Sequence & Aspect | N3 course core |
| G006 | `〜たて` | V-ますstem + たて（のN・だ） | Baru saja selesai dibuat / masih segar | Time, Sequence & Aspect | N3 course core |
| G007 | `〜かける / 〜かけ` | V-ますstem + かける / V-ますstem + かけ（のN） | Mulai melakukan / baru setengah jalan / hampir ... | Verb Compounds, Voice & Nuance | N3 course core |

### U02 · 仕事とルール — Pekerjaan, Aturan & Tanggung Jawab

| ID | Pola | Rumus | Arti / Fokus (ID) | Strand | Track |
| :---: | :--- | :--- | :--- | :--- | :---: |
| G008 | `〜とおりに / 〜どおりに` | V-kamus・V-た / Nの + とおりに；N + どおりに | Sesuai persis dengan (instruksi / rencana) | Scope, Target & Relations | N3 course core |
| G009 | `〜ことになっている` | V-kamus / V-ない + ことになっている | Sudah menjadi aturan / jadwal tetap yang berlaku | Scope, Target & Relations | N3 course core |
| G010 | `〜ように言う / 〜ように頼む` | V-kamus / V-ない + ように + 言う・頼む・注意する | Berpesan / meminta / mengingatkan agar ... | Discourse, Register & Spoken Style | N3 course core |
| G011 | `〜てからでないと / 〜てからでなければ` | V-て + からでないと（〜ない） | Jika tidak ... dulu, maka tidak bisa ... | Cause, Condition & Contrast | N3 course core |
| G012 | `〜かわりに` | V-biasa / Nの + かわりに | Sebagai gantinya / di sisi lain (imbal balik) | Scope, Target & Relations | N3 course core |
| G013 | `〜にとって` | N + にとって（は・も・の） | Bagi / dilihat dari sudut pandang ... | Scope, Target & Relations | N3 course core |
| G014 | `〜に対して` | N + に対して（は・も・の）；Bentuk Biasa + のに対して | Terhadap (sasaran) / sebaliknya bertolak belakang dengan | Scope, Target & Relations | N3 course core |

### U03 · ニュースと情報源 — Berita, Media & Sumber Informasi

| ID | Pola | Rumus | Arti / Fokus (ID) | Strand | Track |
| :---: | :--- | :--- | :--- | :--- | :---: |
| G015 | `〜に関して` | N + に関して（は・も・の／に関するN） | Berkaitan dengan / mengenai (formal, cakupan luas) | Scope, Target & Relations | N3 course core |
| G016 | `〜によって / 〜によっては` | N + によって（は・も・の／によるN） | Tergantung pada / melalui cara / diakibatkan oleh | Scope, Target & Relations | N3 course core |
| G017 | `〜とのことだ` | Bentuk Biasa + とのことだ | Kabarnya / menurut pesan yang disampaikan (formal) | Discourse, Register & Spoken Style | N3 course core |
| G018 | `〜ということだ` | Bentuk Biasa + ということだ | Artinya adalah / kabarnya begitu | Discourse, Register & Spoken Style | N3 course core |
| G019 | `〜というのは` | Kata・Frasa / Bentuk Biasa + というのは | Yang dimaksud dengan ... adalah ... | Discourse, Register & Spoken Style | N3 course core |
| G020 | `〜わけだ` | Bentuk Biasa (なAdjな / Nの・である) + わけだ | Pantas saja / dengan kata lain berarti ... | Judgment, Inference & Degree | N3 course core |
| G021 | `〜わけではない` | Bentuk Biasa (なAdjな / Nの・である) + わけではない | Bukan berarti ... (penolakan parsial) | Judgment, Inference & Degree | N3 course core |

### U04 · 健康と体調管理 — Kesehatan, Kebiasaan & Kondisi Tubuh

| ID | Pola | Rumus | Arti / Fokus (ID) | Strand | Track |
| :---: | :--- | :--- | :--- | :--- | :---: |
| G022 | `〜がち` | V-ますstem / N + がち（だ・な・に） | Cenderung sering (hal negatif / tidak diinginkan) | Judgment, Inference & Degree | N3 course core |
| G023 | `〜気味（ぎみ）` | V-ますstem / N + 気味（だ・の） | Agak / sedikit mulai terasa (gejala / tren) | Judgment, Inference & Degree | N3 course core |
| G024 | `〜っぽい` | V-ますstem / いAdj-stem / N + っぽい | Terasa seperti / mudah sekali / kekanak-kanakan | Judgment, Inference & Degree | N3 course core |
| G025 | `〜せいか` | Bentuk Biasa (なAdjな / Nの) + せいか | Mungkin gara-gara ... (dugaan sebab tak pasti) | Cause, Condition & Contrast | N3 course core |
| G026 | `〜おかげか` | Bentuk Biasa (なAdjな / Nの) + おかげか | Mungkin berkat ... (dugaan sebab positif) | Cause, Condition & Contrast | N3 course core |
| G027 | `〜あまり` | V-kamus・V-た / なAdjな / Nの + あまり（に） | Karena terlalu berlebihan hingga berakibat ... | Cause, Condition & Contrast | N3 course core |
| G028 | `〜てたまらない` | V-て / いAdjくて / なAdjで + たまらない | Sangat ... sampai tak tertahankan | Judgment, Inference & Degree | N3 course core |

### U05 · 旅行と街歩き — Perjalanan, Wisata & Eksplorasi Budaya

| ID | Pola | Rumus | Arti / Fokus (ID) | Strand | Track |
| :---: | :--- | :--- | :--- | :--- | :---: |
| G029 | `〜きる / 〜きれない` | V-ますstem + きる（きれる・きれない） | Melakukan sampai tuntas / tak sanggup menghabiskan | Verb Compounds, Voice & Nuance | N3 course core |
| G030 | `〜なおす` | V-ますstem + なおす | Mengulangi lagi agar lebih baik / memperbaiki | Verb Compounds, Voice & Nuance | N3 course core |
| G031 | `〜あう` | V-ますstem + あう | Saling melakukan satu sama lain | Verb Compounds, Voice & Nuance | N3 course core |
| G032 | `〜込む（こむ）` | V-ますstem + 込む | Masuk ke dalam / melakukan secara mendalam & mantap | Verb Compounds, Voice & Nuance | N3 course core |
| G033 | `〜向け（むけ）` | N + 向け（だ・の・に） | Dirancang khusus untuk target audiens ... | Scope, Target & Relations | N3 course core |
| G034 | `〜向き（むき）` | N + 向き（だ・の・に） | Cocok / sesuai secara alami untuk ... | Scope, Target & Relations | N3 course core |
| G035 | `〜だらけ` | N + だらけ（だ・の） | Penuh sesak dengan (hal negatif / mengganggu) | Judgment, Inference & Degree | N3 course core |

### U06 · 人間関係と気持ち — Relasi Sosial, Sikap & Empati

| ID | Pola | Rumus | Arti / Fokus (ID) | Strand | Track |
| :---: | :--- | :--- | :--- | :--- | :---: |
| G036 | `〜ふりをする` | V-biasa / いAdj / なAdjな / Nの + ふりをする | Berpura-pura seolah-olah ... | Verb Compounds, Voice & Nuance | N3 course core |
| G037 | `〜くせに` | Bentuk Biasa (なAdjな / Nの) + くせに | Padahal ... (nada menyindir / kesal) | Cause, Condition & Contrast | N3 course core |
| G038 | `〜てみせる` | V-て + みせる | Memperlihatkan / membuktikan dengan tekad kuat | Verb Compounds, Voice & Nuance | N3 course core |
| G039 | `〜てしょうがない / 〜てしかたがない` | V-て / いAdjくて / なAdjで + しょうがない・しかたがない | Sangat terasa ... tiada tara (spontan) | Judgment, Inference & Degree | N3 course core |
| G040 | `〜てはいられない` | V-て + はいられない | Tidak bisa terus berdiam diri / santai lagi | Judgment, Inference & Degree | N3 course core |
| G041 | `〜ことに（は）` | V-た / いAdj / なAdjな + ことに（は） | Yang mengejutkan / menyedihkan / menggembirakan adalah ... | Discourse, Register & Spoken Style | N3 course core |
| G042 | `〜気がする` | Bentuk Biasa (なAdjな / Nの) + 気がする | Merasa sepertinya / punya firasat bahwa ... | Judgment, Inference & Degree | N3 course core |

### U07 · 判断と決断 — Pertimbangan, Keyakinan & Keputusan

| ID | Pola | Rumus | Arti / Fokus (ID) | Strand | Track |
| :---: | :--- | :--- | :--- | :--- | :---: |
| G043 | `〜べきだ / 〜べきではない` | V-kamus (する→すべき・するべき) + べきだ | Sebaiknya / seharusnya secara moral atau akal sehat | Judgment, Inference & Degree | N3 course core |
| G044 | `〜わけがない` | Bentuk Biasa (なAdjな / Nの) + わけがない | Mustahil / sama sekali tidak masuk akal | Judgment, Inference & Degree | N3 course core |
| G045 | `〜にちがいない` | Bentuk Biasa (tanpa だ) + にちがいない | Pasti / tidak salah lagi (keyakinan kuat) | Judgment, Inference & Degree | N3 course core |
| G046 | `〜に決まっている` | Bentuk Biasa (tanpa だ) + に決まっている | Sudah pasti begitu (keyakinan tegas / percakapan) | Judgment, Inference & Degree | N3 course core |
| G047 | `〜とは限らない` | Bentuk Biasa (なAdj/N ± だ) + とは限らない | Belum tentu selalu begitu | Judgment, Inference & Degree | N3 course core |
| G048 | `〜わけにはいかない` | V-kamus + わけにはいかない | Tidak bisa melakukan (karena kendala moral / sosial) | Judgment, Inference & Degree | N3 course core |
| G049 | `〜ないわけにはいかない` | V-ない + わけにはいかない | Mau tidak mau harus dilakukan | Judgment, Inference & Degree | N3 course core |

### U08 · 原因と結果・条件 — Sebab-Akibat, Syarat & Risiko

| ID | Pola | Rumus | Arti / Fokus (ID) | Strand | Track |
| :---: | :--- | :--- | :--- | :--- | :---: |
| G050 | `〜結果` | V-た / Nの + 結果（として） | Sebagai hasil akhir dari proses ... | Cause, Condition & Contrast | N3 course core |
| G051 | `〜ことから` | Bentuk Biasa (なAdjな / Nである) + ことから | Dari fakta bahwa ... (dasar penamaan / kesimpulan) | Cause, Condition & Contrast | N3 course core |
| G052 | `〜さえ` | N(+partikel) / V-ますstem + さえ（も） | Bahkan ... pun (contoh ekstrem) | Judgment, Inference & Degree | N3 course core |
| G053 | `〜さえ〜ば` | N + さえ + V-ば；V-ますstem + さえすれば | Asalkan ... saja, maka sudah cukup | Cause, Condition & Contrast | N3 course core |
| G054 | `〜ずに` | V-ないstem + ずに（する→せずに） | Tanpa melakukan ... (lebih formal dari 〜ないで) | Cause, Condition & Contrast | N3 course core |
| G055 | `〜ないで済む / 〜ずに済む` | V-ないで / V-ずに + 済む | Terhindar dari / beres tanpa perlu sampai ... | Cause, Condition & Contrast | N3 course core |
| G056 | `〜恐れがある` | V-kamus / Nの + 恐れがある | Dikhawatirkan akan / berisiko terjadi ... | Judgment, Inference & Degree | N3 course core |

### U09 · 逆接と評価 — Pertentangan, Konsesi & Evaluasi

| ID | Pola | Rumus | Arti / Fokus (ID) | Strand | Track |
| :---: | :--- | :--- | :--- | :--- | :---: |
| G057 | `〜ものの` | Bentuk Biasa (なAdjな / Nである) + ものの | Meskipun memang ... (tapi kenyataannya tidak sesuai) | Cause, Condition & Contrast | N3 course core |
| G058 | `〜にもかかわらず` | Bentuk Biasa (tanpa だ) / N(である) + にもかかわらず | Meskipun / terlepas dari kenyataan bahwa ... | Cause, Condition & Contrast | N3 course core |
| G059 | `〜わりには` | Bentuk Biasa (なAdjな / Nの) + わりには | Dibandingkan dengan ukuran / harga / usahanya, ternyata ... | Cause, Condition & Contrast | N3 course core |
| G060 | `〜にしては` | Bentuk Biasa (tanpa だ) / N + にしては | Untuk ukuran seorang / sebuah ..., ternyata ... | Cause, Condition & Contrast | N3 course core |
| G061 | `〜としても` | Bentuk Biasa (なAdj/N + だ・である) + としても | Kalaupun / andaikan benar bahwa ... | Cause, Condition & Contrast | N3 course core |
| G062 | `〜たって` | V-た / いAdjかった / なAdj・Nだった + って | Walaupun / percuma saja ... (percakapan kasual) | Discourse, Register & Spoken Style | N3 course core |
| G063 | `〜といっても` | Bentuk Biasa / N + といっても | Meskipun dibilang begitu, sebenarnya tidak sehebat ... | Cause, Condition & Contrast | N3 course core |

### U10 · 都市と社会 — Kehidupan Urban & Dinamika Masyarakat

| ID | Pola | Rumus | Arti / Fokus (ID) | Strand | Track |
| :---: | :--- | :--- | :--- | :--- | :---: |
| G064 | `〜にかけて` | N1から + N2 + にかけて | Dari ... hingga sekitar ... (rentang waktu / wilayah) | Scope, Target & Relations | N3 course core |
| G065 | `〜を通じて` | N + を通じて（通じたN） | Melalui (perantara alami) / sepanjang (periode) | Scope, Target & Relations | N3 course core |
| G066 | `〜を通して` | N + を通して（通したN） | Melalui pengalaman/perantara langsung / sepanjang | Scope, Target & Relations | N3 course core |
| G067 | `〜をもとに（して）` | N + をもとに（して・にしたN） | Berdasarkan (bahan mentah, kisah, atau ide awal) | Scope, Target & Relations | N3 course core |
| G068 | `〜を中心に（して）` | N + を中心に（して・としたN） | Berpusat pada / dengan fokus utama ... | Scope, Target & Relations | N3 course core |
| G069 | `〜をはじめ（として）` | N + をはじめ（として・とするN） | Dimulai dari ... sebagai contoh utama beserta lainnya | Scope, Target & Relations | N3 course core |
| G070 | `〜において / 〜における` | N + において（は・も）／ N + における + N | Di / pada / dalam bidang ... (formal tertulis) | Scope, Target & Relations | N3 course core |

### U11 · 教育と研究 — Pendidikan, Riset & Penjelasan Akademik

| ID | Pola | Rumus | Arti / Fokus (ID) | Strand | Track |
| :---: | :--- | :--- | :--- | :--- | :---: |
| G071 | `〜だけでなく` | Bentuk Biasa (なAdjな / N) + だけでなく（〜も） | Tidak hanya ... tetapi juga ... | Scope, Target & Relations | N3 course core |
| G072 | `〜ばかりでなく` | Bentuk Biasa (なAdjな / N) + ばかりでなく（〜も） | Bukan sekadar ... melainkan juga ... (lebih formal) | Scope, Target & Relations | N3 course core |
| G073 | `〜ばかりか` | Bentuk Biasa (なAdjな / N) + ばかりか（〜さえ・まで） | Tidak hanya ... bahkan sampai ... | Scope, Target & Relations | N3 course core |
| G074 | `〜はもちろん` | N + はもちろん（〜も） | Tentu saja ... apalagi ... juga | Scope, Target & Relations | N3 course core |
| G075 | `〜に加えて` | N + に加えて | Ditambah lagi dengan ... (akumulasi faktor) | Scope, Target & Relations | N3 course core |
| G076 | `〜といった` | N1（やN2）+ といった + N | Seperti / semacam ... (contoh representatif) | Scope, Target & Relations | N3 course core |
| G077 | `〜に限らず` | N + に限らず（〜も） | Tidak terbatas pada ... saja (berlaku luas) | Scope, Target & Relations | N3 course core |

### U12 · 経済と消費 — Ekonomi, Tren & Perbandingan

| ID | Pola | Rumus | Arti / Fokus (ID) | Strand | Track |
| :---: | :--- | :--- | :--- | :--- | :---: |
| G078 | `〜につれて` | V-kamus / N + につれて | Seiring dengan berubahnya A, B pun ikut berubah | Time, Sequence & Aspect | N3 course core |
| G079 | `〜にしたがって` | V-kamus / N + にしたがって | Sejalan dengan / mengikuti aturan atau perkembangan ... | Time, Sequence & Aspect | N3 course core |
| G080 | `〜とともに` | V-kamus / N + とともに | Bersamaan dengan / seiring dengan / bersama ... | Time, Sequence & Aspect | N3 course core |
| G081 | `〜一方だ` | V-kamus (perubahan) + 一方だ | Semakin terus berubah ke satu arah saja | Time, Sequence & Aspect | N3 course core |
| G082 | `〜ばかりだ` | V-kamus (perubahan) + ばかりだ | Terus memburuk / meningkat tanpa henti | Time, Sequence & Aspect | N3 course core |
| G083 | `〜に比べて` | N + に比べて（比べると） | Dibandingkan dengan ... | Scope, Target & Relations | N3 course core |
| G084 | `〜よりむしろ` | Bentuk Biasa / N + よりむしろ | Daripada A, lebih baik / lebih tepatnya B | Judgment, Inference & Degree | N3 course core |

### U13 · 科学とテクノロジー — Sains, Teknologi & Proses Kerja

| ID | Pola | Rumus | Arti / Fokus (ID) | Strand | Track |
| :---: | :--- | :--- | :--- | :--- | :---: |
| G085 | `〜づらい` | V-ますstem + づらい | Sulit / tidak nyaman dilakukan (secara psikologis/fisik) | Verb Compounds, Voice & Nuance | N3 course core |
| G086 | `〜ようがない` | V-ますstem + ようがない | Sama sekali tidak ada cara untuk ... | Judgment, Inference & Degree | N3 course core |
| G087 | `〜得る（うる / える）` | V-ますstem + 得る（得ない：えない） | Mungkin terjadi / mustahil terjadi (teoretis) | Judgment, Inference & Degree | N3 bridge |
| G088 | `〜（ら）れる（自発・Spontan）` | V-pasif (思う→思われる, 感じる→感じられる, 思い出す→思い出される) | Terasa / teringat / terpikir secara alami | Verb Compounds, Voice & Nuance | N3 course core |
| G089 | `〜次第で / 〜次第だ` | N + 次第で（は）／ N + 次第だ | Tergantung sepenuhnya pada faktor ... | Cause, Condition & Contrast | N3 course core |
| G090 | `〜だけあって` | Bentuk Biasa (なAdjな / N) + だけあって | Sesuai reputasi / usahanya, memang pantas ... | Cause, Condition & Contrast | N3 course core |
| G091 | `〜だけに` | Bentuk Biasa (なAdjな / N) + だけに | Justru karena ..., maka efeknya makin terasa | Cause, Condition & Contrast | N3 bridge |

### U14 · 自然と環境 — Alam, Iklim & Perubahan Global

| ID | Pola | Rumus | Arti / Fokus (ID) | Strand | Track |
| :---: | :--- | :--- | :--- | :--- | :---: |
| G092 | `〜傾向がある` | V-kamus / Nの + 傾向がある | Memiliki kecenderungan umum untuk ... | Judgment, Inference & Degree | N3 course core |
| G093 | `〜可能性がある` | Bentuk Biasa (なAdjな / Nの) + 可能性がある | Ada kemungkinan (objektif) bahwa ... | Judgment, Inference & Degree | N3 course core |
| G094 | `〜一方で` | Bentuk Biasa (なAdjな・である / Nの・である) + 一方で（は） | Sementara di sisi lain ... (dua aspek berdampingan) | Cause, Condition & Contrast | N3 course core |
| G095 | `〜反面` | Bentuk Biasa (なAdjな・である / Nの・である) + 反面 | Di balik kelebihan itu, sisi sebaliknya adalah ... | Cause, Condition & Contrast | N3 bridge |
| G096 | `〜にわたって` | N + にわたって（わたるN） | Meliputi / berlangsung sepanjang rentang luas ... | Scope, Target & Relations | N3 bridge |
| G097 | `〜に基づいて` | N + に基づいて（基づくN） | Berlandaskan pada (data, hukum, atau hasil riset) | Scope, Target & Relations | N3 bridge |
| G098 | `〜に沿って` | N + に沿って（沿ったN） | Menyusuri (jalur) / mengikuti garis kebijakan ... | Scope, Target & Relations | N3 bridge |

### U15 · 芸術と趣味 — Seni, Hiburan, Emosi & Pengalaman

| ID | Pola | Rumus | Arti / Fokus (ID) | Strand | Track |
| :---: | :--- | :--- | :--- | :--- | :---: |
| G099 | `〜ほど（程度）` | V-kamus・V-ない / いAdj / N + ほど（だ・の） | Sampai-sampai / sedemikian rupa hingga ... | Judgment, Inference & Degree | N3 course core |
| G100 | `〜くらい / 〜ぐらい（程度・最低限）` | Bentuk Biasa / N + くらい・ぐらい | Sampai tingkat ... / setidaknya hal sekecil ... | Judgment, Inference & Degree | N3 course core |
| G101 | `〜きり / 〜っきり` | V-た / N + きり（っきり） | Sejak itu tidak pernah lagi / hanya tersisa ... | Time, Sequence & Aspect | N3 course core |
| G102 | `〜くらいなら` | V-kamus + くらいなら（〜ほうがましだ） | Daripada sampai harus ..., lebih baik ... | Cause, Condition & Contrast | N3 course core |
| G103 | `〜ほど〜はない` | N + ほど + ... はない・はいない | Tidak ada yang se-... ini (superlatif emosional) | Judgment, Inference & Degree | N3 course core |
| G104 | `〜てごらん` | V-て + ごらん（なさい） | Cobalah lakukan ... (ramah kepada yang lebih muda) | Discourse, Register & Spoken Style | N3 course core |
| G105 | `〜のような / 〜のように（比喩・例示）` | N + のような + N / N + のように + V・Adj | Bagaikan ... (perumpamaan) / seperti ... (contoh) | Scope, Target & Relations | N3 course core |

### U16 · ビジネス敬語と依頼 — Komunikasi Bisnis, Keigo Lanjut & Permintaan

| ID | Pola | Rumus | Arti / Fokus (ID) | Strand | Track |
| :---: | :--- | :--- | :--- | :--- | :---: |
| G106 | `〜ていただく / 〜てくださる` | V-て + いただく（merendah）／ くださる（hormat） | Menerima bantuan dengan hormat / berkenan membantu | Discourse, Register & Spoken Style | N3 course core |
| G107 | `〜てさしあげる` | V-て + さしあげる | Melakukan sesuatu untuk pihak yang dihormati (hati-hati penggunaannya) | Discourse, Register & Spoken Style | N3 course core |
| G108 | `〜ていただけないでしょうか / 〜てもらえないでしょうか` | V-て + いただけないでしょうか・もらえないでしょうか | Apakah kiranya Anda berkenan membantu ...? | Discourse, Register & Spoken Style | N3 course core |
| G109 | `お／ご〜願います / お／ご〜いただけますか` | お+Vますstem / ご+N(漢語) + 願います・いただけますか | Mohon kerja samanya untuk ... (pengumuman & email bisnis) | Discourse, Register & Spoken Style | N3 course core |
| G110 | `〜ております / 〜ていらっしゃる` | V-て + おります（merendah）／ いらっしゃる（hormat） | Sedang / telah berada dalam keadaan ... (sopan & hormat) | Discourse, Register & Spoken Style | N3 course core |
| G111 | `〜かねる` | V-ますstem + かねる（かねます） | Mohon maaf sulit / tidak sanggup memenuhi (penolakan halus) | Discourse, Register & Spoken Style | N3 bridge |
| G112 | `〜にあたり / 〜にあたって` | V-kamus / N + にあたり・にあたって | Pada kesempatan / menjelang dimulainya acara atau proyek penting | Time, Sequence & Aspect | N3 bridge |

### U17 · 意見と議論 — Argumentasi, Opini & Sanggahan

| ID | Pola | Rumus | Arti / Fokus (ID) | Strand | Track |
| :---: | :--- | :--- | :--- | :--- | :---: |
| G113 | `〜どころか` | Bentuk Biasa (なAdjな・tanpa だ / N) + どころか | Jangankan A, malah sebaliknya B jauh lebih ekstrem | Cause, Condition & Contrast | N3 course core |
| G114 | `〜どころではない` | V-kamus / N + どころではない | Bukan waktunya / jauh dari situasi untuk ... | Judgment, Inference & Degree | N3 course core |
| G115 | `〜をめぐって` | N + をめぐって（めぐるN） | Seputar / memperebutkan (isu perdebatan) | Scope, Target & Relations | N3 bridge |
| G116 | `〜から言うと / 〜から言えば` | N + から言うと・から言えば・から言って | Jika dilihat dari sudut pandang ... | Scope, Target & Relations | N3 course core |
| G117 | `〜とすれば / 〜としたら` | Bentuk Biasa + とすれば・としたら | Jika diasumsikan bahwa ... maka ... | Cause, Condition & Contrast | N3 course core |
| G118 | `〜からこそ` | Bentuk Biasa (なAdj・N + だ) + からこそ | Justru karena itulah ... (penekanan alasan utama) | Cause, Condition & Contrast | N3 course core |
| G119 | `〜こそ` | N / V-て + こそ | Justru ... lah yang sesungguhnya ... | Discourse, Register & Spoken Style | N3 course core |

### U18 · 時間と展開 — Kronologi, Batas Waktu & Perubahan Seketika

| ID | Pola | Rumus | Arti / Fokus (ID) | Strand | Track |
| :---: | :--- | :--- | :--- | :--- | :---: |
| G120 | `〜た途端（に）` | V-た + 途端（に） | Begitu selesai A, seketika langsung terjadi B (tak terduga) | Time, Sequence & Aspect | N3 course core |
| G121 | `〜かと思うと / 〜かと思ったら` | V-た + かと思うと・かと思ったら | Baru saja ..., eh langsung terjadi hal tak terduga berikutnya | Time, Sequence & Aspect | N3 course core |
| G122 | `〜次第` | V-ますstem + 次第 | Segera setelah ... selesai (pengumuman & prosedur formal) | Time, Sequence & Aspect | N3 bridge |
| G123 | `〜以来` | V-て / N + 以来 | Sejak titik waktu itu terus berlanjut hingga sekarang | Time, Sequence & Aspect | N3 course core |
| G124 | `〜までには` | V-kamus / N + までには | Paling lambat sebelum ... (penekanan tenggat kontras) | Time, Sequence & Aspect | N3 course core |
| G125 | `〜た末に` | V-た / Nの + 末（に・のN） | Setelah melalui proses panjang dan berat, akhirnya ... | Time, Sequence & Aspect | N3 bridge |
| G126 | `〜て初めて` | V-て + 初めて | Baru pertama kali benar-benar sadar/merasakan setelah ... | Time, Sequence & Aspect | N3 course core |

### U19 · 自然な会話表現 — Percakapan Kasual, Kontraksi & Nuansa Lisan

| ID | Pola | Rumus | Arti / Fokus (ID) | Strand | Track |
| :---: | :--- | :--- | :--- | :--- | :---: |
| G127 | `〜っけ` | Bentuk Biasa / V-た・だった + っけ | Ya kan? / siapa/apa ya tadi? (mengingat kembali) | Discourse, Register & Spoken Style | N3 course core |
| G128 | `〜って（引用・話題）` | Bentuk Biasa / N + って | Katanya ... / soal ... (kutipan & topik kasual) | Discourse, Register & Spoken Style | N3 course core |
| G129 | `〜ちゃう / 〜とく / 〜てる` | V-てしまう→ちゃう；V-ておく→とく；V-ている→てる | Kontraksi lisan kasual sehari-hari | Discourse, Register & Spoken Style | N3 course core |
| G130 | `〜ちゃいけない / 〜じゃだめ` | V-て→ちゃ / V-で→じゃ + いけない・だめ | Tidak boleh / jangan ... (larangan kasual) | Discourse, Register & Spoken Style | N3 course core |
| G131 | `〜なんて` | Bentuk Biasa / N + なんて | Hal seperti ... (nada kaget, tak percaya, atau meremehkan) | Discourse, Register & Spoken Style | N3 course core |
| G132 | `〜なんか / 〜など` | N / V-kamus + なんか・など | Seperti ... misalnya (kasual / merendah / contoh ringan) | Discourse, Register & Spoken Style | N3 course core |
| G133 | `〜たらいいのに / 〜ばいいのに` | V-たら / V-ば + いいのに | Andaikan saja ... (harapan atau sesalan yang tak terwujud) | Cause, Condition & Contrast | N3 course core |

### U20 · JLPT N3 総合仕上げ — Sintesis & Strategi JLPT N3

| ID | Pola | Rumus | Arti / Fokus (ID) | Strand | Track |
| :---: | :--- | :--- | :--- | :--- | :---: |
| G134 | `〜ものだ` | Bentuk Biasa (なAdjな) + ものだ（nostalgia wajib V-た + ものだ） | Memang sewajarnya / sungguh mengagumkan / dulu sering | Judgment, Inference & Degree | N3 course core |
| G135 | `〜ものではない` | V-kamus + ものではない | Tidak sepantasnya / janganlah ... (nasihat moral umum) | Judgment, Inference & Degree | N3 course core |
| G136 | `〜ことだ` | V-kamus / V-ない + ことだ | Sebaiknya / kunci terpentingnya adalah ... | Judgment, Inference & Degree | N3 course core |
| G137 | `〜ことはない` | V-kamus + ことはない | Tidak perlu sampai melakukan ... | Judgment, Inference & Degree | N3 course core |
| G138 | `〜に過ぎない` | Bentuk Biasa (tanpa だ) / N + に過ぎない | Hanyalah / tidak lebih dari sekadar ... | Judgment, Inference & Degree | N3 bridge |
| G139 | `〜に限る` | V-kamus / V-ない / N + に限る | Yang paling tepat / terbaik adalah ... | Judgment, Inference & Degree | N3 bridge |
| G140 | `〜とは（定義・驚き）` | N + とは（definisi）；Bentuk Biasa + とは（terkejut bahwa） | Yang dimaksud dengan ... adalah / sungguh tak disangka bahwa ... | Discourse, Register & Spoken Style | N3 course core |

## 4. Distribusi 350 Kanji Baru JLPT N3 (`K001`–`K350`)

Seluruh 350 kanji di bawah ini **0% overlap** dengan 300 kanji Obo N5+N4, sehingga total kumulatif mencapai **650 kanji** (standar resmi N3). Terdiri dari ~295 kanji inti N3 + ~55 kanji jembatan frekuensi tinggi yang belum ada di N5/N4.

| Unit | Jumlah | Sesi | Daftar Kanji |
| :---: | :---: | :---: | :--- |
| **U01** | 15 | 3 × 5 | 住 暮 困 復 宅 居 留 隣 片 付 届 郵 不 所 配 |
| **U02** | 15 | 3 × 5 | 責 連 絡 相 資 給 残 雇 業 労 進 退 協 席 類 |
| **U03** | 15 | 3 × 5 | 載 放 番 組 編 集 雑 広 評 判 誤 解 有 者 件 |
| **U04** | 15 | 3 × 5 | 健 康 症 治 療 痛 熱 薬 診 息 血 骨 肌 栄 養 |
| **U05** | 15 | 3 × 5 | 観 光 泊 訪 景 宿 券 荷 飛 仏 寺 物 空 海 界 |
| **U06** | 15 | 3 × 5 | 儀 関 係 仲 頼 願 謝 断 待 贈 祝 婚 恋 愛 直 |
| **U07** | 15 | 3 × 5 | 画 夢 将 失 択 準 備 自 目 基 極 絶 独 挑 戦 |
| **U08** | 15 | 3 × 5 | 実 状 況 現 在 起 防 応 急 改 策 向 壊 激 避 |
| **U09** | 15 | 3 × 5 | 違 差 別 特 徴 普 常 非 逆 両 側 面 欠 点 平 |
| **U10** | 15 | 3 × 5 | 環 境 都 市 民 地 域 区 政 律 共 全 世 交 代 |
| **U11** | 20 | 4 × 5 | 研 究 講 義 卒 専 門 科 授 査 調 史 図 数 検 思 仮 統 深 浅 |
| **U12** | 20 | 4 × 5 | 済 消 費 価 払 貯 預 税 産 増 減 富 貧 質 収 企 貿 輸 字 損 |
| **U13** | 20 | 4 × 5 | 技 術 機 械 処 設 製 造 構 利 便 操 像 映 源 動 切 接 更 縮 |
| **U14** | 20 | 4 × 5 | 然 災 護 暖 冷 涼 震 波 島 岸 植 体 足 流 染 再 凍 咲 散 揺 |
| **U15** | 20 | 4 × 5 | 芸 演 賞 描 劇 曲 奏 舞 美 飾 趣 味 興 競 勝 負 手 作 楽 想 |
| **U16** | 20 | 4 × 5 | 拝 承 伺 召 存 参 致 貴 丁 迎 歓 案 局 早 速 宛 添 署 慮 詫 |
| **U17** | 20 | 4 × 5 | 主 張 否 肯 疑 確 証 拠 根 例 挙 重 適 得 性 提 識 同 軽 視 |
| **U18** | 20 | 4 × 5 | 限 途 端 末 過 以 遅 瞬 永 久 延 翌 了 度 素 近 遠 越 追 程 |
| **U19** | 20 | 4 × 5 | 疲 眠 癖 冗 驚 恐 迷 惑 辛 苦 優 厳 忙 暇 悔 態 懐 快 珍 黙 |
| **U20** | 20 | 4 × 5 | 格 達 満 聴 総 暗 練 績 完 取 落 単 支 展 援 豊 真 破 折 館 |

## 5. Komposisi 1.200 Kosakata JLPT N3 (`V0001`–`V1200`)

| Kelas Kata (Form) | Jumlah |
| :--- | ---: |
| Noun | 391 |
| Noun / Suru-verb | 214 |
| Adverb | 116 |
| な-adjective | 96 |
| Suru-verb | 70 |
| Godan verb (vi) | 62 |
| Godan verb (vt) | 62 |
| い-adjective | 40 |
| Ichidan verb (vt) | 40 |
| Ichidan verb (vi) | 32 |
| Conjunction | 15 |
| Noun / な-adjective | 10 |
| Godan verb | 9 |
| Expression / Phrase | 8 |
| Ichidan verb | 7 |
| Expression | 7 |
| Humble verb | 6 |
| Adverb / Suru-verb | 5 |
| Pronoun | 3 |
| Adverb / な-adjective | 2 |
| Honorific verb | 2 |
| Adverb / Noun | 1 |
| Noun / Adverb | 1 |
| Noun / な-adjective / Suru-verb | 1 |

Daftar lengkap 1.200 entri (beserta Furigana, Arti ID, English gloss, Reading Policy, dan Other Kanji) serta detail 350 Kanji tersedia di [JLPT_N3_Canonical_Content_Inventory_v1_0.xlsx](../resources/syllabus/JLPT_N3_Canonical_Content_Inventory_v1_0.xlsx).

## 6. Roadmap Implementasi ke Ekosistem Obo

1. **Kunci Silabus (`v1.0`):** Review & setujui ID kanonik (`G001–G140`, `V0001–V1200`, `K001–K350`).
2. **Aset KanjiVG:** Unduh 350 SVG baru ke `resources/kanjivg/kanji/` dan jalankan `npm run kanji:build` agar *Studio Goresan* N3 langsung berjalan offline.
3. **Authoring Grammar v3 + Unit Labs (Bilingual ID + EN):** 140 pelajaran × (4 seksi + 6 soal multi-format) + 20 Unit Mini-Review + 140 kartu *Shunkan Sakubun* + 20 *Mini Writing Scenarios*.
4. **Authoring Vocabulary v2 & Kanji (Bilingual ID + EN):** 1.200 kata dengan metadata sensei lengkap (pitch accent, kolokasi, `自動詞 ↔ 他動詞`, `kanjiLinks`, 2 contoh/kata, soal `漢字読み`) + 350 kartu *Kanji Spotlight*.
5. **Jalur Ujian N3 & Audio Offline:** 12–16 bacaan *Dokkai* N3 (Pendek, Menengah, Panjang, Pencarian Info), 8 set *Choukai* N3 (5 Mondai resmi N3), 3–5 paket *Simulasi Ujian N3* (180 poin: Bahasa + Membaca + Mendengarkan), dan generasi audio ElevenLabs `eleven_v4`.
