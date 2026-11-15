# Guided lesson authoring contract

Every existing lesson receives one hand-authored guide in its corresponding `content/learn/n5/uXX-uYY-guides.mjs`. Export a default object keyed by G IDs. Do not generate explanations or option feedback with templates/loops. Existing reviewed content is a starting point; enrich it specifically for the grammar and scenario. Audience already knows kana, reads simple Japanese, and needs clear Indonesian explanation without romaji.

To see edits locally, close the local app and run `npm start` again. Startup validates and compiles current source files into a separate draft preview before opening Electron; no editorial hash update is needed for this preview. `npm run build:local` rebuilds application code for local preview, while `npm run build` remains the editorial-gated release build. Existing installers do not read project source files or preview data. See `docs/learn-content.md` for the output paths and separation from published content.

The current Learn renderer offers Kanji/Kana instead of furigana. Continue authoring Japanese as `漢字[かな]`: Kanji mode displays the base spelling, Kana displays the exact reading. Annotations take precedence over contextual fallback words, including intentionally contrasting answer options. Annotate new Japanese references inside Indonesian prose too when their reading is contextual; Indonesian text and katakana stay unchanged. `src/learn-kana-readings.json` is a display-only fallback for existing unannotated references. `scripts/create-learn-display-readings.mjs` deliberately rebuilds that registry from authored annotations/source vocabulary plus explicit contextual defaults; inspect the result and run coverage tests when extending it. It contains no grading keys and is not lesson prose. Do not replace kanji in authored questions merely to implement the visual mode.

## Seven-section presentation

The current renderer follows the seven approved PNGs in `docs/mockups/grammar-section-pages/`, including `03-contoh-v3-no-sky.png`. Its compact shared header retains the persisted Kana switch. Practice is reached through Latihan in the section index; header shortcuts and the all-sections view have been removed. **Isi materi** selects Makna, Pola, Contoh, Penggunaan, Perbandingan, Latihan or Ringkasan; explicit previous/next controls and ordinary scrolling keep each section reachable.

This is a structure-only pass over existing reviewed guides. Pola uses authored formation steps and the existing three-column base/formed/note table; its **Perhatikan** column is an authored note, not invented vocabulary. Contoh keeps mint context labels and open Japanese/translation pairs. Penggunaan reuses the first two existing examples with their context, translation and note, plus existing usage/nuance. Perbandingan presents both valid alternatives before mistakes; its neutral **Pola pertama / Pola pembanding** labels do not infer semantic categories from untagged source fields. Ringkasan likewise uses **Poin 1 / Poin 2 / Poin 3** for the existing summary array, then reuses the first example as a reminder and the existing optional ungraded writing/sample. No grammar prose is generated or reauthored to fill the approved composition.

Lesson Latihan shows one existing four-option question at a time, submitted feedback nearby, previous-question access and progression to Ringkasan. Cumulative reviews keep their existing workflow. Explicit mark-read and actual score/status are in Ringkasan; section/next-material navigation does not complete or grade a lesson. Existing completion, safe main-process grading, local drafts and Settings restoration remain unchanged. This presentation requires no guide-schema or editorial-provenance change.

## Meaning Spotlight content amendment

The earlier `docs/mockups/grammar-makna-png-v2/01-meaning-spotlight.png` trial established the Makna content arrangement retained by the approved seven-page design: goal → situation → first example/translation → example interpretation and grammar function. Makna does not repeat formation or a prerequisite disclosure.

Only **G001** was reauthored in that content amendment. Its optional `teaching.meaningSpotlight: {heading: string, interpretation: string}` supplies a specific Makna heading and explanation of the exact first example. `teaching.meaning` supplies the grammar function. Separate authored paragraphs with a blank line (`\n\n`); text is rendered literally, and Japanese runs use the bundled Japanese font/ruby renderer. All essential paragraphs remain open. Other objectives retain their authored content and use the first example's existing `note` as the interpretation and the existing `meaning` as the function. Do not automatically rewrite all objectives to the G001 example.

A limited editorial amendment may carry forward an unchanged previously reviewed range only when baseline source bytes and imported guide objects are compared, the exact changed IDs/fields are disclosed, and an independent reviewer approves the delta. Preserve historical review scope/hash and bind the current range hash explicitly; never describe a G001-only amendment as a new full-range review.

