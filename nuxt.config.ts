// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxt/content',
    'nuxt-og-image',
    'nuxt-llms',
    'nuxt-agent-discovery',
    '@nuxtjs/mcp-toolkit'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  site: {
    url: 'https://llmstxt.ir',
    name: 'llms.txt فارسی',
    description: 'راهنمای فارسی فایل llms.txt برای کمک به عامل‌های هوش مصنوعی در استفاده از وب‌سایت‌ها',
    defaultLocale: 'fa'
  },

  content: {
    build: {
      markdown: {
        toc: {
          searchDepth: 1
        }
      }
    },
    experimental: {
      sqliteConnector: 'native'
    }
  },

  ui: {
    eslint: {
      ignore: ['^stars$', '^star-layer$', '^star$'],
      rules: {
        'no-unknown-classes': 'error',
        'no-conflicting-classes': 'error',
        'no-palette-colors': 'error'
      }
    }
  },

  experimental: {
    asyncContext: true
  },

  compatibilityDate: '2026-06-30',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  llms: {
    domain: 'https://llmstxt.ir',
    title: 'llms.txt فارسی',
    description: 'راهنمای فارسی استاندارد llms.txt برای ارائه محتوای مناسب عامل‌های هوش مصنوعی.',
    full: {
      title: 'llms.txt فارسی — مستندات کامل',
      description: 'مستندات کامل راهنمای فارسی فایل llms.txt شامل مشخصات، قالب، مثال‌ها و یکپارچه‌سازی‌ها.'
    },
    sections: [
      {
        title: 'شروع کار',
        contentCollection: 'docs',
        contentFilters: [
          { field: 'path', operator: 'LIKE', value: '/getting-started%' }
        ]
      },
      {
        title: 'مشخصات',
        contentCollection: 'docs',
        contentFilters: [
          { field: 'path', operator: 'LIKE', value: '/specification%' }
        ]
      },
      {
        title: 'راهنما',
        contentCollection: 'docs',
        contentFilters: [
          { field: 'path', operator: 'LIKE', value: '/guide%' }
        ]
      },
      {
        title: 'اکوسیستم',
        contentCollection: 'docs',
        contentFilters: [
          { field: 'path', operator: 'LIKE', value: '/ecosystem%' }
        ]
      },
      {
        title: 'تغییرات',
        contentCollection: 'docs',
        contentFilters: [
          { field: 'path', operator: 'LIKE', value: '/changes%' }
        ]
      }
    ]
  },

  mcp: {
    name: 'llms.txt فارسی'
  },

  ogImage: {
    zeroRuntime: true
  },

  nitro: {
    preset: 'cloudflare_pages',
    prerender: {
      routes: ['/'],
      crawlLinks: true,
      autoSubfolderIndex: false
    }
  }
})

