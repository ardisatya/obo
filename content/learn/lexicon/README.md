# Authoring vocabulary and Kanji

Keep each unit in its own `u01.mjs` through `u20.mjs`. `index.mjs` loads all20 in canonical order. Every module must export one `readyUnits` entry matching its filename, plus `vocabulary` and `kanji` arrays.

Use canonical IDs from `content/learn/n5/inventory.json` and the workbook. Every ready unit requires all40 vocabulary items and all5 Kanji. Source spelling, vocabulary reading and Kanji On/Kun metadata come from the inventory. Authored meanings, usage and explanations are Indonesian; a vocabulary item has one Japanese example/translation, a Kanji item has two contextual word/reading/example/translation records. Each item has two four-choice questions, a zero-based correct answer and four distinct option explanations. Do not change existing IDs to repair wording.

Literal Japanese text is supported in lexicon. Existing inline annotations such as `日本[にほん]` remain supported; annotations that are present must be well formed, and HTML/stray brackets remain invalid. The separate Kanji example `reading` must contain actual kana, never a placeholder such as `—`. Grammar authoring has a separate stricter annotation requirement and is unchanged.

## Local preview

Restart with `npm start` or `npm run dev` after editing source files. Both validate/rebuild the current local course in `.obo-preview/learn/` and launch unpackaged Electron with the preview enabled. `npm run build:local` prepares the current local UI/build with draft learning resources; `npm run learn:preview` compiles the data without opening the app. There is no live source reload in an already running desktop window.

The supplied Unit02–20 modules are now included: 800 vocabulary items, 100 Kanji and 1800 questions across all20 units. The approved Session Focus/Word Spotlight/Reading Workspace/practice layouts derive their availability from the loaded resource. Unsupported/nonready reference fallback remains intact. No new stroke assets or animation work were added.

## Publication

`resources/learn/n5-lexicon.json` is generated release output; do not edit it by hand. Local previews never overwrite it or the existing editorial approval. Installed applications ignore the local preview flag.

The expanded Lexicon1.1.0 sources are independently reviewed for release1.5.0. Actual U01–U10 and U11–U20 range reports and aggregate `review-u01-u20.md` bind final sources; prior Unit01-only approval is archived and was not reused for expanded content. Any later source edit requires renewed review before publication. The source digest is SHA-256 over the raw bytes of every file in `index.mjs` → `authoredFiles`, in order: the index, then u01 through u20. Review recording expects `review-u01-u20.md` with the exact range/source hashes and version; `scripts/record-lexicon-review.mjs` records an actual completed review. It does not perform the review. The release builder verifies exact source/version/inventory/report identity before writing output.

Integration corrected two invalid supplied example placeholders: K042's second 百 reading/example now uses ひゃく, and K081's second 校 example now uses 学校 / がっこう. Release editorial review additionally corrected material translations, usage, contextual examples and ambiguous distractors as recorded in the range reports. Structural validation alone is not a complete linguistic editorial review.
