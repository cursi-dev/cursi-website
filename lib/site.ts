/** Official product artwork; platform targets and release windows supplied by the founder. */
export const site = {
  name: 'cursi.',
  url: 'https://cursi.dev',
  email: 'team@cursi.dev',
  logo: '/icons/icon-512.png',
  apps: [
    {
      id: 'linha',
      name: 'linha.',
      url: 'https://uselinha.com',
      domain: 'uselinha.com',
      icon: '/apps/linha.webp',
      platforms: ['iphone', 'web', 'android'],
      releaseWindow: 'dec2026',
    },
    {
      id: 'lasso-ri',
      name: 'Lasso RI',
      url: 'https://lassori.app',
      domain: 'lassori.app',
      icon: '/apps/lasso-ri.webp',
      platforms: ['iphone', 'appleTV', 'ipad', 'mac'],
      releaseWindow: 'h12027',
    },
    {
      id: 'luneta',
      name: 'Luneta',
      url: 'https://helloluneta.app',
      domain: 'helloluneta.app',
      icon: '/apps/luneta.webp',
      platforms: ['iphone', 'ipad'],
      releaseWindow: 'h22027',
    },
  ],
} as const;
