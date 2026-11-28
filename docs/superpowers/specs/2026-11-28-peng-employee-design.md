# peng-employee — Design

Date: 2026-11-28 (revision 2: Cloudflare D1, three countries, security requirements)
Status: approved direction, revision awaiting final read
Working name: **peng-employee** (product name and branding are open)

## 1. Intent and why

Rebuild the CS 686 university project ("LLM-Driven Canada Employee Data Retrieval Web App", source at `C:\Users\furqa\Desktop\Masters DS and AI\Fall 2024\CS 686\Project`) as a real, deployed product. Choose the stack fresh for what is best now, not by copying the old one.

**Who it's for:** small business owners planning their first hires. Canada comes first, with the United States and the United Kingdom at launch to show the app works beyond Canada. Most owners are not technical, don't know what an occupation or industry code is, and have never budgeted for an employee.

**What they get:** a clear answer to "who should I hire, in what order, and what will it really cost me?", built on official government data for their country. The AI chooses and explains, but never invents numbers.

**Why rebuild rather than extend:** the old app was a working prototype with these problems:

- People had to pick a NAICS code by hand.
- It called the LLM 5 times in a row per request.
- It used only Canada-wide wages.
- It gave no reasons for its suggestions.
- It depended on a paid OpenAI key.
- It ran on a heavy stack (NestJS + GraphQL + codegen + MUI) for a 3-screen app.

## 2. Goals, non-goals, anti-goals

### Goals

1. A non-technical owner gets a useful hiring plan in under 3 minutes, without knowing any codes.
2. **Countries at launch: Canada, United States, United Kingdom.** Each one uses its own official job list, wage data, regions, currency and employer-cost rules. Adding a country later is a data-and-rules task, not a rewrite.
3. Two ways in:
   - **"What should I hire first?"**: a ranked hiring plan. This is the **primary, default mode**.
   - **"I have a budget"**: the hires that fit a monthly or yearly budget and give the most value.
4. Every suggested role shows:
   - a plain-language title
   - a one-to-two sentence reason it fits _this_ business
   - the local wage range (low / median / high)
   - an estimated **true yearly cost** including employer costs
   - the data source and reference period
5. Wages are as local as the data allows (area → region → national), and the level used is always shown.
6. It runs on **free LLM tiers** and free hosting, survives one provider's free tier being cut or used up, and can move to a paid model by configuration only.
7. A real RAG pipeline: retrieval narrows the country's occupations to a short candidate list, and the LLM only ranks and explains those candidates.
8. Plans can be saved and shared by link, and printed or saved as PDF.
9. Deployed and usable on a phone.
10. **Secure by default:** no secret ever reaches the browser, the repo or the logs, and the app resists the usual web and LLM abuse (§10).

### Non-goals (v1)

- User accounts and logins. Plans are anonymous and saved by unguessable link.
- Countries beyond CA/US/GB. Australia is the most likely next one, but its occupation wage data is less detailed.
- French or other UI languages. English only, but all strings live in one place.
- Job posting, applicant tracking, payroll, or legal or HR advice.
- Managing multiple businesses per user, and an admin dashboard.

### Anti-goals (failure even if it works)

- **Made-up numbers.** The LLM never produces a wage or a cost.
- **Jargon on the main path.** Codes are visible only under "Details".
- **A wall of 10 equal roles** with no order or reason.
- **Looking broken:** cold starts, silent failures when the free LLM quota is gone, or a spinner with no progress.
- **Pretending to be advice.** Costs are labelled as estimates, with what is included.
- **A leaked key or an exposed database.** Any secret in the client bundle, the git history, logs or an error message counts as a launch blocker.

## 3. Constraints

- **Cost:** $0 to run at launch. Every external service must have a usable free tier.
- **Free LLM tiers are tight and change often** (as of November 2026):
  - Groq `openai/gpt-oss-120b`: about 1,000 requests a day, with JSON-schema output.
  - Gemini Flash: about 20 requests a day. Flash-Lite: about 500 requests a day.
  - OpenRouter `:free` models: about 50 requests a day.

  Re-check these at build time, and assume any of them can disappear.

