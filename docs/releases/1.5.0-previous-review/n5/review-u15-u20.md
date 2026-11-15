# Independent editorial review: U15–U20

Guided lessons1.1.1

Reviewed: 2026-11-13

Reviewer: independent editorial agent `/root/editorial_u15_u20`, dispatched by the release integrator. This reviewer did not author the baseline lessons or guides; the corrections below were made during this independent review.

Disposition: **approved**

Source SHA-256: 969d2f7fa73f6744c4f08f89199682a4f764a76b4a55329157aec97cc8a089a1

Range SHA-256: bef91c8bcbe290c821791031a51c9982e6aaf5f9a9a1b366f0a44b33dced73e8

## Scope and method

This is a fresh review of the current merged G096–G132 content, not a carry-forward of the previous 1.1.0 report. The reviewer read `AGENTS.md`, `PRODUCT.md`, `docs/learn-content.md`, `docs/learn-guided-authoring.md`, and the release 1.4.1 implementation plan, then compared all 37 objectives with `inventory.json` and read the actual output of `loadAuthoredLessons()`.

Review included every original title, formation, explanation, pitfall, and all 111 original Japanese examples and Indonesian translations. It also included every teaching field: goal, situation, meaning, meaningSpotlight heading/interpretation, all formation steps/rows/notes, all 111 guided examples with their kind/context/Japanese/translation/note, usage/nuance, every mistake and reason, both contrast sides and takeaway, all summaries, and every optional production prompt/sample/translation/note. Japanese readings, naturalness, Indonesian meaning, contextual scope, and the distinction between a grammatical alternative and an error for the stated intent were checked.

All 111 question prompts, stems, four options, answer keys, fallback explanations, and all 444 actual merged `optionFeedback` values were read. Review checked one unambiguous answer in the stated context, form/meaning/application order, and correspondence between each feedback string and its stable option ID. The subsequent assertions checked the merged feedback against each guide array; those structural assertions supplement this editorial read and do not certify language accuracy by themselves.

| Inventory unit | Objectives reviewed | Questions / options |
| --- | --- | --- |
| U15 | G096–G102 | 21 / 84 |
| U16 | G103–G108 | 18 / 72 |
| U17 | G109–G114 | 18 / 72 |
| U18 | G115–G120 | 18 / 72 |
| U19 | G121–G126 | 18 / 72 |
| U20 | G127–G132 | 18 / 72 |

The range contains 32 core objectives and five inventory-defined bridge objectives: G100, G110, G123, G126, and G132. G132 remains the introductory receptive naming pattern. Inventory IDs, unit assignments, core/bridge membership, question/option IDs, answer keys, and schema remain unchanged. No historical session snapshots were edited.

## Corrections in this review

- **G098:** clarified Q1's fallback explanation and the feedback for Q1 option `b` / Q3 option `a`. The distractors use intransitive 開く / 閉まる, so they should not be taught as ordinary requests for someone to open or close a window/door. Feedback now supplies the transitive 開けてください / 閉めてください requests and contrasts them with the correct result-state descriptions. Existing options and keys are preserved.
- **G132:** corrected the right contrast translation of ゆきの友達がいます from a claim that the speaker has a friend to “Ada teman Yuki.” Updated its note, takeaway, and matching summary point to preserve the relationship expressed by の without adding speaker possession. Clarified the contextual mistake reason: ゆきのいう友達 can mean the friend Yuki refers to, so it is unsuitable for “a friend named Yuki” rather than inherently ungrammatical.

No other wording was changed during this pass. Inline A:/B: dialogue translations were retained, as requested by the integrator, because the existing renderer separates them for display. The earlier G099/G108 corrections already present in the baseline were independently reread as part of the full current range.

## Primary references and decisions

- [Japan Foundation, Irodori grammar notes](https://www.irodori.jpf.go.jp/assets/data/Grammar_all.pdf), introductory lesson 10 and elementary 2 lesson 13: requests to another person and the distinction between intransitive result-state descriptions and purposeful transitive actions. Used for G098's correction; this does not imply every intransitive verb is unsuitable for a request.
- [Japan Foundation, 教科書を作ろう: 自動詞と他動詞](https://www.kyozai.jpf.go.jp/kyozai/material/BTS00002/ja/render.do): confirms the 開く / 開ける and 閉まる / 閉める lexical pairs.
- [TUFS, V＋N](https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/079.html): plain-form noun modification and possible が / の alternation within a relative clause. Applied to G132's contextual のいう distinction while preserving the introductory naming focus.
- [TUFS, ～でしょう](https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson19/step1/explanation/075.html): checked G120's conjecture scope, omission of だ after nouns/な-adjectives, and separate confirmation use. No further change needed.

## Verification and limits

After the corrections, `npm run learn:check` exited 0: 20 units, 132 lessons, 396 original examples, 396 questions, and four 20-question review banks.

A separate read-only Node assertion pass exited 0 for this range: 37 originals and 37 guides exactly match inventory order/coverage; 111 questions and 444 options retain valid identities/keys and form/meaning/application order; every merged option-feedback map equals its guide's final option order; dedicated Japanese teaching fields, original formations/examples, question stems/options pass the existing annotation validators. The final G098/G132 merged fields were printed and reread after editing.

The source hash above was read from the current `inventory.source.sha256` and independently matched against the actual workbook bytes. The range hash was computed by SHA-256 updating first with the final `u15-u20.mjs` bytes, then the final `u15-u20-guides.mjs` bytes. This report approves those exact range bytes against that exact inventory source. Future edits require renewed review/hash binding.

No unresolved material linguistic or answer-ambiguity issue was found in this range. This is independent-agent editorial approval, not native-human or professional-language certification. Shared compiler/renderer/readings review, publication recording, full unit/build/desktop checks, and packaged verification remain the release integrator's responsibility; this report does not claim those checks were run by this range reviewer.
