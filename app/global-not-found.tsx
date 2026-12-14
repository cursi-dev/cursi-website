import type { Metadata } from 'next';
import { Wordmark } from '@/components/wordmark';
import { pageMetadata } from '@/lib/seo';
import { allo } from '@/lib/font';
import { themeScript } from '@/lib/theme';
import '@/app/globals.css';

export const metadata: Metadata = {
  title: 'Página não encontrada · Page not found | cursi.',
  description: 'Esse endereço não existe. This address does not exist.',
  robots: { index: false, follow: false },
  icons: pageMetadata('pt-br').icons,
};

export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={allo.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <main className="not-found">
          <a className="brand-link" href="/pt-br/" aria-label="cursi."><Wordmark /></a>
          <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" />404</p>
          <h1>
            <span lang="pt-BR">Página não encontrada.</span>{' '}
            <span className="hero-accent" lang="en">Page not found.</span>
          </h1>
          <p lang="pt-BR">Esse endereço não existe. Volte para o estúdio.</p>
          <p lang="en">This address doesn’t exist. Head back to the studio.</p>
          <div className="cta-row">
            <a className="btn btn-primary" href="/pt-br/">cursi. em português</a>
            <a className="btn btn-secondary" href="/en/" lang="en">cursi. in English</a>
          </div>
        </main>
      </body>
    </html>
  );
}
