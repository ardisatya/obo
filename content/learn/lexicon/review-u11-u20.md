# Independent editorial review — U11–U20 vocabulary and kanji

Date: 2026-11-14

Status: **approved** for this exact authored range at Lexicon1.1.0, the current `LEXICON_VERSION` in `scripts/lexicon-content.mjs`.

Reviewer: independent Codex editorial review agent `/root/release_lexicon_u11_u20`, separate from the implementation author. This is an AI editorial review, not native-human certification.

Range SHA-256: `258e97f557cfd4f68a7048fac8fb11987cf8b33c84a07123477b630c6fee3343`

Source workbook SHA-256: `969d2f7fa73f6744c4f08f89199682a4f764a76b4a55329157aec97cc8a089a1`

The range hash covers the final raw bytes of `content/learn/lexicon/u11.mjs` through `u20.mjs`, concatenated in ascending unit order, without separators. The workbook hash comes from the actual bytes of `resources/syllabus/JLPT_N5_Canonical_Content_Inventory_v1_0.xlsx`, read using `readInventory`.

## Scope and method

Read project guidance, the expanded-lexicon design, the U01 pilot review, `readInventory`, the actual lexicon compiler and publication gate. Reviewed every U11–U20 vocabulary and kanji entry against its consumed canonical metadata: V401–V800 and K051–K100. This covers 400 vocabulary items, 50 kanji items, 500 example slots, 900 questions, 3,600 options and 3,600 option-feedback entries.

| Unit | Vocabulary IDs | Kanji IDs | Items | Questions |
| --- | --- | --- | ---: | ---: |
| U11 | V401–V440 | K051–K055 | 45 | 90 |
| U12 | V441–V480 | K056–K060 | 45 | 90 |
| U13 | V481–V520 | K061–K065 | 45 | 90 |
| U14 | V521–V560 | K066–K070 | 45 | 90 |
| U15 | V561–V600 | K071–K075 | 45 | 90 |
| U16 | V601–V640 | K076–K080 | 45 | 90 |
| U17 | V641–V680 | K081–K085 | 45 | 90 |
| U18 | V681–V720 | K086–K090 | 45 | 90 |
| U19 | V721–V760 | K091–K095 | 45 | 90 |
| U20 | V761–V800 | K096–K100 | 45 | 90 |

The reading included canonical terms/readings/English glosses, authored Indonesian meanings and usage notes, Japanese example sentences and their annotations, Indonesian translations, both question tasks and stems, all options and answer positions, and kanji example words/readings and on/kun reference statements. Item-specific content was inspected in compact complete entry views. Repetitive feedback was audited through exact comparison with its full sentence templates, each actual option, target, gloss and answer position; deviations were inspected explicitly. This is not a claim that structural compilation alone establishes language quality.

The feedback audit verified all 3,600 actual entries. It checks vocabulary distractor gloss-to-word relationships against the authored entries and canonical terms, correct-answer feedback against the keyed option, and kanji distractor meanings/readings against the corresponding words in that unit. Three intentional final feedback translations are checked separately below. Canonical vocabulary readings were also compared with the complete reconstructed reading of each annotated target. These checks found no remaining mismatch.

Questions were assessed under their actual Indonesian request for a specified meaning or reading. A distractor may make a grammatical sentence without satisfying that requested meaning. Directly synonymous alternatives were corrected where that distinction did not establish a unique answer. Deliberately incorrect forms and other valid distractors remain intact. Stable item IDs, question count, option count and answer positions are preserved.

## Material corrections

Mutual distractors that could correctly express the requested meaning were replaced in both questions of each affected entry, with corresponding feedback at the same positions:

