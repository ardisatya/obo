# Independent editorial review: five representative revisions

Date: 2026-11-14. Reviewer: `/root/grammar_g007_author`. Author: `/root/grammar_representatives_author`. The reviewer did not author these five modules. **Approved for the exact composed pedagogical identities below**, after two corrections were returned to the author and their resulting complete composed lessons were read again. This is an independent AI editorial review, not native-human certification or a UI/publication gate. No approval JSON was changed.

## Exact identities and reading method

Each lesson was composed directly with `composeLessonV2(base, patch)`, where `base` came from unchanged `loadAuthoredLessons()`. The complete JSON output was read, including title, formation, pitfalls, all inherited teaching fields, active meaning/concept/visual, decisions and borderline, comparison, three examples and all context/translation/notes, production givens/rubric/sample, and every actual option, key, and feedback entry for Q4–Q7. Hashes were then computed from the actual objects and raw module bytes. Validators support structural verification; they were not used as evidence of language approval.

Complete frozen base source identity: `36d737a6ecffa88dac7df61ee165ac5d6c32c2a843ff1470d587758e2d5e8c61`.

| ID | Composed semantic SHA-256 (`JSON.stringify(lesson)`) | Raw module SHA-256 | Frozen per-lesson base SHA-256 |
| --- | --- | --- | --- |
| G018 | `2163293984759b87ba75eb9d0a18ce3e1c5d53c8060fc53bc161984dbb899156` | `3bb3b38d85deed795a552c18928dda76d435a7ff2f5ac03e62466d028767e843` | `19240dd6a8ed8fdb2fa8649122dd81e14eb21cfdc2dff043227eb966cd0f655a` |
| G033 | `a0a154873df91c39e54e13c92c4c540272e205f9b0bf4e481e0325b2f9de65e5` | `37feb78064c28c6651e99c733d68ab3c96ae78dfd1e948a4c9f7515203e2aab0` | `d7d226421d8b1bd87e6c33eee3751b8b834eccf5b1809b1d5c09c11f6a3ddb16` |
| G040 | `10d6533db90e496032a23835ed3c72a4b83bd7705f4b93539c7133420eac6c55` | `44d635bc6b410e8514324b0104a33ebb3bcad5f09c7d1212de868deff2cec98d` | `8c792e3370419d3a19c5c053707de7f4d11752064ac87a8f45d02acc82fe4650` |
| G103 | `ca46c8328e3ec0aef08d918fa6b2d3243296fcbed7475c7446adcf380d0505e8` | `c25d03c47653a8f2fc12c2e25bc3a6f2d300820e3d2d7b6d58f74c8ce140bec3` | `baaac2c7d1fb63bd9ae50ca3d7a72aac4591862d1f257930b43290faba12ed36` |
| G115 | `ef82096dfd33014bd03876c15982a0f4156ad089f4188ad1fc204945ad94f613` | `ca1b0b2049003ce70ef712e8aead1c419ce53dabf6c210c00fc3b24c2c7d69d9` | `97ba4cf3b4925cd856905b36d8dab8f33a47493ae3a19bf06cfae99b6f1a93bc` |

## Scope, teaching, and resolved findings

