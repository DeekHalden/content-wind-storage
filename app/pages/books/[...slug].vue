<script setup lang="ts">
const route = useRoute()
const { global } = useAppConfig()

const toast = useToast()

const pageUrl = `https://kulikova.pp.ua${route.path}`

function copyLink() {
  navigator.clipboard.writeText(pageUrl)
  toast.add({ title: 'Посилання скопійовано', color: 'success' })
}

const telegramShareUrl = computed(() =>
  `https://t.me/share/url?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(page.value?.title ?? '')}`
)

const { data: page } = await useAsyncData(`book-${route.path}`, () => {
  return queryCollection('books').path(route.path).first()
})

const telegramOrderUrl = computed(() => {
  if (!page.value) return global.meetingLink
  const text = encodeURIComponent(`Привіт! Пишу з сайту. Хочу замовити книгу «${page.value.title}»`)
  return `${global.meetingLink}?text=${text}`
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

useSeoMeta({
  title: page.value?.title,
  ogTitle: page.value?.title,
  description: page.value?.description,
  ogDescription: page.value?.description,
  ogImage: page.value?.cover ? `https://kulikova.pp.ua${page.value.cover}` : 'https://kulikova.pp.ua/images/books/book1.png',
  ogImageWidth: 800,
  ogImageHeight: 600,
  twitterImage: page.value?.cover ? `https://kulikova.pp.ua${page.value.cover}` : undefined,
  ogType: 'book'
})

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Book',
      name: page.value?.title,
      description: page.value?.description,
      image: page.value?.cover,
      author: {
        '@type': 'Person',
        name: 'Тетяна Кулікова'
      },
      publisher: {
        '@type': 'Person',
        name: 'Тетяна Кулікова'
      },
      inLanguage: 'uk',
      numberOfPages: page.value?.pages,
      genre: page.value?.category,
      offers: page.value?.prices?.map((p: any) => ({
        '@type': 'Offer',
        price: parseInt(p.price),
        priceCurrency: 'UAH',
        availability: 'https://schema.org/InStock',
        name: p.format
      }))
    })
  }]
})
</script>

<template>
  <UPage v-if="page">
    <UPageHero
      :title="page.title"
      :description="page.subtitle"
      orientation="horizontal"
      :ui="{
        container: 'lg:flex sm:flex-row items-center',
        title: '!mx-0 text-left',
        description: '!mx-0 text-left',
        links: 'justify-start'
      }"
    >
      <template #headline>
        <UBadge
          :label="page.category"
          variant="subtle"
          size="md"
        />
      </template>
      <NuxtImg
        :src="page.cover"
        :alt="page.title"
        width="280"
        height="400"
        loading="eager"
        fetchpriority="high"
        class="rounded-lg shadow-xl ring-1 ring-default"
      />
    </UPageHero>

    <UPageSection :ui="{ container: '!pt-0' }">
      <div class="flex flex-wrap gap-6 mb-8">
        <div
          v-if="page.pages"
          class="text-center"
        >
          <p class="stat-value text-2xl">
            {{ page.pages }}
          </p>
          <p class="text-sm text-muted">
            сторінок
          </p>
        </div>
        <div v-if="page.techniques" class="text-center">
          <p class="stat-value text-2xl">
            {{ page.techniques }}
          </p>
          <p class="text-sm text-muted">
            у посібнику
          </p>
        </div>
        <div v-if="page.experts" class="text-center">
          <p class="stat-value text-2xl">
            {{ page.experts }}
          </p>
          <p class="text-sm text-muted">
            долучились
          </p>
        </div>
      </div>

      <p class="text-lg text-toned whitespace-pre-line max-w-3xl">
        {{ page.synopsis }}
      </p>

      <div
        v-if="page.benefits?.length"
        class="mt-10"
      >
        <h2 class="text-2xl font-semibold mb-4">
          Що ви отримаєте
        </h2>
        <ul class="space-y-3">
          <li
            v-for="(benefit, index) in page.benefits"
            :key="index"
            class="flex items-start gap-3"
          >
            <UIcon
              name="i-lucide-check"
              class="size-5 text-primary shrink-0 mt-0.5"
            />
            <span class="text-toned">{{ benefit }}</span>
          </li>
        </ul>
      </div>

      <div class="mt-10">
        <h2 class="text-2xl font-semibold mb-6">
          Зміст
        </h2>
        <div class="space-y-3">
          <div
            v-for="(chapter, index) in page.chapters"
            :key="index"
            class="flex items-start gap-4 p-4 rounded-lg bg-elevated/50"
          >
            <span class="text-sm font-medium text-muted min-w-8">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <h3 class="font-medium text-highlighted">
              {{ chapter }}
            </h3>
          </div>
        </div>
      </div>

      <div
        v-if="page.audience"
        class="mt-10 p-6 rounded-xl bg-elevated/50 border border-default"
      >
        <h3 class="font-semibold text-highlighted mb-2">
          Для кого ця книга
        </h3>
        <p class="text-toned">
          {{ page.audience }}
        </p>
      </div>

      <div class="mt-12">
        <div
          v-if="page.prices?.length"
          class="flex flex-wrap gap-4 mb-6"
        >
          <div
            v-for="(p, index) in page.prices"
            :key="index"
            class="px-5 py-3 rounded-lg bg-elevated/50 border border-default text-center"
          >
            <p class="text-sm text-muted">
              {{ p.format }}
            </p>
            <p class="text-lg font-semibold text-highlighted">
              {{ p.price }}
            </p>
          </div>
        </div>
        <UButton
          icon="i-simple-icons-telegram"
          label="Замовити в Telegram"
          color="primary"
          size="lg"
          :to="telegramOrderUrl"
          target="_blank"
        />
      </div>

      <div class="mt-10 pt-8 border-t border-default">
        <p class="text-sm text-muted mb-3">Поділитися</p>
        <div class="flex flex-wrap gap-2">
          <UButton
            icon="i-simple-icons-telegram"
            label="Telegram"
            color="neutral"
            variant="outline"
            size="sm"
            :to="telegramShareUrl"
            target="_blank"
          />
          <UButton
            icon="i-lucide-link"
            label="Скопіювати посилання"
            color="neutral"
            variant="outline"
            size="sm"
            @click="copyLink"
          />
        </div>
      </div>
    </UPageSection>
  </UPage>
</template>
