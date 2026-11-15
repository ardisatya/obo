# Airy Focus release verification — 2026-11-10

## Scope

Obo 1.1.0 applies the user-selected Airy Focus design across the library, reader, navigation, vocabulary popup, explanation/history states, settings and light/dark themes. Main-process APIs, source validation, book data and storage schema remain compatible with 1.0.0.

The screenshot `docs/mockups/v2/02-airy-focus-v2.png` defines the approved style. Application text remains real EPUB content; layout wraps according to the persisted reading preferences. Shared colors, fonts and shape tokens live in `src/design-system.ts`.

## Checks performed

- `npm test`: 22/22 unit tests passed.
- `npm run build`: TypeScript, renderer and Electron builds passed.
- `npm run test:e2e`: 5 desktop scenarios passed; 1 opt-in live API scenario skipped.
- Final `npm run dist`: Windows x64 NSIS build exited 0.
- Running the same desktop suite against `release/win-unpacked/Obo.exe`: 5 passed, 1 live API test skipped.

Coverage includes initially collapsed contents, keyboard chapter choice, Escape/outside dismissal, real dictionary lookup, EPUB normalization, encoded fragments, theme/typography persistence and chapter restore, library filtering, settings focus, AI explanation/history/error/retry, 1586x992 desktop and 800x700 compact layout.

AI visual-state tests replace only the external fetch response; source selection, IPC, cache and SQLite persistence remain real. No billable live request was made for the design-system change. The previous release's live OpenRouter verification is recorded separately in `docs/verification.md`.

The new theme-position regression failed against the previous update behavior by 48px and passed after the fix with less than 3px change. Palette-only changes preserve scroll; actual typography layout changes still restore the source locator.

## Visual and accessibility evidence

- The mechanical design detector returned zero findings for App, Workspace, Reader and CSS.
- Shared text/background contrast pairs in both themes range from 4.97:1 to 16.10:1; tested pairs include muted text, mint controls, primary actions, reading selection and errors.
- Independent visual review confirmed the selected cool ground, typography, floating surfaces and charcoal/mint controls. Automatic comparison reports palette match 0.935; content-position drift reflects working EPUB content, the initially collapsed menu and real explanation layout rather than a pixel clone of synthetic copy.
- Screenshots of actual packaged UI: `.impeccable/review/desktop.png`, `dark.png`, `compact.png`, `settings.png`, `library.png`, `error.png`, plus `test-results/reader-dictionary.png` and the empty-library capture.

## Release integrity

Package inspection confirmed main/renderer bundles, Plus Jakarta Sans and Noto Serif JP font resources, font licensing, and the Windows x64 SQLite binary. No `.env` files were found in `app.asar`.

- Installer: `release/Obo Setup 1.1.0.exe`.
- Size: 259,497,653 bytes.
- SHA-256: `9299a5ea23b0a95ba3c379bd20cd0422d3dc94e14d2c678285bd97941b8222c9`.
- Both 1.0.0 and 1.1.0 installer checksums are in `release/SHA256SUMS.txt`; the previous installer is retained.

The installer is unsigned. Verification launches the packaged executable in temporary user-data directories; it does not automate the NSIS installation wizard or establish compatibility with every Windows configuration or publisher's EPUB.
