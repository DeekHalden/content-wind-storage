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
  return books.value
    .filter((book) =>
      book.variants.some((variant) => cart.value.includes(variant.id))
    )
    .reduce((acc, book) => {
      const { variants, name } = book;
      const vars = variants
        .map((variant) => {
          variant.count = cart.value.filter((id) => id === variant.id).length;
          return { ...variant, bookName: name, link: `/books/${book.id}` };
        })
        .filter((variant) => variant.count > 0);
      acc.push(...vars);
      return acc;
    }, []);
});

function getTotal() {
  return mappedBooks.value.reduce((total, book) => {
    return total + book.price * book.count;
  }, 0);
}
function checkout() {
  navigateTo("/checkout");
}
</script>

<template>
  <SharedContainer>
    <SharedSectionhead>
      <template v-slot:title>Кошик книжок</template>
      <template v-slot:desc>
        <p>Тут Ви можете змінити бажану кількість книжок</p>
      </template>
    </SharedSectionhead>
    <ClientOnly>
      <UCard class="w-full mt-4 lg:mt-12">
        <template #header>
          <h3 class="text-lg font-semibold">Кошик книжок</h3>
        </template>

        <div v-if="cart.length === 0" class="text-gray-500 text-center py-4">
          Кошик порожній
        </div>

        <div v-else class="space-y-3">
          <div
            v-for="item in mappedBooks"
            :key="item.id"
            class="flex justify-between items-start"
          >
            <ULink
              :to="item.link"
              class="flex justify-between items-start flex-1"
            >
              <div>
                <p class="text-sm font-semibold">{{ item.bookName }}</p>
                <div class="flex items-center space-x-3 mt-1">
                  <UBadge :label="item.name" color="gray" class="text-xs" />
                  <p class="text-sm font-semibold">
                    {{ item.price }} грн x {{ item.count }}
                  </p>
                </div>
              </div>
            </ULink>

            <UButton
              color="red"
              variant="ghost"
              size="xs"
              @click="removeFromCart(item)"
            >
              ✕
            </UButton>
          </div>
        </div>

        <template v-if="mappedBooks.length > 0">
          <hr class="my-4" />
          <div class="flex justify-between items-end">
            <p class="text-sm font-semibold">Всього:</p>
            <p class="text-lg font-bold">{{ getTotal() }} грн</p>
          </div>
        </template>

        <div class="flex justify-end">
          <UButton
            class="mt-4 text-center"
            :disabled="mappedBooks.length === 0"
            color="primary"
            @click="checkout"
          >
            Оформити замовлення
          </UButton>
        </div>
      </UCard>
    </ClientOnly>
  </SharedContainer>
</template>
