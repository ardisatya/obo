# Focus Switch Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans to implement task-by-task.

**Goal:** Implement selected Focus Switch landing/navigation and choose an EPUB display name at import.
**Architecture:** Shared name validation, main-process staged import service, typed IPC and a reused accessible dialog; focused CSS extends existing tokens.
**Tech Stack:** Electron, React, TypeScript, SQLite, Vitest, Playwright.
**Spec:** `docs/superpowers/specs/2026-11-10-focus-switch-design.md`

## Constraints and review focus

Airy Focus remains normative; original files and hash identity are preserved. No Git repository exists. Test cancellation, unicode and whitespace names, retry after failure, duplicate import after rename, narrow reader controls and persisted labels.

### Task 1 — import contract
- [x] Add failing service tests: prepare has no book, cancel has no file, named commit persists and preserves bytes, duplicate preserves saved name/progress, invalid name retains pending preview, overlapping prepare rejected.
- [x] Implement `EpubImports.prepare(filename)`, `.confirm(token,name)`, `.cancel(token)` in `electron/epub-imports.ts` and `displayName()` in `src/book-name.ts`.
- [x] Wire typed prepareImport/confirmImport/cancelImport through shared, preload and main, preserving programmatic importBook compatibility.
- [x] Run relevant tests to green.

### Task 2 — Focus Switch and naming UI
- [x] Implement empty landing in Library and segmented navigation in Workspace with responsive token-based CSS.
- [x] Add ImportBookDialog using StudyDialog; wire chooser/drop to preview and confirmation, keep sample immediate. Freeze background with inert while dialog is open; prevent overlapping import and double commit.
- [x] Add desktop coverage for empty landing, both destinations, dropdown, named import/cancel, persistence and compact/dark layouts.

### Task 3 — verify and deliver
- [x] Run unit tests, build, desktop suite; inspect desktop, compact and dark captures in one round, fix material defects once.
- [x] Obtain independent finish review and documentation handoff required by Impeccable.
- [x] Update product/docs/version and create local installer, verifying checksum and packaged smoke test.

## Execution ledger

Ruling: user explicitly selected the prepared mockup and requested implementation; no duplicate concept/approval round. Filename/title preview and a 200-code-point limit are implementation defaults, with user-facing validation. Original metadata remains in the untouched EPUB. Sample quick-start is not a user-file upload.

Completed: 70 unit tests pass; full source desktop suite 50 pass/1 live skip after reload ownership fix; six feature cases pass again after menu-invoker focus fix. Full visual review accepted the surface, and the single keyboard fix was scored resolved/ship. Documentation handoff preserved the global system and recorded extensions through existing spec/brief. `npm run dist` passed for 1.2.7; final packaged full suite also passed **50 tests, one opt-in live-AI skip**. Installer and SHA-256 verified; no work remains in this plan.

Ruling: pending import belongs to the current renderer generation; navigation/crash invalidates its token and late parse/chooser results. A commit already explicitly confirmed can finish. Evidence: RED/GREEN delayed-parse unit test and real renderer reload test.

Ruling: capture theme state is awaited explicitly before screenshots. Earlier mislabeled captures were replaced and received a full fresh review. Existing Library Index build-phase state is pre-existing and left intact; no automated pixel gate claim.
