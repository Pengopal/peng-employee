# Contributing to peng-employee

Thanks for helping. This page covers how the repository is laid out, how to run it, and the rules every change
follows.

## Getting set up

Follow [docs/SETUP.md](docs/SETUP.md). You'll need Node 24 or later, pnpm 10, the Vite+ CLI and gitleaks. No database
server is needed: tests use an in-memory SQLite database, and local development uses Wrangler's local D1.

## Repository layout

| Path              | What lives there                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------ |
| `packages/shared` | API contract, country metadata, employer cost rules, wage fallback and budget fit. Used by the API and the browser |
| `packages/db`     | Database schema and migrations (Cloudflare D1 / SQLite via Drizzle)                                                |
| `apps/api`        | The Cloudflare Worker: Hono API, retrieval, the free LLM chain, plans, places, rate limits                         |
| `apps/web`        | React app (Vite+, TanStack Router and Query, shadcn/ui, Tailwind)                                                  |
| `apps/web/e2e`    | Playwright browser journeys                                                                                        |
| `scripts/packs`   | One folder per country: parsers for occupations, wages and places                                                  |
| `scripts/eval`    | The golden set of example businesses and the scorer                                                                |
| `docs/`           | Setup, deploy, guides, known issues, the design spec, plan and build log                                           |

Agents and humans share the same rules: see [AGENTS.md](AGENTS.md).

## Making a change

1. **Branch** from `main` (`feat/…`, `fix/…`, `docs/…`).
2. **Write the failing test first**, then the code. Bug fixes start with a test that reproduces the bug.
3. **Keep tests useful.** Test what people depend on — the numbers on a plan, the fallbacks, what the user sees, that
   secrets never leak — not implementation details.
4. **Run the checks** before pushing:

   ```bash
   vp check
   ```

   ```bash
   vp run -r test
   ```

   Run `vp run -r build` and the browser journeys too when you change a page.

5. **Open a pull request** against `main` with what changed, why, and how you tested it. CI must be green.

## Rules every change follows

- **No secrets in the repo.** Keys live in Wrangler secrets and the git-ignored `apps/api/.dev.vars`. Add new ones to
  `apps/api/.dev.vars.example` with a placeholder and to [docs/security.md](docs/security.md). The pre-commit hook
  and CI run gitleaks.
- **The AI never makes up numbers.** Wages come from government data; costs and budgets come from
  `packages/shared`.
- **Country-specific code stays in its country pack.** Adding a country is covered in
  [docs/guides/adding-a-country.md](docs/guides/adding-a-country.md).
- **Database changes are migrations** generated from `packages/db/src/schema.ts`.
- **Plain-language UI.** The people using this run small businesses: say "Hire first", "Estimated yearly cost",
  not "tier 1", "NOC 63202". Follow [apps/web/UI-PATTERNS.md](apps/web/UI-PATTERNS.md).

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org): `feat(api): …`, `fix(web): …`, `docs: …`,
`test: …`, `chore: …`. Keep the subject under 72 characters and explain the why in the body.

## Reporting problems

- **Bugs:** open an issue with steps to reproduce, what you expected, and what happened.
- **Security problems:** don't open a public issue. See [SECURITY.md](SECURITY.md).
