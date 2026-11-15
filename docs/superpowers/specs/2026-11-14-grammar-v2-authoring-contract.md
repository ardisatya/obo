# Grammar v2 authoring interface

Inline explanation emphasis: prose rendered through `LessonText` accepts paired `**bold**` within one line. Japanese annotations stay inside the pair, e.g. `**面白[おもしろ]いです**`. This is text-only emphasis: HTML and other Markdown are not enabled; malformed/empty/multiline pairs remain literal. Bold whole contiguous Japanese phrases to retain tokenizer spacing across the phrase; splitting a phrase at an emphasis boundary can change Kana word spacing. Japanese source/form/stem/option fields rendered through `Japanese` remain literal. See [content rules](../../grammar-content-rules.md) for supported fields and examples.

Sentence Patterns variant: `meaningPage: {layout:'sentence-patterns',example:{ja,translation}}` requires a frame visual. `sentencePages: DemonstrativePages` reuses the complete reference-panel contract including optional `formation.explanation`. G115 uses three ordered concept slots, a question variation, paired どちら/のほうが examples and a より/ほうが comparison. All nested text/annotations are validated before preview. The seventh reference is `sentence-patterns-strand/sifat.png`; it is the summary page. Sample answers remain removed and writing ungraded; four scored questions and canonical metadata are preserved. Temporary supplied copy does not confer editorial approval or update published content.

Verb Forms variant: `meaningPage: {layout:'verb-forms',parts:[{form,label,note?},...],caption,example:{ja,translation}}` requires a formation visual and exactly three parts. `verbPages: VerbPages` reuses reference examples/usage/comparison/practice/summary, replacing formation with heading/pattern/exactly three `groups` (`group,verb,stem,result`)/exactly three `variants` (`use,ja,translation`)/note. Comparison supports an optional nonempty `note` between its table and corrections. All nested strings and Han annotations are validated. G103 uses supplied temporary reference copy, preserving four scored questions and canonical identity. Summary writing stays ungraded without sample-answer controls; completion uses saved answers. This extends the preview shell, not editorial approval or publication.

Current delivery scope (user correction2026-11-15): reusable shells only. The six active representatives are examples of this interface, not a requirement to write132 lessons. See `docs/grammar-shells.md`. Inactive authoring files remain outside preview/publication until deliberately added to the manifest; normal builds keep the reviewed base and v2 publication uses the explicit independent-review gate.

Each owned `content/learn/grammar-v2/Gxxx.mjs` exports one plain object. Do not edit legacy ranges, shared helpers, manifest or approval records while authoring.

Optional explicit Makna composition: `meaningPage: {layout:'demonstratives',example:{ja:'これは私[わたし]の本[ほん]です。',translation:'...'}}`. This uses the concept heading/definition/visual as the mockup's heading/introduction/cards/caption, then its separate example, omitting inherited Makna blocks. Layout must be `demonstratives` with a position visual; example Japanese must be annotated and translation nonempty. G007 copy temporarily follows the user's supplied mockup. This is a preview amendment and invalidates prior exact-source approval for that overlay; do not regenerate approvals without actual independent review.

Optional complete remaining-panel payload: `demonstrativePages: DemonstrativePages` (type in `src/learn-shared.ts`) requires the explicit Demonstratives meaning layout. It contains formation heading/pattern/usage rows/note; example heading/sentence/two-to-four dialogue turns/note/reading; usage heading/three-to-five steps/boundary case; comparison heading/two labels/aspect rows/corrections; practice heading/intro; summary heading/three points/production heading and prompt. All nested text must be substantive and every new Han sequence annotated. This payload is presentation data; scored questions remain the separate unchanged four-question array. The user confirmed sample-answer controls stay removed and ungraded writing remains. Do not infer editorial approval from structural validation or mockup transcription.

