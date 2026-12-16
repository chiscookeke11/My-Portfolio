
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import sitemap from 'vite-plugin-sitemap'
import { createClient } from '@supabase/supabase-js'
import { project_data } from './src/data/projects_data'

export default defineConfig(async ({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  const supabase = createClient(
    env.VITE_SUPABASE_URL,
    env.VITE_SUPABASE_PUBLISHABLE_KEY
  )

  // Fetch published Knowledge Hub articles
  const { data: articles, error } = await supabase
    .from('knowledge_hub')
    .select('id')
    .eq('status', 'Published')

  if (error) {
    throw new Error(`Failed to fetch Knowledge Hub articles: ${error.message}`)
  }

  const knowledgeRoutes = (articles || []).map(
    (article) => `/knowledge/${article.id}`
  )

  return {
    plugins: [
      react(),
      tailwindcss(),
      sitemap({
        hostname: 'https://www.okekechinedu.xyz',
        dynamicRoutes: [
          '/',
          '/about',
          '/projects',
          '/articles',
          '/knowledge-hub',
          '/contact',

          // Individual project pages
          ...project_data.map((project) => `/projects/${project.id}`),

          // Published Knowledge Hub articles
          ...knowledgeRoutes,
        ],
      }),
    ],
  }
})
