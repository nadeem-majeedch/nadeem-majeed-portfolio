#!/usr/bin/env node
/**
 * package.mjs — assembles the public deployment package in docs/.
 *
 * Only files a visitor needs are copied. Build tooling, content sources,
 * internal reports, the parent JSON inputs and the original CV PDF are kept
 * out. GitHub Pages serves docs/ from the main branch.
 *
 * Run after the build:  node build.mjs && node package.mjs
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

import { PUBLISH, BASE_URL } from './content/site.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, 'docs');

if (existsSync(OUT)) rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const pagesRoot = readdirSync(ROOT).filter((f) => f.endsWith('.html'));
const pagesAcademic = readdirSync(join(ROOT, 'academic')).filter((f) => f.endsWith('.html'));
const pagesEmbed = readdirSync(join(ROOT, 'embed')).filter((f) => f.endsWith('.html'));

const copies = [
  ...pagesRoot.map((f) => [f, f]),
  ...pagesAcademic.map((f) => [join('academic', f), join('academic', f)]),
  ...pagesEmbed.map((f) => [join('embed', f), join('embed', f)]),
  ['sitemap.xml', 'sitemap.xml'],
  ['robots.txt', 'robots.txt'],
  ...['styles.css', 'multipage.css', 'site.js', 'favicon.svg', 'monogram.svg'].map((f) => [
    join('assets', f),
    join('assets', f)
  ])
];

if (PUBLISH.cv) copies.push([join('assets', 'Nadeem-Majeed-CV.pdf'), join('assets', 'Nadeem-Majeed-CV.pdf')]);

let bytes = 0;
const made = new Set();
for (const [from, to] of copies) {
  const dest = join(OUT, to);
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(join(ROOT, from), dest);
  made.add(to);
  bytes += readFileSync(dest).byteLength;
}

// No Jekyll processing: keeps file names and directories exactly as built.
writeFileSync(join(OUT, '.nojekyll'), '');

console.log('Deployment package: docs/');
console.log(`  base URL      : ${BASE_URL}`);
console.log(`  pages         : ${pagesRoot.length}`);
console.log(`  academic pages: ${pagesAcademic.length}`);
console.log(`  widgets       : ${pagesEmbed.length}`);
console.log(`  CV PDF        : ${PUBLISH.cv ? 'included' : 'withheld'}`);
console.log(`  mobile number : ${PUBLISH.mobile ? 'published' : 'withheld'}`);
console.log(`  files         : ${made.size + 1}`);
console.log(`  bytes         : ${(bytes / 1024).toFixed(1)} KB`);
