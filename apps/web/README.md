# @peng/web

The React app includes the landing page, the three-step intake, saved hiring plans and an AI guide library.

- Vite+, TanStack Router and Query, Tailwind with shadcn/ui (`components.json`), lucide icons, sonner toasts.
- The look: `DESIGN.md`. Who it is for: `PRODUCT.md`. Which piece fills which role: `UI-PATTERNS.md`.
- All copy lives in `src/copy/en.ts`. Plain language, no codes on the main path.
- All API calls go through `src/api/client.ts`, which checks every response against `@peng/shared` schemas.
- Money is formatted only by `src/format.ts`.
- The only build-time variable allowed is `VITE_TURNSTILE_SITE_KEY`; `env-guard.ts` stops the build otherwise.
- Security headers for the deployed site: `public/_headers`.
- Search: `seo.ts` lists the public pages (home, `/guides` and every guide). At build, the `seo-pages` plugin in
  `vite.config.ts` writes one HTML file per page with its own title, description and canonical link
  (`guides.html`, `guides/<slug>.html`, served without a redirect), and `sitemap.xml`. `public/robots.txt` points
  to it. Plans stay out: they are never listed, and `/plan/*` is `noindex`.
- The intake lives in `src/pages/IntakePage.tsx` with one file per step in `src/pages/intake/`. The person check is
  `src/components/Turnstile.tsx`: it uses `VITE_TURNSTILE_SITE_KEY`, or Cloudflare's always-pass test key in `vp dev` only.
  There is one active step on every screen size. Desktop shows the whole progress rail, and phones show a compact progress bar.
- The plan page is `src/pages/PlanPage.tsx` with `RoleCard` and `CostExplainer`; costs and budget fits come from
  `@peng/shared`, so the Full/Part switch recalculates without a request. Tabs group the hiring priorities or budget results,
  the cost breakdown and available guides. `src/styles/print.css` includes all tabs in the printout.
- AI guides: the plan page's AI guides tab (`GuideCard`), `/guides` (`GuidesPage`, filters
  in the URL) and `/guides/$slug` (`GuidePage`). The guide library is loaded on demand by `src/guides/load.ts`, so
  it builds into its own chunk; only the schema (`@peng/shared/guides/schema`) is in the main bundle.
- Browser journeys live in `e2e/` (Playwright). They run against the built site with the API and the Turnstile
  script answered by `e2e/mock-api.ts`. Set `SCREENSHOTS=1` and pass `screenshots` to refresh the desktop captures in `docs/images/`.
- Page tests render through `src/test/render.tsx` (QueryClient + memory router) with fixtures in `src/test/fixtures.ts`.

**May import:** `@peng/shared` only.

```bash
vp run @peng/web#dev     # http://localhost:5190, /api proxied to wrangler dev on :8787
vp run @peng/web#test
vp run @peng/web#build   # then: node scripts/security/scan-bundle.ts apps/web/dist
pnpm --filter @peng/web test:e2e   # browser journeys; locally set $env:PW_CHANNEL = 'msedge' (or chrome) to use your browser
```
