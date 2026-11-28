# Particles Responsive Frame Audit

Execute inline without subagents. Use the existing Airy Focus component language.

**Goal:** Audit all active Particles lessons, fix recurring layout defects including G024, and preserve authored content/questions/progress.

**Finding:** The previous five-slot cutoff still stacks six-slot G017/G024/G060 frames. Independent formula/example lists also cannot wrap as paired rows. Intermediate widths are tighter than the native minimum once the sidebar is present.

**Approach:** Measure the actual frame width using ResizeObserver, shared CSS spacing/minimum slot widths and the rendered font's text metrics. Choose balanced rows without a hard item-count cutoff. Keep each formula slot and its worked example in the same grid item, using shared row tracks so wrapped rows remain aligned. Measure synchronously when a hidden panel becomes visible and remeasure after bundled fonts finish loading. Preserve all slots, annotations, color order, operators, and the existing verb-transformation model.

- [x] Audit every active Particles lesson in desktop/intermediate/compact widths, both themes and scripts; capture baseline problems.
- [x] Add failing regression coverage for six-slot frames and paired wrapping; retain short-frame regressions.
- [x] Implement responsive shared frame layout without content or validation changes.
- [x] Run unit tests, build/preview, relevant desktop matrices, batched visual review and one detector pass.
- [x] Document findings/results, including existing stale content-fixture failures separately.

## Baseline evidence

- All 21 active Particles tutor lessons were inspected in 588 combinations (seven pages × four width/theme/script configurations per lesson).
- The baseline audit found 16 tall-stack cases: G017 Pola, G024 Pola, and G060 Makna/Pola at all four widths. No horizontal text-overflow or existing column-width mismatch was found in this scan.
- New unit coverage reported 11 failures and three passes before implementation. It checks content-count independence, paired G022/G024 slots, balanced six/eight-slot wrapping, and the unchanged long-verb fallback.
- The first green relevant unit run passes 77 tests across six files. Full unit run: 270 passed, the same seven old G033/G103 content-fixture failures remain; no expected copy/hash or authoring source was changed.

## Final verification

- `npm run build` passes, including typecheck. `npm run learn:preview` passes with all current authored materials.
- Final relevant unit run: 77 passed. The current full unit suite has 277 tests: 270 passed and seven existing stale content-fixture failures in G033/G103. These are recorded rather than changing user-authored questions or expected hashes to make them pass.
- Desktop audit: all 588 configurations across 21 Particles lessons pass. No horizontal text overflow, mismatched formula/example columns, or forced tall-stack failures remain in the audited configurations; Kana and read-only learning progress checks pass.
- Targeted responsive captures/resize checks and the prior G005/G022 regression pass alongside the audit (three desktop tests, 1.7 minutes total). G024's worked verb remains on one line at the inspected desktop/intermediate/compact sizes.
- An intermediate audit exposed 13 transient overflow readings when hidden panels were shown before asynchronous resize measurement. Reproduction confirmed that the settled dimensions fit; synchronous visibility measurement plus painted-frame checks now cover this transition.
- Batched visual review inspected G024 and G060, including desktop and compact paired rows. Natural text measurement prevents cramped worked forms; sample backgrounds share row height. All authored slots, color order and continuation operators remain present. No content was regrouped or deleted.
- Impeccable detector ran once over the three production files and returned `[]` (exit 0). Scoped whitespace checks pass. No shared design-token/font changes or subagents were used.
- Shared-component compatibility tests: seven passed across adjectives, demonstratives, sentence patterns, time/counters and verb forms, including the six-strand matrix and long verb transformations (56.6 seconds). Together with the Particles audit/captures and prior short-frame regression, ten relevant desktop tests pass.
