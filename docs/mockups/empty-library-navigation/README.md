# Empty library and navigation recommendations

Created 2026-11-10. Three raster recommendations for the initial screen before a local EPUB has been opened, with navigation details and an empty Hafalan preview. The user selected **2 — Focus Switch**, implemented in Obo 1.2.7. Other alternatives remain previews. Shared primitive design tokens remain unchanged. See [implementation verification](../../verification-focus-switch.md).

| Option | Mockup | Composition and navigation | Tradeoff |
| --- | --- | --- | --- |
| 1 — Welcome Canvas | [PNG](01-welcome-canvas.png) | Illustration and welcome copy side by side; separate Perpustakaan dropdown and direct Hafalan destination. | Familiar and inviting; the illustration takes more space. |
| 2 — Focus Switch | [PNG](02-focus-switch.png) | Centered empty state and EPUB drop target; centered segmented Perpustakaan/Hafalan navigation, with library actions under a chevron. | Recommended: a clear first action and both destinations remain visible; responsive spacing needs attention when implemented. |
| 3 — Quiet Gateway | [PNG](03-quiet-gateway.png) | Editorial import surface; one workspace switcher with Perpustakaan and Hafalan destinations, separated from Buka EPUB. | Cleanest toolbar; Hafalan takes an extra menu interaction to discover. |

## Shared foundations

- Airy Focus: Plus Jakarta Sans UI, Noto Serif JP Japanese text, charcoal actions, mint/sky accents, floating toolbar, rounded white surfaces, soft shadows. Reference: [approved system](../v2/02-airy-focus-v2.png).
- No permanent global sidebar. The narrow deck rail appears only inside the Hafalan preview, consistent with Study Workspace.
- Each board has three separate views: main empty library, navigation detail, and Hafalan before any deck exists. They are not simultaneous application overlays.
- Existing capabilities only: local EPUB import/drop, sample reading, library navigation, Hafalan and deck creation, theme and settings. Hafalan remains accessible before importing a book.
- Current Perpustakaan menu contains Lihat perpustakaan and Buka EPUB; current Hafalan is a direct destination. Option 3 proposes a combined switcher, subject to user selection. Existing populated Library Index and Study Workspace are not being replaced by these previews.

## Generation and review

Generated using the built-in Imagegen tool with the approved Airy Focus image as style reference. Exact prompts: [prompts.json](prompts.json). Generated originals were retained and deliverables copied into this folder.

All three images were visually reviewed for palette, hierarchy, empty-state copy, navigation state, separate insets, and absence of invented books or learning counts. Raster imagery is conceptual; final implementation should use bundled fonts, shared semantic tokens and accessible native controls. No build or test run is required for these preview-only assets.
