# Session-end vocabulary practice validation

Scope: user-requested simplification of Word Spotlight. Removed vocabulary studied/mark-all and individual practice controls. Footer has one primary progression action: Next, replaced by session practice on the last word. Explicit Hafalan import and the approved Airy Focus tokens/fonts remain.

Vocabulary practice entry records study for the actual immutable practice item IDs. Both answers per item remain required for completion. This applies to saved historical individual attempts as well as batches; those attempts remain resumable but have no new individual-entry action. Kanji/Grammar completion and all main-process APIs/schema/content/FSRS are unchanged. Navigation itself remains read-only.

Evidence:
- RED: `.local/session-end-red.log` failed because the individual practice control still existed before implementation.
- `npm test`: 117 passed; `.local/session-end-unit.log`.
- `npm run build`: exit 0; `.local/session-end-build.log`. Existing Vite chunk-size advisory remains.
- Impeccable detector: `[]`; `.local/session-end-detect.json`.
- Initial adapted desktop run: 12/15 passed. One resume test incorrectly tried to advance past the first unanswered question; corrected to answer it. Its dependent Kanji test lacked the setup after that failure.
- The existing shutdown race reproduced in the first full rerun (105 passed, 2 failed, 1 live API skip): Inspector-driven app.quit interrupted a synchronous SQLite row factory and before-quit closed its busy connection. The affected restart test timed out; its following shared-state test lacked setup. `electron/main.ts` now defers the first quit to the next event-loop turn, then performs the existing abort/terminate/close sequence. This allows the synchronous query stack to finish before database cleanup. No storage schema, data, or credential behavior changed. Final rerun uses the rebuilt application.
- Actual 1536px light and 760px dark screenshots inspected: retained Airy Focus type, palette and unclipped single-primary footer. Dedicated `.impeccable/review/word-spotlight-session-end-760.png` inspected at 760x620: last-word Latihan sesi and real ten-question count fully visible.
- Fresh independent review: no material source or visual findings. Minor deferred: on an initial batch practice-start failure, Coba lagi refreshes; repeat Latihan sesi to retry the action using the same saved snapshot. This existing recovery wording is outside the requested simplification.

Source comparison baseline: `.local/word-spotlight-session-end-baseline`. No Git repository or commit/branch operations.

Final full desktop verification: `npm run test:e2e` exited 0 with **107 passed, 1 opt-in live API test skipped**, in 3.0 minutes; `.local/session-end-final-e2e.log`. Both restart cases that exposed the busy-database shutdown race now pass. The full six-test Word Spotlight file passes, including historical individual attempts, write-failure recovery, all ten session answers, read-only navigation and compact captures. Final unit run is 117/117 and rebuilt application exits/builds successfully. No required checks remain pending.