- **Cloudflare D1 free plan:** 5M rows read a day, **100k rows written a day**, 500 MB per database and 50 queries per Worker invocation. The data layout must respect the write limit when loading (§6).
- **Data licences:** all three countries' data is open government data:
  - Canada: Open Government Licence – Canada
  - US: public domain (BLS / Census)
  - UK: Open Government Licence v3 (ONS)

  The footer shows attribution.

- **Do not carry over secrets:** the old project's `server/.env` contains a real-looking OpenAI key. Nothing from it is copied, and if the key is still live it must be revoked.

## 4. Approaches considered

|                         | Approach                                                                                                                                                                                                                                         | Trade-off                                                                                                                                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A (chosen), revised** | **Cloudflare-native lean rebuild:** a Vite+ monorepo; a React SPA and a small Hono API on one Cloudflare Worker; **D1** (SQLite) for data; **in-memory vector search** inside the Worker; Workers AI embeddings; a multi-provider free LLM chain | One account and one deploy. There's no database URL or password to leak, no cold starts, and offline development. It is more tied to Cloudflare, but Hono, Drizzle and SQLite all move elsewhere easily. |
| A, original             | Same, but with Neon Postgres + pgvector                                                                                                                                                                                                          | It keeps Postgres, mostly out of habit from the old app. It adds a second vendor, a database connection secret and network latency, and pgvector is overkill for about 3,000 vectors.                    |
| B                       | Upgrade the old NestJS + GraphQL + Prisma + MUI stack                                                                                                                                                                                            | Rejected. It's heavy, needs an always-on server, and copies the old design.                                                                                                                              |
| C                       | Cloudflare D1 + Vectorize                                                                                                                                                                                                                        | Vectorize can't be emulated locally, which makes tests harder. In-memory search is simpler at this size.                                                                                                 |

**Why in-memory search:** all occupations across three countries plus about 1,000 industries come to roughly 3,000 vectors of 1,024 dimensions (about 12 MB as float32). Comparing a query against all of them takes milliseconds. Each Worker instance loads them once from D1 and keeps them in memory.

## 5. User experience

Visual direction (palette, type, components) will be agreed with mockups before any UI is built. What follows is the flow and content.

### 5.1 Flow

```
[1] Tell us about your business
    Country: [🇨🇦 Canada ▾]           (pre-selected from the browser's language region, else Canada; CA / US / UK)
    "What does your business do?"     (free text, 1–3 sentences, 3 clickable examples per country)
    "Where is it?"                    (city/town autocomplete within that country)
    "How many people work there now, including you?"  (1 / 2–5 / 6+)
              │
              ▼
[2] Confirm your industry
    "Sounds like: Retail bakeries"   [Yes, that's right]
    Not quite? → 3–5 other close matches, each with one plain sentence
              │
              ▼
[3] What do you want to know?
    (●) What should I hire first?   ← default
    ( ) I have a budget  → [$/£ ____] per [month | year]
              │
              ▼
[4] Your hiring plan   (shows progress: "Finding roles… Checking local wages… Writing your plan…")
```

Steps 1–3 can be one page with progressive reveal on desktop and steps on mobile. The builder can choose this.

### 5.2 The plan page

```
Your hiring plan — Sunrise Bakery, Halifax NS 🇨🇦

 1  Baker                                   Hire first
    Why: You bake daily on-site; a second baker frees you to run the business.
    Local wage: $16.50 – $19.00 – $24.00 /hr  (low · median · high)
    Est. yearly cost (full-time, median): ~$43,800   [Full-time | Part-time]
    ▸ What they do · ▸ Details (occupation code, source, reference period, area)

 2  Food counter attendant                  Hire next
 3  ...                                      As you grow
 Total for your first 2 hires: ~$78,000/yr
 [Save & share link]  [Print / PDF]  [Start over]
```

- **Tiers:** _Hire first_ (1–2), _Hire next_ (1–3), _As you grow_ (up to 4). At most 8 roles in total.
- **Full-time / part-time toggle per role.** It recalculates the cost in the browser, with no request.
- **Currency and number format** follow the country (CAD, USD, GBP).
- **"What's included in this cost?"** opens the country's list of included and excluded costs (§7).
- **Budget mode:** the same cards split into **"Fits your budget"** and **"When you have more room"**, with a summary bar. If nothing fits, the page says so and names the cheapest option and its cost.

