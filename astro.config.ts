import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import portfolio from './vite.config.ts'

export default defineConfig({
  integrations: [react()],
  devToolbar: { enabled: false },
  vite: {
    plugins: portfolio.plugins,
  },
})
