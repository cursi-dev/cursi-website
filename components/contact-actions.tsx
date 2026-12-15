import { EnvelopeSimpleIcon } from '@phosphor-icons/react/ssr';
import { translations, type Locale } from '@/lib/i18n';
import { help, helpPath } from '@/lib/help';
import { site } from '@/lib/site';

/**
 * Real mailto links in the static HTML. The email_off comments ask Cloudflare
 * not to replace them with its JavaScript email decoder.
 */
export function ContactActions({ locale }: { locale: Locale }) {
  const copy = translations[locale];
  const detailed = `mailto:${site.email}?subject=${encodeURIComponent(copy.contactSubject)}&body=${encodeURIComponent(copy.contactBody)}`;
  return (
    <div className="contact-actions">
      <span dangerouslySetInnerHTML={{ __html: '<!--email_off-->' }} />
      <a className="btn btn-primary" href={detailed}>
        <EnvelopeSimpleIcon size={20} aria-hidden="true" />
        {copy.contactAction}
      </a>
      <a className="email-address" href={`mailto:${site.email}`}>{site.email}</a>
      <span dangerouslySetInnerHTML={{ __html: '<!--/email_off-->' }} />
      <a className="help-next" href={helpPath(locale, 'support')}>{help[locale].support.action} →</a>
    </div>
  );
}
