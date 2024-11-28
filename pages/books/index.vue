<script setup>
definePageMeta({
  layout: "landing",
});

const { data: books } = useAsyncData("books", () =>
  queryContent("books").find()
);
</script>

<template>
  <SharedContainer>
    <SharedSectionhead>
      <template v-slot:title
        >Наші Книги — Ваш Ключ до Особистісного Зростання</template
      >
      <template v-slot:desc
        >Відкрийте потенціал свого внутрішнього світу разом з нашими
        виданнями.Відкрийте для себе колекцію унікальних видань, що допоможуть
        вам і вашим близьким подолати життєві виклики, знайти внутрішню силу та
        розкрити свій потенціал. Наші книги створені для різних життєвих
        ситуацій і допоможуть вам зробити перші кроки до зцілення та
        гармонії.</template
      >
    </SharedSectionhead>

    <div
      class="grid justify-center gap-2 mx-auto mt-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
    >
      <BooksPricing v-for="item of books" :plan="item" />
    </div>
  </SharedContainer>
</template>
