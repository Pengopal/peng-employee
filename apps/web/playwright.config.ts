import { defineConfig, devices } from '@playwright/test';

/**
 * Browser journeys (plan Task 14). They run against the built site served by `vp preview`; the API and the
 * Turnstile script are answered by `e2e/mock-api.ts`, so no data load, LLM key or Cloudflare login is needed.
 *
 * Locally, use a browser you already have: `$env:PW_CHANNEL = 'msedge'` (Windows) or `chrome`. CI installs
 * Playwright's Chromium instead.
 */
const channel = process.env.PW_CHANNEL || undefined;
const port = 4173;

export default defineConfig({
  testDir: './e2e',
  testMatch: '*.spec.ts',
  outputDir: './test-results',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${port}`,
    locale: 'en-CA',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], channel } }],
  webServer: {
    // Cloudflare's public always-pass test key (not a secret); the script itself is stubbed by the tests.
    command: `pnpm exec vp build --outDir e2e-dist && pnpm exec vp preview --outDir e2e-dist --port ${port} --strictPort`,
    env: { VITE_TURNSTILE_SITE_KEY: '1x00000000000000000000AA' },
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
