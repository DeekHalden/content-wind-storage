<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()
</script>

<template>
  <UPageSection
    v-if="page.benefits"
    :title="page.benefits.title"
    :ui="{
      container: 'gap-8',
      title: 'text-2xl sm:text-3xl font-semibold'
    }"
  >
    <div class="grid sm:grid-cols-2 gap-4 sm:gap-6">
      <Motion
        v-for="(item, index) in page.benefits.items"
        :key="index"
        :initial="{ opacity: 0, y: 20 }"
        :while-in-view="{ opacity: 1, y: 0 }"
        :transition="{ delay: 0.1 * index, duration: 0.5 }"
        :in-view-options="{ once: true }"
      >
        <div class="feature-card flex gap-4 p-4 sm:p-5 rounded-xl bg-elevated/50 border border-default hover:border-accented">
          <div class="shrink-0 flex items-center justify-center size-10 sm:size-11 rounded-xl bg-primary/10 text-primary">
            <UIcon
              :name="item.icon"
              class="size-5"
            />
          </div>
          <div>
            <h3 class="font-semibold text-highlighted">
              {{ item.title }}
            </h3>
            <p class="mt-1.5 text-sm text-muted leading-relaxed">
              {{ item.description }}
            </p>
          </div>
        </div>
      </Motion>
    </div>
  </UPageSection>
</template>
