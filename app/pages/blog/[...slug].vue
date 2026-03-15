<script setup lang="ts">
const route = useRoute()
const { global } = useAppConfig()

const { data: post } = await useAsyncData(`blog-${route.path}`, () => {
  return queryCollection('blog').path(route.path).first()
})

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const { data: relatedBook } = await useAsyncData(`blog-book-${post.value?.bookSlug}`, () => {
  if (!post.value?.bookSlug) return null
  return queryCollection('books').path(`/books/${post.value.bookSlug}`).first()
})

const pageUrl = computed(() => `https://kulikova.pp.ua${route.path}`)

const telegramShareUrl = computed(() =>
  `https://t.me/share/url?url=${encodeURIComponent(pageUrl.value)}&text=${encodeURIComponent(post.value?.title ?? '')}`
)

const toast = useToast()
function copyLink() {
  navigator.clipboard.writeText(pageUrl.value)
  toast.add({ title: 'Посилання скопійовано', color: 'success' })
}

const telegramOrderUrl = computed(() => {
  if (!relatedBook.value) return global.meetingLink
  const text = encodeURIComponent(`Привіт! Пишу з сайту. Хочу замовити книгу «${relatedBook.value.title}»`)
  return `${global.meetingLink}?text=${text}`
})

const bookCoverAbsolute = computed(() =>
  relatedBook.value?.cover ? `https://kulikova.pp.ua${relatedBook.value.cover}` : undefined
)

useSeoMeta({
  title: post.value?.title,
  ogTitle: post.value?.title,
  description: post.value?.description,
  ogDescription: post.value?.description,
  ogImage: bookCoverAbsolute.value ?? 'https://kulikova.pp.ua/images/books/book1.png',
  ogImageWidth: 800,
  ogImageHeight: 600,
  twitterImage: bookCoverAbsolute.value ?? 'https://kulikova.pp.ua/images/books/book1.png',
  ogType: 'article',
  articlePublishedTime: post.value?.date,
  articleAuthor: 'Тетяна Кулікова',
})

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.value?.title,
      description: post.value?.description,
      datePublished: post.value?.date,
      author: {
        '@type': 'Person',
        name: 'Тетяна Кулікова',
        url: 'https://kulikova.pp.ua/about'
      },
      publisher: {
        '@type': 'Person',
        name: 'Тетяна Кулікова'
      },
      inLanguage: 'uk',
      url: pageUrl.value
    })
  }]
})
</script>

<template>
  <UPage v-if="post">
    <UPageSection>
      <div class="max-w-2xl mx-auto">
        <!-- Header -->
        <div class="mb-8">
          <div class="flex flex-wrap items-center gap-3 mb-4">
            <UBadge :label="post.category" variant="subtle" size="sm" />
            <span class="text-sm text-muted">
              {{ new Date(post.date).toLocaleDateString('uk-UA', { day: 'numeric', month: 'long', year: 'numeric' }) }}
            </span>
            <span v-if="post.readTime" class="text-sm text-muted flex items-center gap-1">
              <UIcon name="i-lucide-clock" class="size-3.5" />
              {{ post.readTime }} хв читання
            </span>
          </div>
          <h1 class="text-2xl sm:text-3xl font-bold text-highlighted leading-tight mb-3">
            {{ post.title }}
          </h1>
          <p class="text-lg text-toned">
            {{ post.description }}
          </p>
        </div>

        <!-- Article body -->
        <div class="prose prose-neutral dark:prose-invert max-w-none
          prose-headings:font-heading prose-headings:text-highlighted
          prose-h2:text-xl prose-h2:font-semibold prose-h2:mt-8 prose-h2:mb-3
          prose-h3:text-lg prose-h3:font-semibold prose-h3:mt-6 prose-h3:mb-2
          prose-p:text-toned prose-p:leading-relaxed
          prose-strong:text-highlighted prose-strong:font-semibold
          prose-li:text-toned
          prose-a:text-primary prose-a:no-underline hover:prose-a:underline">
          <ContentRenderer :value="post" />
        </div>

        <!-- Related book CTA -->
        <div
          v-if="relatedBook"
          class="mt-12 p-6 rounded-2xl border border-accented bg-elevated/50"
        >
          <div class="flex gap-4 items-start">
            <NuxtImg
              :src="relatedBook.cover"
              :alt="relatedBook.title"
              width="72"
              height="100"
              loading="lazy"
              class="rounded-md shadow-md ring-1 ring-default shrink-0"
            />
            <div class="flex-1 min-w-0">
              <p class="text-xs text-muted uppercase tracking-wide mb-1">Книга на тему статті</p>
              <h3 class="font-semibold text-highlighted text-base mb-1">
                {{ relatedBook.title }}
              </h3>
              <p class="text-sm text-toned line-clamp-2 mb-3">
                {{ relatedBook.description }}
              </p>
              <UButton
                icon="i-simple-icons-telegram"
                label="Замовити книгу"
                size="sm"
                :to="telegramOrderUrl"
                target="_blank"
              />
            </div>
          </div>
        </div>

        <!-- Share -->
        <div class="mt-10 pt-8 border-t border-default">
          <p class="text-sm text-muted mb-3">Поділитися статтею</p>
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

        <!-- Back -->
        <div class="mt-8">
          <UButton
            to="/blog"
            icon="i-lucide-arrow-left"
            label="Усі статті"
            color="neutral"
            variant="ghost"
            size="sm"
          />
        </div>
      </div>
    </UPageSection>
  </UPage>
</template>
