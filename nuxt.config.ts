export default defineNuxtConfig({
  // https://nuxt.com/docs/api/configuration/nuxt-config
  modules: [
    "@nuxt/eslint",
    "@nuxt/image",
    "@nuxt/ui",
    "@nuxt/content",
    "motion-v/nuxt",
    "nuxt-studio",
  ],

  studio: {
    repository: {
      provider: "github",
      owner: "DeekHalden",
      repo: "shop-app",
      branch: "main",
    },
  },

  devtools: {
    enabled: true,
  },

  css: ["~/assets/css/main.css"],

  compatibilityDate: "2024-11-01",

  nitro: {
    preset: "static",
    prerender: {
      routes: ["/"],
      crawlLinks: true,
    },
  },

  icon: {
    localApiEndpoint: "/_nuxt_icon",
    serverBundle: {
      collections: ["lucide", "simple-icons"],
    },
  },

  vite: {
    optimizeDeps: {
      include: ["extend"],
    },
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: "never",
        braceStyle: "1tbs",
      },
    },
  },
});
