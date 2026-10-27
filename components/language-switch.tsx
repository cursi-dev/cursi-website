'use client';

import { useEffect } from 'react';
import { languageKey, preferredLocale, translations, type Locale } from '@/lib/i18n';

/** Only the language-neutral entry redirects. Explicit localized URLs always win. */
export function LanguageRedirect() {
  useEffect(() => {
    let preference: string | null = null;
    try { preference = localStorage.getItem(languageKey); } catch { /* Browser preference remains available. */ }
    const locale = preferredLocale(preference, navigator.languages[0] || navigator.language);
    window.location.replace(`/${locale}/${window.location.search}${window.location.hash}`);
  }, []);
  return null;
}

export function LanguageSwitch({ locale, href }: { locale: Locale; href?: string }) {
  const nextLocale = locale === 'en' ? 'pt-br' : 'en';
  function saveLanguage() {
    try { localStorage.setItem(languageKey, nextLocale); } catch { /* The link works without storage. */ }
  }
  return (
    <a className="language-switch" href={href ?? `/${nextLocale}/`} hrefLang={translations[nextLocale].htmlLang} lang={translations[nextLocale].htmlLang} onClick={saveLanguage}>
      {nextLocale === 'en' ? 'English' : 'Português'}
    </a>
  );
}
