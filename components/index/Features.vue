<script setup>
const features = [
  {
    title: "Професійний досвід:",
    description:
      "Багаторічна практика у сфері психології дозволяє ділитися перевіреними методиками та порадами.",
    icon: "bx:bxs-briefcase",
  },
  {
    title: "Індивідуальний підхід:",
    description:
      "Книги написані з урахуванням різних життєвих ситуацій та потреб кожної людини.",
    icon: "bx:bxs-window-alt",
  },
  {
    title: "Практичні інструменти:",
    description:
      "Реальні вправи та техніки, які ви можете застосувати одразу після прочитання.",
    icon: "bx:bxs-pencil",
  },
];
</script>

<template>
  <div class="mt-16 md:mt-0">
    <h2 class="text-4xl lg:text-5xl font-bold lg:tracking-tight">
      {{ $t("index.features.title") }}
    </h2>

    <p class="text-lg mt-4 text-slate-600">
      {{ $t("index.features.description") }}
    </p>
  </div>

  <div class="mt-16">
    <h3 class="text-4xl lg:text-5xl font-bold lg:tracking-tight">
      {{ $t("index.features.subtitle") }}
    </h3>
    <div class="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
      <div v-for="item of features" class="flex gap-4 items-start">
        <div class="mt-1 bg-black rounded-full p-2 w-8 h-8 shrink-0">
          <Icon class="text-white" :name="item.icon" />
        </div>
        <div>
          <h3 class="font-semibold text-lg">{{ item.title }}</h3>
          <p class="text-slate-500 mt-2 leading-relaxed">
            {{ item.description }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
