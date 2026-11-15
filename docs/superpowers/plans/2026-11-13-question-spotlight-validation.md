# Question Spotlight validation

Approved reference: `docs/mockups/vocabulary-practice/01-question-spotlight.png`; its JSON sidecar is approved. Source baseline: `.local/question-spotlight-baseline`. No Git repository or commit/branch operations.

Implementation: opt-in vocabulary-only presentation in LearnPractice with actual context/title/count, centered open question/stem,2x2 answers, adjacent submitted feedback and wider footer. Lexicon removes the duplicate practice title/breadcrumb only when this presentation is mounted. New scoped CSS consumes existing tokens. Shared design-system SHA256 matches the baseline exactly; Grammar/Kanji defaults and main-process content/grading/snapshot/schema/API/FSRS/AI remain unchanged.

Verification:
- RED: `.local/question-spotlight-red.log` failed on the absent `.question-spotlight-practice` before implementation.
- Initial combined UI verification:9 passed/1 test assertion failed because the import test selected all three status regions. Scoped the assertion to the actual import notice; saved deck/completion state was already correct.
- Targeted new presentation:4 passed; `.local/question-spotlight-ui-final.log`.
- `npm test`:117 passed; `.local/question-spotlight-unit.log`.
- `npm run build`: exit0; `.local/question-spotlight-build.log`. Existing chunk-size advisory remains.
- `npm run test:e2e`:111 passed/1 opt-in live API skipped, exit0; `.local/question-spotlight-full-e2e.log`.
- Detector: `[]`; `.local/question-spotlight-detect.json`.
- Recapture-only test refinement: await actual dark data-theme before screenshot, and capture completion from top plus separate import/footer detail. All4 tests passed again; `.local/question-spotlight-recapture.log`. No runtime code changed after the full suite.

Evidence: actual1536-light approved-state composition,1440-light same question,1366-light long-word top/bottom,760-dark top/bottom, completed-session top and separate import/footer detail in `.impeccable/review/question-spotlight-*.png`. Parent inspected these captures. The initial fresh review correctly requested recapture rather than judging one early light frame labelled dark and a scrolled completion frame; those evidence defects are fixed.

Measured hero gate:87% pass at1536, no missing/contradicted regions, three typography advisories. Spec has14 semantic regions, zero raster plates. Bundled approved fonts take precedence over the metric tool's unrelated Latin catalog recommendation. The generic cross-width responsive gate at1440 reports79.97% overall but labels visibly present elements missing due its region alignment; this gate has not passed or been forced. Its paired crops and complete1440 capture are supplied to the reviewer for explicit judgment. Shared shell and immutable randomized answer order are preserved rather than hardcoding one pictured example.

Documentation: scoped product/design/sidecar/README and mockup-selection documentation completed by the independent documenter; foundation tokens preserved. Fresh full final review after recapture returned **ship**, with no material code/visual findings. Reviewer confirmed every1440 region labelled missing/contradicted is visible; paired crops are misaligned. The automatic responsive phase remains open and is not claimed as passed.

Deferred minor visual differences: prompt weight/wrapping, footer-label size and answer-letter-circle size. Existing offline fonts and control tokens remain authoritative. Reviewer did not independently run a delayed-response/screen-reader experiment, and unchanged backend internals were outside the changed-source review; existing callback inspection and full tests are the stated evidence boundary. All dispositions and costs are recorded in the plan ledger. No requested runtime work or mandatory application checks remain outstanding.

The CLI `build-phase finish` refused to finalize while its automatic responsive gate is open; `.local/question-spotlight-finish.log` preserves that refusal. No force was used. The fresh reviewer’s ship disposition is an independent manual judgment, not a claim that the CLI state machine finished.
