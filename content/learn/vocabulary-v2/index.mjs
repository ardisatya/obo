import { buildN5UnitV2 } from './n5-builder.mjs';
import { buildN4UnitV2 } from './n4-builder.mjs';

const ALL_UNITS = Array.from({ length: 20 }, (_, i) => `u${String(i + 1).padStart(2, '0')}`);

export const vocabV2Units = {
  n5: ALL_UNITS,
  n4: ALL_UNITS,
};

export async function loadVocabV2Units(level, locale) {
  const list = vocabV2Units[level] ?? [];
  const loaded = [];
  for (const unit of list) {
    if (unit === 'u01') {
      const mod = await import(`./${level}/${locale}/${unit}.mjs`);
      loaded.push({ unitId: unit.toUpperCase(), entries: mod.default });
    } else if (level === 'n5') {
      loaded.push({ unitId: unit.toUpperCase(), entries: buildN5UnitV2(unit.toUpperCase(), locale) });
    } else if (level === 'n4') {
      loaded.push({ unitId: unit.toUpperCase(), entries: await buildN4UnitV2(unit.toUpperCase(), locale) });
    }
  }
  return loaded;
}
