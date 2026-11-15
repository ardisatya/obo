# Page Loop application icon implementation

User selected `docs/mockups/app-icons/01-page-loop.png` and requested application. Preserve this exact artwork and alpha; export sizes/format only, with no redesign or image-generation pass.

- [x] Export a byte-identical source master plus transparent PNG sizes and a Windows ICO containing 16, 20, 24, 32, 40, 48, 64, 96, 128 and 256px PNG frames. Keep a reproducible Windows export script.
- [x] Apply the ICO to BrowserWindow, Windows EXE and NSIS installer/uninstaller; set the stable app user model ID. Enable executable resource editing while leaving signing disabled. Add the matching local favicon. Preserve the obo UI wordmark and all shared Airy Focus primitives.
- [x] Bump local release to 1.2.8, document selected asset/provenance, run unit/build/desktop checks, and package the installer.
- [x] Inspect frame dimensions/alpha and actual embedded EXE/installer icons; verify packaged desktop behavior and checksum before delivery.

No Git repository exists. This is an approved asset/packaging change, not a new interface concept or global token change. No new API calls, dependencies or credential access are needed. Use temporary data for desktop checks.

Completed: byte-identical master, ten valid transparent ICO frames, branded Windows executable/installer/native window and offline favicon verified. Extracted EXE/installer/window icons match the 32px export at every ARGB pixel. Unit suite 70 passed; build/dist passed; source and packaged desktop suites each 50 passed/1 opt-in live-AI skip. Installer SHA-256 recorded in release/SHA256SUMS.txt and docs/verification-page-loop.md. No pending implementation work.
