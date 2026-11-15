# Library Index Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans to implement this plan task-by-task. The selected mockup is the user's approval; execute without another design confirmation.

**Goal:** Replace the library cover grid with the selected Library Index composition, preserving real reading/import/delete behavior.

**Architecture:** Extract `Library.tsx`/`library.css` from App. Keep the shared floating toolbar; use a selectable book list plus a separate right inspector. Add a derived one-based `currentChapter` field to the existing book summary query, with no database migration. App owns import/open/refresh; Library owns search, selection, menu and deletion confirmation.

**Tech Stack:** React/TypeScript, existing Airy Focus tokens and bundled fonts, Electron SQLite, Vitest/Playwright.

**Spec:** User selected `docs/mockups/library/03-library-index.png` on 2026-11-10. Its list/inspector topology, mint selection, full-width search, large cover and primary resume action are binding. Actual EPUB covers and metadata replace illustrative content. Empty, missing-cover, long-title, dark and 760–800px window states inherit the same system. Retain the existing sample-book action. Default selection is the first visible book; filtering never leaves stale inspector content. Clicking a row selects it; the inspector opens the book; double-clicking a row also opens it. Deletion requires confirmation and preserves the original EPUB and vocabulary snapshots.

## Global Constraints

- No Git repository. Work in the authorized workspace; no branch/commit claims.
- Preserve Plus Jakarta Sans, Noto Serif JP, palette and shared toolbar/reader/study behavior.
- Never invent chapter position, covers, summaries or reading activity. Current chapter is derived from the saved chapter path; unavailable paths get an honest fallback.
- At compact widths retain both panels, reduce inspector/cover dimensions and move row position under book metadata to keep controls accessible.
- No API requests or new dependencies. User data remains local.

## Review Focus

- Selection/filter/removal reconciliation: inspector must always represent a currently visible existing book.
- Saved positions reference paths, not display titles; chapter numbers must use spine order and survive restart.
- Missing/invalid covers, very long Japanese titles/authors and six-plus rows must fit without hiding actions.
- Confirmation cancellation and async deletion failures must preserve selection/data and remain recoverable.
- Both 1568x1003 and 800x700 (also native minimum 760x620) must retain navigation, book selection and resume/delete controls without horizontal overflow.

## Tasks

- [x] Write failing store tests for one-based current chapter, missing position and unchanged saved locator; implement the derived summary field and verify.
- [x] Write failing real Electron library test for select/search/resume/confirm-delete/compact states. Implement focused Library component, row menu and inspector; preserve empty/sample state and existing Baca accessibility action.
- [x] Capture desktop/dark/compact/empty states using illustrative EPUB fixtures; compare to selected mockup, run detector once, obtain independent final review and document components.
- [x] Run unit/build/full desktop regressions, prepare 1.2.1 Windows installer and test packaged executable. Update README/design/verification and hash manifest.

## Ledger

Ruling: the user explicitly chose mockup 3 and requested implementation; no further design question is required. Fonts and palette are inherited, not re-selected. Content in mockups is illustrative; real EPUB artwork is dynamic content rather than a fixed shipped decorative plate.

Verification: store test first failed because currentChapter was missing, then both tests passed after the derived SQLite query. Real Electron test first failed because row selection did not exist, then passed after implementation. Two library E2E scenarios cover six actual EPUB fixtures, selection, search/no results, chapter resume, keyboard menu, confirmed/cancelled deletion, failed artwork, long metadata and actions at 800x700/760x620. Full suite: 57 unit and 19 desktop tests passed, one opt-in live AI test skipped.

Ruling: test-only cover crops are illustrative fixture input, not production plates. Application renders actual user EPUB artwork and never ships fictional library content. Build helper font ranking could not resolve its browser/catalog; user-pinned bundled fonts are retained and checked through Electron screenshots. The helper gate remains open and is not claimed as a pass. Independent manual review and measured screenshot comparison supply fidelity evidence; comp-diff reported 0.8225/match.

Final review found one P2: unrestricted long titles could overflow the direct deletion-confirmation body. The expanded 1,120-character fixture failed with footer viewport ratio0, then passed after direct body min-height:0/overflow:auto. Tests cover both actions, Escape cancellation and keyboard confirmation. Re-review disposition: ship for the scored fix; no direct regressions. Documentation agent hit its usage limit; the final documentation audit used the documented inline fallback and reconciled obsolete grid descriptions without changing shared tokens.

Release complete: 57 unit tests, build and NSIS installer passed; 19 source desktop tests and the same 19 packaged-executable tests passed, one live AI test skipped in each run. Archive contains no .env or illustrative library fixtures. Full results and installer SHA-256 are in docs/verification-library-index.md and release/SHA256SUMS.txt. No Git integration applies to this workspace.
