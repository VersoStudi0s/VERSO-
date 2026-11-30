# Menu digital `/menu` Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publicar a rota `/menu`, um catálogo de serviços e preços da VERSO* com pedido de orçamento pelo WhatsApp.

**Architecture:** Rota nova no site Vue existente, pré-renderizada como as demais. Os dados ficam em `src/content/menu.ts`; a página usa componentes próprios e um layout sem o cabeçalho e o rodapé do portfólio.

**Tech Stack:** Vue 3, TypeScript, Vite 8, Vue Router 5, Playwright, axe. Sem dependências novas.

**Spec:** `docs/superpowers/specs/2026-11-30-menu-digital-design.md`

## Global Constraints

- Preços, nomes, descrições e observações: copiados das artes aprovadas (tabela de preços 2026). Nada é inventado.
- WhatsApp `5514997177774`; e-mail `contato.versostudio@gmail.com`; Instagram `versostudioss`.
- Cores e fontes só pelos tokens de `src/styles/tokens.css`; botões pelas classes de `utilities.css`.
- Sem links `#` vazios, sem script inline (CSP de `public/_headers`).
- Branch `menu-digital`. Commit, push e publicação só com autorização da equipe; por isso o plano não tem passos de commit.

## Review Focus

1. Tela de 320 px com nome longo ("Configuração de domínio e hospedagem"): sem rolagem horizontal, preço visível.
2. Link com âncora (`/menu#branding`) aberto direto do WhatsApp: a categoria aparece, sem ficar atrás do cabeçalho fixo.
3. Trocar o filtro depois de rolar a página: o conteúdo escolhido fica visível, não uma tela vazia.
4. Sem JavaScript (visualizador interno de app): todo o conteúdo e os links de WhatsApp funcionam.
5. Nome com `&`, `+` ou `/` ("UI/UX", "Suporte & manutenção"): a mensagem chega inteira no WhatsApp.

---

### Task 1: Preparação e linha de base

**Files:** nenhum.

- [ ] **Step 1:** `npm ci` e `npx playwright install chromium`.
- [ ] **Step 2:** `npm run build`; em segundo plano `npm run preview`; depois `npm test`. Anotar o resultado antes de mudar qualquer coisa. Falha já existente é relatada, não escondida.

### Task 2: Contato e entrada

**Files:** Modify `src/config/site.ts`, `src/config/commercial.ts`, `.env.example`, `scripts/test-site.mjs`.

**Interfaces:** Produces `channels.whatsapp === "5514997177774"` quando `VITE_WHATSAPP_NUMBER` está vazio.

- [ ] **Step 1:** Em `test-site.mjs`, trocar a verificação "Canal de conversa configurado" para exigir `href.startsWith("https://wa.me/5514997177774")`. Acrescentar em `/` a verificação "Entrada 50/50": o texto de `#como-funciona` contém `50% para começar e 50% na entrega`.
- [ ] **Step 2:** Rebuild e `npm test`: as duas falham.
- [ ] **Step 3:** `whatsapp: onlyDigits(env) || "5514997177774"`. `downPaymentText()` retorna `Pagamento: 50% para começar e 50% na entrega.`; remover `min`, `max` e `showRange`. Atualizar comentários de `site.ts` e `.env.example`. A frase seguinte em `ProcessSection.vue:66` ("O restante e os prazos...") vira "Os prazos ficam por escrito antes de começar."
- [ ] **Step 4:** Rebuild e `npm test`: passam.

### Task 3: Dados do menu

**Files:** Create `src/content/menu.ts`, `scripts/test-menu-data.mjs`. Modify `package.json` (script `test:data`: `node scripts/test-menu-data.mjs`).

**Interfaces:** Produces

```ts
export type Billing = "avulso" | "mês" | "projeto" | "campanha";
export type MenuItem = { id: string; name: string; description?: string; price: number | null; from?: boolean; billing: Billing };
export type MenuCategory = { id: string; label: string; tagline?: string; note?: string; items: readonly MenuItem[] };
export type MenuOffer = MenuItem & { subtitle?: string; includes: readonly string[]; badge?: string };
export const categories: readonly MenuCategory[]; // ids: web, branding, social, audiovisual, publicidade, ui-ux, graficos, complementares
export const packages: readonly MenuOffer[];      // start, brand, social-pack, business, ads
export const supportPlans: readonly MenuOffer[];  // essencial, pro, premium
export const assistance: MenuCategory;            // id: assistencia
export const customSystems: MenuItem;             // "Sistemas sob medida", price null
export const terms: readonly { label: string; value: string }[];
export const surcharges: readonly { label: string; value: string }[];
export const formatPrice: (item: Pick<MenuItem, "price" | "from">) => string;
```

`formatPrice` retorna `R$ 1.200`, `a partir de R$ 80` ou `Sob consulta`. Ids de itens são únicos em todo o menu.

- [ ] **Step 1:** Escrever `test-menu-data.mjs` (Node 26 importa `.ts` direto; `menu.ts` não importa outros módulos). Assertivas com `node:assert`:

| Grupo | Itens | Soma dos preços |
| --- | --- | --- |
| web | 12 | 9710 |
| branding | 9 | 3410 |
| social | 12 (1 `null`) | 2095 |
| audiovisual | 8 | 1750 |
| publicidade | 7 | 1690 |
| ui-ux | 7 | 2660 |
| graficos | 13 | 2890 |
| complementares | 11 | 1280 |
| packages | 5 | 4000 |
| supportPlans | 3 | 617 |
| assistance | 12 | 1590 |

