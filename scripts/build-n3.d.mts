export type BuildN3Result = {
  units: number;
  objectives: number;
  vocabCount: number;
  kanjiCount: number;
  reviews: number;
  attachedId: number;
  attachedEn: number;
  contentSha256: string;
};

export function buildN3(outputRoot?: string): Promise<BuildN3Result>;
