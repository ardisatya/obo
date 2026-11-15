# Focus deck dialogs implementation

**Goal:** Implement user-selected `docs/mockups/deck-forms/01-focus-dialogs.png` for create and deck settings dialogs.
**Approval:** User explicitly selected option01 and requested implementation. Preserve Airy Focus; no additional concept approval.
**Architecture:** Keep existing StudyDialog focus/Escape behavior in a focused shared file. Extract creation and deck settings into focused components with scoped styling. Preserve study API, SQLite/FSRS behavior and optimization lifecycle.
**Stack:** React/TypeScript, token CSS, Electron, Vitest and Playwright.

## Contract
- Create stays name-only with a real read-only default summary, concise helper and Batal/Buat dek footer.
- Settings has name, Jadwal harian (retention/new/review limit), Ritme belajar (learning/relearning/day start/fuzz), collapsed maximum interval/34 weights, idle/running/complete/error local optimization, reset defaults and explicit Save.
- Numeric fields remain numeric; day start is local integer hour. Correct maximum default36500, not the image's shortened3650. Actual defaults/data, no invented metrics.
- Shared fonts/colors/radii/shadow; create460px, settings about760px; body scrolls with fixed header/footer at760×620. Preserve all unrelated study dialogs.
- Preserve validations, create locking, real null review limit, scheduling history and explicit optimizer apply/cancel. No backend/API/dependency changes or automatic AI.
- No Git/worktree. Produce1.2.5 installer, retaining current release files.

## Tasks
- [x] Add focused desktop regression for real create defaults and grouped/collapsed settings; observe RED.
- [x] Extract shared dialog and implement both approved forms/scoped CSS, retaining lifecycle and contracts.
- [x] Verify unit/build/full desktop, state/compact/theme captures; detector once and fresh finish review.
- [x] Document component, update version/usage and build/test installer.

## Review focus
- Editing only name/core fields must retain hidden interval/weights and card schedule.
- Reset defaults must update all fields including hidden weights; cancellation leaves persisted settings intact.
- Long/invalid data,34-weight editor and native minimum must keep save/close controls reachable.
- Optimizer start, insufficient-history error, cancellation, completed-weight preview and explicit apply retain original behavior.
- Shared dialog extraction must not regress vocabulary save/card editor/confirmation focus behavior.

## Execution record
- User-selected comp provides approval; no duplicate concept gate. No Git/worktree operations.
- Initial focused create regression failed for missing helper/default summary, then passed with implementation.
- Ruling: show actual API defaults read-only; if summary loading fails, creation remains available with honest fallback text.
- Ruling: preserve native numeric hour and36500 maximum from current settings rather than raster control details. Hidden weights/interval persist in state and are validated on save; invalid hidden weights reopen advanced controls.
- Existing optimizer rejects a deck with zero review history before returning a job; the UI correctly shows an inline error. The new test was corrected to assert that actual contract. Completed/cancel/apply UI transitions use fixtures; existing native optimizer test continues to verify real training/apply/persistence.
-61unit tests/build and fullsource40desktop passes/1liveAI skip. Sixnewdesktops cover approvedformsandlifecycle. Detector empty. Fresh reviewer:ship,nofixes.

- Packaged1.2.5 also passed40desktop tests/1liveAI skip. Installer built and hashed; five existing installer hashes verified. Component docs merged without changing global tokens. Completion evidence: `docs/verification-focus-deck-dialogs.md`.
