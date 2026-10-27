import sharp from 'sharp';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { translations } from '../lib/i18n.ts';
import { site } from '../lib/site.ts';

const asset = (path) => new URL(`../public/${path}`, import.meta.url);
const source = fileURLToPath(asset('brand/cursi-icon.png'));
await Promise.all(['icons/', 'social/'].map((path) => mkdir(asset(path), { recursive: true })));

// Resize the approved artwork; never redraw or reinterpret the brand symbol.
const sizes = [16, 32, 48, 96, 180, 192, 512];
for (const size of sizes) {
  const name = size === 180 ? 'apple-touch-icon.png' : `icon-${size}.png`;
  await sharp(source).resize(size, size).png().toFile(fileURLToPath(asset(`icons/${name}`)));
}

// Standard ICO directory with PNG payloads for 16, 32 and 48px browser surfaces.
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
function wrap(text, limit) {
  const lines = [''];
  for (const word of text.split(' ')) {
    const last = lines.length - 1;
    if (lines[last] && `${lines[last]} ${word}`.length > limit) lines.push(word);
    else lines[last] += `${lines[last] ? ' ' : ''}${word}`;
  }
  return lines;
}
const logo = await sharp(source).resize(192, 192).png().toBuffer();
for (const [locale, copy] of Object.entries(translations)) {
  const lines = wrap(copy.tagline, 29);
  if (lines.length > 2) throw new Error(`Social heading for ${locale} needs a shorter tagline or updated layout.`);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#fafafa"/>
    <g fill="#202020" font-family="Arial, Helvetica, sans-serif">
      <text x="80" y="184" font-size="116" font-weight="700" letter-spacing="-5">${escape(site.name)}</text>
      ${lines.map((line, index) => `<text x="80" y="${316 + index * 62}" font-size="48">${escape(line)}</text>`).join('')}
      <text x="80" y="547" font-size="26">${escape(site.apps.map((app) => app.name).join(' · '))}</text>
      <text x="1005" y="547" font-size="24">${escape(new URL(site.url).hostname)}</text>
    </g>
    <path d="M80 470 H1120" stroke="#dedede"/>
  </svg>`;
  await sharp(Buffer.from(svg)).composite([{ input: logo, left: 928, top: 80 }]).png().toFile(fileURLToPath(asset(`social/cover-${locale}.png`)));
}
console.log('Generated favicon.ico, device icons and EN/PT-BR social covers from public/brand/cursi-icon.png.');