### 5.3 Language and accessibility

- Plain language at about grade 8 reading level, with no codes on the main path.
- Mobile-first layout, full keyboard use, visible focus, and AA contrast.
- Every number has its source one click away.

## 6. Data: country packs

A **country pack** is everything that differs per country. Everything else (retrieval, ranking, budget fit, UI) is shared.

|                           | Canada (CA)                                                                   | United States (US)                                                 | United Kingdom (GB)                                                             |
| ------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| Occupations               | NOC 2021 v1.0, 516 unit groups, with example titles and main duties (StatCan) | SOC 2018 detailed occupations, about 830, with BLS SOC definitions | SOC 2020 unit groups, about 412, with ONS Volume 1 descriptions and tasks       |
| Wages                     | Job Bank, newest file (2025 if downloadable, else 2023)                       | BLS OEWS May 2025 (published 2026-05-15)                           | ONS ASHE 2026 provisional (published 2026-10-22), Table 15 region × 4-digit SOC |
| Wage levels               | area = economic region, region = province/territory, national                 | area = metro area (MSA), region = state, national                  | region = ITL1 region / nation, national (there is no area level)                |
| Low / high mean           | Job Bank low / high                                                           | 10th / 90th percentile                                             | 10th / 90th percentile                                                          |
| Places                    | StatCan 2021 census subdivisions → economic region and province               | Census places (population ≥ 2,500) → county → MSA and state        | ONS Index of Place Names (towns and cities) → ITL1 region                       |
| Currency, full-time hours | CAD, 37.5 h                                                                   | USD, 40 h                                                          | GBP, 37.5 h                                                                     |

- **One shared industry list (NAICS 2022, 6-digit) for all countries.** Industry is only used to confirm the business type and to steer retrieval. It is never joined to wages and its code is never shown on the main path, so the UK does not need SIC. _(Design call.)_
- **Occupation lists stay per country,** because wages are keyed to them.
- **Wage storage respects D1's write limit:**
  - Each country's wages are stored as **one row per occupation**, holding all its area/region/national figures as JSON. That gives about 1,800 rows in total instead of hundreds of thousands.
  - Places are limited to about 10k rows per country.
  - The loader loads one country per run and reports the rows it wrote. Each run must stay under 90k writes, counting FTS index rows.
- **Import scripts** download, clean, load and embed each pack. The data version (for example `CA:jobbank-2025`, `US:oews-2025-05`, `GB:ashe-2026p`) is stored and shown.
- **Wage fallback:** area → region → national. The UI says which level was used.
- **Suppressed or blank values** show "—" and are never guessed.
- **Excluded occupations:** each pack has an excluded list of occupations that are never small-business hires (legislators, the military, judges and similar).

## 7. Cost model (deterministic code in the shared package)

`estimateYearlyCost(wage, hours, region, rules)` returns the gross pay plus a list of labelled employer-cost lines and a total. Every country uses the same base rule:

- Hourly wages: **gross = rate × hours/week × 52.** Paid vacation and holidays are inside the 52 paid weeks.
- Annual wages: used as given. Part-time = annual × part-time hours / full-time hours.
- Part-time is **20 h/week** in all countries. Full-time is per country (§6).

Employer-cost lines per country. All rates are for the current tax year, live in one versioned file per country, and carry their source URLs:

| Country | Included                                                                                                                                                            | Shown as not included                                                                                      |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| CA      | CPP/CPP2 (QPP/QPP2 in Quebec), EI employer (1.4 × employee rate; Quebec reduced rate), QPIP (Quebec), average provincial workers' comp rate                         | benefits, overtime, provincial payroll taxes (e.g. Ontario EHT), recruiting                                |
| US      | Social Security 6.2% up to the wage base, Medicare 1.45%, FUTA 0.6% on the first $7,000, state unemployment tax (state new-employer average rate × state wage base) | workers' comp (varies too much by job), health insurance, state/local payroll taxes, overtime, recruiting  |
| GB      | Employer National Insurance (rate above the secondary threshold), workplace pension 3% employer on qualifying earnings                                              | the Employment Allowance (may cut NI for small employers; shown as a note), benefits, overtime, recruiting |

