import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { createClient } from '@supabase/supabase-js'
import { project_data } from './shared/projects-data.js'

export default defineConfig(async ({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  if (!env.VITE_SUPABASE_URL || !env.VITE_SUPABASE_PUBLISHABLE_KEY) {
    throw new Error('Missing Supabase environment variables')
  }

  const supabase = createClient(
    env.VITE_SUPABASE_URL,
    env.VITE_SUPABASE_PUBLISHABLE_KEY
  )

  // Fetch published articles for the sitemap.
  const { data: articles, error } = await supabase
    .from('knowledge_hub')
    .select('slug')
    .eq('status', 'Published')

  if (error) {
    throw new Error(`Failed to fetch articles: ${error.message}`)
  }

  // Keep this list aligned with the public routes registered in src/App.jsx.
  const routes = [
    '/',
    '/about',
    '/projects',
    '/knowledge-hub',
    '/contact',
    ...project_data.map((project) => `/projects/${project.id}`),
    ...(articles || []).map((article) => `/knowledge/${article.slug}`),
  ]

  const uniqueRoutes = [...new Set(routes)]

  const escapeXml = (value) =>
    value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;')

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniqueRoutes
      .map(
        (route) => `  <url>
    <loc>${escapeXml(`https://www.okekechinedu.xyz${route}`)}</loc>
  </url>`
      )
      .join('\n')}
</urlset>`

  const sitemapPlugin = {
    name: 'generate-sitemap',

    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: sitemapXml,
      })
    },
  }

  return {
    server: {
      host: '0.0.0.0',
      port: Number(process.env.PORT) || 5173,
      strictPort: true,
    },
    plugins: [
      react(),
      tailwindcss(),
      sitemapPlugin,
    ],
  }
})
