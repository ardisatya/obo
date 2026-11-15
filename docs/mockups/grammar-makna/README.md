# Grammar Makna page alternatives

Proposal only. Application code, curriculum, version, and the shared design system remain unchanged.

These options follow the user's preference for the original guided lesson preview, with the accepted **Isi materi** menu: Makna, Pola, Contoh, Penggunaan, Perbandingan, Latihan, Ringkasan.

1. **Guided Flow** — vertical goal → situation → example/translation → interpretation. Closest to the preferred original preview. Recommended for a consistent default across N5.
2. **Context Workspace** — goal above a split composition; situation/example on the left, specific interpretation/function on the right. Stacks on compact widths.
3. **Reading Notes** — continuous situational prose and an open quotation; a small learning-goal margin note at wide widths, moved above the prose on compact widths.

All use the same sample grammar and function, one labelled goal, optional furigana, and a collapsible nuance note. No formation preview, detached target sentence or separate focus sentence. The footer and global/menu destinations are static composition samples; furigana, nuance disclosure and the design carousel are interactive. Hosts that expose Tweak also offer an optional Japanese example-size inspection slider. No actions change real progress.

Palette values and type stacks mirror `src/design-system.ts`. Preview fonts use an allowed static Google Fonts stylesheet; the actual application continues using bundled offline fonts.

Preview: `.impeccable/review/grammar-makna-preview.html`. Nine captures: `.impeccable/review/grammar-makna-{1|2|3}-{desktop|compact|dark}.png`.

Generate the wrapper with the Visualize render script, then run `node docs/mockups/grammar-makna/check-options.mjs`.