- The UI states "Estimate only", lists the country's included and excluded items, and links the sources.
- **Budget fit:** the LLM ranks roles by value. **Code** (not the LLM) walks the ranked list and adds a role while the running total stays within the budget. If full-time doesn't fit it tries part-time, and it keeps scanning after a miss.

## 8. AI / RAG pipeline

One plan is **1 query embedding + at most 2 LLM calls**. Industry confirmation is often 0 LLM calls.

1. **Industry match:**
   - Embed the description and search NAICS in memory for the top 8.
   - If the top match is clearly ahead, show it with no LLM call.
   - Otherwise, one small LLM call picks the best and writes plain sentences for 3–5 alternatives.
   - A very low top score returns "tell us a bit more" instead of a match.
2. **Role retrieval:** the query is description + industry title and definition + team size. Search the **country's** occupations in memory for the **top ~40**, minus the excluded list.
3. **Rank and explain (one LLM call):**
   - The output is validated with Zod: `roles: [{ code, tier, reason, suggested_hours }]`, at most 8.
   - Codes outside the candidate set are dropped. Duplicates are removed. Reasons containing digits, money or URLs are removed. Tier sizes are capped.
   - If fewer than 3 valid roles remain, try the next provider.
4. **Join and compute (code):** wage lookup, cost and budget fit.
5. **Graceful degradation:** if every provider fails or the daily cap is reached, return a **retrieval-only plan**. That's the top 6 by similarity with wages and costs, no tiers or reasons, and a visible "Our AI helper is busy" note.

**Provider layer:**

- One `generateStructured` function over OpenAI-compatible endpoints.
- Ordered fallback chain from env config: Groq `openai/gpt-oss-120b` → Gemini Flash-Lite → an OpenRouter `:free` model.
- Each call has a 15 s timeout. A 429, 5xx, timeout or invalid schema moves to the next provider.
- Every attempt is logged (provider, model, latency, outcome), and keys, prompts and raw provider errors are never logged.

**Embeddings:** Cloudflare Workers AI `@cf/baai/bge-m3` (1,024 dimensions, multilingual), used through the Worker's `AI` binding. Stored vectors and query vectors use the same model.

**Caching:**

- Industry matches are cached by normalized description hash.
- Rank results are cached by `(country, industry, region, team size, mode, description hash)` for 30 days.
- Budget fit and part-time toggles never need the LLM.

**Quality check:**

- A golden set of about 35 realistic businesses: about 20 CA, 8 US and 7 GB, including vague ones.
- `vp run eval` reports the industry hit rate and role precision@5 per country and provider.
- Targets are an industry hit rate ≥ 80% and precision@5 ≥ 0.6.

## 9. Architecture and stack

```
peng-employee/                    (Vite+ monorepo, `vp`, pnpm)
  apps/web        React + TypeScript SPA (Vite+), TanStack Router + Query, Tailwind v4 + shadcn/ui, lucide-react, Playwright journeys
  apps/api        Hono on Cloudflare Workers: REST/JSON, Zod validation, serves web's static assets too
  packages/shared Zod schemas + types, country metadata, cost model + per-country rules, wage fallback, budget fit
  packages/db     Drizzle ORM (SQLite dialect): schema + migrations, applied to D1 by wrangler
  scripts/        data import per country pack, embedding, golden-set eval
```

- **Tooling:** Vite+ (`vp dev/check/test/build`, Vite Task, staged-file hooks). It's MIT-licensed and reached 1.0 in September 2026.
- **API:**
  - `POST /api/industry/match`
  - `POST /api/plans`
  - `GET /api/plans/:id`
  - `GET /api/places?country=&q=`
  - `GET /api/health`
- **Database (D1):**
  - `industry`
  - `occupation (country, code, …)`
  - `wage_set (country, occupation_code, data_version, rows JSON)`
  - `place` + FTS5 index
  - `vector (kind, country, code, blob)`
  - `plan`
  - `llm_cache`
  - `llm_call_log`
  - `meta`
