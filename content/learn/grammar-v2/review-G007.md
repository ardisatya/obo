# G007 independent editorial review

Date: 2026-11-14. Reviewer: `/root/grammar_snapshot_compat`. Author: `/root/grammar_g007_author`. The reviewer did not author G007.

Status: **approved** for the exact pedagogical content identified below. This is an independent AI editorial review, not native-human certification, publication authorization, or a replacement for the renderer/accessibility/persistence pilot gate. No approval JSON was modified.

## Exact reviewed identity

The actual composed G007 was read in full from `loadGrammarLessons()`, not inferred from the patch or validator result. Identities were obtained from `grammarSourceIdentity()` after the reading.

| Identity | SHA-256 |
| --- | --- |
| Composed G007 semantic digest, `JSON.stringify(lesson)` | `d16053e21b73782fea0ac65eddbf4daaeaa477e4f70316f97a5a83df0156e4e0` |
| Raw `content/learn/grammar-v2/G007.mjs` source | `22ea6adedd8727968d2d6bb6025e3d2e12c93a1cfd8d7a8fb8159cbf00da6233` |
| Frozen base dependency G007 digest, `JSON.stringify(baseLesson)` | `4050fb4a5b3d26dec127dc3b971797e87db3604162148e60f4680e89708be2a1` |
| Complete frozen base source identity | `36d737a6ecffa88dac7df61ee165ac5d6c32c2a843ff1470d587758e2d5e8c61` |

The reviewed base was returned by the unchanged `loadAuthoredLessons()`. The composer pipeline observed during review was `8ab875cdbe57384e8f056757490995aa7bc427e94296541fccb9d22ecbf6e692`; this records the review environment, not a claim that subsequent renderer-only edits alter language approval.

## Scope and result

Read every inherited field and every active addition: title, top-level formation/pitfall, goal, situation, usage, inherited contrast, full meaning, spotlight, concept/visual caption and all three items, four decision steps, borderline situation/choice/reason, all comparison aspects, formation steps/rows/note, all three examples and their contexts/translations/notes, contextual mistake, summary, production prompt/givens/rubric/sample/translation/note, and all four scored questions including all sixteen actual options and all sixteen feedback entries.

Canonical inventory metadata identifies G007 as U02 `これ・それ・あれ`, demonstrative pronouns, with prior U01 as prerequisite. The active lesson teaches visible-object reference, not discourse anaphora. Identification with です, topic は, questions with か and possession with の are supplied by prior G001/G003/G004/G005. The limited next-lesson mention of この本 clearly defers determiner teaching to G008.

The facing-participant rule and the adjacent-participant borderline are appropriately distinguished. For people sharing one viewpoint, a nearby common object can take これ; the lesson does not force それ merely because the listener is also close. For participants in different positions, speaker-side/listener-side/distant-both regions support the authored choices. These distinctions agree with [Tokyo University of Foreign Studies, これ／それ／あれ explanation](https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c02/lesson07/step1/explanation/011.html). The object forms and noun-modifying forms are also separated in [Japan Foundation MARUGOTO+ demonstrative appendix](https://a1.marugotoweb.jp/en/grammar_review1.php).

Japanese forms/readings and Indonesian meanings are accurate for the specified scenes. Ownership is consistently separated from location. The teacher/student dialogue fixes who 先生 and 私 refer to; the reading fixes all three object positions. The production task supplies both owners and locations and checks the same distinctions without introducing grading or a required completion action.

## Question-by-question walkthrough

| Question | Key | Independent assessment of every alternative |
| --- | --- | --- |
| G007-Q4, context | `c` | Ani holds the speaker's umbrella across the table. `c` preserves listener-side location and speaker ownership. `a` moves the reference to speaker-side; `b` makes it distant from both; `d` changes ownership to Ani. Feedback correctly treats location alternatives as usable in different scenes. |
| G007-Q5, nuance | `a` | The book stays with B. A's それ and B's これ are explained by the current speaker. `b` contradicts the explicit no-movement premise; `c` incorrectly equates これ with ownership; `d` incorrectly permits unrestricted substitution. Each feedback addresses that actual misconception. |
| G007-Q6, correction | `d` | `d` preserves the teacher's notebook and changes only the inappropriate distant reference to listener-side それ. `a` retains the wrong speaker-side location; `b` changes ノート to 本; `c` keeps the distant reference and changes owner. The stem and correct feedback explicitly say the original is grammatically possible but contextually unsuitable. |
| G007-Q7, exam | `b` | B/Ani speaks about her dictionary held by A across the table. `b` fits B's listener-side reference. `a` incorrectly places it far from both; `c` uses A's holding-side viewpoint; `d` makes B herself the dictionary. The ownership clause does not license これ from B's position. |

Each question has one contextual answer among its actual options. No distractor relies on declaring a valid Japanese sentence universally ungrammatical. No item tests dropped は as an error. The production rubric requests the taught complete identification pattern for this exercise; it does not claim conversational particle omission is universally invalid.

## Inherited-field risk and integration boundary

The inherited `teaching.contrast` contains `この本は私のです。`. It is grammatical, with the stated translation, but introduces the next lesson's determiner and nominal ellipsis. It is not the approved v2 comparison for this G007 pilot. The enhanced renderer must select `teaching.comparison` for version 2 and keep this inherited legacy contrast dormant. This is a renderer gate to verify, not a newly found defect in the active authored comparison or a request to alter frozen source.

The inherited base's conversational `これ本です。` mistake is not present in composed active `teaching.mistakes`: the patch replaces it with a fully grammatical, explicitly context-dependent location mismatch. No false-negative repair is needed in the reviewed active lesson.

No material editorial findings remain for the exact identities above. Any later source or inherited-semantic change requires comparing the new actual composed content before reusing this review. Other lessons, visuals as rendered, keyboard/screen-size behavior and final publication are outside this review.
