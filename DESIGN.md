---
name: "Obo - Airy Focus"
description: "Cool rounded reading surfaces, mint learning states, and bundled Japanese typography."
colors:
  canvas: "#F3F5F7"
  surface: "#FFFFFF"
  surface-subtle: "#F2F4F6"
  ink: "#202124"
  muted: "#5F6873"
  border: "#E3E8EC"
  mint: "#D9F8EB"
  mint-ink: "#246B52"
  sky: "#DDEEFF"
  sand: "#FFF1D6"
  focus: "#24765A"
  action: "#202124"
  action-ink: "#FFFFFF"
  action-hover: "#383C40"
  danger: "#B33D43"
  danger-soft: "#FCEBEC"
  scrim: "#17232D55"
  scroll-thumb: "#B9C7CB"
  reader-bg: "#FFFFFF"
  reader-ink: "#202124"
  reader-selection: "#CCF4DE"
  dark-canvas: "#171C22"
  dark-surface: "#232A32"
  dark-surface-subtle: "#2D353E"
  dark-ink: "#F0F4F7"
  dark-muted: "#B2BEC8"
  dark-border: "#3C4650"
  dark-mint: "#244C41"
  dark-mint-ink: "#BDEFD5"
  dark-sky: "#243F54"
  dark-sand: "#4B3D27"
  dark-focus: "#8CDCB6"
  dark-action: "#EAF2F4"
  dark-action-ink: "#20272E"
  dark-action-hover: "#CDE8DD"
  dark-danger: "#FFADB3"
  dark-danger-soft: "#482D35"
  dark-scrim: "#080D16A6"
  dark-scroll-thumb: "#62737E"
  dark-reader-bg: "#232A32"
  dark-reader-ink: "#F0F4F7"
  dark-reader-selection: "#244C41"
typography:
  meta:
    fontFamily: "'Plus Jakarta Sans', 'Segoe UI', sans-serif"
    fontSize: "12px"
  label:
    fontFamily: "'Plus Jakarta Sans', 'Segoe UI', sans-serif"
    fontSize: "13px"
    fontWeight: 600
  body:
    fontFamily: "'Plus Jakarta Sans', 'Segoe UI', sans-serif"
    fontSize: "14px"
    lineHeight: 1.85
  section:
    fontFamily: "'Plus Jakarta Sans', 'Segoe UI', sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.5
  title:
    fontFamily: "'Plus Jakarta Sans', 'Segoe UI', sans-serif"
    fontSize: "24px"
    fontWeight: 700
    letterSpacing: "-.025em"
  heading:
    fontFamily: "'Plus Jakarta Sans', 'Segoe UI', sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-.025em"
  wordmark:
    fontFamily: "'Plus Jakarta Sans', 'Segoe UI', sans-serif"
    fontSize: "36px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-.04em"
  reading-default:
    fontFamily: "'Noto Serif JP', 'Yu Mincho', serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 2
rounded:
  control: "14px"
  popover: "22px"
  toolbar: "24px"
  panel: "32px"
  pill: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.action-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
  navigation-trigger:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 16px"
  navigation-trigger-open:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.mint-ink}"
  save-chip:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.mint-ink}"
    rounded: "{rounded.pill}"
    padding: "10px 13px"
  search-field:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "10px 16px"
  reader-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
  icon-button:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "10px"
  learning-tabs:
    backgroundColor: "{colors.surface-subtle}"
    rounded: "{rounded.pill}"
    padding: "4px"
---

# Design System: Obo - Airy Focus

## Overview

Vocabulary v2 Pedagogical Upgrade (`WordSpotlight` & `VocabularyHome`, 2026-12-03): extends the Airy Focus vocabulary surfaces across all **40 JLPT units (800 N5 + 700 N4 = 1,500 words, natively bilingual ID & EN)** in local preview (`.obo-preview/learn/{n5,n4}-lexicon{,.en}.json`) without changing shared Airy Focus foundation tokens, bundled offline fonts, or released `resources/learn/n5-lexicon.json`. **Word Spotlight v2** pairs centered word identity (Part-of-Speech / transitivity / register pills, offline-first `LexiconAudioButton`, Tokyo pitch accent alongside revealed reading, `Di Hafalan` chip, and `Dikuasai 100%` / `Perlu diulang` mastery badges alongside preserved `Selesai dipelajari`) with a calm two-column teaching stage (main column: non-boilerplate Usage, Nuance comparison cards, 2 contextual examples with audio, and sand Trap callout; sidebar: Verb Key Forms `ます`/`て`/`ない`, clickable `自動詞 ↔ 他動詞` pair link, Collocations & particles, and interactive Kanji breakdown chips jumping straight to the Kanji track). **Vocabulary Home v2** adds a cross-unit live search bar (kanji/kana/meaning), enriched session previews (POS, audio, pitch, flashcard & mastery indicators), and a **Unit Mini-Review** (`U01-VR`..`U20-VR`, 15 mixed MCQ + typed kanji reading `production` questions with `hideFurigana`) & **Weak-Word Drill** (`U01-WEAK`..`U20-WEAK`) reinforcement strip, plus smart post-practice flashcard saving (`Tambah N kata salah ke Hafalan`). Light/dark themes and compact `760×620` stacking with zero horizontal overflow are verified end-to-end.

Grammar & Practice Pedagogical Upgrade P1–P3 (`GrammarLessonView` & `LearnPractice`, 2026-12-03): extends the Airy Focus `grammar-v3` lesson and practice surfaces across all 132 N5 and 140 N4 lessons without changing foundation tokens or bundled fonts. **P1 (Practice UX & Feedback):** aligns `guideMode` footer actions (`Kembali ke Materi` / `Back to Lesson`, `Lihat rekapitulasi` / `View summary`), enables per-question `learn-progress-segments` and a full end-of-lesson Recap screen (score, missed-question review list, direct *Next lesson* / *Unit mini-review* actions), adds post-answer-only **Intip Kartu Pegangan** (modal Cheat Sheet peek dialog) and **Penjelasan AI** triggers inside submitted feedback, adds character-level visual diff + optional *Active Correction* retype on incorrect `ProductionQuestion` answers (`src/practice/production-diff.ts`), and shows complete bilingual sentence translations post-submit in `StarOrderQuestion` (392/392 N5+N4 star-order questions in local preview). **P2 (Active Study):** adds a persisted **Sembunyikan terjemahan** toggle with per-item reveal in Section 3, upgrades Section 4 (*Coba Tulis Sendiri*) with `localStorage` draft & interactive rubric-checkbox persistence, a collapsed-by-default **Lihat contoh jawaban** disclosure (using authored `teaching.production.sample`/`translation`), and an explicit-only **Cek kalimatku dengan AI** sensei card (`learn:checkWriting`), plus clickable related-pattern pills in the sticky sidebar resolved to in-course lessons. **P3 (ElevenLabs Audio & Retention):** integrates 3-layer ElevenLabs audio (`bundled MP3 → permanent userData disk cache → on-demand ElevenLabs via main process`, with `0.8×`/`1.0×` speed selector and multi-speaker dialogue playback via `src/GrammarAudioButton.tsx` + optional CLI batch generator `scripts/generate-grammar-audio.mjs`), adds a client-side **Latih ulang soal salah** (*Wrong-Question Drill*) mode from Recap without mutating official SQLite scores, and marks completed lessons scoring `< 80%` with a subtle sand **Perlu ditinjau** badge in `LearnUnit`.

Grammar N4 v3 Two-Column Lesson View (`GrammarLessonView`, 2026-12-03): rolls out the user-approved Airy Focus two-column grammar layout (`src/GrammarLessonView.tsx`, `src/grammar-lesson-view.css`) across all **20 JLPT N4 units (140 lessons, bilingual ID & EN)** in local preview (`content/learn/n4-grammar-v3/{id,en}/u01.mjs`..`u20.mjs` -> `.obo-preview/learn/n4.json` & `.obo-preview/learn/n4.en.json`) while keeping released `resources/learn/n4.json` untouched until review, preserving the exact N5 header categorization format (`JLPT N4 · <Strand> · <Subtopic>` + pattern pill, no extra header badges) and 100% backwards compatibility for all 132 N5 lessons. Targeted N4 component extensions reuse existing Airy Focus tokens across light/dark themes and `760×620` compact viewports: two additional Section 1 visual modes (`clause-bridge` for two-clause conditionals/reasons/clauses and `perspective` for giving/receiving, passive/causative voice, and Keigo), compact context-signal chips, an optional sand formation constraint callout, flexible 2–4 column choice-map comparison tables (`mint`/`sky`/`neutral`/`sand` headers with horizontal table containment on compact widths), automatic vertical `✕` (danger) / `✓` (mint) stacked trap rows for longer sentences, and an optional sky writing frame (`starter`). Approved mockups live in `docs/mockups/grammar-n4-2col-cheatsheet/` (`G001`, `G043`, `G022`). No shared Airy Focus foundation tokens or bundled fonts are changed.

