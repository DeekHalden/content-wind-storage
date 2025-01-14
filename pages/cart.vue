<script setup lang="ts">
definePageMeta({
  layout: "landing",
});

const cart = inject("cart");
const removeFromCart = inject("removeFromCart");
const clearCart = inject("clearCart");
const addToCart = inject("addToCart");
const removeOneItemFromCart = inject("removeOneItemFromCart");
const { data: books } = useAsyncData(
  "books",
  () => queryContent("books").find() || []
);

const mappedBooks = computed(() => {
  return (
    books?.value?.map((book) => {
      book.count = cart.value.filter((id) => id == book.id).length;
      return book;
    }) || []
  );
});
</script>

<template>
  <SharedContainer class="relative">
    <SharedSectionhead>
      <template v-slot:title>Кошик книжок</template>
      <template v-slot:desc>
        <p>Тут Ви можете змінити бажану кількість книжок</p>
      </template>
    </SharedSectionhead>
    <div
      class="flex justify-end gap-2 mt-8 z-20 sticky top-0 bg-white py-4"
      v-if="cart.length"
    >
      <SharedButton @click="clearCart" style-name="outline"
        >Очистити кошик</SharedButton
      >
      <SharedButton>Оформити замовлення</SharedButton>
    </div>
    <div
      class="grid justify-center gap-2 mx-auto sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
    >
      <BooksPricing v-for="item of mappedBooks" :plan="item">
        <template v-slot:price>
          <span class="ml-auto inline-block" v-if="item.count > 0"
            >x {{ item.count }}</span
          >
        </template>
        <SharedButton
          @click="() => removeOneItemFromCart(item)"
          :disabled="item.count === 0"
          class="bg-green-200"
          ><UIcon name="i-heroicons-minus-20-solid"
        /></SharedButton>
        <SharedButton @click="() => addToCart(item.id)"
          ><UIcon name="i-heroicons-plus-20-solid"
        /></SharedButton>
      </BooksPricing>
    </div>
  </SharedContainer>
</template>
