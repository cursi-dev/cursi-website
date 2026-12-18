import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { createHash } from 'node:crypto';
import { preferredLocale, translations } from '../lib/i18n.ts';
import { book } from '../lib/book.ts';
import { bookTranslations } from '../lib/i18n.ts';
import { hashedAssets } from '../lib/generated/assets.mjs';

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
    assert.ok(html.includes(copy.studioTitleLines[0]) && html.includes(copy.studioTitleLines[1]));
    assert.ok(html.includes(copy.tagline));
    assert.ok(!/Apple ecosystem|ecossistema Apple/.test(html));
    assert.ok(html.includes(`rel="canonical" href="https://cursi.dev/${locale}/"`));
    for (const language of ['en', 'pt-BR', 'x-default']) {
      assert.ok(html.includes(`hrefLang="${language}"`));
    }
    for (const url of ['https://lassori.app', 'https://helloluneta.app', 'https://uselinha.com']) {
      assert.ok(html.includes(`href="${url}"`));
    }
    assert.ok(html.includes('name="robots" content="index, follow"'));
    assert.ok(html.includes('rel="manifest" href="/manifest.webmanifest"'));
    assert.ok(html.includes('href="/favicon.ico"'));
    assert.ok(html.includes(`href="${hashedAssets['icons/icon-96.png']}"`));
    assert.ok(html.includes('rel="apple-touch-icon" href="/icons/apple-touch-icon.png"'));
    assert.ok(!html.includes('/icon.svg'));
    assert.ok(html.includes(`content="https://cursi.dev${hashedAssets[locale === 'en' ? 'social/cover-en.png' : 'social/cover-pt-br.png']}"`));
    assert.ok(html.includes('name="twitter:card" content="summary_large_image"'));
    const json = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
    assert.ok(json, 'JSON-LD must be included in the static HTML');
    const graph = JSON.parse(json[1])['@graph'];
    assert.equal(graph.find((node) => node['@type'] === 'CollectionPage').inLanguage, copy.htmlLang);
    const organization = graph.find((node) => node['@type'] === 'Organization');
    assert.equal(organization.description, copy.studioDescription);
    assert.equal(organization.logo.url, `https://cursi.dev${hashedAssets['icons/icon-512.png']}`);
    assert.equal(organization.logo.width, 512);
    assert.equal(organization.logo.height, 512);
    const apps = graph.find((node) => node['@type'] === 'CollectionPage').mainEntity.itemListElement;
    const names = ['Linha', 'Lirumo', 'Luneta', 'Lasso RI'];
    assert.deepEqual(apps.map(app => app.item.name), names);
    assert.deepEqual(apps.map(app => app.position), [1, 2, 3, 4]);
    assert.deepEqual([...html.matchAll(/class="lineup-name">([^<]+)<\/span>/g)].map(match => match[1]), names);
    assert.deepEqual([...html.matchAll(/<h3 id="[^"]+-title">([^<]+)<\/h3>/g)].map(match => match[1]), names);
    assert.ok(html.includes(`property="og:image:alt" content="cursi. ${copy.tagline} ${names.join(' · ')}"`));
    assert.match(copy.description, /Linha.*Lirumo.*Luneta.*Lasso RI/);
    assert.deepEqual(apps.map((app) => app.item.url), ['https://uselinha.com', `https://cursi.dev/${locale}/#lirumo`, 'https://helloluneta.app', 'https://lassori.app']);
    assert.ok(html.includes('href="#lirumo"'));
    assert.ok(html.includes('href="#lasso-ri"'));
    assert.ok(!html.includes('github.com/patrickfcf/lirumo'));
    assert.ok(!html.includes('github.com/cursi-dev/lirumo'));
    for (const app of ['linha', 'lirumo', 'luneta', 'lasso-ri']) {
      for (const suffix of ['-216', '-dark-216']) assert.ok(html.includes(`src="${hashedAssets[`apps/${app}${suffix}.webp`]}"`), app + suffix);
    }
    assert.ok(html.includes(`https://cursi.dev${hashedAssets['apps/linha.webp']}`));
    assert.ok(html.includes(`src="${hashedAssets['apps/linha-screen.webp']}"`));
    assert.ok(html.includes(`src="${hashedAssets['apps/linha-screen-dark.webp']}"`));
    assert.ok(html.includes(`src="${hashedAssets['apps/lasso-ri-screen.webp']}"`));
    assert.ok(html.includes(`src="${hashedAssets['apps/lasso-ri-screen-dark.webp']}"`));
    assert.ok(html.includes(`src="${hashedAssets['apps/luneta-screen.webp']}"`));
    assert.ok(html.includes(`src="${hashedAssets['apps/luneta-screen-dark.webp']}"`));
    assert.ok(!html.includes('src="/apps/linha-screen.webp"'));
    assert.ok(html.includes('hero-accent'));
    assert.ok(html.includes('href="mailto:team@cursi.dev"'));
    assert.ok(html.includes('<!--email_off-->') && html.includes('<!--/email_off-->'));
    assert.ok(!html.includes('e o que vem a seguir'));
    assert.ok(!html.includes('and what’s next'));
    const headerNav = html.match(/<nav[^>]*class="nav-links"[^>]*>(.*?)<\/nav>/s);
    assert.ok(headerNav && !headerNav[1].includes(book.paths[locale]));
    assert.ok(html.includes(`href="${book.paths[locale]}"`));
    for (const principle of copy.principles) assert.ok(html.includes(principle.title));
    const entries = [...html.matchAll(/<article[^>]*id="([^"]+)"[^>]*>(.*?)<\/article>/gs)];
    const ids = ['linha', 'lirumo', 'luneta', 'lasso-ri'];
    assert.deepEqual(entries.map(entry => entry[1]), ids);
    assert.ok(entries.every(entry => entry[2].includes('class="phone"')));
    const lineup = [...html.matchAll(/<a class="lineup-card" href="#([^"]+)">(.*?)<\/a>/gs)];
    assert.deepEqual(lineup.map(card => card[1]), ids);
    const expectedStages = {
      linha: ['development', locale === 'en' ? 'In development' : 'Em desenvolvimento'],
      lirumo: ['design', locale === 'en' ? 'In design' : 'Em design'],
      luneta: ['next', locale === 'en' ? 'Up next' : 'Na sequência'],
      'lasso-ri': ['next', locale === 'en' ? 'Up next' : 'Na sequência'],
    };
    for (const [, id, card] of [...lineup, ...entries]) {
      const stages = [...card.matchAll(/data-status="([^"]+)">([^<]+)<\/span>/g)];
      assert.deepEqual(stages.map(match => match.slice(1)), [expectedStages[id]], id);
    }
    const catalog = html.match(/<section id="top".*?(?=<section id="studio")/s)?.[0];
    assert.ok(catalog);
    const text = catalog.replace(/<[^>]*>/g, ' ');
    assert.doesNotMatch(text, /\b(?:20\d{2}|QA|coming soon|em breve|[12]H|Q[1-4]|semestre|trimestre|quarter)\b/i);
    assert.ok(entries[0][2].includes('href="https://uselinha.com"'));
    assert.ok(entries[0][2].includes(copy.ctas.linha));
    const expectedPlatforms = [['iphone', 'web', 'android'], ['mac', 'iphone'], ['iphone', 'ipad'], ['iphone', 'web', 'android']];
    const expectedIntegrations = [[], [], [], ['mcp']];
    entries.forEach((entry, index) => {
      const product = copy.products[entry[1]];
      const taglines = [...entry[2].matchAll(/<p class="showcase-tagline">([^<]+)<\/p>/g)];
      assert.deepEqual(taglines.map(match => match[1]), entry[1] === 'lirumo' ? [] : [product.tagline]);
      assert.ok(entry[2].includes(`<p class="showcase-description">${product.description}</p>`));
      assert.equal(apps[index].item.description, product.description);
      assert.deepEqual([...entry[2].matchAll(/data-platform="([^"]+)"/g)].map((match) => match[1]), expectedPlatforms[index]);
      assert.deepEqual([...entry[2].matchAll(/data-integration="([^"]+)"/g)].map((match) => match[1]), expectedIntegrations[index]);
    });
    assert.ok(entries[3][2].includes(locale === 'en' ? 'MCP (planned)' : 'MCP (planejado)'));
    assert.ok(!html.includes('id="roadmap"'));
    assert.ok(apps.every((app) => !('offers' in app.item) && !('aggregateRating' in app.item)));
    assert.ok(!html.includes('Link coming soon'));
  });
}

test('Lirumo uses the public preview in both languages without announcing a release date', async () => {
  for (const locale of ['en', 'pt-br']) {
    const copy = translations[locale];
    const page = await output(locale + '/index.html');
    const product = page.match(/<article id="lirumo"[^>]*>(.*?)<\/article>/s)?.[1];
    assert.ok(product);
    assert.ok(product.includes(copy.ctas.lirumo));
    assert.match(product, /popovertarget="mac-preview"/i);
    assert.match(product, /id="mac-preview" popover="auto" role="dialog"/);
    assert.ok(product.includes(copy.macPreview.close));
    for (const suffix of ['-216', '-screen', '-screen-dark', '-mac', '-mac-dark']) {
      const file = hashedAssets['apps/lirumo' + suffix + '.webp'];
      assert.ok(file && product.includes(file), suffix);
    }
    assert.ok(page.includes('https://cursi.dev' + hashedAssets['apps/lirumo.webp']));
  }
});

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

test('hashed media matches the source bytes and stable favicon names stay short-cached', async () => {
  const headers = await readFile(new URL('../public/_headers', import.meta.url), 'utf8');
  assert.match(headers, /\/media\/\*\n {2}Cache-Control: public, max-age=31536000, immutable/);
  assert.match(headers, /\/favicon\.ico\n {2}Cache-Control: public, max-age=300, must-revalidate/);
  assert.match(headers, /\/icons\/\*\n {2}Cache-Control: public, max-age=300, must-revalidate/);
  assert.ok(!headers.includes('2592000'));
  for (const [source, url] of Object.entries(hashedAssets)) {
    const bytes = await readFile(new URL(`../public/${source}`, import.meta.url));
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 8);
    assert.ok(url.includes(`.${hash}.`), `${source} should include hash ${hash}`);
    const published = await readFile(new URL(`../public${url}`, import.meta.url));
    assert.ok(published.equals(bytes));
  }
  const favicon = await readFile(new URL('../out/favicon.ico', import.meta.url));
  assert.ok(favicon.length > 0);
});

