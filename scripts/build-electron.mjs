import { build } from 'esbuild';
import path from 'node:path';

const releaseDirectory=process.env.OBO_RELEASE_BUILD_DIR;
await build({ entryPoints: ['electron/main.ts', 'electron/preload.ts', 'electron/worker.ts', 'electron/optimizer-worker.ts'], bundle: true, platform: 'node', target: 'node24', format: 'cjs', outdir: releaseDirectory?path.join(releaseDirectory,'dist-electron'):'dist-electron', outExtension: { '.js': '.cjs' }, external: ['electron', 'better-sqlite3', '@open-spaced-repetition/binding'], define:{__OBO_SPEAKING__:JSON.stringify(!releaseDirectory)}, minifySyntax: Boolean(releaseDirectory), sourcemap: !releaseDirectory });
