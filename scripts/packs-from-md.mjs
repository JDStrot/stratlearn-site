// Turns src/data/course-packs-full-list.md (from the LMS project) into src/data/course-packs.json.
// Run: npm run packs   (after replacing the .md with a new export from the LMS)
// Each "## Pack" has a one-line description, "Sample course: **Title** (samples/file.html)",
// and "### Path (N)" headings with "- Course" lines. New sample files go in public/samples/.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const src = new URL('../src/data/course-packs-full-list.md', import.meta.url);
const out = new URL('../src/data/course-packs.json', import.meta.url);
const lines = readFileSync(src, 'utf8').split('\n');
const packs = [];
let pack = null, path = null;
const slug = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

for (const l of lines) {
  let m;
  if (l.startsWith('## ')) { pack = { slug: slug(l.slice(3)), name: l.slice(3).trim(), blurb: '', sample: null, paths: [] }; packs.push(pack); path = null; continue; }
  if (!pack) continue;
  if ((m = l.match(/^### (.+?) \((\d+)\)\s*$/))) { path = { name: m[1], courses: [], expected: +m[2] }; pack.paths.push(path); continue; }
  if ((m = l.match(/^Sample course: \*\*(.+?)\*\* \(samples\/(.+?)\.html\)/))) { pack.sample = { title: m[1], href: `/samples/${m[2]}` }; continue; }
  if (l.startsWith('- ') && path) { path.courses.push(l.slice(2).trim()); continue; }
  if (l.trim() && !path && !pack.blurb) pack.blurb = l.trim();
}

let problems = 0;
for (const p of packs) {
  if (!p.sample) { console.warn(`No sample course for ${p.name}`); problems++; }
  else if (!existsSync(new URL(`../public${p.sample.href}.html`, import.meta.url))) { console.warn(`Missing file public${p.sample.href}.html`); problems++; }
  for (const x of p.paths) {
    if (x.courses.length !== x.expected) { console.warn(`${p.name} / ${x.name}: ${x.courses.length} listed, heading says ${x.expected}`); problems++; }
    delete x.expected;
  }
}
const unique = new Set(packs.flatMap((p) => p.paths.flatMap((x) => x.courses))).size;
writeFileSync(out, JSON.stringify(packs, null, 1) + '\n');
console.log(`${packs.length} packs, ${unique} unique courses -> src/data/course-packs.json${problems ? ` (${problems} warnings)` : ''}`);
