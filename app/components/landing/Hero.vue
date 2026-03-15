<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()
</script>

<template>
  <section class="hero-glow dot-pattern">
    <UPageSection
      :ui="{
        container: 'py-16 sm:py-20 lg:py-28'
      }"
    >
      <div class="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        <div class="flex-1 text-center lg:text-left order-2 lg:order-1">
          <Motion
            v-if="page.hero.badge"
            :initial="{ opacity: 0, y: 10 }"
            :animate="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.5 }"
          >
            <UBadge
              :label="page.hero.badge"
              variant="subtle"
              size="md"
              class="mb-6"
            />
          </Motion>

          <Motion
            :initial="{ opacity: 0, y: 20 }"
            :animate="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.6, delay: 0.1 }"
          >
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-highlighted">
              {{ page.title }}
            </h1>
          </Motion>

          <Motion
            :initial="{ opacity: 0, y: 20 }"
            :animate="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.6, delay: 0.25 }"
          >
            <p class="mt-6 text-lg sm:text-xl text-toned max-w-xl mx-auto lg:mx-0 leading-relaxed font-accent">
              {{ page.description }}
            </p>
          </Motion>

          <Motion
            :initial="{ opacity: 0, y: 20 }"
            :animate="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.6, delay: 0.4 }"
          >
            <div class="mt-8 flex flex-col sm:flex-row items-center lg:items-start gap-4">
              <UButton
                v-bind="page.hero.link"
                class="shine-sweep"
              />
              <p class="text-sm text-muted">
                Доставка Новою Поштою по всій Україні
              </p>
            </div>
          </Motion>
        </div>

        <Motion
          :initial="{ opacity: 0, scale: 0.9, rotate: -2 }"
          :animate="{ opacity: 1, scale: 1, rotate: 2 }"
          :transition="{ duration: 0.8, delay: 0.15 }"
          class="order-1 lg:order-2 shrink-0"
        >
          <div class="relative book-tilt">
            <div class="absolute -inset-6 rounded-3xl bg-primary/5 blur-3xl" />
            <div class="absolute -inset-8 rounded-3xl bg-primary/3 blur-[60px]" />
            <NuxtImg
              :src="page.hero.cover"
              alt="Обкладинка книги"
              width="320"
              height="460"
              loading="eager"
              fetchpriority="high"
              class="relative rounded-xl shadow-2xl ring-1 ring-default"
            />
          </div>
        </Motion>
      </div>
    </UPageSection>
  </section>
</template>
