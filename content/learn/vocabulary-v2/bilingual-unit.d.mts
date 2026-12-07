export type LocalizedText = string | [string, string];

export function bilingualQ(
  prompt: LocalizedText,
  stem: string,
  options: LocalizedText[],
  answer: number,
  feedback: LocalizedText[],
  extra?: Record<string, any>
): Record<string, any>;

export function compileBilingualUnit(
  rawEntries: Array<Record<string, any>>,
  options: {
    unitId: string;
    locale: 'id' | 'en';
    inventoryItems?: Array<Record<string, any>>;
  }
): Array<Record<string, any>>;
