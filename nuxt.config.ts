// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/devtools', '@nuxt/eslint', '@nuxt/fonts', '@nuxt/icon/module', '@nuxt/image', '@nuxt/ui', '@nuxthub/core', 'nuxt-zod'],
  devtools: {
    enabled: true,

    timeline: {
      enabled: true,
    },
  },

  css: ['~/assets/css/main.css'],

  ui: {
    eslint: true,
  },

  compatibilityDate: '2025-07-15',

  hub: {
    db: {
      dialect: 'postgresql',
      casing: 'snake_case',
    },
  },

  eslint: {
    config: {
      stylistic: true,
    },
  },

  nuxtZod: {
    zodVersion: 'v4',
  },

})
