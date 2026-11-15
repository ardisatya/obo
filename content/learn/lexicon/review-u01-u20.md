# Independent aggregate editorial approval — U01–U20

Date: 2026-11-14

Status: **approved** for the exact complete authored source set at Lexicon1.1.0.

Range SHA-256: 43d14cc27bd5f3a70b06e45af2fbb5db0ead067e47ccbc50adeaa82f8a2a8e5d

Source SHA-256: 969d2f7fa73f6744c4f08f89199682a4f764a76b4a55329157aec97cc8a089a1

Aggregate reviewer: independent Codex agent `/root/release_lexicon_u01_u10`. The actual linguistic reading was divided between two independent editorial agents as documented below. This is AI editorial review, not native-human Japanese or Indonesian certification.

## Exact evidence and reviewer division

The full source digest covers the raw bytes of every file exported by `content/learn/lexicon/index.mjs` as `authoredFiles`, in that exact order: the manifest itself, followed by u01.mjs through u20.mjs. The manifest was independently read and its actual exports checked against that canonical list. Its SHA-256 is `1ba3c6690aefb439fbba95c7a8cd16c15c704cc343a4a539a7b4cc8128e96a55`.

The source workbook is the actual `resources/syllabus/JLPT_N5_Canonical_Content_Inventory_v1_0.xlsx`, read using `readInventory`; its byte digest is the Source SHA-256 above. `LEXICON_VERSION` was independently read from the actual compiler and is 1.1.0.

| Range | Actual editorial reader | Items / questions | Final unit-byte range SHA-256 | Final report SHA-256 |
| --- | --- | --- | --- | --- |
| U01–U10 | `/root/release_lexicon_u01_u10` | 450 / 900 | `bbeb211ae6b7e714e69ff2ea273aafe1d79022464d3dacf14804b0ad9851fbcf` | `068a66c8b88ed914c4ea1e139fc9c8f52e66cc3ae87e22274b23003dac491945` |
| U11–U20 | `/root/release_lexicon_u11_u20` | 450 / 900 | `258e97f557cfd4f68a7048fac8fb11987cf8b33c84a07123477b630c6fee3343` | `15fbe47869ceb8fd0108a279da0e2e20d887849c37fab601d953949f2ef63165` |

Each range digest concatenates only its ten module files in ascending unit order, without separators. The detailed completed reports are [U01–U10](review-u01-u10.md) and [U11–U20](review-u11-u20.md). Both actual report files were read, checked for approval/version/range identity and independently hashed. Both actual final module ranges were rehashed and matched their reports before this aggregate approval was written. The aggregate reviewer personally read U01–U10; the U11–U20 linguistic approval relies on the named independent reader's completed range review, not a claim of a second personal reading of those 450 entries.

## Complete content coverage

Together the two completed reviews cover every canonical authored vocabulary and Kanji item in all twenty units: V001–V800 and K001–K100, totaling 800 vocabulary, 100 Kanji, 1,000 contextual example slots, 1,800 questions, 7,200 options and 7,200 option-feedback entries. Canonical terms, vocabulary readings and On/Kun references were consumed alongside authored Indonesian meanings/usage, Japanese examples/annotations, contextual Kanji word readings and translations, stems, all options, correct keys and feedback relationships.

Repeated literal feedback was reviewed through its full sentence templates and every actual substituted term/gloss/form/target/key/context, with non-template entries inspected directly. This is an actual semantic editorial review supported by mechanical checks, not approval inferred from item counts or compilation. Meaning-constrained questions were checked under their actual task: another grammatical sentence need not express the requested meaning. Directly synonymous alternatives that defeated the unique keyed answer were corrected while retaining valid deliberately wrong distractors, stable IDs, two-question structure and answer positions.

## Findings incorporated before approval

U01–U10 corrections include untranslated kana time labels, the price sense of 高い about a watch, malformed/untranslated examples for 高/円/千/万/火/土, duplicated 東/西 examples, noun entries mislabeled as frequency adverbs, 何人 usage, mismatched future/conditional practice feedback, and overlapping alternatives involving pen types, phone types, door/entrance/exit, trains, departure, 人/人々, skill adjectives, positive evaluations, intensifiers and holidays. Family questions now state their outside-family neutral register where needed. Generated meaning prompts explicitly preserve general/specific semantic scope, making category versus subtype choices answerable as best-equivalent translations. Exact item lists and final replacements are recorded in the U01–U10 report.

U11–U20 corrections, as documented by its actual reader, include overlapping alternatives for carrying, sequence connectives, photography, electric light, usual frequency, future, thinking, why, tests, diagrams/charts, which-of-two and medicine; 弾く's keyboard/string-instrument scope; 家事 versus school homework; くしゃみ's noun classification; intransitive/transitive usage for 集まる/集める; south-side versus facing-south translations; three practice-feedback context mismatches; and nine malformed/untranslated Kanji examples involving 見/私/何/天/青/長/新/古/多. The prior K081 学校 correction was retained. Exact entries and replacements are recorded in the U11–U20 report.

## Verification and disclosed limits

The aggregate reviewer independently compiled the actual final manifest output against the real workbook: twenty ready units, 900 items, 1,000 example slots and 1,800 questions. The manifest exports exactly index plus all twenty canonical unit modules, with no omitted/extra unit or source substitution. The structural compiler validates complete coverage, IDs, two four-choice questions per item, distinct choice/feedback strings, valid annotations, contextual kana readings and target-character membership. Both range reports document additional feedback/reading checks. The focused lexicon test run passed: `npm test -- tests/lexicon-content.test.ts tests/lexicon-units.test.ts tests/lexicon-publication.test.ts` (3 files, 5 tests).

No blocking editorial issue remains in the exact reviewed source set. Eight correct Kanji entries in U11–U20 retain duplicate example sentences: K053, K054, K070, K071, K074, K075, K088 and K098. The U01–U10 range has no duplicate first/second Kanji sentences after correction. Generic usage notes and recurring sentence patterns remain across the course; these limit pedagogical variety, not the correctness of the approved teaching or keyed answers. On/Kun inventories are source reference metadata rather than exhaustive dictionaries; actual contextual readings are authoritative.

This approval applies only to the full exact digest, actual workbook and Lexicon1.1.0 above. It does not approve later edits, claim an official JLPT list, certify every workbook field independently, validate psychometric difficulty, replace human native-editor certification, or assert that the application/installer build and desktop tests have passed. Release integration must still run its required tests/build/E2E, preserve publication gates and inspect the actual packaged application.
