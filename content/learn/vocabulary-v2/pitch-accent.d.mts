export type PitchSpec = {
  pattern: string;
  downstep: number;
  label: string;
};

export function splitMorae(text: string): string[];
export function buildPitchSpec(reading: string, downstep: number, labelNote?: string): PitchSpec;
export function lookupPitch(term: string, reading?: string): PitchSpec | undefined;
export function validatePitchSpec(reading: string, pitch: PitchSpec | undefined, tag: string): void;
