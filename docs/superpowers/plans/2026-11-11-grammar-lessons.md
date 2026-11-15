# Guided N5 lessons implementation plan

> For agentic workers: use subagent-driven-development for independent authoring/review tasks; primary implements integration. Work in place: user explicitly says this workspace has no Git repository.

**Goal:** apply the approved seven-section lesson structure/layout to all132 N5 objectives.
**Architecture:** compile authored teaching guides with the current curriculum; expose safe lesson data, keep question feedback in main; mount a dedicated guided lesson view using existing saved practice.
**Tech stack:** React/TypeScript/Electron, local JSON/SQLite, Vitest/Playwright.
**Spec:** `docs/superpowers/specs/2026-11-11-grammar-lessons-design.md`.

## Global constraints
Existing Airy Focus/offline fonts; no .env access; no new curriculum IDs/schema/FSRS/AI; immutable historic sessions; user-approved layout and Indonesian audience already reading kana.

## Review focus
Long/irregular patterns must remain readable at760×620; section/furigana/writing state must survive Settings; unanswered question payloads must not leak option feedback; old sessions must grade against their own version; all132 guides need specific, independently reviewed explanations rather than generic pattern templates.

- [x] Freeze guide interface; add failing coverage/validation tests and run RED.
- [x] Author all guides and aligned form/meaning/application questions in three disjoint ranges; review each by a different author/reviewer before recording editorial hashes.
- [x] Implement safe compiler/feedback transport with tests for full coverage, annotation, malformed guides, selected feedback and old snapshots.
- [x] Implement guided lesson component/styles and integrate real practice with existing completion/resume/navigation. Add dedicated failing desktop tests before behavior code.
- [x] Run unit/build/desktop checks; capture target sizes/themes; independent code/visual review and fix material findings.
- [x] Update authoring/product/release docs, record editorial evidence, build installer and verify packaged offline behavior/icons/checksum.

## Progress ledger
2026-11-11: user approved mockup and all-N5 implementation. No Git operations; existing user workspace retained. Content authoring may be parallelized by disjoint ranges under the subagent-driven-development skill; all scopes are later independently reviewed. Root owns shared code/build/tests/docs.

Baseline:81 unit tests passed. RED observed for missing content version/guides, absent seven-section navigation, and leaked per-option feedback. GREEN for9 LearnStore tests after safe allowlisted projection/selected-feedback snapshot support; TypeScript passes. All-source content checks await completion and independent review of the three authored ranges.

Ruling: keep the approved lesson's three questions visible together, with real stored grading and familiar next-question focus controls; cumulative reviews retain their one-question presentation. This matches the approved mockup while preserving main-process/session semantics.

All132 guides independently reviewed in three exact-byte reports; detected encoding corruption, ambiguous/mismatched exercises and formation readings corrected before editorial hashes recorded. Course1.1.0 built successfully;85unit tests and20relevant desktop tests passed. Static code review's twoP2s (post-answer focus and unannotated formulas) addressed and independently re-reviewed as resolved; runtime feedback-focus assertions pass. Additional representative G088 captures and132-guide IPC boundary coverage follow before full-suite/release verification.

Final source verification:85unit tests/13files, build/typecheck, full81-test desktop run with80passed and1opt-in live API skipped. Updated guided suite4/4, including all132 exact guide payloads and long G088 in4size/theme combinations. Sixteen captures+four metrics checked; independent visual finish disposition ship, no material visual fixes. One detector advisory at inherited local28px compact heading. Packaging/offline verification remains.

Completed: Obo1.4.0 x64 installer262383954bytes, SHA256 a0dce7741daf7ba09e1fe02aff0584ba723c8ae8c0d0ac9da13194c1b19fa078. `npm run dist` passed. Packaged selected suite25/25; expanded offline Learn verification and Page Loop verification passed. Independent documenter found no material mismatch and preserved shared system files. Release notes at docs/releases/1.4.0.md; no actual profile installation or Git operation performed.
