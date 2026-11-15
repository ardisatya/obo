# Context Peek implementation plan

**Goal:** Apply the user-selected `docs/mockups/tooltips/03-context-peek.png` to reading vocabulary lookup.
**Approval:** User explicitly chose concept 03 and requested implementation; continue without another design approval.
**Architecture:** Extract the existing popup from App into a focused component. Reuse TextAction, dictionary results, save-draft contracts and semantic Airy Focus tokens. No IPC, database or AI-provider changes.
**Tech stack:** React, TypeScript, CSS, Vitest, Playwright/Electron.

## Scope and constraints
- Word click: Japanese headword, kana/POS, real dictionary meanings/attribution, inflection, sky source quote with exact matched surface highlighted, saved-deck state and mint save action. AI action is explicit.
- Sentence drag: retain the single charcoal AI pill.
- Preserve alternate dictionary entries through a compact result navigator; actions and saved state correspond to the selected entry.
- Quote excerpts retain original text and use click offsets, including repeated words and supplementary Unicode characters.
- Popup measures its actual height, remains inside viewport, scrolls its content and retains accessible footer/close controls. Support light/dark and native minimum 760x620.
- No new dependencies, global palette changes, audio or automatic AI requests. No Git repository exists.

## Tasks
- [x] Add focused excerpt tests and a desktop behavior regression for quote, matched word, saved state and small-window bounds; demonstrate failure.
- [x] Extract VocabularyPopup, implement Context Peek styling and measured positioning, preserve all entry/save/AI contracts.
- [x] Verify unit tests, build, full desktop suite and visual captures for light/dark, compact, long/error/empty states. Run design detector once; perform final review.
- [x] Document approved component and results; create updated Windows installer following existing release workflow.

## Execution record
- No worktree/commit operations: workspace has no Git repository. User-approved comp supplies the design; no duplicate approval flow.
- Unit RED: missing preview module. Desktop RED: original popup lacked Dari bacaan. GREEN:61 unit tests;27 desktop passes/1 live-AI skip on source and packaged executable.
- Ruling: use a small result navigator rather than stacking every full dictionary card; it preserves alternate entries while keeping the approved single-card hierarchy.
- Ruling: bound source excerpts around the clicked occurrence and retain literal text/highlight; full source locators and save behavior stay unchanged.
- Independent finish review returned ship without required fixes. Two detector advisories are local mark/headword exceptions. Packaging1.2.3 passed; all seven installer checksums verified.
- Completion evidence: `docs/verification-context-peek.md`.

## Review focus
- A later occurrence of a repeated word must highlight the clicked occurrence, not the first match.
- Alternate dictionary entries must save/explain their own surface and display only their own saved status.
- Long imported definitions/attributions/deck names must wrap and scroll without hiding actions.
- Unknown/failed lookups must retain source context and manual saving with honest status.
- Compact windows/theme changes must not push the popup beyond the viewport; text selection remains compact.
