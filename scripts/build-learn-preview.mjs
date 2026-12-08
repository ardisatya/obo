import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { attachGrammarV3Guides } from './grammar-v3.mjs';
import { attachVocabularyV2 } from './vocabulary-v2.mjs';
import { buildN3 } from './build-n3.mjs';

/** Local preview output; stages bundled resources and compiles JLPT N3 + Grammar v3 / Vocab v2. */
export async function buildLearnPreview(outputRoot = '.obo-preview') {
  const srcDir = path.resolve('resources/learn');
  const destDir = path.resolve(outputRoot, 'learn');
  await mkdir(destDir, { recursive: true });

  if (fsSync.existsSync(srcDir)) {
    const entries = await readdir(srcDir);
    await Promise.all(
      entries
        .filter((name) => name.endsWith('.json'))
        .map((name) => copyFile(path.join(srcDir, name), path.join(destDir, name)))
    );
  }

  let n5AttachedId = 0;
  let n5VocabId = 0;
  const n5Path = path.join(destDir, 'n5.json');
  if (fsSync.existsSync(n5Path)) {
    try {
      const n5Course = JSON.parse(await readFile(n5Path, 'utf8'));
      const { course: withV3, attached } = await attachGrammarV3Guides(n5Course, 'id');
      n5AttachedId = attached;
      await writeFile(n5Path, JSON.stringify(withV3));
      const n5LexPath = path.join(destDir, 'n5-lexicon.json');
      if (fsSync.existsSync(n5LexPath)) {
        const lex = JSON.parse(await readFile(n5LexPath, 'utf8'));
        const { resource: withV2, attached: v2Count } = await attachVocabularyV2(lex, withV3, 'n5', 'id');
        n5VocabId = v2Count;
        await writeFile(n5LexPath, JSON.stringify(withV2));
      }
    } catch {
      // Keep bundled N5 JSON as-is if optional v3/v2 enrichment scripts encounter partial content
    }
  }

  const n3Stats = await buildN3(outputRoot);
  console.log(
    `Pratinjau lokal Learn siap: N5 (grammar-v3: ${n5AttachedId}, vocab-v2: ${n5VocabId}), N3 (${n3Stats.units} unit, ${n3Stats.objectives} grammar, ${n3Stats.vocabCount} kosakata, ${n3Stats.kanjiCount} kanji, ${n3Stats.reviews} review) -> ${destDir}`
  );
  return destDir;
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  await buildLearnPreview();
}
