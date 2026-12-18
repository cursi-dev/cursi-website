import { DownloadSimpleIcon } from '@phosphor-icons/react/ssr';
import { SiteFooter, SiteHeader } from '@/components/site-chrome';
import { BrandPalette } from '@/components/brand-palette';
import { brandCopy, brandPaths } from '@/lib/brand';
import { translations, type Locale } from '@/lib/i18n';
import { site } from '@/lib/site';
import './brand-page.css';

const variants = [
  ['wordmark-dark', 'night', true],
  ['symbol-light', 'paper', true],
  ['lockup-light', 'paper', false],
  ['compact-light', 'paper', false],
  ['wordmark-mono', 'white', false],
  ['wordmark-white', 'black', false],
] as const;

const path = (name: string, extension = 'svg') => `/brand/cursi-${name}.${extension}`;

function Artwork({ name, label, tone, png, action }: {
  name: string; label: string; tone: string; png: boolean; action: string;
}) {
  return (
    <figure className={`brand-art brand-${tone}`}>
      <img src={path(name)} alt="cursi." />
      <figcaption>
        <span>{label}</span>
        <a download href={path(name)} aria-label={`${action} ${label} SVG`}>SVG</a>
        {png && <a download href={path(name, 'png')} aria-label={`${action} ${label} PNG`}>PNG</a>}
      </figcaption>
    </figure>
  );
}

function Construction({ description }: { description: string }) {
  return (
    <svg className="brand-grid" viewBox="-85 -58 570 510" role="img" aria-label={description}>
      <g fill="currentColor" fillOpacity=".075" stroke="currentColor" strokeWidth="2.5">
        <path d="M352.39 98.219Q362.512 118.838 342.643 129.709L293.533 153.327Q276.664 161.575 263.918 144.705C244.424 114.714 218.932 101.218 186.692 101.218C134.583 101.218 99.719 142.83 99.719 195.689C99.719 254.92 138.332 292.034 193.065 292.034C202.437 292.034 211.809 290.909 219.231 289.335C210.872 324.274 220.431 358.763 241.237 383.13C224.93 388.754 208.435 391.378 186.317 391.378C78.725 391.378 0 309.653 0 195.689C0 83.224 79.475 0 186.317 0C261.668 0 324.274 38.238 352.39 98.219Z" />
        <circle cx="323.15" cy="314.53" r="76.85" />
      </g>
      <g fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth="1.5">
        {[0, 186.7, 323.15, 400].map(x => <path key={x} d={`M${x} -35 V430`} />)}
        {[0, 195.69, 314.53, 391.38].map(y => <path key={y} d={`M-55 ${y} H455`} />)}
        <circle cx="323.15" cy="314.53" r="106.8" />
        <path d="M216 184 L436 77" />
      </g>
      <g fill="currentColor">
        <circle cx="186.7" cy="195.69" r="5" />
        <circle cx="323.15" cy="314.53" r="5" />
        <circle cx="323.15" cy="237.68" r="5" />
        <circle cx="219.23" cy="289.34" r="5" />
      </g>
    </svg>
  );
}

