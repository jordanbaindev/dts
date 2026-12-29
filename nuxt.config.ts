// nuxt.config.ts — D.T.S Media v1 (static brochure).
// SSR + crawled prerender so every route emits .html and ships to Amplify
// without a Lambda handler (INV-1 + E01-REQ-58/59).
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-14',
  srcDir: 'app/',
  ssr: true,
  devtools: { enabled: false },

  // Static generation: `pnpm nuxt generate` emits .output/public/*.html per route
  // + hashed /_nuxt/* assets. crawlLinks guarantees /, /packages, 404.html, etc.
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/packages', '/weddings', '/music-videos'],
      failOnError: false,
    },
  },

  modules: ['@nuxt/image', '@nuxtjs/google-fonts'],

  // Google Fonts downloaded and self-hosted at build time (E01-REQ-56).
  // Zero runtime requests to fonts.googleapis.com / fonts.gstatic.com.
  googleFonts: {
    families: {
      'Archivo Black': [400],
      Inter: [400, 500, 600, 700, 900],
    },
    display: 'swap',
    download: true,
    inject: true,
    overwriting: true,
    preload: true,
  },

  image: {
    format: ['webp', 'avif'],
  },

  // Tailwind v4 via Vite plugin + a single main.css with the @theme block.
  // No tailwind.config.js — tokens live only in app/assets/css/main.css (INV-3).
  vite: {
    plugins: [tailwindcss()],
  },

  css: ['~/assets/css/main.css'],

  // Public runtime config — ONLY non-secret values. Set these in Amplify env
  // panel before build. Defaults keep an unconfigured build buildable (INV-1).
  runtimeConfig: {
    public: {
      siteUrl: '',
      elfsightWidgetId: '',
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#14161A' },
      ],
      link: [{ rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    },
  },
})