test('404 page is branded and offers both languages', async () => {
  const html = await output('404.html');
  assert.ok(html.includes('Página não encontrada'));
  assert.ok(html.includes('Page not found'));
  assert.ok(html.includes('href="/pt-br/"'));
  assert.ok(html.includes('href="/en/"'));
  assert.ok(html.includes('name="robots" content="noindex"'));
});

test('entry is a usable fallback with canonical and alternate language links', async () => {
  const html = await output('index.html');
  assert.ok(html.includes('Independent apps. Thoughtfully made.'));
  assert.ok(html.includes('href="/pt-br/"'));
  assert.ok(html.includes('rel="canonical" href="https://cursi.dev/en/"'));
});

for (const locale of ['en', 'pt-br']) {
  test(`${locale}: book exports a complete, discoverable page for the correct edition`, async () => {
    const path = book.paths[locale];
    const html = await output(`${path.slice(1)}index.html`);
    assert.ok(html.includes(`<html lang="${translations[locale].htmlLang}"`));
    assert.ok(html.includes(`<title>${bookTranslations[locale].pageTitle}</title>`));
    assert.ok(html.includes(`rel="canonical" href="https://cursi.dev${path}"`));
    assert.ok(html.includes('hrefLang="pt-BR" href="https://cursi.dev/livro/"'));
    assert.ok(html.includes('hrefLang="en" href="https://cursi.dev/en/book/"'));
    const otherPath = book.paths[locale === 'en' ? 'pt-br' : 'en'];
    assert.ok(html.includes(`class="language-switch" href="${otherPath}"`));
    for (const anchor of ['comprar', 'sinopse']) {
      assert.ok(html.includes(`href="#${anchor}"`));
      assert.ok(html.includes(`id="${anchor}"`));
    }
    for (const url of [...book.stores.map((store) => store.url), book.publisherUrl, book.comparisonUrl]) {
      assert.ok(html.includes(`href="${url}"`));
    }
    assert.ok(html.includes(`src="${book.cover}"`));
    assert.ok(html.includes('property="og:type" content="book"'));
    assert.ok(html.includes(`content="https://cursi.dev${hashedAssets[locale === 'en' ? 'social/book-en.png' : 'social/book-pt-br.png']}"`));
    const json = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
    assert.ok(json);
    const graph = JSON.parse(json[1])['@graph'];
    const edition = graph.find((node) => node['@type'] === 'Book');
    assert.equal(edition.isbn, '9786552287274');
    assert.equal(edition.datePublished, '2026-01-15');
    assert.equal(edition.numberOfPages, 60);
    assert.equal(edition.inLanguage, 'pt-BR');
    assert.equal(edition.author.name, book.authorFullName);
    assert.equal(edition.publisher.name, 'Ases da Literatura');
    assert.ok(!('offers' in edition) && !('aggregateRating' in edition));
    const image = await readFile(new URL(`../out/social/book-${locale}.png`, import.meta.url));
    assert.equal(image.readUInt32BE(16), 1200);
    assert.equal(image.readUInt32BE(20), 630);
    assert.ok((await output(`${locale}/index.html`)).includes(`href="${path}"`));
    assert.ok(!(await output(`${locale}/index.html`)).match(/<nav[^>]*class="nav-links"[^>]*>[\s\S]*?<\/nav>/)?.[0].includes(path));
    assert.ok((await output('sitemap.xml')).includes(`<loc>https://cursi.dev${path}</loc>`));
  });
}

