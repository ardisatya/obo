# Focused Save — Obo 1.2.6

Approved UI: [Focused Save](mockups/save-vocabulary/01-focused-save.png). User also explicitly requested the Indonesian-meaning action translate vocabulary only.

## Implementation and AI correction
- `src/SaveVocabularyDialog.tsx` and `src/save-vocabulary.css`: stacked720px dialog with word/reading, editable source surface and sky quotation, meaning/explicit AI, destination/inline creation, retained duplicate policy and fixed action footer. Actual values replace illustrative mockup contents; unrelated background controls were not copied.
- `savedSourcePreview` in `src/vocabulary-preview.ts` chooses the nearest literal match using the save-source distance rule, then reuses the bounded sentence excerpt. An absent surface is not highlighted. React text/mark preserves literal source text without HTML injection.
- Root cause: the previous `meaning` system prompt asked for contextual flashcard explanations in1–2 sentences, while study translation passed source.context to the provider.
- `electron/ai.ts` now gives meaning requests their own Japanese-to-Indonesian lexical-equivalent instruction and `{word, reading?}` JSON. No before/after context fields are serialized for this kind, even when a caller supplies them. The existing500-token budget and provider/model/credential handling remain in place.
- `electron/study-service.ts` now translates the editable base word and reading without reconstructing book context. Legacy source metadata is accepted but not used in translation. The renderer also omits source/surface from translation requests. The separate save request still includes and validates original source data through `canonicalVocabularySource`.
- Reader sentence and reader-word explanation prompts/payloads retain their contextual workflow. Local database, FSRS, saved schedules/merge semantics and explicit-only AI remain unchanged.
- Cancel/request-id/alive guards retain manual text after a cancelled late response. Provider/source errors are shown as friendly messages, stripping the IPC prefix. Inline new-deck creation and last-deck behavior remain intact.

## Verification
- RED: AI test reproduced the old contextual prompt; desktop UI regression failed for missing Focused Save copy/highlight. Both passed after implementation.
- `npm test`: **63 passed across8 files**, including provider JSON shape, omitted context, unchanged reader explanation payloads and nearest literal preview.
- Full source desktop suite: **44 passed,1 opt-in live-AI skip**. Four new cases cover actual inline-deck/save/source behavior, request-body capture, edited target independent of invalid surface, legacy caller context exclusion, provider failure/cancelled late response, compact/dark/long content, repeated-word quote, last-deck selection and keyboard focus.
- Tests use a fake provider response for request contract and lifecycle checks; they do not claim live-model translation accuracy. The live AI test remains opt-in. Existing source validation, reader, library, deck and native optimizer scenarios passed.
- Test setup was reordered to create a deck before dependent save scenarios; ready-state capture now waits for deck creation completion rather than recording a busy frame.
- Mechanical detector ran once: only the existing4px inline-highlight-radius component exception was advisory.
- Fresh independent finish review returned **ship**, with no required fixes across the source and six captures. A suggested evidence improvement scrolls the compact inline-creation controls fully into view before capture; header/footer behavior is unchanged. Packaged-binary results follow below.

## Captures
[Ready](../.impeccable/review/focused-save-light.png) · [AI loading](../.impeccable/review/focused-save-ai-loading.png) · [AI error](../.impeccable/review/focused-save-ai-error.png) · [Invalid source](../.impeccable/review/focused-save-source-error.png) · [Compact dark / long meaning](../.impeccable/review/focused-save-compact-dark.png) · [Inline deck, compact](../.impeccable/review/focused-save-new-deck-compact.png).

## Release
- `npm run dist` passed, including TypeScript/Vite/Electron and NSIS packaging.
- Installer: `release/Obo Setup 1.2.6.exe`,261835466 bytes.
- SHA-256: `367500708aafc7720682a151b8081f1d5a7be437fcf655ff22de122577f11de6`.
- The previous installer present at checksum time was reverified; historical checksum entries were retained. No installer-removal commands were issued for this task.
- Independent documentation merge added Focused Save1.2.6 guidance and `.impeccable/design.json` extension while retaining global tokens and unrelated content. JSON/version checks passed.
- Packaged `release/win-unpacked/Obo.exe` via `OBO_EXECUTABLE`: **44 passed,1 opt-in live-AI skip**. Source and packaged suites passed; capture paths were refreshed from the packaged app. No live-provider request was required.
- No runtime raster assets added; no Git repository/branch/commit/merge claimed.
