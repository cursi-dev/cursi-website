# Canais públicos da cursi.

| Finalidade | Endereço | Português | Inglês |
| --- | --- | --- | --- |
| Ajuda e feedback | support@cursi.dev | [/support/](https://cursi.dev/support/) | [/en/support/](https://cursi.dev/en/support/) |
| Estúdio, imprensa e parcerias | team@cursi.dev | [/contact/](https://cursi.dev/contact/) | [/en/contact/](https://cursi.dev/en/contact/) |
| Dados deste site | support@cursi.dev | [/privacy/](https://cursi.dev/privacy/) | [/en/privacy/](https://cursi.dev/en/privacy/) |

A seção de contato da página inicial mantém o fragmento `#contact`. Relatos de segurança seguem [SECURITY.md](../SECURITY.md). Cada aplicativo mantém seus próprios canais no site do produto.

## Manutenção

Edite `site.supportEmail` e `site.email` em `lib/site.ts`. As traduções e rotas vêm de `lib/help.ts`. Atualize a tabela, os testes e as referências na documentação junto com o código.

Os links de e-mail funcionam no HTML estático. Preserve os comentários `email_off` e confira se o endereço exibido coincide com o destinatário. A cópia pela área de transferência é opcional e requer um contexto seguro no navegador. O site não envia mensagens pelo servidor.

Rode `npm run typecheck`, `npm run build` e `npm test`. Valide a navegação por teclado e a troca de idiomas na prévia. A versão de produção no Cloudflare Pages acompanha a branch principal.
