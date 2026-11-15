# Curriculum Index implementation

User selected `docs/mockups/learn-homepage/03-curriculum-index.png` and explicitly requested implementation. Keep Airy Focus and the complete Learn behavior; no new curriculum or shared token changes. No Git repository.

The homepage becomes one rounded workspace: Grammar Jepang heading/level availability, real progress line, open scrollable unit index on the left and selected-unit inspector on the right. Match the approved composition, charcoal actions, mint selection and sky pattern well. Use actual course data rather than the mockup's example24/132 state. All20units, four cumulative reviews and optional kana stay reachable. At760×620 retain both columns with independently reachable inspector actions, sufficient wrapping and no horizontal clipping. Keyboard selection, loading/error/retry and settings preservation follow the existing application language.

Selecting a row previews its recommended/saved objective without changing the durable reading position or grading anything. The main process returns a read-only, answer-key-free preview. Only opening a lesson/unit/review commits normal navigation. Preserve exact saved lesson within the selected unit, otherwise choose its first incomplete objective; completed units offer rereading. The group review remains a secondary action; a paused review has an explicit resume action.

- [x] Add read-only preview contract/store/service and regression coverage for resume/key isolation.
- [x] Build Curriculum Index component and responsive styles; integrate the existing Learn routes/actions; record approved mockup.
- [x] Adapt existing Learn E2Es and add selection/race/error/progress/scroll/keyboard/settings coverage; inspect desktop/minimum light/dark screenshots against the mockup.
- [x] Independent code/finish review and documentation comparison; run required unit/build/full Electron checks, package1.3.1 and verify packaged resources/application/hash.

## Evidence and decisions

The image is composition authority; existing design tokens/fonts remain normative. Local text/spacing may reflow to support real content, accessibility and760×620. Original content/editorial hashes and SQLite schema remain unchanged. The read-only preview avoids overwriting a paused lesson merely by browsing the index.

Source verification:80unit tests passed; build passed; full Electron suite71passed/1explicit opt-in live API skip. Independent code review found no material defects. Visual review found no material visual defect; its sole initial finding requested fresh reproduction evidence. Current spec and23regions, measured text, paired crops and hero capture are now recorded; spec/zero-plates gates closed. Hero matcher scores0.74 but fails per-region pixel checks against synthetic copy/font sizes; no force or forged pass used. Shared pinned fonts/tokens and actual curriculum data take precedence over the CLI font guess and copying synthetic labels. Manual evidence adjudication pending; installer1.3.1 packaging underway.

Complete: manual finish evidence verdict ship at the scored-finding scope, automatic hero gate honestly remains failed/open at0.7382. Documenter preserved DESIGN.md/sidecar/shared tokens. Installer1.3.1 built; packaged16E2Es passed, offline/resource/font/zero-AI/restart and Page Loop checks passed. Artifact262287687bytes; SHA256339dd628fde9b5f45532703a476e35310e81ca42d2c30e01980691b5a2e16e4a. Release evidence docs/releases/1.3.1.md. No outstanding application work or source changes after verification; no real-profile install, workbook/content change or schema migration.
