# Sentence Patterns reference pages

Match the seven G115 local-preview pages to `docs/mockups/inspiration-grammar/sentence-patterns-strand/` (the summary reference is named `sifat.png`). Use the supplied temporary copy and shared Airy Focus/reference panels. Retain Kana, immutable four-question practice, ungraded writing and actual completion; no sample-answer button, subagents or publication.

- [x] Observe a failing reference-data/validation test.
- [x] Add explicit frame composition and all seven authored reference panels using shared components.
- [x] Review one batch of desktop light and compact dark screenshots; fix material issues and confirm at most once.
- [x] Update documentation; run unit/build/E2E and detector checks; verify published resource hash.

RED evidence: `.local/sentence-pages-red.log` shows the expected missing reference title/data failure. Content validation then passed12 tests. Local build/typecheck and16 focused E2E tests passed (`sentence-pages-local-build.log`, `sentence-pages-focused.log`). The visual batch covers all seven pages at1536×1024 light and760×620 dark, body/end captures under `.impeccable/review/sentence-page-*`; contact sheets `sentence-desktop-body.png`, `sentence-desktop-end.png`, `sentence-compact.png`. The model, two comparison contexts, tables, full-width notes, writing and reachable footers match the reference composition. No material issue required another UI edit.

Self-review: the frame presentation and complete reference pages are selected by explicit data, without G115 rendering conditions. GrammarConcept and existing formation/examples/usage/comparison/summary components are reused. Nested copy and Han annotations are validated at composition/compiler boundaries; questions/Q4–Q7, canonical identity and historical snapshot flow are unchanged. Read-only navigation and writing do not record study. Actual saved answers control completion and Selesai. Kana, offline fonts and Airy Focus foundations remain. The user's removal of sample-answer controls takes precedence over the illustrative summary PNG.

Final verification:149 unit tests in31 files pass (`.local/sentence-pages-unit.log`); normal build/typecheck passes (`sentence-pages-build.log`); detector returns `[]` (`sentence-pages-detect.json`); design JSON parses. Full `npm run test:e2e` passes154 tests with one opt-in live API test skipped,155 discovered, in4.8min (`sentence-pages-e2e.log`), including all three new Sentence Patterns tests. Published n5 resource SHA256 remains `3983e02fac016ce5bcee638fc157341f0a9ce746adac00b57db3081478fd4f5d`. Product/design/shell/authoring documentation updated and local preview current. No installer or publication requested; no required work remains.
