<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { localeEntries, localePath } from '../../../content/registry'

/**
 * Grid de seleção de idioma da página raiz: um card clicável por rota
 * (`/br`, `/en`, `/es`), com o mesmo visual de `ProjectGrid`.
 *
 * A lista é derivada de `localeEntries`, não de um catálogo local: ao
 * registrar um novo idioma no registry ele ganha um card sozinho
 * (Open/Closed). Os textos de cada card vêm do JSON do próprio idioma.
 */
const languages = computed(() =>
  localeEntries.map((entry) => ({
    /** Chave estável do `v-for`. */
    key: entry.content.lang,
    href: withBase(localePath(entry.routeBase, '/')),
    label: entry.content.ui.localeLabel,
    locale: entry.content.lang,
    description: entry.content.description,
    cta: entry.content.ui.labels.openLanguage
  }))
)
</script>

<template>
  <div class="pf-lang-grid">
    <a
      v-for="language in languages"
      :key="language.key"
      class="pf-lang"
      :href="language.href"
    >
      <header class="pf-lang__header">
        <h3 class="pf-lang__name">{{ language.label }}</h3>
        <span class="pf-lang__locale">{{ language.locale }}</span>
      </header>
      <p class="pf-lang__description">{{ language.description }}</p>
      <footer class="pf-lang__footer">
        <span class="pf-lang__cta">{{ language.cta }} →</span>
      </footer>
    </a>
  </div>
</template>
