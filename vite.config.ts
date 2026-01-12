import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
        proxy: {
          '/api': {
            target: 'http://localhost:3001',
            changeOrigin: true,
            secure: false,
            ws: true,
            timeout: 10000,
            configure: (proxy, _options) => {
              proxy.on('error', (err, req, res) => {
                console.error('Proxy error:', err.message);
                if (res && !res.headersSent) {
                  res.writeHead(500, {
                    'Content-Type': 'application/json',
                  });
                  res.end(JSON.stringify({ 
                    error: 'Servidor backend não está disponível. Execute: npm run server:start',
                    message: 'Servidor backend não está disponível. Execute: npm run server:start'
                  }));
                }
              });
              
              proxy.on('proxyRes', (proxyRes, req, res) => {
                // Garantir que sempre retorna JSON
                if (proxyRes.statusCode >= 400) {
                  const contentType = proxyRes.headers['content-type'];
                  if (!contentType || !contentType.includes('application/json')) {
                    proxyRes.headers['content-type'] = 'application/json';
                  }
                }
              });
            },
          }
        }
      },
      plugins: [
        react(),
        VitePWA({
          registerType: 'autoUpdate',
          includeAssets: ['favicon.ico', 'apple-touch-icon.png'],
          manifest: {
            name: 'BarberPro CRM',
            short_name: 'BarberPro',
            description: 'Sistema de gestão para barbearias',
            theme_color: '#f59e0b',
            background_color: '#000000',
            display: 'standalone',
            orientation: 'portrait',
            scope: '/',
            start_url: '/',
            icons: [
              {
                src: '/icon-192.png',
                sizes: '192x192',
                type: 'image/png',
                purpose: 'any maskable'
              },
              {
                src: '/icon-512.png',
                sizes: '512x512',
                type: 'image/png',
                purpose: 'any maskable'
              }
            ]
          },
          workbox: {
            globPatterns: ['**/*.{js,css,html,ico,png,svg}']
          }
        })
      ],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      build: {
        outDir: 'dist',
        assetsDir: 'assets',
        sourcemap: false,
        minify: 'terser',
      }
    };
});
