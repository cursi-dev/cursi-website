import { ResponsiveImage } from '@/components/responsive-image';
import { ArrowDownIcon, ArrowUpRightIcon, MonitorIcon, XIcon } from '@phosphor-icons/react/ssr';
import { ContactActions } from '@/components/contact-actions';
import { SiteFooter, SiteHeader } from '@/components/site-chrome';
import { book } from '@/lib/book';
import { translations, type Locale } from '@/lib/i18n';
import { structuredData } from '@/lib/seo';
import { site } from '@/lib/site';

function taglineLines(tagline: string): [string, string] {
  const splitAt = tagline.indexOf('. ');
  return [tagline.slice(0, splitAt + 1), tagline.slice(splitAt + 2)];
}

function AppStage({ status, locale }: { status: (typeof site.apps)[number]['status']; locale: Locale }) {
  return <span className="badge" data-status={status}>{translations[locale].statuses[status]}</span>;
}

export function HomePage({ locale }: { locale: Locale }) {
  const copy = translations[locale];
  const [line, accent] = taglineLines(copy.tagline);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(locale)).replace(/</g, '\\u003c') }} />
      <a href="#main" className="skip-link">{copy.skip}</a>
      <div className="site-shell home-shell">
        <SiteHeader locale={locale} />
        <main id="main" tabIndex={-1}>
          <section id="top" className="hero" aria-labelledby="hero-title">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" />{copy.eyebrow}</p>
              <h1 id="hero-title">
                <span className="hero-line">{line}</span>{' '}
                <span className="hero-line hero-accent">{accent}</span>
              </h1>
              <p className="hero-lead">{copy.heroLead}</p>
              <div className="cta-row">
                <a className="btn btn-primary" href="#apps">{copy.explore}<ArrowDownIcon size={18} aria-hidden="true" /></a>
                <a className="btn btn-secondary" href="#contact">{copy.talk}</a>
              </div>
            </div>
            <div className="lineup">
              <p className="lineup-label">{copy.lineupLabel}</p>
              {site.apps.map((app) => (
                <a className="lineup-card" href={`#${app.id}`} key={app.id}>
                  <ResponsiveImage className="lineup-icon icon-light" src={app.iconDisplay} alt="" width={216} height={216} sizes="(max-width: 359px) 48px, (max-width: 767px) 60px, 72px" />
                  <ResponsiveImage className="lineup-icon icon-dark" src={app.iconDisplayDark} alt="" width={216} height={216} sizes="(max-width: 359px) 48px, (max-width: 767px) 60px, 72px" />
                  <span className="lineup-text">
                    <span className="lineup-category">{copy.products[app.id].category}</span>
                    <span className="lineup-name">{app.name}</span>
                    <AppStage status={app.status} locale={locale} />
                  </span>
                  <span className="lineup-go" aria-hidden="true"><ArrowUpRightIcon size={18} /></span>
                </a>
              ))}
            </div>
          </section>
          <section id="apps" className="apps-section" aria-labelledby="apps-title">
            <h2 id="apps-title" className="sr-only">{copy.ourApps}</h2>
            <div className="showcases">
              {site.apps.map((app, index) => {
                const product = copy.products[app.id];
                const names = [...app.platforms.map((platform) => copy.platforms[platform]), ...('integrations' in app ? app.integrations.map((integration) => copy.integrations[integration]) : [])];
                return (
                  <article id={app.id} key={app.id} className={index % 2 ? 'showcase showcase-reverse' : 'showcase'} aria-labelledby={`${app.id}-title`}>
                    <div className="showcase-copy">
                      <div className="showcase-meta">
                        <ResponsiveImage className="showcase-icon icon-light" src={app.iconDisplay} alt={`${app.name}: ${copy.appIcon}`} width={216} height={216} sizes="(max-width: 359px) 48px, 64px" />
                        <ResponsiveImage className="showcase-icon icon-dark" src={app.iconDisplayDark} alt={`${app.name}: ${copy.appIcon}`} width={216} height={216} sizes="(max-width: 359px) 48px, 64px" />
                        <AppStage status={app.status} locale={locale} />
                      </div>
                      <p className="showcase-category">{product.category}</p>
                      <h3 id={`${app.id}-title`}>{app.name}</h3>
                      {'tagline' in product && <p className="showcase-tagline">{product.tagline}</p>}
                      <p className="showcase-description">{product.description}</p>
                      <ul className="chips" aria-label={`${copy.platformsLabel}: ${names.join(', ')}`}>
                        {app.platforms.map((platform) => <li key={platform} className="chip" data-platform={platform}>{copy.platforms[platform]}</li>)}
                        {'integrations' in app && app.integrations.map((integration) => (
                          <li key={integration} className="chip" data-integration={integration} title="Model Context Protocol">{copy.integrations[integration]}</li>
                        ))}
                      </ul>
                      {app.url ? (
                        <a className={app.id === 'linha' ? 'btn btn-ultra' : 'btn btn-secondary'} href={app.url} target="_blank" rel="noopener noreferrer">
                          {copy.ctas[app.id]}<ArrowUpRightIcon size={18} aria-hidden="true" /><span className="sr-only">{copy.newTab}</span>
                        </a>
                      ) : (
                        <>
                          <button type="button" className="btn btn-secondary" popoverTarget="mac-preview" aria-haspopup="dialog">
                            {copy.ctas[app.id]}<MonitorIcon size={18} aria-hidden="true" />
                          </button>
                          <div id="mac-preview" popover="auto" role="dialog" aria-labelledby="mac-preview-title">
                            <div className="preview-heading">
                              <strong id="mac-preview-title">{copy.macPreview.title}</strong>
                              <button type="button" popoverTarget="mac-preview" popoverTargetAction="hide" aria-label={copy.macPreview.close}>
                                <XIcon size={20} aria-hidden="true" />
                              </button>
                            </div>
                            <img className="shot-light" src={app.mac.light} loading="lazy" width={1120} height={850} alt={copy.macPreview.alt} />
                            <img className="shot-dark" src={app.mac.dark} loading="lazy" width={1120} height={850} alt={copy.macPreview.alt} />
                          </div>
                        </>
                      )}
                    </div>
                    <div className={`showcase-visual showcase-visual-${app.id}`}>
                      <div className="phone">
                        <ResponsiveImage className={'screenDark' in app ? 'phone-shot shot-light' : 'phone-shot'} src={app.screen} alt={copy.screens[app.id]} width={app.screenWidth} height={app.screenHeight} sizes="(max-width: 767px) 224px, 246px" />
                        {'screenDark' in app && (
                          <ResponsiveImage className="phone-shot shot-dark" src={app.screenDark} alt={copy.screens[app.id]} width={app.screenWidth} height={app.screenHeight} sizes="(max-width: 767px) 224px, 246px" />
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
          <section id="studio" className="studio-section" aria-labelledby="studio-title">
            <div className="studio-panel">
              <div>
                <p className="studio-kicker">{copy.studioLabel}</p>
                <h2 id="studio-title"><span>{copy.studioTitleLines[0]}</span>{' '}<span>{copy.studioTitleLines[1]}</span></h2>
                <p>{copy.studioDescription}</p>
              </div>
              <ol className="principles">
                {copy.principles.map((principle, index) => (
                  <li key={principle.title}>
                    <span className="principle-index" aria-hidden="true">{index + 1}</span>
                    <span><strong>{principle.title}</strong><span>{principle.body}</span></span>
                  </li>
                ))}
              </ol>
            </div>
            <a className="book-band" href={book.paths[locale]}>
              <ResponsiveImage className="book-band-cover" src={book.cover} alt="" width={1100} height={1553} sizes="84px" />
              <span className="book-band-copy">
                <span className="book-band-kicker">{copy.bookKicker}</span>
                <span className="book-band-title" lang="pt-BR">{book.title}</span>
              </span>
              <span className="btn btn-secondary">{copy.seeBook}<ArrowUpRightIcon size={18} aria-hidden="true" /></span>
            </a>
          </section>
          <section id="contact" className="contact-section" aria-labelledby="contact-title">
            <div>
              <h2 id="contact-title">{copy.contactTitle}<span className="heading-period">.</span></h2>
              <p>{copy.contactDescription}</p>
            </div>
            <ContactActions locale={locale} />
          </section>
        </main>
        <SiteFooter locale={locale} />
      </div>
    </>
  );
}
