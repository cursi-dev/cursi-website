export const locales = ['en', 'pt-br'] as const;
export type Locale = (typeof locales)[number];
export const languageKey = 'cursi-language';

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export function preferredLocale(preference: string | null, browserLanguage: string): Locale {
  if (preference && isLocale(preference)) return preference;
  return browserLanguage.toLowerCase().startsWith('pt') ? 'pt-br' : 'en';
}

export const translations = {
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    title: 'cursi. | Independent apps for the Apple ecosystem',
    description: 'Meet cursi., an independent app studio for the Apple ecosystem. Discover Lasso RI for investor relations and Luneta for emotions in the family.',
    tagline: 'Independent apps for the Apple ecosystem.',
    lineup: "Lasso RI · Luneta · and what's next.",
    skip: 'Skip to content',
    home: 'cursi. home',
    navigation: 'Main navigation',
    apps: 'Apps',
    studio: 'Studio',
    explore: 'Explore the apps',
    ourApps: 'Our apps',
    appCount: 'apps',
    visit: 'Visit',
    newTab: '(opens in a new tab)',
    appIcon: 'app icon',
    studioLabel: 'The studio',
    studioTitle: 'Independent by nature',
    studioDescription: 'cursi. is an independent app studio for the Apple ecosystem.',
    next: 'and what’s next',
    contactTitle: 'Let’s talk',
    contactDescription: 'For questions about our apps, partnership ideas or feedback, get in touch with the cursi. team.',
    contactAction: 'Send an email',
    contactHint: 'Opens your email app with a message ready to complete.',
    contactSubject: 'Contact with cursi.',
    contactBody: 'Hello,\r\n\r\nI’d like to get in touch about [topic].\r\n\r\n[Write your message here.]\r\n\r\nBest regards,\r\n[Your name]',
    backToTop: 'cursi. Back to top',
    footer: 'Independent apps. Made with care.',
    language: 'Language',
    appearance: 'Appearance',
    themes: { light: 'Light appearance', system: 'System appearance', dark: 'Dark appearance' },
    products: {
      'lasso-ri': { category: 'Investor relations', description: 'Company announcements, documents and events, organized in one place.' },
      luneta: { category: 'Emotions in the family', description: 'A gentle space for children and families to explore emotions together.' },
    },
  },
  'pt-br': {
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
    title: 'cursi. | Apps independentes para o ecossistema Apple',
    description: 'Conheça a cursi., estúdio independente de apps para o ecossistema Apple. Descubra o Lasso RI, para relações com investidores, e o Luneta, para emoções em família.',
    tagline: 'Apps independentes para o ecossistema Apple.',
    lineup: 'Lasso RI · Luneta · e o que vem a seguir.',
    skip: 'Pular para o conteúdo',
    home: 'cursi. Início',
    navigation: 'Navegação principal',
    apps: 'Apps',
    studio: 'Estúdio',
    explore: 'Conheça os apps',
    ourApps: 'Nossos apps',
    appCount: 'apps',
    visit: 'Visite',
    newTab: '(abre em uma nova aba)',
    appIcon: 'ícone do app',
    studioLabel: 'O estúdio',
    studioTitle: 'Independente por natureza',
    studioDescription: 'A cursi. é um estúdio independente de apps para o ecossistema Apple.',
    next: 'e o que vem a seguir',
    contactTitle: 'Vamos conversar',
    contactDescription: 'Para dúvidas sobre nossos apps, ideias de parceria ou sugestões, fale com a equipe da cursi.',
    contactAction: 'Enviar e-mail',
    contactHint: 'Abre seu aplicativo de e-mail com uma mensagem pronta para completar.',
    contactSubject: 'Contato com a cursi.',
    contactBody: 'Olá,\r\n\r\nGostaria de entrar em contato sobre [assunto].\r\n\r\n[Escreva sua mensagem aqui.]\r\n\r\nAtenciosamente,\r\n[Seu nome]',
    backToTop: 'cursi. Voltar ao topo',
    footer: 'Apps independentes. Feitos com cuidado.',
    language: 'Idioma',
    appearance: 'Aparência',
    themes: { light: 'Aparência clara', system: 'Aparência do sistema', dark: 'Aparência escura' },
    products: {
      'lasso-ri': { category: 'Relações com investidores', description: 'Comunicados, documentos e eventos das empresas, organizados em um só lugar.' },
      luneta: { category: 'Emoções em família', description: 'Um espaço acolhedor para crianças e famílias explorarem as emoções juntas.' },
    },
  },
} as const;
