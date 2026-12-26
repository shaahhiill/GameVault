/**
 * On Windows, Next.js 16 writes link-prefetch files as `__next.games/__PAGE__.txt`
 * where the browser asks for `__next.games.__PAGE__.txt`. This moves them.
 * Does nothing on Linux or macOS. Remove it once Next.js fixes the export.
 */
import {readdir, rename, rm} from 'node:fs/promises';
import {join, sep} from 'node:path';

const entries = await readdir('out', {recursive: true, withFileTypes: true});
const folders = entries.filter((entry) => entry.isDirectory() && entry.name.startsWith('__next.')).map((entry) => join(entry.parentPath, entry.name));

let moved = 0;
for (const folder of folders) {
  for (const file of await readdir(folder, {recursive: true, withFileTypes: true})) {
    if (!file.isFile()) continue;
    const inner = join(file.parentPath, file.name).slice(folder.length + 1);
    await rename(join(folder, inner), `${folder}.${inner.split(sep).join('.')}`);
    moved += 1;
  }
  await rm(folder, {recursive: true});
}
if (moved > 0) console.log(`Renamed ${moved} prefetch files`);
