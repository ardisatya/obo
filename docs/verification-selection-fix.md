# Selection consistency fix — Obo 1.1.1

User evidence showed the same Japanese sentence receiving two different actions. The old reader classified selections of at most 32 characters without Japanese sentence punctuation or newlines as dictionary lookups. Excluding the final `。` therefore opened the large vocabulary dialog.

Explicit text selections now always show the single compact charcoal **Jelaskan dengan AI** action. Direct word clicks continue to open the vocabulary dictionary. Selection text, source locators, and explicit-only AI requests are preserved.

Regression coverage imports a real EPUB with `知らないベルの音だ。` and checks selections without the final punctuation, with it, a short selected word, and two paragraphs. The unpunctuated sentence case failed before the fix; all four pass after it. Existing real-pointer word lookup still passes.

Source verification: 22 unit tests passed, build passed, 9 desktop scenarios passed; the opt-in live AI scenario was skipped. No live AI request was needed for this routing fix. Screenshot: `test-results/selection-compact.png`.

The independent focused review reported no material findings. Final `npm run dist` exited 0. The packaged 1.1.1 executable passed all 9 offline desktop scenarios; the live AI scenario remained skipped. Package inspection confirmed version 1.1.1 and no bundled `.env` files.

Installer: `release/Obo Setup 1.1.1.exe` (259,497,487 bytes). SHA-256: `06ae9013724cc99e86441c9463e3e0e6dc9f19f2a6c44c0d92f105278160db72`. Previous installers are retained, with all checksums in `release/SHA256SUMS.txt`. Installer remains unsigned; the packaged executable was tested, not the interactive installation wizard.

Final screenshot is preserved at `docs/design/selection-compact.png`.
