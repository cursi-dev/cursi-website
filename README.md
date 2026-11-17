# cursi.

<img src="public/brand/cursi-icon.png" width="72" height="72" alt="Símbolo da cursi.: c. branco sobre grafite" />

[![Website](https://img.shields.io/badge/site-cursi.dev-202020?style=flat-square)](https://cursi.dev)
[![Next.js](https://img.shields.io/badge/Next.js-16-202020?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-202020?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-202020?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-202020?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Google Fonts](https://img.shields.io/badge/Google_Fonts-Manrope-202020?style=flat-square&logo=googlefonts&logoColor=white)](https://fonts.google.com/specimen/Manrope)

Site do estúdio independente **cursi.**, que cria apps para o dia a dia, com atenção a cada plataforma: Apple, web e Android.
Construído com Next.js App Router, TypeScript e Tailwind CSS 4, com exportação estática.

Para preparar mudanças e executar as verificações, consulte
[CONTRIBUTING.md](CONTRIBUTING.md). Para reportar um problema de segurança,
consulte [SECURITY.md](SECURITY.md). O código é proprietário; veja a
[licença](LICENSE) e as condições aplicáveis a componentes e materiais de terceiros.

## Livro

`/livro/` apresenta **O Dr. Bicicletinha e a magia dos sorrisos**, de Patrick F. C.
Fonseca, com versão em inglês em `/en/book/`. O link Livro/Book fica na navegação.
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

| App | Proposta | Site oficial |
| --- | --- | --- |
| <img src="public/apps/linha.webp" width="48" height="48" alt="Ícone do linha." /> **linha.** | Planejar os dias, tarefas e listas com simplicidade. | [uselinha.com](https://uselinha.com) |
| <img src="public/apps/lasso-ri.webp" width="48" height="48" alt="Ícone do Lasso RI" /> **Lasso RI** | Organizar comunicados, documentos e eventos de relações com investidores. | [lassori.app](https://lassori.app) |
| <img src="public/apps/luneta.webp" width="48" height="48" alt="Ícone do Luneta" /> **Luneta** | Ajudar crianças e famílias a reconhecer e conversar sobre emoções. | [helloluneta.app](https://helloluneta.app) |

[![linha.](https://img.shields.io/badge/linha.-uselinha.com-202020?style=flat-square)](https://uselinha.com)
[![Lasso RI](https://img.shields.io/badge/Lasso_RI-lassori.app-202020?style=flat-square)](https://lassori.app)
[![Luneta](https://img.shields.io/badge/Luneta-helloluneta.app-202020?style=flat-square)](https://helloluneta.app)

O **linha.** está **Em QA**, com a web disponível e os apps para iPhone e Android em testes. Lasso RI e Luneta permanecem **Em desenvolvimento**. Plataformas e etapas foram atualizadas pelo fundador em 17/11/2026:

| App | Plataformas | Etapa ou lançamento previsto |
| --- | --- | --- |
| linha. | iPhone, Web, Android | Em QA |
| Lasso RI | iPhone, Web, Android e integração MCP | 1º semestre de 2027 |
| Luneta | iPhone, iPad | 2º semestre de 2027 |

O roadmap apresenta etapas atuais e previsões, sem confirmar publicação nas lojas. Status, plataformas e integrações usam etiquetas de texto e ícones Phosphor; cor é complementar. O MCP do Lasso RI aparece em violeta, com ícone de conexão, como integração Model Context Protocol. O cronograma usa linha horizontal no desktop e vertical no celular.

Os links levam aos sites dos produtos. Não indicam disponibilidade de download ou lançamento.

## Estrutura do site

A raiz `/` detecta o idioma preferido do navegador e abre `/pt-br/` para português
ou `/en/` para os demais idiomas. Uma escolha manual anterior tem prioridade. As URLs
explícitas sempre respeitam o idioma pedido, sem redirecionar novamente. O cabeçalho
oferece um link para trocar de idioma; ele funciona mesmo sem JavaScript.

Cada versão tem seis partes:

1. **Cabeçalho:** marca cursi., navegação para Apps e Estúdio, troca de idioma e aparência.
2. **Apresentação (`#top`):** proposta do estúdio e atalho para os apps.
3. **Apps (`#apps`):** ícone oficial, categoria, descrição e link para cada site. Toda a área do app é clicável.
4. **Roadmap (`#roadmap`):** previsões por produto, na mesma ordem dos apps.
5. **Estúdio (`#studio`):** apresentação do estúdio independente.
6. **Contato (`#contact`) e rodapé:** convite para conversar, e-mail da equipe, assinatura e retorno ao topo. O botão abre uma mensagem para `team@cursi.dev`, com assunto e corpo no idioma da página. A pessoa revisa e envia pelo próprio aplicativo de e-mail.

```text
.
├── app/
│   ├── (entry)/
│   │   ├── layout.tsx          # Documento da entrada neutra
│   │   └── page.tsx            # Detecção de idioma e conteúdo de fallback
│   ├── [locale]/
│   │   ├── layout.tsx          # HTML com lang correto e idiomas permitidos
│   │   └── page.tsx            # /en/ e /pt-br/, geradas estaticamente
│   ├── globals.css             # Tokens, tipografia, temas e responsividade
│   ├── manifest.ts             # Ícones e identidade para navegadores e dispositivos
│   ├── robots.ts               # robots.txt e referência ao sitemap
│   └── sitemap.ts              # URLs canônicas e alternâncias de idioma
├── components/
│   ├── home-page.tsx           # Composição compartilhada da landing page
│   ├── language-switch.tsx     # Troca manual e detecção na entrada
│   ├── site-document.tsx       # HTML, Manrope e tema antes do paint
│   └── theme-switch.tsx        # Aparência clara, automática ou escura
├── lib/
│   ├── i18n.ts                 # Textos EN/PT-BR e seleção de idioma
│   ├── seo.ts                  # Metadados e dados estruturados JSON-LD
│   └── site.ts                 # Nome, domínio, apps, ícones e URLs oficiais
├── public/
│   ├── apps/                   # Ícones oficiais WebP, 512 × 512
│   ├── brand/cursi-icon.png    # Imagem original aprovada do símbolo c., 1024 × 1024
│   ├── icons/                  # Derivações do símbolo, de 16 a 512 px
│   ├── fonts/manrope-OFL.txt   # Licença da fonte
│   ├── social/                 # Capas de compartilhamento EN/PT-BR, 1200 × 630
│   ├── _headers                # Cabeçalhos e cache para hospedagem estática
│   └── favicon.ico             # Favicon c. com 16, 32 e 48 px
├── scripts/generate-brand-assets.mjs # Gera ícones e capas a partir do original
├── tests/site.test.mjs          # Idiomas, HTML exportado, SEO e links
├── DESIGN.md                   # Regras visuais e escala compartilhada
├── PRODUCT.md                  # Propósito, público e princípios de UX
├── next.config.ts              # Exportação estática para out/
└── README.md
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

- **Apps e links:** edite `lib/site.ts`. Cada app tem `id`, `name`, `url`, `domain`, `icon`, `platforms`, `status` e `releaseWindow`, com `integrations` opcional para integrações como MCP. A ordem do array define cards, roadmap e dados estruturados; etapas e janelas traduzidas ficam em `lib/i18n.ts`. Categorias e descrições traduzidas ficam em `lib/i18n.ts`. Mantenha `url` e `domain` correspondentes e use URLs HTTPS.
- **Ícones:** coloque a arte oficial em `public/apps/` e atualize o campo `icon`. As imagens têm a mesma dimensão de exibição e espaço reservado para evitar saltos no layout.
- **Estilo:** os tokens em `app/globals.css` controlam cores, escala de espaços, tamanhos de texto, raios e controles. Consulte `DESIGN.md` antes de criar variações.
- **Tipografia:** Manrope variável, do [Google Fonts](https://fonts.google.com/specimen/Manrope), carregada por `next/font/google` em `components/site-document.tsx`. O Next.js baixa a fonte no build e a hospeda no próprio site; visitantes não fazem pedidos ao Google. A primeira compilação precisa de acesso ao Google Fonts.
- **Contato:** `site.email` em `lib/site.ts` define o destinatário. Os textos `contactSubject` e `contactBody` em `lib/i18n.ts` definem o e-mail preenchido por idioma. O link `mailto:` é gerado no HTML estático e funciona sem JavaScript.
- **Traduções:** edite as duas entradas de `translations` em `lib/i18n.ts`, incluindo textos, rótulos de acessibilidade, títulos e descrições de busca.
- **Logo e favicons:** o original aprovado fica em `public/brand/cursi-icon.png`. Após substituí-lo, execute `npm run brand:generate` para atualizar o favicon ICO, PNGs, ícone Apple e capas sociais dos dois idiomas. O gerador usa Sharp e preserva o desenho original. `site.logo` referencia a versão de 512 px usada nos dados estruturados.
- **SEO:** `lib/seo.ts` usa `site.url` para URLs canônicas, alternâncias de idioma, Open Graph, Twitter e dados estruturados. As imagens sociais ficam em `public/social/`.

### Origem dos ícones

As imagens são versões WebP otimizadas dos arquivos usados pelos próprios produtos:

- Lasso RI: [lassori.app/assets/lasso-icon.png](https://lassori.app/assets/lasso-icon.png).
- Luneta: [helloluneta.app/assets/app-icon.png](https://helloluneta.app/assets/app-icon.png).
- linha.: master aprovado Risco, [app-icon-1024.png](https://github.com/patrickfcf/linha/blob/main/public/brand/app-icon-1024.png), convertido para WebP de 512 px. Produto web em [uselinha.com](https://uselinha.com); não há link de loja anunciado.

As cores e o desenho dos ícones foram preservados. Eles identificam os produtos; não são capturas de tela.

## Publicação

O projeto não exige banco de dados, chaves de API nem variáveis de ambiente em runtime.

### Cloudflare Pages com Git integration

1. Em **Workers & Pages**, crie um projeto Pages e importe `patrickfcf/cursi-website`.
2. Selecione a branch de produção `main` e a raiz do repositório como diretório raiz.
3. Use o preset **Next.js (Static HTML Export)**, quando disponível, ou **None**.
4. Configure **Build command:** `npm run build`; **Build output directory:** `out`.
5. Defina **NODE_VERSION = 22**. O arquivo `.node-version` também fixa essa versão.
6. Publique e associe **cursi.dev** em **Custom domains**. Pushes posteriores em `main` acionam novos builds.

Use `out/` como saída. A exportação estática dispensa Workers, OpenNext, funções e bindings.

### Outra hospedagem estática

Execute `npm ci` e `npm run build` e publique o conteúdo de `out/` na raiz do domínio.
O Cloudflare Pages lê `public/_headers`, copiado para a saída, com cache longo apenas para assets com hash.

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
- JSON-LD descreve `Organization`, `WebSite`, `CollectionPage` e os três apps. Não inventa preços, avaliações nem disponibilidade.
- Open Graph e Twitter usam imagens PNG locais de 1200 × 630 com o símbolo c. aprovado e texto traduzido.
- Favicon ICO, PNG de 96 px para superfícies de busca, Apple Touch Icon de 180 px e manifest com ícones de 192/512 px usam o mesmo símbolo.
- `Organization.logo` identifica a imagem de marca de 512 × 512 por URL absoluta. Os arquivos ficam acessíveis aos rastreadores.
- Cabeçalhos semânticos, links descritivos, fontes locais e imagens compactas completam a base técnica.

Após publicar, o sitemap pode ser enviado ao Google Search Console da propriedade
`cursi.dev`. Isso depende do acesso à propriedade; este projeto não inclui credenciais
nem faz submissões automáticas. Dados estruturados ajudam a descrever o conteúdo e
não garantem resultados enriquecidos ou posição nas buscas.

## Validação

Os testes de regressão verificam prioridade da escolha manual, idioma do navegador,
fallback, conteúdo traduzido no HTML exportado, canonical, `hreflang`, JSON-LD,
links dos produtos, sitemap, robots, logo, favicons e manifest exportado. Execute depois do build:

```sh
npm run typecheck
npm run build
npm test
```

Na revisão visual, confira `320`, `390`, `768` e `1280` px, ambos os idiomas,
os três modos de aparência, persistência após recarregar, foco por teclado e links
dos três produtos. Métricas locais variam com dispositivo, rede e hospedagem.

## Referências

- [Exportação estática no Next.js](https://nextjs.org/docs/app/guides/static-exports)
- [Fontes no Next.js](https://nextjs.org/docs/app/getting-started/fonts)
- [Versões localizadas no Google Search](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Tailwind CSS com Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
- [Next.js estático no Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/)
- [Badges do Shields.io](https://shields.io/badges/static-badge)
