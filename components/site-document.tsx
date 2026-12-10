import { allo } from '@/lib/font';
import { themeScript } from '@/lib/theme';
import { translations, type Locale } from '@/lib/i18n';
import '@/app/globals.css';

export function SiteDocument({ children, locale }: { children: React.ReactNode; locale: Locale }) {
  return (
    <html lang={translations[locale].htmlLang} className={allo.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
