import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  $env: {
    firebase: {
      buildDir: 'dist/.nuxt-firebase',
      site: { url: 'https://portfolio-namouhi-soufiane.web.app' },
      runtimeConfig: { public: { firebaseHostingContact: true } },
      nitro: {
        output: { dir: 'dist/firebase' },
        prerender: {
          routes: [
            '/projects/deliverypro',
            '/projects/metaphore-postgresql',
            '/projects/metaphore-sdtm',
          ],
        },
      },
    },
  },

  modules: [
    '@nuxt/fonts',
    '@nuxt/image',
    '@nuxt/content',
    '@nuxtjs/seo',
    '@vueuse/nuxt',
    '@nuxt/eslint',
  ],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  site: {
    url: 'https://soufianenamouhi.dev',
    name: 'Soufiane Namouhi',
    description:
      'Software developer based in Morocco, building enterprise web applications, logistics systems and modern frontend experiences with Vue.js, Java, Spring Boot and PostgreSQL.',
    defaultLocale: 'en',
  },

  app: {
    head: {
      titleTemplate: '%s · Soufiane Namouhi',
      meta: [{ name: 'theme-color', content: '#100c16' }],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  fonts: {
    families: [
      { name: 'Space Grotesk', provider: 'google', weights: [400, 500, 600, 700] },
      { name: 'Inter', provider: 'google', weights: [400, 500, 600] },
      { name: 'JetBrains Mono', provider: 'google', weights: [400, 500, 600] },
    ],
  },

  typescript: {
    strict: true,
    typeCheck: false,
  },

  experimental: {
    viewTransition: false,
  },

  runtimeConfig: {
    public: { firebaseHostingContact: false },
  },
})
