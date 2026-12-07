import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import { buildPitchSpec, lookupPitch, splitMorae, validatePitchSpec } from '../../content/learn/vocabulary-v2/pitch-accent.mjs';
import { bilingualQ, compileBilingualUnit } from '../../content/learn/vocabulary-v2/bilingual-unit.mjs';
import { getVocabV2RolloutStatus, resolveVocabV2UnitSource } from '../../content/learn/vocabulary-v2/index.mjs';
import { validateAuthoredUnitQuality, validateVocabV2Entry } from '../../scripts/vocabulary-v2.mjs';

test('pitch-accent.json provides 100% valid Tokyo pitch accent across all 800 N5 and 700 N4 vocabulary items', () => {
  const n5 = JSON.parse(fs.readFileSync('content/learn/n5/inventory.json', 'utf8')).vocabulary as Array<{
    id: string;
    term: string;
    reading?: string;
  }>;
  const n4Path = fs.existsSync('.obo-preview/learn/n4.json') ? '.obo-preview/learn/n4.json' : 'resources/learn/n4.json';
  const n4 = JSON.parse(fs.readFileSync(n4Path, 'utf8')).vocabulary as Array<{
    id: string;
    term: string;
    reading?: string;
  }>;

  assert.equal(n5.length, 800);
  assert.equal(n4.length, 700);

  for (const item of [...n5, ...n4]) {
    const reading = item.reading || item.term;
    const pitch = lookupPitch(item.term, reading);
    assert.ok(pitch, `Missing pitch accent for ${item.id} ${item.term} (${reading})`);
    validatePitchSpec(reading, pitch, `${item.id}/${item.term}`);

    const morae = splitMorae(reading);
    assert.ok(morae.length > 0);
    assert.ok(pitch.downstep >= 0 && pitch.downstep <= morae.length);
    const canonical = buildPitchSpec(reading, pitch.downstep);
    assert.equal(pitch.pattern, canonical.pattern);
    assert.equal(pitch.downstep, canonical.downstep);
  }
});

