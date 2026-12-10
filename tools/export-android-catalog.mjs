import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const source = fs.readFileSync(path.join(root, 'js', 'main.js'), 'utf8');
const start = source.indexOf('let dbApps =');
const end = source.indexOf('let favorites =');
if (start === -1 || end === -1 || end <= start) {
  console.error('Blok katalog tidak ditemukan di js/main.js');
  process.exit(1);
}
const json = source
  .slice(start + 'let dbApps ='.length, end)
  .trim()
  .replace(/;\s*$/, '');
const apps = JSON.parse(json);
const outDir = path.join(root, 'android', 'app', 'src', 'main', 'assets');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'catalog.json'), JSON.stringify(apps, null, 2) + '\n', 'utf8');
console.log(`Android catalog: ${apps.length} aplikasi -> android/app/src/main/assets/catalog.json`);
