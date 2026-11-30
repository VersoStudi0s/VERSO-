<script setup lang="ts">
// Cabeçalho próprio do menu: logo, contato e filtro por categoria.
import BrandLogo from "../layout/BrandLogo.vue";

defineProps<{ filters: readonly { id: string; label: string }[]; active: string }>();
defineEmits<{ select: [id: string] }>();
</script>

<template>
  <header class="menu-header theme-dark">
    <div class="container menu-header__top">
      <BrandLogo />
      <a href="#contato" class="btn btn-primary menu-header__cta">Contato</a>
    </div>
    <nav class="container" aria-label="Categorias de serviços">
      <ul role="list" class="menu-filters">
        <li v-for="filter in filters" :key="filter.id">
          <button type="button" :aria-pressed="active === filter.id" @click="$emit('select', filter.id)">
            {{ filter.label }}
          </button>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.menu-header {
  position: sticky;
  top: 0;
  z-index: 40;
  height: var(--menu-header-h);
  border-bottom: 1px solid var(--line);
}
.menu-header__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}
.menu-header__cta {
  min-height: 44px;
  padding-block: var(--s-2);
}
.menu-filters {
  display: flex;
  gap: var(--s-2);
  overflow-x: auto;
  margin: 0;
  /* Folga para o contorno de foco não ser cortado pela rolagem. */
  padding: var(--s-2) 4px;
}
/* Em telas largas os filtros quebram em duas linhas, sem barra de rolagem. */
@media (min-width: 1000px) {
  .menu-filters {
    flex-wrap: wrap;
    overflow-x: visible;
  }
}
.menu-filters button {
  min-height: 44px;
  padding-inline: var(--s-4);
  border: 1.5px solid var(--line-strong);
  border-radius: var(--radius);
  background: transparent;
  font-size: var(--text-sm);
  white-space: nowrap;
  cursor: pointer;
}
.menu-filters button:hover {
  border-color: var(--fg);
}
.menu-filters button:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 1px;
}
.menu-filters button[aria-pressed="true"] {
  background: var(--invert-bg);
  color: var(--invert-fg);
}
</style>
