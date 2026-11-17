/** Official product artwork; platforms and roadmap milestones supplied by the founder. */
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
      status: 'qa',
      releaseWindow: 'qa',
    },
    {
      id: 'lasso-ri',
      name: 'Lasso RI',
      url: 'https://lassori.app',
      domain: 'lassori.app',
      icon: '/apps/lasso-ri.webp',
      platforms: ['iphone', 'web', 'android'],
      status: 'development',
      releaseWindow: 'h12027',
    },
    {
      id: 'luneta',
      name: 'Luneta',
      url: 'https://helloluneta.app',
      domain: 'helloluneta.app',
      icon: '/apps/luneta.webp',
      platforms: ['iphone', 'ipad'],
      status: 'development',
      releaseWindow: 'h22027',
    },
  ],
} as const;
