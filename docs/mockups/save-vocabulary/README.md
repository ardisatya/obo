# Save vocabulary — three Airy Focus recommendations

Status: the user selected **01 · Focused Save**, implemented in Obo1.2.6 through `src/SaveVocabularyDialog.tsx` and `src/save-vocabulary.css`. Options02/03 remain unselected proposals. See [implementation verification](../../verification-focused-save.md).

| Option | Structure | Tradeoff |
| --- | --- | --- |
| [01 · Focused Save](01-focused-save.png) | Centered stacked form with word/reading, surface and source, meaning/AI, then deck | Closest sibling to Focus Dialogs; longer vertical form |
| [02 · Context Split](02-context-split.png) | Source and surface field left; card details, meaning and deck right | Recommended for checking the source against the saved card; needs more horizontal space |
| [03 · Reader Side Sheet](03-reader-side-sheet.png) | Right-attached save sheet, destination first, editable card, foldable source group | Maintains visible reading context; narrower fields and more vertical scrolling |

## Shared design and behavior

Follow Airy Focus, Context Peek and Focus Dialogs: Plus Jakarta Sans UI, Noto Serif JP Japanese, cool neutral canvas, white rounded surfaces, charcoal primary action, mint selection and sky contextual accents. Reference: `../deck-forms/01-focus-dialogs.png` and DESIGN.md. Background reader chrome, incidental side panels, pagination, selection/navigation states and sample book text in the generated images are illustrative context only; they are not a request to add or redesign unrelated reader features.

All three show the same ready-to-save data: base word `懐かしい`, reading `なつかしい`, surface `懐かしかった`, original sentence `古い写真を見て、とても懐かしかった。`, English dictionary sample `nostalgic; fondly remembered`, destination `Novel Jepang`. Sample text is illustrative, not an exact dictionary attribution or real user data. Japanese glyphs/control rendering in the raster are approximate; implementation uses actual draft values and source locators.

Preserve editable word, reading, source surface and meaning; deck selection and inline new-deck creation; explicit optional Indonesian AI generation with cancellation/error handling; literal original context; required-field validation; explicit **Simpan kartu** and cancel. The sky source well and literal surface mark visually align with Context Peek. If the draft has no source, hide source-specific fields. If there are no decks, retain the existing inline deck-creation flow and disable saving until a deck exists. Keep last-deck selection behavior.

AI is idle in all boards. English meaning is initial dictionary content, not an automatic AI result. Source text is original, not AI-generated. Do not add tags, audio, cards/templates, frequency/JLPT, new FSRS controls, cloud or external Anki integration. The duplicate hint is abbreviated UI copy: the existing backend merges the same normalized word **and reading in the same deck**, adds context, retains edited meaning and does not reset study progress. No scheduling or persistence behavior change is proposed. Headers and action footers remain available when bodies scroll;02 requires a compact-width adaptation if selected.

Generated with the built-in Imagegen tool. Exact generation [prompts.json](prompts.json). Original generated files retained; the three PNG workspace copies are references, not runtime assets. The selected implementation sends only editable word/reading to the optional Indonesian-meaning AI action; original context remains local for source display/saving.
