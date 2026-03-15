<script setup lang="ts">
const colorMode = useColorMode()

const color = computed(() => colorMode.value === 'dark' ? '#131614' : '#fafaf7')

useHead({
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { key: 'theme-color', name: 'theme-color', content: color }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' },
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'dns-prefetch', href: 'https://t.me' }
  ],
  htmlAttrs: {
    lang: 'uk'
  }
})

useSeoMeta({
  titleTemplate: '%s — Тетяна Кулікова | Психолог',
  twitterCard: 'summary_large_image',
  ogSiteName: 'Тетяна Кулікова | Психолог',
  ogType: 'website',
  ogLocale: 'uk_UA',
  author: 'Тетяна Кулікова'
})

const route = useRoute()
useHead({
  link: [
    { rel: 'canonical', href: `https://kulikova.pp.ua${route.path}` }
  ]
})

</script>

<template>
  <UApp>
    <NuxtLayout>
      <UMain class="relative">
        <NuxtPage />
      </UMain>
    </NuxtLayout>

  </UApp>
</template>
