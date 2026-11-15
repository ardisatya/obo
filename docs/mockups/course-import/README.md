# Tambah ke Hafalan — three shared import proposals

Created on 2026-11-14 with the built-in `image_gen.imagegen` tool. Three final PNGs were saved and verified at **2172×724**. Each comparison image shows vocabulary on the left and Kanji on the right. The user selected **option1, specifically the Focus Confirm Session variant**, which is now implemented. Options2/3 remain unselected proposals. The original image-generation work changed no runtime UI, design tokens, content, profile or approval records.

| Option | PNG | Structure and tradeoff | Exact prompt |
| --- | --- | --- | --- |
| 1 — Focus Confirm (session variant selected and implemented) | [PNG](01-focus-confirm.png) · [Session variant](01-focus-confirm-session.png) | Centered confirmation dialog with read-only item identity, deck selector and clear footer. Temporarily obscures the lesson. | [Prompt](01-focus-confirm.prompt.txt) · [Narrow refinement](01-focus-confirm.refinement.prompt.txt) |
| 2 — Context Sheet | [PNG](02-context-sheet.png) | Floating right sheet with item, actual example and destination. Keeps more lesson context visible; needs a compact-window modal/stack adaptation. | [Prompt](02-context-sheet.prompt.txt) |
| 3 — Inline Composer | [PNG](03-inline-composer.png) | Temporary two-column form expanded in the material page, without a scrim. Preserves context and whole-page scrolling; pushes teaching content downward. | [Prompt](03-inline-composer.prompt.txt) · [Narrow refinement](03-inline-composer.refinement.prompt.txt) |

## Shared content and state

### Whole-session variant

The user's follow-up requested the session-size case. [Focus Confirm — one session](01-focus-confirm-session.png) shows five vocabulary items from U01/Sesi3 on the left and five Kanji from U01/Sesi1 on the right, with a read-only list, one deck selector and Tambahkan 5 materi. [Exact edit prompt](01-focus-confirm-session.prompt.txt) and a JSON provenance sidecar are retained. The user explicitly selected this variant for implementation. The app passes all saved practice item IDs from the completed-session import action; material-header import still passes one current item. Background lesson content in the mockup remains illustrative and does not imply that header silently imports a whole session. Duplicate edits/schedules and separate Learn progress remain unchanged. The implementation uses the actual selected-item count, so one-item/historical contexts are not forced to five.

Left: V012, 名前 / なまえ / nama, Unit01 / Sesi3, example お名前は何ですか。 / Siapa nama Anda?, default option Gunakan dek Kosakata N5. Right: K001, 日 / hari; matahari, contextual 日本 / にほん, Unit01 / Sesi1, example 日本から来ました。 / Saya berasal dari Jepang., default option Gunakan dek Kanji N5. These are actual supplied course items, not live user selections.

Each half shows one item, loaded deck data and an unconfirmed import. The summary is read-only confirmation metadata, not a live FSRS card front. Both keep a labelled native destination selector, lazy default-deck creation, Batal/close and one explicit Tambahkan 1 materi action. Existing-card edits and schedules remain; Learn progress stays separate. No success toast, fabricated duplicate count or auto-created deck is shown. A future implementation must use the actual selected IDs/count, including completed-session batches, and fetch only safe item metadata through the existing local APIs. Previewing, cancelling and opening the UI must not save cards or mark study.

## Visual authority and scope

PRODUCT.md, DESIGN.md, src/design-system.ts and the user-approved Airy Focus reference remain authoritative. Current material/import screenshots were inspected before generation; their paths are recorded in sidecars. The initial generations used detailed prompts without input images. Two narrow image edits replaced English concept headings in the background with neutral Indonesian Materi; the original generated PNGs remain at their Imagegen paths, and exact edit prompts are retained.

The proposed change is **only the import component**. Background lesson composition, labels and scale are illustrative. If selected, preserve the actual approved Word Spotlight/Reading Workspace layouts, toolbar and existing material behavior rather than rebuilding the background from this raster. Use bundled Plus Jakarta Sans/Noto Serif JP, shared light/dark tokens and focus/keyboard behavior. The removed full-word/Kanji-directory shortcuts must stay absent. No editable source-content fields, extra deck-creation flow, AI, FSRS configuration or stroke work is proposed.

All three final images were visually inspected for distinct composition, correct Japanese item/readings, default deck names, duplicate-policy/progress copy, single save action and unclipped form controls. File integrity/dimensions were checked. No runtime test suite was run for this image-only task. Sidecars retain full prompts, refinement provenance, original/final source paths and inspected visual references.

Implementation uses `src/CourseImportDialog.tsx`, `src/course-import.css`, the existing Lexicon context and optional busy support in StudyDialog. It reads safe metadata, keeps actual snapshot titles/IDs/order, handles cancellation/retry/pending save and adapts the table to one-item imports. Shared foundations and original PNG/prompt provenance remain unchanged. Runtime validation is recorded separately in `docs/superpowers/plans/2026-11-14-course-import-focus-confirm-validation.md`.
