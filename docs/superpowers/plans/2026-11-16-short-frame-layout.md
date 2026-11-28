# Short Sentence Frame Layout Fix

Execute inline without subagents.

**Goal:** Repair G005 Makna and G022 Makna/Pola without changing authored material or scored questions.

**Cause:** FrameFormula and its worked row share `verbSequence`, whose three-step threshold stacks four/five short sentence slots as if they were a long verb transformation.

**Approach:** Give sentence frames a separate layout helper: up to five slots stay in one aligned row; longer frames retain vertical fallback. At compact native widths, reduce gaps/padding for four/five slots using shared tokens. Preserve the current verb-transformation threshold and all short three-part layouts.

- [x] Reproduce with failing unit/desktop regression checks and baseline captures.
- [x] Implement the separate frame layout and matching compact formula/example geometry.
- [x] Verify real G005/G022 in light/dark, desktop/compact and Kana without progress changes; check representative three-slot and long-verb layouts.
- [x] Run unit tests, build and relevant desktop tests; inspect bounded before/after captures and record results.

No content, grading, validation, shared tokens, fonts or publication changes are intended. Design reference: user screenshot plus existing Airy Focus frame composition.

## Verification and review

- RED: four of the five new unit cases failed with the old frame renderer; the long-verb fallback case passed. The desktop regression captured all 12 target combinations before the fix and reported stacked slots on every one.
- GREEN: all five new unit cases pass. The relevant six-file unit run passes 68 tests, including existing adjective, demonstrative, time-counter, sentence and flexible-verb checks.
- `npm run build` (including typecheck) and `npm run learn:preview` pass.
- Desktop regression for G005 Makna and G022 Makna/Pola passes at 1440×900 and 760×620 in both themes, including aligned formula/worked columns, no text overflow, contained plus signs, reachable footers, keyboard focus, Kana/Settings persistence and unchanged learning progress.
- Six other grammar-shell/navigation tests pass. Two additional verb desktop checks pass, covering all verb panels and one/two/five-step transformations. Total relevant desktop successes: nine.
- Batched visual review checked `.impeccable/review/short-frame-before-*` against `short-frame-after-*`, including desktop G005, compact G022 Makna and desktop/compact G022 Pola. The requested four/five-slot frames now form compact rows without removing any authored slot. No second cosmetic edit was needed after visual review.
- Impeccable detector ran once over the three production files and returned `[]` (exit 0). Scoped whitespace checks pass. Shared Airy Focus tokens/fonts remain intact. No subagents were used.

## Existing checks that do not pass with current authored sources

- Full `npm test -- --maxWorkers=2`: 261 passed, seven failed (268 total). Failures are in `grammar-v2-content.test.ts`, `particle-tutor.test.ts`, and `verb-tutor.test.ts`: historical G033/G103 titles, copy, question hash and a correction fixture no longer match the current authored files. The failures concern authored content rather than the frame layout; no authoring files or expected hashes were rewritten for this task.
- The eight-test combined desktop run has seven successes and one failure in the old legacy-shell test. It expects three questions for G034/G055; both current sources are v2 with four questions. The new frame regression and six other tests pass in the same run. The two selected verb tests then pass separately.
- Preserve the user's current content and manifest edits. These unrelated content/fixture updates are outside this layout repair.
