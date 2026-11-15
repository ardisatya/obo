export default {
  id: 'G081',
  title: 'Menawarkan bantuan: Vましょうか',
  heading: 'Vましょうか — “Boleh saya...? / Mau saya...?”.',
  definition: 'Bahasa Indonesia menawarkan bantuan dengan “Boleh saya bantu?” atau “Mau saya bawakan?”. Bahasa Jepang memakai masu stem + ましょうか: 荷物[にもつ]を持[も]ちましょうか. Pola ini bertanya apakah lawan bicara mau menerima bantuanmu — jawabannya bisa “ya, tolong” atau “tidak, terima kasih”.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: 'V masu stem', label: 'KEGIATAN YANG DITAWARKAN', note: 'Buang ます: 持[も]ちます → 持[も]ち' },
      { form: 'ましょうか', label: 'TAWARAN', note: 'Menanyakan apakah tawaran diterima' },
      { form: 'はい、お願[ねが]いします / いいえ、けっこうです', label: 'JAWABAN', note: 'Menerima atau menolak dengan sopan' }
    ],
    caption: '荷物[にもつ]を持[も]ちましょうか — “Boleh saya bawakan tasmu?” Tawaran bantuan, bukan ajakan bersama.',
    example: { ja: '手伝[てつだ]いましょうか。', translation: 'Boleh saya bantu?' }
  },
  verbPages: {
    formation: {
      heading: 'Masu stem + ましょうか.', pattern: 'V-masu stem ＋ ましょうか',
      groups: [
        { group: 'V1', verb: '持[も]ちます', stem: '持[も]ち', result: '持[も]ちましょうか' },
        { group: 'V2', verb: '手伝[てつだ]います', stem: '手伝[てつだ]い', result: '手伝[てつだ]いましょうか' },
        { group: 'V3', verb: 'します', stem: 'し', result: 'しましょうか' }
      ],
      variants: [
        { use: 'Membawakan barang', ja: '荷物[にもつ]を持[も]ちましょうか。', translation: 'Boleh saya bawakan tasmu?' },
        { use: 'Membantu', ja: '手伝[てつだ]いましょうか。', translation: 'Boleh saya bantu?' },
        { use: 'Membuka jendela', ja: '窓[まど]を開[あ]けましょうか。', translation: 'Boleh saya bukakan jendela?' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai bentuk ます utuh sebelum ましょうか (× 持[も]ちますましょうか). Jawaban yang menerima: はい、お願[ねが]いします. Jawaban yang menolak dengan sopan: いいえ、けっこうです.'
    },
    examples: {
      heading: 'Tiga situasi tawaran.',
      sentence: { label: '1 · Kalimat tunggal — menawarkan bantuan', ja: '荷物[にもつ]を持[も]ちましょうか。', translation: 'Boleh saya bawakan tasmu?' },
      dialogue: {
        label: '2 · Dialog — tawaran diterima',
        turns: [
          { ja: 'A：荷物[にもつ]を持[も]ちましょうか。', translation: 'Boleh saya bawakan tasmu?' },
          { ja: 'B：はい、お願[ねが]いします。', translation: 'Ya, tolong.' }
        ],
        note: 'Jawaban yang menerima tawaran memakai お願[ねが]いします — “tolong (lakukan)”.'
      },
      reading: { label: '3 · Bacaan singkat — tawaran ditolak dengan sopan', ja: 'A：窓[まど]を開[あ]けましょうか。\nB：いいえ、けっこうです。', translation: 'A: Boleh saya bukakan jendela?\nB: Tidak, terima kasih.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan kegiatan yang kamu tawarkan untuk dilakukan bagi lawan bicara.',
        'Ubah kata kerjanya ke masu stem.',
        'Tempelkan ましょうか.',
        'Dengarkan jawabannya: はい、お願[ねが]いします (terima) atau いいえ、けっこうです (tolak).'
      ],
      borderlineTitle: 'Kasus batas: tawaran vs ajakan bersama',
      borderline: 'Kalimat 荷物[にもつ]を持[も]ちましょうか berarti “Boleh saya bawakan tasmu?” — kamulah yang membawa, untuk dia. Kalimat 一緒[いっしょ]に行[い]きましょう (G048) berarti “Mari pergi bersama” — kalian berdua pergi. Kalau kegiatannya kamu lakukan sendiri untuk orang lain, pakai ましょうか; kalau kalian melakukannya bersama, pakai ましょう.'
    },
    comparison: {
      heading: 'Vましょうか vs Vましょう — tawaran vs ajakan.', leftLabel: 'Vましょうか (G081)', rightLabel: 'Vましょう (G048)',
      rows: [
        { aspect: 'Siapa yang melakukan', left: 'Saya, untuk lawan bicara', right: 'Kita bersama-sama' },
        { aspect: 'Fungsi', left: 'Menawarkan bantuan', right: 'Mengajak melakukan bersama' },
        { aspect: 'Contoh', left: '荷物[にもつ]を持[も]ちましょうか。', right: '一緒[いっしょ]に行[い]きましょう。' }
      ],
      note: 'Keduanya memakai masu stem + ましょう — bedanya hanya か di akhir dan siapa pelakunya.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '荷物[にもつ]を持[も]ちますましょうか。', right: '荷物[にもつ]を持[も]ちましょうか。', reason: 'Buang ます dulu; ましょうか menempel pada masu stem.' },
        { wrong: '一緒[いっしょ]に映画[えいが]を見[み]ましょうか。（maksud: mengajak menonton bersama）', right: '一緒[いっしょ]に映画[えいが]を見[み]ましょう。', reason: 'Ajakan bersama memakai ましょう (G048); ましょうか adalah tawaran untuk melakukan sesuatu bagi orang lain.' },
        { wrong: '手伝[てつだ]いましょうか。→ はい、行[い]きます。', right: '手伝[てつだ]いましょうか。→ はい、お願[ねが]いします。', reason: 'Tawaran dijawab dengan menerima bantuannya (お願[ねが]いします), bukan dengan menyatakan akan pergi.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vましょうか = menawarkan bantuan: masu stem + ましょうか.',
        'Jawaban: はい、お願[ねが]いします (terima) atau いいえ、けっこうです (tolak).',
        'Berbeda dengan Vましょう (G048, ajakan bersama) dan Vませんか (G049, undangan).'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan: boleh saya bawakan tasmu? Boleh saya bantu?' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia menawarkan bantuan dengan “Boleh saya...?” tanpa mengubah kata kerja. Bahasa Jepang mengubah kata kerja menjadi masu stem lalu menambah ましょうか: 持[も]ちましょうか. Pola ini juga berbeda dengan ajakan “Mari...” — tawaran dilakukan olehmu untuk orang lain, ajakan dilakukan bersama.',
  meaning: 'Vましょうか dipakai untuk menawarkan bantuan: kamu melakukan sesuatu untuk lawan bicara, dan kamu bertanya apakah dia mau menerimanya. Polanya: masu stem + ましょうか — 荷物[にもつ]を持[も]ちましょうか, 手伝[てつだ]いましょうか, 窓[まど]を開[あ]けましょうか.\n\nJawaban atas tawaran ada dua. Menerima: はい、お願[ねが]いします (“Ya, tolong”). Menolak dengan sopan: いいえ、けっこうです (“Tidak, terima kasih”). Hafalkan pasangan ini bersama polanya — tawaran tanpa jawaban yang benar terasa belum lengkap.\n\nPola ini mudah tertukar dengan dua pola U08. Vましょう (G048) adalah ajakan bersama: 一緒[いっしょ]に行[い]きましょう (“Mari pergi bersama”) — kalian berdua yang pergi. Vませんか (G049) adalah undangan sopan: 一緒[いっしょ]に映画[えいが]を見[み]ませんか (“Maukah menonton film bersama?”) — mengundang orang lain ikut. Tiga pola, tiga peran: ましょうか = saya bantu kamu, ましょう = kita bersama, ませんか = maukah kamu ikut.',
  visual: { kind: 'formation', caption: 'Masu stem + ましょうか: tawaran untuk melakukan sesuatu bagi lawan bicara.', items: [
    { label: 'Kegiatan yang ditawarkan', form: '持[も]ち', description: 'Membawa — masu stem.' },
    { label: 'Tawaran', form: 'ましょうか', description: 'Boleh saya...?' },
    { label: 'Jawaban menerima', form: 'はい、お願[ねが]いします', description: 'Ya, tolong.' }
  ] },
  decisions: { steps: [
    'Tentukan kegiatan yang kamu tawarkan untuk lawan bicara.',
    'Ubah kata kerjanya ke masu stem.',
    'Tempelkan ましょうか.',
    'Periksa: apakah kamulah yang melakukan, atau kalian bersama? Kalau bersama, pakai ましょう (G048).'
  ], borderline: { situation: 'Temanmu membawa tas yang berat. Kamu ingin membawakannya untuk dia, bukan pergi bersama.', choice: '荷物[にもつ]を持[も]ちましょうか。', reason: 'Kamulah yang membawa, untuk dia — itu tawaran (ましょうか), bukan ajakan bersama (ましょう).' } },
  comparison: { title: 'Tawaran atau ajakan', leftLabel: '荷物[にもつ]を持[も]ちましょうか。', rightLabel: '一緒[いっしょ]に行[い]きましょう。', rows: [
    { aspect: 'Isi utama', left: 'Boleh saya bawakan tasmu?', right: 'Mari pergi bersama.' },
    { aspect: 'Siapa yang melakukan', left: 'Saya, untuk lawan bicara.', right: 'Kita bersama-sama.' },
    { aspect: 'Jawaban yang diharapkan', left: 'はい、お願[ねが]いします / いいえ、けっこうです.', right: 'Persetujuan untuk ikut bersama.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu melihat teman membawa tas yang berat.', ja: '荷物[にもつ]を持[も]ちましょうか。', translation: 'Boleh saya bawakan tasmu?', note: '持[も]ちましょうか memakai masu stem 持[も]ち; tawaran untuk membantu teman.' },
    { kind: 'dialogue', context: 'Kamu menawarkan bantuan dan temanmu menerimanya.', ja: 'A：荷物[にもつ]を持[も]ちましょうか。\nB：はい、お願[ねが]いします。', translation: 'A: Boleh saya bawakan tasmu?\nB: Ya, tolong.', note: 'Jawaban menerima tawaran: はい、お願[ねが]いします.' },
    { kind: 'reading', context: 'Kamu menawarkan membuka jendela dan temanmu menolak dengan sopan.', ja: 'A：窓[まど]を開[あ]けましょうか。\nB：いいえ、けっこうです。', translation: 'A: Boleh saya bukakan jendela?\nB: Tidak, terima kasih.', note: 'Jawaban menolak tawaran dengan sopan: いいえ、けっこうです.' }
  ],
  production: { prompt: 'Katakan: boleh saya bawakan tasmu? Boleh saya bantu?', given: ['荷物[にもつ]を持[も]ちます — membawa tas', '手伝[てつだ]います — membantu'], rubric: ['Kedua tawaran memakai masu stem + ましょうか.', '持[も]ちます menjadi 持[も]ちましょうか dan 手伝[てつだ]います menjadi 手伝[てつだ]いましょうか.', 'Objek tas memakai を.'], sample: '荷物[にもつ]を持[も]ちましょうか。手伝[てつだ]いましょうか。', translation: 'Boleh saya bawakan tasmu? Boleh saya bantu?', note: 'Dua tawaran dalam satu situasi; keduanya dilakukan olehmu untuk lawan bicara.' },
  questions: [
    { prompt: 'Temanmu membawa tas yang berat. Kamu ingin membawakannya untuk dia. Pilih kalimat yang benar.', stem: '', options: ['荷物[にもつ]を持[も]ちます。', '荷物[にもつ]を持[も]ちましょうか。', '荷物[にもつ]を持[も]ちましょう。', '荷物[にもつ]を持[も]ちませんか。'], answer: 1, feedback: ['Itu pernyataan biasa, bukan tawaran.', 'Tepat. 持[も]ちましょうか menawarkan bantuanmu kepada teman.', 'Itu ajakan bersama; di sini kamulah yang membawa untuk dia.', 'Itu undangan; di sini kamu menawarkan bantuan, bukan mengundang.'] },
    { prompt: 'Apa yang dinyatakan oleh kalimat berikut?', stem: '窓[まど]を開[あ]けましょうか。', options: ['Pembicara mengajak pendengar membuka jendela bersama.', 'Pembicara menawarkan untuk membukakan jendela bagi pendengar.', 'Pembicara meminta pendengar membuka jendela.', 'Pembicara menyatakan jendela sudah terbuka.'], answer: 1, feedback: ['Ajakan bersama memakai ましょう tanpa か.', 'Tepat. ましょうか adalah tawaran: pembicara yang membuka, untuk pendengar.', 'Permintaan memakai bentuk te + ください (di luar bab ini), bukan ましょうか.', 'Tidak ada penanda lampau atau keadaan pada kalimat ini.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '荷物[にもつ]を持[も]ちますましょうか。', options: ['荷物[にもつ]を持[も]ちましょうか。', '荷物[にもつ]を持[も]ちましょう。', '荷物[にもつ]を持[も]ちませんか。', '荷物[にもつ]を持[も]ちます。'], answer: 0, feedback: ['Tepat. Buang ます dulu: masu stem 持[も]ち + ましょうか.', 'Itu ajakan bersama; konteks ini tawaran bantuan.', 'Itu undangan; konteks ini tawaran bantuan.', 'Itu pernyataan biasa, bukan tawaran.'] },
    { prompt: 'Lengkapi tawaran bantuan berikut.', stem: '手伝[てつだ]い＿＿。', options: ['ます', 'ましょうか', 'ましょう', 'ませんか'], answer: 1, feedback: ['Bentuk ます adalah pernyataan biasa, bukan tawaran.', 'Tepat. 手伝[てつだ]いましょうか = “Boleh saya bantu?”', 'ましょう adalah ajakan bersama, bukan tawaran.', 'ませんか adalah undangan, bukan tawaran bantuan.'] }
  ],
  formation: { steps: [{ from: '持[も]ちます', to: '持[も]ち → 持[も]ちましょうか。', note: 'Buang ます, tempel ましょうか pada masu stem.' }], rows: [
    { base: '持[も]ちます', formed: '持[も]ちましょうか。', note: 'V1: masu stem + ましょうか.' },
    { base: '手伝[てつだ]います', formed: '手伝[てつだ]いましょうか。', note: 'V1: masu stem + ましょうか.' },
    { base: '開[あ]けます', formed: '開[あ]けましょうか。', note: 'V2: masu stem + ましょうか.' },
    { base: 'します', formed: 'しましょうか。', note: 'V3: し + ましょうか.' }
  ], note: 'ましょうか menempel pada masu stem. Jawaban: はい、お願[ねが]いします atau いいえ、けっこうです.' },
  mistakes: [
    { wrong: '荷物[にもつ]を持[も]ちますましょうか。', right: '荷物[にもつ]を持[も]ちましょうか。', reason: 'Buang ます dulu; ましょうか menempel pada masu stem.' },
    { wrong: '一緒[いっしょ]に映画[えいが]を見[み]ましょうか。（maksud: mengajak menonton bersama）', right: '一緒[いっしょ]に映画[えいが]を見[み]ましょう。', reason: 'Ajakan bersama memakai ましょう (G048); ましょうか adalah tawaran.' }
  ]
};
