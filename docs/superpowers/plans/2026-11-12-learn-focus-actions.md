# Learn Focus Actions Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans inline. The user selected and authorized the Focus Actions PNG in this conversation; no further design approval is required.

**Goal:** Apply the approved paired lesson/contents buttons and separate mint cumulative-review panel to the existing catalog.

**Architecture:** Change only LearnCatalog rendering and curriculum-index styles, retaining its callbacks, preview loading, saved position and course data. Review start/continue/results labels reflect available saved state. Keep all four review contexts reachable by selecting their five-unit group; remove the duplicate progress-row resume shortcut.

**Tech Stack:** React/TypeScript, existing CSS tokens, Lucide icons, Electron Playwright tests.

**Spec:** docs/mockups/learn-catalog-actions/01-focus-actions.png and README.md. Approved Airy Focus, PRODUCT.md and DESIGN.md remain the visual authority.

## Constraints and review focus

- No Git repository; no commits/worktrees. No curriculum, approval, persistence or main-process changes.
- Charcoal primary and outlined contents capsules share a desktop row, minimum 44px targets. Stack when the inspector is narrow.
- Review panel uses semantic mint colors, actual unit coverage and actual question count. Its explicit button opens the existing review handler.
- Compact windows must scroll to every control without hiding content behind fixed actions. Preserve loading/error recovery and keyboard selection.
- Verify review start, partial-session resume, completed results and all four contexts; contents must open the selected unit without implicitly completing anything.

## Task 1: Implement and verify the approved catalog actions

- [x] Adapt existing catalog/review E2E assertions for explicit panel action; add visible hierarchy and geometry checks to existing tests.
- [x] Run focused checks before implementation to confirm the new panel is absent.
- [x] Update src/LearnCatalog.tsx and src/curriculum-index.css; update dependent existing review selectors in tests/e2e/learn.spec.ts.
- [x] Build local preview, run focused tests and inspect desktop/compact light/dark screenshots together. Make at most one correction pass.
- [x] Update PRODUCT.md, DESIGN.md and .impeccable/design.json for the approved component extension; record validation.
- [x] Run npm test, npm run build and npm run test:e2e; retain honest reporting of the existing workbook/editorial release gate. Run the mechanical detector once on the final UI targets.

## Ledger

Ruling: On compact windows use normal scrolling for the inspector when the expanded action/review section cannot fit — preserves readable preview and reachable controls rather than shrinking the preview to zero.

Ruling: A completed review opens existing results; a currently saved review position shows continue; other contexts show start — no new attempt metadata or guessing about unknown historical sessions is introduced.

Ruling: Use neutral Buka review for a completed-history context — the existing progress flag records any completed attempt, so a saved retake could also be active. This avoids promising a particular session state without adding backend metadata.

Ruling: Correct two annotation-only source errors that blocked the required local build: G090 入り口[いりぐち] → 入[い]り口[ぐち], G104 今日 → 今日[きょう]. Keep Japanese wording and teaching prose unchanged. The rest of the newly edited content's display-reading coverage and editorial provenance are outside this UI change.

Evidence: The new review-heading regression failed before implementation. Initial post-change failures were in new test expectations: later reviews are cumulative from Unit01 rather than starting at06/11/16; externally completing a fixture through IPC requires remounting Learn before asserting fresh renderer state. Both assertions were corrected without modifying learning behavior. The refreshed light screenshot awaits saved theme state before capture.

Independent read-only review found no material code/visual issue. Detector ran once: only incumbent20px and28px local type advisories. Review paths and both action buttons were checked at1536×1024,1366×768 and760×620 in light/dark; controls remain at least44px and no horizontal inspector overflow was found.

Final validation: 91 desktop tests passed, 1 live API test skipped. Final build:local/typecheck passed. Unit suite96 passed/2 content failures (workbook provenance and new unannotated references without registry readings). Standard build remains editorial-gated. See .impeccable/review/focus-actions-validation.md for evidence and scope.
