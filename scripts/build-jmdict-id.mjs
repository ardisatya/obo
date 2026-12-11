import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import {
  alignIndonesianToJmdict,
  buildOmwJaToIdMap,
  buildYomitanV3Zip,
  extractFromIdWiktionaryLine,
  extractIndonesianTranslationsFromJaLine,
  pairKey,
} from '../electron/jmdict-id-core.ts';
import { appendCheckpoints, loadCheckpoints, translateJmdictBatch } from '../electron/jmdict-id-translator.ts';

const ROOT = process.cwd();
const CACHE_DIR = path.join(ROOT, '.obo-data', 'dict-cache');
const RESOURCES_DIR = path.join(ROOT, 'resources');
const CHECKPOINT_FILE = path.join(ROOT, '.obo-data', 'jmdict-id-checkpoints.jsonl');
const OUTPUT_GZ = path.join(RESOURCES_DIR, 'jmdict-id.json.gz');
const OUTPUT_STATS = path.join(RESOURCES_DIR, 'jmdict-id-stats.json');
const OUTPUT_YOMITAN = path.join(RESOURCES_DIR, 'jmdict-id-yomitan-v3.zip');
const PENDING_FILE = path.join(CACHE_DIR, 'jmdict-id-pending.json.gz');

const KAIKKI_ID_URL = 'https://kaikki.org/dictionary/downloads/id/id-extract.jsonl.gz';
const KAIKKI_JA_URL = 'https://kaikki.org/dictionary/downloads/ja/ja-extract.jsonl.gz';
const OMW_JPN_URL = 'https://raw.githubusercontent.com/omwn/omw-data/main/wns/jpn/wn-data-jpn.tab';
const OMW_IND_URL = 'https://raw.githubusercontent.com/omwn/omw-data/main/wns/msa/wn-data-ind.tab';
const JMDICT_RELEASE_API = 'https://api.github.com/repos/scriptin/jmdict-simplified/releases/latest';

function parseArgs(argv) {
  const args = {
    bootstrap: true,
    translate: false,
    exportOnly: false,
    skipJaWiktionary: false,
    limit: 100,
    batchSize: 40,
    provider: 'auto',
  };
  for (const raw of argv) {
    if (raw === '--translate') args.translate = true;
    else if (raw === '--export-only') args.exportOnly = true;
    else if (raw === '--skip-ja-wiktionary') args.skipJaWiktionary = true;
    else if (raw.startsWith('--limit=')) args.limit = Math.max(1, Number(raw.slice(8)) || 100);
    else if (raw.startsWith('--batch-size=')) args.batchSize = Math.max(5, Math.min(80, Number(raw.slice(13)) || 40));
    else if (raw.startsWith('--provider=')) args.provider = raw.slice(11);
  }
  return args;
}

async function downloadFile(url, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  if (fs.existsSync(dest) && fs.statSync(dest).size > 1024) {
    console.log(`  [cache] ${path.basename(dest)} (${(fs.statSync(dest).size / 1048576).toFixed(1)} MB)`);
    return;
  }
  console.log(`  [download] ${url}`);
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Obo-JMdict-ID-Builder/1.0' },
  });
  if (!res.ok || !res.body) {
    throw new Error(`Failed downloading ${url}: HTTP ${res.status}`);
  }
  const tmp = `${dest}.part`;
  const fileStream = fs.createWriteStream(tmp);
  const reader = res.body.getReader();
  let bytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    fileStream.write(Buffer.from(value));
    bytes += value.byteLength;
  }
  await new Promise((resolve, reject) => {
    fileStream.on('finish', resolve);
    fileStream.on('error', reject);
    fileStream.end();
  });
  fs.renameSync(tmp, dest);
  console.log(`  [saved] ${path.basename(dest)} (${(bytes / 1048576).toFixed(1)} MB)`);
}