| Entries | Overlapping alternatives removed | Replacement distractor |
| --- | --- | --- |
| V425/V426 | 持つ / 持って行く, broad carrying glosses | 忘れる, lupa |
| V477/V478 | それから / そして, sequential linking | まず, pertama-tama |
| V488/V489 | 写真撮影 / 撮影, photography | 注意, perhatian; peringatan |
| V544/V545 | 電気 / 電灯, electric light | 窓, jendela |
| V594/V595 | たいてい / 普段, usually | 今夜, malam ini |
| V605/V606 | 将来 / 未来, future | 生活, kehidupan |
| V633/V634 | 考える / 思う, overlapping thinking contexts | 続ける, melanjutkan |
| V637/V638 | どうして / なぜ, why | まず, pertama-tama |
| V644/V645 | 試験 / テスト, examination/test | 文法, tata bahasa |
| V672/V673 | 図 / 表, diagram/chart gloss overlap | 黒板, papan tulis hitam |
| V718/V719 | どちら / どっち, which of two | いつか, suatu hari |
| V740/V741 | 薬 / 医薬品, medicine | 休憩, istirahat |

V584's Indonesian gloss incorrectly restricted 弾く to plucked instruments despite the taught piano use. Its meaning and related V583–V586 option/feedback references now include string and keyboard instruments; its usage note explicitly illustrates guitar and piano. The canonical workbook remains unchanged.

V752 incorrectly labeled the noun くしゃみ as a dictionary-form verb. The note now teaches くしゃみが出ます / くしゃみをします and identifies the noun correctly. V797/V798 now explain the intransitive が versus transitive を relationship directly. V620 and its V619 distractor references now say “pekerjaan rumah tangga,” distinguishing 家事 from school homework.

V529 and both K075 translations now describe a window located on the south side, matching 南にあります instead of asserting that it faces south. V563, V674 and V768 correct-answer feedback now translates the actual practice sentence: liking drawing on a holiday, reading the first textbook line, and tomorrow's nine o'clock meeting time. The original teaching examples remain valid and unchanged for those three entries.

Nine kanji entries had invalid or untranslated placeholder examples:

| Entry | Correction |
| --- | --- |
| K061 | Replaced bare 見[みる]です with 見学 / けんがく in a school visit sentence. |
| K078 | Replaced “Ini contoh penggunaan 私” with これは私の本です / “Ini buku saya.” |
| K079 | Completed これは何ですか / “Apa ini?” and explained なん in its actual context. |
| K086 | Replaced bare 天[あめ] placeholder with 天気 / てんき and checking tomorrow's weather. |
| K091 | Replaced generic 青 placeholder translation with a real preference for the color blue. |
| K092 | Replaced bare 長[ながい] with 長い / ながい in a sentence about long legs. |
| K093 | Replaced bare 新[あたらしい] with 新しい / あたらしい in a new-book sentence. |
| K094 | Replaced bare 古[ふるい] with 古い / ふるい in an old-building sentence. |
| K095 | Replaced bare 多[おおい] with 多い / おおい in a sentence about much school homework. |

The previously corrected K081 second 学校 example is valid and was retained. No inventory, global approval, aggregate-source manifest, compiler, UI or application files were changed by this reviewer.

## Validation and limits

Final direct compilation of each of the ten modules and the combined owned range succeeded: 450 items, 500 example slots, 900 questions. The final feedback/reading/target audit passed all 3,600 feedback entries with zero exceptions. The reported hashes were computed after every correction.

`npm test -- tests/lexicon-content.test.ts` passed (1 file, 2 tests). `npm test -- tests/lexicon-units.test.ts tests/lexicon-publication.test.ts` passed (2 files, 3 tests). Full application build, E2E and packaged-desktop checks belong to the release integration and are not claimed here.

No blocking editorial defect remains in this reviewed range. Eight kanji entries retain identical first and second example sentences: K053, K054, K070, K071, K074, K075, K088 and K098. Those sentences/readings are correct; the repetition limits pedagogical variety but does not create an incorrect lesson or answer. Generic usage notes also remain in places where more specific teaching would be useful. These are disclosed limitations rather than fabricated distinct examples or claims of exhaustive pedagogy.

Approval applies only to the exact hashed U11–U20 source bytes and Lexicon1.1.0. It does not approve U01–U10, certify the entire workbook independently, claim an official JLPT word list, assess psychometric difficulty, or replace review by native Japanese and Indonesian human editors. Source on/kun fields are canonical reference metadata; contextual word readings, including okurigana and compounds, remain the teaching basis.
