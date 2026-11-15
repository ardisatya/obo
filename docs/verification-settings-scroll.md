# Settings scroll clipping — Obo 1.2.10

User screenshot showed the appearance/theme row clipped under a stationary settings heading, with storage/attribution confined above a stationary footer. Existing Calm Overview used a short inner `.calm-scroll` viewport while header/footer were fixed flex siblings.

## Correction

- `.calm-settings` now owns the only vertical scrollbar. Heading, appearance controls, configuration groups, expanded licenses and footer move together in normal flow; the global toolbar stays outside this scroll owner and visible.
- `.calm-scroll` is now a non-shrinking content wrapper, not an independent scrolling/clipping viewport. Existing desktop two-column groups, compact stacked groups, fonts, theme tokens and rounded surfaces remain intact.
- Added shared 24px scroll padding, stable scrollbar gutter, and 8px end clearance. Footer wraps when necessary and has explicit line-height and bottom spacing. The scroll region supports keyboard focus with an inset semantic focus ring.
- Top Back follows the page; Escape and global destinations retain navigation. Existing reader/study remain mounted and inert behind settings and recover their prior state on exit.
- Footer version imports package metadata, replacing the stale literal 1.2.6. No new API, database, credential handling or save semantics.

## Verification

- RED: wheel over the settings heading on 760×620 left page scrollTop at zero, reproducing the separate inner viewport limitation. GREEN: the same wheel now scrolls the complete settings card; the heading moves with it and global navigation remains visible.
- Two regression tests cover whole-page wheel behavior, appearance/theme/slider reachability, expanded full license text, footer without overlap, version and absence of horizontal overflow. Tested at 1448×940 and 760×620 in light/dark mode.
- Existing settings tests were updated only where they asserted a permanently fixed Back button or manipulated the old inner scroll owner. They instead verify the persistent global navigation while content is scrolled. Save queue/error recovery, real temporary dictionary/configuration import, long paths, review-state preservation and compact learning-panel geometry remain covered.
- Focused settings suite: **9 passed**. Unit suite: **71 passed, 9 files**. Build: TypeScript/Vite/Electron passed.
- Mechanical detector ran once: only established 20px group-heading / 28px compact-heading advisories. No blocking findings or new raster assets.
- Independent fresh finish review accepted all eight final captures and returned **ship**, no material fixes. Documentation handoff updates the local Calm Overview scroll rule; no shared primitive tokens change. Unrelated Library Index build-phase state is not used as fidelity evidence.

## Captures

In `.impeccable/review/`, `settings-scroll-1448-{light,dark}-{top,bottom}.png` and `settings-scroll-760-{light,dark}-{top,bottom}.png`. Top captures show complete appearance content at the start; bottom captures show fully expanded attribution and footer. Long pages naturally leave the viewport during intermediate scrolling; the correction removes a separate fixed-header/footer mask, not the need to scroll long content.

Full regression and release evidence follows below.

- Full source desktop regression: **59 passed, one opt-in live-AI skip**. Reader hit accuracy, EPUB security, library/import, vocabulary source validation, FSRS/native optimizer and all settings scenarios passed.
- Documentation handoff completed: only DESIGN.md's Calm Overview section and sidecar `extensions.calmSettings` entries changed. The current scroll geometry/navigation/footer version behavior is documented; global frontmatter tokens and unrelated entries are preserved. Sidecar JSON parsed successfully.

## Release

- `npm run dist`: passed including TypeScript/Vite/Electron, native dependencies, Page Loop resource editing and NSIS packaging.
- Installer: `release/Obo Setup 1.2.10.exe`, **262187679 bytes**.
- SHA-256: `061432cba9823ecb0b9b0afdbcc22be5ee1c315b3dab7d43f77ce051f6d1357a` (release/SHA256SUMS.txt).
- Previous 1.2.9 installer retains SHA-256 `fbc369069ff24ac96a3cf1cb457d249eefd58293a2d8ac8f7b9c0ced4fbbb53b`.
- Final packaged settings suite against `release/win-unpacked/Obo.exe`: **9 passed**, including complete scroll endpoints/expanded attribution in both themes and sizes, real temporary dictionary/configuration imports, save/error recovery and reader/review preservation. Captures were refreshed from the packaged build.
