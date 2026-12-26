import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    '@nuxt/image',
    '@nuxt/fonts',
    '@nuxtjs/color-mode',
    '@nuxt/eslint',
  ],

  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  colorMode: {
    preference: 'light',
    fallback: 'light',
    classSuffix: '',
    storageKey: 'kenjimmy-color-mode',
  },

  fonts: {
    families: [
      {
        name: 'Roboto',
        provider: 'google',
        weights: [300, 400, 500, 700, 900],
      },
    ],
  },

  image: {
    domains: ['res.cloudinary.com', 'cdn.cdnlogo.com'],
    quality: 80,
  },

  content: {
    build: {
      markdown: {
        highlight: {
          theme: {
            default: 'github-light',
            dark: 'github-dark',
          },
          langs: [
            'js',
            'javascript',
            'ts',
            'typescript',
            'json',
            'bash',
            'sh',
            'shell',
            'vue',
            'html',
            'css',
            'yaml',
            'yml',
            'dockerfile',
            'md',
          ],
        },
      },
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
      meta: [
        { property: 'og:site_name', content: 'Kenneth Jimmy' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/portfolio', '/resume', '/shelf'],
    },
  },

  // TODO(security): Static Nuxt prerender emits inline hydration and color-mode bootstrap scripts,
  // so a strict nonce-based Content-Security-Policy must be injected at the server/edge layer.
  routeRules: {
    '/**': {
      headers: {
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'SAMEORIGIN',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      },
    },
  },
})
