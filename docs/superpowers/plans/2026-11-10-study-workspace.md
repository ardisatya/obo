# Study Workspace Implementation Plan

> Execute inline using superpowers:executing-plans. User explicitly selected option 3 for both deck and SRS pages; no additional design approval is needed.

**Goal:** Implement the two selected Study Workspace mockups inside the existing Airy Focus desktop application.

**Spec:** `docs/mockups/decks-srs/03-study-workspace-decks.png` and `03-study-workspace-srs.png`. Keep shared floating navigation and typography/palette. Deck page has a local deck switcher on the left and a wide vocabulary table on the right. Review has the Japanese word/answer on the left and saved reading contexts on the right after reveal, with four full-width grading actions at the bottom. Before reveal, reading, meaning and contexts remain absent.

**Architecture:** Separate existing study dialogs from the page without changing their contracts. Implement a reusable source-quotation component with safe React text highlighting. Rewrite Study's presentation and make loading/selection race-safe for rapid deck switches. Keep StudyApi, SQLite schema and scheduler unchanged. Actual deck counts, card schedules and source snapshots replace illustrative mockup data.

**Files:** `src/Study.tsx`, new `src/StudyDialogs.tsx`, new `src/StudySources.tsx`, `src/study.css`, new `src/study-workspace.css`; desktop scenarios in `tests/e2e/study-workspace.spec.ts`, existing study tests adapted to the sidebar. Design/docs/release metadata updated after verification.

**Constraints:** Bundled Plus Jakarta Sans/Noto Serif JP; semantic light/dark tokens. No new dependencies, fake deck groups, charts or scheduler changes. Native minimum760x620. Long words/meanings/context/deck names scroll or wrap without losing grade controls. All settings, card edit/move/suspend/delete, local optimizer, undo, keyboard and reading-source navigation remain available. No Git repository; no branch/commit actions.

**Review focus:** automatic initial selection and rapid switch races; deleting/creating/moving cards or decks with active selection; front-side answer leakage; native minimum/long-content grading visibility; source text highlighting remains literal/escaped and uses the saved surface form.

## Tasks

- [x] Write and observe failing real Electron scenario for sidebar/table selection and split recall view.
- [x] Extract dialogs/sources, implement race-safe page and responsive presentation, adapt old view-specific test interactions.
- [x] Verify source flow, grading/undo/management, dark/empty/no-context and compact/long-content states; inspect against both approved images; run detector once and independent review.
- [x] Document implemented components and verification; build1.2.2 NSIS and run full packaged desktop suite, inspect archive and update hashes.

## Ledger

Ruling: preserve actual user data and actual FSRS previews rather than copying mockup counts/intervals. Existing fonts are explicitly pinned. Known Impeccable font-ranking/browser gate was unavailable on the preceding task; no new font selection or fabricated gate pass. Use actual Electron captures and independent comparison with both approved mockups. Mockups contain no fixed production artwork to regenerate.

Implementation: Study.tsx is a compatibility re-export, page in StudyWorkspace.tsx, existing dialogs extracted to StudyDialogs.tsx and safely highlighted quotations in StudySources.tsx. API/database/scheduler unchanged. Initial auto-selection and every refresh use request generations, including a delayed real IPC regression proving that the latest rapid deck switch wins.

First Electron test failed because no local deck navigation existed; subsequent workspace scenarios passed after implementation. Existing study management tests now use the persistent sidebar rather than the removed all-decks view. Review covered the two approved mockups, desktop/dark/front/minimum/long/no-context/deleted-source captures and code. One P2 was confirmed: compact empty/no-results content clipped the deletion footer. Full-visibility regression failed at ratio0.4397, then passed after shrinkable/scrollable empty content. The verdict pass returned disposition: ship for the scored fix, with no direct regressions.

Final verification: 57 unit tests passed; TypeScript/renderer/Electron builds and NSIS1.2.2 passed. Full source and packaged-executable suites each passed23desktop scenarios with one opt-in live AI test skipped. A separate documentation audit reconciled actual quotation highlighting and empty-state scrolling without changing shared tokens. Archive has no .env or project mockup/test fixtures. Installer hash and detailed evidence are recorded in docs/verification-study-workspace.md and release/SHA256SUMS.txt. All approved work is complete; no Git integration applies.
