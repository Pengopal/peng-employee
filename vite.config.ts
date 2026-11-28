import { defineConfig } from 'vite-plus';

export default defineConfig({
  fmt: { singleQuote: true, semi: true },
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
