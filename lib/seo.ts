import type { Metadata } from 'next';
import { locales, translations, type Locale } from '@/lib/i18n';
import { site } from '@/lib/site';

export const languageAlternates = {
  en: `${site.url}/en/`,
  'pt-BR': `${site.url}/pt-br/`,
  'x-default': `${site.url}/`,
};

export function pageMetadata(locale: Locale): Metadata {
  const copy = translations[locale];
  const image = { url: `/social/cover-${locale}.png`, width: 1200, height: 630, alt: copy.tagline };
  return {
    metadataBase: new URL(site.url),
    title: copy.title,
    description: copy.description,
    applicationName: site.name,
    alternates: { canonical: `/${locale}/`, languages: languageAlternates },
    robots: { index: true, follow: true },
    icons: { icon: '/icon.svg' },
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
      { '@type': 'Organization', '@id': organization, name: site.name, url: site.url, description: copy.studioDescription },
      { '@type': 'WebSite', '@id': `${site.url}/#website`, name: site.name, url: site.url, inLanguage: ['en', 'pt-BR'], publisher: { '@id': organization } },
      {
        '@type': 'CollectionPage', '@id': `${site.url}/${locale}/#webpage`, url: `${site.url}/${locale}/`,
        name: copy.title, description: copy.description, inLanguage: copy.htmlLang,
        isPartOf: { '@id': `${site.url}/#website` }, about: { '@id': organization },
        mainEntity: {
          '@type': 'ItemList', itemListElement: site.apps.map((app, index) => ({
            '@type': 'ListItem', position: index + 1,
            item: {
              '@type': 'SoftwareApplication', name: app.name, url: app.url,
              image: `${site.url}${app.icon}`, description: copy.products[app.id].description,
              publisher: { '@id': organization },
            },
          })),
        },
      },
    ],
  };
}
