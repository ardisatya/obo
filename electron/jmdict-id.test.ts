import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import {
  alignIndonesianToJmdict,
  buildOmwJaToIdMap,
  buildYomitanV3Zip,
  deriveDeinflectRules,
  extractFromIdWiktionaryLine,
  extractIndonesianTranslationsFromJaLine,
  pairKey,
  validateTranslatedBatch,
  type JmdictIdPack,
  type RawJmdictWord,
} from './jmdict-id-core';
import { findMatches, parseDictionary } from './dictionary';

test('deriveDeinflectRules maps JMdict POS tags to Obo/Yomitan deinflection rules', () => {
  assert.equal(deriveDeinflectRules(['v1', 'vt']), 'v1');
  assert.equal(deriveDeinflectRules(['v5m', 'vt']), 'v5');
  assert.equal(deriveDeinflectRules(['v5k-s', 'vi']), 'v5k-s v5');
  assert.equal(deriveDeinflectRules(['n', 'vs']), 'vs');
  assert.equal(deriveDeinflectRules(['vk']), 'vk');
  assert.equal(deriveDeinflectRules(['adj-i']), 'adj-i');
  assert.equal(deriveDeinflectRules(['n', 'adv']), '');
});

test('extractFromIdWiktionaryLine and extractIndonesianTranslationsFromJaLine extract clean glosses', () => {
  const idEntry = extractFromIdWiktionaryLine({
    lang_code: 'ja',
    word: '食べる',
    forms: [{ form: 'たべる' }],
    senses: [{ glosses: ['1. makan', 'menyantap (bahasa Indonesia)'] }],
  });
  assert.ok(idEntry);
  assert.equal(idEntry.word, '食べる');
  assert.deepEqual(idEntry.readings, ['たべる']);
  assert.deepEqual(idEntry.glosses, ['makan', 'menyantap']);

  const jaEntry = extractIndonesianTranslationsFromJaLine({
    lang_code: 'ja',
    word: '図書館',
    translations: [
      { lang_code: 'en', word: 'library' },
      { lang_code: 'id', word: 'perpustakaan' },
    ],
  });
  assert.ok(jaEntry);
  assert.equal(jaEntry.word, '図書館');
  assert.deepEqual(jaEntry.glosses, ['perpustakaan']);
});

test('buildOmwJaToIdMap joins Japanese WordNet and Wordnet Bahasa Indonesia by synset + POS', () => {
  const jpnTab = [
    '# Japanese Wordnet',
    '00001740-a\tjpn:lemma\t可能',
    '00001740-v\tjpn:lemma\t呼吸+する',
    '00002000-n\tjpn:lemma\t図書館',
  ].join('\n');
  const indTab = [
    '# Wordnet Bahasa',
    '00001740-a\tind:lemma\tmungkin',
    '00001740-a\tind:lemma\tdapat_dilakukan',
    '00001740-v\tind:lemma\tbernapas',
    '00002000-n\tind:lemma\tperpustakaan',
  ].join('\n');

  const map = buildOmwJaToIdMap(jpnTab, indTab);
  assert.deepEqual(map.get('可能::a'), ['mungkin', 'dapat dilakukan']);
  assert.deepEqual(map.get('呼吸する::v'), ['bernapas']);
  assert.deepEqual(map.get('図書館::n'), ['perpustakaan']);
  assert.equal(map.get('図書館::v'), undefined);
});

