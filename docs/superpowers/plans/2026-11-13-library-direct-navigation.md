# Direct Reading/library navigation

User screenshot requests removing Lihat perpustakaan/Buka EPUB submenu and making Perpustakaan open the Reading homepage directly. Removed its chevron/menu and obsolete toolbar/import props/state, leaving one capsule destination using the existing library return handler. Homepage import, file/drop naming, duplicate handling, cancellation/focus, saved book positions and reader contents/typography menus remain. No authored course or editorial records changed.

Regression: first Focus Switch test asserts no menu/chevron/toolbar import and tests keyboard direct return from Learn. RED observed on existing chevron. All old menu-based navigation helpers now click the actual direct button. Menu-only import tests now use the homepage action and retain preview, focus, reload and saved-book assertions. Targeted Focus Switch/library8 passed, including reader return/import; actual desktop/light and native760-dark captures inspected.

Source baseline `.local/library-direct-nav-baseline` (no Git repository). Product/design/sidecar/README updated; foundational tokens preserved. Detector findings are existing stylesheet advisories outside this navigation change.

Verification limitation discovered before UI compilation:
- `npm run build` fails its existing exact-source editorial check. No review record was altered.
- `npm run build:local` fails current authored G090 furigana validation. No authored material was changed.
- UI-only local compilation succeeds: `npm run typecheck`, `npx vite build --logLevel warn`, `node scripts/build-electron.mjs`. This reuses existing bundled resources rather than publishing draft curriculum.
- `npm test`:114 passed/3 failed (117). Failing tests: learn-preview draft provenance/unchanged resources; learn-script mixed-spelling Kana; learn-script full current-guide/question coverage. Failures concern current authored readings (including G090/G092), not toolbar code. Full logs `.local/library-direct-nav-unit.log`.
- Full desktop suite:112 passed/1 failed/1 opt-in live API skipped (`.local/library-direct-nav-full-e2e.log`). The failed learn-preview.spec.ts case cannot compile the current authored G090 furigana; all navigation, reader, import and persistence cases passed. Other logs use `.local/library-direct-nav-` prefix.

Navigation is implemented; final report must distinguish successful UI verification from these existing content/build blockers, with no claim that release build or all tests pass.

Final scope: requested direct navigation is implemented and locally compiled. Typecheck/UI compilation and targeted8 tests pass; standard/release build, local content preview,3 unit-content tests and1 preview E2E remain blocked by existing authored-content validation/editorial mismatches. These are reported rather than modifying unrelated material or approving it.
