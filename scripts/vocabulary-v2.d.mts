export function validateLexiconAnnotation(text: string, label: string): void;
export function validateVocabV2Entry(
  entry: any,
  baseItem: any,
  locale: string,
  unitId: string,
  options?: { strictAuthored?: boolean }
): void;
export function validateAuthoredUnitQuality(
  entries: any[],
  context: { level: string; unitId: string; locale: string }
): void;
export function attachVocabularyV2(
  lexiconResource: any,
  inventory: any,
  level: 'n5' | 'n4',
  locale: 'id' | 'en'
): Promise<{ resource: any; attached: number; units: number }>;
