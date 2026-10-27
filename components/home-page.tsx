import Image from 'next/image';
import { ArrowDownRightIcon, ArrowUpRightIcon, EnvelopeSimpleIcon } from '@phosphor-icons/react/ssr';
import { LanguageSwitch } from '@/components/language-switch';
import { translations, type Locale } from '@/lib/i18n';
import { structuredData } from '@/lib/seo';
import { ThemeSwitch } from '@/components/theme-switch';
import { site } from '@/lib/site';
import { book } from '@/lib/book';

export function HomePage({ locale }: { locale: Locale }) {
  const copy = translations[locale];
  const contactHref = `mailto:${site.email}?subject=${encodeURIComponent(copy.contactSubject)}&body=${encodeURIComponent(copy.contactBody)}`;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(locale)).replace(/</g, '\\u003c') }} />
      <a href="#main" className="skip-link">{copy.skip}</a>
      <div className="site-shell">
        <header className="site-header">
          <a className="brand-link" href="#top" aria-label={copy.home}>{site.name}</a>
          <nav aria-label={copy.navigation} className="nav-links">
            <a href="#apps">{copy.apps}</a>
            <a href="#studio">{copy.studio}</a>
            <a href={book.paths[locale]}>{copy.book}</a>
          </nav>
          <div className="header-preferences">
            <LanguageSwitch locale={locale} />
            <ThemeSwitch locale={locale} />
          </div>
        </header>
        <main id="main" tabIndex={-1}>
          <section id="top" className="hero" aria-labelledby="hero-title">
            <h1 id="hero-title" className="wordmark">{site.name}</h1>
            <div className="hero-bottom">
              <p className="hero-description">{copy.tagline}</p>
              <div className="hero-index">
                <p>{copy.lineup}</p>
                <a href="#apps" className="text-link">{copy.explore} <ArrowDownRightIcon size={20} aria-hidden="true" /></a>
              </div>
            </div>
          </section>
          <section id="apps" className="apps-section" aria-labelledby="apps-title">
            <div className="section-heading">
              <h2 id="apps-title">{copy.ourApps}<span className="heading-period">.</span></h2>
              <span className="section-count">{site.apps.length} {copy.appCount}</span>
            </div>
            <div className="app-grid">
              {site.apps.map((app) => (
                <article key={app.id} id={app.id} className="app-entry" aria-labelledby={`${app.id}-title`}>
                  <a className="app-card" href={app.url} target="_blank" rel="noopener noreferrer">
                    <div className="app-artwork">
                      <Image className="app-icon" src={app.icon} alt={`${app.name}: ${copy.appIcon}`} width={512} height={512} sizes="(max-width: 767px) 144px, 176px" />
                    </div>
                    <div className="app-details">
                      <div className="app-heading">
                        <div>
                          <p className="app-category">{copy.products[app.id].category}</p>
                          <h3 id={`${app.id}-title`}>{app.name}</h3>
                        </div>
                        <span className="app-arrow" aria-hidden="true"><ArrowUpRightIcon size={20} /></span>
                      </div>
                      <p className="app-description">{copy.products[app.id].description}</p>
                      <span id={`${app.id}-link`} className="app-link">{`${copy.visit} ${app.domain}`}<span className="sr-only"> {copy.newTab}</span></span>
                    </div>
                  </a>
                </article>
              ))}
            </div>
          </section>
          <section id="studio" className="studio-section" aria-labelledby="studio-title">
            <p className="studio-label">{copy.studioLabel}</p>
            <h2 id="studio-title">{copy.studioTitle}<span className="heading-period">.</span></h2>
            <div className="studio-bottom">
              <p>{copy.studioDescription}</p>
              <p className="next-copy">{copy.next}<ArrowUpRightIcon size={24} aria-hidden="true" /></p>
            </div>
          </section>
          <section id="contact" className="contact-section" aria-labelledby="contact-title">
            <div className="contact-copy">
              <h2 id="contact-title">{copy.contactTitle}<span className="heading-period">.</span></h2>
              <p className="contact-description">{copy.contactDescription}</p>
            </div>
            <div className="contact-actions">
              <a className="contact-button" href={contactHref} aria-describedby="contact-email contact-hint">
                <EnvelopeSimpleIcon size={20} aria-hidden="true" />
                {copy.contactAction}
              </a>
              <p id="contact-email" className="contact-email">{site.email}</p>
              <p id="contact-hint" className="contact-hint">{copy.contactHint}</p>
            </div>
          </section>
        </main>
        <footer className="site-footer">
          <a href="#top" className="footer-wordmark" aria-label={copy.backToTop}>{site.name}</a>
          <span>{copy.footer}</span>
          <span className="copyright">© {new Date().getFullYear()} cursi.</span>
        </footer>
      </div>
    </>
  );
}
