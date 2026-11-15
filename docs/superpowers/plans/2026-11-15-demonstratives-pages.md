# Demonstratives remaining pages implementation plan

> Execute inline with executing-plans/TDD; no subagents per user instruction. No Git repository exists. This ledger records progress.

**Goal:** Match the remaining six G007 Demonstratives pages to their supplied mockups, using their temporary copy, as already done for Makna.
**Spec:** User instruction2026-11-15 and `docs/mockups/inspiration-grammar/demonstratives-strand/{pola,contoh,penggunaan,perbandingan,latihan,ringkasan}.png`.
**Architecture:** Optional typed `demonstrativePages` payload on enhanced teaching. Compose and validate it explicitly. Scoped presentational components consume it; the shared lesson still owns section selection, focus, Kana, practice and writing state. No changes to scored question snapshots or base publication.
**Stack:** React/TypeScript, authored `.mjs`, existing CSS tokens, Vitest/Playwright Electron.

## Constraints and review focus

- Reuse Airy Focus/offline fonts, mint/sky/sand/danger roles, seven sections and whole-page scrolling.
- Only G007 receives this payload; other shells and legacy lessons retain their current compositions.
- Keep four saved scored questions, hidden answer keys and explicit-only completion; Selesai returns to the unit without marking study.
- Main-process source and approval boundaries remain. Preview changes do not publish content.
- Summary sample-answer button conflicts with an earlier explicit removal request; ask asynchronously while implementing independent panels. Preserve prior preference if no answer after a reasonable opportunity and record the assumption.

## Tasks

- [x] 1. Data contract: `src/learn-shared.ts`, `scripts/grammar-v2.mjs`, `scripts/grammar-v2-validate.mjs`, `content/learn/grammar-v2/G007.mjs`. Write RED composition/validation tests, add optional complete payload, validate all Japanese and nested text, preserve question objects. Expect relevant Vitest tests GREEN.
- [x] 2. Presentation: create `src/DemonstrativePanels.tsx` and scoped `src/demonstrative-pages.css`, integrate explicit branches into `src/LearnLesson.tsx`. RED Electron checks for headings/table/bubbles/steps/corrections/intro; keep actual Practice and summary choice. Expect six panels, focus/navigation and read-only progress tests GREEN.
- [x] 3. Verify: inspect one batched desktop-light/compact-dark round; fix material findings once and confirm at most once. Run `npm test`, `npm run build`, `npm run test:e2e`; update PRODUCT/DESIGN/sidecar/authoring docs and record exact outcomes. No installer or independent approval claimed.

## Ledger

References inspected inline. Current six pages initially used the generic enhanced renderer; mockups require explicit per-section structure. User answered the summary question: keep “Lihat contoh jawaban” removed and retain ungraded writing. This is the explicit exception to the summary raster, alongside the persisted Kana control. Do not add a sample-disclosure feature.

Data regression RED confirmed missing reference payload, then GREEN10/10 composition/draft checks. Added optional typed/validated demonstrativePages; all copy is transcribed from the six mockups, with required Japanese annotations. Stored four-question bank is unchanged. Panels split into DemonstrativePanels.tsx and scoped CSS; shared GuidedLesson owns navigation, grading and writing. Initial Electron failures were test selectors counting both mounted numbered lists (visible Usage and hidden Summary); scoped the selectors. Reference test then passed1/1, covering all six pages at1536x1024/light and760x620/dark with text-overflow/footer checks and read-only progress.

First batched visual pass found callout paragraphs constrained by the generic75ch rule: a373.40625px shortfall against the reference's full-width note. Added bounding-width regression RED, then strengthened scoped callout specificity. Other structures match the references. Summary keeps actual ungraded textarea/draft behavior per the user's answer. Selesai is enabled only for actual completed progress and exits without recording study or changing answers. Final confirmation/full-suite checks pending.

Confirmation pass: final7/7 focused Electron tests pass (`.local/demonstratives-pages-focused-final.log`), including saved four-question grading, immutability, production writing through Settings, full-width notes, all seven panels/themes/sizes and Selesai exit without changing completion. All146unit tests pass (`.local/demonstratives-pages-unit-final.log`); standard build/typecheck passes (`.local/demonstratives-pages-build-final.log`), with the existing nonblocking Vite chunk warning. Detector returns[] (`.local/demonstratives-pages-design-detect.json`). Final desktop/light and compact/dark captures inspected, including dialogue and summary/footer; no material defect remains. No additional visual iteration. PRODUCT/DESIGN/sidecar/authoring guide updated. Full E2E run pending.

Self-review (no subagents, per user): checked optional-data composition/validation and Japanese annotations, scope isolation to G007, shared section focus/Kana/draft lifecycle, real Practice snapshots, all four saved answers required for completion, disabled/enabled Selesai behavior, and unchanged published base. Removed the sample-disclosure branch entirely after the user's answer. Non-reference navigation keeps its original busy/next behavior. No Critical/Important findings. Mockup language is temporary supplied copy, not independent editorial approval; no release/installer/API call is requested or claimed.

Complete2026-11-15: full `npm run test:e2e` passes145executed tests,1opt-in live API skipped,146discovered (`.local/demonstratives-pages-e2e-final.log`,4.4minutes). Together with146/146unit tests, successful standard build/typecheck,7/7focused Electron tests and bounded visual confirmation, all tasks are complete. Published grammar resource remains SHA256 `3983e02fac016ce5bcee638fc157341f0a9ce746adac00b57db3081478fd4f5d`. Restart via `npm start` and open G007 to view all seven reference panels. No subagents used. The user-confirmed exception is ungraded writing in place of the removed sample-answer control.
