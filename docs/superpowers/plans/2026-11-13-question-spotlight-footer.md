# Vocabulary practice footer correction

User request: arrange Hafalan import and replace Next on the last question with a return-to-unit action.

Place the completed-session import as a secondary action in the footer's right action group, beside the primary navigation. On the last question show Kembali ke unit, enabled after its answer saves; the header return continues to permit leaving an unfinished attempt. Before completion import remains absent. Preserve default Kanji/Grammar footer, immutable answers, progress, explicit confirmed import and saved attempts. Reuse Airy Focus tokens and natural wrapping at the760px native minimum.

- [x] Add/observe RED regression for last-question gating, footer placement, return persistence and desktop/dark compact actions.
- [x] Extend only spotlight footer configuration/presentation; remove duplicate external vocabulary import row.
- [x] Inspect actual footer captures; update scoped product/design documentation.
- [x] Verify npm test, npm run build, npm run test:e2e and targeted UI flow.

No Git repository. No new visual world or new mockup; user's correction refines the approved Question Spotlight surface.

Evidence so far: RED failed on retained Next at the final question; new5-test UI suite passes, including last-question save gate, actual return routing, retained snapshot/progress, confirmed import/cancel and1366-light/760-dark footer visibility. Parent inspected both footer captures and source default/spotlight branches; Grammar/Kanji defaults remain identical in behavior. npm test117 passed, build exit0, detector[]. Full desktop suite:112 passed/1 opt-in live API skipped, exit0 (3.1 minutes). Logs: .local/question-spotlight-footer-{red,build,ui,unit,detect,full-e2e}. Screenshots: .impeccable/review/question-spotlight-footer-1366-light.png and question-spotlight-footer-760-dark.png. No remaining requested changes.