test('the published Pages policy prevents embedding and restricts forms and base URLs', async () => {
  const headers = await output('_headers');
  const global = headers.split('\n\n')[0];
  assert.match(global, /^\/\*\n/);
  assert.match(global, /X-Frame-Options: DENY/);
  const csp = global.split('Content-Security-Policy: ')[1].split('\n')[0];
  const directives = new Set(csp.split(';').map(value => value.trim()));
  for (const rule of ["frame-ancestors 'none'", "base-uri 'none'", "object-src 'none'", "form-action 'self'", "script-src-attr 'none'"]) {
    assert.ok(directives.has(rule), rule);
  }
});

test('static support and contact pages separate studio and support channels in both languages', async () => {
  const sitemap = await output('sitemap.xml');
  for (const [locale, prefix, other] of [['pt-br', '', 'en/'], ['en', 'en/', '']]) {
    const home = await output(`${locale}/index.html`);
    assert.ok(home.includes(`href="/${prefix}support/"`));
    for (const section of ['support', 'contact', 'privacy']) {
      const route = `/${prefix}${section}/`;
      const html = await output(route.slice(1) + 'index.html');
      const email = section === 'contact' ? 'team@cursi.dev' : 'support@cursi.dev';
      assert.ok(html.includes(`href="mailto:${email}">${email}</a>`));
      assert.ok(html.includes(`href="mailto:${email}?subject=`));
      assert.ok(html.includes(`href="/${other}${section}/"`));
      assert.ok(html.includes(`rel="canonical" href="https://cursi.dev${route}"`));
      assert.ok(sitemap.includes(`<loc>https://cursi.dev${route}</loc>`));
      assert.ok(!html.includes('patrick@'));
    }
  }
});
