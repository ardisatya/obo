# Tooltip mockup recommendations

Three Airy Focus directions for vocabulary lookup in the reader. The user selected **03 · Context Peek**, implemented in Obo1.2.3 through `src/VocabularyPopup.tsx` and `src/vocabulary-popup.css`. Options01/02 remain unselected proposals. The shared Airy Focus system remains authoritative.

| Concept | Composition | Tradeoff |
| --- | --- | --- |
| [01 · Quick Lookup](01-quick-lookup.png) | Compact vertical word popup, meaning, save action, optional AI explanation | Recommended default; compact and easy to scan |
| [02 · Action Dock](02-action-dock.png) | Horizontal word/meaning layout with two actions alongside each other | Shorter panel, more horizontal space required |
| [03 · Context Peek](03-context-peek.png) | Vocabulary, source quotation and saved-deck state | More context for study, larger reading obstruction |

All three preserve the compact charcoal **Jelaskan dengan AI** pill for explicit sentence selections. Each board shows that behavior in a separate inset; word lookup and sentence selection are distinct states. AI explanation remains an explicit action. Saving continues into deck selection. Concept 03 shows an already saved vocabulary item and an action to save it into another deck.

Reference: `../v2/02-airy-focus-v2.png`, `DESIGN.md`, and the existing reader vocabulary popup. UI typography: Plus Jakarta Sans. Japanese typography: Noto Serif JP. White surfaces, cool gray canvas, mint selection/action accents, sky context accents, charcoal actions and soft shadows follow the existing system.

Dictionary gloss, book quotation and deck names are illustrative sample content. Generated typography, line breaks, and anchoring are approximate; implementation should use actual dictionary data and viewport-aware positioning.

Generated with the built-in Imagegen tool. Exact generation prompts: [prompts.json](prompts.json). Original generated files were retained; workspace copies are stored alongside this file. The PNG files are visual references, not runtime UI assets. See [implementation verification](../../verification-context-peek.md) for the selected direction.
