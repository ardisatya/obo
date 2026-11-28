import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import type { SpeakingCatalog } from '../src/speaking-shared';

it('ships a complete validated offline speaking catalog aligned with N5 units and 6 semi-open themes', () => {
  const catalog = JSON.parse(readFileSync('resources/speaking/catalog.json', 'utf8')) as SpeakingCatalog;
  const inventory = JSON.parse(readFileSync('content/learn/n5/inventory.json', 'utf8')) as {
    units: { id: string }[];
  };

  // Stage 1: 20 N5 units + 4 cumulative reviews = 24
  const unitScenarios = catalog.guided.filter((item) => !item.isCumulative);
  const cumulative = catalog.guided.filter((item) => item.isCumulative);
  expect(unitScenarios.map((u) => u.unitId)).toEqual(inventory.units.map((u) => u.id));
  expect(cumulative).toHaveLength(4);
  for (const item of catalog.guided) {
    expect(item.level).toBe('N5');
    expect(item.warmupCards.length).toBeGreaterThanOrEqual(1);
    expect(item.missions.length).toBeGreaterThanOrEqual(2);
  }

  // Stage 2: 6 themes × 4 scenarios (2 N4 + 2 N4-N3 per theme = 24 total)
  expect(catalog.themes).toHaveLength(6);
  expect(catalog.semi).toHaveLength(24);
  for (const theme of catalog.themes) {
    const items = catalog.semi.filter((s) => s.themeId === theme.id);
    expect(items).toHaveLength(4);
    expect(items.filter((s) => s.level === 'N4')).toHaveLength(2);
    expect(items.filter((s) => s.level === 'N4-N3')).toHaveLength(2);
  }

  // Stage 3: 4 diverse personas
  expect(catalog.personas).toHaveLength(4);
  expect(new Set(catalog.personas.map((p) => p.register))).toEqual(new Set(['casual', 'polite', 'keigo']));
});
