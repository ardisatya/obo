# Content-sized grammar boxes

User approved content-dependent widths after reviewing the four-step verb example. Execute inline without subagents.

Keep non-Time Makna/Pola sequences in one row. Measure each slot's displayed form, label and paired example using the bundled fonts; allocate a narrower column to short forms and a wider column to long forms. Use shared density tokens, with a 20px desktop normal size, 16px compact size and 14px readable floor. Preserve shared row heights, paired examples, accessible contained scrolling, authored content and the Time & counters exception.

- [x] Add failing allocation tests for unequal contents, bounded compression and scroll fallback.
- [x] Replace the equal-column measurement with per-slot allocation and shared CSS variables.
- [x] Verify the supplied four-stage verb case, paired frames, long sequences and Time exception. Run unit/build/Electron checks and a bounded desktop/compact visual inspection.
- [x] Document the rule and record verification, keeping existing content-fixture failures separate.

## Verification

- Three new allocation tests failed before implementation; the focused four-file run then passed all 36 tests.
- Full suite: 287 passed, seven previously identified content-fixture failures in `grammar-v2-content`, `particle-tutor` and `verb-tutor`. Run: `npm test -- --maxWorkers=4 --testTimeout=15000`; evidence: `.impeccable/review/content-width-unit.log`.
- `npm run build` and `npm run learn:preview` passed.
- All five unified desktop tests passed, including 1,040 Makna/Pola combinations over 130 non-Time lessons, keyboard scrolling with 12 steps, legacy particles and the Time exception. Evidence: `.impeccable/review/content-width-e2e.log` and `.impeccable/review/content-width-audit.json`.
- Extended focused test passed G083/G078/G024/G007 at desktop/compact widths and Kanji/Kana. It checks unequal widths, G083's full sentence fitting one desktop line, paired-frame alignment and accessible overflow. Evidence: `.impeccable/review/content-width-focused.log`.
- One batched visual review covered G083 desktop/compact, G024 paired frames and G078 compact dark. No additional polish was needed. Detector returned no findings; scoped CRLF-aware whitespace checks passed.
- No authored grammar, questions, progress behavior, shared foundation tokens or Time layout changed.
