import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { seo } from './seo-plugin.js'

// PORT: dev port (4100 shared; parallel builders use their own, see SPEC.md).
// CHECK=<unit>: throwaway build into .build/<unit> without copying public/.
const port = Number(process.env.PORT || 4100)
const check = process.env.CHECK

export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
  cacheDir: `node_modules/.vite-${port}`,
  // _reference holds hundreds of saved HTML files: never crawl or watch them.
  optimizeDeps: {
    entries: ['index.html'],
    include: [
      'react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'react/jsx-dev-runtime', 'react-router',
      'gsap', 'gsap/ScrollTrigger', 'gsap/SplitText', 'gsap/CustomEase', 'gsap/ScrambleTextPlugin', 'gsap/Flip',
      'gsap/Draggable', 'gsap/InertiaPlugin', '@gsap/react', 'lenis', 'three', '@react-three/fiber',
      '@phosphor-icons/react', 'clsx',
    ],
  },
  server: {
    port,
    strictPort: true,
    host: '127.0.0.1',
    // Resume score endpoints: run `npm run dev:api` (php -S) alongside the dev server, then restart vite once.
    proxy: { '/api/resume-': { target: 'http://127.0.0.1:8787', changeOrigin: false } },
    watch: { ignored: ['**/_reference/**', '**/.build/**', '**/dist/**'] },
  },
  preview: { port, strictPort: true, host: '127.0.0.1' },
  build: check ? { outDir: `.build/${check}`, copyPublicDir: false } : {},
})
