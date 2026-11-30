# Menu digital de serviços e preços (`/menu`)

## Intenção

Um link próprio para enviar por WhatsApp e Instagram. O cliente encontra o serviço, vê o preço e o que está incluso, e pede orçamento.

## Metas, não metas e o que seria falha

- **Metas:** preço fácil de achar no celular; identidade da VERSO*; mensagem de WhatsApp já com o nome do serviço; prévia boa ao compartilhar.
- **Não metas:** login, banco de dados, painel, pagamento online, redesenho do portfólio.
- **Falha:** preço diferente da tabela, informação inventada ou preço difícil de achar.

## Restrições

- Vue 3, TypeScript, Vite e pré-renderização já existentes. Sem dependências novas.
- Fonte dos preços: as 13 artes da tabela comercial 2026. Nenhum preço, prazo ou item é criado.
- A tabela não tem preço mínimo e recomendado, nem prazo por serviço.

## Caminhos considerados

| Caminho | Troca |
| --- | --- |
| **A. Rota `/menu` no mesmo projeto (escolhido)** | Reaproveita marca, SEO e publicação. Divide o deploy com o site. |
| B. Projeto Cloudflare Pages separado | Independente, mas duplica identidade e manutenção. |

A opção A foi aprovada pela equipe.

## Página

1. **Cabeçalho próprio:** logo, atalhos por categoria e botão de contato. Sem a navegação, o rodapé, o botão flutuante e o cursor personalizado do portfólio.
2. **Apresentação:** duas ou três linhas sobre o estúdio de design e tecnologia.
3. **Filtro por categoria:** Tudo, Pacotes, Web (12), Branding (9), Social media (11), Audiovisual (8), Publicidade (7), UI/UX (7), Materiais gráficos (13), Complementares (11), Suporte mensal, Assistência avulsa.
4. **Pacotes:** START, BRAND, SOCIAL, BUSINESS ("Mais completo") e ADS, em cards.
5. **Categorias:** lista compacta com nome, descrição, preço, tipo de cobrança e botão "Orçar".
6. **Suporte e manutenção:** Essencial, Pro ("Mais pedido") e Premium lado a lado.
7. **Assistência avulsa:** 12 itens, com "a partir de" onde a arte usa.
8. **Como funciona:** pagamento, ajustes, validade, prazo, itens à parte e acréscimos.
9. **Contato:** chamada, WhatsApp, Instagram `@versostudioss` e `contato.versostudio@gmail.com`.

No celular, cada linha mostra nome e preço primeiro, sem rolagem horizontal.

Sem JavaScript, a página mostra todo o conteúdo. O filtro é um acréscimo.

## Decisões comerciais da equipe

- **Cobrança por mês:** planos Essencial, Pro e Premium, pacote SOCIAL, "Manutenção de site" (R$ 120) e "Calendário de conteúdo" (R$ 180).
- **Pacotes:** START, BRAND e BUSINESS por projeto; ADS por campanha.
- **Demais itens:** avulsos.
- **Domínio:** os dois preços aparecem com os nomes originais (R$ 120 na configuração, R$ 80 na publicação).
- **Hospedagem:** "Conta no nome do cliente; custos de terceiros, se houver, são à parte."
- **Urgência:** +30% nas condições gerais; +50% apenas na assistência no mesmo dia.
- **Pacotes sem a frase "sai mais em conta".**
- **Entrada:** 50% para começar e 50% na entrega, no menu e no site atual.
- **WhatsApp:** `5514997177774`.

Observações mantidas das artes: itens à parte de cada categoria; domínio pago pelo cliente (cerca de R$ 40/ano); plano anual (pague 10 meses, leve 12, sem fidelidade); sites de terceiros sob análise.

## Serviço novo, fora das artes: Gestão de redes sociais

Pedido pela equipe em 30/11/2026. Aparece na categoria Social media, que passa a ter 12 itens.

- **O que faz:** gerencia o perfil do cliente, cria as artes, publica e responde, como uma agência.
- **Preço:** "Sob consulta", até a equipe definir um valor.
- **Cobrança:** por mês.
- **À parte:** gestão de anúncios e verba de mídia (mesma observação de Publicidade).

## Escolhas de quem implementa

- "Sistemas sob medida" aparece como "Sob consulta".
- Dados do menu em `src/content/menu.ts`, separados de `services.ts`.
- O número de WhatsApp vira padrão em `src/config/site.ts`; `VITE_WHATSAPP_NUMBER` continua valendo por cima. Com isso, os botões do portfólio também passam a abrir o WhatsApp.
- Entrada: ajustar `src/config/commercial.ts` para 50% e 50%.
- Título, descrição e imagem de compartilhamento próprios (`scripts/make-og-image.mjs`); favicon atual.
- O menu entra no sitemap. O portfólio não ganha link para ele.
- Aviso de consentimento de analytics mantido.

## Verificação

`npm run build` e `npm test` com a rota `/menu`: larguras de 320 a 1920 px, teclado e foco, axe, console, links de WhatsApp e conteúdo sem JavaScript. Os preços da página são conferidos um a um com as artes.

## Publicação

Trabalho no branch `menu-digital`. Link previsto: `https://verso-e5t.pages.dev/menu`. Commit, push e publicação só com autorização.
