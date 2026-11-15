# Independent editorial review — U01–U10 vocabulary and Kanji

Date: 2026-11-14

Status: **approved** for this exact authored range at Lexicon1.1.0, the actual `LEXICON_VERSION` in `scripts/lexicon-content.mjs`.

Reviewer: independent Codex editorial review agent `/root/release_lexicon_u01_u10`, separate from the content implementation author. This is an AI editorial review, not native-human Japanese or Indonesian certification.

Range SHA-256: `bbeb211ae6b7e714e69ff2ea273aafe1d79022464d3dacf14804b0ad9851fbcf`

Source workbook SHA-256: `969d2f7fa73f6744c4f08f89199682a4f764a76b4a55329157aec97cc8a089a1`

The range digest covers the final raw bytes of `content/learn/lexicon/u01.mjs` through `u10.mjs`, concatenated in ascending unit order without separators. The workbook was read with the project's actual `readInventory` implementation from `resources/syllabus/JLPT_N5_Canonical_Content_Inventory_v1_0.xlsx`.

## Actual scope and method

Read the project guidance, authoring README, canonical inventory reader, actual compiler and exact-source publication gate. Reviewed all 400 vocabulary items V001–V400 and all 50 Kanji items K001–K050, consuming canonical terms/readings/English meanings and On/Kun references alongside authored Indonesian meanings/usage, Japanese sentences and annotations, contextual Kanji word readings, Indonesian translations, and both questions with every option, keyed answer and associated feedback. This covers 450 items, 500 example slots, 900 questions, 3,600 options and 3,600 feedback entries.

| Unit | Vocabulary | Kanji | Items | Questions |
| --- | --- | --- | ---: | ---: |
| U01 | V001–V040 | K001–K005 | 45 | 90 |
| U02 | V041–V080 | K006–K010 | 45 | 90 |
| U03 | V081–V120 | K011–K015 | 45 | 90 |
| U04 | V121–V160 | K016–K020 | 45 | 90 |
| U05 | V161–V200 | K021–K025 | 45 | 90 |
| U06 | V201–V240 | K026–K030 | 45 | 90 |
| U07 | V241–V280 | K031–K035 | 45 | 90 |
| U08 | V281–V320 | K036–K040 | 45 | 90 |
| U09 | V321–V360 | K041–K045 | 45 | 90 |
| U10 | V361–V400 | K046–K050 | 45 | 90 |

U01's complete entry-specific prose and feedback were read directly. U02–U10 were inspected in compact complete semantic views: repeated usage text was shown once with references, and repeated feedback was checked against its full literal templates and every actual substituted term, gloss, inflected option, target and example translation. The final mechanical comparison verified 3,238 feedback entries against those reviewed templates; the two intentionally rewritten contextual feedback entries V236-Q2 and V399-Q2 were inspected separately. These 3,240 entries plus U01's 360 cover the entire range. The final distinct annotations from usage, examples, stems, correct options and correct feedback were also inspected. This method does not equate successful structural compilation with editorial review.

Question uniqueness was assessed against the requested Indonesian meaning or contextual word reading. A grammatically valid distractor can remain wrong for that request. Deliberately wrong readings/forms were preserved. Exact synonyms and misleading broad alternatives were replaced where needed; general-versus-specific vocabulary instructions now explicitly ask learners to preserve the original word's semantic scope.

## Material corrections

