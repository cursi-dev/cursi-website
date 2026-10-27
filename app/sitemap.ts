import type { MetadataRoute } from 'next';
import { locales } from '@/lib/i18n';
import { languageAlternates } from '@/lib/seo';
import { site } from '@/lib/site';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({ url: `${site.url}/${locale}/`, alternates: { languages: languageAlternates } }));
}
