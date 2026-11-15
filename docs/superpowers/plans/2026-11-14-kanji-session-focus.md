# Kanji Session Focus Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans inline. Track work below; the workspace has no Git repository, so no branch/commit steps apply.

**Goal:** Implement the user-selected Kanji Session Focus catalog.
**Architecture:** Add KanjiHome beside VocabularyHome and route Kanji unit views through it. Keep previews local and reuse existing explicit entry/import callbacks and bundled stroke paths.
**Tech Stack:** React, TypeScript, semantic token CSS, Playwright Electron, Vitest.
**Spec:** `docs/superpowers/specs/2026-11-14-kanji-session-focus-design.md`

## Global constraints

Use Airy Focus tokens and offline fonts. Preserve actual progress, immutable practice snapshots and all 20 units. No new API or authored content. No Git repository exists.

## Review focus

Read-only previews must not change state. Completed sessions must not create retakes. Pending navigation must keep its selector and ignore old failures. Directory import/reference behavior must stay intact. Compact light/dark windows must scroll without clipping.

## Task 1: Catalog and integration

- [x] Add and run a failing Electron scenario for the new catalog: five preview rows, exact example pairing, keyboard preview, unchanged progress/position, Settings restoration and explicit directory access.
- [x] Create `src/KanjiHome.tsx` and `src/kanji-home.css`; integrate in `src/Lexicon.tsx` with safe unit loading and existing session callbacks.
- [x] Update existing Kanji homepage navigation tests to use the selector/directory.
- [x] Verify session start/resume, completed-session reopening, English references and stale-request recovery.

## Task 2: Documentation and validation

- [x] Update PRODUCT.md, DESIGN.md and .impeccable/design.json with the surface contract; retain shared foundations.
- [x] Run npm test, npm run build and npm run test:e2e; inspect desktop and compact light/dark captures, then run the mechanical design detector.
- [x] Record results and review the final change for regressions.

Validation results and existing grammar blockers are recorded in `2026-11-14-kanji-session-focus-validation.md`. No remaining catalog-specific defects were found.
