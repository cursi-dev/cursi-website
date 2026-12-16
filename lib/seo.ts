import type { Metadata } from 'next';
import { hashedAsset } from './generated/assets.mjs';
import { bookTranslations, locales, translations, type Locale } from '@/lib/i18n';
import { book } from '@/lib/book';
import { brandPaths, brandCopy } from '@/lib/brand';
import { site } from '@/lib/site';

export const languageAlternates = {
  en: `${site.url}/en/`,
  'pt-BR': `${site.url}/pt-br/`,
  'x-default': `${site.url}/`,
};

export const bookLanguageAlternates = {
  en: `${site.url}${book.paths.en}`,
  'pt-BR': `${site.url}${book.paths['pt-br']}`,
  'x-default': `${site.url}${book.paths['pt-br']}`,
};

export function bookMetadata(locale: Locale): Metadata {
  const copy = bookTranslations[locale];
  const base = pageMetadata(locale);
  const image = { url: hashedAsset(locale === 'en' ? 'social/book-en.png' : 'social/book-pt-br.png'), width: 1200, height: 630, alt: copy.coverAlt };
  return {
    ...base,
    title: copy.pageTitle,
    description: copy.description,
    alternates: { canonical: book.paths[locale], languages: bookLanguageAlternates },
    openGraph: {
      type: 'book', url: book.paths[locale], siteName: site.name,
      title: copy.pageTitle, description: copy.description, locale: translations[locale].ogLocale,
      alternateLocale: [translations[locale === 'en' ? 'pt-br' : 'en'].ogLocale],
      authors: [book.authorFullName], isbn: book.isbn, releaseDate: book.published, images: [image],
    },
    twitter: { card: 'summary_large_image', title: copy.pageTitle, description: copy.description, images: [image] },
  };
}

export function bookStructuredData(locale: Locale) {
  const copy = bookTranslations[locale];
  const bookId = `${site.url}${book.paths['pt-br']}#book`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': `${site.url}${book.paths[locale]}#webpage`,
        url: `${site.url}${book.paths[locale]}`, name: copy.pageTitle,
        description: copy.description, inLanguage: translations[locale].htmlLang,
        isPartOf: { '@id': `${site.url}/#website` }, mainEntity: { '@id': bookId },
      },
      {
        '@type': 'Book', '@id': bookId, name: book.title, isbn: book.isbn,
        url: `${site.url}${book.paths['pt-br']}`, image: `${site.url}${book.cover}`,
        author: { '@type': 'Person', name: book.authorFullName, alternateName: book.author },
        publisher: { '@type': 'Organization', name: book.publisher, url: 'https://asesdaliteratura.com/' },
        datePublished: book.published, numberOfPages: book.pages, bookEdition: '1',
        inLanguage: 'pt-BR', bookFormat: 'https://schema.org/Paperback', genre: 'Literatura infantil',
        description: bookTranslations['pt-br'].synopsisParagraphs.join(' '), sameAs: book.publisherUrl,
      },
    ],
  };
}

export function pageMetadata(locale: Locale): Metadata {
  const copy = translations[locale];
  const image = { url: hashedAsset(locale === 'en' ? 'social/cover-en.png' : 'social/cover-pt-br.png'), width: 1200, height: 630, alt: `${site.name} ${copy.tagline} ${site.apps.map(app => app.name).join(' · ')}` };
  return {
    metadataBase: new URL(site.url),
    title: copy.title,
    description: copy.description,
    applicationName: site.name,
    alternates: { canonical: `/${locale}/`, languages: languageAlternates },
    robots: { index: true, follow: true },
    manifest: '/manifest.webmanifest',
    icons: {
      icon: [
        { url: hashedAsset('brand/cursi-favicon.svg'), sizes: 'any', type: 'image/svg+xml' },
        { url: '/favicon.ico', sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
        { url: hashedAsset('icons/icon-32.png'), sizes: '32x32', type: 'image/png' },
        { url: hashedAsset('icons/icon-96.png'), sizes: '96x96', type: 'image/png' },
      ],
      shortcut: '/favicon.ico',
      apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    openGraph: {
      type: 'website', url: `/${locale}/`, siteName: site.name,
      title: copy.title, description: copy.description,
      locale: copy.ogLocale, alternateLocale: locales.filter((value) => value !== locale).map((value) => translations[value].ogLocale),
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: copy.title, description: copy.description, images: [image] },
  };
}

export function structuredData(locale: Locale) {
  const copy = translations[locale];
  const organization = `${site.url}/#organization`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization', '@id': organization, name: site.name, url: site.url,
        description: copy.studioDescription, email: site.email,
        logo: { '@type': 'ImageObject', '@id': `${site.url}/#logo`, url: `${site.url}${site.logo}`, contentUrl: `${site.url}${site.logo}`, width: 512, height: 512 },
      },
      { '@type': 'WebSite', '@id': `${site.url}/#website`, name: site.name, url: site.url, inLanguage: ['en', 'pt-BR'], publisher: { '@id': organization } },
      {
        '@type': 'CollectionPage', '@id': `${site.url}/${locale}/#webpage`, url: `${site.url}/${locale}/`,
        name: copy.title, description: copy.description, inLanguage: copy.htmlLang,
        isPartOf: { '@id': `${site.url}/#website` }, about: { '@id': organization },
        mainEntity: {
          '@type': 'ItemList', itemListElement: site.apps.map((app, index) => ({
            '@type': 'ListItem', position: index + 1,
            item: {
              '@type': 'SoftwareApplication', name: app.name, url: app.url ?? `${site.url}/${locale}/#${app.id}`,
              image: `${site.url}${app.icon}`, description: copy.products[app.id].description,
              publisher: { '@id': organization },
            },
          })),
        },
      },
    ],
  };
}

export const brandLanguageAlternates = {
  en: site.url + brandPaths.en,
  'pt-BR': site.url + brandPaths['pt-br'],
  'x-default': site.url + brandPaths.en,
};

export function brandMetadata(locale: Locale): Metadata {
  const { title, description } = brandCopy[locale];
  const base = pageMetadata(locale);
  return {
    ...base,
    title, description,
    alternates: { canonical: brandPaths[locale], languages: brandLanguageAlternates },
    openGraph: { ...base.openGraph, type: 'website', title, description, url: brandPaths[locale] },
    twitter: { ...base.twitter, card: 'summary_large_image', title, description },
  };
}
