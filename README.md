# cursi.

Landing page real e responsiva de um estúdio independente de apps para o ecossistema Apple. Next.js App Router + TypeScript + Tailwind CSS 4, com exportação estática.

## Rodar localmente

Requer Node.js 22 LTS (ou posterior compatível) e npm.

```sh
npm ci
npm run dev
```

Abra http://localhost:3000. Para encerrar, pressione Ctrl+C.

## Gerar e conferir a versão de produção

```sh
npm run typecheck
npm run build
npm run preview
```

O build gera a pasta `out/`, que pode ser servida por qualquer hospedagem de arquivos estáticos. `preview` disponibiliza essa pasta na porta 3000. Encerre o servidor de desenvolvimento antes de usar a mesma porta.

## Editar

- `lib/site.ts`: textos principais e URLs dos apps. Substitua cada `url: null` por uma URL HTTPS confirmada. O link real aparece automaticamente; com `null`, aparece o texto não interativo “Link coming soon”.
- `app/page.tsx`: estrutura, seção do estúdio e composição dos apps. As três frases principais preservam a copy fornecida.
- `app/globals.css`: cores, tamanhos, espaços, responsividade, temas e transições. Todas as cores da interface usam variáveis CSS.
- `components/theme-switch.tsx`: aparência clara, automática ou escura. A preferência manual fica no navegador. Na opção automática, mudanças do sistema são acompanhadas pelo CSS.
- `app/layout.tsx`: título, descrição e metadados sociais. Acrescente URL canônica e imagem social quando houver domínio e material de marca confirmados.
- `public/icon.svg`: favicon tipográfico provisório, editável.
- `public/fonts/`: Geist auto-hospedada e sua licença SIL OFL.

As formas dos apps são composições editoriais abstratas em CSS, não ícones oficiais ou capturas dos produtos. Não há recursos, plataformas específicas por app, preços ou disponibilidade inventados. As formas podem ser substituídas por imagens reais em `public/` quando estiverem disponíveis.

## Publicar pelo GitHub

O projeto funciona sem banco de dados, chaves, serviços de API ou variáveis de ambiente.

### Cloudflare Pages (Git integration)

1. No painel do Cloudflare, abra **Workers & Pages → Create application → Pages → Import an existing Git repository**.
2. Autorize e selecione **patrickfcf/cursi-website**. Branch de produção: **main**. Diretório raiz: a raiz do repositório.
3. Escolha o preset **Next.js (Static HTML Export)**, se disponível, ou **None**.
4. Confirme **Build command: `npm run build`** e **Build output directory: `out`**.
5. Defina **NODE_VERSION = 22** nas variáveis de build. O arquivo `.node-version` também fixa essa versão.
6. Salve e publique. Os próximos pushes em `main` atualizam o site automaticamente.
7. Conecte seu domínio em **Custom domains** quando ele estiver confirmado.

Este é um site estático. Não precisa de adaptador Next.js para Workers, OpenNext, `next-on-pages`, funções ou bindings. Não use `.next` como saída no Pages.

### Outra hospedagem estática

Execute `npm ci` e `npm run build`, depois publique o conteúdo de `out/` na raiz do domínio. `public/_headers` define cabeçalhos de segurança básicos e cache longo somente para os assets com hash do Next.js. O Cloudflare Pages lê esse arquivo na saída.

Para hospedar em um subdiretório (por exemplo, GitHub Pages em `/cursi-website/`), configure `basePath` no Next.js e ajuste o caminho do favicon antes de gerar novamente.

## Acessibilidade e privacidade

HTML semântico, link de salto para o conteúdo, foco visível, navegação por teclado, ícones decorativos ocultos de leitores de tela e respeito a `prefers-reduced-motion`. Os temas seguem a preferência do sistema, com escolha manual persistida localmente. Nenhum rastreador, formulário, cookie ou fonte externa.

## Decisões visuais

Direção: landing page editorial monocromática para um estúdio indie, com tipografia sans marcante e espaço generoso. Variação 6/10, movimento 3/10 e densidade 2/10. A marca é texto, os painéis são retos e o controle de aparência é arredondado. Movimento apenas na entrada e no hover, sempre com alternativa sem animação.

## Referências técnicas

- [Exportação estática no Next.js](https://nextjs.org/docs/app/guides/static-exports)
- [Tailwind CSS com Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs)

- [Sites estáticos Next.js no Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/)

## Validação desta versão

Build de produção, TypeScript e auditoria npm passaram. Lighthouse local com perfil mobile: desempenho 98, acessibilidade 100, boas práticas 100 e SEO 100; LCP 2,3 s e CLS 0. São medidas locais, não uma garantia de desempenho da hospedagem. Verificados os layouts de 320, 390, 768 e 1280 px, navegação por âncoras, temas e persistência após recarregar.
