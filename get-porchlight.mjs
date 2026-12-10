// Puts Porchlight's code in porchlight/, from the release named in package.json. Do not edit porchlight/: it is replaced.
// To update, change the release address in package.json (the editor does this for you).
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, rmSync } from 'node:fs';
import path from 'node:path';

const here = import.meta.dirname;
const from = path.join(here, 'node_modules/porchlight/porchlight');
if (!existsSync(from)) {
  console.error('Porchlight is not downloaded yet. Run "npm install" first.');
  process.exit(1);
}
const to = path.join(here, 'porchlight');
rmSync(to, { recursive: true, force: true });
cpSync(from, to, { recursive: true });
// The content guide describes this site, so it is written from this site's settings.
execFileSync(process.execPath, [path.join(to, 'scripts/content-contract.mjs')], { cwd: here, stdio: 'ignore' });
