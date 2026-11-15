# Focus Switch — Obo 1.2.7

Approved composition: [Focus Switch](mockups/empty-library-navigation/02-focus-switch.png). The upper main screen is the actual app target; lower board panels represent separate navigation and Hafalan states.

## Implementation

- `src/Library.tsx`: centered first-use landing, mint book icon, “Mulai dari satu halaman.”, one EPUB action/drop surface and sample link. Existing populated Library Index remains intact.
- `src/Workspace.tsx` / `src/focus-switch.css`: centered segmented destination controls. Perpustakaan directly navigates; its independent chevron retains the library actions. Hafalan is available without importing a book. Responsive chrome preserves the prior 72px compact toolbar and panel anchor.
- `src/ImportBookDialog.tsx`: prefilled editable display name, original metadata/filename preview, inline validation, explicit save/open, cancellation and focus return. Existing StudyDialog focus trapping is reused with an optional explicit return-focus target. Background is inert while naming.
- `src/book-name.ts`: trimmed nonempty names, no embedded control characters, maximum 200 Unicode code points; default suggestions truncate without splitting astral characters.
- `electron/epub-imports.ts`: bounded one-pending-import service, SHA-256 duplicate identity, parse preview before persistence, unchanged EPUB bytes, and rollback/retained preview on failed persistence. Cancel does not add a book or retain a staging file. Display name becomes the existing local Book.title, so library, reader and future source snapshots use one consistent label without a schema migration.
- Typed prepare/confirm/cancel IPC goes through preload and main-process validation. Existing immediate importBook remains available for sample/programmatic callers. UI user-file chooser/drop always uses the name dialog; bundled sample remains one-click.
- Renderer navigation/crash invalidates pending import ownership. A generation guard rejects late parse results, and a chooser owner epoch rejects results belonging to a renderer that reloaded. A confirmed commit already in progress may complete, since the user explicitly confirmed it.

## Verification

- RED then GREEN: service tests first failed for missing implementation; new reload regression reproduced an unrecoverable pending token before lifecycle cleanup. Current unit suite: **70 passed, 9 files**.
- `npm run build`: passed TypeScript, Vite and Electron bundling.
- Six feature desktop tests passed: landing/navigation, native chooser and dialog cancellation, editable names/validation, persisted labels/unchanged bytes/duplicates, actual file drop/sample quick start, IPC validation and renderer reload recovery.
- Full source regression after lifecycle cleanup: **50 passed, one opt-in live-AI skip**. After the isolated menu return-focus correction, all six feature tests passed again. Packaged full-suite results follow below.
- Existing compact panel test caught a 4px toolbar growth, corrected by retaining 72px compact chrome. The old reader test heading was updated to the user-approved new empty-state heading; reader/sanitization assertions were retained.
- Mechanical detector ran once: five advisory local typography sizes (54px fluid endpoint, 38px compact headline, 23/20px drop title, 18px source label). No blocking findings; shared fonts/palette remain unchanged.
- Capture synchronization was corrected after independent review found two images recorded before theme persistence completed. Feature captures now explicitly await the data-theme state before recording. No false visual pass is claimed for the superseded captures.
- Independent full visual review accepted final composition, typography adaptation, both themes and compact usability. Its one material keyboard finding (menu-launched import cancellation had a detached invoker) was reproduced RED and corrected to return to the stable library chevron. Follow-up verdict scored that fix **resolved**, disposition **ship**; this is a fix-list verdict following the full review, not a claim that automated pixel gates passed.
- Documentation handoff compared shared tokens, DESIGN.md/sidecar, finished components, spec/brief and captures. As an ordinary Airy Focus surface extension, it preserves DESIGN.md and `.impeccable/design.json`; the new component rules and local typography are recorded in the surface contract. Pre-existing build-state drift was not repaired.

## Captures

[Desktop](../.impeccable/review/focus-switch-desktop.png) · [Desktop dark](../.impeccable/review/focus-switch-desktop-dark.png) · [Navigation](../.impeccable/review/focus-switch-menu.png) · [Compact light](../.impeccable/review/focus-switch-compact-light.png) · [Compact dark](../.impeccable/review/focus-switch-compact-dark.png) · [Import](../.impeccable/review/focus-switch-import.png) · [Compact import](../.impeccable/review/focus-switch-import-compact.png) · [Compact dark import](../.impeccable/review/focus-switch-import-dark.png).

The existing Impeccable build-phase state references the earlier Library Index task; it has not been reset or claimed as proof for this task. Direct comp/source/capture review is used; there is no automated pixel-fidelity claim. No new runtime raster assets or network/API requests were needed.

## Release

- `npm run dist` passed, including TypeScript/Vite/Electron, native dependencies and NSIS packaging.
- Installer: `release/Obo Setup 1.2.7.exe`, **261841253 bytes**.
- SHA-256: `dd337d88bc9d6556cf7e55ff255b02283c3e14a4921887b8590220d9cc067d61` (recorded in release/SHA256SUMS.txt).
- Previous 1.2.6 installer still matches `367500708aafc7720682a151b8081f1d5a7be437fcf655ff22de122577f11de6`.
- Full suite against `release/win-unpacked/Obo.exe`: **50 passed, one opt-in live-AI skip**, including all six Focus Switch/import cases, native optimization, source validation, dictionary, reader security, settings, persistence and FSRS regression. This packaged run includes the final menu-focus correction. Captures were refreshed by the packaged feature tests.