Grammar N5 v3 Two-Column Lesson View (`GrammarLessonView`, 2026-12-02): rolls out the user-approved Airy Focus two-column N5 grammar layout (`src/GrammarLessonView.tsx`, `src/grammar-lesson-view.css`) across all **20 JLPT N5 units (132 lessons, bilingual ID & EN)** via `teaching.guide` (`content/learn/grammar-v3/{id,en}/u01.mjs`..`u20.mjs`). A centered two-column desktop workspace pairs a **64% deep explanation column** (4 linear sections: *1. Inti & Transformasi / Core & Contrast*, *2. Cara Membentuk / How to Form*, *3. Contoh, Perbandingan & Jebakan / Examples, Contrast & Traps*, *4. Coba Tulis Sendiri / Try Writing*) with a **36% Sticky Cheat Sheet sidebar** (section TOC, Quick Cheat Sheet rules, exception callout, sky reminder card, related pattern pills, and explicit Practice CTA). A compact top header houses the `Materi | Latihan` (`Lesson | Practice`) tab switch and optional explicit AI explanation trigger, while preserving the global toolbar Furigana switch, bundled Plus Jakarta Sans + Noto Serif JP fonts, single-row `→` / `+` formation tracks, mint `==highlight==` marks, inline `**bold**` emphasis, ungraded writing drafts with Romaji→Hiragana, compact `760×620` stacking, light/dark themes, and read-only browsing progress. No shared Airy Focus foundation tokens or bundled fonts are changed.

Sentence Patterns Pola alignment refinement: worked sentence segments use the same column widths and gaps as the formula slots above, with centered Japanese text. Both rows share the authored column count and stack together at compact widths or for long sequences.

G115 balanced tutor composition (2026-11-15): the seven PNGs in `docs/mockups/grammar-balanced-tutor/sentence-patterns/` are the current G115 reference. `sentencePages.tutor` opts into the shared tutor meaning/examples/usage/comparison/summary language; sentence formation has separate colored formula slots, a worked sentence, adjective table and question-answer rows. Contextual mismatch corrections are explicitly labelled separately from form errors. Reuse the existing flexible item counts, restrained mint/sky/sand surfaces and ungraded writing/progress states. The visually hidden table header is contained by its table so programmatic scrolling preserves the floating toolbar. No shared foundation tokens or fonts change.

Flexible grammar sequences (2026-11-15): explanation item counts come from authored data. Short Verb Forms transformations use one/two/three columns as needed; longer sequences stack with downward arrows, and compact layouts stack naturally. Meaning segments wrap or stack with repeated existing mint/sky/neutral roles. Single usage examples fill their column, longer sets wrap, and empty optional tables/corrections/aids have no visible heading or placeholder. Formation column labels are neutral or authored. These component adaptations preserve all existing shared Airy Focus foundations.

G103 balanced tutor composition (2026-11-15): use `docs/mockups/grammar-balanced-tutor/verb-forms/` as its seven-page reference, superseding the older Verb Forms inspiration composition. The opt-in `verbPages.tutor` payload supplies the additional authored explanations and examples. Use mint/sky/neutral joined meaning segments, a three-stage worked transformation, bounded three-column tables, open examples with mint tutor notes, numbered usage rows, paired corrections with explicit Keliru/Perbaikan labels, and an ungraded writing area with aids/rubric. Practice keeps saved option order, adjacent submitted feedback, actual question counts, review/retake and actual completion. Compact layouts reflow in the ordinary page scroll; light/dark values, typography and offline fonts inherit existing tokens. This is a local component composition, with no shared foundation changes.

**Creative North Star: "Airy Focus"**

Airy Focus pairs a cool canvas with broad, rounded reading surfaces, a floating top toolbar, and a separate learning panel. Mint and sky fields soften the surrounding workspace; the book remains the visual center.

The approved style reference is `docs/mockups/v2/02-airy-focus-v2.png`. It guides the application-wide typography, palette, and form language; it is not a runtime asset. The implementation is a code-led adaptation of that reference, not a claim of exact raster color extraction.

The approved **Page Loop** application icon is a separate runtime brand asset: `assets/branding/page-loop-master.png` preserves the selected `docs/mockups/app-icons/01-page-loop.png` byte for byte. Mint loop, white page fold and charcoal rounded tile carry the existing identity. `resources/obo.ico` contains Windows sizes 16–256px; `public/obo.png` supplies the 32px favicon. Export with `npm run icon:export`; do not regenerate or replace the artwork when adding packaging targets. This asset does not replace the lowercase obo toolbar wordmark or alter semantic theme tokens.

The normative implementation is `src/design-system.ts`; `src/style.css` applies it to the application, `src/main.tsx` installs the generated custom properties, and `src/Reader.tsx` consumes the same theme and font objects for the scriptless EPUB iframe. Frontmatter records implemented primitives; component CSS and responsive extensions live in `.impeccable/design.json`. This approved system replaces the previous editorial direction, archived in `docs/design/previous-editorial-design.md`.

**Key Characteristics:**

- Bundled Plus Jakarta Sans for UI and Noto Serif JP for Japanese reading.
- Cool neutral surfaces with mint state emphasis and sky background fields.
- Capsule controls, broad panel corners, and diffuse downward shadows.
- Direct application destinations and an independently dismissible learning panel.

## Colors

The primary palette combines cool neutral surfaces, charcoal actions, mint emphasis, and a sky background accent. Unsuffixed tokens are the light theme; `dark-` tokens are their dark counterparts. Values are defined in the frontmatter and originate in the shared typed theme objects. The `dark-` prefix distinguishes documentation entries; runtime dark mode overrides the same unsuffixed CSS properties on `:root[data-theme="dark"]`.

### Primary

- **Charcoal action:** `action` and `action-ink` define primary buttons, the active learning toggle, and the chapter pager; `action-hover` supplies their hover surface.
- **Mint learning emphasis:** `mint` and `mint-ink` mark selected navigation, active tabs, saved-position chips, and learning affordances. `focus` supplies accessible focus outlines and healthy status dots.

### Secondary

- **Sky field:** `sky` colors the large upper background shape. It is a workspace atmosphere token rather than an interactive state.
- **Error feedback:** `danger` and `danger-soft` pair error text/icons with a soft error surface.

### Neutral

- **Cool canvas:** `canvas` surrounds the floating regions; `surface` is the main card, toolbar, dialog, and popover material; `surface-subtle` groups controls.
- **Ink and secondary text:** `ink` provides primary text and `muted` supports metadata. `border` separates supporting content without building full-height walls.
- **Reader and overlay roles:** `reader-bg`, `reader-ink`, and `reader-selection` style the book; `scrim` sits behind modal dialogs; `scroll-thumb` styles application and book scrollbars.

**The Shared Theme Rule.** Use the shared semantic theme for both application chrome and book rendering; a theme change must reach both.

## Typography

**UI font:** Plus Jakarta Sans, with Segoe UI and sans-serif fallbacks. `src/main.tsx` bundles Fontsource Latin weights 400, 500, 600, 700, and 800.

**Japanese font:** Noto Serif JP, with Yu Mincho and serif fallbacks. Fontsource weights 400 and 500 are bundled and font-face rules are shared with the book iframe.

The sans-serif hierarchy is compact and rounded; the Japanese serif gives extended reading its own texture. Frontmatter roles describe specific uses, not a forced ratio for every text node.

- **Wordmark:** lowercase, heavy, tightly spaced; contracts to 31px at the compact breakpoint.
- **Heading:** library and application-settings headings; contract to the local 28px size at their compact breakpoints.
- **Title:** learning-panel heading. Calm Overview section headings use a local 20px size (16px at compact widths); empty-state titles use 20px or 30px according to their surface.
- **Section:** generated explanation headings use the section role. Explanation body uses the body role; ordinary UI body text uses the same base size with context-specific line height.
- **Label / meta:** control labels and supporting status text. Some small metadata uses regular or medium weight rather than the semibold control-label weight.
- **Reading default:** defaults to the recorded reading role and a 34em measure. Preferences allow 16-36px size, 1.4-2.8 line height, and 24-44em measure. Book first-level headings use 1.55em, weight 500, and line height 1.6; ruby annotations use .52em. Japanese quotations use the base UI size with line height 1.9.

**The Two Scripts Rule.** Use Plus Jakarta Sans for UI hierarchy and Noto Serif JP for Japanese reading, quotations, and book text labels.

## Layout

The desktop shell fills the viewport, with a floating top toolbar above the main workspace. Standard shell padding is 28px 36px and its gap is the sixth spacing step. The toolbar has a minimum height of 76px and internal padding of 12px 24px. Contents open from the reader tools as a popover; the application does not reserve a permanent navigation column.

The reader takes remaining width. The learning panel sits beside it with an asymmetric vertical inset (40px above, 24px below). Its internal content scrolls independently. The library follows the selected Library Index composition: a selectable book list and a separate right-hand book inspector. Its approved reference is `docs/mockups/library/03-library-index.png`.

| Application width | Shell | Learning panel |
| --- | --- | --- |
| 1500px and above | Padding 30px 44px | Beside reader, 400px wide; content padding 26px |
| 1281-1499px | Standard padding | Beside reader, 360px wide |
| 1200-1280px | Padding 22px 26px; gap 20px | Beside reader, 340px wide |
| 901-1199px | Padding 22px 26px; gap 20px | Overlay, 370px wide; right 26px, top 126px, bottom 26px |
| 760-900px | Padding and gap 18px; toolbar minimum 72px | Overlay, 350px wide; right/bottom 18px, top 108px |

The native desktop window minimum is 760px wide and 620px high. Compact layouts shorten title space and hide secondary metadata; they retain the toolbar controls. The reader iframe has its own media query: at an iframe viewport of 700px or less, body padding changes from 20px 48px 120px to 16px 30px 100px. This query is independent of the outer application width.

