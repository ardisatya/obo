# Airy Focus Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Apply the selected Airy Focus mockup as Obo's main design system across every existing surface.

**Architecture:** Shared typed tokens style both React chrome and the sandboxed EPUB iframe. Replace the permanent sidebar with top navigation and a contents dropdown. Keep the existing main-process APIs, persistence and reader locator model.

**Tech Stack:** Electron, React, TypeScript, CSS, bundled Fontsource fonts, Playwright, Vitest.

**Spec:** docs/superpowers/specs/2026-11-10-airy-focus-design.md

## Global Constraints

- Use the chosen mockup, Plus Jakarta Sans UI, Noto Serif JP reading, charcoal actions, mint/sky accents and rounded floating surfaces.
- Preserve all existing features and user preferences. Do not print, embed, or copy .env.
- No Git repository exists. Work in the authorized workspace; no worktree, commit, or merge is possible.
- Existing typography/theme controls and source locators remain supported. Bundle fonts for offline use.

## Review Focus

- Contents/chapter navigation and Escape/outside-click behavior after removing the permanent sidebar.
- 800x700 compact windows with a learning overlay and long Japanese chapter titles.
- Real iframe typography/theme changes preserving reading anchors.
- AI explanation/history/error surfaces with long Indonesian and Japanese text.
- Packaged app loading new fonts, shared theme, and existing resources without leaking .env.

### Task 1: Shell, typography and tokens

**Files:** src/design-system.ts (new), src/main.tsx, src/App.tsx, src/style.css, package.json/lock.
**Interfaces:** Produces shared theme token maps and designSystemCss; existing OboApi remains unchanged.

- [x] Add a desktop regression test that opens the sample, finds top application navigation, and opens/closes the initially collapsed chapter menu, including Escape and chapter choice.
- [x] Run it against the old build and observe the missing top-navigation failure.
- [x] Bundle Plus Jakarta Sans, create shared tokens, implement top toolbar/dropdowns and floating content composition.
- [x] Replace the previous styles for library, forms, settings, vocabulary and learning states with the shared system.

### Task 2: Reader and complete interaction checks

**Files:** src/Reader.tsx, tests/e2e/reader.spec.ts, tests/e2e/airy-focus.spec.ts (new), resources/FONT-LICENSE.txt/ATTRIBUTION.md.
**Interfaces:** Consumes shared tokens; retains Props, TextAction and OboApi signatures.

- [x] Update reader stylesheet and footer to use the new theme, font hierarchy and capsule navigation. Keep source selection and restoration logic.
- [x] Adjust existing desktop tests for the intentional dropdown navigation and new shared dark palette.
- [x] Test dropdown keyboard/outside dismissal, settings focus, library filtering, reader theme and typography, explanation/history rendering, compact viewport layout and overflow.
- [x] Run `npm test`, `npm run build`, `npm run test:e2e`; expect all offline scenarios to pass and the live API test to remain opt-in.
- [x] Capture actual library, reader, dictionary, explanation, settings, and compact/dark states; inspect them together against the selected mockup and fix material gaps in one batch.

### Task 3: Record and package

**Files:** DESIGN.md, .impeccable/design.json, docs/verification.md, docs/implementation.md, README.md, release/.

- [x] Run the design detector once, resolve concrete findings, and obtain a fresh read-only finish review with screenshots and selected mockup.
- [x] Record actual tokens and components in the new DESIGN.md and sidecar; user authorization supersedes the previous system.
- [x] Build with `npm run dist`, run the packaged offline tests, inspect font/resources and .env exclusion, and generate installer checksum.
- [x] Record final evidence and link the installer and design-system docs for the user.
