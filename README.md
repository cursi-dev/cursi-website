<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/brand/cursi-wordmark-dark.svg">
  <img src="public/brand/cursi-wordmark-light.svg" width="196" alt="cursi.">
</picture>

[![Website](https://img.shields.io/badge/site-cursi.dev-202020?style=flat-square)](https://cursi.dev)
[![Next.js](https://img.shields.io/badge/Next.js-16-202020?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-202020?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-202020?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-202020?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Allo](https://img.shields.io/badge/type-Allo-3a50ca?style=flat-square)](https://joshpuckett.me)

Site do estúdio independente **cursi.**, que cria apps para o dia a dia, com atenção a cada plataforma: Apple, web e Android.
Construído com Next.js App Router, TypeScript e Tailwind CSS 4, com exportação estática.

Para preparar mudanças e executar as verificações, consulte
[CONTRIBUTING.md](CONTRIBUTING.md). Para reportar um problema de segurança,
consulte [SECURITY.md](SECURITY.md). O código é proprietário; veja a
[licença](LICENSE) e as condições aplicáveis a componentes e materiais de terceiros.

## Marca

<img src="public/brand/cursi-appicon-light.svg" width="72" height="72" alt="Símbolo Ponto justo" />

**Ponto justo** é a identidade da cursi. A cor do ponto segue o fundo: `#3A50CA` sobre
claro e `#9EAEFF` sobre ultramarino ou escuro. A regra vale para o logotipo, o símbolo,
o ícone, o avatar e o favicon.
O ponto se encaixa na curva inferior do “c”. No logotipo, o ponto final tem o mesmo diâmetro do pingo do “i”.
A tipografia de apoio é a Allo Friendly.

[Ícone em SVG](public/brand/cursi-appicon-light.svg) · [Ícone em PNG 1024 × 1024](public/brand/cursi-icon.png) · [Logotipo em SVG](public/brand/cursi-wordmark-light.svg)

[Guia da marca](https://cursi.dev/marca/) · [English brand guide](https://cursi.dev/en/brand/) · [Baixar kit completo](https://cursi.dev/brand/cursi-brand.zip)

Os guias são acessíveis pelo rodapé. Os textos estão em `lib/brand.ts` e a
apresentação em `components/brand-page.tsx`. O kit inclui o logotipo, o símbolo,
as composições horizontal e compacta, o avatar, os ícones e o favicon.

## Livro

`/livro/` apresenta **O Dr. Bicicletinha e a magia dos sorrisos**, de Patrick F. C.
Fonseca, com versão em inglês em `/en/book/`. O livro saiu da navegação principal
e aparece na faixa abaixo do estúdio e no rodapé.
As páginas são exportadas como HTML completo e preservam o idioma ao trocar de tema
e a página do livro ao trocar de idioma. A edição anunciada é em português.

Dados em `lib/book.ts`; textos em `lib/i18n.ts`; apresentação em
`components/book-page.tsx`. Inclui sinopse adaptada, autor, ficha técnica, quatro
livrarias, o comparador Booklover e o catálogo da editora. Preços e estoque ficam
nas lojas. Há canonical, hreflang, sitemap, metadados sociais e JSON-LD `Book`.

Fontes consultadas em 27/10/2026:

- [Catálogo oficial da Ases da Literatura](https://asesdaliteratura.com/catalogo/livros/o-dr-bicicletinha-e-a-magia-dos-sorrisos/): título, autor, selo Asinha, ISBN 9786552287274, publicação em 15/01/2026, 60 páginas e sinopse.
- [Um Livro](https://loja.umlivro.com.br/o-dr--bicicletinha-e-a-magia-dos-sorrisos-7786468/p): 1ª edição, capa comum e idioma português.
- [Amazon](https://www.amazon.com.br/dr-bicicletinha-magia-dos-sorrisos/dp/6552287275): identificador ISBN-10 6552287275, correspondente ao ISBN-13 desta edição.
- [Capa oficial](https://asesdaliteratura.com/catalogo/wp-content/uploads/2026/03/CapaFrente_9786552287274-1.webp), salva em `public/books/dr-bicicletinha.webp`. Preservar a arte e as proporções.
- [Perfil do autor no Clube de Autores](https://clubedeautores.com.br/livros/autores/patrick-fonseca): atuação como doutor palhaço na ONG Presente de Alegria e inspiração para a escrita infantil.

Não confundir com a edição independente de 2025, ISBN 9786598688448.
Para regenerar os dois cards sociais de 1200 × 630 a partir da capa: `npm run book:generate`.
Os arquivos gerados em `public/social/book-*.png` são versionados.

## Apps

Para revisar disponibilidade, planos e encaminhamento de suporte, consulte o [guia de assinaturas dos aplicativos](docs/app-subscriptions.md).

| App | Proposta | Saiba mais |
| --- | --- | --- |
| <img src="public/apps/linha.webp" width="48" height="48" alt="Ícone do Linha" /> **Linha** | Organize a semana com uma tarefa por linha e guarde o que pode esperar em listas sem data. | [uselinha.com](https://uselinha.com) |
| <img src="public/apps/lirumo.webp" width="48" height="48" alt="Ícone do Lirumo" /> **Lirumo** | Acompanhar gastos, uso e renovações de assinaturas de IA. | [Prévia do Lirumo](https://cursi.dev/pt-br/#lirumo) |
| <img src="public/apps/luneta.webp" width="48" height="48" alt="Ícone do Luneta" /> **Luneta** | Seu filho pode mostrar como se sente e o que ajudaria naquele momento. Vocês escolhem quando conversar. | [helloluneta.app](https://helloluneta.app) |
| <img src="public/apps/lasso-ri.webp" width="48" height="48" alt="Ícone do Lasso RI" /> **Lasso RI** | O Lasso RI reúne comunicados, proventos e eventos por empresa. A prévia usa dados de exemplo. | [lassori.app](https://lassori.app) |

[![Linha](https://img.shields.io/badge/Linha-uselinha.com-202020?style=flat-square)](https://uselinha.com)
[![Lirumo](https://img.shields.io/badge/Lirumo-cursi.dev-202020?style=flat-square)](https://cursi.dev/pt-br/#lirumo)
[![Luneta](https://img.shields.io/badge/Luneta-helloluneta.app-202020?style=flat-square)](https://helloluneta.app)
[![Lasso RI](https://img.shields.io/badge/Lasso%20RI-lassori.app-202020?style=flat-square)](https://lassori.app)

| App | Plataformas | Etapa em português | Etapa em inglês |
| --- | --- | --- | --- |
| Linha | iPhone, Web, Android | Em desenvolvimento | In development |
| Lirumo | Mac, iPhone | Em design | In design |
| Luneta | iPhone, iPad | Na sequência | Up next |
| Lasso RI | iPhone, Web, Android | Na sequência | Up next |

A ordem indica prioridade. Os cartões mostram a etapa de cada app sem estimar datas.
O botão do Linha abre a versão web disponível. O Lirumo oferece uma prévia para Mac
na própria página. Luneta e Lasso RI têm sites próprios. A integração MCP do Lasso RI
está nos planos.

## Estrutura do site

A raiz `/` detecta o idioma preferido do navegador e abre `/pt-br/` para português
ou `/en/` para os demais idiomas. Uma escolha manual anterior tem prioridade. As URLs
explícitas sempre respeitam o idioma pedido, sem redirecionar novamente. O cabeçalho
oferece um link para trocar de idioma; ele funciona mesmo sem JavaScript.

Cada versão tem estas partes:

1. **Cabeçalho:** wordmark, Apps, Estúdio e Contato, idioma e aparência. No celular, idioma e aparência ficam na mesma linha do wordmark.
2. **Apresentação (`#top`):** título em duas linhas, o que os apps fazem, dois convites e os quatro apps com etapa.
3. **Apps (`#apps`):** vitrines alternadas, com tela do produto, etapa, plataformas e um link para o site do produto ou uma prévia local. Não há lojas nem um roadmap separado.
4. **Estúdio (`#studio`):** bloco escuro com três princípios, e a faixa do livro.
5. **Contato (`#contact`) e rodapé:** convite, `mailto:team@cursi.dev` real no HTML, e links para a marca e o livro. URLs sem página caem numa 404 bilíngue (`app/global-not-found.tsx`), com atalhos para `/pt-br/` e `/en/`.

```text
.
├── app/
│   ├── (entry)/                # Entrada neutra e detecção de idioma
│   ├── (pt)/                   # /marca/ e /livro/
│   ├── (en)/                   # /en/brand/ e /en/book/
│   ├── [locale]/               # /en/ e /pt-br/
│   ├── global-not-found.tsx    # 404 bilíngue
│   ├── globals.css             # Tokens, Allo, temas e o mockup aprovado
│   ├── manifest.ts             # Ícones Ponto justo
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── home-page.tsx           # Herói, vitrines, estúdio, faixa do livro e contato
│   ├── brand-page.tsx          # Guia e downloads em /marca/ e /en/brand/
│   ├── book-page.tsx
│   ├── site-chrome.tsx         # Cabeçalho e rodapé
│   ├── site-document.tsx       # HTML, Allo e tema antes do paint
│   ├── wordmark.tsx            # Logotipo claro/escuro
│   ├── contact-actions.tsx     # mailto real, com email_off
│   ├── language-switch.tsx
│   └── theme-switch.tsx        # Ciclo sistema, claro e escuro
├── fonts/
│   ├── AlloVariableFriendly.woff2
│   └── Allo-OFL.txt
├── lib/
│   ├── brand.ts                # Textos, cores e rotas do guia
│   ├── font.ts                 # next/font/local
│   ├── i18n.ts
│   ├── seo.ts
│   ├── site.ts                 # Apps, telas, ordem e etapas
│   └── theme.ts
├── public/
│   ├── apps/                   # Ícones 512 e 216, e as telas dos quatro apps
│   ├── brand/                  # Vetores, PNGs e cursi-brand.zip
│   ├── icons/                  # PNG 16–512 e Apple touch, gerados do favicon SVG
│   ├── fonts/Allo-OFL.txt
│   ├── social/                 # Capas 1200×630 do estúdio e do livro
│   ├── _headers                # Segurança; cache longo só em /media (nomes com hash)
│   └── favicon.ico
├── scripts/
│   ├── generate-brand-assets.mjs
│   └── generate-book-assets.mjs
├── tests/site.test.mjs
├── DESIGN.md
├── PRODUCT.md
└── next.config.ts              # output: export e globalNotFound
```

## Rodar localmente

Requer **Node.js 22 LTS** e npm. As versões de Node estão em `.node-version` e `.nvmrc`.

```sh
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Para encerrar, pressione `Ctrl+C`.

## Conferir a versão de produção

```sh
npm run typecheck
npm run build
npm test
npm run preview
```

O build gera `out/`, que pode ser servido por qualquer hospedagem de arquivos estáticos.
O preview usa a porta 3000; encerre o servidor de desenvolvimento antes de iniciá-lo.

## Editar conteúdo e aparência

- **Apps e links** — `site.apps` em `lib/site.ts` define a ordem e a etapa de cada app. Edite os rótulos de `statuses` em `lib/i18n.ts` nos dois idiomas. Preserve `#lasso-ri` e `lassori.app`. O Lirumo usa uma prévia local de Mac, com `url` e `domain` nulos. O JSON-LD aponta para a seção do produto em cada idioma. Após mudar nomes ou ordem, revise o texto de apresentação e as descrições e rode `npm run brand:generate` para atualizar as capas de compartilhamento.
- **Ícones e telas** — Os ícones de 512 e 216 px e as capturas em WebP ficam em `public/apps/`. A página usa cópias com hash em `/media/`. Rode `npm run assets:hash` após trocar um arquivo de imagem.
- **Estilo:** os tokens em `app/globals.css` controlam cores, tipo e temas. O acento é `#3a50ca` no claro e `#9eaeff` no escuro. Consulte `DESIGN.md` antes de reabrir espaços que o mockup deixa encostados.
- **Tipografia:** Allo variável (OFL), o mesmo arquivo do Linha, em `fonts/AlloVariableFriendly.woff2`, carregada por `next/font/local` em `lib/font.ts`. A licença está ao lado da fonte e em `public/fonts/Allo-OFL.txt`. O logotipo é um desenho vetorial próprio.
- **Contato:** `site.email` é `team@cursi.dev`. O HTML publica um `mailto:` real, com assunto e corpo traduzidos, entre `<!--email_off-->` e `<!--/email_off-->`. Desligue a ofuscação de e-mail do Cloudflare em cursi.dev (Scrape Shield). Sem isso, o Cloudflare pode trocar o link por um script. O e-mail no JSON-LD fica dentro de `<script>` e em geral não é reescrito.
- **Traduções:** edite as duas entradas de `translations` em `lib/i18n.ts`, inclusive rótulos de acessibilidade, títulos e descrições.
- **Logo e favicons** — Os vetores originais ficam em `public/brand/`. Após edições, execute `npm run brand:generate` para recriar os PNGs, o ICO, o ZIP da marca, as quatro capas sociais do site e do livro e os arquivos com hash. O comando atualiza também as cópias usadas pelo manifest e por `site.logo`. Versione os resultados com os vetores.
- **SEO:** `lib/seo.ts` monta canonical, hreflang, Open Graph, Twitter e JSON-LD. As imagens sociais têm 1200×630.

### Origem dos ícones

O build estático usa o Sharp local para gerar variantes AVIF e WebP dos ícones, das telas nos dois temas e da capa. O navegador escolhe a largura via `picture`, `srcset` e `sizes`. Na página inicial a miniatura ocupa 84 px. Nas páginas do livro a capa tem prioridade de carregamento e chega a 340 px de largura em CSS. O WebP original fica disponível para compatibilidade.

Os comandos `npm run dev`, `npm run typecheck` e `npm run build` geram `lib/generated/responsive.json` e `public/media/responsive/`. Esses arquivos derivados são locais e ficam fora do Git. O hash no nome permite o cache imutável de `/media/*`. Cada variante deve ser menor que a imagem de origem e não pode incluir EXIF ou XMP. Ao trocar a arte, remova esses metadados do original, rode `npm run assets:hash` e inclua as mudanças dos arquivos rastreados. Depois confira o build com `npm test`.

O processamento dispensa transformações em tempo de requisição. A exportação funciona sem o endpoint de imagens do Next.js e sem ativar o Polish.

As imagens são versões WebP otimizadas dos arquivos usados pelos próprios produtos:

- Lasso RI: prancheta com três barras, aprovada em 18/12/2026. Guia completo em [lassori.app/marca](https://lassori.app/marca/).
- Luneta: luneta de frente, aprovada em 18/12/2026. As telas do app ainda mostram a luneta anterior, que muda na fase 2.
- Linha: linhas cruzadas, aprovadas em 18/12/2026. Produto web em [uselinha.com](https://uselinha.com); não há link de loja anunciado.
- Lirumo: anel de uso com dois olhos redondos, aprovado em 18/12/2026. Guia completo em `Docs/BRAND.md`, no repositório do app. As telas do iPhone são do build Release no simulador (iOS 27.2). As do Mac vêm da demonstração, com dados fictícios.

As vitrines preservam as telas de iPhone de cada produto. Os quatro apps têm versões clara e escura. O Lirumo mostra o primeiro acesso no iPhone e dados de demonstração na prévia do Mac. Ambos acompanham o tema do site.

## Publicação

O projeto não exige banco de dados, chaves de API nem variáveis de ambiente em runtime.

### Cloudflare Pages com Git integration

1. Em **Workers & Pages**, crie um projeto Pages e importe `cursi-dev/cursi-website`.
2. Selecione a branch de produção `main` e a raiz do repositório como diretório raiz.
3. Use o preset **Next.js (Static HTML Export)**, quando disponível, ou **None**.
4. Configure **Build command:** `npm run build`; **Build output directory:** `out`.
5. Defina **NODE_VERSION = 22**. O arquivo `.node-version` também fixa essa versão.
6. Publique e associe **cursi.dev** em **Custom domains**. Pushes posteriores em `main` acionam novos builds.

Use `out/` como saída. A exportação estática dispensa Workers, OpenNext, funções e bindings.

### Outra hospedagem estática

Execute `npm ci` e `npm run build` e publique o conteúdo de `out/` na raiz do domínio.
O Cloudflare Pages lê `public/_headers`, copiado para a saída. `/_next/static` e `/media` ficam imutáveis por um ano. `npm run assets:hash` (também no `prebuild`) copia as telas, ícones, wordmarks e capas para `public/media/<nome>.<hash>.<ext>` e grava `lib/generated/assets.mjs`. A página, o manifest e as metatags apontam para esses nomes, então uma troca de arquivo vira uma URL nova. `/favicon.ico`, o ícone da Apple e os caminhos estáveis em `/apps`, `/icons`, `/brand`, `/social` e `/books` ficam com `max-age=300` e `must-revalidate`.

Para um subdiretório, configure `basePath` em `next.config.ts` e revise caminhos absolutos
para ícones, favicon e metadados antes de compilar.

## Acessibilidade e privacidade

HTML semântico, salto para conteúdo, foco visível, navegação por teclado, controles de
44 × 44 px, textos legíveis e respeito a `prefers-reduced-motion`. Os links externos
anunciam a abertura em nova aba e usam `noopener noreferrer`.

O tema acompanha o sistema ou a escolha manual. Tema e idioma usam apenas `localStorage` para lembrar preferências. Não há
rastreadores, formulário, cookies ou fontes externas em runtime. Os badges do Shields.io
ficam apenas neste README.

## SEO e idiomas

- `/en/` e `/pt-br/` têm HTML estático completo e `lang` correto antes de qualquer JavaScript.
- Título, descrição e metadados sociais traduzidos por idioma.
- Canonical próprio, `hreflang` recíproco para `en`, `pt-BR` e entrada `x-default`.
- A raiz mantém conteúdo de fallback e canonical para `/en/`, evitando uma terceira cópia canônica.
- [Sitemap](https://cursi.dev/sitemap.xml) com ambas as versões e alternâncias de idioma.
- [robots.txt](https://cursi.dev/robots.txt) permite indexação e informa o sitemap.
- JSON-LD descreve `Organization`, `WebSite`, `CollectionPage` e os quatro apps. Não inventa preços, avaliações nem disponibilidade.
- Open Graph e Twitter usam imagens PNG locais de 1200 × 630 com a assinatura Ponto justo e a frase traduzida.
- O ICO reúne os PNGs de 16, 32 e 48 px. Os dois menores usam o desenho especial `cursi-favicon.svg`. Os de 48 a 128 px usam `cursi-appicon-light.svg` com cantos transparentes. O Apple Touch Icon de 180 px, o `cursi-icon.png` e os ícones do manifest (192 e 512) ficam quadrados, de borda a borda. O manifest também tem um ícone `maskable` de 512 px, com o desenho dentro da área segura.
- A 404 não entra no sitemap e pede `noindex`.
- `Organization.logo` identifica a imagem de marca de 512 × 512 por URL absoluta. Os arquivos ficam acessíveis aos rastreadores.
- Cabeçalhos semânticos, links descritivos, fontes locais e imagens compactas completam a base técnica.

Após publicar, o sitemap pode ser enviado ao Google Search Console da propriedade
`cursi.dev`. Isso depende do acesso à propriedade; este projeto não inclui credenciais
nem faz submissões automáticas. Dados estruturados ajudam a descrever o conteúdo e
não garantem resultados enriquecidos ou posição nas buscas.

## Validação

Os testes de regressão verificam prioridade da escolha manual, idioma do navegador,
fallback, conteúdo traduzido no HTML exportado, canonical, `hreflang`, JSON-LD,
ordem, etapas e links dos produtos, ausência de previsões de lançamento, sitemap, robots, logo, favicons e manifest exportado. Execute depois do build:

```sh
npm run typecheck
npm run build
npm test
```

Na revisão visual, confira `320`, `390`, `768` e `1280` px, ambos os idiomas,
os três modos de aparência, persistência após recarregar, foco por teclado e links
dos quatro produtos. Métricas locais variam com dispositivo, rede e hospedagem.

## Referências

- [Exportação estática no Next.js](https://nextjs.org/docs/app/guides/static-exports)
- [Fontes no Next.js](https://nextjs.org/docs/app/getting-started/fonts)
- [Versões localizadas no Google Search](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Tailwind CSS com Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
- [Next.js estático no Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/)
- [Badges do Shields.io](https://shields.io/badges/static-badge)

## Canais públicos

[Suporte, contato institucional e privacidade](docs/contacts.md) têm rotas próprias em português e inglês.
