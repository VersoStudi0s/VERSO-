<script setup lang="ts">
// Menu de serviços e preços. Tudo é renderizado na build; o filtro só esconde seções.
import { nextTick, ref } from "vue";
import MenuHeader from "../components/menu/MenuHeader.vue";
import MenuList from "../components/menu/MenuList.vue";
import MenuOffers from "../components/menu/MenuOffers.vue";
import QuoteLink from "../components/menu/QuoteLink.vue";
import AppIcon from "../components/ui/AppIcon.vue";
import { channels } from "../config/site";
import {
  assistance,
  categories,
  customSystems,
  formatPrice,
  packages,
  supportNotes,
  supportPlans,
  surcharges,
  terms,
} from "../content/menu";
import { conversationUrl, defaultMessage, emailUrl } from "../lib/contact";
import { track } from "../lib/analytics";

const shortLabels: Record<string, string> = { web: "Web" };
const filters = [
  { id: "tudo", label: "Tudo" },
  { id: "pacotes", label: "Pacotes" },
  ...categories.map(({ id, label }) => ({ id, label: shortLabels[id] ?? label })),
  { id: "suporte", label: "Suporte mensal" },
  { id: "assistencia", label: "Assistência avulsa" },
];

const active = ref("tudo");
const shows = (id: string) => active.value === "tudo" || active.value === id;

const select = async (id: string) => {
  active.value = id;
  await nextTick();
  document.getElementById(id === "tudo" ? "inicio" : id)?.scrollIntoView();
};

const whatsappUrl = conversationUrl(defaultMessage("um orçamento"));
</script>

<template>
  <div class="menu-page">
    <MenuHeader :filters="filters" :active="active" @select="select" />

    <section id="inicio" class="menu-intro theme-dark" aria-labelledby="menu-titulo">
      <div class="container">
        <p class="label">Tabela de preços 2026</p>
        <h1 id="menu-titulo" class="display menu-intro__title">Serviços e <span class="accent-word">preços</span></h1>
        <p class="lead">A VERSO* é um estúdio de design e tecnologia que desenvolve soluções digitais para negócios.</p>
      </div>
    </section>

    <section v-show="shows('pacotes')" id="pacotes" class="menu-section theme-light" aria-labelledby="pacotes-titulo">
      <div class="container">
        <header class="menu-section__head">
          <h2 id="pacotes-titulo" class="display menu-section__title">Pacotes</h2>
          <p class="label">Combinações prontas</p>
        </header>
        <MenuOffers :offers="packages" group="Pacotes" />
      </div>
    </section>

    <MenuList v-for="category in categories" v-show="shows(category.id)" :key="category.id" :category="category" />

    <section v-show="active === 'tudo'" id="sob-medida" class="menu-section theme-light" aria-labelledby="sob-medida-titulo">
      <div class="container custom">
        <h2 id="sob-medida-titulo" class="display menu-section__title">{{ customSystems.name }}</h2>
        <p class="body-muted">{{ customSystems.description }}</p>
        <p><strong>{{ formatPrice(customSystems) }}</strong></p>
        <QuoteLink :id="customSystems.id" :name="customSystems.name" group="Sob medida" />
      </div>
    </section>

    <section v-show="shows('suporte')" id="suporte" class="menu-section theme-dark" aria-labelledby="suporte-titulo">
      <div class="container">
        <header class="menu-section__head">
          <h2 id="suporte-titulo" class="display menu-section__title">Suporte e manutenção</h2>
          <p class="label">Planos mensais</p>
        </header>
        <MenuOffers :offers="supportPlans" group="Suporte mensal" />
        <ul role="list" class="menu-section__note">
          <li v-for="note in supportNotes" :key="note">{{ note }}</li>
        </ul>
      </div>
    </section>

    <MenuList v-show="shows('assistencia')" :category="assistance" />

    <section id="como-funciona" class="menu-section theme-dark" aria-labelledby="como-titulo">
      <div class="container terms">
        <div>
          <h2 id="como-titulo" class="display menu-section__title">Como funciona</h2>
          <dl>
            <div v-for="term in terms" :key="term.label" class="terms__row">
              <dt class="label">{{ term.label }}</dt>
              <dd>{{ term.value }}</dd>
            </div>
          </dl>
        </div>
        <div>
          <h3 class="display menu-section__title">Acréscimos</h3>
          <dl>
            <div v-for="item in surcharges" :key="item.label" class="terms__row terms__row--split">
              <dt>{{ item.label }}</dt>
              <dd><strong>{{ item.value }}</strong></dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <section id="contato" class="menu-section theme-light" aria-labelledby="contato-titulo">
      <div class="container contact">
        <h2 id="contato-titulo" class="display menu-section__title">Vamos fazer seu orçamento?</h2>
        <p class="lead">Conte o que o seu negócio precisa. Você revisa a mensagem antes de enviar.</p>
        <a :href="whatsappUrl" class="btn btn-primary" target="_blank" rel="noopener" @click="track('click_whatsapp', { posicao: 'menu' })">
          <AppIcon name="whatsapp" />Pedir orçamento no WhatsApp
        </a>
        <a :href="channels.instagram.url" class="link-arrow" target="_blank" rel="noopener" @click="track('click_instagram', { posicao: 'menu' })">
          <AppIcon name="instagram" />@{{ channels.instagram.handle }}
        </a>
        <a :href="emailUrl()" class="link-arrow" @click="track('click_email', { posicao: 'menu' })">
          <AppIcon name="mail" />{{ channels.email }}
        </a>
      </div>
    </section>
  </div>
</template>

<style>
/* Global de propósito: as seções são compartilhadas com MenuList e o cabeçalho é mais alto que o do site. */
:root {
  --menu-header-h: 128px;
}
@media (min-width: 1000px) {
  :root {
    --menu-header-h: 180px;
  }
}
html:has(.menu-page) {
  scroll-padding-top: var(--menu-header-h);
}
.menu-intro {
  padding-block: var(--s-9) var(--s-10);
}
.menu-intro__title {
  font-size: var(--title-lg);
  margin-block: var(--s-3) var(--s-4);
}
.menu-section {
  padding-block: var(--s-9);
}
.menu-section__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--s-2) var(--s-4);
  margin-bottom: var(--s-5);
}
.menu-section__title {
  font-size: var(--title-md);
  line-height: 1.05;
}
.menu-section__note {
  margin-top: var(--s-5);
  font-size: var(--text-sm);
  color: var(--fg-muted);
}
.menu-page .custom,
.menu-page .contact {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--s-3);
}
.menu-page .contact a {
  max-width: 100%;
  overflow-wrap: anywhere;
}
.menu-page .terms {
  display: grid;
  gap: var(--s-9);
}
.terms__row {
  padding-block: var(--s-3);
  border-bottom: 1px solid var(--line);
}
.terms__row--split {
  display: flex;
  justify-content: space-between;
  gap: var(--s-4);
}
@media (min-width: 860px) {
  .menu-page .terms {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
