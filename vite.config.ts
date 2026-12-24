import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { NOT_FOUND, SITE_PAGES, canonicalPath, siteTitle } from './src/data/siteRoutes.ts'

const escapeMarkup = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;')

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

          const siteUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined
          if (siteUrl && !['https:', 'http:'].includes(siteUrl.protocol)) {
            this.error('SITE_URL must be an absolute HTTP or HTTPS URL.')
          }

          // Vite recreates the entry script tag and drops the render-blocking attribute.
          const template = index.source.replace('<script type="module"', '<script type="module" blocking="render"')
          for (const page of [...SITE_PAGES, NOT_FOUND]) {
            const title = `<title>${escapeMarkup(siteTitle(page))}</title>`
            const canonical = siteUrl && page.kind !== 'not-found'
              ? `\n    <link rel="canonical" href="${escapeMarkup(new URL(canonicalPath(page), siteUrl).href)}" />`
              : ''
            const source = template.replace(/<title>[^<]*<\/title>/, () => title + canonical)
            if (page.kind === 'home') {
              index.source = source
              continue
            }

            this.emitFile({
              type: 'asset',
              fileName: page.kind === 'not-found' ? '404.html' : `${page.path.slice(1)}index.html`,
              source,
            })
          }

          if (siteUrl) {
            const paths = new Set(SITE_PAGES.map(canonicalPath))
            const entries = Array.from(paths, (path) => `  <url><loc>${escapeMarkup(new URL(path, siteUrl).href)}</loc></url>`)
            this.emitFile({
              type: 'asset',
              fileName: 'sitemap.xml',
              source: ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, '</urlset>', ''].join('\n'),
            })
          }
        },
      },
    },
  ],
})
