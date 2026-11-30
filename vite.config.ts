/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import fs from 'node:fs'
import type { Plugin } from 'vite'

const PUBLIC_ROUTES = ['/', '/about', '/ielts-guide', '/band-scores', '/resources', '/faq', '/privacy', '/disclaimer', '/roadmap', '/courses', '/grammar', '/vocabulary', '/listening', '/reading', '/writing', '/speaking', '/mock-tests', '/band-calculator', '/study-planner', '/diagnostic']

/**
 * Writes robots.txt and (when the public URL is known) sitemap.xml at build time.
 * The URL comes from SITE_URL or Vercel's VERCEL_PROJECT_PRODUCTION_URL system variable — never guessed.
 */
function seoFiles(): Plugin {
  let outDir = 'dist'
  return {
    name: 'seo-files',
    apply: 'build',
    configResolved(c) { outDir = c.build.outDir },
    closeBundle() {
      const host = process.env.SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
      const site = host.replace(/\/$/, '')
      const robots = ['User-agent: *', 'Allow: /', ...(site ? [`Sitemap: ${site}/sitemap.xml`] : [])].join('\n') + '\n'
      fs.writeFileSync(path.resolve(outDir, 'robots.txt'), robots)
      if (site) {
        const urls = PUBLIC_ROUTES.map((r) => `  <url><loc>${site}${r}</loc></url>`).join('\n')
        fs.writeFileSync(path.resolve(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
      }
    },
  }
}

// Vercel serves the app from the domain root, so base stays '/'.
// VITE_PREVIEW_BUILD=1 (with VITE_ROUTER=memory) produces a relative-path build for static previews only.
const previewBuild = process.env.VITE_PREVIEW_BUILD === '1'

export default defineConfig({
  base: previewBuild ? './' : '/',
  plugins: [react(), tailwindcss(), seoFiles()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
  build: { outDir: previewBuild ? 'dist-preview' : 'dist', sourcemap: false, chunkSizeWarningLimit: 700 },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/unit/**/*.test.{ts,tsx}'],
    css: false,
  },
})
