import type { Viewport } from 'next';
import { notFound } from 'next/navigation';
import { SiteDocument } from '@/components/site-document';
import { isLocale, locales } from '@/lib/i18n';
export const viewport: Viewport = { width: 'device-width', initialScale: 1, colorScheme: 'light dark' };
export const dynamicParams = false;
export function generateStaticParams() { return locales.map((locale) => ({ locale })); }
export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <SiteDocument locale={locale}>{children}</SiteDocument>;
}