G018 matches U03 approximation of quantity/duration versus clock time. Its timeline, Indonesian contrast, and comparison distinguish a point on the clock from an interval. The borderline correctly avoids declaring conversational clock-time + ぐらい universally wrong. The three examples and production preserve the distinction between 時 and 時間; から indicates starting time, not a new target. Basic polite verbs function as familiar contextual chunks as in the frozen lesson, not a newly assessed conjugation topic. Formation/usage/legacy contrast remain consistent. The basic distinction agrees with [Japan Foundation, ぐらい/ごろ](https://www.kyozai.jpf.go.jp/kyozai/material/BTS00019/ja/render.do).

G033 matches U06 subject identification with が. It avoids the false rule that all subjects or all new information require が, and acknowledges valid は contexts. The focus visual and three comparison aspects support identifying who versus discussing an established person. **Resolved:** the original mini-reading mixed an unlabelled question/answer speaker change with a stray photo note. The author replaced it with one speaker identifying a brother after a receptionist's question, then discussing that brother with は. The complete revised composed G033 was read again; context, Japanese, Indonesian, and note now agree.

G040 matches U07 positive polite い-adjective predicates, preserving the final い before です. The anatomy visual and production reinforce that formation without testing future negative or past forms. The short きれい exception is a boundary note, not a new な-adjective test. The price/height borderline states the price context explicitly; 高い is not assigned one universal meaning. The plain-form comparison is explanatory and does not require learners to produce later conjugations. The inherited な-adjective contrast must remain dormant in the v2 renderer, which selects the new comparison.

G103 matches U16 desire to perform an action, formed from a ます stem. It distinguishes desire from a firm commitment, direct questions to a friend from unsupported statements about another person's desire, and permits the known を/が variation without assessing it. The formation table includes appropriate stems and readings, including 来[き]. **Resolved:** Q6 originally offered 読んでたいです, which can be a conversational contraction of 読んでいたいです and could overlap the broad intended translation. The author replaced it with 読みたいます and feedback explaining why たい does not take ます. The full revised composed G103 was read again; the remaining answer is unambiguous. The formation and person-of-desire limits agree with [Tokyo University of Foreign Studies, Vたいです](https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/067.html). No contracted progressive-desire form is now taught or assessed.

G115 matches U18 AはBより + adjective. The frame identifies topic, standard, and property; the comparison and production reverse both participants and antonym to preserve a numeric relationship. The warm-room borderline explains relative coolness without claiming an absolute temperature category. The reading distinguishes size from price; “larger” is not treated as “better in every respect”. Earlier adjectives and particles supply the context; no superlative or later comparison construction is assessed.

All active examples have sentence/dialogue/reading progression; dialogue roles are specified, readings have two or three coherent sentences, and production givens match samples and self-evaluation criteria. Dedicated Japanese strings use the project's readings. Inherited explanatory prose can retain old unannotated contextual citations as frozen dependencies; no newly authored scored option relies on a missing reading. Production samples are review evidence only, not a requested UI answer button.

## All twenty questions and distractors

Each row records the actual key and the reason each remaining option fails under its prompt. The complete option-specific feedback was read alongside the actual option; none relies on shuffled letter references. Keys below identify source options for review only.

| Item | Key | Independent option/feedback assessment |
| --- | --- | --- |
| G018-Q4 | b | ぐらい approximates 二時間 duration. ごろ is for a time point; の lacks approximation and the needed connection; ですか does not connect this duration to the activity. |
| G018-Q5 | c | 六時ごろ gives approximate six o'clock. Six-hour duration, exact punctuality, and six repetitions are unsupported; each respective feedback explains the unit or approximation. |
| G018-Q6 | d | 三時間ぐらい preserves the intended duration. 三時ごろ changes it to clock time; 三時間ですか changes the task to a question; 三時まで supplies an endpoint without the duration. Feedback correctly labels valid alternatives as different meanings. |
| G018-Q7 | a | ごろ/ぐらい matches clock time/duration. Reversed and repeated ごろ fail on 一時間; まで/ぐらい changes the requested approximate arrival point to an endpoint. Feedback allows conversational clock + ぐらい while rejecting duration + ごろ. |
| G033-Q4 | c | 姉が supplies the person who comes. を incorrectly makes her an object; に and で do not mark the requested subject of 来ます. Each feedback is restricted to this predicate. |
| G033-Q5 | a | 父が identifies the father as teacher. The other interpretations invent an all-fathers rule, a coming-together event, or a permanent discourse topic. Feedback refutes each separate claim. |
| G033-Q6 | b | だれが asks who comes. の, で, and に do not supply this subject identification; the actual feedback does not generalize to unrelated uses of these particles. |
| G033-Q7 | d | あの人が identifies the requested brother. の leaves the identification unformed; を would mark an object in an identity sentence; に does not mark this identified subject. |
| G040-Q4 | c | 安いです is the requested cheap-price assertion. 安いですか asks instead; 高いです reverses price; 安います misattaches ます. Feedback separates task mismatch from formation error. |
| G040-Q5 | a | 高い means expensive under the stated price context. Shelf height is a possible different context, not this one; a price question and cheapness are absent. |
| G040-Q6 | b | 大きいです removes the intrusive な while retaining the adjective. 大きです drops required い; 大きいます adds the verb ending; 小さいです is valid but reverses size. |
| G040-Q7 | d | です forms the requested polite assertion after 面白い. ます misattaches, なです intrudes, and か alone does not give the requested polite assertion. |
| G103-Q4 | c | 行きたいです states the wish without promising travel. 行きました reports past travel, 行ってください requests action from another person, and 行きません denies going. |
| G103-Q5 | a | 勉強したいです establishes desire only. School acceptance, completed study, and a request to the listener are separate unsupported claims; feedback addresses those actual alternatives. |
| G103-Q6 | b | 読みたいです uses the correct stem. 読みますたい retains ます; corrected distractor 読みたいます gives たい a wrong polite ending; 読みました is grammatical past reading, not desire. |
| G103-Q7 | d | したいです completes the question about a friend's desired action. しますたい keeps ます; するたい uses the dictionary form; してください gives a request, not the desired-action question. |
| G115-Q4 | c | 30°C today versus 24°C yesterday supports 今日は昨日より暑い. 寒い and reversed-party 暑い contradict the figures; saying both cold does not supply the requested comparison. Feedback does not confuse relative temperature with overall merit. |
| G115-Q5 | a | The statement says this room is brighter. The reversed direction, superiority in every respect, and permanent darkness of the other room are not entailed. |
| G115-Q6 | b | With this bag 4 kg and that bag 2 kg, this bag is heavier. The reversed-party heavier statement is false and changes topic; a question does not repair the assertion; price is not given. |
| G115-Q7 | d | より marks spring as the temperature comparison standard. まで marks a boundary, だけ restriction, and から an origin/start in relevant earlier patterns; none expresses the requested comparison. |

No unresolved material editorial findings remain at these identities. No module from the reviewer's later draft authoring range is approved by this report. Renderer behavior, compact/light/dark/keyboard/Kana checks, historical snapshots, migration activation, final manifests and release approval remain separate gates. Any changed source or inherited semantic content must be reread before this review is reused.
