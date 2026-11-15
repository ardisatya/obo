# Reader tooltip accuracy — Obo 1.2.9

## Evidence and root cause

The user's read-only 9.5s video `C:/Users/Desupacito/Videos/Screen Recordings/Screen Recording 2026-11-11 053007.mp4` was inspected via extracted contact frames under `.local/tooltip-investigation/recording-contact.png`. Dictionary results for 文庫 repeatedly appeared after clicks in surrounding white space.

The reader already dismissed actions on iframe pointerdown. The subsequent mouseup used Chromium's `caretRangeFromPoint` as if it proved that text was clicked. Caret APIs instead snap to nearby insertion positions, including after the last character. Clamping that offset to the paragraph's final character reopened a lookup over blank paper. The insertion offset also advances past a character's right half, causing a neighboring character to be looked up.

## Fix

- New `src/reader-hit-test.ts` treats caret positions as hints and verifies a non-whitespace grapheme's individual rendered client rectangles. Padding, paragraph gaps, surrounding paper and non-text image/media/form targets produce no action or dictionary IPC. Fallback traversal is local to the actual hit element for inline boundaries and ruby annotations; no chapter-wide scan is performed.
- `Reader.tsx` uses verified text node + grapheme start, removes end-of-text clamping, handles Unicode Japanese glyphs rather than half-surrogates, and ignores non-primary lookup releases. Existing selection-to-compact-AI-action, navigation, saved marks and locator persistence logic remain intact.
- `src/graphemes.ts` shares Japanese grapheme segmentation. `vocabulary-preview.ts` preserves full unknown combining graphemes in fallback highlighting/saving, with canonical UTF-16 start/end offsets.
- Ruby text is accepted only on an actual rendered annotation hit, then existing locatorAt maps it to its base text. No EPUB markup wrapping or canonical-source rewriting is introduced.

## Regression evidence

- RED: real Electron pointer test proved blank paper reopened the dictionary; a right-half 猫 click in 猫犬 highlighted 犬. Both pass with geometry verification.
- RED/GREEN unit test proved unknown `が` was truncated to `か` in preview fallback; corrected to full combining grapheme and UTF-16 offsets 0–2.
- Focused suite: **15 passed**, including all seven new hit tests plus existing Context Peek and compact AI selection cases.
- Tests verify rendered glyph halves, inline font boundaries, ruby base/annotation, supplementary kanji, combining kana, spaces/punctuation/images/nonprimary clicks, wrapped text after font-size reflow, compact dark mode, and discarded late dictionary results.
- Selection is set with DOM Range, matching existing test practice, followed by a real blank-paper click. A native Windows text drag through Playwright timed out during mouse.move input dispatch, so no native-drag validation claim is made. This test-harness limitation did not require a product behavior change.
- Layout measurements wait through parent-renderer animation frames; the EPUB sandbox remains scriptless. Video source and credentials are never modified or copied into the installer.

Independent source review returned **no material findings**. It checked geometry verification, canonical UTF-16/ruby mapping, blank/image/nonprimary rejection, and late-response cleanup. Native drag remains the explicitly stated verification limit above. Full-suite and packaged results follow below.

## Final verification

- `npm test`: **71 passed, 9 files**.
- `npm run build`: TypeScript/Vite/Electron passed.
- Full source desktop suite: **57 passed, one opt-in live-AI skip**. New hit-test cases, existing Context Peek/selection, reader security, EPUB links, dictionary, settings, vocabulary saving, FSRS and native optimization all passed.
- Compact capture now waits until the save action is fully in view after the dictionary result reflows; no unstable intermediate popup position is treated as final evidence.
- Packaged feature suite against `release/win-unpacked/Obo.exe`: **7 passed**, covering every new accuracy/dismissal regression. Initial packaged full run had 56 passes/one live skip and a timing-sensitive assertion on a typography slider that reflow dismisses. That test now checks persisted fontSize=36 and actual iframe computed font size instead of the transient slider. The full seven-case packaged feature rerun then passed, including visible popup save action. No runtime code or installer changed after that assertion correction; no all-green packaged full-run claim is made.

## Release

- `npm run dist` passed including native dependencies, executable icon/resource editing and NSIS packaging.
- Installer: `release/Obo Setup 1.2.9.exe`, **262187874 bytes**.
- SHA-256: `fbc369069ff24ac96a3cf1cb457d249eefd58293a2d8ac8f7b9c0ced4fbbb53b`, recorded in release/SHA256SUMS.txt.
- Previous 1.2.8 installer retains `e7c6c35ea7f9ad903ec53b90b88259ac01395f69ee946704e18acee354aed177`.