## Elevation & Depth

Diffuse downward shadows distinguish white or dark surfaces from the surrounding canvas. The shared `shadow-surface` role belongs to the toolbar, library, reader, and docked learning panel. `shadow-popover` belongs to dropdowns, modal dialogs, vocabulary results, floating selection actions, toasts, and the overlay learning panel. Calm Overview settings use the shared surface without an additional shadow or scrim. Exact light and dark values are recorded in the sidecar. Soft mint and sky background shapes sit behind the content without intercepting pointer interaction.

**The Floating Surface Rule.** Use ambient surface depth for major regions and stronger popover depth for transient content.

State and page transitions pair the shared fast duration (`180ms`, `ease-out`) with fluid spatial motion (`240ms`, `ease-fluid: cubic-bezier(.22, 1, .36, 1)`) and ambient background drift (`520ms`). Major workspace switches (`data-nav-dir`), Learn track/route/section steps (`data-dir`), and Study deck/review transitions glide synchronously along the navigation direction without deferring React state or focus changes. Settings open with a soft vertical glide (`obo-settings-in`), the AI panel uses a geometry-preserving `clip-path` right-reveal (`obo-panel-reveal`) so bounding boxes remain exact from frame zero, and closing Settings, the AI panel, or modal dialogs pairs immediate unmount/focus restoration with non-blocking (`pointer-events: none; aria-hidden="true"`) exit layers. Segmented controls (top navigation, Learn tracks, AI panel tabs, Settings theme/language) glide a transient `.sliding-pill` across buttons while preserving each active button's native semantic background at rest. EPUB chapters embed initial theme, mark, and font-face rules in `srcDoc` and glide subtly along the reading direction (`next`/`prev`) after restoring scroll position to prevent white/FOUC flashes in dark mode. Rapid SRS flashcard reveals retain a crisp `120ms` opacity fade, fast local IPC transitions retain previous content and delay loading indicators (`120–150ms`), and the ambient sky/mint canvas shapes gently drift per active scene (`data-scene`). Library row hover and mint selection keep feedback quiet; reading actions remain visible in the inspector. The reduced-motion query removes transitions, enter/exit animations, directional offsets, ambient drift, and automatic smooth scrolling; the loading spinner slows from a one-second to a two-second rotation rather than disappearing.

## Shapes

The frontmatter radius scale differentiates controls, popovers, the toolbar, and major panels. Capsule buttons, segmented selectors, chips, and the chapter pager use the pill radius. Main reading and learning surfaces share the panel radius; popovers share their own smaller radius. Supporting objects have local exceptions, such as 10px library thumbnails, 20px toasts, 18px empty-state icon wells, and 6px inline code. Inspector covers use the shared control radius. Do not promote those local exceptions into new global primitives.

Borders are restrained: secondary buttons and dictionary/table separators use the semantic border token. Major regions rely on material and shadow rather than heavy outlines.

## Components

### Buttons

Primary actions use the action pair, capsule geometry, semibold labels, a 44px minimum height, and the recorded primary padding. Hover uses `action-hover`. Secondary actions use a surface fill and a one-pixel border; hover uses the subtle surface. Icon buttons use a 42px minimum square, capsule geometry, and subtle fill; selected icons become mint and hover uses the border color. Some contextual close buttons are smaller and transparent.

All buttons, links, and inputs have a two-pixel focus outline in the focus color, offset by 4px. Disabled buttons use .45 opacity and the default cursor. Text actions use mint ink, with an underline on hover.

### Chips and segmented controls

The saved-position chip uses the mint pair and medium-weight metadata. The chapter pager is an action-colored capsule with separate arrow buttons. Learning and settings selectors sit on a subtle capsule track; selected options use the mint pair rather than changing the overall track.

### Cards and containers

Reader, library, learning, and settings regions use the surface token and panel radius. Library Index uses 30px 32px top/side padding in its standard list layout, with compact adjustments described below. The learning panel uses 24px content padding, with the larger-screen adjustment documented above. Dictionary popovers use the popover radius and stronger transient elevation.

### Inputs and fields

The library search field is a full-width subtle capsule with 10px 16px outer padding and a 48px minimum height; its transparent inner input has 4px padding and flexes to fill the field. The shared compact search used elsewhere retains its 220px input width. Placeholder text uses the muted color. Typography ranges and dictionary checkboxes use the focus accent. There is no invented general-purpose text-input error variant in this system.

### Navigation

Application destinations use a shared capsule group with direct Perpustakaan, Learn and Hafalan buttons. Perpustakaan opens the Reading/library homepage in one action, with no chevron or submenu; import remains on the homepage. Active destinations use the shared surface/shadow and hover mint treatment with 44px minimum targets. Reader contents triggers retain mint open states; contents popovers are 310px wide with a constrained viewport height and typography popovers are 290px wide. Entries use control-radius corners. Contents items use the Japanese font and a mint selected state. Dropdowns dismiss on outside pointer interaction or Escape; Escape returns focus to the trigger.

### Reading and learning

An explicit text selection always shows one compact charcoal **Jelaskan dengan AI** capsule, independent of selection length or punctuation. A direct word click opens the vocabulary dictionary. Do not infer dictionary intent from a short selection or a missing sentence terminator.

The book is a scriptless, same-origin iframe styled explicitly from the shared theme and Japanese font family. Only font-face rules are shared from application stylesheets. The footer places the dark chapter capsule beside a mint saved-position chip. Learning quotations use the Japanese face and a blend of mint (46%) with the surface; explanations use the UI face. Learning loading, empty, history, and error states keep the same panel geometry and semantic palette.

### Grammar lesson pages — local component contract

The `grammarLessonPages` extension documents the seven approved compositions in `docs/mockups/grammar-section-pages/` (Contoh uses `03-contoh-v3-no-sky.png`), with the user's subsequent header and Kana-mode corrections. It applies only to the Learn lesson surface; Airy Focus foundations and the floating global toolbar remain authoritative. The compact header pairs the title with a pattern capsule, N5/bridge badge and a labelled Kana switch with visible keyboard focus. Header practice/all-sections shortcuts are removed; practice is reached through Latihan in the index. A mint active **Isi materi** index selects one section at a time. Explicit previous/next actions and all section content stay in the ordinary Learn scroll flow. The full Makna function heading, including its Japanese pattern, uses the UI sans-serif stack at weight 700; Japanese quotations retain the bundled serif reading face in both writing modes.

Makna pairs a mint goal strip and situation with a sky quotation, then open interpretation/function columns. Pola uses a mint formula, sky worked steps and the authored base/formed/note table. Contoh keeps mint context labels and open Japanese/translation pairs separated by fine neutral rules, with the existing note below each pair. Penggunaan reuses the first two authored examples as context rows before usage nuance. Perbandingan gives valid alternatives equal open columns, followed by their takeaway and compact correction rows. Latihan shows one four-option question at a time and adjacent submitted feedback, with previous-question access and next-question/summary actions. Ringkasan uses open summary rows, a reminder example, optional ungraded writing and actual score/status. Per the user's screenshot refinement, the sample-answer disclosure and studied-mark button are removed; no empty action column or disclosure gap remains. Progress copy states that explicit lesson-practice start/resume records study and all three answers complete the material. Browsing/writing remain read-only for progress, and cumulative review does not mark objectives.

Dialogue translations in Contoh and Penggunaan put each labelled speaker turn on its own line. Existing authored line breaks are preserved; inline A:/B: and equivalent full-width labels are separated for display without rewriting lesson sources. Sentence and reading examples keep their original translation formatting.

Use existing shared font, color, spacing, radius and focus roles. The lesson heading uses `text-heading`; section headings and Japanese quotations use `text-title`, with `text-heading` for Makna's focal quotation. Prose/index use `text-lg` and notes use `text-sm`. The local index is 232px with a `space-8` gap, becoming 185px with a `space-6` gap at widths up to 1100px. Example pairs use 1.1fr/1fr reading columns; comparison and interpretation columns are equal. At 1100px these reading columns stack. At 850px the index wraps above content, prose uses `text-base`, quotations use `text-lg` and the title uses the existing local 28px exception. The whole page remains naturally scrollable at the native 760×620 minimum in light/dark themes.

Keep neutral **Poin 1 / Poin 2 / Poin 3** and **Pola pertama / Pola pembanding** labels because the source arrays/sides lack semantic tags. Formation notes and reused usage examples remain authored content; the layout does not generate grammar prose or imply a content rewrite. Section/next-material navigation never grades or marks read. Settings preserves mounted section/draft state; safe saved grading, explicit completion and cumulative review behavior remain unchanged.

The previous furigana control is replaced by a persisted Kanji/Kana mode. Kanji shows original spellings without ruby; Kana replaces kanji with authored readings and contextual display words while preserving katakana and Indonesian. Both modes use ordinary inline Japanese spacing, with no hidden ruby boxes. The lesson's 40×24px switch retains a 44px label hit area, semantic focus and mint on-state. Settings adds a **Materi grammar** group with Kanji/Kana pressed buttons using the existing 300px segmented control. Settings and the lesson share `learnScript`, defaulting to Kanji for existing data. Lesson changes preview immediately, disable the switch while saving, and roll back with an inline error if saving fails. Mode changes never transform learner-entered writing or alter grading/session identities. EPUB ruby, vocabulary/kanji reference tables and shared fonts remain unchanged.

