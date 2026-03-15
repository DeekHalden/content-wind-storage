<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()
</script>

<template>
  <UPageSection
    :ui="{
      container: 'gap-8'
    }"
  >
    <div class="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 accent-border-left">
      <Motion
        :initial="{ opacity: 0, scale: 0.95 }"
        :while-in-view="{ opacity: 1, scale: 1 }"
        :transition="{ duration: 0.6 }"
        :in-view-options="{ once: true }"
        class="shrink-0"
      >
        <div class="relative">
          <div class="absolute -inset-2 rounded-3xl bg-primary/5 blur-xl" />
          <NuxtImg
            :src="page.about.photo"
            :alt="page.about.title"
            width="160"
            height="160"
            loading="lazy"
            class="relative rounded-2xl ring-2 ring-default ring-offset-2 ring-offset-(--ui-bg) object-cover aspect-square sm:size-44"
          />
        </div>
      </Motion>

      <div>
        <Motion
          :initial="{ opacity: 0, y: 15 }"
          :while-in-view="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.5, delay: 0.1 }"
          :in-view-options="{ once: true }"
        >
          <h2 class="text-2xl sm:text-3xl font-semibold text-highlighted">
            {{ page.about.title }}
          </h2>
          <p class="mt-3 text-toned leading-relaxed max-w-2xl font-accent text-base sm:text-lg">
            {{ page.about.description }}
          </p>
        </Motion>

        <Motion
          :initial="{ opacity: 0, y: 15 }"
          :while-in-view="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.5, delay: 0.2 }"
          :in-view-options="{ once: true }"
        >
          <div class="mt-4 flex flex-wrap gap-2">
            <UBadge
              v-for="(cred, i) in page.about.credentials"
              :key="i"
              :label="cred"
              variant="subtle"
              color="neutral"
              size="md"
            />
          </div>
        </Motion>

        <Motion
          :initial="{ opacity: 0 }"
          :while-in-view="{ opacity: 1 }"
          :transition="{ duration: 0.5, delay: 0.3 }"
          :in-view-options="{ once: true }"
        >
          <UButton
            label="Більше про автора"
            to="/about"
            variant="link"
            class="mt-4 px-0"
            trailing-icon="i-lucide-arrow-right"
          />
        </Motion>
      </div>
    </div>
  </UPageSection>
</template>
