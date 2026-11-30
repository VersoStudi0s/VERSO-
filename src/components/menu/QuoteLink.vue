<script setup lang="ts">
// Botão de orçamento: abre o WhatsApp com a mensagem já citando o serviço.
import { computed } from "vue";
import { conversationUrl, quoteMessage } from "../../lib/contact";
import { track } from "../../lib/analytics";

const props = defineProps<{ id: string; name: string; group: string; label?: string; variant?: "row" | "button" }>();
const href = computed(() => conversationUrl(quoteMessage(props.name, props.group)));
</script>

<template>
  <a
    :href="href"
    :class="variant === 'button' ? 'btn btn-primary btn-block' : 'quote'"
    :aria-label="`${label ?? 'Orçar'}: ${name}, pelo WhatsApp`"
    :data-name="name"
    data-quote
    target="_blank"
    rel="noopener"
    @click="track('pedido_orcamento', { servico: id, posicao: 'menu' })"
    >{{ label ?? "Orçar" }}</a
  >
</template>

<style scoped>
.quote {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding-inline: var(--s-4);
  border: 1.5px solid var(--line-strong);
  border-radius: var(--radius);
  font-size: var(--text-sm);
  font-weight: 600;
  text-decoration: none;
  transition:
    background-color var(--fast) var(--ease),
    color var(--fast) var(--ease);
}
.quote:hover {
  background: var(--invert-bg);
  color: var(--invert-fg);
}
@media (prefers-reduced-motion: reduce) {
  .quote {
    transition: none;
  }
}
</style>
