<template>
  <OrderProvider>
    <NuxtLoadingIndicator />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </OrderProvider>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";

const i18n = useI18n();
const colorMode = useColorMode();
colorMode.preference = "light";

useHead({
  htmlAttrs: {
    lang: i18n.locale,
  },
});
</script>

<style>
/* @import "tailwindcss"; */
</style>
