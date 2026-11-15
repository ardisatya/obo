# Independent editorial review: U08–U14

Guided lessons1.1.2

Reviewed: 2026-11-14

Reviewer: independent editorial agent `/root/release_grammar_review`. The reviewer did not author the baseline lessons or expanded guides; corrections below were made during independent review. This is agent review, not native-human certification.

Disposition: **approved**

Source SHA-256: 969d2f7fa73f6744c4f08f89199682a4f764a76b4a55329157aec97cc8a089a1

Range SHA-256: a5197f8d74b37108369725556fd6d4af8787ea091d7845cc85d4ac1d640acd8d

## Actual scope

This is a fresh complete read of G047–G095 after the teaching expansion, not a claim that stale 1.1.1 approval covered changed guides. Historical reports, approval, inventory and the incoming changed guide were preserved in `docs/releases/1.5.0-previous-review/n5/` before replacement. Original `u08-u14.mjs` remains byte-identical to the previous review: SHA-256 `69ec50c839f501fa3805fea4e63eda933248ac9c74c54c0bd900bfe49bfa1f54`. The guide had materially changed, including regressions that structural validation could not detect.

All 49 merged lessons were read in objective order: every title, formation, explanation, pitfall, 147 original examples/translations; every teaching goal, situation, meaning, meaningSpotlight heading/interpretation, worked step, table base/formed/note, formation note, 147 guided examples with kind/context/Japanese/translation/note, usage/nuance, mistakes/reasons, both contrast sides with notes/takeaway, summary and optional writing prompt/sample/translation/note. The read checked Japanese grammar/readings, Indonesian accuracy, scope, coherent context and whether mistakes were actually unsuitable for the intended use.

All 147 questions were read with prompt, stem, four options, correct option, fallback explanation and all 588 actual merged optionFeedback values. Questions retain form/meaning/application order. All 49 inventory patterns/objective descriptions/unit assignments were printed and compared with lessons: 47 core and two bridge objectives, G079 and G080. The actual workbook SHA-256 was independently computed and matches inventory.source.sha256 above. No curriculum metadata was invented or changed.

## Findings and corrections

- All 147 incoming questionFeedback rows referred to prior illustrative examples rather than actual existing questions. G047-Q1 correctly selects を (option b), but incoming feedback called that response a request to show a pen and marked another option correct. The integrator verified complete authored question objects against the previously published reviewed resource (editorial content SHA-256 `84c31d9254a93af4bc1ebd679094ccae07907b85ff770e8d8528e3f2eafc3394`) and restored its exact option-specific feedback. This reviewer then read all restored merged question/option/key/feedback combinations and independently asserted correspondence. No question, option, key, stable ID or historic snapshot changed.
- G047: writing prompt now asks for a pen, matching its sample, instead of a notebook with a pen answer.
- G048: corrected replacement of the akhiran ます while preserving the verb stem; incoming reason incorrectly called ます the stem.
- G051, G067, G071, G077, G081, G083 and G091: corrected contrast notes describing different Japanese sentences from actual right-hand examples: question versus noun-listing, nonpast versus adjective class, before versus after, invitation versus question, positive request versus prohibition, and turning versus left-side location.
- G055: repaired unsupported mixed annotations in meaning/formation/usage/summary to `一[ひと]つ / 二[ふた]つ / 三[みっ]つ / 九[ここの]つ`. Restored `十[とお]` as ten in this counting system, without つ, while retaining `十個[じゅっこ]` as an appropriate alternative. Made the 枚 contrast a valid request for a sheet of paper instead of an unnatural ordinary-cake counter.
- G059: reading note says the speaker drinks both beverages; Japanese does not assert liking both.
- G063–G067 and G072: table notes now describe actual row words (学生, 休み, 寒い, 暑い, 元気, 会議), rather than other example words. G064 transformation note matches Nです input; negation is attributed to the whole negative construction rather than でした alone.
- G064: removed added “belum” implication from reading translation, situation/context and writing prompt. Japanese says the speaker was not a company employee at that time; it does not assert eventual employment.
- G068: correction for 食べまする now supplies 食べる instead of changing activity to studying Japanese.
- G069: repaired `来る[くる]→来ない[こない]` into supported `来[く]る→来[こ]ない` annotations.
- G070: integrator repaired `買い物[かいもの]` into `買[か]い物[もの]`, eliminating duplicated かい in Kana display. Guide retains verb-stem and activity-noun purpose-of-motion constructions and distinct examples.
- G072: replaced grammatical 授業前に as mistake with genuinely invalid 授業な前に; reason contrasts の and な.
- G078: removed unrelated と reference from て-versus-たり contrast note.
- G081: narrowed claim about 持ちますか to possible interpretation in assistance context, instead of asserting it can only ever ask about another person's action.
- G086: replaced 使ってもいけません (which can mean the action is also forbidden) as error with invalid 使うはいけません. Correction teaches required て-form without categorically rejecting a valid alternative.
- G090–G094: mistakes now use unequivocally invalid をあります, avoiding collision between existence にあります and separate formal nominal copula であります. Existing question distractors were preserved; G094 feedback already identifies 棚であります as nominal predicate rather than requested location statement.
- G091: request to turn now uses 曲がってください; comparison note describes turning instead of previous left-side location example.

Final corrected fields were printed and reread. Other user-authored prose and expanded conjugation rows were retained. Some usage/summary/writing notes remain concise and formulaic; they are not represented as new bespoke pedagogy or native certification.

## References and verification

- [TUFS, Vて（て形）](https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/043.html): conjugation, connective use, requests and sequence forms used in expanded tables.
- [TUFS, 普通形の体系](https://www.coelang.tufs.ac.jp/modules/ja/gmod/courses/c01/lesson11/step1/card/038.html): ordinary/polite relationships and irregular forms reviewed in tables.
- [Japan Ministry of Justice, institutional rules](https://www.moj.go.jp/content/001422180.pdf): published occurrence of 企ててもいけません demonstrates why てもいけません must not be rejected as universally ungrammatical. Guide now uses an unambiguously incorrect form.

Focused tests were reproduced RED before repair: G070 produced かいかいもの and guides left 111 Japanese references partly unconverted. After source/registry corrections, `npx vitest run tests/learn-script.test.ts tests/learn-feedback.test.ts` passed 8/8 tests in two files. Integrator's feedback regression tests also demonstrated RED before restoration. Display registry was deliberately regenerated with `scripts/create-learn-display-readings.mjs` (1065 contextual words/forms at verification; later independent changes elsewhere may alter that count). Coverage checks supplement editorial reading; they do not certify language.

`npm run learn:check` exited 0: 20 units, 132 lessons, 396 original examples, 396 questions and four 20-question reviews. Separate Node assertions verified all 147 question objects against previously approved publication, all 588 merged option IDs against final guide arrays, valid keys and skill order. Range SHA-256 updates first with original module bytes, then final guide module bytes. Source hash is actual workbook byte hash.

No unresolved material linguistic or answer-ambiguity issue was found in this reviewed range. Full application tests, release build and desktop/packaged verification belong to integrator; this report does not claim those integration commands were run by reviewer. Later content edits require renewed exact-source review and binding.
