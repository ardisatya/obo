import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { buildN5UnitV2 } from './n5-builder.mjs';
import { buildN4UnitV2 } from './n4-builder.mjs';
import { compileBilingualUnit } from './bilingual-unit.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ALL_UNITS = Array.from({ length: 20 }, (_, i) => `u${String(i + 1).padStart(2, '0')}`);

export const vocabV2Units = {
  n5: ALL_UNITS,
  n4: ALL_UNITS,
};

const inventoryCache = new Map();
function loadLevelInventory(level) {
  if (inventoryCache.has(level)) return inventoryCache.get(level);
  let data;
  if (level === 'n5') {
    data = JSON.parse(readFileSync('content/learn/n5/inventory.json', 'utf8'));
  } else {
    const previewPath = '.obo-preview/learn/n4.json';
    const releasePath = 'resources/learn/n4.json';
    data = JSON.parse(readFileSync(existsSync(previewPath) ? previewPath : releasePath, 'utf8'));
  }
  inventoryCache.set(level, data);
  return data;
}

/**
 * Inspect whether a unit is authored (single-source bilingual or split per-locale) or still builder-generated.
 */
export function resolveVocabV2UnitSource(level, unitSlug, locale = 'id') {
  const bilingualPath = path.join(HERE, level, `${unitSlug}.mjs`);
  if (existsSync(bilingualPath)) {
    return { source: 'authored', format: 'bilingual', specifier: `./${level}/${unitSlug}.mjs` };
  }
  const splitPath = path.join(HERE, level, locale, `${unitSlug}.mjs`);
  if (existsSync(splitPath)) {
    return { source: 'authored', format: 'split', specifier: `./${level}/${locale}/${unitSlug}.mjs` };
  }
  return { source: 'builder', format: 'builder', specifier: null };
}

export async function loadVocabV2Units(level, locale) {
  const list = vocabV2Units[level] ?? [];
  const loaded = [];
  for (const unit of list) {
    const unitId = unit.toUpperCase();
    const resolved = resolveVocabV2UnitSource(level, unit, locale);
    if (resolved.format === 'bilingual') {
      const mod = await import(resolved.specifier);
      const inventory = loadLevelInventory(level);
      const inventoryItems = inventory.vocabulary.filter(v => v.unitId === unitId);
      const entries = compileBilingualUnit(mod.default, { unitId, locale, inventoryItems });
      loaded.push({ unitId, source: 'authored', format: 'bilingual', entries });
    } else if (resolved.format === 'split') {
      const mod = await import(resolved.specifier);
      loaded.push({ unitId, source: 'authored', format: 'split', entries: mod.default });
    } else if (level === 'n5') {
      loaded.push({ unitId, source: 'builder', format: 'builder', entries: buildN5UnitV2(unitId, locale) });
    } else if (level === 'n4') {
      loaded.push({ unitId, source: 'builder', format: 'builder', entries: await buildN4UnitV2(unitId, locale) });
    }
  }
  return loaded;
}

export function getVocabV2RolloutStatus() {
  const result = {};
  for (const level of ['n5', 'n4']) {
    const authored = [];
    const builder = [];
    for (const unit of vocabV2Units[level]) {
      const info = resolveVocabV2UnitSource(level, unit, 'id');
      if (info.source === 'authored') authored.push(unit.toUpperCase());
      else builder.push(unit.toUpperCase());
    }
    result[level] = { total: vocabV2Units[level].length, authored, builder };
  }
  return result;
}
