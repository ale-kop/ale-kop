import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [tailwindcss()],
  // Site de páginas HTML soltas: URL inexistente dá 404 também no `npm run dev`.
  appType: 'mpa',
  // O Valet repassa https://alekop.test para este endereço (ver README).
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    allowedHosts: ['alekop.test'],
  },
  build: {
    // Imagens pequenas continuam sendo arquivos, em vez de base64 no HTML.
    assetsInlineLimit: 0,
    // Um único bundle: não há módulos a pré-carregar, então dispensa o polyfill.
    modulePreload: false,
    rolldownOptions: { input: ['index.html', '404.html'] },
  },
})
