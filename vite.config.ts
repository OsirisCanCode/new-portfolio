import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fetchLeetCodeStats } from './src/lib/leetcode-source'

// In production /api/leetcode is a Cloudflare Pages Function (functions/api/leetcode.ts).
// This serves the same data during `npm run dev`.
const leetcodeDevApi = (): Plugin => ({
  name: 'leetcode-dev-api',
  configureServer(server) {
    server.middlewares.use('/api/leetcode', async (_req, res) => {
      try {
        const stats = await fetchLeetCodeStats()
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.end(JSON.stringify(stats))
      } catch (err) {
        res.statusCode = 502
        res.end(JSON.stringify({ error: (err as Error).message }))
      }
    })
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    leetcodeDevApi(),
  ],
})
