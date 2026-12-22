import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';


export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
      watch: {
        ignored: [
          '**/backend/**',
          '**/venv/**',
          '**/android/**',
          '**/research_eval/**',
          '**/admin-dashboard/**',
          '**/Documents/**',
          '**/presentation/**',
        ],
      },
      proxy: {
        '/api': {
          target: env.VITE_DEV_API_PROXY || 'http://127.0.0.1:8000',
          changeOrigin: true,
          secure: false,
        },
        '/analyze-audio': {
          target: env.VITE_DEV_BIOACOUSTIC_PROXY || 'http://127.0.0.1:8002',
          changeOrigin: true,
          secure: false,
        },
      },
    },
    plugins: [react()],
    optimizeDeps: {
      entries: ['index.html'],
    },
    define: {
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
      dedupe: ['three', 'react', 'react-dom']
    },
    // ── Production build tuning (faster first load) ──────────────
    build: {
      target: 'es2018',            // smaller/faster JS than default es2015 polyfills
      cssCodeSplit: true,          // CSS per async chunk instead of one giant file
      sourcemap: false,            // no .map files shipped to the device
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          // Default Vite chunking handles this better without circular dependencies
        },
      },
    },
  };
});
