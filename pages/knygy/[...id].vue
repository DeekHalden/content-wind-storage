<script setup>
definePageMeta({
  layout: "landing",
});
const route = useRoute();
const { data: book } = await useAsyncData("knygy", () =>
  queryContent(route.path).findOne()
);
if (!book.value) {
  // router.push("/404");

  throw createError({
    statusCode: 404,
    statusMessage: "Post not found",
    fatal: true,
  });
}
</script>

<template>
  <BooksProduct :product="book" />
</template>
