# Vocabulary and FSRS — approved implementation

User approved the conversational plan and requested implementation. This file preserves the binding requirements and execution ledger in the repository-free workspace.

## Requirements

Airy Focus local Hafalan area; vocabulary-only card front; reveal reading/meaning/source contexts then Again/Hard/Good/Easy; dictionary meaning with explicit optional Indonesian AI; preview form creates/selects deck; unknown words editable manually; preserve compact selection AI pill. Marks persist at exact source occurrence. Same term+reading in same deck appends unique contexts without resetting progress or edited meaning; different decks independent. Deck/card management includes create/rename/edit/move/suspend/delete. Source snapshots survive source-book deletion.

FSRS-7 via ts-fsrs6.0.0 and local optimizer binding0.6.0. Full per-deck settings: retention90%, new20/day, reviews unlimited, learning1m/10m, relearning10m, max36500d, local day04:00, fuzz false, editable/reset34 weights. Changes apply to future reviews without mass rescheduling. Transactional grade, replay prevention, one-step active-session undo. Optimizer worker supports progress/cancel/results preview/explicit apply and rejects stale configuration. UTC storage; local study-day counters. Native Windows packaging required.

## Boundaries and shared interfaces

`src/study-shared.ts` is the authoritative DTO/API contract. `OboApi.study` groups methods; legacy APIs unchanged. Storage new `StudyStore(db)` in electron/study-store.ts; scheduler exports agreed below. Root owns main/preload/reader/App integration. UI files are separate from root integration. No Git repository/worktree exists.

## Tasks

- [x] Scheduling and optimizer: real package validation, serializable FSRS state, all four grade previews, local day semantics, worker training; failing then passing tests.
- [x] SQLite migration/store: schema2, deck/card/source/review data, dedup, limits/queue/transactions/undo/revisions; failing then passing tests.
- [x] Hafalan UI/save form: deck list/detail/card editor/settings/optimizer/review keyboard, reader source preview and AI opt-in; Airy Focus states.
- [x] Root IPC/reader integration: main validation, source reconstruction, marks without EPUB mutation, navigation and exact entry choice.
- [x] Integrated E2E/regressions, visual review, documentation, 1.2.0 installer and native packaged checks.

## Ledger

Ruling: execute directly in authorized repository-free workspace. Separate modules with fixed contracts allow focused parallel implementation as directed by the subagent development skill. No branch or commit claims.

Pre-flight: scheduling feeds storage; both consume study DTOs; UI consumes only StudyApi; root canonicalizes source selections before storage/AI. Dates cross IPC as strings. Shared file mutations remain root-owned.

Implementation rulings: official FSRS-7 model with allowModelOverride:false preserves user learning steps. Native training uses float32; official clipFSRS7Parameters normalizes boundary rounding before strict validation. Preset/current unchanged trainer results never overwrite custom weights. No arbitrary minimum-card threshold; usable training history determines outcome.

Final code review corrected the CardEditor StrictMode lifecycle and made card moves transfer all review records transactionally. Both affected deck revisions invalidate stale optimization snapshots; moved same-day activity belongs to the destination. Regression first failed for missing moved history, then passed with schedule/history/limits and deletion coverage. Reviewer's final assessment: ready, no further actionable findings.

Visual review found one footer spacing issue; flex sizing now reserves the panel's bottom inset. Both desktop and 800x700 recaptures received disposition: ship for the scored fix. Detector ran once, advisory-only local study typography/keycap sizes are documented in DESIGN.md and the sidecar.

Final release: 55 unit tests passed, TypeScript/renderer/Electron build passed, 17 source desktop tests passed with one opt-in live AI test skipped. NSIS 1.2.0 built; all 17 tests also passed against the packaged executable, including real native training/apply/cancel/stale/restart. Archive contains the native bindings and fonts, with no .env. Full evidence is recorded in docs/verification-vocabulary-fsrs.md and release/SHA256SUMS.txt. All planned work is complete.
