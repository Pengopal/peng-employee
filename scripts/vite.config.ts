import { defineConfig } from 'vite-plus';

export default defineConfig({
  run: {
    tasks: {
      // Never cached: they read raw data and call Workers AI, and a cache hit would replay old output.
      // Uncached tasks also get the whole shell environment (CLOUDFLARE_ACCOUNT_ID would be filtered out otherwise).
      load: { command: 'vpx ./load/cli.ts', cache: false },
      embed: { command: 'vpx ./embed/cli.ts', cache: false },
    },
  },
});
