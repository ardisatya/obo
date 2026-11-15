# Vocabulary Session Focus Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans inline to implement this plan task-by-task. The user already approved the mockup and explicitly requested implementation; continue without another approval gate.

**Goal:** Apply the approved Session Focus composition to the Kosakata Jepang homepage using real course state.
**Architecture:** A focused VocabularyHome component consumes the existing safe catalog/unit data and callback-driven navigation. Lexicon retains ownership of loading, persisted routes, item/practice mutations and import; Kanji continues its incumbent view. Add one read-only practiceStarted batch boolean, without new schema or IPC.
**Tech Stack:** React19/TypeScript, existing token CSS/offline fonts, Electron IPC, SQLite, Vitest and Playwright.
**Spec:** `docs/superpowers/specs/2026-11-13-vocabulary-session-focus-design.md`.

## Global constraints

Approved comp: `docs/mockups/vocabulary-homepage/02-session-focus-v2.png`; fixed shared Airy Focus tokens and offline fonts. All20 canonical units; only Unit01 supports sessions/practice/import. Actual progress replaces illustrative10/40. No new grading/completion/FSRS/AI/content/schema behavior. No Git repository or installation; baseline in `.local/session-focus-baseline`, prior visual-build state copied to `.local/session-focus-prior-build`.

## Review focus

- All-complete and partial sessions: truthful status, explicit reopen, no automatic new attempt.
- Long Japanese words/meanings: wrapping and reachable CTA at760×620.
- Rapid unit changes and a late rejection: newer content survives, retry remains read-only.
- Settings/track changes while scrolled: selection, scroll and exercise snapshots retained.
- Full word directory/reference-only navigation: all entries and explicit imports remain reachable.

## Tasks

- [x] Task1 — safe state and homepage RED→GREEN. Add a store regression proving batch practiceStarted changes only after explicit practice creation and never leaks keys/mutates during unit reads. Add `practiceStarted` to `src/lexicon-shared.ts`/`electron/lexicon-store.ts`. Add desktop Session Focus tests for read-only selection, real progress/next session, explicit start/continue, full directory, unit selector/reference-only behavior, keyboard/Settings/restart and async retry. Implement `src/VocabularyHome.tsx`/`src/vocabulary-home.css`; integrate vocabulary-only into `src/Lexicon.tsx`, leaving the existing word-list markup reusable. Run focused store/desktop tests. Adapt incumbent vocabulary selectors to the new approved navigation without dropping assertions.
- [x] Task2 — visual/behavior verification, documentation and final review. Capture1536×1024/1366×900/light and760×620/dark, including long-word/all-complete/reference states; inspect bounded batches against approved comp. Update PRODUCT, DESIGN, design sidecar, README and mockup selection record. Run npm test, npm run build, npm run test:e2e. Obtain one fresh independent whole-change code/visual review, fix material findings with regressions, record results and any limitations here.

## Ledger

Approval: user selected option2 and requested applying Session Focus. Native inline execution follows the existing workspace workflow. Mockup numbers are demonstration state; shared tokens and real runtime data take precedence over generated pixel/font/text artifacts. Prior global Impeccable build belonged to Curriculum Index and was archived before starting the approved comp's phase state. No credentials copied.

Task1 complete: store summary regression failed on missing practiceStarted then passed5/5 store tests; homepage regression failed on missing session syllabus before integration. Final focused UI suite5/5 passes (`.local/session-focus-ui-final.log`): read-only previews/progress/position, keyboard/Settings/track scroll, exact next session after actual completion, saved partial exercise/restart, full directory and explicit bulk selection, all20 reference units, real1366×900 and760×620 with long Japanese words, pending unit changes/stale failure/retry, and all-complete reopening without a new attempt. Long-word fixture corrected from Sesi8 to actual Sesi7 after inspecting the canonical item IDs; authored/runtime content unchanged. Async navigation test reproduced the old selector disappearing while a unit load was pending, then passed with persistent navigation chrome and guarded newer-unit results/errors (`.local/session-focus-async-red.log`).

Task2 in progress: `npm run build` passed and full unit suite117/117 passes (`.local/session-focus-full-unit.json`); full desktop suite running. Detector returned `[]`. The approved comp was measured into24 semantic regions with no raster plates. Pinned offline Plus Jakarta Sans/Noto Serif JP override the font fingerprint engine's catalog guesses. Actual UI and paired crops inspected at1536×1024; two-column topology, sessions, word chips, quotation and CTA are present. Mechanical comp comparison reports77% overall with local missing/contradicted text classifications caused by offsets/pinned-font rendering, so it is advisory and is not recorded as a passed reproduction gate. Fresh independent visual/code review will judge the complete desktop and compact evidence. Kanji/Grammar and shared token source remain outside the visual change.

Task2 complete: full desktop101 passed/1 opt-in live API test skipped (`.local/session-focus-full-e2e.log`), full unit117/117 and production build passed. Fresh independent visual/code reviewer returned **ship at the reviewed scope**, with no material or deferred minor findings after inspecting all5 screenshots, approved comp and paired crops. It confirmed the apparent missing-meaning/example classifications are crop alignment artifacts; complete rendered content is present. Review boundaries resolved: full desktop outcome is now green; documentation was independently completed and locally checked; broader Kanji/Grammar/content/linguistic changes and live API calls were not part of this approved UI request, with incumbent regression coverage preserved and opt-in API behavior unchanged. No unresolved scope decisions or deferred findings.

Independent documentation pass updated PRODUCT, DESIGN, design sidecar, README and mockup selection record; local validation confirms shared token frontmatter and component snippets preserved. Source design-system.ts remains byte-identical. No code changed after the passing final tests/review. Actual runtime data replaces mockup demonstration data as specified. The mechanical image-diff phase remains advisory/open rather than falsely marked passed; human-readable independent evidence is `.impeccable/review/session-focus-finish-review.md`. Validation: `docs/superpowers/plans/2026-11-13-vocabulary-session-focus-validation.md`. All planned work complete; baseline and evidence retained without Git operations or installation.
