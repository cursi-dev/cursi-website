import { LanguageSwitch } from '@/components/language-switch';
import { ThemeSwitch } from '@/components/theme-switch';
import { Wordmark } from '@/components/wordmark';
import { brandPaths } from '@/lib/brand';
import { book } from '@/lib/book';
import { translations, type Locale } from '@/lib/i18n';
import { help, helpPath, sections } from '@/lib/help';
import { site } from '@/lib/site';

function links(locale: Locale) {
  const home = `/${locale}/`;
  const copy = translations[locale];
  return [
    { href: `${home}#apps`, label: copy.apps },
    { href: `${home}#studio`, label: copy.studio },
    { href: helpPath(locale, 'support'), label: help[locale].support.label },
    { href: `${home}#contact`, label: copy.contact },
  ];
}

export function SiteHeader({ locale, languageHref }: { locale: Locale; languageHref?: string }) {
  const copy = translations[locale];
  const items = links(locale);
  return (
    <>
      <header className="site-header">
        <a className="brand-link" href={`/${locale}/#top`} aria-label={copy.home}><Wordmark /></a>
        <nav aria-label={copy.navigation} className="nav-links">
          {items.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="header-preferences">
          <LanguageSwitch locale={locale} href={languageHref} />
          <ThemeSwitch locale={locale} />
        </div>
      </header>
      <nav aria-label={copy.navigation} className="mobile-nav">
        {items.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
      </nav>
    </>
  );
}

export function SiteFooter({ locale, bookCurrent = false, brandCurrent = false }: { locale: Locale; bookCurrent?: boolean; brandCurrent?: boolean }) {
  const copy = translations[locale];
  const home = `/${locale}/`;
  return (
    <footer className="site-footer">
      <a className="footer-brand" href={bookCurrent || brandCurrent ? home : `${home}#top`} aria-label={bookCurrent || brandCurrent ? copy.home : copy.backToTop}>
        <Wordmark size="footer" />
      </a>
      <nav aria-label={copy.footerNav}>
        <a href={`${home}#apps`}>{copy.apps}</a>
        <a href={`${home}#studio`}>{copy.studio}</a>
        <a href={brandPaths[locale]} aria-current={brandCurrent ? 'page' : undefined}>{copy.brand}</a>
        <a href={book.paths[locale]} aria-current={bookCurrent ? 'page' : undefined}>{copy.book}</a>
        {sections.map(section => (
          <a key={section} href={helpPath(locale, section)}>{help[locale][section].label}</a>
        ))}
      </nav>
      <span>© {new Date().getFullYear()} {site.name}</span>
    </footer>
  );
}