Kana adds a normal, light space between words. Particles such as は/の and the copula です stand separately: これ は せんせい の ほん です。 Word boundaries use an offline Kuromoji/IPADIC tokenizer in a lazy worker, mapped onto original source spellings and protected authored readings. Lexical words, verb inflections, prefixes and name honorifics stay intact. The tokenizer never supplies or overrides readings. Words wrap at spaces when they fit the column, with emergency wrapping for a word longer than the available width. Punctuation, authored line breaks, katakana and Indonesian are preserved. Kanji mode adds no spacing. Loading failures retain readable Kana and offer an explicit retry without resetting the selected section, practice or writing. This is presentation-only and does not rewrite content or learner writing.

Kana uses normal letter tracking and kerning, with the bundled Noto Serif JP proportional-alternate (`palt`) glyph feature. Extra spacing applies only to literal word spaces (`word-spacing: .12em`), so characters inside a word are not tracked apart. Name suffixes such as さん stay attached to the name, including katakana names such as リナさんは. Kanji mode keeps its existing glyph metrics.

Long Japanese quotations, example columns, preview examples and practice text scale from their existing typography role within the available column. Density uses the longest displayed line without spaces: under 40 characters keeps its normal size, 40–87 uses a 0.85em/4.5cqi cap, and 88 or more uses a 0.75em/3.5cqi cap. Both caps use the shared 16px floor and 24px maximum; body prose keeps its existing size. Long quotation parent line-height becomes 1.6, or 1.4 for very long text, while the scaled Japanese span uses 1.8. Text wraps naturally and is never truncated. Size is recalculated by CSS as columns resize; compact and dark surfaces keep the same rule.

### Vocabulary study — Study Workspace (1.2.2)

**Hafalan** is a persistent capsule in the floating toolbar, with the existing mint selected state. The current Study Workspace composition uses a local deck switcher on the left and a wide vocabulary table on the right. Both use the same panel radius, surface and shadow roles as the library. The selected deck is mint, counts use mint/sky/subtle chips, and table columns separate Japanese words, readings, meanings and schedules. The approved references are `docs/mockups/decks-srs/03-study-workspace-decks.png` and `03-study-workspace-srs.png`.

Review has one focal Japanese word, with no reading, meaning or context before reveal. After reveal, the word/answer occupy the left and saved source contexts occupy the right, separated by a subtle rule. The word size is fluid from 44 to 88px, contracting to 44px at compact widths or on short windows; this is a local study display role. Table terms use 22px and readings/quotations use 21px; answer reading uses the 24px title size. Compact headings use the existing local 28px exception and sidebar headings use 20px. The four full-width rating controls share popover corners: danger-soft for Ulangi, subtle for Sulit, mint for Baik, and sky for Mudah. Labels and actual FSRS intervals always accompany color. Shortcut keycaps and literal source highlights have local 6px corners. Source quotations use Noto Serif JP; source buttons remain secondary to the answer.

Study forms reuse subtle fields with control-radius corners, 44px minimum height, visible focus and shared semantic errors. Save, edit, deck-settings and confirmation dialogs use panel corners and a scrim. Other wide study forms are at most 720px; Focus Dialogs deck settings uses the 760px extension below. Scrolling is inside the body so headers and footer actions remain accessible on compact windows. Saved vocabulary highlights in the EPUB use the mint fill and focus underline through the CSS Highlight API, without changing EPUB markup. Revealed review quotations render literal source matches as React text and mint-filled mark elements.

The existing typography and palette remain authoritative; these study-specific sizes and keycaps are local exceptions, not a replacement token scale.

The deck switcher grows from 260px to 390px on desktop, contracts to 280px below 1280px and 220px below 1050px. At compact widths table readings move beneath words; long deck names truncate visually with their full accessible text and tooltip retained. Empty/no-results content can shrink and scroll so the search/header and delete footer remain available. Review hides the deck switcher, gives the answer/context body its own scrolling area and keeps grading actions outside that scroll area with a 24px panel-bottom inset. Source highlights use the saved literal surface form, not a guessed dictionary base form. A card without a source has an honest empty context; deleted-book snapshots retain quotations without active source links.

### Save vocabulary - Focused Save (1.2.6)

Focused Save extends Airy Focus using the selected `docs/mockups/save-vocabulary/01-focused-save.png` composition. The 720px dialog reuses the shared surface, ink, scrim, panel corners and popover shadow in light and dark themes. Padding is 28px, contracting to 24px at widths up to 800px. The vertical flow is word/reading, optional source, editable meaning with its explicit AI action, deck selector and optional inline deck creation. Word and reading share two columns with a 20px gap; below 600px they stack with a 14px gap. Only the body scrolls; the header and footer remain visible at the native 760x620 minimum.

Bundled Plus Jakarta Sans carries labels, meanings and actions. Japanese inputs and source quotations use bundled Noto Serif JP at the shared 16px size; quotations use line height 1.9 and preserve whitespace. Fields retain subtle surfaces, semantic borders and shared control corners, with local 40px input height and 9px 12px padding. The source quotation uses sky/ink with 12px 16px padding and control corners; literal matches use the mint reader-selection token and local 4px mark corners, matching Context Peek. These dimensions remain component-specific; the global palette, fonts, typography, spacing and radius scales are unchanged.

The quotation previews the nearest literal occurrence of the editable **Kata dalam bacaan** to the saved source anchor, retaining the existing bounded sentence excerpt and supplementary-character handling. React text and mark elements render the source safely. Saving still validates the source and literal surface against the canonical local EPUB; the preview does not replace that validation. Duplicate word/reading saves in the same deck add context while preserving edited meaning and study progress.

Decks come from the existing study API; the last successfully saved deck is remembered locally, falling back to the first available deck. An empty deck list opens inline creation, and a newly created deck becomes selected. Required word, meaning and deck fields gate the explicit **Simpan kartu** action. The footer has a semantic top divider, 18px top margin and 16px top padding; its capsules use local 40px minimum height and 10px 20px padding. Loading, pending save/create, AI loading/cancel and inline error alerts preserve the same dialog geometry. The shared labelled modal retains initial input focus, Tab/Shift+Tab trapping, Escape/outside-pointer dismissal, prior-focus restoration and visible focus; pending save/create prevents dismissal, while closing cancels an active AI request.

**Buat arti Indonesia** explicitly requests short Indonesian lexical equivalents for the editable word, with optional reading to distinguish pronunciation. The renderer sends only term/reading plus request identity; Electron ignores accepted legacy source metadata for translation and supplies empty before/after context; the meaning provider payload contains only word and optional reading. Source and surface remain local to display and validated saving. Reader word/sentence explanations retain their separate contextual workflows. The existing 500-token meaning budget, provider and main-process credential handling remain unchanged. AI output fills the editable meaning; saving remains a separate explicit action.

### Deck forms - Focus Dialogs (1.2.5)

Focus Dialogs extends Airy Focus for deck creation and deck settings using the selected `docs/mockups/deck-forms/01-focus-dialogs.png` composition. Both dialogs reuse the shared surface, ink, scrim, panel radius and popover shadow in light and dark themes. The bundled Plus Jakarta Sans carries interface text; the existing Japanese font remains available for Japanese content. Creation is a compact surface (460px); settings is a wider surface (760px), both capped to the available viewport. Dialog padding is 28px, contracting to 24px at widths up to 800px. These are component dimensions and do not change shared tokens.

Creation keeps one labelled name field above a mint defaults summary and a quiet note that settings can be changed later. The summary reads current defaults through the study API, shows loading status, and falls back to an honest unavailable message if that read fails; it never hardcodes the scheduling defaults. Batal and the charcoal Buat dek action sit below a restrained divider. The name remains required with a 120-character limit, and creation keeps its existing busy and inline error states.

Settings groups desired retention, daily new cards and daily reviews into three equal columns with 16px gaps. A second group pairs learning and relearning steps, followed by the local day-start hour and fuzz checkbox. Step help preserves the space-separated m/h/d syntax and empty-step behavior. The day-start value is intentionally a numeric integer from 0 to 23 (default 4), rather than an HH:00 time widget. An initially collapsed disclosure contains the maximum interval and all 34 FSRS weights. The maximum remains the backend-supported 36500 days; the mockup does not change this limit. The disclosure reports the current maximum, exposes its expanded state, and offers a weights-only reset. A separate full-settings reset loads API defaults into the editable form; changes persist through the explicit Simpan pengaturan action.

Dialog headings use the shared 24px title role with line height 1.4, group headings use the shared 16px role, labels/actions use 13px and help uses 12px. Fields retain the subtle surface, semantic border and shared control corners; settings inputs use a local 40px minimum height and 9px 12px padding. Footer capsules use a local 40px minimum height and 10px 20px padding. Mint marks the creation summary and text actions, sky supports the scheduling notice, and existing semantic errors remain alerts. The advanced chevron uses the shared fast transition and easing, with the existing reduced-motion rule.

Only each dialog body scrolls; the header and footer remain outside that scroll area at the native 760x620 minimum. The footer uses a 20px top margin, 16px top padding and a semantic top border; settings places Tutup and Simpan pengaturan at opposite ends. At widths up to 800px the daily grid and day-row gaps become 12px. Below 600px the daily fields and day-start/fuzz row stack, and the optimizer heading/action stack. The shared StudyDialog shell retains its labelled modal semantics, initial input focus, Tab/Shift+Tab focus trap, Escape/outside-pointer dismissal and focus restoration; busy guards continue to prevent dismissal during a pending operation.

