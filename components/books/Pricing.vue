<script setup>
defineProps(["plan"]);
const isOpen = ref(false);
const openSlideover = async () => {
  isOpen.value = true;
};
const addToCart = inject("addToCart");
const cart = inject("cart");
</script>

<template>
  <div class="flex flex-col relative group">
    <!-- <a
      :href="plan._path || '#'"
      class="absolute inset-0 w-full h-full group-hover:z-10"
    ></a> -->
    <div
      class="rounded-lg flex-1 flex flex-col w-full order-first lg:order-none p-2 md:group-hover:scale-105 transition-transform duration-300 md:group-hover:shadow-lg"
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
          {{
            plan.price && typeof plan.price === "object"
              ? plan.price.monthly
              : plan.price
          }}
          <slot name="price" />
        </p>
        <div class="flex gap-2 mt-3">
          <SharedLink
            :href="plan._path || '#'"
            block
            style-name="secondary"
            size="xs"
          >
            {{ plan.button.text || "Get Started" }}
          </SharedLink>
          <!-- :href="plan._path || '#'" -->
          <!-- styleName="inverted" -->
          <slot>
            <SharedButton
              @click="addToCart(plan.id)"
              block
              :styleName="plan.popular ? 'primary' : 'outline'"
              size="xs"
              class="group-hover:z-20 relative"
            >
              {{ $t("book.order") }}
            </SharedButton>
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
