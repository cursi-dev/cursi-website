import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const geist = localFont({ src: '../public/fonts/geist-latin.woff2', variable: '--font-geist', display: 'swap', weight: '100 900' });
export const metadata: Metadata = {
  title: 'cursi. | Independent apps',
  description: "Independent apps for the Apple ecosystem. Lasso RI · Luneta · and what's next.",
  applicationName: 'cursi.',
  icons: { icon: '/icon.svg' },
  openGraph: { title: 'cursi.', description: 'Independent apps for the Apple ecosystem.', type: 'website', locale: 'en_US' },
  twitter: { card: 'summary', title: 'cursi.', description: 'Independent apps for the Apple ecosystem.' },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, colorScheme: 'light dark' };
// Runs before paint. CSS handles system preference; no device-specific server HTML.
const themeScript = `(function(){try{var t=localStorage.getItem('cursi-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
