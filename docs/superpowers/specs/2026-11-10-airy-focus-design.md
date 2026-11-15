# Obo — Airy Focus

The user selected `docs/mockups/v2/02-airy-focus-v2.png` and explicitly authorized making its typography, fonts, style, and palette the application-wide design system. This replaces the previous ivory/moss editorial system. The raster mockup is the visual reference; functional content continues to follow PRODUCT.md.

Use bundled Plus Jakarta Sans (400, 500, 600, 700, 800) for all UI and Noto Serif JP (400, 500) for Japanese reading and quotations. UI uses a fixed 12/13/14/16/20/24/32px scale; the wordmark is lowercase, 800 weight, 36px. Reading preferences remain adjustable, default 22px and line height 2.

Implementation palette interpreted from the mockup: cool canvas #F3F5F7, white surfaces #FFFFFF, charcoal #202124, secondary text #5F6873, subtle surface #F2F4F6, mint #D9F8EB, mint ink #246B52, sky #DDEEFF. Accessible focus uses #24765A. Dark mode uses the same geometry with canvas #171C22, surfaces #232A32, warm-white text #F0F4F7, mint selection #244C41. Exact tokens live in src/design-system.ts and are consumed by the outer UI and the scriptless book iframe.

The app shell has cool sky/mint background accents, one inset white top toolbar, a large rounded reader canvas, and a separate learning panel offset vertically. Contents are a dropdown, closed by default; library navigation, typography, theme, learning toggle, and settings are available from the top toolbar. The reader footer contains a charcoal capsule chapter pager and a mint save-state chip. Library, empty/search states, settings, dictionaries, vocabulary popup, AI loading/error/history and dialogs all share this language. No new learning features, API behavior, or storage changes.

Panel corners 32px, toolbar 24px, dialogs/popovers 20–24px, inputs 14px, action capsules 999px. Separate regions with 20–24px gutters, not full-height dividing walls. UI heading typography replaces Georgia. Gentle downward ambient shadows define elevation; surface borders remain subtle. Motion is 180–220ms and respects reduced motion.

At desktop widths >=1200px, the learning panel sits beside the reader. Below 1200px it becomes an overlay with explicit close. The supported desktop window minimum remains 760px; at this size the title contracts and compact controls remain reachable. Contents and typography overlays must be dismissible by Escape and outside pointer interaction, keyboard usable, and unclipped. Font files are bundled; reading remains fully offline.

Acceptance: existing reading/import/dictionary/history/restore workflows keep working; new dropdown navigation works; live source positions and dark iframe colors remain correct; screenshots at 1460x980 and 800x700 show no clipping or horizontal document overflow. An actual AI explanation UI is reviewed using a deterministic local test fixture, without live billing for this visual-only change. Build the final Windows installer so the user can run the new design.
