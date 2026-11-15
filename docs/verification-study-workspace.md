# Obo 1.2.2 — Study Workspace verification

Date: 2026-11-10, Windows x64. User selected direction3 for [decks](mockups/decks-srs/03-study-workspace-decks.png) and [SRS](mockups/decks-srs/03-study-workspace-srs.png), preserving Airy Focus.

## Delivered

- Persistent local deck switcher and wide vocabulary table with word, reading, meaning, actual schedule and edit action. Initial selection and rapid deck switches are guarded by load generations.
- Review front renders the word without answer/context DOM. After reveal, reading/meaning appear on the left and literal-highlighted saved source quotations on the right. Actual FSRS previews populate four rating controls outside the scrolling body; grading, undo and source navigation retain their existing APIs.
- Existing create/rename/settings/optimizer, card editing/move/suspension/deletion and confirmed destructive actions remain available. SQLite schema, scheduler and StudyApi were not changed.
- Dark, empty/no-results, no-source, deleted-source and long-content states use the same semantic tokens. Compact tables move readings below terms. All grading actions and the deck deletion footer remain fully visible at760×620.
- Study.tsx remains the public entry point/re-export. Page code is in StudyWorkspace.tsx, existing forms in StudyDialogs.tsx, and escaped literal React source text in StudySources.tsx. Shared fonts remain bundled Plus Jakarta Sans and Noto Serif JP.

## Verification

- `npm test`: **57 passed** across seven files.
- `npm run build`: TypeScript, renderer and Electron worker builds passed.
- Full source `npm run test:e2e`: **23 passed, 1 opt-in live AI test skipped** in44.5seconds. No live AI call was required.
- Four new workspace scenarios cover actual temporary SQLite/EPUB data, searchable table, auto-selection, deliberately delayed real IPC and rapid switches, front secrecy, source highlighting, grade/undo, source reading navigation, no-source/deleted-source snapshots, dark mode, long words/meanings/names, compact controls and empty/no-results footers.
- First workspace test failed for missing local deck navigation before implementation. An independent reviewer later identified a compact empty-state footer defect. A full-visibility assertion reproduced the clipped footer (intersection ratio0.4397); shrinkable/scrollable empty content fixed it and all four workspace scenarios passed.
- Independent review compared both approved compositions and actual captures. The verdict pass returned **disposition: ship** for its sole scored P2 fix, without direct regressions. Actual data/intervals replace illustrative counts, and no fictitious deck groups or unsupported functionality were introduced.
- Detector ran once; local typography/keycap/highlight exceptions are documented. A separate documentation audit checked the implementation against DESIGN.md/.impeccable/design.json and clarified EPUB CSS highlights versus revealed review React marks. Shared tokens stayed unchanged.
- Visual evidence is manual comparison using real Electron captures. The previously unavailable helper font-ranking gate was not retried or represented as passed; fonts remain explicitly user-pinned. No fixed raster asset is used by the composed study screens.

## Captures

[Decks](../.impeccable/review/workspace-decks.png) · [Dark decks](../.impeccable/review/workspace-decks-dark.png) · [Compact decks](../.impeccable/review/workspace-decks-760.png) · [Front](../.impeccable/review/workspace-front.png) · [Revealed SRS](../.impeccable/review/workspace-srs.png) · [Dark SRS](../.impeccable/review/workspace-srs-dark.png) · [800×700 SRS](../.impeccable/review/workspace-srs-800.png) · [760×620 SRS](../.impeccable/review/workspace-srs-760.png) · [No source](../.impeccable/review/workspace-no-context.png) · [Long content](../.impeccable/review/workspace-long-content.png) · [Empty deck](../.impeccable/review/workspace-deck-empty-760.png) · [No results](../.impeccable/review/workspace-search-empty-760.png).

## Release

- `npm run dist`: passed; Windows NSIS x64 installer built at `release/Obo Setup 1.2.2.exe`, **261,832,810 bytes**.
- Full suite against `release/win-unpacked/Obo.exe`: **23 passed, 1 opt-in live AI test skipped** in45.4seconds. Includes real native FSRS optimization, review persistence/restart and all library/reader/study regressions.
- Archive inspection: version1.2.2, optimizer worker and offline font assets present; no `.env` and no project mockup/test fixtures bundled. Dependency package source/test files are not project fixtures.
- Installer SHA-256: `e7ca587786531df5f9e12d3d9718932bd31ccd0a8593f52995ca948648753104`. Earlier installers remain available; all six versions are recorded in `release/SHA256SUMS.txt`.
- Logs: `.local/study-workspace-package.log` and `.local/study-workspace-packaged-e2e.log`.
