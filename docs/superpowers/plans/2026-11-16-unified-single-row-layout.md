# Unified Single-Row Grammar Layout

Execute inline without subagents. User scope: Makna and Pola for every strand except Time & counters.

**Finding:** Verb tutor meaning uses a three-column cap, transformations use a greater-than-three vertical fallback, and generic concept/formation models have separate wrapping rules. The frame renderer already has adaptive density but still wraps when the minimum cannot fit.

**Decision:** Share the measured normal/compact/dense layout across these models. Every sequence keeps its authored item count in one row. Reduce gaps/padding/fonts first, with Japanese at least 14px and labels at least 12px. If a long sequence cannot fit, contain horizontal scrolling inside a keyboard-accessible model viewport; never overflow the page or force microscopic text. Preserve Time & counters' current markup/layout and all authored content/grading.

- [x] Add failing unit coverage for 4/5/8/12 items, strict single rows and Time & counters opt-out.
- [x] Share adaptive measurements and an accessible horizontal viewport across frame, verb and generic models.
- [x] Audit all 130 active non-Time Makna/Pola at desktop/intermediate/compact widths and both scripts; verify a long sequence's keyboard scrolling.
- [x] Verify Time & counters unchanged, run relevant unit/build/desktop checks, inspect bounded captures and record known stale content tests separately.

Tables of examples/forms remain tables; the policy applies to explanatory boxes and transformation sequences, not to transposing all tabular data.

## Verification

- 91 focused unit tests passed, including 1/2/4/5/8/12-item verb sequences, legacy particle/concept models and the G013/G018 Time opt-out.
- Full unit suite: 284 passed, seven existing content-fixture failures in `grammar-v2-content`, `particle-tutor` and `verb-tutor`. These compare revised G033/G103 copy/hashes/correction fixtures. No authoring content or question hashes were rewritten for this layout work. The default parallel run also hit timing limits; a four-worker run with a 15-second test timeout isolated the same seven content failures.
- `npm run build` and `npm run learn:preview` passed.
- All 130 active non-Time lessons, Makna/Pola at four window/theme/script configurations: 1,040 combinations, zero layout failures. Evidence: `.impeccable/review/unified-row-audit.json`.
- Six final desktop regressions passed: seven pages across six shells, 12-step keyboard scrolling, G013/G018 exclusion, legacy particles with 12 boxes, verb focus/Kana/themes and short/long synthetic sequences. Evidence: `.impeccable/review/unified-row-regression.log`.
- Legacy particles' two-column CSS was scoped away from shared tracks, and its density variables now drive padding/type. Opted-in lesson sections have zero minimum width so an old one-fraction grid cannot expand to fit the entire sequence.
- Inspected desktop/compact Kanji/Kana captures in one initial batch and one confirmation batch; transformation forms and labels now share heights. Detector scans returned no findings. Scoped whitespace check accepts the workspace's CRLF line endings.
