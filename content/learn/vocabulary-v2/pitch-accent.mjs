import { readFileSync } from 'node:fs';
import { PITCH_MAP } from './sensei-notes.mjs';

const SMALL_COMBINE = /^[ゃゅょぁぃぅぇぉゎャュョァィゥェォヮ]$/u;

const pitchDataset = JSON.parse(
  readFileSync(new URL('./pitch-accent.json', import.meta.url), 'utf8')
);
const DOWNSTEP_MAP = pitchDataset.entries;

export function splitMorae(text) {
  const morae = [];
  for (const ch of [...String(text || '')]) {
    if (SMALL_COMBINE.test(ch) && morae.length > 0) {
      morae[morae.length - 1] += ch;
    } else {
      morae.push(ch);
    }
  }
  return morae;
}

/** Format a canonical VocabPitch object from reading + downstep index (0 = Heiban, 1 = Atamadaka, N = Odaka, 2..N-1 = Nakadaka). */
export function buildPitchSpec(reading, downstep, labelNote) {
  const morae = splitMorae(reading);
  if (!morae.length || !Number.isInteger(downstep) || downstep < 0 || downstep > morae.length) {
    throw Error(`Invalid pitch downstep ${downstep} for reading "${reading}" (${morae.length} morae)`);
  }
  let pattern;
  let baseLabel;
  if (downstep === 0) {
    pattern = reading;
    baseLabel = 'Heiban [0]';
  } else if (downstep === 1) {
    pattern = `${morae[0]}↓${morae.slice(1).join('')}`;
    baseLabel = 'Atamadaka [1]';
  } else if (downstep === morae.length) {
    pattern = `${reading}↓`;
    baseLabel = `Odaka [${downstep}]`;
  } else {
    pattern = `${morae.slice(0, downstep).join('')}↓${morae.slice(downstep).join('')}`;
    baseLabel = `Nakadaka [${downstep}]`;
  }
  return {
    pattern,
    downstep,
    label: labelNote ? `${baseLabel} ${labelNote}` : baseLabel,
  };
}

/** Look up verified Tokyo pitch accent for any N5/N4 vocabulary item (exact term|reading match, preserving curated homonym labels). */
export function lookupPitch(term, reading) {
  const effectiveReading = reading || term;
  const morae = splitMorae(effectiveReading);
  if (!morae.length) return undefined;

  const curated = PITCH_MAP[term];
  if (
    curated &&
    Number.isInteger(curated.downstep) &&
    curated.downstep >= 0 &&
    curated.downstep <= morae.length &&
    curated.pattern.replace(/↓/g, '') === effectiveReading
  ) {
    return curated;
  }

  const key = `${term}|${effectiveReading}`;
  if (Object.prototype.hasOwnProperty.call(DOWNSTEP_MAP, key)) {
    return buildPitchSpec(effectiveReading, DOWNSTEP_MAP[key]);
  }
  return undefined;
}

/** Validate that a pitch spec is structurally and phonologically consistent with the word's reading. */
export function validatePitchSpec(reading, pitch, tag) {
  if (!pitch || typeof pitch !== 'object') {
    throw Error(`${tag} missing guide.pitch`);
  }
  if (typeof pitch.pattern !== 'string' || !pitch.pattern.trim()) {
    throw Error(`${tag} invalid guide.pitch.pattern`);
  }
  if (!Number.isInteger(pitch.downstep) || pitch.downstep < 0) {
    throw Error(`${tag} guide.pitch.downstep must be a non-negative integer`);
  }
  const morae = splitMorae(reading);
  if (morae.length > 0 && pitch.downstep > morae.length) {
    throw Error(`${tag} guide.pitch.downstep (${pitch.downstep}) exceeds mora count (${morae.length}) of "${reading}"`);
  }
  if (pitch.downstep === 0 && pitch.pattern.includes('↓')) {
    throw Error(`${tag} Heiban pitch [0] must not contain ↓ (${pitch.pattern})`);
  }
  if (pitch.downstep > 0) {
    const parts = pitch.pattern.split('↓');
    if (parts.length !== 2) {
      throw Error(`${tag} accented pitch [${pitch.downstep}] must contain exactly one ↓ (${pitch.pattern})`);
    }
    const beforeMorae = splitMorae(parts[0]).length;
    if (beforeMorae !== pitch.downstep) {
      throw Error(`${tag} pitch pattern ↓ position (${beforeMorae}) does not match downstep (${pitch.downstep}) in "${pitch.pattern}"`);
    }
  }
}
