<script setup lang="ts">
// Cards lado a lado para comparar pacotes e planos.
import { formatPrice, type MenuOffer } from "../../content/menu";
import AppIcon from "../ui/AppIcon.vue";
import QuoteLink from "./QuoteLink.vue";

defineProps<{ offers: readonly MenuOffer[]; group: string }>();
const per = { avulso: "avulso", mês: "por mês", projeto: "por projeto", campanha: "por campanha" } as const;
</script>

<template>
  <ul role="list" class="offers">
    <li v-for="offer in offers" :key="offer.id" class="offer" :class="{ 'offer--featured': offer.badge }">
      <p v-if="offer.badge" class="offer__badge label">{{ offer.badge }}</p>
      <h3 class="display offer__name">{{ offer.name }}</h3>
      <p v-if="offer.subtitle" class="offer__subtitle">{{ offer.subtitle }}</p>
      <p class="offer__price">
        <strong>{{ formatPrice(offer) }}</strong> <span>{{ per[offer.billing] }}</span>
      </p>
      <ul role="list" class="offer__includes">
        <li v-for="line in offer.includes" :key="line"><AppIcon name="check" :size="18" />{{ line }}</li>
      </ul>
      <QuoteLink :id="offer.id" :name="offer.name" :group="group" variant="button" label="Pedir orçamento" />
    </li>
  </ul>
</template>

<style scoped>
.offers {
  display: grid;
  gap: var(--s-4);
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr));
}
.offer {
  display: flex;
  flex-direction: column;
  gap: var(--s-3);
  padding: var(--s-6) var(--s-5);
  border: 1.5px solid var(--line-strong);
  border-radius: var(--radius-lg);
  background: var(--surface);
}
.offer--featured {
  border: 2px solid var(--red);
}
.offer__badge {
  color: var(--link);
}
.offer__name {
  font-size: var(--title-md);
}
.offer__subtitle {
  color: var(--fg-muted);
}
.offer__price strong {
  font: 400 2.4rem / 1.1 var(--font-display);
}
.offer__includes {
  display: grid;
  gap: var(--s-2);
  flex: 1;
  align-content: start;
  font-size: var(--text-sm);
}
.offer__includes li {
  display: flex;
  gap: var(--s-2);
}
.offer__includes svg {
  flex: none;
  margin-top: 2px;
}
</style>
