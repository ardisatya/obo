# Independent editorial review — U01 vocabulary and kanji

Date: 2026-11-13

Status: **approved** for the authored U01 pilot at Lexicon1.0.0.

Reviewer: independent Codex review agent, separate from the implementation author. This is an AI editorial review, not native-human certification.

Range SHA-256: 2c67e4aa037963810f2baa7c1fd6fc112ceb09a6d3344bba552568a89c5de8d8

Source SHA-256: 969d2f7fa73f6744c4f08f89199682a4f764a76b4a55329157aec97cc8a089a1

The range hash covers the raw final bytes of `content/learn/lexicon/u01.mjs`. The source hash was independently computed from the actual bytes of `resources/syllabus/JLPT_N5_Canonical_Content_Inventory_v1_0.xlsx` and matches `content/learn/n5/inventory.json` → `source.sha256`.

## Scope and method

Read `AGENTS.md`, the approved Learn-tracks design, the complete authored module, the U01 canonical vocabulary/kanji metadata, `scripts/lexicon-content.mjs`, and its annotation validator. Reviewed all 45 authored meanings and usage explanations, all 50 Japanese examples and Indonesian translations, all 90 question prompts and stems, every one of the 360 options, all 90 zero-based answer positions, and all 360 corresponding feedback entries. Canonical terms, readings, and on/kun reference fields consumed by the compiler were checked alongside the authored explanations.

| Authored range | Items | Questions | Options / feedback | Editorial focus |
| --- | ---: | ---: | ---: | --- |
| V001–V005 | 5 | 10 | 40 / 40 | Personal reference, country versus nationality, alternative reading of Japan |
| V006–V010 | 5 | 10 | 40 / 40 | Relative foreignness and country names |
| V011–V015 | 5 | 10 | 40 / 40 | Names, family name, student and international-student distinctions |
| V016–V020 | 5 | 10 | 40 / 40 | Teacher title versus occupation, employee, doctor, nurse |
| V021–V025 | 5 | 10 | 40 / 40 | Engineer, institutions, country and work |
| V026–V030 | 5 | 10 | 40 / 40 | Time-of-day greetings, parting and first introduction |
| V031–V035 | 5 | 10 | 40 / 40 | Introduction closing, gratitude, apology and affirmative response |
| V036–V040 | 5 | 10 | 40 / 40 | Negation, confirmation, receiving information, what versus who |
| K001–K005 | 5 | 10 | 40 / 40 | Basic meanings and whole-word contextual readings |
| Total | 45 | 90 | 360 / 360 | Complete pilot |

Each question was evaluated against its stated Indonesian task and the Japanese text visible when practice uses the kanji script with readings hidden. The intended answer is uniquely supported among the four supplied options under that task; related or grammatically possible distractors do not satisfy the requested meaning. In particular, V005 asks specifically for Japanese nationality, V023 asks specifically for school, V030 asks for the first-introduction opener, and V039/V040 distinguish the information being requested. Correct and incorrect feedback agree with the option at the same array position. The compiler's zero-based answer to `a`–`d` mapping was also inspected.

## Findings and changes

No material corrections were necessary. The authored module was left unchanged; no IDs, counts, answers, compiler behavior, canonical content, or application files were edited by this reviewer.

Japanese wording, readings, and Indonesian meanings/translations are suitable for this introductory pilot. Explanations avoid treating literal character meanings as a translation of every compound. The teacher-title/occupation distinction, context-dependent gratitude/apology, and positive-question constraints for `はい`/`いいえ` are represented appropriately. The use note for `あなた` advises the name-plus-`さん` alternative, and `私` explains omission when the subject is understood. These choices agree with the Japan Foundation's introduction guidance in [Irodori Starter Lesson 3](https://www.irodori.jpf.go.jp/assets/data/starter/pdf/X_L03.pdf), especially its expression and grammar notes.

The country, nationality, student, and occupation meanings were cross-checked against the relevant introductory sections of the Japan Foundation's [Marugoto Starter A1 Wordbook](https://marugoto.jpf.go.jp/assets/docs/download/starter_a/MarugotoStarterWordbook_EN.pdf), including printed pages 6, 14–15, and 18–20. The material's acknowledgement of both `にほん` and `にっぽん` is supported by that wordbook and the explicit discussion on printed page L1-21 of [Irodori Pre-Intermediate Lesson 1](https://www.irodori.jpf.go.jp/assets/data/pre-intermediate/pdf/ZZ_L01.pdf).

The five kanji entries teach readings in words and sentences: `日本`, `日曜日`, `本`, `人`, `日本人`, `名前`, `名刺`, `学生`, and `学ぶ` / `学びます`. They do not force a single reading onto each kanji. The K001 reading question offers the taught `にほん` alongside three incorrect readings; it does not offer or reject the valid alternative `にっぽん`. K005 correctly separates the kanji reading `まな` from the okurigana of `学ぶ`. Canonical on/kun fields remain references rather than a recipe for assembling compound readings.

Annotated mixed spellings follow the existing `Han[kana]` contract: for example `あの人[ひと]`, `よろしくお願[ねが]いします`, and `学[まな]びます` annotate the contiguous kanji portion and retain surrounding kana. All required annotated fields compiled successfully with the existing validator. Reading annotations in the source were considered separately from what practice reveals, so a source annotation was not treated as a learner-visible answer cue.

## Validation and limits

On 2026-11-13, `npm test -- tests/lexicon-content.test.ts` completed with exit code 0: 1 test file passed, 2 tests passed. A separate direct compile/count/hash check confirmed 40 vocabulary items, 5 kanji items, 50 examples, 90 questions, 360 options, and 360 feedback entries, with the workbook and inventory source hashes equal.

The approval rests on the full editorial reading above, not on structural tests alone. It applies only to the exact hashed U01 module and Lexicon1.0.0. It does not certify U02–U20, independently re-audit the canonical workbook beyond the consumed U01 metadata and byte identity, claim an official JLPT vocabulary list, assess psychometric difficulty, or replace review by a native Japanese/Indonesian human editor. Full application build, E2E, migration, and packaged-desktop validation belong to the implementation review and are not claimed here.
