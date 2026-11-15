# Reader tooltip accuracy fix

User supplied a 9.5s recording at `C:/Users/Desupacito/Videos/Screen Recordings/Screen Recording 2026-11-11 053007.mp4`. Contact frames were extracted locally under `.local/tooltip-investigation/` and inspected. Tooltip reappears on white space far from short Japanese lines.

Root-cause hypothesis: caretRangeFromPoint returns the nearest text insertion position, not proof that text was clicked. Reader uses this directly, clamps end offsets to the previous last character, and can also shift a right-half glyph click to the next character. Existing pointerdown closes correctly, but mouseup creates a new false action. Do not change dictionary definitions, Context Peek layout, AI selection behavior or canonical source offsets.

- [x] Reproduce whitespace reopening and right-half offset mismatch with real Electron pointer tests, recording lookup calls. Cover paragraph padding, gaps, below text and non-text image.
- [x] Add a focused DOM hit-test helper: verify actual rendered grapheme rectangles, distinguish before/after caret candidates, respect inline/ruby geometry and UTF-16 source offsets, and reject whitespace/non-text hit targets. No chapter-wide brute-force scan.
- [x] Wire Reader click lookup through the verified hit, keep selection AI action and link navigation intact, and ignore non-primary word-click gestures.
- [x] Verify left/right glyph halves, inline boundaries, furigana, supplementary/combining characters, wrapped lines, compact/dark layouts, scroll/reflow and delayed lookup cancellation.
- [x] Run unit, build and full desktop regressions; package release 1.2.9 and verify the final packaged behavior/checksum. Update product behavior and verification notes without changing shared visual tokens.

No Git repository; no branch or commit operations. Tests use temporary data and local dictionary/mock handlers only. The supplied video is read-only.

Completed: 71 unit tests, build/dist, 57 source desktop tests/one opt-in live skip, and seven final packaged hit-test regressions passed. Independent source review found no material issues. A packaged timing-sensitive slider assertion was corrected to check persisted and computed font size; runtime code and installer stayed unchanged. Canonical source and visual tokens remain intact. Installer/checksum recorded in docs/verification-reader-tooltip-accuracy.md and release/SHA256SUMS.txt. Native drag automation limitation is documented; DOM Range selection and real blank dismissal passed. No pending implementation work.
