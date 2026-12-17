import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { NOT_FOUND, SITE_PAGES, siteTitle } from './src/data/siteRoutes.ts'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-page-entries',
      apply: 'build',
      generateBundle: {
        order: 'post',
        handler(_options, bundle) {
          const index = bundle['index.html']
          if (!index || index.type !== 'asset' || typeof index.source !== 'string') {
            this.error('The portfolio homepage HTML was not generated.')
          }

          for (const page of [...SITE_PAGES.slice(1), NOT_FOUND]) {
            const fileName = page.kind === 'not-found' ? '404.html' : `${page.path.slice(1)}index.html`
            const title = siteTitle(page).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
            this.emitFile({
              type: 'asset',
              fileName,
              source: index.source.replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`),
            })
          }
        },
      },
    },
  ],
})
