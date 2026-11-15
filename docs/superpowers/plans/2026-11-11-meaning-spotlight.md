# Meaning Spotlight Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans for inline execution. This workspace has no Git repository; use source snapshots and do not create branches or commits.

**Goal:** Apply the selected Meaning Spotlight Makna UI and a moderately expanded G001 explanation.
**Architecture:** Extend optional authored teaching metadata; retain existing meaning and examples as fallback content. Render semantic literal text in the existing mounted guided lesson, preserving state and IPC.
**Tech Stack:** React, TypeScript, local JSON, Electron, Vitest, Playwright.
**Spec:** `docs/superpowers/specs/2026-11-11-meaning-spotlight-design.md`.

## Global constraints

Airy Focus tokens and offline fonts; G001-only content revision; no changes to questions, grading, FSRS, AI, saved progress, schema or other lesson sections. Seven agreed short labels. No HTML mockup deliverable.

## Review focus

Long prose must stack without clipping; furigana/Settings state must survive; old lessons must render without optional metadata; grading data must remain absent from lesson IPC; G002–G132 must be deeply equal to the baseline.

## Tasks

- [x] Add failing content-validation and real Electron assertions for G001 trial content, index labels, spotlight composition and non-mutating navigation.
- [x] Extend `src/learn-shared.ts`, validator, G001 guide and `src/LearnJapanese.tsx` literal mixed-language text rendering; implement `src/LearnLesson.tsx` / `src/guided-lesson.css` composition and responsive states.
- [x] Obtain independent G001 editorial delta approval against `.impeccable/review/meaning-spotlight-baseline/`, update bound review provenance without claiming a new full-range review, record review and compile course.
- [x] Run targeted checks then all required npm suites; capture real light/dark desktop/compact G001 and long-lesson evidence, inspect and fix boundedly.
- [x] Obtain independent finish/code review and documentation reconciliation; update PRODUCT and scoped documentation, preserve shared token definitions. Record final evidence here.

## Completion evidence — 2026-11-12

- RED confirmed: two new content tests failed on absent trial metadata/validation; Electron assertion failed on the missing Isi materi index before implementation.
- `npm test`: 87 passed across13files. `npm run build`: exit0. `npm run test:e2e`:82passed,1optional liveAPI test skipped (83total). Targeted Spotlight/guided six-test pass also completed.
- Sixteen real Electron captures and eight layout reports cover G001/G088,1536×1024/760×620,light/dark,top/scrolled meaning. Furigana/Settings state and non-mutating section navigation passed. G088 is long-pattern/fallback coverage, not a claim of exhaustive worst-case prose testing.
- `.impeccable/review/meaning-spotlight-content-scope.json`: G001 is the sole changed objective; all questions and course structure unchanged.
- Independent editorial delta approval: `.impeccable/review/meaning-spotlight-editorial-review.md`;108words across example/function explanations. Updated bound range report/manifest; no new full-range certification.
- Independent visual/code disposition **ship**: `.impeccable/review/meaning-spotlight-finish-review.md`. Documentation reconciliation: `.impeccable/review/meaning-spotlight-documentation-review.md`, no material mismatch. Shared DESIGN/token files preserved. Detector ran once; only incumbent28pxcompactheading advisory remains.
- The subsequent grammar-structure PNG recommendations in `docs/mockups/grammar-explanation-structure/` are proposals only, excluded from this implemented scope. No new mockup HTML, installer/version bump or live-data installation performed.