Each guide value has this exact shape:

```ts
{
 teaching: {
  goal: string, situation: string, meaning: string,
  formation: {
   steps: {from:string,to:string,note:string}[], // >=1 worked construction/transformation
   rows: {base:string,formed:string,note:string}[], // >=2 distinct representative forms
   note: string
  },
  examples: [ // exactly3: progressing in the following order
   {kind:'sentence',context:string,ja:string,translation:string,note:string},
   {kind:'dialogue',context:string,ja:string,translation:string,note:string},
   {kind:'reading',context:string,ja:string,translation:string,note:string}
  ],
  usage: {when:string,nuance:string},
  mistakes: {wrong:string,right:string,reason:string}[], // >=1, actually wrong for stated target/context
  contrast: {
   title:string,
   left:{ja:string,translation:string,note:string},
   right:{ja:string,translation:string,note:string},
   takeaway:string
  },
  summary: [string,string,string], // function, form, use/nuance; specific to this objective
  production:{prompt:string,sample:string,translation:string,note:string}
 },
 questionFeedback: [ // exact original question order; each row exact original option order a/b/c/d
  [string,string,string,string],
  [string,string,string,string],
  [string,string,string,string]
 ]
}
```

All fields must be nonempty and substantive. Dedicated Japanese fields (`from`, `to`, `base`, `formed`, example `ja`, mistake `wrong`/`right`, contrast `ja`, production `sample`) must annotate every kanji sequence as `漢字[かな]` for safe ruby rendering. No HTML. Dialogue has actual A/B utterances and corresponding multiline Indonesian translation. Reading is a short coherent message/note/paragraph in an appropriate context. Three examples must differ, not the same sentence with a label. Indonesian prose should not contain annotation brackets; Japanese forms can be cited as ordinary text there.

Original lesson `formation` is also a Japanese display field and must pass the same annotation validator. Canonical inventory `pattern` remains unchanged; the UI's `src/learn-pattern.ts` supplies curated display readings for its formula labels, with a test covering every canonical N5 label and context-sensitive 後ろ/後で. A new label with previously unseen kanji requires an explicit reviewed reading rather than a guessed automatic pronunciation. Compiler checks also reject obvious replacement-character/double-question-mark encoding corruption and grading metadata inside public teaching guides.

For transformations without verb conjugation, demonstrate meaningful assembly: noun→noun+particle→whole target expression. For contrast choose a real nearby distinction or two uses of the target; do not force an irrelevant advanced pattern or falsely label grammatical alternatives as errors. State narrow scope for defaults and exceptions. Preserve speaker intent/natural translations. Formality notes must fit the particular pattern.

Authors own their range's original `uXX-uYY.mjs` too. Ensure its3 questions test **form, contextual meaning, application** in that order, with one unambiguous answer and4distinct reasonable options. Edit existing question tuples as needed, keep objective/question identities and answer-index helper contract. Existing explanation/examples/pitfalls remain accurate and substantive. `questionFeedback` must explain each particular option; correct feedback explains why, incorrect feedback identifies its misconception and gives the applicable rule/correct form. Avoid letter labels because options shuffle. Never add feedback to public question options.

The compiler merges guides into existing authored lessons and maps option feedback to stable option IDs in main-only questions. Existing question `explanation` remains a backward-compatible fallback for historic snapshots. Do not edit compiler/schema/shared types/tests/editorial hashes while authoring a range.

Use existing canonical inventory and authored sources, and verify uncertain grammar/nuance against primary references (Japan Foundation/Irodori/TUFS) with tools. Keep a brief source list plus decisions in a range-specific author note. Independent review must read all fields and all questions/options/feedback, not just validate structure, before an exact-source hash approval is recorded. No native-human certification claim.

Independent reports replace `review-uXX-uYY.md` only after that range is actually reviewed. Include the current exact marker `Guided lessons1.1.1`, an explicit `**approved**` disposition when justified, `Source SHA-256: <workbook hash>`, and `Range SHA-256: <hash>` computed by SHA-256 updating first with the final original range `.mjs` bytes, then its final `-guides.mjs` bytes. The recording script refuses stale versions, other workbooks or changed range bytes. Root will also have shared merge/compiler/UI reviewed; authors do not self-approve their range.
