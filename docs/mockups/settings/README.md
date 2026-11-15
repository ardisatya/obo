# Settings — three Airy Focus recommendations

Status: the user selected **01 · Calm Overview**, implemented as the full settings page in Obo1.2.4 through `src/SettingsPage.tsx` and `src/settings.css`. Options02/03 remain unselected proposals. Generated with the built-in Imagegen tool using the approved [Airy Focus reference](../v2/02-airy-focus-v2.png). Exact generation prompts: [prompts.json](prompts.json).

| Option | Structure | Main tradeoff |
| --- | --- | --- |
| [01 · Calm Overview](01-calm-overview.png) | A single open sheet containing appearance, AI configuration, offline dictionary and storage/attribution | Fast overview; becomes longer as settings grow |
| [02 · Settings Index](02-settings-index.png) | Local category navigation on the left, one detailed category on the right; AI category shown | Strong category focus; requires navigation between groups |
| [03 · Reading Studio](03-reading-studio.png) | Horizontal categories and split appearance controls / reading preview; appearance category shown | Recommended for reading comfort; preview consumes space and must adapt at compact widths |

All options retain the shared floating toolbar, Plus Jakarta Sans UI, Noto Serif JP Japanese, cool canvas, white rounded surfaces, charcoal actions, mint states and sky accents. The category rail in02 is local to settings, not a new global sidebar. Rendered icon glyphs and small typography are illustrative; implementation should reuse existing components.

The concepts turn the current settings dialog into a page. Options01/03 propose grouping existing reader typography controls into settings;03 additionally proposes an immediate sample preview. This is a presentation/interaction proposal using the existing font-size, line-height and measure preferences, not an already implemented feature. Fonts remain fixed to the approved system. AI/provider/model display, dictionary enable/import, storage and attribution derive from current settings; deck-specific FSRS settings remain on each deck.

Key availability, model name, selected file and reader sample values are illustrative mockup data, not an inspection of local credentials or a claim of successful API connectivity. Storage location is deliberately generic. Real implementation must use actual settings and existing local file-selection flow; no editable secret/model fields, accounts, cloud sync or destructive maintenance actions are proposed. Preferences keep immediate saving rather than a new save-all flow.

Original generated files retained. The three workspace PNG copies are references only, not runtime assets. The selected implementation preserves the shared design tokens; [verification](../../verification-calm-settings.md) records actual behavior and checks.
