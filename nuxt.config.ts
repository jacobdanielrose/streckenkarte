// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/devtools', '@nuxt/eslint', '@nuxt/fonts', '@nuxt/icon/module', '@nuxt/image', '@nuxt/ui', '@nuxthub/core', 'nuxt-zod', '@nuxtjs/better-auth', 'nuxt-maplibre'],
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

  buildDir: '.nuxt',

  routeRules: {
    '/**': { auth: true },
    '/login': { auth: false },
    '/signup': { auth: false },
  },

  compatibilityDate: '2025-07-15',

  hub: {
    db: {
      dialect: 'postgresql',
      casing: 'snake_case',
    },
  },

  auth: {
    preserveRedirect: true, // default
    redirectQueryKey: 'redirect', // default
    redirects: {
      authenticated: '/',
      logout: '/login',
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
