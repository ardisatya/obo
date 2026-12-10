// Bilingual unit mini-reviews for JLPT N3 (U01-MR through U20-MR).
// Each unit review has 10 questions: 3 MCQs, 2 Star-Orders, 3 Cloze passage blanks, and 2 Production items.
import { localizeUnitReview } from '../grammar-v2/unit-reviews/shared.mjs';
import { N3_REVIEWS_U01_U05 } from './unit-reviews/u01-u05.mjs';
import { N3_REVIEWS_U06_U10 } from './unit-reviews/u06-u10.mjs';
import { N3_REVIEWS_U11_U15 } from './unit-reviews/u11-u15.mjs';
import { N3_REVIEWS_U16_U20 } from './unit-reviews/u16-u20.mjs';

export const rawN3UnitReviews = [
  ...N3_REVIEWS_U01_U05,
  ...N3_REVIEWS_U06_U10,
  ...N3_REVIEWS_U11_U15,
  ...N3_REVIEWS_U16_U20,
];

export default {
  id: rawN3UnitReviews.map((review) => localizeUnitReview(review, 0)),
  en: rawN3UnitReviews.map((review) => localizeUnitReview(review, 1)),
};
