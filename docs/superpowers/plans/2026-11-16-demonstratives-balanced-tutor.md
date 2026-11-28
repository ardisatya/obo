# Demonstratives balanced tutor implementation plan

> Implement inline without subagents, following the user's preference.

**Goal:** Apply all seven approved G007 PNGs from `docs/mockups/grammar-balanced-tutor/demonstratives/` to local Obo preview.
**Architecture:** Add optional tutor data to the existing demonstrative reference payload. Reuse frame meaning/formation and shared tutor panels, with alternative concept choices, optional question context and closing examples. Old payloads without tutor retain their original renderer.

## Constraints and review focus

- Preserve question contents/IDs/feedback and grading; historical three-question snapshots keep their own prompt/count.
- Distinguish current speaker, listener and ownership. Contextually unsuitable but grammatical sentences use neutral styling without deletion marks.
- Makna concept choices have no addition operators. Pola/example columns align; all explanation lists remain flexible.
- Kana covers every authored field, including question context and closing examples. Writing and browsing never record study; actual completion controls Selesai.
- Reuse Airy Focus/offline fonts. No publication, commits, push or unrelated workspace edits.

## Tasks

- [x] Add failing unit coverage for tutor rendering, alternatives, Kana, historical snapshots, compatibility and invalid authoring.
- [x] Implement G007 copy and optional typed/validated tutor data using shared components.
- [x] Update G007 desktop coverage for seven pages, keyboard/layout/Kana, safe practice, writing and completion.
- [x] Run unit tests, build, preview and desktop suite; inspect desktop light/compact dark and review final changes inline.

## Verification evidence

- RED: the new demonstrative tests initially reported 13 failures and one passing legacy compatibility case. GREEN: `npm test -- --maxWorkers=2` passes all 244 tests across 39 files; `npm run typecheck` passes.
- `npm run build` and `npm run learn:preview` pass. Targeted `npm run test:e2e -- tests/e2e/grammar-revamp.spec.ts` passes all seven desktop tests.
- G007 question SHA256 remains `120341e4ed56f7fa035c5d8ed2e030cd7625589d2768fee8024b8c9fc05d4813`, covering the four authored questions including feedback. Historical three-question snapshots keep their own prompts/counts.
- Visual review checked all seven pages using desktop light and compact dark captures in `.impeccable/review/demonstratives-*`. Formula/worked columns align, spatial alternatives omit plus signs, the grammatical alternative has no deletion marks, the sand boundary includes both positive examples, and footer actions remain reachable by scrolling. Practice has neutral unanswered choices and a disabled Next; writing has no sample-answer control and Selesai follows actual saved completion.
- Impeccable detector ran once over the four UI files and returned `[]` (exit 0). `git -c core.whitespace=cr-at-eol diff --check` passes.
- Inline review checked optional tutor compatibility, recursive annotation validation, flexible list counts, active question-ID validation, shared-token reuse and unchanged grading. No subagents were used.
- Full `npm run test:e2e`: 160 passed, one opt-in live API test skipped (4.8 minutes, exit 0). No desktop failures.
