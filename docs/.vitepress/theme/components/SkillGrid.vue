<script setup lang="ts">
import { computed } from 'vue'
import { usePortfolio } from '../composables/usePortfolio'
import type { Skill } from '../../../content/types'

const props = defineProps<{
  lang: string
  /** Limita a quantidade de habilidades (usado na página inicial). */
  limit?: number
}>()

const { content, linkTo } = usePortfolio(() => props.lang)

const visibleSkills = computed<Skill[]>(() => {
  const { lang, skills } = content.value
  const collator = new Intl.Collator(lang)

  return [...skills]
    .sort((a, b) => a.highlight - b.highlight || collator.compare(a.name, b.name))
    .slice(0, props.limit)
})

const groupedSkills = computed<
  Array<{ id: string; label: string; items: Skill[] }>
>(() => {
  const groups = new Map<string, Skill[]>()

  for (const skill of content.value.skills) {
    for (const category of new Set(skill.category)) {
      const bucket = groups.get(category)
      if (bucket) bucket.push(skill)
      else groups.set(category, [skill])
    }
  }

  return [...groups.entries()].map(([id, items]) => ({
    id,
    label: content.value.ui.categories[id] ?? id,
    items
  }))
})
</script>

<template>
  <div v-if="limit" class="pf-skill-section">
    <div class="pf-skill-grid">
      <figure v-for="skill in visibleSkills" :key="skill.id" class="pf-skill">
        <img :src="skill.icon" :alt="skill.name" width="48" height="48" loading="lazy" />
        <figcaption>{{ skill.name }}</figcaption>
      </figure>
    </div>
    <p class="pf-more">
      <a :href="linkTo('/curriculum')">{{ content.ui.labels.viewAll }} →</a>
    </p>
  </div>

  <div v-else class="pf-skill-groups">
    <section v-for="group in groupedSkills" :key="group.id" class="pf-skill-group">
      <h3>{{ group.label }}</h3>
      <div class="pf-skill-grid">
        <figure v-for="skill in group.items" :key="skill.id" class="pf-skill">
          <img :src="skill.icon" :alt="skill.name" width="48" height="48" loading="lazy" />
          <figcaption>{{ skill.name }}</figcaption>
        </figure>
      </div>
    </section>
  </div>
</template>
