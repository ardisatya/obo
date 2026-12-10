// Aggregates authored bespoke N3 Vocabulary (V0001-V1200) and Kanji (K001-K350) content across U01-U20.
import * as u01 from './u01.mjs';
import * as u02 from './u02.mjs';
import * as u03 from './u03.mjs';
import * as u04 from './u04.mjs';
import * as u05 from './u05.mjs';
import * as u06 from './u06.mjs';
import * as u07 from './u07.mjs';
import * as u08 from './u08.mjs';
import * as u09 from './u09.mjs';
import * as u10 from './u10.mjs';
import * as u11 from './u11.mjs';
import * as u12 from './u12.mjs';
import * as u13 from './u13.mjs';
import * as u14 from './u14.mjs';
import * as u15 from './u15.mjs';
import * as u16 from './u16.mjs';
import * as u17 from './u17.mjs';
import * as u18 from './u18.mjs';
import * as u19 from './u19.mjs';
import * as u20 from './u20.mjs';

const UNITS = [
  u01, u02, u03, u04, u05, u06, u07, u08, u09, u10,
  u11, u12, u13, u14, u15, u16, u17, u18, u19, u20,
];

export const N3_VOCAB_CONTENT = Object.assign({}, ...UNITS.map((u) => u.vocab));
export const N3_KANJI_CONTENT = Object.assign({}, ...UNITS.map((u) => u.kanji));
