# Obo 1.2.1 — Library Index verification

Date: 2026-11-10. Windows x64. User explicitly selected [Library Index](mockups/library/03-library-index.png) and requested implementation within the existing Airy Focus system.

## Delivered behavior

- Searchable, selectable open book rows occupy the main floating surface. The selected book appears in an inset right-hand inspector with real EPUB cover, title, author, current chapter, last-read date, resume and deletion actions.
- Shared Airy Focus tokens, bundled Plus Jakarta Sans and Noto Serif JP remain in use. Actual EPUB artwork replaces the illustrative mockup content; failed/missing artwork uses the existing mint typographic fallback. No fictional books or mockup pixels are bundled in the application.
- Clicking selects a row; the inspector button or a row double-click opens the book. Search reconciles selection to visible books; no-results state does not display a stale inspector. The row menu supports arrow keys and Escape and is not clipped by the scrollable list.
- Current chapter derives from the actual saved spine path, one-based; unread/unavailable paths never receive an invented chapter number. No database migration was needed.
- Destructive removal requires a confirmation, retains the original EPUB and saved vocabulary snapshots, and refreshes selection after success. Very long metadata scrolls inside bounded content; inspector and confirmation actions remain accessible at 760×620.

## Evidence

- Store tests first failed for the missing chapter summary, then passed after implementation. Initial Electron library test failed for missing selectable rows, then passed after implementation.
- Source verification uses `npm test`, `npm run build`, and `npm run test:e2e` with temporary databases and synthetic EPUBs. Optional live OpenRouter remains disabled.
- Two dedicated library desktop scenarios cover six real imported EPUB fixtures, selection/keyboard, filtering/no results, exact chapter resume, menu focus/placement, cancellation/confirmation, missing artwork, long metadata and 800×700/760×620 windows.
- Independent review found one P2 confirmation-overflow issue. A 1,120-character Japanese title reproduced footer actions outside the viewport; adding direct-dialog-body scrolling fixed it. Expanded E2E verifies both footer controls, Escape cancellation and keyboard confirmation. Re-review returned **disposition: ship** for the scored fix, with no direct regressions in recaptures.
- Manual visual review found the list/inspector topology, substantial raster cover, search, mint row, primary resume action and quiet deletion faithful to the selected composition. Different dates/positions/order are actual fixture data. Shared pinned fonts and token colors are intentional adaptations. The design detector ran once and reported only documented local thumbnail-radius/compact-heading advisories.

### Automated design-tool limitation

The Impeccable comparison helper measured the comp and generated an initial screenshot comparison (`overall: 0.8225`, `match`). Some automatically cropped subregions were inaccurate, so that metric is supporting evidence rather than a claim of exact pixel reproduction. The helper could not resolve its font-ranking browser/catalog, including an attempt with the installed Playwright path. Its spec gate remains open; no automated gate pass is claimed. The existing user-pinned bundled fonts and final composition were independently assessed in actual Electron captures. No replacement font or browser installation was introduced to satisfy the helper.

## Captures

- [Desktop](../.impeccable/review/library-index-desktop.png)
- [Dark](../.impeccable/review/library-index-dark.png)
- [800×700](../.impeccable/review/library-index-800.png)
- [760×620](../.impeccable/review/library-index-760.png)
- [Empty](../.impeccable/review/library-index-empty.png)
- [Long title / failed cover](../.impeccable/review/library-index-long-title.png)
- [Long confirmation](../.impeccable/review/library-index-confirmation.png)

## Release

- `npm test`: **57 passed** across seven files.
- `npm run build` / `npm run dist`: TypeScript, renderer, Electron workers and Windows NSIS x64 installer passed.
- Full source desktop suite: **19 passed, 1 opt-in live AI test skipped** in 39.3 seconds.
- Full suite against `release/win-unpacked/Obo.exe`: **19 passed, 1 opt-in live AI test skipped** in 41.4 seconds. Includes native FSRS optimization/restart, reader security/selection, exact saved chapters, study and library regressions.
- Archive inspection: package version 1.2.1, bundled offline fonts present, no `.env` files and no synthetic library fixtures/mockup artwork included.
- Installer: `release/Obo Setup 1.2.1.exe`, **261,830,266 bytes**. SHA-256: `ca0121667903ffc27dc18a859a67365679dc4937b78a5e0e8497d3bab20f8b34`. Earlier installers remain available; all five hashes are in `release/SHA256SUMS.txt`.
- Logs: `.local/library-index-package.log` and `.local/library-index-packaged-e2e.log`.

## Documentation audit

The delegated documenter stopped at its usage limit, so the final audit was completed inline using Impeccable's documented fallback. Checked `Library.tsx`, `library.css`, direct confirmation-body scrolling in `study.css`, the approved mockup and real captures against `DESIGN.md` and `.impeccable/design.json`. Corrected stale grid-era descriptions for padding, fixed-width search, cover rounding and hover actions; recorded the confirmation overflow fix.

- Palette: existing charcoal, mint, sky and light/dark semantic tokens preserved.
- Typography: bundled Plus Jakarta Sans / Noto Serif JP with documented local row/compact sizes.
- Layout: selectable list, full-width search, inset right inspector and compact two-panel adaptation.
- Components: actual EPUB artwork, honest fallback, accessible menus and bounded confirmation bodies.
- Named rules: Shared Theme, Two Scripts and Floating Surface remain authoritative.

No new visual defect was canonized. The unavailable automated font-ranking gate remains explicitly disclosed above rather than recorded as passed.
