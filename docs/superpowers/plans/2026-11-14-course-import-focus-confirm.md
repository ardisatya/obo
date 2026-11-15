# Course import Focus Confirm implementation plan

> **For agentic workers:** Execute inline with superpowers:executing-plans. No Git repository exists; no branch/commit steps apply.

**Goal:** Implement the approved single-item/session Focus Confirm importer for vocabulary and Kanji.
**Architecture:** Extend CourseImportDialog with safe metadata loading, read-only table and existing deck/save APIs. Add scoped CSS and minimal optional busy support to StudyDialog; pass real snapshot/session context from Lexicon.
**Spec:** `docs/superpowers/specs/2026-11-14-course-import-focus-confirm-design.md`
**Stack:** React/TypeScript, shared token CSS, Playwright Electron, Vitest.

## Review focus

Never import without loaded correct metadata. Ignore cancelled/stale reads; preserve source ID order and actual counts. Guard save from duplicate requests/dismissal. Keep duplicate edits/schedules and actual saved session scope. Verify native minimum scrolling, focus and both themes.

## Task 1: Implementation and regression coverage

- [x] Add and observe failing session-preview test before implementation.
- [x] Update `src/CourseImportDialog.tsx`, scoped `src/course-import.css`, `src/StudyDialog.tsx` busy affordance and `src/Lexicon.tsx` context.
- [x] Verify vocabulary/Kanji five-item and one-item cases, existing/default deck, cancellation, retry, late read and pending save, duplicates and compact layout.

## Task 2: Validation and documentation

- [x] Run npm test, npm run build, npm run build:local and npm run test:e2e; record unrelated existing blockers.
- [x] Inspect desktop and compact light/dark screenshots and run the design detector.
- [x] Obtain final read-only code review and update PRODUCT.md, DESIGN.md, sidecar and mockup selection metadata.
- [x] Record exact results and limitations in `2026-11-14-course-import-focus-confirm-validation.md`.