Local optimization preserves the existing start, progress/cancel, insufficient-history feedback, completed-weight preview, discard and explicit apply flow. It uses saved review history on this computer; the helper directs users to save settings before starting. Applying a completed result persists those weights through the existing API; ordinary field edits still require Simpan pengaturan. Closing cancels a running job. The notice states that changes affect subsequent reviews and do not reschedule existing cards in bulk. This extension changes presentation and grouping of existing controls, without adding a scheduling feature.

### Vocabulary lookup — Context Peek (1.2.3)

Context Peek extends Airy Focus for direct word clicks, using the approved `docs/mockups/tooltips/03-context-peek.png` composition. The floating dictionary uses the shared surface, popover radius and popover shadow. Its header and optional result navigator sit above a scrollable meaning/context body; saved status and actions stay below that body. The surface is 440px wide, capped at viewport width minus 32px and dynamic viewport height minus 104px. Measured positioning keeps a 16px edge margin and an 80px top clamp, updating when the surface or window resizes.

The Japanese headword uses bundled Noto Serif JP at a local 32px, weight 500 and line height 1.5; it contracts to 28px on windows at most 700px high. Reading uses the shared base size, glosses use the same 14px base size, and the source quotation uses the shared 16px large size with Japanese type and line height 1.9. Plus Jakarta Sans carries interface labels and meanings. The part-of-speech capsule and save action use the mint pair; the secondary AI action uses the surface, ink and border roles. The quotation well uses sky and ink, shared control corners and literal reader-selection highlights. Its small inline mark corners (4px) and the compact headword size are local component exceptions, not new shared primitives.

Alternate dictionary entries remain reachable through the result navigator; each entry retains the existing maximum of eight glosses. Saved-deck status follows the selected headword. The source quotation preserves literal text around the clicked occurrence, bounded by sentence edges and a 72 UTF-16-unit window on either side, adjusted to keep supplementary characters intact. Loading, no-match and retry states retain the same surface and source context; no-match offers manual vocabulary entry. AI explanation remains an explicit action. An explicit text selection retains the separate compact charcoal **Jelaskan dengan AI** capsule.

### Library Index (1.2.1)

The library keeps the shared floating toolbar, with the direct Perpustakaan capsule using the shared active surface treatment. The list surface uses 30px/32px top/side padding, a full-width subtle search capsule, open rows and restrained separators. Selected rows use mint fill and the shared 14px control radius. Desktop thumbnails use a local 10px radius and 76px square crop; Japanese row titles use a local 22px size, followed by UI author text and reading location. The row action menu floats above scrolling content and supports arrow keys and Escape.

The right inspector is at most 466px wide, inset 34px from the list top. Its actual EPUB cover keeps its aspect ratio inside a 246×338px area, with a Japanese heading, author, reading metadata, charcoal resume button and quiet deletion action. Missing/failed covers use the existing mint Japanese typographic fallback. Inspector content scrolls independently while its actions remain accessible. Destructive deletion uses the existing shared confirmation dialog; direct confirmation bodies scroll without pushing the header or footer actions out of view.

At widths up to 1280px the inspector is 310px wide; up to 1050px it becomes 260px and row reading positions move below titles. Compact library headings use the existing local 28px exception. Covers, padding and text contract further at 800px and on windows 700px high or shorter; the list/inspector relationship remains visible at the native 760×620 minimum. Empty and no-results states keep the same panel, fonts and semantic tokens.

### Application settings - Calm Overview (1.2.4)

Calm Overview extends Airy Focus using the selected `docs/mockups/settings/01-calm-overview.png` composition. Application settings fill the main workspace beneath the floating toolbar, with a shared surface and 32px panel corners, capped at 1360px and centered. The settings gear uses the shared mint active state. The previous library, reader or study workspace stays mounted at its existing dimensions, hidden and inert while settings are open; returning preserves its reading and study state. Settings are a labelled page region with no modal scrim or additional shadow.

The whole settings card owns vertical scrolling: header, groups and automatic-save footer move together in normal flow beneath the persistent floating toolbar, including at the native 760x620 minimum. Horizontal overflow is hidden; contained overscroll, a stable scrollbar gutter, 24px scroll padding and 8px bottom clearance keep the first and last groups reachable. The header uses 24px 44px 14px padding; the body uses 0 44px 8px padding with natural height and no nested scroll area. The footer has 44px side margins, 16px 0 24px padding and a subtle top border; its items wrap with 12px row and 16px column gaps and line height 1.6. Five groups cover appearance, grammar writing mode, AI configuration, offline dictionaries, and local storage/attribution. Each group uses a `minmax(230px, 30%) minmax(0, 1fr)` grid, 36px column gap, 24px vertical padding and a restrained border between groups. Labels pair a 24px icon with text across a 16px gap; descriptions have a 26ch maximum measure.

Bundled Plus Jakarta Sans carries the UI. The page heading uses the shared 32px heading role; the subtitle uses 16px. Group headings use a local 20px size with line height 1.4, descriptions and dictionary names use the 14px base size, and controls use the 13px small size. Supporting metadata, badges, theme labels and footer text use 12px. Description line height is 1.65; help text is 1.75. The local 20px group and 28px compact page headings do not change the global typography scale.

The 300px theme selector uses the shared subtle capsule track and mint selected state, retained on hover. Range controls use the focus accent, with subtle pill outputs and tabular numerals; their label/track/output grid is 132px / flexible (minimum 50px) / 68px with 16px gaps. The AI file action and dictionary import action reuse shared primary and secondary capsules at a local 40px minimum height with 10px 16px padding. Configured-key and built-in-dictionary badges use mint; unconfigured status uses subtle/muted and the danger dot. The local data path uses a subtle well with shared 14px control corners and 10px 12px padding. Storage and attribution occupy equal columns with a 24px gap and a restrained vertical divider. Model names, paths, dictionary names, import summaries and errors wrap to retain long content.

At widths up to 1100px, horizontal insets become 30px, group columns become 210px / flexible with 24px gaps, range rows become 110px / flexible (minimum 40px) / 58px with 12px gaps, and dictionary import moves below the list. At widths up to 800px, the header uses 18px 24px 12px padding, body/footer insets become 24px, page heading becomes the local 28px size, and group headings use the shared 16px size. Groups stack with 18px gaps and 22px vertical padding; controls indent 36px beneath labels, descriptions lose their measure cap, and footer vertical padding becomes 14px. The two storage columns remain present and long values wrap.

Theme and reading controls use the shared serialized preference-save queue, including toolbar writes. The automatic-save footer reports pending, success and error states and reads the application version from package metadata; pending/error state survives closing and reopening settings. Saving failures show an inline alert with retry guidance. Dictionaries retain loading, empty, import-summary, error and retry states; busy file/dictionary operations disable their competing controls. The file picker and dictionary actions use real desktop IPC; selecting `.env` exposes configuration status and its path, while credentials remain in the Electron main process. Opening or changing settings never requests an AI explanation.

Opening settings focuses Kembali; Kembali follows the page flow and can be reached by scrolling to the top. Kembali or Escape closes settings and restores the prior focus; global destinations also remain available in the persistent, keyboard-accessible floating toolbar. The labelled settings region is keyboard-focusable for scrolling and shows a two-pixel semantic focus outline inset by 3px. Native labelled ranges, pressed theme buttons, named dictionary checkboxes and a keyboard-operable attribution disclosure retain visible focus. Errors use alerts, pending/import/save feedback uses status regions, and textual labels accompany status color. Shared reduced-motion behavior also applies here.

### Learn catalog actions — Focus Actions

The user-selected `docs/mockups/learn-catalog-actions/01-focus-actions.png` refines the Curriculum Index inspector. The charcoal start/resume lesson action and outlined contents action share two equal columns with a 12px gap, 44px minimum button height, shared 13px labels and pill corners. Contents uses the existing Lucide list icon and opens the selected unit. Lesson wording and availability still follow the actual preview/read/completion state. No review shortcut remains beside the course progress rail.

A compact mint strip beneath the lesson actions identifies **Review gabungan**, followed by actual cumulative unit coverage and question count (Unit01–05,01–10,01–15,01–20 for the current course). Per the user's follow-up, this replaces the large review card: shared 14px control corners, 12px/16px vertical/horizontal padding, 12px gaps, a 20px history icon, 16px heading and 12px metadata in mint-ink. On wide inspectors, information sits left and an intrinsic-width outlined review capsule sits right, retaining a 44px minimum target. The capsule uses surface/ink tokens. Uncompleted contexts show Mulai review or Lanjutkan review for the saved review position. Completed history shows Selesai and the neutral Buka review, because the existing handler may open completed results or a saved retake; no attempt is reset. Selecting a unit remains read-only and chooses its corresponding cumulative review context.

At viewport widths up to1280px, lesson actions stack. When the inspector content width is at most400px, the review strip stacks its summary and full-width action to keep text and targets readable. The inspector is an inline-size query container. At every size the preview keeps its natural height, with visible overflow and no nested scroll region; the whole inspector owns scrolling only when necessary, with a stable scrollbar gutter and16px scroll padding. Short windows retain the established compact typography/spacing. Light/dark colors, fonts, focus and shape roles remain shared; no new foundation tokens or palette are introduced.

