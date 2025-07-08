<script setup>
const props = defineProps(["plan"]);
const isOpen = ref(false);
const openSlideover = async () => {
  isOpen.value = true;
};
const addToCart = inject("addToCart");
const cart = inject("cart");
const isPopoverOpen = ref(false);
const selectedVariant = ref(null);
const selectVariant = (variant) => {
  selectedVariant.value = variant;
};

const ebookVariant = computed(() => {
  return props.plan.variants.find((variant) => variant.type === "Ebook");
});

const isEbookVariantInCart = computed(() => {
  return cart.value.includes(ebookVariant.value.id);
});

const addVariantToCart = () => {
  if (
    isEbookVariantInCart.value &&
    selectedVariant.value.id === ebookVariant.value.id
  ) {
    return;
  }
  addToCart(selectedVariant.value.id);
  selectedVariant.value = null;
};
</script>

<template>
  <div class="flex flex-col relative group">
    <!-- <a
      :href="plan._path || '#'"
      class="absolute inset-0 w-full h-full group-hover:z-10"
    ></a> -->
    <div
      class="rounded-lg flex-1 flex flex-col w-full order-first lg:order-none p-2 transition-transform duration-300 md:group-hover:shadow-lg"
    >
      <NuxtImg
        :src="plan.image"
        fit="cover"
        height="400"
        width="400"
        loading="lazy"
        format="webp"
        class="w-full"
      />
      <div>
        <h6
          class="text-md lg:text-xl font-medium text-gray-700 mt-2 sm:min-h-20 lg:min-h-[120px]"
          :title="plan.name"
        >
          {{ plan.name }}
        </h6>
        <p class="mt-3 text-md lg:text-xl font-bold text-black">
          Від {{ plan.variants?.[0]?.price }} грн
          <slot name="price" />
        </p>
        <div class="flex gap-2 mt-3">
          {{ plan._path }}
          <SharedLink
            :href="plan._path || '#'"
            style-name="secondary"
            size="xs"
            class="w-1/2"
          >
            {{ plan.button?.text || "Get Started" }}
          </SharedLink>
          <!-- :href="plan._path || '#'" -->
          <!-- styleName="inverted" -->
          <slot>
            <UPopover v-model:open="isPopoverOpen" class="h-full w-1/2 grow-1">
              <!-- @click="isPopoverOpen = !isPopoverOpen" -->
              <SharedButton
                block
                style-name="primary"
                size="xs"
                class="group-hover:z-20 relative h-full"
              >
                {{ $t("book.order") }}
              </SharedButton>
              <!-- <UButton color="gray" @click="isPopoverOpen = !isPopoverOpen">
                    {{ $t("book.order") }}
                  </UButton> -->

              <template #panel>
                <div class="p-4 space-y-2">
                  <p class="text-sm font-semibold">Оберіть варіант:</p>
                  <hr />
                  <div class="flex gap-2 flex-wrap py-1">
                    <SharedButton
                      v-for="variant in plan.variants"
                      :key="variant.id"
                      :color="
                        selectedVariant?.id === variant.id ? 'primary' : 'gray'
                      "
                      class="cursor-pointer px-4 py-2 rounded-md"
                      :class="{
                        'opacity-50 cursor-not-allowed pointer-events-none':
                          isEbookVariantInCart &&
                          variant.id === ebookVariant.id,
                      }"
                      @click="selectVariant(variant)"
                    >
                      {{ variant.name }}
                      <div class="text-sm font-bold">
                        {{ variant.price }} грн
                      </div>
                    </SharedButton>
                  </div>
                  <hr />
                  <UButton
                    class="mt-4 ml-auto"
                    :disabled="!selectedVariant"
                    color="primary"
                    @click="addVariantToCart(selectedVariant.id)"
                  >
                    Додати
                    {{ selectedVariant ? selectedVariant.name : "" }} до кошика
                  </UButton>
                </div>
              </template>
            </UPopover>
          </slot>
        </div>
      </div>
    </div>
  </div>
  <!-- <USlideover v-model="isOpen">
    <div class="p-4 flex-1">
      <UButton
        color="gray"
        variant="ghost"
        size="sm"
        icon="i-heroicons-x-mark-20-solid"
        class="flex sm:hidden absolute end-5 top-5 z-10"
        square
        padded
        @click="isOpen = false"
      />
      <Placeholder class="h-full" />
    </div>
  </USlideover> -->
</template>
