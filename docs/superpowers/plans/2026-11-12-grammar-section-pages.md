# Grammar section pages implementation plan

> **For agentic workers:** Use superpowers:executing-plans for inline work. This workspace has no Git repository; use task snapshots, no branches/commits.

**Goal:** Apply seven approved lesson page structures using current authored content.
**Architecture:** Keep the mounted guided lesson and safe practice IPC. Add section-specific presentation and sequential lesson practice, scoped CSS for the shared compact frame, and no new data fields.
**Tech Stack:** React/TypeScript, Electron, Vitest/Playwright, local JSON/fonts.
**Spec:** `docs/superpowers/specs/2026-11-12-grammar-section-pages-design.md`.

## Global constraints

No authored content, grading, schema, reader, FSRS or AI changes. Airy Focus tokens/offline fonts. All seven locked PNGs are the visual authority; mockup wording must not overwrite real lesson content.

## Review focus

Sequential practice must retain submitted feedback/focus and revisitable answers; Settings must not change question/section/draft; compact/long text must reflow; content bytes stay identical; next-section/material navigation must not silently complete lessons.

## Tasks

- [x] Add and observe failing real Electron checks for the shared frame, open example rows, reordered comparison, summary and single-question practice.
- [x] Implement compact lesson frame/section presentation in `src/Learn.tsx`, `src/LearnLesson.tsx`, `src/guided-lesson.css`; extend `src/LearnPractice.tsx` with lesson-only presentation and footer navigation.
- [x] Update old stacked-question test/package-verification expectations; run targeted regression, inspect all seven sections and compact/dark fallback, batch any material corrections.
- [x] Run required npm suites and course-byte identity check; detector once. Obtain independent finish/code review and documentation reconciliation; update product/scoped design guidance without changing shared foundation tokens.

## Rulings and verification

- No semantic guide fields were added. Existing formation notes remain notes, summary rows use neutral Poin1/2/3, comparison sides use neutral labels, and usage rows reuse existing examples. This obeys the user's editorial deferral rather than inserting mockup prose into132 guides.
- Actual read/score controls are located in Ringkasan, with a persistent header practice shortcut and secondary all-sections mode. Next-material navigation does not mark read; cumulative reviews keep their existing path.
- Native viewport assertions exposed a fractional footer edge of about0.05px. Tests now allow only0.5px geometry tolerance plus99% visible-area minimum; no clipped controls were accepted or hidden.
- `npm test`:87passed/13files. `npm run build`:exit0. `npm run test:e2e`:85passed,1optional liveAPI skipped (86total). Three new structure/state tests and nine targeted grammar regressions passed.
- Course bytes identical to baseline: SHA-256 `c9e5c7d1452cfae777d4593998305cf20d128060f4cb52494650b4ace38af817`; includes132 objectives, teaching, questions/keys and metadata.
-24real captures cover every G001 section at1536/light,760/dark top+body and G088 long-pattern fallback. Capture waiting was corrected to await IPC/font readiness before the final batch. No pixel-identical certification claimed.
- Independent finish/code review: `.impeccable/review/grammar-pages-finish-review.md`, disposition **Ship**, no material findings. One detector pass left only the incumbent28pxcompactheading advisory.
- Documentation reconciliation complete: `.impeccable/review/grammar-pages-documentation-review.md`. Local `DESIGN.md` component and `extensions.grammarLessonPages` record the seven pages; JSON parses and pre-existing shared foundations are preserved. README/authoring docs now describe sequential lesson questions. No application/source/test changes followed final verification; documentation-only edits do not require repeating the suites.
- Runtime version/installer remain unchanged for this workspace UI pass. Approved PNGs are references, not runtime images or a claim of pixel-identical output. No new mockup HTML, live API calls or user-profile installation performed.