## Learn tracks and course cards

Grammar unit headers retain the unit title/Japanese title and actual completion progress, followed directly by the grammar list and preview with their normal24px/16px separation. Per the user's screenshot correction, omit the N5/unit/item-count metadata and the entire local Grammar/count, vocabulary/kanji shortcut and open-access/prerequisite strip. Track navigation remains in the global Learn tabs; no replacement strip or reserved blank gap is added. Shared Airy Focus tokens and focus behavior remain unchanged.

Grammar, Kosakata and Kanji use a centered, labelled tablist beneath the floating global toolbar. Tabs reuse the surface capsule, mint selected state, shared typography and 44px minimum targets. Left/right arrows and Home/End select tabs; mounted inactive panels are hidden and inert to preserve local state through track changes and Settings. Grammar retains Curriculum Index and Guided Lesson. Reopening existing practice scrolls its section heading into view so the current question fits the native minimum window.

Kosakata uses the approved **Session Focus** composition (`docs/mockups/vocabulary-homepage/02-session-focus-v2.png`) within the shared rounded reading surface. Actual available-course progress sits above a native all20-unit selector. Unit01 pairs a broad open session syllabus with a narrower selected-session preview, separated by a restrained vertical rule. Mint identifies the selected session and word chip; each row carries actual completion/started status. The preview pairs Japanese target spelling and reading with meaning, a sky example quotation and a full-width charcoal Mulai/Lanjutkan/Buka capsule. The full-word-directory shortcut is removed; explicit Hafalan import remains in material and completed-practice views. Selecting a session or word only changes the preview; completed sessions remain available. Units 02–20 show the existing English-reference list without learning actions.

Session Focus reuses shared semantic light/dark colors, pill/control corners, spacing and bundled UI/Japanese font roles. The local Japanese headword derives from the shared heading size (1.75 times, compact 1.5 times; long spellings use the shared heading size). Desktop columns use a1.6:1 ratio and a shared32px gap; at widths up to1350px they use1.3:1 with24px gaps. At widths up to950px the unit bar and workspace stack, the preview divider becomes horizontal and the page scrolls naturally. Only the session list has contained overflow when needed (390px maximum,320px compact,310px on short desktop windows); preview and CTA keep natural height. Controls retain44px minimum targets, visible focus, native selector access and ArrowUp/ArrowDown/Home/End session selection. No foundation palette, typography, spacing or font token changes.

Vocabulary material pages use the user-selected **Word Spotlight** (`docs/mockups/vocabulary-lesson/01-word-spotlight.png`) inside the existing reading surface. A compact header holds return, actual unit title and explicit Hafalan import. Batch entry adds actual session/word position and wrapping horizontal word capsules, with mint indicating the current word. The centered identity pairs target spelling, separately revealed authored reading and meaning; the initial reading stays hidden. The Japanese display derives from the shared heading role (twice its size on desktop,1.5 times at compact widths; long spellings use the heading role). A centered900px teaching column uses UI sans for Penggunaan prose, Japanese font spans for Japanese runs, and a sky quotation well for the real example and translation. All fonts remain bundled offline.

The user's session-end refinement removes studied-mark, mark-all and individual-practice controls. Actual saved latest/best scores remain beneath teaching content. The footer pairs Previous with a single primary Next action; at the last word, ten-question **Latihan sesi** replaces Next. Native word capsules support Left/Right/Home/End with visible focus and persist only position. Starting/resuming vocabulary practice records study; completion still requires both answers per word. Settings/track changes retain reading/scroll and restart restores the saved route. Single-item entry omits batch navigation and practice. Source-English references retain centered identity and actual reading without study/practice/import actions. Session navigation stacks below1200px; at850px header/footer controls wrap and the whole page scrolls naturally with44px minimum targets. Shared semantic light/dark colors, corners, focus, spacing and offline fonts remain unchanged, as do Session Focus, Kanji, Grammar, grading/content/schema/API and FSRS.

Vocabulary practice uses the selected **Question Spotlight** (`docs/mockups/vocabulary-practice/01-question-spotlight.png`) as a scoped Airy Focus extension. Its return/title/actual-session-context/answered-count header and thin answered-progress rail lead to an open centered question, Japanese stem, two-by-two answer grid and adjacent sky feedback. The question, answers and feedback share an 888px maximum measure; progress is capped at 808px. UI text uses bundled Plus Jakarta Sans; Japanese spans use bundled Noto Serif JP offline. The title and prompt reuse the shared title role; the stem derives from the heading role at 1.5 times desktop size and the heading size at compact widths. Neutral choices use shared surface/border and control corners, submitted correct choices use mint, incorrect selections use semantic danger, and feedback remains sky. The separated footer retains 44px targets: Previous at left, with primary navigation and a completed-session secondary Hafalan import grouped at right. On the last question Kembali ke unit replaces Next and becomes enabled after the answer saves. This supersedes the original mockup footer and removes the separate centered import row. At widths up to 1100px the centered header context moves below return/count; at 850px the header typography/insets compact, choices stack, minimum answer height contracts from 72px to 56px, and footer/result actions wrap. Long text keeps natural height and wrapping; the outer page owns scrolling. Saved answers remain immutable with feedback focus after submission, Next requires a saved answer, and Previous permits review. Completed results retain explicit retake and confirmed Hafalan import. Existing first-unanswered resume and historical individual two-question contexts use their real snapshot titles/counts; no automatic completion, per-word practice or studied-mark control is introduced. Vocabulary retains this scoped composition; Kanji uses the separately approved Kanji Spotlight extension below and Grammar retains its default. Shared foundations and learning rules remain unchanged.

The independent Kanji catalog follows the separately approved Session Focus contract below. Its native selector retains access to all20 units, with English-source references clearly labelled and compact windows using whole-page scrolling.

### Kanji lessons — Studio Goresan

Kanji material pages use **Studio Goresan** (`docs/mockups/kanji-learning/render-obo/01-studio-goresan-revisi.png`). The floating toolbar and Learn tabs sit above the return, unit and Hafalan import header. Session entry shows the actual position and keyboard-accessible character capsules. The mint studio contains a square with dashed center guides, stroke controls and a meaning centered directly above the On and Kun reference rows. The adjacent column shows contextual words with sky labels, Japanese sentences, translations and a mint usage note. The global Furigana switch controls contextual readings. Source-English references also show their readings when Furigana is off. Completion and scores reflect saved attempts.

The studio uses the Airy Focus light and dark semantic tokens from `src/design-system.ts`. Plus Jakarta Sans sets interface and usage text. Noto Serif JP sets Japanese examples, readings and the fallback character when stroke data is unavailable. The 192 px square displays the KanjiVG paths at one size throughout playback. The desktop body gives the studio about 37% of the available width. At 1200 px, the session navigation and example rows reflow. At 850 px, the main columns stack, the divider becomes horizontal and the header and footer wrap. The 760 × 620 window uses outer-page scrolling and 44 px minimum controls.

The canvas displays the complete KanjiVG glyph before playback and after the final stroke. During playback and manual stepping, the guide stays visible and the ink of each stroke appears only as that stroke is drawn. Stroke duration ranges from 340 to 760 ms according to path length, with easing at the ends and a short fade at the start. Explicit controls play, pause, resume, replay and step through the paths. Stroke position is available to screen readers. Switching characters resets playback. Settings, inactive tracks and document hiding pause it. Reduced motion uses discrete steps. The canvas reports missing stroke data and credits KanjiVG with the CC BY-SA 3.0 license.

Character capsules support Left/Right/Home/End with visible focus; capsules and Previous/Next persist position only. At the final character **Latihan sesi** replaces Next and opens/resumes the saved ten-question session. Studied-mark, mark-all and individual-practice controls are absent. Only explicit practice start/resume records study through the existing API; both saved questions per item are still required for completion. Failed study-save recovery retains the pending context and resumes the same snapshot without another retake. Historical attempts preserve saved questions and grading. Single-item entry has no session controls or practice action and returns to its unit for session entry. Source-English references allow actual readings and local stroke inspection but no study/practice/import actions. Shared fonts/tokens, content, schema/API, AI and FSRS remain unchanged; the Kanji catalog follows its separately approved Session Focus contract.

Course import reuses the existing focus-managed StudyDialog, labelled deck selector, charcoal confirmation and reversible cancellation, with loading/error/status feedback. Hafalan uses the same review layout and FSRS controls for both card kinds. A kanji front pairs its character with a contextual word; the back reveals that word's reading and Indonesian meaning. Course sources display examples and an explicit Buka materi action separately from exact EPUB locators. Light/dark themes and offline fonts follow the shared tokens. Reference-only kanji display source example readings directly, without learning actions.

### Kanji catalog — Session Focus

The user's latest refinement removes **Lihat seluruh 40 kata** from the vocabulary syllabus and **Lihat daftar kanji** from the Kanji character list. No replacement action or reserved gap is added. Ready catalogs retain preview selection and explicit session entry. Nonready reference lists remain directly readable, while existing material and completed-practice imports retain their own actions. Earlier mockup directory shortcuts are superseded by this refinement.

Availability is resource-driven. Release1.5.0 and the local authoring preview provide all20 units with the same approved catalog/material/practice compositions. The selector notes show the actual remaining reference count, or “Seluruh unit tersedia untuk dipelajari” when all are ready. The installed resource is independently reviewed Lexicon1.1.0; reference-only fallback retains its label and restrictions for partial-course resources. Source differences do not introduce a separate visual system. No new stroke work or shared foundation changes accompany this content integration.

