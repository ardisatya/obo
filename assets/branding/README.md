# Page Loop — Obo application icon

Approved by the user from option 1: `docs/mockups/app-icons/01-page-loop.png`. Original generated using built-in Imagegen; exact creative prompt and style reference are recorded in `docs/mockups/app-icons/prompts.json`. No new generation or redesign occurred at implementation.

`page-loop-master.png` is a byte-identical copy of the selected PNG. `page-loop-sizes/*.png` and `resources/obo.ico` are deterministic size/format exports using `npm run icon:export` (Windows System.Drawing). ICO contains 16/20/24/32/40/48/64/96/128/256px RGBA PNG frames; `public/obo.png` is the matching 32px favicon. Transparent outer margins and artwork proportions remain intact. These are exported raster assets, not a claim of newly authored vectors or exact sampled palette values.

Windows uses the ICO for the BrowserWindow and application executable; NSIS uses it for installer, uninstaller and header. Resource editing is enabled while code signing stays disabled through `win.signExecutable: false`. Stable app ID remains `id.obo.reader`. The existing obo text wordmark, reading interface and shared Airy Focus tokens are unchanged.