test('compileBilingualUnit compiles single-source bilingual entries into ID and EN with auto pitch, conjugations, and in-unit pair links', () => {
  const inventoryItems = [
    { id: 'V201', unitId: 'U06', term: '開く', reading: 'あく' },
    { id: 'V202', unitId: 'U06', term: '開ける', reading: 'あける' },
    { id: 'V203', unitId: 'U06', term: '本', reading: 'ほん' },
  ];

  const rawUnit = [
    {
      id: 'V201',
      meaning: ['terbuka (intransitif)', 'to open (intransitive)'],
      usage: [
        'Menyatakan pintu, toko, atau jendela terbuka sendiri tanpa menyebut pelakunya.',
        'Describes a door, shop, or window opening on its own without focusing on an agent.',
      ],
      guide: {
        pos: 'verb-1',
        register: 'neutral',
        collocations: [
          { ja: 'ドアが開[あ]く', translation: ['pintu terbuka', 'a door opens'] },
          { ja: '店[みせ]が開[あ]く', translation: ['toko buka', 'a shop opens'] },
        ],
      },
      examples: [
        {
          context: ['Di stasiun', 'At the station'],
          ja: '電車[でんしゃ]のドアが開[あ]きました。',
          translation: ['Pintu kereta terbuka.', 'The train doors opened.'],
        },
        {
          context: ['Jam buka', 'Opening hours'],
          ja: 'このパン屋[や]は朝[あさ]七時[しちじ]に開[あ]きます。',
          translation: ['Toko roti ini buka pukul tujuh pagi.', 'This bakery opens at 7 a.m.'],
        },
      ],
      questions: [
        bilingualQ(
          ['Pilih arti yang tepat.', 'Choose the correct meaning.'],
          '開[あ]く',
          [
            ['terbuka (dengan sendirinya)', 'to open (by itself)'],
            ['membuka sesuatu', 'to open something'],
            ['menutup pintu', 'to close a door'],
            ['mengunci ruangan', 'to lock a room'],
          ],
          0,
          [
            ['Benar! 開く adalah bentuk intransitif.', 'Correct! 開く is the intransitive verb.'],
            ['Itu arti bentuk transitif 開ける.', 'That is the transitive verb 開ける.'],
            ['Menutup adalah 閉める.', 'To close is 閉める.'],
            ['Mengunci adalah 鍵をかける.', 'To lock is 鍵をかける.'],
          ]
        ),
        bilingualQ(
          ['Lengkapi kalimat tentang jendela otomatis.', 'Complete the sentence about an automatic window.'],
          'スイッチを押[お]すと、窓[まど]が（　）。',
          ['開[あ]きます', '開[あ]けます', '読[よ]みます', '買[か]います'],
          0,
          [
            ['Benar! Subjek 窓 memakai が + verba intransitif 開きます.', 'Correct! Subject 窓 takes が + intransitive 開きます.'],
            ['開けます transitif dan butuh objek berpartikel を.', '開けます is transitive and requires an を-marked object.'],
            ['読[よ]みます berarti membaca.', '読[よ]みます means to read.'],
            ['買[か]います berarti membeli.', '買[か]います means to buy.'],
          ]
        ),
      ],
    },
    {
      id: 'V202',
      meaning: ['membuka (transitif)', 'to open (transitive)'],
      usage: [
        'Menyatakan seseorang secara sengaja membuka pintu, jendela, kotak, atau buku.',
        'Used when someone intentionally opens a door, window, box, or book.',
      ],
      guide: {
        pos: 'verb-2',
        register: 'neutral',
        collocations: [{ ja: '窓[まど]を開[あ]ける', translation: ['membuka jendela', 'to open a window'] }],
      },
      examples: [
        {
          context: ['Di kelas', 'In class'],
          ja: '暑[あつ]いので、窓[まど]を開[あ]けてください。',
          translation: ['Karena panas, tolong buka jendela.', 'It is hot, so please open the window.'],
        },
        {
          context: ['Hadiah', 'Gift'],
          ja: '誕生日[たんじょうび]の箱[はこ]を開[あ]けました。',
          translation: ['Saya membuka kotak ulang tahun.', 'I opened the birthday box.'],
        },
      ],
      questions: [
        bilingualQ(
          ['Pilih arti yang tepat.', 'Choose the correct meaning.'],
          '開[あ]ける',
          [
            ['membuka sesuatu', 'to open something'],
            ['terbuka sendiri', 'to open on its own'],
            ['menulis surat', 'to write a letter'],
            ['membaca koran', 'to read a newspaper'],
          ],
          0,
          [
            ['Benar! 開ける adalah verba transitif.', 'Correct! 開ける is transitive.'],
            ['Itu bentuk intransitif 開く.', 'That is intransitive 開く.'],
            ['Menulis adalah 書く.', 'To write is 書く.'],
            ['Membaca adalah 読む.', 'To read is 読む.'],
          ]
        ),
        bilingualQ(
          ['Pilih kalimat yang tepat saat meminta orang membuka pintu.', 'Choose the right form to ask someone to open the door.'],
          'すみません、ドアを（　）ください。',
          ['開[あ]けて', '開[あ]いて', '本[ほん]で', '読[よ]んで'],
          0,
          [
            ['Benar! Objek ドアを berpasangan dengan 開けて.', 'Correct! Object ドアを pairs with 開けて.'],
            ['開いて adalah bentuk intransitif.', '開いて is intransitive.'],
            ['本 adalah kata benda.', '本 is a noun.'],
            ['読んで berarti membaca.', '読んで means reading.'],
          ]
        ),
      ],
    },
    {
      id: 'V203',
      meaning: ['buku', 'book'],
      usage: [
        'Menyebut buku cetak secara umum; dihitung dengan satuan penggolong 冊 (さつ).',
        'Refers to printed books in general; counted with the counter 冊 (さつ).',
      ],
      guide: {
        pos: 'noun',
        register: 'neutral',
        collocations: [
          { ja: '本[ほん]を読[よ]む', translation: ['membaca buku', 'to read a book'] },
          { ja: '図書館[としょかん]で本[ほん]を借[か]りる', translation: ['meminjam buku di perpustakaan', 'to borrow a book at the library'] },
        ],
        trap: {
          wrong: ['本を二つ買いました', '本を二つ買いました'],
          right: ['本を二冊買いました', '本を二冊買いました'],
          note: [
            'Buku dihitung dengan 冊 (さつ), bukan つ.',
            'Books are counted with 冊 (さつ), not つ.',
          ],
        },
      },
      examples: [
        {
          context: ['Di perpustakaan', 'At the library'],
          ja: '週末[しゅうまつ]に図書館[としょかん]で本[ほん]を二冊[にさつ]借[か]りました。',
          translation: ['Pada akhir pekan saya meminjam dua buku di perpustakaan.', 'Over the weekend I borrowed two books at the library.'],
        },
        {
          context: ['Di toko buku', 'At a bookstore'],
          ja: '駅[えき]の前[まえ]で日本語[にほんご]の本[ほん]を買[か]いました。',
          translation: ['Saya membeli buku bahasa Jepang di depan stasiun.', 'I bought a Japanese book in front of the station.'],
        },
      ],
      questions: [
        bilingualQ(
          ['Pilih arti kata ini.', 'Choose the meaning of this word.'],
          '本[ほん]',
          [
            ['buku', 'book'],
            ['kertas', 'paper'],
            ['kursi', 'chair'],
            ['meja', 'desk'],
          ],
          0,
          [
            ['Benar! 本 berarti buku.', 'Correct! 本 means book.'],
            ['Kertas adalah 紙.', 'Paper is 紙.'],
            ['Kursi adalah いす.', 'Chair is いす.'],
            ['Meja adalah 机.', 'Desk is 机.'],
          ]
        ),
        bilingualQ(
          ['Pilih ungkapan untuk meminjam buku.', 'Choose the expression for borrowing a book.'],
          '図書館[としょかん]で（　）を借[か]ります。',
          ['本[ほん]', 'ドア', '朝[あさ]', '駅[えき]'],
          0,
          [
            ['Benar! Di perpustakaan kita meminjam 本.', 'Correct! At a library you borrow 本.'],
            ['Pintu tidak dipinjam.', 'You do not borrow a door.'],
            ['Pagi bukan benda yang dipinjam.', 'Morning cannot be borrowed.'],
            ['Stasiun adalah tempat.', 'Station is a place.'],
          ]
        ),
      ],
    },
  ];

  const compiledId = compileBilingualUnit(rawUnit, { unitId: 'U06', locale: 'id', inventoryItems });
  const compiledEn = compileBilingualUnit(rawUnit, { unitId: 'U06', locale: 'en', inventoryItems });

  assert.equal(compiledId.length, 3);
  assert.equal(compiledEn.length, 3);

  // Auto-filled Tokyo pitch accent
  assert.deepEqual(compiledId[2].guide.pitch, { pattern: 'ほ↓ん', downstep: 1, label: 'Atamadaka [1]' });
  assert.deepEqual(compiledId[2].guide.pitch, compiledEn[2].guide.pitch);

  // Auto-filled verb conjugations
  assert.deepEqual(compiledId[0].guide.conjugations, {
    masu: '開[あ]きます',
    te: '開[あ]いて',
    nai: '開[あ]かない',
  });
  assert.deepEqual(compiledId[1].guide.conjugations, {
    masu: '開[あ]けます',
    te: '開[あ]けて',
    nai: '開[あ]けない',
  });

  // Auto-filled transitivity pair with in-unit itemId cross-link
  assert.equal(compiledId[0].guide.transitivity, 'intransitive');
  assert.equal(compiledId[0].guide.pair.itemId, 'V202');
  assert.equal(compiledId[0].guide.pair.term, '開ける');
  assert.equal(compiledId[1].guide.transitivity, 'transitive');
  assert.equal(compiledId[1].guide.pair.itemId, 'V201');
  assert.equal(compiledId[1].guide.pair.term, '開く');

  // Passes strict authored quality gate for both ID and EN
  for (let i = 0; i < inventoryItems.length; i++) {
    validateVocabV2Entry(compiledId[i], inventoryItems[i], 'id', 'U06', { strictAuthored: true });
    validateVocabV2Entry(compiledEn[i], inventoryItems[i], 'en', 'U06', { strictAuthored: true });
  }
  validateAuthoredUnitQuality(compiledId, { level: 'n5', unitId: 'U06', locale: 'id' });
  validateAuthoredUnitQuality(compiledEn, { level: 'n5', unitId: 'U06', locale: 'en' });
});

