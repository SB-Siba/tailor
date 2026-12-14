import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { seoPrerenderPlugin } from './vite-seo-prerender';
export default defineConfig({
    plugins: [react(), seoPrerenderPlugin()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    build: {
        rollupOptions: {
            output: {
                manualChunks: {
                    'vendor-react': ['react', 'react-dom', 'react-router-dom'],
                    'vendor-animation': ['gsap', '@gsap/react', 'motion'],
                },
            },
        },
        chunkSizeWarningLimit: 700,
    },
});
