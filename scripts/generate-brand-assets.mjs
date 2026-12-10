import sharp from 'sharp';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { translations } from '../lib/i18n.ts';
import { site } from '../lib/site.ts';

const asset = (path) => new URL(`../public/${path}`, import.meta.url);
await Promise.all(['icons/', 'social/', 'brand/'].map((path) => mkdir(asset(path), { recursive: true })));

const favicon = await readFile(asset('brand/cursi-favicon.svg'));
// Browser tiles keep the SVG corner radius. Apple and the PWA icons are full-bleed squares:
// those platforms mask the icon, and transparent corners would show as black.
const squareSizes = new Set([180, 192, 512, 1024]);
const sized = (size, square) => Buffer.from(favicon.toString().replace(/rx="[^"]*"/, square ? 'rx="0"' : 'rx="246"').replace('<svg ', `<svg width="${size}" height="${size}" `));
const sizes = [16, 32, 48, 96, 180, 192, 512, 1024];
for (const size of sizes) {
  const name = size === 180 ? 'icons/apple-touch-icon.png' : size === 1024 ? 'brand/cursi-icon.png' : `icons/icon-${size}.png`;
  await sharp(sized(size, squareSizes.has(size))).png().toFile(fileURLToPath(asset(name)));
}

const icoSizes = [16, 32, 48];
const images = await Promise.all(icoSizes.map((size) => readFile(asset(`icons/icon-${size}.png`))));
const header = Buffer.alloc(6 + icoSizes.length * 16);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(icoSizes.length, 4);
let offset = header.length;
icoSizes.forEach((size, index) => {
  const entry = 6 + index * 16;
  header[entry] = size;
  header[entry + 1] = size;
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(images[index].length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += images[index].length;
});
await writeFile(asset('favicon.ico'), Buffer.concat([header, ...images]));

const escape = (text) => text.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[character]);
const wordmark = await sharp(await readFile(asset('brand/cursi-wordmark-light.svg')), { density: 300 }).resize({ height: 108 }).png().toBuffer();
const mark = await sharp(sized(220, false)).png().toBuffer();
for (const [locale, copy] of Object.entries(translations)) {
  const [first, second] = copy.tagline.split('. ');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#f7f7f5"/>
    <text x="80" y="330" fill="#3a50ca" font-family="Arial, Helvetica, sans-serif" font-size="46" font-weight="700">${escape(`${first}.`)}</text>
    <text x="80" y="392" fill="#3a50ca" font-family="Arial, Helvetica, sans-serif" font-size="46" font-weight="700">${escape(second)}</text>
    <text x="80" y="530" fill="#5d5d5d" font-family="Arial, Helvetica, sans-serif" font-size="26">${escape(site.apps.map((app) => app.name).join(' · '))}</text>
    <text x="80" y="568" fill="#5d5d5d" font-family="Arial, Helvetica, sans-serif" font-size="22">${escape(new URL(site.url).hostname)}</text>
  </svg>`;
  await sharp(Buffer.from(svg))
    .composite([{ input: wordmark, left: 80, top: 96 }, { input: mark, left: 900, top: 168 }])
    .png()
    .toFile(fileURLToPath(asset(`social/cover-${locale}.png`)));
}
console.log('Generated symbol A favicon, device icons and EN/PT-BR social covers.');
const { spawnSync } = await import('node:child_process');
const hashed = spawnSync(process.execPath, [fileURLToPath(new URL('./hash-public-assets.mjs', import.meta.url))], { stdio: 'inherit' });
if (hashed.status) process.exit(hashed.status ?? 1);
