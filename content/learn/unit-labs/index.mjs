import { mergeUnitLabs } from './shared.mjs';
import { N5_U01_U05_LABS } from './n5-u01-u05.mjs';
import { N5_U06_U10_LABS } from './n5-u06-u10.mjs';
import { N5_U11_U15_LABS } from './n5-u11-u15.mjs';
import { N5_U16_U20_LABS } from './n5-u16-u20.mjs';
import { N4_U01_U05_LABS } from './n4-u01-u05.mjs';
import { N4_U06_U10_LABS } from './n4-u06-u10.mjs';
import { N4_U11_U15_LABS } from './n4-u11-u15.mjs';
import { N4_U16_U20_LABS } from './n4-u16-u20.mjs';
import { N3_U01_U05_LABS } from './n3-u01-u05.mjs';
import { N3_U06_U10_LABS } from './n3-u06-u10.mjs';
import { N3_U11_U15_LABS } from './n3-u11-u15.mjs';
import { N3_U16_U20_LABS } from './n3-u16-u20.mjs';

const n5 = mergeUnitLabs(N5_U01_U05_LABS, N5_U06_U10_LABS, N5_U11_U15_LABS, N5_U16_U20_LABS);
const n4 = mergeUnitLabs(N4_U01_U05_LABS, N4_U06_U10_LABS, N4_U11_U15_LABS, N4_U16_U20_LABS);
const n3 = mergeUnitLabs(N3_U01_U05_LABS, N3_U06_U10_LABS, N3_U11_U15_LABS, N3_U16_U20_LABS);

export const UNIT_SHUNKAN_DECKS = {
  n5: n5.shunkan,
  n4: n4.shunkan,
  n3: n3.shunkan,
};

export const UNIT_MINI_SCENARIOS = {
  n5: n5.scenarios,
  n4: n4.scenarios,
  n3: n3.scenarios,
};
