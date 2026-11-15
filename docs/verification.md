# Verification — 2026-11-10

This file records the 1.0.0 baseline. Current Airy Focus 1.1.0 checks are in `docs/verification-airy-focus.md`.

## Source checks

- `npm test`: 22 unit tests passed, covering EPUB normalization/security/navigation/font-obfuscation handling, dictionary import and morphology, and AI request/error handling.
- `npm run build`: TypeScript check, Vite renderer build, and Electron bundles passed.
- `npm run test:e2e`: offline desktop scenarios passed. Live API testing is opt-in and skipped in the default run.
- With `OBO_LIVE_AI=1`, the library scenario and live OpenRouter/history-restart scenario both passed. A real response from `deepseek/deepseek-v4.1-flash` was stored and found after restarting Electron. The key was never printed.

## Packaged application

`npm run dist` creates the Windows x64 NSIS installer. The same desktop tests can run against the packaged executable using:

```powershell
$env:OBO_EXECUTABLE=Join-Path $PWD 'release\win-unpacked\Obo.exe'
npm run test:e2e -- --grep 'library,|hostile EPUB|chapter links'
Remove-Item Env:OBO_EXECUTABLE
```

Tests require the app's actual user-data directory to equal their temporary directory. They verify opening the bundled EPUB, real offline dictionary lookup including the repaired inflections, selection, themes, settings, chapter/position restore after restart, encoded fragment navigation, and absence of the preload bridge in book frames.

Packaging inspection checks that `.env` files are absent from `app.asar` and that main/renderer bundles and the Windows SQLite native binary are present. Screenshots of the actual desktop app are generated in `test-results/`.

Final release check: `npm run dist` exited 0. The final source suite passed 22/22 tests, and the rebuilt packaged executable passed all 3 offline desktop scenarios. Inspection found no packaged `.env` files and confirmed the main bundle, renderer, and Windows x64 SQLite binary.

## Artifacts and limits

- Installer: `release/Obo Setup 1.0.0.exe`.
- Direct executable: `release/win-unpacked/Obo.exe`; keep its surrounding files together.
- Installer SHA-256: `release/SHA256SUMS.txt`.
- Final installer size: 258,515,620 bytes. SHA-256: `59feee17db783bb1d8a9921c7d605f75ce8278f36aec06ae47bd9c9fe5ca139c`.
- The installer is unsigned. Verification runs the packaged executable; the interactive NSIS installation wizard itself is not automated or executed against the user's machine.
- Only generated EPUB fixtures and the original bundled sample were available. Compatibility with every publisher's EPUB and every Windows configuration is not established.
