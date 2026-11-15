# Focus Switch and EPUB display name

User selected option 2 in `docs/mockups/empty-library-navigation/02-focus-switch.png` and requested implementation plus a display-name choice during EPUB import. This is the approved visual direction; proceed within the existing Electron/React app and Airy Focus system.

Empty library: centered book mark, “Mulai dari satu halaman.”, brief supporting copy, a single rounded drop target with “Pilih file EPUB” and the existing sample link. No empty search or duplicate import CTA. Populated Library Index stays intact.

Navigation: centered segmented Perpustakaan/Hafalan group, surface-colored active segment and subdued track. Perpustakaan body navigates directly; a separate accessible chevron opens the existing library actions. Keep existing Menu perpustakaan accessible name on the chevron. Hafalan remains available without EPUB. On reader screens retain the current book label and reader actions without overlap; use responsive grid placement.

Import: choosing or dropping a real EPUB parses a preview then opens a focused Airy dialog, “Buka EPUB”, with filename/original title and editable “Nama tampilan”. Default to metadata title (bounded to 200 Unicode code points). Trim names; reject blank, control characters and more than 200 code points in both UI and main process. Confirm “Simpan & buka” persists this title as the local book label. EPUB bytes, chapters and hash identity remain unchanged. Cancel/Escape/backdrop discards the pending import without adding a book. Existing duplicate opens the saved book without overwriting its label/progress. Bundled sample reading is a quick start and keeps its direct import behavior.

Approach: two-phase in-process import service with a single bounded pending import; typed preview/confirm/cancel IPC, shared validation, existing Book.title used for the selected display label (no unnecessary migration). Preserve immediate importBook for the bundled sample and existing programmatic callers. Reuse StudyDialog keyboard/focus handling. Protect against overlapping imports and submit/close races.

Scope: no global sidebar, new fonts/colors, remote upload or EPUB rewriting. This is an Operate surface. Verification includes cancel, invalid names, duplicates, persistence, original bytes, sample flow, theme and desktop minimum 760×620. Build/package the next local release following the existing delivery pattern.
