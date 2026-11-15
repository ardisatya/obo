# Focus Confirm Session validation

Date: 2026-11-14. Selected reference: `docs/mockups/course-import/01-focus-confirm-session.png`.

## Implemented scope

`CourseImportDialog` now previews the actual selected vocabulary or Kanji items in source order, with unit/session context, a count capsule, one destination selector and explicit confirmation. Vocabulary shows term/reading/meaning; Kanji shows character/meaning/contextual word and reading. The existing material action imports one item; completed practice imports its saved session item set. Main-process saving remains IDs-only and authoritative. Default decks remain lazy; duplicate edits/schedules and Learn progress are preserved.

Metadata failures block confirmation and support retry. Cancelled or superseded reads cannot update a reopened dialog. Pending saves prevent dismissal and repeated submission; save errors retain the selected deck. Shared StudyDialog busy support defaults to false for other consumers. Header/footer remain reachable while the body scrolls in compact windows. Shared foundations, content and import entrypoints are unchanged.

## Verification results

- Initial focused regression was observed failing before implementation: `.local/course-import-focus-confirm-red.log`.
- Focused Electron suite: **6 passed**. Covers vocabulary/Kanji session previews, single item, destination/default decks, duplicate preservation, cancellation, stale reads, metadata retry, pending-save guards, save retry, compact layout and focus. Log: `.local/course-import-focus-confirm-focused.log`.
- Full `npm run test:e2e`: **138 passed, 1 skipped** in 4.0 minutes. The skipped case is opt-in live API coverage. Log: `.local/course-import-focus-confirm-e2e.log`.
- `npm run build:local`: **passed**; Vite emitted its existing large-chunk warning. Log: `.local/course-import-focus-confirm-build-local.log`.
- `npm test`: **118 passed, 2 failed**. Both failures are existing authored grammar Kana checks in `tests/learn-script.test.ts`: duplicated Kana in mixed-spelling prose and missing readings across grammar references. Import UI changes do not modify these sources. Log: `.local/course-import-focus-confirm-unit.log`.
- `npm run build`: **blocked** by the existing exact-source independent editorial approval gate in `scripts/build-learn.mjs`. Expanded authored content has not received the required matching approval. The gate and approval records were preserved. Log: `.local/course-import-focus-confirm-release.log`.
- Scoped design detector returned **no findings** (`[]`): `.local/course-import-focus-confirm-detect.json`.
- Final independent read-only code review reported **no must-fix findings**, including async cancellation/version guards, selection readiness, IDs-only saving, pending-save locking, retry preservation, focus restoration and shared-dialog defaults.

## Visual evidence

Inspected together after implementation:

- `.impeccable/review/course-import-vocabulary-1536-light.png`
- `.impeccable/review/course-import-kanji-1536-light.png`
- `.impeccable/review/course-import-kanji-760-light.png`
- `.impeccable/review/course-import-kanji-760-dark.png`

Desktop previews show all five rows and confirmation controls. At 760×620, the body scrolls with reachable fixed header/footer and no horizontal overflow; destination focus scrolls its native selector into view. Actual saved titles and item counts are retained rather than shortened to match the illustrative raster.

PRODUCT.md, DESIGN.md, `.impeccable/design.json` and mockup selection metadata document the implemented component contract. No Git repository, branch or commit was created.