`kanjiSessionFocus` implements the user-selected `docs/mockups/kanji-homepage/02-session-focus.png`. Real course progress and the native 20-unit selector sit above an open 55/45 list/preview workspace. Five character rows show authored meanings and stroke counts derived from bundled KanjiVG paths, with mint preview selection and keyboard Up/Down/Home/End. The preview shows the Japanese character (64px maximum), meaning, stroke count, On/Kun references and its actual first contextual word, reading, sentence and translation. The contextual word uses sky; the example row stays open. A sky note points to animation in the lesson, and one full-width charcoal action enters the session.

Preview selection never saves learning state. Mulai/Lanjutkan/Buka derives from actual study/completion and saved practice; unfinished practice resumes its existing snapshot and completed sessions reopen material without a retake. The former Kanji-directory shortcut is removed; ready catalogs retain explicit session entry, while material and completed-practice imports remain. Units 02–20 remain readable English-source references. Selector/loading/error/retry survive pending unit reads and discard stale responses. Settings and track switches retain mounted selection. At 950px and below, columns stack in the whole-page scroll flow. All controls retain shared focus and 44px targets; both themes and bundled font roles use unchanged foundations in `src/design-system.ts`.

### Kanji practice — Kanji Spotlight

The user-selected `docs/mockups/kanji-practice/01-kanji-spotlight.png` extends the shared Spotlight practice language to Kanji. `src/kanji-spotlight.css` scopes its composition to `.kanji-spotlight-page`: a broad white panel and full-width answered-progress track, centered actual context, shared heading-size title and a Japanese target at twice the heading role (64px desktop, 48px compact). The question prompt has a wider readable measure; the two-column answer grid retains an 888px maximum and the sky feedback a 1120px maximum. The shell, choices and footer reuse existing tokens and bundled fonts. At 1100px the header reflows; at 850px choices stack with 44px-or-larger controls and ordinary page scrolling. Long Japanese retains existing container-aware scaling and wrapping.

The shared Practice component remains authoritative for immediate submission, successful-save-only feedback, immutable answer locking, keyboard focus, Previous review and first-unanswered resume. The actual snapshot supplies title, question count, shuffled option order and score, including historical individual attempts. On the final question Kembali ke unit replaces Next and requires a saved answer. Completed-session Hafalan import shares the footer with that action; result/retake remain explicit. No extra hints, reading reveal, On/Kun references, stroke playback, FSRS ratings, studied-mark or per-character practice controls are introduced. Vocabulary retains its own composition and Grammar retains its default practice presentation; no foundation, authored content, schema/API or grading change.

### Course import — Focus Confirm Session

`src/CourseImportDialog.tsx` and `src/course-import.css` implement the user-selected `docs/mockups/course-import/01-focus-confirm-session.png` inside the existing focus-managed StudyDialog. A 760px maximum-width white surface uses the shared panel radius, popover shadow and scrim. The actual unit/saved-session context and mint selected-count capsule lead to an open read-only table with mint column headings and fine row separators. Vocabulary columns are Kosakata/Bacaan/Arti; Kanji columns are Kanji/Arti/Kata contoh · bacaan, retaining the actual contextual word reading. Japanese fields use bundled Noto Serif JP, Indonesian/control text uses bundled Plus Jakarta Sans. The full snapshot title is retained even when longer than the illustrative raster caption.

One native deck selector, lazy-default help, sky existing-card policy and separate Learn-progress note precede a separated Batal/charcoal Tambahkan N materi footer. The table handles the actual one/five/other selected-item count and ID order, without checkboxes or source editing. At the native 760×620 minimum, only the body scrolls; header/footer stay reachable and long cells wrap without horizontal overflow. Selection, error and pending states reuse shared semantic roles. Initial focus moves to the enabled labelled selector after metadata loads; cancellation restores the trigger. Retry errors receive focus. During save, close/cancel/select/confirm are disabled and Escape/backdrop cannot dismiss the dialog; other StudyDialog consumers retain their defaults.

The importer reads safe metadata through existing APIs and confirms only after the entire selected set and decks load. Cancellation and stale responses never save or replace current data. Save failures retain the destination/selection; save requests use IDs and optional deck ID only. Default creation and duplicate preservation remain main-process behavior. Material-header import remains one item; completed-practice import remains the saved session's items. This adds no course route, new schema/API, editing, stroke/AI/FSRS controls or automatic study/completion. Original material/practice backgrounds and removed catalog shortcuts remain unchanged.

## Grammar shells — six reusable concept models

Sentence Patterns G115 follows `docs/mockups/inspiration-grammar/sentence-patterns-strand/` across all seven panels, including its `sifat.png` summary. `meaningPage.layout: 'sentence-patterns'` selects the shared GrammarConcept renderer's three centered sky/mint/sand frame slots, centered caption and separate sky example. The optional `sentencePages` payload uses the existing reference formation/example/usage/comparison/practice/summary components. Formation includes the plain question-variation explanation and a full-width sand note; examples pair どちら and のほうが; usage has four numbered decisions and a sand reversed-comparison boundary; comparison has three aspect rows and three corrections. Generic goal/function/step/rubric blocks are omitted. `src/sentence-pages.css` uses shared Airy Focus tokens and bundled font roles, with three model columns at the native760px minimum and one below650px. Existing index/footer, outer scroll, keyboard focus, saved Kana, actual Practice and completion remain. The summary retains ungraded writing without sample-answer controls. This is temporary preview copy, not publication or editorial approval.

Verb Forms G103 follows all seven PNGs in `docs/mockups/inspiration-grammar/verb-forms-strand/` through `meaningPage.layout: 'verb-forms'` and the optional `verbPages` payload. `src/VerbPanels.tsx` and `src/verb-pages.css` provide the three sky/mint/sand parts separated by plus signs, centered explanation and sky example, and the two semantic formation tables (verb group/stem/result and negative/past/object variants). The parts keep three columns at the native760px minimum and stack below600px. Shared reference components render the three example situations, four numbered decisions and sand third-person boundary, action/object comparison with a plain explanation and three danger-soft corrections, real Practice, and summary/writing. Generic goal/function/formation-step/rubric blocks do not accumulate. All seven panels use the common reference grid/footer, keyboard focus, outer-page scroll and persisted Kana. Selesai depends on actual completion; no sample-answer control returns. Existing Airy Focus tokens and bundled font roles remain authoritative. Temporary authored copy does not publish or approve the draft, and saved questions/canonical metadata are unchanged.

Particles G033 now follows all seven PNGs in `docs/mockups/inspiration-grammar/particles-strand/`. Its explicit `meaningPage.layout: 'particles'` uses a definition, a two-cell room-light/spotlight metaphor (surface and sand), centered caption, two open contextual cards and an explanatory closing paragraph. The cells render は/が first in bundled Japanese type, then the authored analogy labels; no generic goal/situation/function blocks accumulate. Penggunaan has four numbered mint steps, two bordered boundary statements and a closing nuance paragraph. These specific compositions live in `src/ParticlePanels.tsx` / `src/particle-pages.css`.

The optional `particlePages` payload reuses existing reference formula/table, examples/dialogue, comparison/corrections, practice introduction and summary/writing components. Formation additionally supports a plain explanatory paragraph before its full-width sand note. The reference grid/footer hook is named `data-reference-pages` for both strands. Two-column meaning/boundary models remain readable at the native760px minimum and stack below650px; outer-page scrolling, keyboard heading focus and persisted Kana remain. Selesai follows actual completion and exits without marking study. The user's sample-answer removal remains across strands. No new palette/font/token or question/snapshot rules accompany Particles; the authored G033 title is a preview display amendment, with canonical metadata preserved.

The subsequent2026-11-15 request extends the Demonstratives reference composition to all seven G007 panels through optional `teaching.demonstrativePages`, rendered by `src/DemonstrativePanels.tsx` and `src/demonstrative-pages.css`. Pola pairs a mint formula with a Pemakaian/Contoh/Arti table and full-width sand note. Contoh uses three bordered situations, pale quotation wells, an offset mint reply bubble and sand explanation. Penggunaan and Ringkasan use meaningful numbered mint markers with dashed separators; the former adds one sand boundary case. Perbandingan uses a neutral-header aspect table and three danger-soft correction wells with struck wrong forms and mint-ink corrections. Latihan retains real Practice behavior under the mockup's introductory copy. The summary uses its wristwatch prompt and, per the user's explicit answer, ungraded writing instead of the raster's sample-answer disclosure; no sample-answer control is rendered. Actual saved completion enables the Check/Selesai footer action, which exits to the unit without grading or changing progress. The full-width footer/index proportions and natural compact scroll flow apply across all reference panels. The persisted Kana control remains.

These are optional data-driven compositions, not hardcoded lesson-ID branches. The compiler validates complete nested copy and Japanese annotations before preview, and the existing four scored questions are preserved. Generic inherited blocks are omitted where the reference supplies its own panel. No additional foundation tokens accompany this continuation; mint/sky/sand/danger, offline font roles and shared shapes/spacing remain authoritative. The earlier Makna-only paragraph below records the first step of this refinement.

