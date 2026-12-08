import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export async function prepareLearnTokenizer() {
  const destDir = path.resolve('public/learn-tokenizer');
  await fs.mkdir(destDir, { recursive: true });
  const sentinel = path.join(destDir, 'base.dat.gz');
  if (fsSync.existsSync(sentinel)) {
    return destDir;
  }
  const srcDir = path.resolve('node_modules/kuromoji/dict');
  if (fsSync.existsSync(srcDir)) {
    const entries = await fs.readdir(srcDir);
    await Promise.all(
      entries
        .filter((name) => name.endsWith('.dat.gz'))
        .map((name) => fs.copyFile(path.join(srcDir, name), path.join(destDir, name)))
    );
  }
  return destDir;
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  await prepareLearnTokenizer();
}
