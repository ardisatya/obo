# Lexicon all-units integration plan

> **For agentic workers:** Execute inline using superpowers:executing-plans. No Git repository or branch/commit steps apply.

**Goal:** Make the supplied Unit02–20 files usable in the existing approved local learning flow.
**Architecture:** A deterministic aggregate and source manifest feed the compiler, draft builder and exact-source review gate. Lexicon accepts literal Japanese with optional valid legacy readings; grammar remains strict. Catalog notices reflect real availability.
**Spec:** `docs/superpowers/specs/2026-11-14-lexicon-all-units-design.md`
**Stack:** Node ESM, TypeScript/React, Vitest, Playwright Electron.

## Task 1: Source integration and validation

- [x] Observe failing tests for all900 draft items and literal-Japanese lexicon compatibility.
- [x] Add the source aggregate/manifest, update compiler/build/review-record tooling, retain unchanged author files and release gates.
- [x] Verify all20 units, exact IDs/coverage, invalid annotations, and source/approval integrity.

## Task 2: Availability-aware UI and desktop checks

- [x] Derive catalog notices from actual availability while preserving source-reference fallback.
- [x] Verify Unit02 and Unit20 vocabulary/kanji preview, material, practice, restart and explicit import using temporary preview data/profiles.
- [x] Preserve the existing stroke behavior; add no new stroke work.

## Task 3: Verification and documentation

- [x] Run npm test, npm run build, npm run build:local and npm run test:e2e; report any unrelated grammar/editorial blockers precisely.
- [x] Inspect relevant desktop/compact screenshots and obtain a final code review.
- [x] Update authoring instructions and product/design surface documentation; record results.

Implementation and validation are complete; exact check outcomes and publication limitations are in `2026-11-14-lexicon-all-units-validation.md`. The expanded source is available through the existing local preview workflow, without claiming editorial approval for release.
