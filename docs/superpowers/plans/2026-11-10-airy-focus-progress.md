# Execution ledger — 2026-11-10-airy-focus.md

Authorization: user selected Airy Focus and requested its application-wide implementation; proceed inline without another design selection or approval.

Ruling: no Git repository exists; execute directly in E:/Project/Obo. Preserve the prior reference artifacts. Replacing DESIGN.md is explicitly authorized by the selected new design system.

Pre-flight: shared design-system tokens feed main.tsx and Reader.tsx; App.tsx and CSS own shell/layout only. OboApi and backend persistence are unchanged. Existing sidebar-specific tests need deliberate navigation updates.

Task 1: complete — new top-navigation regression failed against the prior build, then passed after the toolbar/contents implementation. Plus Jakarta Sans bundled, shared light/dark tokens installed, and all surface CSS replaced.

Task 2: complete — source build and 22 unit tests pass; 5 desktop scenarios pass, 1 live API scenario intentionally skipped. Real source validation and persistence are exercised through a deterministic external-fetch fixture for AI UI states. Tests cover compact windows, keyboard and outside dismissal, library filtering, settings, history, theme, typography and existing dictionary/EPUB restore workflows.

Final review: independent Impeccable reviewer found the selected style coherently translated. Mechanical detector returned zero findings. Automatic comp-diff reports overall drift 0.6606 and palette match 0.935; reviewer identified dynamic content/positions and initially collapsed contents as acceptable adaptations rather than missing features.

Final fix: theme-only changes had moved the chapter heading 48px; new failing regression proved the jump. Preserving scroll for palette-only updates makes the regression pass with <3px difference. Typography layout changes still restore the source locator.

Ruling: the generated mockup establishes visual style rather than fixed demo text or a new feature contract. Preserve real EPUB paragraphs, persisted adjustable 22px reading default, source-based selection, actual AI output and a working compact overlay. Cost: content wrapping and panel text do not match the synthetic mockup pixel for pixel.

Ruling: release as 1.1.0 to distinguish the new interface and retain the original 1.0.0 installer. Cost: installed users see the new release version; no storage schema migration is required.

Task 3: complete — canonical documentation and final Windows packaging/packaged tests.

Final evidence: independent verdict pass scored both material fixes resolved (theme-position preservation and canonical Airy Focus documentation). Windows1.1.0 installer built; packaged5/5 offline scenarios pass, live scenario skipped;22/22 unit tests pass. Package excludes .env and includes both bundled font families, licenses and SQLite. SHA256 and artifact links are recorded in docs/verification-airy-focus.md. No deferred review findings remain within the scored fix list.
