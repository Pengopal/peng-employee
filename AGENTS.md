# AGENTS.md

Instructions for AI coding agents (and humans) working in this repository. `CLAUDE.md` imports this file; keep all
agent guidance here.

## What this is

**peng-employee** tells small-business owners in Canada, the United States and the United Kingdom who to hire first,
what each hire earns locally, and what they really cost — using official government wage data, with an AI that ranks
and explains but never invents numbers.

- Design spec: [docs/superpowers/specs/2026-11-28-peng-employee-design.md](docs/superpowers/specs/2026-11-28-peng-employee-design.md)
- Implementation plan: [docs/superpowers/plans/2026-11-28-peng-employee.md](docs/superpowers/plans/2026-11-28-peng-employee.md)
- Build log (decisions made while building): [docs/superpowers/build-log-2026-11-28.md](docs/superpowers/build-log-2026-11-28.md)

## Repository layout

| Path              | What lives there                                                                                           | May import                 |
| ----------------- | ---------------------------------------------------------------------------------------------------------- | -------------------------- |
| `packages/shared` | API contract (Zod schemas), country metadata, cost model + per-country rules, wage fallback, budget fit    | nothing internal           |
| `packages/db`     | Drizzle schema (SQLite / Cloudflare D1), migrations, test DB harness                                       | nothing internal           |
| `apps/api`        | Hono API on Cloudflare Workers: retrieval, LLM chain, plans, places, guards. Also serves the built web app | `@peng/shared`, `@peng/db` |
| `apps/web`        | React SPA (Vite+, TanStack Router + Query, shadcn/ui, Tailwind)                                            | `@peng/shared`             |
| `scripts`         | Country-pack data import, embeddings, golden-set eval, repo and security checks                            | `@peng/shared`, `@peng/db` |
| `docs`            | Setup, deploy, guides, known issues, specs, plans, build log                                               | —                          |

The import rules in the last column are enforced by `scripts/repo/boundaries.test.ts`.

## Commands

| Task                      | Command                                                                      |
| ------------------------- | ---------------------------------------------------------------------------- |
| Install                   | `pnpm install`                                                               |
| Lint + format + typecheck | `vp check` (add `--fix` to fix)                                              |
| All unit tests            | `vp run -r test`                                                             |
| One package's tests       | `vp run @peng/shared#test`                                                   |
| Build everything          | `vp run -r build`                                                            |
| Web dev server            | `vp run @peng/web#dev`                                                       |
| Browser journeys          | `pnpm --filter @peng/web test:e2e` (set `PW_CHANNEL=msedge` or `chrome`)     |
| API + site locally        | `vp run @peng/api#dev:offline` (no login) or `#dev` (needs `wrangler login`) |
| Load a country pack       | see [docs/SETUP.md](docs/SETUP.md)                                           |
| Golden-set eval           | `vp run @peng/scripts#eval` (local API only; see docs/eval-results.md)       |

Vite+ is a project dev dependency. Without the global `vp` CLI, prefix commands with `pnpm exec` (for example
`pnpm exec vp check`). The pre-commit hook runs `vp staged`: gitleaks on staged files, then `vp check --fix`.

## Rules every change follows

1. **Tests first.** Write the failing test, then the code. Import test helpers from `vite-plus/test`.
2. **No secrets anywhere but Wrangler secrets and the git-ignored `apps/api/.dev.vars`.** Never print, log, commit or
   echo a key. Never add a `VITE_*` variable other than `VITE_TURNSTILE_SITE_KEY`. Never log prompts or raw provider
   error bodies.
3. **The LLM never produces numbers.** Wages come from the wage tables; costs and budget fits come from
   `packages/shared`. Reasons containing digits, currency or URLs are dropped.
4. **No codes on the main path.** Occupation and industry codes appear only inside "Details".
5. **Render user and LLM text as plain text.** No `dangerouslySetInnerHTML`, no markdown rendering.
6. **Country-specific code lives only in** `scripts/packs/<country>/`, `packages/shared/src/cost/<country>.ts` and
   the per-country entries in `apps/api/src/packs/excluded.ts` and `apps/web/src/copy/en.ts`.
7. **Database changes are migrations.** Edit `packages/db/src/schema.ts`, generate with drizzle-kit, commit the
   generated SQL. Don't hand-edit generated migrations.
8. **Plain-language UI copy** at about a grade 8 reading level, all strings in `apps/web/src/copy/en.ts`.
9. **Docs change with the code.** Update the package README, this file and `docs/*` in the same commit.
10. **Conventional Commits** (`feat(api): …`, `fix(web): …`, `docs: …`), subject under 72 characters.

## Where to find things

| You need                              | Look in                                                              |
| ------------------------------------- | -------------------------------------------------------------------- |
| Request/response shapes               | `packages/shared/src/schemas.ts`                                     |
| Employer cost rates and their sources | `packages/shared/src/cost/<country>.ts`                              |
| Retrieval thresholds and top-k        | `apps/api/src/retrieval-config.ts`                                   |
| AI guides, sector groups, guide rules | `packages/shared/src/guides/`, `docs/guides-maintenance.md`          |
| Golden set and its latest results     | `scripts/eval/golden.json`, `docs/eval-results.md`                   |
| LLM providers and fallback            | `apps/api/src/llm/`                                                  |
| Prompts                               | `apps/api/src/services/industry.ts`, `apps/api/src/services/plan.ts` |
| Country data parsers                  | `scripts/packs/<country>/parse.ts`                                   |
| Raw data files, URLs and licences     | `scripts/SOURCES.md`                                                 |
| Security headers for the site         | `apps/web/public/_headers`                                           |
| Web layout and screenshot workflow    | `apps/web/DESIGN.md`, `apps/web/README.md`                           |
| Secrets inventory and rotation        | `docs/security.md`                                                   |
| Cloudflare account, tokens, keys      | `docs/guides/cloudflare-setup.md`                                    |
| Worker bindings and vars              | `apps/api/wrangler.jsonc`                                            |

## Never

- Commit `.dev.vars`, `.env`, raw data downloads, or anything under `out/`.
- Run remote install scripts or download data into the repo (raw data goes to `../peng-data-raw/`).
- Weaken a test to make it pass, or skip hooks with `--no-verify`.

<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Built-in Commands vs Scripts

`vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script or a `vite.config.ts` task. Scripts cannot overwrite built-ins, so `vp dev` and `vp run dev` may do different things. Check `package.json` and `vite.config.ts` first, and run `vp run <name>` when the project defines a script or task with that name.

## Running Scripts

Run TypeScript and JavaScript files with `vpx <file>`, for example `vpx ./scripts/seed.ts --dry-run`. It handles enums, decorators, JSX, and tsconfig `paths`, so do not add `tsx` or `ts-node` to run scripts. `vpx --watch <file>` reruns the file when a file it uses changes, in place of `tsx watch`. `vp node <file>` runs plain Node.js.

## Tool Versions

Run `vp toolchain` to show versions and relationships in the active Vite+
release. Add a tool name to select part of the graph. For example, run
`vp toolchain vite`. Use `--global` to ignore the local `vite-plus` package. Use
`vp why <package>` to show the package-manager dependency graph.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->