Também: ids únicos; `billing === "mês"` exatamente em `essencial`, `pro`, `premium`, `social-pack`, "Manutenção de site", "Calendário de conteúdo" e "Gestão de redes sociais"; `from` só em "Correção de erro simples" e "Nova página no site"; `formatPrice` nos três formatos (normalizar o espaço não separável).

- [ ] **Step 2:** `npm run test:data`: falha (módulo não existe).
- [ ] **Step 3:** Criar `menu.ts`, transcrevendo as 13 artes e as decisões da spec (gestão de redes, hospedagem, urgência, sem "sai mais em conta").
- [ ] **Step 4:** `npm run test:data`: passa. Reabrir cada arte e conferir nome, descrição e preço item a item.

### Task 4: Página `/menu`

**Files:**
- Create: `src/pages/MenuPage.vue`, `src/components/menu/MenuHeader.vue`, `MenuList.vue`, `MenuOffers.vue`, `QuoteLink.vue`
- Modify: `src/router.ts`, `src/App.vue`, `src/entry-server.ts` (`staticRoutes`), `src/lib/contact.ts`, `src/lib/seo.ts`, `scripts/test-site.mjs`

**Interfaces:**
- Consumes: tudo da Task 3; `channels` da Task 2; `conversationUrl`, `emailUrl`, `track`, `BrandLogo`, `AppIcon`, `TornEdge`.
- Produces: `quoteMessage(name: string, group: string): string` em `contact.ts`, com o texto `Olá, equipe VERSO*! Vi o menu de serviços e quero um orçamento de: {name} ({group}).`; rota com `meta: { bare: true }`.

- [ ] **Step 1:** Bloco novo em `test-site.mjs` para `/menu`:
  - 8 larguras (as do bloco 1): sem rolagem horizontal, sem erro no console.
  - `[data-quote]` conta 100; todos começam com `https://wa.me/5514997177774?text=`.
  - Para cada `[data-quote]`, o `text` decodificado contém o `data-name` do mesmo elemento.
  - Não existem `.header__menu-btn`, `.floating` nem `.site-footer` do portfólio (conferir o seletor real do rodapé em `SiteFooter.vue`).
  - Filtro: clicar em `Branding` deixa visível só `#branding` e a seção de contato; `Tudo` restaura; após rolar até o fim e filtrar, o topo da seção escolhida fica dentro da janela.
  - Filtro por teclado: `Tab` até um botão e `Enter` aplica; o botão tem `aria-pressed="true"` e foco visível.
  - `/menu#branding` aberto direto: topo de `#branding` abaixo da base do cabeçalho.
  - Sem JavaScript: 100 `[data-quote]` visíveis.
  - Contato: links para Instagram e `mailto:contato.versostudio@gmail.com`.
  - Incluir `["/menu", 390]` e `["/menu", 1440]` na lista do axe, e `/menu` na lista de metadados.
  - `/` não tem link para `/menu`.
- [ ] **Step 2:** Rebuild e `npm test`: o bloco falha.
- [ ] **Step 3:** Rota, `App.vue` (com `meta.bare`: só `skip-link`, `main` e `ConsentBanner`), `staticRoutes` e `pageMeta("/menu")` (título `Serviços e preços | VERSO*`; descrição `Consulte serviços, pacotes e preços da VERSO*, estúdio de design e tecnologia, e peça seu orçamento pelo WhatsApp.`).
- [ ] **Step 4:** Componentes. `QuoteLink` é um `<a data-quote :data-name>` com `target="_blank" rel="noopener"` e `track("pedido_orcamento", { servico: id, posicao: "menu" })`. `MenuHeader` fixo, com logo, botão de contato e filtros em faixa rolável. O filtro usa `v-show`, para o HTML pré-renderizado conter tudo. Ordem das seções conforme a spec, ids iguais aos da Task 3, mais `pacotes`, `suporte`, `como-funciona`, `contato`; todas com `scroll-margin-top` igual à altura do cabeçalho. Introdução: `A VERSO* é um estúdio de design e tecnologia que desenvolve soluções digitais para negócios.`
- [ ] **Step 5:** Rebuild, `npm test` e `npm run test:data`: tudo passa.

### Task 5: Compartilhamento, documentação e conferência visual

**Files:** Modify `scripts/make-og-image.mjs`, `src/lib/seo.ts`, `README.md`, `scripts/test-site.mjs`. Create `public/images/verso-menu-og.jpg` (gerado).

- [ ] **Step 1:** Verificação: em `/menu`, `og:image` termina em `/images/verso-menu-og.jpg` e responde 200. Rodar: falha.
- [ ] **Step 2:** Segundo HTML 1200×630 no script, mesmo estilo, com `Serviços e preços`; `pageMeta("/menu").image` aponta para ele. `npm run og-image`; descartar mudanças nos ícones e na imagem antiga se o script as regravar.
- [ ] **Step 3:** README: onde editar preços (`src/content/menu.ts`) e o link `/menu`.
- [ ] **Step 4:** `npm run build`, `npm run test:data`, `npm test`: tudo passa. Capturas de `/menu` em 390 e 1440 px, vistas uma a uma.
