<script setup lang="ts">
const { global } = useAppConfig()

const { data: books } = await useAsyncData('books', () => {
  return queryCollection('books').all()
})

function telegramOrderUrl(bookTitle: string) {
  const text = encodeURIComponent(`Привіт! Пишу з сайту. Хочу замовити книгу «${bookTitle}»`)
  return `${global.meetingLink}?text=${text}`
}

useSeoMeta({
  title: 'Книги',
  ogTitle: 'Книги — Тетяна Кулікова | Психолог',
  description: 'Книги з психології від Тетяни Кулікової. Арттерапія, травматерапія, самооцінка, натхнення.',
  ogDescription: 'Книги з психології від Тетяни Кулікової. Арттерапія, травматерапія, самооцінка, натхнення.',
  ogImage: 'https://kulikova.pp.ua/images/books/book1.png',
  ogImageWidth: 800,
  ogImageHeight: 600
})
</script>

<template>
  <UPage>
    <UPageHero
      title="Мої книги"
      description="Професійні методичні посібники та натхненні історії, створені на основі багаторічного досвіду роботи з клієнтами"
      :ui="{
        title: 'text-3xl sm:text-4xl',
        description: 'text-muted max-w-2xl'
      }"
    />

    <UPageSection :ui="{ container: '!pt-0' }">
      <div class="grid gap-8">
        <NuxtLink
          v-for="book in books"
          :key="book.path"
          :to="book.path"
          class="group flex flex-col sm:flex-row gap-6 sm:gap-8 p-6 rounded-xl bg-elevated/50 border border-default hover:border-accented transition-colors"
        >
          <NuxtImg
            :src="book.cover"
            :alt="book.title"
            width="200"
            height="290"
            loading="lazy"
            class="rounded-lg shadow-lg ring-1 ring-default self-center sm:self-start shrink-0"
          />
          <div class="flex flex-col gap-3">
            <UBadge
              v-if="book.category"
              :label="book.category"
              variant="subtle"
              size="sm"
              class="self-start"
            />
            <h2 class="text-2xl font-semibold text-highlighted group-hover:text-primary transition-colors">
              {{ book.title }}
            </h2>
            <p
              v-if="book.subtitle"
              class="text-toned"
            >
              {{ book.subtitle }}
            </p>
            <p class="text-sm text-muted line-clamp-3">
              {{ book.description }}
            </p>
            <div
              v-if="book.techniques || book.pages"
              class="flex gap-4 text-sm text-muted"
            >
              <span v-if="book.pages">{{ book.pages }} стор.</span>
              <span v-if="book.techniques">{{ book.techniques }}</span>
            </div>
            <div class="flex items-center gap-4 mt-auto pt-2">
              <span
                v-if="book.prices?.length"
                class="text-lg font-semibold text-highlighted"
              >
                від {{ book.prices[0].price }}
              </span>
              <UButton
                icon="i-simple-icons-telegram"
                label="Замовити"
                color="primary"
                size="sm"
                :to="telegramOrderUrl(book.title)"
                target="_blank"
                @click.stop
              />
            </div>
          </div>
        </NuxtLink>
      </div>
    </UPageSection>
  </UPage>
</template>
