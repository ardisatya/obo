# Focused Save and vocabulary-only AI

**Goal:** Implement selected `docs/mockups/save-vocabulary/01-focused-save.png` and fix Buat arti Indonesia to translate vocabulary only.
**Approval:** User explicitly selected01 and requested both implementation and AI correction. No further design approval.
**Architecture:** Preserve SaveVocabularyDialog lifecycle/deck/save contracts; scope its layout and source highlight to a dedicated stylesheet. Separate AI meaning request from sentence/word explanation; meaning sends only word/reading, never source context. Keep existing OpenRouter credentials in main process.
**Stack:** React/TypeScript, semantic CSS, Electron, Vitest and Playwright.

## Constraints
- Vertically stacked Focused Save: word/reading, literal source surface and sky quote, editable meaning/optional AI, destination/inline create, explicit save/cancel. Fixed header/footer and body scroll at760×620, light/dark.
- Retain actual source validation at save, merge behavior, last-deck choice, manual entry, loading/errors, cancel/late-response protection and no automatic AI.
- Meaning prompt requests short Indonesian lexical equivalents only, not a sentence translation/explanation. Provider payload contains only word/reading; sentence and reader word-explanation behavior stays unchanged.
- Translation uses edited base word even when source surface differs or is temporarily invalid. Source remains local display/save data.
- No database/schema/FSRS changes, new provider, dependency or global token changes. No Git/worktree. Build1.2.6 installer and retain current releases.

## Tasks
- [x] Add AI request-scope unit regression and desktop form/request capture; demonstrate RED.
- [x] Implement isolated vocabulary-only AI path and Focused Save UI/highlight, retaining lifecycle and accessibility.
- [x] Verify unit/build/full desktop, error/cancel/manual/compact/theme captures; detector once and fresh finish review.
- [x] Document behavior and design, update version/usage and build/test installer.

## Review focus
- Edited term/reading alone define the translation target; source/surface must not leak into the AI body even through legacy callers.
- Cancel/close must prevent late AI results overwriting manual text or the next dialog; failures keep original meaning editable.
- Context highlight must be literal and bounded, support repeated words and preserve saved source locators.
- Inline deck creation, empty/error deck load, long names/meaning/context and invalid source must remain usable with persistent actions.
- Sentence/reader AI explanations and saved-card schedules/edited duplicate meaning must remain unchanged.

## Execution record
- Explicit choice authorizes the supplied composition; no duplicate approval or Git/worktree operations.
- AI RED reproduced contextual1–2sentence prompt; UI RED reproduced absent Focused Save content. Final source63unit/44desktop passes/1liveAI skip.
- Ruling: remove context at both caller and provider-payload boundaries; retain legacy metadata acceptance without using it. Keep existing500-token budget for compatibility; concise output follows a dedicated lexical-equivalent prompt.
- Ruling: translation depends on editable term/reading only; source validation remains exclusively on the save workflow. Tests exercise fake legacy book metadata and invalid edited surface without sending them to AI.
- Ruling: reuse bounded literal preview and nearest-match distance rule; an absent source match renders no highlight. Original source is still sent to canonical save validation.
- Corrected dependent test order (create deck before save) and awaited settled creation for ready-state capture. No production behavior was changed for fixture ordering.
- Detector ran once:4px inline-highlight exception only. Fresh finish review ship/no required fixes. Compact inline-creation capture improved to show full controls as suggested.
-1.2.6 installer built and hashed; packaged application also passed44desktop tests/1liveAI skip. Documentation JSON/version/checklist verified. Completion evidence: `docs/verification-focused-save.md`.
