import type { Metadata } from 'next';
import { EnvelopeSimpleIcon } from '@phosphor-icons/react/ssr';
import { SiteFooter, SiteHeader } from '@/components/site-chrome';
import { CopyEmail } from '@/components/copy-email';
import { help, helpPath, type Section } from '@/lib/help';
import { translations, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export function helpMetadata(locale: Locale, section: Section): Metadata {
  const base = pageMetadata(locale);
  const { label, description } = help[locale][section];
  const title = `${label} | ${site.name}`;
  const canonical = helpPath(locale, section);
  return {
    ...base, title, description,
    alternates: { canonical, languages: { en: helpPath('en', section), 'pt-BR': helpPath('pt-br', section) } },
    openGraph: { ...base.openGraph, url: canonical, title, description },
    twitter: { ...base.twitter, title, description },
  };
}

export function HelpPage({ locale, section }: { locale: Locale; section: Section }) {
  const copy = help[locale];
  const page = copy[section];
  const email = section === 'contact' ? site.email : site.supportEmail;
  const other = section === 'support' ? 'contact' : 'support';
  return (
    <div className="site-shell">
      <a href="#main" className="skip-link">{translations[locale].skip}</a>
      <SiteHeader locale={locale} languageHref={helpPath(locale === 'en' ? 'pt-br' : 'en', section)} />
      <main id="main" className="help-page" tabIndex={-1}>
        <section>
          <p className="help-label">{page.label}</p>
          <h1>{page.title.slice(0, -1)}<span className="heading-period">{page.title.slice(-1)}</span></h1>
          <p>{page.description}</p>
          {section === 'privacy' && <p>{copy.details}</p>}
          <div className="help-actions">
            <span dangerouslySetInnerHTML={{ __html: '<!--email_off-->' }} />
            <a className="btn btn-primary" href={`mailto:${email}?subject=${encodeURIComponent(page.label + ' · ' + site.name)}`}>
              <EnvelopeSimpleIcon size={20} aria-hidden />{page.action}
            </a>
            <a className="email-address" href={`mailto:${email}`}>{email}</a>
            <span dangerouslySetInnerHTML={{ __html: '<!--/email_off-->' }} />
            <CopyEmail email={email} copy={copy.copy} copied={copy.copied} failed={copy.failed} />
          </div>
        </section>
        <aside>
          {section === 'support' ? (
            <>
              <h2>{copy.faq}</h2>
              {copy.questions.map(([question, answer]) => (
                <details key={question}><summary>{question}</summary><p>{answer}</p></details>
              ))}
            </>
          ) : (
            <>
              <h2>{copy.apps}</h2>
              {site.apps.map(app => app.url && <a className="help-product" key={app.id} href={app.url}>
                <img className="icon-light" alt="" width="36" height="36" src={app.iconDisplay} />
                <img className="icon-dark" alt="" width="36" height="36" src={app.iconDisplayDark} />{app.name}
              </a>)}
            </>
          )}
          <a className="help-next" href={helpPath(locale, other)}>
            {other === 'contact' ? copy.general : copy.support.action} <span aria-hidden>→</span>
          </a>
        </aside>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
