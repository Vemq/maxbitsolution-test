// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint', '@nuxt/test-utils', '@nuxt/ui', '@nuxt/test-utils/module'],
  css: ['~/assets/css/main.css'],
  colorMode: {
    preference: 'dark',
    fallback: 'dark',
    classSuffix: '',
  },
  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:3022',
    },
  },
  devServer: {
    port: 3000,
  },
  routeRules: {
    '/api/**': { proxy: 'http://localhost:3022/**' },
  },
})
