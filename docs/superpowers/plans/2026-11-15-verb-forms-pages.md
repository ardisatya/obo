# Verb Forms reference pages

Scope: match all seven local-preview G103 pages to the supplied verb-forms-strand PNGs and temporary copy. Keep canonical metadata, four saved questions, Kana preference and ungraded writing. No sample-answer button, subagents or publication.

- [x] Add content validation and seven-page interaction coverage; observe the content test fail.
- [x] Add explicit reference data and scoped panels, reusing shared reference components and Airy Focus tokens.
- [x] Inspect desktop light and compact dark screenshots; resolve material issues.
- [x] Update documentation, run unit/build/E2E checks and verify published resource bytes remain unchanged.

Evidence: `.local/verb-pages-red.log` records the expected missing-title/reference-data failure. Content validation then passed11 tests. Local build/typecheck and13 focused E2E tests passed (`verb-pages-local-build.log`, `verb-pages-focused.log`). All seven desktop-light/compact-dark body/end screenshots were reviewed in one batch. The single fix batch centered the model parts and restored “kata sifat-i” in its caption; the subsequent G103 desktop and compact model captures confirmed it.

Self-review: optional reference data selects the composition without lesson-ID branches. Shared example/comparison/summary panels are reused, the two formation tables retain semantic headers, every new Han sequence is annotated and compiler-validated, and the actual Practice/session flow is unchanged. Read-only navigation and writing do not mark study; saved completion alone enables Selesai. No canonical identity, question array, API, credential, publication approval or installer changes.

Final verification:148 unit tests in31 files pass (`.local/verb-pages-unit.log`); normal build/typecheck passes (`verb-pages-build.log`); Impeccable detector returns `[]` (`verb-pages-detect.json`). The design metadata JSON parses successfully. Full `npm run test:e2e` passes151 tests with the one opt-in live API test skipped,152 discovered, in4.7min (`verb-pages-e2e.log`); all three new Verb Forms tests pass. Published `resources/learn/n5.json` remains SHA256 `3983e02fac016ce5bcee638fc157341f0a9ce746adac00b57db3081478fd4f5d`. Local preview was regenerated after the final copy amendment. Product/design/shell/authoring documentation is updated. No required work remains.
