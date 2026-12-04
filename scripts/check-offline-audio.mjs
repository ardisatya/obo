import { open, readFile } from 'node:fs/promises';
import path from 'node:path';

async function checkMp3File(filePath) {
  let handle;
  try {
    handle = await open(filePath, 'r');
    const stat = await handle.stat();
    if (stat.size < 256) return { ok: false, reason: `size=${stat.size}B` };
    const head = Buffer.alloc(4);
    await handle.read(head, 0, 4, 0);
    const hasId3 = head[0] === 0x49 && head[1] === 0x44 && head[2] === 0x33;
    const hasSync = head[0] === 0xff && (head[1] & 0xe0) === 0xe0;
    if (!hasId3 && !hasSync) return { ok: false, reason: 'invalid MP3 header' };
    return { ok: true, size: stat.size };
  } catch (err) {
    return { ok: false, reason: err?.code === 'ENOENT' ? 'missing' : String(err?.message || err) };
  } finally {
    await handle?.close().catch(() => {});
  }
}

async function auditCategory(label, files) {
  let ok = 0;
  let missing = 0;
  let corrupt = 0;
  let totalBytes = 0;
  const samples = [];
  for (const file of files) {
    const res = await checkMp3File(file);
    if (res.ok) {
      ok++;
      totalBytes += res.size;
    } else if (res.reason === 'missing') {
      missing++;
      if (samples.length < 5) samples.push(`missing: ${path.relative(process.cwd(), file)}`);
    } else {
      corrupt++;
      if (samples.length < 5) samples.push(`corrupt (${res.reason}): ${path.relative(process.cwd(), file)}`);
    }
  }
  const pct = files.length ? ((ok / files.length) * 100).toFixed(1) : '100.0';
  const mb = (totalBytes / (1024 * 1024)).toFixed(1);
  console.log(`${label.padEnd(28)} ${String(ok).padStart(4)}/${String(files.length).padEnd(4)} (${pct.padStart(5)}%) · ${mb.padStart(5)} MB · missing=${missing} corrupt=${corrupt}`);
  for (const s of samples) console.log(`  - ${s}`);
  return { total: files.length, ok, missing, corrupt, totalBytes };
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const includeVocab = !args.has('--grammar-only');
  const strict = args.has('--strict');
  let totalMissing = 0;
  let totalCorrupt = 0;

  for (const level of ['n5', 'n4']) {
    const course = JSON.parse(await readFile(path.resolve(`.obo-preview/learn/${level}.json`), 'utf8'));
    const grammarFiles = [];
    const labFiles = [];

    for (const obj of course.objectives) {
      const guide = obj.teaching?.guide;
      if (!guide) continue;
      const baseDir = path.resolve(`resources/learn/grammar/audio/${level}/${obj.id}`);
      (guide.formation.qa || []).forEach((_, idx) => grammarFiles.push(path.join(baseDir, `qa-${idx}.mp3`)));
      grammarFiles.push(path.join(baseDir, 'sentence.mp3'));
      (guide.examples.dialogue.turns || []).forEach((_, idx) => grammarFiles.push(path.join(baseDir, `dialogue-${idx}.mp3`)));
      grammarFiles.push(path.join(baseDir, 'reading.mp3'));
      grammarFiles.push(path.join(baseDir, 'reminder.mp3'));
    }

    const unitMap = new Map(course.units.map(u => [u.id, u]));
    for (const [unitId, deck] of Object.entries(course.shunkan || {})) {
      for (const card of deck.cards || []) {
        labFiles.push(path.resolve(`resources/learn/grammar/audio/${level}/${card.objectiveId}/shunkan-${card.id.toLowerCase()}.mp3`));
      }
      const firstObj = unitMap.get(unitId)?.objectiveIds?.[0];
      if (firstObj && course.scenarios?.[unitId]) {
        labFiles.push(path.resolve(`resources/learn/grammar/audio/${level}/${firstObj}/scenario-in-${unitId.toLowerCase()}.mp3`));
        labFiles.push(path.resolve(`resources/learn/grammar/audio/${level}/${firstObj}/scenario-model-${unitId.toLowerCase()}.mp3`));
      }
    }

    const gRes = await auditCategory(`${level.toUpperCase()} Grammar`, grammarFiles);
    const lRes = await auditCategory(`${level.toUpperCase()} Shunkan + Scenario`, labFiles);
    totalMissing += gRes.missing + lRes.missing;
    totalCorrupt += gRes.corrupt + lRes.corrupt;
  }

  if (includeVocab) {
    for (const level of ['n5', 'n4']) {
      let raw;
      try {
        raw = await readFile(path.resolve(`.obo-preview/learn/${level}-lexicon.json`), 'utf8');
      } catch {
        raw = await readFile(path.resolve(`resources/learn/${level}-lexicon.json`), 'utf8');
      }
      const lexicon = JSON.parse(raw);
      const vocabFiles = [];
      for (const item of lexicon.items.filter(i => i.track === 'vocabulary')) {
        const dir = path.resolve(`resources/learn/vocabulary/audio/${level}/${item.id}`);
        vocabFiles.push(path.join(dir, 'term.mp3'));
        (item.examples || []).forEach((_, idx) => vocabFiles.push(path.join(dir, `ex-${idx}.mp3`)));
      }
      const vRes = await auditCategory(`${level.toUpperCase()} Vocabulary`, vocabFiles);
      totalMissing += vRes.missing;
      totalCorrupt += vRes.corrupt;
    }
  }

  if (totalCorrupt > 0) {
    console.error(`Audit FAILED: ditemukan ${totalCorrupt} file MP3 korup.`);
    process.exit(1);
  }
  if (strict && totalMissing > 0) {
    console.error(`Audit FAILED (strict): masih ada ${totalMissing} file MP3 yang belum dibuat.`);
    process.exit(1);
  }
}

await main();
