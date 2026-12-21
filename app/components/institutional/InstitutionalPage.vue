<script setup lang="ts">
import InstitutionalShell from './InstitutionalShell.vue'

const props = defineProps<{
  title: string
  heading: string
  description: string
}>()

useSeoMeta({
  title: () => `${props.title} | Elínea`,
  description: () => props.description,
  ogTitle: () => `${props.title} | Elínea`,
  ogDescription: () => props.description,
})
</script>

<template>
  <InstitutionalShell>
    <header class="institutional-page-intro">
      <div class="site-container">
        <p class="site-label">{{ title }}</p>
        <h1 class="site-title">{{ heading }}</h1>
        <p class="site-copy">{{ description }}</p>
      </div>
    </header>
    <slot />
  </InstitutionalShell>
</template>

<style scoped>
.institutional-page-intro {
  padding-block: clamp(8rem, 15vw, 13rem) clamp(3.5rem, 8vw, 7rem);
  border-bottom: 1px solid var(--line);
}

.institutional-page-intro h1 {
  max-width: 18ch;
  text-wrap: balance;
}
</style>
