# Approved implementation and progress

Latest patch: Obo 1.1.1 makes explicit text selection consistently show the compact AI action. Direct word-click lookup remains available. See `docs/verification-selection-fix.md`.

Latest UI release: Obo 1.1.0 adopts the user-approved Airy Focus design system across the application. See `DESIGN.md`, `src/design-system.ts`, and `docs/verification-airy-focus.md` for current visual rules and release evidence. The earlier verification below records the 1.0.0 baseline.

Implement Electron + React + TypeScript, local SQLite, normalized reflowable EPUB 2/3, bundled JMdict and Yomitan v3 term imports, explicit OpenRouter requests with deepseek/deepseek-v4.1-flash, persistent source-based locators and explanation history. Original plan approved in conversation on 2026-11-09.

Tasks: desktop/library; normalized reader; dictionaries; AI/history; verification/Windows installer.

Ruling: workspace has no Git repository or existing code; implement directly in E:/Project/Obo rather than creating a worktree for a nonexistent branch.

Security boundaries: only main-process file access and networking; scriptless sanitized EPUB iframe; bounded ZIP extraction; no external book resources. Existing .env is never printed or bundled.

## Continuation on 2026-11-10

- Resumed after the previous session stopped at final EPUB compatibility and live-AI verification.
- Fixed cross-chapter hyperlinks to forward the fragment locator, and decoded Japanese fragment IDs consistently for chapter links, EPUB3 navigation, and EPUB2 NCX navigation. Regression tests failed against the old implementation and pass after the change.
- Final review: independent read-only reviewer found two Important issues and no Critical issues. Both Important issues were reproduced with failing regression tests and fixed in one pass: common 行く past/te forms and godan potential/passive lookup; importing readable EPUBs with IDPF-obfuscated font resources.
- Ruling: recognized IDPF obfuscation is ignored only for an existing manifest-declared font; normalized reading uses the bundled application font. Encrypted text and unrecognized encryption remain rejected. This follows the [EPUB font-obfuscation specification](https://www.w3.org/TR/epub-33/#sec-font-obfuscation). Cost: publisher-specific embedded font appearance is not preserved, as already specified by display normalization.
- Reviewer set aside installer loading and live API behavior because those checks were pending at review time. The root agent subsequently verified the packaged executable and made a successful live OpenRouter request whose result persisted after restarting Electron. These checks do not assess every possible AI response or every Windows machine.
- Reviewer set aside DRM decryption, vertical text, OCR, audio, and Anki because they are excluded from v1. Those exclusions stand. Embedded font fidelity is also intentionally replaced by the approved typography. Exhaustive Japanese morphology is outside v1; common transformations identified by the reviewer were fixed.
- No deferred Minor findings were reported. No Git repository exists, so no branch, commit, or merge was created.

Verification commands and release artifacts are recorded in `docs/verification.md`. User instructions are in `README.md`.
