<script setup lang="ts">
const { data: page } = await useAsyncData('index', () => {
  return queryCollection('index').first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

useSeoMeta({
  title: page.value?.seo.title || page.value?.title,
  ogTitle: page.value?.seo.title || page.value?.title,
  description: page.value?.seo.description || page.value?.description,
  ogDescription: page.value?.seo.description || page.value?.description,
  ogImage: 'https://kulikova.pp.ua/images/books/book1.png',
  ogImageWidth: 800,
  ogImageHeight: 600,
  twitterImage: 'https://kulikova.pp.ua/images/books/book1.png'
})

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          name: 'Тетяна Кулікова | Психолог',
          url: 'https://kulikova.pp.ua',
          description: page.value?.seo?.description || page.value?.description
        },
        {
          '@type': 'Person',
          name: 'Тетяна Кулікова',
          jobTitle: 'Психолог',
          description: 'Практикуючий психолог з 15-річним досвідом, автор 4 книг-бестселерів',
          url: 'https://kulikova.pp.ua/about',
          sameAs: [
            'https://t.me/with_Kulikova',
            'https://instagram.com/with_Kulikova'
          ]
        }
      ]
    })
  }]
})
</script>

<template>
  <UPage v-if="page">
    <LandingHero :page />
    <LandingStats :page />
    <LandingBenefits :page />
    <LandingBooksPreview />
    <LandingAbout :page />
    <LandingTestimonials :page />
    <LandingFAQ :page />
    <LandingCTA :page />
  </UPage>
</template>
