// Hearth & Ledger — hand-in program (Node 22+, standard library only).
//
// The budget site lives in app/ beside this file: plain static HTML, CSS and
// ES modules, no build step, no network requests, nothing loaded from
// anywhere but its own folder. This program is the hand-in: it mirrors app/
// and screenshots/ into the output directory and writes dossier.json there —
// the summary the judge reads, covering the screenshots, the first load's
// files and bytes, and the source — through the vendored make.fun library.
// vendor/makefun-frontend.ts is copied from the kit unchanged, because the
// scorer requires dossier.json to be byte for byte what its own copy writes.
//
// Try it locally with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const dest = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const appSrc = join(root, 'app');
const shotsSrc = join(root, 'screenshots');

function isImage(name) {
  return ['.png', '.jpg', '.jpeg'].includes(extname(name).toLowerCase());
}

function walkCount(dir) {
  let files = 0;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    files += statSync(full).isDirectory() ? walkCount(full) : 1;
  }
  return files;
}

function abort(reason) {
  console.error(`hearth-and-ledger: refusing to hand in — ${reason}`);
  process.exit(1);
}

// Guardrails before anything is copied, so a broken hand-in never ships:
// the site must open at app/index.html, and screenshots/ must hold at least
// three real renders of the site (the cover plus two more views).
if (!existsSync(join(appSrc, 'index.html'))) abort('app/index.html is missing');
const shots = existsSync(shotsSrc) ? readdirSync(shotsSrc).filter(isImage) : [];
if (shots.length < 3) abort(`screenshots/ holds ${shots.length} renders, need at least 3`);

mkdirSync(dest, { recursive: true });
cpSync(appSrc, join(dest, 'app'), { recursive: true });
mkdirSync(join(dest, 'screenshots'), { recursive: true });
cpSync(shotsSrc, join(dest, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes
// the bytes; the rest refuse an entry the scorer would refuse — more than 4
// screenshots, one over 256 KiB, more than 993 files and directories in
// app/, or 16 MiB of app files.
const dossier = buildDossier(dest, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(dest, 'dossier.json'), dossier);

const handedIn = walkCount(join(dest, 'app'));
console.log(`hearth-and-ledger: handed in ${handedIn} app files and ${shots.length} screenshots (${shots.join(', ')}) to ${dest}`);