- **Hosting:** one Cloudflare Worker serves the API and the SPA (same origin), with D1 and Workers AI bindings. GitHub Actions runs checks on every push and deploys from `main`.

### 9.1 Repository conventions (match the other Pengopal repos, e.g. peng-opa)

- **Same shape as peng-opa:**
  - Root files: `README.md`, `CONTRIBUTING.md`, `SECURITY.md` (private reporting through GitHub Security Advisories) and `LICENSE` (MIT, © 2026 Pengopal Technologies).
  - `.github/`: `CODEOWNERS` (`@mfurqanwork`), `pull_request_template.md`, `ISSUE_TEMPLATE/{bug_report,feature_request}.yml` + `config.yml`, and the workflows.
  - `docs/`: `SETUP.md`, `DEPLOY.md`, `known-issues.md`, `guides/`, `images/` (logo card SVG + screenshots), `superpowers/specs|plans` and a build log of decisions made while building.
  - `apps/web/`: `PRODUCT.md`, `DESIGN.md` and `UI-PATTERNS.md`.
- **The README follows peng-opa's structure:**
  1. a centred logo card, a one-line tagline and "Built with" badges
  2. a screenshot
  3. _The problem_
  4. _Features_ (with screenshots)
  5. _How it keeps your data and keys safe_ (a table of what someone tries → what happens)
  6. _Architecture_ (a mermaid diagram)
  7. _Try it in five minutes_
  8. _Calling the API_
  9. _Documentation_
  10. _Contributing_
  11. _Licence_
- **Frontend conventions shared with peng-opa:** shadcn/ui on Tailwind, TanStack Router + Query, lucide icons, sonner toasts, and Playwright browser journeys.
- **For agents:**
  - Root `AGENTS.md` is the single source of agent instructions: layout, commands, the rules every change follows, where to look for what, and what never to do (secrets, codes on the main path, LLM-produced numbers).
  - `CLAUDE.md` contains only `@AGENTS.md`.
  - Every workspace package has a short `README.md` covering its purpose, its public interface, its commands and what it must not depend on.
  - `.claude/launch.json` starts the dev servers.
- **Maintainability rules:**
  - Package boundaries are enforced: `shared` depends on nothing internal; `db` depends on nothing internal; `api` depends on `shared` + `db`; `web` depends on `shared` only.
  - Country-specific code lives only in a country pack and `cost/<country>.ts`.
  - A guide, `docs/guides/adding-a-country.md`, walks through adding a pack end to end.
  - Docs are updated in the same change as the code.
  - Commits use Conventional Commits.

## 10. Security requirements

### 10.1 Secrets

- **Server-side only:** LLM provider keys and the Turnstile secret live only in **Wrangler secrets** (production) and a git-ignored **`.dev.vars`** (local). The repo has a `.dev.vars.example` with placeholder values only.
- **No database credentials exist at all.** D1 is reached only through the Worker binding. That removes a whole class of leak.
- **Nothing secret in the browser.** All LLM and embedding calls happen in the Worker. The only build-time client variable is the public Turnstile site key. The build fails if any `VITE_*` variable other than an allow-listed name is present, and CI scans the built bundle for known key patterns.
- **Secret scanning:** gitleaks runs in the pre-commit hook (via `vp staged`) and in CI. GitHub secret scanning and push protection are turned on for the repo.
- **Least privilege:**
  - The Cloudflare API token used by CI is scoped to this account with Workers Scripts Edit + D1 Edit only.
  - Provider keys are separate for development and production.
  - Free-tier provider projects have **no billing attached**, so a leaked key can't run up charges.
- **Rotation:** `docs/security.md` lists every secret, where it lives, who can rotate it and the exact rotation command. The owner enters every key themselves, and Claude never handles key values.

### 10.2 Application

