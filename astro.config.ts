import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import portfolio from './vite.config.ts'

export default defineConfig({
  integrations: [react()],
  devToolbar: { enabled: false },
  vite: {
    plugins: portfolio.plugins,
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              { name: 'three-core', test: /three\/build\/three\.core\.js/ },
              { name: 'three-renderer', test: /three\/build\/three\.module\.js/ },
            ],
          },
        },
      },
    },
  },
})
