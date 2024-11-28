\
<script setup>
defineProps({
  product: {
    type: Object,
    required: true,
  },
});
</script>

<template>
  <SharedContainer>
    <div class="md:block">
      <UCarousel
        :items="product.images"
        v-slot="{ item }"
        :ui="{ item: 'basis-full h-full', container: 'h-full md:h-[600px]' }"
        class="shrink-0 mb-6 md:mb-0 md:float-left md:mr-6 w-full md:w-1/2 h-full md:h-[600px]"
        arrows
      >
        <NuxtImg
          :src="item"
          :alt="product.name"
          format="webp"
          loading="lazy"
          class="w-full h-full object-cover"
        />
      </UCarousel>

      <div>
        <h2 class="text-xl lg:text-3xl font-bold lg:tracking-tight">
          {{ product.name }}
        </h2>
        <p v-html="product.description" class="text-lg mt-4 text-slate-600"></p>
      </div>
    </div>
  </SharedContainer>
</template>
