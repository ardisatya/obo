# Obo 1.2.0 vocabulary and FSRS verification

Date: 2026-11-10, Windows x64. This workspace has no Git repository.

## Delivered behavior

- Reader dictionary entries open an editable save preview with deck selection/creation, remembered last deck, dictionary meaning and explicit optional Indonesian AI. Missing entries can be added manually.
- Saved source ranges are reconstructed from stored book text, highlighted without changing EPUB markup, and retained as snapshots after book deletion. Same normalized word/reading in the same deck appends unique contexts while preserving edited meaning and progress; other decks are independent.
- Hafalan provides deck/card management, schedule-preserving moves, suspension and confirmed deletion. Card fronts show only Japanese vocabulary; reveal shows reading, meaning and source context before Ulangi/Sulit/Baik/Mudah. Space/1–4 and one-step active-session undo work.
- FSRS-7 uses ts-fsrs 6.0.0 with full per-deck settings and 34 validated weights. Dates persist in UTC; daily budgets use the local configured study-day boundary. Reviews are transactional and replay/stale tokens are rejected.
- Native local optimizer binding 0.6.0 runs in a worker with progress, cancellation, preview and explicit application. Stale deck revisions are rejected. Insufficient or unchanged results preserve existing weights; no arbitrary 1,000-card gate is imposed.

## Verification evidence

- `npm test`: **55 passed** across six files, including migration/data preservation, deduplication, source snapshots, moves/history, limits, replay/concurrency, undo, settings, actual scheduler preview equivalence, native float32 boundary normalization and source reconstruction.
- `npm run build`: TypeScript, renderer and all Electron worker entry points passed.
- `npm run test:e2e`: **17 passed, 1 skipped**. The skipped test is opt-in live OpenRouter. External AI calls for the optional save-form meaning were mocked; no live API usage was needed.
- Real native optimizer E2E seeds 400 synthetic training cards and 3,200 reviews in an isolated temporary database. It verifies non-default 34-weight output, unchanged settings before explicit apply, stale-result rejection, cancellation, application and persistence after restart. It also runs against the packaged executable.
- Reader, EPUB sanitization, exact chapter links, selection-pill behavior, offline dictionary, themes and compact layouts remain covered by desktop regressions.
- Independent code review found two issues, both corrected and re-reviewed: CardEditor lifecycle under development StrictMode, and transfer of review history/daily activity during moves. Old-deck deletion no longer destroys moved-card history.
- Independent visual review found one rating-footer spacing issue. Desktop and 800x700 recaptures show the restored bottom inset; the verdict pass returned **disposition: ship** for that scored fix. The compact E2E measures at least 23px below the rating row.
- Design detector ran once; advisory-only study typography and keycap exceptions are documented. A separate documentation audit confirmed shared Airy Focus tokens/fonts and corrected the highlight description to mint fill/focus underline.

Screenshots: [decks](../.impeccable/review/study-decks.png), [save preview](../.impeccable/review/study-save.png), [front](../.impeccable/review/study-front.png), [answer](../.impeccable/review/study-back.png), [compact](../.impeccable/review/study-compact.png), [settings](../.impeccable/review/study-settings.png), [reader](../.impeccable/review/study-reader.png), [dark reader](../.impeccable/review/study-reader-dark.png).

## Release checks

- `npm run dist`: passed; NSIS x64 installer `release/Obo Setup 1.2.0.exe`, 261,825,813 bytes. Earlier installers remain available.
- Full suite against `release/win-unpacked/Obo.exe`: **17 passed, 1 live-AI test skipped** in 34.4 seconds. This includes real native optimizer training, cancellation, stale-result rejection, explicit application and persisted weights after restart, plus the complete reader/study regressions.
- Archive inspection: package version 1.2.0; optimizer worker present; Windows x64 SQLite and FSRS binding binaries unpacked; bundled font assets present; no `.env` files in the archive. Both scheduling/training MIT notices are included in resources.
- SHA-256: `bfd1361c3fc3568dfe586dfc1df6000bcce87b9744e1c38d7db9a79565ccbbdd`. The release hash manifest includes all four installer versions.

Packaging/E2E logs are under `.local/study-package.log` and `.local/study-packaged-e2e.log`; the native optimizer's earlier standalone smoke evidence is `.local/optimizer-smoke.json`.
