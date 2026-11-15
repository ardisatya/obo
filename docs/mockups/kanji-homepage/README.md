# Kanji Jepang homepage — three layout proposals

Created 2026-11-13 with the built-in Imagegen tool. These are homepage concepts, distinct from the implemented Reading Workspace individual lesson.

| Option | PNG | Emphasis | Exact prompt |
| --- | --- | --- | --- |
| 1 — Kanji Gallery | [1536×1024](01-kanji-gallery.png) | Compare character shapes in a horizontal gallery, then inspect contextual meaning beneath. | [Prompt](01-kanji-gallery.prompt.txt) |
| 2 — Session Focus | [1536×1024](02-session-focus.png) | Open five-character list beside a selected-character preview and explicit session entry. | [Prompt](02-session-focus.prompt.txt) |
| 3 — Unit Index | [1536×1024](03-unit-index.png) | Browse a full-width unit index, expanding the selected unit to preview its session. | [Prompt](03-unit-index.prompt.txt) |

## Shared state

All three show the same illustrative fresh-profile state, not the user's live progress: Unit01, 0 of 5 available Kanji completed, one five-character/ten-question session and 日 selected for preview. Selecting a character previews it only. Actual completion and saved sessions must remain authoritative if a proposal is implemented.

The real inventory contains 20 units and 100 Kanji; only the five reviewed Unit01 lessons currently support Indonesian teaching/practice/import. Units02–20 remain accessible English-source references, with no locks or invented learning availability. Real character order, meanings, readings, example and unit titles come from resources/learn/n5.json and n5-lexicon.json. Stroke counts come from the already bundled KanjiVG path dataset: 日4、本5、人2、名6、学8.

The homepage has one explicit Mulai Sesi1 action leading into the existing Reading Workspace. Lihat daftar kanji preserves access to individual material and the existing explicit-import list flow. Animation stays in the lesson; the homepage note makes its location clear. No studied-mark or practice control is added here.

## Visual authority and provenance

Airy Focus authority remains PRODUCT.md, DESIGN.md and src/design-system.ts, with the original approved docs/mockups/v2/02-airy-focus-v2.png. Generation used the actual Session Focus vocabulary homepage and implemented Reading Workspace Kanji lesson as explicitly labeled style references. The global toolbar remains direct Perpustakaan navigation with Learn active and Kanji selected.

Palette, floating toolbar, rounded white surfaces, charcoal actions, mint/sky accents and existing font roles are inherited. Raster typography is illustrative; implementation must consume bundled Plus Jakarta Sans / Noto Serif JP and shared tokens. The original generated files are retained; sidecar JSON files record source paths, reference paths and full exact prompts. Prompts are embedded in the PNG metadata.

All three outputs were visually inspected for Japanese spelling, example pairing, five-character order/counts, reference labels, progression CTA and unclipped layout. No runtime, curriculum, shared-system files or tests were changed for this mockup-only task.

Recommendation: **2 — Session Focus** gives a familiar entry point alongside the selected vocabulary homepage and flows naturally into Reading Workspace.

