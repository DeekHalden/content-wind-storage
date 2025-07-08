<script setup>
const { t } = useI18n();

const menuitems = [
  {
    title: t("navbar.home"),
    path: "/",
  },
  {
    title: t("navbar.books"),
    path: "/knygy",
  },
  {
    title: t("navbar.ideas"),
    path: "/idejy",
  },
  {
    title: t("navbar.about"),
    path: "/pro-mene",
  },
  {
    title: t("navbar.contact"),
    path: "/kontakty",
  },
  {
    title: t("navbar.cart"),
    path: "/korzyna",
    icon: "i-heroicons-shopping-cart-20-solid",
  },
];

const colorMode = useColorMode();
const isDark = computed({
  get() {
    return colorMode.value === "dark";
  },
  set() {
    colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
  },
});

const open = ref(false);
const cart = inject("cart");
</script>

<template>
  <SharedContainer>
    <header class="flex flex-col lg:flex-row justify-between items-center my-5">
      <div class="flex w-full lg:w-auto items-center justify-between">
        <a href="/" class="text-lg"
          ><span class="font-bold text-slate-800">T</span
          ><span class="text-slate-500">K</span>
        </a>
        <div class="block lg:hidden">
          <button @click="open = !open" class="text-gray-800">
            <svg
              fill="currentColor"
              class="w-4 h-4"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title>{{ t("navbar.menu") }}</title>
              <path
                v-show="open"
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M18.278 16.864a1 1 0 01-1.414 1.414l-4.829-4.828-4.828 4.828a1 1 0 01-1.414-1.414l4.828-4.829-4.828-4.828a1 1 0 011.414-1.414l4.829 4.828 4.828-4.828a1 1 0 111.414 1.414l-4.828 4.829 4.828 4.828z"
              ></path>
              <path
                v-show="!open"
                fill-rule="evenodd"
                d="M4 5h16a1 1 0 010 2H4a1 1 0 110-2zm0 6h16a1 1 0 010 2H4a1 1 0 010-2zm0 6h16a1 1 0 010 2H4a1 1 0 010-2z"
              ></path>
            </svg>
          </button>
        </div>
      </div>
      <nav
        class="w-full lg:w-auto mt-2 lg:flex lg:mt-0"
        :class="{ block: open, hidden: !open }"
      >
        <ul
          class="flex flex-col lg:flex-row lg:gap-3 items-end lg:items-center"
        >
          <li v-for="item of menuitems">
            <a
              :href="item.path"
              class="flex gap-1 lg:px-3 py-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors duration-300 items-center"
              :class="{
                'font-bold': item.path === $route.path,
              }"
            >
              <UIcon v-if="item.icon" :name="item.icon" />
              {{ item.title }}
              <ClientOnly>
                <UBadge v-if="item.path === '/korzyna' && cart.length > 0"
                  >{{ cart.length }}
                </UBadge>
              </ClientOnly>
            </a>
          </li>
          <UButton
            :icon="
              isDark ? 'i-heroicons-moon-20-solid' : 'i-heroicons-sun-20-solid'
            "
            color="gray"
            variant="ghost"
            aria-label="Theme"
            @click="isDark = !isDark"
          />
        </ul>
        <!-- <div class="lg:hidden flex items-center mt-3 gap-4">
          <SharedLink href="#" styleName="muted" block size="md"
            >Log in</SharedLink
          >
          <SharedLink href="#" size="md" block>Sign up</SharedLink>
        </div> -->
      </nav>
      <!-- <div>
        <div class="hidden lg:flex items-center gap-4">
          <a href="#">Log in</a>
          <SharedLink href="#" size="md">Sign up</SharedLink>
        </div>
      </div> -->
    </header>
  </SharedContainer>
</template>
