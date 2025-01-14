<script setup>
const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
});
const addToCart = inject("addToCart");
const cart = inject("cart");
const count = computed(() => {
  return cart.value.filter((id) => id == props.product.id).length;
});

const ebook = computed(() => {
  return props.product.variants.find((variant) => variant.type === "Ebook");
});

const isEbookInCart = computed(() => {
  return cart.value.includes(ebook.value.id);
});

function addItemToCart(id) {
  if (cart.value.includes(id) && id === ebook.value.id) {
    return;
  }
  addToCart(id);
}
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
        <h3 class="text-lg lg:text-2xl font-bold lg:tracking-tight">
          {{ product.price }}
          <span v-if="count" class="text-sm text-gray-500">x {{ count }}</span>
        </h3>
        <h4 class="text-lg font-bold mt-4">Оберіть варіант</h4>
        <div class="flex gap-2 mt-4">
          <SharedButton
            v-for="variant in product.variants"
            :key="variant.id"
            @click="addItemToCart(variant.id)"
            :disabled="isEbookInCart && variant.id === ebook.id"
          >
            {{ variant.name }}
            <div class="text-sm font-bold">{{ variant.price }} грн</div>
          </SharedButton>
        </div>
        <p v-html="product.description" class="text-lg mt-4 text-slate-600"></p>
      </div>
    </div>
  </SharedContainer>
</template>