async function ensureJmdictJson() {
  const cachedJson = path.join(CACHE_DIR, 'jmdict-eng.json');
  const versionMetaFile = path.join(CACHE_DIR, 'jmdict-meta.json');
  if (fs.existsSync(cachedJson) && fs.statSync(cachedJson).size > 10_000_000) {
    const meta = fs.existsSync(versionMetaFile) ? JSON.parse(fs.readFileSync(versionMetaFile, 'utf8')) : { version: 'jmdict-simplified' };
    console.log(`  [cache] jmdict-eng.json (${(fs.statSync(cachedJson).size / 1048576).toFixed(1)} MB, ${meta.version})`);
    return { file: cachedJson, version: meta.version };
  }

  console.log('Fetching latest scriptin/jmdict-simplified release metadata...');
  const relRes = await fetch(JMDICT_RELEASE_API, {
    headers: { 'User-Agent': 'Obo-JMdict-ID-Builder/1.0', Accept: 'application/vnd.github+json' },
  });
  if (!relRes.ok) throw new Error(`GitHub release lookup failed: HTTP ${relRes.status}`);
  const release = await relRes.json();
  const asset = (release.assets || []).find(
    (a) => /^jmdict-eng-\d.*\.json\.tgz$/i.test(a.name) && !/common/i.test(a.name)
  );
  if (!asset) throw new Error('Could not find jmdict-eng-*.json.tgz asset in latest release.');

  const tgzPath = path.join(CACHE_DIR, asset.name);
  await downloadFile(asset.browser_download_url, tgzPath);

  const extractDir = path.join(CACHE_DIR, 'jmdict-extract');
  fs.mkdirSync(extractDir, { recursive: true });
  execFileSync('tar', ['-xzf', tgzPath, '-C', extractDir]);
  const extracted = fs.readdirSync(extractDir).find((f) => f.endsWith('.json'));
  if (!extracted) throw new Error('No JSON file extracted from jmdict archive.');
  fs.renameSync(path.join(extractDir, extracted), cachedJson);
  fs.rmSync(extractDir, { recursive: true, force: true });

  const version = String(release.tag_name || asset.name);
  fs.writeFileSync(versionMetaFile, JSON.stringify({ version, asset: asset.name, url: asset.browser_download_url }, null, 2));
  console.log(`  [ready] jmdict-eng.json (${version})`);
  return { file: cachedJson, version };
}

function addMapEntry(map, key, glosses) {
  if (!key || !glosses.length) return;
  const existing = map.get(key);
  if (existing) existing.push(...glosses);
  else map.set(key, [...glosses]);
}

async function streamJsonlGz(filePath, onObject) {
  if (!fs.existsSync(filePath)) return 0;
  const gunzip = zlib.createGunzip();
  const stream = fs.createReadStream(filePath).pipe(gunzip);
  const rl = readline.createInterface({ input: stream, crlfDelay: Infinity });
  let count = 0;
  for await (const line of rl) {
    if (!line.trim()) continue;
    try {
      const obj = JSON.parse(line);
      onObject(obj);
      count++;
    } catch {
      // skip malformed line
    }
  }
  return count;
}

function loadOboLexiconMaps() {
  const byPair = new Map();
  const byWord = new Map();
  const dirs = [path.join(ROOT, '.obo-preview', 'learn'), path.join(ROOT, 'resources', 'learn')];
  for (const dir of dirs) {
    for (const file of ['n5-lexicon.json', 'n4-lexicon.json', 'n3-lexicon.json']) {
      const full = path.join(dir, file);
      if (!fs.existsSync(full)) continue;
      try {
        const lex = JSON.parse(fs.readFileSync(full, 'utf8'));
        for (const item of lex.items || []) {
          if (!item?.term) continue;
          const meaning = Array.isArray(item.meaning) ? item.meaning : [String(item.meaning || '')];
          const reading = String(item.reading || item.term).trim();
          addMapEntry(byPair, pairKey(item.term, reading), meaning);
          addMapEntry(byWord, item.term, meaning);
        }
      } catch {
        // ignore unreadable lexicon file
      }
    }
  }
  return { byPair, byWord };
}

