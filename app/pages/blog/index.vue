<script setup lang="ts">
useHead({ htmlAttrs: { lang: 'uk' } })

useSeoMeta({
  title: 'Блог — Тетяна Кулікова',
  description: 'Статті про психологію, арттерапію, самооцінку та відновлення від практикуючого психолога Тетяни Кулікової.',
  ogTitle: 'Блог — Тетяна Кулікова',
  ogDescription: 'Статті про психологію, арттерапію, самооцінку та відновлення від практикуючого психолога Тетяни Кулікової.',
})

const { data: posts } = await useAsyncData('blog-list', () => {
  return queryCollection('blog').order('date', 'DESC').all()
})

const categoryColor: Record<string, string> = {
  'Арттерапія': 'success',
  'Психологія стосунків': 'info',
  'Особистісний розвиток': 'primary',
  'Травматерапія': 'warning',
  'Натхнення': 'neutral',
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('uk-UA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
</script>

<template>
  <UPage>
    <!-- Hero -->
    <UPageSection class="pb-0">
      <div class="max-w-2xl">
        <UBadge label="Психологія на практиці" variant="subtle" size="sm" class="mb-4" />
        <h1 class="text-3xl sm:text-4xl font-bold text-highlighted mb-3">
          Блог
        </h1>
        <p class="text-lg text-toned max-w-lg">
          Практичні знання з психології, арттерапії та особистісного зростання
        </p>
      </div>
    </UPageSection>

    <!-- Post list -->
    <UPageSection>
      <div v-if="posts?.length" class="space-y-0 divide-y divide-default max-w-2xl">
        <NuxtLink
          v-for="post in posts"
          :key="post.path"
          :to="post.path"
          class="group flex flex-col gap-2 py-7 first:pt-0 last:pb-0"
        >
          <!-- Meta row -->
          <div class="flex flex-wrap items-center gap-2 text-xs text-muted">
            <UBadge
              :label="post.category"
              :color="(categoryColor[post.category] as any) || 'neutral'"
              variant="subtle"
              size="xs"
            />
            <span>{{ formatDate(post.date) }}</span>
            <span v-if="post.readTime" class="flex items-center gap-1">
              <UIcon name="i-lucide-clock-3" class="size-3" />
              {{ post.readTime }} хв читання
            </span>
          </div>

          <!-- Title -->
          <h2 class="text-lg sm:text-xl font-semibold text-highlighted leading-snug group-hover:text-primary transition-colors duration-150">
            {{ post.title }}
          </h2>

          <!-- Description -->
          <p class="text-sm sm:text-base text-toned leading-relaxed line-clamp-2">
            {{ post.description }}
          </p>

          <!-- Read link -->
          <span class="flex items-center gap-1 text-sm text-primary font-medium mt-1 w-fit">
            Читати далі
            <UIcon name="i-lucide-arrow-right" class="size-3.5 group-hover:translate-x-0.5 transition-transform duration-150" />
          </span>
        </NuxtLink>
      </div>

      <p v-else class="text-muted py-20 text-center">
        Статей поки немає
      </p>
    </UPageSection>
  </UPage>
</template>
