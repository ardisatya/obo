// Offline extraction of structural components & stroke groups from bundled KanjiVG SVGs.
// Source SVGs and their attribution/license ship unchanged in resources/kanjivg.
import fs from 'node:fs';
import crypto from 'node:crypto';

const source = fs.existsSync('resources/kanjivg/source.json')
  ? JSON.parse(fs.readFileSync('resources/kanjivg/source.json', 'utf8'))
  : { source: 'KanjiVG', license: 'CC BY-SA 3.0' };
const n5 = JSON.parse(fs.readFileSync('content/learn/n5/inventory.json', 'utf8'));
const strokesData = JSON.parse(fs.readFileSync('src/data/kanji-strokes.json', 'utf8'));

let allKanjiChars = Object.keys(strokesData.characters);
try {
  const { readInventory } = await import('./read-learn-inventory.mjs');
  const n4 = await readInventory('resources/syllabus/JLPT_N4_Canonical_Content_Inventory_N5_Format.xlsx', 'N4');
  const set = new Set([...n5.kanji.map(k => k.character), ...n4.kanji.map(k => k.character), ...allKanjiChars]);
  allKanjiChars = [...set];
} catch {
  // Fall back to the characters already bundled in src/data/kanji-strokes.json
}

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\b${name}="([^"]+)"`));
  return m ? m[1] : undefined;
}

/**
 * Parse a KanjiVG SVG's <g> / <path> hierarchy into a clean tree of element groups with 0-based stroke indices.
 */
function parseKanjiSvgTree(svg) {
  const tokenRe = /<g\b[^>]*>|<\/g>|<path\b[^>]*\/>/g;
  const root = { children: [], strokes: [] };
  const stack = [root];

  let match;
  while ((match = tokenRe.exec(svg)) !== null) {
    const token = match[0];
    if (token.startsWith('<g')) {
      const node = {
        id: attr(token, 'id'),
        element: attr(token, 'kvg:element'),
        original: attr(token, 'kvg:original'),
        radical: attr(token, 'kvg:radical'),
        position: attr(token, 'kvg:position'),
        part: attr(token, 'kvg:part'),
        children: [],
        strokes: [],
      };
      stack[stack.length - 1].children.push(node);
      stack.push(node);
    } else if (token === '</g>') {
      if (stack.length > 1) stack.pop();
    } else if (token.startsWith('<path')) {
      const id = attr(token, 'id') ?? '';
      const sm = id.match(/-s(\d+)$/);
      if (sm) {
        const strokeIdx = Number(sm[1]) - 1;
        for (const ancestor of stack) {
          ancestor.strokes.push(strokeIdx);
        }
      }
    }
  }

  return root;
}

function findCharRoot(node, char) {
  if (node.element === char) return node;
  for (const child of node.children) {
    const found = findCharRoot(child, char);
    if (found) return found;
  }
  return null;
}

/**
 * Extract the pedagogical top-level structural components of a kanji.
 * Unwraps anonymous wrapper <g> nodes (which lack kvg:element) and merges split kvg:part groups.
 */
