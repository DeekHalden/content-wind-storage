<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps({
  error: {
    type: Object as PropType<NuxtError>,
    required: true
  }
})

useHead({
  htmlAttrs: {
    lang: 'uk'
  }
})

useSeoMeta({
  title: 'Сторінку не знайдено',
  description: 'Вибачте, але цю сторінку не вдалося знайти.',
  robots: 'noindex, nofollow'
})


</script>

<template>
  <div>
    <AppHeader :links="navLinks" />

    <UMain>
      <UContainer>
        <UPage>
          <div class="flex flex-col items-center justify-center min-h-[60vh] text-center py-20 px-4">
            <p class="text-8xl font-bold font-heading text-gradient mb-6">
              {{ error.statusCode }}
            </p>
            <h1 class="text-2xl sm:text-3xl font-semibold text-highlighted mb-3">
              Сторінку не знайдено
            </h1>
            <p class="text-muted text-base sm:text-lg max-w-md mb-8">
              Вибачте, але ця сторінка не існує або була переміщена
            </p>
            <UButton
              to="/"
              size="lg"
              class="gradient-primary text-white shine-sweep"
              label="На головну"
              icon="i-lucide-arrow-left"
            />
          </div>
        </UPage>
      </UContainer>
    </UMain>

    <AppFooter />
    <UToaster />
  </div>
</template>
