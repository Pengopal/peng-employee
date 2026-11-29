import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, lazyPlugins, loadEnv } from 'vite-plus';
import { assertClientEnv } from './env-guard.ts';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Anything named VITE_* is baked into the public bundle, so only the Turnstile site key may exist (AGENTS.md rule 2).
  assertClientEnv({ ...loadEnv(mode, process.cwd(), 'VITE_'), ...process.env });

  return {
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
    // The API runs on wrangler dev (vp run @peng/api#dev:offline); the site calls it on the same origin.
    server: { port: 5190, strictPort: true, proxy: { '/api': 'http://localhost:8787' } },
    build: { sourcemap: false },
    test: {
      environment: 'jsdom',
      setupFiles: ['src/test/setup.ts'],
      include: ['src/**/*.test.{ts,tsx}', '*.test.ts'],
    },
    lint: {
      plugins: ['react', 'typescript', 'oxc'],
      rules: {
        'react/rules-of-hooks': 'error',
        'react/only-export-components': ['warn', { allowConstantExport: true }],
        'vite-plus/prefer-vite-plus-imports': 'error',
      },
      options: { typeAware: true, typeCheck: true },
      jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    },
    plugins: lazyPlugins(() => [react(), tailwindcss()]),
  };
});
