# Obo project guidance

Read PRODUCT.md and DESIGN.md before changing the UI. Airy Focus is the user-approved application-wide design system; its reference is docs/mockups/v2/02-airy-focus-v2.png.

- Reuse shared tokens from src/design-system.ts for colors, fonts, typography, shapes and spacing. Both application chrome and the EPUB iframe follow these tokens.
- UI uses bundled Plus Jakarta Sans. Japanese reading and quotations use bundled Noto Serif JP. Keep fonts available offline.
- Preserve the floating toolbar, rounded surfaces, charcoal actions and mint/sky palette. Apply the same component language to new pages, empty/error/loading states, dialogs and overlays.
- Respect persisted reading preferences, source locators, EPUB sanitization and explicit-only AI requests. Keep credentials in the Electron main process; never print or bundle .env files.
- Update DESIGN.md and .impeccable/design.json when intentionally changing the shared system.
- Verify relevant changes with npm test, npm run build, and npm run test:e2e. Desktop tests use temporary data; live API tests are opt-in.

The workspace uses Git. Check the actual repository, branch and commit state before reporting it; do not invent status.
