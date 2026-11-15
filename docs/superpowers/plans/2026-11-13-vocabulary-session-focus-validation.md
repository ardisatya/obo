# Session Focus validation

Approved design: `docs/mockups/vocabulary-homepage/02-session-focus-v2.png`, selected by the user with an explicit implementation request on2026-11-13. Source baseline: `.local/session-focus-baseline`. No Git repository; no credentials copied, profile installation or live API calls.

## Current implementation

`src/VocabularyHome.tsx` and `src/vocabulary-home.css` implement the unit selector, open session syllabus, real progress, Japanese word preview/reading/meaning/example and explicit session CTA. `src/Lexicon.tsx` retains navigation, mutations, complete word list/import and existing item/practice views. Kanji keeps its prior layout; Grammar is unchanged. Existing unit IPC adds only a safe boolean identifying saved batch practice, allowing honest continuation without creating a session while browsing. No schema, content or grading change.

The homepage selects the first unfinished session, preserves selected session/word/scroll through Settings and track switching, and supports arrows/Home/End. Completed sessions retain an explicit open action. Reference units expose all40 original items without practice/import. Long terms wrap or use the local smaller Japanese display role. At760×620 the two desktop columns stack and the existing page scroll keeps actions accessible.

## Verification

| Command / check | Result | Evidence |
| --- | --- | --- |
| `npm test` |117 passed,0 failed|`.local/session-focus-full-unit.json`|
| `npm run build` |Passed, including reviewed content gates and typecheck|`.local/session-focus-build.log`|
| `npm run test:e2e` |101 passed,1 opt-in live API test skipped|`.local/session-focus-full-e2e.log`|
| Focused Session Focus desktop suite |5 passed|`.local/session-focus-ui-final.log`|
| UI detector |No findings (`[]`)|`.local/session-focus-design-detect.json`|
| Shared token source comparison |Byte-identical to baseline|`src/design-system.ts` vs `.local/session-focus-baseline/src/design-system.ts`|

Store regression was observed RED on missing `practiceStarted`, then GREEN5/5. Homepage regression was RED before the session syllabus existed, then GREEN. A pending-unit regression reproduced disappearing navigation and passed after preserving selector chrome and guarding stale async results/errors. Original RED evidence: `.local/session-focus-store-red.log`, `.local/session-focus-ui-red.log`, `.local/session-focus-async-red.log`.

Desktop scenarios cover read-only preview versus progress/position, real10/40 after actual study, default next session, explicit resume of a partial snapshot after restart, all40 words and explicit bulk-import cancellation, all20 unit options/reference restrictions, keyboard/Settings/track selection and scroll, pending unit switching/late rejection/current retry, all-complete reopening without another attempt, actual viewport checks and long Japanese terms.

## Visual evidence

- `.impeccable/review/session-focus-1536-light.png`: normal selected Session3/名前, seeded with actual completed items for the mockup comparison.
- `.impeccable/review/session-focus-1366-light.png`: long Japanese word, two-column workspace and reachable CTA, scrolled to that action.
- `.impeccable/review/session-focus-760-dark.png`: stacked compact view, long word/example and reachable CTA.
- `.impeccable/review/session-focus-760-dark-reference.png`: compact reference navigation and source-English label.
- `.impeccable/review/session-focus-all-complete.png`:40/40 with explicit session reopen.

Measured24 semantic regions, no raster plates. Mechanical paired comparison is77% overall and reports local missing/contradicted text where font rendering/offsets differ; it is advisory, not a passed automatic reproduction gate. The side-by-side and worst crops were inspected. The approved topology, real content, shared offline font roles and responsive behavior are the implementation contract. No replacement font from the fingerprint catalog was installed or used. Existing build retains its large-bundle advisory.

## Independent completion review

The fresh read-only visual/code reviewer returned **ship at the reviewed scope**, with no material code, visual or deferred minor findings. It inspected all five captures, approved mockup, full side-by-side and specified region crops, baseline differences and relevant implementation/tests. It confirmed the actual meaning/quotation are present and the local missing classifications are crop alignment artifacts. It verified read-only previews, next-session defaults, saved continuation, completed reopen, full directory/import, references, keyboard, mounted state and stale asynchronous guards. Full-suite readiness was initially left to the coordinator; the executed suite subsequently passed101/101 applicable scenarios, with the single opt-in API test skipped.

The independent documentation pass updated PRODUCT.md, DESIGN.md, .impeccable/design.json, README.md and the mockup README. Local checks confirmed valid JSON, unchanged token frontmatter, shared component snippets and shared design-system.ts. Broader Kanji/Grammar design, native-human linguistic certification and live API behavior were outside this UI request; no corresponding content/API changes were made. No material issues, deferred minors or unresolved scope decisions remain. Final review record: `.impeccable/review/session-focus-finish-review.md`.
