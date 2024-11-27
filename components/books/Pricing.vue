<script setup>
defineProps(["plan"]);
</script>

<template>
  <div class="flex flex-col relative group">
    <a
      :href="plan._path || '#'"
      class="absolute inset-0 w-full h-full group-hover:z-10"
    ></a>
    <div
      class="rounded-lg flex-1 flex flex-col w-full order-first lg:order-none p-2 group-hover:scale-105 transition-transform duration-300 group-hover:shadow-lg"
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
        <h6 class="text-md font-medium text-gray-700 mt-2" :title="plan.name">
          {{ plan.name }}
        </h6>
        <p class="mt-3 text-mdxl font-bold text-black">
          {{
            plan.price && typeof plan.price === "object"
              ? plan.price.monthly
              : plan.price
          }}
        </p>
        <div class="flex gap-2 mt-3">
          <SharedLink
            :href="plan._path || '#'"
            block
            :styleName="plan.popular ? 'primary' : 'outline'"
            size="xs"
          >
            {{ plan.button.text || "Get Started" }}
          </SharedLink>
          <SharedLink
            :href="plan._path || '#'"
            block
            styleName="inverted"
            :styleName="plan.popular ? 'primary' : 'outline'"
            size="xs"
          >
            {{ $t("book.order") }}
          </SharedLink>
        </div>
      </div>
    </div>
  </div>
</template>
