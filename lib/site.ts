/** Product copy and artwork are sourced from each app's official website. */
export const site = {
  name: 'cursi.',
  url: 'https://cursi.dev',
  email: 'team@cursi.dev',
  logo: '/icons/icon-512.png',
  apps: [
    {
      id: 'lasso-ri',
      name: 'Lasso RI',
      url: 'https://lassori.app',
      domain: 'lassori.app',
      icon: '/apps/lasso-ri.webp',
    },
    {
      id: 'luneta',
      name: 'Luneta',
      url: 'https://helloluneta.app',
      domain: 'helloluneta.app',
      icon: '/apps/luneta.webp',
    },
    {
      id: 'linha',
      name: 'linha.',
      url: 'https://uselinha.com',
      domain: 'uselinha.com',
      icon: '/apps/linha.webp',
    },
  ],
} as const;
