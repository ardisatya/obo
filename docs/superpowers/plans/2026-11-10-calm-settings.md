# Calm Overview settings implementation

**Goal:** Implement user-selected `docs/mockups/settings/01-calm-overview.png` as a settings page.
**Approval:** The user explicitly selected option01 and requested implementation; no additional concept approval needed.
**Architecture:** Extract SettingsPage from App's current dialog, reuse IPC/settings preferences and shared design tokens. Keep underlying workspace mounted/inert and visually hidden at the same dimensions to preserve reader/review position; settings fills main area. Guard hidden review shortcuts.
**Stack:** React/TypeScript, CSS, Electron, Vitest, Playwright.

## Constraints
- Floating toolbar, one white rounded sheet, four open groups with descriptions left and controls right; responsive stacked groups at compact widths.
- Theme plus existing16–36px text size,1.4–2.8 line height,24–44em reading measure. Shared fonts fixed. No save-all button.
- Preserve local.env picker, real provider/model/availability, dictionary enable/import, true data path and full attribution. No secrets in renderer or network requests from settings.
- Return/Escape restores previous workspace, review state, reading location and focus. Toolbar library/study navigation exits settings. Inactive workspace cannot process shortcuts.
- Serialize preference writes; show pending/error/saved states honestly; long labels and paths must wrap.
- No Git/worktree exists. Preserve old installers and generate1.2.4.

## Tasks
- [x] Write desktop regression proving full page, controls, actual persistence, compact navigation and state retention; observe RED.
- [x] Implement SettingsPage/settings.css, App integration, settings-active toolbar, save queue and inactive review guard.
- [x] Run unit/build/full E2E; capture light/dark/compact/configured/error/long states; detector once and fresh finish review.
- [x] Document ordinary Airy Focus extension, update usage/version and create/test installer.

## Review focus
- Rapid preference changes and failed writes must not falsely show success or overwrite a newer choice.
- Background review shortcuts must not grade cards while settings is open.
- Returning to a scrolled reader must preserve source position and apply new preferences.
- Disabled dictionary, import failure/cancel, unconfigured/configured AI and long paths must remain actionable.
- Native760×620 window must retain back navigation and all settings through scrolling.

## Execution record
- Explicit user choice authorizes the supplied composition. No duplicate approval or Git/worktree operations.
- RED: old UI had no Pengaturan page region. GREEN: new page behavior and persistence.
- Ruling: retain the existing workspace mounted, hidden and inert with an inactive-study guard; this preserves reading/review state and prevents background grading.
- Ruling: preserve reader quick typography controls as a shortcut while making the same preferences available in settings.
- Review found compact learning reanchoring, selected-hover state loss, and remount save-status loss. Geometry RED reproduced108px displacement; status RED reproduced missing pending state. Scoped positioning, active-hover CSS and App-owned queue status resolved all3; fresh verdict scored all resolved and ship.
- Final source:61unit tests,34desktop passes/1liveAI skip. Seven new desktop scenarios. Detector ran once;20/28px component typography exceptions documented by independent documenter without changing shared tokens.
- Installer1.2.4 built successfully. Packaged executable also passed34desktop tests/1liveAI skip. Existing1.2.0–1.2.3 installer checksums verified; new checksum recorded while retaining historical manifest entries. Completion evidence: `docs/verification-calm-settings.md`.
