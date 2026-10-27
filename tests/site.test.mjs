import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { preferredLocale, translations } from '../lib/i18n.ts';

const output = (path) => readFile(new URL(`../out/${path}`, import.meta.url), 'utf8');

test('language choice takes priority; browser language has a safe fallback', () => {
  assert.equal(preferredLocale('en', 'pt-BR'), 'en');
  assert.equal(preferredLocale('pt-br', 'en-US'), 'pt-br');
  assert.equal(preferredLocale(null, 'pt-BR'), 'pt-br');
  assert.equal(preferredLocale(null, 'pt-PT'), 'pt-br');
  assert.equal(preferredLocale(null, 'en-GB'), 'en');
  assert.equal(preferredLocale(null, 'fr-FR'), 'en');
  assert.equal(preferredLocale('invalid', 'pt-BR'), 'pt-br');
  assert.equal(preferredLocale(null, ''), 'en');
});

for (const locale of ['en', 'pt-br']) {
  test(`${locale}: exported HTML has translated content, language, SEO and real app links`, async () => {
    const html = await output(`${locale}/index.html`);
    const copy = translations[locale];
    assert.ok(html.includes(`<html lang="${copy.htmlLang}"`));
    assert.ok(html.includes(`<title>${copy.title}</title>`));
    assert.ok(html.includes(copy.ourApps));
    assert.ok(html.includes(copy.studioTitle));
    assert.ok(html.includes(`rel="canonical" href="https://cursi.dev/${locale}/"`));
    for (const language of ['en', 'pt-BR', 'x-default']) {
      assert.ok(html.includes(`hrefLang="${language}"`));
    }
    for (const url of ['https://lassori.app', 'https://helloluneta.app']) {
      assert.ok(html.includes(`href="${url}"`));
    }
    assert.ok(html.includes('name="robots" content="index, follow"'));
    assert.ok(html.includes('rel="manifest" href="/manifest.webmanifest"'));
    assert.ok(html.includes('href="/favicon.ico"'));
    assert.ok(html.includes('href="/icons/icon-96.png"'));
    assert.ok(html.includes('rel="apple-touch-icon" href="/icons/apple-touch-icon.png"'));
    assert.ok(!html.includes('/icon.svg'));
    assert.ok(html.includes(`content="https://cursi.dev/social/cover-${locale}.png"`));
    assert.ok(html.includes('name="twitter:card" content="summary_large_image"'));
    const json = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
    assert.ok(json, 'JSON-LD must be included in the static HTML');
    const graph = JSON.parse(json[1])['@graph'];
    assert.equal(graph.find((node) => node['@type'] === 'CollectionPage').inLanguage, copy.htmlLang);
    const organization = graph.find((node) => node['@type'] === 'Organization');
    assert.equal(organization.logo.url, 'https://cursi.dev/icons/icon-512.png');
    assert.equal(organization.logo.width, 512);
    assert.equal(organization.logo.height, 512);
    const apps = graph.find((node) => node['@type'] === 'CollectionPage').mainEntity.itemListElement;
    assert.equal(apps.length, 2);
    assert.deepEqual(apps.map((app) => app.item.url), ['https://lassori.app', 'https://helloluneta.app']);
    assert.ok(apps.every((app) => !('offers' in app.item) && !('aggregateRating' in app.item)));
    assert.ok(!html.includes('Link coming soon'));
  });
}

test('crawlers can discover both canonical languages and the sitemap', async () => {
  const sitemap = await output('sitemap.xml');
  for (const locale of ['en', 'pt-br']) assert.ok(sitemap.includes(`<loc>https://cursi.dev/${locale}/</loc>`));
  assert.ok(sitemap.includes('hreflang="pt-BR"'));
  assert.ok((await output('robots.txt')).includes('Sitemap: https://cursi.dev/sitemap.xml'));
  const manifest = JSON.parse(await output('manifest.webmanifest'));
  assert.equal(manifest.start_url, '/');
  assert.equal(manifest.name, 'cursi.');
  for (const icon of manifest.icons) {
    const data = await readFile(new URL(`../out${icon.src}`, import.meta.url));
    assert.equal(data.toString('hex', 0, 8), '89504e470d0a1a0a');
    assert.equal(`${data.readUInt32BE(16)}x${data.readUInt32BE(20)}`, icon.sizes);
  }
});

test('entry is a usable fallback with canonical and alternate language links', async () => {
  const html = await output('index.html');
  assert.ok(html.includes('Independent apps for the Apple ecosystem.'));
  assert.ok(html.includes('href="/pt-br/"'));
  assert.ok(html.includes('rel="canonical" href="https://cursi.dev/en/"'));
});
