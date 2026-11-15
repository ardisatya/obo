# Word Spotlight: latihan di akhir sesi

User revision: remove studied-mark and individual-word practice controls; show session practice only at the last word. Preserve the approved Airy Focus presentation and explicit Hafalan import.

- [x] Add and observe failing desktop regression tests for removed actions, last-word practice, progress, recovery and resume.
- [x] Remove redundant controls/props/styles; record vocabulary study when starting/resuming practice, including historical saved attempts. Word navigation remains read-only; both answers still determine completion. Preserve Kanji and Grammar semantics.
- [x] Update affected desktop flows and product/design documentation.
- [x] Run npm test, npm run build and npm run test:e2e; inspect light/compact-dark screenshots and obtain a fresh final review.

Validation covers navigation without marking, explicit practice marking without premature completion, mark-write failure/retry with the same snapshot, partial and complete attempts, Settings/restart, individual/reference entries and compact footer reachability.

Workspace has no Git repository. Review compares source files with `.local/word-spotlight-session-end-baseline`; no branch/commit operations apply.

Final review: fresh read-only review found no material code/visual issues.
Final: minor (deferred): On initial batch practice-start failure, Coba lagi refreshes the page; retry the actual action with Latihan sesi (same saved snapshot).

Completion evidence: npm test 117/117; npm run build exit 0; npm run test:e2e 107 passed/1 opt-in live API skipped, exit 0. Reproduced database-busy shutdown/restart failure RED→GREEN after deferring quit to the next event-loop turn. Final-word compact capture inspected; pending review evidence limits resolved by the implementer. Details in the matching validation document.