- **Input validation:** every endpoint validates with the shared Zod schemas. Request bodies are capped at 8 KB and descriptions at 600 characters. Unknown fields are rejected.
- **Errors:** clients get generic messages plus a request ID. Stack traces, provider messages and SQL never reach the client.
- **Response headers on every response:**
  - a strict Content-Security-Policy: `default-src 'self'`; scripts from self + `challenges.cloudflare.com` (Turnstile); `connect-src 'self'`; `frame-ancestors 'none'`
  - HSTS
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - a restrictive `Permissions-Policy`
- **Same origin:** the API and SPA share one origin, so there are no CORS headers and cross-origin calls are refused.
- **Abuse and quota:**
  - Turnstile on plan creation
  - a per-IP limit of 10 plans an hour (Workers Rate Limiting binding)
  - a daily global LLM-call cap (`LLM_DAILY_CAP`, default 800), after which plans are retrieval-only
- **LLM safety and prompt injection:**
  - The owner's description is passed as clearly delimited data, and the system prompt says to ignore instructions inside it.
  - Output is constrained by JSON schema and the candidate list, then sanitized (§8).
  - LLM and user text are rendered as plain text only. There's no `dangerouslySetInnerHTML` and no markdown rendering.
- **Saved plans:**
  - IDs are 21-character random (nanoid), and there is no listing endpoint.
  - Plans hold no personal data.
  - Plan pages send `noindex`.
  - Plans are deleted after 12 months by a daily cron.
- **Supply chain:**
  - a committed lockfile and `pnpm install --frozen-lockfile`
  - `pnpm audit --prod` in CI (high severity fails the build)
  - Renovate or Dependabot
  - GitHub Actions pinned to commit SHAs
- **Raw data:** downloaded data files are kept outside the repo and treated as untrusted. They are only read by the parsers, never executed.
- **Pre-launch security pass:** run a code security review (for example Claude Security or `/security-review`) and a headers check on the live URL. Fix every high finding before launch.

### 10.3 Privacy

- No accounts, no personal data, no analytics cookies.
- The business description is stored only inside the saved plan.
- The footer note reads: "We don't collect personal information. Saved plans are deleted after 12 months."

## 11. What carries over from the old project

- **Reused:** the Canadian CSVs as a starting point and the cleaning logic in the old notebook, both for reference only.
- **Ideas kept:** NAICS descriptor categories and LLM run logging.
- **Dropped:** everything else — NestJS, GraphQL, Prisma, MUI, Postgres, business CRUD, the 5-level NOC walk, the OpenAI-only provider, and the old `.env`.

## 12. Calls made during design (easy to change)

- No accounts in v1; plans are anonymous and saved by link.
- The budget is compared against the **true cost**, not the wage alone.
- Each role suggests **one** hire (full-time or part-time), not a headcount.
- One shared industry list (NAICS 2022) for all countries.
- US places are limited to population ≥ 2,500.
- UK wages have no area level (ASHE regional cells are often suppressed, so they fall back to UK-wide).
- REST, Drizzle and SQLite/D1; in-memory vector search; Workers AI `bge-m3` embeddings.
- Groq → Gemini → OpenRouter as the LLM chain.
- English only.
- Wage data is refreshed by re-running each pack's import once a year.

## 13. Left to the builder

- Top-k values, similarity thresholds and prompt wording, tuned against the golden set.
- Whether steps 1–3 are one page or separate steps on desktop.
- Exact place-file filters, as long as each country stays under the write budget.
- The PDF approach: a print stylesheet is enough.

## 14. Verify at build time

1. Current free-tier models and limits for Groq, Gemini and OpenRouter.
2. Data downloads and formats:
   - Job Bank 2025 wage CSV URL
   - BLS OEWS May 2025 all-areas file
   - BLS SOC 2018 definitions file
   - **whether the ONS ASHE 2026 Table 15 uses SOC 2020**; if it only exists for SOC 2010, use the newest SOC 2020 edition available and record it
   - the ONS SOC 2020 Volume 1 descriptions
   - the ONS Index of Place Names
   - the Census places gazetteer and the CBSA county delineation
3. 2026 employer-cost rates for all three countries, with source URLs.
4. The Vite+ 1.x scaffold flags, the Workers static-assets + `run_worker_first` config, and the Workers free-plan script size and memory limits for the in-memory index.
5. That Workers AI `bge-m3` is on the free allowance, and how many embeddings a day it covers.
