<script setup lang="ts">
const googleSheetsUrl =
  "https://script.google.com/macros/s/AKfycbxWykSQEvtN3FTurXY3G8pXhWiwYQEI1w0_QGkZ5k8r/dev";
definePageMeta({
  layout: "landing",
});
const submitLoading = ref(false);
const cart = inject("cart") as Ref<any[]>;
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
      redirect: "follow",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result = await response.json();
    
    if (result.error) {
      toast.add({
        title: "Помилка",
        description: result.error,
        color: "red",
      });
    } else {
      form.items = [];
      cart.value = [];
      navigateTo("/");
      toast.add({
        title: "Замовлення успішно оформлено",
        description: "Ми зв'яжемося з вами найближчим часом",
        color: "green",
      });
    }
  } catch (error: any) {
    toast.add({
      title: "Помилка відправки",
      description: error.message || "Спробуйте ще раз пізніше",
      color: "red",
    });
  } finally {
    submitLoading.value = false;
  }
};
</script>

<template>
  <SharedContainer>
    <SharedSectionhead>
      <template v-slot:title>Оформлення замовлення</template>
    </SharedSectionhead>
    <UForm :state="form" class="gap-3 flex flex-col max-w-md mx-auto mt-12">
      <UFormGroup label="Ім'я та прізвище" name="name" required>
        <UInput v-model="form.name" placeholder="Введіть ваше ім'я та прізвище" />
      </UFormGroup>
      <UFormGroup label="Телефон" name="phone" required>
        <UInput v-model="form.phone" placeholder="+380XXXXXXXXX" />
      </UFormGroup>
      <UFormGroup label="Місто" name="city" required>
        <UInput v-model="form.city" placeholder="Назва міста" />
      </UFormGroup>
      <UFormGroup label="Відділення" name="post" required>
        <UInput v-model="form.post" placeholder="Номер відділення або адреса" />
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
