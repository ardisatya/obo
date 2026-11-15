# Integrate authored lexicon Units 02–20

The user added `content/learn/lexicon/u02.mjs` through `u20.mjs` and asked to proceed, deferring new stroke-animation work. Load all 20 canonical units from separate modules, retaining source IDs and both tracks. Keep the existing stroke assets/player unchanged.

Use `content/learn/lexicon/index.mjs` as a deterministic aggregate and exact-source hash manifest. Each module must declare its own single unit. Local draft builds include all 800 vocabulary items, 100 kanji and 1800 questions. Release builds still require actual independent review of the exact expanded source set; never carry the pilot approval onto the new material or modify published resources through the draft path.

The supplied files use plain Japanese in usages, stems and feedback. Lexicon is always displayed in Kanji mode with separate contextual reading fields, so accept literal Japanese and optional well-formed legacy annotations. Reject malformed annotation delimiters/readings, HTML-like text, missing fields, incomplete unit coverage and invalid options/feedback. Keep grammar annotation validation strict. Preserve user-authored file bytes except two confirmed invalid placeholder examples: K042's second 百 reading/example and K081's second bare 校 example, corrected to a real school word/reading.

All ready units use the approved Session Focus catalogs, Word Spotlight/Reading Workspace material pages and Question/Kanji Spotlight practice. Replace hardcoded Unit02–20 reference notices with actual catalog availability. Nonready/reference fallback remains supported, and opening/previewing never changes progress. Immutable existing sessions, explicit study/practice/import, credentials and FSRS remain unchanged.

Implementation choice: extend the existing draft/reviewed publication split instead of approving unreviewed new content. `npm start`/`npm run dev` rebuild the local preview and enable the expanded course. Installed/release resources remain at their previously reviewed state until exact-source review is complete.