async function buildPack(args) {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.mkdirSync(RESOURCES_DIR, { recursive: true });

  const { file: jmdictFile, version: jmdictVersion } = await ensureJmdictJson();
  const idWikPath = path.join(CACHE_DIR, 'id-extract.jsonl.gz');
  const jaWikPath = path.join(CACHE_DIR, 'ja-extract.jsonl.gz');
  const omwJpnPath = path.join(CACHE_DIR, 'wn-data-jpn.tab');
  const omwIndPath = path.join(CACHE_DIR, 'wn-data-ind.tab');

  await downloadFile(KAIKKI_ID_URL, idWikPath);
  if (!args.skipJaWiktionary) {
    await downloadFile(KAIKKI_JA_URL, jaWikPath);
  }
  await downloadFile(OMW_JPN_URL, omwJpnPath);
  await downloadFile(OMW_IND_URL, omwIndPath);

  console.log('Parsing Indonesian Wiktionary (id-extract.jsonl.gz)...');
  const wiktionaryIdByPair = new Map();
  const wiktionaryIdByWord = new Map();
  let idJaCount = 0;
  await streamJsonlGz(idWikPath, (obj) => {
    const cand = extractFromIdWiktionaryLine(obj);
    if (!cand) return;
    idJaCount++;
    addMapEntry(wiktionaryIdByWord, cand.word, cand.glosses);
    for (const r of cand.readings) {
      addMapEntry(wiktionaryIdByPair, pairKey(cand.word, r), cand.glosses);
    }
  });
  console.log(`  -> extracted ${idJaCount} Japanese entries from idwiktionary`);

  const wiktionaryJaByWord = new Map();
  if (!args.skipJaWiktionary && fs.existsSync(jaWikPath)) {
    console.log('Parsing Japanese Wiktionary Indonesian translations (ja-extract.jsonl.gz)...');
    let jaTransCount = 0;
    await streamJsonlGz(jaWikPath, (obj) => {
      const cand = extractIndonesianTranslationsFromJaLine(obj);
      if (!cand) return;
      jaTransCount++;
      addMapEntry(wiktionaryJaByWord, cand.word, cand.glosses);
    });
    console.log(`  -> extracted ${jaTransCount} Japanese→Indonesian translation entries from jawiktionary`);
  }

  console.log('Aligning Open Multilingual Wordnet (Japanese WordNet × Wordnet Bahasa Indonesia)...');
  const wordnetOmwByWordPos = buildOmwJaToIdMap(
    fs.readFileSync(omwJpnPath, 'utf8'),
    fs.readFileSync(omwIndPath, 'utf8')
  );
  console.log(`  -> extracted ${wordnetOmwByWordPos.size.toLocaleString()} POS-aligned JP→ID WordNet synset pairs`);

  const oboLex = loadOboLexiconMaps();
  const aiCheckpoints = loadCheckpoints(CHECKPOINT_FILE);
  console.log(`  -> loaded ${oboLex.byWord.size} Obo lexicon terms & ${aiCheckpoints.size} AI checkpoint entries`);

  console.log('Loading full JMdict corpus & aligning Indonesian definitions...');
  const jmdictRaw = JSON.parse(fs.readFileSync(jmdictFile, 'utf8'));
  const words = Array.isArray(jmdictRaw?.words) ? jmdictRaw.words : [];

  const version = `obo-jmdict-id-${new Date().toISOString().slice(0, 10)}`;
  const { pack, pending } = alignIndonesianToJmdict(
    words,
    {
      aiCheckpoints,
      oboLexiconByPair: oboLex.byPair,
      oboLexiconByWord: oboLex.byWord,
      wiktionaryIdByPair,
      wiktionaryIdByWord,
      wiktionaryJaByWord,
      wordnetOmwByWordPos,
    },
    { version, jmdictVersion }
  );

  // Write compressed JMdict-ID pack + stats + Yomitan v3 ZIP + pending queue
  const gzBuf = zlib.gzipSync(Buffer.from(JSON.stringify(pack), 'utf8'), { level: 9 });
  fs.writeFileSync(OUTPUT_GZ, gzBuf);
  fs.writeFileSync(OUTPUT_STATS, JSON.stringify(pack.stats, null, 2));

  const pendingGz = zlib.gzipSync(Buffer.from(JSON.stringify(pending), 'utf8'), { level: 6 });
  fs.writeFileSync(PENDING_FILE, pendingGz);

  console.log('Compiling Yomitan v3 ZIP package...');
  const yomitanZip = buildYomitanV3Zip(pack);
  fs.writeFileSync(OUTPUT_YOMITAN, Buffer.from(yomitanZip));

  console.log('\n=== JMdict-ID Build Summary ===');
  console.log(`Total JMdict entries    : ${pack.stats.totalJmdictEntries.toLocaleString()}`);
  console.log(`Common JMdict entries   : ${pack.stats.commonJmdictEntries.toLocaleString()}`);
  console.log(`Indonesian covered      : ${pack.stats.indonesianCoveredEntries.toLocaleString()} (${pack.stats.coveragePercent}%)`);
  console.log(`Common covered          : ${pack.stats.commonCoveredEntries.toLocaleString()} (${pack.stats.commonCoveragePercent}%)`);
  console.log(`By source               :`, pack.stats.bySource);
  console.log(`Built-in GZ size        : ${(gzBuf.length / 1048576).toFixed(2)} MB -> ${path.relative(ROOT, OUTPUT_GZ)}`);
  console.log(`Yomitan v3 ZIP size     : ${(yomitanZip.length / 1048576).toFixed(2)} MB -> ${path.relative(ROOT, OUTPUT_YOMITAN)}`);
  return { pack, pending };
}

