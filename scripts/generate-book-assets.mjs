import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { book } from '../lib/book.ts';
import { bookTranslations } from '../lib/i18n.ts';

const asset = (path) => fileURLToPath(new URL(`../public/${path}`, import.meta.url));
const wordmark = await sharp(asset('brand/cursi-wordmark-light.svg')).resize({ height: 52 }).png().toBuffer();
const cover = await sharp(asset('books/dr-bicicletinha.webp')).resize({ height: 502 }).png().toBuffer();
const escape = (text) => text.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[character]);

for (const [locale, copy] of Object.entries(bookTranslations)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#f7f7f5"/>
    <rect x="760" y="32" width="408" height="566" rx="12" fill="#f0f0f0"/>
    <g fill="#1b1b1b" font-family="Arial, Helvetica, sans-serif">
      <text x="64" y="197" font-size="24" fill="#606060">${escape(copy.intro)}</text>
      <text x="64" y="283" font-size="54">O Dr. Bicicletinha</text>
      <text x="64" y="349" font-size="54">e a magia dos sorrisos.</text>
      <text x="64" y="431" font-size="24">${escape(copy.byline)}</text>
      <text x="64" y="555" font-size="24" fill="#606060">cursi.dev${escape(book.paths[locale])}</text>
    </g>
  </svg>`;
  await sharp(Buffer.from(svg)).composite([{ input: wordmark, left: 64, top: 56 }, { input: cover, left: 786, top: 64 }]).png().toFile(asset(`social/book-${locale}.png`));
}
console.log('Generated EN/PT-BR book social covers from the official book artwork.');
const { spawnSync } = await import('node:child_process');
const hashed = spawnSync(process.execPath, [fileURLToPath(new URL('./hash-public-assets.mjs', import.meta.url))], { stdio: 'inherit' });
if (hashed.status) process.exit(hashed.status ?? 1);
