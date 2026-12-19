<script setup lang="ts">
import { computed } from 'vue'
import { usePortfolio } from '../composables/usePortfolio'

const props = defineProps<{ lang: string; companyId: string; heading: string; abbreviated: boolean }>()
const { content } = usePortfolio(() => props.lang)
const outlineLabel = computed(() => {
  const job = content.value.experience.find(({ id }) => id === props.companyId)
  return job?.sidebarLabel ?? job?.company ?? props.heading
})
</script>

<template>
  <h2 :id="companyId" tabindex="-1">
    <!-- O índice do VitePress lê o texto dos filhos, exceto os marcados com ignore-header. -->
    <span v-if="abbreviated" hidden>{{ outlineLabel }}</span>
    <span :class="{ 'ignore-header': abbreviated }">{{ heading }}</span>
    <a class="header-anchor" :href="'#' + companyId" :aria-label="heading">&#8203;</a>
  </h2>
</template>
