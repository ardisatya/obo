# Grammar summary simplification

User requests removal of Tandai sudah dipelajari and Lihat contoh jawaban from the learning Grammar summary. Keep optional ungraded writing, actual score/completion and the remaining lesson structure. Remove the disclosure and its UI only; authored course data remains byte-identical.

As with vocabulary, explicit lesson practice start/resume records study through existing markRead before showing the practice. Both the study record and all three answers remain required by the unchanged backend. Opening/reading/writing does not mark; cumulative review does not mark objectives. Mark failure leaves the existing attempt retryable, with no premature completion or new snapshot. Completed historical attempts without a read record can finish on explicit resume. Existing marks, scores, immutable keys, retakes, review behavior and saved drafts remain.

- [x] Observe RED for removed summary controls.
- [x] Remove controls/unused callback and CSS; adjust truthful progress copy and explicit-practice study recording.
- [x] Update meaningful UI tests for no navigation marking, saved study/three-answer completion, failure retry and historical snapshot resume.
- [x] Inspect desktop/compact dark summary; update product/design docs and sidecar.
- [x] Run npm test, npm run build and npm run test:e2e; record evidence.

No Git repository; source comparison `.local/grammar-summary-baseline`. Existing Airy Focus tokens/fonts and all authored content preserved; no new API/schema/backend grading logic.

Current evidence:16 targeted tests passed, including automatic-study write failure/retry and historical completed snapshot resume with unchanged question IDs/order. Build exit0;117 unit tests pass. Actual1536-light and760-dark summary captures inspected: removed controls absent, writing/status/navigation remain. Detector advisory is the pre-existing28px compact heading; not changed. Final full desktop suite:113 passed/1 opt-in live API skipped, exit0,3.4 minutes (.local/grammar-summary-final-e2e.log). Initial stale Kana progress assertion corrected with exact pre-start/post-start state checks; Kana5 passed.

All requested controls removed and mandatory verification complete.
