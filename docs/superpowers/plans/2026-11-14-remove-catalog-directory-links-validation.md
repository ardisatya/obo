# Remove catalog directory links

User requested removal of Lihat seluruh 40 kata from the vocabulary catalog and Lihat daftar kanji from the Kanji catalog. Both controls and their unused local directory state/branches/handlers/imports were removed, along with unused action CSS. No replacement action or reserved layout gap was added. Actual previews, session entry, direct reference-only lists, material/completed-practice Hafalan import and stored sessions remain.

Existing desktop scenarios were updated to navigate sessions/materials rather than click the removed shortcuts. No new test suite was added for this small reversible UI change. PRODUCT.md, DESIGN.md and the sidecar record the user refinement; original PNG provenance remains intact.

- `npm run build:local`: passed, including draft course compilation, offline tokenizer, TypeScript, Vite and Electron. Existing large-chunk warning remains. Evidence: `.local/remove-catalog-links-build.log`.
- Focused desktop scenarios: 27 passed. Evidence: `.local/remove-catalog-links-focused.log`.
- `npm test`: 118 passed; 2 existing grammar Kana tests still fail. Evidence: `.local/remove-catalog-links-unit.log`.
- `npm run build`: still blocked by the existing grammar exact-source editorial approval mismatch. Evidence: `.local/remove-catalog-links-release.log`.
- Mechanical design detector: no findings. Evidence: `.local/remove-catalog-links-detect.json`.
- Independent read-only code review: no concrete issues found.
- `npm run test:e2e`: 132 passed, 1 opt-in live API test skipped, 0 failed (3.9 minutes). Evidence: `.local/remove-catalog-links-e2e.log`.

Actual all-unit Unit02 vocabulary/Kanji screenshots were inspected after the removal; both catalogs retain their approved layout with no directory buttons. Shared tokens/fonts, source content, credentials, APIs, grading and FSRS were unchanged. No Git repository exists in this workspace.
