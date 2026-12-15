import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import sharp from 'sharp';
import { hashedAssets } from '../lib/generated/assets.mjs';

const manifest = JSON.parse(await readFile(new URL('../lib/generated/responsive.json', import.meta.url), 'utf8'));
const exported = (path) => readFile(new URL('../out' + path, import.meta.url));
const cover = hashedAssets['books/dr-bicicletinha.webp'];

test('every advertised size decodes, preserves the aspect ratio and fits the original byte budget', async () => {
  const targets = Object.entries(hashedAssets)
    .filter(([key]) => /(-216|-screen(-dark)?|dr-bicicletinha)\.webp$/.test(key))
    .map(([, url]) => url);
  assert.equal(targets.length, 13);
  assert.deepEqual(Object.keys(manifest).sort(), targets.sort());
  for (const [src, variants] of Object.entries(manifest)) {
    const master = await exported(src);
    const original = await sharp(master).metadata();
    assert.ok(!original.exif && !original.xmp, src);
    for (const format of ['webp', 'avif']) {
      let previous = 0;
      const candidates = variants[format].split(', ');
      assert.ok(candidates.length >= 2, src);
      for (const candidate of candidates) {
        const [path, descriptor] = candidate.split(' ');
        const bytes = await exported(path);
        const data = await sharp(bytes).metadata();
        assert.equal(data.format, format === 'avif' ? 'heif' : 'webp');
        assert.equal(descriptor, data.width + 'w');
        assert.ok(data.width > previous && data.width <= original.width);
        assert.ok(Math.abs(data.height - original.height * data.width / original.width) <= 1);
        assert.ok(!data.exif && !data.xmp);
        previous = data.width;
        if (path === src) continue;
        assert.ok(bytes.length < master.length);
        const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
        assert.ok(path.endsWith('.' + hash + '.' + format));
        await sharp(bytes).raw().toBuffer();
      }
    }
  }
});

test('both languages use responsive static files and avoid preloading the original cover', async () => {
  for (const path of ['/en/', '/pt-br/', '/livro/', '/en/book/']) {
    const html = (await exported(path + 'index.html')).toString();
    const home = path === '/en/' || path === '/pt-br/';
    assert.equal((html.match(/<picture /g) || []).length, home ? 17 : 1);
    assert.ok(!html.includes('/_next/image?'));
    assert.ok(!html.includes('href="' + cover + '"'));
    const picture = html.match(/<picture [^>]*><source [^>]+><img [^>]*class="book-(band-)?cover"[^>]*>/)?.[0];
    assert.ok(picture?.includes('type="image/avif"'));
    assert.ok(picture.includes(manifest[cover].avif));
    assert.ok(picture.includes(manifest[cover].webp));
    assert.ok(picture.includes(home ? 'sizes="84px"' : 'loading="eager"'));
    assert.ok(picture.includes(home ? 'loading="lazy"' : 'fetchPriority="high"'));
  }
  const thumbnail = manifest[cover].avif.split(' ')[0];
  assert.ok((await exported(thumbnail)).length < 8_192);
});
