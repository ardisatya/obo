// Bilingual unit mini-reviews for N4 local preview (U01-MR through U20-MR).
// Keep Japanese strings and answer keys shared. Each prose pair is [Indonesian, English].
import { localizeUnitReview } from '../grammar-v2/unit-reviews/shared.mjs';
import u01 from './unit-reviews/U01.mjs';
import u02 from './unit-reviews/U02.mjs';
import u03 from './unit-reviews/U03.mjs';
import u04 from './unit-reviews/U04.mjs';
import u05 from './unit-reviews/U05.mjs';
import u06 from './unit-reviews/U06.mjs';
import u07 from './unit-reviews/U07.mjs';
import u08 from './unit-reviews/U08.mjs';
import u09 from './unit-reviews/U09.mjs';
import u10 from './unit-reviews/U10.mjs';
import u11 from './unit-reviews/U11.mjs';
import u12 from './unit-reviews/U12.mjs';
import u13 from './unit-reviews/U13.mjs';
import u14 from './unit-reviews/U14.mjs';
import u15 from './unit-reviews/U15.mjs';
import u16 from './unit-reviews/U16.mjs';
import u17 from './unit-reviews/U17.mjs';
import u18 from './unit-reviews/U18.mjs';
import u19 from './unit-reviews/U19.mjs';
import u20 from './unit-reviews/U20.mjs';

export const rawUnitReviews = [
  u01, u02, u03, u04, u05,
  u06, u07, u08, u09, u10,
  u11, u12, u13, u14, u15,
  u16, u17, u18, u19, u20,
];

export default {
  id: rawUnitReviews.map(review => localizeUnitReview(review, 0)),
  en: rawUnitReviews.map(review => localizeUnitReview(review, 1)),
};
