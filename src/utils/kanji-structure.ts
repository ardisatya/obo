import componentsData from '../data/kanji-components.json';
import { componentGloss } from '../data/kanji-component-glosses';
import { KANJI_CONFUSABLE_PAIRS } from '../data/kanji-confusables';

export type CourseKanjiEntry = {
  id: string;
  unitId: string;
  character: string;
  meaning: string;
  available?: boolean;
};

export type KanjiPeerLink = {
  itemId: string;
  unitId: string;
  term: string;
  meaning: string;
};

export type KanjiComponentInfo = {
  glyph: string;
  original?: string;
  meaning: string;
  meaningEn: string;
  strokes: number[];
  isRadical?: boolean;
  peers: KanjiPeerLink[];
};

export type KanjiConfusableLink = {
  itemId: string;
  unitId: string;
  term: string;
  meaning: string;
  hint: string;
  hintEn: string;
};

type RawComponent = {
  glyph: string;
  original?: string;
  strokes: number[];
  isRadical?: boolean;
};

type RawKanjiRecord = {
  atomic?: boolean;
  components: RawComponent[];
  elements: string[];
};

const rawCharacters = (componentsData as { characters: Record<string, RawKanjiRecord> }).characters;

/** Normalize variant radical forms so family lookups connect 亻↔人, 氵↔水, 扌↔手, 忄↔心, ⻌↔辶, etc. */
const VARIANT_EQUIVALENTS: Record<string, string[]> = {
  '亻': ['亻', '人'],
  '人': ['人', '亻'],
  '氵': ['氵', '水', '氺'],
  '水': ['水', '氵', '氺'],
  '氺': ['氺', '氵', '水'],
  '扌': ['扌', '手'],
  '手': ['手', '扌'],
  '忄': ['忄', '心'],
  '心': ['心', '忄'],
  '灬': ['灬', '火'],
  '火': ['火', '灬'],
  '飠': ['飠', '食'],
  '食': ['食', '飠'],
  '礻': ['礻', '示'],
  '示': ['示', '礻'],
  '衤': ['衤', '衣'],
  '衣': ['衣', '衤'],
  '刂': ['刂', '刀'],
  '刀': ['刀', '刂'],
  '艹': ['艹', '艸'],
  '艸': ['艸', '艹'],
  '⻌': ['⻌', '辶'],
  '辶': ['辶', '⻌'],
  '罒': ['罒', '网'],
  '网': ['网', '罒'],
  '⺤': ['⺤', '爪'],
  '爪': ['爪', '⺤'],
  '耂': ['耂', '老'],
  '老': ['老', '耂'],
  '攵': ['攵', '攴'],
  '攴': ['攴', '攵'],
  '⻖': ['⻖', '阜'],
  '阜': ['阜', '⻖'],
  '⻏': ['⻏', '邑'],
  '邑': ['邑', '⻏'],
  '冫': ['冫', '氷'],
  '氷': ['氷', '冫'],
  '⺍': ['⺍', 'つ'],
  'つ': ['つ', '⺍'],
};

function equivalenceSet(glyph: string, original?: string): Set<string> {
  const set = new Set<string>([glyph]);
  for (const v of VARIANT_EQUIVALENTS[glyph] ?? []) set.add(v);
  if (original) {
    set.add(original);
    for (const v of VARIANT_EQUIVALENTS[original] ?? []) set.add(v);
  }
  return set;
}

