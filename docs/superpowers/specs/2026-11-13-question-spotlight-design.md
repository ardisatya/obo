# Question Spotlight

The user selected option1 and explicitly requested implementation of `docs/mockups/vocabulary-practice/01-question-spotlight.png`. This is the approved visual specification inside the existing Airy Focus system, not a new identity.

Vocabulary practice has a single open centered question column, a compact return/title/context/count header, thin actual answered progress, centered prompt and Japanese stem, a2x2 answer grid, adjacent sky feedback and a full-width separated Previous/Next footer. No nested white practice card or extra vocabulary title. Keep the floating toolbar, track tabs, bundled fonts and shared tokens. Text/controls remain semantic; no raster UI assets are shipped.

Use actual immutable session titles, prompts, shuffled option IDs/order, answered counts, feedback and scores. Before submission, no answer key or feedback is exposed; selecting a choice still submits directly. Answers remain immutable, Previous revisits answered questions, and Next requires a saved answer. Completion, retakes, explicit Hafalan import, Settings/track restoration, restart and historical individual snapshots remain available. No studied-mark or new individual-practice action is introduced. Kanji and Grammar keep their incumbent presentation and behavior.

At1536x1024 match the approved composition: approximately880px centered question/answer/feedback measure, wider header/footer,24px title,48px Japanese stem,72px minimum answer height and44px navigation targets. At1366x900 keep the natural page comfortable; at760x620 reflow header, allow natural outer scrolling, wrap long text, and stack answers if needed. No inner fixed-height viewport or clipped footer. Loading/error/empty/completed states share the same tokens and reachable return/retry actions.

The PNG shows one submitted correct example; its option lettering/order is illustrative of that saved shuffled snapshot. Runtime sessions preserve their actual immutable option order and historical titles. No source content, grading, schema/API, FSRS, AI or shared foundation-token changes are authorized by this styling task.

THESIS: One current question and one clear next action continue the approved Word Spotlight learning rhythm.
OWN-WORLD: Airy Focus, existing offline Plus Jakarta Sans/Noto Serif JP, shared light/dark mint/sky surfaces and charcoal capsules.
STORY: Enter at the end of a reading session, answer, read the submitted explanation, advance, review completion, explicitly retake/import if desired.
FIRST VIEWPORT: Compact return/title/session/count header, answered progress, centered prompt and Japanese stem,2x2 choices, adjacent sky feedback and separated Previous/Next footer. At the Windows760px minimum the outer page scrolls naturally and answers stack.
FORM: Semantic React presentation of the shared immutable practice state; focus and submitted feedback are the signature interaction. No new decorative entrance animation, no embedded raster UI, no extra cards or sidebars.

Subsequent user footer refinement: completed-session Tambah ke Hafalan belongs in the footer's right action group beside primary navigation. At the last question, Kembali ke unit replaces Next and is enabled after the answer saves. The header return still allows leaving an unfinished attempt. Remove the separate vocabulary import row; preserve confirmed import and default Grammar/Kanji behavior.
