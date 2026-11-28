# Particles balanced tutor implementation plan

> Implement inline without subagents, as requested by the user.

**Goal:** Apply all seven G033 balanced tutor PNGs to the local Obo authoring preview, including the Makna/Pola continuation requested after the initial five pages.
**Spec:** `docs/mockups/grammar-balanced-tutor/particles/README.md` and its seven PNGs.
**Architecture:** Reuse TutorPanels, the shared frame model and saved LearnPractice. Optional particle tutor additions keep old particle pages compatible. A valid contextual alternative must never be marked as an ungrammatical form.

## Constraints

- Preserve questions, IDs, grading, historical snapshots, Kana, mounted writing and actual completion.
- Use existing Airy Focus tokens and offline fonts; no shared design system changes.
- Preserve concurrent workspace edits; no publication, commits or push.

## Tasks

- [x] Add regression coverage for optional particles tutor content, contextual alternatives without deletion markup, Kana, historical counts and invalid authoring data; watch failures before implementation.
- [x] Add typed/validated optional tutor data and render five pages from the approved G033 content. Reuse the existing summary, practice and numbered usage components.
- [x] Update desktop coverage for all pages, keyboard focus, desktop light/compact dark, unanswered practice, saved writing and real completion.
- [x] Run unit tests, build, preview build, desktop suite and bounded visual inspection. Review the final diff inline and document results.

## Review focus

Old payloads must retain their original renderer; historical three-question attempts retain their own prompt/count; all Japanese tutor fields obey Kana; context alternatives have neutral styling; browsing/writing never records study.

## Evidence

### Makna/Pola continuation

The user pointed out that the initial scope left Makna and Pola on the older design. Added the missing `01-makna-g033.png` and `02-pola-g033.png` with built-in ImageGen, saved exact prompts and preserved the original generated files. These replace the old meaning/formation composition for G033. Optional tutor meaning/formation sections retain compatibility with the five-page tutor and other particles such as G005. The shared frame renderer aligns formula and example columns; predicate-specific negatives replace the old absolute は/が copy. No design token, question, grading or published resource changes.

- [x] Generate and inspect both missing PNGs.
- [x] Add regression tests and optional typed/validated meaning/formation content; share formula rendering with sentence-patterns.
- [x] Verify unit suite: 216/216 passed.
- [x] Verify build, preview, full desktop suite and desktop/compact alignment; inspect screenshots and final diff.

Final continuation verification: `npm run build` and `npm run learn:preview` passed; `npm run test:e2e` passed 157 tests with one opt-in live API skip. Particles tests confirm formula/worked box left positions and widths match within 1 px at 1536 px light and 760 px dark. Makna/Pola screenshots including their final notes and reachable footers were inspected in both sizes/themes. Existing Kana, writing, safe practice snapshots and completion tests passed. Detector returned no findings; README links/PNG signatures and the final whitespace diff were checked. Final inline review found no blocking issues; no subagents used.

### Initial five-page implementation

- Initial regression run: nine expected failures because the particles tutor was absent; old-renderer compatibility already passed.
- Final unit suite: 210/210 passed (`npm test -- --maxWorkers=2`). A parallel unrestricted run timed out two process-heavy publication tests at 5 s; limiting workers resolved resource contention without changing those tests.
- Build: `npm run build` passed; existing Vite chunk-size warning remains.
- Preview: `npm run learn:preview` passed; reviewed resources remain separate.
- Desktop feature regression: 11/11 passed across particles, sentence-patterns and verb-forms, including desktop light/compact dark and real completion.
- Visual inspection found an inherited red context-label style; an added color assertion failed first, then passed after an alternative-specific selector restored the sky background. Final desktop/compact screenshots checked.
- Impeccable detector: no findings. Diff whitespace check clean.
- Inline final review: old payload fallback, question SHA256, ID-based practice headings, historical counts, annotations, writing and completion checked without subagents. G033 question SHA256 remains `5aefca73328d5aba8a8b38e0ebcf761c97a88cc55a21e888235ffeff69b916f3`.
- Full desktop run: 155 passed, one opt-in live API skipped, two failed initially. The bold test's browser closed during the full run and passed independently twice; the initial run overlapped a build, but causation was not established. The preview test retained a stale generic G005 selector and outdated ownership sentence; updated to the existing particles meaning case/current authored sentence. Both failed tests then passed together (2/2). No product behavior changed for either issue.
