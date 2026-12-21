# Como apresentar planos dos aplicativos

O site da cursi. é um catálogo de produtos. Cada aplicativo informa suas
condições de uso e, quando disponível, gerencia o acesso pelo canal da compra.
Não há uma assinatura conjunta anunciada neste catálogo.

## Encaminhamento por produto

| Aplicativo | Destino de referência | Limite da comunicação |
| --- | --- | --- |
| Linha | [Site do Linha](https://uselinha.com/) | Conferir os planos atuais no produto. A disponibilidade na web não comprova a disponibilidade nas lojas. |
| Lirumo | Prévia em [português](https://cursi.dev/pt-br/#lirumo) e [inglês](https://cursi.dev/en/#lirumo) | Registrar gastos com serviços de IA é uma função do app. Isso não significa que a prévia esteja à venda. |
| Luneta | [Site do Luneta](https://helloluneta.app/) | Direcionar dúvidas de compra ao responsável. Não anunciar assinatura, compartilhamento ou recursos sem confirmação do produto. |
| Lasso RI | [Site do Lasso RI](https://lassori.app/) | Uma demonstração com dados de exemplo não comprova cobertura de mercado, venda ou acesso a integrações. |

## Suporte e gestão

Identificar apenas o produto, a plataforma e o tipo de solicitação antes de
encaminhar a pessoa ao suporte adequado. Preservar os [canais públicos](contacts.md)
e distinguir suporte de contato institucional. Não solicitar cartão, senha,
recibo, identificador de transação, dados financeiros ou informações de crianças.

Uma assinatura pertence ao produto comprado. Quando houver venda ativa, indicar
o canal original para gestão de renovação. Quem já pagou e perdeu acesso precisa
de orientação de recuperação ou restauração antes de tentar uma nova compra.
Distinguir cancelamento de renovação, reembolso e exclusão de conta. O catálogo
não consulta a conta da pessoa nem determina se uma compra foi concluída.

## Checklist para mudar um cartão do catálogo

- [ ] Confirmar a disponibilidade na versão publicada de cada plataforma. Uma prévia, lista de espera ou versão de teste não comprova lançamento.
- [ ] Manter nome, estágio, destino e condições coerentes em `/pt-br/` e `/en/`, inclusive nos textos acessíveis e metadados.
- [ ] Preferir o link para os planos do próprio produto. Se houver preço aprovado para o site, conferir moeda, região, total cobrado, período, renovação e condições da oferta. Nunca inferir moeda pelo idioma.
- [ ] Verificar o que continua gratuito. Evitar qualquer promessa de acesso aos demais produtos ou de sincronização entre canais sem validação.
- [ ] Conferir links do catálogo e dos canais de suporte sem parâmetros pessoais. Manter a navegação utilizável sem JavaScript e por teclado.
- [ ] Rodar `npm run typecheck`, `npm run build`, `npm test` e `git diff --check`. Conferir os dois idiomas na prévia local.

Se uma oferta sair do ar, retirar as chamadas afetadas de ambos os idiomas.
Preservar os destinos de suporte, restauração e gestão para compras anteriores.
A reversão de um texto do catálogo não cancela direitos dos assinantes.
