# Persisted Kana mode for Learn

Implement the user-approved replacement for furigana: Kanji displays the source spelling without ruby; Kana uses authored readings, retains katakana and Indonesian, and applies to grammar explanations, patterns, examples and practice. Settings and the lesson toggle share one persisted learnScript preference, defaulting to kanji for existing installations. EPUB text, source content, grading identities/history and writing drafts remain unchanged.

- [x] Audit reading coverage; create a safe display-only reading registry for unannotated references, with authored annotations taking precedence and contextual readings for ambiguous words.
- [x] Add tested plain-text Kanji/Kana conversion and a Learn rendering context; preserve Japanese fonts and uniform bold UI function headings.
- [x] Persist learnScript through the existing settings save queue and main-process validation. Replace the Furigana switch with Kana; add Kanji/Kana in Settings.
- [x] Apply mode to lesson and review question text/feedback without altering question IDs, answers, progress or drafts. Update existing furigana tests to the new contract.
- [x] Validate conversion/coverage, persistence/restart, failed saves, Settings state, grading and responsive light/dark UI. Run required checks; document existing release-content gate failures separately.
- [x] Obtain a fresh scoped implementation review, resolve material findings, and document use.

Review focus: explicit readings override dictionary fallbacks; inflected 来/出/後 keep contextual readings; settings failures retain the saved mode; switching while answering never regrades or changes a session; kana mode removes all annotated kanji without changing katakana or learner-entered writing. No Git operations: workspace has no repository.

Completion evidence: build:local and final typecheck passed; full E2E 89 passed / 1 opt-in live API skipped; unit suite 92 passed / 1 existing workbook-provenance mismatch. Release build remains editorial-gated and was observed rejecting current unreviewed hashes. Fresh review findings fixed and rechecked in .impeccable/review/learn-kana-review.md. No source grammar/workbook edits, Git operations or installer build.
