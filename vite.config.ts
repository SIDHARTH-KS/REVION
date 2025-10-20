import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  const apiKey = env.VITE_OCM_API_KEY

  return {
    plugins: [react()],
    server: {
      port: 5173,
      open: true,
      proxy: {
        // Dev-only proxy to bypass CORS for Open Charge Map
        '/ocm': {
          target: 'https://api.openchargemap.io',
          changeOrigin: true,
          secure: true,
          rewrite: (path) => path.replace(/^\/ocm/, ''),
          headers: apiKey ? { 'X-API-Key': apiKey } : undefined,
        },
      },
    },
  }
})
