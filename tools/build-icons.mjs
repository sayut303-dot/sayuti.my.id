/**
 * Membangun css/icons.css dari berkas SVG Font Awesome.
 *
 * Pemakaian:
 *   node tools/build-icons.mjs
 *   FA_SVG_DIR="C:/path/ke/svg" node tools/build-icons.mjs
 *
 * Jika berkas SVG tidak ditemukan, skrip mengunduhnya dari jsDelivr
 * ke folder cache sementara.
 */
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';

const ROOT = path.resolve(import.meta.dirname, '..');
const CACHE = process.env.FA_SVG_DIR || path.join(os.tmpdir(), 'sayutihub-fa-svg');
const CDN = 'https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/svgs/solid';

/** kelas CSS -> nama berkas SVG (tanpa .svg) */
const ICONS = {
  android: 'android',
  'arrow-left': 'arrow-left',
  'arrow-right': 'arrow-right',
  'arrows-rotate': 'arrows-rotate',
  bars: 'bars',
  bolt: 'bolt',
  'border-all': 'border-all',
  'box-open': 'box-open',
  broom: 'broom',
  'chart-line': 'chart-line',
  'chevron-down': 'chevron-down',
  'chevron-right': 'chevron-right',
  'circle-check': 'circle-check',
  clock: 'clock',
  cloud: 'cloud',
  'cloud-arrow-down': 'cloud-arrow-down',
  'cloud-arrow-up': 'cloud-arrow-up',
  'code-branch': 'code-branch',
  comments: 'comments',
  copy: 'copy',
  'cubes-stacked': 'cubes-stacked',
  database: 'database',
  download: 'download',
  'external-link-alt': 'external-link-alt',
  filter: 'filter',
  fire: 'fire',
  'floppy-disk': 'floppy-disk',
  gear: 'gear',
  github: 'github',
  'grid-2': 'grip',
  grip: 'grip',
  heart: 'heart',
  house: 'house',
  'info-circle': 'info-circle',
  'laptop-code': 'laptop-code',
  list: 'list',
  'list-check': 'list-check',
  'magnifying-glass': 'magnifying-glass',
  'mobile-screen-button': 'mobile-screen-button',
  moon: 'moon',
  'paper-plane': 'paper-plane',
  pen: 'pen',
  plus: 'plus',
  qrcode: 'qrcode',
  refresh: 'refresh',
  'right-to-bracket': 'right-to-bracket',
  'shield-halved': 'shield-halved',
  spinner: 'spinner',
  sparkles: 'wand-magic-sparkles',
  star: 'star',
  'star-half-stroke': 'star-half-stroke',
  store: 'store',
  sun: 'sun',
  trash: 'trash',
  upload: 'upload',
  'user-shield': 'user-shield',
  'wand-magic-sparkles': 'wand-magic-sparkles',
  windows: 'windows',
  wrench: 'wrench',
  xmark: 'xmark',
};

function shrinkSvg(source) {
  return source
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\r?\n/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function svgToDataUri(svg) {
  return svg
    .replace(/%/g, '%25')
    .replace(/#/g, '%23')
    .replace(/</g, '%3C')
    .replace(/>/g, '%3E');
}

async function getSvg(name) {
  const file = path.join(CACHE, `${name}.svg`);
  try {
    await access(file);
    return readFile(file, 'utf8');
  } catch {
    const response = await fetch(`${CDN}/${name}.svg`);
    if (!response.ok) throw new Error(`Gagal mengunduh ${name}.svg (HTTP ${response.status})`);
    const svg = await response.text();
    await mkdir(CACHE, { recursive: true });
    await writeFile(file, svg, 'utf8');
    return svg;
  }
}

const lines = [
  '/* SayutiHub — ikon SVG inline (pengganti Font Awesome webfont) */',
  '/* Dibangun oleh tools/build-icons.mjs — jangan diedit manual. */',
  '.fa-solid,.fa-brands,.fas,.fab{display:inline-block;width:1em;height:1em;vertical-align:-.125em;background-color:currentColor;',
  '-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-position:center;mask-position:center;',
  '-webkit-mask-size:contain;mask-size:contain}',
  '.fa-spin{animation:sayutiFaSpin 1.6s linear infinite}',
  '@keyframes sayutiFaSpin{to{transform:rotate(360deg)}}',
  '@media (prefers-reduced-motion:reduce){.fa-spin{animation:none}}',
];

let count = 0;
for (const [className, file] of Object.entries(ICONS)) {
  const svg = shrinkSvg(await getSvg(file));
  const viewBox = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const ratio = viewBox ? Number(viewBox[1]) / Number(viewBox[2]) : 1;
  const width = ratio >= 0.999 ? '1em' : `${ratio.toFixed(3)}em`;
  const uri = svgToDataUri(svg);
  lines.push(`.fa-${className}{-webkit-mask-image:url('data:image/svg+xml,${uri}');mask-image:url('data:image/svg+xml,${uri}');width:${width}}`);
  count += 1;
}

const output = `${lines.join('\n')}\n`;
await writeFile(path.join(ROOT, 'css', 'icons.css'), output, 'utf8');
console.log(`icons.css: ${count} kelas, ${(Buffer.byteLength(output) / 1024).toFixed(1)} KB`);
