<script setup lang="ts">
import { usePortfolio } from '../composables/usePortfolio'

const props = defineProps<{ lang: string }>()
const { content, linkTo } = usePortfolio(() => props.lang)
</script>

<template>
  <a class="pf-curriculum-link" :href="linkTo('/curriculum#experience')">
    <span class="desc">{{ content.pages.curriculum.heading }}</span>
    <span class="title">{{ content.pages.experience.backToCurriculum }}</span>
  </a>
</template>

<style scoped>
/* Acompanha o pager-link.prev do VPDocFooter, cujo CSS é restrito ao rodapé. */
.vp-doc .pf-curriculum-link {
  display: block;
  margin: 16px auto 16px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 11px 16px 13px;
  text-align: left;
  text-decoration: none;
  font-weight: 500;
  line-height: 20px;
  transition: border-color 0.25s;
}

@media (min-width: 640px) {
  .pf-curriculum-link {
    width: calc(50% - 8px);
  }
}

.vp-doc .pf-curriculum-link:hover {
  border-color: var(--vp-c-brand-1);
}

.desc {
  display: block;
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.title {
  display: block;
  font-size: 14px;
  color: var(--vp-c-brand-1);
  transition: color 0.25s;
}
</style>
