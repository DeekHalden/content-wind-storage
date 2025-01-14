<script setup lang="ts">
import { useLocalStorage } from "@vueuse/core";
const cart = useLocalStorage("cart", []);

const addToCart = (item: any) => {
  cart.value.push(item);
};

const removeOneItemFromCart = (item: any) => {
  const itemIndex = cart.value.findIndex((id) => id === item.id);
  if (itemIndex !== -1) {
    cart.value.splice(itemIndex, 1);
  }
};

const removeFromCart = (item: any) => {
  cart.value = cart.value.filter((id) => id !== item.id);
};

const clearCart = () => {
  cart.value = [];
};

defineExpose({
  cart,
  addToCart,
  removeFromCart,
  clearCart,
});

provide("cart", cart);
provide("addToCart", addToCart);
provide("removeFromCart", removeFromCart);
provide("clearCart", clearCart);
provide("removeOneItemFromCart", removeOneItemFromCart);
</script>

<template>
  <div>
    <slot />
  </div>
</template>
