# Time & Counters Balanced Tutor Implementation Plan

> Execute inline without subagents, following the user's preference. Use the approved PNGs as the design specification.

**Goal:** Apply all seven approved G018 mockups to Obo's local authoring preview.

**Architecture:** Add optional `timeCounterPages` with a complete tutor payload. Dedicated Makna/Pola components model named clock endpoints and an intervening duration, and flexible formula groups with aligned worked examples. Reuse the five shared tutor panels; retain the generic legacy renderer when the payload is absent.

**Tech Stack:** Existing React/TypeScript/Electron, Airy Focus CSS tokens, MJS content/composer/validation, Vitest and Playwright.

**Spec:** `docs/mockups/grammar-balanced-tutor/time-counters/README.md` and its seven PNGs/exact prompts.

## Constraints and review focus

- Preserve G018's four scored questions, answers/feedback and canonical metadata. Historical snapshots retain their own prompts and count.
- Distinguish semantic clock points from a duration. The one-hour Makna quote must agree with its translation and diagram; the diagram is illustrative, not an exact promise.
- 四時ぐらい is grammatical: neutral sky alternative without deletion marks. 三時間ごろ remains a form correction with deletion markup.
- Formula groups, rows and explanation lists have no arbitrary quotas; required lists contain at least one item. Each formula has the two semantic slots base + marker.
- All authored Japanese supports Kana. Browsing/writing never record study; saved answers control Selesai. Writing survives Settings without a model-answer button.
- Preserve shared tokens, bundled fonts, reviewed resources and unrelated workspace edits. No commit, push or publication.

## Tasks

- [x] Add failing unit coverage for composition, semantic timeline, aligned formula data, corrections, Kana, historical snapshots, old-renderer compatibility and malformed authoring.
- [x] Implement typed/validated optional time-counter data, dedicated Makna/Pola and shared-panel integration; apply exact approved G018 copy.
- [x] Add desktop coverage for all seven pages, real practice, writing, keyboard focus, Kana and desktop/compact themes; extend the six-strand matrix.
- [x] Run unit tests, typecheck, build, preview and desktop tests. Inspect batched captures, run the design detector once and review changes inline.
- [x] Update product/content/shell/mockup documentation and record verification evidence.

## Decisions

- The approved mockup fixes the visual/content direction, so implementation proceeds using existing React/Electron components.
- The timeline uses named start/duration/end fields; these are semantic roles, not a fixed explanatory-list quota. Formula groups remain a flexible list.
- The common comparison closing becomes optional so the comparison can end with its two substantive corrections, as shown in the mockup. Existing nonempty closings remain unchanged.

## Verification evidence

- RED: new G018 unit coverage initially reported 16 failing tests and one passing old-renderer compatibility case. GREEN: final `npm test -- --maxWorkers=2` passes all 263 tests across 40 files, including 19 new time-counter cases.
- `npm run build` passes, including `tsc --noEmit`. `npm run learn:preview` passes. Targeted desktop run of `time-counter-pages.spec.ts` and `grammar-revamp.spec.ts` passes all 11 tests (31.4 seconds).
- G018 questions/feedback SHA256 remains `1ecadcead951c6ecffc13efd39514e2ea85e25f562d982ac27112bf0d0f1d3c3`. Historical three-question snapshots retain their actual count and prompt instead of new question headings.
- Batched visual review inspected all seven pages in desktop light and compact dark captures under `.impeccable/review/time-counter-*`. Timeline endpoints are below a distinct interval, units/one-hour copy agree, both formula groups align, comparison distinguishes form errors from grammatical alternatives, practice is unanswered and writing is ungraded with actual completion. All section footers are reachable by scrolling.
- Impeccable detector ran once over the four affected UI files: `[]`, exit 0. `git -c core.whitespace=cr-at-eol diff --check` passes.
- Inline review checked recursive annotation validation of timeline/formula/reminder fields, flexible authored lists, active question-ID checks, optional comparison-closing behavior, generic renderer compatibility and shared-token reuse. No subagents were used.
- Full `npm run test:e2e`: 164 passed, one opt-in live API test skipped (5.0 minutes, exit 0). No desktop failures.