test('strict anti-template quality gate blocks builder usage, dialog templates, generic collocations, and repetitive Q2 stems', () => {
  const baseItem = { id: 'V041', term: '本', reading: 'ほん' };
  const validEntry = {
    id: 'V041',
    meaning: 'buku',
    usage: 'Menyebut buku cetak secara umum; dihitung dengan satuan penggolong 冊 (さつ).',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'ほ↓ん', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [{ ja: '本[ほん]を読[よ]む', translation: 'membaca buku' }],
    },
    examples: [
      { context: 'Di perpustakaan', ja: '図書館[としょかん]で本[ほん]を借[か]りました。', translation: 'Saya meminjam buku di perpustakaan.' },
      { context: 'Di toko buku', ja: '新[あたら]しい本[ほん]を買[か]いました。', translation: 'Saya membeli buku baru.' },
    ],
    questions: [
      {
        prompt: 'Pilih arti kata ini.',
        stem: '本[ほん]',
        options: ['buku', 'kertas', 'kursi', 'meja'],
        answer: 0,
        feedback: ['Benar! 本 berarti buku.', 'Kertas adalah 紙.', 'Kursi adalah いす.', 'Meja adalah 机.'],
      },
      {
        prompt: 'Lengkapi kalimat di perpustakaan.',
        stem: '駅[えき]の図書館[としょかん]で（　）を読[よ]みました。',
        options: ['本[ほん]', 'いす', 'ペン', 'かばん'],
        answer: 0,
        feedback: ['Benar! Kita membaca 本 di perpustakaan.', 'Kursi tidak dibaca.', 'Pulpen dipakai menulis.', 'Tas dipakai membawa barang.'],
      },
    ],
  };

  // Baseline valid authored entry passes
  validateVocabV2Entry(validEntry, baseItem, 'id', 'U02', { strictAuthored: true });

  // 1. Missing pitch accent rejected even in non-strict mode
  assert.throws(
    () => validateVocabV2Entry({ ...validEntry, guide: { pos: 'noun' } }, baseItem, 'id', 'U02'),
    /missing guide\.pitch/i
  );

  // 2. Builder usage template rejected in strictAuthored mode
  assert.throws(
    () =>
      validateVocabV2Entry(
        { ...validEntry, usage: 'Kata benda yang berarti “buku”. Perhatikan partikel pendampingnya saat dipakai dalam kalimat.' },
        baseItem,
        'id',
        'U02',
        { strictAuthored: true }
      ),
    /banned builder template text/i
  );

  // 3. Builder dialog template rejected in strictAuthored mode
  assert.throws(
    () =>
      validateVocabV2Entry(
        {
          ...validEntry,
          examples: [
            validEntry.examples[0],
            {
              context: 'Dialog',
              ja: 'A：すみません、本[ほん]について教[おし]えてください。\nB：はい、よく使[つか]う言葉[ことば]ですよ。',
              translation: 'A: Permisi, tolong jelaskan tentang buku.\nB: Ya, kata yang sering dipakai.',
            },
          ],
        },
        baseItem,
        'id',
        'U02',
        { strictAuthored: true }
      ),
    /banned builder dialog template/i
  );

  // 4. Generic builder Q2 stem rejected in strictAuthored mode
  assert.throws(
    () =>
      validateVocabV2Entry(
        {
          ...validEntry,
          questions: [
            validEntry.questions[0],
            { ...validEntry.questions[1], stem: '先生[せんせい]に（　）について質問[しつもん]しました。' },
          ],
        },
        baseItem,
        'id',
        'U02',
        { strictAuthored: true }
      ),
    /banned generic builder stem/i
  );

  // 5. Generic builder collocation pair (〜があります / この〜) rejected in strictAuthored mode
  assert.throws(
    () =>
      validateVocabV2Entry(
        {
          ...validEntry,
          guide: {
            ...validEntry.guide,
            collocations: [
              { ja: '本[ほん]があります', translation: 'ada buku' },
              { ja: 'この本[ほん]', translation: 'buku ini' },
            ],
          },
        },
        baseItem,
        'id',
        'U02',
        { strictAuthored: true }
      ),
    /generic builder noun placeholder pair/i
  );

  // 6. Unit-level quality gate rejects repetitive Q2 stems
  const repetitiveUnit = Array.from({ length: 10 }, (_, idx) => ({
    ...validEntry,
    id: `V0${41 + idx}`,
    guide: idx < 2
      ? { ...validEntry.guide, trap: { note: 'Perhatikan satuan penggolong 冊.' } }
      : validEntry.guide,
  }));
  assert.throws(
    () => validateAuthoredUnitQuality(repetitiveUnit, { level: 'n5', unitId: 'U02', locale: 'id' }),
    /Q2 stems lack diversity/i
  );
});

