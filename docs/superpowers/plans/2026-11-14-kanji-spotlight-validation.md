# Kanji Spotlight validation

The user selected `docs/mockups/kanji-practice/01-kanji-spotlight.png` and explicitly requested implementation. Product-code changes are scoped to enabling shared Spotlight behavior for Kanji in `src/Lexicon.tsx` and adding `src/kanji-spotlight.css`. No authored sources, shared tokens, schema/API, grading, credentials, AI or FSRS changes were made. No Git repository exists in this workspace.

## Verified behavior

The real K001-Q2 session question renders 日本 without reading hints, with four options in its saved shuffled order. Desktop uses the centered question/large target and two-column answers; compact widths stack choices and scroll the whole page. Successful submission locks answers and reveals the main-process feedback; failure retains the current unsaved question and retry records one answer. Previous reviews saved answers; Settings and track switches retain the current mounted question; restart resumes the first unanswered question in the same immutable snapshot. The final action returns to the unit only after its answer saves. Completed sessions retain explicit import and retake, without resetting actual completion. Existing historical individual Kanji contexts retain their saved answers/counts.

The first new test was observed failing before implementation (`.impeccable/review/kanji-spotlight-red.log`) and passed afterward. All four new scenarios and the existing catalog, Reading Workspace and vocabulary Spotlight scenarios passed in the 20-test focused run (`.impeccable/review/kanji-spotlight-focused.log`).

Desktop 1536×1024 and 1366×900, plus native minimum 760×620, were captured in light/dark themes and visually inspected. The current saved correct option can have a different displayed letter than the illustrative mockup; option IDs and saved order are preserved. Keyboard submission intentionally leaves the shared visible feedback focus outline. Confirmation/completed-footer captures show reachable controls in compact windows. The final read-only independent review found no actionable defects.

## Checks

- `npm run typecheck`: passed.
- `npx vite build --logLevel warn`: passed; existing large-chunk warning remains.
- `node scripts/build-electron.mjs`: passed, using existing bundled learning resources.
- `npm test`: 116 passed, 2 failed in existing grammar Kana authoring/reference checks (`tests/learn-script.test.ts`). Evidence: `.impeccable/review/kanji-spotlight-unit.log`.
- `npm run build`: blocked by the existing exact-source independent editorial approval gate for grammar. No approval records or authored sources were altered. Evidence: `.impeccable/review/kanji-spotlight-build.log`.
- Mechanical design detector: no findings (`.impeccable/review/kanji-spotlight-detect.json`).
- `npm run test:e2e`: 128 passed, 1 opt-in live API test skipped, 0 failed (4.1 minutes). Evidence: `.impeccable/review/kanji-spotlight-all-e2e.log`.

Visual evidence includes `.impeccable/review/kanji-spotlight-1536-light.png`, `kanji-spotlight-{1366,760}-{light,dark}-{top,bottom}.png` and `kanji-spotlight-completed-760.png` in the same directory. PRODUCT.md, DESIGN.md, .impeccable/design.json and mockup selection metadata document the implemented scope; the original PNG/prompt provenance is preserved.
