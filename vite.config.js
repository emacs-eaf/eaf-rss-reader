import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'eaf-classic-script',
      apply: 'build',
      // EAF rewrites asset URLs to file:// and forces classic script loading.
      // Defer execution until the mount point exists.
      transformIndexHtml(html) {
        return html.replace('<script type="module" crossorigin', '<script defer')
          .replace('<link rel="stylesheet" crossorigin', '<link rel="stylesheet"')
      },
    },
  ],
  build: {
    target: 'chrome87',
    modulePreload: false,
    rolldownOptions: { output: { format: 'iife' } },
  },
})
