// Confere os dados do menu contra a tabela comercial 2026 (contagem e soma por grupo).
// Uso: npm run test:data
import assert from "node:assert/strict";
import { assistance, categories, customSystems, formatPrice, packages, supportPlans } from "../src/content/menu.ts";

const totals = (items) => [items.length, items.reduce((sum, item) => sum + (item.price ?? 0), 0)];
const expected = {
  web: [12, 9710],
  branding: [9, 3410],
  social: [12, 2095],
  audiovisual: [8, 1750],
  publicidade: [7, 1690],
  "ui-ux": [7, 2660],
  graficos: [13, 2890],
  complementares: [11, 1280],
};
assert.deepEqual(categories.map((category) => category.id), Object.keys(expected));
for (const category of categories) assert.deepEqual(totals(category.items), expected[category.id], category.id);
assert.deepEqual(totals(packages), [5, 4000], "pacotes");
assert.deepEqual(totals(supportPlans), [3, 617], "planos");
assert.deepEqual(totals(assistance.items), [12, 1590], "assistência");

const all = [...categories.flatMap((category) => category.items), ...packages, ...supportPlans, ...assistance.items, customSystems];
assert.equal(new Set(all.map((item) => item.id)).size, all.length, "ids únicos");
assert.deepEqual(
  all.filter((item) => item.price === null).map((item) => item.name).sort(),
  ["Gestão de redes sociais", "Sistemas sob medida"],
);
assert.deepEqual(
  all.filter((item) => item.billing === "mês").map((item) => item.name).sort(),
  ["Calendário de conteúdo", "Essencial", "Gestão de redes sociais", "Manutenção de site", "Premium", "Pro", "SOCIAL"],
);
assert.deepEqual(
  all.filter((item) => item.from).map((item) => item.name),
  ["Correção de erro simples", "Nova página no site"],
);

const plain = (item) => formatPrice(item).replace(/ /g, " ");
assert.equal(plain({ price: 1200 }), "R$ 1.200");
assert.equal(plain({ price: 80, from: true }), "a partir de R$ 80");
assert.equal(plain({ price: null }), "Sob consulta");
console.log(`Dados do menu conferem: ${all.length} itens.`);
