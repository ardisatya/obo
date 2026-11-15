# Kanji Session Focus validation

User-selected reference: `docs/mockups/kanji-homepage/02-session-focus.png`. Implemented in `src/KanjiHome.tsx`, `src/kanji-home.css` and the existing Lexicon unit/session flow. No authored lesson, shared foundation token, schema/API, credential, AI or FSRS changes were made. This workspace has no Git repository.

## Verified behavior

Five real characters, meanings, local stroke counts and paired contextual examples render in the approved open list/preview layout. Character preview and keyboard Up/Down/Home/End leave persisted progress/positions unchanged. Settings and track switches retain the preview. The explicit directory retains selected-item import and cancellation. All 20 unit options remain reachable, with source-English reference-only restrictions. Pending navigation ignores late failures and current errors retry. Session entry opens Reading Workspace; unfinished practice resumes its immutable snapshot across restart; completed sessions reopen material without creating a retake.

The initial catalog test failed before implementation and then passed. The selected-row hover regression failed after waiting for the CSS transition, then passed with a scoped selected-state rule that retains mint. Desktop and compact light/dark screenshots were inspected in one initial and one confirmation pass. No important additional issue was found in the independent read-only code review.

## Checks

- `npm run typecheck`: passed after the final implementation.
- `npx vite build --logLevel warn`: passed after the final implementation; existing large-chunk warning remains.
- `node scripts/build-electron.mjs`: passed; desktop checks use existing bundled learning resources.
- Focused desktop suite: 26 passed before the final hover fix; final full-suite results below include that regression.
- Mechanical UI detector: no findings (`.impeccable/review/kanji-session-detect.json`).
- `npm test`: 115 passed, 3 failed in existing grammar authoring checks: G104 annotation validation and two Kana/source-reference tests. Evidence: `.impeccable/review/kanji-session-unit.log`.
- `npm run build`: stopped at the existing exact-source independent editorial approval gate. Evidence: `.impeccable/review/kanji-session-build.log`.
- `npm run build:local`: stopped at incomplete furigana for the current authored G104 example. Evidence: `.impeccable/review/kanji-session-build-local.log`. Authored sources and approval records were left untouched.
- `npm run test:e2e`: 123 passed, 1 opt-in live API test skipped, 1 failed (`learn-preview.spec.ts`) at the same pre-existing G104 furigana validation. All five new Kanji catalog scenarios, including the final selected-hover regression, passed. Evidence: `.impeccable/review/kanji-session-all-e2e.log`.

Screenshots: `.impeccable/review/kanji-session-focus-1536-light.png`, `kanji-session-focus-1366-dark.png`, and `kanji-session-focus-760-{light,dark}{,-preview}.png` in the same directory. Compact screenshots show reachable actions via natural page scrolling.
