/**
 * Unified export for all JLPT N3 Grammar bilingual (ID + EN) copywriting upgrades (G002–G140)
 * and the complete related/contrast pattern glossary.
 */
import { N3_COPY_U01_U05 } from './u01-u05.mjs';
import { N3_COPY_U06_U10 } from './u06-u10.mjs';
import { N3_COPY_U11_U15 } from './u11-u15.mjs';
import { N3_COPY_U16_U20 } from './u16-u20.mjs';

export { RELATED_PATTERN_GLOSSARY, lookupRelatedMeaning } from './related-glossary.mjs';

export const N3_COPYWRITING = {
  ...N3_COPY_U01_U05,
  ...N3_COPY_U06_U10,
  ...N3_COPY_U11_U15,
  ...N3_COPY_U16_U20,
};