The2026-11-15 screenshot correction makes the Demonstratives Makna mockup the composition and temporary-copy authority for G007. An explicit optional `teaching.meaningPage.layout: 'demonstratives'` renders heading → one introduction → three cards → centered caption → sky quotation with translation/context. This replaces the earlier accumulated goal/situation/interpretation/function blocks on this page. The authored example is separate from the Contoh sequence and scored questions. The three cards put their Japanese form first, followed by a bold positional label and description; mint/sky/sand fill whole cards. Three columns remain aligned through the native760px minimum, with a single column below650px. The footer spans the content and index, as in the reference; normal outer-page scrolling remains when needed.

The shared `sand` surface is introduced solely to represent the third region shown in the user-supplied mockup, using light#FFF1D6 and dark#4B3D27 with existing ink. Every color remains a token from `src/design-system.ts`, available consistently to chrome and reader styling. Fonts, saved Kanji/Kana behavior and explicit learning actions remain unchanged; Furigana in the illustrative mockup does not replace the existing Kana control. Other model kinds and legacy lesson layouts keep their current compositions. The earlier generic Makna description below applies when no explicit meaning-page layout is supplied.

The user's2026-11-15 scope is reusable shells for each grammar group, demonstrated by G007 (Demonstratives/position), G033 (Particles/focus), G040 (Adjectives/anatomy), G103 (Verb forms/syntax/formation), G115 (Sentence patterns/frame), and G018 (Time & counters/timeline). These are representative pairings, not a fixed rule assigning every strand the same model. The inspirations in `docs/mockups/inspiration-grammar/` inform the pedagogical composition; the approved Airy Focus system remains the visual authority.

`src/GrammarConcept.tsx` renders annotated model items and a caption; formation uses a semantic three-column table, other models use responsive concept items. Position distinguishes speaker/listener areas through existing mint/sky roles, focus emphasizes the information-bearing item, anatomy separates meaningful pieces, frame groups constituent slots, and timeline marks ordered boundaries. These are static teaching models, without automatic playback, network, or study side effects. `src/grammar-revamp.css` consumes shared semantic colors, typography, spacing and control radii. Concept forms use bundled Noto Serif JP; prose uses bundled Plus Jakarta Sans. At850px the item layout stacks and tables wrap within the page.

All groups retain the shared seven-section index and natural page scrolling. Enhanced Makna adds a definition/model unless the explicit mockup layout above replaces that composition; Penggunaan adds decision steps and a new borderline scenario; Perbandingan uses authored aspect rows before neutral form/context corrections; Ringkasan adds given elements and a self-evaluation rubric without exposing a sample-answer control. Practice uses the actual saved count and keys, including legacy three-question snapshots; explicit new four-question attempts remain compatible. Inactive or unconverted lessons keep their existing composition. Reading sections and writing do not mark study or grade answers. See `docs/grammar-shells.md` for the shell/data map and preview commands. The shared sand surface above is the only foundation addition; no full-course reauthoring or installer publication accompanies this scope.

## Speaking workspace — Percakapan (Airy Focus extension)

`src/Speaking.tsx`, `src/SpeakingCatalog.tsx`, `src/SpeakingWarmup.tsx`, `src/SpeakingSession.tsx`, `src/SpeakingReview.tsx`, and `src/speaking.css` extend Airy Focus without altering shared foundation tokens in `src/design-system.ts`. **Percakapan** (`Speak`) sits as the fourth capsule in `.workspace-navigation.focus-switch-tabs` between `Learn` and `Hafalan`; compact breakpoints (`1280px`, `1050px`, `900px`) tighten horizontal capsule padding so all four destinations remain reachable at the native `760×620` minimum with zero horizontal overflow. The catalog pairs a three-stage + history `.sliding-pill` segmented bar with a master-detail list/inspector layout; active sessions use sky partner bubbles, mint user bubbles, sand hint/book-excerpt wells, and a right-hand Can-Do/Hafalan inspector that stacks below `1100px`. Post-session review presents four calm objective signal tiles and comparison cards (`danger-soft` for corrections, `sand` for naturalness upgrades, `mint` for improved/praised Japanese) alongside local Self-Shadowing and explicit Hafalan save actions. Settings adds a **Suara & Percakapan** group in the Calm Overview scroll flow with explicit connection-test actions.

## JLPT Practice, Reading & Listening tracks (Airy Focus extensions)

- **Multi-format Grammar Practice** (`src/practice/`, `src/practice-formats.css`): extends Learn practice with interactive ★ `star-order` token assembly pills, grouped 4-blank `cloze` passages, and typed `production` cards with an offline `あ Romaji → Hiragana` pill toggle, keeping unified charcoal actions, mint/danger feedback wells, and Noto Serif JP Japanese stems.
- **Membaca / Dokkai** (`src/reading/`, `src/reading/reading.css`): adds the 4th Learn track tab with a master-detail passage catalog, authentic document cards (memo, notice, email, schedule table), clickable sentence evidence highlighting (`mint`), dotted glossary underlines with an opaque floating `ReadingGlossaryPopover`, and an EPUB-style `ReadingDictionaryPopup` with Hafalan saving. Exam Mode locks the single global Furigana switch in the Learn track header without rendering a duplicate toggle.
- **Mendengarkan / Choukai** (`src/listening/`, `src/listening/listening.css`): adds the 5th Learn track tab sharing the unified `.learn-shell` + `.lexicon-heading` + `.learn-course-progress` catalog header with Grammar, Vocabulary, Kanji, Reading, and Mock Test. Features a 4-Mondai catalog (topic-focused titles without redundant Mondai prefixes), focused audio player card (play/stop, speed pills, offline/provider source badge, 1× Exam Mode playback lock), 2×2 precision SVG visual choice grids (`ListeningVisualOption.tsx`) for Mondai 1, minimalist JLPT line-art scene illustrations with speaker arrows (`src/assets/listening-scenes/`, dark-mode inverted) inside Clean Situation Cards for `発話表現`, and an interactive transcript with active-turn highlight, per-line replay, evidence highlight, glossary popover, and EPUB dictionary popup. All surfaces consume existing `src/design-system.ts` tokens in both light and dark themes and stack cleanly at `760×620`.
- **Simulasi Ujian JLPT / Mock Test** (`src/mock/`, `src/mock/mock.css`): adds the 6th Learn track tab sharing the unified `.learn-shell` catalog header with a hairline-divided master-detail catalog (Mini Mock & Full JLPT packs, Strict vs Pauseable timer radio cards, official pass-criteria table, attempt history), a sticky exam topbar with countdown timer and lock confirmation modal, bubble-grid question navigator with flag indicators, concise inter-section break cards, hybrid visual Choukai questions (2×2 SVG object/clock choices + JLPT line-art Mondai 3 scenes), a unified 180-point score + 2 inline sectional-threshold meter card, flat 2-column sub-skill diagnostic list, and an interactive Review tab reusing `ReadingGlossaryPopover`, `ReadingDictionaryPopup`, `SaveVocabularyDialog`, `ListeningVisualOption`, and `ListeningPlayer`. All 6 track tabs fit cleanly down to `760×620` in light and dark themes using existing `src/design-system.ts` tokens.
- **Unit Active Practice Labs — Shunkan Sakubun & Mini Writing Scenario** (`src/ShunkanSakubunView.tsx`, `src/MiniScenarioView.tsx`, `src/unit-labs.css`): extends `LearnUnit` across all **40 JLPT units** (`20` N5 + `20` N4, bilingual ID & EN in local preview) with a compact two-card launcher strip beneath the unit mini-review, reusing shared Airy Focus tokens (`surface`, `mint`, `sky`, `sand`, `action`, `focus`), Plus Jakarta Sans UI typography, and Noto Serif JP Japanese text. `ShunkanSakubunView` provides a single-focus reflex flashcard (no numeric score, `Ucapkan | Ketik cepat` mode switch, `Santai` / timed tempo pills, spoiler-free Indonesian/English prompt with optional word hints, Space-to-reveal answer with mint `==highlight==`, 3-layer ElevenLabs audio with `0.8×`/`1.0×` speed, and requeue loop for tricky cards) plus a quiet local `✓ Pernah dilatih` / `✓ Practiced` badge on the unit launcher without touching SQLite Learn progress. `MiniScenarioView` pairs a 62/38 split workspace (`chat`, `memo`, or `email` incoming card + Romaji→Hiragana draft textarea + optional collapsed-default N5 sentence starter frame + explicit AI evaluation via `learn:evaluateScenario`) with a right-hand mission checklist, self-check rubric, and clickable unit-pattern inspiration pills that stack cleanly down to `760×620`.

## Do's and Don'ts

### Do:

- **Do** take token values from `src/design-system.ts` and consume their CSS variables in application styles.
- **Do** use the same shared theme objects and Japanese font stack when styling the scriptless EPUB frame.
- **Do** keep reading size, line height, and measure adjustable independently of UI typography.
- **Do** retain visible keyboard focus, semantic controls, and reduced-motion handling.
- **Do** preserve the collapsed contents menu and responsive learning-panel behavior.

### Don't:

- **Don't** reintroduce ivory/moss tokens, Georgia UI headings, or a permanent navigation sidebar from the superseded system.
- **Don't** treat the approved mockup as a runtime image or claim its palette was extracted exactly.
- **Don't** copy application body rules into book content; share font faces and the explicit reader styles.
- **Don't** hardcode a second theme palette in components or isolate dark mode from the reader.
