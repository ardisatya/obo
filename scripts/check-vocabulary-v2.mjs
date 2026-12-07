import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { loadVocabV2Units } from '../content/learn/vocabulary-v2/index.mjs';
import { validateAuthoredUnitQuality, validateVocabV2Entry } from './vocabulary-v2.mjs';

export async function checkVocabularyV2() {
  const inventories = {
    n5: JSON.parse(await readFile('content/learn/n5/inventory.json', 'utf8')),
    n4: JSON.parse(await readFile('.obo-preview/learn/n4.json', 'utf8').catch(() => readFile('resources/learn/n4.json', 'utf8'))),
  };

  let totalItems = 0;
  const summary = [];

  for (const level of ['n5', 'n4']) {
    const idUnits = await loadVocabV2Units(level, 'id');
    const enUnits = await loadVocabV2Units(level, 'en');
    const idUnitIds = idUnits.map(u => u.unitId);
    const enUnitIds = enUnits.map(u => u.unitId);
    if (JSON.stringify(idUnitIds) !== JSON.stringify(enUnitIds)) {
      throw Error(`Vocabulary v2 unit parity mismatch (${level}): ID=[${idUnitIds}] vs EN=[${enUnitIds}]`);
    }

    const byId = new Map(inventories[level].vocabulary.map(v => [v.id, v]));
    let levelCount = 0;
    let authoredUnits = 0;
    let builderUnits = 0;
    let pitchCount = 0;

    for (let u = 0; u < idUnits.length; u++) {
      const idUnit = idUnits[u];
      const enUnit = enUnits[u];
      if (idUnit.source !== enUnit.source) {
        throw Error(`${level}/${idUnit.unitId} source parity mismatch: ID=${idUnit.source} vs EN=${enUnit.source}`);
      }
      const strictAuthored = idUnit.source === 'authored';
      if (strictAuthored) authoredUnits++;
      else builderUnits++;

      const expectedIds = inventories[level].vocabulary.filter(v => v.unitId === idUnit.unitId).map(v => v.id);
      const gotIdIds = idUnit.entries.map(e => e.id);
      const gotEnIds = enUnit.entries.map(e => e.id);
      if (JSON.stringify(gotIdIds) !== JSON.stringify(expectedIds)) {
        throw Error(`${level}/id/${idUnit.unitId} item coverage mismatch (got ${gotIdIds.length}, expected ${expectedIds.length})`);
      }
      if (JSON.stringify(gotEnIds) !== JSON.stringify(expectedIds)) {
        throw Error(`${level}/en/${enUnit.unitId} item coverage mismatch (got ${gotEnIds.length}, expected ${expectedIds.length})`);
      }

      if (strictAuthored) {
        validateAuthoredUnitQuality(idUnit.entries, { level, unitId: idUnit.unitId, locale: 'id' });
        validateAuthoredUnitQuality(enUnit.entries, { level, unitId: enUnit.unitId, locale: 'en' });
      }

      for (let i = 0; i < idUnit.entries.length; i++) {
        const idEntry = idUnit.entries[i];
        const enEntry = enUnit.entries[i];
        const baseItem = byId.get(idEntry.id);
        validateVocabV2Entry(idEntry, baseItem, 'id', idUnit.unitId, { strictAuthored });
        validateVocabV2Entry(enEntry, baseItem, 'en', enUnit.unitId, { strictAuthored });

        // Structural ID <-> EN parity checks
        if (idEntry.guide.pos !== enEntry.guide.pos) {
          throw Error(`${level}/${idEntry.id} pos mismatch: ID=${idEntry.guide.pos} vs EN=${enEntry.guide.pos}`);
        }
        if ((idEntry.guide.pitch?.downstep ?? null) !== (enEntry.guide.pitch?.downstep ?? null)) {
          throw Error(`${level}/${idEntry.id} pitch downstep mismatch: ID=${idEntry.guide.pitch?.downstep} vs EN=${enEntry.guide.pitch?.downstep}`);
        }
        if (idEntry.guide.pitch) pitchCount++;
        if (idEntry.examples.length !== enEntry.examples.length) {
          throw Error(`${level}/${idEntry.id} example count mismatch`);
        }
        if ((idEntry.guide.collocations?.length ?? 0) !== (enEntry.guide.collocations?.length ?? 0)) {
          throw Error(`${level}/${idEntry.id} collocation count mismatch`);
        }
        if ((idEntry.questions?.length ?? 0) !== (enEntry.questions?.length ?? 0)) {
          throw Error(`${level}/${idEntry.id} question count mismatch`);
        }
        levelCount++;
        totalItems++;
      }
    }
    summary.push(`${level.toUpperCase()}: ${idUnits.length} unit (${authoredUnits} authored, ${builderUnits} builder · ${pitchCount}/${levelCount} pitch 100%)`);
  }

  console.log(`Vocabulary v2 check OK — ${summary.join(' · ')} (0 errors, 100% ID↔EN parity).`);
  return { totalItems, summary };
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  await checkVocabularyV2();
}
