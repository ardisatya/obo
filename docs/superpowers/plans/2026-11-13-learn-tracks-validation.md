# Learn tracks pilot validation

Date: 2026-11-13. Scope: approved Unit01 pilot, independent Grammar/Kosakata/Kanji views, typed Hafalan cards and eager schema4 migration. No Git repository, user-profile installation or live API calls.

## Implemented scope

- Grammar retains132 objectives, four cumulative reviews and existing completion/snapshot semantics.
- Vocabulary Unit01 has40 authored Indonesian items in eight sessions; kanji Unit01 has five items in one session. Together they have50 contextual examples and90 questions with360 per-option feedback entries.
- All20 units retain the full inventory of800 vocabulary items and100 kanji. Units02–20 remain English-source references; only the45 reviewed Unit01 items support progress, practice and explicit course-card imports.
- Individual completion requires an explicit studied mark plus both questions answered in one snapshot. Partial batches credit completed items; separate track positions and selected track persist.
- Typed vocabulary/kanji cards share FSRS, rating/undo and deck settings. Reimport preserves edits and schedules, course sources remain separate from EPUB locators, and kanji readings are contextual.
- Central sequential schema migration covers fresh/v1/v2/v3 profiles and preserves foreign-key data. New editorial publication/draft resources are separate from grammar approval.

## Independent review and fixes

The final reviewer read the source baseline, changed implementation, tests and plan without modifying files or running concurrent tests. No critical or minor findings were raised; the declined-to-judge list was empty.

One Important/P2 finding was confirmed: the reading reveal was absent on reference pages, making all95 reference-only kanji contextual readings inaccessible. The new UI regression opened U02/K006 一 and failed because いち was missing. Reference readings now display directly, while reviewed pilot items retain the reading reveal. The same test passes and asserts that reference pages have no practice/import/read-mark actions and do not change progress. RED/GREEN evidence: `.local/learn-tracks-review-reading-red.log`, `.local/learn-tracks-review-reading-green.log`.

A resumed pre-review regression also failed at760×620: reopening Grammar practice reset the lesson scroll, leaving only17% of the question heading visible below the new track tabs. Scrolling the existing practice section heading into view preserves section focus and passes at1460×940 and760×620. Evidence: `.local/learn-tracks-resume-focus-red.log`, `.local/learn-tracks-resume-focus-green.log`.

No deferred minor findings or unresolved review rulings.

## Final source checks

| Check | Result | Evidence |
| --- | --- | --- |
| `npm test` |116 passed,0 failed|`.local/learn-tracks-reviewed-unit.json`|
| `npm run build` |Passed, including reviewed publication and typecheck|`.local/learn-tracks-review-build.log`|
| `npm run test:e2e` |96 passed,1 opt-in live API test skipped|`.local/learn-tracks-reviewed-e2e.log`|
| UI mechanical detector |No findings (`[]`)|`.local/learn-tracks-design-detect.json`|

Actual1366×900 light and760×620 dark track screenshots were inspected alongside the compact import dialog. Shared Airy Focus foundations and offline fonts remain in use. PRODUCT.md, DESIGN.md, the design sidecar and README document the implemented pilot.

Build retains the pre-existing large-bundle advisory. The shared `src/design-system.ts` is byte-identical to the preserved baseline.

## Final packaged checks

The final Windows x64 review package is `.local/learn-tracks-package/win-unpacked/Obo.exe`. It is a local unpacked build; the previous released installer remains intact and no user-profile installation was performed.

- `electron-builder --win --x64 --dir` passed. The final rebuild reused the already rebuilt native dependencies (`npmRebuild=false`) and included the reviewed reading fix. Log: `.local/learn-tracks-reviewed-package.log`.
- Packaged track/Grammar/unit desktop tests passed18/18, including the reference-reading regression, partial batches, selected track/position after restart, explicit import, card editing, rating/undo and actual light/dark viewport checks. Log: `.local/learn-tracks-reviewed-packaged-e2e.log`.
- `node scripts/verify-learn-package.mjs .local/learn-tracks-package/win-unpacked` passed: approved grammar/lexicon bytes, all45 pilot items, packaged-mode preview isolation, bundled fonts/worker/12 model assets and notices, no authoring/secrets, real760×620 dark layout, Settings and saved Kana, G132/vocabulary persistence, immutable partial review snapshot after restart and completion, no external asset requests or AI calls. Log: `.local/learn-tracks-reviewed-package-verify.log`.

All planned tasks are complete. Source baselines and validation evidence are retained because the workspace has no Git history.
