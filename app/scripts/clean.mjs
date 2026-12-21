import { rmSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../..');

for (const name of ['assets', 'favicon.svg']) {
  rmSync(path.join(root, name), { recursive: true, force: true });
}
