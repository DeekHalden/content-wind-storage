<script setup>
definePageMeta({
  layout: "landing",
});
const { t } = useI18n();
const route = useRoute();
const { data: book } = await useAsyncData("book", () =>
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
