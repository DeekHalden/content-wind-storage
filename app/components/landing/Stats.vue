<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()
</script>

<template>
  <UPageSection
    v-if="page.stats?.length"
    :ui="{
      container: '!py-0'
    }"
  >
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-6 py-10 border-y border-default">
      <Motion
        v-for="(stat, index) in page.stats"
        :key="index"
        :initial="{ opacity: 0, scale: 0.9 }"
        :while-in-view="{ opacity: 1, scale: 1 }"
        :transition="{ delay: 0.1 * index, duration: 0.4 }"
        :in-view-options="{ once: true }"
        class="text-center"
      >
        <p class="stat-value text-3xl sm:text-4xl">
          {{ stat.value }}
        </p>
        <p class="mt-1 text-sm text-muted">
          {{ stat.label }}
        </p>
      </Motion>
    </div>
  </UPageSection>
</template>
