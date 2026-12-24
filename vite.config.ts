import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  // GitHub Pages 子路径：https://zhoujianpa.github.io/pregnancy-checkup/
  base: '/pregnancy-checkup/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: '周健 ♥ 吴子晨 · 结婚请帖',
        short_name: '结婚请帖',
        description: '周健 & 吴子晨 · 2026年10月2日 · 我们要结婚啦',
        theme_color: '#5E4FA8',
        background_color: '#2B2668',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/pregnancy-checkup/',
        scope: '/pregnancy-checkup/',
        icons: [
          {
            src: 'icons/icon-192.svg',
            sizes: '192x192',
            type: 'image/svg+xml',
          },
          {
            src: 'icons/icon-512.svg',
            sizes: '512x512',
            type: 'image/svg+xml',
          },
        ],
      },
      workbox: {
        runtimeCaching: [
          {
            urlPattern: /\/api\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-cache',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 24, // 1 day
              },
            },
          },
        ],
      },
    }),
  ],
})
