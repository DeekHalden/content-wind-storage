<script setup>
definePageMeta({
  layout: "landing",
});
</script>

<template>
  <SharedContainer>
    <SharedSectionhead>
      <template v-slot:title>Ideas</template>
      <template v-slot:desc>Simple Ideas Worth Sharing.</template>
    </SharedSectionhead>
    <div class="grid md:grid-cols-3 gap-10 mx-auto max-w-screen-lg mt-12"></div>
  </SharedContainer>
</template>
