import type { MetadataRoute } from 'next';
import { locales } from '@/lib/i18n';
import { brandPaths } from '@/lib/brand';
import { brandLanguageAlternates, bookLanguageAlternates, languageAlternates } from '@/lib/seo';
import { book } from '@/lib/book';
import { sections, helpPath } from '@/lib/help';
import { site } from '@/lib/site';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...sections.flatMap(section => locales.map(locale => ({
      url: site.url + helpPath(locale, section),
      alternates: { languages: { en: site.url + helpPath('en', section), 'pt-BR': site.url + helpPath('pt-br', section) } },
    }))),
    ...locales.map((locale) => ({ url: site.url + brandPaths[locale], alternates: { languages: brandLanguageAlternates } })),
    ...locales.map((locale) => ({ url: `${site.url}/${locale}/`, alternates: { languages: languageAlternates } })),
    ...locales.map((locale) => ({ url: `${site.url}${book.paths[locale]}`, alternates: { languages: bookLanguageAlternates } })),
  ];
}
