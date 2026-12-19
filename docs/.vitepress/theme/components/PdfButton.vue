<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
import { localizedRoutes } from '../../../site/i18n'

const { localeIndex, isDark } = useData()
const entry = computed(() => localizedRoutes.find(route => route.lang === localeIndex.value) ?? localizedRoutes[0])
const labels = computed(() => entry.value.localization.pages.curriculum.pdf)
const busy = ref(false)

async function download() {
  if (busy.value) return
  const locale = entry.value
  const dark = isDark.value
  busy.value = true
  try {
    const { downloadResume } = await import('../pdf/resume')
    await downloadResume(locale, dark)
  } catch (error) {
    console.error(error)
    window.alert(labels.value.error)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <button class="pf-pdf" type="button" :aria-label="labels.download" :title="labels.download"
    :disabled="busy" :aria-busy="busy" @click="download">
    <svg width="23" height="25" viewBox="0 0 24 26" fill="none" aria-hidden="true">
      <path d="M5 10V2h10l5 5v16H5v-2M15 2v6h5" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M2 19v-7h2.5a2 2 0 0 1 0 4H2m7-4v7h1.5a3.5 3.5 0 0 0 0-7H9m8 7v-7h4m-4 3.5h3" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/>
    </svg>
  </button>
</template>

<style scoped>
.pf-pdf {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  margin-left: 8px;
  border-radius: 6px;
  color: var(--vp-c-text-2);
}
.pf-pdf:hover, .pf-pdf:focus-visible { color: var(--vp-c-brand-1); }
.pf-pdf:disabled { opacity: .5; cursor: progress; }
</style>
