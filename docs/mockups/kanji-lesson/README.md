# Kanji lesson — three proposals

Created 2026-11-13 with the built-in Imagegen tool, using the existing Airy Focus system. These are raster layout proposals for an individual lesson within a five-kanji session, not an implementation or a new shared design system.

| Option | Image | Emphasis | Exact generation prompt |
| --- | --- | --- | --- |
| 1 — Kanji Spotlight | [PNG](01-kanji-spotlight.png) | Centered character, compact On/Kun reference, two contextual examples underneath. Closest to approved Word Spotlight. | [Prompt](01-kanji-spotlight.prompt.txt) |
| 2 — Reading Workspace | [PNG](02-reading-workspace.png) | Character and reading reference at left; words, sentences and translations at right. | [Prompt](02-reading-workspace.prompt.txt) |
| 3 — Context First | [PNG](03-context-first.png) | Compact character identity above two open word-to-sentence rows. | [Prompt](03-context-first.prompt.txt) |

## Common state and content

All three show K001 日 from resources/learn/n5-lexicon.json: hari; matahari, On ニチ・ジツ, Kun ひ・か, and the actual 日本 / 日曜日 examples and translations. The five-item session contains 日・本・人・名・学; the first character is selected and its readings are revealed. Usage text is a shortened display of the source explanation, not a source-data edit.

Each proposal uses the existing floating toolbar with direct Perpustakaan navigation, Kanji selected, an explicit Tambah ke Hafalan action, a disabled previous action and Materi berikutnya. They propose session practice only after the fifth kanji, following the selected vocabulary flow. The absence of per-character studied/practice buttons is a proposed interaction refinement; existing Kanji completion rules and runtime remain unchanged pending selection.

## Visual provenance

- PRODUCT.md, DESIGN.md and src/design-system.ts define the existing Airy Focus authority.
- docs/mockups/v2/02-airy-focus-v2.png is the original approved system reference.
- .impeccable/review/word-spotlight-1536-light.png supplies the implemented lesson language.
- .impeccable/review/focus-switch-desktop.png supplies current direct-navigation toolbar behavior.
- Palette, rounded surfaces, charcoal actions and mint/sky fields are inherited.
- Production font roles remain bundled Plus Jakarta Sans and Noto Serif JP. Generated raster typography is illustrative; implementation must use the actual offline font files and tokens.
- No new stroke-order, radical, audio, AI or completion claims are introduced.

Exact prompts and generation provenance are stored beside each PNG in prompt.txt and JSON files. All three outputs were visually reviewed for the selected character, readings, example pairing, navigation and unclipped footer. No app source, shared-system authority or curriculum data was changed. Runtime tests were not run for these image-only proposals.

Recommendation: **1 — Kanji Spotlight** for continuity with Word Spotlight and a clear single-character learning focus.

## Selected and implemented

The user subsequently selected **2 — Reading Workspace**, adding offline animated stroke order. The implementation is documented in the [implementation spec](../../superpowers/specs/2026-11-13-kanji-reading-workspace-design.md) and the current DESIGN.md. Runtime components are src/KanjiReadingWorkspace.tsx and src/KanjiStrokePlayer.tsx. The original PNG and exact generation prompt remain unchanged; the added animation is implemented from ordered KanjiVG vector data, not inferred from this raster.

