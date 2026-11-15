# Approved grammar section pages — structure-first implementation

The user approved all seven PNGs in `docs/mockups/grammar-section-pages/`: `01-makna.png`, `02-pola.png`, `03-contoh-v3-no-sky.png`, `04-penggunaan.png`, `05-perbandingan.png`, `06-latihan.png`, `07-ringkasan.png`. Apply their structures to the runtime. Preserve Airy Focus/global toolbar/offline fonts and shared tokens. No new mockup HTML.

## Binding scope

- Compact full-width lesson surface: breadcrumb/title, inline pattern/badge/furigana, local Isi materi index, one section at a time and explicit previous/next navigation. Retain the all-sections reading option as a secondary control and existing Settings/draft/focus semantics.
- Makna: existing purpose/situation/sky quotation/two-column interpretation and function. Match the approved shared geometry.
- Pola: mint formula row, worked transformations, formation table and existing note. Use existing authored rows/steps; do not invent missing vocabulary or example explanations.
- Contoh: mint context labels, Japanese and translation paired in fixed equal reading columns on desktop, consistent open backgrounds (no sky wells), existing note directly below each pair. Stack in compact windows.
- Penggunaan: existing usage introduction; where available reuse authored example contexts/quotes/translation/notes for contextual rows, then existing usage nuance. No new case-specific authoring.
- Perbandingan: lead with the existing valid contrast in two aligned open columns, takeaway below, then compact incorrect/correct rows. Do not label valid alternatives wrong.
- Latihan: one existing question at a time, four choices, submitted feedback adjacent, previous-question navigation and next question/summary. Safe IPC, grading, restart/resume and explicit-only completion remain intact. Cumulative reviews retain their current workflow.
- Ringkasan: three existing summary points as open rows with small mint labels, one existing reminder example and optional ungraded writing/sample disclosure. Keep explicit mark-read and actual score/status reachable here. Next-material navigation must not mark completion or grade automatically.
- Content-first fallback: no changes to authored guides, curriculum JSON, questions/keys, source workbook, editorial provenance, main-process grading, database schema, FSRS, reader or AI. Skip speculative slots when existing content is unsuitable.
- All content stays naturally scrollable; no fixed height/nested clipping. Native minimum760×620 and themes remain supported. Existing global navigation is preserved.

## Verification

Snapshot current renderer and offline course. Meaningful Electron regression first: one question, answer/next/back/resume, Settings state, G001 structure, G088 long-pattern fallback, all seven sections and native size/theme layouts. Adapt earlier stacked-question expectations to the approved sequential lesson UI. Run npm test, npm run build, npm run test:e2e. Compare runtime course bytes to baseline. Capture all seven actual G001 sections at desktop plus compact/dark coverage; compare against approved PNGs in one bounded pass. Independent finish/code review and documentation reconciliation before completion. No installer or version change required for this structure trial.
