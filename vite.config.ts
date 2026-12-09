/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import paket from './package.json' with { type: 'json' }

// Auf GitHub Pages liegt die App unter https://hoikurama.github.io/persisch/
export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/persisch/' : '/',
  define: { __APP_VERSION__: JSON.stringify(paket.version) },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Goftogu – Persisch lernen',
        short_name: 'Goftogu',
        description: 'Persisch verstehen und sprechen, für Gespräche mit der Familie',
        lang: 'de',
        start_url: '.',
        scope: '.',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#F5F7FA',
        theme_color: '#F5F7FA',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Tondateien gehören dazu, damit die App offline vollständig läuft
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,m4a}'],
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
      },
    }),
  ],
  test: {
    environment: 'node',
    env: { TZ: 'Europe/Berlin' },
  },
}))
