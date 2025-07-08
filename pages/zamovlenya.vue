<script setup lang="ts">
const googleSheetsUrl =
  "https://script.google.com/macros/s/AKfycbxWykSQEvtN3FTurXY3G8pXhWiwYQEI1w0_QGkZ5k8r/dev";
definePageMeta({
  layout: "landing",
});
const submitLoading = ref(false);
const cart = inject("cart");
if (!cart.value.length) {
  navigateTo("/");
}

const form = reactive({
  name: "",
  phone: "",
  city: "",
  post: "",
  items: cart.value,
});

const toast = useToast();

const submit = async () => {
  if (!form.name || !form.phone || !form.city || !form.post) {
    toast.add({
      title: "Заповніть всі поля",
      color: "red",
    });
    return;
  }
  try {
    submitLoading.value = true;
    const response = await fetch(googleSheetsUrl, {
      method: "POST",
      // mode: "no-cors", // TEMPORARY FIX
      redirect: "follow",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(form),
    });
    console.log(response.data.value);
    // if (response.data.error) {
    //   toast.add({
    //     title: "Помилка",
    //     description: response.data.error,
    //     color: "red",
    //   });
    // } else {
    //   form.items = [];
    //   cart.value = [];
    //   navigateTo("/");
    //   toast.add({
    //     title: "Замовлення оформлено",
    //     color: "green",
    //   });
    // }
  } catch (error) {
    toast.add({
      title: "Помилка",
      description: error.message,
      color: "red",
    });
  } finally {
    submitLoading.value = false;
  }
  submitLoading.value = false;
};
</script>

<template>
  <SharedContainer>
    <SharedSectionhead>
      <template v-slot:title>Оформлення замовлення</template>
    </SharedSectionhead>
    <UForm :state="form" class="gap-3 flex flex-col max-w-md mx-auto mt-12">
      <UFormGroup label="Ім'я та прізвище" name="name">
        <UInput v-model="form.name" />
      </UFormGroup>
      <UFormGroup label="Телефон" name="phone">
        <UInput v-model="form.phone" />
      </UFormGroup>
      <UFormGroup label="Місто" name="city">
        <UInput v-model="form.city" />
      </UFormGroup>
      <UFormGroup label="Відділення" name="post">
        <UInput v-model="form.post" />
      </UFormGroup>
      <UButton
        color="primary"
        @click="submit"
        class="block"
        :disabled="submitLoading"
        :loading="submitLoading"
      >
        Оформити замовлення
      </UButton>
    </UForm>
  </SharedContainer>
</template>
