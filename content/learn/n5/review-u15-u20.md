# Independent editorial review: U15–U20

Guided lessons1.1.2

Reviewed: 2026-11-14

Disposition: **approved**

Source SHA-256: 969d2f7fa73f6744c4f08f89199682a4f764a76b4a55329157aec97cc8a089a1

Range SHA-256: 8b636c518c7384a38bec69303d7a7c0a34e85013897217118478897441d10884

## Actual independent scope

The expanded guides required a fresh review. Historical report, approval, inventory, incoming guide and approved runtime resource are preserved in `docs/releases/1.5.0-previous-review/n5/`. This report does not carry stale approval forward over edited teaching.

Two independent editorial agents split the actual complete read, avoiding any claim that one reader reread the other's scope:

| Reviewer | Complete merged objectives | Questions / options / actual feedback |
| --- | --- | --- |
| `/root/release_lexicon_u11_u20` | G096–G114 | 57 / 228 / 228 |
| `/root/release_grammar_review` | G115–G132 | 54 / 216 / 216 |

Both readers were separate from the baseline lesson/guide authors. The grammar owner integrated corrections during review. This is independent-agent approval, not human/native-speaker certification.

Each scope included every original title, formation, explanation, pitfall and three original Japanese examples/Indonesian translations; every teaching goal, situation, meaning, meaningSpotlight heading/interpretation, formation step and table row with notes, formation note, all three distinct teaching examples with kind/context/Japanese/translation/note, usage/nuance, mistakes/reasons, both contrast sides/translations/notes/takeaway, summaries and writing prompt/sample/translation/note. All actual merged question prompts, stems, four options, correct keys, fallback explanations and per-option feedback were read. Identical repeated strings could be read once within the same objective; no semantic field was omitted.

Total coverage is 37 objectives, 111 original examples, 111 guided examples, 111 questions and 444 options/merged feedback. The grammar owner also printed all 37 current inventory pattern/objective descriptions/unit assignments and compared them with lesson coverage: 32 core, five bridge objectives G100/G110/G123/G126/G132. G132 retains its introductory receptive naming focus. Stable IDs, source metadata, answer keys, schema and historical session snapshots remain unchanged.

The first reader's detailed attestation is `.impeccable/review/release-1.5.0-grammar-u15-u20-review.md`. Its independently inspected G096–G114 subset has SHA-256 `55bde152a6acddd946bd13544924e6e335ebc0380b6d6ecfe3364137e01ff52b`, computed from UTF-8 JSON.stringify of those merged lessons in loader order. Both readers independently recomputed the same digest after all final edits. The attestation also identifies the final shared raw-file snapshot, while explicitly limiting its editorial scope to G096–G114. This combined report binds the final raw range hash above after both actual readings and integrated corrections.

## Findings and resolved changes

- All 111 incoming guide feedback rows were unrelated to actual retained questions. The integrator first compared all authored question fields with previously approved runtime data and restored exact approved per-option feedback. The reviewers read every restored merged option/key/feedback combination; the grammar owner independently asserted all 111 final question objects equal the archived publication and all 444 merged feedback values map to their corresponding guide row/option IDs. No questions/options/keys changed.
- G108: the first reader found a reading about yesterday's rain and yesterday's canceled match answered with nonpast 雨だからです. Changed to `雨[あめ]だったからです` and aligned its note. Both readers inspected the correction; the first reader's final scoped hash includes it.
- G115: writing note now correctly places the comparison baseline immediately **before** より, rather than after it. Japanese sample and all keys remain unchanged.
- G118: meaning now explicitly says to replace final い with く before なる, avoiding shorthand that could suggest appending く to the unchanged adjective.
- G120: worked input is now `晴[は]れる`, matching verb-plus-でしょう output, rather than the different noun/stem 晴れ. Clarified omission of だ **or** です for basic noun/な-adjective predictions.
- G122: takeaway says “kalimat lampau” for a specific past event. This avoids suggesting that the polite ました contrast must be in the technical plain-form register.
- G124: replaced a register-mixed but interpretable 安いが狭いです mistake with unequivocally malformed 安いだですが. The reason now teaches that an い-adjective does not take だ before ですが; it does not reject all mixing of plain subordinate clauses and polite main clauses.
- G126: writing prompt now asks for the same meaning as its sample: having to study because the exam is tomorrow. The former prompt specifically placed studying tomorrow, which the sample did not establish.
- G131: dialogue note no longer adds “kemarin”; its Japanese establishes a completed past purchase without specifying yesterday.
- G132: restored `ゆきの友達がいます` translation to “Ada teman Yuki”, avoiding unsupported possession by the speaker. Mistake reason now explains that ゆきのいう友達 can refer to a friend Yuki mentions, so it is unsuitable for the intended naming meaning, rather than universally ungrammatical.

The grammar owner printed and reread all corrected objects after edits. No additional material linguistic or ambiguous-answer finding remains. The first reader noted G114's punctual-arrival skill example is less idiomatic than a 苦手 expression; it is comprehensible, changes no answer/key, and was retained. These reports do not assert every sentence has received professional native editing.

## References and verification

- [TUFS, V＋N](https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/079.html): plain noun-modifying clauses and possible が/の alternation support the contextual G132 distinction.
- [TUFS, ～でしょう](https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson19/step1/explanation/075.html): supports plain verb predicates, noun/な-adjective omission of だ and the separate confirmation use.
- [TUFS, 丁寧体](https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/091.html): distinguishes register preferences from syntactic errors. G124 now demonstrates a clear malformed adjective construction while retaining consistent polite target sentences.

After final edits, `node scripts/create-learn-display-readings.mjs` generated 1064 contextual words/forms. `npx vitest run tests/learn-script.test.ts tests/learn-feedback.test.ts` passed 8/8 tests in two files; `npm run learn:check` passed with 20 units, 132 lessons, 396 original examples, 396 questions and four 20-question review banks. These checks supplement actual editorial reading. The first reader also ran `tests/learn-content.test.ts` (2/2 passing) and direct compileCourse structural validation.

Separate assertions verified all 111 final question objects against archived approved publication, all 444 option-feedback map values against actual source positions, valid keys and skill order. The actual workbook byte hash was independently computed and matches inventory.source.sha256. Final range SHA-256 updates first with raw u15-u20.mjs, then raw u15-u20-guides.mjs, without separators or normalization.

Release integration owns full npm test, build, E2E and packaged verification; this editorial report does not claim those commands were run by these range readers. Future content changes require renewed exact-source review and binding.
