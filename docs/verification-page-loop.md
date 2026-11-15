# Page Loop application icon — Obo 1.2.8

User selected [Page Loop](mockups/app-icons/01-page-loop.png) and requested applying it as the application icon. No artwork was regenerated or redesigned.

## Asset and packaging changes

- `assets/branding/page-loop-master.png` is byte-identical to the selected mockup. SHA-256: `6efe8ec876a04142f3b254ab7a58f2e46ed64c7668f3300dc295c826d54b31d8`.
- `npm run icon:export` uses a reproducible Windows System.Drawing size/format export. Ten RGBA PNG sizes feed `resources/obo.ico`: 16, 20, 24, 32, 40, 48, 64, 96, 128 and 256. Original proportions and transparent outer margins are retained. `public/obo.png` is the 32px favicon.
- ICO header, frame counts, PNG signatures, frame bounds/dimensions and byte-equivalence of embedded frames to exported PNGs were verified. Corner alpha is zero for all sizes. The 256px export was visually inspected against the chosen source.
- `electron/main.ts` loads the ICO from the existing source/packaged resource path for BrowserWindow and explicitly uses Windows AppUserModelID `id.obo.reader`. No database or reader behavior changed.
- Windows packaging now uses `win.icon` and `signExecutable: false`, allowing EXE icon/version-resource editing while keeping signing disabled. The prior `signAndEditExecutable: false` skipped icon editing entirely. NSIS installer/uninstaller/header use the same ICO; desktop shortcut uses the branded target executable.
- Shared fonts, colors, layout tokens and the obo text wordmark remain unchanged. DESIGN.md and its sidecar record the approved brand asset. Existing generated prompt provenance is retained; this implementation only exports and packages approved pixels.

## Verification

- `npm test`: **70 passed, 9 files**.
- `npm run build`: passed TypeScript/Vite/Electron bundling.
- `npm run test:e2e`: **50 passed, one opt-in live-AI skip** against source build, using temporary data.
- `node scripts/verify-page-loop.mjs`: passed against packaged 1.2.8. Windows returned Page Loop for the actual EXE, installer and native BrowserWindow HICON (all 32×32); all three extracted images were visually checked. Packaged favicon decoded locally as 32×32 through `file:`.
- A direct ARGB pixel comparison of each extracted 32×32 icon against the exported 32px source found **zero different pixels** for EXE, installer and native window.
- Full desktop suite against final `release/win-unpacked/Obo.exe`: **50 passed, one opt-in live-AI skip**. Native optimizer, EPUB security, local import/name flow, dictionary, reader, settings, decks and persistence all remained functional.

## Reproduction

Run `npm run icon:export`, then `npm run dist`. Run `node scripts/verify-page-loop.mjs` after packaging to inspect Windows-associated EXE/installer icons, query the actual BrowserWindow HICON via WM_GETICON, and verify the packaged offline favicon resolves to 32×32 pixels. The script uses a fresh temporary data directory and closes it after inspection; it does not install over the user's existing app.

## Release

- `npm run dist`: passed; the default Electron-icon and skipped-resource-editing messages are gone. Code signing remains explicitly disabled.
- Installer: `release/Obo Setup 1.2.8.exe`, **262187109 bytes**.
- SHA-256: `e7c6c35ea7f9ad903ec53b90b88259ac01395f69ee946704e18acee354aed177`.
- Previous 1.2.7 installer retains SHA-256 `dd337d88bc9d6556cf7e55ff255b02283c3e14a4921887b8590220d9cc067d61`.
- Native captures: [EXE](../.impeccable/review/page-loop-exe.png), [installer](../.impeccable/review/page-loop-installer.png), [window](../.impeccable/review/page-loop-window.png). The high-resolution [256px export](../assets/branding/page-loop-sizes/256.png) preserves the approved form.
