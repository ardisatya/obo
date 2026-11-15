# Kanji practice — three Airy Focus mockups

Created with the built-in `image_gen.imagegen` tool on 2026-11-14. All three are PNG, 1536×1024. The user selected **option1 — Kanji Spotlight** and requested its implementation; it is now the Kanji practice presentation. Options2/3 remain unselected proposals. The original generation changed no application code, design tokens, authored content or stored learning data.

| Option | PNG | Structure | Exact prompt |
| --- | --- | --- | --- |
| 1 — Kanji Spotlight (selected and implemented) | [PNG](01-kanji-spotlight.png) | Centered word/question, 2×2 choices and feedback below; consistent with approved vocabulary Question Spotlight. | [Prompt](01-kanji-spotlight.prompt.txt) |
| 2 — Reading Split | [PNG](02-reading-split.png) | Question/word on the left, four stacked answers and feedback on the right; echoes Kanji Reading Workspace. | [Prompt](02-reading-split.prompt.txt) |
| 3 — Session Navigator | [PNG](03-session-navigator.png) | Informational ten-question rail beside one current question, horizontal answers and feedback. More session orientation, greater visual density. | [Prompt](03-session-navigator.prompt.txt) |

The visual authority remains PRODUCT.md, DESIGN.md, src/design-system.ts and the approved Airy Focus reference. Existing Kanji Session Focus and Reading Workspace captures were inspected before prompting; no input images were supplied to these new-image generations. The shared palette, rounded surfaces, floating toolbar, charcoal actions and offline UI/Japanese font roles remain binding. Raster typography and proportions are illustrative; a future implementation must use the actual bundled fonts and shared tokens.

## Same real content and illustrative state

All three show Unit01 / Sesi1, K001-Q2 from `resources/learn/n5-lexicon.json`, the second of ten questions. Prompt: “Pilih bacaan kata Jepang berikut, bukan bacaan tunggal setiap karakter.” Word: 日本. Options in this illustrative ordering: A にちほん, B にほん, C ひもと, D じつほん. B is submitted and correct. Feedback: “Tepat.” / “Tepat, kata Jepang ini dibaca にほん.” The progress is 2/10 answered, not a score or completed-kanji count. The first answer's correctness is not asserted.

The shared post-answer state makes feedback placement comparable. Before submission, choices remain neutral and feedback is absent. Selecting an answer submits directly; saved answers lock and enable Next. Actual saved randomized option order, immutable snapshots, main-process grading and first-unanswered resume remain authoritative. Option3's rail is informational and does not allow skipping unanswered questions. Previous/Next retain the existing sequential practice flow.

Mid-session mockups have no lesson reading reveal, On/Kun hints, stroke playback, drawing canvas, FSRS rating buttons, AI/audio, timer, scores, retake or Hafalan import. Completion-only actions remain outside this snapshot. All images were inspected for exact Japanese choices, target spelling, submitted feedback, count consistency and unclipped navigation. PNG integrity, dimensions and saved files were verified; no runtime tests were needed for this image-only task. Sidecar JSON records each source PNG, full prompt, content source and inspected visual references. Original generated files remain in the Imagegen output directory.

Implementation uses shared `src/LearnPractice.tsx` through `src/Lexicon.tsx`, with Kanji-only composition in `src/kanji-spotlight.css`. Actual saved option order takes precedence over illustrative letters in the PNG. The last-question footer uses the same return/import language as approved vocabulary practice. Shared tokens, offline fonts, authored content and grading remain unchanged. Implementation checks are recorded separately in `docs/superpowers/plans/2026-11-14-kanji-spotlight-validation.md`.
