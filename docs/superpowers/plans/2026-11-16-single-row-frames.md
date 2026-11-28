# Prefer Single-Row Sentence Frames

User preference: keep formula slots in one row and their examples directly below, reducing font/padding/gaps before wrapping.

- [x] Add regression checks for six-slot single rows at desktop, intermediate and compact widths.
- [x] Select normal/compact/dense styling from actual frame width and text metrics, with Japanese text at least 14px and label text at least 12px using existing tokens.
- [x] Preserve aligned examples, content, Kana, progress and the independent verb-transformation layout.
- [x] Run relevant unit/build/desktop checks, inspect the updated G024 captures and record results. Existing unrelated stale content fixtures remain outside scope.

Wrapping is a last resort when even the minimum readable dense slots cannot fit; it is no longer preferred over a compact single row.

## Evidence

- RED: the four new density-policy unit cases failed before implementation; the previous 14 frame cases passed. GREEN: all 81 relevant unit tests across six files pass.
- `npm run build` (including typecheck) and `npm run learn:preview` pass.
- Targeted captures confirm one row for G024/G017/G060 at 1440, 1024 and 760 pixels, aligned examples and Japanese quotation text at least 14px. G024's worked verb stays on one line at these sizes.
- Batched visual inspection confirmed six formula boxes and six matching example boxes on one row for G024 desktop/compact, with compact font/gaps/padding and no regrouping of authored content.
- Detector ran once over the two production files and returned `[]`, exit 0. Scoped whitespace checks pass. No subagents, publication, or shared token/font changes.
- Full Particles audit passes all 588 configurations across 21 lessons: zero overflow/alignment failures and zero wrapped frames in the recorded matrix. The captures, audit and G005/G022 regression pass together (three desktop tests, 1.6 minutes).
- The six-strand desktop matrix also passes (12.1 seconds), covering all seven panels, themes, sizes and scripts for the representative lessons.