export function BrandPage({ locale }: { locale: Locale }) {
  const copy = brandCopy[locale];
  const shared = translations[locale];
  const kit = (
    <a className="btn btn-primary" href={path('brand', 'zip')} download>
      <DownloadSimpleIcon size={20} aria-hidden="true" /> {copy.download} <span>ZIP</span>
    </a>
  );
  return (
    <>
      <a href="#main" className="skip-link">{shared.skip}</a>
      <div className="site-shell home-shell">
        <SiteHeader locale={locale} languageHref={brandPaths[locale === 'en' ? 'pt-br' : 'en']} />
        <main className="brand-page" id="main" tabIndex={-1}>
          <header className="brand-intro" id="top">
            <div>
              <h1>{copy.heading}<span className="brand-dot">.</span></h1>
              <p>{copy.intro}</p>
            </div>
            {kit}
          </header>
          <div className="brand-pair">
            <Artwork name="wordmark-light" label={copy.primary} tone="paper" png action={copy.file} />
            <Artwork name="symbol-dark" label={copy.symbol} tone="night" png action={copy.file} />
          </div>

          <section className="brand-row brand-story">
            <div>
              <h2>{copy.identity}</h2>
              <p>{copy.story}</p>
              <p>{copy.drawing}</p>
            </div>
            <figure>
              <Construction description={copy.construction} />
              <figcaption>{copy.measurement}</figcaption>
            </figure>
          </section>

          <section>
            <h2>{copy.versions}</h2>
            <p>{copy.guidance}</p>
            <div className="brand-links">
              <a download href={path('symbol-white')}>{copy.whiteSymbol} SVG</a>
            </div>
            <div className="brand-variants">
              {variants.map(([name, tone, png], index) => (
                <Artwork key={name} name={name} label={copy.labels[index]} tone={tone} png={png} action={copy.file} />
              ))}
            </div>
          </section>

          <section>
            <h2>{copy.colors}</h2>
            <p>{copy.colorUsage}</p>
            <BrandPalette names={copy.colorNames} copy={copy.copy} copied={copy.copied} manual={copy.manual} />
          </section>

          <section className="brand-row">
            <div>
              <h2>{copy.typography}</h2>
              <p>{copy.typeBody}</p>
              <p className="brand-note">{copy.weights}</p>
            </div>
            <div className="brand-type">
              <strong>Allo Friendly</strong>
              <span>Aa Bb Cc Rr Ss 0123456789</span>
              <span>{copy.specimen}</span>
            </div>
          </section>

          <section className="brand-row">
            <div>
              <h2>{copy.small}</h2>
              <p>{copy.sizes}</p>
              <div className="brand-links">
                <a download href={path('icon', 'png')}>{copy.icon} PNG</a>
                <a download href={path('appicon-light')}>{copy.icon} SVG</a>
                <a download href="/favicon.ico">{copy.favicon} ICO</a>
                <a download href={path('favicon')}>{copy.favicon} SVG</a>
                <a download href={path('avatar', 'png')}>{copy.avatar} PNG</a>
              </div>
            </div>
            <div className="brand-sizes">
              {[16, 32, 64, 128].map(size => (
                <figure key={size}>
                  <img src={`/icons/icon-${size}.png`} alt="" width={size} height={size} />
                  <figcaption>{size} px</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section>
            <h2>{copy.examples}</h2>
            <div className="brand-uses">
              <figure>
                <div className="brand-preview brand-browse">
                  <div><img src="/icons/icon-16.png" alt="" width={16} height={16} />cursi.dev</div>
                  <div><img src={path('wordmark-light')} alt="cursi." height={26} /><span>{shared.apps}</span><span>{shared.studio}</span><span>{shared.contact}</span></div>
                </div>
                <figcaption>{copy.site}</figcaption>
              </figure>
              <figure>
                <div className="brand-preview brand-profile">
                  <img src={path('avatar')} width={84} height={84} alt="" />
                  <div><strong>cursi.</strong><span>{shared.tagline}</span></div>
                </div>
                <figcaption>{copy.profile}</figcaption>
              </figure>
              <figure>
                <div className="brand-preview brand-credits">
                  {site.apps.map(app => (
                    <div key={app.id}>
                      <img src={app.iconDisplay} width={44} height={44} alt={app.name} loading="lazy" />
                      <span lang="en">Made by <img src={path('wordmark-light')} alt="cursi." height={14} /></span>
                    </div>
                  ))}
                </div>
                <figcaption>{copy.credit}</figcaption>
              </figure>
              <figure>
                <div className="brand-preview brand-cards">
                  <div><img src={path('wordmark-light')} alt="cursi." /></div>
                  <div><img src={path('symbol-white')} alt="" /><strong>Patrick Fonseca</strong><span>{copy.founder}</span><span>{site.email} · cursi.dev</span></div>
                </div>
                <figcaption>{copy.card}</figcaption>
              </figure>
            </div>
          </section>

          <section className="brand-bottom">
            <div><h2>{copy.assets}</h2><p>{copy.contents}</p></div>
            {kit}
          </section>
        </main>
        <SiteFooter locale={locale} brandCurrent />
      </div>
    </>
  );
}
