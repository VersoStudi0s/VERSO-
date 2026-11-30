<script setup lang="ts">
// Lista compacta de uma categoria: nome e preço em primeiro plano.
import { formatPrice, type MenuCategory } from "../../content/menu";
import QuoteLink from "./QuoteLink.vue";

defineProps<{ category: MenuCategory }>();
</script>

<template>
  <section :id="category.id" class="menu-section theme-light" :aria-labelledby="`${category.id}-titulo`">
    <div class="container">
      <header class="menu-section__head">
        <h2 :id="`${category.id}-titulo`" class="display menu-section__title">{{ category.label }}</h2>
        <p v-if="category.tagline" class="label">{{ category.tagline }}</p>
      </header>
      <ul role="list">
        <li v-for="item in category.items" :key="item.id" class="menu-row">
          <div class="menu-row__text">
            <h3>{{ item.name }}</h3>
            <p v-if="item.description">{{ item.description }}</p>
          </div>
          <p class="menu-row__price">
            <strong>{{ formatPrice(item) }}</strong>
            <span class="label">{{ item.billing === "mês" ? "por mês" : item.billing }}</span>
          </p>
          <QuoteLink class="menu-row__quote" :id="item.id" :name="item.name" :group="category.label" />
        </li>
      </ul>
      <p v-if="category.note" class="menu-section__note">{{ category.note }}</p>
    </div>
  </section>
</template>

<style scoped>
.menu-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: var(--s-2) var(--s-4);
  padding-block: var(--s-4);
  border-bottom: 1px solid var(--line);
}
.menu-row h3 {
  font: 600 var(--text-base) / 1.35 var(--font-body);
  overflow-wrap: anywhere;
}
.menu-row__text p {
  font-size: var(--text-sm);
  color: var(--fg-muted);
}
.menu-row__price {
  display: grid;
  justify-items: end;
  align-content: start;
  text-align: right;
}
.menu-row__price strong {
  font: 400 1.5rem / 1.1 var(--font-display);
  white-space: nowrap;
}
.menu-row__quote {
  grid-column: 1 / -1;
  justify-self: start;
}
@media (min-width: 720px) {
  .menu-row {
    grid-template-columns: minmax(0, 1fr) 14rem auto;
    align-items: center;
  }
  .menu-row__quote {
    grid-column: auto;
  }
}
</style>
