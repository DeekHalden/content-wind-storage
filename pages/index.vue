<script setup>
definePageMeta({
  layout: "landing",
});
const { data: popularBooks } = useAsyncData("knygy", () =>
  queryContent("knygy").where({ popular: true }).find()
);
</script>

<template>
  <SharedContainer>
    <IndexHero></IndexHero>
    <IndexFeatures></IndexFeatures>
    <NuxtImg
      src="/img/index.jpeg"
      width="1200"
      height="700"
      loading="lazy"
      class="mt-16"
      preload
    />
    <!-- <IndexLogos></IndexLogos> -->
    <div class="mt-16">
      <h3 class="text-4xl lg:text-5xl font-bold lg:tracking-tight">
        {{ $t("index.popular.title") }}
      </h3>
      <div
        class="grid justify-center gap-2 mx-auto mt-12 sm:grid-cols-2 md:grid-cols-3"
      >
        <BooksPricing v-for="item of popularBooks" :plan="item" />
      </div>
    </div>
    <IndexCta></IndexCta>
  </SharedContainer>
</template>
