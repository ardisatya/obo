# Kanji Spotlight Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans inline. No Git repository exists in this workspace; no branch or commit steps apply.

**Goal:** Apply the user-selected Kanji Spotlight mockup to Kanji practice.
**Architecture:** Opt Kanji into the shared practice Spotlight behavior and add scoped Kanji composition CSS. Keep all grading and saved-session APIs intact.
**Tech Stack:** React, TypeScript, shared CSS tokens, Playwright Electron, Vitest.
**Spec:** `docs/superpowers/specs/2026-11-14-kanji-spotlight-design.md`

## Constraints and review focus

Use existing Airy Focus/offline fonts and real session context/counts. Preserve answer locking, retry, previous review, restart resume, historical contexts and explicit retake/import. Retain catalog and lesson behavior. Compact light/dark layouts must scroll without clipping. No content, grading, schema or FSRS changes. Existing grammar-authoring blockers may affect full validation; report them without changing unrelated material.

## Task 1: Practice surface and regression coverage

- [x] Add and run a failing Kanji Spotlight desktop test for exact contextual reading question, neutral unsaved choices, saved feedback, two-column layout and session restoration.
- [x] Enable shared Spotlight in `src/Lexicon.tsx`; add `src/kanji-spotlight.css` for the scoped mockup composition.
- [x] Check retry without premature feedback, completion/last-question return/import/retake, compact wrapping and historical-context regressions.

## Task 2: Documentation, verification and review

- [x] Update PRODUCT.md, DESIGN.md, .impeccable/design.json and mockup selection metadata.
- [x] Run npm test, npm run build and npm run test:e2e, plus relevant app-only build if existing authoring gates block bundling.
- [x] Inspect desktop/compact light/dark captures, run the design detector and obtain a final read-only code review.
- [x] Record exact validation results and remaining unrelated blockers.

All planned Kanji UI work is complete. Exact checks and the unrelated grammar unit/build blockers are recorded in `2026-11-14-kanji-spotlight-validation.md`.
