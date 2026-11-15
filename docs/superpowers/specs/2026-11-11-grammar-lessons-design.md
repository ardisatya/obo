# N5 guided grammar lessons

User approved the explanation structure and layout in `docs/mockups/grammar-lesson/grammar-lesson-structure.html` and explicitly requested applying it to every existing N5 grammar objective. This records that approved scope; it does not introduce another approval gate.

Audience knows kana and reads simple Japanese. Every one of the132 existing objectives receives authored Indonesian teaching content, seven-section navigation, optional furigana and an all-sections view. Sections: meaning/goal/situation; formation; sentence/dialogue/reading examples; usage/nuance; mistakes/contrast; the existing real three-question practice; summary/optional ungraded writing and sample answer. No romaji in lesson prose or dedicated Japanese examples.

Approaches: a layout-only rearrangement would leave the approved explanation structure incomplete; runtime AI would violate offline, authored-content and explicit-request requirements. Chosen: pre-authored structured teaching guides keyed by the stable objective IDs, compiled with the existing canonical curriculum and reviewed independently before bundling.

Keep course `jlpt-n5`, workbook bytes,132 IDs,125core/7bridge,20units, vocabulary/kanji references and four reviews. Content version becomes1.1.0; application1.4.0. Keep schema3, existing completion semantics, scores, sessions, main-process grading, immutable snapshots, persisted reading preferences, EPUB and vocabulary FSRS. Historic snapshots remain answerable. No new grammar FSRS, AI, external runtime resource or grading of writing.

Teaching authoring contract is in `docs/learn-guided-authoring.md`. All Japanese display fields have kana annotations. Question feedback is keyed by stable option identity, stays in main-process snapshots, and is disclosed only for the answer actually submitted. Public lesson and unanswered-question payloads omit keys and option feedback.

## Direction contract

THESIS: make grammar understandable through a concrete situation, explicit formation, explained examples and independent practice.

OWN-WORLD: inherit Airy Focus tokens, local Jakarta/Noto fonts, floating toolbar, white/dark rounded reading surface, mint purpose/selection and sky example/pattern wells; no shared-system changes.

STORY: learner sees the goal, follows seven sections or reads all, tests understanding with saved practice, and optionally writes a sentence against an authored sample.

FIRST VIEWPORT: existing global toolbar and return-to-unit action above the lesson heading/pattern, furigana/all-sections controls, left seven-step index and right readable content. At compact windows the index wraps above content; the whole page scrolls without fixed clipping.

FORM: implement the approved single mockup directly; no new concept seed or visual alternatives. Retain actual lesson status and previous/next material navigation alongside section navigation.

FINISH: inspect desktop/minimum light/dark, independently review all132 authored guides and questions, run unit/build/desktop/packaged checks, document extension without changing global tokens, package1.4.0.
