import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  // Lets a Cloudflare quick tunnel show the local site. Its address is new each time, so the whole domain is allowed.
  server: { allowedHosts: ['.trycloudflare.com'] },
  // scripts/prerender.js reads the list of files to preload each page's script, then deletes it.
  build: { manifest: true },
})
