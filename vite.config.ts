import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

function fileProtocolSingleFileFix() {
  return {
    name: 'file-protocol-singlefile-fix',
    enforce: 'post' as const,
    transformIndexHtml(html: string) {
      return html.replace(/\s+crossorigin(?:="[^"]*")?/gi, '');
    },
  };
}

export default defineConfig(({ command }) => {
  const useSingleFile = command === 'build' && process.env.SINGLE_FILE === 'true';

  return {
    base: useSingleFile ? './' : process.env.VITE_BASE_PATH || '/',
    define: {
      __PERITUS_BUILD_ID__: JSON.stringify(
        process.env.VITE_BUILD_ID || `${command}-${Date.now().toString(36)}`
      ),
    },
    plugins: [
      react(),
      tailwindcss(),
      ...(useSingleFile ? [viteSingleFile(), fileProtocolSingleFileFix()] : []),
    ],
    build: {
      assetsInlineLimit: useSingleFile ? 100_000_000 : 4096,
      rollupOptions: useSingleFile
        ? undefined
        : {
            output: {
              manualChunks(id: string) {
                if (!id.includes('node_modules')) return undefined;
                if (
                  id.includes('/react/') ||
                  id.includes('/react-dom/') ||
                  id.includes('/react-router') ||
                  id.includes('/scheduler/')
                ) {
                  return 'vendor-react';
                }
                if (id.includes('/motion/') || id.includes('/framer-motion/')) {
                  return 'vendor-motion';
                }
                if (
                  id.includes('/d3-geo/') ||
                  id.includes('/d3-array/') ||
                  id.includes('/topojson-client/') ||
                  id.includes('/world-atlas/')
                ) {
                  return 'vendor-geo';
                }
                return undefined;
              },
            },
          },
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
