# Verb Forms Balanced Tutor Implementation Plan

> **For agentic workers:** Execute inline, without subagents, as explicitly requested by the user.

**Goal:** Implement the seven selected G103 PNGs in Obo's local authored lesson preview.

**Architecture:** Add an optional, validated balanced-tutor presentation to VerbPages. Dedicated small panels consume authored data; GuidedLesson and the existing safe Practice retain navigation, snapshots, grading and completion. Existing reference lessons retain their current rendering.

**Tech Stack:** React, TypeScript, CSS tokens, Vitest, Electron Playwright.

**Spec:** `docs/mockups/grammar-balanced-tutor/verb-forms/README.md` and its seven PNGs.

## Global Constraints

- Reuse Airy Focus tokens and bundled Plus Jakarta Sans/Noto Serif JP.
- Preserve Kana preference, four authored questions, randomized options, historical saved sessions and actual completion.
- Keep authored content in preview; do not publish without the existing independent source review.
- No AI evaluation, model answer, studied button, automatic practice start or GitHub push.
- Work in the user-requested workspace; preserve all other authored edits. No subagents.

## Review Focus

- Older three-question sessions must use their own count and saved questions.
- Kana must cover explanatory prose, tables, notes and writing aids.
- Browsing and writing must never mark study or completion.
- Compact light/dark windows must scroll without clipped text or unreachable actions.
- Other strands and old VerbPages without the new optional presentation must remain usable.

### Task 1: Authored presentation and validation

Files: `src/learn-shared.ts`, `content/learn/grammar-v2/G103.mjs`, `scripts/grammar-v2-validate.mjs`, `tests/grammar-v2-content.test.ts`.

- [x] Add failing assertions for four formation variants, four stem rows, two corrections and required nested tutor fields; retain question IDs.
- [x] Run targeted Vitest and observe failure.
- [x] Add optional tutor data/types and validate each required field/list and annotations. Preserve scored questions byte-for-byte.
- [x] Run focused validation tests and regenerate preview.

### Task 2: Seven-page presentation

Files: `src/VerbTutorPanels.tsx`, `src/verb-tutor.css`, `src/LearnLesson.tsx`, `src/LearnPractice.tsx`, `tests/e2e/verb-pages.spec.ts`.

- [x] Update the reference expectations to the selected seven PNGs, unanswered practice, actual completion and ungraded writing aids.
- [x] Add data-driven panels for meaning strip, worked formation/tables, open examples, numbered usage, comparison/corrections and summary.
- [x] Add an opt-in Practice presentation using saved safe questions and feedback; keep grading and resume behavior.
- [x] Verify seven sections in desktop/compact light/dark, Kana, focus, Settings draft and saved completion.

### Task 3: Verification and documentation

Files: `PRODUCT.md`, `DESIGN.md`, this plan.

- [x] Document the scoped presentation without changing shared tokens.
- [x] Run typecheck, relevant tests, `npm test`, `npm run build`, `npm run test:e2e` and Impeccable detect.
- [x] Inspect real application screenshots; correct layout issues and rerun affected checks.
- [x] Record baseline failures separately; review changes directly without subagents.

## Execution record

Initial workspace: only `docs/mockups/grammar-balanced-tutor/` untracked. No implementation changes present. User explicitly requested no subagent; all implementation and final review will be inline.

Task 1 complete: targeted content validation failed on the old title, then passed with the new data. Damaged nested fields, missing steps, unannotated Japanese, nontext rubric items and invalid/duplicate question references are rejected. Raw `questions` payload compared against HEAD: identical. Preview regenerated successfully.

Task 2 complete: three G103 Electron tests passed. Three additional renderer tests cover historical three-question snapshots, Kana and the legacy optional-payload fallback. The six-strand integration test initially assumed the old generic concept class for every strand; its scoped selectors now recognize the approved tutor strip/note/table and the full six-strand test passes.

Final inline review: generic Practice keeps its original direct heading structure (needed by vocabulary/Kanji spotlight styles); the opt-in wrapper is restricted to tutor practice. No grade keys in the new payload, no changes to saved questions, no source publication or shared foundation change. Impeccable detect returned `[]`; whitespace check passes with CRLF treated as line endings. Desktop/compact light/dark screenshots inspected under `.impeccable/review/`.

Task 3 complete. The visual pass found the inherited one-column practice rule; a failing desktop-grid assertion now protects the two-column tutor layout, with one column at compact sizes. Final rebuilt screenshots confirm the fix. No further visual changes remain.

| Check | Result |
| --- | --- |
| `npm run build` (includes typecheck) | Passed; existing Vite chunk-size advisory only. |
| `npm run learn:preview` | Passed, 132 grammar lessons; published resources unchanged. |
| Targeted content/renderer tests | 4 passed (plus malformed-payload cases within the content test). |
| Final `playwright test tests/e2e/verb-pages.spec.ts tests/e2e/grammar-revamp.spec.ts` | 10 passed, including all seven pages, all six strands, desktop/compact themes, Kana, safe grading, saved completion and writing. |
| Full `npm test` | Initially 164 passed / 2 baseline failures. Later runs retained those failures and intermittently hit the existing 5-second publication-test timeout (last default run: 163 passed / 3 failed). Both publication-gate tests passed when rerun together with `--maxWorkers=1`. |
| Full `npm run test:e2e` | 153 passed / 2 failed / 1 opt-in live test skipped. The six-strand selector failure was corrected and passes in the final 10-test rerun. The remaining G005 preview selector failure is pre-existing and unrelated. |
| Impeccable detect / whitespace check | Passed. |

Remaining baseline issues: the active manifest contains 26 v2 overlays but an old test expects exactly six; G082's draft reading violates the required 2–3 sentences; the G005 preview test expects a generic meaning-example wrapper that its current authored layout does not use. These were not changed by this task.
