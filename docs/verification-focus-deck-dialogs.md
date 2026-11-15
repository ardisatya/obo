# Focus Dialogs — Obo 1.2.5

User-selected reference: [Focus Dialogs](mockups/deck-forms/01-focus-dialogs.png). The implementation applies the create/settings dialog regions, with actual values instead of illustrative background data.

## Implementation
- `src/CreateDeckDialog.tsx`: name-only creation, actual study defaults displayed in a read-only mint summary, concise helper and explicit create/cancel. Missing summary data is honest and does not prevent creation; backend errors remain visible and retryable.
- `src/DeckSettings.tsx`: grouped daily and learning settings, collapsed maximum interval/34-weight editor, explicit save, independent weight reset/full settings reset, local optimizer states and sky next-review notice. Maximum default is36500 days, not the raster's shortened3650. Day start remains a local integer hour.
- `src/deck-dialogs.css`: scoped Airy Focus surfaces,460px create/760px settings widths,28px padding (24px compact), shared panel radius/shadow, token typography and colors. Form bodies scroll while headers/footers remain available at760×620. Native labeled numeric fields retain actual constraints.
- Shared dialog focus/trap/Escape/restore behavior was extracted unchanged to `src/StudyDialog.tsx`, with optional component class. `StudyDialogs.tsx` retains backward-compatible exports and unchanged card editor. `StudyWorkspace` retains existing create locking/refresh behavior.
- No backend, IPC, scheduling algorithm, database, dependency or global token changes. Existing cards retain their schedules; only future reviews use saved settings. Optimizer start/cancel/preview/discard/explicit apply semantics remain local, with the existing save-before-optimization guidance.

## Verification
- RED: original create dialog lacked the approved helper/default summary. GREEN: focused desktop creation plus real default persistence.
- `npm test`:61 passed across8 files. Build (TypeScript/Vite/Electron) passed.
- Full source desktop suite:40 passed,1 opt-in live-AI skip. Six new dialog scenarios cover create/default values, hidden weights/card schedule preservation, reset/cancel/focus, dark/minimum-window actions, missing-summary/create error retry, real no-history optimizer rejection, fixture running/cancel/preview/explicit apply, and invalid hidden weights reopening the advanced editor.
- Native optimizer training/persistence remains covered by the separate existing real-optimizer suite. The UI's completed-preview/apply fixture does not claim a trained production model.
- Mechanical detector ran once: empty result, no findings.
- Fresh independent finish review returned **ship** with no required fixes across the component source and nine supplied captures. Its limits exclude an interactive screen-reader session and independently rerunning tests. Packaged-binary results follow below.

## Captures
[Create light](../.impeccable/review/focus-create-light.png) · [Settings light](../.impeccable/review/focus-settings-light.png) · [Create compact dark](../.impeccable/review/focus-create-compact-dark.png) · [Settings compact dark](../.impeccable/review/focus-settings-compact-dark.png) · [Advanced editor, scrolled](../.impeccable/review/focus-settings-advanced.png) · [Create error](../.impeccable/review/focus-create-error.png) · [No optimizer history](../.impeccable/review/focus-optimizer-insufficient.png) · [Optimizer preview fixture](../.impeccable/review/focus-optimizer-preview.png) · [Weight validation](../.impeccable/review/focus-settings-validation.png).

## Release
- `npm run dist` passed for1.2.5, including TypeScript, renderer/Electron build and NSIS packaging.
- Installer `release/Obo Setup 1.2.5.exe`:261834136 bytes.
- SHA-256: `7de49118540c499d23e3eab9d7adf0b1bfeb9797a22e3f926a51a2586a9c3cc7`.
- Five existing1.2.0–1.2.4 installers were retained and checksums reverified; older historical checksum entries were preserved.
- Independent documentation merge recorded the component in DESIGN.md and `.impeccable/design.json`, preserving global tokens and all unrelated extensions. JSON/version checks passed.
- Packaged `release/win-unpacked/Obo.exe` via `OBO_EXECUTABLE`: **40 passed,1 opt-in live-AI test skipped**. Source and packaged suites both passed; captures were refreshed from the packaged app. No real AI call was needed.
- No runtime raster assets were added. This workspace has no Git repository; no branch/commit/merge claimed.
