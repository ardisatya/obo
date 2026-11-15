# Calm Overview — Obo 1.2.4

Approved reference: [Calm Overview](mockups/settings/01-calm-overview.png), explicitly selected by the user. The full-page layout replaces the settings dialog and inherits the existing Airy Focus system.

## Implementation
- `src/SettingsPage.tsx` presents four open groups: appearance, explicit AI configuration, offline dictionaries and local storage/attribution. Existing reading preferences are available here as well as through the reader's quick typography control.
- `src/settings.css` uses semantic light/dark tokens, bundled fonts, one rounded sheet, left descriptions/right controls and open separators. At compact widths groups stack; the body scrolls while Back/header and save status remain available.
- `src/App.tsx` retains the previous workspace mounted at the same size but visually hidden, inert and hidden from assistive technology. Returning restores focus and retains reading/review state. Library/study navigation exits settings. `StudyWorkspace` suspends shortcuts while inactive.
- Preference writes are serialized in App. Pending/error status lives with that queue and survives page remounts, including toolbar theme writes. Errors are visible and successful later writes recover. Dictionary toggles update immediately, disable during persistence and reload actual state after errors. The existing local file dialogs and IPC validation handle configuration and Yomitan import.
- Model, configuration availability, dictionary counts/enabled state and data paths come from actual application data. No automatic AI request or new credential field was added. The full existing attribution remains accessible under the source/license disclosure.

## Verification
- RED: original popup lacked the Pengaturan page region. A checkbox interaction also exposed delayed controlled-state feedback; optimistic display plus reloading on failure resolved it.
- Review fix RED: unconditional main positioning shifted the compact learning overlay108px; a geometry assertion reproduced it. Scoping positioning to the settings-visible main restores the original geometry before/after settings.
- Review fix RED: pending save status disappeared when closing/reopening settings. Persistent App status now covers delayed writes, errors after unmount and toolbar writes. The selected theme also retains its mint background while hovered.
- `npm test`:61 passed across8 files. TypeScript/Vite/Electron build passed.
- Seven settings desktop scenarios passed: real preference/restart, actual Yomitan ZIP import and dummy local.env selection/cancel, delayed/failed writes, preserved revealed-review state with blocked shortcuts, long names/paths plus retry, compact learning geometry, and pending/error status across remounts/toolbar writes.
- Final full source `npm run test:e2e`: **34 passed,1 opt-in live-AI test skipped**. All seven new settings scenarios and existing reading/library/tooltip/deck/SRS checks passed.
- Independent finish review initially requested three fixes. Its verdict pass scored all three **resolved**, disposition **ship**. This verdict covers those scored fixes and supplied recaptures; it is not an interactive screen-reader test.
- Detector ran once; only local20px section headings and28px compact page heading were advisory. These are component exceptions; no global token scale changed.

## Captures
[Light](../.impeccable/review/calm-settings-light.png) · [Dark](../.impeccable/review/calm-settings-dark.png) · [Compact light](../.impeccable/review/calm-settings-compact-light.png) · [Compact dark, scrolled](../.impeccable/review/calm-settings-compact-dark.png) · [Save error](../.impeccable/review/calm-settings-error.png) · [Long content](../.impeccable/review/calm-settings-long.png) · [Long compact content](../.impeccable/review/calm-settings-long-compact.png) · [Compact learning after return](../.impeccable/review/calm-settings-learning-compact.png).

## Release
- `npm run dist` passed, including TypeScript, renderer/Electron build and NSIS packaging.
- Installer: `release/Obo Setup 1.2.4.exe`,261834959 bytes.
- SHA-256: `26a5d60d3996f3c44e113261c88f2e032247e4c524a0cb40970e49c2ce823dd0`.
- Four existing installers1.2.0–1.2.3 were retained and checksums reverified. Historical manifest entries1.0.0/1.1.0/1.1.1 were preserved; their files were already absent at the pre-packaging directory check.
- Final packaged binary `release/win-unpacked/Obo.exe` via `OBO_EXECUTABLE`: **34 passed,1 opt-in live-AI test skipped**. Capture paths were refreshed from the packaged application. No real AI request was made.
- Workspace has no Git repository, so no branch/commit/merge is claimed.
