# Flexible Grammar Content

Implement inline without subagents, as requested by the user.

Goal: remove presentation quotas while preserving seven pages, three example kinds, four scored questions/four options, canonical identity and saved progress.

Decisions:
- Explanatory lists require meaningful items but have no maximum length or fixed quota. Dialogues/readings retain a minimum of two turns/sentences.
- Optional variants, verb groups, corrections and tutor usage examples/writing aids may be empty; omit their empty UI sections. Required lists retain at least one item.
- Usage titles must match their steps. Question headings still reference distinct current IDs.
- Preserve legacy v1 teaching rules and all user-authored modules/manifest.
- Adapt concept/transformation layouts to one, two or many items, keeping existing Airy Focus tokens. Make formation column labels generic or authorable.

Steps:
- [x] Add failing validation/rendering tests for short/long lists, optional sections and unchanged grading constraints.
- [x] Update v2 validation, presentation types/renderers and responsive styles.
- [x] Regenerate preview and verify G019/G103, Kana, compact themes, saved grading and other strands.
- [x] Update authoring guidance/prompt; run unit/build/Electron checks and inline review.

User file SHA256 at start: G019.mjs `5257124FCF48A82095BE6A0E8D1ED2F15848C5CF96F97D4945301EAE81A92BAE`; index.mjs `3A156D7DB54436E2D9C88A530BAA7671315F32A3F193F174ADC59B52D7BC7EB7`.

Implementation: 16 flexible-content cases (seven initially failed, then passed), five panel tests and three historical/Kana/fallback tests pass. Required textual/reading checks and fixed grading identities remain. Actual G019 composes with ten formation rows. Five Electron verb tests pass, including fixture counts 1/2/5, contained transformation arrows, optional counts, Kana, Settings draft and actual completion. Desktop light/compact dark screenshots inspected. The old six-overlay-only test assumption was removed while retaining coverage of every canonical strand; the user's active 27-overlay manifest is preserved.

Final verification:
- `npm run build`: passed (includes typecheck); existing Vite chunk-size advisory only.
- `npm run learn:preview`: passed, 132 lessons from current sources.
- `npm test -- --maxWorkers=1`: 187 passed across 35 files. The initial default run's obsolete six-overlay assertion was updated to permit the user's authored additions. Full draft-content coverage also passes under the flexible reading limits.
- `npm run test:e2e`: 156 passed, 1 skipped (opt-in live API), 1 pre-existing failure. G005's preview test still looks for the old generic `.lesson-meaning-example` wrapper at `tests/e2e/learn-preview.spec.ts:44`; its authored layout uses a different composition. All five verb tests and cross-strand tests pass.
- Impeccable detect returned `[]`; CRLF-aware whitespace check passed.
- G019 and manifest hashes still match the values captured at the start. No authored lesson, scored question, approval, published resource or saved-data migration was changed in this task.

Inline review complete without subagents. Empty optional sections are guarded in both tutor/reference renderers; explanatory lists still reject missing/invalid item data; dialogue labels and paragraph breaks are retained for longer authored text. No new dependencies or shared token changes.
