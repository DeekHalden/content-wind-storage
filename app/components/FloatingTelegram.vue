<script setup lang="ts">
const { global } = useAppConfig()
const telegramUrl = `${global.meetingLink}?text=${encodeURIComponent('Привіт! Пишу з сайту')}`
</script>

<template>
  <a
    :href="telegramUrl"
    target="_blank"
    rel="noopener noreferrer"
    class="lg:hidden fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full gradient-primary text-white shadow-lg hover:brightness-110 active:scale-95 transition-all"
    aria-label="Написати в Telegram"
  >
    <UIcon name="i-simple-icons-telegram" class="size-5" />
    <span class="text-sm font-medium">Написати</span>
  </a>
</template>
