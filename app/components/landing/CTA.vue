<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()
</script>

<template>
  <section
    v-if="page.cta"
    class="hero-glow"
  >
    <UPageSection
      :ui="{
        container: 'py-16 sm:py-20'
      }"
    >
      <Motion
        :initial="{ opacity: 0, y: 20 }"
        :while-in-view="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.6 }"
        :in-view-options="{ once: true }"
        class="text-center max-w-lg mx-auto"
      >
        <h2 class="text-2xl sm:text-3xl font-semibold text-highlighted">
          {{ page.cta.title }}
        </h2>
        <p class="mt-4 text-toned">
          {{ page.cta.description }}
        </p>
        <div class="mt-8">
          <UButton
            v-bind="page.cta.link"
          />
        </div>
      </Motion>
    </UPageSection>
  </section>
</template>
