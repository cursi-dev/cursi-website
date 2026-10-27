import { notFound } from 'next/navigation';
import { HomePage } from '@/components/home-page';
import { isLocale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return pageMetadata(locale);
}
export default async function LocalePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <HomePage locale={locale} />;
}
