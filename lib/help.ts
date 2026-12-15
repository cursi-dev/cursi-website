import type { Locale } from './i18n';

export const sections = ['support', 'contact', 'privacy'] as const;
export type Section = (typeof sections)[number];

export function helpPath(locale: Locale, section: Section) {
  return `${locale === 'en' ? '/en' : ''}/${section}/`;
}

export const help = {
  'pt-br': {
    support: {
      label: 'Suporte', title: 'Como podemos ajudar?',
      description: 'Conte qual app você está usando, em que aparelho e o que aconteceu. Evite enviar senhas, códigos ou dados pessoais.',
      action: 'Falar com o suporte',
    },
    contact: {
      label: 'Contato', title: 'Fale com a equipe.',
      description: 'Para parcerias, imprensa e assuntos do estúdio, escreva para a equipe da cursi.',
      action: 'Enviar e-mail',
    },
    privacy: {
      label: 'Privacidade', title: 'Privacidade no site.',
      description: 'O site guarda suas escolhas de idioma e aparência no armazenamento local do navegador. Você pode apagá-las nas configurações de dados do site.',
      action: 'Falar com o suporte',
    },
    details: 'Os links de e-mail abrem seu aplicativo de mensagens. Você escolhe o que enviar. Para saber como um app trata seus dados, consulte a política no site do produto.',
    general: 'Contato geral e parcerias',
    apps: 'Sites dos aplicativos',
    faq: 'Perguntas frequentes',
    questions: [
      ['Como relato um problema?', 'Descreva os passos até o erro e o resultado esperado. Se incluir uma captura de tela, oculte dados pessoais.'],
      ['Onde encontro informações sobre cada app?', 'Na página inicial, abra a seção Apps e escolha o produto para ver suas plataformas e disponibilidade.'],
    ],
    copy: 'Copiar e-mail', copied: 'E-mail copiado', failed: 'Selecione o endereço e copie manualmente.',
  },
  en: {
    support: {
      label: 'Support', title: 'How can we help?',
      description: 'Tell us which app and device you’re using and what happened. Leave out passwords, codes and personal details.',
      action: 'Contact support',
    },
    contact: {
      label: 'Contact', title: 'Talk to our team.',
      description: 'For partnerships, press inquiries or questions about the studio, get in touch with the cursi. team.',
      action: 'Send an email',
    },
    privacy: {
      label: 'Privacy', title: 'Privacy on this site.',
      description: 'This site saves your language and appearance preferences in your browser’s local storage. Clear the site data in your browser settings to remove them.',
      action: 'Contact support',
    },
    details: 'Email links open your email app. You choose what to send. For information about how each product handles your data, see the privacy policy on its website.',
    general: 'General inquiries and partnerships',
    apps: 'App websites',
    faq: 'Frequently asked questions',
    questions: [
      ['How do I report an issue?', 'Describe what you did and what you expected to happen. Remove any personal information from screenshots.'],
      ['Where can I learn more about each app?', 'Choose a product in the Apps section on our homepage to see its platforms and availability.'],
    ],
    copy: 'Copy email', copied: 'Email copied', failed: 'Select the address and copy it manually.',
  },
};
