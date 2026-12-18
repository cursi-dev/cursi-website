import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { unzipSync } from 'fflate';
import sharp from 'sharp';
import { brandCopy, brandPaths, palette } from '../lib/brand.ts';
import { book } from '../lib/book.ts';
import { hashedAssets } from '../lib/generated/assets.mjs';

const read = path => readFile(new URL('../out' + path, import.meta.url));
const html = async path => (await read(path + 'index.html')).toString().split('<script>self.__next_f')[0];

for (const [locale, route] of Object.entries(brandPaths)) {
  test(locale + ' brand guide, localized links and static downloads', async () => {
    const guide = await html(route);
    const other = brandPaths[locale === 'en' ? 'pt-br' : 'en'];
    assert.ok(guide.includes(brandCopy[locale].heading));
    assert.ok(guide.includes(brandCopy[locale].colorUsage));
    const credits = guide.match(/class="brand-preview brand-credits">(.*?)<\/figure>/s)?.[1];
    assert.ok(credits);
    assert.deepEqual([...credits.matchAll(/alt="(?!cursi\.)([^"]+)"/g)].map(m => m[1]), ['Linha', 'Lirumo', 'Luneta', 'Lasso RI']);
    assert.ok(guide.includes('rel="canonical" href="https://cursi.dev' + route + '"'));
    assert.ok(guide.includes('href="' + other + '"'));
    assert.ok(guide.includes('href="' + route + '" aria-current="page"'));
    assert.ok((await read('/sitemap.xml')).toString().includes('<loc>https://cursi.dev' + route + '</loc>'));
    for (const source of ['/' + locale + '/', book.paths[locale], route]) {
      const page = await html(source);
      const footer = page.match(/<footer[^>]*>[\s\S]+?<\/footer>/)?.[0];
      assert.ok(footer?.includes('href="' + route + '"'), source);
      assert.ok(page.includes(hashedAssets['brand/cursi-favicon.svg']));
    }
    for (const hex of palette) assert.ok(guide.includes('<code>' + hex + '</code>'));
    const downloads = [...guide.matchAll(/<a [^>]*download=""[^>]*>/g)].map(([link]) => link.match(/href="([^"]+)"/)[1]);
    for (const path of ['/brand/cursi-brand.zip', '/brand/cursi-wordmark-light.svg', '/brand/cursi-symbol-light.png', '/brand/cursi-symbol-dark.svg', '/brand/cursi-symbol-white.svg', '/brand/cursi-icon.png', '/favicon.ico']) {
      assert.ok(downloads.includes(path), path);
    }
    for (const path of new Set(downloads)) assert.ok((await read(path)).length > 0, path);
  });
}

test('the neutral entry and 404 use the current Ponto justo assets', async () => {
  for (const file of ['/index.html', '/404.html']) {
    const page = (await read(file)).toString();
    for (const key of ['brand/cursi-favicon.svg', 'brand/cursi-wordmark-light.svg', 'brand/cursi-wordmark-dark.svg']) {
      assert.ok(page.includes(hashedAssets[key]), file + ' missing ' + key);
    }
  }
});

test('the dot follows the background in every full-color logo and icon, including in the kit', async () => {
  const kit = unzipSync(await read('/brand/cursi-brand.zip'));
  const variants = ['wordmark', 'symbol', 'lockup', 'compact', 'appicon']
    .flatMap(name => [name + '-light', name + '-dark']);
  for (const name of [...variants, 'avatar', 'favicon']) {
    const file = 'cursi-' + name + '.svg';
    const svg = await read('/brand/' + file);
    assert.deepEqual(Buffer.from(kit['svg/' + file]), svg);
    const dots = [...svg.toString().matchAll(/id="p\d+-ponto" fill="([^"]+)"/g)];
    const count = /^(lockup|compact)-/.test(name) ? 2 : 1;
    // Ultramarine on light surfaces. Light blue on ultramarine or dark ones.
    const onLight = /^(wordmark|symbol|lockup|compact)-light$/.test(name);
    assert.deepEqual(dots.map(dot => dot[1]), Array(count).fill(onLight ? '#3A50CA' : '#9EAEFF'), file);
  }
});

test('kit includes current vector masters and platform icons', async () => {
  const kit = unzipSync(await read('/brand/cursi-brand.zip'));
  for (const type of ['wordmark', 'symbol', 'lockup', 'compact']) {
    for (const variant of ['light', 'dark', 'mono', 'white']) {
      const name = 'cursi-' + type + '-' + variant;
      const svg = await read('/brand/' + name + '.svg');
      assert.deepEqual(Buffer.from(kit['svg/' + name + '.svg']), svg);
      assert.match(svg.toString(), /<path /);
      assert.doesNotMatch(svg.toString(), /<(text|image)\b/);
      assert.equal((await sharp(kit['png/' + name + '.png']).metadata()).format, 'png');
    }
  }
  for (const name of ['cursi-wordmark-light', 'cursi-wordmark-dark', 'cursi-avatar', 'cursi-symbol-light', 'cursi-symbol-dark', 'cursi-icon']) {
    assert.deepEqual(Buffer.from(kit['png/' + name + '.png']), await read('/brand/' + name + '.png'));
  }
  const ico = await read('/favicon.ico');
  assert.deepEqual(Buffer.from(kit['icons/favicon.ico']), ico);
  assert.equal(ico.readUInt16LE(4), 3);
  for (const [index, size] of [16, 32, 48].entries()) {
    const entry = 6 + index * 16;
    const start = ico.readUInt32LE(entry + 12);
    assert.equal(ico[entry], size);
    assert.deepEqual(ico.subarray(start, start + ico.readUInt32LE(entry + 8)), await read('/icons/icon-' + size + '.png'));
  }
});

test('icons keep the light blue dot and only browser icons have transparent corners', async () => {
  for (const size of [16, 32, 48, 64, 96, 128, 180, 192, 512, 1024]) {
    const path = size === 180 ? '/icons/apple-touch-icon.png' : size === 1024 ? '/brand/cursi-icon.png' : '/icons/icon-' + size + '.png';
    const { data, info } = await sharp(await read(path)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    assert.equal(info.width, size);
    assert.equal(info.height, size);
    // An interior pixel shared by the micro and full-size dots, away from antialiasing.
    const dot = (Math.floor(size * 0.72) * size + Math.floor(size * 0.74)) * 4;
    assert.equal(data.toString('hex', dot, dot + 4), '9eaeffff', path);
    // At 16 px the antialiased corner covers about 1% of the first pixel.
    if (size <= 128) assert.ok(data[3] <= 5, path);
    else assert.equal(data[3], 255, path);
  }
});

test('the manifest offers a maskable icon that fills the square', async () => {
  const { icons } = JSON.parse(await read('/manifest.webmanifest'));
  const icon = icons.find(({ purpose }) => purpose === 'maskable');
  assert.equal(icon.src, hashedAssets['icons/icon-maskable-512.png']);
  const { data, info } = await sharp(await read(icon.src)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  assert.equal(info.width, 512);
  assert.equal(data[3], 255);
});