test('alignIndonesianToJmdict respects source priority, protects homophones, and sorts pending common-first', () => {
  const words: RawJmdictWord[] = [
    {
      id: '1358280',
      kanji: [{ text: '食べる', common: true }],
      kana: [{ text: 'たべる', common: true }],
      sense: [{ partOfSpeech: ['v1', 'vt'], gloss: [{ lang: 'eng', text: 'to eat' }] }],
    },
    {
      id: '1578850',
      kanji: [{ text: '行く', common: true }],
      kana: [{ text: 'いく', common: true }],
      sense: [{ partOfSpeech: ['v5k-s', 'vi'], gloss: [{ lang: 'eng', text: 'to go' }] }],
    },
    {
      id: '1285460',
      kanji: [{ text: '高い', common: true }],
      kana: [{ text: 'たかい', common: true }],
      sense: [{ partOfSpeech: ['adj-i'], gloss: [{ lang: 'eng', text: 'high' }, { lang: 'eng', text: 'expensive' }] }],
    },
    {
      id: '9000001',
      kanji: [{ text: '稀語', common: false }],
      kana: [{ text: 'まれご', common: false }],
      sense: [{ partOfSpeech: ['n'], gloss: [{ lang: 'eng', text: 'rare word' }] }],
    },
    {
      id: '9000002',
      kanji: [{ text: '一般語', common: true }],
      kana: [{ text: 'いっぱんご', common: true }],
      sense: [{ partOfSpeech: ['n'], gloss: [{ lang: 'eng', text: 'common word' }] }],
    },
  ];

  const omw = new Map<string, string[]>([['高い::a', ['tinggi', 'mahal']]]);

  const { pack, pending } = alignIndonesianToJmdict(
    words,
    {
      aiCheckpoints: new Map([['1578850', ['pergi', 'berangkat']]]),
      oboLexiconByPair: new Map([[pairKey('食べる', 'たべる'), ['makan']]]),
      oboLexiconByWord: new Map([['食べる', ['makan']]]),
      wiktionaryIdByPair: new Map(),
      wiktionaryIdByWord: new Map(),
      wiktionaryJaByWord: new Map(),
      wordnetOmwByWordPos: omw,
    },
    { version: 'test-v1', jmdictVersion: '3.6.2' }
  );

  assert.equal(pack.stats.totalJmdictEntries, 5);
  assert.equal(pack.stats.indonesianCoveredEntries, 3);
  assert.equal(pack.stats.bySource['obo-lexicon'], 1);
  assert.equal(pack.stats.bySource['ai-batch'], 1);
  assert.equal(pack.stats.bySource['wordnet-omw'], 1);

  // Pending queue must put common words first
  assert.equal(pending.length, 2);
  assert.equal(pending[0].id, '9000002');
  assert.equal(pending[1].id, '9000001');

  // Round-trip Yomitan v3 ZIP compilation + Obo parseDictionary + deinflection lookup!
  const zipBytes = buildYomitanV3Zip(pack);
  const parsed = parseDictionary(zipBytes);
  assert.equal(parsed.name, 'Obo JMdict–ID (Jepang–Indonesia)');
  assert.equal(parsed.entries.length, 3);

  const eatMatches = findMatches('食べていました', 0, parsed.entries);
  assert.ok(eatMatches.some((m) => m.term === '食べる' && m.gloss.includes('makan')));

  const goMatches = findMatches('行かなかった', 0, parsed.entries);
  assert.ok(goMatches.some((m) => m.term === '行く' && m.gloss.includes('pergi')));

  const highMatches = findMatches('高かった', 0, parsed.entries);
  assert.ok(highMatches.some((m) => m.term === '高い' && m.gloss.includes('tinggi')));
});

test('validateTranslatedBatch rejects unknown IDs and untranslated multi-word English copies', () => {
  const requested = [
    { id: '100', kanji: ['食べる'], kana: ['たべる'], common: true, pos: ['v1'], enGloss: ['to eat food'] },
    { id: '200', kanji: ['本'], kana: ['ほん'], common: true, pos: ['n'], enGloss: ['bound book'] },
  ];
  const accepted = validateTranslatedBatch(requested, [
    { id: '100', gloss: ['to eat food', 'makan', 'menyantap'] },
    { id: '200', gloss: ['bound book'] }, // verbatim English only -> rejected
    { id: '999', gloss: ['hallucinated'] }, // unknown ID -> rejected
  ]);
  assert.equal(accepted.length, 1);
  assert.equal(accepted[0].id, '100');
  assert.deepEqual(accepted[0].gloss, ['makan', 'menyantap']);
});

test('built JMdict-ID pack and Yomitan v3 ZIP artifacts are present and valid', () => {
  const root = process.cwd();
  const gzPath = path.join(root, 'resources', 'jmdict-id.json.gz');
  const zipPath = path.join(root, 'resources', 'jmdict-id-yomitan-v3.zip');
  assert.ok(fs.existsSync(gzPath), 'resources/jmdict-id.json.gz should exist');
  assert.ok(fs.existsSync(zipPath), 'resources/jmdict-id-yomitan-v3.zip should exist');

  const pack = JSON.parse(zlib.gunzipSync(fs.readFileSync(gzPath)).toString('utf8')) as JmdictIdPack;
  assert.ok(pack.stats.totalJmdictEntries > 200000, 'should anchor to full JMdict (~219k entries)');
  assert.ok(pack.stats.indonesianCoveredEntries > 30000, 'should have >30k Indonesian-covered entries');
  assert.ok(pack.stats.commonCoveragePercent > 50, 'should cover >50% of common JMdict entries');

  const parsed = parseDictionary(fs.readFileSync(zipPath));
  assert.ok(parsed.entries.length > 35000, 'Yomitan v3 ZIP should contain >35k indexed rows');

  const eatHit = findMatches('食べていました', 0, parsed.entries.filter((e) => e.term === '食べる'));
  assert.ok(eatHit.length > 0 && eatHit[0].gloss.includes('makan'));
});
