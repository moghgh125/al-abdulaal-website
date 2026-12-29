// Builds the inner pages of Home B into pages/ and en/pages/.  Run: node src/b/build.mjs  (the home page: node src/build.mjs)
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import shell from './shell.mjs'; import parts from './parts.mjs'; import cv from './pages-cv.mjs'; import forms from './pages-forms.mjs'; import info from './pages-info.mjs';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
let n = 0;
for (const [l, dir, a] of [['ar', 'pages', '../'], ['en', 'en/pages', '../../']]) {
  const t = JSON.parse(fs.readFileSync(path.join(root, 'src/lang', l + '.json'), 'utf8')); fs.mkdirSync(path.join(root, dir), { recursive: true });
  for (const make of [cv, forms, info]) { const names = Object.keys(make(shell(t, a, 'x.html'), parts(shell(t, a, 'x.html')), t)); for (const f of names) { const s = shell(t, a, f); fs.writeFileSync(path.join(root, dir, f), make(s, parts(s), t)[f]); n++; } }
}
console.log('built ' + n + ' inner pages');
