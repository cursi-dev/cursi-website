import sharp from 'sharp';
import { zipSync } from 'fflate';
import { mkdir, readFile, writeFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { translations } from '../lib/i18n.ts';
import { site } from '../lib/site.ts';

const asset = (path) => new URL(`../public/${path}`, import.meta.url);
await Promise.all(['icons/', 'social/', 'brand/'].map((path) => mkdir(asset(path), { recursive: true })));

// The 16/32 px master has a wider channel between the letter and its dot.
const micro = await readFile(asset('brand/cursi-favicon.svg'));
const tile = await readFile(asset('brand/cursi-appicon-light.svg'));
const fill = (source) => Buffer.from(source.toString().replace(/<path id="p1-fundo"[^>]*\/>/,
  '<rect width="256" height="256" fill="url(#fundo)"/>'));
const square = fill(tile);
if (square.equals(tile)) throw new Error('Missing Ponto justo tile background');
const squareSizes = new Set([180, 192, 512, 1024]);
for (const size of [16, 32, 48, 64, 96, 128, 180, 192, 512, 1024]) {
  const src = size <= 32 ? micro : squareSizes.has(size) ? square : tile;
  const name = size === 180 ? 'icons/apple-touch-icon.png' : size === 1024 ? 'brand/cursi-icon.png' : `icons/icon-${size}.png`;
  await sharp(src, { density: 288 }).resize(size).png().toFile(fileURLToPath(asset(name)));
}

// The avatar keeps the drawing inside the maskable safe zone.
const maskable = fill(await readFile(asset('brand/cursi-avatar.svg')));
await sharp(maskable, { density: 288 }).resize(512).png().toFile(fileURLToPath(asset('icons/icon-maskable-512.png')));

const files = {};
for (const file of (await readdir(asset('brand/'))).filter(name => /^cursi-.*\.svg$/.test(name)).sort()) {
  const source = await readFile(asset('brand/' + file));
  files['svg/' + file] = source;
  const width = /wordmark|lockup/.test(file) ? 2000 : 1024;
  const data = await sharp(source, { density: 288 }).resize({ width }).png().toBuffer();
  const png = file.replace('.svg', '.png');
  files['png/' + png] = data;
  if (/^cursi-(wordmark|symbol)-(light|dark)\.svg$|^cursi-avatar\.svg$/.test(file)) {
    await writeFile(asset('brand/' + png), data);
  }
}
files['png/cursi-icon.png'] = await readFile(asset('brand/cursi-icon.png'));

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

files['icons/favicon.ico'] = await readFile(asset('favicon.ico'));
for (const file of (await readdir(asset('icons/'))).sort()) {
  if (/^(icon-(maskable-)?\d+|apple-touch-icon)\.png$/.test(file)) files['icons/' + file] = await readFile(asset('icons/' + file));
}
// Stable metadata makes two generations from the same inputs byte-identical.
await writeFile(asset('brand/cursi-brand.zip'), zipSync(files, { level: 6, mtime: new Date(2000, 0, 1) }));

const escape = (text) => text.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[character]);
const wordmark = await sharp(await readFile(asset('brand/cursi-wordmark-light.svg')), { density: 300 }).resize({ height: 108 }).png().toBuffer();
const mark = await sharp(tile, { density: 144 }).resize(220).png().toBuffer();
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
console.log('Generated Ponto justo assets, favicon, device icons and EN/PT-BR social covers.');
// The book cards carry the same mark. Rebuild both before refreshing /media.
await import('./generate-book-assets.mjs');
