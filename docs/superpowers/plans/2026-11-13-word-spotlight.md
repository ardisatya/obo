# Word Spotlight Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans inline task-by-task. The user selected the mockup and explicitly requested implementation; proceed within that approval.

**Goal:** Apply the approved centered Word Spotlight layout to existing vocabulary lessons without changing learning semantics.
**Architecture:** A focused presentational WordSpotlight component consumes safe material/progress and existing callbacks. Lexicon retains persisted navigation, reading state, marks, practice, import and async guards. Kanji keeps the incumbent renderer; no main-process changes.
**Tech Stack:** React19/TypeScript, shared token CSS/offline fonts, existing Electron IPC, Vitest/Playwright.
**Spec:** `docs/superpowers/specs/2026-11-13-word-spotlight-design.md`.

## Global constraints

Approved comp `docs/mockups/vocabulary-lesson/01-word-spotlight.png`; shared Airy Focus foundations remain fixed. Real content/progress replace illustrative state. Preserve explicit completion,2/10-question snapshots, source-only restrictions and persisted positions. No content/schema/IPC/AI/FSRS change. No Git repository; baseline `.local/word-spotlight-baseline`; prior visual build archived under `.local/word-spotlight-prior-build`.

## Review focus

- Last/first batch words: no out-of-range navigation; explicit mark-all and session practice remain available.
- A single-item or reference entry: no fabricated batch controls or learning actions for references.
- Reading/keyboard/Settings/track changes: focus and state persist predictably without marking study.
- Long Japanese words/usage and minimum viewport: all controls reachable without horizontal clipping.
- Existing individual/batch sessions: navigation/read marking does not create attempts or reset saved answers.

## Tasks

- [x] Task1 — RED→GREEN lesson integration. Add `tests/e2e/word-spotlight.spec.ts` for approved structure and navigation/reading/progress invariants; run before implementation to prove missing layout. Create `src/WordSpotlight.tsx` and `src/word-spotlight.css`; integrate vocabulary item/batch rendering into `src/Lexicon.tsx`, keeping parent-owned callbacks and Kanji renderer. Add keyboard focus handling, actual counts/status/scores and single/reference/batch-edge adaptations. Adapt incumbent vocabulary-only session practice selectors to the approved Latihan sesi label, preserving assertions. Run focused UI suite and build.
- [x] Task2 — final evidence/review/docs. Capture actual1536×1024 and1366×900 light plus760×620 dark/long/reference/edge states. Compare against the approved comp, run the detector once, then full npm test/build/E2E. Obtain one fresh independent visual/code review; fix material findings with regressions. Update PRODUCT, DESIGN, sidecar, README and mockup selection record, preserving foundations. Record final results here.

## Ledger

User approval is option1 Word Spotlight plus explicit implementation request. The existing Session Focus homepage and learning rules remain authoritative. Mockup reading-visible 名前 is a demonstration state; initial reading preference remains the incumbent hidden/reveal behavior. Sources copied without credentials; no Git operations. Native inline execution continues the current authorized workflow.

Task1 complete: initial layout regression failed before the new component (`.local/word-spotlight-ui-red.log`). Focused final suite5/5 passed (`.local/word-spotlight-ui-final.log`) across isolated profiles: real lesson content and font roles, read-only keyboard/chip navigation and persisted positions, mark failure/retry, explicit read plus2-question completion and snapshot reopening, last-word mark-all plus10-question practice/restart, Settings/track reading and scroll, explicit import cancellation, long Japanese terms at actual1366×900/760×620, single item and source reference boundaries. Accessible exercise names retain their established labels and describe question counts separately. One test locator incorrectly retained a closed page after restart; recreated it against the new window without changing runtime behavior or weakening assertions. Incumbent vocabulary session-practice labels adapted to Latihan sesi; assertions retained. Production build passed.

Task2 in progress: measured15 semantic comp regions, no raster plates. Pinned bundled Plus Jakarta Sans/Noto Serif JP override font-catalog guesses. Detector returned `[]`; full unit/E2E verification running. Actual1536×1024 comp comparison scores82% overall with local missing/contradicted text from crop offsets/font rendering; paired images were inspected and no automatic reproduction pass is claimed. Full actual desktop/minimum top+bottom/reference captures inspected for readable content and reachable actions. One fresh visual/code review and scoped documentation pass follow.

Task2 complete: production build passed, full unit117/117 and full desktop106 passed/1 opt-in live API test skipped (`.local/word-spotlight-full-unit.json`, `.local/word-spotlight-full-e2e.log`). Fresh independent visual/code reviewer returned **ship at the reviewed scope**, with no material findings, minors, rebuild or recapture. It inspected all6 captures, approved comp, side-by-side and worst region pairs; full captures contain the apparent crop-missing text/example. Review boundaries resolved: coordinator executed the complete E2E/build checks; independent documentation is complete and locally verified; unchanged Grammar/Kanji/Session Focus/main-process semantics retain regression coverage. Exact raster/font equivalence is not claimed, and native interaction evidence comes from the executed keyboard/Settings/restart/viewport tests rather than a reviewer-run browser. No unresolved decisions or deferred findings.

Independent documenter updated only PRODUCT, DESIGN, design sidecar, README and mockup README. Local comparison confirms existing extensions, component snippets, token frontmatter and src/design-system.ts preserved. No runtime code changed after passing final tests/review. Review record: `.impeccable/review/word-spotlight-finish-review.md`; validation: `docs/superpowers/plans/2026-11-13-word-spotlight-validation.md`. All planned work complete; baseline/evidence retained without Git operations, profile installation or live API calls.
