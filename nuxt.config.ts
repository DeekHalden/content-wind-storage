// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    baseURL: "/nuxt-landing/",
  },
  colorMode: {
    preference: "light",
  },
  devtools: { enabled: true },
  ssr: true,
  target: "static",
  css: ["~/assets/css/main.css"],

  // nitro: {
  //   prerender: {
  //     routes: ["/books/*"],
  //   },
  // },
  postcss: {
    plugins: {
      // tailwindcss: {},
      autoprefixer: {},
      // "@tailwindcss/postcss": {},
    },
  },

  modules: [
    "@nuxt/ui",
    "@nuxt/content",
    "nuxt-icon",
    "@nuxtjs/i18n",
    "@nuxt/test-utils/module",
    "@nuxt/image",
  ],
  image: {
    format: ["webp"],
  },
  i18n: { i18nConfig: "./i18n.config.ts" },
  compatibilityDate: "2024-10-30",
});
