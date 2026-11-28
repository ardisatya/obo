# Adjectives balanced tutor implementation plan

> Implement inline without subagents, following the user's preference.

**Goal:** Apply all seven approved G040 mockups in the local Obo authoring preview.
**Spec:** `docs/mockups/grammar-balanced-tutor/adjectives/README.md` and the seven PNGs.
**Architecture:** Add explicit adjective meaning/pages data, composed and validated alongside existing optional strand payloads. Reuse shared frame meaning/formation and TutorPanels for the five remaining pages. Preserve the legacy renderer when adjective pages are absent.

## Constraints and review focus

- Preserve current question IDs, contents, feedback and grading; old three-question snapshots keep their own prompts/counts.
- Kana applies to every authored field, including table headers and closing notes.
- Formula and worked example columns align at desktop/compact sizes; explanatory lists remain flexible.
- Browsing/writing do not record study. Writing survives section/Settings navigation; actual saved completion controls Selesai.
- Reuse shared tokens/offline fonts; no shared system changes or publication.
- Preserve concurrent workspace edits; no commits or push requested.

## Tasks

- [x] Add failing regression tests for full adjective rendering, safe historical snapshots, malformed authoring and flexible lists.
- [x] Implement G040 content, composition/validation/types and shared tutor rendering.
- [x] Add desktop checks for all pages, alignment, Kana, read-only browsing, saved practice/writing and completion.
- [x] Run unit tests, build, preview and desktop suite; inspect desktop light/compact dark screenshots and review the final changes inline.

## Evidence

- Initial targeted unit run: 13 expected failures, one existing legacy fallback pass. Full implementation then passed 230/230 unit tests (`npm test -- --maxWorkers=2`).
- `npm run typecheck`, `npm run build`, and `npm run learn:preview` passed. Existing Vite large-chunk warning remains.
- Adjective desktop checks: 3/3 passed; all seven pages, formula/worked left edges and widths within 1 px at 1536 px light/760 px dark, keyboard focus, Kana, real safe question IDs/counts, completion and saved mounted writing.
- Batched screenshots inspected for Makna, Pola, Perbandingan, Ringkasan and unanswered practice in desktop/compact themes. No blocking visual defects found. Impeccable detector returned no findings; whitespace diff clean.
- Inline review: mandatory adjective tutor shape is validated; old lessons omit adjective pages and retain their renderer; shared frame extraction preserves particles/sentence-patterns; practice headings reference only current IDs; historical Q1–Q3 prompts/counts remain authoritative. No subagents used.
- Original question SHA256: `5cacabedf142a1b6a6f437e9ddc67a65a24bfec5718b2473cda5fa14e5031395` (guarded by regression test).
- Full desktop suite: 160 passed, one opt-in live API test skipped (`npm run test:e2e`, exit 0). Existing particles, sentence-patterns, verb-forms and legacy shells passed with the shared frame changes.
- Final question hash comparison and README links passed. All work remains in the local authoring preview; no publication or repository integration was requested.
