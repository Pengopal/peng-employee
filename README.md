<div align="center">

<img src="docs/images/logo-card.svg" alt="PengEmployee" width="320">

**Who to hire first, what they earn near you, and what they really cost — for small businesses in Canada, the US
and the UK.**

<sub><b>Built with</b></sub><br>
[![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React-087ea4?logo=react&logoColor=white)](https://react.dev)
[![Vite+](https://img.shields.io/badge/Vite%2B-646cff?logo=vite&logoColor=white)](https://viteplus.dev)
[![Hono](https://img.shields.io/badge/Hono-e36002?logo=hono&logoColor=white)](https://hono.dev)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-f38020?logo=cloudflareworkers&logoColor=white)](https://workers.cloudflare.com)
[![Cloudflare D1](https://img.shields.io/badge/Cloudflare_D1-f38020?logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/d1/)
[![Drizzle](https://img.shields.io/badge/Drizzle-c5f74f?logo=drizzle&logoColor=black)](https://orm.drizzle.team)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?logo=shadcnui&logoColor=white)](https://ui.shadcn.com)
[![pnpm](https://img.shields.io/badge/pnpm-f69220?logo=pnpm&logoColor=white)](https://pnpm.io)
[![Vitest](https://img.shields.io/badge/Vitest-6e9f18?logo=vitest&logoColor=white)](https://vitest.dev)
[![Playwright](https://img.shields.io/badge/Playwright-2ead33?logo=playwright&logoColor=white)](https://playwright.dev)

</div>

**Live:** [employee.pengopal.com](https://employee.pengopal.com)

![A hiring plan for a bakery in Halifax: bakers first, with the local wage range and the yearly cost](docs/images/plan-ca.png)

[Landing page](docs/images/landing-full.png) · [Business details](docs/images/intake.png) · [Industry match](docs/images/industry.png) · [Plan type](docs/images/plan-type.png)

## The problem

A small business that is ready to hire has three questions: **who** should come first, **what** do they earn around
here, and **what will they really cost** once the employer's share of taxes and pensions is added. The answers are
public — governments publish wages for every occupation and place — but they sit in spreadsheets with occupation codes
that owners have never heard of.

PengEmployee turns a few sentences about the business into a short, ordered hiring plan with local wages and the full
yearly cost, using only official numbers.

## Features

### Two ways to plan

- **Ranked:** who to hire first, next, and as you grow, each with a one-line reason.
- **Budget:** tell it what you can spend a month or a year, and it shows which roles fit now and which wait.

Each stage or budget group has a tab, such as [Hire next](docs/images/plan-ca-full.png). Separate tabs show the [cost breakdown](docs/images/plan-costs.png) and
[suggested AI guides](docs/images/plan-guides.png) when available.

![Budget mode for a taco truck in Austin, Texas](docs/images/plan-us-budget.png)

### Real local wages in three countries

| Country        | Wages                                              | Smallest area           |
| -------------- | -------------------------------------------------- | ----------------------- |
| Canada         | Job Bank wages (Employment and Social Development) | Economic region         |
| United States  | BLS Occupational Employment and Wage Statistics    | Metropolitan area       |
| United Kingdom | ONS Annual Survey of Hours and Earnings            | Region (and the nation) |

Each card shows the low, middle and high wage, and where the numbers come from. If the local figure isn't
published, the plan steps up to the province, state or region, then the country, and says so.

### The true cost, not just the wage

The cost is pay plus what the employer adds: CPP or QPP, EI and workers' compensation in Canada; Social Security,
Medicare and federal and state unemployment tax in the US; National Insurance and the minimum workplace pension in the
UK. Each plan lists what is included, what is not, and the sources. Full-time and part-time switch on each card,
with no new request.

### The AI explains, but never invents numbers

Retrieval narrows the country's occupations to a short list; a free LLM only orders that list and writes the reasons.
Wages come from the wage tables and costs from tested code. A reason containing a digit, a currency sign or a link is
dropped before anyone sees it.

### Get more done with AI

Each plan also suggests three to five step-by-step guides to free and low-cost AI tools that fit the business, such as
answering reviews, taking orders by message or turning site notes into a quote. Every guide is written by hand, checked
against the tool makers' help pages and real user reviews, and re-checked at least every six months. Browse them all
at `/guides`. [Guide library](docs/images/guides.png) · [Example guide](docs/images/guide.png)

### Save, share and print

Every plan has its own link. Print or save it as a PDF with every tab included and all the details open. No account needed.

### Works when the AI is busy

If every LLM provider is down or out of free quota, you still get the closest matching roles with real wages and
costs, and a note saying the AI helper is busy.

![A hiring plan for a hair salon in Leeds](docs/images/plan-gb.png)

## How it keeps your data and keys safe

| Someone tries to…                                       | What happens                                                                                                                                |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Find an API key in the website's code                   | Keys never reach the browser: the build fails on any client variable but the Turnstile site key, and CI scans the built site for key shapes |
| Read a key from an error message or the logs            | Errors carry a generic message and a request ID only; provider errors and prompts are never logged                                          |
| Commit a key by accident                                | The pre-commit hook runs gitleaks on staged files; CI scans the whole history                                                               |
| Script thousands of plans to burn the free LLM quota    | Plans need a Turnstile check, are rate limited per IP, and stop calling the LLM after a daily cap                                           |
| Hide instructions to the AI in the business description | The text is wrapped as data, tag look-alikes are stripped, and the AI can only pick from the list it was given                              |
| Get the AI to make up a wage                            | It never produces numbers; reasons with digits, currency or links are dropped                                                               |
| Inject a script through the description                 | All text is rendered as plain text, and a strict Content-Security-Policy blocks inline scripts                                              |
| Send a huge or odd request                              | Bodies over 8 KB are refused, and strict schemas reject unknown fields                                                                      |

More in [docs/security.md](docs/security.md).

## Architecture

```mermaid
flowchart LR
  B[Browser<br/>React SPA] -- "/api/*" --> W[Cloudflare Worker<br/>Hono API]
  W --> D1[(D1<br/>occupations, wages,<br/>places, plans)]
  W --> IX[In-memory vector index<br/>per country]
  W -- "query embedding" --> AI[Workers AI<br/>bge-m3]
  W -- "rank and explain" --> LLM[Free LLM chain<br/>Groq → Gemini → OpenRouter]
  W -- "bot check" --> T[Cloudflare Turnstile]
  S[scripts<br/>country packs] -. "SQL + vectors" .-> D1
```

One Worker serves the API and the built site. Country packs (occupations, wages, places and their embeddings) are
loaded into D1 by the scripts; the first request for a country reads its vectors into the Worker's memory, where
they stay for fast search until the data version changes.
Retrieval picks about 40 candidate roles, the LLM ranks them, and `packages/shared` adds wages and costs.

## Try it in five minutes

You need Node 24+, pnpm 10 and the [Vite+ CLI](https://viteplus.dev). No Cloudflare account is needed for this.

```bash
pnpm install
cp apps/api/.dev.vars.example apps/api/.dev.vars   # then add an LLM key (Groq's free tier is enough)
pnpm vp run @peng/api#db:migrate:local
```

Load at least one country pack and fake vectors into the local database (the raw files are listed in
[scripts/SOURCES.md](scripts/SOURCES.md); [docs/SETUP.md](docs/SETUP.md) has every command), then:

```bash
pnpm vp run @peng/api#dev:offline
```

Open http://127.0.0.1:8787. Locally the bot check uses Cloudflare's always-passes test keys. Offline mode uses
made-up query vectors, so matches are rough; with `wrangler login` and real vectors they are not.

## Calling the API

```bash
curl -X POST http://127.0.0.1:8787/api/plans -H "content-type: application/json" -d '{
  "country": "CA",
  "description": "A bakery and café. We bake bread every morning and sell coffee and lunch.",
  "placeId": "ca-1209034",
  "teamSize": "2-5",
  "industryCode": "311811",
  "mode": "ranked",
  "turnstileToken": "XXXX.DUMMY.TOKEN.XXXX"
}'
```

```json
{
  "id": "V1StGXR8_Z5jdHi6B-myT",
  "country": "CA",
  "mode": "ranked",
  "industry": { "code": "311811", "title": "Bakeries, manufacture of products for retail sale" },
  "location": {
    "placeName": "Halifax",
    "regionCode": "NS",
    "regionName": "Nova Scotia",
    "areaName": "Halifax"
  },
  "degraded": false,
  "roles": [
    {
      "code": "63202",
      "title": "Bakers",
      "tier": "first",
      "reason": "You bake every morning on site, so a baker frees you to run the business.",
      "suggestedHours": "full",
      "wage": {
        "low": 17,
        "median": 17,
        "high": 25.7,
        "geoLevel": "area",
        "geoName": "Halifax",
        "source": "Job Bank wages (LFS)"
      }
    }
  ]
}
```

The response is shortened. Every endpoint, field and error is in [docs/guides/api.md](docs/guides/api.md).

## Documentation

- [Setting up locally](docs/SETUP.md) and [Cloudflare setup](docs/guides/cloudflare-setup.md)
- [API reference](docs/guides/api.md)
- [Adding a country](docs/guides/adding-a-country.md) and [refreshing the data](docs/guides/refreshing-data.md)
- [Data sources and licences](scripts/SOURCES.md)
- [LLM providers](docs/llm-providers.md), [security](docs/security.md) and [known issues](docs/known-issues.md)
- [Golden-set results](docs/eval-results.md)
- [Keeping the AI guides honest](docs/guides-maintenance.md) and the [batch 1 research](docs/guides/batch-1-research.md)
- [Design spec](docs/superpowers/specs/2026-11-28-peng-employee-design.md),
  [plan](docs/superpowers/plans/2026-11-28-peng-employee.md) and
  [build log](docs/superpowers/build-log-2026-11-28.md)

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Agents: read [AGENTS.md](AGENTS.md).

- **Bugs and ideas:** open an issue with steps to reproduce, or the problem you want solved.
- **Security problems:** do not open a public issue; see [SECURITY.md](SECURITY.md).

Wage data: Job Bank, Government of Canada (Open Government Licence – Canada); US Bureau of Labor Statistics (public
domain); Office for National Statistics (Open Government Licence v3.0).

## Licence

[MIT](LICENSE) © 2026 Pengopal Technologies.