async function runTranslationBatches(args, pending) {
  const queue = pending.slice(0, args.limit);
  console.log(`\nRunning resumable AI batch translation for ${queue.length} entries (batchSize=${args.batchSize}, provider=${args.provider})...`);
  let totalAdded = 0;
  for (let i = 0; i < queue.length; i += args.batchSize) {
    const slice = queue.slice(i, i + args.batchSize);
    const res = await translateJmdictBatch({
      items: slice,
      provider: args.provider,
    });
    appendCheckpoints(CHECKPOINT_FILE, res.records);
    totalAdded += res.records.length;
    console.log(
      `  [batch ${Math.floor(i / args.batchSize) + 1}] +${res.records.length}/${slice.length} accepted (${res.providerUsed}:${res.modelUsed})`
    );
  }
  console.log(`AI batch translation finished: +${totalAdded} entries saved to checkpoint.`);
  return totalAdded;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.exportOnly) {
    if (!fs.existsSync(OUTPUT_GZ)) throw new Error('resources/jmdict-id.json.gz not found.');
    const pack = JSON.parse(zlib.gunzipSync(fs.readFileSync(OUTPUT_GZ)).toString('utf8'));
    const yomitanZip = buildYomitanV3Zip(pack);
    fs.writeFileSync(OUTPUT_YOMITAN, Buffer.from(yomitanZip));
    console.log(`Exported Yomitan v3 ZIP (${(yomitanZip.length / 1048576).toFixed(2)} MB).`);
    return;
  }

  const { pending } = await buildPack(args);
  if (args.translate && pending.length > 0) {
    const added = await runTranslationBatches(args, pending);
    if (added > 0) {
      await buildPack(args);
    }
  }
}

main().catch((err) => {
  console.error('build-jmdict-id failed:', err);
  process.exit(1);
});
