<script setup lang="ts">
import { computed } from "vue";
import { RouterView, useRoute } from "vue-router";
import SiteHeader from "./components/layout/SiteHeader.vue";
import SiteFooter from "./components/layout/SiteFooter.vue";
import FloatingContact from "./components/layout/FloatingContact.vue";
import ConsentBanner from "./components/layout/ConsentBanner.vue";
import CustomCursor from "./components/layout/CustomCursor.vue";
import TornEdge from "./components/ui/TornEdge.vue";

// Rodapé vermelho só na página inicial (longa). Em páginas curtas ele passaria de 10% da tela.
const route = useRoute();
const impactFooter = computed(() => route.path === "/");
// Páginas independentes (menu de preços) não usam a navegação do portfólio.
const bare = computed(() => Boolean(route.meta.bare));
</script>

<template>
  <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
  <SiteHeader v-if="!bare" />
  <main id="conteudo" tabindex="-1">
    <RouterView />
  </main>
  <TornEdge v-if="impactFooter" color="var(--red)" />
  <SiteFooter v-if="!bare" :impact="impactFooter" />
  <FloatingContact v-if="!bare" />
  <ConsentBanner />
  <CustomCursor v-if="!bare" />
</template>
