import localFont from 'next/font/local';

/** Allo (OFL), the same variable cut linha. ships. Round tittles match symbol A. */
export const allo = localFont({
  src: '../fonts/AlloVariableFriendly.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-allo',
  fallback: ['Arial', 'Helvetica', 'sans-serif'],
  adjustFontFallback: false,
});
