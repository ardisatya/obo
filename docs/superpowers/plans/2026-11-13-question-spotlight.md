# Question Spotlight Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Apply the selected Question Spotlight mockup to vocabulary practice.
**Architecture:** Add an opt-in presentation to shared LearnPractice. Lexicon supplies the vocabulary-only context/return action and removes duplicate chrome. Grading/state remain in existing controllers. Dedicated scoped CSS owns the composition.
**Tech Stack:** React, TypeScript, Electron, Playwright, existing Airy Focus CSS variables.
**Spec:** `docs/superpowers/specs/2026-11-13-question-spotlight-design.md`.

## Global constraints

No Git repository; compare `.local/question-spotlight-baseline` instead of branches/commits. Preserve original curriculum/questions, immutable snapshots, explicit import, API/schema, FSRS and main-process credentials. Grammar/Kanji unchanged. Reuse `src/design-system.ts` tokens and offline fonts. Mockup approval is already supplied by the user; no further approval gate.

## Task1: implement and verify the complete vocabulary practice presentation

- [x] Record selected mockup approval, source baseline and measured semantic comp regions.
- [x] Add `tests/e2e/question-spotlight.spec.ts`: initial/submitted state, safe feedback, keyboard answers, read-only Previous, saved restart/Settings/track behavior, full completion/retake/import, failed submit recovery and long compact content; run a targeted assertion and observe RED.
- [x] Extend `src/LearnPractice.tsx` with an optional spotlight configuration (context, exit, heading ref). Add `src/question-spotlight.css`; integrate only vocabulary in `src/Lexicon.tsx`. Keep default layout and callbacks intact. Expected: meaningful new tests pass and all incumbent practice tests remain valid.
- [x] Inspect actual1536-light,1366-light and760-dark captures, including feedback/footer and completion. Fix observed material issues in one batch, confirm once. Run the design detector once.
- [x] Update PRODUCT.md, DESIGN.md, `.impeccable/design.json`, README and mockup documentation without changing shared foundation tokens.
- [x] Run `npm test`, `npm run build`, `npm run test:e2e`; expected exit0 for each, with only the existing opt-in live API skip.
- [x] Obtain one fresh read-only final review of source diff and captures (executing-plans requirement), resolve material findings with regression evidence, record validation.

## Review focus

- Historical individual practices and completed snapshots use real2-question counts and titles without fabricated session metadata.
- Late/failed submissions keep the existing question and cannot show unsaved feedback or allow duplicate mutation.
- Settings/track changes retain current question; restart follows the existing first-unanswered snapshot rule.
- Long Indonesian/Japanese text, compact dark windows and completion controls remain reachable without horizontal overflow.
- Shared LearnPractice defaults preserve Kanji and Grammar markup, navigation and grading behavior.

Final review: ship after correcting capture evidence; no material code or visual fixes. Full111 desktop tests and117 unit tests pass, build exit0; targeted recapture4 pass.
Final: minor (deferred): prompt weight/wrapping differs modestly from generated comp; footer labels and answer-letter circles are smaller. Preserve existing component/font tokens in this scoped pass.
Final: Ruling: no independent delayed-response/screen-reader experiment — existing submission machinery and focus callbacks are unchanged and inspected against baseline; failure/retry, keyboard, Settings/restart and full suites passed. Cost if wrong: a specialized assistive-technology or delayed-response issue could remain undetected.
Final: Ruling: main-process grading/schema internals outside changed-source review — no backend changes; existing full unit/desktop suites validate the reused behavior. Cost if wrong: an unrelated pre-existing backend defect would not be found by the fresh UI source review.
Final: Ruling:1440 automatic region omissions are alignment false positives — fresh reviewer inspected paired crops and complete frame and found every named region present. Automatic responsive phase remains open/unforced; manual responsiveness and native minimum checks pass. Cost if wrong: an unobserved cross-width visual mismatch could remain.
