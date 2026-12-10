import { hashedAsset } from './generated/assets.mjs';

/** Edition and artwork: Ases da Literatura's official catalogue. See README.md. */
export const book = {
  title: 'O Dr. Bicicletinha e a magia dos sorrisos',
  author: 'Patrick F. C. Fonseca',
  authorFullName: 'Patrick Felipi Cursino Fonseca',
  publisher: 'Ases da Literatura',
  imprint: 'Asinha',
  isbn: '9786552287274',
  isbn10: '6552287275',
  published: '2026-01-15',
  year: '2026',
  pages: 60,
  cover: hashedAsset('books/dr-bicicletinha.webp'),
  publisherUrl: 'https://asesdaliteratura.com/catalogo/livros/o-dr-bicicletinha-e-a-magia-dos-sorrisos/',
  paths: { en: '/en/book/', 'pt-br': '/livro/' },
  stores: [
    { name: 'Amazon', url: 'https://www.amazon.com.br/dr-bicicletinha-magia-dos-sorrisos/dp/6552287275' },
    { name: 'Estante Virtual', url: 'https://www.estantevirtual.com.br/livro/o-dr-bicicletinha-e-a-magia-dos-sorrisos-S0U-7510-000-BK' },
    { name: 'Mercado Livre', url: 'https://www.mercadolivre.com.br/o-dr-bicicletinha-e-a-magia-dos-sorrisos-fonseca-patrick-felipi-cursino-ases-capa-mole/p/MLB69523982' },
    { name: 'Um Livro', url: 'https://loja.umlivro.com.br/o-dr--bicicletinha-e-a-magia-dos-sorrisos-7786468/p' },
  ],
  comparisonUrl: 'https://booklover.com.br/o-dr-bicicletinha-e-a-magia-dos-sorrisos-patrick-felipi-cursino-fonseca/',
} as const;
