# Grammar summary control removal validation

Removed the studied-mark action and writing sample disclosure from LearnLesson, including unused callback/icon and styles. Optional writing/draft, reminder example, actual scores and navigation remain. Source baseline `.local/grammar-summary-baseline`; no Git repository.

Explicit lesson practice start/resume calls the existing markRead API before showing its saved snapshot if the objective is not already read. Failed mark leaves the original attempt retryable with no question/feedback prematurely shown; retry reuses its ID. Completion still requires all3 answers regardless of grade. Browsing/writing/script toggles do not mark, reviews do not mark objectives, historical completed attempts without a mark record study on explicit resume without changing IDs/order or other objectives. Backend API/schema/grading and course resources unchanged.

Evidence:
- RED: `.local/grammar-summary-red.log`, absent-controls assertion failed before changes.
- Build exit0; `.local/grammar-summary-build.log` (existing chunk-size advisory).
- Unit117 passed; `.local/grammar-summary-unit.log`.
- Grammar/section/guided targeted16 passed; `.local/grammar-summary-ui.log`, including failure/retry, draft/Settings, raw safe IPC and historical resume.
- Initial full desktop:112 passed/1 failed/1 opt-in live API skipped. The one stale Kana assertion compared pre-practice progress with progress after explicit start; only read:false→true differed. Updated it to assert exact unchanged progress before starting, then exactly that one expected read flag afterward. No grading/snapshot assertion weakened or removed. Kana5 passed; `.local/grammar-summary-kana.log`.
- Detector advisory: existing28px compact heading also present in source baseline; not introduced or changed.
- Parent inspected `.impeccable/review/grammar-summary-clean-1536-light.png` and `grammar-summary-clean-760-dark.png`: both removed controls absent, writing/status remain, compact footer reachable without new blank action area.

PRODUCT.md, DESIGN.md, design sidecar and README describe current progress entry and summary. Final full desktop run: **113 passed,1 opt-in live API skipped**, exit0 in3.4 minutes (`.local/grammar-summary-final-e2e.log`). Build and117 unit tests passed. No required implementation or verification remains pending.
