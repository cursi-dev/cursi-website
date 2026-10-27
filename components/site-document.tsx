import { Manrope } from 'next/font/google';
import { translations, type Locale } from '@/lib/i18n';
import '@/app/globals.css';

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' });
// Apply a saved theme before paint; CSS handles system preference.
const themeScript = `(function(){try{var t=localStorage.getItem('cursi-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}})()`;

export function SiteDocument({ children, locale }: { children: React.ReactNode; locale: Locale }) {
  return (
    <html lang={translations[locale].htmlLang} className={manrope.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
