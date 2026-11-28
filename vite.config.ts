import { defineConfig } from 'vite-plus';

export default defineConfig({
  // Generated migrations stay exactly as drizzle-kit wrote them.
  fmt: { singleQuote: true, semi: true, ignorePatterns: ['packages/db/migrations/**'] },
  lint: {
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    rules: { 'vite-plus/prefer-vite-plus-imports': 'error' },
    options: { typeAware: true, typeCheck: true },
  },
  staged: {
    // Block secrets first, then format/lint what is being committed.
    '*': ['node scripts/security/gitleaks-staged.mjs', 'vp check --fix'],
  },
  run: {
    cache: true,
  },
});
