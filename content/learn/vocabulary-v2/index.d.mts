export const vocabV2Units: { n5: string[]; n4: string[] };

export function resolveVocabV2UnitSource(
  level: 'n5' | 'n4',
  unitSlug: string,
  locale?: 'id' | 'en'
): { source: 'authored' | 'builder'; format: 'bilingual' | 'split' | 'builder'; specifier: string | null };

export function loadVocabV2Units(
  level: 'n5' | 'n4',
  locale: 'id' | 'en'
): Promise<Array<{ unitId: string; source: 'authored' | 'builder'; format: 'bilingual' | 'split' | 'builder'; entries: any[] }>>;

export function getVocabV2RolloutStatus(): {
  n5: { total: number; authored: string[]; builder: string[] };
  n4: { total: number; authored: string[]; builder: string[] };
};
