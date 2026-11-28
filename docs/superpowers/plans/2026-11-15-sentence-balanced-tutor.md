# Sentence Patterns Balanced Tutor

Implement inline without subagents. Spec: all seven PNGs and prompts in `docs/mockups/grammar-balanced-tutor/sentence-patterns/`.

Goal: G115 local preview follows the approved balanced tutor composition, preserving canonical metadata, scored questions, historical snapshots, Kana, explicit practice start and actual completion.

Architecture: optional `sentencePages.tutor`, validated alongside the existing flexible data contract. Reuse common tutor examples/usage/comparison/summary through a shared module; retain compatibility exports for Verb Forms. Add sentence-frame meaning/formation layouts. Old sentence payloads keep the existing renderer. No new dependencies, shared tokens, published content, or user-authored unrelated modules change.

- [x] Add failing content/rendering assertions and preserve question hash.
- [x] Add optional types/validation, shared tutor panels and Sentence Patterns formation.
- [x] Transcribe approved copy with complete readings, without editing scored questions.
- [x] Test desktop/compact themes, Kana, saved answers, ungraded writing and historical counts.
- [x] Run unit/build/Electron checks, inspect screenshots, update authoring/design notes and review inline.

Initial G115 questions SHA256: `f645cd66b4741dbd20fcd1047a3b739e69641f07b6ff91e7271114027a9a35f4`.

Implementation: source composition and safe-rendering tests initially failed on the old title/layout; all now pass. Sentence payloads without tutor retain their legacy composition. Formula/worked/usage lists accept one or five items without introducing quotas. Scored question hash remains unchanged. Common tutor code moved to `src/TutorPanels.tsx` with compatibility exports for Verb Forms, preventing duplicate implementations.

Visual review found a compact-scroll defect caused by a visually hidden table header positioned relative to the application rather than its table. A failing toolbar-in-viewport assertion reproduced it. Containing the header within its positioned table fixed the defect; the regression check and all seven compact screenshots now pass. Shared tokens/fonts are unchanged.

Final checks: build passed (existing Vite chunk-size advisory only); preview regenerated successfully; 198 unit tests passed across 36 files. Full Electron run: 156 passed, 1 skipped (opt-in live API), 1 pre-existing G005 preview failure at `tests/e2e/learn-preview.spec.ts:44` (the test expects an obsolete generic example wrapper). All Sentence Patterns, Verb Forms, cross-strand, saved grading and historical-session cases pass. Impeccable returned `[]`; CRLF-aware whitespace check passed.

Inline review complete without subagents. The scored-question hash still matches the initial value. No new dependencies, shared tokens, credentials, published resources, saved-data migration or approval records were introduced. Unrelated authored edits in the shared workspace were preserved.
