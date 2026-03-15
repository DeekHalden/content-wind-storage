<script setup lang="ts">
const { global } = useAppConfig()

const { data: books } = await useAsyncData('index-books', () =>
  queryCollection('books').all()
)
</script>

<template>
  <UPageSection
    v-if="books?.length"
    title="Мої книги"
    :ui="{
      container: 'gap-8',
      title: 'text-2xl sm:text-3xl font-semibold'
    }"
  >
    <div class="flex gap-4 sm:gap-6 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
      <NuxtLink
        v-for="book in books"
        :key="book.path"
        :to="book.path"
        class="group shrink-0 w-56 sm:w-64 snap-start"
      >
        <div class="book-tilt">
          <NuxtImg
            :src="book.cover"
            :alt="book.title"
            width="256"
            height="370"
            loading="lazy"
            class="rounded-lg shadow-lg ring-1 ring-default w-full aspect-[7/10] object-cover"
          />
        </div>
        <div class="mt-3">
          <UBadge
            v-if="book.category"
            :label="book.category"
            variant="subtle"
            size="sm"
            class="mb-1"
          />
          <h3 class="font-semibold text-highlighted group-hover:text-primary transition-colors text-sm sm:text-base">
            {{ book.title }}
          </h3>
          <p v-if="book.prices?.length" class="text-sm text-muted mt-1">
            від {{ book.prices[0].price }}
          </p>
        </div>
      </NuxtLink>
    </div>
  </UPageSection>
</template>

<style scoped>
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
</style>
