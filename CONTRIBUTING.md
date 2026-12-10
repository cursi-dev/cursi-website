# Contribuindo com o site da cursi.

Este repositório contém o site estático da cursi. Leia [AGENTS.md](AGENTS.md),
[PRODUCT.md](PRODUCT.md) e [DESIGN.md](DESIGN.md) antes de alterar conteúdo,
código ou identidade visual.

## Preparação e validação

Use Node.js 22 e npm, conforme `.node-version` e `.nvmrc`:

```sh
npm ci
npm run dev
```

Antes de abrir um pull request, confira as mudanças e execute:

```sh
npm run typecheck
npm run build
npm test
git diff --check
```

O teste depende dos arquivos estáticos produzidos pelo build. A fonte Allo
está em `fonts/AlloVariableFriendly.woff2`, então a compilação não baixa fontes.
Depois de trocar o símbolo, rode `npm run brand:generate`. Consulte o [README](README.md)
para a revisão de idiomas, acessibilidade e aparência. O herói sem recuo lateral,
o encontro do último app com o estúdio e o contato encostado na faixa do livro
seguem o mockup aprovado; não reabra esses espaços. Os alvos do rodapé continuam
com 44px.

## Mudanças e revisão

Crie uma branch a partir da branch principal atualizada e abra um pull request
com escopo claro, explicação das alterações e resultados das verificações.
Preserve os idiomas inglês e português e as fontes dos dados publicados.
Não inclua credenciais, dados pessoais ou artefatos locais. Alterações de
segurança devem seguir [SECURITY.md](SECURITY.md).

A publicação é feita pela integração da hospedagem após alterações na branch
de produção; abrir um PR não autoriza merge ou publicação.