| Entries | Correction |
| --- | --- |
| K009–K015, K018 | Replaced untranslated kana time labels such as “Sekarang pukul よじ (bacaan Jepang)” with actual Indonesian times: four through ten, and half past seven (“setengah delapan”). Japanese contextual readings remain unchanged. |
| V261, K033 | Corrected the watch sentence 高い from “Jam ini tinggi” to “Jam ini mahal.” |
| K033 | Replaced invalid bare 高 / たかい / これは高です with 高校 / こうこう in a sentence about an older sister attending SMA. |
| K041 | Replaced bare 円 / まるい with 円 / えん in a real circle-drawing sentence. The retained On/Kun source metadata remains reference information. |
| K043 | Replaced the bare 千 / ち placeholder with 三千 / さんぜん in a three-thousand-yen shoe-price sentence. |
| K044 | Replaced the bare 万 / よろず placeholder with 一万円 / いちまんえん in a payment sentence. |
| K047, K050 | Replaced generic “Ini contoh penggunaan …” examples with actual fire-for-cooking and black-soil sentences/translations. |
| K024, K025 | Replaced duplicate second examples with 東口 / ひがしぐち and 西口 / にしぐち in station meeting/waiting contexts. |
| V151–V155 | Replaced the incorrect frequency-adverb description of ラジオ, 音楽, ニュース, 家 and 部屋 with noun and particle guidance. |
| V232 | Replaced the family/honorific description of 何人 with the actual question for number of people and contextual なんにん reading. |
| V236-Q2 | Feedback now explains the actual future baby-birth sentence rather than reusing the past-tense teaching-example translation. |
| V399-Q2 | Feedback now explains the actual conditional exercise/fatigue sentence rather than reusing the past-tense teaching-example translation. |

Overlapping distractors were replaced at their existing positions, with corresponding option feedback. Correct answer positions and question IDs remain stable:

| Entry | Alternative replaced | New distractor |
| --- | --- | --- |
| V058 | ボールペン / pulpen | 紙 / kertas |
| V059 | ペン / pena | 辞書 / kamus |
| V068 | スマートフォン / ponsel pintar | カメラ / kamera |
| V069 | 携帯電話 / telepon seluler | 時計 / jam |
| V076 | 入口 / pintu masuk | 辞書 / kamus |
| V077 | ドア / pintu | 本 / buku |
| V078 | ドア / pintu | 紙 / kertas |
| V162 | 地下鉄 / kereta bawah tanah | 自転車 / sepeda |
| V163 | 電車 / kereta | 船 / kapal |
| V189 | 出る / keluar, also valid for departing buses | 歩く / berjalan kaki |
| V190 | 出発する / berangkat | 止まる / berhenti |
| V226 | 人々 / orang-orang, also within 人's plural usage | 家族 / keluarga |
| V227 | 人 / orang, also usable with plural referents | 父 / ayah saya |
| V247 | 上手 / mahir | 元気 / sehat; bersemangat |
| V248 | 下手 / kurang mahir | 静か / tenang; sepi |
| V249 | 楽しい / menyenangkan | 新しい / baru |
| V251 | 面白い / menarik; lucu | 難しい / sulit |
| V277 | きれい / cantik; bersih | 不便 / tidak praktis |
| V279 | 本当に / benar-benar | 時々 / kadang-kadang |
| V280 | とても / sangat | 毎日 / setiap hari |
| V372 | 休日 / hari libur | 先月 / bulan lalu |
| V373 | 休み / liburan; istirahat | 来月 / bulan depan |

V202/V204/V206/V208/V212/V214 application prompts now specify the neutral form used when speaking to people outside the family, making the taught own-family versus honorific contrast explicit. The 360 generated vocabulary meaning prompts in U02–U10 now request the most appropriate meaning at the original word's general/specific level; application prompts request the most appropriate word for the stated meaning. This disambiguates category versus subtype choices without pretending that every other grammatically valid sentence is ungrammatical. U01's more contextual prompts were retained.

## Verification and limits

Each of the ten final modules and the combined range compiled successfully against the real workbook: 400 vocabulary, 50 Kanji, 500 example slots and 900 questions. Stable IDs and all 900 answer positions were compared with a pre-edit snapshot and preserved. The compiler checked coverage, four distinct option strings and feedback strings, annotations, actual kana contextual readings and target-character membership. No placeholder translations or duplicate first/second Kanji sentences remain in this range.

`npm test -- tests/lexicon-content.test.ts tests/lexicon-units.test.ts tests/lexicon-publication.test.ts` passed: 3 files, 5 tests. Full application tests/build/E2E and packaged validation are release-integration responsibilities and are not claimed by this range report.

No blocking editorial defect remains in the exact reviewed bytes. Generic usage notes and simple recurring sentence patterns remain; this review approves linguistic correctness and answerability, not rich pedagogy, psychometric validation or native-human certification. Source On/Kun references are preserved rather than expanded into an exhaustive reading dictionary. Actual contextual word readings remain authoritative. Approval does not cover U11–U20, certify every workbook field independently, or claim an official JLPT list.
