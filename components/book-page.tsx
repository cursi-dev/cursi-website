import { ResponsiveImage } from '@/components/responsive-image';
import { ArrowDownRightIcon, ArrowUpRightIcon } from '@phosphor-icons/react/ssr';
import { SiteFooter, SiteHeader } from '@/components/site-chrome';
import { book } from '@/lib/book';
import { bookTranslations, translations, type Locale } from '@/lib/i18n';
import { bookStructuredData } from '@/lib/seo';

export function BookPage({ locale }: { locale: Locale }) {
  const copy = bookTranslations[locale];
  const shared = translations[locale];
  const details = [
    [copy.fields.author, book.author],
    [copy.fields.publisher, book.publisher],
    [copy.fields.imprint, book.imprint],
    [copy.fields.published, <time key="published" dateTime={book.published}>{copy.date}</time>],
    [copy.fields.edition, copy.edition],
    [copy.fields.pages, book.pages],
    [copy.fields.language, copy.language],
    [copy.fields.format, copy.format],
    [copy.fields.genre, copy.genre],
    ['ISBN-13', book.isbn],
    ['ISBN-10', book.isbn10],
  ] as const;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bookStructuredData(locale)).replace(/</g, '\\u003c') }} />
      <a href="#main" className="skip-link">{shared.skip}</a>
      <div className="site-shell book-shell">
        <SiteHeader locale={locale} languageHref={book.paths[locale === 'en' ? 'pt-br' : 'en']} />
        <main id="main" tabIndex={-1}>
          <section id="top" className="book-hero" aria-labelledby="book-title">
            <div className="book-introduction">
              <p className="book-eyebrow">{copy.intro}</p>
              <h1 id="book-title" lang="pt-BR">{book.title}<span className="heading-period">.</span></h1>
              <p className="book-byline">{copy.byline}</p>
              <p className="book-summary">{copy.summary}</p>
              <div className="book-actions">
                <a href="#comprar" className="btn btn-primary">{copy.buy}<ArrowDownRightIcon size={20} aria-hidden="true" /></a>
                <a href="#sinopse" className="text-link">{copy.readSynopsis}</a>
              </div>
            </div>
            <div className="book-artwork">
              <ResponsiveImage className="book-cover" src={book.cover} alt={copy.coverAlt} width={1100} height={1553}
                sizes="(max-width: 767px) 260px, (max-width: 1023px) 300px, 340px" priority />
            </div>
          </section>
          <div className="book-reading-grid">
            <div className="book-prose">
              <section id="sinopse" aria-labelledby="synopsis-title">
                <h2 id="synopsis-title">{copy.synopsis}<span className="heading-period">.</span></h2>
                {copy.synopsisParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
              <section className="book-author" aria-labelledby="author-title">
                <h2 id="author-title">{copy.authorHeading}</h2>
                <p>{copy.authorCopy}</p>
              </section>
            </div>
            <section className="book-edition" aria-labelledby="edition-title">
              <h2 id="edition-title">{copy.details}</h2>
              <dl className="book-facts">
                {details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>
              <a className="text-link book-source" href={book.publisherUrl} target="_blank" rel="noopener noreferrer">
                {copy.source}<ArrowUpRightIcon size={20} aria-hidden="true" /><span className="sr-only">{shared.newTab}</span>
              </a>
            </section>
          </div>
          <section id="comprar" className="book-purchase" aria-labelledby="purchase-title">
            <h2 id="purchase-title">{copy.purchaseHeading}</h2>
            <p className="book-purchase-copy">{copy.purchaseCopy}</p>
            <ul className="book-stores">
              {book.stores.map((store) => (
                <li key={store.name}>
                  <a href={store.url} target="_blank" rel="noopener noreferrer">
                    <span><span className="sr-only">{copy.storeAction} </span>{store.name}</span>
                    <ArrowUpRightIcon size={24} aria-hidden="true" /><span className="sr-only">{shared.newTab}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="book-purchase-bottom">
              <a className="text-link" href={book.comparisonUrl} target="_blank" rel="noopener noreferrer">
                {copy.compare}<ArrowUpRightIcon size={20} aria-hidden="true" /><span className="sr-only">{shared.newTab}</span>
              </a>
              <p>{copy.availability}</p>
            </div>
          </section>
        </main>
        <SiteFooter locale={locale} bookCurrent />
      </div>
    </>
  );
}
