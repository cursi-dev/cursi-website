import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, unlink, writeFile } from 'node:fs/promises';
import { basename } from 'node:path';
import sharp from 'sharp';

const directory = new URL('../public/media/responsive/', import.meta.url);
const manifest = new URL('../lib/generated/responsive.json', import.meta.url);

// CSS widths of the thumbnail, full cover, app screens and icons at 1–3x.
function widths(path) {
  if (path.startsWith('books/')) return [84, 168, 260, 340, 520, 680, 780, 1020];
  if (path.includes('-screen')) return [246, 492, 738];
  if (path.endsWith('-216.webp')) return [72, 144];
  return [];
}

export async function generateResponsiveImages(assets) {
  await mkdir(directory, { recursive: true });
  const stale = new Set((await readdir(directory)).filter((name) => /-\d+\.[a-f0-9]{12}\.(avif|webp)$/.test(name)));
  const images = {};
  for (const [path, url] of Object.entries(assets)) {
    const sizes = widths(path);
    if (!sizes.length) continue;
    const input = await readFile(new URL('../public/' + path, import.meta.url));
    const { width } = await sharp(input).metadata();
    const stem = basename(path, '.webp');
    const avif = [];
    const webp = [];
    // Sharp discards EXIF and XMP by default. Keep original pixels at full size.
    let maxAvif = 0;
    for (const size of sizes) {
      if (size >= width) continue;
      const scaled = sharp(input).resize({ width: size, withoutEnlargement: true });
      const formats = [
        ['webp', webp, scaled.clone().webp({ quality: 86, effort: 5 })],
        ['avif', avif, scaled.clone().avif({ quality: 62, effort: 5, chromaSubsampling: '4:4:4' })],
      ];
      for (const [format, entries, encoder] of formats) {
        const bytes = await encoder.toBuffer();
        if (bytes.length >= input.length) continue;
        if (format === 'avif') maxAvif = size;
        const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
        const name = stem + '-' + size + '.' + hash + '.' + format;
        await writeFile(new URL(name, directory), bytes);
        stale.delete(name);
        entries.push('/media/responsive/' + name + ' ' + size + 'w');
      }
    }
    webp.push(url + ' ' + width + 'w');
    // Fall back to the full WebP on high-density displays when AVIF stops at 2x.
    const media = maxAvif < sizes.at(-1) || path.endsWith('-216.webp') ? '(max-resolution: 2dppx)' : '';
    images[url] = { avif: avif.join(', '), webp: webp.join(', '), media };
  }
  await writeFile(manifest, JSON.stringify(images, null, 2) + '\n');
  for (const name of stale) await unlink(new URL(name, directory));
}
