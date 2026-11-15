# Grammar unit header cleanup

User screenshot requests removal of both the N5/unit/item-count metadata and the local Grammar/count, vocabulary/kanji shortcut and open-access/prerequisite strip. Removed both from LearnUnit; retained unit/Japanese titles, actual progress, list, read-only preview and explicit open action. The existing normal list gap remains without a reserved bar. Removed obsolete strip CSS and unused component callback wiring; global Learn tabs retain their own saved track positions. No shared tokens, course data, grading, schema/API, FSRS or AI changes.

Regression: unit-workspace test now asserts both elements and shortcut actions absent. RED observed before source change. Existing shortcut-based tests now use global Learn tabs and explicitly choose the target unit, preserving their reference/persistence assertions. Targeted Grammar/unit workspace run:13 passed.

Verification: `npm run build` exit0; `npm test`117 passed. Full desktop run:112 passed/1 opt-in live API skipped, exit0,3.1 minutes; log in `.local/grammar-unit-strip-full-e2e.log`. Other logs share `.local/grammar-unit-strip-` prefix. Source baseline: `.local/grammar-unit-strip-baseline` (no Git repository).

Visual check: actual `.impeccable/review/unit-workspace-1536-light.png` and `unit-workspace-760-dark.png` inspected; removed metadata/strip absent, shared typography/palette retained, preview/open action reachable. Detector has one advisory for the existing compact28px heading, also present in the source baseline; no unrelated typography change made. PRODUCT.md, DESIGN.md, sidecar and README reflect the simplified header/global track navigation.

All requested changes and mandatory application verification are complete.