test('auto-detect unit loader accurately reports Wave 10 rollout status (N5 20/20 + N4 20/20 authored, 0 builder) and compiles bilingual units', async () => {
  assert.equal(resolveVocabV2UnitSource('n5', 'u01', 'id').source, 'authored');
  assert.equal(resolveVocabV2UnitSource('n5', 'u02', 'id').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n5', 'u03', 'en').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n5', 'u04', 'id').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n5', 'u05', 'id').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n5', 'u06', 'en').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n5', 'u07', 'id').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n5', 'u08', 'en').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n5', 'u09', 'id').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n5', 'u10', 'en').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n5', 'u11', 'id').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n5', 'u12', 'en').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n5', 'u13', 'id').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n5', 'u14', 'en').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n5', 'u15', 'id').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n5', 'u16', 'en').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n5', 'u17', 'id').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n5', 'u18', 'en').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n5', 'u19', 'id').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n5', 'u20', 'en').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n4', 'u01', 'en').source, 'authored');
  assert.equal(resolveVocabV2UnitSource('n4', 'u02', 'id').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n4', 'u03', 'en').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n4', 'u04', 'id').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n4', 'u05', 'en').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n4', 'u06', 'id').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n4', 'u07', 'en').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n4', 'u08', 'id').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n4', 'u09', 'en').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n4', 'u10', 'id').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n4', 'u11', 'en').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n4', 'u12', 'id').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n4', 'u13', 'en').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n4', 'u14', 'id').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n4', 'u15', 'en').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n4', 'u16', 'id').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n4', 'u17', 'en').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n4', 'u18', 'id').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n4', 'u19', 'en').format, 'bilingual');
  assert.equal(resolveVocabV2UnitSource('n4', 'u20', 'id').format, 'bilingual');

  const status = getVocabV2RolloutStatus();
  assert.deepEqual(status.n5.authored, [
    'U01', 'U02', 'U03', 'U04', 'U05', 'U06', 'U07', 'U08', 'U09', 'U10',
    'U11', 'U12', 'U13', 'U14', 'U15', 'U16', 'U17', 'U18', 'U19', 'U20',
  ]);
  assert.equal(status.n5.builder.length, 0);
  assert.deepEqual(status.n4.authored, [
    'U01', 'U02', 'U03', 'U04', 'U05', 'U06', 'U07', 'U08', 'U09', 'U10',
    'U11', 'U12', 'U13', 'U14', 'U15', 'U16', 'U17', 'U18', 'U19', 'U20',
  ]);
  assert.equal(status.n4.builder.length, 0);

  // Spot-check compiled Wave 1–5 bilingual outputs for both ID and EN
  const { loadVocabV2Units } = await import('../../content/learn/vocabulary-v2/index.mjs');
  const enUnits = await loadVocabV2Units('n5', 'en');
  const u02En = enUnits.find(u => u.unitId === 'U02')!;
  const u04En = enUnits.find(u => u.unitId === 'U04')!;
  const u05En = enUnits.find(u => u.unitId === 'U05')!;
  const u06En = enUnits.find(u => u.unitId === 'U06')!;
  const u07En = enUnits.find(u => u.unitId === 'U07')!;
  const u08En = enUnits.find(u => u.unitId === 'U08')!;
  const u09En = enUnits.find(u => u.unitId === 'U09')!;
  const u10En = enUnits.find(u => u.unitId === 'U10')!;
  const u11En = enUnits.find(u => u.unitId === 'U11')!;
  const u12En = enUnits.find(u => u.unitId === 'U12')!;
  const u13En = enUnits.find(u => u.unitId === 'U13')!;
  const u14En = enUnits.find(u => u.unitId === 'U14')!;
  const u15En = enUnits.find(u => u.unitId === 'U15')!;
  const u16En = enUnits.find(u => u.unitId === 'U16')!;
  const u17En = enUnits.find(u => u.unitId === 'U17')!;
  const u18En = enUnits.find(u => u.unitId === 'U18')!;
  const u19En = enUnits.find(u => u.unitId === 'U19')!;
  const u20En = enUnits.find(u => u.unitId === 'U20')!;

  const deguchi = u02En.entries.find((e: any) => e.id === 'V078');
  assert.equal(deguchi.meaning, 'exit');
  assert.equal(deguchi.guide.pitch.downstep, 1);

  const iku = u04En.entries.find((e: any) => e.id === 'V135');
  assert.equal(iku.guide.conjugations.te, '行[い]って');
  const kaeru = u04En.entries.find((e: any) => e.id === 'V137');
  assert.equal(kaeru.guide.conjugations.masu, '帰[かえ]ります');
  assert.equal(kaeru.guide.conjugations.te, '帰[かえ]って');
  const hajimaru = u04En.entries.find((e: any) => e.id === 'V133');
  assert.equal(hajimaru.guide.transitivity, 'intransitive');
  assert.equal(hajimaru.guide.pair.term, '始める');

  // Wave 2 spot-checks (N5 U05–U08)
  const hashiru = u05En.entries.find((e: any) => e.id === 'V184');
  assert.equal(hashiru.guide.pos, 'verb-1');
  assert.equal(hashiru.guide.conjugations.te, '走[はし]って');

  const aru = u06En.entries.find((e: any) => e.id === 'V234');
  assert.equal(aru.guide.conjugations.nai, 'ない');

  const yoi = u07En.entries.find((e: any) => e.id === 'V268');
  assert.equal(yoi.guide.pos, 'i-adj');
  const kirei = u07En.entries.find((e: any) => e.id === 'V275');
  assert.equal(kirei.guide.pos, 'na-adj');
  assert.ok(kirei.guide.trap?.note);

  const oishii = u08En.entries.find((e: any) => e.id === 'V317');
  assert.equal(oishii.guide.pos, 'i-adj');
  assert.equal(oishii.meaning, 'delicious; tasty');

  // Wave 3 spot-checks (N5 U09–U12)
  const jukko = u09En.entries.find((e: any) => e.id === 'V339');
  assert.equal(jukko.guide.pos, 'counter');
  assert.ok(jukko.guide.trap?.note);

  const kariru = u10En.entries.find((e: any) => e.id === 'V396');
  assert.equal(kariru.guide.pos, 'verb-2');
  assert.equal(kariru.guide.conjugations.te, '借[か]りて');

  const motteiku = u11En.entries.find((e: any) => e.id === 'V426');
  assert.equal(motteiku.guide.conjugations.te, '持[も]って行[い]って');
  const iruNeed = u11En.entries.find((e: any) => e.id === 'V432');
  assert.equal(iruNeed.guide.pos, 'verb-1');
  assert.equal(iruNeed.guide.conjugations.masu, '要[い]ります');
  assert.ok(iruNeed.guide.trap?.note);

  const shiru = u12En.entries.find((e: any) => e.id === 'V472');
  assert.equal(shiru.guide.pos, 'verb-1');
  assert.equal(shiru.guide.conjugations.te, '知[し]って');
  assert.ok(shiru.guide.trap?.note);

  // Wave 4 spot-checks (N5 U13–U16) including audited EN fixes
  const hiku = u13En.entries.find((e: any) => e.id === 'V507');
  assert.equal(hiku.meaning, 'to pull');
  assert.equal(hiku.guide.conjugations.te, '引[ひ]いて');
  const kesu = u13En.entries.find((e: any) => e.id === 'V509');
  assert.equal(kesu.meaning, 'to turn off; to erase; to extinguish');

  const genkan = u14En.entries.find((e: any) => e.id === 'V522');
  assert.equal(genkan.meaning, 'entranceway; foyer (genkan)');
  const niwa = u14En.entries.find((e: any) => e.id === 'V525');
  assert.equal(niwa.meaning, 'garden; yard');

  const eWoKaku = u15En.entries.find((e: any) => e.id === 'V563');
  assert.equal(eWoKaku.guide.conjugations.te, '絵[え]を描[か]いて');
  const benkyouchuu = u15En.entries.find((e: any) => e.id === 'V589');
  assert.equal(benkyouchuu.meaning, 'currently studying; in the middle of studying');

  const mokuhyou = u16En.entries.find((e: any) => e.id === 'V603');
  assert.equal(mokuhyou.meaning, 'goal; target; objective');
  const dekiru = u16En.entries.find((e: any) => e.id === 'V636');
  assert.equal(dekiru.meaning, 'to be able to; can; to be ready / completed');
  assert.ok(dekiru.guide.trap?.note);

  // Wave 5 spot-checks (N5 U17–U20) including audited EN fixes
  const katakana = u17En.entries.find((e: any) => e.id === 'V657');
  assert.equal(katakana.meaning, 'katakana');
  const sakubun = u17En.entries.find((e: any) => e.id === 'V659');
  assert.equal(sakubun.meaning, 'composition; essay');

  const tsuki = u18En.entries.find((e: any) => e.id === 'V693');
  assert.equal(tsuki.meaning, 'moon');
  const chairo = u18En.entries.find((e: any) => e.id === 'V714');
  assert.equal(chairo.meaning, 'brown');

  const atama = u19En.entries.find((e: any) => e.id === 'V722');
  assert.equal(atama.meaning, 'head');
  const ashi = u19En.entries.find((e: any) => e.id === 'V733');
  assert.equal(ashi.meaning, 'foot; leg');
  const naoru = u19En.entries.find((e: any) => e.id === 'V753');
  assert.equal(naoru.guide.transitivity, 'intransitive');
  assert.equal(naoru.guide.pair.term, '治す');

  const kinyuu = u20En.entries.find((e: any) => e.id === 'V781');
  assert.equal(kinyuu.meaning, 'filling in (a form); entry');
  const aku = u20En.entries.find((e: any) => e.id === 'V797');
  assert.equal(aku.guide.transitivity, 'intransitive');
  assert.equal(aku.guide.pair.term, '開ける');
  const maniau = u20En.entries.find((e: any) => e.id === 'V799');
  assert.equal(maniau.meaning, 'to be on time; to make it in time');
  assert.ok(maniau.guide.trap?.note);

  // Wave 6 spot-checks (N4 U02–U05)
  const n4EnUnits = await loadVocabV2Units('n4', 'en');
  const n4U02 = n4EnUnits.find(u => u.unitId === 'U02')!;
  const n4U03 = n4EnUnits.find(u => u.unitId === 'U03')!;
  const n4U04 = n4EnUnits.find(u => u.unitId === 'U04')!;
  const n4U05 = n4EnUnits.find(u => u.unitId === 'U05')!;

  const kimeru = n4U02.entries.find((e: any) => e.id === 'V049');
  assert.equal(kimeru.guide.transitivity, 'transitive');
  assert.equal(kimeru.guide.pair.term, '決まる');
  const moushikomu = n4U02.entries.find((e: any) => e.id === 'V053');
  assert.equal(moushikomu.guide.conjugations.te, '申[もう]し込[こ]んで');
  const tsugou = n4U02.entries.find((e: any) => e.id === 'V070');
  assert.equal(tsugou.guide.conjugations.masu, '都合[つごう]がつきます');

  const machigai = n4U03.entries.find((e: any) => e.id === 'V089');
  assert.equal(machigai.guide.pos, 'noun');
  assert.ok(machigai.guide.trap?.note);
  const kikoeru = n4U03.entries.find((e: any) => e.id === 'V102');
  assert.equal(kikoeru.guide.transitivity, 'intransitive');
  assert.ok(kikoeru.guide.trap?.note);

  const tasukeru = n4U04.entries.find((e: any) => e.id === 'V107');
  assert.equal(tasukeru.guide.transitivity, 'transitive');
  assert.equal(tasukeru.guide.pair.term, '助かる');
  const okuruGift = n4U04.entries.find((e: any) => e.id === 'V118');
  assert.equal(okuruGift.meaning, 'to present as a gift; to give (a present/award)');
  const kiWoTsukeru = n4U04.entries.find((e: any) => e.id === 'V140');
  assert.equal(kiWoTsukeru.guide.conjugations.te, '気[き]をつけて');

  const shitagau = n4U05.entries.find((e: any) => e.id === 'V155');
  assert.equal(shitagau.guide.transitivity, 'intransitive');
  assert.ok(shitagau.guide.trap?.note);
  const riyou = n4U05.entries.find((e: any) => e.id === 'V168');
  assert.equal(riyou.guide.nuance?.[0]?.compareTerm, '使用[しよう]');
  const zettai = n4U05.entries.find((e: any) => e.id === 'V175');
  assert.ok(zettai.guide.trap?.note);

  // Wave 7 spot-checks (N4 U06–U09)
  const n4U06 = n4EnUnits.find(u => u.unitId === 'U06')!;
  const n4U07 = n4EnUnits.find(u => u.unitId === 'U07')!;
  const n4U08 = n4EnUnits.find(u => u.unitId === 'U08')!;
  const n4U09 = n4EnUnits.find(u => u.unitId === 'U09')!;

  const waribiki = n4U06.entries.find((e: any) => e.id === 'V182');
  assert.equal(waribiki.guide.nuance?.[0]?.compareTerm, '値引き');
  const sentaku = n4U06.entries.find((e: any) => e.id === 'V199');
  assert.equal(sentaku.guide.register, 'formal');
  assert.ok(sentaku.guide.trap?.note);

  const yamu = n4U07.entries.find((e: any) => e.id === 'V222');
  assert.equal(yamu.guide.pos, 'verb-1');
  assert.equal(yamu.guide.transitivity, 'intransitive');
  assert.ok(yamu.guide.trap?.note);
  const baai = n4U07.entries.find((e: any) => e.id === 'V244');
  assert.equal(baai.guide.pos, 'noun');

  const maniauN4 = n4U08.entries.find((e: any) => e.id === 'V250');
  assert.equal(maniauN4.guide.transitivity, 'intransitive');
  assert.ok(maniauN4.guide.trap?.note);
  const zannen = n4U08.entries.find((e: any) => e.id === 'V273');
  assert.equal(zannen.guide.pos, 'na-adj');
  assert.equal(zannen.guide.nuance?.[0]?.compareTerm, '後悔');

  const jikoku = n4U09.entries.find((e: any) => e.id === 'V290');
  assert.equal(jikoku.guide.nuance?.[0]?.compareTerm, '時間');
  const imadani = n4U09.entries.find((e: any) => e.id === 'V303');
  assert.equal(imadani.guide.pos, 'adverb');
  assert.ok(imadani.guide.trap?.note);
  const ijou = n4U09.entries.find((e: any) => e.id === 'V309');
  assert.ok(ijou.guide.trap?.note);

  // Wave 8 spot-checks (N4 U10–U13)
  const n4U10 = n4EnUnits.find(u => u.unitId === 'U10')!;
  const n4U11 = n4EnUnits.find(u => u.unitId === 'U11')!;
  const n4U12 = n4EnUnits.find(u => u.unitId === 'U12')!;
  const n4U13 = n4EnUnits.find(u => u.unitId === 'U13')!;

  const sei = n4U10.entries.find((e: any) => e.id === 'V322');
  assert.equal(sei.guide.pos, 'noun');
  assert.ok(sei.guide.trap?.note || sei.guide.nuance?.length);
  const fujuubun = n4U10.entries.find((e: any) => e.id === 'V340');
  assert.equal(fujuubun.guide.pos, 'na-adj');

  const ureshii = n4U11.entries.find((e: any) => e.id === 'V351');
  assert.equal(ureshii.guide.pos, 'i-adj');
  assert.ok(ureshii.guide.trap?.note);
  const hoshigaru = n4U11.entries.find((e: any) => e.id === 'V372');
  assert.equal(hoshigaru.guide.pos, 'verb-1');
  assert.ok(hoshigaru.guide.trap?.note);
  const negau = n4U11.entries.find((e: any) => e.id === 'V375');
  assert.equal(negau.guide.nuance?.[0]?.compareTerm, '祈る');

  const tsutaeru = n4U12.entries.find((e: any) => e.id === 'V395');
  assert.equal(tsutaeru.guide.pair?.term, '伝わる');
  assert.equal(tsutaeru.guide.pair?.role, 'transitive');
  const niteiru = n4U12.entries.find((e: any) => e.id === 'V402');
  assert.equal(niteiru.guide.conjugations?.masu, '似[に]ています');
  assert.ok(niteiru.guide.trap?.note);
  const tashika = n4U12.entries.find((e: any) => e.id === 'V409');
  assert.ok(tashika.guide.trap?.note);

  const sakunen = n4U13.entries.find((e: any) => e.id === 'V427');
  assert.equal(sakunen.guide.register, 'formal');
  assert.equal(sakunen.guide.nuance?.[0]?.compareTerm, '去年');
  const zenjitsu = n4U13.entries.find((e: any) => e.id === 'V437');
  assert.ok(zenjitsu.guide.trap?.note);
  const sotsugyou = n4U13.entries.find((e: any) => e.id === 'V449');
  assert.equal(sotsugyou.guide.pos, 'noun');
  assert.ok(sotsugyou.guide.trap?.note);
  const natsukashii = n4U13.entries.find((e: any) => e.id === 'V452');
  assert.equal(natsukashii.guide.nuance?.[0]?.compareTerm, '久しぶり');

  // Wave 9 spot-checks (N4 U14–U17)
  const n4U14 = n4EnUnits.find(u => u.unitId === 'U14')!;
  const n4U15 = n4EnUnits.find(u => u.unitId === 'U15')!;
  const n4U16 = n4EnUnits.find(u => u.unitId === 'U16')!;
  const n4U17 = n4EnUnits.find(u => u.unitId === 'U17')!;

  const shuppatsu = n4U14.entries.find((e: any) => e.id === 'V456');
  assert.equal(shuppatsu.guide.pos, 'noun');
  assert.equal(shuppatsu.guide.nuance?.[0]?.compareTerm, '出かける');
  const norikaeru = n4U14.entries.find((e: any) => e.id === 'V460');
  assert.equal(norikaeru.guide.pos, 'verb-2');

  const katazukeru = n4U15.entries.find((e: any) => e.id === 'V491');
  assert.equal(katazukeru.guide.pair?.term, '片付く');
  assert.equal(katazukeru.guide.pair?.role, 'intransitive');
  const kagi = n4U15.entries.find((e: any) => e.id === 'V523');
  assert.ok(kagi.guide.trap?.note);
  const junbiSuru = n4U15.entries.find((e: any) => e.id === 'V525');
  assert.equal(junbiSuru.guide.pos, 'verb-3');

  const sansei = n4U16.entries.find((e: any) => e.id === 'V527');
  assert.equal(sansei.guide.pos, 'noun');
  assert.ok(sansei.guide.trap?.note);
  const tsuujiru = n4U16.entries.find((e: any) => e.id === 'V549');
  assert.equal(tsuujiru.guide.transitivity, 'intransitive');
  assert.ok(tsuujiru.guide.trap?.note);

  const dorobou = n4U17.entries.find((e: any) => e.id === 'V564');
  assert.ok(dorobou.guide.trap?.note);
  const nazukeru = n4U17.entries.find((e: any) => e.id === 'V569');
  assert.equal(nazukeru.guide.pos, 'verb-2');
  assert.ok(nazukeru.guide.trap?.note);
  const tateru = n4U17.entries.find((e: any) => e.id === 'V579');
  assert.equal(tateru.guide.pair?.term, '建つ');
  assert.equal(tateru.guide.pair?.role, 'intransitive');

  // Wave 10 spot-checks (N4 U18–U20 — final wave, 100% N5+N4 authored)
  const n4U18 = n4EnUnits.find(u => u.unitId === 'U18')!;
  const n4U19 = n4EnUnits.find(u => u.unitId === 'U19')!;
  const n4U20 = n4EnUnits.find(u => u.unitId === 'U20')!;

  const sodateru = n4U18.entries.find((e: any) => e.id === 'V603');
  assert.equal(sodateru.guide.pair?.term, '育つ');
  assert.equal(sodateru.guide.pair?.role, 'intransitive');
  const saboru = n4U18.entries.find((e: any) => e.id === 'V617');
  assert.equal(saboru.guide.pos, 'verb-1');
  assert.equal(saboru.guide.conjugations?.te, 'さぼって');
  assert.ok(saboru.guide.trap?.note);
  const sewaWoSuru = n4U18.entries.find((e: any) => e.id === 'V629');
  assert.equal(sewaWoSuru.guide.pos, 'verb-3');
  assert.equal(sewaWoSuru.guide.conjugations?.masu, '世話[せわ]をします');

  const haiken = n4U19.entries.find((e: any) => e.id === 'V650');
  assert.equal(haiken.guide.pos, 'noun');
  assert.equal(haiken.guide.conjugations, undefined);
  assert.ok(haiken.guide.trap?.note);
  const irassharu = n4U19.entries.find((e: any) => e.id === 'V657');
  assert.equal(irassharu.guide.conjugations?.masu, 'いらっしゃいます');
  assert.ok(irassharu.guide.trap?.note);
  const gozonji = n4U19.entries.find((e: any) => e.id === 'V661');
  assert.equal(gozonji.guide.pos, 'noun');
  assert.ok(gozonji.guide.trap?.note);

  const kaijou = n4U20.entries.find((e: any) => e.id === 'V674');
  assert.ok(kaijou.guide.trap?.note);
  const enki = n4U20.entries.find((e: any) => e.id === 'V687');
  assert.equal(enki.guide.nuance?.[0]?.compareTerm, '中止');
  const saikai = n4U20.entries.find((e: any) => e.id === 'V689');
  assert.ok(saikai.guide.trap?.note);
  const torikeshi = n4U20.entries.find((e: any) => e.id === 'V700');
  assert.equal(torikeshi.guide.pos, 'noun');

  // Verify every guide.pair across all N5 + N4 units has a valid role required by LearnService Zod schema
  for (const unit of [...enUnits, ...n4EnUnits]) {
    for (const entry of unit.entries as any[]) {
      if (entry.guide?.pair) {
        assert.ok(
          entry.guide.pair.role === 'intransitive' || entry.guide.pair.role === 'transitive',
          `Missing or invalid pair.role on ${unit.unitId}/${entry.id}`
        );
      }
    }
  }
});
