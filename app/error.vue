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
  description: 'Вибачте, але цю сторінку не вдалося знайти.'
})


</script>

<template>
  <div>
    <AppHeader :links="navLinks" />

    <UMain>
      <UContainer>
        <UPage>
          <UError :error="error" />
        </UPage>
      </UContainer>
    </UMain>

    <AppFooter />
    <UToaster />
  </div>
</template>
