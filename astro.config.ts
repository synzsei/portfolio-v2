import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import portfolio from './vite.config.ts'

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://deyv.codes',
  integrations: [react(), sitemap()],
  devToolbar: { enabled: false },
  vite: {
    plugins: portfolio.plugins,
  },
})