function extractComponents(charNode, char, totalStrokes) {
  const rawParts = [];

  const isRealElement = el => Boolean(el && !el.startsWith('CDP-'));

  function collectDirect(node) {
    for (const child of node.children) {
      if (!child.strokes.length) continue;
      if (isRealElement(child.element) && child.element !== char) {
        rawParts.push(child);
      } else {
        collectDirect(child);
      }
    }
  }
  collectDirect(charNode);

  // Merge split parts (e.g. kvg:part="1" and kvg:part="2" of the same element)
  const merged = [];
  const partMap = new Map();
  for (const part of rawParts) {
    const key = part.part ? `${part.element}::${part.original ?? ''}` : null;
    if (key && partMap.has(key)) {
      const existing = partMap.get(key);
      for (const s of part.strokes) {
        if (!existing.strokes.includes(s)) existing.strokes.push(s);
      }
      if (part.radical === 'general' || part.radical === 'tradit') existing.isRadical = true;
    } else {
      const entry = {
        glyph: part.element,
        ...(part.original && part.original !== part.element ? { original: part.original } : {}),
        strokes: [...new Set(part.strokes)].sort((a, b) => a - b),
        ...(part.radical === 'general' || part.radical === 'tradit' ? { isRadical: true } : {}),
      };
      merged.push(entry);
      if (key) partMap.set(key, entry);
    }
  }

  // If merging produced only 1 component covering every stroke AND it's just a single-stroke/identical radical wrapper,
  // or if there are 0 components, treat the kanji as an atomic/base character.
  if (merged.length === 0) {
    return { atomic: true, components: [] };
  }
  if (merged.length === 1 && merged[0].strokes.length === totalStrokes) {
    // Check if that single wrapper itself splits cleanly into 2+ components (e.g. 本 has 木 + 丨, or wrapped compound)
    const onlyChild = rawParts[0];
    const subParts = [];
    for (const c of onlyChild.children) {
      if (c.element && c.strokes.length) subParts.push(c);
    }
    if (subParts.length >= 2) {
      return {
        atomic: false,
        components: subParts.map(p => ({
          glyph: p.element,
          ...(p.original && p.original !== p.element ? { original: p.original } : {}),
          strokes: [...new Set(p.strokes)].sort((a, b) => a - b),
          ...(p.radical === 'general' || p.radical === 'tradit' ? { isRadical: true } : {}),
        })),
      };
    }
    // Single-element character (e.g. 本 = 木 + extra stroke, or atomic radical like 一, 日, 人)
    if (merged[0].glyph === char) return { atomic: true, components: [] };
  }

  // Filter out degenerate single-component results where a single sub-radical covers fewer strokes without a sibling
  // (e.g. 本 where 木 covers 4 of 5 strokes and stroke 5 is an ungrouped bar) -> still super helpful! Keep 木!
  return { atomic: false, components: merged };
}

/**
 * Collect all distinct sub-elements (including canonical kvg:original) anywhere in the character tree
 * so family lookups like "kanji containing 日" find 電, 時, 晴, 曇, 昨, 昔, etc.
 */
function collectAllElements(charNode, char) {
  const set = new Set();
  function walk(node) {
    if (node.element && !node.element.startsWith('CDP-') && node.element !== char) {
      set.add(node.element);
      if (node.original && !node.original.startsWith('CDP-') && node.original !== char) set.add(node.original);
    }
    for (const c of node.children) walk(c);
  }
  walk(charNode);
  return [...set];
}

const characters = {};
for (const char of allKanjiChars) {
  const file = `kanji/${char.codePointAt(0).toString(16).padStart(5, '0')}.svg`;
  const svg = fs.readFileSync(`resources/kanjivg/${file}`, 'utf8');
  if (source.sha256?.[file] && crypto.createHash('sha256').update(svg).digest('hex') !== source.sha256[file]) {
    throw Error('KanjiVG source checksum mismatch: ' + file);
  }
  const tree = parseKanjiSvgTree(svg);
  const charRoot = findCharRoot(tree, char) ?? tree.children[0];
  const totalStrokes = strokesData.characters[char]?.length ?? charRoot.strokes.length;
  const { atomic, components } = extractComponents(charRoot, char, totalStrokes);
  const elements = collectAllElements(charRoot, char);

  characters[char] = {
    ...(atomic ? { atomic: true } : {}),
    components,
    elements,
  };
}

fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync(
  'src/data/kanji-components.json',
  JSON.stringify(
    {
      source: {
        project: source.project,
        copyright: source.copyright,
        license: source.license,
        licenseUrl: source.licenseUrl,
        url: source.url,
        commit: source.commit,
      },
      characters,
    },
    null,
    2,
  ) + '\n',
);
console.log(`Extracted KanjiVG components for ${Object.keys(characters).length} kanji (offline).`);
