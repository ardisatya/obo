# Settings scroll clipping correction

User screenshot shows appearance controls clipped immediately below the fixed settings heading and asks to prevent clipping of Tampilan and Penyimpanan & atribusi while scrolling. Existing Calm Overview uses a fixed header/footer with only `.calm-scroll` scrolling, leaving an unnecessarily short inner viewport.

Implementation choice: one vertical scroll owner on the whole settings card; header, groups, attribution and footer stay in normal flow. Preserve the global floating toolbar, existing layout hierarchy and shared Airy Focus tokens. Add scroll padding/gutter and adequate end spacing; retain wrapping and keyboard access. Escape and global destinations still navigate out. No new save behavior or API calls.

- [x] Reproduce the nested-scroll limitation on a compact window using a real wheel over the heading; verify complete appearance controls and expanded final attribution at the scroll endpoints.
- [x] Move scrolling to `.calm-settings`, remove inner clipping/flex shrinking, preserve desktop/compact padding and focus rings. Use package version in footer rather than stale 1.2.6 text.
- [x] Adapt prior settings tests from fixed-header assumptions to unified page scrolling; verify light/dark, long paths, expanded licenses and unchanged settings persistence.
- [x] Run unit/build/full desktop checks, perform bounded visual review and documentation handoff, and create/verify Obo 1.2.10 installer and relevant packaged checks.

No Git repository. Test data is temporary. Do not read or output credentials. This changes one surface's scroll behavior, not global theme primitives.

Completed: 71 unit tests; build/dist; 59 source desktop tests/one opt-in live-AI skip; nine final packaged settings tests passed. Eight final theme/viewport endpoint captures accepted by fresh finish reviewer, disposition ship/no material fixes. Documentation handoff updated only the local Calm Overview rule in DESIGN.md and extensions.calmSettings while preserving shared tokens. Installer 1.2.10 and SHA-256 recorded in docs/verification-settings-scroll.md and release/SHA256SUMS.txt. No pending work.
