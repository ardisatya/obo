# Grammar lesson explanation preview

Status: user approved the explanation structure and layout and requested its implementation across all N5 grammar. Application implementation is tracked by `docs/superpowers/plans/2026-11-11-grammar-lessons.md`; this HTML remains the illustrative review reference rather than runtime UI or curriculum data.

Audience: Indonesian-speaking learners who know kana and can read simple Japanese sentences. No romaji; furigana can be hidden.

The illustrative lesson uses 〜てください to demonstrate seven ordered sections:

1. Meaning, concrete learning goal and familiar situation.
2. Formation with a worked transformation and a small verb table.
3. Annotated examples progressing from sentence to dialogue to reading.
4. Appropriate situations and pragmatic nuance.
5. Common form mistakes and a contrast with requesting an object.
6. Three checks covering form, interpretation and application, with option-specific feedback.
7. Summary, optional original sentence and sample answer.

The default view opens one section. The index, previous/next buttons and all-sections view are local presentation controls. Quiz choices and writing do not modify application progress. Window/host presentation state may restore the selected section, all-sections view and furigana preference; no AI request or app IPC is used.

Visual authority: existing Airy Focus in PRODUCT.md, DESIGN.md and src/design-system.ts, including Plus Jakarta Sans, Noto Serif JP, charcoal actions, mint/sky surfaces and rounded toolbar/panels. The inline preview uses the same named font families via an allowed static font stylesheet; the application's bundled offline fonts and source code are untouched. Global DESIGN.md and .impeccable/design.json are preserved because this proposes content organization within the existing system.

Validation: check-preview.mjs parses the fragment script, checks seven-section navigation, furigana, all-sections view, correct/incorrect option feedback, three-question response count and self-writing/sample-answer disclosure; checks horizontal layout at320/390/760/1024 and captures desktop/compact light and desktop dark. Captures disable transitions to avoid recording a theme change mid-animation. No application build/release or native-language editorial certification is claimed.
