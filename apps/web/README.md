# @peng/web

The React app: the intake flow (country, business, place, team size, industry, mode) and the hiring plan page.

- Vite+, TanStack Router and Query, Tailwind with shadcn/ui (`components.json`), lucide icons, sonner toasts.
- The look: `DESIGN.md`. Who it is for: `PRODUCT.md`. Which piece fills which role: `UI-PATTERNS.md`.
- All copy lives in `src/copy/en.ts`. Plain language, no codes on the main path.
- All API calls go through `src/api/client.ts`, which checks every response against `@peng/shared` schemas.
- Money is formatted only by `src/format.ts`.
- The only build-time variable allowed is `VITE_TURNSTILE_SITE_KEY`; `env-guard.ts` stops the build otherwise.
- Security headers for the deployed site: `public/_headers`.
- The intake lives in `src/pages/IntakePage.tsx` with one file per step in `src/pages/intake/`. The person check is
  `src/components/Turnstile.tsx`: it uses `VITE_TURNSTILE_SITE_KEY`, or Cloudflare's always-pass test key in `vp dev` only.
- The plan page is `src/pages/PlanPage.tsx` with `RoleCard` and `CostExplainer`; costs and budget fits come from
  `@peng/shared`, so the Full/Part switch recalculates without a request. `src/styles/print.css` is the printout.
- AI guides: the plan page's "Get more done with AI" section (`GuideCard`), `/guides` (`GuidesPage`, filters
  in the URL) and `/guides/$slug` (`GuidePage`). The guide library is loaded on demand by `src/guides/load.ts`, so
  it builds into its own chunk; only the schema (`@peng/shared/guides/schema`) is in the main bundle.
- Browser journeys live in `e2e/` (Playwright). They run against the built site with the API and the Turnstile
  script answered by `e2e/mock-api.ts`.
- Page tests render through `src/test/render.tsx` (QueryClient + memory router) with fixtures in `src/test/fixtures.ts`.

**May import:** `@peng/shared` only.

```bash
vp run @peng/web#dev     # http://localhost:5190, /api proxied to wrangler dev on :8787
vp run @peng/web#test
vp run @peng/web#build   # then: node scripts/security/scan-bundle.ts apps/web/dist
pnpm --filter @peng/web test:e2e   # browser journeys; locally set $env:PW_CHANNEL = 'msedge' (or chrome) to use your browser
```
