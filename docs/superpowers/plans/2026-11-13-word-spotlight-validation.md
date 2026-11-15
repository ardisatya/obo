# Word Spotlight validation

User-approved reference: `docs/mockups/vocabulary-lesson/01-word-spotlight.png`. The user explicitly selected option1 and requested applying it to vocabulary learning. Sources preserved in `.local/word-spotlight-baseline`; no Git repository, installation or live API calls.

## Implementation boundary

New `src/WordSpotlight.tsx`/`src/word-spotlight.css` render the centered vocabulary lesson, actual word chips/position, spelling, separately revealed reading, meaning, usage prose, sky quotation and existing explicit learning/import actions. `src/Lexicon.tsx` still owns persisted routes, reading state, mark operations, practice snapshots and import. Keyboard chip navigation retains chip focus; pointer navigation focuses the heading. No main-process, IPC, schema, source content, grading or FSRS changes. Session Focus, Kanji and Grammar retain their existing layouts.

Single-item entries omit batch controls. Reference-only entries expose source reading/English meaning and no study/import actions. First/last batch edges preserve disabled Previous and explicit mark-all/session practice. Read marking and word navigation do not answer questions or complete items automatically. Scores and completion use real existing progress.

## Verification evidence

- Initial layout regression failed before implementation: `.local/word-spotlight-ui-red.log`.
- Focused final suite5/5 passed: `.local/word-spotlight-ui-final.log`. It covers read-only keyboard/pointer navigation and persisted position, actual content/font roles, reading reset, Settings/track/scroll/restart, explicit import cancellation, mark failure recovery,2-question completion/snapshot reopening, last-word mark-all and10-question partial-session restoration, long content/viewport bounds, individual and reference-only entry.
- Production build passed: `.local/word-spotlight-build.log`, including content review gates and typecheck. Existing large-bundle advisory remains.
- Full unit result:117 passed,0 failed in `.local/word-spotlight-full-unit.json`.
- UI mechanical detector returned `[]`: `.local/word-spotlight-design-detect.json`.

During integration, visible question counts changed the accessible exercise names. Preserved the established action names and exposed counts as separate accessible descriptions; the same regression tests then passed. A stale locator in the new restart test referred to the closed window; it was rebound to the reopened page, retaining all original assertions.

## Visual evidence

- `word-spotlight-1536-light.png`: actual approved-frame 名前 lesson, revealed reading and complete footer.
- `word-spotlight-1366-light-top.png` / `-bottom.png`: actual long Japanese spelling, reading and teaching content, then reachable footer.
- `word-spotlight-760-dark-top.png` / `-bottom.png`: wrapping chips and natural whole-page scrolling with reachable actions.
- `word-spotlight-reference-760.png`: source-only English meaning/reading with no study controls.

All captures are under `.impeccable/review/` and were opened for inspection. Measured15 semantic regions, zero raster plates. Mechanical comparison in `.impeccable/review/word-spotlight-diff/` scores82% overall; local text missing/contradicted classifications reflect offsets and bundled font rendering, so the report is advisory and no automatic reproduction pass is claimed. Complete side-by-side and worst usage-heading/example-well/word-meaning region pairs were inspected. Pinned shared fonts/tokens take precedence over font-catalog guesses; no substitute font was installed or used.

## Final completion evidence

Full source desktop suite passed106 scenarios with1 opt-in live API test skipped (`.local/word-spotlight-full-e2e.log`), alongside117/117 unit tests and the production build. No runtime changes followed those passing checks.

The fresh read-only visual/code reviewer returned **ship at the reviewed scope**, with no material code or visual findings, minors, rebuild or recapture. It inspected all six captures, approved mockup, complete comparison and three worst region pairs; usage, meaning, example and translation are present in full captures. Its initially pending E2E condition is resolved by the executed full suite. Its review covered callback/locking safety, navigation focus, explicit learning/import actions, batch edges, single/reference boundaries and incumbent assertions. Exact raster/font equivalence and reviewer-run browser interaction were outside its claims; the actual interaction checks were executed by the coordinator.

Independent documentation updated PRODUCT.md, DESIGN.md, .impeccable/design.json, README.md and the mockup README. Local baseline checks confirmed valid JSON, preserved pre-existing extensions/component snippets, unchanged DESIGN frontmatter and byte-identical shared tokens. Broader unchanged surfaces and main-process learning semantics remain protected by the full regression suite. No material issues, deferred findings or unresolved scope decisions remain. Review record: `.impeccable/review/word-spotlight-finish-review.md`.
