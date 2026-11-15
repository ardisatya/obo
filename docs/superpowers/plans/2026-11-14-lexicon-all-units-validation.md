# Lexicon all-units integration validation

The supplied u02–u20 modules now join u01 through `content/learn/lexicon/index.mjs`. Independent per-file and combined validation covers all20 canonical units, 800 vocabulary entries, 100 Kanji, 1800 questions and 7200 options/feedback entries. The source manifest binds raw index and all20 module bytes to the expanded Lexicon1.1.0 review identity.

## Source compatibility and publication

Lexicon accepts literal Japanese plus optional well-formed existing reading annotations, because its display mode is Kanji with separately authored contextual readings. Broken annotation syntax, HTML-like text, missing coverage/options/feedback and invalid Kanji contextual readings still fail. Grammar's strict annotation validator remains unchanged. The initial all-unit/draft and literal-Japanese tests were observed failing, then passing after integration. User content was preserved except two explicitly reported invalid placeholder examples: K042's second 百 example now has ひゃく and an actual answer sentence; K081's second 校 example now has 学校 / がっこう and a school-near-station sentence. No new stroke assets/player changes were made.

Draft builds write `.obo-preview` only. The new unit test verifies all20 authored files, published lexicon JSON and existing editorial approval are unchanged by the build. Publication tests exercise an isolated u20 edit, reject release publication under the old approval and allow a full900-item draft. Prior Unit01 approval is never promoted to the expanded course. Review recording now expects an actual `review-u01-u20.md` with matching version and exact hashes; that report/approval was not invented or written. Independent code review found no important integration defects and did not certify the linguistic content.

## Checks

- Focused compiler/publication checks: 5 passed across3 files (`.local/lexicon-integration/compile-tests.log`).
- New desktop checks: 4 passed (`.local/lexicon-integration/desktop-focused.log`). They visit every vocabulary/Kanji unit, test Unit02 Word Spotlight and saved-practice restart, Unit20 Reading Workspace/Kanji Spotlight and real completion, explicit import/cancel, unchanged Grammar state and compact dark actions. Published resources remain Unit01-only.
- `npm run build:local`: passed, compiling all900 draft items/1800 questions, current grammar preview, offline tokenizer, TypeScript, Vite and Electron (`.local/lexicon-integration/build-local.log`). Existing Vite large-chunk warning remains.
- Final `npm run typecheck`: passed after the desktop test harness update.
- `npm test`: 118 passed, 2 existing grammar Kana failures (`.local/lexicon-integration/unit-all.log`); no lexicon failures.
- `npm run build`: blocked by the existing grammar exact-source editorial gate (`.local/lexicon-integration/build-release.log`).
- Direct lexicon release build: correctly rejects publication without exact-source expanded editorial approval (`.local/lexicon-integration/release-gate.log`).
- UI detector: no findings (`.local/lexicon-integration/design-detect.json`).
- Full `npm run test:e2e`: 131 passed, 1 opt-in test skipped, 1 new-test timing failure when scrolling an old DOM button during asynchronous unit replacement (`.local/lexicon-integration/desktop-all.log`). The test helper now waits for the selected unit's actual preview content. The entire four-test new-unit file then passed three consecutive runs: 12 passed, 0 failed (`.local/lexicon-integration/desktop-final.log`). Product code did not require a change; the remaining desktop scenarios all passed. Final TypeScript check passed after the helper fix.

Desktop Unit02 vocabulary/Kanji and compact-dark Unit20 catalog screenshots in `.impeccable/review/all-units-*` were inspected against the approved layouts. No shared palette, font, radius or spacing tokens changed. To use the expanded local content, restart through `npm start` or `npm run dev`; packaged installations retain reviewed resources until editorial publication is completed.
