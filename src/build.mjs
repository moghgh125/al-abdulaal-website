// Builds index.html + en/index.html (Home B) and home-a.html + en/home-a.html (Home A hero) from the same template.  Run: node src/build.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import home from './home.mjs';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const lang = l => JSON.parse(fs.readFileSync(path.join(root, 'src/lang', l + '.json'), 'utf8'));
fs.mkdirSync(path.join(root, 'en'), { recursive: true });
fs.writeFileSync(path.join(root, 'index.html'), home(lang('ar'), ''));
fs.writeFileSync(path.join(root, 'en/index.html'), home(lang('en'), '../'));
fs.writeFileSync(path.join(root, 'home-a.html'), home(lang('ar'), '', 'a'));
fs.writeFileSync(path.join(root, 'en/home-a.html'), home(lang('en'), '../', 'a'));
console.log('built index.html, home-a.html and their English pages');
