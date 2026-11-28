import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { guidedN5Scenarios } from '../content/speaking/guided-n5.mjs';
import { semiThemes, semiN4N3Scenarios } from '../content/speaking/semi-n4-n3.mjs';
import { freeTalkPersonas } from '../content/speaking/freetalk-personas.mjs';

const missionSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1),
  textEn: z.string().min(1),
});

const warmupSchema = z.object({
  id: z.string().min(1),
  prompt: z.string().min(1),
  promptEn: z.string().min(1),
  patternHint: z.string().min(1),
  answerJa: z.string().min(1),
  answerKana: z.string().min(1),
  note: z.string().min(1),
  noteEn: z.string().min(1),
});

const scenarioSchema = z.object({
  id: z.string().min(1),
  stage: z.enum(['guided', 'semi', 'freetalk']),
  level: z.enum(['N5', 'N4', 'N4-N3', 'N3+']),
  register: z.enum(['polite', 'casual', 'keigo']),
  title: z.string().min(1),
  titleEn: z.string().min(1),
  titleJa: z.string().min(1),
  summary: z.string().min(1),
  summaryEn: z.string().min(1),
  canDo: z.string().min(1),
  canDoEn: z.string().min(1),
  unitId: z.string().optional(),
  objectiveIds: z.array(z.string()).optional(),
  isCumulative: z.boolean().optional(),
  themeId: z.string().optional(),
  themeTitle: z.string().optional(),
  themeTitleEn: z.string().optional(),
  partnerName: z.string().min(1),
  partnerRole: z.string().min(1),
  partnerRoleEn: z.string().min(1),
  partnerVoiceStyle: z.string().min(1),
  opener: z.enum(['partner', 'user']),
  openingJa: z.string().min(1),
  openingKana: z.string().min(1),
  openingTranslation: z.string().min(1),
  openingTranslationEn: z.string().min(1),
  missions: z.array(missionSchema).min(1),
  starterHints: z.array(z.object({ pattern: z.string().min(1), tip: z.string().min(1), tipEn: z.string().min(1) })),
  warmupCards: z.array(warmupSchema),
  audioFirstDefault: z.boolean(),
  suggestedTurns: z.number().int().min(2).max(16),
});

const personaSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  role: z.string().min(1),
  roleEn: z.string().min(1),
  register: z.enum(['polite', 'casual', 'keigo']),
  description: z.string().min(1),
  descriptionEn: z.string().min(1),
  voiceStyle: z.string().min(1),
  openingJa: z.string().min(1),
  openingKana: z.string().min(1),
  openingTranslation: z.string().min(1),
  openingTranslationEn: z.string().min(1),
  quickTopics: z.array(z.object({ id: z.string().min(1), title: z.string().min(1), titleEn: z.string().min(1), promptJa: z.string().min(1) })).min(1),
});

const catalogSchema = z.object({
  version: z.string().min(1),
  guided: z.array(scenarioSchema),
  themes: z.array(z.object({ id: z.string().min(1), title: z.string().min(1), titleEn: z.string().min(1), description: z.string().min(1), descriptionEn: z.string().min(1) })),
  semi: z.array(scenarioSchema),
  personas: z.array(personaSchema),
});

export function buildSpeakingCatalog(root = process.cwd()) {
  const inventoryPath = path.join(root, 'content/learn/n5/inventory.json');
  const inventory = JSON.parse(readFileSync(inventoryPath, 'utf8'));
  const expectedUnits = inventory.units.map((u) => u.id);

  const catalog = catalogSchema.parse({
    version: '1.0.0',
    guided: guidedN5Scenarios,
    themes: semiThemes,
    semi: semiN4N3Scenarios,
    personas: freeTalkPersonas,
  });

  // Ensure unique IDs across all scenarios
  const ids = new Set();
  for (const item of [...catalog.guided, ...catalog.semi]) {
    if (ids.has(item.id)) throw new Error(`Duplicate speaking scenario id: ${item.id}`);
    ids.add(item.id);
  }

  // Ensure 1-to-1 alignment with U01..U20 + R01..R04
  const unitScenarios = catalog.guided.filter((s) => !s.isCumulative);
  const cumulative = catalog.guided.filter((s) => s.isCumulative);
  const actualUnits = unitScenarios.map((s) => s.unitId);
  if (JSON.stringify(actualUnits) !== JSON.stringify(expectedUnits)) {
    throw new Error(`Guided N5 units mismatch. Expected ${expectedUnits.join(',')}, got ${actualUnits.join(',')}`);
  }
  if (cumulative.length !== 4) {
    throw new Error(`Expected 4 cumulative N5 scenarios, got ${cumulative.length}`);
  }

  // Ensure 6 themes × 4 scenarios (2 N4 + 2 N4-N3 per theme = 24 total)
  if (catalog.themes.length !== 6) throw new Error(`Expected 6 semi-open themes, got ${catalog.themes.length}`);
  if (catalog.semi.length !== 24) throw new Error(`Expected 24 semi-open scenarios, got ${catalog.semi.length}`);
  for (const theme of catalog.themes) {
    const items = catalog.semi.filter((s) => s.themeId === theme.id);
    const n4 = items.filter((s) => s.level === 'N4').length;
    const n4n3 = items.filter((s) => s.level === 'N4-N3').length;
    if (items.length !== 4 || n4 !== 2 || n4n3 !== 2) {
      throw new Error(`Theme ${theme.id} must have 2 N4 + 2 N4-N3 scenarios (got ${n4} N4, ${n4n3} N4-N3)`);
    }
  }

  const outDir = path.join(root, 'resources/speaking');
  mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'catalog.json');
  writeFileSync(outPath, JSON.stringify(catalog, null, 2) + '\n', 'utf8');
  return { outPath, catalog };
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('build-speaking.mjs')) {
  const { outPath, catalog } = buildSpeakingCatalog();
  console.log(`Built speaking catalog: ${catalog.guided.length} guided, ${catalog.semi.length} semi-open, ${catalog.personas.length} personas -> ${outPath}`);
}
