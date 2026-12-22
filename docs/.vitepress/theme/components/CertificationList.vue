<script setup lang="ts">
import { computed } from 'vue'
import { usePortfolio } from '../composables/usePortfolio'

const props = defineProps<{ lang: string }>()
const { content } = usePortfolio(() => props.lang)
const page = computed(() => content.value.pages.certifications)
const documents = import.meta.glob<string>('../../../assets/certifications/*.pdf', {
  eager: true, query: '?url', import: 'default'
})

function documentUrl(file: string) {
  const url = documents['../../../assets/certifications/' + file]
  if (!url) throw new Error('Certificado não encontrado: ' + file)
  return url
}
</script>

<template>
  <article v-for="item in page.items" :key="item.id" class="pf-card certificate">
    <header class="pf-card__header">
      <h2 :id="item.id" class="pf-card__title">{{ item.name }}</h2>
      <span class="pf-badge">{{ item.hours }} h</span>
    </header>
    <p class="pf-card__meta">
      <a :href="page.website">{{ page.issuer }}</a> · {{ item.event ? page.event : page.course }} · {{ item.period }}
    </p>
    <p v-if="item.topic"><strong>{{ item.topic }}</strong></p>
    <p class="pf-card__text">{{ item.description }}</p>
    <footer>
      <a :href="documentUrl(item.file)" :download="item.name + '.pdf'" :aria-label="page.download + ' · ' + item.name">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6"/>
        </svg>
        {{ page.download }}
      </a>
      <a :href="page.website + 'verificacao/' + item.code" target="_blank" rel="noopener"
        :aria-label="page.verify + ' · ' + item.name">{{ page.verify }}</a>
    </footer>
  </article>
</template>

<style scoped>
.certificate h2 { scroll-margin-top: 120px; }
.vp-doc .certificate h2 { padding: 0; border: 0; letter-spacing: normal; }
.certificate footer { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 20px; margin-top: 16px; font-size: 14px; }
.certificate a[download] {
  display: inline-flex;
  gap: 7px;
  align-items: center;
  padding: 8px 14px;
  border-radius: 8px;
  color: var(--vp-button-brand-text);
  background: var(--vp-button-brand-bg);
  text-decoration: none;
}
.certificate a[download]:hover { background: var(--vp-button-brand-hover-bg); }
</style>
