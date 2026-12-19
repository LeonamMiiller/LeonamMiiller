<script setup lang="ts">
defineProps<{ paragraphs: string[] }>()
</script>

<template>
  <div class="pf-summary">
    <p v-for="(paragraph, index) in paragraphs" :key="index">
      {{ paragraph }}
    </p>
  </div>
</template>
