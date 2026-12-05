import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, lazyPlugins, loadEnv, type Plugin } from 'vite-plus';
import { assertClientEnv } from './env-guard.ts';
import { pageHtml, seoPages, sitemapXml } from './seo.ts';

/** After the build: one HTML file per public page, each with its own head, and sitemap.xml (see seo.ts). */
function seoPagesPlugin(): Plugin {
  let outDir = 'dist';
  return {
    name: 'seo-pages',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      const index = readFileSync(join(outDir, 'index.html'), 'utf8');
      const pages = seoPages();
      for (const page of pages) {
        const file = join(outDir, page.file);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, pageHtml(index, page));
      }
      writeFileSync(join(outDir, 'sitemap.xml'), sitemapXml(pages));
    },
  };
}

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
    plugins: lazyPlugins(() => [react(), tailwindcss(), seoPagesPlugin()]),
  };
});
