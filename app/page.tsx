import { ArrowDownRightIcon, ArrowUpRightIcon } from '@phosphor-icons/react/ssr';
import { ThemeSwitch } from '@/components/theme-switch';
import { site } from '@/lib/site';

function AppLink({ name, url }: { name: string; url: string | null }) {
  if (!url) return <span className="pending-link" aria-label={`${name}: link coming soon`}>Link coming soon <ArrowUpRightIcon size={17} aria-hidden="true" /></span>;
  return <a className="app-link" href={url} target="_blank" rel="noopener noreferrer" aria-label={`Explore ${name} (opens in a new tab)`}>Explore {name} <ArrowUpRightIcon size={18} aria-hidden="true" /></a>;
}

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="site-shell">
        <header className="flex items-center justify-between site-header">
          <a className="brand-link" href="#top" aria-label="cursi. home">cursi.</a>
          <nav aria-label="Main navigation" className="flex items-center nav-links">
            <a href="#apps">Apps</a>
            <a href="#studio">Studio</a>
            <ThemeSwitch />
          </nav>
        </header>
        <main id="main" tabIndex={-1}>
          <section id="top" className="hero" aria-labelledby="hero-title">
            <h1 id="hero-title" className="wordmark">{site.name}</h1>
            <div className="hero-bottom">
              <p className="hero-description">{site.tagline}</p>
              <div className="hero-index">
                <p>{site.lineup}</p>
                <a href="#apps" className="text-link">Explore the apps <ArrowDownRightIcon size={20} aria-hidden="true" /></a>
              </div>
            </div>
          </section>
          <section id="apps" className="apps-section" aria-labelledby="apps-title">
            <div className="section-heading flex items-baseline justify-between">
              <h2 id="apps-title">Our apps<span className="heading-period">.</span></h2>
              <span className="section-count" aria-label="2 apps">(02)</span>
            </div>
            <div className="app-grid grid grid-cols-1 md:grid-cols-[1.13fr_1fr]">
              {site.apps.map((app) => (
                <article key={app.id} id={app.id} className={`app-entry app-entry-${app.artwork}`} aria-labelledby={`${app.id}-title`}>
                  <div className={`artwork artwork-${app.artwork}`} aria-hidden="true">
                    {app.artwork === 'lasso' ? (
                      <div className="loop-composition"><div className="loop loop-back" /><div className="loop loop-front" /><div className="loop-shadow" /></div>
                    ) : (
                      <div className="lens-composition"><div className="lens-ring lens-outer" /><div className="lens-ring lens-middle" /><div className="lens-ring lens-inner" /><div className="lens-core" /></div>
                    )}
                  </div>
                  <div className="app-caption flex items-center justify-between gap-4">
                    <h3 id={`${app.id}-title`}>{app.name}</h3>
                    <AppLink name={app.name} url={app.url} />
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section id="studio" className="studio-section" aria-labelledby="studio-title">
            <p className="studio-label">The studio</p>
            <h2 id="studio-title">Independent by nature<span className="heading-period">.</span></h2>
            <div className="studio-bottom">
              <p>cursi. is an independent app studio<br className="desktop-break" /> for the Apple ecosystem.</p>
              <p className="next-copy">and what’s next<span aria-hidden="true">↗</span></p>
            </div>
          </section>
        </main>
        <footer className="site-footer flex items-center justify-between gap-6">
          <a href="#top" className="footer-wordmark" aria-label="cursi. Back to top">cursi.</a>
          <span>Independent apps. Made with care.</span>
          <span className="copyright">© {new Date().getFullYear()} cursi.</span>
        </footer>
      </div>
    </>
  );
}
