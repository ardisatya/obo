# Learn Unit Workspace implementation

User selected unit-page option3 (`docs/mockups/learn-unit/03-unit-workspace.png`) and requested implementation/continuation, referring to the Curriculum Index family. Extend the existing Airy Focus system and selected homepage composition. No Git repository or shared token change.

## Design and behavior

One rounded workspace retains back navigation and unit heading/Japanese title, real unit progress, then Grammar/Kosakata/Kanji tabs. Grammar has an open objective index at left and selected-objective preview at right: actual title/status, sky pattern well, formation, one original ruby example/translation, short explanation and explicit Buka materi. All objectives stay open; bridge labels remain. Other tabs retain every vocabulary/kanji reference and clearly label English source glosses. Shared fonts/palette/shapes stay normative; generated sample labels and3/7 count are replaced by actual content/progress. Desktop1536×1024 and minimum760×620, light/dark. Scroll content without losing navigation/tabs/primary action, support keyboard selection/tabs and preserve mounted state through Settings.

Previewing any objective is read-only, answer-key-free and never changes a paused lesson/review or starts a practice. Entering a unit retains its saved objective when it belongs to that unit; otherwise preserve the normal explicit unit navigation. Opening the full lesson commits existing navigation. No schema/content/FSRS/AI changes.

- [x] Add read-only previewLesson API and same-unit saved-objective preservation with failing regression tests first.
- [x] Implement Unit Workspace/tabs/preview and integrate existing lesson/reference routes; record approved option3.
- [x] Adapt existing E2Es for select-then-open/tab references; cover all counts, resume, errors/races, bridge, keyboard, Settings and compact themes; run unit/build/fulldesktop checks.
- [x] Independent code/visual review and documentation comparison; package1.3.2, run packaged checks and record installer checksum.

## Evidence

Initial inspection: current unit page is a vertically spaced objective list with two reference disclosures. Read-only unit preview already exists for homepage but selects only the recommended/saved objective; arbitrary objective selection needs read-only lesson preview. Existing lesson() writes resume and must not be used for preview. The current unit() also clears same-unit objective resume; preserve that ID explicitly. The user-approved mockup and pinned system are sufficient direction, so no new design questions or approval pause is needed.

Implementation complete: read-only preview and same-unit resume regression failed before methods existed, then passed; Grammar-tab E2E failed before Unit Workspace and then passed.81unit tests/build pass; all17targeted integration tests pass; full source76passed/1opt-in live API skipped. Five new unit tests cover references40/5, actual3/7, same-unit/read-only resume, slow/error/retry, tabs/keyboard/settings, compactthemes, bridge/open access and malformed preview identities. Independent code review found no material findings; its single P3 accessible-name issue was verified RED, fixed and GREEN, with scoped re-review clear. Finish review ship under the pinned-system manual adaptation charter, no material visual fixes. Eight captures and per-viewport DOM metrics record actual evidence; no unrelated homepage automated-gate result is claimed. Fresh full-suite verification and packaging1.3.2 in progress; documenter comparison pending.

Complete: final full source76passed/1opt-in API skipped, final build/dist passed, packaged21E2Es passed. Expanded package smoke verified unit preview/key isolation/no writes, refs40/5, offline resources/fonts/zero-AI and G132/vocabulary restart; Page Loop checks passed. Documenter preserved shared design records. Installer1.3.2:262290792bytes, SHA256bc3cd88a9a28fdd091c5ad352ec38d17fbf7875a7584d995bd3391814bf19a50. Full release evidence docs/releases/1.3.2.md. No outstanding required work; no real-profile install, curriculum rewrite or schema migration.
