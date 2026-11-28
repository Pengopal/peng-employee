# @peng/web

The React app: the intake flow (country, business, place, team size, industry, mode) and the hiring plan page.

- Vite+, TanStack Router and Query, Tailwind with shadcn/ui, lucide icons. Patterns: `UI-PATTERNS.md`.
- All copy lives in `src/copy/en.ts`. Plain language, no codes on the main path.
- The only build-time variable allowed is `VITE_TURNSTILE_SITE_KEY`.

**May import:** `@peng/shared` only.

```bash
vp run @peng/web#dev
```
