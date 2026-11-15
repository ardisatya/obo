# Create deck and deck settings — three paired recommendations

Status: the user selected **01 · Focus Dialogs**, implemented in Obo1.2.5 through `src/CreateDeckDialog.tsx`, `src/DeckSettings.tsx` and `src/deck-dialogs.css`. Options02/03 remain unselected proposals. Each board shows **two separate states**: creating a deck on the left and configuring an existing deck on the right. They are not simultaneous overlays in one application.

| Option | Composition | Tradeoff |
| --- | --- | --- |
| [01 · Focus Dialogs](01-focus-dialogs.png) | Compact create dialog and a grouped, focused settings dialog | Recommended default: quick creation and a clear focus for editing settings |
| [02 · Side Sheet](02-side-sheet.png) | Right-attached sheets retain the vocabulary workspace behind them | Strong context; long settings require body scrolling |
| [03 · Inline Workspace](03-inline-workspace.png) | Creation expands inside the local deck rail; settings use an open workspace surface | More room and continuity; more navigation/layout changes |

All concepts inherit Airy Focus and Study Workspace: Plus Jakarta Sans UI, Noto Serif JP Japanese, white rounded surfaces, cool canvas, mint selection/default summaries, sky helper areas, charcoal primary actions, consistent line icons and diffuse shadows. Reference images: `../v2/02-airy-focus-v2.png` and `../decks-srs/03-study-workspace-decks.png`.

Create remains name-only. The small default summary is read-only; editing FSRS follows creation. Deck settings retain explicit **Simpan pengaturan**, rather than application-preference auto-save. Basic settings are grouped separately from advanced interval/weight controls. Local optimization remains explicit and idle in these mockups. Its existing start, cancel, inspect, discard and explicit apply states must remain available in an implementation, with current guidance to save settings before optimization. No cloud, sharing, descriptions, tags, covers, templates, new metrics or automatic scheduling reset is proposed.

## Product truth for implementation

Use actual settings from the application; sample names and background counts are illustrative. Current defaults: retention90%,20 new cards/day, unlimited reviews (`null`), learning steps `1m 10m`, relearning `10m`, day start hour4, fuzz **false**, maximum interval **36500 days**,34 FSRS weights. Weights are not shown in these boards but remain editable behind the advanced disclosure. Numeric fields remain numeric inputs, not predefined dropdown choices. Day start stores a local integer hour even where the visual shows04:00.

Generated text/control affordances are approximate. In particular, the small advanced-description text in01 can read3650; the correct product default is36500, as above. Do not derive behavioral constants from raster text. Creating and saving must keep existing validation, local persistence and scheduling semantics. These are structural UI recommendations, not new backend behavior.

Generated with the built-in Imagegen tool; exact generation [prompts.json](prompts.json). Original generated files retained; workspace copies are saved alongside this README. The boards are references, not runtime assets. See [implementation verification](../../verification-focus-deck-dialogs.md).
