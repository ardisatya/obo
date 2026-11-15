# Particles reference pages implementation plan

> Execute inline with executing-plans/TDD; no subagents. No Git repository exists.

**Goal:** Match all seven G033 preview pages to `docs/mockups/inspiration-grammar/particles-strand/`, using temporary mockup copy.
**Architecture:** Optional validated Particles meaning/pages data; reuse existing reference formation/example/comparison/practice/summary panels. Add only the focus-model and paired-boundary composition specific to Particles. Shared lesson retains focus, Kana, writing and saved Practice.
**Constraints:** Airy Focus/offline fonts/tokens; no sample-answer control, no automatic completion or AI; four existing questions and historical snapshots unchanged; base publication untouched.

- [x] Data/RED: add composition/validation and Electron reference regressions; observe missing payload/old structure failures.
- [x] Implement: extend shared reference data where needed, add G033 mockup copy, Particles meaning/usage, and integrate optional branches without lesson-ID logic.
- [x] Verify: bounded desktop-light/compact-dark inspection, one material fix batch if needed, npm test/build/test:e2e; update product/design/sidecar/authoring records and ledger.

## Ledger

All seven source PNGs inspected. User's previous confirmation applies: retain ungraded writing, omit sample-answer controls. Reuse shared reference panels instead of duplicating six pages. Copy remains draft and is not independently editorial-approved.

RED confirmed absent meaning/pages payload and generic goal block (`.local/particles-pages-data-red.log`, `.local/particles-pages-ui-red.log`). Added typed optional particles variant, nested copy/annotation/case validation, explicit title amendment, and G033 temporary mockup copy while preserving its four questions. Relevant data/draft tests11/11 pass. Added ParticleMeaning/ParticleUsage and reused existing formula/examples/comparison/summary; shared reference grid now uses a neutral attribute name for both strands. Local build/typecheck passes after adding the test-only module declaration for G033. Combined Particles/Demonstratives Electron verification in progress.

Verification so far: combined10/10 focused Particles/Demonstratives Electron tests pass (`.local/particles-pages-focused-e2e.log`), including all seven page structures, read-only navigation, keyboard heading focus, Kana on every page, compact/desktop themes, saved four-question grading/completion, writing through Settings and Selesai exit. One batched desktop-light/compact-dark visual pass inspected; no material layout defect, no polishing loop or extra fix round required. All147unit tests pass (`.local/particles-pages-unit-final.log`); standard build/typecheck passes (`.local/particles-pages-build-final.log`); design detector returns[] (`.local/particles-pages-design-detect.json`). The pre-existing Vite chunk/color warnings are nonblocking. Full E2E pending.

Self-review performed inline because subagents are explicitly disallowed. Checked data-driven scope and variant validation, nested Japanese readings, preservation of scored questions and historical keys, common-panel reuse, shared layout-hook rename, conditional meaning/usage rendering, local draft/preferences/focus, and base publication gate. No Critical/Important findings. Supplied temporary grammar copy is not independent editorial approval; no installer or live API test is claimed. PRODUCT/DESIGN/sidecar/authoring guide updated.

Complete2026-11-15: full `npm run test:e2e` passes148executed tests with1opt-in live API skipped,149discovered (`.local/particles-pages-e2e-final.log`,4.3minutes). All147unit tests, standard build/typecheck and combined10focused Electron tests pass. All seven Particles panels match the supplied structure/copy, with the confirmed ungraded-writing/no-sample-button exception. Published grammar remains SHA256 `3983e02fac016ce5bcee638fc157341f0a9ce746adac00b57db3081478fd4f5d`. Restart through `npm start` and open G033 to inspect the local preview. No subagents used.