Particles variant: `meaningPage: {layout:'particles',examples:[{label,description,ja,translation},{...}],note}` requires a focus visual and exactly two annotated contextual examples. `particlePages: ParticlePages` reuses the reference panels, with `formation.explanation?` and a usage object containing heading/steps/borderlineTitle/exactly two `{ja,description}` cases/note. The compiler validates all nested copy and annotations. An optional authored `title` can amend the preview display title without replacing canonical metadata; it remains part of semantic/raw editorial identity. G033 uses the supplied temporary mockup copy. Neither this extension nor structural verification approves language or republishes the installed base.

```js
export default {
 id:'G007',
 heading:'Specific Indonesian concept heading',
 definition:'Precise function for this ID.',
 indonesianContrast:'Why Indonesian speakers confuse it; narrow scope.',
 meaning:'Authored explanatory paragraphs, separated with blank lines.',
 visual:{kind:'position',caption:'One useful interpretation.',items:[
  {label:'Human-readable role',form:'これ',description:'Contextual explanation.'}
 ]},
 decisions:{steps:['...','...','...'],borderline:{situation:'New situation, not an example repeated.',choice:'Suggested form in context.',reason:'Why; acknowledge valid alternatives.'}},
 comparison:{title:'...',leftLabel:'...',rightLabel:'...',rows:[{aspect:'...',left:'...',right:'...'}]},
 examples:[
  {kind:'sentence',context:'...',ja:'...',translation:'...',note:'...'},
  {kind:'dialogue',context:'...',ja:'A: ...\nB: ...',translation:'A: ...\nB: ...',note:'...'},
  {kind:'reading',context:'...',ja:'Two or three coherent sentences.',translation:'...',note:'...'}
 ],
 production:{prompt:'...',given:['...'],rubric:['...','...','...'],sample:'...',translation:'...',note:'...'},
 questions:[
  {prompt:'Context task without giving away target.',stem:'Japanese if needed, or empty.',options:['...','...','...','...'],answer:0,feedback:['...','...','...','...']},
  {prompt:'Meaning/nuance task.',stem:'...',options:['...','...','...','...'],answer:0,feedback:['...','...','...','...']},
  {prompt:'Correction task: distinguish grammaticality from context.',stem:'...',options:['...','...','...','...'],answer:0,feedback:['...','...','...','...']},
  {prompt:'JLPT-style application task without naming answer pattern.',stem:'...',options:['...','...','...','...'],answer:0,feedback:['...','...','...','...']}
 ],
 // Optional replacement of existing reviewed fields:
 goal:'...',situation:'...',formationPattern:'...',
 formation:{steps:[{from:'...',to:'...',note:'...'}],rows:[{base:'...',formed:'...',note:'...'}],note:'...'},
 mistakes:[{wrong:'...',right:'...',reason:'...'}],
 summary:['...','...','...']
};
```

Required: id/heading/definition/indonesianContrast/meaning/visual/decisions/comparison/examples/production/questions. All prose is specific authored Indonesian. Japanese uses existing `漢字[かな]` annotation, including examples, visual.form, Japanese question stems/options and production.sample. Labels/descriptions/prose can cite Japanese but annotate contextual references. No HTML, romaji or placeholders. Visual kinds: position/focus/anatomy/formation/frame/timeline; each has2–5 items. Japanese-only `form` may include arrows/particles/punctuation but annotate every Han sequence. Keep vocabulary/grammar within current objective and prerequisites; mention later IDs only as short references, never teach or test their content.

3–5 meaningful decision steps; one original borderline scenario. Comparison has2–5 genuinely useful aspects; do not invent a contrast or quota of errors. Exactly3 distinct examples in the indicated order; dialogue2–4 turns; reading2–3 sentences. Exactly4 scored questions and4 distinct options/feedback per question. One unambiguous answer under stated context, preserve intentional distractors, explain each actual option, never mention option letters because they shuffle. The composer assigns Q4/context,Q5/nuance,Q6/correction,Q7/exam. Production.sample is editorial evidence only; UI renders given elements/rubric, not a model-answer button. Existing valid goal/situation/formation/mistakes/summary may be reused as frozen reviewed dependencies; override when new content requires a correction. Do not generate final prose with loops/templates. Independent review must read the complete active composed lesson and all actual option feedback before approval.
