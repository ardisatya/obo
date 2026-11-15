# Context Peek — Obo 1.2.3

User-selected reference: [Context Peek](mockups/tooltips/03-context-peek.png). This implements the vocabulary-popup portion of the recommendation board, using actual dictionary data and the existing reader shell.

## Changes

- Extracted the reader popup into `src/VocabularyPopup.tsx` with local token-based styling in `src/vocabulary-popup.css` and literal source-range/excerpt helpers in `src/vocabulary-preview.ts`.
- Japanese headword, kana/POS, meanings, inflection and dictionary attribution precede the sky quotation. Mint marks identify the exact clicked surface form; repeated words use the clicked offset rather than the first occurrence.
- The mint save action and outlined explicit AI action remain outside the scrolling body. An already saved headword displays its deck names and **Simpan ke deck lain**. Alternate dictionary entries remain available through the labeled result navigator; saving/explaining uses the selected result.
- Unknown words retain context and manual saving. Lookup failures display a retry action. No new AI request is made by lookup or navigation. Explicit sentence selection still has one compact charcoal **Jelaskan dengan AI** pill.
- Popup width is 440px, constrained to viewport width minus32px. ResizeObserver measures its actual height and window resize reclamps its position. Header/navigation/footer remain available at760×620; long source/definition text scrolls without horizontal overflow.
- Reuses existing light/dark palettes, Plus Jakarta Sans, Noto Serif JP, radii and shadows. There are no new dependencies, IPC/database changes, global token changes or runtime raster assets. The inherited display limit of eight dictionary glosses and raw POS data are unchanged; saving preserves the complete glossary.

## Verification

- Red: the new unit suite failed before the range/excerpt module existed; the desktop regression failed because **Dari bacaan** did not exist in the original popup.
- Green: `npm test` **61 tests passed across8 files**. Four new cases cover repeated occurrences, inflected surfaces, bounded Unicode-safe source excerpts, unknown supplementary glyphs and unchanged explicit selections.
- Source `npm run test:e2e`: **27 passed,1 opt-in live AI test skipped** in56.7s. Four new Context Peek cases cover actual dictionary/save behavior, saved status, light/dark and760×620 bounds, unknown/manual state, lookup error/retry, loading, deliberately long definitions, alternate-entry save and explicit AI routing. Existing library, reading/selection, local decks and FSRS scenarios also passed.
- `npm run dist` passed for1.2.3 after TypeScript, Vite, Electron and NSIS packaging. No live API call was needed.
- Mechanical detector ran once. Its two advisory results concern intentional local inline-mark radius4px and compact headword28px, documented as component exceptions.
- Independent fresh-context finish review: **ship**, no required fixes within the reviewed component/code/eight-capture scope. The review did not perform an interactive screen-reader session.
- Packaged binary `release/win-unpacked/Obo.exe`, launched using `OBO_EXECUTABLE`: **27 passed,1 opt-in live AI test skipped** in59.3s. Captures were refreshed from this packaged executable.

## Captures

[Light](../.impeccable/review/context-peek-light.png) · [Saved](../.impeccable/review/context-peek-saved.png) · [Dark](../.impeccable/review/context-peek-dark.png) · [Compact light](../.impeccable/review/context-peek-compact-light.png) · [Compact dark](../.impeccable/review/context-peek-compact-dark.png) · [Unknown](../.impeccable/review/context-peek-unknown.png) · [Error](../.impeccable/review/context-peek-error.png) · [Long content](../.impeccable/review/context-peek-long.png).

## Release

- Installer: `release/Obo Setup 1.2.3.exe`; size261831679 bytes.
- SHA-256: `c62f982f870b1e8b8de090b0d1e9c94917d5d3b206b16a6fd6e6e948e9c348c0`.
- Previous installers retained. Source is a workspace without Git; no branch, commit or merge claimed.