function findPeersForElement(
  targetChar: string,
  targetUnitId: string,
  glyph: string,
  original: string | undefined,
  courseKanji: CourseKanjiEntry[],
  limit = 6,
): KanjiPeerLink[] {
  const keys = equivalenceSet(glyph, original);
  const scored: Array<{ rank: number; peer: KanjiPeerLink }> = [];

  for (const entry of courseKanji) {
    if (entry.character === targetChar) continue;
    const rec = rawCharacters[entry.character];
    const directHit = rec?.components.some(c => keys.has(c.glyph) || (c.original ? keys.has(c.original) : false));
    const subHit = !directHit && rec?.elements.some(el => keys.has(el));
    const isTheRadicalItself = keys.has(entry.character);
    if (!directHit && !subHit && !isTheRadicalItself) continue;

    const sameUnit = entry.unitId === targetUnitId ? 0 : 10;
    const specificity = isTheRadicalItself ? 0 : directHit ? 2 : 5;
    const avail = entry.available === false ? 3 : 0;
    scored.push({
      rank: specificity + sameUnit + avail,
      peer: {
        itemId: entry.id,
        unitId: entry.unitId,
        term: entry.character,
        meaning: entry.meaning,
      },
    });
  }

  scored.sort(
    (a, b) =>
      a.rank - b.rank ||
      a.peer.unitId.localeCompare(b.peer.unitId) ||
      a.peer.itemId.localeCompare(b.peer.itemId),
  );
  return scored.slice(0, limit).map(s => s.peer);
}

export function resolveKanjiStructure(
  character: string,
  unitId: string,
  courseKanji: CourseKanjiEntry[],
): {
  atomic: boolean;
  components: KanjiComponentInfo[];
  componentUsedIn: KanjiPeerLink[];
} {
  const record = rawCharacters[character];
  if (!record) {
    return { atomic: false, components: [], componentUsedIn: [] };
  }

  const components: KanjiComponentInfo[] = record.components.map(comp => {
    const gloss = componentGloss(comp.glyph, comp.original);
    return {
      glyph: comp.glyph,
      ...(comp.original ? { original: comp.original } : {}),
      meaning: gloss.id,
      meaningEn: gloss.en,
      strokes: comp.strokes,
      ...(comp.isRadical ? { isRadical: true } : {}),
      peers: findPeersForElement(character, unitId, comp.glyph, comp.original, courseKanji, 6),
    };
  });

  // Also check where this kanji itself appears as a building block inside other curriculum kanji
  const keys = equivalenceSet(character);
  const usedScored: Array<{ rank: number; peer: KanjiPeerLink }> = [];
  for (const entry of courseKanji) {
    if (entry.character === character) continue;
    const rec = rawCharacters[entry.character];
    if (!rec) continue;
    const directHit = rec.components.some(c => keys.has(c.glyph) || (c.original ? keys.has(c.original) : false));
    const subHit = !directHit && rec.elements.some(el => keys.has(el));
    if (!directHit && !subHit) continue;
    const sameUnit = entry.unitId === unitId ? 0 : 10;
    const specificity = directHit ? 0 : 4;
    const avail = entry.available === false ? 3 : 0;
    usedScored.push({
      rank: specificity + sameUnit + avail,
      peer: {
        itemId: entry.id,
        unitId: entry.unitId,
        term: entry.character,
        meaning: entry.meaning,
      },
    });
  }
  usedScored.sort(
    (a, b) =>
      a.rank - b.rank ||
      a.peer.unitId.localeCompare(b.peer.unitId) ||
      a.peer.itemId.localeCompare(b.peer.itemId),
  );

  return {
    atomic: Boolean(record.atomic),
    components,
    componentUsedIn: usedScored.slice(0, 6).map(u => u.peer),
  };
}

export function resolveKanjiConfusables(
  character: string,
  courseKanji: CourseKanjiEntry[],
  limit = 3,
): KanjiConfusableLink[] {
  const byChar = new Map(courseKanji.map(k => [k.character, k]));
  const results: KanjiConfusableLink[] = [];
  const seen = new Set<string>();

  for (const pair of KANJI_CONFUSABLE_PAIRS) {
    if (pair.a !== character && pair.b !== character) continue;
    const peerChar = pair.a === character ? pair.b : pair.a;
    if (seen.has(peerChar)) continue;
    const peerEntry = byChar.get(peerChar);
    if (!peerEntry) continue;
    seen.add(peerChar);
    results.push({
      itemId: peerEntry.id,
      unitId: peerEntry.unitId,
      term: peerEntry.character,
      meaning: peerEntry.meaning,
      hint: pair.a === character ? pair.hintForA : pair.hintForB,
      hintEn: pair.a === character ? pair.hintForAEn : pair.hintForBEn,
    });
    if (results.length >= limit) break;
  }

  return results;
}
